// The "Standard" system: the sun, four planets and the moon Kiesel, written as data (see data.ts) and built like any
// other system. The six planet sizes are the same system at six scales.
import type { PlanetDef } from '../world/types';
import { gameAir, MOONS, moon, SET, thermalWind } from '../world/sheet2';
import { weatherHeights } from '../physics/sound';
import { rng, type Dir } from '../world/noise';
import { cloneSystem, type BodyData, type SystemData } from './data';
import { buildBody, buildSystem, toStar, type StarSystem } from './system';

export { buildSystem, positionAt, setTime, velocityAt, type Body, type Orbit, type StarSystem } from './system';

export type PlanetSize = 'kleiner' | 'klein' | 'mittel' | 'gross' | 'kopernikus' | 'groesser' | 'welt2';

/**
 * Scale factor against "Groß"; the two outer sizes are for experiments (the names are ironic on purpose).
 * "Kopernikus" (called "Test" until 0.6.17; the standard for new games): Grünhafen 12.7 km across, the size of
 * the Earth in a world with about 1000 times the gravitational constant. The functions below still default to
 * "Groß", because the physics tests are pinned there.
 * "welt2", shown as "Newton" (19.12.2026, roadmap slice 1; the star system there is "Aletheia"): Grünhafen with R 63.71 km at 9.807 m/s², the size of the new world (G = 100×,
 * circular orbit 0.79 km/s). Only a probe so far: the whole system scales, the air and the sun are still the old ones.
 */
export const SIZE_SCALE: Record<PlanetSize, number> = { kleiner: 0.025, klein: 0.1, mittel: 0.35, gross: 1, kopernikus: 6350 / 2600, groesser: 10, welt2: SET.R / 2600 };
/** in the order of the menu: the standard first */
export const SIZE_NAME: Record<PlanetSize, string> = {
  kopernikus: 'Kopernikus (die alte Welt, Grünhafen 12,7 km breit)', welt2: 'Newton (Standard, Grünhafen 127 km breit)', kleiner: 'Ein kleines bisschen kleiner', klein: 'Klein', mittel: 'Mittel', gross: 'Groß', groesser: 'Ein kleines bisschen größer',
};

/** the sizes one can choose (24.12.2026). The five others still load from old saves; `current` stays in the list, so such a game shows its own size */
export const menuSizes = (current: PlanetSize): PlanetSize[] => {
  const sizes: PlanetSize[] = ['welt2', 'kopernikus'];
  return sizes.includes(current) ? sizes : [...sizes, current];
};

/** orbital phase of Grünhafen; fixes where the sun stands */
const HOME_PHASE = 0.55;
/** a time at Kopernikus (s), in Groß seconds: times go with the square root of the size */
const atKopernikus = (seconds: number) => seconds / Math.sqrt(SIZE_SCALE.kopernikus);
const DEG = Math.PI / 180;
/**
 * The 100-fold sun (10.12.2026, plan 13.23): the mass is 100 times the old one and every heliocentric orbit grows
 * by 100^(1/3) = 4.6416, so every YEAR stays exactly what it was (59 minutes for Gruenhafen) - and the planets
 * weigh 1 % of the sun instead of 12 %, which is what keeps the system together (R7 in plan 13.22). The moons do
 * NOT scale: their orbits hang on their planet's Hill radius, and that one stays the same.
 */
const SUN_F = 100 ** (1 / 3);
/** Ringfels' axis: tilted 20° (like Saturn's 27°, a little less), so its rings are seen open from the inner planets */
const RING_TILT = 20 * DEG, RING_TILT_DIR = 0.8;
/** unit direction from Grünhafen towards the sun */
export const SUN_DIR: Dir = toStar(HOME_PHASE);

