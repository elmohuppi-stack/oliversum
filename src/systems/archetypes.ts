// Archetypes of planets: the surface (heights, colours, landing spot) as a function of a body's data.
// The first four started as the hand-written Grünhafen, Glutstein, Dünenkamm and Frostkern; their numbers
// became parameters whose defaults give exactly those planets again. Heights are in Groß metres.
import { angDist, clamp, dot, fbm, normalize, randDir, ridges, rng, simplex3, smooth, type Dir , mix } from '../world/noise';
import type { Atmosphere, RGB } from '../world/types';
import type { ArchetypeId, BodyData } from './data';

/** what a surface gives the builder */
export interface Surface {
  /** height (Groß metres) and whether a landing spot may go there */
  raw(d: Dir): { h: number; ok: boolean };
  /** how good a landing spot is, higher is better */
  padScore(d: Dir, h: number, sunDir: Dir): number;
  /** colour from height (Groß metres), slope (0 flat .. 1 vertical) and distance to the pad in real metres */
  color(d: Dir, h: number, slope: number, padDist: number): RGB;
  forest?(d: Dir): number;
}

export interface ParamSpec {
  key: string;
  label: string;
  def: number;
  /** what the panel allows */
  min: number;
  max: number;
  step: number;
  /** what the generator draws from */
  gen: [number, number];
  int?: boolean;
  /** a length: the generator scales it with radius / refRadius, so slopes stay alike on every size */
  len?: boolean;
}

export interface Archetype {
  id: ArchetypeId;
  label: string;
  params: ParamSpec[];
  /** air when it is switched on (colours and density); null: none by default */
  atmosphere: Atmosphere;
  defaultAir: boolean;
  /** sea level when switched on, and whether it is there by default */
  sea: number;
  defaultSea: boolean;
  liquid: 'water' | 'lava' | 'methane';
  /** things on the ground: forests, rocks (count, colour, spread in Groß metres), ice needles; beacon colour */
  props: { trees: boolean; rocks: [number, number, number]; iceNeedles: boolean; beacon: number };
  /** reasonable sizes (Groß metres) and gravity for the generator */
  radius: [number, number];
  /** the radius the length parameters were made for */
  refRadius: number;
  g: [number, number];
  surface(b: BodyData, p: Record<string, number>): Surface;
}

