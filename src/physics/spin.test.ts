import { Quaternion, Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { newAstronaut, noFootInput, standUp, stepAstronaut } from '../astro/astronaut';
import { landedOn, noControls, spawnOnPad, step } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { restoreShip, makeSave } from '../save';
import { setTime, standardSystem, type Body, type StarSystem } from '../systems/standard';
import { groundRadius } from './ground';
import { groundVel, nearRadius, northOf, surfaceVel, toBody, toFixed, turning } from './spin';
import { gravityAt } from './gravity';

const DT = 1 / 60;
const DEG = 180 / Math.PI;
let sys: StarSystem, home: Body;
beforeAll(() => {
  sys = standardSystem('kopernikus');
  home = sys.bodies[0];
});

describe('turning bodies', () => {
  it('Grünhafen: turns backwards in 30 min at Kopernikus (the sun rises in the west every 20 min), north on −y, tilted 22.5°', () => {
    const s = home.def.spin!;
    const year = (2 * Math.PI) / home.orbit!.n;
    const sidereal = (2 * Math.PI) / s.rate;
    expect(sidereal).toBeCloseTo(-1800, 6);
    // sun to sun: the turn backwards and the way round the sun add up
    const solar = 1 / (1 / -sidereal + 1 / year);
    expect(solar / 60).toBeCloseTo(19.9, 1);
    // the ground moves west: against the east of the navball (north × up)
    const pad = toFixed(home.def, home.def.pad).multiplyScalar(home.def.radius);
    const east = new Vector3().crossVectors(northOf(home.def), pad).normalize();
    expect(groundVel(home.def, pad).dot(east)).toBeLessThan(-20);
    expect(northOf(home.def).angleTo(new Vector3(0, -1, 0)) * DEG).toBeCloseTo(22.5, 6);
    // the equator moves about 22 m/s
    expect(Math.abs(s.rate) * home.def.radius).toBeCloseTo(22.2, 1);
    // the base lies at 15° south (0.6.59.1: the new terrain with 42 % sea put the flat landing spot further south;
    // before 0.6.59.1 it was 7.6°)
    expect(Math.asin(toFixed(home.def, home.def.pad).dot(northOf(home.def))) * DEG).toBeCloseTo(-15, -0.5);
  });

  it('Kiesel shows Grünhafen always the same face', () => {
    const kiesel = sys.bodies.find((b) => b.def.id === 'kiesel')!;
    const face = () => toBody(kiesel.def, home.position.clone().sub(kiesel.position).normalize());
    setTime(sys, 0);
    const f0 = face();
    setTime(sys, 777);
    expect(face().angleTo(f0)).toBeLessThan(1e-6);
    setTime(sys, 0);
  });

  it('Kiesel runs WITH Grünhafen\'s turn (0.6.40): same orbit, same spot, but it still overtakes the ground', () => {
    const kiesel = sys.bodies.find((b) => b.def.id === 'kiesel')!;
    // the orbit is turned over (i = π): the same circle, travelled the other way, with the ground
    expect(kiesel.orbit!.i).toBeCloseTo(Math.PI, 9);
    setTime(sys, 0);
    const rel = kiesel.position.clone().sub(home.position);
    // it starts where it always did (the phase is mirrored): only the direction of travel is new
    expect(rel.normalize().angleTo(new Vector3(Math.cos(1.2), 0, Math.sin(1.2)))).toBeLessThan(1e-6);
    expect(kiesel.velocity.clone().sub(home.velocity).z).toBeLessThan(0);
    // seen from the ground it goes all the way round: within 12 h it has passed over every longitude, and
    // because its orbit lies 22.5° off the equator it also goes up and down (an analemma), so it never
    // stands still over one spot
    const at = (t: number) => {
      setTime(sys, t);
      return toBody(home.def, kiesel.position.clone().sub(home.position).normalize()).clone();
    };
    const lon = (v: Vector3) => Math.atan2(v.x, v.z);
    const lat = (v: Vector3) => Math.asin(-v.y);
    let sum = 0, lo = Infinity, hi = -Infinity, prev = lon(at(0));
    const T = 12 * 3600, N = 720;
    for (let i = 1; i <= N; i++) {
      const v = at((i / N) * T);
      const l = lon(v);
      sum += Math.atan2(Math.sin(l - prev), Math.cos(l - prev));
      prev = l;
      lo = Math.min(lo, lat(v));
      hi = Math.max(hi, lat(v));
    }
    expect(Math.abs(sum)).toBeGreaterThan(2 * Math.PI); // every side of Grünhafen sees it
    expect(hi - lo).toBeGreaterThan(0.5); // 22.5° up and down: it is not fixed over one spot
    setTime(sys, 0);
  });

  it('a ship at rest on the pad goes round with the ground and stays on its spot', () => {
    setTime(sys, 0);
    const p = home.def;
    const s = spawnOnPad(p, FALKE);
    const spot = toBody(p, s.pos);
    expect(s.vel.distanceTo(groundVel(p, s.pos))).toBeLessThan(1e-9);
    let t = 0;
    for (let i = 0; i < 60 * 120; i++) {
      step(s, noControls(), p, FALKE, DT);
      t += DT;
      setTime(sys, t);
    }
    // two minutes: the ground has turned 24°, the ship with it, to the millimetre
    expect(toBody(p, s.pos).distanceTo(spot)).toBeLessThan(1e-3);
    expect(s.asleep).toBe(true);
    expect(s.pos.angleTo(toFixed(p, spot).setLength(1)) * DEG).toBeLessThan(1e-4);
    expect(surfaceVel(p, s.pos, s.vel).length()).toBeLessThan(1e-6);
    setTime(sys, 0);
  });

  it('a hovering ship holds still over the ground', () => {
    setTime(sys, 0);
    const p = home.def;
    const s = spawnOnPad(p, FALKE);
    s.mode = 'hover';
    s.asleep = false;
    s.liftTimer = 0;
    const c = noControls();
    let t = 0;
    // up for 2 s, then hold
    for (let i = 0; i < 60 * 12; i++) {
      c.move.y = t < 2 ? 1 : 0;
      step(s, c, p, FALKE, DT);
      t += DT;
      setTime(sys, t);
    }
    const spot = toBody(p, s.pos);
    for (let i = 0; i < 60 * 10; i++) {
      c.move.y = 0;
      step(s, c, p, FALKE, DT);
      t += DT;
      setTime(sys, t);
    }
    // drifts less than a metre over the ground in 10 s, though the ground moves 22 m/s
    expect(toBody(p, s.pos).distanceTo(spot)).toBeLessThan(1);
    expect(surfaceVel(p, s.pos, s.vel).length()).toBeLessThan(0.3);
    setTime(sys, 0);
  });

  it('a throw over the turning ground follows the same path as without the turning (Coriolis and centrifugal)', () => {
    // Frostkern has no air: the path is pure gravity, so both ways must agree
    const frost = sys.bodies.find((b) => b.def.id === 'frost')!;
    const p = frost.def;
    setTime(sys, 0);
    const start = () => {
      const s = spawnOnPad(p, FALKE);
      const up = s.pos.clone().normalize();
      s.pos.setLength(groundRadius(p, toBody(p, up)) + 1500);
      s.vel.set(30, 5, -20);
      s.mode = 'full';
      s.asleep = false;
      s.gearDown = false;
      s.gearContact.fill(false);
      return s;
    };
    const a = start(), b = start();
    const spin = p.spin;
    let t = 0;
    for (let i = 0; i < 60 * 6; i++) {
      step(a, noControls(), p, FALKE, DT);
      // the same planet standing still (untilted: high enough that neither touches the ground)
      p.spin = null;
      step(b, noControls(), p, FALKE, DT);
      p.spin = spin;
      t += DT;
      setTime(sys, t);
    }
    expect(a.pos.distanceTo(b.pos)).toBeLessThan(0.05);
    expect(a.vel.distanceTo(b.vel)).toBeLessThan(0.01);
    setTime(sys, 0);
  });

  it('leaving the turning frame upwards, nothing jumps', () => {
    setTime(sys, 0);
    const p = home.def;
    const s = spawnOnPad(p, FALKE);
    s.pos.setLength(nearRadius(p) - 50);
    s.vel.copy(s.pos).setLength(120).add(groundVel(p, s.pos));
    s.mode = 'full';
    s.asleep = false;
    s.gearDown = false;
    s.gearContact.fill(false);
    const g = new Vector3(), prev = new Vector3();
    let t = 0, worst = 0, crossed = false;
    for (let i = 0; i < 120; i++) {
      const was = turning(p, s.pos);
      prev.copy(s.vel);
      gravityAt(p, s.pos, g);
      step(s, noControls(), p, FALKE, DT);
      // what is left beyond gravity: only the drag of the thin air at the top
      worst = Math.max(worst, prev.addScaledVector(g, DT).sub(s.vel).length());
      if (was && !turning(p, s.pos)) crossed = true;
      t += DT;
      setTime(sys, t);
    }
    expect(crossed).toBe(true);
    expect(worst).toBeLessThan(0.01);
    setTime(sys, 0);
  });

  it('the astronaut standing still stays on his spot', () => {
    setTime(sys, 0);
    const p = home.def;
    const s = landedOn(p, FALKE, toFixed(p, p.pad), new Vector3(1, 0, 0));
    const up = s.pos.clone().normalize();
    const side = new Vector3(1, 0, 0).addScaledVector(up, -up.x).normalize();
    const d = up.clone().addScaledVector(side, 8 / s.pos.length()).normalize();
    const a = newAstronaut(d.clone().multiplyScalar(groundRadius(p, toBody(p, d))), groundVel(p, d.clone().multiplyScalar(p.radius)), new Quaternion());
    standUp(a);
    let t = 0;
    for (let i = 0; i < 60; i++) {
      stepAstronaut(a, noFootInput(), p, DT);
      t += DT;
      setTime(sys, t);
    }
    const spot = toBody(p, a.pos);
    for (let i = 0; i < 60 * 20; i++) {
      stepAstronaut(a, noFootInput(), p, DT);
      t += DT;
      setTime(sys, t);
    }
    expect(a.pose).toBe('stand');
    expect(toBody(p, a.pos).distanceTo(spot)).toBeLessThan(0.05);
    setTime(sys, 0);
  });

  it('the ice caps are the turning poles: the land is laid onto the axis', () => {
    // Grünhafen's snow lies around the body frame's ±y; that is the axis in the fixed frame, at any time
    setTime(sys, 0);
    const p = home.def;
    for (const t of [0, 333, 1234]) {
      setTime(sys, t);
      expect(toFixed(p, { x: 0, y: -1, z: 0 }).angleTo(northOf(p))).toBeLessThan(1e-9);
    }
    setTime(sys, 0);
  });

  it('a save from before the turning puts the ship on the same spot of the ground', () => {
    const p = home.def;
    setTime(sys, 0);
    const old = spawnOnPad(p, FALKE);
    const g = { ...makeSave({ name: 'x', size: 'kopernikus', t: 900, body: 'home', where: '', ship: old, target: null, navTarget: false, lastFly: 'hover' }), v: 2 };
    setTime(sys, 900);
    const s = restoreShip(g, spawnOnPad(p, FALKE), p.spin!);
    expect(toBody(p, s.pos).distanceTo(old.pos)).toBeLessThan(1e-6);
    setTime(sys, 0);
  });

  it('a save from before the tilt (version 3) puts a landed ship on the same spot of the ground', () => {
    const p = home.def;
    setTime(sys, 700);
    const s0 = spawnOnPad(p, FALKE);
    const spot = toBody(p, s0.pos);
    // what version 3 saved: the same spot, turned without the tilt
    const oldQ = p.spin!.q.clone().multiply(p.spin!.tilt.clone().invert());
    const old = s0.pos.clone().applyQuaternion(p.spin!.qi).applyQuaternion(oldQ);
    const ship = spawnOnPad(p, FALKE);
    ship.pos.copy(old);
    const g = { ...makeSave({ name: 'x', size: 'kopernikus', t: 700, body: 'home', where: '', ship, target: null, navTarget: false, lastFly: 'hover' }), v: 3 };
    const s = restoreShip(g, spawnOnPad(p, FALKE), p.spin!);
    expect(toBody(p, s.pos).distanceTo(spot)).toBeLessThan(1e-6);
    setTime(sys, 0);
  });
});
