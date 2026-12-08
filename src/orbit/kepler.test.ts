// The conic through a state as points, for the map's orbit lines of the other crafts.
import { describe, expect, it } from 'vitest';
import { orbitFromState, orbitPoints } from './kepler';

const MU = 3.955e8; // Grünhafen at Kopernikus, m³/s²
const R = 7000; // m from the centre, just above the ground
const V = Math.sqrt(MU / R); // circular speed

const len = (p: { x: number; y: number; z: number }) => Math.hypot(p.x, p.y, p.z);

describe('the orbit as points', () => {
  it('a circular orbit is a closed ring at its radius', () => {
    const { points, closed } = orbitPoints(MU, { x: R, y: 0, z: 0 }, { x: 0, y: 0, z: V }, 120, 43600);
    expect(closed).toBe(true);
    expect(points).toHaveLength(120);
    for (const p of points) expect(len(p)).toBeCloseTo(R, 1);
    // the last point is the first again
    expect(len({ x: points[0].x - points[119].x, y: points[0].y - points[119].y, z: points[0].z - points[119].z })).toBeLessThan(1e-3);
  });

  it('an ellipse runs between its periapsis and apoapsis', () => {
    const v = 1.15 * V;
    const info = orbitFromState(MU, { x: R, y: 0, z: 0 }, { x: 0, y: 0, z: v });
    expect(info.bound).toBe(true);
    const { points, closed } = orbitPoints(MU, { x: R, y: 0, z: 0 }, { x: 0, y: 0, z: v }, 400, 43600);
    expect(closed).toBe(true);
    const rs = points.map(len);
    expect(Math.min(...rs)).toBeCloseTo(info.periapsis, 0);
    expect(Math.max(...rs)).toBeCloseTo(info.apoapsis, 0);
  });

  it('a flyby is an open curve that stays inside the sphere and passes the craft', () => {
    const v = 1.5 * Math.sqrt((2 * MU) / R);
    const pos = { x: R, y: 0, z: 0 }, vel = { x: 0, y: 0, z: v };
    expect(orbitFromState(MU, pos, vel).bound).toBe(false);
    const { points, closed } = orbitPoints(MU, pos, vel, 60, 43600);
    expect(closed).toBe(false);
    expect(points.length).toBeGreaterThan(4);
    for (const p of points) expect(len(p)).toBeLessThan(43600);
    // the craft's own place is in the curve
    expect(points.some((p) => Math.hypot(p.x - R, p.y, p.z) < 1)).toBe(true);
    // and it comes in from one side and leaves on the other (both ends are far away)
    expect(len(points[0])).toBeGreaterThan(5000);
    expect(len(points.at(-1)!)).toBeGreaterThan(5000);
  });

  it('nothing to draw without speed, or without a centre', () => {
    expect(orbitPoints(MU, { x: R, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, 60, 43600).points).toEqual([]);
    expect(orbitPoints(0, { x: R, y: 0, z: 0 }, { x: 0, y: 0, z: V }, 60, 43600).points).toEqual([]);
  });
});
