import { describe, expect, it } from 'vitest';
import { newThrottle, stepThrottle } from './throttle';

const keys = (o: Partial<{ up: boolean; down: boolean; full: boolean; cut: boolean }>) => ({ up: false, down: false, full: false, cut: false, ...o });
const hold = (t: ReturnType<typeof newThrottle>, k: Parameters<typeof keys>[0], seconds: number) => {
  for (let i = 0; i < seconds * 60; i++) stepThrottle(t, keys(k), 1 / 60);
};

describe('throttle', () => {
  it('stays where the keys left it', () => {
    const t = newThrottle();
    hold(t, { up: true }, 0.5);
    expect(t.level).toBeCloseTo(0.5, 1);
    hold(t, {}, 3);
    expect(t.level).toBeCloseTo(0.5, 1);
  });

  it('full and cut', () => {
    const t = newThrottle();
    stepThrottle(t, keys({ full: true }), 1 / 60);
    expect(t.level).toBe(1);
    stepThrottle(t, keys({ cut: true }), 1 / 60);
    expect(t.level).toBe(0);
  });

  it('going down it stops at zero; only a new press goes on into reverse', () => {
    const t = newThrottle();
    hold(t, { up: true }, 0.3);
    hold(t, { down: true }, 2);
    expect(t.level).toBe(0);
    hold(t, {}, 0.1);
    hold(t, { down: true }, 0.4);
    expect(t.level).toBeCloseTo(-0.4, 1);
    // and the same way back up
    hold(t, { up: true }, 2);
    expect(t.level).toBe(0);
  });
});
