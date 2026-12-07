import { describe, expect, it } from 'vitest';
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { gruenhafen } from '../systems/standard';
import { spawnOnPad } from '../ship/flight';
import { FALKE } from '../ship/spec';
import { ChaseCamera } from './camera';

function setup(mode: 'chase' | 'normal' | 'drift') {
  const p = gruenhafen('gross');
  const s = spawnOnPad(p, FALKE);
  s.pos.setLength(s.pos.length() + 200);
  const c = new ChaseCamera();
  while (c.mode !== mode) c.cycle();
  const cam = new PerspectiveCamera();
  c.update(cam, s, p, 1 / 60, false);
  const up = s.pos.clone().normalize();
  const height = () => cam.position.dot(up);
  const settle = () => { for (let i = 0; i < 120; i++) c.update(cam, s, p, 1 / 60, true); };
  return { c, cam, s, p, up, height, settle };
}

describe('chase camera and the mouse', () => {
  for (const mode of ['chase', 'normal', 'drift'] as const) {
    it(`${mode}: mouse down moves the camera down, right moves it to the right`, () => {
      const { c, cam, height, settle, s } = setup(mode);
      settle();
      const h0 = height();
      c.look(0, 0.3);
      settle();
      expect(height()).toBeLessThan(h0 - 1);
      // right: seen from the camera, it moves to its own right
      const right = new Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
      const before = cam.position.clone();
      c.look(0.2, 0);
      settle();
      expect(cam.position.clone().sub(before).dot(right)).toBeGreaterThan(1);
      expect(s).toBeTruthy();
    });
  }

  it('the normal camera stops before the pole, the free one goes right over it', () => {
    const normal = setup('normal');
    for (let i = 0; i < 40; i++) normal.c.look(0, -0.1);
    normal.settle();
    // never quite straight overhead
    expect(normal.cam.position.clone().normalize().dot(normal.up)).toBeLessThan(0.999);
    const free = setup('drift');
    free.settle();
    // half a turn upwards: from behind, over the top, to the other side, upside down
    for (let i = 0; i < 31; i++) free.c.look(0, -0.1);
    free.settle();
    const camUp = new Vector3(0, 1, 0).applyQuaternion(free.cam.quaternion);
    expect(camUp.dot(free.up)).toBeLessThan(-0.5);
  });
});

describe('fixed camera', () => {
  it('stays where the mouse put it, relative to the ship, also while the ship turns', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    s.pos.setLength(s.pos.length() + 200);
    s.mode = 'flight';
    const c = new ChaseCamera();
    while (c.mode !== 'fixed') c.cycle();
    const cam = new PerspectiveCamera();
    c.look(1.2, 0.5);
    for (let i = 0; i < 60; i++) c.update(cam, s, p, 1 / 60, true);
    const inShip = () => cam.position.clone().applyQuaternion(s.rot.clone().invert());
    const before = inShip();
    // let go, the ship rolls and pitches: the camera keeps its place in the ship's frame
    s.rot.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.7)).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 0.4));
    for (let i = 0; i < 600; i++) c.update(cam, s, p, 1 / 60, false);
    expect(inShip().distanceTo(before)).toBeLessThan(0.01);
  });
});
