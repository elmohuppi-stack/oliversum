# Blinde Zweitpruefung: Xenon-Hydrat an Land (C2)

Ordner: `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2`. Gelesen wurde nur der Auftrag; kein Projektordner.

## Kurzfassung

- **Frage 1 ist mit einer Umkehrung zu beantworten.** Hydrat ist an der Oberflaeche nicht stabil. Stabil wird es erst **oberhalb** einer Grenze z* (ca. 230 bis 940 m). Eine Obergrenze nach oben gibt es in der Atmosphaere nicht.
- **Die Hydratschicht verschlingt in den gerechneten Faellen den groessten Teil der Luft** (Restdruck in den meisten Faellen unter 2 bar, Spanne 0 bis 6 bar). Das ist mit einer Massenbilanz gegengeprueft (10 bar Xe entsprechen ca. 100 m Hydrat ueber die ganze Kugel).
- **Frage 6 laesst sich so nicht beantworten.** Mit diesem Modell gibt es keine Obergrenze der Landhoehe aus dem Druckverlust. Die einzige Schwelle ist eine Untergrenze fuer hs, unterhalb der sich kein Hydratgleichgewicht oberhalb des Xe-Gefrierpunkts einstellt (hs ca. 160 bis 240 m). Dort uebernimmt die Kaeltefalle.

---

## 1. Annahmen

| # | Annahme | Quelle / Herkunft | Sicherheit |
|---|---|---|---|
| A1 | Luft = reines Xe, ideales Gas, Hydrostatik, eine Saeule fuer Meer und Land | Auftrag; Standardphysik | hoch |
| A2 | M(Xe) = 131,3 g/mol, R = 8,314462618 J/(mol K), N_A = 6,02214076e23 /mol | Auftrag; SI exakt | hoch |
| A3 | Trockene Adiabate, Gamma = g/cp mit cp = 5/2 R/M (einatomig). Ergibt 61,97 K/km, passt zu 62 K/km | Physik, Rechnung | hoch |
| A4 | Feuchte Abkuehlung 35 bzw. 40 K/km, linear mit der Hoehe, als Setzung | Auftrag | Setzung |
| A5 | Druckprofil p(z) = p_s (1 - Gamma z / Ts)^n mit n = g/(R_s Gamma) (n = 2,50 trocken; 4,43 bei 35 K/km; 3,87 bei 40 K/km). Folgt aus Hydrostatik bei linearem T(z) | Rechnung | mittel (feucht ist keine echte Pseudoadiabate) |
| A6 | Oberflaechentemperatur Ts konstant ueber Meer und Land: 305, 312,5, 320 K | Auftrag (Spanne) | Setzung |
| A7 | Hydrat-Gleichgewicht: ln(p/MPa) = -29,204 + 0,10004 T | Auftrag (Sugahara 2016, Gl. 1, nicht nachgeprueft) | Setzung |
| A8 | Massenanteil Xe im Xe*5,75 H2O: 131,3/(131,3 + 5,75 * 18,015) = 55,9 % | Rechnung aus Stoffdaten | hoch |
| A9 | Hydratdichte aus sI-Kristallstruktur: 46 H2O + 8 Xe je Zelle, Gitterkonstante a = 1,19 bis 1,21 nm. Ergibt 1,76 bis 1,85 g/cm^3, Mitte 1,81 | Gedaechtnis; a ca. 1,20 nm (Sicherheit mittel). Dichte 1,806 gerechnet | mittel |
| A10 | Land: Anteil der Kugeloberflaeche ueber z ist 0,5 exp(-z/hs) (Auftrag). hs = 150, 300, 600 m | Auftrag | Setzung |
| A11 | Gletschermodell "Schicht": Hydrat der Dicke H auf dem Land ueber z*, Flaechenanteil F = 0,5 exp(-z*/hs). Oberseite z* + H im Gleichgewicht mit der Luft. Massenbilanz: Druckverlust = g rho w H F | Modellannahme von mir | gering bis mittel (Hauptunsicherheit) |
| A12 | Alternative Geometrie (Sensitivitaet): ebene Oberseite, Dicke pro Landpunkt = z_top - h | Modellannahme von mir | Vergleich |
| A13 | Xe-Tripelpunkt 161,4 K, 0,817 bar (0,0817 MPa) | Gedaechtnis | hoch |
| A14 | Xe kritisch 289,7 K, 5,84 MPa; Normalsiedepunkt 165,0 K | Gedaechtnis | hoch |
| A15 | Dampfdruck fluessig: ln(p/bar) = 9,438 - 1556/T, durch Tripel- und kritischen Punkt gelegt | Naeherung, Gedaechtnisdaten | mittel |
| A16 | Sublimationsenthalpie 14,9 kJ/mol (nur fuer Frost unter dem Tripeldruck) | Gedaechtnis (aus Schmelz- plus Verdampfungsenthalpie) | gering bis mittel |
| A17 | Keine Kinetik, keine Zeitskalen, keine Wasserdampf-/Feuchtephysik, kein Waermeaustausch mit dem Boden | Vereinfachung; nicht geprueft | - |

