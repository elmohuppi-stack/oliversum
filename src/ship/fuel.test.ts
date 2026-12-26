import { describe, expect, it } from 'vitest';
import { allPlanets, gruenhafen } from '../systems/standard';
import { noControls, spawnOnPad, step, type ShipState } from './flight';
import { airThrust, burn, deltaV, lightness, propellerShare } from './fuel';
import { FALKE } from './spec';
import type { PlanetDef } from '../world/types';

const DT = 1 / 120;

/** a ship in empty space: far from the planet and outside its pull */
function inSpace(p: PlanetDef): { s: ShipState; p: PlanetDef } {
  const far = { ...p, soi: 1 };
  const s = spawnOnPad(p, FALKE);
  s.pos.set(0, 1e6, 0);
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  return { s, p: far };
}

/** a ship hovering 20 m over the landing spot */
function hovering(p: PlanetDef): ShipState {
  const s = spawnOnPad(p, FALKE);
  s.pos.setLength(s.pos.length() + 20);
  s.mode = 'hover';
  s.asleep = false;
  s.gearContact.fill(false);
  return s;
}

const frost = () => allPlanets('gross').find((p) => p.id === 'frost')!;

describe('fuel', () => {
  it('a full tank holds about 3 000 m/s with the rocket', () => {
    expect(deltaV(FALKE, FALKE.fuelMass)).toBeGreaterThan(2990);
    expect(deltaV(FALKE, FALKE.fuelMass)).toBeLessThan(3010);
    expect(deltaV(FALKE, 0)).toBe(0);
  });

  it('burning the main engine until the tank is dry gives that delta-v, and the ship gets lighter', () => {
    const { s, p } = inSpace(frost());
    // engines already turned forward
    s.nacelle = 0;
    const c = noControls();
    c.throttle = 1;
    const v0 = s.vel.clone();
    let firstAccel = 0, lastAccel = 0, empty = 0;
    for (let i = 0; i < 120 * 400 && s.fuel > 0; i++) {
      const ev = step(s, c, p, FALKE, DT);
      if (i === 0) firstAccel = s.thrust.length();
      if (s.fuel > 0) lastAccel = s.thrust.length();
      empty += ev.filter((e) => e.type === 'empty').length;
    }
    const dv = s.vel.distanceTo(v0);
    expect(dv).toBeGreaterThan(2975);
    expect(dv).toBeLessThan(3015);
    expect(firstAccel).toBeCloseTo(FALKE.mainAccel, 1);
    expect(lastAccel / firstAccel).toBeCloseTo(lightness(FALKE, 0), 1);
    expect(empty).toBe(1);
    // dry: no more thrust
    const v1 = s.vel.clone();
    for (let i = 0; i < 120; i++) step(s, c, p, FALKE, DT);
    expect(s.vel.distanceTo(v1)).toBeLessThan(1e-9);
  });

  it('hovering in thick air costs little, without air ten times more', () => {
    const minute = (p: PlanetDef) => {
      const s = hovering(p);
      const c = noControls();
      for (let i = 0; i < 120 * 60; i++) step(s, c, p, FALKE, DT);
      return { used: (FALKE.fuelMass - s.fuel) / FALKE.fuelMass, air: s.airShare, alt: s.altitude };
    };
    const home = minute(gruenhafen('gross'));
    const ice = minute(frost());
    expect(home.air).toBeGreaterThan(0.99);
    expect(home.used).toBeLessThan(0.08);
    expect(ice.air).toBe(0);
    // Frostkern pulls with 4 m/s² instead of 9, and still the rocket burns far more
    expect(ice.used).toBeGreaterThan(home.used * 3);
    expect(ice.used).toBeGreaterThan(0.08);
  });

  it('high up the air carries less, and the rocket takes over', () => {
    const p = gruenhafen('gross');
    const s = hovering(p);
    // 10.12.2026: the ASR air is 2.7 times denser than the Falke's design air, so the engines breathe up to
    // about 1.5 km; near the top of the air (2.5 km at Groß) the rocket takes over
    s.pos.setLength(p.radius + 2500);
    const c = noControls();
    for (let i = 0; i < 120 * 2; i++) step(s, c, p, FALKE, DT);
    expect(s.airShare).toBeGreaterThan(0);
    expect(s.airShare).toBeLessThan(0.3);
  });

  it('with the setting for endless fuel nothing is used', () => {
    const { s, p } = inSpace(frost());
    const c = noControls();
    c.throttle = 1;
    for (let i = 0; i < 120 * 5; i++) step(s, c, p, FALKE, DT, [], { infiniteFuel: true });
    expect(s.fuel).toBe(FALKE.fuelMass);
  });

  it('an air-breathing engine never gets a better impulse from thicker air', () => {
    expect(airThrust(3)).toBe(1);
    expect(airThrust(1)).toBe(1);
    expect(airThrust(0.13)).toBeCloseTo(0.13, 6);
    expect(airThrust(-1)).toBe(0);
  });

  it('electric propellers (Newton) use no fuel, work with an empty tank, and stop at the speed of sound', () => {
    const push = 5; // m/s², well within what the air carries
    expect(burn(FALKE, 1000, push, 0, 1, 1, true)).toEqual({ used: 0, given: 1, airShare: 1 });
    expect(burn(FALKE, 1000, push, 0, 1, 1).used).toBeGreaterThan(0); // the old worlds: the engines burn in the air
    expect(burn(FALKE, 0, push, 0, 1, 1, true).given).toBe(1);
    // half of the push from the rocket, and nothing in the tank: the propellers' half stays
    const half = burn(FALKE, 0, push, 0, (push * FALKE.dryMass) / 2 / (FALKE.hoverAccel * (FALKE.dryMass + FALKE.fuelMass)), 1, true);
    expect(half.given).toBeCloseTo(0.5, 9);
    expect(propellerShare(0.5)).toBe(1);
    expect(propellerShare(0.8)).toBeCloseTo(0.5, 9);
    expect(propellerShare(1.2)).toBe(0);
  });
});
