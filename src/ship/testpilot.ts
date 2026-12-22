// A pilot that flies by itself, for tests (Roadmap 2.2): with the game's own flight model and orbits, without a browser, it takes a
// ship from the space centre into orbit, to the moon Kiesel, lands there on the station, and comes home. It is a plain pilot, not
// a clever one: what it manages, a player with the map and the manoeuvre nodes can manage too. Not used by the game.
import { Quaternion, Vector3 } from 'three';
import { coast } from '../orbit/warp';
import { orbitFromState, propagate } from '../orbit/kepler';
import { airDensity } from '../physics/gravity';
import { groundRadius, surfaceRadius } from '../physics/ground';
import { airFactorSea, soundSpeed } from '../physics/sound';
import { groundVel, surfaceVel, toBody, toFixed } from '../physics/spin';
import { positionAt, setTime, velocityAt, type Body, type StarSystem } from '../systems/system';
import { randDir, rng } from '../world/noise';
import type { PlanetDef } from '../world/types';
import { aero, newAeroResult } from './aero';
import { basisQuat, noControls, spawnOnPad, step, type Controls, type ShipEvent, type ShipState } from './flight';
import { deltaV } from './fuel';
import type { ShipSpec } from './spec';

export interface Leg { name: string; dv: number; minutes: number }

export class TestPilot {
  s: ShipState;
  t = 0;
  body: Body;
  readonly legs: Leg[] = [];
  readonly hits: ShipEvent[] = [];
  /** where things went, for the log */
  readonly notes: string[] = [];
  private dv0: number;
  private t0 = 0;

  constructor(readonly sys: StarSystem, readonly spec: ShipSpec) {
    this.body = sys.bodies[0];
    setTime(sys, 0);
    this.s = spawnOnPad(this.body.def, spec);
    this.dv0 = this.dv;
  }

  get p(): PlanetDef { return this.body.def; }
  get dv() { return deltaV(this.spec, this.s.fuel); }
  get up() { return this.s.pos.clone().normalize(); }
  get seaAlt() { return this.s.pos.length() - this.p.radius - (this.p.seaLevel ?? 0); }
  get fwd() { return new Vector3(0, 0, 1).applyQuaternion(this.s.rot); }
  private bodyOf(id: string) { return this.sys.bodies.find((b) => b.def.id === id)!; }

  /** ends a leg: what it cost and how long it took */
  leg(name: string) {
    this.legs.push({ name, dv: Math.round(this.dv0 - this.dv), minutes: +((this.t - this.t0) / 60).toFixed(1) });
    this.dv0 = this.dv;
    this.t0 = this.t;
  }

  /** flies with the controls `steer` sets until it returns true; throws after `limit` seconds or when the ship is lost */
  fly(what: string, limit: number, steer: (c: Controls) => boolean, dt = 1 / 60) {
    const end = this.t + limit;
    for (;;) {
      const c = noControls();
      if (steer(c)) return;
      if (this.t > end) throw new Error(`${what}: nicht fertig nach ${limit} s (Höhe ${this.seaAlt.toFixed(0)} m, ${this.s.vel.length().toFixed(0)} m/s, Δv ${this.dv.toFixed(0)})`);
      const ev = step(this.s, c, this.p, this.spec, dt, [], { time: this.t });
      this.t += dt;
      setTime(this.sys, this.t);
      for (const e of ev) if (e.type === 'hit' || e.type === 'destroyed') this.hits.push(e);
      if (this.s.hull <= 0) throw new Error(`${what}: Schiff verloren (Höhe ${this.seaAlt.toFixed(0)} m, ${this.s.vel.length().toFixed(0)} m/s)`);
    }
  }

  /** on rails, as with the time warp */
  coast(seconds: number) {
    const r = coast(this.sys, this.body, this.s.pos, this.s.vel, this.t, seconds);
    this.t = r.t;
    this.body = r.body;
    setTime(this.sys, this.t);
    return r;
  }

