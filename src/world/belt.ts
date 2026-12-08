// The small rocks of the asteroid belt (under 70 m radius at Groß): no gravity, only obstacles. There are far
// too many to keep, so they come from fixed random values: the belt is cut into rings ("bands") of one cell
// width, each turning as a whole at the speed of a circular orbit at its middle; each cell of a band holds a
// few rocks. Only the cells near the camera are made, and a rock is drawn only where it is big enough to see.
// A rock moves on its band's circle, slightly tilted, so it rises and sinks over an orbit like a real one.
// From far away a band of dust shows where the belt is.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, MeshStandardMaterial,
  Points, PointsMaterial, Quaternion, Vector3,
} from 'three';
import { BELT_IN, BELT_OUT } from '../systems/standard';
import type { Body, StarSystem } from '../systems/system';
import { rng, simplex3 } from './noise';

/** one rock: where it is (sun frame), how it moves, how big */
export interface BeltRock {
  pos: Vector3;
  vel: Vector3;
  radius: number;
}

interface Tier {
  /** cell size and band width, m (Groß) */
  cell: number;
  /** mean rocks per cell */
  perCell: number;
  /** radius range, m (Groß) */
  rMin: number;
  rMax: number;
  /** how far cells are made, m (Groß) */
  range: number;
}
/** small rocks close by, bigger ones further: both reach about as far as they can be seen */
const TIERS: Tier[] = [
  { cell: 200, perCell: 2.5, rMin: 1.5, rMax: 15, range: 1800 },
  { cell: 1000, perCell: 1.3, rMin: 15, rMax: 70, range: 11000 },
];
/** a rock is drawn up to this many times its radius away (and a little more) */
const SEE = 150;
/** the belt's thickness: rocks swing up to this far (m, Groß) out of the plane */
const THICK = 900;
const VARIANTS = 5;
const MAX_PER_VARIANT = 1200;
const KINDS = [new Color(0x7a7063), new Color(0x3c3834), new Color(0x7d7a76)];

interface Rock {
  /** circle radius, angle at time 0, tilt and its direction, size, spin */
  r: number;
  l0: number;
  tilt: number;
  node: number;
  radius: number;
  variant: number;
  color: Color;
  axis: Vector3;
  spinRate: number;
}

interface Cell {
  rocks: Rock[];
  used: number;
}

