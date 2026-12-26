// Aerodynamics of a winged ship, per unit mass. Lift from the wings grows with the angle of attack up
// to a stall, then collapses to what a flat plate gives. Drag after the idea of KSP's drag cubes: each
// ship axis has its own drag area (the nose is slim, the belly is a wall), weighted by how much the air
// comes from that side. Air also turns the ship into the wind (fins, wings behind the centre of mass)
// and damps its spin. That is the simple model for the slow vehicles; the Falke class has an airframe
// (airframe.ts): many surfaces, each with its own flow, and the rest follows from that. The air stands still in the planet frame (it turns with the ground, so there is no wind:
// plan 13.11, point 1).
// Ship frame: +Z forward, +Y up, +X left. Pure: no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';
import type { Airframe, Polar, Surface } from './airframe';

/** surfaces (airframe.ts) or the simple single body below; k means the same in both */
export type AeroSpec = SimpleAero | { k: number; frame: Airframe };

export interface SimpleAero {
  frame?: undefined;
  /** lift and drag per unit mass and dynamic pressure: (area · sea-level density / mass), m²/kg·kg/m³ = 1/m */
  k: number;
  /** lift slope below the stall, per radian */
  liftSlope: number;
  /** stall angle of attack, rad */
  stall: number;
  /** drag coefficient with the air straight on the nose, the belly, the side */
  dragFront: number;
  dragBelly: number;
  dragSide: number;
  /** induced drag: this times lift coefficient squared */
  induced: number;
  /** turning into the wind (angular acceleration per dynamic pressure·k, per unit of sin angle) and spin damping */
  weathervane: number;
  damping: number;
  /** share of the lift and of the belly drag on the outer wings, which turn with the engines */
  outerLift?: number;
  outerBelly?: number;
  /** the wings' setting against the body, rad: they lift while the body lies in the wind (early plane, 11.12.2026) */
  incidence?: number;
  /** after the stall: the drag rises by this share (0 = no rise); a stalled wing is a wall in the air */
  stallDrag?: number;
  /** after the stall: a nose-down moment per dynamic pressure, ship frame (the nose falls off the air it cannot hold) */
  stallNose?: number;
}

export interface AeroResult {
  /** acceleration, world frame */
  force: Vector3;
  /** angular acceleration, ship frame */
  torque: Vector3;
  /** angle of attack (rad), and whether the wings have stalled */
  alpha: number;
  stalled: boolean;
  /** lift as acceleration, m/s² (for the HUD) */
  lift: number;
  /** how hard the air brakes a spin about each ship axis, 1/s (part of the torque) */
  damp: Vector3;
  /** surfaces only, per radian of angle of attack: the lift, m/s², and the pull of the nose back into the wind, rad/s² */
  slope: number;
  stiff: number;
}

const u = new Vector3(), liftDir = new Vector3(), yUp = new Vector3(), vHat = new Vector3(), q = new Quaternion();
const oUp = new Vector3();

/**
 * How much of the subsonic lift slope is left at Mach m (19.12.2026: the Falke felt 5 g at a few degrees in a thin
 * heavy gas at Mach 5; until then the lift slope did not depend on the speed). Prandtl–Glauert raises it a little below
 * Mach 1 (capped), Ackeret's linear theory gives 4/√(M²−1) per radian above it (against 2π subsonic): 0.57 at Mach 1.5,
 * 0.37 at 2, 0.13 at 5; a floor of 0.1 stands for the hypersonic limit (Newtonian flow: lift ∝ sin²α). m = 0: no effect.
 */
export function machLift(m: number): number {
  if (!(m > 0.8)) return 1;
  if (m < 1) return 1 + 1.5 * (m - 0.8); // 1.3 at Mach 1
  if (m < 1.5) return 1.3 - 1.46 * (m - 1); // 0.57 at Mach 1.5
  return Math.max(0.1, 4 / Math.sqrt(m * m - 1) / (2 * Math.PI));
}

/** lift coefficient at an angle of attack; forward = the air comes mostly from ahead; mach: speed over the speed of sound */
export function liftCoefficient(a: SimpleAero, alpha: number, forward: boolean, mach = 0): number {
  const f = machLift(mach);
  if (forward && Math.abs(alpha) < a.stall) return a.liftSlope * f * alpha;
  // stalled or backwards: a flat plate; at speed less than the plate's subsonic lift (hypersonic: ~ sin α)
  const plate = Math.sin(2 * alpha) * (forward ? 0.9 : 0.5);
  return forward && f < 1 ? plate * Math.max(f, Math.abs(Math.sin(alpha))) : plate;
}

