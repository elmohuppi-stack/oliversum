// Start and pause menu with the settings: input, key bindings, sound and music.
import { DEFAULT_BINDINGS, GROUPS, keyName, type Action } from '../input/bindings';
import type { Input } from '../input/input';
import { saveSettings, type Settings } from '../settings';
import { SIZE_NAME, type PlanetSize } from '../systems/standard';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const e = Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];
  e.append(...kids);
  return e;
};

export class Menu {
  private root = document.getElementById('overlay')!;
  private title = document.getElementById('menuTitle')!;
  private intro = document.getElementById('menuIntro')!;
  private go = document.getElementById('menuGo') as HTMLButtonElement;
  private settingsBtn = document.getElementById('menuSettings') as HTMLButtonElement;
  private panel = document.getElementById('settingsPanel')!;
  private main = document.getElementById('menuMain')!;
  open = false;

  constructor(private settings: Settings, private input: Input, private onChange: () => void, onGo: () => void) {
    this.go.addEventListener('click', onGo);
    this.settingsBtn.addEventListener('click', () => this.showSettings(true));
  }

  show(kind: 'start' | 'pause') {
    this.open = true;
    this.root.classList.remove('hidden');
    this.title.textContent = kind === 'start' ? 'Oliversum' : 'Pause';
    this.intro.classList.toggle('hidden', kind !== 'start');
    this.go.textContent = kind === 'start' ? 'Starten' : 'Weiter';
    this.showSettings(false);
  }

  hide() {
    this.open = false;
    this.root.classList.add('hidden');
    this.input.grab = null;
  }

  get settingsOpen() {
    return !this.panel.classList.contains('hidden');
  }

  showSettings(on: boolean) {
    this.panel.classList.toggle('hidden', !on);
    this.main.classList.toggle('hidden', on);
    this.input.grab = null;
    if (on) this.render();
  }

  private changed() {
    saveSettings(this.settings);
    this.onChange();
  }

