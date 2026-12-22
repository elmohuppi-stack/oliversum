// Terrain mesh of a planet with level of detail: each of the six cube-sphere faces is a quadtree of
// chunks, 32 × 32 cells each. Near the camera the chunks split down to about 1 m between vertices,
// far away a whole face is one chunk. The heights come from the same function the collision uses.
// Chunks of different levels meet with small cracks; skirts hanging down under every edge hide them.
// Geomorphing: a new chunk starts in the shape of its parent and slides into its own shape as the camera
// comes closer, so splitting and merging do not pop. Near the ground a generated detail per pixel (grain
// in the colour, small bumps in the light) fades in, finer the closer the camera; it is only a look, the
// collision does not see it.
import {
  BufferAttribute, BufferGeometry, Color, Data3DTexture, DataUtils, Group, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, RGBAFormat, RepeatWrapping, Vector3,
} from 'three';
import { SRGB_TO_LINEAR, type FarMaps } from './bakePool';
import { chunkData, dirAt, FACES, N, type ChunkArrays, type ChunkSpec } from './chunkData';
import type { ChunkSource } from './terrainPool';
import { randDir, rng } from './noise';
import type { PlanetDef } from './types';

/** with workers: how many chunks one terrain may have asked for and not yet got (enough to keep all workers in stock, terrainPool.ts) */
const MAX_ASKED = 24;
/**
 * The finest level of a planet: about 1 m between vertices (the log2 rounded; level 7 on the big Grünhafen). A cap that
 * stopped at ~1.5 m on the 63.5 km planet (0.6.73) was taken back in 0.6.74: counting the chunks showed that at 120 m
 * above the ground the finest level is never reached, so the cap changed nothing there but the look near the ground.
 */
export const finestLevel = (radius: number) => Math.max(2, Math.round(Math.log2((radius * Math.PI) / 2 / N)));

/** a chunk splits when the camera is closer than SPLIT × its edge length, and merges again beyond MERGE × */
const SPLIT = 2.0;
const MERGE = 2.3;
/**
 * In fast flight the finest levels are left out: one from 120 m/s, two from 240 m/s over the ground. A cell of 1.5 m is gone in
 * a blink there, and each level doubles the chunks to build: at 250 m/s the workers never caught up and the ground stayed
 * coarse everywhere. The bands keep it from switching to and fro.
 */
export const coarserAt = (speed: number, now: number): number => {
  if (speed > 240) return 2;
  if (speed > 120) return now === 2 && speed > 210 ? 2 : 1;
  return now >= 1 && speed > 100 ? 1 : 0;
};
/** the coarsest chunks split earlier, so a planet seen from far away has a round outline */
const splitAt = (level: number) => (level < 2 ? 6 : level < 3 ? 3.5 : SPLIT);

/**
 * The far look (bake.ts): from about FAR_NEAR texels away the colour and normal come from the baked cube
 * maps instead of the vertices, fully from FAR_FULL on. Further out the ground under the sea is lifted to
 * just over the sea, so the coast is where the baked map says, not where a coarse cell happens to cut it.
 */
const FAR_NEAR = 20, FAR_FULL = 50, LIFT_NEAR = 150, LIFT_FULL = 450;

