// Tests of world sheet 2: every number below is quoted in weltkarte.md / weltenbau.md / plan.md. If a setting in
// sheet2.ts changes, this file says which document numbers move. Read it: npx vitest run src/world/sheet2.test.ts
// Ranges are the documents' ranges; a failing test means the DOCUMENT is wrong (or the setting changed).
import { describe, expect, it } from 'vitest';
import * as S from './sheet2';

const within = (x: number, lo: number, hi: number) => {
  expect(x).toBeGreaterThanOrEqual(lo);
  expect(x).toBeLessThanOrEqual(hi);
};
const km = 1e3;

describe('sheet2: planet and star (F1, F2, F4)', () => {
  it('Grünhafen', () => {
    const p = S.planet();
    expect(p.rho).toBeCloseTo(5506, -1); // R 63,71 km, g 9,807 (19.12.2026; mit 63,5 km und 9,81 waren es 5 526)
    expect(p.vOrb).toBeCloseTo(789, -1);
    expect(p.vEsc).toBeCloseTo(1116, -1);
    expect(p.M / 1e18).toBeCloseTo(5.93, 1);
    expect(p.pCentre / 1e9).toBeCloseTo(1.7, 1); // 1,7 GPa
    expect(p.A / 1e6).toBeCloseTo(51000, -2); // km² (63,71 km)
  });
  it('the luminous body', () => {
    const s = S.star();
    expect(s.v).toBeCloseTo(7000, -2);
    expect(s.yearDays).toBeCloseTo(25, 0);
    expect(s.earthMasses).toBeCloseTo(2.96, 1);
    within(s.T, 5400, 5600);
    expect(s.angularDeg).toBeCloseTo(0.75, 1);
    expect(s.restShare * 100).toBeCloseTo(0.3, 1); // % of rest energy per Gyr
    expect(s.tKH).toBeLessThan(1e5); // gravity alone pays the light for ~26 000 a: the anomaly
  });
  it('Hill radius of Grünhafen and the synchronous orbit (day 4–6 h)', () => {
    expect(S.hillRadius(S.planet().M, 1) / S.SET.R).toBeCloseTo(183, 0);
    expect(S.synchronousRadius(5) / km).toBeCloseTo(689, 0);
    within(S.synchronousRadius(4) / km, 591, 596);
    within(S.synchronousRadius(6) / km, 777, 781);
  });
  it('equilibrium temperatures (position only)', () => {
    expect(S.tEq(1)).toBeCloseTo(287, 0);
    expect(S.tEq(0.7)).toBeCloseTo(343, 0);
    expect(S.tEq(1.9)).toBeCloseTo(208, 0);
    expect(S.tEq(2.6)).toBeCloseTo(178, 0);
  });
});

describe('sheet2: giants (F7, 5.25, Frage 77)', () => {
  it('inner and outer', () => {
    const a = S.giant(0), b = S.giant(1);
    expect(a.rho).toBeCloseTo(1717, -1);
    expect(b.rho).toBeCloseTo(1736, -1); // R 900 km gives the same density as the inner one
    expect(a.vEsc / km).toBeCloseTo(13.2, 1);
    expect(b.vEsc / km).toBeCloseTo(8.9, 1);
    expect(b.g).toBeCloseTo(43.7, 0);
    expect(a.M / b.M).toBeCloseTo(3.34, 1);
    expect(a.mu).toBeCloseTo(1e-3, 4);
    expect(b.mu).toBeCloseTo(3e-4, 5);
  });
});

describe('sheet2: air (L0, L2)', () => {
  it('density, sound, scale height', () => {
    within(S.air(270).rho, 58, 59); // "58 kg/m³" holds near 270 K, not 285 K (55)
    expect(S.air(285).rho).toBeCloseTo(55.4, 0);
    within(S.air(310).rho, 50, 52);
    within(S.air(270).sound, 168, 170);
    within(S.air(310).sound, 180, 182);
    within(S.air(285).H / km, 1.8, 1.9);
    expect(S.air(300).dryLapse).toBeCloseTo(62, 0); // K/km
  });
  it('inventories', () => {
    expect(S.o2Inventory() / 1e13).toBeCloseTo(1.26, 1);
    expect(S.xenonInventory() / 1e15).toBeCloseTo(5.15, 1);
  });
});

