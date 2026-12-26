# Abschätzung A: Heizung der Oberschicht (13. Dezember 2026)

Kopie von `../blind-5.19/thermo.py` mit einer Zusatzheizung `Fx` (W/m², globales Mittel nach Wirkungsgrad), die bei der Dichte `ndep` (m⁻³) wirkt. `scanA.py <ndep> <CO2>` zeigt Texo gegen Fx; `scanA2.py` sucht die tragbare Heizung (Texo ≤ 270 K, kein Abheben) je Dichte, CO₂ und atomarem O.

**Stand (13. Dezember 2026): gerechnet, in Weltblatt 2 (`HEAT_TOLERANCE`, `planetBandFlux`, `atomicOxygen`) und Weltkarte Nachtrag 7 A eingetragen.** Zeilen mit CO₂ 0,1 und 0,3 % stehen in `scanA2.out`. Die Zeilen CO₂ 0,3 % mit O 0,01 %, CO₂ 1 % mit O 1 % und 0,01 % laufen als `scanA3.py > scanA3.out` (~10 min je Zeile); wenn sie fertig sind: in `HEAT_TOLERANCE` ergänzen (Test mitziehen). Offen: blinde Zweitprüfung mit Eingaben aus dem Weltblatt.

Ergebnisse (CO₂ 0,3 %, O 1 %): tragbare Zusatzheizung 3,5·10⁻⁵ (10¹⁶ m⁻³), 1,3·10⁻⁴ (10¹⁷), 8,9·10⁻⁴ (10¹⁸), 0,11 (10¹⁹), > 0,3 W/m² (6·10¹⁹); mit 0,01 % O 10–300× weniger. FUV 130–175 nm: 0,44 W/m² am Planeten (~0,04 gemittelt), tragbar. O bleibt gespalten (Wiederverbindung ~8 Tage), also x(O) ≈ 2·x(O₂).

**Nachtrag:** `scanA3.py` (drei fehlende Zeilen) ist nicht zu Ende gelaufen (Prozess beendet, `scanA3.out` leer). Neu starten mit `python3 scanA3.py > scanA3.out` (~30 min), Ergebnisse in `HEAT_TOLERANCE` (Weltblatt 2) ergänzen.