const hex = (h: number): RGB => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const lerp3 = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// ---------- erdähnlich (Grünhafen): seas, forests, mountain chains ----------
/** steeper than this per unit the noise never gets (simplex3; measured at most 6.8 over 5·10⁶ points) */
const SLOPE_MAX = 12;
const erde: Archetype = {
  id: 'erde', label: 'Erdähnlich',
  params: [
    { key: 'landBias', label: 'Landanteil', def: 0.12, min: -0.5, max: 0.6, step: 0.01, gen: [-0.05, 0.3] },
    { key: 'continent', label: 'Höhe der Kontinente', def: 120, min: 0, max: 600, step: 5, gen: [70, 140], len: true },
    { key: 'chains', label: 'Dichte der Ketten', def: 0.9, min: 0.4, max: 3, step: 0.05, gen: [0.9, 1.6] },
    { key: 'chainShare', label: 'Anteil der Ketten', def: 0.45, min: 0, max: 1, step: 0.01, gen: [0.4, 0.75] },
    { key: 'chainWidth', label: 'Breite der Ketten', def: 380, min: 60, max: 900, step: 10, gen: [200, 320], len: true },
    { key: 'chainBase', label: 'Sockel der Gebirge', def: 80, min: 0, max: 600, step: 5, gen: [70, 140], len: true },
    { key: 'peaks', label: 'Höhe der Gipfel', def: 75, min: 0, max: 800, step: 5, gen: [60, 120], len: true },
    { key: 'crags', label: 'Zacken und Rinnen', def: 22, min: 0, max: 120, step: 1, gen: [14, 30], len: true },
    { key: 'hills', label: 'Hügel', def: 6, min: 0, max: 60, step: 1, gen: [2, 14], len: true },
    { key: 'snow', label: 'Schneegrenze', def: 185, min: 0, max: 1500, step: 5, gen: [160, 230], len: true },
    // plan 13.33: an old, cold shield that survives the young volcanism; 0 = none. Its place and size come
    // from the seed, only its strength is a parameter.
    { key: 'shield', label: 'Alter Schild', def: 0, min: 0, max: 1, step: 0.05, gen: [0, 0.5] },
  ],
  atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.3, scaleHeight: 553, top: 2600, deck: 1175, deckLow: 61, drag: 0.06, p0: 100000, wind: 8, ground: 293, molecule: 184, cpR: 2.71, radon: 0.8, humidity: 0.8, zenith: 0x1d3f7a, horizon: 0x9cc6f0, fog: 0xa9c8e8 },
  defaultAir: true, sea: 0, defaultSea: true, liquid: 'water',
  props: { trees: true, rocks: [1400, 0x8a8274, 3000], iceNeedles: false, beacon: 0x9fffb0 },
  radius: [1200, 3200], g: [6, 11], refRadius: 2600,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4), nf = simplex3(s + 5);
    const nw = simplex3(s + 9), nk = simplex3(s + 10), nv = simplex3(s + 12);
    const sea = b.seaLevel ?? 0, R = b.radius;
    // the land in its own size (Newton): heights in `unit`, finer mountains, a deeper sea floor; 1 for the old worlds
    const { unit, detail: fine1, sea: deep } = b.relief ?? { unit: 1, detail: 1, sea: 1 };
    // Mountain chains: long bands along the zero lines of two slow noises (a second net crossing the first
    // gives branches). The distance to a line is the noise value divided by its slope, so it is a true
    // distance in metres and a chain keeps its width; where the noise only grazes zero, a chain does not
    // swell into a massif. A third noise lets stretches of the chains fade out, so they break off instead
    // of closing into rings. Many smaller peaks with ridges between them sit on the raised band.
    const na = simplex3(s + 7), nb = simplex3(s + 11);
    const fa = P.chains, fb = P.chains * 1.45, eps = 1e-3;
    /** slope of noise n along the surface at w (per unit of the sphere) */
    const slopeOf = (n: (x: number, y: number, z: number) => number, f: number, w: Dir, v: number): number => {
      const x = w.x * f, y = w.y * f, z = w.z * f;
      let gx = (n(x + eps, y, z) - v) / eps, gy = (n(x, y + eps, z) - v) / eps, gz = (n(x, y, z + eps) - v) / eps;
      const r = gx * w.x + gy * w.y + gz * w.z;
      gx -= r * w.x; gy -= r * w.y; gz -= r * w.z;
      return Math.sqrt(gx * gx + gy * gy + gz * gz) * f;
    };
    // the typical slope of a noise: the local one alone bends the distance where it changes quickly,
    // a fixed one would swell the bands where the noise only grazes zero; their geometric mean does neither
    const typical = (n: (x: number, y: number, z: number) => number, f: number) => {
      const r = rng(s + 13);
      let sum = 0;
      for (let i = 0; i < 300; i++) {
        const w = randDir(r);
        sum += slopeOf(n, f, w, n(w.x * f, w.y * f, w.z * f));
      }
      return sum / 300;
    };
    const ga = typical(na, fa), gb = typical(nb, fb);
    /** 0..1 across the band around the zero line of noise n at frequency f, 1 on the line */
    const band = (n: (x: number, y: number, z: number) => number, f: number, w: Dir, g0: number): number => {
      const v = n(w.x * f, w.y * f, w.z * f);
      // so far from the line that no slope could bring it near: spares the three calls for the slope (same result)
      if (Math.abs(v) * R > 2.2 * P.chainWidth * Math.sqrt(SLOPE_MAX * f * g0)) return 0;
      const g = Math.sqrt(slopeOf(n, f, w, v) * g0);
      const dist = (Math.abs(v) / Math.max(g, 1e-6)) * R / P.chainWidth;
      return dist > 2.2 ? 0 : Math.exp(-dist * dist * 1.6);
    };
    const share = (P.chainShare - 0.5) * 0.8;
    const chainAt = (w: Dir, d: Dir): number => {
      const a = band(na, fa, w, ga), b = band(nb, fb, w, gb);
      return Math.max(
        a > 0 ? a * smooth(-0.45, 0.45, fbm(nk, d.x, d.y, d.z, 2, 1.2) + share) : 0,
        b > 0 ? b * smooth(-0.45, 0.45, fbm(nk, d.y + 9, d.z, d.x, 2, 1.2) + share - 0.15) : 0,
      );
    };
    // the old shield (plan 13.33): a smooth, low, cratered plateau where the crust is cold and thick enough
    // to survive while the young volcanoes resurface everything else. Place and size come from the seed.
    const shRng = rng(s + 31);
    const shDir = randDir(shRng);
    const shCos = Math.cos(0.24 + 0.1 * shRng());
    const shLevel = 0.5 * P.continent;
    const shCraters: { d: Dir; r: number }[] = [];
    for (let i = 0; i < 5; i++) shCraters.push({ d: randDir(shRng), r: 0.05 + 0.07 * shRng() });
    const shieldAt = (d: Dir): { w: number; crater: number } => {
      if (P.shield <= 0) return { w: 0, crater: 0 };
      const w = smooth(shCos - 0.06, shCos + 0.06, dot(d, shDir));
      if (w <= 0) return { w: 0, crater: 0 };
      let crater = 0;
      for (const c of shCraters) {
        const t = angDist(d, c.d, 1) / c.r;
        if (t > 1.4) continue;
        const depth = 0.1 * R * c.r;
        crater += t < 1 ? depth * (t * t - 1) + depth * 0.3 : depth * 0.3 * (1 - smooth(1, 1.4, t));
      }
      return { w, crater };
    };
    const terrain = (d: Dir) => {
      const c = fbm(n1, d.x, d.y, d.z, 5, 0.9, 0.35) + P.landBias;
      const land = smooth(0.0, 0.22, c);
      // bent course: a slow, strong bend and a quicker, small one
      const w = normalize(
        d.x + 0.07 * nw(d.x * 1.3, d.y * 1.3, d.z * 1.3) + 0.012 * nv(d.x * 7, d.y * 7, d.z * 7),
        d.y + 0.07 * nw(d.y * 1.3 + 5, d.z * 1.3, d.x * 1.3) + 0.012 * nv(d.y * 7 + 5, d.z * 7, d.x * 7),
        d.z + 0.07 * nw(d.z * 1.3 - 5, d.x * 1.3, d.y * 1.3) + 0.012 * nv(d.z * 7 - 5, d.x * 7, d.y * 7),
      );
      // the chains reach a little out to sea as islands
      const prof = chainAt(w, d) * smooth(-0.55, 0.25, c);
      let mtn = 0;
      // where there is no chain and no land, mountains and hills are zero: do not work them out (most of the globe)
      if (prof > 0) {
        const peaks = ridges(n2, w.x, w.y, w.z, 3, 5 * fine1, 0.3, 0.3);
        // crags: short ridges and gullies, low but many, so the mountains look rugged without steep walls
        const crags = ridges(n4, w.x + 3, w.y, w.z, 2, 14 * fine1, 0.4, 0.12) - 0.55;
        mtn = prof * P.chainBase + smooth(0.3, 0.9, prof) * peaks ** 1.5 * P.peaks + smooth(0.1, 0.6, prof) * crags * P.crags;
      }
      const hills = land === 0 ? 0 : fbm(n3, d.x, d.y, d.z, 3, 9 * fine1, 0.35) * P.hills * land;
      const base = (c < 0 ? c * deep : c) * P.continent + mtn + hills;
      const sh = shieldAt(d);
      const h = sh.w > 0 ? mix(base, shLevel + sh.crater, sh.w * P.shield) : base;
      return { h, c, mtn };
    };
    const forest = (d: Dir) => fbm(nf, d.x, d.y, d.z, 3, 4);
    /** 0..1: does a high mountain stand in sight of d, 7 to 11 km away on Newton (on so small a globe a peak of 1.7 km is
     *  below the horizon after ~15 km); 1 from 600 up, in the land's own units */
    const mountainNear = (d: Dir): number => {
      const e = normalize(-d.z, 0, d.x), q = { x: d.y * e.z - d.z * e.y, y: d.z * e.x - d.x * e.z, z: d.x * e.y - d.y * e.x };
      let top = 0;
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI) / 12, c = Math.cos(a), s1 = Math.sin(a), r = i % 2 ? 0.11 : 0.17;
        const x = normalize(d.x + r * (e.x * c + q.x * s1), d.y + r * (e.y * c + q.y * s1), d.z + r * (e.z * c + q.z * s1));
        top = Math.max(top, terrain(x).h);
      }
      return Math.min(1, top / 600);
    };
    return {
      raw: (d) => {
        const v = terrain(d);
        const h = v.h * unit;
        return { h, ok: v.c >= (b.padMin === undefined ? 0.2 : 0.02) && h >= (b.padMin ?? 20) + sea && v.mtn <= 60 };
      },
      // solid lowland on the day side, near the terminator for warm light
      padScore: (d, h, sun) => -Math.abs(dot(d, sun) - 0.5) * 3 - Math.abs(d.y - 0.25) - Math.abs(h - (b.padTarget ?? 60)) * (b.padTarget === undefined ? 0.005 : 0.05) + (terrain(d).c > 0.3 ? 0.4 : 0) + (b.relief && h < (b.padTarget ?? 60) + 4 ? 2 * mountainNear(d) : 0),
      forest,
      // natural colours by height and steepness: forest and meadows below, alpine meadows over the tree
      // line, rock on steep slopes and high up, snow on the peaks but not on walls too steep to hold it
      color: (d, hGross, slope, padDist) => {
        let col: RGB;
        const h = hGross / unit, hs = h - sea / unit;
        const deg = (Math.acos(clamp(1 - slope, -1, 1)) * 180) / Math.PI;
        // the sea floor needs neither
        const fine = hs < 0 ? 0 : fbm(n4, d.x * 3, d.y * 3, d.z * 3, 2, 6);
        const finer = hs < 0 ? 0 : fbm(n4, d.x * 9 + 7, d.y * 9, d.z * 9, 2, 7);
        if (hs < 0) col = lerp3(hex(0x2e6b6e), hex(0xd7c48e), smooth(-140, -4, hs));
        else if (hs < 2.5 + fine * 2) col = hex(0xe3cf96);
        else {
          const meadow = lerp3(hex(0x86c25a), hex(0xaab45e), smooth(0.15, 0.55, fbm(nf, d.x + 4, d.y, d.z, 3, 5) + fine * 0.35 + finer * 0.15));
          const woods = lerp3(hex(0x2c6a36), hex(0x41803d), smooth(-0.3, 0.3, fine + finer * 0.5));
          // forest edges sharp and frayed, with clearings; no forest above the tree line
          const f = smooth(-0.02, 0.05, forest(d) + fine * 0.25 + finer * 0.14) * (1 - smooth(95, 125, h + fine * 20));
          col = lerp3(meadow, woods, f);
          col = lerp3(col, hex(0x9aa66a), smooth(105, 140, h + fine * 15) * (1 - f));
        }
        if (hs >= 0) {
          const rock = Math.max(smooth(30, 40, deg), smooth(150, 185, h + fine * 15) * smooth(8, 20, deg));
          if (rock > 0) col = lerp3(col, lerp3(hex(0x6f685f), hex(0x948b7c), smooth(-0.3, 0.4, fbm(n3, d.x, d.y, d.z, 2, 22))), rock);
          const snowLine = P.snow + fine * 18;
          const snowAmt = smooth(snowLine, snowLine + 12, h) * (1 - smooth(42, 52, deg));
          col = lerp3(col, hex(0xf2f6fa), Math.max(snowAmt, smooth(0.9, 0.93, Math.abs(d.y) + fine * 0.02)));
        }
        // the old shield is darker: weathered, lichened rock without fresh volcanic surfaces (plan 13.33)
        const sh = shieldAt(d);
        if (sh.w > 0) col = lerp3(col, hex(0x4e5248), sh.w * 0.65);
        if (padDist < 60) col = lerp3(col, hex(0x9a9a86), 0.35 * (1 - padDist / 60));
        return col;
      },
    };
  },
};

