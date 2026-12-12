# Blind-Prüfung 5.23: Verlust von O2/CO2, Kohlenstoff- und Wasserbilanz, Meer und Tageslänge (Grünhafen)

Alle Skripte und Ausgaben liegen in `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.23/`. Stoffwerte sind aus dem Gedächtnis (keine Web-Suche), jeweils markiert.

## Kurzfassung

1. **O2-Verlust ins All:** 6·10⁷ bis 4·10⁸ kg O2/a (Jeans plus Diffusion), harte Obergrenze (Diffusionsgrenze, Hunten) 3,5–7·10⁸ kg/a. Die Zahl hängt kaum von T_exo und Kzz ab, aber linear vom O2-Anteil. Sicherheit mittel. Der rein nichtthermische Verlust (dissoziative Rekombination, XUV 5·10⁻⁴ W/m²) liegt bei nur 1–2·10⁶ kg/a. Beide Wege stimmen nicht überein: Faktor 30–300.
2. **Verweilzeit:** O2 (5,2·10¹³ kg) und CO2 (5·10¹²–5·10¹³ kg) sind bei thermischem Verlust in 1·10⁵–1·10⁶ a weg. Ein Fluss, kein Vorrat.
3. **Kohlenstoff für 1 Mrd a:** 0,3–0,375 kg C je kg O2. Bei 6·10⁷–6·10⁸ kg/a sind das 2·10¹⁶–2,2·10¹⁷ kg C, also 1–13 % des Silikats (Silikat = 30 % der Planetenmasse, siehe unten) oder 0,3–3,8 % der Planetenmasse. Das ist der Bereich der früheren Rechnung (5,7–13,7 %) an seinem oberen Ende.
4. **Wasser:** 0,225–1,125 kg H2O je kg O2, typisch 0,56. Bei 1·10⁸ kg/a sind das 2·10¹⁶–1,1·10¹⁷ kg in 1 Mrd a, also 25–125 % des Gesamtwassers (9·10¹⁶ kg). Das Meer von heute (1,5·10¹⁵–1,1·10¹⁶ kg) ist bei 1·10⁸ kg/a nach 30–470 Mio a leer, nach dem Standardfall (5·10¹⁵ kg, 0,56) nach ca. 90–110 Mio a.
5. **Auffällig und nicht verlangt:** Der Kohlenstoff muss als **oxidierter** Vorrat vorliegen (CO2, Karbonat). Dafür wären 14–100 % der Silikatmasse als Karbonatgestein nötig, und die Rückführung durch Vulkanismus ist wegen der Planetengröße winzig (≤ 10⁶–10⁷ kg C/a). Nur ein Verlust von etwa ≤ 5·10⁶ kg O2/a lässt sich 1 Mrd a lang durch Biosphäre plus Vulkanismus tragen.
6. **Tageslänge:** Die Eigenperioden der Eingabe stimmen. Folgt das Meer langsam (Zeitskala 10⁸ a), so folgt die Drehung quasistatisch (Relaxation 10⁵–10⁷ a), solange das Meer genug Drehmoment aufbringt. Tag bei Meerestiefe 200 m: ca. 5 h; bei 100 m: 8 h; bei 30 m: 14 h. Fällt die Meeresfläche unter ca. 25 % von heute (Modellannahme), gibt es kein Gleichgewicht mehr und die Luft beschleunigt die Drehung.

## 1. Annahmen

