import { describe, expect, it } from 'vitest';
import { gruenhafen } from '../systems/standard';
import { normalize, simplex3 } from '../world/noise';
import { relief, slopeAt } from './relief';

describe("Grünhafen's mountains", () => {
  const r = relief(gruenhafen(), 12000);

  it('are no walls: almost nothing steeper than 50°', () => {
    expect(r.over50).toBeLessThan(0.01);
    expect(r.s99).toBeLessThan(50);
  });

  it('are no hills either: real peaks, and a good share of rugged ground', () => {
    expect(r.hMax).toBeGreaterThan(200);
    expect(r.h99).toBeGreaterThan(150);
    expect(r.over30).toBeGreaterThan(0.05);
  });

  it('leave most of the land open and low enough to fly over', () => {
    expect(r.land).toBeGreaterThan(0.6);
    expect(r.s50).toBeLessThan(15);
  });

  it('measures slope as the real angle', () => {
    const flat = { ...gruenhafen(), height: () => 0 };
    expect(slopeAt(flat, normalize(1, 2, 3))).toBeCloseTo(0, 5);
    const ramp = { ...flat, height: (d: { x: number }) => d.x * flat.radius };
    expect(slopeAt(ramp, normalize(0.01, 1, 0))).toBeGreaterThan(40);
  });

  it('cost little to compute (the terrain needs millions of heights)', () => {
    // measured against one noise value in the same run, so a busy machine does not matter; the fastest of
    // three runs is taken for each, since a hitch (GC, another program) only ever makes one run slower
    const p = gruenhafen(), n = simplex3(1), N = 20000;
    const dirs = Array.from({ length: N }, (_, i) => normalize(Math.sin(i), Math.cos(i * 1.3), Math.sin(i * 0.7)));
    const time = (f: () => void) => {
      let best = Infinity;
      for (let r = 0; r < 3; r++) {
        const t0 = performance.now();
        f();
        best = Math.min(best, performance.now() - t0);
      }
      return best;
    };
    let s = 0;
    const tn = time(() => { for (const d of dirs) s += n(d.x * 3, d.y * 3, d.z * 3); });
    const th = time(() => { for (const d of dirs) s += p.height(d); });
    expect(s).not.toBeNaN();
    // about 25 noise values make one height
    expect(th / tn).toBeLessThan(60);
  });
});
