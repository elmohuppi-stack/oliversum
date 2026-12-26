# Bericht: Strahlung, Heizung und Sauerstoff im ausgedachten Universum (Blind A3)

Alle Zahlen stammen aus den Skripten im Ordner `/tmp/claude-1002/s/127789622006/scratchpad/blind-A3`. Es wurde kein Repository gelesen. Die Eingaben sind Setzungen.

## Kurzfassung

- **Schranke 145 nm ist verletzt.** Ein Schwarzer Strahler mit 5 500 K liefert unter 145 nm im Mittel etwa 8,6·10⁻³ W/m², die Schranke erlaubt 4·10⁻⁴ W/m². Das ist Faktor 21. Die Setzung „Schwarzer Strahler“ und die UV-Schranke passen nicht zusammen. Ich rechne Frage 1 wie gefordert mit dem Schwarzkörper und melde die Schranken-Variante zusätzlich.
- **Frage 1:** Bandfluss 130–175 nm im Mittel über Tag und Kugel etwa 0,11 W/m² (Spanne 0,044 bis 0,25 W/m² bei ±300 K). Mit der Schranke sinkt der Wert auf etwa 0,104 W/m².
- **Frage 2:** Die Obergrenze der absorbierten Heizung wächst linear mit n. Sie liegt bei 8,7·10⁻⁶ W/m² für n = 10¹⁶ m⁻³ und 8,7·10⁻³ W/m² für n = 10¹⁹ m⁻³ (CO₂ 0,1 %). Atomarer Sauerstoff spielt praktisch keine Rolle.
- **Frage 3:** Bei Massenbilanz wird nahezu der gesamte O₂ dissoziiert. Das O-Mischungsverhältnis erreicht fast die Obergrenze 2 · x(O₂) = 2 %. Die Zeitskala der Photolyse liegt zwischen 1 und 100 Tagen und hängt vom unbekannten O₂-Querschnitt ab.
- **Frage 4:** Die Wellen am Boden tragen höchstens etwa 8·10⁻³ bis 0,27 W/m² (akustische Obergrenze). Die Tide ist aber ein Schwerewellen-Typ, daher eher 8·10⁻⁵ bis 3·10⁻³ W/m². Ein Anteil „klein“ ist nicht quantifiziert.
- **Frage 5:** Knapp ja bei σ_Xe ≤ 10⁻²³ m² und 5 500 K. Nein bei σ_Xe = 10⁻²² m² und n ≤ 10¹⁹ m⁻³ (Faktor 4 bis 8 über der Obergrenze) sowie bei 5 800 K schon bei σ_Xe = 10⁻²³ m². Die größte Heizquelle ist das 130–175-nm-Band, nicht die Wellen.
- **Zweiter Widerspruch:** Die Exobase liegt nach der Rechnung bei n ≈ 8·10¹⁴ m⁻³ (mittlere freie Weglänge gleich Skalenhöhe). Alle gesetzten Dichten (10¹⁶ bis 6·10¹⁹ m⁻³) liegen darunter. Die Obergrenze aus Frage 2 gilt also für eine Schicht bei n, nicht für die Exobase selbst.

---

## 1. Annahmen und Quellen

