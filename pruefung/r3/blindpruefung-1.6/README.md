# Blindprüfung mit Anker – Heizung der Oberschicht (Roadmap 1.6, 19. Dezember 2026)

## Was diese Prüfung ist

Roadmap 1.6 verlangt eine Blindprüfung der Heizungsgrenze, deren Eingaben die Stoffdaten aus Schritt 1.4 sind,
nicht der alte Auftrag vom 13. Dezember (siehe `pruefung/r3/blind-A/`, dort fragte der Auftrag mehrdeutig nach der
Heizung, die die Exobase „bei 270 K hält“).

Der Anker ist hier die Molmasse des Xenons. Sie ist der einzige Stoffwert aus 1.4, den `heizung-A/thermo.py` benutzt.

## Anker-Lauf

Skript: `anker_xe.py` (Aufruf aus `pruefung/r3/heizung-A`, `PYTHONPATH=.`). Dichte 10¹⁸ m⁻³, CO₂ 0,3 %, O₂ 1 %.

| Fall | Fx (W/m²) | thermo.py, M = 131,29 | NIST, M = 131,293 | Erwartung aus den alten Läufen |
|---|---|---|---|---|
| O fest 1 % (Modus alt) | 8,9·10⁻⁴ | 303,6 K | 303,6 K | Grenze liegt darunter (Gitterpunkt) |
| O aus Gleichgewicht, rf 10 | 3,31·10⁻⁴ | 270,6 K | 270,6 K | 270 K (gültiger Bracket-Punkt) |

**Befund:** Die Molmasse 131,29 gegen 131,293 (Abweichung 2·10⁻⁵) ändert die Texo-Werte nicht (0,0 K). Der Stoffwert
aus 1.4 verschiebt die Heizungsgrenze bei 10¹⁸ m⁻³ also nicht. Die Rechnung reproduziert außerdem den gültigen
Bracket-Punkt rf 10 (270,6 K bei 3,31·10⁻⁴ W/m²).

Hinweis zum alten Wert „alt 8,9·10⁻⁴“: Das ist ein Gitterpunkt des Scans, die echte Grenze liegt darunter.
Der Lauf zeigt bei 8,9·10⁻⁴ schon 303,6 K. Die Zahl 8,9·10⁻⁴ ist daher eine **obere** Schranke, kein Wert.

## Was der Anker nicht abdeckt

Die Stoffdaten in `thermo.py` sind alle noch Erinnerungswerte, die 1.4 nicht belegt hat:
- Wärmeleitfähigkeit k(T) je Spezies (Xe 5,5·10⁻³ bei 300 K, „memory“),
- binäre Diffusion (b = nD, Hartkugel-Näherung),
- Wirkungsquerschnitte der XUV-Bänder (Faktor ~2),
- Rekombinationsrate des Sauerstoffs mit Xenon (rf ist die offene Spanne 0,1–10),
- CO₂-15-µm-Kühlung und Photolyse J.

Diese Werte bestimmen die Grenze deutlich stärker als die Molmasse. Eine Anker-Prüfung für sie ist ein eigener
Schritt (eigene Quellen, eigene Läufe), nicht Teil dieses Laufs.

## Stand der Blindprüfung

- **Nicht erledigt:** Die unabhängige Blindprüfung (eine Rechnung von jemandem, der die alten Zahlen nicht kennt,
  mit nur den Eingaben aus diesem Dokument). Dafür müsste ein eigener Prüfer beauftragt werden; das habe ich
  nicht gestartet. Die frühere Blindprüfung vom 13. Dezember war nicht verwertbar (siehe `heizung-A/README_O.md`).
- **Erledigt:** Der Anker-Lauf (oben), die Gegenprobe des gültigen Punkts und die Feststellung, dass die Molmasse
  die Grenze nicht bewegt.

Ergebnis für die Karte: Die 270-K-Grenze bei 10¹⁸ m⁻³ hängt an den Erinnerungswerten (Leitfähigkeit, Diffusion,
Querschnitte, rf), nicht an den belegten Stoffdaten aus 1.4.
