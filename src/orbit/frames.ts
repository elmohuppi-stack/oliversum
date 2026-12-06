// Which planet the ship is calculated relative to. Inside a planet's sphere of influence it is that
// planet; outside all of them the ship keeps its last planet (which then no longer pulls).
// The planets stand still, so switching only moves the origin, the velocity stays.
import type { Vector3 } from 'three';

export interface FrameBody {
  position: Vector3;
  def: { soi: number };
}

/** index of the body whose sphere of influence holds `helio` (smallest sphere wins), else `current` */
export function frameFor(bodies: FrameBody[], current: number, helio: Vector3): number {
  let best = -1, bestSoi = Infinity;
  bodies.forEach((b, i) => {
    if (b.def.soi < bestSoi && helio.distanceTo(b.position) < b.def.soi) {
      best = i;
      bestSoi = b.def.soi;
    }
  });
  return best >= 0 ? best : current;
}
