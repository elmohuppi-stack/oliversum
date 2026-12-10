import { it } from 'vitest';
import { run, type Planet } from './nbody';
const SUN = 5.034e16 * 100;
const M = [7.573e14, 5.927e15, 3.35e15, 1.5e15, 5.15e15];
const A = [44000, 102577, 214900, 361500, 732000].map((x) => x * 100 ** (1 / 3));
it('Wasserplanet 5,99 Mio km: Phasen-Ensemble', () => {
  console.log('\nSatz  maxE (Glut Gruen Duene Frost Ring Wasser)   Kreuzung  minSep  dE');
  let worst = 0;
  for (let k = 0; k < 6; k++) {
    const ps: Planet[] = A.map((x, i) => ({ name: 'p' + i, mass: M[i], a: x, phase: (i * 1.3 + k * 0.9) % (2 * Math.PI), inc: i > 1 && i < 4 ? 0.03 + 0.01 * k : 0 }));
    ps.push({ name: 'Wasser', mass: 1.185e16, a: 5.99e6, phase: (0.4 + k * 1.1) % (2 * Math.PI) });
    const t0 = Date.now();
    const r = run(SUN, ps, { orbits: 3000, sampleEvery: 20 });
    const bad = r.crossAt.some((c) => c !== null);
    console.log(`  ${k + 1}  ${r.maxE.map((v) => v.toFixed(3)).join(' ')}  ${bad ? 'KREUZUNG' : '-'}  ${(r.minSep / 1000).toFixed(0)} km  ${r.energyDrift.toExponential(1)}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    worst = Math.max(worst, Math.max(...r.maxE));
  }
  console.log(`  schlechtester Wert: ${worst.toFixed(3)}`);
}, 900000);
