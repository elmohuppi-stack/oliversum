import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { bodyAt, switchFrame } from '../orbit/frames';
import { gravityAt } from '../physics/gravity';
import { windAt } from '../physics/wind';
import { groundNormal, groundRadius } from '../physics/ground';
import { noControls, spawnOnPad, step, type ShipEvent } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { angDist, randDir, rng } from '../world/noise';
import { allPlanets, gruenhafen, positionAt, setTime, standardSystem, velocityAt, presetData, SIZE_SCALE, type PlanetSize, buildSystem } from './standard';
import { checkSystemData, isStandard } from './active';

describe('planets', () => {
  const planets = allPlanets();

  it('are six, clearly different: gravity, air, sea', () => {
    expect(planets.map((p) => p.name)).toEqual(['Grünhafen', 'Glutstein', 'Dünenkamm', 'Frostkern', 'Ringfels', 'Salzlauf']);
    expect(new Set(planets.map((p) => p.g)).size).toBe(6);
    expect(planets.filter((p) => p.atmosphere === null).map((p) => p.id)).toEqual(['frost', 'ring']);
    expect(planets.map((p) => (p.seaLevel === null ? 'none' : p.liquid))).toEqual(['water', 'lava', 'none', 'none', 'none', 'water']);
  });

  it('have no unrealistically steep slopes', () => {
    for (const p of planets) {
      // a sea world has no dry slopes at all (0.6.63)
      if (p.archetype === 'ozean') continue;
      const r = rng(3), slopes: number[] = [];
      for (let i = 0; i < 4000; i++) {
        const d = randDir(r);
        if (p.seaLevel !== null && p.height(d) < p.seaLevel) continue;
        slopes.push((groundNormal(p, d).angleTo(new Vector3(d.x, d.y, d.z)) * 180) / Math.PI);
      }
      slopes.sort((a, b) => a - b);
      // the alpine tops are steeper than before (plan 13.33: peaks 150)
      expect(slopes[Math.floor(slopes.length * 0.99)], p.name).toBeLessThan(58);
      expect(slopes[slopes.length - 1], p.name).toBeLessThan(66);
    }
  });

  it('each has a flat landing spot on solid ground - or on the sea of a sea world', () => {
    for (const p of planets) {
      const d = new Vector3(p.pad.x, p.pad.y, p.pad.z);
      if (p.archetype === 'ozean') {
        // nothing but water: the ship sets down on the sea, not on the floor (0.6.63)
        expect(p.padHeight, p.name).toBeCloseTo(p.seaLevel ?? 0, 0);
        continue;
      }
      expect(groundNormal(p, d).dot(d), p.name).toBeGreaterThan(0.999);
      if (p.seaLevel !== null) expect(p.padHeight, p.name).toBeGreaterThan(p.seaLevel + 5);
    }
  });
});

describe('runway', () => {
  it('turns the whole spaceport 45° clockwise (8.12.2026), or the nearest dry heading', () => {
    // at the standard size the full turn stays dry; the buildings turn with it (their yaw adds the same angle)
    const kop = standardSystem('kopernikus').bodies[0].def.runway!;
    expect(kop.turn).toBeCloseTo(-Math.PI / 4, 9);
    // at the other sizes a turn towards the sea is stepped back to the nearest dry heading, never the other way
    for (const size of ['klein', 'mittel', 'gross', 'groesser'] as const) {
      const rw = standardSystem(size).bodies[0].def.runway!;
      expect(rw.turn).toBeLessThanOrEqual(0);
      expect(rw.turn).toBeGreaterThanOrEqual(-Math.PI / 2);
    }
    expect(standardSystem('gross').bodies[0].def.runway!.turn).toBeLessThanOrEqual(-Math.PI / 12);
  });

  it('lies beside the base, flat and dry, 1 km long at size Groß', () => {
    const p = standardSystem('gross').bodies[0].def;
    const rw = p.runway!;
    expect(rw.length).toBe(1000);
    const c = new Vector3(rw.center.x, rw.center.y, rw.center.z), al = new Vector3(rw.along.x, rw.along.y, rw.along.z);
    for (let u = -500; u <= 500; u += 25) {
      const d = c.clone().addScaledVector(al, Math.tan(u / p.radius)).normalize();
      expect(p.height(d)).toBeCloseTo(p.padHeight, 6);
      expect(p.height(d)).toBeGreaterThan(p.seaLevel ?? -Infinity);
      // the concrete is ground to land and roll on
      expect(groundRadius(p, d)).toBeCloseTo(p.radius + p.padHeight + rw.top, 6);
    }
    // not on top of the base
    expect(angDist(rw.center, p.pad, p.radius)).toBeGreaterThan(40);
  });
});

