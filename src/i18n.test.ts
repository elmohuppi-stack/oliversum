import { describe, expect, it } from 'vitest';
import { getLang, loadLang, setLang, tr } from './i18n';

class Mem {
  v = new Map<string, string>();
  getItem(k: string) { return this.v.get(k) ?? null; }
  setItem(k: string, s: string) { this.v.set(k, s); }
}

describe('Sprache', () => {
  it('ist Deutsch, bis Englisch gewählt ist, und merkt sich die Wahl', () => {
    const store = new Mem();
    expect(loadLang(store)).toBe('de');
    setLang('en', store);
    expect(getLang()).toBe('en');
    expect(tr('Starten')).toBe('Start');
    expect(loadLang(store)).toBe('en');
    setLang('de', store);
    expect(tr('Starten')).toBe('Starten');
  });

  it('lässt Texte ohne Übersetzung auf Deutsch stehen', () => {
    setLang('en', new Mem());
    expect(tr('Ein Text ohne Eintrag')).toBe('Ein Text ohne Eintrag');
    setLang('de', new Mem());
  });

  it('nimmt auch unbekannte gespeicherte Werte als Deutsch', () => {
    const store = new Mem();
    store.setItem('sternentdeckung.lang.v1', 'fr');
    expect(loadLang(store)).toBe('de');
  });
});
