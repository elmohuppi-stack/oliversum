// The slow vehicles (11.12.2026, first test versions): the car rolls and steers, the early plane takes off from
// the runway, the balloon rises with the burner, holds its height and drifts with the wind.
import { Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { groundRadius } from '../physics/ground';
import { standardSystem } from '../systems/standard';
import type { PlanetDef } from '../world/types';
import { noControls, spawnAt, spawnOnPad, step, type Controls, type ShipEvent, type ShipState } from './flight';
import { AUTO, BALLON, FLIEGER, type ShipSpec } from './spec';
import { surfaceVel, toBody } from '../physics/spin';

const DT = 1 / 120;
let P: PlanetDef;
beforeAll(() => {
  P = standardSystem('welt2').bodies[0].def; // the only world the game plays
});

function run(s: ShipState, spec: ShipSpec, seconds: number, setup: (c: Controls, t: number) => void, t0 = 0): ShipEvent[] {
  const all: ShipEvent[] = [];
  for (let t = 0; t < seconds; t += DT) {
    const c = noControls();
    setup(c, t);
    all.push(...step(s, c, P, spec, DT, [], { time: t0 + t }));
  }
  return all;
}

/** at the start of the runway, nose along it */
function onRunway(spec: ShipSpec): ShipState {
  const rw = P.runway!;
  const c = new Vector3(rw.center.x, rw.center.y, rw.center.z), al = new Vector3(rw.along.x, rw.along.y, rw.along.z);
  const d = c.addScaledVector(al, -Math.tan((rw.length / 2 - 30) / P.radius)).normalize();
  return spawnAt(P, spec, d, al);
}

const height = (s: ShipState) => {
  const d = toBody(P, s.pos.clone()).normalize();
  return toBody(P, s.pos.clone()).length() - groundRadius(P, d);
};

describe('car', () => {
  it('rolls up to about its top speed and stays on its wheels', () => {
    const s = onRunway(AUTO);
    const ev = run(s, AUTO, 20, (c, t) => {
      if (t === 0) c.request = 'flight';
      c.throttle = 1;
    });
    expect(ev.some((e) => e.type === 'destroyed')).toBe(false);
    expect(s.hull).toBe(3);
    const v = s.vel.clone().sub(s.vel.clone().projectOnVector(s.pos)).length();
    expect(v).toBeGreaterThan(10);
    expect(v).toBeLessThan(AUTO.topSpeed! + 3);
    expect(height(s)).toBeLessThan(2);
  });

  it('cannot hover', () => {
    const s = onRunway(AUTO);
    run(s, AUTO, 3, (c, t) => {
      if (t === 0) c.request = 'hover';
      c.move.y = 1;
    });
    expect(s.mode).not.toBe('hover');
    expect(height(s)).toBeLessThan(2);
  });

  it('turns with the steered front wheels', () => {
    const s = onRunway(AUTO);
    const f0 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    run(s, AUTO, 8, (c, t) => {
      if (t === 0) c.request = 'flight';
      c.throttle = 0.6;
      if (t > 3) c.turn.y = 1;
    });
    const f1 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    expect(f0.angleTo(f1)).toBeGreaterThan(0.5);
    expect(s.hull).toBe(3);
  });

  it('stays on its wheels at full speed with the wheel turned all the way (it rolled over in the browser)', () => {
    const s = onRunway(AUTO);
    let lowest = 1;
    run(s, AUTO, 14, (c, t) => {
      if (t === 0) c.request = 'flight';
      c.throttle = 1;
      if (t > 6) c.turn.y = 1;
      lowest = Math.min(lowest, new Vector3(0, 1, 0).applyQuaternion(s.rot).dot(s.pos.clone().normalize()));
    });
    expect(lowest).toBeGreaterThan(0.85);
    expect(s.hull).toBe(3);
  });
});

describe('early plane', () => {
  it('takes off from the runway and climbs', () => {
    const s = onRunway(FLIEGER);
    let top = 0;
    const ev = run(s, FLIEGER, 40, (c, t) => {
      if (t === 0) c.request = 'flight';
      c.throttle = 1;
      // pull a little once fast enough, as a pilot does
      if (t > 9 && t < 14) c.turn.x = 0.5;
      top = Math.max(top, height(s));
    });
    expect(ev.some((e) => e.type === 'destroyed')).toBe(false);
    expect(top).toBeGreaterThan(20);
    expect(surfaceVel(P, s.pos, s.vel).length()).toBeGreaterThan(12);
    expect(s.vel.length()).toBeLessThan(45);
  });
});

describe('balloon', () => {
  it('rises with the burner, holds its height and drifts with the wind', () => {
    const s = spawnOnPad(P, BALLON);
    run(s, BALLON, 40, (c) => {
      c.move.y = 1;
    });
    const h1 = height(s);
    expect(h1).toBeGreaterThan(30);
    run(s, BALLON, 30, () => {}, 40);
    const h2 = height(s);
    expect(Math.abs(h2 - h1)).toBeLessThan(25);
    // sideways it moves with the air: its speed through the air is small
    // the planet turns: over the ground, minus the wind the ship felt
    const air = surfaceVel(P, s.pos, s.vel).sub(s.vel.clone().sub(s.airVel));
    const up = s.pos.clone().normalize();
    air.addScaledVector(up, -air.dot(up));
    expect(air.length()).toBeLessThan(1.5);
    expect(s.hull).toBe(3);
  });

  it('lands gently when it sinks', () => {
    const s = spawnOnPad(P, BALLON);
    run(s, BALLON, 25, (c) => {
      c.move.y = 1;
    });
    const ev = run(s, BALLON, 90, (c) => {
      c.move.y = -1;
    }, 25);
    expect(ev.some((e) => e.type === 'hit' || e.type === 'destroyed')).toBe(false);
    expect(height(s)).toBeLessThan(2);
  });
});
