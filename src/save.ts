// Saved games: everything needed to put the ship back exactly where it was, also in flight: the game
// time (where the planets are), the body the ship is calculated relative to, position, velocity,
// attitude and spin, mode, hull, and the target. Kept in localStorage: an autosave, a quicksave and
// named slots. A save can be downloaded as a .json file and read in again. Pure apart from the storage
// functions: no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import { ASTRONAUT } from './astro/astronaut';
import type { Spin } from './physics/spin';
import type { FlyMode, ShipState } from './ship/flight';
import type { VehicleKind } from './ship/spec';
import { checkSystemData } from './systems/active';
import type { SystemData } from './systems/data';
import { SIZE_SCALE, type PlanetSize } from './systems/standard';
import { WORLD, worldKey } from './world/epoch';
import { tr } from './i18n';

/** 7: the save carries its world (`world`, 19.12.2026); a save without it is from world 1 and is refused here.
 *  6: no ship at all (noShip), or nothing controlled, in the space center (8.12.2026).
 *  2: an own system travels in the save (7.12.2026). 3: the bodies turn (8.12.2026); older saves hold the
 *  ship in the body's frame of then, which restoreShip turns to where the body is now. 5: every craft, the
 *  crews and the astronauts outside, and which one is controlled (8.12.2026); older saves are one ship with
 *  one pilot */
export const SAVE_VERSION = 7;
const KEY = worldKey('saves.v1');

type V3 = [number, number, number];
type Q4 = [number, number, number, number];

export interface SaveGame {
  /** format version */
  v: number;
  /** since 7: the world the save belongs to (world/epoch.ts) */
  world?: string;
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
  /** the ship flown, or the one last flown while an astronaut is controlled */
  ship: SavedShipState;
  /** since 6: there is no such ship (ship is only a placeholder); with ctrl -1 nothing is controlled */
  noShip?: boolean;
  /** since 5: its name, crew and frame (when it is not body) */
  shipName?: string;
  crew?: SavedCrew[];
  shipBody?: string;
  /** since 5: the other ships */
  others?: SavedShip[];
  /** since 5: the astronauts outside */
  walkers?: SavedWalker[];
  /** since 5: the one controlled: -1 the ship, else an index into walkers */
  ctrl?: number;
  /** since 5: astronauts free at the base, and those missing (back: game time they return) */
  base?: string[];
  missing?: { name: string; back: number }[];
  target: string | null;
  navTarget: boolean;
  lastFly: FlyMode;
  /** planned maneuver nodes (body by id) */
  nodes: SavedNode[];
  /** hidden bodies visited (ids); since 0.6.12, missing means none */
  seen?: string[];
}

export interface SavedShipState {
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
  /** since 0.7 (11.12.2026): the slow vehicles; missing means the Falke */
  kind?: VehicleKind;
}

/** an astronaut aboard: name and the jetpack delta-v he takes along when he gets out, m/s */
export interface SavedCrew {
  name: string;
  jet: number;
}

export interface SavedShip {
  name: string;
  body: string;
  lastFly: FlyMode;
  crew: SavedCrew[];
  ship: SavedShipState;
}

export interface SavedWalker {
  name: string;
  body: string;
  pos: V3; vel: V3; rot: Q4; spin: V3; aim: Q4;
  /** standing, or anything else (he comes back floating and lands by himself) */
  standing: boolean;
  jet: number;
}

