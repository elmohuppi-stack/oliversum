// Belastung (3.4): über der Grenze bricht etwas, aber erst nach einer Weile; im gewöhnlichen Flug merkt man nichts.
import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { standardSystem } from '../systems/standard';
import { noControls, rattle, spawnOnPad, step, type ShipEvent } from './flight';
import { FALKE } from './spec';

const p = standardSystem('welt2').bodies[0].def;
const DT = 1 / 120;

function fly(height: number, speed: number, down: number, seconds: number) {
  const s = spawnOnPad(p, FALKE);
  s.pos.setLength(s.pos.length() + height);
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  s.nacelle = 0;
  s.rot.multiply(s.rot.clone().setFromAxisAngle(new Vector3(1, 0, 0), (down * Math.PI) / 180));
  s.vel.add(new Vector3(0, 0, speed).applyQuaternion(s.rot));
  const c = noControls();
  c.throttle = 1;
  const events: ShipEvent[] = [];
  let strain = 0, first = -1;
  for (let t = 0; t < seconds && s.hull > 0 && (t < 1 || s.altitude > 60); t += DT) {
    for (const e of step(s, c, p, FALKE, DT, [], { infiniteFuel: true })) if (e.type === 'hit' && e.cause === 'load') events.push(e);
    strain = Math.max(strain, s.strain ?? 0);
    if (first < 0 && rattle(s) > 0) first = t;
    if (events.length) return { s, strain, warned: first, hitAt: t };
  }
  return { s, strain, warned: first, hitAt: -1 };
}

describe('load on the airframe', () => {
  it('level flight with full thrust stays well below the limit: no shaking, no damage', () => {
    const r = fly(300, 100, 0, 30);
    expect(r.strain).toBeLessThan(0.8);
    expect(r.s.hull).toBe(3);
  });

  it('straight down with full thrust it shakes first and breaks later', () => {
    const r = fly(9000, 100, 90, 60);
    expect(r.hitAt).toBeGreaterThan(0);
    expect(r.hitAt - r.warned).toBeGreaterThan(1);
    expect(r.s.hull).toBe(2);
  });

  it('a full pull at speed, with the flight aid or without, does not break it', () => {
    for (const assist of [true, false]) {
      for (const speed of [100, 170, 250]) {
        const s = spawnOnPad(p, FALKE);
        s.pos.setLength(s.pos.length() + 1500);
        s.mode = 'flight';
        s.asleep = false;
        s.gearContact.fill(false);
        s.nacelle = 0;
        s.vel.add(new Vector3(0, 0, speed).applyQuaternion(s.rot));
        const c = noControls();
        c.throttle = 1;
        c.turn.x = 1;
        for (let t = 0; t < 2; t += DT) step(s, c, p, FALKE, DT, [], { assist, infiniteFuel: true });
        expect(s.hull).toBe(3);
      }
    }
  });
});
