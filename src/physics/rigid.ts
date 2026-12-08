// Rigid bodies and contacts between them, shared by the ship, the astronaut and whatever comes later.
// Shapes are simple: boxes (solid parts of a vessel) and spheres (probes that hit boxes or the ground).
// Inertia is given per unit mass (m²) in the body frame, as the ship spec has it. No DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import type { MeshHit, TriMesh } from './trimesh';

/** position (centre of mass), velocity, attitude and spin (world frame, rad/s) */
export interface RigidState {
  pos: Vector3;
  vel: Vector3;
  rot: Quaternion;
  spin: Vector3;
}

/** a solid part in the body frame: a box around center with half extents half */
export interface Box {
  center: Vector3;
  half: Vector3;
}

/** something others can bump into: a body with its mass and boxes; fixed: it does not move (at rest) */
export interface Solid {
  state: RigidState;
  mass: number;
  inertia: Vector3;
  boxes: Box[];
  fixed: boolean;
  /** the exact shape as triangles (body frame); where given, sphereVsShape uses it instead of the boxes */
  mesh?: TriMesh | null;
  /** a plain ball of this radius around state.pos instead (a rock), m; with a mesh, the solid core inside
   *  it, which pushes out whatever got inside the shape (the triangles alone would pull it further in) */
  ball?: number;
}

const qi = new Quaternion(), t1 = new Vector3(), t2 = new Vector3(), t3 = new Vector3(), vr = new Vector3(), vt = new Vector3();

/** inverse inertia (per unit mass) applied to a world vector */
export function invInertia(rot: Quaternion, inertia: Vector3, v: Vector3, out: Vector3): Vector3 {
  qi.copy(rot).invert();
  out.copy(v).applyQuaternion(qi);
  out.x /= inertia.x;
  out.y /= inertia.y;
  out.z /= inertia.z;
  return out.applyQuaternion(rot);
}

/** velocity of the point at arm (world offset from the centre of mass) */
export function pointVel(s: RigidState, arm: Vector3, out: Vector3): Vector3 {
  return out.crossVectors(s.spin, arm).add(s.vel);
}

/** 1/(effective mass) of a body at arm along the unit direction n; 0 for a fixed body */
function invMassAt(s: RigidState, mass: number, inertia: Vector3, fixed: boolean, arm: Vector3, n: Vector3): number {
  if (fixed) return 0;
  t1.crossVectors(arm, n);
  invInertia(s.rot, inertia, t1, t2);
  return (1 + n.dot(t3.crossVectors(t2, arm))) / mass;
}

/** gives the body the impulse J (world, N·s) at arm */
export function applyImpulse(s: RigidState, mass: number, inertia: Vector3, arm: Vector3, J: Vector3) {
  s.vel.addScaledVector(J, 1 / mass);
  invInertia(s.rot, inertia, t1.crossVectors(arm, J), t2);
  s.spin.addScaledVector(t2, 1 / mass);
}

export interface Body {
  state: RigidState;
  mass: number;
  inertia: Vector3;
  fixed: boolean;
}

/**
 * A contact between body a and body b (or the ground: b null) along n, pointing from b to a. armA and
 * armB are the contact point relative to each centre of mass; vB is the ground's velocity when b is null.
 * Applies the normal impulse with restitution e and friction mu to both. Returns the closing speed
 * (m/s, 0 when they already separate).
 */
export function contact(a: Body, armA: Vector3, b: Body | null, armB: Vector3 | null, n: Vector3, e: number, mu: number, vB?: Vector3): number {
  pointVel(a.state, armA, vr);
  if (b && armB) vr.sub(pointVel(b.state, armB, t3));
  else if (vB) vr.sub(vB);
  const vn = vr.dot(n);
  if (vn >= 0) return 0;
  const kA = invMassAt(a.state, a.mass, a.inertia, a.fixed, armA, n);
  const kB = b && armB ? invMassAt(b.state, b.mass, b.inertia, b.fixed, armB, n) : 0;
  if (kA + kB === 0) return -vn;
  const jn = (-(1 + e) * vn) / (kA + kB);
  const J = new Vector3().copy(n).multiplyScalar(jn);
  // friction: against the sliding, at most mu · normal impulse
  vt.copy(vr).addScaledVector(n, -vn);
  const vtl = vt.length();
  if (vtl > 1e-5) {
    vt.divideScalar(vtl);
    const ktA = invMassAt(a.state, a.mass, a.inertia, a.fixed, armA, vt);
    const ktB = b && armB ? invMassAt(b.state, b.mass, b.inertia, b.fixed, armB, vt) : 0;
    J.addScaledVector(vt, -Math.min(mu * jn, vtl / Math.max(ktA + ktB, 1e-9)));
  }
  if (!a.fixed) applyImpulse(a.state, a.mass, a.inertia, armA, J);
  if (b && armB && !b.fixed) applyImpulse(b.state, b.mass, b.inertia, armB, J.negate());
  return -vn;
}