  /** burns until the velocity (relative to the body) has changed by dv */
  burn(what: string, dv: Vector3) {
    const left = dv.clone();
    let turned = false;
    this.s.spin.set(0, 0, 0);
    this.fly(what, 240, (c) => {
      const n = left.length();
      // done, or what is left lies across the nose and is too little to turn for
      if (n < 0.3 || (turned && n < 3 && left.dot(this.fwd) < 0.1)) return true;
      c.request = 'flight';
      const dir = left.clone().divideScalar(n);
      c.aim = turned && n < 3 ? this.fwd : dir;
      if (this.fwd.angleTo(dir) < 0.05) turned = true;
      if (turned && this.fwd.dot(dir) > 0) c.throttle = Math.min(1, n / (this.spec.mainAccel * 0.3));
      // what the engine gave in the last step: the change of velocity without gravity
      left.addScaledVector(this.s.thrust, -1 / 60);
      return false;
    });
  }

  // ---------- the legs ----------

  /** from the pad into a circular orbit of this height (m over the sea), eastward */
  toOrbit(height: number) {
    this.fly('Abheben', 60, (c) => { c.request = 'hover'; c.move.y = 1; return this.s.altitude > 120; });
    const { gm, radius, spin } = this.p, target = radius + height;
    const east = () => new Vector3().crossVectors(spin!.w, this.s.pos).normalize();
    // up on the propellers as far as they carry, then the rocket, turning over slowly
    this.fly('Aufstieg', 400, (c) => {
      const up = this.up, alt = this.seaAlt, v = surfaceVel(this.p, this.s.pos, this.s.vel).length();
      c.request = 'flight';
      const pitch = alt < 3000 ? 1.45 : Math.max(0.12, 1.1 * (1 - (alt - 3000) / 16000));
      c.aim = up.clone().multiplyScalar(Math.sin(pitch)).addScaledVector(east(), Math.cos(pitch));
      c.throttle = alt < 2500 ? Math.min(1, Math.max(0.55, (105 - v) * 0.1)) : 1;
      const o = orbitFromState(gm, this.s.pos, this.s.vel);
      return o.apoapsis >= target;
    });
    // out of the air without engine, then on rails nearly to the highest point
    this.fly('Ausrollen', 400, () => this.seaAlt > this.p.atmosphere!.top + 100 || this.s.vel.dot(this.up) < 5);
    while (this.s.vel.dot(this.up) > 12) this.coast(1);
    const h = this.s.pos.clone().cross(this.s.vel).normalize();
    this.burn('Kreisbahn', h.cross(this.up).multiplyScalar(Math.sqrt(gm / this.s.pos.length())).sub(this.s.vel));
  }