// ---------- vulkanisch (Glutstein): dark basalt, volcanoes, lava lakes, smoky air ----------
const vulkan: Archetype = {
  id: 'vulkan', label: 'Vulkanplanet',
  params: [
    { key: 'plains', label: 'Höhe der Ebenen', def: 90, min: 0, max: 400, step: 5, gen: [50, 140], len: true },
    { key: 'rough', label: 'Schroffes Gelände', def: 70, min: 0, max: 400, step: 5, gen: [30, 80], len: true },
    { key: 'volcanoes', label: 'Zahl der Vulkane', def: 3, min: 0, max: 12, step: 1, gen: [1, 5], int: true },
    { key: 'cone', label: 'Höhe der Vulkane', def: 360, min: 0, max: 1500, step: 10, gen: [200, 500], len: true },
    { key: 'footprint', label: 'Breite der Vulkane', def: 900, min: 100, max: 3000, step: 10, gen: [500, 1100], len: true },
    { key: 'crater', label: 'Tiefe der Krater', def: 80, min: 0, max: 400, step: 5, gen: [40, 120], len: true },
  ],
  atmosphere: { color: 0xd9894a, sunset: 0xff5a2a, scale: 1.12, scaleHeight: 1096, top: 2200, drag: 0.008, p0: 1, wind: 6, ground: 500, zenith: 0x2a1a14, horizon: 0x7a5040, fog: 0x5a4034 },
  defaultAir: true, sea: 0, defaultSea: true, liquid: 'lava',
  props: { trees: false, rocks: [900, 0x3a3532, 2500], iceNeedles: false, beacon: 0xff8a3a },
  radius: [800, 1600], g: [5, 9], refRadius: 1100,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4);
    const vr = rng(s + 5);
    const volcanoes = Array.from({ length: Math.round(P.volcanoes) }, () => ({ d: randDir(vr), size: 0.8 + vr() * 0.4 }));
    const R = b.radius;
    const sea = b.seaLevel ?? 0;
    const terrain = (d: Dir) => {
      const plains = (fbm(n1, d.x, d.y, d.z, 4, 1.1, 0.4) + 0.18) * P.plains;
      const rough = ridges(n2, d.x, d.y, d.z, 4, 1.6) * P.rough * smooth(-0.1, 0.4, fbm(n3, d.x, d.y, d.z, 2, 0.7));
      let h = plains + rough, cone = 0, crater = 0;
      for (const v of volcanoes) {
        const t = angDist(d, v.d, R) / (P.footprint * v.size);
        if (t >= 1) continue;
        cone = Math.max(cone, P.cone * v.size * (1 - smooth(0, 1, t)));
        crater = Math.max(crater, 1 - smooth(0.1, 0.26, t));
      }
      h += cone - crater * P.crater;
      return { h, cone, crater };
    };
    return {
      raw: (d) => {
        const v = terrain(d);
        return { h: v.h, ok: v.h > 25 + sea && v.h < 90 + sea && v.cone < 20 };
      },
      padScore: (d, h, sun) => dot(d, sun) - Math.abs(h - 40 - sea) * 0.01,
      color: (d, h, slope, padDist) => {
        const v = terrain(d);
        let col = lerp3(hex(0x3e3936), hex(0x6a625a), smooth(-0.3, 0.5, fbm(n4, d.x, d.y, d.z, 2, 5)));
        col = lerp3(col, hex(0x7a3420), 1 - smooth(2, 14, h - sea)); // scorched near the lava
        col = lerp3(col, hex(0x857a70), smooth(0.2, 0.45, slope) * 0.6);
        col = lerp3(col, hex(0x2e2a28), smooth(0, 200, v.cone) * 0.6); // dark ash on the cones
        col = lerp3(col, hex(0xd4561c), v.crater); // glowing crater floor
        if (padDist < 30) col = lerp3(col, hex(0x5a5650), 0.4 * (1 - padDist / 30));
        return col;
      },
    };
  },
};

