// A planet's rings seen from afar: a flat disk in its equator, as full as the rocks are (fieldDensity), lit
// by the sun from both sides, dark where the planet's shadow falls on it. Close by it fades out: there the
// single rocks of the field (belt.ts) are drawn instead, so the disk never hides what one flies through.
import { Color, DataTexture, DoubleSide, Mesh, RedFormat, RingGeometry, ShaderMaterial, UnsignedByteType, LinearFilter, Vector3 } from 'three';
import { fieldDensity, type FieldSpec } from './belt';
import { LOGDEPTH_F, LOGDEPTH_FM, LOGDEPTH_V, LOGDEPTH_VM } from './sky';

/** the density across the ring as a texture, 1024 steps from inner to outer */
export function ringProfile(spec: Pick<FieldSpec, 'inner' | 'outer' | 'gaps' | 'seed'>): DataTexture {
  const N = 1024, data = new Uint8Array(N);
  for (let i = 0; i < N; i++) data[i] = Math.round(255 * fieldDensity(spec, spec.inner + ((i + 0.5) / N) * (spec.outer - spec.inner)));
  const tex = new DataTexture(data, N, 1, RedFormat, UnsignedByteType);
  tex.magFilter = LinearFilter;
  tex.minFilter = LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export interface RingDisk {
  mesh: Mesh;
  spec: FieldSpec;
  /** each frame: where the planet is (in the parent's frame) and the direction to the sun */
  update(center: Vector3, sunDir: Vector3): void;
}

/**
 * the disk at scale k; fade: from this distance (m) it begins to show, from about three times as far it is full.
 * For the map pass fade 0.
 */
export function ringDisk(spec: FieldSpec, k: number, planetRadius: number, fade: number, color = 0xd8d2c6): RingDisk {
  const inner = spec.inner * k, outer = spec.outer * k;
  const geo = new RingGeometry(inner, outer, 512, 1);
  // RingGeometry lies in the xy plane; the field's own plane is y = 0
  geo.rotateX(-Math.PI / 2);
  const mat = new ShaderMaterial({
    uniforms: {
      uProfile: { value: ringProfile(spec) }, uInner: { value: inner }, uOuter: { value: outer },
      uSun: { value: new Vector3(1, 0, 0) }, uCenter: { value: new Vector3() }, uR: { value: planetRadius },
      uFade: { value: fade }, uColor: { value: new Color(color) },
    },
    vertexShader: `${LOGDEPTH_V} varying vec3 vW; varying vec3 vL;
      void main(){ vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w; ${LOGDEPTH_VM} }`,
    fragmentShader: `${LOGDEPTH_F} uniform sampler2D uProfile; uniform float uInner; uniform float uOuter; uniform vec3 uSun;
      uniform vec3 uCenter; uniform float uR; uniform float uFade; uniform vec3 uColor; varying vec3 vW; varying vec3 vL;
      void main(){
        float r = length(vL.xz);
        float u = (r - uInner) / (uOuter - uInner);
        if (u < 0.0 || u > 1.0) discard;
        float dens = texture2D(uProfile, vec2(u, 0.5)).r;
        // the planet's shadow: behind it, within its radius of the line to the sun
        vec3 d = vW - uCenter;
        float along = dot(d, uSun);
        float off = length(d - uSun * along);
        float shadow = along < 0.0 ? smoothstep(uR * 0.97, uR * 1.03, off) : 1.0;
        // lit through and from above alike; a little light even in the shadow (from the planet's day side)
        float light = 0.08 + 0.92 * shadow;
        float a = dens * 0.85;
        if (uFade > 0.0) a *= smoothstep(uFade, uFade * 3.0, length(vW - cameraPosition));
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor * light * (0.75 + 0.25 * dens), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${LOGDEPTH_FM}
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  });
  const mesh = new Mesh(geo, mat);
  mesh.quaternion.copy(spec.plane);
  mesh.frustumCulled = false;
  return {
    mesh,
    spec,
    update(center, sunDir) {
      mesh.position.copy(center);
      mesh.updateMatrixWorld();
      mat.uniforms.uCenter.value.setFromMatrixPosition(mesh.matrixWorld);
      mat.uniforms.uSun.value.copy(sunDir).normalize();
    },
  };
}
