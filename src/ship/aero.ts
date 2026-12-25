// Aerodynamics of a winged ship, per unit mass. Lift from the wings grows with the angle of attack up
// to a stall, then collapses to what a flat plate gives. Drag after the idea of KSP's drag cubes: each
// ship axis has its own drag area (the nose is slim, the belly is a wall), weighted by how much the air
// comes from that side. Air also turns the ship into the wind (fins, wings behind the centre of mass)
// and damps its spin. The air stands still in the planet frame (it turns with the ground, so there is no wind:
// plan 13.11, point 1).
// Ship frame: +Z forward, +Y up, +X left. Pure: no DOM, no WebGL.
import { Quaternion, Vector3 } from 'three';

export interface AeroSpec {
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
export function liftCoefficient(a: AeroSpec, alpha: number, forward: boolean, mach = 0): number {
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
 * sound: the speed of sound at the ship's height, m/s (0 or missing: no Mach effects, as in the tests).
 */
export function aero(a: AeroSpec, vel: Vector3, rot: Quaternion, spin: Vector3, rho: number, out: AeroResult, swivel = 0, sound = 0): AeroResult {
  out.force.set(0, 0, 0);
  out.torque.set(0, 0, 0);
  out.alpha = 0;
  out.stalled = false;
  out.lift = 0;
  const speed = vel.length();
  if (rho <= 0 || speed < 0.5) return out;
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
  out.torque.addScaledVector(w, -Math.min(qk * a.damping, 20));
  // stalled: the nose falls (positive x is nose down, the same way the weathervane turns it into the air from below)
  if (out.stalled) out.torque.x += qk * (a.stallNose ?? 0);
  return out;
}

export const newAeroResult = (): AeroResult => ({ force: new Vector3(), torque: new Vector3(), alpha: 0, stalled: false, lift: 0 });
