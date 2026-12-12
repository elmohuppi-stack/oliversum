// Things on the surface: sea or lava, trees, rocks, ice needles, the base and landing beacons.
// Original designs, all primitives. k is the size of the world (1 = "Groß"); the things keep their real size.
import {
  BoxGeometry, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, ConeGeometry, CylinderGeometry, DodecahedronGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial,
  Matrix4, MeshStandardMaterial, Object3D, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { glossy } from '../view/gloss';
import { runwayDistance } from '../physics/ground';
import { angDist, normalize, randDir, rng, type Dir, type Rng } from './noise';
import type { PlanetDef } from './types';

const mat = (color: number, rough = 0.88, metal = 0, flat = false) =>
  new MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: flat });

/** puts obj on the terrain at d, local +Y pointing away from the centre */
export function placeOnSurface(obj: Object3D, p: PlanetDef, d: Dir, lift = 0, yaw = 0) {
  const R = p.radius + p.height(d) + lift;
  obj.position.set(d.x * R, d.y * R, d.z * R);
  obj.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(d.x, d.y, d.z));
  if (yaw) obj.rotateY(yaw);
}

/** a random direction at most maxDist metres (along the surface) from c, evenly over the disc */
function near(p: PlanetDef, c: Dir, maxDist: number, rr: Rng): Dir {
  const t1 = Math.abs(c.y) > 0.9 ? normalize(1, 0, 0) : normalize(-c.z, 0, c.x);
  const t2 = { x: c.y * t1.z - c.z * t1.y, y: c.z * t1.x - c.x * t1.z, z: c.x * t1.y - c.y * t1.x };
  const r = (Math.sqrt(rr()) * maxDist) / p.radius, a = rr() * Math.PI * 2;
  const u = Math.cos(a) * Math.tan(r), v = Math.sin(a) * Math.tan(r);
  return normalize(c.x + t1.x * u + t2.x * v, c.y + t1.y * u + t2.y * v, c.z + t1.z * u + t2.z * v);
}

/** keeps trees and rocks off the runway and its edges, and off the parking lot and the balloon field */
const onRunway = (p: PlanetDef, d: Dir, margin: number) =>
  (p.runway !== null && runwayDistance(p.runway, p.radius, d) < margin) ||
  (!!p.fields && Math.min(angDist(d, p.fields.parking, p.radius), angDist(d, p.fields.balloon, p.radius)) < margin);

/** height difference over 2 m in two directions: about the slope (1 ≈ 27°) */
function roughness(p: PlanetDef, d: Dir): number {
  const e = 2 / p.radius, h = p.height(d);
  const t1 = Math.abs(d.y) > 0.9 ? normalize(1, 0, 0) : normalize(-d.z, 0, d.x);
  const hx = p.height(normalize(d.x + t1.x * e, d.y + t1.y * e, d.z + t1.z * e));
  const t2 = { x: d.y * t1.z - d.z * t1.y, y: d.z * t1.x - d.x * t1.z, z: d.x * t1.y - d.y * t1.x };
  const hz = p.height(normalize(d.x + t2.x * e, d.y + t2.y * e, d.z + t2.z * e));
  return Math.max(Math.abs(hx - h), Math.abs(hz - h));
}

export function sea(p: PlanetDef): Mesh {
  // water and methane shine (the setting "Glanz"); lava glows by itself, it is no glint
  const material = p.liquid === 'lava'
    ? new MeshStandardMaterial({ color: 0x3a0a02, emissive: 0xff4a10, emissiveIntensity: 1.4, roughness: 0.6 })
    : p.liquid === 'methane'
    ? glossy(new MeshStandardMaterial({ color: 0x4a3420, transparent: true, opacity: 0.9, roughness: 0.15, metalness: 0.1 }))
    : glossy(new MeshStandardMaterial({ color: 0x0f3f6e, transparent: true, opacity: 0.86, roughness: 0.12, metalness: 0.05 }));
  const m = new Mesh(new SphereGeometry(p.radius + (p.seaLevel ?? 0), 320, 200), material);
  m.receiveShadow = true;
  return m;
}

