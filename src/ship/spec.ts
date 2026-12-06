// Flight values and contact points of a ship. Later ships only need a new spec and a model.
// Ship frame: +Z forward, +Y up, +X left (so right is -X). All forces are per unit mass (m/s²).
import { Vector3 } from 'three';

export interface ShipSpec {
  name: string;
  /** most thrust of the swivelling engines pointing down, m/s² */
  hoverAccel: number;
  /** hover: horizontal speed at full input, climb rate at full input, m/s */
  hoverSpeed: number;
  climbSpeed: number;
  /** hover: how quickly the velocity follows the input, 1/s */
  hoverGain: number;
  /** hover: most tilt the autopilot asks for, rad */
  maxTilt: number;
  /** most the engines can swivel away from the ship's up axis to steer the thrust, rad */
  thrustVectoring: number;
  /** flight: main engine forward, manoeuvring thrusters in every other direction, m/s² */
  mainAccel: number;
  rcsAccel: number;
  /** moments of inertia per unit mass around the ship axes x (pitch), y (yaw), z (roll), m² */
  inertia: Vector3;
  /** most angular acceleration the attitude control can give per axis (pitch, yaw, roll), rad/s² */
  controlAccel: Vector3;
  /** turn rate at full input per axis (pitch, yaw, roll), rad/s */
  maxRate: Vector3;
  /** hover autopilot stiffness and damping */
  attitudeKp: number;
  attitudeKd: number;
  /** gear comes out below this height over ground, m */
  gearAltitude: number;
  /** distance from ship origin to the ground with the gear fully extended, m */
  groundOffset: number;
  /** gear spring per leg (1/s²), damping per leg (1/s), travel before it bottoms out (m), friction */
  gearSpring: number;
  gearDamping: number;
  gearTravel: number;
  gearFriction: number;
  /** hull contact: bounce and friction */
  hullBounce: number;
  hullFriction: number;
  /** highest touchdown speed into the ground without damage, m/s */
  safeGearSpeed: number;
  safeHullSpeed: number;
  /** from this impact speed on the ship is destroyed at once (ground, sun), m/s */
  destroySpeed: number;
  /** water entry: damage above, destruction above, m/s straight into the water */
  waterHitSpeed: number;
  waterDestroySpeed: number;
  /** water drag fully under water: linear (1/s) plus quadratic (1/m) part; air has only 0.06/s */
  waterDrag: number;
  waterDragQuad: number;
  /** below this speed with the gear on the ground the ship counts as landed, m/s */
  landSpeed: number;
  gearPoints: Vector3[];
  hullPoints: Vector3[];
}

export const FALKE: ShipSpec = {
  name: 'Falke',
  hoverAccel: 22,
  hoverSpeed: 40,
  climbSpeed: 14,
  hoverGain: 1.5,
  maxTilt: 0.55,
  thrustVectoring: 0.35,
  mainAccel: 20,
  rcsAccel: 8,
  destroySpeed: 25,
  waterHitSpeed: 15,
  waterDestroySpeed: 40,
  waterDrag: 1.5,
  waterDragQuad: 0.04,
  // a box of about 15 × 12 × 2 m
  inertia: new Vector3(19, 30, 12.5),
  controlAccel: new Vector3(2.6, 1.8, 3.6),
  maxRate: new Vector3(1.1, 0.8, 1.7),
  attitudeKp: 14,
  attitudeKd: 7.5,
  gearAltitude: 30,
  groundOffset: 2.82,
  gearSpring: 25,
  gearDamping: 3,
  gearTravel: 0.7,
  gearFriction: 0.9,
  hullBounce: 0.15,
  hullFriction: 0.5,
  safeGearSpeed: 5,
  safeHullSpeed: 3,
  landSpeed: 2.5,
  gearPoints: [new Vector3(0, -2.82, 4.6), new Vector3(-2.2, -2.82, -2.8), new Vector3(2.2, -2.82, -2.8)],
  hullPoints: [
    new Vector3(0, -0.1, 7.4), // nose
    new Vector3(0, 0, -6.6), // tail
    new Vector3(0, -0.6, 4.4), // belly front
    new Vector3(0, -0.8, -1.5), // belly rear
    new Vector3(0, 1.3, 3.3), // canopy
    new Vector3(1.9, 2.6, -6.4), // fin tips
    new Vector3(-1.9, 2.6, -6.4),
    new Vector3(6.2, -0.15, -3.8), // wing tips
    new Vector3(-6.2, -0.15, -3.8),
    new Vector3(3.4, -0.7, -1.9), // engine pods
    new Vector3(-3.4, -0.7, -1.9),
  ],
};