| # | Annahme / Konstante | Wert | Quelle |
|---|---|---|---|
| A1 | Stern als Schwarzer Strahler | 5 500 K | Eingabe |
| A2 | Mittel über Tag und Kugel = F_senkrecht / 4 (Nachtseite null) | – | Geometrie |
| A3 | Bandanteil Schwarzkörper: F_λ = π B_λ, numerische Integration | – | Planck-Gesetz |
| A4 | Konstanten h, c, k_B, σ, u | CODATA 2018 | aus dem Gedächtnis, Sicherheit hoch |
| A5 | Xenon-Molmasse | 131,293 u (m = 2,18·10⁻²⁵ kg) | aus dem Gedächtnis, Sicherheit hoch |
| A6 | Schwerebeschleunigung konstant bei 9,81 m/s² | – | Eingabe |
| A7 | Exobasentemperatur | 270 K | Eingabe |
| A8 | Skalenhöhe Xe bei 270 K: H = kT/(mg) | 1 743 m | Rechnung |
| A9 | CO₂-Biegemode 01¹0 | 667,4 cm⁻¹, Entartung 2, Besetzung 0,054 bei 270 K | aus dem Gedächtnis, Sicherheit hoch |
| A10 | CO₂ Einstein-A (15 µm) | 0,7 s⁻¹ (Spanne 0,3 bis 1,5) | aus dem Gedächtnis, Sicherheit gering (Faktor 2) |
| A11 | Atomarer O, Feinstruktur 3P1→3P2 (63 µm) | A = 8,9·10⁻⁵ s⁻¹, ν̃ = 158,3 cm⁻¹, Besetzung 0,196 bei 270 K | aus dem Gedächtnis, Sicherheit mittel bis hoch |
| A12 | Kühlung optisch dünn; CO₂-Säule höchstens ca. 3·10¹⁶ cm⁻² | – | Rechnung, Plausibilität nach Erdband-Sättigung (aus dem Gedächtnis) |
| A13 | Kühlschichtdicke = H (Spanne 0,5 bis 2 H) | – | Modellannahme |
| A14 | O+O+Xe→O₂+Xe, k = 10⁻³³ cm⁶/s; O+O₂+Xe→O₃, k = 6·10⁻³⁴ cm⁶/s | – | aus dem Gedächtnis, Faktor 3, Sicherheit gering |
| A15 | O₂-Photolyse-Querschnitt 130–175 nm | Variation 10⁻²⁴ bis 10⁻²² m² | nicht in den Eingaben, nicht sicher bekannt, Sicherheit gering |
| A16 | Xe-Absorptionsquerschnitt 130–175 nm | Variation 10⁻²⁴ bis 10⁻²² m² | nicht in den Eingaben, Sicherheit gering |
| A17 | O₂ gut gemischt, Mischungsverhältnis 1 % in der Oberschicht | – | Annahme |
| A18 | Mittlere Photonenflussrate über den Tag: Tagesmittel von max(cos,0) = 1/π | – | Geometrie |
| A19 | Wirkungsgrad 0,4 bereits in der Heizung enthalten (absorbiert) | – | Eingabe |
| A20 | Wellen-Energiefluss am Boden (obere Schranke) F = p²/(2ρc), ρ und c aus dem Gasgesetz, γ = 5/3 (Xe, einatomig) | ρ = 50,9 kg/m³, c = 180,9 m/s | Physik, Gasgesetz |
| A21 | Tide mit 5 h Periode (Mitte von 4 bis 6 h); Schwerewellen-Skalierung F·ω/N | ω = 3,5·10⁻⁴ s⁻¹, N = 0,034 s⁻¹ | Physik |

---

## 2. Schranken

| Prüfung | Ergebnis | Urteil |
|---|---|---|
| Stern: L = 4πR²σT⁴ | 1,607·10²³ W (Eingabe 1,6·10²³ W) | konsistent (0,4 %) |
| Einstrahlung am Planeten | 2 192 W/m² (L/4πa²), σT⁴(R/a)² = 2 202 W/m² | konsistent |
| Planetenmasse aus g, R, G | M_p = 5,93·10¹⁸ kg, v_esc = 1 116 m/s | konsistent |
| Hill-Radius des Planeten | 1,16·10⁷ m (Bahnradius 2,41·10⁹ m) | Bahn stabil |
| Gleichgewichtstemperatur (A = 0, F/4) | 313,9 K (Eingabe 305 bis 320 K) | konsistent |
| Zeitskalen: Bahnperiode | 25,0 Tage; Rotation 4 bis 6 h; Verhältnis 100 bis 150 | Tag-Nacht-Rhythmus ist viel kürzer als der Orbit |
| Zeitskalen: Wellen | Tide-Frequenz ω/N = 0,010 (Periode 4 bis 6 h gegen N-Periode 183 s); akustische Grenzperiode 139 s | Tide ist kein Schall, sondern Schwerewellen-Typ |
| **UV-Schranke < 145 nm** | **Schwarzer Strahler: 8,6·10⁻³ W/m² im Mittel; 130 bis 145 nm allein 7,2·10⁻³ W/m²** | **VERLETZT, Faktor 21 (bzw. 18 für 130–145 nm)** |
| O-Mischungsverhältnis ≤ 2 % | Volle Dissoziation von 1 % O₂ ergibt genau 2 % O-Atome | konsistent mit Eingabe |
| Exobase bei λ = H | n_exo ≈ 7,7·10¹⁴ m⁻³ (Xe, σ ≈ 5,3·10⁻¹⁹ m²) | **Widerspruch zur Setzung**: alle Dichten liegen darunter, λ = 134 m (10¹⁶) bis 0,02 m (6·10¹⁹) |
| Wellenenergie am Boden | Tide liegt unter der akustischen Grenzfrequenz (0,045 s⁻¹); F_oben ≤ F_Boden ohne Quellen | Schranke gilt; Anteil aber nicht bestimmt |