---

## 2. Schranken, die geprueft wurden

| Schranke | Ergebnis | Folge |
|---|---|---|
| Hydrat-Gleichgewicht bei 10 bar: T = 291,9 K | Ober­flaechentemperatur 305 bis 320 K liegt darueber | Kein Hydrat am Meeresspiegel. Schranke erfuellt, Grenze z* > 0 |
| Stabilitaetsrichtung: p/p_eq steigt mit der Hoehe | Hydrat stabil fuer z > z* | Frage 1 ("bis zu") ist umgekehrt. Siehe Antwort 1 |
| Xe-Kritische Temperatur 289,7 K | Oberflaeche ist ueberkritisch. Am Gleichgewicht (290 K, 0,8 MPa) ist das Gas unter Pc (5,84 MPa) | Keine Schranke gerissen |
| Dry-Adiabate g/cp | 61,97 K/km | Auftrag konsistent |
| Skalenhoehe Xe bei 310 K: RT/(Mg) | 2001 m | Druckabfall ueber die Landhoehen von 0,2 bis 1 km ist moderat, aber nicht vernachlaessigbar |
| Jeans-Parameter m g R/(kT) fuer Xe bei 310 K | 31,7 | Kein Entweichen. Atmosphaere ist stabil |
| Fluchtgeschwindigkeit 1116 m/s, thermische Geschw. Xe 243 m/s | Verhaeltnis gross | Keine Schranke gerissen |
| Planetenmasse aus g und R bei G = 100 G_real | 5,93e18 kg | Kein Widerspruch |
| Xe-Masse der Atmosphaere (10 bar) | 5,17e15 kg | Bezugsgroesse fuer Frage 4 |
| Massenbilanz-Schnellcheck: 10 bar Xe = g rho w H, ueber die ganze Kugel | H = 1e6 / (9,81 * 1806 * 0,559) = 101 m Hydrat | Robuste Groessenordnung. Schon 100 m Hydrat auf 15 % der Flaeche (ca. 670 m) verbrauchen die Luft |
| Frostschwelle | Xe-Tripel 161,4 K. Kaeltefalle liegt zwischen 2 und 4,5 km | Siehe Frage 5 |
| Gleichgewichtstemperatur bei 10 bar | 291,9 K vs. Auftrag "nahe 292 K" | Auftrag konsistent |

---

## 3. Antwort je Frage

### Frage 1: Hoehe, ab der Hydrat am Land stabil ist

**Ergebnis:** Hydrat ist stabil **oberhalb** z*. Eine Obergrenze ("bis zu") folgt nicht.

| Abkuehlung | Ts = 305 K | Ts = 312,5 K | Ts = 320 K |
|---|---|---|---|
| trocken 62 K/km | 230 m | 362 m | 493 m |
| feucht 35 K/km | 439 m | 690 m | 939 m |
| feucht 40 K/km | 376 m | 591 m | 805 m |

