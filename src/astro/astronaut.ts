// The astronaut: a rigid body of about 100 kg, like a Kerbal. Standing, his legs hold him upright and
// he walks on the ground of a sphere (or on a ship's back), as hard as gravity lets his feet grip. In
// the air he is a free rigid body: he keeps the spin he has, the jetpack pushes and with its small
// thrusters turns him (both cost its supply). A hard landing, a steep slope or a ship knocking into him
// throws him down; he tumbles, comes to rest and gets up again. He cannot be hurt yet: water, lava and
// the sun only send him back to the ship. Planet frame like the ship; no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import { gravityAt } from '../physics/gravity';
import { groundNormal, groundRadius, seaRadius, slopeNormal } from '../physics/ground';
import { contact, newHit, pointVel, sphereVsShape, type Body, type Solid } from '../physics/rigid';
import type { MeshHit } from '../physics/trimesh';
import { basisQuat, tangent } from '../ship/flight';
import { clamp } from '../world/noise';
import { intoBody, outOfBody, pseudoForces, spinAhead, turning } from '../physics/spin';
import type { PlanetDef } from '../world/types';

export const ASTRONAUT = {
  /** eye height over the feet, m */
  eye: 1.65,
  /** walking speed, m/s */
  walk: 4.5,
  /** speed of a jump straight up, m/s: about a metre high on Grünhafen, onto the landing pad */
  jump: 4.5,
  /**
   * grip: how hard his feet speed him up or stop him, m/s² (a person stops from a run within a step, so
   * hardly any sliding). Less on low gravity, by the square root of g / 9.81, but never under floorGrip
   * of it: a game's mercy, else he would walk on a small moon as on ice.
   */
  grip: 25,
  floorGrip: 0.35,
  /** faster than this over the ground (landing or standing) he stumbles and tumbles, m/s */
  trip: 7,
  /** steering in the air near the ground (a game's mercy, not physics): this share of the grip */
  airGrip: 0.15,
  /** jetpack: acceleration (m/s²) and how much delta-v a full pack holds (m/s) */
  jetAccel: 8,
  jetDv: 150,
  /** jetpack thrusters for turning: most angular acceleration (rad/s²) and their lever arm (m) */
  packTurn: 4,
  packArm: 0.4,
  /** stands upright below this height over the ground, floats freely above it, m */
  upright: 60,
  /** turning with the keys, rad/s */
  turnRate: 2.2,
  /** reaches the ship to climb in from this distance, m */
  reach: 9,
  /** a step up higher than this is a wall (unless he jumps over it), m */
  step: 0.5,
  /** with the suit and the jetpack, kg */
  mass: 100,
  /** inertia per unit mass about his left, up and forward axes, m² (a body 1.8 m tall) */
  inertia: new Vector3(0.3, 0.06, 0.3),
  /** centre of mass over the feet, m */
  com: 0.95,
  /** contact spheres: feet, body, head (height of the centre over the feet, radius), m */
  spheres: [{ y: 0.15, r: 0.15 }, { y: 0.9, r: 0.28 }, { y: 1.55, r: 0.22 }],
  /**
   * what sticks out of that line and touches the ground only when he lies or tumbles (x to his left, y up,
   * z forward, from the feet, m). Three spheres in a row are a cylinder: he rolls like a wheel for ever, so
   * rolling needed its own damping. These make him lumpy, and the rolling dies out of the bumps.
   */
  limbs: [
    // eight lumps spiralling up his body (arms, knees, shoulders), 0.38 m off the axis
    ...Array.from({ length: 8 }, (_, k) => ({ x: Math.cos(k * 2.4) * 0.38, y: 0.35 + (1.2 * k) / 7, z: Math.sin(k * 2.4) * 0.38, r: 0.13 })),
    { x: 0, y: 1.1, z: -0.32, r: 0.2 }, // the jetpack on his back
  ] as { x: number; y: number; z: number; r: number }[],
  /** lands on his feet when he tilts less than this (rad) and comes down slower than fallSpeed (m/s) */
  maxTilt: 0.6,
  fallSpeed: 8,
  /** slides and falls on ground steeper than this, rad (about 46°) */
  maxSlope: 0.8,
  /** a ship pushing into him faster than this knocks him down, m/s */
  knock: 3,
  /** lies at least this long before getting up, and getting up takes this long, s */
  downTime: 1,
  riseTime: 0.7,
  /** tumbling over the ground */
  bounce: 0.15,
  friction: 0.7,
  /**
   * lying on the ground, a little viscous damping, 1/s (arms and legs flailing, the air): the rolling dies
   * out of the bumps of his shape, not out of this (see limbs; before 0.6.70 it was 2/s, which held him at
   * about 2 m/s on any slope, and his three spheres in a row rolled like a wheel)
   */
  rollDamp: 0.3,
  /** getting up needs him slower than this over what he lies on, m/s, and a spin under this, rad/s */
  riseSpeed: 1,
  riseSpin: 1.6,
  /** lying, the fastest he bounces up off the ground, m/s */
  tumbleBounce: 1.5,
};

