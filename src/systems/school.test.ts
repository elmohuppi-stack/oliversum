import { describe, expect, it } from 'vitest';
import { DEFAULT_BINDINGS } from '../input/bindings';
import { EN } from '../i18n-en';
import { LESSONS, loadDone, Run, saveDone, sollNase, TRY, turn, type View } from './school';

const V: View = { mode: 'landed', alt: 0, speed: 0, vUp: 0, heading: 180, pitch: 0, throttle: 0, slip: 0, apo: 0, peri: 0, padDist: 0, padRadius: 15, padSide: 0, soll: 90, map: { open: false, yaw: 0, pitch: 0, dist: 1e6 }, warp: 1, toApo: Infinity, node: null };
const W = { airTop: 25e3, raise: 19e3, dv: 50, orbit: 35e3 };
const lesson = (id: string) => LESSONS.find((l) => l.id === id)!;

describe('Flugschule', () => {
  it('führt durch die erste Lektion, und nur der Spieler geht weiter', () => {
    const r = new Run(lesson('schweben'), W);
    const go = (v: Partial<View>, sec: number, ...keys: string[]) => { for (let i = 0; i < sec * 10; i++) r.update({ ...V, mode: 'hover', alt: 40, ...v }, 0.1, (a) => keys.includes(a)); };
    go({ alt: 10 }, 5);
    r.next(); // noch nichts geschafft: kein Weiter
    expect([r.at, r.ok]).toEqual([0, false]);
    go({}, 60); // geschafft, aber es wartet, so lange man will
    expect([r.at, r.ok]).toEqual([0, true]);
    r.next();
    go({}, 2);
    expect([r.at, r.ok]).toEqual([1, false]); // noch nicht lange genug
    go({}, 1.2);
    r.next();
    // schnell genug, aber erst eine Taste ausprobiert
    go({ speed: 20 }, 1, 'hFwd');
    expect([r.goal, r.ok]).toEqual([true, false]);
    expect(r.left()).toEqual(['hBack', 'hLeft', 'hRight']);
    go({ speed: 1 }, TRY + 0.1, 'hBack', 'hLeft');
    expect(r.ok).toBe(false);
    go({ speed: 1 }, TRY + 0.1, 'hRight');
    expect(r.ok).toBe(true);
    r.next();
    go({ speed: 1 }, 1.2);
    r.next();
    expect(r.at).toBe(4);
    for (let h = 180; h > 90; h--) r.update({ ...V, mode: 'hover', alt: 40, heading: h }, 0.1, (a) => a === 'hTurnLeft');
    expect(r.ok).toBe(false);
    go({ heading: 95 }, 1, 'hTurnRight');
    r.next();
    expect(r.at).toBe(5);
    go({ mode: 'landed', alt: 0 }, 0.1); // die letzte beendet die Lektion gleich
    expect(r.finished).toBe(true);
    expect(r.update(V, 0.1)).toBe(false);
  });

  it('Nase hoch zählt erst nach beiden Tasten, damit die Übung im Steigen endet', () => {
    const r = new Run(lesson('flug'), W), up = { ...V, mode: 'flight' as const, alt: 500, pitch: 15, vUp: 20 };
    r.at = 1;
    for (let i = 0; i < 30; i++) r.update(up, 0.1, (a) => a === 'fPitchUp');
    for (let i = 0; i < 10; i++) r.update({ ...up, pitch: -10, vUp: -20 }, 0.1, (a) => a === 'fPitchDown');
    expect([r.goal, r.ok]).toEqual([false, false]);
    for (let i = 0; i < 17; i++) r.update(up, 0.1);
    expect(r.ok).toBe(true);
  });

  it('nur Tasten, die auf der Karte stehen, sind auszuprobieren', () => {
    for (const l of LESSONS) for (const e of l.exercises) for (const a of e.tries ?? []) expect(e.keys.map((k) => k[0]), e.text).toContain(a);
  });

  it('der ganze Flug endet nur auf dem Platz, nicht daneben', () => {
    const land = lesson('rundflug').exercises.at(-1)!;
    expect(land.done({ ...V, padDist: 40 }, { view: V, turned: 0, warped: 1 }, W)).toBe(false);
    expect(land.done({ ...V, padDist: 10 }, { view: V, turned: 0, warped: 1 }, W)).toBe(true);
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
    for (const l of LESSONS) if (l.start !== 'orbit') expect(l.exercises[0].done(begin[l.start], { view: begin[l.start], turned: 0, warped: 1 }, W), l.id).toBe(false);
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

describe('Soll-Nase', () => {
  it('steigt erst senkrecht, dann immer flacher bis zur Luftgrenze', () => {
    expect(sollNase(0, 25e3)).toBeGreaterThan(89);
    expect(sollNase(15e3, 25e3)).toBeCloseTo(15, 5);
    let last = 91;
    for (let h = 0; h <= 20e3; h += 500) { const p = sollNase(h, 25e3); expect(p).toBeLessThanOrEqual(last); last = p; }
  });
});
