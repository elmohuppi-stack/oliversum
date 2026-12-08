import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { newHit, sphereVsShape, type Solid } from '../physics/rigid';
import { BELT_IN, gruenhafen, standardSystem } from '../systems/standard';
import { Belt, type BeltRock } from '../world/belt';
import { collisionOf } from './falke-model';
import { noControls, spawnOnPad, step } from './flight';
import { meshOf } from './shape';
import { FALKE } from './spec';

FALKE.collision ??= collisionOf();
const DT = 1 / 120;

describe('small rocks of the belt', () => {
  it('do not slip through the Falke between its hull points: they meet its triangles', () => {
    const p = gruenhafen('gross');
    let shouldHit = 0, passed = 0;
    const nOut = new Vector3();
    for (let x = -6; x <= 6; x += 1.5) for (let z = -6; z <= 6; z += 2) {
      const s = spawnOnPad(p, FALKE);
      // far out in space, still, level; a 2 m rock comes up from below at 6 m/s
      s.pos.set(0, 3e6, 0);
      s.vel.set(0, 0, 0);
      s.rot.copy(new Quaternion());
      s.mode = 'full';
      s.asleep = false;
      s.gearContact.fill(false);
      const mesh = meshOf(s, FALKE)!;
      const local = new Vector3(x, -9, z);
      // is there any of the ship above this rock's path?
      const above = mesh.ray(local, new Vector3(0, 1, 0), 20, nOut);
      if (above < 0) continue;
      shouldHit++;
      const o = { center: s.pos.clone().add(local), radius: 2, hot: false, vel: new Vector3(0, 6, 0) };
      for (let i = 0; i < 4 / DT; i++) {
        o.center.addScaledVector(o.vel, DT);
        step(s, noControls(), p, FALKE, DT, [o], { infiniteFuel: true });
      }
      // through: the rock's centre ended up above the surface it was coming at
      const rel = o.center.clone().sub(s.pos).applyQuaternion(s.rot.clone().invert());
      if (rel.y > local.y + above) passed++;
    }
    expect(shouldHit).toBeGreaterThan(20);
    expect(passed).toBe(0);
  });

  it('touch the astronaut where they are drawn (lumpy, not a ball), and push out from inside', () => {
    const belt = new Belt(standardSystem('gross'));
    const rocks: BeltRock[] = [];
    let found: BeltRock | null = null;
    for (let a = 0; a < 6.28 && !found; a += 0.01) {
      const at = new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(BELT_IN + 200);
      found = belt.near(at, 0, 400, rocks).find((r) => r.radius > 3) ?? null;
    }
    expect(found).not.toBeNull();
    const r = found!;
    const sol: Solid = { state: { pos: r.pos, vel: new Vector3(), rot: r.rot, spin: r.spin }, mass: 1e9, inertia: new Vector3(1, 1, 1), boxes: [], fixed: false, mesh: r.mesh, ball: r.radius * 0.68 };
    const hit = newHit();
    // along several directions: where a small sphere first touches is the drawn surface, which varies
    const reach: number[] = [];
    const nOut = new Vector3();
    for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1], [1, 1, 0], [0, -1, 1]]) {
      const dir = new Vector3(...(d as [number, number, number])).normalize();
      const local = dir.clone().applyQuaternion(r.rot.clone().invert());
      const surf = r.mesh.ray(local.clone().multiplyScalar(r.bound * 1.5), local.clone().negate(), r.bound * 1.5, nOut);
      const radial = r.bound * 1.5 - surf;
      reach.push(radial);
      expect(sphereVsShape(r.pos.clone().addScaledVector(dir, radial + 0.9), 0.28, sol, hit)).toBeNull();
      expect(sphereVsShape(r.pos.clone().addScaledVector(dir, radial + 0.2), 0.28, sol, hit)).not.toBeNull();
      expect(hit.normal.dot(dir)).toBeGreaterThan(0.2);
      // deep inside, the core pushes outwards
      expect(sphereVsShape(r.pos.clone().addScaledVector(dir, r.radius * 0.4), 0.28, sol, hit)).not.toBeNull();
      expect(hit.normal.dot(dir)).toBeGreaterThan(0.9);
    }
    expect(Math.max(...reach) - Math.min(...reach)).toBeGreaterThan(r.radius * 0.1);
  });
});
