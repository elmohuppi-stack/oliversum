// The flight school on screen: the card with the exercise during a lesson, and the list of lessons in the menu.
// What is done and what comes next is decided in systems/school.ts.
import { tf, tr } from '../i18n';
import { keyName, type Action, type Bindings } from '../input/bindings';
import { LESSONS, type Lesson, type Part, type Run, type View } from '../systems/school';
import { fmtDist } from './hud';

const PARTS: Part[] = ['alt', 'speed', 'ship', 'navball', 'orbit', 'att', 'target'];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
}

export interface SchoolApi {
  start(id: string): void;
  leave(): void;
}

export class SchoolCard {
  private root = document.getElementById('school')!;
  private keys: [Action, HTMLElement][] = [];
  private bar: HTMLElement | null = null;
  private guide: HTMLElement | null = null;
  private drawn = '';

  constructor(private api: SchoolApi) {}

  hide() {
    this.root.classList.add('hidden');
    this.drawn = '';
    document.body.classList.remove('school', ...PARTS.flatMap((p) => [`s-${p}`, `glow-${p}`]));
  }

  update(run: Run, v: View, b: Bindings, isDown: (code: string) => boolean) {
    // drawn anew only when something in it changed
    const state = [run.lesson.id, run.at, run.tick > 0, run.since !== null, tr('Schub aus'), JSON.stringify(b)].join('|');
    if (state !== this.drawn) {
      this.drawn = state;
      this.draw(run, b);
    }
    for (const [a, k] of this.keys) k.classList.toggle('down', isDown(b[a]));
    if (this.guide) {
      const side = Math.round(Math.abs(v.padSide));
      const where = side < 4 ? tr('geradeaus') : side > 176 ? tr('hinter dir') : tf(v.padSide > 0 ? '{a}° rechts' : '{a}° links', { a: side });
      this.guide.textContent = v.padDist < v.padRadius ? tf('Du bist über dem Platz · Mitte {d}', { d: fmtDist(v.padDist) }) : tf('Zum Platz: {d} · {where}', { d: fmtDist(v.padDist), where });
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
    this.root.classList.toggle('ok', run.tick > 0 || run.finished);
    this.keys = [];
    this.bar = this.guide = null;
    const n = run.lesson.exercises.length;
    const head = el('div', 'sHead');
    head.append(el('span', '', `${tr('Flugschule')} · ${tr(run.lesson.title)}`));
    const dots = el('span', 'sDots');
    for (let i = 0; i < n; i++) dots.append(el('i', i < run.at || (i === run.at && run.tick > 0) ? 'on' : i === run.at ? 'now' : ''));
    head.append(dots);
    this.root.replaceChildren(head);
    const e = run.exercise;
    if (!e) return this.drawEnd(run);
    const vars = {
      apo: fmtDist((run.since?.view.apo ?? 0) + run.world.raise),
      air: fmtDist(run.world.airTop),
    };
    this.root.append(el('p', 'sText', `${run.tick > 0 ? '✓ ' : ''}${tf(e.text, vars)}`), el('p', 'sWhy', tr(e.why)));
    if (e.guide) this.root.append(this.guide = el('p', 'sGuide'));
    const row = el('div', 'sKeys');
    for (const [a, what] of e.keys) {
      const k = el('kbd', '', keyName(b[a]));
      const s = el('span', '');
      s.append(k, tr(what));
      row.append(s);
      this.keys.push([a, k]);
    }
    if (e.keys.length) this.root.append(row);
    if (e.hold) {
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
    const btn = (text: string, f: () => void) => {
      const x = el('button', '', text);
      // a focused button would take the space bar from the ship
      x.addEventListener('click', () => { x.blur(); f(); });
      row.append(x);
    };
    if (next) btn(tf('Weiter: {name}', { name: tr(next.title) }), () => this.api.start(next.id));
    btn(tr('Flugschule verlassen'), () => this.api.leave());
    this.root.append(row);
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
