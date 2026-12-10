// The world sheet (8.12.2026, plan section 0): every number that makes this universe what it is, computed in one
// place and checked. To read it: npx vitest run src/world/sheet.test.ts --reporter=verbose
// Why: the Outer Wilds part (notebook, measurements) hangs on this physics, so the world must be right and
// readable BEFORE instruments are built. Change something in the world and this test says what moved.
import { describe, expect, it } from 'vitest';
import { buildBody } from '../systems/system';
import { SIZE_SCALE, standardSystem, STANDARD } from '../systems/standard';
import { ARCHETYPES } from '../systems/archetypes';
import { airFactorSea, gasOf, groundTemperature, lapseOf, soundSpeed, T_GROUND, weatherHeights } from '../physics/sound';

const KB = 1.380649e-23, U = 1.66053907e-27, SIG = 5.670374e-8;
/** the heavy gas: anomalously stable radon (plan 13.13, Frage 59) */
const MOL = 222;
/** Grünhafen's air: 80 % ASR and 20 % oxygen, 184 u (plan 13.12) */
const MOL_AIR = 184;
/** this world: a thousand times the real gravitational constant (plan 13.8) */
const G = 6.674e-11 * 1000;
const home = buildBody(STANDARD.bodies[0], SIZE_SCALE.kopernikus);
const k = SIZE_SCALE.kopernikus;
/** the built system: the sun (GM = g·R²) and Grünhafen's orbit radius anchor every temperature (plan 13.20) */
const sys = standardSystem('kopernikus');

