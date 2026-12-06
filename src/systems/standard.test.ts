import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { frameFor } from '../orbit/frames';
import { gravityAt } from '../physics/gravity';
import { groundNormal } from '../physics/ground';
import { noControls, spawnOnPad, step, type ShipEvent } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { randDir, rng } from '../world/noise';
import { allPlanets, gruenhafen, standardSystem } from './standard';

describe('planets', () => {
  const planets = allPlanets();

  it('are four, clearly different: gravity, air, sea', () => {
    expect(planets.map((p) => p.name)).toEqual(['Grünhafen', 'Glutstein', 'Dünenkamm', 'Frostkern']);
    expect(new Set(planets.map((p) => p.g)).size).toBe(4);
    expect(planets.filter((p) => p.atmosphere === null).map((p) => p.id)).toEqual(['frost']);
    expect(planets.map((p) => (p.seaLevel === null ? 'none' : p.liquid))).toEqual(['water', 'lava', 'none', 'none']);
  });

  it('have no unrealistically steep slopes', () => {
    for (const p of planets) {
      const r = rng(3), slopes: number[] = [];
      for (let i = 0; i < 4000; i++) {
        const d = randDir(r);
        if (p.seaLevel !== null && p.height(d) < p.seaLevel) continue;
        slopes.push((groundNormal(p, d).angleTo(new Vector3(d.x, d.y, d.z)) * 180) / Math.PI);
      }
      slopes.sort((a, b) => a - b);
      expect(slopes[Math.floor(slopes.length * 0.99)], p.name).toBeLessThan(42);
      expect(slopes[slopes.length - 1], p.name).toBeLessThan(56);
    }
  });

  it('each has a flat landing spot on solid ground', () => {
    for (const p of planets) {
      const d = new Vector3(p.pad.x, p.pad.y, p.pad.z);
      expect(groundNormal(p, d).dot(d), p.name).toBeGreaterThan(0.999);
      if (p.seaLevel !== null) expect(p.padHeight, p.name).toBeGreaterThan(p.seaLevel + 5);
    }
  });
});

describe('sizes', () => {
  it('scale radii, heights, orbits and spheres of influence, but keep surface gravity and the landing spot', () => {
    const big = standardSystem('gross'), small = standardSystem('klein'), mid = standardSystem('mittel');
    expect(big.bodies[0].def.radius).toBe(2600);
    expect(mid.bodies[0].def.radius).toBeCloseTo(910, 6);
    expect(small.bodies[0].def.radius).toBeCloseTo(260, 6);
    big.bodies.forEach((b, i) => {
      const s = small.bodies[i];
      expect(s.def.g).toBe(b.def.g);
      expect(s.position.length()).toBeCloseTo(b.position.length() / 10, 3);
      expect(s.def.soi).toBeCloseTo(b.def.soi / 10, 3);
      expect(s.def.pad).toEqual(b.def.pad);
      const d = randDir(rng(i + 1));
      expect(s.def.height(d)).toBeCloseTo(b.def.height(d) / 10, 0);
    });
  });

  it('spheres of influence hold their planet and do not overlap', () => {
    for (const size of ['klein', 'gross'] as const) {
      const sys = standardSystem(size);
      for (const [i, a] of sys.bodies.entries()) {
        expect(a.def.soi).toBeGreaterThan(a.def.radius * 3);
        for (const b of sys.bodies.slice(i + 1)) expect(a.position.distanceTo(b.position)).toBeGreaterThan(a.def.soi + b.def.soi);
      }
    }
  });
});

describe('spheres of influence', () => {
  const sys = standardSystem('klein');
  it('a planet pulls only inside its sphere', () => {
    const p = sys.bodies[0].def;
    expect(gravityAt(p, new Vector3(p.soi * 0.99, 0, 0)).length()).toBeGreaterThan(0);
    expect(gravityAt(p, new Vector3(p.soi * 1.01, 0, 0)).length()).toBe(0);
  });

  it('the frame is the planet whose sphere holds the ship, else stays', () => {
    const [home, glut] = sys.bodies;
    expect(frameFor(sys.bodies, 0, home.position.clone().add(new Vector3(300, 0, 0)))).toBe(0);
    expect(frameFor(sys.bodies, 0, glut.position.clone().add(new Vector3(0, 200, 0)))).toBe(1);
    // outside every sphere: keep the last frame
    const away = home.position.clone().add(new Vector3(0, home.def.soi * 1.2, 0));
    expect(frameFor(sys.bodies, 1, away)).toBe(1);
    expect(frameFor(sys.bodies, 0, away)).toBe(0);
  });
});

describe('lava', () => {
  it('brakes and burns the hull, second by second', () => {
    const p = allPlanets()[1];
    const s = spawnOnPad(p, FALKE);
    // drop the ship gently into a lava lake
    let d = new Vector3();
    const r = rng(9);
    for (let i = 0; i < 10000; i++) {
      const c = randDir(r);
      if (p.height(c) < -30) {
        d = new Vector3(c.x, c.y, c.z);
        break;
      }
    }
    expect(d.length()).toBe(1);
    s.pos.copy(d).multiplyScalar(p.radius - 5);
    s.mode = 'flight';
    s.asleep = false;
    s.gearContact.fill(false);
    const ev: ShipEvent[] = [];
    for (let t = 0; t < 4; t += 1 / 120) ev.push(...step(s, noControls(), p, FALKE, 1 / 120));
    expect(ev.filter((e) => e.type === 'hit' && e.cause === 'lava').length).toBeGreaterThanOrEqual(2);
    expect(ev.some((e) => e.type === 'destroyed' && e.cause === 'lava')).toBe(true);
  });
});

describe('home planet', () => {
  it('is the same with or without the system', () => {
    const a = gruenhafen(), b = standardSystem().bodies[0].def;
    expect(a.pad).toEqual(b.pad);
    expect(a.padHeight).toBe(b.padHeight);
  });
});