export function trees(p: PlanetDef, k: number): Group {
  const a = new ConeGeometry(2.2, 5, 9); a.translate(0, 4.5, 0);
  const b = new ConeGeometry(1.6, 4, 9); b.translate(0, 7, 0);
  const topG = mergeGeometries([a, b]);
  const trunkG = new CylinderGeometry(0.25, 0.35, 3, 6); trunkG.translate(0, 1.5, 0);
  const count = Math.round(14000 * Math.max(k, 0.25)), rr = rng(404);
  const leafCols = [0x2f5d34, 0x3b6b3a, 0x284f2e];
  const tops = new InstancedMesh(topG, mat(0xffffff), count);
  const trunks = new InstancedMesh(trunkG, mat(0x6b4a33), count);
  tops.castShadow = trunks.castShadow = true;
  tops.receiveShadow = true;
  const o = new Object3D(), c = new Color();
  let n = 0, tries = 0;
  while (n < count && tries < 200000) {
    tries++;
    // the forests around the base; further out the terrain colour stands for them
    const d = near(p, p.pad, (rr() < 0.6 ? 1500 : 3500) * k, rr);
    const h = p.height(d) / k;
    if (h < 3 || h > 300) continue;
    if (p.forest(d) < -0.05 && rr() < 0.85) continue;
    if (angDist(d, p.pad, p.radius) < 50) continue;
    if (onRunway(p, d, 45)) continue;
    if (roughness(p, d) > 1) continue;
    placeOnSurface(o, p, d, -0.6, rr() * 6.28);
    o.scale.setScalar(0.7 + rr() * 0.7);
    o.updateMatrix();
    tops.setMatrixAt(n, o.matrix);
    trunks.setMatrixAt(n, o.matrix);
    tops.setColorAt(n, c.setHex(leafCols[(rr() * leafCols.length) | 0]));
    n++;
  }
  tops.count = trunks.count = n;
  // the bounds of all trees now, while loading, not in the frame the forest first shows
  tops.computeBoundingSphere();
  trunks.computeBoundingSphere();
  const g = new Group();
  g.add(tops, trunks);
  return g;
}

/** rocks, most of them within `spread` metres of the landing spot */
export function rocks(p: PlanetDef, count: number, color: number, spread: number): InstancedMesh {
  const geo = new DodecahedronGeometry(1, 1);
  const pa = geo.attributes.position, r0 = rng(9);
  for (let i = 0; i < pa.count; i++) pa.setXYZ(i, pa.getX(i) * (0.8 + r0() * 0.4), pa.getY(i) * (0.6 + r0() * 0.3), pa.getZ(i) * (0.8 + r0() * 0.4));
  geo.computeVertexNormals();
  const mesh = new InstancedMesh(geo, mat(color, 0.88, 0, true), count);
  mesh.castShadow = true;
  const rr = rng(p.radius * 7), o = new Object3D();
  // bounded like the other scatterers: on a small planet the exclusion zones (landing spot, runway, sea) can leave
  // no room at all, and an unbounded loop froze the page at "Lade Grünhafen" (12.12.2026)
  let i = 0, tries = 0;
  while (i < count && tries < 200 * count + 2000) {
    tries++;
    const d = rr() < 0.8 ? near(p, p.pad, spread, rr) : randDir(rr);
    if (p.seaLevel !== null && p.height(d) < p.seaLevel + 1) continue;
    if (angDist(d, p.pad, p.radius) < 48) continue;
    if (onRunway(p, d, 35)) continue;
    placeOnSurface(o, p, d, -0.3, rr() * 6.28);
    o.scale.set(1 + rr() * 2.5, 0.8 + rr() * 1.6, 1 + rr() * 2.5);
    o.updateMatrix();
    mesh.setMatrixAt(i++, o.matrix);
  }
  mesh.count = i;
  return mesh;
}

/** ice needles on Frostkern: tall pale crystals, alone or in groups */
export function iceNeedles(p: PlanetDef, k: number): InstancedMesh {
  const geo = new ConeGeometry(1, 1, 5);
  geo.translate(0, 0.5, 0);
  const count = Math.round(5000 * Math.max(k, 0.25));
  const mesh = new InstancedMesh(geo, new MeshStandardMaterial({ color: 0xbfe4ff, emissive: 0x1a3a5a, roughness: 0.2, metalness: 0.1, flatShading: true }), count);
  mesh.castShadow = true;
  const rr = rng(808), o = new Object3D();
  let i = 0, tries = 0;
  while (i < count && tries < 100000) {
    tries++;
    const centre = near(p, p.pad, 4000 * k, rr);
    if (angDist(centre, p.pad, p.radius) < 45) continue;
    // a group of 1 to 6 needles around a centre
    const group = 1 + Math.floor(rr() * 6);
    for (let j = 0; j < group && i < count; j++) {
      const d = j === 0 ? centre : near(p, centre, 6, rr);
      if (roughness(p, d) > 1.2) continue;
      placeOnSurface(o, p, d, -0.5, rr() * 6.28);
      o.rotateX((rr() - 0.5) * 0.4);
      o.rotateZ((rr() - 0.5) * 0.4);
      const h = 3 + rr() * rr() * 16;
      o.scale.set(0.4 + h * 0.06, h, 0.4 + h * 0.06);
      o.updateMatrix();
      mesh.setMatrixAt(i++, o.matrix);
    }
  }
  mesh.count = i;
  return mesh;
}

