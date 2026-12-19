// Welt-Epochen (plan.md Frage 72): Jede Welt hat ihren eigenen Browser-Speicher und ihre Spielstände tragen
// ihre Welt. Welt 1 (G = 1000×, Version 0.6.71 und früher) bleibt als eigener Build unter `welt-1/`
// spielbar und behält die alten Schlüssel `oliversum.*`; alles, was ab Welt 2 gebaut wird, schreibt unter
// `oliversum.welt2.*`. Beide Builds laufen auf derselben Adresse, localStorage und IndexedDB gelten für die
// ganze Adresse, nicht für einen Pfad: ohne getrennte Schlüssel würden sie einander überschreiben.

/** die Welt dieses Builds */
export const WORLD = 'welt2';

/** Pfad des eingefrorenen Welt-1-Builds, von der Seite des Spiels aus gesehen */
export const WORLD_1_PATH = './welt-1/';

/** Schlüssel im localStorage und sessionStorage, z. B. worldKey('saves.v1') */
export const worldKey = (name: string): string => `oliversum.${WORLD}.${name}`;

/** Name der IndexedDB, z. B. worldDb('far') */
export const worldDb = (name: string): string => `oliversum-${WORLD}-${name}`;

/** die Schlüssel der alten Welt: Hinweis zeigen, wenn dort etwas liegt */
export const WORLD_1_SAVES_KEY = 'oliversum.saves.v1';

/** Gibt es im Browser Spielstände aus Welt 1? (nur lesen, nie anfassen) */
export function hasWorld1Saves(storage: Pick<Storage, 'getItem'> = localStorage): boolean {
  try {
    const raw = storage.getItem(WORLD_1_SAVES_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw) as { auto?: unknown; quick?: unknown; slots?: unknown[] };
    return !!s.auto || !!s.quick || (Array.isArray(s.slots) && s.slots.length > 0);
  } catch {
    return false;
  }
}
