import { describe, expect, it } from 'vitest';
import { finestLevel } from './terrain';
import { SIZE_SCALE } from '../systems/standard';

describe('feinste Kachelstufe', () => {
  // Radius von Grünhafen je Größe: Groß hat 2600 m
  const level = (size: keyof typeof SIZE_SCALE) => finestLevel(2600 * SIZE_SCALE[size]);

  it('bleibt bis 26 km wie die alte Regel (Zellabstand etwa 1 m)', () => {
    expect([level('kleiner'), level('klein'), level('mittel'), level('gross'), level('kopernikus'), level('groesser')]).toEqual([2, 4, 5, 7, 8, 10]);
  });

  it('ist bei 63,5 km eine Stufe gröber als die Rundung (11 statt 12): Zellabstand um 1,5 m', () => {
    expect(level('welt2')).toBe(11);
    const spacing = (63500 * Math.PI) / 2 / 32 / 2 ** 11;
    expect(spacing).toBeGreaterThan(1.4);
    expect(spacing).toBeLessThan(1.6);
  });
});
