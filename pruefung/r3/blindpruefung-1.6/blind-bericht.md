# Blinde Pruefrechnung: F_x fuer Exobasen-Temperatur 270 K (Xe-Atmosphaere)

Arbeitsverzeichnis: /tmp/claude-1002/s/240055993415/scratchpad/blind-1.6/
Skripte: pruef_thermosphaere.py (Stoffdaten, Tropopause, Planck, BVP), lokale_bilanz.py (Strahlungsbilanz der Schicht)
Lauf-Protokoll: lauf.txt. Projektdateien wurden nicht gelesen.

## (1) Ergebnis

- Schichtrechnung (Heizschicht bei n = 1e18 m^-3, lokales Strahlungsgleichgewicht, T_Schicht = 270 K):
  **F_x = 6,6e-4 W/m^2** (Zentralwert, k_de = 1e-13 cm^3/s, Schichtdicke Delta = H).
- Spanne: Schichtdicke Delta = 0,5H bis 2H: 3,3e-4 bis 1,3e-3 W/m^2.
  Zusaetzlich Quenching-Rate k_de = 1e-14 bis 1e-12 cm^3/s (nicht belegt): 7e-5 bis 3e-3 W/m^2.
- Gesamtspanne, grob: 1e-4 bis 3e-3 W/m^2.
- **Einschraenkung:** Die Exobasen-Temperatur ist in diesem Modell nie hoeher als die Schichttemperatur
  (ohne Waermequelle oberhalb, Abstrahlung oben, Oberflaechen-Randbedingung Phi = 0 folgt T'' = L/kappa >= 0 mit T' <= 0).
  Der Zentralwert ist daher eine **untere Grenze** fuer das Kriterium "Exobase > 270 K".
  Die volle Loesung (BVP) konvergierte nicht stabil (siehe 3). Die echte Schwelle liegt also wahrscheinlich ueber 6,6e-4 W/m^2.
- **Wichtigster Befund zur Basis:** Die 130-147 nm-Strahlung (0,0205 W/m^2 am Planeten) liegt ueber der maximalen
  stationaeren Strahlungskapazitaet der Schicht (2,9e-3 W/m^2 bei k_de = 1e-13; 1,3e-2 bei 1e-12; 3,3e-4 bei 1e-14).
  Wird dieser Anteil in der Thermosphaere absorbiert, gibt es keine stationaere Loesung: Abfluss, also Versagen des Ansatzes.
  Die Frage "zusaetzlicher" Eintrag setzt also voraus, dass die XUV-Basis oberhalb oder ausserhalb dieser Schicht liegt.
  Das ist nicht spezifiziert.

## (2) Annahmen mit Begruendung

- Stoffwerte: M_mix = 130,04 g/mol (Eingabe-Molenbrueche Summe 1,003, normiert). c_p,mass(Xe) = 158,3 J/(kg K),
  R/c_p = 0,400 (gamma = 5/3, konsistent mit Eingabe).
- Tropopause: trockene Adiabate von 312 K bei 1 bar bis 190 K: Radius 65,53 km (z = 2,03 km), p = 2,89 bar.
  Isotherme 190 K darueber. Begruendung: Xe-Dampfdruck bei 190 K aus Clausius-Clapeyron
  (Tripel- und Siedepunkt, Verdampfungsenthalpie ~13 kJ/mol) = 3,57 bar. Xe-Partialdruck an der Tropopause 2,86 bar,
  also ungesaettigt, ohne Kondensation (Marge ~20 %).
- Waermeleitung: kappa = (15/4)(R/M_Xe) eta, eta(300 K) = 2,3e-5 Pa s (aus Erinnerung, nicht gegengeprueft),
  kappa(300 K) = 5,46e-3 W/(m K), kappa ~ T^0,7. Leitungsanteil ueber die Schicht (dT = 80 K): 8e-6 W/m^2, also 1,3 % von F_x.
- Schichthoehe n = 1e18: ca. 25-27 km ueber Oberflaeche (isotherm 190 K, grob). H(270 K) = 3,6-4,2 km.
- Strahlungsverlust: nur CO2 15 um, LTE-Besetzung des 01^1 0-Niveaus (E/k = 960 K, Gewicht 2, Zustandssumme
  mit Bending-Entartung), A = 0,66 s^-1 (Spanne +-10 %), h nu = 1,32e-20 J.
  Nicht-LTE-Faktor eps = x/(1+x), x = k_de n / A (Quenching durch Xe). Optisch dick (tau = n_CO2 H sigma_band,
  sigma_band = 1e-23 m^2) wird der Verlust mit exp(-tau) unterdrueckt.
- O 63 um: obere Schranke x_O = 0,02 (vollstaendige O2-Photolyse), LTE-Besetzung der 3P1 (228 K).
  Beitrag 3,9e-6 W/m^2, also 0,6 % von F_x: vernachlaessigbar.
- Planck 4500 K: Band-Anteil an sigma T^4 = 1,29e-5 bei 130-175 nm, 5,99e-7 bei 130-147 nm, 5,0e-7 unter 145 nm.
  0,44 W/m^2 (130-175 nm) entspricht 3,4e4 W/m^2 Gesamtstrahlung am Planeten. Der Abstand ist fuer die Rechnung nicht noetig.
- Gravitation: g(r) = GM/r^2 wird in H und Hydrostatik beruecksichtigt.
- Exobase: lambda = 1/(sqrt2 n sigma), sigma = pi (4,1e-10 m)^2, lambda = H. Ergebnis: n_exo ~ 1e15 m^-3, grob 55-60 km Hoehe
  (nicht sauber gerechnet).

## (3) Stabilitaet

- Lokale Bilanz (lokale_bilanz.py): T(F)-Kurve fuer k_de = 1e-13, Delta = H: F = 1e-5 -> 120 K; 1e-4 -> 174 K;
  3e-4 -> 219 K; 7e-4 -> 275 K; 1e-3 -> 310 K. Stabiler Ast bis zum Kuehlmaximum bei T = 701 K.
  Oberhalb des Maximums keine Gleichgewichtsloesung.
- BVP (pruef_thermosphaere.py): Gitter 400 Knoten, Toleranz 1e-6, Schicht w = 1,2,4 km, Randbedingungen
  T(Tropopause) = 190 K, Phi(oben) = 0. Die Loesungen fuehrten zu unphysikalischen Temperaturen (bis -4e5 K) oder
  scheiterten (Mesh-Limit, singulaere Jacobi-Matrix). Ursache: der Zweig mit T < 100 K wird im Ansatz geklemmt
  (kappa und L konstant), dadurch entsteht ein Scheinloesungsbereich. Nicht behoben. Die BVP-Ergebnisse sind nicht verwendbar.
- Konvergenz der lokalen Rechnung: analytisch geschlossen, keine Gitterabhaengigkeit.
  Die BVP-Gitterfrage ist offen.

## (4) Was nicht gerechnet werden konnte

- Volle 1D-stationaere Thermosphaere (BVP): nicht konvergiert.
- Xe-Quenching-Rate des CO2 01^1 0-Niveaus: keine belegte Zahl. Daher ist die Spanne factor ~40 gross.
- XUV-Absorptionsprofil (Wirkungsquerschnitte Xe und O2 bei 130-175 nm) und Heizeffizienz: nicht berechnet.
  Die Schichtlage (n = 1e18) ist damit nicht aus der Absorption abgeleitet, sondern aus der Vorgabe.
- O/O2-Gleichgewicht (Photolyse, Rekombination): nicht gerechnet. Die 63-um-Schranke deckt den Einfluss ab.
- Exobasen-Temperatur oberhalb der Schicht: nicht direkt gerechnet, nur oberer Grenzwert T_exo <= T_Schicht.
- Eingabe-Widersprueche: (a) Molenbrueche Summe 1,003 (normiert); (b) Lichtleistung 1,6e23 W und Radius 15,7e6 m
  ergeben T_eff = 5494 K, nicht 4500 K (fuer die Rechnung ohne Belang, da nur das Band 0,44 W/m^2 eingeht).
  (c) Schranke "unter 145 nm <= 4e-4 W/m^2 am Boden" wurde nicht geprueft, die Planck-Rechnung ergibt im Planetenabstand 1,7e-2 W/m^2 unter 145 nm.
