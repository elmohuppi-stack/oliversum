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
  /** chunks it has been given and not yet handed back */
  load: number;
}

/**
 * How many chunks a worker holds at once. The next one can only be given when the main thread looks at its messages, about
 * once a frame: with one at a time (until 0.6.89) a worker did 8 ms of work per frame and idled for the rest, and at 250 m/s
 * hundreds of chunks were missing. A few in stock keep it busy; not many, or it would build what is no longer wanted.
 */
const STOCK = 6;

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
  // a chunk takes about 7 ms on a laptop, so two build some 250 a second; more than four would only crowd the bakers
  const n = Math.min(limit, Math.max(2, Math.min(4, Math.floor((navigator.hardwareConcurrency || 4) / 2))));
  while (workers.length < n) {
    const x: W = { w: new Worker(new URL('./terrain.worker.ts', import.meta.url), { type: 'module' }), keys: new Set(), load: 0 };
    x.w.onmessage = (e: MessageEvent<{ id: number; a: ChunkArrays | null }>) => {
      running.get(e.data.id)?.(e.data.a);
      running.delete(e.data.id);
      x.load--;
      pump();
    };
    workers.push(x);
  }
  return workers;
}

function pump() {
  const all = pool().slice(0, limit);
  for (;;) {
    // the worker with the least to do
    const x = all.reduce((m, w) => (w.load < m.load ? w : m));
    if (x.load >= STOCK) return;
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
    x.load++;
    x.w.postMessage({ op: 'chunk', id, key: j.key, spec: j.spec } satisfies TerrainJob);
  }
}

/** ground is missing somewhere: the far-look bakers then keep to one worker (bakePool.ts), it matters more */
export const groundWanted = (): boolean => waiting.length > 0 || !!workers?.some((x) => x.load > 1);

/** where the chunks of body bodyId of this system come from */
export function chunkSource(data: SystemData, bodyId: string): ChunkSource {
  const key = `${nextId++}:${bodyId}`;
  bodyOf.set(key, { data, bodyId });
  return (spec, prio, alive) => new Promise((done) => {
    waiting.push({ key, spec, prio, alive, done });
    pump();
  });
}
