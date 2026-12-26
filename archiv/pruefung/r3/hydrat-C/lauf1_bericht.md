# Zweitpruefung: Xe-Hydrat an Land (Hydrat-C)

Ordner: /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C

## Kurzfassung

- Hydrat ist am Meeresspiegel nicht stabil (P_eq etwa 4,5 bis 11 MPa, Luft 1 MPa). Es ist erst **oberhalb** einer Grenzhoehe z* stabil, nicht unterhalb. Die Frage "bis zu welcher Hoehe" trifft die Physik also nicht genau.
- Trocken (62 K/km): z* ca. 0,53 km (Spanne 0,10 bis 0,80 km). Feucht (35 bis 40 K/km): z* ca. 0,95 km (Spanne 0,18 bis 1,60 km). Die Spanne kommt vor allem aus den Hydrat-Stoffdaten, die ich nur aus dem Gedaechtnis habe.
- Ein Hydratgletscher von 100 m Dicke kostet je nach Gradient und Skalenhoehe (Zentralwerte) 0,1 bis 21 % des Luftdrucks. Bei 1 km Dicke sinkt der Restdruck trocken je nach Skalenhoehe auf 0,7 bis 8,8 bar. Die Gletscherdicke ist aus den Gaben nicht ableitbar.
- Xe-Kaeltefalle: fluessig ab ca. 1,9 bis 2,2 km (trocken), fest ab ca. 2,3 bis 2,6 km (trocken). Feucht fest ab ca. 3,6 bis 4,9 km.
- Mit dem Druckkriterium von 10 % liegt die Landobergrenze bei ca. 0,2 km, also unter der Hydratgrenze. Hydrat und "Luft erhalten" schliessen sich damit aus, sofern man das 10-%-Kriterium ansetzt.

## 1. Annahmen

Alle Zahlen sind mit Quelle oder mit "Gedaechtnis" und Sicherheit angegeben.

| Groesse | Wert | Quelle / Sicherheit |
|---|---|---|
| Radius R | 63,5 km | Auftrag |
| g | 9,81 m/s^2 | Auftrag |
| G | 100 x 6,674e-11 m^3/(kg s^2) | Auftrag; G_real aus CODATA 2018, hoch (Gedaechtnis) |
| Planetenmasse | 5,93e18 kg | g R^2 / G, Rechnung |
| p0 (Meer) | 10 bar = 1,0 MPa | Auftrag |
| Molare Masse Xe | 0,1313 kg/mol | Auftrag, hoch |
| R | 8,314 J/(mol K) | SI-Definition, exakt |
| Trockener Gradient | 62 K/km | Auftrag; Kontrolle g/cp = 61,97 K/km mit cp = 5/2 R (einatomiges Gas), hoch |
| Feuchter Gradient | 35 bis 40 K/km | Auftrag; Kontrolle siehe unten, mittel |
| Druckprofil trocken | p = p0 (T/T0)^e, e = g/(Rs Gamma) = 2,50 | Standard-Hydrostatik mit idealem Gas, hoch |
| Druckprofil feucht | e = 3,9 bis 4,4 | dieselbe Formel mit 35 bis 40 K/km, mittel (siehe Grenzen) |
| Landverteilung | Anteil Land oberhalb z = 0,5 exp(-z/hs) des Kugelareals, hs 150 bis 600 m | Auftrag; die Lesart "Anteil oberhalb z" ist meine Auslegung |
| Hydrat-Gleichgewicht | P_eq = P_ref exp[b (1/273,15 - 1/T)], P_ref = 0,45 MPa, b = 6000 K (Bereich 0,2 bis 0,8 MPa; 5000 bis 7000 K) | aus dem Gedaechtnis, gering bis mittel. Ich erinnere keinen Literaturwert sicher. |
| Xe-Hydrat Formel | Xe.5,75 H2O, Massenanteil Xe 0,559 | aus Molmassen, hoch |
| Xe-Hydrat Dichte | 1806 kg/m^3 (Bereich 1636 bis 1852) | sI-Gitter a = 12,0 A (Bereich 11,9 bis 12,4 A), 46 H2O und 8 Gaeste je Zelle; Gitter aus dem Gedaechtnis, mittel-gering |
| Xe-Dichte im Hydrat | 1009 kg/m^3 (Bereich 915 bis 1035) | Rechnung aus den beiden obigen Werten |
| Xe Tripelpunkt | 161,4 K, 81,6 kPa | Gedaechtnis, hoch |
| Xe Siedepunkt | 165,0 K bei 1 atm | Gedaechtnis, hoch |
| Xe kritischer Punkt | 289,7 K, 5,84 MPa | Gedaechtnis, mittel-hoch |
| Verdampfungsenthalpie | 12,6 kJ/mol | Gedaechtnis, mittel. Psat nach Clausius, Unsicherheit ca. 20 % |
| Sublimationsenthalpie | 14,9 kJ/mol (aus Schmelzwaerme 2,3 plus Verdampfung) | Gedaechtnis, gering-mittel |
| Wasser im Hydrat | 1 km^3 Hydrat enthaelt ca. 0,8 km^3 Wasser | Rechnung aus den Dichten |