/** a moon of the water planet; its equator is tilted 15° like the planet's, so the rings and moons lie in it */
const WATER_TILT = 15 * DEG;
function waterMoon(id: string, name: string, kind: string, radius: number, g: number, a: number, phase: number, seed: number, params: Record<string, number>): BodyData {
  return {
    id, name, kind, type: 'brocken', seed, radius, g, orbit: { a, phase, i: WATER_TILT, node: 90 * DEG },
    parent: 'wasser', seaLevel: null, base: false, atmosphere: null, params, day: 'locked',
  };
}

export const STANDARD: SystemData = {
  format: 1,
  name: 'Standard-System',
  seed: 0,
  scale: 1,
  // 10.12.2026 (0.6.59): mass x100 and radius x2. GM = 564 x (2 x 12211)^2 = 100 x 3.36e9; the surface gravity
  // goes from 22.6 to 564 m/s2 and the density to 82 500 kg/m3 (a degenerate remnant, plan 13.23).
  star: { name: 'Sonne', radius: 10000, g: 564 },
  bodies: [
    {
      // 9.81 m/s² since 0.6.20 (was 9): at Kopernikus (12.7 km across) with the Earth's density that is exactly
      // 1000 times the gravitational constant. Its orbit is the reference plane of the system.
      id: 'home', name: 'Grünhafen', kind: 'Heimatplanet', type: 'erde', seed: 10, radius: 2600, g: 9.81,
      orbit: { a: 42000 * SUN_F, phase: HOME_PHASE }, seaLevel: 0, base: true,
      // 10.12.2026 (0.6.59.1): the decided 42 % sea (Frage 34, landBias -0.08) and peaks 150 for 724 m summits
      // at 1.7 % of the land steeper than 50 degrees (plan 13.31/13.33; measured, not guessed).
      params: { landBias: -0.08, peaks: 150, shield: 0.9 },
      // 8.12.2026: an anomaly like Venus: it turns backwards, once in 30 min against the stars at Kopernikus;
      // with its year of 59 min the sun rises in the west every 19.9 min. North on the side of −y like the
      // orbit's pole, the axis tilted exactly 22.5° (leaning so that the base lies at 14° north)
      turn: -atKopernikus(1800), tilt: 22.5 * DEG, tiltDir: 1.5 * Math.PI,
      // 10.12.2026 (Frage 59, plan 13.12/13.13): 1 bar, 80 % stable radon (ASR) and 20 % O2 = 184 u, c_p/R 2.71;
      // 293 K mean (20 °C at the sea), so H = kT/(mg) = 1 350 m at Kopernikus (553 at Groß). The radon deck where the
      // radon freezes out at 80 % humidity: 2.87 km (1175 at Groß; NIST vapour curve, blind-checked 10.12.2026), the low water clouds at ~150 m (61).
      atmosphere: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.3, scaleHeight: 553, top: 2600, deck: 1175, deckLow: 61, drag: 0.06, p0: 100000, wind: 8, ground: 293, molecule: 184, cpR: 2.71, radon: 0.8, humidity: 0.8, zenith: 0x1d3f7a, horizon: 0x9cc6f0, fog: 0xa9c8e8 },
    },
    {
      id: 'glut', name: 'Glutstein', kind: 'Vulkanplanet', type: 'vulkan', seed: 20, radius: 1100, g: 7,
      // tilted 3.5° against Grünhafen's orbit (since 0.6.20), like the other planets a little: a transfer needs a small plane change
      orbit: { a: 18000 * SUN_F, i: (3.5 * Math.PI) / 180, node: 1.0, phase: HOME_PHASE + 0.35 }, seaLevel: 0, liquid: 'lava', base: false, params: {},
      day: atKopernikus(2 * 3600), tilt: 2 * DEG,
      atmosphere: { color: 0xd9894a, sunset: 0xff5a2a, scale: 1.12, scaleHeight: 1096, top: 1200, drag: 0.008, p0: 1, wind: 6, ground: 500, zenith: 0x2a1a14, horizon: 0x7a5040, fog: 0x5a4034 },
    },
    {
      id: 'duene', name: 'Dünenkamm', kind: 'Wüstenplanet', type: 'wueste', seed: 30, radius: 2000, g: 6,
      orbit: { a: 88000 * SUN_F, i: (1.5 * Math.PI) / 180, node: 4.8, phase: HOME_PHASE + 0.65 }, seaLevel: null, base: false, station: true, params: {},
      day: atKopernikus(1.5 * 3600), tilt: 12 * DEG, tiltDir: 1,
      atmosphere: { color: 0xe8b07a, sunset: 0xff8a5a, scale: 1.08, scaleHeight: 511, top: 2500, drag: 0.012, p0: 300, wind: 10, ground: 200, zenith: 0x6a4a3a, horizon: 0xe0b890, fog: 0xd8b090 },
    },
    {
      id: 'frost', name: 'Frostkern', kind: 'Eisplanet', type: 'eis', seed: 40, radius: 1700, g: 4,
      orbit: { a: 148000 * SUN_F, i: (2.5 * Math.PI) / 180, node: 4.2, phase: HOME_PHASE - 0.25 }, seaLevel: null, base: false, station: true, params: {},
      day: atKopernikus(45 * 60), tilt: 30 * DEG, tiltDir: 2,
      atmosphere: null,
    },
    // Ringfels, then the moons in the order of their planets (as the generator keeps them); see ringfels()
    ringfels()[0],

    // ---------- the water planet (10.12.2026, plan 13.23/13.24) ----------
    {
      // Twice Gruenhafen's mass, half rock and half water: a 6.35 km core under a 5.5 km ocean, 11.87 km across,
      // 5.62 m/s2. It is the only body in the system that holds a 3 bar atmosphere - and it holds it because the
      // air is heavy (lambda 13 for 210 u), not because it is big. The ocean stays liquid because of that air: the
      // equilibrium temperature is 81 K, the greenhouse lifts it to 275 K. The sea is hidden under the clouds at
      // 0.5 bar (3.5 km), and the rings stand far out (3.6-6.2 radii) because the dense air would eat them closer.
      id: 'wasser', name: 'Salzlauf', kind: 'Ozeanplanet', type: 'ozean', seed: 80, radius: 4860, g: 5.62,
      orbit: { a: 5990e3 / SIZE_SCALE.kopernikus, i: (2 * Math.PI) / 180, node: 2.6, phase: HOME_PHASE + 1.9 },
      // 0.6.63: no land at all - a sea 5,5 km deep over a 6,35 km core (plan 13.34). The archetype gives
      // the bowl; depth 2250 Groß = 5 495 m at Kopernikus, so the floor is 155 bar down.
      seaLevel: 0, liquid: 'water', base: false, params: { depth: 2250, floor: 200 },
      day: atKopernikus(28 * 60), tilt: 15 * DEG, tiltDir: 0.4,
      rings: { inner: 17496, outer: 30132, gaps: [[25272, 26487]], thick: 12 },
      // its air is still the old heavy molecule gas (210 u, c_p/R 4): with ASR it is open (plan 13.23, Frage 59)
      atmosphere: { color: 0x9fd8e8, sunset: 0xffd0a0, scale: 1.7, scaleHeight: 793, top: 4860, deck: 1433, drag: 0.5, p0: 300000, wind: 10, ground: 275, molecule: 210, cpR: 4, radon: 0, zenith: 0x16405a, horizon: 0x9fd0e0, fog: 0xb0d8e4 },
    },
    {
      // a small moon for the astronaut: a jump goes 15 m high, the jetpack reaches orbit (about 20 m/s).
      // 8.12.2026: from 15 to 12 km and 0.4 to 0.7 m/s², so that its sphere stays about 1.2 km (1.24 km, 1.2 km since
      // Grünhafen has 9.81 m/s²)
      // 8.12.2026 (0.6.40): it runs WITH Grünhafen's backwards turn, i = π, instead of against it (the player's
      // wish: the sun and the planets pull at it and it has not settled yet). A moon going with the spin is drawn
      // to the synchronous radius (31.9 km at a 30 min day), one going against it always falls in (weltenbau.md 13.8).
      // Its own lap is 26.4 min, so it still overtakes the ground and every side of Grünhafen sees it. The phase
      // is mirrored so that it starts on the same spot: only the direction of travel changes.
      id: 'kiesel', name: 'Kiesel', kind: 'Mond', type: 'krater', seed: 50, radius: 550, g: 0.7,
      orbit: { a: 11500, phase: 2 * Math.PI - 1.2, i: Math.PI }, parent: 'home', seaLevel: null, base: false, params: {}, day: 'locked',
      atmosphere: null,
    },
    ...ringfels().slice(1),
    {
      // the comet: from near Glutstein (23 km) out between Dünenkamm and Frostkern (113 km), tilted 29°, once in 78 min.
      // The periapsis lies on the node; the tilt keeps it 19 km over Grünhafen's orbit and 20 km over
      // Dünenkamm's where it crosses them (outside the inner three quarters of their spheres), 5 km off
      // Glutstein's. It starts 53 km out, 7 minutes before the periapsis, falling in: the tail is just waking up.
      id: 'wanderer', name: 'Wanderer', kind: 'Komet', type: 'komet', seed: 60, radius: 300, g: 0.1,
      orbit: { a: 68000 * SUN_F, e: 0.66, i: 0.5, node: HOME_PHASE + 1.0, peri: 0, phase: HOME_PHASE + 1.0 - 0.6 },
      seaLevel: null, base: false, params: {}, atmosphere: null, day: atKopernikus(20 * 60), tilt: 60 * DEG,
    },
    // the three moons of the water planet, in its equator plane (plan 13.24): Perle sits in the ring gap and
    // keeps it clear, Muschel is the outer shepherd, Schaum a captured ice body. Their spheres reach past their
    // own radius (the check asks for that).
    waterMoon('perle', 'Perle', 'Lückenmond', 61, 1, 16050, 0.9, 81, { stretch: 0.05, lumps: 0.08, craters: 5, kind: 0, rough: 3, frost: 1 }),
    waterMoon('muschel', 'Muschel', 'Schäferhundmond', 82, 2, 33985, 2.4, 82, { stretch: 0.2, lumps: 0.14, craters: 9, kind: 2, rough: 3, frost: 1 }),
    waterMoon('schaum', 'Schaum', 'Eismond', 106, 1.5, 58140, 4.2, 83, { stretch: 0.35, lumps: 0.22, craters: 14, kind: 1, rough: 3, frost: 1 }),
  ],
};

