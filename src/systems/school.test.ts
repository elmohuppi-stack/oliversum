import { describe, expect, it } from 'vitest';
import { DEFAULT_BINDINGS } from '../input/bindings';
import { EN } from '../i18n-en';
import { LESSONS, loadDone, Run, saveDone, TICK, turn, type View } from './school';

const V: View = { mode: 'landed', alt: 0, speed: 0, vUp: 0, heading: 180, pitch: 0, throttle: 0, slip: 0, apo: 0, peri: 0, padDist: 0, padRadius: 15, padSide: 0 };
const W = { airTop: 25e3, raise: 19e3 };
const lesson = (id: string) => LESSONS.find((l) => l.id === id)!;

describe('Flugschule', () => {
  it('führt durch die erste Lektion, Übung für Übung', () => {
    const r = new Run(lesson('schweben'), W);
    const go = (v: Partial<View>, sec: number) => { for (let i = 0; i < sec * 10; i++) r.update({ ...V, mode: 'hover', alt: 40, ...v }, 0.1); };
    go({ alt: 10 }, 5);
    expect(r.at).toBe(0);
    go({}, TICK + 0.3); // 30 m: erst der Haken, dann die nächste
    expect(r.at).toBe(1);
    go({}, 2);
    expect(r.at).toBe(1); // noch nicht lange genug
    go({}, 1 + TICK + 0.4);
    expect(r.at).toBe(2);
    go({ speed: 20 }, TICK + 0.3);
    go({ speed: 1 }, 1 + TICK + 0.3);
    expect(r.at).toBe(4);
    for (let h = 180; h > 90; h--) r.update({ ...V, mode: 'hover', alt: 40, heading: h }, 0.1);
    go({ heading: 90 }, TICK + 0.3);
    expect(r.at).toBe(5);
    go({ mode: 'landed', alt: 0 }, TICK + 0.3);
    expect(r.finished).toBe(true);
    expect(r.update(V, 0.1)).toBe(false);
  });

  it('der ganze Flug endet nur auf dem Platz, nicht daneben', () => {
    const land = lesson('rundflug').exercises.at(-1)!;
    expect(land.done({ ...V, padDist: 40 }, { view: V, turned: 0 }, W)).toBe(false);
    expect(land.done({ ...V, padDist: 10 }, { view: V, turned: 0 }, W)).toBe(true);
  });

  it('unterbrochenes Halten zählt von vorn', () => {
    const r = new Run(lesson('schweben'), W);
    r.at = 1;
    const ok = { ...V, mode: 'hover' as const, alt: 40 };
    for (let i = 0; i < 25; i++) r.update(ok, 0.1);
    r.update({ ...ok, vUp: 5 }, 0.1);
    expect(r.held).toBe(0);
  });

  it('eine Lektion fängt nie schon erfüllt an, wo das Schiff steht', () => {
    const begin = { pad: V, air: { ...V, mode: 'hover' as const, alt: 300 } };
    for (const l of LESSONS) if (l.start !== 'orbit') expect(l.exercises[0].done(begin[l.start], { view: begin[l.start], turned: 0 }, W), l.id).toBe(false);
  });

  it('blendet nur ein, was bis dahin dran war', () => {
    const r = new Run(lesson('schweben'), W);
    expect([...r.parts()]).toEqual(['alt']);
    r.at = 2;
    expect([...r.parts()]).toEqual(['alt', 'speed']);
  });

  it('dreht über Norden hinweg richtig', () => {
    expect(turn(10, 350)).toBe(20);
    expect(turn(350, 10)).toBe(-20);
  });

  it('kennt jede Taste und hat jeden Text auf Englisch', () => {
    for (const l of LESSONS) for (const t of [l.title, l.about, ...l.exercises.flatMap((e) => [e.text, e.why, ...e.keys.map((k) => k[1])])]) expect(EN[t], t).toBeTruthy();
    for (const l of LESSONS) for (const e of l.exercises) for (const [a] of e.keys) expect(DEFAULT_BINDINGS[a], a).toBeTruthy();
  });

  it('merkt sich die geschafften Lektionen und wirft Müll weg', () => {
    const m = new Map<string, string>(), store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
    saveDone(new Set(['schweben']), store);
    expect([...loadDone(store)]).toEqual(['schweben']);
    m.set('oliversum.school.v1', '{kaputt');
    expect(loadDone(store).size).toBe(0);
    m.set('oliversum.school.v1', '["gibt-es-nicht",3]');
    expect(loadDone(store).size).toBe(0);
  });
});
