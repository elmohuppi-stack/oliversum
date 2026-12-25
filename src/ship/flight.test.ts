import { Vector3 } from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { orbitFromState, period } from '../orbit/kepler';
import { gravityAt } from '../physics/gravity';
import { groundNormal, groundRadius } from '../physics/ground';
import { gruenhafen } from '../systems/standard';
import { angDist } from '../world/noise';
import type { PlanetDef } from '../world/types';
import { basisQuat, noControls, spawnOnPad, step, tangent, type Controls, type ShipEvent, type ShipState } from './flight';
import { FALKE } from './spec';

const DT = 1 / 120;
let P: PlanetDef;
beforeAll(() => {
  P = gruenhafen();
});

function run(s: ShipState, seconds: number, setup?: (c: Controls, t: number) => void, watch?: (s: ShipState) => void): ShipEvent[] {
  const all: ShipEvent[] = [];
  for (let t = 0; t < seconds; t += DT) {
    const c = noControls();
    setup?.(c, t);
    all.push(...step(s, c, P, FALKE, DT));
    watch?.(s);
  }
  return all;
}

/** ship in the given mode, level and still, at a height over the ground in direction d (default: the pad) */
function placed(height: number, mode: ShipState['mode'] = 'hover', d?: Vector3): ShipState {
  const s = spawnOnPad(P, FALKE);
  const up = d ? d.clone().normalize() : s.pos.clone().normalize();
  s.pos.copy(up).multiplyScalar(groundRadius(P, up) + FALKE.groundOffset + height);
  tangent(s.heading.set(0, 1, 0), up);
  basisQuat(up, s.heading, s.rot);
  s.mode = mode;
  s.asleep = false;
  s.gearDown = false;
  s.gearContact.fill(false);
  s.touching = false;
  return s;
}

const heightOverGround = (s: ShipState) => s.pos.length() - groundRadius(P, s.pos.clone().normalize()) - FALKE.groundOffset;
const tiltOf = (s: ShipState) => new Vector3(0, 1, 0).applyQuaternion(s.rot).angleTo(s.pos.clone().normalize());

describe('planet and gravity', () => {
  it('has the surface gravity from the plan', () => {
    const g = gravityAt(P, new Vector3(0, P.radius, 0));
    expect(g.length()).toBeCloseTo(9.81, 6);
    expect(g.y).toBeLessThan(0);
  });

  it('has a flat landing pad on land', () => {
    const d = new Vector3(P.pad.x, P.pad.y, P.pad.z);
    expect(P.height(d)).toBeCloseTo(P.padHeight, 6);
    expect(groundRadius(P, d)).toBeCloseTo(P.radius + P.padHeight + P.padTop, 6);
    expect(groundNormal(P, d).dot(d)).toBeGreaterThan(0.999);
  });

  it('the sea is not ground: under water the ground is the sea floor', () => {
    const d = seaSpot(-30);
    expect(groundRadius(P, d)).toBeCloseTo(P.radius + P.height(d), 6);
    expect(groundRadius(P, d)).toBeLessThan(P.radius - 30);
  });
});

/** a direction where the sea is deeper than `depth` (negative metres) */
function seaSpot(depth: number): Vector3 {
  for (let i = 0; i < 20000; i++) {
    const d = new Vector3(Math.sin(i * 1.7), Math.cos(i * 0.9), Math.sin(i * 0.37)).normalize();
    if (P.height(d) < depth) return d;
  }
  throw new Error('no sea that deep');
}

