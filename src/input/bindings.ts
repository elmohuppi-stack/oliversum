import { tr } from '../i18n';

// Every action the player can bind to a key, grouped for the settings menu.

export type Action =
  // general
  | 'toggleFlight' | 'toggleFull' | 'brake' | 'centerStick' | 'latch' | 'toggleNavball' | 'toggleHints' | 'quickSave' | 'quickLoad' | 'cameraMode' | 'devPanel' | 'prevCraft' | 'nextCraft' | 'altRef' | 'notebookWrite' | 'notebookRead'
  // map and navigation
  // on foot
  | 'board' | 'aFwd' | 'aBack' | 'aLeft' | 'aRight' | 'aJump' | 'aUp' | 'aDown' | 'aTurnLeft' | 'aTurnRight'
  | 'map' | 'mapNext' | 'target' | 'autopilot' | 'matchTarget' | 'navRef' | 'warpUp' | 'warpDown' | 'alignNode'
  // hover
  | 'hFwd' | 'hBack' | 'hLeft' | 'hRight' | 'hUp' | 'hDown' | 'hTurnLeft' | 'hTurnRight'
  // flight
  | 'fThrust' | 'fReverse' | 'throttleFull' | 'throttleCut' | 'fPitchDown' | 'fPitchUp' | 'fYawLeft' | 'fYawRight' | 'fRollLeft' | 'fRollRight'
  // full control
  | 'gPitchDown' | 'gPitchUp' | 'gYawLeft' | 'gYawRight' | 'gRollLeft' | 'gRollRight'
  | 'gFwd' | 'gBack' | 'gLeft' | 'gRight' | 'gUp' | 'gDown';

export type Bindings = Record<Action, string>;

export const DEFAULT_BINDINGS: Bindings = {
  toggleFlight: 'Space', toggleFull: 'KeyV', brake: 'KeyF', centerStick: 'KeyP', latch: 'CapsLock', toggleNavball: '', toggleHints: 'KeyH', quickSave: 'F5', quickLoad: 'F9', cameraMode: 'KeyX', devPanel: 'F2', board: 'KeyZ', altRef: 'KeyC', notebookWrite: 'Digit1', notebookRead: 'Digit2',
  // the two keys right of P: Ü and + on a German keyboard, [ and ] on an English one (the same codes)
  prevCraft: 'BracketLeft', nextCraft: 'BracketRight',
  map: 'KeyM', mapNext: 'Tab', target: 'KeyT', autopilot: 'KeyR', matchTarget: 'KeyG', navRef: 'KeyB', warpUp: 'Period', warpDown: 'Comma', alignNode: 'Enter',
  hFwd: 'KeyW', hBack: 'KeyS', hLeft: 'KeyA', hRight: 'KeyD', hUp: 'ShiftLeft', hDown: 'ControlLeft', hTurnLeft: 'KeyQ', hTurnRight: 'KeyE',
  fThrust: 'ShiftLeft', fReverse: 'ControlLeft', throttleFull: 'KeyY', throttleCut: 'KeyN', fPitchDown: 'KeyW', fPitchUp: 'KeyS', fYawLeft: 'KeyA', fYawRight: 'KeyD', fRollLeft: 'KeyQ', fRollRight: 'KeyE',
  gPitchDown: 'KeyW', gPitchUp: 'KeyS', gYawLeft: 'KeyA', gYawRight: 'KeyD', gRollLeft: 'KeyQ', gRollRight: 'KeyE',
  gFwd: 'KeyI', gBack: 'KeyK', gLeft: 'KeyJ', gRight: 'KeyL', gUp: 'KeyU', gDown: 'KeyO',
  aFwd: 'KeyW', aBack: 'KeyS', aLeft: 'KeyA', aRight: 'KeyD', aJump: 'Space', aUp: 'ShiftLeft', aDown: 'ControlLeft', aTurnLeft: 'KeyQ', aTurnRight: 'KeyE',
};

