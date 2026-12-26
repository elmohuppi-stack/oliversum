#!/usr/bin/env python3
"""Lokale Strahlungsbilanz der Heizschicht (n = 1e18 m^-3).

Annahme: Leitung zwischen Schicht und Umgebung ist klein gegen Strahlung
(Abschaetzung unten), also gilt in der Schicht der Dicke Delta:
    F_x = Delta * L(T)  + (Leitungsanteil, klein)
mit L(T) = n_CO2 * A * h nu * f_LTE(T) * eps(k_de, n) * exp(-tau).
Es wird F_x so bestimmt, dass T = 270 K ist.
"""
import numpy as np
from scipy.optimize import brentq

import importlib.util, os
spec = importlib.util.spec_from_file_location(
    "P", os.path.join(os.path.dirname(os.path.abspath(__file__)), "pruef_thermosphaere.py"))
P = importlib.util.module_from_spec(spec)
spec.loader.exec_module(P)

kB, NA, h, c = P.kB, P.NA, P.h, P.c
Rp, GM = P.Rp, P.GM
m_part = P.m_part
x_CO2 = P.x_CO2
A = P.A_CO2
hnu = P.hnu
sigma_b = P.sigma_band_thick

n_d = 1e18
z_d_km = 27.0       # Hoehe der Schicht (Eingabe-Naeherung aus Isotherme 190 K, ~25 km ueber Tropopause+Schicht)
r_d = Rp + z_d_km * 1000.0
g_d = GM / r_d**2


def H_of(T):
    return kB * T / (m_part * GM / r_d**2)


def f_LTE(T):
    return P.f_upper(T)


def eps_k(n, k_cm3):
    x = k_cm3 * (n * 1e-6) / A
    return x / (1 + x)


def L_co2(T, n, k_cm3):
    n_CO2 = x_CO2 * n
    H = H_of(T)
    tau = n_CO2 * H * sigma_b
    return n_CO2 * A * hnu * f_LTE(T) * eps_k(n, k_cm3) * np.exp(-tau)


def L_O63(T, n):
    """Obere Schranke fuer O-63um: x_O <= 0.02 (vollstaendige O2-Photolyse),
    LTE-Besetzung der 3P1-Ebene (E/k = 228 K, g = 3, Gesamt 5+3+1)."""
    x_O = 0.02
    n_O = x_O * n
    E = 228.0
    frac = 3 * np.exp(-E / T) / (5 + 3 * np.exp(-E / T) + np.exp(-326.0 / T))
    A63 = 8.9e-5
    h63 = h * c / 63e-6
    return n_O * A63 * h63 * frac


def T_of_F(F, Delta, k_cm3, include_O=True, Rth=None):
    """Loest F = Delta*(L_CO2 + L_O) fuer T (Bisektion)."""
    def f(T):
        Lt = L_co2(T, n_d, k_cm3)
        if include_O:
            Lt += L_O63(T, n_d)
        return Delta * Lt - F
    # stabiler Ast: aufsteigende Kuehlung bis zum Maximum T_peak
    Tg = np.linspace(120.0, 5000.0, 4000)
    Lg = np.array([Delta * (L_co2(T, n_d, k_cm3) + (L_O63(T, n_d) if include_O else 0.0)) for T in Tg])
    ip = int(np.argmax(Lg))
    if f(Tg[ip]) < 0:
        return np.nan   # keine Gleichgewichtsloesung: Kuehlung kann F nicht abfuehren
    return brentq(f, 120.0, Tg[ip], xtol=1e-6)


def F_crit(Delta, k_cm3, include_O=True):
    return Delta * (L_co2(270.0, n_d, k_cm3) +
                                         (L_O63(270.0, n_d) if include_O else 0.0))


if __name__ == "__main__":
    H270 = H_of(270.0)
    print(f"H(270 K) an der Schicht = {H270:.0f} m, g = {g_d:.3f} m/s^2, z_d = {z_d_km} km")
    print(f"f_LTE(270) = {f_LTE(270.0):.5f}, max f_LTE ueber 120..5000 K = "
          f"{max(f_LTE(T) for T in np.linspace(120, 5000, 4000)):.4f} bei T = "
          f"{np.linspace(120,5000,4000)[np.argmax([f_LTE(T) for T in np.linspace(120,5000,4000)])]:.0f} K")
    print("")
    print("Kapazitaet Delta*L(270K) fuer k_de, Delta:")
    rows = []
    for k in [1e-14, 1e-13, 1e-12]:
        for Dfac in [0.5, 1.0, 2.0]:
            D = Dfac * H270
            Fc_co2 = F_crit(D, k, include_O=False)
            Fc_O = D * L_O63(270.0, n_d)
            rows.append((k, Dfac, D, eps_k(n_d, k), Fc_co2, Fc_O))
            print(f"k_de={k:.0e} cm^3/s  Delta={Dfac:.1f}H={D:6.0f} m  eps={eps_k(n_d,k):.4f}  "
                  f"F_crit(CO2)={Fc_co2:.3e} W/m^2  O63-Beitrag={Fc_O:.2e} W/m^2")
    print("")
    k0 = 1e-13
    D0 = H270
    F0 = F_crit(D0, k0)
    print(f"Zentralwert k=1e-13, Delta=H: F_crit = {F0:.3e} W/m^2")
    # Probe: T(F) fuer Zentralwert
    for F in [1e-5, 1e-4, 3e-4, 7e-4, 1e-3, 3e-3, 2e-2]:
        T = T_of_F(F, D0, k0)
        print(f"  F={F:.1e} W/m^2 -> T_Schicht = {T:.1f} K (nan = keine Gleichgewichtsloesung)")
    # Leitungsanteil relativ zur Strahlung
    dT_path = 80.0
    R_path = 9.7e6  # K m^2/W, Pfad Tropopause..Schicht, kappa const (aus Analyse)
    print(f"\nLeitungskapazitaet bei dT=80 K: {dT_path/R_path:.2e} W/m^2  (Anteil an F_crit: "
          f"{dT_path/R_path/F0*100:.2f} %)")
    # O-Anteil
    print(f"O63-Beitrag bei x_O=0.02 (Obergrenze), Delta=H: {D0*L_O63(270.0,n_d):.2e} W/m^2 "
          f"({D0*L_O63(270.0,n_d)/F0*100:.2f} % von F_crit)")
    # XUV-Basis: 130-147 nm Anteil 0.0205 W/m^2 am Planeten (Schranke aus Planck)
    F_xuv_1 = 0.0205
    Fmax_k = {}
    for k in [1e-14, 1e-13, 1e-12]:
        Tmax = [(T, D0 * L_co2(T, n_d, k)) for T in np.linspace(120, 5000, 3000)]
        Fmax_k[k] = max(v for _, v in Tmax)
        Tm = max(Tmax, key=lambda x: x[1])[0]
        print(f"Maximale Kapazitaet bei k={k:.0e}: {Fmax_k[k]:.3e} W/m^2 (bei T={Tm:.0f} K)")
    print(f"XUV-Basis 130-147 nm (~0.02 W/m^2 am Planeten) vs. Kapazitaet bei k=1e-13: "
          f"{F_xuv_1/F0:.1f}-fach ueber F_crit")
