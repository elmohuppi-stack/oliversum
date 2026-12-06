// The "Standard" system as data: the sun and four planets on circular orbits around it, exactly from
// the time ("on rails"). Each planet pulls only inside its sphere of influence, outside of all of them
// the sun pulls (patched conics).
//
// All sizes are written for the size "Groß" in metres and scaled by k: radii, heights, orbits,
// atmospheres. Ship, trees and buildings keep their real sizes, surface gravity stays the same, so
// slopes and flight feel stay the same at every size.
import { Vector3 } from 'three';
import { angDist, clamp, dot, fbm, mix, normalize, randDir, ridges, rng, simplex3, smooth, type Dir } from '../world/noise';
import { runwayDistance } from '../physics/ground';
import type { Atmosphere, PlanetDef, RGB, Runway } from '../world/types';

export type PlanetSize = 'kleiner' | 'klein' | 'mittel' | 'gross' | 'groesser';
/** scale factor against "Groß"; the two outer sizes are for experiments (the names are ironic on purpose) */
export const SIZE_SCALE: Record<PlanetSize, number> = { kleiner: 0.025, klein: 0.1, mittel: 0.35, gross: 1, groesser: 10 };
export const SIZE_NAME: Record<PlanetSize, string> = {
  kleiner: 'Ein kleines bisschen kleiner', klein: 'Klein', mittel: 'Mittel', gross: 'Groß', groesser: 'Ein kleines bisschen größer',
};

const hex = (h: number): RGB => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const lerp3 = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** orbital phase of Grünhafen; fixes where the sun stands */
const HOME_PHASE = 0.55;
/** unit direction from Grünhafen towards the sun */
export const SUN_DIR: Dir = normalize(-Math.cos(HOME_PHASE), 0, -Math.sin(HOME_PHASE));
const SUN_RADIUS = 5000;
/** surface gravity of the sun */
const SUN_G = 22.56;

/** a circular orbit around the sun in the x-z plane, counter-clockwise seen from +y */
export interface Orbit {
  /** radius, m */
  a: number;
  /** angle at time 0, rad */
  phase: number;
  /** angular speed, rad/s */
  n: number;
}

export interface Body {
  def: PlanetDef;
  /** null for the sun, which stays at the origin */
  orbit: Orbit | null;
  /** centre and velocity relative to the sun at the time last set with setTime */
  position: Vector3;
  velocity: Vector3;
}

export interface StarSystem {
  scale: number;
  sun: Body;
  /** the planets; the home planet comes first */
  bodies: Body[];
}

/** centre of a body relative to the sun at time t */
export function positionAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  const { a, phase, n } = b.orbit;
  return out.set(Math.cos(phase + n * t) * a, 0, Math.sin(phase + n * t) * a);
}

export function velocityAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  const { a, phase, n } = b.orbit;
  return out.set(-Math.sin(phase + n * t) * a * n, 0, Math.cos(phase + n * t) * a * n);
}

/** moves every body to where it is at time t */
export function setTime(sys: StarSystem, t: number) {
  for (const b of sys.bodies) {
    positionAt(b, t, b.position);
    velocityAt(b, t, b.velocity);
  }
}

/** what makes a planet: heights and colours in "Groß" metres */
interface Recipe {
  id: string;
  name: string;
  kind: string;
  radius: number;
  g: number;
  seaLevel: number | null;
  liquid?: 'water' | 'lava';
  atmosphere: Atmosphere | null;
  /** a real base with a landing pad, or just a flat landing spot */
  base: boolean;
  /** height and whether a landing spot may go there */
  raw(d: Dir): { h: number; ok: boolean };
  /** how good a landing spot is, higher is better */
  padScore(d: Dir, h: number, sunDir: Dir): number;
  /** colour from height (Groß metres), slope (0 flat .. 1 vertical) and distance to the pad in real metres */
  color(d: Dir, h: number, slope: number, padDist: number): RGB;
  forest?(d: Dir): number;
}

