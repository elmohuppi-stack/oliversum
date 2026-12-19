import { Vector3 } from 'three';
import type { PlanetDef } from '../world/types';
import { realDensity, realPressure } from './sound';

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
  // a real-gas air (xenon): from the temperature profile with Z, relative to the density at the sea
  if (a.real && a.p0) return realDensity(p, altitude) / realDensity(p, 0);
  return Math.exp(-Math.max(0, altitude) / a.scaleHeight);
}

/** the pressure at sea level if a body does not say otherwise, Pa: 1 bar (plan 13.12, Frage 59) */
export const P_SEA = 100_000;

/** air pressure at an altitude over sea level, Pa: the same exp(-h/H) as the density; 0 without air or above it */
export function airPressure(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere;
  if (!a || altitude > a.top) return 0;
  if (a.real && a.p0) return realPressure(p, altitude);
  return (a.p0 ?? P_SEA) * Math.exp(-Math.max(0, altitude) / a.scaleHeight);
}
