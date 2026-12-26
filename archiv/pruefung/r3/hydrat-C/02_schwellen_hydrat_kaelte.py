#!/usr/bin/env python3
"""Fragen 1, 2 und 5: Hydrat-Grenzhoehe z*, Flaechenanteil, Kaeltefalle.

Modell: Luft aus reinem Xe, p(z) = p0 (T/T0)^e, T(z) = T0 - Gamma z, e = g/(Rs Gamma).
Hydrat stabil, wenn p(z) >= P_eq(T(z)).  Xe-Phasen: Kondensation (fluessig) bei p >= Psat_fl(T),
fest bei T <= T_tp und p >= Psub(T).  Alle Rechnungen in ln(), um Ueberlauf zu vermeiden.
"""
import math

R = 8.314462618
M_XE = 0.1313
RS = R / M_XE
GRAV = 9.81
P0 = 1.0e6
TREF = 273.15              # K, Bezug der Hydrat-Gleichgewichtskurve (Schmelzpunkt Wasser)
TC = 289.7
TTP = 161.4
TNBP = 165.0
PNBP = 0.1013e6
PTP = 0.0816e6
DH_VAP = 12.6e3
DH_SUB = 14.9e3


def ln_peq(T, pref, b):
    """Hydrat-Gleichgewicht: ln P_eq = ln P_ref + b (1/T_ref - 1/T), b = dH/R (Gedaechtnis, gering-mittel)."""
    return math.log(pref) + b * (1.0 / TREF - 1.0 / T)


def ln_psat(T):
    return math.log(PNBP) + DH_VAP / R * (1.0 / TNBP - 1.0 / T)


def ln_psub(T):
    return math.log(PTP) + DH_SUB / R * (1.0 / TTP - 1.0 / T)


def T_of(z, T0, G):
    return max(T0 - G * z, 1e-9)


def ln_p(z, T0, G, p0=P0):
    e = GRAV / (RS * G)
    return math.log(p0) + e * math.log(T_of(z, T0, G) / T0)


def bisect(f, a, b, n=200):
    """Nullstelle von f in [a,b]; f(a) und f(b) mit verschiedenem Vorzeichen (oder f(a)<0<=f(b))."""
    fa = f(a)
    for _ in range(n):
        m = 0.5 * (a + b)
        fm = f(m)
        if (fm < 0) == (fa < 0):
            a, fa = m, fm
        else:
            b = m
    return 0.5 * (a + b)


def first_up(g, z0, z1, n=20000):
    """Erstes z, an dem g von <0 auf >=0 springt (Scan, dann Bisektion)."""
    dz = (z1 - z0) / n
    za, ga = z0, g(z0)
    for i in range(1, n + 1):
        zb = z0 + i * dz
        gb = g(zb)
        if ga < 0 <= gb:
            return bisect(g, za, zb)
        za, ga = zb, gb
    return None


def z_hydrat(T0, G, pref, b, p0=P0):
    """Hoehe z*, oberhalb der Hydrat am Landboden stabil ist (ln p - ln P_eq = 0, aufsteigend)."""
    ztop = T0 / G * (1 - 1e-6)
    f = lambda z: ln_p(z, T0, G, p0) - ln_peq(T_of(z, T0, G), pref, b)
    if f(0.0) >= 0:
        return 0.0
    return bisect(f, 0.0, ztop)


def z_kond(T0, G, p0=P0):
    """Erste Hoehe mit fluessigem Xe-Kondensat (TTP < T < TC, p >= Psat_fl)."""
    ztop = T0 / G * (1 - 1e-6)

    def g(z):
        T = T_of(z, T0, G)
        if T <= TTP or T >= TC:
            return -1.0
        return ln_p(z, T0, G, p0) - ln_psat(T)
    return first_up(g, 0.0, ztop)


def z_frost(T0, G, p0=P0):
    """Erste Hoehe mit festem Xe (T <= T_tp, p >= Psub)."""
    ztop = T0 / G * (1 - 1e-6)

    def g(z):
        T = T_of(z, T0, G)
        if T > TTP:
            return -1.0
        return ln_p(z, T0, G, p0) - ln_psub(T)
    return first_up(g, 0.0, ztop)


