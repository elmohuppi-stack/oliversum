// Fuel: mass, what is left in delta-v, and what the engines burn. In air the engines breathe it and are
// about ten times thriftier, but only as strong as the air allows (thin air high up, none in space);
// what more is wanted comes from the rocket. Pure functions, no DOM, no WebGL.
import type { ShipSpec } from './spec';

/** standard gravity for the specific impulse, m/s² */
export const G0 = 9.80665;

export const fullMass = (spec: ShipSpec) => spec.dryMass + spec.fuelMass;
export const massOf = (spec: ShipSpec, fuel: number) => spec.dryMass + Math.max(0, fuel);
/** how much harder the same force pushes than with a full tank (1 full, more when lighter) */
export const lightness = (spec: ShipSpec, fuel: number) => fullMass(spec) / massOf(spec, fuel);

/** delta-v left with the rocket alone, m/s */
export const deltaV = (spec: ShipSpec, fuel: number) => spec.isp * G0 * Math.log(massOf(spec, fuel) / spec.dryMass);

/**
 * share of the hover engines' full force the air can carry, 0..1: in air as thick as on Grünhafen at sea
 * level all of it, thinner air less, no air nothing
 *
 * Why the cap at 1 (13.11, Punkt 3): a denser atmosphere gives an air-breathing engine more MASS FLOW and
 * therefore more thrust - but not a better specific impulse. Isp is a property of the engine (5 070 s here),
 * never of the air; so a body with thicker air than Grünhafen gains no fuel from it, only lift and drag.
 */
export const airThrust = (air: number) => Math.max(0, Math.min(1, air));

/**
 * How much of its push an electric propeller keeps at a Mach number: all of it up to 0.6, none at the speed of sound
 * (Newton, 22.12.2026). In air without oxygen the engines turn on electricity, which costs no fuel; without this
 * limit they would also push past the sound for nothing.
 */
export const propellerShare = (mach: number) => { const x = Math.max(0, Math.min(1, (1 - mach) / 0.4)); return x * x * (3 - 2 * x); };

export interface Burn {
  /** fuel used, kg */
  used: number;
  /** 0..1: how much of the wanted thrust the tank could give (less than 1 only when it runs dry) */
  given: number;
  /** 0..1: share of the engine thrust that came from breathing air */
  airShare: number;
}

/**
 * Fuel for dt seconds of thrust. engine and rcs are the accelerations (m/s²) asked of the engines and of
 * the manoeuvring thrusters; air is the share of the hover force the air carries. electric: in air without oxygen
 * nothing burns, propellers push instead: their share needs no fuel and works on with an empty tank.
 */
export function burn(spec: ShipSpec, fuel: number, engine: number, rcs: number, air: number, dt: number, electric = false): Burn {
  const m = massOf(spec, fuel);
  const fEngine = engine * m;
  const fAir = Math.min(fEngine, air * spec.hoverAccel * fullMass(spec));
  const fRocket = fEngine - fAir + rcs * m;
  const rate = (electric ? 0 : fAir / (spec.ispAir * G0)) + fRocket / (spec.isp * G0);
  const want = rate * dt;
  const airShare = fEngine > 1e-9 ? fAir / fEngine : 0;
  if (want <= fuel || want === 0) return { used: want, given: 1, airShare };
  const left = Math.max(0, fuel) / want;
  return { used: Math.max(0, fuel), given: electric ? (fAir + left * fRocket) / (fAir + fRocket) : left, airShare };
}
