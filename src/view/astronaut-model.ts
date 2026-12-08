// The astronaut: a small figure in a white suit with a gold visor and a jetpack. Feet at the origin,
// +Y up, +Z forward. The jetpack's flame shows how hard it pushes.
import { AdditiveBlending, BoxGeometry, CapsuleGeometry, ConeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry } from 'three';
import { glossy } from './gloss';

export function buildAstronaut() {
  const group = new Group();
  const suit = new MeshStandardMaterial({ color: 0xe9e7df, roughness: 0.65 });
  // the dark parts and the visor are metal: they shine with the setting "Glanz"
  const dark = glossy(new MeshStandardMaterial({ color: 0x5a6270, roughness: 0.5, metalness: 0.3 }));
  const visor = glossy(new MeshStandardMaterial({ color: 0xd9a63a, roughness: 0.15, metalness: 1 }));
  const part = (m: Mesh, x: number, y: number, z: number) => {
    m.position.set(x, y, z);
    m.castShadow = true;
    group.add(m);
    return m;
  };
  // legs, body, arms
  for (const x of [-0.13, 0.13]) part(new Mesh(new CapsuleGeometry(0.1, 0.62, 4, 10), suit), x, 0.42, 0);
  part(new Mesh(new CapsuleGeometry(0.23, 0.42, 4, 12), suit), 0, 1.13, 0);
  for (const x of [-0.31, 0.31]) {
    const arm = part(new Mesh(new CapsuleGeometry(0.075, 0.5, 4, 8), suit), x, 1.08, 0.02);
    arm.rotation.z = x > 0 ? 0.12 : -0.12;
  }
  for (const x of [-0.13, 0.13]) part(new Mesh(new BoxGeometry(0.16, 0.08, 0.28), dark), x, 0.04, 0.04);
  // helmet with visor
  part(new Mesh(new SphereGeometry(0.2, 20, 14), suit), 0, 1.62, 0);
  const v = part(new Mesh(new SphereGeometry(0.17, 20, 12, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.28, Math.PI * 0.4), visor), 0, 1.62, 0.045);
  v.castShadow = false;
  // jetpack and its nozzle
  part(new Mesh(new BoxGeometry(0.42, 0.55, 0.2), dark), 0, 1.17, -0.3);
  part(new Mesh(new ConeGeometry(0.07, 0.12, 10, 1, true), dark), 0, 0.84, -0.3);
  const flame = new Mesh(
    new ConeGeometry(0.09, 0.7, 12, 1, true),
    new MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false }),
  );
  flame.rotation.x = Math.PI;
  flame.position.set(0, 0.45, -0.3);
  group.add(flame);
  return {
    group,
    /** level: jetpack thrust 0..1; time for a flicker */
    update(level: number, time: number) {
      flame.visible = level > 0.02;
      const s = level * (0.85 + 0.15 * Math.sin(time * 47));
      flame.scale.set(0.6 + 0.4 * s, s, 0.6 + 0.4 * s);
      flame.position.y = 0.78 - 0.35 * s;
    },
  };
}
