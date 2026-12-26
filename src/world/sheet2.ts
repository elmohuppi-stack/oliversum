// World sheet 2 (13.12.2026): the settings of the NEW world (G = 100×, 63.71 km, luminous body, 10 bar xenon) as DATA,
// and every derived number of weltkarte.md as a FUNCTION of them. One truth: documents quote this file, not the
// other way round (plan.md, "Arbeitsregeln gegen das Chaos"). Pure functions, no imports from the game, so the game
// is not touched and world 1 need not be frozen first. Tests: sheet2.test.ts.
//
// Data quality (Roadmap 1.4, 19.12.2026): belegt sind Xenon (NIST WebBook: M, Tc, Tripelpunkt, Siedepunkt, c_p) und die
// CI-Häufigkeiten von U und der Platinmetalle (Lodders 2003, Table 6). Die übrigen [mem]-Marken bleiben, mit Grund:
// - Wärmeproduktion U und Th (heatFlux): Standardwerte aus dem Lehrbuch, Quelle noch offen
// - Hydratdichte 1,9·10³ kg/m³ (hydrateSink): keine Quelle gefunden; Festigkeit des Methanhydrats gegen Eis 20–40×
//   (Durham et al. 2003, USGS) belegt nur die Richtung (dickere Gletscher), keine Zahl
// - Verdampfungs- und Sublimationsenthalpie des Xenons, Wasser-Sättigung (Bolton 1980), Verdampfungswärme des Wassers:
//   Richtwerte, Quelle noch offen
// - Kohlenstoff im CI und Benchmark-Werte (CARBON_BENCH): Literaturbereiche, Quelle noch offen
// - 5 500 K des Leuchtkörpers: Setzung, kein Messwert
// Ein Wert mit [mem] zählt nicht als Stufe A.

export const YEAR = 3.156e7; // s
export const R_GAS = 8.314; // J/(mol K)

// ---------- settings (D in the map: decided, not derived) ----------
export const SET = {
  G: 6.674e-11 * 100, // F1
  R: 63.71e3, // F2, vom Spieler am 19.12.2026 auf 63,71 km gesetzt (vorher 63,5 „vorerst“)
  g: 9.807, // F2, ebenso (vorher 9,81)
  /** the luminous body (F4): mass chosen so that Grünhafen runs with 7 km/s at a0 */
  Ms: 1.77e25,
  a0: 2.41e9, // Grünhafen's orbit radius
  L: 1.6e23, // luminosity, W
  Rs: 15.7e6, // radius of the luminous body
  /** air (L0) */
  p0: 10e5, // Pa
  xe: 0.99,
  o2: 0.01,
  Mxe: 0.131293, // kg/mol, NIST WebBook („Molecular weight“ 131.293; belegt 19.12.2026)
  Mo2: 0.032,
  gammaXe: 5 / 3, // monatomic
  cpXe: 158.3, // J/(kg K) = c_p(ideal gas) / M = 20.786 / 0.131293; NIST Shomate (JANAF), belegt 19.12.2026
  tCritXe: 289.74, // K, NIST WebBook (Theeuwes & Bearman 1970), belegt 19.12.2026
  /** inner structure (P0): core share of the mass */
  coreFrac: [0.61, 0.68] as const,
  /** U in the shell, ppm; Th/U (P0) */
  uPpm: [25, 45] as const,
  thU: 4,
  /** giants (F7, 5.25 trial setting) */
  giants: [
    { a: 4.4, M: 1.77e22, R: 1350e3 },
    { a: 8.5, M: 5.3e21, R: 900e3 },
  ],
  /** planets of the system in units of a0 (F7) */
  bodies: { glut: 0.4, hot: 0.7, home: 1, cold: 1.9, belt: 2.6 },
  /** day (P2) */
  dayH: [4, 6] as const,
  orbitAlt: 90e3, // first durable orbit (G1)
  // ---------- set on 22.12.2026 (Roadmap): what the player measures on the ground ----------
  /** mean temperature at the sea, K (L5: window 305–320 K). At 312 K the dry hydrate line lies at ~350 m, the height of the area rule */
  T0: 312,
  /** the tropopause (L3), K: the air cools up to here and then stays as cold. Middle of the skin temperature 212–227 K, so xenon
   *  condenses nowhere: at 220 K it would take ~10 bar, and there are ~3 */
  Ttrop: 220,
  /** where the game's air ends, m: ~5 Pa are left there, too little to brake a ship; far under the first durable orbit */
  airTop: 25e3,
  /** the ground: at most this share of the globe above the hydrate line (area rule, L8), the highest peaks, the mean depth of the sea (M1) */
  high: { above: 350, share: 0.03 },
  peak: [1500, 2300] as const,
  seaDepth: [180, 400] as const,
  seaShare: [0.3, 0.7] as const,
};

// ---------- planet and star ----------
export function planet() {
  const { G, R, g } = SET;
  const GM = g * R * R;
  const M = GM / G;
  const A = 4 * Math.PI * R * R;
  return {
    GM, M, A,
    rho: M / ((4 / 3) * Math.PI * R ** 3),
    vOrb: Math.sqrt(g * R),
    vEsc: Math.sqrt(2 * g * R),
    /** pressure in the centre, uniform-density estimate */
    pCentre: (2 / 3) * Math.PI * G * (M / ((4 / 3) * Math.PI * R ** 3)) ** 2 * R * R,
  };
}

