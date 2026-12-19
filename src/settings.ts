// Player settings, kept in localStorage.
import { DEFAULT_BINDINGS, type Bindings } from './input/bindings';
import type { PlanetSize } from './systems/standard';
import { worldKey } from './world/epoch';
import { CAMERA_MODES, type CameraMode } from './view/camera';
import type { FootView } from './view/foot-camera';

export type InputMode = 'keyboard' | 'mouse' | 'touch';
/** how much the graphics cost: high (sharp, glow, shadows), medium, low (for weaker phones) */
export type Graphics = 'high' | 'medium' | 'low';
/** off: no effects. fun: always. realistic: silent outside an atmosphere, except impacts. */
export type SoundMode = 'off' | 'fun' | 'realistic';

export interface Settings {
  inputMode: InputMode;
  graphics: Graphics;
  /** gloss on metal and water, the sun's glare and the comet's tail; off: everything matte (cheaper) */
  gloss: boolean;
  /** the cloud deck; off by default since 0.6.60 (they are nice, but still a little buggy) */
  clouds: boolean;
  /** mouse stick: pixels of mouse travel for full deflection */
  stickRange: number;
  /** mouse forward = nose up instead of the pilot's nose down */
  invertStick: boolean;
  /** mouse stick sideways turned round: mouse right rolls (and in hover turns) left */
  invertStickX: boolean;
  /** camera movement with the mouse turned round, left-right and up-down (every camera and the map) */
  invertLookX: boolean;
  invertLookY: boolean;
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
  /** chase camera: fixed to the ship, following it, or free */
  cameraMode: CameraMode;
  /** on foot: through the helmet or from behind */
  footView: FootView;
  /** the developer panel (system as data, generator) opens with its key */
  devPanel: boolean;
  /** the tank can run dry; off: endless fuel */
  limitedFuel: boolean;
  /** the crew of a destroyed ship is missing and comes back to the base after a while; off: never */
  missingReturn: boolean;
  /** after an emergency call or a loss straight a new round with the same ship, without the menu */
  autoRetry: boolean;
  /** the namer mode: only bodies one knows carry a name, all others show a question mark (E, 8.12.2026) */
  naming: boolean;
}

const KEY = worldKey('settings.v1');

export const defaultSettings = (): Settings => ({
  // phones and tablets start with the touch controls and medium graphics
  inputMode: coarse() ? 'touch' : 'keyboard',
  graphics: coarse() ? 'medium' : 'high',
  gloss: true,
  clouds: false,
  stickRange: 260,
  invertStick: false,
  invertStickX: false,
  invertLookX: false,
  invertLookY: false,
  sound: 'fun',
  sfxVolume: 0.7,
  music: true,
  musicVolume: 0.35,
  bindings: { ...DEFAULT_BINDINGS },
  planetSize: 'kopernikus',
  showNavball: true,
  showHints: false,
  cameraMode: 'chase',
  footView: 'third',
  devPanel: false,
  limitedFuel: true,
  missingReturn: true,
  autoRetry: false,
  naming: false,
});

const coarse = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

export function loadSettings(): Settings {
  const d = defaultSettings();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return d;
    const s = JSON.parse(raw) as Partial<Settings>;
    // X used to centre the mouse stick; now it switches the camera
    if (s.bindings && s.bindings.centerStick === 'KeyX' && !s.bindings.cameraMode) s.bindings.centerStick = 'KeyP';
    // the throttle level (7.12.2026): N cuts it, Y sets it full; the emergency call and the navball
    // went to buttons and lost their keys (one can still bind them)
    if (s.bindings && !s.bindings.throttleCut) {
      if (s.bindings.rescue === 'KeyN') s.bindings.rescue = '';
      if (s.bindings.toggleNavball === 'KeyC') s.bindings.toggleNavball = '';
    }
    if (s.footView !== 'first' && s.footView !== 'third') delete s.footView;
    if (s.graphics !== 'high' && s.graphics !== 'medium' && s.graphics !== 'low') delete s.graphics;
    // the old free camera is the normal camera now (7.12.2026); 'free' is no mode any more
    if ((s.cameraMode as string) === 'free') s.cameraMode = 'normal';
    if (!CAMERA_MODES.includes(s.cameraMode as CameraMode)) delete s.cameraMode;
    // the size "Test" became "Kopernikus" (8.12.2026)
    if ((s.planetSize as string) === 'test') s.planetSize = 'kopernikus';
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