**Spanne:** z* = 230 bis 940 m. Trocken 230 bis 490 m, feucht 375 bis 940 m.
**Sicherheit:** mittel. Die Gleichung ist gesetzt, die Stoffdaten sind unmittelbar, die Unsicherheit liegt im Adiabaten-Modell (A5, A6).

**Modell:** Hydrat ist stabil, wenn p(z) > p_eq(T(z)). Mit p(z) = p_s f(z) und T(z) = Ts - Gamma z gibt das die Nullstelle z*. Dazu ist p/p_eq monoton steigend mit der Hoehe, deshalb ist die Grenze stabil nach oben.
**Skript:** `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/rechnung.py`, Abschnitt "Frage 1 und 2".

### Frage 2: Anteil der Kugeloberflaeche ueber z*

Anteil = 0,5 exp(-z*/hs).

| Fall (Ts = 312,5 K) | z* | hs = 150 m | hs = 300 m | hs = 600 m |
|---|---|---|---|---|
| trocken | 362 m | 4,5 % | 15,0 % | 27,4 % |
| feucht 35 K/km | 690 m | 0,5 % | 5,0 % | 15,8 % |
| feucht 40 K/km | 591 m | 1,0 % | 7,0 % | 18,7 % |

Gesamtspanne ueber Ts und Gamma: hs = 150 m: 0,1 bis 10,8 %. hs = 300 m: 2,2 bis 23,2 %. hs = 600 m: 10,4 bis 34,1 %.
**Sicherheit:** hoch fuer die Formel, mittel fuer z*.
**Skript:** wie Frage 1.

### Frage 3: Gleichgewichtsdicke der Hydratgletscher und Restdruck

**Modell (A11):** Schicht der Dicke H auf dem Land ueber z*. Oberseite z* + H ist im Gleichgewicht, daher Restdruck am Meeresspiegel ps' = p_eq(T(z*+H)) / f(z*+H). Massenbilanz: Druckverlust p0 - ps' = g rho w H F. Die Gleichgewichtsdicke H* ist die Nullstelle.

**Feste Dicken (Referenz Ts = 312,5 K, hs = 300 m, trocken):**

| H | Restdruck ps' | Verlust | Massenbilanz verlangt Flaechenanteil F | vorhanden |
|---|---|---|---|---|
| 100 m | 5,68 bar | 43 % | 44 % | 15 % |
| 300 m | 1,84 bar | 82 % | 27 % | 15 % |
| 1 km | 0,037 bar | 99,6 % | 10 % | 15 % |
| 2 km | 0,0002 bar | 100 % | 5 % | 15 % |

Die festen Dicken sind nicht im Gleichgewicht, wenn "verlangt" und "vorhanden" nicht gleich sind.

**Gleichgewichtsdicke H*** (Referenz Ts = 312,5 K, hs = 300 m):

- trocken: H* = 658 m, Restdruck 0,25 bar
- feucht 35 K/km: H* = 2005 m, 0,03 bar
- feucht 40 K/km: H* = 1435 m, 0,08 bar

Ueber alle Faelle mit Gleichgewicht: H* = 150 m bis 3,8 km, Restdruck 0,0003 bis 6 bar. Bei hs = 600 m: H* = 150 bis 490 m, Restdruck 0,9 bis 6,4 bar.
Dichte-Spanne (trocken, hs = 300 m): H* = 640 bis 676 m.

**Spanne (Mitte):** H* = 0,15 bis 3,8 km, Restdruck nahe 0 bis 6 bar.
**Sicherheit:** gering. Die Modellwahl allein verschiebt H* um einen Faktor 2 bis 3 (ebene Oberseite: H ca. 0,8 bis 2,3 km). Der Befund "fast die ganze Luft geht verloren" ist robuster als die Zahl H*.
**Skript:** `rechnung.py` (Abschnitt "Frage 3 und 4"), `flaechenmodell.py`.

