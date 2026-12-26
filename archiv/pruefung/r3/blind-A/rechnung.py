#!/usr/bin/env python3
"""Rechnung fuer das ausgedachte Universum (blind-A).
Alle Eingaben sind Setzungen. Stoffdaten: CODATA-Standardwerte bzw. 'aus dem Gedaechtnis'
(im Text markiert). Ausgabe nach stdout und nach ausgabe.txt im selben Ordner.
"""
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
out_lines = []


def P(*args):
    s = " ".join(str(x) for x in args)
    print(s)
    out_lines.append(s)


# ---------------- Konstanten (CODATA 2018 Standardwerte)
h = 6.62607015e-34      # J s
c = 2.99792458e8        # m/s
kB = 1.380649e-23       # J/K
sig = 5.670374e-8       # W/(m^2 K^4)
NA = 6.02214076e23      # 1/mol
eV = 1.602176634e-19    # J

# ---------------- Eingaben (Setzungen)
Ts = 5500.0             # K, Schwarzer Strahler
Rs = 15.7e6             # m
Ms = 1.77e25            # kg
Ls = 1.6e23             # W
a = 2.41e9              # m, Bahnradius (kreisfoermig)
G_real = 6.674e-11
G_f = 100 * G_real      # Setzung: G 100-mal groesser
Rp = 63.5e3             # m, Planetenradius
g0 = 9.81               # m/s^2
GM_p = g0 * Rp ** 2     # G*M des Planeten (unabhaengig von G-Wert)
Mp = GM_p / G_f         # Planetenmasse bei Setzung G
eta = 0.4               # Wirkungsgrad Strahlung -> Waerme
F6 = 4e-4               # W/m^2, Schranke F6 (Licht < 145 nm, Mittel)
p0 = 1.0e6              # Pa (10 bar)
T0 = 312.0              # K Boden (Mitte von 305-320)
x_Xe = 0.99
x_O2 = 0.01
Mmol = x_Xe * 131.29 + x_O2 * 31.998   # g/mol (Standard-Atomgewichte, aus dem Gedaechtnis)
m_gas = Mmol * 1e-3 / NA                # kg pro Teilchen
Tcol = 270.0            # K, Zieltemperatur Exobase (Spannenmitte fuer Profil)

# ---------------- Schranken
P("=== SCHRANKEN ===")
L_bb = 4 * math.pi * Rs ** 2 * sig * Ts ** 4
P(f"[S1] Leuchtkraft aus R, T (Stefan): {L_bb:.4e} W; gesetzt {Ls:.3e} W; Abweichung {100*(L_bb/Ls-1):+.2f} %")
n_orb = math.sqrt(G_f * Ms / a ** 3)
P_orb = 2 * math.pi / n_orb
P(f"[S2] Umlaufzeit Planet (G_f, Stern-Masse): {P_orb:.4e} s = {P_orb/86400:.2f} d (bei realem G: {P_orb*10:.3e} s = {P_orb*10/86400:.1f} d)")
P(f"[S3] Planetenmasse aus g und R (G_f): {Mp:.4e} kg (realer G: {GM_p/G_real:.4e} kg)")
tKH = G_f * Ms ** 2 / (Rs * Ls)
P(f"[S4] Kelvin-Helmholtz-Zeit G M^2/(R L): G_f: {tKH:.3e} s = {tKH/3.156e7:.3e} a; mit realem G: {tKH/3.156e7/100:.3e} a")
P("     Masse 1,77e25 kg liegt weit unter der Wasserstoff-Brennschwelle (~1,6e29 kg) -> keine Kernenergie;")
P("     die Leuchtkraft braucht eine ungenannte Quelle, sonst ist L nicht ueber Jahrtausende haltbar.")
P(f"     Eigenzeitskala Gezeit/Rotation: Tag 4-6 h, Bahn {P_orb/86400:.1f} d -> Strahlung als stationaer behandelbar.")

# Fluchtparameter (Jeans) am Planeten
v_esc = math.sqrt(2 * GM_p / Rp)
m_Xe = 131.29e-3 / NA
lam_J_surface = GM_p * m_Xe / (kB * Tcol * Rp)
P(f"[S5] Fluchtgeschwindigkeit Oberflaeche {v_esc:.0f} m/s; Jeans-Parameter (Xe, 270 K, an Oberflaeche) = {lam_J_surface:.1f}")

