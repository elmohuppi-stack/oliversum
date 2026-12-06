// The "Standard" system as data. Stage 2 only needs the home planet and the position of the sun.
// Sizes are in metres. The world was scaled up 10× after the first playtests; ship, trees and
// buildings keep their real sizes, surface gravity stays the same.
import { angDist, dot, fbm, mix, normalize, randDir, ridges, rng, simplex3, smooth, type Dir } from '../world/noise';
import type { PlanetDef, RGB } from '../world/types';

const hex = (h: number): RGB => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const lerp3 = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** orbital phase of Grünhafen; fixes where the sun stands while the planet does not move yet */
const HOME_PHASE = 0.55;
/** unit direction from Grünhafen towards the sun */
export const SUN_DIR: Dir = normalize(-Math.cos(HOME_PHASE), 0, -Math.sin(HOME_PHASE));
export const SUN_DISTANCE = 42000;
export const SUN_RADIUS = 5000;

export function gruenhafen(): PlanetDef {
  const radius = 2600;
  const g = 9;
  const n1 = simplex3(11), n2 = simplex3(12), n3 = simplex3(13), n4 = simplex3(14), nf = simplex3(15), nm = simplex3(17);

  // Heights in metres. Slopes stay realistic: steepest about 40°, 99 % of the land under 33°.
  // Slope grows with height × noise frequency, so tall mountains need to be broad, and the mask that
  // says where mountains are must change slowly; tying it to the coastline made 70° walls.
  const raw = (d: Dir) => {
    const c = fbm(n1, d.x, d.y, d.z, 5, 0.9, 0.35) + 0.12;
    const land = smooth(0.0, 0.22, c);
    const range = smooth(0, 0.8, fbm(nm, d.x, d.y, d.z, 3, 0.4, 0.4) + 0.1);
    const mtn = ridges(n2, d.x, d.y, d.z, 5, 0.5) * 700 * range;
    const hills = fbm(n3, d.x, d.y, d.z, 3, 9, 0.35) * 6 * land;
    return { h: c * 120 + mtn + hills, c, mtn };
  };

  // landing pad: solid lowland on the day side, near the terminator for warm light
  let pad: Dir = { x: 0, y: 1, z: 0 };
  let bestScore = -1e9;
  const rr = rng(77);
  for (let i = 0; i < 6000; i++) {
    const d = randDir(rr);
    const v = raw(d);
    const sunCos = dot(d, SUN_DIR);
    if (v.c < 0.2 || v.h < 20 || v.mtn > 60) continue;
    const score = -Math.abs(sunCos - 0.5) * 3 - Math.abs(d.y - 0.25) - Math.abs(v.h - 60) * 0.005 + (v.c > 0.3 ? 0.4 : 0);
    if (score > bestScore) {
      bestScore = score;
      pad = d;
    }
  }
  const padHeight = raw(pad).h;

  const forest = (d: Dir) => fbm(nf, d.x, d.y, d.z, 3, 4);
  // flat around the base, blending into the land over a few hundred metres
  const height = (d: Dir) => mix(padHeight, raw(d).h, smooth(70, 600, angDist(d, pad, radius)));

  const color = (d: Dir, h: number, slope: number): RGB => {
    let col: RGB;
    if (h < 0) col = lerp3(hex(0x2e6b6e), hex(0xd7c48e), smooth(-140, -10, h));
    else if (h < 12) col = hex(0xe8d39a);
    else {
      const f = smooth(-0.05, 0.25, forest(d));
      col = lerp3(hex(0x7fc95a), hex(0x3d8a42), f);
      col = lerp3(col, hex(0x9fae5a), smooth(220, 380, h) * 0.6);
    }
    const rock = Math.max(smooth(0.25, 0.5, slope), smooth(380, 520, h) * 0.8);
    col = lerp3(col, hex(0x8a8274), rock);
    const nn = fbm(n4, d.x, d.y, d.z, 2, 6) * 50;
    col = lerp3(col, hex(0xf4f7fb), Math.max(smooth(540, 620, h + nn), smooth(0.9, 0.95, Math.abs(d.y))));
    const dist = angDist(d, pad, radius);
    if (dist < 60) col = lerp3(col, hex(0x9a9a86), 0.35 * (1 - dist / 60));
    return col;
  };

  return {
    id: 'home',
    name: 'Grünhafen',
    kind: 'Heimatplanet',
    radius,
    g,
    gm: g * radius * radius,
    seaLevel: 0,
    atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.13, scaleHeight: 450, top: 2600, drag: 0.06 },
    pad,
    padHeight,
    padRadius: 15,
    padTop: 0.9,
    height,
    color,
    forest,
  };
}