describe('water', () => {
  it('a hovering ship sinks into the water instead of standing on it, braked hard', () => {
    const d = seaSpot(-60);
    const s = placed(0, 'flight', d);
    s.pos.copy(d).multiplyScalar(P.radius + 3);
    s.vel.copy(d).multiplyScalar(-10);
    const ev = run(s, 3);
    expect(s.pos.length()).toBeLessThan(P.radius - 3);
    expect(s.wet).toBe(1);
    expect(ev.some((e) => e.type === 'splash')).toBe(true);
    expect(s.hull).toBe(3);
    // sinks slowly: gravity against the water drag
    expect(-s.vel.dot(d)).toBeLessThan(FALKE.waterHitSpeed / 2);
  });

  it('brakes much harder than the air', () => {
    const d = seaSpot(-60);
    const inWater = placed(0, 'flight', d);
    inWater.pos.copy(d).multiplyScalar(P.radius - 20);
    const inAir = placed(300, 'flight');
    for (const s of [inWater, inAir]) s.vel.copy(s.heading).multiplyScalar(30);
    run(inWater, 1);
    run(inAir, 1);
    const hw = inWater.vel.dot(inWater.heading), ha = inAir.vel.dot(inAir.heading);
    expect(ha).toBeGreaterThan(28);
    expect(hw).toBeLessThan(5);
  });

  it('hitting the water fast hurts, very fast destroys', () => {
    for (const [speed, type] of [[20, 'hit'], [50, 'destroyed']] as const) {
      const d = seaSpot(-60);
      const s = placed(0, 'flight', d);
      s.pos.copy(d).multiplyScalar(P.radius + 4);
      s.vel.copy(d).multiplyScalar(-speed);
      const ev = run(s, 0.5);
      expect(ev.some((e) => e.type === type && e.cause === 'water')).toBe(true);
    }
  });
});

describe('landed', () => {
  it('stays put on the pad', () => {
    const s = spawnOnPad(P, FALKE);
    const start = s.pos.clone();
    const ev = run(s, 5);
    expect(ev).toEqual([]);
    expect(s.mode).toBe('landed');
    expect(s.pos.distanceTo(start)).toBeLessThan(0.05);
  });

  it('takes off in hover mode and climbs a little by itself', () => {
    const s = spawnOnPad(P, FALKE);
    const ev = run(s, 3, (c, t) => (c.request = t === 0 ? 'hover' : null));
    expect(ev.map((e) => e.type)).toContain('takeoff');
    expect(s.mode).toBe('hover');
    expect(heightOverGround(s)).toBeGreaterThan(2);
  });
});

describe('hover', () => {
  it('holds its height without input', () => {
    const s = placed(50);
    run(s, 10);
    expect(Math.abs(heightOverGround(s) - 50)).toBeLessThan(1);
    expect(s.vel.length()).toBeLessThan(0.1);
    expect(tiltOf(s)).toBeLessThan(0.02);
  });

  it('climbs with up', () => {
    const s = placed(20);
    run(s, 3, (c) => (c.move.y = 1));
    expect(heightOverGround(s)).toBeGreaterThan(50);
  });

  it('moves forward along the heading and tilts into it', () => {
    const s = placed(60);
    const start = s.pos.clone();
    const heading = s.heading.clone();
    let maxTilt = 0;
    run(s, 3, (c) => (c.move.z = 1), (st) => (maxTilt = Math.max(maxTilt, tiltOf(st))));
    expect(maxTilt).toBeGreaterThan(0.2);
    expect(maxTilt).toBeLessThan(FALKE.maxTilt + 0.15);
    expect(s.pos.clone().sub(start).dot(heading)).toBeGreaterThan(25);
  });

  it('turns with yaw input', () => {
    const s = placed(40);
    const h0 = s.heading.clone();
    run(s, 2, (c) => (c.turn.y = 1));
    expect(s.heading.angleTo(h0)).toBeGreaterThan(1);
    const fwd = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    expect(fwd.angleTo(h0)).toBeGreaterThan(0.8);
  });

  it('lands softly when sinking, rocks a little on the springs, comes to rest, takes no damage', () => {
    const s = placed(40);
    let maxSpin = 0, landedAt = -1, t = 0;
    const ev = run(
      s,
      30,
      (c) => {
        if (s.mode === 'hover') c.move.y = -1;
      },
      (st) => {
        t += DT;
        if (st.mode === 'landed' && landedAt < 0) landedAt = t;
        if (landedAt > 0) maxSpin = Math.max(maxSpin, st.spin.length());
      },
    );
    expect(s.mode).toBe('landed');
    expect(s.asleep).toBe(true);
    expect(s.hull).toBe(3);
    expect(ev.some((e) => e.type === 'hit')).toBe(false);
    expect(Math.abs(heightOverGround(s))).toBeLessThan(0.3);
    expect(maxSpin).toBeGreaterThan(0);
  });

  it('lands unevenly on a slope: the ship rocks, then rests tilted with the ground', () => {
    // a land spot away from the pad with a moderate slope
    let spot: Vector3 | null = null;
    for (let i = 0; i < 20000 && !spot; i++) {
      const d = new Vector3(Math.sin(i * 1.3) * 0.9, Math.cos(i * 0.7), Math.sin(i * 0.31 + 1)).normalize();
      const h = P.height(d);
      if (h < 3 || h > 25 || angDist(d, P.pad, P.radius) < 80) continue;
      const slope = groundNormal(P, d).angleTo(d);
      if (slope > 0.12 && slope < 0.22) spot = d;
    }
    expect(spot).not.toBeNull();
    const s = placed(6, 'hover', spot!);
    let maxSpin = 0;
    run(s, 25, (c) => { if (s.mode === 'hover') c.move.y = -1; }, (st) => { if (st.mode === 'landed') maxSpin = Math.max(maxSpin, st.spin.length()); });
    expect(s.mode).toBe('landed');
    expect(maxSpin).toBeGreaterThan(0.02);
    expect(s.hull).toBe(3);
    // resting on the slope, not level with the horizon
    expect(tiltOf(s)).toBeGreaterThan(0.05);
  });
});

