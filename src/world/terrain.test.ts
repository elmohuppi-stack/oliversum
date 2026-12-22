import { Vector3, type Mesh } from 'three';
import { describe, expect, it } from 'vitest';
import { gruenhafen } from '../systems/standard';
import { coarserAt, Terrain } from './terrain';

// heavy (thousands of heights per chunk): generous time when the whole suite runs on a busy machine
describe('terrain level of detail', { timeout: 90000 }, () => {
  const P = gruenhafen();
  const pad = new Vector3(P.pad.x, P.pad.y, P.pad.z).multiplyScalar(P.radius + P.padHeight + 5);

  it('is finest near the camera and splits less from far away', () => {
    const t = new Terrain(P);
    t.prebuild(pad);
    const near = t.stats();
    expect(near.finest).toBe(7);
    expect(near.queued).toBe(0);
    expect(near.visible).toBeLessThan(600);
    t.prebuild(pad.clone().setLength(P.radius + 20000));
    const far = t.stats();
    // from far away the coarsest chunks still split once, so the outline stays round
    expect(far.finest).toBe(1);
    expect(far.visible).toBe(24);
  });

  it('puts its vertices on the same heights the collision uses', () => {
    const t = new Terrain(P);
    t.prebuild(pad);
    const d = new Vector3();
    let checked = 0;
    for (const m of t.group.children as Mesh[]) {
      if (!m.visible) continue;
      const pos = m.geometry.attributes.position;
      for (let i = 0; i < 33 * 33; i += 97) {
        d.fromBufferAttribute(pos, i).add(m.position);
        const r = d.length();
        expect(Math.abs(r - P.radius - P.height(d.normalize()))).toBeLessThan(0.01);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('slides from the parent shape: whole morph lands on the parent mesh, small jumps without it', () => {
    const t = new Terrain(P);
    t.prebuild(pad);
    const a = new Vector3(), b = new Vector3(), o = new Vector3(), m = new Vector3();
    let odd = 0;
    for (const mesh of t.group.children as Mesh[]) {
      if (!mesh.visible) continue;
      const pos = mesh.geometry.attributes.position, mo = mesh.geometry.attributes.morph;
      // even vertices are the parent's own: they do not move
      expect(m.fromBufferAttribute(mo, 0).length()).toBe(0);
      expect(m.fromBufferAttribute(mo, 2 * 33 + 2).length()).toBe(0);
      // a vertex between two even ones goes exactly to their middle
      o.fromBufferAttribute(pos, 4 * 33 + 3);
      a.fromBufferAttribute(pos, 4 * 33 + 2);
      b.fromBufferAttribute(pos, 4 * 33 + 4);
      m.fromBufferAttribute(mo, 4 * 33 + 3);
      if (m.length() > 0) {
        expect(o.add(m).distanceTo(a.add(b).multiplyScalar(0.5))).toBeLessThan(1e-3);
        odd++;
      }
    }
    expect(odd).toBeGreaterThan(10);
    // without sliding a chunk would jump by several pixels on a 1080p screen (about 7 at the pad)
    const { popPx } = t.stats(1080 / 2 / Math.tan(Math.PI / 6));
    expect(popPx).toBeGreaterThan(0);
    expect(popPx).toBeLessThan(12);
  });
});

describe('fast flight', () => {
  it('in fast flight the finest levels are left out, with bands against switching to and fro', () => {
    expect(coarserAt(50, 0)).toBe(0);
    expect(coarserAt(110, 0)).toBe(0);
    expect(coarserAt(110, 1)).toBe(1);
    expect(coarserAt(150, 0)).toBe(1);
    expect(coarserAt(220, 1)).toBe(1);
    expect(coarserAt(220, 2)).toBe(2);
    expect(coarserAt(300, 0)).toBe(2);
    expect(coarserAt(0, 2)).toBe(0);
  });
});

describe('chunks from the workers', () => {
  it('a body rebuilt from the system data (as terrain.worker does) gives the very same chunk', async () => {
    const { standardSystem } = await import('../systems/standard');
    const { buildBody, sunDirOf } = await import('../systems/system');
    const { chunkData } = await import('./chunkData');
    const sys = standardSystem('kopernikus');
    const byId = new Map(sys.data.bodies.map((b) => [b.id, b]));
    for (const body of [sys.bodies[0], sys.bodies.find((b) => b.def.id === 'ring')!]) {
      const bd = byId.get(body.def.id)!;
      const again = buildBody(bd, sys.data.scale, sunDirOf(bd, byId));
      const spec = { face: 2, level: 6, u: 0.25, v: -0.5, size: 2 / 64, center: [1, 2, 3] as [number, number, number], edge: 100, parentCenter: [4, 5, 6] as [number, number, number], morphAt: 400 };
      const a = chunkData(body.def, spec), b = chunkData(again, spec);
      expect(b.pos).toEqual(a.pos);
      expect(b.col).toEqual(a.col);
      expect(b.morph).toEqual(a.morph);
      expect(b.idx).toEqual(a.idx);
    }
  });
});
