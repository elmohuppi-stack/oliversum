// Player settings, kept in localStorage.
import { DEFAULT_BINDINGS, type Bindings } from './input/bindings';
import type { PlanetSize } from './systems/standard';

export type InputMode = 'keyboard' | 'mouse';
/** off: no effects. fun: always. realistic: silent outside an atmosphere, except impacts. */
export type SoundMode = 'off' | 'fun' | 'realistic';

export interface Settings {
  inputMode: InputMode;
  /** mouse stick: pixels of mouse travel for full deflection */
  stickRange: number;
  /** mouse forward = nose up instead of the pilot's nose down */
  invertStick: boolean;
  sound: SoundMode;
  sfxVolume: number;
  music: boolean;
  musicVolume: number;
  bindings: Bindings;
  /** size of planets and orbits; changing it rebuilds the world */
  planetSize: PlanetSize;
  /** navball shown (bottom right) */
  showNavball: boolean;
  /** key hints unfolded next to the navball */
  showHints: boolean;
}

const KEY = 'oliversum.settings.v1';

export const defaultSettings = (): Settings => ({
  inputMode: 'keyboard',
  stickRange: 260,
  invertStick: false,
  sound: 'fun',
  sfxVolume: 0.7,
  music: true,
  musicVolume: 0.35,
  bindings: { ...DEFAULT_BINDINGS },
  planetSize: 'gross',
  showNavball: true,
  showHints: false,
});

export function loadSettings(): Settings {
  const d = defaultSettings();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return d;
    const s = JSON.parse(raw) as Partial<Settings>;
    return { ...d, ...s, bindings: { ...d.bindings, ...(s.bindings ?? {}) } };
  } catch {
    return d;
  }
}

export function saveSettings(s: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // private mode or full storage: settings just do not persist
  }
}
