// The air of this world and the sound in it (8.12.2026, rebuilt 10.12.2026 for the ASR air, plan 13.12/13.13).
// The heavy gas is anomalously stable radon (ASR, 222 u, one atom): Grünhafen's air is 1 bar, 80 % ASR and 20 %
// oxygen, 184 u on average. A monatomic gas holds little heat, so dry air cools steeply (80 K/km) and sound is
// slow (144 m/s, less than half of Earth's - the Falke flies supersonic over the ground almost everywhere).
// Moist air cools much less (20-30 K/km): the water that condenses heats it. Where the radon itself condenses
// (2.3-3.1 km on Grünhafen) the temperature follows its saturation line - the radon deck is the tropopause.
// Every body has its own gas, ground temperature and humidity; colder air higher up is slower; no air, no sound.
import type { PlanetDef } from '../world/types';

/** the mass of pure ASR, u: the default gas of every air in this universe (plan 13.13) */
export const RADON = 222;
/** c_p/R of a monatomic gas: the default */
export const CP_R_MONO = 2.5;
/** the ground temperature when a body's data does not say otherwise, K (15 °C) */
export const T_GROUND = 288;
/** the cold lid of a body without a tropopause of its own (`Atmosphere.lid`): colder than this the air never gets */
export const T_LID = 80;
/** the density the Falke's wings were designed in, kg/m³ (the old proposal for Grünhafen, plan 13.11): the air
 *  factor 1. Since the ASR air (1 bar, 7.6 kg/m³) the Falke feels 2.7 times that at sea level on Grünhafen */
export const RHO_DESIGN = 2.78;

const R_GAS = 8.314462618, K_B = 1.380649e-23, U = 1.66053907e-27;
/**
 * radon's saturation pressure (checked against sources 10.12.2026, weltkarte L2): the Antoine fit of the NIST WebBook
 * to Stull 1947, log10 p[bar] = 3.1908 - 558.293/(T - 36.803), valid 129-211.8 K over liquid AND solid radon.
 * It gives the boiling point 211.4 K and ~18 kJ/mol; the Wagner fit of Ferreira & Lobo (2007) agrees within ~2 %.
 */
const RN_A = 3.1908, RN_B = 558.293, RN_C = 36.803;
/** water: heat of condensation per mole, liquid and ice */
const L_WATER = 45050, L_ICE = 51060;

/** the gas of a body: mean molecule mass (u), c_p/R, the share of radon (it can condense), humidity at the sea */
export const gasOf = (p: PlanetDef) => {
  const a = p.atmosphere;
  return { molecule: a?.molecule ?? RADON, cpR: a?.cpR ?? CP_R_MONO, radon: a?.radon ?? 1, humidity: a?.humidity ?? 0, xenon: a?.gas === 'xenon' };
};
/** air in which nothing burns (xenon with 1 % oxygen): the engines push with electric propellers */
export const noFire = (p: PlanetDef) => p.atmosphere?.gas === 'xenon';
/** ratio of the specific heats: 5/3 for pure ASR, 1.59 for Grünhafen's mix with oxygen */
export const gammaOf = (p: PlanetDef) => {
  const { cpR } = gasOf(p);
  return cpR / (cpR - 1);
};
/** the temperature at the ground of a body: its own data, or 288 K */
export const groundTemperature = (p: PlanetDef) => p.atmosphere?.ground ?? T_GROUND;
/** how fast DRY air of this body cools with height, K per metre: g·M/c_p (80 K/km on Grünhafen) */
export const lapseOf = (p: PlanetDef) => {
  const { molecule, cpR } = gasOf(p);
  return (p.g * molecule * 1e-3) / (cpR * R_GAS);
};
/**
 * How much warmer the equator air is than the mean, K. The free air is almost the same everywhere: the planet is
 * small and the wind reaches the pole in half an hour (plan 13.12 point 5, Anhang O.9: 1-2 K). The differences
 * belong to the ground (polar land up to 12-30 K colder), which the air temperature does not show. 0.6.65 had 8 K.
 */
export const LAT_BIAS = 1;
/** +1 at the equator, 0 at 45 degrees, -1 at the poles */
export const latFactor = (latDeg: number) => 1 - (2 * Math.min(90, Math.abs(latDeg))) / 90;

/** saturation pressure of water over liquid (above 0 °C) or ice, Pa */
const waterSat = (T: number) =>
  T >= 273.15 ? 611.2 * Math.exp((17.67 * (T - 273.15)) / (T - 29.65)) : 611.2 * Math.exp((22.46 * (T - 273.15)) / (T - 0.53));
