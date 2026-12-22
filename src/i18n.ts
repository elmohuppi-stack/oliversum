// The game's language (since 0.6.94). German is the source: the texts are written in German in the code and the
// index page, and `t()` looks them up in the English table. A text without an entry stays German, so the table can grow
// screen by screen. The choice is kept in the browser, for every saved game alike.

export type Lang = 'de' | 'en';

const KEY = 'sternentdeckung.lang.v1';
let lang: Lang = 'de';
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return lang;
}

/** the language kept in the browser; German when nothing (or nothing known) is kept */
export function loadLang(storage: Pick<Storage, 'getItem'> = localStorage): Lang {
  try {
    return storage.getItem(KEY) === 'en' ? 'en' : 'de';
  } catch {
    return 'de';
  }
}

export function setLang(l: Lang, storage: Pick<Storage, 'setItem'> = localStorage): void {
  lang = l;
  try {
    storage.setItem(KEY, l);
  } catch {
    // private mode: the choice holds until the page is closed
  }
  for (const f of listeners) f();
}

/** the language the page starts with (from the browser, see loadLang); no saving */
export function startLang(l: Lang): void {
  lang = l;
}

/** called after each change of language (the screens draw their texts again) */
export function onLangChange(f: () => void): void {
  listeners.add(f);
}

const EN: Record<string, string> = {
  'Sternentdeckung': 'Star Discovery',
  'Pause': 'Pause',
  'Neues Spiel': 'New game',
  'Weiter': 'Resume',
  'Fortsetzen': 'Continue',
  'Starten': 'Start',
  'Weltraumcenter': 'Space center',
  'Spielstände': 'Saved games',
  'Einstellungen': 'Settings',
  '← Alle Spiele': '← All games',
  'Impressum': 'Legal notice',
  'Datenschutz': 'Privacy',
  'Lade Grünhafen …': 'Loading Grünhafen …',
  'Bitte das Gerät quer halten': 'Please hold the device sideways',
  'Sternsystem: Standard-System': 'Star system: standard system',
  'Zum Standard-System wechseln': 'Switch to the standard system',
  'Deutsch': 'Deutsch',
  'English': 'English',
  'Ein neues Spiel beginnt im Weltraumcenter von Grünhafen: Dort wählst du die Mannschaft und startest den Falken vom Landeplatz oder der Startbahn. Heb ab, flieg um den Planeten oder in eine Umlaufbahn und lande wieder. Zu hartes Aufsetzen kostet Hülle, eine Landung am Landeplatz repariert sie.':
    'A new game begins at the space center of Grünhafen: there you choose the crew and launch the Falcon, the fighter-shaped ship, from the landing pad or the runway. Take off, fly around the planet or into an orbit, and land again. A hard touchdown costs hull; a landing on the pad repairs it.',
  '<b>Schweben</b>: das Schiff hält Höhe und Lage selbst. <b>Flug</b>: du steuerst wie ein Pilot. <b>Ganzkontrolle</b>: du drehst und schiebst das Schiff auf allen sechs Achsen selbst. Tasten und Maus stellst du in den Einstellungen ein.':
    '<b>Hover</b>: the ship holds its height and attitude itself. <b>Flight</b>: you steer like a pilot. <b>Full control</b>: you turn and move the ship on all six axes yourself. Keys and mouse are set in the settings.',
};

/** the text in the current language; German when there is no English entry */
export function t(de: string): string {
  return lang === 'en' ? (EN[de] ?? de) : de;
}

/**
 * the texts of the index page marked with data-i18n: German is kept in data-de, so switching back and forth works.
 * Texts with markup (data-i18n-html) are set as HTML, the English ones are trusted (they are in this file).
 */
export function applyPage(root: ParentNode = document): void {
  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    el.dataset.de ??= el.innerHTML;
    el.innerHTML = t(el.dataset.de);
  }
  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n-title]')) {
    el.dataset.de ??= el.title;
    el.title = t(el.dataset.de);
  }
  document.documentElement.lang = lang;
}
