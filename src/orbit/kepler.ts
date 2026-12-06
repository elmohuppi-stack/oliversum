// Two-body orbit elements from a state vector. Pure functions, no three.js.

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export interface OrbitInfo {
  /** false on an escape trajectory (parabola or hyperbola) */
  bound: boolean;
  /** semi-major axis, Infinity when not bound */
  a: number;
  /** eccentricity */
  e: number;
  /** distances from the centre of the body */
  periapsis: number;
  apoapsis: number;
}

export function orbitFromState(mu: number, r: V3, v: V3): OrbitInfo {
  const rl = Math.hypot(r.x, r.y, r.z);
  const v2 = v.x * v.x + v.y * v.y + v.z * v.z;
  const energy = v2 / 2 - mu / rl;
  const hx = r.y * v.z - r.z * v.y, hy = r.z * v.x - r.x * v.z, hz = r.x * v.y - r.y * v.x;
  const h2 = hx * hx + hy * hy + hz * hz;
  // eccentricity vector ((v² − μ/r)·r − (r·v)·v) / μ, stable also for nearly circular orbits
  const k = v2 - mu / rl, rv = r.x * v.x + r.y * v.y + r.z * v.z;
  const e = Math.hypot(k * r.x - rv * v.x, k * r.y - rv * v.y, k * r.z - rv * v.z) / mu;
  const periapsis = h2 / (mu * (1 + e));
  if (energy >= 0) return { bound: false, a: Infinity, e, periapsis, apoapsis: Infinity };
  const a = -mu / (2 * energy);
  return { bound: true, a, e, periapsis, apoapsis: a * (1 + e) };
}

/** orbital period of a bound orbit, seconds */
export const period = (mu: number, a: number): number => 2 * Math.PI * Math.sqrt((a * a * a) / mu);
