// Trim (Roadmap 3.2): with the stick let go the Falke keeps going where it goes instead of falling into a dive. It
// holds the flight path it has at that moment - level or climbing, never diving - and the speed follows from engine
// and drag. With too little push for that it slows down and ends in a gentle glide: the angle of attack never goes
// beyond about that of the best glide, so below that speed the wings carry less than the weight and the nose drops.

/** what the trim looks at, per unit mass */
export interface TrimInput {
  /** lift per radian of angle of attack at this speed in this air, m/s² (AeroResult.slope) */
  slope: number;
  /** what the wings would have to carry level, m/s² */
  weight: number;
  /** flight path above the horizon now and when the stick was let go, rad */
  climb: number;
  held: number;
  /** how far the ship's up points up: 1 level, 0 on its side, −1 on its back */
  upright: number;
}

/** the angle of attack of the glide it ends in (about 6°), and the most lift it asks for, in weights */
export const GLIDE_ANGLE = 0.1;
const LOAD = 1.5;
/** how hard it pulls back to the held path: share of the weight per radian off it */
const GAIN = 2;

/** the flight path to hold when the stick is let go: as it is, but never downwards */
export const heldPath = (climb: number) => Math.max(0, climb);

/** the angle of attack the trim holds, rad */
export function trimAngle(i: TrimInput): number {
  if (!(i.slope > 0)) return 0;
  const lift = i.weight * (Math.cos(i.climb) - GAIN * (i.climb - i.held));
  const angle = Math.min(lift, LOAD * i.weight) / i.slope;
  // on its back the wings would pull the wrong way: let go
  return Math.max(0, Math.min(GLIDE_ANGLE, angle)) * Math.max(0, Math.min(1, 1 + 4 * i.upright));
}
