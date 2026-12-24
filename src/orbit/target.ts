import { tr } from '../i18n';
// What can be a target: a body, a landing station on a body, a ship or an astronaut outside. Each knows
// where it is now and where it will be at a later time, which the prediction needs for the closest
// approach. A body moves on its own rails; a station turns with its body; a craft at rest turns with the
// ground, one in flight coasts on a Kepler orbit about the body it belongs to (no thrust is foreseen, and
// it is not followed out of that body's sphere: good enough for an approach nearby).
import { Quaternion, Vector3 } from 'three';
import { positionAt, type Body } from '../systems/standard';
import { propagate } from './kepler';

export interface Target {
  /** stable within a game, for saves: the body's id, station:<id>, ship:<name>, walker:<name> */
  id: string;
  name: string;
  /** the celestial body, when it is one */
  body: Body | null;
  /** relative to the sun, now */
  position: Vector3;
  velocity: Vector3;
  /** what counts as its surface for distances, m (0: a point) */
  radius: number;
  /** a pass nearer than this is an encounter worth stopping the time warp for, m */
  near: number;
  /** where it is at a time, relative to the sun (written to out) */
  at(time: number, out: Vector3): Vector3;
  /** false once it is gone (a ship destroyed, an astronaut back aboard) */
  alive(): boolean;
  /** on the ground, turning with its body (a station, a landed ship, a standing astronaut) */
  resting(): boolean;
  /** the body it belongs to (the map looks there) */
  around(): Body;
}

export function bodyTarget(b: Body): Target {
  return {
    id: b.def.id,
    name: b.def.name,
    body: b,
    get position() { return b.position; },
    get velocity() { return b.velocity; },
    radius: b.def.radius,
    near: b.def.soi * 3,
    at: (time, out) => positionAt(b, time, out),
    alive: () => true,
    resting: () => false,
    around: () => b,
  };
}

const q = new Quaternion(), tmp = new Vector3();

/** a point fixed on a turning body (body-frame offset from its centre) at a time, relative to the body */
function groundAt(b: Body, local: Vector3, time: number, out: Vector3): Vector3 {
  const sp = b.def.spin;
  if (!sp) return out.copy(local);
  q.setFromAxisAngle(sp.axis, sp.rate * time).multiply(sp.tilt);
  return out.copy(local).applyQuaternion(q);
}

/** the landing pad of a body: the base at home, or a landing station */
export function stationTarget(b: Body, now: () => number): Target {
  const p = b.def;
  const local = new Vector3(p.pad.x, p.pad.y, p.pad.z).normalize().multiplyScalar(p.radius + p.padHeight + p.padTop);
  const pos = new Vector3(), vel = new Vector3();
  const t: Target = {
    id: `station:${p.id}`,
    name: `${p.station ? tr('Station') : tr('Basis')} ${p.name}`,
    body: null,
    get position() { return groundAt(b, local, now(), pos).add(b.position); },
    get velocity() {
      groundAt(b, local, now(), tmp);
      return p.spin ? vel.crossVectors(p.spin.w, tmp).add(b.velocity) : vel.copy(b.velocity);
    },
    radius: 0,
    near: 2000,
    at: (time, out) => groundAt(b, local, time, out).add(positionAt(b, time, tmp)),
    alive: () => true,
    resting: () => true,
    around: () => b,
  };
  return t;
}

/** what a craft target needs to know of its craft, read when asked (it moves) */
export interface CraftRef {
  name: string;
  kind: 'ship' | 'walker';
  /** its state now, relative to its body */
  pos: () => Vector3;
  vel: () => Vector3;
  frame: () => Body;
  /** at rest on the ground (or on a ship there): it turns with the body */
  resting: () => boolean;
  alive: () => boolean;
}

export function craftTarget(c: CraftRef, now: () => number): Target {
  const pos = new Vector3(), vel = new Vector3(), r = new Vector3(), v = new Vector3(), local = new Vector3();
  return {
    id: `${c.kind}:${c.name}`,
    name: c.name,
    body: null,
    get position() { return pos.copy(c.pos()).add(c.frame().position); },
    get velocity() { return vel.copy(c.vel()).add(c.frame().velocity); },
    radius: 0,
    near: 2000,
    at(time, out) {
      const b = c.frame(), t0 = now();
      if (c.resting() && b.def.spin) {
        // back into the body frame of now, out with the turn at that time
        const sp = b.def.spin;
        q.setFromAxisAngle(sp.axis, sp.rate * t0).multiply(sp.tilt).invert();
        local.copy(c.pos()).applyQuaternion(q);
        return groundAt(b, local, time, out).add(positionAt(b, time, tmp));
      }
      if (b.def.gm <= 0 || c.resting()) return out.copy(c.pos()).add(positionAt(b, time, tmp));
      propagate(b.def.gm, c.pos(), c.vel(), time - t0, r, v);
      return out.copy(r).add(positionAt(b, time, tmp));
    },
    alive: c.alive,
    resting: c.resting,
    around: c.frame,
  };
}
