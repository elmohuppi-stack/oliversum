import { describe, expect, it } from 'vitest';
import { airFactorSea } from '../physics/sound';
import { standardSystem } from '../systems/standard';
import { setHonestAir } from './airProbe';

describe('Probe „ehrliche Luft“', () => {
  it('die Flügel wirken rund zwölfmal so stark, und zurück gilt wieder die heutige Luft', () => {
    const p = standardSystem('welt2').bodies[0].def;
    const tuned = p.atmosphere!.design!, today = airFactorSea(p);
    setHonestAir(p, tuned, true);
    expect(airFactorSea(p) / today).toBeCloseTo(tuned / 2.78, 6);
    setHonestAir(p, tuned, false);
    expect(airFactorSea(p)).toBe(today);
  });
});
