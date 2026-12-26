#!/usr/bin/env python3
"""Blinde Zweitpruefung: Xenon-Hydrat an Land, Gleichgewichtsgrenze, Gletscher, Kaeltefalle.
Alle Eingaben sind Setzungen aus dem Auftrag. Stoffdaten aus dem Gedaechtnis sind markiert."""
import math

# ---------- Konstanten ----------
R = 8.314462618            # J/(mol K), exakt (SI)
NA = 6.02214076e23         # 1/mol, exakt (SI)
M_Xe = 0.1313              # kg/mol, Setzung
Rs = R / M_Xe              # J/(kg K), spezifische Gaskonstante Xe
cp = 2.5 * Rs              # J/(kg K), einatomig (cv = 3/2 R, cp = 5/2 R)
g = 9.81                   # m/s^2, Setzung
Rp = 63.5e3                # m, Setzung
A_pl = 4 * math.pi * Rp ** 2
G_real = 6.674e-11         # m^3/(kg s^2), aus dem Gedaechtnis (CODATA)
G_set = 100 * G_real      # Setzung: 100-fach
M_pl = g * Rp ** 2 / G_set # kg, aus g und R
p0 = 1.0                   # MPa, 10 bar, Setzung
a_eq, b_eq = -29.204, 0.10004   # Sugahara 2016, Setzung (ln(p/MPa) = a + b T)
Mw = 18.015e-3             # kg/mol Wasser, aus dem Gedaechtnis
Tc_Xe, pc_Xe = 289.73, 5.84   # K, MPa, Xe kritischer Punkt, aus dem Gedaechtnis (ca.)
T_tp_Xe, p_tp_Xe = 161.40, 0.0817   # K, MPa, Xe-Tripelpunkt, aus dem Gedaechtnis (ca.)
Tnbp_Xe = 165.03           # K, Normalsiedepunkt, aus dem Gedaechtnis (ca.)

out = []
def P(s=""):
    print(s)
    out.append(s)

# ---------- Schranken ----------
P("## Schranken")
Gam_d = g / cp
P(f"Trockene Adiabate aus g/cp: {Gam_d*1e3:.2f} K/km (Setzung 62 K/km: konsistent)")
n_dry = g / (Rs * 0.062)
P(f"Exponent p ~ T^n: dry n = cp/Rs = {cp/Rs:.3f}; mit 62 K/km: {n_dry:.3f}")
for G in (0.035, 0.040):
    P(f"  feucht {G*1e3:.0f} K/km: n = {g/(Rs*G):.3f}")
Hsc_dry = 0.062 * 0  # placeholder
P(f"Skalenhoehe Xe-Gas bei 310 K: RT/(M g) = {R*310/(M_Xe*g):.0f} m")
v_esc = math.sqrt(2 * G_set * M_pl / Rp)
m_Xe = M_Xe / NA
v_th = math.sqrt(3 * 1.380649e-23 * 310 / m_Xe)
P(f"Fluchtgeschwindigkeit {v_esc:.0f} m/s, thermische Geschw. Xe bei 310 K {v_th:.0f} m/s")
lam_J = m_Xe * g * Rp / (1.380649e-23 * 310)
P(f"Jeans-Parameter (m g R/kT) fuer Xe bei 310 K: {lam_J:.1f}  (> ~6 heisst: Atmosphaere haelt)")
P(f"Planetenmasse aus G = 100 G_real: {M_pl:.3e} kg")
P(f"Oberflaeche {A_pl:.3e} m^2 ({A_pl/1e6:.0f} km^2), Landflaeche {0.5*A_pl:.3e} m^2")
m_atm = p0 * 1e6 * A_pl / g
P(f"Xe-Masse der Atmosphaere (10 bar): {m_atm:.3e} kg = {m_atm/1e9:.3e} Mt")
P(f"Gleichgewicht bei 10 bar: T = (ln(1)+29,204)/0,10004 = {(-a_eq)/b_eq:.2f} K")
P(f"Oberflaechentemperatur 305-320 K liegt ueber dieser Gleichgewichtstemperatur: Hydrat am Boden nicht stabil")
P(f"Xe-kritische Temperatur {Tc_Xe} K: Oberflaechenluft (305-320 K) ist ueberkritisch; "
  f"Gleichgewichtsdruck bei 290 K liegt bei {math.exp(a_eq+b_eq*290):.3f} MPa (< Pc {pc_Xe} MPa)")
