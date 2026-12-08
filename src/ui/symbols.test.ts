// The map's own symbols: each kind of body has one, in its colour (after the style mockups).
import { describe, expect, it } from 'vitest';
import { SYMBOL_COLOR, SYMBOL_KINDS, symbolOf, symbolSvg } from './symbols';

describe('the symbols of the map', () => {
  it('picks a symbol by what a body is, not by its name', () => {
    expect(symbolOf({ sun: true })).toBe('sun');
    expect(symbolOf({ archetype: 'vulkan' })).toBe('lava');
    expect(symbolOf({ archetype: 'wueste' })).toBe('desert');
    expect(symbolOf({ archetype: 'eis' })).toBe('ice');
    expect(symbolOf({ archetype: 'hochland' })).toBe('ringed');
    expect(symbolOf({ archetype: 'krater' })).toBe('moon');
    expect(symbolOf({ archetype: 'komet' })).toBe('comet');
    expect(symbolOf({ archetype: 'brocken' })).toBe('rock');
    // the home planet gets the home sign, another living planet the generic one
    expect(symbolOf({ archetype: 'erde', home: true })).toBe('home');
    expect(symbolOf({ archetype: 'erde' })).toBe('erde');
    // rings win over the archetype (Ringfels is a highland planet with rings)
    expect(symbolOf({ archetype: 'wueste', rings: true })).toBe('ringed');
    // a body nobody knows (a generated archetype this build has no sign for)
    expect(symbolOf({ archetype: 'gas' })).toBe('unknown');
  });

  it('draws every kind once, in its colour, as an SVG', () => {
    for (const kind of SYMBOL_KINDS) {
      const url = symbolSvg(kind, SYMBOL_COLOR[kind]);
      expect(url.startsWith('data:image/svg+xml,')).toBe(true);
      expect(decodeURIComponent(url)).toContain(`stroke="#${SYMBOL_COLOR[kind].toString(16).padStart(6, '0')}"`);
      // made once: the same call gives the same string back
      expect(symbolSvg(kind, SYMBOL_COLOR[kind])).toBe(url);
    }
    // every kind has a colour
    expect(SYMBOL_KINDS.every((k) => typeof SYMBOL_COLOR[k] === 'number')).toBe(true);
    // the question mark is the unknown one
    const unknown = decodeURIComponent(symbolSvg('unknown', 0x9aa4b0));
    expect(unknown).toContain('M9.4 9.2');
    expect(decodeURIComponent(symbolSvg('moon', 0xc6c2ba))).toContain('a8.4 8.4 0 1 0');
  });
});
