// The "Standard" system: the sun, four planets and the moon Kiesel, written as data (see data.ts) and built like any
// other system. The five planet sizes are the same system at five scales.
import type { PlanetDef } from '../world/types';
import type { Dir } from '../world/noise';
import { cloneSystem, type SystemData } from './data';
import { buildBody, buildSystem, toStar, type StarSystem } from './system';

export { buildSystem, positionAt, setTime, velocityAt, type Body, type Orbit, type StarSystem } from './system';

export type PlanetSize = 'kleiner' | 'klein' | 'mittel' | 'gross' | 'groesser';

/** scale factor against "Groß"; the two outer sizes are for experiments (the names are ironic on purpose) */
export const SIZE_SCALE: Record<PlanetSize, number> = { kleiner: 0.025, klein: 0.1, mittel: 0.35, gross: 1, groesser: 10 };
export const SIZE_NAME: Record<PlanetSize, string> = {
  kleiner: 'Ein kleines bisschen kleiner', klein: 'Klein', mittel: 'Mittel', gross: 'Groß', groesser: 'Ein kleines bisschen größer',
};

/** orbital phase of Grünhafen; fixes where the sun stands */
const HOME_PHASE = 0.55;
/** unit direction from Grünhafen towards the sun */
export const SUN_DIR: Dir = toStar(HOME_PHASE);

export const STANDARD: SystemData = {
  format: 1,
  name: 'Standard-System',
  seed: 0,
  scale: 1,
  star: { name: 'Sonne', radius: 5000, g: 22.56 },
  bodies: [
    {
      id: 'home', name: 'Grünhafen', kind: 'Heimatplanet', type: 'erde', seed: 10, radius: 2600, g: 9,
      orbit: { a: 42000, phase: HOME_PHASE }, seaLevel: 0, base: true, params: {},
      atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.13, scaleHeight: 450, top: 2600, drag: 0.06, zenith: 0x1d3f7a, horizon: 0x9cc6f0, fog: 0xa9c8e8 },
    },
    {
      id: 'glut', name: 'Glutstein', kind: 'Vulkanplanet', type: 'vulkan', seed: 20, radius: 1100, g: 7,
      orbit: { a: 20000, phase: HOME_PHASE + 0.35 }, seaLevel: 0, liquid: 'lava', base: false, params: {},
      atmosphere: { color: 0xd9894a, sunset: 0xff5a2a, scale: 1.12, scaleHeight: 300, top: 1400, drag: 0.08, zenith: 0x2a1a14, horizon: 0x7a5040, fog: 0x5a4034 },
    },
    {
      id: 'duene', name: 'Dünenkamm', kind: 'Wüstenplanet', type: 'wueste', seed: 30, radius: 2000, g: 6,
      orbit: { a: 62000, phase: HOME_PHASE + 0.65 }, seaLevel: null, base: false, params: {},
      atmosphere: { color: 0xe8b07a, sunset: 0xff8a5a, scale: 1.08, scaleHeight: 350, top: 1600, drag: 0.03, zenith: 0x6a4a3a, horizon: 0xe0b890, fog: 0xd8b090 },
    },
    {
      id: 'frost', name: 'Frostkern', kind: 'Eisplanet', type: 'eis', seed: 40, radius: 1700, g: 4,
      orbit: { a: 82000, phase: HOME_PHASE - 0.25 }, seaLevel: null, base: false, params: {},
      atmosphere: null,
    },
    {
      // a small moon for the astronaut: a jump goes 25 m high, the jetpack reaches orbit (about 15 m/s)
      id: 'kiesel', name: 'Kiesel', kind: 'Mond', type: 'krater', seed: 50, radius: 550, g: 0.4,
      orbit: { a: 15000, phase: 1.2 }, parent: 'home', seaLevel: null, base: false, params: {},
      atmosphere: null,
    },
    {
      // the comet: from near Glutstein (23 km) out past Frostkern (113 km), tilted 20°, once in 78 min.
      // The periapsis lies on the node, which keeps it at least 14 km off Grünhafen's orbit and 3 km off
      // Glutstein's. It starts 53 km out, 7 minutes before the periapsis, falling in: the tail is just waking up.
      id: 'wanderer', name: 'Wanderer', kind: 'Komet', type: 'komet', seed: 60, radius: 300, g: 0.1,
      orbit: { a: 68000, e: 0.66, i: 0.35, node: HOME_PHASE + 1.0, peri: 0, phase: HOME_PHASE + 1.0 - 0.6 },
      seaLevel: null, base: false, params: {}, atmosphere: null,
    },
  ],
};

/** the standard system's data at a size */
export function standardData(size: PlanetSize = 'gross'): SystemData {
  const d = cloneSystem(STANDARD);
  d.scale = SIZE_SCALE[size];
  return d;
}

/** the whole system at a size; the home planet is bodies[0] */
export function standardSystem(size: PlanetSize = 'gross'): StarSystem {
  return buildSystem(standardData(size));
}

/** the home planet alone, pulling everywhere (for tests) */
export function gruenhafen(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies[0], SIZE_SCALE[size], SUN_DIR);
}

/** every planet alone, without moons and comets (for tests) */
export function allPlanets(size: PlanetSize = 'gross'): PlanetDef[] {
  return STANDARD.bodies.filter((b) => !b.parent && b.type !== 'komet').map((b) => buildBody(b, SIZE_SCALE[size]));
}

/** the comet Wanderer alone, pulling everywhere (for tests) */
export function wanderer(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies.find((b) => b.id === 'wanderer')!, SIZE_SCALE[size]);
}

/** the moon Kiesel alone, pulling everywhere (for tests) */
export function kiesel(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies.find((b) => b.id === 'kiesel')!, SIZE_SCALE[size], SUN_DIR);
}