export function star() {
  const { G, Ms, a0, L, Rs } = SET;
  const v = Math.sqrt((G * Ms) / a0);
  return {
    v,
    yearDays: (2 * Math.PI * a0) / v / 86400,
    earthMasses: Ms / 5.972e24,
    rho: Ms / ((4 / 3) * Math.PI * Rs ** 3),
    gSurface: (G * Ms) / Rs ** 2,
    /** Kelvin-Helmholtz time: how long gravity alone could pay the light (a lower bound on "anomaly") */
    tKH: ((G * Ms * Ms) / Rs / L) / YEAR,
    /** share of rest energy radiated per Gyr */
    restShare: (L * 1e9 * YEAR) / (Ms * 9e16),
    /** surface temperature from L and Rs */
    T: Math.pow(L / (4 * Math.PI * Rs * Rs * 5.670374e-8), 0.25),
    angularDeg: ((2 * Rs) / a0) * (180 / Math.PI),
    flux: L / (4 * Math.PI * a0 * a0),
  };
}

// ---------- Grünhafens Monde (Roadmap 1.4b, entschieden 19.12.2026) ----------
/**
 * Drei Monde. Entscheidungen des Spielers: der große Mond höchstens halb so groß wie der Planet im Radius (sonst
 * Pluto–Charon, 0,51), hier 20 km; Kiesel kleiner als bisher; ein dritter, winziger Mond weit außen, exzentrisch und
 * geneigt (eine Idee, die im fertigen Spiel nicht sein muss). Die Dichten sind Setzungen (Gestein gemischt mit Eis):
 * die Schwerkraft folgt aus Radius und Dichte, g = 4/3·π·G·ρ·R. Bahnradien vom Mittelpunkt, m.
 * Der Kleine Mond (Kiesel) liegt innerhalb der Synchronbahn (weltenbau.md F7: er fällt, in 0,04–60 Mio a), der große
 * bei 3–4,6 Mio m; der dritte rückläufig (bis etwa 0,9 Hill-Radien stabil gegenüber 0,5 bei rechtläufigen,
 * Hamilton & Burns 1991, aus dem Gedächtnis [mem], N-Körper-Lauf steht aus).
 */
export const MOONS = {
  kiesel: { name: 'Kiesel', a: 500e3, R: 8e3, rho: 3000, e: 0, incDeg: 0 },
  gross: { name: 'noch ohne Namen', a: 3.4e6, R: 20e3, rho: 3300, e: 0, incDeg: 0 },
  klein: { name: 'noch ohne Namen', a: 5.2e6, R: 1e3, rho: 2000, e: 0.18, incDeg: 150 },
};
export type MoonKey = keyof typeof MOONS;

export function moon(key: MoonKey) {
  const m = MOONS[key];
  const mass = (4 / 3) * Math.PI * m.R ** 3 * m.rho;
  const g = (4 / 3) * Math.PI * SET.G * m.rho * m.R;
  const hill = m.a * Math.cbrt(mass / (3 * planet().M));
  return {
    ...m, mass, g, hill,
    vEsc: Math.sqrt(2 * g * m.R),
    vOrbSurface: Math.sqrt(g * m.R),
    /** Verhältnis der Radien zum Planeten (Pluto–Charon 0,51; Erde–Mond 0,27) */
    radiusRatio: m.R / SET.R,
    massRatio: mass / planet().M,
    periapsis: m.a * (1 - m.e),
    apoapsis: m.a * (1 + m.e),
    periodH: (2 * Math.PI * Math.sqrt(m.a ** 3 / planet().GM)) / 3600,
  };
}

/** Einflusssphäre (Laplace) von Grünhafen um den Leuchtkörper: r = a · (m / M)^(2/5); darin gilt seine Schwerkraft */
export const soiHome = () => SET.a0 * Math.pow(planet().M / SET.Ms, 0.4);

/** equilibrium temperature of a body at ratio a/a0 for albedo A (a measure of position only) */
export function tEq(ratio: number, albedo = 0.3) {
  const f = SET.L / (4 * Math.PI * (ratio * SET.a0) ** 2);
  return Math.pow((f * (1 - albedo)) / (4 * 5.670374e-8), 0.25);
}

/** Hill radius of a body of mass m at ratio a/a0 */
export function hillRadius(m: number, ratio: number) {
  return ratio * SET.a0 * Math.cbrt(m / (3 * SET.Ms));
}

/** synchronous orbit radius (from the centre) for a day of T hours */
export function synchronousRadius(dayH: number) {
  const T = dayH * 3600;
  return Math.cbrt((planet().GM * T * T) / (4 * Math.PI * Math.PI));
}

// ---------- giants ----------
export function giant(i: 0 | 1) {
  const { G, giants } = SET;
  const { M, R, a } = giants[i];
  return {
    M, R, a,
    rho: M / ((4 / 3) * Math.PI * R ** 3),
    g: (G * M) / (R * R),
    vEsc: Math.sqrt((2 * G * M) / R),
    mu: M / SET.Ms,
    hill: hillRadius(M, a),
  };
}

// ---------- the air ----------
/**
 * Xenon at 10 bar from the NIST WebBook (fluid properties, isotherms: https://webbook.nist.gov/cgi/fluid.cgi?ID=C7440633,
 * Lemmon & Span 2006 equation of state; downloaded 20.12.2026): density kg/m³, speed of sound m/s, c_p J/(mol K).
 * The ideal gas is 5–7 % too thin here (Z = 0.94–0.96), the speed of sound 2 % too fast, c_p 13 % too small.
 */
