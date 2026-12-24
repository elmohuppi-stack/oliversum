import { describe, expect, it } from 'vitest';
import { checkSystem } from './check';
import { cloneSystem } from './data';
import { SIZE_SCALE, standardData, STANDARD, type PlanetSize } from './standard';

describe('checking a system', () => {
  it('finds no error in the standard system at any size', () => {
    for (const size of Object.keys(SIZE_SCALE) as PlanetSize[]) {
      const r = checkSystem(standardData(size));
      expect(r.problems.filter((p) => p.level === 'error'), size).toEqual([]);
      expect(r.ok).toBe(true);
    }
    // six sizes of about 3.5 s each
  }, 90_000);

  it('works out the numbers from plan.md (Groß, without losses)', () => {
    const r = checkSystem(standardData('gross'));
    const by = (id: string) => r.derived.find((d) => d.id === id)!;
    expect(by('home').vOrbit).toBeCloseTo(159.7, 0);
    expect(by('home').vEscape).toBeCloseTo(225.9, 0);
    expect(by('home').hohmannDv).toBeNull();
    expect(by('duene').hohmannDv!).toBeGreaterThan(405);
    expect(by('duene').hohmannDv!).toBeLessThan(425);
    expect(by('duene').hohmannTime! / 60).toBeCloseTo(36.5, 0);
    expect(by('home').seaShare).toBeGreaterThan(0.1);
    expect(by('frost').seaShare).toBe(0);
  });

  it('works out the numbers at the size "Kopernikus", the standard (plan.md, without losses)', () => {
    const r = checkSystem(standardData('kopernikus'));
    const by = (id: string) => r.derived.find((d) => d.id === id)!;
    expect(by('home').radius).toBeCloseTo(6350, 0);
    expect(by('home').vOrbit).toBeCloseTo(249.6, 0);
    expect(by('home').vEscape).toBeCloseTo(353, 0);
    expect(by('duene').hohmannDv!).toBeGreaterThan(640);
    expect(by('duene').hohmannDv!).toBeLessThan(652);
    expect(by('frost').hohmannDv!).toBeCloseTo(646, -1);
    expect(by('glut').hohmannDv!).toBeCloseTo(705, -1);
    expect(by('duene').hohmannTime! / 60).toBeCloseTo(57, 0);
  });

  it('warns about low gravity, but builds', () => {
    const r = checkSystem(standardData('gross'));
    expect(r.problems.some((p) => p.level === 'warning' && p.body === 'frost')).toBe(true);
  });

  it('refuses a system without a base, or with two', () => {
    const none = cloneSystem(STANDARD);
    none.bodies[0].base = false;
    expect(checkSystem(none).ok).toBe(false);
    const two = cloneSystem(STANDARD);
    two.bodies[1].base = true;
    expect(checkSystem(two).ok).toBe(false);
  });

  it('refuses a planet in the sun, one that cannot hold an orbit, and two that collide', () => {
    const inSun = cloneSystem(STANDARD);
    inSun.bodies[1].orbit.a = 6000;
    expect(checkSystem(inSun).problems.some((p) => p.level === 'error' && p.body === 'glut')).toBe(true);

    const weak = cloneSystem(STANDARD);
    weak.bodies[3].g = 0.01;
    expect(checkSystem(weak).problems.some((p) => p.level === 'error' && p.body === 'frost')).toBe(true);

    const crash = cloneSystem(STANDARD);
    crash.bodies[2].orbit.a = crash.bodies[3].orbit.a + 1000;
    expect(checkSystem(crash).ok).toBe(false);
  }, 120_000); // the check runs the whole system's orbits: about 35 s, more under load

  it('refuses a planet without a place to land, and duplicate ids', () => {
    const drowned = cloneSystem(STANDARD);
    drowned.bodies[0].seaLevel = 5000;
    expect(checkSystem(drowned).problems.some((p) => p.level === 'error' && p.body === 'home')).toBe(true);

    const dup = cloneSystem(STANDARD);
    dup.bodies[2].id = 'glut';
    expect(checkSystem(dup).ok).toBe(false);
  });
});
