# Blindprüfung 5.22: Einschlaggeschwindigkeiten, Luftbremse, Luftverlust, Xenon-Herkunft (Grünhafen)

Ordner: `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.22/`. Alle Zahlen stammen aus den dort liegenden Skripten.

## Kurzfassung

1. **Aufschlaggeschwindigkeiten:** Sie liegen fast überall bei **~1,5–5 km/s (Median 2–4)**, nicht bei 1,3–1,5. Das sind 1,3–4,5 v_esc. Nur das langsame Ende der Auswurf-Trümmer von der heißen Schwester (5. Perzentil) liegt bei ~1,3–1,5 km/s. Langperiodische Kometen kämen mit 6–17 km/s, falls es eine Oortwolke gibt.
2. **Von den Riesen gestreute Körper** werden fast alle **ausgeworfen** (95 % in 10⁵ a) und treffen Grünhafen praktisch nie. Die Riesen (Θ_Safronov = 8–13) sind Auswerfer, keine Zulieferer.
3. **Bremsgrenze:** Stein bremst bis D ~ 30 m auf < 150 m/s ab, Eisen bis ~ 3 m, Eis bis ~ 30 m, poröses Kometeneis bis ~ 100 m. Bei 0,5·v₀ liegt die Grenze bei Stein ~ 0,3–0,5 km, Eisen ~ 30–50 m, Eis ~ 1–2 km. Der Eintritt ist thermisch und mechanisch **sanft**: Das Innere erwärmt sich um ≲ 30–100 K, die Bremsung beträgt nur ~ 10–30 g.
4. **Luftbilanz:** Große Einschläge (D ≳ 1–3 km, ≈ 1–2,5 H) tragen Luft ab. Lieferung von Xenon ist dagegen vernachlässigbar, außer der Einschläger besteht zu ≳ 2–50 % aus Xenon.
5. **Xenon-Menge:** **5·10¹⁵ kg Xenon lassen sich auf keinem natürlichen Lieferweg heranschaffen.** Sie sind das ~175-fache der Xenonmenge, die das Gestein bei Solar-Zusammensetzung höchstens enthält. Ein Körper müsste ≳ 2 % bis > 100 % Xenon enthalten, reale Körper haben 10⁻¹¹ bis 10⁻⁶. Auch Zentralgas-Einfang scheitert, weil der Bondi-Radius (27 km) kleiner ist als der Planet.

---

## 1. Annahmen (Quelle)

**Gesetzt (aus dem Auftrag):** G = 100 · 6,674·10⁻¹¹; M = 1,77·10²⁵ kg; GM = 1,181·10¹⁷ m³/s²; a₀ = 2,41·10⁹ m; v_c = 7,0 km/s; Jahr 25,03 d. Grünhafen R = 63,5 km, g = 9,81, v_esc = 1,116 km/s, m = 5,93·10¹⁸ kg. Luft 10 bar Xe, T = 310 K, H = 2 km, Atmosphäre 5,17·10¹⁵ kg. Ozean 9·10¹⁶ kg. Riesen je 1,77·10²² kg (Obergrenze), R = 1,35 Mm.

**Von mir gewählt:**
- **Bahnen:** Giganten bei 4,25 und 7,5 a₀ mit e = 0,03. Terrestrische Körper kreisförmig, koplanar, Zufallsphasen. Glutstein nicht als Störer.
- **Eisgürtel:** 12–30 a₀ (0,19–0,48 AU). Begründung: mindestens 1,6× jenseits von Riese 2, das sind ≥ 9 Hill-Radien von ihm, also stabil. Dort ist T_bb ≈ 57–90 K, kalt genug für amorphes Eis mit eingefangenem Xe/CO₂. Eine Oortwolke ist nicht nötig, würde aber die einzige Quelle schneller Treffer (6–17 km/s) sein.
- **Massen der Quellen** sind nicht gesetzt. Ich nehme Gürtel 10¹⁹–10²¹ kg und Eisgürtel 10²⁰–10²² kg als Spannen (die Realität: Hauptgürtel 2,4·10²¹ kg, Kuipergürtel ~ 10²²–10²³ kg, aus dem Gedächtnis, Sicherheit mittel). Das Ergebnis hängt linear davon ab.
- **Auswurf-Verteilung:** Starts mit v_launch = v_esc·u^(-1/1,5), gekappt bei 4 v_esc. Das ist grob (Pareto 1,5, aus dem Gedächtnis, Sicherheit gering).

