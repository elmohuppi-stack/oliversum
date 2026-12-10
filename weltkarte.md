# Weltkarte: was trägt, was daran hängt, wie sicher es ist

Stand: 10. Dezember 2026, nach Version 0.6.66. Wunsch des Spielers: Nach dem Fehler mit der Perfluorkohlenstoff-Luft (c_p = 4k angenommen statt nachgeschlagen; die Luft war nicht einmal gebunden, Anhang O.8–O.10) soll so etwas nicht wieder passieren. Dieses Dokument hat drei Teile:

1. **Die Arbeitsweise und der Prüfstandard** – wie ein Wert bestätigt wird und wer prüft.
2. **Die Karte** – die Hauptthemen des Weltenbaus, ihre Abhängigkeiten, ihre Enge und Reichweite, ihr Prüfstand.
3. **Die Rangliste** – was bombenfest stehen muss, wie weit es heute ist und was als Nächstes zu tun ist.

Der Plan ([plan.md](plan.md)) bleibt die Erzählung und das Protokoll der Entscheidungen. **Diese Karte ist die Stelle, an der die tragenden Werte stehen**, mit Status und Quelle.

---

## 1. Arbeitsweise und Prüfstandard

### 1.1 Die Heuristik: Enge und Reichweite

Die Regel der Enge ([plan.md, Abschnitt 0](plan.md#universum)) gilt, mit der Schärfung vom 10. Dezember 2026:

- **Enge (E, 1–5):** Wie wenige Erklärungen lässt die Physik zu? „Die Sonne hat nicht genug Energie in sich“ ist enger als „Sie hat genug, aber der Umwandlungsweg ist unklar“. „Das System fliegt in kurzer Zeit auseinander“ ist enger als „ein Mond kann nicht so entstanden sein“.
- **Reichweite (R, 1–5):** Wie viel anderes im Spiel und im Universum hängt daran? **Die Reichweite zählt mehr als die Enge.** Ein Fehler in einem weit reichenden Wert zieht alles nach sich, auch wenn er auf den ersten Blick locker aussieht.
- **Priorität = E × R.** Bei gleicher Priorität geht die größere Reichweite vor. **Jeder Wert mit R = 5 braucht Prüfstufe A, egal wie eng er ist.**
- Eine enge Stelle wird nicht entschärft, indem man sie in eine lockere umformuliert.

### 1.2 Die Prüfstufen

Jeder tragende Wert in der Karte trägt eine Stufe:

| Stufe | Name | Was erfüllt sein muss |
|---|---|---|
| **A** | bestätigt | (1) Stoffdaten und Konstanten aus einer **genannten Quelle** (Tabellenwerk, Datenbank, Fachartikel), nicht aus dem Gedächtnis; (2) ein **Skript** in `pruefung/` mit Ausgabe; (3) eine **zweite, unabhängige Herleitung** (anderer Weg oder blinder Prüfer, siehe 1.3), die übereinstimmt; (4) ein **Test im Weltblatt** (`src/world/sheet.test.ts`), der den Wert festhält |
| **B** | gerechnet | Skript und Test, aber eine der Bedingungen von A fehlt (Daten aus dem Gedächtnis, nur ein Weg) |
| **C** | geschätzt | eine Größenordnung, mit ehrlicher Spanne |
| **D** | gesetzt | eine Entscheidung oder Anomalie; sie wird nicht hergeleitet, aber ihre **Folgen** müssen A oder B sein |
| **X** | offen oder widerlegt | ein Befund ohne Lösung; er darf im Plan nicht als Tatsache stehen |

**Regel:** Ein Wert mit E × R ≥ 16 oder R = 5 darf erst als „steht“ gelten, wenn er Stufe A hat (oder D mit Folgen auf A).

### 1.3 Wie geprüft wird – und warum ein KI-Agent nicht sich selbst prüft

Die Texte des Plans haben KI-Agenten geschrieben, und auch die Korrekturen stammen von einem. Beide können sich irren, und ein Agent, der sein eigenes Ergebnis nachrechnet, findet seine eigenen Annahmen meistens wieder. Darum:

1. **Annahmen zuerst ausschreiben.** Jede Rechnung beginnt mit einer Liste: Welche Stoffdaten, welche Näherungen (ideales Gas, isotherm, eingefroren), welche Zahlen kommen woher? Der PFC-Fehler war eine nicht ausgeschriebene Annahme (c_p = 4k).
2. **Stoffdaten nachschlagen, nicht erinnern.** Daten aus dem Gedächtnis werden als solche markiert und bleiben Stufe B, bis sie belegt sind.
3. **Schranken vor Modellen.** Vor jedem Modell werden die groben Schranken geprüft: Energieerhaltung, Bindung (Enthalpie gegen Schwerkraft), Zeitskalen gegen das Systemalter, Freiheitsgrade und echte Stoffdaten. Fällt eine Schranke, braucht es kein Modell.
4. **Blinde Zweitprüfung** für alles mit E × R ≥ 16: Ein unabhängiger Prüfer (ein zweiter Agent oder ein Mensch) bekommt **nur die Eingaben und die Frage**, nicht das Ergebnis und nicht die Herleitung. Er rechnet selbst. Weichen die Ergebnisse ab, wird der Grund gesucht, bevor irgendetwas in den Plan kommt.
5. **Eine Zahl, ein Ort.** Tragende Werte stehen in dieser Karte und im Weltblatt. Der Plan nennt sie, verweist aber auf die Karte. Die vielen Widersprüche im Anhang (A–N) kamen daher, dass dieselbe Zahl an zehn Stellen stand und nur an dreien korrigiert wurde.
6. **Änderungen laufen die Pfeile entlang.** Ändert sich ein Wert, werden alle Knoten, die an ihm hängen (Spalte „wirkt auf“), auf „zu prüfen“ gesetzt, bis sie neu bestätigt sind. Erst dann gilt die Änderung als fertig.
7. **Ehrlich melden.** Im Plan steht bei jedem Ergebnis die Stufe. „Gerechnet mit Daten aus dem Gedächtnis“ ist eine gute Aussage, „bestätigt“ ohne Beleg ist eine schlechte.

---

## 2. Die Karte

### 2.1 Übersicht als Diagramm

Pfeile zeigen „hängt an → wirkt auf“. Rot: offen (X). Orange: E × R ≥ 20, aber noch nicht Stufe A. Grau: gesetzt (D).

```mermaid
graph TD
  F1[G = 1000×]:::set --> F2[Größe und Dichte Grünhafen]:::set
  F2 --> F7[Bahnstabilität 3 Mrd a]:::hot
  F1 --> F7
  F3[c = 3·10⁸ m/s]:::set --> F5[Energie der Sonne 6·10³² J = 0,13 % Mc²]
  F4[Leuchtkraft der Sonne]:::hot --> F5
  F8[Systemalter 3 Mrd a]:::set --> F5
  F8 --> F7
  F4 --> L5[Mitteltemperatur und Albedo]
  F6[Spektrum: kaum EUV]:::set --> L1[Haltezeit der Luft: Exobase ≤ 86 K]:::open
  F9[ASR: Rn-222 stabil]:::set --> F10[Uran 1 500 ppm, thoriumarm]:::hot
  F8 --> F10
  F10 --> L0[Luftmenge 1 bar]
  F10 --> P1[Wärmefluss 0,74 W/m²]:::hot
  L0 --> L1
  L0 --> L2[Gas: 184 u, c_p, γ, Schall, Abkühlung]:::hot
  L2 --> L3[Wetterleiter: Wolken, Schnee, Radon-Decke]
  L2 --> S1[Flugmodell und Klang]
  L2 --> P2[Rückwärtsdrehung: Gleichgewicht der Fluten]:::open
  F4 --> P2
  P2 --> T1[Tag 20 min]
  P2 --> P1
  P1 --> P3[Kern, Dynamo, Magmaozean, Vulkane]
  P1 --> P5[Strahlendosis]
  L1 --> L4[O₂ als Strom]
  L4 --> B3[Feuer und Kohle]
  L4 --> B2[Warmblüter]:::set
  L3 --> B1[Biome und Höhenstufen]
  T1 --> B1
  F6 --> B4[Pigmente aus dem Linienspektrum]
  L2 --> K3[Salzlauf: Luft und Meer]:::open
  F7 --> K1[Kiesel, Ringe, Monde]
  classDef open fill:#f4c7c3,stroke:#b03a2e
  classDef hot fill:#fde3c3,stroke:#c0702a
  classDef set fill:#e6e6e6,stroke:#888
```

### 2.2 Die Knoten

E = Enge, R = Reichweite, P = E × R. Stufe nach 1.2. „Quelle“ nennt, wo der Wert heute gerechnet steht.

**Fundament**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| F1 | G = 1000 × wirklich | – | 5 | – | D | – | alles | Anomalie 1, Plan 13.8 |
| F2 | Grünhafen: R 6 350 m, g 9,81, ρ 5 526 kg/m³ | – | 5 | – | D | F1 | alles | Größe Kopernikus |
| F3 | Lichtgeschwindigkeit c = 3·10⁸ m/s (echt) | 1 | 5 | 5 | D | – | F5, Funk, Sonnenwind, α | **entschieden am 10. Dezember 2026 (Frage 55).** Das echte c ist die Physik, die alles andere schon annimmt: α normal, Chemie irdisch, keine Sonderregel. Mit 300 km/s war die Sonnenenergie kategorisch unmöglich (Ruheenergie 2 000-fach zu klein) |
| F4 | Leuchtkraft der Sonne 6,35·10¹⁵ W | 4 | 5 | 20 | B | Wunschtemperatur, Albedo 0,3 | F5, L5, P2, alle Körpertemperaturen | rückwärts aus 288 K bestimmt; Weltblatt |
| F5 | Energie der Sonne über das Systemalter (6,0·10³² J) | 2 | 5 | 10 | B | F3, F4, F8 | Existenz des Systems | seit Frage 55: **0,13 %** der Ruheenergie in 3 Mrd a (Weltblatt `sheet.test.ts` prüft die Zahl). Spielraum Faktor ~700, darum nur noch Enge 2. Der Umwandlungsweg (Frage 56) ist Enge 1 und bleibt bewusst offen |
| F6 | Sonnenspektrum: Linien, kaum EUV | 3 | 4 | 12 | D | – | L1, B4, Ozon | Frage 51, Frage 59 |
| F7 | Bahnstabilität über 3 Mrd a (2,7·10¹³ Umläufe) | 5 | 5 | 25 | B | F1, F2, Bahnen | Existenz des Systems, Kiesel, Ringe | Hill-Abstände 8,5–10,5 (Regel ≳ 3,5); Simulation nur 3 000 Umläufe (Plan 13.22, 13.24) |
| F8 | Systemalter 3 Mrd a | 3 | 4 | 12 | D | Untergrenze: Glutsteins Metallseen ~10⁹ a | F5, F7, F10 | Frage 59, 13.28 |
| F9 | ASR: Rn-222 ist stabil | – | 5 | – | D | – | F10, L0, Uhren (U-Pb) | Anomalie 4, Frage 59; Rn-220/219 bewusst offen |
| F10 | Uran ~1 500 ppm im Planeten, thoriumarm | 4 | 4 | 16 | B | F8, F9, L0 | P1, P5, Erze | Anhang O.12. **Annahme: das Radon gast vollständig aus.** Gast nur ein Zehntel aus, braucht es das Zehnfache an Uran und Wärme – also eigentlich E 5 |

**Luft und Klima (Grünhafen)**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| L0 | 1 bar, 80 % ASR, 20 % O₂ | – | 5 | – | D | – | L1–L4, S1 | Frage 59 |
| L1 | Haltezeit über 3 Mrd a: Exobase ≤ ~86 K | 5 | 5 | 25 | **X** | F6, L0 | ob es die Luft überhaupt gibt | O.11. Radon strahlt nicht; **welches Spurengas die Oberschicht kühlt, ist nicht gerechnet** |
| L2 | Gas: 184 u, c_p/R 2,71, γ 1,59, Schall 144,9 m/s, trocken 80 K/km | 5 | 5 | 25 | **A** | L0 | L3, S1, P2, K3 | O₂-Daten aus CoolProp; Radondaten **belegt am 10. Dezember 2026** (Abschnitt 5): Code nutzt jetzt die gemessene Dampfdruckkurve (NIST/Stull, flüssig und fest); Code `sound.ts`, Tests |
| L3 | Wetterleiter: Wolkenbasis ~55 m, 0 °C bei ~530 m, Radon-Decke ~2,87 km | 4 | 4 | 16 | **A** | L2 | Biome, Schnee im Gelände, Wolken im Spiel | O.12 und `sound.ts`, dazu die blinde Zweitrechnung vom 10. Dezember 2026 (Abschnitt 5): Abweichungen ≤ 3 % |
| L4 | O₂ als Strom: ~5 000 a, Photosynthese ~70 g/(m²·a) | 3 | 4 | 12 | C | L0, L1 | B2, B3, „Atem der Lebenden“ | Diffusion O₂ in Rn geschätzt (O.12) |
| L5 | Mitteltemperatur 293 K, Albedo, Treibhaus 5–15 K | 2 | 4 | 8 | C | F4 | L3, Biologie | die Albedo ist der freie Regler (13.35) |
| L6 | Pol–Äquator: Luft 1–2 K, Landboden bis 12–30 K | 3 | 3 | 9 | C | L2 | Eiskappen, Biome | O.9, O.12; der Boden hat im Code keine eigene Temperatur |
| L7 | Regen 1–2 m/a, Wasser in der Luft 4–8 mm | 3 | 3 | 9 | C | L2, L5 | Wälder, Erosion | für ASR nicht neu gerechnet |

**Das Innere und die Drehung**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| P1 | Wärmefluss 0,74 W/m² (Uran) + ? 0,23 (Sonnenflut; gerechnet: ≤ 0,03 im Gleichgewicht, 5.2) | 4 | 4 | 16 | B | F10, P2 | P3, P5, Vulkane | 13.15: ob die 0,23 dazukommen, ist offen |
| P2 | Rückwärtsdrehung als Gleichgewicht: Sonnenflut im Fels gegen thermische Flut der Luft | 5 | 5 | 25 | **X** | F4, L2, Meer | Tag 20 min, Gezeitenwärme, Klima, alles Zeitliche | **gerechnet und blind geprüft am 10. Dezember 2026 (5.2): scheitert.** Die thermische Flut allein hielte die Drehung (Q ≈ 750), aber Meeresflut und Schwereflut der Luft bremsen 10–1 000× stärker: Drehung weg in 4–500 a. Frage 61, Entscheidung offen |
| P3 | Kern flüssig, thermischer Dynamo, Magmaozean ab 1,5–3 km | 3 | 3 | 9 | B | P1 | Magnetfeld, Vulkane, Berge | 13.8, 13.15; Leitungsrechnung nach O.0 Punkt 4 zu prüfen |
| P4 | Gezeiten 25,6 m alle 10 min (Sonne) | 5 | 3 | 15 | B | F1, F2, F4-Bahn | Küsten, Watt, Riffe | 13.8, `spin.test.ts` |
| P5 | Strahlendosis | 3 | 3 | 9 | X | F10 | Leben, Menschen | mit dem stabilen Radon neu zu rechnen (keine Gammastrahler hinter Rn) |

**Andere Körper**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| K1 | Kiesel: innen, fällt, Roche in ~6·10⁴ a, Einfang < 10⁵ a | 3 | 2 | 6 | B | F7 | Himmel, Gezeitenuhr | 13.8, 13.14 |
| K2 | Ringe jung (Ringfels, Salzlauf) | 3 | 2 | 6 | B | F7 | Aussehen | 13.34 |
| K3 | Salzlauf: Ozean bei T_eff 81 K, 3 bar | 4 | 2 | 8 | **X** | L2, F4 | ein Planet | Radon gefriert bei 202 K; der Code behält das alte Gas |
| K4 | Temperaturen von Glutstein, Dünenkamm, Frostkern, Ringfels | 4 | 2 | 8 | B | F4 | deren Luft, Seen, Eis | O-Prüfung Frage 49 ✓ |

**Leben, Gesellschaft, Universum**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| B1 | Biome nach Höhe und Feuchte | 2 | 3 | 6 | C | L3, T1 | Aussehen, Erkundung | 13.4 |
| B2 | Warmblüter an Land und im Meer | – | 2 | – | D | L4 | Tierwelt | Frage 60 |
| B3 | Feuer und Kohle | 3 | 3 | 9 | C | L4 | Technik, Gesellschaft | Frage 59, O.12 |
| B4 | Pigmente aus dem Linienspektrum | 2 | 2 | 4 | C | F6 | Farben | 13.4 |
| B5 | Raumfahrt ist billig (Bahn 31 kJ/kg) | 4 | 3 | 12 | B | F1, F2 | Technik, Bogen der Geschichte | 13.36 |
| B6 | Bevölkerung ~10⁵ | 2 | 3 | 6 | C | Fläche, Nahrung | Gesellschaft | 13.36, 13.37 |
| U1 | Leiter der Körper (Brauner Zwerg ab 1 690 km, Stern ab 33 700 km) | 4 | 3 | 12 | B | F1 | Universum, Generator | Weltblatt |
| U2 | Schwere Luft im Universum: Uran × Zeit | 3 | 3 | 9 | C | F9, F10 | Generator | 13.10 |
| S1 | Flugmodell: Luftfaktor 2,72, Schall, Klang | 4 | 4 | 16 | B | L2 | Spielgefühl | 0.6.66, folgt L2 |

---

## 3. Die Rangliste: was bombenfest stehen muss

Sortiert nach Priorität, bei Gleichstand nach Reichweite. „Nächster Schritt“ ist ein Vorschlag, keine Entscheidung.

| Rang | ID | Thema | P | Stufe heute | Nächster Schritt |
|---|---|---|---|---|---|
| – | F3 + F5 | ~~c und die Energie der Sonne~~ | 25 → 10 | X → B | **erledigt am 10. Dezember 2026:** Frage 55 entschieden (echtes c); die Sonne braucht 0,13 % ihrer Masse, die Zahl steht im Weltblatt |
| 1 | P2 | **Rückwärtsdrehung** | 25 | X | gerechnet (5.2): das Gleichgewicht scheitert an der Meeresflut. **Frage 61 entscheiden** (gebundene Drehung, Bahnen weiter außen, Weltsetzung oder junge Drehung); danach P1, P4 (Neigung) und die Tageslängen der anderen Körper nachziehen |
| 2 | L1 | **Haltezeit der Luft** | 25 | X | Strahlungsbilanz der Oberschicht: welches Spurengas kühlt bis ≤ 86 K bei welchem EUV-Fluss; Ergebnis in den Weltblatt-Test |
| 3 | F7 | **Bahnstabilität** | 25 | B | lange N-Körper-Integration (mindestens 10⁶ Umläufe, mit einem symplektischen Integrator) und blinde Zweitprüfung der Hill-Abstände |
| – | L2 | ~~Gaseigenschaften~~ | 25 | B → **A** | **erledigt am 10. Dezember 2026:** Radondaten belegt, blinde Zweitrechnung bestanden (Abschnitt 5). Zwei Befunde des Prüfers sind neu offen (Abschnitt 5): die Höhe der Tropopause aus der Strahlungsbilanz und die Radon-Reifkappen (L6) |
| 4 | F4 | **Leuchtkraft** | 20 | B | festhalten, dass sie aus der Wunschtemperatur folgt; Albedo und Treibhaus als freie Regler benennen; Weltblatt prüft die Kette |
| 5 | F10 | **Uran und Ausgasung** | 16 (eigentlich 20) | B | Ausgasungsanteil abschätzen (Magmaozean, Diffusion aus Fels); davon hängt ab, ob 1 500 ppm reichen |
| 6 | P1 | **Wärmefluss** | 16 | B | entscheiden, ob die Sonnenflut-Wärme bleibt (hängt an P2); Leitungsrechnung nach O.0 Punkt 4 |
| – | L3 | ~~Wetterleiter~~ | 16 | B → **A** | erledigt mit L2 |
| 7 | S1 | **Flugmodell** | 16 | B | folgt L2; Spielgefühl vom Spieler bestätigen lassen |

**Was die Rangliste sagt:** Seit Frage 55 (echtes c) ist die Energie der Sonne keine Bruchstelle mehr. Die zwei Stellen, an denen die Welt heute am ehesten bricht, sind **die Rückwärtsdrehung und die Haltezeit der Luft**. Beide sind offen (X), beide reichen in alles. Die Luftchemie (L2, L3) ist seit dem 10. Dezember 2026 belegt und blind geprüft (Stufe A). Lockere Themen (Biologie, Gesellschaft, Kiesels Herkunft) brauchen bis dahin keine weitere Rechnung.

---

## 4. Pflege

- Neue Themen bekommen eine Zeile in 2.2 mit E, R, Stufe, Abhängigkeiten und Quelle, bevor sie im Plan ausgebaut werden.
- Ändert sich ein Knoten, werden alle Knoten in seiner Spalte „wirkt auf“ in der Spalte Stufe mit „zu prüfen“ markiert, bis sie neu bestätigt sind.
- Die Einstufungen E und R sind ein Vorschlag (Stand 10. Dezember 2026). Der Spieler entscheidet, wo sie anders liegen.

---

## 5. Prüfprotokolle

### 5.1 Luft (L2, L3) – 10. Dezember 2026

**Radondaten, belegt.** Siedepunkt 211,3–211,5 K ([RSC](https://periodic-table.rsc.org/element/86/Radon) 211,5; [PDG/LBL](https://pdg.lbl.gov/2007/AtomicNuclearProperties/substances/086.html) 211,4). Tripelpunkt 200,0 K / 58,8 kPa nach Ferreira & Lobo, J. Chem. Thermodyn. 39 (2007) 1404 (ältere Angabe 202 K). Dampfdruck: Antoine-Fit des [NIST WebBook](https://webbook.nist.gov/cgi/cbook.cgi?ID=C10043922&Mask=4) nach Stull 1947, log₁₀ p[bar] = 3,1908 − 558,293/(T − 36,803), 129–211,8 K, über Flüssigkeit und Festkörper; der Wagner-Fit von Ferreira & Lobo und der KDB-Fit ([Cheméo](https://www.chemeo.com/cid/13-944-9/radon.pdf)) liegen im Bereich der Decke innerhalb von wenigen Prozent. Alle Messungen stammen aus 1909–1947; die Verdampfungs- und Schmelzwärmen streuen um ±10 % (Schmelzwärme 1,4–3,25 kJ/mol). **Der Code (`sound.ts`) nutzt seitdem die NIST-Kurve.**

**Fehler, der dabei gefunden wurde.** Bis 0.6.66 rechnete der Code eine Clausius-Clapeyron-Gerade aus dem Gedächtnis (211,3 K, 18,1 kJ/mol) auch unterhalb des Tripelpunkts. Ein erster Korrekturversuch (Sublimation mit 18,1 + 3 kJ/mol) ging in die falsche Richtung (Decke 2,69 km); erst die blinde Zweitrechnung zeigte, dass die gemessene Kurve flacher ist. Lehre: Eine Korrektur aus Literaturwerten ist selbst wieder ungeprüft, bis eine unabhängige Rechnung sie trifft.

**Blinde Zweitrechnung.** Ein eigener Agent bekam nur die Eingaben (1 bar, 80 % Rn + 20 % O₂, 293 K, 80 % Feuchte, g 9,81, R 6 350 m), las das Projekt nicht und suchte die Stoffdaten selbst.

| Größe | Spiel (`sound.ts`) | blind | Abweichung |
|---|---|---|---|
| Molmasse | 184 u | 184,0 u | 0 |
| γ | 1,585 | 1,586 | 0,1 % |
| Schall am Boden | 144,9 m/s | 145,0 m/s | 0,1 % |
| trockene Adiabate | 80,1 K/km | 80,2 K/km | 0,1 % |
| Skalenhöhe, Dichte | 1 350 m, 7,55 kg/m³ | 1 350 m, 7,55 kg/m³ | 0 |
| Wolkenbasis | 55 m | 54 m | 2 % |
| 0 °C | 530 m | 544 m | 2,6 % |
| Radon-Decke | 2 870 m, 173,8 K | 2 840 m, 174,2 K | 1 % |

**Befunde des Prüfers, die offen bleiben:**
1. **Entweichen** (λ_Rn ≈ 5,7 bei 293 K, O₂ < 1): Die Luft hält nur mit kalter Exobase – das ist L1 (Rang 2) und war bekannt.
2. **Die Troposphäre ist eine Annahme.** Radon und O₂ sind im Infraroten durchsichtig, nur Wasser ist Treibhausgas. Die echte Tropopause folgt aus der Strahlungsbilanz und liegt vermutlich tiefer als die Radon-Decke; 2,87 km ist eher eine Obergrenze. Hängt an L1 und P2.
3. **Radon-Reifkappen:** Jede Fläche unter ~207 K auf Meereshöhe (bei 0,8 bar Radon) friert Radon aus. Die Pole liegen bei ~292 K, also kein Problem heute; wichtig für Dämmer-artige Welten und Polnacht-Szenarien (L6).
4. **Über der Decke** fällt die Temperatur nur noch ~8 K/km (Radon-Pseudoadiabate), 162 K bei 4,5 km – das Spiel folgt der Reifkurve, also passend.

### 5.2 Rückwärtsdrehung (P2) – 10. Dezember 2026

**Eigene Rechnung** (Skript im Arbeitsordner, Zahlen aus dem Kopernikus-System: GM★ 3,364·10¹¹, a 476 km, n 1,765·10⁻³/s, Drehung −30 min, Sonnentag 19,9 min):

- Gesteinsflut: Drehmoment 2,25·10¹⁵ · k₂/Q N·m; elastisches k₂ = 1,1·10⁻³. Bei k₂/Q 10⁻⁵ hält sie die Drehung in ~390 a an (blind: ~710 a mit C = 0,4 MR²).
- Thermische Flut: δp₂ = g·Q₂/(c_p·T·σ) mit Q₂ 10–65 W/m² → 0,3–1,7 Pa, Drehmoment 0,6–3,8·10⁹ N·m. Gleichgewicht am 20-min-Tag bei k₂/Q ≈ 3·10⁻⁷ bis 2·10⁻⁶, also Q ≈ 600–4 000.

**Blinde Zweitrechnung** (eigener Agent, nur Eingaben, eigener Wellenlöser): δp₂ 0,7–1,9 Pa, Drehmoment 1,7–4,6·10⁹ N·m, Gleichgewicht bei Q ≈ 750 (300–3 000), stabil bei konstantem Q, Wärme 0,033 W/m². **Stimmt mit der eigenen Rechnung im Faktor 1–2 überein.** Abweichung im Modell: Die Antwort ist hier eine innere Schwerewelle (σ weit über der Strahlungsdämpfung, unter Lamb- und Brunt-Frequenz), das Drehmoment hängt kaum von σ ab – die Leconte-Skalierung ∝ 1/σ gilt nicht.

**Was die Zweitrechnung zusätzlich fand und was die Annahme kippt:**

| Bremse | Drehmoment | Drehung weg in |
|---|---|---|
| Gesteinsflut, Q 100 | 2,3·10¹⁰ N·m | ~400–700 a |
| **Meeresflut** (Gleichgewicht 9,6 m alle 10 min; Resonanztiefe 76–114 m, das Spielmeer ist im Mittel 86 m tief) | 3·10¹⁰ (2 km Tiefe) bis 3·10¹² N·m (86 m) – eigene Bodenreibungsrechnung ρC_dU³, blind 2·10⁸–2·10¹¹ | **4 a (86 m) bis 500 a (2 km)** |
| **Schwereflut der Luft** (730 Pa, davon ~100 Pa phasenverschoben durch nach oben laufende Wellen) | ~2,5·10¹¹ N·m (nur blind gerechnet) | ~60 a |
| thermische Flut (treibt zurück) | 2–4·10⁹ N·m | – |

**Urteil:** Das Venus-Gleichgewicht ist für Grünhafen nicht haltbar. Die Ursache ist eng und nicht verhandelbar: Die Flut wächst mit n², und das Jahr ist 59 min lang (Fluthöhe ~80× die irdische Sonnenflut). **Mitbetroffen:** die Neigung (die Gezeiten treiben sie in 10³–10⁴ a weg; 157,5° ist kein Gleichgewicht), die Tageslängen der anderen Körper (Anhang: Glutstein in ~15 a gebunden), die Gezeitenwärme (P1). Entscheidung: Plan Frage 61.

**Offene Fragen vor der Entscheidung (Frage 61).** Sortiert nach der Regel der Enge; die ersten fünf gelten für jeden Weg.

*Für jeden Weg:*
1. **Wie tief ist das Meer wirklich?** Im Code sind es im Mittel 86 m, nahe der Resonanz (76–114 m). Ein Meer von mehreren Kilometern bremst ~1 000-mal schwächer. Passt ein tiefes Meer zu 42 % Meeresfläche, zum Gelände und zur Wassermenge (13.31)? Das ist der größte einzelne Hebel.
2. **Stimmt die Schwereflut der Luft?** 2,5·10¹¹ N·m sind nur blind gerechnet, die eigene Rechnung fehlt. Entscheidend ist, ob die Wellen oben entweichen oder ob eine Schicht (Radon-Decke, kalte Oberschicht) sie zurückwirft.
3. **Magmaozean gegen ruhiges Gestein.** Das Uran gibt 0,74 W/m²; damit liegt die Schmelze bei 1,5–3 km (P3). Eine flüssige Schicht macht das Gestein weich (k₂/Q ≳ 10⁻⁴) und bremst 100-mal stärker als das Q ≈ 750, das das Gleichgewicht braucht. Beides zugleich geht nicht.
4. **Wie verhält sich Gestein bei 10-min-Perioden?** Konstantes Q: Gleichgewicht stabil. Andrade: gerade so. Maxwell: instabil. Welches Modell gilt, ist offen.
5. **Was muss die Drehung im Spiel leisten?** Tag und Nacht in 20 min, Coriolis-Bänder, Wetter, Sonnenuntergang – was davon ist Seele, was ist verzichtbar? Diese Antwort entscheidet zwischen den Wegen mehr als jede Rechnung.

*Folgen, die mit jedem Weg nachzurechnen sind:*
6. **Neigung:** 22,5° (157,5°) ist kein Gleichgewicht; die Gezeiten drehen sie in 10³–10⁴ a weg. Wohin, und was heißt das für die Jahreszeiten?
7. **Kiesel:** Die starke Flut im Meer verschiebt auch seine Bahn. Wie schnell wandert er, und wohin (Absturz oder Flucht)?
8. **Die anderen Körper:** Glutstein ist in ~15 a gebunden, Dünenkamm in ~3·10⁴ a. Die Tageslängen im Code passen nicht zum Alter; welche Körper drehen gebunden?

*Weg (a), gebundene Drehung:*
9. **Friert die Luft aus?** Radon reift unter ~207 K aus. Bleibt die Nachtseite einer gebundenen Welt mit 1 bar wärmer als das, oder sammelt sich die Luft als Eis auf der Nachtseite (Kollaps)?
10. Klima am Terminator, Wind von der Tag- zur Nachtseite, wo Leben und Basis liegen; was bleibt vom Tageslauf im Spiel?

*Weg (b), Bahnen weiter außen:*
11. **Um wie viel?** Das hängt an den Fragen 1–4: von ×5,6 (Meer 2 km tief) bis ×10 (86 m). Daraus folgen das Jahr (15–30 h), die Leuchtkraft (∝ a²) und der Sonnenanteil (F5: 0,13 % → 4–12 %).
12. Bahnstabilität (F7), Hill-Radien, Monde, Ringfels und Gürtel neu; Δv und Flugzeiten; die Größe der Sonne am Himmel.

*Weg (c), Weltsetzung, und Weg (d), junge Drehung:*
13. Welche Setzung hielte die Drehung, und was kostet sie an anderer Stelle (Regel 3 im Plan: Anomalien nur mit Erklärung)?
14. Wie jung müsste die Drehung sein (Jahre bis Jahrhunderte), und wie verträgt sich das mit 3 Mrd Jahren Leben, Klima und Geologie?

