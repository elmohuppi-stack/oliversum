import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { setTime, standardSystem } from '../systems/standard';
import { predict } from './predict';
import { coast } from './warp';

describe('time warp on rails', () => {
  it('follows the predicted path, also across the edge of a sphere of influence', () => {
    const sys = standardSystem('klein');
    const home = sys.bodies[0];
    const rr = home.def.radius * 2;
    // on the side away from Kiesel
    const vel = new Vector3(0, 0, -Math.sqrt((2 * home.def.gm) / rr) * 1.3);
    const pos = new Vector3(-rr, 0, 0);
    setTime(sys, 0);
    const p = predict(sys, home, pos, vel, 0, null);
    expect(p.segments[1].body).toBe(sys.sun);
    const s1 = p.segments[1];
    const k = Math.floor(s1.points.length / 3);
    const res = coast(sys, home, pos, vel, 0, s1.times[k]);
    expect(res.stop).toBeNull();
    expect(res.body).toBe(sys.sun);
    expect(res.switched).toEqual([sys.sun]);
    expect(res.t).toBeCloseTo(s1.times[k], 6);
    // in the sun frame, so the position is already relative to the sun
    expect(pos.distanceTo(s1.points[k])).toBeLessThan(2);
  });

  it('stops before the atmosphere and among the mountains', () => {
    const sys = standardSystem('klein');
    const home = sys.bodies[0], frost = sys.bodies[3];
    setTime(sys, 0);
    // falling towards Grünhafen from high up: the atmosphere stops it
    const a = coast(sys, home, new Vector3(0, home.def.radius * 3, 0), new Vector3(), 0, 600);
    expect(a.stop).toBe('atmosphere');
    expect(a.t).toBeGreaterThan(1);
    // Frostkern has no air: it stops near the ground instead
    const pos = new Vector3(0, frost.def.radius * 3, 0);
    const b = coast(sys, frost, pos, new Vector3(), 0, 600);
    expect(b.stop).toBe('low');
    expect(pos.length() - frost.def.radius).toBeGreaterThan(frost.def.radius * 0.1 - 1);
  });
});