export const NIST_XE_10BAR = [
  { T: 293, rho: 57.160, sound: 171.78, cp: 23.568 },
  { T: 305, rho: 54.522, sound: 175.93, cp: 24.039 },
  { T: 320, rho: 51.585, sound: 180.9, cp: 25.14 },
] as const;

/**
 * the second virial coefficient B(T) = b·(t0/T)^n of xenon, fitted to the NIST isotherms at 200, 240, 270, 293, 305 and 320 K
 * (0.5–12 bar, 20.12.2026): B = −282, −197, −157, −134, −124, −112 cm³/mol (p → 0). The sound: 1 − c/c_ideal per bar of pressure
 * d·(t0/T)^m, 0.0024 per bar at 293 K, 0.0052 at 240 K, 0.0096 at 200 K.
 */
export const XE_REAL = { b: -133.5e-6, t0: 293, n: 1.95, d: 0.0024, m: 3.6 };
/** compressibility of xenon at T (K) and p (Pa): Z = 1 + B(T)·p/(R·T) */
export const xenonZ = (T: number, p: number) => 1 + (XE_REAL.b * (XE_REAL.t0 / T) ** XE_REAL.n * p) / (R_GAS * T);
/** 1 − c_real/c_ideal of xenon at T (K) and p (Pa) */
export const xenonSoundDev = (T: number, p: number) => XE_REAL.d * (XE_REAL.t0 / T) ** XE_REAL.m * (p / 1e5);

/** more NIST points, gas phase: [T in K, p in bar, density kg/m³, speed of sound m/s] (same source and day) */
export const NIST_XE_POINTS: readonly (readonly [number, number, number, number])[] = [
  [200, 1.0, 8.0318, 143.95],
  [200, 2.0, 16.356, 142.54],
  [200, 5.0, 43.484, 137.54],
  [240, 1.0, 6.6451, 158.4],
  [240, 2.0, 13.426, 157.62],
  [240, 5.0, 34.673, 155.18],
  [240, 8.0, 57.498, 152.52],
  [270, 1.0, 5.8896, 168.29],
  [270, 2.0, 11.864, 167.76],
  [270, 5.0, 30.327, 166.15],
  [270, 8.0, 49.686, 164.46],
  [293, 1.0, 5.4192, 175.46],
  [293, 2.0, 10.899, 175.06],
  [293, 5.0, 27.722, 173.86],
  [293, 8.0, 45.161, 172.62],
  [293, 10.0, 57.16, 171.78],
  [305, 1.0, 5.2027, 179.08],
  [305, 2.0, 10.457, 178.73],
  [305, 5.0, 26.543, 177.7],
  [305, 8.0, 43.146, 176.64],
  [305, 10.0, 54.522, 175.93],
  [320, 1.0, 4.9556, 183.49],
  [320, 2.0, 9.9537, 183.21],
  [320, 5.0, 25.212, 182.34],
  [320, 8.0, 40.888, 181.48],
  [320, 10.0, 51.585, 180.9],
];

/** the real xenon at 10 bar and ground temperature T (K, valid 293–320 K): linear between the NIST points */
export function xenonReal(T: number) {
  const t = NIST_XE_10BAR, i = Math.min(1, Math.max(0, T < t[1].T ? 0 : 1));
  const a = t[i], b = t[i + 1], u = (T - a.T) / (b.T - a.T);
  const mix = (x: number, y: number) => x + (y - x) * u;
  const rho = mix(a.rho, b.rho), sound = mix(a.sound, b.sound), cp = mix(a.cp, b.cp);
  const rhoIdeal = (SET.p0 * SET.Mxe) / (R_GAS * T), soundIdeal = Math.sqrt((SET.gammaXe * R_GAS * T) / SET.Mxe);
  return { rho, sound, cp, /** compressibility Z = p/(ρ R_s T) */ z: rhoIdeal / rho, /** 1 − c_real/c_ideal */ soundDev: 1 - sound / soundIdeal };
}

/** ideal-gas numbers of the xenon air at ground temperature T (the real gas deviates by ~5-8 % near T_crit) */
export function air(T: number) {
  const { p0, g, Mxe, gammaXe } = SET;
  const Rs = R_GAS / Mxe;
  const H = (Rs * T) / g;
  return {
    rho: (p0 * Mxe) / (R_GAS * T),
    sound: Math.sqrt((gammaXe * Rs) * T),
    H,
    dryLapse: (g / SET.cpXe) * 1000, // K/km
    /** ideal-gas pressure ratio exponent along the dry adiabat: p ∝ T^k */
    kAdiabat: g / (Rs * (g / SET.cpXe)),
  };
}

/**
 * Die Luft von Newton, wie das Spiel sie braucht (19.12.2026, Roadmap 2.2): Druck, mittlere Molekülmasse (u), c_p/R, Boden-
 * temperatur und Skalenhöhe H = R·T/(M·g) in m. Das Spiel liest sie hier, nicht aus eigenen Zahlen; der Test
 * `world2-air.test.ts` prüft Dichte und Schall gegen `air()`.
 */