**Stoffdaten (alle aus dem Gedächtnis, wenn nichts anderes steht):**

| Wert | Zahl | Sicherheit |
|---|---|---|
| Xe: M = 131,29, γ = 5/3, c_p = 158 J/kg/K | | hoch |
| Xe: T_krit = 289,7 K, p_krit = 58 bar, Kp. 165 K | | hoch |
| Xe-Dichte bei 10 bar, 310 K | 51 kg/m³ (ideal; Z ~ 0,95, also ~ 54) | hoch |
| Schallgeschwindigkeit Xe | 181 m/s | hoch |
| Solar Xe: log ε = 2,24 (Asplund 2009) | | mittel |
| Chondrit-Xe | 10⁻¹⁰–10⁻⁸ cm³STP/g | gering-mittel |
| Xe-Hydrat | 5,75 H₂O je Xe | mittel |
| Henry-Konstante Xe in Wasser | 4,3·10⁻³ mol/L/atm | mittel |
| Gesteinsfestigkeit 5 MPa (1 m), Eis 1 MPa, Komet 0,05 MPa, Eisen 100 MPa; Weibull −0,25 | | gering |
| Ablationswärme Stein 3, Eis 3,4, Eisen 1 MJ/kg | | mittel |
| Wärmeübergang C_h = 0,03 (Spanne 0,01–0,1), C_d = 1 | | gering |

**Web-Nachschlag (Sekundärquellen, nicht in den Papers nachgeprüft):**
- Der Verlust-Parameter nach Shuvalov 2009 ist η = (D/H)³[(v/v_esc)²−1]. Das passt zu meiner Skalierung.
- Schlichting et al. 2015 und die "Impact shoreline" (arXiv 1910.10731) sagen, dass hohe Verluste mehrfache v_esc brauchen.
- Zu Xe/H₂O in 67P habe ich keinen Wert gefunden. Marty 2017 meldet nur Isotopen und ¹³²Xe/³⁶Ar ≈ 2,5·10⁻².

## 2. Grobe Schranken

| Schranke | Ergebnis |
|---|---|
| Hill-Radius Grünhafen | 11 600 km. Ω·R_H = 34 m/s. Gegenüber v_∞ ≥ 0,6 km/s ist das vernachlässigbar, die Zwei-Körper-Näherung (Öpik) hält lokal. |
| Mindest-v_∞ aus Hohmann-Übergängen | 0,65 (heiße Schwester), 1,0 (kalte), 1,7 (Glutstein), 1,4 (Gürtel), 1,9 km/s (Riese 1). Das ergibt v_imp = 1,29 / 1,51 / 2,04 / 1,80 / 2,21 km/s. **Die 1,3–1,5 km/s sind eine Untergrenze.** |
| Riesen | v_esc = 13,2 km/s gegen v_c = 3,4 / 2,6 km/s. Θ = 7,6 / 13,4 ≫ 1. Streuung führt zum Auswurf, nicht zum Einfang. Das bestätigt die N-Körper-Probe. |
| Resonanzen von Riese 1 (4,0–4,5) | 2:1 bei 2,5–2,8, 3:1 bei 1,9–2,2, 4:1 bei 1,6–1,8. Der Gürtel 2,6 sitzt auf der 2:1-Lücke. Die kalte Schwester (1,9) liegt nahe 3:1 bei Riese 1 = 4,0. **Das ist ein Stabilitätsrisiko für Gürtel und kalte Schwester.** |
| Bindungsenergie Luft | ½ v_esc² = 0,62 MJ/kg. Gesamt 3,2·10²¹ J. Luft über der Tangentialebene: H/(2R) = 1,6 %, das sind 8,2·10¹³ kg (5·10¹⁹ J). |
| Xenon-Inventar | Die 5·10¹⁵ kg Xe sind 8,4·10⁻⁴ der Planetenmasse. Solar-Xe/Gestein ≤ 4,8·10⁻⁶, also **×175** zu viel. Bezogen auf Gestein + Eis (1,1·10⁻⁶) sind es ×740. |
| Einfang aus Nebelgas | Bondi-Radius 27 km < R = 63,5 km. Der Planet kann kein Nebelgas halten. |
| Ozean | 1,8 km tief, 1,5 % der Planetenmasse, 65× der Erdanteil. Er ist **nativ** plausibel und stammt nicht aus Kometen. |
| Atmosphäre selbst | Der adiabatische Gradient wäre 62 K/km. Xe ist bei ~ 220 K und 10 bar gesättigt. Ein reines Xe-Troposphärenprofil würde also ab ~ 1,5–2 km kondensieren. Die Eintritts-Rechnung nimmt isotherm H = 2 km an. Das ist **nicht konsistent mit dem Gradienten** und verschiebt den Aufbau der Luftdichte in der Höhe. |

