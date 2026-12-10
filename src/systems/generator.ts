// The generator: a star system from a seed. Values can be locked; locked values stay, all others come
// from the seed. Every value has its own random stream (seed, body, field), so locking or unlocking one
// value never changes the others. Systems that fail the check are mended by drawing the failing bodies
// again, a few times at most.
import { rng } from '../world/noise';
import { ARCHETYPES } from './archetypes';
import { checkSystem, type Report } from './check';
import { cloneSystem, type ArchetypeId, type BodyData, type SystemData } from './data';

/**
 * Lock paths: 'star.radius', 'star.g', 'count', and per body '<id>.<field>' with the fields
 * name, type, radius, g, orbit, phase, atmosphere, sea, seed, base, rotation (day, tilt and its direction)
 * and params.<key>.
 */
export type Locks = Set<string>;

export const BODY_FIELDS = ['name', 'type', 'radius', 'g', 'orbit', 'phase', 'atmosphere', 'sea', 'seed', 'base', 'spaceport', 'rotation'] as const;

/** every lock path of one body, its parameters included */
export function bodyLockPaths(b: BodyData): string[] {
  return [...BODY_FIELDS.map((f) => `${b.id}.${f}`), ...ARCHETYPES[b.type].params.map((p) => `${b.id}.params.${p.key}`)];
}

export interface GenerateOptions {
  seed: number;
  /** the system to start from; its bodies are kept and their unlocked values drawn again */
  base?: SystemData;
  locks?: Locks;
  /** bodies to add to the base, on top of what it has */
  add?: number;
}

export interface Generated {
  data: SystemData;
  report: Report;
  /** how many rounds of mending it took */
  attempts: number;
}

/** 32-bit FNV-1a */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** a uniform number 0..1 from its own stream */
const draw = (seed: number, path: string) => rng(hash(`${seed}|${path}`))();
const range = (seed: number, path: string, [lo, hi]: [number, number]) => lo + (hi - lo) * draw(seed, path);
/** rounded to a step, without float dust like 9.200000000000001 */
const round = (x: number, step: number) => +(Math.round(x / step) * step).toFixed(6);

const SYL_A = ['Kar', 'Mel', 'Ost', 'Ruv', 'Tan', 'Bel', 'Iv', 'Or', 'Sel', 'Dun', 'Fir', 'Gal', 'Hel', 'Lum', 'Nor', 'Pel', 'Quel', 'Ser', 'Tor', 'Vel', 'Brak', 'Esk', 'Mir', 'Ul'];
const SYL_B = ['a', 'en', 'is', 'or', 'un', 'ar', 'ion', 'eth', 'ok', 'um', 'ir', 'ane', 'ost', 'el'];
const SYL_C = ['', '', '', 'heim', 'grund', 'feld', 'stein', 'kamm', 'tal'];
function makeName(seed: number, path: string): string {
  const pick = <T>(xs: T[], p: string) => xs[Math.floor(draw(seed, `${path}.${p}`) * xs.length)];
  return pick(SYL_A, 'a') + pick(SYL_B, 'b') + pick(SYL_C, 'c');
}

/** which archetype fits how far out a body is (0 innermost .. 1 outermost) */
function typeFor(seed: number, path: string, t: number): ArchetypeId {
  const u = draw(seed, path);
  if (u < 0.12) return 'krater';
  if (t < 0.25) return u < 0.65 ? 'vulkan' : u < 0.85 ? 'wueste' : 'erde';
  if (t < 0.6) return u < 0.55 ? 'erde' : u < 0.85 ? 'wueste' : 'vulkan';
  return u < 0.6 ? 'eis' : u < 0.8 ? 'krater' : 'wueste';
}

