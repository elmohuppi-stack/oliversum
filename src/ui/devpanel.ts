// The developer panel: the system as data, with a field, a lock and dice for every value, the derived
// numbers (escape speed, delta-v …) and the check. "Anwenden" keeps the system and reloads the page.
// A tool to try out the range of the game and to build the standard system with, not a player menu.
import { saveLocks } from '../systems/active';
import { ARCHETYPES, type ParamSpec } from '../systems/archetypes';
import { checkSystem, fmt, type Report } from '../systems/check';
import { cloneSystem, type ArchetypeId, type BodyData, type SystemData } from '../systems/data';
import { addBodies, bodyLockPaths, generate } from '../systems/generator';
import { SIZE_NAME, SIZE_SCALE, STANDARD, type PlanetSize } from '../systems/standard';

export interface DevPanelApi {
  /** the system the game plays now */
  current(): SystemData;
  /** keep the system (null: back to the standard system) and reload */
  apply(d: SystemData | null): void;
  /** the panel was closed */
  closed(): void;
  /** for testing several ships: puts another Falke next to the player; returns a message */
  addShip?(): string;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const e = Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];
  e.append(...kids);
  return e;
};

const CSS = `
#dev { position: fixed; top: 0; right: 0; bottom: 0; width: min(620px, 100vw); z-index: 30; display: flex; flex-direction: column;
  background: rgba(2,10,18,.93); border-left: 1px solid rgba(120,200,255,.35); color: #cfefff; font-size: 12px; }
#dev .scroll { flex: 1; overflow-y: auto; padding: 12px 14px 20px; }
#dev h2 { font-size: 13px; color: #4fe3ff; letter-spacing: 2px; margin: 14px 0 6px; text-transform: uppercase; }
#dev h3 { font-size: 13px; margin: 0; display: flex; gap: 8px; align-items: center; }
#dev .note { opacity: .7; font-size: 11px; margin: 4px 0 8px; line-height: 1.4; }
#dev .body { border: 1px solid rgba(120,200,255,.3); padding: 8px 10px; margin: 10px 0; }
#dev .body.home { border-color: rgba(79,227,255,.8); }
#dev .row { display: grid; grid-template-columns: 170px 1fr 84px 26px; gap: 6px; align-items: center; margin: 2px 0; }
#dev .row.sub span:first-child { padding-left: 14px; opacity: .85; }
#dev input, #dev select, #dev textarea { font: inherit; color: #cfefff; background: rgba(120,200,255,.08); border: 1px solid rgba(120,200,255,.3); padding: 2px 4px; min-width: 0; }
#dev input[type=range] { padding: 0; accent-color: #4fe3ff; }
#dev input[type=checkbox] { justify-self: start; }
#dev button { font: inherit; color: #cfefff; background: none; border: 1px solid rgba(120,200,255,.45); padding: 3px 9px; cursor: pointer; }
#dev button:hover { background: rgba(79,227,255,.12); }
#dev button:disabled { opacity: .35; cursor: default; }
#dev button.lock { padding: 1px 0; width: 26px; border-color: rgba(120,200,255,.2); }
#dev button.lock.on { border-color: #ffcc4d; color: #ffcc4d; }
#dev .acts { display: flex; gap: 6px; flex-wrap: wrap; margin: 6px 0; }
#dev .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
#dev .derived { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px 10px; margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(120,200,255,.2); font-size: 11px; opacity: .9; }
#dev .derived b { font-weight: normal; color: #4fe3ff; }
#dev .foot { border-top: 1px solid rgba(120,200,255,.35); padding: 8px 14px; max-height: 38vh; overflow-y: auto; }
#dev .probs { margin-bottom: 8px; font-size: 11px; line-height: 1.45; }
#dev .error { color: #ff6a4d; }
#dev .warning { color: #ffcc4d; }
#dev .info { opacity: .6; }
#dev textarea { width: 100%; height: 120px; margin-top: 6px; }
`;

const randomSeed = () => Math.floor(Math.random() * 1e6);
const TYPES = Object.keys(ARCHETYPES) as ArchetypeId[];

