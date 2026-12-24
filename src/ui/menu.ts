// Start and pause menu with the settings (input, key bindings, sound and music) and the saved games.
import { hasWorld1Saves } from '../world/epoch';
import { applyPage, getLang, onLangChange, setLang, tr, tf, type Lang } from '../i18n';
import { DEFAULT_BINDINGS, GROUPS, clashes, keyName, labelOf, type Action } from '../input/bindings';
import type { Input } from '../input/input';
import { fileName, parseSave, type SaveGame, type SaveStore } from '../save';
import { saveSettings, type Settings } from '../settings';
import { Center, type CenterApi } from './center';
import { menuSizes, SIZE_NAME } from '../systems/standard';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const e = Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];
  e.append(...kids);
  return e;
};

/** what the menu needs from the game for the saved games */
export interface SavesApi {
  store(): SaveStore;
  /** a game is running that can be saved */
  canSave(): boolean;
  /** suggested name for a new save */
  suggestName(): string;
  /** saves the running game in a new slot */
  save(name: string): void;
  /** loads a save and goes on playing */
  load(g: SaveGame): void;
  /** removes a named slot */
  remove(i: number): void;
  /** adds a save read from a file as a slot */
  add(g: SaveGame): void;
  /** the star system being played: the standard one, or one's own from the developer panel */
  system(): { own: boolean; name: string; missing?: string[] };
  /** leaves one's own system for the standard system (reloads) */
  /** the flight school: a lesson is being flown; nobody has played here yet */
  school(): { active: boolean; isNew: boolean };
  leaveSchool(): void;
  /** the list of lessons, with a way back */
  lessons(back: () => void): HTMLElement[];
  backToStandard(): void;
}

/** what the menu after a loss shows and does */
export interface LostInfo {
  title: string;
  text: string;
  /** the nearest craft one can control, or null */
  nearest: string | null;
  /** the label of the new round */
  retry: string;
  onNearest(): void;
  onCenter(): void;
  onRetry(): void;
}

const fmtDate = (ms: number) =>
  ms ? new Date(ms).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';

export class Menu {
  private root = document.getElementById('overlay')!;
  private title = document.getElementById('menuTitle')!;
  private intro = document.getElementById('menuIntro')!;
  private go = document.getElementById('menuGo') as HTMLButtonElement;
  private settingsBtn = document.getElementById('menuSettings') as HTMLButtonElement;
  private panel = document.getElementById('settingsPanel')!;
  private main = document.getElementById('menuMain')!;
  private savesPanel = document.getElementById('savesPanel')!;
  private continueBtn = document.getElementById('menuContinue') as HTMLButtonElement;
  private systemLine = document.getElementById('menuSystem')!;
  private centerPanel = document.getElementById('centerPanel')!;
  private schoolPanel = document.getElementById('schoolPanel')!;
  private schoolBtn = document.getElementById('menuSchool') as HTMLButtonElement;
  private lostPanel = document.getElementById('lostPanel')!;
  private center: Center;
  private error = '';
  open = false;
  private kind: 'start' | 'pause' = 'start';

  constructor(private settings: Settings, private input: Input, private onChange: () => void, onGo: () => void, private saves: SavesApi, center: () => CenterApi) {
    this.center = new Center(this.centerPanel, center, () => this.showCenter(false));
    // the language switch on top of the start menu: the page and, if it is open, the menu are drawn again
    const langBtns = document.querySelectorAll<HTMLButtonElement>('[data-lang]');
    const markLang = () => { for (const b of langBtns) b.classList.toggle('on', b.dataset.lang === getLang()); };
    for (const b of langBtns) b.addEventListener('click', () => setLang(b.dataset.lang as Lang));
    onLangChange(() => {
      applyPage();
      markLang();
      if (this.open) this.show(this.kind);
    });
    markLang();
    (document.getElementById('menuCenter') as HTMLButtonElement).addEventListener('click', () => this.showCenter(true));
    this.go.addEventListener('click', onGo);
    this.settingsBtn.addEventListener('click', () => this.showSettings(true));
    this.schoolBtn.addEventListener('click', () => this.showSchool(true));
    document.getElementById('menuSchoolLeave')!.addEventListener('click', () => this.saves.leaveSchool());
    (document.getElementById('menuSaves') as HTMLButtonElement).addEventListener('click', () => this.showSaves(true));
    this.continueBtn.addEventListener('click', () => {
      const g = this.saves.store().auto;
      if (g) this.saves.load(g);
    });
  }

