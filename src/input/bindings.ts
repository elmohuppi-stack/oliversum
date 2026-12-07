// Every action the player can bind to a key, grouped for the settings menu.

export type Action =
  // general
  | 'toggleFlight' | 'toggleFull' | 'brake' | 'rescue' | 'centerStick' | 'latch' | 'toggleNavball' | 'toggleHints' | 'quickSave' | 'quickLoad' | 'cameraMode' | 'devPanel'
  // map and navigation
  | 'map' | 'mapNext' | 'target' | 'autopilot' | 'matchTarget' | 'navRef' | 'warpUp' | 'warpDown' | 'alignNode'
  // hover
  | 'hFwd' | 'hBack' | 'hLeft' | 'hRight' | 'hUp' | 'hDown' | 'hTurnLeft' | 'hTurnRight'
  // flight
  | 'fThrust' | 'fReverse' | 'fPitchDown' | 'fPitchUp' | 'fYawLeft' | 'fYawRight' | 'fRollLeft' | 'fRollRight'
  // full control
  | 'gPitchDown' | 'gPitchUp' | 'gYawLeft' | 'gYawRight' | 'gRollLeft' | 'gRollRight'
  | 'gFwd' | 'gBack' | 'gLeft' | 'gRight' | 'gUp' | 'gDown';

export type Bindings = Record<Action, string>;

export const DEFAULT_BINDINGS: Bindings = {
  toggleFlight: 'Space', toggleFull: 'KeyV', brake: 'KeyF', rescue: 'KeyN', centerStick: 'KeyP', latch: 'CapsLock', toggleNavball: 'KeyC', toggleHints: 'KeyH', quickSave: 'F5', quickLoad: 'F9', cameraMode: 'KeyX', devPanel: 'F2',
  map: 'KeyM', mapNext: 'Tab', target: 'KeyT', autopilot: 'KeyR', matchTarget: 'KeyG', navRef: 'KeyB', warpUp: 'Period', warpDown: 'Comma', alignNode: 'Enter',
  hFwd: 'KeyW', hBack: 'KeyS', hLeft: 'KeyA', hRight: 'KeyD', hUp: 'ShiftLeft', hDown: 'ControlLeft', hTurnLeft: 'KeyQ', hTurnRight: 'KeyE',
  fThrust: 'ShiftLeft', fReverse: 'ControlLeft', fPitchDown: 'KeyW', fPitchUp: 'KeyS', fYawLeft: 'KeyA', fYawRight: 'KeyD', fRollLeft: 'KeyQ', fRollRight: 'KeyE',
  gPitchDown: 'KeyW', gPitchUp: 'KeyS', gYawLeft: 'KeyA', gYawRight: 'KeyD', gRollLeft: 'KeyQ', gRollRight: 'KeyE',
  gFwd: 'KeyI', gBack: 'KeyK', gLeft: 'KeyJ', gRight: 'KeyL', gUp: 'KeyU', gDown: 'KeyO',
};

export const GROUPS: { title: string; actions: [Action, string][] }[] = [
  {
    title: 'Allgemein',
    actions: [
      ['toggleFlight', 'Abheben · Schweben ⇄ Flug'],
      ['toggleFull', 'Ganzkontrolle an/aus'],
      ['brake', 'Bremsen (relativ zum Planeten)'],
      ['rescue', 'Notruf: zurück zum Landeplatz'],
      ['cameraMode', 'Kamera: festgebunden → mitgeführt → frei'],
      ['centerStick', 'Maus-Knüppel zentrieren'],
      ['latch', 'Gedrückte Tasten festhalten · allein: loslassen'],
      ['toggleNavball', 'Navball ein/aus'],
      ['toggleHints', 'Tastenhinweise auf/zu'],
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
      ['warpUp', 'Zeitraffer schneller (nur ohne Schub)'],
      ['warpDown', 'Zeitraffer langsamer'],
      ['alignNode', 'Aufs Manöver ausrichten an/aus (Knoten setzen: Klick auf die Bahn in der Karte)'],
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
      ['fThrust', 'Schub vorwärts'], ['fReverse', 'Schub rückwärts'], ['fPitchDown', 'Nicken: Nase runter'], ['fPitchUp', 'Nicken: Nase hoch'],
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
];

/** left and right Shift, Ctrl, Alt count as the same key */
export function normalizeCode(code: string): string {
  return code.replace(/^(Shift|Control|Alt|Meta)Right$/, '$1Left');
}

const NAMES: Record<string, string> = {
  Space: 'Leertaste', ShiftLeft: 'Shift', ControlLeft: 'Strg', AltLeft: 'Alt', MetaLeft: 'Cmd', Tab: 'Tab', Enter: 'Enter',
  Backspace: 'Rück', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', CapsLock: 'Feststell', Period: '.', Comma: ',',
};

/** short readable name of a key code */
export function keyName(code: string): string {
  if (NAMES[code]) return NAMES[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}
