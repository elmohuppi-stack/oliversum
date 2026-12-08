import { describe, expect, it } from 'vitest';
import { accScale, vsScale } from './gauges';

describe('navball gauges', () => {
  it('read the vertical speed on a logarithmic scale: 0 in the middle, 1 m/s visible, 1000 m/s at the end', () => {
    expect(vsScale(0)).toBe(0);
    expect(vsScale(1)).toBeGreaterThan(0.08);
    expect(vsScale(-10)).toBeCloseTo(-vsScale(10), 12);
    expect(vsScale(10)).toBeLessThan(vsScale(100));
    expect(vsScale(1000)).toBeCloseTo(1, 9);
    expect(vsScale(5000)).toBe(1);
  });

  it('give the first g of acceleration room: 9.8 m/s² near the middle, 40 at the end, never below 0', () => {
    expect(accScale(9.8)).toBeGreaterThan(0.45);
    expect(accScale(9.8)).toBeLessThan(0.55);
    expect(accScale(40)).toBe(1);
    expect(accScale(400)).toBe(1);
    expect(accScale(-3)).toBe(0);
  });
});
