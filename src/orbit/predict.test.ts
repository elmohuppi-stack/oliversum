import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { positionAt, setTime, standardSystem, velocityAt } from '../systems/standard';
import { orbitFromState, period, propagate } from './kepler';
import { predict } from './predict';
import { bodyTarget } from './target';

describe('propagate along a conic', () => {
  const mu = 6.08e7;
  it('a circular orbit comes back after one period, in small steps', () => {
    const r = new Vector3(5600, 0, 0), v = new Vector3(0, 0, Math.sqrt(mu / 5600));
    const T = period(mu, 5600), n = 400;
    const a = r.clone(), b = v.clone();
    for (let i = 0; i < n; i++) propagate(mu, a, b, T / n, a, b);
    expect(a.distanceTo(r)).toBeLessThan(1e-3);
    expect(b.distanceTo(v)).toBeLessThan(1e-6);
  });

  it('matches a fine numerical integration on an ellipse and a hyperbola', () => {
    for (const speed of [120, 180]) {
      const r = new Vector3(3000, 200, 0), v = new Vector3(10, 0, speed);
      const out = new Vector3(), ov = new Vector3();
      propagate(mu, r, v, 40, out, ov);
      const p = r.clone(), q = v.clone(), g = new Vector3(), h = 1e-3;
      for (let t = 0; t < 40 - 1e-9; t += h) {
        g.copy(p).multiplyScalar(-mu / p.lengthSq() ** 1.5);
        q.addScaledVector(g, h);
        p.addScaledVector(q, h);
      }
      expect(out.distanceTo(p)).toBeLessThan(0.5);
      expect(ov.distanceTo(q)).toBeLessThan(0.05);
      // energy and orbit stay the same
      expect(orbitFromState(mu, out, ov).e).toBeCloseTo(orbitFromState(mu, r, v).e, 8);
    }
  });
});

describe('predicted path', () => {
  const sys = standardSystem('klein');
  const home = sys.bodies[0], glut = sys.bodies[1];

  it('a low circular orbit is one closed segment around the home planet', () => {
    const rr = home.def.radius + 150;
    const p = predict(sys, home, new Vector3(rr, 0, 0), new Vector3(0, 0, Math.sqrt(home.def.gm / rr)), 0, null);
    expect(p.segments.length).toBe(1);
    expect(p.segments[0].end).toBe('horizon');
    const last = p.segments[0].points.at(-1)!;
    expect(last.distanceTo(new Vector3(rr, 0, 0))).toBeLessThan(1);
  });

  it('falling straight down ends in an impact', () => {
    const p = predict(sys, home, new Vector3(0, home.def.radius + 300, 0), new Vector3(), 0, null);
    expect(p.segments[0].end).toBe('impact');
    expect(p.segments[0].points.at(-1)!.length()).toBeCloseTo(home.def.radius, 0);
  });

  it('escaping leaves the sphere and continues around the sun, continuous seen from the sun', () => {
    const rr = home.def.radius + 200;
    const v = Math.sqrt((2 * home.def.gm) / rr) * 1.3;
    // on the side away from Kiesel, which would catch a path towards +x +z
    const p = predict(sys, home, new Vector3(-rr, 0, 0), new Vector3(0, 0, -v), 0, null);
    expect(p.segments[0].end).toBe('exit');
    expect(p.segments[1].body).toBe(sys.sun);
    const s0 = p.segments[0], s1 = p.segments[1];
    const tEx = s0.times.at(-1)!;
    const a = s0.points.at(-1)!.clone().add(positionAt(home, tEx));
    expect(a.distanceTo(s1.points[0])).toBeLessThan(1e-6);
    expect(s0.points.at(-1)!.length()).toBeCloseTo(home.def.soi, 1);
  });

  it('aimed at Glutstein, the path enters its sphere and the closest approach is near it', () => {
    // in the sun frame, two sphere radii from Glutstein, flying straight at it relative to the planet
    const t0 = 30;
    setTime(sys, t0);
    const off = new Vector3(1, 0.3, -0.5).normalize().multiplyScalar(glut.def.soi * 2);
    const start = positionAt(glut, t0).add(off);
    const v = velocityAt(glut, t0).addScaledVector(off.clone().normalize(), -40);
    const p = predict(sys, sys.sun, start, v, t0, bodyTarget(glut));
    expect(p.segments[0].end).toBe('enter');
    expect(p.segments[1].body).toBe(glut);
    // the entry point lies on the sphere, seen from the planet
    expect(p.segments[1].points[0].length()).toBeCloseTo(glut.def.soi, 0);
    expect(p.approach).not.toBeNull();
    expect(p.approach!.dist).toBeLessThan(glut.def.radius * 1.5);
    expect(p.approach!.t - t0).toBeGreaterThan(glut.def.soi / 40);
  });
});