function build(r: Recipe, k: number, sunDir: Dir): PlanetDef {
  const radius = r.radius * k;
  let pad: Dir = { x: 0, y: 1, z: 0 };
  let best = -Infinity;
  const rr = rng(77);
  for (let i = 0; i < 6000; i++) {
    const d = randDir(rr);
    const v = r.raw(d);
    if (!v.ok) continue;
    const score = r.padScore(d, v.h, sunDir);
    if (score > best) {
      best = score;
      pad = d;
    }
  }
  const padHeight = r.raw(pad).h * k;
  // flat around the landing spot (the base keeps its real size), blending into the land
  const inner = Math.max(70 * k, 40), outer = Math.max(600 * k, 120);
  const runway = r.base ? placeRunway(r, k, radius, pad, padHeight) : null;
  const blend = Math.max(40, 250 * k);
  const height = (d: Dir) => {
    let f = smooth(inner, outer, angDist(d, pad, radius));
    if (runway) f = Math.min(f, smooth(4, blend, runwayDistance(runway, radius, d)));
    return f === 0 ? padHeight : mix(padHeight, r.raw(d).h * k, f);
  };
  const atmosphere = r.atmosphere && { ...r.atmosphere, scaleHeight: r.atmosphere.scaleHeight * k, top: r.atmosphere.top * k };
  return {
    id: r.id,
    name: r.name,
    kind: r.kind,
    radius,
    g: r.g,
    gm: r.g * radius * radius,
    seaLevel: r.seaLevel === null ? null : r.seaLevel * k,
    liquid: r.liquid ?? 'water',
    soi: Infinity,
    atmosphere,
    pad,
    padHeight,
    padRadius: r.base ? 15 : 0,
    padTop: r.base ? 0.9 : 0,
    runway,
    height,
    color: (d, h, slope) => r.color(d, h / k, slope, angDist(d, pad, radius)),
    forest: r.forest ?? (() => -1),
  };
}

/**
 * A runway beside the base, real metres long (1 km, shorter on small planets), turned to where the land
 * is flattest, so little has to be levelled. The ground under it is flattened to the pad height.
 */
function placeRunway(r: Recipe, k: number, radius: number, pad: Dir, padHeight: number): Runway {
  const length = Math.min(1000, radius * 0.5), width = 30, offset = Math.min(75, radius * 0.2);
  const p = new Vector3(pad.x, pad.y, pad.z);
  const e1 = new Vector3(0, 1, 0).cross(p);
  if (e1.lengthSq() < 1e-6) e1.set(1, 0, 0);
  e1.normalize();
  const e2 = p.clone().cross(e1);
  const toDir = (v: Vector3): Dir => ({ x: v.x, y: v.y, z: v.z });
  let best: Runway | null = null, bestScore = Infinity;
  for (let i = 0; i < 24; i++) {
    const th = (i / 24) * Math.PI;
    const along = e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th));
    const side = p.clone().cross(along);
    const center = p.clone().addScaledVector(side, offset / radius).normalize();
    const al = along.clone().addScaledVector(center, -along.dot(center)).normalize();
    const sd = center.clone().cross(al);
    let worst = 0;
    for (let a = -0.6; a <= 0.6; a += 0.05) {
      for (const b of [-1, 0, 1]) {
        const d = center.clone().addScaledVector(al, (a * length) / radius).addScaledVector(sd, (b * width) / radius).normalize();
        const v = r.raw(toDir(d));
        const h = v.h * k;
        const wet = r.seaLevel !== null && v.h < r.seaLevel ? 1000 : 0;
        worst = Math.max(worst, Math.abs(h - padHeight) + wet);
      }
    }
    if (worst < bestScore) {
      bestScore = worst;
      best = { center: toDir(center), along: toDir(al), side: toDir(sd), length, width, top: 0.25 };
    }
  }
  return best!;
}

