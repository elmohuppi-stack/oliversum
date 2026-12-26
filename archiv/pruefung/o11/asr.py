"""Anomalös stabiles Radon (ASR) als Schwergas – Prüfung gegen die Befunde aus O.8–O.10,
und Vergleich mit der Größe „Ein kleines bisschen größer“ (26 km, g gleich).

Radon-Stoffdaten aus dem Gedächtnis (nicht nachgeschlagen, in CoolProp nicht enthalten):
  Siedepunkt 211,3 K, Schmelzpunkt 202 K, Verdampfungswärme 18,1 kJ/mol, Atomdurchmesser ~0,44 nm.
Uran: Halbwertszeit U-238 4,468 Gyr; Wärme der ganzen Kette 9,46e-5 W/kg U (ohne Neutrinos);
  Kettenteil bis Rn-222 (U-238, Th-234, Pa-234m, U-234, Th-230, Ra-226): ~44 % davon (Schätzung aus den Zerfallsenergien).
"""
import math
import CoolProp.CoolProp as CP

R = 8.314462618
K = 1.380649e-23
NA = 6.02214076e23
SIG = 5.670374e-8
G0, RP = 9.81, 6350.0
PS = 30000.0

RN = dict(M=0.2220, Tb=211.3, Tm=202.0, Lv=18100.0, d=4.4e-10)


def cp_mol(sp, T):
    if sp == 'Rn':
        return 2.5 * R
    if sp == 'N2':
        return CP.PropsSI('CP0MOLAR', 'T', T, 'P', 100, 'Nitrogen')
    if sp == 'O2':
        return CP.PropsSI('CP0MOLAR', 'T', T, 'P', 100, 'Oxygen')
    if sp == 'CO2':
        return CP.PropsSI('CP0MOLAR', 'T', T, 'P', 100, 'CarbonDioxide')


MASS = {'Rn': 0.2220, 'O2': 0.032, 'N2': 0.028, 'CO2': 0.044}

MIXES = {
    'reines ASR': {'Rn': 1.0},
    'ASR 85 % + O2 15 %': {'Rn': 0.85, 'O2': 0.15},
    'ASR 70 % + O2 15 % + N2 15 %': {'Rn': 0.70, 'O2': 0.15, 'N2': 0.15},
    'ASR 60 % + O2 15 % + N2 25 %': {'Rn': 0.60, 'O2': 0.15, 'N2': 0.25},
}


def mix(x, T=288.0):
    M = sum(v * MASS[s] for s, v in x.items())
    c = sum(v * cp_mol(s, T) for s, v in x.items())
    return M, c


def e_w(T):
    if T >= 273.15:
        return math.exp(54.842763 - 6763.22 / T - 4.21 * math.log(T) + 0.000367 * T
                        + math.tanh(0.0415 * (T - 218.8)) * (53.878 - 1331.22 / T
                        - 9.44523 * math.log(T) + 0.014025 * T))
    return math.exp(9.550426 - 5723.265 / T + 3.53068 * math.log(T) - 0.00728332 * T)


def p_rn(T):
    return 101325 * math.exp(-RN['Lv'] / R * (1 / T - 1 / RN['Tb']))


def p(*a):
    print(*a)


p('=== 1. Die Luft mit ASR (288 K, 0,3 bar) ===')
p(f'{"Mischung":<32}{"M":>7}{"c_p/R":>7}{"γ":>7}{"Schall":>8}{"Γ trocken":>11}{"H":>8}{"λ":>6}{"gebunden?":>12}')
for name, x in MIXES.items():
    M, c = mix(x)
    gam = c / (c - R)
    a = math.sqrt(gam * R * 288 / M)
    Gam = G0 * M / c * 1000
    H = R * 288 / (M * G0)
    lam = G0 * RP * M / (R * 288)
    p(f'{name:<32}{M*1000:7.1f}{c/R:7.2f}{gam:7.3f}{a:7.0f} {Gam:8.0f} K/km{H:7.0f}m{lam:6.1f}'
      f'{"ja" if lam > c / R else "NEIN":>8} ({lam/(c/R):.1f}×)')
p('  zum Vergleich PFC (O.8): 222 u, c_p/R 22,1, γ 1,047, 106 m/s, 12 K/km, λ 5,8 – nicht gebunden (0,26×)')
p()