## 3. Antworten je Frage

### Frage 1: Geschwindigkeiten (Skripte 02, 03, 05, 07; Dateien 02_opik.out, 05_nbody_analysis.out)

**Modell.** Der Öpik-Code nimmt Bahnelemente der Quelle und rechnet v_∞, Fokussierung und Kollisionsrate nach Kessler/Wetherill. Die N-Körper-Probe ist ein selbstgeschriebener Yoshida-4-Integrator (C, dt = 1 d) mit Stern, 5 Planeten (vollständig wechselwirkend) und je ~ 800 Testkörpern über 10⁵ a. Als Treffer-Zähler dient eine Kugel von 2 R_H um Grünhafen.

**Wichtige Korrektur zum Zählen.** Bei dt = 1 d legt ein Körper pro Schritt ~ 2–4·10⁸ m zurück, die Kugel hat aber nur 2,4·10⁷ m Radius. Nur ein Bruchteil der Durchgänge wird erfasst. Ich gewichte jeden erfassten Durchgang mit v·dt/(2d). Die Gewichtung wurde an einem Test geprüft (Mode 4): Öpik sagt 11 600 Durchgänge voraus, korrigierte Zählung 7 800. Das ist eine Übereinstimmung auf ~ 35 %. v_∞ stimmt (3,09 km/s gegen 3,09 km/s).

| Quelle | v_imp km/s (Öpik, Start-Elemente), 5 / 50 / 95 % | v_imp km/s (N-Körper, 10⁵ a), 5 / 50 / 95 % | v_imp/v_esc Median | Fokussierung 1+v_esc²/v_∞² |
|---|---|---|---|---|
| Auswurf heiße Schwester 0,7 | 1,3 / 1,7 / 3,7 | 1,5 / 2,5 / 4,3 | 1,6–2,2 | ~ 2,0 (bis 3,9) |
| Auswurf kalte Schwester 1,9 | 1,6 / 3,1 / 7,5 | 1,55 / 2,8 / 5,0 | 2,5–2,8 | 1,3 |
| Auswurf Glutstein 0,4 | 2,1 / 3,3 / 6,1 | — | 2,9 | 1,2 |
| Gürtel, gepumpt (e ≤ 0,7, i ~ 0,1) | 2,2 / 3,0 / 4,5 | 2,05 / 2,7 / 5,1 | 2,5–2,7 | 1,2 |
| Gürtel stark gepumpt (e ≤ 0,9) | 2,4 / 4,8 / 7,6 | — | 4,3 | 1,1 |
| Riesen-gestreut, Jupiter-Familie-ähnlich | 2,1 / 3,8 / 5,9 | — | 3,4–3,9 | 1,1 |
| Langperiodische Kometen (nur falls Oortwolke) | 6,0 / 13,8 / 16,6 | — | 12 | 1,0 |

- **Treffergewichtete Verteilung.** Die gewichteten Spannen gelten als "Mehrzahl der Einschläge". Für Aussagen über alle Körper gibt es eine ungewichtete Variante, die zu höheren v_imp führt (02_opik.out).
- **Treffer-Wahrscheinlichkeit** je Kreuzer ~ 10⁻⁸–2·10⁻⁷ pro Jahr (Öpik). Das ist hoch, weil das System klein und schnell ist. N-Körper, je Testkörper in 10⁵ a:
  - Gürtel: 3,6·10⁻⁵.
  - Auswurf heiße Schwester: 1,3·10⁻³ (viele Wiederholungen, wohl auch Ko-Bahn-Teilchen).
  - Auswurf kalte Schwester: 2,4·10⁻⁴.
  - Gestreute Körper: < 10⁻⁵.
