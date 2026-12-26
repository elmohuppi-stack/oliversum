// An own system that is only a copy of the standard system must not hide what the standard gains later.
import { describe, expect, it } from 'vitest';
import { isStandard, olderStandard } from './active';
import { cloneSystem } from './data';
import { standardData } from './standard';

describe('copies of the standard system', () => {
  it('only the standard system the game plays (Newton) is not an own system; other sizes are', () => {
    expect(isStandard(standardData('welt2'))).toBe(true);
    expect(isStandard(standardData('gross'))).toBe(false);
    const changed = standardData('welt2');
    changed.bodies[1].g = 7.5;
    expect(isStandard(changed)).toBe(false);
  });

  it('a copy from before Kiesel is recognised, with what it misses', () => {
    const old = cloneSystem(standardData('gross'));
    old.bodies = old.bodies.filter((b) => b.id !== 'kiesel');
    expect(olderStandard(old)).toEqual({ missing: ['Kiesel'] });
  });

  it('a changed or renamed system is one\'s own, not an old copy', () => {
    const changed = cloneSystem(standardData('gross'));
    changed.bodies = changed.bodies.filter((b) => b.id !== 'kiesel');
    changed.bodies[0].radius = 2700;
    expect(olderStandard(changed)).toBeNull();
    const renamed = cloneSystem(standardData('gross'));
    renamed.bodies = renamed.bodies.filter((b) => b.id !== 'kiesel');
    renamed.name = 'Mein System';
    expect(olderStandard(renamed)).toBeNull();
    // the whole standard is no "older" copy
    expect(olderStandard(standardData('gross'))).toBeNull();
  });
});
