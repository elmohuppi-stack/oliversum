import { Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { aero, machDrag, newAeroResult } from './aero';
import { FALKE } from './spec';

const A = FALKE.aero;
const level = new Quaternion(); // nose +Z, wings level, up +Y
/** velocity along the nose, tilted so the air comes from below by alpha */
const flow = (speed: number, alpha: number) => new Vector3(0, -Math.sin(alpha), Math.cos(alpha)).multiplyScalar(speed);

describe('aerodynamics', () => {
  it('carries the ship in level flight at about 100 m/s and a few degrees', () => {
    const r = aero(A, flow(100, (5 * Math.PI) / 180), level, new Vector3(), 1, newAeroResult());
    expect(r.force.y).toBeGreaterThan(8);
    expect(r.force.y).toBeLessThan(11);
    // much less drag than lift
    expect(-r.force.z).toBeLessThan(r.force.y / 4);
    expect(r.stalled).toBe(false);
  });

  it('stalls when the angle is too steep: less lift, more drag', () => {
    const ok = aero(A, flow(80, 0.25), level, new Vector3(), 1, newAeroResult());
    const lift = ok.lift;
    const st = aero(A, flow(80, 0.4), level, new Vector3(), 1, newAeroResult());
    expect(st.stalled).toBe(true);
    expect(st.lift).toBeLessThan(lift * 0.7);
  });

  it('a slim nose and a broad belly: falling belly first is slow, nose first fast', () => {
    const terminal = (dir: Vector3) => {
      // speed where drag equals gravity 9 m/s²
      let v = 1;
      while (aero(A, dir.clone().multiplyScalar(v), level, new Vector3(), 1, newAeroResult()).force.length() < 9) v += 1;
      return v;
    };
    expect(terminal(new Vector3(0, -1, 0))).toBeLessThan(80);
    expect(terminal(new Vector3(0, 0, 1))).toBeGreaterThan(300);
  });

  it('faster than sound the air pulls harder: the drag rise around Mach 1', () => {
    // sound at the ground of Grünhafen is about 120 m/s: 240 m/s is Mach 2; straight into the nose there is only drag
    const drag = (speed: number, sound: number) => aero(A, flow(speed, 0), level, new Vector3(), 1, newAeroResult(), 0, sound).force.z;
    // below Mach 0.85 nothing changes
    expect(drag(90, 120)).toBeCloseTo(drag(90, 0), 6);
    // at Mach 2 a quarter more drag than without the Mach effects
    expect(drag(240, 120) / drag(240, 0)).toBeCloseTo(machDrag(2), 3);
    expect(machDrag(2)).toBeGreaterThan(1.2);
    // the worst is right at Mach 1
    expect(machDrag(1)).toBeGreaterThan(machDrag(0.95));
    expect(machDrag(1)).toBeGreaterThan(machDrag(1.1));
    expect(machDrag(0.5)).toBe(1);
  });

  it('turns the nose into the wind and damps the spin', () => {
    // air from below: the nose goes down (positive pitch in the ship frame is nose down)
    const r = aero(A, flow(100, 0.1), level, new Vector3(), 1, newAeroResult());
    expect(r.torque.x).toBeGreaterThan(0);
    // moving left (+X): yaw left
    const y = aero(A, new Vector3(20, 0, 100), level, new Vector3(), 1, newAeroResult());
    expect(y.torque.y).toBeGreaterThan(0);
    const d = aero(A, flow(100, 0), level, new Vector3(0, 0, 1), 1, newAeroResult());
    expect(d.torque.z).toBeLessThan(0);
  });

  it('does nothing without air', () => {
    const r = aero(A, flow(300, 0.1), level, new Vector3(), 0, newAeroResult());
    expect(r.force.length()).toBe(0);
  });
});
