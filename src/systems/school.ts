// The flight school (24.12.2026, stufen/flugschule.md): lessons for someone who has never flown anything. Each lesson
// is a row of exercises; the game itself sees when one is done. Every exercise names the keys it needs, says why it is
// so, and brings in the instruments it uses (the HUD starts empty). Pure: no DOM, no WebGL; ui/school-panel.ts shows it.
import type { Action } from '../input/bindings';
import type { Mode } from '../ship/flight';

/** the parts of the HUD an exercise can bring in; the rest stays hidden in the school */
export type Part = 'alt' | 'speed' | 'ship' | 'navball' | 'orbit' | 'att' | 'target';

/** what the school sees of the flight, every frame */
export interface View {
  mode: Mode;
  /** over the ground, m */
  alt: number;
  /** over the ground, m/s */
  speed: number;
  /** climbing, m/s */
  vUp: number;
  /** course of the nose, ° (0 north, 90 east) */
  heading: number;
  /** nose over the horizon, ° */
  pitch: number;
  /** throttle, -1 … 1 */
  throttle: number;
  /** angle between the nose and the way it really flies, ° */
  slip: number;
  /** highest and lowest point of the orbit over the sea, m (highest: Infinity when it leaves) */
  apo: number;
  peri: number;
  /** the pad at home: how far over the ground, m, its radius, m, and how far beside the nose, ° (right positive) */
  padDist: number;
  padRadius: number;
  padSide: number;
}

/** what is measured from the start of the exercise */
export interface Since {
  view: View;
  /** degrees turned since then, right positive */
  turned: number;
}

/** sizes of the world the space lesson needs (the planets come in two sizes) */
export interface World {
  /** top of the air, m */
  airTop: number;
  /** how far the highest point is to be raised, m */
  raise: number;
}

export interface Exercise {
  /** what to do */
  text: string;
  /** why, in plain words */
  why: string;
  keys: [Action, string][];
  /** brings these parts of the HUD in; the first one glows */
  show?: Part[];
  done(v: View, s: Since, w: World): boolean;
  /** shows on the card how far the pad is and on which side */
  guide?: boolean;
  /** has to stay so for this many seconds */
  hold?: number;
}

export interface Lesson {
  id: string;
  title: string;
  about: string;
  /** where it begins: on the pad, hovering 300 m over it, or in orbit */
  start: 'pad' | 'air' | 'orbit';
  /** the pad is the target from the start (its mark, its symbol on the navball, its distance) */
  aimHome?: boolean;
  exercises: Exercise[];
}

/** a − b in degrees, −180 … 180 */
export const turn = (a: number, b: number) => ((((a - b) % 360) + 540) % 360) - 180;

const LAND: Exercise = {
  text: 'Lande: Sinke langsam, bis das Schiff steht.',
  why: 'Unten rechts siehst du, wie schnell du sinkst. Unter 5 m/s ist das Aufsetzen weich. Lass die Taste kurz vor dem Boden immer wieder los.',
  keys: [['hDown', 'sinken'], ['brake', 'bremsen']],
  show: ['navball'],
  done: (v) => v.mode === 'landed',
};