/** draws every unlocked value of a body; `orbitA` is the slot when the orbit is free */
function drawBody(seed: number, b: BodyData, locks: Locks, t: number, orbitA: number): BodyData {
  const L = (f: string) => locks.has(`${b.id}.${f}`);
  const p = (f: string) => `${b.id}.${f}`;
  const out: BodyData = { ...b, orbit: { ...b.orbit }, params: { ...b.params } };
  if (!L('orbit')) out.orbit.a = round(orbitA, 100);
  if (!L('phase')) out.orbit.phase = round(range(seed, p('phase'), [0, Math.PI * 2]), 0.01);
  if (!L('type')) out.type = typeFor(seed, p('type'), t);
  const arch = ARCHETYPES[out.type];
  if (!L('name')) out.name = makeName(seed, p('name'));
  if (!L('seed')) out.seed = Math.floor(draw(seed, p('seed')) * 1e6);
  if (!L('radius')) out.radius = round(range(seed, p('radius'), arch.radius), 10);
  if (!L('g')) out.g = round(range(seed, p('g'), arch.g), 0.1);
  if (!L('atmosphere')) {
    const air = draw(seed, p('atmosphere')) < (arch.defaultAir ? 0.85 : 0.15);
    out.atmosphere = air
      ? {
          ...arch.atmosphere,
          top: round(out.radius * range(seed, p('atmosphere.top'), [0.6, 1.1]), 10),
          scaleHeight: round(out.radius * range(seed, p('atmosphere.scale'), [0.12, 0.2]), 5),
          drag: round(arch.atmosphere.drag * range(seed, p('atmosphere.drag'), [0.6, 1.4]), 0.005),
        }
      : null;
  }
  if (!L('sea')) {
    out.seaLevel = arch.defaultSea ? arch.sea : null;
    out.liquid = arch.liquid;
  }
  // parameters of another archetype mean nothing here; keep only the locked ones of this one
  const params: Record<string, number> = {};
  for (const spec of arch.params) {
    if (L(`params.${spec.key}`) && b.params[spec.key] !== undefined) params[spec.key] = b.params[spec.key];
    else {
      const v = range(seed, p(`params.${spec.key}`), spec.gen) * (spec.len ? out.radius / arch.refRadius : 1);
      params[spec.key] = spec.int ? Math.round(v) : round(v, spec.len ? Math.min(spec.step, 1) : spec.step);
    }
  }
  out.params = params;
  if (!L('rotation')) Object.assign(out, drawRotation(seed, b.id, !!b.parent));
  // the spaceport of the home planet is turned against the flattest runway heading (8.12.2026): 0 to 90° clockwise
  if (!L('spaceport')) out.spaceportTurn = round(range(seed, p('spaceport'), [-Math.PI / 2, 0]), Math.PI / 24);
  if (!L('name')) out.kind = undefined;
  if (!L('base')) out.base = false;
  return out;
}

/** a time at Kopernikus (×2,44, the standard size) in the Groß seconds the data holds */
const KOP = Math.sqrt(6350 / 2600);

/**
 * How a body turns: a moon is bound to its planet; a planet has a day (sun to sun) of 30 min to 3 h at
 * Kopernikus, one in seven turns backwards (an anomaly, like Venus), the axis mostly up to 30° tilted,
 * now and then lying on its side (like Uranus).
 */
export function drawRotation(seed: number, id: string, moon: boolean): Pick<BodyData, 'day' | 'turn' | 'tilt' | 'tiltDir'> {
  if (moon) return { day: 'locked', turn: undefined, tilt: undefined, tiltDir: undefined };
  const p = (f: string) => `${id}.rotation.${f}`;
  const minutes = 30 * 6 ** draw(seed, p('day'));
  const back = draw(seed, p('back')) < 1 / 7;
  const lying = draw(seed, p('lying')) < 0.1;
  const tilt = lying ? range(seed, p('tilt'), [60, 98]) : 30 * draw(seed, p('tilt')) ** 1.5;
  return {
    day: round(((back ? -1 : 1) * minutes * 60) / KOP, 1),
    turn: undefined,
    tilt: round((tilt * Math.PI) / 180, 0.001),
    tiltDir: round(range(seed, p('dir'), [0, Math.PI * 2]), 0.01),
  };
}

/** orbit slots for the free bodies: a geometric row, keeping clear of the locked orbits */
function slots(seed: number, count: number, taken: number[]): number[] {
  const a0 = range(seed, 'orbits.a0', [16000, 26000]);
  const ratio = range(seed, 'orbits.ratio', [1.4, 1.75]);
  const out: number[] = [];
  for (let i = 0; out.length < count && i < 60; i++) {
    const a = a0 * ratio ** i;
    if (taken.some((x) => Math.max(a, x) / Math.min(a, x) < 1.25)) continue;
    out.push(a);
  }
  return out;
}