// ---------- Grünhafen: seas, forests, mountains, the base ----------
function gruenhafenRecipe(): Recipe {
  const n1 = simplex3(11), n2 = simplex3(12), n3 = simplex3(13), n4 = simplex3(14), nf = simplex3(15), nm = simplex3(17);
  const nw = simplex3(19), nk = simplex3(20);
  // Mountain chains: many smaller peaks in a row on a raised base, running into each other. The chains
  // follow the zero lines of a slow noise, bent a little by a second one; a third noise lets pieces of
  // the chains fade out, so they break off instead of closing into rings, and they stay mostly on land.
  // On a planet of 2.6 km radius a slope grows with peak height × how close the peaks stand, so many
  // peaks have to be low (up to about 350 m). 99 % of the land stays under about 53°, half the mountain
  // slopes under 30°. Raising the chain mask to another power or warping harder made 70–80° walls.
  const terrain = (d: Dir) => {
    const c = fbm(n1, d.x, d.y, d.z, 5, 0.9, 0.35) + 0.12;
    const land = smooth(0.0, 0.22, c);
    const wx = d.x + 0.08 * fbm(nw, d.x, d.y, d.z, 1, 1);
    const wy = d.y + 0.08 * fbm(nw, d.y + 5, d.z, d.x, 1, 1);
    const wz = d.z + 0.08 * fbm(nw, d.z - 5, d.x, d.y, 1, 1);
    const line = Math.abs(fbm(nm, wx, wy, wz, 2, 0.6, 0.35));
    const chain = (1 - smooth(0, 0.3, line)) * smooth(-0.12, 0.18, fbm(nk, d.x, d.y, d.z, 2, 0.8)) * smooth(-0.15, 0.12, c);
    const peaks = Math.pow(ridges(n2, wx, wy, wz, 4, 5.5, 0.33, 0.25), 1.15);
    const mtn = chain * (130 + peaks * 140);
    const hills = fbm(n3, d.x, d.y, d.z, 3, 9, 0.35) * 6 * land;
    return { h: c * 120 + mtn + hills, c, mtn };
  };
  const forest = (d: Dir) => fbm(nf, d.x, d.y, d.z, 3, 4);
  return {
    id: 'home', name: 'Grünhafen', kind: 'Heimatplanet', radius: 2600, g: 9, seaLevel: 0, base: true,
    atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.13, scaleHeight: 450, top: 2600, drag: 0.06, zenith: 0x1d3f7a, horizon: 0x9cc6f0, fog: 0xa9c8e8 },
    raw: (d) => {
      const v = terrain(d);
      return { h: v.h, ok: v.c >= 0.2 && v.h >= 20 && v.mtn <= 60 };
    },
    // solid lowland on the day side, near the terminator for warm light
    padScore: (d, h, sun) => -Math.abs(dot(d, sun) - 0.5) * 3 - Math.abs(d.y - 0.25) - Math.abs(h - 60) * 0.005 + (terrain(d).c > 0.3 ? 0.4 : 0),
    forest,
    color: (d, h, slope, padDist) => {
      let col: RGB;
      if (h < 0) col = lerp3(hex(0x2e6b6e), hex(0xd7c48e), smooth(-140, -10, h));
      else if (h < 12) col = hex(0xe8d39a);
      else {
        col = lerp3(hex(0x7fc95a), hex(0x3d8a42), smooth(-0.05, 0.25, forest(d)));
        col = lerp3(col, hex(0x9fae5a), smooth(150, 260, h) * 0.6);
      }
      col = lerp3(col, hex(0x8a8274), Math.max(smooth(0.11, 0.22, slope) * smooth(120, 220, h), smooth(0.2, 0.35, slope), smooth(200, 300, h) * 0.8));
      const nn = fbm(n4, d.x, d.y, d.z, 2, 6) * 50;
      col = lerp3(col, hex(0xf4f7fb), Math.max(smooth(345, 400, h + nn * 0.6), smooth(0.9, 0.95, Math.abs(d.y))));
      if (padDist < 60) col = lerp3(col, hex(0x9a9a86), 0.35 * (1 - padDist / 60));
      return col;
    },
  };
}

// ---------- Glutstein: dark basalt, three volcanoes, lava lakes, smoky air ----------
function glutsteinRecipe(): Recipe {
  const n1 = simplex3(21), n2 = simplex3(22), n3 = simplex3(23), n4 = simplex3(24);
  const vr = rng(25);
  const volcanoes = [0, 1, 2].map(() => ({ d: randDir(vr), size: 0.8 + vr() * 0.4 }));
  const R = 1100;
  const terrain = (d: Dir) => {
    const plains = (fbm(n1, d.x, d.y, d.z, 4, 1.1, 0.4) + 0.18) * 90;
    const rough = ridges(n2, d.x, d.y, d.z, 4, 1.6) * 70 * smooth(-0.1, 0.4, fbm(n3, d.x, d.y, d.z, 2, 0.7));
    let h = plains + rough, cone = 0, crater = 0;
    for (const v of volcanoes) {
      const t = angDist(d, v.d, R) / (900 * v.size);
      if (t >= 1) continue;
      cone = Math.max(cone, 360 * v.size * (1 - smooth(0, 1, t)));
      crater = Math.max(crater, 1 - smooth(0.1, 0.26, t));
    }
    h += cone - crater * 80;
    return { h, cone, crater };
  };
  return {
    id: 'glut', name: 'Glutstein', kind: 'Vulkanplanet', radius: R, g: 7, seaLevel: 0, liquid: 'lava', base: false,
    atmosphere: { color: 0xd9894a, sunset: 0xff5a2a, scale: 1.12, scaleHeight: 300, top: 1400, drag: 0.08, zenith: 0x2a1a14, horizon: 0x7a5040, fog: 0x5a4034 },
    raw: (d) => {
      const v = terrain(d);
      return { h: v.h, ok: v.h > 25 && v.h < 90 && v.cone < 20 };
    },
    padScore: (d, h, sun) => dot(d, sun) - Math.abs(h - 40) * 0.01,
    color: (d, h, slope, padDist) => {
      const v = terrain(d);
      let col = lerp3(hex(0x3e3936), hex(0x6a625a), smooth(-0.3, 0.5, fbm(n4, d.x, d.y, d.z, 2, 5)));
      col = lerp3(col, hex(0x7a3420), 1 - smooth(2, 14, h)); // scorched near the lava
      col = lerp3(col, hex(0x857a70), smooth(0.2, 0.45, slope) * 0.6);
      col = lerp3(col, hex(0x2e2a28), smooth(0, 200, v.cone) * 0.6); // dark ash on the cones
      col = lerp3(col, hex(0xd4561c), v.crater); // glowing crater floor
      if (padDist < 30) col = lerp3(col, hex(0x5a5650), 0.4 * (1 - padDist / 30));
      return col;
    },
  };
}

