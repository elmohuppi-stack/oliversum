# Blindprüfung 5.21: Raketen, Reisen, Riesen, Stabilität, Schwestern, Glutstein

Ordner: `/private/tmp/claude-501/s/933323109790/scratchpad/blind-5.21/`. Ich habe kein Repository gelesen. Jede Zahl stammt aus den Skripten s0–s6, deren Ausgaben jeweils als `*.out` daneben liegen.

## 1. Annahmen

**Setzungen (aus dem Auftrag):**
- G = 6,674·10⁻⁹. Zentralkörper 2,96 M_E, also GM* = 1,18·10¹⁷.
- Grünhafen: 7,0 km/s, R = 63,5 km, g = 9,81. Daraus folgen a₀ = 2,408·10⁹ m und P = 25,0 d (passt). Weiter M = 5,93·10¹⁸ kg, v_esc = 1 116 m/s, Kreisgeschwindigkeit am Boden 789 m/s (s0).
- Leuchtkraft 1,6·10²³ W. Bei 5 500 K ergibt sich ein Radius von etwa 15 700 km.

**Abgeleitete und angenommene Werte:**
- **Luft:** 10 bar, Mol-Masse 0,1305 kg/mol. cp Xe = 20,8 J/(mol·K) (aus dem Gedächtnis, hoch), also 159 J/(kg·K). Die trockenadiabatische Abnahme beträgt damit **62 K/km**. Schall bei 310 K: 181 m/s.
- **Drei Luftmodelle mit g(r):**
  - A: trockenadiabatisch bis zu einer isothermen Stratosphäre bei 222 K (Hauttemperatur bei A = 0,5);
  - B: halbe Abnahme, Stratosphäre 240 K;
  - C: isotherm bei 310 K (oberes Extrem).
- **Rakete:**
  - Schlanker Körper, mittlere Dichte 800 kg/m³, L/D ≈ 8. Daraus D = 0,39 / 0,74 / 1,26 m für 0,3 / 2 / 10 t.
  - Cd(M): 0,30 im Unterschall, steigt bis 0,75 bei Mach 1,1, fällt dann auf 0,45 (übliche Form, Annahme).
  - Isp_vak 330 s; Kammerdruck 100 bar; γ = 1,2; ideale Düse.
  - Strahlablösung, wenn der Austrittsdruck unter 0,35·p_außen fällt (Summerfield, grob).
  - Ich zähle das Delta-v mit dem Vakuum-Isp. Der Druckverlust erscheint als eigener Posten.
- **Niedrige Bahn:** 100 km Höhe (r = 163,5 km), v = 492 m/s. Unter ~60 km zerfällt eine Bahn in Tagen (Dichten aus s1).
- **Planetendrehung:** Tag 5 h, Start am Äquator.
- **Xenon-Dampfdruck:** Clausius-Clapeyron-Fit durch den Tripelpunkt (161,4 K; 0,8165 bar) und den kritischen Punkt (289,7 K; 58,4 bar), beide aus dem Gedächtnis, Sicherheit hoch. Der Fit trifft den Normalsiedepunkt mit 165,1 K (Tabelle: 165,05 K).
- **Dichte von flüssigem Xenon** ≈ 2,9–3,0 g/cm³ (aus dem Gedächtnis, hoch).
- **Xe-Hydrat** (Struktur I, Xe·5,75 H₂O): Zersetzungsdruck bei 273 K ≈ 1,5 bar. Zersetzungsenthalpie auf Eis ~25 kJ/mol, über flüssigem Wasser ~65 kJ/mol. Alles aus dem Gedächtnis, Sicherheit **gering**.
- **Metalle:**
  - Schmelzpunkte aus dem Gedächtnis (hoch).
  - Dampfdrücke als zwei Stützpunkte 1 Pa / 10 Pa (CRC, aus dem Gedächtnis, mittel). Beispiel Blei: 1 Pa bei 978 K. Zinn: 1 Pa bei 1 497 K.
- **Gezeiten:**
  - k₂ eines festen Körpers = 1,5/(1+19μ/(2ρgR)) mit Rigidität μ = 3–6·10¹⁰ Pa (Annahme). Für Grünhafen gibt das k₂ ≈ 0,01–0,02.
  - Q = 10–100 (Annahme).