### Frage 4: Xenon in der Hydratschicht und Hydratvolumen

Xe-Masse = Druckverlust/g * A_Kugel. Hydratvolumen V = H* F A_Kugel. A_Kugel = 5,07e10 m^2.

Referenz trocken, Ts = 312,5 K, hs = 300 m, H* = 658 m, F = 15,0 %:

- Xe in der Schicht: 5,0e15 kg (98 % der Atmosphaeren-Xe von 5,17e15 kg)
- Hydratvolumen: 4990 km^3
- Hydratmasse: 9,0e15 kg (rho = 1806 kg/m^3), Xe-Anteil 56 % (Kontrolle: 5,04e15 kg)

Spanne ueber alle Faelle mit Gleichgewicht: Xe 1,9e15 bis 5,2e15 kg (36 bis 100 % der Atmosphaere). Hydratvolumen 1860 bis 5120 km^3.
**Sicherheit:** mittel fuer die Groessenordnung, gering fuer den genauen Wert (A11, A9).
**Skript:** `rechnung.py`, Abschnitt "Frage 3 und 4".

### Frage 5: Hoehe, ab der Xe aus der Luft gefriert (Kaeltefalle)

Ohne Hydrat (reine Luftsaeule, Druck aus der Adiabate):

| Fall | Kondensation (fluessig) | Frost (fest) |
|---|---|---|
| trocken, Ts 305 bis 320 K | 1,9 bis 2,2 km | 2,3 bis 2,6 km |
| feucht 35 K/km | keine: Druck unter dem Tripeldruck, direkt fest | 4,1 bis 4,5 km |
| feucht 40 K/km | 3,6 km | 3,6 bis 4,0 km |

Fest bei T = 161,4 K (Tripelpunkt), bei p < 0,817 bar direkt aus dem Dampf (Sublimationskurve). Die Scan-Korrektur bei niedrigem Druck verschiebt die Frosthoehe um bis zu ca. 0,2 km nach oben.
**Wichtig:** Die Hydratgrenze z* (230 bis 940 m) liegt weit unter der Kaeltefalle (ca. 2 bis 4,5 km). Hydrat bindet das Xe also zuerst.
**Obergrenze der Frost-Senke:** Xe oberhalb der Gefrierhoehe ist 5 bis 20 % der Gesamtmasse (trocken 18 bis 20 %, feucht 35 K/km 5 bis 6 %, feucht 40 K/km 7 bis 9 %). Das ist eine Obergrenze fuer das Frostvolumen, keine Dynamik (Fallen, Schnee, Wiederverdampfen nicht gerechnet).
**Sicherheit:** mittel fuer die Hoehen, gering fuer Frost unter dem Tripeldruck (A15, A16).
**Skript:** `rechnung.py` (Abschnitt "Frage 5"), `frost.py`.

### Frage 6: Obergrenze der Landhoehe bei erlaubtem Druckverlust

Die Frage ist so nicht eindeutig zu beantworten. Ergebnisse des Modells:

- **Verlust im Hydratgleichgewicht** (A11, Ts = 312,5 K): fuer alle hs von 160 bis 1000 m, bei denen ein Gleichgewicht existiert, liegt der Verlust zwischen ca. 31 und 100 %. Er faellt mit wachsendem hs (mehr Land oberhalb z*, dünnere Gleichgewichtsschicht). Eine Obergrenze fuer hs aus einem Verlustkriterium folgt daraus nicht.
- Verlust <= 10 %: fuer keinen hs im Bereich 50 bis 1000 m.
- Verlust <= 50 %: erst fuer hs >= 820 bis 870 m (feucht). Trocken: nie im Bereich.
- **Schwelle:** Unterhalb von hs ca. 160 m (trocken), 240 m (feucht 35 K/km) bzw. 220 m (feucht 40 K/km) existiert kein Hydratgleichgewicht oberhalb von 161,4 K. Dort geht das Xe in die Kaeltefalle. Die Senke ist dann <= 5 bis 20 % (Obergrenze, s. Frage 5).
- Ebene-Oberseite-Geometrie (A12): Verlust 95 bis 100 % fuer hs = 300 bis 900 m.

