// The flight school on screen: the card with the exercise during a lesson, and the list of lessons in the menu.
// What is done and what comes next is decided in systems/school.ts.
import { tf, tr } from '../i18n';
import { keyName, type Action, type Bindings } from '../input/bindings';
import { LESSONS, type Lesson, type Part, type Run, type View } from '../systems/school';
import { fmtDist } from './hud';
import { fmtTime } from './map';

const PARTS: Part[] = ['alt', 'speed', 'ship', 'navball', 'orbit', 'att', 'target'];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
}

export interface SchoolApi {
  /** on to the next exercise */
  next(): void;
  /** the card is read: the time runs again */
  begin(): void;
  start(id: string): void;
  leave(): void;
}

export class SchoolCard {
  private root = document.getElementById('school')!;
  private keys: [Action, HTMLElement][] = [];
  private bar: HTMLElement | null = null;
  private guide: HTMLElement | null = null;
  /** what the enter key does now, as the button in front does */
  private go: (() => void) | null = null;
  private drawn = '';

  constructor(private api: SchoolApi) {}

  /** the enter key: like a click on the button in front */
  enter() { this.go?.(); }
  /** does the enter key go on now? */
  get canEnter() { return this.go !== null; }

  hide() {
    this.go = null;
    this.root.classList.add('hidden');
    this.drawn = '';
    document.body.classList.remove('school', ...PARTS.flatMap((p) => [`s-${p}`, `glow-${p}`]));
  }

  update(run: Run, v: View, b: Bindings, isDown: (code: string) => boolean) {
    // drawn anew only when something in it changed
    const state = [run.lesson.id, run.at, run.ok, run.paused, run.goal, run.left().join(), run.since !== null, tr('Schub aus'), JSON.stringify(b)].join('|');
    if (state !== this.drawn) {
      this.drawn = state;
      this.draw(run, b);
    }
    for (const [a, k] of this.keys) k.classList.toggle('down', isDown(b[a]));
    const soll = run.exercise?.guide === 'soll';
    document.body.classList.toggle('s-soll', soll);
    if (soll) {
      const m = document.querySelector<HTMLElement>('#navball .soll');
      if (m) {
        m.style.setProperty('--dy', `${(v.pitch - v.soll) * 3}px`);
        m.classList.toggle('ok', Math.abs(v.pitch - v.soll) < 4);
      }
    }
    if (this.guide && run.exercise?.guide === 'pad') {
      const side = Math.round(Math.abs(v.padSide));
      const where = side < 4 ? tr('geradeaus') : side > 176 ? tr('hinter dir') : tf(v.padSide > 0 ? '{a}° rechts' : '{a}° links', { a: side });
      this.guide.textContent = v.padDist < v.padRadius ? tf('Du bist über dem Platz · Mitte {d}', { d: fmtDist(v.padDist) }) : tf('Zum Platz: {d} · {where}', { d: fmtDist(v.padDist), where });
    } else if (this.guide && run.exercise?.guide === 'apo') {
      this.guide.textContent = !Number.isFinite(v.toApo) ? '' : tf('Höchster Punkt in {t}', { t: fmtTime(v.toApo) });
    } else if (this.guide && run.exercise?.guide === 'soll') {
      this.guide.textContent = tf('Marke {soll}° · deine Nase {nose}°', { soll: Math.round(v.soll), nose: Math.round(v.pitch) });
    } else if (this.guide) {
      const n = v.node;
      this.guide.textContent = !n ? tr('Noch kein Manöver')
        : n.start <= 0 ? tf('Jetzt Schub! Noch {dv} m/s', { dv: n.left.toFixed(0) })
          : n.left < 0.5 ? tf('Manöver in {t} · noch kein Schub geplant', { t: fmtTime(n.start) }) : tf('Zündung in {t} · {dv} m/s', { t: fmtTime(n.start), dv: n.left.toFixed(0) });
    }
    const hold = run.exercise?.hold;
    if (this.bar) this.bar.style.width = `${hold ? Math.min(100, (run.held / hold) * 100) : 0}%`;
  }

