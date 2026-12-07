import { describe, expect, it } from 'vitest';
import { DEFAULT_BINDINGS, clashes, contextsOf, keyName } from './bindings';

describe('key bindings', () => {
  it('the default keys never do two things at the same time', () => {
    expect([...clashes(DEFAULT_BINDINGS).entries()]).toEqual([]);
  });
  it('the same key may do different things in different situations', () => {
    expect(contextsOf('fThrust')).toEqual(['flight']);
    expect(contextsOf('aJump')).toEqual(['foot']);
    expect(contextsOf('toggleFlight')).not.toContain('foot');
    expect(contextsOf('map')).toContain('foot');
  });
  it('finds a clash with a key that works everywhere', () => {
    const b = { ...DEFAULT_BINDINGS, map: 'KeyW' };
    const c = clashes(b);
    expect(c.get('map')).toEqual(expect.arrayContaining(['hFwd', 'fPitchDown', 'gPitchDown', 'aFwd']));
    expect(c.get('aFwd')).toEqual(['map']);
  });
  it('an unbound action shows a dash and clashes with nothing', () => {
    expect(keyName('')).toBe('–');
    const b = { ...DEFAULT_BINDINGS, rescue: '', toggleNavball: '' };
    expect(clashes(b).size).toBe(0);
  });
});
