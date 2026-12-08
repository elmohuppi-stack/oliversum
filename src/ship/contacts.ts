// Ships bumping into each other: the hull points of one hit the solid boxes of the other, both ways.
// Impulses at the lever arm with the ships' masses; a hard knock costs hull like hitting the ground.
// A ship at rest only wakes up when it is really pushed. Planet frame (both in the same); no DOM.
import { Vector3 } from 'three';
import { contact, newHit, sphereVsSolid, type Solid } from '../physics/rigid';
import { hit, type ShipEvent, type ShipState } from './flight';
import { massOf } from './fuel';
import { meshOf, shapeOf } from './shape';
import type { ShipSpec } from './spec';

/** a ship as a solid for others to bump into (and to stand on); at rest it does not move. withMesh: its
 *  triangles too, for the astronaut (ships among themselves use the boxes) */
export function shipSolid(s: ShipState, spec: ShipSpec, withMesh = false): Solid {
  const sh = shapeOf(s, spec);
  return { state: s, mass: massOf(spec, s.fuel), inertia: sh.inertia, boxes: sh.boxes, fixed: s.asleep, mesh: withMesh ? meshOf(s, spec) : null };
}

/** radius of the hull points as probes, m */
const PROBE = 0.3;
const c = new Vector3(), armA = new Vector3(), armB = new Vector3();
const h = newHit();

/** contacts between two ships in the same frame; events go to each ship's list */
export function shipContacts(a: ShipState, specA: ShipSpec, evA: ShipEvent[], b: ShipState, specB: ShipSpec, evB: ShipEvent[]) {
  if (a.pos.distanceToSquared(b.pos) > 40 * 40) return;
  probe(a, specA, evA, b, specB, evB);
  probe(b, specB, evB, a, specA, evA);
}

function probe(a: ShipState, specA: ShipSpec, evA: ShipEvent[], b: ShipState, specB: ShipSpec, evB: ShipEvent[]) {
  for (const lp of shapeOf(a, specA).hullPoints) {
    const sa = shipSolid(a, specA), sb = shipSolid(b, specB);
    if (sa.fixed && sb.fixed) return;
    c.copy(lp).applyQuaternion(a.rot).add(a.pos);
    if (!sphereVsSolid(c, PROBE, sb, h)) continue;
    armA.copy(c).addScaledVector(h.normal, -PROBE).sub(a.pos);
    armB.copy(h.point).sub(b.pos);
    const closing = contact(sa, armA, sb, armB, h.normal, Math.min(specA.hullBounce, specB.hullBounce), Math.min(specA.hullFriction, specB.hullFriction));
    // apart again, the lighter (or the moving) one more
    const ka = sa.fixed ? 0 : 1 / sa.mass, kb = sb.fixed ? 0 : 1 / sb.mass;
    a.pos.addScaledVector(h.normal, (h.depth * 0.8 * ka) / (ka + kb));
    b.pos.addScaledVector(h.normal, (-h.depth * 0.8 * kb) / (ka + kb));
    // a real push wakes a ship at rest
    if (closing > 0.3) {
      for (const s of [a, b]) if (s.asleep) {
        s.asleep = false;
        s.still = 0;
      }
    }
    if (closing > specA.safeHullSpeed) {
      hit(a, specA, closing, evA);
      hit(b, specB, closing, evB);
    } else if (closing > 1) {
      evA.push({ type: 'bump', speed: closing });
      evB.push({ type: 'bump', speed: closing });
    }
  }
}
