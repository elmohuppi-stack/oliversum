// The notebook's pages on screen: the readings, and the first question with its stand and the
// next thing to do. It shows what systems/notebook.ts holds and passes a typed guess on; it writes nothing itself.
import { ASK_ALT, NEXT_PLACE, SAME_ALT, describe, nearMiss, nextAsk, proof, spot, verdict, type Entry, type Notebook, type Verdict } from '../systems/notebook';
import { getLang, onLangChange, tr, tf } from '../i18n';

const STAND: Record<Verdict, string> = { offen: 'offen', widerlegt: 'widerlegt', verstanden: 'verstanden' };
const SPOT = { meer: 'über dem Meer', hang: 'am Hang', land: 'über flachem Land' };
/** 1 000, as the rest of the game writes numbers */
const grouped = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, getLang() === 'en' ? ',' : ' ');

export class NotebookPanel {
  readonly el: HTMLDivElement;
  private list: HTMLOListElement;
  private empty: HTMLParagraphElement;
  private question: HTMLDivElement;
  private tag: HTMLSpanElement;
  private hint: HTMLParagraphElement;
  private why: HTMLParagraphElement;
  private form: HTMLFormElement;
  private input: HTMLInputElement;
  private shown = false;

  /** onGuess: the player's guess at the temperature in the asked height, °C */
  constructor(parent: HTMLElement, private onGuess: (celsius: number) => void) {
    this.el = document.createElement('div');
    this.el.id = 'notebook';
    this.keep(this.el, 'aria', 'Notizbuch');
    Object.assign(this.el.style, {
      position: 'fixed', top: '96px', left: '12px', width: 'min(340px, 92vw)', maxHeight: '60vh', overflowY: 'auto',
      padding: '10px 12px', background: 'rgba(8, 18, 28, 0.9)', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.35)',
      borderRadius: '6px', font: '13px/1.45 system-ui, sans-serif', zIndex: '20', display: 'none',
    });
    const title = document.createElement('div');
    this.keep(title, 'text', 'Notizbuch');
    Object.assign(title.style, { fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '12px', marginBottom: '6px', opacity: '0.8' });

    // the first question
    this.question = document.createElement('div');
    Object.assign(this.question.style, { borderBottom: '1px solid rgba(120, 180, 210, 0.25)', paddingBottom: '8px', marginBottom: '8px' });
    const q = document.createElement('div');
    this.keep(q, 'text', 'Die Berge kühlen die Luft.');
    q.style.fontStyle = 'italic';
    this.tag = document.createElement('span');
    Object.assign(this.tag.style, { marginLeft: '8px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: '0.75' });
    q.append(this.tag);
    this.hint = document.createElement('p');
    Object.assign(this.hint.style, { margin: '4px 0' });
    this.why = document.createElement('p');
    Object.assign(this.why.style, { margin: '4px 0' });
    this.form = document.createElement('form');
    Object.assign(this.form.style, { display: 'flex', gap: '6px', alignItems: 'center', margin: '4px 0 0' });
    this.input = document.createElement('input');
    this.input.type = 'number';
    this.input.step = '0.1';
    this.input.placeholder = '°C';
    this.keep(this.input, 'aria', 'Vorhersage in °C');
    Object.assign(this.input.style, { width: '90px', font: 'inherit', padding: '3px 6px', background: '#0d1d2b', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.4)', borderRadius: '4px' });
    const go = document.createElement('button');
    go.type = 'submit';
    this.keep(go, 'text', 'Vorhersage');
    Object.assign(go.style, { font: 'inherit', padding: '3px 10px', background: '#1d3a52', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.5)', borderRadius: '4px', cursor: 'pointer' });
    this.form.append(this.input, go);
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = this.input.valueAsNumber;
      if (!Number.isFinite(c)) return;
      this.input.value = '';
      this.onGuess(c);
    });
    this.question.append(q, this.why, this.hint, this.form);

    this.empty = document.createElement('p');
    this.keep(this.empty, 'text', 'Noch keine Messung. Taste 1 (oder „Heft +“) trägt Temperatur und Druck ein, wo du gerade bist.');
    this.empty.style.margin = '0 0 6px';
    this.list = document.createElement('ol');
    Object.assign(this.list.style, { margin: '0', paddingLeft: '1.6em' });
    this.el.append(title, this.question, this.empty, this.list);
    parent.append(this.el);
    onLangChange(() => this.relabel());
  }

  get open() { return this.shown; }

  /** texts that are set once: they are kept here, so a change of language can set them again */
  private kept: [HTMLElement, 'text' | 'aria', string][] = [];
  private lastNb: Notebook | null = null;

  private keep(node: HTMLElement, how: 'text' | 'aria', de: string) {
    this.kept.push([node, how, de]);
    if (how === 'text') node.textContent = tr(de);
    else node.setAttribute('aria-label', tr(de));
  }

  /** the texts in the current language, the pages again */
  private relabel() {
    for (const [node, how, de] of this.kept) {
      if (how === 'text') node.textContent = tr(de);
      else node.setAttribute('aria-label', tr(de));
    }
    if (this.lastNb) this.render(this.lastNb);
  }

  toggle(nb: Notebook) {
    this.shown = !this.shown;
    this.el.style.display = this.shown ? 'block' : 'none';
    if (this.shown) this.render(nb);
  }

  /** the pages again, e.g. after a new reading or guess while open */
  render(nb: Notebook) {
    this.lastNb = nb;
    const v = verdict(nb), ask = nextAsk(nb);
    this.tag.textContent = tr(STAND[v]);
    if (v === 'offen') this.hint.textContent = tr('Miss auf einem Hang und über dem Meer, in gleicher Höhe (Taste 1 an beiden Orten).');
    else if (v === 'verstanden') this.hint.textContent = tf('Das Gesetz trägt: Die Luft wird mit der Höhe kälter, nicht durch das Gestein darunter. Nächster Ort: {name}. {why}', { name: tr(NEXT_PLACE.name), why: tr(NEXT_PLACE.why) });
    else if (ask === ASK_ALT[0]) this.hint.textContent = tf('Vorhersage: Wie warm ist die Luft in {h} m über dem Meer?', { h: grouped(ASK_ALT[0]) });
    else this.hint.textContent = tf('Anwendung: Wie warm ist es auf einem Gipfel von {h} m über dem Meer?', { h: grouped(ASK_ALT[1]) });
    // why the page stands where it stands: the pair that refutes the saying, or how far the heights are apart
    const p = proof(nb), near = nearMiss(nb), nr = (e: Entry) => String(nb.entries.indexOf(e) + 1);
    this.why.textContent = p && v === 'widerlegt'
      ? tf('Eintrag {a} am Hang und Eintrag {b} über dem Meer: gleich hoch und gleich kalt, auch ohne Berg.', { a: nr(p.slope), b: nr(p.sea) })
      : near ? tf('Fast: Eintrag {a} und {b} liegen {d} m auseinander. Höchstens {m} m zählen als gleich hoch.', { a: nr(near.slope), b: nr(near.sea), d: near.apart, m: SAME_ALT }) : '';
    this.form.style.display = ask === null ? 'none' : 'flex';
    this.empty.style.display = nb.entries.length ? 'none' : 'block';
    this.list.replaceChildren(...nb.entries.map((e) => {
      const li = document.createElement('li');
      const s = spot(e);
      li.textContent = describe(e).replace(/^\d+\. /, '') + (s ? ` · ${tr(SPOT[s])}` : '');
      li.style.margin = '0 0 4px';
      return li;
    }));
  }
}
