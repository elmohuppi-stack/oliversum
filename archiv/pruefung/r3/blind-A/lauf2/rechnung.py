#!/usr/bin/env python3
"""Rechnung zum ausgedachten Universum (Setzungen). Nur Standardbibliothek.
Ausgabe nach stdout; Lauf: python3 rechnung.py > ausgabe.txt
"""
import math

# ---------------- Konstanten (SI-exakt; Quelle: SI-Definition 2019) ----------------
kB = 1.380649e-23        # J/K
NA = 6.02214076e23       # 1/mol
hP = 6.62607015e-34      # J s
cL = 2.99792458e8        # m/s
sigSB = 5.670374e-8      # W m^-2 K^-4 (aus SI-Konstanten abgeleitet)

# ---------------- Eingaben (Setzungen) ----------------
T_s, M_s, R_s, L_s = 5500.0, 1.77e25, 15.7e6, 1.6e23
a = 2.41e9
R_p, g_p = 63.5e3, 9.81
G = 100 * 6.674e-11      # Setzung: G = 100 x 6,674e-11
eta = 0.4                # Wirkungsgrad Strahlung -> Waerme in der Oberschicht
T_exo_max = 270.0        # Exobase darf nicht darueber steigen
p0 = 1.0e6               # 10 bar am Boden
xO2 = 0.01               # O2-Mischungsverhaeltnis am Boden
T_surf = 310.0           # Annahme: Mitte von 305-320 K
T_ob = T_exo_max         # Annahme: Oberschicht bei 270 K fuer Skalenhoehen/Kuehlung

# ---------------- Stoffdaten (Quelle je Zeile) ----------------
M_Xe = 131.29e-3 / NA    # kg/Teilchen; Atommasse 131,29 u (IUPAC)
M_O2 = 31.998e-3 / NA    # kg/Teilchen; O2 31,998 u
M_O = 15.999e-3 / NA     # kg/Teilchen; O 15,999 u
m_mix = (1 - xO2) * M_Xe + xO2 * M_O2
gam = 5.0 / 3.0          # Xe einatomig (O2-Anteil vernachlaessigt)
hnu15 = hP * cL / 15e-6  # CO2 nu2-Band, 15 um
hnu63 = hP * cL / 63e-6  # O 3P1-3P2, 63 um
A_nu2 = 0.7              # s^-1 Einstein A des CO2 (01^10 -> 00^00); aus dem Gedaechtnis (Faktor ~1,5)
A63 = 8.9e-5             # s^-1 O 63 um; aus dem Gedaechtnis
E63_K, E0_K = 227.7, 326.6   # K, O-Feinstruktur; aus dem Gedaechtnis
sig_coll = 5e-19         # m^2 Stossquerschnitt Xe-Xe (d ~ 4,1 A); aus dem Gedaechtnis
kappa_Xe = 5.5e-3        # W/(m K) Waermeleitfaehigkeit Xe ~300 K; aus dem Gedaechtnis


def line(s=""):
    print(s)


# ---------------- Schranke: Sterngroessen, Orbit, Planet ----------------
L_sb = 4 * math.pi * R_s**2 * sigSB * T_s**4
S = L_s / (4 * math.pi * a**2)
GM_s = G * M_s
P_orb = 2 * math.pi * math.sqrt(a**3 / GM_s)
GM_p = g_p * R_p**2
M_p = GM_p / G
v_esc = math.sqrt(2 * GM_p / R_p)
line("== Schranken Stern / Orbit / Planet ==")
line(f"L aus Stefan-Boltzmann = {L_sb:.4e} W; Eingabe {L_s:.2e} W; Abweichung {100*(L_sb/L_s-1):+.2f} %")
line(f"Stern-Oberflaechenschwere = {GM_s/R_s**2:.1f} m/s^2")
line(f"Flux am Planeten S = L/(4 pi a^2) = {S:.1f} W/m^2")
line(f"  Mittel ueber Kugel S/4 = {S/4:.1f} W/m^2 ; Tagseitenmittel S/2 = {S/2:.1f} W/m^2")
line(f"Umlaufzeit = {P_orb:.4e} s = {P_orb/86400:.1f} d (mit G*100); mit echtem G: {P_orb*10/86400:.0f} d")
line(f"a/R_Stern = {a/R_s:.0f}")
line(f"Planet: GM_p = g R^2 = {GM_p:.4e} m^3/s^2 ; M_p = {M_p:.3e} kg (mit G*100); v_esc = {v_esc:.0f} m/s")
line(f"Gesamtleistung auf Planetenscheibe pi R^2 S = {math.pi*R_p**2*S:.3e} W")
line()

