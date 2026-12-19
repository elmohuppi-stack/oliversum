// Der Falke und der Hyper-Falke in Newtons Luft (Roadmap 2.4, 19.12.2026): ein kurzer Flug im Rechner, ohne Spiel.
// Schweben, Steigen im Schwebemodus, Geradeausflug mit dem Hauptantrieb: bleibt er ruhig, kommt er auf Geschwindigkeit,
// wie viel Treibstoff braucht das (in der Luft: Propeller, kaum Rakete)?
import { Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { groundRadius } from '../physics/ground';
import { surfaceVel } from '../physics/spin';
import { standardSystem } from '../systems/standard';
import type { PlanetDef } from '../world/types';
import { basisQuat, noControls, spawnOnPad, step, tangent, type ShipState } from './flight';
import { FALKE, HYPERFALKE, type ShipSpec } from './spec';

let P: PlanetDef;
beforeAll(() => { P = standardSystem('welt2').bodies[0].def; });
const DT = 1 / 60;

function placed(spec: ShipSpec, height: number, mode: ShipState['mode']): ShipState {
  const s = spawnOnPad(P, spec);
  const up = s.pos.clone().normalize();
  s.pos.copy(up).multiplyScalar(groundRadius(P, up) + spec.groundOffset + height);
  tangent(s.heading.set(0, 1, 0), up);
  basisQuat(up, s.heading, s.rot);
  s.mode = mode; s.asleep = false; s.gearDown = false; s.gearContact.fill(false); s.touching = false;
  return s;
}

describe.each([['Falke', FALKE], ['Hyper-Falke', HYPERFALKE]] as const)('%s in Newtons Luft', (_n, spec) => {
  it('schwebt 20 s ruhig in 200 m Höhe und verbraucht dabei fast nur Luftschub (Propeller)', () => {
    const s = placed(spec, 200, 'hover');
    const f0 = s.fuel, h0 = s.pos.length();
    let share = 0, n = 0;
    for (let t = 0; t < 20; t += DT) { step(s, noControls(), P, spec, DT); share += s.airShare; n++; }
    expect(Math.abs(s.pos.length() - h0)).toBeLessThan(15);
    expect(surfaceVel(P, s.pos, s.vel).length()).toBeLessThan(3);
    expect(share / n).toBeGreaterThan(0.9);
    // the tank lasts a quarter of an hour of hovering at least (electric propellers: the air share's isp)
    expect(f0 / ((f0 - s.fuel) / 20)).toBeGreaterThan(900);
  });

  it('im Flug mit vollem Schub beschleunigt er kräftig, ohne dass das Modell ausreißt (4 s)', () => {
    const s = placed(spec, 300, 'flight');
    const fwd = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    // start with 90 m/s over the ground: the air turns with the planet, the ship is placed with the ground's speed
    s.vel.addScaledVector(fwd, 90);
    let vmax = 0;
    for (let t = 0; t < 4; t += DT) {
      const c = noControls(); c.throttle = 1;
      step(s, c, P, spec, DT);
      vmax = Math.max(vmax, surfaceVel(P, s.pos, s.vel).length());
    }
    expect(vmax).toBeGreaterThan(120);
    expect(vmax).toBeLessThan(250);
    expect(Number.isFinite(s.pos.length())).toBe(true);
    expect(s.hull).toBeGreaterThan(0);
  });
});
