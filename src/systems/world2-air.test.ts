// Die Luft von Newton (Roadmap 2.2, 19.12.2026): 10 bar Xenon mit 1 % Sauerstoff. Dichte, Schall, Druck und Skalenhöhe im
// Spiel stimmen mit dem Weltblatt überein (sheet2.ts: air(), gameAir()), und die Luft endet dünn.
import { Mesh, MeshBasicMaterial, Object3D, Quaternion, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { aero, newAeroResult } from '../ship/aero';
import { buildFalke } from '../ship/falke-model';
import { FALKE, HYPERFALKE } from '../ship/spec';
import { airDensity, airPressure } from '../physics/gravity';
import { airFactorSea, airTemperature, seaDensity, soundSpeed, weatherHeights } from '../physics/sound';
import { windAt } from '../physics/wind';
import { air, gameAir, R_GAS, SET, thermalWind, xenonCondensationMoist, xenonReal, xenonZ } from '../world/sheet2';
import { standardSystem } from './standard';

describe('Newtons Luft gegen das Weltblatt', () => {
  const home = standardSystem('welt2').bodies[0].def;
  const a = home.atmosphere!;
  const w = air(293);

  it('Boden: 10 bar, Dichte und Schall wie das echte Xenon von NIST (1 % Sauerstoff beigemischt), nicht wie das ideale Gas', () => {
    const real = xenonReal(293);
    expect(a.p0).toBe(SET.p0);
    expect(a.real).toBeDefined();
    expect(seaDensity(home) / real.rho).toBeGreaterThan(0.985);
    expect(seaDensity(home) / real.rho).toBeLessThan(1.005);
    expect(soundSpeed(home, 0) / real.sound).toBeGreaterThan(0.98);
    expect(soundSpeed(home, 0) / real.sound).toBeLessThan(1.02);
    // the ideal gas of the sheet is 5 % too thin: the game no longer takes it
    expect(seaDensity(home) / w.rho).toBeGreaterThan(1.03);
  });

  it('die Luft folgt dem Profil mit Temperatur und Realgas: Druck und Dichte passen zusammen, oben wie unten (±1 %)', () => {
    expect(airPressure(home, 0)).toBeCloseTo(a.p0!, 0);
    expect(airDensity(home, 0)).toBeCloseTo(1, 9);
    for (const alt of [500, 1500, 3000, 8000]) {
      const T = airTemperature(home, alt), pr = airPressure(home, alt);
      const rho = airDensity(home, alt) * seaDensity(home);
      const model = (pr * SET.Mxe) / (R_GAS * T * xenonZ(T, pr));
      // the 1 % oxygen makes the mixture 0.7 % lighter than pure xenon
      expect(Math.abs(rho / model - 1), `${alt} m`).toBeLessThan(0.012);
    }
  });

  it('die Kälte hält Z unten fest: bis 2 km bleibt es bei 0,93–0,95 (Kälte macht das Gas unidealer, der Druck fällt), erst oben wird es ideal', () => {
    for (const alt of [0, 1000, 2000]) {
      const T = airTemperature(home, alt), pr = airPressure(home, alt);
      expect(xenonZ(T, pr)).toBeLessThan(0.95);
      expect(xenonZ(T, pr)).toBeGreaterThan(0.93);
    }
    expect(xenonZ(airTemperature(home, 8000), airPressure(home, 8000))).toBeGreaterThan(0.995);
  });

  it('die Luft nach dem Profil ist in 2 km Höhe dichter als im alten Modell (exp), in 5 km halb so dicht, in 8 km siebenmal dünner', () => {
    const old = (h: number) => Math.exp(-h / a.scaleHeight);
    expect(airDensity(home, 2000) / old(2000)).toBeGreaterThan(1.1);
    expect(airDensity(home, 5000) / old(5000)).toBeLessThan(0.6);
    expect(airDensity(home, 8000) / old(8000)).toBeLessThan(0.2);
  });

  it('Skalenhöhe in Metern, unabhängig von der Größe: 1,9 km; die Luft endet bei zehn Skalenhöhen', () => {
    expect(a.scaleHeight).toBeCloseTo(gameAir().H, 3);
    expect(a.scaleHeight).toBeGreaterThan(1800);
    expect(a.scaleHeight).toBeLessThan(2000);
    expect(a.top).toBeCloseTo(10 * a.scaleHeight, 3);
    // the pressure no longer follows exp(−h/H) of 293 K: the air cools with height (293 K → 183 K at 2 km), so it thins faster
    expect(airPressure(home, a.scaleHeight) / a.p0!).toBeLessThan(Math.exp(-1));
    expect(airPressure(home, a.scaleHeight) / a.p0!).toBeGreaterThan(0.25);
    expect(airPressure(home, 8000) / a.p0!).toBeLessThan(0.5 * Math.exp(-8000 / a.scaleHeight));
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

  it('ohne Sauerstoff zeigt der Einlass den elektrischen Propeller, der mit Schub schneller dreht; mit Sauerstoff die dunkle Scheibe', () => {
    const view = buildFalke();
    const fans: { visible: boolean; z: number }[] = [];
    view.group.traverse((o) => { if (o.userData.swivel) o.children.forEach((ch) => { if (ch.children.length === 2 && ch.children[0].children.length === 8) fans.push({ visible: false, z: 0 }); }); });
    expect(fans.length).toBe(2);
    const fan = () => { const out: { group: Object3D; blades: Object3D }[] = []; view.group.traverse((o) => { if (o.userData.swivel) o.children.forEach((ch) => { if (ch.children.length === 2 && ch.children[0].children.length === 8) out.push({ group: ch, blades: ch.children[0] }); }); }); return out; };
    for (let i = 0; i < 20; i++) view.update(0.05, i * 0.05, { nacelle: 0, level: 0, gear: false, air: 0, noFire: true });
    expect(fan().every((f) => f.group.visible)).toBe(true);
    const a0 = fan()[0].blades.rotation.z;
    for (let i = 0; i < 40; i++) view.update(0.05, 1 + i * 0.05, { nacelle: 0, level: 1, gear: false, air: 1, noFire: true });
    const a1 = fan()[0].blades.rotation.z;
    // with thrust it turns much faster than at rest (rad per second, over the same 2 s)
    const slow = (() => { const v = buildFalke(); for (let i = 0; i < 40; i++) v.update(0.05, i * 0.05, { nacelle: 0, level: 0, gear: false, air: 0, noFire: true }); let r = 0; v.group.traverse((o) => { if (o.userData.swivel && !r) o.children.forEach((ch) => { if (ch.children.length === 2 && ch.children[0].children.length === 8 && !r) r = ch.children[0].rotation.z; }); }); return r; })();
    expect(a1 - a0).toBeGreaterThan(slow * 5);
    const plain = buildFalke();
    plain.update(0.05, 0, { nacelle: 0, level: 1, gear: false, air: 1 });
    let anyFan = false;
    plain.group.traverse((o) => { if (o.userData.swivel) o.children.forEach((ch) => { if (ch.children.length === 2 && ch.children[0].children.length === 8 && ch.visible) anyFan = true; }); });
    expect(anyFan).toBe(false);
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

  it('Wind aus dem Thermischen-Wind-Gleichgewicht: etwa 14 m/s im Strahlstrom, stärkster Wind in etwa 3,8 km, nirgends über 30 m/s', () => {
    expect(thermalWind()).toBeGreaterThan(12);
    expect(thermalWind()).toBeLessThan(17);
    expect(a.wind).toBe(Math.round(thermalWind()));
    expect(a.jetHeight).toBeCloseTo(2 * a.scaleHeight, 3);
    const at = (alt: number, lat: number, lon: number, t: number) => {
      const r = home.radius + (home.seaLevel ?? 0) + alt;
      return windAt(home, new Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)).multiplyScalar(r), t).length();
    };
    let max = 0, atJet = 0, atGround = 0, n = 0;
    for (let lat = -1.3; lat <= 1.3; lat += 0.1) for (let lon = 0; lon < 6.2; lon += 0.7) for (let t = 0; t < 600; t += 150) {
      max = Math.max(max, at(a.jetHeight!, lat, lon, t), at(500, lat, lon, t));
      atJet += at(a.jetHeight!, lat, lon, t); atGround += at(30, lat, lon, t); n++;
    }
    expect(max).toBeLessThan(30);
    expect(atJet / n).toBeGreaterThan(atGround / n);
    expect(max).toBeGreaterThan(8);
    expect(at(a.top + 100, 0.3, 1, 0)).toBe(0);
  });

  it('das Raumfahrtzentrum liegt tief am Ufer: der Landeplatz unter 300 m, die Luft dort fast so dick wie am Meer (über 8 bar)', () => {
    expect(home.padHeight).toBeGreaterThan(0);
    expect(home.padHeight).toBeLessThan(300);
    expect(airPressure(home, home.padHeight) / a.p0!).toBeGreaterThan(0.8);
    expect(home.runway).not.toBeNull();
  });
});
