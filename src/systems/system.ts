// A star system built from data: the star and its planets on circular orbits, exactly from the time
// ("on rails"). Each planet pulls only inside its sphere of influence, outside of all of them the star
// pulls (patched conics).
//
// All lengths in the data are Groß metres and scaled by the system's scale: radii, heights, orbits,
// atmospheres. Ship, trees and buildings keep their real sizes, surface gravity stays the same, so slopes
// and flight feel stay the same at every size.
import { Vector3 } from 'three';
import { runwayDistance } from '../physics/ground';
import { angDist, mix, normalize, randDir, rng, smooth, type Dir } from '../world/noise';
import type { PlanetDef, Runway } from '../world/types';
import { ARCHETYPES, paramsOf, type Surface } from './archetypes';
import type { ArchetypeId, BodyData, SystemData } from './data';

/** a circular orbit around the star in the x-z plane, counter-clockwise seen from +y */
export interface Orbit {
  /** radius, m */
  a: number;
  /** angle at time 0, rad */
  phase: number;
  /** angular speed, rad/s */
  n: number;
}

export interface Body {
  def: PlanetDef;
  /** null for the star, which stays at the origin */
  orbit: Orbit | null;
  /** centre and velocity relative to the star at the time last set with setTime */
  position: Vector3;
  velocity: Vector3;
}

export interface StarSystem {
  scale: number;
  sun: Body;
  /** the planets; the home planet comes first */
  bodies: Body[];
  /** what it was built from */
  data: SystemData;
}

/** centre of a body relative to the star at time t */
export function positionAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  const { a, phase, n } = b.orbit;
  return out.set(Math.cos(phase + n * t) * a, 0, Math.sin(phase + n * t) * a);
}

export function velocityAt(b: Body, t: number, out = new Vector3()): Vector3 {
  if (!b.orbit) return out.set(0, 0, 0);
  const { a, phase, n } = b.orbit;
  return out.set(-Math.sin(phase + n * t) * a * n, 0, Math.cos(phase + n * t) * a * n);
}

/** moves every body to where it is at time t */
export function setTime(sys: StarSystem, t: number) {
  for (const b of sys.bodies) {
    positionAt(b, t, b.position);
    velocityAt(b, t, b.velocity);
  }
}

/** unit direction from a body towards the star at time 0 */
export const toStar = (phase: number): Dir => normalize(-Math.cos(phase), 0, -Math.sin(phase));

/** one body's surface and numbers at scale k; the sphere of influence is set by buildSystem */
export function buildBody(b: BodyData, k: number, sunDir: Dir = toStar(b.orbit.phase)): PlanetDef {
  const arch = ARCHETYPES[b.type];
  const r = arch.surface(b, paramsOf(b));
  const radius = b.radius * k;
  const { pad } = findPad(r, sunDir);
  const padHeight = r.raw(pad).h * k;
  // flat around the landing spot (the base keeps its real size), blending into the land
  const inner = Math.max(70 * k, 40), outer = Math.max(600 * k, 120);
  const runway = b.base ? placeRunway(r, b.seaLevel, k, radius, pad, padHeight) : null;
  const blend = Math.max(40, 250 * k);
  const height = (d: Dir) => {
    let f = smooth(inner, outer, angDist(d, pad, radius));
    if (runway) f = Math.min(f, smooth(4, blend, runwayDistance(runway, radius, d)));
    return f === 0 ? padHeight : mix(padHeight, r.raw(d).h * k, f);
  };
  const atmosphere = b.atmosphere && { ...b.atmosphere, scaleHeight: b.atmosphere.scaleHeight * k, top: b.atmosphere.top * k };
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
    padRadius: b.base ? 15 : 0,
    padTop: b.base ? 0.9 : 0,
    runway,
    height,
    color: (d, h, slope) => r.color(d, h / k, slope, angDist(d, pad, radius)),
    forest: r.forest ?? (() => -1),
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

/** the gravitational parameter of a body or star from the data, at scale k */
export const gmOf = (x: { radius: number; g: number }, k: number) => x.g * (x.radius * k) ** 2;

/** the whole system; the home planet (the one with the base) becomes bodies[0] */
export function buildSystem(data: SystemData): StarSystem {
  const k = data.scale;
  const sunRadius = data.star.radius * k;
  const sunGm = data.star.g * sunRadius * sunRadius;
  const order = [...data.bodies].sort((a, b) => Number(b.base) - Number(a.base));
  const bodies = order.map((bd): Body => {
    const a = bd.orbit.a * k;
    const orbit = { a, phase: bd.orbit.phase, n: Math.sqrt(sunGm / a ** 3) };
    // the landing spot is chosen for the light at time 0
    const def = buildBody(bd, k);
    // sphere of influence: r = a · (m / M)^(2/5)
    def.soi = a * Math.pow(def.gm / sunGm, 0.4);
    return { def, orbit, position: new Vector3(), velocity: new Vector3() };
  });
  const sunDef: PlanetDef = {
    id: 'sun', name: data.star.name, kind: 'Stern', radius: sunRadius, g: data.star.g, gm: sunGm, seaLevel: null, liquid: 'water',
    soi: Infinity, atmosphere: null, pad: { x: 0, y: 1, z: 0 }, padHeight: 0, padRadius: 0, padTop: 0, runway: null,
    height: () => 0, color: () => [1, 0.8, 0.4], forest: () => -1, star: true,
  };
  const sys: StarSystem = { scale: k, sun: { def: sunDef, orbit: null, position: new Vector3(), velocity: new Vector3() }, bodies, data };
  setTime(sys, 0);
  return sys;
}

/**
 * A runway beside the base, real metres long (1 km, shorter on small planets), turned to where the land
 * is flattest, so little has to be levelled. The ground under it is flattened to the pad height.
 */
function placeRunway(r: Surface, seaLevel: number | null, k: number, radius: number, pad: Dir, padHeight: number): Runway {
  const length = Math.min(1000, radius * 0.5), width = 30, offset = Math.min(75, radius * 0.2);
  const p = new Vector3(pad.x, pad.y, pad.z);
  const e1 = new Vector3(0, 1, 0).cross(p);
  if (e1.lengthSq() < 1e-6) e1.set(1, 0, 0);
  e1.normalize();
  const e2 = p.clone().cross(e1);
  const toDir = (v: Vector3): Dir => ({ x: v.x, y: v.y, z: v.z });
  let best: Runway | null = null, bestScore = Infinity;
  for (let i = 0; i < 24; i++) {
    const th = (i / 24) * Math.PI;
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
    if (worst < bestScore) {
      bestScore = worst;
      best = { center: toDir(center), along: toDir(al), side: toDir(sd), length, width, top: 0.25 };
    }
  }
  return best!;
}

export type { ArchetypeId };
