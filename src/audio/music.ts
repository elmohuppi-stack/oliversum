// Generative ambient music: slow pad chords and sparse bell notes, with a small reverb and echo.
// Original, made on the fly; it never repeats exactly.

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

// D major colours: Dmaj9, Bm11, Gmaj7(#11), Asus4(add9)
const CHORDS = [
  [50, 57, 61, 64, 66],
  [47, 54, 57, 62, 64],
  [43, 50, 54, 59, 61],
  [45, 52, 57, 59, 62],
];
const BELLS = [74, 76, 78, 81, 83, 86, 88, 90];
const CHORD_TIME = 9;

export class Music {
  private out: GainNode;
  private pad: BiquadFilterNode;
  private send: GainNode;
  private timer: number | null = null;
  private nextChord = 0;
  private nextBell = 0;
  private chord = 0;
  private rand = Math.random;

  constructor(private ctx: AudioContext, bus: GainNode) {
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(bus);

    // reverb from a decaying noise impulse, plus a soft echo
    const len = ctx.sampleRate * 3.5;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const verb = ctx.createConvolver();
    verb.buffer = ir;
    const verbGain = ctx.createGain();
    verbGain.gain.value = 0.55;
    verb.connect(verbGain).connect(this.out);
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.62;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const dl = ctx.createBiquadFilter();
    dl.type = 'lowpass';
    dl.frequency.value = 1800;
    delay.connect(dl).connect(fb).connect(delay);
    dl.connect(this.out);

    this.send = ctx.createGain();
    this.send.connect(verb);
    this.send.connect(delay);

    this.pad = ctx.createBiquadFilter();
    this.pad.type = 'lowpass';
    this.pad.frequency.value = 1300;
    this.pad.connect(this.out);
    this.pad.connect(this.send);
  }

  setVolume(v: number) {
    this.out.gain.setTargetAtTime(v * 0.5, this.ctx.currentTime, 0.8);
  }

  start() {
    if (this.timer !== null) return;
    const t = this.ctx.currentTime + 0.2;
    this.nextChord = t;
    this.nextBell = t + 3;
    this.timer = window.setInterval(() => this.tick(), 250);
  }

  stop() {
    if (this.timer === null) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  private tick() {
    const now = this.ctx.currentTime;
    while (this.nextChord < now + 1) {
      this.playChord(CHORDS[this.chord], this.nextChord);
      // mostly forward, sometimes back, so the order wanders
      this.chord = (this.chord + (this.rand() < 0.8 ? 1 : 3)) % CHORDS.length;
      this.nextChord += CHORD_TIME;
    }
    while (this.nextBell < now + 1) {
      this.playBell(BELLS[(this.rand() * BELLS.length) | 0], this.nextBell);
      this.nextBell += 1.8 + this.rand() * 4.5;
    }
  }

  private playChord(notes: number[], t: number) {
    const ctx = this.ctx;
    const dur = CHORD_TIME + 4;
    for (const m of notes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.045, t + 3);
      g.gain.setValueAtTime(0.045, t + CHORD_TIME - 1);
      g.gain.linearRampToValueAtTime(0, t + dur);
      g.connect(this.pad);
      for (const [type, cents] of [['triangle', -5], ['sine', 6]] as const) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = midi(m);
        o.detune.value = cents;
        o.connect(g);
        o.start(t);
        o.stop(t + dur + 0.1);
      }
    }
  }

  private playBell(m: number, t: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
    g.connect(this.send);
    g.connect(this.out);
    [1, 2.01, 3.98].forEach((mul, i) => {
      const o = ctx.createOscillator();
      o.frequency.value = midi(m) * mul;
      const og = ctx.createGain();
      og.gain.value = [1, 0.25, 0.08][i];
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + 3.6);
    });
  }
}
