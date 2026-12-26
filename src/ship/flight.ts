// Flight model: the ship is a rigid body with spin and inertia. The attitude control only has limited
// torque: it strives for the attitude the pilot wants, but impacts can throw the ship around.
// Gear legs are springs, hull points take impulses at their lever arm. Planet frame, no DOM, no WebGL.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { airDensity, gravityAt } from '../physics/gravity';
import { windAt } from '../physics/wind';
import { airFactorSea, machOf, noFire, seaDensity, soundSpeed } from '../physics/sound';
import { aero, newAeroResult } from './aero';
import { heldPath, trimAngle } from './trim';
import { airThrust, burn, lightness, propellerShare } from './fuel';
import { groundNormal, groundRadius, seaRadius, surfaceRadius } from '../physics/ground';
import { clamp, rng } from '../world/noise';
import type { PlanetDef } from '../world/types';
import { isFalkeClass, type ShipSpec, type VehicleKind } from './spec';
import type { MeshHit } from '../physics/trimesh';
import { meshOf, shapeOf } from './shape';
import { intoBody, outOfBody, pseudoForces, spinAhead, toBody, turning } from '../physics/spin';

/** landed: engines off. hover: autopilot holds height and attitude. flight: pilot turns, main engine pushes.
 *  full: pilot turns and translates on all six axes, no autopilot. */
export type Mode = 'landed' | 'hover' | 'flight' | 'full';
export type FlyMode = Exclude<Mode, 'landed'>;

export interface Controls {
  /** hover: wanted motion; full: thrust. x right, y up, z forward, each -1..1 */
  move: Vector3;
  /** turn rate wanted, -1..1: x pitch (+ nose up), y yaw (+ right), z roll (+ right) */
  turn: Vector3;
  /** flight: main engine, -1 (reverse) .. 1 */
  throttle: number;
  /** brake: cancel the velocity relative to matchVel (zero: relative to the planet) */
  match: boolean;
  /** velocity to match when braking, planet frame (a target's velocity for the velocity match) */
  matchVel: Vector3;
  /** flight and full control: the attitude control turns the nose towards this world direction
   *  (unit vector) instead of following the turn keys; used by the autopilot */
  aim: Vector3 | null;
  /** with aim: where the ship's up should point (wings level); null keeps the ship's own up */
  aimUp: Vector3 | null;
  /** switch to this mode */
  request: FlyMode | null;
}

/** a solid sphere in the planet frame, such as the sun; hot ones damage the ship on touch */
export interface Obstacle {
  center: Vector3;
  radius: number;
  hot: boolean;
  /** how the sphere moves (in the ship's frame); contact works in its frame */
  vel?: Vector3;
}

export const noControls = (): Controls => ({ move: new Vector3(), turn: new Vector3(), throttle: 0, match: false, matchVel: new Vector3(), aim: null, aimUp: null, request: null });

export interface ShipState {
  pos: Vector3;
  vel: Vector3;
  /** velocity through the air: vel minus the wind there (same as vel without wind); for aero, Mach and sound */
  airVel: Vector3;
  rot: Quaternion;
  /** angular velocity, world frame, rad/s */
  spin: Vector3;
  /** hover: wanted forward direction along the ground */
  heading: Vector3;
  mode: Mode;
  gearDown: boolean;
  gearContact: boolean[];
  /** hull points left, 0 means destroyed */
  hull: number;
  hitCooldown: number;
  /** seconds of automatic climb after a takeoff */
  liftTimer: number;
  /** seconds the attitude control is knocked out after a crash */
  stun: number;
  /** the flight path the trim holds, rad above the horizon, taken when the stick was let go (missing: not trimming) */
  trimPath?: number;
  /** flight without the flight aid (3.3): where the stick is, −1…1 per axis; the flaps follow it */
  stick?: Vector3;
  /** the last step was flown without the flight aid */
  manual?: boolean;
  /** landed and at rest: the simulation pauses for the ship */
  asleep: boolean;
  still: number;
  /** linear acceleration from the engines, world frame */
  thrust: Vector3;
  /** angular acceleration from the attitude control, ship frame */
  control: Vector3;
  /** engine swivel about the ship's x axis, all the way round: the engines push along (0, sin, cos) in the
   *  ship frame, so 0 pushes forward, π/2 up, π back and −π/2 down. It turns at NACELLE_RATE. */
  nacelle: number;
  /** 0..1: how hard the two big engines push */
  engine: number;
  /** the set throttle level in flight, −1 (full reverse) … 1, as in KSP: it stays until changed */
  throttle: number;
  /** linear acceleration from the small manoeuvring thrusters, ship frame (m/s²) */
  rcs: Vector3;
  /** the manoeuvring thrusters are switched on (the RCS button); off, only the flaps turn the ship */
  rcsOn: boolean;
  /** flap deflection the pilot asks for, ship frame per axis, −1..1; zero without air */
  flaps: Vector3;
  /** angular acceleration from the manoeuvring thrusters (what the flaps leave them), ship frame */
  rcsTurn: Vector3;
  /** height of the ship origin over the ground or the sea surface right below it */
  altitude: number;
  /** 0..1, how much of the ship is under water */
  wet: number;
  touching: boolean;
  /** sliding speed of the hull over the ground, for sound */
  scrape: number;
  /** 0..1, how close the ship is to a hot obstacle (1 = touching) */
  heat: number;
  /** rolling: seconds standing still without input; after a while the ship counts as landed */
  parked: number;
  /** in the air: angle of attack (rad), stalled wings, lift (m/s²) */
  aoa: number;
  stalled: boolean;
  lift: number;
  /** what the air asks of the airframe as a share of what it takes (3.4): the larger of g and dynamic pressure */
  strain?: number;
  /** 0..1: damage building up while over the limit; at 1 a hull point goes */
  fatigue?: number;
  /** fuel left, kg */
  fuel: number;
  /** 0..1: share of the engine thrust that came from breathing air in the last step */
  airShare: number;
  /** balloon: how much the warm air lifts beyond the weight now, m/s² (it follows the burner slowly) */
  buoy?: number;
  /** what vehicle this is (missing: the Falke); main.ts takes its spec from here */
  kind?: VehicleKind;
}

export type ShipEvent =
  | { type: 'mode'; mode: Mode }
  | { type: 'landed' }
  | { type: 'takeoff' }
  | { type: 'touch'; speed: number }
  | { type: 'bump'; speed: number }
  | { type: 'hit'; speed: number; hull: number; cause: Cause }
  | { type: 'splash'; speed: number }
  | { type: 'destroyed'; speed: number; cause: Cause }
  | { type: 'empty' };

export type Cause = 'ground' | 'sun' | 'water' | 'lava' | 'load';

export const HULL_MAX = 3;
/** how fast the engines swivel, rad/s: half a turn in half a second */
export const NACELLE_RATE = 2 * Math.PI;

/** angle a − b, wrapped into (−π, π] */
export const angleDiff = (a: number, b: number) => {
  let d = (a - b) % (2 * Math.PI);
  if (d > Math.PI) d -= 2 * Math.PI;
  else if (d <= -Math.PI) d += 2 * Math.PI;
  return d;
};

