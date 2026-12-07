// The astronaut on foot: walking on the ground of a sphere, jumping, and a jetpack with a small supply of
// its own. Near the ground he stands upright along the local up; high up or in space he floats freely
// and the jetpack pushes along his own axes. Walking grips with the local gravity, so on a tiny moon a
// fast walk lifts off by itself. He cannot be hurt yet: water, lava and the sun only send him back to
// the ship. Planet frame like the ship; no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import { gravityAt } from '../physics/gravity';
import { groundRadius, seaRadius } from '../physics/ground';
import { basisQuat, tangent } from '../ship/flight';
import { clamp } from '../world/noise';
import type { PlanetDef } from '../world/types';

export const ASTRONAUT = {
  /** eye height over the feet, m */
  eye: 1.65,
  /** walking speed, m/s */
  walk: 4.5,
  /** speed of a jump straight up, m/s: about a metre high on Grünhafen, onto the landing pad */
  jump: 4.5,
  /** grip: most acceleration on the ground as a multiple of the local gravity, and at most this, m/s² */
  grip: 1.2,
  maxGrip: 15,
  /** steering in the air near the ground (a game's mercy, not physics): this share of the grip */
  airGrip: 0.15,
  /** jetpack: acceleration (m/s²) and how much delta-v a full pack holds (m/s) */
  jetAccel: 8,
  jetDv: 150,
  /** stands upright below this height over the ground, floats freely above it, m */
  upright: 60,
  /** turning with the keys, rad/s */
  turnRate: 2.2,
  /** reaches the ship to climb in from this distance, m */
  reach: 9,
  /** a step up higher than this is a wall (unless he jumps over it), m */
  step: 0.5,
};

export interface Astronaut {
  /** feet, planet frame */
  pos: Vector3;
  vel: Vector3;
  /** body: +Y up, +Z forward, +X left */
  rot: Quaternion;
  /** looking up (+) or down, rad; only for the camera */
  pitch: number;
  onGround: boolean;
  /** jetpack delta-v left, m/s */
  jet: number;
  /** jetpack acceleration of the last step, world frame */
  thrust: Vector3;
  /** height of the feet over the ground */
  altitude: number;
}

export interface FootInput {
  /** x right, y up (jetpack), z forward; each -1..1 */
  move: Vector3;
  jump: boolean;
  /** turning with the keys, -1 left .. 1 right */
  turn: number;
}

export type FootEvent = { type: 'landed'; speed: number } | { type: 'lost'; cause: 'water' | 'lava' | 'sun' } | { type: 'empty' };

export const noFootInput = (): FootInput => ({ move: new Vector3(), jump: false, turn: 0 });

export function newAstronaut(pos: Vector3, vel: Vector3, rot: Quaternion): Astronaut {
  return { pos: pos.clone(), vel: vel.clone(), rot: rot.clone(), pitch: 0, onGround: false, jet: ASTRONAUT.jetDv, thrust: new Vector3(), altitude: 0 };
}

const up = new Vector3(), g = new Vector3(), fwd = new Vector3(), right = new Vector3(), bodyUp = new Vector3();
const want = new Vector3(), vt = new Vector3(), jb = new Vector3(), prev = new Vector3(), qa = new Quaternion(), qb = new Quaternion();

/** turns the view: yaw turns the body; pitch tilts the look, or the whole body when floating */
export function look(a: Astronaut, yaw: number, pitch: number) {
  bodyUp.set(0, 1, 0).applyQuaternion(a.rot);
  a.rot.premultiply(qa.setFromAxisAngle(bodyUp, -yaw)).normalize();
  if (floating(a)) {
    right.set(1, 0, 0).applyQuaternion(a.rot);
    a.rot.premultiply(qa.setFromAxisAngle(right, pitch)).normalize();
  } else a.pitch = clamp(a.pitch - pitch, -1.45, 1.45);
}

export const floating = (a: Astronaut) => a.altitude > ASTRONAUT.upright;

