#!/usr/bin/env python3
"""Konstanten, Stoffdaten und grobe Schranken (Zweitpruefung Xe-Hydrat).

Quellen stehen am Wert. "Gedaechtnis" = aus dem Gedaechtnis des Pruefers.
"""
import math

# --- Konstanten -------------------------------------------------------------
R = 8.314462618            # J/(mol K), exakt (SI 2019), Quelle: SI-Definition
NA = 6.02214076e23         # 1/mol, exakt (SI 2019)
G_REAL = 6.674e-11         # m^3/(kg s^2), CODATA 2018 (Gedaechtnis, hohe Sicherheit)
G = 100.0 * G_REAL         # Auftrag: 100-fache Gravitationskonstante
RP = 63.5e3                # m, Auftrag
GRAV = 9.81                # m/s^2, Auftrag
A_SPH = 4.0 * math.pi * RP**2
P0 = 1.0e6                 # Pa (10 bar), Auftrag

# --- Xenon ------------------------------------------------------------------
M_XE = 0.1313              # kg/mol, Auftrag (Gedaechtnis: 131.29)
RS = R / M_XE              # J/(kg K)
CP = 2.5 * RS              # J/(kg K), einatomiges Gas (cp = 5/2 R), Standardtheorie
TC_XE = 289.7              # K, kritische Temperatur (Gedaechtnis, hohe Sicherheit)
PC_XE = 5.84e6             # Pa (Gedaechtnis, mittel-hohe Sicherheit)
TTP_XE = 161.4             # K, Tripelpunkt (Gedaechtnis, hohe Sicherheit)
PTP_XE = 0.0816e6          # Pa, Tripelpunkt (Gedaechtnis, hohe Sicherheit)
TNBP_XE = 165.0            # K, Siedepunkt bei 1 atm (Gedaechtnis, hohe Sicherheit)
PNBP_XE = 0.1013e6         # Pa
DH_VAP = 12.6e3            # J/mol, Verdampfungsenthalpie (Gedaechtnis, mittel)
DH_SUB = 14.9e3            # J/mol, Sublimation ~ DH_fus (2.3 kJ) + DH_vap (Gedaechtnis, gering-mittel)

# --- Xe-Hydrat (sI, Xe.5.75 H2O) ---------------------------------------------
M_H2O = 0.0180153          # kg/mol (Gedaechtnis, hohe Sicherheit)
N_H2O = 5.75               # Auftrag
N_H2O_CELL = 46            # sI-Elementarzelle: 46 H2O
N_XE_CELL = 8              # sI-Elementarzelle: 8 Gastplaetze (6 gross, 2 klein)


