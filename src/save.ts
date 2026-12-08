// Saved games: everything needed to put the ship back exactly where it was, also in flight: the game
// time (where the planets are), the body the ship is calculated relative to, position, velocity,
// attitude and spin, mode, hull, and the target. Kept in localStorage: an autosave, a quicksave and
// named slots. A save can be downloaded as a .json file and read in again. Pure apart from the storage
// functions: no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import type { Spin } from './physics/spin';
import type { FlyMode, ShipState } from './ship/flight';
import { checkSystemData } from './systems/active';
import type { SystemData } from './systems/data';
import { SIZE_SCALE, type PlanetSize } from './systems/standard';

/** 2: an own system travels in the save (7.12.2026). 3: the bodies turn (8.12.2026); older saves hold the
 *  ship in the body's frame of then, which restoreShip turns to where the body is now */
export const SAVE_VERSION = 4;
const KEY = 'oliversum.saves.v1';

type V3 = [number, number, number];
type Q4 = [number, number, number, number];

export interface SaveGame {
  /** format version */
  v: number;
  name: string;
  /** when it was saved, ms since 1970 */
  savedAt: number;
  /** the world: planet size of the standard system */
  size: PlanetSize;
  /** an own system (from the developer panel) instead of the standard system */
  system?: SystemData;
  /** game time, s: where the planets are on their orbits */
  t: number;
  /** id of the body the ship is calculated relative to */
  body: string;
  /** for the list: where and how, e.g. "Grünhafen · Flug" */
  where: string;
  ship: {
    pos: V3; vel: V3; rot: Q4; spin: V3; heading: V3;
    mode: ShipState['mode'];
    gearDown: boolean;
    hull: number;
    nacelle: number;
    /** since 0.5.4; missing means on */
    rcsOn?: boolean;
    throttle?: number;
    /** kg; saves from before the fuel have a full tank */
    fuel?: number;
  };
  target: string | null;
  navTarget: boolean;
  lastFly: FlyMode;
  /** planned maneuver nodes (body by id) */
  nodes: SavedNode[];
  /** hidden bodies visited (ids); since 0.6.12, missing means none */
  seen?: string[];
}

export interface SavedNode {
  t: number;
  body: string;
  vPost: V3;
  dv: V3;
}

export interface SaveStore {
  auto: SaveGame | null;
  quick: SaveGame | null;
  slots: SaveGame[];
}

const v3 = (v: Vector3): V3 => [v.x, v.y, v.z];

/** what the game passes in to save */
export interface SaveInput {
  name: string;
  size: PlanetSize;
  system?: SystemData;
  t: number;
  body: string;
  where: string;
  ship: ShipState;
  target: string | null;
  navTarget: boolean;
  lastFly: FlyMode;
  nodes?: { t: number; body: string; vPost: Vector3; dv: Vector3 }[];
  seen?: string[];
  now?: number;
}

export function makeSave(i: SaveInput): SaveGame {
  const s = i.ship;
  return {
    v: SAVE_VERSION,
    name: i.name,
    savedAt: i.now ?? Date.now(),
    size: i.size,
    ...(i.system ? { system: JSON.parse(JSON.stringify(i.system)) as SystemData } : {}),
    t: i.t,
    body: i.body,
    where: i.where,
    ship: {
      pos: v3(s.pos), vel: v3(s.vel), rot: [s.rot.x, s.rot.y, s.rot.z, s.rot.w], spin: v3(s.spin), heading: v3(s.heading),
      mode: s.mode, gearDown: s.gearDown, hull: s.hull, nacelle: s.nacelle, rcsOn: s.rcsOn, throttle: s.throttle, fuel: s.fuel,
    },
    target: i.target,
    navTarget: i.navTarget,
    lastFly: i.lastFly,
    nodes: (i.nodes ?? []).map((n) => ({ t: n.t, body: n.body, vPost: v3(n.vPost), dv: v3(n.dv) })),
    ...(i.seen?.length ? { seen: [...i.seen] } : {}),
  };
}

/**
 * puts a save into a ship (a fresh one from spawnOnPad, so everything not saved has its start value).
 * spin: how the body turns now, for older saves: before version 3 the bodies did not turn (the save is in the
 * body frame), before version 4 the surface was not laid onto the axis (physics/spin.ts). Either way the ship
 * comes back over the same spot of the ground.
 */