Modellannahmen:
1. Die Luft ist reines Xe und hydrostatisch im Gleichgewicht. Meer und Land liegen unter derselben Luft. Die Temperatur faellt linear mit der Hoehe.
2. Hydrat ist stabil, wenn p(z) >= P_eq(T(z)). Wasser wird als Eis oder Fluessigkeit vorausgesetzt. Die Kurve H-I-V (unter 273,15 K) wird wie die Kurve H-Lw-V behandelt.
3. Hydratgletscher liegen auf dem Land oberhalb z*, haben die Dicke H und sind ueberall stabil. Die Massenbilanz gilt fuer den Gleichgewichtszustand mit gleichem T0 und gleichem Gradienten.
4. Der Xe-Verlust durch Hydrat wird ueber die ganze Kugel gemittelt. Die Luftmasse ist M = (A/g) 0,5 p0 (1 + I), mit I = int phi(z) (1/hs) exp(-z/hs) dz.
5. Die Kaeltefalle: fluessig, wenn p >= Psat_fl(T) mit 161,4 < T < 289,7 K. Fest, wenn T <= 161,4 K und p >= Psub(T). Der Uebergang wird ohne Unterkuehlung gerechnet.
6. Es gibt keine Stroemung, keine Wasserquelle, keine Eisdynamik und keine Waermebilanz. Diese Modelle fehlen.

## 2. Geprueft: Schranken

| Schranke | Ergebnis |
|---|---|
| Hydrat am Meer (10 bar, 305 bis 320 K) | P_eq = 4,5 bis 11,2 MPa. Verhaeltnis p/P_eq = 0,09 bis 0,22. **Nicht stabil.** (01) |
| Gradient trocken aus g/cp | 61,97 K/km gegen Auftrag 62 K/km. **Erfuellt.** (01) |
| Gradient feucht, Saettigung | Reine Xe-Saettigung ergibt nach Clapeyron-Form ca. 21 bis 33 K/km (T 190 bis 250 K, L 80 bis 96 kJ/kg). Der Auftrag 35 bis 40 K/km liegt darueber. **Schwach konsistent:** Feucht ab Oberflaeche ist nicht begruendet, weil die Luft bei T0 > Tc ueberkritisch und unter Saettigung ist. (01, 02) |
| Entweichen (Jeans-Parameter) | v_esc = 1116 m/s, v_mp(Xe, 310 K) = 198 m/s, lambda = 32. **Erfuellt**, Xe bleibt gehalten. (01) |
| Hydratmasse gegen Luft | 1 m Hydrat ueber die ganze Kugel = 1010 kg/m^2 = 1 % der 10-bar-Luftsaeule (1,02e5 kg/m^2). 101 m Hydrat wuerden die gesamte Luft binden. **Die Luft ist knapp.** (01) |
| Planetenmasse | 5,93e18 kg, Groessenordnung eines kleinen Mondes. Keine Gegenprobe noetig. (01) |
| Kritisch | Oberflaechenluft bei 305 bis 320 K ist ueber Tc = 289,7 K, also kein fluessiges Xe an der Oberflaeche. **Erfuellt.** (01) |
| Wasserstand des Meeres | Nicht angegeben. Das Wasser fuer Hydrat kann ich nicht pruefen. |

## 3. Antworten

### Frage 1: Grenzhoehe z*