P(f"Tripelpunkt Xe {T_tp_Xe} K, {p_tp_Xe*10:.2f} bar: Eis erst unter ca. 161 K")
P("")

# ---------- Hydratdichte ----------
Mcell = 46 * 18.015 + 8 * 131.3    # g/mol je sI-Zelle mit 8 Xe
def rho_hyd(a_nm):
    return Mcell / (NA * (a_nm * 1e-7) ** 3)   # g/cm^3
w_Xe = 131.3 / (131.3 + 5.75 * 18.015)
P("## Hydrat")
P(f"Massenanteil Xe im Xe*5,75 H2O: {w_Xe*100:.1f} % (Setzung 56 %: konsistent)")
for a in (1.19, 1.20, 1.21):
    P(f"  sI Gitterkonstante {a} nm: rho = {rho_hyd(a):.3f} g/cm^3")
rho_lo, rho_mid, rho_hi = 1763.0, 1806.0, 1851.0   # kg/m^3 (a = 1.21 / 1.20 / 1.19 nm)
P("")

# ---------- Modell ----------
def n_exp(G):
    return g / (Rs * G)

def f_rel(z, Ts, G):
    # p(z)/p(0) entlang Adiabate mit linearer Temperatur T = Ts - G z
    return (1 - G * z / Ts) ** n_exp(G)

def peq(T):
    return math.exp(a_eq + b_eq * T)   # MPa

def z_star(Ts, G, ps=p0):
    """Hoehe, ab der Hydrat stabil ist: ps f(z) = peq(T(z)). Stabil fuer z > z*."""
    n = n_exp(G)
    def F(z):
        T = Ts - G * z
        return math.log(ps) + n * math.log(T / Ts) - (a_eq + b_eq * T)
    if F(0.0) >= 0:
        return 0.0
    zmax = (Ts - 150.0) / G
    N = 4000
    zprev = 0.0
    for i in range(1, N + 1):
        z = zmax * i / N
        if F(z) >= 0:
            lo, hi = zprev, z
            for _ in range(80):
                m = 0.5 * (lo + hi)
                if F(m) < 0:
                    lo = m
                else:
                    hi = m
            return 0.5 * (lo + hi)
        zprev = z
    return float("nan")

def ps_top(H, z0, Ts, G):
    """Sea-Level-Druck, bei dem die Oberseite der Schicht (z0+H) im Gleichgewicht ist."""
    zt = z0 + H
    Tt = Ts - G * zt
    if Tt <= 1:
        return float("nan")
    return peq(Tt) / f_rel(zt, Ts, G)

def rem(H, F, rho):
    """Druckverlust in MPa, der dem Xe der Schicht entspricht (Schicht ueber Flaeche F der Kugel)."""
    return g * rho * w_Xe * H * F / 1e6

def Phi(H, z0, Ts, G, F, rho):
    return (p0 - ps_top(H, z0, Ts, G)) - rem(H, F, rho)

def H_eq(z0, Ts, G, F, rho):
    # Oberseite nur bis zum Xe-Tripelpunkt (161,4 K): darunter gefriert Xe (Kaeltefalle), Hydratmodell endet
    Hmax = (Ts - T_tp_Xe) / G - z0 - 1.0
    steps = 4000
    Hprev = None
    for i in range(1, steps + 1):
        H = Hmax * i / steps
        v = Phi(H, z0, Ts, G, F, rho)
        if Hprev is not None and Phi(Hprev, z0, Ts, G, F, rho) > 0 and v <= 0:
            lo, hi = Hprev, H
            for _ in range(80):
                m = 0.5 * (lo + hi)
                if Phi(m, z0, Ts, G, F, rho) > 0:
                    lo = m
                else:
                    hi = m
            return 0.5 * (lo + hi)
        Hprev = H
    return float("nan")

Ts_list = (305.0, 312.5, 320.0)
G_list = {"trocken 62 K/km": 0.062, "feucht 35 K/km": 0.035, "feucht 40 K/km": 0.040}
hs_list = (150.0, 300.0, 600.0)

# ---------- Frage 1 und 2 ----------
P("## Frage 1 und 2: Hydratgrenze z* und Landanteil oberhalb")
P("Stabil (Hydrat moeglich) fuer z > z*: p(z)/peq(T(z)) waechst mit z.")
zs_table = {}
for name, G in G_list.items():
    for Ts in Ts_list:
        zs = z_star(Ts, G)
        zs_table[(name, Ts)] = zs
        Tz = Ts - G * zs
        P(f"  {name:16s} Ts={Ts:5.1f} K: z* = {zs:7.1f} m (T(z*) = {Tz:6.2f} K, p = {p0*f_rel(zs,Ts,G)*10:.3f} bar)")