# ---------------- Planck-Integration
def Blam(lam, T):
    x = h * c / (lam * kB * T)
    if x > 700:
        return 0.0
    return 2 * h * c * c / lam ** 5 / math.expm1(x)


def surf_int(l1, l2, T, N=6000):
    """Integral von pi*B_lambda ueber [l1,l2] (W/m^2 an der Oberflaeche), Simpson in ln(lambda)."""
    u1, u2 = math.log(l1), math.log(l2)
    hh = (u2 - u1) / N
    s = 0.0
    for i in range(N + 1):
        lam = math.exp(u1 + i * hh)
        f = math.pi * Blam(lam, T) * lam
        w = 1 if i in (0, N) else (4 if i % 2 else 2)
        s += w * f
    return s * hh / 3


r2a = (Rs / a) ** 2

# Kontrolle: Gesamtintegral gegen sigma T^4
tot = surf_int(10e-9, 1e-3, Ts, N=20000)
P(f"[Kontrolle] Planck-Gesamt (10 nm..1 mm) {tot:.5e} vs sigma T^4 {sig*Ts**4:.5e}, Verhaeltnis {tot/(sig*Ts**4):.5f}")

# ---------------- Frage 1
P("\n=== FRAGE 1: Fluss 130-175 nm am Planeten ===")
res1 = {}
for T in (5200.0, 5500.0, 5800.0):
    F_band = r2a * surf_int(130e-9, 175e-9, T)
    F_below145 = r2a * surf_int(1e-9, 145e-9, T)
    F_145_175 = r2a * surf_int(145e-9, 175e-9, T)
    res1[T] = (F_band, F_below145, F_145_175)
    P(f"T={T:.0f} K: Orbit-Fluss 130-175 nm = {F_band:.4e} W/m^2; Mittel ueber Kugel (/4) = {F_band/4:.4e} W/m^2")
    P(f"         davon <145 nm: Orbit {F_below145:.4e}, Mittel {F_below145/4:.4e} W/m^2; 145-175 nm Mittel {F_145_175/4:.4e} W/m^2")
F_bb_all = r2a * sig * Ts ** 4
P(f"Bolometrisch am Orbit (R/a)^2 sigma T^4 = {F_bb_all:.4e} W/m^2; mit gesetztem L: {Ls/(4*math.pi*a**2):.4e} W/m^2")
Fb_mean = res1[5500.0][0] / 4
P(f"Anteil 130-175 nm am Gesamtfluss (5500 K): {100*res1[5500.0][0]/F_bb_all:.4f} %")

# Schranke F6
F6_bb_mean = res1[5500.0][1] / 4
P(f"\n[S6] Schranke F6: <145 nm mittel <= {F6:.1e} W/m^2")
P(f"     Blackbody 5500 K liefert {F6_bb_mean:.4e} W/m^2 (Mittel) -> Verhaeltnis {F6_bb_mean/F6:.1f}; F6 ist mit dem Schwarzen Strahler NICHT vertraeglich.")
P(f"     (Bei T=5200 K: {res1[5200.0][1]/4/F6:.1f}-fach, bei 5800 K: {res1[5800.0][1]/4/F6:.1f}-fach)")
# Band mit harter F6-Kappung
band_capped_mean = F6 + res1[5500.0][2] / 4
P(f"     Band 130-175 nm mit F6-Kappung (130-145 nm auf {F6:.1e} begrenzt): Mittel {band_capped_mean:.4e} W/m^2")

# Gleichgewichtstemperatur (Kontrolle Energiehaushalt Planet)
S_mean = F_bb_all / 4
T_eq0 = (S_mean / sig) ** 0.25
P(f"\n[S7] Energiehaushalt Planet: Mittel-Einstrahlung bolometrisch {S_mean:.2f} W/m^2")
P(f"     Gleichgewichts-T ohne Albedo, ohne Treibhaus: {T_eq0:.1f} K; gesetzt 305-320 K -> vertraeglich mit Albedo ~0")
for alb in (0.0, 0.2, 0.4):
    P(f"     Albedo {alb:.1f}: T_eq = {T_eq0*(1-alb)**0.25:.1f} K")

