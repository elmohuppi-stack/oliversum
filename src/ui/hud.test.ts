// The HUD's small formatting helpers (9.12.2026, plan 13.12): the pressure next to the altitude has to read well
// at every scale - 0.3 bar on Grünhafen, 3 mbar on Dünenkamm, 1 Pa on Glutstein's exosphere.
import { describe, expect, it } from 'vitest';
import { fmtDist, fmtPress } from './hud';

describe('HUD formatting', () => {
  it('shows the pressure in the unit that reads best', () => {
    expect(fmtPress(30000)).toBe('0.30 bar');
    expect(fmtPress(15000)).toBe('0.15 bar');
    expect(fmtPress(300)).toBe('3 mbar');
    expect(fmtPress(1)).toBe('1.0 Pa');
    expect(fmtPress(0)).toBe('–');
  });

  it('keeps distances in metres up to ten kilometres, then in kilometres', () => {
    expect(fmtDist(0)).toBe('0 m');
    expect(fmtDist(9999)).toBe('9999 m');
    expect(fmtDist(12345)).toBe('12.3 km');
  });
});
