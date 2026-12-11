// 3D models of the slow vehicles (plan 5, the slow time; first test versions, 11.12.2026): a rough car,
// a hot-air balloon and an early plane. Built from primitives like the Falke. Forward = +Z, up = +Y; the
// origin is where the flight model puts the vehicle (gear points in spec.ts).
import {
  AdditiveBlending, BoxGeometry, BufferGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, Material, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, TorusGeometry, Vector2, Vector3,
} from 'three';
import { glossy } from '../view/gloss';
import type { ShipView, ShipViewInput } from './falke-model';

const std = (color: number, rough = 0.85, metal = 0) => new MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: true });
const metal = (color: number) => glossy(new MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.6, flatShading: true }));

function adder(root: Group) {
  return (geo: BufferGeometry, mat: Material, x = 0, y = 0, z = 0, parent: Group = root) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
}

/** a thin rod from a to b */
function rod(a: Vector3, b: Vector3, r: number, mat: Material): Mesh {
  const d = b.clone().sub(a);
  const m = new Mesh(new CylinderGeometry(r, r, d.length(), 5), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize());
  m.castShadow = true;
  return m;
}

/** a wheel as a group turning about X: tyre, rim and a few spokes so the turning shows */
function wheel(r: number, w: number, tyre: Material, rim: Material, spokes = 4): Group {
  const g = new Group();
  const t = new Mesh(new CylinderGeometry(r, r, w, 14), tyre);
  t.rotation.z = Math.PI / 2;
  t.castShadow = true;
  g.add(t);
  const hub = new Mesh(new CylinderGeometry(r * 0.55, r * 0.55, w * 1.04, 8), rim);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  for (let i = 0; i < spokes; i++) {
    const s = new Mesh(new BoxGeometry(w * 1.08, r * 0.14, r * 1.1), tyre);
    s.rotation.x = (i * Math.PI) / spokes;
    g.add(s);
  }
  return g;
}

/** the speed of a view input, if main passes it (for wheels and propellers) */
type SlowInput = ShipViewInput & { speed?: number; steer?: number };

// ---------- the car: boxy, rough, robust ----------

