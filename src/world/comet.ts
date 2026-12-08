// The comet's glow: near the sun its ice turns to gas, which drags dust along. A coma round the nucleus,
// a dust tail that curves back along the orbit, a straight bluish ion tail pointing away from the sun,
// and gas jets from the sunlit side. Far from the sun it is only a dark, bare lump.
// Everything grows with the activity, which depends on the distance to the sun alone.
import {
  AdditiveBlending, BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Group, Points, PointsMaterial, Sprite,
  SpriteMaterial, Vector3, type Texture,
} from 'three';
import type { Body } from '../systems/system';
import { randDir, rng } from './noise';

/** inside this distance from the sun (Groß metres) the comet wakes up … */
export const ACTIVE_FROM = 60000;
/** … and at this one it is fully awake (its periapsis is about 23 km) */
export const ACTIVE_FULL = 26000;
/** tail lengths at full activity (Groß metres) */
const DUST_LENGTH = 9000, ION_LENGTH = 13000, COMA = 900, JET_LENGTH = 260;

/** 0 (asleep) … 1 (fully awake) at distance r from the sun, scale k */
export function cometActivity(r: number, k: number): number {
  const x = Math.min(1, Math.max(0, (ACTIVE_FROM * k - r) / ((ACTIVE_FROM - ACTIVE_FULL) * k)));
  return x * x * (3 - 2 * x);
}