// ---------- Dünenkamm: table mountains in layers, dunes, canyons, dusty thin air ----------
function duenenkammRecipe(): Recipe {
  const n1 = simplex3(31), n2 = simplex3(32), n3 = simplex3(33), n4 = simplex3(34);
  const axis = normalize(0.3, 1, 0.2);
  const terrain = (d: Dir) => {
    const base = fbm(n1, d.x, d.y, d.z, 4, 0.8, 0.4) * 150;
    // table mountains: broad steps of a slow noise, risers kept under about 45°
    const m = fbm(n2, d.x, d.y, d.z, 3, 1.2, 0.3);
    const mesa = smooth(-0.05, 0.6, m) * 110 + smooth(0.6, 1.05, m) * 50;
    // canyons along the zero lines of another noise
    const cn = Math.abs(fbm(n4, d.x, d.y, d.z, 2, 1.4, 0.35));
    const canyon = 1 - smooth(0, 0.36, cn);
    // dunes: long waves across a fixed wind direction, bent by noise, only in the low land
    const low = 1 - smooth(5, 60, mesa);
    const wave = 0.5 + 0.5 * Math.sin(dot(d, axis) * 90 + fbm(n3, d.x, d.y, d.z, 2, 2.5) * 6);
    const dunes = wave * wave * 9 * low * (1 - canyon);
    return { h: base + mesa + dunes - canyon * 55, mesa, canyon };
  };
  return {
    id: 'duene', name: 'Dünenkamm', kind: 'Wüstenplanet', radius: 2000, g: 6, seaLevel: null, base: false,
    atmosphere: { color: 0xe8b07a, sunset: 0xff8a5a, scale: 1.08, scaleHeight: 350, top: 1600, drag: 0.03, zenith: 0x6a4a3a, horizon: 0xe0b890, fog: 0xd8b090 },
    raw: (d) => {
      const v = terrain(d);
      return { h: v.h, ok: v.mesa > 105 && v.mesa < 112 && v.canyon < 0.05 };
    },
    padScore: (d, _h, sun) => dot(d, sun) - Math.abs(d.y) * 0.5,
    color: (d, h, slope, padDist) => {
      const v = terrain(d);
      let col = lerp3(hex(0xe0b47a), hex(0xd09a5e), smooth(-0.3, 0.3, fbm(n3, d.x, d.y, d.z, 2, 7)));
      // rock layers show where the ground is steep
      const band = 0.5 + 0.5 * Math.sin(h * 0.16 + fbm(n1, d.x, d.y, d.z, 2, 6) * 2);
      const layers = lerp3(hex(0xa8573a), hex(0xd8946a), band);
      col = lerp3(col, layers, smooth(0.08, 0.25, slope));
      col = lerp3(col, hex(0x8a4a2e), v.canyon * smooth(0, -40, h - 0) * 0.7 + v.canyon * 0.2);
      if (padDist < 30) col = lerp3(col, hex(0xb89a7a), 0.4 * (1 - padDist / 30));
      return col;
    },
  };
}

