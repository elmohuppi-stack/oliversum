// The notebook's pages on screen (Scheibe 3.1): a list of the readings, opened and closed with its key or button.
// It only shows what systems/notebook.ts holds; it writes nothing.
import { describe, type Entry } from '../systems/notebook';

export class NotebookPanel {
  readonly el: HTMLDivElement;
  private list: HTMLOListElement;
  private empty: HTMLParagraphElement;
  private shown = false;

  constructor(parent: HTMLElement = document.body) {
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
    this.empty = document.createElement('p');
    this.empty.textContent = 'Noch keine Messung. Taste 1 (oder „Heft +“) trägt Temperatur und Druck ein, wo du gerade bist.';
    this.empty.style.margin = '0';
    this.list = document.createElement('ol');
    Object.assign(this.list.style, { margin: '0', paddingLeft: '1.6em' });
    this.el.append(title, this.empty, this.list);
    parent.append(this.el);
  }

  get open() { return this.shown; }

  toggle(entries: Entry[]) {
    this.shown = !this.shown;
    this.el.style.display = this.shown ? 'block' : 'none';
    if (this.shown) this.render(entries);
  }

  /** the pages again, e.g. after a new reading while open */
  render(entries: Entry[]) {
    this.empty.style.display = entries.length ? 'none' : 'block';
    this.list.replaceChildren(...entries.map((e) => {
      const li = document.createElement('li');
      li.textContent = describe(e).replace(/^\d+\. /, '');
      li.style.margin = '0 0 4px';
      return li;
    }));
  }
}