def max_ratio_fluessig(T0, G, p0=P0, n=4000):
    """Groesstes p/Psat_fl im Bereich TTP<T<TC (<1 = nie gesaettigt)."""
    ztop = T0 / G
    best = 0.0
    for i in range(n + 1):
        z = ztop * i / n
        T = T_of(z, T0, G)
        if TTP < T < TC:
            r = math.exp(ln_p(z, T0, G, p0) - ln_psat(T))
            best = max(best, r)
    return best


def fmt(z):
    return "  --- " if z is None else f"{z/1e3:6.3f}"


def main():
    print("Feste Parameter: P0 = 10 bar, TREF = 273.15 K, Psat_fl/Psub nach 01_stoffdaten_schranken.py")
    print("Trocken: Gamma = 62 K/km. Feucht (Auftrag): Gamma = 35-40 K/km.\n")

    # --- Zentralrechnung ----------------------------------------------------
    print("=== Zentralrechnung (T0 = 312.5 K, P_ref = 0.45 MPa, b = 6000 K) ===")
    for label, G in (("trocken", 0.062), ("feucht 37.5", 0.0375)):
        zs = z_hydrat(312.5, G, 0.45e6, 6000.0)
        z273 = (312.5 - TREF) / G
        print(f"{label:12s}: z* (Hydrat stabil ueber) = {zs/1e3:.3f} km; "
              f"T=273.15 K bei z = {z273/1e3:.3f} km; "
              f"Kond. fluessig = {fmt(z_kond(312.5, G))} km; fest = {fmt(z_frost(312.5, G))} km")

    # --- Parameterraum --------------------------------------------------------
    T0s = (305.0, 312.5, 320.0)
    Gs = {"trocken 62": (0.062,), "feucht 35-40": (0.035, 0.0375, 0.040)}
    prefs = (0.20e6, 0.45e6, 0.80e6)
    bs = (5000.0, 6000.0, 7000.0)

    print("\n=== Parameterraum: z* [km] ueber T0, Gamma, P_ref, b ===")
    print("Gruppe        T0     Gamma   z*min   z*max   (Zentralwert P_ref=0.45, b=6000)")
    zstar_by_group = {}
    for gname, gl in Gs.items():
        for G in gl:
            for T0 in T0s:
                vals = [z_hydrat(T0, G, pr, bb) for pr in prefs for bb in bs]
                zstar_by_group.setdefault(gname, []).extend(vals)
                zc = z_hydrat(T0, G, 0.45e6, 6000.0)
                print(f"{gname:13s} {T0:6.1f} {G*1e3:6.1f}  {min(vals)/1e3:6.3f}  {max(vals)/1e3:6.3f}   {zc/1e3:6.3f}")
    for gname, vals in zstar_by_group.items():
        print(f"Gesamtspanne {gname}: z* = {min(vals)/1e3:.3f} bis {max(vals)/1e3:.3f} km")

    print("\n=== Frage 2: Flaechenanteil der Kugel ueber z*: 0.5 * exp(-z*/hs) ===")
    print("hs [m]   Gruppe        Anteil min  Anteil max  (Anteil bei zentralem z*)")
    for hs in (150.0, 300.0, 600.0):
        for gname, vals in zstar_by_group.items():
            fr = [0.5 * math.exp(-z / hs) for z in vals]
            zc = z_hydrat(312.5, 0.062 if gname.startswith("trocken") else 0.0375, 0.45e6, 6000.0)
            print(f"{hs:6.0f}   {gname:13s} {min(fr)*100:9.2f} %  {max(fr)*100:9.2f} %"
                  f"   ({0.5*math.exp(-zc/hs)*100:6.2f} %)")

    print("\n=== Frage 5: Kaeltefalle (Xe fluessig / fest) ===")
    print("Gruppe        T0     Gamma   z_kond[km]  z_fest[km]   z(T=161.4 K)[km]  max p/Psat_fl")
    for gname, gl in Gs.items():
        for G in gl:
            for T0 in T0s:
                zk = z_kond(T0, G)
                zf = z_frost(T0, G)
                rmax = max_ratio_fluessig(T0, G)
                print(f"{gname:13s} {T0:6.1f} {G*1e3:6.1f}  {fmt(zk)}     {fmt(zf)}     "
                      f"{(T0-TTP)/G/1e3:8.3f}        {rmax:6.3f}")

    print("\nHinweis: 'max p/Psat_fl' < 1 bedeutet: im Bereich TTP<T<TC wird die Luft nie gesaettigt.")


if __name__ == "__main__":
    main()