export function generate(opts: GenerateOptions): Generated {
  const { seed } = opts;
  const locks = opts.locks ?? new Set<string>();
  const base = opts.base ? cloneSystem(opts.base) : null;

  const data: SystemData = {
    format: 1,
    name: base && locks.has('name') ? base.name : `System ${seed}`,
    seed,
    scale: base?.scale ?? 1,
    star: {
      name: base?.star.name ?? 'Sonne',
      radius: base && locks.has('star.radius') ? base.star.radius : round(range(seed, 'star.radius', [3500, 7000]), 50),
      g: base && locks.has('star.g') ? base.star.g : round(range(seed, 'star.g', [15, 30]), 0.1),
    },
    bodies: [],
  };

  // which bodies: those of the base, then new ones up to the count
  // moons are not drawn (yet): they stay as they are and come after the planets
  // comets (eccentric or steep orbits) and asteroids too: the generator only lays out circles so far. A planet
  // tilted by a few degrees is still a circle for that (the standard planets are, since 0.6.20)
  const special = (b: BodyData) => !!b.parent || (b.orbit.e ?? 0) > 0.05 || Math.abs(b.orbit.i ?? 0) > 0.15 || b.type === 'brocken';
  const kept = base ? base.bodies.filter((b) => !special(b)) : [];
  const moons = base ? base.bodies.filter(special).map((b) => ({ ...b, orbit: { ...b.orbit }, params: { ...b.params } })) : [];
  let count = kept.length;
  if (opts.add) count += opts.add;
  else if (!locks.has('count')) count = Math.max(kept.length, Math.round(range(seed, 'count', [3, 7])));
  const bodies: BodyData[] = kept.map((b) => ({ ...b }));
  const used = new Set(bodies.map((b) => b.id));
  for (let i = 1; bodies.length < count; i++) {
    const id = `n${i}`;
    if (used.has(id)) continue;
    used.add(id);
    bodies.push({ id, name: '', type: 'erde', seed: 0, radius: 1000, g: 5, orbit: { a: 0, phase: 0 }, atmosphere: null, seaLevel: null, base: false, params: {} });
  }

  const lockedOrbits = bodies.filter((b) => locks.has(`${b.id}.orbit`)).map((b) => b.orbit.a);
  const free = bodies.filter((b) => !locks.has(`${b.id}.orbit`));
  const freeSlots = slots(seed, free.length, lockedOrbits);
  const allA = [...lockedOrbits, ...freeSlots];
  const minA = Math.min(...allA), maxA = Math.max(...allA);
  const place = (a: number) => (maxA > minA ? Math.log(a / minA) / Math.log(maxA / minA) : 0.5);

  let attempts = 0;
  const once = (attempt: number, only: Set<string> | null) => {
    data.bodies = bodies.map((b) => {
      if (only && !only.has(b.id)) return data.bodies.find((x) => x.id === b.id) ?? b;
      if (b.parent) return b;
      const fi = free.indexOf(b);
      const a = fi >= 0 ? freeSlots[fi] : b.orbit.a;
      return drawBody(attempt === 0 ? seed : hash(`${seed}#${attempt}`), b, locks, place(a), a);
    });
    uniqueNames(data, locks);
    chooseHome(data, locks);
    spread(data, locks);
    data.bodies.push(...moons);
  };

  once(0, null);
  let report = checkSystem(data);
  while (!report.ok && attempts < 8) {
    attempts++;
    const bad = new Set(report.problems.filter((p) => p.level === 'error' && p.body).map((p) => p.body!));
    if (bad.size === 0) break;
    once(attempts, bad);
    report = checkSystem(data);
  }
  return { data, report, attempts };
}

/**
 * Pushes free orbits outwards until no two planets' spheres of influence overlap (6 % to spare). A
 * sphere grows with the orbit, by a fixed share for each planet: (gm / gm of the star)^0.4.
 */
