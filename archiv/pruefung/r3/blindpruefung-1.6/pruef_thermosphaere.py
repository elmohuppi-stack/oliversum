#!/usr/bin/env python3
"""Unabhaengige Pruefrechnung: Exobasen-Temperatur einer Xe-Atmosphaere
bei zusaetzlichem Waermeeintrag F_x (Schicht n = 1e18 m^-3).

Modell (1D, stationaer, Kugelgeometrie, Hoehe z ueber Radius Rp):
  dT/dz      = -q/kappa(T),  q = Phi/r^2  (Phi = r^2 q, aufwaerts positiv)
  dPhi/dz    = r^2 (Q(z) - L(T,n,z))
  dln p/dz   = -M g(r)/(R T),  n = p/(k T)
  g(r)       = GM/r^2
Randbedingungen:
  unten  (Tropopause, z_t): T = 190 K, p = p_t (trockene Adiabate von 312 K)
  oben   (Obergrenze z_top, weit ueber Exobase): Phi = 0 (kein Abtransport)
Waermequellen: F_x als Gauss-Schicht um die Stelle n = 1e18 (globales Mittel).
Verluste: CO2 15 um (LTE-Ansatz x NLTE-Faktor eps(k_de) x Thin-Faktor).
Exobase: lambda = H (lambda = 1/(sqrt2 n sigma), H = kT/(m g)).
"""
import numpy as np
from scipy.integrate import solve_bvp
from scipy.optimize import brentq

# ---------- Konstanten (SI) ----------
kB = 1.380649e-23
NA = 6.02214076e23
RG = 8.314462618
h = 6.62607015e-34
c = 2.99792458e8

# ---------- Planet ----------
Rp = 63.5e3                  # m
g0 = 9.81                    # m/s^2
GM = g0 * Rp**2

# ---------- Zusammensetzung (normiert, siehe Bericht) ----------
x_raw = {"Xe": 0.99, "O2": 0.01, "CO2": 0.003}     # Summe 1.003 in Eingabe
M_mol = {"Xe": 131.293e-3, "O2": 32.0e-3, "CO2": 44.01e-3}
s_raw = sum(x_raw.values())
xm = {k: v / s_raw for k, v in x_raw.items()}
M = sum(xm[k] * M_mol[k] for k in xm)          # kg/mol, Mittel
m_part = M / NA                                 # kg/Teilchen (Mittelwert)
x_CO2 = xm["CO2"]
cp_mol = 20.786                                 # J/(mol K), Xe ideal
cp_mass = cp_mol / M_mol["Xe"]                  # J/(kg K), Xe-dominiert
gamma_exp = RG / cp_mol                         # = 0.4 (gamma = 5/3)

# ---------- Oberflaeche und Tropopause ----------
T_s = 312.0
p_s = 10e5
T_tp = 190.0
# trockene Adiabate: dT/dr = -g/cp  ->  analytisch
inv_rt = 1.0 / Rp - (T_s - T_tp) * cp_mass / GM
r_t = 1.0 / inv_rt
z_t = r_t - Rp
p_t = p_s * (T_tp / T_s) ** (1.0 / gamma_exp)

# ---------- Kinetik ----------
A_CO2 = 0.66          # s^-1, 15 um (01^1 0 -> 00^0 0), Spanne +-10 %
E_K = 960.4           # K  (667.4 cm^-1)
nu_b = 667.4          # cm^-1
hnu = h * c / 15e-6   # J, 15 um
sigma_coll = np.pi * (4.1e-10) ** 2   # m^2, Xe-Stossquerschnitt (Viskositaet)
sigma_band_thick = 1e-23              # m^2, bandgemittelt (Spanne 1e-24..1e-22)
kappa300 = 2.5 * 1.5 * 0 + (15.0 / 4.0) * (RG / M_mol["Xe"]) * 2.3e-5  # W/(m K)
kappa_exp = 0.7


def kappa(T):
    return kappa300 * (T / 300.0) ** kappa_exp


def f_upper(T):
    """LTE-Besetzung des 01^1 0-Niveaus (CO2 Grundzustandsbesetzung inkl.)."""
    zb = 1.0 / (1.0 - np.exp(-nu_b * 1.4388 / T)) ** 2
    zs = 1.0 / (1.0 - np.exp(-1388.2 / T))
    za = 1.0 / (1.0 - np.exp(-2349.1 / T))
    Z = zb * zs * za
    return 2.0 * np.exp(-E_K / T) / Z