export function buildAuto(): ShipView {
  const root = new Group();
  const add = adder(root);
  const body = std(0x6b6a3a);
  const dark = std(0x2a2a26);
  const rust = std(0x7a4a2a);
  const tyre = std(0x1a1a1a, 0.95);
  const rim = metal(0x8a8a80);
  const seat = std(0x4a3a2a);

  // ladder frame and a flat tub
  add(new BoxGeometry(1.2, 0.18, 3.9), dark, 0, -0.42, 0);
  add(new BoxGeometry(1.7, 0.55, 2.2), body, 0, -0.05, -0.75);
  // engine hood: a plain box, a bit narrower, with a slatted grille
  add(new BoxGeometry(1.45, 0.55, 1.4), body, 0, 0.0, 1.15);
  add(new BoxGeometry(1.3, 0.5, 0.08), dark, 0, -0.02, 1.88);
  for (let i = -2; i <= 2; i++) add(new BoxGeometry(0.06, 0.42, 0.1), rust, i * 0.24, -0.02, 1.92);
  // two round lamps
  const lamp = new MeshStandardMaterial({ color: 0xf2e7b0, emissive: 0x403820, roughness: 0.3 });
  add(new CylinderGeometry(0.11, 0.11, 0.1, 10), lamp, 0.55, 0.12, 1.9).rotation.x = Math.PI / 2;
  add(new CylinderGeometry(0.11, 0.11, 0.1, 10), lamp, -0.55, 0.12, 1.9).rotation.x = Math.PI / 2;
  // bumpers: plain beams
  add(new BoxGeometry(1.9, 0.16, 0.14), dark, 0, -0.38, 2.0);
  add(new BoxGeometry(1.9, 0.16, 0.14), dark, 0, -0.38, -1.95);
  // mudguards over the wheels
  for (const [x, z] of [[0.85, 1.3], [-0.85, 1.3], [0.85, -1.2], [-0.85, -1.2]]) {
    add(new BoxGeometry(0.42, 0.06, 1.0), body, x * 1.02, 0.02, z);
  }
  // a flat windscreen frame and a roll bar of pipe
  const pipe = metal(0x55554a);
  const frameA = new Vector3(0.8, 0.25, 0.4), frameB = new Vector3(-0.8, 0.25, 0.4);
  root.add(rod(frameA, frameA.clone().setY(0.95), 0.035, pipe));
  root.add(rod(frameB, frameB.clone().setY(0.95), 0.035, pipe));
  root.add(rod(frameA.clone().setY(0.95), frameB.clone().setY(0.95), 0.035, pipe));
  const glass = glossy(new MeshStandardMaterial({ color: 0x223038, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.45 }));
  add(new BoxGeometry(1.55, 0.62, 0.03), glass, 0, 0.6, 0.4);
  for (const x of [0.78, -0.78]) {
    root.add(rod(new Vector3(x, 0.22, -0.55), new Vector3(x, 1.05, -0.75), 0.045, pipe));
    root.add(rod(new Vector3(x, 1.05, -0.75), new Vector3(x, 0.22, -1.6), 0.045, pipe));
  }
  root.add(rod(new Vector3(0.78, 1.05, -0.75), new Vector3(-0.78, 1.05, -0.75), 0.045, pipe));
  // two seats, a steering wheel, a spare wheel and a fuel can on the back
  add(new BoxGeometry(0.55, 0.12, 0.5), seat, 0.38, 0.28, -0.35);
  add(new BoxGeometry(0.55, 0.12, 0.5), seat, -0.38, 0.28, -0.35);
  add(new BoxGeometry(0.55, 0.5, 0.1), seat, 0.38, 0.55, -0.62);
  add(new BoxGeometry(0.55, 0.5, 0.1), seat, -0.38, 0.55, -0.62);
  const wheelRing = add(new TorusGeometry(0.18, 0.025, 6, 14), dark, 0.38, 0.62, 0.15);
  wheelRing.rotation.x = -1.0;
  const spare = wheel(0.38, 0.26, tyre, rim);
  spare.rotation.x = Math.PI / 2;
  spare.rotation.z = Math.PI / 2;
  spare.position.set(0.35, 0.15, -2.0);
  root.add(spare);
  add(new BoxGeometry(0.3, 0.42, 0.18), std(0x8a2a1a), -0.45, 0.12, -1.95);

  // wheels: radius 0.4, the ground at y −0.95 (gear points)
  const wheels: { g: Group; front: boolean }[] = [];
  for (const [x, z] of [[0.85, 1.3], [-0.85, 1.3], [0.85, -1.2], [-0.85, -1.2]]) {
    const pivot = new Group();
    pivot.position.set(x, -0.55, z);
    const w = wheel(0.4, 0.28, tyre, rim);
    pivot.add(w);
    root.add(pivot);
    wheels.push({ g: w, front: z > 0 });
    (pivot.userData as { steer?: boolean }).steer = z > 0;
  }
  let spin = 0;
  return {
    group: root,
    update(dt, _time, o: SlowInput) {
      spin += ((o.speed ?? 0) / 0.4) * dt;
      for (const w of wheels) {
        w.g.rotation.x = spin;
        if (w.front && w.g.parent) w.g.parent.rotation.y = (o.steer ?? 0) * 0.55;
      }
    },
  };
}

// ---------- the hot-air balloon ----------

