// The map (key M): the whole system in true scale, seen from a camera that circles a focus. Small bodies
// stay visible as rings with names (HTML on top of the canvas). Shows the planets' orbits and spheres of
// influence, the predicted flight path, and, with a target, the closest approach: where the ship and
// the target will be at that moment. Maneuver nodes (after KSP): a click on the path offers a small button
// "Manöverknoten erstellen" there, and only a click on that makes the node (so a stray click makes none);
// six handles on the node pull the burn prograde/retrograde, normal/antinormal, radial in/out (the
// further pulled, the faster it changes), the node itself can be dragged along the path, and a panel
// sets the numbers exactly. The path after each node is drawn in its own colours.
import { tr, tf } from '../i18n';
import {
  AmbientLight, BufferAttribute, BufferGeometry, Color, Group, Line, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial,
  MeshLambertMaterial, PerspectiveCamera, PointLight, Scene, SphereGeometry, Vector3, type WebGLRenderer,
  Object3D,
} from 'three';
import { orbitPoints, orbitFromState, period } from '../orbit/kepler';
import { setBurn, type ManeuverNode, type NodeInfo, type Plan } from '../orbit/maneuver';
import { bodyTarget, type Target } from '../orbit/target';
import type { Segment } from '../orbit/predict';
import { BELT_IN, BELT_OUT, positionAt, type Body, type StarSystem } from '../systems/standard';
import { orbitPoint, type Orbit } from '../systems/kepler';
import type { FarMaps } from '../world/bakePool';
import { SYMBOL_COLOR, symbolOf, symbolSvg, type SymbolKind } from './symbols';
import { globeMaterial } from '../world/globe';
import type { FieldSpec } from '../world/belt';
import { ringDisk, type RingDisk } from '../world/ring';
import { clamp } from '../world/noise';
import { atmosphereRim } from '../world/sky';

const COLOR: Record<string, number> = { sun: 0xffc860, home: 0x4f9a5a, glut: 0xb0482a, duene: 0xd09a5e, frost: 0xdde8f2, kiesel: 0x8f8b86, wanderer: 0x9fc8e0 };
const SEG_COLOR = [0x5fe0ff, 0xffb04a, 0xc78bff, 0x9fffb0];
/** the path after a maneuver node */
const PLAN_COLOR = [0xffe066, 0xff9a4a, 0xff7ad0, 0x9fffb0];
const MAX_POINTS = 6000;
const MAX_LINES = 16;
/** the six handles: direction (axis, sign), symbol, name */
const HANDLES: [number, number, string, string, string][] = [
  [0, 1, '◉', 'pro', tr('Prograd: schneller')], [0, -1, '⊗', 'retro', tr('Retrograd: langsamer')],
  [1, 1, '▲', 'normal', tr('Normal: Bahnebene kippen')], [1, -1, '▼', 'anti', tr('Antinormal')],
  [2, 1, '◈', 'radOut', tr('Radial nach außen')], [2, -1, '◇', 'radIn', tr('Radial nach innen')],
];
const AXIS_NAME = ['Prograd', 'Normal', 'Radial'];

/** what the map needs from the game for maneuver nodes */
export interface NodeApi {
  nodes(): ManeuverNode[];
  /** the nodes changed: plan the path again at once */
  changed(): void;
  /** game time now */
  now(): number;
  /** main engine acceleration, m/s² (for the burn time) */
  accel(): number;
  /** the other things one can aim for: the crafts out there and the landing stations */
  targets(): Target[];
  /** the namer mode: may this body be named now (one has been there, and it has no name yet)? */
  namable?(id: string): boolean;
  /** the player gives a body a name; it stays */
  name?(id: string, name: string): void;
}

interface FlatSeg {
  seg: Segment;
  leg: number;
  index: number;
  anchor: Vector3;
}
/** path inside an atmosphere: the drag there is not in the prediction */
const AIR_COLOR = new Color(0xff5a4a);
/** the orbit line of another craft, pale like its label (ship cyan, astronaut green); the part in the air is red */
const CRAFT_COLOR = 0x5fe0ff;
const ASTRO_COLOR = 0x9dffcf;
const CRAFT_POINTS = 200;