/** advances the astronaut by dt seconds */
export function stepAstronaut(a: Astronaut, inp: FootInput, p: PlanetDef, dt: number, opts: { infiniteFuel?: boolean } = {}): FootEvent[] {
  const ev: FootEvent[] = [];
  up.copy(a.pos).normalize();
  gravityAt(p, a.pos, g);
  const ground = p.star ? p.radius : groundRadius(p, up);
  a.altitude = a.pos.length() - ground;

  // ---------- attitude: upright near the ground, free above ----------
  if (inp.turn) {
    bodyUp.set(0, 1, 0).applyQuaternion(a.rot);
    a.rot.premultiply(qa.setFromAxisAngle(bodyUp, -inp.turn * ASTRONAUT.turnRate * dt)).normalize();
  }
  if (!floating(a)) {
    tangent(fwd.set(0, 0, 1).applyQuaternion(a.rot), up);
    basisQuat(up, fwd, qb);
    if (a.onGround) a.rot.copy(qb);
    else a.rot.slerp(qb, 1 - Math.exp(-4 * dt));
  } else a.pitch *= Math.exp(-3 * dt);

  // ---------- jetpack ----------
  // floating, the move keys push; near the ground only while the jetpack is on (up or down held), so a
  // jump forward costs nothing
  a.thrust.set(0, 0, 0);
  const jetUp = a.onGround ? Math.max(0, inp.move.y) : inp.move.y;
  const sideways = !a.onGround && (floating(a) || jetUp !== 0);
  if (a.jet > 0 || opts.infiniteFuel) {
    jb.set(sideways ? -inp.move.x : 0, jetUp, sideways ? inp.move.z : 0);
    if (jb.lengthSq() > 1) jb.normalize();
    a.thrust.copy(jb).multiplyScalar(ASTRONAUT.jetAccel).applyQuaternion(a.rot);
    if (!opts.infiniteFuel) {
      const use = a.thrust.length() * dt;
      if (use > 0) {
        a.jet = Math.max(0, a.jet - use);
        if (a.jet === 0) ev.push({ type: 'empty' });
      }
    }
  }

  // ---------- walking: the feet push against the ground, as hard as gravity lets them ----------
  // in a jump near the ground a little of it is left, so he can land on a ledge; floating, none
  if (a.onGround || !floating(a)) {
    fwd.set(0, 0, 1).applyQuaternion(a.rot);
    tangent(fwd, up);
    right.crossVectors(fwd, up);
    want.copy(fwd).multiplyScalar(inp.move.z * ASTRONAUT.walk).addScaledVector(right, inp.move.x * ASTRONAUT.walk);
    vt.copy(a.vel).addScaledVector(up, -a.vel.dot(up));
    want.sub(vt);
    const lim = Math.min(ASTRONAUT.maxGrip, ASTRONAUT.grip * g.length()) * dt * (a.onGround ? 1 : ASTRONAUT.airGrip);
    // in the air it only steers where a key asks, it does not brake
    if (!a.onGround && inp.move.x === 0 && inp.move.z === 0) want.set(0, 0, 0);
    if (want.length() > lim) want.setLength(lim);
    a.vel.add(want);
    if (inp.jump && a.onGround) {
      a.vel.addScaledVector(up, ASTRONAUT.jump);
      a.onGround = false;
    }
  }

  a.vel.addScaledVector(g, dt).addScaledVector(a.thrust, dt);
  prev.copy(a.pos);
  a.pos.addScaledVector(a.vel, dt);

  // ---------- ground ----------
  up.copy(a.pos).normalize();
  if (p.star) {
    if (a.pos.length() < p.radius + 2) ev.push({ type: 'lost', cause: 'sun' });
    a.onGround = false;
    return ev;
  }
  let gr = groundRadius(p, up);
  if (gr - a.pos.length() > ASTRONAUT.step) {
    // a wall higher than a step over the feet (the edge of the landing pad, a rock face): stop in front
    // of it, but keep rising or falling; a jump that gets the feet high enough goes over it
    const r = a.pos.length();
    vt.copy(a.vel).addScaledVector(up, -a.vel.dot(up));
    a.vel.sub(vt);
    a.pos.copy(prev).setLength(r);
    up.copy(a.pos).normalize();
    gr = groundRadius(p, up);
  }
  const r = a.pos.length();
  const vUp = a.vel.dot(up);
  vt.copy(a.vel).addScaledVector(up, -vUp);
  // fast enough over a tiny moon, the ground curves away under the feet
  const flung = vt.lengthSq() / r > g.length();
  if (r <= gr) {
    a.pos.setLength(gr);
    if (vUp < 0) {
      if (!a.onGround && -vUp > 1.5) ev.push({ type: 'landed', speed: -vUp });
      a.vel.addScaledVector(up, -vUp);
    }
    a.onGround = !flung || a.onGround;
  } else if (a.onGround && r - gr < 0.35 && vUp < 1 && !flung && !inp.jump && jetUp <= 0) {
    // walking down a slope: stay on the ground
    a.pos.setLength(gr);
    if (vUp > 0) a.vel.addScaledVector(up, -vUp);
  } else a.onGround = false;
  a.altitude = a.pos.length() - gr;

  if (p.seaLevel !== null && a.pos.length() < seaRadius(p) - 0.8) ev.push({ type: 'lost', cause: p.liquid === 'lava' ? 'lava' : 'water' });
  return ev;
}