// ---------- Wüste (Dünenkamm): table mountains in layers, dunes, canyons, dusty thin air ----------
const wueste: Archetype = {
  id: 'wueste', label: 'Wüstenplanet',
  params: [
    { key: 'base', label: 'Grundhöhe', def: 150, min: 0, max: 600, step: 5, gen: [80, 200], len: true },
    { key: 'mesa', label: 'Höhe der Tafelberge', def: 110, min: 10, max: 500, step: 5, gen: [70, 160], len: true },
    { key: 'mesaTop', label: 'Zweite Stufe', def: 50, min: 0, max: 300, step: 5, gen: [20, 80], len: true },
    { key: 'canyon', label: 'Tiefe der Canyons', def: 55, min: 0, max: 300, step: 5, gen: [30, 90], len: true },
    { key: 'dunes', label: 'Höhe der Dünen', def: 9, min: 0, max: 40, step: 1, gen: [4, 14], len: true },
  ],
  atmosphere: { color: 0xe8b07a, sunset: 0xff8a5a, scale: 1.08, scaleHeight: 511, top: 2500, drag: 0.012, p0: 300, wind: 10, ground: 200, zenith: 0x6a4a3a, horizon: 0xe0b890, fog: 0xd8b090 },
  defaultAir: true, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [900, 0xb0703e, 3000], iceNeedles: false, beacon: 0x9fffe0 },
  radius: [1200, 2800], g: [4, 8], refRadius: 2000,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4);
    const axis = normalize(0.3, 1, 0.2);
    const terrain = (d: Dir) => {
      const base = fbm(n1, d.x, d.y, d.z, 4, 0.8, 0.4) * P.base;
      // table mountains: broad steps of a slow noise, risers kept under about 45°
      const m = fbm(n2, d.x, d.y, d.z, 3, 1.2, 0.3);
      const mesa = smooth(-0.05, 0.6, m) * P.mesa + smooth(0.6, 1.05, m) * P.mesaTop;
      // canyons along the zero lines of another noise
      const cn = Math.abs(fbm(n4, d.x, d.y, d.z, 2, 1.4, 0.35));
      const canyon = 1 - smooth(0, 0.36, cn);
      // dunes: long waves across a fixed wind direction, bent by noise, only in the low land
      const low = 1 - smooth(5, 60, mesa);
      const wave = 0.5 + 0.5 * Math.sin(dot(d, axis) * 90 + fbm(n3, d.x, d.y, d.z, 2, 2.5) * 6);
      const dunes = wave * wave * P.dunes * low * (1 - canyon);
      return { h: base + mesa + dunes - canyon * P.canyon, mesa, canyon };
    };
    return {
      raw: (d) => {
        const v = terrain(d);
        return { h: v.h, ok: v.mesa > P.mesa - 5 && v.mesa < P.mesa + 2 && v.canyon < 0.05 };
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
  },
};

