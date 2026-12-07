// Numbers about a surface, for the workshop and for tests: how much is land, how high, how steep.
// Steepness is the real slope from the height gradient over a few metres, in degrees.
import { normalize, randDir, rng, type Dir } from '../world/noise';
import type { PlanetDef } from '../world/types';

export interface Relief {
  /** share of the surface over the sea, 0..1 */
  land: number;
  /** heights over the sea on land, metres: median, 90th and 99th percentile, highest */
  h50: number;
  h90: number;
  h99: number;
  hMax: number;
  /** slope on land in degrees: median, 90th and 99th percentile */
  s50: number;
  s90: number;
  s99: number;
  /** share of the land steeper than 30°, 45° and 50° */
  over30: number;
  over45: number;
  over50: number;
}

/** slope in degrees at d, from heights e metres apart */
export function slopeAt(p: PlanetDef, d: Dir, e = 4): number {
  const a = e / p.radius, h = p.height(d);
  const t1 = Math.abs(d.y) > 0.9 ? normalize(1, 0, 0) : normalize(-d.z, 0, d.x);
  const t2 = { x: d.y * t1.z - d.z * t1.y, y: d.z * t1.x - d.x * t1.z, z: d.x * t1.y - d.y * t1.x };
  const hx = p.height(normalize(d.x + t1.x * a, d.y + t1.y * a, d.z + t1.z * a)) - h;
  const hz = p.height(normalize(d.x + t2.x * a, d.y + t2.y * a, d.z + t2.z * a)) - h;
  return (Math.atan(Math.hypot(hx, hz) / e) * 180) / Math.PI;
}

const pct = (s: number[], q: number) => (s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0);

export function relief(p: PlanetDef, samples = 20000, seed = 3): Relief {
  const r = rng(seed), sea = p.seaLevel ?? -Infinity;
  const hs: number[] = [], ss: number[] = [];
  for (let i = 0; i < samples; i++) {
    const d = randDir(r), h = p.height(d);
    if (h < sea) continue;
    hs.push(h - (p.seaLevel ?? 0));
    ss.push(slopeAt(p, d));
  }
  hs.sort((a, b) => a - b);
  ss.sort((a, b) => a - b);
  const share = (x: number) => (ss.length ? ss.filter((s) => s > x).length / ss.length : 0);
  return {
    land: hs.length / samples,
    h50: pct(hs, 0.5), h90: pct(hs, 0.9), h99: pct(hs, 0.99), hMax: hs[hs.length - 1] ?? 0,
    s50: pct(ss, 0.5), s90: pct(ss, 0.9), s99: pct(ss, 0.99),
    over30: share(30), over45: share(45), over50: share(50),
  };
}

/** one line per number, German, for the workshop */
export function reliefText(x: Relief): string[] {
  const f = (v: number) => v.toFixed(0), pc = (v: number) => `${(v * 100).toFixed(1)} %`;
  return [
    `Land ${pc(x.land)}`,
    `Höhe Median ${f(x.h50)} m · 90 % ${f(x.h90)} m · 99 % ${f(x.h99)} m · max ${f(x.hMax)} m`,
    `Steilheit Median ${f(x.s50)}° · 90 % ${f(x.s90)}° · 99 % ${f(x.s99)}°`,
    `steiler als 30° ${pc(x.over30)} · 45° ${pc(x.over45)} · 50° ${pc(x.over50)}`,
  ];
}