/**
 * The drag rise around Mach 1 (8.12.2026, plan 13.6): up to Mach 0.85 no change, rising to 1.6 at Mach 1 (the
 * transonic wave drag), then back to 1.25 from Mach 2 on. m is the speed over the speed of sound.
 */
export function machDrag(m: number): number {
  if (!(m > 0.85)) return 1;
  if (m < 1) return 1 + 0.6 * ((m - 0.85) / 0.15);
  return 1.6 - 0.35 * Math.min(1, m - 1);
}

/**
 * Aerodynamic forces on a ship moving with vel (world frame, relative to the air) at attitude rot,
 * with spin (world frame), in air of relative density rho (1 at sea level on a standard planet).
 * swivel: how far the outer wings are turned with the engines (rad, the ship's nacelle angle; 0 = flat).
 * stick: how far the flaps are put (airframes only), −1…1 per axis as in Surface.control.
 * sound: the speed of sound at the ship's height, m/s (0 or missing: no Mach effects, as in the tests).
 */
export function aero(a: AeroSpec, vel: Vector3, rot: Quaternion, spin: Vector3, rho: number, out: AeroResult, swivel = 0, sound = 0, stick?: Vector3): AeroResult {
  out.force.set(0, 0, 0);
  out.torque.set(0, 0, 0);
  out.alpha = 0;
  out.stalled = false;
  out.lift = 0;
  out.damp.set(0, 0, 0);
  out.slope = 0;
  out.stiff = 0;
  const speed = vel.length();
  if (rho <= 0 || speed < 0.5) return out;
  if (a.frame) return airframe(a.frame, a.k, vel, rot, spin, rho, out, swivel, sound, stick);
  const qk = 0.5 * rho * speed * speed * a.k;
  q.copy(rot).invert();
  // air direction as seen from the ship: where the ship moves, in the ship frame
  u.copy(vel).divideScalar(speed).applyQuaternion(q);
  // angle of attack: the air from below the wings is positive
  const alpha = Math.asin(Math.max(-1, Math.min(1, -u.y)));
  const forward = u.z > 0;
  const fo = a.outerLift ?? 0, bo = a.outerBelly ?? 0;
  const inc = a.incidence ?? 0;
  const mach = sound > 0 ? speed / sound : 0;
  const cl = liftCoefficient(a, alpha + inc, forward, mach);
  out.alpha = alpha;
  out.stalled = !forward || Math.abs(alpha + inc) >= a.stall;
  // the outer wings, turned by −swivel about x: the air as they see it
  const cs = Math.cos(swivel), ss = Math.sin(swivel);
  const uy = u.y * cs - u.z * ss, uz = u.y * ss + u.z * cs;
  const clo = fo > 0 ? liftCoefficient(a, Math.asin(Math.max(-1, Math.min(1, -uy))), uz > 0, mach) : 0;

  // lift: across the flow, in the plane of the flow and the wing normal (ship up)
  yUp.set(0, 1, 0).applyQuaternion(rot);
  vHat.copy(vel).divideScalar(speed);
  liftDir.copy(yUp).addScaledVector(vHat, -yUp.dot(vHat));
  const ll = liftDir.length();
  if (ll > 1e-4) {
    liftDir.divideScalar(ll);
    out.force.addScaledVector(liftDir, qk * cl * (1 - fo));
    out.lift = qk * cl * (1 - fo);
  }
  if (fo > 0) {
    oUp.set(0, cs, -ss).applyQuaternion(rot);
    oUp.addScaledVector(vHat, -oUp.dot(vHat));
    const ol = oUp.length();
    if (ol > 1e-4) {
      out.force.addScaledVector(oUp, (qk * clo * fo) / ol);
      out.lift += qk * clo * fo;
    }
  }
  // drag: the drag cube weighted by the direction of the air, plus induced drag; faster than sound a little more
  const clAll = cl * (1 - fo) + clo * fo;
  const thr = sound > 0 ? machDrag(speed / sound) : 1;
  let cd = a.dragFront * u.z * u.z + a.dragBelly * ((1 - bo) * u.y * u.y + bo * uy * uy) + a.dragSide * u.x * u.x + a.induced * clAll * clAll;
  if (out.stalled) cd *= 1 + (a.stallDrag ?? 0);
  out.force.addScaledVector(vel, (-qk * cd * thr) / speed);

  // turn the nose into the wind (axis forward × air direction), damp the spin
  out.torque.set(-u.y, u.x, 0).multiplyScalar(qk * a.weathervane);
  const w = yUp.copy(spin).applyQuaternion(q);
  const d = Math.min(qk * a.damping, 20);
  out.damp.set(d, d, d);
  out.torque.addScaledVector(w, -d);
  // stalled: the nose falls (positive x is nose down, the same way the weathervane turns it into the air from below)
  if (out.stalled) out.torque.x += qk * (a.stallNose ?? 0);
  return out;
}

