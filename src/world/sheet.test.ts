// The world sheet (8.12.2026, plan section 0): every number that makes this universe what it is, computed in one
// place and checked. To read it: npx vitest run src/world/sheet.test.ts --reporter=verbose
// Why: the Outer Wilds part (notebook, measurements) hangs on this physics, so the world must be right and
// readable BEFORE instruments are built. Change something in the world and this test says what moved.
import { describe, expect, it } from 'vitest';
import { buildBody } from '../systems/system';
import { SIZE_SCALE, standardSystem, STANDARD } from '../systems/standard';
import { ARCHETYPES } from '../systems/archetypes';
import { soundSpeed, T_GROUND } from '../physics/sound';

const KB = 1.380649e-23, U = 1.66053907e-27, SIG = 5.670374e-8;
/** the decided gas of the heavy air (plan 13.8); sound.ts rounds it to 220 u, which costs half a percent */
const MOL = 222;
/** this world: a thousand times the real gravitational constant (plan 13.8) */
const G = 6.674e-11 * 1000;
const home = buildBody(STANDARD.bodies[0], SIZE_SCALE.kopernikus);
const k = SIZE_SCALE.kopernikus;
/** the built system: the sun (GM = g·R²) and Grünhafen's orbit radius anchor every temperature (plan 13.20) */
const sys = standardSystem('kopernikus');