def eps_nlte(n, T, k_de_cm3):
    """Verhaeltnis Quenchen/Strahlung: eps = x/(1+x), x = k_de n / A."""
    x = k_de_cm3 * (n * 1e-6) / A_CO2
    return x / (1.0 + x)


def L_cool(n, T, k_de_cm3):
    n_CO2 = x_CO2 * n
    H = kB * T / (m_part * GM / (Rp + 0.0) ** 2)  # grob, nur Thin-Faktor
    tau = n_CO2 * H * sigma_band_thick
    # optisch dick (tau>>1): kein netto-Strahlungsverlust pro Volumen in diesem Ansatz
    thin = np.exp(-tau)
    return n_CO2 * A_CO2 * hnu * f_upper(T) * eps_nlte(n, T, k_de_cm3) * thin


def g_of_r(r):
    return GM / r**2


def n_of(lnp, T):
    return np.exp(lnp) / (kB * T)


def lam_mfp(n):
    return 1.0 / (np.sqrt(2.0) * n * sigma_coll)


def scale_height(T, r):
    return kB * T / (m_part * g_of_r(r))


# ---------- Gitter in z (km) ----------
def solve_profile(F, z_d_km, w_km, k_de_cm3, z_top_km, n_nodes=400, guess=None):
    """Loest den BVP fuer F_x (W/m^2, global) mit Schicht bei z_d (km), Breite w (km)."""
    z0_km = z_t / 1000.0
    s_grid = np.linspace(0.0, z_top_km - z0_km, n_nodes)     # km ab Tropopause

    def rr(s):
        return Rp + z_t + s * 1000.0

    def Gauss(s):
        sd = z_d_km - z0_km
        return np.exp(-0.5 * ((s - sd) / w_km) ** 2) / (np.sqrt(2 * np.pi) * w_km)

    def fun(s, y):
        # T nur zur Auswertung begrenzt (Newton-Zwischenschritte koennen T<0 liefern)
        T = np.clip(y[0], 100.0, 5000.0)
        y2, lnp = y[1], y[2]
        r = rr(s)
        n = n_of(lnp, T)
        # Energiequelle: F * Rp^2 * G(z)/r^2  [W/m^3], G in 1/m
        Q = F * Rp**2 * (Gauss(s) / 1000.0) / r**2
        L = L_cool(n, T, k_de_cm3)
        dT = -1000.0 * Rp**2 * y2 / (r**2 * kappa(T))
        dy2 = 1000.0 * (r**2 / Rp**2) * (Q - L)
        dlnp = -1000.0 * M * g_of_r(r) / (RG * T)
        return np.vstack([dT, dy2, dlnp])

    def bc(ya, yb):
        return np.array([ya[0] - T_tp, yb[1], ya[2] - np.log(p_t)])

    if guess is None:
        T_g = T_tp + (T_tp * 0 + 80.0) * (s_grid / s_grid[-1])
        y2_g = F * np.ones_like(s_grid) * (1 - s_grid / s_grid[-1])
        lnp_g = np.log(p_t) - (M * g0 / (RG * T_tp)) * (s_grid * 1000.0)
        y0 = np.vstack([T_g, y2_g, lnp_g])
    else:
        y0 = guess(s_grid)
    sol = solve_bvp(fun, bc, s_grid, y0, tol=1e-6, max_nodes=200000)
    return sol, rr


def exobase(sol, rr):
    s = sol.x
    T = sol.y[0]
    lnp = sol.y[2]
    r = rr(s)
    n = np.exp(lnp) / (kB * T)
    lam = lam_mfp(n)
    H = scale_height(T, r)
    ratio = np.log(lam / H)
    idx = np.where(np.diff(np.sign(ratio)) != 0)[0]
    if len(idx) == 0:
        return np.nan, np.nan
    i = idx[0]
    w = ratio[i] / (ratio[i] - ratio[i + 1])
    z_x = s[i] + w * (s[i + 1] - s[i])
    T_x = T[i] + w * (T[i + 1] - T[i])
    return z_x, T_x


def n_level(sol, rr, n_target):
    s = sol.x
    T = sol.y[0]
    n = np.exp(sol.y[2]) / (kB * T)
    idx = np.where(np.diff(np.sign(np.log(n) - np.log(n_target))) != 0)[0]
    if len(idx) == 0:
        return np.nan
    i = idx[0]
    return (s[i] + (s[i + 1] - s[i]) * (np.log(n_target) - np.log(n[i])) /
            (np.log(n[i + 1]) - np.log(n[i]))) * 1.0