const _m = new Matrix4();
const _x = new Vector3();
const _z = new Vector3();

/** rotation whose local +Y is up and local +Z is fwd (fwd must be perpendicular to up) */
export function basisQuat(up: Vector3, fwd: Vector3, out = new Quaternion()): Quaternion {
  _x.crossVectors(up, fwd).normalize();
  _z.crossVectors(_x, up);
  _m.makeBasis(_x, up, _z);
  return out.setFromRotationMatrix(_m);
}

/** removes the part of v along the unit vector up and normalises; falls back to any perpendicular */
export function tangent(v: Vector3, up: Vector3): Vector3 {
  v.addScaledVector(up, -v.dot(up));
  if (v.lengthSq() < 1e-8) {
    v.set(1, 0, 0).addScaledVector(up, -up.x);
    if (v.lengthSq() < 1e-8) v.set(0, 0, 1).addScaledVector(up, -up.z);
  }
  return v.normalize();
}

/** turns the engines towards the angle to (or leaves them) at NACELLE_RATE, the short way round */
function swivel(s: ShipState, to: number | null, dt: number) {
  if (to === null) return;
  const d = angleDiff(to, s.nacelle);
  s.nacelle = angleDiff(s.nacelle + clamp(d, -NACELLE_RATE * dt, NACELLE_RATE * dt), 0);
}

/** a ship standing on the landing pad, at rest on its gear (where the pad is now, the body turning) */
export function spawnOnPad(p: PlanetDef, spec: ShipSpec): ShipState {
  const up = new Vector3(p.pad.x, p.pad.y, p.pad.z);
  const s = landedAt(p, spec, up, tangent(new Vector3(0, 1, 0), up));
  if (p.spin) leave(p, s, p.spin.q);
  return s;
}

/** a vehicle standing at the unit direction d of the body frame (a start site), nose along heading (body frame) */
export function spawnAt(p: PlanetDef, spec: ShipSpec, d: Vector3, heading: Vector3): ShipState {
  const s = landedAt(p, spec, d.clone(), heading.clone());
  if (p.spin) leave(p, s, p.spin.q);
  return s;
}

/**
 * a ship standing on the ground in the unit direction up, nose along heading, at rest on its gear.
 * up and heading in the fixed frame, and so is the result: it moves with the turning ground.
 */
export function landedOn(p: PlanetDef, spec: ShipSpec, upDir: Vector3, heading: Vector3): ShipState {
  if (!p.spin) return landedAt(p, spec, upDir, heading);
  const s = landedAt(p, spec, toBody(p, upDir), toBody(p, heading));
  leave(p, s, p.spin.q);
  return s;
}

/** the same in the body frame (without turning: for a body that stands still, and the tests) */
export function landedAt(p: PlanetDef, spec: ShipSpec, upDir: Vector3, heading: Vector3): ShipState {
  const up = upDir.clone().normalize();
  heading = tangent(heading.clone(), up);
  const sag = p.g / (spec.gearPoints.length * spec.gearSpring);
  const pos = up.clone().multiplyScalar(groundRadius(p, up) + spec.groundOffset - sag);
  return {
    pos,
    vel: new Vector3(),
    airVel: new Vector3(),
    rot: basisQuat(up, heading),
    spin: new Vector3(),
    heading,
    mode: 'landed',
    gearDown: true,
    gearContact: spec.gearPoints.map(() => true),
    hull: HULL_MAX,
    hitCooldown: 0,
    liftTimer: 0,
    stun: 0,
    asleep: true,
    still: 0,
    thrust: new Vector3(),
    control: new Vector3(),
    nacelle: Math.PI / 2,
    engine: 0,
    throttle: 0,
    rcs: new Vector3(),
    // vehicles without manoeuvring thrusters steer with flaps and wheels only
    rcsOn: spec.rcsAccel > 0,
    flaps: new Vector3(),
    rcsTurn: new Vector3(),
    altitude: spec.groundOffset - sag,
    wet: 0,
    touching: true,
    scrape: 0,
    heat: 0,
    parked: 0,
    aoa: 0,
    stalled: false,
    lift: 0,
    fuel: spec.fuelMass,
    airShare: 0,
    ...(spec.kind && spec.kind !== 'falke' ? { kind: spec.kind } : {}),
  };
}

// scratch objects, so a step allocates nothing
const up = new Vector3(), right = new Vector3(), g = new Vector3(), cmd = new Vector3(), horiz = new Vector3(), acc = new Vector3();
const shipUp = new Vector3(), dHat = new Vector3(), tb = new Vector3(), ctrl = new Vector3(), wB = new Vector3(), surf = new Vector3();
const arm = new Vector3(), wp = new Vector3(), dir = new Vector3(), n = new Vector3(), vp = new Vector3(), vt = new Vector3();
const F = new Vector3(), tmp = new Vector3(), tmp2 = new Vector3(), corrN = new Vector3();
const windV = new Vector3(), hold = new Vector3();
const aimAir = newAeroResult(), aimLimit = new Vector3();
const trimV = new Vector3(), trimTurn = new Vector3(), flapV = new Vector3();
const fwdW = new Vector3(), roll = new Vector3(), side = new Vector3();
const aeroOut = newAeroResult();
const qa = new Quaternion(), qb = new Quaternion(), qInv = new Quaternion(), qe = new Quaternion(), ident = new Quaternion();
const kick = rng(7);

/** inverse inertia applied to a world-frame vector */
function invInertia(s: ShipState, spec: ShipSpec, v: Vector3, out: Vector3): Vector3 {
  const I = shapeOf(s, spec).inertia;
  out.copy(v).applyQuaternion(qInv);
  out.x /= I.x;
  out.y /= I.y;
  out.z /= I.z;
  return out.applyQuaternion(s.rot);
}

/** limits an angular acceleration given in the ship frame to what the attitude control can do */
function limitControl(a: Vector3, max: Vector3): Vector3 {
  a.x = clamp(a.x, -max.x, max.x);
  a.y = clamp(a.y, -max.y, max.y);
  a.z = clamp(a.z, -max.z, max.z);
  return a;
}

/** PD control towards the attitude q, as an angular acceleration in the ship frame (written to out) */
function attitudePD(s: ShipState, spec: ShipSpec, q: Quaternion, out: Vector3) {
  qe.copy(q).multiply(qInv);
  if (qe.w < 0) qe.set(-qe.x, -qe.y, -qe.z, -qe.w);
  const sinHalf = Math.sqrt(Math.max(0, 1 - qe.w * qe.w));
  const angle = 2 * Math.acos(clamp(qe.w, -1, 1));
  out.set(qe.x, qe.y, qe.z);
  if (sinHalf > 1e-6) out.multiplyScalar(angle / sinHalf);
  else out.multiplyScalar(2);
  out.multiplyScalar(spec.attitudeKp).addScaledVector(s.spin, -spec.attitudeKd).applyQuaternion(qInv);
}

