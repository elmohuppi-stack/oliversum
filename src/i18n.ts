// The game's language (since 0.6.94). German is the source: the texts are written in German in the code and the
// index page, and `tr()` looks them up in the English table. A text without an entry stays German, so the table can grow
// screen by screen. The choice is kept in the browser, for every saved game alike.

export type Lang = 'de' | 'en';

import { EN } from './i18n-en';

const KEY = 'sternentdeckung.lang.v1';
let lang: Lang = 'de';
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return lang;
}

/** the language kept in the browser; German when nothing (or nothing known) is kept */
export function loadLang(storage: Pick<Storage, 'getItem'> = localStorage): Lang {
  try {
    return storage.getItem(KEY) === 'en' ? 'en' : 'de';
  } catch {
    return 'de';
  }
}

export function setLang(l: Lang, storage: Pick<Storage, 'setItem'> = localStorage): void {
  lang = l;
  try {
    storage.setItem(KEY, l);
  } catch {
    // private mode: the choice holds until the page is closed
  }
  for (const f of listeners) f();
}

/** the language the page starts with (from the browser, see loadLang); no saving */
export function startLang(l: Lang): void {
  lang = l;
}

/** called after each change of language (the screens draw their texts again) */
export function onLangChange(f: () => void): void {
  listeners.add(f);
}


/** the text in the current language; German when there is no English entry */
export function tr(de: string): string {
  return lang === 'en' ? (EN[de] ?? de) : de;
}

/** a text with values: {name} in the text is replaced by the value (the German and the English alike) */
export function tf(de: string, values: Record<string, string | number>): string {
  let out = tr(de);
  for (const [k, v] of Object.entries(values)) out = out.split(`{${k}}`).join(String(v));
  return out;
}

/**
 * the texts of the index page marked with data-i18n: German is kept in data-de, so switching back and forth works.
 * Texts with markup (data-i18n-html) are set as HTML, the English ones are trusted (they are in this file).
 */
export function applyPage(root: ParentNode = document): void {
  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    el.dataset.de ??= el.innerHTML;
    el.innerHTML = tr(el.dataset.de);
  }
  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n-title]')) {
    el.dataset.de ??= el.title;
    el.title = tr(el.dataset.de);
  }
  document.documentElement.lang = lang;
}
