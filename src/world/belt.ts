// The small rocks of the asteroid belt and of planetary rings: no gravity, only obstacles. There are far
// too many to keep, so they come from fixed random values: a field is cut into rings ("bands") of one cell
// width, each turning as a whole at the speed of a circular orbit at its middle; each cell of a band holds a
// few rocks. Only the cells near the camera are made, and a rock is drawn only where it is big enough to see.
// A rock moves on its band's circle, slightly tilted, so it rises and sinks over an orbit like a real one.
// The belt circles the sun in the reference plane; a ring circles its planet in the planet's equator, and
// has gaps. From far away the belt shows a band of dust, a ring a disk (see ring.ts).
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, MeshStandardMaterial,
  Points, PointsMaterial, Quaternion, Vector3,
} from 'three';
import { TriMesh } from '../physics/trimesh';
import { BELT_IN, BELT_OUT } from '../systems/standard';
import type { BodyData } from '../systems/data';
import type { Body, StarSystem } from '../systems/system';
import { rng, simplex3 } from './noise';

/** one rock: where it is (sun frame), how it moves and turns, how big; its exact shape for close contacts */
export interface BeltRock {
  pos: Vector3;
  vel: Vector3;
  /** a ball that stands for it (its mean size), m */
  radius: number;
  /** nothing of it reaches further from pos than this, m */
  bound: number;
  /** its attitude and angular velocity (world, rad/s): it turns slowly, like it is drawn */
  rot: Quaternion;
  spin: Vector3;
  /** its triangles at its size, body frame: what is drawn is what one bumps into */
  mesh: TriMesh;
}