# ---------------- Atmosphaere und Profil
n0 = p0 / (kB * T0)
rho0 = n0 * m_gas
cs0 = math.sqrt(5.0 / 3.0 * kB * T0 / m_gas)
B = m_gas * g0 * Rp ** 2 / (kB * Tcol)      # m, Profilparameter (isotherm Tcol)
H0 = kB * Tcol / (m_gas * g0)
P("\n=== ATMOSPHAERE ===")
P(f"Mittlere Molmasse {Mmol:.3f} g/mol; Teilchenmasse {m_gas:.4e} kg")
P(f"n0 (Boden) {n0:.3e} m^-3; rho0 {rho0:.2f} kg/m^3; Schallgeschw. {cs0:.1f} m/s (gamma 5/3)")
P(f"H0 bei 270 K (flach, g0) = {H0:.0f} m; B = m g0 Rp^2/(kT) = {B:.3e} m (Krummlinigkeit: g nimmt mit r^-2 ab)")


def r_of_n(n):
    """Radius r (m) zur Teilchendichte n, isotherm Tcol, Referenz n0 am Boden r=Rp."""
    return 1.0 / (1.0 / Rp - math.log(n0 / n) / B)


def Heff(r):
    """Lokale Skalenhoehe (m) mit g(r)=g0 (Rp/r)^2."""
    return r * r / B


def lam_mfp(n, d=0.43e-9):
    """Mittlere freie Weglaenge (aus dem Gedaechtnis: Xe-Stossdurchmesser ~0,43 nm)."""
    return 1.0 / (math.sqrt(2) * math.pi * d * d * n)


# Exobase: lam = Heff, bisection in log n
def f_exo(n):
    return math.log(lam_mfp(n)) - math.log(Heff(r_of_n(n)))


lo, hi = 1e10, 1e18    # f_exo(lo) > 0, f_exo(hi) < 0
assert f_exo(lo) > 0 and f_exo(hi) < 0, (f_exo(lo), f_exo(hi))
for _ in range(200):
    mid = math.sqrt(lo * hi)
    if f_exo(mid) > 0:
        lo = mid
    else:
        hi = mid
n_exo = math.sqrt(lo * hi)
r_exo = r_of_n(n_exo)
P(f"Exobase (lam=H_eff): n_exo = {n_exo:.3e} m^-3, Radius {r_exo/1e3:.1f} km, Hoehe {(r_exo-Rp)/1e3:.0f} km")
lam_J_exo = GM_p * m_gas / (kB * Tcol * r_exo)
P(f"Jeans-Parameter am Exobase-Radius: {lam_J_exo:.2f}")

# Jeans-Fluchtfluss am Exobase (Standardformel, Stossfreier Bereich)
v_m = math.sqrt(2 * kB * Tcol / m_gas)
phi_J = n_exo * v_m / (2 * math.sqrt(math.pi)) * (1 + lam_J_exo) * math.exp(-lam_J_exo)
M_atm = p0 / g0
t_loss = M_atm / (phi_J * m_gas)
P(f"Jeans-Fluchtfluss {phi_J:.3e} Teilchen/(m^2 s) -> Massenverlust {phi_J*m_gas:.3e} kg/(m^2 s)")
P(f"Verlustzeit der Gesamtluft (Masse {M_atm:.3e} kg/m^2) ~ {t_loss/3.156e7:.2e} a")

# Alle Hoehen zu den Dichten, fuer die Tabelle
P("\nDichte -> Radius/Hoehe (isotherm 270 K):")
for n in (1e16, 1e17, 1e18, 1e19, 6e19):
    r = r_of_n(n)
    P(f"  n={n:.0e}: z={ (r-Rp)/1e3:6.1f} km, H_eff={Heff(r)/1e3:5.2f} km, lam_mfp={lam_mfp(n):.3e} m")