- **Riesen:** Masse-Radius-Werte realer Planeten (aus dem Gedächtnis, hoch). Kalte Mini-Neptune (2–5 M_E, 1,9–2,4 R_E) nach Lopez & Fortney (aus dem Gedächtnis, mittel).
- **Wärmeübergang beim Eintritt:** Sutton-Graves, k = 1,74·10⁻⁴ (Luft) bis 4·10⁻⁴. Der höhere Wert für Xenon ist geschätzt (gering).
- **Diffusion:** Koeffizient b nach Chapman-Enskog (harte Kugeln). Kinetische Durchmesser H₂O 2,65 Å, O₂ 3,46 Å, Xe 4,05 Å (Gedächtnis, mittel).

## 2. Geprüfte Schranken

1. **Atmosphärendichte:** Am Boden 50,6 kg/m³, das ist 41-mal so dicht wie Erdluft. Die Säule beträgt 1,02·10⁵ kg/m². Die Skalenhöhe ist am Boden ~2 km. Weil g mit der Höhe stark fällt, reicht die Luft aber weit hinaus: ρ(100 km) ≈ 10⁻¹⁰–10⁻⁹ kg/m³. Die erste haltbare Bahn liegt daher bei **~80–100 km Höhe** (2,3–2,6 R), nicht dicht über dem Boden.
2. **Ideales Delta-v Boden → 100-km-Bahn:** 1 049 m/s (Hohmann, ohne Verluste, mit Drehung). Startet man aus 12 km Höhe, sind es 921 m/s.
3. **Bahnen und Fenster:**
   - Hohmann-Flugzeiten 7–110 d, Startfenster alle 26–41 d (Glutstein: 8,5 d). Das passt gut zu einem Spiel.
   - Abflug-v∞ 0,65–2,3 km/s. Wegen v_esc ≈ 0,7 km/s auf 100 km Höhe gibt es kaum Oberth-Gewinn.
4. **Massenverhältnis der Riesen:** Der Stern hat nur 2,96 M_E. Eine skalierte Kopie Saturns hat 3 % der Sternmasse, eine Jupiter-Kopie 11 %. **Das schließt echte Kopien von Saturn oder Jupiter aus** (Abschnitt 3, Frage 4).
5. **Xenon-Haltbarkeit (gilt für alle Körper mit R ≈ 63 km):**
   - Der Jeans-Verlust hängt extrem stark von der Exobasen-Temperatur ab: 0,005 %/Gyr bei 200 K, 0,3 % bei 220 K, 9 % bei 240 K, bei ≥ 260 K ist die ganze Luft weg (s5).
   - **Die Schranke hält nur, wenn die Exobase unter ~230–240 K bleibt.** Ohne Röntgen- und EUV-Licht ist das plausibel. Es ist aber der dünnste Faden im ganzen System (Abschnitt 4).

## 3. Antworten je Frage

### Frage 1: Start von Grünhafen (s1, s2; Ergebnisse in s2_aufstieg_A.out und _B.out)

Delta-v bis zur Kreisbahn in 100 km Höhe, gerechnet mit Vakuum-Isp. Spanne aus Luftmodell A/B und Düse ε = 4 bzw. 10.

| Start | 0,3 t | 2 t | 10 t | Verluste (2 t): Widerstand / Schwere / Düsendruck |
|---|---|---|---|---|
| Boden | **3,0–3,3 km/s** | **2,5–2,7** | **2,2–2,4** | 0,60–0,66 / 0,64–0,68 / 0,15–0,30 |
| Ballon 4 km | 1,58–1,67 | 1,44–1,50 | 1,34–1,39 | 0,19–0,21 / 0,20–0,29 / 0,01 |
| Ballon 8 km | 1,18–1,22 | 1,14–1,17 | 1,12–1,14 | 0,04–0,05 / 0,12–0,15 / 0 |
| Ballon 12 km | 1,05–1,07 | 1,04–1,05 | 1,04–1,05 | ~0,01 / 0,11 / 0 |

