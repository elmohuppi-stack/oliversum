import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { addOrbitPos, addOrbitVel, orbitGap, orbitOf, solveKepler } from './kepler';
import { standardSystem } from './standard';
import { positionAt, velocityAt } from './system';

const GM = 5.64e8;
const pos = (o: ReturnType<typeof orbitOf>, t: number) => addOrbitPos(o, t, new Vector3());
const vel = (o: ReturnType<typeof orbitOf>, t: number) => addOrbitVel(o, t, new Vector3());

describe('Kepler orbits', () => {
  it('a circle without the extra elements is the old orbit: angle phase + n·t in the x-z plane', () => {
    const o = orbitOf({ a: 42000, phase: 0.55 }, GM);
    for (const t of [0, 100, 1234]) {
      const ang = 0.55 + o.n * t;
      expect(pos(o, t).distanceTo(new Vector3(Math.cos(ang) * 42000, 0, Math.sin(ang) * 42000))).toBeLessThan(1e-6);
      expect(vel(o, t).distanceTo(new Vector3(-Math.sin(ang), 0, Math.cos(ang)).multiplyScalar(42000 * o.n))).toBeLessThan(1e-6);
    }
  });

  it('solves Kepler’s equation, also for long ellipses', () => {
    for (const e of [0, 0.3, 0.66, 0.95]) for (const M of [0.01, 1, 3, 5.5]) {
      const E = solveKepler(M, e);
      expect(E - e * Math.sin(E)).toBeCloseTo(M, 10);
    }
  });

  const comet = orbitOf({ a: 68000, e: 0.66, i: 0.35, node: 1.55, peri: 0.4, phase: 0.2 }, GM);

  it('an ellipse keeps its energy and its plane, and closes after one period', () => {
    const h0 = pos(comet, 0).cross(vel(comet, 0));
    const T = (2 * Math.PI) / comet.n;
    for (const t of [0, 500, 1700, 3000]) {
      const r = pos(comet, t), v = vel(comet, t);
      // vis-viva: v² = GM (2/r − 1/a)
      expect(v.lengthSq() / (GM * (2 / r.length() - 1 / comet.a))).toBeCloseTo(1, 9);
      expect(r.length()).toBeGreaterThanOrEqual(comet.pe - 1e-6);
      expect(r.length()).toBeLessThanOrEqual(comet.ap + 1e-6);
      // same angular momentum: the same plane, and Kepler's second law
      expect(r.cross(v).distanceTo(h0) / h0.length()).toBeLessThan(1e-9);
    }
    expect(pos(comet, 123 + T).distanceTo(pos(comet, 123))).toBeLessThan(1e-4);
  });

  it('the velocity is the change of the position', () => {
    for (const t of [0, 900, 2345]) {
      const d = pos(comet, t + 0.01).sub(pos(comet, t - 0.01)).divideScalar(0.02);
      expect(d.distanceTo(vel(comet, t))).toBeLessThan(1e-3);
    }
  });

  it('is tilted by i: the highest point over the plane is r·sin i', () => {
    let top = 0;
    for (let t = 0; t < (2 * Math.PI) / comet.n; t += 5) top = Math.max(top, pos(comet, t).y / pos(comet, t).length());
    expect(top).toBeCloseTo(Math.sin(0.35), 3);
  });

  it('measures the gap between orbits in space', () => {
    const c1 = orbitOf({ a: 42000, phase: 0 }, GM), c2 = orbitOf({ a: 62000, phase: 1 }, GM);
    expect(orbitGap(c1, c2)).toBe(20000);
    // two equal circles, one tilted: they cross at the nodes
    expect(orbitGap(c1, orbitOf({ a: 42000, phase: 0, i: 0.5 }, GM))).toBeLessThan(5);
    // an ellipse touching a circle at its periapsis
    expect(orbitGap(c1, orbitOf({ a: 60000, e: 0.3, phase: 0 }, GM))).toBeLessThan(5);
  });
});

describe('Wanderer', () => {
  const sys = standardSystem('gross');
  const w = sys.bodies.find((b) => b.def.id === 'wanderer')!;

  it('runs from near Glutstein out past Frostkern in about 78 minutes, tilted', () => {
    expect(w.orbit!.pe).toBeCloseTo(107313, -1);
    expect(w.orbit!.ap).toBeCloseTo(523942, -1);
    expect((2 * Math.PI) / w.orbit!.n / 60).toBeCloseTo(78, 0);
    expect(w.orbit!.vMax).toBeGreaterThan(880);
    expect(w.orbit!.vMax).toBeLessThan(960);
    expect(w.def.g).toBe(0.1);
    expect(w.def.soi).toBeGreaterThan(500);
  });

  it('never passes through a planet, nor through the inner part of a planet’s sphere', () => {
    for (const b of sys.bodies) {
      if (b === w || b.parent !== sys.sun) continue;
      expect(orbitGap(w.orbit!, b.orbit!)).toBeGreaterThan(0.75 * b.def.soi);
    }
  });

  it('starts falling in towards the sun', () => {
    const r = positionAt(w, 0), v = velocityAt(w, 0);
    expect(r.dot(v)).toBeLessThan(0);
    expect(r.length()).toBeGreaterThan(230000);
    expect(r.length()).toBeLessThan(260000);
  });
});