export function gameAir(T = SET.T0) {
  const M = SET.xe * SET.Mxe + SET.o2 * SET.Mo2;
  return {
    p0: SET.p0,
    molecule: M * 1000,
    cpR: SET.xe * 2.5 + SET.o2 * 3.5,
    ground: T,
    lid: SET.Ttrop,
    share: SET.xe,
    H: (R_GAS * T) / (M * SET.g),
    /** the real gas, fitted to the NIST isotherms 200–320 K up to 10 bar (xenonZ, xenonSoundDev) */
    real: XE_REAL,
  };
}

/**
 * Wind der Luft aus dem Thermischen-Wind-Gleichgewicht (19.12.2026): u = R_spez · ΔT · Δln p / (2 Ω L) mit
 * L = Planetenradius (die Bänder reichen von Pol zu Pol), Δln p = 2 (der Strahlstrom liegt zwei Skalenhöhen hoch),
 * Ω aus dem mittleren Tag (5 h). Der Temperaturunterschied zwischen Äquator und Pol ist eine ANNAHME: 5 K – die
 * dichte, schwere Luft gleicht ihn in langer Zeit aus. Das ergibt etwa 14 m/s im Strahlstrom, Mach 0,08.
 */
export function thermalWind(dT = 5) {
  const M = SET.xe * SET.Mxe + SET.o2 * SET.Mo2;
  const omega = (2 * Math.PI) / (((SET.dayH[0] + SET.dayH[1]) / 2) * 3600);
  return ((R_GAS / M) * dT * 2) / (2 * omega * SET.R);
}

/** O2 inventory of the air: the column of O2 in a well-mixed air of mean molar mass */
export function o2Inventory(o2 = SET.o2) {
  const { p0, g } = SET;
  const Mmean = SET.xe * SET.Mxe + o2 * SET.Mo2;
  const A = planet().A;
  return (((o2 * p0) / g) * (SET.Mo2 / Mmean)) * A;
}

export function xenonInventory() {
  const { p0, g } = SET;
  return (SET.xe * p0 / g) * (SET.Mxe / (SET.xe * SET.Mxe + SET.o2 * SET.Mo2)) * planet().A;
}

// ---------- inside: shell, heat, enrichment ----------
export function shell() {
  const M = planet().M;
  return SET.coreFrac.map((c) => ({ core: c, mass: (1 - c) * M, onePercent: 0.01 * (1 - c) * M }));
}

/** radiogenic heat flux today (W/m²) for U ppm and Th/U, spread over the silicate mass only */
export function heatFlux(uPpm: number, coreFrac: number) {
  // heat per kg today [mem]: U (natural) 9.8e-5 W/kg, Th 2.64e-5 W/kg
  const u = uPpm * 1e-6, th = u * SET.thU;
  const per = u * 9.8e-5 + th * 2.64e-5; // W per kg of silicate
  const P = per * (1 - coreFrac) * planet().M;
  return P / planet().A;
}

/** enrichment over CI chondrites. CI (Lodders 2003, Table 6, Si = 10⁶): U 9.306·10⁻³ atoms → 8.4 ppb by mass; Pt-group (Ru, Rh, Pd, Os, Ir, Pt) 9.0·10² µg per 10⁶ Si → 3.4 ppm by mass (belegt 19.12.2026, Rh 0.3708 aus derselben Tabelle) */
export function enrichment(pgeShareOfCore: number, coreFrac: number, uPpm: number) {
  const uBulk = uPpm * 1e-6 * (1 - coreFrac);
  const pgeBulk = pgeShareOfCore * coreFrac;
  return { u: uBulk / 8.4e-9, pge: pgeBulk / 3.4e-6 };
}

// ---------- oxygen, carbon, water ----------
/** O2 loss in kg/s from a mean residence time (years) */
export function o2LossFromResidence(years: number, o2 = SET.o2) {
  return o2Inventory(o2) / (years * YEAR);
}

/**
 * Carbon needed for `years` of air at constant `lossO2` + `lava` O2 sinks (kg/s each); C per O2: 12/32 (burying one
 * mole of C releases one mole of O2). Returns kg C, share of silicate (C), and as CaCO3.
 */
export function carbonNeed(lossO2: number, lavaO2: number, years = 1e9) {
  const O2 = (lossO2 + lavaO2) * years * YEAR;
  const C = O2 * (12 / 32);
  return shell().map((s) => ({
    core: s.core,
    C,
    shareC: C / s.mass,
    shareCaCO3: (C * (100 / 12)) / s.mass,
  }));
}

/** lava O2 sink in kg/s: melt rate (kg/s) × mol O2 per kg melt × 32 g/mol */
export function lavaSink(meltRate: number, molPerKg: number) {
  return meltRate * molPerKg * 0.032;
}

// ---------- hydrate and snow line (map L8, weltkarte Nachtrag 7 C) ----------
/**
 * Xe hydrate (sI, three-phase H+Lw+G) dissociation temperature (K) at pressure pBar.
 * Source: Sugahara, J. Chem. Eng. Data 2016, 61(12), 4057–4060, doi:10.1021/acs.jced.6b00541, eq. (1):
 * ln(p/p0) = a + bT, p0 = 1 MPa, a = −29.204, b = 0.10004 K⁻¹ (r = 0.99993). Replaces the earlier
 * memory-based curve (1.5 bar at 273.15 K), which was too low by a factor of about 3 at 273 K.
 */
export function hydrateTemp(pBar: number) {
  const a = -29.204, b = 0.10004; // eq. (1), p in MPa
  return (Math.log(pBar / 10) - a) / b; // pBar/10 = p in MPa
}

