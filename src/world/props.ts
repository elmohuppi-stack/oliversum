// Things on the surface: sea, trees, rocks and the base at the landing pad. Original designs, all primitives.
import {
  BoxGeometry, Color, ConeGeometry, CylinderGeometry, DodecahedronGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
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
  const m = new Mesh(
    new SphereGeometry(p.radius + (p.seaLevel ?? 0), 320, 200),
    new MeshStandardMaterial({ color: 0x0f3f6e, transparent: true, opacity: 0.86, roughness: 0.12, metalness: 0.05 }),
  );
  m.receiveShadow = true;
  return m;
}

export function trees(p: PlanetDef): Group {
  const a = new ConeGeometry(2.2, 5, 9); a.translate(0, 4.5, 0);
  const b = new ConeGeometry(1.6, 4, 9); b.translate(0, 7, 0);
  const topG = mergeGeometries([a, b]);
  const trunkG = new CylinderGeometry(0.25, 0.35, 3, 6); trunkG.translate(0, 1.5, 0);
  const count = 14000, rr = rng(404);
  const leafCols = [0x2f5d34, 0x3b6b3a, 0x284f2e];
  const tops = new InstancedMesh(topG, mat(0xffffff), count);
  const trunks = new InstancedMesh(trunkG, mat(0x6b4a33), count);
  tops.castShadow = trunks.castShadow = true;
  tops.receiveShadow = true;
  const o = new Object3D(), c = new Color();
  let k = 0, tries = 0;
  while (k < count && tries < 200000) {
    tries++;
    // the forests around the base; further out the terrain colour stands for them
    const d = near(p, p.pad, rr() < 0.6 ? 1500 : 3500, rr);
    const h = p.height(d);
    if (h < 3 || h > 300) continue;
    if (p.forest(d) < -0.05 && rr() < 0.85) continue;
    if (angDist(d, p.pad, p.radius) < 50) continue;
    if (roughness(p, d) > 1) continue;
    placeOnSurface(o, p, d, -0.6, rr() * 6.28);
    o.scale.setScalar(0.7 + rr() * 0.7);
    o.updateMatrix();
    tops.setMatrixAt(k, o.matrix);
    trunks.setMatrixAt(k, o.matrix);
    tops.setColorAt(k, c.setHex(leafCols[(rr() * leafCols.length) | 0]));
    k++;
  }
  tops.count = trunks.count = k;
  const g = new Group();
  g.add(tops, trunks);
  return g;
}

export function rocks(p: PlanetDef, count: number, color: number): InstancedMesh {
  const geo = new DodecahedronGeometry(1, 1);
  const pa = geo.attributes.position, r0 = rng(9);
  for (let i = 0; i < pa.count; i++) pa.setXYZ(i, pa.getX(i) * (0.8 + r0() * 0.4), pa.getY(i) * (0.6 + r0() * 0.3), pa.getZ(i) * (0.8 + r0() * 0.4));
  geo.computeVertexNormals();
  const mesh = new InstancedMesh(geo, mat(color, 0.88, 0, true), count);
  mesh.castShadow = true;
  const rr = rng(p.radius * 7), o = new Object3D();
  let i = 0;
  while (i < count) {
    const d = rr() < 0.8 ? near(p, p.pad, 3000, rr) : randDir(rr);
    if (p.seaLevel !== null && p.height(d) < p.seaLevel + 1) continue;
    if (angDist(d, p.pad, p.radius) < 48) continue;
    placeOnSurface(o, p, d, -0.3, rr() * 6.28);
    o.scale.set(1 + rr() * 2.5, 0.8 + rr() * 1.6, 1 + rr() * 2.5);
    o.updateMatrix();
    mesh.setMatrixAt(i++, o.matrix);
  }
  return mesh;
}

/** landing pad, fuel station, habitat domes, antenna */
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
  // habitat domes with a walkway
  const domeMat = mat(0xa7b0b8, 0.4, 0.2);
  for (const [x, z, r] of [[24, -14, 7], [33, -4, 4.5]]) {
    add(new Mesh(new SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat)).position.set(x, 0.2, z);
    add(new Mesh(new BoxGeometry(2, 2.6, 1.2), dark)).position.set(x - r * 0.9, 1.3, z);
  }
  const walk = add(new Mesh(new BoxGeometry(12, 1.6, 2.2), white));
  walk.position.set(23, 0.8, -3); walk.rotation.y = -0.5;
  // antenna with a blinking light
  add(new Mesh(new CylinderGeometry(0.25, 0.45, 18, 6), white)).position.set(30, 9, 12);
  const dish = add(new Mesh(new SphereGeometry(3, 24, 8, 0, Math.PI * 2, 0, Math.PI / 3), white));
  dish.position.set(30, 18.5, 12); dish.rotation.x = 2.2;
  const blinkMat = new MeshBasicMaterial({ color: new Color(0xff4a4a).multiplyScalar(3) });
  const blink = new Mesh(new SphereGeometry(0.5, 8, 6), blinkMat);
  blink.position.set(30, 18.2, 12); g.add(blink);

  placeOnSurface(g, p, p.pad, -0.2, 0.3);
  return { group: g, update: (t) => { blink.visible = t % 1.6 < 0.25; } };
}