// ---------- Ringfels (decided 8.12.2026, see stufen/6-inhalt.md, Teil 5) ----------

/**
 * The plane of Ringfels' equator as orbit elements: its moons and rings circle in it. Ringfels' own orbit is a
 * circle in the reference plane, so its axis is the pole (−y) leaned by the tilt towards tiltDir (from +x
 * towards +z), and an orbit whose pole is that axis has inclination = tilt and its node 90° behind.
 */
export function ringPlane(): { i: number; node: number } {
  const ax = Math.sin(RING_TILT) * Math.cos(RING_TILT_DIR), az = Math.sin(RING_TILT) * Math.sin(RING_TILT_DIR);
  return { i: RING_TILT, node: Math.atan2(-ax, az) };
}

/**
 * A rocky planet of high plains far out (300 km, beyond the belt; its sphere of 91 km keeps 16 km off the belt),
 * without air, so its rings stand in a black sky. The rings from 3.5 to 5.6 km (1.46–2.33 radii), with a gap
 * at 4.4–4.7 km that the small moon Nuss keeps clear; the shepherd moons Hüter and Treiber run just inside
 * and outside them. Small bodies so close to a planet only hold on to what touches them: they are very dense,
 * so that their spheres reach at least their own size again (the check asks for that); their ground is smooth
 * (rough 3 m), or on bodies this small most of it would be steeper than 50°. Far out the big moon
 * Dämmer: thick orange haze and dark methane lakes, like Titan, in low gravity: a glider's world.
 */
