// The astronaut's notebook (22.12.2026): a heft in which one writes down what one has measured, with
// the place and the height. The first instrument is the notebook itself (stufen/erkundung.md): a thermometer and a
// barometer that the astronaut always carries. The readings are what the air really is at that height (the same
// functions the HUD shows), so a player who reads them off the instruments gets the same numbers. Kept in the
// browser, not in a saved game: the notebook belongs to the person, not to the ship (question 30 in plan.md).
// Pure apart from the storage functions: no DOM, no WebGL.
import type { PlanetDef } from '../world/types';
import { worldKey } from '../world/epoch';
import { airPressure } from '../physics/gravity';
import { airTemperature } from '../physics/sound';

// Die erste Frage: „Die Berge kühlen die Luft.“ Die Luft hängt nur an der Höhe über dem Meer, nicht am
// Gestein darunter: Das Heft soll das an zwei Stellen in gleicher Höhe zeigen (widerlegt), dann die Temperatur in einer
// Höhe vorhersagen lassen (verstanden) und mit einer zweiten Höhe anwenden lassen (stufen/erkundung.md).
/** a guess counts when it is within this many K of the reading */
export const GUESS_TOL = 3;
/** the two heights the question asks about, m over the sea: the first for the law, the second for its use (a summit) */
export const ASK_ALT: [number, number] = [1000, 1800];
/** two spots count as the same height within this many m */
export const SAME_ALT = 50;
/** the same air: within 1 K, and what the height left between the two spots explains (the air cools by up to 60 K per km;
 *  without this share a pair 20 m apart already failed, 24.12.2026) */
const SAME_TEMP = 1, PER_M = 0.065;
/** up to this many m apart the page says that the heights nearly match */
const NEAR_ALT = 500;
/** over the sea (or flat ground at its level) below this height above the sea, m; on a slope from the next one */
const SEA_BELOW = 5, SLOPE_FROM = 200;

export interface Entry {
  /** running number, from 1 */
  n: number;
  /** the body's name, as the player knows it */
  where: string;
  /** height over the sea, m */
  altitude: number;
  /** temperature of the air, K */
  temp: number;
  /** pressure of the air, Pa */
  press: number;
  /** game time when written, s */
  game: number;
  /** the surface under the spot, m above the sea (0 over the water); missing in notebooks from 0.6.91 */
  ground?: number;
}

/** a guess at the temperature of the air in a height, the game's reading is the truth */
export interface Guess {
  altitude: number;
  /** the number the player typed, K */
  guess: number;
  /** the reading at that height, K: kept, so the page can show it later */
  truth: number;
  ok: boolean;
}

export interface Notebook {
  entries: Entry[];
  guesses: Guess[];
}

export const NOTEBOOK_KEY = worldKey('notebook.v1');

/** the reading of a thermometer and a barometer at a height over the sea of a body; null where there is no air */
export function reading(p: PlanetDef, altitude: number): { temp: number; press: number } | null {
  if (!p.atmosphere || altitude > p.atmosphere.top) return null;
  const h = Math.max(0, altitude);
  // a thermometer shows tenths of a kelvin, a barometer hundredths of a bar
  return { temp: Math.round(airTemperature(p, h) * 10) / 10, press: Math.round(airPressure(p, h) / 1000) * 1000 };
}

export function loadNotebook(storage: Pick<Storage, 'getItem'> = localStorage): Notebook {
  try {
    const raw = storage.getItem(NOTEBOOK_KEY);
    if (!raw) return { entries: [], guesses: [] };
    const nb = JSON.parse(raw) as Partial<Notebook>;
    const entries = Array.isArray(nb.entries)
      ? nb.entries.filter((e): e is Entry => !!e && typeof e.n === 'number' && typeof e.where === 'string' && typeof e.altitude === 'number' && typeof e.temp === 'number' && typeof e.press === 'number' && typeof e.game === 'number' && (e.ground === undefined || typeof e.ground === 'number'))
      : [];
    const guesses = Array.isArray(nb.guesses)
      ? nb.guesses.filter((g): g is Guess => !!g && typeof g.altitude === 'number' && typeof g.guess === 'number' && typeof g.truth === 'number' && typeof g.ok === 'boolean')
      : [];
    return { entries, guesses };
  } catch {
    return { entries: [], guesses: [] };
  }
}

export function saveNotebook(nb: Notebook, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    storage.setItem(NOTEBOOK_KEY, JSON.stringify({ entries: nb.entries, guesses: nb.guesses }));
    return true;
  } catch {
    // private mode or full storage: the entry is there until the page is closed
    return false;
  }
}

