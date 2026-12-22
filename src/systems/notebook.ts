// The astronaut's notebook (Scheibe 3.1, 22.12.2026): a heft in which one writes down what one has measured, with
// the place and the height. The first instrument is the notebook itself (stufen/erkundung.md): a thermometer and a
// barometer that the astronaut always carries. The readings are what the air really is at that height (the same
// functions the HUD shows), so a player who reads them off the instruments gets the same numbers. Kept in the
// browser, not in a saved game: the notebook belongs to the person, not to the ship (question 30 in plan.md).
// Pure apart from the storage functions: no DOM, no WebGL.
import type { PlanetDef } from '../world/types';
import { worldKey } from '../world/epoch';
import { airPressure } from '../physics/gravity';
import { airTemperature } from '../physics/sound';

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
}

export interface Notebook {
  entries: Entry[];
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
    if (!raw) return { entries: [] };
    const nb = JSON.parse(raw) as Partial<Notebook>;
    const entries = Array.isArray(nb.entries)
      ? nb.entries.filter((e): e is Entry => !!e && typeof e.n === 'number' && typeof e.where === 'string' && typeof e.altitude === 'number' && typeof e.temp === 'number' && typeof e.press === 'number' && typeof e.game === 'number')
      : [];
    return { entries };
  } catch {
    return { entries: [] };
  }
}

export function saveNotebook(nb: Notebook, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    storage.setItem(NOTEBOOK_KEY, JSON.stringify({ entries: nb.entries }));
    return true;
  } catch {
    // private mode or full storage: the entry is there until the page is closed
    return false;
  }
}

/** writes one reading; null when there is no air to measure in */
export function write(nb: Notebook, p: PlanetDef, altitude: number, game: number): Entry | null {
  const r = reading(p, altitude);
  if (!r) return null;
  const e: Entry = { n: nb.entries.reduce((m, x) => Math.max(m, x.n), 0) + 1, where: p.name, altitude: Math.round(Math.max(0, altitude)), temp: r.temp, press: r.press, game: Math.round(game) };
  nb.entries.push(e);
  return e;
}

/** the entry as the page lists it: the numbers as the instruments show them */
export function describe(e: Entry): string {
  return `${e.n}. ${e.where} · ${e.altitude} m · ${e.temp.toFixed(1)} K (${(e.temp - 273.15).toFixed(1)} °C) · ${(e.press / 1e5).toFixed(2).replace('.', ',')} bar`;
}