| Größe | Wert | Quelle / Sicherheit |
|---|---|---|
| R, g, ρ, A, GM | 63,5 km, 9,81 m/s², 5530 kg/m³, 5,07·10¹⁰ m², GM = gR² = 3,956·10¹⁰ m³/s² | Eingabe |
| Fluchtgeschwindigkeit Boden | 1116 m/s; am Exobase (110–180 km) 580–850 m/s | gerechnet |
| Zentraldruck | 17 MPa | gerechnet, ρ konstant |
| Eisen-/Silikatanteil | Silikat 30 %, Eisen 70 % (ρ_Sil 3300, ρ_Fe 7800 kg/m³, unkomprimiert) | Annahme aus der Dichte, aus dem Gedächtnis, mittel. Obergrenze Silikat = 100 %. |
| Luftmasse | 5,17·10¹⁵ kg gesamt; O2 5,17·10¹³ kg; CO2 5,2·10¹²–5,2·10¹³ kg (C: 1,4·10¹²–1,4·10¹³ kg) | p/g·A |
| Temperaturprofil | Troposphäre trockene Adiabate (62 K/km, cp/R = 2,5 für Xe), ab 1,5 km und p = 4,2·10⁵ Pa isotherm T_exo | Annahme. Eingabe: kalte Oberschicht ≲ 280 K, geprüft 150–500 K. |
| Stoßdurchmesser Spezies–Xe | O 3,5 Å, O2 3,76 Å, CO2 4,0 Å, CO 3,8 Å, H 3,2 Å, Xe 4,05 Å | aus dem Gedächtnis (Lennard-Jones-Größen), Sicherheit gering bis mittel, ±15 % |
| Binärer Diffusionskoeffizient | b = D·n = 3/(16σ²)·√(2πkT/μ), Ω = 1 | Chapman–Enskog, ca. ±30 % |
| Wirbeldiffusion Kzz | 1–1000 m²/s | Spanne, unbekannt (Erde 10²–10³ m²/s) |
| Photonenfluss | Planck bei 5500 K, skaliert auf 2200 W/m². Reale Photosphäre 0,02–1 davon. | Annahme |
| Eispartialdruck | Murphy–Koop-Form | aus dem Gedächtnis, gute Sicherheit |
| Radiogene Wärme | 5·10⁻¹²–5·10⁻¹¹ W/kg Silikat | aus dem Gedächtnis (Erde heute ca. 5·10⁻¹², früher ×3–10), mittel |
| Wärmeleitfähigkeit | 3 W/(m K) | aus dem Gedächtnis |
| Schmelze je kg | 1,2·10⁶ J/kg | Annahme |
| Trägheitsmoment | 0,35·M·R² = 8,3·10²⁷ kg m² | Annahme (eisenreich) |

## 2. Grobe Schranken

- **Fluchtenergie:** Je O-Atom nur 0,03–0,06 eV (Erde 0,3–0,4 eV). Thermische Energie kT = 0,02–0,025 eV. Die Potentialmulde ist so flach, dass O und O2 am Exobase nur λ = 1–5 haben. Photolyse-O-Atome (Überschuss 0,2–0,5 eV) sind sofort schnell genug. Der Verlust ist transportbegrenzt, nicht energiebegrenzt. Energielimit durch XUV: 2,8·10¹⁶ O/m²/s gegen gebrauchte 5·10¹⁵.
- **Xe-Rückhalt (Nebenbefund, wichtig):** λ_Xe am Exobase 10,7 bei 250 K, 4,7 bei 280 K, 2,2 bei 290 K. Xe-Verlust (Jeans, isothermer Exobase) und Lebensdauer des Xe-Vorrats (5,2·10¹⁵ kg): 250 K: 5·10⁵ kg/a (1·10¹⁰ a); 270 K: 5,7·10⁶ kg/a (9·10⁸ a); 280 K: 1,4·10⁷ kg/a (3,7·10⁸ a); 300 K: 4,9·10⁷ kg/a (1·10⁸ a); 350 K: 3,4·10⁹ kg/a (1,5·10⁶ a). **Die 10-bar-Xe-Luft hält 1 Mrd a nur bei T_exo ≲ 270 K.** Bei 280 K geht ein Viertel bis die Hälfte verloren. Das ist ungeprüft grenzwertig mit "≲ 280 K". Sicherheit mittel (isothermes Modell, Exobase-Definition).
- **Stöchiometrie (ein O2 verloren, ein O2 muss nachgeliefert werden):** Netto-Reduktion des Planeten um 4 Elektronen je O2. Wege: Kohlenstoff vergraben (CO2 → C), oder Wasserstoff verlieren (2 H2O → 2 H2↑ + O2), oder Fe3+ → Fe2+ in der Tiefe (nicht zugänglich).
- **Wärmehaushalt (Grenze für Vulkanismus):** Radiogen 1·10⁻¹¹ W/kg Silikat ergibt Wärmestrom 5·10⁻⁴ W/m² (Erde 0,09), Gesamtleistung 2,7·10⁷ W. Die stationäre Temperaturdifferenz Zentrum–Oberfläche beträgt nur 2–19 K. Der Körper ist innen so kalt wie die Oberfläche (≈ 300–330 K). Schmelzmenge höchstens 2·10⁷–2·10⁹ kg/a, CO2 daraus 7·10⁴–2,3·10⁷ kg/a, H2O 10⁵–5·10⁷ kg/a. Ein Vulkanismus braucht eine Wärmequelle jenseits von Radiogenik und Akkretion (4 K); Gezeitenheizung scheidet bei 2–8 mm Flut aus.
- **Sediment:** C-Vergrabung bei 1·10⁸ kg O2/a ist 0,6 g C/m²/a (Erde ca. 0,4, aus dem Gedächtnis). Das ist machbar pro Fläche, aber in 1 Mrd a sind es 3·10¹⁶ kg Kohlenstoff, bei 1 Gew-% C im Sediment die halbe Planetenmasse als Sediment. Bei 1·10⁸ kg/a wäre also nur fast reiner Kohlenstoff oder Karbonat-Vorrat tragbar (siehe 5.).
- **Orbit (Eingabe widersprüchlich):** 2,96 Erdmassen, 7 km/s und 25 d passen nicht zusammen. Für 25 d und 2,96 M_E folgt a = 5,2·10⁸ m und v = 1,5 km/s; für 7 km/s und 25 d folgt 296 M_E; die 2–8 mm Gleichgewichtsflut folgen aus 2,96 M_E bei a = 2,4·10⁹ m (Jahr 250 d, v = 0,7 km/s). Mit 25 d wäre die Flut ca. 0,35 m (Faktor 70 stärker). Ich rechne beide Fälle (A: 5 mm, B: 0,35 m).