export interface StepOptions {
  /** the tank never empties (a setting) */
  infiniteFuel?: boolean;
  /** game time in seconds, for the wind (13.11); missing: the wind stands still at time 0 */
  time?: number;
  /** false: no flight aid (3.3) - the stick puts the flaps, nothing holds turn rates or the flight path. Only in the flight
   *  mode of a ship with an airframe, and not while it is aligned automatically */
  assist?: boolean;
}

/** how fast the stick moves out and back without the flight aid, 1/s: a key is no jerk to the stop. Roll comes quicker. */
const STICK_OUT = { x: 2.5, y: 2.5, z: 5 }, STICK_BACK = 6;
/** without the flight aid the elevator gives way at speed, as a heavy stick does: a full pull asks for about this many
 *  g and no more (ELEVATOR_AOA: the angle of attack a full pull holds, rad) */
const PULL_G = 7, ELEVATOR_AOA = 0.15;
/** with the flight aid, the most g a full pull asks for */
const AID_G = 10.5;

const qEnd = new Quaternion(), gv = new Vector3();
const cb: Controls = noControls();
const obB: Obstacle[] = [];

/** a ship state from the body frame into the fixed one, with the body's rotation q */
function leave(p: PlanetDef, s: ShipState, q: Quaternion) {
  outOfBody(p, s, q);
  s.heading.applyQuaternion(q);
  s.thrust.applyQuaternion(q);
}

/**
 * Advances the ship by dt seconds; returns what happened. Near a turning body (see physics/spin.ts) the step
 * is taken in the body frame, where ground and air stand still; landed and hovering always, since both hold
 * still over the ground.
 */
export function step(s: ShipState, c: Controls, p: PlanetDef, spec: ShipSpec, dt: number, obstacles: Obstacle[] = [], opts: StepOptions = {}): ShipEvent[] {
  const sp = p.spin;
  if (!sp || sp.rate === 0 || !(s.mode === 'landed' || s.mode === 'hover' || turning(p, s.pos))) return stepIn(s, c, p, spec, dt, obstacles, opts);
  // the controls and obstacles in the body frame
  cb.move.copy(c.move);
  cb.turn.copy(c.turn);
  cb.throttle = c.throttle;
  cb.match = c.match;
  cb.request = c.request;
  // braking without a target stops over the ground; with one, relative to it
  if (c.matchVel.lengthSq() > 0) cb.matchVel.copy(c.matchVel).sub(gv.crossVectors(sp.w, s.pos)).applyQuaternion(sp.qi);
  else cb.matchVel.set(0, 0, 0);
  cb.aim = c.aim ? toBody(p, c.aim, aimB) : null;
  cb.aimUp = c.aimUp ? toBody(p, c.aimUp, aimUpB) : null;
  obB.length = 0;
  for (const o of obstacles) {
    const ob = obPool[obB.length] ??= { center: new Vector3(), radius: 0, hot: false, vel: new Vector3() };
    ob.radius = o.radius;
    ob.hot = o.hot;
    ob.vel!.copy(o.vel ?? gv.set(0, 0, 0)).sub(gv.crossVectors(sp.w, o.center)).applyQuaternion(sp.qi);
    ob.center.copy(o.center).applyQuaternion(sp.qi);
    obB.push(ob);
  }
  intoBody(p, s);
  s.heading.applyQuaternion(sp.qi);
  if (!s.asleep) pseudoForces(p, s.pos, s.vel, dt);
  const ev = stepIn(s, cb, p, spec, dt, obB, opts);
  // out again, where the body has turned to at the end of the step
  leave(p, s, spinAhead(p, dt, qEnd));
  // the speed through the air is not part of the rigid state, so it has to be taken out of the body frame too:
  // stepIn set it there (for the aero); the HUD and the sound compare it with the world-frame speed
  // (9.12.2026: the HUD showed 22 m/s of "wind" on the pad and 118 m/s in flight - a frame mix-up)
  windAt(p, s.pos, opts.time ?? 0, windV);
  s.airVel.copy(s.vel).sub(windV);
  return ev;
}
const aimB = new Vector3(), aimUpB = new Vector3();
const obPool: Obstacle[] = [];

