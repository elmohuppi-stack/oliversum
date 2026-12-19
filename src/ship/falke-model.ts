// 3D model of the Falke, built from primitives. Forward = +Z, up = +Y, length about 15 m.
import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
  DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, Material, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  MeshStandardMaterial, Quaternion, Shape, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { glossy } from '../view/gloss';
import { angleDiff } from './flight';

interface Section { z: number; w: number; t: number; b: number; y?: number }

/** rings of a 7-sided cross-section along Z, closed with caps */
function loft(sections: Section[]): BufferGeometry {
  const pos: number[] = [];
  const ring = (s: Section) =>
    [[0, s.t], [-s.w * 0.62, s.t * 0.78], [-s.w, 0.05 * s.t], [-s.w * 0.78, -s.b], [s.w * 0.78, -s.b], [s.w, 0.05 * s.t], [s.w * 0.62, s.t * 0.78]]
      .map(([x, y]) => [x, y + (s.y ?? 0), s.z]);
  const rings = sections.map(ring), n = rings[0].length;
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      pos.push(...A[i], ...B[i], ...B[j], ...A[i], ...B[j], ...A[j]);
    }
  }
  const cap = (R: number[][], flip: boolean) => {
    const c = R.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n, a[2] + p[2] / n], [0, 0, 0]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (flip) pos.push(...c, ...R[j], ...R[i]);
      else pos.push(...c, ...R[i], ...R[j]);
    }
  };
  cap(rings[0], false);
  cap(rings[rings.length - 1], true);
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** flat plate from a top-view outline (x, z), lying in the XZ plane */
function plate(pts: number[][], th: number): BufferGeometry {
  const sh = new Shape();
  pts.forEach(([x, z], i) => (i ? sh.lineTo(x, -z) : sh.moveTo(x, -z)));
  const g = new ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: th * 0.3, bevelSize: th * 0.35, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -th / 2, 0);
  return g;
}

/** mirror image in X with the winding flipped so faces stay outward */
function mirrorX(g: BufferGeometry): BufferGeometry {
  const m = g.clone();
  m.scale(-1, 1, 1);
  const idx = m.index;
  if (idx) {
    for (let i = 0; i < idx.count; i += 3) {
      const a = idx.getX(i + 1);
      idx.setX(i + 1, idx.getX(i + 2));
      idx.setX(i + 2, a);
    }
  } else {
    const p = m.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      for (let c = 0; c < 3; c++) {
        const a = p.getComponent(i + 1, c);
        p.setComponent(i + 1, c, p.getComponent(i + 2, c));
        p.setComponent(i + 2, c, a);
      }
    }
  }
  m.computeVertexNormals();
  return m;
}

/** a ducted electric fan in the intake of an engine (for air without oxygen): blades that turn, a blur disc when fast */
interface Rotor { group: Group; blades: Group; blur: Mesh; plain: Mesh; angle: number; speed: number }
interface Thruster { pivot: Group; glow: Mesh; flame: Mesh; len: number; level: number; rotor: Rotor }
/** a small manoeuvring thruster at p (ship frame) that pushes the ship along f; torque: unit p × f */
interface Puff { flame: Mesh; f: Vector3; torque: Vector3; level: number }

export interface ShipViewInput {
  /** engine swivel as in ShipState: 0 pushes forward, π/2 up, π back */
  nacelle: number;
  /** 0..1 thrust of the big engines */
  level: number;
  gear: boolean;
  /** linear push of the manoeuvring thrusters, ship frame, in units of their maximum (about −1..1) */
  rcs?: Vector3;
  /** turning, ship frame, in units of the maximum angular acceleration per axis */
  turn?: Vector3;
  /** flap deflection per axis (pitch, yaw, roll), −1..1; zero without air */
  flaps?: Vector3;
  /**
   * 0..1: how much of the engine thrust comes from breathing air (8.12.2026). In the air the flame is pale
   * blue and almost clear, like a jet; with the rocket it is orange-white.
   */
  air?: number;
  /** the speed over the speed of sound at the ship's height: over 1 the shock cone shows (0 without air) */
  mach?: number;
  /** air without oxygen (Newton): nothing burns in it, the engines push with electric propellers there and show no flame */
  noFire?: boolean;
}

