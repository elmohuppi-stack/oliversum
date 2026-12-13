# Blindprüfung 5.25-B: Riesenplaneten (Lage, Masse, Exzentrizität) bei G = 100 × echt

Alle Rechnungen mit G = 6,674·10⁻⁹ m³ kg⁻¹ s⁻². Ordner: `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.25/`. Rechenzeit: rund 50 min Wandzeit mit bis zu 6 Prozessen, alle selbst gestarteten Prozesse am Ende beendet.

## 0. Kurzfassung (die Punkte, die der Eingabe widersprechen oder sie verschärfen)

1. **Die Riesen sind bei G = 100 × echt keine Gasriesen im Jupiter-Sinn.** Bei G' = 100 G ist ein Körper der Masse M' strukturgleich zu einem echten Planeten der Masse 1000·M' mit zehnfachem Radius (Herleitung in 3.5). μ = 10⁻³ (1,77·10²² kg) entspricht **3,0 Erdmassen**, μ = 3·10⁻³ entspricht **8,9 Erdmassen**, μ = 10⁻⁴ entspricht 0,3 Erdmassen. Ein echter Jupiter (318 Erdmassen) wäre hier μ ≈ 0,11. Im erlaubten Massenbereich sind die schwersten Körper **Mini-Neptune** mit höchstens etwa 5–20 % H₂/He. "Jupiter-Saturn-artig" geht nur im Massenverhältnis und in der Bahnarchitektur, nicht im Körperbau.
2. **Die Exzentrizität von Planet 3 ist im Wesentlichen e₃,max ≈ (0,4 … 2,3) × e_R**, je nach Anordnung und Phase (e_R = Exzentrizität der Riesen). Mit gleichphasig ausgerichteten Riesen-Exzentrizitätsvektoren (Δϖ = 0) und Planet 3 zunächst fast kreisförmig (e ≈ 0,002) liegt e₃,max bei Jupiter-Saturn-artigen Massen bei 1,1–1,25 e_R. **e₃ < 0,02 erzwingt dann e_R ≲ 0,017**. Mit **antiparallelen** Riesen-Exzentrizitätsvektoren (Δϖ = 180°) halbiert sich e₃ (0,42–0,56 e_R); dann hält e_R = 0,05 gerade noch e₃,max ≈ 0,021.
3. **Der stärkste Engpass ist nicht Planet 3, sondern die Kalte Schwester (a = 1,9) und die Heiße Schwester (a = 0,7).** Beim Paar (a) mit a = 4,5/8,0 (μ = 10⁻³/3·10⁻⁴) wird die Kalte Schwester über eine säkulare Neigungs-/Exzentrizitätsresonanz (i₄ bis 8°, e₄ bis 0,14 in der Säkulartheorie) in zwei von drei N-Körper-Läufen auf e > 0,3 gepumpt und ausgeworfen (nach 10⁵ a und 2,5·10⁵ a), wobei sie Planet 3 vorher in a₃ um 2–6 % verschiebt. Das ist eine Anordnung, die man bei bloßer Betrachtung von e₃ (0,0335 bei e_R = 0,03) für gut halten würde.
4. **Gleich schwere Riesen (b) und schwere Paare 3·10⁻³/3·10⁻³ scheiden aus**: Säkularresonanz zwischen Planet 3 und dem Riesenpaar (die Eigenfrequenzen liegen bei 6 171/8 548 a, 9 334/9 735 a, 3 252/3 285 a), Hill-Abstand nur 4,2–4,4 R_H, Zwillingslauf zeigt starkes Chaos (Lyapunov-Zeit ≈ 10³ a) bei μ = 3·10⁻³ und a = 4,5/8,0.
5. **Regelmäßigkeit**: In den Anordnungen, die ich empfehle, ist Planet 3 über 2–4 Mio. a (2,8–5,8·10⁷ Umläufe) streng quasiperiodisch (Viertel-Maxima von e₃ auf 3 Stellen gleich), Zwillingsläufe zeigen nur lineares Auseinanderlaufen (untere Schranke der Lyapunov-Zeit ≳ 3·10⁷ a). Das beweist keine Stabilität über 10⁹ a (der längste Lauf deckt 0,4 % ab), sondern schließt schnelles Chaos aus.
6. **Empfehlung (näher an Jupiter-Saturn, was noch trägt)**: μ₁ = 10⁻³ bei a₁ = 4,4 a₀, μ₂ = 3·10⁻⁴ bei a₂ = 8,5 a₀, Riesen-Exzentrizitäten ≤ 0,05 (besser 0,03), ϖ₂ − ϖ₁ = 180°, Neigungen 0,3°/0,9°. Ergebnis: e₃,max = 0,014 (e_R = 0,03) bzw. 0,021 (e_R = 0,05). Einzelheiten und Ränge in Abschnitt 5.

---

## 1. Annahmen und Näherungen (mit Quelle)

| Größe | Wert | Quelle / Sicherheit |
|---|---|---|
| G | 6,674·10⁻⁹ m³ kg⁻¹ s⁻² | Setzung (100 × echt) |
| M₀, L, a₀ | 1,77·10²⁵ kg, 1,6·10²³ W, 2,41·10⁹ m | Setzung; Gegenprobe: v = √(GM₀/a₀) = 7,0 km/s, P₀ = 25,03 d, L = 4πR²σT⁴ = 1,6·10²³ W mit R = 1,57·10⁷ m und 5 500 K |
| Planeten 1–4 | a = 0,4, 0,7, 1,0, 1,9 a₀; Massen 0,03·5,93·10¹⁸, 5,93·10¹⁸, 5,93·10¹⁸, 5,93·10¹⁸ kg (μ = 3,35·10⁻⁷) | Setzung; alle wechselwirken mit Riesen und untereinander |
| Planeten, Start | e = 0,002 (Annahme, innerhalb e ≤ 0,005); i zufällig 0,2–1,0° (Annahme); Winkel zufällig, feste Samen | Annahme |
| Riesen, Start | beide gleiche e_R ∈ {0,01; 0,03; 0,05}; i = 0,3° und 0,9° (Annahme, ähnlich Jupiter/Saturn zur invarianten Ebene); ϖ₁ = 0, ϖ₂ = 0 (ausgerichtet) oder 180° (antiparallel); Ω, M zufällig | Annahme (die Phase ist ein Entwurfsparameter und wird unten untersucht) |
| Gürtel / Eisgürtel | masselose Testkörper: 150 in 2,2–3,0 a₀ und 100 in 12–30 a₀ (e < 0,1, i < 10°); Langläufer 100 in 2,1–3,0 a₀; ausgeschieden bei Annäherung < 1 R_Hill eines Riesen, a > 400 a₀, q < 0,012 a₀ | Annahme |
| Nicht enthalten | Allgemeine Relativität (r_g/a₀ = 5·10⁻¹⁰, Periheldrehung 4·10⁻⁸ Umläufe⁻¹, Zeitskala 4·10⁷ a ≫ säkulare 2·10³–10⁵ a; Anteil < 2·10⁻⁴ der säkularen Frequenz), Abplattung des Sterns (J₂ unbekannt, (R/a)² = 4·10⁻⁵), Gezeiten, Monde von Planet 3 (als Punktmasse), Gasreibung, Eigendrehung/Schiefe, Wechselwirkung der Gürtelkörper untereinander | Abschätzung, Sicherheit mittel |
| Radien der Riesen für die Dynamik | spielen keine Rolle (Kollisionsradien ≪ Hill-Radien) | |
| Albedo | 0,3 (Setzung) | |
| Stoffdaten (Frage 5) | Kern-Masse-Radius R ≈ M^0,27 R_⊕ (Gestein, Zeng et al. 2016/2019, aus dem Gedächtnis, Sicherheit mittel); 50 % Wasser: ×1,40 (grobe Schätzung, gering); H/He-Hülle nach Lopez & Fortney 2014: R_env = 2,06 R_⊕ M^−0,21 (f/5 %)^0,59 (F/F_⊕)^0,044 (t/5 Gyr)^−0,18 (aus dem Gedächtnis, mittel, gilt nominell für 1–20 M_⊕); m(H₂) = 2,016 u; Stoßquerschnitt Exobasis 3·10⁻¹⁹ m² (aus dem Gedächtnis, mittel) | |

Integratormodell: Wisdom-Holman, democratic-heliocentric (Duncan, Levison & Lee 1998), 2. Ordnung, eigener C-Code `nbody.c`, Kepler-Löser mit Newton/Halley. Bahnelemente aus (heliozentrischem Ort, DH-Impuls/Masse); sie enthalten damit Reflexbewegung des Sterns nicht, aber einen Rest-Fehler in e und a von μ_R·v_R/v₃ (siehe 4).

## 2. Geprüfte Schranken und Gegenproben des Integrators

