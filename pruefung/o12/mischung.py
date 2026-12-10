"""Vorschlag des Spielers: 1 bar, 20 % O2, Rest ASR, Spuren N2. Folgen für Abkühlung, Schall, Dichte,
Uran/Wärme, Pol-Äquator, Haltezeit von Radon und Sauerstoff. Nutzt pruefung/o11/asr.py.
Schätzungen: Diffusion O2 in Rn (Chapman-Enskog, σ12 = 0,36 nm, Ω = 1,1), Homopause bei 150 K."""
import math, sys
sys.path.insert(0, '../o11')
import asr

R, K, NA = asr.R, asr.K, asr.NA
G0, RP = 9.81, 6350.0
X = {'Rn': 0.80, 'O2': 0.20}
M, c = asr.mix(X)
for P in (30000.0, 100000.0):
    asr.PS = P
    gam = c / (c - R)
    rho = P * M / (R * 288)
    print(f'=== {P/1e5:.1f} bar, ASR 80 % + O2 20 % ===')
    print(f'  M {M*1000:.1f} u, c_p/R {c/R:.2f}, γ {gam:.3f}, Schall {math.sqrt(gam*R*288/M):.0f} m/s (288 K), '
          f'{math.sqrt(gam*R*296/M):.0f} m/s (296 K)')
    print(f'  Γ trocken {G0*M/c*1000:.0f} K/km, Skalenhöhe {R*288/(M*G0):.0f} m (Code heute 1 099), λ {G0*RP*M/(R*288):.2f}, '
          f'gebunden {G0*RP*M/(R*288)/(c/R):.2f}×')
    print(f'  Dichte am Boden {rho:.2f} kg/m³ (Plan bisher 2,78; Erde 1,2), O2-Partialdruck {0.2*P/1000:.0f} kPa (Erde 21)')
    for Ts in (288.0, 293.0, 296.0):
        for rh in (0.8, 0.5):
            out, fl, Tt, pt = asr.profile(X, Ts, rh)
            Tat = lambda zz: next((T for z, T, _ in out if z >= zz), float('nan'))
            print(f'    Meer {Ts-273.15:.0f} °C, Feuchte {rh*100:.0f} %: Wolkenbasis {fl.get("Wasserwolken ab", float("nan")):.0f} m, '
                  f'0 °C bei {fl.get("Frostgrenze (0 °C)", float("nan")):.0f} m, 550 m {Tat(550)-273.15:+.0f} °C, '
                  f'724 m {Tat(724)-273.15:+.0f} °C' + (f', ASR fällt aus ab {fl["ASR kondensiert ab"]:.0f} m' if 'ASR kondensiert ab' in fl else ''))
    # Uran und Wärme
    col = P / G0
    Rn_mass = col * 4 * math.pi * RP ** 2 * (0.8 * 0.222 / M)
    lamU = math.log(2) / 4.468e9
    for age in (2.0e9, 2.5e9, 3.0e9, 4.6e9):
        frac = 1 - math.exp(-lamU * age)
        U_now = Rn_mass * 238 / 222 * math.exp(-lamU * age) / frac
        heat = U_now * 9.46e-5 * 0.44 / (4 * math.pi * RP ** 2)
        print(f'    Alter {age/1e9:.1f} Mrd a: U heute {U_now/5.93e15*1e6:5.0f} ppm, Wärme {heat:.2f} W/m² (Plan: 0,72)')
    # Pol-Äquator
    C = col * c / M
    hs = rho * c / M * 1.5e-3 * 5
    print(f'  Säule {C/1e6:.2f} MJ/(m²K); Boden-Luft fühlbar {hs:.1f} W/(m²K); '
          f'Boden Äquator–Pol: Fels ≈ {288/(hs+2.7):.0f} K, feucht ≈ {288/(hs+2.7+15*P/30000*0+15):.0f} K (obere Schätzung)')
    # O2-Verlust diffusionsbegrenzt
    T = 150.0
    M12 = 2 / (1 / 32 + 1 / 222)
    D1bar = 0.00266 * T ** 1.5 / (1.0 * math.sqrt(M12) * 3.6 ** 2 * 1.1) * 1e-4   # m²/s bei 1 bar
    b = (1e5 / (K * T)) * D1bar
    g = G0 * (RP / (1.1 * RP)) ** 2
    phi = b * 0.2 * (M - 0.032) / NA * g / (K * T)
    mflux = phi * 0.032 / NA
    O2col = col * 0.2 * 0.032 / M
    print(f'  O2-Verlust (diffusionsbegrenzt, b ≈ {b:.1e} /m/s): {mflux:.1e} kg/(m² s) -> O2-Säule {O2col:.0f} kg/m² '
          f'reicht {O2col/mflux/3.156e7:.0f} Jahre; Nachschub {mflux*3.156e7*1000:.0f} g O2/(m² a)')
    print()