export class DevPanel {
  private root: HTMLDivElement;
  private scroll: HTMLDivElement;
  private probs: HTMLDivElement;
  private applyBtn: HTMLButtonElement;
  private data!: SystemData;
  private derivedEls = new Map<string, HTMLElement>();
  private timer = 0;
  isOpen = false;

  constructor(private api: DevPanelApi, private locks: Set<string>) {
    document.head.append(el('style', { textContent: CSS }));
    this.scroll = el('div', { className: 'scroll' });
    this.probs = el('div', { className: 'probs' });
    this.applyBtn = el('button', { textContent: 'Anwenden (lädt neu)', onclick: () => this.api.apply(this.data) });
    const foot = el('div', { className: 'foot' }, this.probs, el('div', { className: 'acts' },
      this.applyBtn,
      el('button', { textContent: 'Zurück zum Standard-System', onclick: () => this.api.apply(null) }),
      el('button', { textContent: 'Verwerfen', onclick: () => this.load(this.api.current()) }),
      el('button', { textContent: 'JSON', onclick: () => this.showJson() }),
      ...(this.api.addShip ? [el('button', {
        textContent: 'Weiteren Falken holen (Test)',
        title: 'Stellt einen zweiten Falken neben dich: gelandet daneben, im All 25 m daneben mit deinem Tempo',
        onclick: () => { this.probs.textContent = this.api.addShip!(); },
      })] : []),
      el('button', { textContent: 'Schließen (F2)', onclick: () => this.close() }),
    ));
    this.root = el('div', { id: 'dev', className: 'hidden' }, this.scroll, foot);
    // typing and clicking here is not flying
    this.root.addEventListener('keydown', (e) => {
      if (e.code !== 'F2' && e.code !== 'Escape') e.stopPropagation();
    });
    document.body.append(this.root);
  }

  open() {
    if (!this.data) this.load(this.api.current());
    this.root.classList.remove('hidden');
    this.isOpen = true;
  }

  close() {
    this.root.classList.add('hidden');
    this.isOpen = false;
    this.api.closed();
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }

  private load(d: SystemData) {
    this.data = cloneSystem(d);
    this.render();
  }

  // ---------- locks ----------

  private lockBtn(path: string): HTMLButtonElement {
    const b = el('button', { className: 'lock', title: 'Fest: beim Würfeln bleibt der Wert' });
    const show = () => {
      const on = this.locks.has(path);
      b.textContent = on ? '■' : '□';
      b.classList.toggle('on', on);
    };
    b.onclick = () => {
      if (this.locks.has(path)) this.locks.delete(path);
      else this.locks.add(path);
      saveLocks(this.locks);
      show();
    };
    show();
    return b;
  }

  private lockAll(b: BodyData, on: boolean) {
    for (const p of bodyLockPaths(b)) {
      if (on) this.locks.add(p);
      else this.locks.delete(p);
    }
    saveLocks(this.locks);
    this.render();
  }

  // ---------- fields ----------

  /** a number with an optional slider and lock */
  private num(label: string, get: () => number, set: (v: number) => void, o: { min?: number; max?: number; step?: number; lock?: string; sub?: boolean; rebuild?: boolean } = {}) {
    const step = o.step ?? 1;
    const box = el('input', { type: 'number', step: String(step), value: String(get()) });
    const slider = o.min !== undefined && o.max !== undefined
      ? el('input', { type: 'range', min: String(o.min), max: String(o.max), step: String(step), value: String(get()) })
      : el('span');
    const put = (v: number) => {
      if (!Number.isFinite(v)) return;
      set(v);
      if (o.rebuild) this.render();
      else this.changed();
    };
    box.addEventListener('change', () => {
      if (slider instanceof HTMLInputElement) slider.value = box.value;
      put(Number(box.value));
    });
    if (slider instanceof HTMLInputElement) {
      slider.addEventListener('input', () => {
        box.value = slider.value;
        set(Number(slider.value));
        this.changed();
      });
    }
    return el('div', { className: o.sub ? 'row sub' : 'row' }, el('span', { textContent: label }), slider, box, o.lock ? this.lockBtn(o.lock) : el('span'));
  }

