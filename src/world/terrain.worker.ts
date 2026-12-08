// Worker for the terrain's chunks (terrain.ts): rebuilds each body once from the system data, the same way
// the game does, then works out chunk after chunk (chunkData.ts) and hands the arrays back.
import type { SystemData } from '../systems/data';
import { buildBody, sunDirOf } from '../systems/system';
import { chunkData, transferOf, type ChunkSpec } from './chunkData';
import type { PlanetDef } from './types';

export type TerrainJob =
  | { op: 'body'; key: string; data: SystemData; bodyId: string }
  | { op: 'chunk'; id: number; key: string; spec: ChunkSpec };

const bodies = new Map<string, PlanetDef>();

self.onmessage = (e: MessageEvent<TerrainJob>) => {
  const j = e.data;
  if (j.op === 'body') {
    const byId = new Map(j.data.bodies.map((b) => [b.id, b]));
    const bd = byId.get(j.bodyId)!;
    bodies.set(j.key, buildBody(bd, j.data.scale, sunDirOf(bd, byId)));
    return;
  }
  let a = null;
  try {
    a = chunkData(bodies.get(j.key)!, j.spec);
  } catch (err) {
    console.warn('Kachel', err);
  }
  (self as unknown as Worker).postMessage({ id: j.id, a }, a ? transferOf(a) : []);
};
