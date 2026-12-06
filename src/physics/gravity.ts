import { Vector3 } from 'three';
import type { PlanetDef } from '../world/types';

/** gravitational acceleration at pos (relative to the planet centre); none outside the sphere of influence */
export function gravityAt(p: PlanetDef, pos: Vector3, out = new Vector3()): Vector3 {
  const r2 = pos.lengthSq();
  if (r2 > p.soi * p.soi) return out.set(0, 0, 0);
  return out.copy(pos).multiplyScalar(-p.gm / (r2 * Math.sqrt(r2)));
}

/** relative air density 0..1 at an altitude over sea level */
export function airDensity(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere;
  if (!a || altitude > a.top) return 0;
  return Math.exp(-Math.max(0, altitude) / a.scaleHeight);
}