## 3. Antworten

### Frage 1: Verlustraten, Bilanzen

Skripte: `s1_escape.py` (Ausgabe `s1_out.txt`, `s1c_out.txt`), `s1b_xe.py` (`s1b_out.txt`), `s2_budget.py` (`s2_out.txt`).

**Modell.** Jeans-Verlust am Exobase (Stoßdicke 1) gekoppelt mit Diffusion durch das Xe-Hintergrundgas (Spurenstoff-Gleichung, Wirbeldiffusion Kzz bis zur Homopause) und Hunten-Diffusionsgrenze Φ = f·b·(m_Xe − m)·g/(kT). Photolyse läuft oberhalb der Homopause: Schumann-Runge-Photonen (< 175 nm) 1·10¹⁶–1·10¹⁷ /m²/s (Kugelmittel, Planck-Obergrenze), O2-Lebensdauer dort ca. 10³–10⁴ s, kürzer als die Diffusionszeit, also entkommt O als Atom (λ ≈ 2).

**Ergebnisse (Spannen, T_exo 180–280 K, Kzz 1–1000):**

| Kanal | Jeans + Diffusion [kg/a] | Hunten-Grenze [kg/a] |
|---|---|---|
| O2 (f = 1 %) | 6·10⁷–2,5·10⁸ | 3,6–4,9·10⁸ |
| O (alles O2 photolysiert, f_O = 2 %) | 1,3·10⁸–4,5·10⁸ | 6,4–8,7·10⁸ |
| CO2 bei 1 % | 5·10⁷–1,9·10⁸ | 3,4–4,6·10⁸ |
| CO2 bei 0,1 % | 5·10⁶–1,9·10⁷ | 3,4–4,6·10⁷ |
| nichtthermisch (dissoziative Rekombination, 100 % Entkommen) | 1–2·10⁶ O/a | – |
| H über Kaltfalle (T_trop 190–230 K) | 2·10³–3·10⁵ kg H/a, d. h. 2·10⁴–3·10⁶ kg Wasser/a | – |

- Der Verlust ist fast unabhängig von T_exo (Faktor 2 über 180–280 K) und von Kzz (Faktor 1–3). Er hängt linear am O2-Anteil f. Bei 150 K und hohem Kzz sinkt er stark (Jeans-begrenzt), aber 150 K liegt unter der Strahlungsgleichgewichts-Hautemperatur (ca. 220 K).
- C aus CO2: 0,27 · (CO2-Verlust) = 1,4·10⁶–5·10⁷ kg C/a, also 1,4·10¹⁵–5·10¹⁶ kg in 1 Mrd a. CO2 entweicht als CO2 oder CO (CO unter Photolyse, ähnliche Rate).
- **Wirbeldiffusion nach oben ist nicht begrenzend:** Fluss 5·10¹⁵ m⁻² s⁻¹ gegen K·n·Δf.

**Zwei Wege, Vergleich (Verweilzeit):**

