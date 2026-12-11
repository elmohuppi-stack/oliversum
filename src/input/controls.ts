// Turns pressed keys and the mouse stick into ship controls, depending on the ship's mode.
import { clamp } from '../world/noise';
import type { Controls, FlyMode, Mode } from '../ship/flight';
import type { VehicleKind } from '../ship/spec';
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
export function readControls(mode: Mode, isDown: (code: string) => boolean, b: Bindings, stick: Stick | null, invert: boolean, c: Controls, invertX = false, touch: TouchSticks | null = null): Controls {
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
  if (touch) addTouch(mode, touch, invert, invertX, c);
  return c;
}

/** the two touch sticks (y + = pulled down) */
export interface TouchSticks {
  left: Stick;
  right: Stick;
}

/**
 * The touch sticks on top of the keys. Hover and landed like a drone (mode 2): left turns and climbs, right
 * moves sideways and forward. Flight: right is the pilot's stick (pitch, roll), left yaws (its up and down is
 * the throttle, read by the caller). Full control: right pitches and rolls, left yaws and moves forward and
 * back (sideways, up and down are buttons): all three turns on the sticks, to point the ship anywhere.
 */
function addTouch(mode: Mode, t: TouchSticks, invert: boolean, invertX: boolean, c: Controls) {
  const lx = dead(t.left.x), ly = dead(t.left.y), rx = dead(t.right.x), ry = dead(t.right.y);
  const px = rx * (invertX ? -1 : 1), py = ry * (invert ? -1 : 1);
  if (mode === 'hover' || mode === 'landed') {
    c.move.x = clamp(c.move.x + rx, -1, 1);
    c.move.y = clamp(c.move.y - ly, -1, 1);
    c.move.z = clamp(c.move.z - ry, -1, 1);
    c.turn.y = clamp(c.turn.y + lx, -1, 1);
  } else if (mode === 'flight') {
    c.turn.x = clamp(c.turn.x + py, -1, 1);
    c.turn.y = clamp(c.turn.y + lx, -1, 1);
    c.turn.z = clamp(c.turn.z + px, -1, 1);
  } else {
    c.turn.x = clamp(c.turn.x + py, -1, 1);
    c.turn.y = clamp(c.turn.y + lx, -1, 1);
    c.turn.z = clamp(c.turn.z + px, -1, 1);
    c.move.z = clamp(c.move.z - ly, -1, 1);
  }
}

/** the mode a mode key asks for, or null */
export function modeRequest(mode: Mode, toggleFlight: boolean, toggleFull: boolean, lastFly: FlyMode): FlyMode | null {
  if (toggleFull) return mode === 'full' ? (lastFly === 'full' ? 'hover' : lastFly) : 'full';
  // from the ground Space means rolling (flight mode on the wheels); lifting off straight up is the up key
  if (toggleFlight) return mode === 'flight' ? 'hover' : mode === 'full' ? 'hover' : 'flight';
  return null;
}

/** short key hint for the HUD */
export function hintFor(mode: Mode, b: Bindings, mouse: boolean, name: (code: string) => string, kind: VehicleKind = 'falke'): string {
  const n = (a: Action) => name(b[a]);
  const pair = (a: Action, z: Action) => `${n(a)}/${n(z)}`;
  // the slow vehicles (11.12.2026): only the keys they use
  const out = `${n('cameraMode')} Kamera · ${n('map')} Karte · ${n('board')} aussteigen`;
  if (kind === 'auto')
    return `${pair('fThrust', 'fReverse')} Gas mehr/weniger · ${n('throttleCut')} Gas weg · ${pair('fYawLeft', 'fYawRight')} lenken · ${n('brake')} bremsen · ${out}`;
  if (kind === 'flieger')
    return `${pair('fThrust', 'fReverse')} Motor · ${n('throttleFull')} voll · ${n('throttleCut')} aus · ${pair('fPitchDown', 'fPitchUp')} nicken · ${pair('fYawLeft', 'fYawRight')} Seitenruder/lenken · ${pair('fRollLeft', 'fRollRight')} rollen · ${n('brake')} bremsen · ${out}`;
  if (kind === 'ballon')
    return `${pair('hUp', 'hDown')} Brenner: steigen/sinken · ohne Taste Höhe halten · ${pair('hTurnLeft', 'hTurnRight')} Korb drehen · der Wind trägt dich · ${out}`;
  const nav = `${n('target')} Ziel · ${n('autopilot')} Autopilot (ohne Ziel in der Luft: Kurs halten) · ${n('matchTarget')} Abgleich · ${n('warpDown')} ${n('warpUp')} Zeit · ${n('map')} Karte (Klick auf die Bahn, dann „erstellen“: Manöver) · ${n('alignNode')} aufs Manöver ausrichten · ${n('cameraMode')} Kamera`;
  const general = `${n('toggleFlight')} ${mode === 'flight' ? 'Schweben' : mode === 'landed' ? 'Abheben' : 'Flug'} · ${n('toggleFull')} Ganzkontrolle · ${n('brake')} bremsen · ${n('board')} aussteigen (im All) · ${nav}`;
  if (mode === 'landed') return `${n('hUp')} senkrecht abheben · ${n('toggleFlight')} rollen · ${n('toggleFull')} Ganzkontrolle · ${n('target')} Ziel · ${n('warpDown')} ${n('warpUp')} Zeit · ${n('map')} Karte · ${n('board')} aussteigen`;
  if (mode === 'hover')
    return `${n('hFwd')}${n('hLeft')}${n('hBack')}${n('hRight')} bewegen · ${pair('hUp', 'hDown')} hoch/runter · ${pair('hTurnLeft', 'hTurnRight')} drehen${mouse ? ' · Maus drehen/vor' : ''} · ${general}`;
  if (mode === 'flight')
    return `${pair('fThrust', 'fReverse')} Schubstufe · ${n('throttleFull')} voll · ${n('throttleCut')} null · ${pair('fPitchDown', 'fPitchUp')} nicken · ${pair('fYawLeft', 'fYawRight')} gieren · ${pair('fRollLeft', 'fRollRight')} rollen${mouse ? ' · Maus Knüppel' : ''} · ${general}`;
  return `${n('gPitchDown')}${n('gYawLeft')}${n('gPitchUp')}${n('gYawRight')}${n('gRollLeft')}${n('gRollRight')} drehen · ${n('gFwd')}${n('gLeft')}${n('gBack')}${n('gRight')}${n('gUp')}${n('gDown')} bewegen · ${general}`;
}
