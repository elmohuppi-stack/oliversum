// Which system the game plays: the standard system at the chosen planet size, or a system of one's own
// (from the developer panel), kept in localStorage. Changing it reloads the page.
import { cloneSystem, type SystemData } from './data';
import { ARCHETYPES } from './archetypes';
import { SIZE_SCALE, STANDARD, standardData, type PlanetSize } from './standard';
import { worldKey } from '../world/epoch';
import { tr } from '../i18n';

const KEY = worldKey('system.v1');
const LOCKS_KEY = worldKey('locks.v1');

/** a rough shape check of data from storage, a save or the clipboard; throws with a German message */
export function checkSystemData(x: unknown): SystemData {
  const d = x as SystemData;
  const num = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
  if (!d || typeof d !== 'object' || d.format !== 1 || !d.star || !Array.isArray(d.bodies)) throw new Error(tr('Das ist kein Sternentdeckung-Sternsystem.'));
  if (!num(d.scale) || !num(d.star.radius) || !num(d.star.g)) throw new Error(tr('Dem Sternsystem fehlen Maßstab oder Sternwerte.'));
  for (const b of d.bodies) {
    if (!b || typeof b.id !== 'string' || typeof b.name !== 'string' || !ARCHETYPES[b.type] || !num(b.radius) || !num(b.g)
      || !b.orbit || !num(b.orbit.a) || !num(b.orbit.phase) || typeof b.params !== 'object') {
      throw new Error(tr('Ein Körper im Sternsystem ist unvollständig.'));
    }
    // the turning (since 0.6.22) is optional: anything odd means it does not turn
    if (b.day !== undefined && b.day !== 'locked' && !num(b.day)) delete b.day;
    if (b.turn !== undefined && !num(b.turn)) delete b.turn;
    if (b.tilt !== undefined && !num(b.tilt)) delete b.tilt;
    if (b.tiltDir !== undefined && !num(b.tiltDir)) delete b.tiltDir;
    if (b.spaceportTurn !== undefined && !num(b.spaceportTurn)) delete b.spaceportTurn;
  }
  if (typeof d.name !== 'string') d.name = 'Eigenes System';
  if (!num(d.seed)) d.seed = 0;
  return d;
}

/** the own system, or null when the standard system is played */
export function loadOwnSystem(storage: Pick<Storage, 'getItem'> = localStorage): SystemData | null {
  try {
    const raw = storage.getItem(KEY);
    return raw ? checkSystemData(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

/** null switches back to the standard system */
export function saveOwnSystem(d: SystemData | null, storage: Pick<Storage, 'setItem' | 'removeItem'> = localStorage): boolean {
  try {
    if (d) storage.setItem(KEY, JSON.stringify(d));
    else storage.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}

/** the system the game plays now */
export function activeSystem(size: PlanetSize): { data: SystemData; own: boolean } {
  const own = loadOwnSystem();
  return own ? { data: own, own: true } : { data: standardData(size), own: false };
}

/** the panel's locks, kept with the own system */
export function loadLocks(): Set<string> {
  try {
    const raw = localStorage.getItem(LOCKS_KEY);
    const a = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function saveLocks(l: Set<string>) {
  try {
    localStorage.setItem(LOCKS_KEY, JSON.stringify([...l]));
  } catch {
    // locks just do not persist
  }
}

/** JSON with sorted keys, so two equal systems compare equal whatever order their fields were made in */
function canonical(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map(canonical).join(',')}]`;
  if (x && typeof x === 'object') {
    return `{${Object.keys(x).sort().filter((k) => (x as Record<string, unknown>)[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${canonical((x as Record<string, unknown>)[k])}`).join(',')}}`;
  }
  return JSON.stringify(x);
}

export const sameSystem = (a: SystemData, b: SystemData) => canonical(a) === canonical(b);

/** the standard system at the scale of d, or null when d's scale is none of the planet sizes */
function standardAt(scale: number): SystemData | null {
  const size = (Object.keys(SIZE_SCALE) as PlanetSize[]).find((s) => SIZE_SCALE[s] === scale);
  return size ? standardData(size) : null;
}

/** d is exactly the standard system (at one of the sizes): nothing of one's own in it */
export const isStandard = (d: SystemData): boolean => {
  const std = standardAt(d.scale);
  return !!std && sameSystem(d, std);
};

/**
 * An own system that is an unchanged copy of an older standard system (same star, every body as in
 * today's standard): the bodies the standard has gained since are missing. Null when it is not such a copy.
 */
export function olderStandard(d: SystemData): { missing: string[] } | null {
  const std = standardAt(d.scale);
  if (!std || d.name !== STANDARD.name || canonical(d.star) !== canonical(std.star)) return null;
  for (const b of d.bodies) {
    const s = std.bodies.find((x) => x.id === b.id);
    if (!s || canonical(b) !== canonical(s)) return null;
  }
  const missing = std.bodies.filter((s) => !d.bodies.some((b) => b.id === s.id)).map((s) => s.name);
  return missing.length ? { missing } : null;
}

/** the scale of a planet size, for the menu's size setting applied to an own system */
export function withSize(d: SystemData, size: PlanetSize): SystemData {
  const c = cloneSystem(d);
  c.scale = SIZE_SCALE[size];
  return c;
}
