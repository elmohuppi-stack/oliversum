"""Aufbau der Luft Grünhafens vom Meer bis nach außen, mit echter Wärmekapazität (O.8) und g ∝ 1/r².

1. Statische Adiabate nach außen: T, p, Skalenhöhe, λ, freie Weglänge.
2. Ist die Luft gebunden? Enthalpie c_p·T gegen Bindung GM/r (Bernoulli-Zahl), Druck im Unendlichen.
3. Bondi-/Schallradius, Parker-Wind, energiebegrenzter Verlust, Lebensdauer der Luft.
4. Was die Luft binden würde (Vergleich Gase, nötige Planetengröße).
Stoffdaten CoolProp wie O.8. Aufruf: env/bin/python aufbau.py
"""
import math
import CoolProp.CoolProp as CP

R = 8.314462618
K = 1.380649e-23
U = 1.66054e-27
G0, RP = 9.81, 6350.0
GM = G0 * RP ** 2
PS, TS = 30000.0, 288.0
SIGMA_COLL = 1.33e-18   # m², Stoßquerschnitt C4F10 (Durchmesser ~0,65 nm) – Schätzung

X = {'O2': 0.15, 'n-Perfluorobutane': 0.85 * 0.64, 'n-Perfluoropentane': 0.85 * 0.36}
MM = sum(v * CP.PropsSI('M', f) for f, v in X.items())
m = MM / 6.02214076e23
_c = {}


def cp_kg(T):
    T = min(max(T, 150.0), 450.0)
    k = round(T)
    if k not in _c:
        _c[k] = sum(v * CP.PropsSI('CP0MOLAR', 'T', float(k), 'P', 100, f) for f, v in X.items()) / MM
    return _c[k]


def H_of(T):
    """Enthalpie relativ zu 150 K, J/kg."""
    h, t = 0.0, 150.0
    while t < T:
        h += cp_kg(t + 0.5) * 1.0
        t += 1.0
    return h - (t - T) * cp_kg(T)


def T_of_H(h):
    lo, hi = 1.0, 450.0
    for _ in range(60):
        mid = 0.5 * (lo + hi)
        if H_of(mid) > h:
            hi = mid
        else:
            lo = mid
    return mid


def pr(*a):
    print(*a)


pr(f'M = {MM*1000:.1f} u, GM = {GM:.3e} m³/s², Bindung an der Oberfläche GM/R = {GM/RP:.3e} J/kg')
pr()
pr('=== 1. Statische Adiabate nach außen (Enthalpie + Lage = const) ===')
hS = H_of(TS)
pr(f'  {"r/R":>5} {"Höhe":>8} {"T":>7} {"p":>10} {"p/p0":>9} {"g":>6} {"H":>8} {"λ lokal":>8} {"Weglänge":>10}')
rows = []
shown = set()
r = RP
lnp = math.log(PS)
T = TS
while r <= 60 * RP:
    h = hS - (GM / RP - GM / r)
    if h <= 0:
        break
    T = T_of_H(h) if h < H_of(449) else T
    p = math.exp(lnp)
    g = GM / r ** 2
    Hs = K * T / (m * g)
    lam = GM * m / (K * T * r)
    n = p / (K * T)
    mfp = 1 / (math.sqrt(2) * n * SIGMA_COLL)
    rows.append((r, T, p, lam))
    hit = [x for x in (1, 1.25, 1.5, 2, 2.5, 3, 3.6, 5, 10, 20, 50) if r / RP >= x and x not in shown]
    if hit:
        shown.update(hit)
        pr(f'  {r/RP:5.2f} {(r-RP)/1000:6.1f} km {T:6.1f}K {p:9.2f}Pa {p/PS:9.2e} {g:6.2f} {Hs/1000:6.2f}km {lam:8.2f} {mfp:9.1e}m')
    dr = 1.0 if r < 3 * RP else 10.0
    # hydrostatisch: dlnp/dr = -m g /(kT)
    lnp -= m * g / (K * T) * dr
    r += dr
Tinf = T_of_H(hS - GM / RP)
pr(f'  Wärmeinhalt am Boden c_p·T = {cp_kg(TS)*TS:.2e} J/kg, davon bis T∞ nutzbar {H_of(TS)-H_of(T_of_H(hS - GM/RP)):.2e}; Bindung GM/R = {GM/RP:.2e} J/kg')
pr(f'  -> eine ruhende Adiabate kühlt bis ins Unendliche nur auf T∞ ≈ {Tinf:.0f} K ab; Druck dort ≈ {math.exp(lnp):.1f} Pa (> 0)')
pr('     Eine Hülle mit Restdruck im Unendlichen kann nicht ruhen: sie strömt ab (Parker 1958).')
pr()