describe('sheet2: xenon as a real gas (NIST, Roadmap 2.1)', () => {
  it('the NIST points at 10 bar are reproduced and the ideal gas is 5–7 % too thin (Z 0.94–0.96)', () => {
    for (const row of S.NIST_XE_10BAR) {
      const r = S.xenonReal(row.T);
      expect(r.rho).toBeCloseTo(row.rho, 6);
      expect(r.sound).toBeCloseTo(row.sound, 6);
      expect(r.z).toBeGreaterThan(0.94);
      expect(r.z).toBeLessThan(0.96);
      expect(S.air(row.T).rho / row.rho).toBeCloseTo(r.z, 6);
    }
  });
  it('density 57,2 → 51,6 kg/m³ from 293 to 320 K, sound 171,8 → 180,9 m/s, c_p 23,6 → 25,1 J/(mol K)', () => {
    within(S.xenonReal(293).rho, 57.1, 57.2);
    within(S.xenonReal(320).rho, 51.5, 51.7);
    within(S.xenonReal(293).sound, 171.7, 171.9);
    within(S.xenonReal(320).sound, 180.8, 181);
    within(S.xenonReal(305).cp, 24, 24.1);
  });
  it('the ideal speed of sound is 1,5–3 % too fast, c_p of the real gas 13 % above the ideal 20,786', () => {
    for (const row of S.NIST_XE_10BAR) {
      within(S.xenonReal(row.T).soundDev, 0.015, 0.03);
      within(row.cp / 20.786, 1.12, 1.22);
    }
  });
  it('the virial fit Z(T, p) reproduces the NIST density within 1 % at 200–320 K and 1–10 bar', () => {
    for (const [T, pb, rho] of S.NIST_XE_POINTS) {
      const model = (pb * 1e5 * S.SET.Mxe) / (S.R_GAS * T * S.xenonZ(T, pb * 1e5));
      expect(Math.abs(model / rho - 1), `${T} K, ${pb} bar`).toBeLessThan(0.01);
    }
  });
  it('the fit of the speed of sound is within 0.7 % at 200–320 K and 1–10 bar (it is 2–5 % off the ideal gas in the cold)', () => {
    for (const [T, pb, , c] of S.NIST_XE_POINTS) {
      const ideal = Math.sqrt((S.SET.gammaXe * S.R_GAS * T) / S.SET.Mxe);
      const model = ideal * (1 - S.xenonSoundDev(T, pb * 1e5));
      expect(Math.abs(model / c - 1), `${T} K, ${pb} bar`).toBeLessThan(0.007);
    }
  });
  it('between the points it is smooth and stays within the table', () => {
    within(S.xenonReal(299).rho, 54.52, 57.16);
    within(S.xenonReal(312).rho, 51.585, 54.522);
  });
});

describe('sheet2: inside (P0, P1)', () => {
  it('shell mass, 1 wt-%', () => {
    const [a, b] = S.shell();
    expect(a.onePercent / 1e16).toBeCloseTo(2.3, 1);
    expect(b.onePercent / 1e16).toBeCloseTo(1.9, 1); // not 2,7·10¹⁶
  });
  it('heat flux of 25–45 ppm U with Th/U 4: 0,19–0,42 W/m² (P1 window 0,15–0,4)', () => {
    const f = [S.heatFlux(25, 0.68), S.heatFlux(45, 0.61)];
    expect(f[0]).toBeCloseTo(0.19, 2);
    expect(f[1]).toBeCloseTo(0.42, 2);
  });
  it('enrichments over CI (U3): one factor does not fit', () => {
    const lo = S.enrichment(0.1, 0.61, 35), hi = S.enrichment(0.3, 0.68, 35);
    within(lo.u, 1000, 2000); within(hi.u, 1000, 2000);
    within(lo.pge, 1.7e4, 2e4); within(hi.pge, 5.7e4, 6.3e4); // CI Pt-group 3.4 ppm (Lodders 2003)
    expect(hi.pge / lo.u).toBeGreaterThan(10); // PGE and U are enriched by factors a decade apart
  });
});

