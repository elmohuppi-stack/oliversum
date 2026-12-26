import { it } from 'vitest';
import { checkSystem } from '../../src/systems/check';
import { standardData, standardSystem } from '../../src/systems/standard';
import { buildBody } from '../../src/systems/system';
import { STANDARD, SIZE_SCALE } from '../../src/systems/standard';
import { randDir, rng, angDist } from '../../src/world/noise';
it('check', () => {
  const r = checkSystem(standardData('kopernikus'));
  for (const d of r.derived) if (!d.id.startsWith('brocken')) console.log(d.id, Math.round(d.radius), Math.round(d.orbitRadius), 'hoh', d.hohmannDv && Math.round(d.hohmannDv), 'T', d.period && (d.period/60).toFixed(1), 'sea', d.seaShare.toFixed(3), 'steep', d.steepShare.toFixed(4));
  for (const p of r.problems) console.log(p.level, p.text);
});