**Grobe Schranken (vor jedem Modell):**
- Hill-Abstand der Riesen: Δ/R_H,mut zwischen 4,2 und 13,8 (Tabelle in `giants_stab.out`); Hill-Grenze 2√3 = 3,46. Paar 3·10⁻³/3·10⁻³ bei 4,5/8,0 hat nur 4,4 (mit e: 3,7), bei 5,2/9,0 nur 4,2 (3,5): zu knapp (Rechnung zeigt Chaos).
- Überlappung (Wisdom 1980; Deck et al. 2013): 1,46·(μ₁+μ₂)^(2/7) = 0,13–0,34 gegen Δ/a_mittel = 0,53–0,67: Resonanzen erster Ordnung zwischen den Riesen überlappen nicht, für alle fünf Gruppen.
- Planet 3 gegenüber dem inneren Riesen: Δa/a = 0,78–0,82 gegen die Chaoszone 1,3·μ^(2/7) = 0,13–0,25: weit außerhalb.
- Säkularzeitskalen: 2π/g = 0,5–110 · 10³ a, also 10⁴–10⁷ Zyklen in 10⁹ a; 1 Gyr entspricht 1,46·10¹⁰ Umläufen von Planet 3 und 1,6·10⁹ Umläufen des inneren Riesen.
- Konsistenz der Eingaben: Gleichgewichtstemperatur 286,8 K (A = 0,3) bei a₀ nachgerechnet (S = 2 192 W/m²).

**Gegenproben des Integrators** (Skripte `ss_test.py`, Ausgaben `ss_*.out`, `load.py`):
- Sonne + Jupiter + Saturn (echtes G, 10⁴ a): Energiefehler max. |ΔE/E| = 2,5·10⁻⁹ (Schritt 5 d), 3,9·10⁻⁸ (20 d); Drehimpuls 2·10⁻¹³. Schrittweitenhalbierung verkleinert den Energiefehler um den Faktor 4 (4,9·10⁻⁹, 1,2·10⁻⁹, 3,0·10⁻¹⁰, 7,6·10⁻¹¹ bei 20/10/5/2,5 d) und den Ortsfehler Jupiter nach 10⁴ a um 4–5 (1,26·10⁻³, 3,0·10⁻⁴, 6,0·10⁻⁵ AU gegen 2,5 d): zweite Ordnung wie erwartet.
- Acht Planeten, 10⁵ a, Schritt 2 d: |ΔE/E| ≤ 1,1·10⁻⁸, |ΔL/L| ≤ 7,7·10⁻¹³ (Schritt 4 d: 4,4·10⁻⁸ / 2,5·10⁻¹³).
- Merkur: e schwankt in 10⁵ a zwischen 0,1951 und 0,2077 (Start 0,2056); Anfangssteigung de/dt = +2,3·10⁻⁵ pro Jahrhundert (JPL-Mittelwertrate +1,9·10⁻⁵; nur größenordnungsgleich, kein scharfer Test, da kurzperiodische Terme in der Steigung stecken).
- Mittlere heliozentrische Umlaufzeit über 3 000 a: Jupiter 4 331,0 d (real 4 332,6 d; −0,04 %), Saturn 10 680 d (real 10 759 d; −0,73 %). **Saturn passt nicht auf 1 %.** Ich führe das auf meine Startwerte zurück (Mittelwert-Elemente der JPL-Tabelle als osculierende Elemente behandelt), habe die Ursache aber nicht getrennt geprüft. Die Güte des Integrators belegen deshalb Energie, Drehimpuls und Konvergenz, nicht diese Perioden.
- Eigenes System, Schrittweite (`exp/D_conv_*`, Anordnung a = 5,0/10,0, 2·10⁴ a, 6 Planeten): dt = 0,25/0,5/1,0 d gibt |ΔE/E| = 4,6·10⁻⁹ / 1,9·10⁻⁸ / 7,6·10⁻⁸ (∝ dt²); e₃,max = 0,01158 / 0,01157 / 0,01157; Mittelwerts-Vektor von Planet 3 weicht um 5·10⁻⁵ bzw. 7·10⁻⁵ ab (0,5 % von e₃,max). **Die Phasen (mittlere Länge) sind nach 2·10⁴ a nicht konvergiert**; die säkularen Größen (e, i, a gemittelt) sind es.
- Systemläufe: |ΔE/E| ≤ 2·10⁻⁸ (a, c, d, e) bis 9·10⁻⁸ (b); |ΔL/L| ≈ 10⁻¹². Läufe mit Auswurf oder Beinahe-Begegnung (b2 bei 4,5/8,0 und e_R = 0,05: 10⁻⁵; (a) 4,5/8,0 antiparallel: 7·10⁻⁴ bis 1,2·10⁻³) sind nach dem Ereignis nicht mehr belastbar.
- Kopplung an die Säkulartheorie: Laplace-Lagrange (`seclib.py`, Laplace-Koeffizienten per Quadratur, e-Matrix A und i-Matrix B für alle 6 Planeten, 3 Mio. a) gegen N-Körper (Spalte "LL/N" in `ll_vs_nbody.txt`): e₃,max stimmt in den nicht resonanten Fällen auf 0–25 % (Verhältnis N/LL 0,9–1,15 für d, a, c L1), bei schweren oder nahe resonanten Paaren nicht (b1 L1 1,6; b2 L1 4,9).
- Das Zwillingsverfahren habe ich an einem chaotischen Fall (b2 4,5/8,0) und an regelmäßigen Fällen gegengeprüft (3.2).

## 3. Antworten je Frage

### 3.1 Frage 1: Stabilität und Exzentrizität von Grünhafen (Planet 3)

**Modell.** Laplace-Lagrange-Säkulartheorie für alle 6 Planeten (Skript `seclib.py`, `scan_sec2.py`) als Suchwerkzeug über ein Gitter a₁ = 4,0–5,5 (Schritt 0,1), a₂ = 7,0–10,0 (Schritt 0,25) für sieben Massenpaare und beide Phasen (`scan_sec2.csv`, 1 456 Punkte), danach N-Körper (nbody.c) mit allen vier Planeten und beiden Riesen für 10⁵–2·10⁵ a. Die N-Körper-Mittelung (Mittel über 24 Stichproben je 20 a) ist die "numerische Mittelung". Eine Rechnung mit der zweiten Näherung der Säkulartheorie habe ich nicht gemacht; sie ist durch die N-Körper-Läufe ersetzt.

**Zentrales Ergebnis (Lagen L1 = 4,5/8,0 und L2 = 5,2/9,0, Δϖ = 0, N-Körper; Volltabelle `tabelle1.md`):**

| Gruppe (μ₁/μ₂) | Lage a₁/a₂ | e₃,max bei e_R = 0,01 / 0,03 / 0,05 | e₃ Mittel (0,03) | i₃,max [°] (0,03) | Glutstein e max (0,03) | Heiße S. e max (0,03) | Kalte S. e max / i max (0,03) | e_R,krit für e₃ < 0,02 / < 0,06 | Periode e₃ (2π/A₃₃) |
|---|---|---|---|---|---|---|---|---|---|
| (a) 1e-3/3e-4 | 4,5 / 8,0 | 0,0116 / 0,0335 / 0,0555 | 0,0199 | 1,00 | 0,019 | 0,061 | 0,040 / 7,8° (!) | 0,018 / 0,054 | 6 842 a |
| (a) 1e-3/3e-4 | 5,2 / 9,0 | 0,0125 / 0,0354 / 0,0574 | 0,0199 | 0,91 | 0,023 | 0,140 | 0,036 / 1,6° | 0,017 / 0,052 | 10 459 a |
| (b) 1e-3/1e-3 | 4,5 / 8,0 | 0,0280 / 0,0801 / 0,1292 | 0,0517 | 1,25 | 0,005 | 0,035 | 0,037 / 3,0° | 0,007 / 0,022 | 6 190 a |
| (b) 1e-3/1e-3 | 5,2 / 9,0 | 0,0229 / 0,0622 / 0,1034 | 0,0414 | 1,16 | 0,004 | 0,012 | 0,038 / 1,6° | 0,009 / 0,029 | 9 401 a |
| (b) 3e-3/3e-3 | 4,5 / 8,0 | 0,0680 / 0,2186 / 0,4648 | 0,1078 | 1,26 | 0,003 | 0,023 | 0,127 / 3,1° | 0,003 / 0,009 | 2 129 a |
| (b) 3e-3/3e-3 | 5,2 / 9,0 | 0,0104 / 0,0187 / 0,0275 (zu kurzer Lauf, siehe Text) | 0,0112 | 1,16 | 0,003 | 0,007 | 0,038 / 1,7° | (0,033 / 0,12)* | 3 288 a |
| (c) 3e-4/1e-3 | 4,5 / 8,0 | 0,0104 / 0,0304 / 0,0505 | 0,0185 | 1,40 | 0,012 | 0,058 | 0,030 / 1,7° | 0,020 / 0,059 | 14 471 a |
| (c) 3e-4/1e-3 | 5,2 / 9,0 | 0,0247 / 0,0681 / 0,1027 | 0,0445 | 1,36 | 0,008 | 0,045 | 0,030 / 1,4° | 0,008 / 0,026 | 20 880 a |
| (d) 1e-3/1e-4 | 4,5 / 8,0 | 0,0073 / 0,0205 / 0,0340 | 0,0128 | 0,77 | 0,023 | 0,019 | 0,034 / 1,2° | 0,029 / 0,088 | 7 055 a |
| (d) 1e-3/1e-4 | 5,2 / 9,0 | 0,0074 / 0,0204 / 0,0336 | 0,0121 | 0,74 | 0,055 | 0,022 | 0,033 / 1,4° | 0,029 / 0,090 | 10 806 a |
| (d) 3e-3/1e-4 | 4,5 / 8,0 | 0,0070 / 0,0188 / 0,0309 | 0,0115 | 0,57 | 0,010 | 0,014 | 0,031 / 0,8° | 0,032 / 0,098 | 2 464 a |
| (d) 3e-3/1e-4 | 5,2 / 9,0 | 0,0072 / 0,0179 / 0,0289 | 0,0106 | 0,57 | 0,014 | 0,015 | 0,035 / 1,0° | 0,034 / 0,106 | 3 852 a |
| (e) 1e-4/1e-4 | 4,5 / 8,0 | 0,0142 / 0,0401 / 0,0661 | 0,0209 | 1,26 | 0,078 | 0,055 | 0,036 / 3,0° | 0,015 / 0,045 | 43 719 a |
| (e) 1e-4/1e-4 | 5,2 / 9,0 | 0,0104 / 0,0270 / 0,0438 | 0,0140 | 1,17 | 0,052 | 0,035 | 0,036 / 1,6° | 0,022 / 0,069 | 57 622 a |

