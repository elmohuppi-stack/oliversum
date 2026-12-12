import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { groundRadius, slopeNormal } from '../physics/ground';
import { gruenhafen } from '../systems/standard';
import { newAstronaut, noFootInput, stepAstronaut } from './astronaut';

const DT = 1 / 120;

/** a spot on the ground with about this slope (rad), found by looking */
function steepSpot(p: ReturnType<typeof gruenhafen>, want: number): Vector3 | null {
  const n = new Vector3(), d = new Vector3();
  for (let i = 0; i < 20000; i++) {
    d.set(Math.sin(i * 1.7) * Math.cos(i * 0.37), Math.cos(i * 1.3), Math.sin(i * 0.9) * Math.sin(i * 2.1) + 0.01).normalize();
    slopeNormal(p, d, n);
    const slope = Math.acos(Math.min(1, n.dot(d)));
    if (Math.abs(slope - want) < 0.05) return d.clone();
  }
  return null;
}

describe('rolling down a slope', () => {
  it('speeds up on a steep slope (not held at a small speed by damping) and gets up only when nearly still', () => {
    const p = gruenhafen('gross');
    const d = steepSpot(p, 0.95);
    expect(d).not.toBeNull();
    const pos = d!.clone().multiplyScalar(groundRadius(p, d!) + 0.5);
    const a = newAstronaut(pos, new Vector3(), new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d!.clone()));
    a.pose = 'down';
    a.spin.set(0.1, 0, 0);
    let peak = 0, headDownRise = false;
    for (let i = 0; i < 8 / DT; i++) {
      stepAstronaut(a, noFootInput(), p, DT, {});
      peak = Math.max(peak, a.vel.length());
      if ((a.pose as string) === 'rise' && new Vector3(0, 1, 0).applyQuaternion(a.rot).dot(a.pos.clone().normalize()) < -0.5) headDownRise = true;
    }
    // the old damping of 2/s held him at about g·sin(slope)/2 ≈ 2.7 m/s here
    expect(peak).toBeGreaterThan(4);
    expect(headDownRise).toBe(false);
  });
});