**Modell:** 2D-Punktmasse mit g(r), Cd(Mach) und Düsenschub als Funktion des Außendrucks. Grob gerastert über T/W, Kippprogramm und Endhöhe der Kippung. Der Freiflug bis zur Apoapsis ist mit Luftwiderstand integriert.

**Befund:**
- **Vom Boden ist der Start schwer.** Die beste Lösung klettert langsam (T/W ≈ 1,4) und bleibt unter dem Schall. Selbst dann erreicht der Staudruck **70–220 kPa bei Mach 0,7–0,8**. Das ist das 2- bis 6-Fache des Max-Q realer Raketen.
- Die Schallgrenze bei 150–180 m/s wirkt praktisch als Wand: Überschall lohnt sich erst über ~4 km.
- **Düse:** Bei 10 bar außen liefert eine Düse mit pc = 100 bar am Boden nur 62–86 % ihres Vakuumschubs. ε = 2–4 ist der beste Kompromiss. pc = 200 bar hebt den Anteil auf 76–90 %.
- Kleine Raketen leiden am meisten, weil der Widerstand mit 1/D wächst. Eine 0,3-t-Rakete vom Boden sprengt allein im Aufstieg den Spielrahmen.
- **Sicherheit:** mittel (±15 %). Das Kipp-Raster ist grob. Mit T/W > 3,5 sinken die Ballonwerte noch um ~30–50 m/s.

**Ballon für 2 t (s6):**
- **8 km:** Der Luftdruck dort hängt stark am Temperaturprofil: 0,085 bar (A), 0,125 bar (B), bis 0,29 bar (C). Benötigt werden:
  - H₂: 2 600–3 600 m³ (Durchmesser 17–19 m, Hülle ~90–110 kg bei 0,1 kg/m²);
  - N₂: 3 300–4 500 m³;
  - Heißxenon, 60–120 K wärmer als die Umgebung: 7 000–16 000 m³ (Durchmesser 24–31 m).
- Am Boden braucht der Ballon nur **~40–55 m³** Gas, weil Xenonluft extrem trägt.
- **Traggas:** Jedes Gas leichter als 131 g/mol trägt hier, sogar N₂ mit 79 % der Tragkraft von H₂, CO₂ mit ~66 %.
- **H₂ brennt hier nicht:** Verbrennt das gesamte O₂ (1 %) mit 2 % H₂, steigt die Temperatur nur um ~230 K (cp Xe 20,8 J/(mol·K)). Für die magere Grenze in Luft braucht es ~330 K. Sicherheit mittel.
- **Heißluft:** Ein dunkler Solarballon geht gut (2 200 W/m²). Elektrische Heizung braucht viel Leistung.
- **12 km:** H₂ 20 000–33 000 m³ (Durchmesser 33–40 m, Hülle 300–450 kg).
- **Sicherheit:** hoch für die Volumina bei gegebenem Profil, mittel für das Profil selbst.

**Was an diesem Weg heikel ist:**
1. Die Höhen-Druck-Beziehung hängt am unbekannten Temperaturprofil: Faktor 3 bei 8 km.
2. 62 K/km trockenadiabatisch bedeutet heftige Konvektion und Böen im untersten Kilometer. Der Ballon steigt durch genau diese Schicht.
3. Zündung unter dem Ballon: Trennen, Pendeln, Abgasstrahl, Lageregelung bei fast null Staudruck.
4. 222 K in der Höhe: Treibstoffe und Batterien werden kalt.
5. Bei der Rückkehr muss das Gerät 10 bar und den Wiedereintritt aushalten (Frage 2).
6. Vom Boden aus ist die Rakete ein „Unterwassergerät“: q ≈ 1–2 bar, und das Fliegen gegen die Schallgrenze bestimmt die Bauform.

### Frage 2: Reisen (s3, s6)

Abflug aus der 100-km-Bahn, Hohmann-Transfer.