export interface Tier {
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

/** what a field is: where, how wide and thick, around what, and its rocks */
export interface FieldSpec {
  /** what it circles; null: the sun */
  center: Body | null;
  /** from and to (m, Groß, from the centre); the rocks swing up to thick out of the plane */
  inner: number;
  outer: number;
  thick: number;
  /** empty rings within (m, Groß) */
  gaps: [number, number][];
  /** turns the field's own frame (plane y = 0, moving from +x towards +z) into the centre's frame */
  plane: Quaternion;
  tiers: Tier[];
  /** colours the rocks are drawn from */
  kinds: number[];
  /** how much darker or lighter one rock may be than its kind, 0..1 */
  shade: number;
  seed: number;
  /** bodies that move through it: no rocks right beside them */
  avoid: Body[];
}

/** small rocks close by, bigger ones further: both reach about as far as they can be seen */
const BELT_TIERS: Tier[] = [
  { cell: 200, perCell: 2.5, rMin: 1.5, rMax: 15, range: 1800 },
  { cell: 1000, perCell: 1.3, rMin: 15, rMax: 70, range: 11000 },
];
/** the belt's thickness: rocks swing up to this far (m, Groß) out of the plane */
const THICK = 900;
/** a rock is drawn up to this many times its radius away (and a little more) */
const SEE = 150;
const VARIANTS = 5;
const MAX_PER_VARIANT = 1200;

/** the asteroid belt of the standard system */
export function beltSpec(sys: StarSystem): FieldSpec {
  return {
    center: null, inner: BELT_IN, outer: BELT_OUT, thick: THICK, gaps: [], plane: new Quaternion(), tiers: BELT_TIERS,
    kinds: [0x7a7063, 0x3c3834, 0x7d7a76], shade: 0.4, seed: 0,
    avoid: sys.bodies.filter((b) => b.def.archetype === 'brocken' && !b.parent),
  };
}

/** a planet's rings, from its data: in its equator (its spin axis, else its orbit's pole), around it */
export function ringSpec(sys: StarSystem, body: Body, rings: NonNullable<BodyData['rings']>, seed: number): FieldSpec {
  const axis = body.def.spin ? body.def.spin.axis.clone() : body.orbit ? new Vector3().crossVectors(body.orbit.P, body.orbit.Q).normalize() : new Vector3(0, -1, 0);
  return {
    center: body, inner: rings.inner, outer: rings.outer, thick: rings.thick, gaps: rings.gaps,
    plane: new Quaternion().setFromUnitVectors(new Vector3(0, -1, 0), axis),
    // ice: much smaller and denser than the belt, a few boulders
    tiers: [
      { cell: 60, perCell: 3, rMin: 0.6, rMax: 5, range: 700 },
      { cell: 300, perCell: 1.6, rMin: 5, rMax: 22, range: 3300 },
    ],
    // frost-white since 0.6.64: the ring particles are coated with frozen air (plan 13.34)
    kinds: [0xf2f6fa, 0xe2ebf2, 0xcdd9e2], shade: 0.2, seed,
    avoid: sys.bodies.filter((b) => b.parent === body && b.orbit && b.orbit.a < rings.outer * sys.scale * 1.5),
  };
}

/**
 * how full a field is at distance r from its centre (m, Groß): 0 in a gap and outside, up to 1, with soft
 * edges and bands of more and less, the same for the rocks and the disk that stands for them from afar
 */
export function fieldDensity(f: Pick<FieldSpec, 'inner' | 'outer' | 'gaps' | 'seed'>, r: number): number {
  const w = (f.outer - f.inner) * 0.03;
  let d = smoothstep(f.inner, f.inner + w, r) * (1 - smoothstep(f.outer - w, f.outer, r));
  for (const [a, b] of f.gaps) {
    const g = Math.min(w, (b - a) * 0.15);
    d *= 1 - smoothstep(a, a + g, r) * (1 - smoothstep(b - g, b, r));
  }
  if (f.gaps.length === 0 && f.seed === 0) return d;
  // bands: a few broad ones and many fine ones, never quite empty
  const u = (r - f.inner) / (f.outer - f.inner);
  const bands = 0.62 + 0.22 * Math.sin(u * 17 + f.seed) + 0.1 * Math.sin(u * 61 + 2 * f.seed) + 0.06 * Math.sin(u * 151);
  return d * Math.min(1, Math.max(0.15, bands));
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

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
  /** its triangles at its size, made when something first comes close */
  mesh?: TriMesh;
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
  /** the dust band of the belt, in the sun frame (add to the world group); null for a ring */
  readonly dust: Points | null = null;
  private meshes: InstancedMesh[] = [];
  /** per variant: the triangles at radius 1 (9 numbers each), and how far the shape reaches */
  private shapes: { tris: Float32Array; bound: number }[] = [];
  private cells = new Map<string, Cell>();
  private frame = 0;
  private gm: number;
  private k: number;
  private f: FieldSpec;
  private qi = new Quaternion();
  private kinds: Color[];
  private m = new Matrix4();
  private q = new Quaternion();
  private s = new Vector3();
  private p = new Vector3();
  private v = new Vector3();
  private o = new Vector3();
  private lp = new Vector3();

  constructor(sys: StarSystem, spec: FieldSpec = beltSpec(sys)) {
    this.k = sys.scale;
    this.f = spec;
    this.gm = spec.center ? spec.center.def.gm : sys.sun.def.gm;
    this.qi.copy(spec.plane).invert();
    this.kinds = spec.kinds.map((c) => new Color(c));
    const mat = new MeshStandardMaterial({ roughness: 0.95, metalness: 0.05, flatShading: true });
    for (let i = 0; i < VARIANTS; i++) {
      const geo = rockGeometry(31 + i * 17 + spec.seed * 101);
      this.shapes.push(trianglesOf(geo));
      const im = new InstancedMesh(geo, mat, MAX_PER_VARIANT);
      im.count = 0;
      im.frustumCulled = false;
      im.setColorAt(0, this.kinds[0]);
      this.meshes.push(im);
      this.group.add(im);
    }
    if (spec.center) return;
    // the belt's dust: many faint points in it, turning with its middle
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
      // like the stars: no fog (the belt lies hundreds of km out, in the fog's reach, and the fog made it black
      // at night), drawn before the sky, which covers it by day and in thick air
      fog: false,
    }));
    this.dust.renderOrder = -2;
    this.dust.frustumCulled = false;
  }

  get spec(): FieldSpec {
    return this.f;
  }

  /** angular speed of a circle of radius r (real metres) */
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
    const T = this.f.tiers[tier], k = this.k;
    const rnd = rng((tier * 1000003 + band * 7919 + j * 104729 + this.f.seed * 15485863) ^ 0x5bd1e995);
    const r0 = (this.f.inner + band * T.cell) * k, dl = (Math.PI * 2) / cells;
    // Poisson-like count around the mean, less where the field is thin
    const mean = T.perCell * fieldDensity(this.f, this.f.inner + (band + 0.5) * T.cell);
    let count = 0;
    for (let x = rnd(); x > Math.exp(-mean) && count < 12; x *= rnd()) count++;
    const rocks: Rock[] = [];
    const thick = this.f.thick * k;
    for (let i = 0; i < count; i++) {
      const u = rnd();
      // many small, few big
      const radius = T.rMin * (T.rMax / T.rMin) ** (u * u * u) * k;
      const r = r0 + rnd() * T.cell * k;
      // a rock in a gap belongs to its edge: leave it out
      if (fieldDensity(this.f, r / k) < 0.02) continue;
      rocks.push({
        r,
        l0: (j + rnd()) * dl,
        // the swing out of the plane: mostly small, some up to the thickness
        tilt: Math.asin(Math.min(0.5, ((rnd() + rnd() - 1) * thick) / r0)),
        node: rnd() * Math.PI * 2,
        radius,
        variant: Math.floor(rnd() * VARIANTS),
        color: this.kinds[Math.floor(rnd() * this.kinds.length)].clone().multiplyScalar(1 - this.f.shade / 2 + this.f.shade * rnd()),
        axis: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
        spinRate: (rnd() - 0.5) * 0.2,
      });
    }
    c = { rocks, used: this.frame };
    this.cells.set(key, c);
    return c;
  }

  /** where a rock is at time t: on its band's circle, tilted; in the field's own frame (written to pos, vel) */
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

  /** every rock of the cells within range of p (sun frame) at time t, given in the sun frame */
  private each(p: Vector3, t: number, extra: number, fn: (rock: Rock, pos: Vector3, vel: Vector3) => void) {
    const k = this.k, f = this.f, c = f.center;
    // the point in the field's own frame
    const lp = this.lp.copy(p);
    if (c) lp.sub(c.position);
    lp.applyQuaternion(this.qi);
    const rp = Math.hypot(lp.x, lp.z), ang = Math.atan2(lp.z, lp.x);
    f.tiers.forEach((T, ti) => {
      // for contacts: also the cells of rocks whose centre is further, but whose shape reaches in
      const range = Math.min(T.range * k, extra > 0 ? extra + T.rMax * k * 1.6 : Infinity);
      if (Math.abs(lp.y) > f.thick * k + range) return;
      const w = T.cell * k;
      const b0 = Math.max(0, Math.floor((rp - range - f.inner * k) / w)), b1 = Math.min(Math.ceil(((f.outer - f.inner) * k) / w) - 1, Math.floor((rp + range - f.inner * k) / w));
      for (let b = b0; b <= b1; b++) {
        const rb = f.inner * k + (b + 0.5) * w;
        const nb = this.n(rb);
        const cells = Math.round((2 * Math.PI * rb) / w);
        const dl = (2 * Math.PI) / cells;
        // which cells are near the camera now: they have turned by nb·t since time 0
        const lc = ang - nb * t, half = Math.min(Math.PI, range / rb);
        const j0 = Math.floor((lc - half) / dl), j1 = Math.floor((lc + half) / dl);
        for (let j = j0; j <= j1; j++) {
          const jj = ((j % cells) + cells) % cells;
          for (const rock of this.cell(ti, b, jj, cells).rocks) {
            this.place(rock, nb, t, this.p, this.v);
            this.p.applyQuaternion(f.plane);
            this.v.applyQuaternion(f.plane);
            if (c) {
              this.p.add(c.position);
              this.v.add(c.velocity);
            }
            fn(rock, this.p, this.v);
          }
        }
      }
    });
  }

  /** a rock inside or right beside a body that moves through the field is left out */
  private blocked(pos: Vector3, radius: number): boolean {
    for (const b of this.f.avoid) {
      if (pos.distanceToSquared(b.position) < (b.def.radius * 1.5 + radius) ** 2) return true;
    }
    return false;
  }

  /** draws the rocks near the camera; camHelio: the render origin in the sun frame. Positions of the bodies must be set. */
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
      // the same turn as in near(): the contact shape must match what is drawn
      this.s.setScalar(rock.radius);
      this.m.compose(this.o.copy(pos).sub(camHelio), this.q, this.s);
      im.setMatrixAt(i, this.m);
      im.setColorAt(i, rock.color);
    });
    // only the rocks drawn go to the graphics card, and nothing when there are none
    this.meshes.forEach((im, v) => {
      im.count = counts[v];
      if (!im.count) return;
      im.instanceMatrix.clearUpdateRanges();
      im.instanceMatrix.addUpdateRange(0, im.count * 16);
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) {
        im.instanceColor.clearUpdateRanges();
        im.instanceColor.addUpdateRange(0, im.count * 3);
        im.instanceColor.needsUpdate = true;
      }
    });
    // the dust turns with the belt's middle
    if (this.dust) this.dust.rotation.y = -this.n(((BELT_IN + BELT_OUT) / 2) * this.k) * t;
    // forget cells not used for a while
    if (this.frame % 120 === 0) for (const [key, c] of this.cells) if (this.frame - c.used > 240) this.cells.delete(key);
  }

  /** the rocks within range of p (sun frame) at time t, for collisions; bodies' positions must be set */
  near(p: Vector3, t: number, range: number, out: BeltRock[], append = false): BeltRock[] {
    if (!append) out.length = 0;
    this.each(p, t, range, (rock, pos, vel) => {
      const shape = this.shapes[rock.variant], bound = shape.bound * rock.radius;
      if (pos.distanceTo(p) > range + bound) return;
      if (this.blocked(pos, rock.radius)) return;
      if (!rock.mesh) {
        const tris = shape.tris.map((v) => v * rock.radius);
        rock.mesh = new TriMesh(tris, Math.max(1, rock.radius / 3));
      }
      out.push({
        pos: pos.clone(), vel: vel.clone(), radius: rock.radius, bound,
        rot: new Quaternion().setFromAxisAngle(rock.axis, rock.spinRate * t), spin: rock.axis.clone().multiplyScalar(rock.spinRate), mesh: rock.mesh,
      });
    });
    return out;
  }
}

/** the triangles of a geometry as 9 numbers each, and the furthest vertex from the centre */
function trianglesOf(g: BufferGeometry): { tris: Float32Array; bound: number } {
  const pos = g.attributes.position as BufferAttribute, idx = g.index;
  const n = idx ? idx.count : pos.count, tris = new Float32Array(n * 3);
  let bound = 0;
  for (let i = 0; i < n; i++) {
    const k = idx ? idx.getX(i) : i;
    const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k);
    tris.set([x, y, z], i * 3);
    bound = Math.max(bound, Math.hypot(x, y, z));
  }
  return { tris, bound };
}