- **Weg A (Verlustmodell):** τ_O2 = 5,2·10¹³ / (6·10⁷–4·10⁸) = 1,3·10⁵–9·10⁵ a; τ_CO2 ähnlich 4·10⁵ a.
- **Weg B (Vorrat und erdähnliche Senken):** Oxidatives Verwittern und reduzierte Vulkangase, auf die Fläche (1·10⁻⁴ der Erde) skaliert: 10⁶–10⁷ kg O2/a (Erde: ca. 10¹² mol O2/a Senke, aus dem Gedächtnis), also τ ≈ 5·10⁶–5·10⁷ a. Dazu der nichtthermische Verlust 1–2·10⁶ kg/a: τ ≈ 3·10⁷ a.
- **Die Wege stimmen nicht überein** (Faktor 30–300). Der thermische Verlust durch die Xe-Hintergrundluft dominiert alles, solange das Meer-O2 bei 1 % liegt. Wer den Biosphärenverbrauch aus Weg B (≈ 10⁶–10⁷) ansetzt, unterschätzt ihn.

**Bilanzen (Stöchiometrie je kg O2):**

| Vergrabenes Material | kg C | kg H2O |
|---|---|---|
| Graphit / reiner Kohlenstoff | 0,375 | 0 |
| Kerogen CH | 0,300 | 0,225 |
| Kerogen CH1,5 | 0,273 | 0,307 |
| Lipid CH2 | 0,250 | 0,375 |
| Kohlenhydrat CH2O | 0,375 | 0,5625 |
| H-Verlust-Weg (2 H2O → 2 H2↑ + O2) | 0 | 1,125 |

- **Wasserstoffverlust** durch die Kaltfalle liefert nur 2·10⁴–2,7·10⁶ kg O2/a "gratis" und verbraucht 2·10⁴–3·10⁶ kg Wasser/a. In 1 Mrd a bis 3·10¹⁵ kg (3 % des Gesamtwassers, aber 30 % bis 200 % eines heutigen Meeres). Das ist die Größenordnung des nichtthermischen O-Verlusts; ein Ausweg im unteren Bereich.
- **Rückführung:** Metamorphose fällt aus (innen kalt). Vulkanische Rückgabe höchstens 6·10⁵–6·10⁶ kg C/a (obere Radiogenik, alle Wärme über Schmelze) und 10⁵–5·10⁷ kg H2O/a. Das deckt den C-Verbrauch nur bei O2-Verlust ≲ 3·10⁶ kg/a.
- **CO2-Pool:** Der CO2-Vorrat der Luft (1,4·10¹²–1,4·10¹³ kg C) wird bei 3·10⁷ kg C/a (L = 1·10⁸) in 5·10⁴–5·10⁵ a verbraucht. Er muss also dauernd aus einem Karbonat-Vorrat nachgespeist werden.

Sicherheit: Verlustraten mittel (Faktor 3), nichtthermische Rate mittel, Stöchiometrie hoch, Rückführungsgrenzen mittel.

### Frage 2: Verbrauch in 1 Mrd a (`s2_out.txt`)

| L [kg O2/a] | O2 gesamt [kg] | C [kg] | C/Silikat (30 % / 100 %) | C/Planet | Wasser (CH, CH2O, H2-Weg) [kg] |
|---|---|---|---|---|---|
| 4·10⁶ | 4·10¹⁵ | 1,2–1,5·10¹⁵ | 0,07–0,08 % / 0,02 % | 0,02–0,03 % | 0,9 / 2,2 / 4,5·10¹⁵ |
| 1·10⁷ | 1·10¹⁶ | 3–3,8·10¹⁵ | 0,17–0,21 % / 0,05–0,06 % | 0,05–0,06 % | 2,2 / 5,6 / 11·10¹⁵ |
| 1·10⁸ | 1·10¹⁷ | 3–3,8·10¹⁶ | 1,7–2,1 % / 0,5–0,6 % | 0,5–0,6 % | 2,2 / 5,6 / 11·10¹⁶ |
| 3·10⁸ | 3·10¹⁷ | 0,9–1,1·10¹⁷ | 5,1–6,3 % / 1,5–1,9 % | 1,5–1,9 % | 6,8 / 17 / 34·10¹⁶ |
| 6·10⁸ | 6·10¹⁷ | 1,8–2,2·10¹⁷ | 10–12,7 % / 3,1–3,8 % | 3,1–3,8 % | 14 / 34 / 68·10¹⁶ |