function stepIn(s: ShipState, c: Controls, p: PlanetDef, spec: ShipSpec, dt: number, obstacles: Obstacle[], opts: StepOptions): ShipEvent[] {
  const ev: ShipEvent[] = [];
  s.hitCooldown = Math.max(0, s.hitCooldown - dt);
  s.liftTimer = Math.max(0, s.liftTimer - dt);
  s.stun = Math.max(0, s.stun - dt);
  up.copy(s.pos).normalize();

  // ---------- mode changes ----------
  let req = c.request;
  const kind = spec.kind ?? 'falke';
  // the car and the early plane only roll and fly (no hover); the balloon only rises and sinks
  const rolls = kind === 'auto' || kind === 'flieger';
  if (rolls && (req === 'hover' || req === 'full')) req = null;
  if (kind === 'ballon' && (req === 'flight' || req === 'full')) req = null;
  if (s.mode === 'landed' && !req && c.move.y > 0.1 && !rolls) req = 'hover';
  if (req && req !== s.mode) {
    const wasLanded = s.mode === 'landed';
    // from the ground, flight mode means rolling on the wheels
    s.mode = req;
    if (s.mode === 'hover') tangent(s.heading.set(0, 0, 1).applyQuaternion(s.rot), up);
    if (wasLanded) {
      s.asleep = false;
      s.still = 0;
      if (s.mode === 'hover') s.liftTimer = 1.2;
      ev.push({ type: 'takeoff' });
    }
    ev.push({ type: 'mode', mode: s.mode });
  }

  s.thrust.set(0, 0, 0);
  s.control.set(0, 0, 0);
  s.rcs.set(0, 0, 0);
  s.flaps.set(0, 0, 0);
  s.rcsTurn.set(0, 0, 0);
  s.engine = 0;
  s.airShare = 0;
  // the wind and the speed through the air belong to the state, not to the wakefulness: a parked ship drifts with
  // the surface and still feels the air moving (9.12.2026 - the HUD showed 22 m/s of "wind" on the pad, because
  // this line used to be skipped for a sleeping ship and the speed through the air stayed at zero)
  windAt(p, s.pos, opts.time ?? 0, windV);
  s.airVel.copy(s.vel).sub(windV);
  if (s.asleep) {
    s.nacelle = Math.PI / 2;
    return ev;
  }

  // the engines push with the force of a full tank; a lighter ship gets more out of it
  const k = lightness(spec, s.fuel);
  const hoverMax = spec.hoverAccel * k, mainMax = spec.mainAccel * k, rcsMax = spec.rcsAccel * k;

  qInv.copy(s.rot).invert();
  gravityAt(p, s.pos, g);
  const seaAlt = s.pos.length() - p.radius - (p.seaLevel ?? 0);
  const rho = airDensity(p, seaAlt);
  // the real density against the one the Falke was designed in (10.12.2026: 2.7 at sea level on Grünhafen)
  const air = rho * airFactorSea(p);
  const groundAlt = s.pos.length() - groundRadius(p, up);
  s.altitude = s.pos.length() - surfaceRadius(p, up);
  const overWater = s.altitude < groundAlt - 1e-6;
  const thrust = s.thrust;
  // the two big engines can breathe air; sideways thrust, turning and whatever the engines cannot give
  // yet (still swivelling) come from the small manoeuvring thrusters, which always burn rocket fuel
  let engine = 0, rcs = 0;
  // where the engines should swivel to (null: stay)
  let swivelTo: number | null = null;
  // the angle of attack the trim holds, rad (null: not trimming)
  let trim: number | null = null;
  s.manual = opts.assist === false && s.mode === 'flight' && !!spec.aero.frame && !c.aim;
  const stick = (s.stick ??= new Vector3());
  if (!s.manual) stick.set(0, 0, 0);
  ctrl.set(0, 0, 0); // ship frame
  wB.copy(s.spin).applyQuaternion(qInv);
  shipUp.set(0, 1, 0).applyQuaternion(s.rot);

  if (s.mode === 'hover' && spec.balloon) {
    // the burner warms the air in the envelope: it lifts a little more or less than the weight and follows
    // slowly; without input it holds the height. Sideways nothing pushes: the drag carries it with the wind.
    const b = spec.balloon;
    s.heading.applyAxisAngle(up, -c.turn.y * spec.maxRate.y * dt);
    tangent(s.heading, up);
    const vUp = s.vel.dot(up);
    const want = clamp((c.move.y * b.climb - vUp) * 0.6, -b.lift, b.lift);
    const buoy = s.buoy ?? 0;
    s.buoy = buoy + clamp(want - buoy, -b.response * dt, b.response * dt);
    // on the ground with no wish to rise it rests
    if (s.gearContact.some(Boolean) && c.move.y <= 0) s.buoy = Math.min(s.buoy, -0.3);
    thrust.copy(up).multiplyScalar(Math.max(0, -g.dot(up) + s.buoy));
    s.engine = clamp(s.buoy / b.lift, 0, 1);
    basisQuat(up, s.heading, qa);
    attitudePD(s, spec, qa, ctrl);
  } else if (s.mode === 'hover') {
    s.heading.applyAxisAngle(up, -c.turn.y * spec.maxRate.y * dt);
    tangent(s.heading, up);
    right.crossVectors(s.heading, up);
    const height = s.altitude - spec.groundOffset;
    // landing aid: slower descent near the ground, settle gently when almost down
    const maxDown = clamp(height * 0.5, 1.5, spec.climbSpeed);
    let vy = c.move.y >= 0 ? c.move.y * spec.climbSpeed : c.move.y * maxDown;
    if (c.move.y === 0 && s.liftTimer > 0) vy = 4;
    else if (c.move.y === 0 && height < 0.6 && !overWater) vy = -0.8;
    horiz
      .copy(s.heading).multiplyScalar(c.move.z * spec.hoverSpeed)
      .addScaledVector(right, c.move.x * spec.hoverSpeed)
      .addScaledVector(up, vy);
    // wanted thrust = velocity error · gain − gravity; vertical part first, the rest for the horizontal
    cmd.copy(horiz).sub(s.vel).multiplyScalar(spec.hoverGain).sub(g);
    // and against the air: in honest air a breeze would push a hovering ship metres off its place (26.12.2026)
    if (air > 0.01) cmd.addScaledVector(aero(spec.aero, s.airVel, s.rot, s.spin, air, aimAir, s.nacelle, soundSpeed(p, seaAlt)).force, -k);
    const av = clamp(cmd.dot(up), 0, hoverMax);
    horiz.copy(cmd).addScaledVector(up, -cmd.dot(up));
    const maxH = Math.sqrt(hoverMax * hoverMax - av * av);
    if (horiz.length() > maxH) horiz.setLength(maxH);
    cmd.copy(up).multiplyScalar(av).add(horiz);

    // attitude the autopilot strives for: level, heading, tilted along the wanted thrust.
    // Once a leg touches while setting down it follows the slope, so the other legs reach the ground too.
    if (s.gearContact.some(Boolean) && c.move.y <= 0 && s.liftTimer === 0) {
      groundNormal(p, up, n);
      basisQuat(n, tangent(tmp2.copy(s.heading), n), qa);
    } else basisQuat(up, s.heading, qa);
    const mag = cmd.length();
    if (mag > 0.01) {
      dHat.copy(cmd).divideScalar(mag);
      qb.setFromUnitVectors(up, dHat);
      const tilt = up.angleTo(dHat);
      if (tilt > spec.maxTilt) qb.slerpQuaternions(ident, qb.clone(), spec.maxTilt / tilt);
      qa.premultiply(qb);
      // the engines push along the ship's up axis, swivelling a little towards the wanted direction
      const off = shipUp.angleTo(dHat);
      tmp.copy(dHat);
      if (off > spec.thrustVectoring) {
        qb.setFromUnitVectors(shipUp, dHat);
        qb.slerpQuaternions(ident, qb.clone(), spec.thrustVectoring / off);
        tmp.copy(shipUp).applyQuaternion(qb);
      }
      thrust.copy(tmp).multiplyScalar(Math.min(hoverMax, mag * Math.max(0, tmp.dot(dHat))));
    }
    attitudePD(s, spec, qa, ctrl);
  } else if (s.mode === 'flight' || s.mode === 'full') {
    if (c.aim) {
      // nose towards the wanted direction, keeping the ship's up as far as possible
      tmp2.copy(c.aimUp ?? shipUp);
      tmp2.addScaledVector(c.aim, -tmp2.dot(c.aim));
      if (tmp2.lengthSq() < 1e-6) tmp2.set(0, 1, 0).addScaledVector(c.aim, -c.aim.y);
      basisQuat(tmp2.normalize(), c.aim, qa);
      attitudePD(s, spec, qa, ctrl);
    } else if (s.manual) {
      for (const i of ['x', 'y', 'z'] as const) {
        const rate = Math.abs(c.turn[i]) > Math.abs(stick[i]) && c.turn[i] * stick[i] >= 0 ? STICK_OUT[i] : STICK_BACK;
        stick[i] += clamp(c.turn[i] - stick[i], -rate * dt, rate * dt);
      }
      // the thrusters stand in where the air is too thin for the flaps (nothing holds a spin: only the air damps it)
      const fl = 0.5 * air * s.airVel.lengthSq() * spec.aero.k * k;
      const thin = (i: 'x' | 'y' | 'z') => 1 - Math.min(1, (fl * spec.flapAccel[i]) / spec.controlAccel[i]);
      ctrl.set(-stick.x * thin('x'), -stick.y * thin('y'), stick.z * thin('z')).multiply(spec.controlAccel);
      s.trimPath = undefined;
      const speed = s.airVel.length();
      if (air > 0.01 && speed > 8 && !s.gearContact.some(Boolean)) {
        // the elevator's rest position still carries the weight, at whatever path the ship is on (trim.ts)
        aero(spec.aero, s.airVel, s.rot, s.spin, air, aimAir, s.nacelle, soundSpeed(p, seaAlt));
        if (aimAir.stiff > 0 && !aimAir.stalled) {
          const climb = Math.asin(clamp(trimV.copy(s.airVel).divideScalar(speed).dot(up), -1, 1));
          const across = s.vel.lengthSq() - s.vel.dot(up) ** 2;
          trim = trimAngle({
            slope: aimAir.slope * k, weight: Math.max(0, g.length() - across / s.pos.length()),
            climb, held: climb, upright: shipUp.dot(up),
          });
        }
      }
    } else {
      // the pilot sets turn rates, the control holds them (and stops the spin without input)
      // the aid protects the airframe: fast in the air a full pull asks for no more than about AID_G
      const pitchMax = air > 0.01 ? Math.min(spec.maxRate.x, (AID_G * 9.807) / Math.max(1, s.airVel.length())) : spec.maxRate.x;
      hold.set(-c.turn.x * pitchMax, -c.turn.y * spec.maxRate.y, c.turn.z * spec.maxRate.z);
      // stick let go in the air: trim (trim.ts). The control then does not hold the pitch still, but lets the
      // nose come round with the flight path
      const speed = s.airVel.length();
      if (s.mode === 'flight' && c.turn.x === 0 && air > 0.01 && speed > 8 && s.stun === 0 && !s.gearContact.some(Boolean)) {
        aero(spec.aero, s.airVel, s.rot, s.spin, air, aimAir, s.nacelle, soundSpeed(p, seaAlt));
        if (aimAir.stiff > 0 && !aimAir.stalled) {
          trimV.copy(s.airVel).divideScalar(speed);
          const climb = Math.asin(clamp(trimV.dot(up), -1, 1));
          // a climb it cannot keep up is forgotten as the path drops, so that it does not try again and again
          s.trimPath = Math.min(s.trimPath ?? Infinity, heldPath(climb + (s.trimPath === undefined ? 0 : 0.15)));
          const across = s.vel.lengthSq() - s.vel.dot(up) ** 2;
          trim = trimAngle({
            slope: aimAir.slope * k, weight: Math.max(0, g.length() - across / s.pos.length()),
            climb, held: s.trimPath, upright: shipUp.dot(up),
          });
          // how fast the path turns: what pulls across the flight direction, over the speed
          trimTurn.copy(aimAir.force).multiplyScalar(k).add(g).addScaledVector(tmp.set(0, 0, 1).applyQuaternion(s.rot), c.throttle * mainMax);
          hold.x = tmp.copy(trimV).cross(trimTurn).divideScalar(speed).applyQuaternion(qInv).x;
        }
      } else s.trimPath = undefined;
      ctrl.copy(hold).sub(wB).multiplyScalar(4);
    }
    // wanted thrust in the ship frame: forward and back, up and down from the engines, sideways from the
    // thrusters
    if (s.mode === 'flight') tb.set(0, 0, c.throttle * mainMax);
    else tb.set(-c.move.x * rcsMax, c.move.y * hoverMax, c.move.z * mainMax);
    const wy = tb.y, wz = tb.z;
    if (wy * wy + wz * wz > 0.01) swivelTo = Math.atan2(wy, wz);
    else if (s.mode === 'flight') swivelTo = 0;
    swivel(s, swivelTo, dt);
    // the engines give what lies along where they point now, the thrusters help with the rest
    const dy = Math.sin(s.nacelle), dz = Math.cos(s.nacelle);
    const eMax = mainMax * dz * dz + hoverMax * dy * dy;
    const e = clamp(wy * dy + wz * dz, 0, eMax);
    if (s.rcsOn) {
      s.rcs.set(tb.x, wy - e * dy, wz - e * dz);
      if (s.rcs.length() > rcsMax) s.rcs.setLength(rcsMax);
    }
    s.engine = eMax > 0 ? e / eMax : 0;
    engine = e;
    rcs = s.rcs.length();
    tb.set(0, e * dy, e * dz).add(s.rcs);
    thrust.copy(tb).applyQuaternion(s.rot);
    if (kind === 'auto') {
      // the wheels push, so only on the ground, and less towards the top speed in the direction of travel
      if (!s.gearContact.some(Boolean)) thrust.set(0, 0, 0);
      else if (spec.topSpeed) {
        const v = s.vel.dot(thrust) / Math.max(1e-6, thrust.length());
        thrust.multiplyScalar(clamp(1 - v / spec.topSpeed, 0, 1));
      }
    }
  }
  // An automatic attitude, aiming or hovering (26.12.2026, honest air): in thick air the fins turn the nose into the wind far harder than
  // the thrusters can hold it. It counts the air's torque in and may use the flaps as far as they reach.
  aimLimit.copy(spec.controlAccel);
  if (air > 0.01 && ((c.aim && (s.mode === 'flight' || s.mode === 'full')) || (s.mode === 'hover' && !spec.balloon))) {
    aero(spec.aero, s.airVel, s.rot, s.spin, air, aimAir, s.nacelle, soundSpeed(p, seaAlt));
    ctrl.addScaledVector(aimAir.torque, -k);
    const fl = 0.5 * air * s.airVel.lengthSq() * spec.aero.k * k;
    aimLimit.set(Math.max(aimLimit.x, fl * spec.flapAccel.x), Math.max(aimLimit.y, fl * spec.flapAccel.y), Math.max(aimLimit.z, fl * spec.flapAccel.z));
  }
  limitControl(ctrl, aimLimit);
  // Holding a turn rate in the air takes flap deflection against the air's spin damping (10.12.2026, with the
  // denser ASR air): the flaps add that on top of the control, as far as their own authority reaches. Denser air
  // damps the spin more, but it also makes the flaps stronger - so the turn rate keeps, as on a real aircraft.
  if (hold.lengthSq() > 0 && air > 0.01 && s.mode !== 'hover' && s.mode !== 'landed') {
    const damp = aero(spec.aero, s.airVel, s.rot, s.spin, air, aimAir, s.nacelle, soundSpeed(p, seaAlt)).damp.multiplyScalar(k);
    const fl = 0.5 * air * s.airVel.lengthSq() * spec.aero.k * k;
    const lim = (v: number, cap: number, flap: number) => clamp(v, -Math.max(cap, flap), Math.max(cap, flap));
    ctrl.set(
      lim(ctrl.x + hold.x * damp.x, spec.controlAccel.x, fl * spec.flapAccel.x),
      lim(ctrl.y + hold.y * damp.y, spec.controlAccel.y, fl * spec.flapAccel.y),
      lim(ctrl.z + hold.z * damp.z, spec.controlAccel.z, fl * spec.flapAccel.z),
    );
  }
  hold.set(0, 0, 0);
  if (s.stun > 0) ctrl.multiplyScalar(0.12);
  s.control.copy(ctrl);

  // flaps on wings, canards and fins: free, as strong as the air streaming over them (dynamic pressure)
  if (air > 0.01 && s.mode !== 'landed') s.flaps.copy(ctrl).divide(spec.controlAccel);
  if (s.manual && air > 0.01) s.flaps.set(-stick.x, -stick.y, stick.z);
  const qs = 0.5 * air * s.airVel.lengthSq() * spec.aero.k * k;
  // the ailerons on the outer wings only roll while those lie flat in the air stream
  const cn = Math.cos(s.nacelle), qr = qs * spec.flapAccel.z * (0.6 + 0.4 * cn * cn);
  surf.set(
    clamp(ctrl.x, -qs * spec.flapAccel.x, qs * spec.flapAccel.x),
    clamp(ctrl.y, -qs * spec.flapAccel.y, qs * spec.flapAccel.y),
    clamp(ctrl.z, -qr, qr),
  );
  // without the flight aid the flaps act on their surfaces (in aero below), ctrl is what the thrusters are asked for
  if (s.manual) surf.set(0, 0, 0);
  // what the flaps cannot do: in hover the engines (thrust difference and swivel), otherwise the thrusters,
  // if they are switched on. Turning costs fuel through their lever arm: angular accel · (inertia / mass) / arm
  const hovering = s.mode === 'hover';
  if (!hovering && !s.rcsOn) ctrl.copy(surf);
  const I = shapeOf(s, spec).inertia;
  const turnCost = (Math.abs(ctrl.x - surf.x) * I.x + Math.abs(ctrl.y - surf.y) * I.y + Math.abs(ctrl.z - surf.z) * I.z) / spec.rcsArm;
  s.control.copy(ctrl);

  if (s.mode === 'hover' && !spec.balloon) {
    // the autopilot asks for a thrust; the engines turn towards it and give what lies along where they
    // point (plus a little sideways by steering their nozzles), the thrusters help with the rest
    tb.copy(thrust).applyQuaternion(qInv);
    swivel(s, tb.lengthSq() > 0.25 ? Math.atan2(tb.y, tb.z) : null, dt);
    const dy = Math.sin(s.nacelle), dz = Math.cos(s.nacelle);
    const e = clamp(tb.y * dy + tb.z * dz, 0, mainMax * dz * dz + hoverMax * dy * dy);
    const sideMax = Math.tan(spec.thrustVectoring) * e;
    const ex = clamp(tb.x, -sideMax, sideMax);
    if (s.rcsOn) {
      s.rcs.set(tb.x - ex, tb.y - e * dy, tb.z - e * dz);
      if (s.rcs.length() > rcsMax) s.rcs.setLength(rcsMax);
      rcs += s.rcs.length();
    }
    engine = Math.hypot(e, ex);
    s.engine = hoverMax > 0 ? Math.min(1, engine / hoverMax) : 0;
    thrust.set(ex, e * dy, e * dz).add(s.rcs).applyQuaternion(s.rot);
  } else if (s.mode === 'landed') swivel(s, Math.PI / 2, dt);
  if (hovering) engine += turnCost;
  else {
    rcs += turnCost;
    s.rcsTurn.copy(ctrl).sub(surf);
  }
  if (c.match && s.mode !== 'landed' && s.rcsOn) {
    tmp.copy(s.vel).sub(c.matchVel);
    // hovering with up or down held: brake only sideways, or the brake would hold the ship against that key
    if (s.mode === 'hover' && c.move.y !== 0) tmp.addScaledVector(up, -tmp.dot(up));
    const v = tmp.length();
    if (v > 1e-3) {
      const brake = Math.min(rcsMax, v / dt);
      thrust.addScaledVector(tmp, -brake / v);
      s.rcs.add(tmp.applyQuaternion(qInv).multiplyScalar(-brake / v));
      rcs += brake;
    }
  }

  // ---------- fuel: breathing air (or electric propellers where nothing burns), the rocket for the rest ----------
  if (engine + rcs > 0) {
    const electric = noFire(p);
    const carries = airThrust(air) * (electric ? propellerShare(machOf(p, seaAlt, s.airVel.length())) : 1);
    const b = burn(spec, s.fuel, engine, rcs, carries, dt, electric);
    s.airShare = b.airShare;
    if (!opts.infiniteFuel) {
      const had = s.fuel > 0;
      s.fuel = Math.max(0, s.fuel - b.used);
      if (b.given < 1) {
        thrust.multiplyScalar(b.given);
        s.rcs.multiplyScalar(b.given);
        s.engine *= b.given;
        // the flaps still work with an empty tank
        ctrl.sub(surf).multiplyScalar(b.given).add(surf);
        s.rcsTurn.multiplyScalar(b.given);
        s.control.copy(ctrl);
      }
      if (had && s.fuel === 0) ev.push({ type: 'empty' });
    }
  }

  // ---------- integrate (semi-implicit Euler keeps orbits stable) ----------
  aero(spec.aero, s.airVel, s.rot, s.spin, air, aeroOut, s.nacelle, soundSpeed(p, seaAlt));
  // trimmed, the pitch moment is the pull towards that angle and nothing else: what drag on the high fins and the
  // like add is trimmed away with it, or at high speed a tenth of a degree would lift the ship (positive x: nose down)
  // without the flight aid: what the put flaps add, on top of the trim
  let flapX = 0;
  if (s.manual && (stick.x || stick.y || stick.z)) {
    const bare = aeroOut.torque.x;
    const reach = Math.min(1, (PULL_G * 9.807) / Math.max(1e-6, aeroOut.slope * k * ELEVATOR_AOA));
    aero(spec.aero, s.airVel, s.rot, s.spin, air, aeroOut, s.nacelle, soundSpeed(p, seaAlt), flapV.set(stick.x * reach, stick.y, stick.z));
    flapX = aeroOut.torque.x - bare;
  }
  if (trim !== null) aeroOut.torque.x = aeroOut.stiff * (aeroOut.alpha - trim) - aeroOut.damp.x * wB.x + flapX;
  // the air's force is the same; a lighter ship feels more of it
  aeroOut.force.multiplyScalar(k);
  aeroOut.torque.multiplyScalar(k);
  s.aoa = aeroOut.alpha;
  s.stalled = aeroOut.stalled;
  s.lift = aeroOut.lift;
  load(s, spec, 0.5 * seaDensity(p) * rho * s.airVel.lengthSq(), aeroOut.force.length() / 9.807, dt, ev);
  acc.copy(thrust).add(g).add(aeroOut.force);
  s.vel.addScaledVector(acc, dt);
  s.spin.addScaledVector(tmp.copy(ctrl).add(aeroOut.torque).applyQuaternion(s.rot), dt);

  s.gearDown = s.altitude < spec.gearAltitude;
  s.touching = false;
  s.scrape = 0;
  let gearTouch = 0;
  if (!p.star && groundAlt < 40) gearTouch = collide(s, p, spec, ev, dt, c);
  else s.gearContact.fill(false);
  s.heat = 0;
  for (const o of obstacles) collideSphere(s, spec, o, ev);
  if (s.hull > 0 && p.seaLevel !== null) water(s, p, spec, ev, dt);

  s.pos.addScaledVector(s.vel, dt);
  const w = s.spin.length();
  if (w > 1e-9) s.rot.premultiply(qa.setFromAxisAngle(tmp.copy(s.spin).divideScalar(w), w * dt)).normalize();

  // ---------- landing and rest ----------
  const noInput = c.move.lengthSq() === 0 && c.throttle === 0;
  // hover and full control settle down below the landing speed, a rolling ship once it stands still
  const wantsDown = s.mode === 'hover' ? c.move.y <= 0 : noInput;
  const slowEnough = s.mode === 'flight' ? 0.4 : spec.landSpeed;
  const settling = wantsDown && s.liftTimer === 0 && gearTouch >= 2 && s.vel.length() < slowEnough;
  s.parked = settling && s.mode === 'flight' ? s.parked + dt : 0;
  if (settling && (s.mode !== 'flight' || s.parked > 3)) {
    s.mode = 'landed';
    ev.push({ type: 'landed' }, { type: 'mode', mode: 'landed' });
  }
  if (s.mode === 'landed' && s.vel.length() < 0.12 && s.spin.length() < 0.05 && gearTouch >= 2) {
    s.still += dt;
    if (s.still > 0.8) {
      s.asleep = true;
      s.buoy = 0;
      s.vel.set(0, 0, 0);
      s.spin.set(0, 0, 0);
    }
  } else s.still = 0;
  return ev;
}

