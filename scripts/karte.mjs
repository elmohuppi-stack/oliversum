// Rauchtest der Karte und der Automatik-Knöpfe: Schiff in 90 km Bahn um Newtons Grünhafen, Karte auf, Bild.
//   npx vite build && node scripts/karte.mjs <ausgabeordner>
import { preview } from 'vite';
import { chromium } from 'playwright-core';
const out = process.argv[2];
const server = await preview({ logLevel: 'error', preview: { port: 0 } });
const url = server.resolvedUrls.local[0] + '?autostart';
const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-size=1470,920'] });
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  const errors = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('oliversum.welt2.settings.v1', JSON.stringify({ music: false, sound: 'off', planetSize: 'welt2' })); });
  const ready = () => page.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 120000 });
  await page.goto(url); await ready(); await page.waitForTimeout(30000);
  await page.goto(url); await ready(); await page.waitForTimeout(5000);
  await page.evaluate(() => { const o = window.__oliversum, s = o.ship(), h = o.system.bodies[0], p = h.def; const V = s.pos.constructor;
    const pad = new V(p.pad.x, p.pad.y, p.pad.z).applyQuaternion(p.spin.q).normalize(); const r = p.radius + 90000;
    s.mode = 'flight'; s.asleep = false; s.gearContact.fill(false); s.pos.copy(pad).multiplyScalar(r);
    const side = new V(0, 1, 0).cross(pad).normalize(); s.vel.copy(side).multiplyScalar(Math.sqrt(p.gm / r)); s.spin.set(0, 0, 0); });
  await page.waitForTimeout(2000);
  const nBtn = await page.evaluate(() => document.querySelectorAll('#attBtns button').length);
  await page.screenshot({ path: `${out}/0.png` }); await page.click("#attBtns button[data-att=prograde]", { timeout: 5000 }); await page.waitForTimeout(3000);
  const on = await page.evaluate(() => [...document.querySelectorAll('#attBtns button.on')].map((b) => b.dataset.att));
  await page.screenshot({ path: `${out}/1-navball.png` });
  await page.keyboard.press('m'); await page.waitForTimeout(3000);
  await page.screenshot({ path: `${out}/2-karte.png` });
  const status = await page.evaluate(() => document.querySelector("#status, .status, #hudStatus")?.textContent ?? document.body.innerText.match(/Luft [^\n]*/)?.[0] ?? ""); console.log(JSON.stringify({ nBtn, on, status }), 'Fehler:', JSON.stringify(errors.slice(0, 5)));
} finally { await browser.close(); server.httpServer.close(); }