describe('flight', () => {
  it('a free fall from 10 m costs hull', () => {
    const s = placed(10, 'flight');
    const ev = run(s, 4);
    expect(ev.filter((e) => e.type === 'hit').length).toBeGreaterThanOrEqual(1);
    expect(s.hull).toBeLessThan(3);
    expect(s.hull).toBeGreaterThan(0);
  });

  it('a free fall from 200 m (about 60 m/s) destroys the ship at once', () => {
    const s = placed(200, 'flight');
    const ev = run(s, 10);
    const d = ev.find((e) => e.type === 'destroyed');
    expect(d && d.type === 'destroyed' && d.speed).toBeGreaterThan(FALKE.destroySpeed);
    expect(ev.filter((e) => e.type === 'destroyed').length).toBe(1);
    expect(s.hull).toBe(0);
  });

  it('a crash at speed sends the ship tumbling', () => {
    const s = placed(4, 'flight');
    s.vel.copy(s.heading).multiplyScalar(35).addScaledVector(s.pos.clone().normalize(), -12);
    // nose down a bit, so it digs in
    let maxSpin = 0;
    const ev = run(s, 2, undefined, (st) => (maxSpin = Math.max(maxSpin, st.spin.length())));
    expect(ev.some((e) => e.type === 'hit')).toBe(true);
    expect(maxSpin).toBeGreaterThan(0.5);
  });

  // above the air, so the wind does not turn the ship as well
  it('pitch input turns the nose, and the spin stops after release', () => {
    const s = placed(3000, 'flight');
    const fwd0 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    run(s, 1, (c) => (c.turn.x = 1));
    const fwd1 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    expect(fwd1.dot(s.pos.clone().normalize())).toBeGreaterThan(fwd0.dot(s.pos.clone().normalize()) + 0.3);
    run(s, 2);
    expect(s.spin.length()).toBeLessThan(0.01);
  });

  it('the main engine pushes forward', () => {
    const s = placed(150, 'flight');
    const fwd = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    run(s, 2, (c) => (c.throttle = 1));
    expect(s.vel.dot(fwd)).toBeGreaterThan(35);
  });

  it('a circular orbit stays within 1 % for one period', () => {
    const r = 5600;
    const s = placed(0, 'flight');
    const up = s.pos.clone().normalize();
    s.pos.copy(up).multiplyScalar(r);
    s.vel.copy(s.heading).multiplyScalar(Math.sqrt(P.gm / r));
    const T = period(P.gm, r);
    let minR = Infinity, maxR = 0;
    for (let t = 0; t < T; t += DT) {
      step(s, noControls(), P, FALKE, DT);
      const rr = s.pos.length();
      minR = Math.min(minR, rr);
      maxR = Math.max(maxR, rr);
    }
    expect(minR).toBeGreaterThan(r * 0.99);
    expect(maxR).toBeLessThan(r * 1.01);
    expect(s.pos.distanceTo(up.multiplyScalar(r))).toBeLessThan(r * 0.02);
  });

  it('brake stops the ship', () => {
    // high up, where gravity is weaker than the manoeuvring thrusters
    const s = placed(3000, 'flight');
    s.vel.copy(s.heading).multiplyScalar(30);
    run(s, 6, (c) => (c.match = true));
    expect(s.vel.length()).toBeLessThan(2);
  });
});