const VERT_HEAD = `
attribute vec3 ppos;
attribute vec3 morph;
attribute vec3 cnor;
attribute vec3 ccol;
attribute vec4 mpar;
attribute float lvl;
varying vec3 vPDir;
varying float vLvl;
varying vec3 vAx; varying vec3 vAy; varying vec3 vAz;
uniform float uFar, uSeaR, uLiftNear, uLiftFull, uMorphOn;
`;
/** how far the chunk has slid back to its parent's shape: 1 where the parent would split, 0 well inside */
const VERT_MORPH = `
float mDist = length((modelViewMatrix * vec4(mpar.xyz, 1.0)).xyz);
float mk = mpar.w > 0.0 ? smoothstep(0.6 * mpar.w, mpar.w, mDist) * uMorphOn : 0.0;
objectNormal = normalize(mix(objectNormal, cnor, mk));
`;
const VERT_BODY = `
transformed += morph * mk;
#ifdef USE_COLOR
vColor.rgb = mix(vColor.rgb, ccol, mk);
#endif
vPDir = ppos + morph * mk;
vLvl = lvl;
vAx = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));
vAy = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
vAz = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));
if (uFar > 0.5 && uSeaR > 0.0) {
  float r = length(ppos);
  float dist = length((modelViewMatrix * vec4(transformed, 1.0)).xyz);
  float lf = smoothstep(uLiftNear, uLiftFull, dist);
  float top = uSeaR + 0.0015 * dist;
  transformed += (ppos / r) * max(0.0, top - r) * lf;
}
`;
const FRAG_HEAD = /* glsl */ `
varying vec3 vPDir;
varying float vLvl;
varying vec3 vAx; varying vec3 vAy; varying vec3 vAz;
uniform samplerCube uColorMap;
uniform samplerCube uNormalMap;
uniform float uFar, uNear, uFull, uDetail, uDebugLod, uSeaR, uSharpen, uTexel;
uniform vec3 uLava;
${SRGB_TO_LINEAR}

// tiling noise from a small 3D texture: value and its slope in one fetch (the slope gives the bumps in the
// light without screen derivatives, so the GPU's 8-bit mixing between texels does not show as hatching).
// The texture holds 16 noise cells, 4 texels each; it repeats every 16 wavelengths.
uniform highp sampler3D uNoise;
// a point near the camera, on a 384 m grid (a whole number of repeats of every octave, also turned): the
// detail is worked out relative to it, so that centimetre octaves keep their precision on a planet
// kilometres wide
uniform vec3 uDetailO;
vec4 dNoise4(vec3 q) { return texture(uNoise, q * 0.0625 + 0.0078125); }
float dNoise(vec3 q) { return dNoise4(q).r; }
// three turns, each three times a rotation with whole numbers in it: the turned noise still repeats
// on whole cells, and the cells of neighbouring octaves do not line up (no square patches)
const mat3 DT0 = mat3(2.0, 2.0, -1.0, 2.0, -1.0, 2.0, -1.0, 2.0, 2.0);
const mat3 DT1 = mat3(-1.0, 2.0, 2.0, 2.0, -1.0, 2.0, 2.0, 2.0, -1.0);
const mat3 DT2 = mat3(2.0, -2.0, 1.0, 2.0, 1.0, -2.0, 1.0, 2.0, 2.0);
// detail from DETAIL_WL metres down to about a centimetre; an octave fades out before it gets smaller
// than about three pixels. The fine octaves are nearly as strong as the coarse ones: the eye reads the
// fine grain as sharpness.
const float DETAIL_WL = 8.0;
void detailAt(vec3 p, float px, out vec3 grad, out float g, out float tuft, out float blade) {
  grad = vec3(0.0); g = 0.0; tuft = 0.0; blade = 0.0;
  p -= uDetailO;
  float wl = DETAIL_WL, amp = 1.0, ampB = 1.0;
  for (int i = 0; i < 11; i++) {
    float fade = smoothstep(3.0 * px, 8.0 * px, wl);
    if (fade <= 0.0) break;
    int k = i - 3 * (i / 3);
    mat3 T = k == 0 ? DT0 : k == 1 ? DT1 : DT2;
    vec4 n = dNoise4(T * p / (3.0 * wl) + float(i) * vec3(5.37, 11.13, 3.71));
    // slope per metre is T^T·slope/(3·wl), the height ampB·wl·n
    vec3 d = transpose(T) * n.yzw / 3.0;
    grad += d * (ampB * fade);
    g += n.x * amp * fade;
    // clumps a hand to a metre wide, and single bright blades and pebbles of a few centimetres
    if (wl <= 1.0 && wl > 0.2) tuft += smoothstep(0.15, 0.5, n.x) * fade;
    if (wl <= 0.13) blade = max(blade, smoothstep(0.25, 0.55, -n.x) * fade);
    wl *= 0.5; amp *= 0.8; ampB *= 0.85;
  }
}
`;

/**
 * 64³ texels of tiling gradient noise with its slope (r: value about -1..1; g, b, a: slope per noise
 * cell), shared by all terrains. 16 cells with a random gradient at each corner and a quintic blend, 4
 * texels per cell; the GPU mixes between the texels. Gradient noise rather than value noise: cut at a
 * threshold (clumps, blades) value noise shows its grid as square patches.
 */