| Ziel | dv Abflug | v∞ an | Ankunft / Landung | Flugzeit | Fenster alle | Summe je Strecke |
|---|---|---|---|---|---|---|
| Glutstein 0,4 | 1,35 | 2,16 | Landung ~2,17 (Einfang in Bahn 2,0) | 7,3 d | 8,5 d | **~3,5 km/s, zu teuer**; mit Vorbeiflug an der heißen Schwester (bis 0,69 km/s Umlenkung) ~2,8–3,2 |
| heiße Schwester 0,7 | 0,46 | 0,71 | Luftbremse (Eintritt 1,3 km/s), Schirm ~0,1 | 9,8 d | 35 d | **~0,6** |
| kalte Schwester 1,9 | 0,74 | 0,86 | Luftbremse (1,4 km/s) | 21,8 d | 40 d | **~0,85** |
| Gürtel 2,6 | 1,08 | 1,11 | Angleichen 1,1 | 30 d | 33 d | **~2,2** |
| Riese 1 (4 a₀) | 1,49 | 1,29 | Einfang 0,09–0,14, zum Mond ~1,0 | 49 d | 29 d | **~2,6** |
| Riese 2 (7,5 a₀) | 1,91 | 1,32 | Einfang ~0,09, zum Mond ~1,0 | 110 d | 26 d | **~3,0**, mit Mondvorbeiflügen ~2,5 |

Zu Grünhafens Monden aus der 100-km-Bahn: 130–260 m/s, Flugzeit 0,5–13 h.

**Rückweg zu Grünhafen:**
- Eintritt mit 0,76–2,0 km/s, bei v∞ 0,46–1,91 km/s. Mit Luftbremsung kostet das nichts. Mit Triebwerk allein kostet der Einfang 0,46–1,91 km/s.
- **Der Eintrittskorridor ist schmal:**
  - Periapsis bei ~10 km Höhe: Einfang. Spitzenlast 3,5–15 g, Wärmestrom 14–450 kW/m² (Spanne aus k und β = 100–300 kg/m²).
  - Periapsis bei 25 km: die Kapsel prallt ab und verliert nur 5–25 % ihrer Geschwindigkeit.
  - Der nutzbare Korridor ist also nur ~10 km breit. Möglich wären mehrere Durchgänge.
- **Besonderheit Xenon:** cp ist so klein, dass der Stoß schon bei 2 km/s eine „eingefrorene“ Temperatur von ~12 000 K erreicht. Im Gleichgewicht mit Ionisation sind es ~7 000–9 000 K (Saha). Xe beginnt ab ~1,5 km/s zu ionisieren und strahlt dann stark.
- Die Energie je kg ist klein: 2 MJ/kg gegenüber 30 MJ/kg bei der Erde. Der **Strahlungsanteil der Heizlast ist aber unbekannt** (gering).
- **Rückweg von den Schwestern:** Der Start dort ist so teuer wie auf Grünhafen. Mit Ballon sind es ~1,1 km/s bis zur Bahn, dazu ~0,5–0,7 km/s Abflug.

**Bewertung:**
- Im Rahmen von 2–3 km/s je Strecke: beide Schwestern, Grünhafens Monde, der Gürtel, Riese 1 und, knapp, Riese 2.
- **Nur mit Vorbeiflug oder größerem Budget: Glutstein.**
- **Unter einer Bedingung:** Der Start von Grünhafen gehört nicht in die 2–3 km/s. Vom Boden kostet er allein 2,2–3,3 km/s, vom Ballon 1,05–1,2 km/s.
- **Sicherheit:** hoch für die Hohmann-Werte, mittel für Eintritt und Landung.

### Frage 3: Gasriesen (s4)

**Skalengesetz:** Ein Körper mit gleichem Innenzustand (gleiche Dichte, gleicher Druck) hat bei G×100 die Masse M/1000 und den Radius R/10. Die Schwerkraft ist 10-mal so groß, die Fluchtgeschwindigkeit gleich. Konsequenz: Jeder Riese hat 10-mal so viel Schwere an den Wolken wie sein reales Vorbild.

**H₂ und He über 1 Gyr halten:** Ohne EUV liegt die Exobase nahe der Hauttemperatur (80–120 K). Für λ = 20–25 reichen dann **v_esc ≥ 4–6 km/s** (für H₂; für atomaren H ≥ 6–8 km/s). Die Haltbarkeit ist also kein Engpass, die Stabilität ist es (Frage 4).

**Plausibler Bereich (Sicherheit mittel):** Kopien kalter Mini-Neptune.

