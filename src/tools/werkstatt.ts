// Planetenwerkstatt: one body of the standard system alone, seen from fixed places (far away, orbit, high,
// low, on the ground), with its surface values as sliders and false colours for height and steepness.
// A developer tool (only in the dev server): everything can also be set in the address, so a script can
// take pictures of it; ?sheet shows all views at once.
//
//   werkstatt.html?body=home&view=orbit&layer=slope&far=0&p.peaks=200&size=gross&sheet
//   werkstatt.html?sheet&views=m2,m20,m200,km2&lod=1&morph=0&detail=0     the distance ladder, LOD colours
import {
  ACESFilmicToneMapping, AmbientLight, Color, DirectionalLight, Fog, Group, HemisphereLight, PerspectiveCamera, Scene, Vector3, WebGLRenderer,
} from 'three';
import { ARCHETYPES, paramsOf } from '../systems/archetypes';
import type { BodyData, SystemData } from '../systems/data';
import { cloneSystem } from '../systems/data';
import { standardData, type PlanetSize } from '../systems/standard';
import { buildBody, sunDirOf } from '../systems/system';
import type { BakeLayer } from '../world/bake';
import { bakeBody } from '../world/bakePool';
import { randDir, rng, type Dir } from '../world/noise';
import { sea } from '../world/props';
import { atmosphereRim, skyDome, stars } from '../world/sky';
import { cloudDeck } from '../world/clouds';
import { Terrain } from '../world/terrain';
import type { PlanetDef } from '../world/types';
import { relief, reliefText } from './relief';

const VIEWS = ['weit', 'orbit', 'hoch', 'tief', 'boden', 'm2', 'm20', 'm200', 'km2'] as const;
type View = (typeof VIEWS)[number];
const VIEW_NAME: Record<View, string> = {
  weit: 'weit weg', orbit: 'Umlaufbahn', hoch: 'hoch', tief: 'Tiefflug', boden: 'Boden', m2: '2 m', m20: '20 m', m200: '200 m', km2: '2 km',
};
/** the distance ladder: height over the ground at a mountain's foot, looking slightly down towards it */
const LADDER: Partial<Record<View, number>> = { m2: 2, m20: 20, m200: 200, km2: 2000 };
const LAYERS: BakeLayer[] = ['color', 'height', 'slope'];
const LAYER_NAME: Record<BakeLayer, string> = { color: 'Farbe', height: 'Höhe', slope: 'Steilheit' };

const q = new URLSearchParams(location.search);
const size = (q.get('size') as PlanetSize) || 'gross';
const sheet = q.has('sheet');
const state = {
  body: q.get('body') || 'home',
  view: (q.get('view') as View) || 'orbit',
  layer: (q.get('layer') as BakeLayer) || 'color',
  far: q.get('far') !== '0',
  morph: q.get('morph') !== '0',
  detail: q.get('detail') !== '0',
  sharpen: q.get('sharpen') !== '0',
  lod: q.get('lod') === '1',
};
const sheetViews: View[] = q.get('views') ? (q.get('views')!.split(',') as View[]) : ['weit', 'orbit', 'hoch', 'tief', 'boden'];
const base = standardData(size);
let data: SystemData = cloneSystem(base);
for (const [key, v] of q) {
  if (!key.startsWith('p.')) continue;
  const bd = data.bodies.find((b) => b.id === state.body);
  if (bd) bd.params[key.slice(2)] = Number(v);
}

// ---------- renderer and scene, lit like the game ----------
const W = sheet ? 720 : innerWidth, H = sheet ? 450 : innerHeight;
const renderer = new WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(sheet ? 1 : Math.min(devicePixelRatio, 2));
renderer.setSize(W, H);
renderer.toneMapping = ACESFilmicToneMapping;
document.getElementById('stage')!.appendChild(renderer.domElement);
const scene = new Scene();
scene.background = new Color(0x000004);
const fog = new Fog(new Color(), 1500, 9000);
scene.fog = fog;
const camera = new PerspectiveCamera(60, W / H, 0.5, 400000);
const starField = stars();
scene.add(starField);
const sky = skyDome();
scene.add(sky.mesh);
scene.add(new AmbientLight(0x30384a, 0.25));
const hemi = new HemisphereLight(0x9cc6f0, 0x3a4a2a, 0.75);
scene.add(hemi);
const light = new DirectionalLight(0xfff4e6, 2.7);
scene.add(light, light.target);

