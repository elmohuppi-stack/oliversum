// The Falke as the air sees it (Roadmap 3.1): a list of surfaces, each with its own place, direction, area and
// polar. aero.ts lets each meet the air on its own - its own speed (the ship's plus what turning adds), its own
// angle of attack. From that follow, without any further number: the pull back into the wind, the damping of a
// spin, roll from a side wind, and that one wing can stall before the other. Data only; pure.
// Ship frame: +Z forward, +Y up, +X left, metres from the model's origin.
import { Vector3 } from 'three';

/** how a surface meets the air; coefficients per unit of its area */
export interface Polar {
  /** lift per radian below the stall, and the stall angle, rad */
  liftSlope: number;
  stall: number;
  /** drag edge on, induced drag (times lift coefficient²), pressure drag while attached (times sin² α) */
  cd0: number;
  induced: number;
  form: number;
  /** beyond the stall a flat plate: lift sin 2α times this, drag sin² α times that */
  plateLift: number;
  plateDrag: number;
}

export interface Surface {
  name: string;
  /** where the air's force acts */
  pos: Vector3;
  /** unit normal of the surface (the side it lifts towards) */
  normal: Vector3;
  /** share of the reference area: the wings add up to 1 (AeroSpec.k is for that area) */
  area: number;
  polar: Polar;
  /** set against the body, rad: it meets the air that much steeper (none on the Falke: it flies straight by itself) */
  incidence?: number;
  /** turns with the engines (the outer wings) */
  swivels?: boolean;
  /** a main wing or canard: counts for the stall warning and the lift shown */
  wing?: boolean;
  /** its flap (3.3): how much steeper it meets the air per full stick, rad (x pitch, + nose up; y yaw, + right; z roll, + right) */
  control?: Vector3;
  /** where the force a put flap adds acts, when the flap sits well away from `pos` (an elevon on the trailing edge) */
  flapAt?: Vector3;
}

/** a piece of fuselage: only drag, as strong as each axis faces the air */
export interface Body {
  pos: Vector3;
  /** drag area with the air on the nose, the belly, the side (share of the reference area) */
  front: number;
  belly: number;
  side: number;
}

export interface Airframe {
  surfaces: Surface[];
  bodies: Body[];
  /** centre of mass */
  com: Vector3;
  /** squared radius of gyration (pitch, yaw, roll), m²: ShipSpec.inertia */
  inertia: Vector3;
  /** what the engines turn the outer wings about */
  pivot: Vector3;
  /** after the stall: an extra nose-down moment per dynamic pressure and share of stalled wing, rad/s² · s²/m² */
  stallNose: number;
}

const WING: Polar = { liftSlope: 4.5, stall: 0.28, cd0: 0.012, induced: 0.06, form: 1.0, plateLift: 0.9, plateDrag: 2.0 };
/**
 * The flaps (3.3): canards and the inner wing's elevons pitch, the outer wings' ailerons roll, the rudders in the
 * fins yaw. One entry per side, left first. at: the flap's place on the left, if not the surface's own.
 */
const flap = (s: Surface[], pitch: number, yaw: number, roll: number, at?: Vector3): Surface[] =>
  s.map((f, i) => {
    const side = i % 2 ? -1 : 1;
    return { ...f, control: new Vector3(pitch, side * yaw, side * roll), ...(at ? { flapAt: new Vector3(side * at.x, at.y, at.z) } : {}) };
  });

/** the elevons at the inner wing's trailing edge, behind the main wheels (z −2.8): pushed down there the tail drops */
const ELEVON = new Vector3(1.85, -0.2, -4.6);

const FIN: Polar = { liftSlope: 3.5, stall: 0.35, cd0: 0.012, induced: 0.08, form: 0.3, plateLift: 0.9, plateDrag: 1.2 };

/** a pair of surfaces, mirrored: left (+X) and right. dihedral: the tips up, rad */
function pair(name: string, x: number, y: number, z: number, area: number, dihedral: number, rest: Partial<Surface> = {}): Surface[] {
  return [1, -1].map((s) => ({
    name: `${name} ${s > 0 ? 'links' : 'rechts'}`,
    pos: new Vector3(s * x, y, z),
    normal: new Vector3(-s * Math.sin(dihedral), Math.cos(dihedral), 0),
    area, polar: WING, wing: true, ...rest,
  }));
}

/** the two fins, leaning outwards by cant */
function fins(x: number, y: number, z: number, area: number, cant: number): Surface[] {
  return [1, -1].map((s) => ({
    name: `Leitwerk ${s > 0 ? 'links' : 'rechts'}`,
    pos: new Vector3(s * x, y, z),
    normal: new Vector3(s * Math.cos(cant), -Math.sin(cant), 0),
    area, polar: FIN,
  }));
}

/** 15 surfaces: canards, inner delta wing (two pieces a side), outer wings on the engines (two a side), fins, fuselage */
export const FALKE_AIRFRAME: Airframe = {
  surfaces: [
    ...flap(pair('Entenflügel', 1.65, 0.15, 3.5, 0.06, 0), 0.1, 0, 0),
    ...flap(pair('Innenflügel innen', 1.4, -0.15, -2.0, 0.1375, 0.04), -0.12, 0, 0.06, ELEVON),
    ...flap(pair('Innenflügel außen', 2.2, -0.12, -2.3, 0.1375, 0.04), -0.12, 0, 0.06, ELEVON),
    ...pair('Außenflügel innen', 4.6, -0.15, -2.6, 0.085, 0, { swivels: true }),
    ...flap(pair('Außenflügel außen', 5.6, -0.15, -3.1, 0.08, 0, { swivels: true }), 0, 0, 0.22),
    ...flap(fins(1.5, 2.0, -6.0, 0.27, 0.38), 0, 0.15, 0),
  ],
  bodies: [
    { pos: new Vector3(0, 0, 4.5), front: 0.004, belly: 0.05, side: 0.03 },
    { pos: new Vector3(0, 0, 0), front: 0.005, belly: 0.1, side: 0.05 },
    { pos: new Vector3(0, 0, -5), front: 0.004, belly: 0.05, side: 0.04 },
  ],
  com: new Vector3(0, 0, -0.55),
  inertia: new Vector3(19, 30, 12.5),
  pivot: new Vector3(0, 0.1, -2.7),
  stallNose: 0.2,
};

/** the same shape s times as long and wide: places scale, the inertia with s² */
export function scaled(a: Airframe, s: number): Airframe {
  const v = (p: Vector3) => p.clone().multiplyScalar(s);
  return {
    ...a,
    surfaces: a.surfaces.map((f) => ({ ...f, pos: v(f.pos), ...(f.flapAt ? { flapAt: v(f.flapAt) } : {}) })),
    bodies: a.bodies.map((b) => ({ ...b, pos: v(b.pos) })),
    com: v(a.com),
    pivot: v(a.pivot),
    inertia: a.inertia.clone().multiplyScalar(s * s),
  };
}