# ---------------- Planck-Anteile ----------------
def frac_below(lam, T):
    """Anteil der Gesamtleistung eines Schwarzen Strahlers mit Wellenlaenge < lam."""
    x0 = hP * cL / (lam * kB * T)
    s = 0.0
    for n in range(1, 200):
        s += math.exp(-n * x0) * (x0**3 / n + 3 * x0**2 / n**2 + 6 * x0 / n**3 + 6 / n**4)
    return 15 / math.pi**4 * s


def frac_band(l1, l2, T):
    return frac_below(l2, T) - frac_below(l1, T)


# Kontrolle: Gesamtanteil -> 1 fuer x0 -> 0
line("== Planck-Kontrolle ==")
line(f"frac(lam< 1 mm, 5500 K) = {frac_below(1e-3,5500.):.6f} (soll ~1)")
line()

# ---------------- Frage 1 ----------------
line("== Frage 1: Strahlungsfluss 130-175 nm ==")
for T in (5200.0, 5500.0, 5800.0):
    fb = frac_band(130e-9, 175e-9, T)
    line(f"T = {T:.0f} K: Anteil Band = {fb:.4e}; Mittel ueber Kugel und Tag S/4*f = {S/4*fb:.4f} W/m^2"
         f" (Tagseite S/2*f = {S/2*fb:.4f}; subsolar S*f = {S*fb:.4f})")
F_band_mean = S / 4 * frac_band(130e-9, 175e-9, T_s)

# Schranke <145 nm
f145 = frac_below(145e-9, T_s)
F145 = S / 4 * f145
line(f"Schranke <145 nm: Anteil {f145:.4e}; Mittel ueber Kugel {F145:.4e} W/m^2 "
     f"(Eingabe: Heizung <= 4e-4 W/m^2)")
f_abs_max = 4e-4 / (eta * F145)
line(f"  -> Heizung = eta * f_abs * F145 <= 4e-4 verlangt f_abs <= {f_abs_max:.3f} (Anteil absorbiert in der Oberschicht)")
line()


# ---------------- Atmosphaere: Hoehe, Dichte, Exobase, Jeans ----------------
n0 = p0 / (kB * T_surf)
n_inf = n0 * math.exp(-GM_p * m_mix / (kB * T_surf * R_p))   # Dichte im Unendlichen (isotherm 310 K)


def r_of_n(n, T=T_surf):
    """Radius, bei dem Dichte n liegt (isotherme Atmosphaere mit Schwere g0 (R/r)^2)."""
    H0 = kB * T / (m_mix * g_p)
    n0_ = p0 / (kB * T)
    inv = 1 / R_p - math.log(n0_ / n) * H0 / R_p**2
    return 1 / inv if inv > 0 else math.inf


def H_loc(r, T):
    return kB * T / (m_mix * g_p * (R_p / r)**2)


def jeans(m, r, T=T_ob):
    return GM_p * m / (kB * T * r)


def n_of_r(r, T=T_surf):
    """Dichte bei Radius r in der isothermen Atmosphaere (Mapping wie r_of_n)."""
    return n0 * math.exp(-(GM_p * m_mix / (kB * T)) * (1 / R_p - 1 / r))


