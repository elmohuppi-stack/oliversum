import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { fileName, loadStore, makeSave, parseSave, restoreShip, writeStore } from './save';
import { spawnOnPad } from './ship/flight';
import { FALKE } from './ship/spec';
import { gruenhafen } from './systems/standard';

const P = gruenhafen('klein');
const flying = () => {
  const s = spawnOnPad(P, FALKE);
  s.pos.set(120, 340, -55);
  s.vel.set(-3.5, 12.25, 80.125);
  s.rot.copy(new Quaternion().setFromAxisAngle(new Vector3(1, 2, 3).normalize(), 0.7));
  s.spin.set(0.1, -0.2, 0.05);
  s.heading.set(0, 0, 1);
  s.mode = 'flight';
  s.gearDown = false;
  s.hull = 2;
  s.nacelle = 0.3;
  return s;
};
const input = (name = 'Mein Flug') => ({
  name, size: 'klein' as const, t: 1234.5, body: 'home', where: 'Grünhafen · Flug', ship: flying(), target: 'glut', navTarget: true, lastFly: 'flight' as const,
  nodes: [{ t: 1300, body: 'home', vPost: new Vector3(1, 2, 3), dv: new Vector3(10, 0, -2) }], now: Date.UTC(2026, 11, 6, 12),
});

describe('saves', () => {
  it('give back exactly the ship that was saved, through JSON', () => {
    const g = parseSave(JSON.stringify(makeSave(input())));
    const orig = flying();
    const s = restoreShip(g, spawnOnPad(P, FALKE));
    expect(s.pos.toArray()).toEqual(orig.pos.toArray());
    expect(s.vel.toArray()).toEqual(orig.vel.toArray());
    expect(s.rot.angleTo(orig.rot)).toBeLessThan(1e-9);
    expect(s.spin.toArray()).toEqual(orig.spin.toArray());
    expect([s.mode, s.hull, s.gearDown, s.nacelle, s.asleep]).toEqual(['flight', 2, false, 0.3, false]);
    expect([g.t, g.body, g.target, g.navTarget, g.lastFly, g.size]).toEqual([1234.5, 'home', 'glut', true, 'flight', 'klein']);
    expect(g.nodes).toEqual([{ t: 1300, body: 'home', vPost: [1, 2, 3], dv: [10, 0, -2] }]);
    // older saves without nodes still load
    const old = { ...makeSave(input()) } as Partial<ReturnType<typeof makeSave>>;
    delete old.nodes;
    expect(parseSave(JSON.stringify(old)).nodes).toEqual([]);
  });

  it('refuse what is not a save, with a message', () => {
    expect(() => parseSave('nope')).toThrow(/kein JSON/);
    expect(() => parseSave('{"a":1}')).toThrow(/kein Oliversum/);
    const g = makeSave(input());
    expect(() => parseSave(JSON.stringify({ ...g, v: 99 }))).toThrow(/neueren/);
    expect(() => parseSave(JSON.stringify({ ...g, size: 'riesig' }))).toThrow(/größe/);
    expect(() => parseSave(JSON.stringify({ ...g, ship: { ...g.ship, pos: [1, 2] } }))).toThrow(/beschädigt/);
  });

  it('are kept in a store; broken entries are dropped', () => {
    const mem = new Map<string, string>();
    const st = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
    expect(loadStore(st)).toEqual({ auto: null, quick: null, slots: [] });
    const a = makeSave(input('A')), b = makeSave(input('B'));
    expect(writeStore({ auto: a, quick: null, slots: [b, { ...b, ship: null } as never] }, st)).toBe(true);
    const back = loadStore(st);
    expect(back.auto?.name).toBe('A');
    expect(back.slots.map((g) => g.name)).toEqual(['B']);
    mem.set('oliversum.saves.v1', '{broken');
    expect(loadStore(st).slots).toEqual([]);
  });

  it('have a tidy file name', () => {
    expect(fileName(makeSave(input('Flug über Glühstein!')))).toBe('oliversum-flug-ueber-gluehstein-2026-12-06.json');
  });
});