  private text(label: string, get: () => string, set: (v: string) => void, lock?: string) {
    const box = el('input', { type: 'text', value: get() });
    box.addEventListener('change', () => {
      set(box.value);
      this.changed();
    });
    box.style.gridColumn = 'span 2';
    return el('div', { className: 'row' }, el('span', { textContent: label }), box, lock ? this.lockBtn(lock) : el('span'));
  }

  private select<T extends string>(label: string, value: T, options: [T, string][], set: (v: T) => void, lock?: string) {
    const s = el('select');
    for (const [v, t] of options) s.append(el('option', { value: v, textContent: t, selected: v === value }));
    s.addEventListener('change', () => set(s.value as T));
    s.style.gridColumn = 'span 2';
    return el('div', { className: 'row' }, el('span', { textContent: label }), s, lock ? this.lockBtn(lock) : el('span'));
  }

  private check(label: string, value: boolean, set: (v: boolean) => void, lock?: string) {
    const c = el('input', { type: 'checkbox', checked: value });
    c.addEventListener('change', () => set(c.checked));
    return el('div', { className: 'row' }, el('span', { textContent: label }), c, el('span'), lock ? this.lockBtn(lock) : el('span'));
  }

  // ---------- render ----------

  private render() {
    const d = this.data;
    this.derivedEls.clear();
    const scaleName = (Object.keys(SIZE_SCALE) as PlanetSize[]).find((s) => SIZE_SCALE[s] === d.scale);
    const kids: Node[] = [
      el('div', { className: 'head' }, el('h3', { textContent: 'Entwickler-Panel · Sternsystem' })),
      el('p', {
        className: 'note',
        textContent: 'Alle Längen in Metern bei „Groß“; der Maßstab verkleinert oder vergrößert das ganze System. '
          + '■ = fest: beim Würfeln bleibt der Wert. Werte ohne Schloss kommen aus dem Seed.',
      }),
      el('div', { className: 'acts' },
        el('button', { textContent: 'System würfeln', title: 'Neuer Seed; feste Werte bleiben', onclick: () => this.roll() }),
        el('button', { textContent: '+ Körper würfeln', onclick: () => this.addRandom() }),
        el('button', { textContent: '+ Körper von Hand', onclick: () => this.addManual() }),
      ),
      el('h2', { textContent: 'System' }),
      this.text('Name', () => d.name, (v) => (d.name = v), 'name'),
      this.num('Seed', () => d.seed, (v) => (d.seed = Math.round(v)), { step: 1 }),
      this.num(`Maßstab${scaleName ? ` (${SIZE_NAME[scaleName]})` : ''}`, () => d.scale, (v) => (d.scale = v), { step: 0.005, rebuild: true }),
      this.num('Zahl der Körper', () => d.bodies.length, () => undefined, { lock: 'count' }),
      this.num('Sternradius (m)', () => d.star.radius, (v) => (d.star.radius = v), { min: 500, max: 20000, step: 50, lock: 'star.radius' }),
      this.num('Schwerkraft Stern (m/s²)', () => d.star.g, (v) => (d.star.g = v), { min: 1, max: 60, step: 0.1, lock: 'star.g' }),
      el('h2', { textContent: 'Körper (von innen nach außen)' }),
    ];
    // planets from the inside out, each followed by its moons
    const planets = d.bodies.filter((b) => !b.parent).sort((a, b) => a.orbit.a - b.orbit.a);
    const order = planets.flatMap((p) => [p, ...d.bodies.filter((m) => m.parent === p.id).sort((a, b) => a.orbit.a - b.orbit.a)]);
    for (const b of order) kids.push(this.bodyCard(b));
    this.scroll.replaceChildren(...kids);
    this.changed(true);
  }