/** standing on his feet, in the air (jumping, falling or floating), lying, getting up */
export type Pose = 'stand' | 'air' | 'down' | 'rise';

export interface Astronaut {
  /** feet, planet frame */
  pos: Vector3;
  /** velocity of the centre of mass */
  vel: Vector3;
  /** body: +Y up (feet to head), +Z forward, +X left */
  rot: Quaternion;
  /** angular velocity, world frame, rad/s */
  spin: Vector3;
  /** the attitude he wants: near the ground only its heading counts, floating all of it */
  aim: Quaternion;
  /** looking up (+) or down, rad; only for the camera */
  pitch: number;
  pose: Pose;
  /** standing or getting up */
  onGround: boolean;
  /** jetpack delta-v left, m/s */
  jet: number;
  /** jetpack acceleration of the last step, world frame */
  thrust: Vector3;
  /** jetpack turning thrusters of the last step, angular acceleration, body frame */
  turning: Vector3;
  /** height of the feet over the ground (or the ship below) */
  altitude: number;
  /** lying: seconds at rest; getting up: seconds since it began; standing: seconds on too steep ground */
  timer: number;
  riseFrom: Quaternion;
  /** standing: seconds standing still on what is under him; otherwise 0 */
  still: number;
  /** standing: the state of the solid under his feet (a ship's), null on the ground */
  standsOn: object | null;
}

export interface FootInput {
  /** x right, y up (jetpack), z forward; each -1..1 */
  move: Vector3;
  jump: boolean;
  /** turning with the keys, -1 left .. 1 right */
  turn: number;
}

export type FootEvent =
  | { type: 'landed'; speed: number }
  | { type: 'fell'; speed: number }
  | { type: 'lost'; cause: 'water' | 'lava' | 'sun' }
  | { type: 'empty' };

export interface FootOptions {
  infiniteFuel?: boolean;
  /** ships and other solid things he can bump into and stand on */
  solids?: Solid[];
}

export const noFootInput = (): FootInput => ({ move: new Vector3(), jump: false, turn: 0 });

export function newAstronaut(pos: Vector3, vel: Vector3, rot: Quaternion): Astronaut {
  return {
    pos: pos.clone(), vel: vel.clone(), rot: rot.clone(), spin: new Vector3(), aim: rot.clone(), pitch: 0, pose: 'air', onGround: false,
    jet: ASTRONAUT.jetDv, thrust: new Vector3(), turning: new Vector3(), altitude: 0, timer: 0, riseFrom: new Quaternion(), still: 0, standsOn: null,
  };
}

/** standing upright on the ground at once (getting out of a landed ship) */
export function standUp(a: Astronaut) {
  a.pose = 'stand';
  a.onGround = true;
  a.spin.set(0, 0, 0);
  upright(a.rot, tmp.copy(a.pos).normalize(), a.rot);
  a.aim.copy(a.rot);
}

export const floating = (a: Astronaut) => a.pose === 'air' && a.altitude > ASTRONAUT.upright;

/** standing still on his feet for a moment: like a ship at rest, he may go into the time warp */
export const atRest = (a: Astronaut) => a.pose === 'stand' && a.still > 0.5;

const up = new Vector3(), g = new Vector3(), fwd = new Vector3(), right = new Vector3(), axis = new Vector3();
const want = new Vector3(), vt = new Vector3(), jb = new Vector3(), prev = new Vector3(), com = new Vector3(), arm = new Vector3();
const c = new Vector3(), n = new Vector3(), dirV = new Vector3(), supVel = new Vector3(), rel = new Vector3(), tmp = new Vector3();
const qa = new Quaternion(), qb = new Quaternion(), qInv = new Quaternion(), qe = new Quaternion(), sq = new Quaternion(), sl = new Vector3(), sd = new Vector3(), sn = new Vector3(), sb = new Vector3();
const mhit: MeshHit = { normal: new Vector3(), point: new Vector3(), depth: 0 };
const hit = newHit();
/** the centres of the spheres that touched something in the last step (getting up looks for a floor under them) */
const touchAt = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
const cand = new Vector3(), best = new Vector3(), away = new Vector3();