// ---------- Eis (Frostkern): ice plains, blue crevasses, ridges, usually no air ----------
const eis: Archetype = {
  id: 'eis', label: 'Eisplanet',
  params: [
    { key: 'base', label: 'Grundhöhe', def: 120, min: 0, max: 600, step: 5, gen: [60, 180], len: true },
    { key: 'hills', label: 'Höhe der Eisrücken', def: 300, min: 0, max: 1200, step: 10, gen: [150, 400], len: true },
    { key: 'crevasse', label: 'Tiefe der Spalten', def: 10, min: 0, max: 80, step: 1, gen: [5, 25], len: true },
    // what falls out of a thick hazy air (as on Titan): orange-brown dust over the ice, dark dunes in the low
    // ground; from 0.5 on no ice needles grow
    { key: 'tholin', label: 'Tholin-Schicht (Staub aus dem Dunst)', def: 0, min: 0, max: 1, step: 0.05, gen: [0, 0] },
  ],
  atmosphere: { color: 0xbfe0ff, sunset: 0xffc8a0, scale: 1.06, scaleHeight: 300, top: 1200, drag: 0.02, p0: 10000, zenith: 0x2a4a7a, horizon: 0xc8dcf0, fog: 0xd0e0f0 },
  defaultAir: false, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [500, 0x6a7280, 3000], iceNeedles: true, beacon: 0x9fd8ff },
  radius: [900, 2400], g: [2.5, 6], refRadius: 1700,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4);
    const terrain = (d: Dir) => {
      const base = fbm(n1, d.x, d.y, d.z, 5, 1.0, 0.4) * P.base;
      const range = smooth(0, 0.6, fbm(n3, d.x, d.y, d.z, 2, 0.5) + 0.1);
      const hills = ridges(n2, d.x, d.y, d.z, 4, 0.9) * P.hills * range;
      const cr = Math.abs(fbm(n4, d.x, d.y, d.z, 2, 3, 0.3));
      const crevasse = 1 - smooth(0, 0.25, cr);
      return { h: base + hills - crevasse * P.crevasse, crevasse, hills };
    };
    return {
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
        if (P.tholin > 0) {
          // the dust: pale orange on the heights, dark brown dunes and gullies in the low ground
          const dune = 0.5 + 0.5 * Math.sin(40 * (d.x * 0.8 + d.z * 0.6) + 6 * fbm(n2, d.x, d.y, d.z, 2, 6));
          let dust = lerp3(hex(0xb08050), hex(0x6a4428), smooth(40, -40, h) * 0.7 + dune * 0.25);
          dust = lerp3(dust, hex(0x3e2a1c), smooth(0.3, 0.55, slope) * 0.6);
          col = lerp3(col, dust, P.tholin);
          if (padDist < 30) col = lerp3(col, hex(0x8a7a6a), 0.4 * (1 - padDist / 30));
        } else if (padDist < 30) col = lerp3(col, hex(0xa8b4c0), 0.4 * (1 - padDist / 30));
        return col;
      },
    };
  },
};

