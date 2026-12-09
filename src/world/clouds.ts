// The cloud deck (8.12.2026, plan 13.12, Frage 37): where the heavy gas condenses at about 200 K, a deck of
// droplets forms - on Grünhafen between 1.1 and 1.6 km (data: deck 500 at Groß = 1 221 m at Kopernikus).
// Drawn as a thin shell with a generated texture: zonal bands with holes, lit by the sun, drifting with the
// wind. The density function is pure, so it can be tested; only the canvas needs a browser.
import { CanvasTexture, Color, DoubleSide, Group, Mesh, MeshLambertMaterial, RepeatWrapping, SphereGeometry } from 'three';
import { fbm, simplex3 } from './noise';
import type { PlanetDef } from './types';

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Density 0..1 of the deck on an equirectangular grid (row 0 at +90°, row h−1 at −90°): bands along the
 * latitudes where the jets are, broken up by turbulence, with gaps. About half of the sky is covered.
 */
export function cloudField(seed: number, w: number, h: number, out = new Float32Array(w * h)): Float32Array {
  const n = simplex3(seed);
  let k = 0;
  for (let j = 0; j < h; j++) {
    const lat = (0.5 - (j + 0.5) / h) * Math.PI;
    const cy = Math.cos(lat), sy = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * 2 * Math.PI - Math.PI;
      const x = cy * Math.cos(lon), z = cy * Math.sin(lon);
      // the deck is thick where a jet runs and thin between the jets
      const band = 0.5 + 0.5 * Math.cos(4.2 * lat + 0.35 * n(x * 2.1, sy * 2.1, z * 2.1));
      const turb = fbm(n, x * 7.5 + 5, sy * 7.5, z * 7.5, 5, 2.2, 0.55);
      const d = 0.32 * band + 0.68 * (0.5 + 0.5 * turb);
      out[k++] = smoothstep(0.38, 0.8, d);
    }
  }
  return out;
}

const seedOf = (p: PlanetDef) => {
  let h = 11;
  for (let i = 0; i < p.id.length; i++) h = (h * 31 + p.id.charCodeAt(i)) | 0;
  return (h ^ Math.round(p.radius * 10) ^ Math.round((p.atmosphere?.deck ?? 0) * 10)) | 0;
};

/** the deck as a shell: a group to add to the planet, and an update that lets it drift with the wind */
export function cloudDeck(p: PlanetDef): { group: Group; update(t: number): void } {
  const deck = p.atmosphere?.deck ?? 0;
  const radius = p.radius + (p.seaLevel ?? 0) + deck;
  const w = 512, h = 256;
  const field = cloudField(seedOf(p), w, h);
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
  // a cutout, not a blend: one layer wins, the ground shows through the gaps, and it costs no blending
  // lit by the sun, plus a little self-glow so the underside is a cloud and not a black hole
  const material = new MeshLambertMaterial({ map, alphaTest: 0.5, transparent: false, depthWrite: true, side: DoubleSide, emissive: new Color(0x9fb0c0), emissiveIntensity: 0.55 });
  const mesh = new Mesh(new SphereGeometry(radius, 96, 48), material);
  mesh.renderOrder = 1;
  const group = new Group();
  group.add(mesh);
  // the deck drifts with the wind: one turn in about an hour at 10 m/s
  const turn = (2 * Math.PI * (p.radius + deck)) / 10;
  return { group, update: (t) => { map.offset.x = (t / turn) % 1; } };
}
