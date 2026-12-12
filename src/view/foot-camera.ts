// Camera on foot. The astronaut's feet sit at the render origin. First person: at eye height, looking
// where he looks. Third person: behind and a little above him, looking at his head; never below the
// ground or the sea, nor inside the sun.
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { ASTRONAUT, centre, viewFrame, type Astronaut } from '../astro/astronaut';
import { groundRadius, seaRadius } from '../physics/ground';
import { toBody } from '../physics/spin';
import type { Obstacle } from '../ship/flight';
import { clamp } from '../world/noise';
import type { PlanetDef } from '../world/types';

export type FootView = 'first' | 'third';
export const FOOT_VIEW_NAME: Record<FootView, string> = { first: '1. Person', third: '3. Person' };

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
const q = new Quaternion(), q2 = new Quaternion(), bodyUp = new Vector3(), off = new Vector3(), world = new Vector3(), head = new Vector3();

export class FootCamera {
  view: FootView = 'third';
  /** third person: distance behind, m */
  distance = 7;

  toggle(): FootView {
    this.view = this.view === 'first' ? 'third' : 'first';
    return this.view;
  }

  zoom(steps: number) {
    this.distance = clamp(this.distance * Math.pow(1.12, steps), 2.5, 80);
  }

  update(cam: PerspectiveCamera, a: Astronaut, p: PlanetDef, obstacles: Obstacle[] = []) {
    // upright near the ground (also while he lies or tumbles), the body itself when floating
    viewFrame(a, q);
    bodyUp.copy(Y).applyQuaternion(q);
    // the body faces +Z, a camera looks along -Z
    q.multiply(q2.setFromAxisAngle(Y, Math.PI));
    if (this.view === 'first') {
      cam.quaternion.copy(q).multiply(q2.setFromAxisAngle(X, a.pitch));
      // the eyes: in the helmet, wherever the head is
      cam.position.set(0, ASTRONAUT.eye, 0.08).applyQuaternion(a.rot);
      // lying head down on the ground the eyes are in it: never look from under the surface
      if (!p.star) {
        world.copy(a.pos).add(cam.position);
        const minR = groundRadius(p, toBody(p, world).normalize()) + 0.35, r = world.length();
        if (r < minR) cam.position.addScaledVector(world.normalize(), minR - r);
      }
      return;
    }
    // behind him: mouse down moves the camera down (while in the first person it looks down)
    q.multiply(q2.setFromAxisAngle(X, -a.pitch - 0.3));
    head.copy(centre(a, off).sub(a.pos)).addScaledVector(bodyUp, 0.45);
    off.set(0, 0, this.distance).applyQuaternion(q).add(head);
    if (!p.star) {
      world.copy(a.pos).add(off);
      let minR = groundRadius(p, toBody(p, world).normalize()) + 0.6;
      if (a.pos.length() > seaRadius(p)) minR = Math.max(minR, seaRadius(p) + 0.5);
      const r = world.length();
      if (r < minR) off.addScaledVector(world.normalize(), minR - r);
    }
    for (const o of obstacles) {
      world.copy(a.pos).add(off).sub(o.center);
      const d = world.length();
      if (d < o.radius + 3) off.addScaledVector(world.divideScalar(d), o.radius + 3 - d);
    }
    cam.position.copy(off);
    cam.up.copy(bodyUp);
    cam.lookAt(head);
  }
}
