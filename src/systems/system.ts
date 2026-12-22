// A star system built from data: the star, its planets and their moons on Kepler orbits, exactly from
// the time ("on rails"). Each body pulls only inside its sphere of influence; a moon's lies inside its
// planet's, and outside of all of them the star pulls (patched conics).
//
// All lengths in the data are Groß metres and scaled by the system's scale: radii, heights, orbits,
// atmospheres. Ship, trees and buildings keep their real sizes, surface gravity stays the same, so slopes
// and flight feel stay the same at every size.
import { Vector3 } from 'three';
import { runwayDistance } from '../physics/ground';
import { newSpin, spinTo } from '../physics/spin';
import { angDist, mix, normalize, randDir, rng, smooth, type Dir } from '../world/noise';
import type { Fields, PlanetDef, Runway } from '../world/types';
import { ARCHETYPES, paramsOf, type Surface } from './archetypes';
import type { ArchetypeId, BodyData, SystemData } from './data';
import { addOrbitPos, addOrbitVel, orbitOf, type Orbit } from './kepler';

export type { Orbit } from './kepler';

export interface Body {
  def: PlanetDef;
  /** null for the star, which stays at the origin */
  orbit: Orbit | null;
  /** what it circles: the star for a planet, a planet for a moon, null for the star */
  parent: Body | null;
  /** centre and velocity relative to the star at the time last set with setTime */
  position: Vector3;
  velocity: Vector3;
}

export interface StarSystem {
  scale: number;
  sun: Body;
  /** the planets, then the moons (each after its planet); the home planet comes first */
  bodies: Body[];
  /** what it was built from */
  data: SystemData;
  /** hidden bodies not visited yet: left out of the map, the targets and the prediction */
  unseen: Set<Body>;
}

/** centre of a body relative to the star at time t */
export function positionAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  if (b.parent) positionAt(b.parent, t, out);
  else out.set(0, 0, 0);
  return addOrbitPos(b.orbit, t, out);
}

export function velocityAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  if (b.parent) velocityAt(b.parent, t, out);
  else out.set(0, 0, 0);
  return addOrbitVel(b.orbit, t, out);
}

/** how deep a body sits: 0 the star, 1 a planet, 2 a moon */
export const depthOf = (b: Body): number => (b.parent ? depthOf(b.parent) + 1 : 0);

/**
 * The longest time step (s) that cannot jump over a sphere of influence the ship may meet from a body's
 * frame (its own, its moons', its siblings', its parent's), at ship speed v: fraction of each sphere's
 * size over the speed at which ship and sphere can approach.
 */
export function soiStep(sys: StarSystem, body: Body, v: number, fraction: number): number {
  const own = body.orbit ? body.orbit.vMax : 0;
  let h = (fraction * body.def.soi) / Math.max(v, 1e-3);
  for (const b of sys.bodies) {
    let rel: number;
    if (b.parent === body) rel = b.orbit!.vMax;
    else if (b !== body && b.parent === body.parent) rel = b.orbit!.vMax + own;
    else if (b === body.parent) rel = own;
    else continue;
    h = Math.min(h, (fraction * b.def.soi) / (v + rel));
  }
  return h;
}

/** moves every body to where it is at time t */
export function setTime(sys: StarSystem, t: number) {
  for (const b of sys.bodies) {
    positionAt(b, t, b.position);
    velocityAt(b, t, b.velocity);
    spinTo(b.def, t);
  }
}

/**
 * How a body turns, from its data at scale k: the solar day gives the sidereal rate together with the year
 * (turning the same way as it goes round, one turn more per year: 1/sidereal = 1/solar + 1/year); a locked
 * moon turns once per orbit. `turn` gives the turn against the stars directly instead. The axis is the orbit's pole (the direction of its motion's angular momentum),
 * tilted by `tilt` towards `tiltDir`. Null for a body that does not turn.
 */
