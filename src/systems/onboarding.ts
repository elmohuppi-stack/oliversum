// The first four things a newcomer does (25.12.2026, Roadmap 3.8): lift off, write down a reading, pick a target, land on
// Kiesel. Shown as the next line on the HUD until all four are done. Remembered in the browser, like the notebook, not in
// a saved game. Pure: no DOM, no WebGL.

export interface Progress {
  /** lifted off from the ground once */
  flown: boolean;
  /** wrote a reading into the notebook (it is kept with the notebook, so this is read from there) */
  wrote: boolean;
  /** chose a target once */
  targeted: boolean;
  /** landed on Kiesel's station once */
  landed: boolean;
}

export const NO_PROGRESS: Progress = { flown: false, wrote: false, targeted: false, landed: false };

/** the key names the next step names, as the player's bindings show them */
export interface Keys { up: string; write: string; read: string; target: string }

/** the next thing to do, as a text key for tf() with the names filled in, or null when all four are done */
export function nextStep(p: Progress, k: Keys): { text: string; vars: Record<string, string> } | null {
  if (!p.flown) return { text: 'Schritt 1 von 4: Hebe ab mit {up}.', vars: { up: k.up } };
  if (!p.wrote) return { text: 'Schritt 2 von 4: Die Frage im Heft lautet: Kühlen die Berge die Luft? Miss mit {write} auf einem Hang und über dem Meer, in gleicher Höhe. {read} öffnet das Heft.', vars: { write: k.write, read: k.read } };
  if (!p.targeted) return { text: 'Schritt 3 von 4: Wähle ein Ziel mit {target}. Kiesel ist der kleine Mond von Grünhafen.', vars: { target: k.target } };
  if (!p.landed) return { text: 'Schritt 4 von 4: Fliege zu Kiesel und lande auf dem Landeplatz.', vars: {} };
  return null;
}

const KEY = 'oliversum.onboarding.v1';

/** the progress as last saved; nothing or a broken value counts as none of it */
export function loadProgress(store: Pick<Storage, 'getItem'> = localStorage): Progress {
  try {
    const v = JSON.parse(store.getItem(KEY) ?? 'null');
    if (!v || typeof v !== 'object') return { ...NO_PROGRESS };
    return { flown: !!v.flown, wrote: !!v.wrote, targeted: !!v.targeted, landed: !!v.landed };
  } catch {
    return { ...NO_PROGRESS };
  }
}

/** saves the progress; false when the browser refuses (full or blocked) */
export function saveProgress(p: Progress, store: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    store.setItem(KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}