/** writes one reading; null when there is no air to measure in */
export function write(nb: Notebook, p: PlanetDef, altitude: number, game: number, ground?: number): Entry | null {
  const r = reading(p, altitude);
  if (!r) return null;
  const e: Entry = { n: nb.entries.reduce((m, x) => Math.max(m, x.n), 0) + 1, where: p.name, altitude: Math.round(Math.max(0, altitude)), temp: r.temp, press: r.press, game: Math.round(game), ground: ground === undefined ? undefined : Math.round(Math.max(0, ground)) };
  nb.entries.push(e);
  return e;
}

/** the entry as the page lists it: the numbers as the instruments show them */
export function describe(e: Entry): string {
  return `${e.n}. ${e.where} · ${e.altitude} m · ${e.temp.toFixed(1)} K (${(e.temp - 273.15).toFixed(1)} °C) · ${(e.press / 1e5).toFixed(2).replace('.', ',')} bar`;
}

/** what lies under the spot of a reading: the sea, a slope, or land too low to count as one; null in old notebooks */
export function spot(e: Entry): 'meer' | 'hang' | 'land' | null {
  if (e.ground === undefined) return null;
  return e.ground < SEA_BELOW ? 'meer' : e.ground >= SLOPE_FROM ? 'hang' : 'land';
}

export interface Pair { slope: Entry; sea: Entry; apart: number }

/** every reading on a slope with every reading over the sea of the same body, the closest heights first */
function pairs(nb: Notebook): Pair[] {
  const sea = nb.entries.filter((e) => spot(e) === 'meer');
  return nb.entries.filter((e) => spot(e) === 'hang')
    .flatMap((slope) => sea.filter((s) => s.where === slope.where).map((s) => ({ slope, sea: s, apart: Math.abs(slope.altitude - s.altitude) })))
    .sort((a, b) => a.apart - b.apart);
}

/** the two readings that refute the saying: same height, same air; null while there are none */
export function proof(nb: Notebook): Pair | null {
  return pairs(nb).find((p) => p.apart <= SAME_ALT && Math.abs(p.slope.temp - p.sea.temp) <= SAME_TEMP + PER_M * p.apart) ?? null;
}

/** slope and sea are measured, but not quite at the same height: the closest pair, so the page can say how far off it is */
export function nearMiss(nb: Notebook): Pair | null {
  const p = pairs(nb)[0];
  return p && !proof(nb) && p.apart <= NEAR_ALT ? p : null;
}

/** the first question's stand: offen, widerlegt, or verstanden (the page only ever moves forward on its own; a new reading can reopen it) */
export type Verdict = 'offen' | 'widerlegt' | 'verstanden';

/**
 * Refuted: two readings at the same height, one over the sea and one on a slope, show the same air (the reading
 * depends on the height alone). Verstanden: refuted, and a guess at each of the two asked heights was within the
 * tolerance.
 */
export function verdict(nb: Notebook): Verdict {
  if (!proof(nb)) return 'offen';
  const ok = (alt: number) => nb.guesses.some((g) => g.ok && Math.abs(g.altitude - alt) < 1);
  return ASK_ALT.every(ok) ? 'verstanden' : 'widerlegt';
}

/** the height the page asks about next: the law's first, then its use; null when it is verstanden */
export function nextAsk(nb: Notebook): number | null {
  if (verdict(nb) !== 'widerlegt') return null;
  const [a, b] = ASK_ALT;
  return nb.guesses.some((g) => g.ok && g.altitude === a) ? b : a;
}

/** a guess at the temperature in a height; the reading decides whether it is ok. null where there is no air */
export function guess(nb: Notebook, p: PlanetDef, altitude: number, kelvin: number): Guess | null {
  const r = reading(p, altitude);
  if (!r) return null;
  const g: Guess = { altitude: Math.round(altitude), guess: Math.round(kelvin * 10) / 10, truth: r.temp, ok: Math.abs(kelvin - r.temp) <= GUESS_TOL };
  nb.guesses.push(g);
  return g;
}

/** the next place the page points to once the law is verstanden: the moon without air, so the law stops
 *  at its edge and the next question is what is different there. Fixed for now; the Roadmap's later places come with the system */
export const NEXT_PLACE = { name: 'der Mond Kiesel', why: 'Er hat keine Luft. Was dort anders ist, misst du als Nächstes.' };

/** the next place, once the page is verstanden; null before */
export function nextPlace(nb: Notebook): typeof NEXT_PLACE | null {
  return verdict(nb) === 'verstanden' ? NEXT_PLACE : null;
}