(Laufdauer: (a) 2·10⁵ a, alle anderen 10⁵ a. *Die Zeile (b) 3e-3/3e-3 bei 5,2/9,0 ist nur scheinbar gut: die Säkulartheorie zeigt dort eine nahezu exakte Resonanz (Moden 3 252 und 3 285 a, Schwebung 3,2·10⁵ a) mit e₃,max → 2,0 in 3 Mio. a; der Lauf von 10⁵ a ist für das Anwachsen zu kurz. Dasselbe gilt für (b) 1e-3/1e-3 bei 5,2/9,0 (LL: 0,46) und (e) bei 5,2/9,0 (LL: 0,36). Für solche Zeilen gilt die Säkulartheorie, nicht der kurze Lauf.)

**Ablesbare Regeln.**
- e₃ ist die Summe aus erzwungener Exzentrizität (≈ 0,3–0,6 e_R) und der "freien" Schwingung, die entsteht, weil Planet 3 bei e ≈ 0 startet: e₃ schwingt von ≈ 0 bis ≈ 2 × erzwungen, Mittel ≈ 0,6 des Maximums, Minimum ≈ 0. Periode der Schwingung = Periode der Eigenpräzession 2π/A₃₃ (Tabelle) in Überlagerung mit der Riesenmode (17–50·10³ a).
- **Trend**: keiner. Weder in e₃ noch in a₃ (Drift |Δa₃/a₃| < 5·10⁻⁷ je 10⁵ a in den stabilen Läufen; der Peak-zu-Peak-Wert 2·10⁻⁴ … 10⁻³ ist kurzperiodisch bzw. Reflexartefakt, siehe 4). In den langen Läufen sind die Viertel-Maxima von e₃ gleich (0,0157 / 0,0157 / 0,0157 / 0,0157 über 4·10⁶ a in (d) 3e-3/1e-4 bei 4,5/8,0, e_R = 0,03, Δϖ = 180°; 0,0134 / 0,0128 / 0,0133 / 0,0131 über 2·10⁶ a in (a) bei 5,0/10,0).
- Neigung: i₃ relativ zur invarianten Ebene ändert sich um höchstens ±0,5° (z. B. 0,95° Start → 0,86–1,46°; (d) 0,73° → 0,72–0,78°); Perioden s-Moden 2–60·10³ a.
- **Halbachsen-Drift**: keiner nachweisbar (< 5·10⁻⁷ je 10⁵ a); Schwingung Δa₃/a₃ = 2·10⁻⁵ … 10⁻³ (zum Teil Reflexartefakt, der mit μ₁ wächst).
- Glutstein: e ≤ 0,02–0,08, i ≤ 0,9° (meist ≤ 2°; (e) bei 4,5/8,0: e 0,078, i 2,9°). Heiße Schwester: e₂,max bis 0,06 (a, L1, e_R = 0,03), 0,14 (a, L2), 0,25 (a, L2, e_R = 0,05); in (b), (d) ≤ 0,04. Kalte Schwester: e₄ ≤ 0,04–0,13 und i₄ bis 7,8° (a, L1); die Neigung ist im Lauf von (a) bei 4,5/8,0 die Vorstufe des Auswurfs.
- **Bis zu welchem e_R bleibt e₃ unter 0,02 bzw. 0,06 (Lagen L1/L2, ausgerichtet)**: (a) 0,017–0,018 bzw. 0,052–0,054; (c) 0,020/0,059 (L1); (d) 0,029–0,034 bzw. 0,088–0,106; (e) 0,015–0,022 bzw. 0,045–0,069; (b) nur 0,007–0,009 bzw. 0,022–0,029 (b1) und praktisch nie (b2 bei 4,5/8,0: 0,003/0,009). **Obergrenze der Aussage**: lineare Skalierung zwischen den Läufen mit e_R = 0,01, 0,03, 0,05 (Interpolation), für (b) mit Resonanz nur Spannen.

**Antiparallele Riesen-Exzentrizitätsvektoren (Δϖ = 180°) und gezielte Lage** (`tabelle2.md`, N-Körper 10⁵ a, alle Planeten, Samen 3):

| Anordnung | e_R | e₃,max | e₃ Mittel | i₃,max | e₂,max | e₄,max / i₄,max | Riesen-e max (1/2) |
|---|---|---|---|---|---|---|---|
| (a) 4,4/8,5 | 0,03 | 0,0142 | 0,0076 | 1,46° | 0,016 | 0,048 / 1,85° | 0,030 / 0,056 |
| (a) 4,4/8,5 | 0,05 | 0,0213 | 0,0119 | 1,44° | 0,024 | 0,090 / 1,93° | 0,050 / 0,094 |
| (a) 4,4/8,5 | 0,03, Δϖ = 0 | 0,0279 | 0,0169 | 1,51° | 0,033 | 0,035 / 1,79° | 0,033 / 0,030 |
| (a) 5,0/10,0 | 0,03 | 0,0132 | 0,0070 | 1,44° | 0,016 | 0,049 / 2,28° | 0,030 / 0,055 |
| (a) 5,0/10,0 | 0,05 | 0,0211 | 0,0113 | 1,42° | 0,026 | 0,085 / 2,37° | 0,050 / 0,092 |
| (a) 4,5/8,0 | 0,05 | 0,0299 | 0,0160 | 1,03° | 0,048 | **4,3 (Auswurf)** / 31° | 0,050 / 0,093 |
| (a) 5,2/9,0 | 0,05 | 0,0276 | 0,0149 | 0,90° | 0,131 | 0,047 / 1,56° | 0,051 / 0,094 |
| (d) 1e-3/1e-4 4,7/9,0 | 0,03 / 0,05 | 0,0165 / 0,0269 | 0,0095 / 0,0154 | 1,02° | 0,016 / 0,025 | 0,035 / 1,19° ; 0,059 / 1,21° | 0,030 / 0,067 ; 0,050 / 0,111 |
| (d) 3e-3/1e-4 4,9/8,75 | 0,03 / 0,05 | 0,0172 / 0,0282 | 0,0106 / 0,0165 | 0,78° | 0,015 / 0,026 | 0,046 / 1,61° ; 0,048 / 3,30° | 0,030 / 0,079 ; 0,050 / 0,138 |
| (d) 3e-3/1e-4 5,5/9,5 | 0,03 / 0,05 | 0,0164 / 0,0268 | 0,0100 | 0,77° | 0,016 | 0,025 / 0,66° | 0,030 / 0,084 ; 0,050 / 0,137 |
| (d) 3e-3/1e-4 4,5/8,0 (4·10⁶ a) | 0,03 | 0,0157 | 0,0099 | 0,81° | | 0,032 / 0,44° | 0,030 / 0,077 |
| (e) 1e-4/1e-4 5,4/8,0 | 0,03 | 0,0032 (π) / 0,0135 (0) | 0,0021 | 1,21° | 0,005 | 0,010 / 0,30° | 0,036 / 0,030 |
| (b) 1e-3/1e-3 5,5/8,75 | 0,03 | 0,0062 | 0,0024 | 1,50° | 0,004 | 0,143 / 2,06° | 0,089 / 0,063 |
| (b) 3e-3/3e-3 4,5/8,0 | 0,03 aus. (Zwilling) | 0,41 (chaotisch) | 0,22 | 8,8° | 0,16 | 0,15 / 4,9° | |