/** an astronaut outside, as the game holds him */
export interface WalkerState {
  pos: Vector3; vel: Vector3; rot: Quaternion; spin: Vector3; aim: Quaternion;
  pose: string;
  jet: number;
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
const q4 = (q: Quaternion): Q4 => [q.x, q.y, q.z, q.w];
const shipState = (s: ShipState): SavedShipState => ({
  pos: v3(s.pos), vel: v3(s.vel), rot: q4(s.rot), spin: v3(s.spin), heading: v3(s.heading),
  mode: s.mode, gearDown: s.gearDown, hull: s.hull, nacelle: s.nacelle, rcsOn: s.rcsOn, throttle: s.throttle, fuel: s.fuel,
  ...(s.kind ? { kind: s.kind } : {}),
});

/** what the game passes in to save */
export interface SaveInput {
  name: string;
  size: PlanetSize;
  system?: SystemData;
  t: number;
  body: string;
  where: string;
  ship: ShipState;
  noShip?: boolean;
  target: string | null;
  navTarget: boolean;
  lastFly: FlyMode;
  nodes?: { t: number; body: string; vPost: Vector3; dv: Vector3 }[];
  seen?: string[];
  now?: number;
  shipName?: string;
  crew?: SavedCrew[];
  /** the frame of the ship, if not body */
  shipBody?: string;
  others?: { name: string; body: string; lastFly: FlyMode; crew: SavedCrew[]; ship: ShipState }[];
  walkers?: { name: string; body: string; a: WalkerState }[];
  ctrl?: number;
  base?: string[];
  missing?: { name: string; back: number }[];
}

export function makeSave(i: SaveInput): SaveGame {
  const s = i.ship;
  return {
    v: SAVE_VERSION,
    world: WORLD,
    name: i.name,
    savedAt: i.now ?? Date.now(),
    size: i.size,
    ...(i.system ? { system: JSON.parse(JSON.stringify(i.system)) as SystemData } : {}),
    t: i.t,
    body: i.body,
    where: i.where,
    ship: shipState(s),
    ...(i.noShip ? { noShip: true } : {}),
    ...(i.shipName ? { shipName: i.shipName } : {}),
    crew: (i.crew ?? []).map((c) => ({ ...c })),
    ...(i.shipBody && i.shipBody !== i.body ? { shipBody: i.shipBody } : {}),
    others: (i.others ?? []).map((o) => ({ name: o.name, body: o.body, lastFly: o.lastFly, crew: o.crew.map((c) => ({ ...c })), ship: shipState(o.ship) })),
    walkers: (i.walkers ?? []).map((w) => ({
      name: w.name, body: w.body, pos: v3(w.a.pos), vel: v3(w.a.vel), rot: q4(w.a.rot), spin: v3(w.a.spin), aim: q4(w.a.aim),
      standing: w.a.pose === 'stand', jet: w.a.jet,
    })),
    ctrl: i.ctrl ?? -1,
    base: [...(i.base ?? [])],
    missing: (i.missing ?? []).map((m) => ({ ...m })),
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
export function restoreShip(g: SaveGame, s: ShipState, spin: Spin | null = null, w: SavedShipState = g.ship): ShipState {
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
  if (w.kind && KINDS.includes(w.kind)) s.kind = w.kind;
  // let the physics settle it again, also a landed ship
  s.asleep = false;
  s.gearContact.fill(false);
  s.touching = false;
  return s;
}

const MODES = ['landed', 'hover', 'flight', 'full'];
const KINDS: VehicleKind[] = ['falke', 'hyperfalke', 'auto', 'ballon', 'flieger'];
/** the kind of a saved ship (missing or unknown: the Falke) */
export const kindOf = (w: SavedShipState | undefined): VehicleKind => (w?.kind && KINDS.includes(w.kind) ? w.kind : 'falke');
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const isVec = (x: unknown, n: number) => Array.isArray(x) && x.length === n && x.every(isNum);
const okShip = (w: SavedShipState | undefined): w is SavedShipState =>
  !!w && isVec(w.pos, 3) && isVec(w.vel, 3) && isVec(w.rot, 4) && isVec(w.spin, 3) && isVec(w.heading, 3) && MODES.includes(w.mode) && isNum(w.hull) && isNum(w.nacelle);

/** the pilot of the first Falke, and of a save from before the crews */
export const FIRST_PILOT = 'Juri';
/** the astronauts at the start: one flies, the others wait at the base (as in KSP, four) */
export const FIRST_CREW = [FIRST_PILOT, 'Valentina', 'Sigmund', 'Sally'];

/** puts a saved astronaut back into a state (a fresh one from newAstronaut) */
export function restoreWalker(x: SavedWalker, a: WalkerState): WalkerState {
  a.pos.fromArray(x.pos);
  a.vel.fromArray(x.vel);
  a.rot.fromArray(x.rot).normalize();
  a.spin.fromArray(x.spin);
  a.aim.fromArray(x.aim).normalize();
  a.jet = x.jet;
  return a;
}

/** reads a save from JSON (a file or the store); throws an Error with a German message if it is not one */
export function parseSave(json: string): SaveGame {
  let g: SaveGame;
  try {
    g = JSON.parse(json) as SaveGame;
  } catch {
    throw new Error(tr('Das ist keine Spielstand-Datei (kein JSON).'));
  }
  checkSave(g);
  return g;
}

export function checkSave(g: SaveGame): void {
  if (!g || typeof g !== 'object' || typeof g.v !== 'number') throw new Error(tr('Das ist kein Sternentdeckung-Spielstand.'));
  if (g.v > SAVE_VERSION) throw new Error(tr('Der Spielstand ist von einer neueren Version des Spiels.'));
  // a save from before the worlds were told apart is from world 1 (G = 1000×) and does not fit this one
  if (g.world !== WORLD) throw new Error(tr('Dieser Spielstand ist aus Welt 1 (alter Maßstab). Er lässt sich nur im Spiel unter „welt-1“ weiterspielen.'));
  // the size "Test" became "Kopernikus" (8.12.2026)
  if ((g.size as string) === 'test') g.size = 'kopernikus';
  if (!(g.size in SIZE_SCALE)) throw new Error(tr('Unbekannte Planetengröße im Spielstand.'));
  if (g.system !== undefined) checkSystemData(g.system);
  const w = g.ship;
  if (!isNum(g.t) || typeof g.body !== 'string' || !okShip(w)) throw new Error(tr('Der Spielstand ist unvollständig oder beschädigt.'));
  w.gearDown = w.gearDown === true;
  // before 5: one ship with one pilot, nobody outside
  const crew = (c: unknown): SavedCrew[] => (Array.isArray(c) ? c.filter((m) => m && typeof m.name === 'string').map((m) => ({ name: m.name, jet: isNum(m.jet) ? Math.max(0, m.jet) : 0 })) : []);
  g.crew = g.v < 5 ? [{ name: FIRST_PILOT, jet: ASTRONAUT.jetDv }] : crew(g.crew);
  if (typeof g.shipName !== 'string') g.shipName = 'Falke';
  g.noShip = g.noShip === true;
  if (g.noShip) g.crew = [];
  if (typeof g.shipBody !== 'string') delete g.shipBody;
  g.others = Array.isArray(g.others)
    ? g.others.filter((o) => o && typeof o.name === 'string' && typeof o.body === 'string' && okShip(o.ship)).map((o) => {
        o.ship.gearDown = o.ship.gearDown === true;
        return { name: o.name, body: o.body, lastFly: o.lastFly === 'flight' ? 'flight' : 'hover', crew: crew(o.crew), ship: o.ship };
      })
    : [];
  g.walkers = Array.isArray(g.walkers)
    ? g.walkers.filter((x) => x && typeof x.name === 'string' && typeof x.body === 'string' && isVec(x.pos, 3) && isVec(x.vel, 3)
        && isVec(x.rot, 4) && isVec(x.spin, 3) && isVec(x.aim, 4)).map((x) => ({ ...x, standing: x.standing === true, jet: isNum(x.jet) ? Math.max(0, x.jet) : 0 }))
    : [];
  if (!isNum(g.ctrl) || g.ctrl! < -1 || g.ctrl! >= g.walkers.length) g.ctrl = -1;
  g.missing = Array.isArray(g.missing) ? g.missing.filter((m) => m && typeof m.name === 'string' && isNum(m.back)) : [];
  // before the base: everyone not out there waits at home
  if (!Array.isArray(g.base)) {
    const out = new Set([...g.crew.map((m) => m.name), ...g.others.flatMap((o) => o.crew.map((m) => m.name)), ...g.walkers.map((w) => w.name), ...g.missing.map((m) => m.name)]);
    g.base = FIRST_CREW.filter((n) => !out.has(n));
  } else g.base = g.base.filter((n) => typeof n === 'string');
  if (typeof g.name !== 'string') g.name = 'Spielstand';
  if (typeof g.where !== 'string') g.where = '';
  if (!isNum(g.savedAt)) g.savedAt = 0;
  if (typeof g.target !== 'string') g.target = null;
  g.navTarget = g.navTarget === true;
  if (g.lastFly !== 'hover' && g.lastFly !== 'flight') g.lastFly = 'hover';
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