line("== Atmosphaere und Schranke 'Exobase / Jeans' ==")
line(f"n0 (Boden, 310 K) = {n0:.3e} m^-3 ; H0 = {kB*T_surf/(m_mix*g_p):.0f} m ; rho0 = {p0*m_mix/(kB*T_surf):.1f} kg/m^3")
line(f"Dichte im Unendlichen (isotherm 310 K) n_inf = {n_inf:.2e} m^-3 ; lambda_J(Xe, R, 270 K) = {jeans(M_Xe,R_p):.1f}")
# Lambda-H-Kriterium (mittlere freie Weglaenge = H) wird innerhalb der gebundenen Atmosphaere nicht erreicht:
line(f"sig_coll n H (270 K) bei n=1e13: {sig_coll*1e13*H_loc(r_of_n(1e13),T_ob):.1f} (>1 : noch kollisional)")
# Jeans-Exobase: lambda_J = GM m/(k T r)
for lam_J in (1.0, 6.0):
    r_J = GM_p * M_Xe / (lam_J * kB * T_ob)
    n_J = n_of_r(r_J)
    line(f"Xe-Jeans-Exobase (lambda_J={lam_J:.0f}): r = {r_J/1e3:6.0f} km (Hoehe {(r_J-R_p)/1e3:6.0f} km), n = {n_J:.2e} m^-3, "
         f"lambda_J(O) = {GM_p*M_O/(kB*T_ob*r_J):.2f}")
n_exo = n_of_r(GM_p * M_Xe / (6.0 * kB * T_ob))
r_exo = GM_p * M_Xe / (6.0 * kB * T_ob)
line(f"Verwendete Exobase (lambda_J(Xe)=6): n_exo = {n_exo:.2e} m^-3 bei {(r_exo-R_p)/1e3:.0f} km Hoehe")
line(f"Jeans-Parameter bei r_exo (T=270 K): Xe = {jeans(M_Xe,r_exo):.2f}, O = {jeans(M_O,r_exo):.2f}")
line(f"Hoehen der Teilchendichten (isotherm 310 K): ", )
for n in (1e13, 1e14, 1e16, 1e17, 1e18, 1e19, 6e19):
    r = r_of_n(n)
    line(f"  n = {n:.0e} m^-3 : Hoehe {(r-R_p)/1e3:7.1f} km, H_s(270 K) = {H_loc(r,T_ob)/1e3:6.2f} km")
# Konduktion: Schaetzung
n_ref = 1e18
H_ref = H_loc(r_of_n(n_ref), T_ob)
F_cond = kappa_Xe * 50.0 / H_ref
line(f"Waermeleitung (Schaetzung): Fluss ~ kappa*dT/H = {kappa_Xe:.1e}*50 K/{H_ref:.0f} m = {F_cond:.2e} W/m^2")
# Schranke <145 nm, Heizung <= 4e-4 nach Wirkungsgrad: maximal zulaessiger Xe-Querschnitt
f_abs_max_val = 4e-4 / (eta * F145)
N_above_1e18 = n_ref * H_ref
sXe_max = -math.log(1 - f_abs_max_val) / N_above_1e18
line(f"Schranke <145 nm: Saeule oberhalb n=1e18 = {N_above_1e18:.3e} m^-2 -> sig_Xe(<145 nm) muss <= {sXe_max:.2e} m^2 sein")
line(f"  (sonst wird mehr als {100*f_abs_max_val:.0f} % der <145-nm-Strahlung oberhalb 1e18 absorbiert)")
line()

# ---------------- Frage 2: Obergrenze Heizung ----------------
hnu15_K = hnu15 / (kB * T_ob)
f1 = 3 * math.exp(-E63_K / T_ob) / (5 + 3 * math.exp(-E63_K / T_ob) + math.exp(-E0_K / T_ob))


def cool_parts(n, xc, xO, kXe, kO):
    """Kuehlung pro Volumen [W/m^3] bei 270 K.
    CO2 15 um: Anregung/Quenchen im stationaeren Gleichgewicht, Quenchrate qd (1/s) = kXe*n_Xe + kO*n_O.
    Aufwaerts ku = qd * exp(-h nu/kT) (Detailed Balance)."""
    qd = (kXe * (1 - xO) + kO * xO) * n
    ku = qd * math.exp(-hnu15_K)
    xex = ku / (A_nu2 + qd + ku)
    L_co2 = xc * n * hnu15 * A_nu2 * xex
    L_O = xO * n * A63 * hnu63 * f1
    return L_co2, L_O