/** upright along upDir, facing the heading of q */
function upright(q: Quaternion, upDir: Vector3, out: Quaternion): Quaternion {
  const f = axis.set(0, 0, 1).applyQuaternion(q);
  // lying on the back or the belly the nose points along up: then the head shows the way
  if (Math.abs(f.dot(upDir)) > 0.9) f.set(0, 1, 0).applyQuaternion(q);
  return basisQuat(upDir, tangent(f, upDir), out);
}

/** turns the view: yaw turns him (or what he wants to face); pitch tilts the look, or floating the body */
export function look(a: Astronaut, yaw: number, pitch: number) {
  if (floating(a)) {
    tmp.set(0, 1, 0).applyQuaternion(a.aim);
    a.aim.premultiply(qa.setFromAxisAngle(tmp, -yaw));
    tmp.set(1, 0, 0).applyQuaternion(a.aim);
    a.aim.premultiply(qa.setFromAxisAngle(tmp, pitch)).normalize();
    return;
  }
  tmp.copy(a.pos).normalize();
  qa.setFromAxisAngle(tmp, -yaw);
  a.aim.premultiply(qa).normalize();
  if (a.pose === 'stand') a.rot.premultiply(qa).normalize();
  a.pitch = clamp(a.pitch - pitch, -1.45, 1.45);
}

/** the frame the camera looks from: upright facing the aim near the ground, the body when floating */
export function viewFrame(a: Astronaut, out: Quaternion): Quaternion {
  if (floating(a)) return out.copy(a.rot);
  return upright(a.aim, tmp.copy(a.pos).normalize(), out);
}

/** centre of mass, world */
export const centre = (a: Astronaut, out: Vector3) => out.set(0, ASTRONAUT.com, 0).applyQuaternion(a.rot).add(a.pos);

interface Support {
  r: number;
  solid: Solid | null;
}

/** what is under the feet: the ground, or the top of a solid (a ship's back) if that is higher */
function support(p: PlanetDef, feet: Vector3, upDir: Vector3, solids: Solid[], out: Support): Support {
  out.r = groundRadius(p, upDir);
  out.solid = null;
  for (const sol of solids) {
    const s = sol.state;
    // a plain ball (a rock without its shape) is no floor; a rock with its triangles is
    if (sol.ball !== undefined && !sol.mesh) continue;
    const level = sl.set(0, 1, 0).applyQuaternion(s.rot).dot(upDir);
    sq.copy(s.rot).invert();
    if (sol.mesh) {
      // a ray down from a step above the feet: the first surface it meets, if flat enough to stand on
      sl.copy(feet).addScaledVector(upDir, ASTRONAUT.step).sub(s.pos).applyQuaternion(sq);
      sd.copy(upDir).negate().applyQuaternion(sq);
      const t = sol.mesh.ray(sl, sd, ASTRONAUT.step + 0.4, sn);
      if (t < 0 || -sn.dot(sd) < Math.cos(ASTRONAUT.maxSlope)) continue;
      // only a floor if his body fits there (the ray may start inside a part, say an open engine)
      const body = ASTRONAUT.spheres[1];
      sb.copy(sl).addScaledVector(sd, t - body.y);
      if (sol.mesh.sphere(sb, body.r, mhit) && mhit.depth > 0.05) continue;
      const r = feet.length() + ASTRONAUT.step - t;
      if (r > out.r) {
        out.r = r;
        out.solid = sol;
      }
      continue;
    }
    if (level < 0.7) continue;
    sl.copy(feet).sub(s.pos).applyQuaternion(sq);
    for (const b of sol.boxes) {
      if (Math.abs(sl.x - b.center.x) > b.half.x + 0.05 || Math.abs(sl.z - b.center.z) > b.half.z + 0.05) continue;
      const dy = b.center.y + b.half.y - sl.y;
      if (dy < -0.4 || dy > ASTRONAUT.step) continue;
      const r = feet.length() + dy * level;
      if (r > out.r) {
        out.r = r;
        out.solid = sol;
      }
    }
  }
  return out;
}

