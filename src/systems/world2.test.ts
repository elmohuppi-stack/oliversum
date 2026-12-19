// Das Spiel und das Weltblatt der neuen Welt (world/sheet2.ts) sind dieselbe Welt: Die Größe „welt2“ nimmt ihren
// Radius aus dem Weltblatt, und was das Spiel daraus macht, stimmt mit dem Weltblatt überein (Roadmap 1.3).
import { describe, expect, it } from 'vitest';
import { SET, planet } from '../world/sheet2';
import { standardSystem } from './standard';

describe('Welt 2 im Spiel gegen das Weltblatt', () => {
  const home = standardSystem('welt2').bodies.find((b) => b.def.id === 'home')!.def;

  it('hat den Radius und die Schwerkraft des Weltblatts', () => {
    expect(home.radius).toBeCloseTo(SET.R, 6);
    expect(home.g).toBeCloseTo(SET.g, 9);
    expect(home.gm).toBeCloseTo(planet().GM, -2);
  });

  it('hat die Kreisbahngeschwindigkeit des Weltblatts', () => {
    expect(Math.sqrt(home.gm / home.radius)).toBeCloseTo(planet().vOrb, 3);
  });

  // Was das Spiel noch nicht aus dem Weltblatt nimmt (Roadmap 1.3, Rest in Scheibe 2.3 und 4): die alten Körper werden
  // nur skaliert, ihre Tage und Bahnen sind die der alten Welt.
  it.todo('Tag von Grünhafen 4–6 h (SET.dayH), nicht die 30 Minuten der alten Welt (Scheibe 2.3)');
  it.todo('Jahr 25 d (star().yearDays) und Bahnradius SET.a0 (Scheibe 4)');
  it.todo('Leuchtkörper statt Sonne: Winkelgröße 0,75° (star().angularDeg) (Scheibe 2.3)');
});
