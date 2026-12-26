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
  /** the Soll-Nase: the pitch the nose should have now, ° (see sollNase) */
  soll: number;
  /** the map: open, how it is turned (rad) and how far the camera is, m */
  map: { open: boolean; yaw: number; pitch: number; dist: number };
  /** time warp on rails, 1: none */
  warp: number;
  /** seconds to the highest point of the orbit (Infinity: there is none) */
  toApo: number;
  /** the next manoeuvre: seconds to the start of the burn, the burn as planned (along the path, across it) and what is left of it, m/s,
   *  and how far the nose is from its direction, ° */
  node: { start: number; pro: number; side: number; left: number; off: number } | null;
}

/** what is measured from the start of the exercise */
export interface Since {
  view: View;
  /** degrees turned since then, right positive */
  turned: number;
  /** the highest time warp since then */
  warped: number;
}

/** sizes of the world the space lesson needs (the planets come in two sizes) */
export interface World {
  /** top of the air, m */
  airTop: number;
  /** how far the highest point is to be raised, m */
  raise: number;
  /** the burn to plan on the map, m/s */
  dv: number;
  /** the highest point to reach when climbing into orbit, m */
  orbit: number;
}

export interface Exercise {
  /** what to do */
  text: string;
  /** why, in plain words */
  why: string;
  keys: [Action, string][];
  /** keys to get a feeling for: each has to be held for a moment (TRY) before the exercise is done */
  tries?: Action[];
  /** the goal counts only after the keys: where the last key tried would leave the ship diving while one reads */
  triesFirst?: boolean;
  /** brings these parts of the HUD in; the first one glows */
  show?: Part[];
  done(v: View, s: Since, w: World): boolean;
  /** a line on the card that counts along: the way to the pad, the manoeuvre, the time to the highest point */
  guide?: 'pad' | 'node' | 'apo' | 'soll';
  /** the time stands still until the player has read the card: for exercises that begin with the engine burning */
  brief?: boolean;
  /** has to stay so for this many seconds */
  hold?: number;
}

export interface Lesson {
  id: string;
  title: string;
  about: string;
  /** where it begins: on the pad, hovering 600 m over it, or in orbit */
  start: 'pad' | 'air' | 'orbit';
  /** the pad is the target from the start (its mark, its symbol on the navball, its distance) */
  aimHome?: boolean;
  exercises: Exercise[];
}

/**
 * The Soll-Nase of the climb (a gravity turn, as in KSP): straight up out of the thin-to-thick air at the start,
 * then the nose falls off slowly, so that the ship builds its speed sideways while the air is thin and the
 * orbit comes out round. From 90° on the pad to 15° at `top` (the air is kept below 60% of the air's top).
 */
export function sollNase(alt: number, top: number): number {
  const f = Math.max(0, Math.min(1, (alt - 500) / Math.max(1, top * 0.6 - 500)));
  return 90 - 75 * Math.pow(f, 0.7);
}

/** a − b in degrees, −180 … 180 */
export const turn = (a: number, b: number) => ((((a - b) % 360) + 540) % 360) - 180;

