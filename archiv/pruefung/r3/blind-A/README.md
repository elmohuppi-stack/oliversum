# Blinde Zweitprüfung A: Heizung der Oberschicht (13. Dezember 2026)

Prüft [heizung-A](../heizung-A/README.md) (Weltkarte Nachtrag 7 A, Frage 83) mit nur den Eingaben aus dem Weltblatt und offenen Fragen (Vorlage [auftrag.md](../../auftrag.md)). Der Prüfer hat kein Repository gelesen.

## Lauf 1 (13. Dezember 2026, Agent a2b57b42)

Dateien: `bericht.md` (Bericht des Prüfers), `rechnung.py`, `ausgabe.txt`, `check.txt`.

**Mangel des Auftrags:** Frage 2 lautete „Welche zusätzliche Heizung … hält die Exobase bei 270 K?“. Das ist mehrdeutig. Gemeint war eine **Obergrenze** (die Exobase bleibt höchstens bei 270 K), der Prüfer hat aber eine **Mindestheizung** gerechnet (Heizbedarf, der die Schicht warm hält) und in Frage 5 mit „Heizbedarf gegen verfügbare Wärme, reicht wenn verfügbar ≥ Bedarf“ geantwortet. Damit beantwortet Lauf 1 Frage 2 und Frage 5 **nicht** die Frage des Weltblatts (`HEAT_TOLERANCE`). Frage 1 (Bandfluss 130–175 nm), Frage 3 (atomarer Sauerstoff) und Frage 4 (Wellen) sind davon unabhängig verwertbar.

Verwertbar aus Lauf 1 für die Gegenprüfung: Bandfluss 0,443 W/m² am Orbit, 0,111 W/m² im Mittel über die Kugel (Übereinstimmung mit `planetBandFlux`: 0,44); Wellenfluss am Boden 7,9·10⁻³ W/m² bei 12 Pa und 0,27 W/m² bei 70 Pa (Übereinstimmung mit `tideWaveFlux`: 0,008–0,26).

Zusätzliche Befunde des Prüfers (stehen in der Eingangsliste der Weltkarte): Der Schwarzkörper bei 5 500 K überschreitet die Schranke F6 unter 145 nm um das 22-Fache; die Abhängigkeit des atomaren Sauerstoffs von der Xenon-Abschirmung (σ_Xe unbekannt) fehlt im Weltblatt (`atomicOxygen` ist dichteunabhängig); die Leuchtkraft ist mit der Kelvin-Helmholtz-Zeit von ~2,6·10⁴ a eine benannte Anomalie und braucht eine Quelle (das ist bereits so gesetzt).

## Lauf 2 (13. Dezember 2026, Agent a2a6b8f4)

Auftrag: `auftrag-lauf2.md` (Frage 2 und 5 mit „höchstens“). Dateien: `bericht-2.md`, `lauf2/` (Skripte, Ausgaben, Planck-Kontrolle).

**Obergrenze der zusätzlichen Heizung** (W/m², CO₂ 0,3 %, O 1 %, Zentralwert; Spanne in Klammern), gegen `HEAT_TOLERANCE`:

| n [m⁻³] | Lauf 2 | Weltblatt |
|---|---|---|
| 10¹⁶ | 3,6·10⁻⁶ (5·10⁻⁷ – 3·10⁻⁵) | 3,5·10⁻⁵ |
| 10¹⁷ | 1,8·10⁻⁴ (2·10⁻⁵ – 8·10⁻⁴) | 1,3·10⁻⁴ |
| 10¹⁸ | 5,4·10⁻³ (1·10⁻³ – 9·10⁻³) | 8,9·10⁻⁴ |
| 10¹⁹ | 0,060 (0,04 – 0,064) | 0,11 |
| 6·10¹⁹ | 0,30 (0,28 – 0,30) | > 0,3 |

Die Größenordnungen stimmen überein, die Abweichungen liegen bei Faktor 2 bis 10 und fallen in mehreren Punkten außerhalb der Spanne des Prüfers.