const fmtDist = (m: number) => (m >= 10000 ? `${(m / 1000).toFixed(1)} km` : m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`);
export const fmtTime = (s: number) => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
};

function circle(radius: number, color: number, opacity: number, n = 256): LineLoop {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * radius;
    pos[i * 3 + 2] = Math.sin(a) * radius;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  return new LineLoop(g, new LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
}

/** a whole orbit (any ellipse, tilted or not) around its centre */
function orbitRing(o: Orbit, color: number, opacity: number, n = 256): LineLoop {
  const pos = new Float32Array(n * 3);
  const p = new Vector3();
  for (let i = 0; i < n; i++) {
    orbitPoint(o, (i / n) * Math.PI * 2, p);
    pos[i * 3] = p.x;
    pos[i * 3 + 1] = p.y;
    pos[i * 3 + 2] = p.z;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  return new LineLoop(g, new LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
}

interface Label {
  el: HTMLDivElement;
  text: HTMLSpanElement;
}

/** something on the map that moves by itself: a ship or the astronaut, in the frame of its body */
export interface MapCraft {
  name: string;
  frame: Body;
  pos: Vector3;
  /** its velocity in the frame of its body: with it, the map draws its own orbit (null: it is on the ground) */
  vel?: Vector3;
  astro?: boolean;
  /** it is the target */
  target?: boolean;
}

export class MapView {
  open = false;
  /** what the camera circles: a body, or null for the ship */
  focus: Body | null = null;
  private scene = new Scene();
  private camera = new PerspectiveCamera(50, innerWidth / innerHeight, 1, 1e8);
  private root = new Group();
  private yaw = 0.6;
  private pitch = 0.9;
  private distance = 0;
  private bodyMeshes = new Map<Body, Group>();
  private rings: { body: Body; disk: RingDisk }[] = [];
  private orbitRings = new Map<Body, Object3D>();
  /** the symbol of every body (by what it is), and the SVG data URLs made from it */
  private kinds = new Map<Body, SymbolKind>();
  private symUrls = new Map<SymbolKind, string>();
  private paths: Line[] = [];
  private ghost: LineLoop;
  private overlay = document.getElementById('mapOverlay') as HTMLDivElement;
  private panel = document.getElementById('mapPanel') as HTMLDivElement;
  private labels = new Map<string, Label>();
  private focusPos = new Vector3();
  private target: Target | null = null;
  private col = new Color();
  /** a colour of its own for the crafts' orbits */
  private craftCol = new Color();
  private v = new Vector3();
  private v2 = new Vector3();
  /** how many other crafts had a label last frame */
  private othersShown = 0;
  /** one line per other craft: its own orbit (a predicted path is drawn for the one followed only) */
  private craftPaths: Line[] = [];
  /** the others' orbits relative to their body, worked out a few times a second: the shape hardly changes */
  private craftOrbits: { name: string; frame: Body; moving: boolean; pts: { x: number; y: number; z: number }[] }[] = [];
  private craftTimer = 0;
  /** the orbit the burn at a node behind the ship was to give: to compare with the one actually flown */
  private plannedLine: Line | null = null;
  // maneuver nodes
  private plan: Plan | null = null;
  private flat: FlatSeg[] = [];
  /** selected node (index into the nodes), or -1 */
  private sel = -1;
  private nodeEls: HTMLDivElement[] = [];
  private handleEls: HTMLDivElement[] = [];
  private handleDir: Vector3[] = HANDLES.map(() => new Vector3());
  private handleScreen: { x: number; y: number }[] = HANDLES.map(() => ({ x: 0, y: 0 }));
  private pull: { h: number; x0: number; y0: number; px: number } | null = null;
  private dragNode = -1;
  private nodePanel: HTMLDivElement;
  private panelFor: ManeuverNode | null = null;
  private fields: HTMLInputElement[] = [];
  private nodeHead!: HTMLDivElement;
  private down: { x: number; y: number } | null = null;
  /** a click on the path offers a node there: its time, and where on the screen (the button stays put there) */
  private offer: { t: number; x: number; y: number } | null = null;
  private offerEl: HTMLDivElement;
  private moonRings: { ring: Object3D; parent: Body }[] = [];
  /** the bodies' spheres, and their look once the far maps are baked: lit by the sun, with the atmosphere */
  private globes = new Map<Body, Mesh>();
  private looks: { body: Body; sun: Vector3; rim: ReturnType<typeof atmosphereRim> | null }[] = [];

  constructor(private sys: StarSystem, private onTarget: (b: Target | null) => void, canvas: HTMLElement, private api: NodeApi) {
    this.scene.background = new Color(0x02030a);
    this.scene.add(this.root);
    this.scene.add(new AmbientLight(0xffffff, 0.35));
    const light = new PointLight(0xffffff, 2.2, 0, 0);
    this.root.add(light);
    for (const b of [sys.sun, ...sys.bodies]) {
      // its own symbol (8.12.2026): by what the body is, its orbit line in the same colour
      const data = sys.data.bodies.find((x) => x.id === b.def.id);
      const kind = symbolOf({ sun: b === sys.sun, archetype: b.def.archetype, home: b.def.refuel && !b.def.station, rings: !!data?.rings });
      this.kinds.set(b, kind);
      const g = new Group();
      const mat = b === sys.sun ? new MeshBasicMaterial({ color: COLOR.sun }) : new MeshLambertMaterial({ color: COLOR[b.def.id] ?? 0x888888 });
      const globe = new Mesh(new SphereGeometry(b.def.radius, 96, 64), mat);
      g.add(globe);
      this.globes.set(b, globe);
      if (b !== sys.sun) {
        g.add(circle(b.def.soi, 0x6a8aaa, 0.35, 128));
        if (b.def.atmosphere) g.add(circle(b.def.radius + (b.def.seaLevel ?? 0) + b.def.atmosphere.top, 0xff5a4a, 0.45, 96));
        // a moon's orbit goes with its planet
        const ring = orbitRing(b.orbit!, SYMBOL_COLOR[kind], 0.55);
        this.root.add(ring);
        this.orbitRings.set(b, ring);
        if (b.parent && b.parent !== sys.sun) this.moonRings.push({ ring, parent: b.parent });
      }
      this.root.add(g);
      this.bodyMeshes.set(b, g);
    }
    // the asteroid belt as a faint band
    if (sys.data.bodies.some((b) => b.type === 'brocken')) {
      for (const r of [BELT_IN, BELT_OUT]) this.root.add(circle(r * sys.scale, 0x9a8a72, 0.3, 360));
    }
    for (let i = 0; i < 4; i++) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(MAX_POINTS * 3), 3));
      g.setAttribute('color', new BufferAttribute(new Float32Array(MAX_POINTS * 3), 3));
      const line = new Line(g, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95 }));
      line.frustumCulled = false;
      this.paths.push(line);
      this.root.add(line);
    }
    // a click on a planet's name makes it the target (again: no target)
    for (const b of sys.bodies) {
      const l = this.label(b.def.id, 'body');
      l.el.addEventListener('click', () => {
        const next = this.target?.body === b ? null : bodyTarget(b);
        this.onTarget(next);
        this.renderPanel(next);
      });
    }
    for (let i = 4; i < MAX_LINES; i++) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(MAX_POINTS * 3), 3));
      g.setAttribute('color', new BufferAttribute(new Float32Array(MAX_POINTS * 3), 3));
      const line = new Line(g, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95 }));
      line.frustumCulled = false;
      this.paths.push(line);
      this.root.add(line);
    }
    this.ghost = circle(1, 0xffb04a, 0.8, 64);
    this.root.add(this.ghost);
    this.distance = sys.bodies[0].orbit!.a * 1.2;

    // maneuver nodes: a click (not a drag) on the path makes one
    canvas.addEventListener('pointerdown', (e) => {
      if (this.open) this.down = { x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener('pointerup', (e) => {
      const d = this.down;
      this.down = null;
      // a finger is less exact than the mouse: it may slip a little and hits less precisely
      const finger = e.pointerType === 'touch';
      if (!this.open || !d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > (finger ? 12 : 5) || e.button !== 0) return;
      const hit = this.pick(e.clientX, e.clientY, finger ? 28 : 14);
      if (hit === null) {
        this.select(-1);
        this.offer = null;
        return;
      }
      // first only offer it: a node needs a second, deliberate click on the button
      this.offer = { t: hit, x: e.clientX, y: e.clientY };
    });
    // turning or zooming the map drops the offer
    canvas.addEventListener('pointermove', (e) => {
      if (this.down && Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y) > (e.pointerType === 'touch' ? 12 : 5)) this.offer = null;
    });
    canvas.addEventListener('wheel', () => (this.offer = null), { passive: true });
    addEventListener('pointermove', (e) => {
      if (this.pull) {
        const h = this.pull, sc = this.handleScreen[h.h];
        // outward (positive) pulls the burn on in this direction; back towards the node (negative) pushes it back, weaker
        h.px = Math.max(-60, (e.clientX - h.x0) * sc.x + (e.clientY - h.y0) * sc.y);
      } else if (this.dragNode >= 0) this.moveNode(this.dragNode, e.clientX, e.clientY);
    });
    addEventListener('pointerup', () => {
      this.pull = null;
      this.dragNode = -1;
    });
    HANDLES.forEach(([, , glyph, cls, title], h) => {
      const el = document.createElement('div');
      el.className = `mh ${cls}`;
      el.textContent = glyph;
      el.title = tf('{title} · ziehen: je weiter, desto schneller · zurückschieben: schwächer in die Gegenrichtung', { title: tr(title) });
      el.style.display = 'none';
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.pull = { h, x0: e.clientX, y0: e.clientY, px: 0 };
      });
      this.overlay.append(el);
      this.handleEls.push(el);
    });
    this.offerEl = document.createElement('div');
    this.offerEl.id = 'mapOffer';
    this.offerEl.style.display = 'none';
    const make = document.createElement('button');
    make.textContent = tr('✚ Manöverknoten erstellen');
    make.addEventListener('pointerdown', (e) => e.stopPropagation());
    make.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.offer && this.offer.t > this.api.now() + 2) this.addNode(this.offer.t);
      this.offer = null;
    });
    const no = document.createElement('button');
    no.textContent = '✕';
    no.title = 'Abbrechen';
    no.addEventListener('click', (e) => {
      e.stopPropagation();
      this.offer = null;
    });
    this.offerEl.append(make, no);
    this.overlay.append(this.offerEl);
    this.nodePanel = document.createElement('div');
    this.nodePanel.id = 'mapNode';
    this.nodePanel.className = 'hidden';
    this.overlay.append(this.nodePanel);
  }

  /** the baked far look of a body: from now on it looks as from space (the maps belong to the terrain) */
  /** a planet's rings as a disk around its globe */
  addRing(b: Body, spec: FieldSpec) {
    const g = this.bodyMeshes.get(b);
    if (!g) return;
    const disk = ringDisk(spec, this.sys.scale, b.def.radius, 0);
    disk.mesh.position.set(0, 0, 0);
    g.add(disk.mesh);
    this.rings.push({ body: b, disk });
  }

  setLook(b: Body, maps: FarMaps) {
    const globe = this.globes.get(b);
    if (!globe) return;
    const mat = globeMaterial(b.def, maps);
    (globe.material as MeshLambertMaterial).dispose();
    globe.material = mat;
    let look = this.looks.find((l) => l.body === b);
    if (!look) {
      const rim = b.def.atmosphere ? atmosphereRim(b.def, new Vector3(1, 0, 0)) : null;
      if (rim) this.bodyMeshes.get(b)!.add(rim.mesh);
      look = { body: b, sun: mat.uniforms.uSun.value, rim };
      this.looks.push(look);
    } else look.sun = mat.uniforms.uSun.value;
  }

  // ---------- maneuver nodes ----------

  private select(i: number) {
    this.sel = i;
    if (i < 0) this.panelFor = null;
  }

  /** a node at time t on the path, with no burn yet */
  private addNode(t: number) {
    const nodes = this.api.nodes();
    const n: ManeuverNode = { t, body: this.sys.sun, vPost: new Vector3(), dv: new Vector3(), retime: true };
    nodes.push(n);
    nodes.sort((a, b) => a.t - b.t);
    this.select(nodes.indexOf(n));
    this.api.changed();
  }

  /** nearest point of the path to a screen point (within maxPx): its time, or null */
  private pick(x: number, y: number, maxPx: number, minT = this.api.now() + 2, maxT = Infinity, near: number | null = null): number | null {
    let best: number | null = null, bestD = maxPx * maxPx;
    // while dragging (near = the node's time): the same stretch of the path may come by several times (later
    // revolutions, the paths after the node lie on top of it); among the points about as close to the pointer
    // as the closest one the one nearest in time wins, so the node does not jump about (19.12.2026)
    const cand: { t: number; d: number }[] = [];
    const w = innerWidth, h = innerHeight;
    for (const f of this.flat) {
      const { points, times } = f.seg;
      for (let k = 0; k < points.length; k++) {
        if (times[k] <= minT || times[k] >= maxT) continue;
        this.v.copy(points[k]).add(f.anchor).sub(this.focusPos).project(this.camera);
        if (this.v.z > 1) continue;
        const dx = ((this.v.x + 1) / 2) * w - x, dy = ((1 - this.v.y) / 2) * h - y;
        const d = dx * dx + dy * dy;
        if (near !== null) cand.push({ t: times[k], d });
        if (d < bestD) {
          bestD = d;
          best = times[k];
        }
      }
    }
    if (near !== null && best !== null) {
      const lim = (Math.sqrt(bestD) + 14) ** 2;
      let bt = best, bdt = Infinity;
      for (const c of cand) if (c.d <= lim && Math.abs(c.t - near) < bdt) { bdt = Math.abs(c.t - near); bt = c.t; }
      best = bt;
    }
    return best;
  }

  private moveNode(i: number, x: number, y: number) {
    const nodes = this.api.nodes(), n = nodes[i];
    if (!n) return;
    const t = this.pick(x, y, 80, Math.max(this.api.now() + 2, nodes[i - 1]?.t ?? -Infinity), nodes[i + 1]?.t ?? Infinity, n.t);
    if (t === null || t === n.t) return;
    n.t = t;
    n.retime = true;
    this.api.changed();
  }

  private info(i: number): NodeInfo | null {
    return this.plan?.nodes.find((x) => x.node === this.api.nodes()[i]) ?? null;
  }

  private setAxis(axis: number, value: number) {
    const i = this.info(this.sel);
    if (!i) return;
    const dv = i.dv.clone();
    dv.setComponent(axis, Math.round(value * 100) / 100);
    setBurn(i.node, i, dv);
    i.dv.copy(dv);
    this.api.changed();
  }

  private shiftTime(dt: number) {
    const nodes = this.api.nodes(), n = nodes[this.sel];
    if (!n) return;
    const lo = Math.max(this.api.now() + 2, nodes[this.sel - 1]?.t ?? -Infinity), hi = nodes[this.sel + 1]?.t ?? Infinity;
    n.t = clamp(n.t + dt, lo + 0.01, hi - 0.01);
    n.retime = true;
    this.api.changed();
  }

  /** builds the panel for the selected node (once per selection) */
  private buildPanel(i: NodeInfo) {
    this.panelFor = i.node;
    const p = this.nodePanel;
    p.replaceChildren();
    const btn = (text: string, title: string, on: () => void) => {
      const b = document.createElement('button');
      b.textContent = text;
      b.title = title;
      b.addEventListener('click', on);
      return b;
    };
    this.nodeHead = document.createElement('div');
    this.nodeHead.className = 'nhead';
    p.append(this.nodeHead);
    this.fields = [];
    for (let a = 0; a < 3; a++) {
      const row = document.createElement('div');
      row.className = 'nrow';
      const name = document.createElement('span');
      name.textContent = tr(AXIS_NAME[a]);
      const f = document.createElement('input');
      f.type = 'number';
      f.step = '0.1';
      f.addEventListener('change', () => this.setAxis(a, Number(f.value) || 0));
      f.addEventListener('wheel', (e) => {
        e.preventDefault();
        const cur = this.info(this.sel)?.dv.getComponent(a) ?? 0;
        this.setAxis(a, cur - Math.sign(e.deltaY) * (e.shiftKey ? 1 : 0.1));
      }, { passive: false });
      this.fields.push(f);
      const step = (d: number) => () => this.setAxis(a, (this.info(this.sel)?.dv.getComponent(a) ?? 0) + d);
      row.append(name, btn('−10', tr('10 m/s weniger'), step(-10)), btn('−1', tr('1 m/s weniger'), step(-1)), f,
        btn('+1', tr('1 m/s mehr'), step(1)), btn('+10', tr('10 m/s mehr'), step(10)));
      p.append(row);
    }
    const o = orbitFromState(i.body.def.gm, i.pos, i.vel);
    const T = o.bound ? period(i.body.def.gm, o.a) : 0;
    const trow = document.createElement('div');
    trow.className = 'nrow time';
    const tl = document.createElement('span');
    tl.textContent = 'Zeitpunkt';
    trow.append(tl);
    if (T) trow.append(btn(tr('−Umlauf'), tr('eine Umlaufzeit früher'), () => this.shiftTime(-T)));
    trow.append(btn('−10 s', '', () => this.shiftTime(-10)), btn('−1 s', '', () => this.shiftTime(-1)),
      btn('+1 s', '', () => this.shiftTime(1)), btn('+10 s', '', () => this.shiftTime(10)));
    if (T) trow.append(btn(tr('+Umlauf'), tr('eine Umlaufzeit später'), () => this.shiftTime(T)));
    p.append(trow);
    const nodes = this.api.nodes();
    const foot = document.createElement('div');
    foot.className = 'nrow foot';
    foot.append(
      btn('◀', tr('vorheriger Knoten'), () => this.select(Math.max(0, this.sel - 1))),
      btn('▶', tr('nächster Knoten'), () => this.select(Math.min(nodes.length - 1, this.sel + 1))),
      btn(tr('Löschen'), tr('Knoten löschen'), () => {
        nodes.splice(this.sel, 1);
        this.select(-1);
        this.api.changed();
      }),
      btn(tr('Alle löschen'), tr('alle Knoten löschen'), () => {
        nodes.length = 0;
        this.select(-1);
        this.api.changed();
      }),
    );
    p.append(foot);
  }

  /** node markers, handles and panel; also turns the pulled handle into a change of the burn */
  private updateNodes(t: number, dt: number) {
    const nodes = this.api.nodes();
    // the offered node: a small button where one clicked, gone once its time has passed
    if (this.offer && this.offer.t <= t + 2) this.offer = null;
    if (!this.offer) this.offerEl.style.display = 'none';
    else {
      this.offerEl.style.display = 'flex';
      this.offerEl.style.transform = `translate(${this.offer.x}px, ${this.offer.y}px)`;
    }
    if (this.sel >= nodes.length) this.select(nodes.length - 1);
    // markers
    nodes.forEach((n, k) => {
      let el = this.nodeEls[k];
      if (!el) {
        el = document.createElement('div');
        el.className = 'mapLabel node';
        el.append(document.createElement('span'));
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.select(k);
          this.dragNode = k;
        });
        this.overlay.append(el);
        this.nodeEls[k] = el;
      }
      const i = this.plan?.nodes.find((x) => x.node === n);
      const at = i && this.nodeHelio(i);
      el.classList.toggle('sel', k === this.sel);
      if (!at) {
        el.style.display = 'none';
        return;
      }
      this.v.copy(at).sub(this.focusPos).project(this.camera);
      if (this.v.z > 1) {
        el.style.display = 'none';
        return;
      }
      el.style.display = 'block';
      el.style.transform = `translate(${((this.v.x + 1) / 2) * innerWidth}px, ${((1 - this.v.y) / 2) * innerHeight}px)`;
      (el.firstChild as HTMLElement).textContent = tf('Manöver {k} · {dv} m/s · in {t}', { k: k + 1, dv: i.dv.length().toFixed(1), t: fmtTime(n.t - t) });
    });
    for (let k = nodes.length; k < this.nodeEls.length; k++) this.nodeEls[k].style.display = 'none';

    const info = this.sel >= 0 ? this.info(this.sel) : null;
    const at = info && this.nodeHelio(info);
    this.nodePanel.classList.toggle('hidden', !info);
    if (!info || !at) {
      this.handleEls.forEach((el) => (el.style.display = 'none'));
      return;
    }
    // handles: a fixed distance on screen from the node, along each direction as it looks from here
    this.v.copy(at).sub(this.focusPos).project(this.camera);
    const cx = ((this.v.x + 1) / 2) * innerWidth, cy = ((1 - this.v.y) / 2) * innerHeight;
    const len = Math.max(1, this.camera.position.length()) * 0.02;
    const dirs = [info.pro, info.nor, info.rad];
    HANDLES.forEach(([axis, sign], h) => {
      const d = this.handleDir[h].copy(dirs[axis]).multiplyScalar(sign);
      this.v.copy(at).addScaledVector(d, len).sub(this.focusPos).project(this.camera);
      const sx = ((this.v.x + 1) / 2) * innerWidth - cx, sy = ((1 - this.v.y) / 2) * innerHeight - cy;
      const l = Math.hypot(sx, sy);
      const el = this.handleEls[h];
      if (this.v.z > 1 || l < 1e-3) {
        el.style.display = 'none';
        return;
      }
      const sc = this.handleScreen[h];
      // looked at end-on, a handle comes closer to the node
      const reach = 28 + 40 * Math.min(1, l / 30);
      sc.x = sx / l;
      sc.y = sy / l;
      const pulled = this.pull?.h === h ? clamp(this.pull.px, -(reach - 14), 120) : 0;
      el.style.display = 'block';
      el.style.transform = `translate(${cx + sc.x * (reach + pulled)}px, ${cy + sc.y * (reach + pulled)}px)`;
      el.classList.toggle('on', pulled > 0);
      el.classList.toggle('back', pulled < 0);
    });
    // a pulled handle changes the burn, faster the further it is pulled
    if (this.pull && Math.abs(this.pull.px) > 2) {
      const [axis, sign] = HANDLES[this.pull.h];
      // pushed back it works against this direction, a quarter as strongly: for the small correction after overshooting
      const rate = Math.min(300, 40 * (Math.abs(this.pull.px) / 60) ** 2) * (this.pull.px > 0 ? 1 : -0.25);
      const dv = info.dv.clone();
      dv.setComponent(axis, dv.getComponent(axis) + sign * rate * dt);
      setBurn(info.node, info, dv);
      info.dv.copy(dv);
      this.api.changed();
    }
    // the panel
    if (this.panelFor !== info.node) this.buildPanel(info);
    const burn = info.dv.length();
    const k = this.sel;
    this.nodeHead.textContent = tf('Manöver {k} von {n} · in {t} · Δv {dv} m/s · Brenndauer {b} s', { k: k + 1, n: nodes.length, t: fmtTime(info.node.t - t), dv: burn.toFixed(1), b: (burn / this.api.accel()).toFixed(1) });
    this.fields.forEach((f, a) => {
      if (document.activeElement !== f) f.value = info.dv.getComponent(a).toFixed(1);
    });
  }

  /**
   * where a segment of the path is drawn (helio): around a body at where it is at the start of the segment, except
   * around the body the ship circles now (and its moons): there relative to where that body is now. Otherwise the
   * orbit set up with a maneuver would be drawn at the far place where the planet will be by then (19.12.2026).
   */
  private anchorOf(seg: Segment, frame: Body | null): Vector3 {
    const t0 = seg.times[0];
    const at = positionAt(seg.body, t0, new Vector3());
    if (!frame || frame === this.sys.sun) return at;
    // the local system: the planet the ship is at (the frame itself for a planet, the parent for a moon). Everything of
    // it is drawn where it is NOW, so that the orbit round the planet after leaving a moon is seen round the planet
    // and not where the planet will be by then (as in KSP)
    let root = frame;
    while (root.parent && root.parent !== this.sys.sun) root = root.parent;
    // around the body the ship is at now (also after a maneuver): where it is now; the moon it leaves stays at the moon
    if (seg.body === frame || seg.body === root) return seg.body.position.clone();
    for (let b = seg.body.parent; b; b = b.parent) {
      if (b === root) return at.sub(positionAt(root, t0, new Vector3())).add(root.position);
    }
    return at;
  }

  /** where a node is drawn, relative to the sun (its leg's segment anchor) */
  private nodeHelio(i: NodeInfo): Vector3 | null {
    for (const f of this.flat) {
      if (f.seg.end === 'node' && f.seg.body === i.body && Math.abs(f.seg.times.at(-1)! - i.node.t) < 1e-6) return f.seg.points.at(-1)!.clone().add(f.anchor);
    }
    // a node the ship is already past: around the body where it is now
    return i.pos.clone().add(i.body.position);
  }

  /** shows or hides the map; the list of bodies on the side is rebuilt each time */
  toggle(target: Target | null) {
    this.open = !this.open;
    this.offer = null;
    this.overlay.classList.toggle('hidden', !this.open);
    document.body.classList.toggle('mapOpen', this.open);
    if (this.open) this.renderPanel(target);
  }

  /** how the view is turned and how far the camera is (for the flight school) */
  get view() { return { open: this.open, yaw: this.yaw, pitch: this.pitch, dist: this.distance }; }

  /** a body in the middle, seen from this far */
  frame(b: Body, distance: number) {
    this.focus = b;
    this.distance = distance;
  }

  setFocus(b: Body | null, target: Target | null) {
    this.focus = b;
    // frame the new focus: a body fills a good part of the view, the ship sees its surroundings
    this.distance = b ? (b === this.sys.sun ? b.def.radius * 12 : b.def.soi * 2.5) : this.sys.bodies[0].def.soi * 1.5;
    this.renderPanel(target);
  }

  /** Tab: ship, then each body in turn */
  nextFocus(target: Target | null) {
    const all: (Body | null)[] = [null, this.sys.sun, ...this.known()];
    this.setFocus(all[(all.indexOf(this.focus) + 1) % all.length], target);
  }

  /** mouse movement (rad): right turns the view to the right, down moves the camera down */
  look(dx: number, dy: number) {
    this.yaw -= dx;
    this.pitch = clamp(this.pitch - dy, -1.5, 1.5);
  }

  zoom(steps: number) {
    // out as far as the whole system: twice the orbit of the outermost planet (at Kopernikus that is more than the old 3 000 km);
    // 19.12.2026: with the moons of Newton out to 6 000 km and the planets millions of km away, 3 000 km was too near
    this.distance = clamp(this.distance * Math.pow(1.15, steps), 30, this.maxDistance());
  }

  /** how far the map may zoom out: the farthest orbit of a planet or a comet, twice, but not less than the old 3 000 km */
  private maxDistance() {
    let a = 0;
    for (const b of this.sys.bodies) if (b.parent === this.sys.sun && b.orbit) a = Math.max(a, b.orbit.a * (1 + (b.orbit.e ?? 0)));
    return Math.max(3e6, 2 * a);
  }

  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  private followedName = 'Falke';
  /** which crafts and stations the list shows (it is drawn again when that changes) */
  private targetsKey = '';

  /** the names changed (namer mode): draw the list again */
  refresh() {
    if (this.open) this.renderPanel(this.target);
  }

  /** in the namer mode a body one has seen but not named yet gets a "Name" button that becomes a field */
  private nameButton(r: HTMLDivElement, b: Body) {
    const api = this.api;
    if (!api.namable?.(b.def.id) || !api.name) return;
    const btn = document.createElement('button');
    btn.className = 'tgt';
    btn.textContent = 'Name';
    btn.title = tr('Diesem Körper einen Namen geben');
    btn.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.className = 'nameIn';
      inp.placeholder = 'Name';
      inp.maxLength = 24;
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        const name = inp.value.trim();
        if (ok && name) api.name!(b.def.id, name);
        this.renderPanel(this.target);
      };
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') finish(true);
        else if (e.key === 'Escape') finish(false);
      });
      inp.addEventListener('blur', () => finish(false));
      btn.replaceWith(inp);
      inp.focus();
    });
    r.append(btn);
  }

  /** the list folded to its head, and which groups are open (stations, a planet's moons, the belt) */
  private folded = false;
  private openGroups = new Set<string>(['crafts']);

  private renderPanel(target: Target | null) {
    this.target = target;
    const keepScroll = this.panel.scrollTop;
    this.panel.replaceChildren();
    /** a row: the name shows where it is (focus), the button makes it the target */
    const row = (name: string, focus: Body | null, tg: Target | null, cls = '', fold?: { key: string; open: boolean }) => {
      const r = document.createElement('div');
      r.className = 'mapRow' + cls + (!tg && this.focus === focus ? ' on' : '');
      const n = document.createElement('button');
      n.textContent = name;
      n.title = tg && !tg.body ? `Ansicht auf ${focus?.def.name ?? tr('die Sonne')}` : tr('Ansicht auf diesen Körper');
      n.addEventListener('click', () => this.setFocus(focus, target));
      r.append(n);
      if (tg) {
        const on = target?.id === tg.id;
        const t = document.createElement('button');
        t.className = 'tgt' + (on ? ' on' : '');
        t.textContent = on ? tr('Ziel ✓') : tr('Ziel');
        t.title = tr('Als Ziel wählen (nochmal: Ziel aufheben)');
        t.addEventListener('click', () => {
          const next = on ? null : tg;
          this.onTarget(next);
          this.renderPanel(next);
        });
        r.append(t);
      }
      if (fold) r.append(this.foldButton(fold.key, fold.open, target));
      this.panel.append(r);
      return r;
    };
    /** a group's head: only the fold button and a name */
    const head = (key: string, name: string, open: boolean, cls = '') => {
      const r = document.createElement('div');
      r.className = 'mapRow head' + cls;
      const f = this.foldButton(key, open, target);
      f.textContent = `${open ? '▾' : '▸'} ${name}`;
      r.append(f);
      this.panel.append(r);
    };
    // the head of the whole list
    const top = document.createElement('div');
    top.className = 'mapRow head top';
    const tb = document.createElement('button');
    tb.textContent = this.folded ? tr('▸ Liste') : tr('▾ Liste');
    tb.title = this.folded ? tr('Liste aufklappen') : tr('Liste einklappen');
    tb.addEventListener('click', () => {
      this.folded = !this.folded;
      this.renderPanel(target);
    });
    top.append(tb);
    this.panel.append(top);
    this.panel.classList.toggle('folded', this.folded);
    const more = this.api.targets();
    this.targetsKey = more.map((x) => x.id).join('|');
    if (this.folded) return;
    /** open when chosen, or when what is looked at or aimed at is inside */
    const isOpen = (key: string, inside: (b: Body | null, id: string | null) => boolean) =>
      this.openGroups.has(key) || (!this.closedByHand.has(key) && (inside(this.focus, null) || (target ? inside(target.body ?? null, target.id) : false)));

    // the craft followed (the ship flown or the astronaut controlled), the other crafts and the landing
    // stations, then the bodies
    row(this.followedName, null, null);
    const crafts = more.filter((x) => !x.id.startsWith('station:')), stations = more.filter((x) => x.id.startsWith('station:'));
    if (crafts.length) {
      const open = isOpen('crafts', (_b, id) => !!id && crafts.some((x) => x.id === id));
      head('crafts', `${tr('Flugkörper')} (${crafts.length})`, open, ' sub');
      if (open) for (const x of crafts) row(x.name, x.around(), x, ' craft in');
    }
    if (stations.length) {
      const open = isOpen('stations', (_b, id) => !!id && stations.some((x) => x.id === id));
      head('stations', `${tr('Stationen')} (${stations.length})`, open, ' sub');
      if (open) for (const x of stations) row(x.name, x.around(), x, ' station in');
    }
    row(this.sys.sun.def.name, this.sys.sun, null, ' sun');
    const known = this.known();
    const belt = known.filter((b) => b.def.archetype === 'brocken' && b.parent === this.sys.sun);
    const kids = (p: Body) => known.filter((b) => b.parent === p);
    const within = (p: Body, b: Body | null) => { for (let x = b; x; x = x.parent) if (x.parent === p) return true; return false; };
    let beltShown = false;
    for (const b of known) {
      if (b.parent !== this.sys.sun) continue;
      if (belt.includes(b)) {
        if (beltShown) continue;
        beltShown = true;
        const open = isOpen('belt', (x) => !!x && belt.includes(x));
        head('belt', `${tr('Asteroidengürtel')} (${belt.length})`, open, ' sub');
        if (open) for (const r of belt) this.nameButton(row(r.def.name, r, bodyTarget(r), ' in'), r);
        continue;
      }
      const moons = kids(b);
      const key = 'moons:' + b.def.id, open = moons.length > 0 && isOpen(key, (x) => within(b, x));
      this.nameButton(row(b.def.name, b, bodyTarget(b), '', moons.length ? { key, open } : undefined), b);
      if (open) for (const m of moons) this.nameButton(row(m.def.name, m, bodyTarget(m), ' in'), m);
    }
    this.panel.scrollTop = keepScroll;
  }

  /** opens or closes a group of the list */
  private foldButton(key: string, open: boolean, target: Target | null) {
    const f = document.createElement('button');
    f.className = 'fold';
    f.textContent = open ? '▾' : '▸';
    f.title = open ? 'Zuklappen' : 'Aufklappen';
    f.addEventListener('click', () => {
      if (open) this.openGroups.delete(key);
      else this.openGroups.add(key);
      // closed by hand: it stays closed even with the focus inside, until opened again
      if (open) this.closedByHand.add(key);
      else this.closedByHand.delete(key);
      this.renderPanel(target);
    });
    return f;
  }

  private closedByHand = new Set<string>();

  /** the bodies one knows of: hidden ones only after a visit */
  private known(): Body[] {
    return this.sys.bodies.filter((b) => !this.sys.unseen.has(b));
  }

  private label(key: string, cls: string): Label {
    let l = this.labels.get(key);
    if (!l) {
      const el = document.createElement('div');
      el.className = 'mapLabel ' + cls;
      const text = document.createElement('span');
      el.append(text);
      this.overlay.append(el);
      l = { el, text };
      this.labels.set(key, l);
    }
    return l;
  }

  /** sets the symbol of a kind on a label (the label's class list must carry "sym") */
  private setSym(l: Label, kind: SymbolKind) {
    if (l.el.dataset.sym === kind) return;
    let url = this.symUrls.get(kind);
    if (!url) {
      url = `url("${symbolSvg(kind, SYMBOL_COLOR[kind])}")`;
      this.symUrls.set(kind, url);
    }
    l.el.dataset.sym = kind;
    l.el.style.setProperty('--sym', url);
  }

  /** places a label at a point relative to the sun; hidden when behind the camera */
  private put(key: string, cls: string, helio: Vector3 | null, text = '') {
    const l = this.label(key, cls);
    if (!helio) {
      l.el.style.display = 'none';
      return;
    }
    this.v.copy(helio).sub(this.focusPos).project(this.camera);
    if (this.v.z > 1 || Math.abs(this.v.x) > 1.2 || Math.abs(this.v.y) > 1.2) {
      l.el.style.display = 'none';
      return;
    }
    l.el.style.display = 'block';
    l.el.style.transform = `translate(${((this.v.x + 1) / 2) * innerWidth}px, ${((1 - this.v.y) / 2) * innerHeight}px)`;
    if (l.text.textContent !== text) l.text.textContent = text;
  }

  /** the line for the i-th other craft, made when needed */
  private craftLine(i: number): Line {
    while (this.craftPaths.length <= i) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(CRAFT_POINTS * 3), 3));
      g.setAttribute('color', new BufferAttribute(new Float32Array(CRAFT_POINTS * 3), 3));
      const line = new Line(g, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6 }));
      line.frustumCulled = false;
      this.craftPaths.push(line);
      this.root.add(line);
    }
    return this.craftPaths[i];
  }

  /** followed: the ship flown or the astronaut (the view and the path belong to it); others: every other ship */
  update(renderer: WebGLRenderer, t: number, dt: number, followed: MapCraft, others: MapCraft[], plan: Plan | null, target: Target | null) {
    this.target = target;
    if (followed.name !== this.followedName || this.api.targets().map((x) => x.id).join('|') !== this.targetsKey) {
      this.followedName = followed.name;
      this.renderPanel(target);
    }
    const shipHelio = this.v.copy(followed.pos).add(followed.frame.position).clone();
    if (this.focus) this.focusPos.copy(this.focus.position);
    else this.focusPos.copy(shipHelio);
    // floating origin: the focus sits at the render origin
    this.root.position.copy(this.focusPos).negate();
    for (const [b, g] of this.bodyMeshes) g.position.copy(b.position);
    // the bodies turn (only the globe: the circles around it stay)
    for (const [b, globe] of this.globes) if (b.def.spin) globe.quaternion.copy(b.def.spin.q);
    for (const r of this.rings) r.disk.update(this.v.set(0, 0, 0), this.v2.copy(r.body.position).negate());
    // the sun sits at the origin of the system
    for (const l of this.looks) {
      l.sun.copy(l.body.position).negate().normalize();
      l.rim?.setSun(l.sun);
    }
    for (const m of this.moonRings) m.ring.position.copy(m.parent.position);
    this.camera.position.set(
      Math.cos(this.pitch) * Math.sin(this.yaw) * this.distance,
      Math.sin(this.pitch) * this.distance,
      Math.cos(this.pitch) * Math.cos(this.yaw) * this.distance,
    );
    this.camera.lookAt(0, 0, 0);
    // the labels are projected below, before the renderer would update the camera's matrices: without this they
    // follow the picture one frame late and shake while the camera moves (19.12.2026)
    this.camera.updateMatrixWorld();
    this.camera.near = Math.max(0.5, this.distance / 2000);
    this.camera.far = this.distance * 100 + 3e5;
    this.camera.updateProjectionMatrix();

    // predicted path, segment by segment: around a planet relative to where that planet is at the start
    // of the segment (so an encounter is drawn around the planet as it will be then), else around the sun
    this.plan = plan;
    this.flat = [];
    // the body the ship circles now: paths around it (also after a maneuver) stay around where it is now, so that a
    // new orbit can be set up in front of the planet and not where the planet will be
    const frame = plan?.legs[0]?.segments[0]?.body ?? null;
    plan?.legs.forEach((leg, l) =>
      leg.segments.forEach((seg, index) => {
        if (this.flat.length >= MAX_LINES) return;
        const first = l === 0 && index === 0;
        this.flat.push({ seg, leg: l, index, anchor: first ? seg.body.position.clone() : this.anchorOf(seg, frame) });
      }),
    );
    const segs = this.flat.map((f) => f.seg);
    this.paths.forEach((line, i) => {
      const f = this.flat[i];
      const s = f?.seg;
      line.visible = !!s;
      if (!s) return;
      const anchor = f.anchor;
      const attr = line.geometry.attributes.position as BufferAttribute;
      const colors = line.geometry.attributes.color as BufferAttribute;
      const n = Math.min(s.points.length, MAX_POINTS);
      const p = s.body.def;
      const air = p.atmosphere ? p.radius + (p.seaLevel ?? 0) + p.atmosphere.top : 0;
      const base = new Color((f.leg === 0 ? SEG_COLOR : PLAN_COLOR)[f.index % 4]);
      // the points stay relative to their body and the line itself sits at the body (a double on the CPU): a heliocentric
      // sum in 32 bit has a step of 256 m at 2.4 million km, which made a 90 km orbit shimmer (19.12.2026)
      line.position.copy(anchor);
      for (let k = 0; k < n; k++) {
        const q = s.points[k];
        attr.setXYZ(k, q.x, q.y, q.z);
        this.col.copy(q.length() < air ? AIR_COLOR : base);
        colors.setXYZ(k, this.col.r, this.col.g, this.col.b);
      }
      attr.needsUpdate = true;
      colors.needsUpdate = true;
      line.geometry.setDrawRange(0, n);
    });

    // a node the ship has passed (the burn goes on past its middle): the orbit it was to give, from the node on,
    // next to the path actually flown
    if (!this.plannedLine) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(CRAFT_POINTS * 3), 3));
      this.plannedLine = new Line(g, new LineBasicMaterial({ color: 0x4d9fff, transparent: true, opacity: 0.85 }));
      this.plannedLine.frustumCulled = false;
      this.root.add(this.plannedLine);
    }
    const past = plan?.nodes.find((i) => i.node.t <= t && i.body === frame && frame !== this.sys.sun);
    this.plannedLine.visible = !!past;
    if (past && frame) {
      const pts = orbitPoints(frame.def.gm, past.pos, past.node.vPost, CRAFT_POINTS, Math.min(frame.def.soi, 400 * frame.def.radius)).points;
      const attr = this.plannedLine.geometry.attributes.position as BufferAttribute;
      const n = Math.min(pts.length, CRAFT_POINTS);
      this.plannedLine.position.copy(frame.position);
      for (let k = 0; k < n; k++) attr.setXYZ(k, pts[k].x, pts[k].y, pts[k].z);
      attr.needsUpdate = true;
      this.plannedLine.geometry.setDrawRange(0, n);
    }

    // the orbit of every other craft: only the one followed has a predicted path, so the others get their own
    // conic around their body (drawn where that body is now). Its shape is worked out five times a second,
    // like the prediction; the part inside the air is red, as for the path
    this.craftTimer -= dt;
    const again = this.craftTimer <= 0;
    if (again) this.craftTimer = 0.2;
    for (const [i, c] of others.entries()) {
      const keep = this.craftOrbits[i];
      if (again || !keep || keep.moving !== !!c.vel || keep.name !== c.name || keep.frame !== c.frame) {
        const pts = c.vel ? orbitPoints(c.frame.def.gm, c.pos, c.vel, CRAFT_POINTS, Math.min(c.frame.def.soi, 400 * c.frame.def.radius)).points : null;
        this.craftOrbits[i] = { name: c.name, frame: c.frame, moving: !!c.vel, pts: pts ?? [] };
      }
      const pts = this.craftOrbits[i].pts;
      const line = this.craftLine(i);
      line.visible = pts.length > 1;
      if (pts.length < 2) continue;
      const p = c.frame.def;
      const air = p.atmosphere ? p.radius + (p.seaLevel ?? 0) + p.atmosphere.top : 0;
      const base = this.craftCol.setHex(c.astro ? ASTRO_COLOR : CRAFT_COLOR);
      const anchor = c.frame.position;
      const attr = line.geometry.attributes.position as BufferAttribute;
      const colors = line.geometry.attributes.color as BufferAttribute;
      const n = Math.min(pts.length, CRAFT_POINTS);
      line.position.copy(anchor);
      for (let k = 0; k < n; k++) {
        const q = pts[k];
        attr.setXYZ(k, q.x, q.y, q.z);
        this.col.copy(Math.hypot(q.x, q.y, q.z) < air ? AIR_COLOR : base);
        colors.setXYZ(k, this.col.r, this.col.g, this.col.b);
      }
      attr.needsUpdate = true;
      colors.needsUpdate = true;
      line.geometry.setDrawRange(0, n);
    }
    for (let i = others.length; i < this.craftPaths.length; i++) this.craftPaths[i].visible = false;

    // labels: bodies, ship, markers
    for (const b of this.sys.bodies) {
      const seen = !this.sys.unseen.has(b);
      this.bodyMeshes.get(b)!.visible = seen;
      const ring = this.orbitRings.get(b);
      if (ring) ring.visible = seen;
    }
    for (const b of [this.sys.sun, ...this.sys.bodies]) {
      const cls = 'body' + (b === target?.body ? ' target' : '');
      if (this.sys.unseen.has(b)) {
        this.put(b.def.id, cls, null);
        continue;
      }
      const l = this.label(b.def.id, cls);
      l.el.className = 'mapLabel ' + cls + ' sym';
      this.setSym(l, this.kinds.get(b)!);
      this.put(b.def.id, cls, b.position, b.def.name);
    }
    // the one followed bright, the others paler; the astronaut has a round mark, ships a diamond
    const craftCls = (c: MapCraft, main: boolean) => 'ship' + (c.astro ? ' astro' : '') + (main ? '' : ' other') + (c.target ? ' target' : '');
    this.label('ship', craftCls(followed, true)).el.className = 'mapLabel ' + craftCls(followed, true);
    this.put('ship', craftCls(followed, true), shipHelio, followed.name);
    for (let i = 0; i < Math.max(others.length, this.othersShown); i++) {
      const c = others[i];
      if (!c) {
        this.put(`craft${i}`, 'ship other', null);
        continue;
      }
      this.label(`craft${i}`, craftCls(c, false)).el.className = 'mapLabel ' + craftCls(c, false);
      this.put(`craft${i}`, craftCls(c, false), this.v2.copy(c.pos).add(c.frame.position), c.name);
    }
    this.othersShown = others.length;
    const mark = (key: string, i: number, idx: number, text: string) => {
      const s = segs[i];
      if (!s || idx < 0) return this.put(key, 'mark', null);
      const anchor = this.flat[i].anchor;
      const alt = s.points[idx].length() - s.body.def.radius;
      this.put(key, 'mark', s.points[idx].clone().add(anchor), `${text} ${fmtDist(alt)}`);
    };
    for (let i = 0; i < MAX_LINES; i++) {
      const s = segs[i];
      mark(`pe${i}`, i, s ? s.peri : -1, 'Pe');
      mark(`ap${i}`, i, s ? s.apo : -1, 'Ap');
      // where the path crosses the reference plane (y = 0): rising = ascending node (AN), falling = descending (DN)
      let an = -1, dn = -1;
      if (s) {
        for (let k = 1; k < s.points.length && (an < 0 || dn < 0); k++) {
          const y0 = s.points[k - 1].y, y1 = s.points[k].y;
          if (y0 < 0 && y1 >= 0 && an < 0) an = k;
          else if (y0 > 0 && y1 <= 0 && dn < 0) dn = k;
        }
      }
      const nodeAt = (key: string, idx: number, text: string) => {
        if (!s || idx < 0) return this.put(key, 'mark nodeMark', null);
        const f = s.points[idx - 1], g = s.points[idx], u = f.y / (f.y - g.y || 1);
        this.put(key, 'mark nodeMark ' + (text === 'AN' ? 'an' : 'dn'), this.v2.copy(f).lerp(g, u).add(this.flat[i].anchor), text === 'AN' ? 'AN' : 'DN');
      };
      nodeAt(`an${i}`, an, 'AN');
      nodeAt(`dn${i}`, dn, 'DN');
      const endText = s && { exit: tf('verlässt {name}', { name: s.body.def.name }), enter: segs[i + 1] ? tf('erreicht {name}', { name: segs[i + 1].body.def.name }) : '', impact: tr('Aufprall'), horizon: '', node: '' }[s.end];
      if (s && endText) {
        const anchor = this.flat[i].anchor;
        this.put(`end${i}`, 'mark event', s.points.at(-1)!.clone().add(anchor), `${endText} · in ${fmtTime(s.times.at(-1)! - t)}`);
      } else this.put(`end${i}`, 'mark', null);
    }
    // a station as target has no label of its own: it gets one where it is, with the station's symbol
    const st = this.label('station', 'mark station target sym');
    st.el.className = 'mapLabel mark station target sym';
    this.setSym(st, 'station');
    this.put('station', 'mark station target sym', target?.id.startsWith('station:') ? target.position : null, target?.name ?? '');
    // target: where it is now (its own label) and where it will be at the closest approach; a body's
    // sphere of influence as a ghost there
    const a = plan?.approach;
    if (target && a) {
      // a body is shown where it will be; a craft or station near the body it belongs to, which the map
      // draws where it is now (the paths around it are drawn relative to it as well)
      const frameBody = this.plan?.legs[0]?.segments[0]?.body ?? null;
      let localRoot = frameBody;
      while (localRoot?.parent && localRoot.parent !== this.sys.sun) localRoot = localRoot.parent;
      const around = target.body ? (localRoot && localRoot !== this.sys.sun && target.body.parent === localRoot ? localRoot : null) : target.around();
      const shown = (v: Vector3) => (around ? v.clone().sub(positionAt(around, a.t)).add(around.position) : v);
      const at = shown(a.target);
      this.ghost.visible = !!target.body;
      this.ghost.position.copy(at);
      if (target.body) this.ghost.scale.setScalar(target.body.def.soi);
      this.put('ghost', 'mark ghost', at, tf('{name} bei Annäherung', { name: target.name }));
      this.put('closest', 'mark event arrow ship', shown(a.ship), tf('Schiff · nächste Annäherung {d} · in {t}', { d: fmtDist(Math.max(0, a.dist - target.radius)), t: fmtTime(a.t - t) }));
      this.put('closestTarget', 'mark event arrow tgt', at, target.name);
    } else {
      this.put('closestTarget', 'mark', null);
      this.ghost.visible = false;
      this.put('ghost', 'mark', null);
      this.put('closest', 'mark', null);
    }
    this.updateNodes(t, dt);
    renderer.render(this.scene, this.camera);
  }
}