export function restoreShip(g: SaveGame, s: ShipState, spin: Spin | null = null): ShipState {
  const w = g.ship;
  s.pos.fromArray(w.pos);
  s.vel.fromArray(w.vel);
  s.rot.copy(new Quaternion().fromArray(w.rot).normalize());
  s.spin.fromArray(w.spin);
  s.heading.fromArray(w.heading);
  // version 3: fixed frame, turned without the tilt: back into its body frame then (q · tilt⁻¹)⁻¹, out with q
  const turned = !spin ? null : g.v < 3 ? spin.q : g.v < 4 ? spin.q.clone().multiply(spin.tilt).multiply(spin.qi) : null;
  if (turned) {
    for (const v of [s.pos, s.vel, s.spin, s.heading]) v.applyQuaternion(turned);
    s.rot.premultiply(turned);
  }
  s.mode = w.mode;
  s.gearDown = w.gearDown;
  s.hull = w.hull;
  s.nacelle = w.nacelle;
  s.rcsOn = w.rcsOn !== false;
  s.throttle = s.mode === 'flight' && typeof w.throttle === 'number' ? Math.max(-1, Math.min(1, w.throttle)) : 0;
  if (typeof w.fuel === 'number' && Number.isFinite(w.fuel)) s.fuel = Math.max(0, w.fuel);
  // let the physics settle it again, also a landed ship
  s.asleep = false;
  s.gearContact.fill(false);
  s.touching = false;
  return s;
}

const MODES = ['landed', 'hover', 'flight', 'full'];
const isNum = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
const isVec = (x: unknown, n: number) => Array.isArray(x) && x.length === n && x.every(isNum);

/** reads a save from JSON (a file or the store); throws an Error with a German message if it is not one */
export function parseSave(json: string): SaveGame {
  let g: SaveGame;
  try {
    g = JSON.parse(json) as SaveGame;
  } catch {
    throw new Error('Das ist keine Spielstand-Datei (kein JSON).');
  }
  checkSave(g);
  return g;
}

export function checkSave(g: SaveGame): void {
  if (!g || typeof g !== 'object' || typeof g.v !== 'number') throw new Error('Das ist kein Oliversum-Spielstand.');
  if (g.v > SAVE_VERSION) throw new Error('Der Spielstand ist von einer neueren Version des Spiels.');
  // the size "Test" became "Kopernikus" (8.12.2026)
  if ((g.size as string) === 'test') g.size = 'kopernikus';
  if (!(g.size in SIZE_SCALE)) throw new Error('Unbekannte Planetengröße im Spielstand.');
  if (g.system !== undefined) checkSystemData(g.system);
  const w = g.ship;
  if (!isNum(g.t) || typeof g.body !== 'string' || !w || !isVec(w.pos, 3) || !isVec(w.vel, 3) || !isVec(w.rot, 4)
    || !isVec(w.spin, 3) || !isVec(w.heading, 3) || !MODES.includes(w.mode) || !isNum(w.hull) || !isNum(w.nacelle)) {
    throw new Error('Der Spielstand ist unvollständig oder beschädigt.');
  }
  if (typeof g.name !== 'string') g.name = 'Spielstand';
  if (typeof g.where !== 'string') g.where = '';
  if (!isNum(g.savedAt)) g.savedAt = 0;
  if (typeof g.target !== 'string') g.target = null;
  g.navTarget = g.navTarget === true;
  if (g.lastFly !== 'hover' && g.lastFly !== 'flight') g.lastFly = 'hover';
  w.gearDown = w.gearDown === true;
  // saves from before the maneuver nodes have none; broken entries are dropped
  g.nodes = Array.isArray(g.nodes)
    ? g.nodes.filter((n) => n && isNum(n.t) && typeof n.body === 'string' && isVec(n.vPost, 3) && isVec(n.dv, 3))
    : [];
}

/** a file name for the download, e.g. oliversum-mein-flug-2026-12-06.json */
export function fileName(g: SaveGame): string {
  const slug = g.name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'spielstand';
  const d = new Date(g.savedAt || Date.now());
  const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return `oliversum-${slug}-${day}.json`;
}

// ---------- storage ----------

export function loadStore(storage: Pick<Storage, 'getItem'> = localStorage): SaveStore {
  const empty: SaveStore = { auto: null, quick: null, slots: [] };
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return empty;
    const s = JSON.parse(raw) as SaveStore;
    const ok = (g: SaveGame | null | undefined) => {
      if (!g) return null;
      try {
        checkSave(g);
        return g;
      } catch {
        return null;
      }
    };
    return { auto: ok(s.auto), quick: ok(s.quick), slots: Array.isArray(s.slots) ? s.slots.map(ok).filter((g): g is SaveGame => g !== null) : [] };
  } catch {
    return empty;
  }
}

/** false if the storage is full or not there (private mode) */
export function writeStore(s: SaveStore, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    storage.setItem(KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