| | Masse | Masse / Stern | Radius | g an den Wolken | v_esc |
|---|---|---|---|---|---|
| kalter Mini-Neptun | 1,2–3·10²² kg | 0,7–1,7·10⁻³ | 1 200–1 530 km | **54–85 m/s²** | 11–16 km/s |
| Neptun-Kopie (zu schwer, siehe Frage 4) | 1,0·10²³ kg | 5,8·10⁻³ | 2 480 km | 111 m/s² | 23,5 km/s |

Leichtere Riesen mit g ~ 20 m/s² brauchten eine noch kleinere Gashülle. Ob sich so ein Körper bilden kann (Mindestmasse des Kerns für das Einfangen von Gas), habe ich nicht geprüft (gering).

**In die Bahn kommen:**
- **Zünden in der Periapsis** (1,1 R, dort 12,5–22 km/s) in eine lange Ellipse kostet bei v∞ 1–1,5 km/s nur **65–140 m/s**. Das ist der richtige Weg.
- **Bremsen in der Luft** hieße Eintritt mit 12–22 km/s, also 100–200 MJ/kg. Das geht nur mit einem schweren Hitzeschild (Größenordnung Galileo), **nicht mit einer kleinen Rakete**.
- **Zu den Monden:** Aus der Anflugbahn direkt bleiben 0,9–1,4 km/s Relativgeschwindigkeit (Mond bei 10–100 R). Mit Vorbeiflügen an größeren Monden lässt sich das auf ~0,3–0,6 km/s drücken (Schätzung, gering).
- **Summe Riese 1:** ~1,5 + 0,1 + 0,5–1,0 ≈ 2,1–2,6 km/s.

### Frage 4: Stabilität (s4)

- **Innere Felsplaneten:** Massen von 3·10⁻⁷ der Sternmasse, Abstände ≥ 58 gegenseitige Hill-Radien. Unkritisch.
- **Die beiden Riesen (4 und 7,5 a₀):**

  | Masse je Riese (μ = M/M*) | Abstand in gegenseitigen Hill-Radien |
  |---|---|
  | 1·10⁻³ | 7,0 |
  | 3·10⁻³ | 4,8 |
  | 6·10⁻³ (Neptun-Kopie) | 3,8 |
  | 0,032 (Saturn-Kopie) | 2,2, instabil |

  Zwei Planeten sind ab 2√3 ≈ 3,5 Hill-stabil. Mit Exzentrizitäten und inneren Körpern über 1 Gyr möchte ich **≥ 7 Hill-Radien**.
- **Höchstmasse:** etwa **μ ≤ 1·10⁻³ je Riese, also ≤ ~1,8·10²² kg (0,003 M_E)**. Bis 3·10⁻³ geht es mit Vorbehalt. Sicherheit mittel.
- **Resonanzen mit Riese 1 bei 4 a₀** (das ist das eigentliche Problem):
  - 3:1 liegt bei **1,92 a₀, genau bei der kalten Schwester**.
  - 2:1 liegt bei **2,52 a₀, mitten im Gürtel bei 2,6**. Dort würde eine Kirkwood-Lücke entstehen.
  - Die Chaoszone innen reicht bei μ = 10⁻³ bis 3,3 a₀.
- **Vorschlag:**
  - Riese 1 nach **~4,5 a₀**: 2:1 bei 2,83, 5:2 bei 2,44, 3:1 bei 2,16, 4:1 bei 1,79. Gürtel bei 2,6 und kalte Schwester bei 1,9 liegen dann zwischen den Resonanzen.
  - Riese 2 nach **~8 a₀**: Periodenverhältnis 2,37, nicht an 2:1 oder 5:2.
  - Alternativ Riese 1 bleibt, dann aber kalte Schwester nach 1,8 und Gürtel nach 2,3.
  - Säkulare Resonanzen habe ich nicht gerechnet.
- **Grünhafens Monde:**
  - Hill-Radius 11 600 km; prograde Monde stabil bis ~0,4–0,5 R_H, also **≤ 4 600–5 800 km**.
  - Synchronbahn: **590 km (Tag 4 h) bis 780 km (6 h)**.
  - Roche-Grenze: 80 km (starr) bis 155 km (flüssig, gleiche Dichte).
  - Der große Mond gehört zwischen ~800 und ~5 000 km.
