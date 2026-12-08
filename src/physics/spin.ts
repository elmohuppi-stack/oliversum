// A turning body. Its surface (height, pad, runway, trees) is given in the body frame, whose pole −y lies on
// the axis: at time 0 the body frame is the fixed frame tilted by `tilt` (−y onto the axis), at time t it has
// turned by rate · t about the axis besides. So the surface's poles (ice caps, climate) are the turning poles.
// (Until 0.6.25 the body frame was the fixed frame at time 0, and a tilted axis went through the land.)
// Physics lives in the fixed (inertial) frame of the body's centre. Near the ground a step is taken in the
// body frame instead, where the ground and the air stand still: the state is turned in, the step adds the
// two pseudo-forces of a turning frame (Coriolis and centrifugal), and the state is turned back out with
// the body's rotation at the end of the step. Far away the step stays inertial, where it is exact.
import { Quaternion, Vector3 } from 'three';
import type { PlanetDef, Spin } from '../world/types';

export type { Spin } from '../world/types';

const DOWN = new Vector3(0, -1, 0);

/** the tilt that lays a surface (pole −y) onto the unit axis */
export const tiltOnto = (axis: Vector3, out = new Quaternion()) => out.setFromUnitVectors(DOWN, axis);

/** a spin about the unit axis (fixed frame) at rate rad/s, at time 0 */
export function newSpin(axis: Vector3, rate: number): Spin {
  const a = axis.clone().normalize(), tilt = tiltOnto(a);
  return { axis: a, rate, w: a.clone().multiplyScalar(rate), tilt, q: tilt.clone(), qi: tilt.clone().invert() };
}

/** turns the body to where it is at time t */
export function spinTo(p: PlanetDef, t: number) {
  const s = p.spin;
  if (!s) return;
  s.q.setFromAxisAngle(s.axis, s.rate * t).multiply(s.tilt);
  s.qi.copy(s.q).invert();
}

/** a fixed-frame direction or offset from the centre, in the body frame (written to out) */
export function toBody(p: PlanetDef, v: Vector3, out = new Vector3()): Vector3 {
  out.copy(v);
  return p.spin ? out.applyQuaternion(p.spin.qi) : out;
}

/** a body-frame direction or offset, in the fixed frame (written to out) */
export function toFixed(p: PlanetDef, v: { x: number; y: number; z: number }, out = new Vector3()): Vector3 {
  out.set(v.x, v.y, v.z);
  return p.spin ? out.applyQuaternion(p.spin.q) : out;
}

/** velocity of the ground (and the air) at pos, fixed frame: ω × pos (written to out) */
export function groundVel(p: PlanetDef, pos: Vector3, out = new Vector3()): Vector3 {
  return p.spin ? out.crossVectors(p.spin.w, pos) : out.set(0, 0, 0);
}

/** velocity over the ground: vel − ω × pos (written to out) */
export function surfaceVel(p: PlanetDef, pos: Vector3, vel: Vector3, out = new Vector3()): Vector3 {
  groundVel(p, pos, out);
  return out.negate().add(vel);
}

/**
 * the north pole: the end of the axis on the side of the orbit's pole (as for Venus: a body turning
 * backwards keeps its north, its ground just moves west), else −y
 */
export function northOf(p: PlanetDef, out = new Vector3()): Vector3 {
  if (!p.spin) return out.set(0, -1, 0);
  return out.copy(p.spin.axis);
}

/**
 * Below this distance from the centre a step is taken in the body frame: everything that can touch the
 * ground or the air lies inside (mountains up to half the radius, the air up to its top).
 */
export function nearRadius(p: PlanetDef): number {
  const air = p.atmosphere ? (p.seaLevel ?? 0) + p.atmosphere.top : 0;
  return p.radius + Math.max(p.radius * 0.5, air) + 200;
}

/** whether something at pos (fixed frame, from the centre) moves with the turning ground */
export const turning = (p: PlanetDef, pos: Vector3) => !!p.spin && p.spin.rate !== 0 && pos.lengthSq() < nearRadius(p) ** 2;

const qn = new Quaternion(), t1 = new Vector3(), t2 = new Vector3(), t3 = new Vector3();

/** the body's rotation dt seconds after the current one (written to out) */
export function spinAhead(p: PlanetDef, dt: number, out: Quaternion): Quaternion {
  const s = p.spin!;
  return out.setFromAxisAngle(s.axis, s.rate * dt).multiply(s.q);
}

export interface Rigid {
  pos: Vector3;
  vel: Vector3;
  rot: Quaternion;
  spin: Vector3;
}

/** fixed frame → body frame (with the rotation q, default the current one): ground at rest is at rest */
export function intoBody(p: PlanetDef, r: Rigid) {
  const s = p.spin!;
  r.vel.sub(t1.crossVectors(s.w, r.pos)).applyQuaternion(s.qi);
  r.pos.applyQuaternion(s.qi);
  r.rot.premultiply(s.qi);
  r.spin.sub(s.w).applyQuaternion(s.qi);
}

/** body frame → fixed frame, with the rotation q (the current one, or the one at the end of a step) */
export function outOfBody(p: PlanetDef, r: Rigid, q: Quaternion = p.spin!.q) {
  const s = p.spin!;
  r.pos.applyQuaternion(q);
  r.vel.applyQuaternion(q).add(t1.crossVectors(s.w, r.pos));
  r.rot.premultiply(q).normalize();
  r.spin.applyQuaternion(q).add(s.w);
}

/**
 * Coriolis and centrifugal pull of the turning frame over dt, added to a body-frame velocity: what makes a
 * straight inertial path look curved over the turning ground. In the body frame ω lies on −y.
 */
export function pseudoForces(p: PlanetDef, pos: Vector3, vel: Vector3, dt: number) {
  // ω in the body frame: the axis is its −y (the surface is laid onto it)
  const w = t3.set(0, -p.spin!.rate, 0);
  t1.crossVectors(w, vel).multiplyScalar(-2);
  t2.crossVectors(w, pos);
  t1.sub(t2.crossVectors(w, t2));
  vel.addScaledVector(t1, dt);
}

/** turns a fixed-frame state by the body's rotation over dt (a ship at rest on the ground, in the time warp) */
export function carry(p: PlanetDef, r: Rigid, dt: number, extra: Vector3[] = []) {
  const s = p.spin;
  if (!s || s.rate === 0) return;
  qn.setFromAxisAngle(s.axis, s.rate * dt);
  r.pos.applyQuaternion(qn);
  r.vel.applyQuaternion(qn);
  r.rot.premultiply(qn).normalize();
  r.spin.applyQuaternion(qn);
  for (const v of extra) v.applyQuaternion(qn);
}