let planet: PlanetDef;
let sunDir = new Vector3(1, 0, 0);
let group: Group | null = null;
let terrain: Terrain | null = null;
let rim: ReturnType<typeof atmosphereRim> | null = null;
let bakeId = 0;
const status = document.getElementById('status')!;
const w = window as unknown as { __werk: { ready: boolean; info: Record<string, unknown> } };
w.__werk = { ready: false, info: {} };

const bodyData = (): BodyData => data.bodies.find((b) => b.id === state.body)!;

/** a sunlit, high place: the highest of many random directions on the day side */
function mountainSpot(p: PlanetDef, sun: Vector3): Dir {
  const r = rng(5);
  let best: Dir = p.pad, bh = -Infinity;
  for (let i = 0; i < 4000; i++) {
    const d = randDir(r);
    const lit = d.x * sun.x + d.y * sun.y + d.z * sun.z;
    if (lit < 0.45 || lit > 0.85) continue;
    const h = p.height(d);
    if (h > bh) { bh = h; best = d; }
  }
  return best;
}
let spot: Dir = { x: 0, y: 1, z: 0 };
let reliefLines: string[] = [];

async function build() {
  const bd = bodyData();
  const byId = new Map(data.bodies.map((b) => [b.id, b]));
  const sd = sunDirOf(bd, byId);
  sunDir = new Vector3(sd.x, sd.y, sd.z);
  planet = buildBody(bd, data.scale, sd);
  if (group) scene.remove(group);
  terrain?.setFar(null);
  group = new Group();
  terrain = new Terrain(planet);
  terrain.morphing = state.morph;
  terrain.detail = state.detail;
  terrain.sharpen = state.sharpen;
  terrain.showLevels = state.lod;
  group.add(terrain.group);
  if (planet.seaLevel !== null) group.add(sea(planet));
  rim = planet.atmosphere ? atmosphereRim(planet, sunDir) : null;
  if (rim) group.add(rim.mesh);
  // the cloud deck too (13.12), so it can be looked at from space and from below
  if (planet.atmosphere?.deck) group.add(cloudDeck(planet).group);
  scene.add(group);
  spot = q.get('at') === 'pad' ? planet.pad : mountainSpot(planet, sunDir);
  reliefLines = reliefText(relief(planet));
  w.__werk.info = { radius: planet.radius, relief: reliefLines };
  const air = planet.atmosphere;
  fog.color.set(air ? air.fog : 0x000000);
  sky.colors(air ? air.zenith : 0x000000, air ? air.horizon : 0x000000);
  hemi.color.set(air ? air.horizon : 0x8a96a8);
  await rebake();
}

async function rebake() {
  const id = ++bakeId;
  w.__werk.ready = false;
  terrain!.setFar(null);
  if (!state.far) {
    status.textContent = 'Fernbild aus: nur Eckpunktfarben';
    await show();
    return;
  }
  status.textContent = 'backe Fernbild …';
  const t0 = performance.now();
  const maps = await bakeBody(data, state.body, planet.radius, state.layer);
  if (id !== bakeId) return;
  terrain!.setFar(maps);
  const ms = Math.round(performance.now() - t0);
  w.__werk.info = { bakeMs: ms, res: maps.res, texel: +maps.texel.toFixed(2), radius: planet.radius, relief: reliefLines };
  status.textContent = `Fernbild ${maps.res}² je Seite, ${maps.texel.toFixed(1)} m je Texel, ${ms} ms`;
  document.getElementById('relief')!.innerHTML = reliefLines.join('<br>');
  await show();
}

