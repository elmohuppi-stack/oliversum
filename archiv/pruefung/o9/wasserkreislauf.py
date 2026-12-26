"""Wasserkreislauf und Pol-Äquator-Gefälle Grünhafens mit der echten Wärmekapazität (O.8).

Teile:
  1. Einstrahlung je Breite (Jahresmittel, Schiefe 22,5°) und Zeitskalen.
  2. Pol-Äquator-Gefälle der Luft: Energiebilanzmodell mit Diffusion, Hadley-Abschätzung.
  3. Pol-Äquator-Gefälle am Boden (Kopplung Boden-Luft).
  4. Grau gerechnetes Strahlungs-Konvektions-Gleichgewicht mit der echten Adiabate:
     Bodentemperatur, Konvektionsfluss (= Strahlungskühlung der Luft), Lage der Kühlung.
  5. Regen aus der Energiebilanz, Wasservorrat, Verweilzeit, Auftrieb feuchter Luft.
  6. Wo Wolken entstehen, und ob Tropfen den Boden erreichen.
  7. Nebenbefund Salzlauf (gleiche Physik).

Stoffdaten: CoolProp (wie O.8). Annahmen, die nicht aus Tabellen stammen, sind im Text markiert.
Aufruf: env/bin/python wasserkreislauf.py   (env mit CoolProp, siehe pruefung/o8)
"""
import math
import CoolProp.CoolProp as CP

R = 8.314462618
SIG = 5.670374e-8
S0 = 2229.0                 # Sonnenkonstante bei Grünhafen (13.20)
A0 = 0.30
G0, RP = 9.81, 6350.0
PS = 30000.0
OMEGA = 2 * math.pi / 1800.0  # Drehung 30 min
EPS = math.radians(22.5)
L_V = 2.47e6                # J/kg, Wasser bei ~288 K
RV = 461.5
D_IR = 1.66                 # Diffusivitätsfaktor Zweistrom

X = {'O2': 0.15, 'n-Perfluorobutane': 0.85 * 0.64, 'n-Perfluoropentane': 0.85 * 0.36}
MM = sum(v * CP.PropsSI('M', f) for f, v in X.items())
_CPT = {}


def cp_mol(T):
    T = min(max(T, 150.0), 450.0)
    k = round(T)
    if k not in _CPT:
        _CPT[k] = sum(v * CP.PropsSI('CP0MOLAR', 'T', float(k), 'P', 100, f) for f, v in X.items())
    return _CPT[k]


def cp_kg(T):
    return cp_mol(T) / MM


def e_sat(T):
    if T >= 273.15:
        return math.exp(54.842763 - 6763.22 / T - 4.21 * math.log(T) + 0.000367 * T
                        + math.tanh(0.0415 * (T - 218.8)) * (53.878 - 1331.22 / T
                        - 9.44523 * math.log(T) + 0.014025 * T))
    return math.exp(9.550426 - 5723.265 / T + 3.53068 * math.log(T) - 0.00728332 * T)


def p(*a):
    print(*a)


# ---------------------------------------------------------------- 1
p('=== 1. Einstrahlung im Jahresmittel (Schiefe 22,5°, S = 2 229 W/m², Albedo 0,3) ===')


def insol_annual(lat):
    n = 720
    tot = 0.0
    for i in range(n):
        lam = 2 * math.pi * (i + 0.5) / n
        dec = math.asin(math.sin(EPS) * math.sin(lam))
        x = -math.tan(lat) * math.tan(dec)
        h0 = math.pi if x <= -1 else (0.0 if x >= 1 else math.acos(x))
        tot += S0 / math.pi * (h0 * math.sin(lat) * math.sin(dec) + math.cos(lat) * math.cos(dec) * math.sin(h0))
    return tot / n


Q = {d: insol_annual(math.radians(d)) for d in (0, 15, 30, 45, 60, 75, 89.99)}
for d, q in Q.items():
    p(f'  {d:5.0f}°  oben {q:6.0f} W/m²   absorbiert {q*(1-A0):5.0f} W/m²')