- **Ausscheiden in 10⁵ a:** Gürtel 23 % ausgeworfen. Hot-Auswurf 16 % ausgeworfen, 30 % nach innen (< 0,3 a₀). Cold-Auswurf 42 % ausgeworfen. Gestreute 95 % ausgeworfen.
- **Hinweis zur Lebensdauer des Gürtels.** Mit Riesen an der Obergrenze der Masse verliert der Gürtel bei 2,0–3,0 a₀ ~ 20 % je 10⁵ a. Ein "dichter" Gürtel überlebt 1 Mrd a nur in stabilen Zonen. Mit leichteren Riesen weniger (nicht gerechnet).
- **Ist Öpik tragfähig?** Als Treffer-Maschine ja, validiert und nützlich (Hill-Geschwindigkeit ≪ v_∞, Fokussierung klein). **Als Quelle der Bahnelemente nein.** Der Vergleich der Auswurf-Verteilungen zeigt, dass die Elemente sich durch Riesen und Schwestern entwickeln. Der Median steigt von 1,7 auf 2,5 km/s. Resonanzen, Auswurf und Sekulärpumpen bestimmen, wie viele Körper Kreuzer werden. Daher braucht man die N-Körper-Probe für die Verteilung, Öpik für die Rate.
- **Sicherheit:** v_imp-Spanne 1,5–5 km/s mittel; Raten ±Faktor 10 gering; Anteil der Riesen/Gürtel-Stabilität gering.

### Frage 2: Luftbremse und Eintritt (Skript 04, Datei 04_entry.out)

**Modell.** Kugel, C_d = 1, Einfall 45°, v₀ = 1,4 km/s, isotherme Xe-Luft mit ρ₀ = 51 kg/m³, Zerbrechen bei ρ_a v² > σ (Weibull in der Größe), Pfannkuchen-Aufweitung auf höchstens 6 r₀ (Chyba/Hills–Goda-artig), Wärme q = ½ C_h ρ v³. Das ist ein Ordnungs-Modell.

**Bremse.** Die Säulenmasse P/g = 1,0·10⁵ kg/m² ist 10× die der Erde. Die Luft bremst, sobald Säule ≈ (4/3) r ρ_m. Endgeschwindigkeit am Boden bei D = 1 m: Stein 28 m/s, Eisen 45, Eis 15, Komet 11.

| Material | D, bei dem v_Boden < ~ 100 m/s (sanft) | D, bei dem v_Boden ~ 0,5 v₀ (Analytik ohne Zerbrechen, 45°) |
|---|---|---|
| Stein | ≲ 10–30 m | ~ 100 m (Pfannkuchen: erst > 0,5 km) |
| Eisen | ≲ 3 m | ~ 40 m |
| Eis | ≲ 30 m | ~ 340 m (Pfannkuchen: ~ 1 km) |
| Poröser Komet | ≲ 100 m | ~ 600 m (Pfannkuchen: > 1 km) |

- Ein Stein von 1 km kommt mit ~ 1,1 km/s an, Eisen von 100 m mit ~ 1,2 km/s. Poröses Eis von 1 km kommt mit ~ 0,36 km/s an.
- **Zerbrechen** setzt bei Stein ab D ~ 10 m in 6–9 km Höhe ein, bei Eis in 10–12 km, bei Komet-Eis in 14–18 km.
- Bis zu mehreren hundert Metern wird die Energie also fast vollständig in die Luft gegeben.
- **Hinweis.** Die Spalte "v_Boden" der Tabelle ist für Körper unter ~ 30 m/s auf die Endgeschwindigkeit geklemmt, und Pfannkuchen-Werte bei D ≥ 100 m sind grob.

