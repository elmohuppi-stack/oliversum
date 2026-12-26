// Roadmap 3.1: the Falke as 15 surfaces. What must hold: the glide ratio and the stall speed, one wing stalling
// before the other, yaw and roll hanging together, and a turn that can be flown.
import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { airFactorSea } from '../physics/sound';
import { standardSystem } from '../systems/standard';
import { aero, newAeroResult } from './aero';
import { FALKE_AIRFRAME } from './airframe';
import { noControls, spawnOnPad, step } from './flight';
import { FALKE, HYPERFALKE } from './spec';

const A = FALKE.aero;
const none = new Vector3();
/** the air from below by alpha, from the left by beta, rad */
const flow = (speed: number, alpha: number, beta = 0) =>
  new Vector3(Math.sin(beta), -Math.sin(alpha) * Math.cos(beta), Math.cos(alpha) * Math.cos(beta)).multiplyScalar(speed);
const at = (vel: Vector3, spin = none) => aero(A, vel, new Quaternion(), spin, 1, newAeroResult());

describe('Flächenmodell', () => {
  it('has 12 to 20 surfaces and bodies, mirrored left and right, the wings adding up to the reference area', () => {
    const n = FALKE_AIRFRAME.surfaces.length + FALKE_AIRFRAME.bodies.length;
    expect(n).toBeGreaterThanOrEqual(12);
    expect(n).toBeLessThanOrEqual(20);
    expect(FALKE_AIRFRAME.surfaces.filter((f) => f.wing).reduce((s, f) => s + f.area, 0)).toBeCloseTo(1, 6);
    expect(FALKE_AIRFRAME.surfaces.reduce((s, f) => s + f.pos.x * f.area, 0)).toBeCloseTo(0, 6);
    // straight ahead nothing turns the ship and nothing lifts it
    const r = at(flow(100, 0));
    expect(Math.abs(r.torque.y) + Math.abs(r.torque.z)).toBeLessThan(1e-9);
    expect(Math.abs(r.lift)).toBeLessThan(1e-9);
  });

  it('glide ratio: best about 8, near 6°', () => {
    let best = 0, angle = 0;
    for (let d = 1; d <= 15; d++) {
      const v = flow(100, (d * Math.PI) / 180), f = at(v).force;
      const drag = -f.dot(v) / 100, lift = Math.sqrt(f.lengthSq() - drag * drag);
      if (lift / drag > best) [best, angle] = [lift / drag, d];
    }
    expect(best).toBeGreaterThan(7);
    expect(best).toBeLessThan(10);
    expect(angle).toBeGreaterThanOrEqual(4);
    expect(angle).toBeLessThanOrEqual(9);
  });

  it('stall speed: over the sea of Newton the wings carry the full ship from about 17 m/s', () => {
    const home = standardSystem('welt2').bodies[0].def;
    const rho = airFactorSea(home), g = home.g;
    let v = 1;
    while (aero(A, flow(v, 0.27), new Quaternion(), none, rho, newAeroResult()).lift < g) v++;
    expect(v).toBeGreaterThan(13);
    expect(v).toBeLessThan(21);
    expect(at(flow(60, 0.27)).stalled).toBe(false);
    expect(at(flow(60, 0.3)).stalled).toBe(true);
  });

  it('it pulls back into the wind and damps a spin, from the surfaces alone', () => {
    expect(at(flow(100, 0.1)).torque.x).toBeGreaterThan(0); // nose down
    expect(at(flow(100, 0, 0.1)).torque.y).toBeGreaterThan(0); // nose to where it goes
    for (const axis of ['x', 'y', 'z'] as const) {
      const spin = new Vector3();
      spin[axis] = 1;
      expect(at(flow(100, 0), spin).torque[axis]).toBeLessThan(-0.1);
    }
  });

  it('yaw and roll hang together: a side wind rolls, and turning the nose rolls', () => {
    // moving to the left: the left wing tip comes up (positive z turns +X towards +Y)
    expect(at(flow(100, 0.05, 0.15)).torque.z).toBeGreaterThan(0.5);
    // yawing: one wing runs faster than the other and lifts more
    expect(Math.abs(at(flow(100, 0.1), new Vector3(0, 1, 0)).torque.z - at(flow(100, 0.1)).torque.z)).toBeGreaterThan(0.1);
  });

  it('at the stall one wing can go first', () => {
    // rolling while just below the stall: the wing going down meets the air steeper, stalls and no longer holds against it
    const still = at(flow(30, 0.26));
    expect(still.stalled).toBe(false);
    const rolling = at(flow(30, 0.26), new Vector3(0, 0, 0.6));
    expect(rolling.stalled).toBe(true);
    // below the stall a roll is braked far harder than with one wing gone
    const below = at(flow(30, 0.1), new Vector3(0, 0, 0.6)).torque.z;
    expect(rolling.torque.z).toBeGreaterThan(below * 0.5);
    expect(below).toBeLessThan(0);
  });

  it('the Hyper-Falke has the same surfaces, longer and wider', () => {
    const h = HYPERFALKE.aero.frame!;
    expect(h.surfaces.length).toBe(FALKE_AIRFRAME.surfaces.length);
    expect(h.surfaces[0].pos.z).toBeCloseTo(FALKE_AIRFRAME.surfaces[0].pos.z * 1.25, 6);
    expect(h.inertia.x).toBeCloseTo(HYPERFALKE.inertia.x, 6);
  });

  it('turn rate: rolled over and pulled, the Falke comes round at 25 to 60°/s without breaking', () => {
    const P = standardSystem('welt2').bodies[0].def;
    const s = spawnOnPad(P, FALKE);
    s.mode = 'flight';
    s.asleep = false;
    s.pos.setLength(s.pos.length() + 1500);
    s.gearContact.fill(false);
    s.nacelle = 0;
    s.vel.addScaledVector(new Vector3(0, 0, 100).applyQuaternion(s.rot), 1);
    let before = new Vector3(), turned = 0;
    for (let i = 0; i < 120 * 12; i++) {
      const c = noControls(), t = i / 120;
      c.throttle = 1;
      if (t > 6 && t < 6.9) c.turn.z = 1;
      if (t > 7.5) c.turn.x = 1;
      step(s, c, P, FALKE, 1 / 120, [], { time: t });
      if (i === 120 * 9) before = s.airVel.clone();
    }
    turned = (s.airVel.angleTo(before) / 3) * (180 / Math.PI);
    expect(turned).toBeGreaterThan(25);
    expect(turned).toBeLessThan(60);
    expect(s.hull).toBe(3);
  });
});
