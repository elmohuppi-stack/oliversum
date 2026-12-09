// Sound in the air of this world (8.12.2026, plan 13.6 and 13.12). The air is the heavy gas (about 220 u), so
// the sound is slow: c = √(γ·k·T/m) gives about 120 m/s at 15 °C, a third of Earth's - the Falke flies
// supersonic over the ground almost everywhere. Every body has its own ground temperature and therefore its own
// sound: hot Glutstein is fast, icy Dämmer slow. Colder air higher up is slower still; without air nothing travels.
import type { PlanetDef } from '../world/types';

/** ratio of the specific heats: the C4F10/C5F12 mix with 15 % oxygen is about 1.23 (plan 13.13); the adiabat keeps
 * the decided 65 K/km (c_p = 4k/m), which is a gas of 6.5 degrees of freedom at this gamma - both fit */
export const GAMMA = 1.23;
/** the mass of the air's molecules, u (the heavy gas of plan 13.6) */
export const MOLECULE = 220;
/** the ground temperature when a body's data does not say otherwise, K (15 °C) */
export const T_GROUND = 288;
/** the cold lid: colder than this the air never gets up there */
export const T_LID = 80;

const K_B = 1.380649e-23, U = 1.66053907e-27;

/** how fast air of this gas cools when it rises: the dry adiabat g/c_p, with c_p = 4k/m (six degrees of freedom) */
export const CP = (4 * K_B) / (MOLECULE * U);
/** the temperature at the ground of a body: its own data, or 288 K */
export const groundTemperature = (p: PlanetDef) => p.atmosphere?.ground ?? T_GROUND;
/** how fast the air of this body cools with height, K per metre (about 65 K/km on Grünhafen, 47 on Glutstein) */
export const lapseOf = (p: PlanetDef) => p.g / CP;
/** the temperature of the air at a height over sea level, K */
export const airTemperature = (p: PlanetDef, altitude: number) =>
  Math.max(T_LID, groundTemperature(p) - lapseOf(p) * Math.max(0, altitude));

/** the speed of sound at the ground of Grünhafen, m/s: about 116 - the molecule's mass, not the size, sets it */
export const SOUND_GROUND = Math.sqrt((GAMMA * K_B * T_GROUND) / (MOLECULE * U));

/** the speed of sound in the air at a height over sea level, m/s; 0 where there is no air */
export function soundSpeed(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere;
  if (!a || altitude > a.top) return 0;
  return SOUND_GROUND * Math.sqrt(airTemperature(p, altitude) / T_GROUND);
}

/** the Mach number of a speed in that air; 0 where there is no air */
export const machOf = (p: PlanetDef, altitude: number, speed: number): number => {
  const c = soundSpeed(p, altitude);
  return c > 0 ? speed / c : 0;
};