const LAND: Exercise = {
  text: 'Lande: Sinke langsam, bis das Schiff steht.',
  why: 'Unten rechts siehst du, wie schnell du sinkst. Unter 5 m/s ist das Aufsetzen weich. Lass „sinken“ kurz vor dem Boden immer wieder los. Die Bremse hält dich dabei nur seitlich fest.',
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
        text: 'Flieg in alle vier Richtungen, einmal schneller als 15 m/s.',
        why: 'Das Schiff neigt sich, und die Triebwerke ziehen es mit. 15 m/s sind etwa 54 km/h.',
        keys: [['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts']], show: ['speed'],
        tries: ['hFwd', 'hBack', 'hLeft', 'hRight'],
        done: (v) => v.speed > 15,
      },
      {
        text: 'Brems, bis du fast stehst.',
        why: 'Loslassen genügt, die Bremse geht schneller.',
        keys: [['brake', 'bremsen']],
        done: (v) => v.speed < 2, hold: 1,
      },
      {
        text: 'Dreh das Schiff auf der Stelle: ein Viertel in eine Richtung, dann ein Stück zurück.',
        why: 'Vorwärts ist immer dort, wohin die Nase zeigt.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']],
        tries: ['hTurnLeft', 'hTurnRight'],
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
        why: 'Jetzt tragen dich die Flügel, und die brauchen Fahrt. Deshalb sackt das Schiff erst durch: Zieh die Nase etwas hoch, dann fängt es sich. Links unten siehst du Modus und Schub.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['throttleFull', 'voller Schub'], ['fPitchUp', 'Nase hoch']], show: ['ship', 'alt', 'speed'],
        done: (v) => v.mode === 'flight' && v.speed > 60,
      },
      {
        text: 'Drück die Nase kurz runter, dann zieh sie hoch und steig.',
        why: 'Die Taste für „Nase hoch“ liegt unten, wie beim Steuerknüppel eines Flugzeugs: ziehen heißt steigen.',
        keys: [['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        tries: ['fPitchUp', 'fPitchDown'], triesFirst: true,
        done: (v) => v.mode === 'flight' && v.pitch > 8 && v.vUp > 3, hold: 1.5,
      },
      {
        text: 'Nimm den Schub auf etwa die Hälfte zurück.',
        why: 'Die Hälfte reicht zum Fliegen, und du hast mehr Zeit zum Denken.',
        keys: [['fReverse', 'weniger Schub'], ['fThrust', 'mehr Schub']],
        tries: ['fReverse', 'fThrust'],
        done: (v) => v.mode === 'flight' && v.throttle > 0.35 && v.throttle < 0.65, hold: 0.7,
      },
      {
        text: 'Flieg geradeaus: Halte die Nase knapp über dem Horizont.',
        why: 'Lässt du die Tasten los, hält das Schiff seine Richtung. Kurz antippen ist besser als halten. Der gelbe Winkel in der Kugel unten rechts ist die Nase, die weiße Linie der Horizont.',
        keys: [['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']], show: ['navball'],
        done: (v) => v.mode === 'flight' && v.pitch > -2 && v.pitch < 9, hold: 3,
      },
      {
        text: 'Flieg eine Kurve: Dreh um 45°.',
        why: 'Leg das Schiff erst schräg, dann zieh die Nase hoch: Die Flügel ziehen dich herum, wie bei einem Vogel. Danach legst du es mit der anderen Taste wieder gerade.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fPitchUp', 'Nase hoch']],
        tries: ['fRollLeft', 'fRollRight', 'fPitchUp'],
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
        text: 'Schau auf die Kugel unten rechts und dreh das Schiff ein Stück hin und her.',
        why: 'Das ist der Navball. Blau ist Himmel, braun ist Boden. Der gelbe Winkel in der Mitte ist die Nase deines Schiffs.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']], show: ['navball', 'alt', 'speed', 'ship'],
        tries: ['hTurnLeft', 'hTurnRight'],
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
        why: 'Ein schnelles Schiff braucht viele hundert Meter zum Anhalten. Wer erst über dem Platz bremst, fliegt vorbei. Macht nichts: umkehren und noch einmal.',
        keys: [['fRollLeft', 'schräg links'], ['fRollRight', 'schräg rechts'], ['fYawLeft', 'Nase links'], ['fYawRight', 'Nase rechts'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter'], ['toggleFlight', 'Schweben ⇄ Flug']],
        done: (v) => v.mode === 'hover' && v.padDist < 2500 && v.speed < 45,
      },
      {
        text: 'Schweb zum Platz und sink dabei auf unter 100 m, bis du genau darüber stehst.',
        why: 'Dreh die Nase zur Basis und flieg vorwärts. Lass früh los und taste dich heran. Kleine Schritte zur Seite gehen auch.',
        keys: [['hDown', 'sinken'], ['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen'], ['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts'], ['brake', 'bremsen']],
        guide: 'pad',
        done: (v) => v.mode === 'hover' && v.alt < 100 && v.padDist < v.padRadius * 0.7 && v.speed < 2, hold: 1,
      },
      {
        text: 'Lande im gelben Ring.',
        why: 'Sinke langsam und korrigiere dabei. Setzt du daneben auf, heb einfach noch einmal ab.',
        keys: [['hDown', 'sinken'], ['hUp', 'steigen'], ['hFwd', 'vor'], ['hBack', 'zurück'], ['hLeft', 'links'], ['hRight', 'rechts'], ['brake', 'bremsen']],
        guide: 'pad',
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
        text: 'Gib Schub, bis die erste Zahl bei „Bahn“ oben rechts über {apo} steigt. Dann Schub aus.',
        why: 'Die erste Zahl (Apo) ist der höchste Punkt deiner Bahn, die zweite (Peri) der tiefste. Wer vorwärts brennt, hebt die Bahn auf der anderen Seite des Planeten. Ohne Schub bleibt sie dann so, tagelang: Im All bremst dich nichts.',
        keys: [['throttleFull', 'voller Schub'], ['throttleCut', 'Schub aus']], show: ['orbit'],
        done: (v, s, w) => v.apo > s.view.apo + w.raise && v.throttle === 0,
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
  {
    id: 'karte', title: 'Die Karte', about: 'Deine Bahn von oben sehen, die Zeit schneller laufen lassen und ein Manöver planen.', start: 'orbit',
    exercises: [
      {
        text: 'Öffne die Karte.',
        why: 'Die blaue Linie ist deine Umlaufbahn: Dort fliegst du entlang, solange du nichts tust.',
        keys: [['map', 'Karte auf/zu']], show: ['alt', 'speed', 'ship', 'navball', 'att', 'orbit'],
        done: (v) => v.map.open, hold: 0.5,
      },
      {
        text: 'Sieh dich um: Zieh mit gedrückter Maustaste und dreh am Mausrad.',
        why: 'Ziehen dreht die Ansicht, das Rad holt sie näher oder schiebt sie weg. Dreh sie so, dass du die ganze Linie siehst.',
        keys: [],
        done: (v, s) => v.map.open && Math.hypot(v.map.yaw - s.view.map.yaw, v.map.pitch - s.view.map.pitch) > 0.25 && Math.abs(Math.log(v.map.dist / s.view.map.dist)) > 0.1,
      },
      {
        text: 'Lass die Zeit mindestens 25-mal so schnell laufen. Dann stell sie zurück auf normal.',
        why: 'Eine Runde dauert viele Minuten. Mit dem Zeitraffer musst du nicht warten. Er geht nur ohne Schub und außerhalb der Luft.',
        keys: [['warpUp', 'Zeit schneller'], ['warpDown', 'Zeit langsamer']],
        done: (v, s) => s.warped >= 25 && v.warp === 1,
      },
      {
        text: 'Klick auf deine Bahn, ein gutes Stück voraus. Dann klick auf „✚ Manöverknoten erstellen“.',
        why: 'Ein Manöver ist ein Plan: „Dort werde ich Schub geben.“ Es passiert noch nichts, und du kannst alles wieder ändern.',
        keys: [], guide: 'node',
        done: (v) => v.node !== null && v.node.start > 120,
      },
      {
        text: 'Plane den Schub: Klick unten bei „Prograd“ so oft auf +10, bis dort mindestens {dv} steht.',
        why: 'Prograd heißt „in Flugrichtung“. Die gelbe Linie zeigt die Bahn, die daraus wird: Sie hebt sich auf der anderen Seite des Planeten.',
        keys: [], guide: 'node',
        done: (v, _s, w) => v.node !== null && v.node.pro >= w.dv - 0.5 && v.node.pro < w.dv * 2 && v.node.side < w.dv / 4,
      },
      {
        text: 'Schließ die Karte und drück den blauen Knopf ✦ neben dem Navball. Warte, bis die Nase zum Manöver zeigt.',
        why: 'Der Knopf dreht das Schiff in die geplante Richtung. Auf dem Navball ist es das blaue Zeichen.',
        keys: [['map', 'Karte auf/zu']], guide: 'node',
        done: (v) => !v.map.open && v.node !== null && v.node.off < 4, hold: 1,
      },
      {
        text: 'Stell den Zeitraffer an. Zehn Sekunden vor der Zündung hält er von selbst. Dann voller Schub, bis kaum noch etwas übrig ist, und Schub aus.',
        why: 'Die lila Zeile zählt mit. Ein bisschen Rest macht nichts.',
        keys: [['warpUp', 'Zeit schneller'], ['throttleFull', 'voller Schub'], ['throttleCut', 'Schub aus']], guide: 'node',
        done: (v, s) => v.throttle === 0 && v.apo > s.view.apo + 300 && (!v.node || v.node.left < 5),
      },
      {
        text: 'Sieh dir deine neue Bahn auf der Karte an.',
        why: 'Sie ist jetzt ein Oval statt eines Kreises. So plant man jeden Weg im All, auch den zu Kiesel.',
        keys: [['map', 'Karte auf/zu']],
        done: (v) => v.map.open, hold: 3,
      },
    ],
  },
  {
    id: 'aufstieg', title: 'In die Umlaufbahn', about: 'Vom Boden hinauf ins All, und oben bleiben.', start: 'pad',
    exercises: [
      {
        text: 'Heb ab und steig auf 300 m.',
        why: 'Du kennst die Umlaufbahn schon von oben. Jetzt fliegst du selbst hin. Der Tank wird in der Schule nicht leer.',
        keys: [['hUp', 'steigen']], show: ['alt', 'speed', 'ship', 'navball'],
        done: (v) => v.alt >= 300,
      },
      {
        text: 'Dreh die Nase nach Osten: Kurs 090°.',
        why: 'Der Planet dreht sich nach Osten. Wer mitfliegt, bekommt diesen Schwung geschenkt.',
        keys: [['hTurnLeft', 'links drehen'], ['hTurnRight', 'rechts drehen']],
        done: (v) => v.mode === 'hover' && Math.abs(turn(v.heading, 90)) < 8, hold: 1,
      },
      {
        text: 'Schalte auf Flug, gib vollen Schub und zieh die Nase hoch, auf etwa 30°. Flieg so, bis du 3 km hoch bist.',
        why: 'Nicht steiler: Zu steil verlieren die Flügel den Halt in der Luft, dann stürzt du ab.',
        keys: [['toggleFlight', 'Schweben ⇄ Flug'], ['throttleFull', 'voller Schub'], ['fPitchUp', 'Nase hoch'], ['fPitchDown', 'Nase runter']],
        brief: true,
        done: (v) => v.mode === 'flight' && v.alt > 3000 && v.vUp > 0,
      },
      {
        text: 'Folge der gelben Marke auf dem Navball: Sie zeigt, wie steil die Nase jetzt sein soll. Gib vollen Schub, bis du {thick} hoch bist.',
        why: 'Unten ist die Luft dick und bremst dich, also fliegst du steil. Weiter oben ist sie dünn, da darfst du flacher werden. So bleibt die Bahn rund, wie bei einer Kurve, die immer flacher wird.',
        keys: [['fPitchDown', 'Nase runter'], ['fPitchUp', 'Nase hoch'], ['throttleFull', 'voller Schub']], show: ['orbit', 'navball'], guide: 'soll',
        brief: true,
        done: (v, _s, w) => v.alt > w.airTop * 0.6,
      },
      {
        text: 'Schub aus und drück den gelben Knopf ▲ (Prograde). Warte, bis du über {air} bist.',
        why: 'Jetzt fliegst du wie ein geworfener Ball weiter. Die Luft bremst dich noch ein bisschen, aber bald ist sie zu dünn dafür.',
        keys: [['throttleCut', 'Schub aus'], ['warpUp', 'Zeit schneller'], ['warpDown', 'Zeit langsamer']], show: ['att'], guide: 'apo',
        brief: true,
        done: (v, _s, w) => v.alt > w.airTop && v.throttle === 0 && v.slip < 6,
      },
      {
        text: 'Warte bis etwa 20 Sekunden vor dem höchsten Punkt. Dann voller Schub, bis die zweite Zahl (Peri) über {air} steigt. Schub aus.',
        why: 'Oben bist du am langsamsten. Der Schub seitwärts hebt die andere Seite deiner Bahn aus der Luft, und du fällst nicht mehr zurück.',
        keys: [['throttleFull', 'voller Schub'], ['throttleCut', 'Schub aus'], ['warpUp', 'Zeit schneller'], ['warpDown', 'Zeit langsamer']], guide: 'apo',
        brief: true,
        done: (v, _s, w) => v.peri > w.airTop && v.throttle === 0,
      },
    ],
  },
];

/** how long a key has to be held in all to count as tried, s */
export const TRY = 0.4;

/** one lesson being flown */
export class Run {
  /** index of the exercise; as many as there are when the lesson is done */
  at = 0;
  /** seconds the goal has held */
  held = 0;
  /** the goal was reached (keys may still be left to try) */
  goal = false;
  /** the exercise is done and waits for the player to go on */
  ok = false;
  /** the time stands still while the player reads (Exercise.brief) */
  paused = false;
  since: Since | null = null;
  private last = 0;
  private pressed = new Map<Action, number>();

  constructor(readonly lesson: Lesson, readonly world: World) {}

  get exercise(): Exercise | null { return this.lesson.exercises[this.at] ?? null; }
  get finished() { return this.at >= this.lesson.exercises.length; }

  /** has this key been held long enough? */
  tried(a: Action) { return (this.pressed.get(a) ?? 0) >= TRY; }
  /** the keys of the exercise still to be tried */
  left(): Action[] { return (this.exercise?.tries ?? []).filter((a) => !this.tried(a)); }

  /** the HUD parts brought in so far */
  parts(): Set<Part> {
    return new Set(this.lesson.exercises.slice(0, this.at + 1).flatMap((e) => e.show ?? []));
  }

  /** the player goes on to the next exercise; what it measures starts with the next look at the flight */
  next(): void {
    if (!this.ok) return;
    this.at++;
    this.held = 0;
    this.goal = this.ok = false;
    this.pressed.clear();
    this.since = null;
    this.paused = this.exercise?.brief ?? false;
  }

  /** the player has read the card */
  begin(): void { this.paused = false; }

  /** looks at the flight and the keys; true when an exercise was just done. The last one ends the lesson at once. */
  update(v: View, dt: number, down: (a: Action) => boolean = () => false): boolean {
    const e = this.exercise;
    if (!e || this.ok || this.paused) return false;
    if (!this.since) {
      this.since = { view: { ...v }, turned: 0, warped: 1 };
      this.last = v.heading;
    }
    this.since.turned += turn(v.heading, this.last);
    this.last = v.heading;
    this.since.warped = Math.max(this.since.warped, v.warp);
    for (const a of e.tries ?? []) if (down(a)) this.pressed.set(a, (this.pressed.get(a) ?? 0) + dt);
    if (!this.goal) {
      this.held = !(e.triesFirst && this.left().length) && e.done(v, this.since, this.world) ? this.held + dt : 0;
      this.goal = this.held > 0 && this.held >= (e.hold ?? 0);
    }
    if (!this.goal || this.left().length) return false;
    this.ok = true;
    if (!this.lesson.exercises[this.at + 1]) this.next();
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
