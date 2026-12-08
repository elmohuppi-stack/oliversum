// The far look of a planet: its colour and its surface normal baked into a cube map, one texel every few
// metres, so from orbit and from far away every pixel gets its own colour and light instead of the colour
// smeared over a few big terrain cells. Coasts, snow lines and mountain ridges stay sharp.
//
// Faces and texel directions follow the plain cube map convention of WebGL (faces +X, -X, +Y, -Y, +Z, -Z;
// row 0 is t = 0), sampled raw with the direction from the planet centre. Pure: runs in workers too.
import { Color, SRGBColorSpace } from 'three';
import { normalize, smooth, type Dir } from './noise';
import type { PlanetDef, RGB } from './types';

/** what to bake: the real look, or false colours for the workshop */
export type BakeLayer = 'color' | 'height' | 'slope';

/** texels per face edge: about 4 m each at the face centre on big planets, a power of two, 64 … 1024 */
export function bakeRes(radius: number): number {
  const want = (radius * Math.PI) / 2 / 4;
  return Math.min(1024, Math.max(64, 2 ** Math.round(Math.log2(want))));
}

/** unit direction for face f at cube coordinates sc, tc (−1 … 1, may reach a little beyond for neighbours) */
export function cubeDir(f: number, sc: number, tc: number): Dir {
  switch (f) {
    case 0: return normalize(1, -tc, -sc);
    case 1: return normalize(-1, -tc, sc);
    case 2: return normalize(sc, 1, tc);
    case 3: return normalize(sc, -1, -tc);
    case 4: return normalize(sc, -tc, 1);
    default: return normalize(-sc, -tc, -1);
  }
}

/** the texel a direction falls into: face, column, row (the inverse of cubeDir) */
export function cubeTexel(d: Dir, res: number): { f: number; x: number; y: number } {
  const ax = Math.abs(d.x), ay = Math.abs(d.y), az = Math.abs(d.z);
  let f: number, sc: number, tc: number, ma: number;
  if (ax >= ay && ax >= az) { ma = ax; f = d.x > 0 ? 0 : 1; sc = d.x > 0 ? -d.z : d.z; tc = -d.y; }
  else if (ay >= az) { ma = ay; f = d.y > 0 ? 2 : 3; sc = d.x; tc = d.y > 0 ? d.z : -d.z; }
  else { ma = az; f = d.z > 0 ? 4 : 5; sc = d.z > 0 ? d.x : -d.x; tc = -d.y; }
  const s = (sc / ma + 1) / 2, t = (tc / ma + 1) / 2;
  return { f, x: Math.min(res - 1, Math.floor(s * res)), y: Math.min(res - 1, Math.floor(t * res)) };
}

/** RGBA bytes of one strip of rows y0 … y1 − 1 of face f */
export interface Strip {
  /** sRGB colour; alpha 255 on land, 0 on sea */
  color: Uint8ClampedArray;
  /** normal in the planet frame, n · 0.5 + 0.5; alpha unused */
  normal: Uint8ClampedArray;
}

const hex = (h: number): RGB => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const lerp3 = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** the colour of the open sea over ground at depth (metres), seen from above */
const DEEP: RGB = hex(0x0b2f57), SHALLOW: RGB = hex(0x2a7f8f), LAVA: RGB = hex(0xff5a1a);
/** methane lakes: nearly black, a little brown at the shore */
const M_DEEP: RGB = hex(0x241a10), M_SHALLOW: RGB = hex(0x4e3a24);

/** false colours: height from deep blue over green and brown to white */
function heightColor(h: number, radius: number): RGB {
  const x = h / (radius * 0.12);
  const stops: [number, RGB][] = [[-1, hex(0x08204a)], [0, hex(0x2f7fd0)], [0.001, hex(0x2f8a3a)], [0.25, hex(0xc8c040)], [0.6, hex(0x8a5a32)], [1, hex(0xffffff)]];
  for (let i = 1; i < stops.length; i++) {
    if (x <= stops[i][0]) return lerp3(stops[i - 1][1], stops[i][1], smooth(stops[i - 1][0], stops[i][0], x));
  }
  return stops[stops.length - 1][1];
}

