// VTOL ship designs built from primitives. Forward = +Z, up = +Y. Length about 11-15 m.
(function () {
  const M = (window.M = window.M || {});
  const T = THREE;

  // loft: rings of polygon points along Z -> closed hull
  function loft(sections, smooth) {
    const pos = [];
    const ring = (s) => {
      const { z, w, t, b } = s;
      return [[0, t], [-w * 0.62, t * 0.78], [-w, 0.05 * t], [-w * 0.78, -b], [w * 0.78, -b], [w, 0.05 * t], [w * 0.62, t * 0.78]]
        .map(([x, y]) => [x, y + (s.y || 0), z]);
    };
    const rings = sections.map(ring), n = rings[0].length;
    for (let k = 0; k < rings.length - 1; k++) {
      const A = rings[k], B = rings[k + 1];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        pos.push(...A[i], ...B[i], ...B[j], ...A[i], ...B[j], ...A[j]);
      }
    }
    // caps
    const cap = (R, flip) => {
      const c = R.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n, a[2] + p[2] / n], [0, 0, 0]);
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (flip) pos.push(...c, ...R[j], ...R[i]); else pos.push(...c, ...R[i], ...R[j]); }
    };
    cap(rings[0], false); cap(rings[rings.length - 1], true);
    let g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (smooth) { g = T.BufferGeometryUtils.mergeVertices(g, 1e-4); }
    g.computeVertexNormals();
    // ensure outward winding: if normals point inward, flip
    return g;
  }

  // flat plate from a top-view outline (x,z), thickness th, lying in the XZ plane
  function plate(pts, th) {
    const sh = new T.Shape();
    pts.forEach(([x, z], i) => (i ? sh.lineTo(x, -z) : sh.moveTo(x, -z)));
    const g = new T.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: th * 0.3, bevelSize: th * 0.35, bevelSegments: 1 });
    g.rotateX(-Math.PI / 2);
    g.translate(0, -th / 2, 0);
    return g;
  }
  function mirrorX(g) {
    const m = g.clone(); m.scale(-1, 1, 1);
    // flip winding so faces stay outward
    const idx = m.index;
    if (idx) { for (let i = 0; i < idx.count; i += 3) { const a = idx.getX(i + 1); idx.setX(i + 1, idx.getX(i + 2)); idx.setX(i + 2, a); } }
    else { const p = m.attributes.position; for (let i = 0; i < p.count; i += 3) { for (let c = 0; c < 3; c++) { const a = p.getComponent(i + 1, c); p.setComponent(i + 1, c, p.getComponent(i + 2, c)); p.setComponent(i + 2, c, a); } } }
    m.computeVertexNormals();
    return m;
  }

  function outlineMat(th) {
    return new T.ShaderMaterial({
      uniforms: { uT: { value: th } },
      vertexShader: `uniform float uT; void main(){ vec3 p = position + normal*uT; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
      fragmentShader: `void main(){ gl_FragColor = vec4(0.13,0.09,0.17,1.0); }`,
      side: T.BackSide,
    });
  }

  // ---------- designs ----------
  M.SHIP_DESIGNS = {
    falke: { name: 'Falke', role: 'Mehrzweck', blurb: 'Deltaflügel, zwei schwenkbare Triebwerksgondeln, Doppelleitwerk, Sensorpods. Ausgewogen.' },
    kranich: { name: 'Kranich', role: 'Transport und Rettung', blurb: 'Hoher gerader Flügel, große Mantelpropeller an den Spitzen, T-Leitwerk, Laderampe hinten. Gutmütig, viel Platz.' },
    pfeil: { name: 'Pfeil', role: 'Abfangjäger', blurb: 'Nurflügler mit Hubgebläsen im Flügel für den Senkrechtstart, ein Haupttriebwerk hinten, V-Leitwerk. Schnell im All.' },
    hornisse: { name: 'Hornisse', role: 'Kompakt und wendig', blurb: 'Kurzer Rumpf, vier schwenkbare Gondeln, Kufen, Rundumsicht-Kanzel. Ideal zum Erkunden dicht am Boden.' },
  };

  M.buildShip = function (style, design) {
    design = design || 'falke';
    const S = style.key, c = style.ship;
    const metal = S === 'c' ? 0.35 : 0;
    const flat = S !== 'b';
    const mMain = M.mat(style, { color: c.main, rough: 0.55, metal, flat, fog: true });
    const mAcc = M.mat(style, { color: c.accent, rough: 0.5, metal: metal * 0.5, flat, fog: true });
    const mAcc2 = M.mat(style, { color: c.accent2 || c.accent, rough: 0.5, fog: true });
    const mDark = M.mat(style, { color: c.dark, rough: 0.6, metal: metal * 0.6, flat, fog: true });
    const mGlass = S === 'c'
      ? new T.MeshPhysicalMaterial({ color: c.glass, roughness: 0.15, metalness: 0.2, clearcoat: 0.6, fog: true, emissive: 0x0a1a28 })
      : M.mat(style, { color: c.glass, fog: true });
    const seg = S === 'a' ? 8 : 28;
    const flameCol = new T.Color(c.flame).multiplyScalar(S === 'a' ? 1.5 : 1.9);

    const ship = new T.Group();
    const parts = [], thrusters = [];
    const add = (geo, mat, parent) => { const m = new T.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; (parent || ship).add(m); parts.push(m); return m; };
    const both = (fn) => [-1, 1].forEach(fn);
    const plateLR = (pts, th, mat, y, z, zrot) => {
      const g = plate(pts, th);
      const r = add(g, mat); r.position.set(0, y || 0, z || 0); r.rotation.z = -(zrot || 0);
      const l = add(mirrorX(g), mat); l.position.set(0, y || 0, z || 0); l.rotation.z = zrot || 0;
    };
    const fin = (pts, th, mat, x, y, z, cant, accPts) => {
      const fg = new T.Group(); fg.position.set(x, y, z); fg.rotation.z = cant; ship.add(fg);
      add(plate(pts, th), mat, fg).rotation.z = Math.PI / 2;
      if (accPts) add(plate(accPts, th + 0.02), mAcc, fg).rotation.z = Math.PI / 2;
      return fg;
    };

    // a thruster: exhaust leaves along the pivot's -Z
    // kind: tilt (swivels, works in hover and flight), lift (fixed down, hover only), main (fixed back, flight only)
    const engine = (pos, o) => {
      const pivot = new T.Group(); pivot.position.copy(pos); ship.add(pivot);
      const th = { pivot, kind: o.kind, len: o.flame || 4, level: 0 };
      let fr = o.r * 0.7, fz = -o.len / 2 - 0.3;
      if (o.duct) {
        // ducted fan: shroud, ring lips, hub and spinning blades
        const shroud = new T.CylinderGeometry(o.r, o.r, o.len, seg, 1, true); shroud.rotateX(Math.PI / 2);
        add(shroud, o.flat ? mDark : mMain, pivot).material.side = T.DoubleSide;
        add(new T.TorusGeometry(o.r, 0.12, 6, seg), mAcc, pivot).position.z = o.len / 2;
        if (!o.flat) add(new T.TorusGeometry(o.r, 0.1, 6, seg), mDark, pivot).position.z = -o.len / 2;
        const hub = new T.CylinderGeometry(o.r * 0.22, o.r * 0.18, o.len * 0.9, 12); hub.rotateX(Math.PI / 2);
        add(hub, mDark, pivot);
        const blades = new T.Group(); pivot.add(blades);
        for (let i = 0; i < 6; i++) { const b = add(new T.BoxGeometry(o.r * 1.75, 0.22, 0.05), mDark, blades); b.rotation.set(0.35, 0, (i / 6) * Math.PI); }
        th.blades = blades;
        fr = o.r * 0.85; fz = -o.len / 2 - 0.05;
      } else {
        const body = new T.CylinderGeometry(o.r, o.r * 0.83, o.len, seg); body.rotateX(Math.PI / 2);
        add(body, mMain, pivot);
        add(new T.TorusGeometry(o.r, 0.13, 6, seg), mAcc, pivot).position.z = o.len / 2;
        add(new T.CircleGeometry(o.r * 0.86, seg), mDark, pivot).position.z = o.len / 2 - 0.02;
        const noz = new T.CylinderGeometry(o.r * 0.83, o.r * 0.66, 0.7, seg, 1, true); noz.rotateX(Math.PI / 2);
        add(noz, mDark, pivot).position.z = -o.len / 2 - 0.3;
        fr = o.r * 0.6; fz = -o.len / 2 - 0.4;
      }
      const glow = new T.Mesh(new T.CircleGeometry(fr, seg), new T.MeshBasicMaterial({ color: flameCol, side: T.DoubleSide }));
      glow.position.z = fz + 0.05; pivot.add(glow); th.glow = glow;
      const fl = new T.ConeGeometry(fr * 0.95, 1, seg, 1, true); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, -0.5);
      const flame = new T.Mesh(fl, new T.MeshBasicMaterial({ color: flameCol, transparent: true, opacity: o.duct ? 0.35 : 0.75, blending: T.AdditiveBlending, depthWrite: false }));
      flame.position.z = fz; pivot.add(flame); th.flame = flame;
      if (o.kind === 'lift') pivot.rotation.x = -Math.PI / 2;
      if (o.scale) pivot.scale.set(o.scale[0], o.scale[1], 1);
      thrusters.push(th);
      return th;
    };

    const gear = new T.Group(); ship.add(gear);
    const legs = (pts, top, foot) => pts.forEach(([x, z]) => {
      const h = top - foot;
      add(new T.CylinderGeometry(0.12, 0.12, h, 6), mDark, gear).position.set(x, (top + foot) / 2, z);
      add(new T.CylinderGeometry(0.45, 0.5, 0.15, S === 'a' ? 6 : 16), mDark, gear).position.set(x, foot, z);
    });

    // ================= Falke =================
    if (design === 'falke') {
      add(loft([
        { z: 7.4, w: 0.06, t: 0.06, b: 0.06, y: -0.05 }, { z: 6.2, w: 0.5, t: 0.42, b: 0.32, y: -0.05 },
        { z: 4.4, w: 0.95, t: 0.78, b: 0.55 }, { z: 2.0, w: 1.3, t: 0.98, b: 0.72 }, { z: -1.5, w: 1.4, t: 0.95, b: 0.75 },
        { z: -4.6, w: 1.05, t: 0.72, b: 0.62 }, { z: -6.6, w: 0.75, t: 0.5, b: 0.48 },
      ], !flat), mMain);
      const nose = loft([{ z: 7.5, w: 0.03, t: 0.03, b: 0.03, y: -0.05 }, { z: 6.6, w: 0.37, t: 0.31, b: 0.24, y: -0.05 }, { z: 6.25, w: 0.5, t: 0.43, b: 0.33, y: -0.05 }], !flat);
      nose.scale(1.02, 1.02, 1); add(nose, mDark);
      const can = new T.SphereGeometry(1, seg, 16, 0, Math.PI * 2, 0, Math.PI / 2); can.scale(0.68, 0.62, 2.3);
      add(can, mGlass).position.set(0, 0.72, 3.3);
      add(new T.BoxGeometry(0.7, 0.5, 5.5), mMain).position.set(0, 0.95, -2.2);
      both((s) => { const ib = add(new T.BoxGeometry(0.5, 0.7, 2.2), mDark); ib.position.set(s * 1.25, 0.25, 1.4); ib.rotation.y = s * 0.12; });
      plateLR([[1.0, 1.4], [5.9, -2.4], [6.2, -3.8], [1.0, -5.4]], 0.22, mMain, -0.15, 0, 0.04);
      plateLR([[5.2, -1.9], [5.95, -2.45], [6.2, -3.8], [5.2, -3.95]], 0.24, mAcc, -0.15, 0, 0.04);
      plateLR([[1.0, 4.4], [2.3, 3.4], [2.3, 2.9], [1.0, 3.2]], 0.12, mMain, 0.15);
      both((s) => fin([[0, 0], [2.6, -2.2], [2.7, -3.4], [0, -2.8]], 0.16, S === 'b' ? mAcc : mMain, s * 0.9, 0.9, -3.6, s * -0.38,
        [[2.1, -1.8], [2.6, -2.2], [2.7, -3.4], [2.1, -3.2]]));
      both((s) => { const pod = new T.CapsuleGeometry(0.28, 2.2, 4, 12); pod.rotateX(Math.PI / 2); add(pod, mDark).position.set(s * 4.6, -0.55, -2.2); });
      both((s) => { const st = add(new T.BoxGeometry(0.06, 0.18, 6), mAcc2); st.position.set(s * 1.36, 0.25, 0.4); st.rotation.y = s * 0.03; });
      both((s) => {
        engine(new T.Vector3(s * 3.4, 0.1, -1.9), { r: 0.72, len: 3.8, kind: 'tilt', flame: 4 });
        add(new T.BoxGeometry(0.3, 0.5, 1.6), mDark).position.set(s * 3.4, -0.05, -1.9);
      });
      legs([[0, 4.6], [-2.2, -2.8], [2.2, -2.8]], -0.5, -2.75);
    }

    // ================= Kranich =================
    if (design === 'kranich') {
      add(loft([
        { z: 6.2, w: 0.25, t: 0.3, b: 0.3, y: 0.05 }, { z: 5.2, w: 1.1, t: 1.05, b: 0.9 }, { z: 3.2, w: 1.55, t: 1.45, b: 1.1 },
        { z: -2.0, w: 1.6, t: 1.5, b: 1.15 }, { z: -4.8, w: 1.2, t: 1.25, b: 0.65, y: 0.25 }, { z: -7.4, w: 0.45, t: 0.55, b: 0.25, y: 0.75 },
      ], !flat), mMain);
      // windshield and side windows
      const ws = add(new T.BoxGeometry(2.0, 0.85, 0.08), mGlass); ws.position.set(0, 1.0, 4.55); ws.rotation.x = -0.85;
      both((s) => { const sw = add(new T.BoxGeometry(0.06, 0.55, 1.1), mGlass); sw.position.set(s * 1.33, 0.75, 3.6); sw.rotation.z = s * 0.25; });
      both((s) => { const d = add(new T.BoxGeometry(0.05, 1.4, 1.6), mDark); d.position.set(s * 1.6, 0.1, 0.4); });
      add(new T.SphereGeometry(0.38, 16, 10), mDark).position.set(0, -0.95, 4.4);
      const ramp = add(new T.BoxGeometry(2.1, 0.08, 2.8), mDark); ramp.position.set(0, -0.62, -4.9); ramp.rotation.x = 0.28;
      // high straight wing with a little dihedral
      add(new T.BoxGeometry(1.4, 0.5, 2.6), mMain).position.set(0, 1.55, 0.2);
      plateLR([[0.5, 1.3], [6.1, 0.9], [6.1, -0.7], [0.5, -1.2]], 0.26, mMain, 1.65, 0, -0.03);
      plateLR([[4.9, 0.98], [6.1, 0.9], [6.1, -0.7], [4.9, -0.8]], 0.28, mAcc, 1.65, 0, -0.03);
      both((s) => engine(new T.Vector3(s * 7.45, 1.85, 0.1), { r: 1.35, len: 1.1, kind: 'tilt', duct: true, flame: 2.6 }));
      // T-tail
      fin([[0, 0], [2.7, -1.4], [2.7, -2.5], [0, -2.4]], 0.18, mMain, 0, 0.95, -5.4, 0, [[2.2, -1.15], [2.7, -1.4], [2.7, -2.5], [2.2, -2.45]]);
      plateLR([[0, 0.2], [2.5, -0.35], [2.5, -1.1], [0, -1.25]], 0.14, mMain, 3.68, -6.6);
      both((s) => { const st = add(new T.BoxGeometry(0.06, 0.22, 7.5), mAcc2); st.position.set(s * 1.58, -0.35, -0.6); });
      legs([[-1.25, 3.0], [1.25, 3.0], [-1.35, -3.2], [1.35, -3.2]], -0.7, -2.05);
    }

    // ================= Pfeil =================
    if (design === 'pfeil') {
      add(loft([
        { z: 6.8, w: 0.05, t: 0.05, b: 0.05 }, { z: 4.6, w: 0.85, t: 0.45, b: 0.3 }, { z: 2.0, w: 1.55, t: 0.75, b: 0.45 },
        { z: -2.0, w: 1.85, t: 0.7, b: 0.45 }, { z: -4.6, w: 1.6, t: 0.5, b: 0.35 }, { z: -5.7, w: 1.2, t: 0.32, b: 0.26 },
      ], !flat), mMain);
      const nose = loft([{ z: 6.9, w: 0.03, t: 0.03, b: 0.03 }, { z: 6.0, w: 0.36, t: 0.2, b: 0.14 }, { z: 5.7, w: 0.47, t: 0.26, b: 0.18 }], !flat);
      nose.scale(1.03, 1.03, 1); add(nose, mDark);
      const can = new T.SphereGeometry(1, seg, 16, 0, Math.PI * 2, 0, Math.PI / 2); can.scale(0.55, 0.42, 2.1);
      add(can, mGlass).position.set(0, 0.5, 2.7);
      // big swept wing with saw-tooth trailing edge
      plateLR([[1.2, 2.6], [7.2, -3.4], [7.2, -4.5], [5.4, -3.9], [3.7, -5.0], [1.2, -5.5]], 0.3, mMain, -0.1);
      plateLR([[6.5, -2.7], [7.2, -3.4], [7.2, -4.5], [6.5, -4.3]], 0.32, mAcc, -0.1);
      both((s) => { const st = add(new T.BoxGeometry(0.08, 0.06, 4.6), mAcc2); st.position.set(s * 3.2, 0.08, -0.4); st.rotation.y = s * -0.78; });
      // lift fans in the wings (hover only)
      both((s) => engine(new T.Vector3(s * 3.3, 0.02, -1.9), { r: 0.95, len: 0.36, kind: 'lift', duct: true, flat: true, flame: 2.4 }));
      // central lift fan behind the cockpit
      engine(new T.Vector3(0, 0.42, 0.4), { r: 0.6, len: 0.3, kind: 'lift', duct: true, flat: true, flame: 2.2 });
      // V-tail
      both((s) => fin([[0, 0], [1.9, -1.5], [1.9, -2.3], [0, -2.1]], 0.14, mMain, s * 1.0, 0.4, -3.9, s * -0.85, [[1.5, -1.2], [1.9, -1.5], [1.9, -2.3], [1.5, -2.25]]));
      // main engine (flight only), flattened nozzle
      engine(new T.Vector3(0, 0.05, -4.9), { r: 0.62, len: 2.0, kind: 'main', scale: [1.6, 0.7], flame: 6 });
      legs([[0, 3.6], [-2.4, -2.6], [2.4, -2.6]], -0.3, -2.0);
    }

    // ================= Hornisse =================
    if (design === 'hornisse') {
      add(loft([
        { z: 4.3, w: 0.12, t: 0.12, b: 0.12, y: 0.05 }, { z: 3.3, w: 0.95, t: 0.8, b: 0.6 }, { z: 1.0, w: 1.45, t: 1.2, b: 0.9 },
        { z: -2.0, w: 1.35, t: 1.1, b: 0.9 }, { z: -3.8, w: 0.8, t: 0.7, b: 0.5, y: 0.2 },
      ], !flat), mMain);
      const can = new T.SphereGeometry(1, seg, 16, 0, Math.PI * 2, 0, Math.PI / 2); can.scale(0.85, 0.8, 1.45);
      add(can, mGlass).position.set(0, 0.7, 1.9);
      add(new T.BoxGeometry(0.8, 0.4, 2.2), mDark).position.set(0, 1.15, -1.6);
      fin([[0, 0], [1.7, -1.0], [1.7, -1.8], [0, -1.7]], 0.14, mMain, 0, 0.9, -2.4, 0, [[1.3, -0.75], [1.7, -1.0], [1.7, -1.8], [1.3, -1.76]]);
      plateLR([[0.9, 1.2], [2.6, 0.9], [2.6, 0.1], [0.9, -0.2]], 0.16, mMain, 0.1, 0.8);
      plateLR([[0.9, -1.2], [2.9, -1.6], [2.9, -2.6], [0.9, -2.8]], 0.16, mMain, 0.3);
      both((s) => {
        engine(new T.Vector3(s * 3.0, 0.15, 1.3), { r: 0.55, len: 2.4, kind: 'tilt', flame: 3 });
        engine(new T.Vector3(s * 3.3, 0.35, -2.1), { r: 0.6, len: 2.6, kind: 'tilt', flame: 3.2 });
        const st = add(new T.BoxGeometry(0.06, 0.2, 4.0), mAcc2); st.position.set(s * 1.42, 0.3, -0.3);
      });
      // skids
      both((s) => {
        const rail = add(new T.BoxGeometry(0.22, 0.16, 5.6), mDark, gear); rail.position.set(s * 1.25, -1.95, -0.2);
        [1.6, -2.0].forEach((z) => { const p = add(new T.BoxGeometry(0.14, 1.2, 0.14), mDark, gear); p.position.set(s * 1.15, -1.35, z); p.rotation.z = s * -0.15; });
      });
    }

    if (style.outline) {
      for (const m of parts.slice()) {
        if (m.material === mGlass) continue;
        m.add(new T.Mesh(m.geometry, outlineMat(0.05)));
      }
    }

    // ground clearance: lowest point of the ship with engines pointing down
    thrusters.forEach((t) => { if (t.kind === 'tilt') t.pivot.rotation.x = -Math.PI / 2; });
    ship.updateMatrixWorld(true);
    const box = new T.Box3(), tmp = new T.Box3();
    parts.forEach((p) => box.union(tmp.setFromObject(p)));

    const api = { design, groundOffset: -box.min.y, group: ship, thrusters, gear, tilt: -Math.PI / 2 };
    api.setMode = (mode) => { api.mode = mode; };
    api.update = (dt, time) => {
      const target = api.mode === 'flight' ? 0 : -Math.PI / 2;
      api.tilt += (target - api.tilt) * Math.min(1, dt * 2.5);
      thrusters.forEach((t, i) => {
        if (t.kind === 'tilt') t.pivot.rotation.x = api.tilt;
        const on = t.kind === 'tilt' ? api.mode !== 'landed' : t.kind === 'lift' ? api.mode === 'hover' : api.mode === 'flight';
        const want = on ? (api.mode === 'hover' ? 0.6 : 1) : 0;
        t.level += (want - t.level) * Math.min(1, dt * 3);
        const flick = 1 + Math.sin(time * 40 + i * 2) * 0.06 + Math.sin(time * 23 + i) * 0.05;
        t.flame.scale.set(1, 1, Math.max(0.001, t.level * t.len * flick));
        t.flame.visible = t.level > 0.02;
        t.glow.material.color.copy(flameCol).multiplyScalar(0.2 + t.level * 0.8);
        if (t.blades) t.blades.rotation.z += dt * (1 + t.level * 30);
      });
      gear.visible = api.mode === 'landed';
    };
    api.setMode('landed');
    return api;
  };
})();
