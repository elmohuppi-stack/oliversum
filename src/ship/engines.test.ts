// The two big engines swivel all the way round, at their own pace; the small thrusters bridge the gap and
// push sideways. Only the big engines breathe air.
import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { allPlanets, gruenhafen } from '../systems/standard';
import { angleDiff, NACELLE_RATE, noControls, spawnOnPad, step, type Controls, type ShipState } from './flight';
import { FALKE } from './spec';
import type { PlanetDef } from '../world/types';

const DT = 1 / 120;

/** a ship in flight: in empty space (frost, outside its pull) or 300 m over the pad */
function flying(p: PlanetDef, space: boolean): { s: ShipState; p: PlanetDef } {
  const s = spawnOnPad(p, FALKE);
  if (space) s.pos.set(0, 1e6, 0);
  else s.pos.setLength(s.pos.length() + 300);
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  return { s, p: space ? { ...p, soi: 1 } : p };
}

/** thrust in the ship frame */
const local = (s: ShipState) => s.thrust.clone().applyQuaternion(s.rot.clone().invert());

const run = (s: ShipState, c: Controls, p: PlanetDef, seconds: number, each?: () => void) => {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    step(s, c, p, FALKE, DT, [], { infiniteFuel: true });
    each?.();
  }
};

const frost = () => allPlanets('gross').find((p) => p.id === 'frost')!;

describe('engines', () => {
  it('reverse: the thrusters brake at once, then the engines swivel round and take over', () => {
    const { s, p } = flying(frost(), true);
    s.nacelle = 0;
    const c = noControls();
    c.throttle = -1;
    run(s, c, p, 0.05);
    expect(local(s).z).toBeCloseTo(-FALKE.rcsAccel, 0);
    expect(s.engine).toBe(0);
    run(s, c, p, 1.1);
    expect(Math.abs(angleDiff(s.nacelle, Math.PI))).toBeLessThan(0.01);
    expect(local(s).z).toBeCloseTo(-FALKE.mainAccel, 1);
    expect(s.engine).toBeCloseTo(1, 2);
    expect(s.rcs.length()).toBeLessThan(0.01);
  });

  it('the swivel never jumps, also from forward to down and up again', () => {
    const { s, p } = flying(frost(), true);
    s.mode = 'full';
    s.nacelle = 0;
    const c = noControls();
    let last = s.nacelle, worst = 0;
    const watch = () => {
      worst = Math.max(worst, Math.abs(angleDiff(s.nacelle, last)));
      last = s.nacelle;
    };
    for (const [y, z] of [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1]]) {
      c.move.set(0, y, z);
      run(s, c, p, 1.2, watch);
      // up and down push with the hover force, forward and back with the main engine's
      expect(Math.abs(angleDiff(s.nacelle, Math.atan2(y * FALKE.hoverAccel, z * FALKE.mainAccel)))).toBeLessThan(0.01);
    }
    expect(worst).toBeLessThanOrEqual(NACELLE_RATE * DT + 1e-9);
    // without a wish in full control the engines stay where they are
    c.move.set(0, 0, 0);
    const held = s.nacelle;
    run(s, c, p, 0.5);
    expect(s.nacelle).toBe(held);
  });

  it('turned round, reverse breathes air like forward thrust; sideways stays rocket', () => {
    const fwd = flying(gruenhafen('gross'), false);
    fwd.s.nacelle = 0;
    const f = noControls();
    f.throttle = 1;
    run(fwd.s, f, fwd.p, 0.2);
    const { s, p } = flying(gruenhafen('gross'), false);
    s.nacelle = Math.PI;
    const c = noControls();
    c.throttle = -1;
    run(s, c, p, 0.2);
    expect(fwd.s.airShare).toBeGreaterThan(0.4);
    expect(s.airShare).toBeCloseTo(fwd.s.airShare, 2);

    s.mode = 'full';
    c.throttle = 0;
    c.move.set(1, 0, 0);
    run(s, c, p, 0.2);
    expect(s.airShare).toBe(0);
    expect(Math.abs(s.rcs.x)).toBeCloseTo(FALKE.rcsAccel, 0);
    expect(s.engine).toBe(0);
  });

  it('in full control the engines push straight up with the hover force once turned', () => {
    const { s, p } = flying(frost(), true);
    s.mode = 'full';
    s.nacelle = 0;
    const c = noControls();
    c.move.set(0, 1, 0);
    run(s, c, p, 0.7);
    const t = local(s);
    expect(t.y).toBeCloseTo(FALKE.hoverAccel, 1);
    expect(new Vector3(t.x, 0, t.z).length()).toBeLessThan(0.01);
  });

  it('hovering, the engines point up; landed they stand down', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    expect(s.nacelle).toBeCloseTo(Math.PI / 2, 5);
  });
});