const sup: Support = { r: 0, solid: null };
/** the astronaut as a rigid body for contacts; its state fields point at his own while a step runs */
const me: Body = { state: { pos: com, vel: new Vector3(), rot: new Quaternion(), spin: new Vector3() }, mass: ASTRONAUT.mass, inertia: ASTRONAUT.inertia, fixed: false };
const bind = (a: Astronaut) => {
  me.state.vel = a.vel;
  me.state.rot = a.rot;
  me.state.spin = a.spin;
};

/** velocity of the support under the feet (zero for the ground) */
function supportVel(a: Astronaut, out: Vector3): Vector3 {
  out.set(0, 0, 0);
  if (sup.solid) pointVel(sup.solid.state, rel.copy(a.pos).sub(sup.solid.state.pos), out);
  return out;
}

const qEnd = new Quaternion();

/**
 * Advances the astronaut by dt seconds. Near a turning body, or on his feet, the step is taken in the body
 * frame (see physics/spin.ts), and so are the solids around him for its length.
 */
export function stepAstronaut(a: Astronaut, inp: FootInput, p: PlanetDef, dt: number, opts: FootOptions = {}): FootEvent[] {
  const sp = p.spin;
  if (!sp || sp.rate === 0 || !(a.pose !== 'air' || turning(p, a.pos))) return stepIn(a, inp, p, dt, opts);
  const solids = opts.solids ?? [];
  for (const sol of solids) intoBody(p, sol.state);
  intoBody(p, a);
  a.aim.premultiply(sp.qi);
  a.riseFrom.premultiply(sp.qi);
  pseudoForces(p, a.pos, a.vel, dt);
  const ev = stepIn(a, inp, p, dt, opts);
  // the solids step themselves: back with the same rotation; he with the one at the end of the step
  for (const sol of solids) outOfBody(p, sol.state);
  spinAhead(p, dt, qEnd);
  outOfBody(p, a, qEnd);
  a.aim.premultiply(qEnd).normalize();
  a.riseFrom.premultiply(qEnd).normalize();
  a.thrust.applyQuaternion(qEnd);
  return ev;
}

function stepIn(a: Astronaut, inp: FootInput, p: PlanetDef, dt: number, opts: FootOptions): FootEvent[] {
  const ev: FootEvent[] = [];
  const solids = opts.solids ?? [];
  up.copy(a.pos).normalize();
  gravityAt(p, a.pos, g);
  if (p.star) {
    sup.r = p.radius;
    sup.solid = null;
  } else support(p, a.pos, up, solids, sup);
  a.altitude = a.pos.length() - sup.r;
  supportVel(a, supVel);

  if (inp.turn) {
    const turn = -inp.turn * ASTRONAUT.turnRate * dt;
    if (floating(a)) a.aim.premultiply(qa.setFromAxisAngle(tmp.set(0, 1, 0).applyQuaternion(a.aim), turn)).normalize();
    else a.aim.premultiply(qa.setFromAxisAngle(up, turn)).normalize();
  }

  // ---------- jetpack: pushes, and its small thrusters turn him ----------
  // floating, the move keys push; near the ground only while the jetpack is on (up or down held), so a
  // jump forward costs nothing. Lying or getting up, no jetpack.
  a.thrust.set(0, 0, 0);
  a.turning.set(0, 0, 0);
  const can = a.jet > 0 || !!opts.infiniteFuel;
  const free = a.pose === 'air';
  const jetUp = a.pose === 'stand' ? Math.max(0, inp.move.y) : free ? inp.move.y : 0;
  const sideways = free && (floating(a) || jetUp !== 0);
  if (can) {
    jb.set(sideways ? -inp.move.x : 0, jetUp, sideways ? inp.move.z : 0);
    if (jb.lengthSq() > 1) jb.normalize();
    a.thrust.copy(jb).multiplyScalar(ASTRONAUT.jetAccel).applyQuaternion(a.rot);
    if (free) {
      // towards the wanted attitude (upright near the ground), PD with limited torque, body frame
      const target = floating(a) ? a.aim : upright(a.aim, up, qb);
      qInv.copy(a.rot).invert();
      qe.copy(target).multiply(qInv);
      if (qe.w < 0) qe.set(-qe.x, -qe.y, -qe.z, -qe.w);
      const s = Math.sqrt(Math.max(0, 1 - qe.w * qe.w));
      const angle = 2 * Math.acos(clamp(qe.w, -1, 1));
      const t = a.turning.set(qe.x, qe.y, qe.z);
      if (s > 1e-6) t.multiplyScalar(angle / s);
      t.multiplyScalar(12).addScaledVector(a.spin, -7).applyQuaternion(qInv);
      const m = ASTRONAUT.packTurn;
      t.set(clamp(t.x, -m, m), clamp(t.y, -m, m), clamp(t.z, -m, m));
      // tiny corrections are not worth a puff
      if (t.lengthSq() < 0.0004) t.set(0, 0, 0);
    }
    if (!opts.infiniteFuel) {
      const I = ASTRONAUT.inertia, t = a.turning;
      const turning = (Math.abs(t.x) * I.x + Math.abs(t.y) * I.y + Math.abs(t.z) * I.z) / ASTRONAUT.packArm;
      const use = (a.thrust.length() + turning) * dt;
      if (use > 0) {
        a.jet = Math.max(0, a.jet - use);
        if (a.jet === 0) ev.push({ type: 'empty' });
      }
    }
  }
  // without the jetpack nothing turns him in space: what he wants follows what he is
  if (!can && floating(a)) a.aim.copy(a.rot);
  if (floating(a)) a.pitch *= Math.exp(-3 * dt);

  if (a.pose === 'stand') stand(a, inp, p, dt, ev, solids, jetUp);
  else if (a.pose === 'rise') rise(a, dt);
  else tumble(a, inp, p, dt, ev, solids);

  if (p.star) {
    if (a.pos.length() < p.radius + 2) ev.push({ type: 'lost', cause: 'sun' });
  } else if (p.seaLevel !== null && centre(a, tmp).length() < seaRadius(p) - 0.2) {
    ev.push({ type: 'lost', cause: p.liquid === 'lava' ? 'lava' : 'water' });
  }
  a.onGround = a.pose === 'stand' || a.pose === 'rise';
  if (a.pose !== 'stand') {
    a.still = 0;
    a.standsOn = null;
  }
  return ev;
}

