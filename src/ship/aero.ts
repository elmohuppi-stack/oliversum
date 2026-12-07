// Aerodynamics of a winged ship, per unit mass. Lift from the wings grows with the angle of attack up
// to a stall, then collapses to what a flat plate gives. Drag after the idea of KSP's drag cubes: each
// ship axis has its own drag area (the nose is slim, the belly is a wall), weighted by how much the air
// comes from that side. Air also turns the ship into the wind (fins, wings behind the centre of mass)
// and damps its spin. The planets do not turn, so the air stands still in the planet frame.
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

/** lift coefficient at an angle of attack; forward = the air comes mostly from ahead */
export function liftCoefficient(a: AeroSpec, alpha: number, forward: boolean): number {
  if (forward && Math.abs(alpha) < a.stall) return a.liftSlope * alpha;
  // stalled or backwards: a flat plate
  return Math.sin(2 * alpha) * (forward ? 0.9 : 0.5);
}

/**
 * Aerodynamic forces on a ship moving with vel (world frame, relative to the air) at attitude rot,
 * with spin (world frame), in air of relative density rho (1 at sea level on a standard planet).
 * swivel: how far the outer wings are turned with the engines (rad, the ship's nacelle angle; 0 = flat).
 */
export function aero(a: AeroSpec, vel: Vector3, rot: Quaternion, spin: Vector3, rho: number, out: AeroResult, swivel = 0): AeroResult {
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
  const cl = liftCoefficient(a, alpha, forward);
  out.alpha = alpha;
  out.stalled = !forward || Math.abs(alpha) >= a.stall;
  // the outer wings, turned by −swivel about x: the air as they see it
  const cs = Math.cos(swivel), ss = Math.sin(swivel);
  const uy = u.y * cs - u.z * ss, uz = u.y * ss + u.z * cs;
  const clo = fo > 0 ? liftCoefficient(a, Math.asin(Math.max(-1, Math.min(1, -uy))), uz > 0) : 0;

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
  // drag: the drag cube weighted by the direction of the air, plus induced drag
  const clAll = cl * (1 - fo) + clo * fo;
  const cd = a.dragFront * u.z * u.z + a.dragBelly * ((1 - bo) * u.y * u.y + bo * uy * uy) + a.dragSide * u.x * u.x + a.induced * clAll * clAll;
  out.force.addScaledVector(vel, (-qk * cd) / speed);

  // turn the nose into the wind (axis forward × air direction), damp the spin
  out.torque.set(-u.y, u.x, 0).multiplyScalar(qk * a.weathervane);
  const w = yUp.copy(spin).applyQuaternion(q);
  out.torque.addScaledVector(w, -Math.min(qk * a.damping, 20));
  return out;
}

export const newAeroResult = (): AeroResult => ({ force: new Vector3(), torque: new Vector3(), alpha: 0, stalled: false, lift: 0 });