/** too much g or dynamic pressure: the further over the limit, the sooner a hull point goes (3.4) */
function load(s: ShipState, spec: ShipSpec, q: number, g: number, dt: number, ev: ShipEvent[]) {
  s.strain = spec.maxG && spec.maxQ ? Math.max(g / spec.maxG, q / spec.maxQ) : 0;
  if (s.strain <= 1) {
    s.fatigue = Math.max(0, (s.fatigue ?? 0) - 0.5 * dt);
    return;
  }
  // a little over: some seconds; twice the limit: under half a second
  s.fatigue = Math.min(1, (s.fatigue ?? 0) + (0.2 + 2 * (s.strain - 1)) * dt);
  if (s.fatigue < 1 || s.hitCooldown > 0) return;
  s.fatigue = 0;
  hit(s, spec, 4, ev, 'load');
}

/** 0..1: how hard the ship shakes, from 80 % of the limit on */
export const rattle = (s: ShipState) => (s.mode === 'landed' ? 0 : clamp(((s.strain ?? 0) - 0.8) / 0.3, 0, 1));

/** a hard impact: costs a hull point, or the whole ship when it is too fast */
export function hit(s: ShipState, spec: ShipSpec, speed: number, ev: ShipEvent[], cause: Cause = 'ground', destroyAt = spec.destroySpeed) {
  if (s.hull === 0) return;
  if (speed >= destroyAt) {
    s.hull = 0;
    ev.push({ type: 'destroyed', speed, cause });
    return;
  }
  if (s.hitCooldown > 0) return;
  s.hull = Math.max(0, s.hull - 1);
  s.hitCooldown = 1;
  // knocked silly: the control is out for a moment and the ship tumbles
  s.stun = Math.min(2.5, 0.2 * speed);
  const k = Math.min(2.2, speed * 0.08);
  s.spin.add(tmp2.set(kick() - 0.5, kick() - 0.5, kick() - 0.5).normalize().multiplyScalar(k));
  ev.push({ type: 'hit', speed, hull: s.hull, cause });
  if (s.hull === 0) ev.push({ type: 'destroyed', speed, cause });
}