pr('=== 2. Gebunden oder nicht: λ_Boden gegen c_p/k ===')
for name, M_, cpk, T_ in (('Grünhafen-Luft (PFC)', MM * 1000, cp_kg(288) * MM / R, 288),
                         ('Xenon', 131.3, 2.5, 288), ('Xenon', 131.3, 2.5, 170),
                         ('Radon', 222.0, 2.5, 288), ('N2 auf der Erde', 28.0, 3.5, 288)):
    gR = GM / RP if 'Erde' not in name else 6.25e7
    lam = gR * M_ * U / (K * T_)
    pr(f'  {name:<22} {T_:3d} K: λ = {lam:7.1f}, c_p/k = {cpk:5.1f} -> '
       + ('adiabatisch gebunden' if lam > cpk else 'adiabatisch NICHT gebunden'))
need = cp_kg(288) * 288 * 1.0
pr(f'  Für die PFC-Luft müsste GM/R ≥ ~c_p·T = {need:.2e} J/kg sein: {need/(GM/RP):.1f}× heute')
pr(f'    gleiche Dichte (g ∝ R): R ×{math.sqrt(need/(GM/RP)):.2f} = {RP*math.sqrt(need/(GM/RP))/1000:.1f} km, g = {G0*math.sqrt(need/(GM/RP)):.1f} m/s²')
pr(f'    gleiches g (Dichte ∝ 1/R): R ×{need/(GM/RP):.2f} = {RP*need/(GM/RP)/1000:.1f} km, Dichte {5526/(need/(GM/RP)):.0f} kg/m³')
pr()

pr('=== 3. Bondi-Radius, Parker-Wind, Lebensdauer ===')
for T_ in (288, 250, 235, 200, 150):
    c2 = K * T_ / m
    pr(f'  T = {T_} K: isotherme Schallgeschw. {math.sqrt(c2):5.1f} m/s, Bondi-/Schallradius GM/(2c²) = {GM/(2*c2)/1000:5.1f} km = {GM/(2*c2)/RP:4.2f} R')
pr('  Tropopause nach O.9: 10,5–16 km über dem Boden = 2,7–3,5 R  -> sie liegt am Bondi-Radius, nicht weit darunter.')
Matm = PS / G0 * 4 * math.pi * RP ** 2
pr(f'  Masse der Luft: {Matm:.2e} kg')
# Parker isotherm ab Tropopause
for zb, Tb in ((10500, 240), (16000, 235)):
    rb = RP + zb
    # Druck an der Basis aus der statischen Adiabate
    pb = next(p for (rr, TT, p, l) in rows if rr >= rb)
    c2 = K * Tb / m
    rs = GM / (2 * c2)
    lamb = GM / (c2 * rb)
    rhob = pb * m / (K * Tb)
    rhos = rhob * math.exp(1.5 - lamb) if rb < rs else rhob
    Md = 4 * math.pi * rs ** 2 * rhos * math.sqrt(c2)
    pr(f'  Parker isotherm ab {zb/1000:.1f} km ({Tb} K, {pb:.0f} Pa, λ_Basis {lamb:.2f}): {Md:.1e} kg/s -> Luft weg in {Matm/Md:.0f} s')
Pabs = 390 * 4 * math.pi * RP ** 2
pr(f'  Energiegrenze: absorbierte Sonne gesamt {Pabs:.2e} W; Heben kostet GM/R = {GM/RP:.2e} J/kg')
for eta in (1, 0.1, 0.01, 1e-3, 1e-4):
    Md = eta * Pabs / (GM / RP)
    t = Matm / Md
    pr(f'    Anteil {eta:7.0e} der Sonne treibt den Wind: {Md:.1e} kg/s -> Luft weg in {t/86400:10.1f} Erdtagen = {t/3.156e7:9.2f} Erdjahren')
pr('  Vergleich Vulkane der Erde: ~10⁴ kg/s Gas (CO2+H2O, Größenordnung)')
# wo die Strömung stoßfrei wird
for Md in (4e6, 4e4, 4e2):
    v = 2 * math.sqrt(K * 235 / m)
    rex = math.sqrt(2) * SIGMA_COLL * Md / (4 * math.pi * v * m)
    pr(f'  Ṁ = {Md:.0e} kg/s: Gas wird stoßfrei erst bei r ≈ {rex/1000:.3g} km  (Hill-Radius Grünhafens 34,8 km)')
pr()
pr('=== 4. Plan 13.12 Punkt 7: „Exobase bei 24 km = 3,8 R“ ===')
r24 = next((rr, TT, p) for (rr, TT, p, l) in rows if rr >= 24000 + RP * 0 and rr >= 24000)
rr, TT, p = r24
n = p / (K * TT)
g = GM / rr ** 2
Hs = K * TT / (m * g)
pr(f'  bei r = {rr/1000:.1f} km (statische Adiabate): {TT:.0f} K, {p:.1f} Pa, freie Weglänge {1/(math.sqrt(2)*n*SIGMA_COLL):.1e} m gegen Skalenhöhe {Hs/1000:.0f} km -> dicht, keine Exobase')