/** the unit axis a body turns about (fixed frame), or null when it does not turn; only the orbit's plane counts */
export function axisOf(bd: BodyData, orbit: Orbit = orbitOf(bd.orbit, 1)): Vector3 | null {
  if ((bd.day === undefined || bd.day === 0) && !bd.turn) return null;
  const pole = new Vector3().crossVectors(orbit.P, orbit.Q).normalize();
  if (bd.day === 'locked' && !bd.turn) return pole;
  const lean = bd.tilt ?? 0, dir = bd.tiltDir ?? 0;
  const toward = orbit.P.clone().multiplyScalar(Math.cos(dir)).addScaledVector(orbit.Q, Math.sin(dir));
  return pole.multiplyScalar(Math.cos(lean)).addScaledVector(toward, Math.sin(lean)).normalize();
}

export function spinOf(bd: BodyData, orbit: Orbit, parentOrbit: Orbit | null, k: number) {
  const axis = axisOf(bd, orbit);
  if (!axis) return null;
  if (bd.day === 'locked' && !bd.turn) return newSpin(axis, orbit.n);
  // the year: a planet's own orbit, a moon's planet's
  if (bd.turn) return newSpin(axis, (2 * Math.PI) / (bd.turn * Math.sqrt(k)));
  const year = (parentOrbit ?? orbit).n;
  return newSpin(axis, (2 * Math.PI) / ((bd.day as number) * Math.sqrt(k)) + year);
}

/** unit direction from a body towards the star at time 0, for a circle in the reference plane */
export const toStar = (phase: number): Dir => normalize(-Math.cos(phase), 0, -Math.sin(phase));

/** unit direction towards the star at time 0 from where a planet or comet starts (any orbit) */
export function toStarFrom(o: BodyData['orbit'], gm = 1): Dir {
  const p = addOrbitPos(orbitOf(o, gm), 0, new Vector3());
  return normalize(-p.x, -p.y, -p.z);
}

/** one body's surface and numbers at scale k; the sphere of influence is set by buildSystem */
export function buildBody(b: BodyData, k: number, sunDir: Dir = toStarFrom(b.orbit)): PlanetDef {
  const arch = ARCHETYPES[b.type];
  const r = arch.surface(b, paramsOf(b));
  const radius = b.radius * k;
  const { pad } = findPad(r, sunDir);
  // on a sea world the sea is the surface (0.6.63): the pad sits on the water, not on the sea floor
  const padHeight = Math.max(r.raw(pad).h, b.seaLevel ?? -Infinity) * k;
  // flat around the landing spot (the base keeps its real size), blending into the land
  const land = k * (b.relief?.unit ?? 1);
  let inner = Math.max(70 * land, 40), outer = Math.max(600 * land, 120);
  // an asteroid only gets a small level spot, else a small one would be flat all over
  if (b.type === 'brocken') {
    inner = Math.min(inner, radius * 0.08);
    outer = Math.min(outer, radius * 0.35);
  }
  const runway = b.base ? placeRunway(r, b.seaLevel, k, radius, pad, padHeight, b.spaceportTurn ?? -Math.PI / 4) : null;
  const blend = Math.max(40, 250 * land);
  const fields = runway ? placeFields(pad, runway, radius) : null;
  const height = (d: Dir) => {
    let f = smooth(inner, outer, angDist(d, pad, radius));
    if (runway) f = Math.min(f, smooth(4, blend, runwayDistance(runway, radius, d)));
    if (fields) f = Math.min(f, smooth(16, 45, angDist(d, fields.parking, radius)), smooth(16, 45, angDist(d, fields.balloon, radius)));
    return f === 0 ? padHeight : mix(padHeight, r.raw(d).h * k, f);
  };
  const atmosphere = b.atmosphere && {
    ...b.atmosphere, scaleHeight: b.atmosphere.scaleHeight * k, top: b.atmosphere.top * k,
    deck: b.atmosphere.deck === undefined ? undefined : b.atmosphere.deck * k,
    deckLow: b.atmosphere.deckLow === undefined ? undefined : b.atmosphere.deckLow * k,
    jetHeight: b.atmosphere.jetHeight === undefined ? undefined : b.atmosphere.jetHeight * k,
  };
  return {
    id: b.id,
    name: b.name,
    kind: b.kind ?? arch.label,
    archetype: b.type,
    radius,
    g: b.g,
    gm: b.g * radius * radius,
    seaLevel: b.seaLevel === null ? null : b.seaLevel * k,
    liquid: b.liquid ?? 'water',
    soi: Infinity,
    atmosphere,
    pad,
    padHeight,
    padRadius: b.base || b.station ? 15 : 0,
    padTop: b.base || b.station ? 0.9 : 0,
    refuel: b.base || !!b.station,
    station: !b.base && !!b.station,
    runway,
    fields,
    height,
    color: (d, h, slope) => r.color(d, h / k, slope, angDist(d, pad, radius)),
    forest: r.forest ?? (() => -1),
    land: b.relief ? land : undefined,
    hidden: b.hidden || undefined,
  };
}

