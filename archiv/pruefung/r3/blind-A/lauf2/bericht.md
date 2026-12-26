# Bericht: Strahlung, Oberschicht und Wellen eines ausgedachten Planeten

Alle Zahlen stammen aus `/tmp/claude-1002/s/127789622006/scratchpad/blind-A2/rechnung.py` (Ausgabe in `ausgabe.txt`). Die Eingaben gelten als Setzungen. Es wurden keine Repositories oder Projektdateien gelesen.

## 1. Annahmen und Quellen

| Nr. | Annahme / Wert | Quelle |
|---|---|---|
| A1 | Stern als Schwarzer Strahler, Planck-Verteilung für Bandanteile | Planck-Gesetz; Kontrolle durch numerische Integration (`pruefung_planck.py`), Abweichung nach Faktor pi (Radianz zu Exitanz) unter 1e-4 |
| A2 | Mittel über Tag und Kugel = S/4 (S = L/(4 pi a^2)) | Geometrie; Tagseitenmittel S/2 als Alternative genannt |
| A3 | Konstanten k_B, N_A, h, c, sigma (SI) | SI-Definition 2019 (exakt) |
| A4 | Atommassen Xe 131,29 u, O2 31,998 u, O 15,999 u | Aus dem Gedächtnis, hohe Sicherheit (IUPAC-Werte) |
| A5 | Isotherme Atmosphäre 310 K (Mitte von 305–320 K) für die Höhe-Dichte-Zuordnung; Oberschicht-Skalenhöhen bei 270 K | Annahme |
| A6 | Schwere g(r) = g0 (R/r)^2, g0 = 9,81 m/s^2 (Setzung) | Setzung, Kugelgeometrie |
| A7 | gamma = 5/3 (Xe einatomig, O2 vernachlässigt) | Aus dem Gedächtnis, hohe Sicherheit |
| A8 | CO2 15-um-Band: Einstein-A = 0,7 s^-1 | Aus dem Gedächtnis, mittlere Sicherheit (Faktor ~1,5) |
| A9 | O-63-um-Feinstruktur: A = 8,9e-5 s^-1; Niveaus 227,7 K und 326,6 K | Aus dem Gedächtnis, hohe Sicherheit |
| A10 | Quenching von CO2(01^10) durch Xe: 1e-19 bis 1e-17 m^3/s | Geschätzt, geringe Sicherheit (unbekannt) |
| A11 | Quenching durch O-Atome: 3e-18 m^3/s | Aus dem Gedächtnis (~3e-12 cm^3/s), geringe bis mittlere Sicherheit |
| A12 | Stoßquerschnitt Xe–Xe 5e-19 m^2 | Aus dem Gedächtnis, mittlere Sicherheit |
| A13 | Wärmeleitfähigkeit Xe ~5,5e-3 W/(m K) | Aus dem Gedächtnis, mittlere Sicherheit |
| A14 | O + O + M: k3 = 1e-45 m^6/s (Spanne 3e-46 bis 3e-45); O + O2 + M: kO3 = 8e-46 m^6/s | Aus dem Gedächtnis, geringe Sicherheit (Faktor ~3) |
| A15 | O2-Absorption 130–145 nm: sig_O2 = 1e-23 m^2 | Aus dem Gedächtnis, geringe Sicherheit (Faktor ~10) |
| A16 | Xe-Absorptionsquerschnitt im Band: 1e-24, 1e-23, 1e-22 m^2 | Variiert; keine Quelle. Die Schranke <145 nm schließt 1e-22 aus (Abschnitt 2) |
| A17 | Absorbierter Anteil der Bandstrahlung in der Oberschicht f_abs = 0,1 bis 1; Großteil der Wellenenergie in Wärme = 0,5 bis 1 | Annahme |
| A18 | Gezeitenwelle: Schwerewelle mit k_h = s/R (s = 1, 2), Periode 4–6 h; Energiefluss F = p'^2 k_h/(2 rho N) (Boussinesq-Herleitung im Skript) | Herleitung; rho und N aus dem Boden |
| A19 | Lokale Bilanz ohne vertikalen Transport und ohne O2-Nachlieferung; Photolyse-Tagesmittel = subsolar/4 | Annahme |
| A20 | Exobase = Jeans-Niveau mit lambda_J(Xe) = 6; Exobase-Dichte ~9e14 m^-3 bei 322 km Höhe | Rechnung (Abschnitt 2, Befund) |

