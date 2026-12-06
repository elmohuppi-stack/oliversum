// The map (key M): the whole system in true scale, seen from a camera that circles a focus. Small bodies
// stay visible as rings with names (HTML on top of the canvas). Shows the planets' orbits and spheres of
// influence, the predicted flight path, and, with a target, the closest approach: where the ship and
// the target will be at that moment.
import {
  AmbientLight, BufferAttribute, BufferGeometry, Color, Group, Line, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial,
  MeshLambertMaterial, PerspectiveCamera, PointLight, Scene, SphereGeometry, Vector3, type WebGLRenderer,
} from 'three';
import type { Prediction } from '../orbit/predict';
import { positionAt, type Body, type StarSystem } from '../systems/standard';
import { clamp } from '../world/noise';

const COLOR: Record<string, number> = { sun: 0xffc860, home: 0x4f9a5a, glut: 0xb0482a, duene: 0xd09a5e, frost: 0xdde8f2 };
const SEG_COLOR = [0x5fe0ff, 0xffb04a, 0xc78bff, 0x9fffb0];
const MAX_POINTS = 6000;
/** path inside an atmosphere: the drag there is not in the prediction */
const AIR_COLOR = new Color(0xff5a4a);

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

interface Label {
  el: HTMLDivElement;
  text: HTMLSpanElement;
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
  private paths: Line[] = [];
  private ghost: LineLoop;
  private overlay = document.getElementById('mapOverlay') as HTMLDivElement;
  private panel = document.getElementById('mapPanel') as HTMLDivElement;
  private labels = new Map<string, Label>();
  private focusPos = new Vector3();
  private target: Body | null = null;
  private col = new Color();
  private v = new Vector3();