**Heizung bei ~ 1,4 km/s.**
- Gas: Staupunkt 6 500 K, hinter dem Stoß ~ 5 800 K. Xe strahlt dort stark. Die Strahlung wurde nicht gerechnet. Bei opaker Schicht wären maximal ~ 60 MW/m².
- Maximaler Wärmefluss (C_h = 0,03): 0,1 MW/m² bei 1 cm Stein, 0,7 (10 cm), 7 (1 m); Eisen 1 m: 19 MW/m²; Eis 1 m: 2 MW/m². Das entspricht Strahlungsgleichgewicht ~ 1 150 K (1 cm), ~ 1 900 K (10 cm), ~ 3 300 K (1 m Stein) und ~ 4 200 K (1 m Eisen), also Schmelze/Ablation der Oberfläche.
- Abgetragene Dicke am Staupunkt: 0,07 mm (1 cm Stein), 0,65 mm (10 cm), 6,5 mm (1 m). Eis 1 m: 5,8 mm. Mit C_h = 0,1 etwa 3,3× mehr.
- Mittlere Erwärmung: ~ 3 % der Bewegungsenergie (C_h/C_d·1 MJ/kg), das sind 30 kJ/kg, also **+ 30 K** (bis ~ 100 K). Die Hitze steckt in einer Haut von 0,03–4 mm. **Das Innere bleibt kalt.**
- Peak-Verzögerung ~ v²/(2eH)·sinθ = 13–18 g, unabhängig von der Größe.
- Dazu kommt das Abkühlen im langen Fall: Ein 1-cm-Korn braucht Stunden von 14 km Höhe.
- **Überlebt das Innere? Ja** für Mikroben thermisch und mechanisch (Hitze- und g-Last klein; Endgeschwindigkeit ≤ 90 m/s). Die Schocklast beim Start vom Nachbarplaneten ist **nicht gerechnet**. Spallationsauswurf bei ~ 1,3–1,5 km/s ist üblicherweise schwach geschockt (≲ 1 GPa, aus dem Gedächtnis, Sicherheit mittel), und der Strahlungsschaden auf 10⁵ a Flugzeit ist ebenfalls nicht gerechnet.
- **Sicherheit:** Bremsgrenze ± Faktor 2–3 (mittel). Wärmefluss ± Faktor 3 (gering). Die Aussage "Innen kalt" ist robust (hoch).

### Frage 3: Luftverlust und -lieferung (Skript 06, Datei 06_loss.out)

**Modell.** Energiegrenze: m_lost ≤ η · ½ m v² / (½ v_esc²), gedeckelt durch die Luft über der Tangentialebene (k = 1). η ist der Anteil der Aufschlagenergie, der Luft entkommen lässt.
- Für Dampfwolken bei v ≫ v_esc ist η ~ 0,1–0,3 (Spanne aus Gedächtnis: Melosh/Vickery 1989, Shuvalov 2009, Schlichting 2015; Sicherheit gering).
- Bei 1,3–3 km/s gibt es **kaum Dampf**: Schockdruck Stein auf Stein ~ 9 GPa bei 1,5 km/s, Schmelzen ≳ 40–60 GPa. Ich setze η = 0,01–0,1 und rechne η = 0,01 / 0,1 / 0,3 durch.

**Schwellen.**

| v_imp | v/v_esc | m_lost/m (η = 0,03 / 0,3) | Projektil-Radius für ganze Kappe (η = 0,3 / 0,03) | r/H |
|---|---|---|---|---|
| 1,3 km/s | 1,16 | 0,04 / 0,41 | 2,5 / 5,4 km | 1,3–2,7 |
| 1,5 | 1,34 | 0,05 / 0,54 | 2,3 / 4,9 | 1,1–2,5 |
| 2 | 1,8 | 0,10 / 0,96 | 1,9 / 4,1 | 0,9–2,0 |
| 3 | 2,7 | 0,22 / 2,2 | 1,4 / 3,1 | 0,7–1,6 |
| 5 | 4,5 | 0,6 / 6 | 1,0 / 2,2 | 0,5–1,1 |
| 10 | 9 | 2,4 / 24 | 0,65 / 1,4 | 0,3–0,7 |