- **Wanderung des kleinen Mondes** nach da/dt = −3(k₂/Q)(m/M)(R/a)⁵·n·a:
  - k₂ ≈ 0,01–0,02 (fest), Q = 10–100. Ein Meer kann k₂/Q erhöhen.
  - Spanne k₂/Q = 10⁻⁴ bis 10⁻².

  | Mond (Start 500 km) | Zeit bis zur Roche-Grenze (160 km) |
  |---|---|
  | R = 2 km | 0,6–60 Myr |
  | R = 5 km | 0,04–4 Myr |

  **Ein Mond innerhalb der Synchronbahn überlebt keine 1 Gyr.** Er ist entweder jung (eingefangen oder aus Trümmern, < ~100 Myr), sehr klein (≲ 1 km) oder liegt dicht unter der Synchronbahn mit k₂/Q ≤ 10⁻⁴. Sicherheit mittel, Spanne zwei Größenordnungen.

### Frage 5: Kalte Schwester bei 1,9 a₀ (s5)

**Temperatur:**
- S = 609 W/m². Die Albedo liegt bei 0,3–0,5: 10 bar Xe haben eine Rayleigh-Tiefe von ~1 im Sichtbaren (Polarisierbarkeit Xe ≈ 2,3× N₂, Säule 2,2×), dazu Xe-Wolken und Eis.
- T_eq = 191–208 K. Mit CO₂-Treibhaus +15 bis +45 K ergibt das ein **Mittel von ~205–255 K**. Pole und Nacht liegen 20–50 K darunter.

**Kondensation:**
- Xenon kondensiert bei 10 bar unterhalb von **218 K**.
- Die kalten Stellen (180–210 K) wirken als Kältefalle. Der Druck stellt sich auf p_sat(T_kalt) ein: **~2–8 bar, typisch 3–5 bar** (wie CO₂ auf dem Mars).
- Ein Druck von 10 bar hält nur, wenn auch die kälteste Stelle ≥ 218 K hat. Das wäre bei dieser Einstrahlung gegen die Bilanz.

**Regen:** Die trockene Adiabate (T ∝ p^0,4) fällt steiler als die Sättigungskurve (d ln T/d ln p ≈ 0,14). Darum bilden sich über der Kondensationshöhe **überall Xe-Wolken**. Über warmen Gebieten verdunstet der Regen im Fallen. An Polen und auf der Nachtseite erreicht er den Boden: **Seen aus flüssigem Xenon an den Polen** (Typ Titan).

**Luftkollaps:** Er droht, wenn das Treibhaus mit dem Druck schwächer wird. Weniger Druck heißt weniger Druckverbreiterung des CO₂, also kälter, also mehr Kondensation. Ob das System kippt, bleibt offen (gering).

**Flüssiges Xenon und Wasser:**
- Flüssiges Xe (~2,9–3 g/cm³) ist dichter als Eis und Gestein. **Eis schwimmt auf Xenonseen.**
- **Großes Risiko Xe-Hydrat:**
  - Bei 180–220 K ist Hydrat auf Eis schon ab 0,005–0,1 bar Xe stabil (gering).
  - Schon **~80 m Wasser (Globalschicht) binden 10 bar Xe**.
  - Hat die kalte Schwester Wasser wie Grünhafen (30–210 m), kann das Hydrat in Gyr den Großteil der Luft schlucken. Die Kinetik ist bei 200 K langsam, Xe-Regen auf Eis wäscht aber ständig nach.

### Frage 6: Heiße Schwester bei 0,7 a₀ (s5)

**Wasser:**
- S = 4 490 W/m². Absorbiert werden 337–786 W/m² (A = 0,7 bis 0,3). Das liegt über der Runaway-Grenze von 330 ± 25 W/m², es sei denn A ≥ 0,7.
- **Runaway:** Das Meer verdampft und ergibt 3–21 bar Dampf zusätzlich zu den 10 bar Xe.
- **Verlust:** Diffusionsbegrenzt durch Xenon. H₂O-Moleküle entweichen als Ganzes, weil λ an der Exobase nur ≈ 2–5 ist. Dazu braucht es weder Photolyse noch EUV. Das Meer ist **nach 0,25–8 Myr** weg (f = 0,1–0,5 in der oberen Luft), die Energie dafür ist mit ~mW/m² trivial.
- **Sicherheit:** mittel für „Wasser weg ≪ 1 Gyr“.

