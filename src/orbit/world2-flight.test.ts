// Welt 2 (Roadmap 1.4): fliegt man auf der Schiene (die Bahn, auf der auch der Zeitraffer läuft) von der 90-km-Bahn
// zu Kiesel und zum zweiten Mond? Und hält die Bahn einen langen Zeitraffer (ein Jahr, 25 Tage) durch, ohne dass das Schiff
// den Bezugskörper wechselt oder Energie verliert? Kein Flug mit der Hand: die Zahlen sagen, ob es die Welt hergibt.
import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { SET } from '../world/sheet2';
import { setTime, standardSystem, type Body } from '../systems/standard';
import { coast } from './warp';
import { period } from './kepler';

const sys = standardSystem('welt2');
const home = sys.bodies.find((b) => b.def.id === 'home')!;
const body = (id: string) => sys.bodies.find((b) => b.def.id === id)!;
const rel = (b: Body, t: number) => {
  setTime(sys, t);
  return b.position.clone().sub(home.position);
};

/** the two burns of a Hohmann transfer from a circle at r0 in the plane of the moon to the moon's radius */
function transfer(id: string, t0: number) {
  const m = body(id), mu = home.def.gm;
  const r0 = home.def.radius + SET.orbitAlt, r2 = (m.orbit as { a: number }).a;
  const at = (r0 + r2) / 2, tt = Math.PI * Math.sqrt((at * at * at) / mu);
  // the moon's place and direction of travel when the ship arrives
  const pa = rel(m, t0 + tt), pb = rel(m, t0 + tt + 1);
  const n = pa.clone().cross(pb.clone().sub(pa)).normalize();
  const start = pa.clone().normalize().negate();
  const dir = n.clone().cross(start).normalize(); // direction of travel, with the moon
  const vp = Math.sqrt(mu * (2 / r0 - 1 / at));
  return { pos: start.multiplyScalar(r0), vel: dir.multiplyScalar(vp), tt, t0 };
}

describe('Welt 2 auf der Schiene', { timeout: 600000 }, () => {
  for (const id of ['kiesel', 'mond2']) {
    it(`Hohmann von der 90-km-Bahn trifft die Sphäre von ${id}`, () => {
      const t0 = 1000;
      const { pos, vel, tt } = transfer(id, t0);
      let b: Body = home, t = t0;
      const seen: string[] = [];
      for (let i = 0; i < 6 && t < t0 + tt * 1.05; i++) {
        const r = coast(sys, b, pos, vel, t, Math.min(tt * 1.05 - (t - t0), 600));
        t = r.t; b = r.body;
        for (const s of r.switched) seen.push(s.def.id);
        if (b !== home) break;
      }
      // keep going in pieces until the end of the transfer
      while (b === home && t < t0 + tt * 1.05) {
        const r = coast(sys, b, pos, vel, t, Math.min(t0 + tt * 1.05 - t, 600));
        t = r.t; b = r.body;
        for (const s of r.switched) seen.push(s.def.id);
      }
      expect(seen, `Wechsel: ${seen.join(',')}`).toContain(id);
    });
  }

  it('ein Jahr (25 Tage) Zeitraffer in der 90-km-Bahn: Bahn und Bezugskörper bleiben', () => {
    const mu = home.def.gm, r0 = home.def.radius + SET.orbitAlt;
    const pos = new Vector3(r0, 0, 0), vel = new Vector3(0, 0, Math.sqrt(mu / r0)).applyAxisAngle(new Vector3(1, 0, 0), 0.4);
    const e0 = vel.lengthSq() / 2 - mu / pos.length();
    // the plane is tilted: put the start in it
    const T = period(mu, r0);
    let b: Body = home, t = 5e6;
    const year = 25 * 86400;
    const r = coast(sys, b, pos, vel, t, Math.min(year, 400 * T));
    b = r.body;
    expect(r.stop).toBeNull();
    expect(b).toBe(home);
    const e1 = vel.lengthSq() / 2 - mu / pos.length();
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(1e-3);
  });

  it('der Umlauf des Planeten um den Leuchtkörper dauert 25 Tage und die Monde laufen um Grünhafen', () => {
    const T = period(sys.sun.def.gm, (home.orbit as { a: number }).a) / 86400;
    expect(T).toBeGreaterThan(24);
    expect(T).toBeLessThan(26);
    // Kiesel (500 km) lap in hours, the second moon in days
    expect(period(home.def.gm, (body('kiesel').orbit as { a: number }).a) / 3600).toBeCloseTo(3.1, 0);
    expect(period(home.def.gm, (body('mond2').orbit as { a: number }).a) / 3600).toBeGreaterThan(50);
  });
});
