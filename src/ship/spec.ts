// Flight values and contact points of a ship. Later ships only need a new spec and a model.
// Ship frame: +Z forward, +Y up, +X left (so right is -X). Engine and air forces are given per unit mass
// (m/s²) for a full tank; as the fuel burns the ship gets lighter and the same force pushes harder.
import { Vector3 } from 'three';
import type { Box } from '../physics/rigid';
import type { AeroSpec } from './aero';
import { FALKE_AIRFRAME, scaled } from './airframe';

/** what a vehicle is: the Falke flies and hovers; the car only rolls; the balloon rises on warm air and drifts
 *  with the wind; the early plane rolls and flies on its wings, no hover (plan 5, the slow time) */
export type VehicleKind = 'falke' | 'hyperfalke' | 'auto' | 'ballon' | 'flieger';

/** the Falke and its bigger sister fly and hover the same way; the others are the slow vehicles */
export const isFalkeClass = (kind?: VehicleKind): boolean => !kind || kind === 'falke' || kind === 'hyperfalke';

export interface ShipSpec {
  /** the kind of vehicle; missing: the Falke */
  kind?: VehicleKind;
  /** car: the engine pushes less and less towards this speed over the ground, m/s */
  topSpeed?: number;
  /** balloon: climb or sink rate at full input, m/s, and the most the warm air lifts beyond (or below) the
   *  weight, m/s² */
  balloon?: { climb: number; lift: number; response: number };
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
  /** what the airframe takes (3.4): the force of the air in g and the dynamic pressure in Pa; missing: no limit */
  maxG?: number;
  maxQ?: number;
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
  // 3 000 m/s with the rocket: 507 s · g0 · ln(18 283 / 10 000). A big tank since the honest air (26.12.2026): wings in
  // their true size drag more, so the way to orbit costs more. Engines and wings are the same as before, the ship is
  // heavier: accelerations and aero.k are per unit of the full mass (before: 4 660 kg, 22 / 20 / 8 m/s², k 0.0045).
  dryMass: 10000,
  fuelMass: 8283,
  isp: 507,
  ispAir: 5070,
  hoverAccel: 17.64,
  hoverSpeed: 40,
  climbSpeed: 14,
  hoverGain: 1.5,
  maxTilt: 0.55,
  thrustVectoring: 0.35,
  mainAccel: 16.04,
  rcsAccel: 6.41,
  rcsArm: 5,
  destroySpeed: 30,
  waterHitSpeed: 15,
  waterDestroySpeed: 40,
  waterDrag: 1.5,
  waterDragQuad: 0.04,
  // a box of about 15 × 12 × 2 m
  inertia: FALKE_AIRFRAME.inertia,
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
  // the air meets 15 surfaces and the fuselage, each on its own (airframe.ts); k is for the area of the wings
  aero: { k: 0.003608, frame: FALKE_AIRFRAME },
  // full thrust level at sea is about 400 kPa, straight down with full thrust about 900
  maxG: 8,
  maxQ: 750e3,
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

// ---------- the slow time: first test versions (11.12.2026, wish of the player: "for testing and a taste of what the
// game is to become"). Plain numbers, not yet measured against the world (plan 5). ----------

/** The car, the balloon and the early plane were tuned by feel when the air counted as 34/2.78 ≈ 12 times thinner than
 *  it is. Their aero.k keeps that feel in the honest air (26.12.2026); only the Falke and Hyper-Falke got wings at full size. */
const AIR_BEFORE = 2.78 / 34;
const noSwivel = { pivot: new Vector3(), hullPoints: [] as Vector3[], boxes: [] as Box[], spread: 0 };
/** fuel that never matters (first test versions); what drives them is open: at 1 % O₂ nothing burns in the open
 *  air, so a motor or a burner needs its own oxygen or another way (weltenbau Frage 62) */
const thrifty = { fuelMass: 40, isp: 1e6, ispAir: 1e6 };

/** a rough, robust car: four wheels, simple and sturdy, about 3.8 × 1.9 × 1.7 m */
export const AUTO: ShipSpec = {
  kind: 'auto',
  name: 'Rumpler',
  seats: 2,
  needsPilot: true,
  dryMass: 1100,
  ...thrifty,
  hoverAccel: 0, hoverSpeed: 0, climbSpeed: 0, hoverGain: 1, maxTilt: 0, thrustVectoring: 0,
  mainAccel: 3.2,
  topSpeed: 16,
  rcsAccel: 0,
  rcsArm: 1,
  inertia: new Vector3(1.4, 1.5, 0.6),
  // it cannot turn itself; the steered front wheels do that
  controlAccel: new Vector3(0.02, 0.02, 0.02),
  maxRate: new Vector3(1, 1, 1),
  attitudeKp: 0, attitudeKd: 0,
  gearAltitude: 1e9,
  groundOffset: 0.95,
  gearSpring: 30, gearDamping: 5, gearTravel: 0.35, gearFriction: 1.0,
  hullBounce: 0.2, hullFriction: 0.6,
  // robust: bumps and a roll down a slope are fine
  safeGearSpeed: 9, safeHullSpeed: 7,
  destroySpeed: 25,
  waterHitSpeed: 10, waterDestroySpeed: 30, waterDrag: 2, waterDragQuad: 0.05,
  landSpeed: 0.5,
  gearPoints: [new Vector3(0.85, -0.95, 1.3), new Vector3(-0.85, -0.95, 1.3), new Vector3(0.85, -0.95, -1.2), new Vector3(-0.85, -0.95, -1.2)],
  hullPoints: [
    new Vector3(0.95, -0.3, 1.9), new Vector3(-0.95, -0.3, 1.9), new Vector3(0.95, -0.3, -1.9), new Vector3(-0.95, -0.3, -1.9),
    new Vector3(0.9, 0.75, 0.6), new Vector3(-0.9, 0.75, 0.6), new Vector3(0.9, 0.75, -1.6), new Vector3(-0.9, 0.75, -1.6),
  ],
  boxes: [{ center: new Vector3(0, 0.15, 0), half: new Vector3(0.95, 0.6, 1.9) }],
  swivel: noSwivel,
  aero: { k: 0.0025 * AIR_BEFORE, liftSlope: 0, stall: 0.3, dragFront: 0.45, dragBelly: 1.0, dragSide: 0.9, induced: 0, weathervane: 0, damping: 0.3 },
  flapAccel: new Vector3(0, 0, 0),
  wheelRoll: 0.02,
  wheelBrake: 0.8,
  steerAngle: 0.55,
};

/** a hot-air balloon with a basket for two: the burner lifts it, the wind carries it */
export const BALLON: ShipSpec = {
  kind: 'ballon',
  name: 'Ballon',
  seats: 2,
  needsPilot: true,
  dryMass: 550,
  ...thrifty,
  hoverAccel: 0, hoverSpeed: 0, climbSpeed: 3, hoverGain: 0.5, maxTilt: 0, thrustVectoring: 0,
  balloon: { climb: 3, lift: 1.2, response: 0.5 },
  mainAccel: 0,
  rcsAccel: 0,
  rcsArm: 1,
  inertia: new Vector3(25, 20, 25),
  // the basket hangs below the envelope: it rights itself, and a little turning fan turns it slowly
  controlAccel: new Vector3(0.6, 0.15, 0.6),
  maxRate: new Vector3(0.3, 0.25, 0.3),
  attitudeKp: 1.2, attitudeKd: 1.6,
  gearAltitude: 1e9,
  groundOffset: 0.6,
  gearSpring: 30, gearDamping: 6, gearTravel: 0.3, gearFriction: 0.9,
  hullBounce: 0.1, hullFriction: 0.7,
  safeGearSpeed: 5, safeHullSpeed: 4,
  destroySpeed: 18,
  waterHitSpeed: 6, waterDestroySpeed: 20, waterDrag: 2, waterDragQuad: 0.05,
  landSpeed: 1.2,
  gearPoints: [new Vector3(0.65, -0.6, 0.65), new Vector3(-0.65, -0.6, 0.65), new Vector3(0.65, -0.6, -0.65), new Vector3(-0.65, -0.6, -0.65)],
  hullPoints: [
    new Vector3(0.7, 0.6, 0.7), new Vector3(-0.7, 0.6, 0.7), new Vector3(0.7, 0.6, -0.7), new Vector3(-0.7, 0.6, -0.7),
    new Vector3(0, 18.5, 0), new Vector3(7.5, 11, 0), new Vector3(-7.5, 11, 0), new Vector3(0, 11, 7.5), new Vector3(0, 11, -7.5),
  ],
  boxes: [
    { center: new Vector3(0, 0, 0), half: new Vector3(0.7, 0.6, 0.7) },
    { center: new Vector3(0, 11, 0), half: new Vector3(6.5, 7, 6.5) },
  ],
  swivel: noSwivel,
  // a big round envelope: the same drag from every side, no lift; it drifts with the wind within seconds
  aero: { k: 0.3 * AIR_BEFORE, liftSlope: 0, stall: 0.3, dragFront: 0.5, dragBelly: 0.5, dragSide: 0.5, induced: 0, weathervane: 0, damping: 0.05 },
  flapAccel: new Vector3(0, 0, 0),
  wheelRoll: 0.5,
  wheelBrake: 0.9,
  steerAngle: 0,
};

/** an early plane in the look of the first flying machines: two wings, a canard in front, two pusher
 *  propellers behind, slow and touchy, no hover; it needs the runway */
export const FLIEGER: ShipSpec = {
  kind: 'flieger',
  name: 'Libelle',
  seats: 1,
  needsPilot: true,
  dryMass: 380,
  ...thrifty,
  hoverAccel: 0, hoverSpeed: 0, climbSpeed: 0, hoverGain: 1, maxTilt: 0, thrustVectoring: 0,
  mainAccel: 3.6,
  rcsAccel: 0,
  rcsArm: 1,
  inertia: new Vector3(3, 6, 4),
  // without air nothing steers it; in the air the flaps (wing warping, canard, rudder) do
  controlAccel: new Vector3(0.1, 0.1, 0.1),
  maxRate: new Vector3(0.7, 0.5, 1.0),
  attitudeKp: 0, attitudeKd: 0,
  gearAltitude: 1e9,
  groundOffset: 1.25,
  gearSpring: 25, gearDamping: 4, gearTravel: 0.35, gearFriction: 0.8,
  hullBounce: 0.15, hullFriction: 0.5,
  safeGearSpeed: 4.5, safeHullSpeed: 3,
  destroySpeed: 16,
  waterHitSpeed: 6, waterDestroySpeed: 20, waterDrag: 2, waterDragQuad: 0.05,
  landSpeed: 1,
  gearPoints: [new Vector3(0, -1.25, 1.8), new Vector3(1.3, -1.25, -0.5), new Vector3(-1.3, -1.25, -0.5)],
  hullPoints: [
    new Vector3(0, -0.2, 3.6), new Vector3(0, 0.3, -3.2),
    new Vector3(6, 0.9, -0.3), new Vector3(-6, 0.9, -0.3), new Vector3(6, -0.6, -0.3), new Vector3(-6, -0.6, -0.3),
    new Vector3(0, 1.0, 0), new Vector3(0, -0.8, 0),
  ],
  boxes: [
    { center: new Vector3(0, 0.15, -0.2), half: new Vector3(6, 0.85, 0.9) },
    { center: new Vector3(0, 0, 2.3), half: new Vector3(1.5, 0.3, 1.2) },
    { center: new Vector3(0, 0.3, -2.8), half: new Vector3(0.6, 0.8, 0.5) },
  ],
  swivel: noSwivel,
  // lift 9.8 m/s² at about 25 m/s and 6° in the dense air of Grünhafen; stall at 16° (about 14 m/s)
  aero: { k: 0.045 * AIR_BEFORE, liftSlope: 5, stall: 0.28, incidence: 0.1, dragFront: 0.06, dragBelly: 1.2, dragSide: 0.6, induced: 0.05, weathervane: 0.6, damping: 0.45 },
  flapAccel: new Vector3(0.08, 0.05, 0.12),
  wheelRoll: 0.03,
  wheelBrake: 0.5,
  steerAngle: 0.4,
};

/**
 * The Hyper-Falke (19.12.2026, the player's wish: the Falke has too little Δv for Newton): 7 km/s with the rocket,
 * 1.25 times as long and wide, white and gold with pearl blue. The rocket is a better engine (isp 900 s, 7 012 m/s =
 * 900 s · g0 · ln(39 790 / 18 000)); the wings are the same shape on a heavier ship, so it lands and flies faster.
 * Geometry is the Falke's times S, per unit mass the inertia grows with S² and the attitude control is a little slower.
 */
const S = 1.25;
const sv = (v: Vector3) => v.clone().multiplyScalar(S);
const sbox = (b: Box): Box => ({ center: sv(b.center), half: sv(b.half) });
const HYPER_DRY = 18000, HYPER_FUEL = 21790;
export const HYPERFALKE: ShipSpec = {
  ...FALKE,
  kind: 'hyperfalke',
  name: 'Hyper-Falke',
  seats: 4,
  dryMass: HYPER_DRY,
  fuelMass: HYPER_FUEL,
  isp: 900,
  ispAir: 9000,
  hoverAccel: 24,
  mainAccel: 22,
  rcsAccel: 8,
  rcsArm: FALKE.rcsArm * S,
  inertia: FALKE.inertia.clone().multiplyScalar(S * S),
  controlAccel: FALKE.controlAccel.clone().multiplyScalar(0.85),
  maxRate: FALKE.maxRate.clone().multiplyScalar(0.9),
  gearAltitude: FALKE.gearAltitude * S,
  groundOffset: FALKE.groundOffset * S,
  gearPoints: FALKE.gearPoints.map(sv),
  hullPoints: FALKE.hullPoints.map(sv),
  boxes: FALKE.boxes.map(sbox),
  collision: undefined,
  swivel: { pivot: sv(FALKE.swivel.pivot), hullPoints: FALKE.swivel.hullPoints.map(sv), boxes: FALKE.swivel.boxes.map(sbox), spread: FALKE.swivel.spread },
  // wing area S², mass 2.2 times: k = 0.003608 · S² · 18 283 / 39 790; the rest of the drag cube as the Falke's
  aero: { ...FALKE.aero, k: (FALKE.aero.k * S * S * (FALKE.dryMass + FALKE.fuelMass)) / (HYPER_DRY + HYPER_FUEL), frame: scaled(FALKE_AIRFRAME, S) },
  flapAccel: FALKE.flapAccel.clone().multiplyScalar(0.85),
  destroySpeed: 36,
  safeGearSpeed: 12,
  safeHullSpeed: 9,
  maxQ: 1200e3,
};

export const VEHICLES: Record<VehicleKind, ShipSpec> = { falke: FALKE, hyperfalke: HYPERFALKE, auto: AUTO, ballon: BALLON, flieger: FLIEGER };
/** the spec of a kind (missing: the Falke) */
export const specOf = (kind?: VehicleKind): ShipSpec => VEHICLES[kind ?? 'falke'];
