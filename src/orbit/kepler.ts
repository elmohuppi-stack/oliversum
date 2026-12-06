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

// ---------- propagation along a conic (universal variable, after Vallado / Curtis) ----------

/** Stumpff functions C(z) and S(z), with series near 0 where the closed forms lose precision */
function stumpff(z: number): [number, number] {
  if (Math.abs(z) < 1e-4) return [0.5 - z / 24 + (z * z) / 720, 1 / 6 - z / 120 + (z * z) / 5040];
  if (z > 0) {
    const s = Math.sqrt(z);
    return [(1 - Math.cos(s)) / z, (s - Math.sin(s)) / (s * s * s)];
  }
  const s = Math.sqrt(-z);
  return [(Math.cosh(s) - 1) / -z, (Math.sinh(s) - s) / (s * s * s)];
}

/**
 * Moves a body on its two-body orbit by dt seconds: writes position and velocity after dt into rOut, vOut.
 * Exact for every conic. Meant for short steps (up to a fraction of an orbit), which keeps Newton's
 * method safe; long times are covered by chaining steps.
 */
export function propagate(mu: number, r: V3, v: V3, dt: number, rOut: V3, vOut: V3, depth = 0): void {
  const r0 = Math.hypot(r.x, r.y, r.z);
  const v2 = v.x * v.x + v.y * v.y + v.z * v.z;
  const vr = (r.x * v.x + r.y * v.y + r.z * v.z) / r0;
  const alpha = 2 / r0 - v2 / mu; // 1/a, negative for hyperbolas
  const sm = Math.sqrt(mu);
  let chi = (sm * dt) / r0;
  let C = 0.5, S = 1 / 6, z = 0, done = false;
  for (let i = 0; i < 60; i++) {
    z = alpha * chi * chi;
    [C, S] = stumpff(z);
    const F = ((r0 * vr) / sm) * chi * chi * C + (1 - alpha * r0) * chi * chi * chi * S + r0 * chi - sm * dt;
    const dF = ((r0 * vr) / sm) * chi * (1 - z * S) + (1 - alpha * r0) * chi * chi * C + r0;
    const step = F / dF;
    chi -= step;
    if (Math.abs(step) < 1e-10 * (1 + Math.abs(chi))) {
      done = true;
      break;
    }
  }
  // a step too long for Newton's method: take it in two halves
  if ((!done || !Number.isFinite(chi)) && depth < 12) {
    const m = { x: 0, y: 0, z: 0 }, mv = { x: 0, y: 0, z: 0 };
    propagate(mu, r, v, dt / 2, m, mv, depth + 1);
    propagate(mu, m, mv, dt / 2, rOut, vOut, depth + 1);
    return;
  }
  z = alpha * chi * chi;
  [C, S] = stumpff(z);
  const f = 1 - ((chi * chi) / r0) * C;
  const g = dt - ((chi * chi * chi) / sm) * S;
  const x = f * r.x + g * v.x, y = f * r.y + g * v.y, zz = f * r.z + g * v.z;
  const rl = Math.hypot(x, y, zz);
  const fd = (sm / (rl * r0)) * (alpha * chi * chi * chi * S - chi);
  const gd = 1 - ((chi * chi) / rl) * C;
  const vx = fd * r.x + gd * v.x, vy = fd * r.y + gd * v.y, vz = fd * r.z + gd * v.z;
  rOut.x = x; rOut.y = y; rOut.z = zz;
  vOut.x = vx; vOut.y = vy; vOut.z = vz;
}
