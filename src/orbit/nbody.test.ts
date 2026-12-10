// The N-body stability lab (9.12.2026, plan 13.22). The short tests check the integrator itself; the experiment
// runs with `STAB=1 npx vitest run src/orbit/nbody.test.ts` and compares the configurations; the six-planet
// scan of the water planet (13.23) with `WASSER=1`.
//
// The finding of the first runs (printed below): the SPACING alone does not save the system. Even 3.5 mutual
// Hill radii breaks up within ten outer orbits, because the planets weigh 12 % of their star - the Hill
// criterion assumes m << M. What saves it is the mass ratio: ten times lighter planets keep the CURRENT orbits
// calmer than 3.5 does with the real masses.
import { describe, expect, it } from 'vitest';
import { elements, energy, initialSystem, periodOf, run, step, type Planet } from './nbody';

const SUN = 5.034e16;
const GROSS = 2.4423;
const mass = [7.573e14, 5.927e15, 2.145e15, 1.033e15, 2.574e15];
const name = ['Glutstein', 'Grünhafen', 'Dünenkamm', 'Frostkern', 'Ringfels'];
// the orbits in the plan's data (Groß): today, the 2.5 design of 13.22, and the theoretical 3.5 limit
const today = [18000, 42000, 88000, 148000, 300000].map((a) => a * GROSS);
const d25 = [16000, 42000, 118300, 254200, 546200].map((a) => a * GROSS);
const d35 = [9870, 42000, 204500, 586700, 1778700].map((a) => a * GROSS);
const make = (a: number[], massScale = 1): Planet[] =>
  a.map((x, i) => ({ name: name[i], mass: mass[i] * massScale, a: x, phase: i * 1.3, inc: i * 0.01 }));

describe('n-body lab', () => {
  it('keeps a circular orbit circular, and the energy honest', () => {
    const s = initialSystem(SUN, [{ name: 'home', mass: 5.927e15, a: 102577 }]);
    const e0 = energy(s);
    const dt = periodOf(102577, SUN) / 400;
    for (let i = 0; i < 2000; i++) step(s, dt);
    const el = elements(s, 1);
    expect(el.e).toBeLessThan(1e-3); // a leapfrog's own error, not the world's
    expect(Math.abs(el.a / 102577 - 1)).toBeLessThan(1e-6);
    expect(Math.abs(energy(s) / e0 - 1)).toBeLessThan(1e-4);
  });

  it('the spacing alone does not save it, the mass ratio does', () => {
    const real = run(SUN, make(d35), { orbits: 10, sampleEvery: 5 });
    const design = run(SUN, make(d25), { orbits: 10, sampleEvery: 5 });
    const light = run(SUN, make(today, 0.02), { orbits: 10, sampleEvery: 5 });
    console.log(`  Abstand 3,5 / echte Massen:  max e ${real.maxE.map((x) => x.toFixed(2)).join('  ')}`);
    console.log(`  Abstand 2,5 / echte Massen:  max e ${design.maxE.map((x) => x.toFixed(2)).join('  ')}`);
    console.log(`  heutige Bahnen / Masse x0,02: max e ${light.maxE.map((x) => x.toFixed(3)).join('  ')}`);
    expect(real.energyDrift).toBeLessThan(1e-3); // the integrator is fine in both ...
    expect(light.energyDrift).toBeLessThan(1e-3);
    expect(Math.max(...real.maxE)).toBeGreaterThan(1); // ... so the break-up at 3.5 is real
    expect(Math.max(...light.maxE)).toBeLessThan(0.15); // and the light system stays calm on the tight orbits
  });
  it('long run with the recommended Ringfels x2 (STAB=1, or STAB=<orbits>)', () => {
    const n = process.env.STAB;
    if (!n) return;
    const orbits = Number(n) > 1 ? Number(n) : 10000;
    const sun = 5.034e16 * 50;
    const a = [44000, 102577, 214900, 361500, 732000].map((x) => x * 50 ** (1 / 3));
    const planets: Planet[] = a.map((x, i) => ({ name: name[i], mass: i === 4 ? mass[i] * 2 : mass[i], a: x, phase: i * 1.3, inc: i * 0.01 }));
    const t0 = Date.now();
    const r = run(sun, planets, { orbits, sampleEvery: Math.max(1, orbits / 20), threshold: 0.1 });
    console.log(`STAB ${orbits} Umlaeufe, ${r.steps.toExponential(2)} Schritte, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    for (const t of r.trace) console.log(`  ${String(t.orbit).padStart(8)}: ${t.e.map((x) => x.toFixed(4)).join(' ')}`);
    console.log('maxE', r.maxE.map((x) => x.toFixed(4)).join(' '), '| cross', JSON.stringify(r.crossAt), '| Energie', r.energyDrift.toExponential(1));
    expect(Math.max(...r.maxE)).toBeLessThan(0.1);
  }, 3_600_000);

  // The water planet of 13.23: six planets, sun x100, the outer body twice Grünhafen mass. Run with
  // `WASSER=1 npx vitest run src/orbit/nbody.test.ts`. It is the scan that gave the two rules: Delta >= 3.5
  // mutual Hill radii, and the period ratio at least 5 % away from a small number - at 1.96 (the 2:1
  // resonance) the system breaks up, at 1.84 and 2.12 it does not.
  it('water planet scan (WASSER=1)', () => {
    if (!process.env.WASSER) return;
    const sun = 5.034e16 * 100;
    const planetMass = [7.573e14, 5.927e15, 3.35e15, 1.5e15, 5.15e15];
    const a = [44000, 102577, 214900, 361500, 732000].map((x) => x * 100 ** (1 / 3));
    const base: Planet[] = a.map((x, i) => ({ name: name[i], mass: planetMass[i], a: x, phase: i * 1.3, inc: i > 1 && i < 4 ? 0.03 : 0 }));
    const mw = 2 * 5.927e15; // twice Grünhafen, the point of the doubling
    for (const d of [4.6e6, 4.9e6, 5.1e6, 5.32e6, 5.6e6, 5.99e6, 6.4e6]) {
      const rh = ((d + a[4]) / 2) * ((mw + planetMass[4]) / (3 * sun)) ** (1 / 3);
      const ratio = (d / a[4]) ** 1.5;
      const r = run(sun, [...base, { name: 'Wasserplanet', mass: mw, a: d, phase: 0.4 }], { orbits: 3000, sampleEvery: 5 });
      const bad = r.crossAt.some((c) => c !== null);
      console.log(`  ${(d / 1e6).toFixed(2)} Mio km: D/R_H ${((d - a[4]) / rh).toFixed(1)}, P-Verh ${ratio.toFixed(2)}, max e ${Math.max(...r.maxE).toFixed(3)} ${bad ? 'KREUZUNG' : 'ok'}`);
      expect(r.energyDrift).toBeLessThan(1e-4); // the integrator, not the world
      if (Math.abs(ratio - 2) < 0.1) expect(bad).toBe(true); // the 2:1 resonance is the one trap
      else expect(Math.max(...r.maxE)).toBeLessThan(0.15);
    }
  }, 3_600_000);
});