/**
 * The sea is no ground: it brakes like the air, only much harder (and harder the faster the ship is),
 * for the part of the ship that is under water. Hitting the water fast still hurts.
 */
function water(s: ShipState, p: PlanetDef, spec: ShipSpec, ev: ShipEvent[], dt: number) {
  const R = seaRadius(p);
  if (s.pos.length() - R > 25) {
    s.wet = 0;
    return;
  }
  let under = 0, total = 0;
  for (const lp of shapeOf(s, spec).hullPoints) {
    total++;
    if (arm.copy(lp).applyQuaternion(s.rot).add(s.pos).length() < R) under++;
  }
  for (const lp of spec.gearPoints) {
    if (!s.gearDown) continue;
    total++;
    if (arm.copy(lp).applyQuaternion(s.rot).add(s.pos).length() < R) under++;
  }
  const wet = under / total;
  const lava = p.liquid === 'lava';
  if (wet > 0 && s.wet === 0) {
    const down = -s.vel.dot(tmp.copy(s.pos).normalize());
    if (down > spec.waterHitSpeed) hit(s, spec, down, ev, lava ? 'lava' : 'water', spec.waterDestroySpeed);
    else if (down > 1) ev.push({ type: 'splash', speed: down });
  }
  s.wet = wet;
  if (wet === 0) return;
  // lava is thick and burns: a hull point for every second in it
  if (lava) {
    s.heat = 1;
    hit(s, spec, 0, ev, 'lava');
  }
  const k = wet * (spec.waterDrag + spec.waterDragQuad * s.vel.length()) * (lava ? 3 : 1);
  s.vel.divideScalar(1 + k * dt); // implicit, stays stable however strong
  s.spin.divideScalar(1 + wet * 2.5 * dt);
}

