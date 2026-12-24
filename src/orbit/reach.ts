// The way from a ship's orbit around its planet to a low orbit around one of its moons (25.12.2026, Roadmap 2.2): how much
// burn the transfer takes and how much the capture into the moon's orbit takes, so the HUD can set it against the tank.
// Impulsive burns, no gravity losses, no air. A planned figure, not what the autopilot or a player will spend. Pure: no DOM, no WebGL.
import { Vector3 } from 'three';

/** the low orbit the figure is for, m above the moon's surface (the game's "Kreisbahn 125 m über dem Boden") */
export const MOON_HOVER = 125;

export interface ToOrbit {
  /** burn to leave the ship's orbit for the transfer, m/s */
  transfer: number;
  /** burn to slow down into the moon's low orbit, m/s */
  capture: number;
  /** the sum, m/s */
  total: number;
  /** speed at which the ship meets the moon's sphere, relative to the moon, m/s */
  vInf: number;
}

/**
 * pos, vel: the ship relative to its planet (m, m/s); planetGm: the planet's μ; moon: its μ, radius and its distance from the
 * planet (m). The transfer is an ellipse between the ship's distance and the moon's; the first burn is the difference to the
 * ship's speed there, the second the braking from the arrival speed down to the moon's low circular orbit.
 */
export function toMoonOrbit(pos: Vector3, vel: Vector3, planetGm: number, moon: { gm: number; radius: number; a: number }): ToOrbit {
  const r1 = pos.length(), v1 = vel.length(), a2 = moon.a;
  const at = (r1 + a2) / 2;
  const vTransferAtShip = Math.sqrt(planetGm * (2 / r1 - 1 / at));
  const vTransferAtMoon = Math.sqrt(planetGm * (2 / a2 - 1 / at));
  const transfer = Math.abs(vTransferAtShip - v1);
  const vInf = Math.abs(vTransferAtMoon - Math.sqrt(planetGm / a2));
  const rc = moon.radius + MOON_HOVER;
  const capture = Math.sqrt(vInf * vInf + (2 * moon.gm) / rc) - Math.sqrt(moon.gm / rc);
  return { transfer, capture, total: transfer + capture, vInf };
}
