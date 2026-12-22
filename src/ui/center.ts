// The space center at home, a screen of the menu like in KSP: start a new ship (vehicle, start site, crew),
// go to anything out there, recover what stands on Grünhafen (its crew goes back to the base), and see
// who is at the base and who is missing.

import { tr, tf } from '../i18n';
import { isFalkeClass, type VehicleKind } from '../ship/spec';

/** where a new ship starts at home: the pad, the runway, the parking lot or the balloon field (11.12.2026) */
export type Site = 'pad' | 'runway' | 'parking' | 'balloon';

/** a vehicle the center can start, and where it may start (only sites the home planet has) */
export interface CenterVehicle {
  kind: VehicleKind;
  name: string;
  seats: number;
  needsPilot: boolean;
  sites: Site[];
}

export interface CenterCraft {
  /** ship:<name> or walker:<name> */
  id: string;
  name: string;
  ship: boolean;
  /** aboard (a ship) */
  crew: string[];
  /** where it is, in words */
  where: string;
  /** the one controlled now (or the ship last flown) */
  controlled: boolean;
  /** why it cannot be recovered, null if it can */
  recover: string | null;
}

/** what the space center needs from the game */
export interface CenterApi {
  /** a reason nothing can be done right now, or null */
  busy(): string | null;
  crafts(): CenterCraft[];
  base(): string[];
  /** hours until back, null: never */
  missing(): { name: string; hours: number | null }[];
  /** what can be started; the first is chosen at first */
  vehicles: CenterVehicle[];
  /** what stands on a start site now (recovered when a ship starts there) */
  onSite(site: Site): string[];
  /** a new astronaut at the base; returns the name */
  hire(): string;
  /** a new ship with this crew from the base; the game goes on with it */
  launch(kind: VehicleKind, site: Site, crew: string[]): void;
  /** to a craft; the game goes on there */
  go(id: string): void;
  recover(id: string): void;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const e = Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];
  e.append(...kids);
  return e;
};

export const SITE_NAME: Record<Site, string> = { pad: 'Landeplatz', runway: 'Startbahn', parking: 'Parkplatz', balloon: 'Ballonplatz' };
/** "auf dem Landeplatz", "auf der Startbahn", … */
export const SITE_AT: Record<Site, string> = { pad: 'auf dem Landeplatz', runway: 'auf der Startbahn', parking: 'auf dem Parkplatz', balloon: 'auf dem Ballonplatz' };

