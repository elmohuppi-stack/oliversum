// N-body stability lab (9.12.2026, plan 13.22): a small, symplectic test of the Kopernikus system. It is a tool,
// not part of the game - plain typed arrays, no three.js, no DOM, so it runs in a test and in a long experiment.
//
// Why symplectic: a leapfrog (kick-drift-kick) with a FIXED step keeps the energy bounded over millions of
// steps, while a naive Euler integrator would heat or cool the system and fake an instability. The energy drift
// it reports is therefore a check of the integrator itself, not of the world.
//
// What it measures: the osculating eccentricity of each planet (heliocentric, against the sun) over time. If the
// packing is too tight, the eccentricities grow exponentially and the orbits cross; if it is wide enough, they
// stay at the seed values.

export interface Planet {
  name: string;
  mass: number;
  /** semi-major axis, m */
  a: number;
  /** starting angle on the orbit, rad (default 0) */
  phase?: number;
  /** inclination against the reference plane (x-y), rad (default 0) */
  inc?: number;
  /** longitude of the ascending node, rad (default 0) */
  node?: number;
}

export interface Body {
  /** x, y, z in metres */
  pos: Float64Array;
  /** m/s */
  vel: Float64Array;
  mass: number;
}

export interface System {
  bodies: Body[];
  G: number;
}

export const G_WORLD = 6.674e-8; // this world: a thousand times the real constant (plan 13.8)

/**
 * Circular orbits about the sun, which starts at rest at the origin; the sun then wobbles around the barycentre,
 * as it must. Each orbit is tilted by `inc` about its node and starts at `phase`.
 */
export function initialSystem(sunMass: number, planets: Planet[], G = G_WORLD): System {
  const bodies: Body[] = [{ pos: new Float64Array(3), vel: new Float64Array(3), mass: sunMass }];
  for (const p of planets) {
    const inc = p.inc ?? 0, node = p.node ?? 0, ph = p.phase ?? 0;
    const mu = G * (sunMass + p.mass);
    const v = Math.sqrt(mu / p.a);
    const px = p.a * Math.cos(ph), py = p.a * Math.sin(ph);
    const vx = -v * Math.sin(ph), vy = v * Math.cos(ph);
    const ci = Math.cos(inc), si = Math.sin(inc), cn = Math.cos(node), sn = Math.sin(node);
    // rotate about z by the node, then about x by the inclination (the orbit plane stays the reference plane at 0)
    const x = cn * px - sn * py, y = sn * px + cn * py;
    const xv = cn * vx - sn * vy, yv = sn * vx + cn * vy;
    bodies.push({
      pos: Float64Array.from([x, y * ci, y * si]),
      vel: Float64Array.from([xv, yv * ci, yv * si]),
      mass: p.mass,
    });
  }
  return { bodies, G };
}

/** accelerations on every body, into out (3 per body) */
function accelerations(sys: System, out: Float64Array): void {
  const b = sys.bodies, n = b.length, G = sys.G;
  out.fill(0);
  for (let i = 0; i < n; i++) {
    const pi = b[i].pos, mi = b[i].mass;
    for (let j = i + 1; j < n; j++) {
      const pj = b[j].pos, mj = b[j].mass;
      const dx = pj[0] - pi[0], dy = pj[1] - pi[1], dz = pj[2] - pi[2];
      const r2 = dx * dx + dy * dy + dz * dz;
      const inv = 1 / (r2 * Math.sqrt(r2)); // 1/r³
      const fi = G * mj * inv, fj = G * mi * inv;
      out[3 * i] += fi * dx; out[3 * i + 1] += fi * dy; out[3 * i + 2] += fi * dz;
      out[3 * j] -= fj * dx; out[3 * j + 1] -= fj * dy; out[3 * j + 2] -= fj * dz;
    }
  }
}

const acc = new Float64Array(3 * 32);

/** one leapfrog step (kick-drift-kick): symplectic, so the energy stays bounded */
export function step(sys: System, dt: number): void {
  const b = sys.bodies, n = b.length;
  accelerations(sys, acc);
  for (let i = 0; i < n; i++) {
    const v = b[i].vel;
    v[0] += acc[3 * i] * dt * 0.5; v[1] += acc[3 * i + 1] * dt * 0.5; v[2] += acc[3 * i + 2] * dt * 0.5;
  }
  for (let i = 0; i < n; i++) {
    const p = b[i].pos, v = b[i].vel;
    p[0] += v[0] * dt; p[1] += v[1] * dt; p[2] += v[2] * dt;
  }
  accelerations(sys, acc);
  for (let i = 0; i < n; i++) {
    const v = b[i].vel;
    v[0] += acc[3 * i] * dt * 0.5; v[1] += acc[3 * i + 1] * dt * 0.5; v[2] += acc[3 * i + 2] * dt * 0.5;
  }
}

