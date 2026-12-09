// Wind in the heavy air (8.12.2026, plan 13.11): until now the air stood still in the planet frame, so a
// balloon would not have gone anywhere. Now every airy body blows a smooth field, stronger aloft, with slow
// gusts; without air nothing moves.
import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { buildBody } from '../systems/system';
import { STANDARD, SIZE_SCALE } from '../systems/standard';
import { windAt } from './wind';

const body = (id: string) => buildBody(STANDARD.bodies.find((b) => b.id === id)!, SIZE_SCALE.kopernikus);
/** a point over the ground in a direction (x, y, z), altitude in metres */
const over = (p: ReturnType<typeof body>, dir: Vector3, altitude: number) =>
  dir.clone().normalize().multiplyScalar(p.radius + (p.seaLevel ?? 0) + altitude);

describe('wind', () => {
  it('blows on Grünhafen and nowhere on Frostkern', () => {
    const p = body('home');
    const w = windAt(p, over(p, new Vector3(1, 0, 0), 50), 0);
    expect(w.length()).toBeGreaterThan(1);
    expect(w.length()).toBeLessThan(20);
    const frost = body('frost');
    expect(windAt(frost, over(frost, new Vector3(1, 0, 0), 50), 0).length()).toBe(0);
    // and above the top of the air there is none either
    expect(windAt(p, over(p, new Vector3(1, 0, 0), p.atmosphere!.top + 10), 0).length()).toBe(0);
  });

  it('blows along the ground: no up, no down', () => {
    const p = body('home');
    for (const d of [new Vector3(1, 0, 0), new Vector3(0.3, 0.8, -0.5), new Vector3(-0.2, -0.9, 0.4)]) {
      const pos = over(p, d, 300);
      const w = windAt(p, pos, 1234);
      expect(w.dot(pos.clone().normalize())).toBeCloseTo(0, 6);
    }
  });

  it('is smooth over the ground and bounded by the body wind', () => {
    const p = body('home');
    const a = over(p, new Vector3(1, 0, 0), 200);
    const b = over(p, new Vector3(1, 0, 0), 200).add(new Vector3(0, 20, 0));
    const wa = windAt(p, a, 60), wb = windAt(p, b, 60);
    expect(wa.distanceTo(wb)).toBeLessThan(wa.length() * 0.1);
    // height factor 1.3 at most, gusts 1.3 at most
    for (let t = 0; t < 600; t += 37) expect(windAt(p, a, t).length()).toBeLessThanOrEqual(p.atmosphere!.wind! * 1.7);
  });

  it('gets stronger with height and turns slowly with time', () => {
    const p = body('home');
    const low = over(p, new Vector3(0.6, 0.5, 0.3), 20);
    const high = over(p, new Vector3(0.6, 0.5, 0.3), p.atmosphere!.top * 0.6);
    const wLow = windAt(p, low, 0), wHigh = windAt(p, high, 0);
    expect(wHigh.length()).toBeGreaterThan(wLow.length() * 1.5);
    const w0 = windAt(p, low, 0), w1 = windAt(p, low, 600);
    expect(w0.clone().normalize().dot(w1.clone().normalize())).toBeLessThan(0.99);
  });

  it('is the same on every start', () => {
    const p = body('home');
    const pos = over(p, new Vector3(-0.4, 0.2, 0.9), 400);
    const a = windAt(p, pos, 9876);
    const b = windAt(p, pos, 9876);
    expect(a.distanceTo(b)).toBe(0);
    // another body of the same system blows its own way
    const q = body('duene');
    const w = windAt(q, over(q, new Vector3(-0.4, 0.2, 0.9), 400), 9876);
    expect(w.length()).toBeGreaterThan(0);
    expect(Math.abs(w.length() - a.length())).toBeGreaterThan(1e-6);
  });
});
