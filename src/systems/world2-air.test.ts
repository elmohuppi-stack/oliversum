// Die Luft von Newton (Roadmap 2.2, 19.12.2026): 10 bar Xenon mit 1 % Sauerstoff. Dichte, Schall, Druck und Skalenhöhe im
// Spiel stimmen mit dem Weltblatt überein (sheet2.ts: air(), gameAir()), und die Luft endet dünn.
import { Mesh, MeshBasicMaterial, Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { aero, newAeroResult } from '../ship/aero';
import { buildFalke } from '../ship/falke-model';
import { FALKE, HYPERFALKE } from '../ship/spec';
import { airDensity, airPressure } from '../physics/gravity';
import { airFactorSea, airTemperature, seaDensity, soundSpeed, weatherHeights } from '../physics/sound';
import { air, gameAir, SET, xenonCondensationMoist } from '../world/sheet2';
import { standardSystem } from './standard';

describe('Newtons Luft gegen das Weltblatt', () => {
  const home = standardSystem('welt2').bodies[0].def;
  const a = home.atmosphere!;
  const w = air(293);

  it('Boden: 10 bar, Dichte und Schallgeschwindigkeit wie im Weltblatt (1 % Mischung, ideales Gas)', () => {
    expect(a.p0).toBe(SET.p0);
    expect(seaDensity(home) / w.rho).toBeGreaterThan(0.98);
    expect(seaDensity(home) / w.rho).toBeLessThan(1.01);
    expect(soundSpeed(home, 0) / w.sound).toBeGreaterThan(0.99);
    expect(soundSpeed(home, 0) / w.sound).toBeLessThan(1.01);
  });

  it('Skalenhöhe in Metern, unabhängig von der Größe: 1,9 km; die Luft endet bei zehn Skalenhöhen', () => {
    expect(a.scaleHeight).toBeCloseTo(gameAir().H, 3);
    expect(a.scaleHeight).toBeGreaterThan(1800);
    expect(a.scaleHeight).toBeLessThan(2000);
    expect(a.top).toBeCloseTo(10 * a.scaleHeight, 3);
    expect(airPressure(home, a.scaleHeight) / a.p0!).toBeCloseTo(Math.exp(-1), 6);
    expect(airDensity(home, a.top + 1)).toBe(0);
  });

  it('die Flügel sind auf 34 kg/m³ abgestimmt: am Boden das 1,6-Fache der Entwurfsdichte', () => {
    expect(a.design).toBe(34);
    expect(airFactorSea(home)).toBeGreaterThan(1.4);
    expect(airFactorSea(home)).toBeLessThan(1.8);
  });

  it('der Falke fliegt am Boden bei etwa 80 m/s waagerecht (Auftrieb gleich g bei 5°), der Hyper-Falke etwas schneller', () => {
    const rho = airFactorSea(home), c = soundSpeed(home, 0);
    const level = (s: typeof FALKE) => {
      for (let v = 10; v < 400; v += 1) {
        const r = aero(s.aero, new Vector3(0, -Math.sin(0.0873) * v, Math.cos(0.0873) * v), new Quaternion(), new Vector3(), rho, newAeroResult(), 0, c);
        if (r.lift >= SET.g) return v;
      }
      return Infinity;
    };
    expect(level(FALKE)).toBeGreaterThan(65);
    expect(level(FALKE)).toBeLessThan(100);
    expect(level(HYPERFALKE)).toBeGreaterThan(level(FALKE));
    expect(level(HYPERFALKE)).toBeLessThan(140);
  });

  it('in der Luft ohne Sauerstoff brennt nichts: die Triebwerke zeigen mit Luftschub keine Flamme, mit Rakete schon', () => {
    const view = buildFalke();
    const flames = () => { const out: boolean[] = []; view.group.traverse((o) => { if (o.userData.swivel) o.children.forEach((ch) => { if (ch instanceof Mesh && ch.material instanceof MeshBasicMaterial && ch.material.transparent) out.push(ch.visible); }); }); return out; };
    for (let i = 0; i < 60; i++) view.update(0.05, i * 0.05, { nacelle: -Math.PI / 2, level: 1, gear: false, air: 1, noFire: true });
    expect(flames().length).toBe(2);
    expect(flames().some(Boolean)).toBe(false);
    for (let i = 0; i < 60; i++) view.update(0.05, 3 + i * 0.05, { nacelle: -Math.PI / 2, level: 1, gear: false, air: 0, noFire: true });
    expect(flames().every(Boolean)).toBe(true);
  });

  it('das Xenon kondensiert auf einer Decke, die Luft darüber bleibt kalt', () => {
    const wh = weatherHeights(home);
    expect(Number.isFinite(wh.deck)).toBe(true);
    expect(wh.deck).toBeGreaterThan(1000);
    expect(wh.deck).toBeLessThan(4500);
    // über der Decke folgt die Temperatur der Sättigungslinie: 170–190 K an der Decke
    const T = airTemperature(home, wh.deck);
    expect(T).toBeGreaterThan(165);
    expect(T).toBeLessThan(195);
    expect(airTemperature(home, 12000)).toBeLessThan(T);
  });

  it('die Decke liegt dort, wo das Weltblatt sie rechnet (feuchte Adiabate, 1,78 km), auf 10 % genau', () => {
    const sheet = xenonCondensationMoist(293).km * 1000;
    expect(weatherHeights(home).deck / sheet).toBeGreaterThan(0.9);
    expect(weatherHeights(home).deck / sheet).toBeLessThan(1.1);
  });
});