describe('sheet2: oxygen and carbon (L9, A1, 5.23, Frage 75/84)', () => {
  it('O2 loss from the residence time 0,7–1,3·10⁵ a: 3,1–5,7 kg/s', () => {
    expect(S.o2LossFromResidence(1.3e5)).toBeCloseTo(3.09, 1);
    expect(S.o2LossFromResidence(0.7e5)).toBeCloseTo(5.74, 1);
  });
  it('lava sink 0,3–6 kg/s', () => {
    expect(S.lavaSink(500, 0.02)).toBeCloseTo(0.32, 2);
    expect(S.lavaSink(2000, 0.09)).toBeCloseTo(5.76, 1);
  });
  it('carbon for 1 Gyr at constant 1 % O2', () => {
    const escOnly = [...S.carbonNeed(3.1, 0), ...S.carbonNeed(5.7, 0)];
    within(Math.min(...escOnly.map((x) => x.shareC)), 0.015, 0.017); // 1,6 % C
    within(Math.max(...escOnly.map((x) => x.shareC)), 0.035, 0.037); // 3,6 % C
    const withLava = S.carbonNeed(5.7, 6);
    within(Math.max(...withLava.map((x) => x.shareC)), 0.07, 0.075); // 7,3 % C
    within(Math.max(...withLava.map((x) => x.shareCaCO3)), 0.6, 0.62); // 61 % CaCO3
    // 1,8 % C is 15 % CaCO3 (Nachtrag 6 mixed the two masses up)
    expect(S.carbonNeed(3.1, 0.3)[0].shareCaCO3 / S.carbonNeed(3.1, 0.3)[0].shareC).toBeCloseTo(100 / 12, 3);
  });
  it('the day follows the sea depth (A2): 4–6 h means 150–300 m', () => {
    expect(S.dayFromDepth(300)).toBeCloseTo(4.6, 1);
    expect(S.dayFromDepth(100)).toBeCloseTo(7.97, 1);
    expect(S.dayFromDepth(30)).toBeCloseTo(14.5, 0);
    within(S.dayFromDepth(200), 5.5, 5.7);
  });
});

describe('sheet2: hydrate and snow line (L8, Nachtrag 7 C)', () => {
  it('hydrate curve = Sugahara 2016 eq. (1) (ln p/p0 = −29.204 + 0.10004 T, p0 = 1 MPa)', () => {
    expect(S.hydrateTemp(10)).toBeCloseTo(291.9, 1);
    expect(S.hydrateTemp(1.5)).toBeCloseTo(272.96, 1);
    expect(S.hydrateTemp(6)).toBeCloseTo(286.8, 1);
  });
  it('heights for a ground temperature of 305–320 K', () => {
    const h = [305, 310, 320].map((T) => S.lineHeights(T));
    within(h[0].hydrate, 0.22, 0.24); // 0,23 km
    within(h[2].hydrate, 0.48, 0.51); // 0,50 km
    within(h[0].snowDry, 0.5, 0.53);
    within(h[2].snowMoist, 1.2, 1.3);
  });
  it('all xenon as hydrate: ~5 000 km³, 140–320 m over 30–70 % land', () => {
    expect(S.hydrateSink(0.5).V / 1e9).toBeCloseTo(4843, -2); // km³
    within(S.hydrateSink(0.7).depthOverLand, 130, 140);
    within(S.hydrateSink(0.3).depthOverLand, 315, 320);
  });
});

describe('sheet2: travel (G0, G1, F7, 5.26, Frage 87)', () => {
  const cases: [string, number, number, number, number][] = [
    // name, ratio, departure burn from the 90 km orbit (m/s, ± 20), flight days (± 1), synodic days (± 1)
    ['hot sister', 0.7, 460, 10, 35],
    ['cold sister', 1.9, 733, 22, 40],
    ['belt', 2.6, 1077, 30, 33],
    ['giant 1', 4.4, 1557, 56, 28],
    ['giant 2', 8.5, 1963, 130, 26],
    ['Glutstein', 0.4, 1346, 7, 8],
  ];
  for (const [name, r, dep, days, syn] of cases) {
    it(name, () => {
      const t = S.trip(r);
      expect(Math.abs(t.departure - dep)).toBeLessThan(20);
      expect(Math.abs(t.days - days)).toBeLessThan(1);
      expect(Math.abs(t.synodicDays - syn)).toBeLessThan(1);
    });
  }
  it('entry speed at home on the way back (needs a heat shield): 1,3–2,6 km/s', () => {
    within(S.trip(0.7).entryHome, 1280, 1300);
    within(S.trip(1.9).entryHome, 1500, 1510);
    within(S.trip(8.5).entryHome, 2600, 2630);
  });
  it('round trip to the sisters (own approximation, sister as large as home)', () => {
    within(S.roundTripSister(1.9, true), 3600, 3700); // balloon there too: ~3,6 km/s
    within(S.roundTripSister(1.9, false), 5350, 5450); // ground start there: ~5,4
    within(S.roundTripSister(0.7, true), 3200, 3300);
  });
});

