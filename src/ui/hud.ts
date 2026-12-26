// HUD: height, speeds, orbit, mode and thrust, hull, velocity marker, mouse stick and short messages.
import { PerspectiveCamera, Vector3 } from 'three';
import { deltaV, lightness } from '../ship/fuel';
import { machOf, noFire } from '../physics/sound';
import { airPressure } from '../physics/gravity';
import { orbitFromState } from '../orbit/kepler';
import { HULL_MAX, type Mode, type ShipState } from '../ship/flight';
import { isFalkeClass, type ShipSpec } from '../ship/spec';
import type { PlanetDef } from '../world/types';
import { VERSION } from '../version';
import { tr, tf } from '../i18n';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** a target body as the HUD needs it */
export interface TargetInfo {
  name: string;
  /** target centre relative to the ship, render frame */
  rel: Vector3;
  /** distance to the surface, m */
  dist: number;
  /** speed towards the target, m/s (negative: moving away) */
  closing: number;
  /** speed across the line of sight, m/s: what makes you miss */
  side: number;
  /** ship velocity relative to the target, render frame */
  relVel: Vector3;
  /** closest approach on the current path, as text ("2.40 km in 3:10"), or '' when unknown */
  approach: string;
}

/** bar length for a speed: logarithmic, 1 m/s is short, 1000 m/s long */
const barLen = (v: number) => Math.min(70, 18 * Math.log10(1 + Math.abs(v)));
const fmtV = (v: number) => (Math.abs(v) >= 100 ? Math.abs(v).toFixed(0) : Math.abs(v).toFixed(1));

/** on foot the HUD shows the astronaut instead of the ship */
export interface FootHud {
  mode: string;
  pos: Vector3;
  vel: Vector3;
  /** feet over the ground, m */
  altitude: number;
  onGround: boolean;
  /** jetpack: 0..1 of its push, and delta-v left of a full pack */
  thrust: number;
  jet: number;
  jetMax: number;
}

/** the flight mode's name, in the current language */
export const MODE_NAME = (m: Mode): string => tr({ landed: 'Gelandet', hover: 'Schweben', flight: 'Flug', full: 'Ganzkontrolle' }[m]);

