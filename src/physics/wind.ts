// Wind in the air of a body (8.12.2026, plan 13.11): until now the air stood still in the planet frame, so
// there was no wind at all. A wind is a smooth, slowly turning horizontal field on the sphere: the direction
// from one noise, the strength from the body's data, stronger with height (a balloon drifts), with slow gusts.
// Pure: no DOM, no WebGL, so it is testable and survives a move to another engine.
import { Vector3 } from 'three';
import { simplex3, type Noise3 } from '../world/noise';
import type { PlanetDef } from '../world/types';

interface Fields {
  /** the direction of the wind, three samples so it is never diagonal only */
  a: Noise3;
  /** the gusts */
  g: Noise3;
}

/** one field per built body (the same body always blows the same way) */
const fields = new WeakMap<PlanetDef, Fields>();

function fieldsOf(p: PlanetDef): Fields {
  let f = fields.get(p);
  if (!f) {
    // a seed from the body itself: the same body gives the same wind on every start
    let h = 7;
    for (let i = 0; i < p.id.length; i++) h = (h * 31 + p.id.charCodeAt(i)) | 0;
    h = (h ^ Math.round(p.radius * 10) ^ Math.round(p.g * 100)) | 0;
    f = { a: simplex3(h), g: simplex3(h + 23) };
    fields.set(p, f);
  }
  return f;
}

/** the strength of the wind at the ground as a share of the body's wind: 55 %, growing to 130 % near the top */
const heightFactor = (alt: number, top: number) => 0.55 + 0.75 * Math.min(1, Math.max(0, alt) / Math.max(1, 0.7 * top));

/**
 * Wind at a place, in the planet frame (the frame the ship's velocity is in), m/s. No air or no wind set in
 * the body's data: zero. Horizontal (no upwind), smooth over the ground, stronger aloft, with slow gusts.
 */
export function windAt(p: PlanetDef, pos: Vector3, time: number, out = new Vector3()): Vector3 {
  const a = p.atmosphere;
  if (!a || !a.wind || a.wind <= 0) return out.set(0, 0, 0);
  const r = pos.length();
  if (r < 1e-6) return out.set(0, 0, 0);
  const alt = r - p.radius - (p.seaLevel ?? 0);
  if (alt > a.top) return out.set(0, 0, 0);
  const f = fieldsOf(p);
  // a few big cells over the planet (a quarter of its radius each), drifting with time
  const s = 1 / Math.max(60, p.radius * 0.35);
  const drift = time * 0.004;
  const x = pos.x * s, y = pos.y * s, z = pos.z * s;
  const nx = f.a(x + drift, y, z);
  const ny = f.a(y + drift, z + 5.1, x);
  const nz = f.a(z + drift, x, y + 9.7);
  // keep it on the surface: take away the radial part
  const ux = pos.x / r, uy = pos.y / r, uz = pos.z / r;
  const radial = nx * ux + ny * uy + nz * uz;
  out.set(nx - radial * ux, ny - radial * uy, nz - radial * uz);
  const len = out.length();
  if (len < 1e-6) return out.set(0, 0, 0);
  const gust = 1 + 0.3 * f.g(time * 0.05, alt * 0.0015, 2.1);
  return out.multiplyScalar((a.wind * heightFactor(alt, a.top) * gust) / len);
}
