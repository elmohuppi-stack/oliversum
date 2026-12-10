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
  F3[c = 300 km/s?]:::open --> F5[Energie der Sonne 6·10³² J]:::open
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
| F3 | Lichtgeschwindigkeit c = 300 km/s | 5 | 5 | 25 | **X** | – | F5, Funk, Sonnenwind, α | Frage 55: mit 300 km/s ist die Sonnenenergie **kategorisch unmöglich** (Ruheenergie 2 000-fach zu klein). Empfehlung im Plan: echtes c |
| F4 | Leuchtkraft der Sonne 6,35·10¹⁵ W | 4 | 5 | 20 | B | Wunschtemperatur, Albedo 0,3 | F5, L5, P2, alle Körpertemperaturen | rückwärts aus 288 K bestimmt; Weltblatt |
| F5 | Energie der Sonne über das Systemalter (6,0·10³² J) | 5 | 5 | 25 | **X** | F3, F4, F8 | Existenz des Systems | Fragen 50, 54, 56: mit echtem c sind es 0,20 % der Masse (dann nur noch der Umwandlungsweg offen, Enge 1), mit c = 300 km/s unmöglich |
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
| L2 | Gas: 184 u, c_p/R 2,71, γ 1,59, Schall 144,9 m/s, trocken 80 K/km | 5 | 5 | 25 | B | L0 | L3, S1, P2, K3 | O₂-Daten aus CoolProp; **Radondaten (Siedepunkt 211,3 K, Schmelzpunkt 202 K, 18,1 kJ/mol) aus dem Gedächtnis**; Code `sound.ts`, Tests |
| L3 | Wetterleiter: Wolkenbasis ~55 m, 0 °C bei ~530 m, Radon-Decke ~2,8 km | 4 | 4 | 16 | B | L2 | Biome, Schnee im Gelände, Wolken im Spiel | O.12 und `sound.ts` stimmen überein (zwei Rechnungen, aber ein Autor) |
| L4 | O₂ als Strom: ~5 000 a, Photosynthese ~70 g/(m²·a) | 3 | 4 | 12 | C | L0, L1 | B2, B3, „Atem der Lebenden“ | Diffusion O₂ in Rn geschätzt (O.12) |
| L5 | Mitteltemperatur 293 K, Albedo, Treibhaus 5–15 K | 2 | 4 | 8 | C | F4 | L3, Biologie | die Albedo ist der freie Regler (13.35) |
| L6 | Pol–Äquator: Luft 1–2 K, Landboden bis 12–30 K | 3 | 3 | 9 | C | L2 | Eiskappen, Biome | O.9, O.12; der Boden hat im Code keine eigene Temperatur |
| L7 | Regen 1–2 m/a, Wasser in der Luft 4–8 mm | 3 | 3 | 9 | C | L2, L5 | Wälder, Erosion | für ASR nicht neu gerechnet |

**Das Innere und die Drehung**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| P1 | Wärmefluss 0,74 W/m² (Uran) + ? 0,23 (Sonnenflut) | 4 | 4 | 16 | B | F10, P2 | P3, P5, Vulkane | 13.15: ob die 0,23 dazukommen, ist offen |
| P2 | Rückwärtsdrehung als Gleichgewicht: Sonnenflut im Fels gegen thermische Flut der Luft | 5 | 5 | 25 | **X** | F4, L2 | Tag 20 min, Gezeitenwärme, Klima, alles Zeitliche | ohne Gegenkraft hält die Sonnenflut die Drehung in **~390 Jahren** an. Die Gegenkraft war eine „Weltannahme“, nie gerechnet, und sie setzte eine IR-aktive Luft voraus. Radon ist IR-durchsichtig |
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
| 1 | F3 + F5 | **c und die Energie der Sonne** | 25 | X | Frage 55 entscheiden. Mit echtem c wird F5 zu „0,20 % der Masse, Weg offen“ und damit lockerer, bleibt aber eine Zahl, die bestätigt werden muss. Mit 300 km/s braucht die Sonne eine Erklärung von außen |
| 2 | P2 | **Rückwärtsdrehung** | 25 | X | die thermische Flut einer IR-durchsichtigen 1-bar-Luft rechnen (Absorption in Wolken, Wasserdampf, Boden). Hält sie nicht, dreht Grünhafen in Jahrhunderten nicht mehr rückwärts – das ist enger als alles in der Luftchemie |
| 3 | L1 | **Haltezeit der Luft** | 25 | X | Strahlungsbilanz der Oberschicht: welches Spurengas kühlt bis ≤ 86 K bei welchem EUV-Fluss; Ergebnis in den Weltblatt-Test |
| 4 | F7 | **Bahnstabilität** | 25 | B | lange N-Körper-Integration (mindestens 10⁶ Umläufe, mit einem symplektischen Integrator) und blinde Zweitprüfung der Hill-Abstände |
| 5 | L2 | **Gaseigenschaften** | 25 | B | Radondaten aus einer Quelle belegen (Siedepunkt, Schmelzpunkt, Verdampfungswärme, Dampfdruckkurve); blinde Zweitrechnung von Schall, Abkühlung und Radon-Decke |
| 6 | F4 | **Leuchtkraft** | 20 | B | festhalten, dass sie aus der Wunschtemperatur folgt; Albedo und Treibhaus als freie Regler benennen; Weltblatt prüft die Kette |
| 7 | F10 | **Uran und Ausgasung** | 16 (eigentlich 20) | B | Ausgasungsanteil abschätzen (Magmaozean, Diffusion aus Fels); davon hängt ab, ob 1 500 ppm reichen |
| 8 | P1 | **Wärmefluss** | 16 | B | entscheiden, ob die Sonnenflut-Wärme bleibt (hängt an P2); Leitungsrechnung nach O.0 Punkt 4 |
| 9 | L3 | **Wetterleiter** | 16 | B | wird mit L2 zu A |
| 10 | S1 | **Flugmodell** | 16 | B | folgt L2; Spielgefühl vom Spieler bestätigen lassen |

**Was die Rangliste sagt:** Die drei Stellen, an denen die Welt heute am ehesten bricht, sind **die Energie der Sonne, die Rückwärtsdrehung und die Haltezeit der Luft**. Alle drei sind offen (X), alle drei reichen in alles. Die Luftchemie (L2, L3) ist inzwischen gerechnet und muss nur noch belegt werden. Lockere Themen (Biologie, Gesellschaft, Kiesels Herkunft) brauchen bis dahin keine weitere Rechnung.

---

## 4. Pflege

- Neue Themen bekommen eine Zeile in 2.2 mit E, R, Stufe, Abhängigkeiten und Quelle, bevor sie im Plan ausgebaut werden.
- Ändert sich ein Knoten, werden alle Knoten in seiner Spalte „wirkt auf“ in der Spalte Stufe mit „zu prüfen“ markiert, bis sie neu bestätigt sind.
- Die Einstufungen E und R sind ein Vorschlag (Stand 10. Dezember 2026). Der Spieler entscheidet, wo sie anders liegen.