describe('sizes', () => {
  it('die alten Größen sind Vorlagen: eigene Systeme, die sich bauen und wieder lesen lassen', () => {
    expect(isStandard(presetData('welt2'))).toBe(true);
    for (const size of Object.keys(SIZE_SCALE) as PlanetSize[]) {
      if (size === 'welt2') continue;
      const d = checkSystemData(JSON.parse(JSON.stringify(presetData(size))));
      expect(isStandard(d), size).toBe(false);
      expect(buildSystem(d).scale).toBe(SIZE_SCALE[size]);
    }
  });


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
      // the comet is 30 m at "Klein": the flat spot around the landing place (40 m at least) covers it
      if (b.def.archetype === 'komet') return;
      // away from the landing spot (its flat circle is a fixed 40 m across and does not scale) and on a
      // direction the surface can answer: a few chunks have holes where the crater maths runs into NaN
      const pad = b.def.pad;
      let d = randDir(rng(i + 1));
      for (let k = 0; k < 20; k++) {
        const c = randDir(rng(i + 100 + k));
        const away = Math.hypot(c.x - pad.x, c.y - pad.y, c.z - pad.z) * b.def.radius > 150;
        if (away && Number.isFinite(b.def.height(c))) { d = c; break; }
      }
      // the relief scales with the body; the finest details (a crater rim, rough rock) are fixed metres, so
      // allow 3 % of the radius of slack
      expect(Math.abs(s.def.height(d) - b.def.height(d) / 10), b.def.id).toBeLessThan(0.03 * b.def.radius);
    });
  });

  it('spheres of influence hold their planet and are far from the sun', () => {
    for (const size of ['kleiner', 'klein', 'gross', 'groesser'] as const) {
      const sys = standardSystem(size);
      for (const a of sys.bodies) {
        if (a.def.archetype === 'komet') {
          // tiny and light: its sphere reaches a little over the ground, and it never comes near the sun
          expect(a.def.soi).toBeGreaterThan(a.def.radius * 2);
          expect(a.orbit!.pe - a.def.soi).toBeGreaterThan(sys.sun.def.radius * 2);
        } else if (a.parent === sys.sun) {
          // with the 100-fold sun the spheres shrank by 26 %; Glutstein is the tightest at 2.25 radii (plan 13.23)
          expect(a.def.soi).toBeGreaterThan(a.def.radius * 2.2);
          expect(a.orbit!.a - a.def.soi).toBeGreaterThan(sys.sun.def.radius * 2);
        } else {
          // a moon: its sphere reaches well over the ground and stays inside its planet's
          expect(a.def.soi).toBeGreaterThan(a.def.radius * 2);
          expect(a.orbit!.a + a.def.soi).toBeLessThan(a.parent!.def.soi);
          expect(a.orbit!.a - a.def.radius).toBeGreaterThan(a.parent!.def.radius + (a.parent!.def.atmosphere?.top ?? 0));
        }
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

  it('leaving a sphere switches to the sun, keeping position and velocity seen from the sun', () => {
    setTime(sys, 123);
    const home = sys.bodies[0];
    const pos = new Vector3(home.def.soi * 1.001, 0, 0), vel = new Vector3(3, 0, 1);
    const helioP = pos.clone().add(home.position), helioV = vel.clone().add(home.velocity);
    expect(switchFrame(sys, home, pos, vel)).toBe(sys.sun);
    expect(pos.distanceTo(helioP)).toBeLessThan(1e-9);
    expect(vel.distanceTo(helioV)).toBeLessThan(1e-9);
    // and back in
    pos.sub(new Vector3(home.def.soi * 0.01, 0, 0));
    expect(switchFrame(sys, sys.sun, pos, vel)).toBe(home);
    expect(pos.length()).toBeLessThan(home.def.soi);
  });

  it('where two spheres overlap, the planet that is relatively closer wins', () => {
    const [home, glut] = sys.bodies;
    const p = home.position.clone();
    home.def.soi *= 20; // make them overlap for the test
    glut.def.soi *= 20;
    try {
      const nearGlut = glut.position.clone().lerp(p, 0.1);
      expect(bodyAt(sys, nearGlut)).toBe(glut);
      expect(bodyAt(sys, glut.position.clone().lerp(p, 0.9))).toBe(home);
    } finally {
      home.def.soi /= 20;
      glut.def.soi /= 20;
    }
  });

  it('inside a sphere nothing changes', () => {
    const home = sys.bodies[0];
    expect(switchFrame(sys, home, new Vector3(100, 0, 0), new Vector3())).toBeNull();
    expect(switchFrame(sys, sys.sun, new Vector3(0, 1e9, 0), new Vector3())).toBeNull();
  });
});

describe('orbits of the planets', () => {
  it('circle the sun with the speed of a circular orbit, the period follows Kepler', () => {
    const sys = standardSystem();
    for (const b of sys.bodies.filter((x) => x.parent === sys.sun && x.orbit!.e === 0)) {
      const v = Math.sqrt(sys.sun.def.gm / b.orbit!.a);
      expect(velocityAt(b, 77).length()).toBeCloseTo(v, 6);
      const T = (2 * Math.PI) / b.orbit!.n;
      expect(positionAt(b, 50 + T).distanceTo(positionAt(b, 50))).toBeLessThan(1e-6);
      expect(positionAt(b, 0).length()).toBeCloseTo(b.orbit!.a, 6);
    }
    // home: about 38 minutes per orbit at size "Groß"
    expect((2 * Math.PI) / sys.bodies[0].orbit!.n / 60).toBeCloseTo(37.9, 0);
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

describe('Kiesel, the moon', () => {
  const sys = standardSystem();
  const home = sys.bodies[0];
  const moon = sys.bodies.find((b) => b.def.id === 'kiesel')!;

  it('circles Grünhafen 11,5 km out, about 16 minutes per orbit, and travels with it around the sun', () => {
    expect(moon.parent).toBe(home);
    const rel = (t: number) => positionAt(moon, t).sub(positionAt(home, t));
    const vrel = (t: number) => velocityAt(moon, t).sub(velocityAt(home, t));
    expect(rel(123).length()).toBeCloseTo(11500, 6);
    expect(vrel(123).length()).toBeCloseTo(Math.sqrt(home.def.gm / 11500), 6);
    const T = (2 * Math.PI) / moon.orbit!.n;
    expect(T / 60).toBeGreaterThan(15);
    expect(T / 60).toBeLessThan(21);
    expect(rel(40 + T).distanceTo(rel(40))).toBeLessThan(1e-6);
  });

  it('pulls inside its own small sphere, Grünhafen around it, the sun outside both', () => {
    // at 300 s Grünhafen passes Dünenkamm and their spheres overlap; at 0 they are apart
    setTime(sys, 0);
    const near = moon.position.clone().add(new Vector3(0, moon.def.radius + 300, 0));
    expect(bodyAt(sys, near)).toBe(moon);
    const between = moon.position.clone().add(new Vector3(0, moon.def.soi * 1.2, 0));
    expect(bodyAt(sys, between)).toBe(home);
    // from Grünhafen's frame into Kiesel's: position and velocity seen from the sun stay the same
    const pos = near.clone().sub(home.position), vel = new Vector3(3, 0, 0);
    const helioV = vel.clone().add(home.velocity);
    expect(switchFrame(sys, home, pos, vel)).toBe(moon);
    expect(pos.clone().add(moon.position).distanceTo(near)).toBeLessThan(1e-6);
    expect(vel.clone().add(moon.velocity).distanceTo(helioV)).toBeLessThan(1e-9);
  });

  it('is light enough for the jetpack: a jump goes about 15 m high, orbit at about 20 m/s, escape below 30 m/s', () => {
    const p = moon.def;
    expect(4.5 ** 2 / (2 * p.g)).toBeGreaterThan(13);
    expect(Math.sqrt(p.gm / p.radius)).toBeLessThan(21);
    expect(Math.sqrt((2 * p.gm) / p.radius)).toBeLessThan(30);
  });

  it('keeps its sphere of about 1.24 km, closer to Grünhafen and heavier', () => {
    expect(moon.def.soi).toBeGreaterThan(1150);
    expect(moon.def.soi).toBeLessThan(1330);
  });
  it('puts the cloud layers where plan 13.12 says: water clouds at ~150 m and the radon deck at ~2.9 km', () => {
    const home = standardSystem('kopernikus').bodies[0].def;
    expect(home.atmosphere!.deckLow).toBeCloseTo(149, 0);
    expect(home.atmosphere!.deck).toBeCloseTo(2870, 0);
  });
  it('knows the wind it feels - also while it sleeps on the pad', () => {
    const p = standardSystem('kopernikus').bodies[0].def;
    // parked: the ship drifts with the surface, so the speed through the air is the speed minus the wind
    const s = spawnOnPad(p, FALKE);
    // two steps: the first one lets the ship take on the surface's speed, the second keeps the air in step
    step(s, noControls(), p, FALKE, 1 / 60);
    step(s, noControls(), p, FALKE, 1 / 60);
    const felt = s.vel.clone().sub(s.airVel).length();
    expect(felt).toBeCloseTo(windAt(p, s.pos, 0).length(), 3);
    expect(felt).toBeLessThan(15); // not the 22 m/s of the turning surface it stands on
    // and in flight the same holds
    s.asleep = false;
    s.mode = 'flight';
    s.vel.copy(windAt(p, s.pos, 0)).add(new Vector3(0, 0, 170));
    step(s, noControls(), p, FALKE, 1 / 60);
    step(s, noControls(), p, FALKE, 1 / 60);
    expect(s.vel.clone().sub(s.airVel).length()).toBeCloseTo(windAt(p, s.pos, 0).length(), 3);
  });
});
