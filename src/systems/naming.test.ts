// The namer mode: which bodies have names from the start, who may be named, and how the names come and go.
import { describe, expect, it } from 'vitest';
import { NAMING_KEY, applyNaming, bornNamed, loadNaming, markSeen, namable, saveNaming, shownName, type Naming } from './naming';
import { standardSystem } from './standard';

const empty = (): Naming => ({ given: {}, seen: [] });
const store = () => {
  const map = new Map<string, string>();
  return { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v) };
};

describe('the namer mode', () => {
  const sys = standardSystem('kopernikus');
  const born = bornNamed(sys);

  it('knows the sun, home, its moons and the planets from the start', () => {
    expect(born.has('sun')).toBe(true);
    expect(born.has('home')).toBe(true);
    expect(born.has('kiesel')).toBe(true);
    // the planets circling the star carry their names
    expect(born.has('glut')).toBe(true);
    expect(born.has('duene')).toBe(true);
    // the moons of other planets and the rocks of the belt must be found and named
    const ringMoon = sys.data.bodies.find((b) => b.parent === 'ring')!;
    expect(born.has(ringMoon.id)).toBe(false);
    const rock = sys.data.bodies.find((b) => b.type === 'brocken')!;
    expect(born.has(rock.id)).toBe(false);
    // the comet is a discovery too
    expect(born.has('wanderer')).toBe(false);
    expect(sys.data.bodies.filter((b) => b.type === 'brocken').length).toBeGreaterThan(0);
  });

  it('shows a question mark for what one does not know, and the given name once it has one', () => {
    const n = empty();
    expect(shownName('Knolle', 'knolle', n, born)).toBe('?');
    n.given.knolle = 'Kartoffel';
    expect(shownName('Knolle', 'knolle', n, born)).toBe('Kartoffel');
    expect(shownName('Kiesel', 'kiesel', n, born)).toBe('Kiesel');
  });

  it('writes the shown names into the system and restores them when it is switched off', () => {
    const s = standardSystem('kopernikus');
    const real = new Map(s.data.bodies.map((b) => [b.id, b.name]));
    const n = empty();
    applyNaming(s, true, n, bornNamed(s));
    const rock = s.bodies.find((b) => b.def.archetype === 'brocken')!;
    expect(rock.def.name).toBe('?');
    expect(s.sun.def.name).toBe(s.data.star.name);
    expect(s.bodies.find((b) => b.def.id === 'home')!.def.name).toBe(real.get('home'));
    // a name for it, and it shows
    n.given[rock.def.id] = 'Kartoffel';
    applyNaming(s, true, n, bornNamed(s));
    expect(rock.def.name).toBe('Kartoffel');
    // off: the real names are back
    applyNaming(s, false, n, bornNamed(s));
    for (const b of s.bodies) expect(b.def.name).toBe(real.get(b.def.id));
  });

  it('may only be named by someone who has been there, and only once', () => {
    const n = empty();
    expect(namable('knolle', n, born)).toBe(false);
    expect(markSeen(n, 'knolle')).toBe(true);
    expect(markSeen(n, 'knolle')).toBe(false);
    expect(namable('knolle', n, born)).toBe(true);
    n.given.knolle = 'Kartoffel';
    expect(namable('knolle', n, born)).toBe(false);
  });

  it('keeps names and sightings in the browser', () => {
    const st = store();
    const n = empty();
    n.given.knolle = 'Kartoffel';
    markSeen(n, 'knolle');
    saveNaming(n, st);
    const back = loadNaming(st);
    expect(back.given.knolle).toBe('Kartoffel');
    expect(back.seen).toEqual(['knolle']);
    // nothing stored, or nonsense: empty
    expect(loadNaming(store())).toEqual({ given: {}, seen: [] });
    st.setItem(NAMING_KEY, 'kaputt');
    expect(loadNaming(st)).toEqual({ given: {}, seen: [] });
  });
});
