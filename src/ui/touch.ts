// Touch controls for phones and tablets: two sticks, buttons that change with what one controls, dragging
// on the free screen to look around and two fingers to zoom. The buttons press the keys the player has
// bound, so the game reads them like the keyboard; the sticks are read directly (left, right).
import type { Action, Bindings } from '../input/bindings';
import type { Input } from '../input/input';
import { tr } from '../i18n';

/** what is controlled: the buttons and sticks follow it */
export type TouchContext = 'landed' | 'hover' | 'flight' | 'full' | 'foot' | 'map' | 'none';

export interface Stick {
  x: number;
  /** + = pulled down (back), like the mouse stick */
  y: number;
}

/** a button: tapped (pressed once) or held (down while touched) */
interface Btn {
  label: string;
  action: Action;
  hold?: boolean;
}

const TAP = (label: string, action: Action): Btn => ({ label, action });
const HOLD = (label: string, action: Action): Btn => ({ label, action, hold: true });

/** the buttons on the left (modes, getting in and out) and on the right (what to do now) */
const LAYOUT: Record<TouchContext, { left: Btn[]; right: Btn[]; sticks: boolean }> = {
  landed: { left: [TAP('Rollen', 'toggleFlight'), TAP('Ganz', 'toggleFull'), TAP('Aussteigen', 'board')], right: [TAP('Ziel', 'target'), HOLD('Bremse', 'brake')], sticks: true },
  hover: { left: [TAP('Flug', 'toggleFlight'), TAP('Ganz', 'toggleFull')], right: [TAP('Ziel', 'target'), TAP('Auto', 'autopilot'), HOLD('Abgleich', 'matchTarget'), HOLD('Bremse', 'brake')], sticks: true },
  flight: { left: [TAP('Schweben', 'toggleFlight'), TAP('Ganz', 'toggleFull'), TAP('Voll', 'throttleFull'), TAP('Null', 'throttleCut')], right: [TAP('Ziel', 'target'), TAP('Auto', 'autopilot'), TAP('Manöver', 'alignNode'), HOLD('Abgleich', 'matchTarget')], sticks: true },
  // like a cross: the rows fill from below, so links, runter, rechts below and hoch above between the two
  full: { left: [HOLD('links', 'gLeft'), HOLD('runter', 'gDown'), HOLD('rechts', 'gRight'), TAP('Ganz aus', 'toggleFull'), HOLD('hoch', 'gUp'), TAP('Aus- steigen', 'board')], right: [TAP('Ziel', 'target'), TAP('Manöver', 'alignNode'), HOLD('Abgleich', 'matchTarget'), HOLD('Bremse', 'brake')], sticks: true },
  foot: { left: [TAP('Einsteigen', 'board')], right: [TAP('Sprung', 'aJump'), HOLD('Jet ▲', 'aUp'), HOLD('Jet ▼', 'aDown')], sticks: true },
  map: { left: [], right: [TAP('Nächster', 'mapNext'), TAP('Ziel', 'target')], sticks: false },
  none: { left: [], right: [], sticks: false },
};

/** the bar at the top: always there */
const TOP: Btn[] = [TAP('Karte', 'map'), TAP('Heft +', 'notebookWrite'), TAP('Heft', 'notebookRead'), TAP('Kamera', 'cameraMode'), TAP('Zeit −', 'warpDown'), TAP('Zeit +', 'warpUp'), TAP('◀', 'prevCraft'), TAP('▶', 'nextCraft')];

/** how far the finger goes for full deflection, px */
const REACH = 55;
/** two fingers: this many px closer or apart is one zoom step */
const PINCH_STEP = 28;

class TouchStick {
  value: Stick = { x: 0, y: 0 };
  readonly el: HTMLDivElement;
  private knob: HTMLDivElement;
  private id = -1;
  private cx = 0;
  private cy = 0;

  constructor(parent: HTMLElement, side: 'left' | 'right') {
    this.el = document.createElement('div');
    this.el.className = `tStick ${side}`;
    this.knob = document.createElement('div');
    this.knob.className = 'tKnob';
    this.el.append(this.knob);
    parent.append(this.el);
    this.el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.id >= 0) return;
      this.id = e.pointerId;
      this.el.setPointerCapture(e.pointerId);
      const r = this.el.getBoundingClientRect();
      this.cx = r.left + r.width / 2;
      this.cy = r.top + r.height / 2;
      this.move(e.clientX, e.clientY);
    });
    this.el.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.id) this.move(e.clientX, e.clientY);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.id) return;
      this.id = -1;
      this.value.x = this.value.y = 0;
      this.knob.style.transform = '';
    };
    this.el.addEventListener('pointerup', end);
    this.el.addEventListener('pointercancel', end);
  }

  private move(x: number, y: number) {
    let dx = (x - this.cx) / REACH, dy = (y - this.cy) / REACH;
    const l = Math.hypot(dx, dy);
    if (l > 1) {
      dx /= l;
      dy /= l;
    }
    this.value.x = dx;
    this.value.y = dy;
    this.knob.style.transform = `translate(${dx * REACH}px, ${dy * REACH}px)`;
  }

  release() {
    this.id = -1;
    this.value.x = this.value.y = 0;
    this.knob.style.transform = '';
  }
}

