import { describe, expect, it } from 'vitest';
import { WORLD, WORLD_1_SAVES_KEY, hasWorld1Saves, worldDb, worldKey } from './epoch';

const mem = (o: Record<string, string>) => ({ getItem: (k: string) => o[k] ?? null });

describe('Welt-Epochen', () => {
  it('trennen die Schlüssel der neuen Welt von denen der alten', () => {
    expect(worldKey('saves.v1')).toBe(`oliversum.${WORLD}.saves.v1`);
    expect(worldKey('saves.v1')).not.toBe(WORLD_1_SAVES_KEY);
    expect(worldDb('far')).toBe(`oliversum-${WORLD}-far`);
    expect(worldDb('far')).not.toBe('oliversum-far');
  });

  it('erkennen Spielstände aus Welt 1, ohne sie anzufassen', () => {
    expect(hasWorld1Saves(mem({}))).toBe(false);
    expect(hasWorld1Saves(mem({ [WORLD_1_SAVES_KEY]: '{broken' }))).toBe(false);
    expect(hasWorld1Saves(mem({ [WORLD_1_SAVES_KEY]: JSON.stringify({ auto: null, quick: null, slots: [] }) }))).toBe(false);
    expect(hasWorld1Saves(mem({ [WORLD_1_SAVES_KEY]: JSON.stringify({ auto: { v: 6 }, quick: null, slots: [] }) }))).toBe(true);
    expect(hasWorld1Saves(mem({ [WORLD_1_SAVES_KEY]: JSON.stringify({ auto: null, quick: null, slots: [{}] }) }))).toBe(true);
  });
});
