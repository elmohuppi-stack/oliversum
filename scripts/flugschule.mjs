// Fliegt die Flugschule wie ein Schüler: nur mit Tasten und Knöpfen, die auf der Karte stehen, im echten Spiel.
//   npx vite --port 5199 &  node scripts/flugschule.mjs <lektion> <ausgabeordner> [url]
import { chromium } from 'playwright-core';
const [, , id, out, url = 'http://localhost:5199/'] = process.argv;
const T0 = Date.now(), log = (...a) => console.log(id, ((Date.now() - T0) / 1000).toFixed(0), ...a);
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=gl', '--ignore-gpu-blocklist'] });
try {
  const p = await br.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', (e) => log('FEHLER', String(e)));
  await p.addInitScript(() => localStorage.setItem('oliversum.welt2.settings.v1', JSON.stringify({ music: false, sound: 'off', planetSize: 'welt2', graphics: 'low' })));
  await p.goto(url, { waitUntil: 'commit' });
  await p.waitForFunction(() => window.__oliversum?.ready, null, { timeout: 60000 });
  if (id === 'schweben') await p.screenshot({ path: `${out}/schule-start.png` });
  await p.click('#menuSchool');
  if (id === 'schweben') await p.screenshot({ path: `${out}/schule-liste.png` });
  const names = { schweben: 0, flug: 1, navball: 2, rundflug: 3, bahn: 4 };
  await p.locator('.sLesson').nth(names[id]).click();
  const held = new Set();
  const keys = async (want) => {
    for (const k of [...held]) if (!want.includes(k)) { await p.keyboard.up(k); held.delete(k); }
    for (const k of want) if (!held.has(k)) { await p.keyboard.down(k); held.add(k); }
  };
  const look = () => p.evaluate(() => {
    const s = window.__oliversum.ship(), sys = window.__oliversum.system, n = (q) => document.querySelector(q)?.textContent ?? '';
    const m = n('#navball .head').match(/(\d+)° .*?([+-]?\d+)$/) ?? n('#navball .head').match(/(\d+)°.*?([+-]?\d+)°/) ?? [0, 0, 0];
    const [x, y, z, w] = s.rot.toArray(), P = s.pos.clone().normalize();
    // Schräglage: wie weit die rechte Seite unter der linken liegt
    const rx = [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)];
    const roll = Math.asin(rx[0] * P.x + rx[1] * P.y + rx[2] * P.z) * 57.3;
    // der Platz, wie ihn die lila Zeichen zeigen: Abstand am Boden und Seite
    const home = sys.bodies[0].def, F = s.pos.clone().set(0, 0, 1).applyQuaternion(s.rot);
    const pad = s.pos.clone().set(home.pad.x, home.pad.y, home.pad.z).normalize();
    if (home.spin) pad.applyQuaternion(home.spin.q);
    const N = P.clone().set(0, 1, 0).addScaledVector(P, -P.y).normalize(), E = N.clone().cross(P);
    const az = (a) => Math.atan2(a.dot(E), a.dot(N)) * 57.3;
    const dist = P.angleTo(pad) * home.radius, side = ((az(pad) - az(F)) % 360 + 540) % 360 - 180;
    return { dist, side, spd: parseFloat(n('#hSpd')), roll, at: document.querySelectorAll('.sDots i.on').length, text: n('.sText'), mode: s.mode, alt: s.altitude, thr: s.throttle, hdg: +m[1], pitch: +m[2], end: /^✓ (Lektion|Lesson)/.test(n('.sText')), left: [...document.querySelectorAll('.sKeys .try kbd')].map((k) => k.textContent), now: !!document.querySelector('.sTry.now'), hull: s.hull, vis: ['#navball', '#hShip', '#attBtns', '#nTgt'].filter((q) => { const e = document.querySelector(q); return e.offsetParent && getComputedStyle(e).visibility !== 'hidden'; }).join(' ') };
  });
  const d180 = (a) => ((a % 360) + 540) % 360 - 180;
  let last = '', spur = 0;
  const begin = Date.now();
  for (;;) {
    const v = await look();
    if (v.text !== last) {
      log(`[${v.at}] ${v.text} | ${v.mode} ${v.alt.toFixed(0)} m, Hülle ${v.hull}, Kurs ${v.hdg}, Platz ${v.dist.toFixed(0)} m / ${v.side.toFixed(0)}°, Schräglage ${v.roll.toFixed(0)}, sichtbar: ${v.vis}`);
      last = v.text;
      if (!v.text.startsWith('✓')) await p.screenshot({ path: `${out}/schule-${id}-${v.at}.png` });
    }
    if (process.env.SPUR && Date.now() - spur > 3000) { spur = Date.now(); log(`  … ${v.mode} ${v.alt.toFixed(0)} m, ${v.spd} m/s, Platz ${v.dist.toFixed(0)} m / ${v.side.toFixed(0)}°, Schräglage ${v.roll.toFixed(0)}, Neigung ${v.pitch}`); }
    if (v.end) { await keys([]); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/schule-${id}-ende.png` }); break; }
    if (Date.now() - begin > (id === 'rundflug' ? 260000 : 85000)) { throw new Error(`zu lang: ${JSON.stringify(v)}`); }
    const t = v.text, w = [];
    const level = (to) => { if (v.pitch < to - 2) w.push('s'); else if (v.pitch > to + 2) w.push('w'); };
    const head = (to) => { const e = d180(to - v.hdg); if (Math.abs(e) > 3) w.push(v.mode === 'flight' ? (e > 0 ? 'd' : 'a') : e > 0 ? 'e' : 'q'); };
    if (!t.startsWith('✓')) {
      const rund = names[id] === 3;
      if (rund && /^Schalte auf Flug/.test(t)) {
        if (v.mode === 'hover') await p.keyboard.press(' '); else { if (v.thr < 0.2) await p.keyboard.press('y'); else if (v.thr > 0.6 && v.dist > 600) w.push('Control'); level(v.alt < 350 ? 10 : 1); }
      } else if (/^Kehr um/.test(t)) {
        const want = Math.abs(v.side) < 14 ? 0 : 72;
        if (v.roll < want - 8) w.push('e'); else if (v.roll > want + 8) w.push('q');
        if (want && v.roll > 45 && v.pitch < 25) w.push('s'); else if (!want) level(0);
      } else if (/^Flieg auf die Raute/.test(t)) {
        if (v.dist < 1900 && v.mode === 'flight') await p.keyboard.press(' ');
        else if (v.mode === 'flight') { level(-Math.atan2(v.alt, v.dist) * 57.3); /* auf die Raute zielen */ if (v.roll > 8) w.push('q'); else if (v.roll < -8) w.push('e'); if (v.side > 3) w.push('d'); else if (v.side < -3) w.push('a'); }
      } else if (/^Schweb zum Platz/.test(t)) {
        if (v.alt > 85) w.push('Control');
        if (Math.abs(v.side) > 4 && v.dist > 12) w.push(v.side > 0 ? 'e' : 'q');
        if (v.dist > 8 && Math.abs(v.side) < 25 && v.spd < Math.max(3, v.dist / 5)) w.push('w'); else if (v.dist < 8 || v.spd > v.dist / 4) w.push('f');
      } else if (/^Heb ab|^Steig/.test(t)) w.push('Shift');
      else if (/^Flieg in alle/.test(t)) w.push('w');
      else if (/^Brems/.test(t)) w.push('f');
      else if (/^Dreh das|^Schau auf/.test(t)) w.push('e');
      else if (/^Lande/.test(t)) { if (v.alt > 12 || Math.floor(Date.now() / 300) % 2) w.push('Control'); }
      else if (/^Dreh die Nase/.test(t)) head(90);
      else if (/^Schalte auf Flug/.test(t)) { if (v.mode === 'hover') await p.keyboard.press(' '); else { if (v.thr < 1) await p.keyboard.press('y'); level(/10°/.test(t) ? 10 : 3); } }
      else if (/^Nimm den Schub/.test(t)) { if (v.thr > 0.55) w.push('Control'); level(2); }
      else if (/^Drück die Nase/.test(t)) { if (v.left.includes('W')) w.push('w'); else if (v.left.includes('S')) w.push('s'); else level(15); }
      else if (/^Flieg geradeaus/.test(t)) level(4);
      else if (/^Such/.test(t)) level(0);
      else if (/Dreh um 45|nach Süden/.test(t)) {
        // rechtsherum: schräg legen, dann ziehen; kurz vor dem Ziel gerade
        const near = /Süden/.test(t) && Math.abs(d180(180 - v.hdg)) < 14;
        const want = near ? 0 : 55;
        if (v.roll < want - 8) w.push('e'); else if (v.roll > want + 8) w.push('q');
        if (!near && v.roll > 30 && v.pitch < 15) w.push('s');
      }
      else if (/^Schalte zurück/.test(t)) { if (v.mode === 'flight') await p.keyboard.press(' '); else w.push('f'); }
      else if (/▲/.test(t)) await p.click('#attBtns [data-att=prograde]');
      else if (/▼/.test(t)) await p.click('#attBtns [data-att=retrograde]');
      else if (/^Gib Schub/.test(t)) {
        const [apo, peri = ''] = await p.evaluate(() => document.querySelector('#hApPe').textContent.split('·'));
        if ((/zweite/.test(t) && parseFloat(peri) < 24) || (/erste/.test(t) && parseFloat(apo) > parseFloat(t.match(/über ([\d.,]+)/)[1].replace(',', '.')) + 1)) await p.keyboard.press('n'); else if (v.thr < 1 && !(/zweite/.test(t) && parseFloat(peri) < 25)) await p.keyboard.press('y');
      } else if (/^Schub aus/.test(t)) await p.keyboard.press('n');
    }
    else {
      // gelesen: weiter mit der Eingabetaste, abwechselnd mit einem Klick auf den Knopf
      await p.waitForTimeout(500);
      if (v.at % 2) await p.keyboard.press('Enter'); else await p.locator('.sKeys button').first().click();
    }
    // Ziel erreicht, aber noch Tasten übrig: genau die drücken
    if (v.now && v.left.length) { w.length = 0; w.push({ Strg: 'Control', Shift: 'Shift' }[v.left[0]] ?? v.left[0].toLowerCase()); await keys(w); await p.waitForTimeout(450); continue; }
    await keys(w);
    // tap, not hold, near the goal
    if (w.length && /Nase|Neigung|geradeaus|Such/.test(t)) { await p.waitForTimeout(60); await keys([]); }
    await p.waitForTimeout(60);
  }
  // hinaus: zurück im Startmenü, ohne Spielstand, der etwas überschreibt
  await p.getByText('Flugschule verlassen').first().click();
  await p.waitForTimeout(500);
  log('danach:', await p.evaluate(() => `${document.getElementById('menuTitle').textContent}, ${JSON.stringify(window.__oliversum.crafts())}, Klassen „${document.body.className}“, gemerkt ${localStorage.getItem('oliversum.school.v1')}, gespeichert ${Object.keys(localStorage).join(' ')}`));
} finally { await br.close(); }