Regel: **e₃,max ≈ 0,42–0,56 · e_R bei Δϖ = 180°** (Vergleich ausgerichtet 0,9–1,25 e_R), die Ableitung der Säkulartheorie stimmt dabei auf 3 % mit dem N-Körper überein (a 4,4/8,5: LL 0,0210 bei e_R = 0,05, N-Körper 0,0213). Für (a) bei 4,4/8,5 mit antiparallelen Vektoren liegt e_R,krit(e₃ < 0,02) ≈ 0,047 und e_R,krit(e₃ < 0,06) rechnerisch bei 0,14; praktisch begrenzt hier die Kalte Schwester (e₄ ≈ 1,8 e_R, i₄ ≈ 1,9°) und das Anwachsen von e₂ (Riesen-e des äußeren Riesen wächst von 0,05 auf 0,094) die Eingabe auf etwa e_R ≤ 0,06–0,07. Für (d): e_R,krit(< 0,02) ≈ 0,036–0,037, (< 0,06) ≈ 0,11.

**Sicherheit**: Maximalwerte in den nicht resonanten, kurz geprüften Fällen hoch (±15 %, Phase und Samen untersucht nur in 1–2 Realisierungen); lineare Skalierung mit e_R mittel; Resonanz-/Instabilitätsaussagen mittel; Zahlen für (b2) gering (chaotisch).

### 3.2 Frage 2: Chaos

**Säkular.** Die Eigenfrequenzen (Laplace-Lagrange, `ll_periods.out`): Planet 3 hat eine Eigenfrequenz, die mit einer Riesenmode nahe zusammenfällt, wenn die Riesen gleich schwer sind: (b1 L1) 6 171 / 8 548 a, (b1 L2) 9 334 / 9 735 a, (b2 L2) 3 252 / 3 285 a, (e L2) 96 942 / 99 202 a. Das ist eine säkulare Resonanz (Amplitude LL 0,46 bzw. 2,0 bzw. 0,36). Bei ungleichen Massen (a, c, d) sind die Moden getrennt (Verhältnis ≥ 1,5).
Bei der Kalten Schwester fällt die Neigungsfrequenz (s₄) bei a₁ = 4,5/a₂ = 8,0 mit einer Riesenmode zusammen: i₄ bis 6,1° (LL) bzw. 7,6–8,0° (N-Körper), e₄ bis 0,14 (LL, antiparallel); der Lauf mit antiparallelem e_R = 0,05 wirft sie in < 10⁵ a aus (`exp/A_a_L1_e0.05_pi`), der Lauf mit e_R = 0,03 (Planeten 3, 4 + Riesen, dt = 1,2 d) pumpt e₄ ab 2,5·10⁵ a auf > 0,3 und wirft sie bei 1,4·10⁶ a aus (`exp/C_a_L1_long`); im Zwillingslauf mit anderen Anfangswinkeln der Kalten Schwester (Planeten 2, 3, 4, dt = 0,8 d) bleibt sie 10⁶ a lang gebunden (e₄ ≤ 0,136, i₄ ≤ 7,1°). Das Ereignis ist deterministisch (im Zwillingspaar `exp/Ctw_a_L1` tritt es bei beiden Läufen zum gleichen Zeitpunkt 252 904 a ein), also keine Folge von Rauschen, sondern der Anfangswinkel. Ergebnis: **a₁ ≈ 4,5 mit a₂ = 8,0 ist für die Kalte Schwester unsicher**; a₂ ≥ 8,5 entschärft es (i₄ ≤ 1,9°).

**Resonanzen mittlerer Bewegung.** `resonances.out` listet für jede Anordnung die Periodenverhältnisse. Planet 3 gegen Riesen: 9,5–12,9 (innen) und 22,6–27 (außen); es gibt keine Resonanz der Ordnung ≤ 6 innerhalb von 10 %; Resonanzen der Ordnung ≥ 8 haben Breiten < 10⁻⁶ (Pendelmodell). Heiße Schwester 16–21 und 38–45; Glutstein 38–50. Kalte Schwester gegen inneren Riesen: P-Verhältnis 3,29–4,93:
- a₁ = 4,0–4,1: ≈ 3,0–3,15, **3:1 (Ordnung 2), ausgeschlossen** (Eingabe zu a = 4 bestätigt).
- a₁ = 4,4: 3,52 = nahe 7:2 (Ordnung 5; relative Abweichung 0,7 %, Breite ≈ 10⁻⁴: harmlos).
- a₁ = 4,8: 4,015 = nahe 4:1 (Ordnung 3, Abweichung 0,4 %, Breite ≈ 1,6·10⁻³: liegt in der Breite, **meiden**).
- a₁ = 5,5: 4,93 nahe 5:1 (Ordnung 4, 1,5 %).
Riesenpaar: P₂/P₁ = 2,24–2,83 (nahe 7:3 2,333 und 12:5 2,4 für 4,5/8,0, Ordnung 4 bzw. 7: schwach).

**Chirikov.** Riesen gegeneinander: Δ/a_mittel = 0,53–0,67 gegen 1,46(μ₁+μ₂)^(2/7) = 0,13–0,34: keine Überlappung. Planet 3 gegen Riesen: Abstand 0,78–0,82 gegen 0,13–0,25: keine. **Überlappung säkularer Resonanzen** (die tatsächliche Gefahr) siehe oben: die Eigenfrequenz von Planet 4 liegt nahe der Riesenmoden.

**Zwillingsläufe** (`an_twin.py`, `exp/B_*`): 1 m Verschiebung der Halbachse von Planet 3 (4·10⁻¹⁰ relativ), 10⁶ a, Planeten 2, 3, 4 + Riesen, dt = 0,8 d, e_R = 0,03:

| Anordnung | Phase | Ort-Abstand/a bei 10³ / 10⁴ / 10⁵ / 10⁶ a | Potenzexponent (10⁴–10⁶ a) | Schranke Lyapunov-Zeit |
|---|---|---|---|---|
| (a) 4,5/8,0 | 180° | 6,3·10⁻⁵ / 5,8·10⁻⁴ / 5,7·10⁻³ / 5,7·10⁻² | 1,003 | > 1,3·10⁸ a |
| (a) 5,2/9,0 | 0° | 6,3·10⁻⁵ / 5,9·10⁻⁴ / 5,7·10⁻³ / 5,7·10⁻² | 1,003 | > 2,8·10⁷ a |
| (d) 3e-3/1e-4 4,5/8,0 | 180° | 6,2·10⁻⁵ / 5,8·10⁻⁴ / 5,8·10⁻³ / 5,8·10⁻² | 0,989 | (kein Überschuss messbar) |
| (b) 3e-3/3e-3 4,5/8,0 | 0° | 6,4·10⁻⁵ / **1,6·10⁻²** / **1,9 (gesättigt)** | – | **≈ 10³ a** (säkularer Vektor 5·10⁻⁹ → 4·10⁻³ in 9·10³ a) |

Die lineare Zunahme (Exponent 1,00) ist das Auseinanderlaufen der mittleren Länge durch die Halbachsendifferenz, kein Chaos; ein Anteil e^(t/T_L) hätte bei T_L < 10⁷ a das Verhältnis d(10⁶ a)/d(10⁵ a) über 10 hinaus erhöht: gemessen 10,07 (1,007×10), 10,32, 9,55 → untere Schranke T_L ≳ 3·10⁷ a (konservativ; der Wert 10⁸–10¹⁰ ist rauschbegrenzt). Die säkularen Vektoren (h, k, p, q) der Zwillinge wachsen ebenfalls mit Exponent 1,00 (0,98–1,08).