/** the best landing spot among fixed random directions; found is false when no direction allows one */
export function findPad(r: Surface, sunDir: Dir): { pad: Dir; found: boolean } {
  let pad: Dir = { x: 0, y: 1, z: 0 };
  let best = -Infinity, found = false;
  const rr = rng(77);
  for (let i = 0; i < 6000; i++) {
    const d = randDir(rr);
    const v = r.raw(d);
    if (!v.ok) continue;
    found = true;
    const score = r.padScore(d, v.h, sunDir);
    if (score > best) {
      best = score;
      pad = d;
    }
  }
  return { pad, found };
}

/** where the sun is seen from a body at time 0 (a moon sees it from its planet's place) */
export function sunDirOf(b: BodyData, byId: Map<string, BodyData>): Dir {
  const p = b.parent ? byId.get(b.parent) : null;
  // taken as it is in the body frame, though the surface is tilted onto the axis (physics/spin.ts): the
  // landing spot then stays where it was before the tilt (0.6.26), the sun is still on its side at time 0
  return toStarFrom((p ?? b).orbit);
}

/** the gravitational parameter of a body or star from the data, at scale k */
export const gmOf = (x: { radius: number; g: number }, k: number) => x.g * (x.radius * k) ** 2;

/** the whole system; the home planet (the one with the base) becomes bodies[0], moons follow the planets */
export function buildSystem(data: SystemData): StarSystem {
  const k = data.scale;
  const sunRadius = data.star.radius * k;
  const sunGm = data.star.g * sunRadius * sunRadius;
  const sunDef: PlanetDef = {
    id: 'sun', name: data.star.name, kind: 'Stern', radius: sunRadius, g: data.star.g, gm: sunGm, seaLevel: null, liquid: 'water',
    soi: Infinity, atmosphere: null, pad: { x: 0, y: 1, z: 0 }, padHeight: 0, padRadius: 0, padTop: 0, refuel: false, station: false, runway: null,
    height: () => 0, color: () => [1, 0.8, 0.4], forest: () => -1, star: true,
  };
  const sun: Body = { def: sunDef, orbit: null, parent: null, position: new Vector3(), velocity: new Vector3() };
  const planets = data.bodies.filter((b) => !b.parent).sort((a, b) => Number(b.base) - Number(a.base));
  const moons = data.bodies.filter((b) => b.parent);
  const byId = new Map<string, Body>();
  const byData = new Map(data.bodies.map((b) => [b.id, b]));
  const bodies: Body[] = [];
  const make = (bd: BodyData, parent: Body) => {
    const a = bd.orbit.a * k;
    const orbit: Orbit = orbitOf({ ...bd.orbit, a }, parent.def.gm);
    // the landing spot is chosen for the light at time 0; a moon sees the sun from its planet's place
    const def = buildBody(bd, k, sunDirOf(bd, byData));
    // sphere of influence: r = a · (m / M)^(2/5)
    def.soi = a * Math.pow(def.gm / parent.def.gm, 0.4);
    def.spin = spinOf(bd, orbit, parent.orbit, k);
    const b: Body = { def, orbit, parent, position: new Vector3(), velocity: new Vector3() };
    byId.set(bd.id, b);
    bodies.push(b);
  };
  planets.forEach((bd) => make(bd, sun));
  for (const bd of moons) {
    const parent = byId.get(bd.parent!);
    if (parent) make(bd, parent);
  }
  const sys: StarSystem = { scale: k, sun, bodies, data, unseen: new Set(bodies.filter((b) => b.def.hidden)) };
  setTime(sys, 0);
  return sys;
}

/**
 * The parking lot and the balloon field (11.12.2026): on the other side of the pad from the runway, ~65 m out,
 * one either side along it, so neither the buildings nor the strip are in the way. Levelled to the pad height.
 */
