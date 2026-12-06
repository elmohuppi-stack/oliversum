// Planet meshes, materials, atmosphere, water, sun, stars and surface props.
(function () {
  const M = (window.M = window.M || {});
  const T = THREE;

  // ---------- materials ----------
  let toonGrad = null;
  function gradient() {
    if (toonGrad) return toonGrad;
    const data = new Uint8Array([60, 130, 200, 255]);
    toonGrad = new T.DataTexture(data, 4, 1, T.RedFormat);
    toonGrad.minFilter = toonGrad.magFilter = T.NearestFilter;
    toonGrad.needsUpdate = true;
    return toonGrad;
  }
  M.mat = function (style, o) {
    o = o || {};
    const base = { color: o.color !== undefined ? o.color : 0xffffff, vertexColors: !!o.vertexColors, fog: !!o.fog,
      transparent: !!o.transparent, opacity: o.opacity !== undefined ? o.opacity : 1, side: o.side || T.FrontSide };
    if (o.emissive !== undefined) base.emissive = o.emissive;
    if (style.shading === 'lambert') return new T.MeshLambertMaterial(Object.assign(base, { flatShading: true }));
    if (style.shading === 'toon') return new T.MeshToonMaterial(Object.assign(base, { gradientMap: gradient() }));
    return new T.MeshStandardMaterial(Object.assign(base, {
      roughness: o.rough !== undefined ? o.rough : 0.88, metalness: o.metal !== undefined ? o.metal : 0, flatShading: !!o.flat }));
  };

  // ---------- cube sphere ----------
  const FACES = [
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ];
  function cubeSphereDirs(n) {
    const dirs = [], idx = [];
    for (const [nrm, u, v] of FACES) {
      const off = dirs.length / 3;
      for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
        // tan warp gives more even cells than a plain cube projection
        const a = Math.tan(((i / n) * 2 - 1) * Math.PI / 4), b = Math.tan(((j / n) * 2 - 1) * Math.PI / 4);
        const x = nrm[0] + u[0] * a + v[0] * b, y = nrm[1] + u[1] * a + v[1] * b, z = nrm[2] + u[2] * a + v[2] * b;
        const l = Math.hypot(x, y, z);
        dirs.push(x / l, y / l, z / l);
      }
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const p = off + j * (n + 1) + i;
        idx.push(p, p + 1, p + n + 1, p + 1, p + n + 2, p + n + 1);
      }
    }
    return { dirs, idx };
  }

  // Terrain mesh for a body: same height function the game would use for collision.
  M.buildTerrain = function (body, style) {
    const n = style.res[body.res];
    const { dirs, idx } = cubeSphereDirs(n);
    const r = body.radius, st = body.stretch || [1, 1, 1];
    const pos = new Float32Array(dirs.length);
    for (let i = 0; i < dirs.length; i += 3) {
      const d = [dirs[i], dirs[i + 1], dirs[i + 2]];
      const R = r + body.height(d);
      pos[i] = d[0] * R * st[0]; pos[i + 1] = d[1] * R * st[1]; pos[i + 2] = d[2] * R * st[2];
    }
    let g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.deleteAttribute('normal');
    g = T.BufferGeometryUtils.mergeVertices(g, 1e-3);
    if (style.flat) g = g.toNonIndexed();
    g.computeVertexNormals();

    // colors from height and slope
    const P = g.attributes.position, N = g.attributes.normal, cnt = P.count;
    const col = new Float32Array(cnt * 3), c = new T.Color();
    const colorAt = (x, y, z, nx, ny, nz) => {
      const l = Math.hypot(x / st[0], y / st[1], z / st[2]);
      const d = [x / st[0] / l, y / st[1] / l, z / st[2] / l];
      const h = l - r;
      const slope = 1 - Math.max(0, nx * d[0] + ny * d[1] + nz * d[2]);
      return body.color(d, h, slope);
    };
    const tweak = (rgb) => {
      c.setRGB(rgb[0], rgb[1], rgb[2], T.SRGBColorSpace);
      if (style.key === 'a') c.offsetHSL(0, 0.08, 0.04);
      if (style.key === 'b') c.offsetHSL(0.005, 0.05, 0.02);
      if (style.key === 'c') c.offsetHSL(0, -0.12, -0.04);
      return c;
    };
    if (style.flat) {
      for (let f = 0; f < cnt; f += 3) {
        let x = 0, y = 0, z = 0;
        for (let k = 0; k < 3; k++) { x += P.getX(f + k); y += P.getY(f + k); z += P.getZ(f + k); }
        tweak(colorAt(x / 3, y / 3, z / 3, N.getX(f), N.getY(f), N.getZ(f)));
        for (let k = 0; k < 3; k++) c.toArray(col, (f + k) * 3);
      }
    } else {
      for (let i = 0; i < cnt; i++) {
        tweak(colorAt(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i)));
        c.toArray(col, i * 3);
      }
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    const m = new T.Mesh(g, M.mat(style, { vertexColors: true, fog: !!body.home }));
    m.receiveShadow = true;
    return m;
  };

  // surface point helper: position on the terrain in the body's local frame
  M.surfacePoint = function (body, d, lift) {
    const R = body.radius + body.height(d) + (lift || 0);
    return new T.Vector3(d[0] * R, d[1] * R, d[2] * R);
  };
  // orient an object so +Y points away from the planet centre
  M.placeOnSurface = function (obj, body, d, lift, yaw) {
    obj.position.copy(M.surfacePoint(body, d, lift));
    obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(d[0], d[1], d[2]));
    if (yaw) obj.rotateY(yaw);
  };

  // ---------- atmosphere rim ----------
  M.atmosphere = function (body, style) {
    const geo = new T.SphereGeometry(body.radius * body.atmo.scale, 64, 48);
    const mat = new T.ShaderMaterial({
      uniforms: {
        uColor: { value: new T.Color(body.atmo.color) },
        uSunset: { value: new T.Color(body.atmo.sunset) },
        uPower: { value: style.atmoPower },
        uStrength: { value: style.atmoStrength },
        uSteps: { value: style.atmoSteps },
      },
      vertexShader: `
        varying vec3 vN; varying vec3 vW;
        void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal);
          gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `
        uniform vec3 uColor; uniform vec3 uSunset; uniform float uPower; uniform float uStrength; uniform float uSteps;
        varying vec3 vN; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float f = 1.0 - max(dot(vN, V), 0.0);
          f = pow(f, uPower);
          vec3 L = normalize(-vW);                  // sun sits at the origin
          float s = dot(vN, L);
          float day = smoothstep(-0.35, 0.5, s);
          float dusk = smoothstep(0.45, 0.0, abs(s - 0.05));
          float a = f * day * uStrength;
          if (uSteps > 0.0) a = floor(a * uSteps + 0.5) / uSteps;
          vec3 col = mix(uColor, uSunset, dusk * 0.7);
          gl_FragColor = vec4(col * a, a);
        }`,
      transparent: true, blending: T.AdditiveBlending, depthWrite: false,
    });
    const m = new T.Mesh(geo, mat);
    m.renderOrder = 2;
    return m;
  };

  // ---------- liquids ----------
  M.water = function (body, style) {
    const w = style.water;
    const geo = style.flat ? new T.IcosahedronGeometry(body.radius + body.water, 14) : new T.SphereGeometry(body.radius + body.water, 160, 120);
    const mat = M.mat(style, { color: w.color, transparent: true, opacity: w.opacity, rough: w.rough, metal: 0.05, fog: !!body.home });
    const m = new T.Mesh(geo, mat);
    m.receiveShadow = true;
    return m;
  };
  M.lavaSea = function (body, style) {
    const geo = style.flat ? new T.IcosahedronGeometry(body.radius + body.lava, 10) : new T.SphereGeometry(body.radius + body.lava, 96, 72);
    const mat = new T.MeshBasicMaterial({ color: new T.Color(0xff5a1f).multiplyScalar(style.key === 'a' ? 1.0 : 2.2) });
    return new T.Mesh(geo, mat);
  };

  // ---------- rings ----------
  M.rings = function (body, style) {
    const [r0, r1] = body.rings;
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 4;
    const ctx = cv.getContext('2d'), rr = M.rng(99);
    for (let x = 0; x < 512; x++) {
      const t = x / 511;
      let a = 0.25 + 0.6 * rr();
      if (t > 0.42 && t < 0.48) a *= 0.1;       // a gap
      a *= Math.min(1, t * 6) * Math.min(1, (1 - t) * 6);
      if (style.key === 'a') a = a > 0.45 ? 0.85 : a > 0.15 ? 0.45 : 0.05;
      const l = 70 + 20 * rr();
      ctx.fillStyle = `hsla(${265 + rr() * 30},28%,${l}%,${a})`;
      ctx.fillRect(x, 0, 1, 4);
    }
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    const geo = new T.RingGeometry(r0, r1, style.flat ? 48 : 160, 1);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) { const l = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (l - r0) / (r1 - r0), 0.5); }
    const mat = new T.MeshLambertMaterial({ map: tex, transparent: true, side: T.DoubleSide, depthWrite: false });
    const m = new T.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2 + 0.38;
    m.rotation.y = 0.2;
    return m;
  };

  // ---------- sun ----------
  M.sun = function (sys, style) {
    const g = new T.Group();
    let core;
    if (style.flat) {
      const geo = new T.IcosahedronGeometry(sys.sun.radius, 3);
      const col = [], rr = M.rng(5), c = new T.Color();
      for (let i = 0; i < geo.attributes.position.count; i += 3) {
        c.setHSL(0.09 + rr() * 0.05, 1, 0.58 + rr() * 0.1);
        for (let k = 0; k < 3; k++) col.push(c.r * 1.6, c.g * 1.6, c.b * 1.6);
      }
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      core = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true }));
    } else {
      const mat = new T.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uHot: { value: style.key === 'b' ? 2.6 : 3.4 } },
        vertexShader: `varying vec3 vP; varying vec3 vN; varying vec3 vW;
          void main(){ vP = position; vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN = normalize(mat3(modelMatrix)*normal);
          gl_Position = projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `uniform float uTime; uniform float uHot; varying vec3 vP; varying vec3 vN; varying vec3 vW;
          float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
          float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
            return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                       mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
          void main(){
            vec3 p = normalize(vP)*6.0;
            float n = n3(p + uTime*0.05)*0.5 + n3(p*2.3 - uTime*0.08)*0.3 + n3(p*5.1)*0.2;
            vec3 V = normalize(cameraPosition - vW);
            float limb = pow(max(dot(vN, V), 0.0), 0.45);
            vec3 col = mix(vec3(1.0,0.38,0.08), vec3(1.0,0.86,0.45), n) * mix(0.55, 1.0, limb);
            gl_FragColor = vec4(col * uHot, 1.0);
          }`,
      });
      core = new T.Mesh(new T.SphereGeometry(sys.sun.radius, 96, 64), mat);
      g.userData.sunMat = mat;
    }
    g.add(core);
    // corona sprite
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const ctx = cv.getContext('2d');
    const grd = ctx.createRadialGradient(128, 128, 30, 128, 128, 128);
    if (style.key === 'a') { grd.addColorStop(0, 'rgba(255,214,120,0.9)'); grd.addColorStop(0.42, 'rgba(255,170,80,0.35)'); grd.addColorStop(0.43, 'rgba(255,170,80,0.18)'); grd.addColorStop(0.7, 'rgba(255,150,80,0.08)'); grd.addColorStop(0.71, 'rgba(0,0,0,0)'); }
    else { grd.addColorStop(0, 'rgba(255,220,150,0.9)'); grd.addColorStop(0.35, 'rgba(255,150,60,0.35)'); grd.addColorStop(1, 'rgba(255,120,40,0)'); }
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 256, 256);
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    const spr = new T.Sprite(new T.SpriteMaterial({ map: tex, blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
    spr.scale.setScalar(sys.sun.radius * (style.key === 'c' ? 4.2 : 3.4));
    g.add(spr);
    return g;
  };

  // ---------- stars ----------
  M.stars = function (style) {
    const s = style.stars, rr = M.rng(3), pos = [], col = [], c = new T.Color();
    for (let i = 0; i < s.count; i++) {
      let d = M.randDir(rr);
      // style C: denser band (a milky way)
      if (style.key === 'c' && rr() < 0.55) { d = M.norm([d[0], d[1] * 0.12 + d[0] * 0.25, d[2]]); }
      pos.push(d[0] * 30000, d[1] * 30000, d[2] * 30000);
      c.setHex(s.tint[(rr() * s.tint.length) | 0]).multiplyScalar(0.35 + rr() * 0.75);
      col.push(c.r, c.g, c.b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    const pts = new T.Points(g, new T.PointsMaterial({ size: s.size, sizeAttenuation: false, vertexColors: true, depthWrite: false, fog: false }));
    pts.renderOrder = -2;
    pts.frustumCulled = false;
    return pts;
  };

  // ---------- sky dome for the surface view ----------
  M.skyDome = function (style) {
    const sk = style.sky;
    const mat = new T.ShaderMaterial({
      uniforms: { uUp: { value: new T.Vector3(0, 1, 0) }, uSun: { value: new T.Vector3(1, 0, 0) },
        uZen: { value: new T.Color(sk.zenith) }, uHor: { value: new T.Color(sk.horizon) },
        uA: { value: new T.Vector2(sk.alpha[0], sk.alpha[1]) }, uSteps: { value: style.key === 'a' ? 6.0 : 0.0 } },
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uUp; uniform vec3 uSun; uniform vec3 uZen; uniform vec3 uHor; uniform vec2 uA; uniform float uSteps; varying vec3 vD;
        void main(){
          vec3 d = normalize(vD);
          float h = dot(d, uUp);
          float t = smoothstep(-0.08, 0.55, h);
          if (uSteps > 0.0) t = floor(t * uSteps) / uSteps;
          vec3 col = mix(uHor, uZen, t);
          float sd = max(dot(d, uSun), 0.0);
          col += vec3(1.0, 0.85, 0.6) * (pow(sd, 400.0) * 6.0 + pow(sd, 12.0) * 0.35);
          float a = mix(uA.x, uA.y, t);
          if (h < -0.05) a = 1.0;
          gl_FragColor = vec4(col, a);
        }`,
      side: T.BackSide, transparent: true, depthWrite: false, fog: false,
    });
    const m = new T.Mesh(new T.SphereGeometry(20000, 48, 32), mat);
    m.renderOrder = -1;
    m.frustumCulled = false;
    return m;
  };

  // ---------- props ----------
  function treeGeo(style) {
    if (style.tree === 'blob') {
      const top = new T.SphereGeometry(2.4, 12, 8); top.translate(0, 5.2, 0);
      const trunk = new T.CylinderGeometry(0.35, 0.45, 4, 6); trunk.translate(0, 2, 0);
      return [top, trunk];
    }
    if (style.tree === 'pine') {
      const a = new T.ConeGeometry(2.2, 5, 9); a.translate(0, 4.5, 0);
      const b = new T.ConeGeometry(1.6, 4, 9); b.translate(0, 7, 0);
      const top = T.BufferGeometryUtils.mergeGeometries([a, b]);
      const trunk = new T.CylinderGeometry(0.25, 0.35, 3, 6); trunk.translate(0, 1.5, 0);
      return [top, trunk];
    }
    const top = new T.ConeGeometry(2.4, 6.5, 5); top.translate(0, 5.2, 0);
    const trunk = new T.CylinderGeometry(0.35, 0.45, 2.6, 5); trunk.translate(0, 1.3, 0);
    return [top, trunk];
  }

  M.trees = function (body, style) {
    const [topG, trunkG] = treeGeo(style);
    const count = 2600, rr = M.rng(404);
    const leafCols = style.key === 'c' ? [0x2f5d34, 0x3b6b3a, 0x284f2e] : style.key === 'b' ? [0x5fb85a, 0x7acb5f, 0x3f9c55] : [0x4fae4f, 0x6cc45a, 0x3e9446];
    const tops = new T.InstancedMesh(topG, M.mat(style, { fog: true }), count);
    const trunks = new T.InstancedMesh(trunkG, M.mat(style, { color: 0x6b4a33, fog: true }), count);
    tops.castShadow = trunks.castShadow = true;
    const o = new T.Object3D(), c = new T.Color();
    let k = 0, tries = 0;
    while (k < count && tries < 200000) {
      tries++;
      // denser near the pad so the surface view looks lived-in
      let d = M.randDir(rr);
      if (rr() < 0.55) {
        const p = body.pad, j = 0.35 * rr();
        d = M.norm([p[0] + (rr() - 0.5) * j * 2, p[1] + (rr() - 0.5) * j * 2, p[2] + (rr() - 0.5) * j * 2]);
      }
      const h = body.height(d);
      if (h < 2.5 || h > 30) continue;
      if (body.forest(d) < -0.05 && rr() < 0.85) continue;
      const pd = Math.acos(Math.min(1, d[0] * body.pad[0] + d[1] * body.pad[1] + d[2] * body.pad[2])) * body.radius;
      if (pd < 46) continue;
      // slope check via neighbour samples
      const e = 0.004, hx = body.height(M.norm([d[0] + e, d[1], d[2]])), hz = body.height(M.norm([d[0], d[1], d[2] + e]));
      if (Math.abs(hx - h) + Math.abs(hz - h) > 2.2) continue;
      M.placeOnSurface(o, body, d, style.flat ? -1.6 : -0.6, rr() * 6.28);
      o.scale.setScalar(0.7 + rr() * 0.7);
      o.updateMatrix();
      tops.setMatrixAt(k, o.matrix); trunks.setMatrixAt(k, o.matrix);
      c.setHex(leafCols[(rr() * leafCols.length) | 0]);
      tops.setColorAt(k, c);
      k++;
    }
    tops.count = trunks.count = k;
    const g = new T.Group(); g.add(tops, trunks);
    return g;
  };

  M.rocks = function (body, style, count, color) {
    const geo = style.flat ? new T.DodecahedronGeometry(1, 0) : new T.DodecahedronGeometry(1, 1);
    if (!style.flat) { const p = geo.attributes.position, rr = M.rng(9); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (0.8 + rr() * 0.4), p.getY(i) * (0.6 + rr() * 0.3), p.getZ(i) * (0.8 + rr() * 0.4)); geo.computeVertexNormals(); }
    const mesh = new T.InstancedMesh(geo, M.mat(style, { color, fog: !!body.home, flat: true }), count);
    mesh.castShadow = true;
    const rr = M.rng(body.radius * 7), o = new T.Object3D();
    for (let i = 0; i < count; i++) {
      let d = M.randDir(rr);
      if (body.pad && rr() < 0.4) { const p = body.pad, j = 0.4 * rr(); d = M.norm([p[0] + (rr() - 0.5) * j, p[1] + (rr() - 0.5) * j, p[2] + (rr() - 0.5) * j]); }
      if (body.water !== undefined && body.height(d) < 1) { i--; continue; }
      if (body.pad && Math.acos(Math.min(1, d[0] * body.pad[0] + d[1] * body.pad[1] + d[2] * body.pad[2])) * body.radius < 48) { i--; continue; }
      M.placeOnSurface(o, body, d, -0.3, rr() * 6.28);
      o.scale.set(1 + rr() * 2.5, 0.8 + rr() * 1.6, 1 + rr() * 2.5);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    return mesh;
  };

  // landing pad, fuel station, domes, antenna (original design, all primitives)
  M.base = function (body, style) {
    const g = new T.Group();
    const S = style.key;
    const concrete = M.mat(style, { color: S === 'c' ? 0x6d6f73 : S === 'b' ? 0xe9d8bd : 0xdedad0, fog: true, rough: 0.95 });
    const accent = M.mat(style, { color: S === 'c' ? 0xd8b02a : S === 'b' ? 0xff7a59 : 0xff8a3d, fog: true });
    const white = M.mat(style, { color: S === 'c' ? 0xb9bec4 : S === 'b' ? 0xfff4e2 : 0xf6f3ec, fog: true, rough: 0.6, metal: S === 'c' ? 0.3 : 0 });
    const dark = M.mat(style, { color: S === 'c' ? 0x24282d : 0x3b3550, fog: true });

    const pad = new T.Mesh(new T.CylinderGeometry(16, 17, 1.4, 6), concrete);
    pad.position.y = 0.4; pad.receiveShadow = true; pad.castShadow = true; g.add(pad);
    const ring = new T.Mesh(new T.TorusGeometry(10, 0.35, 6, 48), accent);
    ring.rotation.x = Math.PI / 2; ring.position.y = 1.15; g.add(ring);
    const lamp = new T.MeshBasicMaterial({ color: new T.Color(0x9fffe0).multiplyScalar(2.5) });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const l = new T.Mesh(new T.SphereGeometry(0.35, 8, 6), lamp);
      l.position.set(Math.cos(a) * 15, 1.3, Math.sin(a) * 15); g.add(l);
    }
    // fuel station: three tanks + pipe
    const tanks = new T.Group();
    for (let i = 0; i < 3; i++) {
      const t = new T.Mesh(new T.CylinderGeometry(2.2, 2.2, 7, S === 'a' ? 8 : 24), white);
      t.position.set(i * 5.2, 3.5, 0); t.castShadow = t.receiveShadow = true;
      const cap = new T.Mesh(new T.SphereGeometry(2.2, S === 'a' ? 8 : 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), white);
      cap.position.set(i * 5.2, 7, 0); cap.castShadow = true;
      const band = new T.Mesh(new T.CylinderGeometry(2.25, 2.25, 0.8, S === 'a' ? 8 : 24), accent);
      band.position.set(i * 5.2, 4.6, 0);
      tanks.add(t, cap, band);
    }
    const pipe = new T.Mesh(new T.CylinderGeometry(0.35, 0.35, 16, 8), dark);
    pipe.rotation.z = Math.PI / 2; pipe.scale.y = 0.75; pipe.position.set(5.2, 1.2, 2.6); tanks.add(pipe);
    tanks.position.set(-27, 0, 9); tanks.rotation.y = 0.5; g.add(tanks);
    // habitat domes
    const domeM = M.mat(style, { color: S === 'c' ? 0xa7b0b8 : S === 'b' ? 0xbde8e0 : 0xcfe8ff, fog: true, rough: 0.4, metal: S === 'c' ? 0.2 : 0 });
    [[24, -14, 7], [33, -4, 4.5]].forEach(([x, z, r]) => {
      const d = new T.Mesh(new T.SphereGeometry(r, S === 'a' ? 10 : 32, S === 'a' ? 6 : 16, 0, Math.PI * 2, 0, Math.PI / 2), domeM);
      d.position.set(x, 0.2, z); d.castShadow = d.receiveShadow = true; g.add(d);
      const door = new T.Mesh(new T.BoxGeometry(2, 2.6, 1.2), dark);
      door.position.set(x - r * 0.9, 1.3, z); g.add(door);
    });
    const walk = new T.Mesh(new T.BoxGeometry(12, 1.6, 2.2), white);
    walk.position.set(23, 0.8, -3); walk.rotation.y = -0.5; walk.castShadow = true; g.add(walk);
    // antenna
    const mast = new T.Mesh(new T.CylinderGeometry(0.25, 0.45, 18, 6), white);
    mast.position.set(30, 9, 12); mast.castShadow = true; g.add(mast);
    const dish = new T.Mesh(new T.SphereGeometry(3, S === 'a' ? 8 : 24, 8, 0, Math.PI * 2, 0, Math.PI / 3), white);
    dish.position.set(30, 18.5, 12); dish.rotation.x = 2.2; dish.castShadow = true; g.add(dish);
    const blink = new T.Mesh(new T.SphereGeometry(0.5, 8, 6), new T.MeshBasicMaterial({ color: new T.Color(0xff4a4a).multiplyScalar(3) }));
    blink.position.set(30, 18.2, 12); g.add(blink);
    g.userData.blink = blink;
    M.placeOnSurface(g, body, body.pad, -0.2, 0.3);
    return g;
  };

  // ice geysers: mound is in the terrain, plume is particles
  M.geysers = function (body, style) {
    const g = new T.Group(), per = 140, pos = new Float32Array(body.geysers.length * per * 3), seeds = [];
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const pts = new T.Points(geo, new T.PointsMaterial({ color: 0xeaf8ff, size: style.flat ? 6 : 3.5, transparent: true, opacity: 0.8, depthWrite: false }));
    const rr = M.rng(55);
    body.geysers.forEach((d, gi) => {
      const base = M.surfacePoint(body, d, 3), up = new T.Vector3(d[0], d[1], d[2]);
      for (let i = 0; i < per; i++) seeds.push({ base, up, t: rr(), s: (rr() - 0.5) * 2, u: (rr() - 0.5) * 2, i: gi * per + i });
    });
    g.add(pts);
    const tmp = new T.Vector3(), side = new T.Vector3(), side2 = new T.Vector3();
    g.userData.update = (dt) => {
      for (const s of seeds) {
        s.t = (s.t + dt * 0.25) % 1;
        side.set(1, 0, 0).cross(s.up).normalize(); side2.copy(s.up).cross(side);
        tmp.copy(s.base).addScaledVector(s.up, s.t * 70).addScaledVector(side, s.s * s.t * 9).addScaledVector(side2, s.u * s.t * 9);
        pos[s.i * 3] = tmp.x; pos[s.i * 3 + 1] = tmp.y; pos[s.i * 3 + 2] = tmp.z;
      }
      geo.attributes.position.needsUpdate = true;
    };
    g.userData.update(0);
    return g;
  };

  M.cometTail = function (style) {
    const geo = new T.ConeGeometry(70, 900, 24, 1, true);
    geo.translate(0, -450, 0);
    const mat = new T.ShaderMaterial({
      uniforms: { uCol: { value: new T.Color(0x9fdcff) } },
      vertexShader: `varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uCol; varying float vY; void main(){ float a = clamp(1.0 + vY/900.0, 0.0, 1.0); a = a*a*0.55; gl_FragColor = vec4(uCol*a, a); }`,
      transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide,
    });
    return new T.Mesh(geo, mat);
  };
})();