  constructor(private sys: StarSystem, private onTarget: (b: Body | null) => void) {
    this.scene.background = new Color(0x02030a);
    this.scene.add(this.root);
    this.scene.add(new AmbientLight(0xffffff, 0.35));
    const light = new PointLight(0xffffff, 2.2, 0, 0);
    this.root.add(light);
    for (const b of [sys.sun, ...sys.bodies]) {
      const g = new Group();
      const mat = b === sys.sun ? new MeshBasicMaterial({ color: COLOR.sun }) : new MeshLambertMaterial({ color: COLOR[b.def.id] ?? 0x888888 });
      g.add(new Mesh(new SphereGeometry(b.def.radius, 48, 32), mat));
      if (b !== sys.sun) {
        g.add(circle(b.def.soi, 0x6a8aaa, 0.35, 128));
        if (b.def.atmosphere) g.add(circle(b.def.radius + (b.def.seaLevel ?? 0) + b.def.atmosphere.top, 0xff5a4a, 0.45, 96));
        this.root.add(circle(b.orbit!.a, 0x3a5a7a, 0.55));
      }
      this.root.add(g);
      this.bodyMeshes.set(b, g);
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
        const next = this.target === b ? null : b;
        this.onTarget(next);
        this.renderPanel(next);
      });
    }
    this.ghost = circle(1, 0xffb04a, 0.8, 64);
    this.root.add(this.ghost);
    this.distance = sys.bodies[0].orbit!.a * 1.2;
  }

  /** shows or hides the map; the list of bodies on the side is rebuilt each time */
  toggle(target: Body | null) {
    this.open = !this.open;
    this.overlay.classList.toggle('hidden', !this.open);
    document.body.classList.toggle('mapOpen', this.open);
    if (this.open) this.renderPanel(target);
  }

  setFocus(b: Body | null, target: Body | null) {
    this.focus = b;
    // frame the new focus: a body fills a good part of the view, the ship sees its surroundings
    this.distance = b ? (b === this.sys.sun ? b.def.radius * 12 : b.def.soi * 2.5) : this.sys.bodies[0].def.soi * 1.5;
    this.renderPanel(target);
  }

  /** Tab: ship, then each body in turn */
  nextFocus(target: Body | null) {
    const all: (Body | null)[] = [null, this.sys.sun, ...this.sys.bodies];
    this.setFocus(all[(all.indexOf(this.focus) + 1) % all.length], target);
  }

  look(dx: number, dy: number) {
    this.yaw -= dx;
    this.pitch = clamp(this.pitch + dy, -1.5, 1.5);
  }

  zoom(steps: number) {
    this.distance = clamp(this.distance * Math.pow(1.15, steps), 30, 3e6);
  }

  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  private renderPanel(target: Body | null) {
    this.target = target;
    this.panel.replaceChildren();
    const row = (name: string, b: Body | null) => {
      const r = document.createElement('div');
      r.className = 'mapRow' + (this.focus === b ? ' on' : '');
      const n = document.createElement('button');
      n.textContent = name;
      n.title = 'Ansicht auf diesen Körper';
      n.addEventListener('click', () => this.setFocus(b, target));
      r.append(n);
      if (b && b !== this.sys.sun) {
        const t = document.createElement('button');
        t.className = 'tgt' + (target === b ? ' on' : '');
        t.textContent = target === b ? 'Ziel ✓' : 'Ziel';
        t.title = 'Als Ziel wählen (nochmal: Ziel aufheben)';
        t.addEventListener('click', () => {
          const next = target === b ? null : b;
          this.onTarget(next);
          this.renderPanel(next);
        });
        r.append(t);
      }
      this.panel.append(r);
    };
    row('Falke', null);
    row('Sonne', this.sys.sun);
    for (const b of this.sys.bodies) row(b.def.name, b);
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

  update(renderer: WebGLRenderer, t: number, shipBody: Body, shipPos: Vector3, pred: Prediction | null, target: Body | null) {
    this.target = target;
    const shipHelio = this.v.copy(shipPos).add(shipBody.position).clone();
    if (this.focus) this.focusPos.copy(this.focus.position);
    else this.focusPos.copy(shipHelio);
    // floating origin: the focus sits at the render origin
    this.root.position.copy(this.focusPos).negate();
    for (const [b, g] of this.bodyMeshes) g.position.copy(b.position);
    this.camera.position.set(
      Math.cos(this.pitch) * Math.sin(this.yaw) * this.distance,
      Math.sin(this.pitch) * this.distance,
      Math.cos(this.pitch) * Math.cos(this.yaw) * this.distance,
    );
    this.camera.lookAt(0, 0, 0);
    this.camera.near = Math.max(0.5, this.distance / 2000);
    this.camera.far = this.distance * 100 + 3e5;
    this.camera.updateProjectionMatrix();

    // predicted path, segment by segment: around a planet relative to where that planet is at the start
    // of the segment (so an encounter is drawn around the planet as it will be then), else around the sun
    const segs = pred?.segments ?? [];
    this.paths.forEach((line, i) => {
      const s = segs[i];
      line.visible = !!s;
      if (!s) return;
      const anchor = i === 0 ? s.body.position : positionAt(s.body, s.times[0], new Vector3());
      const attr = line.geometry.attributes.position as BufferAttribute;
      const colors = line.geometry.attributes.color as BufferAttribute;
      const n = Math.min(s.points.length, MAX_POINTS);
      const p = s.body.def;
      const air = p.atmosphere ? p.radius + (p.seaLevel ?? 0) + p.atmosphere.top : 0;
      const base = new Color(SEG_COLOR[i]);
      for (let k = 0; k < n; k++) {
        const q = s.points[k];
        attr.setXYZ(k, q.x + anchor.x, q.y + anchor.y, q.z + anchor.z);
        this.col.copy(q.length() < air ? AIR_COLOR : base);
        colors.setXYZ(k, this.col.r, this.col.g, this.col.b);
      }
      attr.needsUpdate = true;
      colors.needsUpdate = true;
      line.geometry.setDrawRange(0, n);
    });

    // labels: bodies, ship, markers
    for (const b of [this.sys.sun, ...this.sys.bodies]) {
      const cls = 'body' + (b === target ? ' target' : '');
      this.label(b.def.id, cls).el.className = 'mapLabel ' + cls;
      this.put(b.def.id, cls, b.position, b.def.name);
    }
    this.put('ship', 'ship', shipHelio, 'Falke');
    const mark = (key: string, i: number, idx: number, text: string) => {
      const s = segs[i];
      if (!s || idx < 0) return this.put(key, 'mark', null);
      const anchor = i === 0 ? s.body.position : positionAt(s.body, s.times[0], new Vector3());
      const alt = s.points[idx].length() - s.body.def.radius;
      this.put(key, 'mark', s.points[idx].clone().add(anchor), `${text} ${fmtDist(alt)}`);
    };
    for (let i = 0; i < 4; i++) {
      const s = segs[i];
      mark(`pe${i}`, i, s ? s.peri : -1, 'Pe');
      mark(`ap${i}`, i, s ? s.apo : -1, 'Ap');
      const endText = s && { exit: `verlässt ${s.body.def.name}`, enter: segs[i + 1] ? `erreicht ${segs[i + 1].body.def.name}` : '', impact: 'Aufprall', horizon: '' }[s.end];
      if (s && endText) {
        const anchor = i === 0 ? s.body.position : positionAt(s.body, s.times[0], new Vector3());
        this.put(`end${i}`, 'mark event', s.points.at(-1)!.clone().add(anchor), `${endText} · in ${fmtTime(s.times.at(-1)! - t)}`);
      } else this.put(`end${i}`, 'mark', null);
    }
    // target: where it is now (its own label) and where it will be at the closest approach
    const a = pred?.approach;
    if (target && a) {
      this.ghost.visible = true;
      this.ghost.position.copy(a.target);
      this.ghost.scale.setScalar(target.def.soi);
      this.put('ghost', 'mark ghost', a.target, `${target.def.name} bei Annäherung`);
      this.put('closest', 'mark event', a.ship, `nächste Annäherung ${fmtDist(Math.max(0, a.dist - target.def.radius))} · in ${fmtTime(a.t - t)}`);
    } else {
      this.ghost.visible = false;
      this.put('ghost', 'mark', null);
      this.put('closest', 'mark', null);
    }
    renderer.render(this.scene, this.camera);
  }
}
