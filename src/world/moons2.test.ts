// Grünhafens Monde (Roadmap 1.4b): die Zahlen aus MOONS stehen zu den Entscheidungen des Spielers und zu den
// Grenzen der Bahnen im Verhältnis zur Synchronbahn und zum Hill-Radius.
import { describe, expect, it } from 'vitest';
import { hillRadius, moon, planet, SET, soiHome, synchronousRadius } from './sheet2';

describe('Grünhafens Monde', () => {
  const hill = hillRadius(planet().M, 1);
  const k = moon('kiesel'), g = moon('gross'), c = moon('klein');

  it('der große Mond ist höchstens halb so groß wie der Planet, nicht Pluto–Charon', () => {
    expect(g.R).toBeLessThanOrEqual(32e3);
    expect(g.radiusRatio).toBeLessThan(0.5);
    expect(g.massRatio).toBeLessThan(0.05); // Charon hat 12 % der Masse von Pluto
  });

  it('Kiesel ist kleiner als der große Mond und liegt innerhalb der Synchronbahn für jeden Tag von 4–6 h', () => {
    expect(k.R).toBeLessThan(g.R);
    for (const h of SET.dayH) expect(k.a).toBeLessThan(synchronousRadius(h));
  });

  it('der große Mond liegt zwischen 3 000 und 4 600 km und innerhalb der halben Hill-Sphäre', () => {
    expect(g.a).toBeGreaterThanOrEqual(3.0e6);
    expect(g.a).toBeLessThanOrEqual(4.6e6);
    expect(g.a).toBeLessThan(0.5 * hill);
  });

  it('Kiesel und der große Mond sind weit genug getrennt (≥ 5 gegenseitige Hill-Radien)', () => {
    const mutual = Math.cbrt((k.mass + g.mass) / (3 * planet().M)) * ((k.a + g.a) / 2);
    expect((g.a - k.a) / mutual).toBeGreaterThan(5);
  });

  it('der dritte Mond ist winzig, rückläufig und bleibt in seiner ganzen Bahn unter 0,9 Hill-Radien', () => {
    expect(c.R).toBeLessThanOrEqual(1e3);
    expect(c.incDeg).toBeGreaterThan(90);
    expect(c.apoapsis).toBeLessThan(0.9 * hill);
    expect(c.periapsis).toBeGreaterThan(g.apoapsis * 1.2);
  });

  it('alle drei Bahnen liegen innerhalb der Einflusssphäre von Grünhafen (das Spiel rechnet nur dort)', () => {
    for (const m of [k, g, c]) expect(m.apoapsis).toBeLessThan(soiHome());
  });

  it('auf dem dritten Mond kommt ein Astronaut mit dem Rückstoßgerät in die Bahn (Fluchtgeschwindigkeit ≤ 15 m/s)', () => {
    expect(c.vEsc).toBeLessThan(15);
  });
});