// ---------- Hochland (Ringfels): wide plateaus on a few levels, broken off at steep escarpments, rifts, no air ----------
const hochland: Archetype = {
  id: 'hochland', label: 'Hochlandplanet',
  params: [
    { key: 'base', label: 'Grundhöhe', def: 60, min: 0, max: 400, step: 5, gen: [30, 100], len: true },
    { key: 'step', label: 'Höhe einer Stufe', def: 90, min: 10, max: 400, step: 5, gen: [70, 150], len: true },
    { key: 'levels', label: 'Zahl der Stufen', def: 3, min: 1, max: 5, step: 1, gen: [2, 4], int: true },
    { key: 'edge', label: 'Breite der Abbrüche (Noise-Einheiten)', def: 0.12, min: 0.03, max: 0.3, step: 0.01, gen: [0.1, 0.16] },
    { key: 'rift', label: 'Tiefe der Gräben', def: 50, min: 0, max: 300, step: 5, gen: [30, 110], len: true },
    { key: 'rough', label: 'Unebenheit', def: 8, min: 0, max: 40, step: 1, gen: [4, 14], len: true },
  ],
  atmosphere: { color: 0xc0c4d8, sunset: 0xe0b0a0, scale: 1.06, scaleHeight: 300, top: 900, drag: 0.02, p0: 10000, zenith: 0x22283a, horizon: 0x9aa0b8, fog: 0xa0a6bc },
  defaultAir: false, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [1100, 0x5c5852, 3000], iceNeedles: false, beacon: 0xd8b8ff },
  radius: [1500, 3200], g: [4, 9], refRadius: 2400,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4);
    const levels = Math.max(1, Math.round(P.levels));
    // the noise values where one level breaks off to the next, spread over the noise's usual range
    const edges = Array.from({ length: levels }, (_, i) => -0.45 + (0.9 * (i + 0.5)) / levels);
    const terrain = (d: Dir) => {
      const base = fbm(n1, d.x, d.y, d.z, 4, 0.9, 0.4) * P.base;
      const m = fbm(n2, d.x, d.y, d.z, 3, 1.1, 0.35);
      let plat = 0, near = Infinity;
      for (const e of edges) {
        plat += smooth(e - P.edge, e + P.edge, m);
        near = Math.min(near, Math.abs(m - e) / P.edge);
      }
      // long straight-ish rifts along the zero lines of another noise, cutting the plateaus
      const rn = Math.abs(fbm(n4, d.x, d.y, d.z, 2, 0.8, 0.3));
      const rift = 1 - smooth(0.02, 0.09, rn);
      const rough = fbm(n3, d.x, d.y, d.z, 4, 9, 0.5) * P.rough;
      return { h: base + plat * P.step - rift * P.rift + rough, plat, near, rift };
    };
    return {
      raw: (d) => {
        const v = terrain(d);
        // on a plateau, well away from its edge and from the rifts
        return { h: v.h, ok: v.near > 1.1 && v.rift < 0.02 };
      },
      padScore: (d, _h, sun) => dot(d, sun) - Math.abs(d.y) * 0.4 + terrain(d).plat * 0.15,
      color: (d, h, slope, padDist) => {
        const v = terrain(d);
        // pale dust on the plateaus, darker the lower the level
        const level = clamp(v.plat / levels, 0, 1);
        let col = lerp3(hex(0x6e6862), hex(0xbab3a6), level);
        col = lerp3(col, lerp3(col, hex(0x8e877c), 0.5), smooth(-0.3, 0.4, fbm(n3, d.x, d.y, d.z, 2, 7)));
        // the escarpments show their layers: dark slate with lighter bands
        const band = 0.5 + 0.5 * Math.sin(h * 0.12 + fbm(n1, d.x, d.y, d.z, 2, 5) * 2);
        col = lerp3(col, lerp3(hex(0x3e3a44), hex(0x6a6470), band), smooth(0.1, 0.3, slope));
        col = lerp3(col, hex(0x2e2c30), v.rift * 0.6);
        if (padDist < 30) col = lerp3(col, hex(0x9a948a), 0.4 * (1 - padDist / 30));
        return col;
      },
    };
  },
};

// ---------- Kraterkörper: grey rock, craters of every size, no air; for small moons and asteroids ----------
const krater: Archetype = {
  id: 'krater', label: 'Kraterkörper',
  params: [
    { key: 'rough', label: 'Unebenheit', def: 25, min: 0, max: 200, step: 1, gen: [8, 40], len: true },
    { key: 'craters', label: 'Zahl der Krater', def: 40, min: 0, max: 120, step: 1, gen: [15, 70], int: true },
    { key: 'craterSize', label: 'Größter Krater (Anteil am Radius)', def: 0.35, min: 0.02, max: 0.8, step: 0.01, gen: [0.15, 0.5] },
    { key: 'craterDepth', label: 'Kratertiefe (Anteil am Kraterradius)', def: 0.22, min: 0, max: 0.5, step: 0.01, gen: [0.12, 0.3] },
  ],
  atmosphere: { color: 0xc8c8d0, sunset: 0xffb890, scale: 1.05, scaleHeight: 200, top: 600, drag: 0.02, p0: 10000, zenith: 0x30343c, horizon: 0xa0a4ac, fog: 0xa8acb4 },
  defaultAir: false, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [600, 0x77726c, 3000], iceNeedles: false, beacon: 0xffe08a },
  radius: [150, 900], g: [0.3, 3], refRadius: 500,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2);
    const cr = rng(s + 5);
    const R = b.radius;
    // many small craters, few big ones; depth and rim grow with the crater
    const craters = Array.from({ length: Math.round(P.craters) }, () => {
      const u = cr();
      const r = R * P.craterSize * (0.12 + 0.88 * u * u * u);
      return { d: randDir(cr), r, cos: Math.cos(Math.min(Math.PI, (1.4 * r) / R)) };
    });
    const terrain = (d: Dir) => {
      let h = fbm(n1, d.x, d.y, d.z, 4, 1.5, 0.45) * P.rough, inside = 0;
      for (const c of craters) {
        if (dot(d, c.d) < c.cos) continue;
        const t = angDist(d, c.d, R) / c.r;
        const depth = P.craterDepth * c.r, rim = depth * 0.3;
        h += t < 1 ? depth * (t * t - 1) + rim : rim * (1 - smooth(1, 1.4, t));
        inside = Math.max(inside, 1 - smooth(0.8, 1.3, t));
      }
      return { h, inside };
    };
    return {
      raw: (d) => {
        const v = terrain(d);
        return { h: v.h, ok: v.inside < 0.05 };
      },
      padScore: (d, _h, sun) => dot(d, sun) - Math.abs(d.y - 0.2),
      color: (d, _h, slope, padDist) => {
        const v = terrain(d);
        let col = lerp3(hex(0x8f8b86), hex(0x6e6a66), smooth(-0.3, 0.4, fbm(n2, d.x, d.y, d.z, 2, 7)));
        col = lerp3(col, hex(0x5c5955), v.inside * 0.5); // darker crater floors
        col = lerp3(col, hex(0x4a4744), smooth(0.25, 0.5, slope) * 0.7);
        if (padDist < 30) col = lerp3(col, hex(0xa09a90), 0.4 * (1 - padDist / 30));
        return col;
      },
    };
  },
};

