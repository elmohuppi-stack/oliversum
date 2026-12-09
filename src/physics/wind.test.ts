// Wind in the heavy air (8.12.2026, plan 13.11/13.12): it blows around the planet in bands, with the surface,
// stronger aloft, with slow gusts; without air nothing moves. Since Frage 39 (8.12.2026) the bands are zonal
// jets like a gas giant's, not a random field.
import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { standardSystem } from '../systems/standard';
import { heightFactor, JET, windAt } from './wind';

const sys = standardSystem('kopernikus');
const body = (id: string) => sys.bodies.find((b) => b.def.id === id)!.def;
/** a point over the ground in a direction, altitude in metres */
const over = (p: ReturnType<typeof body>, dir: Vector3, altitude: number) =>
  dir.clone().normalize().multiplyScalar(p.radius + (p.seaLevel ?? 0) + altitude);
/** the direction the surface moves at a place (the spin axis crossed with up) */
const surfaceDir = (p: ReturnType<typeof body>, pos: Vector3) =>
  new Vector3().crossVectors(p.spin!.w, pos.clone().normalize()).normalize();

describe('wind', () => {
  it('blows on Grünhafen and nowhere on Frostkern', () => {
    const p = body('home');
    const w = windAt(p, over(p, new Vector3(1, 0, 0), 50), 0);
    expect(w.length()).toBeGreaterThan(1);
    expect(w.length()).toBeLessThan(20);
    const frost = body('frost');
    expect(windAt(frost, over(frost, new Vector3(1, 0, 0), 50), 0).length()).toBe(0);
    expect(windAt(p, over(p, new Vector3(1, 0, 0), p.atmosphere!.top + 10), 0).length()).toBe(0);
  });

  it('blows along the bands: with the surface, not up or down', () => {
    const p = body('home');
    for (const d of [new Vector3(1, 0, 0), new Vector3(0.3, 0.8, -0.5), new Vector3(-0.2, -0.9, 0.4)]) {
      const pos = over(p, d, 300);
      const w = windAt(p, pos, 1234);
      expect(w.dot(pos.clone().normalize())).toBeCloseTo(0, 6); // horizontal
      const along = w.dot(surfaceDir(p, pos)) / w.length();
      expect(Math.abs(along)).toBeGreaterThan(0.75); // zonal: mostly along the bands
    }
  });

  it('has alternating jets: the direction flips with latitude', () => {
    const p = body('home');
    let last = 0, flips = 0;
    for (let lat = -80; lat <= 80; lat += 8) {
      const a = (lat * Math.PI) / 180;
      const pos = over(p, new Vector3(Math.cos(a), Math.sin(a), 0), 300);
      const sign = Math.sign(windAt(p, pos, 0).dot(surfaceDir(p, pos)));
      if (last !== 0 && sign !== 0 && sign !== last) flips++;
      last = sign;
    }
    expect(flips).toBeGreaterThanOrEqual(2);
  });

  it('is smooth, bounded by the body wind, and a jet with height', () => {
    const p = body('home');
    const a = over(p, new Vector3(1, 0, 0), 200);
    const b = over(p, new Vector3(1, 0, 0), 200).add(new Vector3(0, 20, 0));
    const wa = windAt(p, a, 60), wb = windAt(p, b, 60);
    expect(wa.distanceTo(wb)).toBeLessThan(wa.length() * 0.15);
    for (let t = 0; t < 600; t += 37) expect(windAt(p, a, t).length()).toBeLessThanOrEqual(p.atmosphere!.wind! * 1.7);
    const low = over(p, new Vector3(0.6, 0.5, 0.3), 20);
    const high = over(p, new Vector3(0.6, 0.5, 0.3), p.atmosphere!.top * 0.6);
    // compare the band speed, not the gusts: average a few times
    const avg = (pos: Vector3) => {
      let sum = 0;
      for (let t = 0; t < 3000; t += 250) sum += windAt(p, pos, t).length();
      return sum / 12;
    };
    expect(avg(high)).toBeGreaterThan(avg(low) * 1.3);
  });

  it('is a jet: 55 % at the ground, 130 % at the core, 85 % at the top', () => {
    const top = 6349;
    expect(heightFactor(0, top)).toBeCloseTo(0.55, 2);
    expect(heightFactor(JET * top, top)).toBeCloseTo(1.3, 2);
    expect(heightFactor(top, top)).toBeCloseTo(0.85, 2);
    // up to the core it grows, above it falls again
    expect(heightFactor(0.5 * JET * top, top)).toBeGreaterThan(heightFactor(0, top));
    expect(heightFactor(0.5 * (1 + JET) * top, top)).toBeLessThan(heightFactor(JET * top, top));
    // and it never leaves the band
    for (let a = 0; a <= top; a += 137) {
      const f = heightFactor(a, top);
      expect(f).toBeGreaterThan(0.5);
      expect(f).toBeLessThan(1.35);
    }
  });

  it('gusts with time and is the same on every start', () => {
    const p = body('home');
    const pos = over(p, new Vector3(-0.4, 0.2, 0.9), 400);
    const a = windAt(p, pos, 9876);
    const b = windAt(p, pos, 9876);
    expect(a.distanceTo(b)).toBe(0);
    const c = windAt(p, pos, 9999);
    expect(Math.abs(a.length() - c.length())).toBeGreaterThan(1e-6); // the gust changes the speed
  });
});