  private bodyCard(b: BodyData): HTMLElement {
    const arch = ARCHETYPES[b.type];
    const L = (f: string) => `${b.id}.${f}`;
    const derived = el('div', { className: 'derived' });
    this.derivedEls.set(b.id, derived);
    const card = el('div', { className: b.base ? 'body home' : 'body' },
      el('div', { className: 'head' },
        el('h3', {}, `${b.name || '(ohne Namen)'}`, el('span', { className: 'note', textContent: `${arch.label} · ${b.id}` })),
        el('div', { className: 'acts' },
          el('button', { textContent: 'Würfeln', title: 'Nur diesen Körper neu würfeln; seine festen Werte bleiben', onclick: () => this.rollBody(b) }),
          el('button', { textContent: 'Alles fest', onclick: () => this.lockAll(b, true) }),
          el('button', { textContent: 'Alles frei', onclick: () => this.lockAll(b, false) }),
          el('button', { textContent: 'Entfernen', onclick: () => this.remove(b) }),
        ),
      ),
      this.text('Name', () => b.name, (v) => (b.name = v), L('name')),
      this.select('Art', b.type, TYPES.map((t) => [t, ARCHETYPES[t].label]), (v) => this.setType(b, v), L('type')),
      this.check('Heimat (Basis, Startbahn)', b.base, (v) => {
        for (const o of this.data.bodies) o.base = false;
        b.base = v;
        this.render();
      }, L('base')),
      ...(b.base
        ? [this.num('Weltraumhafen gedreht (°, im Uhrzeigersinn)', () => -((b.spaceportTurn ?? -Math.PI / 4) * 180) / Math.PI, (v) => (b.spaceportTurn = (-v * Math.PI) / 180), { min: -90, max: 90, step: 7.5, lock: L('spaceport'), sub: true })]
        : []),
      this.num('Radius (m)', () => b.radius, (v) => (b.radius = v), { min: 20, max: 10000, step: 10, lock: L('radius') }),
      this.num('Schwerkraft (m/s²)', () => b.g, (v) => (b.g = v), { min: 0.05, max: 30, step: 0.05, lock: L('g') }),
      this.num('Bahnradius (m)', () => b.orbit.a, (v) => (b.orbit.a = v), { min: 2000, max: 400000, step: 100, lock: L('orbit') }),
      this.num('Stellung auf der Bahn (rad)', () => b.orbit.phase, (v) => (b.orbit.phase = v), { min: 0, max: 6.28, step: 0.01, lock: L('phase') }),
      this.num('Exzentrizität (0 = Kreis)', () => b.orbit.e ?? 0, (v) => (b.orbit.e = v), { min: 0, max: 0.95, step: 0.01 }),
      this.num('Neigung (rad)', () => b.orbit.i ?? 0, (v) => (b.orbit.i = v), { min: 0, max: 1.57, step: 0.01 }),
      this.num('Richtung des aufsteigenden Knotens (rad)', () => b.orbit.node ?? 0, (v) => (b.orbit.node = v), { min: 0, max: 6.28, step: 0.01 }),
      this.num('Lage des sonnennächsten Punkts (rad)', () => b.orbit.peri ?? 0, (v) => (b.orbit.peri = v), { min: 0, max: 6.28, step: 0.01 }),
      this.num('Seed der Oberfläche', () => b.seed, (v) => (b.seed = Math.round(v)), { step: 1, lock: L('seed') }),
      this.select('Drehung', b.turn ? 'turn' : b.day === 'locked' ? 'locked' : b.day ? 'free' : 'none', [['none', 'keine'], ['free', 'eigener Tag'], ['turn', 'Drehung gegen die Sterne'], ['locked', 'gebunden (Mond)']], (v) => {
        b.day = v === 'locked' ? 'locked' : v === 'free' ? 2304 : undefined;
        b.turn = v === 'turn' ? -1152 : undefined;
        this.render();
      }, L('rotation')),
      this.check('Atmosphäre', !!b.atmosphere, (v) => {
        b.atmosphere = v ? { ...arch.atmosphere, top: Math.round(b.radius), scaleHeight: Math.round(b.radius * 0.17) } : null;
        this.render();
      }, L('atmosphere')),
    );
    if (b.atmosphere) {
      const a = b.atmosphere;
      card.append(
        this.num('Höhe der Atmosphäre (m)', () => a.top, (v) => (a.top = v), { min: 50, max: 10000, step: 10, sub: true }),
        this.num('Skalenhöhe (m)', () => a.scaleHeight, (v) => (a.scaleHeight = v), { min: 10, max: 3000, step: 5, sub: true }),
        this.num('Luftwiderstand (1/s)', () => a.drag, (v) => (a.drag = v), { min: 0, max: 0.5, step: 0.005, sub: true }),
      );
    }
    if (typeof b.turn === 'number') {
      card.append(
        this.num('Drehung gegen die Sterne (s bei Groß; < 0 rückwärts)', () => b.turn as number, (v) => (b.turn = v || 1), { min: -20000, max: 20000, step: 10, sub: true }),
        this.num('Achsneigung (°)', () => ((b.tilt ?? 0) * 180) / Math.PI, (v) => (b.tilt = (v * Math.PI) / 180), { min: 0, max: 180, step: 0.5, sub: true }),
        this.num('Neigungsrichtung (rad)', () => b.tiltDir ?? 0, (v) => (b.tiltDir = v), { min: 0, max: 6.28, step: 0.01, sub: true }),
      );
    } else if (typeof b.day === 'number') {
      card.append(
        this.num('Tag, Sonne zu Sonne (s bei Groß; < 0 rückwärts)', () => b.day as number, (v) => (b.day = v || 1), { min: -20000, max: 20000, step: 10, sub: true }),
        this.num('Achsneigung (°)', () => ((b.tilt ?? 0) * 180) / Math.PI, (v) => (b.tilt = (v * Math.PI) / 180), { min: 0, max: 180, step: 0.5, sub: true }),
        this.num('Neigungsrichtung (rad)', () => b.tiltDir ?? 0, (v) => (b.tiltDir = v), { min: 0, max: 6.28, step: 0.01, sub: true }),
      );
    }
    card.append(this.check('Meer', b.seaLevel !== null, (v) => {
      b.seaLevel = v ? arch.sea : null;
      b.liquid = arch.liquid;
      this.render();
    }, L('sea')));
    if (b.seaLevel !== null) {
      card.append(
        this.num('Meeresspiegel (m)', () => b.seaLevel ?? 0, (v) => (b.seaLevel = v), { min: -300, max: 600, step: 5, sub: true }),
        this.select('Flüssigkeit', b.liquid ?? 'water', [['water', 'Wasser'], ['lava', 'Lava'], ['methane', 'Methan']], (v) => {
          b.liquid = v;
          this.changed();
        }),
      );
    }
    card.append(el('div', { className: 'note', textContent: `Gestalt (${arch.label})` }));
    for (const p of arch.params) card.append(this.paramRow(b, p));
    card.append(derived);
    return card;
  }

