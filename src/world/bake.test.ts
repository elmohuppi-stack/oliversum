import { describe, expect, it } from 'vitest';
import { Color, SRGBColorSpace } from 'three';
import { kiesel, gruenhafen } from '../systems/standard';
import { bakeRes, bakeStrip, cubeDir, cubeTexel } from './bake';

describe('far look baking', () => {
  it('finds the texel of every texel direction again, on every face', () => {
    const res = 64;
    for (let f = 0; f < 6; f++) {
      for (const [x, y] of [[0, 0], [5, 60], [31, 32], [63, 63], [40, 7]]) {
        const d = cubeDir(f, ((x + 0.5) / res) * 2 - 1, ((y + 0.5) / res) * 2 - 1);
        expect(cubeTexel(d, res)).toEqual({ f, x, y });
      }
    }
  });

  it('follows the WebGL cube map faces: +X, -X, +Y, -Y, +Z, -Z in the middle', () => {
    const mid = [cubeDir(0, 0, 0), cubeDir(1, 0, 0), cubeDir(2, 0, 0), cubeDir(3, 0, 0), cubeDir(4, 0, 0), cubeDir(5, 0, 0)];
    expect(mid.map((d) => [d.x, d.y, d.z].map((v) => Math.round(v) + 0))).toEqual([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]);
    // +X: s grows towards -z, t grows towards -y (the WebGL table)
    expect(cubeDir(0, 0.5, 0).z).toBeLessThan(0);
    expect(cubeDir(0, 0, 0.5).y).toBeLessThan(0);
  });

  it('chooses about 4 m per texel on big planets, fewer texels on small bodies', () => {
    expect(bakeRes(2600)).toBe(1024);
    expect(bakeRes(550)).toBe(256);
    expect(bakeRes(300)).toBe(128);
    expect(bakeRes(20)).toBe(64);
  });

  it('bakes the colour the terrain mesh shows and an upward normal', () => {
    const p = kiesel(), res = 64;
    const s = bakeStrip(p, 2, res, 30, 34);
    const o = (1 * res + 20) * 4;
    const d = cubeDir(2, ((20 + 0.5) / res) * 2 - 1, ((31 + 0.5) / res) * 2 - 1);
    const n = [s.normal[o], s.normal[o + 1], s.normal[o + 2]].map((v) => v / 255 * 2 - 1);
    expect(n[0] * d.x + n[1] * d.y + n[2] * d.z).toBeGreaterThan(0.3);
    const slope = 1 - Math.max(0, Math.min(1, n[0] * d.x + n[1] * d.y + n[2] * d.z));
    const c = p.color(d, p.height(d), slope);
    const want = new Color().setRGB(c[0], c[1], c[2], SRGBColorSpace).offsetHSL(0, -0.12, -0.04);
    const got = new Color().setRGB(s.color[o] / 255, s.color[o + 1] / 255, s.color[o + 2] / 255, SRGBColorSpace);
    expect(got.r).toBeCloseTo(want.r, 1);
    expect(got.g).toBeCloseTo(want.g, 1);
    expect(got.b).toBeCloseTo(want.b, 1);
    expect(s.color[o + 3]).toBe(255);
  });

  it('marks the sea with alpha 0 and a flat normal', () => {
    const p = gruenhafen(), res = 32;
    let wet = 0;
    for (let f = 0; f < 6; f++) {
      const s = bakeStrip(p, f, res, 0, res);
      for (let i = 0; i < res * res; i++) {
        if (s.color[i * 4 + 3] !== 0) continue;
        wet++;
        const y = Math.floor(i / res), x = i % res;
        const d = cubeDir(f, ((x + 0.5) / res) * 2 - 1, ((y + 0.5) / res) * 2 - 1);
        expect(p.height(d)).toBeLessThan(p.seaLevel!);
        const n = [s.normal[i * 4], s.normal[i * 4 + 1], s.normal[i * 4 + 2]].map((v) => v / 255 * 2 - 1);
        expect(n[0] * d.x + n[1] * d.y + n[2] * d.z).toBeGreaterThan(0.99);
      }
    }
    expect(wet).toBeGreaterThan(100);
  });
});
