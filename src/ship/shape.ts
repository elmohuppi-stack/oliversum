// The ship's shape for the current engine swivel. The outer wings and the engines turn about the engine
// axis (x through the pivot), so their hull points and solid boxes move with them, and so does a little of
// the inertia: the chord of the wings and the length of the engines move from the yaw axis to the roll axis.
// Each ship keeps its own copy (two ships at different swivels can touch). No DOM, no WebGL.
import { Vector3 } from 'three';
import type { Box } from '../physics/rigid';
import type { ShipSpec } from './spec';

export interface Shape {
  hullPoints: Vector3[];
  boxes: Box[];
  /** per unit mass, ship frame */
  inertia: Vector3;
  nacelle: number;
}

const cache = new WeakMap<object, Shape>();

/** the shape of a ship (anything with a nacelle angle) for its swivel; 0 = engines forward, as in the spec */
export function shapeOf(s: { nacelle: number }, spec: ShipSpec): Shape {
  const sw = spec.swivel;
  let sh = cache.get(s);
  if (!sh) {
    sh = {
      hullPoints: [...spec.hullPoints, ...sw.hullPoints.map((p) => p.clone())],
      boxes: [...spec.boxes, ...sw.boxes.map((b) => ({ center: b.center.clone(), half: b.half.clone() }))],
      inertia: spec.inertia.clone(),
      nacelle: NaN,
    };
    cache.set(s, sh);
  }
  if (sh.nacelle === s.nacelle) return sh;
  sh.nacelle = s.nacelle;
  // the model turns the engines by −nacelle about x
  const c = Math.cos(s.nacelle), sn = -Math.sin(s.nacelle);
  const py = sw.pivot.y, pz = sw.pivot.z;
  const n = spec.hullPoints.length;
  sw.hullPoints.forEach((p, i) => {
    const y = p.y - py, z = p.z - pz;
    sh.hullPoints[n + i].set(p.x, py + y * c - z * sn, pz + y * sn + z * c);
  });
  const m = spec.boxes.length;
  sw.boxes.forEach((b, i) => {
    const y = b.center.y - py, z = b.center.z - pz;
    const o = sh.boxes[m + i];
    o.center.set(b.center.x, py + y * c - z * sn, pz + y * sn + z * c);
    // the box around the turned box, in the ship frame
    o.half.set(b.half.x, Math.abs(c) * b.half.y + Math.abs(sn) * b.half.z, Math.abs(sn) * b.half.y + Math.abs(c) * b.half.z);
  });
  const s2 = sn * sn;
  sh.inertia.set(spec.inertia.x, spec.inertia.y - sw.spread * s2, spec.inertia.z + sw.spread * s2);
  return sh;
}
