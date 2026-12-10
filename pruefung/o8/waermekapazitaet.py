"""Wärmekapazität der Luft Grünhafens gegen echte Stoffdaten.

Stoffdaten: CoolProp (Referenz-Zustandsgleichungen; ideales-Gas-c_p = CP0MOLAR,
Dampfdruck und Verdampfungswärme aus der Sättigungslinie).
Prüfung der Quelle gegen NIST-JANAF (298 K): SF6 96,88, C2F6 106,3 J/(mol K).

Aufruf:  python3 -m venv env && env/bin/pip install CoolProp && env/bin/python waermekapazitaet.py
"""
import math
import CoolProp.CoolProp as CP

R = 8.314462618
G0, RP = 9.81, 6350.0          # Kopernikus: g am Boden, Radius
P0, T0 = 30000.0, 288.0         # 0,3 bar, 288 K (Daten: p0 30 000 Pa, ground 288)

FL = {
    'C3F8': 'R218',
    'C4F10': 'n-Perfluorobutane',
    'C5F12': 'n-Perfluoropentane',
    'O2': 'Oxygen',
    'SF6': 'SulfurHexafluoride',
    'C2F6': 'R116',
}


def M(s):
    return CP.PropsSI('M', FL[s])


def cp0(s, T):
    return CP.PropsSI('CP0MOLAR', 'T', T, 'P', 100, FL[s])


def psat(s, T):
    f = FL[s]
    if T <= CP.PropsSI('Ttriple', f) or T >= CP.PropsSI('Tcrit', f):
        return None
    return CP.PropsSI('P', 'T', T, 'Q', 0, f)


def Lvap(s, T):
    f = FL[s]
    return (CP.PropsSI('HMOLAR', 'T', T, 'Q', 1, f) - CP.PropsSI('HMOLAR', 'T', T, 'Q', 0, f))


def e_water(T):
    """Sättigungsdampfdruck Wasser (über Wasser > 273,15 K, über Eis darunter), Murphy & Koop 2005."""
    if T >= 273.15:
        return math.exp(54.842763 - 6763.22 / T - 4.21 * math.log(T) + 0.000367 * T
                        + math.tanh(0.0415 * (T - 218.8)) * (53.878 - 1331.22 / T
                        - 9.44523 * math.log(T) + 0.014025 * T))
    return math.exp(9.550426 - 5723.265 / T + 3.53068 * math.log(T) - 0.00728332 * T)


MIX = {
    # Frage 43 (Stand): 15 % O2, Träger C4F10/C5F12 im Mittel 256 u -> 64 / 36
    'A: Frage 43 (15 % O2, C4F10/C5F12)': {'O2': 0.15, 'C4F10': 0.85 * 0.64, 'C5F12': 0.85 * 0.36},
    # 13.13 (vor dem Sauerstoff): 68 % C4F10, 32 % C3F8
    'B: 13.13 (C4F10/C3F8, ohne O2)': {'C4F10': 0.68, 'C3F8': 0.32},
}


def mix_M(x):
    return sum(v * M(s) for s, v in x.items())


def mix_cp(x, T):
    return sum(v * cp0(s, T) for s, v in x.items())


def line(*a):
    print(*a)


line('=== 1. c_p (ideales Gas) der Einzelstoffe, J/(mol K) ===')
Ts = [150, 200, 250, 288, 298.15, 320]
line('Stoff    M[u]  ' + ''.join(f'{T:>9}' for T in Ts) + '   c_p/R@288  c_p[J/kgK]@288  gamma@288')
for s in ['O2', 'SF6', 'C2F6', 'C3F8', 'C4F10', 'C5F12']:
    vals = []
    for T in Ts:
        try:
            vals.append(f'{cp0(s, T):9.1f}')
        except Exception:
            vals.append(f'{"-":>9}')
    c = cp0(s, 288)
    line(f'{s:<7}{M(s)*1000:6.1f}  ' + ''.join(vals)
         + f'   {c/R:8.2f}   {c/M(s):10.0f}   {c/(c-R):9.4f}')
line('Plan (13.12): c_p = 4k  ->  c_p/R = 4, also 33,3 J/(mol K), bei 220 u 151 J/(kg K), gamma 1,333')
line('Code (sound.ts): GAMMA 1,23 und CP = 4k/m (passt nicht zusammen: 4k gibt gamma 4/3)')
line()
line('Gruppenbeitrag zur Plausibilität (Zuwachs je CF2 bei 298 K):')
prev = None
for s in ['C2F6', 'C3F8', 'C4F10', 'C5F12']:
    c = cp0(s, 298.15)
    line(f'  {s:<6}{c:7.1f}' + (f'   +{c-prev:5.1f}' if prev else ''))
    prev = c
line('  (erwartet etwa gleichmäßig ~+43; C4F10 liegt ~7 % hoch, C5F12 ~3 % tief -> Unsicherheit ±7 %)')
line()

