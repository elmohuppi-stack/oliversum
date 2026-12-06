// 2D system map with a predicted, patched-conic trajectory:
// escape hyperbola (Grünhafen) -> transfer ellipse (Sonne) -> flyby hyperbola (Dünenkamm).
(function () {
  const M = (window.M = window.M || {});

  const LOOK = {
    a: { bg: ['#1b2147', '#1b2147'], grid: null, orbit: 'rgba(255,255,255,0.22)', orbitW: 2, soi: 'rgba(255,255,255,0.28)', dash: [7, 7],
      traj: '#ff9a3d', traj2: '#ffd166', trajW: 4, glow: 0, font: '700 13px "Baloo 2", system-ui', small: '600 11px "Baloo 2", system-ui',
      chip: 'rgba(255,255,255,0.13)', text: '#ffffff', sub: 'rgba(255,255,255,0.7)', planetOutline: '#ffffff', upper: false },
    b: { bg: ['#2c1e48', '#110b20'], grid: null, orbit: 'rgba(255,214,186,0.22)', orbitW: 1.5, soi: 'rgba(255,196,160,0.32)', dash: [4, 6],
      traj: '#5ff0d8', traj2: '#ffb07a', trajW: 3, glow: 14, font: '700 13px "Baloo 2", system-ui', small: '500 11px "Baloo 2", system-ui',
      chip: 'rgba(255,236,214,0.12)', text: '#fff4e6', sub: 'rgba(255,236,214,0.7)', planetOutline: 'rgba(255,240,220,0.8)', upper: false },
    c: { bg: ['#03060c', '#010205'], grid: 'rgba(90,200,255,0.08)', orbit: 'rgba(120,200,255,0.33)', orbitW: 1, soi: 'rgba(120,200,255,0.28)', dash: [3, 4],
      traj: '#4fe3ff', traj2: '#ffcc4d', trajW: 1.6, glow: 6, font: '500 11px ui-monospace, Menlo, monospace', small: '400 10px ui-monospace, Menlo, monospace',
      chip: 'rgba(10,30,45,0.85)', text: '#cfefff', sub: 'rgba(160,210,235,0.75)', planetOutline: 'rgba(160,220,255,0.6)', upper: true },
  };

  function fmtTime(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function fmtKm(m) { return m >= 1000 ? (m / 1000).toFixed(2).replace('.', ',') + ' km' : Math.round(m) + ' m'; }

  // plan once per system: the trajectory in world XZ coordinates (y = map down = +Z)
  M.planTransfer = function (sys) {
    const home = sys.byId.home, des = sys.byId.desert, GM = sys.GM;
    const hp = M.orbitPos(home, 0), th1 = Math.atan2(hp[2], hp[0]);
    const a1 = home.a, a2 = des.a, at = (a1 + a2) / 2, e = (a2 - a1) / (a2 + a1);
    const Tt = Math.PI * Math.sqrt(at ** 3 / GM);
    const arr = [Math.cos(th1 + Math.PI) * a2, Math.sin(th1 + Math.PI) * a2];
    const dNow = M.orbitPos(des, 0);
    const out = { Tt, at, e, th1, home: [hp[0], hp[2]], arrive: arr, desNow: [dNow[0], dNow[2]] };

    // 2) transfer ellipse around the sun, clipped to the gap between the two spheres of influence
    out.xfer = [];
    const pe = at * (1 - e * e);
    for (let nu = 0; nu <= Math.PI; nu += 0.004) {
      const r = pe / (1 + e * Math.cos(nu)), x = Math.cos(th1 + nu) * r, z = Math.sin(th1 + nu) * r;
      if (Math.hypot(x - out.home[0], z - out.home[1]) < home.soi) continue;
      if (Math.hypot(x - arr[0], z - arr[1]) < des.soi) break;
      out.xfer.push([x, z]);
    }
    out.exit = out.xfer[0];
    out.entry = out.xfer[out.xfer.length - 1];
    out.tEntry = Tt * 0.9;

    // 1) escape hyperbola around Grünhafen, ending exactly where the transfer ellipse leaves its sphere
    const eh = 1.25, rp = 520, p = rp * (1 + eh);
    const nSoiH = Math.acos((p / home.soi - 1) / eh);
    const angE = Math.atan2(out.exit[1] - out.home[1], out.exit[0] - out.home[0]);
    const w = angE - nSoiH;
    out.park = rp;
    out.esc = [];
    for (let nu = -1.1; nu <= nSoiH; nu += 0.02) {
      const r = p / (1 + eh * Math.cos(nu));
      out.esc.push([out.home[0] + Math.cos(nu + w) * r, out.home[1] + Math.sin(nu + w) * r]);
    }
    out.esc.push(out.exit);
    out.ship = out.esc[0];
    out.pe1 = [out.home[0] + Math.cos(w) * rp, out.home[1] + Math.sin(w) * rp];

    // 3) flyby hyperbola around Dünenkamm at its arrival position
    const ef = 1.5, rpf = des.radius + 140, pf = rpf * (1 + ef);
    const nSoi = Math.acos((pf / des.soi - 1) / ef);
    const u = Math.atan2(out.entry[1] - arr[1], out.entry[0] - arr[0]);
    const wf = u - nSoi;
    out.fly = [];
    for (let nu = -nSoi; nu <= nSoi; nu += 0.02) {
      const r = pf / (1 + ef * Math.cos(nu));
      out.fly.push([arr[0] + Math.cos(wf - nu) * r, arr[1] + Math.sin(wf - nu) * r]);
    }
    out.peF = [arr[0] + Math.cos(wf) * rpf, arr[1] + Math.sin(wf) * rpf];
    out.ap = a2; out.peSun = a1;
    return out;
  };

  M.drawMap = function (cv, sys, style, view, plan) {
    const L = LOOK[style.key], dpr = window.devicePixelRatio || 1;
    const W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const up = (s) => (L.upper ? s.toUpperCase() : s);

    // background
    const gr = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7);
    gr.addColorStop(0, L.bg[0]); gr.addColorStop(1, L.bg[1]);
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);

    const base = (Math.min(W, H) / 2 / 11600) * 0.95;
    const sc = base * view.zoom;
    const cx = W / 2 + view.panX, cy = H / 2 + view.panY;
    const X = (x) => cx + x * sc, Y = (z) => cy + z * sc;

    // grid (style C): distance rings and spokes
    if (L.grid) {
      ctx.strokeStyle = L.grid; ctx.lineWidth = 1; ctx.fillStyle = L.sub; ctx.font = L.small;
      for (let r = 2000; r <= 12000; r += 2000) {
        ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, Math.PI * 2); ctx.stroke();
        ctx.fillText(up(r / 1000 + ' km'), cx + r * sc * 0.707 + 4, cy - r * sc * 0.707 - 4);
      }
      for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(t) * 12000 * sc, cy + Math.sin(t) * 12000 * sc); ctx.stroke(); }
    }

    // orbits
    ctx.strokeStyle = L.orbit; ctx.lineWidth = L.orbitW; ctx.setLineDash([]);
    for (const b of sys.bodies) {
      if (b.parent) continue;
      ctx.beginPath();
      if (!b.e) ctx.arc(cx, cy, b.a * sc, 0, Math.PI * 2);
      else {
        const T0 = (Math.PI * 2) / b.omega;
        for (let i = 0; i <= 240; i++) { const p = M.orbitPos(b, (i / 240) * T0 - b.phase / b.omega); i ? ctx.lineTo(X(p[0]), Y(p[2])) : ctx.moveTo(X(p[0]), Y(p[2])); }
      }
      ctx.stroke();
    }
    // moon orbit
    const hp = M.orbitPos(sys.byId.home, 0);
    ctx.beginPath(); ctx.arc(X(hp[0]), Y(hp[2]), sys.byId.moon.a * sc, 0, Math.PI * 2); ctx.stroke();

    // spheres of influence
    ctx.strokeStyle = L.soi; ctx.setLineDash(L.dash); ctx.lineWidth = 1;
    const soiAt = (b, x, z) => { ctx.beginPath(); ctx.arc(X(x), Y(z), b.soi * sc, 0, Math.PI * 2); ctx.stroke(); };
    for (const b of sys.bodies) { if (b.parent || b.id === 'comet') continue; const p = M.orbitPos(b, 0); soiAt(b, p[0], p[2]); }
    soiAt(sys.byId.desert, plan.arrive[0], plan.arrive[1]);
    ctx.setLineDash([]);

    // target: where Dünenkamm is now -> where it will be on arrival
    const des = sys.byId.desert;
    const a0 = Math.atan2(plan.desNow[1], plan.desNow[0]);
    let a1 = Math.atan2(plan.arrive[1], plan.arrive[0]); while (a1 < a0) a1 += Math.PI * 2;
    ctx.strokeStyle = '#' + des.tint.toString(16).padStart(6, '0'); ctx.globalAlpha = 0.65; ctx.lineWidth = Math.max(1.5, L.orbitW + 1); ctx.setLineDash([2, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, des.a * sc, a0 + 0.06, a1 - 0.06); ctx.stroke(); ctx.setLineDash([]);
    const ah = a1 - 0.06, ax = cx + Math.cos(ah) * des.a * sc, ay = cy + Math.sin(ah) * des.a * sc;
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(ah + Math.PI / 2); ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-6, -11); ctx.lineTo(6, -11); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.globalAlpha = 1;

    // trajectory
    const path = (pts, col, w, dash) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = 'round';
      if (dash) ctx.setLineDash(dash);
      if (L.glow) { ctx.shadowColor = col; ctx.shadowBlur = L.glow; }
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])))); ctx.stroke(); ctx.restore();
    };
    // parking orbit (faint)
    ctx.strokeStyle = L.traj; ctx.globalAlpha = 0.3; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(X(plan.home[0]), Y(plan.home[1]), plan.park * sc, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    path(plan.esc, L.traj, L.trajW);
    path(plan.xfer, L.traj, L.trajW, style.key === 'a' ? [10, 7] : null);
    path([plan.entry].concat(plan.fly), L.traj2, L.trajW);

    // bodies
    const sunR = Math.max(9, sys.sun.radius * sc);
    const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunR * 2.4);
    sg.addColorStop(0, '#fff3c4'); sg.addColorStop(0.4, '#ffb347'); sg.addColorStop(0.42, 'rgba(255,150,60,0.35)'); sg.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, sunR * 2.4, 0, Math.PI * 2); ctx.fill();
    const dot = (x, z, b, ghost) => {
      const r = Math.max(4, b.radius * sc);
      ctx.globalAlpha = ghost ? 0.45 : 1;
      ctx.fillStyle = '#' + b.tint.toString(16).padStart(6, '0');
      ctx.beginPath(); ctx.arc(X(x), Y(z), r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = L.planetOutline; ctx.lineWidth = style.key === 'a' ? 2 : 1;
      if (ghost) ctx.setLineDash([3, 3]);
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      return r;
    };
    const label = (x, y, title, sub, dx, dy, col) => {
      ctx.font = L.font; const w1 = ctx.measureText(up(title)).width;
      ctx.font = L.small; const w2 = sub ? ctx.measureText(up(sub)).width : 0;
      const w = Math.max(w1, w2) + 14, h = sub ? 36 : 22, lx = x + dx, ly = y + dy;
      ctx.fillStyle = L.chip;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(lx, ly, w, h, style.key === 'c' ? 2 : 8); else ctx.rect(lx, ly, w, h);
      ctx.fill();
      if (style.key === 'c') { ctx.strokeStyle = L.orbit; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.fillStyle = col || L.text; ctx.font = L.font; ctx.fillText(up(title), lx + 7, ly + 15);
      if (sub) { ctx.fillStyle = L.sub; ctx.font = L.small; ctx.fillText(up(sub), lx + 7, ly + 29); }
    };
    for (const b of sys.bodies) {
      if (b.id === 'desert') continue;
      const p = M.worldPos(sys, b, 0);
      const r = dot(p[0], p[2], b);
      if (b.id !== 'moon' || view.zoom > 2.2) label(X(p[0]), Y(p[2]), b.name, null, r + 4, -r - 18);
    }
    let r = dot(plan.desNow[0], plan.desNow[1], des);
    label(X(plan.desNow[0]), Y(plan.desNow[1]), 'Dünenkamm', 'jetzt', r + 4, -r - 30);
    r = dot(plan.arrive[0], plan.arrive[1], des, true);
    label(X(plan.arrive[0]), Y(plan.arrive[1]), 'Dünenkamm', 'bei Ankunft · in ' + fmtTime(plan.Tt), r + 8, r + 10, L.traj2);

    // markers
    const mark = (p, col, kind) => {
      const x = X(p[0]), y = Y(p[1]);
      ctx.fillStyle = col; ctx.strokeStyle = L.bg[1]; ctx.lineWidth = 2;
      ctx.beginPath();
      if (kind === 'diamond') { ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y); ctx.lineTo(x, y + 6); ctx.lineTo(x - 6, y); ctx.closePath(); }
      else ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      return [x, y];
    };
    let q = mark(plan.exit, L.traj, 'circle');
    label(q[0], q[1], 'Austritt Grünhafen', 'Einfluss: Sonne', -150, 6);
    q = mark(plan.entry, L.traj2, 'circle');
    label(q[0], q[1], 'Eintritt Dünenkamm', 'in ' + fmtTime(plan.tEntry), -150, -46);
    q = mark(plan.peF, L.traj2, 'diamond');
    label(q[0], q[1], 'Nächste Annäherung', '140 m über Grund', 12, -44, L.traj2);
    if (view.zoom > 1.6) {
      q = mark(plan.pe1, L.traj, 'diamond');
      label(q[0], q[1], 'Pe', fmtKm(plan.park - sys.byId.home.radius) + ' über Grund', 10, 4);
    }
    // ship
    const sp = plan.ship, sx = X(sp[0]), sy = Y(sp[1]), nx = plan.esc[1];
    const ang = Math.atan2(Y(nx[1]) - sy, X(nx[0]) - sx);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang); ctx.fillStyle = L.text;
    if (L.glow) { ctx.shadowColor = L.traj; ctx.shadowBlur = 10; }
    ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-6, -6); ctx.lineTo(-3, 0); ctx.lineTo(-6, 6); ctx.closePath(); ctx.fill(); ctx.restore();

    // scale bar
    const km = 2000 * sc;
    ctx.strokeStyle = L.sub; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(24, H - 28); ctx.lineTo(24 + km, H - 28); ctx.stroke();
    ctx.fillStyle = L.sub; ctx.font = L.small; ctx.fillText(up('2 km'), 24, H - 36);

    return { Tt: fmtTime(plan.Tt), entry: fmtTime(plan.tEntry), ap: fmtKm(plan.ap), pe: fmtKm(plan.peSun) };
  };
})();
