// Ground under a point: the same height function the terrain mesh is built from.
// The landing pad counts as ground, the sea does not (the sea floor does).
import { Vector3 } from 'three';
import { angDist, type Dir } from '../world/noise';
import type { PlanetDef } from '../world/types';

/** distance from the planet centre to the solid ground (sea floor under water) in the unit direction d */
export function groundRadius(p: PlanetDef, d: Dir): number {
  const r = p.radius + p.height(d);
  return angDist(d, p.pad, p.radius) < p.padRadius ? r + p.padTop : r;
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
