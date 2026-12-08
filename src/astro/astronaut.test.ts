import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { groundRadius, seaRadius } from '../physics/ground';
import { gravityAt } from '../physics/gravity';
import { buildBody } from '../systems/system';
import { gruenhafen } from '../systems/standard';
import type { PlanetDef } from '../world/types';
import { slopeNormal } from '../physics/ground';
import type { Solid } from '../physics/rigid';
import { massOf } from '../ship/fuel';
import { basisQuat, spawnOnPad, tangent } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { collisionOf } from '../ship/falke-model';
import { meshOf } from '../ship/shape';
import { newHit, sphereVsShape, sphereVsSolid } from '../physics/rigid';
import { ASTRONAUT, atRest, newAstronaut, noFootInput, standUp, stepAstronaut, type Astronaut, type FootEvent } from './astronaut';

const DT = 1 / 120;

/** standing on the ground at the landing spot */
function standing(p: PlanetDef): Astronaut {
  const up = new Vector3(p.pad.x, p.pad.y, p.pad.z);
  const a = newAstronaut(up.clone().multiplyScalar(groundRadius(p, up)), new Vector3(), new Quaternion());
  standUp(a);
  return a;
}

function run(a: Astronaut, p: PlanetDef, seconds: number, set: (i: ReturnType<typeof noFootInput>, t: number) => void = () => undefined, solids: Solid[] = [], infiniteFuel = false) {
  const ev: FootEvent[] = [];
  const inp = noFootInput();
  for (let i = 0; i < seconds / DT; i++) {
    inp.move.set(0, 0, 0);
    inp.jump = false;
    inp.turn = 0;
    set(inp, i * DT);
    ev.push(...stepAstronaut(a, inp, p, DT, { solids, infiniteFuel }));
  }
  return ev;
}

FALKE.collision ??= collisionOf();

/** the Falke landed on Grünhafen's pad as a solid (with its triangles, as in the game); fixed: at rest, nothing moves it */
function falke(fixed = true): Solid {
  const s = spawnOnPad(gruenhafen('gross'), FALKE);
  return { state: s, mass: massOf(FALKE, s.fuel), inertia: FALKE.inertia, boxes: FALKE.boxes, fixed, mesh: meshOf(s, FALKE) };
}

const upOf = (v: Vector3) => v.clone().normalize();

/** a small grey moon: radius in m, surface gravity in m/s² */
const moon = (radius: number, g: number) =>
  buildBody({ id: 'm', name: 'Mond', type: 'krater', seed: 5, radius, g, orbit: { a: 50000, phase: 0 }, atmosphere: null, seaLevel: null, base: false, params: { craters: 0, rough: 0 } }, 1);

