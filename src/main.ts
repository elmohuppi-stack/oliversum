// Sternentdeckung (formerly Oliversum): flight prototype in the Standard system (Grünhafen and three more planets).
import { Belt, ringSpec, type BeltRock } from './world/belt';
import { worldKey } from './world/epoch';
import { ringDisk, type RingDisk } from './world/ring';
import {
  ACESFilmicToneMapping, AmbientLight, Color, DirectionalLight, Fog, Group, HemisphereLight, Object3D, PCFShadowMap,
  PerspectiveCamera, Quaternion, Scene, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ASTRONAUT, atRest, floating, look, newAstronaut, noFootInput, standUp, stepAstronaut, type Astronaut, type FootEvent } from './astro/astronaut';
import { Sound } from './audio/sound';
import { remoteAt } from './audio/remote';
import { keyName, loadKeyLayout, normalizeCode, type Action } from './input/bindings';
import { hintFor, modeRequest, readControls } from './input/controls';
import { stepThrottle } from './input/throttle';
import { Input } from './input/input';
import { switchFrame } from './orbit/frames';
import { coast } from './orbit/warp';
import { burnLeft, plan, type ManeuverNode, type Plan } from './orbit/maneuver';
import { bodyTarget, craftTarget, stationTarget, type Target } from './orbit/target';
import { airDensity } from './physics/gravity';
import { airTemperature, machOf, noFire, seaDensity, SOUND_GROUND, soundSpeed } from './physics/sound';
import { groundRadius, seaRadius, surfaceRadius } from './physics/ground';
import { carry, northOf, surfaceVel, toBody, toFixed, turning } from './physics/spin';
import { FIRST_CREW, FIRST_PILOT, kindOf, loadStore, makeSave, parseSave, restoreShip, restoreWalker, writeStore, type SaveGame, type SavedCrew } from './save';
import { loadSettings, saveSettings, type Graphics } from './settings';
import { Autopilot, type AutopilotPhase, type AutopilotView } from './ship/autopilot';
import { CourseHold } from './ship/hold';
import { buildFalke, buildHyperfalke, collisionOf, type ShipView } from './ship/falke-model';
import { basisQuat, HULL_MAX, landedOn, noControls, spawnAt, spawnOnPad, step, tangent, type FlyMode, type Obstacle, type ShipEvent, type ShipState } from './ship/flight';
import { shipContacts, shipSolid } from './ship/contacts';
import { deltaV, lightness } from './ship/fuel';
import { orbitFromState, timeToApo } from './orbit/kepler';
import { toMoonOrbit } from './orbit/reach';
import { LESSONS, loadDone, Run, saveDone, sollNase, turn as turnTo, type View } from './systems/school';
import { lessonList, SchoolCard } from './ui/school-panel';
import { FALKE, HYPERFALKE, isFalkeClass, specOf, VEHICLES, type ShipSpec, type VehicleKind } from './ship/spec';
import { buildVehicle } from './ship/vehicle-models';
import { ARCHETYPES, paramsOf } from './systems/archetypes';
import { cometGlow } from './world/comet';
import { chunkSource, setTerrainWorkers, type ChunkSource } from './world/terrainPool';
import { uploadFar, type FarUpload } from './world/cubeUpload';
import { bakeBody, bakeFaces, cachedFaces, farKey, farMaps, pruneFaces, storeFaces, type FarMaps } from './world/bakePool';
import { bakeRes } from './world/bake';
import { activeSystem, isStandard, loadLocks, olderStandard, sameSystem, saveOwnSystem, withSize } from './systems/active';
import { applyNaming, bornNamed, loadNaming, markSeen, namable, saveNaming } from './systems/naming';
import { buildSystem, setTime, standardData, standardSystem, type Body, type StarSystem } from './systems/standard';
import { DevPanel } from './ui/devpanel';
import { airProbe } from './dev/airProbe';
import { VERSION_LONG } from './version';
import { fmtDist, Hud, MODE_NAME, type FootHud, type TargetInfo } from './ui/hud';
import { fmtTime, MapView, type MapCraft } from './ui/map';
import { SITE_AT, type CenterApi, type Site } from './ui/center';
import { Menu } from './ui/menu';
import { TouchControls } from './ui/touch';
import { NotebookPanel } from './ui/notebook-panel';
import { applyPage, getLang, loadLang, startLang, tr, tf } from './i18n';
import { guess as guessAir, loadNotebook, nearMiss, nextAsk, SAME_ALT, saveNotebook, verdict as notebookVerdict, write as writeEntry } from './systems/notebook';
import { Navball } from './ui/navball';
import { ATT_VEC, VEC } from './ui/vecicons';
import { buildAstronaut } from './view/astronaut-model';
import { CAMERA_NAME, ChaseCamera } from './view/camera';
import { FOOT_VIEW_NAME, FootCamera } from './view/foot-camera';
import { setGloss } from './view/gloss';
import { Explosion } from './view/explosion';
import { angDist, clamp, smooth } from './world/noise';
import { base, beacon, fields, iceNeedles, rocks, runway, sea, trees } from './world/props';
import { atmosphereRim, skyDome, stars, sun } from './world/sky';
import { cloudDeck } from './world/clouds';
import { Terrain } from './world/terrain';

declare global {
  interface Window {
    /** for automated checks */
    __oliversum?: {
      ship: () => ShipState;
      /** the astronaut while he is out, else null */
      astro: () => Astronaut | null;
      /** every craft: the ships with their crews, the astronauts outside */
      crafts: () => { ships: { name: string; crew: string[]; frame: string }[]; walkers: { name: string; frame: string; pose: string }[]; ctrl: string; base: string[]; missing: string[] };
      /** another (empty) Falke beside the one controlled, as in the developer panel */
      addShip: () => string;
      center: () => CenterApi;
      ready: boolean;
      system: StarSystem;
      /** index of the planet the ship is calculated relative to, -1 for the sun */
      frame: () => number;
      /** game time, s */
      time: () => number;
      /** sets the game time; the ship keeps its place relative to its body (for tests) */
      jumpTime: (t: number) => void;
      /** what the map shows */
      map: () => MapView;
      /** a body by index (-1: none), or any target by id (station:home, ship:Falke 2, walker:Juri) */
      setTarget: (i: number | string) => void;
      target: () => string | null;
      terrain: () => ReturnType<Terrain['stats']>;
      setDetail: (on: boolean) => void;
      /** puts the ship at rest at a height over the landing spot of planet i */
      teleport: (i: number, height: number) => void;
      /** puts the ship on the start of Grünhafen's runway, nose along it */
      toRunway: () => void;
      /** hover over the home planet at a point (planet frame), nose towards another point */
      lookFrom: (pos: Vector3, at: Vector3) => void;
    };
  }
}

const DT = 1 / 120;
/** texels per face edge of the first, coarse far look of every body */
const FAR_COARSE = 128;
/** time warp levels; only without thrust, on the conic */
const WARP = [1, 5, 25, 100, 1000];
/** the physics time warp goes up to this */
const PHYS_MAX = 4;
const PHASE: Record<AutopilotPhase, string> = { burn: 'beschleunigen', coast: 'gleiten', brake: 'bremsen' };
const LOOK = 0.005; // camera: rad per pixel dragged
/** ship fuel for one m/s of the jetpack when it is filled up on boarding, kg */
const PACK_FUEL = 0.15;
/** haze at sea level on the big Grünhafen, m; scaled with the planet and thinner with height */
const FOG_NEAR = 1500;
const FOG_FAR = 9000;
const params = new URLSearchParams(location.search);

/** the cloud deck can be switched off for measurements: ?clouds=0; on or off per setting since 0.6.60 */
const cloudsForcedOff = (params.get('clouds') ?? '').includes('0');
let cloudsSetting = false; // mirrors settings.clouds for the builders; the menu keeps it in step
const cloudsOn = () => cloudsSetting && !cloudsForcedOff;
/** every cloud deck built so far, so the setting can hide them without rebuilding the world */
const cloudDecks: { visible: boolean }[] = [];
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

/** needles: whether ice needles grow (not under the tholin dust of a hazy moon) */
function buildPlace(body: Body, k: number, needles = true, source: ChunkSource | null = null, gloss: () => boolean = () => true): Place {
  const p = body.def;
  const group = new Group();
  const terrain = new Terrain(p, source);
  // for comparisons: ?terrain=nomorph,nodetail
  const tq = params.get('terrain') ?? '';
  if (tq.includes('nomorph')) terrain.morphing = false;
  if (tq.includes('nodetail')) terrain.detail = false;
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
  // the cloud deck (13.12, Frage 37): only where the heavy gas condenses
  if (p.atmosphere?.deck || p.atmosphere?.deckLow) {
    const deck = cloudDeck(p);
    deck.group.visible = cloudsOn();
    cloudDecks.push(deck.group);
    add(deck);
  }
  if (p.archetype) {
    const props = ARCHETYPES[p.archetype].props;
    if (props.trees) {
      forest = trees(p, p.land ?? k);
      group.add(forest);
    }
    if (props.iceNeedles && needles) group.add(iceNeedles(p, k));
    const [count, color, spread] = props.rocks;
    group.add(rocks(p, count, color, spread * (p.land ?? k)));
    if (p.padRadius > 0) {
      add(base(p));
      if (p.runway) group.add(runway(p));
      if (p.fields) add(fields(p));
    } else if (!p.hidden) add(beacon(p, props.beacon));
    if (p.archetype === 'komet') add(cometGlow(body, k, gloss));
  }
  return { body, group, terrain, rim, forest, update: (t) => updates.forEach((u) => u(t)) };
}