let noiseTex: Data3DTexture | null = null;
function noise3d(): Data3DTexture {
  if (noiseTex) return noiseTex;
  const S = 64, P = 16, grads = new Float32Array(P * P * P * 3);
  let x = 0x9e3779b9;
  const rnd = () => {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    return (x >>> 0) / 4294967295;
  };
  for (let i = 0; i < P * P * P; i++) {
    // a random direction
    const z = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    grads.set([r * Math.cos(a), r * Math.sin(a), z], i * 3);
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const perlin = (px: number, py: number, pz: number) => {
    const ix = Math.floor(px), iy = Math.floor(py), iz = Math.floor(pz);
    const fx = px - ix, fy = py - iy, fz = pz - iz, u = fade(fx), v = fade(fy), w = fade(fz);
    let sum = 0;
    for (let c = 0; c < 8; c++) {
      const cx = c & 1, cy = (c >> 1) & 1, cz = c >> 2;
      const gi = (((ix + cx) & 15) + ((iy + cy) & 15) * P + ((iz + cz) & 15) * P * P) * 3;
      const dot = grads[gi] * (fx - cx) + grads[gi + 1] * (fy - cy) + grads[gi + 2] * (fz - cz);
      sum += dot * (cx ? u : 1 - u) * (cy ? v : 1 - v) * (cz ? w : 1 - w);
    }
    return sum;
  };
  const val = new Float32Array(S * S * S * 4), e = 1e-3;
  let sq = 0;
  for (let k = 0; k < S; k++) for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const px = i / 4, py = j / 4, pz = k / 4, o = (i + j * S + k * S * S) * 4;
    val[o] = perlin(px, py, pz);
    val[o + 1] = (perlin(px + e, py, pz) - perlin(px - e, py, pz)) / (2 * e);
    val[o + 2] = (perlin(px, py + e, pz) - perlin(px, py - e, pz)) / (2 * e);
    val[o + 3] = (perlin(px, py, pz + e) - perlin(px, py, pz - e)) / (2 * e);
    sq += val[o] * val[o];
  }
  // scaled to a spread of 0.35, like evenly random values mixed between cells
  const scale = 0.35 / Math.sqrt(sq / (S * S * S));
  const data = new Uint16Array(S * S * S * 4);
  for (let i = 0; i < data.length; i++) data[i] = DataUtils.toHalfFloat(val[i] * scale);
  const t = new Data3DTexture(data, S, S, S);
  t.format = RGBAFormat;
  t.type = HalfFloatType;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.wrapS = t.wrapT = t.wrapR = RepeatWrapping;
  t.anisotropy = 8;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  noiseTex = t;
  return t;
}

interface Chunk {
  face: number;
  level: number;
  /** corner and size in face coordinates */
  u: number;
  v: number;
  size: number;
  /** centre on the ground, planet frame */
  center: Vector3;
  /** edge length, metres */
  edge: number;
  /** the parent's centre, and the distance at which the parent splits (0 for the roots): the morph range */
  parentCenter: Vector3 | null;
  morphAt: number;
  /** largest distance a vertex slides between the parent's shape and its own, metres */
  err: number;
  mesh: Mesh | null;
  /** behind the horizon: the mesh stays (it is not merged away) but is not drawn (cullHorizon) */
  hidden: boolean;
  children: Chunk[] | null;
  /** with workers: being built there; dropped (merged away) */
  asked: boolean;
  gone: boolean;
}

export class Terrain {
  readonly group = new Group();
  private roots: Chunk[];
  private queue = new Set<Chunk>();
  private cam = new Vector3();
  private mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
  private far = {
    uFar: { value: 0 }, uNear: { value: 0 }, uFull: { value: 1 }, uSeaR: { value: 0 }, uLiftNear: { value: 0 }, uLiftFull: { value: 1 },
    uColorMap: { value: null as FarMaps['color'] | null }, uNormalMap: { value: null as FarMaps['normal'] | null }, uLava: { value: new Color(0, 0, 0) },
    uMorphOn: { value: 1 }, uDetail: { value: 1 }, uSharpen: { value: 1 }, uTexel: { value: 1 }, uDebugLod: { value: 0 }, uNoise: { value: noise3d() }, uDetailO: { value: new Vector3() },
  };
  /** geomorphing, detail per pixel and the level colours; for the workshop and comparisons */
  set morphing(on: boolean) { this.far.uMorphOn.value = on ? 1 : 0; }
  set detail(on: boolean) { this.far.uDetail.value = on ? 1 : 0; }
  set sharpen(on: boolean) { this.far.uSharpen.value = on ? 1 : 0; }
  set showLevels(on: boolean) { this.far.uDebugLod.value = on ? 1 : 0; }
  private maps: FarMaps | null = null;