// ---------- Komet (Wanderer): a dark, lumpy nucleus with a waist, pits with bright ice ----------
const komet: Archetype = {
  id: 'komet', label: 'Komet',
  params: [
    { key: 'lumps', label: 'Unförmigkeit (Anteil am Radius)', def: 0.16, min: 0, max: 0.35, step: 0.01, gen: [0.08, 0.25] },
    { key: 'waist', label: 'Taille (Anteil am Radius)', def: 0.22, min: 0, max: 0.45, step: 0.01, gen: [0, 0.35] },
    { key: 'pits', label: 'Zahl der Senken', def: 30, min: 0, max: 80, step: 1, gen: [10, 50], int: true },
    { key: 'pitSize', label: 'Größte Senke (Anteil am Radius)', def: 0.22, min: 0.02, max: 0.5, step: 0.01, gen: [0.1, 0.3] },
    { key: 'rough', label: 'Unebenheit', def: 8, min: 0, max: 60, step: 1, gen: [3, 15], len: true },
  ],
  atmosphere: { color: 0xc8d4e0, sunset: 0xc8d4e0, scale: 1.05, scaleHeight: 100, top: 300, drag: 0.01, p0: 5000, zenith: 0x20242c, horizon: 0x8890a0, fog: 0x9098a8 },
  defaultAir: false, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [250, 0x4a4642, 400], iceNeedles: false, beacon: 0x9fe8ff },
  radius: [100, 1500], g: [0.05, 0.5], refRadius: 300,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3);
    const pr = rng(s + 5);
    const R = b.radius;
    // sublimation pits: round, steep, flat-floored, with ice at the bottom
    const pits = Array.from({ length: Math.round(P.pits) }, () => {
      const u = pr();
      const r = R * P.pitSize * (0.15 + 0.85 * u * u);
      return { d: randDir(pr), r, cos: Math.cos(Math.min(Math.PI, (1.3 * r) / R)) };
    });
    const shape = (d: Dir) => {
      // a lumpy body pinched in the middle, two lobes like a peanut
      let h = fbm(n1, d.x, d.y, d.z, 2, 0.9, 0.5) * P.lumps * R;
      h -= P.waist * R * Math.exp(-((d.x / 0.38) ** 2));
      h += fbm(n2, d.x, d.y, d.z, 4, 5, 0.5) * P.rough;
      let ice = 0;
      for (const c of pits) {
        if (dot(d, c.d) < c.cos) continue;
        const t = angDist(d, c.d, R) / c.r;
        const depth = 0.35 * c.r;
        h -= depth * (1 - smooth(0.55, 1, t));
        ice = Math.max(ice, 1 - smooth(0.3, 0.7, t));
      }
      return { h, ice };
    };
    return {
      raw: (d) => {
        const v = shape(d);
        return { h: v.h, ok: v.ice < 0.05 };
      },
      // where it stays light and level enough: high on a lobe, facing the sun
      padScore: (d, h, sun) => dot(d, sun) + h / R,
      color: (d, _h, slope, padDist) => {
        const v = shape(d);
        let col = lerp3(hex(0x3c3935), hex(0x2c2a28), smooth(-0.3, 0.4, fbm(n3, d.x, d.y, d.z, 2, 9)));
        col = lerp3(col, hex(0x5a5650), smooth(0.35, 0.7, slope) * 0.6); // bare cliffs a little lighter
        col = lerp3(col, hex(0xb8c8d8), v.ice * 0.85); // ice in the pits
        if (padDist < 20) col = lerp3(col, hex(0x6a6660), 0.4 * (1 - padDist / 20));
        return col;
      },
    };
  },
};

