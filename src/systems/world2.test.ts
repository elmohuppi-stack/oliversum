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
});
