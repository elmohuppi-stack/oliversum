import { describe, expect, it } from 'vitest';
import { standardSystem } from './standard';
import { describe as describeEntry, loadNotebook, reading, saveNotebook, write, type Notebook } from './notebook';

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
    const nb: Notebook = { entries: [] };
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
});
