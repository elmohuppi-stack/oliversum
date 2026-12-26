// Chase camera. The ship sits at the render origin, so the camera only needs an offset. Four modes:
// - chase: landed and hovering level with the horizon behind the wanted heading; flying it follows the
//   ship's attitude with some lag. Dragging the mouse looks around, letting go swings back behind.
// - fixed: bolted to the ship, turns and rolls with it at once. Where the mouse puts it, relative to the
//   ship, it stays: it never swings back.
// - normal: level with the horizon, turned only by the mouse; it never swings back behind the ship.
//   Its reference direction is carried along over the planet, so it does not jump at the poles.
// - drift: no up and down at all, like a lost astronaut: the mouse turns it about its own axes, and it
//   keeps its attitude in space whatever the ship or the planet below does.
// The mouse moves the camera the way it goes: right goes right, down goes down.
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { groundRadius, seaRadius } from '../physics/ground';
import { toBody, turning } from '../physics/spin';
import { basisQuat, type Obstacle, type ShipState, rattle } from '../ship/flight';
import { clamp } from '../world/noise';
import type { PlanetDef } from '../world/types';
import { tr } from '../i18n';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
const up = new Vector3(), tq = new Quaternion(), q2 = new Quaternion(), off = new Vector3(), world = new Vector3(), shipUp = new Vector3();
const DEFAULT_PITCH = 0.28;

export type CameraMode = 'fixed' | 'chase' | 'normal' | 'drift';
export const CAMERA_MODES: CameraMode[] = ['fixed', 'chase', 'normal', 'drift'];
/** the camera mode's name, in the current language */
export const CAMERA_NAME = (m: CameraMode): string => tr({ fixed: 'festgebunden', chase: 'mitgeführt', normal: 'Normalkamera', drift: 'Freikamera' }[m]);

export class ChaseCamera {
  distance = 26;
  /** look-down angle, rad */
  pitch = DEFAULT_PITCH;
  /** yaw around the ship, rad */
  orbit = 0;
  mode: CameraMode = 'chase';
  private q = new Quaternion();
  private ready = false;
  /** normal mode: the horizontal direction the camera's yaw is measured from */
  private ref = new Vector3();
  private refSet = false;
  /** drift mode: the camera's attitude in space */
  private drift = new Quaternion();

  /** next mode; the normal camera starts looking where the ship heads, the free one where the camera looked */
  cycle(): CameraMode {
    this.mode = CAMERA_MODES[(CAMERA_MODES.indexOf(this.mode) + 1) % CAMERA_MODES.length];
    this.refSet = false;
    this.orbit = 0;
    this.pitch = clamp(this.pitch, -0.6, 1.4);
    if (this.mode === 'drift') this.drift.copy(this.q);
    return this.mode;
  }

  zoom(steps: number) {
    this.distance = clamp(this.distance * Math.pow(1.12, steps), 9, 2000);
  }

  /** mouse movement (rad): right turns the camera to the right around the ship, down moves it down */
  look(dx: number, dy: number) {
    if (this.mode === 'drift') {
      this.drift.multiply(q2.setFromAxisAngle(Y, dx)).multiply(q2.setFromAxisAngle(X, dy)).normalize();
      return;
    }
    // bolted on, it may sit anywhere around the ship short of straight above or below
    this.pitch = this.mode === 'fixed' ? clamp(this.pitch - dy, -1.5, 1.5) : clamp(this.pitch - dy, -0.6, 1.4);
    this.orbit += dx;
  }

  update(cam: PerspectiveCamera, s: ShipState, p: PlanetDef, dt: number, looking: boolean, obstacles: Obstacle[] = []) {
    up.copy(s.pos).normalize();
    // swing back behind the ship when the player lets go (not while standing on the ground)
    if (!looking && s.mode !== 'landed' && this.mode === 'chase') {
      this.orbit *= Math.exp(-1.5 * dt);
      this.pitch += (DEFAULT_PITCH - this.pitch) * (1 - Math.exp(-0.8 * dt));
    }
    const follow = this.mode === 'fixed' || (this.mode === 'chase' && (s.mode === 'flight' || s.mode === 'full'));
    if (this.mode === 'drift') {
      if (!this.ready) this.drift.copy(s.rot).multiply(q2.setFromAxisAngle(Y, Math.PI)).multiply(q2.setFromAxisAngle(X, -DEFAULT_PITCH));
      tq.copy(this.drift);
    } else if (this.mode === 'normal') {
      if (!this.refSet) {
        // start behind the ship: along its nose (or heading) laid flat
        this.ref.set(0, 0, 1).applyQuaternion(s.rot);
        if (Math.abs(this.ref.dot(up)) > 0.95) this.ref.copy(s.heading);
        this.refSet = true;
      }
      // over a turning body's ground it turns with it, like everything standing there
      if (p.spin && turning(p, s.pos)) this.ref.applyAxisAngle(p.spin.axis, p.spin.rate * dt);
      this.ref.addScaledVector(up, -this.ref.dot(up));
      if (this.ref.lengthSq() < 1e-8) this.ref.copy(s.heading).addScaledVector(up, -s.heading.dot(up));
      this.ref.normalize();
      basisQuat(up, this.ref, tq);
    } else if (follow) tq.copy(s.rot);
    else basisQuat(up, s.heading, tq);
    if (this.mode !== 'drift') tq.multiply(q2.setFromAxisAngle(Y, Math.PI + this.orbit)).multiply(q2.setFromAxisAngle(X, -(follow ? this.pitch - 0.16 : this.pitch)));
    if (!this.ready) {
      this.q.copy(tq);
      this.ready = true;
    }
    if (this.mode === 'fixed' || this.mode === 'drift') this.q.copy(tq);
    else this.q.slerp(tq, 1 - Math.exp(-(follow ? 4 : 7) * dt));
    cam.quaternion.copy(this.q);
    // behind the ship along the camera's own +Z, a little above
    off.set(0, 0, this.distance).applyQuaternion(this.q);
    shipUp.set(0, 1, 0).applyQuaternion(this.q);
    off.addScaledVector(shipUp, this.distance * 0.12);
    // never below the ground, nor below the sea surface while the ship is above it
    world.copy(s.pos).add(off);
    const sea = seaRadius(p);
    let minR = groundRadius(p, toBody(p, world).normalize()) + 1.5;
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
    // near the limit of the airframe everything shakes (3.4)
    const a = rattle(s);
    if (a > 0) {
      cam.position.x += (Math.random() - 0.5) * 0.25 * a;
      cam.position.y += (Math.random() - 0.5) * 0.25 * a;
      cam.rotateZ((Math.random() - 0.5) * 0.012 * a);
    }
  }
}
