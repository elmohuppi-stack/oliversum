import { Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { setTime, standardSystem, STANDARD, type Body, type StarSystem } from '../systems/standard';
import { Belt, ringSpec, type BeltRock } from './belt';

let sys: StarSystem, ring: Body, field: Belt, k: number;
const rings = STANDARD.bodies.find((b) => b.id === 'ring')!.rings!;
const T = 1234;

beforeAll(() => {
  sys = standardSystem('kopernikus');
  k = sys.scale;
  ring = sys.bodies.find((b) => b.def.id === 'ring')!;
  field = new Belt(sys, ringSpec(sys, ring, rings, 5));
  setTime(sys, T);
});

/** a point in Ringfels' equator at distance r (m, this size), in the sun frame */
function inRing(r: number, ang: number): Vector3 {
  const axis = ring.def.spin!.axis;
  const a = new Vector3(1, 0, 0).addScaledVector(axis, -axis.x).normalize();
  const b = new Vector3().crossVectors(axis, a);
  return a.multiplyScalar(r * Math.cos(ang)).addScaledVector(b, r * Math.sin(ang)).add(ring.position);
}

describe('Ringfels and its rings', () => {
  it('the moons circle in the equator, three with the planet and Dämmer against it', () => {
    const axis = ring.def.spin!.axis;
    expect(ring.def.spin!.rate).toBeGreaterThan(0);
    const normalOf = (id: string) => {
      const m = sys.bodies.find((b) => b.def.id === id)!;
      const r = m.position.clone().sub(ring.position), v = m.velocity.clone().sub(ring.velocity);
      return r.cross(v).normalize();
    };
    for (const id of ['hueter', 'nuss', 'treiber']) expect(normalOf(id).angleTo(axis), id).toBeLessThan(1e-3);
    // Dämmer runs backwards (plan 13.24): same plane, the normal the other way round. Going with the planet it
    // would be thrown out at 0.62 Hill radii; against it, it holds.
    expect(normalOf('daemmer').angleTo(axis)).toBeCloseTo(Math.PI, 2);
  });

  it('the rocks lie flat in the equator, go round at the speed of a circle, and leave the gap empty', () => {
    const axis = ring.def.spin!.axis, gm = ring.def.gm;
    const [gap0, gap1] = rings.gaps[0];
    const found: BeltRock[] = [];
    let inRingCount = 0, inGap = 0;
    for (let r = rings.inner + 100; r < rings.outer; r += 150) {
      for (let a = 0; a < 6.28; a += 1.3) field.near(inRing(r * k, a), T, 400 * k, found, true);
    }
    expect(found.length).toBeGreaterThan(200);
    for (const rock of found) {
      const d = rock.pos.clone().sub(ring.position);
      const h = d.dot(axis);
      const flat = d.clone().addScaledVector(axis, -h).length();
      expect(Math.abs(h)).toBeLessThan(rings.thick * k * 3 + 1);
      expect(flat).toBeGreaterThan(rings.inner * k * 0.98);
      expect(flat).toBeLessThan(rings.outer * k * 1.02);
      // the middle of the gap is empty (its edges fade)
      const mid = (gap0 + gap1) / 2, half = (gap1 - gap0) / 4;
      if (Math.abs(flat / k - mid) < half) inGap++;
      else inRingCount++;
      const v = rock.vel.clone().sub(ring.velocity).length();
      // each band goes round as one (at the speed of its middle): up to (1 + 150/3500)^1.5 ≈ 6.5 % off
      expect(Math.abs(v / Math.sqrt(gm / d.length()) - 1)).toBeLessThan(0.07);
    }
    expect(inGap).toBe(0);
    expect(inRingCount).toBeGreaterThan(200);
  });

  it('the shepherds keep their rocks off: none within reach of Hüter', () => {
    const hueter = sys.bodies.find((b) => b.def.id === 'hueter')!;
    const found = field.near(hueter.position, T, hueter.def.radius * 1.4, []);
    expect(found.length).toBe(0);
  });
});
