// The standard system must stay exactly the same world while it moves from code to data.
// This test compares it with a snapshot taken from the hand-written recipes (7.12.2026).
// Grünhafen was taken again on purpose on 7.12.2026 (0.6.6: new mountains and colours); the other planets
// did not change. The size "test" was added on 8.12.2026; the five other sizes stayed the same. Also on
// 8.12.2026 Glutstein, Dünenkamm and Frostkern moved out (spheres of influence must not overlap) and the
// last two got landing stations: only orbits, spheres and pads changed, the ground stayed. In 0.6.20 Grünhafen
// got 9.81 m/s² instead of 9: only g, gm and the spheres changed (and "test" is called "kopernikus"). In 0.6.43
// the spaceport on Grünhafen was turned 45° clockwise: only its runway and the ground along it changed, and
// only on the home planet (the other bodies did not). In 0.6.48 the air got wind (atmosphere.wind): only that
// key was added, heights, colours and pads stayed exactly the same. In 0.6.49 the air of Glutstein and
// Dünenkamm became what physics allows (almost none: scale height, drag, top, wind) and Grünhafen got a
// thicker visible rim (scale 1.13 -> 1.30): only the atmospheres changed, no ground.
// On 22.12.2026 Newton (welt2) got its own land and climate: only its home planet changed, every other size stayed exactly the same.
// To take the snapshot again: SNAPSHOT_WRITE=1 npx vitest run src/systems/snapshot.test.ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { randDir, rng } from '../world/noise';
import { SIZE_SCALE, standardSystem, type PlanetSize } from './standard';

const FILE = new URL('./__snapshots__/standard-world.json', import.meta.url);
const SAMPLES = 300;

function capture() {
  const out: Record<string, unknown> = {};
  for (const size of Object.keys(SIZE_SCALE) as PlanetSize[]) {
    const sys = standardSystem(size);
    const sun = sys.sun.def;
    // the planets only: moons, the comet and the belt came later (7.12.2026, 8.12.2026) and must not change them
    const planets = sys.bodies.filter((b) => b.parent === sys.sun && b.def.archetype !== 'komet' && b.def.archetype !== 'brocken').map((b) => {
      const p = b.def;
      const r = rng(4242);
      const dirs = Array.from({ length: SAMPLES }, () => randDir(r));
      return {
        id: p.id, name: p.name, kind: p.kind, radius: p.radius, g: p.g, gm: p.gm, seaLevel: p.seaLevel, liquid: p.liquid,
        soi: p.soi, atmosphere: p.atmosphere, pad: p.pad, padHeight: p.padHeight, padRadius: p.padRadius, padTop: p.padTop,
        runway: p.runway, orbit: { a: b.orbit!.a, phase: b.orbit!.phase, n: b.orbit!.n },
        height: dirs.map((d) => p.height(d)),
        forest: dirs.map((d) => p.forest(d)),
        color: dirs.map((d, i) => p.color(d, p.height(d), (i % 7) / 6)),
      };
    });
    out[size] = { scale: sys.scale, sun: { radius: sun.radius, g: sun.g, gm: sun.gm }, planets };
  }
  return JSON.parse(JSON.stringify(out));
}

/** equal up to rounding: numbers within 1e-9 relative, everything else exactly */
function same(a: unknown, b: unknown, path: string): string | null {
  if (typeof a === 'number' && typeof b === 'number') {
    return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)) ? null : `${path}: ${a} ≠ ${b}`;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return `${path}: length ${a.length} ≠ ${b.length}`;
    for (let i = 0; i < a.length; i++) {
      const e = same(a[i], b[i], `${path}[${i}]`);
      if (e) return e;
    }
    return null;
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    if (ka.join() !== kb.join()) return `${path}: keys ${ka.join()} ≠ ${kb.join()}`;
    for (const k of ka) {
      const e = same((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}.${k}`);
      if (e) return e;
    }
    return null;
  }
  return a === b ? null : `${path}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`;
}

describe('standard system', () => {
  it('is the same world as the snapshot, at every size', () => {
    const now = capture();
    if (process.env.SNAPSHOT_WRITE || !existsSync(FILE)) {
      writeFileSync(FILE, JSON.stringify(now));
      return;
    }
    const then = JSON.parse(readFileSync(FILE, 'utf8'));
    expect(same(then, now, 'world')).toBeNull();
  });
});
