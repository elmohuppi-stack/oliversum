# Bericht blind-A: Strahlung, Heizung und Sauerstoff im ausgedachten Universum

Alle Eingaben sind Setzungen. Die Rechnung ist mit echter Physik und den unten genannten Stoffdaten gemacht. Kein Repository wurde gelesen.

## 1. Annahmen

| Nr. | Annahme | Quelle |
|---|---|---|
| A1 | Körper als Schwarzer Strahler, 5500 K, Bandfluss aus dem Planck-Gesetz | Standardphysik; Kontrolle: Planck-Gesamtintegral = sigma T^4 auf 1e-5 genau |
| A2 | Kugelgeometrie: Fluss am Orbit = (R/a)^2 * pi * Integral B_lambda; Mittel über die Kugel = Orbit-Fluss / 4; Albedo 0 (keine Angabe) | Geometrie; Albedo-Annahme |
| A3 | G = 100 * 6,674e-11 global (auch für die Sternbahn) | Setzung |
| A4 | g(r) = g0 (Rp/r)^2 (Planetenradius nur 63,5 km, Schwerkraft fällt deutlich mit der Höhe); isothermes Profil bei 270 K; Referenzdichte n0 = p0/(k*312 K) am Boden | Annahme; Mitte von 305–320 K |
| A5 | Xe-Stoßdurchmesser 0,43 nm; Exobase bei lambda_mfp = H_eff | aus dem Gedächtnis (Größenordnung sicher) |
| A6 | Wärmeleitung Xe: kappa(300 K) = 5,7 mW/(m K), Exponent 0,7 | aus dem Gedächtnis, ca. ±20 % |
| A7 | CO2-15-µm-Kühlung: A = 0,67 1/s, Biegemode 667 cm^-1, Besetzung f = 2 exp(-E/kT) (ca. 0,057 bei 270 K), Kühlung pro Molekül proportional n/(n+n_c) | A und E aus dem Gedächtnis; f und n_c Schätzung (n_c = 1e18 bis 1e20 m^-3, gering) |
| A8 | O + O + Xe-Rekombination k3 = 1e-45 bis 1e-44 m^6/s (= 1e-33 bis 1e-32 cm^6/s); O2-Dissoziationsenergie 5,12 eV | aus dem Gedächtnis (Größenordnung) |
| A9 | Xe-Absorption im Band sigma_Xe = 1e-23 bis 1e-21 m^2 | nicht bekannt, Größenordnung gesetzt (gering) |
| A10 | O2-Photolyse-Querschnitt sigma_O2 = 1e-23 bis 1e-22 m^2 | nicht bekannt, Größenordnung gesetzt (gering) |
| A11 | Atomares O: 1 % bzw. 0,01 % Mischungsverhältnis; O2 am Boden 1 % | Setzung |
| A12 | Wellen: akustischer Energiefluss p^2/(2 rho c) am Boden, gamma = 5/3 (Xe); Schwerewellen-Korrektur Faktor 1 bis 10 | Annahme; Frequenzcheck: omega = 3,5e-4 1/s << N = 0,044 1/s |
| A13 | Setzung W: Lesart A = Dämpfung bei n < 1e18 (Oberschicht); Lesart B = Dämpfung bei n > 1e18. Anteil, der oben ankommt, f_tr = 1 bis 5 %; Umwandlung in Wärme 0,5 bis 1 | Setzung gelesen; f_tr und c_w gesetzt |
| A14 | Tagesmittel: Photolyse nur in der halben Tageshälfte; Strahlung bei Orbit konstant (Bahnperiode 25 d >> Rotation) | Annahme |
| A15 | Konstanten (h, c, k, sigma, N_A, eV): CODATA 2018 | Standardwerte, aus dem Gedächtnis, Sicherheit hoch |
| A16 | Atomgewichte Xe 131,29, O 31,998 | Standardwerte, Sicherheit hoch |
| A17 | Wirkungsgrad 0,4 für XUV-Strahlung zu Wärme; für Wellen Großteil in Wärme | Setzung (0,4); Wellen gesetzt |