export function buildBallon(): ShipView {
  const root = new Group();
  const add = adder(root);
  const wicker = std(0x8a6a3a, 0.95);
  const rim = std(0x4a3420, 0.9);
  const rope = std(0x3a3228, 0.9);
  // the basket: about 1.3 m wide, its floor on the ground (gear points at y −0.6)
  add(new BoxGeometry(1.3, 1.1, 1.3), wicker, 0, -0.05, 0);
  add(new BoxGeometry(1.42, 0.12, 1.42), rim, 0, 0.5, 0);
  // the burner frame and the burner
  const steel = metal(0x8c8c86);
  const burnerY = 3.2;
  for (const [x, z] of [[0.6, 0.6], [-0.6, 0.6], [0.6, -0.6], [-0.6, -0.6]]) {
    root.add(rod(new Vector3(x, 0.5, z), new Vector3(x * 0.45, burnerY, z * 0.45), 0.025, steel));
  }
  add(new BoxGeometry(0.75, 0.08, 0.75), steel, 0, burnerY, 0);
  add(new CylinderGeometry(0.14, 0.18, 0.4, 8), steel, 0, burnerY + 0.22, 0);
  // the flame, scaled with the burner
  const flameMat = new MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false });
  const flame = new Mesh(new ConeGeometry(0.22, 1, 8), flameMat);
  flame.position.set(0, burnerY + 0.4, 0);
  root.add(flame);
  const core = new Mesh(new ConeGeometry(0.1, 1, 8), new MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false }));
  core.position.copy(flame.position);
  root.add(core);

  // the envelope: a pear shape from a lathe, in coloured gores; widest 7.5 m at y 11
  const cy = 11, R = 7.5;
  const prof: Vector2[] = [];
  prof.push(new Vector2(1.0, 3.9));
  for (let i = 0; i <= 16; i++) {
    const a = -Math.PI / 2 + 0.55 + (i / 16) * (Math.PI - 0.55);
    // a sphere stretched downwards into a neck
    const r = R * Math.cos(a), y = cy + R * Math.sin(a);
    prof.push(new Vector2(Math.max(r, 0.01), y));
  }
  const colors = [0xc8402a, 0xe8c040, 0x2a6a9a, 0xe8e0d0];
  const gores = 16;
  for (let k = 0; k < gores; k++) {
    const g = new LatheGeometry(prof, 3, (k / gores) * Math.PI * 2, (Math.PI * 2) / gores);
    const m = add(g, std(colors[k % colors.length], 0.8), 0, 0, 0);
    (m.material as MeshStandardMaterial).side = DoubleSide;
  }
  // the ropes from the basket rim to the mouth of the envelope
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) / 8) * Math.PI * 2;
    const top = new Vector3(Math.cos(a) * 1.05, 3.95, Math.sin(a) * 1.05);
    root.add(rod(new Vector3(Math.sign(Math.cos(a)) * 0.62, 0.55, Math.sign(Math.sin(a)) * 0.62), top, 0.015, rope));
  }
  // a little crown ring on top
  add(new TorusGeometry(0.6, 0.06, 6, 16), rope, 0, cy + R - 0.05, 0).rotation.x = Math.PI / 2;

  let lvl = 0;
  return {
    group: root,
    update(dt, time, o) {
      // the burner flares when it heats; a small pilot flame stays
      lvl += (o.level - lvl) * Math.min(1, dt * 8);
      const roar = lvl > 0.05 ? lvl * (0.85 + 0.15 * Math.sin(time * 37) * Math.sin(time * 23)) : 0;
      const len = 0.15 + 1.6 * roar;
      flame.scale.set(1 + roar * 0.6, len, 1 + roar * 0.6);
      flame.position.y = burnerY + 0.42 + len / 2;
      core.scale.set(1, len * 0.7, 1);
      core.position.y = burnerY + 0.42 + (len * 0.7) / 2;
      flameMat.opacity = 0.35 + 0.55 * roar;
    },
  };
}

// ---------- the early plane: two wings, canard in front, two pusher propellers ----------