- (Silikat 30 % = 1,78·10¹⁸ kg; 100 % = 5,9·10¹⁸ kg.) Der CO2-Verlust ins All kommt bei 0,1–1 % CO2 noch hinzu (0,1–1 % des Silikats an Kohlenstoff bei hoher Spanne).
- **Verbrauchsrate bei Biosphäre = Verlust** (L = 6·10⁷–4·10⁸, Standard 1·10⁸): C 1,6·10⁷–1,5·10⁸ kg/a (Standard 2,7–3,8·10⁷) (0,6 g C/m²/a bei 1·10⁸, Erde 0,4); Wasser 0,2–1,1 kg je kg O2, bei 1·10⁸ also 2·10⁷–1,1·10⁸ kg/a (0,4–2 mm globale Schicht in 1000 a).
- **Karbonat-Äquivalent:** 3·10¹⁶ kg C als CaCO3 sind 2,5·10¹⁷ kg Gestein = 14 % der Silikatmasse; 2·10¹⁷ kg C sind 1,8·10¹⁸ kg = 100 %. Das ist für L ≥ 3·10⁸ unmöglich und bei 1·10⁸ sehr unwahrscheinlich.
- **Meer verbraucht:** M_Meer/(c_w · L). Siehe Tabelle bei Frage 3.
- **Wasserverbrauch gegen Gesamtwasser:** Bei c_w = 0,56 ist 9·10¹⁶ kg Gesamtwasser bei L = 1,6·10⁸ in 1 Mrd a aufgezehrt; bei c_w = 1,125 schon bei 8·10⁷. Das gilt in die Vergangenheit: Ein Alter von 1 Mrd a mit L ≥ 1,6·10⁸ widerspricht dem Anfangsinventar. **Obergrenze der mittleren Vergangenheitsrate ≈ 1–1,5·10⁸ kg O2/a.**

Sicherheit: hoch für die Rechnung nach gegebenem L, gering für L selbst.

### Frage 3: Wassermenge über 1 Mrd a (`s3_ocean_spin.py`, `s3_out.txt`)

**Modell.** dM/dt = −c_w · P(t) + V_w. Meeresfläche A ∝ M^α (α = 0,3 oder 0,6), Tiefe h ∝ M^(1−α). Rückkopplung: Photosynthese P = L0·[(1−s) + s·A/A0] mit s = 0,5 (Hälfte der Produktion im flachen Meer). Der O2-Anteil fällt dann auf P/L0, der Verlust folgt P (der Vorrat ist in 10⁵ a im Gleichgewicht). Dazu Fall ohne Rückkopplung. Meer heute: 1,5·10¹⁵ (30 % × 100 m), 5·10¹⁵ (Standard), 1,06·10¹⁶ (70 % × 300 m); das entspricht 30–210 m globaler Schicht, das Gesamtwasser 1,8 km.

| M0 [kg] | α | L0 [kg/a] | c_w | Rückk. | M(+1 Mrd a)/M0 | leer nach |
|---|---|---|---|---|---|---|
| 1,5·10¹⁵ | 0,3 | 1·10⁷ | 0,56 | ja | 0 | 306 Mio a |
| 1,5·10¹⁵ | 0,3 | 1·10⁸ | 0,56 | ja | 0 | 31 Mio a |
| 5·10¹⁵ | 0,6 | 1·10⁷ | 0,225 | ja | 0,58 | nie |
| 5·10¹⁵ | 0,6 | 1·10⁷ | 0,56 | ja | 0,08 | nie (aber fast) |
| 5·10¹⁵ | 0,6 | 1·10⁸ | 0,225 | ja | 0 | 281 Mio a |
| 5·10¹⁵ | 0,6 | 1·10⁸ | 0,56 | ja | 0 | 113 Mio a |
| 5·10¹⁵ | 0,6 | 3·10⁸ | 0,56 | ja | 0 | 38 Mio a |
| 1,06·10¹⁶ | 0,3 | 1·10⁸ | 0,56 | ja | 0 | 217 Mio a |
| 5·10¹⁵ | 0,6 | 1·10⁷ | 0,56 + 1·10⁷ kg/a Rückfuhr | ja | 1,76 | nie |
| 5·10¹⁵ | 0,6 | 1·10⁸ | 0,56 + 1·10⁷ kg/a Rückfuhr | ja | 0 | 148 Mio a |

