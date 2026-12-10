// The speed of sound in the heavy air, and the Mach number (8.12.2026): a third of Earth's, so the Falke flies
// supersonic over the ground almost everywhere; and the air gets slower and colder higher up.
import { describe, expect, it } from 'vitest';
import { buildBody } from '../systems/system';
import { STANDARD, SIZE_SCALE } from '../systems/standard';
import { airTemperature, groundTemperature, lapseOf, machOf, soundSpeed, T_LID, T_GROUND } from './sound';

const kop = STANDARD.bodies[0];
const home = (size: keyof typeof SIZE_SCALE) => buildBody(kop, SIZE_SCALE[size]);

describe('sound in the air', () => {
  it('is about 116 m/s at the ground of Grünhafen, and less higher up', () => {
    const p = home('kopernikus');
    const ground = soundSpeed(p, 0);
    expect(ground).toBeGreaterThan(113);
    expect(ground).toBeLessThan(125);
    // colder air is slower: at 1 km about 10 % less (the air cools by 62 K per km)
    expect(soundSpeed(p, 1000)).toBeLessThan(ground * 0.95);
    expect(soundSpeed(p, 3000)).toBeLessThan(soundSpeed(p, 1000));
    // the temperature never falls below the lid, so the speed does not either
    expect(airTemperature(p, 0)).toBe(T_GROUND);
    expect(airTemperature(p, 100000)).toBe(T_LID);
    expect(soundSpeed(p, 4000)).toBeGreaterThan(0);
  });

  it('is nothing where there is no air, and does not depend on the planet size', () => {
    // Frostkern and Kiesel have no air
    const frost = buildBody(STANDARD.bodies.find((b) => b.id === 'frost')!, SIZE_SCALE.kopernikus);
    expect(soundSpeed(frost, 0)).toBe(0);
    expect(machOf(frost, 0, 200)).toBe(0);
    const moon = buildBody(STANDARD.bodies.find((b) => b.id === 'kiesel')!, SIZE_SCALE.kopernikus);
    expect(soundSpeed(moon, 0)).toBe(0);
    // above the top of the air, nothing travels
    const p = home('kopernikus');
    expect(soundSpeed(p, p.atmosphere!.top + 1)).toBe(0);
    // the same world at another size: the gas is the same, so the sound is
    expect(soundSpeed(home('gross'), 0)).toBeCloseTo(soundSpeed(p, 0), 6);
  });

  it('the Falke at 240 m/s over the ground is about Mach 2', () => {
    const p = home('kopernikus');
    const m = machOf(p, 0, 240);
    expect(m).toBeGreaterThan(1.8);
    expect(m).toBeLessThan(2.2);
    expect(machOf(p, 0, 60)).toBeLessThan(0.6);
  });

  it('every body sounds different: hot air is fast, cold air slow', () => {
    const home = buildBody(STANDARD.bodies.find((b) => b.id === 'home')!, SIZE_SCALE.kopernikus);
    const glut = buildBody(STANDARD.bodies.find((b) => b.id === 'glut')!, SIZE_SCALE.kopernikus);
    const duene = buildBody(STANDARD.bodies.find((b) => b.id === 'duene')!, SIZE_SCALE.kopernikus);
    const daemmer = buildBody(STANDARD.bodies.find((b) => b.id === 'daemmer')!, SIZE_SCALE.kopernikus);
    // c ~ sqrt(T): 500 K is 1.32x the speed of 288 K (sulphur seas), 90 K is 0.56x
    expect(soundSpeed(glut, 0) / soundSpeed(home, 0)).toBeCloseTo(Math.sqrt(500 / 288), 2);
    expect(soundSpeed(daemmer, 0) / soundSpeed(home, 0)).toBeCloseTo(Math.sqrt(90 / 288), 2);
    expect(soundSpeed(glut, 0)).toBeGreaterThan(150);
    expect(soundSpeed(daemmer, 0)).toBeLessThan(75);
    // the lapse is the body's own adiabat g/c_p: Glutstein (g = 7) cools slower than Grünhafen (g = 9.81)
    expect(lapseOf(glut)).toBeLessThan(lapseOf(home));
    expect(groundTemperature(duene)).toBe(200);
    expect(airTemperature(glut, 0)).toBe(500);
  });

  it('is warmer at the equator than at the poles (0.6.65)', () => {
    const p = home('kopernikus');
    // the ground data is the mean over the planet: 45 degrees gives exactly that
    expect(airTemperature(p, 0, 45)).toBeCloseTo(288, 0);
    expect(airTemperature(p, 0, 0)).toBeCloseTo(296, 0);
    expect(airTemperature(p, 0, 90)).toBeCloseTo(280, 0);
    // the base lies at 15 degrees south: 20 C at sea level, 11 C on its hill at 135 m
    expect(airTemperature(p, 0, -15) - 273.15).toBeCloseTo(20, 0);
    expect(airTemperature(p, 135, -15) - 273.15).toBeCloseTo(11, 0);
    // colder air is slower, so the Mach number rises towards the poles
    expect(soundSpeed(p, 0, 90)).toBeLessThan(soundSpeed(p, 0, 0));
  });
});