def cap(n, xc, xO, kXe, kO):
    Lc, LO = cool_parts(n, xc, xO, kXe, kO)
    return (Lc + LO) * H_loc(r_of_n(n), T_ob)


kXe_grid = (1e-19, 1e-18, 1e-17)   # m^3/s Quenchen durch Xe; geschaetzt, unbekannt
kO_grid = (1e-18, 3e-18, 1e-17)    # m^3/s Quenchen durch O; aus dem Gedaechtnis (~3e-12 cm^3/s)
cases = [(0.001, 0.01), (0.003, 0.01), (0.001, 0.0001), (0.003, 0.0001)]
ns = [1e16, 1e17, 1e18, 1e19, 6e19]

line("== Frage 2: Obergrenze der Heizung H_max(n) [W/m^2, nach Wirkungsgrad] ==")
line(f"hnu15/kT = {hnu15_K:.3f}; Boltzmann-Faktor exp(-h nu/kT) = {math.exp(-hnu15_K):.4f}; f_O63(270 K) = {f1:.3f}")
line("Spalten: CO2 / O  |  Zelle: zentral (kXe=1e-18, kO=3e-18) [Min - Max ueber Gitter]")
header = "n [m^-3]   " + "   ".join(f"CO2 {xc*100:.1f}%/O {xO*100:g}%" for xc, xO in cases)
line(header)
cap_table = {}
for n in ns:
    row = f"{n:.0e}   "
    for xc, xO in cases:
        vals = [cap(n, xc, xO, kx, ko) for kx in kXe_grid for ko in kO_grid]
        central = cap(n, xc, xO, 1e-18, 3e-18)
        cap_table[(n, xc, xO)] = (central, min(vals), max(vals))
        row += f"  {central:.2e} [{min(vals):.1e}-{max(vals):.1e}]"
    line(row)
line()
line("Kuehlung CO2 vs O-Fein-Struktur (zentral, n=1e18, CO2 0,1 %, O 1 %):")
Lc, LO = cool_parts(1e18, 0.001, 0.01, 1e-18, 3e-18)
line(f"  L_CO2 = {Lc:.3e} W/m^3 ; L_O63 = {LO:.3e} W/m^3 ; Verhaeltnis O/CO2 = {LO/Lc:.1e}")
line()

# ---------------- Frage 3: atomarer Sauerstoff ----------------
k3_O2 = 1e-45        # m^6/s, O+O+M -> O2+M (Xe als M); aus dem Gedaechtnis ~1e-33 cm^6/s, Faktor 3
kO3 = 8e-46          # m^6/s, O+O2+M -> O3+M bei 270 K; aus dem Gedaechtnis (~8e-34 cm^6/s)
sig_O2 = 1e-23       # m^2 O2-Absorption 130-145 nm; aus dem Gedaechtnis, Faktor ~10 unsicher
E137 = hP * cL / 137e-9
phi_top = S * frac_band(130e-9, 145e-9, T_s) / E137   # subsolar, Photonen m^-2 s^-1


def O_evol(n, sXe, k3, years, nsteps=20000):
    """Zeitabhaengige lokale Bilanz (ohne Transport), O2-Verarmung beruecksichtigt.
    Tagesmittel der Photolyse ueber die Kugel: J = sig_O2 * phi_top * exp(-tau) / 4.
    O2 + h nu -> 2 O ; 2 O + M -> O2 + M ; O + O2 + M -> O3 + M (O3 als Reservoir)."""
    r = r_of_n(n)
    Ncol = n * H_loc(r, T_ob)
    seff = (1 - xO2) * sXe + xO2 * sig_O2
    tau = seff * Ncol
    J = sig_O2 * phi_top * math.exp(-tau) / 4.0
    nM = n
    X0 = xO2 * n
    nO2, nO, nO3 = X0, 0.0, 0.0
    t_end = years * 3.156e7
    dt = t_end / nsteps
    for _ in range(nsteps):
        rec = k3 * nM * nO * nO          # Rekombinationsereignisse [m^-3 s^-1]
        K = kO3 * nM * nO2 * nO          # Ozonbildung [m^-3 s^-1]
        d_O2 = -J * nO2 + rec - K
        d_O = 2 * J * nO2 - 2 * rec - K
        d_O3 = K
        nO2 += d_O2 * dt
        nO += d_O * dt
        nO3 += d_O3 * dt
        nO = max(nO, 0.0)
        nO2 = max(nO2, 0.0)
    diss = X0 - nO2                              # gespaltenes O2 (Anzahl Dichte)
    surv = nO / (2 * diss) if diss > 0 else float('nan')   # Anteil des Gespaltenen, der als O verbleibt
    t_J = 1 / J if J > 0 else math.inf
    t_rec = 1 / (2 * k3 * nM * 2 * X0)           # Rekombinationszeit bei O = 2 X0 (Vollspaltung)
    return dict(tau=tau, J=J, diss_frac=diss / X0, xO=nO / n, surv=surv, t_J=t_J, t_rec=t_rec, nO3=nO3 / n)