- **Schwelle:** v_imp > v_esc ist notwendig. Spürbarer Verlust beginnt bei D ≳ H·[(v/v_esc)²−1]^(−1/3), das sind 2,8 km (1,3 km/s), 1,5 km (2 km/s), 1,1 km (3 km/s), 0,75 km (5 km/s), 0,35 km (15 km/s). Das sind etwa D ~ 0,2–1,4 H.
- **Beitrag je Einschlag:** höchstens 1,6 % der Luft (8·10¹³ kg Xe) bei Tangentialebenen-Grenze. Größere Wirkungsgrade können das Mehrfache ergeben (nicht gerechnet).
- **Bilanz über 1 Mrd a** (Steinverteilung b = 2,5, D = 10 m–20 km; nur Körper > 100 m wirken):
  - Gesamteinschlagmasse 10¹⁵ / 10¹⁶ / 10¹⁷ / 10¹⁸ kg ergibt Verlust (bei 2,5 km/s) 4·10¹³–3·10¹⁴ / 4·10¹⁴–3·10¹⁵ / 4·10¹⁵–3·10¹⁶ / 4·10¹⁶–3·10¹⁷ kg (η = 0,01–0,1).
  - Bei 10¹⁷ kg wäre die Luft damit in der Größenordnung aufgezehrt. Das Modell hat keine Entleerung und keine Nachlieferung.
  - Die Lieferung bei Xe-Anteil 10⁻⁶ beträgt dagegen nur 10⁹–10¹² kg.
- **Netto-Aussage.** Bei allen v aus Frage 1 gilt netto **Verlust**, sobald Einschläge > ~ 1 km vorkommen. Netto-Lieferung bräuchte einen Xe-Massenanteil des Projektils von ≳ m_lost/m, das sind 2 % (v = 1,5 km/s, η = 0,01) bis 50 % (η = 0,3), bei 4 km/s 13–400 %. Das ist physikalisch nur mit Xe-Hydrat oder -Eis erreichbar.
- **Sicherheit:** Schwellen (Größenordnung) mittel; η bei v < 3 v_esc gering; "Netto-Verlust bei kleinem Xe-Anteil" hoch.

### Frage 4: Flüchtige Stoffe (Skript 08, Datei 08_volatiles.out)

**Modell.** Lieferbare Masse = M_Quelle · Anteil, der Kreuzer wird · Treffer-Wahrscheinlichkeit. Die Treffer-Wahrscheinlichkeiten kommen aus der N-Körper-Probe und Öpik (Frage 1).

| Quelle | Lieferbare Masse in 1 Mrd a | nötiger Xe-Massenanteil für 5·10¹⁵ kg |
|---|---|---|
| Gürtel (10¹⁹–10²¹ kg) | 6·10¹³–1,5·10¹⁷ kg | 3 % bis > 100 % |
| Eisgürtel (10²⁰–10²² kg) | 10¹²–3·10¹⁷ kg | 1,7 % bis > 100 % |
| Auswurf der Schwestern | 10¹²–10¹⁵ kg | 5 bis > 100 (unmöglich) |

- **Bei realen Xe-Gehalten:** Chondrit 10⁻¹⁰–10⁻⁸ cm³STP/g entspricht 6·10⁻¹³–6·10⁻¹¹ Massenanteil, man bräuchte 10⁷–10⁹ Grünhafen-Massen. Solar-ähnliches Eis hat Xe ≈ 2,6·10⁻⁶ (alles O als H₂O, Xe/O = 3,6·10⁻⁷), man bräuchte 2·10²¹ kg, also > 10⁵× die obere Lieferung. Selbst Xe-Hydrat (56 % Xe) bräuchte nur 9·10¹⁵ kg, aber ein solcher Körper ist keine natürliche Zusammensetzung.
- **Zusammensetzung nötig:** ≳ 2 % (beste Dynamik) bis ≳ 100 % Xenon. Das wäre Xe-Hydrat oder Xe-Eis (zusammen 10¹⁶ kg ≈ ein Körper von ~ 9–15 km Radius, falls er ganz ankäme).
- **Kommt Xenon an?** Bei v_imp 1,3–2,5 km/s ja, weitgehend. Die spezifische Schockenergie (~ ½u² ≈ 0,3 MJ/kg) reicht, Xe-Eis zu schmelzen oder zu verdampfen (0,11 MJ/kg Sublimation), aber nicht, es zu entfesseln (v_th bei 1 000 K ~ 0,4 km/s < v_esc). Bei > 4–5 km/s entweicht ein wachsender Anteil. Beim Durchflug der Luft wird Xe von kleinen Körpern in der Luft abgegeben und bleibt in der Atmosphäre (Gesamt-KE < Bindung der Atmosphäre nur bei Körpern < 10¹⁴–10¹⁵ kg).
- **Wasser und Kohlenstoff:** Die 9·10¹⁶ kg Wasser sind 1,5 % der Planetenmasse. Per Komet bräuchte man 10⁻¹–10⁰ des oberen Treffer-Budgets. Das ist nur im äußersten Fall erreichbar. Wasser ist **nativ** viel plausibler (chondritisch 5–20 %). Kohlenstoff: nicht gesondert gerechnet.
- **Zur Frage "Alter der Luft 300 Mio – 1 Mrd a":** Der Gürtel wird in ~ 10⁶ a stark entleert, gestreute Körper in ~ 10⁵ a. Späte Lieferung bräuchte ein Ereignis, etwa eine Riesen-Instabilität nach Art des Nice-Modells (Riese 2 bei 7,5 liegt nahe der 2:1-Lage von Riese 1 bei 6,75). Diese ist nicht gerechnet.
- **Sicherheit:** Die Aussage, dass natürliche Zusammensetzungen um ≥ 10⁴ zu wenig Xe haben, ist hoch. Die Lieferbudgets sind ± 2–3 Größenordnungen (gering).