describe('world sheet', () => {
  it('prints the universe and holds it together', () => {
    const R = home.radius, g = home.g;
    const M = (g * R * R) / G;
    const rho = g / ((4 / 3) * Math.PI * G * R);
    const vOrb = Math.sqrt(g * R), vEsc = Math.sqrt(2 * g * R);
    // the air (10.12.2026, Frage 59): 1 bar, 184 u, c_p/R 2.71, 293 K at the sea (20 °C)
    const T_AIR = groundTemperature(home);
    const m = MOL_AIR * U;
    const p = 1e5, col = p / g, H = (KB * T_AIR) / (m * g), rho0 = p / (g * H);
    const lambda = R / H;
    const cp = (2.71 * KB) / m, lapse = g / cp;
    const weather = weatherHeights(home);
    const Om = (2 * Math.PI) / (30 * 60), vEq = Om * R, coriolis = (2 * Om) / (2 * 7.292e-5);
    const rossby = 20 / (2 * Om * 10000);
    const rhoc = 2.4e6, skin = Math.sqrt((2 * 1.0) / (rhoc * Om));
    const loss = SIG * T_AIR ** 4 * 600;
    const groundNight = loss / (rhoc * skin), airNight = loss / (col * cp);
    const advection = 10000 / 10 / 60;
    const snowGame = ARCHETYPES.erde.params.find((x) => x.key === 'snow')!.def * k;
    // what keeps the radon for the 3 billion years of the system: a cold exobase (≤ ~86 K, plan 13.12 point 4)
    const lamAir = (g * R * R * MOL * U) / (R * KB * 86);
    const lamO2 = (g * R * R * 32 * U) / (R * KB * 86);
    const pO2 = p * 0.2;
    // CO2 follows from the volcanic flux (13.14) times its residence time (13.7): 3.4e-5 kg/m2/a over ~1e5 a,
    // as a mole fraction in the 184 u air
    const co2ppm = ((3.4e-5 * 1e5 * g) / p) * (MOL_AIR / 44) * 1e6;
    // why the wind is weak: the thermal wind of the 1-2 K the free air differs from equator to pole (9.12.2026)
    const fCor = (2 * 2 * Math.PI) / (30 * 60);
    const thermalWind = (8.314 / (MOL_AIR / 1000) / fCor) * (2 / (Math.PI * R)) * Math.log(3);
    const feltWind = Math.sqrt(rho0 / 1.225) * 8; // the same dynamic pressure as 8 m/s on the Earth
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
      ['Skalenhöhe', `${H.toFixed(0)} m (Spiel: ${home.atmosphere!.scaleHeight.toFixed(0)} m)`, `T = ${T_AIR} K, ${MOL_AIR} u (ASR + 20 % O₂)`],
      ['R/H', `${lambda.toFixed(1)}`, 'am Boden; die Haltezeit entscheidet die Exobase'],
      ['Luftsäule, Dichte', `${col.toFixed(0)} kg/m², ${rho0.toFixed(2)} kg/m³`, 'p = 1 bar (Frage 59)'],
      ['Adiabate', `${(lapse * 1000).toFixed(0)} K/km trocken (Spiel: ${(lapseOf(home) * 1000).toFixed(0)})`, `c_p = 2,71 R/M = ${cp.toFixed(0)} J/kgK; feucht 20–30`],
      ['Wetter', `Wolken ab ${weather.cloudBase} m, 0 °C bei ${weather.frost} m, Radon-Decke ${(weather.deck / 1000).toFixed(2)} km`, `80 % Feuchte (Spiel-Schnee: ${snowGame.toFixed(0)} m)`],
      ['Drehung', `Ω = ${Om.toExponential(2)}/s, Äquator ${vEq.toFixed(1)} m/s`, '30 min gegen die Sterne'],
      ['Coriolis, Rossby', `${coriolis.toFixed(0)}× Erde, Ro = ${rossby.toFixed(2)}`, 'Bänder'],
      ['Tägliche Eindringtiefe', `${(skin * 1000).toFixed(0)} mm`, 'Boden'],
      ['Nacht (600 s)', `Boden ${groundNight.toFixed(1)} K, Luft ${airNight.toFixed(2)} K`, 'dunkel, am Boden frisch'],
      ['Luft wandert', `${advection.toFixed(0)} min um 10 km`, 'also einmal am Tag'],
      ['Schall am Boden', `${soundSpeed(home, 0).toFixed(0)} m/s`, '√(γkT/m), γ = 1,59'],
      ['Luft: Sauerstoff', `${(pO2 / 1000).toFixed(0)} kPa (20 % von 1 bar)`, 'Atmung und Feuer'],
      ['Luft: Kohlendioxid', `${co2ppm.toFixed(0)} ppm (${((co2ppm * p) / 1e6).toFixed(0)} Pa)`, 'Fluss × Verweilzeit; Pflanzen ab 150 ppm'],
      ['Wind: thermisch, gefühlt', `${thermalWind.toFixed(1)} m/s (f 48x Erde); 8 m/s ≙ ${feltWind.toFixed(0)} m/s Erde`, 'klein und schnell drehend, aber dichte Luft'],
      ['Licht, mittlere Einstrahlung', `390 W/m² = ${lightVsEarth.toFixed(2)}× Erde → 288 K`, 'aus der Temperatur bestimmt (13.20)'],
      ['λ an der Exobase (86 K)', `O₂ ${lamO2.toFixed(2)}, Radon ${lamAir.toFixed(1)}`, 'hält 3 Mrd a nur mit Sonne ohne EUV (13.12)'],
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
    expect(Math.abs(H / home.atmosphere!.scaleHeight - 1)).toBeLessThan(0.005); // the game's scale height IS the physics
    expect(lambda).toBeGreaterThan(4.5);
    expect(lambda).toBeLessThan(5.0);
    expect(vOrb).toBeCloseTo(250, 0);
    expect(vEsc).toBeCloseTo(353, 0);
    expect(rho0).toBeGreaterThan(7.4); // 1 bar of the heavy air: 6x the Earth's density
    expect(rho0).toBeLessThan(7.8);
    expect(lapse * 1000).toBeCloseTo(80, 0); // the dry adiabat of a monatomic gas with oxygen
    expect(Math.abs(lapseOf(home) / lapse - 1)).toBeLessThan(0.01); // the game uses it
    expect(weather.cloudBase).toBeLessThan(80); // the mountains stand in the clouds
    expect(weather.frost).toBeGreaterThan(480); // warm sea, snow on the peaks (plan 13.12)
    expect(weather.frost).toBeLessThan(600);
    expect(weather.deck).toBeGreaterThan(2600); // the radon deck (O.12: 2.3-3.1 km)
    expect(weather.deck).toBeLessThan(3000);
    // the game's snow line lies in the range the humidity gives (350 m dry slopes to 660 m at a 23 °C sea)
    expect(snowGame).toBeGreaterThan(350);
    expect(snowGame).toBeLessThan(660);
    expect(vEq).toBeCloseTo(22, 0);
    expect(coriolis).toBeGreaterThan(45); // the rotation is 48× the Earth's: bands, not storms
    expect(coriolis).toBeLessThan(52);
    expect(rossby).toBeGreaterThan(0.2);
    expect(rossby).toBeLessThan(0.4);
    expect(groundNight).toBeGreaterThan(5); // the short night cools the ground a few kelvin ...
    expect(groundNight).toBeLessThan(9);
    expect(airNight).toBeLessThan(0.8); // ... the air barely
    expect(advection).toBeGreaterThan(14); // the air goes round once a day
    expect(advection).toBeLessThan(20);
    // oxygen: as on the Earth - enough to breathe and to burn (Frage 59)
    expect(pO2 / 1000).toBeCloseTo(20, 0);
    expect(thermalWind).toBeGreaterThan(0.3); // 1-2 K from equator to pole drive almost no thermal wind ...
    expect(thermalWind).toBeLessThan(2);
    expect(feltWind).toBeGreaterThan(10); // ... but the dense air makes it feel like more
    expect(co2ppm).toBeGreaterThan(150); // photosynthesis needs at least ~150 ppm
    expect(co2ppm).toBeLessThan(5000); // ... and the weathering thermostat keeps it bounded
    expect(lightVsEarth).toBeGreaterThan(1.5); // 390 W/m² absorbed against the Earth's 238: it is 288 K, not an oven
    expect(lightVsEarth).toBeLessThan(1.8);
    expect((absorbed / SIG) ** 0.25).toBeCloseTo(288, 0); // that is exactly why the world is comfortable
    expect(lamAir).toBeGreaterThan(16); // a cold exobase (86 K) holds the radon for billions of years ...
    expect(lamO2).toBeLessThan(4); // ... the oxygen escapes and must be renewed (a flow, plan 13.4)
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
      // the air factor: the real density against the Falke's design air (10.12.2026); dust keeps its drag value
      const air = airFactorSea(p);
      // every body has its own gas and ground temperature (13.12): its scale height must follow from them
      const T = a.ground ?? T_GROUND;
      const Hphysics = (KB * T) / (gasOf(p).molecule * U * p.g);
      story[b.id] = { lambda, air, T, H: a.scaleHeight, Hphysics };
      // the Falke's design point is air = 1: stall 56 m/s, belly first 63 m/s (plan 13.11)
      const stall = 56 / Math.sqrt(air), sink = 63 / Math.sqrt(air);
      console.log(
        `  ${b.name.padEnd(12)} T ${T.toString().padStart(3)} K  H ${a.scaleHeight.toFixed(0).padStart(5)} m (Physik ${Hphysics.toFixed(0)})` +
          `  λ ${lambda.toFixed(1)}  ${gasOf(p).molecule} u  Schall ${soundSpeed(p, 0).toFixed(0)} m/s` +
          `  (Luftfaktor ${air.toFixed(4)}, Abriss ${stall.toFixed(0)}, Sinken ${sink.toFixed(0)} m/s)` +
          `  wind ${(a.wind ?? 0).toString().padStart(2)} m/s`,
      );
    }
    // only Grünhafen holds air for long; the others are thin or gone (13.10, Frage 40)
    expect(story.home.lambda).toBeGreaterThan(4.5);
    expect(story.duene.lambda).toBeGreaterThan(2.2);
    expect(story.duene.lambda).toBeLessThan(5.0); // 200 K: cold air is bound more tightly (H 1,25 km, lambda 3.9) - it keeps its thin air, but barely
    expect(story.glut.lambda).toBeGreaterThan(0.5);
    // 500 K: H 2,68 km, lambda 1.0 -> the air is thin but bound; the volcanoes renew it (13.18)
    expect(story.glut.lambda).toBeGreaterThan(0.9);
    expect(story.glut.lambda).toBeLessThan(1.1);
    // Dämmer's shell is dust, not gas, so its λ means nothing: it is thick in the air model
    expect(story.daemmer.air).toBeGreaterThan(2);
    // and only Grünhafen and (open) Salzlauf have air worth flying in: the Falke feels 2.7 times its design air on
    // Grünhafen; Dünenkamm's 3 mbar and Glutstein's 1 Pa carry nothing (landing there is rocket work, plan 13.13)
    expect(story.home.air).toBeGreaterThan(2.6);
    expect(story.home.air).toBeLessThan(2.8);
    expect(story.duene.air).toBeLessThan(0.02);
    expect(story.glut.air).toBeLessThan(0.001);
    // the air data must follow the physics: H = kT/(mg) with the body's own gas and temperature (within 6 %)
    for (const id of ['home', 'glut', 'duene', 'wasser']) {
      expect(Math.abs(story[id].H / story[id].Hphysics - 1)).toBeLessThan(0.06);
    }
    // and the sound follows the temperature: hot Glutstein is fast, icy Dämmer slow
    expect(story.glut.T).toBe(500);
    expect(story.daemmer.T).toBe(90);
  });
});