Skripte und Ausgaben liegen in `/tmp/claude-1002/s/127789622006/scratchpad/blind-A/` (siehe Abschnitt 5).

## 2. Geprüfte Schranken

- **S1 Leuchtkraft:** sigma*T^4*4*pi*R^2 = 1,607e23 W gegen gesetzt 1,6e23 W (Abweichung +0,45 %). Konsistent.
- **S2 Bahn:** Umlaufzeit 25,0 d mit G = 100 G_real (bei realem G: 250 d). Die Rotation (4–6 h) ist damit viel schneller als der Umlauf, die Strahlung ist stationär.
- **S3 Planetenmasse** aus g und R: 5,9e18 kg (mit G_fiktiv).
- **S4 Energiequelle des Körpers: nicht erfüllt.** Kelvin-Helmholtz-Zeit GM^2/(RL) = 2,6e4 a (mit G_fiktiv), bzw. 264 a mit realem G. Die Masse 1,77e25 kg liegt bei etwa 1e-4 der Brenngrenze, es gibt also keine Kernenergie. Die Leuchtkraft braucht eine ungenannte Quelle, sonst ist sie nicht über Jahrtausende haltbar.
- **S5 Flucht (nicht abheben):** Fluchtgeschwindigkeit an der Oberfläche 1116 m/s. Jeans-Parameter 36 an der Oberfläche, 6,0 am Exobase-Radius (380 km, Höhe 317 km). Jeans-Fluss 1,7e13 Teilchen/(m^2 s), Verlustzeit der gesamten Luft etwa 9e8 a. Die Abflug-Schranke ist bei diesen Werten auf geologischen Zeitskalen erfüllt.
- **S6 Schranke F6: nicht mit dem Schwarzen Strahler vereinbar.** Blackbody 5500 K liefert unter 145 nm im Mittel 8,6e-3 W/m^2, also das 22-Fache der Schranke 4e-4 W/m^2 (bei 5200 K: 7-fach, bei 5800 K: 58-fach). Die Schranke ist also nur einhaltbar, wenn der Stern unter 145 nm anders strahlt als ein Schwarzer Strahler. Für die Band-Rechnung wirkt sich das kaum aus (Mittel 0,111 statt 0,104 W/m^2).
- **S7 Energiehaushalt Oberfläche:** Mittlere Einstrahlung 550 W/m^2, Gleichgewichts-Temperatur ohne Albedo 313,9 K. Das passt zu 305–320 K, verlangt aber Albedo <= 0,1 (bei 0,2 wären es 297 K, außerhalb der Spanne).
- **S8 Zeitskalen:** Tag 4–6 h, Umlauf 25 d, Photolyse am oberen Rand etwa 1 d, O-Rekombination bei 1 % O: 16 a (n = 1e19, k3 = 1e-45) bis 0,4 a (n = 6e19). Wärmeleitung über die Säule (Leitungszeit): 28 d bei 1e16 m^-3, 1 a bei 1e17, 12 a bei 1e18. Die Leitung trägt daher auf Tagesskala praktisch nichts; "Gleichgewicht" ist nur als Langzeitmittel gültig.
- **S9 Konsistenz Ziel und Frage:** Der Text sagt "bleibt unter 270 K", die Frage 2 "hält bei 270 K". Ich rechne mit "bei 270 K" als Energiebilanz.

Höhen-Zuordnung (isotherm 270 K, mit spherischer Schwerkraft): n = 1e16 bei 123 km, 1e17 bei 94 km, 1e18 bei 72 km, 1e19 bei 56 km, 6e19 bei 46 km. Die Exobase liegt bei n = 1,9e13 m^-3 (317 km Höhe). Die Dichten der Fragen liegen also unterhalb der Exobase.

## 3. Antworten

### Frage 1: Fluss 130–175 nm am Planeten