line("== Frage 3: atomarer O (zeitabhaengig, lokal, ohne Transport) ==")
line(f"phi_top (subsolar, 130-145 nm) = {phi_top:.3e} Photonen/(m^2 s); sig_O2 = {sig_O2:.0e} m^2; O2_0 = 1 % von n")
line("Vollspaltung ergibt O = 2 x O2_0 = 2 % (Mischungsverhaeltnis); Setzung 'bis 2 %' ist damit konsistent.")
for sXe in (1e-24, 1e-23, 1e-22):
    for k3 in (3e-46, 1e-45, 3e-45):
        line(f"-- sig_Xe = {sXe:.0e} m^2, k3(O+O+Xe) = {k3:.0e} m^6/s, kO3 = {kO3:.0e} m^6/s")
        for n in ns:
            d1 = O_evol(n, sXe, k3, 1.0)
            d10 = O_evol(n, sXe, k3, 10.0)
            line(f"   n={n:.0e}: tau={d1['tau']:8.2e} J={d1['J']:8.2e}/s t_J={d1['t_J']/86400:9.2e} d "
                 f"t_rec(2%)={d1['t_rec']/3.156e7:9.2e} a | "
                 f"1 a: gespalten {100*d1['diss_frac']:6.2f} %, O-Anteil am Gespaltenen {100*d1['surv']:6.1f} %, "
                 f"xO {100*d1['xO']:6.3f} % | 10 a: gespalten {100*d10['diss_frac']:6.2f} %, "
                 f"O-Anteil {100*d10['surv']:6.1f} %, xO {100*d10['xO']:6.3f} %")
line()

# ---------------- Frage 4: Wellen ----------------
c_s = math.sqrt(gam * kB * T_surf / m_mix)
rho0 = p0 * m_mix / (kB * T_surf)
N_bv = math.sqrt((gam - 1) * g_p**2 / (gam * c_s**2))
H_s0 = kB * T_surf / (m_mix * g_p)
t_ac = 4 * math.pi * H_s0 / c_s
line("== Frage 4: Wellenenergiefluss am Boden ==")
line(f"c_s = {c_s:.1f} m/s ; rho0 = {rho0:.1f} kg/m^3 ; N (Brunt-Vaisala, Boden) = {N_bv:.4f} 1/s "
     f"(Periode {2*math.pi/N_bv:.0f} s)")
line(f"Akustische Grenzperiode 4 pi H/c = {t_ac:.0f} s  << Gezeitenperiode 4-6 h -> Tide ist Schwerewelle, kein Schall")
for s_wn in (1, 2):
    kh = s_wn / R_p
    for T_h in (4.0, 6.0):
        om = 2 * math.pi / (T_h * 3600)
        m_v = kh * math.sqrt(N_bv**2 / om**2 - 1)
        line(f"s={s_wn}, Periode {T_h:.0f} h: k_h={kh:.2e}/m, m={m_v:.2e}/m (lambda_z={2*math.pi/m_v/1e3:.1f} km), "
             f"m*H={m_v*H_s0:.1f}")
        for pp in (12.0, 70.0):
            F_g = pp**2 * kh**2 / (2 * rho0 * om * m_v)    # Schwerewelle, Boussinesq
            line(f"      p'={pp:4.0f} Pa: F_Schwere = {F_g:.3e} W/m^2")
