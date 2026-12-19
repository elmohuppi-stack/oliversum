// CPU-Profil des Haupt-Threads im Tiefflug (250 m/s, 120 m über Grund, 20 s) auf einer Planetengröße: wo
// bleibt die Zeit pro Bild? Misst dazu die Anzahl der Kachel-Meshes. Für die Suche nach dem Engpass, nicht
// als Messung (das Profil bremst selbst: Bildzeiten sind höher als bei `npm run messung`).
//
//   npx vite build --minify false && node scripts/profil.mjs welt2 [breite] [ohne-profil]     (oder kopernikus)
//   Mit ohne-profil und zwei Breiten (1440, 480) zeigt sich, ob die Bildzeit an der Pixelzahl hängt (Füllrate).
import { preview } from 'vite';
import { chromium } from 'playwright-core';
const size = process.argv[2] ?? 'welt2';
const width = Number(process.argv[3] ?? 1440), height = Math.round((width * 9) / 16), noProfile = process.argv[4] === 'ohne-profil';
const server = await preview({ logLevel: 'error', preview: { port: 0 } });
const url = server.resolvedUrls.local[0] + '?autostart';
const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1470,920', '--disable-gpu-vsync', '--disable-frame-rate-limit'] });
try {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  await page.addInitScript((g) => { window.__g = g; }, process.argv[5] || '');
  await page.addInitScript((sz) => { const v = JSON.stringify({ music: false, sound: 'off', planetSize: sz, ...(window.__g ? { graphics: window.__g } : {}) }); localStorage.setItem('oliversum.welt2.settings.v1', v); }, size);
  const ready = () => page.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 120000 });
  await page.goto(url); await ready(); await page.waitForTimeout(40000);
  await page.goto(url); await ready(); await page.waitForTimeout(6000);
  const cdp = await ctx.newCDPSession(page);
  if (!noProfile) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); }
  const r = await page.evaluate(() => new Promise((done) => {
    const o = window.__oliversum, p = o.system.bodies[0].def, s = o.ship();
    const V = s.pos.constructor;
    const pad = new V(p.pad.x, p.pad.y, p.pad.z).applyQuaternion(p.spin.q);
    const side = new V(0, 1, 0).cross(pad).normalize();
    const ground = (d) => p.radius + Math.max(p.height(d.clone().applyQuaternion(p.spin.qi)), p.seaLevel ?? -1e9);
    const at = (t) => { const ang = 0.3 + t * 250 / p.radius; const d = pad.clone().applyAxisAngle(side, ang).normalize(); return d.multiplyScalar(ground(d) + 120); };
    s.mode = 'full'; s.asleep = false; s.gearContact.fill(false);
    const t0 = performance.now(); let last = t0; const frames = [];
    const tick = (now) => {
      const t = (now - t0) / 1000; frames.push(now - last); last = now;
      if (t < 20) { const a = at(t), b = at(t + 0.01); s.pos.copy(a); s.vel.copy(b).sub(a).multiplyScalar(100); s.spin.set(0, 0, 0); s.hull = 3; requestAnimationFrame(tick); return; }
      const f = frames.slice(1).sort((x, y) => x - y);
      done({ n: f.length, mean: f.reduce((x, y) => x + y, 0) / f.length, p95: f[Math.floor(f.length * 0.95)], meshes: o.terrain().meshes, visible: o.terrain().visible, finest: o.terrain().finest, queued: o.terrain().queued });
    };
    requestAnimationFrame(tick);
  }));
  console.log(`${width}×${height}`, JSON.stringify(r));
  if (noProfile) { await browser.close(); server.httpServer.close(); process.exit(0); }
  const { profile } = await cdp.send('Profiler.stop');
  const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  const self = new Map();
  const dt = profile.timeDeltas; let total = 0;
  profile.samples.forEach((id, i) => { const n = byId.get(id); const k = `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber}`; self.set(k, (self.get(k) ?? 0) + dt[i]); total += dt[i]; });
  // inklusive Zeit: jede Funktion, in der eine Probe gerade steckt (auch weiter oben im Aufrufbaum), einmal je Probe
  const parent = new Map(); for (const n of profile.nodes) for (const c of n.children ?? []) parent.set(c, n.id);
  const incl = new Map();
  profile.samples.forEach((id, i) => {
    const seen = new Set(); for (let x = id; x !== undefined; x = parent.get(x)) { const n = byId.get(x); const k = `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber}`; if (!seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) ?? 0) + dt[i]); } }
  });
  console.log('--- inklusive Zeit ---');
  for (const [k, v] of [...incl].sort((a, b) => b[1] - a[1]).slice(0, 40)) console.log(`${(v / 1000).toFixed(0).padStart(7)} ms  ${(100 * v / total).toFixed(1).padStart(5)} %  ${k}`);
  const top = [...self].sort((a, b) => b[1] - a[1]).slice(0, 25);
  console.log(`Summe ${(total / 1000).toFixed(0)} ms`);
  for (const [k, v] of top) console.log(`${(v / 1000).toFixed(0).padStart(7)} ms  ${(100 * v / total).toFixed(1).padStart(5)} %  ${k}`);
} finally { await browser.close(); server.httpServer.close(); }