  private render() {
    const s = this.settings;
    this.panel.replaceChildren();
    const choice = <T extends string>(label: string, value: T, options: [T, string][], set: (v: T) => void) => {
      const seg = el('div', { className: 'seg' });
      for (const [v, text] of options) {
        const b = el('button', { className: v === value ? 'on' : '', textContent: text });
        b.addEventListener('click', () => { set(v); this.changed(); this.render(); });
        seg.append(b);
      }
      return el('div', { className: 'row' }, el('span', { textContent: label }), seg);
    };
    const slider = (label: string, value: number, min: number, max: number, stepV: number, set: (v: number) => void) => {
      const inp = el('input', { type: 'range', min: String(min), max: String(max), step: String(stepV), value: String(value) });
      inp.addEventListener('input', () => { set(Number(inp.value)); this.changed(); });
      return el('div', { className: 'row' }, el('span', { textContent: label }), inp);
    };
    const check = (label: string, value: boolean, set: (v: boolean) => void) => {
      const inp = el('input', { type: 'checkbox', checked: value });
      inp.addEventListener('change', () => { set(inp.checked); this.changed(); });
      return el('div', { className: 'row' }, el('span', { textContent: label }), inp);
    };

    this.panel.append(
      el('h2', { textContent: 'Welt' }),
      choice('Planetengröße', s.planetSize, (Object.keys(SIZE_NAME) as PlanetSize[]).map((v) => [v, SIZE_NAME[v]]), (v) => (s.planetSize = v)),
      el('p', {
        className: 'note',
        textContent: 'Ein kleines bisschen kleiner: Grünhafen hat 65 m Radius, man fliegt mit Schweben fast schon davon. Klein: Grünhafen hat 260 m Radius, die Nachbarplaneten sind 2,4 bis 4,3 km entfernt, alles ist schnell erreicht. '
          + 'Mittel: 910 m Radius, 8 bis 15 km. Groß: 2,6 km Radius, die Nachbarplaneten sind 24 bis 43 km entfernt. Ein kleines bisschen größer: 26 km Radius, 240 bis 430 km. '
          + 'Schwerkraft und Schiff bleiben gleich. Ein Wechsel baut die Welt neu auf, du startest wieder am Landeplatz.',
      }),
      el('h2', { textContent: 'Steuerung' }),
      choice('Eingabe', s.inputMode, [['keyboard', 'Nur Tastatur'], ['mouse', 'Maus und Tastatur']], (v) => (s.inputMode = v)),
      el('p', {
        className: 'note',
        textContent: s.inputMode === 'mouse'
          ? 'Die Maus ist ein Steuerknüppel wie im Cockpit: Maus nach vorne drückt die Nase runter, zurückziehen hebt sie, seitlich rollt. Beim Schweben dreht die Maus das Schiff und fährt vor und zurück. Rechte Maustaste halten: umsehen.'
          : 'Mit gedrückter Maustaste ziehen dreht die Kamera, das Mausrad zoomt.',
      }),
    );
    if (s.inputMode === 'mouse') {
      this.panel.append(
        slider('Knüppel-Weg (weniger = empfindlicher)', s.stickRange, 80, 600, 10, (v) => (s.stickRange = v)),
        check('Knüppel umkehren (Maus vor = Nase hoch)', s.invertStick, (v) => (s.invertStick = v)),
      );
    }

    this.panel.append(el('h2', { textContent: 'Tasten' }), el('p', { className: 'note', textContent: 'Auf eine Taste klicken, dann die neue Taste drücken. Esc bricht ab.' }));
    for (const group of GROUPS) {
      const table = el('div', { className: 'keys' });
      const used = new Map<string, number>();
      for (const [a] of group.actions) used.set(s.bindings[a], (used.get(s.bindings[a]) ?? 0) + 1);
      for (const [action, label] of group.actions) {
        const code = s.bindings[action];
        const btn = el('button', { className: 'key' + ((used.get(code) ?? 0) > 1 ? ' clash' : ''), textContent: keyName(code) });
        btn.title = (used.get(code) ?? 0) > 1 ? 'Diese Taste ist in der Gruppe doppelt belegt' : '';
        btn.addEventListener('click', () => this.rebind(action, btn));
        table.append(el('span', { textContent: label }), btn);
      }
      this.panel.append(el('h3', { textContent: group.title }), table);
    }
    const reset = el('button', { className: 'small', textContent: 'Standardtasten wiederherstellen' });
    reset.addEventListener('click', () => { s.bindings = { ...DEFAULT_BINDINGS }; this.changed(); this.render(); });
    this.panel.append(reset);

    this.panel.append(
      el('h2', { textContent: 'Ton' }),
      choice('Geräusche', s.sound, [['off', 'Aus'], ['fun', 'Spaßhaft'], ['realistic', 'Ein bissel realistischer']], (v) => (s.sound = v)),
      el('p', {
        className: 'note',
        textContent: s.sound === 'realistic'
          ? 'Ohne Luft kein Schall: Außerhalb der Atmosphäre hörst du nur noch Zusammenstöße, sie kommen über den Rumpf. Und die Cockpit-Töne.'
          : s.sound === 'fun' ? 'Triebwerke und Düsen hört man immer, auch im All.' : 'Keine Geräusche.',
      }),
      slider('Lautstärke Geräusche', s.sfxVolume, 0, 1, 0.05, (v) => (s.sfxVolume = v)),
      check('Hintergrundmusik', s.music, (v) => (s.music = v)),
      slider('Lautstärke Musik', s.musicVolume, 0, 1, 0.05, (v) => (s.musicVolume = v)),
    );
    const back = el('button', { className: 'go', textContent: 'Zurück' });
    back.addEventListener('click', () => this.showSettings(false));
    this.panel.append(back);
  }

  private rebind(action: Action, btn: HTMLButtonElement) {
    btn.textContent = 'Taste drücken …';
    btn.classList.add('wait');
    this.input.grab = (code) => {
      this.input.grab = null;
      if (code !== 'Escape') {
        this.settings.bindings[action] = code;
        this.changed();
      }
      this.render();
    };
  }
}
