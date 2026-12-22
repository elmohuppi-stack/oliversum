// Leistungsmessung: baut das Spiel, startet es im Chrome (mit Fenster, ohne 60-Hz-Bremse) und misst bei
// Kopernikus den Start, einen Abstieg und einen Tiefflug über Grünhafen. Abstieg und Tiefflug laufen je
// dreimal (jeweils nach einem frischen Laden der Seite); gespeichert wird der **Median** jeder Zahl, dazu
// alle Läufe unter `laeufe`. Einzelläufe streuen stark (derselbe Code gab im Abstieg p95 37 bis 104 ms).
// Das Ergebnis kommt nach messungen/<version>.json und wird mit der letzten früheren Messung verglichen.
// Bei jeder Version laufen lassen: ein Rückschritt fällt dann sofort auf.
//
//   npm run messung                 (oder: node scripts/messung.mjs [--size kopernikus] [--query "&terrain=main"] [--touch] [--laeufe 3])
//   npm run messung -- --size welt2 (Grünhafen mit R 63,71 km; Datei <version>-welt2.json; der Tiefflug fliegt auf jeder Größe 250 m/s)
//
// Ohne installiertes Chrome: CHROME=/usr/bin/brave-browser npm run messung (Pfad zu einem Chromium-Browser).
//
// Beim Messen keine anderen Fenster offen lassen, vor allem keine zweite Spielseite.
//
// --touch: als Touch-Gerät (grober Zeiger, also Grafik Mittel und weniger Arbeiter fürs Gelände), gespeichert
// als messungen/<version>-touch.json und nur mit solchen verglichen. Ein Telefon ist es nicht: Der Rechner
// bleibt derselbe, man sieht nur, was die Einstellungen für Touch kosten.
//
// Zahlen: Zeit pro Bild (Mittel, 95 %, längstes), Hänger (Bilder über 50 ms), fehlende Kacheln. Sie hängen
// vom Rechner ab: nur Messungen vom selben Rechner vergleichen (der Name steht in der Datei). Darum liegen die
// Messungen vom Mac (die ersten, bis 0.6.69) in messungen/, die von anderen Systemen in messungen/<system>/
// (z. B. messungen/linux/); verglichen wird nur innerhalb eines Ordners.
import { build, preview } from 'vite';
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { cpus, platform } from 'node:os';
import { execSync } from 'node:child_process';

const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
};
const size = arg('--size', 'kopernikus'), extra = arg('--query', ''), touch = process.argv.includes('--touch');
const runs = Math.max(1, Number(arg('--laeufe', '3')) || 3);
const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const file = `${version}${size !== 'kopernikus' ? `-${size}` : ''}${touch ? '-touch' : ''}`;
const dir = platform() === 'darwin' ? 'messungen' : `messungen/${platform()}`;
const commit = execSync('git rev-parse --short HEAD').toString().trim();
const dirty = execSync('git status --porcelain').toString().trim() !== '';

