// Sun, stars, the sky dome seen from the surface and the atmosphere rim seen from space.
import {
  AdditiveBlending, BackSide, CanvasTexture, Color, Float32BufferAttribute, BufferGeometry, Group, Mesh, Points, PointsMaterial,
  SRGBColorSpace, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, Vector3,
} from 'three';
import { normalize, randDir, rng } from './noise';
import type { PlanetDef } from './types';

// The renderer uses a logarithmic depth buffer; our own shaders must write the same depth.
export const LOGDEPTH_V = '#include <common>\n#include <logdepthbuf_pars_vertex>\n';
export const LOGDEPTH_VM = '\n#include <logdepthbuf_vertex>\n';
export const LOGDEPTH_F = '#include <logdepthbuf_pars_fragment>\n';
export const LOGDEPTH_FM = '\n#include <logdepthbuf_fragment>\n';

export function sun(radius: number, show: () => boolean = () => true): { group: Group; update(t: number): void } {
  const g = new Group();
  const mat = new ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uHot: { value: 2.0 } },
    vertexShader: `${LOGDEPTH_V} varying vec3 vP; varying vec3 vN; varying vec3 vW;
      void main(){ vP = position; vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN = normalize(mat3(modelMatrix)*normal);
      gl_Position = projectionMatrix*viewMatrix*w; ${LOGDEPTH_VM} }`,
    fragmentShader: `${LOGDEPTH_F} uniform float uTime; uniform float uHot; varying vec3 vP; varying vec3 vN; varying vec3 vW;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){
        vec3 p = normalize(vP)*6.0;
        float n = n3(p + uTime*0.05)*0.5 + n3(p*2.3 - uTime*0.08)*0.3 + n3(p*5.1)*0.2;
        vec3 V = normalize(cameraPosition - vW);
        float limb = pow(max(dot(vN, V), 0.0), 0.45);
        vec3 col = mix(vec3(1.0,0.38,0.08), vec3(1.0,0.86,0.45), n) * mix(0.55, 1.0, limb);
        gl_FragColor = vec4(col * uHot, 1.0);
        ${LOGDEPTH_FM}
      }`,
  });
  g.add(new Mesh(new SphereGeometry(radius, 96, 64), mat));
  // corona
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d')!;
  const grd = ctx.createRadialGradient(128, 128, 30, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,220,150,0.9)');
  grd.addColorStop(0.35, 'rgba(255,150,60,0.35)');
  grd.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  const spr = new Sprite(new SpriteMaterial({ map: tex, blending: AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
  spr.scale.setScalar(radius * 4.2);
  g.add(spr);
  // the corona is part of the "Glanz": without it the sun is a bare disc
  return { group: g, update: (t) => { mat.uniforms.uTime.value = t; spr.visible = show(); } };
}

/** dense star field with a milky-way band; keep it centred on the camera */
export function stars(): Points {
  const rr = rng(3), pos: number[] = [], col: number[] = [], c = new Color();
  const tint = [0xffffff, 0xcfe0ff, 0xffe6c8];
  for (let i = 0; i < 7000; i++) {
    let d = randDir(rr);
    if (rr() < 0.55) d = normalize(d.x, d.y * 0.12 + d.x * 0.25, d.z);
    pos.push(d.x * 150000, d.y * 150000, d.z * 150000);
    c.setHex(tint[(rr() * tint.length) | 0]).multiplyScalar(0.35 + rr() * 0.75);
    col.push(c.r, c.g, c.b);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  const pts = new Points(g, new PointsMaterial({ size: 1.25, sizeAttenuation: false, vertexColors: true, depthWrite: false, fog: false }));
  pts.renderOrder = -2;
  pts.frustumCulled = false;
  return pts;
}

/** blue sky around the camera near the ground; uAir fades it out with height */
export function skyDome(): { mesh: Mesh; set(up: Vector3, sunDir: Vector3, air: number, day: number): void; colors(zenith: number, horizon: number): void } {
  const mat = new ShaderMaterial({
    uniforms: {
      uUp: { value: new Vector3(0, 1, 0) }, uSun: { value: new Vector3(1, 0, 0) },
      uZen: { value: new Color(0x1d3f7a) }, uHor: { value: new Color(0x9cc6f0) },
      uAir: { value: 1 }, uDay: { value: 1 },
    },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uUp; uniform vec3 uSun; uniform vec3 uZen; uniform vec3 uHor; uniform float uAir; uniform float uDay; varying vec3 vD;
      void main(){
        vec3 d = normalize(vD);
        float h = dot(d, uUp);
        float t = smoothstep(-0.08, 0.55, h);
        vec3 col = mix(uHor, uZen, t) * uDay;
        float sd = max(dot(d, uSun), 0.0);
        col += vec3(1.0, 0.85, 0.6) * (pow(sd, 400.0) * 6.0 + pow(sd, 12.0) * 0.35) * uDay;
        float a = mix(0.96, 0.7, t);
        if (h < -0.05) a = 1.0;
        a *= uAir;
        gl_FragColor = vec4(col, a);
      }`,
    side: BackSide, transparent: true, depthWrite: false, fog: false,
  });
  const mesh = new Mesh(new SphereGeometry(120000, 48, 32), mat);
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  return {
    mesh,
    colors(zenith, horizon) {
      mat.uniforms.uZen.value.set(zenith);
      mat.uniforms.uHor.value.set(horizon);
    },
    set(up, sunDir, air, day) {
      mat.uniforms.uUp.value.copy(up);
      mat.uniforms.uSun.value.copy(sunDir);
      mat.uniforms.uAir.value = air;
      mat.uniforms.uDay.value = day;
    },
  };
}

/** glowing rim of the atmosphere, lit from the sun direction */
export function atmosphereRim(p: PlanetDef, sunDir: Vector3): { mesh: Mesh; setFade(f: number): void; setSun(dir: Vector3): void } {
  const a = p.atmosphere!;
  const mat = new ShaderMaterial({
    uniforms: {
      uColor: { value: new Color(a.color) }, uSunset: { value: new Color(a.sunset) },
      uSunDir: { value: sunDir.clone() }, uPower: { value: 3.2 }, uStrength: { value: 1.9 },
    },
    vertexShader: `${LOGDEPTH_V} varying vec3 vN; varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal);
        gl_Position = projectionMatrix*viewMatrix*w; ${LOGDEPTH_VM} }`,
    fragmentShader: `${LOGDEPTH_F} uniform vec3 uColor; uniform vec3 uSunset; uniform vec3 uSunDir; uniform float uPower; uniform float uStrength;
      varying vec3 vN; varying vec3 vW;
      void main(){
        vec3 V = normalize(cameraPosition - vW);
        float f = pow(1.0 - max(dot(vN, V), 0.0), uPower);
        float s = dot(vN, uSunDir);
        float day = smoothstep(-0.35, 0.5, s);
        float dusk = smoothstep(0.45, 0.0, abs(s - 0.05));
        float a = f * day * uStrength;
        gl_FragColor = vec4(mix(uColor, uSunset, dusk * 0.7) * a, a);
        ${LOGDEPTH_FM}
      }`,
    transparent: true, blending: AdditiveBlending, depthWrite: false,
  });
  const m = new Mesh(new SphereGeometry(p.radius * a.scale, 96, 64), mat);
  m.renderOrder = 2;
  // 0 near the ground, where the sky dome takes over, 1 from space
  const setFade = (f: number) => {
    mat.uniforms.uStrength.value = 1.9 * f;
    m.visible = f > 0.01;
  };
  return { mesh: m, setFade, setSun: (dir) => mat.uniforms.uSunDir.value.copy(dir) };
}