// ---------- Frostkern: ice plains, blue crevasses, low gravity, no air ----------
function frostkernRecipe(): Recipe {
  const n1 = simplex3(41), n2 = simplex3(42), n3 = simplex3(43), n4 = simplex3(44);
  const terrain = (d: Dir) => {
    const base = fbm(n1, d.x, d.y, d.z, 5, 1.0, 0.4) * 120;
    const range = smooth(0, 0.6, fbm(n3, d.x, d.y, d.z, 2, 0.5) + 0.1);
    const hills = ridges(n2, d.x, d.y, d.z, 4, 0.9) * 300 * range;
    const cr = Math.abs(fbm(n4, d.x, d.y, d.z, 2, 3, 0.3));
    const crevasse = 1 - smooth(0, 0.25, cr);
    return { h: base + hills - crevasse * 10, crevasse, hills };
  };
  return {
    id: 'frost', name: 'Frostkern', kind: 'Eisplanet', radius: 1700, g: 4, seaLevel: null, base: false,
    atmosphere: null,
    raw: (d) => {
      const v = terrain(d);
      return { h: v.h, ok: v.hills < 40 && v.crevasse < 0.05 };
    },
    padScore: (d, _h, sun) => dot(d, sun) - Math.abs(d.y - 0.2),
    color: (d, h, slope, padDist) => {
      const v = terrain(d);
      let col = lerp3(hex(0xeef4fa), hex(0xd8e6f2), smooth(-0.3, 0.4, fbm(n3, d.x, d.y, d.z, 2, 8)));
      col = lerp3(col, hex(0x8cc0e6), Math.max(v.crevasse, smooth(0.15, 0.35, slope) * 0.7));
      col = lerp3(col, hex(0x5a6270), smooth(0.35, 0.55, slope) * 0.8);
      col = lerp3(col, hex(0xb8c8d8), clamp(-h / 80, 0, 0.5));
      if (padDist < 30) col = lerp3(col, hex(0xa8b4c0), 0.4 * (1 - padDist / 30));
      return col;
    },
  };
}

/** orbit radius (Groß metres) and phase at time 0 of each planet */
const ORBITS: [() => Recipe, number, number][] = [
  [gruenhafenRecipe, 42000, HOME_PHASE],
  [glutsteinRecipe, 20000, HOME_PHASE + 0.35],
  [duenenkammRecipe, 62000, HOME_PHASE + 0.65],
  [frostkernRecipe, 82000, HOME_PHASE - 0.25],
];

/** the whole system at a size; the home planet is bodies[0] */
export function standardSystem(size: PlanetSize = 'gross'): StarSystem {
  const k = SIZE_SCALE[size];
  const sunRadius = SUN_RADIUS * k;
  const sunGm = SUN_G * sunRadius * sunRadius;
  const bodies = ORBITS.map(([recipe, a, phase]): Body => {
    const orbit = { a: a * k, phase, n: Math.sqrt(sunGm / (a * k) ** 3) };
    // the landing spot is chosen for the light at time 0
    const toSun = normalize(-Math.cos(phase), 0, -Math.sin(phase));
    const def = build(recipe(), k, toSun);
    // sphere of influence: r = a · (m / M)^(2/5)
    def.soi = a * k * Math.pow(def.gm / sunGm, 0.4);
    return { def, orbit, position: new Vector3(), velocity: new Vector3() };
  });
  const sunDef: PlanetDef = {
    id: 'sun', name: 'Sonne', kind: 'Stern', radius: sunRadius, g: SUN_G, gm: sunGm, seaLevel: null, liquid: 'water',
    soi: Infinity, atmosphere: null, pad: { x: 0, y: 1, z: 0 }, padHeight: 0, padRadius: 0, padTop: 0, runway: null,
    height: () => 0, color: () => [1, 0.8, 0.4], forest: () => -1, star: true,
  };
  const sys: StarSystem = { scale: k, sun: { def: sunDef, orbit: null, position: new Vector3(), velocity: new Vector3() }, bodies };
  setTime(sys, 0);
  return sys;
}

/** the home planet alone, pulling everywhere (for tests) */
export function gruenhafen(size: PlanetSize = 'gross'): PlanetDef {
  return build(gruenhafenRecipe(), SIZE_SCALE[size], SUN_DIR);
}

/** every planet alone (for tests) */
export function allPlanets(size: PlanetSize = 'gross'): PlanetDef[] {
  const k = SIZE_SCALE[size];
  return ORBITS.map(([recipe, , phase]) => build(recipe(), k, normalize(-Math.cos(phase), 0, -Math.sin(phase))));
}