# ---------------- Frage 2: Heizbedarf
P("\n=== FRAGE 2: Heizbedarf fuer Exobase 270 K ===")
hnu15 = h * c / 15e-6                     # J, 15-um-Photon
E_diss = 5.12 * eV                         # O + O -> O2 Bindungsenergie (aus dem Gedaechtnis)
kappa = 0.0057 * (270.0 / 300.0) ** 0.7    # W/(m K), Xe (aus dem Gedaechtnis 5,7 mW/mK bei 300 K)
E_co2 = 667.4                              # cm^-1, Biegemode 01^10 (aus dem Gedaechtnis)
f_c = 2 * math.exp(-E_co2 * 1.4388 / Tcol)  # Boltzmann-Anteil (g=2), Schaetzung
A_cool = 0.67                              # 1/s, Einstein-A 15 um (aus dem Gedaechtnis, +-20 %)
P(f"Kuehlparameter: hnu(15um)={hnu15:.3e} J, f_LTE~{f_c:.4f} (Boltzmann), A={A_cool} 1/s, kappa(270K)={kappa:.4e} W/(m K)")

NC_LIST = (1e18, 1e19, 1e20)              # kritische Dichte CO2-Xe (gering, gesetzt)
DT_LIST = (10.0, 40.0, 70.0)               # K: 270 - T_nat, T_nat 200..260 (gesetzt)
F_SPAN = (0.8, 1.0, 1.2)                   # Faktor auf f_LTE
A_SPAN = (0.54, 0.67, 0.80)
K3_LIST = (1e-45, 1e-44)                   # m^6/s  (= 1e-33 .. 1e-32 cm^6/s, aus dem Gedaechtnis)


def integ_n(func, na, nb, N=3000):
    """Integral von func(n) dn ueber [na,nb], Simpson in ln n."""
    if nb <= na:
        return 0.0
    ua, ub = math.log(na), math.log(nb)
    hh = (ub - ua) / N
    s = 0.0
    for i in range(N + 1):
        n = math.exp(ua + i * hh)
        w = 1 if i in (0, N) else (4 if i % 2 else 2)
        s += w * func(n) * n
    return s * hh / 3


def I_co2_unit(n, nc):
    """Integral dz * n_CO2 * Lambda ohne Faktoren x*A*hnu*f: int Heff(r) n'/(n'+nc) dn'."""
    return integ_n(lambda nn: Heff(r_of_n(nn)) * nn / (nn + nc), n_exo, n)


def I_O_unit(n):
    """int k3 x^2 E Heff n'^2 dn'  ohne k3 x^2 E: int Heff(r) n'^2 dn'."""
    return integ_n(lambda nn: Heff(r_of_n(nn)) * nn * nn, n_exo, n)


def Q_req(n, xco2, xO, k3, nc, Aval, fval, dT):
    r_n = r_of_n(n)
    L_cond = r_exo - r_n
    Qc = kappa * dT / L_cond if L_cond > 0 else 0.0
    Qco2 = xco2 * Aval * hnu15 * fval * I_co2_unit(n, nc)
    QO = k3 * xO ** 2 * E_diss * I_O_unit(n)
    return Qc, Qco2, QO, Qc + Qco2 - QO


def tau_Xe(n, sigXe):
    return sigXe * n * Heff(r_of_n(n))


# Verfuegbare Absorption (BB-Band mittel) und mit F6-Kappung
F_mean_band = res1[5500.0][0] / 4
F_mean_capped = band_capped_mean
SIG_XE = (1e-23, 1e-22, 1e-21)              # m^2, Xe-Absorption 130-175 nm (gering, gesetzt)

P(f"\nVerfuegbare Strahlung (Mittel ueber Kugel): BB-Band {F_mean_band:.4e} W/m^2, F6-gekappt {F_mean_capped:.4e} W/m^2")
P("Verfuegbare absorbierte Heizung oberhalb Dichte n: eta * F * (1 - exp(-tau)), tau = sigma_Xe * n * H_eff")

def avail(n, sigXe, F):
    return eta * F * (1 - math.exp(-tau_Xe(n, sigXe)))


rows = []
NS = (1e16, 1e17, 1e18, 1e19, 6e19)
CASES = [(1e-3, 1e-2), (1e-3, 1e-4), (3e-3, 1e-2), (3e-3, 1e-4)]  # (CO2, O atomar)
table2 = {}
for n in NS:
    for (xco2, xO) in CASES:
        vals = []
        for k3 in K3_LIST:
            for nc in NC_LIST:
                for Aval in A_SPAN:
                    for fs in F_SPAN:
                        for dT in DT_LIST:
                            fval = f_c * fs
                            Qc, Qco2, QO, Q = Q_req(n, xco2, xO, k3, nc, Aval, fval, dT)
                            vals.append(max(Q, 0.0))
        table2[(n, xco2, xO)] = (min(vals), max(vals))
        # Zentralwert
        Qc, Qco2, QO, Qz = Q_req(n, xco2, xO, 1e-45, 1e19, A_cool, f_c, 40.0)
        table2[(n, xco2, xO, "central")] = (Qc, Qco2, QO, Qz)

