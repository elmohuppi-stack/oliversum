// A star system as plain data (JSON): what the standard system is written in, what the generator makes
// and what a save carries. Lengths are "Groß" metres; `scale` shrinks or grows the whole system
// (radii, heights, orbits, atmospheres), surface gravity stays.
import type { Atmosphere } from '../world/types';

export type ArchetypeId = 'erde' | 'vulkan' | 'wueste' | 'eis' | 'hochland' | 'krater' | 'komet' | 'brocken' | 'ozean';

export interface BodyData {
  /** unique in the system; saves refer to bodies by it */
  id: string;
  name: string;
  /** shown in the map and the HUD; the archetype's name when missing */
  kind?: string;
  type: ArchetypeId;
  /** noise and placement seed of the surface */
  seed: number;
  /** m (Groß) */
  radius: number;
  /** surface gravity, m/s² */
  g: number;
  /**
   * Kepler orbit: semi-major axis (m, Groß) and mean longitude at time 0 (rad); optional eccentricity,
   * inclination, direction of the ascending node and argument of periapsis (rad), see kepler.ts.
   * Without them it is a circle in the reference plane.
   */
  orbit: { a: number; phase: number; e?: number; i?: number; node?: number; peri?: number };
  /** the planet it circles (its id) for a moon; null or missing for a planet, which circles the star */
  parent?: string | null;
  atmosphere: Atmosphere | null;
  /** height of the sea over the base radius (m, Groß), null without sea */
  seaLevel: number | null;
  /** methane: dark lakes like on Titan; behaves like water */
  liquid?: 'water' | 'lava' | 'methane';
  /** the home planet with the base, the runway and repairs; exactly one body has it */
  base: boolean;
  /**
   * how far the whole spaceport (runway and buildings) is turned about the landing spot, in steps of 7.5°
   * against the flattest heading: rad, negative clockwise seen from above; missing: a quarter turn (−π/4)
   */
  spaceportTurn?: number;
  /** the lowest the landing site may lie above the sea, Groß metres; missing: 20 (the old worlds). Newton: near the shore */
  padMin?: number;
  /** the height the landing site is looked for, Groß metres, with a stronger pull; missing: 60 with the old weak pull */
  padTarget?: number;
  /**
   * erde only: the land does not grow with the planet (Newton, 22.12.2026). `unit`: heights, forest line, snow line and the
   * level ground around the base are this many times what the scale would make them; `detail`: mountains, crags and
   * hills are this many times finer against the globe; `sea`: how much deeper the sea floor lies than the land is high.
   * Missing: everything grows with the scale, as in the old worlds.
   */
  relief?: { unit: number; detail: number; sea: number };
  /** a landing station with a tank (pad and fuel, no runway, no repairs) */
  station?: boolean;
  /** shape of the surface; missing values take the archetype's defaults */
  params: Record<string, number>;
  /**
   * Not on the map, not a target, not in the prediction until one has been inside its sphere of influence
   * (the middle asteroids of the belt). Inside, it pulls like any body.
   */
  hidden?: boolean;
  /**
   * How it turns: the length of its solar day (sun to sun) in seconds at Groß (at another size × √scale,
   * like every time), negative for turning backwards; 'locked': always the same face to its planet (a
   * moon). Missing: it does not turn.
   */
  day?: number | 'locked';
  /** instead of the day: one turn against the stars (s, Groß), negative for backwards; wins over day */
  turn?: number;
  /** axial tilt against the pole of its orbit (rad), leaning towards tiltDir (rad, in the orbit plane from
   *  the periapsis direction along the motion) */
  tilt?: number;
  tiltDir?: number;
  /** rings of rocks and ice around its equator (m, Groß, from the centre): from inner to outer, empty in the
   *  gaps; thick: how far the rocks swing out of the plane */
  rings?: { inner: number; outer: number; gaps: [number, number][]; thick: number };
}

export interface StarData {
  name: string;
  /** m (Groß) */
  radius: number;
  /** surface gravity, m/s² */
  g: number;
}

export interface SystemData {
  format: 1;
  name: string;
  /** seed the generator made it from; 0 for hand-made systems */
  seed: number;
  /** size factor against Groß */
  scale: number;
  star: StarData;
  bodies: BodyData[];
}

/** a deep copy, so edits never touch a shared system */
export const cloneSystem = (s: SystemData): SystemData => JSON.parse(JSON.stringify(s));