def T_exo_of_F(F, z_d_km, w_km, k_de, z_top_km):
    sol, rr = solve_profile(F, z_d_km, w_km, k_de, z_top_km)
    if not sol.success:
        return np.nan, sol
    z_x, T_x = exobase(sol, rr)
    return T_x, sol


def find_threshold(k_de, w_km=2.0, z_top_km=None, verbose=False):
    """Suche F_x mit T_exo = 270 K. Schicht wird an n=1e18 gesetzt (iteriert)."""
    # erste Naeherung der Schichthoehe: n=1e18 auf Isotherme 190 K
    H190 = kB * 190.0 / (m_part * g0)
    p1e18 = 1e18 * kB * 190.0
    z_d_guess = (-np.log(p1e18 / p_t)) * H190 / 1000.0 + z_t / 1000.0
    z_d_km = z_d_guess
    if z_top_km is None:
        z_top_km = 1.6 * (z_d_km + 12.0)
    results = {}
    F_lo, F_hi = 1e-6, 1e-1

    def f(logF):
        F = 10 ** logF
        Tx, sol = T_exo_of_F(F, z_d_km, w_km, k_de, z_top_km)
        return Tx - 270.0

    for it in range(3):
        try:
            logF = brentq(f, np.log10(F_lo), np.log10(F_hi), xtol=1e-4)
        except ValueError as e:
            return {"error": str(e), "z_d_km": z_d_km}
        F_star = 10 ** logF
        Tx, sol = T_exo_of_F(F_star, z_d_km, w_km, k_de, z_top_km)
        z_1e18 = n_level(sol, lambda s: Rp + z_t + s * 1000.0, 1e18)
        z_x, _ = exobase(sol, lambda s: Rp + z_t + s * 1000.0)
        if verbose:
            print(f"  it{it}: z_d={z_d_km:.2f} km, F*={F_star:.4e}, "
                  f"z_1e18={z_1e18:.2f} km (s-Koordinate), z_exo={z_x:.2f} km")
        z_d_new = z_1e18 + z_t / 1000.0
        if abs(z_d_new - z_d_km) < 0.05:
            z_d_km = z_d_new
            break
        z_d_km = z_d_new
    results.update(F_star=F_star, z_d_km=z_d_km, z_x_km=z_x, z_top_km=z_top_km,
                   converged=sol.success, status=sol.status)
    return results


