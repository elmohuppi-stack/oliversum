// Autopilot to a target, after Outer Wilds: burn towards the target until flying straight at it at a
// cruise speed, glide, turn around and brake to a stop in front of it. Only while burning does it steer
// out sideways speed; braking it only looks along the line of sight. What it does not know about is
// gravity: it plans as if space were empty and does not correct while gliding. In a small system that
// works; in a big one the long glide lets the sun bend the path, the drift is still there on arrival,
// and the pilot has to understand orbits to sort it out. Pure: no DOM, no WebGL.
import { Vector3 } from 'three';
import type { Controls } from './flight';
import type { ShipSpec } from './spec';

export type AutopilotPhase = 'burn' | 'coast' | 'brake';
export type AutopilotResult = 'running' | 'arrived';

/** what the autopilot sees each step, all in the ship's current frame */
export interface AutopilotView {
  /** target centre minus ship position */
  rel: Vector3;
  /** ship velocity minus target velocity */
  relVel: Vector3;
  /** stop this far from the target centre */
  stop: number;
  /** ship forward direction (unit) */
  forward: Vector3;
}

/** plan with less than the full engine, as a margin for turning and for gravity near the target */
const PLAN_SHARE = 0.6;
/** seconds of margin for turning around before braking */
const FLIP_TIME = 4;
/** the engine fires only when the nose is this close to the wanted direction */
const ALIGN = (8 * Math.PI) / 180;

export class Autopilot {
  phase: AutopilotPhase = 'burn';
  /** speed to glide at, set when a burn starts */
  private cruise = 0;
  private los = new Vector3();
  private aim = new Vector3();
  private want = new Vector3();
  private err = new Vector3();

  /** fills the controls for one step; 'arrived' once it has stopped in front of the target */
  step(view: AutopilotView, spec: ShipSpec, c: Controls): AutopilotResult {
    const dist = view.rel.length();
    this.los.copy(view.rel).divideScalar(Math.max(dist, 1e-6));
    const left = dist - view.stop;
    const plan = spec.mainAccel * PLAN_SHARE;
    const closing = view.relVel.dot(this.los);
    /** the speed from which the ship can still stop in time */
    const stopSpeed = Math.sqrt(2 * plan * Math.max(left, 0));
    c.throttle = 0;
    c.turn.set(0, 0, 0);
    c.move.set(0, 0, 0);
    c.match = false;

    if (left < view.stop * 0.15 && Math.abs(closing) < 1.5) return 'arrived';

    if (this.phase === 'burn' && this.cruise === 0) this.cruise = Math.max(2, Math.sqrt(plan * Math.max(left, 0)));
    if (this.phase === 'coast') {
      // a glide that no longer leads to the target: plan again
      if (closing <= 0) this.startBurn(plan, left);
      // time to turn around and brake
      else if ((closing * closing) / (2 * plan) + closing * FLIP_TIME >= left) this.phase = 'brake';
    }

    if (this.phase === 'burn') {
      this.want.copy(this.los).multiplyScalar(Math.min(this.cruise, stopSpeed));
      this.err.copy(this.want).sub(view.relVel);
      if (this.err.length() < Math.max(0.5, this.cruise * 0.01) || stopSpeed < closing) this.phase = 'coast';
    }
    if (this.phase === 'coast') {
      // no thrust; turn around already, ready to brake
      this.aim.copy(this.los).negate();
      c.aim = this.aim;
      return 'running';
    }
    if (this.phase === 'brake') {
      // along the line of sight only: sideways drift stays
      this.err.copy(this.los).multiplyScalar(stopSpeed * 0.9 - closing);
    }
    // steer the velocity error to zero with the main engine
    const e = this.err.length();
    if (e > 1e-6) {
      this.aim.copy(this.err).divideScalar(e);
      c.aim = this.aim;
      if (view.forward.angleTo(this.aim) < ALIGN) c.throttle = Math.min(1, e / (spec.mainAccel * 0.5));
    } else c.aim = null;
    return 'running';
  }

  private startBurn(plan: number, left: number) {
    this.phase = 'burn';
    this.cruise = Math.max(2, Math.sqrt(plan * Math.max(left, 0)));
  }
}