/** camera place and target for a view */
function place(v: View): { pos: Vector3; look: Vector3 } {
  const R = planet.radius, s = R / 2600;
  const up = new Vector3(spot.x, spot.y, spot.z);
  const ground = (d: Vector3) => {
    const n = d.clone().normalize();
    return n.multiplyScalar(R + Math.max(planet.height(n), planet.seaLevel ?? -Infinity));
  };
  // the light comes from the side: look across the sun
  const sunFlat = sunDir.clone().addScaledVector(up, -sunDir.dot(up)).normalize();
  const across = new Vector3().crossVectors(up, sunFlat).normalize();
  if (v === 'weit' || v === 'orbit') {
    // over the day side, the sun a little from the side, as when coming in from an orbit
    const dir = sunDir.clone().applyAxisAngle(new Vector3(0, 1, 0), 0.6).normalize();
    return { pos: dir.multiplyScalar(R * (v === 'weit' ? 4 : 2)), look: new Vector3() };
  }
  const top = ground(up);
  const hl = LADDER[v];
  if (hl !== undefined) {
    // stand back from the peak, higher views further back; look at a point ahead on the ground
    // from the sunny side, the light half from the side, so small bumps cast light and shade
    const side = across.clone().multiplyScalar(-0.6).addScaledVector(sunFlat, 0.8).normalize();
    const back = Math.max(250 * s, hl * 1.6);
    const from = ground(up.clone().multiplyScalar(R).addScaledVector(side, back));
    const pos = from.clone().addScaledVector(from.clone().normalize(), hl);
    const ahead = ground(up.clone().multiplyScalar(R).addScaledVector(side, back - Math.max(12, hl * 2.2)));
    return { pos, look: ahead };
  }
  if (v === 'hoch') {
    const pos = up.clone().multiplyScalar(Math.max(R * 1.18, top.length() + R * 0.12)).addScaledVector(across, -R * 0.3);
    return { pos, look: top };
  }
  const back = v === 'tief' ? 1800 * s : 700 * s;
  const from = up.clone().multiplyScalar(R).addScaledVector(across, -back);
  const g = ground(from);
  const pos = g.clone().addScaledVector(g.clone().normalize(), v === 'tief' ? 300 * s : 4);
  return { pos, look: top };
}

function setCamera(v: View) {
  const { pos, look } = place(v);
  camera.position.copy(pos);
  camera.up.copy(pos).normalize();
  camera.lookAt(look);
  const R = planet.radius;
  const n = pos.clone().normalize();
  const seaAlt = pos.length() - R - (planet.seaLevel ?? 0);
  const a = planet.atmosphere;
  const air = a ? 1 - Math.min(1, Math.max(0, (seaAlt - a.top * 0.12) / (a.top * 0.73))) : 0;
  const day = Math.min(1, Math.max(0, (n.dot(sunDir) + 0.25) / 0.55));
  sky.set(n, sunDir, air, day);
  sky.mesh.position.copy(pos);
  starField.position.copy(pos);
  rim?.setFade(a ? Math.min(1, Math.max(0, (seaAlt - a.top * 0.23) / (a.top * 0.77))) : 1);
  const thick = Math.max(air, 0.01), sz = R / 2600;
  fog.near = (1500 * sz) / thick;
  fog.far = (9000 * sz) / thick;
  hemi.position.copy(n);
  hemi.intensity = 0.1 + 0.65 * day * (0.4 + 0.6 * air);
  light.position.copy(sunDir).multiplyScalar(R * 10);
  terrain!.prebuild(pos);
}

async function show() {
  if (sheet) {
    const c = document.createElement('canvas');
    c.width = W * 3;
    c.height = H * 2;
    const g = c.getContext('2d')!;
    g.fillStyle = '#000';
    g.fillRect(0, 0, c.width, c.height);
    const tiles: View[] = sheetViews.slice(0, 5);
    const pops: string[] = [];
    tiles.forEach((v, i) => {
      setCamera(v);
      renderer.render(scene, camera);
      const st = terrain!.stats(H / 2 / Math.tan((camera.fov * Math.PI) / 360));
      pops.push(`${VIEW_NAME[v]}: ${st.visible} Kacheln, feinste ${st.finest}, ${(renderer.info.render.triangles / 1000).toFixed(0)}k Dreiecke, Ploppen ohne Gleiten ${st.popPx.toFixed(1)} px`);
      const x = (i % 3) * W, y = Math.floor(i / 3) * H;
      g.drawImage(renderer.domElement, x, y);
      g.fillStyle = '#ffd27a';
      g.font = '16px system-ui';
      g.fillText(`${planet.name} · ${VIEW_NAME[v]} · ${LAYER_NAME[state.layer]}${state.far ? '' : ' · ohne Fernbild'}`, x + 10, y + 22);
    });
    g.fillStyle = '#8fb3d6';
    g.fillText(status.textContent ?? '', 2 * W + 10, H + 40);
    g.font = '13px system-ui';
    pops.forEach((l, i) => g.fillText(l, 2 * W + 10, H + 150 + i * 18));
    g.fillText(`Gleiten ${state.morph ? 'an' : 'aus'} · Detail ${state.detail ? 'an' : 'aus'} · Schärfen ${state.sharpen ? 'an' : 'aus'} · Stufenfarben ${state.lod ? 'an' : 'aus'}`, 2 * W + 10, H + 150 + pops.length * 18);
    g.font = '16px system-ui';
    w.__werk.info.lod = pops;
    reliefLines.forEach((l, i) => g.fillText(l, 2 * W + 10, H + 66 + i * 20));
    const p = paramsOf(bodyData());
    Object.entries(p).forEach(([k, v], i) => g.fillText(`${k} = ${v}`, 2 * W + 10 + (i % 2) * 170, H + 270 + Math.floor(i / 2) * 20));
    renderer.domElement.remove();
    document.getElementById('stage')!.replaceChildren(c);
  } else {
    setCamera(state.view);
  }
  w.__werk.ready = true;
}