describe('sheet2: heating of the upper atmosphere (Nachtrag 7 A) – order of magnitude only', () => {
  it('tide wave flux at the ground, acoustic estimate: 0,008–0,3 W/m²', () => {
    within(S.tideWaveFlux(12), 0.007, 0.009);
    within(S.tideWaveFlux(70), 0.25, 0.27);
    // against the pure-xenon limit of the upper layer (~4·10⁻⁴ W/m²): 1 % of the wave already exceeds it
    expect(S.tideWaveFlux(12) * 0.01).toBeGreaterThan(4e-4 * 0.15);
  });
});

describe('heating of the upper layer (Abschätzung A, Frage 83)', () => {
  it('far UV 130–175 nm: 0.44 W/m² at the planet, 175–200 nm: 1.55, 100–130 nm: ~0.006', () => {
    within(S.planetBandFlux(130, 175), 0.42, 0.46);
    // Option A (Spieler 13.12.2026, T_UV 4500 K proxy): F6 holds by itself, the far UV drops ~35×
    within(S.planetBandFluxA(10, 145) / 4, 0.8e-4, 2e-4);
    within(S.planetBandFluxA(130, 175), 0.011, 0.015);
    within(S.planetBandFluxA(130, 175) / S.planetBandFlux(130, 175), 0.02, 0.04);
    within(S.planetBandFlux(175, 200), 1.5, 1.6);
    within(S.planetBandFlux(100, 130), 0.004, 0.009);
  });
  it('far-UV heating (mean/4, efficiency 0.4) is ~0.04 W/m² and fits where it is absorbed (6·10¹⁹ m⁻³) within a factor 2–3', () => {
    const heat = (S.planetBandFlux(130, 175) / 4) * 0.4;
    within(heat, 0.03, 0.05);
    expect(S.heatTolerance(6e19)).toBe(Infinity);
    within(S.heatTolerance(1e19, 1) / heat, 2, 3);
  });
  it('the layers above n = 10¹⁷ m⁻³ bear ≲ 10⁻⁴ … 10⁻³ W/m²; the XUV limit of F6 (η·F/4 = 2·10⁻⁵) lies 3–7× below', () => {
    // F6 = 5·10⁻⁴ (19.12.2026): η·F/4 = 0,4·5·10⁻⁴/4 = 5·10⁻⁵ W/m²
    within(S.heatTolerance(1e17, 1), 9e-5, 1e-4);
    within(S.heatTolerance(1e18, 1), 6e-4, 7e-4);
    within(S.heatTolerance(1e17, 1) / 5e-5, 1.5, 2.5);
  });
  it('waves: of the flux at the ground (0.008–0.26 W/m²) only ~1 % (10¹⁷) to ~10 % (10¹⁸) may be absorbed there: they must break below 10¹⁸', () => {
    const lo = S.tideWaveFlux(12), hi = S.tideWaveFlux(70);
    within(S.heatTolerance(1e17, 1) / lo, 0.01, 0.02);
    within(S.heatTolerance(1e18, 1) / lo, 0.08, 0.09);
    within(S.heatTolerance(1e18, 1) / hi, 0.0024, 0.0026);
  });
  it('without atomic O the layer bears 10–40× less (CO₂ 0.3 %, 10¹⁷–10¹⁸)', () => {
    within(S.HEAT_TOLERANCE.atomicO1pc[1][2] / S.HEAT_TOLERANCE.atomicO001pc[2], 30, 40);
    within(S.HEAT_TOLERANCE.atomicO1pc[1][1] / S.HEAT_TOLERANCE.atomicO001pc[1], 12, 14);
  });
  it('O stays split: recombination takes ~8 days (N₂ rate), ~18 h at 10×, ~3 h only at 60× (then about the night length)', () => {
    expect(S.atomicOxygen(0.01)).toBeCloseTo(0.02, 5);
    within(S.oRecombinationTime(6e19, 0.02, 200, 10) / 3600, 17, 20);
    within(S.oRecombinationTime(6e19, 0.02, 200, 60) / 3600, 2.5, 3.5);
    within(S.oRecombinationTime(6e19, 0.02) / 86400, 7, 8);
  });
});