export const LESSONS: Lesson[] = [
  {
    id: 'schweben', title: 'Schweben', about: 'Abheben, steuern, bremsen, landen. Das Schiff hält sich dabei selbst in der Luft.', start: 'pad',
    exercises: [
      {
        text: 'Heb ab: Halte die Taste, bis du 30 m hoch bist.',
        why: 'Oben rechts steht deine Höhe über dem Boden.',
        keys: [['hUp', 'steigen']], show: ['alt'],
        done: (v) => v.alt >= 30,
      },
      {
        text: 'Lass alle Tasten los und schau, was passiert.',
        why: 'Nichts: Im Schweben hält das Schiff seine Höhe allein. Wenn du nicht weiterweißt, lass einfach los.',
        keys: [],
        done: (v) => v.mode === 'hover' && v.alt > 10 && Math.abs(v.vUp) < 1, hold: 3,
      },
      {
        text: 'Flieg vorwärts, schneller als 15 m/s.',
        why: 'Das Schiff neigt sich nach vorn, und die Triebwerke ziehen es mit. 15 m/s sind etwa 54 km/h.',
        keys: [['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts']], show: ['speed'],
        done: (v) => v.speed > 15,
      },
      {
        text: 'Brems, bis du fast stehst.',
        why: 'Loslassen genügt, die Bremse geht schneller.',
        keys: [['brake', 'bremsen']],
        done: (v) => v.speed < 2, hold: 1,
      },
      {
        text: 'Dreh das Schiff auf der Stelle um ein Viertel, egal in welche Richtung.',
        why: 'Vorwärts ist immer dort, wohin die Nase zeigt.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']],
        done: (_v, s) => Math.abs(s.turned) >= 85,
      },
      LAND,
    ],
  },
  {
    id: 'flug', title: 'Flug', about: 'Vom Schweben ins Fliegen: Schub, Nase, Kurven und zurück.', start: 'air',
    exercises: [
      {
        text: 'Schalte auf Flug und gib gleich vollen Schub.',
        why: 'Jetzt tragen dich die Flügel, und die brauchen Fahrt. Der Schub bleibt stehen, wie du ihn einstellst. Links unten siehst du Modus und Schub.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['throttleFull', 'voller Schub']], show: ['ship', 'alt', 'speed'],
        done: (v) => v.mode === 'flight' && v.speed > 60,
      },
      {
        text: 'Nimm den Schub auf etwa die Hälfte zurück.',
        why: 'Die Hälfte reicht zum Fliegen, und du hast mehr Zeit zum Denken.',
        keys: [['fReverse', 'weniger Schub'], ['fThrust', 'mehr Schub']],
        done: (v) => v.mode === 'flight' && v.throttle > 0.35 && v.throttle < 0.65, hold: 0.7,
      },
      {
        text: 'Zieh die Nase hoch und steig.',
        why: 'Die Taste für „Nase hoch“ liegt unten, wie beim Steuerknüppel eines Flugzeugs: ziehen heißt steigen.',
        keys: [['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        done: (v) => v.mode === 'flight' && v.pitch > 8 && v.vUp > 3, hold: 1.5,
      },
      {
        text: 'Flieg geradeaus: Halte die Nase am Horizont.',
        why: 'Kurz antippen ist besser als halten. Der gelbe Winkel in der Kugel unten rechts ist die Nase, die weiße Linie der Horizont.',
        keys: [['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']], show: ['navball'],
        done: (v) => v.mode === 'flight' && Math.abs(v.pitch) < 6, hold: 3,
      },
      {
        text: 'Flieg eine Kurve: Dreh um 45°.',
        why: 'Leg das Schiff erst schräg, dann zieh die Nase hoch: Die Flügel ziehen dich herum, wie bei einem Vogel. Danach legst du es wieder gerade.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fPitchUp', 'Nase hoch']],
        done: (v, s) => v.mode === 'flight' && Math.abs(s.turned) >= 45,
      },
      {
        text: 'Schalte zurück auf Schweben und warte, bis du stehst.',
        why: 'Das ist dein Rettungsring: Schweben fängt das Schiff aus jeder Lage auf, wenn genug Höhe da ist.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['brake', 'bremsen']],
        done: (v) => v.mode === 'hover' && v.speed < 5, hold: 1,
      },
    ],
  },
  {
    id: 'navball', title: 'Navball', about: 'Die Kugel lesen: Wohin zeigt die Nase, und wohin fliegst du wirklich?', start: 'air',
    exercises: [
      {
        text: 'Schau auf die Kugel unten rechts und dreh das Schiff ein Stück.',
        why: 'Das ist der Navball. Blau ist Himmel, braun ist Boden. Der gelbe Winkel in der Mitte ist die Nase deines Schiffs.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']], show: ['navball', 'alt', 'speed', 'ship'],
        done: (_v, s) => Math.abs(s.turned) >= 25,
      },
      {
        text: 'Dreh die Nase nach Osten: Unter der Kugel soll Kurs 090° stehen.',
        why: 'Der Kurs ist ein Kompass in Zahlen: 000 ist Norden, 090 Osten, 180 Süden, 270 Westen.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']],
        done: (v) => Math.abs(turn(v.heading, 90)) < 6, hold: 1.5,
      },
      {
        text: 'Schalte auf Flug, gib Schub und steig mit 10° Neigung.',
        why: 'Die Neigung steht neben dem Kurs. Jede Linie auf der Kugel ist ein Schritt nach oben oder unten.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['throttleFull', 'voller Schub'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        done: (v) => v.mode === 'flight' && Math.abs(v.pitch - 10) < 5 && v.vUp > 0, hold: 3,
      },
      {
        text: 'Such den gelben Kreis ◉ und bring ihn in den gelben Winkel.',
        why: 'Der Kreis zeigt, wohin du wirklich fliegst. Die Nase zeigt nur, wohin du willst. Halte sie ruhig, dann kommt der Kreis nach. Er heißt Prograd: „in Flugrichtung“.',
        keys: [['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter'], ['fYawLeft', 'Nase links'], ['fYawRight', 'Nase rechts']],
        done: (v) => v.mode === 'flight' && v.speed > 40 && v.slip < 6, hold: 3,
      },
      {
        text: 'Flieg eine Kurve nach Süden, auf Kurs 180°.',
        why: 'Beobachte den Kreis: Er hinkt der Nase hinterher, weil ein schnelles Schiff nicht sofort um die Ecke fliegt. Im All wird das noch viel wichtiger.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fPitchUp', 'Nase hoch']],
        done: (v) => v.mode === 'flight' && Math.abs(turn(v.heading, 180)) < 15, hold: 0.5,
      },
      {
        text: 'Schalte zurück auf Schweben.',
        why: 'Kurs, Neigung, Flugrichtung: Mehr brauchst du nicht, um überall hinzufinden.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug']],
        done: (v) => v.mode === 'hover', hold: 2,
      },
    ],
  },
  {
    id: 'rundflug', title: 'Ein ganzer Flug', about: 'Wegfliegen, den Platz wiederfinden und genau darauf landen.', start: 'pad', aimHome: true,
    exercises: [
      {
        text: 'Heb ab und steig auf 200 m.',
        why: 'Merk dir den gelben Ring unter dir: Genau dort landest du am Ende wieder.',
        keys: [['hUp', 'steigen']], show: ['alt', 'speed', 'ship', 'navball'],
        done: (v) => v.alt >= 200,
      },
      {
        text: 'Schalte auf Flug und flieg mindestens 3 km weit weg, egal wohin.',
        why: 'Zieh die Nase etwas hoch, damit du über 300 m kommst. Neben dem Navball steht jetzt dein Ziel, die Basis, und wie weit sie weg ist.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['throttleFull', 'voller Schub'], ['fReverse', 'weniger Schub'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        show: ['target'],
        done: (v) => v.mode === 'flight' && v.padDist > 3000,
      },
      {
        text: 'Kehr um: Dreh, bis die lila Raute „Basis“ vor dir liegt.',
        why: 'Die Raute zeigt dein Ziel. Ist sie nicht zu sehen, liegt es hinter dir. Auf dem Navball ist es das lila Zeichen ⊕: Bring es in den gelben Winkel.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        done: (v) => v.mode === 'flight' && Math.abs(v.padSide) < 20, hold: 1,
      },
      {
        text: 'Flieg auf die Raute zu, bis die Basis näher als 2 km ist. Dann schalte auf Schweben.',
        why: 'Ein schnelles Schiff braucht über einen Kilometer zum Anhalten. Wer erst über dem Platz bremst, fliegt vorbei. Macht nichts: umkehren und noch einmal.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fYawLeft', 'Nase links'], ['fYawRight', 'Nase rechts'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter'], ['toggleFlight', 'Schweben ⇄ Flug']],
        done: (v) => v.mode === 'hover' && v.padDist < 2500 && v.speed < 45,
      },
      {
        text: 'Schweb zum Platz und sink dabei auf unter 100 m, bis du genau darüber stehst.',
        why: 'Dreh die Nase zur Basis und flieg vorwärts. Lass früh los und taste dich heran. Kleine Schritte zur Seite gehen auch.',
        keys: [['hDown', 'sinken'], ['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen'], ['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts'], ['brake', 'bremsen']],
        guide: true,
        done: (v) => v.mode === 'hover' && v.alt < 100 && v.padDist < v.padRadius * 0.7 && v.speed < 2, hold: 1,
      },
      {
        text: 'Lande im gelben Ring.',
        why: 'Sinke langsam und korrigiere dabei. Setzt du daneben auf, heb einfach noch einmal ab.',
        keys: [['hDown', 'sinken'], ['hUp', 'steigen'], ['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts'], ['brake', 'bremsen']],
        guide: true,
        done: (v) => v.mode === 'landed' && v.padDist < v.padRadius,
      },
    ],
  },
  {
    id: 'bahn', title: 'Umlaufbahn', about: 'Du startest schon im All und lernst, wie man eine Bahn verändert.', start: 'orbit',
    exercises: [
      {
        text: 'Du bist im All. Fass nichts an und schau zehn Sekunden zu.',
        why: 'Du fällst gerade! Aber du bist seitwärts so schnell, dass du ständig am Boden vorbeifällst. Das ist eine Umlaufbahn. Sie braucht keinen Schub.',
        keys: [], show: ['alt', 'speed', 'ship'],
        done: (v) => v.throttle === 0, hold: 10,
      },
      {
        text: 'Drück den gelben Knopf ▲ (Prograde) neben dem Navball, bis die Nase in Flugrichtung zeigt.',
        why: 'Oben ist im All egal. Es zählt nur, wohin du brennst: in Flugrichtung oder dagegen.',
        keys: [], show: ['att', 'navball'],
        done: (v) => v.slip < 4, hold: 1.5,
      },
      {
        text: 'Gib Schub, bis die erste Zahl bei „Bahn“ oben rechts über {apo} steigt.',
        why: 'Die erste Zahl (Apo) ist der höchste Punkt deiner Bahn, die zweite (Peri) der tiefste. Wer vorwärts brennt, hebt die Bahn auf der anderen Seite des Planeten.',
        keys: [['throttleFull', 'voller Schub'], ['throttleCut', 'Schub aus']], show: ['orbit'],
        done: (v, s, w) => v.apo > s.view.apo + w.raise,
      },
      {
        text: 'Schub aus.',
        why: 'Ohne Schub bleibt die Bahn, wie sie ist, tagelang. Im All bremst dich nichts.',
        keys: [['throttleCut', 'Schub aus']],
        done: (v) => v.throttle === 0, hold: 1,
      },
      {
        text: 'Jetzt andersherum: Drück ▼ (Retrograde), bis die Nase gegen die Flugrichtung zeigt.',
        why: 'Bremsen heißt im All: umdrehen und vorwärts brennen.',
        keys: [],
        done: (v) => v.slip > 175, hold: 1.5,
      },
      {
        text: 'Gib Schub, bis die zweite Zahl (Peri) unter {air} fällt. Dann Schub aus.',
        why: 'Dort beginnt die Luft. Streift die Bahn sie, bremst die Luft dich weiter ab: So kommt man nach Hause.',
        keys: [['throttleFull', 'voller Schub'], ['throttleCut', 'Schub aus']],
        done: (v, _s, w) => v.peri < w.airTop && v.throttle === 0,
      },
    ],
  },
];

