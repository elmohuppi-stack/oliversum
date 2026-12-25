// Navball (after KSP): a ball that shows the sky (blue) and the ground (brown) around the ship as seen
// from the ship's nose, with the directions that matter for flying orbits: prograde and retrograde
// (along the velocity), normal and antinormal (across the orbit plane), radial (away from the body and
// towards it) and the target. "Up" is away from the body the ship is in, "north" is the system's pole.
// Drawn with its own small WebGL canvas; the markers are HTML on top.
import {
  Matrix3, Matrix4, Mesh, OrthographicCamera, PlaneGeometry, Quaternion, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three';
import { Gauges } from './gauges';
import { VEC } from './vecicons';
import { tr, tf } from '../i18n';

const SIZE = 180;

const FRAG = /* glsl */ `
  uniform mat3 uRot;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    // view direction on the ball, in the ship's display frame (right, up, forward) -> horizon frame (east, up, north)
    vec3 h = uRot * vec3(p.x, p.y, sqrt(1.0 - r2));
    float lat = degrees(asin(clamp(h.y, -1.0, 1.0)));
    float lon = degrees(atan(h.x, h.z));
    vec3 col = h.y > 0.0 ? vec3(0.17, 0.46, 0.78) : vec3(0.52, 0.33, 0.17);
    float w = fwidth(lat) + 1e-4;
    // latitude lines every 10 degrees, meridians every 30
    float dLat = abs(fract(lat / 10.0 + 0.5) - 0.5) * 10.0;
    col = mix(col, vec3(1.0), (1.0 - smoothstep(0.0, w * 1.3, dLat)) * 0.32);
    float dLon = abs(fract(lon / 30.0 + 0.5) - 0.5) * 30.0 * cos(radians(lat));
    col = mix(col, vec3(1.0), (1.0 - smoothstep(0.0, w * 1.3, dLon)) * 0.22 * step(abs(lat), 80.0));
    // horizon
    col = mix(col, vec3(1.0), 1.0 - smoothstep(w * 0.8, w * 2.4, abs(lat)));
    // round shading and a dark rim
    col *= 0.55 + 0.45 * sqrt(1.0 - r2);
    col *= smoothstep(1.0, 0.94, sqrt(r2)) * 0.6 + 0.4;
    gl_FragColor = vec4(col, 1.0);
  }
`;
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

type MarkerKey = 'pro' | 'retro' | 'normal' | 'anti' | 'radOut' | 'radIn' | 'tgt' | 'antiTgt' | 'node';
const MARKERS: [MarkerKey, string, string][] = [
  ['pro', VEC.pro, 'Prograd: in Flugrichtung'],
  ['retro', VEC.retro, 'Retrograd: gegen die Flugrichtung'],
  ['normal', VEC.normal, 'Normal: quer zur Bahnebene'],
  ['anti', VEC.anti, 'Antinormal'],
  ['radOut', VEC.radOut, 'Radial: vom Körper weg'],
  ['radIn', VEC.radIn, 'Radial: zum Körper hin'],
  ['tgt', VEC.tgt, 'Zum Ziel'],
  ['antiTgt', VEC.antiTgt, 'Vom Ziel weg'],
  ['node', VEC.node, 'Manöver: in diese Richtung brennen'],
];

const COMPASS: [string, Vector3][] = [
  ['N', new Vector3(0, 0, 1)], ['O', new Vector3(1, 0, 0)], ['S', new Vector3(0, 0, -1)], ['W', new Vector3(-1, 0, 0)],
];

export interface NavInput {
  rot: Quaternion;
  /** ship position relative to the reference body (radial direction, orbit plane) */
  pos: Vector3;
  /** velocity relative to the reference (body or target) */
  vel: Vector3;
  /** direction to the target, or null */
  toTarget: Vector3 | null;
  /** true: the velocity is relative to the target; normal and radial are left out */
  targetMode: boolean;
  label: string;
  /** direction of the next maneuver burn, or null */
  node: Vector3 | null;
  /** for the gauges: vertical speed (m/s, relative to the body), thrust (0..1 of the most), felt acceleration (m/s²) */
  vUp: number;
  thrust: number;
  acc: number;
  /** the body's north pole (unit, its spin axis); east is where its ground turns to */
  north: Vector3;
}

export class Navball {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mat: ShaderMaterial;
  private marks = new Map<MarkerKey, HTMLElement>();
  private compass: HTMLElement[] = [];
  private head: HTMLElement;
  private speed: HTMLElement;
  private gauges = new Gauges();
  // scratch
  private east = new Vector3();
  private north = new Vector3();
  private up = new Vector3();
  private m4 = new Matrix4();
  private r4 = new Matrix4();
  private toDisplay = new Matrix4();
  private v = new Vector3();
  private w = new Vector3();
  private fwd = new Vector3();

  constructor(private root: HTMLElement) {
    this.renderer = new WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(SIZE, SIZE);
    const ball = root.querySelector('.ball') as HTMLElement;
    ball.prepend(this.renderer.domElement);
    ball.before(this.gauges.el);
    this.mat = new ShaderMaterial({ uniforms: { uRot: { value: new Matrix3() } }, vertexShader: VERT, fragmentShader: FRAG, depthTest: false });
    this.scene.add(new Mesh(new PlaneGeometry(2, 2), this.mat));
    for (const [k, glyph, title] of MARKERS) {
      const el = document.createElement('i');
      el.className = `nm ${k}`;
      if (glyph.startsWith('<')) el.innerHTML = glyph; else el.textContent = glyph;
      el.title = tr(title);
      ball.append(el);
      this.marks.set(k, el);
    }
    for (const [name] of COMPASS) {
      const el = document.createElement('b');
      el.className = 'nc';
      el.textContent = tr(name);
      ball.append(el);
      this.compass.push(el);
    }
    this.head = root.querySelector('.head') as HTMLElement;
    this.speed = root.querySelector('.spd') as HTMLElement;
  }

  /** places an element at a world direction on the ball; hidden on the far side */
  private place(el: HTMLElement, worldDir: Vector3 | null) {
    if (!worldDir || worldDir.lengthSq() < 1e-12) {
      el.style.display = 'none';
      return;
    }
    this.v.copy(worldDir).normalize().applyMatrix4(this.toDisplay);
    if (this.v.z <= 0.02) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'block';
    el.style.transform = `translate(${(this.v.x * SIZE) / 2}px, ${(-this.v.y * SIZE) / 2}px)`;
  }

  update(n: NavInput) {
    // horizon frame: up away from the body, north towards its pole (the spin axis; −y for one that does not turn)
    this.up.copy(n.pos).normalize();
    this.north.copy(n.north).addScaledVector(this.up, -n.north.dot(this.up));
    if (this.north.lengthSq() < 1e-8) this.north.set(1, 0, 0).addScaledVector(this.up, -this.up.x);
    this.north.normalize();
    this.east.crossVectors(this.north, this.up);
    // display frame (right, up, forward) = ship frame with x flipped (the ship's +x points left)
    this.r4.makeRotationFromQuaternion(n.rot);
    this.m4.makeBasis(this.east, this.up, this.north).transpose().multiply(this.r4).multiply(new Matrix4().makeScale(-1, 1, 1));
    (this.mat.uniforms.uRot.value as Matrix3).setFromMatrix4(this.m4);
    // world -> display: the inverse of rotation · flip
    this.toDisplay.makeScale(-1, 1, 1).multiply(this.r4.clone().transpose());
    this.renderer.render(this.scene, this.camera);

    const speed = n.vel.length();
    const pro = speed > 0.05 ? this.w.copy(n.vel).divideScalar(speed) : null;
    this.place(this.marks.get('pro')!, pro);
    this.place(this.marks.get('retro')!, pro && pro.clone().negate());
    let normal: Vector3 | null = null, radial: Vector3 | null = null;
    if (!n.targetMode && pro) {
      normal = new Vector3().crossVectors(n.pos, n.vel);
      if (normal.lengthSq() > 1e-9) normal.normalize();
      else normal = null;
      radial = n.pos.clone().addScaledVector(pro, -n.pos.dot(pro));
      if (radial.lengthSq() > 1e-9) radial.normalize();
      else radial = null;
    }
    this.place(this.marks.get('normal')!, normal);
    this.place(this.marks.get('anti')!, normal && normal.clone().negate());
    this.place(this.marks.get('radOut')!, radial);
    this.place(this.marks.get('radIn')!, radial && radial.clone().negate());
    this.place(this.marks.get('tgt')!, n.toTarget);
    this.place(this.marks.get('antiTgt')!, n.toTarget && n.toTarget.clone().negate());
    this.place(this.marks.get('node')!, n.node);
    COMPASS.forEach(([, h], i) => {
      this.v.set(0, 0, 0).addScaledVector(this.east, h.x).addScaledVector(this.north, h.z);
      this.place(this.compass[i], this.v.clone());
    });

    // heading and pitch of the nose, speed
    this.fwd.set(0, 0, 1).applyQuaternion(n.rot);
    const hdg = (Math.atan2(this.fwd.dot(this.east), this.fwd.dot(this.north)) * 180) / Math.PI;
    const pitch = (Math.asin(Math.max(-1, Math.min(1, this.fwd.dot(this.up)))) * 180) / Math.PI;
    this.head.textContent = tf('Kurs {hdg}° · Neigung {pitch}°', { hdg: String(Math.round((hdg + 360) % 360)).padStart(3, '0'), pitch: `${pitch >= 0 ? '+' : ''}${Math.round(pitch)}` });
    this.speed.textContent = `${n.label} · ${speed.toFixed(1)} m/s`;
    this.root.classList.toggle('tgtMode', n.targetMode);
    this.gauges.update(n.vUp, n.thrust, n.acc);
  }
}