**Längste Läufe** (Planet 3, alle vollständig):
- 4,0·10⁶ a (5,8·10⁷ Umläufe): (d) 3e-3/1e-4 bei 4,5/8,0, e_R = 0,03, Δϖ = 180°, Planeten 3, 4 + Riesen, dt = 1,2 d, |ΔE/E| = 3,8·10⁻⁸. Quasiperiodisch, alle Viertel gleich.
- 2,0·10⁶ a (2,9·10⁷ Umläufe): (a) 5,0/10,0, e_R = 0,03, Δϖ = 180°, alle sechs Planeten, dt = 0,6 d, |ΔE/E| = 2,9·10⁻⁸; Viertel-Maxima 0,0134 / 0,0131 / 0,0133 / 0,0127. 
- 1,0·10⁶ a (1,46·10⁷ Umläufe): Empfehlung (a) 4,4/8,5, e_R = 0,03, Δϖ = 180°, alle sechs Planeten, dt = 0,6 d, |ΔE/E| = 3,3·10⁻⁸; Viertel-Maxima e₃ 0,0141 / 0,0132 / 0,0129 / 0,0137, e₂ ≤ 0,018, e₄ ≤ 0,047, i₄ ≤ 1,94°, a₃ = 1,00002 a₀ konstant. Vollständig durchgelaufen.
- 10⁶ a: drei Zwillingspaare (Tabelle oben).
Das sind ≤ 0,4 % von 1 Gyr. Der längste Lauf ist also 4·10⁻³ des Zeitraums, auf den die Frage zielt.

**Urteil (Planet 3).** Regelmäßig (quasiperiodisch) in (a) 4,4/8,5, (a) 5,0/10, (d) in allen geprüften Lagen und (e): Lyapunov-Zeit nicht messbar, T_L ≳ 3·10⁷ a (≳ 4·10⁸ Umläufe). **Chaotisch** (T_L ≈ 10³ a) bei (b) 3·10⁻³/3·10⁻³ bei 4,5/8,0 und säkular resonant bei (b1/b2) bei 5,2/9,0. Bei (a) 4,5/8,0 ist Planet 3 selbst regelmäßig, aber die Kalte Schwester ist es nicht (siehe oben); danach wird auch Planet 3 gestört. Das **eigentliche Risiko für 10⁹ a** liegt in langsamer chaotischer Diffusion mit T_L > 3·10⁷ a; das rechne ich nicht und schließe es nicht aus. Sicherheit: mittel (mit den untersuchten Anfangsphasen), für die Kalte Schwester gering bis mittel (eine empfindliche Phasenabhängigkeit zeigt, dass andere Anfangswinkel andere Ergebnisse geben können).

### 3.3 Frage 3: Gürtel und Eisgürtel

**Modell.** Testkörper (150 + 100, 100 in den Langläufen), dt = 2,5–3 d (Perihel-Auflösung bei e > 0,3 grob; "e > 0,3 oder entfernt" ist daher ein Maß für "stark angeregt", nicht für eine gesicherte Verlustrate), 5·10⁴ a (≈ 8·10⁴ Umläufe des inneren Riesen) bzw. 2·10⁵ a. Auswertung `an_belt3.py`, `belt_summary.txt`.

**Lagen der Lücken** (innere Resonanz des Gürtelkörpers mit dem inneren Riesen, p:q = Umläufe Körper : Umläufe Riese; a_res = a₁ (q/p)^(2/3)):

| a₁ | 3:1 | 7:2 | 5:2 | 7:3 | 2:1 |
|---|---|---|---|---|---|
| 4,4 | 2,12 | 1,91 | 2,39 | 2,50 | 2,77 |
| 4,5 | 2,16 | 1,95 | 2,44 | 2,56 | 2,83 |
| 4,7 | 2,26 | 2,04 | 2,55 | 2,67 | 2,96 |
| 4,9 | 2,36 | 2,13 | 2,66 | 2,79 | 3,09 |
| 5,0 | 2,40 | 2,17 | 2,71 | 2,84 | 3,15 |
| 5,2 | 2,50 | 2,26 | 2,82 | 2,95 | 3,28 |
| 5,5 | 2,64 | 2,39 | 2,99 | 3,13 | 3,46 |

Der Kern 2,4–2,6 enthält bei a₁ = 4,5 die Resonanzen 5:2 (2,44) und 7:3 (2,56); bei a₁ = 4,4 liegt 5:2 am Rand (2,39), 7:3 mittig (2,50); bei a₁ = 4,7–4,9 liegt 3:1 bei 2,26–2,36 (unter dem Kern), 5:2 bei 2,55–2,66 (am oberen Rand); bei a₁ = 5,0–5,2 sitzt 3:1 **im** Kern (2,40–2,50, zweite Ordnung, breite Lücke); bei a₁ = 5,5 liegt 3:1 bei 2,64 knapp über dem Kern, aber ν₅/ν₆-ähnliche Säkularresonanzen verwüsten dann den inneren Gürtel (siehe unten). Kein a₁ ist frei von Resonanzen; die günstigsten sind a₁ = 4,4–4,7.

**Säkulare Gürtelresonanzen** (`secres_belt.out`, `secres_scan.out`): Wo die Präzessionsfrequenz eines Gürtelkörpers gleich einer Riesenmode ist: bei (a) mit a₂ = 1,9 a₁ und bei (d) für a₁ ≤ 5,2 **keine** im Bereich 1,9–3,2 a₀; ab a₁ = 5,4 (bei a₂ = 10) liegen die Analoga von ν₆ bei 1,99–2,15 a₀ (also wie das reale ν₆ am inneren Rand des Hauptgürtels); (b), (b2) bei 2,04/2,19, (c) bei 2,66–2,74 (im Gürtel).

**Ergebnisse der Läufe (5·10⁴ a; Anteil "entfernt oder e > 0,3"):**

| Anordnung (a₁/a₂, μ₁/μ₂) | Gürtel 2,2–3,0 | Kern 2,4–2,6 | Eisgürtel 12–30 (davon 12–15) | auffällig |
|---|---|---|---|---|
| (a) 4,5/8,0, 10⁻³/3·10⁻⁴ | 3 % (1 % entfernt) | 2 % | 1 % (6 %) | Bin 2,8–2,9 (2:1): 18 % |
| (a) 4,4/8,5 (N1) | 2 % | 0 % | 3 % (18 %) | 2:1-Bin 12 %, 3:1-Bin 7 % |
| (a) 5,0/10,0 | 2 % | 7 % | 7 % (**41 %**) | 3:1 bei 2,40 am Kernrand (11 % im Bin 2,4–2,5) |
| (a) 5,5/9,75 | 12 % (2,1–2,4: 50–90 % in 2·10⁵ a) | 2 % | 7 % (41 %) | inneren Gürtel zerstört (ν-Resonanz, 4:1 bei 2,18) |
| (b) 4,5/8,0, 10⁻³/10⁻³ | 4 % | 2 % | 0 % | 2:1: 24 % |
| (b) 4,5/8,0, 3·10⁻³/3·10⁻³ | **39 %** (13 % entfernt) | 15 % | 8 % (**47 %**) | Chaos |
| (c) 4,5/8,0, 3·10⁻⁴/10⁻³ | 1 % | 0 % | 1 % | ν-Resonanz bei 2,66–2,74, 5:2-Bin 9 % |
| (d) 5,5/9,5, 3·10⁻³/10⁻⁴ | 6 % (3 % entfernt) | 0 % | 3 % (18 %) | 3:1/7:2 |
| (d) 4,9/8,75 (N2), 3·10⁻³/10⁻⁴ | 7 % | 0 % | 0 % | Bin 2,3–2,4: 33 % (3:1 bei 2,36), Bin 2,6–2,7: 27 % (5:2 bei 2,66) |
| (d) 4,7/9,0 (N3), 10⁻³/10⁻⁴ | 1 % | 2 % | 2 % (12 %) | 3:1/5:2-Bins 5–6 % |
| (e) 5,4/8,0, 10⁻⁴/10⁻⁴ | 0 % | 0 % | 0 % | – |
| (a) 4,4/8,5 Langlauf 2·10⁵ a | 6 % (2 % entfernt) | 0 % | – | Bins 2,1–2,2 (3:1) 16 %, 2,3–2,4 (5:2) 15 %, 2,8–2,9 10 % |