/** osculating elements of body i around body 0 (the sun), heliocentric */
export function elements(sys: System, i: number): { a: number; e: number; inc: number } {
  const sun = sys.bodies[0], p = sys.bodies[i];
  const mu = sys.G * (sun.mass + p.mass);
  const rx = p.pos[0] - sun.pos[0], ry = p.pos[1] - sun.pos[1], rz = p.pos[2] - sun.pos[2];
  const vx = p.vel[0] - sun.vel[0], vy = p.vel[1] - sun.vel[1], vz = p.vel[2] - sun.vel[2];
  const r = Math.sqrt(rx * rx + ry * ry + rz * rz);
  const v2 = vx * vx + vy * vy + vz * vz;
  const a = 1 / (2 / r - v2 / mu);
  const hx = ry * vz - rz * vy, hy = rz * vx - rx * vz, hz = rx * vy - ry * vx;
  const h = Math.sqrt(hx * hx + hy * hy + hz * hz);
  const rv = rx * vx + ry * vy + rz * vz;
  const k = v2 - mu / r;
  const ex = (k * rx - rv * vx) / mu, ey = (k * ry - rv * vy) / mu, ez = (k * rz - rv * vz) / mu;
  return { a, e: Math.sqrt(ex * ex + ey * ey + ez * ez), inc: Math.acos(Math.max(-1, Math.min(1, hz / h))) };
}

/** total energy of the system: kinetic plus all pairwise potentials (for the integrator check) */
export function energy(sys: System): number {
  const b = sys.bodies, n = b.length, G = sys.G;
  let e = 0;
  for (let i = 0; i < n; i++) {
    const v = b[i].vel;
    e += 0.5 * b[i].mass * (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    for (let j = i + 1; j < n; j++) {
      const p = b[i].pos, q = b[j].pos;
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      e -= (G * b[i].mass * b[j].mass) / Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
  }
  return e;
}
export interface RunOptions {
  /** how many orbits of the OUTERMOST planet to follow: the outer ellipses are only measurable over a full orbit */
  orbits: number;
  /** steps per orbit of the fastest planet (default 80) */
  stepsPerOrbit?: number;
  /** how often the elements are sampled, in orbits of the fastest planet (default 1) */
  sampleEvery?: number;
  /** an eccentricity above which a planet counts as kicked loose (default 0.1) */
  threshold?: number;
}

export interface RunResult {
  steps: number;
  /** simulated time, s */
  time: number;
  /** highest eccentricity each planet reached */
  maxE: number[];
  /** the orbit (of the fastest planet) at which each planet first passed the threshold, null: never */
  crossAt: (number | null)[];
  /** how far the semi-major axes wandered, relative */
  maxDa: number[];
  /** the closest approach of any two planets, m */
  minSep: number;
  /** relative drift of the total energy: a check of the integrator, not of the world */
  energyDrift: number;
  finalE: number[];
  /** samples: orbit and the eccentricity of each planet */
  trace: { orbit: number; e: number[] }[];
}

/** the period of a circular orbit, s */
export const periodOf = (a: number, sunMass: number, G = G_WORLD) => 2 * Math.PI * Math.sqrt((a * a * a) / (G * sunMass));

/** advances the system and reports how the eccentricities grow (see the module comment) */
export function run(sunMass: number, planets: Planet[], o: RunOptions): RunResult {
  const G = G_WORLD;
  const sys = initialSystem(sunMass, planets, G);
  const n = planets.length;
  const pMin = Math.min(...planets.map((p) => periodOf(p.a, sunMass, G)));
  const pMax = Math.max(...planets.map((p) => periodOf(p.a, sunMass, G)));
  const perOrbit = o.stepsPerOrbit ?? 80;
  const dt = pMin / perOrbit;
  const stepsPerOuter = Math.round(pMax / dt);
  const sampleEvery = Math.max(1, Math.round(o.sampleEvery ?? 1));
  const threshold = o.threshold ?? 0.1;
  const total = Math.round(o.orbits * stepsPerOuter);
  const e0 = energy(sys);
  const maxE = new Array(n).fill(0), maxDa = new Array(n).fill(0), crossAt: (number | null)[] = new Array(n).fill(null);
  const trace: { orbit: number; e: number[] }[] = [];
  let minSep = Infinity;
  const sample = (orbit: number) => {
    const es: number[] = [];
    for (let i = 0; i < n; i++) {
      const el = elements(sys, i + 1);
      es.push(el.e);
      if (el.e > maxE[i]) maxE[i] = el.e;
      if (crossAt[i] === null && el.e > threshold) crossAt[i] = orbit;
      const da = Math.abs(el.a / planets[i].a - 1);
      if (da > maxDa[i]) maxDa[i] = da;
    }
    for (let i = 1; i < sys.bodies.length; i++) {
      for (let j = i + 1; j < sys.bodies.length; j++) {
        const p = sys.bodies[i].pos, q = sys.bodies[j].pos;
        const d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        if (d < minSep) minSep = d;
      }
    }
    trace.push({ orbit, e: es });
  };
  sample(0);
  for (let s = 1; s <= total; s++) {
    step(sys, dt);
    if (s % (sampleEvery * stepsPerOuter) === 0) sample(s / stepsPerOuter);
  }
  const finalE = planets.map((_, i) => elements(sys, i + 1).e);
  return {
    steps: total, time: total * dt, maxE, crossAt, maxDa, minSep,
    energyDrift: Math.abs(energy(sys) / e0 - 1), finalE, trace,
  };
}
