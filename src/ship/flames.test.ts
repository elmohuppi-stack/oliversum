// The flame colours (8.12.2026): pale blue and almost clear while the engines breathe air, orange-white with
// the rocket. The small thrusters always burn rocket, so they stay orange-white.
import { AdditiveBlending, Mesh, type MeshBasicMaterial } from 'three';
import { describe, expect, it } from 'vitest';
import { buildFalke } from './falke-model';

/** the additive, transparent flame materials of the model (each one once) */
function flames(view: ReturnType<typeof buildFalke>): MeshBasicMaterial[] {
  const set = new Set<MeshBasicMaterial>();
  view.group.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const mat = o.material as MeshBasicMaterial;
    if (mat && mat.blending === AdditiveBlending && mat.transparent) set.add(mat);
  });
  return [...set];
}

const settle = (view: ReturnType<typeof buildFalke>, air: number) => {
  // the mix glides in: a few steps bring it to the new share
  for (let i = 0; i < 20; i++) view.update(0.1, i * 0.1, { nacelle: 0, level: 1, gear: true, air });
};

describe('the flame of the engines', () => {
  it('turns from orange-white (rocket) to pale blue and almost clear (breathing air)', () => {
    const view = buildFalke();
    const mats = flames(view);
    expect(mats.length).toBeGreaterThanOrEqual(3); // the two engine flames and the thrusters' puffs
    settle(view, 0);
    const rocket = mats.map((m) => ({ r: m.color.r, b: m.color.b, o: m.opacity }));
    settle(view, 1);
    let changed = 0;
    mats.forEach((m, i) => {
      const air = { r: m.color.r, b: m.color.b, o: m.opacity };
      if (Math.abs(rocket[i].r - air.r) + Math.abs(rocket[i].b - air.b) < 1e-6) return;
      changed++;
      expect(rocket[i].r).toBeGreaterThan(rocket[i].b); // orange-white with the rocket
      expect(air.b).toBeGreaterThan(air.r); // pale blue in the air
      expect(air.o).toBeLessThan(rocket[i].o); // and almost clear
    });
    // the two flames of the big engines follow the air
    expect(changed).toBe(2);
  });
});