export const GROUPS: { title: string; actions: [Action, string][] }[] = [
  {
    title: 'Allgemein',
    actions: [
      ['toggleFlight', 'Abheben · Schweben ⇄ Flug'],
      ['toggleFull', 'Ganzkontrolle an/aus'],
      ['brake', 'Bremsen (relativ zum Planeten)'],
      ['board', 'Aussteigen (gelandet oder im All) · Einsteigen (nah am Schiff)'],
      ['prevCraft', 'Voriger Flugkörper (Schiffe und Astronauten draußen)'],
      ['nextCraft', 'Nächster Flugkörper'],
      ['cameraMode', 'Kamera: festgebunden → mitgeführt → Normalkamera → Freikamera · zu Fuß: 1. ⇄ 3. Person'],
      ['centerStick', 'Maus-Knüppel zentrieren'],
      ['latch', 'Gedrückte Tasten festhalten · allein: loslassen'],
      ['toggleNavball', 'Navball ein/aus (auch Knopf am Navball)'],
      ['toggleHints', 'Tastenhinweise auf/zu'],
      ['notebookWrite', 'Heft: Temperatur und Druck hier eintragen (Ort und Höhe)'],
      ['notebookRead', 'Heft: Seiten auf/zu'],
      ['quickSave', 'Schnellspeichern'],
      ['quickLoad', 'Schnellladen'],
      ['devPanel', 'Entwickler-Panel auf/zu (in den Einstellungen einschalten)'],
    ],
  },
  {
    title: 'Karte und Navigation',
    actions: [
      ['map', 'Karte auf/zu'],
      ['mapNext', 'Karte: nächster Körper in der Mitte'],
      ['target', 'Ziel wählen: Körper in der Bildmitte (Karte: in der Mitte) · nochmal: aufheben'],
      ['autopilot', 'Autopilot zum Ziel an/aus (geradeaus, ohne Bahnkräfte)'],
      ['matchTarget', 'Abgleich: relativ zum Ziel stehen bleiben (halten)'],
      ['navRef', 'Navball: Bezug Bahn ⇄ Ziel'],
      ['warpUp', 'Zeitraffer schneller (bis 4× auch mit Schub und in der Luft)'],
      ['warpDown', 'Zeitraffer langsamer'],
      ['alignNode', 'Aufs Manöver ausrichten an/aus (Knoten setzen: in der Karte auf die Bahn klicken, dann „Manöverknoten erstellen“)'],
    ],
  },
  {
    title: 'Schweben',
    actions: [
      ['hFwd', 'nach vorne'], ['hBack', 'nach hinten'], ['hLeft', 'nach links'], ['hRight', 'nach rechts'],
      ['hUp', 'steigen'], ['hDown', 'sinken'], ['hTurnLeft', 'drehen links'], ['hTurnRight', 'drehen rechts'],
    ],
  },
  {
    title: 'Flug',
    actions: [
      ['fThrust', 'Schubstufe hoch'], ['fReverse', 'Schubstufe runter (unter null: rückwärts)'], ['throttleFull', 'Schubstufe voll'], ['throttleCut', 'Schubstufe null'], ['fPitchDown', 'Nicken: Nase runter'], ['fPitchUp', 'Nicken: Nase hoch'],
      ['fYawLeft', 'Gieren links'], ['fYawRight', 'Gieren rechts'], ['fRollLeft', 'Rollen links'], ['fRollRight', 'Rollen rechts'],
    ],
  },
  {
    title: 'Ganzkontrolle',
    actions: [
      ['gPitchDown', 'Nicken: Nase runter'], ['gPitchUp', 'Nicken: Nase hoch'], ['gYawLeft', 'Gieren links'], ['gYawRight', 'Gieren rechts'],
      ['gRollLeft', 'Rollen links'], ['gRollRight', 'Rollen rechts'],
      ['gFwd', 'bewegen vorwärts'], ['gBack', 'bewegen rückwärts'], ['gLeft', 'bewegen links'], ['gRight', 'bewegen rechts'],
      ['gUp', 'bewegen hoch'], ['gDown', 'bewegen runter'],
    ],
  },
  {
    title: 'Zu Fuß',
    actions: [
      ['aFwd', 'vorwärts'], ['aBack', 'rückwärts'], ['aLeft', 'links'], ['aRight', 'rechts'], ['aJump', 'springen'],
      ['aUp', 'Jetpack hoch'], ['aDown', 'Jetpack runter'], ['aTurnLeft', 'drehen links'], ['aTurnRight', 'drehen rechts'],
    ],
  },
];

