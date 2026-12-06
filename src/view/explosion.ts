// The ship blowing up: a white flash, a fireball that swells and goes dark, a ring of smoke, and
// pieces of the hull flying off and falling. Drawn at the render origin, where the ship was; while it
// plays the ship stands still, so the origin stays put.
import {
  AdditiveBlending, BoxGeometry, Color, DoubleSide, Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PointLight,
  SphereGeometry, Vector3,
} from 'three';

const PIECES = 36;
const LIFE = 2.5;

export class Explosion {
  readonly group = new Group();
  private t = LIFE;
  private flash: Mesh;
  private fire: Mesh;
  private smoke: Mesh[] = [];
  private puff: Vector3[] = [];
  private light = new PointLight(0xffb060, 0, 400, 1.5);
  private debris: InstancedMesh;
  private pos: Vector3[] = [];
  private vel: Vector3[] = [];
  private spin: Vector3[] = [];
  private down = new Vector3();
  private up = new Vector3();
  private dummy = new Object3D();

  constructor() {
    const ball = new SphereGeometry(1, 24, 16);
    this.flash = new Mesh(ball, new MeshBasicMaterial({ color: 0xfff6e0, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false, side: DoubleSide }));
    this.fire = new Mesh(ball, new MeshBasicMaterial({ color: 0xff7a1a, transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide }));
    const lump = new SphereGeometry(1, 12, 8);
    for (let i = 0; i < 9; i++) {
      this.smoke.push(new Mesh(lump, new MeshBasicMaterial({ color: 0x2a2622, transparent: true, depthWrite: false, side: DoubleSide })));
      this.puff.push(new Vector3());
    }
    this.debris = new InstancedMesh(new BoxGeometry(1, 0.3, 0.7), new MeshStandardMaterial({ color: 0x4a5260, roughness: 0.7, metalness: 0.4 }), PIECES);
    this.debris.castShadow = true;
    for (let i = 0; i < PIECES; i++) {
      this.pos.push(new Vector3());
      this.vel.push(new Vector3());
      this.spin.push(new Vector3());
    }
    this.group.add(...this.smoke, this.fire, this.flash, this.debris, this.light);
    this.group.visible = false;
  }

  get playing() {
    return this.t < LIFE;
  }

  /** starts at the render origin; up = away from the planet, vel = the ship's speed at the impact */
  start(up: Vector3, vel: Vector3, gravity: number) {
    this.t = 0;
    this.down.copy(up).multiplyScalar(-gravity);
    // the pieces keep a little of the ship's motion, bounced off the ground
    const along = vel.clone().addScaledVector(up, -vel.dot(up)).multiplyScalar(0.25);
    for (let i = 0; i < PIECES; i++) {
      const v = this.vel[i].set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      if (v.dot(up) < 0) v.addScaledVector(up, -1.6 * v.dot(up));
      v.multiplyScalar(8 + Math.random() * 22).add(along);
      this.pos[i].copy(v).multiplyScalar(0.05);
      this.spin[i].set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14);
    }
    // smoke puffs drift outwards and rise
    for (const p of this.puff) {
      p.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      if (p.dot(up) < 0) p.addScaledVector(up, -1.5 * p.dot(up));
      p.multiplyScalar(3 + Math.random() * 4).addScaledVector(up, 2 + Math.random() * 3);
    }
    this.up.copy(up);
    this.group.visible = true;
  }

  stop() {
    this.t = LIFE;
    this.group.visible = false;
  }

  update(dt: number) {
    if (!this.playing) {
      this.group.visible = false;
      return;
    }
    this.t += dt;
    const t = this.t;
    const flash = Math.max(0, 1 - t / 0.25);
    this.flash.scale.setScalar(3 + 11 * Math.sqrt(Math.min(1, t / 0.25)));
    (this.flash.material as MeshBasicMaterial).opacity = flash * 0.8;
    const fire = Math.min(1, t / 0.12) * Math.max(0, 1 - t / 1.3);
    this.fire.scale.setScalar(3 + 9 * (1 - Math.exp(-t * 4)));
    const m = this.fire.material as MeshBasicMaterial;
    m.opacity = fire;
    m.color.copy(FIRE_HOT).lerp(FIRE_COOL, Math.min(1, t / 0.9));
    const grow = 1 - Math.exp(-t * 1.8);
    this.smoke.forEach((m, i) => {
      m.scale.setScalar((2.5 + (i % 3)) * (0.6 + 1.4 * grow));
      m.position.copy(this.puff[i]).multiplyScalar(0.3 + grow).addScaledVector(this.up, 2.5 * t);
      (m.material as MeshBasicMaterial).opacity = Math.min(0.55, t * 1.5) * Math.max(0, 1 - t / LIFE);
    });
    this.light.intensity = 4000 * (flash + 0.5 * fire);
    for (let i = 0; i < PIECES; i++) {
      this.vel[i].addScaledVector(this.down, dt);
      this.pos[i].addScaledVector(this.vel[i], dt);
      this.dummy.position.copy(this.pos[i]);
      this.dummy.rotation.set(this.spin[i].x * t, this.spin[i].y * t, this.spin[i].z * t);
      this.dummy.scale.setScalar(0.4 + (i % 5) * 0.25);
      this.dummy.updateMatrix();
      this.debris.setMatrixAt(i, this.dummy.matrix);
    }
    this.debris.instanceMatrix.needsUpdate = true;
  }
}

const FIRE_HOT = new Color(0xffd27a), FIRE_COOL = new Color(0x8a2a08);
