// Roadmap 1.4: Reicht der Falke in Welt 2 (R 63,71 km, 0,79 km/s) in die Bahn und zu einem Mond? Das ist eine Rechnung
// mit der Raketengleichung, kein Flug: Sie sagt, ob es *überhaupt* geht; ob es sich gut fliegt, zeigt der Spieltest.
// Annahmen, offen benannt: Aufstieg = ideale Energie bis zur Bahn mal 1,25 für Schwerkraft- und Luftverluste (Setzung);
// Bahn 90 km über dem Boden (Weltblatt, SET.orbitAlt), kreisförmig; Mond Kiesel auf seiner Kreisbahn.
import { describe, expect, it } from 'vitest';
import { SET } from '../world/sheet2';
import { FALKE } from '../ship/spec';
import { standardSystem } from './standard';

const G0 = 9.80665;
const LOSS = 1.25;

describe('Welt 2: Delta-v des Falken', () => {
  const sys = standardSystem('welt2');
  const home = sys.bodies.find((b) => b.def.id === 'home')!.def;
  const kiesel = sys.bodies.find((b) => b.def.id === 'kiesel')!;
  const gm = home.gm, R = home.radius;
  const dvShip = FALKE.isp * G0 * Math.log((FALKE.dryMass + FALKE.fuelMass) / FALKE.dryMass);

  const r0 = R + SET.orbitAlt;
  const vc0 = Math.sqrt(gm / r0);
  const ascent = LOSS * Math.sqrt(vc0 * vc0 + 2 * (gm / R - gm / r0));
  const aMoon = (kiesel.orbit as { a: number }).a;
  const hohmann = (r1: number, r2: number) => {
    const at = (r1 + r2) / 2;
    return Math.abs(Math.sqrt(gm * (2 / r1 - 1 / at)) - Math.sqrt(gm / r1)) + Math.abs(Math.sqrt(gm / r2) - Math.sqrt(gm * (2 / r2 - 1 / at)));
  };
  const toMoon = hohmann(r0, aMoon);

  it('der Falke hat 3 km/s', () => {
    expect(dvShip).toBeGreaterThan(2900);
    expect(dvShip).toBeLessThan(3100);
  });

  it('kommt in die Bahn und behält mehr als den Weg zum Mond', () => {
    expect(ascent).toBeLessThan(dvShip);
    expect(dvShip - ascent).toBeGreaterThan(toMoon);
  });

  it('nennt die Zahlen', () => {
    // Bahn: 90 km hoch, 0,51 km/s; Aufstieg mit Verlusten ~1,25 km/s; zur Bahn des Mondes ~0,13 km/s
    expect(vc0).toBeGreaterThan(450);
    expect(vc0).toBeLessThan(550);
    expect(toMoon).toBeLessThan(250);
  });

  it('nach Mond hin und Landung reicht der große Tank rechnerisch knapp für den Rückweg', () => {
    const moonGM = kiesel.def.gm;
    const landing = Math.sqrt(moonGM / kiesel.def.radius) * 2; // Bahn → Boden, grob: zweimal die Kreisbahngeschwindigkeit
    const back = ascent; // zurück bis in die Bahn des Heimatplaneten: mindestens der Aufstieg
    const rest = dvShip - ascent - toMoon - landing;
    expect(rest).toBeGreaterThan(back);
    expect(rest - back).toBeLessThan(300);
  });
});