  private asked = 0;
  /** in prebuild: everything is built here and now */
  private now = false;

  /**
   * by default splits down to about 1 m between vertices (level 7 on the big Grünhafen). With a source the
   * chunks are built in workers (terrainPool.ts), without one here, within update's time budget.
   */
  constructor(private p: PlanetDef, private source: ChunkSource | null = null, private maxLevel = finestLevel(p.radius)) {
    this.roots = FACES.map((_, f) => this.chunk(f, 0, -1, -1, 2, null));
    this.far.uSeaR.value = p.seaLevel === null ? 0 : p.radius + p.seaLevel;
    this.mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.far);
      sh.vertexShader = VERT_HEAD + sh.vertexShader
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + VERT_MORPH)
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VERT_BODY);
      sh.fragmentShader = FRAG_HEAD + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float fFar = uFar * smoothstep(uNear, uFull, length(vViewPosition));
          // read the map a little off the spot, moved by noise: soft borders between forest, meadow, rock and
          // snow turn into frayed ones; then lift the contrast against a blurrier level of the same map
          vec3 farDir = vPDir;
          // only where a texel covers a few pixels; from orbit the map stays as baked
          float sharp = uSharpen * smoothstep(0.25, 0.9, uTexel / length(fwidth(vPDir)));
          if (sharp > 0.0 && fFar > 0.0) {
            vec3 wq = vPDir / (uTexel * 3.0);
            farDir += vec3(dNoise(wq), dNoise(wq + 31.4), dNoise(wq + 77.7)) * uTexel * 1.4 * sharp;
          }
          vec4 farC = texture(uColorMap, farDir);
          farC.rgb = srgbToLinear(farC.rgb);
          if (sharp > 0.0 && fFar > 0.0) {
            vec3 blur = srgbToLinear(texture(uColorMap, farDir, 2.0).rgb);
            farC.rgb = clamp(farC.rgb + (farC.rgb - blur) * 0.7 * sharp, 0.0, 1.0);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, farC.rgb, fFar);
          float farWet = (1.0 - farC.a) * fFar;
          // generated detail: grain in the colour and small bumps, stronger on steep rock, none on water
          // the pixel's footprint: at a grazing view it is long along the view and short across it; the
          // filtering (anisotropic, see noise3d) takes care of the long side up to about 8:1, so the detail
          // fades by the short side and not by the long one (which would blur the ground a few metres off)
          float dLx = length(dFdx(vPDir)), dLy = length(dFdy(vPDir));
          float dPx = max(min(dLx, dLy), max(dLx, dLy) / 8.0) * 1.4;
          vec3 dGrad = vec3(0.0);
          float dG = 0.0, dTuft = 0.0, dBlade = 0.0;
          vec3 dUp = normalize(mat3(vAx, vAy, vAz) * normalize(vPDir));
          float dSteep = smoothstep(0.25, 0.6, 1.0 - dot(normalize(vNormal), dUp));
          float dSkirt = 1.0 - smoothstep(0.0, 0.05, fract(vLvl));
          float dWet = max(farWet, uSeaR > 0.0 ? 1.0 - smoothstep(uSeaR - 0.3, uSeaR + 0.3, length(vPDir)) : 0.0);
          if (uDetail > 0.5) detailAt(vPDir, dPx, dGrad, dG, dTuft, dBlade);
          float dOn = (1.0 - dWet) * dSkirt;
          // green ground gets grass colours, the rest (rock, sand, snow) the same pattern in its own colour
          float dGreen = smoothstep(0.0, 0.06, diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * dOn;
          // broad grain, then drier yellow patches and lusher darker ones on grass
          diffuseColor.rgb *= 1.0 + dG * (0.2 + 0.12 * dSteep) * dOn;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.15, 1.06, 0.72), clamp(dG * 0.5, 0.0, 1.0) * dGreen);
          // clumps: shadow between them; blades and pebbles: bright specks
          diffuseColor.rgb *= 1.0 - 0.32 * clamp(dTuft, 0.0, 1.0) * dOn;
          vec3 dBladeC = mix(diffuseColor.rgb * 1.4, diffuseColor.rgb * vec3(1.5, 1.4, 0.8), dGreen);
          diffuseColor.rgb = mix(diffuseColor.rgb, dBladeC, clamp(dBlade, 0.0, 1.0) * 0.75 * dOn);
          if (uDebugLod > 0.5) {
            vec3 lc = 0.5 + 0.5 * cos(6.2832 * (floor(vLvl) * 0.13 + vec3(0.0, 0.33, 0.67)));
            diffuseColor.rgb = mix(diffuseColor.rgb, lc, 0.75);
          }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.22, farWet);')
        .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
          if (fFar > 0.0) {
            vec3 farN = normalize(mat3(vAx, vAy, vAz) * (texture(uNormalMap, farDir).xyz * 2.0 - 1.0));
            normal = normalize(mix(normal, farN, fFar));
          }
          if (uDetail > 0.5 && dOn > 0.0) {
            // the slope of the detail, tilted onto the surface: stronger on steep rock
            vec3 dG3 = mat3(vAx, vAy, vAz) * dGrad * ((0.1 + 0.18 * dSteep) * dOn);
            normal = normalize(normal - (dG3 - dot(dG3, normal) * normal));
          }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uLava * farWet;');
    };
  }

  /** the baked far look, or null for the vertex colours only */
  setFar(maps: FarMaps | null) {
    this.maps?.color.dispose();
    this.maps?.normal.dispose();
    this.maps = maps;
    const u = this.far, p = this.p;
    u.uFar.value = maps ? 1 : 0;
    if (!maps) return;
    u.uColorMap.value = maps.color;
    u.uNormalMap.value = maps.normal;
    u.uTexel.value = maps.texel;
    u.uNear.value = FAR_NEAR * maps.texel;
    u.uFull.value = FAR_FULL * maps.texel;
    u.uLiftNear.value = LIFT_NEAR * maps.texel;
    u.uLiftFull.value = LIFT_FULL * maps.texel;
    u.uSeaR.value = p.seaLevel === null ? 0 : p.radius + p.seaLevel;
    if (p.liquid === 'lava') u.uLava.value.setRGB(1, 0.29, 0.06).multiplyScalar(1.4);
  }

  /** whether the far look is on; for the workshop and checks */
  get hasFar() {
    return !!this.maps;
  }

  /**
   * Number of chunks with a mesh, and the finest level drawn; for checks. With focalPx (screen height /
   * (2 tan(fov/2))): popPx, how far the worst visible chunk would jump on screen when it appears without
   * geomorphing (its largest slide, seen from the distance where it appears).
   */
  stats(focalPx = 0) {
    let meshes = 0, finest = 0, visible = 0, popPx = 0, drawn = 0;
    const walk = (c: Chunk) => {
      if (c.mesh) {
        meshes++;
        if (c.mesh.visible) {
          visible++;
          if (!c.hidden) drawn++;
          finest = Math.max(finest, c.level);
          if (c.morphAt > 0) popPx = Math.max(popPx, (c.err / c.morphAt) * focalPx);
        }
      }
      c.children?.forEach(walk);
    };
    this.roots.forEach(walk);
    return { meshes, visible, drawn, finest, queued: this.queue.size + this.asked, popPx };
  }

  /** how many of the finest levels are left out now (coarserAt) */
  private coarser = 0;

  /** call every frame with the camera position in the planet frame and its speed over the ground (m/s); builds chunks for at most budgetMs */
  update(cam: Vector3, budgetMs = 4, speed = 0) {
    this.cam.copy(cam);
    this.coarser = coarserAt(speed, this.coarser);
    // the detail's origin: near the camera, on the 384 m grid that every turned octave repeats on
    this.far.uDetailO.value.set(Math.round(cam.x / 384) * 384, Math.round(cam.y / 384) * 384, Math.round(cam.z / 384) * 384);
    for (const r of this.roots) this.resolve(r);
    this.cullHorizon();
    this.build(budgetMs);
  }

  private minRadius: number | null = null;
  /**
   * The radius of a sphere that lies under the ground (and the sea) everywhere: what is behind it, seen over its
   * curve, cannot be seen. With sea it is the sea (drawn as a sphere, main.ts); without, the lowest height of a few
   * thousand samples, lowered by a quarter of the range.
   */
  private occluderRadius(): number {
    if (this.minRadius !== null) return this.minRadius;
    const p = this.p;
    if (p.seaLevel !== null) return (this.minRadius = p.radius + p.seaLevel);
    const r = rng(7);
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < 1500; i++) {
      const h = p.height(randDir(r));
      lo = Math.min(lo, h);
      hi = Math.max(hi, h);
    }
    return (this.minRadius = p.radius + lo - 0.25 * (hi - lo) - 1);
  }

  /**
   * Chunks entirely behind the horizon are not drawn. A point at radius r is seen from the camera over a sphere of
   * radius Ro exactly when its angle to the camera, seen from the centre, is at most acos(Ro/|cam|) + acos(Ro/r);
   * a chunk is hidden when even the nearest point of its bounding sphere is further out than that. Hidden chunks
   * go to a layer the camera does not draw (the shadow pass skips them too); the logic of splitting and merging
   * still sees them as visible.
   */
  private cullHorizon() {
    const camLen = this.cam.length(), Ro = this.occluderRadius();
    const above = camLen > Ro * 1.000001;
    const thetaCam = above ? Math.acos(Ro / camLen) : Math.PI;
    const ux = this.cam.x / camLen, uy = this.cam.y / camLen, uz = this.cam.z / camLen;
    const walk = (c: Chunk) => {
      if (c.mesh?.visible) {
        const bs = c.mesh.geometry.boundingSphere!;
        const x = c.center.x + bs.center.x, y = c.center.y + bs.center.y, z = c.center.z + bs.center.z;
        const cl = Math.hypot(x, y, z), rho = bs.radius;
        const theta = Math.acos(Math.max(-1, Math.min(1, (x * ux + y * uy + z * uz) / cl)));
        const alpha = rho >= cl ? Math.PI : Math.asin(rho / cl);
        const rmax = cl + rho;
        const limit = thetaCam + (rmax > Ro ? Math.acos(Ro / rmax) : 0);
        c.hidden = above && theta - alpha > limit;
        c.mesh.layers.mask = c.hidden ? 2 : 1;
      }
      c.children?.forEach(walk);
    };
    this.roots.forEach(walk);
  }

  /** builds everything needed around cam at once, for the start */
  prebuild(cam: Vector3) {
    this.cam.copy(cam);
    this.now = true;
    for (let i = 0; i < 40; i++) {
      for (const r of this.roots) this.resolve(r);
      if (!this.queue.size) break;
      this.build(Infinity);
    }
    this.now = false;
  }

  private chunk(face: number, level: number, u: number, v: number, size: number, parent: Chunk | null): Chunk {
    const d = dirAt(face, u + size / 2, v + size / 2, new Vector3());
    const r = this.p.radius + this.p.height(d);
    return {
      face, level, u, v, size,
      center: d.multiplyScalar(r),
      edge: (this.p.radius * Math.PI) / 2 / 2 ** level,
      parentCenter: parent ? parent.center : null,
      morphAt: parent ? parent.edge * splitAt(parent.level) : 0,
      err: 0,
      mesh: null,
      hidden: false,
      children: null,
      asked: false,
      gone: false,
    };
  }

  /** decides what to draw; returns whether the chunk's area is covered by visible meshes */
  private resolve(c: Chunk): boolean {
    const dist = c.center.distanceTo(this.cam);
    const k = splitAt(c.level);
    const split = c.level < this.maxLevel - this.coarser && dist < c.edge * (c.children ? k * (MERGE / SPLIT) : k);
    if (split) {
      if (!c.children) {
        const h = c.size / 2;
        c.children = [
          this.chunk(c.face, c.level + 1, c.u, c.v, h, c), this.chunk(c.face, c.level + 1, c.u + h, c.v, h, c),
          this.chunk(c.face, c.level + 1, c.u, c.v + h, h, c), this.chunk(c.face, c.level + 1, c.u + h, c.v + h, h, c),
        ];
      }
      let all = true;
      for (const ch of c.children) if (!this.resolve(ch)) all = false;
      if (all) {
        if (c.mesh) c.mesh.visible = false;
        return true;
      }
      // children not ready yet: draw this chunk meanwhile
      this.hideBelow(c);
      if (c.mesh) {
        c.mesh.visible = true;
        return true;
      }
      this.want(c);
      return false;
    }
    if (c.children) {
      // merge once this chunk has its own mesh; until then the children keep drawing
      if (!c.mesh) {
        this.want(c);
        return this.covered(c);
      }
      for (const ch of c.children) this.dispose(ch);
      c.children = null;
    }
    if (c.mesh) {
      c.mesh.visible = true;
      return true;
    }
    this.want(c);
    return false;
  }

  /** a chunk to build; one the workers are already building waits for them, except in prebuild */
  private want(c: Chunk) {
    if (!c.asked || this.now) this.queue.add(c);
  }

  private covered(c: Chunk): boolean {
    if (c.mesh?.visible) return true;
    return !!c.children && c.children.every((ch) => this.covered(ch));
  }

  private hideBelow(c: Chunk) {
    for (const ch of c.children ?? []) {
      if (ch.mesh) ch.mesh.visible = false;
      this.hideBelow(ch);
    }
  }

  private dispose(c: Chunk) {
    for (const ch of c.children ?? []) this.dispose(ch);
    c.children = null;
    c.gone = true;
    this.queue.delete(c);
    if (c.mesh) {
      this.group.remove(c.mesh);
      c.mesh.geometry.dispose();
      c.mesh = null;
    }
  }

  private build(budgetMs: number) {
    if (!this.queue.size) return;
    if (this.source && !this.now) return this.ask();
    const list = [...this.queue].sort((a, b) => a.center.distanceToSquared(this.cam) - b.center.distanceToSquared(this.cam));
    const t0 = performance.now();
    for (const c of list) {
      this.queue.delete(c);
      if (!c.mesh) this.make(c);
      if (performance.now() - t0 > budgetMs) break;
    }
  }

  /** asks the workers for the nearest chunks; at most MAX_ASKED at a time, so the order stays fresh */
  private ask() {
    const list = [...this.queue].filter((c) => !c.asked && !c.mesh).sort((a, b) => a.center.distanceToSquared(this.cam) - b.center.distanceToSquared(this.cam));
    for (const c of list) {
      if (this.asked >= MAX_ASKED) break;
      this.queue.delete(c);
      void this.askOne(c);
    }
  }

  private askOne(c: Chunk): Promise<void> {
    c.asked = true;
    this.asked++;
    return this.source!(this.spec(c), c.center.distanceTo(this.cam), () => !c.gone && !c.mesh).then((a) => {
      c.asked = false;
      this.asked--;
      if (a && !c.gone && !c.mesh) this.mesh(c, a);
    });
  }

  /**
   * like prebuild, but in the workers (all of them at once); without workers the same as prebuild. Resolves
   * when everything needed around cam is there.
   */
  async prebuildAsync(cam: Vector3): Promise<void> {
    if (!this.source) return this.prebuild(cam);
    this.cam.copy(cam);
    for (let i = 0; i < 40; i++) {
      for (const r of this.roots) this.resolve(r);
      const list = [...this.queue].filter((c) => !c.asked && !c.mesh);
      this.queue.clear();
      if (!list.length) {
        if (!this.asked) break;
        await new Promise((ok) => setTimeout(ok, 5));
        continue;
      }
      await Promise.all(list.map((c) => this.askOne(c)));
    }
  }

  private spec(c: Chunk): ChunkSpec {
    const pc = c.parentCenter;
    return {
      face: c.face, level: c.level, u: c.u, v: c.v, size: c.size, center: [c.center.x, c.center.y, c.center.z], edge: c.edge,
      parentCenter: pc ? [pc.x, pc.y, pc.z] : null, morphAt: c.morphAt,
    };
  }

  private make(c: Chunk) {
    this.mesh(c, chunkData(this.p, this.spec(c)));
  }

  private mesh(c: Chunk, a: ChunkArrays) {
    c.err = a.err;
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(a.pos, 3));
    geo.setAttribute('normal', new BufferAttribute(a.nor, 3));
    geo.setAttribute('color', new BufferAttribute(a.col, 3));
    geo.setAttribute('ppos', new BufferAttribute(a.pp, 3));
    geo.setAttribute('morph', new BufferAttribute(a.morph, 3));
    geo.setAttribute('cnor', new BufferAttribute(a.cnor, 3));
    geo.setAttribute('ccol', new BufferAttribute(a.ccol, 3));
    geo.setAttribute('mpar', new BufferAttribute(a.mpar, 4));
    geo.setAttribute('lvl', new BufferAttribute(a.lvl, 1));
    geo.setIndex(new BufferAttribute(a.idx, 1));
    geo.computeBoundingSphere();
    const m = new Mesh(geo, this.mat);
    m.position.copy(c.center);
    m.updateMatrix();
    m.matrixAutoUpdate = false;
    m.receiveShadow = true;
    m.castShadow = true;
    m.visible = false;
    c.mesh = m;
    this.group.add(m);
  }
}