function ringfels(): BodyData[] {
  const plane = ringPlane();
  const moon = (id: string, name: string, kind: string, radius: number, g: number, a: number, phase: number, seed: number, params: Record<string, number>): BodyData => ({
    id, name, kind, type: 'brocken', seed, radius, g, orbit: { a, phase, ...plane }, parent: 'ring',
    seaLevel: null, base: false, atmosphere: null, params, day: 'locked',
  });
  return [
    {
      // 10.12.2026 (0.6.59): radius x1.26 at the same surface gravity of 5 m/s2, so the mass grows x1.59 (4.09e15 kg,
      // 2 422 kg/m3, not "twice") and the Hill radius to 220 km; Dämmer sits at 0.666 of it (plan 13.23, 13.24).
      id: 'ring', name: 'Ringfels', kind: 'Ringplanet', type: 'hochland', seed: 70, radius: 3024, g: 5,
      orbit: { a: 300000 * SUN_F, phase: HOME_PHASE + 2.2 }, seaLevel: null, base: false, station: true, params: {}, atmosphere: null,
      day: atKopernikus(40 * 60), tilt: RING_TILT, tiltDir: RING_TILT_DIR,
      // 10.12.2026 (0.6.61): the three shepherds were packed at 3,0 and 3,6 mutual Hill radii and the n-body
      // threw them out within 60 orbits. Spread to 5,5 (Nuss 16 km, Treiber 25,5 km) they hold over 10 000
      // orbits (plan 13.24). The rings grew with them, but stay inside the fluid Roche limit (3,37 R = 24,9 km).
      rings: { inner: 4410, outer: 9800, gaps: [[6270, 6600]], thick: 25 },
    },
    moon('hueter', 'Hüter', 'Schäferhundmond', 120, 4, 4259, 0.4, 71, { stretch: 0.35, lumps: 0.12, craters: 12, kind: 0, rough: 3, frost: 1 }),
    moon('nuss', 'Nuss', 'Lückenmond', 90, 2.5, 6550, 2.5, 72, { stretch: 0.05, lumps: 0.08, craters: 6, kind: 0, rough: 3, frost: 1 }),
    moon('treiber', 'Treiber', 'Schäferhundmond', 150, 2, 10440, 4.3, 73, { stretch: 0.3, lumps: 0.18, craters: 15, kind: 2, rough: 3, frost: 1 }),
    {
      id: 'daemmer', name: 'Dämmer', kind: 'Dunstmond', type: 'eis', seed: 74, radius: 700, g: 1.4,
      // 10.12.2026 (0.6.59): RETROGRADE (plan 13.24). A moon at 0.62 Hill radii that runs WITH its planet is
      // thrown out within a few orbits (n-body check: a -> -1.3 km, e 7450); running against it, it holds
      // (a 138.5 km after 30 orbits, e 0.13). Same plane, opposite direction: the pole is flipped.
      // 0.6.62: Dämmer moved in from 60 000 to 49 134 Groß (120 km, 0,55 r_H). At 0,67 r_H the n-body drove
      // its eccentricity to 0,40 within 3 000 orbits; at 0,55 it stays under 0,20 over 10 000 (plan 13.24).
      orbit: { a: 49134, phase: 2 * Math.PI - 5.1, i: Math.PI - plane.i, node: plane.node + Math.PI }, parent: 'ring', seaLevel: -10, liquid: 'methane', base: false, params: { base: 70, hills: 110, crevasse: 4, tholin: 0.9 },
      atmosphere: { color: 0xe0a050, sunset: 0xb85a20, scale: 1.3, scaleHeight: 380, top: 1100, drag: 0.15, p0: 0, wind: 14, ground: 90, zenith: 0x5a3a18, horizon: 0xc89050, fog: 0xb27a3a },
      day: 'locked',
    },
  ];
}

