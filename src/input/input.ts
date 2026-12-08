// Raw input: which keys are down, key presses, a virtual mouse stick and camera dragging.
// Mapping keys to ship controls happens in controls.ts.
import { normalizeCode } from './bindings';

export class Input {
  private down = new Set<string>();
  private pressed = new Set<string>();
  /** keys held by touch buttons */
  private touchHeld = new Set<string>();
  /** virtual stick from mouse movement while the pointer is locked, -1..1 each; y + = mouse pulled back */
  stick = { x: 0, y: 0 };
  /** right mouse button held in mouse mode, or any button dragged in keyboard mode: the mouse moves the camera */
  looking = false;
  /** on foot with the pointer locked: the mouse looks around instead of moving the stick */
  mouseLook = false;
  private lookX = 0;
  private lookY = 0;
  private wheel = 0;
  locked = false;
  stickRange = 260;
  /** keys the game uses, so the browser does not act on them */
  captured = new Set<string>();
  /** a key listener that takes keys first (rebinding in the settings) */
  grab: ((code: string) => void) | null = null;
  /** key that latches the keys held with it; pressed alone it releases them */
  latchCode = 'CapsLock';
  /** keys that count as held although they were let go */
  latched = new Set<string>();
  onLatch: ((keys: string[]) => void) | null = null;
  private capsOn: boolean | null = null;

  constructor(private canvas: HTMLElement) {
    addEventListener('keydown', (e) => {
      // typing in a field (a number, a save's name) is not flying
      if (e.target instanceof HTMLInputElement && !this.grab) return;
      const code = normalizeCode(e.code);
      if (this.grab) {
        e.preventDefault();
        this.grab(code);
        return;
      }
      if (code === this.latchCode) {
        e.preventDefault();
        if (code === 'CapsLock') this.capsEvent(e);
        else if (!e.repeat) this.toggleLatch();
        return;
      }
      if (this.captured.has(code)) e.preventDefault();
      if (!e.repeat) this.pressed.add(code);
      this.down.add(code);
    });
    addEventListener('keyup', (e) => {
      const code = normalizeCode(e.code);
      if (code === 'CapsLock' && this.latchCode === 'CapsLock' && !this.grab) this.capsEvent(e);
      this.down.delete(code);
    });
    addEventListener('blur', () => this.down.clear());
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', (e) => {
      if (this.locked ? e.button === 2 : true) this.looking = true;
    });
    addEventListener('mouseup', () => (this.looking = false));
    addEventListener('mousemove', (e) => {
      if (this.looking || (this.mouseLook && this.locked)) {
        this.lookX += e.movementX;
        this.lookY += e.movementY;
      } else if (this.locked) {
        this.stick.x = Math.max(-1, Math.min(1, this.stick.x + e.movementX / this.stickRange));
        this.stick.y = Math.max(-1, Math.min(1, this.stick.y + e.movementY / this.stickRange));
      }
    });
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.wheel += Math.sign(e.deltaY); }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === canvas;
      this.looking = false;
      if (!this.locked) this.down.clear();
    });
  }

  /**
   * Caps Lock: macOS sends keydown when it turns on and keyup when it turns off, other systems send both
   * on every press. The lock state itself changes once per press everywhere, so that is what counts.
   */
  private capsEvent(e: KeyboardEvent) {
    const on = e.getModifierState('CapsLock');
    if (this.capsOn === null) {
      // first event: we do not know the state before, so a keydown is a press
      this.capsOn = on;
      if (e.type === 'keydown') this.toggleLatch();
      return;
    }
    if (on === this.capsOn) return;
    this.capsOn = on;
    this.toggleLatch();
  }

  /** with keys held: hold them on (in addition to those already held on); alone: let all go */
  private toggleLatch() {
    const held = [...this.down].filter((c) => c !== this.latchCode);
    if (held.length === 0) this.latched.clear();
    else for (const c of held) this.latched.add(c);
    this.onLatch?.([...this.latched]);
  }

  releaseLatch() {
    if (this.latched.size === 0) return;
    this.latched.clear();
    this.onLatch?.([]);
  }

  lock() {
    this.canvas.requestPointerLock?.();
  }
  unlock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  isDown(code: string): boolean {
    return this.down.has(code) || this.latched.has(code) || this.touchHeld.has(code);
  }

  /** a touch button pressed once, like a key press */
  tap(code: string) {
    this.pressed.add(code);
  }

  /** a touch button held down or let go */
  hold(code: string, on: boolean) {
    if (on) {
      if (!this.touchHeld.has(code)) this.pressed.add(code);
      this.touchHeld.add(code);
    } else this.touchHeld.delete(code);
  }

  /** looking around by dragging a finger, px */
  addLook(dx: number, dy: number) {
    this.lookX += dx;
    this.lookY += dy;
  }

  /** zoom steps (pinching), like the mouse wheel */
  addWheel(steps: number) {
    this.wheel += steps;
  }

  /** true once per key press */
  took(code: string): boolean {
    const had = this.pressed.has(code);
    this.pressed.delete(code);
    return had;
  }

  centerStick() {
    this.stick.x = this.stick.y = 0;
  }

  /** the player's choice: camera movement turned round, left-right and up-down */
  invertLook = { x: false, y: false };

  /** camera drag in pixels since the last call, turned round as the player chose */
  look(): { dx: number; dy: number } {
    const r = { dx: this.invertLook.x ? -this.lookX : this.lookX, dy: this.invertLook.y ? -this.lookY : this.lookY };
    this.lookX = this.lookY = 0;
    return r;
  }

  takeWheel(): number {
    const w = this.wheel;
    this.wheel = 0;
    return w;
  }

  clearPresses() {
    this.pressed.clear();
    this.lookX = this.lookY = 0;
  }
}