  show(kind: 'start' | 'pause') {
    this.open = true;
    this.root.classList.remove('hidden');
    this.kind = kind;
    this.title.textContent = tr(kind === 'start' ? tr('Sternentdeckung') : tr('Pause'));
    this.intro.classList.toggle('hidden', kind !== 'start');
    this.go.textContent = tr(kind === 'start' ? tr('Neues Spiel') : tr('Weiter'));
    const auto = kind === 'start' ? this.saves.store().auto : null;
    this.continueBtn.classList.toggle('hidden', !auto);
    // saves of world 1 stay where they were made: point to the frozen build instead of loading them here
    document.getElementById('menuWorld1')?.classList.toggle('hidden', kind !== 'start' || !hasWorld1Saves());
    if (auto) this.continueBtn.textContent = `${tr('Fortsetzen')} · ${auto.system ? `eigenes System „${auto.system.name}“ · ` : ''}${auto.where} · ${fmtDate(auto.savedAt)}`;
    // in the school only the lesson counts: what starts or loads another game waits until one has left it
    const school = this.saves.school();
    for (const id of ['menuCenter', 'menuSaves']) document.getElementById(id)!.classList.toggle('hidden', school.active);
    document.getElementById('menuSchoolLeave')!.classList.toggle('hidden', !school.active);
    this.schoolBtn.classList.toggle('new', kind === 'start' && school.isNew);
    const sys = this.saves.system();
    if (sys.own && sys.missing) {
      // a copy of the standard system from before it grew
      this.systemLine.replaceChildren(tf('Sternsystem: eine ältere Kopie des Standard-Systems, ohne {missing}', { missing: sys.missing.join(', ') }));
      this.systemLine.append(el('button', { textContent: tr('Auf den neuen Stand wechseln'), onclick: () => this.saves.backToStandard() }));
    } else {
      this.systemLine.replaceChildren(sys.own ? tf('Sternsystem: eigenes System „{name}“', { name: sys.name }) : tr('Sternsystem: Standard-System'));
      if (sys.own) this.systemLine.append(el('button', { textContent: tr('Zum Standard-System wechseln'), onclick: () => this.saves.backToStandard() }));
    }
    this.showSettings(false);
  }

  hide() {
    this.open = false;
    this.root.classList.add('hidden');
    this.input.grab = null;
  }

  /** the settings, the saves or the space center are open (Esc goes back from them) */
  get settingsOpen() {
    return [this.panel, this.savesPanel, this.centerPanel, this.schoolPanel].some((x) => !x.classList.contains('hidden'));
  }

  /** the flight school: its lessons */
  showSchool(on: boolean) {
    this.showSettings(false);
    this.main.classList.toggle('hidden', on);
    this.schoolPanel.classList.toggle('hidden', !on);
    if (on) this.schoolPanel.replaceChildren(...this.saves.lessons(() => this.showSchool(false)));
  }

  showSettings(on: boolean) {
    this.schoolPanel.classList.add('hidden');
    this.panel.classList.toggle('hidden', !on);
    this.savesPanel.classList.add('hidden');
    this.centerPanel.classList.add('hidden');
    this.lostPanel.classList.add('hidden');
    this.main.classList.toggle('hidden', on);
    this.input.grab = null;
    if (on) this.render();
  }

  showSaves(on: boolean) {
    this.savesPanel.classList.toggle('hidden', !on);
    this.panel.classList.add('hidden');
    this.centerPanel.classList.add('hidden');
    this.lostPanel.classList.add('hidden');
    this.main.classList.toggle('hidden', on);
    this.error = '';
    if (on) this.renderSaves();
  }