/** landing spot without a base: a ring of lamps and a mast with a blinking light, seen from far away */
export function beacon(p: PlanetDef, color: number): { group: Group; update(t: number): void } {
  const g = new Group();
  const lampMat = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(2.5) });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const l = new Mesh(new SphereGeometry(0.4, 8, 6), lampMat);
    l.position.set(Math.cos(a) * 12, 0.3, Math.sin(a) * 12);
    g.add(l);
  }
  const mast = new Mesh(new CylinderGeometry(0.2, 0.35, 10, 6), mat(0xb9bec4, 0.6, 0.3));
  mast.position.set(16, 5, 0);
  mast.castShadow = true;
  g.add(mast);
  const blink = new Mesh(new SphereGeometry(0.7, 10, 8), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(4) }));
  blink.position.set(16, 10.3, 0);
  g.add(blink);
  placeOnSurface(g, p, p.pad, 0, 0.3);
  return { group: g, update: (t) => { blink.visible = t % 1.2 < 0.3; } };
}

/**
 * The runway: a strip of concrete following the curve of the planet, a dashed centre line, threshold
 * bars and edge lights. Built around its middle, so the numbers stay small.
 */
export function runway(p: PlanetDef): Group {
  const rw = p.runway!;
  const g = new Group();
  const c = new Vector3(rw.center.x, rw.center.y, rw.center.z), al = new Vector3(rw.along.x, rw.along.y, rw.along.z);
  const sd = new Vector3(rw.side.x, rw.side.y, rw.side.z);
  const R = p.radius + p.height(rw.center) + rw.top;
  const mid = c.clone().multiplyScalar(R);
  g.position.copy(mid);
  /** point on the strip at u along, w across, h over the concrete; relative to the middle */
  const at = (u: number, w: number, h = 0) =>
    c.clone().addScaledVector(al, Math.tan(u / p.radius)).addScaledVector(sd, Math.tan(w / p.radius)).normalize().multiplyScalar(R + h).sub(mid);
  /** a flat band from u0 to u1, w0 to w1, in segments along */
  const band = (u0: number, u1: number, w0: number, w1: number, h: number, color: number, seg: number) => {
    const pos: number[] = [], idx: number[] = [];
    for (let i = 0; i <= seg; i++) {
      const u = u0 + ((u1 - u0) * i) / seg;
      for (const w of [w0, w1]) {
        const q = at(u, w, h);
        pos.push(q.x, q.y, q.z);
      }
      if (i < seg) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new Mesh(geo, mat(color, 0.95));
    m.receiveShadow = true;
    return m;
  };
  const L = rw.length, W = rw.width;
  const concrete = band(-L / 2, L / 2, -W / 2, W / 2, 0, 0x55585c, Math.ceil(L / 8));
  // make sure the normals point up (the winding depends on the direction of along × side)
  const nrm = concrete.geometry.attributes.normal;
  if (nrm.getX(0) * c.x + nrm.getY(0) * c.y + nrm.getZ(0) * c.z < 0) concrete.geometry.index!.array.reverse();
  concrete.geometry.computeVertexNormals();
  g.add(concrete);
  const paint = (m: Mesh) => {
    if (m.geometry.attributes.normal.getX(0) * c.x + m.geometry.attributes.normal.getY(0) * c.y + m.geometry.attributes.normal.getZ(0) * c.z < 0) {
      m.geometry.index!.array.reverse();
      m.geometry.computeVertexNormals();
    }
    g.add(m);
  };
  for (let u = -L / 2 + 40; u < L / 2 - 40; u += 30) paint(band(u, u + 15, -0.6, 0.6, 0.04, 0xdedad0, 1));
  for (const end of [-1, 1]) {
    for (let w = -W / 2 + 3; w < W / 2 - 2; w += 3) paint(band(end * (L / 2 - 18), end * (L / 2 - 6), w, w + 1.5, 0.04, 0xdedad0, 1));
  }
  const lampMat = new MeshBasicMaterial({ color: new Color(0xffd27a).multiplyScalar(2.2) });
  const endMat = new MeshBasicMaterial({ color: new Color(0x7aff9a).multiplyScalar(2.2) });
  const lamp = new SphereGeometry(0.3, 8, 6);
  for (let u = -L / 2; u <= L / 2 + 0.1; u += 50) {
    for (const w of [-W / 2 - 1, W / 2 + 1]) {
      const l = new Mesh(lamp, Math.abs(u) > L / 2 - 1 ? endMat : lampMat);
      l.position.copy(at(u, w, 0.3));
      g.add(l);
    }
  }
  return g;
}

/** a group standing on the surface at d with its +Z along the tangent `along` */
function standAt(obj: Object3D, p: PlanetDef, d: Dir, along: Dir, lift = 0) {
  const up = new Vector3(d.x, d.y, d.z);
  const z = new Vector3(along.x, along.y, along.z);
  z.addScaledVector(up, -z.dot(up)).normalize();
  const x = up.clone().cross(z);
  obj.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(x, up, z));
  const R = p.radius + p.height(d) + lift;
  obj.position.copy(up).multiplyScalar(R);
}