function placeFields(pad: Dir, rw: Runway, radius: number): Fields {
  const p = new Vector3(pad.x, pad.y, pad.z), sd = new Vector3(rw.side.x, rw.side.y, rw.side.z), al = new Vector3(rw.along.x, rw.along.y, rw.along.z);
  // the runway lies along +side from the pad; the fields go the other way
  const toRw = new Vector3(rw.center.x, rw.center.y, rw.center.z).sub(p);
  const away = toRw.dot(sd) > 0 ? -1 : 1;
  const out = Math.min(65, radius * 0.15), apart = Math.min(28, radius * 0.07);
  const at = (u: number) => p.clone().addScaledVector(sd, (away * out) / radius).addScaledVector(al, u / radius).normalize();
  const toDir = (v: Vector3): Dir => ({ x: v.x, y: v.y, z: v.z });
  const c = at(0);
  return { parking: toDir(at(apart)), balloon: toDir(at(-apart)), along: toDir(al.clone().addScaledVector(c, -al.dot(c)).normalize()) };
}

/**
 * A runway beside the base, real metres long (1 km, shorter on small planets), turned to where the land
 * is flattest, so little has to be levelled. The ground under it is flattened to the pad height.
 */
function placeRunway(r: Surface, seaLevel: number | null, k: number, radius: number, pad: Dir, padHeight: number, want: number): Runway {
  const length = Math.min(1000, radius * 0.5), width = 30, offset = Math.min(75, radius * 0.2);
  const p = new Vector3(pad.x, pad.y, pad.z);
  const e1 = new Vector3(0, 1, 0).cross(p);
  if (e1.lengthSq() < 1e-6) e1.set(1, 0, 0);
  e1.normalize();
  const e2 = p.clone().cross(e1);
  const toDir = (v: Vector3): Dir => ({ x: v.x, y: v.y, z: v.z });
  /** the strip at heading th: where it lies, and its worst height off the pad (1000 m more for a wet spot) */
  const at = (th: number) => {
    const along = e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th));
    const side = p.clone().cross(along);
    const center = p.clone().addScaledVector(side, offset / radius).normalize();
    const al = along.clone().addScaledVector(center, -along.dot(center)).normalize();
    const sd = center.clone().cross(al);
    let worst = 0;
    for (let a = -0.6; a <= 0.6; a += 0.05) {
      for (const b of [-1, 0, 1]) {
        const d = center.clone().addScaledVector(al, (a * length) / radius).addScaledVector(sd, (b * width) / radius).normalize();
        const v = r.raw(toDir(d));
        const h = v.h * k;
        const wet = seaLevel !== null && v.h < seaLevel ? 1000 : 0;
        worst = Math.max(worst, Math.abs(h - padHeight) + wet);
      }
    }
    return { worst, center: toDir(center), along: toDir(al), side: toDir(sd) };
  };
  const N = 24, step = Math.PI / N;
  const scores: number[] = [];
  let bestIdx = 0;
  for (let i = 0; i < N; i++) {
    scores[i] = at(i * step).worst;
    if (scores[i] < scores[bestIdx]) bestIdx = i;
  }
  // The whole spaceport is turned (8.12.2026: 45° clockwise seen from above, or what the data asks for) against
  // the flattest heading, in whole steps so no new strips have to be measured. Where the ground does not carry
  // that (the strip would lie in the sea), the nearest dry heading, never further than the turn; and if none
  // there is dry, the best of those. The ground under the strip is levelled to the pad anyway.
  const turnSteps = Math.max(-12, Math.min(12, Math.round(want / step)));
  const order: number[] = [];
  for (let d = 0; d <= Math.abs(turnSteps); d++) {
    order.push((bestIdx + turnSteps + d + N) % N);
    if (d) order.push((bestIdx + turnSteps - d + N) % N);
  }
  const idx = order.find((i) => scores[i] < 1000) ?? order.reduce((a, b) => (scores[b] < scores[a] ? b : a));
  // the shortest signed turn in steps, so the buildings turn with the runway and not the long way round
  const dSteps = ((idx - bestIdx + N / 2 + N) % N) - N / 2;
  return { ...at(idx * step), length, width, top: 0.25, turn: dSteps * step };
}

export type { ArchetypeId };