### Frage 5: Wege zu 10 bar Xenon, nach Plausibilität

Siehe Abschnitt 5.

## 4. Was das Ergebnis kippen könnte / nicht gerechnet

- **Massen der Quellen** sind frei gesetzt (±2 Größenordnungen). Das verschiebt die Lieferbudgets linear.
- **N-Körper-Probe:** nur 10⁵ a (nicht 10⁹), 800 Teilchen je Quelle, dt = 1 d mit 4. Ordnung (Energiefehler **nicht geprüft**), Planeten koplanar, kein Glutstein, keine Monde, **Riesen an der Obergrenze der Masse**. Mit leichteren Riesen wäre der Gürtel stabiler. Stochastische Effekte (Schwesterplanet kann selbst durch 3:1 gestört werden) nicht untersucht. Der Zähler braucht die dt-Korrektur (geprüft nur an einem Test).
- **Auswurf-Geschwindigkeits-Verteilung** (Pareto 1,5, Kappung 4 v_esc) ist grob. Ein steilerer Abfall würde mehr Auswurf bei v_∞ ≈ 0,6 km/s liefern, also v_imp ≈ 1,3 km/s.
- **Fehlende Sekulär- und Gezeitenwirkung des Sterns.** Stern-Radius 15 700 km: Körper mit q < 0,3 a₀ werden als verloren gezählt.
- **Oortwolke** nicht gewählt. Falls vorhanden, ist ihr Beitrag zu den schnellen Treffern (6–17 km/s, η ~ 0,1–0,3) potenziell der **Haupttreiber des Luftverlusts**, obwohl selten.
- **Eintritt:** isotherme Atmosphäre (inkonsistent mit adiabatischem Gradienten und Xe-Kondensation ab ~ 1,5–2 km); Strahlungsheizung von Xe-Plasma (~ 5 800 K) nicht gerechnet. C_h ± Faktor 3. Hydratbildung oder Xe-Wolken könnten die Dichte in der Höhe ändern.
- **Aufschlag auf Wasser:** Der Ozean ist 1,8 km tief. Wirkung auf Einschläge und Xe-Löslichkeit (~ 5·10¹⁴ kg Xe im Ozean bei 10 bar, 25 °C, grob 10 % der Luft) nicht gerechnet. Xe-Hydrat am Meeresboden (180 bar) möglich, aber ohne Stabilitätsdaten.
- **Impakt-Hydrodynamik:** η für 1,3–3 km/s und die Luftbilanz wurden nicht mit einem Hydrocode geprüft. Das ist der größte Unsicherheitsfaktor in Frage 3.
- **Nicht gerechnet:** Ausgasung aus dem Inneren, Xe-Verlust durch Sonnenwind oder Photoionisation (Xe ist schwer, thermisch sicher), Poynting–Robertson und YORP, Kollisionen im Gürtel, Planetenwanderung.
- **Gürtel bei 2,6 liegt auf der 2:1-Lücke** von Riese 1 bei 4,25. Das kippt die Gürtel-Annahme, falls es nicht der Gürtel-Rand ist.

## 5. Auswege nach Rang

Alle Wege mit natürlichem Xe-Anteil scheitern an derselben Schranke: 5·10¹⁵ kg Xe sind das ≥ 175-fache dessen, was Gestein und Eis bei Solar-Zusammensetzung höchstens enthalten.