dQ = (Q[0] - Q[89.99]) * (1 - A0)
p(f'  Unterschied Äquator-Pol (absorbiert): {dQ:.0f} W/m²')
cair = PS / G0 * cp_kg(288)
trad = cair / (4 * SIG * 288 ** 3)
p(f'  Wärmekapazität der Luftsäule {cair/1e6:.2f} MJ/(m² K); Strahlungszeit der Luft C/(4σT³) = {trad/86400:.1f} Erdtage')
p(f'  Umlauf (Jahr) 59,3 min, Sonnenlauf 19,9 min: die Luft sieht nur das Jahresmittel.')
p(f'  Laufzeit Äquator->Pol bei 5 m/s: {math.pi/2*RP/5:.0f} s = {math.pi/2*RP/5/60:.0f} min')
p()

# ---------------------------------------------------------------- 2
p('=== 2. Gefälle der freien Luft ===')
p('  Energiebilanzmodell, P2-Mode: ΔT = ΔQ / (B + 6·C·D/a²), B = Rückstrahlung je K')
for B in (2.0, 5.4):
    for D in (30, 100, 300, 1e3, 3e3, 1e4):
        dT = dQ / (B + 6 * cair * D / RP ** 2)
        p(f'    B={B:3.1f} W/(m²K)  D={D:7.0f} m²/s  ->  ΔT(Äquator-Pol) = {dT:6.2f} K')
Dneed = (dQ / 16 - 2.0) * RP ** 2 / (6 * cair)
p(f'  Für 16 K (Code 0.6.65: 296 -> 280 K) dürfte D nur {Dneed:.0f} m²/s sein (≈ 1 cm/s Mischung über 3 km)')
# selbstkonsistent: Wirbel aus thermischem Wind, D = k·ΔT
f45 = 2 * OMEGA * math.sin(math.radians(45))
Htr = 4000.0
shear = G0 / (f45 * 288) * (1 / (math.pi / 2 * RP)) * Htr   # m/s je K Gefälle
NH = math.sqrt(G0 / 288 * 0.004) * 1100
LD = NH / f45
p(f'  f(45°) = {f45:.2e}/s; thermischer Wind {shear:.2f} m/s je K Gefälle (über {Htr/1000:.0f} km)')
p(f'  Deformationsradius NH/f ≈ {LD:.0f} m (N aus Γ = 2/3 der Adiabate, angenommen); Planetenradius {RP:.0f} m')
for eff in (0.1, 0.3, 1.0):
    k = eff * shear * LD
    a2 = 6 * cair * k / RP ** 2
    dT = (-2.0 + math.sqrt(4.0 + 4 * a2 * dQ)) / (2 * a2)
    p(f'    D = {eff:.1f}·(Wind je K)·L_D·ΔT  ->  ΔT ≈ {dT:.2f} K')
Oa = OMEGA * RP
for dth in (1, 5, 20):
    RoT = G0 * Htr * dth / 288 / Oa ** 2
    phiH = math.degrees(math.sqrt(5 / 3 * RoT)) if RoT < 1.2 else 90
    p(f'  Hadley (Held-Hou): Ωa = {Oa:.0f} m/s, Δθ = {dth:2d} K -> Ro_T = {RoT:5.2f}, Zelle bis ~{min(phiH, 90):.0f}°')
p('  Erde zum Vergleich: Ωa = 465 m/s, Ro_T ~ 0,1, Zelle bis ~30°.')
p()

# ---------------------------------------------------------------- 3
p('=== 3. Gefälle am Boden (Boden-Luft-Kopplung; Austauschzahl 1,5e-3 und Wind 5 m/s angenommen) ===')
rho = PS * MM / (R * 288)
hs = rho * cp_kg(288) * 1.5e-3 * 5
dqdT = 0.622 * 18 / 18 * 0 + (18.015 / (MM * 1000)) * e_sat(288) / PS * L_V / (RV * 288 ** 2)
hl = rho * L_V * 1.5e-3 * 5 * dqdT
hr = 4 * SIG * 288 ** 3
p(f'  Dichte {rho:.2f} kg/m³, ρc_p = {rho*cp_kg(288):.0f} J/(m³K) (Erde 1 200)')
p(f'  fühlbar {hs:.0f}, latent (feucht) {hl:.0f}, Strahlung bis {hr:.1f} W/(m²K)')
for name, h in (('trockener Fels', hs + 0.5 * hr), ('Wald/feucht', hs + hl + 0.5 * hr)):
    p(f'    {name:<15} ΔT_Boden(Äquator-Pol) ≈ {dQ/h:4.1f} K (bei gleichförmiger Luft)')
