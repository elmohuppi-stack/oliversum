import { describe, expect, it } from 'vitest';
import { addBodies, bodyLockPaths, generate } from './generator';
import { buildSystem } from './system';
import { STANDARD } from './standard';

describe('generator', () => {
  it('makes the same system from the same seed, and another from another seed', () => {
    expect(generate({ seed: 7 }).data).toEqual(generate({ seed: 7 }).data);
    expect(generate({ seed: 8 }).data).not.toEqual(generate({ seed: 7 }).data);
  });

  it('turns the spaceport of the home planet (0 to 90° clockwise, in 7.5° steps)', () => {
    for (let seed = 1; seed <= 5; seed++) {
      const g = generate({ seed });
      const home = g.data.bodies.find((b) => b.base)!;
      const turn = home.spaceportTurn!;
      expect(turn, `seed ${seed}`).toBeLessThanOrEqual(0);
      expect(turn, `seed ${seed}`).toBeGreaterThanOrEqual(-Math.PI / 2 - 1e-9);
      const step = Math.PI / 24;
      expect(Math.round(turn / step) * step).toBeCloseTo(turn, 4);
      // the built system gets a runway from it
      const sys = buildSystem(g.data);
      const rw = sys.bodies.find((b) => b.def.id === home.id)!.def.runway!;
      expect(rw.length).toBeGreaterThan(0);
      expect(rw.turn).toBeLessThanOrEqual(0);
    }
  });

  it('makes working systems: 40 seeds, each passes the check, with one home planet', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const g = generate({ seed });
      expect(g.report.problems.filter((p) => p.level === 'error'), `seed ${seed}`).toEqual([]);
      expect(g.data.bodies.filter((b) => b.base).length).toBe(1);
      expect(g.data.bodies.length).toBeGreaterThanOrEqual(3);
      expect(new Set(g.data.bodies.map((b) => b.name)).size).toBe(g.data.bodies.length);
    }
  }, 300000);

  it('keeps locked values when it draws again', () => {
    const first = generate({ seed: 3 }).data;
    const b = first.bodies[1];
    const locks = new Set([`${b.id}.radius`, `${b.id}.orbit`, `${b.id}.type`, 'star.g']);
    const again = generate({ seed: 99, base: first, locks }).data;
    const b2 = again.bodies.find((x) => x.id === b.id)!;
    expect(b2.radius).toBe(b.radius);
    expect(b2.orbit.a).toBe(b.orbit.a);
    expect(b2.type).toBe(b.type);
    expect(again.star.g).toBe(first.star.g);
    expect(again.star.radius).not.toBe(first.star.radius);
  });

  it('locking one value changes nothing else', () => {
    // find a seed that needs no mending, so both runs draw every value exactly once
    for (let seed = 10; seed < 40; seed++) {
      const base = generate({ seed }).data;
      const a = generate({ seed: seed + 1000, base });
      const target = base.bodies[0];
      const b = generate({ seed: seed + 1000, base, locks: new Set([`${target.id}.g`]) });
      if (a.attempts || b.attempts) continue;
      const strip = (d: typeof a.data) => ({ ...d, bodies: d.bodies.map((x) => (x.id === target.id ? { ...x, g: 0 } : x)) });
      expect(strip(b.data)).toEqual(strip(a.data));
      expect(b.data.bodies.find((x) => x.id === target.id)!.g).toBe(target.g);
      return;
    }
    throw new Error('no seed without mending found');
  });

  it('with everything locked, the standard system stays as it is', () => {
    const locks = new Set(['star.radius', 'star.g', 'count', 'name']);
    for (const b of STANDARD.bodies) for (const l of bodyLockPaths(b)) locks.add(l);
    const g = generate({ seed: 5, base: STANDARD, locks });
    const norm = (bs: typeof STANDARD.bodies) => bs.map((b) => ({ ...b, params: {} }));
    expect(norm(g.data.bodies)).toEqual(norm(STANDARD.bodies));
    expect(g.data.star).toEqual(STANDARD.star);
  });

  it('adds a few bodies and keeps the ones there are', () => {
    const g = addBodies(STANDARD, 12, 2);
    expect(g.data.bodies.length).toBe(STANDARD.bodies.length + 2);
    const norm = (bs: typeof STANDARD.bodies) => bs.map((b) => ({ ...b, params: {} }));
    const n = STANDARD.bodies.length;
    const kept = g.data.bodies.filter((b) => STANDARD.bodies.some((s) => s.id === b.id));
    expect(kept.length).toBe(n);
    expect(norm(kept).sort((a, b) => a.id.localeCompare(b.id))).toEqual(norm(STANDARD.bodies).sort((a, b) => a.id.localeCompare(b.id)));
    expect(g.report.ok).toBe(true);
  }, 300000);
  it('lets the planets turn: days from 30 min to 3 h at Kopernikus, some backwards, moons bound', () => {
    let back = 0, planets = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const d = generate({ seed }).data;
      for (const b of d.bodies.filter((x) => !x.parent)) {
        planets++;
        expect(typeof b.day).toBe('number');
        const minutes = (Math.abs(b.day as number) * Math.sqrt(6350 / 2600)) / 60;
        expect(minutes).toBeGreaterThanOrEqual(29.9);
        expect(minutes).toBeLessThanOrEqual(180.1);
        if ((b.day as number) < 0) back++;
        expect(b.tilt).toBeGreaterThanOrEqual(0);
        expect(b.tilt).toBeLessThan(1.72);
      }
      for (const b of d.bodies.filter((x) => x.parent)) expect(b.day).toBe('locked');
      // every body of a built system turns
      for (const b of buildSystem(d).bodies) if (b.def.archetype !== 'brocken') expect(b.def.spin).toBeTruthy();
    }
    // about one in seven turns backwards
    expect(back / planets).toBeGreaterThan(0.06);
    expect(back / planets).toBeLessThan(0.25);
  }, 60000);

  it('a locked rotation stays when it draws again', () => {
    const a = generate({ seed: 3 }).data;
    const b0 = a.bodies.find((x) => !x.parent)!;
    const g = generate({ seed: 99, base: a, locks: new Set([`${b0.id}.rotation`]) }).data;
    const b1 = g.bodies.find((x) => x.id === b0.id)!;
    expect([b1.day, b1.tilt, b1.tiltDir]).toEqual([b0.day, b0.tilt, b0.tiltDir]);
  });
});
