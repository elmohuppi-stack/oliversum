import { describe, expect, it } from 'vitest';
import { finestLevel } from './terrain';
import { SIZE_SCALE } from '../systems/standard';

describe('feinste Kachelstufe', () => {
  // Radius von Grünhafen je Größe: Groß hat 2600 m
  const level = (size: keyof typeof SIZE_SCALE) => finestLevel(2600 * SIZE_SCALE[size]);

  it('folgt der Rundung auf etwa 1 m Zellabstand', () => {
    expect([level('kleiner'), level('klein'), level('mittel'), level('gross'), level('kopernikus'), level('groesser')]).toEqual([2, 4, 5, 7, 8, 10]);
  });

  it('ist bei 63,5 km Stufe 12 (Zellabstand 0,77 m): Die Begrenzung auf 11 wurde zurückgenommen', () => {
    expect(level('welt2')).toBe(12);
  });
});