p('  Meer: Gezeitenströme 4 m/s, 10-min-Takt -> Hub ~400 m, Mischung ~10³ m²/s, 86 m Wasser: ΔT ≈ 0')
p()

# ---------------------------------------------------------------- 4
p('=== 4. Grau gerechnetes Strahlungs-Konvektions-Gleichgewicht (echte Adiabate) ===')


def troposphere(Trc, prc, ps, n_steps=400):
    """T(p) entlang der Adiabate von prc bis ps, mit c_p(T)."""
    lnp = [math.log(prc) + (math.log(ps) - math.log(prc)) * i / n_steps for i in range(n_steps + 1)]
    T = [Trc]
    for i in range(n_steps):
        dl = lnp[i + 1] - lnp[i]
        t = T[-1]
        k1 = R / cp_mol(t) * t
        k2 = R / cp_mol(t + 0.5 * dl * k1) * (t + 0.5 * dl * k1)
        T.append(t + dl * k2)
    return [math.exp(x) for x in lnp], T


def rce(tau0, F, n=1, ps=PS):
    """Gibt (Ts, tau_rc, prc, Fc, profile) zurück. Strato: grau im Strahlungsgleichgewicht, Sonne am Boden."""
    def mismatch(trc):
        Trc = ((F / (2 * SIG)) * (1 + D_IR * trc)) ** 0.25
        prc = ps * (trc / tau0) ** (1 / n)
        P, T = troposphere(Trc, prc, ps)
        taus = [tau0 * (x / ps) ** n for x in P]
        U = SIG * T[-1] ** 4
        for i in range(len(P) - 1, 0, -1):
            dt = taus[i] - taus[i - 1]
            B = SIG * (0.5 * (T[i] + T[i - 1])) ** 4
            tr = math.exp(-D_IR * dt)
            U = U * tr + B * (1 - tr)
        return U - F * (1 + D_IR * trc / 2), Trc, prc, P, T, taus
    lo, hi = 1e-9, tau0 * 0.999
    if mismatch(lo)[0] < 0 or mismatch(hi)[0] > 0:
        return None
    for _ in range(80):
        mid = math.sqrt(lo * hi)
        if mismatch(mid)[0] > 0:
            lo = mid
        else:
            hi = mid
    _, Trc, prc, P, T, taus = mismatch(hi)
    Dn = F * D_IR * hi / 2
    Dns = [Dn]
    for i in range(1, len(P)):
        dt = taus[i] - taus[i - 1]
        B = SIG * (0.5 * (T[i] + T[i - 1])) ** 4
        tr = math.exp(-D_IR * dt)
        Dn = Dn * tr + B * (1 - tr)
        Dns.append(Dn)
    U = SIG * T[-1] ** 4
    Us = [0.0] * len(P)
    Us[-1] = U
    for i in range(len(P) - 1, 0, -1):
        dt = taus[i] - taus[i - 1]
        B = SIG * (0.5 * (T[i] + T[i - 1])) ** 4
        tr = math.exp(-D_IR * dt)
        U = U * tr + B * (1 - tr)
        Us[i - 1] = U
    net = [u - d for u, d in zip(Us, Dns)]
    Fc = F - net[-1]
    return T[-1], hi, prc, Fc, (P, T, net)


def height_of(pp, Ts, ps=PS, g0=G0, rp=RP):
    """Höhe des Drucks pp entlang der Adiabate ab Ts, mit g(z)."""
    z, T, pr = 0.0, Ts, ps
    while pr > pp and z < 200 * rp:
        g = g0 * (rp / (rp + z)) ** 2
        dz = 5.0 if z < 2e4 else 50.0
        T = max(T - g / cp_kg(T) * dz, 150.0)
        pr -= pr * MM * g / (R * T) * dz
        z += dz
    return z


