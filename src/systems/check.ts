// What a system's numbers mean (orbit and escape speeds, transfer costs …) and whether it works at all.
// Errors stop a system from being built; warnings only point at something unusual.
import { randDir, rng, type Dir } from '../world/noise';
import type { PlanetDef } from '../world/types';
import { ARCHETYPES, paramsOf } from './archetypes';
import type { BodyData, SystemData } from './data';
import { orbitGap, orbitOf } from './kepler';
import { buildBody, findPad, sunDirOf } from './system';

/** real gravitational constant and Earth's density, only to show the density */
const G_REAL = 6.674e-11;
const EARTH_DENSITY = 5514;

export interface Derived {
  id: string;
  /** m, at the system's scale */
  radius: number;
  orbitRadius: number;
  /** sphere of influence, m */
  soi: number;
  /** speed of a circular orbit at the ground, escape speed from the ground, m/s */
  vOrbit: number;
  vEscape: number;
  /** speed around what it circles (the star, or the planet for a moon), m/s; time for one orbit, s */
  vAroundStar: number;
  period: number;
  /** density as a multiple of Earth's (our worlds are small but pull hard) */
  density: number;
  /** cheapest flight from the home planet, ground to ground, without losses (m/s), and how long it takes (s) */
  hohmannDv: number | null;
  hohmannTime: number | null;
  /** share of the surface under the sea, 0..1 */
  seaShare: number;
  /** share of the surface steeper than 50° */
  steepShare: number;
}

export interface Problem {
  level: 'error' | 'warning' | 'info';
  /** body id, or null for the whole system */
  body: string | null;
  text: string;
}

export interface Report {
  derived: Derived[];
  problems: Problem[];
  ok: boolean;
}

const SAMPLES = 1500;

/** share of directions under the sea and steeper than 50°, from a built body */
function surfaceShares(p: PlanetDef): { sea: number; steep: number } {
  const r = rng(99);
  const step = 2 / p.radius;
  let sea = 0, steep = 0;
  const tan50 = Math.tan((50 * Math.PI) / 180);
  for (let i = 0; i < SAMPLES; i++) {
    const d = randDir(r);
    const h = p.height(d);
    if (p.seaLevel !== null && h < p.seaLevel) sea++;
    // two tangents at d
    const t1 = Math.abs(d.y) < 0.9 ? cross(d, { x: 0, y: 1, z: 0 }) : cross(d, { x: 1, y: 0, z: 0 });
    const t2 = cross(d, t1);
    const h1 = p.height(norm(d.x + t1.x * step, d.y + t1.y * step, d.z + t1.z * step));
    const h2 = p.height(norm(d.x + t2.x * step, d.y + t2.y * step, d.z + t2.z * step));
    const grad = Math.hypot(h1 - h, h2 - h) / 2;
    if (grad > tan50) steep++;
  }
  return { sea: sea / SAMPLES, steep: steep / SAMPLES };
}

