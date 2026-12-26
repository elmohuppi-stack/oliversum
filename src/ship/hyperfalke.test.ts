// Der Hyper-Falke (19.12.2026): 7 km/s Delta-v, größer als der Falke, eigene Art von Fahrzeug.
import { describe, expect, it } from 'vitest';
import { deltaV } from './fuel';
import { buildHyperfalke, collisionOf } from './falke-model';
import { FALKE, HYPERFALKE, isFalkeClass, specOf, VEHICLES } from './spec';

describe('Hyper-Falke', () => {
  it('hat 7 km/s mit dem Raketenantrieb bei vollem Tank', () => {
    const dv = deltaV(HYPERFALKE, HYPERFALKE.fuelMass);
    expect(dv).toBeGreaterThan(6950);
    expect(dv).toBeLessThan(7100);
    expect(dv).toBeGreaterThan(2 * deltaV(FALKE, FALKE.fuelMass));
  });

  it('ist eine Art von Falke, ist wählbar und wird als eigene Art gespeichert', () => {
    expect(isFalkeClass(HYPERFALKE.kind)).toBe(true);
    expect(isFalkeClass('auto')).toBe(false);
    expect(specOf('hyperfalke')).toBe(HYPERFALKE);
    expect(Object.keys(VEHICLES)).toContain('hyperfalke');
  });

  it('ist ein Viertel länger und breiter, die Maße folgen dem Modell', () => {
    expect(HYPERFALKE.groundOffset).toBeCloseTo(FALKE.groundOffset * 1.25, 6);
    expect(HYPERFALKE.hullPoints[0].z).toBeCloseTo(FALKE.hullPoints[0].z * 1.25, 6);
    const small = collisionOf(), big = collisionOf(buildHyperfalke());
    const extent = (a: Float32Array) => { let m = 0; for (let i = 2; i < a.length; i += 3) m = Math.max(m, Math.abs(a[i])); return m; };
    // the model is the Falke's rig times 1.25 plus a nose spike and tank pods: at least as long as the scaled Falke
    expect(extent(big.fixed)).toBeGreaterThanOrEqual(extent(small.fixed) * 1.25 - 1e-3);
  });

  it('die Flügel sind im Verhältnis zur Masse kleiner: k ist kleiner als beim Falken', () => {
    expect(HYPERFALKE.aero.k).toBeLessThan(FALKE.aero.k);
  });
});