P("")
P("Landanteil der Kugeloberflaeche oberhalb z*: 0,5 exp(-z*/hs)")
for name in G_list:
    for Ts in Ts_list:
        zs = zs_table[(name, Ts)]
        vals = [0.5 * math.exp(-zs / hs) for hs in hs_list]
        P(f"  {name:16s} Ts={Ts:5.1f} z*={zs:6.0f} m: hs=150: {vals[0]*100:6.2f} %  hs=300: {vals[1]*100:6.2f} %  hs=600: {vals[2]*100:6.2f} %")
P("")

# ---------- Frage 3 und 4 ----------
P("## Frage 3 und 4: Gletscherschicht, Gleichgewichtsdicke, Restdruck, Xe-Menge")
P("Modell: Schicht uniform ueber dem Land oberhalb z0 (= z*), Flaechenanteil F = 0,5 exp(-z0/hs).")
P("Oberseite z0+H im Gleichgewicht: ps' = peq(T(z0+H)) / f(z0+H).")
P("Massenbilanz: Druckverlust p0 - ps' = g rho w H F.  Gleichgewichtsdicke H* = Nullstelle.")
P("")
results = {}
for name, G in G_list.items():
    for Ts in Ts_list:
        z0 = zs_table[(name, Ts)]
        for hs in hs_list:
            F = 0.5 * math.exp(-z0 / hs)
            Hs = H_eq(z0, Ts, G, F, rho_mid)
            if Hs == Hs:
                psr = ps_top(Hs, z0, Ts, G)
                dp = p0 - psr
                Xe_kg = dp * 1e6 / g * A_pl
                V_km3 = Hs * F * A_pl / 1e9
                results[(name, Ts, hs)] = (z0, F, Hs, psr, dp, Xe_kg, V_km3)
                P(f"  {name:16s} Ts={Ts:5.1f} hs={hs:4.0f}: z0={z0:6.1f} m F={F*100:5.2f} %  "
                  f"H*={Hs:7.1f} m  ps'={psr*10:7.4f} bar  Verlust={dp/p0*100:6.2f} %  "
                  f"Xe={Xe_kg:.3e} kg  Hydrat={V_km3:9.1f} km^3")
            else:
                P(f"  {name:16s} Ts={Ts:5.1f} hs={hs:4.0f}: z0={z0:6.1f} m F={F*100:5.2f} %  kein Gleichgewicht (Phi > 0 bis Grenze)")
P("")
P("Gleichgewicht nur mit Oberseite oberhalb 161,4 K; sonst Kaeltefalle (Frost) statt Hydrat.")
P("Feste Dicken H (100 m, 300 m, 1 km, 2 km) bei Referenz Ts=312,5 K, hs=300 m:")
for name, G in G_list.items():
    Ts = 312.5
    z0 = zs_table[(name, Ts)]
    F = 0.5 * math.exp(-z0 / 300.0)
    for H in (100.0, 300.0, 1000.0, 2000.0):
        zt = z0 + H
        if Ts - G * zt <= 1:
            P(f"  {name:16s} H={H:6.0f} m: Oberseite jenseits T=0")
            continue
        psr = ps_top(H, z0, Ts, G)
        dp = p0 - psr
        Freq = dp * 1e6 / (g * rho_mid * w_Xe * H) if dp > 0 else float("nan")
        P(f"  {name:16s} H={H:6.0f} m: ps'={psr*10:8.4f} bar (Oberseite T={Ts-G*zt:6.2f} K, p_top={psr*f_rel(zt,Ts,G)*10:8.4f} bar), "
          f"Verlust {dp/p0*100:6.2f} %, Bilanz verlangt F = {Freq*100:7.2f} % (vorhanden {F*100:5.2f} %)")
P("")
P("Dichte-Spanne (trocken, Ts=312,5 K, hs=300 m): H* fuer rho 1763 / 1806 / 1851 kg/m^3")
z0 = zs_table[("trocken 62 K/km", 312.5)]
for rho in (rho_lo, rho_mid, rho_hi):
    F = 0.5 * math.exp(-z0 / 300.0)
    Hs = H_eq(z0, 312.5, 0.062, F, rho)
    P(f"  rho={rho:6.0f}: H*={Hs:7.1f} m, ps'={ps_top(Hs,z0,312.5,0.062)*10:.4f} bar")
