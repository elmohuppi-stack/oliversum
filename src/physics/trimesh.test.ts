import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { closestOnTriangle, TriMesh, type MeshHit } from './trimesh';

const hit = (): MeshHit => ({ normal: new Vector3(), point: new Vector3(), depth: 0 });
/** a flat square of two triangles at height y, from -s to s in x and z */
const floor = (y: number, s: number) => new TriMesh(Float32Array.from([-s, y, -s, s, y, -s, s, y, s, -s, y, -s, s, y, s, -s, y, s]), 0.5);

describe('triangle mesh', () => {
  it('finds the closest point on a triangle: inside, on an edge, at a corner', () => {
    const a = new Vector3(0, 0, 0), b = new Vector3(2, 0, 0), c = new Vector3(0, 0, 2), o = new Vector3();
    expect(closestOnTriangle(new Vector3(0.5, 3, 0.5), a, b, c, o).toArray()).toEqual([0.5, 0, 0.5]);
    expect(closestOnTriangle(new Vector3(1, 1, -1), a, b, c, o).toArray()).toEqual([1, 0, 0]);
    expect(closestOnTriangle(new Vector3(3, 0, 3), a, b, c, o).distanceTo(new Vector3(1, 0, 1))).toBeLessThan(1e-9);
    expect(closestOnTriangle(new Vector3(-1, 0, -1), a, b, c, o).toArray()).toEqual([0, 0, 0]);
  });

  it('a sphere touches a floor from above and below, and not when apart', () => {
    const m = floor(0, 3), h = hit();
    expect(m.sphere(new Vector3(1, 0.2, 1), 0.3, h)).toBe(true);
    expect(h.depth).toBeCloseTo(0.1, 6);
    expect(h.normal.y).toBeCloseTo(1, 6);
    expect(m.sphere(new Vector3(1, -0.2, 1), 0.3, h)).toBe(true);
    expect(h.normal.y).toBeCloseTo(-1, 6);
    expect(m.sphere(new Vector3(1, 0.4, 1), 0.3, h)).toBe(false);
    expect(m.sphere(new Vector3(5, 0, 1), 0.3, h)).toBe(false);
  });

  it('a ray finds the nearest surface and its normal facing back', () => {
    const two = new TriMesh(Float32Array.from([...floor(0, 2).tris, ...floor(1, 2).tris]), 0.5);
    const n = new Vector3();
    expect(two.ray(new Vector3(0.3, 2, 0.2), new Vector3(0, -1, 0), 5, n)).toBeCloseTo(1, 6);
    expect(n.y).toBeCloseTo(1, 6);
    expect(two.ray(new Vector3(0.3, 0.5, 0.2), new Vector3(0, -1, 0), 5, n)).toBeCloseTo(0.5, 6);
    expect(two.ray(new Vector3(0.3, 2, 0.2), new Vector3(0, -1, 0), 0.5, n)).toBe(-1);
    expect(two.ray(new Vector3(3, 2, 0), new Vector3(0, -1, 0), 5, n)).toBe(-1);
  });

  it('sorts moved triangles again', () => {
    const m = floor(0, 1), h = hit();
    for (let i = 1; i < m.tris.length; i += 3) m.tris[i] = 5;
    m.rebuild();
    expect(m.sphere(new Vector3(0, 0.1, 0), 0.3, h)).toBe(false);
    expect(m.sphere(new Vector3(0, 5.1, 0), 0.3, h)).toBe(true);
  });
});
