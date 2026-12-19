// Bilder von Welt 2 (oder einer anderen Größe): am Boden, in 90 km Höhe, an Kiesel. Für den Blick auf den Himmel.
//   npx vite build && node scripts/himmel.mjs <ausgabeordner> [welt2]
import { preview } from 'vite';
import { chromium } from 'playwright-core';
const out = process.argv[2], size = process.argv[3] ?? 'welt2';
const server = await preview({ logLevel: 'error', preview: { port: 0 } });
const url = server.resolvedUrls.local[0] + '?autostart';
const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1470,920'] });
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const errors = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript((sz) => { const v = JSON.stringify({ music: false, sound: 'off', planetSize: sz }); localStorage.setItem('oliversum.welt2.settings.v1', v); localStorage.setItem('oliversum.settings.v1', v); }, size);
  const ready = () => page.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 120000 });
  await page.goto(url); await ready(); await page.waitForTimeout(40000);
  await page.goto(url); await ready(); await page.waitForTimeout(8000);
  await page.screenshot({ path: `${out}/1-boden.png` });
  const info = await page.evaluate(() => { const o = window.__oliversum; const sys = o.system; const h = sys.bodies[0];
    return { t: o.time(), bodies: sys.bodies.map((b) => b.def.id).join(','), sunAng: (2 * Math.atan(sys.sun.def.radius / sys.sun.position.distanceTo(h.position)) * 180 / Math.PI).toFixed(3) }; });
  console.log(JSON.stringify(info));
  // 90 km Höhe, kreisend über dem Landeplatz, Blick auf den Planeten
  await page.evaluate(() => { const o = window.__oliversum, s = o.ship(), p = o.system.bodies[0].def; const V = s.pos.constructor;
    const pad = new V(p.pad.x, p.pad.y, p.pad.z).applyQuaternion(p.spin.q);
    s.mode = 'full'; s.asleep = false; s.gearContact.fill(false); s.pos.copy(pad).multiplyScalar(p.radius + 90000); s.vel.set(0, 0, 0); s.spin.set(0, 0, 0); });
  await page.waitForTimeout(3000); await page.screenshot({ path: `${out}/2-bahn.png` });
  console.log('Fehler:', JSON.stringify(errors.slice(0, 5)));
} finally { await browser.close(); server.httpServer.close(); }
