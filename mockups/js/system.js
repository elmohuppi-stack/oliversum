// The "Standard" system as data: sun, bodies, orbits, surface functions.
// Later, the Multiversum generator would produce the same structure from a seed.
(function () {
  const M = (window.M = window.M || {});
  const { fbm, ridged, smooth, mix } = M;

  const GM_SUN = 5.64e6; // m^3/s^2 -> orbit periods of minutes at a few km

  function hex(h) { return [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

  // craters: list of {c:[x,y,z], R, D}; returns [height, floor 0..1]
  function makeCraters(seed, n, rMin, rMax, radius) {
    const r = M.rng(seed), list = [];
    for (let i = 0; i < n; i++) {
      const R = rMin + (rMax - rMin) * Math.pow(r(), 2);
      list.push({ c: M.randDir(r), R, D: R * (0.22 + r() * 0.12), cosMax: Math.cos(2.2 * R / radius) });
    }
    return list;
  }
  function craters(list, d, radius) {
    let h = 0, floor = 0;
    for (let i = 0; i < list.length; i++) {
      const k = list[i];
      const dot = d[0] * k.c[0] + d[1] * k.c[1] + d[2] * k.c[2];
      if (dot < k.cosMax) continue;
      const x = (Math.acos(Math.min(1, dot)) * radius) / k.R;
      if (x < 1) { h += k.D * (x * x - 1); floor = Math.max(floor, 1 - x); }
      h += 0.38 * k.D * Math.exp(-((x - 1) * (x - 1)) / 0.05);
    }
    return [h, floor];
  }
  function angDist(a, b, radius) {
    return Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])) * radius;
  }

  // ---------- bodies ----------
  function homePlanet() {
    const r = 260, n1 = M.simplex3(11), n2 = M.simplex3(12), n3 = M.simplex3(13), n4 = M.simplex3(14);
    const b = { id: 'home', name: 'Grünhafen', kind: 'Heimatplanet', radius: r, a: 4200, phase: 0.55, g: 9,
      spin: 0.012, res: 'big', atmo: { color: 0x7cc0ff, sunset: 0xffa36b, scale: 1.13 }, water: 0, home: true, tint: 0x6fbf4f };
    const raw = (d) => {
      const c = fbm(n1, d[0], d[1], d[2], 5, 1.25) + 0.12;
      const land = smooth(0.0, 0.22, c);
      const mtn = Math.pow(ridged(n2, d[0], d[1], d[2], 5, 3.0), 2) * 58 * smooth(0.14, 0.5, c);
      const hills = fbm(n3, d[0], d[1], d[2], 4, 9) * 5 * land;
      return { h: c * 26 + mtn + hills, c, mtn };
    };
    // pick a landing pad: on solid lowland, on the day side near the terminator for warm light
    let best = null, bestScore = -1e9;
    const rr = M.rng(77), sunDir = M.norm([-Math.cos(b.phase), 0, -Math.sin(b.phase)]);
    for (let i = 0; i < 6000; i++) {
      const d = M.randDir(rr), v = raw(d);
      const sunCos = d[0] * sunDir[0] + d[1] * sunDir[1] + d[2] * sunDir[2];
      if (v.c < 0.26 || v.mtn > 5) continue;
      const score = -Math.abs(sunCos - 0.5) * 3 - Math.abs(d[1] - 0.25) - Math.abs(v.h - 9) * 0.05 + (v.c > 0.33 ? 0.4 : 0);
      if (score > bestScore) { bestScore = score; best = d; }
    }
    b.pad = best; b.padH = 9;
    const forest = M.simplex3(15);
    b.height = (d) => {
      const v = raw(d);
      const dist = angDist(d, b.pad, r);
      return mix(b.padH, v.h, smooth(34, 90, dist));
    };
    b.forest = (d) => fbm(forest, d[0], d[1], d[2], 3, 4);
    b.color = (d, h, slope) => {
      let col;
      if (h < 0) col = lerp3(hex(0x2e6b6e), hex(0xd7c48e), smooth(-14, -1, h));
      else if (h < 1.6) col = hex(0xe8d39a);
      else {
        const f = smooth(-0.05, 0.25, b.forest(d));
        col = lerp3(hex(0x7fc95a), hex(0x3d8a42), f);
        col = lerp3(col, hex(0x9fae5a), smooth(18, 34, h) * 0.6);
      }
      const rock = Math.max(smooth(0.22, 0.42, slope), smooth(30, 44, h) * 0.8);
      col = lerp3(col, hex(0x8a8274), rock);
      const nn = fbm(n4, d[0], d[1], d[2], 2, 6) * 6;
      col = lerp3(col, hex(0xf4f7fb), Math.max(smooth(44, 52, h + nn), smooth(0.9, 0.95, Math.abs(d[1]))));
      const dist = angDist(d, b.pad, r);
      if (dist < 40) col = lerp3(col, hex(0x9a9a86), 0.35 * (1 - dist / 40));
      return col;
    };
    return b;
  }

  function moon() {
    const r = 55, n = M.simplex3(21), cr = makeCraters(25, 34, 3, 16, r);
    const b = { id: 'moon', name: 'Kiesel', kind: 'Mond von Grünhafen', radius: r, parent: 'home', a: 650, phase: 2.2, g: 3,
      spin: 0.03, res: 'small', tint: 0xa6a6ad };
    b.height = (d) => fbm(n, d[0], d[1], d[2], 4, 2.5) * 3 + craters(cr, d, r)[0];
    b.color = (d, h) => {
      const fl = craters(cr, d, r)[1];
      let col = lerp3(hex(0x8e8e95), hex(0xb4b4ba), smooth(-2, 3, h));
      return lerp3(col, hex(0x6f6f77), smooth(0, 0.6, fl));
    };
    return b;
  }

  function lava() {
    const r = 110, n1 = M.simplex3(31), n2 = M.simplex3(32), rr = M.rng(33);
    const vol = [0, 1, 2].map(() => M.randDir(rr));
    const b = { id: 'lava', name: 'Glutstein', kind: 'Vulkanplanet', radius: r, a: 2000, phase: 3.4, g: 6,
      spin: 0.02, res: 'mid', atmo: { color: 0xff7a45, sunset: 0xff3d1f, scale: 1.07 }, lava: -4, tint: 0xd9553a };
    b.height = (d) => {
      let h = ridged(n1, d[0], d[1], d[2], 5, 2.2) * 24 - 11 + fbm(n2, d[0], d[1], d[2], 3, 7) * 3;
      for (const v of vol) {
        const dist = angDist(d, v, r);
        h += 26 * Math.pow(Math.max(0, 1 - dist / 48), 1.6) - 10 * Math.pow(Math.max(0, 1 - dist / 9), 1.2);
      }
      return h;
    };
    b.color = (d, h, slope) => {
      let col = lerp3(hex(0x2f292c), hex(0x5b4a45), smooth(-4, 14, h));
      col = lerp3(col, hex(0x7a6c66), smooth(16, 26, h));
      col = lerp3(col, hex(0xb2402a), smooth(-1, -3.5, h));
      return lerp3(col, hex(0x1f1b1d), smooth(0.35, 0.6, slope) * 0.5);
    };
    return b;
  }

  function desert() {
    const r = 200, n1 = M.simplex3(41), n2 = M.simplex3(42), n3 = M.simplex3(43);
    const duneDir = M.norm([0.3, 0.8, 0.5]);
    const b = { id: 'desert', name: 'Dünenkamm', kind: 'Wüstenplanet', radius: r, a: 6200, phase: 4.9, g: 7,
      spin: 0.009, res: 'mid', atmo: { color: 0xffb27a, sunset: 0xff6a3d, scale: 1.06 }, tint: 0xe0a46a };
    b.height = (d) => {
      const m = fbm(n1, d[0], d[1], d[2], 4, 1.8);
      const t = Math.max(0, m + 0.1) * 70, step = 9, f = t / step - Math.floor(t / step);
      const mesa = (Math.floor(t / step) + smooth(0.7, 1, f)) * step * 0.55;
      const cr = ridged(n2, d[0], d[1], d[2], 4, 2.4);
      const canyon = -30 * smooth(0.8, 0.96, cr);
      const lowland = 1 - smooth(0.0, 0.25, m + 0.1);
      const dune = Math.abs(Math.sin((d[0] * duneDir[0] + d[1] * duneDir[1] + d[2] * duneDir[2]) * r / 6 + fbm(n3, d[0], d[1], d[2], 2, 4) * 4)) * 2.6;
      return mesa + canyon + dune * lowland;
    };
    b.color = (d, h, slope) => {
      const bands = [hex(0xe9b47a), hex(0xc97a4a), hex(0xe8c590), hex(0xa95a3a), hex(0xd99a63)];
      const k = ((h * 0.45 + 40) | 0) % bands.length;
      let col = lerp3(hex(0xeacb92), bands[k], smooth(3, 8, h) * 0.8 + smooth(0.25, 0.5, slope) * 0.2);
      return lerp3(col, hex(0x7f4430), smooth(-6, -20, h));
    };
    return b;
  }

  function ice() {
    const r = 170, n1 = M.simplex3(51), n2 = M.simplex3(52), n3 = M.simplex3(53), rr = M.rng(54);
    const b = { id: 'ice', name: 'Frostkern', kind: 'Eisplanet', radius: r, a: 8200, phase: 1.3, g: 6,
      spin: 0.015, res: 'mid', atmo: { color: 0xcdefff, sunset: 0x9fc8ff, scale: 1.05 }, tint: 0xbfe3f2 };
    b.geysers = [0, 1, 2, 3, 4, 5].map(() => M.randDir(rr));
    b.height = (d) => {
      let h = fbm(n1, d[0], d[1], d[2], 5, 1.5) * 14;
      h -= 11 * smooth(0.86, 0.97, ridged(n2, d[0], d[1], d[2], 3, 3));
      h += Math.pow(Math.max(0, fbm(n3, d[0], d[1], d[2], 2, 10)), 3) * 60;
      for (const gz of b.geysers) h += 5 * Math.max(0, 1 - angDist(d, gz, r) / 9);
      return h;
    };
    b.color = (d, h, slope) => {
      let col = lerp3(hex(0xbfe3f2), hex(0xf3f8fb), smooth(-2, 8, h));
      col = lerp3(col, hex(0x7cc1e4), smooth(0.25, 0.5, slope));
      return lerp3(col, hex(0x2d6f9e), smooth(-5, -10, h));
    };
    return b;
  }

  function ringed() {
    const r = 240, n1 = M.simplex3(61), n2 = M.simplex3(62);
    const b = { id: 'ringed', name: 'Ringfels', kind: 'Ringplanet', radius: r, a: 10500, phase: 5.9, g: 10,
      spin: 0.007, res: 'mid', atmo: { color: 0xb9a1ff, sunset: 0xff8fb0, scale: 1.07 }, rings: [370, 640], tint: 0x9d8fb8 };
    b.height = (d) => fbm(n1, d[0], d[1], d[2], 5, 1.2) * 30 + ridged(n2, d[0], d[1], d[2], 4, 4) * 14;
    b.color = (d, h, slope) => {
      let col = lerp3(hex(0x57506a), hex(0x8d7f9e), smooth(-8, 12, h));
      col = lerp3(col, hex(0xc4b5cf), smooth(18, 30, h));
      return lerp3(col, hex(0x463f55), smooth(0.3, 0.55, slope) * 0.6);
    };
    return b;
  }

  function comet() {
    const r = 30, n = M.simplex3(71), cr = makeCraters(72, 10, 2, 7, r), n2 = M.simplex3(73);
    const b = { id: 'comet', name: 'Wanderer', kind: 'Komet', radius: r, a: 6800, e: 0.66, incl: 0.2, phase: 2.6, g: 1,
      spin: 0.05, res: 'small', stretch: [1.7, 1, 1.15], tint: 0xcfe6f0, tail: true };
    b.height = (d) => fbm(n, d[0], d[1], d[2], 4, 2.6) * 6 + craters(cr, d, r)[0];
    b.color = (d, h) => lerp3(hex(0x45454d), hex(0xd6ecf5), smooth(0.15, 0.45, fbm(n2, d[0], d[1], d[2], 3, 3) + h * 0.02));
    return b;
  }

  M.norm = function (v) { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };

  M.buildSystem = function () {
    const sun = { id: 'sun', name: 'Sonne', kind: 'Stern', radius: 500, gm: GM_SUN };
    const bodies = [lava(), homePlanet(), moon(), desert(), ice(), ringed(), comet()];
    const byId = { sun };
    for (const b of bodies) {
      byId[b.id] = b;
      b.gm = b.g * b.radius * b.radius;
    }
    for (const b of bodies) {
      const par = b.parent ? byId[b.parent] : sun;
      b.parentBody = par;
      b.omega = Math.sqrt(par.gm / Math.pow(b.a, 3));
      b.soi = b.a * Math.pow(b.gm / par.gm, 0.4);
    }
    // place Dünenkamm so that a transfer leaving Grünhafen now meets it (the map shows that plan)
    const h = byId.home, d = byId.desert, at = (h.a + d.a) / 2;
    const Tt = Math.PI * Math.sqrt(at ** 3 / GM_SUN);
    d.phase = h.phase + Math.PI - d.omega * Tt;
    return { GM: GM_SUN, sun, bodies, byId };
  };

  // position relative to parent at time t (orbit plane = XZ, comet inclined + elliptical)
  M.orbitPos = function (b, t) {
    if (!b.e) {
      const ang = b.phase + b.omega * t;
      return [Math.cos(ang) * b.a, 0, Math.sin(ang) * b.a];
    }
    const Mn = b.phase + b.omega * t;
    let E = Mn;
    for (let i = 0; i < 8; i++) E -= (E - b.e * Math.sin(E) - Mn) / (1 - b.e * Math.cos(E));
    const x = b.a * (Math.cos(E) - b.e), z = b.a * Math.sqrt(1 - b.e * b.e) * Math.sin(E);
    return [x, z * Math.sin(b.incl), z * Math.cos(b.incl)];
  };
  M.worldPos = function (sys, b, t) {
    const p = M.orbitPos(b, t);
    if (b.parent) { const q = M.worldPos(sys, sys.byId[b.parent], t); return [p[0] + q[0], p[1] + q[1], p[2] + q[2]]; }
    return p;
  };
})();