/** left and right Shift, Ctrl, Alt count as the same key */
export function normalizeCode(code: string): string {
  return code.replace(/^(Shift|Control|Alt|Meta)Right$/, '$1Left');
}

const NAMES: Record<string, string> = {
  Space: 'Leertaste', ShiftLeft: 'Shift', ControlLeft: 'Strg', AltLeft: 'Alt', MetaLeft: 'Cmd', Tab: 'Tab', Enter: 'Enter',
  Backspace: 'Rück', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', CapsLock: 'Feststell', Period: '.', Comma: ',',
};

/** what the letter and digit keys show on the player's keyboard (Z and Y swap on a German one) */
let layout: Map<string, string> | null = null;

/** asks the browser for the keyboard layout; where it cannot tell, names stay those of a US keyboard */
export async function loadKeyLayout(): Promise<void> {
  const kb = (navigator as Navigator & { keyboard?: { getLayoutMap?: () => Promise<Map<string, string>> } }).keyboard;
  try {
    if (kb?.getLayoutMap) layout = await kb.getLayoutMap();
  } catch {
    // not allowed here (an iframe, an old browser): keep the US names
  }
}

/** short readable name of a key code */
export function keyName(code: string): string {
  if (!code) return '–';
  if (NAMES[code]) return tr(NAMES[code]);
  const shown = layout?.get(code);
  if (shown && (code.startsWith('Key') || code.startsWith('Digit'))) return shown.toUpperCase();
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return tr('Num') + ' ' + code.slice(6);
  return code;
}

/** where an action works: two actions may share a key only if they never work at the same time */
export type Context = 'hover' | 'flight' | 'full' | 'foot';
const SHIP: Context[] = ['hover', 'flight', 'full'];
const ALL: Context[] = [...SHIP, 'foot'];
const SHIP_ONLY = new Set<Action>(['toggleFlight', 'toggleFull', 'brake', 'centerStick', 'autopilot', 'matchTarget', 'navRef', 'alignNode']);

export function contextsOf(a: Action): Context[] {
  if (/^h[A-Z]/.test(a)) return ['hover'];
  if (/^f[A-Z]/.test(a) || a === 'throttleFull' || a === 'throttleCut') return ['flight'];
  if (/^g[A-Z]/.test(a)) return ['full'];
  if (/^a[A-Z]/.test(a)) return ['foot'];
  return SHIP_ONLY.has(a) ? SHIP : ALL;
}

/** the action as the settings and the clash notes name it, in the current language */
export function labelOf(a: Action): string {
  for (const g of GROUPS) {
    const hit = g.actions.find(([x]) => x === a);
    if (hit) return `${tr(g.title)}: ${tr(hit[1])}`;
  }
  return a;
}

/** for each action, the others on the same key that work at the same time (unbound keys never clash) */
export function clashes(b: Bindings): Map<Action, Action[]> {
  const out = new Map<Action, Action[]>();
  const actions = Object.keys(b) as Action[];
  for (const a of actions) {
    if (!b[a]) continue;
    const ca = contextsOf(a);
    const with_ = actions.filter((o) => o !== a && b[o] && normalizeCode(b[o]) === normalizeCode(b[a]) && contextsOf(o).some((c) => ca.includes(c)));
    if (with_.length) out.set(a, with_);
  }
  return out;
}