  private paramRow(b: BodyData, p: ParamSpec) {
    return this.num(p.label, () => b.params[p.key] ?? p.def, (v) => (b.params[p.key] = p.int ? Math.round(v) : v), {
      min: p.min, max: p.max, step: p.step, lock: `${b.id}.params.${p.key}`, sub: true,
    });
  }

  // ---------- actions ----------

  private setType(b: BodyData, t: ArchetypeId) {
    b.type = t;
    b.params = {};
    this.render();
  }

  private remove(b: BodyData) {
    this.data.bodies = this.data.bodies.filter((x) => x !== b);
    this.render();
  }

  private roll() {
    const g = generate({ seed: randomSeed(), base: this.data, locks: this.locks });
    this.data = g.data;
    this.render();
  }

  private rollBody(b: BodyData) {
    const locks = new Set(this.locks);
    for (const o of this.data.bodies) if (o !== b) for (const p of bodyLockPaths(o)) locks.add(p);
    for (const p of ['star.radius', 'star.g', 'count', 'name']) locks.add(p);
    const g = generate({ seed: randomSeed(), base: this.data, locks });
    g.data.seed = this.data.seed;
    this.data = g.data;
    this.render();
  }

  private addRandom() {
    this.data = addBodies(this.data, randomSeed(), 1).data;
    this.render();
  }

