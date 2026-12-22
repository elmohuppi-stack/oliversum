// The data of one terrain chunk (terrain.ts): positions, normals, colours and what geomorphing needs, as
// plain arrays. Pure and without the scene, so a worker (terrain.worker.ts) can work it out as well as the
// main thread; only turning the arrays into a mesh happens there.
import { Color, SRGBColorSpace, Vector3 } from 'three';
import type { PlanetDef } from './types';

export const FACES: [number[], number[], number[]][] = [
  [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
  [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
];

/** cells per chunk edge */
export const N = 32;
const G = N + 1, SKIRT = 4 * N, COUNT = G * G + SKIRT;

/** unit direction for face coordinates a, b in -1..1; the tan warp gives more even cells than a plain cube */
export function dirAt(face: number, a: number, b: number, out: Vector3): Vector3 {
  const [n, u, v] = FACES[face];
  const ta = Math.tan((a * Math.PI) / 4), tb = Math.tan((b * Math.PI) / 4);
  return out.set(n[0] + u[0] * ta + v[0] * tb, n[1] + u[1] * ta + v[1] * tb, n[2] + u[2] * ta + v[2] * tb).normalize();
}

/** what a chunk is: where on which face, how big, and its parent's shape for the morph */
export interface ChunkSpec {
  face: number;
  level: number;
  u: number;
  v: number;
  size: number;
  /** centre on the ground and edge length, metres */
  center: [number, number, number];
  edge: number;
  /** the parent's centre (null for the roots), and the distance at which the parent splits */
  parentCenter: [number, number, number] | null;
  morphAt: number;
}

export interface ChunkArrays {
  pos: Float32Array;
  nor: Float32Array;
  col: Float32Array;
  pp: Float32Array;
  morph: Float32Array;
  cnor: Float32Array;
  ccol: Float32Array;
  mpar: Float32Array;
  lvl: Float32Array;
  idx: Uint16Array;
  /** largest distance a vertex slides between the parent's shape and its own, metres */
  err: number;
}

/** the triangles are the same in every chunk */
let indexTemplate: Uint16Array | null = null;
function indices(border: number[]): Uint16Array {
  if (indexTemplate) return indexTemplate;
  const idx: number[] = [];
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const q = j * G + i;
      idx.push(q, q + 1, q + G, q + 1, q + G + 1, q + G);
    }
  }
  for (let b = 0; b < SKIRT; b++) {
    const g0 = border[b], g1 = border[(b + 1) % SKIRT], s0 = G * G + b, s1 = G * G + ((b + 1) % SKIRT);
    idx.push(g0, g1, s1, g0, s1, s0, g0, s1, g1, g0, s0, s1);
  }
  indexTemplate = Uint16Array.from(idx);
  return indexTemplate;
}

/** the border of the grid, once round */
const BORDER: number[] = [];
for (let i = 0; i < N; i++) BORDER.push(i);
for (let j = 0; j < N; j++) BORDER.push(j * G + N);
for (let i = N; i > 0; i--) BORDER.push(N * G + i);
for (let j = N; j > 0; j--) BORDER.push(j * G);

/** the arrays and transferables of a chunk, for postMessage */
export const transferOf = (a: ChunkArrays) => [a.pos, a.nor, a.col, a.pp, a.morph, a.cnor, a.ccol, a.mpar, a.lvl, a.idx].map((x) => x.buffer);

