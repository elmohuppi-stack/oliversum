import { Vector3, type Mesh } from 'three';
import { describe, expect, it } from 'vitest';
import { gruenhafen } from '../systems/standard';
import { Terrain } from './terrain';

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
});