// ---------- Brocken (asteroids of the belt): lumpy, stretched, cratered; stony, dark carbon or metal ----------
/** the three kinds of asteroid: base colours dark and light, and how much the surface shines like metal */
const ROCK_KINDS: [number, number][] = [[0x6e655a, 0x8d8273], [0x34312e, 0x4a4541], [0x6c6a68, 0x9a9590]];
const brocken: Archetype = {
  id: 'brocken', label: 'Asteroid',
  params: [
    { key: 'stretch', label: 'Länglichkeit (Anteil am Radius)', def: 0.3, min: 0, max: 0.6, step: 0.01, gen: [0.1, 0.45] },
    { key: 'lumps', label: 'Unförmigkeit (Anteil am Radius)', def: 0.18, min: 0, max: 0.35, step: 0.01, gen: [0.08, 0.28] },
    { key: 'craters', label: 'Zahl der Krater', def: 25, min: 0, max: 80, step: 1, gen: [8, 40], int: true },
    { key: 'craterSize', label: 'Größter Krater (Anteil am Radius)', def: 0.35, min: 0.05, max: 0.6, step: 0.01, gen: [0.2, 0.45] },
    { key: 'rough', label: 'Unebenheit', def: 6, min: 0, max: 40, step: 1, gen: [2, 12], len: true },
    { key: 'kind', label: 'Art (0 Stein, 1 Kohle, 2 Metall)', def: 0, min: 0, max: 2, step: 1, gen: [0, 2], int: true },
    // 0.6.64: frozen air on the surface (plan 13.34) - the shepherd moons of a cold ring are white
    { key: 'frost', label: 'Reif (Anteil)', def: 0, min: 0, max: 1, step: 0.05, gen: [0, 0] },
  ],
  atmosphere: { color: 0xc8c8d0, sunset: 0xc8c8d0, scale: 1.05, scaleHeight: 50, top: 100, drag: 0.01, p0: 5000, zenith: 0x20242c, horizon: 0x8890a0, fog: 0x9098a8 },
  defaultAir: false, sea: 0, defaultSea: false, liquid: 'water',
  props: { trees: false, rocks: [120, 0x5e5850, 150], iceNeedles: false, beacon: 0xffb070 },
  radius: [40, 600], g: [0.01, 0.5], refRadius: 300,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3);
    const cr = rng(s + 5);
    const R = b.radius;
    // the long axis points somewhere at random
    const axis = randDir(cr);
    const craters = Array.from({ length: Math.round(P.craters) }, () => {
      const u = cr();
      const r = R * P.craterSize * (0.1 + 0.9 * u * u * u);
      return { d: randDir(cr), r, cos: Math.cos(Math.min(Math.PI, (1.4 * r) / R)) };
    });
    const [dark, light] = ROCK_KINDS[clamp(Math.round(P.kind), 0, 2)].map(hex);
    const shape = (d: Dir) => {
      const along = dot(d, axis);
      // an ellipsoid stretched along the axis and squeezed across, then lumps and craters
      let h = R * P.stretch * (along * along - 0.4);
      h += fbm(n1, d.x, d.y, d.z, 3, 1.1, 0.5) * P.lumps * R;
      h += fbm(n2, d.x, d.y, d.z, 4, 6, 0.5) * P.rough;
      let inside = 0;
      for (const c of craters) {
        if (dot(d, c.d) < c.cos) continue;
        const t = angDist(d, c.d, R) / c.r;
        const depth = 0.22 * c.r, rim = depth * 0.25;
        h += t < 1 ? depth * (t * t - 1) + rim : rim * (1 - smooth(1, 1.4, t));
        inside = Math.max(inside, 1 - smooth(0.7, 1.2, t));
      }
      return { h, inside };
    };
    return {
      raw: (d) => {
        const v = shape(d);
        return { h: v.h, ok: v.inside < 0.05 };
      },
      padScore: (d, h, sun) => dot(d, sun) - Math.abs(h) / R,
      color: (d, _h, slope, padDist) => {
        const v = shape(d);
        let col = lerp3(dark, light, smooth(-0.35, 0.45, fbm(n3, d.x, d.y, d.z, 3, 8)));
        col = lerp3(col, dark, v.inside * 0.35);
        col = lerp3(col, light, smooth(0.35, 0.7, slope) * 0.4); // fresh rock on steep walls
        if (padDist < 15) col = lerp3(col, light, 0.3 * (1 - padDist / 15));
        // frozen air covers the rock (plan 13.34): white, with a little variation where it is thin
        if (P.frost > 0) col = lerp3(col, hex(0xeef4fa), P.frost * (0.75 + 0.25 * smooth(-0.4, 0.5, fbm(n1, d.x, d.y, d.z, 3, 11))));
        return col;
      },
    };
  },
};

// ---------- Ozeanwelt (Salzlauf, 0.6.63): a global sea over a rock core, no land at all ----------
/**
 * The design from plan 13.23/13.31/13.34: half rock, half water — a core 6.35 km across under a 5.5 km
 * deep ocean, with a thick 3 bar air above it. There is NO land: anything that broke the surface would
 * have to be a mountain kilometres high. So the sea IS the surface, and the game already treats it that
 * way (surfaceRadius, water()), so the ship sets down on the water and the "pad" is a spot of open sea.
 */
const ozean: Archetype = {
  id: 'ozean', label: 'Ozeanwelt',
  params: [
    { key: 'depth', label: 'Tiefe des Meeres', def: 900, min: 200, max: 2500, step: 50, gen: [400, 1400], len: true },
    { key: 'floor', label: 'Hügel am Grund', def: 150, min: 0, max: 800, step: 10, gen: [60, 300], len: true },
  ],
  atmosphere: { color: 0x9fd8e8, sunset: 0xffd0a0, scale: 1.7, scaleHeight: 793, top: 4860, deck: 1433, drag: 0.5, p0: 300000, wind: 10, ground: 275, molecule: 210, cpR: 4, radon: 0, zenith: 0x16405a, horizon: 0x9fd0e0, fog: 0xb0d8e4 },
  defaultAir: true, sea: 0, defaultSea: true, liquid: 'water',
  props: { trees: false, rocks: [0, 0x2a3a44, 1], iceNeedles: false, beacon: 0xffd070 },
  radius: [1000, 3200], g: [3, 8], refRadius: 2600,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3);
    // the sea floor: a broad bowl with gentle swells, always well below the water line
    const shape = (d: Dir): number => {
      const swell = fbm(n1, d.x, d.y, d.z, 3, 1.3, 0.5);
      const trough = n3(d.x * 0.7, d.y * 0.7, d.z * 0.7);
      return -(P.depth + P.floor * 0.5) + swell * P.floor * 0.5 + trough * P.floor * 0.25;
    };
    return {
      // the whole world is sea: every direction is a place to set down
      raw: (d) => ({ h: shape(d), ok: true }),
      // calm, sunny open water
      padScore: (d, _h, sun) => dot(d, sun) - 0.2 * Math.abs(fbm(n2, d.x, d.y, d.z, 2, 3)),
      color: (d) => lerp3(hex(0x14202a), hex(0x2b3f4a), smooth(-0.3, 0.3, fbm(n2, d.x + 7, d.y, d.z, 3, 6))),
    };
  },
};

export const ARCHETYPES: Record<ArchetypeId, Archetype> = { erde, vulkan, wueste, eis, hochland, krater, komet, brocken, ozean };

/** the body's parameters with the archetype's defaults filled in */
export function paramsOf(b: BodyData): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of ARCHETYPES[b.type].params) out[p.key] = b.params[p.key] ?? p.def;
  return out;
}
