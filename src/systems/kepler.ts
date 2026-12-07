// Kepler orbits of the bodies "on rails": an ellipse, tilted and turned in space, run through exactly from
// the time. A circle in the x-z plane (e = 0, i = 0) is the old orbit: angle phase + n·t from +x towards +z.
//
// Angles: in the reference plane (x-z) they count from +x towards +z. The orbit plane is tilted by i about
// the line of nodes, which points along `node`; `peri` is the angle from the ascending node to the
// periapsis inside the orbit plane; `phase` is the mean longitude at time 0 (peri + node + mean anomaly),
// so for a circle it is still simply where the body starts.
import { Vector3 } from 'three';

export interface Elements {
  /** semi-major axis, m */
  a: number;
  /** mean longitude at time 0, rad */
  phase: number;
  /** eccentricity, 0 (circle) … < 1 */
  e?: number;
  /** inclination against the x-z plane, rad */
  i?: number;
  /** direction of the ascending node in the x-z plane, rad */
  node?: number;
  /** argument of periapsis, rad */
  peri?: number;
}

export interface Orbit {
  /** semi-major axis, m */
  a: number;
  /** mean longitude at time 0, rad */
  phase: number;
  /** mean motion, rad/s */
  n: number;
  e: number;
  i: number;
  node: number;
  peri: number;
  /** unit vector towards the periapsis */
  P: Vector3;
  /** unit vector in the orbit plane, 90° ahead of P in the direction of motion */
  Q: Vector3;
  /** semi-minor axis, m */
  b: number;
  /** nearest and farthest distance from the centre, m */
  pe: number;
  ap: number;
  /** speed at the periapsis, the fastest it goes, m/s */
  vMax: number;
}

/** turns (x, z) in the reference plane by angle t (from +x towards +z) */
function turn(v: Vector3, t: number): Vector3 {
  const c = Math.cos(t), s = Math.sin(t);
  return v.set(v.x * c - v.z * s, v.y, v.x * s + v.z * c);
}

/** in-plane direction at angle u from the node, then tilted by i and turned to the node */
function planeDir(u: number, i: number, node: number, out: Vector3): Vector3 {
  out.set(Math.cos(u), 0, Math.sin(u));
  // tilt: the part across the line of nodes (z) rises out of the plane
  out.set(out.x, out.z * Math.sin(i), out.z * Math.cos(i));
  return turn(out, node);
}

/** the orbit around a centre with gravitational parameter gm */
export function orbitOf(el: Elements, gm: number): Orbit {
  const e = Math.min(Math.max(el.e ?? 0, 0), 0.99);
  const i = el.i ?? 0, node = el.node ?? 0, peri = el.peri ?? 0;
  const a = el.a;
  const n = Math.sqrt(gm / a ** 3);
  return {
    a, phase: el.phase, n, e, i, node, peri,
    P: planeDir(peri, i, node, new Vector3()),
    Q: planeDir(peri + Math.PI / 2, i, node, new Vector3()),
    b: a * Math.sqrt(1 - e * e),
    pe: a * (1 - e),
    ap: a * (1 + e),
    vMax: n * a * Math.sqrt((1 + e) / (1 - e)),
  };
}

/** eccentric anomaly E with E − e·sin E = M (Newton) */
export function solveKepler(M: number, e: number): number {
  M = M - 2 * Math.PI * Math.floor(M / (2 * Math.PI));
  if (e === 0) return M;
  let E = e < 0.8 ? M : Math.PI;
  for (let k = 0; k < 30; k++) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-12) break;
  }
  return E;
}

const eccentricAt = (o: Orbit, t: number) => solveKepler(o.phase - o.peri - o.node + o.n * t, o.e);

/** position relative to the centre at time t, added to out */
export function addOrbitPos(o: Orbit, t: number, out: Vector3): Vector3 {
  const E = eccentricAt(o, t);
  return out.addScaledVector(o.P, o.a * (Math.cos(E) - o.e)).addScaledVector(o.Q, o.b * Math.sin(E));
}

/** velocity relative to the centre at time t, added to out */
export function addOrbitVel(o: Orbit, t: number, out: Vector3): Vector3 {
  const E = eccentricAt(o, t);
  const Edot = o.n / (1 - o.e * Math.cos(E));
  return out.addScaledVector(o.P, -o.a * Math.sin(E) * Edot).addScaledVector(o.Q, o.b * Math.cos(E) * Edot);
}

/** the point at eccentric anomaly E: for drawing the whole ellipse */
export function orbitPoint(o: Orbit, E: number, out = new Vector3()): Vector3 {
  return out.set(0, 0, 0).addScaledVector(o.P, o.a * (Math.cos(E) - o.e)).addScaledVector(o.Q, o.b * Math.sin(E));
}

/**
 * The smallest distance between two orbits around the same centre, wherever the bodies are on them.
 * Two circles in the reference plane: the difference of the radii; otherwise sampled and refined.
 */
export function orbitGap(o1: Orbit, o2: Orbit): number {
  if (o1.e === 0 && o2.e === 0 && o1.i === 0 && o2.i === 0) return Math.abs(o1.a - o2.a);
  const N = 360;
  const pts = Array.from({ length: N }, (_, k) => orbitPoint(o2, (2 * Math.PI * k) / N));
  const p = new Vector3();
  let best = Infinity, bestE = 0;
  for (let k = 0; k < N; k++) {
    orbitPoint(o1, (2 * Math.PI * k) / N, p);
    for (const q of pts) {
      const d = p.distanceToSquared(q);
      if (d < best) { best = d; bestE = (2 * Math.PI * k) / N; }
    }
  }
  // refine around the best spot on o1 against a fine sampling of o2 near it
  const q = new Vector3();
  const near = (E1: number) => {
    orbitPoint(o1, E1, p);
    let m = Infinity;
    for (let k = 0; k < 2000; k++) m = Math.min(m, p.distanceToSquared(orbitPoint(o2, (2 * Math.PI * k) / 2000, q)));
    return m;
  };
  let step = (2 * Math.PI) / N;
  for (let r = 0; r < 20; r++) {
    const a = near(bestE - step), b = near(bestE + step), c = near(bestE);
    if (a < c && a <= b) bestE -= step;
    else if (b < c) bestE += step;
    else step /= 2;
  }
  return Math.sqrt(Math.min(best, near(bestE)));
}