**Ergebnis:** Hydrat ist am Landboden stabil oberhalb von z*. Unterhalb ist es nicht stabil.
- Trocken (62 K/km): Zentralwert 0,53 km. Spanne 0,10 bis 0,80 km ueber die ganze Parameterwahl. Bei festen Stoffdaten (P_ref 0,45 MPa, b 6000 K) und T0 von 305 bis 320 K: 0,39 bis 0,66 km.
- Feucht (35 bis 40 K/km): Zentralwert 0,95 km (bei 37,5 K/km). Spanne 0,18 bis 1,60 km. Bei festen Stoffdaten und T0 305 bis 320 K: 0,65 bis 1,30 km.
- Zum Vergleich: die 273,15-K-Hoehe (Gefrierpunkt, Bedingung fuer Eis) liegt trocken bei 0,64 km und feucht bei 1,05 km. Hydratgletscher aus Eis koennen also erst oberhalb von max(z*, z_273) liegen.

**Sicherheit:** gering bis mittel. Die Hoehe haengt stark vom Gleichgewichtsdruck ab, den ich nur aus dem Gedaechtnis habe. Die Temperaturabhaengigkeit ist robuster.

**Modell:** Die Luft kuehlt nach T(z) = T0 - Gamma z ab. Der Druck folgt p = p0 (T/T0)^e. Z* ist die Hoehe, an der p(z) = P_eq(T(z)). Oberhalb davon ist die Luft kalt und dicht genug fuer Hydrat, weil P_eq schneller faellt als p.

**Skript:** 02_schwellen_hydrat_kaelte.py, Ausgabe 02_ausgabe.txt.

### Frage 2: Flaechenanteil ueber z*

Anteil der Kugeloberflaeche = 0,5 exp(-z*/hs). Gerechnet ueber die Parameterspanne aus Frage 1:

| hs | trocken: Spanne (Zentralwert) | feucht: Spanne (Zentralwert) |
|---|---|---|
| 150 m | 0,2 bis 25 % (1,5 %) | 0,0 bis 15 % (0,1 %) |
| 300 m | 3,4 bis 35 % (8,6 %) | 0,2 bis 28 % (2,1 %) |
| 600 m | 13 bis 42 % (20,8 %) | 3,5 bis 37 % (10,3 %) |

**Sicherheit:** mittel bei der Geometrie. Die Spanne kommt aus Frage 1.

**Modell:** Das Land liegt zu 50 % der Kugel und seine Hoehenverteilung ist exponentiell. Der Teil oberhalb z* ist also 0,5 exp(-z*/hs).

**Skript:** 02_schwellen_hydrat_kaelte.py, Ausgabe 02_ausgabe.txt.

### Frage 3: Hydratdicke und Restdruck

**Ergebnis (Zentralwerte: T0 312,5 K, P_ref 0,45 MPa, b 6000 K):**

Restdruck am Meer p_f in bar, je nach H (Zeilen) und Skalenhoehe hs (Spalten):

| H | trocken hs 150 | trocken hs 300 | trocken hs 600 | feucht hs 150 | feucht hs 300 | feucht hs 600 |
|---|---|---|---|---|---|---|
| 100 m | 9,85 | 9,15 | 7,86 | 9,99 | 9,78 | 8,93 |
| 300 m | 9,57 | 7,75 | 4,71 | 9,97 | 9,38 | 7,22 |
| 1 km | 8,76 | 4,78 | 0,69 | 9,91 | 8,27 | 3,85 |
| 2 km | 7,89 | 2,83 | 0,07 | 9,83 | 7,16 | 1,91 |

Die Grenzhoehe z* steigt dabei nur wenig, z.B. trocken hs 300 m von 0,55 km (100 m) auf 0,81 km (2 km).

Die Dicke, die die Gleichgewichts-Bedingung zulaesst: Fuer 10 % Druckverlust gilt H = 774 m (trocken, hs 150), 119 m (trocken, hs 300), 44 m (trocken, hs 600). Feucht: 14,6 km, 516 m und 93 m.

Empfindlichkeit bei H = 1 km, trocken, hs 300 m: p_f = 3,05 bis 5,75 bar, je nach P_ref und b, und 3,5 bis 6,0 bar bei T0 von 305 bis 320 K.

**Die Dicke im Gleichgewicht kann ich aus den Gaben nicht ableiten.** Es fehlt ein Eis-Fliessgesetz. Das Ergebnis ist die Luftbilanz fuer die vorgegebenen H-Werte.

