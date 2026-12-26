// Roadmap 3.2: with the stick let go the Falke keeps a speed instead of diving.
import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { standardSystem } from '../systems/standard';
import { noControls, spawnOnPad, step } from './flight';
import { FALKE } from './spec';
import { GLIDE_ANGLE, heldPath, trimAngle } from './trim';

const P = standardSystem('welt2').bodies[0].def;

/** let go at 2 500 m, flying at speed with the nose pitched; flight path (°) and speed (m/s) from 10 s to 90 s */
function handsOff(throttle: number, speed: number, pitch = 0) {
  const s = spawnOnPad(P, FALKE);
  s.mode = 'flight';
  s.asleep = false;
  s.pos.setLength(s.pos.length() + 2500);
  s.gearContact.fill(false);
  s.nacelle = 0;
  s.rot.multiply(s.rot.clone().setFromAxisAngle(new Vector3(1, 0, 0), (-pitch * Math.PI) / 180));
  s.vel.addScaledVector(new Vector3(0, 0, speed).applyQuaternion(s.rot), 1);
  const path: number[] = [], speeds: number[] = [];
  for (let i = 0; i <= 120 * 90; i++) {
    const c = noControls();
    c.throttle = throttle;
    step(s, c, P, FALKE, 1 / 120, [], { time: i / 120 });
    if (i >= 120 * 10 && i % 120 === 0) {
      path.push(Math.asin(s.airVel.clone().normalize().dot(s.pos.clone().normalize())) * (180 / Math.PI));
      speeds.push(s.airVel.length());
    }
  }
  return { s, path, speeds };
}

describe('Trimmung', () => {
  it('engine off: it flies out level and settles into a gentle glide, around one speed', () => {
    const { s, path, speeds } = handsOff(0, 100);
    expect(s.hull).toBe(3);
    const late = speeds.slice(-30);
    expect(Math.min(...late)).toBeGreaterThan(38);
    expect(Math.max(...late)).toBeLessThan(55);
    expect(Math.min(...path)).toBeGreaterThan(-12);
  });

  it('with thrust it flies level and the speed stays where engine and drag meet', () => {
    for (const [throttle, lo, hi] of [[0.5, 125, 155], [1, 170, 200]]) {
      const { path, speeds } = handsOff(throttle, 100);
      const late = speeds.slice(-30);
      expect(Math.min(...late)).toBeGreaterThan(lo);
      expect(Math.max(...late)).toBeLessThan(hi);
      expect(Math.max(...late) - Math.min(...late)).toBeLessThan(3);
      expect(Math.max(...path.map(Math.abs))).toBeLessThan(2);
    }
  });

  it('let go in a dive, it pulls out instead of going on down', () => {
    const { s, path } = handsOff(0, 100, -50);
    expect(s.hull).toBe(3);
    expect(Math.min(...path.slice(10))).toBeGreaterThan(-15);
  });

  it('let go in a climb with full thrust, it keeps climbing', () => {
    const { path } = handsOff(1, 120, 20);
    expect(Math.min(...path)).toBeGreaterThan(12);
    expect(Math.max(...path)).toBeLessThan(31);
  });

  it('never asks for more than the glide angle, holds no dive, and lets go on its back', () => {
    const i = { slope: 100, weight: 9.8, climb: 0, held: 0, upright: 1 };
    expect(trimAngle(i)).toBeCloseTo(0.098, 3);
    expect(trimAngle({ ...i, slope: 10 })).toBe(GLIDE_ANGLE);
    expect(trimAngle({ ...i, upright: -1 })).toBe(0);
    expect(heldPath(-0.5)).toBe(0);
    expect(heldPath(0.3)).toBe(0.3);
  });
});
