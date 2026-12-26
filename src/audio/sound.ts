// Sound effects, synthesised with Web Audio: engines, thrusters, wind, scraping, impacts and cockpit beeps.
// "realistic" mutes everything that needs air to travel when there is no air; impacts travel through the hull.
import type { SoundMode } from '../settings';
import { Music } from './music';

export interface SoundFrame {
  /** main engines 0..1 */
  engine: number;
  /** attitude thrusters 0..1 */
  rcs: number;
  /** speed through the air, m/s */
  airSpeed: number;
  /** relative air density at the ship 0..1 */
  air: number;
  /** hull sliding over ground, m/s */
  scrape: number;
  /** 0..1: the airframe rattles near its limit; at 1 it warns */
  shake?: number;
}

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private noise!: AudioBuffer;
  private engine!: { gain: GainNode; filter: BiquadFilterNode; hum: OscillatorNode; humGain: GainNode };
  private rcs!: GainNode;
  private wind!: { gain: GainNode; filter: BiquadFilterNode };
  private scrapeGain!: GainNode;
  private shakeGain!: GainNode;
  private lastWarn = 0;
  /** a few voices for the noise of other craft (13.11) */
  private remotes: { gain: GainNode; filter: BiquadFilterNode; pan: StereoPannerNode; src: AudioBufferSourceNode; base: number }[] = [];
  /** how high everything in the air sounds here: the body speed of sound over the one of Gruenhafen (1 = 144 m/s, Grünhafen at 20 °C) */
  private pitch = 1;
  /** the noise loops and their base playback rates, so the pitch can be applied at once */
  private loops: { src: AudioBufferSourceNode; base: number }[] = [];
  private music: Music | null = null;
  mode: SoundMode = 'fun';
  private sfxVolume = 0.7;
  private musicOn = true;
  private musicVolume = 0.35;

  /** must run from a user gesture */
  init() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext;
    if (!AC) return;
    // on phones and tablets a larger audio buffer: the sound is a few hundredths of a second later, but it
    // does not crackle when the device is busy (terrain workers, drawing); with a mouse, as quick as it goes
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    const ctx = (this.ctx = new AC({ latencyHint: coarse ? 'playback' : 'interactive' }));
    this.master = ctx.createGain();
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.master);

    // two seconds of white noise, shared by all noisy sounds
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    const loop = (filterType: BiquadFilterType, freq: number, q = 0.7) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      src.playbackRate.value = 0.7 + Math.random() * 0.6;
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freq;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(filter).connect(gain).connect(this.sfx);
      src.start();
      this.loops.push({ src, base: src.playbackRate.value });
      return { gain, filter };
    };
    const eng = loop('lowpass', 300, 1.2);
    const hum = ctx.createOscillator();
    hum.type = 'sawtooth';
    hum.frequency.value = 45;
    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 220;
    const humGain = ctx.createGain();
    humGain.gain.value = 0;
    hum.connect(humFilter).connect(humGain).connect(this.sfx);
    hum.start();
    this.engine = { ...eng, hum, humGain };
    this.rcs = loop('highpass', 2600).gain;
    this.wind = loop('lowpass', 400, 0.5);
    this.scrapeGain = loop('bandpass', 900, 1.8).gain;
    this.shakeGain = loop('bandpass', 140, 3).gain;
    // four voices for other craft: the same noise, dulled by distance and panned left or right
    this.remotes = Array.from({ length: 4 }, () => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      src.playbackRate.value = 0.55 + Math.random() * 0.4;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 500;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const pan = ctx.createStereoPanner();
      src.connect(filter).connect(gain).connect(pan).connect(this.sfx);
      src.start();
      return { gain, filter, pan, src, base: src.playbackRate.value };
    });

    const musicBus = ctx.createGain();
    musicBus.connect(this.master);
    this.music = new Music(ctx, musicBus);
    this.apply();
  }

  configure(mode: SoundMode, sfxVolume: number, music: boolean, musicVolume: number) {
    this.mode = mode;
    this.sfxVolume = sfxVolume;
    this.musicOn = music;
    this.musicVolume = musicVolume;
    this.apply();
  }

  private apply() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfx.gain.setTargetAtTime(this.mode === 'off' ? 0 : this.sfxVolume, t, 0.05);
    this.music?.setVolume(this.musicOn ? this.musicVolume : 0);
    if (this.musicOn) this.music?.start();
    else this.music?.stop();
  }

  /** pause or resume all audio */
  setPaused(paused: boolean) {
    if (!this.ctx) return;
    void (paused ? this.ctx.suspend() : this.ctx.resume());
  }

  /**
   * How high everything in the air sounds (8.12.2026, 13.12): in a gas every frequency scales with the speed of
   * sound, so hot Glutstein sounds about 1.7 times higher than Gruenhafen and icy Daemmer about 0.56 - like
   * helium and sulfur hexafluoride do on Earth. Cockpit beeps are electronics and keep their pitch.
   */
  setAir(pitch: number) {
    const p = Math.max(0.4, Math.min(2.5, pitch));
    if (Math.abs(p - this.pitch) < 0.005) return;
    this.pitch = p;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const l of this.loops) l.src.playbackRate.setTargetAtTime(l.base * p, t, 0.2);
    for (const r of this.remotes) r.src.playbackRate.setTargetAtTime(r.base * p, t, 0.2);
  }

  update(f: SoundFrame) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, k = 0.08;
    // how much of the sound reaches the pilot through the air
    const carry = this.mode === 'realistic' ? Math.min(1, Math.sqrt(f.air) * 1.4) : 1;
    const e = f.engine;
    this.engine.gain.gain.setTargetAtTime(e * 0.45 * carry, t, k);
    this.engine.filter.frequency.setTargetAtTime((250 + e * 1700) * this.pitch, t, k);
    this.engine.hum.frequency.setTargetAtTime((40 + e * 55) * this.pitch, t, k);
    this.engine.humGain.gain.setTargetAtTime(e * 0.1 * carry, t, k);
    this.rcs.gain.setTargetAtTime(Math.min(1, f.rcs) * 0.1 * carry, t, 0.03);
    // wind needs air in every mode
    const w = Math.min(1, f.airSpeed / 45);
    this.wind.gain.gain.setTargetAtTime(w * w * 0.4 * Math.min(1, f.air * 1.5), t, 0.2);
    this.wind.filter.frequency.setTargetAtTime((250 + f.airSpeed * 18) * this.pitch, t, 0.2);
    // scraping travels through the hull
    this.scrapeGain.gain.setTargetAtTime(Math.min(1, f.scrape / 8) * 0.5, t, 0.05);
    // the rattling frame: heard through the hull, uneven from frame to frame
    const shake = f.shake ?? 0;
    this.shakeGain.gain.setTargetAtTime(shake * (0.3 + 0.7 * Math.random()) * 1.6, t, 0.02);
    if (shake >= 0.66 && t - this.lastWarn > 0.7) {
      this.lastWarn = t;
      this.beep('warn');
    }
  }

  /**
   * Noise of other craft in the air, nearest first (8.12.2026, 13.11): engines and thrusters of ships and
   * jetpacks other than one's own. gain 0..1 already has the distance in it, muffle 0..1 the air's dulling,
   * pan −1 (left) … 1 (right).
   */
  remote(list: { gain: number; muffle: number; pan: number }[]) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < this.remotes.length; i++) {
      const v = this.remotes[i], s = list[i];
      const g = this.mode === 'off' ? 0 : Math.max(0, Math.min(1, s?.gain ?? 0)) * 0.5;
      v.gain.gain.setTargetAtTime(g, t, 0.12);
      if (s) {
        v.filter.frequency.setTargetAtTime(900 - 780 * Math.max(0, Math.min(1, s.muffle)), t, 0.2);
        v.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, s.pan)), t, 0.1);
      }
    }
  }

  /** a crash or a bump; travels through the hull, so it is heard everywhere. delay: seconds until it arrives */
  impact(speed: number, delay = 0, volume = 1) {
    if (!this.ctx || this.mode === 'off' || volume <= 0.002) return;
    const ctx = this.ctx, t = ctx.currentTime + Math.max(0, delay);
    const strength = Math.min(1, speed / 15);
    const v = Math.min(1, volume);
    // crunch
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = (0.5 + Math.random() * 0.3) * this.pitch;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = (600 + strength * 2400) * this.pitch;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime((0.25 + strength * 0.75) * v, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25 + strength * 0.6);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t, Math.random());
    src.stop(t + 1.2);
    // thump
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(110 * this.pitch, t);
    o.frequency.exponentialRampToValueAtTime(35 * this.pitch, t + 0.35);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime((0.3 + strength * 0.6) * v, t + 0.01);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    o.connect(og).connect(this.sfx);
    o.start(t);
    o.stop(t + 0.5);
  }

  /** the crack of breaking the sound barrier; delay: seconds until it reaches the listener (the air's travel time) */
  boom(strength = 1, delay = 0) {
    if (!this.ctx || this.mode === 'off') return;
    const ctx = this.ctx, t = ctx.currentTime + Math.max(0, delay);
    // a sharp crack: a burst of noise through a high-pass …
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = (0.9 + Math.random() * 0.2) * this.pitch;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 900 * this.pitch;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2 + 0.6 * Math.min(1, strength), t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    src.connect(hp).connect(g).connect(this.sfx);
    src.start(t, Math.random());
    src.stop(t + 0.4);
    // … and a low thump behind it
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(90 * this.pitch, t);
    o.frequency.exponentialRampToValueAtTime(40 * this.pitch, t + 0.25);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.25 * Math.min(1, strength), t + 0.01);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(og).connect(this.sfx);
    o.start(t);
    o.stop(t + 0.4);
  }

  /** the ship blows up: a crash, then a long low rumble. delay and volume as in impact() */
  explosion(delay = 0, volume = 1) {
    this.impact(40, delay, volume);
    if (!this.ctx || this.mode === 'off' || volume <= 0.002) return;
    const ctx = this.ctx, t = ctx.currentTime + Math.max(0, delay);
    const v = Math.min(1, volume);
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    src.playbackRate.value = 0.35 * this.pitch;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1800 * this.pitch, t);
    f.frequency.exponentialRampToValueAtTime(120 * this.pitch, t + 2.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    src.connect(f).connect(g).connect(this.sfx);
    src.start(t, Math.random());
    src.stop(t + 2.5);
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(70 * this.pitch, t);
    o.frequency.exponentialRampToValueAtTime(22 * this.pitch, t + 1.2);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.9 * v, t + 0.02);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(og).connect(this.sfx);
    o.start(t);
    o.stop(t + 1.5);
  }

  /** gear touching the ground */
  touch(speed: number) {
    this.impact(Math.min(4, speed) * 0.8);
  }

  /** cockpit beep: mode changes and warnings; heard in every mode except off */
  beep(kind: 'mode' | 'warn' | 'land') {
    if (!this.ctx || this.mode === 'off') return;
    const ctx = this.ctx, t = ctx.currentTime;
    const notes = kind === 'mode' ? [880, 1175] : kind === 'land' ? [660, 880, 1320] : [520, 390, 520, 390];
    notes.forEach((hz, i) => {
      const o = ctx.createOscillator();
      o.type = kind === 'warn' ? 'square' : 'sine';
      o.frequency.value = hz;
      const g = ctx.createGain();
      const s = t + i * (kind === 'warn' ? 0.16 : 0.09);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(kind === 'warn' ? 0.06 : 0.12, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.14);
      o.connect(g).connect(this.sfx);
      o.start(s);
      o.stop(s + 0.16);
    });
  }
}