def profile(x, Ts=288.0, rh=0.8, zmax=6000, dz=2.0):
    """feuchtadiabatisch mit Wasser (Kondensat fällt aus), danach ASR-Sättigung als Deckel."""
    M, _ = mix(x)
    xr = x.get('Rn', 0)
    z, T, pr = 0.0, Ts, PS
    w = rh * e_w(Ts) / PS          # Molenbruch Wasser
    out = []
    flags = {}
    while z <= zmax:
        g = G0 * (RP / (RP + z)) ** 2
        c = mix(x, T)[1]
        ew = e_w(T)
        sat = w * pr >= ew
        if sat:
            w = ew / pr
            Lw = 45050 - 41.9 * (T - 273.15) if T > 273.15 else 51060
            # feuchte Adiabate in molaren Größen, Luft + Dampf
            num = 1 + Lw * w / (R * T)
            den = c + Lw ** 2 * w / (R * T ** 2)
            dTdz = -g * M * num / den
            flags.setdefault('Wasserwolken ab', z)
        else:
            dTdz = -g * M / c
        if T < 273.15 and 'Frostgrenze (0 °C)' not in flags:
            flags['Frostgrenze (0 °C)'] = z
        prn = xr * pr
        if xr and prn >= p_rn(T):
            flags.setdefault('ASR kondensiert ab', z)
            # Deckel: entlang der Sättigung weiter (Kondensationsadiabate, grob: T folgt p_rn = x p)
            break
        out.append((z, T, pr))
        T += dTdz * dz
        pr -= pr * M * g / (R * T) * dz
        z += dz
    return out, flags, T, pr


p('=== 2. Höhenleiter mit ASR (Boden 288 K und 296 K, 80 % Feuchte; g ∝ 1/r²) ===')
for name in ('ASR 85 % + O2 15 %', 'ASR 70 % + O2 15 % + N2 15 %', 'ASR 60 % + O2 15 % + N2 25 %'):
    for Ts in (288.0, 296.0):
        out, fl, Tt, pt = profile(MIXES[name], Ts)
        Tat = lambda zz: next((T for z, T, _ in out if z >= zz), None)
        p(f'  {name}, {Ts:.0f} K: ' + ', '.join(f'{k} {v:.0f} m' for k, v in fl.items())
          + f'; Deckel bei {Tt:.0f} K, {pt/1000:.1f} kPa')
        p(f'     Gipfel 550 m: {Tat(550):.0f} K, 724 m: {Tat(724):.0f} K, 955 m: {Tat(955) or float("nan"):.0f} K')
p('  ASR-Gefrierpunkt 202 K: am Deckel fällt Radon als Schnee/Reif, wenn es dort unter 202 K ist.')
p('  Wasser kondensiert beim Heben (L/RT ≈ 19 ≫ c_p/R ≈ 2,6–2,9): Quellwolken, Regen, Regenschatten, Gewitter möglich.')
p()

p('=== 3. Pol–Äquator mit ASR ===')
dQ = 288.0
for name in ('ASR 85 % + O2 15 %', 'ASR 60 % + O2 15 % + N2 25 %'):
    M, c = mix(MIXES[name])
    C = PS / G0 * c / M
    trad = C / (4 * SIG * 288 ** 3)
    f45 = 2 * (2 * math.pi / 1800) * math.sin(math.radians(45))
    shear = G0 / (f45 * 288) / (math.pi / 2 * RP) * 4000
    LD = math.sqrt(G0 / 288 * (G0 * M / c) * 0.33) * (R * 288 / (M * G0)) / f45
    res = []
    for eff in (0.1, 0.3, 1.0):
        k = eff * shear * LD
        a2 = 6 * C * k / RP ** 2
        res.append((-2 + math.sqrt(4 + 4 * a2 * dQ)) / (2 * a2))
    rho = PS * M / (R * 288)
    hs = rho * c / M * 1.5e-3 * 5
    p(f'  {name}: Säule {C/1e6:.2f} MJ/(m²K), Strahlungszeit {trad/3600:.0f} h, L_D ≈ {LD:.0f} m, '
      f'ΔT Luft ≈ {min(res):.1f}–{max(res):.1f} K; Boden–Luft fühlbar nur {hs:.1f} W/(m²K)')
    for nm, h in (('nackter Fels', hs + 2.7), ('feuchter Boden', hs + 15 + 2.7)):
        p(f'     {nm}: Boden Äquator–Pol ≈ {dQ/h:.0f} K (obere Schätzung, gleichförmige Luft)')