describe('world sheet', () => {
  it('prints the universe and holds it together', () => {
    const R = home.radius, g = home.g;
    const m = MOL * U;
    const M = (g * R * R) / G;
    const rho = g / ((4 / 3) * Math.PI * G * R);
    const vOrb = Math.sqrt(g * R), vEsc = Math.sqrt(2 * g * R);
    // the air: the pressure is still a proposal (0.3 bar); the gas and the ground temperature are decided
    const p = 0.3e5, col = p / g, H = (KB * T_GROUND) / (m * g), rho0 = p / (g * H);
    const lambda = R / H;
    const cp = (4 * KB) / m, lapse = g / cp;
    const zeroK = T_GROUND / lapse;
    const tau = (kappa: number) => kappa * col;
    const zTau = (kappa: number) => H * Math.log(tau(kappa));
    const deck = (T: number) => (T_GROUND - T) / lapse;
    const snow = (T: number) => (T_GROUND - T) / lapse;
    const Om = (2 * Math.PI) / (30 * 60), vEq = Om * R, coriolis = (2 * Om) / (2 * 7.292e-5);
    const rossby = 20 / (2 * Om * 10000);
    const rhoc = 2.4e6, skin = Math.sqrt((2 * 1.0) / (rhoc * Om));
    const loss = SIG * T_GROUND ** 4 * 600;
    const groundNight = loss / (rhoc * skin), airNight = loss / (col * cp);
    const advection = 10000 / 10 / 60;
    const nExo = 1 / (5e-19 * H), rhoExo = nExo * m, zExo = H * Math.log(rho0 / rhoExo);
    const snowGame = ARCHETYPES.erde.params.find((x) => x.key === 'snow')!.def * k;
    // the air carries oxygen now (plan 13.4): 15 % of 0.3 bar, and the cold top (137 K) is what keeps it
    const lamAir = (g * R * R * MOL * U) / (R * KB * 137);
    const lamO2 = (g * R * R * 32 * U) / (R * KB * 137);
    const pO2 = 0.3e5 * 0.15;
    // CO2 follows from the volcanic flux (13.14) times its residence time (13.7): 3.4e-5 kg/m2/a over ~1e5 a
    const co2ppm = ((3.4e-5 * 1e5 * g) / 0.3e5) * 1e6;
    // why the wind is weak: the geostrophic thermal wind on a tiny, fast-spinning planet (9.12.2026)
    const fCor = (2 * 2 * Math.PI) / (30 * 60);
    const thermalWind = (8.314 / 0.222 / fCor) * (15 / (Math.PI * R)) * Math.log(3);
    const feltWind = Math.sqrt(rho0 / 1.225) * 8; // the same dynamic pressure as 8 m/s on the Earth
    // condensation ladder up the adiabat (plan 13.12 point 9)
    const zOf = (T: number) => (T_GROUND - T) / lapse;
    const absorbed = (2229 * 0.7) / 4; // mean absorbed flux: the short day changes nothing, it only spreads
    const lightVsEarth = 2229 / 1361; // against the Earth's solar constant

    // The sun (plan 13.20): the solar constant is anchored by Grünhafen's 288 K (albedo 0.3), and nothing ordinary
    // can power it - so this sheet prints how far off every terrestrial source is, and what the glowing body must be.
    const dSun = sys.bodies[0].orbit!.a, Rsun = sys.sun.def.radius, Msun = sys.sun.def.gm / G;
    const solar = (4 * SIG * T_GROUND ** 4) / 0.7;
    const lum = solar * 4 * Math.PI * dSun ** 2;
    const need = lum * 4.6e9 * 3.156e7;
    const formation = (0.6 * G * Msun ** 2) / Rsun;
    const C = 3e5; // this world's speed of light (plan 13.1)...
    const rest = Msun * C ** 2; // ... so E = mc² is ten thousand times TOO SMALL
    const eta = 1 - Math.sqrt(8 / 9); // Schwarzschild accretion efficiency
    const fed = need / (eta * C ** 2); // how much matter a black hole would have to eat
    const rate = fed / (4.6e9 * 3.156e7);
    const bondi = (4 * Math.PI * G ** 2 * 6590) / 3000 ** 3; // Ṁ = bondi · M² in the sun's rock
    const hole = Math.sqrt(rate / bondi);
    const doubling = 1 / (bondi * hole) / 3.156e7;
    const rShell = Math.sqrt(lum / (4 * Math.PI * SIG * 5000 ** 4)); // the blackbody that would give the same light
    const shell = rShell ** 2 / Rsun ** 2; // the glowing shell's emissivity next to such a blackbody
    const lightTime = dSun / C; // the sun's light is 1.6 s old
    const rMetal = Math.sqrt(4e11 / ((2 / 3) * Math.PI * G * 1000 ** 2));
    const rFusion = ((3 * 1.6e26) / (4 * Math.PI * 1000)) ** (1 / 3);

    const rows: [string, string, string][] = [
      ['Radius, Schwerkraft', `${(R / 1000).toFixed(2)} km, ${g.toFixed(2)} m/s²`, 'Kopernikus'],
      ['Masse, Dichte', `${(M / 1e15).toFixed(2)} · 10¹⁵ kg, ${rho.toFixed(0)} kg/m³`, 'G = 1000 × wirklich'],
      ['Bahn am Boden, Flucht', `${vOrb.toFixed(0)} m/s, ${vEsc.toFixed(0)} m/s`, '√(gR), √(2gR)'],
      ['Skalenhöhe', `${H.toFixed(0)} m (Spiel: ${home.atmosphere!.scaleHeight.toFixed(0)} m)`, `T = ${T_GROUND} K, ${MOL} u`],
      ['R/H (Jeans)', `${lambda.toFixed(1)}`, 'daraus die Haltezeit (13.6)'],
      ['Luftsäule, Dichte', `${col.toFixed(0)} kg/m², ${rho0.toFixed(2)} kg/m³`, 'p = 0,3 bar (Vorschlag)'],
      ['Adiabate', `${(lapse * 1000).toFixed(0)} K/km (Spiel: 62)`, `c_p = 4k/m = ${cp.toFixed(0)} J/kgK`],
      ['Adiabate erreicht 0 K', `${(zeroK / 1000).toFixed(2)} km`, 'darum muss das Gas kondensieren'],
      ['Optische Tiefe', `τ = ${tau(0.01).toFixed(0)} … ${tau(0.02).toFixed(0)}`, 'κ = 0,01 … 0,02 m²/kg'],
      ['τ = 1 (Tropopause)', `${(zTau(0.01) / 1000).toFixed(1)} … ${(zTau(0.02) / 1000).toFixed(1)} km`, 'Strahlungsgrenze'],
      ['Wolkendecke', `${(deck(200) / 1000).toFixed(1)} km bei 200 K`, `150 K: ${(deck(150) / 1000).toFixed(1)} km, 100 K: ${(deck(100) / 1000).toFixed(1)} km`],
      ['Schneegrenze', `${snow(260).toFixed(0)} m bei −13 °C (Spiel: ${snowGame.toFixed(0)} m)`, 'die Grenze ist eine Höhe'],
      ['Drehung', `Ω = ${Om.toExponential(2)}/s, Äquator ${vEq.toFixed(1)} m/s`, '30 min gegen die Sterne'],
      ['Coriolis, Rossby', `${coriolis.toFixed(0)}× Erde, Ro = ${rossby.toFixed(2)}`, 'Bänder statt Stürme'],
      ['Tägliche Eindringtiefe', `${(skin * 1000).toFixed(0)} mm`, 'Boden'],
      ['Nacht (600 s)', `Boden ${groundNight.toFixed(1)} K, Luft ${airNight.toFixed(2)} K`, 'dunkel, aber nicht kalt'],
      ['Luft wandert', `${advection.toFixed(0)} min um 10 km`, 'also einmal am Tag'],
      ['Exobase', `${(zExo / 1000).toFixed(0)} km = ${(zExo / R).toFixed(1)} R`, `Spiel schneidet bei ${(home.atmosphere!.top / R).toFixed(1)} R ab`],
      ['Schall am Boden', `${soundSpeed(home, 0).toFixed(0)} m/s`, '√(γkT/m), γ = 1,23'],
      ['Luft: Sauerstoff', `${(pO2 / 1000).toFixed(1)} kPa (15 % von 0,3 bar)`, 'Atmung ja, Feuer nein (16 kPa)'],
      ['Luft: Kohlendioxid', `${co2ppm.toFixed(0)} ppm (${((co2ppm * 0.3e5) / 1e6).toFixed(0)} Pa)`, 'Fluss × Verweilzeit; Pflanzen ab 150 ppm'],
      ['Wolkenhöhen', `Wasser ${zOf(268).toFixed(0)} m, C₄F₁₀ ${zOf(219).toFixed(0)} m, C₃F₈ ${zOf(191).toFixed(0)} m`, 'drei Decken; Schnee ab 430 m'],
      ['Wind: thermisch, gefühlt', `${thermalWind.toFixed(1)} m/s (f 48x Erde); 8 m/s ≙ ${feltWind.toFixed(0)} m/s Erde`, 'klein und schnell drehend, aber dichte Luft'],
      ['Licht, mittlere Einstrahlung', `390 W/m² = ${lightVsEarth.toFixed(2)}× Erde → 288 K`, 'aus der Temperatur bestimmt (13.20)'],
      ['λ bei 137 K (kalt)', `O₂ ${lamO2.toFixed(2)}, Luft ${lamAir.toFixed(2)}`, 'kalt bremst den Verlust (13.4)'],
      ['Sonne: Konstante, Leuchten', `${solar.toFixed(0)} W/m², ${(lum / 1e15).toFixed(2)}·10¹⁵ W`, 'aus 288 K und A = 0,3 (13.20)'],
      ['Sonne: Bedarf in 4,6 Mrd a', `${(need / 1e31).toFixed(1)}·10³¹ J`, 'die Anomalie'],
      ['Sonne: Bildungswärme', `${(formation / need).toExponential(0)} davon = ${(formation / lum / 3.156e7).toFixed(0)} Jahre`, '0,6·GM²/R – ihr einziger Vorrat'],
      ['Ruheenergie E = mc²', `${(rest / 1e27).toFixed(1)}·10²⁷ J, Bedarf ${(need / rest).toFixed(0)}-fach größer`, 'c = 300 km/s: der Vorrat reicht NICHT'],
      ['Schwarzes Loch als Motor', `${hole.toExponential(1)} kg, ${(fed / Msun).toExponential(1)} Sonnenmassen, ${(rate / 1000).toFixed(0)} t/s`, `verdoppelt in ${doubling.toFixed(1)} a ✗`],
      ['Sonnenlicht ist alt', `${lightTime.toFixed(2)} s von der Sonne`, 'c = 300 km/s (13.1)'],
      ['Glutkörper: Schale', `${(Rsun / 1000).toFixed(1)} km Schale, ${(shell * 100).toFixed(1)} % Emissionsgrad`, 'Linienspektrum (Frage 51)'],
      ['Metall-H, Fusion', `${(rMetal / 1000).toFixed(0)} km / ${(rFusion / 1000).toFixed(0)} km`, 'Brauner Zwerg, Stern (13.21)'],
    ];
    console.log('\nWELTBLATT GRÜNHAFEN (Kopernikus)\n' + rows.map(([a, b, c]) => `  ${a.padEnd(24)} ${b.padEnd(38)} ${c}`).join('\n') + '\n');

    // the numbers that must hold, so a change cannot quietly break the world
    expect(H).toBeCloseTo(home.atmosphere!.scaleHeight, 0); // the game's scale height IS the physics
    expect(lambda).toBeGreaterThan(5.5);
    expect(lambda).toBeLessThan(6.0);
    expect(vOrb).toBeCloseTo(250, 0);
    expect(vEsc).toBeCloseTo(353, 0);
    expect(rho0).toBeGreaterThan(2.7); // the proposed 2.8 kg/m³ follows from p, g and H
    expect(rho0).toBeLessThan(2.9);
    expect(lapse * 1000).toBeGreaterThan(60); // the game's 62 K/km is the adiabat
    expect(lapse * 1000).toBeLessThan(70);
    expect(zeroK / 1000).toBeGreaterThan(4); // the adiabat cannot reach the top: it must condense
    expect(zeroK / 1000).toBeLessThan(4.8);
    expect(zTau(0.01) / 1000).toBeGreaterThan(3.2); // the radiative tropopause
    expect(zTau(0.01) / 1000).toBeLessThan(4.2);
    expect(deck(200) / 1000).toBeGreaterThan(1.2); // the cloud deck at 200 K
    expect(deck(200) / 1000).toBeLessThan(1.6);
    expect(snow(260)).toBeGreaterThan(400);
    expect(snow(260)).toBeLessThan(460);
    // the game's snow parameter agrees with the −13 °C isotherm (within 10 %)
    expect(Math.abs(snowGame / snow(260) - 1)).toBeLessThan(0.1);
    expect(vEq).toBeCloseTo(22, 0);
    expect(coriolis).toBeGreaterThan(45); // the rotation is 48× the Earth's: bands, not storms
    expect(coriolis).toBeLessThan(52);
    expect(rossby).toBeGreaterThan(0.2);
    expect(rossby).toBeLessThan(0.4);
    expect(groundNight).toBeGreaterThan(5); // the short night barely cools the ground
    expect(groundNight).toBeLessThan(8);
    expect(airNight).toBeLessThan(0.8); // the air barely cools: the night is dark, not cold
    expect(advection).toBeGreaterThan(14); // the air goes round once a day
    expect(advection).toBeLessThan(20);
    // oxygen: enough to breathe, too little to burn, and the cold top is what slows its loss (13.4)
    expect(pO2 / 1000).toBeGreaterThan(4);
    expect(pO2 / 1000).toBeLessThan(5);
    expect(zOf(268)).toBeGreaterThan(280); // water clouds on the adiabat ...
    expect(zOf(268)).toBeLessThan(330);
    expect(zOf(219)).toBeGreaterThan(1020); // ... the heavy deck ...
    expect(zOf(219)).toBeLessThan(1090);
    expect(zOf(191)).toBeGreaterThan(1450); // ... and the veil, where the adiabat ends
    expect(zOf(191)).toBeLessThan(1520);
    expect(thermalWind).toBeGreaterThan(3); // the tiny, fast-spinning planet keeps the wind slow ...
    expect(thermalWind).toBeLessThan(6.5);
    expect(feltWind).toBeGreaterThan(10); // ... but the dense air makes it feel like more
    expect(co2ppm).toBeGreaterThan(150); // photosynthesis needs at least ~150 ppm
    expect(co2ppm).toBeLessThan(5000); // ... and the weathering thermostat keeps it bounded
    expect(lightVsEarth).toBeGreaterThan(1.5); // 390 W/m² absorbed against the Earth's 238: it is 288 K, not an oven
    expect(lightVsEarth).toBeLessThan(1.8);
    expect((absorbed / SIG) ** 0.25).toBeCloseTo(288, 0); // that is exactly why the world is comfortable
    expect(lamO2).toBeGreaterThan(1.6); // the cold exosphere (137 K) raises lambda ...
    expect(lamO2).toBeLessThan(1.9);
    expect(lamAir).toBeGreaterThan(11.5); // ... and the heavy gas is 7x better held
    expect(lamAir).toBeLessThan(12.8);
    expect(zExo / R).toBeGreaterThan(3.4); // the air is physically thicker than 3 planet radii
    expect(zExo / R).toBeLessThan(4.2);
    // the sun (13.20): the anchor gives 2 229 W/m², and no ordinary source comes within nine orders of magnitude
    expect(solar).toBeCloseTo(2229, 0);
    expect(lum / 1e15).toBeCloseTo(6.35, 1);
    expect(need / formation).toBeGreaterThan(1e7); // formation heat lasts days, not billions of years
    expect(formation / lum / 3.156e7).toBeLessThan(500); // years, not billions (the bigger sun holds more)
    // E = mc² with this world's c = 300 km/s: the sun's whole rest energy is 10 000x too small (13.20)
    expect(need / rest).toBeGreaterThan(1500);
    expect(need / rest).toBeLessThan(2600);
    // a black hole would have to eat 165 000 suns - no local source can do it
    expect(fed / Msun).toBeGreaterThan(1e4);
    expect(rate / 1000).toBeGreaterThan(50); // tonnes per second
    expect(doubling).toBeLessThan(2); // and it would double within a year
    expect(lightTime).toBeCloseTo(1.59, 2); // the sun's light is 1.6 s old (the orbit grew 4.6-fold)
    // the glowing shell is a thin plasma: 2.4 % of a blackbody at 5 000 K (Frage 51)
    expect(shell * 100).toBeCloseTo(2.4, 0);
    expect(rMetal / 1000).toBeCloseTo(1692, 0); // this world's brown dwarf starts at 1 690 km (13.21)
    expect(rFusion / 1000).toBeCloseTo(33678, -1); // and a real star at ~33 700 km
  });

  it('every body of the system has its own air story', () => {
    // λ = R/H decides how long a body keeps its air (13.6); the drag value is what the ship feels (13.11)
    const story: Record<string, { lambda: number; air: number; T: number; H: number; Hphysics: number }> = {};
    for (const b of STANDARD.bodies) {
      const p = buildBody(b, k);
      const a = p.atmosphere;
      if (!a) {
        console.log(`  ${b.name.padEnd(12)} keine Luft (Flucht ${Math.sqrt(2 * p.g * p.radius).toFixed(0)} m/s)`);
        expect(soundSpeed(p, 0)).toBe(0);
        continue;
      }
      const lambda = p.radius / a.scaleHeight;
      const air = a.drag / 0.06;
      // every body has its own ground temperature (13.12): its scale height must follow from it
      const T = a.ground ?? T_GROUND;
      const Hphysics = (KB * T) / (MOL * U * p.g);
      story[b.id] = { lambda, air, T, H: a.scaleHeight, Hphysics };
      // the Falke's design point is air = 1: stall 56 m/s, belly first 63 m/s (plan 13.11)
      const stall = 56 / Math.sqrt(air), sink = 63 / Math.sqrt(air);
      console.log(
        `  ${b.name.padEnd(12)} T ${T.toString().padStart(3)} K  H ${a.scaleHeight.toFixed(0).padStart(5)} m (Physik ${Hphysics.toFixed(0)})` +
          `  λ ${lambda.toFixed(1)}  drag ${a.drag.toFixed(3)}  Schall ${soundSpeed(p, 0).toFixed(0)} m/s` +
          `  (Luftfaktor ${air.toFixed(2)}, Abriss ${stall.toFixed(0)}, Sinken ${sink.toFixed(0)} m/s)` +
          `  wind ${(a.wind ?? 0).toString().padStart(2)} m/s`,
      );
    }
    // only Grünhafen holds air for long; the others are thin or gone (13.10, Frage 40)
    expect(story.home.lambda).toBeGreaterThan(5);
    expect(story.duene.lambda).toBeGreaterThan(2.2);
    expect(story.duene.lambda).toBeLessThan(5.0); // 200 K: cold air is bound more tightly (H 1,25 km, lambda 3.9) - it keeps its thin air, but barely
    expect(story.glut.lambda).toBeGreaterThan(0.5);
    // 500 K: H 2,68 km, lambda 1.0 -> the air is thin but bound; the volcanoes renew it (13.18)
    expect(story.glut.lambda).toBeGreaterThan(0.9);
    expect(story.glut.lambda).toBeLessThan(1.1);
    // Dämmer's shell is dust, not gas, so its λ means nothing: it is thick in the air model
    expect(story.daemmer.air).toBeGreaterThan(2);
    // and only Grünhafen has air worth flying in: the others are dust and ash
    expect(story.home.air).toBeCloseTo(1, 2);
    expect(story.duene.air).toBeCloseTo(0.2, 2);
    expect(story.glut.air).toBeLessThan(0.15);
    // the air data must follow the physics: H = kT/(mg) with the body's own temperature (within 6 %)
    for (const id of ['home', 'glut', 'duene']) {
      expect(Math.abs(story[id].H / story[id].Hphysics - 1)).toBeLessThan(0.06);
    }
    // and the sound follows the temperature: hot Glutstein is fast, icy Dämmer slow
    expect(story.glut.T).toBe(500);
    expect(story.daemmer.T).toBe(90);
  });
});