/** false colours by steepness: < 30° green, < 45° yellow, < 60° orange, steeper red */
function slopeColor(deg: number): RGB {
  if (deg < 30) return lerp3(hex(0x1f5a2a), hex(0x52c060), deg / 30);
  if (deg < 45) return hex(0xf0d040);
  if (deg < 60) return hex(0xf08a20);
  return hex(0xe02020);
}

const col = new Color();
const out = { r: 0, g: 0, b: 0 };

/** bakes rows y0 … y1 − 1 of face f at res texels per edge */
export function bakeStrip(p: PlanetDef, f: number, res: number, y0: number, y1: number, layer: BakeLayer = 'color'): Strip {
  const W = res + 2, rows = y1 - y0, Hh = rows + 2;
  // heights and points on a grid one texel larger on every side, for the normals at the edges
  const P = new Float64Array(W * Hh * 3), D = new Float64Array(W * Hh * 3), H = new Float64Array(W * Hh);
  for (let j = 0; j < Hh; j++) {
    const tc = ((y0 + j - 1 + 0.5) / res) * 2 - 1;
    for (let i = 0; i < W; i++) {
      const sc = ((i - 1 + 0.5) / res) * 2 - 1;
      const d = cubeDir(f, sc, tc), h = p.height(d), r = p.radius + h, k = j * W + i;
      H[k] = h;
      D[k * 3] = d.x; D[k * 3 + 1] = d.y; D[k * 3 + 2] = d.z;
      P[k * 3] = d.x * r; P[k * 3 + 1] = d.y * r; P[k * 3 + 2] = d.z * r;
    }
  }
  const color = new Uint8ClampedArray(res * rows * 4), normal = new Uint8ClampedArray(res * rows * 4);
  const sea = p.seaLevel, depthScale = p.radius * 0.05;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < res; i++) {
      const k = (j + 1) * W + (i + 1), o = (j * res + i) * 4;
      const ax = P[(k + 1) * 3] - P[(k - 1) * 3], ay = P[(k + 1) * 3 + 1] - P[(k - 1) * 3 + 1], az = P[(k + 1) * 3 + 2] - P[(k - 1) * 3 + 2];
      const bx = P[(k + W) * 3] - P[(k - W) * 3], by = P[(k + W) * 3 + 1] - P[(k - W) * 3 + 1], bz = P[(k + W) * 3 + 2] - P[(k - W) * 3 + 2];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const dx = D[k * 3], dy = D[k * 3 + 1], dz = D[k * 3 + 2];
      const l = Math.hypot(nx, ny, nz) * (nx * dx + ny * dy + nz * dz < 0 ? -1 : 1);
      nx /= l; ny /= l; nz /= l;
      const up = Math.max(0, nx * dx + ny * dy + nz * dz);
      const h = H[k], d = { x: dx, y: dy, z: dz };
      const wet = sea !== null && h < sea;
      let rgb: RGB;
      if (layer === 'height') rgb = heightColor(h - (sea ?? 0), p.radius);
      else if (layer === 'slope') rgb = wet ? hex(0x204060) : slopeColor((Math.acos(Math.min(1, up)) * 180) / Math.PI);
      else {
        // the same colour the terrain mesh gets at its vertices
        const c = p.color(d, h, 1 - up);
        col.setRGB(c[0], c[1], c[2], SRGBColorSpace).offsetHSL(0, -0.12, -0.04).getRGB(out, SRGBColorSpace);
        rgb = [out.r, out.g, out.b];
        if (wet) {
          const depth = sea! - h;
          rgb = p.liquid === 'lava' ? LAVA
            : p.liquid === 'methane' ? lerp3(lerp3(rgb, M_SHALLOW, 0.7), M_DEEP, smooth(0, depthScale, depth) * 0.9 + 0.1)
            : lerp3(lerp3(rgb, SHALLOW, 0.55), DEEP, smooth(0, depthScale, depth) * 0.9 + 0.1);
        }
      }
      color[o] = rgb[0] * 255; color[o + 1] = rgb[1] * 255; color[o + 2] = rgb[2] * 255; color[o + 3] = wet ? 0 : 255;
      // the sea is flat: its normal points straight up
      if (wet) { nx = dx; ny = dy; nz = dz; }
      normal[o] = (nx * 0.5 + 0.5) * 255; normal[o + 1] = (ny * 0.5 + 0.5) * 255; normal[o + 2] = (nz * 0.5 + 0.5) * 255; normal[o + 3] = 255;
    }
  }
  return { color, normal };
}