export interface ShipView {
  group: Group;
  update(dt: number, time: number, o: ShipViewInput): void;
}

const COL = { main: 0xb8231f, accent: 0xd8b02a, dark: 0x1b1f24, glass: 0x10202e, flame: 0x9fd2ff, rocket: 0xffcf96 };

/** colours and extras of a variant: the Hyper-Falke is white and gold with pearl blue (19.12.2026) */
interface Style {
  col: typeof COL;
  /** the colour of the parts that are pearl blue in the variant (the Falke: the dark of its other parts) */
  pearl?: number;
  scale: number;
  extras?: (k: { ship: Group; add: (g: BufferGeometry, m: Material, parent?: Group) => Mesh; mMain: Material; mAcc: Material; mDark: Material; mPearl: Material }) => void;
}
const FALKE_STYLE: Style = { col: COL, scale: 1 };
const HYPER_COL = { main: 0xf3f0e8, accent: 0xd9ac3a, dark: 0x1c2a3a, glass: 0x0b2a40, flame: 0xb8e4ff, rocket: 0xcfe8ff };

export function buildFalke(): ShipView {
  return buildShip(FALKE_STYLE);
}

/** the Hyper-Falke: the Falke's rig (nacelles, flaps, thrusters) in white and gold with pearl blue, 1.25 times as big, with tank pods */
export function buildHyperfalke(): ShipView {
  return buildShip({
    col: HYPER_COL, pearl: 0x7fb4d6, scale: 1.25,
    extras: ({ add, mMain, mAcc, mDark, mPearl }) => {
      // two long tank pods under the inner wings with gold bands: the fuel for 7 km/s
      [-1, 1].forEach((s) => {
        const tank = new CapsuleGeometry(0.62, 6.2, 6, 16); tank.rotateX(Math.PI / 2);
        add(tank, mPearl).position.set(s * 2.05, -0.95, -1.2);
        [-2.2, 0.4].forEach((z) => { const band = new CylinderGeometry(0.66, 0.66, 0.2, 18); band.rotateX(Math.PI / 2); add(band, mAcc).position.set(s * 2.05, -0.95, z); });
        const pylon = new BoxGeometry(0.12, 0.7, 3.4); add(pylon, mMain).position.set(s * 2.05, -0.55, -1.2);
        const tip = new ConeGeometry(0.5, 0.9, 14); tip.rotateX(Math.PI / 2); add(tip, mAcc).position.set(s * 2.05, -0.95, 2.4);
      });
      // a gold spike on the nose and a dorsal fin, a pearl stripe along each side of the fuselage
      const spike = new ConeGeometry(0.07, 2.6, 8); spike.rotateX(Math.PI / 2); add(spike, mAcc).position.set(0, -0.05, 8.7);
      const dorsal = plate([[0, 0.2], [1.2, -1.9], [1.2, -3.2], [0, -3.2]], 0.1); dorsal.rotateZ(Math.PI / 2);
      add(dorsal, mAcc).position.set(0, 1.15, -3.2);
      [-1, 1].forEach((s) => { const st = new BoxGeometry(0.05, 0.14, 9); add(st, mDark).position.set(s * 1.33, 0.55, 0.2); });
    },
  });
}

