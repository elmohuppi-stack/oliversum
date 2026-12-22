import type { Dir } from './noise';

export type RGB = [number, number, number];

/** a straight runway on the surface, flat at the pad height */
/** the parking lot and the balloon field: unit directions of their middles, and their along heading */
export interface Fields {
  parking: Dir;
  balloon: Dir;
  along: Dir;
}

export interface Runway {
  /** unit direction of its middle, and unit tangents there along it and across it */
  center: Dir;
  along: Dir;
  side: Dir;
  /** metres */
  length: number;
  width: number;
  /** thickness of the concrete over the flattened ground */
  top: number;
  /**
   * how far the whole spaceport (runway and buildings) was turned about the landing spot against the
   * flattest heading, rad, negative clockwise seen from above (8.12.2026: 45°, or the nearest dry heading)
   */
  turn: number;
}

export interface Atmosphere {
  /** rim colour seen from space and at sunset */
  color: number;
  sunset: number;
  /** radius of the visible shell, as a multiple of the planet radius */
  scale: number;
  /** air density falls off with exp(-altitude / scaleHeight) */
  scaleHeight: number;
  /** above this altitude (over sea level) there is no air at all */
  top: number;
  /** height of the cloud deck over sea level, m (plan 13.12: where the radon condenses, 2.3-3.1 km on Grünhafen); missing: no deck */
  deck?: number;
  /** height of the low water clouds over sea level, m (plan 13.12: base ~50-160 m on Grünhafen); missing: none */
  deckLow?: number;
  /** air pressure at sea level, Pa (plan 13.12; Grünhafen 1 bar since 10.12.2026); missing: 1 bar. With the gas and
   *  the ground temperature it gives the real density the ship feels (physics/sound.ts `airFactorSea`) */
  p0?: number;
  /** linear drag at sea level, 1/s: only for shells without gas pressure (Dämmer's dust); 0.06 is the Falke's design air */
  drag: number;
  /** mean molecule mass of the air, u; missing: pure ASR, 222 (plan 13.13) */
  molecule?: number;
  /** c_p/R of the air; missing: 2.5 (monatomic ASR). Grünhafen with 20 % O₂: 2.71 */
  cpR?: number;
  /** share of the condensing main gas in the air, 0..1 (it condenses into the deck); missing: 1. The field is called radon from the old air */
  radon?: number;
  /** the air density the ships' wings are tuned for, kg/m³ (factor 1 of `airFactorSea`); missing: 2.78, the old design air.
   *  Newton: 34, so that the Falke flies level at ~80 m/s at the sea (19.12.2026) */
  design?: number;
  /**
   * real gas (xenon, 20.12.2026): second virial coefficient B(T) = b·(t0/T)^n in m³/mol (negative), Z = 1 + B·p/(R·T), and the
   * deviation of the speed of sound 1 − c/c_ideal = d·(t0/T)^m per bar. With it the air's pressure and density follow the
   * hydrostatic profile (temperature and Z with height) instead of exp(−h/H). Missing: ideal gas, as in the old worlds.
   */
  real?: { b: number; t0: number; n: number; d: number; m: number };
  /** which main gas condenses on the deck: radon (missing) or xenon (Newton, 19.12.2026) */
  gas?: 'radon' | 'xenon';
  /** relative humidity of the air at sea level, 0..1 (water clouds, moist adiabat); missing: 0, dry */
  humidity?: number;
  /** wind at the ground, m/s (8.12.2026, plan 13.11); missing or 0: the air stands still */
  wind?: number;
  /** height of the jet stream's core, m; missing: 45 % of `top` (the thin Grünhafen air of the old worlds) */
  jetHeight?: number;
  /** temperature at the ground, K (8.12.2026, plan 13.12); missing: 288 K */
  ground?: number;
  /** temperature of the tropopause, K: the air cools with height down to this and stays there (Newton: 220 K); missing: 80 K */
  lid?: number;
  /** sky seen from the ground: zenith, horizon, haze */
  zenith: number;
  horizon: number;
  fog: number;
}

/** how a body turns (see physics/spin.ts); its surface data is in the body frame */
export interface Spin {
  /** unit axis in the fixed frame (right-handed with a positive rate) */
  axis: import('three').Vector3;
  /** rad/s, sidereal */
  rate: number;
  /** axis · rate */
  w: import('three').Vector3;
  /** the surface laid onto the axis: body frame → fixed frame at time 0 (its pole −y onto the axis) */
  tilt: import('three').Quaternion;
  /** body frame → fixed frame now, and back */
  q: import('three').Quaternion;
  qi: import('three').Quaternion;
}

/** A planet as data. Mesh and collision are both built from `height`. */
export interface PlanetDef {
  id: string;
  name: string;
  kind: string;
  /** what kind of surface it has; the star has none */
  archetype?: import('../systems/data').ArchetypeId;
  radius: number;
  /** surface gravity, m/s² */
  g: number;
  /** gravitational parameter, m³/s² */
  gm: number;
  /** height of the sea surface over the base radius, null without sea */
  seaLevel: number | null;
  /** what the sea is made of: water brakes, lava brakes harder and burns */
  liquid: 'water' | 'lava' | 'methane';
  /** sphere of influence: only inside it does the planet pull; Infinity when alone */
  soi: number;
  atmosphere: Atmosphere | null;
  /** landing pad: unit direction, terrain height there, collision radius and top of the pad slab.
   *  Planets without a base have a flat landing spot with padRadius 0. */
  pad: Dir;
  padHeight: number;
  padRadius: number;
  padTop: number;
  /** a tank on the pad (the base, or a landing station): landed on it, the ship fills up */
  refuel: boolean;
  /** only a landing station (pad and tanks), not the whole base */
  station: boolean;
  /** runway next to the base, or null */
  runway: Runway | null;
  /** the parking lot and the balloon field beside the base (11.12.2026), with the heading of their rows */
  fields?: Fields | null;
  /** terrain height over the base radius in the unit direction d */
  height(d: Dir): number;
  /** surface colour, linear 0..1 sRGB components */
  color(d: Dir, h: number, slope: number): RGB;
  /** how much bigger than at Groß the things ON the ground are laid out (forest, rocks around the base); missing: the system's scale */
  land?: number;
  /** forest density, about -1..1 */
  forest(d: Dir): number;
  /** a star: solid and hot, no ground contact, the ship never lands */
  star?: boolean;
  /** hidden until visited (see BodyData.hidden) */
  hidden?: boolean;
  /** how it turns; null or missing: it does not */
  spin?: Spin | null;
}