const fmtHours = (h: number) => {
  const m = Math.ceil(h * 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
};

export class Center {
  private site: Site = 'pad';
  private siteFor: VehicleKind | null = null;
  private kind: VehicleKind = 'falke';
  /** the crew chosen for the next ship (names at the base) */
  private crew: string[] = [];
  private chosenOnce = false;

  constructor(private panel: HTMLElement, private api: () => CenterApi, private back: () => void) {}

  /** opened anew: the first one at the base is chosen as pilot again */
  open() {
    this.crew = [];
    this.chosenOnce = false;
    this.render();
  }

  /** what the screen shows, to see whether it changed */
  private shown = '';
  private lastCheck = 0;

  /** shown anew when the crafts, the base or the missing changed (checked twice a second, minutes for the missing) */
  refresh() {
    const now = performance.now();
    if (now - this.lastCheck < 500) return;
    this.lastCheck = now;
    if (this.key() !== this.shown) this.render();
  }

  private key() {
    const api = this.api();
    return JSON.stringify([api.busy(), api.crafts(), api.base(), api.missing().map((m) => [m.name, m.hours === null ? null : Math.ceil(m.hours * 60)]), api.onSite(this.site)]);
  }

  render() {
    this.shown = this.key();
    const api = this.api(), p = this.panel;
    const base = api.base();
    // the choice holds only who is still at the base; at first the first one there flies
    this.crew = this.crew.filter((n) => base.includes(n));
    if (!this.chosenOnce && !this.crew.length && base.length) this.crew = [base[0]];
    const vehicle = api.vehicles.find((v) => v.kind === this.kind) ?? api.vehicles[0];
    this.kind = vehicle.kind;
    // a vehicle starts on its first site (for aircraft the runway) until the player chooses another
    if (this.siteFor !== vehicle.kind || !vehicle.sites.includes(this.site)) this.site = vehicle.sites[0];
    this.siteFor = vehicle.kind;
    const seats = vehicle.seats;
    this.crew = this.crew.slice(0, seats);
    const busy = api.busy();
    const btn = (text: string, onclick: () => void, cls = '') => el('button', { textContent: text, className: cls, onclick });

    p.replaceChildren(
      el('h2', { textContent: tr('Weltraumcenter Grünhafen') }),
      el('p', {
        className: 'note',
        textContent: tr('Hier startest du neue Schiffe, wechselst zu allem, was unterwegs ist, und birgst, was auf Grünhafen gelandet ist oder steht: die Mannschaft kehrt in die Basis zurück, das Schiff ist weg.'),
      }),
    );
    if (busy) p.append(el('p', { className: 'err', textContent: busy }));

    // ---- a new ship ----
    const seg = <T extends string>(options: [T, string][], value: T, set: (v: T) => void) =>
      el('div', { className: 'seg' }, ...options.map(([v, text]) => btn(text, () => { set(v); this.render(); }, v === value ? 'on' : '')));
    const crewSeg = el('div', { className: 'crewPick' });
    for (const n of base) {
      const on = this.crew.includes(n);
      crewSeg.append(btn(n, () => {
        this.chosenOnce = true;
        if (on) this.crew = this.crew.filter((x) => x !== n);
        else if (this.crew.length < seats) this.crew.push(n);
        else this.crew = [...this.crew.slice(1), n];
        this.render();
      }, on ? 'on' : ''));
    }
    if (base.length < seats) {
      crewSeg.append(btn(tr('+ Anwerben'), () => {
        const n = api.hire();
        if (this.crew.length < seats) this.crew.push(n);
        this.chosenOnce = true;
        this.render();
      }, 'hire'));
    }
    const there = api.onSite(this.site);
    const ok = !busy && (!vehicle.needsPilot || this.crew.length > 0);
    const launch = btn(tr('Starten'), () => api.launch(this.kind, this.site, [...this.crew]), 'go');
    launch.disabled = !ok;
    p.append(
      el('h3', { textContent: tr('Neues Schiff') }),
      el('div', { className: 'row' }, el('span', { textContent: 'Fahrzeug' }),
        seg(api.vehicles.map((v) => [v.kind, `${v.name} · ${v.seats} ${v.seats === 1 ? 'Sitz' : 'Sitze'}`] as [VehicleKind, string]), this.kind, (v) => (this.kind = v))),
      el('div', { className: 'row' }, el('span', { textContent: 'Start' }),
        seg(vehicle.sites.map((x) => [x, tr(SITE_NAME[x])] as [Site, string]), this.site, (v) => (this.site = v))),
      el('div', { className: 'row' }, el('span', { textContent: tf('Mannschaft ({n}/{seats})', { n: this.crew.length, seats }) }), crewSeg),
    );
    if (!base.length) p.append(el('p', { className: 'note', textContent: tr('In der Basis ist gerade niemand. Wirb jemanden an, oder birg ein Schiff mit Mannschaft.') }));
    if (!isFalkeClass(vehicle.kind)) p.append(el('p', { className: 'note', textContent: tr('Erste Testversion aus der langsamen Zeit: zum Ausprobieren, noch ohne Feinschliff.') }));
    if (vehicle.needsPilot && !this.crew.length) p.append(el('p', { className: 'note', textContent: tf('{name} braucht jemanden am Steuer: wähle mindestens eine Person.', { name: vehicle.name }) }));
    if (there.length) p.append(el('p', { className: 'note', textContent: `${tr(SITE_AT[this.site])[0].toUpperCase()}${tr(SITE_AT[this.site]).slice(1)}: ${there.join(', ')} · wird beim Start geborgen` }));
    p.append(launch);

    // ---- out there ----
    const list = el('div', { className: 'saves center' });
    for (const c of api.crafts()) {
      const go = btn(c.controlled ? 'Weiterfliegen' : 'Hinwechseln', () => api.go(c.id), 'load');
      const rec = btn('Bergen', () => { api.recover(c.id); this.render(); });
      go.disabled = !!busy;
      rec.disabled = !!busy || c.recover !== null;
      if (c.recover) rec.title = c.recover;
      const what = c.ship ? `${c.where} · ${c.crew.length ? c.crew.join(', ') : tr('leer')}` : tf('{where} · Astronaut zu Fuß', { where: c.where });
      list.append(
        el('div', { className: 'info' }, el('b', { textContent: c.name + (c.controlled ? ' · gesteuert' : '') }),
          el('span', { textContent: what })),
        el('div', { className: 'acts' }, go, rec),
      );
    }
    p.append(el('h3', { textContent: 'Unterwegs' }), list.childElementCount ? list : el('p', { className: 'note', textContent: tr('Nichts unterwegs.') }));

    // ---- the crew ----
    const missing = api.missing();
    p.append(
      el('h3', { textContent: tr('Basis') }),
      el('p', { className: 'note', textContent: base.length ? base.join(', ') : 'niemand' }),
    );
    if (missing.length) {
      p.append(
        el('h3', { textContent: 'Vermisst' }),
        el('p', {
          className: 'note',
          textContent: missing.map((m) => `${m.name} (${m.hours === null ? tr('kehrt nicht zurück') : m.hours > 0 ? `zurück in ${fmtHours(m.hours)}` : tr('gleich zurück')})`).join(', '),
        }),
      );
    }
    p.append(btn(tr('Zurück'), this.back, 'go'));
  }
}