**Sicherheit:** mittel fuer die Massenbilanz, gering fuer die Zahlen (P_eq, Dichte).

**Modell:** Die Hydratschicht bindet Xe aus der Luft. Mit I = int phi (1/hs) e^(-z/hs) dz ist der Restdruck p_f = p0 - g rho_Xe H exp(-z*(p_f)/hs) / (1 + I). Die Gleichung ist monoton, die Loesung eindeutig. Ist kein Restdruck moeglich, nimmt das Hydrat die Luft ganz auf (dann 0,07 bar bei 2 km, hs 600 trocken).

**Skript:** 03_luftbudget_hydratgletscher.py, Ausgabe 03_ausgabe.txt.

### Frage 4: Xe-Menge und Hydratvolumen

- Pro km^3 Hydrat: 1,01 Gt Xe (Spanne 0,92 bis 1,04 Gt, aus der Dichte).
- Gesamter Xe-Vorrat (10 bar ueberall): 5165 Gt = ca. 5100 km^3 Hydrat (Spanne 4990 bis 5650 km^3). Die Modell-Luftmasse mit dem Land-Profil ist nur ca. 0,9 davon: 4500 bis 4800 km^3 Hydrat-Aequivalent.
- Beispiele (zentral, trocken, hs 300 m): H = 100 m: 407 km^3 Hydrat, 411 Gt Xe. H = 1 km: 2489 km^3, 2512 Gt Xe.
- Feucht, hs 300 m: H = 100 m: 104 km^3, 105 Gt Xe. H = 1 km: 824 km^3, 832 Gt Xe.

**Sicherheit:** mittel (Dichte). Die Spanne kommt aus der Gitterkonstante.

**Modell:** Xe-Masse = rho_Xe x Volumen. Das Volumen ist H x Flaeche (0,5 A exp(-z*/hs)).

**Skript:** 01_stoffdaten_schranken.py (Dichte), 03_luftbudget_hydratgletscher.py (Mengen).

### Frage 5: Kaeltefalle

- Trocken: Xe wird fluessig bei 1,91 bis 2,22 km (Zentralwert 2,06 km). Fest bei 2,32 bis 2,56 km (Zentralwert 2,44 km). Die feste Grenze ist die Hoehe mit T = 161,4 K.
- Feucht (35 bis 40 K/km): kein Kondensat in den meisten Faellen. Ausnahme ist 40 K/km bei 305 K, dort fluessig ab 3,57 km. Fest bei 3,6 bis 4,9 km (Zentralwert 4,2 km bei 37,5 K/km).
- Das Maximum von p/Psat im fluessigen Bereich liegt trocken bei 2,2 bis 2,5 (also gesaettigt), feucht bei 0,6 bis 0,9 (nicht gesaettigt) fuer 35 bis 37,5 K/km.

**Antwort:** Das Xe gefriert (fest) trocken ab 2,3 bis 2,6 km, feucht ab 3,6 bis 4,9 km. Vorher kondensiert es trocken als Fluessigkeit ab ca. 1,9 bis 2,2 km.

**Sicherheit:** mittel fuer die Hoehen trocken (Tripelpunkt, Clausius-Gleichung). Gering fuer den feuchten Fall, weil dort die Saettigungsannahme nicht trägt.

**Modell:** Dasselbe Profil wie oben. Die Grenze liegt dort, wo p(z) gleich Psat(T(z)) bzw. Psub(T(z)) wird.

**Skript:** 02_schwellen_hydrat_kaelte.py, Ausgabe 02_ausgabe.txt.

### Frage 6: Obergrenze der Landhoehe

Die Obergrenze ist keine feste Zahl. Sie haengt davon ab, wieviel Druckverlust man zulaesst. Dieser Wert steht nicht im Auftrag und ist deshalb eine Setzung:

| Druckverlust gegenueber Meer (ohne Hydrat) | trocken | feucht (37,5 K/km) |
|---|---|---|
| 10 % | 0,21 km | 0,21 km |
| 25 % | 0,55 km | 0,56 km |
| 50 % | 1,22 km | 1,29 km |

Dazu kommt die Kaeltefalle (Frage 5) als zweite Grenze: trocken ca. 2,1 bis 2,6 km, feucht ca. 3,6 bis 4,9 km. Die Obergrenze ist das Minimum aus beiden.

