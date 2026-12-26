#!/usr/bin/env python3
"""Fragen 3, 4 und 6: Luftbudget mit Hydratgletschern, Xe-Menge, Obergrenze der Landhoehe.

Massenbilanz (Kugel, Meer bei z=0 mit p0, Land mit Hoehenverteilung exp(-z/hs)):
  M_Luft = (A/g) * 0.5 * p0 * (1 + I),   I = int phi(z) (1/hs) exp(-z/hs) dz,  phi = p(z)/p0
  Hydrat: M_H = rho_Xe * H * 0.5 A exp(-z*/hs)
  Erhaltung  ->  p_f = p_i - g rho_Xe H exp(-z*(p_f)/hs) / (1 + I)
z*(p) ist die Grenzhoehe (ln p + ln phi - ln P_eq(T) = 0), die vom Restdruck abhaengt.
Die Hydratdicke H ist Eingabe (100 m bis 2 km), nicht aus den Gaben abgeleitet.
"""
import math

R = 8.314462618
M_XE = 0.1313
RS = R / M_XE
GRAV = 9.81
RP = 63.5e3
A_SPH = 4.0 * math.pi * RP**2
P0 = 1.0e6
TREF = 273.15

# Xe-Hydrat (sI, Xe.5.75H2O): Massenanteil und Dichte (siehe 01_ausgabe.txt)
M_H2O = 0.0180153
NA = 6.02214076e23
X_XE = M_XE / (M_XE + 5.75 * M_H2O)
RHO_HYD_A12 = (46 * M_H2O + 8 * M_XE) / NA / ((12.0e-10) ** 3)
RHO_XE = X_XE * RHO_HYD_A12   # kg Xe je m^3 Hydrat, zentral (a = 12.0 A)


def ln_peq(T, pref, b):
    return math.log(pref) + b * (1.0 / TREF - 1.0 / T)


def T_of(z, T0, G):
    return max(T0 - G * z, 1e-9)


def bisect(f, a, b, n=200):
    fa = f(a)
    for _ in range(n):
        m = 0.5 * (a + b)
        fm = f(m)
        if (fm < 0) == (fa < 0):
            a, fa = m, fm
        else:
            b = m
    return 0.5 * (a + b)


def zstar(p, T0, G, pref, b):
    """Grenzhoehe fuer den Luftdruck p am Meer. 0 falls Hydrat schon am Meer stabil ist."""
    e = GRAV / (RS * G)
    ztop = T0 / G * (1 - 1e-6)

    def f(z):
        T = T_of(z, T0, G)
        return math.log(p) + e * math.log(T / T0) - ln_peq(T, pref, b)
    if f(0.0) >= 0:
        return 0.0
    return bisect(f, 0.0, ztop)


def integral_I(T0, G, hs, n=40000):
    e = GRAV / (RS * G)
    ztop = T0 / G
    dz = ztop / n
    s = 0.0
    for i in range(n):
        z = (i + 0.5) * dz
        T = T_of(z, T0, G)
        s += (T / T0) ** e * math.exp(-z / hs) / hs * dz
    return s


def solve_pf(H, hs, T0, G, pref, b, rho_xe=RHO_XE, p_i=P0):
    """Gleichgewichts-Restdruck am Meer p_f und zugehoerige Grenzhoehe."""
    I = integral_I(T0, G, hs)

    def F(p):
        zs = zstar(p, T0, G, pref, b)
        return p - p_i + GRAV * rho_xe * H * math.exp(-zs / hs) / (1.0 + I)
    a = 1e-6 * p_i
    if F(a) > 0:
        # Kein Gleichgewicht mit Restluft: das Hydrat nimmt die gesamte Luft auf.
        return 0.0, zstar(a, T0, G, pref, b), I
    pf = bisect(F, a, p_i)
    zs = zstar(pf, T0, G, pref, b)
    return pf, zs, I


