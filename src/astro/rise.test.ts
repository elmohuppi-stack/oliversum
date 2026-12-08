import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { groundRadius } from '../physics/ground';
import { gruenhafen } from '../systems/standard';
import type { Solid } from '../physics/rigid';
import { massOf } from '../ship/fuel';
import { spawnOnPad } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { collisionOf } from '../ship/falke-model';
import { meshOf } from '../ship/shape';
import { newAstronaut, noFootInput, stepAstronaut } from './astronaut';

FALKE.collision ??= collisionOf();
const DT = 1 / 120;

describe('getting up on the Falke', () => {
  it('thrown down on its back he gets up there (or slides off), never jumps to the ground under it', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    const ship: Solid = { state: s, mass: massOf(FALKE, s.fuel), inertia: FALKE.inertia, boxes: FALKE.boxes, fixed: true, mesh: meshOf(s, FALKE) };
    const up = s.pos.clone().normalize();
    const side = new Vector3(1, 0, 0).applyQuaternion(s.rot);
    const fwd = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    const height = (v: Vector3) => v.length() - groundRadius(p, v.clone().normalize());
    let onShip = 0;
    for (let k = 0; k < 24; k++) {
      const along = ((k % 4) - 1.5) * 0.8, tilt = (k * 0.7) % 3;
      const a = newAstronaut(s.pos.clone().addScaledVector(up, 3).addScaledVector(fwd, along).addScaledVector(side, ((k % 5) - 2) * 0.3), new Vector3(), new Quaternion().setFromAxisAngle(side, 1.2 + tilt));
      a.vel.copy(fwd).multiplyScalar(((k % 3) - 1) * 1.5);
      a.spin.copy(side).multiplyScalar(3);
      a.pose = 'air';
      a.jet = 0;
      let last: string = a.pose;
      for (let i = 0; i < 12 / DT; i++) {
        const before = height(a.pos), centreBefore = height(a.pos.clone().addScaledVector(up, 0.9));
        stepAstronaut(a, noFootInput(), p, DT, { solids: [ship] });
        if (last === 'down' && (a.pose as string) === 'rise') {
          // the feet go to the floor right under his body, not metres down
          expect(Math.min(before, centreBefore) - height(a.pos), `Fall ${k}: ${before.toFixed(2)} → ${height(a.pos).toFixed(2)}`).toBeLessThan(1.2);
        }
        last = a.pose;
      }
      expect(a.pose, `Fall ${k}`).toBe('stand');
      if (height(a.pos) > 3) onShip++;
    }
    // most of them stay up there
    expect(onShip).toBeGreaterThan(12);
  });
});
