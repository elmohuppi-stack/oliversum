import { it } from 'vitest';
import { buildBody } from '../../src/systems/system';
import { STANDARD, SIZE_SCALE, SUN_DIR } from '../../src/systems/standard';
import { randDir, rng } from '../../src/world/noise';
const k = SIZE_SCALE.kopernikus;
it('extra', () => {
  for (const params of [{ landBias: 0.12, peaks: 75 }, { landBias: 0.12, peaks: 75, chains: 0.5, chainWidth: 700 }, STANDARD.bodies[0].params, {landBias:-0.08,peaks:150}]) {
    const p = buildBody({ ...STANDARD.bodies[0], params } as any, k, SUN_DIR);
    const r = rng(5); let max = -1e9, inter = 0, inter2=0; const N = 30000;
    for (let i = 0; i < N; i++) { const h = p.height(randDir(r)); max = Math.max(max, h); if (h >= 0 && h < 12.8) inter++; if (h>=-6.4 && h<12.8) inter2++; }
    console.log(JSON.stringify(params), 'max', max.toFixed(0), 'land 0..12.8 m', (inter / N).toFixed(3), 'surface -6.4..12.8', (inter2/N).toFixed(3));
  }
});
