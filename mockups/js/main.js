// Mockup page: builds one world per style (cached), switches views, drives HUD, labels and map.
(function () {
  const M = window.M, T = THREE;
  const $ = (id) => document.getElementById(id);

  const sys = M.buildSystem();
  const plan = M.planTransfer(sys);
  const state = { design: 'falke', style: 'c', view: 'system', t: 0, worlds: {}, focus: null, mapView: { zoom: 1, panX: 0, panY: 0 } };

  // ---------- renderer ----------
  const stage = $('stage');
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  stage.appendChild(renderer.domElement);
  const camera = new T.PerspectiveCamera(55, 1, 1, 120000);
  const composer = new T.EffectComposer(renderer);
  const renderPass = new T.RenderPass(new T.Scene(), camera);
  const bloom = new T.UnrealBloomPass(new T.Vector2(512, 512), 0.5, 0.5, 0.9);
  composer.addPass(renderPass); composer.addPass(bloom); composer.addPass(new T.OutputPass());
  let controls = null;

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h); composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // ---------- world per style ----------
  function buildWorld(style) {
    const scene = new T.Scene();
    scene.background = new T.Color(style.bg);
    const W = { scene, style, bodies: {} };

    scene.add(new T.AmbientLight(style.ambient[0], style.ambient[1]));
    const point = new T.PointLight(style.sunColor, style.sunIntensity, 0, 0);
    scene.add(point); W.point = point;
    const dir = new T.DirectionalLight(style.sunColor, style.sunIntensity);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    dir.shadow.bias = -0.0006; dir.shadow.normalBias = 0.12;
    scene.add(dir, dir.target); W.dir = dir;
    W.hemi = new T.HemisphereLight(style.hemi[0], style.hemi[1], style.hemi[2]); W.hemi.visible = false; scene.add(W.hemi);

    W.stars = M.stars(style); scene.add(W.stars);
    W.sun = M.sun(sys, style); scene.add(W.sun);
    W.sky = M.skyDome(style); scene.add(W.sky);

    // orbit lines
    W.orbits = new T.Group(); scene.add(W.orbits);
    const lineMat = new T.LineBasicMaterial({ color: style.key === 'c' ? 0x6fb8e0 : 0xffffff, transparent: true, opacity: style.key === 'c' ? 0.28 : 0.18 });
    for (const b of sys.bodies) {
      if (b.parent) continue;
      const pts = [], P = (Math.PI * 2) / b.omega;
      for (let i = 0; i <= 256; i++) { const p = M.orbitPos(b, (i / 256) * P); pts.push(new T.Vector3(p[0], p[1], p[2])); }
      W.orbits.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), lineMat));
    }

    for (const b of sys.bodies) {
      const orbit = new T.Group(), spin = new T.Group();
      orbit.add(spin); scene.add(orbit);
      const terrain = M.buildTerrain(b, style);
      spin.add(terrain);
      const o = { body: b, orbit, spin, terrain };
      if (b.atmo) { o.atmo = M.atmosphere(b, style); orbit.add(o.atmo); }
      if (b.water !== undefined) spin.add(M.water(b, style));
      if (b.lava !== undefined) spin.add(M.lavaSea(b, style));
      if (b.rings) orbit.add(M.rings(b, style));
      if (b.home) {
        spin.add(M.trees(b, style));
        spin.add(M.rocks(b, style, 260, 0x8d877c));
        o.base = M.base(b, style); spin.add(o.base);
      }
      if (b.id === 'moon') spin.add(M.rocks(b, style, 120, 0x9a9aa2));
      if (b.id === 'desert') spin.add(M.rocks(b, style, 200, 0xb06a44));
      if (b.id === 'ringed') spin.add(M.rocks(b, style, 160, 0x6a6080));
      if (b.id === 'lava') spin.add(M.rocks(b, style, 120, 0x2a2426));
      if (b.geysers) { o.geysers = M.geysers(b, style); spin.add(o.geysers); }
      if (b.tail) { o.tail = M.cometTail(style); orbit.add(o.tail); }
      W.bodies[b.id] = o;
    }

    W.ship = M.buildShip(style, state.design);
    scene.add(W.ship.group);

    // predicted path in the flight view
    W.path = new T.Line(new T.BufferGeometry(), new T.LineDashedMaterial({
      color: style.key === 'c' ? 0x4fe3ff : style.key === 'b' ? 0x5ff0d8 : 0xff9a3d, dashSize: 14, gapSize: 9, transparent: true, opacity: 0.9, fog: false }));
    W.path.frustumCulled = false;
    scene.add(W.path);
    return W;
  }

  function world() { return state.worlds[state.style]; }

  function placeBodies(W, t) {
    for (const id in W.bodies) {
      const o = W.bodies[id], b = o.body, p = M.worldPos(sys, b, t);
      o.orbit.position.set(p[0], p[1], p[2]);
      o.spin.rotation.y = b.spin * t;
      if (o.tail) o.tail.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), o.orbit.position.clone().normalize());
    }
    W.scene.updateMatrixWorld(true);
  }

  // ---------- labels ----------
  const labelBox = $('labels');
  const hexCol = (h) => '#' + h.toString(16).padStart(6, '0');
  const labels = [sys.sun].concat(sys.bodies).map((b) => {
    const el = document.createElement('div');
    el.className = 'marker' + (b.id === 'sun' ? ' sun' : '');
    el.style.setProperty('--c', hexCol(b.tint || 0xffc46b));
    el.innerHTML = `<div class="ring"></div><svg class="sym" viewBox="0 0 24 24">${M.SYMBOLS[b.id]}</svg>` +
      `<button class="label"><b>${b.name}</b><span>${b.kind}</span></button>`;
    const go = () => { if (b.id === 'sun') return; state.focus = state.focus === b.id ? null : b.id; focusTo(state.focus); };
    el.querySelector('.label').onclick = go;
    el.querySelector('.sym').onclick = go;
    labelBox.appendChild(el);
    return { b, el, ring: el.querySelector('.ring'), sym: el.querySelector('.sym'), lab: el.querySelector('.label') };
  });
  const tmpW = new T.Vector3();
  function updateMarkers(W) {
    const w = stage.clientWidth, h = stage.clientHeight, f = (h / 2) / Math.tan((camera.fov * Math.PI) / 360);
    const homeS = W.bodies.home.orbit.position.clone().project(camera);
    for (const l of labels) {
      const pos = l.b.id === 'sun' ? tmpW.set(0, 0, 0) : W.bodies[l.b.id].orbit.position;
      tmpV.copy(pos).project(camera);
      let vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.3 && Math.abs(tmpV.y) < 1.3;
      // the moon only gets its own marker once it separates from its planet on screen
      if (l.b.id === 'moon') vis = vis && Math.hypot((tmpV.x - homeS.x) * w / 2, (tmpV.y - homeS.y) * h / 2) > 30;
      l.el.style.display = vis ? 'block' : 'none';
      if (!vis) continue;
      const x = ((tmpV.x + 1) / 2) * w, y = ((1 - tmpV.y) / 2) * h;
      const rPx = (l.b.radius * f) / camera.position.distanceTo(pos);
      const ringR = Math.max(13, rPx * 1.45);
      l.el.style.transform = `translate(${x}px, ${y}px)`;
      l.ring.style.width = l.ring.style.height = ringR * 2 + 'px';
      // ring and symbol fade out once the planet itself is large on screen
      const big = Math.min(1, Math.max(0, (rPx - 50) / 60));
      l.ring.style.opacity = l.b.id === 'sun' ? 0 : 1 - big;
      l.sym.style.top = ringR + 4 + 'px';
      l.sym.style.opacity = 1 - big * 0.7;
      l.lab.style.left = ringR * 0.75 + 8 + 'px';
      l.lab.style.top = -ringR * 0.75 - 30 + 'px';
      l.el.classList.toggle('on', state.focus === l.b.id);
    }
  }
  function focusTo(id) {
    if (!controls || !id) { if (controls) { controls.target.set(0, 0, 0); } return; }
    const o = world().bodies[id], p = o.orbit.position;
    const d = o.body.radius * 6;
    camera.position.copy(p).add(new T.Vector3(d * 0.7, d * 0.45, d * 0.8));
    controls.target.copy(p);
    controls.minDistance = o.body.radius * 1.6;
  }

  // ---------- views ----------
  const V3 = (a) => new T.Vector3(a[0], a[1], a[2]);

  function newControls(target) {
    if (controls) controls.dispose();
    controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.target.copy(target);
    return controls;
  }

  function setView(view) {
    state.view = view;
    document.body.dataset.view = view;
    document.querySelectorAll('[data-v]').forEach((b) => b.classList.toggle('on', b.dataset.v === view));
    const W = world();
    if (W.ship.design !== state.design) {
      W.scene.remove(W.ship.group);
      W.ship = M.buildShip(style(), state.design);
      W.scene.add(W.ship.group);
    }
    if (view !== 'system') state.t = 0; // close-ups use the planned moment
    placeBodies(W, state.t);
    const home = W.bodies.home, hb = home.body, ship = W.ship;
    const homeC = home.orbit.position.clone();
    const sunDir = homeC.clone().negate().normalize();

    // defaults
    W.scene.fog = null;
    W.sky.visible = false;
    W.orbits.visible = false;
    W.point.visible = true; W.dir.visible = false; W.hemi.visible = false;
    W.path.visible = false;
    ship.group.visible = true;
    home.atmo.visible = true;
    camera.up.set(0, 1, 0);
    camera.near = 0.5; camera.far = 120000;

    // frame helper: a point on the home surface -> world position + local basis
    const surf = (d, lift) => home.spin.localToWorld(M.surfacePoint(hb, d, lift));
    const upAt = (d) => V3(d).applyQuaternion(home.spin.getWorldQuaternion(new T.Quaternion())).normalize();

    if (view === 'system') {
      W.orbits.visible = true;
      ship.group.visible = false;
      camera.near = 5; camera.far = 150000;
      newControls(new T.Vector3(0, 0, 0));
      camera.position.set(-9000, 11000, 17000);
      controls.minDistance = 800; controls.maxDistance = 45000;
      if (state.focus) focusTo(state.focus);
    }

    if (view === 'home') {
      ship.setMode('landed'); ship.tilt = -Math.PI / 2;
      const up = upAt(hb.pad);
      const pos = surf(hb.pad, 0.9 + ship.groundOffset - 0.2);
      ship.group.position.copy(pos);
      ship.group.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), up);
      ship.group.rotateY(1.1);
      ship.group.updateMatrixWorld(true);
      W.scene.fog = new T.Fog(style().fog[0], style().fog[1], style().fog[2]);
      W.sky.visible = true;
      W.sky.material.uniforms.uUp.value.copy(up);
      W.sky.material.uniforms.uSun.value.copy(sunDir);
      home.atmo.visible = false;
      W.point.visible = false; W.dir.visible = true; W.hemi.visible = true;
      W.hemi.position.copy(up);
      setShadow(W, pos, sunDir, 90);
      camera.near = 0.3; camera.far = 40000;
      camera.up.copy(up);
      // camera on the sun side, so the scene is lit from behind the viewer
      const flat = sunDir.clone().sub(up.clone().multiplyScalar(sunDir.dot(up))).normalize().applyAxisAngle(up, 0.75);
      const camPos = pos.clone().addScaledVector(flat, 27).addScaledVector(up, 6);
      newControls(pos.clone().addScaledVector(up, 2));
      camera.position.copy(camPos);
      controls.minDistance = 8; controls.maxDistance = 400;
      controls.maxPolarAngle = Math.PI / 2 - 0.02;
    }

    if (view === 'ship') {
      ship.setMode(state.shipMode || 'hover');
      const d = M.norm([hb.pad[0] + 0.12, hb.pad[1] + 0.05, hb.pad[2] - 0.1]);
      const up = upAt(d);
      const pos = surf(d, 70);
      ship.group.position.copy(pos);
      ship.group.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), up);
      ship.group.rotateY(0.6);
      ship.group.updateMatrixWorld(true);
      W.point.visible = false; W.dir.visible = true;
      setShadow(W, pos, sunDir, 14);
      camera.near = 0.3; camera.far = 60000;
      camera.up.copy(up);
      newControls(pos);
      const flatS = sunDir.clone().sub(up.clone().multiplyScalar(sunDir.dot(up))).normalize().applyAxisAngle(up, 0.6);
      camera.position.copy(pos).addScaledVector(flatS, 21).addScaledVector(up, 7);
      controls.minDistance = 9; controls.maxDistance = 80;
      controls.autoRotate = true; controls.autoRotateSpeed = 0.6;
    }

    if (view === 'flight') {
      ship.setMode('flight'); ship.tilt = 0;
      const moonP = W.bodies.moon.orbit.position.clone();
      const mdir = moonP.clone().sub(homeC).normalize();
      const perp = sunDir.clone().sub(mdir.clone().multiplyScalar(sunDir.dot(mdir))).normalize();
      const n = mdir.clone().multiplyScalar(Math.cos(1.15)).addScaledVector(perp, Math.sin(1.15)).normalize();
      const rShip = hb.radius + 230;
      const pos = homeC.clone().addScaledVector(n, rShip);
      const toMoon = moonP.clone().sub(pos);
      const dM = toMoon.clone().normalize();                          // nose toward the target
      const upS = n.clone().sub(dM.clone().multiplyScalar(n.dot(dM))).normalize();
      const right = new T.Vector3().crossVectors(upS, dM).normalize();
      ship.group.position.copy(pos);
      ship.group.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right, upS, dM));
      ship.group.rotateZ(0.16);
      ship.group.updateMatrixWorld(true);
      W.point.visible = false; W.dir.visible = true;
      setShadow(W, pos, sunDir, 14);
      // predicted path: ellipse around Grünhafen through the ship, tilted a little out of the view plane
      const tang = toMoon.clone().sub(n.clone().multiplyScalar(toMoon.dot(n))).normalize().applyAxisAngle(n, 0.32);
      const rp = rShip, ra = 900, a = (rp + ra) / 2, e = (ra - rp) / (ra + rp), pts = [];
      for (let nu = 0; nu <= Math.PI * 1.55; nu += 0.01) {
        const r = (a * (1 - e * e)) / (1 + e * Math.cos(nu));
        pts.push(homeC.clone().addScaledVector(n, Math.cos(nu) * r).addScaledVector(tang, Math.sin(nu) * r));
      }
      W.path.geometry.dispose();
      W.path.geometry = new T.BufferGeometry().setFromPoints(pts);
      W.path.computeLineDistances();
      W.path.visible = true;
      // camera: behind the ship, aimed between target (top) and planet (bottom)
      const aim = dM.clone().multiplyScalar(0.78).addScaledVector(n, -0.22).normalize();
      const upC = n.clone().sub(aim.clone().multiplyScalar(n.dot(aim))).normalize();
      const rightC = new T.Vector3().crossVectors(upC, aim).normalize();
      camera.near = 0.5; camera.far = 80000;
      camera.up.copy(upC);
      newControls(pos.clone().addScaledVector(aim, 14));
      camera.position.copy(pos).addScaledVector(aim, -22).addScaledVector(upC, 4).addScaledVector(rightC, -5);
      controls.minDistance = 10; controls.maxDistance = 200;
      W.flight = { pos, moonP };
    }

    if (view === 'map') drawMap();
    $('hint').innerHTML = HINTS[view];
  }

  function setShadow(W, at, sunDir, size) {
    const d = W.dir;
    d.position.copy(at).addScaledVector(sunDir, 400);
    d.target.position.copy(at);
    d.target.updateMatrixWorld();
    const c = d.shadow.camera;
    c.left = c.bottom = -size; c.right = c.top = size; c.near = 10; c.far = 900;
    c.updateProjectionMatrix();
  }

  function style() { return M.STYLES[state.style]; }

  const HINTS = {
    system: '<b>System von außen</b> · Echter Maßstab: Sonne 500 m, Planeten 55–260 m, Bahnen 2–10,5 km. Ring und Symbol halten jeden Körper sichtbar, auch wenn er nur ein Pixel groß ist. Zeit läuft 60× schneller. Name oder Symbol anklicken fliegt hin.',
    home: '<b>Heimatplanet</b> · Landeplatz mit Tankstation, Wohnkuppeln und Antenne. Das Schiff steht auf dem Fahrwerk, die Triebwerke zeigen nach unten. Oben links den Schiffsentwurf wechseln.',
    ship: '<b>Schiff</b> · Vier Entwürfe oben links. Unten den Modus umschalten: Gondeln schwenken, Hubgebläse und Haupttriebwerk zünden je nach Modus.',
    flight: '<b>Flugansicht</b> · Entwurf des HUD: Treibstoff, Schubmodus, Einfluss, Geschwindigkeit relativ zum Ziel. Die gestrichelte Linie ist die vorhergesagte Bahn.',
    map: '<b>Karte</b> · Vorhergesagte Flugbahn über drei Einflusssphären: Austritt Grünhafen → Ellipse um die Sonne → Vorbeiflug an Dünenkamm. Mausrad zoomt, ziehen verschiebt.',
  };

  // ---------- style switching ----------
  function setStyle(key) {
    state.style = key;
    document.body.className = 'style-' + key;
    document.querySelectorAll('[data-s]').forEach((b) => b.classList.toggle('on', b.dataset.s === key));
    $('styleBlurb').textContent = M.STYLES[key].blurb;
    const go = () => {
      const s = style();
      renderPass.scene = world().scene;
      renderer.toneMapping = s.toneMapping === 'aces' ? T.ACESFilmicToneMapping : T.NoToneMapping;
      renderer.toneMappingExposure = s.exposure;
      bloom.strength = s.bloom[0]; bloom.radius = s.bloom[1]; bloom.threshold = s.bloom[2];
      setView(state.view);
      $('loading').classList.add('hidden');
    };
    if (state.building) return;
    if (!state.worlds[key]) {
      state.building = true;
      $('loading').classList.remove('hidden');
      setTimeout(() => {
        const t0 = performance.now();
        state.worlds[key] = buildWorld(M.STYLES[key]);
        state.building = false;
        console.log('Stil', key, 'erzeugt in', Math.round(performance.now() - t0), 'ms');
        go();
      }, 30);
    } else go();
  }

  // ---------- HUD ----------
  const tmpV = new T.Vector3();
  function updateHud() {
    const W = world();
    if (state.view !== 'flight' || !W.flight) return;
    const moon = W.bodies.moon, mp = moon.orbit.position;
    tmpV.copy(mp).project(camera);
    const box = $('target');
    const w = stage.clientWidth, h = stage.clientHeight;
    const dist = camera.position.distanceTo(mp);
    const angR = Math.atan(moon.body.radius / dist);
    const px = Math.max(26, (angR / (camera.fov * Math.PI / 360)) * (h / 2) * 1.25);
    if (tmpV.z < 1 && Math.abs(tmpV.x) < 1.1 && Math.abs(tmpV.y) < 1.1) {
      box.style.display = 'block';
      box.style.left = ((tmpV.x + 1) / 2) * w - px + 'px';
      box.style.top = ((1 - tmpV.y) / 2) * h - px + 'px';
      box.style.width = box.style.height = px * 2 + 'px';
    } else box.style.display = 'none';
    const surfDist = W.flight.pos.distanceTo(mp) - moon.body.radius;
    $('tDist').textContent = Math.round(surfDist) + ' m';
    // altitude above Grünhafen
    const alt = W.flight.pos.distanceTo(W.bodies.home.orbit.position) - W.bodies.home.body.radius;
    $('hAlt').textContent = Math.round(alt) + ' m';
  }

  // ---------- map ----------
  const mapCv = $('map');
  function drawMap() {
    const info = M.drawMap(mapCv, sys, style(), state.mapView, plan);
    $('mArrive').textContent = info.Tt;
    $('mEntry').textContent = info.entry;
    $('mAp').textContent = info.ap;
    $('mPe').textContent = info.pe;
  }
  let drag = null;
  mapCv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; mapCv.setPointerCapture(e.pointerId); });
  mapCv.addEventListener('pointermove', (e) => {
    if (!drag) return;
    state.mapView.panX += e.clientX - drag.x; state.mapView.panY += e.clientY - drag.y;
    drag = { x: e.clientX, y: e.clientY }; drawMap();
  });
  mapCv.addEventListener('pointerup', () => (drag = null));
  mapCv.addEventListener('wheel', (e) => {
    e.preventDefault();
    const mv = state.mapView, r = mapCv.getBoundingClientRect();
    const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
    const f = Math.exp(-e.deltaY * 0.0015), nz = Math.min(12, Math.max(0.6, mv.zoom * f)), k = nz / mv.zoom;
    mv.panX = mx - (mx - mv.panX) * k; mv.panY = my - (my - mv.panY) * k; mv.zoom = nz;
    drawMap();
  }, { passive: false });
  $('mapReset').onclick = () => { state.mapView = { zoom: 1, panX: 0, panY: 0 }; drawMap(); };

  // ---------- UI wiring ----------
  document.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => setStyle(b.dataset.s)));
  document.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => setView(b.dataset.v)));
  document.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
    state.shipMode = b.dataset.m; world().ship.setMode(b.dataset.m);
    document.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('on', x === b));
  }));
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'a' || k === 'b' || k === 'c') setStyle(k);
    const views = { 1: 'system', 2: 'home', 3: 'ship', 4: 'flight', 5: 'map', m: state.view === 'map' ? 'flight' : 'map' };
    if (views[k]) setView(views[k]);
  });

  // ---------- loop ----------
  let last = performance.now(), start = last;
  let fpsT = 0, fpsN = 0;
  function frame() {
    requestAnimationFrame(frame);
    const tNow = performance.now(), dt = Math.min((tNow - last) / 1000, 0.1), now = (tNow - start) / 1000; last = tNow;
    const W = world();
    if (!W) return;
    if (state.view === 'map') return;
    if (state.view === 'system') {
      const before = state.focus ? W.bodies[state.focus].orbit.position.clone() : null;
      state.t += dt * 60;
      placeBodies(W, state.t);
      if (before) {
        const delta = W.bodies[state.focus].orbit.position.clone().sub(before);
        camera.position.add(delta); controls.target.add(delta);
      }
    }
    W.stars.position.copy(camera.position);
    controls && controls.update();
    if (state.view === 'system') updateMarkers(W);
    if (W.sky.visible) W.sky.position.copy(camera.position);
    W.ship.update(dt, now);
    for (const id in W.bodies) if (W.bodies[id].geysers) W.bodies[id].geysers.userData.update(dt);
    if (W.sun.userData.sunMat) W.sun.userData.sunMat.uniforms.uTime.value = now;
    const bl = W.bodies.home.base.userData.blink; bl.visible = Math.sin(now * 3) > 0;
    updateHud();
    composer.render();
    fpsN++; fpsT += dt;
    if (fpsT > 0.5) { $('fps').textContent = Math.round(fpsN / fpsT) + ' fps'; fpsN = 0; fpsT = 0; }
  }

  function setDesign(key) {
    state.design = key;
    document.querySelectorAll('[data-d]').forEach((b) => b.classList.toggle('on', b.dataset.d === key));
    const d = M.SHIP_DESIGNS[key];
    $('designInfo').innerHTML = `<b>${d.name}</b> · ${d.role}<br>${d.blurb}`;
    if (world()) { const mode = world().ship.mode; setView(state.view); if (state.view === 'ship') world().ship.setMode(state.shipMode || mode); }
  }
  document.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => setDesign(b.dataset.d)));
  setDesign('falke');
  resize();
  setStyle('c');
  frame();
})();
