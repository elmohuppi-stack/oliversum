import { onLangChange, tr } from '../i18n';
// Analog gauges around the navball (after KSP): on the left two arcs side by side, the vertical speed (outer,
// zero in the middle, up is up, logarithmic) and the thrust (inner, 0 at the bottom, full at the top); on the
// right the acceleration one feels (a G-meter: standing on the ground it shows the gravity, in free fall 0).
// Drawn as one SVG around the ball; the needles swing to their values with a little inertia like real ones.

const NS = 'http://www.w3.org/2000/svg';
/** size of the SVG and the centre of the ball in it, px; the ball has radius 90 */
export const GAUGE_W = 296;
export const GAUGE_H = 220;
const CX = GAUGE_W / 2, CY = GAUGE_H / 2;
/** half the angle an arc spans, degrees */
const SPAN = 50;
/** vertical speed at the ends of the scale, m/s */
const VS_MAX = 1000;
/** acceleration at the top of its scale, m/s² */
const ACC_MAX = 40;

interface Arc {
  /** radius of the band's middle and its width */
  r: number;
  w: number;
  /** angle (degrees, counter-clockwise from the right) for a value on the gauge's own scale 0..1 */
  angle: (f: number) => number;
  /** where the coloured fill starts (gauge scale) */
  zero: number;
  fill: SVGPathElement;
  needle: SVGGElement;
  /** shown value (gauge scale), swinging towards the target */
  shown: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const at = (r: number, deg: number) => [CX + r * Math.cos(rad(deg)), CY - r * Math.sin(rad(deg))] as const;

/** an SVG arc path along radius r from angle a to angle b */
function arcPath(r: number, a: number, b: number): string {
  if (Math.abs(b - a) < 0.01) b = a + 0.01;
  const [x0, y0] = at(r, a), [x1, y1] = at(r, b);
  const large = Math.abs(b - a) > 180 ? 1 : 0;
  // SVG's y points down: going to a larger angle runs counter-clockwise on screen, sweep flag 0
  const sweep = b > a ? 0 : 1;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent?.append(e);
  return e;
}

/** vertical speed on its scale: -1 (falling fast) .. 1 (rising fast), logarithmic so 1 m/s and 500 m/s both read */
export function vsScale(v: number): number {
  return Math.sign(v) * Math.min(1, Math.log10(1 + Math.abs(v)) / Math.log10(1 + VS_MAX));
}

/** acceleration on its scale 0..1: square root, so the first g has room */
export function accScale(a: number): number {
  return Math.min(1, Math.sqrt(Math.max(0, a) / ACC_MAX));
}

export class Gauges {
  readonly el: SVGSVGElement;
  private vs: Arc;
  private thrust: Arc;
  private acc: Arc;
  private accText: SVGTextElement;
  private names: SVGTextElement[] = [];
  private last = 0;
  private accShown = 0;