export const fmtDist = (m: number) => (Math.abs(m) >= 10000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`);
/** pressure for the HUD: bar, mbar or Pa, whichever reads best (9.12.2026) */
export const fmtPress = (pa: number) => (pa <= 0 ? '–' : pa >= 10000 ? `${(pa / 1e5).toFixed(2)} bar` : pa >= 100 ? `${Math.round(pa / 100)} mbar` : `${pa.toFixed(1)} Pa`);

export class Hud {
  private mode = $('hMode');
  private alt = $('hAlt');
  private vs = $('nVs');
  private spd = $('hSpd');
  private hs = $('hHs');
  private apPe = $('hApPe');
  private altK = $('hAltK');
  /** the altitude box shows the height over the ground; clicking it (or C) switches to the height over the sea */
  private altRef = false;
  private press = $('hPress');
  private apPeK = $('hApPeK');
  private tgtPanel = $('nTgt');
  private tgtName = $('nTName');
  private tgtDist = $('nTDist');
  private tgtRel = $('nTRel');
  private tgtApp = $('nTApp');
  private tgtMark = $('targetMark');
  private tv = $('tgtVel');
  private tvH = this.tv.querySelector('.h') as HTMLElement;
  private tvV = this.tv.querySelector('.v') as HTMLElement;
  private tvHN = this.tv.querySelector('.hn') as HTMLElement;
  private tvVN = this.tv.querySelector('.vn') as HTMLElement;
  private tvC = this.tv.querySelector('.cn') as HTMLElement;
  private tvN = this.tv.querySelector('.nm') as HTMLElement;
  private camR = new Vector3();
  private camU = new Vector3();
  private thrust = $('hThrustBar');
  private level = $('hLevel');
  private air = $('hAir');
  private fuelK = $('hFuelK');
  /** the way to a moon's low orbit, set by the game while a moon is the target (roadmap 2.2) */
  private reachText = '';
  setReach(text: string) { this.reachText = text; }
  private fuelBar = $('hFuelBar');
  private hull = Array.from($('hHull').querySelectorAll('i'));
  private keys = $('keys');
  private pro = $('prograde');
  private retro = $('retrograde');
  private status = $('hStatus');
  private stick = $('stick');
  private latch = $('hLatch');
  private heat = $('heat');
  private stickDot = $('stickDot');
  private toastEl = $('toast');
  private fpsEl = $('fps');
  private toastTimer = 0;
  private textTimer = 0;
  private frames = 0;
  private fpsTime = 0;
  private v = new Vector3();

  constructor() {
    // the altitude box is clickable (0.6.60): ground <-> sea; also on C, because in flight the pointer is locked
    const b = $('hAltK').parentElement as HTMLElement;
    b.style.pointerEvents = 'auto';
    b.style.cursor = 'pointer';
    b.addEventListener('click', () => { this.altRef = !this.altRef; });
  }

  /** C (and the click) switch the altitude box between ground and sea */
  toggleAltRef(): void {
    this.altRef = !this.altRef;
  }

  toast(text: string, warn = false) {
    this.toastEl.textContent = text;
    this.toastEl.classList.toggle('warn', warn);
    this.toastEl.classList.add('on');
    this.toastTimer = 2.6;
  }

  /** names of the keys held on with the latch key, empty to hide */
  setLatched(names: string[]) {
    this.latch.textContent = names.length ? tf('Festgehalten: {names}', { names: names.join(' + ') }) : '';
    this.latch.style.display = names.length ? 'block' : 'none';
  }

  /** a line under the mode, such as the autopilot or the time warp; empty to hide */
  setStatus(text: string) {
    if (this.status.textContent !== text) this.status.textContent = text;
    this.status.style.display = text ? 'block' : 'none';
  }

  /**
   * After Outer Wilds: around the target symbol, how the ship moves relative to the target, as seen
   * on the screen: right/left and up/down as bars (logarithmic) with numbers, the closing speed below.
   * Off screen it waits at the edge, on the side where the target is.
   */
  private targetVelocity(target: TargetInfo, cam: PerspectiveCamera, onScreen: boolean) {
    const W = innerWidth, H = innerHeight;
    let x = ((this.v.x + 1) / 2) * W, y = ((1 - this.v.y) / 2) * H;
    if (!onScreen) {
      // behind the camera the projection mirrors: flip it, then push to the edge
      let dx = this.v.x, dy = this.v.y;
      if (this.v.z > 1) {
        dx = -dx;
        dy = -dy;
      }
      const m = Math.max(Math.abs(dx), Math.abs(dy), 1e-6);
      x = ((dx / m + 1) / 2) * W;
      y = ((1 - dy / m) / 2) * H;
    }
    x = Math.min(W - 110, Math.max(110, x));
    y = Math.min(H - 110, Math.max(110, y));
    this.tv.style.display = 'block';
    this.tv.style.transform = `translate(${x}px, ${y}px)`;
    this.camR.setFromMatrixColumn(cam.matrixWorld, 0);
    this.camU.setFromMatrixColumn(cam.matrixWorld, 1);
    const vx = target.relVel.dot(this.camR), vy = target.relVel.dot(this.camU);
    const lx = barLen(vx), ly = barLen(vy);
    this.tvH.style.width = `${lx}px`;
    this.tvH.style.left = vx >= 0 ? '20px' : `${-20 - lx}px`;
    this.tvHN.style.left = vx >= 0 ? `${26 + lx}px` : `${-26 - lx}px`;
    this.tvHN.style.transform = vx >= 0 ? 'translateY(-50%)' : 'translate(-100%, -50%)';
    this.tvHN.textContent = `${vx >= 0 ? '→' : '←'} ${fmtV(vx)}`;
    this.tvV.style.height = `${ly}px`;
    this.tvV.style.top = vy >= 0 ? `${-20 - ly}px` : '20px';
    this.tvVN.style.top = vy >= 0 ? `${-26 - ly}px` : `${26 + ly}px`;
    this.tvVN.style.transform = vy >= 0 ? 'translate(-50%, -100%)' : 'translateX(-50%)';
    this.tvVN.textContent = `${vy >= 0 ? '↑' : '↓'} ${fmtV(vy)}`;
    this.tvC.textContent = `${target.closing >= 0 ? tr('nähert') : tr('entfernt')} ${fmtV(target.closing)} m/s`;
    // off screen the target symbol is missing: name it in the middle of the cross
    this.tvN.style.display = onScreen ? 'none' : 'block';
    if (!onScreen) this.tvN.textContent = target.name;
  }

  /** puts a screen marker in a world direction; hidden when behind the camera */
  private marker(el: HTMLElement, dir: Vector3, cam: PerspectiveCamera) {
    this.v.copy(dir).normalize().multiplyScalar(1000).add(cam.position).project(cam);
    const visible = this.v.z < 1 && Math.abs(this.v.x) < 1.1 && Math.abs(this.v.y) < 1.1;
    el.style.display = visible ? 'block' : 'none';
    el.style.left = `${((this.v.x + 1) / 2) * innerWidth}px`;
    el.style.top = `${((1 - this.v.y) / 2) * innerHeight}px`;
  }

  /** refVel: the velocity the pro- and retrograde markers show (relative to the body or the target);
   *  ground: the velocity over the turning ground, for the speed numbers (the orbit uses the real one) */
  update(s: ShipState, p: PlanetDef, spec: ShipSpec, cam: PerspectiveCamera, dt: number, hint: string, stick: { x: number; y: number } | null, target: TargetInfo | null = null, refVel: Vector3 = s.vel, foot: FootHud | null = null, ground: Vector3 | null = null) {
    // target: a marker in the direction of its centre, and distance and closing speed
    if (target) {
      this.v.copy(target.rel).add(cam.position).project(cam);
      const visible = this.v.z < 1 && Math.abs(this.v.x) < 1 && Math.abs(this.v.y) < 1;
      this.tgtMark.style.display = visible ? 'block' : 'none';
      this.tgtMark.style.left = `${((this.v.x + 1) / 2) * innerWidth}px`;
      this.tgtMark.style.top = `${((1 - this.v.y) / 2) * innerHeight}px`;
      (this.tgtMark.firstChild as HTMLElement).textContent = target.name;
      this.targetVelocity(target, cam, visible);
    } else {
      this.tgtMark.style.display = 'none';
      this.tv.style.display = 'none';
    }
    this.tgtPanel.classList.toggle('empty', !target);
    this.heat.style.opacity = String(Math.min(1, s.heat * 1.6));
    this.heat.style.display = s.heat > 0.05 ? 'block' : 'none';
    this.toastTimer -= dt;
    if (this.toastTimer <= 0) this.toastEl.classList.remove('on');
    this.frames++;
    this.fpsTime += dt;
    if (this.fpsTime >= 0.5) {
      this.fpsEl.textContent = `v${VERSION} · ${Math.round(this.frames / this.fpsTime)} fps`;
      this.frames = 0;
      this.fpsTime = 0;
    }

    // markers every frame, numbers ten times a second
    const pos = foot?.pos ?? s.pos, vel = foot?.vel ?? s.vel;
    const speed = (ground ?? vel).length();
    if (refVel.length() > 0.5) {
      this.marker(this.pro, refVel, cam);
      this.marker(this.retro, this.v.copy(refVel).negate(), cam);
    } else {
      this.pro.style.display = 'none';
      this.retro.style.display = 'none';
    }
    this.stick.style.display = stick ? 'block' : 'none';
    if (stick) this.stickDot.style.transform = `translate(${stick.x * 50}px, ${stick.y * 50}px)`;

    this.textTimer -= dt;
    if (this.textTimer > 0) return;
    this.textTimer = 0.1;

    const up = pos.clone().normalize();
    const vUp = (ground ?? vel).dot(up);
    const vH = Math.sqrt(Math.max(0, speed * speed - vUp * vUp));
    // the slow vehicles have their own words: the car drives, the balloon makes a "Fahrt" as balloonists say
    const slow = spec.kind === 'auto' ? (s.mode === 'landed' ? tr('Steht') : tr('Fährt'))
      : spec.kind === 'ballon' ? (s.mode === 'landed' ? tr('Am Boden') : tr('Fahrt'))
      : spec.kind === 'flieger' ? (s.mode === 'landed' ? tr('Steht') : s.touching ? tr('Rollt') : tr('Flug')) : null;
    this.mode.textContent = foot ? foot.mode : slow ?? (s.manual && s.mode === 'flight' ? tr('Flug ohne Hilfe') : MODE_NAME(s.mode));
    // from 80 % of what the airframe takes it is shown, over 100 % in red
    const shown = !foot && s.mode !== 'landed' && (s.strain ?? 0) > 0.8;
    if (shown) this.mode.textContent += ` · ${tr('Belastung')}\u00a0${Math.round(s.strain! * 100)}\u00a0%`;
    this.mode.style.color = shown && s.strain! > 1 ? '#ff6b5e' : '';
    // one hint per line in the fold-out box
    this.keys.textContent = hint.split(' · ').join('\n');
    const airAlt = Math.max(0, foot ? foot.altitude : s.altitude - spec.groundOffset);
    // 0.6.60: the box switches between the height over the ground and over the sea (click or C)
    const seaAltNow = Math.max(0, pos.length() - p.radius - (p.seaLevel ?? 0));
    this.altK.textContent = p.star ? tr('Abstand zur Sonne') : this.altRef ? tr('Höhe über Meer') : tr('Höhe über Grund');
    this.alt.textContent = fmtDist(p.star || !this.altRef ? airAlt : seaAltNow);
    // the world's pressure next to the altitude (9.12.2026): only where the body's data knows one
    // the pressure belongs to the altitude over SEA level, not over the local ground (9.12.2026)
    // over SEA level, taken from the position like the Mach number does - s.altitude is over the local ground
    const seaAlt = Math.max(0, pos.length() - p.radius - (p.seaLevel ?? 0));
    // 0.6.65: the air is warmer at the equator than at the poles (the ground data is the mean over the planet)
    const lat = (Math.asin(Math.max(-1, Math.min(1, up.y))) * 180) / Math.PI;
    this.press.textContent = p.star || !p.atmosphere || !p.atmosphere.p0 ? '–' : fmtPress(airPressure(p, seaAlt));
    this.apPeK.textContent = tf('Bahn um {name} · Apo · Peri', { name: p.name });
    if (target) {
      const c = target.closing;
      this.tgtName.textContent = tf('Ziel {name}', { name: target.name });
      this.tgtDist.textContent = fmtDist(target.dist);
      this.tgtRel.textContent = `${fmtV(target.relVel.length())} m/s · ${c >= 0 ? '→' : '←'} ${fmtV(c)}`;
      this.tgtApp.textContent = target.approach || '–';
    }
    this.vs.textContent = `${vUp >= 0 ? '↑' : '↓'} ${Math.abs(vUp).toFixed(1)} m/s`;
    // the air of this world is slow (a third of Earth's, plan 13.6): say how fast one is, compared to the sound
    const mach = p.atmosphere && !foot ? machOf(p, pos.length() - p.radius - (p.seaLevel ?? 0), (ground ?? s.vel).length(), lat) : 0;
    this.spd.textContent = `${speed.toFixed(1)} m/s${mach >= 0.9 ? ` · Mach ${mach.toFixed(1)}` : ''}`;
    this.hs.textContent = `${vH.toFixed(1)} m/s`;
    const sea = p.radius + (p.seaLevel ?? 0);
    const o = orbitFromState(p.gm, pos, vel);
    if ((foot ? foot.onGround : s.mode === 'landed') || pos.length() > p.soi) this.apPe.textContent = '–';
    else if (!o.bound) this.apPe.textContent = tf('Flucht · {d}', { d: fmtDist(o.periapsis - sea) });
    else this.apPe.textContent = `${fmtDist(o.apoapsis - sea)} · ${fmtDist(o.periapsis - sea)}`;
    this.hull.forEach((el, i) => el.classList.toggle('off', i >= s.hull));
    this.level.textContent = !foot && s.mode === 'flight'
      ? tf('· Stufe {v} %{rev}', { v: Math.round(Math.abs(s.throttle) * 100), rev: s.throttle < 0 ? tr(' rückwärts') : '' }) : '';
    if (foot) {
      this.thrust.style.width = `${Math.min(100, foot.thrust * 100)}%`;
      this.air.textContent = '';
      const share = foot.jet / foot.jetMax;
      this.fuelBar.style.width = `${Math.max(0, Math.min(100, share * 100))}%`;
      this.fuelBar.parentElement!.classList.toggle('low', share < 0.15);
      this.fuelK.textContent = tf('Jetpack · Δv {dv} m/s', { dv: foot.jet.toFixed(0) });
      return;
    }
    const maxA = (s.mode === 'flight' ? spec.mainAccel : spec.hoverAccel) * lightness(spec, s.fuel);
    // the balloon has no engine to push: the bar shows its burner
    this.thrust.style.width = `${Math.min(100, (maxA > 0 ? s.thrust.length() / maxA : s.engine) * 100)}%`;
    const pushing = s.thrust.lengthSq() > 0.01;
    // in air without oxygen nothing burns: the engines push with electric propellers
    const air = tr(noFire(p) ? tr('Propeller') : tr('Luft'));
    this.air.textContent = !isFalkeClass(spec.kind) ? '' : pushing ? (s.airShare > 0.995 ? tf('· {air}', { air }) : s.airShare > 0.005 ? tf('· {air} {pct} %', { air, pct: Math.round(s.airShare * 100) }) : tr('· Rakete')) : '';
    const share = s.fuel / spec.fuelMass;
    this.fuelBar.style.width = `${Math.max(0, Math.min(100, share * 100))}%`;
    this.fuelBar.parentElement!.classList.toggle('low', share < 0.15);
    // the slow vehicles use so little that a delta-v means nothing; what drives them is open (at 1 % O₂ nothing
    // burns in the open air, weltenbau Frage 62)
    this.fuelK.textContent = !isFalkeClass(spec.kind) ? tr('Vorrat · reicht lange') : tf('Treibstoff · Δv {dv} m/s', { dv: deltaV(spec, s.fuel).toFixed(0) }) + (this.reachText ? ` · ${this.reachText}` : '');
    if (this.hull.length !== HULL_MAX) console.warn('HUD hull segments do not match HULL_MAX');
  }
}