/** how long a done exercise shows its tick before the next one comes, s */
export const TICK = 1.4;

/** one lesson being flown */
export class Run {
  /** index of the exercise; as many as there are when the lesson is done */
  at = 0;
  /** seconds the goal has held */
  held = 0;
  /** > 0: the exercise is done and shows its tick */
  tick = 0;
  since: Since | null = null;
  private last = 0;

  constructor(readonly lesson: Lesson, readonly world: World) {}

  get exercise(): Exercise | null { return this.lesson.exercises[this.at] ?? null; }
  get finished() { return this.at >= this.lesson.exercises.length; }

  /** the HUD parts brought in so far */
  parts(): Set<Part> {
    return new Set(this.lesson.exercises.slice(0, this.at + 1).flatMap((e) => e.show ?? []));
  }

  private begin(v: View) {
    this.since = { view: { ...v }, turned: 0 };
    this.last = v.heading;
  }

  /** looks at the flight; true when an exercise was just done */
  update(v: View, dt: number): boolean {
    const e = this.exercise;
    if (!e) return false;
    if (this.tick > 0) {
      this.tick -= dt;
      if (this.tick <= 0) {
        this.at++;
        this.tick = this.held = 0;
        this.begin(v);
      }
      return false;
    }
    if (!this.since) this.begin(v);
    const since = this.since!;
    since.turned += turn(v.heading, this.last);
    this.last = v.heading;
    this.held = e.done(v, since, this.world) ? this.held + dt : 0;
    if (this.held <= 0 || this.held < (e.hold ?? 0)) return false;
    this.tick = TICK;
    return true;
  }
}

const KEY = 'oliversum.school.v1';

/** the ids of the lessons done, as kept in the browser */
export function loadDone(store: Pick<Storage, 'getItem'> = localStorage): Set<string> {
  try {
    const v: unknown = JSON.parse(store.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(v) ? v.filter((x) => LESSONS.some((l) => l.id === x)) : []);
  } catch {
    return new Set();
  }
}

export function saveDone(done: Set<string>, store: Pick<Storage, 'setItem'> = localStorage): void {
  try {
    store.setItem(KEY, JSON.stringify([...done]));
  } catch {
    // private mode: the ticks hold until the page is closed
  }
}