/** how hard the feet can push at this gravity, m/s² */
const gripAt = (g: number) => ASTRONAUT.grip * Math.max(ASTRONAUT.floorGrip, Math.min(1, Math.sqrt(g / 9.81)));

/** on his feet: walking with the grip gravity gives, the ground (or the ship) holds him up */
function stand(a: Astronaut, inp: FootInput, p: PlanetDef, dt: number, ev: FootEvent[], solids: Solid[], jetUp: number) {
  upright(a.aim, up, a.rot);
  a.spin.set(0, 0, 0);

  // ground steeper than he can stand on: after a moment he slips and falls
  if (!sup.solid && !p.star) {
    slopeNormal(p, up, n);
    a.timer = n.dot(up) < Math.cos(ASTRONAUT.maxSlope) ? a.timer + dt : 0;
    if (a.timer > 0.3) {
      fall(a, ev, 0);
      return;
    }
  } else a.timer = 0;

  // far faster over the ground than he can run (pushed, or down a slope with the jetpack): he stumbles
  rel.copy(a.vel).sub(supVel);
  if (rel.addScaledVector(up, -rel.dot(up)).length() > ASTRONAUT.trip) {
    fall(a, ev, 0);
    return;
  }

  // the feet push against the ground (relative to what he stands on), as hard as gravity lets them
  fwd.set(0, 0, 1).applyQuaternion(a.rot);
  tangent(fwd, up);
  right.crossVectors(fwd, up);
  want.copy(fwd).multiplyScalar(inp.move.z * ASTRONAUT.walk).addScaledVector(right, inp.move.x * ASTRONAUT.walk).add(supVel);
  rel.copy(a.vel).sub(supVel);
  vt.copy(a.vel).addScaledVector(up, -rel.dot(up));
  want.sub(vt);
  want.addScaledVector(up, -want.dot(up));
  const lim = gripAt(g.length()) * dt;
  if (want.length() > lim) want.setLength(lim);
  a.vel.add(want);
  if (inp.jump) a.vel.addScaledVector(up, ASTRONAUT.jump);

  a.vel.addScaledVector(g, dt).addScaledVector(a.thrust, dt);
  prev.copy(a.pos);
  a.pos.addScaledVector(a.vel, dt);
  up.copy(a.pos).normalize();
  if (p.star) {
    a.pose = 'air';
    return;
  }

  // walls: a step higher than he can climb (the edge of the landing pad, a rock face) stops him, but he
  // keeps rising or falling, so a jump that gets the feet high enough goes over it
  support(p, a.pos, up, solids, sup);
  if (sup.r - a.pos.length() > ASTRONAUT.step) {
    const r = a.pos.length();
    vt.copy(a.vel).addScaledVector(up, -a.vel.dot(up));
    a.vel.sub(vt);
    a.pos.copy(prev).setLength(r);
    up.copy(a.pos).normalize();
    support(p, a.pos, up, solids, sup);
  }
  // the sides of solids push him back; a ship running into him knocks him over
  if (bumpSides(a, solids)) {
    // the knock itself turned him (as a rigid body): no extra tip on top
    fall(a, ev, 0, false);
    return;
  }

  supportVel(a, supVel);
  const r = a.pos.length(), gr = sup.r;
  const vUp = rel.copy(a.vel).sub(supVel).dot(up);
  vt.copy(a.vel).sub(supVel).addScaledVector(up, -vUp);
  // fast enough over a tiny moon, the ground curves away under the feet
  const flung = vt.lengthSq() / r > g.length();
  if (r <= gr) {
    a.pos.setLength(gr);
    if (vUp < 0) a.vel.addScaledVector(up, -vUp);
    if (flung) a.pose = 'air';
  } else if (r - gr < 0.35 && vUp < 1 && !flung && !inp.jump && jetUp <= 0) {
    // walking down a slope: stay on the ground
    a.pos.setLength(gr);
    if (vUp > 0) a.vel.addScaledVector(up, -vUp);
  } else a.pose = 'air';
  a.altitude = a.pos.length() - gr;
  // standing still: not moving over what he stands on, and nothing pushing
  const calm = rel.copy(a.vel).sub(supVel).length() < 0.05 && inp.move.lengthSq() === 0 && !inp.jump;
  a.still = calm ? a.still + dt : 0;
  a.standsOn = sup.solid?.state ?? null;
}