/** a lumpy rock: an icosahedron pushed in and out by noise */
function rockGeometry(seed: number): BufferGeometry {
  const g = new IcosahedronGeometry(1, 2);
  const n = simplex3(seed);
  const p = g.attributes.position as BufferAttribute;
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.22 * n(v.x * 1.3, v.y * 1.3, v.z * 1.3) + 0.08 * n(v.x * 4 + 9, v.y * 4, v.z * 4);
    v.multiplyScalar(k);
    // a little longer one way
    v.x *= 1 + 0.25 * ((seed % 3) / 2);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export class Belt {
  /** drawn at the render origin (positions relative to the camera's sun-frame position) */
  readonly group = new Group();
  /** the dust band, in the sun frame (add to the world group) */
  readonly dust: Points;
  private meshes: InstancedMesh[] = [];
  private cells = new Map<string, Cell>();
  private frame = 0;
  private gm: number;
  private k: number;
  private bodies: Body[];
  private m = new Matrix4();
  private q = new Quaternion();
  private s = new Vector3();
  private p = new Vector3();
  private v = new Vector3();
  private o = new Vector3();

  constructor(sys: StarSystem) {
    this.k = sys.scale;
    this.gm = sys.sun.def.gm;
    this.bodies = sys.bodies.filter((b) => b.def.archetype === 'brocken');
    const mat = new MeshStandardMaterial({ roughness: 0.95, metalness: 0.05, flatShading: true });
    for (let i = 0; i < VARIANTS; i++) {
      const im = new InstancedMesh(rockGeometry(31 + i * 17), mat, MAX_PER_VARIANT);
      im.count = 0;
      im.frustumCulled = false;
      im.setColorAt(0, KINDS[0]);
      this.meshes.push(im);
      this.group.add(im);
    }
    // dust: many faint points in the belt, turning with its middle
    const N = 40000, r = rng(991), pos = new Float32Array(N * 3), k = this.k;
    for (let i = 0; i < N; i++) {
      const rr = (BELT_IN + (BELT_OUT - BELT_IN) * r()) * k, l = r() * Math.PI * 2;
      const z = (r() + r() + r() - 1.5) * THICK * 1.2 * k;
      pos[i * 3] = rr * Math.cos(l);
      pos[i * 3 + 1] = z;
      pos[i * 3 + 2] = rr * Math.sin(l);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    this.dust = new Points(g, new PointsMaterial({
      color: 0x8a7e6c, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending,
    }));
    this.dust.frustumCulled = false;
  }

  /** angular speed of a circle of radius r (sun frame, real metres) */
  private n(r: number) {
    return Math.sqrt(this.gm / (r * r * r));
  }

  private cell(tier: number, band: number, j: number, cells: number): Cell {
    const key = `${tier}:${band}:${j}`;
    let c = this.cells.get(key);
    if (c) {
      c.used = this.frame;
      return c;
    }
    const T = TIERS[tier], k = this.k;
    const rnd = rng((tier * 1000003 + band * 7919 + j * 104729) ^ 0x5bd1e995);
    // Poisson-like count around the mean
    let count = 0;
    for (let x = rnd(); x > Math.exp(-T.perCell) && count < 12; x *= rnd()) count++;
    const r0 = (BELT_IN + band * T.cell) * k, dl = (Math.PI * 2) / cells;
    const rocks: Rock[] = [];
    for (let i = 0; i < count; i++) {
      const u = rnd();
      // many small, few big
      const radius = T.rMin * (T.rMax / T.rMin) ** (u * u * u) * k;
      rocks.push({
        r: r0 + rnd() * T.cell * k,
        l0: (j + rnd()) * dl,
        // the swing out of the plane: mostly small, some up to THICK
        tilt: Math.asin(Math.min(0.5, ((rnd() + rnd() - 1) * THICK * k) / r0)),
        node: rnd() * Math.PI * 2,
        radius,
        variant: Math.floor(rnd() * VARIANTS),
        color: KINDS[Math.floor(rnd() * 3)].clone().multiplyScalar(0.8 + 0.4 * rnd()),
        axis: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
        spinRate: (rnd() - 0.5) * 0.2,
      });
    }
    c = { rocks, used: this.frame };
    this.cells.set(key, c);
    return c;
  }

  /** where a rock is at time t: on its band's circle, tilted (sun frame); velocity too */
  private place(rock: Rock, nBand: number, t: number, pos: Vector3, vel: Vector3) {
    const l = rock.l0 + nBand * t;
    // the circle, tilted about the line of nodes, like planeDir in kepler.ts
    const u = l - rock.node, cu = Math.cos(u), su = Math.sin(u), ci = Math.cos(rock.tilt), si = Math.sin(rock.tilt);
    const cn = Math.cos(rock.node), sn = Math.sin(rock.node);
    const x = cu, y = su * si, z = su * ci;
    pos.set(x * cn - z * sn, y, x * sn + z * cn).multiplyScalar(rock.r);
    const vx = -su, vy = cu * si, vz = cu * ci;
    vel.set(vx * cn - vz * sn, vy, vx * sn + vz * cn).multiplyScalar(rock.r * nBand);
  }

  /** every rock of the cells within range of p (sun frame) at time t */
  private each(p: Vector3, t: number, extra: number, fn: (rock: Rock, pos: Vector3, vel: Vector3) => void) {
    const k = this.k;
    const rp = Math.hypot(p.x, p.z), lp = Math.atan2(p.z, p.x);
    TIERS.forEach((T, ti) => {
      const range = Math.min(T.range * k, extra > 0 ? extra : Infinity);
      if (Math.abs(p.y) > THICK * k + range) return;
      const w = T.cell * k;
      const b0 = Math.max(0, Math.floor((rp - range - BELT_IN * k) / w)), b1 = Math.min(Math.ceil(((BELT_OUT - BELT_IN) * k) / w) - 1, Math.floor((rp + range - BELT_IN * k) / w));
      for (let b = b0; b <= b1; b++) {
        const rb = BELT_IN * k + (b + 0.5) * w;
        const nb = this.n(rb);
        const cells = Math.round((2 * Math.PI * rb) / w);
        const dl = (2 * Math.PI) / cells;
        // which cells are near the camera now: they have turned by nb·t since time 0
        const lc = lp - nb * t, half = range / rb;
        const j0 = Math.floor((lc - half) / dl), j1 = Math.floor((lc + half) / dl);
        for (let j = j0; j <= j1; j++) {
          const jj = ((j % cells) + cells) % cells;
          for (const rock of this.cell(ti, b, jj, cells).rocks) {
            this.place(rock, nb, t, this.p, this.v);
            fn(rock, this.p, this.v);
          }
        }
      }
    });
  }

  /** a rock inside or right beside a belt body is left out (the bodies move through the bands) */
  private blocked(pos: Vector3, radius: number): boolean {
    for (const b of this.bodies) {
      if (pos.distanceToSquared(b.position) < (b.def.radius * 1.5 + radius) ** 2) return true;
    }
    return false;
  }

  /** draws the rocks near the camera; camHelio: the render origin in the sun frame. Positions of the belt bodies must be set. */
  update(t: number, camHelio: Vector3) {
    this.frame++;
    const counts = new Array(VARIANTS).fill(0);
    this.each(camHelio, t, 0, (rock, pos) => {
      const d = this.o.copy(pos).sub(camHelio).length();
      if (d > SEE * rock.radius + 300 * this.k) return;
      if (this.blocked(pos, rock.radius)) return;
      const im = this.meshes[rock.variant], i = counts[rock.variant];
      if (i >= MAX_PER_VARIANT) return;
      counts[rock.variant]++;
      this.q.setFromAxisAngle(rock.axis, rock.spinRate * t);
      this.s.setScalar(rock.radius);
      this.m.compose(this.o.copy(pos).sub(camHelio), this.q, this.s);
      im.setMatrixAt(i, this.m);
      im.setColorAt(i, rock.color);
    });
    this.meshes.forEach((im, v) => {
      im.count = counts[v];
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    });
    // the dust turns with the belt's middle
    this.dust.rotation.y = -this.n(((BELT_IN + BELT_OUT) / 2) * this.k) * t;
    // forget cells not used for a while
    if (this.frame % 120 === 0) for (const [key, c] of this.cells) if (this.frame - c.used > 240) this.cells.delete(key);
  }

  /** the rocks within range of p (sun frame) at time t, for collisions; bodies' positions must be set */
  near(p: Vector3, t: number, range: number, out: BeltRock[]): BeltRock[] {
    out.length = 0;
    this.each(p, t, range, (rock, pos, vel) => {
      if (pos.distanceTo(p) > range + rock.radius) return;
      if (this.blocked(pos, rock.radius)) return;
      out.push({ pos: pos.clone(), vel: vel.clone(), radius: rock.radius * 0.92 });
    });
    return out;
  }
}