- Die Rückkopplung verlängert die Lebensdauer nur um 10–30 %. Die Kurve ist nicht linear, weil mit sinkender Fläche der Verbrauch sinkt, aber da Fläche ∝ M^α mit α < 1, erreicht das Meer die Nulllinie in endlicher Zeit.
- **Vergangenheit:** Rückwärts war das Meer größer (bei L = 1·10⁸ und c_w = 0,56 vor 250 Mio a das 5-fache), bei 1 Mrd a mehr als das Gesamtwasser, d. h. L = 1·10⁸ über das ganze Alter widerspricht den 9·10¹⁶ kg (siehe Frage 2). Für L ≤ 3·10⁷ bleibt es konsistent.
- **Wasser im Gestein** (`s2_out.txt`): Kapazität Poren 2–10 % Porosität: 2,1·10¹⁶–1,1·10¹⁷ kg; hydratisierte Minerale (5 Gew-% H2O) in 10–100 % des Silikats: 0,9·10¹⁶–9·10¹⁶ kg (13 Gew-% in 30 %: 7·10¹⁶). Der ganze Körper ist ≈ 300–330 K kalt, Hydrate sind überall stabil. Das Gesamtwasser kann also vollständig im Gestein liegen; das Meer ist nur 2–12 % davon.
- **Rückkehr:** Nur über Vulkanismus (höchstens 10⁵–5·10⁷ kg H2O/a, s. o.). Der Meeresboden-Grundwasserspiegel hängt am Meeresspiegel; Wasser unter dem Meeresspiegel kehrt nicht von selbst ins Meer zurück. Das ändert den Meeresverlauf bei hohem L kaum (Rückfuhr ≪ Verbrauch).

Sicherheit: mittel für die Form, gering für die Zeitpunkte (α, Q, c_w, L).

### Frage 4: Tageslänge (`s3_ocean_spin.py`, `s3b_series.py`, `s3_out.txt`, `s3b_out.txt`)

**Eigenperioden (Prüfung):** global l = 2: T = 2πR/√(6gh): 30 m: 2,6 h, 100 m: 1,44 h, 300 m: 0,83 h, 1 km: 0,46 h, 4 km: 0,23 h. Die Eingaben stimmen auf ±10 %. Beckenschwingung T = 2L/√(gh): die Eingaben entsprechen L = 150–250 km (30 m: 4,9–8,1 h, 100 m: 2,7–4,4 h, 300 m: 1,5–2,6 h). Die nichtrotierenden Werte sind nicht verlässlich: ε = (2ΩR)²/(gh) = 2 bei 100 m und 6,7 bei 30 m; Rotation verschiebt Eigenfrequenzen um 10–50 % (nicht gerechnet, Laplace-Gezeitengleichung nötig).

**Resonanztiefe (halber Sonnentag = Beckenperiode):** h_res = (4L/D)²/g: Tag 4 h: 177–492 m; Tag 5 h: 113–315 m; Tag 6 h: 79–218 m (L = 150–250 km). Globale Mode: 52 / 33 / 23 m.

**Modell der Drehung:** Resonanzantwort (Lorentz, Q = 5–20) des Meeres mit Drehmoment ∝ ρ_w g η_eq² A_Meer · Q, plus konstantes Antriebsmoment der Luft (angenommen: 50 % des heutigen Spitzenmoments). Gleichgewicht auf der niederfrequenten (stabilen) Flanke der Resonanz.