- Orbit-Fluss (Band) bei 5500 K: **0,443 W/m^2**; Spanne 5200 bis 5800 K: 0,175 bis 1,02 W/m^2.
- Mittel über die Kugel (Ein- und Ausfall, /4): **0,111 W/m^2**; Spanne 0,044 bis 0,255 W/m^2.
- Der Band-Anteil am Gesamtfluss beträgt 0,020 %.
- **Sicherheit:** hoch für die Zahl unter den Setzungen; mittel für das Verhältnis zur Realität, weil ein echter Stern kein Schwarzer Strahler ist.
- **Modell:** Planck-Integration mit Skript `rechnung.py`, Teil "Frage 1"; Kontrolle gegen sigma T^4 bestanden.
- **Kippt:** Die Temperatur (Faktor 2,5 bis 2,3 für -300/+300 K), die Spektrumsform unter 175 nm, eine mögliche Albedo im Band.

### Frage 2: Heizung für Exobase 270 K

Heizbedarf Q_req (W/m^2 Wärme in der Atmosphäre, nach Abzug der O-Rekombinationswärme) pro Dichte n. Das Modell ist eine Energiebilanz über die Säule vom Niveau n bis zur Exobase: CO2-15-µm-Kühlung + Wärmeleitung - O-Rekombinationswärme. Spanne über k3, n_c, A, f und Delta T. Zentralwert in Klammern.

| n [m^-3] | CO2 0,1 % / O 1 % | CO2 0,1 % / O 0,01 % | CO2 0,3 % / O 1 % | CO2 0,3 % / O 0,01 % |
|---|---|---|---|---|
| 1e16 | 1,1e-6 (2,8e-7 bis 2,5e-6) | 1,1e-6 (2,8e-7 bis 2,5e-6) | 1,2e-6 (2,8e-7 bis 3,7e-6) | 1,2e-6 (2,8e-7 bis 3,7e-6) |
| 1e17 | 3,9e-6 (4,3e-7 bis 4,1e-5) | 3,9e-6 (4,3e-7 bis 4,1e-5) | 9,7e-6 (8,1e-7 bis 1,2e-4) | 9,7e-6 (8,1e-7 bis 1,2e-4) |
| 1e18 | 2,0e-4 (1,4e-5 bis 1,9e-3) | 2,0e-4 (1,4e-5 bis 1,9e-3) | 6,1e-4 (4,2e-5 bis 5,8e-3) | 6,1e-4 (4,2e-5 bis 5,8e-3) |
| 1e19 | 1,0e-2 (1,0e-3 bis 3,8e-2) | 1,0e-2 (1,0e-3 bis 3,8e-2) | 3,1e-2 (3,0e-3 bis 1,1e-1) | 3,1e-2 (3,0e-3 bis 1,1e-1) |
| 6e19 | 0,115 (0,023 bis 0,23) | 0,115 (0,023 bis 0,23) | 0,345 (0,070 bis 0,70) | 0,345 (0,070 bis 0,70) |

Die beiden O-Spalten sind praktisch gleich. Der O-Anteil spielt für Frage 2 keine Rolle: Selbst bei k3 = 1e-44 und 6e19 liegt die O-Rekombinationswärme unter 0,3 % des Kühlbedarfs.

Die Vergleichsgröße ist die verfügbare XUV-Wärme eta * F * (1 - exp(-sigma_Xe n H_eff)), mit F = 0,111 W/m^2 im Mittel. Bei sigma_Xe = 1e-22 m^2 ergibt sich:
- Verhältnis Q_req / verfügbar, zentral, 0,1 % CO2: 1e16: 0,002; 1e17: 0,001; 1e18: 0,008; 1e19: 0,23; 6e19: 2,6.
- Verhältnis Q_req / verfügbar, zentral, 0,3 % CO2: 1e16: 0,002; 1e17: 0,002; 1e18: 0,025; 1e19: 0,70; 6e19: 7,8.

Bei sigma_Xe = 1e-23 m^2 wird das Verhältnis bei 1e19 für 0,3 % CO2 größer als 1 (1,5); bei 6e19 ist es in allen Fällen größer als 1.

