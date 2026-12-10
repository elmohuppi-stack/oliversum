// Flaps on wings, canards and fins turn the ship for free, as strong as the air streaming past. The RCS
// button switches the small thrusters off: then nothing turns the ship in space.
import { describe, expect, it } from 'vitest';
import { allPlanets, gruenhafen } from '../systems/standard';
import { noControls, spawnOnPad, step, type ShipState } from './flight';
import { FALKE } from './spec';
import type { PlanetDef } from '../world/types';

const DT = 1 / 120;

/** a ship flying level: in empty space (frost, outside its pull) or 300 m over Grünhafen's pad, at speed */
function flying(space: boolean, speed: number): { s: ShipState; p: PlanetDef } {
  const p = space ? allPlanets('gross').find((q) => q.id === 'frost')! : gruenhafen('gross');
  const s = spawnOnPad(p, FALKE);
  if (space) s.pos.set(0, 1e6, 0);
  else s.pos.setLength(s.pos.length() + 300);
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  s.nacelle = 0;
  s.vel.set(0, 0, speed).applyQuaternion(s.rot);
  return { s, p: space ? { ...p, soi: 1 } : p };
}

/** pitch for half a second; returns the spin reached (rad/s) and the fuel used (kg) */
function pitch(s: ShipState, p: PlanetDef) {
  const c = noControls();
  c.turn.x = 1;
  const fuel = s.fuel;
  for (let i = 0; i < 60; i++) step(s, c, p, FALKE, DT);
  return { spin: s.spin.length(), used: fuel - s.fuel };
}

describe('flaps and RCS', () => {
  it('in space with RCS off nothing turns, and nothing is burnt', () => {
    const { s, p } = flying(true, 100);
    s.rcsOn = false;
    const r = pitch(s, p);
    expect(r.spin).toBe(0);
    expect(r.used).toBe(0);
    expect(s.flaps.length()).toBe(0);
  });

  it('in space with RCS on the thrusters turn and burn fuel', () => {
    const { s, p } = flying(true, 100);
    const r = pitch(s, p);
    expect(r.spin).toBeGreaterThan(0.5);
    expect(r.used).toBeGreaterThan(0);
  });

  it('fast in the air the flaps turn as well as the thrusters, for free, with RCS on or off', () => {
    for (const on of [true, false]) {
      const { s, p } = flying(false, 100);
      s.rcsOn = on;
      const r = pitch(s, p);
      expect(r.spin).toBeGreaterThan(0.5);
      expect(r.used).toBe(0);
      expect(s.flaps.x).toBeLessThan(-0.5);
    }
  });

  it('slow in the air the flaps are weak: with RCS off the ship turns slowly, with RCS on the thrusters help', () => {
    // 18 m/s: in the ASR air (2.7 times the design density, 10.12.2026) that is the dynamic pressure 30 m/s had before
    const off = flying(false, 18);
    off.s.rcsOn = false;
    const slow = pitch(off.s, off.p);
    const on = flying(false, 18);
    const fast = pitch(on.s, on.p);
    expect(slow.used).toBe(0);
    expect(slow.spin).toBeGreaterThan(0.02);
    expect(slow.spin).toBeLessThan(fast.spin / 3);
    expect(fast.used).toBeGreaterThan(0);
  });

  it('with an empty tank the flaps still steer', () => {
    const { s, p } = flying(false, 100);
    s.fuel = 0;
    expect(pitch(s, p).spin).toBeGreaterThan(0.5);
  });

  it('hovering with RCS off, the engines still hold the attitude and breathe air', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    s.pos.setLength(s.pos.length() + 20);
    s.mode = 'hover';
    s.asleep = false;
    s.gearContact.fill(false);
    s.rcsOn = false;
    s.rot.multiply(s.rot.clone().setFromAxisAngle(s.pos.clone().set(1, 0, 0), 0.2)).normalize();
    const c = noControls();
    for (let i = 0; i < 120 * 4; i++) step(s, c, p, FALKE, DT);
    const up = s.pos.clone().normalize();
    expect(s.pos.clone().set(0, 1, 0).applyQuaternion(s.rot).angleTo(up)).toBeLessThan(0.05);
    expect(s.airShare).toBeGreaterThan(0.95);
  });
});
