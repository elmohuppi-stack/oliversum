# Abschätzung A: Heizung der Oberschicht (13. Dezember 2026)

Kopie von `../blind-5.19/thermo.py` mit einer Zusatzheizung `Fx` (W/m², globales Mittel nach Wirkungsgrad), die bei der Dichte `ndep` (m⁻³) wirkt. `scanA.py <ndep> <CO2>` zeigt Texo gegen Fx; `scanA2.py` sucht die tragbare Heizung (Texo ≤ 270 K, kein Abheben) je Dichte, CO₂ und atomarem O.

**Stand: abgebrochen (Wunsch des Spielers, wenig Zeit); später wieder aufnehmen.** `python3 scanA2.py > scanA2.out` braucht ~8 min je Zeile, sechs Zeilen (CO₂ 0,1/0,3/1 % × O 1 %/0,01 %); fertig sind drei (siehe `scanA2.out`). Zu tun danach: Photochemie des O (Erzeugung aus O₂ durch FUV gegen Verlust) rechnen, Ergebnisse in `sheet2.ts`/Test, Weltkarte Nachtrag 7 A und Frage 83 ersetzen (die FUV-Schätzung dort ist falsch: Schwarzkörper 130–175 nm gibt 0,44 W/m² am Planeten, global gemittelt mit ε ≈ 0,4 etwa 0,04 W/m², bei ~6·10¹⁹ m⁻³ tragbar).

Bisher: bei 1 % O trägt die Oberschicht 3·10⁻⁵–10⁻⁴ W/m² (10¹⁶–10¹⁷ m⁻³), 3·10⁻⁴–9·10⁻⁴ (10¹⁸), ~0,04–0,1 (10¹⁹); bei 0,01 % O 10–300× weniger. Die Menge an atomarem Sauerstoff ist der offene Hebel.
