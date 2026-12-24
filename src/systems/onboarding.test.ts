import { describe, expect, it } from 'vitest';
import { NO_PROGRESS, loadProgress, nextStep, saveProgress, type Keys } from './onboarding';

const K: Keys = { up: 'Shift', write: '1', read: '2', target: 'T' };

class Mem {
  v = new Map<string, string>();
  getItem(k: string) { return this.v.get(k) ?? null; }
  setItem(k: string, s: string) { this.v.set(k, s); }
}

describe('Onboarding', () => {
  it('geht die vier Schritte in der Reihenfolge durch und endet mit null', () => {
    expect(nextStep(NO_PROGRESS, K)?.text).toMatch(/Schritt 1 von 4/);
    expect(nextStep({ ...NO_PROGRESS, flown: true }, K)?.text).toMatch(/Schritt 2 von 4/);
    expect(nextStep({ ...NO_PROGRESS, flown: true, wrote: true }, K)?.text).toMatch(/Schritt 3 von 4/);
    expect(nextStep({ flown: true, wrote: true, targeted: true, landed: false }, K)?.text).toMatch(/Schritt 4 von 4/);
    expect(nextStep({ flown: true, wrote: true, targeted: true, landed: true }, K)).toBeNull();
  });

  it('setzt die Tastennamen ein', () => {
    expect(nextStep(NO_PROGRESS, K)?.vars).toEqual({ up: 'Shift' });
    expect(nextStep({ ...NO_PROGRESS, flown: true }, K)?.vars).toEqual({ write: '1', read: '2' });
  });

  it('speichert den Fortschritt im Browser und überlebt einen Neustart', () => {
    const store = new Mem();
    expect(loadProgress(store)).toEqual(NO_PROGRESS);
    const p = { flown: true, wrote: false, targeted: true, landed: false };
    expect(saveProgress(p, store)).toBe(true);
    expect(loadProgress(store)).toEqual(p);
  });

  it('nimmt kaputte Werte als nichts erledigt', () => {
    const store = new Mem();
    store.setItem('oliversum.onboarding.v1', 'kaputt{');
    expect(loadProgress(store)).toEqual(NO_PROGRESS);
  });
});
