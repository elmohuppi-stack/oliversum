import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { groundRadius } from '../physics/ground';
import { gruenhafen } from '../systems/standard';
import { basisQuat, noControls, spawnOnPad, step, tangent } from './flight';
import { CourseHold } from './hold';
import { FALKE } from './spec';

const DT = 1 / 120;

describe('course hold', () => {
  it('flies on straight and level after a disturbed start', () => {
    const P = gruenhafen();
    const s = spawnOnPad(P, FALKE);
    const up = s.pos.clone().normalize();
    s.pos.copy(up).multiplyScalar(groundRadius(P, up) + 500);
    tangent(s.heading.set(0, 1, 0), up);
    basisQuat(up, s.heading, s.rot);
    // banked 30° and a little nose up, climbing a bit
    s.rot.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.5)).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -0.1));
    s.vel.copy(s.heading).multiplyScalar(110).addScaledVector(up, 4);
    s.mode = 'flight';
    s.asleep = false;
    s.gearDown = false;
    s.gearContact.fill(false);
    const hold = new CourseHold(s.pos, s.vel, s.rot);
    const r0 = s.pos.length(), h0 = hold.heading.clone();
    let maxDev = 0, maxAoa = 0;
    for (let i = 0; i < 60 * 120; i++) {
      const t = i * DT;
      const c = noControls();
      hold.step(s.pos, s.vel, DT, c);
      const ev = step(s, c, P, FALKE, DT);
      expect(ev.some((e) => e.type === 'destroyed')).toBe(false);
      if (t > 15) maxDev = Math.max(maxDev, Math.abs(s.pos.length() - r0));
      if (t > 15) maxAoa = Math.max(maxAoa, Math.abs(s.aoa));
    }
    const nowUp = s.pos.clone().normalize();
    const horiz = s.vel.clone().addScaledVector(nowUp, -s.vel.dot(nowUp)).normalize();
    // the heading, carried along: the ship still flies along it, wings level
    expect(horiz.angleTo(hold.heading)).toBeLessThan(0.05);
    expect(maxDev).toBeLessThan(10);
    // wings level: the wing axis lies flat
    expect(Math.abs(new Vector3(1, 0, 0).applyQuaternion(s.rot).dot(nowUp))).toBeLessThan(0.05);
    // calm: no pitching up and down into the stall
    expect(maxAoa).toBeLessThan(0.1);
    expect(Math.abs(s.vel.length() - 110)).toBeLessThan(10);
    // it went a long way around the planet, along a great circle through the start
    const plane = up.clone().cross(h0);
    expect(Math.abs(nowUp.dot(plane))).toBeLessThan(0.03);
    expect(nowUp.angleTo(up)).toBeGreaterThan(1);
  });
});