p()

p('=== 4. Hält ASR? Jeans-Verlust an der Exobase ===')
sig = math.pi * RN['d'] ** 2
mRn = RN['M'] / NA
Ncol = PS / (G0 * mRn)
for years, lab in ((1e6, '1 Mio a'), (1e8, '100 Mio a'), (2.5e9, '2,5 Mrd a'), (4.6e9, '4,6 Mrd a')):
    tsec = years * 3.156e7
    for T in [x * 1.0 for x in range(60, 800)]:
        r = 1.15 * RP
        g = G0 * (RP / r) ** 2
        H = K * T / (mRn * g)
        n = 1 / (sig * H)
        v0 = math.sqrt(2 * K * T / mRn)
        lam = G0 * RP ** 2 * mRn / (K * T * r)
        phi = n * v0 / (2 * math.sqrt(math.pi)) * (1 + lam) * math.exp(-lam)
        if Ncol / phi < tsec:
            p(f'  Haltezeit {lab:>10}: Exobase (bei ~1,15 R) muss kälter als {T-1:.0f} K sein (λ_exo ≥ {lam:.1f})')
            break
p('  Radon ist einatomig und strahlt im Infraroten nicht: die Oberschicht kühlen nur Spuren (CO2, H2O, O3).')
p('  Mit Erd-EUV (~1e-3 W/m²) und schlechter Wärmeleitung würde sie heiß (O.0 Punkt 2) -> das Sonnenspektrum ist die Stellschraube.')
p()

p('=== 5. Woher das ASR kommt: Uran-238 zerfällt über Rn-222 – und hört dort auf ===')
Matm = PS / G0 * 4 * math.pi * RP ** 2
Mp = 5.93e15
lamU = math.log(2) / 4.468e9
for age in (2.5e9, 4.6e9):
    frac = 1 - math.exp(-lamU * age)
    Rn_needed = Matm * 0.975
    U_dec = Rn_needed * 238 / 222
    U_now = U_dec * math.exp(-lamU * age) / frac
    ppm = U_now / Mp * 1e6
    heat = U_now * 9.46e-5 * 0.44 / (4 * math.pi * RP ** 2)
    prod = U_now * lamU / 3.156e7 * 222 / 238 if False else U_now * lamU * 222 / 238 / 3.156e7 * 3.156e7 / 3.156e7
    prod_s = U_now * (lamU / 3.156e7) * 222 / 238
    p(f'  Alter {age/1e9:.1f} Mrd a: zerfallen {frac*100:.0f} % des Urans; für die ganze Luft braucht es heute '
      f'{U_now:.2e} kg U = {ppm:.0f} ppm des Planeten')
    p(f'     Wärme daraus (Kette bis Rn): {heat:.2f} W/m²  (Plan braucht 0,72; O.0 Punkt 4 fand bei Erdgehalt 4e-5)')
    p(f'     Nachlieferung heute: {prod_s*3.156e7:.0f} kg/a = {prod_s:.1e} kg/s; erlaubter Verlust für Gleichgewicht: dieselbe Zahl')
p('  Erde zum Vergleich: ~0,02 ppm U im ganzen Körper, ~2,7 ppm in der Kruste.')
p()

p('=== 6. Vergleich: Größe „Ein kleines bisschen größer“ (26 km, g 9,81, PFC-Luft) ===')
f = 10 / (6350 / 2600)
lam = 5.8 * f
p(f'  R = {RP*f/1000:.1f} km, Dichte {5526/f:.0f} kg/m³ (Eis/Schnee-Dichte), GM/R ×{f:.2f}, λ_Boden = {lam:.1f}')
p(f'  PFC adiabatisch gebunden? λ {lam:.1f} gegen c_p/k 22,1 -> {"ja, knapp" if lam > 22.1 else "nein"}')
p('  Abkühlung bleibt 12 K/km (sie hängt an c_p, nicht an der Größe): kein Schnee, keine Höhenstufen;')
p(f'  Weg Äquator–Pol ×{f:.1f} (2,3 h bei 5 m/s), Drehung ×{math.sqrt(f):.2f} langsamer: Pol–Äquator weiter klein bis mäßig.')
