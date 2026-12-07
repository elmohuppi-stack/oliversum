// Bakes the far look of bodies in a few workers and turns it into cube textures. Later calls wait for the
// earlier ones; a new bake for the same body (other parameters) simply runs again.
import { CubeTexture, DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RGBAFormat, SRGBColorSpace, UnsignedByteType } from 'three';
import type { SystemData } from '../systems/data';
import { bakeRes, type BakeLayer } from './bake';
import type { BakeJob } from './bake.worker';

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

function pump() {
  while (idle.length && waiting.length) {
    const w = idle.pop()!, { job, done } = waiting.shift()!;
    pending.set(job.id, done);
    w.postMessage(job);
  }
}

const run = (job: BakeJob) => new Promise<Reply>((done) => {
  waiting.push({ job, done });
  pump();
});

function cube(faces: Uint8Array[], res: number, srgb: boolean): CubeTexture {
  const imgs = faces.map((data) => {
    const t = new DataTexture(data, res, res, RGBAFormat, UnsignedByteType);
    t.needsUpdate = true;
    return t;
  });
  const c = new CubeTexture(imgs as unknown as HTMLImageElement[]);
  c.format = RGBAFormat;
  c.type = UnsignedByteType;
  c.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  c.generateMipmaps = true;
  c.minFilter = LinearMipmapLinearFilter;
  c.magFilter = LinearFilter;
  c.needsUpdate = true;
  return c;
}

/** bakes one body of the system; radius is its radius at the system's scale (decides the resolution) */
export async function bakeBody(data: SystemData, bodyId: string, radius: number, layer: BakeLayer = 'color', res = bakeRes(radius)): Promise<FarMaps> {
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
  return { color: cube(color, res, true), normal: cube(normal, res, false), res, texel: (radius * Math.PI) / 2 / res };
}