  private addManual() {
    const d = this.data;
    const outer = Math.max(20000, ...d.bodies.map((b) => b.orbit.a * (1 + (b.orbit.e ?? 0))));
    let i = 1;
    while (d.bodies.some((b) => b.id === `h${i}`)) i++;
    d.bodies.push({
      id: `h${i}`, name: `Neuer Körper ${i}`, type: 'krater', seed: randomSeed(), radius: 500, g: 1,
      orbit: { a: Math.round(outer * 1.4), phase: 0 }, atmosphere: null, seaLevel: null, base: false, params: {},
    });
    this.render();
  }

  private showJson() {
    const area = el('textarea', { value: JSON.stringify(this.data, null, 1) });
    const msg = el('div', { className: 'note' });
    const box = el('div', {}, area, msg, el('div', { className: 'acts' },
      el('button', { textContent: 'Übernehmen', onclick: () => {
        try {
          const d = JSON.parse(area.value) as SystemData;
          if (d?.format !== 1 || !Array.isArray(d.bodies)) throw new Error('Das ist kein Sternentdeckung-Sternsystem.');
          this.load(d);
        } catch (e) {
          msg.textContent = e instanceof Error ? e.message : String(e);
          msg.className = 'note error';
        }
      } }),
      el('button', { textContent: 'Kopieren', onclick: () => navigator.clipboard?.writeText(area.value) }),
      el('button', { textContent: 'Standard-System laden', onclick: () => this.load({ ...cloneSystem(STANDARD), scale: this.data.scale }) }),
    ));
    this.scroll.prepend(box);
    this.scroll.scrollTop = 0;
  }

  // ---------- check ----------

  /** checks again after a short pause, so dragging a slider stays smooth */
  private changed(now = false) {
    clearTimeout(this.timer);
    this.applyBtn.disabled = true;
    this.timer = window.setTimeout(() => this.runCheck(), now ? 0 : 250);
  }

  private runCheck() {
    let r: Report;
    try {
      r = checkSystem(this.data);
    } catch (e) {
      r = { derived: [], problems: [{ level: 'error', body: null, text: `Fehler beim Bauen: ${e instanceof Error ? e.message : String(e)}` }], ok: false };
    }
    this.applyBtn.disabled = !r.ok;
    const order = { error: 0, warning: 1, info: 2 };
    const list = [...r.problems].sort((a, b) => order[a.level] - order[b.level]);
    this.probs.replaceChildren(...(list.length ? list : [{ level: 'info' as const, text: 'Keine Probleme.' }]).map((p) =>
      el('div', { className: p.level, textContent: `${p.level === 'error' ? 'Fehler' : p.level === 'warning' ? 'Warnung' : 'Hinweis'}: ${p.text}` })));
    for (const d of r.derived) {
      const box = this.derivedEls.get(d.id);
      if (!box) continue;
      const cell = (k: string, v: string) => el('span', {}, `${k} `, el('b', { textContent: v }));
      box.replaceChildren(
        cell('Radius', fmt(d.radius)),
        cell('Orbit am Boden', `${d.vOrbit.toFixed(0)} m/s`),
        cell('Flucht', `${d.vEscape.toFixed(0)} m/s`),
        cell('Einflussbereich', fmt(d.soi)),
        cell('Umlauf', minutes(d.period)),
        cell('um den Stern', `${d.vAroundStar.toFixed(0)} m/s`),
        cell('Δv von daheim', d.hohmannDv === null ? '–' : `${d.hohmannDv.toFixed(0)} m/s`),
        cell('Flugzeit', d.hohmannTime === null ? '–' : minutes(d.hohmannTime)),
        cell('Dichte', `${d.density.toFixed(0)}× Erde`),
        cell('Meer', `${(d.seaShare * 100).toFixed(0)} %`),
        cell('über 50°', `${(d.steepShare * 100).toFixed(1)} %`),
      );
    }
  }
}

function minutes(s: number): string {
  if (s < 3600) return `${(s / 60).toFixed(0)} min`;
  if (s < 86400 * 2) return `${(s / 3600).toFixed(1)} h`;
  return `${(s / 86400).toFixed(1)} d`;
}