function spread(data: SystemData, locks: Locks) {
  const starGm = data.star.g * data.star.radius ** 2;
  const share = (b: BodyData) => Math.pow((b.g * b.radius ** 2) / starGm, 0.4);
  // everything on a nearly round orbit around the star is in the way (the belt too); the comet passes
  const round_ = (b: BodyData) => !b.parent && (b.orbit.e ?? 0) < 0.1;
  const all = data.bodies.filter(round_).sort((x, y) => x.orbit.a - y.orbit.a);
  const placed = all.filter((b) => locks.has(`${b.id}.orbit`) || b.type === 'brocken');
  const clear = (b: BodyData, a: number, o: BodyData) => {
    const sb = share(b), so = share(o);
    return a > o.orbit.a ? a * (1 - sb) >= o.orbit.a * (1 + so) * 1.06 : a * (1 + sb) * 1.06 <= o.orbit.a * (1 - so);
  };
  for (const b of all) {
    if (placed.includes(b)) continue;
    let a = b.orbit.a;
    // outwards past whatever is in the way, until it is clear of all placed so far
    for (let guard = 0; guard < 50; guard++) {
      const hit = placed.find((o) => !clear(b, a, o));
      if (!hit) break;
      a = Math.max(a, (hit.orbit.a * (1 + share(hit)) * 1.07) / Math.max(0.2, 1 - share(b)));
    }
    b.orbit.a = round(a, 100);
    placed.push(b);
  }
}

/** two bodies with the same drawn name: the later ones get II, III … */
function uniqueNames(data: SystemData, locks: Locks) {
  const seen = new Map<string, number>();
  for (const b of data.bodies) {
    const n = (seen.get(b.name) ?? 0) + 1;
    seen.set(b.name, n);
    if (n > 1 && !locks.has(`${b.id}.name`)) b.name = `${b.name} ${['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][n] ?? n}`;
  }
}

/** exactly one base: keep a locked or existing one, else the earth-like body nearest the middle */
function chooseHome(data: SystemData, locks: Locks) {
  const withBase = data.bodies.filter((b) => b.base);
  if (withBase.length === 1) return;
  for (const b of data.bodies) b.base = false;
  const byA = [...data.bodies].sort((a, b) => a.orbit.a - b.orbit.a);
  const mid = (byA.length - 1) / 2;
  const rank = (b: BodyData) => Math.abs(byA.indexOf(b) - mid);
  const earth = byA.filter((b) => b.type === 'erde').sort((a, b) => rank(a) - rank(b));
  const home = earth[0] ?? [...byA].sort((a, b) => rank(a) - rank(b))[0];
  if (!home) return;
  if (home.type !== 'erde' && !locks.has(`${home.id}.type`) && !earth.length) {
    const arch = ARCHETYPES.erde;
    home.type = 'erde';
    if (home.radius < arch.radius[0]) home.radius = arch.radius[0];
    if (home.g < 6) home.g = 9;
    // Grünhafen's shape, with heights scaled to this radius so the slopes stay alike
    home.params = Object.fromEntries(arch.params.map((p) => [p.key, p.len ? round((p.def * home.radius) / arch.refRadius, 1) : p.def]));
    home.seaLevel = 0;
    home.liquid = 'water';
    home.atmosphere = { ...arch.atmosphere, top: round(home.radius, 10), scaleHeight: round(home.radius * 0.17, 5) };
  }
  home.base = true;
}

/** a few more bodies around the ones there are; everything that is there stays */
export function addBodies(data: SystemData, seed: number, n: number): Generated {
  const locks: Locks = new Set(['star.radius', 'star.g', 'name']);
  for (const b of data.bodies) for (const l of bodyLockPaths(b)) locks.add(l);
  const g = generate({ seed, base: data, locks, add: n });
  // With a heavy sun the inner slots give a sphere smaller than twice the radius (the standard sun is 100 times
  // the old one, plan 13.23: the sphere goes with a·(m/M)^0.4). Move such a body out instead of leaving an
  // invalid system behind.
  const known = new Set(data.bodies.map((b) => b.id));
  for (let round = 0; round < 14 && !g.report.ok; round++) {
    // the bodies that were already there must stay as they are, so only the new ones move out
    for (const b of g.data.bodies) if (!known.has(b.id)) b.orbit = { ...b.orbit, a: b.orbit.a * 1.3 };
    g.report = checkSystem(g.data);
  }
  return g;
}