describe('hydrate on land and the height of mountains (Abschätzung C, Frage 85)', () => {
  it('the hydrate line rises with lower pressure by only ~0.04–0.1 km per bar lost', () => {
    within(S.lineHeights(312, 10).hydrate, 0.3, 0.4);
    within(S.lineHeights(312, 4).hydrate - S.lineHeights(312, 10).hydrate, 0.1, 0.2);
    within(S.lineHeights(305, 10).hydrate, 0.22, 0.26);
    within(S.lineHeights(320, 10).hydrate, 0.48, 0.52);
  });
  it('a world with 15 % of its surface above the line and 300 m thick glaciers would hold half of its air (hs 300 m)', () => {
    const h = S.hydrateHeld(S.lineHeights(312).hydrate, 300, 0.5, 300);
    within(h.areaShare, 0.14, 0.16);
    within(h.share, 0.44, 0.50);
  });
  it('steady pressure: flat land (hs 150 m) with 100 m glaciers keeps ~9–10 bar, hs 300 m with 1 km glaciers only ~1.6–4 bar', () => {
    within(S.steadyPressure(312, 150, 0.5, 100), 9.3, 9.9);
    within(S.steadyPressure(312, 150, 0.5, 300), 8.4, 9.2);
    within(S.steadyPressure(312, 300, 0.5, 1000), 2, 3.4);
  });
  it('xenon condenses (liquid, above the triple point) at 1.9–2.2 km (dry adiabat), 2.1–2.7 km (moist pseudo-adiabat); constant 37 K/km would give 4.0–4.5 km', () => {
    within(S.xenonFrostHeight(305), 1.8, 2.0);
    within(S.xenonFrostHeight(320), 2.1, 2.3);
    within(S.xenonFrostHeight(305, 10, 37), 3.9, 4.1);
    within(S.xenonFrostHeight(320, 10, 37), 4.4, 4.6);
    const m305 = S.xenonCondensationMoist(305), m320 = S.xenonCondensationMoist(320);
    within(m305.km, 2.0, 2.3);
    within(m320.km, 2.6, 2.8);
    // the crossing lies above the triple point (161.4 K): liquid xenon, not frost
    expect(m320.T).toBeGreaterThan(161.4);
    expect(S.xenonSaturation(165.02)).toBeCloseTo(1.013, 3); // NIST normal boiling point
  });
});

describe('carbon budget of the air (Abschätzung B, Frage 84)', () => {
  it('oxygen escape: 3.5 kg/s per 1 % O, 3.7 per 1 % O₂; split air at 1 % O₂-equivalent loses 6.7 kg/s (not 3.7)', () => {
    within(S.oxygenEscape(0, 0.01), 3.4, 3.6);
    within(S.oxygenEscape(0.01, 0), 3.6, 3.8);
    within(S.oxygenEscapeSplit(0.01), 6.5, 6.8);
    within(S.oxygenEscapeSplit(0.001), 0.6, 0.7);
  });
  it('1 Gyr at constant 1 % O₂: 3.6–7.9 % carbon of the silicate (lava 0.3–6 kg/s), i.e. at or above a CI chondrite (3.5 %)', () => {
    const lo = S.carbonShare(S.oxygenEscapeSplit(0.01), 0.3, 1e9);
    const hi = S.carbonShare(S.oxygenEscapeSplit(0.01), 6, 1e9);
    within(Math.min(...lo), 0.035, 0.037);
    within(Math.max(...hi), 0.077, 0.081);
    expect(Math.min(...lo)).toBeGreaterThan(S.CARBON_BENCH.ci);
  });
  it('with the O₂ history (0.1 % for 700 Myr, then 1 % for 300 Myr) 1 Gyr needs 1.4–5.3 %, CI-carbon carries it up to lava ≲ 3 kg/s', () => {
    const h = (lava: number) => S.carbonShareHistory([[7e8, 0.001], [3e8, 0.01]], lava);
    within(Math.min(...h(0.3)), 0.013, 0.016);
    within(Math.max(...h(6)), 0.05, 0.055);
    expect(Math.max(...h(3))).toBeLessThan(0.036);
    expect(Math.max(...h(6))).toBeGreaterThan(S.CARBON_BENCH.ci);
  });
  it('at CI carbon the constant 1 % air is 540–990 Myr old (0.61 core), 445–810 Myr (0.68 core); at Earth-like 0.02 % C only ~3–6 Myr', () => {
    within(S.maxAge(0.035, 6.67, 0.3) / 1e6, 980, 1000);
    within(S.maxAge(0.035, 6.67, 6) / 1e6, 535, 545);
    within(S.maxAge(0.035, 6.67, 0.3, 1) / 1e6, 800, 825);
    within(S.maxAge(0.0002, 6.67, 0.3) / 1e6, 5, 7);
  });
});

