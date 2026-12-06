// Time warp "on rails": without thrust the ship follows its conic exactly, so time can jump ahead.
// Moves ship and planets forward together, in small enough pieces not to step over a sphere of
// influence, and changes the frame like the game does. Pure: no DOM, no WebGL.
import type { Vector3 } from 'three';
import { setTime, type Body, type StarSystem } from '../systems/standard';
import { switchFrame } from './frames';
import { propagate } from './kepler';

/** low: closer to the ground than the highest mountains may reach (a tenth of the radius) */
export type CoastStop = 'low' | 'atmosphere' | null;

export interface CoastResult {
  body: Body;
  t: number;
  /** why it stopped early, or null when the whole time has passed */
  stop: CoastStop;
  /** the frames entered on the way, in order */
  switched: Body[];
}

/**
 * Advances the ship (pos, vel relative to body, changed in place) and the system by dt seconds from t.
 * Stops early when the ship would come down among the mountains or enter an atmosphere.
 */
export function coast(sys: StarSystem, body: Body, pos: Vector3, vel: Vector3, t: number, dt: number): CoastResult {
  const minSoi = Math.min(...sys.bodies.map((b) => b.def.soi));
  const maxPlanetSpeed = Math.max(...sys.bodies.map((b) => b.orbit!.a * b.orbit!.n));
  const end = t + dt;
  const switched: Body[] = [];
  const r1 = pos.clone(), v1 = vel.clone();
  while (t < end) {
    const mu = body.def.gm;
    const rl = pos.length(), vl = vel.length();
    let h = 0.02 * Math.min(rl / Math.max(vl, 1e-3), Math.sqrt((rl * rl * rl) / mu));
    h = Math.min(h, (0.1 * minSoi) / (vl + maxPlanetSpeed), end - t);
    propagate(mu, pos, vel, h, r1, v1);
    const p = body.def;
    const alt = r1.length() - p.radius - (p.seaLevel ?? 0);
    const stop: CoastStop = !p.star && p.atmosphere && alt < p.atmosphere.top ? 'atmosphere' : alt < p.radius * 0.1 ? 'low' : null;
    if (stop) {
      setTime(sys, t);
      return { body, t, stop, switched };
    }
    pos.copy(r1);
    vel.copy(v1);
    t += h;
    setTime(sys, t);
    const next = switchFrame(sys, body, pos, vel);
    if (next) {
      body = next;
      switched.push(next);
    }
  }
  return { body, t, stop: null, switched };
}
