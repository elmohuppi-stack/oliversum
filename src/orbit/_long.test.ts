import { it } from 'vitest';
import { run, type Planet } from './nbody';
const mass = [7.573e14, 5.927e15, 2.145e15, 1.033e15, 2.574e15];
const name = ['Glutstein', 'Gruenhafen', 'Duenenkamm', 'Frostkern', 'Ringfels'];
const SUN = 5.034e16 * 50;
const a = [44000, 102577, 214900, 361500, 732000].map((x) => x * 50 ** (1 / 3));
const planets: Planet[] = a.map((x, i) => ({
  name: name[i], mass: i === 4 ? mass[i] * 2 : mass[i], a: x, phase: i * 1.3, inc: i * 0.01,
}));
const N = 1000000;
it('long run, Ringfels x2', () => {
  const t0 = Date.now();
  const r = run(SUN, planets, { orbits: N, sampleEvery: N / 20, threshold: 0.1 });
  console.log(`Schritte ${r.steps.toExponential(2)}, Zeit ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  for (const t of r.trace) console.log(`  ${String(t.orbit).padStart(6)} Umlaeufe: ${t.e.map((x) => x.toFixed(4)).join(' ')}`);
  console.log('maxE', r.maxE.map((x) => x.toFixed(4)).join(' '), '| cross', JSON.stringify(r.crossAt));
  console.log('miniDa', r.maxDa.map((x) => x.toExponential(1)).join(' '), '| Energie', r.energyDrift.toExponential(1), '| minSep', (r.minSep / 1000).toFixed(0), 'km');
}, 3600000);