def main():
    print("=== 1 Planet ===")
    M_planet = GRAV * RP**2 / G
    print(f"Planetenmasse M = g R^2 / G = {M_planet:.3e} kg (mit G = 100 G_real)")
    print(f"Oberflaeche A = {A_SPH:.4e} m^2")
    col = P0 / GRAV
    print(f"Luftsaeule bei 10 bar: {col:.4e} kg/m^2")
    xe_total = col * A_SPH
    print(f"Xe gesamt (gleichmaessig 10 bar auf der Kugel): {xe_total:.4e} kg = {xe_total/1e12:.0f} Gt")

    print("\n=== 2 Adiabaten ===")
    print(f"trocken: g/cp = {GRAV/CP*1e3:.2f} K/km (Auftrag: 62 K/km) -> Schranke erfuellt")
    for Gk in (62.0, 40.0, 37.5, 35.0):
        Gm = Gk * 1e-3
        e = GRAV / (RS * Gm)
        print(f"Gamma = {Gk:5.1f} K/km: Druckexponent e = g/(Rs Gamma) = {e:.3f}; "
              f"T=0 bei z = T0/Gamma = {312.5/Gm/1e3:.2f} km (T0=312.5 K)")
    print("Hinweis: trocken gilt p ~ T^(5/2) (e = cp/Rs = 2.5, exakt fuer einatomiges Gas).")

    print("\nSaettigungs-Lapse (reines Xe, Clapeyron/Emanuel-Form mit q=1), Schranke fuer 'feucht':")
    for L_kg in (80e3, 96e3):
        for T in (190.0, 220.0, 250.0):
            num = GRAV * (1.0 + L_kg / (RS * T))
            den = CP + L_kg**2 / (RS * T**2)
            print(f"  L = {L_kg/1e3:4.0f} kJ/kg, T = {T:5.0f} K: Gamma_sat = {num/den*1e3:5.1f} K/km")
    print("  -> Die Auftragswerte 35-40 K/km liegen oberhalb dieser Saettigungswerte (~20-30 K/km);")
    print("     nach dieser Rechnung ist 'feucht' ab Oberflaeche nicht konsistent (siehe Bericht).")

    print("\n=== 3 Xe-Phasengrenzen (Clausius-Clapeyron aus Tripel-/Siedepunkt) ===")

    def psat_l(T):
        return PNBP_XE * math.exp(DH_VAP / R * (1.0 / TNBP_XE - 1.0 / T))

    def psub(T):
        return PTP_XE * math.exp(DH_SUB / R * (1.0 / TTP_XE - 1.0 / T))

    for T in (150.0, 161.4, 185.0, 200.0, 250.0, 276.0):
        print(f"  T = {T:6.1f} K: Psat_fl = {psat_l(T)/1e6:9.4f} MPa, Psub = {psub(T)/1e6:9.4f} MPa")
    print("  Hinweis: Clausius-Naeherung, Unsicherheit ca. +-20 % (Gedaechtnis).")

    print("\n=== 4 Xe-Hydrat: Dichte und Xe-Anteil ===")
    M_hyd = M_XE + N_H2O * M_H2O
    x_xe = M_XE / M_hyd
    print(f"M(Xe.5.75H2O) = {M_hyd*1e3:.2f} g/mol; Massenanteil Xe = {x_xe:.4f}")
    cell_mass = (N_H2O_CELL * M_H2O + N_XE_CELL * M_XE) / NA
    print("Dichte aus sI-Gitterkonstante a (Gitter aus dem Gedaechtnis, a ca. 11.9-12.4 A, mittel-gering):")
    rho_list = []
    for a_A in (11.9, 12.0, 12.2, 12.4):
        rho = cell_mass / ((a_A * 1e-10) ** 3)
        rho_list.append(rho)
        print(f"  a = {a_A:5.2f} A: rho_hyd = {rho:7.1f} kg/m^3, Xe in Hydrat = {x_xe*rho:7.1f} kg/m^3 "
              f"= {x_xe*rho/1e3:.3f} t/m^3")
    print("  Zentralwert a = 12.0 A: rho_hyd ca. 1806 kg/m^3 (Ergebnis dieser Rechnung, Sicherheit mittel-gering).")
    print(f"  1 km^3 Hydrat enthaelt ca. {x_xe*1806*1e9/1e12:.2f} Gt Xe (bei 1806 kg/m^3).")

    print("\n=== 5 Schranke: Oberflaechen-Gleichgewicht Hydrat am Meer ===")
    pref, b = 0.45e6, 6000.0
    for T in (305.0, 312.5, 320.0):
        peq = pref * math.exp(b * (1.0 / 273.15 - 1.0 / T))
        print(f"  T = {T} K: P_eq(Hydrat, zentral) = {peq/1e6:6.2f} MPa, Luftdruck 10 bar = 1 MPa "
              f"-> Verhaeltnis p/P_eq = {P0/peq:.3f}")
    print("  -> Am Meeresspiegel ist Hydrat nicht stabil (P_eq um Faktor 4-20 hoeher als 1 MPa).")

    print("\n=== 6 Schranke: Entweichen (Jeans-Parameter) ===")
    v_esc = math.sqrt(2.0 * GRAV * RP)
    v_mp = math.sqrt(2.0 * R * 310.0 / M_XE)
    lam = v_esc**2 / v_mp**2
    print(f"v_esc = {v_esc:.0f} m/s, v_mp(Xe, 310 K) = {v_mp:.0f} m/s, Jeans-lambda = {lam:.1f}")
    print("  -> lambda >> 6: Xe wird praktisch gehalten (Entweichen vernachlaessigbar, Gedaechtnis-Formel).")

    print("\n=== 7 Schranke: Hydrat-Kapazitaet gegen Luftmasse ===")
    rho_xe_c = x_xe * 1806.0
    print(f"Xe pro m Hydratschicht je m^2: {rho_xe_c:.0f} kg/m^2 (1 m)")
    print(f"Luftsaeule 10 bar: {col:.3e} kg/m^2 = {col/rho_xe_c:.1f} m Hydrat ueber die ganze Flaeche")
    print(f"1 m Hydrat ueber 50 % der Kugel: {0.5*rho_xe_c/col*100:.2f} % des Xe-Vorrats")
    print(f"Druckverlust je m Hydrat (ganze Kugel): {GRAV*rho_xe_c:.0f} Pa/m = {GRAV*rho_xe_c/P0*100:.2f} % von 10 bar")


if __name__ == "__main__":
    main()
