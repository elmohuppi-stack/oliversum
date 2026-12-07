// Pictures of the Planetenwerkstatt: starts the dev server, opens werkstatt.html?sheet with the given
// settings in headless Chrome and saves the sheet of all views. For checking planet looks by eye.
//
//   node scripts/werkstatt.mjs <out.png> [query]      e.g.  node scripts/werkstatt.mjs /tmp/a.png "body=home&layer=slope"
import { createServer } from 'vite';
import { chromium } from 'playwright-core';

const [out = 'werkstatt.png', query = ''] = process.argv.slice(2);
const server = await createServer({ logLevel: 'error', server: { port: 0 } });
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 2160, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  await page.goto(`${url}werkstatt.html?sheet&${query}`);
  await page.waitForFunction(() => window.__werk?.ready, null, { timeout: 180000 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: out });
  console.log(JSON.stringify(await page.evaluate(() => window.__werk.info)));
  if (errors.length) console.log('Fehler:\n' + errors.join('\n'));
} finally {
  await browser.close();
  await server.close();
}
