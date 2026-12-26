// The engines swivel in half a second per half turn, also in hover, and carry the outer wings with them:
// lift, drag, hull and inertia change with the swivel.
import { describe, expect, it } from 'vitest';
import { Quaternion, Vector3 } from 'three';
import { gruenhafen } from '../systems/standard';
import { aero, newAeroResult } from './aero';
import { angleDiff, noControls, spawnOnPad, step } from './flight';
import { shapeOf } from './shape';
import { FALKE } from './spec';

const DT = 1 / 120;

describe('swivel', () => {
  it('switching from flight to hover, the engines need a moment to point down; until then the ship sinks', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    s.pos.setLength(s.pos.length() + 300);
    s.mode = 'hover';
    s.asleep = false;
    s.gearContact.fill(false);
    s.nacelle = 0;
    s.rcsOn = false;
    const c = noControls();
    const lift = () => s.thrust.clone().applyQuaternion(s.rot.clone().invert()).y;
    step(s, c, p, FALKE, DT);
    expect(lift()).toBeLessThan(1);
    for (let i = 0; i < 0.3 / DT; i++) step(s, c, p, FALKE, DT);
    expect(Math.abs(angleDiff(s.nacelle, Math.PI / 2))).toBeLessThan(0.15);
    expect(lift()).toBeGreaterThan(5);
  });

  it('half a turn takes half a second', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    s.pos.set(0, 1e7, 0);
    s.mode = 'flight';
    s.asleep = false;
    s.nacelle = 0;
    const c = noControls();
    c.throttle = -1;
    for (let i = 0; i < 0.5 / DT + 1; i++) step(s, c, { ...p, soi: 1 }, FALKE, DT, [], { infiniteFuel: true });
    expect(Math.abs(angleDiff(s.nacelle, Math.PI))).toBeLessThan(0.01);
  });

  it('outer wings turned upright lose most of their lift and brake like a wall', () => {
    const rot = new Quaternion();
    // flying forward, nose 0.1 rad up: the air comes a little from below
    const vel = new Vector3(0, -Math.sin(0.1), Math.cos(0.1)).multiplyScalar(100);
    const flat = aero(FALKE.aero, vel, rot, new Vector3(), 1, newAeroResult(), 0);
    const flatLift = flat.lift, flatDrag = -flat.force.dot(vel) / 100;
    const up = aero(FALKE.aero, vel, rot, new Vector3(), 1, newAeroResult(), Math.PI / 2);
    // what is left: the inner wings, and a little from the plates standing almost square to the air
    const outer = FALKE.aero.frame!.surfaces.filter((f) => f.swivels).reduce((sum, f) => sum + f.area, 0);
    expect(up.lift / flatLift).toBeGreaterThan(1 - outer - 0.1);
    expect(up.lift / flatLift).toBeLessThan(0.8);
    expect(-up.force.dot(vel) / 100).toBeGreaterThan(flatDrag * 3);
  });

  it('the hull and the boxes of the outer wings turn with the engines, and some inertia moves to the roll axis', () => {
    const a = { nacelle: 0 }, b = { nacelle: Math.PI / 2 };
    const sa = shapeOf(a, FALKE), sb = shapeOf(b, FALKE);
    const n = FALKE.hullPoints.length;
    // the outer wing tip
    expect(sa.hullPoints[n].y).toBeCloseTo(-0.15, 5);
    expect(sb.hullPoints[n].y).toBeLessThan(-0.8);
    // the nozzle hangs down, upright boxes are tall
    expect(sb.hullPoints[n + 6].y).toBeCloseTo(0.1 - 2.3, 5);
    expect(sb.boxes[FALKE.boxes.length].half.y).toBeCloseTo(1.9, 5);
    expect(sb.inertia.y).toBeLessThan(sa.inertia.y);
    expect(sb.inertia.z).toBeGreaterThan(sa.inertia.z);
    // each ship its own shape; it follows the swivel
    expect(sa).not.toBe(sb);
    a.nacelle = Math.PI / 2;
    expect(shapeOf(a, FALKE).hullPoints[n].y).toBeCloseTo(sb.hullPoints[n].y, 5);
  });

  it('a landed ship with the engines down stands on its gear, not on its wings', () => {
    const p = gruenhafen('gross');
    const s = spawnOnPad(p, FALKE);
    const sh = shapeOf(s, FALKE);
    const lowest = Math.min(...sh.hullPoints.map((h) => h.y));
    const feet = Math.min(...FALKE.gearPoints.map((g) => g.y));
    expect(lowest).toBeGreaterThan(feet + 0.3);
  });
});