Folgerung zur UV-Schranke: Die Schranke bezieht sich nur auf λ < 145 nm. Im Band 130–175 nm dominiert der Teil 145–175 nm (0,104 W/m²). Die Schranke senkt das Band-Mittel daher nur um etwa 6 % (0,111 auf 0,104 W/m²). Für die Photolyse (Frage 3) und die UV-Heizung (Frage 5) ist die Grenze allerdings relevant, weil dort der kurzwellige Anteil stark absorbiert.

---

## 3. Antworten je Frage

### Frage 1: Mittlerer Strahlungsfluss im Band 130–175 nm

- Rechnung: f_Band = 2,01·10⁻⁴ des Gesamtflusses (5 500 K). Senkrechter Fluss am Planeten 0,443 W/m², Photonenfluss 3,6·10¹⁷ m⁻²s⁻¹. Mittel über Tag und Kugel: 0,111 W/m².
- Spanne (±300 K): 0,044 W/m² (5 200 K) bis 0,25 W/m² (5 800 K).
- Mit Schranke (130–145 nm ≤ 4·10⁻⁴ W/m²): höchstens 0,104 W/m².
- **Sicherheit:** mittel für das Schwarzkörper-Modell, gering für die Realität (ein echter Stern hat mehr UV).
- Modell: Plancksche Strahlung, numerisch integriert, Skalierung mit (R/a)² und 1/4.
- Skript: `/tmp/claude-1002/s/127789622006/scratchpad/blind-A3/q1_schranken.py`, Ausgabe `q1_output.txt`.

### Frage 2: Obergrenze der zusätzlichen Heizung (absorbiert, W/m²) bei T_exo = 270 K

Modell: Die Kühlung je Volumen ist q = n · (x_CO₂ · P_CO₂ + x_O · P_O), mit P = A·hν·f(270 K). Die Obergrenze ist Q_max = H · q. Für CO₂ gilt P_CO₂ = 5,0·10⁻²² W pro Molekül, für O (63 µm) P_O = 5,5·10⁻²⁶ W pro Atom. Das CO₂-Verhältnis zu O beträgt also 9 100 zu 1.

Zentralwerte, Spanne über A_CO₂ (0,3 bis 1,5) und Schichtdicke (0,5 bis 2 H) ergibt Faktor 0,21 bis 4,3:

| n [m⁻³] | CO₂ 0,1 %, O 1 % | CO₂ 0,1 %, O 0,01 % | CO₂ 0,3 %, O 1 % | CO₂ 0,3 %, O 0,01 % |
|---|---|---|---|---|
| 10¹⁶ | 8,7·10⁻⁶ | 8,7·10⁻⁶ | 2,6·10⁻⁵ | 2,6·10⁻⁵ |
| 10¹⁷ | 8,7·10⁻⁵ | 8,7·10⁻⁵ | 2,6·10⁻⁴ | 2,6·10⁻⁴ |
| 10¹⁸ | 8,7·10⁻⁴ | 8,7·10⁻⁴ | 2,6·10⁻³ | 2,6·10⁻³ |
| 10¹⁹ | 8,7·10⁻³ | 8,7·10⁻³ | 2,6·10⁻² | 2,6·10⁻² |
| 6·10¹⁹ | 5,2·10⁻² | 5,2·10⁻² | 1,6·10⁻¹ | 1,6·10⁻¹ |

- Werte in W/m², absorbiert (nach Wirkungsgrad 0,4). Eingestrahlt wären es das 2,5-Fache (z. B. 2,2·10⁻² W/m² bei n = 10¹⁹ m⁻³, CO₂ 0,1 %).
- Spanne für CO₂ 0,1 %: 0,21 bis 4,3 mal der Zentralwerte (z. B. n = 10¹⁹ m⁻³: 1,9·10⁻³ bis 3,7·10⁻² W/m²). Für CO₂ 0,3 % das Dreifache.
- **Atomarer O bleibt ohne Einfluss:** Die 63-µm-Kühlung ist um Faktor 9 000 schwächer als die CO₂-Kühlung. 1 % und 0,01 % O unterscheiden sich um weniger als 0,1 %.
- **Sicherheit:** gering bis mittel. Die Größenordnung hängt vor allem vom Einstein-A des CO₂ ab (Faktor 2 bis 5).
- Skript: `q2_q5.py`, Ausgabe `q2_q5_output.txt`.

### Frage 3: Atomarer Sauerstoff nach Photolyse von O₂

