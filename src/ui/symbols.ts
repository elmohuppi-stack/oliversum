// The map's own symbols, after the style mockups (mockups/js/symbols.js): stroke icons on a 24×24 grid, one per
// kind of body. Each is drawn to an SVG in the colour of its kind and used as the marker of a map label, so a
// generated system gets symbols too (the body's name does not matter).
export type SymbolKind =
  | 'sun' | 'home' | 'erde' | 'lava' | 'desert' | 'ice' | 'ringed' | 'moon' | 'comet' | 'rock' | 'station' | 'unknown';

const PATH: Record<SymbolKind, string> = {
  // Sonne: disc with eight short rays
  sun: '<circle cx="12" cy="12" r="4.6"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  // Grünhafen, die Heimat: circle with a wave, standing on a cross
  home: '<circle cx="12" cy="9" r="6.2"/><path d="M7.4 9.6c1.5-1.6 3.1-1.6 4.6 0s3.1 1.6 4.6 0"/><path d="M12 15.2v7M8.6 18.8h6.8"/>',
  // a living planet without a home: circle with waves and a shore
  erde: '<circle cx="12" cy="12" r="8.4"/><path d="M4.4 10.4c1.9-1.9 3.8-1.9 5.7 0s3.8 1.9 5.7 0"/><path d="M6.2 15.4c1.7 1.5 3.4 1.5 5.1 0s3.4-1.5 5.1 0"/>',
  // Glutstein: circle with a volcano and a rising plume
  lava: '<circle cx="12" cy="13.5" r="8"/><path d="M6.5 18l3.6-6h3.8l3.6 6"/><path d="M12 12c-1.4-2.2 1.4-3.4 0-6"/>',
  // Dünenkamm: circle with two dune crests
  desert: '<circle cx="12" cy="12" r="8.4"/><path d="M4.6 14.6c2.4-3 4.9-3 7.4 0s5 3 7.4 0"/><path d="M7.6 9.6c1.5-1.8 3.1-1.8 4.6 0"/>',
  // Frostkern: circle with a six-armed ice star
  ice: '<circle cx="12" cy="12" r="8.4"/><path d="M12 6.2v11.6M7 9.1l10 5.8M7 14.9l10-5.8"/><path d="M10.6 6.9L12 8.3l1.4-1.4M10.6 17.1L12 15.7l1.4 1.4"/>',
  // Ringfels: small disc in a tilted ring, with a rock tip on top
  ringed: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-18 12 12)"/><path d="M10.6 7.3L12 4.6l1.4 2.7"/>',
  // Kiesel: crescent with a pebble
  moon: '<path d="M14.5 3.8a8.4 8.4 0 1 0 0 16.4a6.6 6.6 0 0 1 0-16.4z"/><circle cx="17.6" cy="12" r="1.3"/>',
  // Wanderer: head with three trailing streaks
  comet: '<circle cx="16.4" cy="7.6" r="3.4"/><path d="M13.8 10.2L4 20M12.6 8.4L5.6 14.6M15.6 11L10.6 19.6"/>',
  // a lumpy rock of the belt
  rock: '<path d="M4.6 13.4l2.2-5.2 5.6-2.6 6.2 3.4 1 5.6-4 4.2-6.6.6z"/><path d="M8.4 10.2l2.4 1.6M12.6 14.8l2-1"/>',
  // a landing station: a pad with a mast
  station: '<path d="M4.8 19.4h14.4"/><path d="M7.4 19.4v-3.2h9.2v3.2"/><path d="M12 16.2V7.8"/><circle cx="12" cy="6" r="1.7"/>',
  // nothing known yet (the namer mode shows this for bodies nobody has seen)
  unknown: '<circle cx="12" cy="12" r="8.4"/><path d="M9.4 9.2c0-1.6 1.2-2.7 2.7-2.7s2.6 1.1 2.6 2.5c0 2.1-2.7 2.2-2.7 4.1"/><circle cx="12" cy="16.8" r=".9"/>',
};

/** every kind, for tests and the panel */
export const SYMBOL_KINDS = Object.keys(PATH) as SymbolKind[];

/** the colour of a kind: the marker and the orbit line of its body take it */
export const SYMBOL_COLOR: Record<SymbolKind, number> = {
  sun: 0xffc860, home: 0x7fd08f, erde: 0x7fd08f, lava: 0xff8a5a, desert: 0xe6b878, ice: 0xd6e8ff,
  ringed: 0xe0d0a0, moon: 0xc6c2ba, comet: 0xa8d8ff, rock: 0xb3a48e, station: 0xc78bff, unknown: 0x9aa4b0,
};

/** which symbol a body gets: by what it is, not by its name, so generated systems get one too */
export function symbolOf(o: { sun?: boolean; archetype?: string; home?: boolean; rings?: boolean }): SymbolKind {
  if (o.sun) return 'sun';
  if (o.rings) return 'ringed';
  switch (o.archetype) {
    case 'vulkan': return 'lava';
    case 'wueste': return 'desert';
    case 'eis': return 'ice';
    case 'hochland': return 'ringed';
    case 'komet': return 'comet';
    case 'brocken': return 'rock';
    case 'krater': return 'moon';
    case 'erde': return o.home ? 'home' : 'erde';
    case 'ozean': return 'erde';
    default: return 'unknown';
  }
}

const cache = new Map<string, string>();

/** the symbol as an SVG data URL in a colour (made once per kind and colour) */
export function symbolSvg(kind: SymbolKind, colour: number): string {
  const key = `${kind}:${colour}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const c = `#${colour.toString(16).padStart(6, '0')}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none"`
    + ` stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PATH[kind]}</svg>`;
  const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  cache.set(key, url);
  return url;
}
