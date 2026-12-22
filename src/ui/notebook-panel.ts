// The notebook's pages on screen (Scheibe 3.1 and 3.2): the readings, and the first question with its stand and the
// next thing to do. It shows what systems/notebook.ts holds and passes a typed guess on; it writes nothing itself.
import { ASK_ALT, NEXT_PLACE, describe, nextAsk, verdict, type Notebook, type Verdict } from '../systems/notebook';

const STAND: Record<Verdict, string> = { offen: 'offen', widerlegt: 'widerlegt', verstanden: 'verstanden' };
/** 1 000, as the rest of the game writes numbers */
const grouped = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export class NotebookPanel {
  readonly el: HTMLDivElement;
  private list: HTMLOListElement;
  private empty: HTMLParagraphElement;
  private question: HTMLDivElement;
  private tag: HTMLSpanElement;
  private hint: HTMLParagraphElement;
  private form: HTMLFormElement;
  private input: HTMLInputElement;
  private shown = false;

  /** onGuess: the player's guess at the temperature in the asked height, °C */
  constructor(parent: HTMLElement, private onGuess: (celsius: number) => void) {
    this.el = document.createElement('div');
    this.el.id = 'notebook';
    this.el.setAttribute('aria-label', 'Notizbuch');
    Object.assign(this.el.style, {
      position: 'fixed', top: '96px', left: '12px', width: 'min(340px, 92vw)', maxHeight: '60vh', overflowY: 'auto',
      padding: '10px 12px', background: 'rgba(8, 18, 28, 0.9)', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.35)',
      borderRadius: '6px', font: '13px/1.45 system-ui, sans-serif', zIndex: '20', display: 'none',
    });
    const title = document.createElement('div');
    title.textContent = 'Notizbuch';
    Object.assign(title.style, { fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '12px', marginBottom: '6px', opacity: '0.8' });

    // the first question
    this.question = document.createElement('div');
    Object.assign(this.question.style, { borderBottom: '1px solid rgba(120, 180, 210, 0.25)', paddingBottom: '8px', marginBottom: '8px' });
    const q = document.createElement('div');
    q.textContent = 'Die Berge kühlen die Luft.';
    q.style.fontStyle = 'italic';
    this.tag = document.createElement('span');
    Object.assign(this.tag.style, { marginLeft: '8px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: '0.75' });
    q.append(this.tag);
    this.hint = document.createElement('p');
    Object.assign(this.hint.style, { margin: '4px 0' });
    this.form = document.createElement('form');
    Object.assign(this.form.style, { display: 'flex', gap: '6px', alignItems: 'center', margin: '4px 0 0' });
    this.input = document.createElement('input');
    this.input.type = 'number';
    this.input.step = '0.1';
    this.input.placeholder = '°C';
    this.input.setAttribute('aria-label', 'Vorhersage in °C');
    Object.assign(this.input.style, { width: '90px', font: 'inherit', padding: '3px 6px', background: '#0d1d2b', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.4)', borderRadius: '4px' });
    const go = document.createElement('button');
    go.type = 'submit';
    go.textContent = 'Vorhersage';
    Object.assign(go.style, { font: 'inherit', padding: '3px 10px', background: '#1d3a52', color: '#cfe6f2', border: '1px solid rgba(120, 180, 210, 0.5)', borderRadius: '4px', cursor: 'pointer' });
    this.form.append(this.input, go);
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = this.input.valueAsNumber;
      if (!Number.isFinite(c)) return;
      this.input.value = '';
      this.onGuess(c);
    });
    this.question.append(q, this.hint, this.form);

    this.empty = document.createElement('p');
    this.empty.textContent = 'Noch keine Messung. Taste 1 (oder „Heft +“) trägt Temperatur und Druck ein, wo du gerade bist.';
    this.empty.style.margin = '0 0 6px';
    this.list = document.createElement('ol');
    Object.assign(this.list.style, { margin: '0', paddingLeft: '1.6em' });
    this.el.append(title, this.question, this.empty, this.list);
    parent.append(this.el);
  }

  get open() { return this.shown; }

  toggle(nb: Notebook) {
    this.shown = !this.shown;
    this.el.style.display = this.shown ? 'block' : 'none';
    if (this.shown) this.render(nb);
  }

  /** the pages again, e.g. after a new reading or guess while open */
  render(nb: Notebook) {
    const v = verdict(nb), ask = nextAsk(nb);
    this.tag.textContent = STAND[v];
    if (v === 'offen') this.hint.textContent = 'Miss auf einem Hang und über dem Meer, in gleicher Höhe (Taste 1 an beiden Orten).';
    else if (v === 'verstanden') this.hint.textContent = `Das Gesetz trägt: Die Luft wird mit der Höhe kälter, nicht durch das Gestein darunter. Nächster Ort: ${NEXT_PLACE.name}. ${NEXT_PLACE.why}`;
    else if (ask === ASK_ALT[0]) this.hint.textContent = `Vorhersage: Wie warm ist die Luft in ${grouped(ASK_ALT[0])} m über dem Meer?`;
    else this.hint.textContent = `Anwendung: Wie warm ist es auf einem Gipfel von ${grouped(ASK_ALT[1])} m über dem Meer?`;
    this.form.style.display = ask === null ? 'none' : 'flex';
    this.empty.style.display = nb.entries.length ? 'none' : 'block';
    this.list.replaceChildren(...nb.entries.map((e) => {
      const li = document.createElement('li');
      li.textContent = describe(e).replace(/^\d+\. /, '');
      li.style.margin = '0 0 4px';
      return li;
    }));
  }
}