def ausgabe_zeile(label, H, hs, T0, G, pref, b):
    pf, zs, I = solve_pf(H, hs, T0, G, pref, b)
    area_frac = 0.5 * math.exp(-zs / hs)
    V_hyd = H * area_frac * A_SPH            # m^3 Hydrat
    M_xe = V_hyd * RHO_XE                    # kg Xe in Hydrat
    M_atm_total = 0.5 * (1.0 + I) * P0 / GRAV * A_SPH   # kg, Modell-Luftmasse (Meer p0, Land Profil)
    print(f"{label:8s} H={H:6.0f} m hs={hs:4.0f} m T0={T0:5.1f} G={G*1e3:5.2f}  "
          f"p_f={pf/1e5:6.3f} bar (-{(1-pf/P0)*100:5.1f} %), z*={zs/1e3:6.3f} km, "
          f"Flaeche={area_frac*100:6.3f} % der Kugel, V_Hydrat={V_hyd/1e9:9.2f} km^3, "
          f"M_Xe={M_xe/1e12:9.2f} Gt ({M_xe/M_atm_total*100:5.1f} % des Vorrats)")
    return pf


def main():
    print(f"Xe-Massenanteil im Hydrat X = {X_XE:.4f}; rho_Xe(a=12.0 A) = {RHO_XE:.1f} kg/m^3")
    print(f"Xe-Vorrat (10 bar, Kugel) = {P0/GRAV*A_SPH/1e12:.0f} Gt; "
          f"1 km^3 Hydrat = {RHO_XE*1e9/1e12:.3f} Gt Xe\n")

    T0 = 312.5
    pref, b = 0.45e6, 6000.0
    gl = {"trocken": 0.062, "feucht": 0.0375}

    print("=== Frage 3/4: Luftbudget (zentral: T0=312.5 K, P_ref=0.45 MPa, b=6000 K) ===")
    for name, G in gl.items():
        for hs in (150.0, 300.0, 600.0):
            for H in (100.0, 300.0, 1000.0, 2000.0):
                ausgabe_zeile(name, H, hs, T0, G, pref, b)
        print()

    print("=== Empfindlichkeit: Gleichgewichts-Restdruck, trocken, hs=300 m, H=1 km ===")
    G = gl["trocken"]
    for pr, bb in ((0.20e6, 5000.0), (0.45e6, 6000.0), (0.80e6, 7000.0)):
        ausgabe_zeile("trocken", 1000.0, 300.0, T0, G, pr, bb)
    for T0x in (305.0, 320.0):
        ausgabe_zeile("trocken", 1000.0, 300.0, T0x, G, pref, b)
    print()

    print("=== Schwelle: Hydratdicke H, bei der der Restdruck um 10 % faellt ===")
    for name, G in gl.items():
        for hs in (150.0, 300.0, 600.0):
            f = lambda H: solve_pf(H, hs, T0, G, pref, b)[0] - 0.9 * P0
            Hc = bisect(f, 1.0, 1e5, n=60)
            print(f"{name:8s} hs={hs:4.0f} m: H(10 % Druckverlust) = {Hc:8.1f} m")
    print()

    print("=== Frage 6: Landhoehe, bei der der Luftdruck am Land um Delta gefallen ist (ohne Hydrat) ===")
    print("Druckverlust Delta gegenueber Meeresdruck: p(h)/p0 = (1 - h/z_top)^e, z_top = T0/Gamma")
    for name, G in gl.items():
        e = GRAV / (RS * G)
        ztop = T0 / G
        for Delta in (0.10, 0.25, 0.50):
            h = ztop * (1.0 - (1.0 - Delta) ** (1.0 / e))
            print(f"{name:8s} e={e:4.2f} Delta={Delta*100:4.0f} %: h_max = {h/1e3:6.3f} km")
    print("Kaeltefalle (aus 02): trocken 2.06-2.44 km (fluessig/fest), feucht 3.8-4.6 km (fest).")


if __name__ == "__main__":
    main()