/** impulse at the contact point (lever arm `arm`, normal `n`, point velocity `vp`); returns the sliding speed */
function impulse(s: ShipState, spec: ShipSpec, vn: number, bounce: number, mu: number): number {
  tmp.crossVectors(arm, n);
  const k = 1 + n.dot(tmp2.crossVectors(invInertia(s, spec, tmp, tmp2), arm));
  const j = (-(1 + bounce) * vn) / k;
  F.copy(n).multiplyScalar(j);
  vt.copy(vp).addScaledVector(n, -vn);
  const vtl = vt.length();
  if (vtl > 1e-4) {
    vt.divideScalar(vtl);
    tmp.crossVectors(arm, vt);
    const kt = 1 + vt.dot(tmp2.crossVectors(invInertia(s, spec, tmp, tmp2), arm));
    F.addScaledVector(vt, -Math.min(mu * j, vtl / kt));
  }
  s.vel.add(F);
  s.spin.add(invInertia(s, spec, tmp.crossVectors(arm, F), tmp2));
  return vtl;
}

/** ground contact of gear and hull; returns how many gear legs touch.
 *  The legs end in wheels: in flight and full control they roll along the ship's nose direction (the
 *  nose wheel turns with the yaw input) and grip sideways; braking or standing (landed, hover) holds them. */