  constructor() {
    this.el = svg('svg', { class: 'gauges', width: GAUGE_W, height: GAUGE_H, viewBox: `0 0 ${GAUGE_W} ${GAUGE_H}` });
    // a soft shine on the dark faces, like glass over the instruments
    const defs = svg('defs', {}, this.el);
    const grad = svg('linearGradient', { id: 'gFace', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svg('stop', { offset: 0, 'stop-color': '#0d151d' }, grad);
    svg('stop', { offset: 1, 'stop-color': '#03070b' }, grad);

    // left, outer: vertical speed, 0 in the middle (on the gauge scale 0..1 that is 0.5)
    this.vs = this.arc(118, 8, (f) => 180 + SPAN - f * 2 * SPAN, 0.5, 'vs', true);
    for (const v of [-1000, -100, -10, -1, 0, 1, 10, 100, 1000]) {
      const f = (vsScale(v) + 1) / 2;
      this.tick(this.vs, f, v === 0 ? 1 : 0.6);
      if (Math.abs(v) === 10 || Math.abs(v) === 100 || v === 0) this.label(this.vs.angle(f), 133, v === 0 ? '0' : Math.abs(v) === 1000 ? '1k' : String(Math.abs(v)));
    }
    // left, inner: thrust
    this.thrust = this.arc(104, 8, (f) => 180 + SPAN - f * 2 * SPAN, 0, 'thr', false);
    for (let i = 0; i <= 4; i++) this.tick(this.thrust, i / 4, i % 2 ? 0.45 : 0.7);
    // right: acceleration, with a red zone from about 2.5 g
    this.acc = this.arc(108, 10, (f) => -SPAN + f * 2 * SPAN, 0, 'acc', true, () => {
      svg('path', { d: arcPath(108, -SPAN + accScale(25) * 2 * SPAN, SPAN), class: 'gRed', 'stroke-width': 10 }, this.el);
    });
    for (const a of [0, 5, 10, 20, 30, 40]) {
      const f = accScale(a);
      this.tick(this.acc, f, a === 10 ? 1 : 0.6);
      if (a !== 5 && a !== 30) this.label(this.acc.angle(f), 124, String(a));
    }
    // names in the corners, and the number
    this.names = [
      this.text(8, 12, '', 'gName', 'start', '▲ ', 'Vertikal'),
      this.text(8, GAUGE_H - 10, '', 'gName thr', 'start', '', 'Schub'),
      this.text(GAUGE_W - 8, 12, '', 'gName', 'end', '', 'Beschl.'),
    ];
    onLangChange(() => this.names.forEach((n) => (n.textContent = n.dataset.prefix! + tr(n.dataset.de!))));
    this.accText = this.text(GAUGE_W - 8, GAUGE_H - 10, '0.0 m/s²', 'gNum', 'end');
    // the needles on top
    for (const a of [this.vs, this.thrust, this.acc]) this.el.append(a.needle);
  }

  private arc(r: number, w: number, angle: (f: number) => number, zero: number, cls: string, pointer: boolean, extra?: () => void): Arc {
    // the recessed track with a thin rim on both sides
    svg('path', { d: arcPath(r, angle(0), angle(1)), class: 'gTrack', 'stroke-width': w + 3 }, this.el);
    svg('path', { d: arcPath(r, angle(0), angle(1)), class: 'gFace', 'stroke-width': w }, this.el);
    extra?.();
    const fill = svg('path', { class: `gFill ${cls}`, 'stroke-width': w - 2 }, this.el);
    // a needle: a bright bar across the band, with a small pointer outside it where there is room
    const needle = svg('g', { class: `gNeedle ${cls}` });
    svg('line', { x1: CX + r - w / 2 - 1, y1: CY, x2: CX + r + w / 2 + 1, y2: CY }, needle);
    if (pointer) svg('path', { d: `M${CX + r + w / 2 + 1} ${CY} l5 -3.5 l0 7 z` }, needle);
    return { r, w, angle, zero, fill, needle, shown: zero };
  }

  private text(x: number, y: number, text: string, cls: string, anchor: string, prefix = '', de = ''): SVGTextElement {
    const t = svg('text', { x, y, class: cls, 'text-anchor': anchor, 'dominant-baseline': 'central' }, this.el);
    if (de) {
      // a label that follows the language: kept with its German text
      t.dataset.prefix = prefix;
      t.dataset.de = de;
      t.textContent = prefix + tr(de);
    } else t.textContent = text;
    return t;
  }

  private tick(a: Arc, f: number, strength: number) {
    const deg = a.angle(f), [x0, y0] = at(a.r - a.w / 2, deg), [x1, y1] = at(a.r + a.w / 2, deg);
    svg('line', { x1: x0, y1: y0, x2: x1, y2: y1, class: 'gTick', opacity: strength }, this.el);
  }

  private label(deg: number, r: number, text: string, cls = 'gLabel'): SVGTextElement {
    const [x, y] = at(r, deg);
    const t = svg('text', { x, y, class: cls, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, this.el);
    t.textContent = text;
    return t;
  }

  /** moves a needle (and the fill) towards f on the gauge scale */
  private set(a: Arc, f: number, k: number) {
    a.shown += (f - a.shown) * k;
    const deg = a.angle(a.shown);
    a.needle.setAttribute('transform', `rotate(${(-deg).toFixed(2)} ${CX} ${CY})`);
    a.fill.setAttribute('d', arcPath(a.r, a.angle(a.zero), deg));
  }

  /** vUp m/s, thrust 0..1 of the engines' most, felt acceleration m/s² */
  update(vUp: number, thrust: number, acc: number) {
    const now = performance.now(), dt = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0.016;
    this.last = now;
    // like a damped needle: about a tenth of a second to get there
    const k = 1 - Math.exp(-dt * 14);
    this.set(this.vs, (vsScale(vUp) + 1) / 2, k);
    this.set(this.thrust, Math.max(0, Math.min(1, thrust)), k);
    this.set(this.acc, accScale(acc), k);
    this.accShown += (acc - this.accShown) * (1 - Math.exp(-dt * 4));
    const txt = `${this.accShown.toFixed(1)} m/s²`;
    if (this.accText.textContent !== txt) this.accText.textContent = txt;
  }
}