describe('brake while hovering', () => {
  it('stops the drift but lets the ship sink on and land', () => {
    const s = placed(40, 'hover');
    s.vel.copy(s.heading).multiplyScalar(12);
    run(s, 4, (c) => { c.match = true; c.move.y = -1; });
    const u = s.pos.clone().normalize(), down = -s.vel.dot(u);
    expect(down).toBeGreaterThan(1);
    expect(s.vel.clone().addScaledVector(u, down).length()).toBeLessThan(1);
    run(s, 25, (c) => { c.match = true; c.move.y = -1; });
    expect(s.mode).toBe('landed');
  });

  it('alone it holds the height', () => {
    const s = placed(40, 'hover'), r = s.pos.length();
    s.vel.copy(s.heading).multiplyScalar(12);
    run(s, 5, (c) => (c.match = true));
    expect(s.vel.length()).toBeLessThan(1);
    expect(Math.abs(s.pos.length() - r)).toBeLessThan(3);
  });
});

describe('wheels', () => {
  /** on the pad, rolling in flight mode */
  const rolling = () => {
    const s = spawnOnPad(P, FALKE);
    run(s, 0.5, (c, t) => (c.request = t === 0 ? 'flight' : null));
    expect(s.mode).toBe('flight');
    return s;
  };

  it('roll forward under thrust and grip sideways', () => {
    const s = rolling();
    const fwd = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    const ev = run(s, 3, (c) => (c.throttle = 0.3));
    const up = s.pos.clone().normalize();
    expect(s.vel.dot(fwd)).toBeGreaterThan(12);
    expect(Math.abs(s.vel.dot(up))).toBeLessThan(1);
    const side = s.vel.clone().addScaledVector(fwd, -s.vel.dot(fwd)).addScaledVector(up, -s.vel.dot(up));
    expect(side.length()).toBeLessThan(0.5);
    expect(ev.some((e) => e.type === 'hit')).toBe(false);
  });

  it('brake to a stop, then the ship counts as landed', () => {
    const s = rolling();
    run(s, 2.5, (c) => (c.throttle = 0.3));
    run(s, 6, (c) => (c.match = true));
    expect(s.vel.length()).toBeLessThan(0.5);
    run(s, 4);
    expect(s.mode).toBe('landed');
  });

  it('the nose wheel steers', () => {
    const s = rolling();
    const fwd0 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    run(s, 4, (c) => {
      c.throttle = 0.15;
      c.turn.y = 1;
    });
    const fwd1 = new Vector3(0, 0, 1).applyQuaternion(s.rot);
    expect(fwd1.angleTo(fwd0)).toBeGreaterThan(0.3);
  });

  it('a light touchdown does no harm', () => {
    const s = placed(0.8, 'full');
    s.vel.copy(s.pos).normalize().multiplyScalar(-5);
    const ev = run(s, 2);
    expect(ev.some((e) => e.type === 'hit')).toBe(false);
    expect(s.hull).toBe(3);
  });
});

