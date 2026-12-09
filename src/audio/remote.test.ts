// Sound of other craft (8.12.2026): it arrives fainter and later, and duller the farther it comes. At 1 km in
// the heavy air it is 8 s on the way, a fifth as loud, and the heights are gone.
import { describe, expect, it } from 'vitest';
import { EARSHOT, remoteAt } from './remote';

const C = 120; // the speed of sound at the ground of Grünhafen

describe('sound from another craft', () => {
  it('is full and immediate right next to the listener', () => {
    const r = remoteAt(0, C);
    expect(r.gain).toBeCloseTo(1, 6);
    expect(r.delay).toBe(0);
    expect(r.muffle).toBe(0);
  });

  it('arrives later and fainter with distance', () => {
    const near = remoteAt(100, C), far = remoteAt(1000, C);
    expect(far.gain).toBeLessThan(near.gain);
    expect(far.delay).toBeGreaterThan(near.delay);
    expect(far.delay).toBeCloseTo(1000 / C, 6);
    expect(far.muffle).toBeGreaterThan(near.muffle);
    // a kilometre: about a fifth as loud (1 / (1 + 4))
    expect(far.gain).toBeCloseTo(0.2, 2);
  });

  it('is silent beyond earshot and where there is no air', () => {
    expect(remoteAt(EARSHOT + 1, C).gain).toBe(0);
    expect(remoteAt(EARSHOT + 1, C).muffle).toBe(1);
    expect(remoteAt(50, 0).gain).toBe(0);
  });

  it('carries the loudness of the source and stays within 0..1', () => {
    expect(remoteAt(300, C, 0.5).gain).toBeLessThan(remoteAt(300, C, 1).gain);
    expect(remoteAt(10, C, 4).gain).toBeLessThanOrEqual(1);
  });
});