/** the temperature at which radon of this partial pressure condenses, K */
const radonDew = (pRn: number) => RN_C + RN_B / (RN_A - Math.log10(pRn / 1e5));
/**
 * the temperature at which xenon of this partial pressure condenses, K: ideal-gas Clausius–Clapeyron from the normal boiling
 * point (165.02 K at 1.013 bar, NIST WebBook; 12.64 kJ/mol), below the triple point (161.38 K, 0.816 bar) from there with the
 * heat of sublimation (15.8 kJ/mol): the same curve as xenonSaturation in world/sheet2.ts
 */
const xenonDew = (pXe: number) => {
  const bar = pXe / 1e5;
  if (bar >= 0.816) return 1 / (1 / 165.02 - (R_GAS / 12640) * Math.log(bar / 1.013));
  return 1 / (1 / 161.38 - (R_GAS / 15800) * Math.log(bar / 0.816));
};

/** the profile of a body's air: temperature every STEP metres over sea level, from its own ground temperature */
const STEP = 5;
interface Profile { T: Float32Array; /** pressure Pa and density kg/m³ along the height (hydrostatic, with the real gas where the body has one) */ P: Float32Array; D: Float32Array; cloudBase: number; frost: number; deck: number }
const cache = new WeakMap<PlanetDef, Map<number, Profile>>();

/**
 * Lift a parcel from the sea: dry adiabat until the water condenses, then the moist adiabat (the water heats the
 * thin-in-heat gas), and where the radon reaches its dew point, its saturation line. g falls with 1/r².
 */
function profile(p: PlanetDef, Ts: number): Profile {
  let byT = cache.get(p);
  if (!byT) cache.set(p, (byT = new Map()));
  const key = Math.round(Ts * 10);
  const hit = byT.get(key);
  if (hit) return hit;
  const a = p.atmosphere!;
  const lid = a.lid ?? T_LID;
  const { molecule, cpR, radon, humidity, xenon } = gasOf(p);
  const dew = xenon ? xenonDew : radonDew;
  const M = molecule * 1e-3, cp = cpR * R_GAS;
  const n = Math.ceil(a.top / STEP) + 2;
  const T = new Float32Array(n), P = new Float32Array(n), D = new Float32Array(n);
  // compressibility of a real gas (xenon): Z = 1 + B(T)·p/(R·T); 1 for the ideal gas of the old worlds
  const rg = a.real;
  const zOf = (Tk: number, pk: number) => (rg ? 1 + (rg.b * (rg.t0 / Tk) ** rg.n * pk) / (R_GAS * Tk) : 1);
  let t = Ts, pr = a.p0 ?? 0;
  let w = pr > 0 ? (humidity * waterSat(Ts)) / pr : 0; // mole fraction of water vapour
  // radon only condenses if the ground itself is warmer than its dew point (on Dämmer, dust, nothing happens)
  const radonCan = radon > 0 && pr > 0 && Ts > dew(radon * pr);
  let cloudBase = Infinity, frost = Ts < 273.15 ? 0 : Infinity, deck = Infinity;
  for (let i = 0; i < n; i++) {
    const z = i * STEP;
    T[i] = Math.max(lid, t);
    const zf = zOf(Math.max(t, lid), pr);
    P[i] = pr;
    D[i] = (pr * M) / (zf * R_GAS * Math.max(t, lid));
    const g = p.g * (p.radius / (p.radius + z)) ** 2;
    let dTdz = (-g * M) / cp;
    if (radonCan && pr > 0 && t <= dew(radon * pr)) {
      // on the radon deck and above: the temperature is the dew point of the radon at this pressure
      if (deck === Infinity) deck = z;
      const tNext = dew(radon * pr * Math.exp((-M * g * STEP) / (R_GAS * Math.max(t, lid) * zf)));
      pr *= Math.exp((-M * g * STEP) / (R_GAS * Math.max(t, lid) * zf));
      t = tNext;
      if (t < 273.15 && frost === Infinity) frost = z;
      continue;
    }
    if (w > 0 && pr > 0 && w * pr >= waterSat(t)) {
      // saturated: the moist adiabat in molar terms (gas plus vapour), the condensate falls out
      if (cloudBase === Infinity) cloudBase = z;
      w = waterSat(t) / pr;
      const L = t > 273.15 ? L_WATER : L_ICE;
      dTdz = (-g * M * (1 + (L * w) / (R_GAS * t))) / (cp + (L * L * w) / (R_GAS * t * t));
    }
    if (t < 273.15 && frost === Infinity) frost = z;
    pr *= Math.exp((-M * g * STEP) / (R_GAS * Math.max(t, lid) * zf));
    t = Math.max(lid, t + dTdz * STEP);
  }
  const out = { T, P, D, cloudBase, frost, deck };
  byT.set(key, out);
  return out;
}