- **Gleichgewichts-Tag (Fläche fest, η_eq = 5 mm, Q = 5):** 300 m: 4,6 h; 200 m: 5,6 h; 150 m: 6,5 h; 100 m: 7,9 h; 70 m: 9,5 h; 50 m: 11 h; 30 m: 14,5 h; 10 m: 25 h. Näherung D ∝ h^(−1/2).
- **Früher/später mit Meer aus Frage 3** (M0 = 5·10¹⁵, α = 0,6, Rückkopplung, Q = 10, 200 m ≈ 5 h): L0 = 3·10⁷: vor 0,5 Mrd a Tag 4,4 h (Meer 98 % der Fläche, 310 m), vor 1 Mrd a 3,2 h (590 m, hier Flächendeckel und Tiefe sind grobe Annahmen). Später: +100 Mio a 5,7 h, ab ca. +250 Mio a kein Gleichgewicht. L0 = 1·10⁷: +500 Mio a 6,0 h, +750 Mio a kein Gleichgewicht (Fläche 23 %). L0 = 1·10⁸: früher 2,3 h (vor 0,5 Mrd a), später in 100 Mio a Meer fast leer.
- **Folgt die Drehung dem Meer?** Relaxationszeit τ_rel = I/(dN/dΩ): Fall A (5 mm): 7·10⁴–1,3·10⁶ a; Fall B (0,35 m): 15–270 a. Das Meer ändert sich über 10⁷–10⁸ a. Also **ja, quasistatisch**, solange N_Meer,Spitze ≥ N_Luft. Die Drehmomente (A: 10¹⁰–3·10¹⁰ N m) sind groß genug (Spinzeit I·Ω/N = 10⁶–10⁷ a).
- **Bruch:** Das Spitzenmoment des Meeres ist ∝ Meeresfläche. Fällt die Fläche unter den Anteil, den die Luft braucht (im Modell 50 % des Spitzenmoments, also Fläche ≲ 25 % der Planetenfläche), ist kein Gleichgewicht mehr möglich. Die Luft gewinnt: Der Tag verkürzt sich, bis Luft-Drehmoment (frequenzabhängig, ungerechnet) oder eine andere Mode das neu begrenzt. Die Reserve (50 %) ist eine Annahme, nicht gerechnet.

Sicherheit: gering bis mittel (Torque-Normierung κ, Q, L_Becken, Luftmoment nur als Konstante).

### Frage 5: Auswege nach Plausibilität

1. **O2-Anteil senken** (Setzung 0,1–0,3 % statt 1 %; 1–3 kPa, noch ≈ 5–15 % der Erde): Verlust ∝ f, also 6·10⁶–1,2·10⁸ kg/a; C und Wasser sinken im gleichen Maß. Kosten: weniger starke Aerobier, ggf. keine schweren Lebewesen. Keine Physik verletzt. Plausibelster Ausweg.
2. **Wasser/Kohlenstoff-Inventar anheben:** Wasser auf 3·10¹⁷ kg (5 %, kometar/CI-Chondrit, mit 1 Mrd a nur ein Setzungswechsel). Kohlenstoff: CI-Chondrit hat ca. 3,5 Gew-% C (aus dem Gedächtnis), aber reduziert; als CO2/Karbonat wird ein oxidiertes Reservoir von 2–6·10¹⁶ kg C gebraucht (Karbonat 14–30 % des Silikats). Kosten: hoch, ungewöhnlich.
3. **Verlust nur nichtthermisch:** Wenn die Homopause/Exosphäre die Diffusionsgrenze nicht erreicht (z. B. extrem kleine Kzz, O2 in der Troposphäre durch eine Senke an Fe(II)/Sulfid, Ozonschicht) fällt L auf 1–2·10⁶ kg/a. Dann tragen H-Verlust (2·10⁴–2,7·10⁶) und Biosphäre das, und Vulkanismus kann C zurückgeben. Kosten: gegen meine Rechnung, die den thermischen Verlust als unvermeidlich zeigt (die Diffusionsgrenze hängt nur von f, nicht von Kzz).
4. **Vulkanische Quelle im Inneren stärker setzen:** Eine Wärmequelle jenseits der Radiogenik (Gezeitenheizung bei exzentrischer Bahn, Resonanz mit einem Mond, hohe frühe Wärme) liefert CO2 und H2O. Nötig ≥ 3·10⁷ kg C/a, also 10–50× die obere radiogene Grenze. Kosten: neue Setzung (exzentrische Bahn, Gezeiten ≫ 8 mm), Flut und Drehung ändern sich mit.
5. **Weniger Eisen/anderes Gestein:** nur kosmetisch; ändert die Prozentwerte (Silikatanteil), nicht die Kilogramm. Wichtiger: Eisen-Metall muss im Kern liegen, nicht an der Oberfläche.
6. **Leichtere Hintergrundluft statt Xe** (Ar, N2): die Diffusionsgrenze sinkt kaum (∝ m_Hintergrund − m_Spezies), der Verlust bleibt Größenordnung gleich. Hilft also nicht beim O2, löst aber das Xe-Rückhalteproblem. Kosten: Xe-Setzung wird aufgegeben.
7. **Kürzeres Biosphärenalter (Setzung):** Luft und Biosphäre erst seit 300 Mio a (statt 1 Mrd a); der Aufwand schrumpft proportional. Kosten: die Setzung "Luft so alt wie der Planet" und O2-Dichte als Fluss gelten nur für kurze Zeit.