function buildShip(style: Style): ShipView {
  const COL = style.col;
  const std = (color: number, rough: number, metal: number) => glossy(new MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: true }));
  const mMain = std(COL.main, 0.55, 0.35);
  const mAcc = std(COL.accent, 0.5, 0.18);
  const mDark = std(COL.dark, 0.6, 0.2);
  // pearl blue: a lustre that changes with the angle (only the variant; the Falke's pearl is its dark)
  const mPearl = style.pearl === undefined ? mDark : glossy(new MeshPhysicalMaterial({ color: style.pearl, roughness: 0.3, metalness: 0.55, clearcoat: 0.8, iridescence: 0.7, iridescenceIOR: 1.6, flatShading: true }));
  const mGlass = glossy(new MeshPhysicalMaterial({ color: COL.glass, roughness: 0.15, metalness: 0.2, clearcoat: 0.6, emissive: 0x0a1a28 }));
  const seg = 28;
  /** the flame of the engines: pale blue while they breathe air, orange-white with the rocket (8.12.2026) */
  const airCol = new Color(COL.flame).multiplyScalar(1.9);
  const rocketCol = new Color(COL.rocket).multiplyScalar(1.9);

  const ship = new Group();
  const thrusters: Thruster[] = [];
  const add = (geo: BufferGeometry, mat: Material, parent: Group = ship) => {
    const m = new Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const both = (fn: (s: number) => void) => [-1, 1].forEach(fn);
  const plateLR = (pts: number[][], th: number, mat: Material, y = 0, z = 0, zrot = 0) => {
    const g = plate(pts, th);
    const r = add(g, mat); r.position.set(0, y, z); r.rotation.z = -zrot;
    const l = add(mirrorX(g), mat); l.position.set(0, y, z); l.rotation.z = zrot;
  };
  const fin = (pts: number[][], th: number, mat: Material, x: number, y: number, z: number, cant: number, accPts: number[][]) => {
    const fg = new Group(); fg.position.set(x, y, z); fg.rotation.z = cant; ship.add(fg);
    add(plate(pts, th), mat, fg).rotation.z = Math.PI / 2;
    add(plate(accPts, th + 0.02), mAcc, fg).rotation.z = Math.PI / 2;
  };
  // swivelling engine; exhaust leaves along the pivot's -Z
  const engine = (pos: Vector3, r: number, len: number, flameLen: number) => {
    const pivot = new Group(); pivot.position.copy(pos); pivot.userData.swivel = true; ship.add(pivot);
    const body = new CylinderGeometry(r, r * 0.83, len, seg); body.rotateX(Math.PI / 2);
    add(body, mMain, pivot);
    add(new TorusGeometry(r, 0.13, 6, seg), mAcc, pivot).position.z = len / 2;
    const plain = add(new CircleGeometry(r * 0.86, seg), mDark, pivot);
    plain.position.z = len / 2 - 0.02;
    // the electric fan behind the intake ring: hub, seven pitched blades, and a pale disc when they turn too fast to see
    const rg = new Group(); rg.position.z = len / 2 + 0.03; rg.visible = false; pivot.add(rg);
    const blades = new Group(); rg.add(blades);
    const hub = new Mesh(new ConeGeometry(r * 0.16, 0.5, 16), mAcc); hub.rotation.x = Math.PI / 2; hub.position.z = 0.2; hub.userData.noCollide = true; blades.add(hub);
    const bladeGeo = new BoxGeometry(r * 0.72, 0.3, 0.035);
    for (let i = 0; i < 7; i++) {
      const arm = new Group(); arm.rotation.z = (i / 7) * Math.PI * 2; blades.add(arm);
      const bl = new Mesh(bladeGeo, mDark); bl.position.x = r * 0.5; bl.rotation.x = 0.45; bl.material = mPearl; bl.userData.noCollide = true; arm.add(bl);
    }
    const blur = new Mesh(new CircleGeometry(r * 0.84, seg), new MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide }));
    blur.position.z = 0.02; rg.add(blur);
    const rotor: Rotor = { group: rg, blades, blur, plain, angle: 0, speed: 0 };
    const noz = new CylinderGeometry(r * 0.83, r * 0.66, 0.7, seg, 1, true); noz.rotateX(Math.PI / 2);
    add(noz, mDark, pivot).position.z = -len / 2 - 0.3;
    const fr = r * 0.6, fz = -len / 2 - 0.4;
    const glow = new Mesh(new CircleGeometry(fr, seg), new MeshBasicMaterial({ color: rocketCol, side: DoubleSide }));
    glow.position.z = fz + 0.05; pivot.add(glow);
    const fl = new ConeGeometry(fr * 0.95, 1, seg, 1, true); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, -0.5);
    const flame = new Mesh(fl, new MeshBasicMaterial({ color: rocketCol, transparent: true, opacity: 0.75, blending: AdditiveBlending, depthWrite: false }));
    flame.position.z = fz; pivot.add(flame);
    thrusters.push({ pivot, glow, flame, len: flameLen, level: 0, rotor });
    return pivot;
  };

  const gear = new Group(); ship.add(gear);
  const legs = (pts: number[][], top: number, foot: number) => pts.forEach(([x, z]) => {
    add(new CylinderGeometry(0.12, 0.12, top - foot, 6), mDark, gear).position.set(x, (top + foot) / 2, z);
    add(new CylinderGeometry(0.45, 0.5, 0.15, 16), mDark, gear).position.set(x, foot, z);
  });

  // fuselage, nose, canopy, spine
  add(loft([
    { z: 7.4, w: 0.06, t: 0.06, b: 0.06, y: -0.05 }, { z: 6.2, w: 0.5, t: 0.42, b: 0.32, y: -0.05 },
    { z: 4.4, w: 0.95, t: 0.78, b: 0.55 }, { z: 2.0, w: 1.3, t: 0.98, b: 0.72 }, { z: -1.5, w: 1.4, t: 0.95, b: 0.75 },
    { z: -4.6, w: 1.05, t: 0.72, b: 0.62 }, { z: -6.6, w: 0.75, t: 0.5, b: 0.48 },
  ]), mMain);
  const nose = loft([{ z: 7.5, w: 0.03, t: 0.03, b: 0.03, y: -0.05 }, { z: 6.6, w: 0.37, t: 0.31, b: 0.24, y: -0.05 }, { z: 6.25, w: 0.5, t: 0.43, b: 0.33, y: -0.05 }]);
  nose.scale(1.02, 1.02, 1); add(nose, mDark);
  const can = new SphereGeometry(1, seg, 16, 0, Math.PI * 2, 0, Math.PI / 2); can.scale(0.68, 0.62, 2.3);
  add(can, mGlass).position.set(0, 0.72, 3.3);
  add(new BoxGeometry(0.7, 0.5, 5.5), mMain).position.set(0, 0.95, -2.2);
  both((s) => { const ib = add(new BoxGeometry(0.5, 0.7, 2.2), mPearl); ib.position.set(s * 1.25, 0.25, 1.4); ib.rotation.y = s * 0.12; });
  // inner delta wing up to the engines (the outer wings swivel with them, below), canards
  plateLR([[1.0, 1.4], [2.6, 0.16], [2.6, -4.91], [1.0, -5.4]], 0.22, mMain, -0.15, 0, 0.04);
  plateLR([[1.0, 4.4], [2.3, 3.4], [2.3, 2.9], [1.0, 3.2]], 0.12, mMain, 0.15);
  // twin fins, sensor pods, stripes
  both((s) => fin([[0, 0], [2.6, -2.2], [2.7, -3.4], [0, -2.8]], 0.16, mMain, s * 0.9, 0.9, -3.6, s * -0.38, [[2.1, -1.8], [2.6, -2.2], [2.7, -3.4], [2.1, -3.2]]));
  both((s) => { const st = add(new BoxGeometry(0.06, 0.18, 6), mAcc); st.position.set(s * 1.36, 0.25, 0.4); st.rotation.y = s * 0.03; });
  // two swivelling nacelles, each carrying its outer wing (with accent tip and sensor pod): they point
  // where the engine points. Shapes are given in the ship frame with the engines forward, then moved
  // into the pivot (at x ±3.4, y 0.1, z -2.7; must match FALKE.swivel.pivot).
  const outerWing = plate([[4.15, -1.04], [5.9, -2.4], [6.2, -3.8], [4.15, -4.43]], 0.22);
  const outerTip = plate([[5.2, -1.9], [5.95, -2.45], [6.2, -3.8], [5.2, -3.95]], 0.24);
  const pivots: Group[] = [];
  both((s) => {
    const pv = engine(new Vector3(s * 3.4, 0.1, -2.7), 0.72, 3.8, 4);
    pivots.push(pv);
    const into = (g: BufferGeometry) => (s > 0 ? g.clone() : mirrorX(g)).translate(-s * 3.4, -0.25, 2.7);
    add(into(outerWing), mMain, pv);
    add(into(outerTip), mAcc, pv);
    const pod = new CapsuleGeometry(0.28, 2.2, 4, 12); pod.rotateX(Math.PI / 2);
    add(pod, mPearl, pv).position.set(s * 1.2, -0.65, 0.5);
    // axle into the inner wing
    const ax = new CylinderGeometry(0.24, 0.24, 0.5, 12); ax.rotateZ(Math.PI / 2);
    add(ax, mDark).position.set(s * 2.62, 0.1, -2.7);
  });
  legs([[0, 4.6], [-2.2, -2.8], [2.2, -2.8]], -0.5, -2.75);

  // small manoeuvring thrusters: nozzle and flame, exhaust against the push
  const puffs: Puff[] = [];
  const puffGeo = new ConeGeometry(0.17, 1, 10, 1, true); puffGeo.rotateX(-Math.PI / 2); puffGeo.translate(0, 0, -0.5);
  const puffMat = new MeshBasicMaterial({ color: new Color(COL.rocket).multiplyScalar(1.6), transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false });
  const nozGeo = new CylinderGeometry(0.1, 0.15, 0.22, 10); nozGeo.rotateX(-Math.PI / 2);
  const back = new Vector3(0, 0, -1);
  const puff = (p: number[], push: number[]) => {
    const f = new Vector3(...push).normalize();
    const g = new Group(); g.position.set(p[0], p[1], p[2]);
    g.quaternion.copy(new Quaternion().setFromUnitVectors(back, f.clone().negate()));
    ship.add(g);
    add(nozGeo, mDark, g);
    const flame = new Mesh(puffGeo, puffMat); flame.position.z = -0.1; flame.visible = false; g.add(flame);
    puffs.push({ flame, f, torque: new Vector3(...p).cross(f).normalize(), level: 0 });
  };
  both((s) => {
    // nose and tail: sideways (yaw), up and down (pitch)
    puff([s * 0.62, 0, 5.4], [-s, 0, 0]);
    puff([s * 0.82, 0, -6.1], [-s, 0, 0]);
    puff([0, s * 0.5, 5.6], [0, -s, 0]);
    puff([0, s * 0.55, -6.3], [0, -s, 0]);
    // ends of the inner wings: up and down (roll)
    puff([s * 2.45, -0.3, -4.5], [0, 1, 0]);
    puff([s * 2.45, -0.3, -4.5], [0, -1, 0]);
    // braking at the nose, pushing at the tail
    puff([s * 0.75, -0.25, 5.0], [0, 0, -1]);
    puff([s * 0.45, -0.1, -6.6], [0, 0, 1]);
  });

  // flaps: each hinges along A→B and reaches len behind it (away from the hint aft); the deflection lifts the
  // trailing edge towards side. mix turns (pitch, yaw, roll) into its angle.
  const flaps: { pivot: Group; mix: Vector3; angle: number }[] = [];
  const hinge = new Vector3(), aftV = new Vector3(), sideV = new Vector3(), basis = new Matrix4();
  const flap = (parent: Group, a: number[], b: number[], len: number, th: number, aft: number[], side: number[], mix: number[]) => {
    const A = new Vector3(...a), B = new Vector3(...b);
    hinge.subVectors(B, A).normalize();
    aftV.set(aft[0], aft[1], aft[2]).addScaledVector(hinge, -hinge.dot(aftV.set(aft[0], aft[1], aft[2]))).normalize();
    // local x along the hinge, local -z aft, local y = z × x; flip x so local y leans towards side
    sideV.crossVectors(aftV.clone().negate(), hinge);
    if (sideV.dot(new Vector3(...side)) < 0) hinge.negate();
    const zl = aftV.clone().negate(), yl = new Vector3().crossVectors(zl, hinge);
    const g = new Group();
    g.position.addVectors(A, B).multiplyScalar(0.5);
    g.quaternion.setFromRotationMatrix(basis.makeBasis(hinge, yl, zl));
    parent.add(g);
    const pivot = new Group(); g.add(pivot);
    add(new BoxGeometry(A.distanceTo(B), th, len), mAcc, pivot).position.z = -len / 2;
    flaps.push({ pivot, mix: new Vector3(...mix), angle: 0 });
  };
  both((s) => {
    // elevons on the inner wing: pitch and roll (nose down = positive pitch: trailing edges down)
    flap(ship, [s * 1.2, -0.2, -4.85], [s * 2.5, -0.2, -4.45], 0.5, 0.26, [0, 0, -1], [0, 1, 0], [-1, 0, -s]);
    // ailerons on the outer wing, turning with it: roll
    flap(pivots[s > 0 ? 1 : 0], [s * 1.0, -0.25, -1.25], [s * 2.5, -0.25, -0.8], 0.45, 0.26, [0, 0, -1], [0, 1, 0], [0, 0, -s]);
    // canard flaps: pitch the other way round
    flap(ship, [s * 1.1, 0.15, 3.45], [s * 2.2, 0.15, 3.2], 0.4, 0.16, [0, 0, -1], [0, 1, 0], [1, 0, 0]);
  });
  // rudders on the canted fins (in the fin's own frame: span along y, chord along -z)
  ship.children.filter((c) => c instanceof Group && c.position.z === -3.6 && c.position.y === 0.9).forEach((fg) => {
    flap(fg as Group, [0, 0.35, -2.55], [0, 2.35, -2.95], 0.55, 0.2, [0, 0, -1], [1, 0, 0], [0, 1, 0]);
  });

  style.extras?.({ ship, add, mMain, mAcc, mDark, mPearl });
  ship.scale.setScalar(style.scale);
  let tilt = -Math.PI / 2;
  let gearOut = 1;
  /** 0 = rocket, 1 = breathing air: the flame glides from orange-white to pale blue */
  let airMix = 0;
  // the shock cone of supersonic flight (8.12.2026): from the nose backwards, as wide as the Mach angle
  const shockGeo = new ConeGeometry(2.6, 14, 28, 1, true);
  shockGeo.rotateX(Math.PI / 2); // the apex forward at the nose (+Z), the base at the tail
  const shockMat = new MeshBasicMaterial({ color: 0xe8f4ff, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide });
  const shock = new Mesh(shockGeo, shockMat);
  shock.visible = false;
  ship.add(shock);
  return {
    group: ship,
    update(dt, time, o) {
      // the physics already turns the engines at their pace; this only smooths the last bit, the short way
      tilt += angleDiff(-o.nacelle, tilt) * Math.min(1, dt * 12);
      airMix += ((o.air ?? 0) - airMix) * Math.min(1, dt * 4);
      // over the speed of sound the cone shows, wider the closer to Mach 1 (half angle asin 1/M)
      const mach = o.mach ?? 0;
      shock.visible = mach > 1.02;
      if (shock.visible) {
        const s = Math.min(6, 5.4 / Math.sqrt(mach * mach - 1));
        shock.scale.set(s, s, 1);
        shockMat.opacity = Math.min(0.14, (mach - 1) * 0.05);
      }
      gearOut += ((o.gear ? 1 : 0) - gearOut) * Math.min(1, dt * 4);
      gear.scale.y = Math.max(0.05, gearOut);
      gear.position.y = (1 - gearOut) * -0.5;
      gear.visible = gearOut > 0.06;
      thrusters.forEach((t, i) => {
        t.pivot.rotation.x = tilt;
        t.level += (o.level - t.level) * Math.min(1, dt * 6);
        const flick = 1 + Math.sin(time * 40 + i * 2) * 0.06 + Math.sin(time * 23 + i) * 0.05;
        // without oxygen the part of the thrust that comes from the air has no flame (the rocket part does)
        const lit = o.noFire ? 1 - airMix : 1;
        t.flame.scale.set(1, 1, Math.max(0.001, t.level * t.len * flick * lit));
        t.flame.visible = t.level > 0.02 && lit > 0.03;
        // without oxygen the intake shows the electric fan: slowly turning at rest, fast with thrust in the air, then a blur
        const ro = t.rotor;
        ro.group.visible = !!o.noFire;
        if (o.noFire) {
          const want = 4 + (o.air ?? 0) * t.level * 140;
          ro.speed += (want - ro.speed) * Math.min(1, dt * 2.5);
          ro.angle += ro.speed * dt;
          ro.blades.rotation.z = ro.angle;
          ro.blades.visible = ro.speed < 90;
          (ro.blur.material as MeshBasicMaterial).opacity = Math.min(0.4, Math.max(0, (ro.speed - 25) / 120));
          ro.blur.visible = ro.speed > 25;
        }
        const fm = t.flame.material as MeshBasicMaterial;
        fm.color.copy(rocketCol).lerp(airCol, airMix);
        fm.opacity = 0.75 - 0.45 * airMix; // in the air almost clear, like a jet
        (t.glow.material as MeshBasicMaterial).color.copy(fm.color).multiplyScalar((0.2 + t.level * 0.8) * (o.noFire ? 0.15 + 0.85 * lit : 1));
      });
      flaps.forEach((f) => {
        const want = o.flaps ? Math.max(-1, Math.min(1, f.mix.dot(o.flaps))) * 0.45 : 0;
        f.angle += (want - f.angle) * Math.min(1, dt * 10);
        f.pivot.rotation.x = f.angle;
      });
      puffs.forEach((u, i) => {
        let want = 0;
        if (o.rcs) want += u.f.dot(o.rcs);
        if (o.turn) want += u.torque.dot(o.turn);
        u.level += (Math.min(1, Math.max(0, want)) - u.level) * Math.min(1, dt * 15);
        u.flame.visible = u.level > 0.05;
        const flick = 1 + Math.sin(time * 53 + i * 1.7) * 0.12;
        u.flame.scale.set(0.6 + u.level * 0.6, 0.6 + u.level * 0.6, Math.max(0.001, (0.4 + u.level * 1.8) * flick));
      });
    },
  };
}