line("Naeherung F = p'^2 k_h /(2 rho N) (unabhaengig von omega):")
for s_wn in (1, 2):
    kh = s_wn / R_p
    for pp in (12.0, 70.0):
        line(f"   s={s_wn}, p'={pp:.0f} Pa: F = {pp**2*kh/(2*rho0*N_bv):.3e} W/m^2")
line("Obere Schranke (falsch fuer Tide, nur Vergleich) akustisch F = p'^2/(2 rho c_s):")
for pp in (12.0, 70.0):
    line(f"   p'={pp:.0f} Pa: F_ac = {pp**2/(2*rho0*c_s):.3e} W/m^2")
line()

# ---------------- Frage 5: Vergleich ----------------
line("== Frage 5: Heizbilanz (global, nach Wirkungsgrad) ==")
H_band_lo = eta * 0.1 * F_band_mean
H_band_hi = eta * 1.0 * F_band_mean
F_w_lo = (12.0**2) * (1 / R_p) ** 2 / (2 * rho0 * (2 * math.pi / (6 * 3600)) * ((1 / R_p) * math.sqrt(N_bv**2 / (2 * math.pi / (6 * 3600))**2 - 1)))
F_w_hi = (70.0**2) * (2 / R_p) ** 2 / (2 * rho0 * (2 * math.pi / (4 * 3600)) * ((2 / R_p) * math.sqrt(N_bv**2 / (2 * math.pi / (4 * 3600))**2 - 1)))
H_wave_lo = 0.5 * F_w_lo
H_wave_hi = 1.0 * F_w_hi
line(f"Band 130-175 nm: H = eta*f_abs*S/4*f = {H_band_lo:.2e} .. {H_band_hi:.2e} W/m^2 (f_abs 0,1..1)")
line(f"Wellen: H = Grossteil*F_Schwere = {H_wave_lo:.2e} .. {H_wave_hi:.2e} W/m^2 (12..70 Pa, Grossteil 0,5..1)")
H_tot_lo = H_band_lo + H_wave_lo
H_tot_hi = H_band_hi + H_wave_hi
line(f"Summe Heizung: {H_tot_lo:.2e} .. {H_tot_hi:.2e} W/m^2")
cap_all = [v for v in cap_table.values()]
line(f"Obergrenzen (alle Zellen): min {min(c[1] for c in cap_all):.2e}, max {max(c[2] for c in cap_all):.2e} W/m^2")
line("Verhaeltnis Heizung/Obergrenze (Summe, zentrale Werte):")
for n in ns:
    row = f"  n={n:.0e}: "
    for xc, xO in cases:
        central = cap_table[(n, xc, xO)][0]
        row += f" {H_tot_lo/central:9.1e}..{H_tot_hi/central:9.1e}"
    line(row)
line()
H_band_c = eta * 0.5 * F_band_mean
coef1 = (1 / R_p) / (2 * rho0 * N_bv)            # F = p'^2 * coef, s=1 (k_h = 1/R)
p_cross = math.sqrt(H_band_c / (0.75 * coef1))
line(f"Zentral: Band (f_abs=0,5) = {H_band_c:.2e} W/m^2; Wellen (s=1, Grossteil 0,75) gleich gross bei p' = {p_cross:.0f} Pa")
line("Groesste Heizquelle: Band 130-175 nm, sofern Wellen unter ~%d Pa bleiben (s=1)" % round(p_cross))
# Fuer die Schranke an Frage 2: Heizung bei n <= 1e18 (Setzung W) gegen Obergrenze
line("Obergrenze bei n<=1e18 (zentral, Max ueber Fallspalten) vs Heizung Wellen allein (12..70 Pa):")
for n in (1e16, 1e17, 1e18):
    mx = max(cap_table[(n, xc, xO)][0] for xc, xO in cases)
    mn = min(cap_table[(n, xc, xO)][0] for xc, xO in cases)
    line(f"  n={n:.0e}: Obergrenze {mn:.1e} .. {mx:.1e} W/m^2 ; Wellen {H_wave_lo:.1e} .. {H_wave_hi:.1e}")
