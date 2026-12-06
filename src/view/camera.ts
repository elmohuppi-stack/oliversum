// Chase camera. The ship sits at the render origin, so the camera only needs an offset. Three modes:
// - chase: landed and hovering level with the horizon behind the wanted heading; flying it follows the
//   ship's attitude with some lag. Dragging the mouse looks around, letting go swings back behind.
// - fixed: bolted to the ship, turns and rolls with it at once.
// - free: level with the horizon, turned only by the mouse; it never swings back behind the ship.
//   Its reference direction is carried along over the planet, so it does not jump at the poles.
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { groundRadius, seaRadius } from '../physics/ground';
import { basisQuat, type Obstacle, type ShipState } from '../ship/flight';
import { clamp } from '../world/noise';
import type { PlanetDef } from '../world/types';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
const up = new Vector3(), tq = new Quaternion(), q2 = new Quaternion(), off = new Vector3(), world = new Vector3(), shipUp = new Vector3();
const DEFAULT_PITCH = 0.28;

export type CameraMode = 'fixed' | 'chase' | 'free';
export const CAMERA_NAME: Record<CameraMode, string> = { fixed: 'festgebunden', chase: 'mitgeführt', free: 'frei' };

export class ChaseCamera {
  distance = 26;
  /** look-down angle, rad */
  pitch = DEFAULT_PITCH;
  /** yaw around the ship, rad */
  orbit = 0;
  mode: CameraMode = 'chase';
  private q = new Quaternion();
  private ready = false;
  /** free mode: the horizontal direction the camera's yaw is measured from */
  private ref = new Vector3();
  private refSet = false;

  /** next mode; the free camera starts looking where the ship heads */
  cycle(): CameraMode {
    this.mode = this.mode === 'fixed' ? 'chase' : this.mode === 'chase' ? 'free' : 'fixed';
    this.refSet = false;
    this.orbit = 0;
    return this.mode;
  }

  zoom(steps: number) {
    this.distance = clamp(this.distance * Math.pow(1.12, steps), 9, 2000);
  }

  look(dx: number, dy: number) {
    this.pitch = clamp(this.pitch + dy, -0.6, 1.4);
    this.orbit += dx;
  }

  update(cam: PerspectiveCamera, s: ShipState, p: PlanetDef, dt: number, looking: boolean, obstacles: Obstacle[] = []) {
    up.copy(s.pos).normalize();
    // swing back behind the ship when the player lets go (not while standing on the ground)
    if (!looking && s.mode !== 'landed' && this.mode !== 'free') {
      this.orbit *= Math.exp(-1.5 * dt);
      this.pitch += (DEFAULT_PITCH - this.pitch) * (1 - Math.exp(-0.8 * dt));
    }
    const follow = this.mode === 'fixed' || (this.mode === 'chase' && (s.mode === 'flight' || s.mode === 'full'));
    if (this.mode === 'free') {
      if (!this.refSet) {
        // start behind the ship: along its nose (or heading) laid flat
        this.ref.set(0, 0, 1).applyQuaternion(s.rot);
        if (Math.abs(this.ref.dot(up)) > 0.95) this.ref.copy(s.heading);
        this.refSet = true;
      }
      this.ref.addScaledVector(up, -this.ref.dot(up));
      if (this.ref.lengthSq() < 1e-8) this.ref.copy(s.heading).addScaledVector(up, -s.heading.dot(up));
      this.ref.normalize();
      basisQuat(up, this.ref, tq);
    } else if (follow) tq.copy(s.rot);
    else basisQuat(up, s.heading, tq);
    tq.multiply(q2.setFromAxisAngle(Y, Math.PI + this.orbit)).multiply(q2.setFromAxisAngle(X, -(follow ? this.pitch - 0.16 : this.pitch)));
    if (!this.ready) {
      this.q.copy(tq);
      this.ready = true;
    }
    if (this.mode === 'fixed') this.q.copy(tq);
    else this.q.slerp(tq, 1 - Math.exp(-(follow ? 4 : 7) * dt));
    cam.quaternion.copy(this.q);
    // behind the ship along the camera's own +Z, a little above
    off.set(0, 0, this.distance).applyQuaternion(this.q);
    shipUp.set(0, 1, 0).applyQuaternion(this.q);
    off.addScaledVector(shipUp, this.distance * 0.12);
    // never below the ground, nor below the sea surface while the ship is above it
    world.copy(s.pos).add(off);
    const sea = seaRadius(p);
    let minR = groundRadius(p, world.clone().normalize()) + 1.5;
    if (s.pos.length() > sea) minR = Math.max(minR, sea + 0.8);
    const r = world.length();
    if (r < minR) off.addScaledVector(world.normalize(), minR - r);
    // nor inside the sun
    for (const o of obstacles) {
      world.copy(s.pos).add(off).sub(o.center);
      const d = world.length();
      if (d < o.radius + 3) off.addScaledVector(world.divideScalar(d), o.radius + 3 - d);
    }
    cam.position.copy(off);
  }
}