/** height (km) where the dry adiabat reaches the hydrate curve, and where it reaches 273.15 K (dry and 37 K/km moist) */
export function lineHeights(T0: number, p0Bar = 10) {
  const a = air(T0);
  const Gam = a.dryLapse; // K/km
  let hydrate = NaN;
  for (let z = 0; z < 6; z += 0.001) {
    const T = T0 - Gam * z;
    if (T <= 0) break;
    const p = p0Bar * Math.pow(T / T0, a.kAdiabat);
    if (T <= hydrateTemp(p)) { hydrate = z; break; }
  }
  return {
    hydrate,
    snowDry: (T0 - 273.15) / Gam,
    snowMoist: (T0 - 273.15) / 37,
  };
}

/** volume of hydrate that holds all xenon of the air (hydrate: 56 % Xe by mass, density ~1.9e3 kg/m³ [mem]), and its depth over `landFraction` of the surface */
export function hydrateSink(landFraction: number) {
  const mHyd = xenonInventory() / 0.56;
  const V = mHyd / 1900;
  return { mHyd, V, depthOverLand: V / (landFraction * planet().A) };
}

// ---------- orbits and travel (all Hohmann, circular, coplanar) ----------
export function hohmann(ratio1: number, ratio2: number) {
  const mu = SET.G * SET.Ms;
  const a1 = ratio1 * SET.a0, a2 = ratio2 * SET.a0;
  const v1 = Math.sqrt(mu / a1), v2 = Math.sqrt(mu / a2);
  const at = (a1 + a2) / 2;
  const dep = Math.abs(v1 * (Math.sqrt((2 * a2) / (a1 + a2)) - 1)); // v_inf at the start body
  const arr = Math.abs(v2 * (1 - Math.sqrt((2 * a1) / (a1 + a2)))); // v_inf at the target body
  return { vInfDep: dep, vInfArr: arr, days: (Math.PI * Math.sqrt((at ** 3) / mu)) / 86400 };
}

/** burn from a circular orbit at altitude `alt` to leave with excess speed vInf from a body with GM */
export function departureBurn(vInf: number, GM = planet().GM, R = SET.R, alt = SET.orbitAlt) {
  const r = R + alt;
  const vc = Math.sqrt(GM / r);
  return Math.sqrt(vInf * vInf + (2 * GM) / r) - vc;
}

/** speed at which a returning ship meets the surface/atmosphere edge of a Grünhafen-sized planet (no braking burn) */
export function entrySpeed(vInf: number) {
  return Math.sqrt(vInf * vInf + planet().vEsc ** 2);
}

/** one-way departure cost from Grünhafen's orbit to a body at ratio r, entry speed on the way home */
export function trip(ratio: number) {
  const h = hohmann(1, ratio);
  return {
    ...h,
    departure: departureBurn(h.vInfDep),
    entryHome: entrySpeed(h.vInfDep),
    synodicDays: 1 / Math.abs(1 / (yearDaysAt(1)) - 1 / yearDaysAt(ratio)),
  };
}

export function yearDaysAt(ratio: number) {
  const a = ratio * SET.a0;
  return (2 * Math.PI * Math.sqrt((a ** 3) / (SET.G * SET.Ms))) / 86400;
}

/**
 * Round trip to a Grünhafen-sized body with air (the sisters), in km/s units of m/s: balloon start at home, then
 * orbit there either with a balloon (`balloonThere`) or from the ground (`groundStart`, the middle of 2.5–3.3).
 * Own approximation: the sister is taken to be as large as Grünhafen. Aerobraking on arrival and on return: no burn.
 */
export function roundTripSister(ratio: number, balloonThere: boolean, balloonToOrbit = 1150, groundStart = 2900) {
  const h = hohmann(1, ratio);
  const out = departureBurn(h.vInfDep);
  const back = departureBurn(h.vInfArr);
  return balloonToOrbit + out + (balloonThere ? balloonToOrbit : groundStart) + back;
}

/** days for a flat ocean basin: the day follows 2 × basin period ∝ 1/sqrt(depth); reference 4.6 h at 300 m (5.20/5.23, A2) */
export function dayFromDepth(depth: number) {
  return 4.6 * Math.sqrt(300 / depth);
}

/** acoustic-type energy flux of a pressure wave dp at the ground, W/m²: ½ dp² / (ρ c). Order of magnitude only (weltkarte Nachtrag 7 A); how much of it breaks above the homopause is NOT computed. */
export function tideWaveFlux(dpPa: number, T = 300) {
  const a = air(T);
  return (0.5 * dpPa * dpPa) / (a.rho * a.sound);
}

/** luminous body's black-body temperature, K. [mem] 5500 K as in 5.19; the real spectrum below 145 nm is open (chromosphere excess, F6). */
export const T_STAR = 5500;

/**
 * Spektrum-Setzung Option A (Spieler, 13.12.2026): ohne Chromosphäre liegt das Ultraviolett unter einer kühleren
 * Schicht. Proxy: ein Planck-Verlauf mit T_UV für die Wellenlängen unter 200 nm, dazu T_STAR im Sichtbaren.
 * T_UV = 4 500 K ist vom Spieler bestätigt (19.12.2026, Phase 0, Schritt 0.1). Die echte Form braucht
 * eine Quelle (Stufe A: gemessenes Sonnenspektrum, z. B. SORCE/SOLSTICE, auf den Leuchtkörper skaliert).
 */
export const T_UV = 4500;