**Endzustand:**
- Trocken, Xe plus CO₂ (0,1–1 % oder mehr, weil ohne Wasser kein Carbonat-Kreislauf mehr wirkt).
- Bodentemperatur **~350–450 K** (A ≈ 0,3, Rayleigh-Albedo ohne Wolken, Treibhaus durch CO₂). Sicherheit gering.

**Xenon:**
- Die Hauttemperatur beträgt 265–290 K. Liegt die Exobase nahe daran, **verliert sie das Xenon in ≪ 1 Gyr** (Grenze ~240 K).
- Nur wenn CO₂ die Oberluft unter ~230 K kühlt (ohne EUV möglich), behält sie es.
- **Sicherheit gering.** Das ist die wichtigste offene Zahl.

**Drehung:**
- Thermische Gezeit ~10¹⁰–10¹¹ N·m, Gezeit des festen Körpers ~10⁷–10⁸ N·m. Die thermische ist 100–10 000-mal stärker.
- Die Zeit für eine Drehimpulsänderung liegt bei **~1–10 Myr**.
- Die Drehung wird von der Synchronbahn weggetrieben bis in die Nähe der **Lamb-Resonanz (halbtägig, Tag ~0,5 h)**. Ergebnis: ein Tag von **~0,5–2 h** oder, je nach Anfang, eine rückläufige Drehung.
- Das passt zum früheren Befund „~1 h“. Sicherheit gering.

### Frage 7: Glutstein bei 0,4 a₀ (s4, s5)

**Gebundene Drehung:**
- Bei Mondschwere (R 17,6 km, v_esc 240 m/s) dauert das Abbremsen **3 Myr bis 0,8 Gyr**. Wird der Körper größer (g = 3, R 32 km), sind es 1–230 Myr.
- **Wahrscheinlich gebunden** (mittel). Bei Exzentrizität ist auch 3:2 möglich.

**Sonnenpunkt:**
- Gestein: **~690–700 K**.
- Metallseen sind heißer, weil sie im Infraroten wenig abstrahlen (ε 0,1–0,3, α 0,3–0,5): **~800–1 000 K** ohne Wärmeabfluss.

**Flüssig (bei Gesteinstemperatur):**
- Gallium (bis 88° vom Sonnenpunkt), Indium (82°), Pb-Sn-Eutektikum (80°), **Zinn (74°, 37 % der Oberfläche)**, Bismut, Thallium, Cadmium, **Blei (57°)**.
- Zink nur am Punkt selbst; Tellur nie.

**Was über 1 Gyr bleibt:**
- Ins Vakuum verdampfen bei 700 K:
  - Blei ~830 km/Gyr;
  - Bismut ~2 000 km/Gyr;
  - Zink und Cadmium sofort.
- Bei v_esc 240 m/s ist λ(Pb) ≈ 1. Der Dampf entweicht oder friert auf der Nachtseite aus.
- **Bleiseen sind über Gyr nicht stabil.** Sie werden zu **Bleifrost am Terminator und auf der Nachtseite** destilliert. Das wäre ein schönes Spielmerkmal.
- **Stabil bleiben Seen aus Zinn, Gallium und Indium** (Zinn bei 700 K ~10⁻⁵ km/Gyr). Erst bei 1 000 K wird auch Zinn flüchtig (~50 km/Gyr).
- **Sicherheit:** mittel.

## 4. Was kippen könnte

1. **Exobasen-Temperatur** (das größte Einzelrisiko). Ab ~240 K verliert *jeder* Xenonkörper mit R ≈ 63 km sein Xenon, also auch Grünhafen. Das betrifft die heiße Schwester am stärksten.
2. **Nebenbefund Grünhafen, O₂:** 1 % O₂ entweicht diffusionsbegrenzt in ~10⁵ a; der Jeans-Verlust an der Exobase (λ ≈ 4–7) ist ähnlich schnell. **O₂ muss also laufend nachgeliefert werden**, durch Lebewesen. CO₂ hält etwa 1–10 Myr.
   - Wasser auf Grünhafen ist sicher, weil die Kältefalle es hält (f ≲ 10⁻⁵, Verlust ~mm/Gyr).
