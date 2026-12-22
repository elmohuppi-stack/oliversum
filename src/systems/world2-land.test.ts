// Newtons Gelände gegen das Weltblatt (Roadmap 1.2, 22.12.2026): Berge, Meer und Hydratgrenze in echten Metern, nicht mit dem Planeten
// mitgewachsen. Gezählt auf 40 000 gleichmäßig verteilten Punkten.
import { describe, expect, it } from 'vitest';
import { airPressure } from '../physics/gravity';
import { airTemperature } from '../physics/sound';
import { SET, dayFromDepth, hydrateTemp } from '../world/sheet2';
import type { PlanetDef } from '../world/types';
import { standardSystem } from './standard';

const home = standardSystem('welt2').bodies[0].def;

function heights(p: PlanetDef, n = 40000): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963229728653;
    out.push(p.height({ x: r * Math.cos(a), y, z: r * Math.sin(a) }) - (p.seaLevel ?? 0));
  }
  return out;
}

describe('Newtons Gelände gegen das Weltblatt', () => {
  const h = heights(home), sea = h.filter((x) => x < 0);

  it('Flächenregel: höchstens 3 % der Kugel liegen über 350 m', () => {
    const share = h.filter((x) => x > SET.high.above).length / h.length;
    expect(share).toBeLessThanOrEqual(SET.high.share);
    expect(share).toBeGreaterThan(0.005); // Berge gibt es trotzdem
  });

  it('die höchsten Gipfel sind 1,5–2,3 km hoch', () => {
    const top = Math.max(...h);
    expect(top).toBeGreaterThan(SET.peak[0]);
    expect(top).toBeLessThan(SET.peak[1]);
  });

  it('das Meer bedeckt 30–70 %, ist im Mittel 180–400 m tief und passt damit zum Tag von 4–6 h', () => {
    const share = sea.length / h.length, depth = -sea.reduce((a, b) => a + b, 0) / sea.length;
    expect(share).toBeGreaterThan(SET.seaShare[0]);
    expect(share).toBeLessThan(SET.seaShare[1]);
    expect(depth).toBeGreaterThan(SET.seaDepth[0]);
    expect(depth).toBeLessThan(SET.seaDepth[1]);
    expect(dayFromDepth(depth)).toBeGreaterThan(SET.dayH[0]);
    expect(dayFromDepth(depth)).toBeLessThan(SET.dayH[1]);
  });

  it('das Raumfahrtzentrum liegt warm und tief, unter der Hydratgrenze; die Gipfel liegen darüber', () => {
    const hydrate = (z: number) => airTemperature(home, z) < hydrateTemp(airPressure(home, z) / 1e5);
    expect(home.padHeight).toBeGreaterThan(5);
    expect(home.padHeight).toBeLessThan(150);
    expect(hydrate(home.padHeight)).toBe(false);
    expect(hydrate(SET.high.above)).toBe(false);
    expect(hydrate(700)).toBe(true);
  });

  it('vom Raumfahrtzentrum sieht man einen Berg über 1 km (die erste Messung, Roadmap 3.2)', () => {
    const p = home.pad, len = Math.hypot(p.x, p.z), e = [-p.z / len, 0, p.x / len];
    const q = [p.y * e[2] - p.z * e[1], p.z * e[0] - p.x * e[2], p.x * e[1] - p.y * e[0]];
    let best = 0;
    for (let s = 5000; s <= 14000; s += 500) for (let a = 0; a < 360; a += 3) {
      const t = s / home.radius, c = Math.cos((a * Math.PI) / 180), n = Math.sin((a * Math.PI) / 180);
      const at = [p.x, p.y, p.z].map((x, i) => x * Math.cos(t) + (e[i] * c + q[i] * n) * Math.sin(t));
      const z = home.height({ x: at[0], y: at[1], z: at[2] });
      // how far it stands over the horizontal at the pad: the globe drops by s²/2R
      best = Math.max(best, z > 1000 ? z - home.padHeight - (s * s) / (2 * home.radius) : 0);
    }
    expect(best).toBeGreaterThan(300);
  });

  it('die alten Größen wachsen weiter mit (Kopernikus unverändert): dort gibt es kein eigenes Gelände', () => {
    expect(standardSystem('kopernikus').bodies[0].def.land).toBeUndefined();
    expect(home.land! / (6350 / 2600)).toBeCloseTo(1, 9);
  });
});