/** Band flux at the planet under Option A: Planck T_UV below 200 nm, T_STAR above, W/m² (no atmosphere). */
export function planetBandFluxA(nm1: number, nm2: number) {
  const lo = Math.max(nm1, 0), hi = Math.min(nm2, 200);
  const uv = hi > lo ? planetBandFlux(lo, hi, T_UV) : 0;
  const vis = nm2 > 200 ? planetBandFlux(Math.max(nm1, 200), nm2, T_STAR) : 0;
  return uv + vis;
}

/** photon-energy flux at the planet between two wavelengths (nm) from a black body of T_STAR, W/m² (no atmosphere). Abschätzung A. */
export function planetBandFlux(nm1: number, nm2: number, T = T_STAR) {
  const h = 6.626e-34, c = 2.998e8, kB = 1.381e-23;
  const N = 2000;
  let sum = 0;
  for (let i = 0; i < N; i++) {
    const l = (nm1 + ((i + 0.5) / N) * (nm2 - nm1)) * 1e-9;
    sum += (2 * h * c * c) / l ** 5 / (Math.exp((h * c) / (l * kB * T)) - 1);
  }
  const B = (sum * (nm2 - nm1) * 1e-9) / N;
  return Math.PI * B * (SET.Rs / SET.a0) ** 2;
}

/**
 * Greatest extra heating of the upper layer (global mean, after efficiency) that keeps the exobase ≤ 270 K and the air
 * bound, W/m², by the density n (m⁻³) where it is deposited. 5.19 thermosphere model with an added Gaussian heating
 * (archiv/pruefung/r3/heizung-A, scanA2/scanA3). Basis: XUV 4·10⁻⁴ W/m² (F6 alt). **F6 ist seit 19.12.2026 5·10⁻⁴; diese Tabelle ist noch nicht neu gerechnet.**  O₂ 1 %, 1 % atomic O. `inf` = no limit up to 0.3 W/m².
 * Rows: CO₂ 0.1 %, 0.3 %. Columns: n = 10¹⁶, 10¹⁷, 10¹⁸, 10¹⁹, 6·10¹⁹.
 * Updated 19.12.2026 to F6 = 5·10⁻⁴ (archiv/pruefung/r3/heizung-F6-5e-4); the earlier values were for 4·10⁻⁴.
 */
export const HEAT_TOLERANCE = {
  n: [1e16, 1e17, 1e18, 1e19, 6e19],
  co2: [0.001, 0.003],
  atomicO1pc: [
    [2.5e-5, 6.7e-5, 1.8e-4, 4.3e-2, Infinity],
    [3.5e-5, 9.3e-5, 6.4e-4, 1.1e-1, Infinity],
  ],
  /** same with only 0.01 % atomic O, CO₂ 0.3 %: 30–600× less. CO₂ 0.1 % with 0.01 % O is already above 270 K with no extra heating (tolerance 0). */
  atomicO001pc: [3.6e-6, 7.0e-6, 1.8e-5, 1.8e-4, 8.6e-3],
};

/** tolerated extra heating at density n for CO₂ row `iCo2` (0: 0.1 %, 1: 0.3 %), log-log interpolation between the scanned densities */
export function heatTolerance(n: number, iCo2 = 1) {
  const ns = HEAT_TOLERANCE.n, f = HEAT_TOLERANCE.atomicO1pc[iCo2];
  if (n <= ns[0]) return f[0];
  for (let i = 1; i < ns.length; i++) {
    if (n <= ns[i]) {
      if (!isFinite(f[i])) return Infinity;
      const t = Math.log(n / ns[i - 1]) / Math.log(ns[i] / ns[i - 1]);
      return Math.exp(Math.log(f[i - 1]) * (1 - t) + Math.log(f[i]) * t);
    }
  }
  return Infinity;
}

/**
 * Atomic oxygen of the upper layer (mixing ratio) when the far-UV (130–200 nm) splits the O₂ and recombination is slow:
 * O + O + Xe(M) → O₂ takes ~8 days at 6·10¹⁹ m⁻³ with the N₂ rate and still ~18 h at 10× that; the day is 4–6 h, so the layer
 * stays split: x(O) ≈ 2·x(O₂). At 60× the rate (3 h) the night would recombine about half: then x(O) ≈ x(O₂), still the 1 % row. Ozone and HOx cycles are NOT included. (Abschätzung A, own calculation.)
 */
export function atomicOxygen(xO2: number) {
  return 2 * xO2;
}

/** time to recombine split O (s): 1 / (2 k [M] [O]) with k = 4.7e-33 (300/T)² cm⁶/s × `rateFactor` (xenon as third body is unknown) */
export function oRecombinationTime(nM_m3: number, xO: number, T = 200, rateFactor = 1) {
  const nM = nM_m3 * 1e-6; // cm⁻³
  const k = 4.7e-33 * (300 / T) ** 2 * rateFactor;
  return 1 / (2 * k * nM * (xO * nM));
}

/**
 * Abschätzung C. Land above the hydrate line is covered by hydrate glaciers (rain and snow there turn to Xe hydrate); in
 * a steady state they are as thick as ablation allows, `thickness` (m; Earth: mountain glaciers 100–300 m, ice sheets ~2 km).
 * Returns the share of the air's xenon they hold, for a land surface whose area above height z falls like exp(-z/hs)
 * (`hs` m, mean land height above the sea; Earth ~840 m) and `landFraction` of the planet, with the line at `lineKm`.
 */
