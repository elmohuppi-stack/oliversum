import { describe, expect, it } from 'vitest';
import { noControls } from '../ship/flight';
import { DEFAULT_BINDINGS, normalizeCode } from './bindings';
import { modeRequest, readControls } from './controls';

const keys = (...codes: string[]) => (c: string) => codes.includes(c);

describe('default keys', () => {
  it('hover: WASD moves, Shift/Ctrl up and down', () => {
    const c = readControls('hover', keys('KeyW', 'KeyD', 'ControlLeft'), DEFAULT_BINDINGS, null, false, noControls());
    expect(c.move.toArray()).toEqual([1, -1, 1]);
    expect(c.throttle).toBe(0);
  });

  it('flight: W nose down, A yaw left, E roll right; Shift leaves the throttle to its level', () => {
    const c = readControls('flight', keys('ShiftLeft', 'KeyW', 'KeyA', 'KeyE'), DEFAULT_BINDINGS, null, false, noControls());
    expect(c.throttle).toBe(0);
    expect(c.turn.toArray()).toEqual([-1, -1, 1]);
    expect(c.move.length()).toBe(0);
  });

  it('full control: WASDQE turn, IJKLUO move', () => {
    const c = readControls('full', keys('KeyS', 'KeyQ', 'KeyI', 'KeyJ', 'KeyU'), DEFAULT_BINDINGS, null, false, noControls());
    expect(c.turn.toArray()).toEqual([1, 0, -1]);
    expect(c.move.toArray()).toEqual([-1, 1, 1]);
  });

  it('mouse stick in flight: pull back raises the nose, sideways rolls; invert flips pitch', () => {
    const c = readControls('flight', keys(), DEFAULT_BINDINGS, { x: 0.5, y: 1 }, false, noControls());
    expect(c.turn.x).toBeCloseTo(1);
    expect(c.turn.z).toBeGreaterThan(0.4);
    const inv = readControls('flight', keys(), DEFAULT_BINDINGS, { x: 0, y: 1 }, true, noControls());
    expect(inv.turn.x).toBeCloseTo(-1);
  });

  it('right-hand modifier keys count as the left ones, arrows stay', () => {
    expect(normalizeCode('ShiftRight')).toBe('ShiftLeft');
    expect(normalizeCode('ControlRight')).toBe('ControlLeft');
    expect(normalizeCode('ArrowRight')).toBe('ArrowRight');
  });
});

describe('mode keys', () => {
  it('space: landed → flight (rolling), hover → flight → hover', () => {
    expect(modeRequest('landed', true, false, 'hover')).toBe('flight');
    expect(modeRequest('hover', true, false, 'hover')).toBe('flight');
    expect(modeRequest('flight', true, false, 'flight')).toBe('hover');
  });
  it('V toggles full control and goes back to the mode before', () => {
    expect(modeRequest('flight', false, true, 'flight')).toBe('full');
    expect(modeRequest('full', false, true, 'flight')).toBe('flight');
  });
});

describe('mouse stick, turned round as the player chooses', () => {
  const stick = { x: 0.5, y: 0.5 };
  it('rolls right with the mouse to the right, pulled back raises the nose', () => {
    const c = readControls('flight', keys(), DEFAULT_BINDINGS, stick, false, noControls());
    expect(c.turn.z).toBeGreaterThan(0);
    expect(c.turn.x).toBeGreaterThan(0);
  });
  it('sideways and up-down can each be turned round on its own', () => {
    const x = readControls('flight', keys(), DEFAULT_BINDINGS, stick, false, noControls(), true);
    expect(x.turn.z).toBeLessThan(0);
    expect(x.turn.x).toBeGreaterThan(0);
    const y = readControls('flight', keys(), DEFAULT_BINDINGS, stick, true, noControls());
    expect(y.turn.z).toBeGreaterThan(0);
    expect(y.turn.x).toBeLessThan(0);
  });
  it('in hover the sideways stick turns the ship, also turned round', () => {
    expect(readControls('hover', keys(), DEFAULT_BINDINGS, stick, false, noControls()).turn.y).toBeGreaterThan(0);
    expect(readControls('hover', keys(), DEFAULT_BINDINGS, stick, false, noControls(), true).turn.y).toBeLessThan(0);
  });
});

describe('touch sticks', () => {
  const t = (lx: number, ly: number, rx: number, ry: number) => ({ left: { x: lx, y: ly }, right: { x: rx, y: ry } });
  const read = (mode: 'hover' | 'flight' | 'full', s: ReturnType<typeof t>, invert = false) =>
    readControls(mode, keys(), DEFAULT_BINDINGS, null, invert, noControls(), false, s);

  it('hover like a drone: left turns and climbs, right moves sideways and forward', () => {
    const c = read('hover', t(1, -1, 1, -1));
    expect(c.turn.y).toBe(1);
    expect(c.move.toArray()).toEqual([1, 1, 1]);
    // a little off the middle is nothing (dead zone)
    expect(read('hover', t(0.03, 0.03, 0.03, 0.03)).move.length()).toBe(0);
  });

  it('flight: right is the pilot stick (pulled back = nose up, right = roll right), left yaws', () => {
    const c = read('flight', t(-1, 0, 1, 1));
    expect([c.turn.x, c.turn.y, c.turn.z]).toEqual([1, -1, 1]);
    expect(read('flight', t(0, 0, 0, 1), true).turn.x).toBe(-1);
  });

  it('full control: right pitches and rolls, left yaws and moves forward (all three turns on the sticks)', () => {
    const c = read('full', t(1, -1, 1, -1));
    expect([c.turn.x, c.turn.y, c.turn.z]).toEqual([-1, 1, 1]);
    expect([c.move.x, c.move.z]).toEqual([0, 1]);
  });
});