## 2. Geprüfte Schranken

| Schranke | Ergebnis |
|---|---|
| Stefan-Boltzmann: L = 4 pi R^2 sigma T^4 gegen Eingabe L | 1,607e23 W gegen 1,6e23 W, Abweichung +0,45 %. **Erfüllt** |
| Solarkonstante am Planeten | S = 2192 W/m^2; Mittel über Kugel 548 W/m^2 |
| Energie: absorbierbare Leistung pi R^2 S | 2,8e13 W. Heizungen (Abschnitt 3) bleiben weit darunter. **Erfüllt** |
| Zeitskalen: Umlaufzeit, Tide, Schallgrenze | Umlauf 25 d (mit G x 100; mit echtem G ~250 d). Akustische Grenzperiode 4 pi H/c = 140 s, Tide 4–6 h, Brunt-Väisälä N = 0,034 s^-1. Die Welle ist also eine Schwerewelle, keine Schallwelle. **Erfüllt** |
| Schranke <145 nm: Heizung höchstens 4e-4 W/m^2 | Einfallender Mittelfluss <145 nm: 8,6e-3 W/m^2, also **um Faktor 21 zu hoch**, falls alles absorbiert wird. Mit Wirkungsgrad 0,4 verlangt die Schranke einen oberhalb n = 1e18 absorbierten Anteil von höchstens 12 %. Das bedeutet sig_Xe(<145 nm) <= 1,1e-23 m^2. **Verletzt für sig_Xe = 1e-22 m^2; nur mit sig_Xe <= 1e-23 m^2 vereinbar** |
| Jeans-Fluchtparameter (Hebt-nicht-ab-Setzung) | lambda_J(Xe) = 36 am Boden (270 K); bei der Exobase lambda_J(Xe) = 6, lambda_J(O) = 0,7. Xe entweicht bei der Exobase kaum, atomarer O dagegen **thermisch**. Das ist ein Problem für Frage 3 (O-Verlust nicht modelliert) |
| Lage der Exobase gegenüber den Heizdichten | Exobase (lambda_J = 6) bei n ~ 9e14 m^-3 (322 km). Die Heizdichten 1e16 bis 6e19 m^-3 liegen 1 bis 4 Größenordnungen darüber, also tiefer in der Atmosphäre. **Lücke**: Heizung dort wirkt nicht direkt auf die Exobase |
| Mittlere freie Weglänge = Skalenhöhe (klassische Exobase) | Wird innerhalb der gebundenen Atmosphäre nicht erreicht (sig n H = 17 bei n = 1e13 m^-3). Deshalb Jeans-Kriterium verwendet |
| Wärmeleitung nach unten/oben | Schätzung kappa dT/H = 2,4e-5 W/m^2 (50 K über H ~ 12 km). Vernachlässigbar gegen Heizungen, aber **vergleichbar mit der Obergrenze bei n <= 1e17** |
| Exobase 270 K gegen Boden 305–320 K | Nicht widersprüchlich, aber eine Oberschicht, die kälter ist als der Boden. Dies ist eine Setzung ohne Begründung |

## 3. Antworten

### Frage 1: Strahlungsfluss 130–175 nm (Mittel über Tag und Kugel)

Anteil der Schwarzkörperleistung im Band: f(5500 K) = 2,01e-4 (Planck-Integral, bestätigt numerisch).

- F = S/4 · f = 548 W/m^2 · 2,01e-4 = **0,11 W/m^2**
- Spanne bei T = 5500 ± 300 K: 0,055 W/m^2 (5200 K) bis 0,21 W/m^2 (5800 K).
- Alternative Mittelung (nur Tagseite): doppelt so groß.

Sicherheit: hoch für die Rechnung, mittel für die Mittelungsdefinition.

### Frage 2: Obergrenze der zusätzlichen Heizung (global, nach Wirkungsgrad, W/m^2)