/** pushes him out of the sides of solids; true when one ran into him hard enough to throw him down */
function bumpSides(a: Astronaut, solids: Solid[]): boolean {
  let knocked = false;
  for (const sol of solids) {
    for (const sp of ASTRONAUT.spheres.slice(1)) {
      c.copy(up).multiplyScalar(sp.y).add(a.pos);
      if (!sphereVsShape(c, sp.r, sol, hit)) continue;
      const vs = pointVel(sol.state, tmp.copy(hit.point).sub(sol.state.pos), dirV);
      const closing = rel.copy(a.vel).sub(vs).dot(hit.normal);
      if (-closing > ASTRONAUT.knock && !sol.fixed) {
        // a real knock: as a rigid body against the ship, and down he goes
        centre(a, com);
        bind(a);
        arm.copy(hit.point).sub(com);
        contact(me, arm, sol, tmp.copy(hit.point).sub(sol.state.pos), hit.normal, 0.2, 0.5);
        knocked = true;
      } else {
        // walking, a wall only stops him sideways (a slanted edge must not lift him off his feet);
        // an overhang above his head stops him rising
        const nu = hit.normal.dot(up);
        if (Math.abs(nu) < 0.7) {
          n.copy(hit.normal).addScaledVector(up, -nu).normalize();
          const side = rel.copy(a.vel).sub(vs).dot(n);
          if (side < 0) a.vel.addScaledVector(n, -side);
          a.pos.addScaledVector(n, hit.depth);
        } else if (nu < 0 && closing < 0) a.vel.addScaledVector(up, closing);
      }
    }
  }
  return knocked;
}

/**
 * down he goes. tip: standing, the legs give way and he tips over the way he was moving (or forward); not
 * after a knock or a bump in the air, where the contact itself already turned him as hard as it should.
 */
function fall(a: Astronaut, ev: FootEvent[], speed: number, tip = true) {
  a.pose = 'down';
  a.timer = 0;
  ev.push({ type: 'fell', speed });
  const u = tmp.copy(a.pos).normalize();
  const dir = dirV.copy(a.vel).addScaledVector(u, -a.vel.dot(u));
  if (!tip) return;
  if (dir.lengthSq() < 0.25) dir.set(0, 0, 1).applyQuaternion(a.rot).addScaledVector(u, -dir.dot(u));
  if (dir.lengthSq() < 1e-6) return;
  // turning about up × dir tips the head towards dir; the faster he goes, the harder he tumbles over
  const fast = Math.min(3, 0.2 * dir.length());
  a.spin.addScaledVector(n.crossVectors(u, dir.normalize()), 2.5 + fast);
}

/** getting up: from lying to standing, the feet stay where they are */
function rise(a: Astronaut, dt: number) {
  a.timer += dt;
  a.vel.set(0, 0, 0);
  a.spin.set(0, 0, 0);
  const t = Math.min(1, a.timer / ASTRONAUT.riseTime);
  upright(a.aim, up, qb);
  a.rot.slerpQuaternions(a.riseFrom, qb, t * t * (3 - 2 * t));
  if (t >= 1) {
    a.pose = 'stand';
    a.timer = 0;
  }
}