**Heizung gegen Obergrenze (Frage 5):** Der Prüfer kommt zum Schluss, dass für n ≤ 10¹⁸ m⁻³ die Heizung die Obergrenze übersteigt. Ursache sind vor allem die Wellen: Sie werden mit dem Schwerewellen-Fluss gerechnet (3·10⁻⁴ bis 4·10⁻² W/m²), nicht mit dem akustischen Fluss, den das Weltblatt (`tideWaveFlux`) benutzt. Die Periode 4–6 h liegt weit unter der akustischen Grenze (140 s) und weit über der Brunt-Väisälä-Periode, also ist der Schwerewellen-Fluss die passende Rechnung. Der Prüfer bemängelt außerdem, dass das Band (130–175 nm) als gleichmäßige Heizung gerechnet wird, obwohl es wegen der Xenon-Abschirmung erst bei hoher Dichte absorbiert wird.

**Weitere Befunde:**
- Schranke F6 (≤ 4·10⁻⁴ W/m² unter 145 nm) verlangt bei Schwarzkörper 5 500 K einen Xenon-Absorptionsquerschnitt ≤ 10⁻²³ m². Das ist kein Befund zur Luft, sondern eine Folge der Setzung.
- Atomarer Sauerstoff: bei σ_Xe = 10⁻²³ m² und 10¹⁹ m⁻³ sinkt der O-Anteil nach 10 Jahren auf ~2 %, bei 6·10¹⁹ auf ~0,06 %. Das Weltblatt (`atomicOxygen` = 2·x(O₂)) berücksichtigt die Abschirmung nicht.
- Bandfluss im Mittel 0,11 W/m² (Lauf 1: 0,111): stimmt mit dem Weltblatt überein.

## Lauf 3 (13. Dezember 2026, Agent a5479f9e)

Auftrag wie Lauf 2, Setzung W neu gefasst („Großteil bei Dichten über 10¹⁸ m⁻³ gedämpft“). Dateien in `lauf3/`.

**Obergrenze der Heizung** (W/m², CO₂ 0,3 %, O 1 %, Zentralwert; Spanne Faktor 0,21–4,3), gegen Lauf 2 und `HEAT_TOLERANCE`:

| n [m⁻³] | Lauf 3 | Lauf 2 | Weltblatt |
|---|---|---|---|
| 10¹⁶ | 2,6·10⁻⁵ | 3,6·10⁻⁶ | 3,5·10⁻⁵ |
| 10¹⁷ | 2,6·10⁻⁴ | 1,8·10⁻⁴ | 1,3·10⁻⁴ |
| 10¹⁸ | 2,6·10⁻³ | 5,4·10⁻³ | 8,9·10⁻⁴ |
| 10¹⁹ | 0,026 | 0,060 | 0,11 |
| 6·10¹⁹ | 0,16 | 0,30 | > 0,3 |

Die drei Quellen liegen im Faktor 2–10 auseinander. Die Obergrenze ist also weiterhin nur bis auf eine Größenordnung bestimmt.

**Befunde:**
- **Frage 4 bleibt offen.** Setzung W nennt keinen Anteil der Wellenenergie, der die Oberschicht erreicht. Der Prüfer kann deshalb nicht sagen, ob die Wellen die Grenze überschreiten; er rechnet nur Schwellenanteile. Ohne Zahl für W gibt es keine Antwort.
- **Wellenfluss**: Lauf 3 kommt mit der Schwerewellen-Skalierung auf 8·10⁻⁵ bis 2,7·10⁻³ W/m², Lauf 2 auf 6,6·10⁻⁴ bis 4,5·10⁻² W/m², das Weltblatt auf 0,008 bis 0,26 W/m² (akustisch). Die Unsicherheit liegt bei 10² bis 10³.
- **Sauerstoff (Frage 3) widerspricht Lauf 2**: Lauf 3 hält O bei 10¹⁹ m⁻³ auch mit σ_Xe = 10⁻²² m² bei etwa 2 %, Lauf 2 fand dort fast null. Welcher Wert stimmt, ist offen.
- **Exobase**: Beide Läufe finden die Exobase bei n ≈ 8–9·10¹⁴ m⁻³. Die Obergrenze gilt damit für eine Schicht bei gegebener Dichte, nicht für die Exobase; das Weltblatt nennt sie aber „Exobase ≤ 270 K“.
- **UV-Schranke** (≤ 4·10⁻⁴ W/m² unter 145 nm) wird mit Schwarzkörper 5 500 K um den Faktor 21 verletzt (Lauf 3 bestätigt Lauf 2).
- **Frage 5** (ein Satz, Lauf 3): knapp bei σ_Xe ≤ 10⁻²³ m²; nein bei σ_Xe = 10⁻²² m² und n ≤ 10¹⁹ m⁻³; größte Heizquelle ist das Band 130–175 nm.