  /** the space center: new ships, the crafts out there, the crew */
  showCenter(on: boolean) {
    this.centerPanel.classList.toggle('hidden', !on);
    this.panel.classList.add('hidden');
    this.savesPanel.classList.add('hidden');
    this.lostPanel.classList.add('hidden');
    this.main.classList.toggle('hidden', on);
    if (on) this.center.open();
  }

  /** the space center is shown (the time goes on there) */
  get centerOpen() {
    return this.open && !this.centerPanel.classList.contains('hidden');
  }

  /** every frame while the space center is open: shown anew when something in it changed */
  centerTick() {
    this.center.refresh();
  }

  /** after an emergency call or a loss: three ways on */
  showLost(o: LostInfo) {
    this.open = true;
    this.root.classList.remove('hidden');
    for (const x of [this.panel, this.savesPanel, this.centerPanel, this.schoolPanel, this.main]) x.classList.add('hidden');
    this.lostPanel.classList.remove('hidden');
    const near = el('button', { className: 'go', textContent: o.nearest ? tf('Zu {name}', { name: o.nearest }) : tr('Niemand sonst unterwegs'), onclick: o.onNearest });
    near.disabled = !o.nearest;
    this.lostPanel.replaceChildren(
      el('h2', { textContent: o.title }),
      el('p', { textContent: o.text }),
      el('button', { className: 'go', textContent: o.retry, onclick: o.onRetry }),
      near,
      el('button', { className: 'go', textContent: tr('Zum Weltraumcenter'), onclick: o.onCenter }),
      el('p', { className: 'note', textContent: tr('In den Einstellungen lässt sich einstellen, dass gleich eine neue Runde beginnt, ohne diese Frage.') }),
    );
  }

