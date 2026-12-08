// Flight values and contact points of a ship. Later ships only need a new spec and a model.
// Ship frame: +Z forward, +Y up, +X left (so right is -X). Engine and air forces are given per unit mass
// (m/s²) for a full tank; as the fuel burns the ship gets lighter and the same force pushes harder.
import { Vector3 } from 'three';
import type { Box } from '../physics/rigid';
import type { AeroSpec } from './aero';

export interface ShipSpec {
  /** seats for astronauts; 0: a probe */
  seats: number;
  /** only flies with an astronaut aboard (a probe flies without) */
  needsPilot: boolean;
  name: string;
  /** mass without fuel and the fuel of a full tank, kg */
  dryMass: number;
  fuelMass: number;
  /** specific impulse of the rocket and of the engines breathing air (about ten times thriftier), s */
  isp: number;
  ispAir: number;
  /** most thrust of the swivelling engines pointing down, m/s² with a full tank */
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
  /** lever arm of the manoeuvring thrusters that turn the ship, m: turning costs fuel through it */
  rcsArm: number;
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
  /** solid parts others bump into (other ships), body frame; the hull points hit them */
  boxes: Box[];
  /**
   * the shape as triangles, from the model (the astronaut touches these): the fixed part and the part that
   * turns with the engines (given with the engines forward), 9 numbers per triangle, body frame. Filled in
   * once at the start (collisionOf in falke-model.ts); without it the boxes count.
   */
  collision?: { fixed: Float32Array; swivel: Float32Array };
  /** what turns with the engines, given with the engines pointing forward (nacelle 0): the pivot (only y
   *  and z count, the axis runs along x), hull points and boxes of the engines and outer wings, and how
   *  much inertia (m², per unit mass) moves from the yaw to the roll axis when they stand upright */
  swivel: { pivot: Vector3; hullPoints: Vector3[]; boxes: Box[]; spread: number };
  /** wings, drag cube, turning into the wind */
  aero: AeroSpec;
  /** flaps: angular acceleration per axis (pitch, yaw, roll) per unit of dynamic pressure · aero.k, so per
   *  m/s² of it; at most up to controlAccel. Free, but only in air and with speed. */
  flapAccel: Vector3;
  /** wheels: rolling friction, friction with the brakes on, most nose wheel angle (rad) */
  wheelRoll: number;
  wheelBrake: number;
  steerAngle: number;
}

export const FALKE: ShipSpec = {
  name: 'Falke',
  // two seats: room to fetch an astronaut left somewhere
  seats: 2,
  needsPilot: true,
  // 1 900 m/s with the rocket: 507 s · g0 · ln(14 660 / 10 000). Raised from 1 200 m/s (isp 320) on 8.12.2026 for
  // the size „Kopernikus“, by a better engine rather than more fuel: mass and handling stay as they were.
  dryMass: 10000,
  fuelMass: 4660,
  isp: 507,
  ispAir: 5070,
  hoverAccel: 22,
  hoverSpeed: 40,
  climbSpeed: 14,
  hoverGain: 1.5,
  maxTilt: 0.55,
  thrustVectoring: 0.35,
  mainAccel: 20,
  rcsAccel: 8,
  rcsArm: 5,
  destroySpeed: 30,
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
  // a light touch does no harm; a hard one does
  safeGearSpeed: 11,
  safeHullSpeed: 9,
  landSpeed: 2.5,
  gearPoints: [new Vector3(0, -2.82, 4.6), new Vector3(-2.2, -2.82, -2.8), new Vector3(2.2, -2.82, -2.8)],
  // lift 9 m/s² (level flight) at about 100 m/s and 5°, stall at 16° (about 56 m/s);
  // nose first it falls at over 350 m/s, belly first at about 60 m/s
  // a few hundred metres over Grünhafen (half the air of the sea) from about 80 m/s as strong as the
  // thrusters, at 50 m/s about 40 %, at 30 m/s 15 %; higher up the air thins and they need more speed
  flapAccel: new Vector3(0.36, 0.25, 0.5),
  // the outer wings carry about a third of the lift and an eighth of the belly's drag area
  aero: { k: 0.0045, liftSlope: 4.5, stall: 0.28, dragFront: 0.03, dragBelly: 1.1, dragSide: 0.5, induced: 0.06, weathervane: 0.35, damping: 0.15, outerLift: 0.35, outerBelly: 0.13 },
  wheelRoll: 0.03,
  wheelBrake: 0.7,
  steerAngle: 0.45,
  hullPoints: [
    new Vector3(0, -0.1, 7.4), // nose
    new Vector3(0, 0, -6.6), // tail
    new Vector3(0, -0.6, 4.4), // belly front
    new Vector3(0, -0.8, -1.5), // belly rear
    new Vector3(0, 1.3, 3.3), // canopy
    new Vector3(1.9, 2.6, -6.4), // fin tips
    new Vector3(-1.9, 2.6, -6.4),
    new Vector3(2.6, -0.2, -4.9), // ends of the inner wings
    new Vector3(-2.6, -0.2, -4.9),
  ],
  boxes: [
    { center: new Vector3(0, 0.25, 0.4), half: new Vector3(1.5, 1.05, 7) }, // fuselage, the back at 1.3 m
    { center: new Vector3(0, -0.3, -3), half: new Vector3(2.6, 0.35, 2) }, // inner wings
    { center: new Vector3(0, 1.9, -6.1), half: new Vector3(1.9, 0.75, 0.55) }, // fins
  ],
  swivel: {
    pivot: new Vector3(0, 0.1, -2.7),
    hullPoints: [
      new Vector3(6.2, -0.15, -3.8), // outer wing tips
      new Vector3(-6.2, -0.15, -3.8),
      new Vector3(4.2, -0.15, -4.4), // outer wing roots, trailing edge
      new Vector3(-4.2, -0.15, -4.4),
      new Vector3(3.4, 0.1, -0.8), // engine intakes and nozzles
      new Vector3(-3.4, 0.1, -0.8),
      new Vector3(3.4, 0.1, -5.0),
      new Vector3(-3.4, 0.1, -5.0),
    ],
    boxes: [
      { center: new Vector3(3.4, 0.1, -2.7), half: new Vector3(0.72, 0.72, 1.9) }, // engines
      { center: new Vector3(-3.4, 0.1, -2.7), half: new Vector3(0.72, 0.72, 1.9) },
      { center: new Vector3(5.2, -0.15, -2.05), half: new Vector3(1.05, 0.15, 0.65) }, // outer wings, front and back half
      { center: new Vector3(-5.2, -0.15, -2.05), half: new Vector3(1.05, 0.15, 0.65) },
      { center: new Vector3(5.2, -0.15, -3.45), half: new Vector3(1.05, 0.15, 0.75) },
      { center: new Vector3(-5.2, -0.15, -3.45), half: new Vector3(1.05, 0.15, 0.75) },
    ],
    // engines (about a fifth of the mass, 3.8 m long) and outer wings: spread of their length, m²
    spread: 0.3,
  },
};