**Antwort:** Die einzige aus diesem Modell folgende Obergrenze ist hs <~ 160 bis 240 m. Dann bleibt der Hydratsenke die Luft erhalten, die Kaeltefalle nimmt aber bis zu 5 bis 20 % auf. Oberhalb dieser Schwelle verliert die Luft mindestens etwa 30 %, meist fast alles. Das Kriterium "Verlust" begruendet keine Obergrenze der Landhoehe im Sinne der Frage. Sicherheit: gering.
**Skript:** `rechnung.py` (Abschnitt "Frage 6", Raster in der Ausgabe nach dem Lauf), `flaechenmodell.py`, `frost.py`.

---

## 4. Was das Ergebnis kippen koennte, und was nicht gerechnet wurde

**Kippt das Ergebnis:**
1. **Schichtmodell (A11).** Der Befund "fast die ganze Luft geht verloren" ist ueber zwei Geometrien robust (Schicht und ebene Oberseite, je 95 bis 100 % in den Faellen mit Gleichgewicht). Die Zahl H* ist es nicht.
2. **Feuchter Adiabat (A4, A5).** Die Setzung linearer Abkuehlung mit n = g/(R_s Gamma) ist keine echte Pseudoadiabate. Die Hoehe z* koennte um 10 bis 30 % abweichen.
3. **Gleichgewichtsgleichung (A7).** Sie ist eine Setzung, nicht gegengeprueft. Die Hydratgrenze reagiert empfindlich auf den Koeffizienten 0,10004 (Ts-Abhaengigkeit).
4. **Hydratdichte (A9).** Eingabebereich 1,76 bis 1,85 g/cm^3. Die Xe-Menge in der Schicht skaliert damit, H* nur schwach.
5. **Konstanter Ts und Gamma.** Wenn Gas entzogen wird, veraendert sich Gamma nicht (trocken), das Feuchte-Profil aber schon.
6. **Verdunstung/Kondensation des Hydrats am Glacier-Rand, Wasser im Hydrat, Zeitskalen.** Nicht gerechnet. Die Frage nach der Gleichgewichtseinstellung ist offen.

**Nicht gerechnet:**
- Kinetik und Zeitskalen der Hydratbildung und des Frost-Fallens (Schranke "Zeitskalen" ist nicht geprueft).
- Die Dynamik der Kaeltefalle: Frost faellt, verdampft wieder, wird neu abgelagert.
- Das Wechselspiel Hydrat / Frost, wenn die Hydratgleichgewichtsschicht den Frostbereich erreicht.
- Stoffdaten aus Quellen (Sugahara, Kristalldaten): nicht nachgeprueft. Alle Stoffwerte sind aus dem Gedaechtnis (siehe A7 bis A16).
- Wasser-/Eisbildung am Meer und Hydrat-Gleichgewichte mit Wasser (nicht im Auftrag).

---

## 5. Dateien im Ordner

- `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/rechnung.py`: Hauptrechnung (Schranken, z*, Gletscher, Kaeltefalle, Obergrenze)
- `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/ausgabe.txt`: Ausgabe von `rechnung.py`
- `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/flaechenmodell.py`: Sensitivitaet mit ebener Oberseite
- `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/frost.py`: Xe-Anteil oberhalb der Frosthoehe
- `/tmp/claude-1000/s/902845108742/scratchpad/hydrat-C2/bericht.md`: dieser Bericht

Hinweis zur Ausgabe: `ausgabe.txt` stammt vom letzten Lauf von `rechnung.py`, danach wurde die Hauptrechnung nicht mehr geaendert. Die Zahlen im Bericht stammen aus den Laeufen von `rechnung.py`, `flaechenmodell.py` und `frost.py`.
