// Archetypes of planets: the surface (heights, colours, landing spot) as a function of a body's data.
// The first four started as the hand-written Grünhafen, Glutstein, Dünenkamm and Frostkern; their numbers
// became parameters whose defaults give exactly those planets again. Heights are in Groß metres.
import { angDist, clamp, dot, fbm, normalize, randDir, ridges, rng, simplex3, smooth, type Dir } from '../world/noise';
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
  liquid: 'water' | 'lava';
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
const erde: Archetype = {
  id: 'erde', label: 'Erdähnlich',
  params: [
    { key: 'landBias', label: 'Landanteil', def: 0.12, min: -0.5, max: 0.6, step: 0.01, gen: [-0.05, 0.3] },
    { key: 'continent', label: 'Höhe der Kontinente', def: 120, min: 0, max: 600, step: 5, gen: [70, 140], len: true },
    { key: 'chainBase', label: 'Sockel der Gebirge', def: 130, min: 0, max: 600, step: 5, gen: [70, 140], len: true },
    { key: 'peaks', label: 'Höhe der Gipfel', def: 140, min: 0, max: 800, step: 5, gen: [60, 140], len: true },
    { key: 'hills', label: 'Hügel', def: 6, min: 0, max: 60, step: 1, gen: [2, 14], len: true },
    { key: 'snow', label: 'Schneegrenze', def: 345, min: 0, max: 1500, step: 5, gen: [250, 450], len: true },
  ],
  atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.13, scaleHeight: 450, top: 2600, drag: 0.06, zenith: 0x1d3f7a, horizon: 0x9cc6f0, fog: 0xa9c8e8 },
  defaultAir: true, sea: 0, defaultSea: true, liquid: 'water',
  props: { trees: true, rocks: [1400, 0x8a8274, 3000], iceNeedles: false, beacon: 0x9fffb0 },
  radius: [1200, 3200], g: [6, 11], refRadius: 2600,
  surface(b, P) {
    const s = b.seed;
    const n1 = simplex3(s + 1), n2 = simplex3(s + 2), n3 = simplex3(s + 3), n4 = simplex3(s + 4), nf = simplex3(s + 5), nm = simplex3(s + 7);
    const nw = simplex3(s + 9), nk = simplex3(s + 10);
    const sea = b.seaLevel ?? 0;
    // Mountain chains: many smaller peaks in a row on a raised base, running into each other. The chains
    // follow the zero lines of a slow noise, bent a little by a second one; a third noise lets pieces of
    // the chains fade out, so they break off instead of closing into rings, and they stay mostly on land.
    // On a planet of 2.6 km radius a slope grows with peak height × how close the peaks stand, so many
    // peaks have to be low (up to about 350 m). 99 % of the land stays under about 53°, half the mountain
    // slopes under 30°. Raising the chain mask to another power or warping harder made 70–80° walls.
    const terrain = (d: Dir) => {
      const c = fbm(n1, d.x, d.y, d.z, 5, 0.9, 0.35) + P.landBias;
      const land = smooth(0.0, 0.22, c);
      const wx = d.x + 0.08 * fbm(nw, d.x, d.y, d.z, 1, 1);
      const wy = d.y + 0.08 * fbm(nw, d.y + 5, d.z, d.x, 1, 1);
      const wz = d.z + 0.08 * fbm(nw, d.z - 5, d.x, d.y, 1, 1);
      const line = Math.abs(fbm(nm, wx, wy, wz, 2, 0.6, 0.35));
      const chain = (1 - smooth(0, 0.3, line)) * smooth(-0.12, 0.18, fbm(nk, d.x, d.y, d.z, 2, 0.8)) * smooth(-0.15, 0.12, c);
      const peaks = Math.pow(ridges(n2, wx, wy, wz, 4, 5.5, 0.33, 0.25), 1.15);
      const mtn = chain * (P.chainBase + peaks * P.peaks);
      const hills = fbm(n3, d.x, d.y, d.z, 3, 9, 0.35) * P.hills * land;
      return { h: c * P.continent + mtn + hills, c, mtn };
    };
    const forest = (d: Dir) => fbm(nf, d.x, d.y, d.z, 3, 4);
    return {
      raw: (d) => {
        const v = terrain(d);
        return { h: v.h, ok: v.c >= 0.2 && v.h >= 20 + sea && v.mtn <= 60 };
      },
      // solid lowland on the day side, near the terminator for warm light
      padScore: (d, h, sun) => -Math.abs(dot(d, sun) - 0.5) * 3 - Math.abs(d.y - 0.25) - Math.abs(h - 60) * 0.005 + (terrain(d).c > 0.3 ? 0.4 : 0),
      forest,
      color: (d, h, slope, padDist) => {
        let col: RGB;
        const hs = h - sea;
        if (hs < 0) col = lerp3(hex(0x2e6b6e), hex(0xd7c48e), smooth(-140, -10, hs));
        else if (hs < 12) col = hex(0xe8d39a);
        else {
          col = lerp3(hex(0x7fc95a), hex(0x3d8a42), smooth(-0.05, 0.25, forest(d)));
          col = lerp3(col, hex(0x9fae5a), smooth(150, 260, h) * 0.6);
        }
        col = lerp3(col, hex(0x8a8274), Math.max(smooth(0.11, 0.22, slope) * smooth(120, 220, h), smooth(0.2, 0.35, slope), smooth(200, 300, h) * 0.8));
        const nn = fbm(n4, d.x, d.y, d.z, 2, 6) * 50;
        col = lerp3(col, hex(0xf4f7fb), Math.max(smooth(P.snow, P.snow + 55, h + nn * 0.6), smooth(0.9, 0.95, Math.abs(d.y))));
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
  atmosphere: { color: 0xd9894a, sunset: 0xff5a2a, scale: 1.12, scaleHeight: 300, top: 1400, drag: 0.08, zenith: 0x2a1a14, horizon: 0x7a5040, fog: 0x5a4034 },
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
  atmosphere: { color: 0xe8b07a, sunset: 0xff8a5a, scale: 1.08, scaleHeight: 350, top: 1600, drag: 0.03, zenith: 0x6a4a3a, horizon: 0xe0b890, fog: 0xd8b090 },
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
  ],
  atmosphere: { color: 0xbfe0ff, sunset: 0xffc8a0, scale: 1.06, scaleHeight: 300, top: 1200, drag: 0.02, zenith: 0x2a4a7a, horizon: 0xc8dcf0, fog: 0xd0e0f0 },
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
        if (padDist < 30) col = lerp3(col, hex(0xa8b4c0), 0.4 * (1 - padDist / 30));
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
  atmosphere: { color: 0xc8c8d0, sunset: 0xffb890, scale: 1.05, scaleHeight: 200, top: 600, drag: 0.02, zenith: 0x30343c, horizon: 0xa0a4ac, fog: 0xa8acb4 },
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
  atmosphere: { color: 0xc8d4e0, sunset: 0xc8d4e0, scale: 1.05, scaleHeight: 100, top: 300, drag: 0.01, zenith: 0x20242c, horizon: 0x8890a0, fog: 0x9098a8 },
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

export const ARCHETYPES: Record<ArchetypeId, Archetype> = { erde, vulkan, wueste, eis, krater, komet };

/** the body's parameters with the archetype's defaults filled in */
export function paramsOf(b: BodyData): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of ARCHETYPES[b.type].params) out[p.key] = b.params[p.key] ?? p.def;
  return out;
}
