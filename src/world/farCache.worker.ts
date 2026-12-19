// Keeps baked far looks in the browser (IndexedDB), so the second start needs no baking. Runs in its own
// worker: encoding and decoding big images would otherwise make the game stutter.
// Colour and normal go in as WebP (lossy, small: about 5 MB for a big planet instead of 50 MB raw; where the
// browser cannot write WebP it writes PNG). The sea mask (the colour's alpha) is kept apart as bits: in a
// canvas a transparent pixel loses its colour, and the sea colour must stay.
import { worldDb } from './epoch';

const DB = worldDb('far'), STORE = 'looks';

export type CacheJob =
  | { op: 'get'; id: number; key: string; version: string }
  | { op: 'put'; id: number; key: string; version: string; res: number; color: Uint8Array[]; normal: Uint8Array[] }
  | { op: 'prune'; id: number; version: string };
export type CacheReply = { id: number; res?: number; color?: Uint8Array[]; normal?: Uint8Array[] };

interface Entry {
  key: string;
  version: string;
  res: number;
  color: Blob[];
  normal: Blob[];
  /** the sea mask of all six faces, one bit per texel, gzipped */
  wet: Blob;
}

let db: Promise<IDBDatabase> | null = null;
function open(): Promise<IDBDatabase> {
  db ??= new Promise((ok, fail) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'key' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
  return db;
}

function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return open().then((d) => new Promise((ok, fail) => {
    const t = d.transaction(STORE, mode), s = t.objectStore(STORE);
    const r = fn(s);
    t.oncomplete = () => ok(r ? r.result : undefined);
    t.onerror = () => fail(t.error);
  }));
}

/** RGB of an RGBA face as an image (alpha full) */
async function encode(data: Uint8Array, res: number): Promise<Blob> {
  const px = new Uint8ClampedArray(data.length);
  px.set(data);
  for (let i = 3; i < px.length; i += 4) px[i] = 255;
  const c = new OffscreenCanvas(res, res);
  // a canvas in memory, not on the graphics card: there its readback would hold up the game's frames
  c.getContext('2d', { willReadFrequently: true })!.putImageData(new ImageData(px, res, res), 0, 0);
  return c.convertToBlob({ type: 'image/webp', quality: 0.92 });
}

async function decode(b: Blob, res: number): Promise<Uint8Array> {
  const img = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const c = new OffscreenCanvas(res, res), g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(img, 0, 0);
  img.close();
  return new Uint8Array(g.getImageData(0, 0, res, res).data.buffer);
}

const gzip = (data: Uint8Array<ArrayBuffer>) => new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
const gunzip = async (b: Blob) => new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());

async function put(j: Extract<CacheJob, { op: 'put' }>) {
  const n = j.res * j.res, bits = new Uint8Array(Math.ceil((6 * n) / 8));
  j.color.forEach((face, f) => {
    for (let i = 0; i < n; i++) if (face[i * 4 + 3] === 0) bits[(f * n + i) >> 3] |= 1 << ((f * n + i) & 7);
  });
  const entry: Entry = {
    key: j.key, version: j.version, res: j.res,
    color: await Promise.all(j.color.map((f) => encode(f, j.res))),
    normal: await Promise.all(j.normal.map((f) => encode(f, j.res))),
    wet: await gzip(bits),
  };
  await tx('readwrite', (s) => s.put(entry));
}

async function get(j: Extract<CacheJob, { op: 'get' }>): Promise<CacheReply> {
  const e = (await tx<Entry>('readonly', (s) => s.get(j.key))) as Entry | undefined;
  if (!e || e.version !== j.version) return { id: j.id };
  const n = e.res * e.res, bits = await gunzip(e.wet);
  const color = await Promise.all(e.color.map((b) => decode(b, e.res)));
  const normal = await Promise.all(e.normal.map((b) => decode(b, e.res)));
  color.forEach((face, f) => {
    for (let i = 0; i < n; i++) face[i * 4 + 3] = bits[(f * n + i) >> 3] & (1 << ((f * n + i) & 7)) ? 0 : 255;
  });
  return { id: j.id, res: e.res, color, normal };
}

/** forgets the looks of other versions (their code may draw the planets differently) */
async function prune(version: string) {
  await tx('readwrite', (s) => {
    const r = s.openCursor();
    r.onsuccess = () => {
      const c = r.result;
      if (!c) return;
      if ((c.value as Entry).version !== version) c.delete();
      c.continue();
    };
  });
}

self.onmessage = async (ev: MessageEvent<CacheJob>) => {
  const j = ev.data;
  let reply: CacheReply = { id: j.id };
  try {
    if (j.op === 'get') reply = await get(j);
    else if (j.op === 'put') await put(j);
    else await prune(j.version);
  } catch (e) {
    console.warn('Fernbild-Speicher', j.op, e);
  }
  const transfer = [...(reply.color ?? []), ...(reply.normal ?? [])].map((a) => a.buffer);
  (self as unknown as Worker).postMessage(reply, transfer);
};
