// Holding a course in the air (R without a target): wings level, the heading that the ship had when it
// was switched on, the height and the speed. The heading is carried along over the curved planet, so the
// ship flies a great circle. The height is held through the angle of attack: the nose is set this far
// above the direction of flight, and a small PI controller on the vertical speed finds the angle the
// wings need. Setting the pitch instead, the ship swings up and down into the stall. The engine holds
// the speed. Pure: no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import type { Controls } from './flight';

/** limits of the commanded angle of attack, rad: well below the stall */
const AOA_MIN = -0.08, AOA_MAX = 0.2;
/** limits of the climb or descent angle, rad */
const PATH_MAX = 0.25;
/** height error -> wanted vertical speed (1/s); vertical speed error -> angle of attack, integral and direct */
const H_GAIN = 0.12, KI = 0.003, KP = 0.02;

export class CourseHold {
  /** horizontal heading, kept horizontal as the ship moves */
  readonly heading = new Vector3();
  readonly radius: number;
  readonly speed: number;
  /** the angle of attack that holds the height, found as it flies */
  private aoa = 0.05;
  /** the throttle that holds the speed, found as it flies */
  private trim = 0.3;
  private aim = new Vector3();
  private up = new Vector3();
  private v = new Vector3();

  /** pos and vel relative to the planet; rot = the ship's attitude */
  constructor(pos: Vector3, vel: Vector3, rot: Quaternion) {
    const up = this.up.copy(pos).normalize();
    const fwd = this.v.set(0, 0, 1).applyQuaternion(rot);
    // fly on where the ship is going; when slow, where the nose points
    this.heading.copy(vel.length() > 5 ? vel : fwd).addScaledVector(up, -(vel.length() > 5 ? vel : fwd).dot(up));
    if (this.heading.lengthSq() < 1e-8) this.heading.copy(fwd).addScaledVector(up, -fwd.dot(up));
    this.heading.normalize();
    this.radius = pos.length();
    this.speed = vel.length();
  }

  /** fills the controls for one step of dt seconds */
  step(pos: Vector3, vel: Vector3, dt: number, c: Controls) {
    const up = this.up.copy(pos).normalize();
    this.heading.addScaledVector(up, -this.heading.dot(up)).normalize();
    // height -> wanted vertical speed -> pitch
    const speed = Math.max(vel.length(), 1);
    const vs = vel.dot(up);
    const want = Math.max(-12, Math.min(12, (this.radius - pos.length()) * H_GAIN));
    const err = want - vs;
    this.aoa = Math.max(AOA_MIN, Math.min(AOA_MAX, this.aoa + err * KI * dt));
    const a = Math.max(AOA_MIN, Math.min(AOA_MAX, this.aoa + err * KP));
    // the nose: the direction of flight (along the heading, at its current climb angle) plus the angle of attack
    const path = Math.max(-PATH_MAX, Math.min(PATH_MAX, Math.asin(Math.max(-1, Math.min(1, vs / speed)))));
    const p = path + a;
    this.aim.copy(this.heading).multiplyScalar(Math.cos(p)).addScaledVector(up, Math.sin(p));
    c.aim = this.aim;
    c.aimUp = up;
    c.turn.set(0, 0, 0);
    c.move.set(0, 0, 0);
    c.match = false;
    // the engine holds the speed (it cannot brake: below zero it just idles)
    const se = this.speed - vel.length();
    this.trim = Math.max(0, Math.min(1, this.trim + se * 0.05 * dt));
    c.throttle = Math.max(0, Math.min(1, this.trim + se * 0.1));
  }
}
