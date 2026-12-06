// Oliversum, stage 2: flight prototype on Grünhafen.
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
import { airDensity } from './physics/gravity';
import { loadSettings } from './settings';
import { buildFalke } from './ship/falke-model';
import { HULL_MAX, noControls, spawnOnPad, step, type FlyMode, type Obstacle, type ShipEvent, type ShipState } from './ship/flight';
import { FALKE } from './ship/spec';
import { gruenhafen, SUN_DIR, SUN_DISTANCE, SUN_RADIUS } from './systems/standard';
import { Hud, MODE_NAME } from './ui/hud';
import { Menu } from './ui/menu';
import { ChaseCamera } from './view/camera';
import { angDist, smooth } from './world/noise';
import { base, rocks, sea, trees } from './world/props';
import { atmosphereRim, skyDome, stars, sun } from './world/sky';
import { Terrain } from './world/terrain';

declare global {
  interface Window {
    /** for automated checks: current ship state */
    __oliversum?: { ship: () => ShipState; ready: boolean; terrain: () => ReturnType<Terrain['stats']> };
  }
}

const DT = 1 / 120;
const LOOK = 0.005; // camera: rad per pixel dragged
const FOG_NEAR = 1500; // haze at sea level, m; thinner with height
const FOG_FAR = 9000;
const params = new URLSearchParams(location.search);
const autostart = params.has('autostart');

const $ = (id: string) => document.getElementById(id)!;
const stage = $('stage');
const loading = $('loading');

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

async function start() {
  // ---------- renderer and scene ----------
  // logarithmic depth: metres in front of the ship and the sun 47 km away in one depth buffer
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
  const fogColor = new Color(0xa9c8e8);
  const fog = new Fog(fogColor.clone(), FOG_NEAR, FOG_FAR);
  scene.fog = fog;
  const camera = new PerspectiveCamera(60, innerWidth / innerHeight, 0.5, 200000);

  // the planet frame; moved every frame so the ship stays at the origin (floating origin)
  const world = new Group();
  scene.add(world);

  const sunDir = new Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z);
  const planet = gruenhafen();
  await nextFrame();
  const terrain = new Terrain(planet);
  const spawn = spawnOnPad(planet, FALKE);
  terrain.prebuild(spawn.pos);
  world.add(terrain.group);
  world.add(sea(planet));
  const rim = atmosphereRim(planet, sunDir);
  world.add(rim.mesh);
  const forest = trees(planet);
  world.add(forest);
  world.add(rocks(planet, 1400, 0x8a8274));
  const station = base(planet);
  world.add(station.group);
  const theSun = sun(SUN_RADIUS);
  theSun.group.position.copy(sunDir).multiplyScalar(SUN_DISTANCE);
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

  // nothing flies through the sun
  const obstacles: Obstacle[] = [{ center: sunDir.clone().multiplyScalar(SUN_DISTANCE), radius: SUN_RADIUS, hot: true }];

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
  const settings = loadSettings();
  const input = new Input(renderer.domElement);
  const sound = new Sound();
  const chase = new ChaseCamera();
  const hud = new Hud();
  let ship = spawn;
  let lastFly: FlyMode = 'hover';
  let acc = 0;
  let time = 0;
  let running = autostart;
  window.__oliversum = { ship: () => ship, ready: true, terrain: () => terrain.stats() };

  const applySettings = () => {
    input.stickRange = settings.stickRange;
    if (input.latchCode !== settings.bindings.latch) input.releaseLatch();
    input.latchCode = settings.bindings.latch;
    input.captured = new Set([...Object.values(settings.bindings), 'Space']);
    sound.configure(settings.sound, settings.sfxVolume, settings.music, settings.musicVolume);
    if (settings.inputMode === 'keyboard') input.unlock();
  };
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
    ship = spawnOnPad(planet, FALKE);
    terrain.prebuild(ship.pos);
    input.centerStick();
    input.releaseLatch();
    hud.toast(msg, true);
  };
  const onEvent = (e: ShipEvent) => {
    switch (e.type) {
      case 'hit':
        sound.impact(e.speed);
        sound.beep('warn');
        hud.toast(
          e.cause === 'sun' ? `Verbrannt an der Sonne · Hülle ${e.hull}/3`
            : `${e.cause === 'water' ? 'Hart aufs Wasser' : 'Zusammenstoß'}, ${e.speed.toFixed(1)} m/s · Hülle ${e.hull}/3`,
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
            : `Schiff zerstört (${e.speed.toFixed(0)} m/s${e.cause === 'water' ? ' aufs Wasser' : ''}) · Neustart am Landeplatz`,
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
        const onPad = angDist(ship.pos.clone().normalize(), planet.pad, planet.radius) < planet.padRadius;
        if (onPad && ship.hull < HULL_MAX) {
          ship.hull = HULL_MAX;
          hud.toast('Gelandet am Landeplatz · Hülle repariert');
        } else hud.toast(onPad ? 'Gelandet am Landeplatz' : 'Gelandet');
        break;
      }
    }
  };

  loading.classList.add('hidden');
  if (!autostart) menu.show('start');

  // ---------- loop ----------
  const up = new Vector3(), camPos = new Vector3();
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
        acc -= DT;
      }
    } else {
      input.clearPresses();
      input.takeWheel();
      acc = 0;
    }

    // ---------- draw relative to the ship ----------
    world.position.copy(ship.pos).negate();
    view.group.quaternion.copy(ship.rot);
    const maxA = ship.mode === 'flight' ? FALKE.mainAccel : FALKE.hoverAccel;
    const engine = ship.mode === 'landed' ? 0 : Math.min(1, ship.thrust.length() / maxA + (ship.mode === 'hover' ? 0.12 : 0));
    view.update(dt, time, { nacelle: ship.nacelle, level: engine, gear: ship.gearDown || ship.mode === 'landed' });
    chase.update(camera, ship, planet, dt, input.looking, obstacles);
    terrain.update(camPos.copy(ship.pos).add(camera.position));

    up.copy(ship.pos).normalize();
    const seaAlt = ship.pos.length() - planet.radius;
    const air = 1 - smooth(300, 2200, seaAlt);
    const day = smooth(-0.25, 0.3, up.dot(sunDir));
    sky.set(up, sunDir, air, day);
    rim.setFade(smooth(600, 2600, seaAlt));
    forest.visible = seaAlt < 1800; // from higher up the trees only flicker as single pixels
    sky.mesh.position.copy(camera.position);
    starField.position.copy(camera.position);
    const k = Math.max(air, 0.01);
    fog.near = FOG_NEAR / k;
    fog.far = FOG_FAR / k;
    fog.color.copy(fogColor).multiplyScalar(0.08 + 0.92 * day);
    hemi.position.copy(up);
    hemi.intensity = 0.1 + 0.65 * day * (0.4 + 0.6 * air);
    light.position.copy(sunDir).multiplyScalar(300);
    lightTarget.position.set(0, 0, 0);
    theSun.update(time);
    station.update(time);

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
