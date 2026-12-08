// A triangle mesh for contacts, in a body's own frame: spheres against the triangles (the closest point
// on each, from either side, so thin and open parts work too) and short rays (what is under the feet).
// The triangles are sorted into a grid of cells, so a query only looks at the few near it. No DOM.
import { Vector3 } from 'three';

export interface MeshHit {
  /** from the mesh out towards the sphere centre, body frame */
  normal: Vector3;
  /** closest point on the mesh, body frame */
  point: Vector3;
  depth: number;
}

const a = new Vector3(), b = new Vector3(), c = new Vector3(), p = new Vector3(), q = new Vector3();
const ab = new Vector3(), ac = new Vector3(), ap = new Vector3(), bp = new Vector3(), cp = new Vector3();
const e1 = new Vector3(), e2 = new Vector3(), pv = new Vector3(), tv = new Vector3(), qv = new Vector3();

/** the closest point on triangle a b c to p (Ericson, Real-Time Collision Detection 5.1.5) */
export function closestOnTriangle(p: Vector3, a: Vector3, b: Vector3, c: Vector3, out: Vector3): Vector3 {
  ab.subVectors(b, a);
  ac.subVectors(c, a);
  ap.subVectors(p, a);
  const d1 = ab.dot(ap), d2 = ac.dot(ap);
  if (d1 <= 0 && d2 <= 0) return out.copy(a);
  bp.subVectors(p, b);
  const d3 = ab.dot(bp), d4 = ac.dot(bp);
  if (d3 >= 0 && d4 <= d3) return out.copy(b);
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) return out.copy(a).addScaledVector(ab, d1 / (d1 - d3));
  cp.subVectors(p, c);
  const d5 = ab.dot(cp), d6 = ac.dot(cp);
  if (d6 >= 0 && d5 <= d6) return out.copy(c);
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) return out.copy(a).addScaledVector(ac, d2 / (d2 - d6));
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    const w = (d4 - d3) / (d4 - d3 + (d5 - d6));
    return out.copy(b).addScaledVector(c, w).addScaledVector(b, -w);
  }
  const den = 1 / (va + vb + vc);
  return out.copy(a).addScaledVector(ab, vb * den).addScaledVector(ac, vc * den);
}

export class TriMesh {
  /** 9 numbers per triangle (three corners), body frame; change them, then call rebuild() */
  readonly tris: Float32Array;
  private size: number;
  private min = new Vector3();
  private nx = 0;
  private ny = 0;
  private nz = 0;
  private cells: (Int32Array | null)[] = [];
  private seen: Uint32Array;
  private tick = 0;

  /** cell: edge of a grid cell, m */
  constructor(tris: Float32Array, cell = 1) {
    this.tris = tris;
    this.size = cell;
    this.seen = new Uint32Array(tris.length / 9);
    this.rebuild();
  }

  get count() {
    return this.tris.length / 9;
  }

