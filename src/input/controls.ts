// Turns pressed keys and the mouse stick into ship controls, depending on the ship's mode.
import { clamp } from '../world/noise';
import type { Controls, FlyMode, Mode } from '../ship/flight';
import type { Action, Bindings } from './bindings';

export interface Stick {
  x: number;
  /** + = pulled back */
  y: number;
}

const DEAD = 0.06;
const dead = (v: number) => (Math.abs(v) < DEAD ? 0 : (v - Math.sign(v) * DEAD) / (1 - DEAD));

/**
 * Fills c from the keys (and the mouse stick, if given).
 * Hover / landed: keys move the ship, the stick turns it (x) and moves it forward and back (y).
 * Flight and full control: the stick is a pilot's stick, x rolls, pulling back raises the nose.
 * The throttle stays 0 here: in flight it is the ship's set level, stepped by the caller.
 */
export function readControls(mode: Mode, isDown: (code: string) => boolean, b: Bindings, stick: Stick | null, invert: boolean, c: Controls, invertX = false): Controls {
  const k = (a: Action) => (isDown(b[a]) ? 1 : 0);
  const sx = stick ? dead(stick.x) * (invertX ? -1 : 1) : 0;
  const sy = stick ? dead(stick.y) * (invert ? -1 : 1) : 0;
  c.move.set(0, 0, 0);
  c.turn.set(0, 0, 0);
  c.throttle = 0;
  c.match = k('brake') === 1;
  c.matchVel.set(0, 0, 0);
  c.aim = null;
  c.aimUp = null;
  if (mode === 'hover' || mode === 'landed') {
    c.move.set(k('hRight') - k('hLeft'), k('hUp') - k('hDown'), clamp(k('hFwd') - k('hBack') - sy, -1, 1));
    c.turn.y = clamp(k('hTurnRight') - k('hTurnLeft') + sx, -1, 1);
  } else if (mode === 'flight') {
    // the throttle is a set level that stays (src/input/throttle.ts); the caller fills it in
    c.turn.set(
      clamp(k('fPitchUp') - k('fPitchDown') + sy, -1, 1),
      k('fYawRight') - k('fYawLeft'),
      clamp(k('fRollRight') - k('fRollLeft') + sx, -1, 1),
    );
  } else {
    c.move.set(k('gRight') - k('gLeft'), k('gUp') - k('gDown'), k('gFwd') - k('gBack'));
    c.turn.set(
      clamp(k('gPitchUp') - k('gPitchDown') + sy, -1, 1),
      k('gYawRight') - k('gYawLeft'),
      clamp(k('gRollRight') - k('gRollLeft') + sx, -1, 1),
    );
  }
  return c;
}

/** the mode a mode key asks for, or null */
export function modeRequest(mode: Mode, toggleFlight: boolean, toggleFull: boolean, lastFly: FlyMode): FlyMode | null {
  if (toggleFull) return mode === 'full' ? (lastFly === 'full' ? 'hover' : lastFly) : 'full';
  // from the ground Space means rolling (flight mode on the wheels); lifting off straight up is the up key
  if (toggleFlight) return mode === 'flight' ? 'hover' : mode === 'full' ? 'hover' : 'flight';
  return null;
}

/** short key hint for the HUD */
export function hintFor(mode: Mode, b: Bindings, mouse: boolean, name: (code: string) => string): string {
  const n = (a: Action) => name(b[a]);
  const pair = (a: Action, z: Action) => `${n(a)}/${n(z)}`;
  const nav = `${n('target')} Ziel · ${n('autopilot')} Autopilot (ohne Ziel in der Luft: Kurs halten) · ${n('matchTarget')} Abgleich · ${n('warpDown')} ${n('warpUp')} Zeit · ${n('map')} Karte (Klick auf die Bahn, dann „erstellen“: Manöver) · ${n('alignNode')} aufs Manöver ausrichten · ${n('cameraMode')} Kamera`;
  const general = `${n('toggleFlight')} ${mode === 'flight' ? 'Schweben' : mode === 'landed' ? 'Abheben' : 'Flug'} · ${n('toggleFull')} Ganzkontrolle · ${n('brake')} bremsen · ${n('board')} aussteigen (im All) · ${nav}`;
  if (mode === 'landed') return `${n('hUp')} senkrecht abheben · ${n('toggleFlight')} rollen · ${n('toggleFull')} Ganzkontrolle · ${n('target')} Ziel · ${n('warpDown')} ${n('warpUp')} Zeit · ${n('map')} Karte · ${n('board')} aussteigen`;
  if (mode === 'hover')
    return `${n('hFwd')}${n('hLeft')}${n('hBack')}${n('hRight')} bewegen · ${pair('hUp', 'hDown')} hoch/runter · ${pair('hTurnLeft', 'hTurnRight')} drehen${mouse ? ' · Maus drehen/vor' : ''} · ${general}`;
  if (mode === 'flight')
    return `${pair('fThrust', 'fReverse')} Schubstufe · ${n('throttleFull')} voll · ${n('throttleCut')} null · ${pair('fPitchDown', 'fPitchUp')} nicken · ${pair('fYawLeft', 'fYawRight')} gieren · ${pair('fRollLeft', 'fRollRight')} rollen${mouse ? ' · Maus Knüppel' : ''} · ${general}`;
  return `${n('gPitchDown')}${n('gYawLeft')}${n('gPitchUp')}${n('gYawRight')}${n('gRollLeft')}${n('gRollRight')} drehen · ${n('gFwd')}${n('gLeft')}${n('gBack')}${n('gRight')}${n('gUp')}${n('gDown')} bewegen · ${general}`;
}
