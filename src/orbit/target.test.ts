import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { groundRadius } from '../physics/ground';
import { carry } from '../physics/spin';
import { standardData } from '../systems/standard';
import { buildSystem, setTime } from '../systems/system';
import { period, propagate } from './kepler';
import { predict } from './predict';
import { bodyTarget, craftTarget, stationTarget } from './target';

const sys = buildSystem(standardData('kopernikus'));
const home = sys.bodies.find((b) => b.def.id === 'home')!;
let now = 1000;
setTime(sys, now);

describe('targets', () => {
  it('a body is where its orbit puts it', () => {
    const tg = bodyTarget(home);
    expect(tg.position).toBe(home.position);
    const later = tg.at(now + 500, new Vector3());
    setTime(sys, now + 500);
    expect(later.distanceTo(home.position)).toBeLessThan(1e-6);
    setTime(sys, now);
  });

  it('a station turns with its body: where it will be is where it then is', () => {
    const tg = stationTarget(home, () => now);
    expect(tg.at(now, new Vector3()).distanceTo(tg.position)).toBeLessThan(1e-6);
    expect(tg.name).toBe('Basis Grünhafen');
    const later = tg.at(now + 300, new Vector3());
    now += 300;
    setTime(sys, now);
    expect(later.distanceTo(tg.position)).toBeLessThan(1e-6);
    // and it moves with the ground (Grünhafen turns, 22 m/s at the pad)
    expect(tg.velocity.clone().sub(home.velocity).length()).toBeGreaterThan(15);
    now = 1000;
    setTime(sys, now);
  });

  it('the pad as a target lies on the ground, not at sea level below it', () => {
    for (const size of ['welt2', 'kopernikus'] as const) {
      const s = buildSystem(standardData(size));
      setTime(s, now);
      for (const b of s.bodies.filter((x) => x.def.refuel)) {
        const r = stationTarget(b, () => now).position.clone().sub(b.position).length();
        expect(r, b.def.name).toBeCloseTo(groundRadius(b.def, b.def.pad), 3);
      }
    }
    setTime(sys, now);
  });

  it('a craft at rest turns with the ground; one in flight coasts on its orbit', () => {
    const p = home.def;
    const ground = new Vector3(0, 0, 1).multiplyScalar(p.radius + 10);
    const rest = { pos: ground.clone(), vel: new Vector3(), rot: new Quaternion(), spin: new Vector3() };
    const resting = craftTarget({ name: 'Falke 2', kind: 'ship', pos: () => rest.pos, vel: () => rest.vel, frame: () => home, resting: () => true, alive: () => true }, () => now);
    const later = resting.at(now + 200, new Vector3());
    carry(p, rest, 200);
    setTime(sys, now + 200);
    expect(later.distanceTo(rest.pos.clone().add(home.position))).toBeLessThan(1e-3);
    setTime(sys, now);

    const r = new Vector3(p.radius * 3, 0, 0), v = new Vector3(0, 0, Math.sqrt(p.gm / (p.radius * 3)));
    const flying = craftTarget({ name: 'Juri', kind: 'walker', pos: () => r, vel: () => v, frame: () => home, resting: () => false, alive: () => true }, () => now);
    expect(flying.id).toBe('walker:Juri');
    const r2 = new Vector3(), v2 = new Vector3();
    propagate(p.gm, r, v, 400, r2, v2);
    setTime(sys, now + 400);
    expect(flying.at(now + 400, new Vector3()).distanceTo(r2.add(home.position))).toBeLessThan(1e-6);
    setTime(sys, now);
  });

  it('two crafts drifting apart: the next approach is a turn later, not now', () => {
    const p = home.def;
    const R = p.radius * 2.5;
    const r = new Vector3(R, 0, 0), v = new Vector3(0, 0, Math.sqrt(p.gm / R));
    const other = craftTarget({ name: 'Falke 2', kind: 'ship', pos: () => r, vel: () => v, frame: () => home, resting: () => false, alive: () => true }, () => now);
    // he pushes off outward at 3 m/s: a small loop about the other, back after one orbit
    const mine = v.clone().add(new Vector3(3, 0, 0));
    const pr = predict(sys, home, r.clone(), mine, now, other);
    const T = period(p.gm, R);
    expect(pr.approach!.t - now).toBeGreaterThan(T * 0.9);
    expect(pr.approach!.t - now).toBeLessThan(T * 1.1);
    // the prediction reaches one orbit, the meeting lies right at its end: the last point is a little before
    expect(pr.approach!.dist).toBeLessThan(100);
  });
});