P("\nHeizbedarf Q_req (W/m^2 in der Atmosphaere, nach Abzug O-Rekombination), Spanne ueber Parameter:")
P("n [m^-3] | CO2 0.1%/O 1% | CO2 0.1%/O 0.01% | CO2 0.3%/O 1% | CO2 0.3%/O 0.01%")
for n in NS:
    cells = []
    for case in CASES:
        lo_, hi_ = table2[(n,) + case]
        cells.append(f"{lo_:.2e} .. {hi_:.2e}")
    P(f"{n:.0e} | " + " | ".join(cells))

P("\nZentralwerte Teilbeitraege (W/m^2): Q_cond, Q_CO2 (n_c=1e19, A=0.67, f_c, dT=40 K), Q_O (k3=1e-45):")
for n in NS:
    for case in CASES:
        Qc, Qco2, QO, Qz = table2[(n,) + case + ("central",)]
        P(f"  n={n:.0e} CO2={case[0]:.0e} O={case[1]:.0e}: Qcond={Qc:.2e} QCO2={Qco2:.2e} QO={QO:.2e} Q={Qz:.2e}")

P("\nVerfuegbar (eta * F * (1-exp(-tau))) und benoetigte absorbierte Strahlung Q/eta (Zentral):")
P("n | sigma_Xe [m^2] | avail BB | avail F6 | Q_req/eta (CO2 0.3%, O 1%, central)")
for n in NS:
    for sx in SIG_XE:
        av_bb = avail(n, sx, F_mean_band)
        av_f6 = avail(n, sx, F_mean_capped)
        Qz = table2[(n, 3e-3, 1e-2, "central")][3]
        P(f"  {n:.0e} | {sx:.0e} | {av_bb:.3e} | {av_f6:.3e} | {Qz/eta:.3e}  (Q_req={Qz:.2e})")

# ---------------- Frage 3: Atomarer Sauerstoff
P("\n=== FRAGE 3: atomarer O (Photolyse Band, Rekombination) ===")
E_mean_ph = h * c / 150e-9
phi_top = F_mean_band / E_mean_ph   # Photonen/(m^2 s), Mittel ueber Kugel
P(f"Photonenfluss Mittel ueber Kugel (130-175 nm): {phi_top:.3e} 1/(m^2 s)")


def J_photolysis(n, sO2, sXe):
    """J = sigma_O2 * phi * exp(-tau_Xe) (Tagesmittel: halbe Tageshaelfte, siehe Simulation)."""
    return sO2 * phi_top * math.exp(-tau_Xe(n, sXe))


def sim_O(n, sO2, sXe, k3, Tmix_d):
    """Box-Modell: y1=[O]/n, y2=[O2]/n; Produktion durch Photolyse (Tagesmittel), Rekombination k3 n^2 y1^2,
    Austausch mit Referenz (x_O2, 0) mit Zeitskala Tmix."""
    K = k3 * n * n                  # 1/s
    Jd = 0.5 * J_photolysis(n, sO2, sXe)
    Tmix = Tmix_d * 86400.0
    Tend = min(max(10 * 86400.0, 6 * Tmix), 3 * 365 * 86400.0)
    dt = 3600.0
    y1, y2 = 0.0, x_O2
    steps = int(Tend / dt)
    for _ in range(steps):
        d2 = (-Jd * y2 + K * y1 * y1 + (x_O2 - y2) / Tmix) * dt
        d1 = (2 * Jd * y2 - 2 * K * y1 * y1 - y1 / Tmix) * dt
        y1 += d1
        y2 += d2
    return y1, y2, Jd, K