## 4. Was das Ergebnis kippen könnte (ungerechnet oder unsicher)

- **Exosphären-Temperatur und Aufbau:** Isotherme Annahme bis 3000 km ist grob. Eine thermosphärisch heißere Schicht (≥ 300 K) wirft das Xe in < 10⁸ a fort (Xe-Rückhalt). Eine kältere (≤ 200 K) senkt nur den Jeans-Anteil.
- **Hydrodynamischer Abfluss** (λ_O ≈ 1–2): Jeans unterschätzt dann; die Hunten-Grenze ist die obere Schranke. Ob die Diffusionsgrenze wirklich erreicht wird, ist ungeklärt (3D-Modell, thermische Diffusion, Strömung nicht gerechnet).
- **Photolyse-Kette** (O2 → O, Rekombination, Ozon, HOx, Katalyse) und tatsächliche UV-Photonenzahl einer Photosphäre ohne Chromosphäre: Faktor 0,02–1 gegen Planck.
- **Homopause** hängt an Kzz und Xe-Dichte: Wirbeldiffusion in einer 10-bar-Xe-Atmosphäre mit Troposphäre nur 2 km ist unbekannt.
- **Kohlenstoff-Redox:** Metamorphe Rückführung von Kerogen, Kohlenstoff in reduzierter Form (Methan), Eisen(II)/Sulfid als Senke, Fe0 an der Oberfläche (70 % Eisen!, wenn nicht differenziert, verbraucht das O2 schneller als jede Biosphäre).
- **Wasserstoff:** Wasserstoffverlust über CH4 oder H2 aus Sedimenten (unter Anoxie) und die Kaltfallen-Temperatur (Faktor 100 im Fluss).
- **Rotierende Gezeitenphysik:** Laplace-Eigenwerte für ε ≈ 2–7 nicht gerechnet; Eigenperioden ±30 %.
- **Luftdrehmoment** als frequenzabhängig (Resonanz mit Luftmoden) ist nicht gerechnet; ich habe ein konstantes Moment gesetzt.
- **Bahn/Zentralkörper:** Mit 2,96 M_E ist die Eingabe aus Masse, 7 km/s, 25 d widersprüchlich (Abschnitt 2). Das ändert Gezeiten um Faktor 70 und damit das Drehmoment um Faktor 5000.
- **Wärme:** Ein heißer Mantel (Vulkanismus) passt nicht zu R = 63,5 km ohne neue Wärmequelle; "Mantel"-Wasser in großen Tiefen entfällt, der Zentraldruck ist 17 MPa.

## 5. Rangliste der Auswege (kurz)

1. O2-Anteil auf 0,1–0,3 % senken (billig, direkt).
2. Verlustpfad auf nichtthermisch begrenzen (nur mit anderer Physik, gegen meine Rechnung).
3. Biosphären-/Luftalter verkürzen (weniger Mrd a).
4. Wasser/Kohlenstoff-Inventar anheben (kometar, chondritisch).
5. Zusätzliche Wärmequelle für Vulkanismus (exzentrische Bahn, Gezeiten).
6. Andere Hintergrundluft (Ar/N2) statt Xe.

## 6. Dateien

Ordner `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.23/`:

- `s1_escape.py`, `s1_out.txt`: Verlustmodell O/O2/CO2/CO (Jeans plus Diffusion, Hunten-Grenze), T 220–500 K, Kzz 10/1000.
- `s1c_out.txt`: dasselbe für T 150–220 K, Kzz 1/100.
- `s1b_xe.py`, `s1b_out.txt`: Xe-Jeans-Verlust und Lebensdauer des Xe-Vorrats.
- `s2_budget.py`, `s2_out.txt`: Photonen, nichtthermische Grenzen, H-Verlust über Kaltfalle, Stöchiometrie, C-/Wasser-Bilanz, Wärmehaushalt, Wasserkapazität des Gesteins.
- `s3_ocean_spin.py`, `s3_out.txt`: Eigenperioden, Meeresverlauf (Tabelle), Drehmodell, Gleichgewichts-Tag.
- `s3b_series.py`, `s3b_out.txt`: Zeitreihen Meer, Tiefe, Tageslänge (früher, später).
- `bericht.md`: dieser Bericht.
