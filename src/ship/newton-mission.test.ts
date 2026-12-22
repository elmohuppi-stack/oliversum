// Der automatische Testflug auf Newton (Roadmap 2.2, 22.12.2026): Der Falke startet am Raumfahrtzentrum, erreicht die Bahn, landet auf
// Kiesel an der Station, tankt und kommt heil nach Hause. Mit der Flugphysik und den Bahnen des Spiels, ohne Browser.
// MISSION_LOG=1 npx vitest run src/ship/newton-mission.test.ts nennt die Zahlen.
import { describe, expect, it } from 'vitest';
import { orbitFromState } from '../orbit/kepler';
import { standardSystem } from '../systems/standard';
import { SET } from '../world/sheet2';
import { TestPilot } from './testpilot';
import { FALKE } from './spec';

describe('Testflug auf Newton', { timeout: 300000 }, () => {
  const f = new TestPilot(standardSystem('welt2'), FALKE);
  const log = () => { if (process.env.MISSION_LOG) console.log([...f.legs.map((l) => `${l.name}: ${l.dv} m/s, ${l.minutes} min`), ...f.notes].join('\n')); };

  it('der Falke fliegt zu Kiesel, tankt dort und kommt heil zurück', () => {
    try {
      f.toOrbit(40e3);
      f.leg('Start bis Bahn');
      const o = orbitFromState(f.p.gm, f.s.pos, f.s.vel);
      expect(o.periapsis - f.p.radius).toBeGreaterThan(SET.airTop);
      f.toMoon('kiesel');
      f.leg('Flug zu Kiesel');
      f.landOnStation();
      expect(f.p.id).toBe('kiesel');
      expect(f.s.mode).toBe('landed');
      expect(f.s.fuel).toBe(FALKE.fuelMass); // er steht auf dem Landeplatz und hat getankt
      f.homeFromMoon(3000);
      f.leg('Rückflug');
      f.landAtHome();
      f.leg('Landung zu Hause');
    } finally {
      log();
    }
    expect(f.p.id).toBe('home');
    expect(f.s.mode).toBe('landed');
    expect(f.hits).toEqual([]);
    // was jeder Abschnitt kostet: hin reicht ein Tank (1902 m/s), zurück auch
    const dv = Object.fromEntries(f.legs.map((l) => [l.name, l.dv]));
    expect(dv['Start bis Bahn']).toBeLessThan(1200);
    expect(dv['Start bis Bahn'] + dv['Flug zu Kiesel'] + dv['Landung auf Kiesel']).toBeLessThan(1902);
    expect(dv['Rückflug'] + dv['Landung zu Hause']).toBeLessThan(700);
    // der Eintritt ist kein stundenlanges Hüpfen
    expect(f.legs.at(-1)!.minutes).toBeLessThan(15);
  });
});