let glowTex: Texture | null = null;
/** a soft round spot, bright in the middle */
function glow(): Texture {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  // close to a gaussian: no hard core, so many overlapping spots melt into a haze
  for (let i = 0; i <= 8; i++) {
    const x = i / 8;
    grad.addColorStop(x, `rgba(255,255,255,${Math.exp(-5 * x * x).toFixed(3)})`);
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  glowTex = new CanvasTexture(c);
  return glowTex;
}

interface Stream {
  points: Points;
  pos: Float32Array;
  col: Float32Array;
  /** start offset along the stream, 0..1 */
  s0: Float32Array;
  /** sideways offsets, roughly normal */
  u: Float32Array;
  v: Float32Array;
}

function stream(count: number, size: number, seed: number): Stream {
  const r = rng(seed);
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const s0 = new Float32Array(count), u = new Float32Array(count), v = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    s0[i] = r();
    // a rough normal spread: the sum of three uniforms
    u[i] = (r() + r() + r() - 1.5) / 1.5;
    v[i] = (r() + r() + r() - 1.5) / 1.5;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  const m = new PointsMaterial({
    size, map: glow(), vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false, sizeAttenuation: true,
  });
  const points = new Points(g, m);
  points.frustumCulled = false;
  return { points, pos: g.attributes.position.array as Float32Array, col: g.attributes.color.array as Float32Array, s0, u, v };
}

const A = new Vector3(), V = new Vector3(), B1 = new Vector3(), B2 = new Vector3(), C = new Vector3(), P = new Vector3();

/** the comet's coma, tails and jets; the group sits on the comet's centre (no rotation) */
export function cometGlow(body: Body, k: number, show: () => boolean = () => true): { group: Group; update(t: number): void } {
  const p = body.def;
  const group = new Group();
  const dust = stream(6000, 1100 * k, 61), ion = stream(3500, 420 * k, 62), jets = stream(600, 70 * k, 63);
  const dustCol = new Color(0xfff1d6), ionCol = new Color(0x8fc8ff), jetCol = new Color(0xe8f4ff);
  const coma = new Sprite(new SpriteMaterial({ map: glow(), color: 0xcfe6ff, transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false }));
  group.add(dust.points, ion.points, jets.points, coma);
  // jet sources: fixed spots on the nucleus, turning with it; only those in sunlight blow
  const jr = rng(64);
  const sources = Array.from({ length: 12 }, () => {
    const d = randDir(jr);
    const R = p.radius + p.height(d);
    return { d0: new Vector3(d.x, d.y, d.z), at0: new Vector3(d.x * R, d.y * R, d.z * R), d: new Vector3(), at: new Vector3() };
  });
  const perJet = jets.s0.length / sources.length;

  let frame = 0;
  const update = (t: number) => {
    const r = body.position.length();
    const act = cometActivity(r, k);
    // the tail is part of the "Glanz": without it only the dark nucleus is there
    group.visible = act > 0.001 && show();
    if (!group.visible) return;
    // from far away the streams move by less than a pixel per frame: then only every few frames (the
    // ship is at the origin of the scene)
    group.getWorldPosition(P);
    if (frame++ % Math.max(1, Math.min(8, Math.floor(P.length() / (DUST_LENGTH * k * act + 1)))) !== 0) return;
    // the glow hangs in the body's turning group but points by the sun: turn it back to the fixed directions,
    // and the jet sources to where the turning nucleus has them now
    if (p.spin) group.quaternion.copy(p.spin.qi);
    for (const src of sources) {
      src.d.copy(src.d0);
      src.at.copy(src.at0);
      if (p.spin) {
        src.d.applyQuaternion(p.spin.q);
        src.at.applyQuaternion(p.spin.q);
      }
    }
    // away from the sun (the sun is at the origin), and the plane of the orbit
    A.copy(body.position).normalize();
    V.copy(body.velocity).normalize();
    B1.crossVectors(A, V).normalize();
    B2.crossVectors(A, B1);
    // the dust lags behind along the orbit: it curves away from the direction of motion
    C.copy(V).addScaledVector(A, -A.dot(V)).normalize().negate();
    const L = DUST_LENGTH * k * act, Li = ION_LENGTH * k * act, cr = COMA * k * act;

    const flow = (st: Stream, rate: number, place: (i: number, s: number) => number, base: Color) => {
      for (let i = 0; i < st.s0.length; i++) {
        const s = (st.s0[i] + t * rate) % 1;
        const b = place(i, s);
        st.pos[i * 3] = P.x;
        st.pos[i * 3 + 1] = P.y;
        st.pos[i * 3 + 2] = P.z;
        st.col[i * 3] = base.r * b;
        st.col[i * 3 + 1] = base.g * b;
        st.col[i * 3 + 2] = base.b * b;
      }
      st.points.geometry.attributes.position.needsUpdate = true;
      st.points.geometry.attributes.color.needsUpdate = true;
    };
    const fadeIn = (s: number) => Math.min(1, s / 0.04);
    const smoothIn = (s: number, w: number) => Math.min(1, s / w);
    flow(dust, 1 / 50, (i, s) => {
      const w = cr * 0.6 + 0.16 * L * s;
      P.copy(A).multiplyScalar(L * s).addScaledVector(C, L * 0.4 * s * s)
        .addScaledVector(B1, dust.u[i] * w * 0.5).addScaledVector(B2, dust.v[i] * w);
      // thin near the nucleus, where the points crowd together; fading out at the end
      return 0.07 * act * smoothIn(s, 0.3) * (1 - s) ** 1.1;
    }, dustCol);
    flow(ion, 1 / 25, (i, s) => {
      const w = cr * 0.35 + 0.035 * Li * s;
      P.copy(A).multiplyScalar(Li * s).addScaledVector(B1, ion.u[i] * w).addScaledVector(B2, ion.v[i] * w);
      return 0.13 * act * smoothIn(s, 0.15) * (1 - s) ** 1.2;
    }, ionCol);
    flow(jets, 1 / 4, (i, s) => {
      const src = sources[Math.min(sources.length - 1, Math.floor(i / perJet))];
      const lit = Math.max(0, -src.d.dot(A));
      const len = JET_LENGTH * k * act * (0.4 + lit);
      const w = 0.12 * len * s + 4 * k;
      P.copy(src.at).addScaledVector(src.d, len * s).addScaledVector(B1, jets.u[i] * w).addScaledVector(B2, jets.v[i] * w);
      return 0.7 * act * lit * fadeIn(s) * (1 - s);
    }, jetCol);
    coma.scale.setScalar(cr * 2.4);
    coma.material.opacity = 0.22 * act;
  };
  return { group, update };
}