export class TouchControls {
  private root = document.createElement('div');
  private top = document.createElement('div');
  private leftCol = document.createElement('div');
  private rightCol = document.createElement('div');
  private l: TouchStick;
  private r: TouchStick;
  private ctx: TouchContext | null = null;
  private on = false;
  /** fingers on the free screen: one looks around, two zoom */
  private fingers = new Map<number, { x: number; y: number }>();
  private pinch = 0;

  constructor(private input: Input, private bindings: () => Bindings, onMenu: () => void, canvas: HTMLElement) {
    this.root.id = 'touch';
    this.root.className = 'hidden';
    this.top.className = 'tTop';
    this.leftCol.className = 'tCol left';
    this.rightCol.className = 'tCol right';
    const menu = document.createElement('button');
    menu.className = 'tBtn menu';
    menu.textContent = '☰';
    menu.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      onMenu();
    });
    this.top.append(menu, ...TOP.map((b) => this.button(b)));
    this.root.append(this.top, this.leftCol, this.rightCol);
    this.l = new TouchStick(this.root, 'left');
    this.r = new TouchStick(this.root, 'right');
    document.body.append(this.root);

    // the free screen (the 3D view or the map): drag to look, two fingers to zoom
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.on || e.pointerType !== 'touch') return;
      this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.fingers.size === 2) this.pinch = this.spread();
    });
    canvas.addEventListener('pointermove', (e) => {
      const f = this.fingers.get(e.pointerId);
      if (!f) return;
      if (this.fingers.size === 1) this.input.addLook(e.clientX - f.x, e.clientY - f.y);
      f.x = e.clientX;
      f.y = e.clientY;
      if (this.fingers.size === 2) {
        const d = this.spread();
        while (d - this.pinch > PINCH_STEP) {
          this.input.addWheel(-1);
          this.pinch += PINCH_STEP;
        }
        while (this.pinch - d > PINCH_STEP) {
          this.input.addWheel(1);
          this.pinch -= PINCH_STEP;
        }
      }
    });
    const up = (e: PointerEvent) => {
      this.fingers.delete(e.pointerId);
      if (this.fingers.size === 2) this.pinch = this.spread();
    };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
  }

  private spread() {
    const [a, b] = [...this.fingers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  private button(b: Btn) {
    const el = document.createElement('button');
    el.className = 'tBtn' + (b.hold ? ' hold' : '');
    el.textContent = tr(b.label);
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const code = this.bindings()[b.action];
      if (!code) return;
      el.setPointerCapture(e.pointerId);
      el.classList.add('down');
      if (b.hold) this.input.hold(code, true);
      else this.input.tap(code);
    });
    const end = () => {
      el.classList.remove('down');
      if (b.hold) {
        const code = this.bindings()[b.action];
        if (code) this.input.hold(code, false);
      }
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    return el;
  }

  /** shown or not (the input mode, and not while a menu is open) */
  show(on: boolean) {
    if (on === this.on) return;
    this.on = on;
    this.root.classList.toggle('hidden', !on);
    if (!on) this.reset();
  }

  /** the buttons and sticks for what is controlled now */
  setContext(ctx: TouchContext) {
    if (ctx === this.ctx) return;
    // what was held is let go: a button that disappears never gets its finger lifted
    this.reset();
    this.ctx = ctx;
    const lay = LAYOUT[ctx];
    this.leftCol.replaceChildren(...lay.left.map((b) => this.button(b)));
    this.rightCol.replaceChildren(...lay.right.map((b) => this.button(b)));
    // more than four: three a row, so they stay in two rows
    this.leftCol.classList.toggle('many', lay.left.length > 4);
    this.rightCol.classList.toggle('many', lay.right.length > 4);
    this.l.el.classList.toggle('hidden', !lay.sticks);
    this.r.el.classList.toggle('hidden', !lay.sticks);
  }

  private reset() {
    this.l.release();
    this.r.release();
    this.fingers.clear();
    for (const b of Object.values(LAYOUT).flatMap((x) => [...x.left, ...x.right])) {
      if (!b.hold) continue;
      const code = this.bindings()[b.action];
      if (code) this.input.hold(code, false);
    }
    this.root.querySelectorAll('.tBtn.down').forEach((x) => x.classList.remove('down'));
  }

  /** left stick: moving (hover: sideways and up/down, flight: yaw and throttle, on foot: walking) */
  get left(): Stick {
    return this.l.value;
  }

  /** right stick: turning (hover: turn and forward, flight and full control: pitch and roll, on foot: look) */
  get right(): Stick {
    return this.r.value;
  }
}

/** a device that is mainly touched (phone, tablet) */
export const touchDevice = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