  /** sorts the triangles into the grid again (after they moved) */
  rebuild() {
    const t = this.tris, n = this.count, s = this.size;
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < t.length; i++) {
      const k = i % 3;
      lo[k] = Math.min(lo[k], t[i]);
      hi[k] = Math.max(hi[k], t[i]);
    }
    this.min.set(lo[0], lo[1], lo[2]);
    this.nx = Math.max(1, Math.ceil((hi[0] - lo[0]) / s) + 1);
    this.ny = Math.max(1, Math.ceil((hi[1] - lo[1]) / s) + 1);
    this.nz = Math.max(1, Math.ceil((hi[2] - lo[2]) / s) + 1);
    const lists: number[][] = [];
    for (let i = 0; i < n; i++) {
      const o = i * 9;
      const x0 = this.ix(Math.min(t[o], t[o + 3], t[o + 6]), 0), x1 = this.ix(Math.max(t[o], t[o + 3], t[o + 6]), 0);
      const y0 = this.ix(Math.min(t[o + 1], t[o + 4], t[o + 7]), 1), y1 = this.ix(Math.max(t[o + 1], t[o + 4], t[o + 7]), 1);
      const z0 = this.ix(Math.min(t[o + 2], t[o + 5], t[o + 8]), 2), z1 = this.ix(Math.max(t[o + 2], t[o + 5], t[o + 8]), 2);
      for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const key = x + this.nx * (y + this.ny * z);
        (lists[key] ??= []).push(i);
      }
    }
    this.cells = [];
    for (let k = 0; k < this.nx * this.ny * this.nz; k++) this.cells.push(lists[k] ? Int32Array.from(lists[k]) : null);
  }

  /** grid index along an axis, clamped */
  private ix(v: number, axis: 0 | 1 | 2): number {
    const m = axis === 0 ? this.min.x : axis === 1 ? this.min.y : this.min.z;
    const n = axis === 0 ? this.nx : axis === 1 ? this.ny : this.nz;
    return Math.min(n - 1, Math.max(0, Math.floor((v - m) / this.size)));
  }

  private corners(i: number) {
    const t = this.tris, o = i * 9;
    a.set(t[o], t[o + 1], t[o + 2]);
    b.set(t[o + 3], t[o + 4], t[o + 5]);
    c.set(t[o + 6], t[o + 7], t[o + 8]);
  }

  /** every triangle in the cells the box lo..hi touches, once */
  private each(lo: Vector3, hi: Vector3, fn: (i: number) => void) {
    if (hi.x < this.min.x || hi.y < this.min.y || hi.z < this.min.z) return;
    if (lo.x > this.min.x + this.nx * this.size || lo.y > this.min.y + this.ny * this.size || lo.z > this.min.z + this.nz * this.size) return;
    if (++this.tick === 0xffffffff) {
      this.seen.fill(0);
      this.tick = 1;
    }
    const x0 = this.ix(lo.x, 0), x1 = this.ix(hi.x, 0), y0 = this.ix(lo.y, 1), y1 = this.ix(hi.y, 1), z0 = this.ix(lo.z, 2), z1 = this.ix(hi.z, 2);
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const list = this.cells[x + this.nx * (y + this.ny * z)];
      if (!list) continue;
      for (let k = 0; k < list.length; k++) {
        const i = list[k];
        if (this.seen[i] === this.tick) continue;
        this.seen[i] = this.tick;
        fn(i);
      }
    }
  }

  /** a sphere (centre ctr, radius r, body frame) against the mesh: the deepest touch, or false */
  sphere(ctr: Vector3, r: number, out: MeshHit): boolean {
    let best = 0;
    p.copy(ctr);
    this.each(q.set(ctr.x - r, ctr.y - r, ctr.z - r), tv.set(ctr.x + r, ctr.y + r, ctr.z + r), (i) => {
      this.corners(i);
      closestOnTriangle(p, a, b, c, qv);
      const d2 = qv.distanceToSquared(p);
      if (d2 >= r * r) return;
      const d = Math.sqrt(d2), depth = r - d;
      if (depth <= best) return;
      best = depth;
      out.point.copy(qv);
      if (d > 1e-6) out.normal.subVectors(p, qv).divideScalar(d);
      else out.normal.crossVectors(e1.subVectors(b, a), e2.subVectors(c, a)).normalize();
      out.depth = depth;
    });
    return best > 0;
  }

  /** the nearest hit of a ray from o along the unit direction d within len: its distance, or -1; nOut gets the face normal */
  ray(o: Vector3, d: Vector3, len: number, nOut: Vector3): number {
    let best = len;
    let hit = false;
    const lo = q.set(Math.min(o.x, o.x + d.x * len), Math.min(o.y, o.y + d.y * len), Math.min(o.z, o.z + d.z * len));
    const hi = p.set(Math.max(o.x, o.x + d.x * len), Math.max(o.y, o.y + d.y * len), Math.max(o.z, o.z + d.z * len));
    this.each(lo, hi, (i) => {
      this.corners(i);
      // Möller–Trumbore, both sides
      e1.subVectors(b, a);
      e2.subVectors(c, a);
      pv.crossVectors(d, e2);
      const det = e1.dot(pv);
      if (Math.abs(det) < 1e-9) return;
      const inv = 1 / det;
      tv.subVectors(o, a);
      const u = tv.dot(pv) * inv;
      if (u < 0 || u > 1) return;
      qv.crossVectors(tv, e1);
      const v = d.dot(qv) * inv;
      if (v < 0 || u + v > 1) return;
      const t = e2.dot(qv) * inv;
      if (t < 0 || t >= best) return;
      best = t;
      hit = true;
      nOut.crossVectors(e1, e2).normalize();
      if (nOut.dot(d) > 0) nOut.negate();
    });
    return hit ? best : -1;
  }
}