P("Frage 3: O-Mischungsverhaeltnis y1 = [O]/n am Ende (Obergrenze laut Setzung 2 x O2 = 2 %)")
P("n | sigma_O2 | sigma_Xe | k3 | Tmix | J_mittel [1/s] | y1 [%] | Tau_rek (Nacht-Test) [h]")
res3 = {}
for n in (1e18, 1e19, 6e19):
    for sO2 in (1e-23, 1e-22):
        for sXe in SIG_XE:
            for k3 in (1e-45, 1e-44):
                for Tmix_d in (1.0, 30.0, 365.0):
                    y1, y2, Jd, K = sim_O(n, sO2, sXe, k3, Tmix_d)
                    tau_rek = 1.0 / (2 * K * max(y1, 1e-30)) / 3600.0
                    res3[(n, sO2, sXe, k3, Tmix_d)] = (y1, Jd, tau_rek)
                    P(f"{n:.0e} | {sO2:.0e} | {sXe:.0e} | {k3:.0e} | {Tmix_d:.0f} d | {Jd*2:.3e} | {100*y1:.4f} | {tau_rek:.3e}")

P("\nDichte-Scan (sigma_O2=1e-22, sigma_Xe=1e-22, k3=1e-45, Tmix=30 d): y1 und Tagesmittel-J")
for n in (1e16, 1e17, 1e18, 1e19, 6e19):
    y1, y2, Jd, K = sim_O(n, 1e-22, 1e-22, 1e-45, 30.0)
    P(f"  n={n:.0e}: J_top-sichtbar exp(-tau)={math.exp(-tau_Xe(n,1e-22)):.3e}, y1={100*y1:.4f} %")

# Naechte: Rekombinationszeit bei y1 = 1 % in Stunden
P("\nRekombinationszeit bei y1=1 % (Stunden): tau = 1/(2 k3 n^2 y1)")
for n in (1e16, 1e18, 1e19, 6e19):
    for k3 in (1e-45, 1e-44):
        tau = 1.0 / (2 * k3 * n * n * 0.01) / 3600.0
        P(f"  n={n:.0e}, k3={k3:.0e}: {tau:.3e} h = {tau/8760:.3e} a")

# ---------------- Frage 4: Wellen
P("\n=== FRAGE 4: Wellen der thermischen Flut ===")
F_ground = {pa: pa ** 2 / (2 * rho0 * cs0) for pa in (12.0, 70.0)}
for pa, F in F_ground.items():
    P(f"Amplitude {pa:.0f} Pa: Energiefluss (akustisch-artig, p^2/(2 rho c)) am Boden = {F:.3e} W/m^2")
# Brunt-Vaisala-Frequenz N^2 = g^2/(c_p T) (adiabatische Schichtung); c_p = 5/2 R/M
cp = 2.5 * 8.314462 / (Mmol * 1e-3)
N_bv = math.sqrt(g0 ** 2 / (cp * T0))
P(f"Brunt-Vaisala-Frequenz (adiabatisch, Xe): N = {N_bv:.3f} 1/s; Tidenfrequenz 2pi/5h = {2*math.pi/(5*3600):.2e} 1/s -> omega << N (Schwerewellen-Regime)")
P("Schwerewellen-Energiefluss ist um Faktor k_z c/omega gegenueber akustisch verschieden: Unsicherheit mindestens Faktor 1-10.")

# Anteil, der oberhalb der Daempfungszone ankommt (Setzung W; gesetzt, nicht gegeben)
F_tr = (0.01, 0.05)
c_w = (0.5, 1.0)
P("Setzung W, Lesart A (Daempfung bei n < 1e18, also in der Oberschicht): Waerme in der Oberschicht = F_ground * (1 - f_tr) * c_w")
for pa, F in F_ground.items():
    lo_ = F * (1 - F_tr[1]) * c_w[0]
    hi_ = F * (1 - F_tr[0]) * c_w[1]
    P(f"  {pa:.0f} Pa: {lo_:.3e} .. {hi_:.3e} W/m^2")
P("Setzung W, Lesart B (Daempfung bei n > 1e18, unterhalb der Oberschicht): durchgelassener Anteil = f_tr * F_ground")
for pa, F in F_ground.items():
    P(f"  {pa:.0f} Pa: {F_tr[0]*F:.3e} .. {F_tr[1]*F:.3e} W/m^2")

# ---------------- Ausgabe speichern
with open(os.path.join(HERE, "ausgabe.txt"), "w", encoding="utf-8") as fh:
    fh.write("\n".join(out_lines) + "\n")
print("\nGeschrieben:", os.path.join(HERE, "ausgabe.txt"))
