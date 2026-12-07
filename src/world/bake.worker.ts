// Worker for bake.ts: rebuilds a body from the system data (the same way the game does) and bakes strips.
import { buildBody, sunDirOf } from '../systems/system';
import type { SystemData } from '../systems/data';
import type { PlanetDef } from './types';
import { bakeStrip, type BakeLayer } from './bake';

export interface BakeJob {
  id: number;
  /** identifies data + body, so a worker builds each body only once */
  key: string;
  data: SystemData;
  bodyId: string;
  f: number;
  res: number;
  y0: number;
  y1: number;
  layer: BakeLayer;
}

let lastKey = '';
let def: PlanetDef | null = null;

self.onmessage = (e: MessageEvent<BakeJob>) => {
  const j = e.data;
  if (j.key !== lastKey || !def) {
    const byId = new Map(j.data.bodies.map((b) => [b.id, b]));
    const bd = byId.get(j.bodyId)!;
    def = buildBody(bd, j.data.scale, sunDirOf(bd, byId));
    lastKey = j.key;
  }
  const s = bakeStrip(def, j.f, j.res, j.y0, j.y1, j.layer);
  (self as unknown as Worker).postMessage({ id: j.id, color: s.color, normal: s.normal }, [s.color.buffer, s.normal.buffer]);
};