  /** the burn that meets the moon `id`: waits in orbit for the first good moment, then corrects once on the way */
  toMoon(id: string) {
    const moon = this.bodyOf(id), home = this.body, gm = this.p.gm, a2 = (moon.orbit as { a: number }).a;
    const at = (t: number, out = new Vector3()) => positionAt(moon, t, out).sub(positionAt(home, t, new Vector3()));
    const r = new Vector3(), v = new Vector3(), q = new Vector3(), w = new Vector3(), m = new Vector3();
    let best = { miss: Infinity, tb: 0, dv: 0, ta: 0 };
    const r1 = this.s.pos.length(), vc = Math.sqrt(gm / r1);
    const hoh = vc * (Math.sqrt((2 * a2) / (r1 + a2)) - 1);
    search: for (let tb = 60; tb < 48 * 3600; tb += 15) {
      propagate(gm, this.s.pos, this.s.vel, tb, r, v);
      for (const f of [1, 1.03, 1.08]) {
        const va = v.clone().multiplyScalar(1 + (hoh * f) / vc);
        for (let ta = 1600; ta <= 3200; ta += 50) {
          propagate(gm, r, va, ta, q, w);
          const miss = q.distanceTo(at(this.t + tb + ta, m));
          if (miss < best.miss) best = { miss, tb, dv: hoh * f, ta };
        }
        // the first that comes so close that the correction on the way costs only a few m/s
        if (best.miss < 12000) break search;
      }
    }
    this.notes.push(`${id}: Wartezeit ${(best.tb / 60).toFixed(0)} min, Schub ${best.dv.toFixed(0)} m/s, Vorbeiflug ohne Korrektur ${(best.miss / 1000).toFixed(1)} km`);
    this.coast(best.tb - best.dv / this.spec.mainAccel / 2);
    this.burn('Abflug', this.s.vel.clone().normalize().multiplyScalar(best.dv));
    this.coast(120);
    // the correction: the small change of velocity that brings the ship to where the moon will be (Newton's method)
    const ta = best.ta - 120, aim = at(this.t + ta), vel = this.s.vel.clone();
    for (let k = 0; k < 6; k++) {
      propagate(gm, this.s.pos, vel, ta, q, w);
      const e = aim.clone().sub(q), col = [0, 1, 2].map((i) => {
        const vi = vel.clone().setComponent(i, vel.getComponent(i) + 0.1);
        propagate(gm, this.s.pos, vi, ta, r, w);
        return r.clone().sub(q).multiplyScalar(10);
      });
      const det = col[0].dot(col[1].clone().cross(col[2]));
      vel.add(new Vector3(e.dot(col[1].clone().cross(col[2])), col[0].dot(e.clone().cross(col[2])), col[0].dot(col[1].clone().cross(e))).divideScalar(det));
    }
    this.burn('Korrektur', vel.sub(this.s.vel));
    for (let i = 0; i < 400 && this.body !== moon; i++) this.coast(20);
    if (this.body !== moon) throw new Error(`${id} verfehlt`);
  }

  /** flies through space to a point over the ground (unit direction in the body frame, metres from the centre), round the body if it is in the way */
  private goTo(what: string, dir: Vector3, radius: number, near: number, speed: number) {
    const clear = this.p.radius + this.highest() + 400;
    this.fly(what, 3000, (c) => {
      const goal = toFixed(this.p, dir).multiplyScalar(radius), pos = this.s.pos, wp = goal.clone();
      const seg = goal.clone().sub(pos), u = Math.max(0, Math.min(1, -pos.dot(seg) / seg.lengthSq()));
      if (pos.clone().addScaledVector(seg, u).length() < Math.min(clear, radius, pos.length()) - 1) {
        // over the horizon: a point a third of the way round, high enough
        const a = pos.clone().normalize(), b = goal.clone().normalize(), ang = a.angleTo(b);
        const axis = a.clone().cross(b).normalize();
        wp.copy(a.applyAxisAngle(axis, Math.min(ang, 0.7))).multiplyScalar(Math.max(clear * 1.25, radius));
      }
      const to = wp.clone().sub(pos), d = to.length();
      const rel = this.s.vel.clone().sub(groundVel(this.p, pos));
      if (wp.equals(goal) && d < near && rel.length() < 12) return true;
      const want = to.multiplyScalar(Math.min(speed, Math.sqrt(2 * 5 * d) * 0.8, 6 + d * 0.15) / Math.max(d, 1e-6));
      const g = pos.clone().multiplyScalar(-this.p.gm / pos.length() ** 3);
      const acc = want.sub(rel).multiplyScalar(0.6).sub(g), n = acc.length();
      c.request = 'flight';
      c.aim = acc.clone().divideScalar(n);
      // small errors wait: turning about for every breath costs more than it brings
      if (n > (d > 3000 ? 4 : 1) && this.fwd.dot(c.aim) > 0.97) c.throttle = Math.min(1, n / this.spec.mainAccel);
      return false;
    }, 1 / 30);
  }