Modell: Photolyse mit J = σ_O2 · Φ · (1 − e^{−τ})/τ / π (Tagesmittel), τ = (σ_Xe + x_O2 · σ_O2) · n · H. Massenbilanz O + 2 O₂ = 2 x n (O₃ vernachlässigt), Rekombination 2 k₂ n n_O² = J · n_O2. Ein stationärer Ansatz verletzt die Massenbilanz, deshalb wurde er verworfen.

Ergebnis: O-Mischungsverhältnis n_O/n in %, Gleichgewicht:

| n [m⁻³] | σ_O2 [m²] | σ_Xe = 10⁻²⁴ | σ_Xe = 10⁻²³ | σ_Xe = 10⁻²² |
|---|---|---|---|---|
| 10¹⁹ | 10⁻²⁴ | 1,93 | 1,93 | 1,87 |
| 10¹⁹ | 10⁻²³ | 1,99 | 1,99 | 1,99 |
| 10¹⁹ | 10⁻²² | 2,00 | 2,00 | 2,00 |
| 6·10¹⁹ | 10⁻²⁴ | 1,14 | 1,00 | 0,48 |
| 6·10¹⁹ | 10⁻²³ | 1,79 | 1,71 | 1,15 |
| 6·10¹⁹ | 10⁻²² | 1,97 | 1,96 | 1,79 |

- Zeitskala der Photolyse (1/J, Tage): bei n = 10¹⁹ m⁻³ und σ_Xe = 10⁻²⁴: 101 d (σ_O2 = 10⁻²⁴), 10 d (10⁻²³), 1 d (10⁻²²). Bei 6·10¹⁹ m⁻³ ähnlich, mit Abschirmung durch Xe.
- Abhängigkeit von n: Die Rekombination geht mit n, daher wächst der O₂-Rest mit der Dichte (bei 6·10¹⁹ m⁻³ bis 75 %). Der Xe-Querschnitt wirkt über Abschirmung, bei σ_Xe = 10⁻²² m² bei n = 10¹⁹ m⁻³ bereits mit τ ≈ 1,8.
- Ob der Gleichgewichtswert erreicht wird, hängt von der Verweilzeit der Luft in der Oberschicht ab. Die ist nicht gegeben.
- **Sicherheit:** gering, wegen des unbekannten σ_O2 (Faktor 100 Spanne) und Xe-Querschnitts.
- Skript: `q3_sauerstoff.py`, Ausgabe `q3_output.txt`.

### Frage 4: Energie aus den Wellen der thermischen Flut

- Akustische Obergrenze am Boden (I = p²/(2ρc)): 12 Pa → 7,8·10⁻³ W/m²; 70 Pa → 0,27 W/m².
- Tide mit 5 h liegt unter der akustischen Grenze, daher Schwerewellen-Skalierung F·ω/N: 12 Pa → 8·10⁻⁵ W/m²; 70 Pa → 2,7·10⁻³ W/m². Die Skalierung ist grob (Faktor etwa 10).
- Anteil in der Oberschicht: Setzung W sagt nur „klein“. Der Anteil ist nicht quantifiziert. Die Schwelle, ab der die Wellenheizung die Obergrenze aus Frage 2 bei n = 10¹⁸ m⁻³ (8,7·10⁻⁴ W/m²) erreicht, liegt bei f* = 0,28 (12 Pa, akustisch) bis 0,008 (70 Pa, akustisch). Für den Tide-Typ liegt f* bei 0,8 (70 Pa) und ist für 12 Pa nicht erreichbar (f* > 1).
- **Sicherheit:** gering. Der Anteil f ist der entscheidende Unbekannte.
- Skript: `q2_q5.py` (Abschnitt Frage 4), Ausgabe `q2_q5_output.txt`.

### Frage 5: Kann die Oberschicht ihre Heizung tragen (Exobase 270 K)?

Vergleich der UV-Heizung 0,4 · F_Band · (1 − e^{−τ}) mit der Obergrenze aus Frage 2, Werte in W/m² bei 5 500 K:

| n [m⁻³] | σ_Xe = 10⁻²⁴ | σ_Xe = 10⁻²³ | σ_Xe = 10⁻²² | Obergrenze (CO₂ 0,1 %, O 0,01 %) |
|---|---|---|---|---|
| 10¹⁷ | 7,7·10⁻⁶ | 7,7·10⁻⁵ | 7,7·10⁻⁴ | 8,7·10⁻⁵ |
| 10¹⁸ | 7,7·10⁻⁵ | 7,6·10⁻⁴ | 7,1·10⁻³ | 8,7·10⁻⁴ |
| 10¹⁹ | 7,6·10⁻⁴ | 7,1·10⁻³ | 3,7·10⁻² | 8,7·10⁻³ |
| 6·10¹⁹ | 4,4·10⁻³ | 2,9·10⁻² | 4,4·10⁻² | 5,2·10⁻² |