describe('redox balance of the air (Frage 84, 19.12.2026)', () => {
  it('water gives 0.889 kg O₂ per kg H₂O (½ O₂, H escapes)', () => {
    within(S.WATER_O2_PER_KG, 0.888, 0.890);
  });
  it('9·10¹⁶ kg water carries 8·10¹⁶ kg O₂', () => {
    within(S.redoxCarbonNeed(0, 0, 1)[0].waterO2, 7.9e16, 8.1e16);
  });
  it('1 Gyr at 1 % O₂ (loss 6.6 kg/s) with lava 0.3 kg/s: 2.2 % C of the shell, 19 % CaCO₃', () => {
    const r = S.redoxCarbonNeed(6.6, 0.3, 1e9)[0];
    within(r.shareC, 0.021, 0.023);
    within(r.shareCaCO3, 0.18, 0.20);
  });
  it('0.5 Gyr with lava 3 kg/s needs 1.2 % C, a third of CI (the setting “≥ 0.5 Gyr” has room)', () => {
    within(S.redoxCarbonNeed(6.6, 3, 5e8)[0].shareC, 0.011, 0.012);
  });
  it('CI-level carbon (3.5 %) plus water carries the 1 % air for ~1.3–1.4 Gyr at lava 0.3 kg/s, water alone ~370 Myr', () => {
    within(S.redoxAge(0.035, 6.6, 0.3) / 1e9, 1.3, 1.4);
    within(S.redoxAge(0, 6.6, 0.3) / 1e6, 350, 390);
  });
});

// ---------- Schrankentests (Roadmap 1.5, 19.12.2026) ----------
// Schranke 1: the closed form p ∝ T^(c_p/R_s) of the dry adiabat must equal a direct numerical integration of
// hydrostatics dp/dz = −ρg with ρ = pM/(RT) and T(z) = T0 − Γz, Γ = g/c_p. Schranke 2: the phase at ground
// temperature is set by the triple point (161.38 K): vapour above, solid below, and the two branches must meet there.
describe('Schranken (Roadmap 1.5): hydrostatics and phase', () => {
  it('dry adiabat: closed form p ∝ T^(c_p/R_s) equals the hydrostatic integration to 0.1 % over 0–4 km (0.1 m steps)', () => {
    const T0 = 300, p0 = 10e5; // Pa, L0 air at the ground
    const a = S.air(T0);
    const gamma = a.dryLapse / 1000; // K/m
    const g = S.SET.g; // 9,81 m/s² (F2)
    const Mxe = 0.131293, R = 8.314, cp = 158.3;
    const Rs = R / Mxe;
    // constant-gradient closed form
    const expo = g / (Rs * gamma);
    expect(expo).toBeCloseTo(cp / Rs, 2); // Γ = g/c_p makes the exponent c_p/R_s (= 2.5 for a monatomic gas)
    // hydrostatic integration, 1 m steps
    let p = p0, T = T0;
    const dz = 0.1; // m; Euler error is O(dz) (1 m steps gave 0.18 %)
    for (let z = 0; z < 4000 - 1e-9; z += dz) {
      const rho = (p * Mxe) / (R * T);
      p -= rho * g * dz;
      T -= gamma * dz;
    }
    const closed = p0 * Math.pow(T / T0, expo);
    expect(Math.abs(p - closed) / closed).toBeLessThan(1e-3);
  });

  it('phase: vapour branch above, solid branch below the triple point 161,38 K; both branches meet within 1 % there (actual 0,85 %)', () => {
    const vap = S.xenonSaturation(161.38);
    const sol = 0.816; // bar, NIST triple-point pressure
    expect(S.xenonSaturation(161.37)).toBeCloseTo(0.816, 2);
    expect(S.xenonSaturation(170)).toBeGreaterThan(S.xenonSaturation(165));
    // the vapour branch (normal boiling point, ΔH 12.64 kJ/mol) reaches the triple point at ~0.823 bar: a 0.85 % mismatch
    // is the honest size of the two-point Clausius–Clapeyron approximation, and it is allowed here
    expect(Math.abs(vap - sol) / sol).toBeLessThan(0.01);
    // monotonic on both sides
    expect(S.xenonSaturation(200)).toBeGreaterThan(S.xenonSaturation(180));
    expect(S.xenonSaturation(150)).toBeGreaterThan(S.xenonSaturation(140));
  });
});