function cross(a: Dir, b: Dir): Dir {
  return norm(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
}
function norm(x: number, y: number, z: number): Dir {
  const l = Math.hypot(x, y, z);
  return { x: x / l, y: y / l, z: z / l };
}

/** checks a system and works out its numbers; builds every body once, so it takes a moment */
export function checkSystem(data: SystemData): Report {
  const k = data.scale;
  const problems: Problem[] = [];
  const err = (body: string | null, text: string) => problems.push({ level: 'error', body, text });
  const warn = (body: string | null, text: string) => problems.push({ level: 'warning', body, text });
  const info = (body: string | null, text: string) => problems.push({ level: 'info', body, text });

  const starR = data.star.radius * k;
  const starGm = data.star.g * starR * starR;
  if (!(data.scale > 0)) err(null, 'Der Maßstab muss größer als null sein.');
  if (!(data.star.radius > 0) || !(data.star.g > 0)) err(null, 'Der Stern braucht einen Radius und eine Schwerkraft größer als null.');
  if (data.bodies.length === 0) err(null, 'Das System hat keinen Planeten.');

  const bases = data.bodies.filter((b) => b.base);
  if (bases.length === 0) err(null, 'Kein Heimatplanet: Ein Körper braucht die Basis.');
  if (bases.length > 1) err(null, `Nur ein Körper darf die Basis haben, hier sind es ${bases.length}.`);
  const ids = new Set<string>();
  for (const b of data.bodies) {
    if (ids.has(b.id)) err(b.id, `Die ID „${b.id}“ kommt zweimal vor.`);
    ids.add(b.id);
    if (!ARCHETYPES[b.type]) err(b.id, `${b.name}: unbekannte Art „${b.type}“.`);
    if (!(b.radius > 0) || !(b.g > 0) || !(b.orbit.a > 0)) err(b.id, `${b.name}: Radius, Schwerkraft und Bahnradius müssen größer als null sein.`);
    if ((b.orbit.e ?? 0) < 0 || (b.orbit.e ?? 0) > 0.95) err(b.id, `${b.name}: Die Exzentrizität muss zwischen 0 und 0,95 liegen.`);
  }
  const byId = new Map(data.bodies.map((b) => [b.id, b]));
  for (const b of data.bodies) {
    if (!b.parent) continue;
    const p = byId.get(b.parent);
    if (!p) err(b.id, `${b.name}: Der Planet „${b.parent}“, um den er kreisen soll, fehlt.`);
    else if (p.parent) err(b.id, `${b.name}: Monde von Monden gibt es nicht, ${p.name} ist selbst ein Mond.`);
    if (b.base) err(b.id, `${b.name}: Die Basis gehört auf einen Planeten, nicht auf einen Mond.`);
  }
  if (problems.some((p) => p.level === 'error')) return { derived: [], problems, ok: false };

  const home = bases[0];
  const gm = (b: BodyData) => b.g * (b.radius * k) ** 2;
  const parentOf = (b: BodyData) => (b.parent ? byId.get(b.parent)! : null);
  /** gravitational parameter of what the body circles */
  const centreGm = (b: BodyData) => (b.parent ? gm(parentOf(b)!) : starGm);
  const soi = (b: BodyData) => b.orbit.a * k * Math.pow(gm(b) / centreGm(b), 0.4);
  /** the orbit at this scale, around its centre */
  const orbitAt = (b: BodyData) => orbitOf({ ...b.orbit, a: b.orbit.a * k }, centreGm(b));

  const derived: Derived[] = data.bodies.map((b) => {
    const R = b.radius * k, a = b.orbit.a * k, mu = gm(b);
    const arch = ARCHETYPES[b.type];
    const surface = arch.surface(b, paramsOf(b));
    const sunDir = sunDirOf(b, byId);
    if (!findPad(surface, sunDir).found) err(b.id, `${b.name}: kein Platz zum Landen gefunden (Gelände zu wild oder alles unter Wasser).`);
    const def = buildBody(b, k, sunDir);
    const shares = surfaceShares(def);
    let hohmannDv: number | null = null, hohmannTime: number | null = null;
    // Hohmann numbers only make sense between near-circular orbits
    if (b !== home && !b.parent && (b.orbit.e ?? 0) < 0.2) {
      const r1 = home.orbit.a * k, r2 = a, at = (r1 + r2) / 2;
      const vinf1 = Math.abs(Math.sqrt(starGm * (2 / r1 - 1 / at)) - Math.sqrt(starGm / r1));
      const vinf2 = Math.abs(Math.sqrt(starGm / r2) - Math.sqrt(starGm * (2 / r2 - 1 / at)));
      const R1 = home.radius * k;
      hohmannDv = Math.sqrt(vinf1 ** 2 + (2 * gm(home)) / R1) + Math.sqrt(vinf2 ** 2 + (2 * mu) / R);
      hohmannTime = Math.PI * Math.sqrt(at ** 3 / starGm);
    }
    return {
      id: b.id, radius: R, orbitRadius: a, soi: soi(b),
      vOrbit: Math.sqrt(mu / R), vEscape: Math.sqrt((2 * mu) / R),
      vAroundStar: Math.sqrt(centreGm(b) / a), period: 2 * Math.PI * Math.sqrt(a ** 3 / centreGm(b)),
      density: (3 * b.g) / (4 * Math.PI * G_REAL * R) / EARTH_DENSITY,
      hohmannDv, hohmannTime, seaShare: shares.sea, steepShare: shares.steep,
    };
  });

  data.bodies.forEach((b, i) => {
    const d = derived[i];
    const top = b.atmosphere ? b.atmosphere.top * k : 0;
    const par = parentOf(b);
    const ob = orbitAt(b);
    if (!par && ob.pe - d.radius < starR * 1.5) err(b.id, `${b.name} kreist zu nah an ${data.star.name} oder in ihr.`);
    if (par) {
      const pd = derived[data.bodies.indexOf(par)];
      const pTop = par.atmosphere ? par.atmosphere.top * k : 0;
      // the margin for the mountains shrinks with them
      if (ob.pe - d.radius < pd.radius + pTop + 100 * Math.min(1, k)) err(b.id, `${b.name} kreist zu nah an ${par.name}, durch die Luft oder in den Boden.`);
      else if (ob.ap + d.soi > pd.soi) err(b.id, `${b.name}: Bahn und Einflussbereich reichen über den Einflussbereich von ${par.name} (${fmt(pd.soi)}) hinaus. Näher heran oder leichter.`);
    }
    if (d.soi < 2 * d.radius) err(b.id, `${b.name}: Der Einflussbereich (${fmt(d.soi)}) ist kleiner als der doppelte Radius. Weiter weg vom Stern oder mehr Schwerkraft.`);
    else if (b.atmosphere && d.radius + top > d.soi) err(b.id, `${b.name}: Die Atmosphäre reicht über den Einflussbereich hinaus.`);
    if (d.steepShare > 0.03) warn(b.id, `${b.name}: ${(d.steepShare * 100).toFixed(1)} % der Fläche ist steiler als 50°.`);
    if (b.g < 5) warn(b.id, `${b.name}: Schwerkraft ${b.g} m/s², unter 5 m/s². Fluchtgeschwindigkeit ${d.vEscape.toFixed(0)} m/s.`);
    if (d.radius < 60) warn(b.id, `${b.name} ist mit ${fmt(d.radius)} Radius kaum größer als das Schiff.`);
    for (let j = i + 1; j < data.bodies.length; j++) {
      const o = data.bodies[j], e = derived[j];
      // only bodies circling the same centre can meet on their orbits
      if ((o.parent ?? null) !== (b.parent ?? null)) continue;
      // the smallest distance between the two orbits, in space (an inclined orbit may pass over another)
      const gap = orbitGap(ob, orbitAt(o));
      if (gap < d.radius + e.radius + top + (o.atmosphere ? o.atmosphere.top * k : 0)) {
        err(b.id, `${b.name} und ${o.name} kreisen so dicht, dass sie zusammenstoßen.`);
      } else if (gap < d.soi + e.soi && b.g >= 2 && o.g >= 2) {
        // two planets whose spheres overlap: in a high orbit around one, the other pulls about as hard (no
        // patched conics can get that right); small bodies (moons of the belt, the comet) only pass
        err(b.id, `Die Einflussbereiche von ${b.name} und ${o.name} überlappen (Bahnen ${fmt(gap)} auseinander, nötig ${fmt(d.soi + e.soi)}). Weiter auseinander legen.`);
      } else if (gap < d.soi + e.soi) {
        info(b.id, `Die Einflussbereiche von ${b.name} und ${o.name} überlappen; dort zieht der relativ nähere Körper.`);
      }
    }
  });

  return { derived, problems, ok: !problems.some((p) => p.level === 'error') };
}

/** metres as m or km */
export const fmt = (m: number) => (m >= 10000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`);