Bei 5 800 K steigt die UV-Heizung um den Faktor 2,3, bei 5 200 K sinkt sie auf den Faktor 0,4. Bei 5 800 K überschreitet sie die Obergrenze schon bei σ_Xe = 10⁻²³ m² und n = 10¹⁹ m⁻³ (1,6·10⁻² gegen 8,7·10⁻³).

**Antwort (ein Satz):** Nur bedingt: knapp ja bei σ_Xe ≤ 10⁻²³ m² und 5 500 K, nein bei σ_Xe = 10⁻²² m² und n ≤ 10¹⁹ m⁻³ (Faktor 4 bis 8 darüber) sowie bei 5 800 K schon bei σ_Xe = 10⁻²³ m². Die größte Heizquelle ist das 130–175-nm-Band (Frage 1), nicht die Wellen (Frage 4, abhängig von f) und nicht die Rekombinationswärme (etwa 5·10⁻⁷ W/m² bei n = 10¹⁹ m⁻³).

- **Sicherheit:** gering. Das Urteil kippt schon durch die Temperaturspanne der Sonne und den Xe-Querschnitt.

---

## 4. Was das Ergebnis kippen könnte

1. **UV-Schranke verletzt:** Die Setzung „Schwarzer Strahler“ und die Schranke bei 145 nm widersprechen sich. Ein realer Stern mit weniger UV würde Frage 1 kleiner machen, aber die Schranke begrenzt nur 130–145 nm. Die Antworten zu Frage 3 und 5 hängen von diesem Anteil ab.
2. **Exobase-Widerspruch:** Mit λ = H liegt die Exobase bei n ≈ 8·10¹⁴ m⁻³, nicht bei den gesetzten 10¹⁶ bis 6·10¹⁹ m⁻³. Das Modell „Kühlung in einer Schicht bei n“ ist also eine Näherung. In Wirklichkeit stellt sich die Exobasentemperatur durch Wärmeleitung ein, die hier nicht gerechnet ist.
3. **CO₂-Einstein-A:** Faktor 2 bis 5 (aus dem Gedächtnis). Es skaliert Frage 2 linear.
4. **Wärmeleitung:** Xe-Leitfähigkeit (etwa 5·10⁻³ W/(m K), aus dem Gedächtnis) könnte Wärme in die Schicht darunter abführen. Das würde die Obergrenze erhöhen. Nicht gerechnet.
5. **O₂- und Xe-Querschnitte:** Im Band 130–175 nm sind die Querschnitte nicht sicher bekannt. Sie bestimmen Frage 3 und 5.
6. **Verweilzeit der Oberschicht:** Sie bestimmt, ob der O₂-Gleichgewichtswert erreicht wird (Frage 3).
7. **Tide-Charakter:** Ob die „thermische Flut“ akustisch oder Schwerewellen-artig ist, ändert Frage 4 um Faktor 100.
8. **Nicht gerechnet:** Tageszyklus der Heizung und Exobase, Verteilung der Photolyse über Höhe, O₃-Bildung (nur als Abschätzung), Strahlungstransport im Band bei optisch dicker CO₂-Säule (bei n = 6·10¹⁹ m⁻³ und 0,3 % CO₂ wäre die Säule etwa 3·10¹⁶ cm⁻², vermutlich noch dünn), Rotation und Winde.

---

## 5. Dateien (Ordner `/tmp/claude-1002/s/127789622006/scratchpad/blind-A3`)

- `q1_schranken.py`, `q1_output.txt`: Stern-Konsistenz, Planet, Bahn, UV-Schranke, Frage 1.
- `q2_q5.py`, `q2_q5_output.txt`: Kühlung, Obergrenze (Frage 2), Wellen (Frage 4), UV-Heizung (Frage 5).
- `q3_sauerstoff.py`, `q3_output.txt`: O₂-Photolyse mit Massenbilanz (Frage 3).
- `q_checks.py`, `q_checks_output.txt`: Energiebilanz, Hill-Radius, Exobasen-Kriterium, Bandzerlegung unter 145 nm.
- `bericht.md`: dieser Bericht.