// ---------- the asteroid belt (decided 7.12.2026, see stufen/6-inhalt.md, Teil 4) ----------
/** the belt lies outside Frostkern's sphere of influence (to 179 km), from BELT_IN to BELT_OUT (Groß metres) */
export const BELT_IN = 183000 * (100 ** (1 / 3)), BELT_OUT = 193000 * (100 ** (1 / 3));
/** Kiesel's density: the gravity grows with the radius, 0.4 m/s² at 550 m */
export const beltG = (radius: number) => (0.4 * radius) / 550;

/**
 * The bodies of the belt, laid out once from a fixed seed: four big ones with names, twelve middle ones
 * (hidden until visited) and two small, very dense ones that pull like the middle ones. All on nearly
 * circular, slightly tilted orbits; ordered outwards so that neighbours keep the sum of their radii apart
 * (two orbits around the same centre are never closer than the difference of their radii; nearly circular, so
 * that holds: e 0.0001 swings at most 11 m in and out).
 */
function beltBodies(): BodyData[] {
  const r = rng(77);
  const big: [string, number][] = [['Knolle', 380], ['Klotz', 320], ['Schotter', 260], ['Splitter', 230]];
  const list: { name: string; radius: number; g: number; hidden: boolean; kind: string }[] = big.map(([name, radius]) => ({
    name, radius, g: beltG(radius), hidden: false, kind: 'Asteroid',
  }));
  for (let i = 0; i < 12; i++) {
    const radius = Math.round(70 + 130 * r() ** 1.5);
    list.push({ name: '', radius, g: beltG(radius), hidden: true, kind: 'Asteroid' });
  }
  // the dense ones: small, but ten times Kiesel's density
  for (const radius of [48, 41]) list.push({ name: '', radius, g: 10 * beltG(radius), hidden: true, kind: 'dichter Asteroid' });
  // shuffle, then lay out outwards
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  const need = list.reduce((sum, b) => sum + 2 * b.radius, 0) + (list.length - 1) * 120;
  const spare = (BELT_OUT - BELT_IN - 1000 - need) / (list.length - 1);
  // draw the spread first and scale it so that the sum fills the belt exactly: with the 100-fold sun the belt is
  // 4.6 times as wide, and an unnormalised spread would push the last chunks onto the outer edge (where they
  // would sit on top of each other - plan 0.6.59)
  const spread = list.slice(1).map(() => 0.4 + 1.2 * r());
  const fit = (spare * (list.length - 1)) / spread.reduce((x, y) => x + y, 0);
  let a = BELT_IN + 500 + list[0].radius, n = 0;
  return list.map((b, i) => {
    if (i > 0) a += list[i - 1].radius + b.radius + 120 + fit * spread[i - 1];
    const id = b.hidden ? `brocken${++n}` : b.name.toLowerCase();
    return {
      id, name: b.hidden ? `Brocken ${n}` : b.name, kind: b.kind, type: 'brocken', seed: 100 + i * 7, radius: b.radius, g: b.g,
      orbit: { a: Math.round(Math.min(a, BELT_OUT - 500)), phase: r() * Math.PI * 2, e: 0.0001 * r(), i: 0.025 * r(), node: r() * Math.PI * 2, peri: r() * Math.PI * 2 },
      seaLevel: null, base: false, atmosphere: null, hidden: b.hidden || undefined,
      params: {
        kind: b.kind === 'dichter Asteroid' ? 2 : Math.floor(r() * 3), stretch: 0.1 + 0.4 * r(), lumps: 0.1 + 0.15 * r(),
        craters: Math.round(10 + 30 * r()),
      },
    };
  });
}
STANDARD.bodies.push(...beltBodies());

