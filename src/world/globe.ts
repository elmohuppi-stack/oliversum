// A whole body as seen from far away, for the map: the baked far look (colour and relief from the cube
// maps the terrain uses from orbit), lit by the sun, lava glowing on its own. One sphere, no terrain.
import { Color, ShaderMaterial, Vector3 } from 'three';
import { SRGB_TO_LINEAR, type FarMaps } from './bakePool';
import { LOGDEPTH_F, LOGDEPTH_FM, LOGDEPTH_V, LOGDEPTH_VM } from './sky';
import type { PlanetDef } from './types';

export function globeMaterial(p: PlanetDef, maps: FarMaps): ShaderMaterial & { uniforms: { uSun: { value: Vector3 } } } {
  const lava = new Color(0, 0, 0);
  if (p.liquid === 'lava') lava.setRGB(1, 0.29, 0.06).multiplyScalar(1.4);
  return new ShaderMaterial({
    uniforms: { uColor: { value: maps.color }, uNormal: { value: maps.normal }, uSun: { value: new Vector3(1, 0, 0) }, uLava: { value: lava } },
    // the relief map lies on the body (it turns with it): the sun is brought into the body's frame for it
    vertexShader: `${LOGDEPTH_V} uniform vec3 uSun; varying vec3 vDir; varying vec3 vN; varying vec3 vSunB;
      void main(){ vDir = position; vN = normalize(mat3(modelMatrix) * normal); vSunB = normalize(transpose(mat3(modelMatrix)) * uSun);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); ${LOGDEPTH_VM} }`,
    fragmentShader: `${LOGDEPTH_F} uniform samplerCube uColor; uniform samplerCube uNormal; uniform vec3 uSun; uniform vec3 uLava;
      varying vec3 vDir; varying vec3 vN; varying vec3 vSunB;
      ${SRGB_TO_LINEAR}
      void main(){
        vec4 c = texture(uColor, vDir);
        c.rgb = srgbToLinear(c.rgb);
        // the relief from the normal map, the terminator from the smooth sphere, so the night side stays dark
        vec3 n = normalize(texture(uNormal, vDir).xyz * 2.0 - 1.0);
        float lit = max(dot(n, normalize(vSunB)), 0.0) * smoothstep(-0.1, 0.15, dot(normalize(vN), uSun));
        vec3 col = c.rgb * (0.04 + 1.15 * lit) + uLava * (1.0 - c.a);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        ${LOGDEPTH_FM}
      }`,
  }) as ShaderMaterial & { uniforms: { uSun: { value: Vector3 } } };
}
