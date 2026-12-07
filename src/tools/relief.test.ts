import { describe, expect, it } from 'vitest';
import { gruenhafen } from '../systems/standard';
import { normalize } from '../world/noise';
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
    const p = gruenhafen();
    const t0 = performance.now();
    let s = 0;
    for (let i = 0; i < 20000; i++) s += p.height(normalize(Math.sin(i), Math.cos(i * 1.3), Math.sin(i * 0.7)));
    expect(s).not.toBeNaN();
    // about 3 µs on a laptop; generous for slow test machines
    expect((performance.now() - t0) / 20000).toBeLessThan(15e-3);
  });
});