export function buildFlieger(): ShipView {
  const root = new Group();
  const add = adder(root);
  const cloth = std(0xe8dcc0, 0.9);
  const wood = std(0x8a6038, 0.85);
  const wire = std(0x2a2a2a, 0.9);
  const tyre = std(0x1e1e1e, 0.95);
  const rim = metal(0x9a9a90);

  // the wings: 12 m span, 1.8 m chord, at y 0.9 and −0.6, a slight camber shown by a thin rib on top
  const span = 12, chord = 1.8, upY = 0.9, loY = -0.6, wz = -0.3;
  for (const y of [upY, loY]) {
    add(new BoxGeometry(span, 0.06, chord), cloth, 0, y, wz);
    add(new BoxGeometry(span, 0.08, 0.08), wood, 0, y + 0.02, wz + chord / 2 - 0.05);
    for (let i = -6; i <= 6; i++) add(new BoxGeometry(0.04, 0.08, chord), wood, i * 0.95, y + 0.02, wz);
  }
  // struts between the wings and a few crossed wires
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.9;
    for (const dz of [chord / 2 - 0.15, -chord / 2 + 0.15]) root.add(rod(new Vector3(x, loY, wz + dz), new Vector3(x, upY, wz + dz), 0.03, wood));
    if (i < 3) {
      root.add(rod(new Vector3(x, loY, wz + 0.7), new Vector3(x + 1.9, upY, wz + 0.7), 0.006, wire));
      root.add(rod(new Vector3(x, upY, wz + 0.7), new Vector3(x + 1.9, loY, wz + 0.7), 0.006, wire));
    }
  }
  // the canard (elevator) on outriggers in front
  const canard = new Group();
  canard.position.set(0, 0.15, 2.9);
  root.add(canard);
  for (const y of [0.25, -0.25]) add(new BoxGeometry(3.0, 0.05, 0.7), cloth, 0, y, 0, canard);
  for (const x of [-0.9, 0.9]) root.add(rod(new Vector3(x, loY, wz + chord / 2), new Vector3(x * 0.6, 0.15, 2.9), 0.03, wood));
  root.add(rod(new Vector3(0, upY, wz + chord / 2), new Vector3(0, 0.4, 2.9), 0.03, wood));
  // the twin rudder behind on two booms
  const rudder = new Group();
  rudder.position.set(0, 0.15, -3.2);
  root.add(rudder);
  for (const x of [-0.35, 0.35]) add(new BoxGeometry(0.04, 1.4, 0.6), cloth, x, 0, 0, rudder);
  for (const y of [upY, loY]) for (const x of [-0.6, 0.6]) root.add(rod(new Vector3(x, y, wz - chord / 2), new Vector3(x * 0.6, 0.15, -3.2), 0.025, wood));

  // the engine and the pilot's cradle on the lower wing; the chain-driven propellers turn opposite ways
  add(new BoxGeometry(0.55, 0.45, 0.7), std(0x3a3a36, 0.6, 0.4), 0.55, loY + 0.28, wz - 0.1);
  add(new CylinderGeometry(0.12, 0.12, 0.6, 8), metal(0xa08a50), 0.55, loY + 0.62, wz - 0.1);
  add(new BoxGeometry(0.45, 0.12, 1.4), wood, -0.4, loY + 0.1, wz + 0.1);
  const props: Group[] = [];
  for (const x of [1.6, -1.6]) {
    const p = new Group();
    p.position.set(x, 0.15, wz - chord / 2 - 0.25);
    const blade = new Mesh(new BoxGeometry(0.16, 2.5, 0.04), wood);
    blade.castShadow = true;
    p.add(blade);
    const hub = new Mesh(new CylinderGeometry(0.07, 0.07, 0.2, 8), metal(0x6a6a60));
    hub.rotation.x = Math.PI / 2;
    p.add(hub);
    root.add(p);
    props.push(p);
    root.add(rod(new Vector3(x, upY, wz - chord / 2), p.position.clone(), 0.025, wood));
    root.add(rod(new Vector3(x, loY, wz - chord / 2), p.position.clone(), 0.025, wood));
  }
  // a blurred disc when they turn fast
  const discMat = new MeshBasicMaterial({ color: 0x8a6038, transparent: true, opacity: 0, depthWrite: false });
  for (const p of props) {
    const d = new Mesh(new CylinderGeometry(1.25, 1.25, 0.01, 24), discMat);
    d.rotation.x = Math.PI / 2;
    p.add(d);
  }

  // the gear: a nose wheel on a fork and two main wheels on struts, the ground at y −1.25
  const wheels: Group[] = [];
  for (const [x, z] of [[0, 1.8], [1.3, -0.5], [-1.3, -0.5]]) {
    const w = wheel(0.32, 0.1, tyre, rim, 6);
    w.position.set(x, -0.93, z);
    root.add(w);
    wheels.push(w);
    root.add(rod(new Vector3(x, -0.93, z), new Vector3(x * 0.7, loY, z * 0.5 + wz * 0.5), 0.03, wood));
  }
  // skids like the first planes, along the bottom
  for (const x of [-0.5, 0.5]) root.add(rod(new Vector3(x, -0.85, 2.4), new Vector3(x, -0.85, -1.6), 0.035, wood));

  let spin = 0, roll = 0, lvl = 0;
  return {
    group: root,
    update(dt, _time, o: SlowInput) {
      lvl += (o.level - lvl) * Math.min(1, dt * 3);
      spin += (4 + 50 * lvl) * dt * (lvl > 0.02 ? 1 : 0);
      props[0].rotation.z = spin;
      props[1].rotation.z = -spin;
      discMat.opacity = Math.min(0.35, lvl * 0.5);
      roll += ((o.speed ?? 0) / 0.32) * dt;
      for (const w of wheels) w.rotation.x = roll;
      const f = o.flaps ?? new Vector3();
      canard.rotation.x = -f.x * 0.3;
      rudder.rotation.y = f.y * 0.4;
    },
  };
}

/** the model of a slow vehicle */
export function buildVehicle(kind: 'auto' | 'ballon' | 'flieger'): ShipView {
  return kind === 'auto' ? buildAuto() : kind === 'ballon' ? buildBallon() : buildFlieger();
}