export function hydrateHeld(lineKm: number, hs: number, landFraction: number, thickness: number) {
  const area = landFraction * planet().A * Math.exp(-(lineKm * 1e3) / hs);
  const xe = 0.56 * 1900 * thickness * area;
  return { area, areaShare: area / planet().A, xe, share: xe / xenonInventory() };
}

/**
 * Steady surface pressure (bar) when hydrate glaciers take xenon from the air and the pressure (∝ xenon mass) moves the
 * hydrate line (T0, K at the sea): fixed point by bisection. Same hypsometry as `hydrateHeld`.
 * OFFEN (13.12.2026): Der Gletscher-Abschluss ist nicht entschieden. Hier ist die Dicke H frei (nur Massenbilanz).
 * Der Blindtest Lauf 2 verlangt zusätzlich, dass die Oberseite im Gleichgewicht liegt (H* wird dann berechnet).
 * Siehe weltkarte.md, Nachtrag 7 C, „Offene Modellfrage“, und plan.md, Abschnitt 11. Keine Zahl daraus ohne Angabe des Modells.
 */
export function steadyPressure(T0: number, hs: number, landFraction: number, thickness: number) {
  let lo = 0.5, hi = 10;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const h = lineHeights(T0, mid).hydrate;
    const held = hydrateHeld(h, hs, landFraction, thickness).share; // share of the ORIGINAL 10 bar
    (10 * (1 - held) > mid ? (lo = mid) : (hi = mid));
  }
  return (lo + hi) / 2;
}

/** Xe saturation pressure (bar), ideal-gas Clausius–Clapeyron: vapour from the normal boiling point (165.02 K, 1.013 bar, NIST WebBook; Verdampfungsenthalpie 12.64 kJ/mol [mem]), solid below the triple point (161.38 K, 0.816 bar, NIST, belegt 19.12.2026; Sublimationsenthalpie 15.8 kJ/mol [mem]) */
export function xenonSaturation(T: number) {
  const R = 8.314;
  if (T >= 161.38) return 1.013 * Math.exp(-(12640 / R) * (1 / T - 1 / 165.02));
  return 0.816 * Math.exp(-(15800 / R) * (1 / T - 1 / 161.38));
}

/**
 * height (km) at which the dry adiabat (or a constant lapse rate `lapse` K/km) reaches xenon saturation (cold trap).
 * At the crossing T ≈ 176–186 K, above the triple point (161.4 K): xenon condenses as LIQUID (dew, rain, fog), not frost.
 * The pressure follows the hydrostatic law for the given lapse, p ∝ T^(g/(R_s·Γ)); for the dry adiabat that is T^(c_p/R_s).
 * (Fixed 13.12.2026, Durchsicht 8: the constant-lapse branch used the dry exponent; 37 K/km gave 3.2–3.7 km, correct
 * hydrostatics gives 4.0–4.5 km. A constant moist lapse up to 4 km is unrealistic anyway: use `xenonCondensationMoist`.)
 * Caveat: the infinite adiabat ignores the tropopause; if the air above ~2 km is radiative at ~210–230 K, xenon never
 * condenses (weltkarte, Eingangsliste).
 */
export function xenonFrostHeight(T0: number, p0Bar = 10, lapse?: number) {
  const a = air(T0);
  const L = lapse ?? a.dryLapse;
  const k = SET.g / ((R_GAS / SET.Mxe) * (L / 1000));
  for (let z = 0; z < 8; z += 0.001) {
    const T = T0 - L * z;
    if (T <= 20) break;
    const p = p0Bar * Math.pow(T / T0, k);
    if (p >= 0.0 && xenonSaturation(T) <= p * SET.xe) return z;
  }
  return NaN;
}

/** water saturation pressure over liquid, Pa (Bolton 1980 form) [mem] */
export function waterSaturation(T: number) {
  const c = T - 273.15;
  return 611.2 * Math.exp((17.67 * c) / (c + 243.5));
}

/**
 * Xenon condensation height (km) along a pseudo-adiabat that is saturated with water at the ground and dries out with
 * height (the lapse rate rises from ~34–43 K/km at the sea towards the dry 62 K/km). Hydrostatic in 1 m steps, ideal gas,
 * latent heat of water 2.5 MJ/kg [mem]. Same caveat as `xenonFrostHeight` (tropopause). Durchsicht 8, 13.12.2026.
 */
export function xenonCondensationMoist(T0: number, p0Bar = 10) {
  const Rs = R_GAS / SET.Mxe, cp = SET.cpXe, g = SET.g, Lv = 2.5e6, eps = 0.018 / SET.Mxe;
  let T = T0, p = p0Bar * 1e5;
  for (let z = 0; z < 8000; z += 1) {
    const e = waterSaturation(T);
    const r = (eps * e) / (p - e);
    const lapse = (g / cp) * (1 + (Lv * r) / (Rs * T)) / (1 + (Lv * Lv * r) / (cp * 461.5 * T * T));
    T -= lapse;
    p *= Math.exp(-g / (Rs * T));
    if (xenonSaturation(T) * 1e5 <= p * SET.xe) return { km: (z + 1) / 1000, T, pBar: p / 1e5 };
  }
  return { km: NaN, T, pBar: p / 1e5 };
}