  private highestOf = new Map<PlanetDef, number>();
  private highest() {
    let h = this.highestOf.get(this.p);
    if (h === undefined) {
      const r = rng(5);
      h = 0;
      for (let i = 0; i < 2000; i++) h = Math.max(h, this.p.height(randDir(r)));
      this.highestOf.set(this.p, h);
    }
    return h;
  }

  /** hovers to a place on the ground (unit direction, body frame) and sets down there */
  private setDown(what: string, dir: Vector3, limit = 1500) {
    this.fly(what, limit, (c) => {
      if (this.s.mode === 'landed') return this.s.asleep;
      const goal = toFixed(this.p, dir), up = this.up, right = new Vector3().crossVectors(this.s.heading, up);
      const to = goal.multiplyScalar(this.s.pos.length()).sub(this.s.pos);
      to.addScaledVector(up, -to.dot(up));
      const d = to.length();
      if (this.s.mode !== 'hover') c.request = 'hover';
      to.multiplyScalar(Math.min(1, (d * 0.12) / this.spec.hoverSpeed) / Math.max(d, 1e-6));
      c.move.set(to.dot(right), 0, to.dot(this.s.heading));
      c.move.y = d < 4 ? -1 : d < 60 && this.s.altitude > 60 ? -0.6 : this.s.altitude < 60 ? 0.5 : this.s.altitude > 160 ? -1 : 0;
      return false;
    }, 1 / 30);
  }

  /** from the edge of the moon's sphere onto the pad of its station; fills the tank there, as the game does */
  landOnStation() {
    const pad = new Vector3(this.p.pad.x, this.p.pad.y, this.p.pad.z), full = this.p.radius + this.p.padHeight;
    this.goTo('Anflug', pad, full + 250, 100, 110);
    this.setDown('Landung', pad);
    const off = toBody(this.p, this.s.pos).normalize().angleTo(pad) * this.p.radius;
    this.notes.push(`${this.p.name}: gelandet ${off.toFixed(1)} m neben der Mitte des Landeplatzes`);
    if (this.p.refuel && off < this.p.padRadius) {
      this.leg(`Landung auf ${this.p.name}`);
      this.s.fuel = this.spec.fuelMass;
      this.dv0 = this.dv;
    }
  }