function collide(s: ShipState, p: PlanetDef, spec: ShipSpec, ev: ShipEvent[], dt: number, c: Controls): number {
  const rolling = s.mode === 'flight' || s.mode === 'full';
  const rollFriction = c.match ? spec.wheelBrake : spec.wheelRoll;
  fwdW.set(0, 0, 1).applyQuaternion(s.rot);
  let steer = rolling ? (c.turn.y * spec.steerAngle) / (1 + s.vel.length() / 25) : 0;
  // the slow vehicles (11.12.2026): no sharper than a sideways pull of ~4 m/s², so the car does not throw
  // itself over in a turn (bicycle model: a = v² tan(steer) / wheelbase)
  if (steer !== 0 && !isFalkeClass(spec.kind)) {
    let zMin = Infinity, zMax = -Infinity;
    for (const g of spec.gearPoints) {
      zMin = Math.min(zMin, g.z);
      zMax = Math.max(zMax, g.z);
    }
    const v2 = s.vel.lengthSq();
    if (v2 > 1) steer = Math.sign(steer) * Math.min(Math.abs(steer), Math.atan(((zMax - zMin) * 4) / v2));
  }
  let gearTouch = 0, deepest = 0;
  const pointVel = () => vp.crossVectors(s.spin, arm).add(s.vel);
  const probe = (lp: Vector3) => {
    arm.copy(lp).applyQuaternion(s.rot);
    wp.copy(arm).add(s.pos);
    const r = wp.length();
    dir.copy(wp).divideScalar(r);
    return groundRadius(p, dir) - r;
  };

  // gear legs: springs with damping and friction
  spec.gearPoints.forEach((lp, i) => {
    const pen = s.gearDown ? probe(lp) : -1;
    if (pen <= 0) {
      s.gearContact[i] = false;
      return;
    }
    gearTouch++;
    groundNormal(p, dir, n);
    const vn = pointVel().dot(n);
    if (!s.gearContact[i]) {
      if (-vn > spec.safeGearSpeed) hit(s, spec, -vn, ev);
      else if (-vn > 0.8) ev.push({ type: 'touch', speed: -vn });
      s.gearContact[i] = true;
    }
    if (pen > spec.gearTravel) {
      // bottomed out: the leg hits like the hull
      if (vn < 0) {
        if (-vn > spec.safeGearSpeed) hit(s, spec, -vn, ev);
        impulse(s, spec, vn, 0.05, spec.gearFriction);
      }
      if (pen - spec.gearTravel > deepest) {
        deepest = pen - spec.gearTravel;
        corrN.copy(n);
      }
    }
    pointVel();
    const vn2 = vp.dot(n);
    const fn = Math.max(0, spec.gearSpring * pen - spec.gearDamping * vn2);
    F.copy(n).multiplyScalar(fn);
    vt.copy(vp).addScaledVector(n, -vn2);
    const vtl = vt.length();
    if (vtl > 1e-4) {
      if (rolling) {
        // wheel direction on the ground; the front wheels (the Falke's nose wheel) steer, to the right for +yaw
        roll.copy(fwdW).addScaledVector(n, -fwdW.dot(n));
        if (roll.lengthSq() > 1e-6) {
          roll.normalize();
          if (lp.z > 0.5 && steer !== 0) roll.applyAxisAngle(n, -steer);
          const along = vt.dot(roll);
          side.copy(vt).addScaledVector(roll, -along);
          const sl = side.length();
          F.addScaledVector(roll, -Math.sign(along) * Math.min(rollFriction * fn, Math.abs(along) * 8));
          if (sl > 1e-4) F.addScaledVector(side, -Math.min(spec.gearFriction * fn, sl * 8) / sl);
        }
      } else F.addScaledVector(vt, -Math.min(spec.gearFriction * fn, vtl * 8) / vtl);
    }
    s.vel.addScaledVector(F, dt);
    s.spin.addScaledVector(invInertia(s, spec, tmp.crossVectors(arm, F), tmp2), dt);
  });

  // hull: hard contacts with impulses at the lever arm, so a crash sets the ship spinning
  for (const lp of shapeOf(s, spec).hullPoints) {
    const pen = probe(lp);
    if (pen <= 0) continue;
    groundNormal(p, dir, n);
    const vn = pointVel().dot(n);
    if (pen > deepest) {
      deepest = pen;
      corrN.copy(n);
    }
    if (vn >= 0) continue;
    if (-vn > spec.safeHullSpeed) hit(s, spec, -vn, ev);
    else if (-vn > 1) ev.push({ type: 'bump', speed: -vn });
    s.scrape = Math.max(s.scrape, impulse(s, spec, vn, spec.hullBounce, spec.hullFriction));
  }
  // push out of the ground
  if (deepest > 0) s.pos.addScaledVector(corrN, deepest * 0.8);
  s.touching = gearTouch > 0 || deepest > 0;
  return gearTouch;
}

/** spheres smaller than this (m) touch the ship's triangles, bigger ones its hull points */
const SMALL_SPHERE = 150;
const qInvS = new Quaternion(), lcS = new Vector3(), mhS: MeshHit = { normal: new Vector3(), point: new Vector3(), depth: 0 };

/** contact with a solid sphere: nothing passes through; a hot sphere burns the hull on every touch */
function collideSphere(s: ShipState, spec: ShipSpec, o: Obstacle, ev: ShipEvent[]) {
  const d = tmp.copy(s.pos).sub(o.center).length();
  if (o.hot) s.heat = Math.max(s.heat, clamp(1 - (d - o.radius * 1.02) / (o.radius * 0.6), 0, 1));
  if (d > o.radius + 20) return;
  // contact in the sphere's frame: take its motion off, put it back afterwards
  if (o.vel) s.vel.sub(o.vel);
  // a small sphere (a rock) against the ship's triangles: it would slip between the hull points
  const mesh = o.radius < SMALL_SPHERE ? meshOf(s, spec) : null;
  if (mesh) {
    qInvS.copy(s.rot).invert();
    lcS.copy(o.center).sub(s.pos).applyQuaternion(qInvS);
    if (mesh.sphere(lcS, o.radius, mhS)) {
      // from the rock towards the ship, world; where it touches, relative to the ship
      n.copy(mhS.normal).applyQuaternion(s.rot).negate();
      arm.copy(mhS.point).applyQuaternion(s.rot);
      const vn = vp.crossVectors(s.spin, arm).add(s.vel).dot(n);
      if (vn < 0) {
        if (-vn > spec.safeHullSpeed) hit(s, spec, -vn, ev, o.hot ? 'sun' : 'ground');
        impulse(s, spec, vn, 0.3, 0.3);
      }
      s.pos.addScaledVector(n, mhS.depth);
    }
    if (o.vel) s.vel.add(o.vel);
    return;
  }
  let deepest = 0;
  for (const lp of [...shapeOf(s, spec).hullPoints, ...spec.gearPoints]) {
    arm.copy(lp).applyQuaternion(s.rot);
    wp.copy(arm).add(s.pos).sub(o.center);
    const dist = wp.length();
    const pen = o.radius - dist;
    if (pen <= 0) continue;
    n.copy(wp).divideScalar(dist);
    const vn = vp.crossVectors(s.spin, arm).add(s.vel).dot(n);
    if (pen > deepest) {
      deepest = pen;
      corrN.copy(n);
    }
    if (vn < 0) {
      if (-vn > spec.safeHullSpeed) hit(s, spec, -vn, ev, o.hot ? 'sun' : 'ground');
      impulse(s, spec, vn, 0.3, 0.3);
    }
  }
  if (deepest > 0) {
    if (o.hot) hit(s, spec, Math.max(5, s.vel.length()), ev, 'sun');
    s.pos.addScaledVector(corrN, deepest);
  }
  if (o.vel) s.vel.add(o.vel);
}
