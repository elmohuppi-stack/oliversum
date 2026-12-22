import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { worldKey } from './world/epoch';
import { FIRST_PILOT, SAVE_VERSION, fileName, loadStore, makeSave, parseSave, restoreShip, restoreWalker, writeStore } from './save';
import { ASTRONAUT, newAstronaut } from './astro/astronaut';
import { spawnOnPad } from './ship/flight';
import { FALKE } from './ship/spec';
import { sameSystem } from './systems/active';
import { generate } from './systems/generator';
import { gruenhafen, standardData } from './systems/standard';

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
  s.fuel = 1234.5;
  return s;
};
const input = (name = 'Mein Flug') => ({
  name, size: 'klein' as const, t: 1234.5, body: 'home', where: 'Grünhafen · Flug', ship: flying(), target: 'glut', navTarget: true, lastFly: 'flight' as const,
  nodes: [{ t: 1300, body: 'home', vPost: new Vector3(1, 2, 3), dv: new Vector3(10, 0, -2) }], now: Date.UTC(2026, 11, 6, 12),
});

describe('saves', () => {
  it('from before the size "Test" was called "Kopernikus" still load, at that size', () => {
    const old = JSON.parse(JSON.stringify(makeSave(input()))) as Record<string, unknown>;
    old.size = 'test';
    expect(parseSave(JSON.stringify(old)).size).toBe('kopernikus');
  });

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
    // fuel comes back; saves from before the fuel have a full tank
    expect(s.fuel).toBe(1234.5);
    const noFuel = makeSave(input());
    delete noFuel.ship.fuel;
    expect(restoreShip(parseSave(JSON.stringify(noFuel)), spawnOnPad(P, FALKE)).fuel).toBe(FALKE.fuelMass);
  });

  it('hold every craft: crews, other ships, astronauts outside and the one controlled (format 5)', () => {
    const other = flying();
    other.pos.set(1, 2, 3);
    const a = newAstronaut(new Vector3(10, 20, 30), new Vector3(0, 1, 0), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0.5));
    a.pose = 'stand';
    a.jet = 77;
    const g = parseSave(JSON.stringify(makeSave({
      ...input(), shipName: 'Falke', crew: [{ name: 'Valentina', jet: 150 }], shipBody: 'glut',
      others: [{ name: 'Falke 2', body: 'home', lastFly: 'flight', crew: [], ship: other }],
      walkers: [{ name: FIRST_PILOT, body: 'home', a }], ctrl: 0,
    })));
    expect([g.v, g.shipName, g.shipBody, g.ctrl, g.noShip]).toEqual([SAVE_VERSION, 'Falke', 'glut', 0, false]);
    expect(g.crew).toEqual([{ name: 'Valentina', jet: 150 }]);
    expect(g.others!.map((o) => [o.name, o.body, o.lastFly, o.crew.length])).toEqual([['Falke 2', 'home', 'flight', 0]]);
    expect(restoreShip(g, spawnOnPad(P, FALKE), null, g.others![0].ship).pos.toArray()).toEqual([1, 2, 3]);
    const w = g.walkers![0];
    expect([w.name, w.body, w.standing, w.jet]).toEqual([FIRST_PILOT, 'home', true, 77]);
    const b = restoreWalker(w, newAstronaut(new Vector3(), new Vector3(), new Quaternion()));
    expect(b.pos.toArray()).toEqual([10, 20, 30]);
    expect(b.rot.angleTo(a.rot)).toBeLessThan(1e-9);
    // a controlled astronaut who is not there falls back to the ship
    expect(parseSave(JSON.stringify({ ...makeSave(input()), ctrl: 3 })).ctrl).toBe(-1);
    // older saves: one ship with one pilot and a full jetpack
    const old = parseSave(JSON.stringify({ ...makeSave(input()), v: 4, crew: undefined, others: undefined, walkers: undefined, ctrl: undefined, base: undefined, missing: undefined }));
    expect([old.crew, old.others, old.walkers, old.ctrl]).toEqual([[{ name: FIRST_PILOT, jet: ASTRONAUT.jetDv }], [], [], -1]);
    expect([old.base, old.missing]).toEqual([['Valentina', 'Sigmund', 'Sally'], []]);
    // the base and the missing travel along
    const m = parseSave(JSON.stringify(makeSave({ ...input(), base: ['Sally'], missing: [{ name: 'Sigmund', back: 9999 }] })));
    expect([m.base, m.missing]).toEqual([['Sally'], [{ name: 'Sigmund', back: 9999 }]]);
  });

  it('no ship at all, in the space center (format 6): the ship is only a placeholder, nobody aboard', () => {
    const g = parseSave(JSON.stringify(makeSave({ ...input(), noShip: true, crew: [{ name: 'Juri', jet: 150 }], base: ['Juri', 'Sally'] })));
    expect([g.noShip, g.crew, g.ctrl, g.base]).toEqual([true, [], -1, ['Juri', 'Sally']]);
    // older saves always had one
    expect(parseSave(JSON.stringify({ ...makeSave(input()), v: 5 })).noShip).toBe(false);
  });

  it('carry an own system, and saves without one mean the standard system (format 1)', () => {
    const own = generate({ seed: 4 }).data;
    const g = parseSave(JSON.stringify(makeSave({ ...input(), system: own })));
    expect(g.v).toBe(SAVE_VERSION);
    expect(sameSystem(g.system!, own)).toBe(true);
    const plain = parseSave(JSON.stringify(makeSave(input())));
    expect(plain.system).toBeUndefined();
    const v1 = { ...makeSave(input()), v: 1 };
    expect(parseSave(JSON.stringify(v1)).system).toBeUndefined();
    const broken = { ...makeSave(input()), system: { format: 1, bodies: 'nein' } };
    expect(() => parseSave(JSON.stringify(broken))).toThrow(/Sternsystem/);
  });

  it('compare systems by content, not by the order of their fields', () => {
    const a = standardData('gross');
    const c = { ...a, bodies: a.bodies.map((x) => Object.fromEntries(Object.entries(x).reverse())) };
    expect(sameSystem(a, c as typeof a)).toBe(true);
    expect(sameSystem(a, standardData('klein'))).toBe(false);
  });

  it('refuse what is not a save, with a message', () => {
    expect(() => parseSave('nope')).toThrow(/kein JSON/);
    expect(() => parseSave('{"a":1}')).toThrow(/kein Sternentdeckung/);
    const g = makeSave(input());
    expect(() => parseSave(JSON.stringify({ ...g, v: 99 }))).toThrow(/neueren/);
    // a save without a world is from world 1 (before the worlds were told apart), another world is refused too
    expect(() => parseSave(JSON.stringify({ ...g, world: undefined, v: 6 }))).toThrow(/Welt 1/);
    expect(() => parseSave(JSON.stringify({ ...g, world: 'welt3' }))).toThrow(/Welt 1/);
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
    mem.set(worldKey('saves.v1'), '{broken');
    expect(loadStore(st).slots).toEqual([]);
  });

  it('have a tidy file name', () => {
    expect(fileName(makeSave(input('Flug über Glühstein!')))).toBe('oliversum-flug-ueber-gluehstein-2026-12-06.json');
  });
});