- **Antwort:** Bis etwa 1e18 m^-3 (Höhe ca. 72 km) reicht die verfügbare XUV-Wärme. Bei 1e19 reicht sie knapp und nur im Zentralwert. Bei 6e19 reicht sie nicht, und zwar um den Faktor 3 bis 8 (der absorbierte Bedarf liegt bei 0,29 bis 0,86 gegenüber höchstens 0,11 verfügbar).
- **Sicherheit:** gering. Der Fehlerfaktor liegt bei etwa 10, vor allem durch die CO2-Parameter.
- **Modell:** `rechnung.py`, Teil "Frage 2". Die Wärmeleitung spielt mit 1e-6 W/m^2 praktisch keine Rolle.

### Frage 3: Atomarer Sauerstoff

- Photonenfluss im Band, Mittel über Kugel: 8,4e16 1/(m^2 s). Unbeschattete Photolyse-Rate J = sigma_O2 * phi, mit der Abschirmung exp(-sigma_Xe n H_eff).
- Rekombination: Bei 1 % O ist die Zeit 1/(2 k3 n^2 y) = 16 a (1e19, k3 = 1e-45) bzw. 0,44 a (6e19). Das ist deutlich länger als die Nacht von 12 h. Der O überlebt also die Nacht; begrenzt wird er durch die Zufuhr aus der Photolyse, nicht durch die Rekombination.
- Ergebnis des Box-Modells (Mischungsverhältnis y = [O]/n, Obergrenze laut Setzung 2 % = vollständige Zerlegung von 1 % O2; sigma_O2 = 1e-22 m^2, Austausch 30 d):
  - Dichte-Scan bei sigma_Xe = 1e-22 m^2: 1e16: 1,83 %; 1e17: 1,81 %; 1e18: 1,66 %; 1e19: 0,042 %; 6e19: 0,000 %.
  - n = 1e19, sigma_Xe = 1e-22: 0,0014 % (1 d Austausch), 0,042 % (30 d), 0,40 % (365 d). Bei sigma_Xe = 1e-23: 0,32 %, 1,70 %, 1,97 %.
  - n = 6e19, sigma_Xe = 1e-23: 0,031 %, 0,60 %, 1,21 %. Bei sigma_Xe >= 1e-22: praktisch null.
- **Antwort:** Die Dichte-Abhängigkeit kommt von der Xe-Abschirmung, exponentiell mit n H_eff. Oberhalb von etwa 1e18 bleibt O bis zur Obergrenze von 2 % erhalten. Bei 1e19 nur einige Zehntel Prozent, bei 6e19 praktisch null (außer bei sehr durchsichtigem Xe).
- **Sicherheit:** gering. Die Größenordnung hängt fast ganz von sigma_Xe und sigma_O2 ab, die ich nicht kenne.
- **Modell:** `rechnung.py`, Teil "Frage 3" (Box-Modell, Tagesmittel, Euler-Schritt 1 h). Die Rechnung nimmt das globale Mittel der Flussdichte; das lokale Tagesmittel könnte J um den Faktor 1,3 bis 2 erhöhen.

### Frage 4: Wellen der thermischen Flut

- Energiefluss am Boden (akustisch-artig): **7,9e-3 W/m^2 bei 12 Pa; 0,27 W/m^2 bei 70 Pa.** Bei Schwerewellen (omega << N) ist der Fluss um den Faktor 1 bis 10 anders.
- Lesart A (Dämpfung in der Oberschicht, n < 1e18): Wärme in der Oberschicht 3,7e-3 bis 7,8e-3 W/m^2 (12 Pa) bzw. 0,13 bis 0,27 W/m^2 (70 Pa). Das reicht für alle Dichten bis 1e18 mit großem Überschuss.
- Lesart B (Dämpfung bei n > 1e18): durchgelassener Anteil 8e-5 bis 3,9e-4 W/m^2 (12 Pa) bzw. 2,7e-3 bis 1,3e-2 W/m^2 (70 Pa). Bei 1e18 braucht man 2e-4 (0,1 % CO2) bis 6e-4 (0,3 % CO2). Das reicht bei 70 Pa, bei 12 Pa nur knapp.
- **Antwort:** Bei 1e18 und darüber reichen die Wellen nur, wenn sie hoch genug amplitudenstark sind (70 Pa) und Lesart B gilt. Bei 1e19 und darüber reichen sie in keiner Lesart, weil der Bedarf 0,01 bis 0,35 W/m^2 beträgt.
- **Sicherheit:** mittel für die Größenordnung am Boden, gering für den Anteil f_tr und die Lesart von W.