export interface SphereHit {
  /** from the box out towards the sphere centre, world */
  normal: Vector3;
  depth: number;
  /** closest point on the box, world */
  point: Vector3;
}

const loc = new Vector3(), q = new Vector3();

/** a sphere (world centre c, radius r) against a solid's boxes: the deepest touch, or null */
export function sphereVsSolid(c: Vector3, r: number, sol: Solid, out: SphereHit): SphereHit | null {
  const s = sol.state;
  qi.copy(s.rot).invert();
  let best: SphereHit | null = null;
  for (const b of sol.boxes) {
    loc.copy(c).sub(s.pos).applyQuaternion(qi).sub(b.center);
    const h = b.half;
    // quick reject
    if (Math.abs(loc.x) > h.x + r || Math.abs(loc.y) > h.y + r || Math.abs(loc.z) > h.z + r) continue;
    q.set(Math.max(-h.x, Math.min(h.x, loc.x)), Math.max(-h.y, Math.min(h.y, loc.y)), Math.max(-h.z, Math.min(h.z, loc.z)));
    t1.copy(loc).sub(q);
    const d = t1.length();
    let depth: number;
    if (d > 1e-6) {
      if (d >= r) continue;
      depth = r - d;
      t1.divideScalar(d);
    } else {
      // the centre is inside: out along the nearest face
      const dx = h.x - Math.abs(loc.x), dy = h.y - Math.abs(loc.y), dz = h.z - Math.abs(loc.z);
      if (dx <= dy && dx <= dz) t1.set(Math.sign(loc.x) || 1, 0, 0), (depth = dx + r);
      else if (dy <= dz) t1.set(0, Math.sign(loc.y) || 1, 0), (depth = dy + r);
      else t1.set(0, 0, Math.sign(loc.z) || 1), (depth = dz + r);
    }
    if (best && depth <= best.depth) continue;
    out.normal.copy(t1).applyQuaternion(s.rot);
    out.point.copy(q).add(b.center).applyQuaternion(s.rot).add(s.pos);
    out.depth = depth;
    best = out;
  }
  return best;
}

export const newHit = (): SphereHit => ({ normal: new Vector3(), depth: 0, point: new Vector3() });

const lc = new Vector3(), mh: MeshHit = { normal: new Vector3(), point: new Vector3(), depth: 0 };

/** a sphere against a solid's best shape: its triangles, its ball, or else its boxes; the deepest touch, or null */
export function sphereVsShape(c: Vector3, r: number, sol: Solid, out: SphereHit): SphereHit | null {
  const s = sol.state;
  if (sol.mesh && sol.ball !== undefined) {
    // a closed shape around a core: the triangles, unless the sphere is already inside, then the core
    qi.copy(s.rot).invert();
    lc.copy(c).sub(s.pos).applyQuaternion(qi);
    if (sol.mesh.sphere(lc, r, mh) && mh.normal.dot(lc) > 0) {
      out.normal.copy(mh.normal).applyQuaternion(s.rot);
      out.point.copy(mh.point).applyQuaternion(s.rot).add(s.pos);
      out.depth = mh.depth;
      return out;
    }
  }
  if (sol.ball !== undefined) {
    const d = lc.copy(c).sub(s.pos).length();
    if (d >= sol.ball + r) return null;
    out.normal.copy(lc).divideScalar(Math.max(d, 1e-9));
    out.point.copy(s.pos).addScaledVector(out.normal, sol.ball);
    out.depth = sol.ball + r - d;
    return out;
  }
  if (!sol.mesh) return sphereVsSolid(c, r, sol, out);
  qi.copy(s.rot).invert();
  lc.copy(c).sub(s.pos).applyQuaternion(qi);
  if (!sol.mesh.sphere(lc, r, mh)) return null;
  out.normal.copy(mh.normal).applyQuaternion(s.rot);
  out.point.copy(mh.point).applyQuaternion(s.rot).add(s.pos);
  out.depth = mh.depth;
  return out;
}
