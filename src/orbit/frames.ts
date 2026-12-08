// Which body the ship is calculated relative to (patched conics). Inside a moon's sphere of influence it
// is that moon, else inside a planet's that planet, outside of all of them the sun: the deepest sphere
// wins. Our system is dense, so two planets' spheres can overlap when they pass each other; there the
// planet wins that is closer relative to the size of its sphere.
// Switching keeps position and velocity seen from the sun unchanged: it only moves the origin and adds
// or removes the planet's own motion.
import { Vector3 } from 'three';
import { depthOf } from '../systems/system';
import type { Body, StarSystem } from '../systems/standard';

const rel = new Vector3();

/**
 * The body that pulls at a point given relative to the sun (body positions must be set for that time).
 * skip: bodies to ignore (the prediction does not know hidden bodies not visited yet).
 */
export function bodyAt(sys: StarSystem, p: Vector3, positions?: Vector3[], skip?: Set<Body>): Body {
  let best: Body = sys.sun, bestRatio = 1, bestDepth = 0;
  sys.bodies.forEach((b, i) => {
    if (skip?.has(b)) return;
    const ratio = rel.copy(p).sub(positions ? positions[i] : b.position).length() / b.def.soi;
    if (ratio >= 1) return;
    const depth = depthOf(b);
    if (depth > bestDepth || (depth === bestDepth && ratio < bestRatio)) {
      best = b;
      bestRatio = ratio;
      bestDepth = depth;
    }
  });
  return best;
}

const helio = new Vector3();

/**
 * Checks whether the ship (pos, vel relative to `current`) belongs to another body now. Body positions
 * must be set for the time in question. Returns the new body and rewrites pos and vel in place, or
 * returns null when nothing changes.
 */
export function switchFrame(sys: StarSystem, current: Body, pos: Vector3, vel: Vector3): Body | null {
  helio.copy(pos).add(current.position);
  const next = bodyAt(sys, helio);
  if (next === current) return null;
  pos.copy(helio).sub(next.position);
  vel.add(current.velocity).sub(next.velocity);
  return next;
}