**Wie schnell leeren sie sich?** Erste Verluste nach 4·10³ … 4,6·10⁴ a; in 5·10⁴ a sind höchstens 1–3 % der Körper aus dem Gürtel entfernt (außer b2 mit 13 %), aber 2–18 % in einzelnen Resonanzbins stark angeregt (e > 0,3). Das entspricht bei (a) 4,4/8,5 etwa 8·10⁴ Umläufen des inneren Riesen; die breiten Lücken (2:1, 3:1) beginnen sich also gerade zu öffnen. Extrapolation auf 10⁹ a (rund 2·10⁴ mal länger): **2:1 und 3:1 laufen leer** (Breite ±0,05–0,07 a₀ um die Resonanz, grob 10–20 % des Gürtels), 5:2 und 7:3 öffnen sich als schmale Lücken (±0,03–0,05 a₀), schwache Resonanzen (7:2, 4:1) kaum. Das ist eine Extrapolation mit Sicherheit gering.
**Eisgürtel**: wegen a₂ = 8,5–10 ist der innere Rand (12–15 a₀) bei Riesen mit a₂ ≥ 9,75 und μ₂ ≥ 3·10⁻⁴ unter Beschuss: Abstand der Perihelien (e = 0,1 bei 12 a₀: q = 10,8) zum Apohel des Riesen (e_R = 0,05: 10,5) beträgt bei a₂ = 10 nur 0,6 R_Hill (`giants_stab.out`), bei a₂ = 8,5 aber 4,8 R_Hill. 41 % der Körper bei 12–15 a₀ werden bei a₂ = 10 und 9,75 in 5·10⁴ a stark angeregt, 18 % bei a₂ = 8,5 mit 3·10⁻⁴, 12 % bei a₂ = 9,0 mit 10⁻⁴, 0 % bei a₂ = 8,75 mit 10⁻⁴, 47 % bei 8,0 mit 3·10⁻³. Alle Körper jenseits 15 a₀ blieben in 5·10⁴ a (≈ 10⁴ Umläufe bei 20 a₀) unbewegt; über 10⁹ a kann ich das nicht belegen. **Der Eisgürtel verträgt sich mit a₂ ≤ 8,5–9,0 und μ₂ ≤ 3·10⁻⁴**; 12 a₀ als inneren Rand würde ich bei a₂ ≥ 9,5 auf ≥ 14 a₀ verlegen.
**Verträglichkeit des Kerns mit den Lagen**: a₁ ≈ 4,4–4,7 (N1, N3, a 4,5/8,0): Kern praktisch unberührt in 5·10⁴ a, 5:2/7:3 öffnen langsam schmale Lücken; a₁ = 4,9 (N2): 3:1-Gap (33 % im Bin 2,3–2,4) und 5:2 (27 % im Bin 2,6–2,7) rahmen den Kern; a₁ = 5,0–5,2: 3:1 im Kern; a₁ ≥ 5,4: ν₆-Analogon zerstört den inneren Gürtel (2,1–2,4 a₀). Sicherheit mittel (Kern 2,4–2,6 bei a₁ = 4,4–4,7), gering (Extrapolation auf 10⁹ a).

### 3.4 Frage 4: Klima

Rechnung `climate.py`: S₀ = 2 192 W/m², T_eq = 286,8 K (A = 0,3; S(1−A)/(4σ))^(1/4); S ∝ 1/r² längs der Bahn.

| e₃ | S_Peri / S_Apo [W/m²] | ΔT_eq (Peri − Apo) | T_max / T_min | mittlerer Fluss 1/√(1−e²) − 1 | ΔT_mittel |
|---|---|---|---|---|---|
| 0,0116 | 2 244 / 2 142 | 3,3 K | 288,5 / 285,1 K | 7·10⁻⁵ | 0,005 K |
| 0,02 | 2 283 / 2 107 | 5,7 K | 289,7 / 284,0 K | 2·10⁻⁴ | 0,014 K |
| 0,0335 | 2 347 / 2 052 | 9,6 K | 291,7 / 282,1 K | 5,6·10⁻⁴ | 0,04 K |
| 0,0555 | 2 457 / 1 968 | 16,0 K | 295,1 / 279,2 K | 1,5·10⁻³ | 0,11 K |
| 0,06 | 2 481 / 1 951 | 17,3 K | 295,8 / 278,6 K | 1,8·10⁻³ | 0,13 K |

Die Schwankung ist ±(4 e) in S, ±(e) in T relativ; die **Jahreszeit** (Bahnperiode 25 d) ist die einzige große Wirkung, der **Jahresmittelwert** ändert sich um < 0,2 % (< 0,13 K). Die Wärmeträgheit der 10-bar-Xenonatmosphäre (Spaltenmasse p/g = 1,0·10⁵ kg/m², c_p(Xe) = 158 J kg⁻¹ K⁻¹, g = 9,8 m/s²) gibt eine Strahlungszeit von 35 d = 1,4 Umläufen (ωτ ≈ 9): die Amplitude der Jahreszeit in der Oberfläche wird auf etwa 10–20 % des Strahlungsgleichgewichts gedämpft (grobe Abschätzung, abhängig vom Treibhauseffekt, den ich nicht kenne).
**Wie schnell**: e₃ schwingt zwischen ≈ 0 und e₃,max mit der Periode aus Tabelle 3.1 (2,1–10,5·10³ a für Jupiter-Saturn-artige und schwere Paare, 14–58·10³ a bei leichten); größte Änderungsrate |de/dt| ≈ π e_max/P = 5·10⁻⁶ a⁻¹ (e_max 0,0116, P 6 842 a) bis 3,9·10⁻⁵ a⁻¹ ((d) 3e-3/1e-4 bei e_max 0,031, P 2 464 a); das sind 1,5 bis 11 K je 1 000 a in der Differenz Peri − Apo. Der Wechsel kommt also über Jahrtausende (Eiszeit-artige Zeitskala), nicht über Jahrhunderte.
**Bahnebene**: Neigung gegen die invariante Ebene schwankt um ±0,1–0,5° (z. B. 0,95° → 0,86–1,46°, ±0,3° bei (d)); Periode 2–60·10³ a. Auf die Einstrahlung wirkt das nicht; auf die Schiefe der Drehachse (Präzession, Spin-Bahn-Resonanzen) wirkt es möglicherweise (nicht gerechnet, die beiden Monde stabilisieren die Achse typisch). **Sicherheit**: Einstrahlung hoch; Temperaturverlauf an der Oberfläche gering (Atmosphäre unbekannt).

### 3.5 Frage 5: Die Riesen selbst

**Skalierung (G' = 100 G).** Gleichgewicht: dP/dr = −ρ G' m/r², dm/dr = 4πr²ρ. Zustandsgleichung ρ(P, T) hängt nicht von G ab. Mit r' = r/10, m' = m/1000 (gleiche ρ(P)-Verteilung) liefert G' = 100 G dieselben Gleichungen wie G. Also ist ein Körper der Masse M' bei G' strukturgleich zu einem echten Planeten der Masse M_real = 1000 M' mit Radius R_real = 10 R'. Unverändert bleiben T, P, ρ, H/R, Fluchtgeschwindigkeit v_esc = √(2G'M'/R') = √(2 G M_real/R_real) und das Verhältnis v_esc/c_s. Die Schwerebeschleunigung wird 10×. Schranke: Wärmeinhalt/Abkühlzeit (Kelvin-Helmholtz) skaliert anders; nicht gerechnet.

**Massen (Erde-äquivalent):** μ = 10⁻⁴ ↔ 0,30 M_⊕; 3·10⁻⁴ ↔ 0,89; 10⁻³ ↔ 2,96; 3·10⁻³ ↔ 8,9 M_⊕. Jupiter wäre μ = 0,11.

