// Flying without the flight aid (3.3): the stick puts flaps on the surfaces, the air does the rest.
import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { standardSystem } from '../systems/standard';
import { noControls, spawnOnPad, step } from './flight';
import { FALKE } from './spec';

const DT = 1 / 120;
const p = standardSystem('welt2').bodies[0].def;
const deg = 180 / Math.PI;

function ship(height: number, speed: number) {
  const s = spawnOnPad(p, FALKE);
  s.pos.setLength(s.pos.length() + height);
  s.mode = 'flight';
  s.asleep = false;
  s.gearContact.fill(false);
  s.nacelle = 0;
  s.vel.add(new Vector3(0, 0, speed).applyQuaternion(s.rot));
  return s;
}

/** flies for secs with the stick and throttle given; returns the largest angle of attack and spin per axis */
function fly(s: ReturnType<typeof ship>, secs: number, turn: [number, number, number], throttle = 0) {
  const c = noControls();
  c.turn.set(...turn);
  c.throttle = throttle;
  let aoa = 0;
  const spin = new Vector3(), w = new Vector3();
  for (let i = 0; i < secs / DT; i++) {
    step(s, c, p, FALKE, DT, [], { assist: false, infiniteFuel: true });
    aoa = Math.max(aoa, Math.abs(s.aoa));
    w.copy(s.spin).applyQuaternion(s.rot.clone().invert());
    for (const k of ['x', 'y', 'z'] as const) if (Math.abs(w[k]) > Math.abs(spin[k])) spin[k] = w[k];
  }
  return { aoa: aoa * deg, spin };
}

const measure = (turn: [number, number, number], speed: number, secs: number) => fly(ship(1500, speed), secs, turn);

describe('flying without the flight aid', () => {
  it('each stick axis turns the right way, at cruise speed hard enough and not wildly', () => {
    for (const speed of [60, 120]) {
      // nose up is −x, right is −y, roll right is +z (ship frame)
      const pitch = measure([1, 0, 0], speed, 1).spin.x;
      const yaw = measure([0, 1, 0], speed, 1).spin.y;
      const roll = measure([0, 0, 1], speed, 1).spin.z;
      expect(pitch).toBeLessThan(-0.3);
      expect(yaw).toBeLessThan(-0.1);
      expect(roll).toBeGreaterThan(0.5);
      expect(Math.abs(pitch)).toBeLessThan(2.5);
      expect(roll).toBeLessThan(4);
    }
  });

  it('full back stick reaches the stall when slow and about 7 g when fast, and costs no fuel', () => {
    for (const speed of [45, 90, 150]) {
      const s = ship(speed > 45 ? 300 : 2500, speed);
      const fuel = s.fuel;
      let g = 0;
      const c = noControls();
      c.turn.x = 1;
      let aoa = 0;
      for (let i = 0; i < 1.5 / DT; i++) {
        step(s, c, p, FALKE, DT, [], { assist: false, infiniteFuel: true });
        g = Math.max(g, s.lift / 9.807);
        aoa = Math.max(aoa, Math.abs(s.aoa) * deg);
      }
      expect(aoa).toBeLessThan(30);
      if (speed === 45) expect(aoa).toBeGreaterThan(11);
      else {
        expect(g).toBeGreaterThan(3.5);
        expect(g).toBeLessThan(9.5);
      }
      expect(s.fuel).toBe(fuel);
    }
  });

  it('with the stick let go the spin dies out by itself', () => {
    const s = ship(2000, 90);
    fly(s, 1, [0, 0, 1]);
    fly(s, 2, [0, 0, 0]);
    expect(s.spin.length()).toBeLessThan(0.15);
  });

  it('hands off with engine off it glides and does not dive', () => {
    const s = ship(3000, 60);
    fly(s, 30, [0, 0, 0]);
    const path = Math.asin(s.vel.dot(s.pos.clone().normalize()) / s.vel.length()) * deg;
    expect(s.vel.length()).toBeGreaterThan(30);
    expect(s.vel.length()).toBeLessThan(80);
    expect(path).toBeGreaterThan(-20);
  });

  it('rolls off the pad and climbs away on a key alone', () => {
    const s = spawnOnPad(p, FALKE);
    s.mode = 'flight';
    s.asleep = false;
    const c = noControls();
    c.throttle = 1;
    for (let t = 0; t < 30 && s.altitude < 60; t += DT) {
      // with a key, so all or nothing: pull while the nose is low, let go when it is up
      const up = s.pos.clone().normalize();
      const nose = Math.asin(new Vector3(0, 0, 1).applyQuaternion(s.rot).dot(up)) * deg;
      c.turn.x = s.vel.length() > 25 && nose < 12 ? 1 : 0;
      step(s, c, p, FALKE, DT, [], { assist: false });
    }
    expect(s.altitude).toBeGreaterThan(60);
    expect(s.hull).toBe(3);
  });

  it('pulled at speed on the ground the nose comes up: the elevons push the tail down behind the wheels', () => {
    const s = spawnOnPad(p, FALKE);
    s.mode = 'flight';
    s.asleep = false;
    s.gearContact.fill(true);
    s.vel.add(new Vector3(0, 0, 50).applyQuaternion(s.rot));
    fly(s, 2, [1, 0, 0], 1);
    const nose = Math.asin(new Vector3(0, 0, 1).applyQuaternion(s.rot).dot(s.pos.clone().normalize())) * deg;
    expect(nose).toBeGreaterThan(5);
  });

  it('with the aid on, the flaps are left alone', () => {
    const s = ship(1500, 90);
    const c = noControls();
    c.turn.x = 1;
    step(s, c, p, FALKE, DT);
    expect(s.manual).toBe(false);
    expect(s.stick!.length()).toBe(0);
  });
});
