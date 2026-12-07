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
