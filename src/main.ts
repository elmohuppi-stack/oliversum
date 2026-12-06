// Oliversum: flight prototype in the Standard system (Grünhafen and three more planets).
import {
  ACESFilmicToneMapping, AmbientLight, Color, DirectionalLight, Fog, Group, HemisphereLight, Object3D, PCFShadowMap,
  PerspectiveCamera, Scene, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Sound } from './audio/sound';
import { keyName } from './input/bindings';
import { hintFor, modeRequest, readControls } from './input/controls';
import { Input } from './input/input';
import { frameFor } from './orbit/frames';
import { airDensity } from './physics/gravity';
import { loadSettings } from './settings';
import { buildFalke } from './ship/falke-model';
import { HULL_MAX, noControls, spawnOnPad, step, type FlyMode, type Obstacle, type ShipEvent, type ShipState } from './ship/flight';
import { FALKE } from './ship/spec';
import { standardSystem, type Body, type StarSystem } from './systems/standard';
import { Hud, MODE_NAME } from './ui/hud';
import { Menu } from './ui/menu';
import { ChaseCamera } from './view/camera';
import { angDist, smooth } from './world/noise';
import { base, beacon, iceNeedles, rocks, sea, trees } from './world/props';
import { atmosphereRim, skyDome, stars, sun } from './world/sky';
import { Terrain } from './world/terrain';

declare global {
  interface Window {
    /** for automated checks */
    __oliversum?: {
      ship: () => ShipState;
      ready: boolean;
      system: StarSystem;
      /** index of the planet the ship is calculated relative to */
      frame: () => number;
      terrain: () => ReturnType<Terrain['stats']>;
      /** puts the ship at rest at a height over the landing spot of planet i */
      teleport: (i: number, height: number) => void;
    };
  }
}

const DT = 1 / 120;
const LOOK = 0.005; // camera: rad per pixel dragged
/** haze at sea level on the big Grünhafen, m; scaled with the planet and thinner with height */
const FOG_NEAR = 1500;
const FOG_FAR = 9000;
const params = new URLSearchParams(location.search);
const autostart = params.has('autostart');

const $ = (id: string) => document.getElementById(id)!;
const stage = $('stage');
const loading = $('loading');

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

/** everything drawn for one planet */
interface Place {
  body: Body;
  group: Group;
  terrain: Terrain;
  rim: ReturnType<typeof atmosphereRim> | null;
  forest: Group | null;
  update(t: number): void;
}

function buildPlace(body: Body, k: number): Place {
  const p = body.def;
  const group = new Group();
  group.position.copy(body.position);
  const terrain = new Terrain(p);
  group.add(terrain.group);
  if (p.seaLevel !== null) group.add(sea(p));
  const rim = p.atmosphere ? atmosphereRim(p, body.position.clone().negate().normalize()) : null;
  if (rim) group.add(rim.mesh);
  let forest: Group | null = null;
  const updates: ((t: number) => void)[] = [];
  const add = (x: { group: Group; update(t: number): void }) => {
    group.add(x.group);
    updates.push(x.update);
  };
  switch (p.id) {
    case 'home':
      forest = trees(p, k);
      group.add(forest, rocks(p, 1400, 0x8a8274, 3000 * k));
      add(base(p));
      break;
    case 'glut':
      group.add(rocks(p, 900, 0x3a3532, 2500 * k));
      add(beacon(p, 0xff8a3a));
      break;
    case 'duene':
      group.add(rocks(p, 900, 0xb0703e, 3000 * k));
      add(beacon(p, 0x9fffe0));
      break;
    case 'frost':
      group.add(iceNeedles(p, k), rocks(p, 500, 0x6a7280, 3000 * k));
      add(beacon(p, 0x9fd8ff));
      break;
  }
  return { body, group, terrain, rim, forest, update: (t) => updates.forEach((u) => u(t)) };
}