  /** from the moon's ground back into the air of its planet: leaves against the moon's motion, so the path falls to `peri` metres over the sea */
  homeFromMoon(peri: number) {
    const moon = this.body, home = moon.parent!, gm = home.def.gm;
    this.fly('Start vom Mond', 60, (c) => { c.request = 'hover'; c.move.y = 1; return this.s.altitude > 80; });
    const back = () => velocityAt(moon, this.t).sub(velocityAt(home, this.t, new Vector3())).normalize().negate();
    if (this.up.dot(back()) < 0.3) this.goTo('Um den Mond', toBody(this.p, back()), this.p.radius + this.highest() + 1500, 800, 60);
    const a = (moon.orbit as { a: number }).a, rp = home.def.radius + peri;
    const vInf = Math.sqrt(gm / a) - Math.sqrt((2 * gm * rp) / (a * (a + rp)));
    const v = Math.sqrt(vInf * vInf + (2 * this.p.gm) / this.s.pos.length());
    this.burn('Rückflug', back().multiplyScalar(v).sub(this.s.vel));
    for (let i = 0; i < 400 && this.body !== home; i++) this.coast(20);
    if (this.body !== home) throw new Error('kommt nicht vom Mond weg');
    // one correction: the speed across that lets the path come down to peri
    const up = this.up, vr = this.s.vel.dot(up), across = this.s.vel.clone().addScaledVector(up, -vr), dir = across.clone().normalize();
    let lo = 0, hi = across.length() * 3 + 50;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (orbitFromState(gm, this.s.pos, dir.clone().multiplyScalar(mid).addScaledVector(up, vr)).periapsis > rp) hi = mid;
      else lo = mid;
    }
    this.burn('Korrektur', dir.multiplyScalar(lo).sub(across));
    for (let i = 0; i < 2000; i++) if (this.coast(20).stop) break;
  }

  /** nose first through the air (the fins turn the nose into the wind), the wings level the path out; then on the propellers to the nearest land and down */
  landAtHome() {
    let fastest = 0, load = 0;
    const last = this.s.vel.clone(), out = newAeroResult(), still = new Vector3();
    this.fly('Eintritt', 6000, (c) => {
      const up = this.up, h = this.seaAlt, v = surfaceVel(this.p, this.s.pos, this.s.vel), n = v.length(), climb = v.dot(up);
      fastest = Math.max(fastest, n);
      load = Math.max(load, this.s.vel.distanceTo(last) * 60);
      last.copy(this.s.vel);
      c.request = 'flight';
      // the lift that brings the sinking to what suits the height, at most 3 g, and the angle of attack that gives it
      const want = -Math.max(0, Math.min(400, (h - 2500) * 0.03)), g = this.p.gm / this.s.pos.lengthSq();
      const lift = Math.max(-5, Math.min(30, g - v.lengthSq() / this.s.pos.length() + (want - climb) * 0.3));
      const across = up.clone().addScaledVector(v, -climb / (n * n)).normalize(), dir = v.clone().divideScalar(n);
      const at = (a: number) => dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(across, Math.sin(a));
      const air = airDensity(this.p, h) * airFactorSea(this.p), sound = soundSpeed(this.p, h);
      let lo = -0.05, hi = 0.22;
      for (let k = 0; k < 12; k++) {
        const a = (lo + hi) / 2, f = at(a);
        const rot = basisQuat(across.clone().addScaledVector(f, -across.dot(f)).normalize(), f);
        if (aero(this.spec.aero, v, rot, still, air, out, 0, sound).force.dot(across) < lift) lo = a;
        else hi = a;
      }
      // the fins pull the nose back into the wind: aim further out, so that what is left over is the wanted angle (as one holds a stick)
      const fins = 0.5 * air * n * n * this.spec.aero.k * this.spec.aero.weathervane;
      c.aim = at(Math.max(-0.6, Math.min(1, lo * (1 + fins / this.spec.attitudeKp))));
      c.aimUp = up;
      return n < 110 && h < 5000;
    });
    this.notes.push(`Eintritt mit ${fastest.toFixed(0)} m/s, stärkste Bremsung ${(load / 9.81).toFixed(1)} g`);
    // the nearest dry, level place
    const here = toBody(this.p, this.s.pos).normalize(), best = { d: Infinity, dir: here.clone() }, q = new Quaternion();
    const e = new Vector3(0, 1, 0).cross(here).normalize();
    for (let s = 0; s < 40000 && best.d === Infinity; s += 500) for (let k = 0; k < 48; k++) {
      const d = here.clone().applyAxisAngle(e, s / this.p.radius).applyQuaternion(q.setFromAxisAngle(here, (k * Math.PI) / 24));
      const h = groundRadius(this.p, d) - this.p.radius, h2 = groundRadius(this.p, d.clone().applyAxisAngle(e, 15 / this.p.radius)) - this.p.radius;
      if (h > (this.p.seaLevel ?? 0) + 5 && h < 400 && Math.abs(h - h2) < 1.5) { best.d = s; best.dir = d; break; }
    }
    if (best.d === Infinity) throw new Error('kein Land in Reichweite');
    this.notes.push(`Land ${(best.d / 1000).toFixed(1)} km vom Ort des Eintritts`);
    this.setDown('Landung zu Hause', best.dir, 3000);
    this.notes.push(`gelandet ${(surfaceRadius(this.p, toBody(this.p, this.s.pos).normalize()) - this.p.radius).toFixed(0)} m über dem Meer`);
  }
}
