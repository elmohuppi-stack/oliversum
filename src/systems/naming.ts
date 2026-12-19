// The namer mode (E, 8.12.2026): while it is on, only the bodies one knows carry a name; every other body shows a
// question mark. Coming inside a body's sphere of influence makes it known, and then it can be named; the names are
// kept in the browser. Named from the start (question 15, the proposal taken over): the sun, the home planet, its
// moons, and everything that shows a disc from home (about an arcminute, what the eye resolves).
import type { StarSystem } from './standard';
import { worldKey } from '../world/epoch';

/** what the player has given and seen; kept in the browser */
export interface Naming {
  /** body id → the name the player gave it */
  given: Record<string, string>;
  /** the body ids one has been close to */
  seen: string[];
}

export const NAMING_KEY = worldKey('names.v1');

export function loadNaming(storage: Pick<Storage, 'getItem'> = localStorage): Naming {
  try {
    const raw = storage.getItem(NAMING_KEY);
    if (!raw) return { given: {}, seen: [] };
    const n = JSON.parse(raw) as Partial<Naming>;
    return {
      given: n.given && typeof n.given === 'object' ? n.given : {},
      seen: Array.isArray(n.seen) ? n.seen.filter((x): x is string => typeof x === 'string') : [],
    };
  } catch {
    return { given: {}, seen: [] };
  }
}

export function saveNaming(n: Naming, storage: Pick<Storage, 'setItem'> = localStorage): void {
  try {
    storage.setItem(NAMING_KEY, JSON.stringify({ given: n.given, seen: n.seen }));
  } catch {
    // private mode or full storage: names just do not persist
  }
}

/**
 * The bodies that carry a name without having been named (question 15, the proposal taken over): the sun, the home
 * planet, its moons and the planets. Not the rocks of the belt, not the comet, not the moons of other planets –
 * those have to be found and named (they are the discoveries of the namer mode).
 */
export function bornNamed(sys: StarSystem): Set<string> {
  const out = new Set<string>(['sun']);
  const home = sys.bodies.find((b) => b.def.refuel && !b.def.station) ?? sys.bodies[0];
  for (const b of sys.bodies) {
    const planet = b.parent === sys.sun && b.def.archetype !== 'brocken' && b.def.archetype !== 'komet';
    if (planet) out.add(b.def.id);
    if (home && (b === home || b.parent === home)) out.add(b.def.id);
  }
  return out;
}

/** the name a body shows in the mode: its own when born with it or given, else a question mark */
export const shownName = (own: string, id: string, n: Naming, born: Set<string>): string => (born.has(id) ? own : (n.given[id] ?? '?'));

/** writes the names the mode shows into the built system; the data keeps the real ones */
export function applyNaming(sys: StarSystem, on: boolean, n: Naming, born: Set<string>): void {
  sys.sun.def.name = !on || born.has('sun') ? sys.data.star.name : '?';
  for (const b of sys.bodies) {
    const own = sys.data.bodies.find((d) => d.id === b.def.id)?.name ?? b.def.name;
    b.def.name = on ? shownName(own, b.def.id, n, born) : own;
  }
}

/** notes that one has come close to a body; true when it was the first time */
export function markSeen(n: Naming, id: string): boolean {
  if (n.seen.includes(id)) return false;
  n.seen.push(id);
  return true;
}

/** whether a body may be given a name now: the mode is on, one has been there, and it has none yet */
export const namable = (id: string, n: Naming, born: Set<string>): boolean => !born.has(id) && !n.given[id] && n.seen.includes(id);
