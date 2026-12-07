// Ground under a point: the same height function the terrain mesh is built from.
// The landing pad counts as ground, the sea does not (the sea floor does).
import { Vector3 } from 'three';
import { angDist, type Dir } from '../world/noise';
import type { PlanetDef, Runway } from '../world/types';

/** distance from the planet centre to the solid ground (sea floor under water) in the unit direction d */
export function groundRadius(p: PlanetDef, d: Dir): number {
  const r = p.radius + p.height(d);
  if (angDist(d, p.pad, p.radius) < p.padRadius) return r + p.padTop;
  if (p.runway && runwayDistance(p.runway, p.radius, d) === 0) return r + p.runway.top;
  return r;
}

/** metres from the unit direction d to the runway strip over the surface, 0 on it */
export function runwayDistance(rw: Runway, radius: number, d: Dir): number {
  const c = d.x * rw.center.x + d.y * rw.center.y + d.z * rw.center.z;
  if (c <= 0) return Infinity;
  const u = radius * Math.atan2(d.x * rw.along.x + d.y * rw.along.y + d.z * rw.along.z, c);
  const w = radius * Math.atan2(d.x * rw.side.x + d.y * rw.side.y + d.z * rw.side.z, c);
  // a millimetre of slack, so the exact ends still count as on the strip
  return Math.hypot(Math.max(0, Math.abs(u) - rw.length / 2 - 1e-3), Math.max(0, Math.abs(w) - rw.width / 2 - 1e-3));
}

/** distance from the planet centre to the sea surface, or -Infinity without sea */
export function seaRadius(p: PlanetDef): number {
  return p.seaLevel === null ? -Infinity : p.radius + p.seaLevel;
}

/** distance to whatever is below: ground or sea surface, the higher one */
export function surfaceRadius(p: PlanetDef, d: Dir): number {
  return Math.max(groundRadius(p, d), seaRadius(p));
}

const t1 = new Vector3(), t2 = new Vector3(), a = new Vector3(), b = new Vector3(), c = new Vector3(), q = new Vector3();

/** ground point in the direction of d (any length); writes into and returns d */
function groundPoint(p: PlanetDef, d: Vector3): Vector3 {
  d.normalize();
  return d.multiplyScalar(groundRadius(p, d));
}

/**
 * how the ground slopes where one stands, as an outward normal: flat on the landing pad and the runway,
 * else the natural terrain alone, so the edge of the pad is a step and not a slope
 */
export function slopeNormal(p: PlanetDef, d: Dir, out = new Vector3()): Vector3 {
  if (groundRadius(p, d) !== p.radius + p.height(d)) return out.set(d.x, d.y, d.z);
  const dv = q.set(d.x, d.y, d.z);
  t1.set(0, 1, 0);
  if (Math.abs(dv.y) > 0.9) t1.set(1, 0, 0);
  t1.cross(dv).normalize();
  t2.crossVectors(dv, t1);
  const e = 0.6 / p.radius;
  const nat = (v: Vector3) => v.normalize().multiplyScalar(p.radius + p.height(v));
  const du = nat(a.copy(dv).addScaledVector(t1, e)).sub(nat(b.copy(dv).addScaledVector(t1, -e)));
  const dw = nat(c.copy(dv).addScaledVector(t2, e)).sub(nat(b.copy(dv).addScaledVector(t2, -e)));
  out.crossVectors(du, dw).normalize();
  if (out.dot(dv) < 0) out.negate();
  return out;
}

/** outward ground normal in the unit direction d, from central differences about 0.6 m wide */
export function groundNormal(p: PlanetDef, d: Dir, out = new Vector3()): Vector3 {
  const dv = q.set(d.x, d.y, d.z);
  t1.set(0, 1, 0);
  if (Math.abs(dv.y) > 0.9) t1.set(1, 0, 0);
  t1.cross(dv).normalize();
  t2.crossVectors(dv, t1);
  const e = 0.6 / p.radius;
  const du = groundPoint(p, a.copy(dv).addScaledVector(t1, e)).sub(groundPoint(p, b.copy(dv).addScaledVector(t1, -e)));
  const dw = groundPoint(p, c.copy(dv).addScaledVector(t2, e)).sub(groundPoint(p, b.copy(dv).addScaledVector(t2, -e)));
  out.crossVectors(du, dw).normalize();
  if (out.dot(dv) < 0) out.negate();
  return out;
}
