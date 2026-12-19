// Das Spiel und das Weltblatt der neuen Welt (world/sheet2.ts) sind dieselbe Welt: Die Größe „welt2“ nimmt ihren
// Radius aus dem Weltblatt, und was das Spiel daraus macht, stimmt mit dem Weltblatt überein (Roadmap 1.3).
import { describe, expect, it } from 'vitest';
import { MOONS, SET, moon, planet, soiHome, star, synchronousRadius } from '../world/sheet2';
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
  // Tag, Jahr und Leuchtkörper stehen weiter unten im Block „Tag, Jahr und Leuchtkörper“.

  const sys = standardSystem('welt2');
  const get = (id: string) => sys.bodies.find((b) => b.def.id === id)!;

  it('die Einflusssphäre von Grünhafen ist die des Weltblatts (98 Radien), das Jahr 25 Tage', () => {
    expect(home.soi / soiHome()).toBeCloseTo(1, 2);
    expect(home.soi / home.radius).toBeGreaterThan(95);
    const T = (2 * Math.PI * Math.sqrt(SET.a0 ** 3 / sys.sun.def.gm)) / 86400;
    expect(T).toBeGreaterThan(24);
    expect(T).toBeLessThan(26);
  });

  it('Kiesel, der zweite und der dritte Mond haben Radius, g und Bahn aus MOONS', () => {
    for (const [id, key] of [['kiesel', 'kiesel'], ['mond2', 'gross'], ['mond3', 'klein']] as const) {
      const b = get(id), m = moon(key);
      expect(b.def.radius).toBeCloseTo(MOONS[key].R, 3);
      expect(b.def.g).toBeCloseTo(m.g, 6);
      expect((b.orbit as { a: number }).a).toBeCloseTo(MOONS[key].a, 0);
      expect(b.parent?.def.id).toBe('home');
    }
  });

  it('Kiesel hat eine Station mit Tank, liegt innerhalb der Synchronbahn und der Sphäre von Grünhafen', () => {
    const k = get('kiesel');
    expect(k.def.station).toBe(true);
    expect(k.def.refuel).toBe(true);
    expect((k.orbit as { a: number }).a).toBeLessThan(synchronousRadius(4));
    for (const id of ['kiesel', 'mond2', 'mond3']) expect(get(id).def.soi).toBeLessThan(home.soi);
  });

  it('Schönheit und Krümel heißen so, und Krümel ist sichtbar (man soll ihn besuchen können)', () => {
    expect(get('mond2').def.name).toBe('Schönheit');
    expect(get('mond3').def.name).toBe('Krümel');
    expect(get('mond3').def.hidden).toBeFalsy();
    expect(sys.unseen.has(get('mond3'))).toBe(false);
  });

  describe('Tag, Jahr und Leuchtkörper (Roadmap 2.3)', () => {
    const h = get('home');
    const a = (h.orbit as { a: number }).a;
    const n = Math.sqrt(sys.sun.def.gm / a ** 3);

    it('der Tag gegen die Sterne dauert 4–6 h (SET.dayH), nicht die 30 Minuten der alten Welt', () => {
      const T = (2 * Math.PI) / Math.abs(h.def.spin!.rate) / 3600;
      expect(T).toBeGreaterThanOrEqual(SET.dayH[0]);
      expect(T).toBeLessThanOrEqual(SET.dayH[1]);
    });

    it('der Sonnentag, von Sonnenaufgang zu Sonnenaufgang, liegt auch in 4–6 h, bei Drehung vor- wie rückwärts', () => {
      const w = h.def.spin!.rate;
      for (const rate of [w, -w]) {
        const T = (2 * Math.PI) / Math.abs(rate - n) / 3600;
        expect(T).toBeGreaterThanOrEqual(SET.dayH[0]);
        expect(T).toBeLessThanOrEqual(SET.dayH[1]);
      }
    });

    it('das Jahr dauert 25 Tage (star().yearDays), das sind 100–150 Tage Grünhafens', () => {
      const yearD = (2 * Math.PI) / n / 86400;
      expect(yearD / star().yearDays).toBeGreaterThan(0.97);
      expect(yearD / star().yearDays).toBeLessThan(1.03);
      const days = (yearD * 24) / (((2 * Math.PI) / Math.abs(h.def.spin!.rate)) / 3600);
      expect(days).toBeGreaterThan(100);
      expect(days).toBeLessThan(150);
    });

    it('Grünhafen dreht vorwärts (mit seiner Bahn, nach Norden −y) und die Achse steht fast aufrecht (5°); Kiesel und Schönheit laufen mit, Krümel gegen die Drehung', () => {
      const w = h.def.spin!.w.clone().normalize();
      expect(w.y).toBeLessThan(0);
      expect((Math.acos(-w.y) * 180) / Math.PI).toBeCloseTo(5, 0);
      expect((get('kiesel').orbit as { i: number }).i).toBe(0);
      expect((get('mond2').orbit as { i: number }).i).toBe(0);
      expect((get('mond3').orbit as { i: number }).i).toBeGreaterThan(Math.PI / 2);
    });

    it('der Leuchtkörper ist am Himmel 0,75° groß (star().angularDeg)', () => {
      const deg = 2 * Math.atan(sys.sun.def.radius / a) * (180 / Math.PI);
      expect(deg / star().angularDeg).toBeGreaterThan(0.95);
      expect(deg / star().angularDeg).toBeLessThan(1.05);
    });
  });
});