**Radien (`giants_phys.out`, Kern + H₂/He-Hülle, in km bei G' = 100 G; Hüllenanteil f als Massenanteil; Kernfall "Gestein" bzw. "Gestein + 50 % Wasser"):**

| μ | M [kg] | ohne Hülle | f = 1 % | f = 3 % | f = 10 % | f = 20 % |
|---|---|---|---|---|---|---|
| 10⁻⁴ | 1,77·10²¹ | 460–640 | 1 240–1 430 | 1 960–2 140 | 3 500–3 700 | 5 050–5 230 |
| 3·10⁻⁴ | 5,3·10²¹ | 620–860 | 1 240–1 490 | 1 810–2 050 | 3 040–3 280 | 4 260–4 510 |
| 10⁻³ | 1,77·10²² | 850–1 200 | 1 340–1 680 | 1 780–2 120 | 2 730–3 080 | 3 680–4 020 |
| 3·10⁻³ | 5,3·10²² | 1 150–1 610 | 1 530–1 990 | 1 880–2 340 | 2 640–3 100 | 3 400–3 860 |

Die Eingabe "Radius 1 200–1 500 km für ≤ 2·10²² kg" entspricht damit einem Körper mit etwa 0–1 % Hülle (Eis-/Gestein-Kern) bis höchstens etwa 1 % H₂/He über Gesteinskern: **plausible Komposition: Gesteins-Wasser-Kern mit dünner (≲ 1–3 %) bis mäßiger (≲ 10 %, nur ab 10⁻³) H₂/He-Hülle**; ein Körper mit > 50 % H₂/He bräuchte μ ≳ 0,05–0,1. Bei 3·10⁻³ sind 5–20 % H₂/He (Mini-Neptun, 8,9 M_⊕-Äquivalent, R ≈ 2 600–3 900 km) möglich; "Eisriese" im Neptun-Sinn (50–70 % Wasser, 15 % Hülle) wäre dort mit 8,9 M_⊕ eher ein "Mini-Neptun". Für μ < 10⁻³ (< 3 M_⊕) liegt die Formel von Lopez & Fortney außerhalb ihres Geltungsbereichs (Sicherheit gering). Ob sich eine Hülle bei diesen Massen bilden konnte (Akkretion), prüfe ich nicht.

**Gleichgewichtstemperatur** (A = 0,3; Fluss L/(4πa²)): 143 K (a = 4), 135 K (4,5), 126 K (5,2), 101 K (8), 96 K (9), 91 K (10); Flüsse 108 W/m² (4,5) und 27 W/m² (9).

**Entweichen (Jeans, H₂; Exobasis bei 1,1 R; Exobasen-Temperatur als Vielfaches von T_eq, da keine Korona und kein Wind gesetzt sind, rechne ich 1–4 T_eq, XUV-Heizung unbekannt):**

| μ | R [km] | a [a₀] | v_esc [km/s] | T_eq [K] | λ(H₂) bei T_eq / 2 T_eq / 4 T_eq | Jeans-Verlust in 1 Gyr bei 2 T_eq / 4 T_eq [kg] | 3 %-Hülle [kg] |
|---|---|---|---|---|---|---|---|
| 10⁻⁴ | 500 | 9 | 6,9 | 96 | 54 / 27 / 14 | 10⁹ / 3·10¹⁴ | 5,3·10¹⁹ |
| 10⁻⁴ | 900 | 9 | 5,1 | 96 | 30 / 15 / 7,6 | 10¹⁴ / 7·10¹⁶ | 5,3·10¹⁹ |
| 3·10⁻⁴ | 1 000 | 8 | 8,4 | 101 | 77 / 38 / 19 | 5·10⁴ / 4·10¹² | 1,6·10²⁰ |
| 10⁻³ | 1 300 | 4,5 | 13,5 | 135 | 148 / 74 / 37 | 10⁻¹⁰ / 4·10⁵ | 5,3·10²⁰ |
| 10⁻³ | 1 900 | 4,5 | 11,2 | 135 | 101 / 51 / 25 | 1 / 4·10¹⁰ | 5,3·10²⁰ |
| 3·10⁻³ | 2 000 | 4,5 | 18,8 | 135 | 289 / 144 / 72 | < 10⁻⁹ | 1,6·10²¹ |

Die Exobasen-Temperatur, bei der λ(H₂) = 15 wird, liegt bei 190–350 K (10⁻⁴), 520 K (3·10⁻⁴), 910–1 330 K (10⁻³), 2 600 K (3·10⁻³); bei λ = 15 liegt der Jeans-Verlust bei 10¹⁴–10¹⁵ kg/Gyr, also ≤ 0,2 % einer 3 %-Hülle. Hydrodynamisches Abströmen scheidet aus: v_esc/c_s = 8,7 (10⁻⁴, R = 900 km) bis 25 (3·10⁻³); Bondi-Radius ≥ 1,7·10⁷ m ≫ R, Hill-Radius 7·10⁸–10⁹ m ≫ Bondi-Radius. Selbst bei solarem XUV-Fluss (Setzung "keine Korona" macht ihn real viel kleiner) wäre energiebegrenzter Verlust ≤ 3,4·10⁻⁵ M je Gyr. **Antwort: die H₂/He-Hülle hält über 10⁹ a bei allen Massen von 10⁻⁴ bis 3·10⁻³ (λ ≥ 8 selbst bei 4 T_eq), solange die Exobasen-Temperatur nicht über ≈ 5 T_eq (bei 10⁻⁴), 10 T_eq (bei 10⁻³) steigt. Wasserstoff aus dem leichtesten Körper (10⁻⁴, R = 900 km, 5,1 km/s) hat die kleinste Sicherheit (mittel-gering); He hält besser.** Sicherheit mittel (Jeans-Näherung, nur thermische Verluste; keine Chemie, keine Impakte).
Fluchtgeschwindigkeiten und Radien (in der Tabelle oben): 5,1–6,9 km/s (10⁻⁴), 8,4 km/s (3·10⁻⁴), 11–13,5 km/s (10⁻³), 17,5–18,8 km/s (3·10⁻³).

### 3.6 Frage 6: siehe Abschnitt 5

## 4. Was das Ergebnis kippen könnte, und was ich nicht rechnen konnte

- **Zeitraum**: der längste Lauf deckt 4·10⁶ a (0,4 %). Langsame chaotische Diffusion über 10⁹ a, Arnold-Diffusion und seltene Resonanzdurchgänge sind unbewiesen. Die untere Schranke T_L ≳ 3·10⁷ a ist eine Grenze der Messbarkeit, kein Beweis der Stabilität.
- **Phasenabhängigkeit der Kalten Schwester**: nur 1–3 Anfangswinkel-Realisierungen je Anordnung (Samen 1 und 3). Die Anordnung (a) 4,5/8,0 zeigt, dass bei gleichen Massen und Lagen ein Anfangswinkel Auswurf (2 Läufe) oder 10⁶ a Stabilität (1 Lauf) ergibt. Die empfohlenen Anordnungen habe ich nur mit Samen 3 (4,4/8,5: zusätzlich ein Lauf über 10⁶ a) geprüft; ein Test mit 10–20 Anfangswinkeln fehlt.
- **Gleiche e_R der Riesen** und feste i-Werte (0,3°/0,9°): andere Kombinationen (z. B. e₁ ≠ e₂) nicht geprüft; die Säkulartheorie zeigt, dass die Phase Δϖ den Faktor 2 bei e₃ ausmacht.
- **Hohe Riesen-Exzentrizität im Verlauf**: bei antiparallelem Start wächst e des äußeren Riesen von 0,05 auf 0,09–0,14 (leichter äußerer Riese). Die Hill-Reserve (7–8,8 R_H) trägt das, aber e₄ der Kalten Schwester wird 1,8 e_R.
- **Reflexartefakt**: die DH-Elemente entfernen den Schwerpunktsanteil der Riesen nicht ganz; Fehler in e₃ ≈ μ_R·v_R/v₃ = 4·10⁻⁴ (μ = 10⁻³) bis 1,4·10⁻³ (3·10⁻³), und in a₃/a₃ bis 2,7·10⁻³ (Spitze zu Spitze bei μ = 3·10⁻³). Sichtbar als a₃-Schwankung 5·10⁻³ in (d) 3e-3/1e-4 bei 4,9/8,75.
- **Nicht gerechnet**: Gezeiten im Planet-3-Mond-System (großer Mond bei 3 000–4 600 km), Abplattung des Sterns, Schiefe der Drehachse und ihre Präzession, Einfluss der Monde auf a₃/e₃, kollisionale Entwicklung der Gürtel, Wechselwirkung der Gürtelkörper, Migration/Gas, Wechselwirkung der Riesen mit einem Gaskörper-Rest, Entstehung der Hülle (Akkretion bei μ < 10⁻³), Kelvin-Helmholtz-Kühlung. Zweite Näherung der Säkulartheorie: ersetzt durch N-Körper-Läufe.
- **Gürtel**: 100–250 Testkörper, dt = 2,5–3 d, 5·10⁴–2·10⁵ a (≤ 2·10⁻⁴ des Zeitraums); die Verluste in 10⁹ a sind Extrapolationen. Die Gürtel-Läufe enthalten nur Planet 3, 4 und die Riesen (Planeten 1, 2 mit μ = 3·10⁻⁷ weggelassen).
- **Säkulartheorie** ist linear: sie überschätzt nahe an Resonanzen (b1 L2, b2 L2, e L2: LL 0,36–2,0 gegen N-Körper 0,04–0,10 in 10⁵ a) und unterschätzt schwere Paare (b2 L1 N/LL = 4,9). Der N-Körper-Lauf von 10⁵ a sieht langsam anwachsende Resonanzen (Schwebung 3,2·10⁵ a bei b2 L2) nicht.
- **Eingabewiderspruch**: "Jupiter-Saturn-artig" ist in der Struktur unmöglich (Abschnitt 0, 3.5); e₃ ≲ 0,02 mit e_R = 0,05 widerspricht sich bei ausgerichteten Vektoren (0,055–0,057) und erfüllt sich nur bei antiparallelen (0,021).

## 5. Empfehlung und Auswege nach Rang

**Kriterien**: (i) e₃,max ≤ 0,02 bei e_R ≥ 0,03, ≤ 0,06 bei e_R = 0,05; (ii) Heiße und Kalte Schwester: e ≤ 0,1, i₄ ≤ 2,5°, keine Resonanz mit den Riesen; (iii) Hill-Reserve ≥ 5 R_H, keine säkulare Resonanz der Säkulartheorie; (iv) Planet 3 regelmäßig in den Zwillings- und Langläufen; (v) Gürtel-Kern und Eisgürtel; (vi) Nähe zu Jupiter-Saturn.

| Rang | Anordnung | Werte | Bilanz |
|---|---|---|---|
| **1 (Jupiter-Saturn-nächste)** | **(a)** μ₁ = 10⁻³ bei **4,4 a₀**, μ₂ = 3·10⁻⁴ bei **8,5 a₀**, e_R ≤ 0,05 (besser 0,03), **ϖ₂ − ϖ₁ = 180°**, i = 0,3°/0,9° | N-Körper 10⁵ a: e₃,max = 0,014 (e_R 0,03), 0,021 (0,05); e₂ ≤ 0,024; e₄ ≤ 0,09, i₄ ≤ 1,9°; Hill 8,4 R_H; Massenverhältnis 3,3 (Jupiter/Saturn 3,34), Bahnverhältnis 1,93 (1,83), Periodenverhältnis 2,69 (2,49); Gürtel 5·10⁴ a: Kern unberührt, Lücke 2:1 bei 2,77, 3:1 bei 2,12 (außerhalb); Eisgürtel 12–15: 18 % angeregt | Sicherheit mittel. Lauf über 10⁶ a mit e_R = 0,03, Samen 3: stabil (Viertel-Maxima 0,0141, 0,0132, 0,0129, 0,0137). |
| 1b | (a) 5,0/10,0, e_R ≤ 0,05, 180° | 2·10⁶ a quasiperiodisch (e₃ 0,013 bei e_R 0,03), aber 3:1 bei 2,40 am Kernrand (7 % im Kern) und Eisgürtel-Innenrand 41 % angeregt, Hill-Spalt zum Eisgürtel 0,6 R_H | Sicherheit mittel; nur mit Eisgürtelrand ≥ 14 a₀ |
| 2 | **(d)** μ₁ = 10⁻³ bei 4,7, μ₂ = 10⁻⁴ bei 9,0, e_R ≤ 0,03–0,04, 180° | e₃,max = 0,0165 (0,03), 0,027 (0,05); e₄ ≤ 0,06, i₄ ≤ 1,2°; Hill 8,8; Gürtel 1 %, Kern 2 %, Eis-Rand 12 % | "Gasriese innen + Eisriese außen" im Massenverhältnis 10; Sicherheit mittel |
| 3 | **(d)** μ₁ = 3·10⁻³, μ₂ = 10⁻⁴, a = 4,5/8,0 (oder 4,9/8,75), e_R ≤ 0,03, 180° | 4·10⁶ a regelmäßig (4,5/8,0), e₃ = 0,0157; aber Hill nur 5,5 R_H; bei 4,9/8,75: 3:1-Lücke bei 2,36 und 5:2 bei 2,66 (Bins 33 % / 27 %) | schwerster innerer Körper (8,9 M_⊕-Äquivalent); Sicherheit mittel |
| 4 | **(e)** μ₁ = μ₂ = 10⁻⁴ bei 5,4/8,0, 180° | e₃ = 0,003 (e_R 0,03); Gürtel und Eis ungestört; e₁ bis 0,078, i₁ 3° | Stabilste Lösung, aber "leichte Neptune" (0,3 M_⊕), nicht der Wunsch; **auf 4,5/8,0 und 5,2/9,0 wegen Säkularresonanz meiden** |
| 5 | (c) μ₁ = 3·10⁻⁴, μ₂ = 10⁻³ bei 5,4/8,0 | e₃,max 0,017 (e_R 0,03) bei 180°; innerer Riese wird auf e = 0,06–0,105 gepumpt; ν-Resonanz bei 2,66–2,74 in der Gürtelmitte (bei 4,5/8,0) | gering; Hill 5,1 R_H bei 5,4/8,0 |
| 6 | (b1) μ₁ = μ₂ = 10⁻³ bei 5,5/8,75, 180°, e_R ≤ 0,03 | e₃ = 0,0062, aber e₄ = 0,143, Riesen-e bis 0,09, Hill 5,2 R_H, Säkularresonanz im Gürtel bei 2,04–2,19 (bei 4,5/8,0) | gering; nur mit weiterer Prüfung |
| **scheidet aus** | (b2) 3·10⁻³/3·10⁻³ | bei 4,5/8,0: Lyapunov-Zeit ≈ 10³ a, e₃ → 0,22–0,46, Gürtel 39 % angeregt; bei 5,2/9,0: Säkularresonanz (Moden 3 252/3 285 a), Hill 4,2 R_H | |
| **scheidet aus** | (a) 4,5/8,0 mit e_R ≥ 0,03 antiparallel (Kalte Schwester ausgeworfen), jede Anordnung mit a₁ = 4,0–4,1 (3:1), (b1)/(e) bei 5,2/9,0 (säkular resonant), a₁ ≥ 5,4 (ν₆ zerstört den inneren Gürtel 2,1–2,4), a₂ ≥ 9,5 bei Eisgürtel ab 12 | |

**Die Jupiter-Saturn-nächste tragende Anordnung** ist Rang 1: μ₁ = 10⁻³, μ₂ = 3·10⁻⁴, a₁ = 4,4 a₀, a₂ = 8,5 a₀, e_R = 0,03–0,05, antiparallele Exzentrizitätsvektoren.

**Auswege nach Rang, wenn etwas davon nicht tragen soll**
1. Soll e_R = 0,05 mit **ausgerichteten** Vektoren bleiben (wie Jupiter und Saturn heute), dann bleibt e₃ bei 0,055 (< 0,06, aber > 0,02) und Heiße Schwester e₂ bis 0,10–0,25: Anordnung (d) 3·10⁻³/10⁻⁴ gibt dort 0,031 (e_R = 0,05), also die geringste e₃ bei ausgerichteten Vektoren.
2. Ist e₃ < 0,02 Pflicht bei e_R = 0,05: antiparallel, und dann (a) 4,4/8,5 (0,0213, an der Grenze; e_R = 0,045 hält 0,019) oder (d) mit e_R ≤ 0,036.
3. Wenn die Kalte Schwester stabil bleiben muss: a₂ ≥ 8,5 bei a₁ = 4,5, oder a₁ = 4,4/4,7 mit a₂ = 8,5–9, nicht a₁ = 4,5/a₂ = 8,0 und nicht a₁ = 4,8 (4:1).
4. Wenn der Eisgürtel ab 12 a₀ unberührt bleiben soll: a₂ ≤ 8,5 und μ₂ ≤ 10⁻⁴ (0 % Anregung bei 8,75 mit 10⁻⁴) oder den Rand auf 14–15 a₀ setzen.
5. Wenn der Kern 2,4–2,6 unberührt bleiben soll: a₁ = 4,4–4,7; a₁ = 5,0–5,2 legt 3:1 in den Kern.
6. Wenn mehr Masse nötig ist: (d) 3·10⁻³ innen, 10⁻⁴ außen; nicht beide 3·10⁻³.

## 6. Ergänzung nach Abschluss der letzten Läufe

Alle Läufe sind vollständig durchgelaufen (längste: 4·10⁶ a; Gürtel-Langlauf NL_N1 2·10⁵ a, 100 Teilchen; G_N1 10⁶ a). Ein Lauf blieb nach dem Limit nicht offen. Alle selbst gestarteten Prozesse (Läufe und Scheduler) sind beendet. Der nach der Pause ergänzte Teil beschränkt sich auf die Endwerte von G_N1.

## 7. Liste der Dateien (alle in `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.25/`)

- Code: `nbody.c` (Integrator), `gen.py` (Anfangswerte), `load.py`, `seclib.py` (Laplace-Lagrange), `scan_sec.py`, `scan_sec2.py` (Gitter), `ll_periods.py`, `resonances.py`, `secres_belt.py`, `giants_stab.py`, `giants_phys.py` (Frage 5), `climate.py` (Frage 4), `ss_test.py` (Gegenproben), Auswertungen `an1.py … an4.py`, `an_belt*.py`, `an_twin.py`, `make_tables.py`, Läufe `batch1…6.py`, `batch*.cmds`, `queue*.cmds`, `sched.sh`.
- Ergebnisse: `tabelle1.md` (alle 42 Läufe), `tabelle2.md` (antiparallele und optimierte Läufe), `tab_compact.md`, `ll_vs_nbody.txt`, `ll_periods.out`, `resonances.out`, `giants_stab.out`, `giants_phys.out`, `climate.py` (Ausgabe in Abschnitt 3.4), `secres_belt.out`, `secres_scan.out`, `scan_sec.csv`, `scan_sec2.csv`, `scan2.pkl`, `belt_summary.txt`, `ss_*.out`, Läufe in `runs/`, `exp/`, `belt/` (jeweils `.in`, `.out`, `.final`, `.part`).