// ---------- panel ----------
function panel() {
  const sel = document.getElementById('body') as HTMLSelectElement;
  sel.replaceChildren(...data.bodies.map((b) => new Option(`${b.name} (${ARCHETYPES[b.type].label})`, b.id, false, b.id === state.body)));
  sel.onchange = () => { state.body = sel.value; params(); void build(); };
  const views = document.getElementById('views')!;
  views.replaceChildren(...VIEWS.map((v) => {
    const b = document.createElement('button');
    b.textContent = VIEW_NAME[v];
    b.classList.toggle('on', v === state.view);
    b.onclick = () => { state.view = v; panel(); setCamera(v); };
    return b;
  }));
  const layers = document.getElementById('layers')!;
  layers.replaceChildren(...LAYERS.map((l) => {
    const b = document.createElement('button');
    b.textContent = LAYER_NAME[l];
    b.classList.toggle('on', l === state.layer);
    b.onclick = () => { state.layer = l; panel(); void rebake(); };
    return b;
  }));
  const far = document.getElementById('far') as HTMLInputElement;
  far.checked = state.far;
  far.onchange = () => { state.far = far.checked; void rebake(); };
  document.getElementById('copy')!.onclick = () => {
    void navigator.clipboard.writeText(JSON.stringify({ [state.body]: bodyData().params }, null, 2));
    status.textContent = 'Werte kopiert';
  };
  document.getElementById('reset')!.onclick = () => {
    data = cloneSystem(base);
    params();
    void build();
  };
}

let timer = 0;
function params() {
  const box = document.getElementById('params')!;
  const bd = bodyData();
  const p = paramsOf(bd);
  box.replaceChildren(...ARCHETYPES[bd.type].params.map((spec) => {
    const l = document.createElement('label');
    const v = document.createElement('span');
    v.className = 'v';
    v.textContent = String(p[spec.key]);
    const r = document.createElement('input');
    Object.assign(r, { type: 'range', min: spec.min, max: spec.max, step: spec.step, value: p[spec.key] });
    r.oninput = () => {
      bd.params[spec.key] = Number(r.value);
      v.textContent = r.value;
      clearTimeout(timer);
      timer = window.setTimeout(() => void build(), 350);
    };
    l.append(spec.label, v, r);
    return l;
  }));
}

function frame() {
  if (!sheet && terrain) {
    terrain.update(camera.position, 6);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}

// orbit the camera with the mouse: drag turns around the planet centre, the wheel moves closer
let drag: { x: number; y: number } | null = null;
renderer.domElement.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; });
addEventListener('pointerup', () => { drag = null; });
addEventListener('pointermove', (e) => {
  if (!drag || !planet) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag = { x: e.clientX, y: e.clientY };
  const target = state.view === 'weit' || state.view === 'orbit' ? new Vector3() : place(state.view).look;
  const off = camera.position.clone().sub(target);
  off.applyAxisAngle(camera.up, -dx * 0.004);
  const side = new Vector3().crossVectors(off, camera.up).normalize();
  off.applyAxisAngle(side, -dy * 0.004);
  camera.position.copy(target).add(off);
  camera.lookAt(target);
});
renderer.domElement.addEventListener('wheel', (e) => {
  const target = state.view === 'weit' || state.view === 'orbit' ? new Vector3() : place(state.view).look;
  const off = camera.position.clone().sub(target).multiplyScalar(Math.exp(e.deltaY * 0.001));
  camera.position.copy(target).add(off);
}, { passive: true });
addEventListener('resize', () => {
  if (sheet) return;
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

if (sheet) document.body.classList.add('sheet');
panel();
params();
void build().then(() => requestAnimationFrame(frame));