P("")

# ---------- Frage 5 ----------
P("## Frage 5: Kaeltefalle (Xe ohne Hydrat)")
P("Dampfdruck Xe grob: p_vap(T) = exp(9,438 - 1556/T) bar (Naeherung aus Tripelpunkt und kritischem Punkt).")
def T_cond(p_bar):
    return 1556.0 / (9.438 - math.log(p_bar))
P("Kondensation (fluessig) bei T = T_cond(p):  1 bar: "
  f"{T_cond(1.0):.1f} K, 5 bar: {T_cond(5.0):.1f} K, 10 bar: {T_cond(10.0):.1f} K")
P("Festes Xe (Frost) unter etwa 161-163 K, unabhaengig von p im Bereich 1-10 bar.")
for name, G in G_list.items():
    for Ts in (305.0, 320.0):
        n = n_exp(G)
        # Hoehe, bei der T(z) = T_cond(p(z)) (fluessig) und T = 162 K (fest)
        # Fest: p >= p_tp -> fluessig bei T_cond(p), fest bei T_tp (161,4 K).
        # p < p_tp -> direkt fest (Frostpunkt der Sublimationskurve, dH_sub ~ 14,9 kJ/mol aus dem Gedaechtnis).
        dH_sub = 14900.0
        def T_frost_solid(p_bar):
            ptp = p_tp_Xe * 10.0
            if p_bar >= ptp:
                return T_tp_Xe
            return 1.0 / (1.0 / T_tp_Xe + (R / dH_sub) * math.log(ptp / p_bar))
        zl = None
        zsol = None
        N = 20000
        for i in range(N + 1):
            z = (Ts - 150.0) / G * i / N
            T = Ts - G * z
            p_bar = 10.0 * f_rel(z, Ts, G)
            if zl is None and p_bar >= 10.0 * p_tp_Xe and T <= T_cond(p_bar):
                zl = z
            if T <= T_frost_solid(p_bar):
                zsol = z
                break
        zl_s = f"{zl:7.0f}" if zl is not None else "    -- "
        zs_s = f"{zsol:7.0f}" if zsol is not None else "    -- "
        P(f"  {name:16s} Ts={Ts:5.1f}: fluessig ab z = {zl_s} m, fest ab z = {zs_s} m (jeweils ohne Hydrat, Druck aus Adiabate mit 10 bar am Boden)")
P("Hydrat-Grenze z* liegt weit unter der Kondensation (Hydrat ~290 K, Kondensation ~210-230 K).")
P("")

# ---------- Frage 6 ----------
P("## Frage 6: Obergrenze der Landhoehe (hs) bei erlaubtem Druckverlust")
P("Kriterium: Druckverlust durch Hydrat hoechstens eps; hs_max = groesste Hoehenskala mit Verlust <= eps.")
for name, G in G_list.items():
    for Ts in (312.5,):
        z0 = zs_table[(name, Ts)]
        for eps in (0.01, 0.10, 0.50):
            def loss(hs):
                F = 0.5 * math.exp(-z0 / hs)
                Hs = H_eq(z0, Ts, G, F, rho_mid)
                if Hs != Hs:
                    return float("nan")
                return (p0 - ps_top(Hs, z0, Ts, G)) / p0
            lo, hi = 20.0, 3000.0
            llo, lhi = loss(lo), loss(hi)
            if llo != llo or lhi != lhi:
                P(f"  {name:16s} eps={eps*100:4.0f} %: keine Aussage (kein Gleichgewicht)")
                continue
            if llo > eps:
                P(f"  {name:16s} eps={eps*100:4.0f} %: auch bei hs=20 m schon Verlust {llo*100:.1f} %")
                continue
            if lhi <= eps:
                P(f"  {name:16s} eps={eps*100:4.0f} %: bis hs=3000 m kein Limit (Verlust {lhi*100:.1f} %)")
                continue
            for _ in range(60):
                m = 0.5 * (lo + hi)
                lm = loss(m)
                if lm <= eps:
                    lo = m
                else:
                    hi = m
            P(f"  {name:16s} Ts=312,5 K eps={eps*100:4.0f} %: hs_max = {0.5*(lo+hi):7.1f} m")
P("")

# Ausgabe speichern
import os
here = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(here, "ausgabe.txt"), "w", encoding="utf-8") as fh:
    fh.write("\n".join(out) + "\n")
