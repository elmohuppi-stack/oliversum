// Predicted flight path without thrust, the same model the game flies: a conic around one body at a
// time, switching bodies at the spheres of influence while the planets move on their orbits.
// Drag in the atmosphere is left out. Pure: no DOM, no WebGL.
import { Vector3 } from 'three';
import { positionAt, velocityAt, type Body, type StarSystem } from '../systems/standard';
import { soiStep } from '../systems/system';
import { bodyAt } from './frames';
import { orbitFromState, period, propagate } from './kepler';

/** node: stopped at the time asked for (a maneuver node) */
/** anything that knows where it will be (relative to the sun): a body, a station, a craft */
export interface Moving {
  at(time: number, out: Vector3): Vector3;
}

export type SegmentEnd = 'exit' | 'enter' | 'impact' | 'horizon' | 'node';

export interface Segment {
  /** the body the points are relative to */
  body: Body;
  /** positions relative to the body at the matching times */
  points: Vector3[];
  times: number[];
  end: SegmentEnd;
  /** index of the closest and farthest point, -1 when that extreme is at the start or end */
  peri: number;
  apo: number;
}

export interface Approach {
  /** time of the closest approach */
  t: number;
  /** distance between the centres, m */
  dist: number;
  /** ship and target relative to the sun at that time */
  ship: Vector3;
  target: Vector3;
}

export interface Prediction {
  segments: Segment[];
  approach: Approach | null;
  /** with `until`: where the ship is at that time, or null if it never gets there (impact) */
  final: { body: Body; pos: Vector3; vel: Vector3; t: number } | null;
}

export interface PredictOptions {
  /** most points per segment */
  maxPoints?: number;
  maxSegments?: number;
  /** stop at this time (game time) instead of after an orbit */
  until?: number;
}

const tmpR = new Vector3(), tmpV = new Vector3(), bp = new Vector3(), tp = new Vector3();

/** sun-frame horizon: past the outermost orbit or one period, whichever comes first */
function horizon(sys: StarSystem, body: Body, r: Vector3, v: Vector3): number {
  const mu = body.def.gm;
  const o = orbitFromState(mu, r, v);
  if (body === sys.sun) {
    const outer = Math.max(...sys.bodies.filter((b) => b.parent === sys.sun).map((b) => b.orbit!.ap));
    const cap = period(mu, outer * 1.1);
    return o.bound ? Math.min(period(mu, o.a), cap) : cap;
  }
  if (o.bound && o.apoapsis < body.def.soi) return period(mu, o.a);
  // leaves the sphere: generous, the exit ends the segment much earlier
  return 3 * period(mu, Math.max(body.def.soi, r.length()));
}

/**
 * Predicts the path from a ship at pos, vel relative to `body` at time t.
 * With a target, also finds the closest approach between ship and target centre.
 */