if __name__ == "__main__":
    # --- 1. Stoffdaten und Tropopause ---
    print("== Stoffdaten ==")
    print(f"M_mix = {M*1e3:.4f} g/mol (normiert, Summe Eingabe = {s_raw:.3f})")
    print(f"c_p,mass(Xe) = {cp_mass:.2f} J/(kg K), R/cp = {gamma_exp:.4f} (gamma=5/3 ok)")
    print(f"Tropopause: r_t = {r_t/1e3:.3f} km, z_t = {z_t/1e3:.3f} km, p_t = {p_t/1e5:.3f} bar")
    print(f"kappa(300K) = {kappa300:.4e} W/(m K), kappa(270K) = {kappa(270.0):.4e}")
    H_surf = kB * T_s / (m_part * g0)
    print(f"H_surface = {H_surf:.1f} m")
    # Xe-Dampfdruck
    Ttr, ptr, Tb, pb = 161.38, 0.816, 165.02, 1.013
    slope = np.log(pb / ptr) / (1 / Ttr - 1 / Tb)
    pvap190 = ptr * np.exp(slope * (1 / Ttr - 1 / 190.0))
    print(f"Xe-Dampfdruck bei 190 K (Clausius-Clapeyron aus Tripel/Siede): {pvap190:.2f} bar")
    print(f"Xe-Partialdruck an Tropopause: {xm['Xe']*p_t/1e5:.2f} bar  -> ungesaettigt: {xm['Xe']*p_t/1e5 < pvap190}")

    # --- 2. Planck-Band ---
    print("\n== Planck 4500 K ==")
    def planck_frac(l1, l2, T=4500.0, N=200000):
        l = np.linspace(l1, l2, N)
        B = 2 * h * c**2 / l**5 / (np.exp(h * c / (l * kB * T)) - 1)
        # Exitanz M = pi * int B_lambda dlambda ; Anteil = M_band / (sigma T^4)
        return np.pi * np.trapezoid(B, l) / (5.670374e-8 * T**4)
    f_130_175 = planck_frac(130e-9, 175e-9)
    f_130_147 = planck_frac(130e-9, 147e-9)
    f_lt145 = planck_frac(1e-9, 145e-9)
    f_lt200 = planck_frac(1e-9, 200e-9)
    print(f"Anteil 130-175 nm an sigma T^4: {f_130_175:.3e}")
    print(f"Anteil 130-147 nm: {f_130_147:.3e}, <145 nm: {f_lt145:.3e}, <200 nm: {f_lt200:.3e}")
    F_total_planet = 0.44 / f_130_175
    print(f"Gesamtstrahlung am Planeten (aus 0.44 W/m^2 bei 130-175 nm): {F_total_planet:.3e} W/m^2")
    print(f"  -> F_130-147 am Planeten = {F_total_planet*f_130_147:.3e} W/m^2 (Fraktion {f_130_147/f_130_175:.3f} von 0.44)")
    L_star = 1.6e23
    R_star = 15.7e6
    T_eff = (L_star / (4 * np.pi * R_star**2 * 5.670374e-8)) ** 0.25
    print(f"Konsistenz: T_eff aus L und R = {T_eff:.0f} K (Eingabe 4500 K) -> Widerspruch in Eingabe")
    d_star = np.sqrt(L_star / (4 * np.pi * F_total_planet))
    print(f"Abstand aus Band-Rechnung: {d_star:.3e} m ({d_star/1.496e11:.2f} AU)")

    # --- 3. Schichthoehe n=1e18 (isotherm 190 K) ---
    print("\n== Schichthoehe n = 1e18 ==")
    H190 = kB * 190.0 / (m_part * g0)
    z_1e18_iso = (np.log(p_t / (1e18 * kB * 190.0)) * H190) / 1000.0
    print(f"Hoehe n=1e18 (isotherm 190K, grob): ~{z_t/1e3 + z_1e18_iso:.1f} km ueber Oberflaeche")

    # --- 4. Analytische Abschaetzung (Thin-Radiation, LTE, eps=1) ---
    print("\n== Analytische Abschaetzung ==")
    n_d = 1e18
    T_b = 270.0
    H_d = kB * T_b / (m_part * GM / (Rp + 3e4) ** 2)
    eps_LTE = 1.0
    col_LTE = x_CO2 * n_d * H_d * A_CO2 * hnu * f_upper(T_b) * eps_LTE
    print(f"f_upper(270 K) = {f_upper(T_b):.4f}, H(270 K, z~30 km) = {H_d:.0f} m")
    print(f"Strahlungskapazitaet Saeule (eps=1, LTE, thin): {col_LTE:.3e} W/m^2")
    for k in [1e-14, 1e-13, 1e-12]:
        xk = k * (n_d * 1e-6) / A_CO2
        ek = xk / (1 + xk)
        print(f"  k_de={k:.0e} cm^3/s: x={xk:.3e}, eps={ek:.3e}, Kapazitaet={col_LTE*ek:.3e} W/m^2")
    # Leitungs-Kapazitaet zum Tropopause-Reservoir
    dT = 80.0
    z_d_guess = (np.log(p_t / (1e18 * kB * 190.0)) * H190) / 1000.0 + z_t / 1000.0
    R_th_int = (Rp + z_d_guess * 1000) ** 2 * (1 / r_t - 1 / (Rp + z_d_guess * 1000))
    Fcond = dT / (R_th_int / kappa(T_b))
    print(f"Leitungsflux bei dT=80 K ueber Pfad r_t..r_d (kappa const): {Fcond:.3e} W/m^2")

    # --- 5. BVP-Rechnung ---
    print("\n== BVP: F_x fuer T_exo = 270 K ==")
    import sys
    k_list = [1e-14, 1e-13, 1e-12]
    w_list = [1.0, 2.0, 4.0]
    for k in k_list:
        for w in w_list:
            res = find_threshold(k, w_km=w)
            if "error" in res:
                print(f"k={k:.0e} w={w}: FEHLER {res['error']}")
            else:
                print(f"k_de={k:.0e} cm^3/s, w={w} km: F_x* = {res['F_star']:.4e} W/m^2, "
                      f"z_d={res['z_d_km']:.2f} km, z_exo={res['z_x_km']:.2f} km, "
                      f"z_top={res['z_top_km']:.1f} km, konvergiert={res['converged']}")
            sys.stdout.flush()
