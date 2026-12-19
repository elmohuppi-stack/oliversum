// Bild vom Hyper-Falken auf dem Landeplatz (Welt 2) und vom Falken zum Vergleich.
//   npx vite build && node scripts/hyperfalke.mjs <ausgabeordner>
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
  await page.addInitScript(() => { const v = JSON.stringify({ music: false, sound: 'off', planetSize: 'welt2' }); localStorage.setItem('oliversum.welt2.settings.v1', v); });
  const ready = () => page.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 120000 });
  await page.goto(url); await ready(); await page.waitForTimeout(40000);
  await page.goto(url); await ready(); await page.waitForTimeout(6000);
  const info = await page.evaluate(() => { const c = window.__oliversum.center(); return { vehicles: c.vehicles.map((v) => `${v.kind}:${v.sites}`), base: c.base() }; });
  console.log(JSON.stringify(info));
  await page.evaluate(() => { const c = window.__oliversum.center(); c.launch('hyperfalke', 'pad', c.base().slice(0, 1)); });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/hyper-1.png` });
  await page.keyboard.press('c'); await page.waitForTimeout(1500); await page.screenshot({ path: `${out}/hyper-2.png` });
  // look at the intakes from the side and from above: drag to turn the view, the wheel to come closer
  await page.mouse.move(640, 300); await page.mouse.down(); await page.mouse.move(500, 200, { steps: 8 }); await page.mouse.up();
  for (let i = 0; i < 6; i++) await page.mouse.wheel(0, -300);
  await page.waitForTimeout(1500); await page.screenshot({ path: `${out}/hyper-3.png` });
  console.log('Fehler:', JSON.stringify(errors.slice(0, 5)));
} finally { await browser.close(); server.httpServer.close(); }