1. **Natives Xe durch Setzung der Entstehungsbedingungen (am plausibelsten, aber eine Setzung).** Das System entsteht aus Material, das ≥ 200× mehr Xe pro Gestein trägt als solar, etwa durch r-Prozess-angereicherte Wolke und Einfang von Xe in amorphem Eis der Entstehungszone. Dann ist das Xe von Anfang an im Planeten (Ausgasung). Dies erklärt auch ein Alter der Luft = Alter des Planeten. Kein Lieferweg und keine Einschläge nötig. **Offen:** Anreicherung von 200× ist an der Grenze dessen, was r-Prozess-reiche Sterne zeigen (Faktor ~ 10–50, aus dem Gedächtnis, gering).
2. **Einzelner oder wenige Xe-Hydrat- bzw. Xe-Eis-Körper von 9–15 km Radius (10¹⁶ kg)**, die vor ~ 0,3–1 Mrd a eintrafen, bei v_imp ~ 1,3–2 km/s (heiße oder kalte Schwester als Quelle, sofern Xe dort als Hydrat/Eis kondensiert; die kalte Schwester mit 3–5 bar Xe und ~ 230 K ist nahe an der Kondensation). Physikalisch konsistent bei Ankunft, aber die Herkunft ist erfunden. Die Aufschlagenergie (10²² J) übertrifft die Bindungsenergie der Luft (3·10²¹ J). Die Treffer-Wahrscheinlichkeit liegt bei 10⁻³–10⁻² je Auswurfkörper.
3. **Kometenregen aus dem Eisgürtel nach einer Riesen-Instabilität** (erklärt das späte Alter 0,3–1 Mrd a). Das Xe müsste in diesem Eis zu ≳ 2 % vorliegen. Auch dafür gibt es keine Quelle. Obergrenze der Lieferung ~ 3·10¹⁷ kg.
4. **Atmosphäre einer der Schwestern, übertragen durch Einschläge:** unmöglich. Gas zerstreut sich, Einfang-Anteil ≪ 10⁻⁶.
5. **Nebelgas-Einfang, Spaltung/Zerfall von Xe aus Radioaktivität:** ausgeschlossen. Bondi-Radius 27 km < R. Die Zerfallsmenge wäre um viele Größenordnungen zu klein.

**Konsequenz für das Spiel:** 10 bar Xenon ist als Setzung des Weltenbaus ("diese Welt ist aus Xe-reichem Material entstanden") zu führen. Eine glaubwürdige Herleitung per Einschlaglieferung gibt es in diesem System nicht. Wenn die Luft später gekommen sein soll, ist ein einzelner Xe-Hydrat-Körper (Weg 2) die einzige konsistente Erzählung.

## 6. Dateien (Ordner `/private/tmp/claude-501/s/857319806681/scratchpad/blind-5.22/`)

| Datei | Inhalt |
|---|---|
| `01_basics.py`, `01_basics.out` | Konstanten, Hill-Radius, Hohmann-v_∞, Resonanzen, Atmosphäre |
| `02_opik.py`, `02_opik.out` | Öpik-Monte-Carlo je Quelle |
| `03_nbody.c`, `nbody` | N-Körper-Integrator (C) |
| `nb_m{0..4}_s*.out` | Roh-Ausgaben der N-Körper-Läufe (Mode 0 Gürtel, 1 heiße, 2 kalte Schwester, 3 gestreut, 4 Test) |
| `05_nbody_analysis.py`, `05_nbody_analysis.out` | Auswertung mit Nachweis-Korrektur |
| `07_opik_check.py`, `07_opik_check.out` | Öpik-Erwartung für den Validierungstest |
| `04_entry.py`, `04_entry.out` | Eintritts-Modell |
| `06_loss.py`, `06_loss.out` | Luftverlust und -bilanz |
| `08_volatiles.py`, `08_volatiles.out` | Xenon-Inventar und Lieferbudgets (die Zeile "geloest im Ozean" im Skript hat einen Einheitenfehler; richtig sind 5·10¹⁴ kg) |
| `bericht.md` | dieser Bericht |

**Sekundärquellen (Web-Suche, nicht im Original geprüft):** Schlichting et al. 2015 (sseh.uchicago.edu/doc/Schlichting_et_al_2015.pdf), Impact shoreline (arxiv.org/pdf/1910.10731), Marty et al. 2017 (boris.unibe.ch/105650).