export const newAeroResult = (): AeroResult => ({ force: new Vector3(), torque: new Vector3(), alpha: 0, stalled: false, lift: 0, damp: new Vector3(), slope: 0, stiff: 0 });

// ---------- surfaces ----------

/** lift and drag coefficient of a surface; alpha in −90…90°, forward = the air meets its leading edge */
export function polar(p: Polar, alpha: number, forward: boolean, mach = 0): { cl: number; cd: number; stalled: boolean } {
  const f = machLift(mach), s = Math.sin(alpha);
  if (forward && Math.abs(alpha) < p.stall) {
    const cl = p.liftSlope * f * alpha;
    return { cl, cd: p.cd0 + p.induced * cl * cl + p.form * s * s, stalled: false };
  }
  let cl = Math.sin(2 * alpha) * (forward ? p.plateLift : 0.5);
  if (forward && f < 1) cl *= Math.max(f, Math.abs(s));
  return { cl, cd: p.cd0 + p.induced * cl * cl + p.plateDrag * s * s, stalled: true };
}

const bv = new Vector3(), bw = new Vector3(), arm = new Vector3(), v = new Vector3(), n = new Vector3(), c = new Vector3(), F = new Vector3(), lift = new Vector3(), lever = new Vector3(), add = new Vector3();

/** the place and direction of a surface, the outer wings turned by −swivel about x through the pivot */
function placed(a: Airframe, f: Surface, swivel: number) {
  arm.copy(f.pos);
  n.copy(f.normal);
  c.set(0, 0, 1);
  if (f.swivels && swivel !== 0) {
    const cs = Math.cos(swivel), ss = Math.sin(swivel);
    const turn = (p: Vector3) => p.set(p.x, cs * p.y + ss * p.z, -ss * p.y + cs * p.z);
    turn(arm.sub(a.pivot)).add(a.pivot);
    turn(n);
    turn(c);
  }
  arm.sub(a.com);
}