/** the heights of the weather on a body, m over sea level (Infinity: none): water clouds, 0 °C, radon deck */
export function weatherHeights(p: PlanetDef, latDeg = 45) {
  if (!p.atmosphere) return { cloudBase: Infinity, frost: Infinity, deck: Infinity };
  const { cloudBase, frost, deck } = profile(p, groundTemperature(p) + LAT_BIAS * latFactor(latDeg));
  return { cloudBase, frost, deck };
}

/**
 * the temperature of the air at a height over sea level, K, for a place at this latitude. The ground data is the
 * MEAN over the planet; the default latitude 45 gives it, so callers without a position keep their number.
 */
export function airTemperature(p: PlanetDef, altitude: number, latDeg = 45): number {
  const Ts = groundTemperature(p) + LAT_BIAS * latFactor(latDeg);
  if (!p.atmosphere) return Ts;
  const T = profile(p, Ts).T;
  const x = Math.max(0, altitude) / STEP;
  const i = Math.floor(x);
  if (i >= T.length - 1) return T[T.length - 1];
  return T[i] + (T[i + 1] - T[i]) * (x - i);
}

/** a value of a profile array at a height over sea level (linear between the steps; the last one above) */
const along = (arr: Float32Array, altitude: number) => {
  const x = Math.max(0, altitude) / STEP, i = Math.floor(x);
  return i >= arr.length - 1 ? arr[arr.length - 1] : arr[i] + (arr[i + 1] - arr[i]) * (x - i);
};
/** a body whose air is a real gas: pressure and density follow the temperature profile, not exp(−h/H) */
export const isRealAir = (p: PlanetDef) => !!p.atmosphere?.real && !!p.atmosphere.p0;
/** the pressure of a real-gas air at a height, Pa (0 above the air) */
export function realPressure(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere!;
  if (altitude > a.top) return 0;
  return along(profile(p, groundTemperature(p)).P, altitude);
}
/** the density of a real-gas air at a height, kg/m³ (0 above the air) */
export function realDensity(p: PlanetDef, altitude: number): number {
  const a = p.atmosphere!;
  if (altitude > a.top) return 0;
  return along(profile(p, groundTemperature(p)).D, altitude);
}

/** the speed of sound at the ground of a body (its mean temperature), m/s: 144 on Grünhafen */
export const soundAtGround = (p: PlanetDef) => {
  const { molecule } = gasOf(p);
  return Math.sqrt((gammaOf(p) * K_B * groundTemperature(p)) / (molecule * U));
};
/** the speed of sound of Grünhafen's air at 293 K, m/s - the reference the sound effects are tuned to */
export const SOUND_GROUND = Math.sqrt(((2.71 / 1.71) * K_B * 293) / (184 * U));

/** the speed of sound in the air at a height over sea level, m/s; 0 where there is no air */
export function soundSpeed(p: PlanetDef, altitude: number, latDeg = 45): number {
  const a = p.atmosphere;
  if (!a || altitude > a.top) return 0;
  const { molecule } = gasOf(p);
  const ideal = Math.sqrt((gammaOf(p) * K_B * airTemperature(p, altitude, latDeg)) / (molecule * U));
  // the real gas: the deviation fades with the pressure
  // the real gas: the deviation grows with the pressure and the cold (fits of the NIST isotherms)
  if (a.real && a.p0) {
    const T = airTemperature(p, altitude, latDeg);
    return ideal * (1 - a.real.d * (a.real.t0 / T) ** a.real.m * (realPressure(p, altitude) / 1e5));
  }
  return ideal;
}

/** the Mach number of a speed in that air; 0 where there is no air */
export const machOf = (p: PlanetDef, altitude: number, speed: number, latDeg = 45): number => {
  const c = soundSpeed(p, altitude, latDeg);
  return c > 0 ? speed / c : 0;
};

/** the density of the air at sea level, kg/m³: p·M/(R·T) - 7.6 on Grünhafen; 0 without a gas pressure */
export const seaDensity = (p: PlanetDef) => {
  const a = p.atmosphere;
  if (!a || !a.p0) return 0;
  if (a.real) return realDensity(p, 0);
  return (a.p0 * gasOf(p).molecule * 1e-3) / (R_GAS * groundTemperature(p));
};

/**
 * How thick the air is for the ship at sea level, relative to the density the Falke was designed in (plan 13.11,
 * 10.12.2026: the Falke feels the real density). A gas air counts with its real density from pressure, gas and
 * temperature; a shell without gas pressure (Dämmer's dust) keeps its hand-set drag value (0.06 = 1).
 */
export const airFactorSea = (p: PlanetDef) => {
  const a = p.atmosphere;
  if (!a) return 0;
  return a.p0 ? seaDensity(p) / (a.design ?? RHO_DESIGN) : a.drag / 0.06;
};