line('=== 2. Gemische am Boden (288 K) ===')
for name, x in MIX.items():
    Mm = mix_M(x)
    for T in (288.0, 293.0, 220.0):
        c = mix_cp(x, T)
        cpm = c / Mm
        gam = c / (c - R)
        a = math.sqrt(gam * R * T / Mm)
        line(f'{name:<38} T={T:5.0f}  M={Mm*1000:6.1f} u  c_p={c:6.1f} J/molK = {cpm:5.0f} J/kgK  '
             f'c_p/R={c/R:5.2f}  gamma={gam:.4f}  Schall={a:5.1f} m/s  Gamma_trocken={G0/cpm*1000:5.1f} K/km')
line('Spiel: 220 u, gamma 1,23 -> Schall '
     f'{math.sqrt(1.23*R*288/0.220):.1f} m/s; Plan-Adiabate 4k/m: {G0/(4*R/0.220)*1000:.1f} K/km')
line()

line('=== 3. Säule: Wärmekapazität und Nachtkühlung ===')
x = MIX['A: Frage 43 (15 % O2, C4F10/C5F12)']
cpm = mix_cp(x, 288) / mix_M(x)
col = P0 / G0
line(f'Luftsäule {col:.0f} kg/m2 · c_p {cpm:.0f} = {col*cpm/1000:.0f} kJ/(m2 K)  (Plan 13.12: 458)')
line(f'Nacht: 234 kJ/m2 Verlust -> Luft kühlt {234e3/(col*cpm):.2f} K (Plan: 0,5 K)')
line()


def profile(x, rh=0.8, zmax=6350.0, dz=5.0):
    """Trockenadiabate mit g(z) und c_p(T), hydrostatischer Druck; Wasser als Spur (nicht kondensierend)."""
    Mm = mix_M(x)
    z, T, p = 0.0, T0, P0
    w = rh * e_water(T0) / P0               # Molenbruch Wasser, bleibt beim Heben konstant
    out = []
    while z <= zmax:
        g = G0 * (RP / (RP + z)) ** 2
        cpm = mix_cp(x, T) / Mm
        S = {}
        for s, v in x.items():
            if s == 'O2':
                continue
            ps = psat(s, T)
            S[s] = (v * p / ps) if ps else float('nan')
        S['H2O'] = w * p / e_water(T)
        out.append((z, T, p, g / cpm * 1000, S))
        T -= g / cpm * dz
        p -= p * Mm * g / (R * T) * dz
        z += dz
    return out


line('=== 4. Profil (Mischung A, Wasser 80 % rel. Feuchte am Boden), Sättigung S = Partialdruck / Dampfdruck ===')
prof = profile(MIX['A: Frage 43 (15 % O2, C4F10/C5F12)'])
line(f'{"z[m]":>6} {"T[K]":>7} {"p[kPa]":>7} {"Gamma[K/km]":>11}   S(C4F10)  S(C5F12)  S(H2O)')
for z, T, p, Gm, S in prof:
    if int(round(z)) in (0, 305, 430, 620, 724, 1000, 1220, 1500, 2000, 3000, 4000, 5000, 6350):
        line(f'{z:6.0f} {T:7.1f} {p/1000:7.2f} {Gm:11.1f}   {S["C4F10"]:8.3f}  {S["C5F12"]:8.3f}  {S["H2O"]:7.3f}')
for target in (273.15, 268.0, 260.0, 219.0):
    hit = next((z for z, T, *_ in prof if T <= target), None)
    line(f'  T = {target} K erreicht bei: {hit if hit is not None else "nicht bis 6,35 km"} m')
line()

line('=== 5. Kondensieren beim Heben? Kriterium L/(RT) > c_p/R (sonst entfernt sich das Gas beim Aufsteigen von der Sättigung) ===')
cpR = mix_cp(MIX['A: Frage 43 (15 % O2, C4F10/C5F12)'], 288) / R
line(f'Luft A: c_p/R = {cpR:.1f}   (Erde: 3,5)')
for s, T in (('C3F8', 236), ('C4F10', 250), ('C4F10', 271), ('C5F12', 288)):
    L = Lvap(s, T)
    line(f'  {s:<6} T={T}: L = {L/1000:5.1f} kJ/mol, L/RT = {L/(R*T):5.1f}  -> '
         + ('kondensiert beim Heben' if L / (R * T) > cpR else 'kondensiert NICHT beim Heben'))
for T in (288.0, 273.15, 260.0):
    L = 45050 - 41.9 * (T - 273.15) if T >= 273.15 else 51060  # Wasser/Eis, J/mol
    line(f'  H2O    T={T:.0f}: L = {L/1000:5.1f} kJ/mol, L/RT = {L/(R*T):5.1f}  -> '
         + ('kondensiert beim Heben' if L / (R * T) > cpR else 'kondensiert NICHT beim Heben'))
line()
line('=== 6. Mit welchem c_p/R käme die Plan-Adiabate (65 K/km) heraus, und was wäre ein Gas mit c_p/R = 4? ===')
line(f'  65,5 K/km bei 220 u verlangt c_p = {G0/0.0655:.0f} J/kgK = {G0/0.0655*0.220/R:.2f} R/mol  -- '
     'ein starres Molekül ohne Schwingungen; 220-u-Moleküle haben bei 288 K Dutzende angeregte Schwingungen')