async function start() {
  const settings = loadSettings();
  const system = standardSystem(settings.planetSize);
  const k = system.scale;

  // ---------- renderer and scene ----------
  // logarithmic depth: metres in front of the ship and planets tens of kilometres away in one depth buffer
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance', logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  stage.appendChild(renderer.domElement);

  const scene = new Scene();
  scene.background = new Color(0x000004);
  const fogColor = new Color();
  const fog = new Fog(new Color(), FOG_NEAR, FOG_FAR);
  scene.fog = fog;
  const camera = new PerspectiveCamera(60, innerWidth / innerHeight, 0.5, 200000);

  // the system frame with the sun at its origin; moved every frame so the ship stays at the render origin
  const world = new Group();
  scene.add(world);
  await nextFrame();
  const places = system.bodies.map((b) => buildPlace(b, k));
  for (const pl of places) world.add(pl.group);
  const home = places[0];
  const spawn = spawnOnPad(home.body.def, FALKE);
  home.terrain.prebuild(spawn.pos);
  for (const pl of places.slice(1)) pl.terrain.prebuild(spawn.pos.clone().add(home.body.position).sub(pl.body.position));
  const theSun = sun(system.sun.radius);
  world.add(theSun.group);

  const starField = stars();
  scene.add(starField);
  const sky = skyDome();
  scene.add(sky.mesh);

  scene.add(new AmbientLight(0x30384a, 0.25));
  const hemi = new HemisphereLight(0x9cc6f0, 0x3a4a2a, 0.75);
  scene.add(hemi);
  const light = new DirectionalLight(0xfff4e6, 2.7);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.bias = -0.0006;
  light.shadow.normalBias = 0.12;
  const sc = light.shadow.camera;
  sc.left = sc.bottom = -70;
  sc.right = sc.top = 70;
  sc.near = 1;
  sc.far = 700;
  const lightTarget = new Object3D();
  scene.add(lightTarget);
  light.target = lightTarget;
  scene.add(light);

  const view = buildFalke();
  scene.add(view.group);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new Vector2(innerWidth, innerHeight), 0.9, 0.6, 0.92));
  composer.addPass(new OutputPass());

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    composer.setSize(innerWidth, innerHeight);
  });

  // ---------- game state ----------
  const input = new Input(renderer.domElement);
  const sound = new Sound();
  const chase = new ChaseCamera();
  const hud = new Hud();
  let ship = spawn;
  let lastFly: FlyMode = 'hover';
  let acc = 0;
  let time = 0;
  let running = autostart;

  // the planet the ship is calculated relative to; the sun as a solid obstacle in that frame
  let cur = 0;
  let planet = home.body.def;
  const obstacles: Obstacle[] = [{ center: new Vector3(), radius: system.sun.radius, hot: true }];
  const setFrame = (i: number) => {
    cur = i;
    planet = places[i].body.def;
    obstacles[0].center.copy(places[i].body.position).negate();
    const a = planet.atmosphere;
    if (a) sky.colors(a.zenith, a.horizon);
    fogColor.set(a ? a.fog : 0x000000);
    hemi.color.set(a ? a.horizon : 0x8a96a8);
  };
  setFrame(0);
  const helio = new Vector3();
  /** switches the frame when the ship enters another planet's sphere of influence */
  const checkFrame = () => {
    helio.copy(places[cur].body.position).add(ship.pos);
    const next = frameFor(system.bodies, cur, helio);
    if (next === cur) return;
    ship.pos.copy(helio).sub(places[next].body.position);
    setFrame(next);
    hud.toast(`Im Einflussbereich von ${planet.name}`);
  };

  window.__oliversum = {
    ship: () => ship,
    ready: true,
    system,
    frame: () => cur,
    terrain: () => places[cur].terrain.stats(),
    teleport: (i, height) => {
      const pl = places[i];
      const p = pl.body.def;
      setFrame(i);
      const s = spawnOnPad(p, FALKE);
      s.pos.setLength(s.pos.length() + height);
      if (height > 0) {
        s.mode = 'full';
        s.asleep = false;
        s.gearContact.fill(false);
      }
      pl.terrain.prebuild(s.pos);
      ship = s;
    },
  };

  const applySettings = () => {
    // a new planet size needs a new world
    if (settings.planetSize !== loadedSize) location.reload();
    input.stickRange = settings.stickRange;
    if (input.latchCode !== settings.bindings.latch) input.releaseLatch();
    input.latchCode = settings.bindings.latch;
    input.captured = new Set([...Object.values(settings.bindings), 'Space']);
    sound.configure(settings.sound, settings.sfxVolume, settings.music, settings.musicVolume);
    if (settings.inputMode === 'keyboard') input.unlock();
  };
  const loadedSize = settings.planetSize;
  applySettings();
  const mouseMode = () => settings.inputMode === 'mouse';

  const resume = () => {
    sound.init();
    applySettings();
    menu.hide();
    running = true;
    if (mouseMode()) input.lock();
  };
  const pause = () => {
    running = false;
    menu.show('pause');
  };
  const menu = new Menu(settings, input, applySettings, resume);
  // Esc: pause, or back from the settings, or resume
  addEventListener('keydown', (e) => {
    if (e.code !== 'Escape' || input.grab) return;
    if (running) pause();
    else if (menu.settingsOpen) menu.showSettings(false);
    else if (menu.open) resume();
  });
  // in mouse mode, Esc first releases the pointer; the browser eats that key press
  document.addEventListener('pointerlockchange', () => {
    if (!input.locked && running && mouseMode()) pause();
  });

  input.onLatch = (codes) => {
    hud.setLatched(codes.map(keyName));
    sound.beep('mode');
  };
  const respawn = (msg: string) => {
    setFrame(0);
    ship = spawnOnPad(home.body.def, FALKE);
    home.terrain.prebuild(ship.pos);
    input.centerStick();
    input.releaseLatch();
    hud.toast(msg, true);
  };
  const CAUSE: Record<string, string> = { water: ' aufs Wasser', lava: ' in die Lava' };
  const onEvent = (e: ShipEvent) => {
    switch (e.type) {
      case 'hit':
        sound.impact(Math.max(e.speed, 6));
        sound.beep('warn');
        hud.toast(
          e.cause === 'sun' ? `Verbrannt an der Sonne · Hülle ${e.hull}/3`
            : e.cause === 'lava' && e.speed < 1 ? `Die Lava verbrennt die Hülle · ${e.hull}/3`
            : `${e.cause === 'water' ? 'Hart aufs Wasser' : e.cause === 'lava' ? 'Hart in die Lava' : 'Zusammenstoß'}, ${e.speed.toFixed(1)} m/s · Hülle ${e.hull}/3`,
          true,
        );
        break;
      case 'splash':
        sound.impact(e.speed * 0.5);
        break;
      case 'bump':
        sound.impact(e.speed);
        break;
      case 'touch':
        sound.touch(e.speed);
        break;
      case 'destroyed':
        sound.impact(Math.max(30, e.speed));
        respawn(
          e.cause === 'sun' ? 'In der Sonne verglüht · Neustart am Landeplatz'
            : e.cause === 'lava' && e.speed < 1 ? 'In der Lava verbrannt · Neustart am Landeplatz'
            : `Schiff zerstört (${e.speed.toFixed(0)} m/s${CAUSE[e.cause] ?? ''}) · Neustart am Landeplatz`,
        );
        break;
      case 'mode':
        if (e.mode !== 'landed') {
          if (e.mode !== 'full') lastFly = e.mode;
          sound.beep('mode');
          hud.toast(MODE_NAME[e.mode]);
        }
        break;
      case 'landed': {
        sound.beep('land');
        const dist = angDist(ship.pos.clone().normalize(), planet.pad, planet.radius);
        const onPad = dist < planet.padRadius;
        if (onPad && ship.hull < HULL_MAX) {
          ship.hull = HULL_MAX;
          hud.toast('Gelandet am Landeplatz · Hülle repariert');
        } else if (onPad) hud.toast('Gelandet am Landeplatz');
        else if (planet.padRadius === 0 && dist < 20) hud.toast(`Gelandet an der Landestelle von ${planet.name}`);
        else hud.toast(cur === 0 ? 'Gelandet' : `Gelandet auf ${planet.name}`);
        break;
      }
    }
  };

  loading.classList.add('hidden');
  if (!autostart) menu.show('start');

  // ---------- loop ----------
  const up = new Vector3(), camPos = new Vector3(), sunDir = new Vector3();
  const controls = noControls();
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    time += dt;
    const b = settings.bindings;
    const stick = mouseMode() && input.locked ? input.stick : null;

    if (running) {
      const lk = input.look();
      chase.look(lk.dx * LOOK, lk.dy * LOOK);
      chase.zoom(input.takeWheel());
      if (input.took(b.rescue)) respawn('Notruf · zurück am Landeplatz');
      if (input.took(b.centerStick)) input.centerStick();
      const request = modeRequest(ship.mode, input.took(b.toggleFlight), input.took(b.toggleFull), lastFly);
      acc += dt;
      let first = true;
      while (acc >= DT) {
        readControls(ship.mode, (c) => input.isDown(c), b, stick, settings.invertStick, controls);
        controls.request = first ? request : null;
        first = false;
        for (const e of step(ship, controls, planet, FALKE, DT, obstacles)) onEvent(e);
        checkFrame();
        acc -= DT;
      }
    } else {
      input.clearPresses();
      input.takeWheel();
      acc = 0;
    }

    // ---------- draw relative to the ship ----------
    helio.copy(places[cur].body.position).add(ship.pos);
    world.position.copy(helio).negate();
    sunDir.copy(helio).negate().normalize();
    view.group.quaternion.copy(ship.rot);
    const maxA = ship.mode === 'flight' ? FALKE.mainAccel : FALKE.hoverAccel;
    const engine = ship.mode === 'landed' ? 0 : Math.min(1, ship.thrust.length() / maxA + (ship.mode === 'hover' ? 0.12 : 0));
    view.update(dt, time, { nacelle: ship.nacelle, level: engine, gear: ship.gearDown || ship.mode === 'landed' });
    chase.update(camera, ship, planet, dt, input.looking, obstacles);
    camPos.copy(helio).add(camera.position);
    for (const pl of places) {
      pl.terrain.update(up.copy(camPos).sub(pl.body.position), pl === places[cur] ? 4 : 0.7);
      pl.rim?.setFade(1);
      pl.update(time);
    }

    up.copy(ship.pos).normalize();
    const seaAlt = ship.pos.length() - planet.radius - (planet.seaLevel ?? 0);
    const atm = planet.atmosphere;
    const air = atm ? 1 - smooth(atm.top * 0.12, atm.top * 0.85, seaAlt) : 0;
    const day = smooth(-0.25, 0.3, up.dot(sunDir));
    sky.set(up, sunDir, air, day);
    if (atm) places[cur].rim?.setFade(smooth(atm.top * 0.23, atm.top, seaAlt));
    // from higher up the trees only flicker as single pixels
    if (home.forest) home.forest.visible = cur === 0 && seaAlt < 1800 * k;
    sky.mesh.position.copy(camera.position);
    starField.position.copy(camera.position);
    const thick = Math.max(air, 0.01), size = planet.radius / 2600;
    fog.near = (FOG_NEAR * size) / thick;
    fog.far = (FOG_FAR * size) / thick;
    fog.color.copy(fogColor).multiplyScalar(0.08 + 0.92 * day);
    hemi.position.copy(up);
    hemi.intensity = 0.1 + 0.65 * day * (0.4 + 0.6 * air);
    light.position.copy(sunDir).multiplyScalar(300);
    lightTarget.position.set(0, 0, 0);
    theSun.update(time);

    const c = ship.control;
    sound.update(
      running
        ? {
            engine,
            rcs: Math.abs(c.x) / FALKE.controlAccel.x + Math.abs(c.y) / FALKE.controlAccel.y + Math.abs(c.z) / FALKE.controlAccel.z,
            airSpeed: ship.vel.length(),
            air: airDensity(planet, seaAlt),
            scrape: ship.scrape,
          }
        : { engine: 0, rcs: 0, airSpeed: 0, air: 0, scrape: 0 },
    );
    hud.update(ship, planet, FALKE, camera, dt, hintFor(ship.mode, b, stick !== null, keyName), stick);
    composer.render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

start().catch((err) => {
  loading.textContent = `Fehler beim Start: ${err instanceof Error ? err.message : String(err)}`;
  console.error(err);
});