3. **Xe-Hydrat:** Es kann auf der kalten Schwester die Luft schlucken. Nach meiner groben Extrapolation (gering) ist es auch an kalten, tiefen Stellen Grünhafens unter ~290 K bei 10 bar stabil.
4. **Temperaturprofil Grünhafens:** Es bestimmt den Druck auf Ballonhöhe (Faktor 3 bei 8 km) und die Ballonvolumina.
5. **Strahlungsheizung durch das Xe-Plasma** beim Eintritt: unbekannt.
6. **Resonanzen:** Die vorgesehenen Abstände legen kalte Schwester und Gürtel genau auf 3:1 und 2:1 von Riese 1.
7. **Gezeiten (k₂/Q):** Die Spanne von zwei Größenordnungen bestimmt, ob der innere Mond Myr oder 100 Myr lebt.

## 5. Auswege und Möglichkeiten (nach Rang)

1. **Ballonstart als Standardweg:** 8–12 km mit H₂ oder N₂, 2 600–4 500 m³ für 2 t. Das senkt den Aufstieg auf ~1,1 km/s, und der Spielrahmen von 2–3 km/s je Strecke bleibt erreichbar. Der Bodenstart bleibt eine teure Option (2,2–3,3 km/s) mit Düsen für hohen Kammerdruck.
2. **Riesen als kalte Mini-Neptune** mit ≤ 1,8·10²² kg. **Riese 1 nach ~4,5 a₀, Riese 2 nach ~8 a₀.** Einfang per Zündung in der Periapsis (~0,1 km/s), ohne Luftbremse.
3. **Kalte Schwester:**
   - 3–5 bar Xenon mit **Xenonseen an den Polen** und Xenon-Wolken; dazu wenig Wasser (≲ 20 m Globalschicht) oder Eis unter Staub.
   - Alternative: eine Kältefalle bei ≥ 218 K mit vollen 10 bar über stärkeres Treibhaus.
4. **Heiße Schwester:** Ein „trockener Xenon-Glutplanet“ mit schneller Drehung ist robust. Will man das Xenon sicher halten, eine Oberluft ≤ 230 K setzen (CO₂-Kühlung) oder die Schwester etwas schwerer machen (größeres R).
5. **Glutstein:** Zinn- und Galliumseen am Sonnenpunkt, Bleifrost auf der Nachtseite. Wahlweise etwas größer (g ~ 3, schnellere Bindung). Erreichbar über einen Vorbeiflug an der heißen Schwester.
6. **Innerer Mond:** jung (eingefangen, < 100 Myr) und im Spiel ausdrücklich „todgeweiht“, oder ≲ 1 km klein, dicht unter der Synchronbahn.

## 6. Dateien

Alle unter `/private/tmp/claude-501/s/933323109790/scratchpad/blind-5.21/`:

- `s0_grund.py` / `.out`: Grundgrößen, Hill-Radius, Synchronbahn, Roche-Grenze, Flüsse.
- `s1_luft.py` / `.out`: Luftmodelle A, B, C mit g(r).
- `s2_aufstieg.py`, `s2_aufstieg_A.out`, `s2_aufstieg_B.out`: Düse, Aufstiegssimulation und Raster, Boden- und Ballonstart.
- `s3_reisen.py` / `.out`: Hohmann-Transfers, Fenster, Rückkehr, Monde, Vorbeiflug.
- `s4_riesen_stab.py` / `.out`: Skalierung der Riesen, Jeans, Einfang, Hill-Abstände, Resonanzen, Mondwanderung, Bindungszeiten.
- `s5_schwestern_glut.py` / `.out`: Xe-Dampfdruck, Hydrat, Entweichen (Diffusion, Jeans), Runaway, Gezeiten-Drehmomente, Glutstein-Metalle.
- `s6_eintritt_ballon.py` / `.out`: Eintritt in Grünhafens Luft, Xe-Stoß mit Saha, Ballone, Brennbarkeit von H₂.
- `bericht.md`: dieser Bericht.