console.log('Baue …');
await build({ logLevel: 'error' });
const server = await preview({ logLevel: 'error', preview: { port: 0 } });
const url = server.resolvedUrls.local[0] + `?autostart${extra}`;
const browser = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }), headless: false, args: ['--window-size=1470,920', '--disable-gpu-vsync', '--disable-frame-rate-limit'] });
const result = { version, touch, commit: commit + (dirty ? '+' : ''), date: new Date().toISOString(), machine: `${cpus()[0]?.model ?? '?'} · ${cpus().length} Kerne · ${platform()}`, size, query: extra };
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, ...(touch ? { hasTouch: true, isMobile: true } : {}) });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  // beide Schlüssel: Welt 1 (bis 0.6.71) und Welt 2 (ab 0.6.72, src/world/epoch.ts), damit die Messung ältere Builds mitmisst
  await page.addInitScript((sz) => { const v = JSON.stringify({ music: false, sound: 'off', planetSize: sz }); localStorage.setItem('oliversum.settings.v1', v); localStorage.setItem('oliversum.welt2.settings.v1', v); }, size);
  const ready = () => page.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 120000 });

  // erster Start: die Fernbilder werden gebacken und im Browser behalten; danach misst jeder Start den
  // gewohnten Fall (Fernbilder aus dem Speicher)
  console.log('Erster Start, Fernbilder backen (40 s) …');
  await page.goto(url);
  await ready();
  await page.waitForTimeout(40000);
  const loads = [];
  for (let i = 0; i < 3; i++) {
    await page.goto(url);
    await ready();
    loads.push(await page.evaluate(() => performance.now()));
  }
  loads.sort((a, b) => a - b);
  result.start = { median_s: +(loads[1] / 1000).toFixed(2), all_s: loads.map((x) => +(x / 1000).toFixed(2)) };
  console.log(`Start bis spielbereit: ${result.start.median_s} s`);

  // ein Weg über Grünhafen: f(t) → [Winkel vom Landeplatz, Höhe über Grund]; die Seite setzt das Schiff
  // jedes Bild dorthin und zählt
  const fly = (seconds, path) => page.evaluate(([seconds, path]) => new Promise((done) => {
    const o = window.__oliversum, p = o.system.bodies[0].def, s = o.ship();
    const V = s.pos.constructor;
    const pad = new V(p.pad.x, p.pad.y, p.pad.z).applyQuaternion(p.spin.q);
    const side = new V(0, 1, 0).cross(pad).normalize();
    const f = (t) => new Function('t', 'R', 'return ' + path)(t, p.radius);
    const ground = (d) => p.radius + Math.max(p.height(d.clone().applyQuaternion(p.spin.qi)), p.seaLevel ?? -1e9);
    const at = (t) => { const [ang, alt] = f(t); const d = pad.clone().applyAxisAngle(side, ang).normalize(); return d.multiplyScalar(ground(d) + alt); };
    const frames = [], queue = [];
    s.mode = 'full'; s.asleep = false; s.gearContact.fill(false);
    const t0 = performance.now();
    let last = t0;
    const tick = (now) => {
      const t = (now - t0) / 1000;
      frames.push(now - last);
      last = now;
      queue.push([t, o.terrain().queued]);
      if (t < seconds) {
        const a = at(t), b = at(t + 0.01);
        s.pos.copy(a); s.vel.copy(b).sub(a).multiplyScalar(100); s.spin.set(0, 0, 0); s.hull = 3;
        requestAnimationFrame(tick);
        return;
      }
      const tEnd = performance.now();
      const wait = () => {
        s.pos.copy(at(seconds)); s.vel.set(0, 0, 0); s.hull = 3;
        if (o.terrain().queued === 0 || performance.now() - tEnd > 20000) done({ frames: frames.slice(1), queue, settle: (performance.now() - tEnd) / 1000 });
        else requestAnimationFrame(wait);
      };
      requestAnimationFrame(wait);
    };
    requestAnimationFrame(tick);
  }), [seconds, path]);
  const stats = (r) => {
    const f = [...r.frames].sort((a, b) => a - b), n = f.length;
    const q = (from, to) => Math.max(0, ...r.queue.filter(([t]) => t >= from && t < to).map(([, x]) => x));
    return {
      mittel_ms: +(f.reduce((a, b) => a + b, 0) / n).toFixed(1),
      p95_ms: +f[Math.floor(n * 0.95)].toFixed(1),
      laengstes_ms: +f[n - 1].toFixed(0),
      haenger_ueber_50ms: f.filter((x) => x > 50).length,
      kacheln_fehlend_erste_s: q(0, 1),
      kacheln_fehlend_danach_max: q(1, 1e9),
      fertig_nach_s: +r.settle.toFixed(1),
    };
  };
  const median = (xs) => { const a = [...xs].sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
  const medians = (list) => Object.fromEntries(Object.keys(list[0]).map((k) => [k, +median(list.map((r) => r[k])).toFixed(1)]));
  result.laeufe = [];
  for (let i = 1; i <= runs; i++) {
    // jeder Lauf mit frisch geladener Seite, damit er vom gleichen Zustand ausgeht
    await page.goto(url);
    await ready();
    await page.waitForTimeout(6000);
    console.log(`Lauf ${i} von ${runs}: Abstieg 15 km → 150 m in 15 s, Tiefflug 120 m über Grund, 250 m/s, 20 s …`);
    const abstieg = stats(await fly(15, '[0, 150 + 14850 * Math.pow(1 - t / 15, 2)]'));
    const tiefflug = stats(await fly(20, '[0.3 + t * 250 / R, 120]'));
    console.log(`  Abstieg p95 ${abstieg.p95_ms} ms, Tiefflug p95 ${tiefflug.p95_ms} ms`);
    result.laeufe.push({ abstieg, tiefflug });
  }
  result.abstieg = medians(result.laeufe.map((r) => r.abstieg));
  result.tiefflug = medians(result.laeufe.map((r) => r.tiefflug));
  result.fehler = errors.slice(0, 5);
} finally {
  await browser.close();
  server.httpServer.close();
}

// speichern und mit der letzten früheren Messung vergleichen
mkdirSync(dir, { recursive: true });
// die höchste Version unter dieser; eine Messung unter Last bekommt von Hand "ausgelassen_beim_vergleich": true und einen "hinweis"
const num = (v) => v.split('.').reduce((a, x) => a * 1000 + Number(x), 0);
const earlier = readdirSync(dir).filter((n) => n.endsWith('.json'))
  .map((n) => JSON.parse(readFileSync(`${dir}/${n}`, 'utf8')))
  .filter((m) => m.size === size && m.query === extra && !!m.touch === touch && num(m.version) < num(version) && !m.ausgelassen_beim_vergleich)
  .sort((a, b) => num(a.version) - num(b.version)).pop();
writeFileSync(`${dir}/${file}.json`, JSON.stringify(result, null, 2) + '\n');

const row = (name, now, was) => {
  const d = was === undefined ? '' : ` (vorher ${was}${now > was ? ', mehr' : now < was ? ', weniger' : ''})`;
  console.log(`  ${name.padEnd(28)} ${String(now).padStart(7)}${d}`);
};
console.log(`\nMessung ${version} (${result.commit}) auf ${result.machine}${earlier ? `, verglichen mit ${earlier.version}` : ''}`);
console.log(`  Median aus ${runs} Läufen; p95 je Lauf: Abstieg ${result.laeufe.map((r) => r.abstieg.p95_ms).join(' / ')}, Tiefflug ${result.laeufe.map((r) => r.tiefflug.p95_ms).join(' / ')} ms`);
if (earlier?.hinweis) console.log(`  Hinweis zur früheren Messung: ${earlier.hinweis}`);
if (earlier && earlier.machine !== result.machine) console.log('  Achtung: die frühere Messung kam von einem anderen Rechner.');
row('Start bis spielbereit (s)', result.start.median_s, earlier?.start.median_s);
for (const part of ['abstieg', 'tiefflug']) {
  console.log(` ${part === 'abstieg' ? 'Abstieg' : 'Tiefflug'}`);
  for (const [k, v] of Object.entries(result[part])) row(k, v, earlier?.[part]?.[k]);
}
if (result.fehler.length) console.log('Fehler im Spiel:\n  ' + result.fehler.join('\n  '));
console.log(`\nGespeichert: ${dir}/${file}.json`);
