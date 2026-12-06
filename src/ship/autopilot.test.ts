import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { standardSystem } from '../systems/standard';
import type { PlanetDef } from '../world/types';
import { Autopilot } from './autopilot';
import { basisQuat, noControls, spawnOnPad, step, type ShipState } from './flight';
import { FALKE } from './spec';

const DT = 1 / 120;

/** a ship in flight mode far out in the planet's sphere, nose pointing sideways */
function far(p: PlanetDef, dist: number, vel = new Vector3()): ShipState {
  const s = spawnOnPad(p, FALKE);
  s.pos.set(0, 0, dist);
  s.vel.copy(vel);
  s.rot.copy(basisQuat(new Vector3(0, 1, 0), new Vector3(1, 0, 0)));
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  return s;
}

/** flies the autopilot towards the planet's centre; returns whether it arrived and the time it took */
function fly(s: ShipState, p: PlanetDef, stop: number, maxTime = 400) {
  const ap = new Autopilot();
  const forward = new Vector3();
  for (let t = 0; t < maxTime; t += DT) {
    const c = noControls();
    forward.set(0, 0, 1).applyQuaternion(s.rot);
    const r = ap.step({ rel: s.pos.clone().negate(), relVel: s.vel, stop, forward }, FALKE, c);
    if (r === 'arrived') return { arrived: true, t };
    step(s, c, p, FALKE, DT);
    if (s.hull < 3) return { arrived: false, t };
  }
  return { arrived: false, t: maxTime };
}

describe('autopilot', () => {
  for (const size of ['klein', 'gross'] as const) {
    it(`brings the ship to a stop in front of the planet (${size})`, () => {
      const p = standardSystem(size).bodies[3].def;
      const stop = p.radius * 1.6;
      const s = far(p, p.soi * 0.9);
      const { arrived } = fly(s, p, stop);
      expect(arrived).toBe(true);
      expect(s.hull).toBe(3);
      expect(Math.abs(s.pos.length() - stop)).toBeLessThan(stop * 0.2);
      expect(s.vel.length()).toBeLessThan(3);
    });
  }

  it('steers out sideways speed while burning and braking', () => {
    const p = standardSystem('klein').bodies[3].def;
    const stop = p.radius * 1.6;
    const s = far(p, p.soi * 0.9, new Vector3(40, 0, -10));
    const { arrived } = fly(s, p, stop);
    expect(arrived).toBe(true);
    expect(s.vel.length()).toBeLessThan(3);
  });
});
