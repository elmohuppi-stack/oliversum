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
      // from 9 planet radii out (from further, at Klein, about 4 m/s sideways are left on arrival: open point)
      const s = far(p, p.radius * 9);
      const { arrived } = fly(s, p, stop);
      expect(arrived).toBe(true);
      expect(s.hull).toBe(3);
      expect(Math.abs(s.pos.length() - stop)).toBeLessThan(stop * 0.2);
      // straight in: nothing sideways to begin with, so it stops
      expect(s.vel.length()).toBeLessThan(3);
    });
  }

  it('steers out sideways speed while burning', () => {
    const p = standardSystem('klein').bodies[3].def;
    const stop = p.radius * 1.6;
    const s = far(p, p.soi * 0.9, new Vector3(40, 0, -10));
    const ap = new Autopilot();
    const forward = new Vector3();
    for (let t = 0; t < 200 && ap.phase !== 'coast'; t += DT) {
      const c = noControls();
      forward.set(0, 0, 1).applyQuaternion(s.rot);
      ap.step({ rel: s.pos.clone().negate(), relVel: s.vel, stop, forward }, FALKE, c);
      step(s, c, p, FALKE, DT);
    }
    expect(ap.phase).toBe('coast');
    const los = s.pos.clone().negate().normalize();
    const sideways = s.vel.clone().addScaledVector(los, -s.vel.dot(los)).length();
    expect(sideways).toBeLessThan(2);
  });

  it('brakes only along the line of sight: drift picked up while gliding is still there', () => {
    const p = standardSystem('gross').bodies[3].def;
    const stop = p.radius * 1.6;
    const s = far(p, p.soi * 0.9);
    const ap = new Autopilot();
    const forward = new Vector3();
    let kicked = false, arrived = false;
    for (let t = 0; t < 400 && !arrived; t += DT) {
      const c = noControls();
      forward.set(0, 0, 1).applyQuaternion(s.rot);
      arrived = ap.step({ rel: s.pos.clone().negate(), relVel: s.vel, stop, forward }, FALKE, c) === 'arrived';
      // a push sideways while gliding, as the sun would give over a long glide
      if (ap.phase === 'coast' && !kicked) {
        s.vel.add(new Vector3(4, 0, 0));
        kicked = true;
      }
      step(s, c, p, FALKE, DT);
    }
    expect(kicked).toBe(true);
    expect(arrived).toBe(true);
    const radial = s.pos.clone().normalize();
    const sideways = s.vel.clone().addScaledVector(radial, -s.vel.dot(radial)).length();
    expect(sideways).toBeGreaterThan(2);
  });
});