Modell: Lokale Strahlungsbilanz der Schicht bei 270 K. CO2-15-um-Kühlung mit Quenchen durch Xe und O, Boltzmann-Verhältnis exp(-h nu/kT) = 0,029. Dazu O-63-um-Kühlung, die höchstens 0,4 % der CO2-Kühlung ausmacht. Obergrenze H_max = Kühlung pro Volumen mal lokale Skalenhöhe bei 270 K.

Zelle: zentral (k_Xe = 1e-18, k_O = 3e-18 m^3/s) [Min–Max über das Gitter k_Xe 1e-19…1e-17, k_O 1e-18…1e-17].

| n [m^-3] | CO2 0,1 % / O 1 % | CO2 0,3 % / O 1 % | CO2 0,1 % / O 0,01 % | CO2 0,3 % / O 0,01 % |
|---|---|---|---|---|
| 1e16 | 1,3e-6 [2,9e-7 – 1,0e-5] | 3,6e-6 [5,4e-7 – 3,0e-5] | 1,1e-6 [1,2e-7 – 9,9e-6] | 3,4e-6 [3,4e-7 – 3,0e-5] |
| 1e17 | 6,1e-5 [8,2e-6 – 2,7e-4] | 1,8e-4 [2,3e-5 – 8,2e-4] | 5,9e-5 [6,6e-6 – 2,7e-4] | 1,8e-4 [2,0e-5 – 8,2e-4] |
| 1e18 | 1,8e-3 [4,2e-4 – 2,8e-3] | 5,4e-3 [1,3e-3 – 8,5e-3] | 1,8e-3 [3,9e-4 – 2,8e-3] | 5,4e-3 [1,2e-3 – 8,5e-3] |
| 1e19 | 2,0e-2 [1,3e-2 – 2,1e-2] | 6,0e-2 [3,9e-2 – 6,4e-2] | 2,0e-2 [1,3e-2 – 2,1e-2] | 6,0e-2 [3,8e-2 – 6,4e-2] |
| 6e19 | 1,0e-1 [9,2e-2 – 1,0e-1] | 3,0e-1 [2,8e-1 – 3,0e-1] | 1,0e-1 [9,1e-2 – 1,0e-1] | 3,0e-1 [2,7e-1 – 3,0e-1] |

Zusätzlich: Bei hohen Dichten ist die Kühlung etwa proportional zu A(15 um); eine Änderung von A um ±50 % ändert die Werte dort um etwa ±50 %. Die Spanne bei 1e19 und 6e19 ist schmal, weil die Quenchrate dort die Strahlungsrate übersteigt und die Kühlung nahe dem Gleichgewichtswert sättigt. Die Kühlung hängt dann nur noch von n_CO2, A und dem Boltzmann-Faktor ab.

Sicherheit: gering (Quenchraten und A unbekannt; lokales Modell ohne Wärmetransport).

### Frage 3: Atomarer Sauerstoff in der Oberschicht

Modell: O2 + h nu → 2 O mit Photolyse J = sig_O2 · phi · exp(-tau), tau = Xe-Absorption oberhalb (sig_eff n H); Rekombination 2 O + M → O2 + M und O + O2 + M → O3, O2 wird verbraucht (Vollspaltung ergibt 2 % O, passend zur Setzung „bis 2 %“). Zeitabhängige Bilanz über 1 und 10 Jahre, ohne Transport.

Ergebnisse (k3 = 3e-46 m^6/s; Kennzahl „O-Anteil“ = Anteil des gespaltenen O2, der als O verbleibt):

| sig_Xe [m^2] | n [m^-3] | 1 Jahr: gespalten | 1 Jahr: O-Anteil | 1 Jahr: x_O | 10 Jahre: O-Anteil | 10 Jahre: x_O |
|---|---|---|---|---|---|---|
| 1e-24 | 1e19 | 76 % | 98 % | 1,48 % | 96 % | 1,88 % |
| 1e-24 | 6e19 | 71 % | 51 % | 0,72 % | 16 % | 0,31 % |
| 1e-23 | 1e19 | 50 % | 97 % | 0,97 % | 93 % | 1,78 % |
| 1e-23 | 6e19 | 5 % | 40 % | 0,04 % | 6 % | 0,06 % |
| 1e-22 | 1e19 | 0,04 % | 96 % | 0,001 % | 72 % | 0,008 % |
| 1e-22 | 6e19 | ~0 % | – | ~0 % | – | ~0 % |