export function chunkData(p: PlanetDef, c: ChunkSpec): ChunkArrays {
  const M = N + 3; // grid plus one ring outside for the normals
  const P = new Float64Array(M * M * 3), D = new Float64Array(M * M * 3), H = new Float64Array(M * M);
  const st = c.size / N, d = new Vector3(), col3 = new Color();
  for (let j = 0; j < M; j++) {
    for (let i = 0; i < M; i++) {
      dirAt(c.face, c.u + (i - 1) * st, c.v + (j - 1) * st, d);
      const h = p.height(d), r = p.radius + h, k = j * M + i;
      H[k] = h;
      D[k * 3] = d.x; D[k * 3 + 1] = d.y; D[k * 3 + 2] = d.z;
      P[k * 3] = d.x * r; P[k * 3 + 1] = d.y * r; P[k * 3 + 2] = d.z * r;
    }
  }
  const pos = new Float32Array(COUNT * 3), nor = new Float32Array(COUNT * 3), col = new Float32Array(COUNT * 3);
  const pp = new Float32Array(COUNT * 3);
  const [ox, oy, oz] = c.center;
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      const k = (j + 1) * M + (i + 1), o = (j * G + i) * 3;
      const ax = P[(k + 1) * 3] - P[(k - 1) * 3], ay = P[(k + 1) * 3 + 1] - P[(k - 1) * 3 + 1], az = P[(k + 1) * 3 + 2] - P[(k - 1) * 3 + 2];
      const bx = P[(k + M) * 3] - P[(k - M) * 3], by = P[(k + M) * 3 + 1] - P[(k - M) * 3 + 1], bz = P[(k + M) * 3 + 2] - P[(k - M) * 3 + 2];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const dx = D[k * 3], dy = D[k * 3 + 1], dz = D[k * 3 + 2];
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz) * (nx * dx + ny * dy + nz * dz < 0 ? -1 : 1);
      nx /= l; ny /= l; nz /= l;
      pos[o] = P[k * 3] - ox; pos[o + 1] = P[k * 3 + 1] - oy; pos[o + 2] = P[k * 3 + 2] - oz;
      pp[o] = P[k * 3]; pp[o + 1] = P[k * 3 + 1]; pp[o + 2] = P[k * 3 + 2];
      nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz;
      d.set(dx, dy, dz);
      const rgb = p.color(d, H[k], 1 - Math.max(0, nx * dx + ny * dy + nz * dz));
      col3.setRGB(rgb[0], rgb[1], rgb[2], SRGBColorSpace).offsetHSL(0, -0.12, -0.04);
      col3.toArray(col, o);
    }
  }
  // the parent's shape at every vertex: even vertices are the parent's, odd ones lie on its edges or on the
  // diagonal of its cell (the same diagonal the triangles use) and sit there halfway
  const morph = new Float32Array(COUNT * 3), cnor = new Float32Array(COUNT * 3), ccol = new Float32Array(COUNT * 3);
  const at = (i: number, j: number) => (j * G + i) * 3;
  let err = 0;
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      const o = at(i, j);
      let a = o, b = o;
      if (c.parentCenter) {
        if (i % 2 && j % 2) { a = at(i + 1, j - 1); b = at(i - 1, j + 1); }
        else if (i % 2) { a = at(i - 1, j); b = at(i + 1, j); }
        else if (j % 2) { a = at(i, j - 1); b = at(i, j + 1); }
      }
      let nl = 0;
      for (let x = 0; x < 3; x++) {
        morph[o + x] = (pos[a + x] + pos[b + x]) / 2 - pos[o + x];
        cnor[o + x] = nor[a + x] + nor[b + x];
        ccol[o + x] = (col[a + x] + col[b + x]) / 2;
        nl += cnor[o + x] * cnor[o + x];
      }
      nl = Math.sqrt(nl);
      for (let x = 0; x < 3; x++) cnor[o + x] /= nl;
      err = Math.max(err, Math.sqrt(morph[o] ** 2 + morph[o + 1] ** 2 + morph[o + 2] ** 2));
    }
  }
  // skirts: a copy of the border, pulled down towards the centre, both sides drawn
  const depth = (c.edge / N) * 2 + 2;
  BORDER.forEach((g, b) => {
    const o = (G * G + b) * 3, s = g * 3;
    const len = Math.hypot(pos[s] + ox, pos[s + 1] + oy, pos[s + 2] + oz);
    for (let a = 0; a < 3; a++) {
      const w = c.center[a];
      pos[o + a] = pos[s + a] - ((pos[s + a] + w) / len) * depth;
      nor[o + a] = nor[s + a];
      col[o + a] = col[s + a];
      morph[o + a] = morph[s + a];
      cnor[o + a] = cnor[s + a];
      ccol[o + a] = ccol[s + a];
      pp[o + a] = pos[o + a] + w;
    }
  });
  const mpar = new Float32Array(COUNT * 4), lvl = new Float32Array(COUNT).fill(c.level);
  lvl.fill(c.level + 0.5, G * G);
  const pc = c.parentCenter;
  for (let k = 0; k < COUNT; k++) {
    if (pc) { mpar[k * 4] = pc[0] - ox; mpar[k * 4 + 1] = pc[1] - oy; mpar[k * 4 + 2] = pc[2] - oz; }
    mpar[k * 4 + 3] = c.morphAt;
  }
  return { pos, nor, col, pp, morph, cnor, ccol, mpar, lvl, idx: indices(BORDER).slice(), err };
}