describe('full control', () => {
  it('translates without turning', () => {
    const s = placed(3000, 'full');
    const right = new Vector3(-1, 0, 0).applyQuaternion(s.rot);
    const q0 = s.rot.clone();
    run(s, 1, (c) => (c.move.x = 1));
    expect(s.vel.dot(right)).toBeGreaterThan(6);
    expect(s.rot.angleTo(q0)).toBeLessThan(1e-3);
  });

  it('rolls with roll input', () => {
    const s = placed(150, 'full');
    run(s, 1, (c) => (c.turn.z = 1));
    expect(tiltOf(s)).toBeGreaterThan(0.5);
  });
});

describe('orbit elements', () => {
  const mu = 608400;
  it('circular orbit has equal apoapsis and periapsis', () => {
    const o = orbitFromState(mu, { x: 500, y: 0, z: 0 }, { x: 0, y: 0, z: Math.sqrt(mu / 500) });
    expect(o.bound).toBe(true);
    expect(o.e).toBeLessThan(1e-6);
    expect(o.periapsis).toBeCloseTo(500, 6);
    expect(o.apoapsis).toBeCloseTo(500, 6);
  });
  it('escape speed gives an unbound orbit', () => {
    const o = orbitFromState(mu, { x: 300, y: 0, z: 0 }, { x: 0, y: Math.sqrt((2 * mu) / 300) * 1.01, z: 0 });
    expect(o.bound).toBe(false);
    expect(o.apoapsis).toBe(Infinity);
  });
  it('vis-viva: faster at periapsis gives the right apoapsis', () => {
    const rp = 300, ra = 900, a = (rp + ra) / 2;
    const vp = Math.sqrt(mu * (2 / rp - 1 / a));
    const o = orbitFromState(mu, { x: rp, y: 0, z: 0 }, { x: 0, y: vp, z: 0 });
    expect(o.periapsis).toBeCloseTo(rp, 6);
    expect(o.apoapsis).toBeCloseTo(ra, 6);
  });
});

describe('sun', () => {
  it('is solid: flying into it bounces off, burns the hull and never gets inside', () => {
    const s = placed(150, 'flight');
    const center = new Vector3(4200, 0, 0);
    const radius = 500;
    const toward = new Vector3(-1, 0.3, 0.2).normalize();
    s.pos.copy(center).addScaledVector(toward, -(radius + 60));
    s.vel.copy(toward).multiplyScalar(15);
    let minDist = Infinity;
    const ev: ShipEvent[] = [];
    for (let t = 0; t < 4; t += DT) {
      ev.push(...step(s, noControls(), P, FALKE, DT, [{ center, radius, hot: true }]));
      minDist = Math.min(minDist, s.pos.distanceTo(center));
    }
    expect(minDist).toBeGreaterThan(radius - 1);
    expect(ev.some((e) => e.type === 'hit' && e.cause === 'sun')).toBe(true);
    expect(s.vel.dot(toward)).toBeLessThan(0);
  });

  it('flying into it fast destroys the ship', () => {
    const s = placed(150, 'flight');
    const center = new Vector3(42000, 0, 0);
    const radius = 5000;
    s.pos.set(42000 - radius - 30, 0, 0);
    s.vel.set(60, 0, 0);
    const ev: ShipEvent[] = [];
    for (let t = 0; t < 2; t += DT) ev.push(...step(s, noControls(), P, FALKE, DT, [{ center, radius, hot: true }]));
    expect(ev.some((e) => e.type === 'destroyed' && e.cause === 'sun')).toBe(true);
  });

  it('warns with heat before touching', () => {
    const s = placed(150, 'flight');
    const center = s.pos.clone().add(new Vector3(0, 0, 6000));
    step(s, noControls(), P, FALKE, DT, [{ center, radius: 5000, hot: true }]);
    expect(s.heat).toBeGreaterThan(0.2);
    expect(s.heat).toBeLessThan(1);
  });
});
