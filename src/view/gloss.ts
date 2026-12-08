// Gloss on metal and water, the setting "Glanz": the materials that shine register here. While it is off
// they are matte (roughness 1, no metal, no clearcoat). What is not a material — the screen glow of the
// sun and the comet — is switched in main.ts.
import { MeshPhysicalMaterial, MeshStandardMaterial } from 'three';

type Glossy = MeshStandardMaterial | MeshPhysicalMaterial;
/** how a material looks when it shines: its own values, kept for switching back on */
interface Shine {
  roughness: number;
  metalness: number;
  clearcoat: number;
}

const shine = new Map<Glossy, Shine>();
let on = true;

const clearcoatOf = (m: Glossy) => (m instanceof MeshPhysicalMaterial ? m.clearcoat : 0);

/** no glint: rough and not metallic */
const matte = (m: Glossy) => {
  m.roughness = 1;
  m.metalness = 0;
  if (m instanceof MeshPhysicalMaterial) m.clearcoat = 0;
};

/** marks a material that shines (metal, water, glass); it follows the setting from now on */
export function glossy<T extends Glossy>(m: T): T {
  if (!shine.has(m)) shine.set(m, { roughness: m.roughness, metalness: m.metalness, clearcoat: clearcoatOf(m) });
  if (!on) matte(m);
  return m;
}

/** the setting: on shines, off is matte */
export function setGloss(v: boolean) {
  on = v;
  for (const [m, s] of shine) {
    if (!v) {
      matte(m);
      continue;
    }
    m.roughness = s.roughness;
    m.metalness = s.metalness;
    if (m instanceof MeshPhysicalMaterial) m.clearcoat = s.clearcoat;
  }
}

/** whether the gloss is on, for the screen glow (the sun's glare and the comet's tail) */
export const glossOn = () => on;
