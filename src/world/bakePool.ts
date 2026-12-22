// Bakes the far look of bodies in a few workers and turns it into cube textures. Later calls wait for the
// earlier ones; a new bake for the same body (other parameters) simply runs again.
import { CubeTexture, DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RGBAFormat, UnsignedByteType } from 'three';
import type { SystemData } from '../systems/data';
import { bakeRes, type BakeLayer } from './bake';
import type { BakeJob } from './bake.worker';
import type { CacheJob, CacheReply } from './farCache.worker';
import { groundWanted } from './terrainPool';

/** GLSL: the far look's colour map holds sRGB values; this turns them linear */
export const SRGB_TO_LINEAR = `vec3 srgbToLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }`;

export interface FarMaps {
  color: CubeTexture;
  normal: CubeTexture;
  /** texels per face edge, and about how many metres one texel is */
  res: number;
  texel: number;
}

type Reply = { id: number; color: Uint8ClampedArray; normal: Uint8ClampedArray };

let workers: Worker[] | null = null;
const idle: Worker[] = [];
const waiting: { job: BakeJob; done: (r: Reply) => void }[] = [];
const pending = new Map<number, (r: Reply) => void>();
let nextId = 1;

function pool(): void {
  if (workers) return;
  const n = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 4) - 1));
  workers = Array.from({ length: n }, () => {
    const w = new Worker(new URL('./bake.worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<Reply>) => {
      pending.get(e.data.id)?.(e.data);
      pending.delete(e.data.id);
      idle.push(w);
      pump();
    };
    idle.push(w);
    return w;
  });
}

let lastStart = -1e9, retry = 0;
function pump() {
  // while the ground under the ship is being built the bakers leave it the cores; one goes on every two seconds, so
  // that a long low flight does not stop the far looks for good
  while (idle.length && waiting.length) {
    if (groundWanted() && !(idle.length === workers!.length && performance.now() - lastStart > 2000)) {
      retry ||= setTimeout(() => { retry = 0; pump(); }, 300) as unknown as number;
      return;
    }
    lastStart = performance.now();
    const w = idle.pop()!, { job, done } = waiting.shift()!;
    pending.set(job.id, done);
    w.postMessage(job);
  }
}

const run = (job: BakeJob) => new Promise<Reply>((done) => {
  waiting.push({ job, done });
  pump();
});

function cube(faces: Uint8Array[], res: number): CubeTexture {
  const imgs = faces.map((data) => {
    const t = new DataTexture(data, res, res, RGBAFormat, UnsignedByteType);
    t.needsUpdate = true;
    return t;
  });
  const c = new CubeTexture(imgs as unknown as HTMLImageElement[]);
  c.format = RGBAFormat;
  c.type = UnsignedByteType;
  // the colour too is stored as plain bytes (sRGB values) and decoded in the shaders (srgbToLinear): an
  // sRGB texture's mipmaps are made on a slow path in the browser, up to 0.15 s for a small cube map
  c.colorSpace = NoColorSpace;
  c.generateMipmaps = true;
  c.minFilter = LinearMipmapLinearFilter;
  c.magFilter = LinearFilter;
  c.needsUpdate = true;
  return c;
}

/** the raw faces of a far look: six RGBA faces of colour (alpha 0 under the sea) and of normals */
export interface FarFaces {
  res: number;
  color: Uint8Array[];
  normal: Uint8Array[];
}

/** bakes the raw faces of one body at res texels per face edge */
export async function bakeFaces(data: SystemData, bodyId: string, res: number, layer: BakeLayer = 'color'): Promise<FarFaces> {
  pool();
  const key = JSON.stringify([data.scale, data.bodies.find((b) => b.id === bodyId), layer, nextId]);
  const rows = Math.max(8, Math.floor(65536 / res));
  const color = Array.from({ length: 6 }, () => new Uint8Array(res * res * 4));
  const normal = Array.from({ length: 6 }, () => new Uint8Array(res * res * 4));
  const jobs: Promise<void>[] = [];
  for (let f = 0; f < 6; f++) {
    for (let y0 = 0; y0 < res; y0 += rows) {
      const y1 = Math.min(res, y0 + rows);
      jobs.push(run({ id: nextId++, key, data, bodyId, f, res, y0, y1, layer }).then((r) => {
        color[f].set(r.color, y0 * res * 4);
        normal[f].set(r.normal, y0 * res * 4);
      }));
    }
  }
  await Promise.all(jobs);
  return { res, color, normal };
}

/** the cube textures of raw faces; radius is the body's radius at the system's scale */
export function farMaps(faces: FarFaces, radius: number): FarMaps {
  const { res } = faces;
  return { color: cube(faces.color, res), normal: cube(faces.normal, res), res, texel: (radius * Math.PI) / 2 / res };
}

/** bakes one body of the system; radius is its radius at the system's scale (decides the resolution) */
export async function bakeBody(data: SystemData, bodyId: string, radius: number, layer: BakeLayer = 'color', res = bakeRes(radius)): Promise<FarMaps> {
  return farMaps(await bakeFaces(data, bodyId, res, layer), radius);
}

// ---------- the store in the browser (farCache.worker.ts) ----------

let cacheWorker: Worker | null | undefined;
const cacheWaiting = new Map<number, (r: CacheReply) => void>();
let cacheId = 1;

function cacheCall(job: CacheJob, transfer: Transferable[] = []): Promise<CacheReply> {
  if (cacheWorker === undefined) {
    try {
      cacheWorker = typeof indexedDB !== 'undefined' && typeof OffscreenCanvas !== 'undefined'
        ? new Worker(new URL('./farCache.worker.ts', import.meta.url), { type: 'module' }) : null;
    } catch {
      cacheWorker = null;
    }
    if (cacheWorker) cacheWorker.onmessage = (e: MessageEvent<CacheReply>) => {
      cacheWaiting.get(e.data.id)?.(e.data);
      cacheWaiting.delete(e.data.id);
    };
  }
  if (!cacheWorker) return Promise.resolve({ id: job.id });
  return new Promise((done) => {
    cacheWaiting.set(job.id, done);
    cacheWorker!.postMessage(job, transfer);
  });
}

/**
 * What decides how a body looks: the size, its data and its parent's (the sun's direction at time 0 comes from
 * both orbits), and the resolution. The game's version goes with it, the code may have changed the looks.
 */
export function farKey(data: SystemData, bodyId: string, res: number): string {
  const bd = data.bodies.find((b) => b.id === bodyId);
  const parent = bd?.parent ? data.bodies.find((b) => b.id === bd.parent) : null;
  return JSON.stringify([data.scale, bd, parent?.orbit ?? null, res]);
}

/** a stored far look, or null */
export async function cachedFaces(key: string, version: string): Promise<FarFaces | null> {
  const r = await cacheCall({ op: 'get', id: cacheId++, key, version });
  return r.res && r.color && r.normal ? { res: r.res, color: r.color, normal: r.normal } : null;
}

/** keeps a far look for the next start (copies the faces, they stay in use here) */
export function storeFaces(key: string, version: string, faces: FarFaces): void {
  const color = faces.color.map((f) => f.slice()), normal = faces.normal.map((f) => f.slice());
  void cacheCall({ op: 'put', id: cacheId++, key, version, res: faces.res, color, normal }, [...color, ...normal].map((a) => a.buffer));
}

/** forgets the stored looks of other versions */
export function pruneFaces(version: string): void {
  void cacheCall({ op: 'prune', id: cacheId++, version });
}