def cooling_band(prof, Ts, frac=(0.25, 0.5, 0.75)):
    P, T, net = prof
    tot = net[0] - net[-1]
    res = []
    for f in frac:
        target = net[-1] + f * tot
        for i in range(len(P) - 1, -1, -1):
            if net[i] >= target:
                res.append(height_of(P[i], Ts))
                break
    return res


F0 = (1 - A0) * S0 / 4
p(f'  Absorbiert bei Albedo 0,3: F = {F0:.0f} W/m² (Strahlungstemperatur {(F0/SIG)**0.25:.0f} K)')
p(f'  κ = R/c_p = {R/cp_mol(288):.3f} (Erde 0,286): Bodentemperatur ≈ T_e·(p_s/p_Abstrahlung)^κ wächst kaum mit τ')
p('   n  τ0    T_Boden(A=0,3)  A für 288 K  Fc(288 K)  Fc/F   Tropopause    Kühlung 25/50/75 % unterhalb von')
RES = {}
for n in (1, 2):
    for tau0 in (0.5, 1, 3, 10, 31, 61, 127):
        r = rce(tau0, F0, n)
        if r is None:
            p(f'  {n}  {tau0:5.1f}  keine Troposphäre')
            continue
        Ts = r[0]
        lo, hi = 0.0, 0.95
        for _ in range(50):
            A = 0.5 * (lo + hi)
            rr = rce(tau0, (1 - A) * S0 / 4, n)
            if rr[0] > 288:
                lo = A
            else:
                hi = A
        F = (1 - A) * S0 / 4
        rr = rce(tau0, F, n)
        zt = height_of(rr[2], 288.0)
        band = cooling_band(rr[4], 288.0)
        RES[(n, tau0)] = (A, F, rr[3])
        p(f'  {n} {tau0:5.1f}   {Ts:6.1f} K        {A:5.3f}     {rr[3]:5.0f} W/m²  {rr[3]/F:4.2f}  '
          f'{zt/1000:5.1f} km ({rr[2]/PS*100:5.2f} % p_s)   '
          + ' / '.join(f'{b/1000:.1f}' for b in band) + ' km')
p('  (Höhen mit g ∝ 1/r²; über ~6 km ist das die verdünnte Hülle, die der Code bei 6,35 km abschneidet)')
p()

# ---------------------------------------------------------------- 5
p('=== 5. Regen aus der Energiebilanz ===')
dlnes = L_V / (RV * 288 ** 2)
qs = 18.015 / (MM * 1000) * e_sat(288) / PS
gam_p = cp_kg(288) / L_V
dq = qs * dlnes
share_eq = dq / (dq + gam_p)
p(f'  Sättigung bei 288 K: e = {e_sat(288):.0f} Pa = {e_sat(288)/PS*100:.1f} % der Luft (Molenbruch), q = {qs*1000:.2f} g/kg')
p(f'  Wassersäule (Mischungsverhältnis bleibt beim Heben gleich): 100 % -> {PS/G0*qs:.1f} mm, 80 % -> {PS/G0*qs*0.8:.1f} mm  (Plan 14 mm)')
p(f'  Latenter Anteil feuchter Flächen: Δ/(Δ+γ) = {share_eq:.2f} (Erde 0,63); Priestley-Taylor ×1,26 = {1.26*share_eq:.2f} (Erde 0,79)')
Ty = 3.156e7
p('  Regen P = Anteil·Fc/L, in m je Erdjahr (Plan 13.35: 2,7; Erde 1,0):')
for key in ((1, 1), (1, 3), (1, 31), (2, 3), (2, 31)):
    if key in RES:
        A, F, Fc = RES[key]
        for sh in (share_eq, 1.26 * share_eq):
            P = sh * Fc / L_V * Ty / 1000
            W = PS / G0 * qs * 0.8
            p(f'    n={key[0]} τ0={key[1]:3d}  Fc={Fc:4.0f} W/m²  Anteil {sh:.2f}  ->  {P:4.2f} m/a,  '
              f'Verweilzeit des Dampfes {W/(P*1000/365.25):4.1f} Erdtage')
