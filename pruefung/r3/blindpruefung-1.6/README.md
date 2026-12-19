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

## Unabhängige Blindprüfung (19. Dezember 2026)

Ein eigener Prüfer (Agent, ohne Lesezugriff auf das Projekt außer dem eigenen Arbeitsverzeichnis) hat die Grenze
selbst gerechnet. Bericht: [blind-bericht.md](blind-bericht.md), Skripte `pruef_thermosphaere.py` und
`lokale_bilanz.py`.

**Ergebnis:** F_x ≈ 6,6·10⁻⁴ W/m² (lokale Schichtbilanz, Schichtdicke H, Quenching k = 10⁻¹³ cm³/s). Spanne grob
1·10⁻⁴ bis 3·10⁻³ W/m² (Schichtdicke 0,5–2 H; Quenching 10⁻¹⁴–10⁻¹² unbelegt).

**Einordnung und Grenzen:**
- Der Wert liegt in derselben Größenordnung wie die Projektwerte bei 10¹⁸ m⁻³ (8,9·10⁻⁴ bei festem O, 3,3·10⁻⁴ bei rf 10).
  Die Ähnlichkeit ist aber nicht die Bestätigung des Modells: Der Prüfer hat ein anderes, einfacheres Modell gerechnet.
- Es ist eine **untere** Grenze für „Exobase > 270 K“: In diesem Modell gibt es keine Quelle oberhalb der Schicht.
- Die volle stationäre Thermosphäre (Randwertproblem) konvergierte nicht. Ein Ergebnis aus der vollen Rechnung fehlt.
- Die Quenching-Rate des CO₂ (01¹0) ist unbelegt; die Unsicherheit ist ungefähr Faktor 40.
- Absorptionsprofil und Heizeffizienz wurden nicht gerechnet; die Schichtlage (n = 10¹⁸) ist übernommen.

**Befund, der über die Blindprüfung hinausgeht:** Die 130–147-nm-Strahlung am Planeten (Prüfer: 0,0205 W/m²)
liegt über der stärksten stationären Kühlung der Schicht (2,9·10⁻³ W/m² bei k = 10⁻¹³). Wird sie dort absorbiert,
gibt es keine stationäre Lösung. Die Frage nach dem „zusätzlichen“ Eintrag setzt also voraus, dass die XUV-Basis
woanders absorbiert wird. Das ist im Weltblatt nicht spezifiziert und muss vor einer Heizungsaussage geklärt werden.

**Eingabe-Probleme, die der Prüfer gefunden hat (aus meinem Auftrag):**
- Die Molenbrüche summieren sich auf 1,003.
- Lichtleistung 1,6·10²³ W und Radius 15,7·10⁶ m ergeben T_eff ≈ 5 494 K, nicht 4 500 K.
- Die Schranke „unter 145 nm ≤ 4·10⁻⁴ W/m² am Boden“ ist mit dem Planck-Spektrum (4 500 K) nicht vereinbar; die Rechnung
  ergibt dort am Planeten 1,7·10⁻² W/m². Das betrifft die F6-Schranke und sollte im Weltblatt geprüft werden.
- Der Auftrag an den Prüfer enthielt noch Zahlen aus früheren Läufen (0,44 W/m² im Band 130–175 nm, die Schranke
  4·10⁻⁴ und das Kriterium 270 K). Die Prüfung ist deshalb nur teilweise blind.

**Stand 1.6:** Anker-Lauf erledigt; unabhängige Blindprüfung durchgeführt, mit den oben genannten Einschränkungen.
Ein vollständiger blinder Lauf (ohne Zahlen aus früheren Läufen, mit eindeutigem Kriterium und geklärter XUV-Basis)
steht aus.
