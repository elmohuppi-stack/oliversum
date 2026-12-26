# Hält der 63,71-km-Planet sein Xenon? (500 Mio a)

**Kurz:** Ja. Verlust im Grundfall 0,004 %, in den ungünstigsten gerechneten Fällen unter 1 %; "mindestens 90 % bleiben" mit etwa 85 % Sicherheit (eigenes 1D-Modell, nicht an einer echten Atmosphäre geeicht). Die Antwort hängt an CO2-Kühlung und daran, dass die Wellen tief brechen.

## Annahmen und Stoffwerte (soweit nicht Setzung; alles aus dem Gedächtnis)
- 1D, Kugelmittel (F/4), stationär; Untergrenze n = 1e22 m^-3, 220 K (Höhe 1,31 R); O, CO dort 0.
- O2-Schumann-Runge-Kontinuum ~1e-21 m² (145-165 nm), CO2 1e-23 bis 7e-23 m²: Sicherheit mittel, Faktor 2-3.
- CO2 15 µm: A = 1,5 /s (hoch); Anregung durch O 1,5e-18 m³/s (mittel, Literatur etwa 1,5-6e-18); durch Xe 1e-22 (geraten, ohne Einfluss).
- CO2 bekommt von unten halb so viel IR wie bei allseitiger 220-K-Strahlung (geometrische Obergrenze im freien Raum).
- Binäre Diffusion b = 2-7e20 /m/s (harte Kugeln, Faktor 2); Wärmeleitung Xe 5,5 mW/mK (hoch), O nach Banks & Kockarts (mittel); O+O+M 3e-45 m^6/s (niedrig bis mittel).
- Wirbeldiffusion K = 10 m²/s (Sättigung der Flut nach Lindzen, ~9); Heizung = Photonenenergie minus Bindungsenergie (eher zu viel).

## Schranken
- Fluchtgeschwindigkeit 1,12 km/s; Bindungsparameter Xe am Boden bei 220 K: 45, Skalenhöhe 1,42 km.
- 10 % Verlust = 3e12 Xe/m²/s, Leistung nur ~3e-7 W/m². UV unter 200 nm: 0,086 W/m². Die Energie entscheidet also nichts; es kommt auf die Temperatur oben an.
- Ionen: Unter 102 nm hat ein 4500-K-Körper ~2e-7 W/m² (vernachlässigbar). Läge die ganze Obergrenze 5e-4 W/m² dort, wäre Ionenverlust nicht mehr sicher klein (grob bis Größenordnung 10 %). Heiße O-Atome und Wind: vernachlässigbar (Abschätzung).

## 1. Verlust (modell.py, scan.txt)
- Grundfall: **4e-5** (0,004 %). Oben 196 K, Exobase bei 2,4 R, dort noch 73 % Xe; absorbiert werden 0,007 W/m².
- Einzelne Variationen (Stoßraten, Querschnitte, Leitung, O2, Diffusion, K 0-100): 1e-5 bis 7e-4. CO2 nur 0,03 %: 8e-4. Volle IR-Rückstrahlung (unphysikalisch streng): 4e-3. K = 1000: 0,1.
- Gestapelt ungünstig (O-CO2 1e-18, K = 100, Querschnitte x2): 9e-3.
- Spanne: **1e-5 bis 1e-2; es bleiben mindestens 99 %.** Jeans-Formel; Werte über 0,1 heißen nur "Luft geht verloren".

## 2. Reserve (grenzen.py, grenzen2.py)
UV-Faktor (alles unter 200 nm) bis 10 % Verlust:

| K (m²/s) | 1 | 3 | 10 | 30 | 100 |
|---|---|---|---|---|---|
| Faktor | 30 | 60 | 140 | 300 | 750 |

- Belastbare Reserve: **etwa Faktor 30, wahrscheinlich um 100** (Spanne 30-500). Bei K = 10: O-CO2 zehnmal langsamer 90, volle Rückstrahlung 70.
- K = 0 ergibt nur 6; das halte ich für ein Artefakt (CO2-Nachschub dann rein molekular ab der Untergrenze).
- **CO2 ist die Bedingung:** ohne 15-µm-Kühlung geht die Luft ganz verloren. Mehr CO2 schadet bei heutigem UV nicht.
- Durchmischung: mehr K hebt bei heutigem UV den Verlust (Grenze ~1000 m²/s), stützt aber bei viel UV den CO2-Nachschub.
- Stoßraten und Diffusion (Faktor 3-10) ändern das Ja nicht.

## 3. Setzung W (schranken.py, grenzen.py)
- **Ja, W oder etwas Gleichwertiges ist entscheidend.** Flutfluss unten grob 0,07 W/m² (Spanne 0,01-1; lineare Theorie, Tag 5 h). Käme er oben an, wäre die Luft weg.
- Tragbare Heizung oben bei heutigem UV: **1e-4 bis 4e-4 W/m²** (abgelegt bei n = 1e17-1e18), ungünstig 7e-5; bei n = 1e16 ebenfalls 7e-5. Das sind ~0,1-0,5 % von 0,07 W/m².
- W erlaubt 0,009 %, also 1e-6 bis 9e-5 W/m²: Abstand bei 0,07 W/m² Flutfluss Faktor 15-60, bei 1 W/m² nur 1-4, mit zusätzlich ungünstiger Kühlung keiner.
- Physikalisch ist W für die Hauptflut plausibel: Sie sättigt (c = ΩR = 22 m/s), bei n = 1e18 bleiben ~4e-7 W/m². Nicht geprüft: kurze, schnelle Wellen (Wetter, Konvektion, Gelände), die höher kommen.

## 4. Planetenradius bei gleicher Schwere (rbis.py, radius.py)
- 10-%-Grenze: **Grundfall 54 km**, ungünstig gestapelt **60 km**; die übrigen Varianten mit CO2 50-59 km (UV x100: 59 km; Wellenheizung 1e-4: 58 km).
- Sicher ab etwa 60 km; 63,71 km reichen, aber nur mit ~6 % Radius-Abstand zum ungünstigen Fall (~18 % zum Grundfall). Bei 50 km ist im Grundfall alles weg.
- Ohne CO2-Kühlung wären ~74 km nötig. Größer hilft stark: 80 km Verlust 3e-9.

## Was das Ergebnis kippen könnte
- Wellen oder andere Heizung oben über ~1e-4 W/m² (auch elektrische Ströme, Tag-Nacht-Winde; nicht gerechnet).
- Ein Modellfehler: Eigenbau, 1D, ohne Vergleich mit Erde oder Mars; Xe-Ausströmen selbst kühlt nicht; Kühlung durch CO2 vereinfacht (ein Band, grobe Strahlungsflucht). Eine erste Fassung (modell_v1.py) war numerisch instabil und zeigte falsches Durchgehen; ihre Zahlen gelten nicht.
- Ionisierende Strahlung nahe der Obergrenze statt nach 4500-K-Spektrum.
- Einzelne Läufe bei sehr hohem UV konvergieren schlecht; die UV-Faktoren sind auf vielleicht Faktor 2 zu nehmen.

Alle Skripte und Ausgaben: /tmp/claude-1002/s/134448347530/scratchpad/blind-luft/