/**
 * the Falke's shape as triangles for contacts, from the model itself: everything solid (no flames, glows
 * or exhaust), split into the fixed part and the part that turns with the engines, with the engines
 * forward (nacelle 0), in the ship frame. The gear counts as out.
 */
export function collisionOf(view: ShipView = buildFalke()): { fixed: Float32Array; swivel: Float32Array } {
  const fixed: number[] = [], swivel: number[] = [];
  const root = view.group;
  const size = root.scale.x; // the variants are bigger: the triangles are given at their size
  root.position.set(0, 0, 0);
  root.quaternion.identity();
  root.scale.set(1, 1, 1);
  root.updateMatrixWorld(true);
  const v = new Vector3();
  root.traverse((o) => {
    if (!(o instanceof Mesh) || o.material instanceof MeshBasicMaterial || o.userData.noCollide) return;
    // under an engine pivot: turns with the engines
    let turns = false;
    for (let p = o.parent; p && p !== root; p = p.parent) if (p.userData.swivel) turns = true;
    const g = o.geometry as BufferGeometry, pos = g.attributes.position, idx = g.index;
    const out = turns ? swivel : fixed;
    const n = idx ? idx.count : pos.count;
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(o.matrixWorld).multiplyScalar(size);
      out.push(v.x, v.y, v.z);
    }
  });
  return { fixed: Float32Array.from(fixed), swivel: Float32Array.from(swivel) };
}