export function predict(sys: StarSystem, body: Body, pos: Vector3, vel: Vector3, t: number, target: Moving | null, opts: PredictOptions = {}): Prediction {
  const maxPoints = opts.maxPoints ?? 1500, maxSegments = opts.maxSegments ?? 4, until = opts.until;
  let final: Prediction['final'] = null;
  const segments: Segment[] = [];
  let approach: Approach | null = null;
  const r = pos.clone(), v = vel.clone();

  const positions = sys.bodies.map(() => new Vector3()), hp = new Vector3();
  /** which body pulls at rr (relative to b) at that time */
  const ownerAt = (b: Body, rr: Vector3, time: number) => {
    sys.bodies.forEach((x, i) => {
      if (!sys.unseen.has(x)) positionAt(x, time, positions[i]);
    });
    positionAt(b, time, hp).add(rr);
    return bodyAt(sys, hp, positions, sys.unseen);
  };
  // the next approach: while the distance only grows at first (two crafts drifting apart), that start is
  // not it; the closest point after the distance has shrunk once is. If it never shrinks: now.
  let first: Approach | null = null, lastD = Infinity, receding = true;
  const track = (b: Body, rr: Vector3, time: number) => {
    if (!target) return;
    positionAt(b, time, bp).add(rr);
    target.at(time, tp);
    const d = bp.distanceTo(tp);
    first ??= { t: time, dist: d, ship: bp.clone(), target: tp.clone() };
    if (receding && d < lastD && lastD !== Infinity) receding = false;
    lastD = d;
    if (receding) return;
    if (!approach || d < approach.dist) approach = { t: time, dist: d, ship: bp.clone(), target: tp.clone() };
  };

  for (let s = 0; s < maxSegments; s++) {
    const mu = body.def.gm;
    const isSun = body === sys.sun;
    const surface = body.def.radius + (body.def.seaLevel ?? 0);
    const T = until !== undefined ? Math.max(0, until - t) : horizon(sys, body, r, v);
    // around the sun the path is long and the spheres are small: more points
    const pts = isSun ? maxPoints * 4 : maxPoints;
    // step: a fraction of the local turning time, and short enough not to jump over a sphere of influence
    const stepFor = (rr: Vector3, vv: Vector3) => {
      const rl = rr.length();
      // a fraction of the time to fly past or to fall in, whichever is shorter
      let dt = Math.min(rl / Math.max(vv.length(), 1e-3), Math.sqrt((rl * rl * rl) / mu)) * 0.05;
      dt = Math.min(dt, soiStep(sys, body, vv.length(), 0.3));
      return Math.max(dt, T / pts);
    };
    const seg: Segment = { body, points: [r.clone()], times: [t], end: 'horizon', peri: -1, apo: -1 };
    segments.push(seg);
    track(body, r, t);
    const t0 = t;
    let next: Body | null = null;
    while (t - t0 < T && seg.points.length <= pts + 1) {
      const dt = Math.min(stepFor(r, v), T - (t - t0));
      propagate(mu, r, v, dt, tmpR, tmpV);
      const t1 = t + dt;
      // what happens within this step?
      let event: SegmentEnd | null = null;
      let hit: Body | null = null;
      if (tmpR.length() < surface) event = 'impact';
      else {
        const owner = ownerAt(body, tmpR, t1);
        if (owner !== body) {
          hit = owner;
          event = owner === sys.sun ? 'exit' : 'enter';
        }
      }
      if (!event) {
        r.copy(tmpR);
        v.copy(tmpV);
        t = t1;
        seg.points.push(r.clone());
        seg.times.push(t);
        track(body, r, t);
        continue;
      }
      // narrow the moment down by halving the step
      let lo = 0, hi = dt;
      const inside = (tau: number) => {
        propagate(mu, r, v, tau, tmpR, tmpV);
        if (event === 'impact') return tmpR.length() < surface;
        return ownerAt(body, tmpR, t + tau) !== body;
      };
      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        if (inside(mid)) hi = mid;
        else lo = mid;
      }
      propagate(mu, r, v, hi, tmpR, tmpV);
      r.copy(tmpR);
      v.copy(tmpV);
      t += hi;
      seg.points.push(r.clone());
      seg.times.push(t);
      track(body, r, t);
      seg.end = event;
      if (event !== 'impact') next = hit;
      break;
    }
    // closest and farthest point inside the segment
    if (until !== undefined && seg.end === 'horizon' && t >= until - 1e-6) {
      seg.end = 'node';
      final = { body, pos: r.clone(), vel: v.clone(), t };
    }
    let pi = 0, ai = 0;
    seg.points.forEach((p, i) => {
      if (p.length() < seg.points[pi].length()) pi = i;
      if (p.length() > seg.points[ai].length()) ai = i;
    });
    const last = seg.points.length - 1;
    const closedOrbit = seg.end === 'horizon' && last > 10;
    seg.peri = closedOrbit || (pi > 0 && pi < last) ? pi : -1;
    seg.apo = closedOrbit || (ai > 0 && ai < last) ? ai : -1;
    if (!next) break;
    // change the frame: add the old body's motion, take the new one's away
    r.add(positionAt(body, t, bp)).sub(positionAt(next, t, tp));
    v.add(velocityAt(body, t, bp)).sub(velocityAt(next, t, tp));
    body = next;
  }
  return { segments, approach: approach ?? first, final };
}
