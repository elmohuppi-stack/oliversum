// The cloud deck's density field (8.12.2026, plan 13.12): bands along the jets, broken up, about half the sky.
import { describe, expect, it } from 'vitest';
import { cloudField } from './clouds';

const W = 128, H = 64;

describe('cloud deck', () => {
  it('covers about half the sky, the veil much less, and stays in 0..1', () => {
    const f = cloudField(7, W, H);
    let cover = 0;
    for (const v of f) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
      if (v > 0.5) cover++;
    }
    const share = cover / f.length;
    expect(share).toBeGreaterThan(0.3);
    expect(share).toBeLessThan(0.8);
    // the thin veil above covers far less
    const veil = cloudField(7, W, H, 'veil');
    let vc = 0;
    for (const v of veil) if (v > 0.5) vc++;
    const vshare = vc / veil.length;
    expect(vshare).toBeGreaterThan(0.02);
    expect(vshare).toBeLessThan(share * 0.7);
  });

  it('has bands: the row averages rise and fall with latitude', () => {
    const f = cloudField(7, W, H, 'deck');
    const rows: number[] = [];
    for (let j = 0; j < H; j++) {
      let s = 0;
      for (let i = 0; i < W; i++) s += f[j * W + i];
      rows.push(s / W);
    }
    const mean = rows.reduce((a, b) => a + b, 0) / H;
    let bands = 0;
    for (let j = 1; j < H; j++) {
      const before = rows[j - 1] - mean, now = rows[j] - mean;
      if (Math.sign(before) !== Math.sign(now) && Math.abs(now) > 0.01) bands++;
    }
    expect(bands).toBeGreaterThanOrEqual(2);
  });

  it('is the same on every start and different between bodies', () => {
    const a = cloudField(7, 32, 16), b = cloudField(7, 32, 16), c = cloudField(8, 32, 16);
    expect(Array.from(a)).toEqual(Array.from(b));
    expect(Array.from(a)).not.toEqual(Array.from(c));
  });
  it('has a low water layer: finer and patchier than the heavy deck', () => {
    const water = cloudField(7, 128, 64, 'water');
    const deck = cloudField(7, 128, 64, 'deck');
    const cover = (f: Float32Array) => f.reduce((s, v) => s + (v > 0.5 ? 1 : 0), 0) / f.length;
    const edges = (f: Float32Array) => { let e = 0; for (let i = 1; i < f.length; i++) if ((f[i] > 0.5) !== (f[i - 1] > 0.5)) e++; return e; };
    expect(cover(water)).toBeGreaterThan(0.15);
    expect(cover(water)).toBeLessThan(0.8);
    // finer: more cloud edges than the thick deck, because the water clouds break up more
    expect(edges(water)).toBeGreaterThan(edges(deck));
    // and deterministic like the others
    expect(Array.from(cloudField(7, 128, 64, 'water'))).toEqual(Array.from(water));
  });
});