/** in the air or lying: a free rigid body with spheres that touch the ground and solids */
function tumble(a: Astronaut, inp: FootInput, p: PlanetDef, dt: number, ev: FootEvent[], solids: Solid[]) {
  // near the ground, a little steering in a jump, so he can land on a ledge (none floating, none lying)
  if (a.pose === 'air' && !floating(a) && (inp.move.x !== 0 || inp.move.z !== 0)) {
    fwd.set(0, 0, 1).applyQuaternion(upright(a.aim, up, qb));
    tangent(fwd, up);
    right.crossVectors(fwd, up);
    want.copy(fwd).multiplyScalar(inp.move.z * ASTRONAUT.walk).addScaledVector(right, inp.move.x * ASTRONAUT.walk);
    want.sub(vt.copy(a.vel).addScaledVector(up, -a.vel.dot(up)));
    const lim = gripAt(g.length()) * ASTRONAUT.airGrip * dt;
    if (want.length() > lim) want.setLength(lim);
    a.vel.add(want);
  }
  // integrate about the centre of mass
  centre(a, com);
  a.vel.addScaledVector(g, dt).addScaledVector(a.thrust, dt);
  a.spin.addScaledVector(tmp.copy(a.turning).applyQuaternion(a.rot), dt);
  com.addScaledVector(a.vel, dt);
  const w = a.spin.length();
  if (w > 1e-9) a.rot.premultiply(qa.setFromAxisAngle(tmp.copy(a.spin).divideScalar(w), w * dt)).normalize();

  // contacts of the three spheres
  bind(a);
  let feetOnly = true, touched = false, worst = 0, feetSolid: Solid | null = null, nTouch = 0;
  let lyingOn = null as Solid | null;
  // the lumps count only while he lies or tumbles: in a jump or a drift they would only be in the way
  const all: { x?: number; y: number; z?: number; r: number }[] = a.pose === 'down' ? [...ASTRONAUT.spheres, ...ASTRONAUT.limbs] : ASTRONAUT.spheres;
  all.forEach((sp, i) => {
    c.set(sp.x ?? 0, sp.y - ASTRONAUT.com, sp.z ?? 0).applyQuaternion(a.rot).add(com);
    if (!p.star) {
      dirV.copy(c).normalize();
      const pen = groundRadius(p, dirV) + sp.r - c.length();
      if (pen > 0) {
        groundNormal(p, dirV, n);
        arm.copy(c).addScaledVector(n, -sp.r).sub(com);
        // coming down on the feet the legs take it: no sudden friction (walking takes over once he stands)
        const mu = i === 0 && a.pose === 'air' ? 0 : ASTRONAUT.friction;
        const v = contact(me, arm, null, null, n, ASTRONAUT.bounce, mu);
        com.addScaledVector(dirV, pen * 0.8);
        touched = true;
        worst = Math.max(worst, v);
        if (i > 0) feetOnly = false;
        if (nTouch < 3) touchAt[nTouch++].copy(c);
      }
    }
    for (const sol of solids) {
      if (!sphereVsShape(c, sp.r, sol, hit)) continue;
      arm.copy(c).addScaledVector(hit.normal, -sp.r).sub(com);
      const mu = i === 0 && a.pose === 'air' && hit.normal.dot(dirV.copy(c).normalize()) > 0.7 ? 0 : ASTRONAUT.friction;
      const v = contact(me, arm, sol, tmp.copy(hit.point).sub(sol.state.pos), hit.normal, ASTRONAUT.bounce, mu);
      com.addScaledVector(hit.normal, hit.depth * 0.8);
      touched = true;
      worst = Math.max(worst, v);
      if (nTouch < 3) touchAt[nTouch++].copy(c);
      lyingOn = sol;
      if (i > 0 || hit.normal.dot(dirV.copy(c).normalize()) < 0.7) feetOnly = false;
      else feetSolid = sol;
    }
  });
  a.pos.set(0, -ASTRONAUT.com, 0).applyQuaternion(a.rot).add(com);
  up.copy(a.pos).normalize();
  if (!p.star) support(p, a.pos, up, solids, sup);
  a.altitude = a.pos.length() - (p.star ? p.radius : sup.r);
  if (!touched) {
    // tumbling over the ground he leaves it for a moment; only thrown up high is he flying again
    if (a.pose === 'down' && a.altitude > 1) a.pose = 'air';
    return;
  }

  if (a.pose === 'down') {
    // arms and legs catch on the ground: the roll and the sliding die out (relative to what he lies on)
    const k = Math.exp(-ASTRONAUT.rollDamp * dt);
    a.spin.multiplyScalar(k);
    supportVel(a, supVel);
    rel.copy(a.vel).sub(supVel);
    const vUp = rel.dot(up);
    rel.addScaledVector(up, -vUp);
    rel.multiplyScalar(1 - k);
    a.vel.sub(rel);
    // ... and they soak up the bounce: a spinning body would else throw itself up off the ground
    if (vUp > ASTRONAUT.tumbleBounce) a.vel.addScaledVector(up, ASTRONAUT.tumbleBounce - vUp);
  }

  if (a.pose === 'air') {
    // on his feet if he comes down upright enough and not too fast, else he falls over
    const bodyUp = tmp.set(0, 1, 0).applyQuaternion(a.rot);
    let flat = true;
    if (!feetSolid && !p.star) flat = slopeNormal(p, up, n).dot(up) > Math.cos(ASTRONAUT.maxSlope);
    // ... and not too fast over the ground: coming in skimming, he stumbles and tumbles
    supportVel(a, supVel);
    rel.copy(a.vel).sub(supVel);
    const skim = rel.addScaledVector(up, -rel.dot(up)).length();
    if (feetOnly && bodyUp.angleTo(up) < ASTRONAUT.maxTilt && worst < ASTRONAUT.fallSpeed && skim < ASTRONAUT.trip && a.spin.length() < 2 && flat) {
      a.pose = 'stand';
      a.spin.set(0, 0, 0);
      upright(a.aim, up, a.rot);
      supportVel(a, supVel);
      const vUp = rel.copy(a.vel).sub(supVel).dot(up);
      if (vUp < 0) a.vel.addScaledVector(up, -vUp);
      a.pos.setLength(Math.max(a.pos.length(), sup.r));
      a.timer = 0;
      if (worst > 1.5) ev.push({ type: 'landed', speed: worst });
    } else if (a.altitude > ASTRONAUT.upright) {
      // floating, far from any ground: a bump is just a bump; the contact already turned him as much as it
      // should, he stays free (no lying down and no tipping over in weightlessness)
    } else fall(a, ev, Math.max(worst, skim), false);
    return;
  }

  // lying: once he has come to rest on ground flat enough, he gets up
  supportVel(a, supVel);
  const resting = rel.copy(a.vel).sub(supVel).length() < ASTRONAUT.riseSpeed && a.spin.length() < ASTRONAUT.riseSpin
    && tmp.set(0, 1, 0).applyQuaternion(a.rot).dot(up) > -0.5;
  a.timer = resting ? a.timer + dt : 0;
  if (a.timer < ASTRONAUT.downTime) return;
  // where to stand: on what is under him, looked for under his centre and under every sphere that lies on
  // something. Under the centre alone is not enough: lying across the edge of the Falke's back, there is
  // only the ground far below, and he would get up under the ship.
  touchAt[nTouch++].copy(com);
  let found = false, bestR = -Infinity;
  for (let i = 0; i < nTouch; i++) {
    const at = touchAt[i], d = cand.copy(at).normalize();
    if (p.star) continue;
    support(p, rel.copy(d).multiplyScalar(at.length()), d, solids, sup);
    // the floor must be right under him, not a fall away
    if (at.length() - sup.r > 1.2) continue;
    if (!sup.solid && slopeNormal(p, d, n).dot(d) < Math.cos(ASTRONAUT.maxSlope)) continue;
    if (sup.r > bestR) {
      bestR = sup.r;
      best.copy(d);
      found = true;
    }
  }
  if (!found) {
    // nothing to stand on under him: lying across an edge (or on a slope) he slides off it instead
    if (lyingOn) {
      away.copy(com).sub(lyingOn.state.pos);
      tangent(away, up);
      if (away.lengthSq() > 1e-6) a.vel.addScaledVector(away.normalize(), 1);
      a.timer = 0;
    }
    return;
  }
  a.riseFrom.copy(a.rot);
  up.copy(best);
  a.pos.copy(best).multiplyScalar(bestR);
  a.vel.set(0, 0, 0);
  a.spin.set(0, 0, 0);
  a.pose = 'rise';
  a.timer = 0;
}
