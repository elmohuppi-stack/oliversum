// Wind in the air of a body (8.12.2026, plan 13.11/13.12): a smooth, horizontal field that blows around the
// planet in BANDS, the way a fast-spinning, nearly isothermal atmosphere does - no storms, just zonal jets.
// The bands follow the surface (the spin axis decides the direction, so a backwards planet has backwards
// wind), grow stronger with height, and have slow gusts. Pure: no DOM, no WebGL, so it is testable.
import { Vector3 } from 'three';
import { simplex3, type Noise3 } from '../world/noise';
import type { PlanetDef } from '../world/types';

interface Fields {
  /** the band structure and its wander */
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

/** where the jet core sits, as a share of the air's top: about 2.9 km on Grünhafen (9.12.2026, plan 13.12) */
export const JET = 0.45;

/**
 * The strength of the wind as a share of the body's wind: 55 % at the ground, 130 % at the jet core, 85 % at the
 * top. A jet, not a monotonic increase: the air is fast where the bands squeeze it, and slower again above the
 * clouds and at the ground. Smooth at the core (the slope is 0 there from both sides).
 */
export function heightFactor(alt: number, top: number): number {
  const x = Math.min(1, Math.max(0, alt) / Math.max(1, top));
  return x <= JET
    ? 0.55 + 0.75 * Math.sin((Math.PI * x) / (2 * JET))
    : 1.3 - 0.45 * Math.sin((Math.PI * (x - JET)) / (2 * (1 - JET)));
}
/** how many bands from pole to pole (about two per hemisphere, as on the gas giants) */
/** how many bands from pole to pole; the cloud deck uses the same number so clouds sit on the jets */
export const BANDS = 2.1;

const up = new Vector3(), axis = new Vector3(), zonal = new Vector3(), mer = new Vector3();

/**
 * Wind at a place, in the planet frame (the frame the ship's velocity is in), m/s. Blows along the bands
 * (east–west, with the surface), with alternating jets, a little meridional drift, stronger aloft, with slow
 * gusts. Zero without air, above the top, and exactly at the poles (where no direction around the axis exists).
 */
export function windAt(p: PlanetDef, pos: Vector3, time: number, out = new Vector3()): Vector3 {
  const a = p.atmosphere;
  if (!a || !a.wind || a.wind <= 0) return out.set(0, 0, 0);
  const r = pos.length();
  if (r < 1e-6) return out.set(0, 0, 0);
  const alt = r - p.radius - (p.seaLevel ?? 0);
  if (alt > a.top) return out.set(0, 0, 0);
  up.copy(pos).divideScalar(r);
  // the direction the surface moves: the spin axis crossed with up (a backwards planet turns it around)
  // the rotation vector itself (axis times rate), so a backwards planet turns the wind around with it
  if (p.spin && p.spin.w.lengthSq() > 1e-12) axis.copy(p.spin.w).normalize();
  else axis.set(0, 1, 0);
  zonal.crossVectors(axis, up);
  const zl = zonal.length();
  if (zl < 1e-4) return out.set(0, 0, 0);
  zonal.divideScalar(zl);
  mer.crossVectors(up, zonal).normalize();
  const f = fieldsOf(p);
  const sinLat = Math.max(-1, Math.min(1, up.dot(axis)));
  const lat = Math.asin(sinLat);
  // alternating jets, wandering a little so no band is a perfect ring
  const band = 0.15 + 0.85 * Math.cos(BANDS * 2 * lat + 0.3 * f.a(up.x * 1.7, up.y * 1.7, up.z * 1.7));
  const speed = a.wind * heightFactor(alt, a.jetHeight ? a.jetHeight / JET : a.top) * (1 + 0.3 * f.g(time * 0.05, alt * 0.0015, 2.1));
  const drift = 0.14 * f.a(up.z * 2.3 + time * 0.01, up.x * 2.3, up.y * 2.3);
  return out.copy(zonal).multiplyScalar(band * speed).addScaledVector(mer, drift * speed);
}
