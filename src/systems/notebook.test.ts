import { describe, expect, it } from 'vitest';
import { standardSystem } from './standard';
import { describe as describeEntry, guess, loadNotebook, nearMiss, nextAsk, nextPlace, reading, saveNotebook, spot, verdict, write, type Notebook } from './notebook';

class Mem {
  v = new Map<string, string>();
  getItem(k: string) { return this.v.get(k) ?? null; }
  setItem(k: string, s: string) { this.v.set(k, s); }
}

describe('das Heft', () => {
  const P = standardSystem('welt2').bodies[0].def; // Grünhafen in Newton

  it('misst am Meer und in der Höhe, was die Anzeige zeigt', () => {
    const sea = reading(P, 0)!, high = reading(P, 2000)!;
    expect(sea.temp).toBeGreaterThan(300);
    expect(sea.press).toBeCloseTo(P.atmosphere!.p0!, -3);
    // oben kälter und dünner: die Luft wird mit der Höhe dünn
    expect(high.temp).toBeLessThan(sea.temp);
    expect(high.press).toBeLessThan(sea.press);
  });

  it('gibt keine Messung über der Luft und ohne Luft', () => {
    expect(reading(P, P.atmosphere!.top + 10)).toBeNull();
    expect(reading({ ...P, atmosphere: null }, 0)).toBeNull();
  });

  it('nummeriert und rundet, wie die Instrumente anzeigen', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    const a = write(nb, P, 100.4, 50)!, b = write(nb, P, 900, 60)!;
    expect([a.n, b.n]).toEqual([1, 2]);
    expect(a.altitude).toBe(100);
    expect(a.temp * 10).toBeCloseTo(Math.round(a.temp * 10), 6);
    expect(write(nb, P, P.atmosphere!.top + 1, 70)).toBeNull();
    expect(nb.entries.length).toBe(2);
    expect(describeEntry(b)).toMatch(/^2\. .* · 900 m · \d+\.\d K \(-?\d+\.\d °C\) · \d,\d\d bar$/);
  });

  it('überlebt das Speichern im Browser, auch ohne Spielstand', () => {
    const store = new Mem();
    const nb = loadNotebook(store);
    expect(nb.entries).toEqual([]);
    write(nb, P, 1500, 42);
    expect(saveNotebook(nb, store)).toBe(true);
    const again = loadNotebook(store);
    expect(again).toEqual(nb);
    write(again, P, 0, 43);
    expect(again.entries.map((e) => e.n)).toEqual([1, 2]);
  });

  it('wirft Müll im Browser weg, statt abzustürzen', () => {
    const store = new Mem();
    store.setItem('oliversum.welt2.notebook.v1', '{"entries":[{"n":1},"x",{"n":2,"where":"a","altitude":1,"temp":2,"press":3,"game":4}]}');
    expect(loadNotebook(store).entries.map((e) => e.n)).toEqual([2]);
    store.setItem('oliversum.welt2.notebook.v1', 'kaputt{');
    expect(loadNotebook(store).entries).toEqual([]);
  });

  it('Berg gegen Meer: gleiche Höhe, gleiche Luft; die Seite wird widerlegt', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    expect(verdict(nb)).toBe('offen');
    write(nb, P, 1000, 1, 0);
    expect(verdict(nb)).toBe('offen'); // nur das Meer: nichts zu vergleichen
    write(nb, P, 1000, 2, 900); // am Hang, dieselbe Höhe
    expect(verdict(nb)).toBe('widerlegt');
  });

  it('ungefähr gleiche Höhe reicht: jeder Abstand bis 50 m zählt, in jeder Höhe (gemeldet am 24.12.2026)', () => {
    for (const size of ['welt2', 'kopernikus'] as const) {
      const p = standardSystem(size).bodies[0].def;
      for (let h = 200; h <= 1900; h += 50) for (const d of [-50, -30, 0, 30, 50]) {
        const nb: Notebook = { entries: [], guesses: [] };
        write(nb, p, h, 1, h);
        write(nb, p, h + d, 2, 0);
        expect(verdict(nb), `${size}, ${h} m, ${d} m Abstand`).toBe('widerlegt');
      }
    }
  });

  it('sagt, wie weit die Höhen auseinanderliegen, wenn es nicht reicht', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    write(nb, P, 600, 1, 600);
    expect(nearMiss(nb)).toBeNull();
    write(nb, P, 720, 2, 0);
    expect(verdict(nb)).toBe('offen');
    expect(nearMiss(nb)?.apart).toBe(120);
    write(nb, P, 610, 3, 0);
    expect(verdict(nb)).toBe('widerlegt');
    expect(nearMiss(nb)).toBeNull();
  });

  it('vergleicht nur Messungen desselben Körpers und nennt den Ort jeder Messung', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    write(nb, P, 600, 1, 600);
    write(nb, { ...P, name: 'Anderswo' }, 600, 2, 0);
    expect(verdict(nb)).toBe('offen');
    write(nb, P, 100, 3, 80);
    expect(nb.entries.map(spot)).toEqual(['hang', 'meer', 'land']);
  });

  it('an verschiedenen Höhen gilt nichts als widerlegt', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    write(nb, P, 1000, 1, 0);
    write(nb, P, 1600, 2, 900);
    expect(verdict(nb)).toBe('offen');
  });

  it('Vorhersage in zwei Höhen: nur wenn beide innerhalb der Toleranz liegen, ist es verstanden', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    write(nb, P, 1000, 1, 0);
    write(nb, P, 1000, 2, 900);
    const truth = reading(P, 1000)!.temp;
    expect(nextAsk(nb)).toBe(1000);
    expect(guess(nb, P, 1000, truth + 10)!.ok).toBe(false);
    expect(verdict(nb)).toBe('widerlegt');
    expect(guess(nb, P, 1000, truth + 2)!.ok).toBe(true);
    expect(nextAsk(nb)).toBe(1800);
    expect(verdict(nb)).toBe('widerlegt');
    expect(guess(nb, P, 1800, reading(P, 1800)!.temp - 3.5)!.ok).toBe(false);
    expect(guess(nb, P, 1800, reading(P, 1800)!.temp - 2.5)!.ok).toBe(true);
    expect(verdict(nb)).toBe('verstanden');
    expect(nextAsk(nb)).toBeNull();
  });

  it('nennt den nächsten Ort erst, wenn die Seite verstanden ist', () => {
    const nb: Notebook = { entries: [], guesses: [] };
    expect(nextPlace(nb)).toBeNull();
    write(nb, P, 1000, 1, 0);
    write(nb, P, 1000, 2, 900);
    guess(nb, P, 1000, reading(P, 1000)!.temp);
    guess(nb, P, 1800, reading(P, 1800)!.temp);
    expect(nextPlace(nb)?.name).toMatch(/Kiesel/);
  });
});