describe('astronaut', () => {
  it('stands still on the ground', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    const start = a.pos.clone();
    run(a, p, 3);
    expect(a.onGround).toBe(true);
    expect(a.pos.distanceTo(start)).toBeLessThan(0.05);
  });

  it('walks at walking speed and stays on the ground of a big planet', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    run(a, p, 3, (i) => i.move.set(0, 0, 1)); // ~13 m: still on the pad, whose edge is a 0.9 m step
    expect(a.onGround).toBe(true);
    expect(a.vel.length()).toBeGreaterThan(ASTRONAUT.walk * 0.95);
    expect(a.vel.length()).toBeLessThan(ASTRONAUT.walk * 1.05);
  });

  it('a jump on Grünhafen comes down after about 2·v/g', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    let landedAt = -1;
    const inp = noFootInput();
    for (let i = 0; i < 3 / DT; i++) {
      inp.jump = i === 0;
      stepAstronaut(a, inp, p, DT);
      if (i > 5 && a.onGround && landedAt < 0) landedAt = i * DT;
    }
    // 2 · 4.5 / 8.8 ≈ 1.02 s
    expect(landedAt).toBeGreaterThan(0.85);
    expect(landedAt).toBeLessThan(1.1);
  });

  it('on a tiny moon a jump leaves it for good, and a fast walk lifts off by itself', () => {
    const tiny = moon(100, 0.05); // escape speed √(2·0.05·100) ≈ 3.2 m/s, less than a jump
    const a = standing(tiny);
    run(a, tiny, 60, (i, t) => (i.jump = t === 0));
    expect(a.altitude).toBeGreaterThan(100);

    const b = standing(tiny);
    // walking (4.5 m/s) is faster than the orbital speed √(g·r) ≈ 2.2 m/s
    run(b, tiny, 60, (i) => i.move.set(0, 0, 1));
    expect(b.onGround).toBe(false);
  });

  it('on a small moon walking holds; the feet grip less, but he hardly slides', () => {
    const small = moon(240, 1.4);
    const a = standing(small);
    run(a, small, 0.2, (i) => i.move.set(0, 0, 1));
    // 25 · √(1.4 / 9.81) ≈ 9.4 m/s² for 0.2 s
    expect(a.vel.length()).toBeLessThan(2.2);
    run(a, small, 6, (i) => i.move.set(0, 0, 1));
    expect(a.onGround).toBe(true);
    // letting go, he stops within about half a second
    run(a, small, 0.6);
    expect(a.vel.length()).toBeLessThan(0.3);
  });

  it('on Grünhafen he stops from a run within a step', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    run(a, p, 2, (i) => i.move.set(0, 0, 1));
    expect(a.vel.length()).toBeGreaterThan(4.4);
    const from = a.pos.clone();
    run(a, p, 0.4);
    expect(a.vel.length()).toBeLessThan(0.1);
    expect(a.pos.distanceTo(from)).toBeLessThan(0.6);
  });

  it('skimming in fast over the ground, he does not land on his feet but tumbles and gets up', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    const up = a.pos.clone().normalize();
    const fwd = new Vector3(0, 0, 1).applyQuaternion(a.rot);
    fwd.addScaledVector(up, -fwd.dot(up)).normalize();
    a.pos.addScaledVector(up, 0.3);
    a.vel.copy(fwd).multiplyScalar(20);
    a.pose = 'air';
    a.jet = 0;
    const ev = run(a, p, 0.5);
    expect(ev.some((e) => e.type === 'fell')).toBe(true);
    run(a, p, 8);
    expect(a.pose).toBe('stand');
  });

  it('a jump forward costs no jetpack; with the jetpack on, the move keys push', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    run(a, p, 1.2, (i, t) => { i.move.set(0, 0, 1); i.jump = t > 0.6 && t < 0.62; });
    expect(a.jet).toBe(ASTRONAUT.jetDv);
    const b = standing(p);
    run(b, p, 0.5, (i) => i.move.set(0, 1, 1));
    expect(b.jet).toBeLessThan(ASTRONAUT.jetDv - 3);
  });

  it('the edge of the landing pad is a wall from below, but he can jump up onto it', () => {
    const p = gruenhafen('gross');
    // walk off the pad (it is about 0.9 m high), turn round, walk back
    const a = standing(p);
    run(a, p, 6, (i) => i.move.set(0, 0, 1));
    const below = a.pos.length();
    run(a, p, 5, (i) => i.move.set(0, 0, -1));
    expect(a.pos.length()).toBeLessThan(below + 0.1);
    expect(a.onGround).toBe(true);
    run(a, p, 1.5, (i, t) => { i.move.set(0, 0, -1); i.jump = t < 0.01; });
    run(a, p, 1, (i) => i.move.set(0, 0, -1));
    expect(a.pos.length()).toBeGreaterThan(below + 0.6);
  });

  it('a hard landing throws him down; he comes to rest and gets up again', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    a.pos.setLength(a.pos.length() + 12);
    a.pose = 'air';
    const ev = run(a, p, 1.8);
    expect(ev.some((e) => e.type === 'fell' && e.speed > ASTRONAUT.fallSpeed)).toBe(true);
    expect(['down', 'rise']).toContain(a.pose as string);
    run(a, p, 6);
    expect(a.pose).toBe('stand');
    expect(upOf(a.pos).angleTo(new Vector3(0, 1, 0).applyQuaternion(a.rot))).toBeLessThan(0.01);
  });

  it('thrown down with speed and spin he comes to rest and gets up (no rolling for ever)', () => {
    // his three spheres in a row would roll like a wheel without losing anything; arms and legs do not
    const p = gruenhafen('gross');
    const pad = new Vector3(p.pad.x, p.pad.y, p.pad.z);
    let seed = 1;
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 8; k++) {
      const side = new Vector3(r() - 0.5, r() - 0.5, r() - 0.5).cross(pad).normalize();
      const dir = pad.clone().normalize().addScaledVector(side, (20 + 180 * r()) / p.radius).normalize();
      const a = newAstronaut(dir.clone().multiplyScalar(groundRadius(p, dir)), new Vector3(), new Quaternion());
      standUp(a);
      a.pos.setLength(a.pos.length() + 1 + 10 * r());
      a.vel.copy(side).multiplyScalar(8 * r());
      a.spin.set(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(6);
      a.pose = 'air';
      a.jet = 0;
      run(a, p, 10);
      expect(a.pose, `Fall ${k}`).toBe('stand');
    }
  });

  it('coming down tilted he falls over, upright he lands on his feet', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    a.pos.setLength(a.pos.length() + 0.5);
    a.pose = 'air';
    a.rot.premultiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0).applyQuaternion(a.rot), 0.9));
    a.jet = 0; // no jetpack to right him
    expect(run(a, p, 1).some((e) => e.type === 'fell')).toBe(true);
    const b = standing(p);
    b.pos.setLength(b.pos.length() + 0.5);
    b.pose = 'air';
    run(b, p, 1);
    expect(b.pose).toBe('stand');
  });

  it('on ground steeper than about 46° he slips, falls and slides down', () => {
    const p = gruenhafen('gross');
    const d = new Vector3(), n = new Vector3();
    let found = false;
    for (let i = 0; i < 40000 && !found; i++) {
      d.set(Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12345.678 % 1, Math.sin(i * 39.425) * 24634.634 % 1).normalize();
      const slope = Math.acos(slopeNormal(p, d, n).dot(d));
      found = groundRadius(p, d) > seaRadius(p) + 20 && slope > 0.9 && slope < 1.2;
    }
    expect(found).toBe(true);
    const a = newAstronaut(d.clone().multiplyScalar(groundRadius(p, d)), new Vector3(), new Quaternion());
    standUp(a);
    const r0 = a.pos.length();
    const ev = run(a, p, 3);
    expect(ev.some((e) => e.type === 'fell')).toBe(true);
    expect(a.pos.length()).toBeLessThan(r0 - 1);
  });

  it('in space the jetpack stops a tumble (and that costs some of it); empty, he keeps tumbling', () => {
    const p = { ...moon(100, 0.05), soi: 1 };
    const a = newAstronaut(new Vector3(0, 1e5, 0), new Vector3(), new Quaternion());
    a.spin.set(1.5, 0.5, 0);
    run(a, p, 4);
    expect(a.spin.length()).toBeLessThan(0.05);
    expect(a.jet).toBeLessThan(ASTRONAUT.jetDv);
    expect(a.jet).toBeGreaterThan(ASTRONAUT.jetDv - 5);
    const b = newAstronaut(new Vector3(0, 1e5, 0), new Vector3(), new Quaternion());
    b.spin.set(1.5, 0.5, 0);
    b.jet = 0;
    run(b, p, 4);
    expect(b.spin.length()).toBeGreaterThan(1.4);
  });

  it('standing still he is at rest (time warp like a landed ship); walking or jumping he is not', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    run(a, p, 1);
    expect(atRest(a)).toBe(true);
    expect(a.standsOn).toBe(null);
    run(a, p, 0.3, (i) => i.move.set(0, 0, 1));
    expect(atRest(a)).toBe(false);
    run(a, p, 1.5);
    expect(atRest(a)).toBe(true);
    run(a, p, 0.1, (i, t) => { i.jump = t === 0; });
    expect(atRest(a)).toBe(false);
    // on the Falke's back: at rest, and he knows what he stands on
    const ship = falke();
    const b = newAstronaut(ship.state.pos.clone().addScaledVector(upOf(ship.state.pos), 1.3 + 0.5), new Vector3(), ship.state.rot);
    run(b, p, 2, undefined, [ship]);
    expect(atRest(b)).toBe(true);
    expect(b.standsOn).toBe(ship.state);
  });

  it('he can stand and walk on the back of the Falke', () => {
    const p = gruenhafen('gross');
    const ship = falke();
    const up = upOf(ship.state.pos);
    // drop him from 2 m over the ship's back
    const a = newAstronaut(ship.state.pos.clone().addScaledVector(up, 1.3 + 2), new Vector3(), ship.state.rot);
    run(a, p, 1.5, undefined, [ship]);
    expect(a.pose).toBe('stand');
    expect(a.pos.distanceTo(ship.state.pos)).toBeGreaterThan(1.2);
    expect(a.pos.distanceTo(ship.state.pos)).toBeLessThan(1.45);
    // walking along the spine he stays up there
    run(a, p, 0.8, (i) => i.move.set(0, 0, 1), [ship]);
    expect(a.pose).toBe('stand');
    expect(a.pos.length() - groundRadius(p, upOf(a.pos))).toBeGreaterThan(3.5);
  });

  it('the side of a landed ship stops him; a ship running into him knocks him down', () => {
    const p = gruenhafen('gross');
    // the Falke stands on 2.8 m legs and he walks under it; lying on its belly it is a wall
    const ship = falke();
    const up = upOf(ship.state.pos);
    ship.state.pos.setLength(groundRadius(p, up) + 0.9);
    const left = new Vector3(1, 0, 0).applyQuaternion(ship.state.rot);
    left.addScaledVector(up, -left.dot(up)).normalize();
    // 8 m to the ship's left on the ground, facing it: walk into the wing and fuselage
    const at = up.clone().addScaledVector(left, 8 / ship.state.pos.length()).normalize();
    const a = newAstronaut(at.clone().multiplyScalar(groundRadius(p, at)), new Vector3(), new Quaternion());
    const toShip = left.clone().negate();
    basisQuat(upOf(a.pos), tangent(toShip.clone(), upOf(a.pos)), a.rot);
    standUp(a);
    run(a, p, 4, (i) => i.move.set(0, 0, 1), [ship]);
    expect(a.pose).toBe('stand');
    // the fuselage is 1.5 m wide each side; the wing (6.2 m) is in the way first
    const across = a.pos.clone().sub(ship.state.pos).dot(left);
    expect(Math.abs(across)).toBeGreaterThan(1.5);

    const moving = falke(false);
    moving.state.pos.setLength(groundRadius(p, up) + 0.9);
    moving.state.vel.copy(left).multiplyScalar(6);
    const b = newAstronaut(at.clone().multiplyScalar(groundRadius(p, at)), new Vector3(), new Quaternion());
    standUp(b);
    // the ship slides towards him at 6 m/s (the test moves it by hand)
    let fell = false;
    for (let i = 0; i < 2 / DT && !fell; i++) {
      moving.state.pos.addScaledVector(moving.state.vel, DT);
      fell = stepAstronaut(b, noFootInput(), p, DT, { solids: [moving] }).some((e) => e.type === 'fell');
    }
    expect(fell).toBe(true);
    expect(b.vel.length()).toBeGreaterThan(3);
  });

  it('drifting slowly into the Falke in space he turns only as much as the bump gives, and does not speed up', () => {
    const p = { ...moon(100, 0.05), soi: 1 };
    for (const [v, from] of [[0.5, 'side'], [0.5, 'top'], [2, 'side']] as const) {
      const ship = falke();
      ship.state.pos.set(0, 1e5, 0);
      const dir = new Vector3(from === 'side' ? 1 : 0, from === 'side' ? 0 : 1, 0).applyQuaternion(ship.state.rot);
      const a = newAstronaut(ship.state.pos.clone().addScaledVector(dir, 4), dir.clone().multiplyScalar(-v), ship.state.rot.clone());
      a.pose = 'air';
      a.jet = 0;
      const ev = run(a, p, 6, undefined, [ship]);
      // before 0.6.18 any such touch threw him down with at least 2.5 rad/s on top
      expect(ev.some((e) => e.type === 'fell')).toBe(false);
      expect(a.spin.length()).toBeLessThan(v);
      expect(a.vel.length()).toBeLessThanOrEqual(v + 0.01);
    }
  });

  it('he touches the Falke where the model is, not where its boxes are', () => {
    const ship = falke();
    const at = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(ship.state.rot).add(ship.state.pos);
    const h = newHit();
    // beside the thin nose: inside the fuselage box, but the model is only 0.3 m wide there
    expect(sphereVsSolid(at(1.1, 0.3, 6.8), 0.28, { ...ship, mesh: null }, h)).not.toBeNull();
    expect(sphereVsShape(at(1.1, 0.3, 6.8), 0.28, ship, h)).toBeNull();
    // on the canopy and on the outer wing he does touch it
    expect(sphereVsShape(at(0, 1.5, 3.3), 0.28, ship, h)).not.toBeNull();
    expect(h.normal.dot(new Vector3(0, 1, 0).applyQuaternion(ship.state.rot))).toBeGreaterThan(0.7);
    expect(ship.mesh!.count).toBeGreaterThan(3000);
  });

  it('floating in the belt, a rock coming at him pushes him along instead of passing through', () => {
    const p = gruenhafen('gross');
    const a = standing(p);
    const up = upOf(a.pos);
    a.pos.addScaledVector(up, 500);
    a.pose = 'air';
    a.jet = 0;
    const side = new Vector3(1, 0, 0).applyQuaternion(a.rot);
    // a 4 m rock 10 m to the side, coming at 5 m/s (it falls with him, like everything up there)
    const rock: Solid = {
      state: { pos: a.pos.clone().addScaledVector(up, 0.9).addScaledVector(side, 10), vel: side.clone().multiplyScalar(-5), rot: new Quaternion(), spin: new Vector3() },
      mass: 1e9, inertia: new Vector3(1, 1, 1), boxes: [], fixed: false, ball: 4,
    };
    let closest = Infinity;
    const gr = new Vector3();
    for (let i = 0; i < 3 / DT; i++) {
      rock.state.pos.addScaledVector(rock.state.vel, DT);
      stepAstronaut(a, noFootInput(), p, DT, { solids: [rock] });
      rock.state.vel.addScaledVector(gravityAt(p, rock.state.pos, gr), DT);
      closest = Math.min(closest, a.pos.clone().addScaledVector(up, 0.9).distanceTo(rock.state.pos));
    }
    // he stays outside it (body sphere 0.28 m) and moves with it now
    expect(closest).toBeGreaterThan(4);
    expect(a.vel.dot(side)).toBeLessThan(-4);
  });

  it('the jetpack holds about 150 m/s and then stops', () => {
    const p = { ...moon(100, 0.05), soi: 1 }; // empty space: no pull
    const a = newAstronaut(new Vector3(0, 1e5, 0), new Vector3(), new Quaternion());
    const v0 = a.vel.clone();
    const ev = run(a, p, 30, (i) => i.move.set(0, 0, 1));
    expect(a.vel.distanceTo(v0)).toBeGreaterThan(ASTRONAUT.jetDv - 1);
    expect(a.vel.distanceTo(v0)).toBeLessThan(ASTRONAUT.jetDv + 1);
    expect(a.jet).toBe(0);
    expect(ev.filter((e) => e.type === 'empty').length).toBe(1);
  });

  it('walking into the sea sends him back (no harm done)', () => {
    const p = gruenhafen('gross');
    // somewhere under the sea surface
    const up = new Vector3(0, 0, 1);
    for (let i = 0; i < 500 && groundRadius(p, up) > seaRadius(p) - 5; i++) up.set(Math.sin(i), Math.cos(i * 1.7), Math.sin(i * 0.3)).normalize();
    const a = newAstronaut(up.clone().multiplyScalar(seaRadius(p) - 2), new Vector3(), new Quaternion());
    const ev = run(a, p, 0.1);
    expect(ev.some((e) => e.type === 'lost' && e.cause === 'water')).toBe(true);
  });
});
