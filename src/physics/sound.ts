// Sound in the air of this world (8.12.2026, plan 13.6). The air is the heavy gas (about 220 u), so the sound is
// slow: c = √(γ·k·T/m) gives about 120 m/s at 15 °C, a third of Earth's — the Falke flies supersonic over the
// ground almost everywhere. Colder air higher up is slower still; without air nothing travels.
import type { PlanetDef } from '../world/types';

/** ratio of the specific heats: the heavy, many-atomic gas of Grünhafen is about 1.33 (diatomic air would be 1.4) */
export const GAMMA = 1.33;
/** the mass of the air's molecules, u (the heavy gas of plan 13.6) */
export const MOLECULE = 220;
/** how fast the air cools with height, K per metre (62 K/km for the heavy gas) */
export const LAPSE = 0.062;
/** the temperature at the ground, K (15 °C) */
export const T_GROUND = 288;
/** the cold lid: colder than this the air never gets up there */
export const T_LID = 80;

const K_B = 1.380649e-23, U = 1.66053907e-27;
/** the speed of sound at the ground, m/s: about 120 — the molecule's mass, not the planet's size, sets it */
export const SOUND_GROUND = Math.sqrt((GAMMA * K_B * T_GROUND) / (MOLECULE * U));

/** the temperature of the air at a height over sea level, K */
export const airTemperature = (altitude: number) => Math.max(T_LID, T_GROUND - LAPSE * altitude);

/** the speed of sound in the air at a height over sea level, m/s; 0 where there is no air */
export function soundSpeed(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere;
  if (!a || altitude > a.top) return 0;
  return SOUND_GROUND * Math.sqrt(airTemperature(altitude) / T_GROUND);
}

/** the Mach number of a speed in that air; 0 where there is no air */
export const machOf = (p: PlanetDef, altitude: number, speed: number): number => {
  const c = soundSpeed(p, altitude);
  return c > 0 ? speed / c : 0;
};
