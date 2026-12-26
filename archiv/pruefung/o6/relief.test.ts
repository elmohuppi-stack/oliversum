import { it } from 'vitest';
import { buildBody } from '../../src/systems/system';
import { STANDARD, SIZE_SCALE, SUN_DIR } from '../../src/systems/standard';
import { randDir, rng } from '../../src/world/noise';

const k = SIZE_SCALE.kopernikus;
function cross(a: any, b: any) { const x = a.y*b.z-a.z*b.y, y = a.z*b.x-a.x*b.z, z = a.x*b.y-a.y*b.x; const l = Math.hypot(x,y,z); return {x:x/l,y:y/l,z:z/l}; }
function norm(x: number, y: number, z: number) { const l = Math.hypot(x,y,z); return {x:x/l,y:y/l,z:z/l}; }
function measure(label: string, params: Record<string, number>, N = 30000) {
  const bd = { ...STANDARD.bodies[0], params };
  const p = buildBody(bd as any, k, SUN_DIR);
  const r = rng(99);
  const step = 2 / p.radius;
  const tan50 = Math.tan(50*Math.PI/180), tan55 = Math.tan(55*Math.PI/180);
  const hs: number[] = []; let steepAll=0, steepLand=0, land=0, steep55=0;
  for (let i=0;i<N;i++){
    const d = randDir(r); const h = p.height(d); hs.push(h);
    const t1 = Math.abs(d.y) < 0.9 ? cross(d,{x:0,y:1,z:0}) : cross(d,{x:1,y:0,z:0}); const t2 = cross(d,t1);
    const h1 = p.height(norm(d.x+t1.x*step,d.y+t1.y*step,d.z+t1.z*step));
    const h2 = p.height(norm(d.x+t2.x*step,d.y+t2.y*step,d.z+t2.z*step));
    const grad = Math.hypot(h1-h,h2-h)/2;
    if (grad>tan50) steepAll++;
    if (h>=0){ land++; if(grad>tan50) steepLand++; if (grad>tan55) steep55++; }
  }
  const sea = hs.filter(h=>h<0).sort((a,b)=>a-b);
  const max = Math.max(...hs), min = Math.min(...hs);
  const meanDepth = -sea.reduce((s,x)=>s+x,0)/sea.length;
  const frac = (t:number)=> sea.filter(h=>h>-t).length/sea.length;
  const vol = (t:number)=> sea.reduce((s,h)=> s+Math.min(-h,t),0)/sea.reduce((s,h)=>s-h,0);
  console.log(JSON.stringify({label, params, pad: +p.padHeight.toFixed(1), seaShare: +(sea.length/N).toFixed(3), min: +min.toFixed(0), max: +max.toFixed(0), span: +(max-min).toFixed(0),
    deep1pct: +(-sea[Math.floor(sea.length*0.01)]).toFixed(0), meanDepth: +meanDepth.toFixed(1),
    seaShallower6_4: +frac(6.4).toFixed(3), seaShallower9_6: +frac(9.6).toFixed(3), seaShallower13: +frac(13).toFixed(3),
    volTop6_4: +vol(6.4).toFixed(3), volTop13: +vol(13).toFixed(3),
    steepAll: +(steepAll/N).toFixed(4), steepLand50: +(steepLand/land).toFixed(4), steepLand55: +(steep55/land).toFixed(4)}));
}
it('relief', () => {
  measure('current data', STANDARD.bodies[0].params);
  measure('gebaut lb0.12 p75', { landBias: 0.12, peaks: 75 });
  measure('lb-0.08 p75', { landBias: -0.08, peaks: 75 });
  measure('lb-0.08 p150', { landBias: -0.08, peaks: 150 });
  measure('lb-0.08 p250', { landBias: -0.08, peaks: 250 });
  measure('lb-0.08 p75 chains0.5 w700', { landBias: -0.08, peaks: 75, chains: 0.5, chainWidth: 700 });
  measure('lb-0.08 p75 chainBase150', { landBias: -0.08, peaks: 75, chainBase: 150 });
  measure('lb-0.08 p150 shield0.9', { landBias: -0.08, peaks: 150, shield: 0.9 });
});
