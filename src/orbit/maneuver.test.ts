import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { setTime, standardSystem } from '../systems/standard';
import { orbitFromState, period, propagate } from './kepler';
import { burnLeft, plan, setBurn, type ManeuverNode } from './maneuver';

const sys = standardSystem('gross');
setTime(sys, 0);
const home = sys.bodies[0];
const mu = home.def.gm;
const r0 = home.def.radius + 3500;
const pos = new Vector3(r0, 0, 0), vel = new Vector3(0, 0, Math.sqrt(mu / r0));
const T = period(mu, r0);
const newNode = (t: number): ManeuverNode => ({ t, body: home, vPost: new Vector3(), dv: new Vector3() });

describe('maneuver nodes', () => {
  it('stop the path at the node and go on from there with the burn', () => {
    const n = newNode(T / 4);
    // first plan with no burn, to learn the orbit at the node, then 20 m/s prograde
    let p = plan(sys, home, pos, vel, 0, null, [n]);
    setBurn(n, p.nodes[0], new Vector3(20, 0, 0));
    p = plan(sys, home, pos, vel, 0, null, [n]);
    expect(p.legs).toHaveLength(2);
    expect(p.legs[0].segments.at(-1)!.end).toBe('node');
    const at = p.nodes[0];
    expect(at.pos.length()).toBeCloseTo(r0, 0);
    expect(at.dv.x).toBeCloseTo(20, 6);
    // a prograde burn on a circle: the node becomes the periapsis, the far side rises
    const o = orbitFromState(mu, at.pos, at.node.vPost);
    expect(o.periapsis).toBeCloseTo(r0, -1);
    expect(o.apoapsis).toBeGreaterThan(r0 + 500);
  });

  it('show less left to burn as the ship burns, and none when done', () => {
    const n = newNode(T / 4);
    setBurn(n, plan(sys, home, pos, vel, 0, null, [n]).nodes[0], new Vector3(15, 0, 3));
    const left = new Vector3();
    expect(burnLeft(n, home, pos, vel, 0, left)!.length()).toBeCloseTo(Math.hypot(15, 3), 4);
    // fly to the node, burn half
    const p = new Vector3(), v = new Vector3();
    propagate(mu, pos, vel, T / 4, p, v);
    const half = burnLeft(n, home, p, v, T / 4, new Vector3())!.multiplyScalar(0.5);
    v.add(half);
    expect(burnLeft(n, home, p, v, T / 4, left)!.length()).toBeCloseTo(Math.hypot(15, 3) / 2, 4);
    v.add(half);
    expect(burnLeft(n, home, p, v, T / 4, left)!.length()).toBeLessThan(1e-6);
    // and a plan from there sees the node as done, behind the ship
    propagate(mu, p, v, 1, p, v);
    const after = plan(sys, home, p, v, T / 4 + 1, null, [n]);
    expect(after.nodes[0].dv.length()).toBeLessThan(0.01);
  });

  it('chain: a second node plans on the path after the first', () => {
    const a = newNode(T / 4), b = newNode(T / 4 + T * 0.6);
    let p = plan(sys, home, pos, vel, 0, null, [a, b]);
    setBurn(a, p.nodes[0], new Vector3(25, 0, 0));
    p = plan(sys, home, pos, vel, 0, null, [a, b]);
    // b now sits on the raised orbit, at its far side
    expect(p.legs).toHaveLength(3);
    expect(p.nodes[1].pos.length()).toBeGreaterThan(r0 + 300);
  });
});