Für n = 1e16 bis 1e18 m^-3 gilt: Der O2 wird in etwa 1 Jahr zu rund 78 % gespalten und nach 10 Jahren praktisch vollständig; der O-Anteil bleibt dabei bei praktisch 100 %. Die Rekombinationszeit (für 2 % O) liegt bei 1e17 m^-3 zwischen 8e4 und 3e5 Jahren, bei 1e18 m^-3 zwischen 2,6e2 und 7,9e3 Jahren. Die Abhängigkeit von n: Mit steigender Dichte nimmt die Abschirmung durch Xe zu (exp(-tau)), und die Rekombination wächst mit n^2. Beides senkt den O-Anteil bei 6e19 m^-3 deutlich. Die Schranke <145 nm schließt sig_Xe = 1e-22 m^2 aus, deshalb ist die letzte Zeile nur formal.

Mit k3 zwischen 3e-46 und 3e-45 m^6/s verschieben sich die Werte bei 1e19 m^-3 nach 1 Jahr kaum (unter 3 Prozentpunkte), nach 10 Jahren um bis zu etwa 10 Prozentpunkte. k3 ist dennoch eine der großen Unsicherheiten.

Sicherheit: gering. Ohne Transport und ohne O2-Nachlieferung aus dem 10-bar-Boden sind die O-Werte obere Schranken. Der Jeans-Verlust von O (lambda_J(O) = 0,7 an der Exobase) ist nicht enthalten, und er würde den O-Anteil senken.

### Frage 4: Wellenenergiefluss am Boden für Druckamplituden 12 bis 70 Pa

Die Gezeitenwelle ist eine Schwerewelle (Periode 4–6 h, N = 0,034 s^-1). Der Energiefluss am Boden ist F = p'^2 k_h/(2 rho N) mit rho = 50,6 kg/m^3 und k_h = s/R (s = 1, 2). Dieser Ausdruck ist unabhängig von der Periode.

- s = 1: F = 6,6e-4 W/m^2 (12 Pa) bis 2,2e-2 W/m^2 (70 Pa)
- s = 2: F = 1,3e-3 W/m^2 (12 Pa) bis 4,5e-2 W/m^2 (70 Pa)

Größenordnung: **10^-3 bis 10^-2 W/m^2**, bei 70 Pa und s = 2 knapp 0,05 W/m^2.

Nicht anwendbar, weil es sich nicht um eine Schallwelle handelt: die akustische Obergrenze p'^2/(2 rho c_s) liefert 7,8e-3 bis 0,27 W/m^2 und überschätzt den Fluss um etwa eine Größenordnung. Nach Setzung W erreicht dieser Fluss die Oberschicht unverändert, weil die Dämpfung erst unterhalb von 1e18 m^-3 einsetzt.

Sicherheit: mittel (Modellwahl Schwerewelle, k_h unbekannt).

### Frage 5: Reicht die Heizung zum Halten der Exobase bei 270 K?

Heizquellen (global, nach Wirkungsgrad 0,4):

- Band 130–175 nm: 4,4e-3 bis 4,4e-2 W/m^2 (f_abs 0,1 bis 1)
- Schwerewellen: 3,3e-4 bis 4,5e-2 W/m^2 (Großteil 0,5 bis 1, 12 bis 70 Pa)
- Summe: **4,7e-3 bis 8,9e-2 W/m^2**
- Rekombinationswärme ist nicht berechnet. Die Photolyse-Überschussenergie (rund 4 eV je gespaltenem O2) ist Teil der absorbierten Bandenergie und dort nicht gesondert gezählt.

Verhältnis Heizung zu Obergrenze (Summe):