### Frage 5: Trägt die Luft?

Die Luft trägt die Oberschicht unter den Setzungen nur bis etwa 1e18 m^-3 (ca. 72 km), wo 2e-4 bis 6e-4 W/m^2 Heizbedarf gegen bis zu 0,03 W/m^2 verfügbare XUV-Wärme stehen; bei 1e19 bis 6e19 reicht die XUV-Wärme (höchstens 0,044 W/m^2) nicht aus, weil der CO2-Kühlbedarf bei 0,3 % CO2 auf 0,03 bis 0,35 W/m^2 steigt, und die größte Wärmequelle ist die Wellenenergie bei 70 Pa (0,13 bis 0,27 W/m^2), bei 12 Pa die XUV-Strahlung (0,02 bis 0,04 W/m^2), während die O-Rekombination vernachlässigbar ist.

## 4. Was das Ergebnis kippen könnte, und was ich nicht gerechnet habe

**Kippfaktoren (grob nach Größe):**
1. Xe-Absorption im Band (sigma_Xe): verschiebt den Heizort und den O-Erhalt um Größenordnungen.
2. CO2-Kühlung: A, f und die kritische Dichte n_c. Hier liegt der größte Teil der Spannen in Frage 2.
3. Lesart von Setzung W (Dämpfungsort) und die Wellenart (Faktor 1 bis 10 am Boden, f_tr 1 bis 5 %).
4. Höhen-Zuordnung über die Schwerkraft-Abnahme: Die Temperatur des Profils (270 K angenommen, Boden 312 K) verschiebt die Dichte-zu-Höhe-Zuordnung; das habe ich nicht quantitativ durchgerechnet.
5. Lokales statt globales Mittel für die Photolyse (Faktor 1,3 bis 2).
6. Die Energiequelle des Körpers (S4) ist ungeklärt; die Leuchtkraft ist in der Rechnung eine Setzung.
7. Die F6-Schranke widerspricht dem Schwarzen Strahler (S6). Wenn der Stern unter 145 nm kürzer strahlt, ändern sich Frage 1 und 3 nur wenig, Frage 2 kaum.

**Nicht gerechnet:**
- Eine vollständige 1-D-Thermosphäre mit selbstkonsistenter Temperatur, Wärmeleitung, Konvektion und Dynamik.
- Photochemie (O3, NO, andere Ionen), Xe-Photoabsorption als Spektrum statt als konstanter Querschnitt, O2-Querschnitte im Band als Funktion der Wellenlänge.
- Schwerewellen-Dispersion und Dämpfung als Funktion der Höhe.
- Transport von O2 und O durch Mischung von unten (nur als Box-Modell mit Zeitskala T_mix).
- Der Unterschied zwischen "unter 270 K" und "bei 270 K" (S9).

## 5. Dateien

- Skript: `/tmp/claude-1002/s/127789622006/scratchpad/blind-A/rechnung.py`
- Ausgabe aller Teilrechnungen: `/tmp/claude-1002/s/127789622006/scratchpad/blind-A/ausgabe.txt`
- Nachrechnung (Leitungszeiten, Verhältnisse Heizbedarf zu verfügbar): `/tmp/claude-1002/s/127789622006/scratchpad/blind-A/check.txt`
- Bericht: `/tmp/claude-1002/s/127789622006/scratchpad/blind-A/bericht.md`
