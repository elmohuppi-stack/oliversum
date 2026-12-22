// The cloud deck (8.12.2026, plan 13.12, Frage 37): where the heavy gas condenses at about 200 K, a deck of
// droplets forms - on Grünhafen between 1.1 and 1.6 km (data: deck 500 at Groß = 1 221 m at Kopernikus).
// Two shells now (8.12.2026, second pass after the player's notes): a thick main deck that casts shadows on the
// ground, and a thin high veil above it, both with zonal bands on the same latitudes as the wind.
// The density function is pure, so it can be tested; only the canvas needs a browser.
import { CanvasTexture, Color, DoubleSide, Group, Mesh, MeshLambertMaterial, RepeatWrapping, SphereGeometry } from 'three';
import { fbm, simplex3 } from './noise';
import { BANDS } from '../physics/wind';
import type { PlanetDef } from './types';

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** 'deck': the thick main layer of heavy gas; 'veil': a thin, patchier layer higher up; 'water': the low water
 * clouds at ~305 m (9.12.2026, plan 13.12 point 9) - finer, whiter, and with weaker belts than the heavy deck */
export type CloudMode = 'deck' | 'veil' | 'water';

/**
 * Density 0..1 of a cloud layer on an equirectangular grid (row 0 at +90°, row h−1 at −90°): bands along the
 * latitudes where the jets are, broken up by turbulence, with gaps. The deck covers a bit more than half the
 * sky, the veil much less.
 */
export function cloudField(seed: number, w: number, h: number, mode: CloudMode = 'deck', out = new Float32Array(w * h)): Float32Array {
  const n = simplex3(seed);
  const freq = mode === 'water' ? 11 : mode === 'deck' ? 6.5 : 9.5;
  const belt = mode === 'water' ? 0.24 : 0.36;
  const lo = mode === 'water' ? 0.54 : mode === 'deck' ? 0.46 : 0.58;
  const hi = mode === 'water' ? 0.8 : mode === 'deck' ? 0.74 : 0.92;
  let k = 0;
  for (let j = 0; j < h; j++) {
    const lat = (0.5 - (j + 0.5) / h) * Math.PI;
    const cy = Math.cos(lat), sy = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * 2 * Math.PI - Math.PI;
      const x = cy * Math.cos(lon), z = cy * Math.sin(lon);
      // alternating cloudy and clear belts, exactly on the latitudes where the jets blow (the same BANDS)
      const band = Math.cos(BANDS * 2 * lat + 0.3 * n(x * 2.1, sy * 2.1, z * 2.1));
      const turb = fbm(n, x * freq + 5, sy * freq, z * freq, 5, 2.2, 0.55);
      // the belts count more than the noise, so several rows of clouds are visible next to clear ones
      const d = 0.5 + belt * band + 0.2 * turb;
      out[k++] = smoothstep(lo, hi, d);
    }
  }
  return out;
}

const seedOf = (p: PlanetDef, mode: CloudMode) => {
  let h = mode === 'deck' ? 11 : mode === 'water' ? 53 : 37;
  for (let i = 0; i < p.id.length; i++) h = (h * 31 + p.id.charCodeAt(i)) | 0;
  return (h ^ Math.round(p.radius * 10) ^ Math.round((p.atmosphere?.deck ?? 0) * 10)) | 0;
};

/** one shell at a height, with a generated texture; it casts a shadow and drifts with the wind */
function shell(p: PlanetDef, radius: number, mode: CloudMode, drift: number, w = 512, h = 256, shadow = true) {
  const field = cloudField(seedOf(p, mode), w, h, mode);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    img.data[4 * i] = 255;
    img.data[4 * i + 1] = 255;
    img.data[4 * i + 2] = 255;
    img.data[4 * i + 3] = Math.round(255 * field[i]);
  }
  ctx.putImageData(img, 0, 0);
  const map = new CanvasTexture(canvas);
  map.wrapS = RepeatWrapping;
  // a cutout, not a blend: one layer wins, the ground shows through the gaps, and the shadow pass can use it.
  // The little self-glow keeps the underside a cloud instead of a black hole, but low enough that the sun
  // still shapes the top - before, the glow made the deck look flat and unlit.
  const material = new MeshLambertMaterial({
    map, alphaTest: 0.5, transparent: false, depthWrite: true, side: DoubleSide,
    // the same dim self-glow as the deck: the water clouds are white enough from the texture, and a brighter glow
    // turned them into a blinding white patch in the first build (9.12.2026, after the player's screenshot)
    emissive: new Color(0x2f3a4a), emissiveIntensity: 0.5,
  });
  const mesh = new Mesh(new SphereGeometry(radius, 96, 48), material);
  mesh.castShadow = shadow;
  mesh.receiveShadow = false;
  mesh.renderOrder = 1;
  return { mesh, update: (t: number) => { map.offset.x = ((t * drift) % 1 + 1) % 1; } };
}

/** the deck as two shells: a thick one that shadows the ground, and a thin veil above it */
export function cloudDeck(p: PlanetDef): { group: Group; update(t: number): void } {
  const deck = p.atmosphere?.deck ?? 0;
  const base = p.radius + (p.seaLevel ?? 0);
  const group = new Group();
  // one turn in about an hour at 10 m/s: the deck drifts a little faster than the veil above it
  const turn = (2 * Math.PI * (base + deck)) / 10;
  // no deck where the heavy gas does not condense (Newton since 22.12.2026): only the water clouds
  const main = deck > 0 ? shell(p, base + deck, 'deck', 1 / turn) : null;
  const veil = deck > 0 ? shell(p, base + deck * 1.35, 'veil', 1 / (turn * 1.6), 256, 128) : null;
  if (main && veil) group.add(main.mesh, veil.mesh);
  // the low water clouds (9.12.2026, plan 13.12 point 9): a thin white layer at ~305 m, no shadow of its own
  const low = (p.atmosphere?.deckLow ?? 0) > 0 ? shell(p, base + p.atmosphere!.deckLow!, 'water', 1 / (turn * 0.8)) : null;
  if (low) group.add(low.mesh);
  return { group, update: (t) => { main?.update(t); veil?.update(t); low?.update(t); } };
}
