import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { standardSystem } from '../systems/standard';
import { MOON_HOVER, toMoonOrbit } from './reach';

describe('Weg von der Bahn zum Mondorbit', () => {
  const sys = standardSystem('welt2');
  const home = sys.bodies[0].def;
  const k = sys.bodies.find((b) => b.def.id === 'kiesel')!;
  const moon = { gm: k.def.gm, radius: k.def.radius, a: (k.orbit as { a: number }).a };

  it('ein Kreisorbit in 40 km Höhe: der Übergang kostet etwa das, was der Testpilot gemessen hat (178 m/s)', () => {
    const r = home.radius + 40e3;
    const v = Math.sqrt(home.gm / r);
    const w = toMoonOrbit(new Vector3(r, 0, 0), new Vector3(0, v, 0), home.gm, moon);
    expect(w.transfer).toBeGreaterThan(170);
    expect(w.transfer).toBeLessThan(186);
    expect(w.capture).toBeGreaterThan(0);
    expect(w.total).toBeCloseTo(w.transfer + w.capture, 6);
  });

  it('ohne Ankunftsgeschwindigkeit wird nur das Einfangen gebremst, und der Orbit liegt MOON_HOVER über dem Boden', () => {
    const rc = moon.radius + MOON_HOVER;
    const exact = Math.sqrt(moon.gm / rc) * (Math.SQRT2 - 1);
    expect(exact).toBeGreaterThan(0);
    // a moon at the planet's distance-less zero speed case: the capture from rest at infinity is the escape-to-orbit difference
    const w = toMoonOrbit(new Vector3(home.radius + 1e6, 0, 0), new Vector3(0, Math.sqrt(home.gm / (home.radius + 1e6)), 0), home.gm, { ...moon, a: home.radius + 1e6 });
    expect(w.vInf).toBeLessThan(1);
    expect(w.capture).toBeCloseTo(exact, 0);
  });
});