/** every surface and body meets the air on its own; forces and moments add up (see aero for the units) */
function airframe(a: Airframe, k: number, vel: Vector3, rot: Quaternion, spin: Vector3, rho: number, out: AeroResult, swivel: number, sound: number, stick?: Vector3): AeroResult {
  q.copy(rot).invert();
  bv.copy(vel).applyQuaternion(q);
  bw.copy(spin).applyQuaternion(q);
  const speed = bv.length(), h = 0.5 * rho * k;
  u.copy(bv).divideScalar(speed);
  out.alpha = Math.asin(Math.max(-1, Math.min(1, -u.y)));
  const mach = sound > 0 ? speed / sound : 0, thr = sound > 0 ? machDrag(mach) : 1;

  // how hard the air brakes a spin (for the stability of a time step and for the flight control): from the
  // slope of every surface at its distance from the centre of mass
  let dx = 0, dy = 0, dz = 0, slope = 0, stiff = 0;
  for (const f of a.surfaces) {
    placed(a, f, swivel);
    const s = h * speed * f.area * f.polar.liftSlope * machLift(mach);
    slope += s * speed * n.y * n.y;
    stiff -= s * speed * n.y * n.y * arm.z;
    dx += s * (arm.y * n.z - arm.z * n.y) ** 2;
    dy += s * (arm.z * n.x - arm.x * n.z) ** 2;
    dz += s * (arm.x * n.y - arm.y * n.x) ** 2;
  }
  out.slope = slope;
  out.stiff = stiff / a.inertia.x;
  out.damp.set(dx / a.inertia.x, dy / a.inertia.y, dz / a.inertia.z);
  // the same cap as the simple model: a spin is never braked faster than in 1/20 s, so that a step stays stable
  const calm = Math.min(1, 20 / Math.max(out.damp.x, out.damp.y, out.damp.z, 1e-9));
  out.damp.multiplyScalar(calm);
  bw.multiplyScalar(calm);

  F.set(0, 0, 0);
  lift.set(0, 0, 0);
  const moment = out.torque;
  let wing = 0, stalledWing = 0;
  for (const f of a.surfaces) {
    placed(a, f, swivel);
    // the surface's own speed through the air: the ship's, plus what turning adds out there
    v.crossVectors(bw, arm).add(bv);
    const vc = v.dot(c), vn = v.dot(n), s2 = vc * vc + vn * vn;
    if (s2 < 0.25) continue;
    const sp = Math.sqrt(s2), forward = vc > 0;
    let alpha = Math.asin(Math.max(-1, Math.min(1, -vn / sp)));
    alpha += (f.incidence ?? 0) * (forward ? 1 : -1);
    const put = stick && f.control ? f.control.dot(stick) : 0;
    // a flap away from the surface's middle: what it adds acts there, so first the force without it
    const bare = put && f.flapAt ? polar(f.polar, alpha, forward, mach) : null;
    alpha += put * (forward ? 1 : -1);
    const p = polar(f.polar, alpha, forward, mach);
    const qa = h * s2 * f.area;
    // lift across the flow in the plane of chord and normal, drag against the flow
    const way = vc >= 0 ? 1 : -1;
    const l = (qa * p.cl * way) / sp, d = (-qa * p.cd * thr) / sp;
    const fx = l * (n.x * vc - c.x * vn) + d * (c.x * vc + n.x * vn);
    const fy = l * (n.y * vc - c.y * vn) + d * (c.y * vc + n.y * vn);
    const fz = l * (n.z * vc - c.z * vn) + d * (c.z * vc + n.z * vn);
    F.x += fx;
    F.y += fy;
    F.z += fz;
    moment.x += arm.y * fz - arm.z * fy;
    moment.y += arm.z * fx - arm.x * fz;
    moment.z += arm.x * fy - arm.y * fx;
    if (bare) {
      const way0 = vc >= 0 ? 1 : -1, l0 = (qa * bare.cl * way0) / sp, d0 = (-qa * bare.cd * thr) / sp;
      lever.copy(f.flapAt!).sub(a.com).sub(arm);
      add.set(
        fx - l0 * (n.x * vc - c.x * vn) - d0 * (c.x * vc + n.x * vn),
        fy - l0 * (n.y * vc - c.y * vn) - d0 * (c.y * vc + n.y * vn),
        fz - l0 * (n.z * vc - c.z * vn) - d0 * (c.z * vc + n.z * vn),
      );
      moment.add(lever.cross(add));
    }
    if (f.wing) {
      wing += f.area;
      if (p.stalled) stalledWing += f.area;
      lift.x += l * (n.x * vc - c.x * vn);
      lift.y += l * (n.y * vc - c.y * vn);
      lift.z += l * (n.z * vc - c.z * vn);
    }
  }
  for (const b of a.bodies) {
    arm.copy(b.pos).sub(a.com);
    v.crossVectors(bw, arm).add(bv);
    const sp = v.length();
    if (sp < 0.5) continue;
    // drag area times speed²: each axis weighted by how much the air comes from there
    const area = (b.front * v.z * v.z + b.belly * v.y * v.y + b.side * v.x * v.x) / (sp * sp);
    n.copy(v).multiplyScalar(-h * sp * area * thr);
    F.add(n);
    moment.add(c.crossVectors(arm, n));
  }
  moment.x /= a.inertia.x;
  moment.y /= a.inertia.y;
  moment.z /= a.inertia.z;
  const gone = wing > 0 ? stalledWing / wing : 0;
  out.stalled = stalledWing > 0;
  // stalled: the nose falls (positive x is nose down)
  moment.x += h * speed * speed * a.stallNose * gone * (u.z > 0 ? 1 : 0);
  out.lift = lift.length() * Math.sign(lift.y || 1);
  out.force.copy(F).applyQuaternion(rot);
  return out;
}
