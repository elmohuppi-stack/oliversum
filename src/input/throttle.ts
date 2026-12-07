// The throttle as in KSP: a set level that stays. The up and down keys move it, one key sets it full,
// one cuts it. Below zero it pushes backwards (the engines swivel round); going through zero it stops
// there once, and only a new press carries on, so nobody slides into reverse by accident.
import { clamp } from '../world/noise';

/** how fast held keys move the level, per second (0 to 100 % in a second) */
export const THROTTLE_RATE = 1;

export interface ThrottleKeys {
  up: boolean;
  down: boolean;
  full: boolean;
  cut: boolean;
}

export interface ThrottleState {
  /** −1 (full reverse) … 1 (full forward) */
  level: number;
  /** stopped at zero while a key is held: wait for it to be let go */
  held: boolean;
}

export const newThrottle = (): ThrottleState => ({ level: 0, held: false });

/** moves the level by the keys held for dt seconds */
export function stepThrottle(t: ThrottleState, k: ThrottleKeys, dt: number): ThrottleState {
  if (k.cut) {
    t.level = 0;
    t.held = k.up || k.down;
    return t;
  }
  if (k.full) {
    t.level = 1;
    return t;
  }
  const dir = (k.up ? 1 : 0) - (k.down ? 1 : 0);
  if (dir === 0) {
    t.held = false;
    return t;
  }
  if (t.held) return t;
  const next = clamp(t.level + dir * THROTTLE_RATE * dt, -1, 1);
  // crossing zero: stop on it
  if ((t.level > 0 && next <= 0) || (t.level < 0 && next >= 0)) {
    t.level = 0;
    t.held = true;
    return t;
  }
  t.level = next;
  return t;
}
