// Chase camera. The ship sits at the render origin, so the camera only needs an offset.
// Landed, hover: level with the horizon behind the wanted heading. Flight, full control: follows the
// ship's attitude with some lag. Dragging the mouse looks around the ship.
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { groundRadius, seaRadius } from '../physics/ground';
import { basisQuat, type Obstacle, type ShipState } from '../ship/flight';
import { clamp } from '../world/noise';
import type { PlanetDef } from '../world/types';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
const up = new Vector3(), tq = new Quaternion(), q2 = new Quaternion(), off = new Vector3(), world = new Vector3(), shipUp = new Vector3();
const DEFAULT_PITCH = 0.28;

export class ChaseCamera {
  distance = 26;
  /** look-down angle, rad */
  pitch = DEFAULT_PITCH;
  /** yaw around the ship, rad */
  orbit = 0;
  private q = new Quaternion();
  private ready = false;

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
    if (!looking && s.mode !== 'landed') {
      this.orbit *= Math.exp(-1.5 * dt);
      this.pitch += (DEFAULT_PITCH - this.pitch) * (1 - Math.exp(-0.8 * dt));
    }
    const follow = s.mode === 'flight' || s.mode === 'full';
    if (follow) tq.copy(s.rot);
    else basisQuat(up, s.heading, tq);
    tq.multiply(q2.setFromAxisAngle(Y, Math.PI + this.orbit)).multiply(q2.setFromAxisAngle(X, -(follow ? this.pitch - 0.16 : this.pitch)));
    if (!this.ready) {
      this.q.copy(tq);
      this.ready = true;
    }
    this.q.slerp(tq, 1 - Math.exp(-(follow ? 4 : 7) * dt));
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