  private renderSaves() {
    const api = this.saves, st = api.store();
    const p = this.savesPanel;
    p.replaceChildren(el('h2', { textContent: tr('Spielstände') }));
    if (api.canSave()) {
      const name = el('input', { type: 'text', value: api.suggestName(), maxLength: 60 });
      const save = el('button', { textContent: tr('Speichern') });
      const doSave = () => {
        api.save(name.value.trim() || api.suggestName());
        this.renderSaves();
      };
      save.addEventListener('click', doSave);
      name.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') doSave();
      });
      p.append(el('div', { className: 'saveNew' }, name, save));
    } else p.append(el('p', { className: 'note', textContent: tr('Speichern kannst du, sobald ein Spiel läuft.') }));
    p.append(el('p', {
      className: 'note',
      textContent: tf('Gespeichert wird überall, auch im Flug: Ort, Tempo, Lage und die Stellung der Planeten. Automatisch alle 30 Sekunden und beim Pausieren. {save} speichert schnell, {load} lädt den Schnellspeicher. Die Spielstände liegen nur in diesem Browser; als Datei kannst du sie sichern oder auf einen anderen Rechner mitnehmen.', { save: keyName(this.settings.bindings.quickSave), load: keyName(this.settings.bindings.quickLoad) }),
    }));

    const list = el('div', { className: 'saves' });
    const row = (g: SaveGame, label: string, remove: (() => void) | null) => {
      const info = el('div', { className: 'info' }, el('b', { textContent: label }),
        el('span', { textContent: [g.where, tr(SIZE_NAME[g.size]), fmtDate(g.savedAt)].filter(Boolean).join(' · ') }));
      const load = el('button', { className: 'load', textContent: tr('Laden') });
      load.addEventListener('click', () => api.load(g));
      const file = el('button', { textContent: tr('Datei'), title: tr('Als .json-Datei herunterladen') });
      file.addEventListener('click', () => this.download(g));
      const acts = el('div', { className: 'acts' }, load, file);
      if (remove) {
        const del = el('button', { textContent: tr('Löschen') });
        del.addEventListener('click', () => {
          if (del.textContent === tr('Sicher?')) {
            remove();
            this.renderSaves();
          } else del.textContent = tr('Sicher?');
        });
        acts.append(del);
      }
      list.append(info, acts);
    };
    if (st.auto) row(st.auto, tr('Automatisch'), null);
    if (st.quick) row(st.quick, tr('Schnellspeicher'), null);
    st.slots.forEach((g, i) => row(g, g.name, () => api.remove(i)));
    if (!st.auto && !st.quick && !st.slots.length) list.append(el('span', { className: 'note', textContent: tr('Noch keine Spielstände.') }));
    p.append(list);

    const pick = el('input', { type: 'file', accept: '.json,application/json', className: 'hidden' });
    pick.addEventListener('change', async () => {
      const f = pick.files?.[0];
      if (!f) return;
      try {
        api.add(parseSave(await f.text()));
        this.error = '';
      } catch (e) {
        this.error = (e as Error).message;
      }
      this.renderSaves();
    });
    const imp = el('button', { className: 'small', textContent: tr('Spielstand aus Datei laden …') });
    imp.addEventListener('click', () => pick.click());
    p.append(pick, imp);
    if (this.error) p.append(el('p', { className: 'note err', textContent: this.error }));
    const back = el('button', { className: 'go', textContent: tr('Zurück') });
    back.addEventListener('click', () => this.showSaves(false));
    p.append(back);
  }

  private download(g: SaveGame) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(g, null, 1)], { type: 'application/json' }));
    const a = el('a', { href: url, download: fileName(g) });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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
      el('h2', { textContent: tr('Welt') }),
      choice(tr('Planetengröße'), s.planetSize, menuSizes(s.planetSize).map((v) => [v, tr(SIZE_NAME[v])]), (v) => (s.planetSize = v)),
      el('p', {
        className: 'note',
        textContent: tr('Newton ist der Standard: Grünhafen hat 63,7 km Radius und dichte Luft aus Xenon. Kopernikus ist die alte Welt: Grünhafen hat 6,35 km Radius, die Nachbarplaneten sind 59 bis 259 km entfernt. Das Schiff bleibt gleich. Ein Wechsel baut die Welt neu auf, du startest wieder am Landeplatz.'),
      }),
      choice(tr('Grafik'), s.graphics, [['high', tr('Hoch')], ['medium', tr('Mittel')], ['low', tr('Niedrig')]], (v) => (s.graphics = v)),
      el('p', {
        className: 'note',
        textContent: tr('Hoch: scharf (bis zur doppelten Pixeldichte), mit Glühen, feinen Schatten und dem feinen Korn im Boden; vier Helfer bauen den Boden. Mittel: etwas weniger scharf, gröbere Schatten, zwei Helfer: Im schnellen Tiefflug wird der Boden etwas später scharf, dafür knackt auf dem Telefon der Ton nicht. So beginnen Telefon und Tablet. Niedrig: einfache Pixeldichte, ohne Glühen, Schatten und Korn, für schwächere Geräte. Ruckelt es, eine Stufe niedriger.'),
      }),
      check('Glanz', s.gloss, (v) => (s.gloss = v)),
      check('Wolken', s.clouds, (v) => (s.clouds = v)),
      el('p', {
        className: 'note',
        textContent: tr('Die Wolkendecke über den Planeten. Seit 0.6.60 standardmäßig aus: sie sind hübsch, aber noch ein wenig fehlerhaft, und ohne sie ist der Himmel ruhiger und die Sicht klarer. Einschalten lohnt für einen Blick von oben.'),
      }),
      el('p', {
        className: 'note',
        textContent: tr('Glanzlichter auf Metall und Wasser, das Strahlen der Sonne und das Leuchten des Kometenschweifs. Aus: alles wirkt matt, und das Glühen am Bildschirm entfällt (spart Arbeit auf schwachen Geräten).'),
      }),
      check(tr('Begrenzter Treibstoff'), s.limitedFuel, (v) => (s.limitedFuel = v)),
      el('p', {
        className: 'note',
        textContent: tr('Der Tank des Falken reicht für etwa 1 900 m/s mit der Rakete. In der Luft atmen die Triebwerke und sind etwa zehnmal sparsamer, aber nur so stark, wie die Luft trägt. Aufgetankt wird gelandet auf einer Landestation mit Tank: daheim und auf einigen anderen Planeten. Leer: Notruf.'),
      }),
      check(tr('Vermisste kehren zurück'), s.missingReturn, (v) => (s.missingReturn = v)),
      el('p', {
        className: 'note',
        textContent: tr('Wird ein Schiff zerstört, ist seine Mannschaft vermisst, ob du es gerade steuerst oder nicht. Eingeschaltet kehren Vermisste nach 6 Stunden Spielzeit in die Basis zurück, ausgeschaltet nie. Aus der Basis kommen die Piloten neuer Schiffe; ist dort niemand mehr, wird jemand Neues angeworben.'),
      }),
      check(tr('Nach Notruf oder Absturz gleich neu starten'), s.autoRetry, (v) => (s.autoRetry = v)),
      el('p', {
        className: 'note',
        textContent: tr('Aus (Standard): Nach einem Notruf oder wenn das Schiff zerstört ist, fragt ein Menü, wie es weitergeht: neue Runde mit demselben Schiff, zum nächsten Flugkörper oder ins Weltraumcenter. An: gleich eine neue Runde, das spart Zeit.'),
      }),
      check(tr('Namensgeber-Modus'), s.naming, (v) => (s.naming = v)),
      el('p', {
        className: 'note',
        textContent: tr('Nur was du kennst, hat einen Namen: die Sonne, der Heimatplanet, seine Monde und alles, was von daheim als Scheibe zu sehen ist. Alle anderen Körper zeigen ein graues Fragezeichen. Kommst du in ihren Einflussbereich, wird der Name vergebbar (in der Karte, Knopf „Name“), und er bleibt.'),
      }),
      ...(s.inputMode === 'touch' ? [] : [
        check(tr('Entwickler-Panel'), s.devPanel, (v) => (s.devPanel = v)),
        el('p', {
          className: 'note',
          textContent: tr('Mit F2 (änderbar): das Sternsystem als Daten, mit Reglern, Schlössern und Würfeln für jeden Wert. Ein eigenes System ersetzt das Standard-System, bis du im Panel zurückschaltest. Die Planetengröße gilt dann für das eigene System.'),
        }),
      ]),
      el('h2', { textContent: tr('Steuerung') }),
      choice(tr('Eingabe'), s.inputMode, [['keyboard', tr('Nur Tastatur')], ['mouse', tr('Maus und Tastatur')], ['touch', tr('Touch')]], (v) => (s.inputMode = v)),
      el('p', {
        className: 'note',
        textContent: s.inputMode === 'mouse'
          ? tr('Die Maus ist ein Steuerknüppel wie im Cockpit: Maus nach vorne drückt die Nase runter, zurückziehen hebt sie, seitlich rollt. Beim Schweben dreht die Maus das Schiff und fährt vor und zurück. Rechte Maustaste halten: umsehen.')
          : s.inputMode === 'touch'
          ? tr('Für Telefon und Tablet, quer gehalten. Zwei Sticks: Beim Schweben wie bei einer Drohne, links drehen und steigen, rechts seitwärts und vorwärts. Im Flug ist rechts der Steuerknüppel (nicken, rollen), links gieren, nach oben und unten die Schubstufe. In der Ganzkontrolle rechts nicken und rollen, links gieren und vorwärts, hoch, runter und seitwärts mit Knöpfen. Zu Fuß links gehen, rechts umsehen. Die Knöpfe wechseln mit der Lage; gestrichelte hält man gedrückt. Auf dem freien Bildschirm ziehen: umsehen, mit zwei Fingern: zoomen. ☰ oben: Menü.')
          : tr('Mit gedrückter Maustaste ziehen dreht die Kamera, das Mausrad zoomt.'),
      }),
    );
    if (s.inputMode === 'mouse') {
      this.panel.append(
        slider(tr('Knüppel-Weg (weniger = empfindlicher)'), s.stickRange, 80, 600, 10, (v) => (s.stickRange = v)),
        check(tr('Knüppel senkrecht umkehren (Maus vor = Nase hoch)'), s.invertStick, (v) => (s.invertStick = v)),
        check(tr('Knüppel seitlich umkehren (Maus rechts = nach links rollen)'), s.invertStickX, (v) => (s.invertStickX = v)),
      );
    }
    this.panel.append(
      check(tr('Kamera waagerecht umkehren (Maus rechts = Kamera nach links)'), s.invertLookX, (v) => (s.invertLookX = v)),
      check(tr('Kamera senkrecht umkehren (Maus runter = Kamera nach oben)'), s.invertLookY, (v) => (s.invertLookY = v)),
    );

    if (s.inputMode === 'touch') this.panel.append(el('p', { className: 'note', textContent: tr('Die Tastenbelegung gibt es mit „Nur Tastatur“ oder „Maus und Tastatur“; mit Touch drücken die Knöpfe die belegten Tasten.') }));
    else this.panel.append(el('h2', { textContent: tr('Tasten') }), el('p', { className: 'note', textContent: tr('Auf eine Taste klicken, dann die neue Taste drücken. Esc bricht ab, Entf macht die Belegung frei. Rot: dieselbe Taste gilt zur selben Zeit für zwei Dinge. Auf verschiedene Lagen (Schweben, Flug, Ganzkontrolle, zu Fuß) darf eine Taste Verschiedenes tun.') }));
    const clash = clashes(s.bindings);
    for (const group of s.inputMode === 'touch' ? [] : GROUPS) {
      const table = el('div', { className: 'keys' });
      for (const [action, label] of group.actions) {
        const code = s.bindings[action];
        const other = clash.get(action);
        const btn = el('button', { className: 'key' + (other ? ' clash' : ''), textContent: keyName(code) });
        btn.title = other ? tf('Gleiche Taste, gilt zur selben Zeit: {list}', { list: other.map(labelOf).join(' · ') }) : '';
        btn.addEventListener('click', () => this.rebind(action, btn));
        table.append(el('span', { textContent: tr(label) }), btn);
      }
      this.panel.append(el('h3', { textContent: tr(group.title) }), table);
    }
    const reset = el('button', { className: 'small', textContent: tr('Standardtasten wiederherstellen') });
    reset.addEventListener('click', () => { s.bindings = { ...DEFAULT_BINDINGS }; this.changed(); this.render(); });
    if (s.inputMode !== 'touch') this.panel.append(reset);

    this.panel.append(
      el('h2', { textContent: tr('Ton') }),
      choice(tr('Geräusche'), s.sound, [['off', tr('Aus')], ['fun', tr('Spaßhaft')], ['realistic', tr('Ein bissel realistischer')]], (v) => (s.sound = v)),
      el('p', {
        className: 'note',
        textContent: s.sound === 'realistic'
          ? tr('Ohne Luft kein Schall: Außerhalb der Atmosphäre hörst du nur noch Zusammenstöße, sie kommen über den Rumpf. Und die Cockpit-Töne.')
          : s.sound === 'fun' ? tr('Triebwerke und Düsen hört man immer, auch im All.') : tr('Keine Geräusche.'),
      }),
      slider(tr('Lautstärke Geräusche'), s.sfxVolume, 0, 1, 0.05, (v) => (s.sfxVolume = v)),
      check('Hintergrundmusik', s.music, (v) => (s.music = v)),
      slider(tr('Lautstärke Musik'), s.musicVolume, 0, 1, 0.05, (v) => (s.musicVolume = v)),
    );
    const back = el('button', { className: 'go', textContent: tr('Zurück') });
    back.addEventListener('click', () => this.showSettings(false));
    this.panel.append(back);
  }

  private rebind(action: Action, btn: HTMLButtonElement) {
    btn.textContent = tr('Taste drücken …');
    btn.classList.add('wait');
    this.input.grab = (code) => {
      this.input.grab = null;
      if (code !== 'Escape') {
        this.settings.bindings[action] = code === 'Delete' ? '' : code;
        this.changed();
      }
      this.render();
    };
  }
}
