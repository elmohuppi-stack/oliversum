// The air and the sound in it (8.12.2026, rebuilt 10.12.2026 for the ASR air, plan 13.12): radon with 20 % oxygen
// carries sound at 144 m/s, so the Falke flies supersonic over the ground almost everywhere; dry air cools by
// 80 K/km, moist air much less, and the radon deck is where the temperature stops following the adiabat.
import { describe, expect, it } from 'vitest';
import { buildBody } from '../systems/system';
import { STANDARD, SIZE_SCALE } from '../systems/standard';
import {
  airFactorSea, airTemperature, gammaOf, groundTemperature, lapseOf, machOf, seaDensity, soundSpeed, T_LID, weatherHeights,
} from './sound';

const kop = STANDARD.bodies[0];
const home = (size: keyof typeof SIZE_SCALE) => buildBody(kop, SIZE_SCALE[size]);
const body = (id: string) => buildBody(STANDARD.bodies.find((b) => b.id === id)!, SIZE_SCALE.kopernikus);

describe('the ASR air', () => {
  it('Grünhafen: 1 bar of radon with 20 % oxygen, 184 u, γ 1.59, 7.6 kg/m³ (plan 13.12, Frage 59)', () => {
    const p = home('kopernikus');
    expect(gammaOf(p)).toBeCloseTo(1.585, 2);
    expect(lapseOf(p) * 1000).toBeCloseTo(80, 0); // the dry adiabat of a gas that holds little heat
    expect(seaDensity(p)).toBeGreaterThan(7.4);
    expect(seaDensity(p)).toBeLessThan(7.8);
    // the Falke was designed in 2.78 kg/m³: it feels 2.7 times that at sea level
    expect(airFactorSea(p)).toBeGreaterThan(2.6);
    expect(airFactorSea(p)).toBeLessThan(2.8);
  });

  it('the weather ladder: clouds at 50 m, 0 °C at ~530 m, the radon deck at ~2.8 km', () => {
    const p = home('kopernikus');
    const w = weatherHeights(p);
    expect(w.cloudBase).toBeGreaterThan(30);
    expect(w.cloudBase).toBeLessThan(80);
    expect(w.frost).toBeGreaterThan(480); // warm sea and snow on the 724 m peaks go together
    expect(w.frost).toBeLessThan(600);
    expect(airTemperature(p, 724) - 273.15).toBeLessThan(-4);
    expect(w.deck).toBeGreaterThan(2600);
    expect(w.deck).toBeLessThan(3000);
    // the data's radon deck is where the physics puts it (within 3 %)
    expect(Math.abs(p.atmosphere!.deck! / w.deck - 1)).toBeLessThan(0.03);
    // moist air cools far less than dry air: 20-30 K/km above the cloud base, not 80
    const moist = (airTemperature(p, 100) - airTemperature(p, 400)) / 0.3;
    expect(moist).toBeGreaterThan(15);
    expect(moist).toBeLessThan(35);
    // above the deck the temperature follows the radon's dew point, and never falls below the lid
    expect(airTemperature(p, 100000)).toBeGreaterThanOrEqual(T_LID);
  });

  it('dry air has no clouds and cools on the dry adiabat', () => {
    const duene = body('duene');
    expect(weatherHeights(duene).cloudBase).toBe(Infinity);
    expect(lapseOf(duene) * 1000).toBeGreaterThan(60);
    expect(groundTemperature(duene)).toBe(200);
  });
});

describe('sound in the air', () => {
  it('is about 144 m/s at the ground of Grünhafen, and less higher up', () => {
    const p = home('kopernikus');
    const ground = soundSpeed(p, 0);
    expect(ground).toBeGreaterThan(142);
    expect(ground).toBeLessThan(147);
    // colder air is slower
    expect(soundSpeed(p, 1000)).toBeLessThan(ground * 0.97);
    expect(soundSpeed(p, 3000)).toBeLessThan(soundSpeed(p, 1000));
    expect(soundSpeed(p, 4000)).toBeGreaterThan(0);
  });

  it('is nothing where there is no air, and does not depend on the planet size', () => {
    const frost = body('frost');
    expect(soundSpeed(frost, 0)).toBe(0);
    expect(machOf(frost, 0, 200)).toBe(0);
    expect(soundSpeed(body('kiesel'), 0)).toBe(0);
    const p = home('kopernikus');
    expect(soundSpeed(p, p.atmosphere!.top + 1)).toBe(0);
    // the same world at another size: the gas is the same, so the sound is
    expect(soundSpeed(home('gross'), 0)).toBeCloseTo(soundSpeed(p, 0), 6);
  });

  it('the Falke at 290 m/s over the ground is about Mach 2', () => {
    const p = home('kopernikus');
    const m = machOf(p, 0, 290);
    expect(m).toBeGreaterThan(1.9);
    expect(m).toBeLessThan(2.1);
    expect(machOf(p, 0, 60)).toBeLessThan(0.5);
  });

  it('every body sounds different: hot air is fast, cold air slow', () => {
    const glut = body('glut'), duene = body('duene'), daemmer = body('daemmer');
    // the same gas (pure ASR) on Glutstein and Dünenkamm: c ~ sqrt(T)
    expect(soundSpeed(glut, 0) / soundSpeed(duene, 0)).toBeCloseTo(Math.sqrt(500 / 200), 2);
    expect(soundSpeed(glut, 0)).toBeGreaterThan(170);
    expect(soundSpeed(daemmer, 0)).toBeLessThan(80);
    // Glutstein (g = 7) cools slower than Grünhafen's dry air (g = 9.81)
    expect(lapseOf(glut)).toBeLessThan(lapseOf(home('kopernikus')));
    expect(airTemperature(glut, 0)).toBe(500);
  });

  it('the free air is almost the same from the equator to the poles (plan 13.12: 1-2 K)', () => {
    const p = home('kopernikus');
    expect(airTemperature(p, 0, 45)).toBeCloseTo(293, 0); // the mean: 20 °C at the sea
    expect(airTemperature(p, 0, 0) - airTemperature(p, 0, 90)).toBeCloseTo(2, 1);
    // the base lies at 15 degrees south: about 20 °C at the sea
    expect(airTemperature(p, 0, -15) - 273.15).toBeCloseTo(20.5, 0);
    expect(soundSpeed(p, 0, 90)).toBeLessThan(soundSpeed(p, 0, 0));
  });
});