// ---------- carbon budget of the air (map A1, L9; Abschätzung B) ----------
/**
 * Oxygen (kg/s, as mass of O atoms and O₂) that escapes from the upper layer, for mixing ratios of O₂ and atomic O at its
 * base. Fit to the 5.19 thermosphere model with XUV 4·10⁻⁴ W/m², CO₂ 0.3 %, no extra heating (archiv/pruefung/r3/heizung-A,
 * 13.12.2026): 3.5 kg/s per 1 % O, 3.7 kg/s per 1 % O₂; fit error ≲ 3 % for O₂ ≤ 1 %, O ≤ 1.8 %. The far UV splits the O₂
 * (x(O) ≈ 2·x(O₂), `atomicOxygen`), so the loss at "1 % O₂" is the O₂-and-O sum below: 6.6 kg/s, not 3.7.
 */
export function oxygenEscape(xO2: number, xO: number) {
  return 370 * xO2 + 350 * xO;
}

/** total oxygen loss at a given O₂-equivalent mixing ratio when the far UV has split the O₂ (A: x(O) ≈ 2 x(O₂), keeps 10 % as O₂) */
export function oxygenEscapeSplit(xO2eq: number) {
  return oxygenEscape(0.1 * xO2eq, 1.8 * xO2eq);
}

/** carbon needed (kg) for constant sinks over `years`, as `carbonNeed` but as one number and share of the silicate shell */
export function carbonShare(lossKgS: number, lavaKgS: number, years: number) {
  return carbonNeed(lossKgS, lavaKgS, years).map((r) => r.shareC);
}

/** longest age (years) of the air that a silicate shell with carbon share `cShare` carries at constant sinks */
export function maxAge(cShare: number, lossKgS: number, lavaKgS: number, coreIndex = 0) {
  const shellMass = shell()[coreIndex].mass;
  return (cShare * shellMass) / ((lossKgS + lavaKgS) * (12 / 32) * YEAR);
}

/** carbon share of benchmark material, mass fraction [mem]: CI chondrite ~3.5 %, CM ~2 %, ordinary chondrites ~0.1–0.5 %, bulk silicate Earth ~0.01–0.02 % */
export const CARBON_BENCH = { ci: 0.035, cm: 0.02, ordinary: [0.001, 0.005], earth: [1e-4, 2e-4] };

/** carbon share of the silicate shell for an O₂ history: segments of [years, O₂-equivalent mixing ratio], constant lava sink (kg/s) */
export function carbonShareHistory(segments: [number, number][], lavaKgS: number) {
  const o2 = segments.reduce((s, [yrs, x]) => s + (oxygenEscapeSplit(x) + lavaKgS) * yrs * YEAR, 0);
  const C = o2 * (12 / 32);
  return shell().map((s) => C / s.mass);
}

// ---------- redox balance of the air (map A1, Frage 84; Durchsicht 8, 3.4; 19. Dezember 2026) ----------
/**
 * Oxidationskraft: Jedes O₂, das ins All entweicht, muss ein oxidierter Stoff bezahlen. Zwei Quellen liefern es:
 * - Karbonat-Kohlenstoff: CO₂ wird per Photosynthese reduziert und begraben, dabei bleibt ½ … 1 O₂ je C in der Luft.
 *   Je kg C 32/12 kg O₂ (1 mol C → 1 mol O₂).
 * - Wasser: H₂O → ½ O₂ + H₂, der Wasserstoff entweicht. Je kg H₂O 0,5·32/18 = 0,889 kg O₂ (das ist der Meeresverlust, L4).
 * Senken: die Lava (kg O₂/s, L9/P1) und reduzierter Kohlenstoff, der oxidiert wird (hier 0, siehe Parameter).
 * Nicht enthalten: Fe³⁺ und Sulfat im Gestein (würden die Bilanz weiter entlasten, nicht gerechnet).
 */
export const WATER_O2_PER_KG = (0.5 * 32) / 18;

/** Wasser im Material, kg (Setzung „früher mehr Wasser“, 9·10¹⁶ kg, Weltkarte L4 / A1; trockener als CI-Chondrit) */
export const WATER_SHELL_KG = 9e16;

/**
 * Karbonat-Kohlenstoff der Schale, der für den O₂-Verlust gebraucht wird, nach Abzug des Wassers.
 * `lossKgS` und `lavaKgS` in kg O₂/s, `years` in a, `waterKg` in kg H₂O. Rückgabe je Kern: Masse C (kg), Anteil an der Schale
 * und Anteil als CaCO₃ (Kalk, Karst).
 */
export function redoxCarbonNeed(lossKgS: number, lavaKgS: number, years: number, waterKg = WATER_SHELL_KG) {
  const demandO2 = (lossKgS + lavaKgS) * years * YEAR;
  const waterO2 = waterKg * WATER_O2_PER_KG;
  const restO2 = Math.max(0, demandO2 - waterO2);
  const C = restO2 * (12 / 32);
  return shell().map((s) => ({
    core: s.core,
    demandO2,
    waterO2,
    C,
    shareC: C / s.mass,
    shareCaCO3: (C * (100 / 12)) / s.mass,
  }));
}

/** Zeit (a), die die Luft mit Karbonat-C-Anteil `shareC` und Wasser `waterKg` bei konstanten Senken trägt */
export function redoxAge(shareC: number, lossKgS: number, lavaKgS: number, coreIndex = 0, waterKg = WATER_SHELL_KG) {
  const C = shareC * shell()[coreIndex].mass;
  const o2Total = C * (32 / 12) + waterKg * WATER_O2_PER_KG;
  return o2Total / ((lossKgS + lavaKgS) * YEAR);
}
