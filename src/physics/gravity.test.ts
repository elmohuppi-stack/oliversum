// The air's pressure (9.12.2026, plan 13.12): exp(-h/scaleHeight) like the density, from the body's sea-level
// pressure. It is only for the instruments - the flight model still works on drag and the air factor.
import { describe, expect, it } from 'vitest';
import { standardSystem } from '../systems/standard';
import { airPressure, P_SEA } from './gravity';

const sys = standardSystem('kopernikus');
const body = (id: string) => sys.bodies.find((b) => b.def.id === id)!.def;

describe('air pressure', () => {
  it('is 0.3 bar at sea level of Grünhafen and halves every 760 m', () => {
    const p = body('home');
    expect(airPressure(p, 0)).toBeCloseTo(P_SEA, 0);
    const H = p.atmosphere!.scaleHeight;
    expect(airPressure(p, H)).toBeCloseTo(P_SEA / Math.E, 0);
    expect(airPressure(p, H * Math.LN2)).toBeCloseTo(P_SEA / 2, 0); // half the pressure at H * ln 2 ≈ 760 m
    expect(airPressure(p, p.atmosphere!.top + 1)).toBe(0);
  });

  it('is nothing without air, and tiny on the near-airless bodies', () => {
    expect(airPressure(body('frost'), 0)).toBe(0);
    expect(airPressure(body('glut'), 0)).toBe(1); // an Io-like exosphere
    expect(airPressure(body('duene'), 0)).toBe(300); // a hundredth of Grünhafen's
    expect(airPressure(body('daemmer'), 0)).toBe(0); // dust, not gas
  });
});