/**
 * The parking lot and the balloon field beside the base (11.12.2026, first test versions): a gravel lot with
 * painted bays and a hut, and a round meadow with a ring, a windsock and a stack of sandbags.
 */
export function fields(p: PlanetDef): { group: Group; update(t: number): void } {
  const f = p.fields!;
  const g = new Group();
  const add = (parent: Group, m: Mesh) => { m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  // the parking lot: 28 × 18 m of grey gravel, eight bays across
  const lot = new Group();
  const ground = add(lot, new Mesh(new BoxGeometry(18, 0.1, 28), mat(0x5d5b55, 0.97)));
  ground.position.y = 0.02;
  ground.castShadow = false;
  const paint = mat(0xe8e2c8, 0.9);
  for (let i = 0; i <= 8; i++) add(lot, new Mesh(new BoxGeometry(5.5, 0.03, 0.18), paint)).position.set(-5.5, 0.085, -12 + i * 3);
  for (let i = 0; i <= 8; i++) add(lot, new Mesh(new BoxGeometry(5.5, 0.03, 0.18), paint)).position.set(5.5, 0.085, -12 + i * 3);
  const hut = add(lot, new Mesh(new BoxGeometry(3, 2.4, 2.4), mat(0x8a6a48)));
  hut.position.set(0, 1.2, 12.5);
  add(lot, new Mesh(new BoxGeometry(3.4, 0.15, 2.8), mat(0x6a3a2a))).position.set(0, 2.45, 12.5);
  const sign = add(lot, new Mesh(new BoxGeometry(1.6, 1.0, 0.08), mat(0x2a5a9a)));
  sign.position.set(0, 3.2, 12.5);
  const pole = add(lot, new Mesh(new CylinderGeometry(0.06, 0.06, 0.7, 6), mat(0x55554a)));
  pole.position.set(0, 2.6, 12.5);
  standAt(lot, p, f.parking, f.along, 0);
  g.add(lot);

  // the balloon field: a mown circle of 13 m with a pale ring, a windsock and sandbags
  const fieldG = new Group();
  const meadow = add(fieldG, new Mesh(new CylinderGeometry(13, 13, 0.08, 40), mat(0x4f7a3a, 0.97)));
  meadow.position.y = 0.02;
  meadow.castShadow = false;
  const ringM = add(fieldG, new Mesh(new TorusGeometry(9, 0.2, 4, 48), mat(0xe8e2c8, 0.9)));
  ringM.rotation.x = Math.PI / 2;
  ringM.position.y = 0.07;
  ringM.scale.z = 0.2;
  const cross = mat(0xc8402a, 0.9);
  add(fieldG, new Mesh(new BoxGeometry(4, 0.03, 0.5), cross)).position.set(0, 0.08, 0);
  add(fieldG, new Mesh(new BoxGeometry(0.5, 0.03, 4), cross)).position.set(0, 0.08, 0);
  const mast = add(fieldG, new Mesh(new CylinderGeometry(0.07, 0.1, 6, 6), mat(0xb9bec4, 0.6, 0.3)));
  mast.position.set(11.5, 3, 0);
  // the windsock: a striped cone that turns about the mast
  const sock = new Group();
  sock.position.set(11.5, 5.8, 0);
  for (let i = 0; i < 4; i++) {
    const seg = add(sock, new Mesh(new CylinderGeometry(0.35 - i * 0.06, 0.29 - i * 0.06, 0.6, 10, 1, true), mat(i % 2 ? 0xf0f0f0 : 0xe86a1a, 0.9)));
    seg.rotation.z = Math.PI / 2;
    seg.position.x = 0.3 + i * 0.6;
    (seg.material as MeshStandardMaterial).side = DoubleSide;
  }
  fieldG.add(sock);
  const bag = mat(0x9a8a62, 0.97);
  for (let i = 0; i < 6; i++) add(fieldG, new Mesh(new BoxGeometry(0.7, 0.3, 0.45), bag)).position.set(-11 + (i % 3) * 0.75, 0.17 + Math.floor(i / 3) * 0.3, -2);
  standAt(fieldG, p, f.balloon, f.along, 0);
  g.add(fieldG);
  return {
    group: g,
    update: (t) => {
      // it swings slowly about a steady breeze
      sock.rotation.y = 0.6 + 0.35 * Math.sin(t * 0.21) + 0.12 * Math.sin(t * 1.3);
      sock.rotation.z = -0.15 - 0.1 * Math.sin(t * 0.7);
    },
  };
}

/** landing pad, fuel station, habitat domes, antenna; a landing station (p.station) has no domes */
export function base(p: PlanetDef): { group: Group; update(t: number): void } {
  const g = new Group();
  const concrete = mat(0x6d6f73, 0.95);
  const accent = mat(0xd8b02a, 0.88);
  const white = mat(0xb9bec4, 0.6, 0.3);
  const dark = mat(0x24282d);
  const add = (m: Mesh) => { m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };

  add(new Mesh(new CylinderGeometry(16, 17, 1.4, 6), concrete)).position.y = 0.4;
  const ring = add(new Mesh(new TorusGeometry(10, 0.35, 6, 48), accent));
  ring.rotation.x = Math.PI / 2; ring.position.y = 1.15;
  const lampMat = new MeshBasicMaterial({ color: new Color(0x9fffe0).multiplyScalar(2.5) });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const l = new Mesh(new SphereGeometry(0.35, 8, 6), lampMat);
    l.position.set(Math.cos(a) * 15, 1.3, Math.sin(a) * 15);
    g.add(l);
  }
  // fuel station: three tanks and a pipe
  const tanks = new Group();
  for (let i = 0; i < 3; i++) {
    const t = new Mesh(new CylinderGeometry(2.2, 2.2, 7, 24), white); t.position.set(i * 5.2, 3.5, 0);
    const cap = new Mesh(new SphereGeometry(2.2, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), white); cap.position.set(i * 5.2, 7, 0);
    const band = new Mesh(new CylinderGeometry(2.25, 2.25, 0.8, 24), accent); band.position.set(i * 5.2, 4.6, 0);
    for (const m of [t, cap, band]) { m.castShadow = m.receiveShadow = true; tanks.add(m); }
  }
  const pipe = new Mesh(new CylinderGeometry(0.35, 0.35, 16, 8), dark);
  pipe.rotation.z = Math.PI / 2; pipe.scale.y = 0.75; pipe.position.set(5.2, 1.2, 2.6); tanks.add(pipe);
  tanks.position.set(-27, 0, 9); tanks.rotation.y = 0.5; g.add(tanks);
  // habitat domes with a walkway (only at home)
  if (!p.station) {
    const domeMat = mat(0xa7b0b8, 0.4, 0.2);
    for (const [x, z, r] of [[24, -14, 7], [33, -4, 4.5]]) {
      add(new Mesh(new SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat)).position.set(x, 0.2, z);
      add(new Mesh(new BoxGeometry(2, 2.6, 1.2), dark)).position.set(x - r * 0.9, 1.3, z);
    }
    const walk = add(new Mesh(new BoxGeometry(12, 1.6, 2.2), white));
    walk.position.set(23, 0.8, -3); walk.rotation.y = -0.5;
  }
  // antenna with a blinking light
  add(new Mesh(new CylinderGeometry(0.25, 0.45, 18, 6), white)).position.set(30, 9, 12);
  const dish = add(new Mesh(new SphereGeometry(3, 24, 8, 0, Math.PI * 2, 0, Math.PI / 3), white));
  dish.position.set(30, 18.5, 12); dish.rotation.x = 2.2;
  const blinkMat = new MeshBasicMaterial({ color: new Color(0xff4a4a).multiplyScalar(3) });
  const blink = new Mesh(new SphereGeometry(0.5, 8, 6), blinkMat);
  blink.position.set(30, 18.2, 12); g.add(blink);

  placeOnSurface(g, p, p.pad, -0.2, 0.3 + (p.runway?.turn ?? 0));
  return { group: g, update: (t) => { blink.visible = t % 1.6 < 0.25; } };
}
