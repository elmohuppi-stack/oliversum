// Seeded random numbers and 3D simplex noise (after Stefan Gustavson).
(function () {
  const M = (window.M = window.M || {});

  // mulberry32: small, fast, good enough for terrain
  M.rng = function (seed) {
    let s = seed >>> 0 || 1;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  const G3 = [1,1,0, -1,1,0, 1,-1,0, -1,-1,0, 1,0,1, -1,0,1, 1,0,-1, -1,0,-1, 0,1,1, 0,-1,1, 0,1,-1, 0,-1,-1];
  const F3 = 1 / 3, Gk = 1 / 6;

  M.simplex3 = function (seed) {
    const r = M.rng(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; const t = p[i]; p[i] = p[j]; p[j] = t; }
    const perm = new Uint8Array(512), pm12 = new Uint8Array(512);
    for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; pm12[i] = perm[i] % 12; }

    return function (x, y, z) {
      const s = (x + y + z) * F3;
      const i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
      const t = (i + j + k) * Gk;
      const x0 = x - (i - t), y0 = y - (j - t), z0 = z - (k - t);
      let i1, j1, k1, i2, j2, k2;
      if (x0 >= y0) {
        if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
        else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
        else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
      } else {
        if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
        else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
        else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      }
      const x1 = x0 - i1 + Gk, y1 = y0 - j1 + Gk, z1 = z0 - k1 + Gk;
      const x2 = x0 - i2 + 2 * Gk, y2 = y0 - j2 + 2 * Gk, z2 = z0 - k2 + 2 * Gk;
      const x3 = x0 - 1 + 3 * Gk, y3 = y0 - 1 + 3 * Gk, z3 = z0 - 1 + 3 * Gk;
      const ii = i & 255, jj = j & 255, kk = k & 255;
      let n = 0, tt, g;
      tt = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
      if (tt > 0) { g = pm12[ii + perm[jj + perm[kk]]] * 3; tt *= tt; n += tt * tt * (G3[g] * x0 + G3[g + 1] * y0 + G3[g + 2] * z0); }
      tt = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
      if (tt > 0) { g = pm12[ii + i1 + perm[jj + j1 + perm[kk + k1]]] * 3; tt *= tt; n += tt * tt * (G3[g] * x1 + G3[g + 1] * y1 + G3[g + 2] * z1); }
      tt = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
      if (tt > 0) { g = pm12[ii + i2 + perm[jj + j2 + perm[kk + k2]]] * 3; tt *= tt; n += tt * tt * (G3[g] * x2 + G3[g + 1] * y2 + G3[g + 2] * z2); }
      tt = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
      if (tt > 0) { g = pm12[ii + 1 + perm[jj + 1 + perm[kk + 1]]] * 3; tt *= tt; n += tt * tt * (G3[g] * x3 + G3[g + 1] * y3 + G3[g + 2] * z3); }
      return 32 * n; // about -1..1
    };
  };

  // fractal sum, about -1..1
  M.fbm = function (n, x, y, z, oct, freq) {
    let sum = 0, amp = 1, norm = 0, f = freq;
    for (let o = 0; o < oct; o++) { sum += n(x * f, y * f, z * f) * amp; norm += amp; amp *= 0.5; f *= 2.03; }
    return sum / norm;
  };

  // ridged fractal, 0..1, sharp crests at 1
  M.ridged = function (n, x, y, z, oct, freq) {
    let sum = 0, amp = 1, norm = 0, f = freq, w = 1;
    for (let o = 0; o < oct; o++) {
      let v = 1 - Math.abs(n(x * f, y * f, z * f));
      v *= v; v *= w; w = Math.min(1, v * 1.6);
      sum += v * amp; norm += amp; amp *= 0.5; f *= 2.07;
    }
    return sum / norm;
  };

  M.smooth = function (a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  M.mix = function (a, b, t) { return a + (b - a) * t; };
  M.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };

  // random unit vector
  M.randDir = function (r) {
    const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    return [s * Math.cos(a), u, s * Math.sin(a)];
  };
})();