vt = (18.015 / (MM * 1000))
p(f'  Auftrieb: Wasserdampf (18 u) in 222-u-Luft. Gesättigte Luft ist um {e_sat(288)/PS*(1-vt)*100:.1f} % leichter '
  f'-> wirkt wie {288*e_sat(288)/PS*(1-vt):.0f} K Erwärmung (Erde: 1,0 % / 3 K)')
p()

# ---------------------------------------------------------------- 6
p('=== 6. Wo Wolken entstehen und ob Regen ankommt ===')
for rh in (0.8, 1.0):
    z, T, pr = 0.0, 288.0, PS
    w = rh * e_sat(288) / PS
    rows = []
    zsat = None
    while z <= 8000:
        g = G0 * (RP / (RP + z)) ** 2
        S = w * pr / e_sat(T)
        if zsat is None and S >= 1 and z > 0:
            zsat = z
        if int(z) % 1000 == 0:
            rows.append(f'{z/1000:.0f} km {T:5.1f} K S={S:4.2f}')
        T -= g / cp_kg(T) * 5
        pr -= pr * MM * g / (R * T) * 5
        z += 5
    p(f'  Bodenfeuchte {rh*100:.0f} %: ' + ' | '.join(rows))
    p(f'    gehobene Luft wird (über Eis) gesättigt bei: {zsat if zsat else "nicht bis 8 km"} m')
p('  Nötige Abkühlung bei gleichem Druck bis zur Sättigung (Taupunktabstand), Bodenluft 80 %:')
for T in (288.0, 283.0, 278.0):
    e = 0.8 * e_sat(T)
    Td = T
    while e_sat(Td) > e:
        Td -= 0.01
    p(f'    {T:.0f} K: {T-Td:.1f} K')
# Tropfen: Verdunstung beim Fall durch S = 0,7
kc = 0.012     # W/(m K), Wärmeleitfähigkeit des PFC-Gases: Schätzung (C3F8 ~0,013 bei 300 K)
Dv = 3.1e-5    # m²/s, Wasserdampf in PFC bei 0,3 bar: Schätzung aus Luftwert über Masse und Stoßquerschnitt
T = 283.0
rv = e_sat(T) / (RV * T)
Fk = (L_V / (RV * T) - 1) * L_V * 1000 / (kc * T)
Fd = 1000 / (Dv * rv)
Geff = 1 / (Fk + Fd)
p(f'  Tropfen (Schätzwerte: k = {kc} W/mK, D_v = {Dv:.1e} m²/s): G = {Geff:.1e} m²/s, Wärmeleitung bremst {Fk/(Fk+Fd)*100:.0f} %')
rho_a = 1.5
mu = 1.2e-5
for r in (0.05e-3, 0.2e-3, 0.5e-3, 1.0e-3):
    v = math.sqrt(8 / 3 * r * G0 * 1000 / (0.6 * rho_a)) if r > 0.1e-3 else 2 * r * r * G0 * 1000 / (9 * mu)
    Re = 2 * r * v * rho_a / mu
    fv = 0.78 + 0.31 * (0.8 ** (1 / 3)) * math.sqrt(Re)
    t = r * r / (2 * Geff * 0.3 * max(fv, 1))
    p(f'    r = {r*1000:.2f} mm: fällt {v:4.1f} m/s, verdunstet bei S = 0,7 nach {t:6.0f} s = {v*t/1000:5.2f} km Fallweg')
p()

# ---------------------------------------------------------------- 7
p('=== 7. Nebenbefund Salzlauf (gleiche Luft, 3 bar, T_eff 81 K) ===')
Fs = SIG * 81 ** 4
for tau0 in (10, 127, 1e3, 1e4, 1e5):
    r = rce(tau0, Fs, 1, ps=3e5)
    p(f'  τ0 = {tau0:8.0f}: Boden {r[0]:5.1f} K' if r else f'  τ0 = {tau0}: keine Troposphäre')
p(f'  Dampfdruck C4F10 bei 150 K: {CP.PropsSI("P","T",150.0,"Q",0,"n-Perfluorobutane"):.1f} Pa '
  f'(Tripelpunkt 144 K) -> eine 3-bar-PFC-Luft fröre aus')