/** the standard system's data at a size */
export function standardData(size: PlanetSize = 'gross'): SystemData {
  const d = cloneSystem(STANDARD);
  d.scale = SIZE_SCALE[size];
  if (size === 'welt2') applyWorld2(d);
  return d;
}

/**
 * Welt 2 (Roadmap 1.4/1.4b, 19.12.2026): Grünhafen's neighbourhood from the world sheet (sheet2.ts) instead of the old
 * scaling. The star has the sheet's mass and radius, Grünhafen circles it at a0 (year 25 d, sphere of influence 98
 * radii), and its moons are the sheet's MOONS. The other planets keep their ratios to Grünhafen's orbit: they are
 * a probe, not yet the sheet's system (slice 4). Lengths in the data are "Groß" metres, so the sheet's metres are
 * divided by the scale.
 */
function applyWorld2(d: SystemData) {
  const k = d.scale;
  d.name = 'Aletheia';
  d.star = { name: d.star.name, radius: SET.Rs / k, g: (SET.G * SET.Ms) / SET.Rs ** 2 };
  const home = d.bodies.find((b) => b.id === 'home')!;
  home.g = SET.g;
  // the space centre lies low, near the shore (19.12.2026): the air there is almost as thick as at the sea (8.9 bar, not 4.9)
  home.padMin = 0.8;
  home.padTarget = 1;
  // The land keeps its height in metres (22.12.2026): scaled with the planet it had peaks of 7.4 km, a sea 870 m deep and half the
  // globe above the hydrate line. So heights count in Kopernikus' metres, the mountains are finer against the globe, few
  // and high, and the sea floor lies deeper (SET.high, SET.peak, SET.seaDepth; world2-land.test.ts)
  home.relief = { unit: SIZE_SCALE.kopernikus / k, detail: 6, sea: 3 };
  home.params = { ...home.params, chains: 1.8, chainShare: 0.22, chainWidth: 90, chainBase: 120, peaks: 600, crags: 40, snow: 200 };
  // the day of the world sheet: its own turn of 4–6 h (the mean, 5 h), now FORWARD, with its orbit (20.12.2026: the star
  // is the one anomaly; the old backwards turn came from the old world's solar tides); the axis nearly upright (5°: the
  // tides drive it towards 0°, weltenbau.md). The data is in "Groß" seconds
  home.turn = (((SET.dayH[0] + SET.dayH[1]) / 2) * 3600) / Math.sqrt(k);
  home.tilt = 5 * DEG;
  // The heights of the air do not grow with the planet: the scale height H = kT/(m·g) depends on the gas, the
  // temperature and g, and g is 9.8 m/s² here as at every size (Kopernikus: 1.35 km for the 184 u gas at 293 K). Scaled
  // with the radius like the old sizes it was 13.5 km. So the heights stay as they are at Kopernikus (in metres), and
  // the air ends where it is thin: at 10 scale heights (p/p0 = 5·10⁻⁵).
  const keep = SIZE_SCALE.kopernikus / k;
  for (const b of d.bodies) {
    const a = b.atmosphere;
    if (!a) continue;
    a.scaleHeight *= keep;
    a.top = Math.max(a.top * keep, 10 * a.scaleHeight);
    if (a.deck !== undefined) a.deck *= keep;
    if (a.deckLow !== undefined) a.deckLow *= keep;
  }
  // Grünhafen's air from the world sheet: 10 bar xenon (99 %) with 1 % oxygen. The heights are in metres, the data in
  // "Groß" metres (times k); the cloud deck where the xenon condenses comes from the air's own temperature profile
  const air = gameAir();
  const a = home.atmosphere!;
  Object.assign(a, { p0: air.p0, molecule: air.molecule, cpR: air.cpR, ground: air.ground, lid: air.lid, radon: air.share, gas: 'xenon' as const });
  a.real = air.real; // xenon as a real gas: pressure, density and sound follow the temperature profile
  a.design = 34; // the wings are tuned for 34 kg/m³: level flight at ~80 m/s at the sea (Roadmap 2.4)
  a.scaleHeight = air.H / k;
  // the wind from the thermal-wind balance (sheet2.ts), the jet two scale heights up
  a.wind = Math.round(thermalWind());
  a.jetHeight = 2 * a.scaleHeight;
  a.top = SET.airTop / k;
  a.deck = undefined;
  const wh = weatherHeights({ g: SET.g, radius: SET.R, atmosphere: { ...a, scaleHeight: air.H, top: SET.airTop, deck: undefined, deckLow: undefined } } as unknown as PlanetDef);
  if (Number.isFinite(wh.deck)) a.deck = wh.deck / k;
  a.deckLow = Number.isFinite(wh.cloudBase) ? wh.cloudBase / k : undefined;
  const f = SET.a0 / k / home.orbit.a;
  for (const b of d.bodies) if (!b.parent) b.orbit.a *= f;
  const set = (id: string, key: 'kiesel' | 'gross' | 'klein', more: Partial<BodyData>) => {
    const m = moon(key), data = MOONS[key];
    const b = d.bodies.find((x) => x.id === id);
    const next: BodyData = {
      ...(b ?? ({ id, type: 'krater', params: {}, base: false, seaLevel: null, atmosphere: null, day: 'locked', parent: 'home', orbit: { a: 0, phase: 0 } } as BodyData)),
      radius: data.R / k, g: m.g,
      orbit: { ...(b?.orbit ?? { phase: 0 }), a: data.a / k, e: data.e || undefined, i: (data.incDeg * Math.PI) / 180 },
      ...more,
    };
    if (b) d.bodies[d.bodies.indexOf(b)] = next; else d.bodies.push(next);
  };
  // Kiesel: smaller, 500 km, runs with Grünhafen's turn (forward since 20.12.2026, i = 0), with a landing station and tank
  set('kiesel', 'kiesel', { station: true, orbit: { a: MOONS.kiesel.a / k, phase: 2 * Math.PI - 1.2, i: 0 } });
  // the second, larger moon (name open): the later destination of the exploration; with the spin, like Kiesel
  set('mond2', 'gross', { name: 'Schönheit', kind: 'Mond', type: 'krater', seed: 51, orbit: { a: MOONS.gross.a / k, phase: 4.1, i: 0 } });
  // the third, tiny moon, Krümel (visible since 19.12.2026, so that it can be visited): far out, eccentric, retrograde
  set('mond3', 'klein', {
    name: 'Krümel', kind: 'Kleinstmond', type: 'brocken', seed: 52,
    orbit: { a: MOONS.klein.a / k, e: MOONS.klein.e, i: (MOONS.klein.incDeg * Math.PI) / 180, node: 0.9, peri: 2.2, phase: 1.3 },
  });
}

/** the whole system at a size; the home planet is bodies[0] */
export function standardSystem(size: PlanetSize = 'gross'): StarSystem {
  return buildSystem(standardData(size));
}

/** the home planet alone, pulling everywhere (for tests) */
export function gruenhafen(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies[0], SIZE_SCALE[size], SUN_DIR);
}

/** every planet alone, without moons, comets and asteroids (for tests) */
export function allPlanets(size: PlanetSize = 'gross'): PlanetDef[] {
  return STANDARD.bodies.filter((b) => !b.parent && b.type !== 'komet' && b.type !== 'brocken').map((b) => buildBody(b, SIZE_SCALE[size]));
}

/** the comet Wanderer alone, pulling everywhere (for tests) */
export function wanderer(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies.find((b) => b.id === 'wanderer')!, SIZE_SCALE[size]);
}

/** the moon Kiesel alone, pulling everywhere (for tests) */
export function kiesel(size: PlanetSize = 'gross'): PlanetDef {
  return buildBody(STANDARD.bodies.find((b) => b.id === 'kiesel')!, SIZE_SCALE[size], SUN_DIR);
}