| n [m^-3] | Verhältnis (Spanne über die vier CO2/O-Fälle) |
|---|---|
| 1e16 | 1,3e3 bis 7,9e4 |
| 1e17 | 26 bis 1500 |
| 1e18 | 0,9 bis 50 |
| 1e19 | 0,08 bis 4,4 |
| 6e19 | 0,02 bis 0,9 |

**Antwort (ein Satz):** Nein, nicht durchgehend. Für die Dichten, in denen Setzung W die Wellenenergie abgibt (n <= 1e18 m^-3), übersteigt die Heizung die lokale Obergrenze um Faktoren von 1 bis über 1000, am deutlichsten bei 1e17 und darunter; nur bei 6e19 m^-3 und optimistischen Annahmen läge sie darunter. Größte Heizquelle ist das Band 130–175 nm (zentral, f_abs = 0,5: 2,2e-2 W/m^2), sofern die Wellen unter etwa 80 Pa bleiben; oberhalb davon dominieren die Wellen.

Sicherheit: gering bis mittel. Das Ergebnis ist durch die Quenchraten, den Wärmetransport und die Exobasen-Lücke bedingt (siehe Abschnitt 4).

## 4. Was das Ergebnis kippen könnte

- **Quenchraten** (Xe und O) und A(15 um) sind nicht gemessen. Die Obergrenze hängt bei niedrigen Dichten stark von k_Xe ab (Faktor 100 Spanne).
- **Wärmeleitung und Transport** sind nicht modelliert. Die Leitung (~2e-5 W/m^2 bei 50 K) liegt in der Größenordnung der Obergrenze bei n <= 1e17 und könnte sie dort um einen Faktor 2 bis 10 anheben. Ein vertikaler Transport würde die Lücke zwischen Exobase und Heizdichten schließen.
- **Exobasen-Lücke**: Die Exobase (n ~ 9e14 m^-3, 322 km) liegt unterhalb der Heizdichten. Die Frage nach einer Exobasentemperatur, die auf Heizung bei 1e16 bis 6e19 reagiert, ist im gegebenen Modell nicht eindeutig beantwortbar. Die Obergrenze ist deshalb als lokale Bilanz gerechnet.
- **Sauerstoff-Nachlieferung und Jeans-Verlust**: Ohne O2-Nachschub aus dem Boden wäre das O2 lokal in etwa einem Jahr gespalten. Atomarer O entweicht an der Exobase thermisch (lambda_J = 0,7). Beides wurde nicht modelliert.
- **Xe-Absorptionsquerschnitt im Band**: unbekannt. Die Schranke <145 nm verlangt <= 1e-23 m^2. Wird sie nicht eingehalten, ändert sich die Oberschicht-Heizung durch das Band stark.
- **Band-Mittelung**: S/4 (Kugel) gegenüber S/2 (Tagseite) ändert die Band-Heizung um Faktor 2.
- **Gezeitenwelle**: Ist die Tide keine Schwerewelle (z. B. andere Modenstruktur), kann der Fluss um Größenordnungen anders liegen. Die akustische Grenze liefert einen oberen Rahmen von 0,27 W/m^2 bei 70 Pa.
- **Isotherme Atmosphäre bei 310 K** als Höhenzuordnung. Eine andere Temperaturstruktur verschiebt die Höhen der Dichten, nicht aber die Schranken.
- **Gravitationskonstante G x 100** (Setzung): Umlauf 25 d statt ~250 d; die Planetenmasse 5,9e18 kg ist ebenfalls davon abhängig.
- **Nicht gerechnet**: nichtlokale Strahlungstransport-Effekte, Tag-Nacht-Unterschiede im Detail, Ozon-Photolyse, Wechselwirkung zwischen Welle und Band, Oberschichtdynamik.

## 5. Dateien (in `/tmp/claude-1002/s/127789622006/scratchpad/blind-A2/`)

- `rechnung.py`: Hauptskript für alle Fragen (Schranken, Atmosphäre, Fragen 1–5)
- `ausgabe.txt`: Ausgabe von `rechnung.py`
- `pruefung_planck.py`: unabhängige numerische Kontrolle der Planck-Bandanteile
- `ausgabe_planck_check.txt`: Ausgabe der Kontrolle
- `bericht.md`: dieser Bericht
