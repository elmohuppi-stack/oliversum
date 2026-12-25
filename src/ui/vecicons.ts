// The flight-vector symbols, one drawing everywhere they appear: the navball, the orientation buttons and the
// in-flight picture. Each one is a ring with a mark inside or on it; the mark tells the kind apart:
// prograde: dot and a tick up · retrograde: cross · normal: triangle up · antinormal: triangle down ·
// radial out: filled diamond · radial in: hollow diamond · target: filled square · anti-target: dashed ring with square ·
// manoeuvre node: plus. Drawn in currentColor, so each place sets the colour in CSS.
const ring = (dash = '') => `<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.3"${dash}/>`;
const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;

export const VEC = {
  pro: svg(`${ring()}<circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 4V0.5" stroke="currentColor" stroke-width="1.3"/>`),
  retro: svg(`${ring()}<path d="M8 8L16 16M16 8L8 16" stroke="currentColor" stroke-width="1.3"/>`),
  normal: svg(`${ring()}<path d="M12 7.5L15.5 14H8.5Z" fill="currentColor"/>`),
  anti: svg(`${ring()}<path d="M8.5 10H15.5L12 16.5Z" fill="currentColor"/>`),
  radOut: svg(`${ring()}<path d="M12 7.5L16.5 12L12 16.5L7.5 12Z" fill="currentColor"/>`),
  radIn: svg(`${ring()}<path d="M12 7.5L16.5 12L12 16.5L7.5 12Z" fill="none" stroke="currentColor" stroke-width="1.3"/>`),
  tgt: svg(`${ring()}<rect x="9.5" y="9.5" width="5" height="5" fill="currentColor"/>`),
  antiTgt: svg(`${ring(' stroke-dasharray="3 2.2"')}<rect x="9.5" y="9.5" width="5" height="5" fill="currentColor"/>`),
  node: svg(`${ring()}<path d="M12 7.5V16.5M7.5 12H16.5" stroke="currentColor" stroke-width="1.5"/>`),
} as const;
export type VecKey = keyof typeof VEC;

/** the orientation button for each attitude mode, shown with the same symbol as the navball */
export const ATT_VEC: Record<string, VecKey> = {
  prograde: 'pro', retrograde: 'retro', normal: 'normal', antinormal: 'anti',
  radialOut: 'radOut', radialIn: 'radIn', target: 'tgt', antitarget: 'antiTgt', maneuver: 'node',
};
