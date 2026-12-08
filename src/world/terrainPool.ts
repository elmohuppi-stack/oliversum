// A few workers that build terrain chunks (terrain.worker.ts) for all bodies, apart from the far-look
// bakers so a chunk never waits behind a long bake. The nearest chunk is built first, whichever body it
// is on; a chunk no longer wanted when its turn comes is skipped.
import type { SystemData } from '../systems/data';
import type { ChunkArrays, ChunkSpec } from './chunkData';
import type { TerrainJob } from './terrain.worker';

/** how a terrain asks for its chunks: resolves with null when the chunk was dropped or failed */
export type ChunkSource = (spec: ChunkSpec, prio: number, alive: () => boolean) => Promise<ChunkArrays | null>;

interface Wait {
  key: string;
  spec: ChunkSpec;
  prio: number;
  alive: () => boolean;
  done: (a: ChunkArrays | null) => void;
}

interface W {
  w: Worker;
  /** the bodies it knows */
  keys: Set<string>;
  busy: boolean;
}

let workers: W[] | null = null;
const waiting: Wait[] = [];
const running = new Map<number, (a: ChunkArrays | null) => void>();
const bodyOf = new Map<string, { data: SystemData; bodyId: string }>();
let nextId = 1;

/** how many workers may build at once (the graphics setting: high all, medium and low two) */
let limit = 4;

/** high: up to four workers build the ground; medium and low two. On phones and tablets more workers
 *  make the sound crackle in fast low flight (the player's phone, 0.6.38); with two the ground gets sharp a
 *  little later (measured at 250 m/s: up to 119 chunks behind instead of 55). */
export function setTerrainWorkers(n: number) {
  limit = Math.max(1, n);
  pump();
}

/** the workers, as many as the limit allows (more start when it rises) */
function pool(): W[] {
  workers ??= [];
  // a chunk takes about 2 ms, so two build 800 a second; more than four would only crowd the bakers
  const n = Math.min(limit, Math.max(2, Math.min(4, Math.floor((navigator.hardwareConcurrency || 4) / 2))));
  while (workers.length < n) {
    const x: W = { w: new Worker(new URL('./terrain.worker.ts', import.meta.url), { type: 'module' }), keys: new Set(), busy: false };
    x.w.onmessage = (e: MessageEvent<{ id: number; a: ChunkArrays | null }>) => {
      running.get(e.data.id)?.(e.data.a);
      running.delete(e.data.id);
      x.busy = false;
      pump();
    };
    workers.push(x);
  }
  return workers;
}

function pump() {
  const all = pool();
  let busy = all.filter((x) => x.busy).length;
  for (const x of all) {
    if (x.busy) continue;
    if (busy >= limit) return;
    // the most wanted chunk that is still wanted
    let best = -1;
    for (let i = 0; i < waiting.length; i++) {
      if (!waiting[i].alive()) {
        waiting[i].done(null);
        waiting.splice(i--, 1);
        continue;
      }
      if (best < 0 || waiting[i].prio < waiting[best].prio) best = i;
    }
    if (best < 0) return;
    const j = waiting.splice(best, 1)[0], id = nextId++;
    if (!x.keys.has(j.key)) {
      const b = bodyOf.get(j.key)!;
      x.w.postMessage({ op: 'body', key: j.key, data: b.data, bodyId: b.bodyId } satisfies TerrainJob);
      x.keys.add(j.key);
    }
    running.set(id, j.done);
    x.busy = true;
    busy++;
    x.w.postMessage({ op: 'chunk', id, key: j.key, spec: j.spec } satisfies TerrainJob);
  }
}

/** where the chunks of body bodyId of this system come from */
export function chunkSource(data: SystemData, bodyId: string): ChunkSource {
  const key = `${nextId++}:${bodyId}`;
  bodyOf.set(key, { data, bodyId });
  return (spec, prio, alive) => new Promise((done) => {
    waiting.push({ key, spec, prio, alive, done });
    pump();
  });
}
