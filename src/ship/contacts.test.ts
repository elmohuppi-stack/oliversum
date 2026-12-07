import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { gruenhafen } from '../systems/standard';
import { shipContacts } from './contacts';
import { landedAt, noControls, spawnOnPad, step, type ShipEvent } from './flight';
import { FALKE } from './spec';

const DT = 1 / 120;

describe('ships bumping into each other', () => {
  it('a ship dropped onto a landed one does not pass through it, and the landed one barely moves', () => {
    const p = gruenhafen('gross');
    const below = spawnOnPad(p, FALKE);
    const up = below.pos.clone().normalize();
    const above = spawnOnPad(p, FALKE);
    above.pos.addScaledVector(up, 8);
    above.mode = 'full';
    above.asleep = false;
    above.gearContact.fill(false);
    const start = below.pos.clone();
    const c = noControls();
    const evA: ShipEvent[] = [], evB: ShipEvent[] = [];
    for (let i = 0; i < 4 / DT; i++) {
      evA.push(...step(above, c, p, FALKE, DT));
      evB.push(...step(below, c, p, FALKE, DT));
      shipContacts(above, FALKE, evA, below, FALKE, evB);
    }
    // still above (or slid off to the side), not inside or below
    const rel = above.pos.clone().sub(below.pos);
    const sideways = rel.clone().addScaledVector(up, -rel.dot(up)).length();
    expect(rel.dot(up) > 1.5 || sideways > 6).toBe(true);
    expect(below.pos.distanceTo(start)).toBeLessThan(1.5);
    expect(below.hull + above.hull).toBeGreaterThan(0);
  });

  it('flying into a parked ship at speed costs both hull', () => {
    const p = gruenhafen('gross');
    const parked = spawnOnPad(p, FALKE);
    const up = parked.pos.clone().normalize();
    const fwd = new Vector3(0, 0, 1).applyQuaternion(parked.rot);
    // 30 m in front of it, at the same height, nose towards it
    const at = up.clone().addScaledVector(fwd, 30 / parked.pos.length()).normalize();
    const mover = landedAt(p, FALKE, at, fwd.clone().negate());
    mover.pos.setLength(parked.pos.length());
    mover.mode = 'full';
    mover.asleep = false;
    mover.gearContact.fill(false);
    mover.vel.copy(fwd).multiplyScalar(-15);
    const c = noControls();
    const evA: ShipEvent[] = [], evB: ShipEvent[] = [];
    for (let i = 0; i < 3 / DT; i++) {
      mover.vel.addScaledVector(up, 9 * DT); // hold it up, as if hovering
      evA.push(...step(mover, c, p, FALKE, DT));
      evB.push(...step(parked, c, p, FALKE, DT));
      shipContacts(mover, FALKE, evA, parked, FALKE, evB);
    }
    expect(evA.some((e) => e.type === 'hit')).toBe(true);
    expect(evB.some((e) => e.type === 'hit')).toBe(true);
    expect(parked.asleep).toBe(false);
  });
});