**Begruendung mit Druckverlust:** Auf Land in der Hoehe h ist der Druck p(h)/p0 = (1 - h/z_top)^e mit z_top = T0/Gamma. Das ist der Druckverlust, den das Land gegenueber dem Meer schon ohne Hydrat hat. Mit dem Kriterium "hoechstens 10 % Verlust" liegt die Obergrenze bei ca. 0,2 km. Die Hydratzone liegt aber erst ab z* = 0,5 km (trocken), wo der Druck schon 24 % unter dem Meeresdruck liegt. **Das 10-%-Kriterium und die Hydratzone schliessen sich deshalb aus.** Bei 25 % liegt die Grenze knapp ueber der trockenen z*.

**Sicherheit:** mittel fuer die Hoehen. Das Druckkriterium ist eine Wahl.

**Skript:** 03_luftbudget_hydratgletscher.py (Abschnitt Frage 6).

## 4. Was das Ergebnis kippen koennte, und was ich nicht rechnen konnte

Groesste Unsicherheiten, nach Einfluss geordnet:
1. **Gleichgewichts-Druck des Xe-Hydrats (P_ref, b).** Aus dem Gedaechtnis. Die Grenzhoehe ist sehr empfindlich. Ein Faktor 2 im Druck verschiebt z* um mehrere 100 m.
2. **Hydrat-Dichte.** Gitterkonstante aus dem Gedaechtnis. Beeinflusst die Mengen in Frage 3 und 4 um ca. 10 bis 15 %.
3. **Feucht-Gradient 35 bis 40 K/km.** Nach meiner Rechnung ist er mit reinem Xe nicht konsistent (Saettigung erst bei ca. 2 km oder tiefer). Bei trockener Abkuehlung bis zur Kaeltefalle ist die Rechnung in sich stimmig.
4. **Hydrat-Kurve unter 273,15 K.** Dort gilt H-I-V statt H-Lw-V. Ich habe nur eine Kurve gerechnet. Die Gletscherbasis liegt wegen des Gefrierpunkts ohnehin hoeher (0,64 km trocken, 1,05 km feucht). Die Flaeche oberhalb sinkt dann trocken bei hs 300 m von 8,6 % auf 6,0 %.
5. **Xe-Sublimation und Frost.** Der Frost oberhalb von 2 bis 4 km ist eine weitere Xe-Senke, die ich nicht in die Luftbilanz (Frage 3) eingerechnet habe. Ohne Schichtdicke ist sie nicht rechenbar.
6. **Wasserversorgung.** Jedes km^3 Hydrat braucht ca. 0,8 km^3 Wasser. Die Meerestiefe ist nicht angegeben, deshalb kann ich nicht pruefen, ob das Wasser reicht.
7. **Gleichgewichtsdicke H.** Nicht aus den Gaben ableitbar. Ohne Eis-Fliessgesetz oder Gletscher-Massenbilanz kann ich sie nicht bestimmen.
8. **Kinetik und Waermebilanz.** Bildung und Zerfall von Hydrat brauchen Zeit und Waerme. Beides habe ich nicht gerechnet.
9. **Landverteilung.** Ich habe "Anteil oberhalb z = exp(-z/hs)" gelesen. Eine andere Lesart (Dichte der Hoehen) wuerde die Flaechenanteile aus Frage 2 aendern.
10. **Frage 1 ist im Wortlaut anders als die Physik.** Der Auftrag fragt "bis zu welcher Hoehe", gemeint ist stabiles Hydrat ab einer Hoehe. Ich habe die Physik beantwortet.

Nicht gerechnet: Eisdynamik, Hydrat-Gletscherprofile, Frostschicht unter Frage 5, Wasserbilanz, Kinetik, Waermebilanz.

## 5. Dateien

Alle Dateien liegen in /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C:
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/01_stoffdaten_schranken.py (Konstanten, Stoffwerte, Schranken)
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/01_ausgabe.txt
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/02_schwellen_hydrat_kaelte.py (Fragen 1, 2, 5)
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/02_ausgabe.txt
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/03_luftbudget_hydratgletscher.py (Fragen 3, 4, 6)
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/03_ausgabe.txt
- /tmp/claude-1000/s/902845108742/scratchpad/hydrat-C/bericht.md (dieser Bericht)
