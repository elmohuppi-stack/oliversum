import { checkSystem } from '../../src/systems/check';
import { standardData, gruenhafen } from '../../src/systems/standard';
import { randDir, rng } from '../../src/world/noise';
const r = checkSystem(standardData('kopernikus'));
for (const d of r.derived.slice(0, 16)) console.log(d.id, (d.soi/1000).toFixed(2), 'sea', d.seaShare.toFixed(3), 'steep', d.steepShare.toFixed(3), d.hohmannDv?.toFixed(1), d.hohmannTime ? (d.hohmannTime/60).toFixed(1) : '');
const belt = r.derived.filter(d => d.id === 'knolle' || d.id.startsWith('brocken') || ['klotz','schotter','splitter'].includes(d.id));
console.log('belt a', Math.min(...belt.map(b=>b.orbitRadius))/1000, Math.max(...belt.map(b=>b.orbitRadius))/1000, 'T h', Math.min(...belt.map(b=>b.period))/3600, Math.max(...belt.map(b=>b.period))/3600, 'dv', Math.min(...belt.map(b=>b.hohmannDv!)), Math.max(...belt.map(b=>b.hohmannDv!)), 'min', Math.min(...belt.map(b=>b.hohmannTime!))/60, Math.max(...belt.map(b=>b.hohmannTime!))/60);
const kn = r.derived.find(d=>d.id==='knolle')!; console.log('knolle', kn.orbitRadius/1000, kn.soi/1000);
console.log(r.problems.filter(p=>p.level!=='info').map(p=>p.text).join('\n'));
const g = gruenhafen('kopernikus'); const rr = rng(5); let max=-1e9, land=0, steep=0, n=200000;
for (let i=0;i<n;i++){ const d=randDir(rr); const h=g.height(d); if(h>max)max=h; if (h>=0) land++; }
console.log('peak', max.toFixed(0), 'land km2', (land/n*4*Math.PI*6350**2/1e6).toFixed(0));