  private draw(run: Run, b: Bindings) {
    const parts = run.finished ? new Set(PARTS) : run.parts(), glow = run.exercise?.show?.[0];
    document.body.classList.add('school');
    for (const p of PARTS) {
      document.body.classList.toggle(`s-${p}`, parts.has(p));
      document.body.classList.toggle(`glow-${p}`, p === glow);
    }
    this.root.classList.remove('hidden');
    this.root.classList.toggle('ok', run.ok || run.finished);
    this.keys = [];
    this.go = null;
    this.bar = this.guide = null;
    const n = run.lesson.exercises.length;
    const head = el('div', 'sHead');
    head.append(el('span', '', `${tr('Flugschule')} · ${tr(run.lesson.title)}`));
    const dots = el('span', 'sDots');
    for (let i = 0; i < n; i++) dots.append(el('i', i < run.at || (i === run.at && run.ok) ? 'on' : i === run.at ? 'now' : ''));
    head.append(dots);
    this.root.replaceChildren(head);
    const e = run.exercise;
    if (!e) return this.drawEnd(run);
    const vars = {
      apo: fmtDist((run.since?.view.apo ?? 0) + run.world.raise),
      air: fmtDist(run.world.airTop),
      orbit: fmtDist(run.world.orbit),
      thick: fmtDist(run.world.airTop * 0.6),
      dv: run.world.dv,
    };
    this.root.append(el('p', 'sText', `${run.ok ? '✓ ' : ''}${tf(e.text, vars)}`), el('p', 'sWhy', tr(e.why)));
    if (e.guide) this.root.append(this.guide = el('p', 'sGuide'));
    if (e.tries && !run.ok) this.root.append(el('p', `sTry${run.goal ? ' now' : ''}`, tr(run.goal ? 'Ziel erreicht! Probier noch die übrigen Tasten aus.' : 'Probier jede markierte Taste aus.')));
    const row = el('div', 'sKeys');
    for (const [a, what] of e.keys) {
      const k = el('kbd', '', keyName(b[a]));
      const s = el('span', !e.tries?.includes(a) ? '' : run.tried(a) ? 'tried' : 'try');
      s.append(k, tr(what));
      row.append(s);
      this.keys.push([a, k]);
    }
    if (e.keys.length) this.root.append(row);
    if (run.paused) {
      this.root.append(el('p', 'sTry now', tr('Die Zeit steht still. Lies in Ruhe.')));
      const go = el('div', 'sKeys');
      this.button(go, `${tr('Los!')} (${keyName('Enter')})`, () => this.api.begin(), true);
      this.root.append(go);
    } else if (run.ok) {
      const go = el('div', 'sKeys');
      this.button(go, `${tr('Weiter →')} (${keyName('Enter')})`, () => this.api.next(), true);
      this.root.append(go);
    } else if (e.hold) {
      const bar = el('div', 'sBar');
      this.bar = bar.appendChild(el('i', ''));
      this.root.append(bar);
    }
  }

  private drawEnd(run: Run) {
    const next = LESSONS[LESSONS.indexOf(run.lesson) + 1];
    this.root.append(el('p', 'sText', `✓ ${tf('Lektion „{name}“ geschafft!', { name: tr(run.lesson.title) })}`),
      el('p', 'sWhy', tr('Flieg ruhig noch ein bisschen herum. Alle Anzeigen sind jetzt da.')));
    const row = el('div', 'sKeys');
    if (next) this.button(row, `${tf('Weiter: {name}', { name: tr(next.title) })} (${keyName('Enter')})`, () => this.api.start(next.id), true);
    this.button(row, tr('Flugschule verlassen'), () => this.api.leave());
    this.root.append(row);
  }

  private button(row: HTMLElement, text: string, f: () => void, enter = false) {
    const x = el('button', '', text);
    // a focused button would take the space bar from the ship
    x.addEventListener('click', () => { x.blur(); f(); });
    if (enter) this.go = f;
    row.append(x);
  }
}

/** the list of lessons in the menu */
export function lessonList(done: Set<string>, start: (id: string) => void, back: () => void): HTMLElement[] {
  const h = el('h1', '', tr('Flugschule'));
  const p = el('p', '', tr('Kurze Übungen für alle, die noch nie geflogen sind. Du kannst nichts kaputt machen: Nach einem Absturz geht es von vorn los, und deine Spielstände bleiben unberührt.'));
  const next = LESSONS.find((l) => !done.has(l.id));
  const row = (l: Lesson, i: number) => {
    const b = el('button', `sLesson${l === next ? ' next' : ''}`);
    const t = el('b', '', `${done.has(l.id) ? '✓' : i + 1}  ${tr(l.title)}`);
    b.append(t, el('span', '', tr(l.about)));
    b.addEventListener('click', () => start(l.id));
    return b;
  };
  const back_ = el('button', 'small', tr('← Zurück'));
  back_.addEventListener('click', back);
  return [h, p, ...LESSONS.map(row), back_];
}