async function start() {
  const settings = loadSettings();
  cloudsSetting = settings.clouds;
  // before anything is built: metals and water are matte from the start while the gloss is off
  setGloss(settings.gloss);
  // the standard system, or one's own from the developer panel; if that cannot be built, back to the standard
  const active = activeSystem(settings.planetSize);
  let system: StarSystem;
  let ownFailed = false;
  try {
    system = buildSystem(active.data);
  } catch {
    saveOwnSystem(null);
    system = standardSystem(settings.planetSize);
    ownFailed = true;
  }
  const ownSystem = active.own && !ownFailed;
  const k = system.scale;
  // the namer mode (E, 8.12.2026): names the player has given and bodies seen, and the ones born with a name
  const naming = loadNaming();
  const born = bornNamed(system);
  const applyNames = () => applyNaming(system, settings.naming, naming, born);
  applyNames();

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
  // far enough for the whole system at every planet size
  const camera = new PerspectiveCamera(60, innerWidth / innerHeight, 0.5, Math.max(200000, 2.5 * Math.max(...system.bodies.map((b) => b.orbit!.ap))));

  // the system frame with the sun at its origin; moved every frame so the ship stays at the render origin
  const world = new Group();
  scene.add(world);
  await nextFrame();
  const places = system.bodies.map((b) => {
    const bd = system.data.bodies.find((d) => d.id === b.def.id);
    // the chunks near the ground come from workers (?terrain=main: built here, as before)
    const source = bd && !(params.get('terrain') ?? '').includes('main') ? chunkSource(system.data, bd.id) : null;
    return buildPlace(b, k, !bd || (paramsOf(bd).tholin ?? 0) < 0.5, source, () => settings.gloss);
  });
  for (const pl of places) world.add(pl.group);
  // the far look (colour and light for every pixel from orbit), baked in workers; the map shows the bodies
  // with it too. First what the browser kept from the last start, then every body coarse (a second for all),
  // then fine, the most needed first: the body one is at, the target, then the nearest.
  const farLooks = new Map<Body, FarMaps>();
  const onFar: { fn: ((b: Body, maps: FarMaps) => void) | null } = { fn: null };
  /** lower comes first; set once the ship and the target exist */
  const farNeed: { fn: ((b: Body) => number) | null } = { fn: null };
  // in the dev server the code changes without a new version: keep nothing there unless asked (?farcache)
  const keepFar = !import.meta.env.DEV || params.has('farcache');
  // a far look goes to the graphics card when it arrives, about a megabyte a frame (cubeUpload.ts), and
  // only then is it shown: left to three.js a 1024² cube map would go up whole at its first draw, a stall of
  // about 0.15 s whenever a body first comes into view
  const farUploads: { pl: Place; up: FarUpload }[] = [];
  const showFar = (pl: Place, maps: FarMaps) => {
    farUploads.push({ pl, up: uploadFar(renderer, maps) });
  };
  const stepFar = () => {
    for (let budget = 1 << 20; farUploads.length && budget > 0; ) {
      const { pl, up } = farUploads[0];
      const used = up.step(budget);
      budget -= used;
      if (used) continue;
      farUploads.shift();
      pl.terrain.setFar(up.maps);
      farLooks.set(pl.body, up.maps);
      onFar.fn?.(pl.body, up.maps);
    }
  };
  let groundDone = () => {};
  const groundReady = new Promise<void>((ok) => (groundDone = ok));
  void (async () => {
    if (keepFar) pruneFaces(VERSION_LONG);
    const todo: Place[] = [];
    // what the browser kept: all asked at once, they arrive in order, the home planet first
    await Promise.all(places.map(async (pl) => {
      const res = bakeRes(pl.body.def.radius);
      const kept = keepFar && res > FAR_COARSE ? await cachedFaces(farKey(system.data, pl.body.def.id, res), VERSION_LONG) : null;
      if (kept) showFar(pl, farMaps(kept, pl.body.def.radius));
      else todo.push(pl);
    }));
    todo.sort((a, b) => places.indexOf(a) - places.indexOf(b));
    // baking waits until the ground at the start is built: both want all the cores
    await groundReady;
    // coarse for all (small bodies are done with that)
    for (const pl of todo) {
      try {
        const res = Math.min(FAR_COARSE, bakeRes(pl.body.def.radius));
        showFar(pl, await bakeBody(system.data, pl.body.def.id, pl.body.def.radius, 'color', res));
      } catch (e) {
        console.warn(tr('Fernbild grob'), pl.body.def.name, e);
      }
    }
    // fine, the most needed first (asked anew after each body)
    const fine = todo.filter((pl) => bakeRes(pl.body.def.radius) > FAR_COARSE);
    while (fine.length) {
      const need = farNeed.fn;
      const i = need ? fine.reduce((best, pl, j) => (need(pl.body) < need(fine[best].body) ? j : best), 0) : 0;
      const pl = fine.splice(i, 1)[0], id = pl.body.def.id, res = bakeRes(pl.body.def.radius);
      try {
        const faces = await bakeFaces(system.data, id, res);
        showFar(pl, farMaps(faces, pl.body.def.radius));
        if (keepFar) storeFaces(farKey(system.data, id, res), VERSION_LONG, faces);
      } catch (e) {
        console.warn('Fernbild', pl.body.def.name, e);
      }
    }
  })();
  const home = places[0];
  const spawn = spawnOnPad(home.body.def, FALKE);
  // the ground at the start, built in the workers: the home planet is waited for, the others (far away,
  // a few coarse chunks each) come within the first frames
  for (const pl of places.slice(1)) void pl.terrain.prebuildAsync(toBody(pl.body.def, spawn.pos.clone().add(home.body.position).sub(pl.body.position)));
  await home.terrain.prebuildAsync(toBody(home.body.def, spawn.pos));
  groundDone();
  for (const pl of places) pl.group.position.copy(pl.body.position);
  const theSun = sun(system.sun.def.radius, () => settings.gloss);
  world.add(theSun.group);
  // the small rocks of the asteroid belt (only systems that have one) and of the planets' rings; a ring is
  // also a disk from afar
  const fields: Belt[] = [];
  if (system.bodies.some((b) => b.def.archetype === 'brocken' && b.parent === system.sun)) fields.push(new Belt(system));
  const disks: { disk: RingDisk; body: Body }[] = [];
  system.data.bodies.forEach((bd, i) => {
    const body = bd.rings && system.bodies.find((b) => b.def.id === bd.id);
    if (!body || !bd.rings) return;
    const f = new Belt(system, ringSpec(system, body, bd.rings, i + 1));
    fields.push(f);
    const disk = ringDisk(f.spec, k, body.def.radius, 400 * k);
    world.add(disk.mesh);
    disks.push({ disk, body });
  });
  for (const f of fields) {
    scene.add(f.group);
    if (f.dust) world.add(f.dust);
  }
  const rocks: BeltRock[] = [];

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

  // the Falke's triangles for the astronaut's contacts, from a model of its own
  FALKE.collision ??= collisionOf();
  HYPERFALKE.collision ??= collisionOf(buildHyperfalke());
  const view = buildFalke();
  scene.add(view.group);
  const boom = new Explosion();
  scene.add(boom.group);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(innerWidth, innerHeight), 0.9, 0.6, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    composer.setSize(innerWidth, innerHeight);
  });

  // ---------- game state ----------
  const input = new Input(renderer.domElement);
  const touchMode = () => settings.inputMode === 'touch';
  const sound = new Sound();
  const chase = new ChaseCamera();
  chase.mode = settings.cameraMode;
  const hud = new Hud();
  void loadKeyLayout();
  let ship = spawn;
  /** a ship in the game; each is calculated in the frame of the body it belongs to */
  interface Craft {
    s: ShipState;
    frame: Body;
    view: ShipView;
    /** what it is: the Falke or one of the slow vehicles (from s.kind) */
    spec: ShipSpec;
    lastFly: FlyMode;
    name: string;
    /** the astronauts aboard; the first one gets out */
    crew: SavedCrew[];
    /** its maneuver nodes while another craft is controlled (those of the one flown are in nodes) */
    nodes?: ManeuverNode[];
    /** where it started at home (a new round starts there again) */
    site?: Site;
  }
  /** an astronaut outside: a craft of his own, in the frame of his body */
  interface Walker {
    a: Astronaut;
    frame: Body;
    name: string;
    view: ReturnType<typeof buildAstronaut>;
  }
  /** every ship; cur is the one flown, or the one last flown while an astronaut is controlled. A new game
   *  starts in the space center with no ship at all */
  const fleet: Craft[] = [];
  /** the model built at the start (its shaders are compiled with the rest), for the first ship */
  let spareView: ReturnType<typeof buildFalke> | null = view;
  view.group.visible = false;
  /** every astronaut outside */
  const walkers: Walker[] = [];
  /** astronauts free at the base: the pilots of new ships */
  const base: string[] = [...FIRST_CREW];
  /** the crews of destroyed ships: missing until back (game time), then at the base again (if allowed) */
  const missing: { name: string; back: number }[] = [];
  /** how long the missing stay away: 6 hours of game time */
  const MISSING_FOR = 6 * 3600;
  /** names for astronauts taken on when the base is empty: the first one nobody has */
  const NAMES = [...FIRST_CREW, 'Alexander', 'Mae', 'Thomas', 'Swetlana', 'Neil', 'Samantha', 'Ulf', 'Peggy', tr('Juri II')];
  const freeName = () => {
    const used = new Set([...fleet.flatMap((c) => c.crew.map((m) => m.name)), ...walkers.map((w) => w.name), ...base, ...missing.map((m) => m.name)]);
    return NAMES.find((n) => !used.has(n)) ?? `Astronaut ${used.size + 1}`;
  };
  /** a ship is gone: its crew is missing */
  const lost = (c: Craft): string => {
    const names = c.crew.map((m) => m.name);
    for (const n of names) missing.push({ name: n, back: t + MISSING_FOR });
    c.crew = [];
    return names.length ? ` · vermisst: ${names.join(', ')}` : '';
  };
  /** a pilot for a new ship: from the base, or someone new taken on if nobody is there */
  const newPilot = (): SavedCrew => ({ name: base.shift() ?? freeName(), jet: ASTRONAUT.jetDv });
  /** the ship flown, or last flown while an astronaut is controlled; null: none (nothing controlled, or on foot without a ship) */
  let cur: Craft | null = null;
  /** a ship into the game */
  const addCraft = (s: ShipState, frame: Body, name: string, crew: SavedCrew[], lastFly: FlyMode = 'hover', site?: Site): Craft => {
    const spec = specOf(s.kind);
    let v: ShipView;
    if (spec.kind === 'hyperfalke') {
      v = buildHyperfalke();
      scene.add(v.group);
    } else if (!isFalkeClass(spec.kind)) {
      v = buildVehicle(spec.kind as 'auto' | 'ballon' | 'flieger');
      scene.add(v.group);
    } else {
      v = spareView ?? buildFalke();
      if (spareView) spareView = null;
      else scene.add(v.group);
    }
    v.group.visible = true;
    const c: Craft = { s, frame, view: v, spec, lastFly, name, crew, site };
    fleet.push(c);
    return c;
  };
  /** what the ship flown is (the Falke without one) */
  const curSpec = (): ShipSpec => cur?.spec ?? FALKE;
  /** the flown ship gets a new state (teleport, loading); without one a new Falke */
  const setShip = (s: ShipState, frame: Body) => {
    ship = s;
    if (!cur) cur = addCraft(s, frame, shipName(), []);
    cur.s = s;
    cur.frame = frame;
  };
  /** the explosion stays where it happened, in the frame of that body */
  let boomFrame: Body = home.body;
  const boomPos = new Vector3();
  /** the sun as an obstacle for a ship in another frame */
  const craftSun: Obstacle = { center: new Vector3(), radius: 0, hot: true };
  /** the astronaut controlled (me), while one is; astro is his state */
  let me: Walker | null = null;
  let astro: Astronaut | null = null;
  const control = (w: Walker | null) => {
    me = w;
    astro = w ? w.a : null;
  };
  const addWalker = (a: Astronaut, frame: Body, name: string): Walker => {
    const w: Walker = { a, frame, name, view: buildAstronaut() };
    scene.add(w.view.group);
    walkers.push(w);
    return w;
  };
  const dropWalker = (w: Walker) => {
    scene.remove(w.view.group);
    walkers.splice(walkers.indexOf(w), 1);
    if (w === me) control(null);
  };
  /** a ship or an astronaut outside as a target (map, navball, approach, autopilot) */
  const shipTarget = (c: Craft) => craftTarget({
    name: c.name, kind: 'ship', pos: () => c.s.pos, vel: () => c.s.vel, frame: () => c.frame, resting: () => c.s.mode === 'landed', alive: () => fleet.includes(c),
  }, () => t);
  const walkerTarget = (w: Walker) => craftTarget({
    name: w.name, kind: 'walker', pos: () => w.a.pos, vel: () => w.a.vel, frame: () => w.frame, resting: () => w.a.pose !== 'air', alive: () => walkers.includes(w),
  }, () => t);
  /** back aboard a ship (cur unless given), with what is left in his jetpack; without a ship back at the base */
  const aboard = (w: Walker, c: Craft | null = cur) => {
    if (c) c.crew.push({ name: w.name, jet: w.a.jet });
    else base.push(w.name);
    dropWalker(w);
  };
  const foot = new FootCamera();
  foot.view = settings.footView;
  const footIn = noFootInput();
  const idle = noControls();
  let lastFly: FlyMode = 'hover';
  let acc = 0;
  // the felt acceleration for the gauge: from the change of velocity minus gravity, in the current frame
  const feel = { body: null as Body | null, craft: null as object | null, t: 0, vel: new Vector3(), value: 0, a: new Vector3() };
  let time = 0;
  let running = autostart;

  // game time; the planets move on their orbits with it
  let t = 0;
  // the body the ship is calculated relative to (a planet or the sun); the sun as a solid obstacle in that frame
  let curBody: Body = home.body;
  let planet = curBody.def;
  const curPlace = () => places.find((pl) => pl.body === curBody) ?? null;
  const obstacles: Obstacle[] = [{ center: new Vector3(), radius: system.sun.def.radius, hot: true }];
  let target: Target | null = null;
  let pred: Plan | null = null;
  let predTimer = 0;
  /** planned maneuver nodes, in time order */
  const nodes: ManeuverNode[] = [];
  /** Enter: the ship turns to the next node's burn and holds it */
  let aligning = false;
  /** the buttons beside the navball: the ship's automatic attitude (null: the pilot steers, the control stabilises) */
  type Att = 'prograde' | 'retrograde' | 'normal' | 'antinormal' | 'radialIn' | 'radialOut' | 'target' | 'antitarget';
  let attMode: Att | null = null;
  const attDir = new Vector3(), attTmp = new Vector3();
  const ATT_NAME: Record<Att | 'stab' | 'maneuver', string> = {
    stab: 'Stabilisieren', prograde: 'Prograde', retrograde: 'Retrograde', normal: tr('Normal'), antinormal: tr('Antinormal'),
    radialIn: tr('Radial ein'), radialOut: tr('Radial aus'), target: tr('Ziel'), antitarget: tr('Gegen das Ziel'), maneuver: tr('Manöver'),
  };
  /** the direction for an attitude mode (in the body frame), or false when it cannot be worked out now */
  const attitude = (mode: Att, out: Vector3): boolean => {
    const r = ship.pos, v = ship.vel;
    if (mode === 'target' || mode === 'antitarget') {
      if (!target) return false;
      out.copy(target.position).sub(curBody.position).sub(r);
      if (out.lengthSq() < 1e-6) return false;
      out.normalize();
      if (mode === 'antitarget') out.negate();
      return true;
    }
    if (v.lengthSq() < 1e-6) return false;
    const n = attTmp.crossVectors(r, v);
    if (n.lengthSq() < 1e-9) return false;
    n.normalize();
    switch (mode) {
      case 'prograde': out.copy(v).normalize(); break;
      case 'retrograde': out.copy(v).normalize().negate(); break;
      case 'normal': out.copy(n); break;
      case 'antinormal': out.copy(n).negate(); break;
      // radial out: the direction of the normal × prograde (away from the body for a circular orbit)
      case 'radialOut': out.crossVectors(v, n).normalize().negate(); break;
      default: out.crossVectors(v, n).normalize(); break;
    }
    return true;
  };
  const setAttitude = (mode: Att | 'stab' | 'maneuver') => {
    if (astro) return hud.toast(tr('Zu Fuß: erst einsteigen'), true);
    if (ship.mode === 'landed' || ship.mode === 'hover') return hud.toast(tr('Ausrichten: nur im Flug oder in Ganzkontrolle'), true);
    if (mode === 'maneuver' && !nodes.length) return hud.toast(tr('Manöver: erst in der Karte einen Manöverknoten setzen'), true);
    if ((mode === 'target' || mode === 'antitarget') && !target) return hud.toast(tr('Ziel: erst ein Ziel wählen'), true);
    apStop();
    aligning = mode === 'maneuver';
    attMode = mode === 'stab' || mode === 'maneuver' ? null : mode;
    hud.toast(`Automatik: ${ATT_NAME[mode]}`);
    refreshAtt();
  };
  const refreshAtt = () => {
    document.querySelectorAll<HTMLButtonElement>('#attBtns button').forEach((bt) => {
      const m = bt.dataset.att!;
      bt.classList.toggle('on', m === 'maneuver' ? aligning : m === 'stab' ? !aligning && !attMode : attMode === m);
    });
  };
  // the in-flight markers and the orientation buttons show the same symbols as the navball
  document.getElementById('prograde')!.innerHTML = VEC.pro;
  document.getElementById('retrograde')!.innerHTML = VEC.retro;
  document.querySelectorAll<HTMLButtonElement>('#attBtns button[data-att]').forEach((bt) => {
    const k = ATT_VEC[bt.dataset.att!];
    if (k) bt.innerHTML = VEC[k];
  });
  document.querySelectorAll<HTMLButtonElement>('#attBtns button').forEach((bt) =>
    bt.addEventListener('click', () => { bt.blur(); setAttitude(bt.dataset.att as Att | 'stab' | 'maneuver'); }));
  const nodeLeft = new Vector3(), nodeDir = new Vector3();
  const map = new MapView(system, (b) => setTarget(b), renderer.domElement, {
    nodes: () => nodes,
    changed: () => (predTimer = 0),
    now: () => t,
    accel: () => curSpec().mainAccel * lightness(curSpec(), ship.fuel),
    targets: () => [
      ...fleet.filter((c) => me || c !== cur).map(shipTarget),
      ...walkers.filter((w) => w !== me).map(walkerTarget),
      ...system.bodies.filter((b) => b.def.refuel && !system.unseen.has(b)).map((b) => stationTarget(b, () => t)),
    ],
    // the namer mode (8.12.2026): what one has been close to may be given a name, and it stays
    namable: (id) => settings.naming && namable(id, naming, born),
    name: (id, name) => {
      naming.given[id] = name;
      saveNaming(naming);
      applyNames();
      hud.toast(tf('Dieser Körper heißt jetzt „{name}“', { name }));
      map.refresh();
    },
  });
  for (const [b, maps] of farLooks) map.setLook(b, maps);
  for (const { disk, body } of disks) map.addRing(body, disk.spec);
  onFar.fn = (b, maps) => map.setLook(b, maps);
  const navball = new Navball($('navball'));
  // navball and key hints, bottom right: each with a button and a key, remembered
  const btnNavball = $('btnNavball'), btnHints = $('btnHints');
  const showDock = () => {
    $('navball').classList.toggle('hidden', !settings.showNavball);
    btnNavball.classList.toggle('on', settings.showNavball);
    $('hintBox').classList.toggle('hidden', !settings.showHints);
    btnHints.classList.toggle('on', settings.showHints);
  };
  const toggleNavball = () => {
    settings.showNavball = !settings.showNavball;
    saveSettings(settings);
    showDock();
  };
  // the notebook (22.12.2026): readings of the air where the astronaut or the ship is, kept in the browser
  const notebook = loadNotebook();
  const notebookPage = new NotebookPanel(document.body, (c) => notebookGuess(c));
  const notebookWrite = () => {
    const at = astro ? astro.pos : ship.pos;
    const altitude = at.length() - planet.radius - (planet.seaLevel ?? 0);
    const ground = surfaceRadius(planet, toBody(planet, at.clone().normalize())) - planet.radius - (planet.seaLevel ?? 0);
    const before = notebookVerdict(notebook);
    const e = writeEntry(notebook, planet, altitude, t, ground);
    if (!e) return hud.toast(tf('Nichts zu messen: {name} hat hier keine Luft', { name: planet.name }), true);
    if (!saveNotebook(notebook)) hud.toast(tr('Heft: der Browser-Speicher ist voll oder gesperrt'), true);
    hud.toast(tf('Eingetragen: {t} K, {p} bar · {h} m über dem Meer', { t: e.temp.toFixed(1), p: (e.press / 1e5).toFixed(2).replace('.', getLang() === 'en' ? '.' : ','), h: e.altitude }));
    const after = notebookVerdict(notebook), near = nearMiss(notebook);
    if (after !== before) hud.toast(tf('„Die Berge kühlen die Luft“ ist jetzt {after} · Taste 2 zeigt das Heft', { after: tr(after) }));
    else if (near && (near.slope === e || near.sea === e)) hud.toast(tf('Eingetragen · fast gleich hoch: {d} m Unterschied, höchstens {m} m zählen', { d: near.apart, m: SAME_ALT }));
    if (notebookPage.open) notebookPage.render(notebook);
  };
  const notebookRead = () => notebookPage.toggle(notebook);
  // a guess at the air in the height the page asks about; kept only while the page asks (it is in °C, the game in K)
  const notebookGuess = (celsius: number) => {
    const ask = nextAsk(notebook);
    if (ask === null) return;
    const g = guessAir(notebook, planet, ask, celsius + 273.15);
    if (!g) return hud.toast(tr('Nichts zu raten: hier ist keine Luft'), true);
    saveNotebook(notebook);
    hud.toast(g.ok ? tf('Vorhersage in der Toleranz (±3 K) · {h} m', { h: ask }) : tr('Vorhersage daneben (±3 K) · die Seite bleibt, wie sie ist'), !g.ok);
    if (notebookVerdict(notebook) === tr('verstanden')) hud.toast(tr('„Die Berge kühlen die Luft“ ist verstanden'));
    notebookPage.render(notebook);
  };
  const toggleHints = () => {
    settings.showHints = !settings.showHints;
    saveSettings(settings);
    showDock();
  };
  btnNavball.addEventListener('click', toggleNavball);
  btnHints.addEventListener('click', toggleHints);
  showDock();
  // RCS: the small thrusters on or off, per ship and saved with it. Deliberately without a key.
  const btnRcs = $('btnRcs');
  btnRcs.addEventListener('click', () => {
    btnRcs.blur();
    ship.rcsOn = !ship.rcsOn;
    hud.toast(ship.rcsOn ? tr('RCS an · Steuerdüsen drehen und schieben, mit Rakete') : tr('RCS aus · nur die Klappen drehen, in der Luft und mit Fahrt'), !ship.rcsOn);
  });
  // the mission ends where the ship has landed on Grünhafen: recovered like KSP's „Recover vessel“, to the base, wherever
  // it stands. Temporary (plan: a civilisation around the space centre brings vessels back, with a reward and crew risk,
  // later). It asks twice, since it throws the flight away.
  const btnMission = $('btnMission');
  let missionArmed = 0;
  btnMission.addEventListener('click', () => {
    btnMission.blur();
    if (performance.now() < missionArmed) {
      missionArmed = 0;
      btnMission.classList.remove('armed');
      callRescue();
      return;
    }
    missionArmed = performance.now() + 3000;
    btnMission.classList.add('armed');
    hud.toast(tr('Mission beenden? Nochmal drücken: das Schiff wird geborgen, die Mannschaft kommt zurück in die Basis'), true);
    setTimeout(() => { if (performance.now() >= missionArmed) btnMission.classList.remove('armed'); }, 3100);
  });
  /** the throttle keys stop at zero once when crossing it; this remembers that a key is still held there */
  let throttleHeld = false;
  /** autopilot to the target, while it flies */
  let ap: Autopilot | null = null;
  /** R in the air without a target: holds heading, height and speed */
  let hold: CourseHold | null = null;
  /** the ship has blown up: the picture stays at the wreck this long, then back to the pad */
  let wreck: { timer: number; msg: string; distance: number } | null = null;
  const apView: AutopilotView = { rel: new Vector3(), relVel: new Vector3(), stop: 0, forward: new Vector3() };
  /** index into WARP */
  let warp = 0;
  /** physics warp, 1..PHYS_MAX: more physics steps per frame, works with thrust and in the air */
  let phys = 1;
  /** navball relative to the target instead of the current body */
  let navTarget = false;
  const apStop = (msg?: string) => {
    if ((ap || hold) && msg) hud.toast(msg);
    ap = null;
    hold = null;
  };
  const stopWarp = (msg?: string) => {
    if ((warp || phys > 1) && msg) hud.toast(msg);
    warp = 0;
    phys = 1;
  };
  const setTarget = (b: Target | null) => {
    if (b?.id !== target?.id && ap) apStop(tr('Autopilot aus · neues Ziel'));
    target = b;
    if (!b) navTarget = false;
    pred = null;
    predTimer = 0;
  };
  /** the autopilot stops this far from a body's centre: above the air, with room to spare */
  const stopDist = (tg: Target) => {
    const bd = tg.body;
    // a craft: close enough to see it and match its speed
    if (!bd) return 100;
    return bd.def.radius + (bd.def.seaLevel ?? 0) + Math.max(0.6 * bd.def.radius, (bd.def.atmosphere?.top ?? 0) * 1.1);
  };
  const setFrame = (b: Body) => {
    // a hidden body is found by being inside its sphere of influence; from now on it is on the map
    if (system.unseen.delete(b)) {
      hud.toast(tf('Unbekannter {kind} entdeckt: {name} · jetzt auf der Karte', { kind: tr(b.def.kind), name: b.def.name }));
      pred = null;
    }
    curBody = b;
    planet = b.def;
    obstacles[0].center.copy(b.position).negate();
    const a = planet.atmosphere;
    if (a) sky.colors(a.zenith, a.horizon);
    fogColor.set(a ? a.fog : 0x000000);
    hemi.color.set(a ? a.horizon : 0x8a96a8);
  };
  setFrame(home.body);
  const helio = new Vector3();
  // the fine far looks: the body the ship is at first, then the target (as if five times nearer), then the nearest
  farNeed.fn = (b) => (b === curBody ? -1 : Math.max(0, b.position.distanceTo(helio) - b.def.radius) * (b === target?.body ? 0.2 : 1));
  /** switches the frame when the ship leaves its sphere of influence or enters another one */
  const checkFrame = () => {
    const old = curBody;
    // the one the camera follows decides; the other ships switch their own frames
    const f = astro ?? ship;
    const next = switchFrame(system, curBody, f.pos, f.vel);
    if (!next) return;
    if (me) me.frame = next;
    else if (cur) cur.frame = next;
    setFrame(next);
    frameToast(old, next);
  };
  const frameToast = (old: Body, next: Body) =>
    hud.toast(next === system.sun ? tf('{name} verlassen · jetzt zieht die Sonne', { name: old.def.name }) : tf('Im Einflussbereich von {name}', { name: next.def.name }));

  // Roadmap 2.2: nur im Entwicklungsserver, mit ?luft=echt oder ?luft=heute
  if (import.meta.env.DEV && params.has('luft'))
    airProbe(system.bodies[0].def, params.get('luft'), () => ship.mode === 'landed', (text, warn) => hud.toast(text, warn));

  window.__oliversum = {
    ship: () => ship,
    astro: () => astro,
    crafts: () => ({
      ships: fleet.map((c) => ({ name: c.name, crew: c.crew.map((m) => m.name), frame: c.frame.def.name })),
      walkers: walkers.map((w) => ({ name: w.name, frame: w.frame.def.name, pose: w.a.pose })),
      ctrl: me ? me.name : cur?.name ?? '',
      base: [...base],
      missing: missing.map((m) => m.name),
    }),
    addShip: () => addShip(),
    center: () => center,
    ready: true,
    system,
    frame: () => system.bodies.indexOf(curBody),
    time: () => t,
    jumpTime: (to) => {
      for (const c of fleet) if (c.s.mode === 'landed') carry(c.frame.def, c.s, to - t, [c.s.heading]);
      for (const w of walkers) if (w.a.pose === 'stand') turnWith(w, to - t);
      t = to;
      setTime(system, t);
    },
    map: () => map,
    setTarget: (i) => setTarget(typeof i === 'string' ? targetById(i) : i < 0 ? null : bodyTarget(system.bodies[i])),
    target: () => target?.id ?? null,
    terrain: () => (curPlace() ?? home).terrain.stats(),
    setDetail: (on) => places.forEach((pl) => { pl.terrain.detail = on; }),
    teleport: (i, height) => {
      const pl = places[i];
      const p = pl.body.def;
      setFrame(pl.body);
      const s = spawnOnPad(p, curSpec());
      s.pos.setLength(s.pos.length() + height);
      if (height > 0) {
        s.mode = 'full';
        s.asleep = false;
        s.gearContact.fill(false);
      }
      pl.terrain.prebuild(toBody(p, s.pos));
      setShip(s, pl.body);
      if (me) aboard(me);
      apStop();
      stopWarp();
    },
    toRunway: () => {
      setFrame(home.body);
      const s = onRunway(curSpec());
      home.terrain.prebuild(toBody(home.body.def, s.pos));
      setShip(s, home.body);
      if (me) aboard(me);
      apStop();
      stopWarp();
    },
    lookFrom: (pos, at) => {
      setFrame(home.body);
      const s = spawnOnPad(home.body.def, curSpec());
      s.pos.copy(pos);
      const up = pos.clone().normalize();
      const fwd = at.clone().sub(pos).addScaledVector(up, -at.clone().sub(pos).dot(up)).normalize();
      basisQuat(up, fwd, s.rot);
      s.heading.copy(fwd);
      s.mode = 'hover';
      s.asleep = false;
      s.gearContact.fill(false);
      home.terrain.prebuild(toBody(home.body.def, s.pos));
      setShip(s, home.body);
      if (me) aboard(me);
      apStop();
      stopWarp();
    },
  };

  const applySettings = () => {
    // a new planet size needs a new world; with an own system it sets that system's scale
    if (settings.planetSize !== loadedSize) {
      if (ownSystem) saveOwnSystem(withSize(system.data, settings.planetSize));
      location.reload();
    }
    input.stickRange = settings.stickRange;
    input.invertLook = { x: settings.invertLookX, y: settings.invertLookY };
    if (input.latchCode !== settings.bindings.latch) input.releaseLatch();
    input.latchCode = settings.bindings.latch;
    input.captured = new Set([...Object.values(settings.bindings), 'Space']);
    sound.configure(settings.sound, settings.sfxVolume, settings.music, settings.musicVolume);
    if (settings.inputMode !== 'mouse') input.unlock();
    document.body.classList.toggle('touch', touchMode());
    applyGraphics();
    // the namer mode: the names follow the setting, and the map's list is drawn again
    applyNames();
    map.refresh();
  };
  const loadedSize = settings.planetSize;
  /** the graphics level: sharpness (pixels per screen point), glow, shadows, the fine detail of the ground */
  let graphicsNow: Graphics | null = null;
  let glossNow: boolean | null = null;
  let cloudsNow: boolean | null = null;
  const applyGraphics = () => {
    const g = settings.graphics;
    if (g === graphicsNow && settings.gloss === glossNow && settings.clouds === cloudsNow) return;
    // the cloud decks follow their setting without rebuilding the world (0.6.60)
    if (settings.clouds !== cloudsNow) {
      cloudsNow = settings.clouds;
      cloudsSetting = settings.clouds;
      for (const d of cloudDecks) d.visible = cloudsOn();
    }
    graphicsNow = g;
    glossNow = settings.gloss;
    const ratio = Math.min(devicePixelRatio, g === 'high' ? 2 : g === 'medium' ? 1.5 : 1);
    renderer.setPixelRatio(ratio);
    renderer.setSize(innerWidth, innerHeight);
    composer.setPixelRatio(ratio);
    composer.setSize(innerWidth, innerHeight);
    // the gloss (setting "Glanz"): metal and water matte or shining, and the screen glow
    setGloss(settings.gloss);
    bloom.enabled = g !== 'low' && settings.gloss;
    light.castShadow = g !== 'low';
    const size = g === 'high' ? 2048 : 1024;
    if (light.shadow.mapSize.x !== size) {
      light.shadow.mapSize.set(size, size);
      light.shadow.map?.dispose();
      light.shadow.map = null;
    }
    if (!(params.get('terrain') ?? '').includes('nodetail')) for (const pl of places) pl.terrain.detail = g !== 'low';
    // fewer workers for the ground below high: on phones the sound no longer crackles in fast low flight
    setTerrainWorkers(g === 'high' ? 4 : 2);
  };
  applySettings();
  const mouseMode = () => settings.inputMode === 'mouse';

  /** a game has been started (the start menu was left) */
  let started = autostart;
  const resume = () => {
    // nothing to control (no ship, nobody outside, or all recovered): first to the space center
    if (!me && !cur) {
      running = false;
      menu.show(started ? 'pause' : 'start');
      menu.showCenter(true);
      return;
    }
    started = true;
    // on a phone the whole screen (the browser bars go away; where the browser lets it)
    if (touchMode() && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    sound.init();
    applySettings();
    menu.hide();
    running = true;
    if (mouseMode()) input.lock();
  };
  const pause = () => {
    running = false;
    autosave();
    menu.show('pause');
  };

  // ---------- saved games ----------
  /** a save from another planet size is loaded after the reload that rebuilds the world */
  const PENDING = worldKey('pendingLoad');
  /** the lesson being flown in the flight school; while there is one, nothing is saved */
  let school: Run | null = null;
  /** the game as it was before the school, to go back to */
  let beforeSchool: SaveGame | null = null;
  const store = loadStore();
  const persist = () => {
    if (!writeStore(store)) hud.toast(tr('Speichern ging nicht: der Browser-Speicher ist voll oder gesperrt'), true);
  };
  const snapshot = (name: string): SaveGame | null =>
    wreck || (cur && cur.s.hull === 0) || !started || school
      ? null
      : makeSave({
          name, size: loadedSize, system: ownSystem ? system.data : undefined, t, body: curBody.def.id,
          where: me ? tf('{body} · {name} zu Fuß', { body: curBody.def.name, name: me.name }) : cur ? `${curBody.def.name} · ${MODE_NAME(ship.mode)}` : tr('Weltraumcenter'),
          ship: cur?.s ?? ship, noShip: !cur, target: target?.id ?? null, navTarget, lastFly,
          shipName: cur?.name, crew: cur?.crew ?? [], shipBody: (cur?.frame ?? curBody).def.id,
          others: fleet.filter((c) => c !== cur).map((c) => ({ name: c.name, body: c.frame.def.id, lastFly: c.lastFly, crew: c.crew, ship: c.s })),
          walkers: walkers.map((w) => ({ name: w.name, body: w.frame.def.id, a: w.a })),
          ctrl: me ? walkers.indexOf(me) : -1,
          base, missing,
          nodes: nodes.map((n) => ({ t: n.t, body: n.body.def.id, vPost: n.vPost, dv: n.dv })),
          seen: system.bodies.filter((b) => b.def.hidden && !system.unseen.has(b)).map((b) => b.def.id),
        });
  const autosave = () => {
    if (leaving) return;
    const g = snapshot(tr('Automatisch'));
    if (!g) return;
    store.auto = g;
    persist();
  };
  let autoTimer = 30;
  /** the page is reloading into another system: nothing more is saved */
  let leaving = false;
  addEventListener('pagehide', () => running && !leaving && autosave());
  /**
   * back from one's own system to the standard system. The automatic save of the own system goes into
   * the named saves, so "Fortsetzen" does not lead straight back into it.
   */
  const backToStandard = () => {
    const auto = store.auto;
    if (auto?.system) {
      store.slots.unshift({ ...auto, name: `Automatisch · ${auto.system.name}` });
      store.auto = null;
      persist();
    }
    if (!saveOwnSystem(null)) {
      hud.toast(tr('Zurück ging nicht: der Browser-Speicher ist gesperrt'), true);
      return;
    }
    leaving = true;
    running = false;
    location.reload();
  };
  const bodyById = (id: string) => (id === system.sun.def.id ? system.sun : system.bodies.find((b) => b.def.id === id) ?? null);
  /** a target from its id (in a save): a body, station:<body>, ship:<name>, walker:<name> */
  const targetById = (id: string): Target | null => {
    const [kind, rest] = id.includes(':') ? [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)] : ['', id];
    if (kind === 'station') {
      const b = bodyById(rest);
      return b ? stationTarget(b, () => t) : null;
    }
    if (kind === 'ship') {
      const c = fleet.find((x) => x.name === rest);
      return c ? shipTarget(c) : null;
    }
    if (kind === 'walker') {
      const w = walkers.find((x) => x.name === rest);
      return w ? walkerTarget(w) : null;
    }
    const b = bodyById(rest);
    return b ? bodyTarget(b) : null;
  };
  /** puts the game into the state of a save; false if it could not */
  const applySave = (g: SaveGame): boolean => {
    school = null;
    schoolCard.hide();
    // a save from another world (another size or another system) is loaded after the reload that builds it
    if (!sameSystem(g.system ?? standardData(g.size), system.data)) {
      settings.planetSize = g.size;
      saveSettings(settings);
      saveOwnSystem(g.system && !isStandard(g.system) ? g.system : null);
      try {
        sessionStorage.setItem(PENDING, JSON.stringify(g));
      } catch {
        hud.toast(tr('Laden ging nicht: der Browser-Speicher ist gesperrt'), true);
        return false;
      }
      location.reload();
      return false;
    }
    const b = bodyById(g.body);
    if (!b) {
      hud.toast(tr('Laden ging nicht: unbekannter Himmelskörper im Spielstand'), true);
      return false;
    }
    if (wreck) chase.distance = wreck.distance;
    wreck = null;
    boom.stop();
    // the crafts of the save replace those of now
    for (const w of [...walkers]) dropWalker(w);
    for (const c of fleet) scene.remove(c.view.group);
    fleet.length = 0;
    cur = null;
    base.splice(0, base.length, ...(g.base ?? []));
    missing.splice(0, missing.length, ...(g.missing ?? []).map((m) => ({ ...m })));
    apStop();
    stopWarp();
    t = g.t;
    setTime(system, t);
    system.unseen = new Set(system.bodies.filter((x) => x.def.hidden && !(Array.isArray(g.seen) && g.seen.includes(x.def.id))));
    setFrame(b);
    // the ground may have changed since the save (a new look of the planet): a landed ship stands on the
    // new ground, and nothing starts inside it
    const settle = (s: ShipState, sb: Body) => {
      const up = s.pos.clone().normalize();
      if (s.mode === 'landed' || s.pos.length() < groundRadius(sb.def, toBody(sb.def, up))) {
        const l = landedOn(sb.def, specOf(s.kind), up, s.heading);
        // with the ground's own motion: at rest is turning with the body (since 0.6.21; zero made it slide)
        s.pos.copy(l.pos);
        s.rot.copy(l.rot);
        s.vel.copy(l.vel);
        s.spin.copy(l.spin);
        s.mode = 'landed';
        s.gearDown = true;
      }
      return s;
    };
    const sb = (g.shipBody && bodyById(g.shipBody)) || b;
    if (g.noShip) ship = spawnOnPad(home.body.def, FALKE);
    else {
      cur = addCraft(settle(restoreShip(g, spawnOnPad(home.body.def, specOf(kindOf(g.ship))), sb.def.spin ?? null), sb), sb, g.shipName ?? 'Falke', (g.crew ?? []).map((m) => ({ ...m })), g.lastFly);
      ship = cur.s;
    }
    for (const o of g.others ?? []) {
      const ob = bodyById(o.body);
      if (!ob) continue;
      addCraft(settle(restoreShip(g, spawnOnPad(home.body.def, specOf(kindOf(o.ship))), ob.def.spin ?? null, o.ship), ob), ob, o.name, o.crew.map((m) => ({ ...m })), o.lastFly);
    }
    (g.walkers ?? []).forEach((x, i) => {
      const wb = bodyById(x.body);
      if (!wb) return;
      const a = newAstronaut(new Vector3(), new Vector3(), new Quaternion());
      restoreWalker(x, a);
      // standing: on the ground (or what is under him) again; else he floats and lands by himself
      if (x.standing) standUp(a);
      const w = addWalker(a, wb, x.name);
      if (i === g.ctrl) control(w);
    });
    if (me) setFrame(me.frame);
    places.find((pl) => pl.body === curBody)?.terrain.prebuild(toBody(curBody.def, (astro ?? ship).pos));
    setTarget(g.target ? targetById(g.target) : null);
    navTarget = g.navTarget;
    lastFly = g.lastFly;
    nodes.length = 0;
    for (const n of g.nodes) {
      const nb = bodyById(n.body);
      if (nb) nodes.push({ t: n.t, body: nb, vPost: new Vector3().fromArray(n.vPost), dv: new Vector3().fromArray(n.dv) });
    }
    aligning = false;
    attMode = null;
    pred = null;
    acc = 0;
    autoTimer = 30;
    input.centerStick();
    input.releaseLatch();
    return true;
  };
  // the page starts in the language the player chose last (German at first)
  startLang(loadLang());
  applyPage();
  // ---------- the flight school (roadmap 3.8, stufen/flugschule.md) ----------
  const lessonsDone = loadDone();
  /** what the school changes in the base, to put it back when there was no game before */
  let schoolBase: { base: string[]; missing: typeof missing } | null = null;
  /** the crafts of the school are taken away */
  const clearSchool = () => {
    if (wreck) chase.distance = wreck.distance;
    wreck = null;
    boom.stop();
    for (const x of [...fleet, ...walkers]) recover(x);
    // a wreck is no longer in the fleet, but still the one flown
    control(null);
    cur = null;
    setTarget(null);
    nodes.length = 0;
  };
  const startLesson = (id: string) => {
    const lesson = LESSONS.find((l) => l.id === id);
    if (!lesson) return;
    const d = home.body.def, airTop = d.atmosphere?.top ?? 0;
    if (!school) {
      beforeSchool = snapshot('');
      schoolBase = { base: [...base], missing: [...missing] };
    }
    clearSchool();
    if (map.open) toggleMap();
    map.frame(home.body, d.radius * 5);
    // the same crew every time, also after a crash
    if (schoolBase) {
      base.splice(0, base.length, ...schoolBase.base);
      missing.splice(0, missing.length, ...schoolBase.missing);
    }
    school = new Run(lesson, { airTop, raise: d.radius * 0.3, orbit: airTop * 1.4,
      dv: 50 });
    const { craft } = launchCraft('pad', [newPilot().name]);
    if (lesson.start === 'air') {
      const s = craft.s;
      s.pos.setLength(s.pos.length() + 600);
      s.mode = 'hover';
      s.asleep = s.touching = s.gearDown = false;
      s.gearContact.fill(false);
    } else if (lesson.start === 'orbit') {
      // a round orbit well over the air, eastwards
      const s = craft.s, up = s.pos.clone().normalize(), r = d.radius + airTop * 1.6;
      const east = tangent(new Vector3().crossVectors(new Vector3(0, 1, 0), up), up);
      s.pos.copy(up).multiplyScalar(r);
      s.vel.copy(east).multiplyScalar(Math.sqrt(d.gm / r));
      basisQuat(up, up.clone().cross(east).normalize(), s.rot);
      s.spin.set(0, 0, 0);
      s.mode = 'flight';
      s.throttle = 0;
      s.nacelle = 0;
      s.asleep = s.touching = s.gearDown = false;
      s.gearContact.fill(false);
    }
    take(craft, true);
    if (lesson.aimHome) setTarget(stationTarget(home.body, () => t));
    // the lessons explain the navball, so it has to be there
    settings.showNavball = true;
    showDock();
    resume();
  };
  /** back to the game before the school, or to the start menu */
  const leaveSchool = () => {
    if (map.open) toggleMap();
    clearSchool();
    school = null;
    schoolCard.hide();
    running = false;
    input.unlock();
    if (schoolBase) {
      base.splice(0, base.length, ...schoolBase.base);
      missing.splice(0, missing.length, ...schoolBase.missing);
    }
    const g = beforeSchool;
    beforeSchool = null;
    schoolBase = null;
    started = g !== null && applySave(g);
    menu.show(started ? 'pause' : 'start');
  };
  // Ctrl+W (sink and forward) closes the tab, and no page can keep that key: at least the browser asks first
  addEventListener('beforeunload', (e) => {
    if (running && (cur || me)) e.preventDefault();
  });
  const schoolCard = new SchoolCard({ next: () => school?.next(), begin: () => school?.begin(), start: startLesson, leave: leaveSchool });
  const menu = new Menu(settings, input, applySettings, resume, {
    store: () => store,
    canSave: () => snapshot('') !== null,
    suggestName: () => `${curBody.def.name}, ${MODE_NAME(ship.mode)}`,
    save: (name) => {
      const g = snapshot(name);
      if (!g) return;
      store.slots.unshift(g);
      persist();
    },
    load: (g) => {
      if (applySave(g)) {
        resume();
        hud.toast(`Geladen: ${g.name}`);
      }
    },
    remove: (i) => {
      store.slots.splice(i, 1);
      persist();
    },
    add: (g) => {
      store.slots.unshift(g);
      persist();
    },
    system: () => ({ own: ownSystem, name: system.data.name, missing: ownSystem ? olderStandard(system.data)?.missing : undefined }),
    backToStandard: () => backToStandard(),
    school: () => ({ active: school !== null, isNew: lessonsDone.size === 0 && !store.auto }),
    leaveSchool: () => leaveSchool(),
    lessons: (back) => lessonList(lessonsDone, startLesson, back),
  }, () => center);
  const touch = new TouchControls(input, () => settings.bindings, () => {
    if (running) pause();
  }, renderer.domElement);
  // Esc: pause, or back from the settings, or resume
  addEventListener('keydown', (e) => {
    if (e.code !== 'Escape' || input.grab) return;
    if (running) pause();
    else if (menu.settingsOpen) menu.showSettings(false);
    else if (menu.open) resume();
  });
  // in mouse mode, Esc first releases the pointer; the browser eats that key press
  document.addEventListener('pointerlockchange', () => {
    if (!input.locked && running && mouseMode() && !map.open) pause();
  });
  addEventListener('resize', () => map.resize());
  const toggleMap = () => {
    map.toggle(target);
    if (map.open) {
      input.unlock();
      pred = null;
      predTimer = 0;
    } else if (mouseMode()) input.lock();
  };

  input.onLatch = (codes) => {
    hud.setLatched(codes.map(keyName));
    sound.beep('mode');
  };
  /** where the last loss happened: the nearest craft is looked for from there */
  const lossAt = { frame: home.body as Body, pos: new Vector3() };
  /** the ships someone can fly, and the astronauts outside */
  const controllable = (): (Craft | Walker)[] => [...fleet.filter((c) => c.crew.length > 0 || !c.spec.needsPilot), ...walkers];
  const nearestControllable = (): Craft | Walker | null => {
    const at = lossAt.frame.position.clone().add(lossAt.pos), p = new Vector3();
    let best: Craft | Walker | null = null, d = Infinity;
    for (const x of controllable()) {
      const dx = p.copy(x.frame.position).add('a' in x ? x.a.pos : x.s.pos).distanceTo(at);
      if (dx < d) {
        best = x;
        d = dx;
      }
    }
    return best;
  };
  /** a new round right away: the same type of ship where the last one started, with its crew if they are at
   *  the base (else the next one there, or someone new) */
  const retry = (crew: string[], site: Site, msg: string, kind: VehicleKind = 'falke') => {
    const spec = specOf(kind);
    const names = crew.filter((n) => base.includes(n)).slice(0, spec.seats);
    if (!names.length && spec.needsPilot) names.push(newPilot().name);
    const { craft, there } = launchCraft(site, names, kind);
    take(craft, true);
    resume();
    hud.toast(`${msg} · neue Runde: ${craft.name} ${tr(SITE_AT[site])} mit ${names.join(', ') || 'niemandem'}${there.length ? ` · geborgen: ${there.join(', ')}` : ''}`, true);
  };
  /** the ship flown or the astronaut is gone (destroyed, rescued, lost): a menu with three ways on, or
   *  straight a new round (settings) */
  const afterLoss = (title: string, msg: string, crew: string[], site: Site, kind: VehicleKind = 'falke') => {
    if (wreck) chase.distance = wreck.distance;
    wreck = null;
    boom.stop();
    apStop();
    stopWarp();
    nodes.length = 0;
    aligning = false;
    attMode = null;
    input.centerStick();
    input.releaseLatch();
    if (school) {
      startLesson(school.lesson.id);
      return hud.toast(tr('Macht nichts · die Lektion beginnt von vorn'), true);
    }
    if (settings.autoRetry) return retry(crew, site, msg, kind);
    running = false;
    autosave();
    input.unlock();
    const near = nearestControllable();
    menu.showLost({
      title,
      text: msg,
      nearest: near ? `${near.name} (${'a' in near ? tr('zu Fuß') : near.crew.map((m) => m.name).join(', ') || tr('ohne Mannschaft')})` : null,
      retry: kind === 'falke' ? (site === 'runway' ? tr('Neue Runde mit dem Falken auf der Startbahn') : tr('Neue Runde mit dem Falken')) : tf('Neue Runde: {kind} {site}', { kind: specOf(kind).name, site: tr(SITE_AT[site]) }),
      onNearest: () => {
        if (!near || !(fleet.includes(near as Craft) || walkers.includes(near as Walker))) return menu.showCenter(true);
        take(near);
        resume();
      },
      onCenter: () => menu.showCenter(true),
      onRetry: () => retry(crew, site, title, kind),
    });
  };
  /** the wreck has burnt out: the ship is gone */
  const endWreck = () => {
    const c = cur!, msg = wreck!.msg;
    scene.remove(c.view.group);
    if (fleet.includes(c)) fleet.splice(fleet.indexOf(c), 1);
    cur = null;
    afterLoss('Zerstört', msg, [], c.site ?? 'pad', c.spec.kind);
  };
  /** the emergency call: someone has to make it (from an empty ship nobody can). Whoever made it is
   *  brought home to the base, the ship is recovered */
  const callRescue = () => {
    if (wreck) return;
    if (!me && !piloted()) return hud.toast(cur ? tf('Mission beenden: niemand an Bord von {name}', { name: cur.name }) : tr('Mission beenden: niemand an Bord'), true);
    const x = me ?? cur!;
    lossAt.frame = x.frame;
    lossAt.pos.copy('a' in x ? x.a.pos : x.s.pos);
    const names = 'a' in x ? [x.name] : x.crew.map((m) => m.name);
    const site = 'a' in x ? 'pad' : x.site ?? 'pad';
    const kind = 'a' in x ? 'falke' : x.spec.kind;
    recover(x);
    afterLoss(tr('Mission beendet'), `${names.join(', ')} ${names.length > 1 ? tr('sind') : tr('ist')} ${tr('zurück in der Basis')}${'a' in x ? '' : tf(' · {name} geborgen', { name: x.name })}`, names, site, kind);
  };
  const CAUSE: Record<string, string> = { water: tr(' aufs Wasser'), lava: tr(' in die Lava') };
  const onEvent = (e: ShipEvent) => {
    switch (e.type) {
      case 'hit':
        apStop();
        stopWarp();
        sound.impact(Math.max(e.speed, 6));
        sound.beep('warn');
        hud.toast(
          e.cause === 'sun' ? tf('Verbrannt an der Sonne · Hülle {h}/3', { h: e.hull })
            : e.cause === 'lava' && e.speed < 1 ? tf('Die Lava verbrennt die Hülle · {h}/3', { h: e.hull })
            : tf('{what}, {v} m/s · Hülle {h}/3', { what: e.cause === 'water' ? tr('Hart aufs Wasser') : e.cause === 'lava' ? tr('Hart in die Lava') : tr('Zusammenstoß'), v: e.speed.toFixed(1), h: e.hull }),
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
      case 'empty':
        sound.beep('warn');
        hud.toast(tr('Tank leer · lande auf Grünhafen, dann „Mission beenden“'), true);
        break;
      case 'destroyed': {
        sound.explosion();
        apStop();
        stopWarp();
        const r = ship.pos.length();
        boomFrame = curBody;
        boomPos.copy(ship.pos);
        boom.start(up.copy(ship.pos).normalize(), ship.vel, planet.gm / (r * r));
        lossAt.frame = curBody;
        lossAt.pos.copy(ship.pos);
        cur!.view.group.visible = false;
        const gone = lost(cur!);
        // step back from the blast
        const distance = chase.distance;
        chase.distance = Math.max(distance, 55);
        wreck = {
          distance,
          timer: 1.6,
          msg: `${cur!.name} ${e.cause === 'sun' ? tr('in der Sonne verglüht')
            : e.cause === 'lava' && e.speed < 1 ? tr('in der Lava verbrannt')
            : tf('zerstört ({v} m/s{cause})', { v: e.speed.toFixed(0), cause: CAUSE[e.cause] ? tr(CAUSE[e.cause]) : '' })}`,
        };
        wreck.msg += gone;
        break;
      }
      case 'mode':
        if (e.mode !== 'landed') {
          if (e.mode !== 'full') lastFly = e.mode;
          sound.beep('mode');
          hud.toast(MODE_NAME(e.mode));
        }
        break;
      case 'landed': {
        sound.beep('land');
        const dist = angDist(toBody(planet, ship.pos).normalize(), planet.pad, planet.radius);
        const onPad = dist < planet.padRadius;
        if (onPad && planet.station) hud.toast(ship.fuel < curSpec().fuelMass ? tf('Gelandet an der Landestation von {name} · Tank wird gefüllt', { name: planet.name }) : tf('Gelandet an der Landestation von {name}', { name: planet.name }));
        else if (onPad && ship.hull < HULL_MAX) {
          ship.hull = HULL_MAX;
          hud.toast(tr('Gelandet am Landeplatz · Hülle repariert'));
        } else if (onPad) hud.toast(tr('Gelandet am Landeplatz'));
        else if (planet.padRadius === 0 && dist < 20) hud.toast(tf('Gelandet an der Landestelle von {name}', { name: planet.name }));
        else hud.toast(curBody === home.body ? tr('Gelandet') : tf('Gelandet auf {name}', { name: planet.name }));
        break;
      }
    }
  };

  /** why the time warp cannot run now, or null */
  const noWarp = (): string | null => {
    if (astro) {
      // the astronaut as a craft of his own: standing still he is at rest like a landed ship (turning with
      // the ground, or with the landed ship he stands on); floating free without the jetpack he coasts
      if (astro.pose === 'stand') {
        if (!atRest(astro)) return tr('Erst ruhig stehen');
        const on = astro.standsOn;
        if (on && !fleet.some((c) => c.s === on && c.s.mode === 'landed')) return tr('Auf etwas, das sich bewegt, nur Physik-Zeitraffer');
        return null;
      }
      if (!floating(astro)) return tr('Erst ruhig stehen oder frei schweben');
      if (astro.thrust.lengthSq() > 0.01) return tr('Kein Zeitraffer mit dem Jetpack');
    } else {
      if (ap) return tr('Kein Zeitraffer mit Autopilot');
      if (ship.mode === 'landed') return ship.asleep ? null : tr('Erst ganz zur Ruhe kommen');
      if (ship.mode === 'hover') return tr('Kein Zeitraffer im Schweben · erst in den Flug');
      if (ship.mode === 'flight' && ship.throttle !== 0) return tf('Kein Zeitraffer mit Schub · {key}: Schub auf null', { key: keyName(settings.bindings.throttleCut) });
    }
    const alt = (astro ?? ship).pos.length() - planet.radius - (planet.seaLevel ?? 0);
    if (!planet.star && planet.atmosphere && alt < planet.atmosphere.top) return tr('Kein Zeitraffer in der Atmosphäre');
    if (alt < planet.radius * 0.1) return tr('Zu nah am Boden für Zeitraffer');
    return null;
  };
  // Two kinds, as in KSP: below 5× the physics runs more steps per frame (with thrust, in the air,
  // near the ground); from 5× on the ship coasts on its path (no thrust, out of the air).
  const changeWarp = (d: number) => {
    if (d < 0 && !warp) {
      if (phys > 1) {
        phys--;
        hud.toast(phys > 1 ? tf('Zeitraffer {v}× · Physik', { v: phys }) : tr('Zeitraffer aus'));
      }
      return;
    }
    if (d > 0 && !warp) {
      const why = noWarp();
      if (phys < PHYS_MAX && (why || phys > 1)) {
        phys++;
        return hud.toast(`Zeitraffer ${phys}× · Physik`);
      }
      if (why) return hud.toast(tf('Physik-Zeitraffer höchstens {max}× · {why}', { max: PHYS_MAX, why: tr(why) }), true);
      phys = 1;
    } else if (d > 0) {
      const why = noWarp();
      if (why) return hud.toast(why, true);
    }
    const next = clamp(warp + d, 0, WARP.length - 1);
    if (next !== warp) hud.toast(next ? tf('Zeitraffer {v}×', { v: WARP[next] }) : tr('Zeitraffer aus'));
    warp = next;
  };
  const qSpin = new Quaternion();
  /** an astronaut standing turns with the ground (like a landed ship), and so does where he looks */
  const turnWith = (w: Walker, dt: number) => {
    const sp = w.frame.def.spin;
    carry(w.frame.def, w.a, dt);
    if (sp) w.a.aim.premultiply(qSpin.setFromAxisAngle(sp.axis, sp.rate * dt));
  };
  /** one frame of time warp: planets and ship move on their paths */
  const warpStep = (dt: number) => {
    let dtw = dt * WARP[warp];
    const a = pred?.approach;
    let atApproach = false;
    // only a real encounter is worth stopping for, not every pass on a closed orbit
    if (target && a && a.dist < target.near && a.t > t + 1 && a.t - t <= dtw) {
      dtw = a.t - t;
      atApproach = true;
    }
    // stop 10 s before the next burn starts
    let atNode = false;
    const nx = astro ? undefined : nodes[0];
    if (nx && nx.dv.length() > 0.1) {
      const startAt = nx.t - nx.dv.length() / (curSpec().mainAccel * lightness(curSpec(), ship.fuel)) / 2 - 10;
      if (t < startAt && t + dtw >= startAt) {
        dtw = startAt - t;
        atNode = true;
      }
    }
    // the other ships on their paths (those at rest stay where they are)
    const t0 = t;
    for (const c of fleet) {
      // the flown ship moves below with the view; with the astronaut out, every ship moves on its own
      if ((c === cur && !astro) || c.s.mode === 'landed') continue;
      c.frame = coast(system, c.frame, c.s.pos, c.s.vel, t0, dtw).body;
      c.s.spin.set(0, 0, 0);
    }
    // the astronauts nobody controls: standing they turn with the ground, else they coast like the ships
    for (const w of walkers) {
      if (w === me) continue;
      if (w.a.pose === 'stand') turnWith(w, dtw);
      else {
        w.frame = coast(system, w.frame, w.a.pos, w.a.vel, t0, dtw).body;
        w.a.spin.set(0, 0, 0);
      }
    }
    setTime(system, t0);
    if (astro && astro.pose === 'stand') {
      // at rest: he turns with the ground like a landed ship (and so does the landed ship he may stand on)
      t += dtw;
      setTime(system, t);
      turnWith(me!, dtw);
    } else if (astro) {
      // the astronaut on his path (he is only allowed into the warp floating, out of the air)
      const res = coast(system, curBody, astro.pos, astro.vel, t, dtw);
      t = res.t;
      astro.spin.set(0, 0, 0);
      if (res.switched.length) {
        const old = curBody;
        me!.frame = res.switched.at(-1)!;
        setFrame(me!.frame);
        frameToast(old, curBody);
        warp = 0;
        pred = null;
        predTimer = 0;
      }
      if (res.stop) stopWarp(res.stop === 'atmosphere' ? tf('Zeitraffer aus · Atmosphäre von {name}', { name: planet.name }) : tf('Zeitraffer aus · nah am Boden von {name}', { name: planet.name }));
    } else if (ship.mode === 'landed') {
      t += dtw;
      setTime(system, t);
    } else {
      const res = coast(system, curBody, ship.pos, ship.vel, t, dtw);
      t = res.t;
      ship.spin.set(0, 0, 0);
      ship.altitude = ship.pos.length() - surfaceRadius(planet, toBody(planet, up.copy(ship.pos).normalize(), up));
      if (res.switched.length) {
        const old = curBody;
        // the flown ship changes its frame with the view; else it is drawn relative to the old body, far away
        const nf = res.switched.at(-1)!;
        if (cur) cur.frame = nf;
        setFrame(nf);
        frameToast(old, curBody);
        ship.altitude = ship.pos.length() - surfaceRadius(planet, toBody(planet, up.copy(ship.pos).normalize(), up));
        warp = 0;
        pred = null;
        predTimer = 0;
      }
      if (res.stop) stopWarp(res.stop === 'atmosphere' ? tf('Zeitraffer aus · Atmosphäre von {name}', { name: planet.name }) : tf('Zeitraffer aus · nah am Boden von {name}', { name: planet.name }));
    }
    // those at rest turn with their body's ground
    for (const c of fleet) if (c.s.mode === 'landed') carry(c.frame.def, c.s, t - t0, [c.s.heading]);
    if (atApproach && warp && target) stopWarp(tf('Zeitraffer aus · nächste Annäherung an {name}', { name: target.name }));
    if (atNode && warp) stopWarp(tr('Zeitraffer aus · Manöver in 10 s'));
  };
  /** a body (other than the target) on the straight line from the ship to the target, or null */
  const inTheWay = (tg: Target): Body | null => {
    const shipH = curBody.position.clone().add(ship.pos);
    const line = tg.position.clone().sub(shipH);
    const len = line.length();
    line.divideScalar(len);
    for (const bd of [system.sun, ...system.bodies]) {
      if (bd === tg.body) continue;
      const c = bd.position.clone().sub(shipH);
      const along = c.dot(line);
      if (along < 0 || along > len) continue;
      // the solid body with its mountains; air only slows the ship down
      const clear = bd.def.radius * 1.1 + (bd.def.seaLevel ?? 0);
      if (c.addScaledVector(line, -along).length() < clear) return bd;
    }
    return null;
  };
  /** the ship flown has someone at the controls (or needs nobody) */
  const piloted = () => !!cur && (cur.crew.length > 0 || !cur.spec.needsPilot);
  /** another ship becomes cur (the one flown, or last flown); the maneuver nodes stay with their ship */
  const setCur = (c: Craft) => {
    if (cur && fleet.includes(cur)) {
      cur.nodes = [...nodes];
      cur.lastFly = lastFly;
    }
    cur = c;
    ship = c.s;
    lastFly = c.lastFly;
    nodes.length = 0;
    nodes.push(...(c.nodes ?? []));
  };
  /** to a craft: fly a ship, or walk as an astronaut outside */
  const take = (next: Craft | Walker, quiet = false) => {
    apStop();
    stopWarp();
    aligning = false;
    attMode = null;
    input.releaseLatch();
    pred = null;
    predTimer = 0;
    if ('a' in next) {
      control(next);
      setFrame(next.frame);
      if (!quiet) hud.toast(`${next.name} · ${tr('zu Fuß')}${next.frame === curBody ? '' : tf(' auf {name}', { name: next.frame.def.name })}`);
    } else {
      control(null);
      setCur(next);
      setFrame(next.frame);
      if (!quiet) hud.toast(`${next.name} · ${piloted() ? next.crew.map((m) => m.name).join(', ') : tr('kein Pilot an Bord: steuern geht erst, wenn jemand einsteigt')}`, !piloted());
    }
    places.find((pl) => pl.body === curBody)?.terrain.prebuild(toBody(curBody.def, (astro ?? ship).pos));
    // one cannot aim for oneself
    if (target && target.id === (me ? `walker:${me.name}` : `ship:${cur?.name}`)) setTarget(null);
  };
  /** to the previous or next craft: the ships, then the astronauts outside */
  const switchCraft = (dir: number) => {
    if (wreck) return;
    const all: (Craft | Walker)[] = [...fleet, ...walkers];
    const at = all.indexOf((me ?? cur)!);
    if (all.length < 2 && at >= 0) return hud.toast(tr('Nur ein Flugkörper unterwegs'), true);
    if (!all.length) return;
    take(all[(at + dir + all.length) % all.length]);
  };
  const toggleAutopilot = () => {
    if (!piloted()) return hud.toast(tr('Autopilot: kein Pilot an Bord'), true);
    if (ap) return apStop(tr('Autopilot aus'));
    if (hold) return apStop(tr('Kurs halten aus'));
    if (!target) {
      const atm = planet.atmosphere;
      const inAir = atm && ship.pos.length() - planet.radius < atm.top;
      if (!inAir) return hud.toast(tr('Autopilot: erst ein Ziel wählen'), true);
      if (ship.mode === 'landed') return hud.toast(tr('Kurs halten: erst abheben'), true);
      // through the air: over the turning ground, with the air
      const airVel = surfaceVel(planet, ship.pos, ship.vel);
      if (airVel.length() < 40) return hud.toast(tr('Kurs halten: erst schneller fliegen (über 40 m/s)'), true);
      hold = new CourseHold(ship.pos, airVel, ship.rot);
      ship.throttle = 0;
      input.centerStick();
      input.releaseLatch();
      return hud.toast(tf('Kurs halten · {v} m/s · Höhe {h} m', { v: Math.round(airVel.length()), h: Math.round(ship.pos.length() - planet.radius - (planet.seaLevel ?? 0)) }));
    }
    if (ship.mode === 'landed') return hud.toast(tr('Autopilot: erst abheben'), true);
    // it flies straight through space: not to something on the ground
    if (!target.body && target.resting()) return hud.toast(`Autopilot: ${target.name} ist am Boden · dorthin selbst fliegen`, true);
    const block = inTheWay(target);
    if (block) return hud.toast(`Autopilot: ${block.def.name} ist im Weg`, true);
    stopWarp();
    ap = new Autopilot();
    ship.throttle = 0;
    input.centerStick();
    input.releaseLatch();
    hud.toast(tf('Autopilot: Kurs auf {name}', { name: target.name }));
  };
  // ---------- getting out and in ----------
  /** where the astronaut stands up next to the ship: on the ground beside it, or floating beside it */
  const besideShip = (jet: number): Astronaut | string => {
    const shipUp = ship.pos.clone().normalize();
    const left = new Vector3(1, 0, 0).applyQuaternion(ship.rot);
    const fwd = tangent(new Vector3(0, 0, 1).applyQuaternion(ship.rot), shipUp);
    if (ship.mode !== 'landed' || planet.star) {
      const a = newAstronaut(ship.pos.clone().addScaledVector(left, 5), ship.vel, ship.rot);
      a.jet = jet;
      return a;
    }
    tangent(left, shipUp);
    for (const side of [1, -1]) {
      const dir = shipUp.clone().addScaledVector(left, (side * 7) / ship.pos.length()).normalize();
      const gr = groundRadius(planet, toBody(planet, dir));
      if (planet.seaLevel !== null && gr < seaRadius(planet) - 0.5) continue;
      const a = newAstronaut(dir.clone().multiplyScalar(gr), ship.vel, basisQuat(dir, tangent(fwd.clone(), dir), new Quaternion()));
      standUp(a);
      a.jet = jet;
      return a;
    }
    return tr('Aussteigen: ringsum nur Wasser');
  };
  const getOut = () => {
    const b = settings.bindings;
    if (wreck) return;
    const seaAlt = ship.pos.length() - planet.radius - (planet.seaLevel ?? 0);
    if (ship.mode !== 'landed') {
      if (!planet.star && airDensity(planet, seaAlt) > 0) return hud.toast(tr('Aussteigen: nur gelandet oder im All (ohne Luft)'), true);
      if (ship.mode === 'hover') return hud.toast(`Aussteigen: nicht im Schweben · erst landen oder ${keyName(b.toggleFlight)} Flug`, true);
    }
    const m = cur?.crew[0];
    if (!cur || !m) return hud.toast(tr('Aussteigen: niemand an Bord'), true);
    const a = besideShip(m.jet);
    if (typeof a === 'string') return hud.toast(a, true);
    cur.crew.shift();
    control(addWalker(a, curBody, m.name));
    apStop();
    stopWarp();
    aligning = false;
    attMode = null;
    input.releaseLatch();
    sound.beep('mode');
    hud.toast(tf('{name} ausgestiegen · {key} am Schiff steigt wieder ein', { name: m.name, key: keyName(b.board) }));
  };
  /** the ship nearest to the astronaut (in his frame) and how far it is */
  const nearestCraft = (): { c: Craft | null; d: number } => {
    let best: Craft | null = null, d = Infinity;
    if (!astro) return { c: null, d };
    for (const c of fleet) {
      if (c.frame !== curBody) continue;
      const dc = astro.pos.distanceTo(c.s.pos);
      if (dc < d) {
        best = c;
        d = dc;
      }
    }
    return { c: best, d };
  };
  const getIn = () => {
    if (!astro) return;
    const near = nearestCraft();
    if (!near.c) return hud.toast(tr('Einsteigen: kein Schiff in der Nähe'), true);
    if (near.d > ASTRONAUT.reach) return hud.toast(tf('Einsteigen: näher ans Schiff ({d} m)', { d: near.d.toFixed(0) }), true);
    if (near.c.crew.length >= near.c.spec.seats) return hud.toast(tf('Einsteigen: {name} ist voll ({n} {seats})', { name: near.c.name, n: near.c.spec.seats, seats: near.c.spec.seats === 1 ? tr('Platz') : tr('Plätze') }), true);
    // into that one: it becomes the ship flown
    const into = near.c;
    setCur(into);
    // the jetpack is filled up from the ship's tank
    const w = me!;
    const need = ASTRONAUT.jetDv - w.a.jet;
    if (settings.limitedFuel) {
      const take = Math.min(need * PACK_FUEL, ship.fuel);
      ship.fuel -= take;
      w.a.jet += take / PACK_FUEL;
    } else w.a.jet = ASTRONAUT.jetDv;
    const full = w.a.jet >= ASTRONAUT.jetDv - 0.5;
    aboard(w, into);
    sound.beep('mode');
    hud.toast(tf('{w} in {into} eingestiegen · {state}', { w: w.name, into: into.name, state: full ? tr('Jetpack aufgefüllt') : tr('Tank leer, Jetpack nicht voll') }));
  };
  const onFoot = (e: FootEvent) => {
    if (!astro) return;
    switch (e.type) {
      case 'landed':
        sound.touch(e.speed);
        break;
      case 'fell':
        sound.impact(Math.max(2, e.speed));
        break;
      case 'empty':
        sound.beep('warn');
        hud.toast(tr('Jetpack leer · im Schiff wird er aufgefüllt'), true);
        break;
      case 'lost': {
        const w = me!;
        const why = e.cause === 'sun' ? tr('Zu nah an der Sonne') : e.cause === 'lava' ? tr('In die Lava gestiegen') : tr('Ins Wasser gefallen');
        if (!cur) {
          // no ship to go back to: home to the base
          lossAt.frame = w.frame;
          lossAt.pos.copy(w.a.pos);
          recover(w);
          afterLoss(tr('Verloren'), tf('{name}: {why} · zurück in der Basis', { name: w.name, why: tr(why) }), [w.name], 'pad');
          return;
        }
        const back = cur.frame === curBody ? besideShip(w.a.jet) : 'far';
        if (typeof back === 'string') {
          aboard(w);
          setFrame(cur.frame);
        } else w.a = astro = back;
        sound.beep('warn');
        hud.toast(e.cause === 'sun' ? tr('Zu nah an der Sonne · zurück am Schiff') : e.cause === 'lava' ? tr('In die Lava gestiegen · zurück am Schiff') : tr('Ins Wasser gefallen · zurück am Schiff'), true);
        break;
      }
    }
  };
  const readFoot = (jump: boolean) => {
    const k = (a: Action) => (input.isDown(settings.bindings[a]) ? 1 : 0);
    footIn.move.set(k('aRight') - k('aLeft'), k('aUp') - k('aDown'), k('aFwd') - k('aBack'));
    if (touchMode()) {
      // the left stick walks (and flies the jetpack sideways and forward)
      const l = touch.left;
      footIn.move.x = clamp(footIn.move.x + l.x, -1, 1);
      footIn.move.z = clamp(footIn.move.z - l.y, -1, 1);
    }
    footIn.turn = k('aTurnRight') - k('aTurnLeft');
    footIn.jump = jump;
  };

  /** 0..1, how hard a ship's engines push (for the flames and the sound) */
  const engineLevel = (s: ShipState) => (s.mode === 'landed' ? 0 : Math.min(1, s.engine + (s.mode === 'hover' ? 0.12 : 0)));
  /** what a ship's model shows: swivel, flames of the engines and of the small thrusters */
  const rcsView = new Vector3(), turnView = new Vector3(), viewVel = new Vector3(), viewFwd = new Vector3();
  const viewInput = (s: ShipState, p = planet, spec = curSpec(), steer = 0) => {
    const k = lightness(spec, s.fuel);
    if (spec.rcsAccel > 0) rcsView.copy(s.rcs).divideScalar(spec.rcsAccel * k);
    else rcsView.set(0, 0, 0);
    turnView.copy(s.rcsTurn).divide(spec.controlAccel);
    const alt = s.pos.length() - p.radius - (p.seaLevel ?? 0);
    // the slow vehicles: how fast the wheels turn (forward over the ground) and where the front wheels point
    const speed = !isFalkeClass(spec.kind) && s.touching
      ? surfaceVel(p, s.pos, s.vel, viewVel).dot(viewFwd.set(0, 0, 1).applyQuaternion(s.rot)) : 0;
    return {
      nacelle: s.nacelle, level: engineLevel(s), gear: s.gearDown || s.mode === 'landed', rcs: rcsView, turn: turnView, flaps: s.flaps,
      air: s.airShare, mach: machOf(p, alt, s.vel.length()), noFire: noFire(p), speed, steer,
    };
  };
  /** what happens to a ship nobody flies (or the one the astronaut left) */
  const onCraftEvent = (c: Craft, e: ShipEvent) => {
    const d = c.frame === curBody ? c.s.pos.distanceTo(astro?.pos ?? ship.pos) : Infinity;
    // what another craft does reaches the ear through the air: fainter and later with distance, nothing
    // without air (13.11, 8.12.2026)
    const alt = c.s.pos.length() - c.frame.def.radius - (c.frame.def.seaLevel ?? 0);
    const hear = remoteAt(d, soundSpeed(c.frame.def, alt));
    if (e.type === 'bump') sound.impact(e.speed, hear.delay, hear.gain);
    if (e.type === 'hit' && d < 2000) hud.toast(tf('{name} beschädigt · Hülle {h}/3', { name: c.name, h: e.hull }), true);
    if (e.type !== 'destroyed') return;
    if (hear.gain > 0.01) {
      sound.explosion(hear.delay, hear.gain);
      const r = c.s.pos.length();
      boomFrame = c.frame;
      boomPos.copy(c.s.pos);
      boom.start(c.s.pos.clone().normalize(), c.s.vel, c.frame.def.gm / (r * r));
    }
    hud.toast(`${tf('{name} zerstört', { name: c.name })}${lost(c)}`, true);
    scene.remove(c.view.group);
    fleet.splice(fleet.indexOf(c), 1);
    // the ship last flown (he is outside): he has none now
    if (c === cur) cur = null;
  };
  /** one step for every ship nobody flies (skip: the one flown), each in its own frame, and their bumps */
  const stepFleet = (skip: Craft | null) => {
    const opts = { infiniteFuel: !settings.limitedFuel || school !== null, time };
    for (const c of [...fleet]) {
      if (c === skip) continue;
      craftSun.radius = system.sun.def.radius;
      craftSun.center.copy(c.frame.position).negate();
      const ev = step(c.s, idle, c.frame.def, c.spec, DT, [craftSun], opts);
      const nx = switchFrame(system, c.frame, c.s.pos, c.s.vel);
      if (nx) c.frame = nx;
      for (const e of ev) onCraftEvent(c, e);
    }
    for (let i = 0; i < fleet.length; i++) {
      for (let j = i + 1; j < fleet.length; j++) {
        const a = fleet[i], bb = fleet[j];
        if (a.frame !== bb.frame) continue;
        const evA: ShipEvent[] = [], evB: ShipEvent[] = [];
        shipContacts(a.s, a.spec, evA, bb.s, bb.spec, evB);
        for (const [c, ev] of [[a, evA], [bb, evB]] as [Craft, ShipEvent[]][]) {
          for (const e of ev) {
            if (c === cur && !astro) onEvent(e);
            else onCraftEvent(c, e);
          }
        }
      }
    }
  };
  /** one step for every astronaut nobody controls, each in his own frame: he stands, or floats and lands */
  const stepWalkers = (all = false) => {
    for (const w of [...walkers]) {
      if (w === me && !all) continue;
      const solids = fleet.filter((c) => c.frame === w.frame && c.s.pos.distanceToSquared(w.a.pos) < 80 * 80).map((c) => shipSolid(c.s, c.spec, true));
      for (const e of stepAstronaut(w.a, noIn, w.frame.def, DT, { infiniteFuel: !settings.limitedFuel, solids })) {
        if (e.type !== 'lost') continue;
        // fished out: back aboard the ship last flown, or at the base without one
        const back = cur ? tf('an Bord von {name}', { name: cur.name }) : tr('in der Basis');
        aboard(w);
        hud.toast(tf('{name} {what} · zurück {back}', { name: w.name, what: e.cause === 'sun' ? tr('kam der Sonne zu nah') : e.cause === 'lava' ? tr('stieg in die Lava') : tr('fiel ins Wasser'), back }), true);
      }
      if (!walkers.includes(w)) continue;
      const nx = switchFrame(system, w.frame, w.a.pos, w.a.vel);
      if (nx) w.frame = nx;
    }
  };
  const noIn = noFootInput();
  /** the throttle from the left touch stick in flight: up raises the level, down lowers it */
  const touchThrottle = () => (!touchMode() ? 0 : touch.left.y < -0.5 ? 1 : touch.left.y > 0.5 ? -1 : 0);
  /** the missing come back to the base after a while (if the settings let them) */
  const returnMissing = () => {
    if (!settings.missingReturn) return;
    for (const m of [...missing]) {
      if (m.back > t) continue;
      missing.splice(missing.indexOf(m), 1);
      base.push(m.name);
      hud.toast(`${m.name} ist wieder da · wartet in der Basis`);
    }
  };
  /** developer panel: another Falke next to the player, to try several ships */
  const addShip = (): string => {
    const f = astro ?? ship;
    const fUp = f.pos.clone().normalize();
    const side = tangent(new Vector3(1, 0, 0).applyQuaternion(f.rot), fUp);
    const fwd = tangent(new Vector3(0, 0, 1).applyQuaternion(f.rot), fUp);
    const grounded = astro ? astro.onGround : ship.mode === 'landed';
    let s: ShipState;
    if (grounded && !planet.star) s = landedOn(planet, FALKE, fUp.clone().addScaledVector(side, 25 / f.pos.length()), fwd);
    else {
      s = spawnOnPad(home.body.def, FALKE);
      s.pos.copy(f.pos).addScaledVector(side, 25);
      s.vel.copy(f.vel);
      s.rot.copy(f.rot);
      s.mode = 'flight';
      s.asleep = false;
      s.gearContact.fill(false);
      s.gearDown = false;
    }
    const v = buildFalke();
    scene.add(v.group);
    const name = `Falke ${fleet.length + 1}`;
    // empty: someone has to get over and in
    fleet.push({ s, frame: curBody, view: v, spec: FALKE, lastFly: 'hover', name, crew: [] });
    return tf('{name} (leer) steht 25 m links von dir{tail} · aussteigen, hinüber, {key} steigt ein', { name, tail: grounded ? '' : tr(' und fliegt mit deinem Tempo'), key: keyName(settings.bindings.board) });
  };

  /** a new Falke (or another vehicle) at the start of the runway at home, looking along it */
  const onRunway = (spec: ShipSpec = FALKE): ShipState => {
    const p = home.body.def, rw = p.runway!;
    const s = spawnOnPad(p, spec);
    const c = toFixed(p, rw.center), al = toFixed(p, rw.along);
    const d = c.clone().addScaledVector(al, -Math.tan((rw.length / 2 - 30) / p.radius)).normalize();
    const r = s.pos.length() - p.padTop + rw.top;
    s.pos.copy(d).multiplyScalar(r);
    const fwd = al.clone().addScaledVector(d, -al.dot(d)).normalize();
    basisQuat(d, fwd, s.rot);
    s.heading.copy(fwd);
    return s;
  };

  // ---------- the space center: new ships, recovery, the crew ----------
  /** where a new ship starts at home */
  const siteState = (site: Site, spec: ShipSpec = FALKE): ShipState => {
    const p = home.body.def, f = p.fields;
    if (site === 'runway' && p.runway) return onRunway(spec);
    if ((site === 'parking' || site === 'balloon') && f) {
      const d = site === 'parking' ? f.parking : f.balloon;
      return spawnAt(p, spec, new Vector3(d.x, d.y, d.z), new Vector3(f.along.x, f.along.y, f.along.z));
    }
    return spawnOnPad(p, spec);
  };
  /** where each vehicle may start (11.12.2026): the Falke on the runway (the default for aircraft, 19.12.2026) or the pad, the car on the parking lot,
   *  the balloon on its field, the early plane on the runway; without those sites the pad */
  const sitesOf = (kind: VehicleKind): Site[] => {
    const p = home.body.def;
    const want: Site[] = isFalkeClass(kind) ? ['runway', 'pad'] : kind === 'auto' ? ['parking', 'runway'] : kind === 'ballon' ? ['balloon'] : ['runway'];
    const ok = want.filter((x) => (x === 'runway' ? !!p.runway : x === 'parking' || x === 'balloon' ? !!p.fields : true));
    return ok.length ? ok : ['pad'];
  };
  /** what stands on a start site (it is recovered when a new ship starts there) */
  const SITE_CLEAR = 40;
  const onSite = (site: Site): (Craft | Walker)[] => {
    const at = siteState(site).pos;
    const clear = site === 'parking' || site === 'balloon' ? 15 : SITE_CLEAR;
    return [
      ...fleet.filter((c) => c.frame === home.body && c.s.pos.distanceTo(at) < clear),
      ...walkers.filter((w) => w.frame === home.body && w.a.pos.distanceTo(at) < clear),
    ];
  };
  /** at rest on Grünhafen: it can be recovered (like in KSP) */
  const recoverable = (x: Craft | Walker) =>
    x.frame === home.body && ('a' in x ? x.a.pose === 'stand' : x.s.mode === 'landed');
  /** recovered: the crew goes back to the base, the craft is gone. Was it the one controlled, nothing is now */
  const recover = (x: Craft | Walker) => {
    const ctrl = x === (me ?? cur);
    if ('a' in x) {
      base.push(x.name);
      dropWalker(x);
    } else {
      base.push(...x.crew.map((m) => m.name));
      scene.remove(x.view.group);
      fleet.splice(fleet.indexOf(x), 1);
      if (x === cur) cur = null;
    }
    if (target && !target.alive()) setTarget(null);
    if (ctrl) {
      control(null);
      cur = null;
      apStop();
      stopWarp();
    }
  };
  /** a new Falke on a start site at home, with these astronauts (taken from the base); what stood there is
   *  recovered first */
  const launchCraft = (site: Site, names: string[], kind: VehicleKind = 'falke'): { craft: Craft; there: string[] } => {
    for (const n of names) if (base.includes(n)) base.splice(base.indexOf(n), 1);
    const there = onSite(site);
    const thereNames = there.map((x) => x.name);
    for (const x of there) recover(x);
    const spec = specOf(kind);
    // the car and the plane start rolling, the balloon rests until the burner lifts it
    const fly: FlyMode = kind === 'auto' || kind === 'flieger' ? 'flight' : 'hover';
    const c = addCraft(siteState(site, spec), home.body, shipName(kind), names.map((name) => ({ name, jet: ASTRONAUT.jetDv })), fly, site);
    return { craft: c, there: thereNames };
  };
  /** a free name for a new ship: Falke, Falke 2, … (Rumpler, Ballon, Libelle for the slow vehicles) */
  const shipName = (kind: VehicleKind = 'falke') => {
    const used = new Set(fleet.map((c) => c.name)), n = specOf(kind).name;
    if (!used.has(n)) return n;
    let i = 2;
    while (used.has(`${n} ${i}`)) i++;
    return `${n} ${i}`;
  };
  const whereIs = (x: Craft | Walker) => {
    const b = x.frame.def.name;
    if (x.frame === system.sun) return tr('auf der Bahn um die Sonne');
    if ('a' in x) return x.a.pose === 'stand' ? tf('steht auf {b}', { b }) : x.a.pose === 'air' ? tf('fliegt bei {b}', { b }) : tf('bei {b}', { b });
    return x.s.mode === 'landed' ? tf('gelandet auf {b}', { b }) : tf('fliegt bei {b}', { b });
  };
  const center: CenterApi = {
    busy: () => (wreck ? tr('Gerade wird ein zerstörtes Schiff geborgen · erst danach geht es hier weiter') : null),
    crafts: () => [...fleet, ...walkers].map((x) => {
      const isShip = !('a' in x);
      return {
        id: isShip ? `ship:${x.name}` : `walker:${x.name}`,
        name: x.name,
        ship: isShip,
        crew: isShip ? (x as Craft).crew.map((m) => m.name) : [],
        where: whereIs(x),
        controlled: x === me || (!me && x === cur),
        recover: recoverable(x) ? null : x.frame === home.body ? (isShip ? tr('erst landen') : tr('erst stehen')) : tr('nur auf Grünhafen'),
      };
    }),
    base: () => [...base],
    missing: () => missing.map((m) => ({ name: m.name, hours: settings.missingReturn ? Math.max(0, (m.back - t) / 3600) : null })),
    vehicles: (Object.keys(VEHICLES) as VehicleKind[]).map((kind) => {
      const v = VEHICLES[kind];
      return { kind, name: v.name, seats: v.seats, needsPilot: v.needsPilot, sites: sitesOf(kind) };
    }),
    onSite: (site) => onSite(site).map((x) => x.name),
    hire: () => {
      const n = freeName();
      base.push(n);
      return n;
    },
    launch: (kind, site, names) => {
      if (wreck) return;
      const spec = specOf(kind);
      const crew = names.filter((n) => base.includes(n)).slice(0, spec.seats);
      if (spec.needsPilot && !crew.length) return;
      const { craft, there } = launchCraft(site, crew, kind);
      take(craft, true);
      resume();
      hud.toast(`${craft.name} ${tr(SITE_AT[site])} · ${crew.join(', ') || tr('ohne Mannschaft')}${there.length ? ` · geborgen: ${there.join(', ')}` : ''}`);
    },
    go: (id) => {
      if (wreck) return;
      const x = [...fleet, ...walkers].find((y) => ('a' in y ? `walker:${y.name}` : `ship:${y.name}`) === id);
      if (!x) return;
      take(x);
      resume();
    },
    recover: (id) => {
      if (wreck) return;
      const x = [...fleet, ...walkers].find((y) => ('a' in y ? `walker:${y.name}` : `ship:${y.name}`) === id);
      if (!x || !recoverable(x)) return;
      recover(x);
      autosave();
    },
  };

  const footHint = () => {
    const b = settings.bindings, n = (a: Action) => keyName(b[a]);
    return `${n('aFwd')}${n('aLeft')}${n('aBack')}${n('aRight')} ${tr('gehen')} · ${n('aJump')} ${tr('springen')} · ${n('aUp')}/${n('aDown')} ${tr('Jetpack')} · ${n('aTurnLeft')}/${n('aTurnRight')} ${tr('drehen')} · ${mouseMode() ? tr('Maus') : tr('Ziehen')} ${tr('schauen')} · ${n('board')} ${tf('einsteigen (bis {r} m am Schiff)', { r: ASTRONAUT.reach })} · ${n('cameraMode')} ${tr('1./3. Person')} · ${n('map')} ${tr('Karte')}`;
  };

  /** T in flight: the planet nearest to the middle of the view becomes the target */
  const pickTarget = () => {
    const fwd = camera.getWorldDirection(new Vector3());
    let best: Body | null = null, bestScore = 0.1;
    for (const bd of system.bodies) {
      if (system.unseen.has(bd)) continue;
      const rel = bd.position.clone().sub(curBody.position).sub(ship.pos).sub(camera.position);
      const dist = rel.length();
      const score = rel.angleTo(fwd) - Math.asin(Math.min(1, bd.def.radius / dist));
      if (score < bestScore) {
        best = bd;
        bestScore = score;
      }
    }
    if (!best) return hud.toast(tr('Kein Planet in der Bildmitte'));
    if (best && best === target?.body) {
      setTarget(null);
      hud.toast(tr('Ziel aufgehoben'));
    } else {
      setTarget(bodyTarget(best));
      hud.toast(tf('Ziel: {name}', { name: best.def.name }));
    }
  };

  $('menuVersion').textContent = tf('Version {v}', { v: VERSION_LONG });
  // draw everything once while loading, hidden and out of view too: shaders are compiled and the graphics
  // driver sets up its states now, not the first time something shows up in flight (a stall of 0.2 s)
  const warm: [Object3D, boolean, boolean][] = [];
  scene.traverse((o) => {
    warm.push([o, o.visible, o.frustumCulled]);
    o.visible = true;
    o.frustumCulled = false;
  });
  composer.render();
  for (const [o, v, f] of warm) {
    o.visible = v;
    o.frustumCulled = f;
  }
  loading.classList.add('hidden');
  // tests and the measurement start right away: the first Falke with Juri on the pad
  if (autostart) take(launchCraft('pad', [FIRST_PILOT]).craft, true);
  const pending = sessionStorage.getItem(PENDING);
  sessionStorage.removeItem(PENDING);
  let loadedPending = false;
  if (pending) {
    try {
      started = true;
      loadedPending = applySave(parseSave(pending));
      if (loadedPending) hud.toast(tr('Spielstand geladen · Weiter drücken'));
    } catch {
      started = autostart;
    }
  }
  if (loadedPending) {
    running = false;
    menu.show('pause');
  } else if (!autostart) menu.show('start');
  if (ownFailed) hud.toast(tr('Das eigene Sternsystem ließ sich nicht bauen · zurück zum Standard-System'), true);

  // ---------- developer panel ----------
  const dev = new DevPanel({
    current: () => system.data,
    apply: (d) => {
      // the standard system itself is not an own system (else it would miss whatever the standard gains later)
      if (!d || isStandard(d)) return backToStandard();
      if (!saveOwnSystem(d)) {
        hud.toast(tr('Anwenden ging nicht: der Browser-Speicher ist gesperrt'), true);
        return;
      }
      location.reload();
    },
    closed: () => {
      if (started) resume();
      else menu.show('start');
    },
    addShip,
  }, loadLocks());
  addEventListener('keydown', (e) => {
    if (!settings.devPanel || e.repeat || normalizeCode(e.code) !== settings.bindings.devPanel) return;
    e.preventDefault();
    if (dev.isOpen) {
      dev.close();
      return;
    }
    if (running) {
      running = false;
      autosave();
    }
    input.unlock();
    menu.hide();
    dev.open();
  });

  // ---------- loop ----------
  const up = new Vector3(), camPos = new Vector3(), sunDir = new Vector3(), relV = new Vector3();
  /** the namer mode: where the craft is seen from the sun, and how often bodies are checked for it */
  const seenPos = new Vector3();
  let seenTimer = 0;
  /** sound in the heavy air (8.12.2026): the last Mach number of every ship, for the boom at Mach 1 */
  const lastMach = new Map<string, number>();
  const boomAt = new Vector3(), listenPos = new Vector3();
  /** noise of other craft, rebuilt every frame (13.11) */
  const remoteVoices: { gain: number; muffle: number; pan: number }[] = [];
  const camRight = new Vector3(), remoteDir = new Vector3(), windTmp = new Vector3(), windNose = new Vector3(), airTmp = new Vector3(), airTmp2 = new Vector3();
  /** the speed through the air, m/s: over the turning ground, minus the wind (ShipState.airVel is vs the world frame) */
  const camVel = new Vector3();
  const airSpeedOf = (p: Body['def'], s: ShipState) => surfaceVel(p, s.pos, s.vel, airTmp).sub(airTmp2.copy(s.vel).sub(s.airVel)).length();
  const targetInfo: TargetInfo = { name: '', rel: new Vector3(), dist: 0, closing: 0, side: 0, relVel: new Vector3(), approach: '' };
  const navVel = new Vector3();
  const overGround = new Vector3(), northV = new Vector3();
  const mapInfo = $('mapInfo');
  // the map's box sits just above the panel at the bottom left, whose height changes (jetpack bar, long
  // status lines); watched instead of read each frame, which would force a layout
  const hShip = $('hShip');
  new ResizeObserver(() => { mapInfo.style.bottom = `${18 + hShip.offsetHeight + 10}px`; }).observe(hShip);
  const controls = noControls();
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    time += dt;
    const b = settings.bindings;
    const stick = mouseMode() && input.locked && !astro ? input.stick : null;
    // touch: the controls for what is controlled; on foot the right stick looks around
    touch.show(touchMode() && running && !wreck);
    touch.setContext(map.open ? 'map' : astro ? 'foot' : cur ? ship.mode : 'none');
    if (touchMode() && astro && running && !map.open) input.addLook(touch.right.x * 600 * dt, touch.right.y * 600 * dt);
    input.mouseLook = astro !== null;

    if (running && wreck) {
      // the wreck: nothing moves but the explosion, the camera can still look around
      const lk = input.look();
      chase.look(lk.dx * LOOK, lk.dy * LOOK);
      const quick = input.took(b.quickLoad) && store.quick;
      input.clearPresses();
      acc = 0;
      wreck.timer -= dt;
      if (quick) {
        if (applySave(quick)) hud.toast(tr('Schnellspeicher geladen'));
      } else if (wreck.timer <= 0) endWreck();
    } else if (running) {
      // the namer mode: coming inside a body's sphere of influence makes it known (checked a few times a second)
      if (settings.naming) {
        seenTimer -= dt;
        if (seenTimer <= 0) {
          seenTimer = 0.25;
          seenPos.copy(astro ? astro.pos : ship.pos).add(curBody.position);
          let news: Body | null = null;
          for (const bb of system.bodies) {
            if (naming.seen.includes(bb.def.id)) continue;
            if (seenPos.distanceToSquared(bb.position) < bb.def.soi * bb.def.soi) {
              markSeen(naming, bb.def.id);
              news = bb;
            }
          }
          if (news) {
            saveNaming(naming);
            hud.toast(tf('{kind} in Reichweite · in der Karte „Name“ geben', { kind: news.def.kind ? tr(news.def.kind) : tr('Ein Körper') }), true);
            map.refresh();
          }
        }
      }
      const lk = input.look();
      if (input.took(b.map)) toggleMap();
      if (map.open) {
        map.look(lk.dx * LOOK, lk.dy * LOOK);
        map.zoom(input.takeWheel());
        if (input.took(b.mapNext)) map.nextFocus(target);
        if (input.took(b.target) && map.focus && map.focus !== system.sun) {
          setTarget(target?.body === map.focus ? null : bodyTarget(map.focus));
          map.setFocus(map.focus, target);
        }
      } else {
        if (astro) {
          look(astro, lk.dx * LOOK, lk.dy * LOOK);
          foot.zoom(input.takeWheel());
        } else {
          chase.look(lk.dx * LOOK, lk.dy * LOOK);
          chase.zoom(input.takeWheel());
        }
        if (input.took(b.target)) pickTarget();
      }
      if (input.took(b.board)) {
        if (astro) getIn();
        else getOut();
      }
      if (input.took(b.prevCraft)) switchCraft(-1);
      if (input.took(b.nextCraft)) switchCraft(1);
      if (input.took(b.toggleNavball)) toggleNavball();
      if (input.took(b.toggleHints)) toggleHints();
      if (input.took(b.notebookWrite)) notebookWrite();
      if (input.took(b.notebookRead)) notebookRead();
      if (input.took(b.altRef)) hud.toggleAltRef();
      if (input.took(b.autopilot)) {
        if (astro) hud.toast(tr('Zu Fuß kein Autopilot'), true);
        else toggleAutopilot();
      }
      // in the school the enter key goes on, whatever else it does
      if (school && schoolCard.canEnter && input.took('Enter')) {
        input.took(b.alignNode);
        schoolCard.enter();
      } else if (input.took(b.alignNode)) {
        if (astro) hud.toast(tr('Zu Fuß: erst einsteigen'), true);
        else if (aligning) {
          aligning = false;
          attMode = null;
          hud.toast(tr('Ausrichten aus'));
        } else if (!nodes.length) hud.toast(tr('Ausrichten: erst in der Karte einen Manöverknoten setzen (Klick auf die Bahn, dann „Manöverknoten erstellen“)'), true);
        else if (ship.mode === 'landed' || ship.mode === 'hover') hud.toast(tr('Ausrichten: nur im Flug oder in Ganzkontrolle'), true);
        else {
          apStop();
          attMode = null;
          aligning = true;
          hud.toast(tr('Ausrichten aufs Manöver · Schub gibst du selbst'));
        }
      }
      if (input.took(b.navRef)) {
        if (!target) hud.toast(tr('Navball: erst ein Ziel wählen'));
        else {
          navTarget = !navTarget;
          hud.toast(navTarget ? tf('Navball relativ zu {name}', { name: target.name }) : tf('Navball: Bahn um {name}', { name: curBody.def.name }));
        }
      }
      if (input.took(b.matchTarget) && !target) hud.toast(tr('Abgleich: erst ein Ziel wählen'));
      if (input.took(b.warpUp)) changeWarp(1);
      if (input.took(b.warpDown)) changeWarp(-1);
      if (input.took(b.quickSave)) {
        const g = snapshot(tr('Schnellspeicher'));
        if (g) {
          store.quick = g;
          persist();
          hud.toast(tf('Schnell gespeichert · {key} lädt', { key: keyName(b.quickLoad) }));
        }
      }
      if (input.took(b.quickLoad)) {
        if (store.quick) {
          if (applySave(store.quick)) hud.toast(tr('Schnellspeicher geladen'));
        } else hud.toast(tf('Noch nichts schnell gespeichert ({key})', { key: keyName(b.quickSave) }));
      }
      returnMissing();
      autoTimer -= dt;
      if (autoTimer <= 0) {
        autoTimer = 30;
        autosave();
      }
      if (input.took(b.centerStick)) input.centerStick();
      if (input.took(b.cameraMode)) {
        if (astro) {
          settings.footView = foot.toggle();
          hud.toast(tf('Ansicht: {name}', { name: tr(FOOT_VIEW_NAME[settings.footView]) }));
        } else {
          settings.cameraMode = chase.cycle();
          hud.toast(tf('Kamera: {name}', { name: CAMERA_NAME(settings.cameraMode) }));
        }
        saveSettings(settings);
      }
      // on foot Space jumps; the ship's mode keys do nothing (and are not kept for later)
      const jump = astro ? input.took(b.aJump) : false;
      const flightKey = input.took(b.toggleFlight), fullKey = input.took(b.toggleFull);
      // the throttle keys of this frame: Y and N count once, held keys every step
      const thFull = input.took(b.throttleFull), thCut = input.took(b.throttleCut);
      const kindNow = curSpec().kind ?? 'falke';
      // the car and the plane: a throttle key on the ground sets them rolling (flight mode on the wheels)
      const rollKey = !astro && (kindNow === 'auto' || kindNow === 'flieger') && ship.mode === 'landed'
        && (input.isDown(b.fThrust) || thFull || touchThrottle() > 0);
      const request = astro ? null : rollKey ? 'flight' : modeRequest(ship.mode, flightKey, fullKey, lastFly);
      const throttleKeys = () => ship.mode === 'flight' && (input.isDown(b.fThrust) || input.isDown(b.fReverse) || thFull || thCut || touchThrottle() !== 0);
      // touching the controls takes over from the autopilot; a set throttle alone does not
      const pilotInput = () =>
        controls.move.lengthSq() > 0 || throttleKeys() || controls.match || input.isDown(b.matchTarget);
      if (warp && astro) {
        // walking, a jump or the jetpack ends the time warp; turning is fine
        readFoot(jump);
        if (footIn.move.lengthSq() > 0 || jump) stopWarp(astro.pose === 'stand' ? tr('Zeitraffer aus · zu Fuß unterwegs') : tr('Zeitraffer aus · Jetpack'));
      } else if (warp) {
        // any thrust ends the time warp (turning is fine)
        readControls(ship.mode, (c) => input.isDown(c), b, stick, settings.invertStick, controls, settings.invertStickX, touchMode() ? touch : null);
        if (pilotInput() || request || (ship.mode === 'flight' && ship.throttle !== 0)) stopWarp(tr('Zeitraffer aus · Schub'));
      }
      if (school?.paused) {
        // the player reads the card: nothing moves
        warp = 0;
        phys = 1;
        acc = 0;
      } else if (warp) {
        warpStep(dt);
        acc = 0;
      } else acc += dt * phys;
      let first = true;
      while (acc >= DT && !wreck) {
        if (astro) {
          readFoot(first && jump);
          first = false;
          // the ships near him are solid (their triangles): he bumps into them and can stand on them;
          // so are the small rocks of the belt, with the shape they are drawn with, turning as they are drawn
          const solids = fleet.filter((c) => c.frame === curBody && c.s.pos.distanceToSquared(astro!.pos) < 80 * 80).map((c) => shipSolid(c.s, c.spec, true));
          for (const f of fields) {
            for (const r of f.near(up.copy(curBody.position).add(astro.pos), t, 30, rocks)) {
              solids.push({
                state: { pos: r.pos.sub(curBody.position), vel: r.vel.sub(curBody.velocity), rot: r.rot, spin: r.spin },
                mass: 1e9, inertia: new Vector3(1, 1, 1), boxes: [], fixed: false, mesh: r.mesh, ball: r.radius * 0.68,
              });
            }
          }
          for (const e of stepAstronaut(astro, footIn, planet, DT, { infiniteFuel: !settings.limitedFuel, solids })) onFoot(e);
          stepFleet(null);
          stepWalkers();
          t += DT;
          setTime(system, t);
          checkFrame();
          acc -= DT;
          continue;
        }
        readControls(ship.mode, (c) => input.isDown(c), b, stick, settings.invertStick, controls, settings.invertStickX, touchMode() ? touch : null);
        if (ship.mode === 'flight' || (first && rollKey)) {
          const th = stepThrottle({ level: ship.throttle, held: throttleHeld },
            { up: input.isDown(b.fThrust) || touchThrottle() > 0, down: input.isDown(b.fReverse) || touchThrottle() < 0, full: first && thFull, cut: first && thCut }, DT);
          ship.throttle = th.level;
          throttleHeld = th.held;
          controls.throttle = ship.throttle;
        } else ship.throttle = 0;
        controls.request = first ? request : null;
        if (aligning) {
          if (controls.turn.lengthSq() > 0 || !nodes.length || ship.mode === 'hover' || ship.mode === 'landed') {
            aligning = false;
            attMode = null;
            hud.toast(tr('Ausrichten aus'));
          } else if (nodeLeft.lengthSq() > 1e-4) controls.aim = nodeDir;
        }
        if (attMode) {
          if (controls.turn.lengthSq() > 0 || ship.mode === 'hover' || ship.mode === 'landed' || !(attMode === 'target' || attMode === 'antitarget' ? target : true)) {
            attMode = null;
            refreshAtt();
            hud.toast(tr('Automatik aus'));
          } else if (attitude(attMode, attDir)) controls.aim = attDir;
        }
        if ((ap || hold) && (pilotInput() || controls.turn.lengthSq() > 0 || controls.request))
          apStop(tf('{what} aus · Steuerung übernommen', { what: ap ? tr('Autopilot') : tr('Kurs halten') }));
        if (hold) {
          // the heading turns with the ground, the speed is the one through the air
          if (planet.spin && turning(planet, ship.pos)) hold.heading.applyAxisAngle(planet.spin.axis, planet.spin.rate * DT);
          hold.step(ship.pos, surfaceVel(planet, ship.pos, ship.vel, overGround), DT, controls);
          if (ship.mode !== 'flight') controls.request = 'flight';
        }
        first = false;
        if (target && input.isDown(b.matchTarget)) {
          controls.match = true;
          controls.matchVel.copy(target.velocity).sub(curBody.velocity);
        }
        // while burning it looks ahead; gliding it does not (that is the point)
        const block = ap && target && ap.phase === 'burn' ? inTheWay(target) : null;
        if (block) apStop(tf('Autopilot aus · {name} ist im Weg', { name: block.def.name }));
        if (ap && target) {
          apView.rel.copy(target.position).sub(curBody.position).sub(ship.pos);
          apView.relVel.copy(ship.vel).add(curBody.velocity).sub(target.velocity);
          apView.stop = stopDist(target);
          apView.forward.set(0, 0, 1).applyQuaternion(ship.rot);
          if (ap.step(apView, curSpec(), controls) === 'arrived') {
            const los = apView.rel.clone().normalize();
            const side = apView.relVel.clone().addScaledVector(los, -apView.relVel.dot(los)).length();
            apStop();
            hud.toast(tf('Angekommen bei {name} · seitlich {s} m/s · {key} gleicht ab', { name: target.name, s: side.toFixed(1), key: keyName(b.matchTarget) }));
          } else if (ship.mode !== 'flight') controls.request = 'flight';
        }
        obstacles[0].center.copy(curBody.position).negate();
        obstacles.length = 1;
        for (const f of fields) {
          for (const r of f.near(up.copy(curBody.position).add(ship.pos), t, 300 * k, rocks)) {
            obstacles.push({ center: r.pos.sub(curBody.position), radius: r.radius, hot: false, vel: r.vel.sub(curBody.velocity) });
          }
        }
        // without a pilot nothing steers: the ship lies or flies as it is
        for (const e of step(ship, piloted() ? controls : idle, planet, curSpec(), DT, obstacles, { infiniteFuel: !settings.limitedFuel || school !== null, time })) onEvent(e);
        stepFleet(cur);
        stepWalkers();
        // filling up: landed on a pad with a tank (home or a landing station), a full tank in about 15 s
        const full = curSpec().fuelMass;
        if (ship.mode === 'landed' && planet.refuel && ship.fuel < full
          && angDist(toBody(planet, ship.pos).normalize(), planet.pad, planet.radius) < planet.padRadius) {
          ship.fuel = Math.min(full, ship.fuel + (full / 15) * DT);
          if (ship.fuel === full) hud.toast('Vollgetankt');
        }
        t += DT;
        setTime(system, t);
        checkFrame();
        acc -= DT;
      }
    } else if (started && menu.centerOpen) {
      // in the space center the time goes on (as in KSP): every craft flies on by itself, the one controlled too
      input.clearPresses();
      input.takeWheel();
      acc += dt;
      while (acc >= DT) {
        stepFleet(null);
        stepWalkers(true);
        t += DT;
        setTime(system, t);
        acc -= DT;
      }
      const f = me ? me.frame : cur?.frame;
      if (f && f !== curBody) setFrame(f);
      returnMissing();
      menu.centerTick();
    } else {
      input.clearPresses();
      input.takeWheel();
      acc = 0;
    }

    // ---------- draw relative to the ship ----------
    // the render origin is the one the camera follows: the ship, or the astronaut while he is out
    const fPos = astro ? astro.pos : ship.pos, fVel = astro ? astro.vel : ship.vel;
    helio.copy(curBody.position).add(fPos);
    world.position.copy(helio).negate();
    sunDir.copy(helio).negate().normalize();
    boom.group.position.copy(boomFrame.position).add(boomPos).sub(helio);
    for (const c of fleet) {
      c.view.group.position.copy(c.frame.position).add(c.s.pos).sub(helio);
      c.view.group.quaternion.copy(c.s.rot);
      if (c !== cur) c.view.update(dt, time, viewInput(c.s, c.frame.def, c.spec));
    }
    for (const w of walkers) {
      w.view.group.visible = w !== me || foot.view === 'third';
      w.view.group.position.copy(w.frame.position).add(w.a.pos).sub(helio);
      w.view.group.quaternion.copy(w.a.rot);
      w.view.update(w.a.thrust.length() / ASTRONAUT.jetAccel, time);
    }
    for (const f of fields) f.update(t, helio);
    for (const { disk, body } of disks) disk.update(body.position, up.copy(body.position).negate());
    const engine = engineLevel(ship);
    btnRcs.classList.toggle('on', ship.rcsOn);
    btnMission.hidden = !(cur && !astro && !wreck && ship.mode === 'landed' && planet === home.body.def);
    boom.update(running ? dt : 0);
    cur?.view.update(dt, time, viewInput(ship, planet, curSpec(), piloted() ? controls.turn.y : 0));
    if (astro) foot.update(camera, astro, planet, obstacles);
    else chase.update(camera, ship, planet, dt, input.looking, obstacles);
    camPos.copy(helio).add(camera.position);
    // over the ground, as fast as it goes by on the screen (with the time warp)
    const groundSpeed = astro ? 0 : surfaceVel(planet, ship.pos, ship.vel, camVel).length() * WARP[warp] * phys;
    for (const pl of places) {
      pl.group.position.copy(pl.body.position);
      if (pl.body.def.spin) pl.group.quaternion.copy(pl.body.def.spin.q);
      pl.terrain.update(toBody(pl.body.def, up.copy(camPos).sub(pl.body.position), up), pl.body === curBody ? 4 : 0.7, pl.body === curBody ? groundSpeed : 0);
      pl.rim?.setFade(1);
      pl.rim?.setSun(up.copy(pl.body.position).negate().normalize());
      pl.update(time);
    }

    up.copy(fPos).normalize();
    const seaAlt = fPos.length() - planet.radius - (planet.seaLevel ?? 0);
    const atm = planet.atmosphere;
    const air = atm ? 1 - smooth(atm.top * 0.12, atm.top * 0.85, seaAlt) : 0;
    const day = smooth(-0.25, 0.3, up.dot(sunDir));
    sky.set(up, sunDir, air, day);
    if (atm) curPlace()?.rim?.setFade(smooth(atm.top * 0.23, atm.top, seaAlt));
    // from higher up the trees only flicker as single pixels
    if (home.forest) home.forest.visible = curBody === home.body && seaAlt < 1800 * (home.body.def.land ?? k);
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

    const c = ship.rcsTurn;
    // the air sounds different on every body (13.12): pitch = its speed of sound over Gruenhafen (144 m/s at 20 °C)
    const airPitch = planet.atmosphere ? soundSpeed(planet, Math.max(0, seaAlt)) / SOUND_GROUND : 1;
    sound.setAir(airPitch > 0.01 ? airPitch : 1);
    sound.update(
      running && astro
        ? { engine: 0, rcs: astro.thrust.length() / ASTRONAUT.jetAccel, airSpeed: surfaceVel(planet, astro.pos, astro.vel, overGround).length(), air: airDensity(planet, seaAlt), scrape: 0 }
        : running
        ? {
            engine,
            rcs: curSpec().rcsAccel > 0 ? Math.abs(c.x) / curSpec().controlAccel.x + Math.abs(c.y) / curSpec().controlAccel.y + Math.abs(c.z) / curSpec().controlAccel.z + ship.rcs.length() / curSpec().rcsAccel : 0,
            airSpeed: airSpeedOf(planet, ship),
            air: airDensity(planet, seaAlt),
            scrape: ship.scrape,
          }
        : { engine: 0, rcs: 0, airSpeed: 0, air: 0, scrape: 0 },
    );
    // a craft as target may be gone: destroyed, or an astronaut got in
    if (target && !target.alive()) {
      hud.toast(`Ziel ${target.name} gibt es nicht mehr`);
      setTarget(null);
    }
    // target: direction, distance to its surface, closing speed (relative to the sun frame)
    let tInfo: TargetInfo | null = null;
    if (target) {
      targetInfo.name = target.name;
      targetInfo.rel.copy(target.position).sub(helio);
      targetInfo.dist = Math.max(0, targetInfo.rel.length() - target.radius);
      relV.copy(fVel).add(curBody.velocity).sub(target.velocity);
      targetInfo.closing = relV.dot(up.copy(targetInfo.rel).normalize());
      targetInfo.side = relV.clone().addScaledVector(up, -targetInfo.closing).length();
      targetInfo.relVel.copy(relV);
      const a = pred?.approach;
      // the closest point is now when the ship moves away
      targetInfo.approach = a ? `${fmtDist(Math.max(0, a.dist - target.radius))} ${a.t - t < 1 ? tr('jetzt · entfernt sich') : tf('in {t}', { t: fmtTime(a.t - t) })}` : '';
      tInfo = targetInfo;
    }
    const hint = map.open
      ? tf('Ziehen drehen · Rad zoomen · {next} nächster Körper · {target} oder Klick auf Namen: Ziel · {down} {up} Zeit · {map} zurück', { next: keyName(b.mapNext), target: keyName(b.target), down: keyName(b.warpDown), up: keyName(b.warpUp), map: keyName(b.map) })
      : ap || hold ? tf('{what} · {key} aus · jede Steuerung übernimmt · {map} Karte', { what: ap ? tr('Autopilot') : tr('Kurs halten'), key: keyName(b.autopilot), map: keyName(b.map) })
      : astro ? footHint()
      : hintFor(ship.mode, b, stick !== null, keyName, curSpec().kind);
    // navball and velocity markers: relative to the current body, or to the target when switched to it
    // near a turning body over its ground (as in KSP: "surface"), further out along the orbit
    const navToTarget = navTarget && target !== null;
    const navGround = !navToTarget && turning(planet, fPos);
    if (navToTarget) navVel.copy(fVel).add(curBody.velocity).sub(target!.velocity);
    else if (navGround) surfaceVel(planet, fPos, fVel, navVel);
    else navVel.copy(fVel);
    // the next maneuver node: what is left to burn and when to start
    let nodeMsg = '';
    let nodeMark: Vector3 | null = null;
    let nodeSeen: View['node'] = null;
    const nx = nodes[0];
    if (nx && ship.mode !== 'landed') {
      const planned = pred?.nodes.find((i) => i.node === nx);
      const left = burnLeft(nx, curBody, ship.pos, ship.vel, t, nodeLeft) ?? (planned ? nodeLeft.copy(planned.burn) : null);
      if (left) {
        const dvl = left.length(), burnT = dvl / (Math.max(1e-3, curSpec().mainAccel) * lightness(curSpec(), ship.fuel)), start = nx.t - burnT / 2 - t;
        nodeMark = dvl > 0.05 ? nodeDir.copy(left).normalize() : null;
        nodeMsg = start > 0
          ? tf('Manöver: Zündung in {t} · Δv {dv} m/s · {b} s', { t: fmtTime(start), dv: dvl.toFixed(1), b: burnT.toFixed(1) })
          : tf('Manöver: jetzt brennen · noch {dv} m/s', { dv: dvl.toFixed(1) });
        nodeSeen = { start, pro: nx.dv.x, side: Math.hypot(nx.dv.y, nx.dv.z), left: dvl, off: nodeMark ? windNose.set(0, 0, 1).applyQuaternion(ship.rot).angleTo(nodeDir) * (180 / Math.PI) : 180 };
        nodeMsg += nx.t > t ? tf(' · Knoten in {t}', { t: fmtTime(nx.t - t) }) : '';
        // done: hardly anything left, around the node's time (a node with no burn set is just a marker)
        if (nx.dv.length() > 0.1 && dvl < 0.15 && t > nx.t - burnT - 30) {
          nodes.shift();
          aligning = false;
          attMode = null;
          predTimer = 0;
          hud.toast(`${tr('Manöver ausgeführt')}${nodes.length ? tf(' · nächstes in {t}', { t: fmtTime(nodes[0].t - t) }) : ''}`);
        }
      } else nodeMsg = tf('Manöver bei {name} in {t}', { name: nx.body.def.name, t: fmtTime(nx.t - t) });
    }
    // felt acceleration (a G-meter): Δv/Δt minus gravity. Not across a change of frame or craft, and 0 in the
    // time warp on rails, where nothing pushes. Standing on the ground it shows the gravity.
    const craft = astro ?? ship;
    if (warp) feel.value = 0;
    else if (feel.body === curBody && feel.craft === craft && t - feel.t > 1e-4) {
      const r2 = fPos.lengthSq(), gm = curBody.def.gm;
      feel.a.copy(fVel).sub(feel.vel).divideScalar(t - feel.t).addScaledVector(fPos, gm / (r2 * Math.sqrt(r2)));
      feel.value = feel.a.length();
    }
    if (t !== feel.t || feel.body !== curBody || feel.craft !== craft) {
      feel.body = curBody;
      feel.craft = craft;
      feel.t = t;
      feel.vel.copy(fVel);
    }
    const thrustShare = astro ? astro.thrust.length() / ASTRONAUT.jetAccel
      : ship.thrust.length() / (Math.max(1e-3, ship.mode === 'flight' ? curSpec().mainAccel : curSpec().hoverAccel || curSpec().mainAccel || 1) * lightness(curSpec(), ship.fuel));
    if (settings.showNavball) navball.update({
      vUp: fVel.dot(fPos.clone().normalize()),
      thrust: thrustShare,
      acc: feel.value,
      node: nodeMark,
      rot: astro ? astro.rot : ship.rot,
      pos: fPos,
      vel: navVel,
      toTarget: tInfo ? tInfo.rel : null,
      targetMode: navToTarget,
      label: navToTarget ? tf('Ziel {name}', { name: target!.name }) : `${navGround ? tr('Boden') : tr('Bahn')} ${curBody.def.name}`,
      north: northOf(planet, northV),
    });
    const stall = ship.stalled && air > 0.05 && ship.mode === 'flight' && !ship.touching && surfaceVel(planet, ship.pos, ship.vel, overGround).length() > 15;
    // the wind the ship feels (13.11): the speed over the ground is vel, the speed through the air airVel
    const windSpeed = windTmp.copy(ship.vel).sub(ship.airVel).length();
    // where it blows from, seen from the nose (headwind, from the side), and how thick the air is and how hard it presses
    let windText = '';
    if (!astro && windSpeed > 0.5) {
      const fwd = windNose.set(0, 0, 1).applyQuaternion(ship.rot);
      const head = -windTmp.dot(fwd), side = windTmp.clone().addScaledVector(fwd, -windTmp.dot(fwd)).length();
      windText = tf('Wind {v} m/s · {dir} {h} · seitlich {s}', { v: windSpeed.toFixed(0), dir: head >= 0 ? tr('Gegenwind') : tr('Rückenwind'), h: Math.abs(head).toFixed(0), s: side.toFixed(0) });
    }
    const rhoKg = planet.atmosphere?.p0 ? seaDensity(planet) * airDensity(planet, ship.pos.length() - planet.radius - (planet.seaLevel ?? 0)) : 0;
    const qPa = 0.5 * rhoKg * airSpeedOf(planet, ship) ** 2;
    const airText = !astro && rhoKg > 0.05 ? `${tr('Luft')} ${rhoKg < 10 ? rhoKg.toFixed(1) : rhoKg.toFixed(0)} kg/m³${qPa > 200 ? tf(' · Staudruck {p} kPa', { p: (qPa / 1000).toFixed(1) }) : ''}` : '';
    // the temperature of the air the ship is in (9.12.2026, plan 13.12)
    const shipAlt = ship.pos.length() - planet.radius - (planet.seaLevel ?? 0);
    const airT = planet.atmosphere && shipAlt <= planet.atmosphere.top ? airTemperature(planet, Math.max(0, shipAlt), (Math.asin(Math.max(-1, Math.min(1, ship.pos.clone().normalize().y))) * 180) / Math.PI) : null;
    const shipDist = astro ? nearestCraft().d : 0;
    hud.setStatus([
      astro && shipDist === Infinity ? tr('Kein Schiff in der Nähe') : astro ? `${tr('Schiff')} ${shipDist < 10000 ? `${shipDist.toFixed(0)} m` : `${(shipDist / 1000).toFixed(1)} km`}${shipDist <= ASTRONAUT.reach ? tf(' · {key} einsteigen', { key: keyName(b.board) }) : ''}` : '',
      ap && target ? tf('Autopilot → {name} · {phase}', { name: target.name, phase: tr(PHASE[ap.phase]) }) : '',
      hold ? tr('Kurs halten') : '',
      warp ? tf('Zeitraffer {v}×', { v: WARP[warp] }) : phys > 1 ? tf('Zeitraffer {v}× · Physik', { v: phys }) : '',
      stall ? tr('Strömungsabriss') : '',
      windText,
      airText,
      !astro && airT !== null ? `${(airT - 273.15).toFixed(0)} °C` : '',
      aligning ? tr('Ausrichten aufs Manöver') : '',
      nodeMsg,
    ].filter(Boolean).join(' · '));
    if (school && running && !wreck && !astro) {
      const u = up.copy(ship.pos).normalize(), nose = windNose.set(0, 0, 1).applyQuaternion(ship.rot);
      const n = northOf(planet, northV).clone().addScaledVector(u, -northV.dot(u)).normalize();
      const over = turning(planet, ship.pos) ? surfaceVel(planet, ship.pos, ship.vel, overGround) : ship.vel;
      const o = orbitFromState(planet.gm, ship.pos, ship.vel), sea = planet.radius + (planet.seaLevel ?? 0);
      const deg = 180 / Math.PI;
      const pad = toFixed(planet, new Vector3(planet.pad.x, planet.pad.y, planet.pad.z).normalize());
      const padAz = Math.atan2(pad.dot(n.clone().cross(u)), pad.dot(n)) * deg;
      const seen: View = {
        mode: ship.mode, alt: ship.altitude - curSpec().groundOffset, speed: over.length(), vUp: over.dot(u), throttle: ship.throttle,
        heading: (Math.atan2(nose.dot(n.clone().cross(u)), nose.dot(n)) * deg + 360) % 360,
        pitch: Math.asin(Math.max(-1, Math.min(1, nose.dot(u)))) * deg,
        slip: over.length() > 1 ? nose.angleTo(over) * deg : 0,
        apo: o.bound ? o.apoapsis - sea : Infinity, peri: o.periapsis - sea,
        padDist: u.angleTo(pad) * planet.radius, padRadius: planet.padRadius, padSide: 0, soll: sollNase(ship.altitude - curSpec().groundOffset, school.world.airTop),
        map: map.view, warp: WARP[warp], toApo: timeToApo(planet.gm, ship.pos, ship.vel), node: nodes.length ? nodeSeen : null,
      };
      seen.padSide = turnTo(padAz, seen.heading);
      const done = school.update(seen, dt, (a) => input.isDown(b[a]));
      if (done) sound.beep('land');
      if (school.finished && !lessonsDone.has(school.lesson.id)) {
        lessonsDone.add(school.lesson.id);
        saveDone(lessonsDone);
      }
      schoolCard.update(school, seen, b, (c) => input.isDown(c));
    }
    let footHud: FootHud | null = null;
    if (astro) {
      footHud = {
        mode: astro.pose === 'down' ? tr('Liegt') : astro.pose === 'rise' ? tr('Steht auf') : astro.onGround ? tr('Zu Fuß')
          : astro.thrust.lengthSq() > 0.01 ? tr('Jetpack') : floating(astro) ? tr('Schwebt') : tr('In der Luft'),
        pos: astro.pos, vel: astro.vel, altitude: astro.altitude, onGround: astro.onGround,
        thrust: astro.thrust.length() / ASTRONAUT.jetAccel, jet: astro.jet, jetMax: ASTRONAUT.jetDv,
      };
    }
    refreshAtt();
    // the way to a moon's low orbit, while the moon is the target (roadmap 2.2). Above the air it starts from the ship's
    // own orbit; on the ground or under the air it starts from a circular orbit at the same height, so the ascent is not in it
    {
      const moonB = target?.body && target.body.parent === curBody && target.body !== curBody ? target.body : null;
      if (moonB && isFalkeClass(curSpec().kind)) {
        const r = ship.pos.clone();
        const circular = Math.sqrt(planet.gm / r.length());
        const onOrbit = ship.mode !== 'landed' && ship.pos.length() - planet.radius > (planet.atmosphere?.top ?? 0);
        const v = onOrbit ? ship.vel.clone() : r.clone().normalize().cross(new Vector3(0, 1, 0)).normalize().multiplyScalar(circular);
        const w = toMoonOrbit(r, v, planet.gm, { gm: moonB.def.gm, radius: moonB.def.radius, a: (moonB.orbit as { a: number }).a });
        const have = deltaV(curSpec(), ship.fuel);
        hud.setReach(onOrbit
          ? tf('bis {name} Orbit: {need} m/s · {have} m/s da', { name: moonB.def.name, need: Math.round(w.total), have: Math.round(have) })
          : tf('bis {name} Orbit ab Kreisbahn hier: {need} m/s · {have} m/s da', { name: moonB.def.name, need: Math.round(w.total), have: Math.round(have) }));
      } else hud.setReach('');
    }
    hud.update(ship, planet, curSpec(), camera, dt, hint, stick, tInfo, navVel, footHud, turning(planet, fPos) ? surfaceVel(planet, fPos, fVel, overGround) : null);
    // the path changes with every burn: recompute a few times a second (it costs a few milliseconds).
    // Also needed in the time warp, which stops at the closest approach.
    if (map.open || target || nodes.length) {
      predTimer -= dt;
      if (predTimer <= 0) {
        // the path of the one followed: the flown ship, or the astronaut (only flying free has he a path;
        // the ship's maneuver nodes are not his)
        const still = astro ? astro.pose !== 'air' : ship.mode === 'landed';
        const mover = astro ?? ship;
        pred = still ? null : plan(system, curBody, mover.pos, mover.vel, t, target?.body === curBody ? null : target, astro ? [] : nodes);
        predTimer = 0.2;
      }
    }
    // sound in the heavy air (8.12.2026): a boom when a ship passes Mach 1. Another ship's boom arrives only
    // after the sound has travelled (about 144 m/s at the ground, so a kilometre takes seven seconds).
    listenPos.copy(astro ? astro.pos : ship.pos).add(curBody.position);
    for (const c of fleet) {
      const alt = c.s.pos.length() - c.frame.def.radius - (c.frame.def.seaLevel ?? 0);
      const mach = machOf(c.frame.def, alt, airSpeedOf(c.frame.def, c.s));
      const before = lastMach.get(c.name) ?? 0;
      lastMach.set(c.name, mach);
      if (mach <= 1.02 || before > 1.02) continue;
      boomAt.copy(c.s.pos).add(c.frame.position);
      const d = boomAt.distanceTo(listenPos);
      const cSound = soundSpeed(c.frame.def, alt);
      // the same falloff and travel time as every other sound from outside (13.11): nothing without air
      const rb = remoteAt(d, cSound);
      sound.boom(rb.gain, rb.delay);
    }
    // noise of other craft (13.11): engines and thrusters arrive from outside — fainter, duller, four voices
    remoteVoices.length = 0;
    camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    const addRemote = (pos: Vector3, frame: typeof curBody, thrust: number) => {
      if (frame !== curBody || thrust < 0.05) return;
      boomAt.copy(pos).add(frame.position);
      const d = boomAt.distanceTo(listenPos);
      const alt2 = pos.length() - frame.def.radius - (frame.def.seaLevel ?? 0);
      const r = remoteAt(d, soundSpeed(frame.def, alt2), thrust);
      if (r.gain < 0.02) return;
      remoteDir.copy(boomAt).sub(listenPos).normalize();
      remoteVoices.push({ gain: r.gain, muffle: r.muffle, pan: remoteDir.dot(camRight) });
    };
    for (const c of fleet) {
      if (c === cur && !astro) continue;
      addRemote(c.s.pos, c.frame, Math.min(1, c.s.engine + (c.spec.rcsAccel > 0 ? c.s.rcs.length() / c.spec.rcsAccel : 0)));
    }
    for (const w of walkers) {
      if (w === me) continue;
      addRemote(w.a.pos, w.frame, Math.min(1, w.a.thrust.length() / ASTRONAUT.jetAccel));
    }
    remoteVoices.sort((a, b) => b.gain - a.gain);
    sound.remote(remoteVoices);
    if (map.open) {
      const a = pred?.approach;
      mapInfo.innerHTML = [
        `${tr('Zeit')} ${fmtTime(t)}${warp ? tf(' · Zeitraffer {v}×', { v: WARP[warp] }) : phys > 1 ? tf(' · Zeitraffer {v}× (Physik)', { v: phys }) : ''}`,
        `${tr('Bezug')}: ${curBody.def.name}${curBody === system.sun ? '' : tf(' (Einfluss bis {km} km)', { km: (curBody.def.soi / 1000).toFixed(1) })}`,
        (astro ? astro.pose !== 'air' : ship.mode === 'landed') ? (astro ? tr('Am Boden: keine Bahn') : tr('Gelandet: keine Bahn')) : tr('Bahn ohne Schub') + ' · <span style="color:#ff5a4a">' + tr('rot: in der Atmosphäre, dort bremst die Luft') + '</span>',
        target ? `${tr('Ziel')}: ${target.name}${a ? tf(' · nächste Annäherung {d} in {t}', { d: fmtDist(Math.max(0, a.dist - target.radius)), t: fmtTime(a.t - t) }) : ''}` : tr('Kein Ziel: in der Liste „Ziel“ wählen'),
      ].join('<br>');
      // the one followed, and every other ship (each in the frame of its own body); a flying one takes its
      // velocity with it, so the map can draw its own orbit (a predicted path is for the one followed only)
      const followed: MapCraft = me ? { name: me.name, frame: curBody, pos: me.a.pos, astro: true } : { name: cur?.name ?? '', frame: curBody, pos: ship.pos };
      const others: MapCraft[] = [
        ...fleet.filter((c) => me || c !== cur).map((c) => ({
          name: c.name, frame: c.frame, pos: c.s.pos, vel: c.s.mode === 'landed' ? undefined : c.s.vel, target: target?.id === `ship:${c.name}`,
        })),
        ...walkers.filter((w) => w !== me).map((w) => ({
          name: w.name, frame: w.frame, pos: w.a.pos, vel: w.a.pose === 'air' ? w.a.vel : undefined, astro: true, target: target?.id === `walker:${w.name}`,
        })),
      ];
      map.update(renderer, t, dt, followed, others, pred, target);
    } else composer.render();
    stepFar();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

start().catch((err) => {
  loading.textContent = `${tr('Fehler beim Start')}: ${err instanceof Error ? err.message : String(err)}`;
  console.error(err);
});
