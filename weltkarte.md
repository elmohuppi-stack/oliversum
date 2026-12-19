# Weltkarte: was trägt, was daran hängt, wie sicher es ist

Stand: 13. Dezember 2026 (zuletzt: **kritische Durchsicht, Nachtrag 7** – Heizung der Oberschicht, Lava-Senke des O₂, Hydrat an Land, U3, Δv mit Rückweg, Methode; davor **Riesen als Probeeinstellung** (5.25–5.27), Reisekosten (5.26) und die Einarbeitung der Durchsicht aus Abschnitt 6; davor **System um den Leuchtkörper ausgelegt**, 5.21; Karte und Rangliste **dreimal** neu geordnet: nach Frage 62, Maßstab 1:100; nach den Prüfungen 5.13–5.17; und **nach den Spielentscheidungen und den Blindprüfungen 5.19–5.21** – 63,5 km vorerst, Δv-Rahmen 2–3 km/s (am 12. Dezember auf 3–4, spät 4–5 angehoben), Stern als Leuchtkörper (Anomalie), eigene Drehung von 4–6 h mit flachem Meer, kein Feuer an offener Luft); erstellt am 10. Dezember 2026, nach Version 0.6.66. Wunsch des Spielers: Nach dem Fehler mit der Perfluorkohlenstoff-Luft (c_p = 4k angenommen statt nachgeschlagen; die Luft war nicht einmal gebunden, Anhang O.8–O.10) soll so etwas nicht wieder passieren. Dieses Dokument hat drei Hauptteile (dazu Pflege und die Prüfprotokolle in Abschnitt 5):

1. **Die Arbeitsweise und der Prüfstandard** – wie ein Wert bestätigt wird und wer prüft.
2. **Die Karte** – die Hauptthemen des Weltenbaus, ihre Abhängigkeiten, ihre Enge und Reichweite, ihr Prüfstand.
3. **Die Rangliste** – was bombenfest stehen muss, wie weit es heute ist und was als Nächstes zu tun ist.

Der Weltenbau ([weltenbau.md](weltenbau.md), seit 11. Dezember 2026 aus plan.md ausgelagert) bleibt die Erzählung und das Protokoll der Entscheidungen; [plan.md](plan.md) beschreibt nur noch das Spiel. **Diese Karte ist die Stelle, an der die tragenden Werte stehen**, mit Status und Quelle.

---

## 1. Arbeitsweise und Prüfstandard

### 1.1 Die Heuristik: Enge und Reichweite

Die Regel der Enge ([weltenbau.md, Abschnitt 0](weltenbau.md#universum)) gilt, mit der Schärfung vom 10. Dezember 2026:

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
8. **Energiebilanz an einer Stelle** (aus dem alten Anhang, O.0 Punkt 3): Treibhaus, Albedo und Temperaturen werden an *einem* Ort gerechnet; alle anderen Stellen verweisen dorthin. Der Befund, der zu dieser Regel führte: **Energiebilanz und Treibhaus (13.7, 13.23, 13.35, Weltblatt).** Grünhafens 288 K sind genau die Gleichgewichtstemperatur ohne Treibhaus (2 229 W/m², A 0,3). Gleichzeitig: Weltblatt τ_IR = 31–61, 13.23 „τ ≈ 127 schon bei 0,3–1 bar“ (Salzlauf +194 K), 13.7 „10–20 K Treibhaus“ (entspräche τ ≈ 0,3), 13.35 rechnet 195 W/m² Verdunstung bei null Treibhaus. Das passt nicht zusammen; mit τ ≫ 1 läge Grünhafen bei 350–550 K *(mit der echten Adiabate: 318–358 K bei τ 31–61, und τ₀ ≈ 0,5–1 gibt 292–302 K – siehe O.9)*. Einzelne Banden bei 7–12 µm erlauben außerdem keinen grauen τ von 127. Der Breitenterm (0.6.65) hebt das globale Mittel um 2,2 K auf 290,2 K statt es zu halten.

---

## 2. Die Karte

### 2.1 Übersicht als Diagramm

Pfeile zeigen „hängt an → wirkt auf“. Rot: offen oder widerlegt (X). Orange: E × R ≥ 20, aber noch nicht Stufe A. Grau: gesetzt oder entschieden (D). Blau: **Entscheidung des Spielers ausstehend**. Gelb: **Anomalie oder Dehnung** (eine bewusste Abweichung von der echten Physik, an genau einer Stelle). Gestrichelt: **Abhängigkeit aus Nachtrag 7, noch nicht gerechnet**. **Stand 13. Dezember 2026 (Riesen als Probeeinstellung), nach den Spielentscheidungen und 5.19** (Maßstab 1:100). Die alte Karte für G = 1000× steht unten in 2.3, zum Nachlesen.

```mermaid
graph TD
  G0[Spielrahmen: kleine eigene Raketen, 3–4 km/s, spät 4–5]:::set --> F2
  G0 --> F7
  F1[G = 100×]:::set --> F2[Grünhafen R 63,5 km vorerst, g 9,81]:::set
  F1 --> F4[Anomalie: Leuchtkörper 2,96 Erdmassen, Lauf 7 km/s, Jahr 25 d]:::stretch
  F2 --> F4
  F4 --> F6[keine Korona: Licht < 145 nm ≲ 4·10⁻⁴ W/m²]:::set
  F4 --> F7[Bahnen: normal verteilt, Monde um Grünhafen, Riesen als Probe]:::set
  F4 --> P2[eigene Drehung, Tag 4–6 h]:::set
  P2 --> Z1[Echtzeit mit Zeitraffer]:::set
  F7 --> Z1
  U3[Galaxis: schwere Elemente, je Element zu setzen]:::open --> F9[Hauptgas: Xenon]:::set
  U3 --> P0[Bau: Kern 61–68 % mit Platinmetallen, Schale 15–20 km, U+Th]:::hot
  F9 --> F10[Ankunft des Xenons: natives Xenon, gesetzt]:::set
  F6 --> L1[Halten des Xenons: hält unter Setzung W und O ≈ 1 %]:::hot
  P2 -.->|Wellen der Flut heizen?| L1
  L5 -.->|CO₂ kühlt oben| L1
  F10 -.->|Material nass?| F7
  P0 -.->|Kern reduziert, Kalk oxidiert?| A1
  F8[Alter: Planet ~1 Mrd a, alte Kruste 800 Mio a]:::set --> A1[Dichte Luft so alt wie der Planet, Grenze Kohlenstoff und Meer]:::hot
  F10 --> A1
  F9 --> L0[10 bar, 1 % O₂, CO₂ 0,1–1 %]:::set
  L0 --> L1
  P0 --> P1[Wärme 0,25–0,4 W/m², Provinz 0,7–1,3]:::hot
  P1 --> P3[Provinz im Meeresbecken, altes Hochland]:::set
  P3 --> L9[Spurengase: CO₂ und O₂ halten ~10⁵ a, Nachschub ~10 kg/s]:::hot
  A1 --> L9
  L9 --> L4[O₂ und Wasser]:::hot
  L0 --> L5[Klima: 305–320 K]:::hot
  P2 --> L5
  L5 --> L8[Hydrat: 291,9 K bei 10 bar, Sugahara 2016 Gl. 1, gemessen]
  L0 --> L2[Gas Xenon: 58 kg/m³, Schall 170 m/s]:::hot
  L2 --> L3[Wetter und Höhe]:::hot
  L2 --> S1[Code: 1:100, 10 bar, ohne Feuer, Tag 4–6 h]:::open
  L0 --> T1[Kein Feuer an offener Luft]:::set
  T1 --> S1
  Z1 --> S1
  L3 --> B1[Biome und Gelände]
  L3 -.->|Hydrat an Land| L0
  P3 -.->|Lava frisst O₂| L4
  L4 --> B7[Atmen: Vogellungen]
  A1 --> B9[Zeit für das Leben, Stickstoff]:::open
  classDef open fill:#f4c7c3,stroke:#b03a2e
  classDef hot fill:#fde3c3,stroke:#c0702a
  classDef set fill:#e6e6e6,stroke:#888
  classDef dec fill:#cfe2f3,stroke:#3d6e9e
  classDef stretch fill:#fff2a8,stroke:#a08a00
```

**Was die Karte sagt:** Die Spielentscheidungen vom 11. Dezember 2026 haben die Kette neu gelegt. Oben steht der **Spielrahmen** (kleine, selbst gebaute Raketen mit 3–4 km/s, in der späten Stufe 4–5). Er hält Grünhafen bei 63,5 km und macht den Stern zu einer **Anomalie**: einem Leuchtkörper von wenigen Erdmassen ohne Korona, wie die Sonne in KSP (F4, gelb). Diese eine Abweichung trägt zweierlei: Reisen zwischen normal verteilten Planeten werden bezahlbar, und ohne Korona hält die Xenonluft (5.19). Mit dem schwachen Gezeitenfeld überlebt eine eigene Drehung die Gesteinsflut; die thermische Flut der Luft treibt sie aber an, und den 4–6-h-Tag hält nur ein flaches Meer (5.20, blind geprüft). Offen bleiben vor allem **das System selbst (F7: Kältefalle, Radius des äußeren Riesen)**, **der Kohlenstoff-Vorrat der Luft (A1, Frage 75)** und **Zeit und Stickstoff für das Leben (B9)**. Die Ankunft des Xenons ist gesetzt (F10, D). **Nachtrag 7** zeigt gestrichelt fünf Abhängigkeiten, die noch nicht gerechnet sind; drei davon können Setzungen mit Reichweite 5 kippen: die Heizung der Oberschicht (P2, L5 → L1), die Lava-Senke des O₂ und die Chemie Kern gegen Kalk (P3 → L4, P0 → A1) und Hydrat an Land (L3 → L0).

### 2.2 Die Knoten (Stand 13. Dezember 2026, nach den Spielentscheidungen und 5.19, Maßstab 1:100)

E = Enge, R = Reichweite, P = E × R. Stufe nach 1.2. „zu prüfen“ heißt: hing an G = 1000× oder an einem geänderten Knoten und ist noch nicht neu gerechnet. **Entscheidung** heißt: Die Physik ist gerechnet, der Spieler wählt.

**Fundament**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| G0 | **Spielrahmen**: kleine, selbst gebaute Raketen kommen weit – **3–4 km/s** reichen für Grünhafens Bahn, seine Monde und die Nachbarplaneten; **spät (Stufe 7, größere gebaute Raketen) 4–5 km/s** für Glutstein samt Landung, die Riesen samt Mond (3,4–4,7 km/s vom Ballon aus, 5.26) und die fernen Ziele (Mischung aus KSP und Outer Wilds, keine riesigen Raketen). **Der Ballon bleibt der Anfangsweg ins All** (G1); der Bodenstart (2,2–3,3 km/s bis in die Bahn, je nach Masse) ist möglich, lässt aber kaum Δv für die Reise und gilt als Meisterleistung guten Baus. **Der Rahmen gilt für den Hinweg** (Frage 87, 19. Dezember 2026); der Rückweg ist eine eigene Bauaufgabe (Ballon als Rückkehr-Modul, Stufen am Ziel lassen, später Tanken vor Ort) | – | 5 | – | D | – | F2, F7, Z1, Code | **Spieler, 11. Dezember 2026; am 12. Dezember von 2–3 auf 3–4 km/s (spät 4–5) angehoben**, Ballon bleibt Anfangsweg. Der Falke ist provisorisch; später werden Fluggeräte aus Teilen gebaut. **Spieler, 19. Dezember 2026:** Rahmen = Hinweg (Nachtrag 7 E) |
| G1 | **Start von Grünhafen: Ballon als erste Stufe.** Die erste haltbare Bahn liegt bei **~80–100 km Höhe** (492 m/s; g fällt nach oben stark, die Luft reicht weit hinaus); ideal ohne Verluste 1,05 km/s. Vom Boden: 3,0–3,3 km/s (0,3 t), 2,5–2,7 (2 t), 2,2–2,4 (10 t) – Staudruck 2–6× realer Raketen, Düse verliert bei 10 bar 14–38 % Schub. **Ab Ballon in 8 km: 1,1–1,2 km/s** (4 km: 1,3–1,7; 12 km: 1,04–1,07). Ballon für 2 t auf 8 km: 2 600–3 600 m³ Wasserstoff (Ø 17–19 m), der in 1 % O₂ nicht brennt | 4 | 5 | 20 | **B** | G0, L2 | Hüpfer, Ballon, Fahrzeuge, Code | **Spieler, 11. Dezember 2026**; blind geprüft (5.21). Heikel: Druck in 8 km hängt um ×3 am unbekannten Temperaturprofil (L3); Zündung unter dem Ballon; 222 K in der Höhe. Rückkehr: Eintritt mit 0,8–2 km/s in engem Korridor, bis 15 g, 14–450 kW/m²; der Stoß in Xenon wird schon bei 2 km/s 7 000–12 000 K heiß und leuchtet – ein Hitzeschild ist nötig |
| F1 | G = 100 × wirklich | – | 5 | – | D | – | alles | Frage 62 (vorher 1000×) |
| F2 | Grünhafen: R 63,5 km, g 9,81, ρ 5 530 kg/m³, v_esc 1,12 km/s, Bahn 0,79 km/s | – | 5 | – | D | F1, G0 | alles | Frage 62; **bestätigt 11. Dezember 2026 als „vorerst“** – wird fest, wenn der Rest passt. 127 km fällt am Δv (Abflug ~1,75 km/s), 12,7 km bräuchte zwei Anomalien (Sonne, Luft) |
| F3 | c = 3·10⁸ m/s (echt) | 1 | 5 | 5 | D | – | Funk, Sternwind | Frage 55 |
| F4 | **Der Stern ist ein Leuchtkörper (Anomalie)**: **2,96 Erdmassen** – weit unter jedem Fusionsstern (bei G = 100× ab 25–35 Erdmassen) –, sonnenartiges Spektrum (~5 500 K), Radius ~15 700 km, am Himmel ~0,75°, Leuchtkraft 1,6·10²³ W. Grünhafen läuft mit **7 km/s** in **25 d** um ihn (a 2,41·10⁹ m) | – | 5 | – | D (Anomalie) | F1, G0 | F5, F6, F7, P2, alle Temperaturen | **Spieler, 11. Dezember 2026** (wie die Sonne in KSP; Punkt 7 km/s, 25 d gewählt am selben Tag, 5.21). Grund: Ein Fusionsstern ließe Grünhafen mit 40–46 km/s laufen; Reisen zwischen normal verteilten Planeten kosteten dann mehrere km/s. Ersetzt den „sonnenartigen Fusionsstern“ (5.12, 5.17) |
| F5 | Energie des Leuchtkörpers: ~0,3 % seiner Ruheenergie je Mrd a | 1 | 3 | 3 | D / bewusst offen | F4 | – | eigene Rechnung 11. Dezember 2026. Der Vorrat reicht; der Umwandlungsweg bleibt ein Rätsel der Welt (wie früher Frage 56) – ein Forschungsziel im Spiel |
| F6 | **XUV und Wind**: Der Leuchtkörper hat keine Korona – Licht unter ~145 nm (XUV und fernes UV bis 145 nm) am Planeten ≲ 4·10⁻⁴ W/m², kaum Wind, keine aktive Phase | 4 | 5 | 20 | D (Teil von F4; folgt seit 19. Dezember 2026 aus dem Spektrum) | F4 | L1, L4, F10, B4 | **Spieler, 11. Dezember 2026.** Die zuerst gewählte Dehnung „schwache Korona eines Fusionssterns“ ist in der Anomalie F4 aufgegangen: eine Abweichung statt zwei. Bei ≲ 4·10⁻⁴ W/m² (Grenze der Wärmeleitung 4,3·10⁻⁴, 5.19) hält schon die Wärmeleitung reiner Xenonluft die Oberschicht kühl (5.19). **Spektrum (Spieler, 19. Dezember 2026):** Planck 5 500 K im Sichtbaren, **4 500 K unter 200 nm** (`T_UV`, `planetBandFluxA` im Weltblatt 2); damit Licht < 145 nm 1,2·10⁻⁴ W/m², unter dem Deckel; fernes UV 130–175 nm 0,013 statt 0,44 W/m² |
| F7 | **Das System um den Leuchtkörper** (5.21): Glutstein 0,4 a₀ · heiße Schwester 0,7 a₀ (**Probe**) · Grünhafen 1 a₀ mit zwei Monden · kalte Schwester 1,9 a₀ · Gürtel 2,6 a₀ · **erster Riese 4,4 a₀ (1,77·10²² kg)** · **zweiter Riese 8,5 a₀ (5,3·10²¹ kg; Probe, der ferne Zwerg als sein Mond)**, ein Jupiter-Saturn-artiges Paar (Massenverhältnis 3,3). Riesen sind **kalte Mini-Neptune**: innen R 1 350 km, ~1 720 kg/m³, an den Wolken 65 m/s², Flucht 13 km/s; außen R 900 km (Vorschlag, Frage 77; bei 1 350 km wäre er mit 515 kg/m³ unmöglich), 44 m/s², Flucht 9 km/s; ein Gasriese im Jupiter-Sinn wäre bei G = 100 × 0,11 des Leuchtkörpers (5.25). Grünhafens Monde: Synchronbahn 590–780 km, Roche-Grenze 80–155 km, stabil bis ~4 600–5 800 km | 5 | 5 | 25 | **B** (Riesen: Probeeinstellung, 13. Dezember 2026; offen: kleiner Mond) | F1, F4, G0 | Ziele, Ringe, Code | **Spieler, 11. Dezember 2026**; blind geprüft (5.21). **Riese 1 bei 4 a₀ setzte kalte Schwester auf 3:1 und Gürtel auf 2:1** (5.21, 5.22 blind). **Probeeinstellung der Riesen, Spieler, 13. Dezember 2026, nach 5.25 (eigen und blind):** innen μ₁ = 10⁻³ bei **4,4 a₀**, außen μ₂ = 3·10⁻⁴ bei **8,5 a₀**, Exzentrizität der Riesen 0,03 mit gegenüberliegenden Perihelen, Neigungen 0,3° und 0,9°; Grünhafen e ≤ 0,019, kalte Schwester e ≤ 0,072 und i ≤ 2,0° (5.27, 20 Anfangswinkel), 4 Mio a regelmäßig. **Zu prüfen:** Langzeit 1 Mrd a, Eisgürtel (18 % bei 12–15 a₀ angeregt), Gürtel auf 5:2 (2,39 a₀) und 7:3 (2,50 a₀) statt 2:1 (2,77 a₀), Kältefalle (Frage 76), Radius des äußeren Riesen (Frage 77). Reisekosten gerechnet (5.26), kalte Schwester geprüft (5.27). **Spieler, 19. Dezember 2026 (Frage 88):** die **kalte Schwester ist trocken** (Setzung; eine kalte Wüste wie ein Mars, aber größer und mit Xenonluft; Grund in der Welt offen, F10 legt eher Wasser nahe); die **heiße Schwester verliert ihr Xenon und trägt einen sichtbaren Xenon-Schweif** (nicht gerechnet) |
| F8 | Alter: Planet ~1 Mrd a, Galaxis alt (Panspermie); **alte Kruste ~800 Mio a muss erhalten sein** | 2 | 4 | 8 | D | – | A1, P3, L9 | Spieler, 11. Dezember 2026 |
| F9 | Hauptgas: **Xenon** (echt stabil, aus dem r-Prozess-Gipfel, milderes Wetter, friert erst unter 219 K); **entschieden 11. Dezember 2026**, Radon bleibt formal Alternative | 5 | 5 | 25 | D | U3 | alles an der Luft, Code | 5.13 blind: Radon hält besser, Xenon ist glaubhafter in der Herkunft. 5.15–5.17 rechnen alle mit Xenon |
| F10 | **Ankunft der Luft** (~0,1 % der Planetenmasse): **natives Xenon** – Grünhafen entsteht aus Material mit 120–460× dem Xenon, das solares Gestein mitbrächte (~0,24 % des Silikats); das Xenon gast früh aus dem Inneren aus | 5 | 5 | 25 | **D (Anomalie**, Folgen B) | F9 | A1, L9, L4, F7 | **Spieler, 12. Dezember 2026** als Setzung, **19. Dezember 2026 als Anomalie** (Durchsicht 8, 3.5): Das Problem ist das Festhalten, nicht die Häufigkeit – echtes Gestein hält 10⁻¹¹ bis 3·10⁻⁶ des Xenons, auch eine Galaxis mit 10³× Xenon verlangte 10–50 % Einfang aus dem Nebel. Xenon hängt darum **nicht mehr an U3**. Einschläge liefern die Menge nicht (5.22 blind). Folge (5.16): Das Xenon gast in den ersten ~10 Mio a aus, und ohne aktive Phase des Sterns bleibt es. Das Material bringt auch Kohlenstoff und Wasser mit, ist aber **trockener als CI-Chondrite** (Setzung zu A1, 19. Dezember 2026). Die kalte Schwester ist trotzdem trocken (Setzung, F7) |
| A1 | **Die dichte Luft ist mindestens 0,5 Mrd a alt, höchstens so alt wie der Planet** (~1 Mrd a); sie entstand mit dem frühen Ausgasen des nativen Xenons (F10) | 5 | 5 | 25 | D (Folgen B) | F8, F10, L9 | L9, L4, P2, Meer, Leben, Erzählung | **Spieler, 19. Dezember 2026** (Phase 0, Schritt 0.4; vorher „so alt wie der Planet“, 12. Dezember). **Getragen von:** (1) einem **Vorrat an Oxidationskraft** im Gestein, gezählt als **Redox-Bilanz** (mol O₂-Äquivalent aus Karbonat und Wasser, minus Lava, minus begrabenem organischem C; Spieler, 19. Dezember 2026, ersetzt „~3,5 % C, CI-Niveau“ vom 13. Dezember); das Material ist **trockener als CI** (CI-Wasser gäbe ~7 km Meer); **gerechnet 19. Dezember 2026** (Frage 84, `redoxCarbonNeed`, `redoxAge` im Weltblatt): mit Wasser 9·10¹⁶ kg (je kg H₂O 0,889 kg O₂) trägt CI-Kohlenstoff (3,5 %) die 1-%-Luft bei Lava 0,3 kg/s ~1,36 Gyr; 0,5 Gyr brauchen bei Lava 3 kg/s 1,2 % C, bei 6 kg/s 1,9 %; 1 Gyr bei 6 kg/s 5,2 % C (über CI). **Gesetzt (Spieler, 19. Dezember 2026):** das Wasser wird über die Zeit verbraucht wie in L4 (keine Doppelzählung mit dem Meeresverlust); (2) **Lava ≲ 3 kg/s** O₂; (3) dem Meer, das schwindet (L4). Die **Sauerstoff-Geschichte** (O₂ ~0,1 % bis vor ~300 Mio a) ist erlaubt, nicht nötig. Frühere Rechnung ohne Wasser (Nachtrag 7 B): konstant 1 % O₂ trägt mit CI-Kohlenstoff 0,5–1 Mrd a; mit Wasser (s. o.) deutlich länger. Ein Dauerstrom von außen trägt nicht (5.24). **Funde:** „früher mehr Wasser“, „Mondschutt im Gestein“, Kalk und Karst, Schwarzschiefer und Graphit (~4·10¹⁶–8·10¹⁶ kg begrabener C, je nach Alter). **Zu prüfen:** P2 (der Tag folgt dem schwindenden Meer, 5.23), B9 (Tiere mit Vogellungen erst seit ~100–300 Mio a nur mit der Sauerstoff-Geschichte), Xenon-Exobase (≲ 270 K) |

**Luft und Klima (Grünhafen)**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| L0 | ~10 bar, 99 % Hauptgas, 1 % O₂ (10 kPa), **CO₂ 0,1–1 %** | – | 5 | – | D | F9 | L1–L9, S1, T1 | Frage 62; CO₂-Spanne aus 5.17 Punkt 3 (noch nicht entschieden) |
| L1 | **Halten des Xenons**: Oberschicht muss ≲ 280 K (± 20) bleiben | 5 | 5 | 25 | D (über F6); **Heizbilanz gerechnet (Nachtrag 7 A), blinde Prüfung offen** | F6, L0, **P2, L5** | ob es die Luft gibt | 5.18 eigen, **5.19 blind: ohne Dehnung hebt die Oberschicht schon ab XUV ~0,002–0,003 W/m² ab** (10 % fort in 0,6 Mio a bei 0,004; 2–50 Tsd. a bei 0,03–0,2). Mit F6 (≲ 4·10⁻⁴) hält sie durch Wärmeleitung kühl. Ionenabtrag dann ≲ Budget (Xe⁺-Bildung 0,016–0,05 kg/s gegen 0,055 kg/s). Ein Magnetfeld ist nicht nötig. **Nachtrag 7 A (Abschätzung A, 13. Dezember 2026):** F6 deckelt alles Licht < 145 nm; fernes UV (~0,04 W/m² gemittelt) wird tief absorbiert und ist tragbar, es macht den atomaren O (≈ 1–2 %), der kühlt; die Wellen der thermischen Flut (0,008–0,26 W/m² am Boden) tragen nur, wenn sie bei Dichten über ~10¹⁸ m⁻³ gedämpft werden und höchstens 0,009 % des Flusses die Oberschicht erreichen (**Setzung W, Spieler, 13. Dezember 2026**). Tragbar bei CO₂ 0,3 %, O 1 %: 1,3·10⁻⁴ (10¹⁷) bis 0,11 W/m² (10¹⁹); ohne O 10–300× weniger. Blinde Prüfung offen (Frage 83). **Stand 19. Dezember 2026 (Spektrum 4 500 K, O aus dem Photolyse-Gleichgewicht, `pruefung/r3/heizung-A/README_O.md`):** x(O) ≈ 2 % bis ~10¹⁷ m⁻³, darüber ∝ 1/n; tragbare Zusatzheizung bei 10¹⁸ m⁻³ 3,3·10⁻⁴ (rf 10) bis 1,1·10⁻³ W/m² (rf 0,1), belastbar. Bei 10¹⁹ und 6·10¹⁹ m⁻³ **offen** (Löser findet keinen sicheren 270-K-Übergang). Setzung W bleibt in der Fassung vom 13. Dezember; ob sie für 10¹⁹ m⁻³ und dichter reicht, steht in der Eingangsliste (Spieler, 19. Dezember 2026: hier nicht weiterrechnen) |
| L2 | Gas Xenon 10 bar: 58 kg/m³, Schall ~170 m/s, Skalenhöhe 1,86 km, trocken 61–65 K/km, feucht 35–40 K/km, Troposphäre ~2–2,5 km (**Dichte, Schall und Skalenhöhe gelten für ~270–285 K; bei 305–320 K sind es ~50 kg/m³, ~180 m/s, ~2,0 km – neu zu rechnen**) | 4 | 5 | 20 | B | L0, F9 | L3, S1, P2 | 5.13 (Stufe C), 5.17 Punkt 3 (line-by-line). Der Code hat noch 1 bar / 184 u (Stufe A für den alten Stand) |
| L3 | Wetter und Höhe: einige hundert m Gelände = ~10 K kälter, Xenonwolken an der Tropopause | 4 | 4 | 16 | C | L2, L5 | Gelände, Biome, Karte | 5.13, 5.15; Schneegrenze für 305–320 K neu zu rechnen; die Radon-Werte (Wolken ab 120 m) gelten nicht mehr |
| L5 | **Klima**: Mittel 305–320 K, Albedo 0,45–0,58 bei 0,1–1 % CO₂ (A ≈ 0,47 + 0,035·log₂(CO₂/0,1 %)); CO₂-Hebel +45–65 K; Runaway ab ~330 W/m² absorbiert; Tag–Nacht 2–5 K | 4 | 5 | 20 | B | F4, L0, P2 | L3, L8, B1 | 5.15 blind, 5.17 Punkt 3. Die Oberschicht braucht kein CO₂ mehr (F6), unten darf es wenig sein. Mit 4–6-h-Tag ist der Tag–Nacht-Unterschied noch kleiner als gerechnet |
| L8 | Hydrat: Gleichgewicht **291,9 K bei 10 bar** (Sugahara 2016, Gl. 1; Messwert 291,5 ± 1; Meerwasser ~290,3 K), +1 K/km Tiefe | 3 | 5 | 15 | **A** (Kurve) / B (Folgen) | L0, L5 | L0, Klima | 5.17 Punkt 1, Messdaten. Kälteste Meeresfläche ≳ 290 K – bei L5 erfüllt. **An Land (Abschätzung C, Nachtrag 7 C):** Hydratgrenze 0,23–0,50 km; Hydratgletscher oberhalb halten das Xenon im Gleichgewicht, wenn höchstens ~3 % der Kugel über 0,35 km liegen (Frage 85). **Gletscher-Abschluss (Spieler, 19. Dezember 2026): Modell (a), Hydrat fließt wie Eis, H ≈ 300 m** – Setzung, die Flächenregel bleibt; Modell (b) (Oberseite im Gleichgewicht, Blindtest C Lauf 2) ist verworfen, obwohl die Zähigkeit von Hydrat eher dickere Gletscher nahelegt. Der Radonsee (Frage 62) legt den Druck nicht fest (5.13) |
| L9 | **Spurengase**: CO₂ 1,2–2,1·10⁵ a, O₂ 0,7–1,3·10⁵ a, zusammen ~10 kg/s Verlust; Nachschub aus der Provinz (P3) und vom Leben; **Kohlenstoff reicht ~100–600 Mio a beim bisherigen Vorrat; für ~1 Mrd a mit ≥ 1 Gew.-% C in der Schale und der O₂-Geschichte (A1, 5.23)** | 5 | 5 | 25 | B | P1, P3, A1 | L4, L5 | 5.16 blind, 5.17 Punkt 2, 5.19 bestätigt (~10 kg/s, O₂ ~80 Tsd. a, CO₂ ~130 Tsd. a). Mit der schwachen Korona entweichen sie vermutlich langsamer (nicht gerechnet) |
| L4 | O₂ und Wasser: O₂ aus Fotosynthese spaltet Wasser; entweicht O, ist **das Meer in 30–260 Mio a verbraucht** (5.23, korrigiert); bezahlt CO₂ den O₂, wächst der Kohlenstoffbedarf | 4 | 4 | 16 | B | L9, A1 | B7, Meer | 5.17 Punkt 2. Bei Luft von ~1 Mrd a (A1, 12. Dezember 2026) **schwindet das Meer** über die Zeit: früher viel mehr Wasser (9·10¹⁶ kg ≈ 1,8 km global), heute das flache Meer (~2,7·10¹⁵–1,4·10¹⁶ kg, M1); das Wasser selbst entweicht nicht (≥ 10¹⁰ a). Rate und Restzeit: 5.23 (blind bestätigt): bei L = 10⁸ kg O₂/a ist das heutige Meer in 30–470 Mio a leer, 1 Mrd a Luft trägt nur mit L ≲ 5·10⁶ oder mehr Wasser; **B7 verlangt ≥ 7–8 kPa O₂, ein niedrigerer O₂-Anteil scheidet aus** |
| L6 | Pol–Äquator, Tag–Nacht: 2–5 K | 2 | 3 | 6 | B | L5, P2 | Eiskappen, Biome | 5.17 Punkt 3 |
| L7 | Regen, Wasser in der Luft | 3 | 3 | 9 | zu prüfen | L2, L5 | Wälder, Erosion | für Xenon nicht gerechnet |
| M1 | **Meer: flach** – Becken auf 30–70 % der Fläche, mittlere Tiefe ~180–400 m (Tag 4–6 h, Frage 79; langsamste Eigenschwingung ~2–3 h) | 4 | 5 | 20 | D (Folgen B) | P2, L5 | Tag, Riffe, Gelände, Code | **Spieler, 11. Dezember 2026**, als Bedingung für den 4–6-h-Tag (5.20 blind). Genaue Fläche, Beckenform und Inseln offen (Frage 68) |

**Das Innere und die Drehung**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| P0 | **Bau**: Kern Fe-Ni mit 10–30 % Platinmetallen, 61–68 % der Masse; Gesteinsschale 15–20 km; 25–45 ppm U, Th/U ≈ 4 | 4 | 4 | 16 | B + D | F2, U3 | P1, P5, P6 | 5.16 blind; **entschieden:** Platinmetalle im Kern. Die Dichte verlangt einen Merkur-Kern |
| P1 | Wärme: Mittel 0,25–0,4 W/m²; Provinz 0,7–1,3; Hochland 0,05–0,15 | 4 | 3 | 12 | B | P0 | P3, L9 | 5.16 blind; Fenster 0,15–0,4 W/m² (unter ~0,1 schmilzt nichts, über ~0,5 frisst Lava den O₂) |
| P3 | Vulkanismus: **Provinz im Meeresbecken** (15–30 %, nass), **altes Hochland** mit 3–6 km 800 Mio a alter Kruste | 3 | 4 | 12 | B + D | P1, F8 | L9, Gelände, Wissenschaft | 5.16; **entschieden:** Provinz im Meeresbecken. Offen: wie die Provinz entsteht und am Ort bleibt |
| P2 | **Drehung: eigene, 4–6 h Sonnentag**, festgehalten von einem **flachen Meer** (Richtung offen); **5.23: der Tag folgt dem Meer (4,6 h bei 300 m, 7,9 h bei 100 m); unter ~25 % Meeresfläche bricht das Gleichgewicht** | 5 | 5 | 25 | D (Folgen B) | F4, L2, M1, A1 | Tag, Klima, Meerestiefe, alles Zeitliche | **Spieler, 11. Dezember 2026**, ersetzt 3:2. **5.20 blind:** Die Felsgezeit schadet nicht, aber die **thermische Flut der 10-bar-Luft beschleunigt** die Drehung in ≤ 300 Mio a auf ~1 h (Endpunkt Lamb-Resonanz 30–40 min). Ein 4–6-h-Tag hält nur als **Gleichgewicht mit einem flachen Meer**, dessen langsamste Eigenschwingung ~2–3 h hat: mittlere Tiefe ~180–400 m (Becken auf 30–70 % der Fläche; Frage 79) oder ~30–60 m (fast überall Meer) |
| P6 | **Magnetfeld** aus dem großen Metallkern? | 3 | 2 | 6 | X | P0, P1 | Strahlung | mit F6 für die Luft nicht mehr nötig (5.19: wirkt nur auf Ionen, Dynamo in 63 km unplausibel); nur noch für Strahlung und Aussehen (Polarlichter) |
| P4 | Sonnenflut ~2–8 mm (Gleichgewichtsflut beim Leuchtkörper mit Jahr 25 d; die 0,1–0,3 m aus 5.12 galten für den Fusionsstern) | 3 | 2 | 6 | B (5.20 blind) | F4, P2 | Küsten | 5.20; Küstenwirkung (Watt, Riffe) neu zu prüfen |
| P5 | Strahlendosis am Boden: grob ~7–15× Erde aus 25–45 ppm U und ~100–180 ppm Th (Erdkruste ~3 und ~10 ppm; Kalium wie auf der Erde); 10 bar Luft schirmen die kosmische Strahlung ab | 3 | 3 | 9 | C | P0 | Leben | Schätzung 11. Dezember 2026; nicht gerechnet |

**Andere Körper**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| K1–K4 | Kiesel, Ringe, Salzlauf, Temperaturen der anderen Körper | 3–4 | 2 | 6–8 | zu prüfen | F7, F4 | Himmel, Aussehen | alles für G = 1000× |

**Leben, Technik, Universum**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| S1 | Code: Maßstab 1:100, 10 bar Xenon (58 kg/m³, Bahn 789 m/s), **ohne Feuer**, **Tag 4–6 h, Jahr 25 d, Zeitraffer** | 4 | 4 | 16 | **X** | L2, F9, T1, Z1 | Spielgefühl | der Code hat noch den alten Maßstab und 1 bar; die Fahrzeuge der langsamen Zeit (0.6.68) sind darauf gebaut. Luftatmung des Falken fällt weg (T1) |
| T1 | **Kein Feuer an offener Luft**: bei 1 % O₂ erwärmt eine Flamme das Gemisch nur um ~200 K (nötig ~1 500 K) | 3 | 4 | 12 | D (Folgen C) | L0 | Fahrzeugantrieb, Metallurgie, Gesellschaft, S1 | **Spieler, 11. Dezember 2026.** Rechnung: ~4 kJ je mol Luft gegen c_p ~21 J/(mol·K). Verbrennung nur mit mitgeführtem O₂ in geschlossenen Kammern (Raketen tragen den Oxidator ohnehin). Folgen im Spiel: Propeller-Modus elektrisch, Rumpler und Libelle elektrisch oder mit Feder, Ballon mit Sonnenwärme oder leichtem Gas; Metall über Sonnenöfen und Elektrolyse. Mehr O₂ (7–10 %) verworfen: verbraucht das Meer in 40–120 Mio a |
| T2 | Ballon in 10 bar Xenon: Sonnen- oder Gasballon (kein Brenner, T1); ein CO₂-Gasballon trägt ~38 kg/m³ | 2 | 2 | 4 | C | L2, T1 | Fahrzeuge | eigene Überschlagsrechnung; der Ballon im Code ist für die alte Luft bemessen |
| Z1 | **Zeit: Echtzeit mit Zeitraffer** (wie KSP) | – | 4 | – | D | P2, F7 | S1, Spielablauf | Tag 4–6 h, Jahr 25 d; Flüge zu den Schwestern 10–22 d, Startfenster alle ~5–6 Wochen (synodisch 35–41 d), zum ersten Riesen ~56 d, zum zweiten ~130 d (Probeeinstellung 4,4 und 8,5 a₀, 5.26), Fenster zu den Riesen alle ~26–28 d – darum Zeitraffer |
| B5 | Raumfahrt (Δv, Start durch dichte Luft) | 4 | 3 | 12 | zu prüfen | F2, L2 | Technik | Raketen tragen ihren Oxidator ohnehin |
| B7 | Atmen: Vogellungen, ≥ 7–8 kPa O₂ bei 10 bar | 3 | 3 | 9 | B | L0 | Tierwelt | 5.9 blind |
| B9 | **Zeit und Stickstoff für das Leben**: Meer und Leben sind höchstens so alt wie die dichte Luft (bis ~1 Mrd a, A1 12. Dezember 2026); N₂ hält nicht (5.16) – ohne N₂ keine Stickstoff-Fixierung | 4 | 4 | 16 | **X** (zu prüfen mit A1: Tiere erst seit ~100–300 Mio a, O₂-Geschichte) | A1, L0 | Aliens, Gesellschaft, Biome | neu auf der Karte (aus dem Archiv, Merkliste N1). Panspermie liefert Mikroben, keine Zivilisation; Lithopanspermie ist mit 7 km/s Lauf wieder möglich (5.22: Auswurf der Nachbarn trifft mit ~1,3–1,5 km/s ein, die dichte Luft bremst Körper bis ~35 m); Meterbrocken kommen kühl an (5.22 blind); ob Mikroben den Start überstehen, ist offen |
| U3 | Schwere Elemente: **Platinmetalle und U+Th angereichert, je Element gesetzt** (nicht mehr Xenon, siehe F10) | 3 | **5** | **15** | C | – | P0, P1, U4 | Vorschlag (5.12), **nicht entschieden**. Seit 19. Dezember 2026 ohne Xenon (F10 ist eigene Anomalie). **Nachtrag 7 D:** gegen CI verlangen die eigenen Zahlen U 1–2·10³, Platinmetalle 2–6·10⁴; ein gemeinsamer Faktor „~10⁵ × r-Prozess“ passt zu keinem; folgte U den Platinmetallen, wäre der Planet geschmolzen. Offen: Anreicherung je Element setzen oder Platinmetalle aus dem Kern nehmen (Frage 86) |
| U4 | Folgen: Xenon 30× Radon, Platin, Gold, seltene Erden so häufig wie Eisen | 3 | 3 | 9 | C | U3 | Rohstoffe, Generator | 5.12 |
| U1 | Leiter der Körper bei G = 100× | 4 | 3 | 12 | zu prüfen | F1 | Universum, Generator | Mindestmasse Stern ~25–35 Erdmassen (5.12); mit der Gleichwertigkeit aus 5.17 Punkt 4 neu zu prüfen |
| B1, B2, B4, B6 | Biome, Warmblüter, Pigmente, Bevölkerung | 2 | 2–3 | 4–6 | zu prüfen | L3, L5, F6 | Aussehen | Pigmente: das Spektrum ist sonnenartig (F4) |

**Erledigt oder aufgegangen seit der letzten Ordnung:** Mit F4/F6 (Leuchtkörper ohne Korona) sind L1 und die CO₂-Spannung (L5) aufgelöst; der Ringmond aus Xenon-Hydrat (F10, 5.18 Nachtrag) ist verworfen (5.19); P2 (eigene Drehung) und T1 sind entschieden. Der sonnenartige Fusionsstern (5.12, 5.17) und die 3:2-Drehung (5.14) sind durch 5.20 ersetzt; ihre Rechnungen bleiben als Begründung stehen. Davor: F11 (Thorium) und das alte P1 sind in P0/P1 aufgegangen (U+Th 25–45 ppm, thoriumreich, kein Widerspruch mehr). Die Spur „radiativer Stern ohne Korona“ ist widerlegt (5.17). Der Widerspruch beim O₂ (10⁴ gegen 10⁵ a) ist gelöst (5.17). Der Radonsee als Druckregler fällt weg (5.13).

### 2.3 Die alte Karte (G = 1000×, Stand 10. Dezember 2026) – überholt

Zum Nachlesen; die Werte gelten nicht mehr. Die wichtigsten alten Befunde: Die Luft hielt bei R = 6,35 km nicht (L1 widerlegt, 5.5), die Rückwärtsdrehung scheiterte an der Meeresflut (P2, 5.2), die Luftchemie für 1 bar Radon war Stufe A (L2, L3, 5.1).

#### Alte Knoten (G = 1000×)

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
| L1 | Haltezeit über 3 Mrd a | 5 | 5 | 25 | **X → widerlegt** | F1 (Größe, G), L0 | ob es die Luft überhaupt gibt | **Gerechnet und blind geprüft am 11. Dezember 2026 (5.5): Bei R = 6,35 km hält keine Luft – sie ist in Stunden bis höchstens 10⁵ a fort, bei jedem Bahnabstand.** λ am Boden 4,7 (O₂: 0,8); es gibt keine Exobase, die Luft strömt als Parker-Wind ab, begrenzt nur durch die Energie (Bindungsenergie der ganzen Luft = 20 Tage Sonnenlicht). Die alte Rechnung (Exobase bei r = R, λ 16) war falsch. Ausweg nur über v_esc: ≥ 0,8 km/s für Radon, 1,4–2,4 km/s auch für O₂ |
| L2 | Gas: 184 u, c_p/R 2,71, γ 1,59, Schall 144,9 m/s, trocken 80 K/km | 5 | 5 | 25 | **A** | L0 | L3, S1, P2, K3 | O₂-Daten aus CoolProp; Radondaten **belegt am 10. Dezember 2026** (Abschnitt 5): Code nutzt jetzt die gemessene Dampfdruckkurve (NIST/Stull, flüssig und fest); Code `sound.ts`, Tests |
| L3 | Wetterleiter: Wolkenbasis ~55 m, 0 °C bei ~530 m, Radon-Decke ~2,87 km | 4 | 4 | 16 | **A** | L2 | Biome, Schnee im Gelände, Wolken im Spiel | O.12 und `sound.ts`, dazu die blinde Zweitrechnung vom 10. Dezember 2026 (Abschnitt 5): Abweichungen ≤ 3 % |
| L4 | O₂ als Strom: ~5 000 a, Photosynthese ~70 g/(m²·a) | 4 | 4 | 16 | C | *(11. Dezember 2026: O₂ ist mit λ 0,8 schon am Boden ungebunden, Verlust ~5 kg/s, fort in 10³–10⁴ a – bräuchte ~7× mehr Photosynthese; hängt an L1)* | L0, L1 | B2, B3, „Atem der Lebenden“ | Diffusion O₂ in Rn geschätzt (O.12) |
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

Sortiert nach Priorität, bei Gleichstand nach Reichweite, dann nach dem, was anderes freigibt. „Nächster Schritt“ ist ein Vorschlag. **Neu geordnet am 11. Dezember 2026** nach den Spielentscheidungen und der Blindprüfung 5.19; am 13. Dezember angepasst (Riesen, Kohlenstoff, Nachtrag 6).

| Rang | ID | Thema | P | Stufe heute | Nächster Schritt |
|---|---|---|---|---|---|
| 0 | L1, A1, L8 | **Drei Abschätzungen aus Nachtrag 7, die Setzungen mit R 5 kippen können** | 25 | X | (A) ~~Heizbilanz der Oberschicht~~ **gerechnet 13. Dezember 2026, trägt unter Setzung W (Fassung vom 13. Dezember 2026); blinde Prüfung der neuen Fassung offen** (Frage 83); (B) ~~Kohlenstoff mit Lava-Senke~~ **gerechnet und vom Spieler bestätigt 13. Dezember 2026: C auf CI-Niveau 3,5 % + O₂-Geschichte + Lava ≲ 3 kg/s; blinde Prüfung offen** (Frage 84); (C) ~~Hydrat an Land und erlaubte Berghöhe~~ **gerechnet und vom Spieler bestätigt 13. Dezember 2026: Flächenregel statt Höhenregel; blinde Prüfung offen** (Frage 85). Danach **Weltblatt 2 in Code** |
| 1 | F7 + G1 | **Das System um den Leuchtkörper und der Ballonstart** | 25 | B | ausgelegt und blind geprüft (5.21); Riesen als Probeeinstellung gesetzt (5.25, 13. Dezember 2026: 4,4 und 8,5 a₀), kalte Schwester in 5.27 geprüft; offen: kleiner Mond, Wasser der kalten Schwester, Luft der heißen Schwester, Kältefalle (Frage 76), Radius des äußeren Riesen (Frage 77); N-Körper-Rechnung über 1 Mrd a wartet (Nachtrag 7 I); Rückweg im Δv-Rahmen (Frage 87), Wasser der kalten Schwester gegen F10 (Frage 88) |
| 2 | F10 | **Ankunft des Xenons: natives Xenon (gesetzt 12. Dezember 2026)** | 25 | D | Folgen rechnen: Ausgasen der ersten ~10 Mio a, Menge an Kohlenstoff und Wasser im selben Material (Weltblatt); Alter der Luft entscheiden (A1, Rang 4) |
| 3 | B9 | **Zeit und Stickstoff für das Leben** | 16 | X | Reicht bis ~1 Mrd a (statt ≤ 300 Mio a) für Aliens mit Kultur (Panspermie reicht nicht)? Woher kommt Stickstoff? Das berührt die Erzählung, darum zuerst als Frage an den Spieler |
| 4 | L9 + A1 | **Kohlenstoff, O₂- und CO₂-Nachschub** | 25 | B | Bilanz für ~1 Mrd a festhalten (Weltblatt): Kohlenstoff-Vorrat 1,6–7,3 % C des Silikats mit Lava-Senke, also 14–61 % Kalkstein (Fragen 75, 84), Meer 30–260 Mio a; prüfen, ob die fehlende Korona den Verlust der Spurengase senkt |
| 5 | F4 + P2 | **Leuchtkörper und Drehung ins Weltblatt** | 25 | D / B | Punkt gewählt (7 km/s, 25 d, 2,96 Erdmassen; 5.21), Drehung blind geprüft (5.20); beides ins Weltblatt; Meerestiefe für 4–6 h neu: ~180–400 m (Frage 79) |
| 6 | L5 | **Klima** | 20 | B | **CO₂ nicht unter 0,3 % senken** (Abschätzung A: 0,1 % trägt 30–50 % weniger Oberschichtheizung; Zeilen für 1 % stehen aus); Albedo begründen |
| 7 | L2 + S1 | **Code auf 1:100, 10 bar Xenon, ohne Feuer, Tag 4–6 h, Zeitraffer** | 20 | X | Xenon-Stoffdaten belegen (Stufe A), `sound.ts`; dann Maßstab, Flugmodell, Fahrzeuge (T1, T2) |
| 8 | L3 | **Wetter und Höhe für Xenon** | 16 | C | Schneegrenze und Wolken bei 305–320 K rechnen, mit dem Gelände abgleichen |
| 9 | P0 | **Bau des Planeten** | 16 | B + D | im Weltblatt festhalten; U+Th 125–225 ppm (korrigiert); Wärmefenster bestätigt: 0,19–0,42 W/m² (Nachtrag 7 G, Frage 82 erledigt); U3 je Element (Frage 86) |
| 10 | L8 | **Hydrat** | 15 | A / B | erledigt bis auf das Weltblatt |
| 11 | Fragen 78, 80, 81 | **Zahlen aus der Durchsicht (Nachtrag 6)** | 12 | C | Einfangfläche des XUV-Eintrags (5.18, 150× oder 600×), Spalte „Ab Ballon gesamt“ (5.21), Pfeil F2 → F4 (Karte) jeweils nachrechnen, dann blind prüfen |
| – | L1, T1, P6 | ~~Halten des Xenons, Feuer, Magnetfeld~~ | – | D | entschieden oder über F4/F6 getragen (11. Dezember 2026); P6 nur noch für Strahlung |
| – | F11, P1 alt, F5, „UV-arm“ alt, Radonsee | ~~Thorium, Sonnenenergie, ruhiger Stern, Druck über den Radonsee~~ | – | erledigt, aufgegangen oder widerlegt | siehe „Erledigt“ in 2.2 |

**Widerspruch zur Prüfregel (festgehalten am 11. Dezember 2026):** Rang 1 (F7 + G1, Stufe B) und Rang 5 (F4 + P2, D / B) haben Priorität 25. Dasselbe gilt für Rang 4 (L9 + A1), 6 (L5), 7 (L2 + S1) und 8–9 (L3, P0), die ebenfalls unter Stufe A liegen. Nach [Abschnitt 1.2](#12-die-prüfstufen) braucht E × R ≥ 16 aber Stufe A, also Quelle, Skript, zweite unabhängige Herleitung und Weltblatt-Test. Bis dahin gelten diese Punkte nicht als „stehen“. Die Blindprüfung 5.21 (Rang 1) ist ein Schritt auf Stufe A, aber noch kein Abschluss: Sie wich in mehreren Punkten von der eigenen Rechnung ab (Bahnhöhe, Gasriesen, Druck der kalten Schwester, Xenon der heißen Schwester, Ballon), und die Gründe stehen in 5.21; offen sind Skript-Ablage, Quellenbelege und der Weltblatt-Test. Die Angabe „blind geprüft“ im Fahrplan ([weltenbau.md, Abschnitt 11](weltenbau.md#fahrplan)) und in der Rangliste meint nur die Prüfung durch einen Agenten, nicht Stufe A.

**Was die Rangliste sagt:** Die Luft steht jetzt auf einer benannten Anomalie (dem Leuchtkörper) statt auf einer Kette von Flicken. Die engste offene Arbeit ist nicht mehr Physik der Luft, sondern **das System für das Spiel** (Rang 1): Es soll mit kleinen Raketen erreichbar sein und gibt dem Erkunden seine Ziele. Danach kommen die **Ankunft des Xenons** und die **Zeit für das Leben** – letztere ist eher eine Frage der Erzählung als der Rechnung.

---

## 4. Pflege

**Regeln seit 13. Dezember 2026** (Wortlaut und Ablauf: [plan.md, Reihenfolge der Arbeit](plan.md#reihenfolge)):
1. **Eine Wahrheit:** Zahlen stehen im Weltblatt `src/world/sheet2.ts` (Tests `sheet2.test.ts`); die Karte nennt Stand und Abhängigkeiten.
2. **Ersetzen statt anhängen;** keine Nachträge auf Nachträge.
3. **Eine offene Rechnung zur Zeit;** neue Befunde nur als Zeile in die Eingangsliste (Abschnitt 8: Datum, E, R, Stelle).
4. **Ablauf je Abschätzung:** Eingangsliste → Skript in `pruefung/r3/<name>/` mit `README.md` (abbrechbar, fortsetzbar) → Zahlen und Tests ins Weltblatt → Dokumente ersetzend nachziehen, alte Zahlen mit `grep` suchen → **eine Entscheidung** für den Spieler (bis zu seinem Ja nur „Vorschlag“) → blinde Zweitprüfung (bis dahin „blinde Prüfung offen“) → Commit nach grünen Tests, `git pull --rebase` vor dem Push.
5. **Gerechnet wird nur,** was der Spieler sieht oder misst oder eine Setzung mit Reichweite 5 kippt.
6. **Stand der Reihenfolge:** A (Heizung, Frage 83) und C (Hydrat an Land, Frage 85) gerechnet und entschieden, blinde Prüfung beider offen; **B (Kohlenstoff, Lava, Kalk, Frage 84) ist gerechnet und entschieden** (blinde Prüfung offen); danach Weltkarte aufräumen, Rest durch Entscheiden, dann Code-Umbau.

- Neue Themen bekommen eine Zeile in 2.2 mit E, R, Stufe, Abhängigkeiten und Quelle, bevor sie im Plan ausgebaut werden.
- Ändert sich ein Knoten, werden alle Knoten in seiner Spalte „wirkt auf“ in der Spalte Stufe mit „zu prüfen“ markiert, bis sie neu bestätigt sind.
- Die Einstufungen E und R sind ein Vorschlag (Stand 11. Dezember 2026). Der Spieler entscheidet, wo sie anders liegen.
- Steht eine Rechnung, deren Ergebnis eine Wahl ist, bekommt der Knoten die Stufe **Entscheidung** (blau in der Karte), bis der Spieler gewählt hat.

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
2. **Stimmt die Schwereflut der Luft? – gerechnet und blind geprüft (5.4): ja, sie bremst in ~100 a (dünne Schale) bis ~0,5 a (Kugel).** Ursprünglich: 2,5·10¹¹ N·m sind nur blind gerechnet, die eigene Rechnung fehlt. Entscheidend ist, ob die Wellen oben entweichen oder ob eine Schicht (Radon-Decke, kalte Oberschicht) sie zurückwirft.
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

*Weg (e), 3:2-Resonanz wie Merkur (Vorschlag des Spielers, 11. Dezember 2026; eigene Überschlagsrechnung, noch nicht blind geprüft):* prograde Drehung 39,5 min, Sonnentag 119 min, Jahr 59 min.
- **Halten ist leicht:** Die Resonanz braucht (B−A)/C ≥ 10⁻⁷–10⁻⁴ (je nach e und Bremse); ein Körper mit 724-m-Bergen auf 6,35 km Radius ist weit unrunder.
- **Das Meer wird ruhig:** Die Flut läuft nur noch mit 5,6 m/s um, die Resonanztiefe sinkt auf ~3 m. Bei 86 m Tiefe bleiben ~1,3·10⁸ W Reibung, bei ≥ 500 m unter 10⁶ W; das Gestein (Q ≈ 750) gibt ~3·10⁶ W.
15. **Was hält die Exzentrizität? – gerechnet und blind geprüft am 11. Dezember 2026 (5.3): nichts, auf Dauer.** Die 3:1-Nähe mit Dünenkamm gibt heute e ≈ 0,001, genau in 3:1 e ≈ 0,01 (max 0,02–0,03). Das hielte die 3:2-Resonanz, aber die Energie fehlt: Weg (e) scheitert.
16. **Kiesel begrenzt e:** Er steht bei 0,806 Hill-Radien; am Perihel schrumpft der Hill-Radius mit (1−e). Bei e = 0,2 läge er bei 1,01 r_H und ginge verloren; schon e ≈ 0,05 ist zu prüfen.
17. **Neigung:** In einer Spin-Bahn-Resonanz läuft die Achse in einen Cassini-Zustand mit kleiner Neigung (Merkur: ~0°). Die 22,5° wären weg.

*Unabhängig vom Weg (neu, 11. Dezember 2026):*
18. **Kiesel stürzt ab.** Ein rückläufiger Mond wandert durch die Flut, die er auf Grünhafen hebt, immer nach innen: bei Q 100 mit 0,23 m/a, Absturz in ~2·10⁴ a (Q 10: 2·10³ a); 3 Mrd Jahre hielte er erst ab Q ≈ 10⁷. Seine Flutfrequenz liegt zudem nahe der Eigenschwingung des 86-m-Meeres. Gerechnet blind, eigene Nachrechnung der Rate stimmt (0,23 m/a). Kiesels Herkunft (Einfang, 13.16) und sein Alter sind damit offen.

*Weg (c), Weltsetzung, und Weg (d), junge Drehung:*
13. Welche Setzung hielte die Drehung, und was kostet sie an anderer Stelle (Regel 3 im Plan: Anomalien nur mit Erklärung)?
14. Wie jung müsste die Drehung sein (Jahre bis Jahrhunderte), und wie verträgt sich das mit 3 Mrd Jahren Leben, Klima und Geologie?

### 5.3 3:2-Resonanz und die 3:1-Nähe zu Dünenkamm (Weg e) – 11. Dezember 2026

**Eigene Rechnung:** N-Körper (Leapfrog, 6 Planeten, Schritt 25 s, 3·10⁷ s ≈ 8 400 Grünhafen-Jahre, Start kreisförmig wie im Code). Heute (Verhältnis 3,033): e_Grünhafen im Mittel 0,001, max 0,002. Dünenkamm genau in 3:1 gerückt (a × 0,99275): e im Mittel 0,008, max 0,017. Energiebilanz: Der 3:2-Zustand dissipiert mindestens ~3·10⁶ W (Gestein Q 750; das 86-m-Meer gibt ~10⁸ W). Gebunden kommt jedes Watt aus der Bahn; in 3 Mrd Jahren sind das 2,8·10²³ J = **130-mal Grünhafens ganze Bahnenergie** (2,1·10²¹ J), 74-mal die aller Planeten. Tragbar wären ~2·10³ W.

**Blinde Zweitrechnung** (eigener Agent, Wisdom-Holman-Integrator in C, Schritt 20 s, 10⁹ s ≈ 2,8·10⁵ Umläufe, mehrere Startwerte):

| Größe | eigen | blind |
|---|---|---|
| e heute (3,03:1) | ~0,001, max 0,002 | 1–3·10⁻³, max 6·10⁻³ |
| e genau in 3:1 | ~0,008, max 0,017 | 0,007–0,015, max 0,033 (nur in ~der Hälfte der Läufe, teils chaotisch) |
| nötiges (B−A)/C | 10⁻⁷–10⁻⁴ | 6·10⁻⁶ bei e = 0,01; Relief gibt 10⁻³–10⁻² |
| Dissipation 3:2 | ≥ 3·10⁶ W | 10⁷–10⁸ W |
| tragbar über 3 Mrd a | ~2·10³ W | ~2·10³ W (10 % Bahn), 4·10⁴ W (alle Bahnen ganz) |

**Urteil:** Halten ist leicht, die Energie fehlt um 3–4 Größenordnungen. Die 3:1-Resonanz verlagert die Dissipation nur in ein Auseinanderwandern der beiden Bahnen; die Bilanz bleibt gleich. Säkular erzwingt ein kreisförmiges System kein e (3:1 ist eine Resonanz zweiter Ordnung). **Der einzige Endzustand ohne Energieproblem ist die gebundene Drehung (1:1)**, erreicht in 10²–10³ a; ihre Restdissipation (e-Gezeit, 10²–3·10³ W bei e ≈ 0,001) liegt gerade im Rahmen. Einzige physikalische Hintertür laut Prüfer: Eine thermische Flut, die das Sternlicht bezahlt, könnte eine 3:2-Falle tragen, bräuchte aber δp ≳ 40 Pa mit günstiger Phase – die Rechnung in 5.2 gab 1–2 Pa beim 20-min-Tag; beim 2-h-Tag wäre es mehr, aber kaum das Zwanzigfache. Nicht ausgeschlossen, nicht wahrscheinlich.

**Nebenbefunde des Prüfers** (bekannt oder neu): Kiesel stürzt ab (Teilfrage 18, neu); Ringfels–Salzlauf nur 5,4 gegenseitige Hill-Radien auseinander, über 3 Mrd a = 2,7·10¹³ Umläufe ungeprüft (F7); Entweichen von Luft und Wasser bei warmer Exobase (L1, bekannt); die Neigung könnte über den Knotenumlauf in einen Cassini-Zustand mit großer Neigung geraten (Teilfrage 6).

### 5.4 Schwereflut der Luft (Teilfrage 2) – und der Roche-Überlauf – 11. Dezember 2026

**Eigene Rechnung** (Skripte im Arbeitsordner: analytisch isotherm, dazu Schießverfahren durch das Temperaturprofil des Spiels; linear, hydrostatisch, ohne Drehung, Grad 2, Wellen laufen oben hinaus): Gleichgewichtsflut 712–725 Pa, phasenverschoben 62–104 Pa, **Drehmoment 1,6–2,7·10¹¹ N·m, Bremszeit 60–100 a**. Unempfindlich gegen Lage der Radon-Decke und Höhe der isothermen Oberschicht. 3:2-Zustand: 2,8·10¹⁰ N·m.

**Blinde Zweitrechnung** (eigener Löser mit Hough-Funktionen, also mit Drehung, nicht hydrostatisch):

| Fall | eigen | blind |
|---|---|---|
| dünne Schale, Wellen laufen hinaus | 1,6–1,8·10¹¹ N·m (ohne Drehung) | 1,1·10¹¹ N·m (Hough); ohne Drehung ×1,6 → **1,8·10¹¹, deckungsgleich** |
| Bremszeit | ~90–100 a | ~95 a |
| mit g ∝ 1/r², Potential ∝ r² („Kugel“) | – | 2,5·10¹³ N·m, ~0,5 a |
| reflektierender Deckel | – | 0 (bräuchte eine verlustfreie Oberschicht, unglaubwürdig) |
| thermische Flut zum Vergleich | 2–4·10⁹ | 1–30·10⁹ – **kann die Schwereflut nicht ausgleichen** (≤ 10 %) |

**Urteil zu Teilfrage 2:** Die Schwereflut ist eine echte und starke Bremse, auch für einen trockenen, kalten Planeten. Ein schnell drehendes Gleichgewicht ist damit beim heutigen Abstand ausgeschlossen, egal wie Meer und Gestein sind.

**Der größere Befund (vom Prüfer, eigene Nachrechnung bestätigt):** Die Luft ist keine dünne Schale. Mit g ∝ 1/r² und dem Spielprofil (Boden 293 K, Decke 174 K, darüber bis 86 K) hat sie

| Höhe | r | Druck | λ örtlich |
|---|---|---|---|
| 2,9 km (Decke) | 1,45 R | 16 kPa | 5,5 |
| 13 km | 3,05 R | 450 Pa | 4,9 |
| 28,4 km (**Hill-Radius**) | 5,48 R | **44 Pa** (9 Pa bei 40 K, 94 Pa bei 120 K) | 2,9 |

Bei 44 Pa ist die Luft am Hill-Radius noch voll stoßbestimmt: Sie fließt über den inneren Lagrange-Punkt ab wie bei heißen Jupitern. Abschätzung ρ·c_s·Fläche: 10⁸–10⁹ kg/s gegen 2·10¹³ kg Luft – **Stunden bis Wochen**. Die Luftmasse ist zudem ~4× größer als die Dünnschicht-Formel p·4πR²/g sagt.

**Eigener Fehler:** Die erste blinde Luftprüfung (10. Dezember) hatte das Entweichen schon als „ernstesten Punkt“ gemeldet (p∞/p₀ ≈ 1 %). Ich habe es L1 zugeordnet und als bekannt abgelegt, ohne zu prüfen, dass die λ-Rechnung (Exobase bei r = R) für eine so ausgedehnte Luft nicht gilt. Lehre: Einen Befund nicht in eine bestehende Schublade legen, bevor seine Annahmen geprüft sind.

**Wurzel:** dieselbe wie bei P2 – r_H/R = (m/3M★)^⅓·a/R = 5,5 (Erde: 235). Weiter außen wächst r_H ∝ a. Die Luftfrage (L1) ist damit **enger als die Drehung** und muss zuerst gelöst werden; sie gehört zu Frage 62 im Plan.

### 5.5 Kann Grünhafen seine Luft halten – und hilft ein größerer Bahnabstand? – 11. Dezember 2026

**Eigene Rechnung** (Skript im Arbeitsordner): Bindungsenergie der ganzen Luft 1,4·10¹⁸ J, also dürften über 3 Mrd a im Mittel nur **~14 W** in ihr Entweichen gehen (Sonnenlicht auf der Scheibe: 2,8·10¹¹ W). Isothermer Parker-Wind ab der Höhe, in der die Luft ihre Obertemperatur erreicht:

| Planetenradius (g 9,81) | Obertemperatur | λ dort | Luft fort in |
|---|---|---|---|
| 6,35 km (heute) | 40 / 86 / 150 / 300 K | 8 / 5 / 5 / 2 | 1 Tag / 1 h / 20 min / 7 min |
| 12,7 km (×2) | 40 / 86 / 150 K | 27 / 15 / 13 | 3·10⁷ a / 34 a / 1 Monat |
| 25,4 km (×4) | 86 / 150 / 300 K | 42 / 30 / 15 | 10¹⁴ a / 1,5·10⁶ a / 1 a |
| 51 km (×8) | 150 / 300 K | 66 / 33 | sicher / 3·10⁷ a |

Der Bahnabstand kommt in dieser Rechnung nicht vor (bei gleichem Klima, L ∝ a²).

**Blinde Zweitrechnung** (eigener Agent, Hydrostatik mit g(r), Parker- und Roche-Abfluss im Hill-Potential, energiebegrenztes Entweichen nach Watson 1981 / Erkaev 2007, Jeans an der Exobase):
- Keine Exobase innerhalb des Hill-Radius bei 30–500 K; die Luft ist bis dorthin stoßbestimmt. Lebensdauer **Minuten bis ein Monat** (Parker/Roche), energiebegrenzt **3·10³–10⁷ a** je nach UV-Fluss; 3 Mrd a nur, wenn die Luft weniger als 10⁻¹¹–10⁻¹⁰ des Sternlichts als UV aufnimmt.
- **Weiter außen hilft nicht:** Der Schallpunkt liegt schon innerhalb des Hill-Radius; außen wird aus dem Roche-Überlauf ein Parker-Wind, die Rate ändert sich um weniger als den Faktor 10. Kein Abstand ändert λ.
- **Was hilft:** nur λ ∝ g·R. Für 3 Mrd a nötig: **R ≥ 31 km** (Radon, Obertemperatur 174 K; v_esc 0,78 km/s), 45–100 km bei 250–500 K; **O₂ mitzuhalten braucht R ≥ 100–280 km** (v_esc 1,4–2,4 km/s). Geringerer Druck macht es schlimmer; ein schwereres Gas gibt es nicht.
- Nebenbefunde: O₂ ist mit λ 0,8 schon am Boden ungebunden (fort in 10³–10⁴ a, L4); das Uran liefert mit der richtigen Luftmasse nur ~35 % der Luft nach, und je Radon-Atom vier Heliumatome, die ebenfalls entweichen müssen (F10); entlang der Radon-Reifkurve wären ~15 K/km statt 8 K/km zu erwarten (L3, Feinheit).

**Übereinstimmung:** eigene und blinde Rechnung decken sich (Lebensdauer beim heutigen Radius Minuten bis Tage; nötiger Radius ~25–31 km für Radon bei 150–174 K).

**Urteil:** Der engste Punkt der ganzen Welt liegt nicht bei der Drehung, sondern bei ihrer Grundentscheidung „klein und 1000-fach schwer“: Ein 6,35-km-Körper mit 9,81 m/s² hat 353 m/s Fluchtgeschwindigkeit, und das reicht für keine Luft. Frage 62 ist damit eine Entscheidung über die Planetengröße (oder eine Weltsetzung), nicht über den Bahnabstand. Erst danach lohnt es, Drehung, Bahnen und Kiesel neu zu rechnen.

### 5.6 Option 1: Wie groß muss Grünhafen werden – je nach Gas und Obertemperatur – 11. Dezember 2026

**Eigene Rechnung, nicht blind geprüft** (Skript im Arbeitsordner): Jeans-Entweichen an der Exobase einer isothermen Oberschicht mit g ∝ 1/r², ≤ 10 % Verlust in 3 Mrd a; „keine Exobase“ oder λ_Exobase < 3 zählt als Abströmen; mehratomige Gase müssen zusätzlich adiabatisch gebunden sein (λ_Boden > c_p/k). Kalibrierung: Titan (v_esc 2,6 km/s, Exobase ~150 K) hält N₂ – das Modell verlangt 1,9 km/s ✓. Die Radon- und O₂-Schwellen decken sich mit der blinden Rechnung aus 5.5.

| Mindestradius (g 9,81) | Obertemperatur 150 K | 300 K | 600 K | 1 000 K |
|---|---|---|---|---|
| Radon (222 u) | **25 km** | **49 km** | 98 km | 163 km |
| C₄F₁₀ (238 u) | 32 km | 46 km | 92 km | 151 km |
| C₃F₈ (188 u) | 29 km | 59 km | 115 km | 192 km |
| Xenon (131 u) | 42 km | 83 km | 165 km | 276 km |
| O₂ (32 u) | 170 km | 335 km | 668 km | 1 097 km |
| N₂ (28 u) | 192 km | 383 km | 765 km | 1 256 km |
| O, atomar (16 u, entsteht aus O₂ unter UV) | 335 km | 668 km | 1 333 km | > 2 000 km |

**Bei Gesteinsdichte (5 500 kg/m³) heißt größer: kleineres G.** g = 4/3·π·G·ρ·R – ein 25-km-Grünhafen braucht G ≈ 250× statt 1 000× (50 km: 130×, 200 km: ~35×, 380 km: ~17×). Bleibt G bei 1 000×, fällt die Dichte mit 1/R (25 km: 1 400 kg/m³, Eis statt Gestein). Mit kleinerem G wird auch die Luft relativ zum Planeten leichter (1 bar = 4πpG/g² der Planetenmasse: 8,7·10⁻⁴ bei 1 000×, 1,7·10⁻⁴ bei 200×), das Uran reicht dann für das Radon.

**Sauerstoff:** In einer Radon-Luft von 25–50 km entweicht das O₂ trotzdem (diffusionsbegrenzt, Lebensdauer ~2–5·10⁴ a, korrigiert in 5.8). ~~Es kann ein Strom bleiben (Produktivität irdischer Pflanzen).~~ **Korrigiert in 5.7:** Entweichendes O₂ ist für immer verloren; es nachzuliefern verbraucht in 3 Mrd a das Wasser einer 150–290 km tiefen Schicht oder das 100-Fache der irdischen Kohlenstoff-Einlagerung – nicht tragbar. Gehalten wird O₂ erst ab ~130–310 km.

**Was die Obertemperatur bestimmt** (Energiebilanz der Oberschicht):
- *Heizung:* UV/EUV des Sterns (O₂ schluckt unter 242 nm, O₃ bei 200–310 nm, alles unter ~100 nm); dazu **Wellen, die von unten kommen und oben brechen** – die Schwereflut der Luft trägt beim schnellen Tag ~1 W/m² hinauf (Erde: EUV-Heizung ~0,001–0,003 W/m²); Teilchen und Sternwind.
- *Kühlung:* nur Moleküle mit Dipol strahlen im IR – CO₂ (15 µm), NO, O₃, H₂O, **Fluorkohlenstoffe besonders stark**, atomarer Sauerstoff (63 µm). Radon, Xenon, O₂ und N₂ strahlen praktisch nicht.
- *Ergebnis:* Fehlen Kühler und gibt es UV, leitet die Oberschicht ihre Wärme nur nach unten ab und wird heiß (Erde 700–1 400 K). Mit Kühlern und wenig UV bleibt sie kalt (Venus-Nachtseite ~100 K, Titan ~150 K, Mars ~200–300 K). **Für Grünhafen hängt sie also an drei Stellschrauben:** dem UV des Sterns (Frage 59: „kaum EUV“, F-Knoten Sonne), einem Kühler in Spuren (CO₂) oder als Hauptgas (PFC), und der Wellenheizung – also wieder an der Drehung (P2).

**Fluorkohlenstoffe und Xenon neu bewertet:**
- *PFC* fiel in Frage 59 aus zwei Gründen: (1) adiabatisch ungebunden (λ 5,8 < c_p/k 22) – **ab ~25 km Radius erfüllt**; (2) nur 12 K/km, also kaum Schnee auf 724-m-Bergen – auf einem größeren Planeten mit km-hohen Bergen ist das **erdähnlich** (Erde 9,8 K/km). Neu dafür: PFC kühlt die Oberschicht selbst (gut), ist ein sehr starkes Treibhausgas (Klima neu), und die Herkunft ist offen: 1 bar braucht bei G 200× ~130 ppm Fluor im Planeten (Chondrite: ~60–200 ppm – die Menge ginge), aber Fluor wird gewöhnlich Mineral (Fluorit), nicht Gas; eine Quelle (Leben? Anomalie?) fehlt.
- *Xenon* ist einatomig wie Radon (steile Abkühlung bleibt), braucht aber ~1,7× den Radius (42–83 km). Sein Problem ist die Menge: kosmisch extrem selten (Massenanteil ~10⁻¹⁰–10⁻⁸), 1 bar bräuchte eine Anreicherung um 10⁴–10⁶ – ohne Anomalie unmöglich, also nicht besser als ASR, aber größer.
- *Radon (ASR)* bleibt der kleinste Weg (25–50 km) mit gewöhnlicher Quelle (Uran).
- *Erdluft (N₂/O₂) ohne jede Anomalie* geht ab ~200–400 km (G ~17–35×) – dann braucht die Welt das schwere Gas gar nicht mehr, verliert aber den langsamen Schall und die steile Abkühlung.

**Noch nicht gerechnet:** Was ein größerer Planet für Fluten, Hill-Radius, Bahnen, Monde und das Spiel heißt (bei gleichem Jahr wächst die Fluthöhe ∝ R² – die Bahnen müssten mitwachsen). Blinde Prüfung der PFC-, Xenon- und N₂-Zeilen.

### 5.7 Radon-Planet gegen Fluorkohlenstoff-Planet (C₃F₈) – das ganze System – 11. Dezember 2026

Annahmen: g 9,81, Gesteinsdichte 5 500 (G folgt aus R), 1 bar, 80 % Hauptgas + 20 % O₂, 293 K am Meer, 80 % Feuchte, 42 % Meer, rückläufige Drehung mit 30 min / 1 h / 2 h Sterntag, Sonnenkonstante 2 229 W/m². Als Fluorkohlenstoff C₃F₈ (Siedepunkt 236 K), nicht C₄F₁₀ (271 K: friert an Polen und im Winter aus). **Eigene Rechnung und blinde Zweitrechnung** (eigener Agent, eigene Skripte, CoolProp/NIST für die Stoffe, klassische Gezeitentheorie mit Hough-Eigenwert):

| Größe | Radon eigen | Radon blind | C₃F₈ eigen | C₃F₈ blind |
|---|---|---|---|---|
| Molmasse, c_p | 184 u, 122 J/kgK | 184 u, 122 | 156,8 u, 785 | 156,8 u, 785 |
| γ, trockene Abkühlung | 1,586, 80,3 K/km | 1,586, 80,2 | 1,072, 12,5 | 1,073, 12,5 |
| Schall, Dichte, Skalenhöhe | 145 m/s, 7,55, 1 350 m | 145, 7,55, 1 350 | 129 m/s, 6,44, 1 584 m | 129, 6,44, 1 580 |
| Wolkenbasis, 0 °C | 55 m, 490 m | 52 m, 490 m | 1 245 m, 1 680 m | 1 190 m, 1 590 m |
| Hauptgas kondensiert in der Höhe | bei 2,1 km, 174 K | bei 2,0 km, 174 K | nie | nie |
| Hauptgas fällt am Boden aus unter | – | 207 K (−67 °C) | – | 231 K (−42 °C) |
| Mindestradius bei Oberschicht 120/150/200/300 K | 20/25/33/49 km | 20/24/31/45 km | 25/29/39/59 km | 23/28/36/53 km |
| wahrscheinliche Oberschicht (Urteil des Prüfers) | – | 220–260 K (kein IR-Kühler, Wellen heizen) | – | 140–170 K (C₃F₈ strahlt stark) |
| → nötiger Radius | – | **~31–45 km** | – | **~27–33 km** |
| G-Faktor bei 25 / 33 / 49 km | 255 / 193 / 130 | 255 / 193 / 130 | gleich | gleich |
| Jahr, ab dem die Drehung 3 Mrd a ohne Hilfe hält | 7,5–11 Tage | 6,8–11 Tage | 3–8 Tage | 4,2–10 Tage |
| Jahr, ab dem die thermische Flut die Drehung trägt | 0,8–6 Tage | 0,5–5,6 Tage | 1,2–4 Tage | 0,8–6 Tage |
| Flut, Hill-Radius | cm, 60–115 R | 0,9–2 cm, 97–134 R | cm, 60–100 R | gleich |
| Sonne 5·10¹⁸ kg: Abstand, Leuchtkraft, Masseanteil in 3 Mrd a | 5 500–10 000 km, 10¹⁸ W, **18–60 %** | 8 400–11 600 km, 2–4·10¹⁸ W, **42–79 %** | gleich | gleich |

**Übereinstimmung:** Luftwerte auf ≤ 5 %, Mindestradien auf ≤ 10 %, Jahreslängen im Faktor ~1,5. Unterschied im Gezeitenbild: In C₃F₈ (R/c_p = 0,068, schwache Schichtung) laufen die Flutwellen beim 30-min-Tag nicht nach oben ab (evaneszent) – die Luft bremst dort kaum. Beide Rechnungen sehen das.

**Befunde, die beide Kandidaten treffen (eng):**
1. **Sauerstoff hält bei 25–50 km nicht** – er entweicht diffusionsbegrenzt in ~2–5·10⁴ a ~~4–10 Tsd. a~~ (Rechenfehler, korrigiert in 5.8). Ihn nachzuliefern ist nicht tragbar (5.6 korrigiert). Atembare Luft für 3 Mrd a braucht **R ≥ ~130–310 km** – fast so groß wie für Erdluft (N₂: ~190–380 km).
2. **Die Sonne:** Mit 5·10¹⁸ kg müsste sie in 3 Mrd a 20–80 % ihrer Ruhemasse abstrahlen, und der Planet hätte 7–54 % ihrer Masse (ein Doppelsystem). Sie muss ~10⁵–10⁶-mal schwerer werden (Anteil ∝ M★^−⅓); F5 wird wieder eng.
3. **Die thermische Flut wird zum Taktgeber:** Bremsen ∝ n⁴, thermische Flut ∝ n² – bei Jahren von einigen Tagen gewinnt sie und treibt die Drehung in ein Venus-artiges Gleichgewicht. Der Tag wäre dann von der Physik bestimmt, nicht frei gewählt – ein mögliches Merkmal.

**Radon-spezifisch:** Wetter wie bisher (Wolken ab 50 m, 0 °C bei 0,5 km, Radon-Decke bei 2 km), Oberschicht vermutlich warm → größerer Planet; die Luft ist ~2·10⁻⁴ der Planetenmasse (Uran-Herkunft neu zu rechnen); Radon regnet unter 207 K aus.

**C₃F₈-spezifisch:** erdähnliches Wetter (12,5 K/km, Wolken ab 1,2 km, 0 °C bei 1,6 km, kein Hauptgas-Niederschlag), kühlt die eigene Oberschicht → kleinster Planet. Aber: **riesiges Treibhaus** (0,8 bar schließen das 8–12-µm-Fenster; für 293 K braucht es Albedo ≫ 0,5 oder weniger Licht – Strahlungsrechnung nötig); **Herkunft**: 90–170 ppm Fluor im Planeten, alles als Fluorkohlenstoff ausgegast – kein abiotischer Weg bekannt; am Boden fällt es unter −42 °C aus (Polgefahr); bei 25 km nur knapp adiabatisch gebunden (15,8 gegen 14,8), ab 30 km sicher.

**Urteil:** Für das Hauptgas liegen beide bei ~30 km (C₃F₈ etwas kleiner, wenn seine Oberschicht kalt bleibt). Die engeren Grenzen kommen aber vom **Sauerstoff** und von der **Sonne**: Atembare Luft verlangt ≥ 130 km – und dort ist das schwere Gas kaum noch nötig.

**Nachtrag: Hilft ein jüngerer Planet (Panspermie, ~1 Mrd a)? – 11. Dezember 2026, eigene Rechnung aus dem blind geprüften O₂-Verlust (2,4–5,2·10¹⁶ Moleküle/(m²·s), unabhängig vom Radius).** Jedes entweichende O₂ nimmt zwei Sauerstoffatome mit, die aus Wasser (oder CO₂) stammen:

| O₂-reiche Zeit | Wasser, das dafür verbraucht wird | Anteil an einem 30-km-Planeten |
|---|---|---|
| 3 Mrd a | 136–294 km Wassersäule | 250–530 % |
| 1 Mrd a | 45–98 km | 80–180 % |
| 300 Mio a | 14–29 km | 25–54 % |
| 100 Mio a | 4,5–10 km | 8–18 % |
| 10 Mio a | 0,5–1 km | 1–2 % |

(Erdmeer: ~2,7 km Säule. Ein kleiner Planet hat je m² Oberfläche nur ρR/3 = 5,5·10⁷ kg Masse.) **Ein jüngerer Planet hilft dem Sauerstoff nicht genug:** Schon 1 Mrd a O₂-Luft verbrauchen etwa den ganzen Planeten. Tragbar ist eine O₂-reiche Zeit von ~10 Mio a (bei einem erdähnlichen Meer). Was zählt, ist nur die Dauer der O₂-Luft, nicht das Alter des Planeten. Das jüngere Alter hilft aber anderswo: Sonnenenergie (F5) ÷3, Uran/Radon-Bilanz, Gezeiten-Zeitskalen.

### 5.8 Sauerstoffverlust – und hilft eine kalte Oberschicht? – 11. Dezember 2026

**Frage des Spielers:** Könnte eine kalte Oberschicht den Sauerstoffverlust senken? Dazu die allgemeinen Verlustzahlen blind prüfen.

**Blind gerechnet** (nur Eingaben, eigener Ordner, Diffusionskoeffizienten nach Chapman–Enskog, Probe O₂–N₂ trifft die Literatur). Die eigene Vorschätzung (Drossel erst bei ~80–110 K Exobase-Temperatur, kurz vor dem Ausfrieren des Hauptgases) lag in der Richtung richtig, war aber zu günstig.

**Der Verlust (R = 30 und 45 km, g = 9,81, 20 kPa O₂):**

| Größe | Radon-Luft | C₃F₈-Luft |
|---|---|---|
| Diffusionskoeffizient b (300 K / 150 K) | 2,6 / 1,3·10²⁰ m⁻¹s⁻¹ | 1,9 / 1,0·10²⁰ |
| Fluss je m² | 3,9·10¹⁶ m⁻²s⁻¹ | 2,4·10¹⁶ |
| Gesamt bei 30 km | 24 kg/s | 14,5 kg/s |
| **Lebensdauer der O₂-Luft** | **~3·10⁴ a** | **~5·10⁴ a** |
| Wasser je 10 Mio a | 0,75 km Säule | 0,46 km |
| Wasser je 1 Mrd a | 75 km | 46 km |

- **Die Lebensdauer hängt nicht vom Radius ab**, solange die Diffusion begrenzt (bei festem g). Ein größerer Planet hilft erst, wenn die Obergrenze (Jeans) zur Engstelle wird; der Sprung liegt zwischen ~45 und ~130 km.
- **Korrektur:** In 5.7 stand „fort in 4–10 Tsd. a“. Das war ein Rechenfehler von mir (der Fluss 2,4–5,2·10¹⁶ war richtig; Säule 3,8·10²⁸ m⁻² ÷ Fluss = 2–5·10⁴ a). Die Wassertabelle in 5.7 stimmt mit der blinden überein (0,5–1 km je 10 Mio a).
- **Energie ist keine Grenze:** ~10⁷ W gegen ~6·10¹² W Sonnenlicht.
- **Wohin mit den Resten:** Wasserspaltung, Wasserstoff entweicht sofort (λ_H ≈ 0,1). Alternative: Kohlenstoff begraben halbiert das Wasser, braucht aber ~170× irdisches Vulkan-CO₂ je Fläche und ~0,6 km organische Sedimente je 10 Mio a.

**Hilft eine kalte Oberschicht? Nein.**

1. **Die Diffusionsgrenze ist temperaturblind:** Φ ∝ b/T ∝ T^−0,05. Kälter ändert nichts.
2. **Die Obergrenze drosselt erst sehr kalt:** bei 30 km erst unter 63–94 K, für 100 Mio a Lebensdauer unter 47–63 K, für 3 Mrd a unter 42–54 K (bei 45 km ähnlich, ≤ 42–92 K).
3. **So kalt geht nicht:** Unter ~207 K (Radon) bzw. ~231 K (C₃F₈) friert das Hauptgas aus. Darüber bleibt fast reines O₂ mit 6× größerer Skalenhöhe – das macht es **schlimmer** (Radius ×1,4). Den eigenen Kühler (C₃F₈) verliert die Oberschicht dabei mit; O₂ und Radon strahlen nicht; nur CO₂-Spuren kühlen, und auch die frieren bei ~100–130 K aus.
4. **Jedes UV heizt:** Die kälteste glaubhafte Exobase liegt bei ~150 K, und auch das nur mit einem Stern fast ohne EUV/FUV. 120 K ist Spekulation, 100 K nicht glaubhaft.
5. **Atomarer Sauerstoff** (aus Photolyse, oben bei Erde, Venus und Mars vorherrschend) halbiert λ – der nötige Radius verdoppelt sich etwa, wenn O oben dominiert.
6. **Nicht-thermischer Verlust lässt sich nicht kühlen:** Dissoziative Rekombination (O₂⁺ + e) schleudert O mit 2–6 km/s fort, schneller als die Fluchtgeschwindigkeit selbst bei 300 km (2,4 km/s). Von Mars hochgerechnet: ~10¹² m⁻²s⁻¹ bei sonnenartigem EUV, das kostet die O₂-Luft **auch bei großem Radius in ~0,5–1,5 Mrd a**. 3 Mrd a verlangen EUV ≤ 0,1× sonnenartig – oder ein Magnetfeld bzw. Nachlieferung. Neu, und eng für jede Größe.

**Nötiger Radius für 20 kPa O₂** (Jeans-begrenzt, K_zz 1–10³ m²/s; „O₂ oben“ = Hauptgas ausgefroren, physikalisch der stimmige Fall unter ~200 K):

| Obertemperatur | 3 Mrd a: gemischt / O₂ oben | 1 Mrd a | 100 Mio a |
|---|---|---|---|
| 300 K | 186–235 / 315 km | 177–226 / 306 | 159–209 / 289 |
| 200 K | 121–154 / 211 | 115–148 / 205 | 103–136 / 194 |
| 150 K | 89–114 / 159 | 85–110 / 154 | 76–101 / 146 |
| 120 K | 71–90 / 127 | 67–87 / 124 | 60–80 / 117 |

Radon und C₃F₈ unterscheiden sich hier um ≤ 2 %. Mit O oben ×~2. Faustregel: 3 Mrd a verlangen λ ≈ 14–15 an der Exobase. Unsicherheit ±15 % im Radius.

**Urteil:** Eine kalte Oberschicht rettet den Sauerstoff nicht; sie würde sich selbst widersprechen (Hauptgas friert aus, O₂ bläht sich auf). Kürzere Lebenszeit hilft beim Radius wenig (100 Mio a statt 3 Mrd a: nur ~10–15 % kleiner). **Atembare Luft braucht realistisch R ≈ 150–300 km (Exobase 150–300 K) und einen EUV-armen Stern oder ein Magnetfeld.** Die 130 km aus 5.7 sind die untere Kante (kalt, gemischt). Bei ~30 km bleibt nur: O₂ als kurze Episode (~10 Mio a, ~0,5–0,75 km Wasser) – oder eine Weltsetzung. **Prüfstufe B** (blind gerechnet, Literatur aus dem Gedächtnis).

### 5.9 Dichte Luft, wenig Atemgas – wie dicht geht, und wie viel brauchen die Aliens? – 11. Dezember 2026

**Frage des Spielers:** Der Abfluss hängt am *Anteil* des Atemgases, die Biologie am *Partialdruck*. Kann die Luft also extrem dicht sein und das Atemgas nur ein kleiner Bruchteil? Wie dicht kann eine Radon- bzw. C₃F₈-Luft höchstens werden? Setzung dazu: Der Stern bleibt UV-arm; es gibt keine Menschen, nur einheimische Aliens.

**Zwei unabhängige Blindprüfungen** (Atmosphäre; Atmen), dazu meine Vorrechnung der Sättigungsdrücke (Radon 12,3 bar, C₃F₈ 6,5 bar bei 288 K – beide Prüfungen treffen sie auf ≤ 5 %). Die Abflussformel Φ = b·x·g·Δm/(kT) ist bestätigt (Hunten).

**1. Höchster Bodendruck**

| | Radon (ASR) | C₃F₈ |
|---|---|---|
| Sättigung bei 288 K | 12 bar | 6,5 bar |
| **Festgelegt durch Seen am Meeresgrund** | **~9–10 bar** | **~4,4–5 bar** |
| Wolkendecke des Hauptgases (288 K, trocken-adiabatisch) | 0,8 bar: 950 m · 2 bar: 760 m · 5 bar: 450 m · 10 bar: 120 m | keine (C₃F₈ ist ein „trockenes“ Fluid, kondensiert nur an kalten Flächen) |
| Pole kälter als Äquator | 0,8 bar: 21–44 K · 10 bar: 3–13 K | 4–17 K bei 0,8 bar, ≤ 2 K ab 10 bar |
| Rückkopplung | begrenzt sich selbst (mehr Radon → mehr Rayleigh-Albedo → kälter) | starkes Treibhaus, Durchgehen nicht auszuschließen |

- **Neu: Das Kondensat sinkt.** Flüssiges Radon (4,4 g/cm³) und C₃F₈ (1,38 g/cm³) sind dichter als Wasser. Was an kalten Stellen ausfällt, läuft ins Meer, sinkt und sammelt sich als Seen am Meeresgrund. Diese Seen halten den Luftdruck beim Sättigungsdruck des Tiefenwassers (275–280 K). 20 bar sind bei 288 K für beide Gase unmöglich.
- **Offen:** Radon könnte im kalten Tiefenwasser ein Clathrat-Hydrat bilden; dann läge der Deckel bei ~1–5 bar. Größte Unsicherheit für Radon.
- **Wetter:** In Radon liegt die Decke bei 10 bar nur 120 m hoch; jeder Hügel steckt in Radonwolken, Berge um 1 km tragen Radon- und Wassereis. Wind ist bei 10 bar so wuchtig wie Wasserströmung (10 m/s ≈ 87 m/s Erdwind); ein m³ H₂ trägt ~90 kg – „Luftwale“ und leichtes Fliegen sind plausibel.
- **HF taugt nicht** (20 u, leichter als O₂, siedet bei 293 K, löst sich im Meer als Flusssäure).

**2. Wie viel Atemgas die Aliens brauchen** (70 kg, Stoffwechsel wie ein aktives Säugetier; Unsicherheit Faktor 1,5–2)

| Gesamtdruck | groß und aktiv | groß und langsam | Engpass |
|---|---|---|---|
| 0,8 bar | ~4 kPa O₂ | ~0,7 kPa | Membran/Blut (wie auf der Erde) |
| 2 bar | ~4–5 kPa | ~0,8 kPa | Membran/Blut |
| 5 bar | ~5–6 kPa | ~1 kPa | Atemarbeit |
| 10 bar | ~7–8 kPa | ~1–1,3 kPa | Atemarbeit |

- **Dichte Luft macht das Atmen schwerer:** Die Atemarbeit wächst mit der Gasdichte (Radon 10 bar: ~100 kg/m³), die Diffusion fällt mit 1/p. Bei gleichem Partialdruck verliert die Lunge also genau so, wie der Abfluss gewinnt. Pflicht: vogelartige Durchflusslunge, ~2–3× weitere Atemwege, Wärme- und Wassertauscher in der Nase. 10⁻⁴ Anteil (ein paar Pa) reicht nur für Mikroben.
- **H₂ statt O₂** ist bestenfalls gleich gut: halbe Energie je Mol (also doppelter Partialdruck), schnellere Diffusion; die oxidierte Nahrung wäre „ein halber Sprengstoff“, und ein H₂-Träger im Blut ist spekulativ.
- **Nebenbei:** Stimmen 2,5–3× tiefer, kaum Feuer (unter ~5 % O₂ brennt praktisch nichts), Radon betäubt irdisches Leben schon ab ~0,1–0,2 bar (die Aliens müssen dagegen gebaut sein); C₃F₈ betäubt nicht.

**3. Zusammen: Wasserverbrauch des O₂-Verlusts** (eigene Verknüpfung der beiden Blindprüfungen; Wassersäule über den ganzen Planeten)

| Luft | Aliens groß und aktiv: je 3 Mrd a / je 1 Mrd a | groß und langsam: je 3 Mrd a |
|---|---|---|
| Radon 0,8 bar | ~54 / 18 km | ~9 km |
| Radon 2 bar | ~24 / 8 km | ~4 km |
| Radon 5 bar | ~12 / 4 km | ~2 km |
| Radon 9–10 bar | ~8 / 2,7 km | ~1,2 km |
| C₃F₈ 2 bar | ~15 / 5 km | ~2,7 km |
| C₃F₈ 4,5–5 bar | ~7 / 2,5 km | ~1,3 km |

Erdmeer ≈ 2,7 km. Die Lebensdauer des O₂ bleibt kurz (25 Tsd. bis ~1 Mio a) – die Pflanzen müssen es laufend nachliefern; der Planet braucht entsprechend viel Wasser.

**4. Die eigentlich engste Zahl dieser Prüfung: Hält das Hauptgas bei 30 km?** Die Atmosphären-Prüfung findet für 3 Mrd a ≤ 10 % Verlust: Radon braucht eine Oberschicht ≲ 182 K (bei 45 km: ≲ 275 K), C₃F₈ ≲ 155 K (bei 45 km: ≲ 230 K). Das bestätigt 5.6/5.7, ist aber unbequem: Radon hat keinen IR-Kühler, C₃F₈ friert oben aus. **Mit ~45 km ist man für beide sicher**; 30 km ist knapp (Radon) bis zu knapp (C₃F₈). Der Wasserverbrauch oben hängt bei festem g nicht vom Radius ab. Zusätzlich: Unter C₃F₈ fehlt eine Kältefalle für Wasser (Wasserdampf entweicht direkt, 0,1–7 km je 3 Mrd a), unter Radon nicht (< 2 m).

**Urteil:** Die Idee trägt, aber nur bis zu einem Punkt. Dichtere Luft senkt den Verlust, die Aliens brauchen dafür aber mehr O₂. Am günstigsten: **Radon bei ~5–10 bar, ~5–8 kPa O₂ (Anteil ~1 %)**, Aliens mit Vogellungen – das kostet ~8–12 km Wasser je 3 Mrd a, bzw. **~3–4 km je 1 Mrd a O₂-Zeit (≈ ein Erdmeer)**. Mit einem jüngeren Planeten (Panspermie, 5.7) passt das zusammen. Grenzen: Hydrat-Frage beim Radon, Radius lieber ~45 km. C₃F₈ ist bei 4,5–5 bar ähnlich gut beim Wasser, aber mit Treibhaus-, Fluor- und Wasserdampf-Problem. **Prüfstufe B** (blind, Literatur teils aus dem Gedächtnis; die Biologie-Werte sind Abschätzungen mit Faktor 1,5–2).

### 5.10 Entscheidung zu Frage 62 – 11. Dezember 2026

**Spieler:** Maßstab 1:100 (Grünhafen R ≈ 63,5 km, g 9,81, Erddichte, G = 100× real), Luft ~10 bar Radon mit 1 % O₂, Radonschicht am Meeresgrund, System 1 Mrd a alt; Stern UV-arm; keine Menschen. L1 ist damit gelöst (Radon hält bei 63,5 km sicher), L4 trägt (10 kPa O₂ ≥ Bedarf 7–8 kPa, ≤ ~3,6 km Wasser je 1 Mrd a). **Neu und eng:** Herkunft des Radons – aus Uran in 1 Mrd a bräuchte es ~6 500 ppm U und gäbe ~23 W/m² Erdwärme (eigene Rechnung, Stufe C; Plan Frage 63). Alle Karteneinträge, die auf G = 1000× rechnen (Sonne, Bahnen, Fluten, Drehung), sind bis zur Neurechnung überholt; Reihenfolge in Plan 13.0.

### 5.11 Frage 63: Woher kommen 10 bar Radon? – 11. Dezember 2026

**Eigene Rechnung, dann blind geprüft.** Meine Uranrechnung (nur Luft, alles ausgegast, nur U-238) trifft die blinde im gleichen Fall auf ~2 % (Wärme 25,6 gegen 25 W/m² bei 1 Mrd a). Die blinde Rechnung zählt aber mehr mit – und das ändert das Bild:

**Wie viel Radon es braucht:**

| Speicher | Anteil an der Planetenmasse |
|---|---|
| Luft, 10 bar | 8,7·10⁻⁴ |
| **Im Meer gelöst** (3–4 km Meer, 25–38 kg Radon je m³ Wasser) | 4,5–9·10⁻⁴ – so viel wie die Luft (neu; ich hatte das unterschätzt) |
| Radonschicht am Meeresgrund, je 10 m | 2,6·10⁻⁴ |
| An der Oberfläche zusammen | ~1,9·10⁻³ |
| Mit realistischem Ausgasen (50 %) | **~3,9·10⁻³** |

**Weg A – Radon aus Uran:**

| Alter | Uran zu Beginn | Wärme heute: nur U-238 / mit U-235 / mit Thorium |
|---|---|---|
| 1 Mrd a | 2,9 % | 114 / 332 / 534 W/m² |
| 3 Mrd a | 1,1 % | 32 / 44 / 115 W/m² |
| 4,5 Mrd a | 0,8 % | 19 / 21 / 70 W/m² |
| 10 Mrd a | 0,5 % | 5 / 5 / 29 W/m² |

- Erde 0,09 W/m², Io ~2,5. **Der Planet ist innen geschmolzen**, die feste Kruste ≤ 1–2 km, Wärme geht wie auf Io über Vulkane hinaus (Oberfläche erneuert sich mit ~0,3 m/a).
- **Frische Lava frisst den Sauerstoff:** ~3 000× schneller als das Entweichen, O₂ hielte ~100 a. Mit Weg A gibt es keine O₂-Zeit.
- Anreicherung des Urans: **10⁵–10⁶** gegenüber normalem Gestein. Kein bekannter Vorgang schafft das für einen ganzen Planeten.
- Strahlung: Da die Kette bei Radon endet, fehlen die starken Gammastrahler – ohne Thorium bei 4,5 Mrd a nur ~10× Erd-Hintergrund; mit Thorium oder bei 1 Mrd a ~600× (Erzkörper-Niveau).
- Helium (4 je Radon) entweicht problemlos (Anteil < 0,05 %).

**Weg B – Radon schon in der Urwolke:**
- Ist Rn-222 überall stabil, hat die Galaxis vor der Geburt des Systems etwa so viel Radon wie Uran angesammelt (Rn/U ≈ 0,8, Bereich 0,3–2): ~8·10⁻¹¹ der Masse der Urwolke.
- Nötig ist eine **Anreicherung um ~2·10⁵** gegenüber dem Gestein – das Radon aus ~47 Erdmassen Nebelgas für einen Planeten von 10⁻⁶ Erdmassen.
- **Einfangen geht nicht:** Der Bondi-Radius (27 km) ist kleiner als der Planet; Radon friert zwar unter ~47 K auf Staub aus, folgt dann aber nur dem Eis im normalen Verhältnis. Kometen bräuchten 10⁵ Planetenmassen.

**Urteil der Prüfung:** Beide Wege sind **dieselbe Anomalie** (Anreicherung ~10⁵–10⁶). Weg A verschiebt sie nur vom Radon ins Uran – und bringt Schmelze, Strahlung und einen O₂-Fresser mit. Ehrliche Auswege für die Welt: (1) eine Anomalie „Radon in großer Menge von Anfang an“, oder (2) die Sterne dieses Universums erzeugen ~10⁵× mehr schwere Elemente. Bei (2) bleibt aber neben dem Radon Uran übrig (Rn/U ~1): Für Erdwärme ≤ ~0,25 W/m² dürfte der Planet höchstens ~55 ppm U-238 haben, also Rn/U ≳ 70 – das verlangte ~6 Halbwertszeiten (~27 Mrd a) Zerfall im All oder eine Trennung von Radon und Uran (eigene Rechnung, Stufe C).

**Sauerstoff (blind bestätigt):** Der Wasserverbrauch hängt nur an der Dauer der O₂-Zeit, nicht am Systemalter. Bei 63,5 km: 2,7 km (mit Kohlenstoff-Begraben) bis 5,4 km (Wasserstoff entweicht) je 1 Mrd a O₂-Zeit. **Neu:** Ist die Exobase kälter als ~180–200 K, drosselt die Obergrenze schon bei 63,5 km – dann nur 0,1–1 km je 1 Mrd a.

**Nebenbefunde (eng, für Spiel und Karte):**
- **Der Druck hängt am Tiefenwasser:** ±1 K → ±2,5 % Druck. Das Festlegen braucht ein durchmischtes Meer (ein ruhendes gäbe nur ~0,55 bar). Aufquellendes Tiefenwasser gast an der warmen Oberfläche Radon aus – ein **Radon-Kreislauf** wie der Wasserkreislauf.
- **Höhe ist hart:** Radonwolken ab ~100–300 m, **Wasser friert schon ab ~150–200 m Höhe**, Gelände in 1 km Höhe hat ~240 K, Radonschnee über ~2 km. Skalenhöhe 1,1 km – das beißt sich mit km-hohen Bergen auf der Karte.
- 288 K braucht kein Treibhaus (Albedo 0,3) – aber es gibt auch keinen Wärmepuffer.

**Prüfstufe B** (Anreicherung, Wärme, Einfang blind gerechnet; Literatur aus dem Gedächtnis).

### 5.12 Die Sonne bei G = 100× – und die Geschichte des Radons in der Galaxis – 11. Dezember 2026

**Eigene Rechnung** (Homologie-Skalierung, Stufe C), dann **blind geprüft** mit einem eigenen kleinen Sternmodell (pp+CNO, Kramers + Elektronenstreuung + H⁻, Konvektion, Entartung).

**1. Die Sonne kann ein gewöhnlicher Fusionsstern sein.** Alle Massenskalen (Mindestmasse für Wasserstoffbrennen, Chandrasekhar) wandern mit G^−³ᐟ²: bei G = 100× ist die Mindestmasse ~0,8–1·10⁻⁴ M☉ (25–35 Erdmassen), die Chandrasekhar-Masse ~1,5·10⁻³ M☉ (eine Jupitermasse). Meine Skalierung fand Sterne von 4–6·10²⁶ kg; die blinde Rechnung engt ein:

| Masse | Radius | T_eff | Lebensdauer | Abstand | Jahr | Hill | Flut | gebunden nach |
|---|---|---|---|---|---|---|---|---|
| 3·10⁻⁴ M☉ | 0,037 R☉ | 3 400–4 200 K | 6–50 Mrd a | 0,010–0,013 AU | 2–3 d | 35–46 R | 0,2–0,5 m | 10⁴–10⁷ a |
| **3,5·10⁻⁴ M☉ (7·10²⁶ kg)** | 0,039 R☉ | 3 750–4 700 K | 4–36 Mrd a | 0,013–0,017 AU | 2,8–4,2 d | 43–56 R | 0,1–0,3 m | 10⁴–10⁷ a |
| **4·10⁻⁴ M☉ (8·10²⁶ kg)** | 0,041 R☉ | 4 400–5 500 K | 2–19 Mrd a | 0,019–0,025 AU | 4,7–7 d | 60–78 R | 0,04–0,1 m | 10⁵–10⁸ a |
| 5·10⁻⁴ M☉ | 0,044 R☉ | 6 500 K | 0,9–4 Mrd a | 0,044 AU | 15 d | 131 R | 0,01 m | 10⁷–10⁹ a |

- **Fenster: 3,5–4,5·10⁻⁴ M☉** – darunter ist der Hill-Radius zu klein, darüber lebt der Stern zu kurz und wird heiß (UV-reich). Ein K-Zwerg-artiger Stern, ~70–130 Sternradien entfernt.
- **Überraschung:** Kleine Sterne sind bei G = 100× **heiß**, keine roten Zwerge. *(Korrektur 5.17 Punkt 4: Sie sind nicht radiativ, sondern sonnenartig mit Konvektionshülle und Korona – G/K-artig.)* Meine Skalierung (fest wie M-Zwerge) war dort zu einfach; die Größenordnung stimmte (Faktor ~1,5–2 in der Masse).
- **Die Sonnen-Anomalie entfällt:** Die Sonne braucht keine rätselhafte Energiequelle mehr (13.2 überholt).

**2. Aber: Grünhafen wird gebunden.** Bei 3–7 Tagen Jahr dreht sich der Planet in 10⁴–10⁸ a synchron (ein Tag = ein Jahr), außer Q/k₂ ≳ 10⁶. Offen für Frage 61: Hält die dichte Luft (thermische Flut, wie bei der Venus) eine eigene Drehung?

**3. „UV-arm“ gilt nur für die Fotosphäre.** Das nahe UV ist 10–100× schwächer als bei der Sonne. Röntgen und EUV aus der Korona aber nie: ruhig L_X/L_bol ~10⁻⁶–10⁻⁵ → XUV ~2·10⁻³–2·10⁻² W/m² (heute Erde ~4,6·10⁻³); aktive Phase ~0,1–1 Mrd a. **Das widerspricht der Setzung „Stern bleibt UV-arm“** und trifft Sauerstoff (nicht-thermischer Verlust, 5.8) und die Oberschicht (5.6). Für einen wirklich XUV-armen Stern braucht es eine Begründung (z. B. eine schwache Korona).

**4. Die Zerfallssonne trägt nicht.** Mit Thorium oder U-238 bräuchte sie für Hill 40–60 R das 13- bis 500-fache der Chandrasekhar-Masse (sie bräche zusammen). Nur reines U-235 passt in die Masse – heiß, UV-reich, in 1 Mrd a halbiert, und weit überkritisch für Kernspaltung.

**5. Radon aus einer Galaxis mit ~10⁵× mehr schweren Elementen:**
- **Radon gibt es dann genug** (Rn/Gestein ≈ 0,4–0,6 %, genau der Bedarf). Neu: Mit stabilem Rn-222 enden auch alle Kerne der Massen 226, 230, 234 binnen ~1 Mio a als Radon.
- **Das Problem ist Thorium:** Rn/Th bleibt im All ≤ ~5 (Thorium lebt 20 Mrd a). Für ≤ 0,1–0,3 W/m² braucht der Planet Rn/Th ≥ 40–120 – **Radon muss gegenüber U+Th ~10–300× angereichert sein** (typisch ~100×).
- **Radon-Schneegrenze:** Radon friert bei 55–60 K aus, ~13× weiter draußen als Grünhafens Bahn. Kalter-Finger-Anreicherung bringt 2–10×, nicht 100×. Und Radon-Eis kommt mit Wassereis: Der Planet bekäme 6–40 % Wasser – passt schlecht zur Erddichte.
- **Nebenwirkungen:** 10⁵× r-Prozess heißt, Platin, Gold, Barium, seltene Erden, Tellur, Iod sind so häufig wie Eisen und Silizium. **Und Xenon wäre ~30× häufiger als Radon** – Edelgas-Lüfte würden Xenon-Lüfte, außer der Planet bildet sich aus Eis zwischen der Radon- und der Xenon-Linie (57 und 45 K).

**Urteil:** Die Sonne ist gelöst – ein normaler, K-artiger Stern von ~3,5–4,5·10⁻⁴ M☉, mit zwei neuen Folgen (gebundener Planet, XUV wie die Sonne). Das Radon bleibt eng: Der Weg über die Galaxis liefert genug Radon, aber zu viel Thorium und Xenon und braucht eine Trennung um ~100×, die kein bekannter Vorgang schafft. **Prüfstufe B** (blind mit eigenem Sternmodell; Hüllenphysik unter 5 000 K ±2× in L).

### 5.13 Xenon gegen Radon bei 63,5 km – 11. Dezember 2026

**Eigene Schätzung** (Plan Frage 63: Xe hält bis ~230 K Oberschicht, Rn bis ~390 K; Xe-Wolken ab ~1,5 km; Hydrat-Gefahr), dann **blind geprüft** (CoolProp für Xe, Peng-Robinson für Rn, eigenes 1-D-Modell der Oberschicht mit XUV-Heizung, Wärmeleitung und CO₂-Kühlung; Modell grob, Temperaturen ×1,3–1,5).

**1. Halten des Hauptgases** (≤ 10 % Verlust in 3 Mrd a): **Xe bis ~247 K** Exobase (±30 K), **Rn bis ~513 K** (±50 K). Meine Schwellen lagen darunter (vorsichtiger), die Reihenfolge stimmt.

| Oberschicht bei XUV 2·10⁻³ / 6·10⁻³ / 2·10⁻² W/m² | Xe | Rn |
|---|---|---|
| ohne CO₂ (nur 1 % O₂) | fliegt weg | fliegt weg |
| mit 1–5 % CO₂, leichte Gase oben angereichert | 234 K / 312 K / fliegt weg | 211 K / 232 K / ~310 K |
| aktive Phase des Sterns (≥ 6·10⁻² W/m²) | in Mio a fort | knapp bis fort |

- **Ohne CO₂ als Kühler hält keine der beiden Lüfte** – O₂ und Edelgase strahlen nicht. CO₂ muss dauernd nachgeliefert werden (etwa irdischer Vulkan-Ausstoß je Fläche), denn es entweicht auch.
- **Xenon hält nur bei einem ruhigen Stern** (XUV ≲ 3·10⁻³ W/m², also am unteren Ende eines ruhigen K-Sterns), Radon bis ~2·10⁻² W/m².
- **Die Luft muss nach der aktiven Phase des Sterns entstanden oder geliefert sein.**
- Nicht-thermisch: Heiße O-Atome können Xe herausschlagen (bis 1,36 eV > 0,85 eV Bindung), Rn nicht. Radon bildet eine dichte, langlebige Rn⁺-Ionosphäre.

**2. Druck: Hydrat zieht beide unter 10 bar.** Xe- und Rn-Hydrat sind schwerer als Meerwasser und bei 10 bar schon im Oberflächenwasser stabil. Sie wachsen am Meeresgrund, bis der Luftdruck dem Zerfallsdruck beim Tiefenwasser entspricht:

| | 275 K | 280 K | 285 K | 10 bar halten braucht Tiefenwasser von |
|---|---|---|---|---|
| Xe-Hydrat | 1,4–1,8 bar | 2,0–3,2 bar | 3,0–5,3 bar | 291–301 K |
| Rn-Hydrat (Schätzung ×3) | 0,1–1,2 bar | 0,2–2,1 bar | 0,3–3,6 bar | 295–330 K |

- **Der Radonsee am Meeresgrund legt den Druck nicht fest** – das Hydrat bildet sich vorher und deckelt ihn. Die Entscheidung „10 bar über eine Radonschicht“ (Frage 62) trägt so nicht.
- Dauer ~10 Tsd. a (Umwälzungen des Meeres). Im Meer gelöst: Xe 12–16 %, Rn 44–62 % der Luft.

**3. Wetter (10 bar, 288 K):**

| | Xe | Rn |
|---|---|---|
| Dichte, Schall, Skalenhöhe | 58 kg/m³, 170 m/s, 1,75 km | 107 kg/m³, ~128 m/s, 0,95 km |
| trocken | 65 K/km | 123 K/km |
| Wolken aus dem Hauptgas ab | 1,57 km (190 K) | **80 m** |
| Hauptgas kondensiert am Boden unter | **219 K** | **282 K** – Pole und Nachtseite regnen Radon |
| Wasser friert ab | ~230 m | ~200 m |

**Neu und eng:** Grünhafen ist wohl gebunden (5.12). Für Radon wäre die Nachtseite eine Kältefalle, die die Luft ausfrieren lässt; für Xenon erst unter 219 K.

**4. Atmen:** Xe halb so dicht wie Rn, Atemarbeit ~1,8× kleiner; O₂ diffundiert etwas schneller. 10 kPa O₂ reichen in beiden (Untergrenze 5–7 kPa für Vogellungen). Beide betäuben irdisches Leben stark (Xe ~15×, Rn ~50–100× über der Schwelle) – die Aliens müssen dagegen gebaut sein.

**5. O₂-Verlust** (Schwere am Mischungsrand): Xe 0,5–0,9 km Wasser je Mrd a, Rn 1,1–2,3 km (bei Bodenschwere ×1,6–2,6 – passt zu 5.9/5.11). O₂ hält 0,1–0,5 Mio a.

**6. Herkunft:** Nötig Xe 1,0·10⁻³, Rn 1,4·10⁻³ der Planetenmasse. Xenon kommt als Eis von außen (friert bei 44–59 K, Clathrat bis ~70–90 K) – mit 10⁵× r-Prozess müsste der Planet nur ~0,6 % seines Anteils fangen, das ist plausibel. **Aber 10⁵× bringt ~18 W/m² aus Thorium und Uran.** Ausweg: ein r-Prozess, der nur den Gipfel bei A ≈ 130 (Xe, Te, I) ~100× stärker hebt als die Aktinide – physikalisch erlaubt. **Radon sitzt im Aktinidenbereich** und kommt immer mit Thorium; seine Herkunft ist viel schwerer.

**Urteil der Prüfung:** Radon hält sich besser gegen Entweichen, Xenon ist in der Herkunft viel glaubhafter, macht milderes Wetter und friert auf der Nachtseite nicht aus. **Beide brauchen** 1–5 % CO₂ als Kühler, eine Luft, die nach der aktiven Phase des Sterns kommt, und **halten keine 10 bar** gegen das Hydrat (Xe ~1,4–5 bar, Rn ~0,1–3,6 bar), außer das Tiefenwasser ist sehr warm. **Prüfstufe B** (Oberschicht-Modell grob, Hydratkurven aus dem Gedächtnis verankert).

### 5.14 3:2-Resonanz bei 63,5 km (P2, Frage 61) – 11. Dezember 2026

**Eigene Überschlagsrechnung, Stufe C, noch nicht blind geprüft.** Sternfenster aus 5.12: 3,5·10⁻⁴ M☉ bei 0,015 AU (Jahr 3,6 d) und 4·10⁻⁴ M☉ bei 0,022 AU (Jahr 6,0 d). Fels k₂ ≈ 0,011 (μ = 50 GPa), Q 10–100.

| | Jahr 3,6 d | Jahr 6,0 d |
|---|---|---|
| Sterntag / Sonnentag in 3:2 | 2,4 d / **7,2 d** | 4,0 d / **11,9 d** |
| Gleichgewichtsflut | 0,13 m | 0,05 m |
| Felsflut: Moment, Leistung (Q 10 / 100) | 4·10¹⁰ / 4·10⁹ N·m; 4·10⁵ / 4·10⁴ W | 6·10⁹ / 6·10⁸ N·m; 3·10⁴ / 3·10³ W |
| Meeresflut (1–3 km tief, weit unter Resonanz) | ≤ 0,05 W | ≤ 10⁻³ W |
| thermische Flut der 10-bar-Luft (grob, δp ≈ gF/(c_pTσ)) | ~10¹²–4·10¹² N·m | ~5·10¹¹–3·10¹² N·m |
| nötiges (B−A)/C zum Halten bei e = 0,1 | ~10⁻⁶ (Luft), ~10⁻⁸ (Fels) | ebenso |
| e-Dämpfung, Bahnzerfall | 10¹³–10¹⁵ a | 10¹⁴–10¹⁶ a |

- **Halten ist leicht.** Gleiche Schwere und Festigkeit wie die Erde erlauben gleich hohe Berge, relativ zu R aber 100× höher: (B−A)/C ≈ 10⁻⁴–10⁻³ (Erde 2·10⁻⁵). Das ist 100–1 000× mehr als nötig, auch gegen die thermische Flut.
- **Die Energie ist kein Problem mehr** (am alten Maßstab der Grund für das Scheitern, 5.3). Die Leistung liegt bei 10³–4·10⁵ W, die Radiogenwärme des Planeten bei ~3–5·10⁷ W (erdähnlich je kg; meine erste Angabe 10⁹ W war falsch, sie rechnete mit irdischer Wärme je Fläche). Eine Exzentrizität aus der Entstehung hält ~10⁴-mal länger als das System alt ist. Es braucht keine Resonanz mit Nachbarplaneten, die e nachpumpt.
- **Offen bleibt das Einfangen.** Ob der Planet beim Abbremsen in 3:2 hängen bleibt, ist Zufall der Geschichte. Merkur: ~7 % (viskose Flut) bis ~55 % (mit chaotischem e und Kern-Mantel-Reibung). Bei e ≈ 0,2 und großem (B−A)/C kann er auch schon in 2:1 oder 5:2 hängen bleiben. **Für den Weltenbau reicht eine Setzung zur Geschichte; die Physik verbietet 3:2 nicht.**
- **Klima in 3:2:** Jeder Ort hat 3,6–6 d Tag und ebenso lange Nacht. Bei 10 bar kühlt die Nacht kaum aus (Strahlungszeit der Luft ≫ Tage). Die Einstrahlung schwankt im Jahr 1,5× (e = 0,1) oder 2,25× (e = 0,2). Wie bei Merkur gibt es zwei „heiße Längengrade“, die im Perihel zur Sonne zeigen. **Das nimmt der Nachtseite die Kältefalle:** Radon (kondensiert unter 282 K) wird damit wieder denkbar.
- **Neue, offene Spur:** Die thermische Flut ist 10–1 000× stärker als die Felsflut. Rechnet man nur diese beiden, läge das Gleichgewicht weit weg von jeder Bindung (Sonnentag ~0,1–9 h, Venus-artig). Dann kehren aber Meeresflut und Schwereflut der Luft zurück; beim schnellen Tag kommt die Meeresresonanz in den Bereich von 15 m bis 16 km Tiefe. Genau das ließ am alten Maßstab die Drehung scheitern (5.2, 5.4). Die Formel für δp ist bei schnellem Tag zu grob, deshalb **nicht als Ergebnis zu werten**. Eine eigene Drehung ohne Bindung ist damit **wieder offen**, nicht belegt.

**Urteil (Stufe C):** 3:2 ist bei 63,5 km physikalisch tragbar, energetisch billig und auf Dauer stabil. Es hängt nur an einer Setzung zur Geschichte (Einfangen, e ≈ 0,1–0,2). Blind zu prüfen (P = 25): Halten, Leistung, e-Lebensdauer, Einfangwahrscheinlichkeit, thermische Flut gegen Fels, Meer und Schwereflut der Luft.

**Blind geprüft** (eigenes Skript des Prüfers, nur Eingangsdaten; thermische Flut am Venus-Fall geprüft, dort 3–10× zu hoch, also ±10×):

| | eigene Rechnung | Prüfung |
|---|---|---|
| Felsflut-Moment | 6·10⁸–4·10¹⁰ N·m | 4·10⁸–4·10¹⁰ N·m |
| thermische Flut bei 3:2 | 5·10¹¹–4·10¹² N·m | 2·10¹¹–3,5·10¹² N·m (δp 50–1 000 Pa) |
| Schwereflut der Luft / Meer | – / vernachlässigbar | 10⁹–10¹⁰ N·m / vernachlässigbar |
| nötiges (B−A)/C (3:2, e 0,05/0,1/0,2) | ~10⁻⁶ bei e 0,1 | ≲ 4·10⁻⁶ / 2·10⁻⁶ / 10⁻⁶ |
| plausibles (B−A)/C | 10⁻⁴–10⁻³ | 10⁻⁴–10⁻³ (Merkur 1,2·10⁻⁴, Mond 2,3·10⁻⁴) |
| Gezeitenwärme in 3:2 / Radiogenwärme | 10³–4·10⁵ W | 10³–10⁵ W / 3·10⁷ W (6·10⁻⁴ W/m²) |
| e-Dämpfung | 10¹³–10¹⁶ a | 10¹⁴–10¹⁶ a |

- **Halten und Energie bestätigt** (hohe Sicherheit): Spielraum 2–3 Größenordnungen, keine e-Pumpe nötig. Die thermische Flut wird nicht im Fels verheizt, sie geht über die Resonanz in die Bahn (Wirkung erst in ~10¹³ a).
- **Neu und eng: Mit der 10-bar-Luft bremst der Planet gar nicht ab** – die thermische Flut ist bei jeder langsameren Drehung stärker als die Felsflut. Das Einfangen in 3:2 muss also **vor der dichten Luft** geschehen (ohne Luft: Abbremsen in 10⁷–10⁸ a). **Das passt zu 5.13:** Die Luft muss ohnehin nach der aktiven Phase des Sterns kommen.
- **Einfangen** (mittlere bis geringe Sicherheit): Die große Unwucht fängt den Planeten in der ersten starken Resonanz: bei e ≥ 0,15 eher 5:2 oder 2:1, bei e ≈ 0,1 2:1 oder 3:2, bei e ≈ 0,05 3:2 oder 1:1. Grobe Chance für 3:2 bei e = 0,1: **20–50 %**. Also eine Setzung, keine Vorhersage.
- **Freie Drehung ohne Resonanz:** Ein Gleichgewicht gibt es, aber **schnell, nicht Venus-artig langsam**. Auf dem Weg dorthin trifft die Flut die Eigenschwingungen (Lamb-Welle der Xe-Luft ~15 min, Meer 1 000–7 000 s); dort bleibt die Drehung vermutlich hängen. Sonnentag **~0,5–4 h**, vor- oder rückläufig (wie der vermutete „21-h-Tag“ der Präkambrium-Erde). Sicherheit mittel, Tageslänge unsicher. Damit wird Frage 61 (eigene schnelle Drehung) wieder möglich – **neu zu rechnen**, eng.
- **Klima in 3:2:** bestätigt (Tag und Nacht je 3,5–7 d, Luft fast gleich warm, Land 5–20 K Schwankung, Meer kaum). **Xenon:** kein Ausfrieren am Boden; flüssige Xenonwolken und -regen in ~2 km (185 K, 2,8 bar) – passt zu 5.13/5.15. **Radon:** Nebel und Regen schon ab ~0,4 km, Kondensation am Boden der Pole und auf kaltem Nachtland. Der Prüfer nennt den Zerfall von Rn-222 (3,8 d) tödlich – im Spiel ist Radon aber als stabil gesetzt (die Anomalie, Frage 63); ohne diese Setzung gälte es.
- **Zusammen mit 5.15:** In 3:2 wird das Klima eher zu heiß (erwartete Albedo 0,35–0,55); tragbar nur mit 0,01–0,3 % CO₂ oder sehr wolkig.

**Urteil:** 3:2 ist **tragbar und bestätigt (Prüfstufe B)**: hält, kostet nichts, e bleibt. Bedingungen: Einfangen vor der dichten Luft (Setzung zur Geschichte, Chance ~20–50 %) und wenig CO₂ fürs Klima. **Neu offen:** eine schnelle eigene Drehung (0,5–4 h), festgehalten an einer Eigenschwingung von Luft oder Meer.

### 5.15 Warmes Tiefenwasser unter 10 bar Xenon (Frage 63) – 11. Dezember 2026

**Eigene Einschätzung** (Stufe C, nicht gerechnet): Oberfläche ~310–340 K, die Albedo regelt; Vorbild Kreidezeit (Bodenwasser 17–25 °C), salziges Meer verschiebt die Hydratgrenze. Dann **blind geprüft**. Der Prüfer nutzte eine eigene spektrale Strahlungs-Konvektions-Säule (an der Erde geeicht: OLR 263 W/m², 2×CO₂ 4,7 W/m²), CoolProp für Xe und Wasser und eine Hydratkurve nach Clausius-Clapeyron. Die Säule ist über ~330 K unzuverlässig, die Werte haben ±15–30 K.

**1. Die Gefahr ist zu heiß, nicht das Hydrat.** Einstrahlung im Mittel 550 W/m² (1,6× Erde). Ab einer Albedo unter **~0,49** geht das Treibhaus durch (Wasser-Runaway, Grenze ~282 W/m² absorbiert). 10 bar Xe streuen schon allein 0,25–0,34 zurück; Wolken müssen +0,25–0,4 dazugeben.

| Albedo | 1 % CO₂ | 3 % CO₂ | 5 % CO₂ |
|---|---|---|---|
| 0,50 | 353 K (Runaway-Rand) | 361 K | 364 K |
| 0,55 | 342 K | 352 K | 355 K |
| 0,60 | 326 K | 339 K | 344 K |
| 0,65 | 302 K | 319 K | 326 K |
| 0,70 | 275 K | 287 K | 294 K |

- Bei 10 bar wirkt schon wenig CO₂ stark (Albedo 0,55: 100 ppm → 294 K, 0,1 % → 317 K). Wasserdampf verstärkt kaum (steiler Gradient, Verdünnung).
- Größte Unsicherheit: die Stratosphäre (Tropopause schon bei 2–3,6 bar). Sie kann nicht viel unter ~185–195 K liegen, sonst kondensiert Xenon dort.

**2. Wärmetransport:** Säule 27–40 d Strahlungszeit, Wellen umrunden den Planeten in ~0,6 h. **Beide Drehzustände sind dynamisch „langsam“** (Rossby-Radius 1 200–4 100 km ≫ R). Freie Troposphäre nahezu ausgeglichen (< 1 K). Gebunden: Meer Tag–Nacht 3–12 K, kältestes Meer am Gegenpunkt bei T_mittel − 5–12 K. In 3:2: Tagesgang < 1 K, Pol–Äquator 2–6 K.

**3. Tiefenwasser ≈ kältestes absinkendes Oberflächenwasser.** Warmes salziges Bodenwasser (Brass-Weg) braucht nur +2–14 g/kg Salz (Rotes Meer genügt), **aber** das Meer (1,06·10¹⁴ m³) auf einem kleinen Planeten zu füllen, braucht Verdunstungsbecken auf **4–30 % der Fläche**.

**4. Salz und Hydrat:** Hydratgrenze bei 10 bar Xe, Süßwasser **294,5 K (290–299)**, passt zu 5.13. Salz senkt sie: Meerwasser −1,4 K, 10 % −4,4 K, 20 % −11 K, gesättigt −18 K. Hydrat (1,8 g/cm³) sinkt. Kreidezeit-Bodenwasser mit normalem Salz liegt **genau auf der Grenze**; sicher wird es erst mit 100–200 g/kg Sole oder ≥ 296–300 K.

**5. Neu und eng:**
- **Die Kältefalle ist die kälteste nasse Oberfläche, nicht nur das Tiefenwasser.** Nachtseite (gebunden) oder Pole (3:2) müssen über ~293–295 K bleiben, sonst zieht sinkendes Hydrat das Xenon aus der Luft.
- **Hydratgletscher:** Schnee und Regen werden über ~0,1–1,8 km Höhe zu Hydrat; Hochland wird zur Senke für Xe und Wasser. Gefrierhöhe 0,3–1,6 km.
- **Xenonwolken an der Tropopause** (180–195 K bei 2–4 bar) bei kühlen, hellen Lösungen; „Xenon ist passiv“ gilt dort nicht.
- **CO₂ ist auf einem 63,5-km-Körper kaum zu halten:** Verwitterung zieht es in 10⁴–10⁵ a ab; 1–5 % zu halten bräuchte 5–50× irdischen Vulkanausstoß je Fläche.
- **Widerspruch zu 5.13:** Dort brauchte die Oberschicht 1–5 % CO₂ als Kühler, hier sind 1–5 % unten ein sehr starkes Treibhaus (kühles Klima nur mit Albedo 0,62–0,72); 0,01–1 % wäre fürs Klima leichter. Zu klären, wie wenig CO₂ die Oberschicht noch kühlt.
- Entweichen: CO₂ und O₂ halten nur bei Exobase ~100–150 K (Fluchtgeschwindigkeit 1,12 km/s), passt zur Sorge aus 5.8/5.13.

**Urteil der Prüfung:** Gebunden geht es in einem schmalen Fenster: 1 % CO₂ bei Albedo ~0,57–0,65 (oder 3–5 % bei 0,62–0,68), Mittel ~305–335 K, kältestes Meer ≥ 295 K, Tiefenwasser hydratfrei auch bei normalem Salz. In 3:2 landet die erwartete Albedo (0,35–0,55) im Runaway oder über 340 K; tragbar nur mit 0,01–0,3 % CO₂ bei Albedo 0,5–0,6 oder sehr wolkig. Der salzige Kreidezeit-Weg zählt nur bei ~300–310 K Mittel. **Meine Einschätzung (310–340 K, Albedo als Regler) stimmt**; neu sind die Runaway-Grenze, die Kältefalle an der kältesten Oberfläche, die Hydratgletscher und die CO₂-Spannung. **Prüfstufe B.**

### 5.16 Der CO₂-Widerspruch – und ein größerer Bahnabstand (Frage 63) – 11. Dezember 2026

**Frage:** 5.13 verlangte 1–5 % CO₂ als Kühler der Oberschicht, 5.15 nennt 1–5 % unten ein zu starkes Treibhaus. **Frage des Spielers:** Kann der Planet nicht einfach weiter draußen und damit kühler sein?

**Eigene Rechnung, Stufe C, nicht blind geprüft.** Oben: das 1-D-Modell der Oberschicht aus der Prüfung 5.13, nachgerechnet für weniger CO₂. Unten: Interpolation der Tabelle aus 5.15 (Bezug S/4 = 550 W/m²). Mit dem Abstand a fallen Einstrahlung und XUV beide ∝ a⁻².

**1. Oben: Die Oberschicht braucht viel weniger CO₂ als gedacht.** Exobase-Temperatur der Xe-Luft (hält bis ~247 K ± 30 K):

| CO₂ \ XUV (W/m²) | 5·10⁻⁴ | 10⁻³ | 2·10⁻³ | 4·10⁻³ | 8·10⁻³ |
|---|---|---|---|---|---|
| 0,01 % | 289 K | fort | fort | fort | fort |
| 0,03 % | 249 K | 303 K | fort | fort | fort |
| 0,1 % | 223 K | **247 K** | 298 K | fort | fort |
| 0,3 % | 212 K | 224 K | **249 K** | 305 K | fort |
| 1–3 % | 208 K | 217 K | 234 K | 270 K | 360–370 K |

- Weil sich CO₂ über der Mischungsgrenze gegenüber Xenon anreichert, bringen **mehr als ~0,3–1 % oben kaum noch etwas**. Die Grenze setzt das **XUV des Sterns**: ≲ 1·10⁻³ W/m² bei 0,1 % CO₂, ≲ 2–2,5·10⁻³ bei ≥ 0,3 %.
- **Der Widerspruch löst sich größtenteils auf.** Oben genügen ~0,3–1 %; unten sind 0,1–1 % bei Albedo 0,55–0,65 tragbar (5.15). Die „1–5 %“ aus 5.13 waren eine Spanne, keine Untergrenze.

**2. Weiter draußen: ja, aber nur ein Stück.** Ziel ist ein warmes Klima, nicht ein kühles: Die kälteste nasse Oberfläche muss über ~293–295 K bleiben, sonst zieht Hydrat das Xenon aus der Luft (5.15). Das Mittel liegt also bei ~305–320 K. Um wie viel darf a wachsen (gegenüber dem Bezug aus 5.15), damit dieses Ziel bleibt?

| T_mittel 310 K | Albedo 0,45 | 0,50 | 0,55 | 0,60 |
|---|---|---|---|---|
| 1 % CO₂ | a ×1,23 | ×1,17 | ×1,11 | ×1,05 |
| 3 % CO₂ | ×1,28 | ×1,22 | ×1,16 | ×1,09 |
| 5 % CO₂ | ×1,30 | ×1,24 | ×1,18 | ×1,11 |

- Weiter draußen erlaubt **mehr CO₂ bei dunklerem Himmel**. Damit ist auch der 3:2-Zustand (erwartete Albedo 0,45–0,55, in 5.15 zu heiß) wieder tragbar.
- Das XUV fällt dabei nur um das **1,2- bis 1,7-fache**. Ein ruhiger K-Stern hat 2·10⁻³–2·10⁻² W/m² am Bezugsabstand (5.12). **Der Abstand hilft, ersetzt aber nicht den ruhigen Stern**: Es braucht weiterhin das untere Ende (≲ 3–4·10⁻³ W/m² vor dem Verschieben).
- Viel weiter (×1,4 und mehr) geht nicht: Selbst 5 % CO₂ halten das Meer dann nicht über der Hydratgrenze. Mehr als ~10 % CO₂ wäre eine andere Luft.
- Nebenfolgen bei ×1,1–1,3: Das Jahr wird 1,15- bis 1,5-mal länger, die Bindungszeit 2- bis 5-mal länger, der Hill-Radius größer (gut). 3:2 hält weiterhin leicht (Halten ∝ n², Flut ∝ a⁻⁶).

**3. Was bleibt eng:**
- **Das XUV des Sterns** ist jetzt der Engpass der Oberschicht (≲ 2·10⁻³ W/m² am Planeten), nicht das CO₂.
- **CO₂-Nachschub:** Die Verwitterung zieht es in 10⁴–10⁵ a ab (5.15). Mit 0,3–1 % statt 1–5 % braucht es 3–10× weniger Nachschub; auf einem 63,5-km-Körper bleibt das dennoch schwer.
- Das Modell der Oberschicht ist grob (Temperaturen ×1,3–1,5), die Tabelle für unten ±15–30 K.

**Urteil (Stufe C):** Mit **~0,3–1 % CO₂** passen oben und unten zusammen. Der Abstand ist ein Regler um ±20–30 %: weiter draußen bei dunklerem Himmel und mehr CO₂, weiter innen bei hellem Himmel und wenig CO₂. **Kühler als ~305 K im Mittel darf der Planet nicht werden** (Hydrat). Der eigentliche Engpass ist ein sehr ruhiger Stern.

**Blind geprüft – widerspricht in wichtigen Punkten.** Der Prüfer baute eigene Modelle: eine kugelförmige Oberschicht, an der Erde geeicht (Erde 900–1 100 K nur mit Heizwirkung η ≈ 0,5; mein Modell nahm 0,2), dazu CO₂-Kühlung außerhalb des Gleichgewichts, und ein Band-Strahlungsmodell unten (Erde: OLR 265 W/m², 2×CO₂ 3,7 W/m²).

| | eigene Rechnung | Prüfung |
|---|---|---|
| kritische Exobase-Temperatur Xe | ~247 K | 280–305 K (isotherm 245 K) |
| höchstes XUV am Planeten, 0,3 % CO₂ | ~2·10⁻³ W/m² | **3·10⁻⁴** (CO₂-reiche Oberschicht 4·10⁻⁴) |
| höchstes XUV, 1 % / 5 % CO₂ | ~2,5·10⁻³ | 4·10⁻⁴ / 8·10⁻⁴ (CO₂-reich 7·10⁻⁴ / 4,5·10⁻³) |
| sättigt CO₂ oben über ~1 %? | ja | **nein**, schwacher Gewinn ∝ x^0,3 |
| CO₂ als Hebel unten (0,1 → 5 %) | +20–30 K (Tabelle 5.15) | **+9–15 K**; die Albedo dominiert (0,05 → 15–20 K) |
| Ziel 305–320 K am Bezugsabstand | Albedo 0,57–0,65 (1 %) | Albedo 0,52–0,56 |
| Abstand als Regler | ×1,1–1,3 | bei fester Albedo nur ±2,5 %; höchstens ×1,10–1,15 (bei Albedo 0,45); ×1,3 → ~270 K, Hydrat |

- **Meine Aussage „der Widerspruch löst sich“ ist widerlegt.** Oben braucht es **≳ 1–5 % CO₂ und** ein XUV von ≲ 0,3–1·10⁻³ W/m² am Planeten. Nur im günstigsten Fall (CO₂-reiche Oberschicht, 5 %) sind es bis ~5·10⁻³. Das gemeinsame Fenster ist eine schmale Ecke: 3–5 % CO₂, Albedo 0,45–0,50, a ×1,05–1,15, **ein Stern mit XUV/L ≲ 5·10⁻⁷**, rund 7× ruhiger als die heutige Sonne. Das schaffen nur die ruhigsten alten K-Zwerge.
- **Der Abstand ersetzt den ruhigen Stern nicht** (bestätigt, aber noch deutlicher): Er bringt 1,1–1,3×, nötig wären 2–20×.
- Wird die Oberschicht zu heiß, entweicht das Xenon hydrodynamisch. Der Sprung von ~300 K auf über 1 000 K geschieht innerhalb eines XUV-Faktors 2; danach ist die Luft in ~10 Mio a fort.
- **Ein gebundener Planet halbiert das erlaubte XUV** (Tagseite); 3:2 ist besser.

**Neu und sehr eng:**
- **CO₂ hält nur ~2·10⁵ a** (10⁵–10⁶), unabhängig vom Anteil: Es ist leichter als Xenon und entweicht nahe der Diffusionsgrenze. 1 % zu halten braucht ~2,4 kg/s, je Fläche etwa 2× irdischer Vulkanismus. Über 3 Mrd a wären das 3–4 km Karbonat – unmöglich.
- **Der Planet ist geologisch tot:** Wärmefluss 6·10⁻⁴ W/m², das Zentrum nur ~6 K wärmer als die Oberfläche. Es gibt keinen Vulkanismus, keine Ausgasung und keinen Karbonat-Silikat-Thermostat. Gezeitenwärme in 3:2: 10⁻⁸–10⁻⁵ W/m².
- **O₂ (1 %) hält 10⁴–10⁵ a** laut Bericht; aus seinem eigenen O-Fluss (1–4·10¹⁵ m⁻²s⁻¹ = 1,4–5,4 kg/s) folgen aber **0,7–3·10⁵ a** (passt zu 5.7/5.8/5.13). Dieser Wert gilt. Biologischer Ersatz vergräbt Kohlenstoff, also eine zweite CO₂-Senke gleicher Größe.
- **Nicht-thermisch:** Xe⁺ entsteht über der Exobase in der Größe des ganzen Verlustbudgets; ohne Magnetfeld reißt der Sternwind es mit. Holt er mehr als ~25 % davon ab, scheitert Xenon auch so. Heißer Sauerstoff kann Xe herausschlagen (bis 0,97 eV > 0,85 eV).
- Tiefenwasser: Ohne Erdwärme hat es die Temperatur des kältesten Oberflächenwassers; der Druck hebt die Hydratgrenze um 1–4 K. **Die kälteste nasse Oberfläche muss ≳ 295–298 K haben.**
- Nur Xenon (vielleicht Radon) überlebt Mrd a; N₂, Ar, Ne, CO, CH₄ nicht.

**Urteil der Prüfung (Prüfstufe B, mittlere Sicherheit, Zahlen ±2–3×):** Der eigentliche Engpass ist nicht mehr der CO₂-Anteil, sondern **die Zeit**. CO₂ und O₂ halten auf diesem Körper nur 10⁴–10⁶ a und brauchen eine Quelle, die ein geologisch toter Planet nicht hat. Dazu braucht es einen außergewöhnlich ruhigen Stern. Auswege, alle offen: (a) eine junge Luft (≤ 10⁵–10⁶ a, z. B. ein spätes Ereignis); (b) eine Weltsetzung für eine CO₂-Quelle; (c) Leben, das CO₂ und O₂ im Kreislauf hält, ohne Kohlenstoff zu vergraben (verlustfrei geht es nicht, denn das Entweichen bleibt); (d) eine andere Kühlung der Oberschicht; (e) ein größerer Planet (der Wärmefluss je Fläche wächst ∝ R, das Entweichen fällt).

**Nachtrag: Warum „geologisch tot“? (Frage des Spielers, eigene Überschlagsrechnung, Stufe C)** Der Befund folgt aus meiner Vorgabe an den Prüfer: erdähnliche Radioaktivität **je kg**. Bei gleicher Wärme je kg wächst der Wärmefluss je Fläche ∝ R, also bei 63,5 km nur ~8·10⁻⁴ W/m². Das ist keine Physik-Grenze. **Ausweg (f): mehr Radioaktivität im Gestein** – so hatten wir am alten Maßstab gerechnet (P1: 0,74 W/m² aus Uran).

| Wärmefluss | × Erde je kg | Zentrum (nur Wärmeleitung) |
|---|---|---|
| 0,05 W/m² | ~60× | +530 K |
| 0,1 W/m² | ~120× | +1 060 K |
| 0,15–0,2 W/m² | ~180–240× | +1 600–2 100 K, schmilzt teilweise |
| 0,3–0,5 W/m² | ~370–610× | ganz geschmolzen ohne Konvektion |

- Der Druck im Zentrum ist nur 1,7 GPa (wie 50 km tief in der Erde). Ab **~0,1–0,2 W/m²** schmilzt das Innere teilweise: Vulkanismus wie auf Mars oder Io (ohne Plattentektonik). **Zu viel ist schädlich:** Ab einigen W/m² frisst Lava den O₂ (5.11). Fenster etwa **0,1–0,5 W/m²**, also 120–600× irdische Radioaktivität je kg.
- **Passt zur Herkunft des Xenons (5.13):** Ein r-Prozess mit 10⁵× schweren Elementen gab ~18 W/m² aus Thorium und Uran; hebt er den Xenon-Gipfel ~100× stärker als die Aktinide, bleiben ~0,2–0,6 W/m² – genau das Fenster, ohne zusätzliche Annahme (Faktor 30–300 statt 100 gäbe 0,06–2 W/m²).
- **Nachschub:** 1 % CO₂ halten braucht 2,4 kg/s, je Fläche 2–3× irdischer Vulkanismus; der O₂-Ersatz kostet etwa gleich viel nochmal. Bei erdähnlichem Wärmefluss je Fläche ist das plausibel in der Größenordnung (Faktor ~3–5 offen).
- **Vorrat:** Über 1 Mrd a entweichen ~1,3 % der Planetenmasse als CO₂ (über 3 Mrd a ~4 %). Das verlangt kohlenstoffreiches Baumaterial wie kohlige Chondrite (CI: ~3,5 % C) – möglich, aber eine Festlegung. Kürzere Zeit mit dichter Luft (die Luft kommt ohnehin spät, 5.13) senkt den Bedarf.
- **Offen:** Konvektion statt Leitung (das Zentrum bleibt kühler, der Vulkanismus braucht dann mehr Wärme), Ausgasung je Wärme, reduzierende Vulkangase gegen O₂.

**Blind geprüft (Vulkanismus und Nachschub):**

| | eigene Rechnung | Prüfung |
|---|---|---|
| irdische Radioaktivität je kg | 7·10⁻¹² W/kg (Gesamtwärme) | 5·10⁻¹² W/kg (nur radiogen); also **170–860×** für 0,1–0,5 W/m² |
| Schmelzbeginn | ~0,1–0,2 W/m² | **0,10–0,13 W/m²** (trocken; mit Wasser 0,08–0,10) |
| Konvektion | nicht gerechnet | erst ab ~0,15–0,2 W/m² (der Körper ist zu klein); bei 0,5–1 W/m² Io-artige „Wärmeröhre“ durch Magmagänge |
| Magmaozean | ab einigen W/m² | **keiner bis 1 W/m²** (die Schmelze steigt auf) |
| Kohlenstoff | „~1,3 % als CO₂ je Mrd a“ | 0,35 % **C** je Mrd a bei 2,4 kg/s; mit O₂-Ersatz und Vulkan-Senken ~1,5 % je Mrd a; **1–2,5 % C (bis 4 %)** |

- **Kalium geht nicht:** 100–600× wären 3–17 % K, das hält kein Gestein. Die Wärme muss aus **Uran und Thorium** kommen: 125–225 ppm U+Th (25–45 ppm U, Th/U ≈ 4; etwa 5–10× Granit, chemisch möglich). **Das passt zur Herkunft:** Der r-Prozess macht Aktinide, kein Kalium. Thoriumreich ist auch günstig für die Dauer: Nach 3 Mrd a bleiben 86 % der Wärme (Erdmischung 63 %).
- **Ausstoß:** Bei 0,2–0,5 W/m² brechen 0,02–0,12 km³/a Magma aus, die Oberfläche erneuert sich um 0,35–2,4 mm/a. Für 2,4–4,8 kg/s CO₂ reichen dann 0,06–0,4 % CO₂ in der Schmelze. Je Fläche ist das 2–5× irdischer Ausstoß bei 2–4× irdischem Wärmefluss – **plausibel. Nicht die Rate ist das Problem, sondern der Vorrat.**
- **Vorrat:** Der Mantel wird je Mrd a 90–700-mal umgeschmolzen; der Kohlenstoff reicht nur, wenn alte Kruste immer wieder versinkt und neu schmilzt (das tut eine Wärmeröhre von selbst). Ein Eisenkern nähme 50–90 % des Kohlenstoffs; **ein kleiner oder kein Kern hilft**. Vorbild: kohlige Chondrite CM/CI (2–3,5 % C), ~50× Erde.
- **Neu: Lava frisst O₂.** Frische Lava oxidiert (Eisen), 0,02–0,09 mol O₂ je kg Schmelze; bei 0,3 W/m² sind das 3–14 kg/s O₂, so viel wie das Entweichen oder mehr. **Über ~0,2 W/m² entscheidet der Vulkanismus über den O₂-Haushalt**, nicht das All. Die Schmelze braucht dafür ≥ 0,5–1 % CO₂, oxidiertes, schwefelarmes Gestein hilft. Das Leben muss je Fläche 3–10× so viel vergraben wie auf der Erde – erreichbar.
- **Oberfläche:** Bei 0,15–0,2 W/m² ist Land 1–10 Mio a alt, Erosionslandschaften gibt es. Ab 0,5 W/m² ist alles jünger als 1 Mio a (Io). Die kalte, steife Außenschale trägt Blockgebirge bis ~10 km. Heiß wird es erst 1–3 km tief.
- **Größte Unbekannte:** U und Th wandern in 1–10 Mio a in die Kruste. Bleibt die Kruste oben, kühlt das Innere aus und der Vulkanismus erlischt (wie beim Mond). Er hält nur, wenn alte Kruste schneller versinkt.
- **Strahlung tragbar:** Gamma 0,6–3 mGy/a aus dem Gestein (Kruste 10× angereichert: 7–30 mGy/a; Erde ~2,4 mSv/a, Hochgebiete bis 260). Radon über Land 2–75× Erde; Helium und Ar-40 kein Problem.
- **Widerspruch in meinen Vorgaben:** Mit O₂-Lebensdauer 10⁴ a bräuchte der Ersatz 55 kg/s CO₂ – unmöglich. Mit dem Wert aus dem O-Fluss (0,7–3·10⁵ a) sind es 2–7 kg/s, zusammen mit dem CO₂ selbst ~4–10 kg/s. Das deckt sich mit der Prüfung (~10 kg/s mit Vulkan-Senken).

**Urteil der Prüfung (Prüfstufe B, mittlere Sicherheit):** **Ein Fenster gibt es, enger als vorgeschlagen:** Wärmefluss **0,15–0,4 W/m²** zu Beginn der Zeit mit dichter Luft (am besten 0,2–0,3), also ~250–700× irdische Radioaktivität je kg, als 125–225 ppm U+Th, **thoriumreich**, Kalium wie auf der Erde, 10–35 % Vorrat für den Zerfall. **Kohlenstoff 1–2,5 %** (bis 4 %), wenig im Kern, oxidierter Mantel. 1 Mrd a ist sicher, 3 Mrd a brauchen ~2 % C und vor allem Thorium. Unter 0,10–0,13 W/m² schmilzt nichts; über 0,5 W/m² wird es Io und die Lava frisst den O₂. Offen: ob die U/Th-reiche Kruste wieder eingeschmolzen wird, wie viel Kohlenstoff in den Kern geht, wie stark Lava oxidiert.

**Vorgaben des Spielers (11. Dezember 2026):** Ein großer Kern ist in Ordnung. Mehr geologische Aktivität ist grundsätzlich besser (mehr Prozesse). **Aber das Spiel soll Wissenschaft erlauben, auch an der frühen Kruste: Es muss einige uralte Überreste geben, ~800 Mio a alt** (der Planet ist ~1 Mrd a alt, wenn nichts anderes geändert wird).

**Nachtrag: Der Kern ist nicht „halbwegs groß“, sondern riesig (eigene Rechnung, Stufe C, nicht blind geprüft).** Die Dichte folgt aus g, R und G: **5 526 kg/m³**. Bei 1,7 GPa im Zentrum wird kaum etwas zusammengedrückt (die Erde kommt auf 5 510 nur durch Druck; unkomprimiert ~4 400). Gestein hat 3 300–4 000 kg/m³, also muss viel Eisen hinein:

| Mantel / Kern (kg/m³) | Kernmasse | Kernradius | Manteldicke | Schmelzen ab (trocken / nass) |
|---|---|---|---|---|
| 3 300 / 7 900 | 69 % | 0,79 R | 13,6 km | 0,45 / 0,33 W/m² |
| 3 600 / 7 900 | 64 % | 0,77 R | 14,9 km | 0,41 / 0,30 W/m² |
| 4 000 / 7 900 | 56 % | 0,73 R | 17,1 km | 0,36 / 0,26 W/m² |
| 3 600 / 10 000 (Schwermetalle im Kern) | 54 % | 0,67 R | 20,9 km | 0,29 / 0,21 W/m² |
| ohne Kern (wie in der Prüfung angenommen) | – | – | – | 0,10 W/m² |

- **Grünhafen ist ein Merkur:** Kern 55–75 % der Masse, Mantel nur 10–23 km dick.
- **Folge für den Vulkanismus:** Uran und Thorium sitzen im dünnen Mantel, der Kern heizt nicht. Der Mantel erreicht die Schmelze erst bei **~0,2–0,6 W/m²** statt 0,10–0,13. Das Fenster der Prüfung (0,15–0,4) verschiebt sich nach oben, Richtung Io-Grenze (0,5) und O₂-Senke durch Lava. **Das Fenster wird enger.** Hilfe: Schwermetalle im Kern (der r-Prozess macht Platin und Gold häufig, 5.12), dichterer Mantel, Wasser im Mantel.
- **Kohlenstoff:** Ein großer Kern nähme den Kohlenstoff mit. **Ausweg: der Kohlenstoff kommt spät**, nach der Kernbildung, mit demselben Eis, das das Xenon bringt (5.13: Xenon kommt als Eis von außen; Kometeneis enthält CO, CO₂ und Wasser). Die späte Luft, das Xenon und der Kohlenstoff wären dann ein einziges Ereignis.
- **Gegen die alten Überreste:** Bei 0,2–0,5 W/m² ist die Oberfläche im Mittel 1–10 Mio a alt. Brechen die Vulkane überall gleich verteilt aus, überlebt **nichts** 800 Mio a (Anteil ~e⁻⁸⁰). Alte Kruste bleibt nur, wenn der Vulkanismus **örtlich gebündelt** ist (wie Tharsis auf dem Mars: eine Hälfte vulkanisch, die andere 4 Mrd a alt) und das alte Hochland weder versinkt noch begraben wird. In einer Wärmeröhre wird alte Kruste zugeschüttet und versinkt; alte Gesteine lägen dann in der Tiefe.
- **Zu rechnen und blind zu prüfen:** Ob ein Mantel von 10–23 km mit 0,2–0,5 W/m² gebündelten Vulkanismus macht und genug alte Fläche (≥ 800 Mio a) übrig lässt. Ob die alte Kruste ihr eigenes Uran und Thorium übersteht (angereicherte Kruste heizt sich selbst). Ob späte Kohlenstofflieferung den Bedarf deckt.

**Rechnung: gebündelter Vulkanismus und altes Hochland (eigene Rechnung, Stufe C, nicht blind geprüft).** Ebene Näherung für den Mantel, Kern passiv, k = 3 W/m/K, Schmelze kostet 1,6 MJ/kg (Schmelzwärme und Aufheizen).

1. **Der dünne Mantel konvektiert kaum:** Rayleigh-Zahl 10–10⁴ (Schwelle ~10³), nur nahe der Schmelze knapp darüber. Wärme geht durch Leitung und aufsteigendes Magma (Wärmeröhre). **Das ist gut für die Bündelung:** Ohne Konvektion wird der Mantel nicht durchmischt, Unterschiede bleiben erhalten.
2. **Vorbild Mond:** Auf der Vorderseite sammelte sich Uran und Thorium (KREEP), dort sind die Mare. Die Rückseite ist altes Hochland. **Bei Grünhafen genauso:** Eine Provinz mit 2–10× mehr U+Th auf 10–50 % der Fläche schmilzt, der Rest bleibt darunter. Die Wärmeröhre hält die Provinz von selbst angereichert: Lava trägt U und Th nach oben, wird begraben und wieder eingeschmolzen.

| Mantel 15 km (Schmelzen ab 0,32–0,44 W/m²) | Provinz 10 % der Fläche | 30 % | 50 % |
|---|---|---|---|
| Magma 800 kg/s: Wärmefluss Provinz | 0,57–0,69 W/m² | 0,40–0,52 | 0,37–0,49 |
| Erneuerung in der Provinz | 1,7 mm/a (1 km in 0,6 Mio a) | 0,6 mm/a | 0,3 mm/a |
| Magma 2 000 kg/s: Wärmefluss Provinz | 0,95–1,07 W/m² (Io) | 0,53–0,65 | 0,45–0,57 |
| Mittel des Planeten (alte Fläche 0,1–0,2 W/m²) | 0,15–0,29 W/m² | 0,19–0,34 | 0,24–0,38 |

- 800–2 000 kg/s Magma mit 0,5–1 % CO₂ geben 4–20 kg/s CO₂, das reicht (Bedarf ~4–10 kg/s). Die Lava frisst dabei 0,5–6 kg/s O₂.
- **Altes Hochland bleibt kühl:** Bei 0,1–0,2 W/m² und 15–21 km Mantel erreicht der Mantelgrund 560–1 010 K, wenn U und Th gleich verteilt sind; das liegt unter der Schmelze. Sammelt sich U+Th in einer 3–6 km dicken Kruste (wie bei irdischen Kontinenten), sind es nur 360–510 K. **Angereicherte Kruste heizt sich also nicht kaputt**, im Gegenteil: Wärmequellen nahe der Oberfläche halten das Innere kühl. Seitlich reicht der Einfluss der Provinz nur ~1–2 Manteldicken (15–40 km) über ihren Rand.
- **Erosion:** Altes Hochland verliert in 800 Mio a 0,8 km (1 m/Mio a, wie irdische Kratone) bis 4 km (5 m/Mio a). Bei 3–6 km Kruste bleiben **alte Gesteine** erhalten, oft unter Sedimenten und in Schluchten angeschnitten. **Alte Oberflächen** mit Kratern überleben bei Regen und Meer nicht. Fürs Spiel: Gesteine und Minerale von ~800 Mio a ja, eine 800 Mio a alte Landschaft nein.
- **U+Th im Gestein:** Das Mittel von 0,15–0,35 W/m² sitzt nur im Silikat (30–45 % der Masse): ~70–250 ppm U+Th im Mantel und in der Kruste, das 3–10-fache von Granit. Hoch, aber im r-Prozess-Universum stimmig. Radiometrische Datierung wäre auf Grünhafen besonders leicht (viel U, Th, Pb in Mineralen).

**Urteil (Stufe C):** Gebündelter Vulkanismus wie auf dem Mond passt zur Vorgabe. Eine junge vulkanische Provinz auf 10–50 % der Fläche (0,4–1 W/m², Io-artig) liefert das CO₂. Das alte Hochland (0,1–0,2 W/m²) bewahrt 800 Mio a alte Gesteine. **Offen:** wie die Provinz entsteht und am Ort bleibt (frühe Anreicherung wie KREEP, ein Einschlag, die Drehung?), ob der dünne Mantel unter der Provinz nicht doch konvektiert und die Anreicherung verwischt, und die Lavasenke für O₂ in der Provinz. 

**Blind geprüft (Kern, Provinz, alte Kruste, Kohlenstoff).** Der Prüfer rechnete den Aufbau, die Schmelzgrenze in 1-D und ein 2-D-Modell der ganzen Kugel (Kern plus runde Provinz, stationär, wahlweise mit Magma als Wärmeabfuhr).

| | eigene Rechnung | Prüfung |
|---|---|---|
| Gesteinsdichte | 5 526 (mit Meer, mittlere Dichte des Planeten) | **~5 850 kg/m³ ohne Meer** (das Meer, 1,2 % der Masse und 6,6 % des Volumens, senkt die Dichte) |
| Kern / Gesteinsschale | 54–76 %, 10–23 km | **61–84 %, 7–20 km**; Fe-S-Kern nur < 7 km (unplausibel), Fe-Ni 10–11 km, mit 10–30 % Platinmetallen 15–20 km |
| Schmelzen ab (trocken) | 0,25–0,63 W/m² | 0,32 (20 km) bis 0,93 W/m² (7 km); nass wenig besser (geringer Druck) |
| Konvektion | kaum | keine; Leitung und Wärmeröhre |
| Provinz | 10–50 %, 0,4–1 W/m² | **15–30 %, 0,7–1,3 W/m²**, 500–2 000 kg/s Schmelze, 0,5–2 km Lava je Mio a |
| seitliche Wirkung | 1–2 Schalendicken | Rand 10–30 km, aber **der Kern schließt kurz** (s. u.) |
| U+Th im Gestein | 70–250 ppm | 25–45 ppm U + Th/U ≈ 4 (≈ 125–225 ppm U+Th), Provinz 100–200 ppm U, Hochland 5–10 ppm U |
| altes Hochland | bleibt kühl | bestätigt: 200–500 K unter der Schmelze; Kruste 3–6 km, höchstens ~0,15 W/m² aus sich selbst |
| Erosion in 800 Mio a | 0,8–4 km | 1–8 km; Gesteine bleiben, Landschaften nicht |

- **Neu: Der Metallkern schließt die Wärme kurz.** Er leitet gut und gleicht aus: Wärme fließt aus der Provinz in den Kern und unter dem Hochland wieder heraus. **Die Bündelung allein hält das Hochland nicht kühl** – meine Aussage „seitlich nur 1–2 Manteldicken“ war zu einfach. Es hält nur, weil das **Magma** in der Provinz die Wärme abführt und die Temperatur dort an der Schmelze deckelt (Kern höchstens ~1 300–1 400 K). Dazu muss die Provinz **nass** schmelzen und das Hochland **trocken** sein. Eine trockene Provinz nur mit Leitung (≥ 30 %, ≥ 1,5 W/m²) brächte das Hochland zum Schmelzen.
- **Entstehung der Provinz** (Vorschläge des Prüfers): (a) wie KREEP auf dem Mond, einseitig erstarrter Rest einer frühen Schmelze; (b) ein mäßiger Einschlag; (c) **Lieblingsweg: die Provinz ist das Meeresbecken.** Dort sammeln sich Karbonate und wasserreiche Sedimente, werden begraben und senken die Schmelztemperatur. So bleibt das Schmelzen am selben Ort, und das Hochland bleibt trocken.
- **Datierung:** sehr gut (U-235-Halbwertszeit ≈ Alter, ±0,1–1 Mio a), **aber Zirkon ist durch Strahlung amorph** und verliert Blei. Datieren über Monazit, Baddeleyit, Titanit, Th-Pb, Pb-Pb, Rb-Sr, Sm-Nd. K-Ar und Spaltspuren werden in der Tiefe zurückgesetzt und datieren die Hebung – **selbst ein schönes Spielthema**.
- **Neu und eng: Kohlenstoff reicht nicht für 1 Mrd a.** Der frühe Kern nimmt den ursprünglichen Kohlenstoff (100–1 000× lieber im Metall) und gibt ihn nicht zurück. Später gelieferter Kohlenstoff liegt an der Oberfläche und wird nur über **Begraben in der Provinz** frei (Karbonat gast ab 700–900 K auch ohne Schmelze aus). Das spricht wieder für die Provinz im Meeresbecken. Mit kometenartigem Eis (C/Wasser 0,05–0,3) bringt die Wassermenge des Meeres 0,4–2,2·10¹⁶ kg C: **genug für ~100–300 Mio a (höchstens ~600)**, nicht für 1 Mrd a (dafür 0,6–1,5 % der Planetenmasse). **Empfehlung: Die Xenon-CO₂-Luft ist höchstens ~300 Mio a alt.** Das passt zur späten Lieferung; das Hochland (800 Mio a) ist dann älter als die Luft.
- **O₂:** Lava allein verbraucht 0,2–8,6 kg/s, die Luft hält 1,3·10¹³ kg – sie wäre in 5·10⁴–2·10⁶ a aufgebraucht, so schnell wie durch Entweichen. Das Leben muss beides decken.
- **Fehler im Bericht:** „4–10 kg/s entspricht dem ganzen irdischen Vulkan-CO₂ (4 000× je Fläche)“ stimmt nicht. Die Erde gast ~0,3–0,4 Gt/a aus, ~10⁴ kg/s. Je Fläche sind 4–10 kg/s auf Grünhafen **4–10× irdisch** (passt zur vorigen Prüfung: 2–5×).

**Urteil der Prüfung (Prüfstufe B, mittlere Sicherheit): Eine stimmige Lösung gibt es, mit einem Zeitvorbehalt.** Kern Fe-Ni mit 10–30 % Platinmetallen (9 500–12 000 kg/m³, 61–68 % der Masse), Gesteinsschale 15–20 km, ~25–45 ppm U (Th/U ≈ 4), Mittel 0,25–0,4 W/m². Provinz 15–30 % der Fläche, am besten das Meeresbecken, 0,7–1,3 W/m², nasses Aufschmelzen. Hochland mit 3–6 km 800 Mio a alter Kruste, trocken, 0,05–0,15 W/m². CO₂ aus begrabenem Karbonat und organischem Kohlenstoff in der Provinz. **Die dichte Luft darf höchstens ~100–600 Mio a alt sein (am besten ≤ 300 Mio a)**, sonst reicht der Kohlenstoff nicht. Wasser hat womöglich dasselbe Problem (nicht geprüft).

**Entscheidungen des Spielers (11. Dezember 2026):** Die vulkanische Provinz liegt im **Meeresbecken**. Der Kern enthält **Platinmetalle** (Fe-Ni mit 10–30 %, Gesteinsschale 15–20 km). Das Alter der dichten Luft (≤ ~300 Mio a?) ist **noch offen**.

**Neu und eng: Wie kommt die Luft überhaupt an? (eigene Überschlagsrechnung, Stufe C)** Bisher hieß es: Xenon, Kohlenstoff und Wasser kommen spät als Eis von außen (5.13). Grünhafen läuft aber mit **40–46 km/s** um seinen Stern; Körper von außen treffen mit **~40–64 km/s** ein, das ist das **36- bis 57-fache der Fluchtgeschwindigkeit** (1,12 km/s). Bei solchen Verhältnissen verdampft ein Komet beim Einschlag, und die Dampfwolke fliegt samt der Luft über ihr davon (Einschlagserosion). **Große Eiskörper liefern dann kaum etwas, sie tragen eher Luft ab.** Das trifft auch die späte Kohlenstofflieferung der Prüfung oben. Mögliche Wege, alle ungeprüft:
- (a) **Sanft als Staub:** Kleine Teilchen werden in der Hochatmosphäre abgebremst und verdampfen dort; ihr Stoff bleibt. Für Luft, Kohlenstoff und Meer (~9·10¹⁶ kg) in 10–100 Mio a bräuchte es das 2·10⁵- bis 2·10⁶-fache des irdischen Staubflusses (etwa ein zerriebener eisiger Zwergplanet). **Haken:** Xenon-Eis verdampft schon bei 45–60 K, lange bevor Staub so nahe an den Stern kommt. Es bräuchte einen Träger, der Xenon auch warm festhält (wie „Phase Q“, der kohlige Edelgasträger in Meteoriten).
- (b) **Von innen:** Grünhafen entstand kalt und weit draußen (jenseits der Xenon-Linie) und wanderte früh nach innen. Xenon, Kohlenstoff und Wasser wären im Inneren eingeschlossen und gasen erst über den Vulkanismus aus; dann **kommt die Luft durch die Vulkane**. Zu klären: ob Xenon das frühe Aufheizen im Inneren übersteht, und wann es ausgast.
- (c) **Langsame Körper:** nur Körper auf fast gleicher Bahn (z. B. Trümmer eines zerbrochenen Mondes oder Begleiters) treffen mit wenigen km/s.
- (d) Eine Weltsetzung.

**Rechnung: der Weg von innen (eigene Rechnung, Stufe C, nicht blind geprüft).** Idee: Grünhafen entsteht kalt jenseits der Xenon-Linie, wandert früh nach innen, und Xenon, Kohlenstoff und Wasser gasen später über die Vulkane aus.

| | Ergebnis |
|---|---|
| Xenon-Linie (45–60 K) | 0,18–0,47 AU, Umlauf 0,4–1,7 a (12–21× weiter draußen als heute) |
| Masse relativ zum Stern | 8,5·10⁻⁹ (wie ein Mond um die Sonne): wandert langsam |
| Wanderzeit (Typ I) | 3–9·10⁷ a bei einer leichten Scheibe; **0,6–9 Mio a erst bei einer 10–50× schwereren Scheibe** (Gasscheiben leben wenige Mio a) |
| Halt der Wanderung | Am Innenrand der Scheibe bleiben Planeten liegen; der liegt dort, wo die Scheibe so schnell umläuft, wie der junge Stern sich dreht (Tage). **Das gäbe von selbst ein Jahr von einigen Tagen.** |
| Xenon im Inneren | Xenon-Eis und -Clathrat halten nur unter ~90 K. Weit draußen ist das nur bis 0,5–1,4 km Tiefe so, innen auf der heutigen Bahn nirgends (Oberfläche ohne Luft ~287 K, 1 km tief 320–390 K). Die Gesteinsschale gleicht ihre Wärme in 7–13 Mio a aus. |
| Bedarf je Silikat (32–39 % der Masse) | Xenon 0,26–0,31 %, Wasser 3–4 %, Kohlenstoff 1,2–3,3 % (für 1 Mrd a, korrigiert in 5.23) – wie kohlige Chondrite, nur Xenon viel mehr |

- **Für Kohlenstoff und Wasser trägt der Weg.** Karbonat, Graphit und wasserhaltige Minerale (Serpentin, Ton) halten bis ~700–900 K. Sie werden erst frei, wenn die Provinz sie begräbt und aufheizt – das passt zur Provinz im Meeresbecken. Damit der Kern den Kohlenstoff nicht schluckt, muss das flüchtige Material **nach der Kernbildung** dazukommen (eine letzte, kalte Schicht).
- **Für Xenon trägt er nicht.** Es gibt keine warme Form, in der 0,3 % des Silikats Xenon gebunden bleiben (Löslichkeit in Gestein bei so geringem Druck viel zu klein; Xenon-Eisen-Verbindungen erst bei > 100 GPa). Xenon gast in den ersten ~10 Mio a nach der Ankunft aus – **mitten in der aktiven Phase des Sterns**, die es in Mio a wegbläst (5.13).
- **Spur, die alles verbinden könnte – *blind widerlegt (5.17 Punkt 4): der Stern hat eine Konvektionshülle und eine Korona; alt 4–100× zu viel XUV*:** 5.12 fand, dass die kleinen Sterne bei G = 100× **heiß und radiativ** sind. Sterne ohne äußere Konvektionszone haben keinen Konvektions-Dynamo und kaum eine Korona (wie A-Sterne, L_X/L ≲ 10⁻⁷). **5.12 hat das XUV aber wie bei einem K-Zwerg mit Korona angesetzt (L_X/L 10⁻⁶–10⁻⁵) – ein Widerspruch in 5.12 selbst.** Ist der Stern radiativ, dann (1) gibt es keine aktive Phase, Xenon darf früh ausgasen und bleiben; (2) ist das XUV von selbst so klein, wie 5.16 es verlangt (XUV/L ≲ 5·10⁻⁷); (3) ist auch der Sternwind schwach (weniger Ionen-Abtrag). **Dann trägt der Weg von innen ganz**, und die Luft wäre so alt wie der Planet nach seiner Ankunft. Der Kohlenstoff muss dann für die ganze Zeit reichen (1,2–3,3 % des Silikats bei 1 Mrd a, korrigiert), oder die Luft wird später durch die Vulkane erst dicht.
- **Blind geprüft (5.17 Punkt 4):** Ja, eine Konvektionszone wie bei der Sonne; aktive Phase 5–300 Mio a, danach XUV 4–100× über dem Ziel. Offen: Ausgasen von innen (spät und langsam), Kohlenstoffvorrat, Wanderung.

### 5.17 Nachprüfungen alter Zahlen – 11. Dezember 2026

Auf Wunsch des Spielers prüfen weitere Blind-Agenten wichtige ältere Zahlen nach: Hydrat, Klima, Entweichen der Spurengase und den Stern.

**1. Xenon-Hydrat – mit Messdaten (Prüfstufe A für die Gleichgewichtskurve).** Bisher stammten die Werte aus dem Gedächtnis (5.13, 5.15). Gemessene Punkte (Süßwasser, Struktur I): 273,15 K 1,52 bar (Ewing & Ionescu 1974), 279,15 K 2,84 bar und 289,15 K 7,74 bar (Ohgaki-Gruppe, Osaka), 283 K ~4,2 bar (Sugahara et al. 2016, J. Chem. Eng. Data 61, 4057), 299,85 K 25 bar (Dyadin et al. 1997). Bildungsenthalpie ~65 kJ/mol (Ohgaki et al. 2000).

| Xenondruck | Gleichgewicht (Süßwasser) | Meerwasser | bisher |
|---|---|---|---|
| 10 bar | **291,5 K ± 1** | ~290,3 K | 294,5 K (290–299) – **~3 K zu warm** |
| 5 bar | 284,8 K | ~283,7 K | Rn/Xe-Tabelle 5.13: passt |
| 2 bar | 275,8 K | ~274,8 K | passt |

- **Salz** (Schätzung über die Wasseraktivität; Messdaten fehlen): Meerwasser −1,1 bis −1,4 K, 100 g/kg −4 bis −5 K, 200 g/kg −10 bis −12 K, gesättigt −16 bis −19 K. Bisherige Werte bestätigt.
- **Tiefe:** etwa +1 K je km, wenn das Tiefenwasser so warm bleibt, wie es an der Oberfläche gesättigt wurde (3 km: ~294,5 K Süßwasser, ~293,4 K Meerwasser). Kälter gewordenes Tiefenwasser bildet schwerer Hydrat. Ohne Gasphase braucht die Bildung Übersättigung; die Schwellen sind Obergrenzen. Bisher 1–4 K: bestätigt.
- **CO₂ (1–5 %)** verdünnt das Xenon: −0,1 bis −0,5 K. Reines CO₂-Hydrat bildet sich bei ≤ 0,5 bar CO₂ nicht.
- **Dichte** 1,75–1,89 g/cm³ (am ehesten 1,85): sinkt. Bestätigt.
- **Löslichkeit** bei 10 bar (Henry-Konstanten, Sander): 8,9 g/L bei 280 K, 6,7 bei 290 K, 5,1 bei 300 K, 4,0 bei 310 K; Meerwasser 15–20 % weniger. Ein 3-km-Meer löst ~15–20 t/m², die Luft trägt ~100 t/m².

**Folgen:** Die Schwelle liegt **~3 K tiefer** als bisher. Die kälteste Meeresoberfläche muss über **~290 K** bleiben (bisher 293–295), Tiefenwasser bei 3 km über ~293 K (bisher 295–298). Das entspannt das Klima (5.15, 5.16) etwas: Ein Mittel von ~300–305 K kann reichen.

**2. Entweichen der Spurengase (Prüfstufe B).** Diffusionsgrenze durch Xenon mit Chapman-Enskog-Koeffizienten (He-Xe gegen Literatur ±10 %). Auf dem kleinen Körper heben sich fallende Schwere und ausgedehnte Luft genau auf: Die Rate hängt nicht von der Höhe der Mischungsgrenze ab, die Lebensdauer nicht vom Anteil.

| Gas | Lebensdauer | Nachschub für 1 % | Grenze |
|---|---|---|---|
| O₂ (1 %) | **0,7–1,3·10⁵ a** (bis 3·10⁵) | 3,2–5,5 kg/s O | Diffusion; O strömt schon an der Mischungsgrenze überschallnah ab |
| CO₂ (1–5 %) | 1,2–2,1·10⁵ a | 2,7–4,6 kg/s je 1 % (5 %: 13–23 kg/s) | als CO + O, 0,5–1× Diffusionsgrenze |
| Meer | ≥ 10¹⁰ a | < 0,2 kg/s | Kältefalle an der Tropopause (≥ 180–195 K, sonst kondensiert Xenon) |
| Xenon (10 % in 1–3 Mrd a) | – | Verlust ≤ 5,5–16 g/s | Exobase ≲ **235–290 K**; bei 300 K 20–60× zu viel, ab 400 K hydrodynamisch, Luft in 1–10 Mio a fort |

- **Widerspruch beim O₂ gelöst:** ~10⁵ a gilt (Bereich 7·10⁴–3·10⁵). Die „10⁴ a“ der Prüfung 5.16 waren unmöglich (Energiegrenze ohne Diffusionsdeckel).
- **Ionenverlust von Xenon:** Photoionisation über der Exobase und Abtransport durch Sternwind und Ionosphärenfeld (Mars 0,4–0,7 V, Venus ~10 V; Xe⁺ braucht nur ~0,3 eV): **0,2–10× das Budget** – bei hohem XUV zu viel. Dazu heißer Sauerstoff (10²¹–5·10²³/s, sehr unsicher). Hängt am Stern (Prüfung läuft).
- **Neu: Wasser als O₂-Quelle.** Kommt der Sauerstoff aus Fotosynthese (aus Wasser) und entweicht O ins All, verbraucht das das Meer in **0,4–1,2 Mrd a**, obwohl das Meer selbst nicht entweicht. Bezahlt stattdessen CO₂ den Sauerstoff, wächst der Kohlenstoffbedarf (5.16). **Einer der beiden Vorräte zahlt immer.**
- CO₂-Nachschub 3–30× irdischer Vulkanismus je Fläche; über 1 Mrd a 1,4–12 % der Planetenmasse als CO₂. Passt zu 5.16.

**3. Klima unter 10 bar Xenon – drittes Modell, Linie für Linie (Prüfstufe B).** HITRAN-Linien für H₂O und CO₂, MT_CKD-Kontinuum, CIA, gemessene Brechzahl von Xenon, Zwei-Strom-Kurzwelle; an der Erde geeicht (OLR 272 W/m², 2×CO₂ 4,0 W/m², Runaway-Plateau 284–287 W/m²). Gegenprobe mit vollem Strahlungs-Konvektions-Modell.

| Oberfläche (K), RH 0,5, ohne Wolken-Langwelle | A 0,45 | 0,50 | 0,55 | 0,60 |
|---|---|---|---|---|
| 0,1 % CO₂ | 315 | 300 | 287 | < 280 |
| 1 % CO₂ | 350 | 323 | 302 | 284 |
| 5 % CO₂ | 373 | 356 | 333 | 306 |

- **Der CO₂-Hebel ist viel stärker als beide früheren Schätzungen:** 0,1 → 5 % gibt **+45 bis +65 K** (am ehesten +55 K), nicht +9–15 (5.16) oder +20–30 K (5.15). Grund: Bei 0,5 bar CO₂, verbreitert durch 10 bar, werden die schwachen CO₂-Banden im Fenster 760–1 150 cm⁻¹ undurchsichtig (~55 W/m²); das Fenster ist der Hauptkühlweg der trockenen Xenon-Luft. Die irdische log-Formel unterschätzt das, und die Rückkopplung sinkt mit mehr CO₂.
- **Klare Albedo ~0,26 ± 0,03** (Rayleigh-Tiefe 1,23 bei 550 nm, 5,5× Luft je Atom). Die Luft schluckt 105–150 W/m² im nahen Infrarot.
- **Runaway erst ab ~330 ± 25 W/m²** absorbiert (A < 0,40–0,44): Das schwere Gas hebt die Schwelle als Überschießen um 45–60 W/m²; zurück erst unter ~280 W/m² (Hysterese). Bisher 0,48–0,49.
- **Für 305–320 K:** A ≈ 0,47 + 0,035·log₂(CO₂/0,1 %) ± 0,04 (mit irdischer Wolken-Langwelle +0,035). Plausibel für eine langsam drehende Meereswelt sind A 0,45–0,58 → **0,1–1 % CO₂ bevorzugt**; 3–5 % brauchen A 0,58–0,64, am Rand.
- **Kontrast nur 2–5 K** (Luft umrundet den Planeten in Stunden, Strahlungszeit ~4 Wochen); die kälteste Meeresfläche ist bei jedem Mittel ≥ 305 K leicht warm genug.
- Troposphäre nur ~2–2,5 km dick, trocken 61 K/km, feucht 35–40 K/km: Gelände einige hundert Meter hoch ist schon zehn Grad kälter.
- Der Hinweis des Prüfers, Wasser entweiche (Jeans-Parameter am Boden ~4,5), zählt nicht: Entweichen geschieht an der Exobase, und Wasser ist an der Tropopause gefangen (Punkt 2: Meer ≥ 10¹⁰ a).

**Folge:** Der Widerspruch zwischen 5.15 und 5.16 ist entschieden – **CO₂ ist ein starker Hebel.** Oben will die Oberschicht viel CO₂ (5.16: ≳ 1–5 %), unten verträgt das Klima bei plausibler Albedo nur ~0,1–1 %. Bei ~1 % treffen sich beide knapp (A ≈ 0,53–0,57); mehr CO₂ braucht hellere Wolken oder einen weiteren Bahnabstand.

**4. Der Stern: Hülle, Korona, XUV, Wind (blind, Prüfstufe B).** Eigenes Sternmodell (Saha-Zustandsgleichung, analytische Opazitäten, pp + CNO, Mischungsweg α 1,8), an der Sonne und an 0,5/1,5 M☉ geeicht; Stand ZAMS. **Genaue Gleichwertigkeit:** Ein Stern der Masse M bei G = 100× hat dieselben T-, ρ- und P-Verläufe wie ein gewöhnlicher Stern von **1000 M** mit einem Zehntel der Opazität und der Kernraten – Radius ÷10, Leuchtkraft ÷100, gleiche Temperatur, **alle Uhren 10× schneller**.

| Masse | Radius | L | T_eff | entspricht | Konvektionshülle | Umwälzzeit |
|---|---|---|---|---|---|---|
| 3,5·10⁻⁴ M☉ | 22 000 km | 3,4·10⁻⁴ L☉ | ~4 400 K | K4–K5 V | äußere ~23 % des Radius, 4–8 % der Masse | 1,5–3 d |
| 4·10⁻⁴ M☉ | 23 600 km | 7,4·10⁻⁴ L☉ | ~5 200 K | K0–G9 V | ~21 %, 3–5 % | 1–2 d |
| 4,5·10⁻⁴ M☉ | 25 500 km | 1,5·10⁻³ L☉ | ~5 900 K | G0–F9 V | ~18 %, 1,5–3 % | 0,6–1,3 d |

- **5.12 war hier falsch:** Die Sterne im Fenster sind **nicht radiativ**, sondern sonnenartig – strahlender Kern, konvektive Hülle, also Dynamo und Korona. Erst ab ~6,5·10⁻⁴ M☉ (A-artig, > 8 000 K) wird die Hülle strahlend; der wäre 15× heller und lebte nur ~0,6 Mrd a. **Die Spur aus 5.16 (radiativer Stern ohne Korona) ist damit tot.** (Fluchtgeschwindigkeit 650–685 km/s wie bei der Sonne, Lebensdauer ~10 / 5 / 3 Mrd a.)
- **Aktive Phase:** jung gesättigt, XUV am Planeten **1–9 W/m²** (1 000–30 000× das Ziel) für **5–300 Mio a** (5–30 Mio a, wenn auch Korona und Wind die zehnfach schnelleren Uhren haben).
- **Alt (Rossby ≈ 2, wie die Sonne):** XUV **0,004–0,03 W/m²**, das sind **4–100× über dem Ziel** (≲ 0,3–1·10⁻³ W/m²). Kein Drehzustand erreicht das Ziel; es läge unter dem niedrigsten Röntgenfluss aller echten kühlen Sterne. Am ruhigsten: 3,5·10⁻⁴ M☉ auf 7 d (alt 0,002–0,004 W/m², noch 2–13× zu viel). Viele schwere Elemente (r-Prozess) machen die Hülle eher tiefer und aktiver.
- **Wind:** alt 2–6× der Staudruck der Sonne an der Erde, jung 200–600×. Die Abtragsraten des Prüfers gelten für ein venusgroßes Hindernis; für Grünhafen gilt die planetengenaue Schätzung aus Punkt 2 (Xenon-Ionenverlust 0,2–10× Budget, das hohe Ende bei hohem XUV).
- **Vertrauen:** ~85–90 %, dass der Stern eine Konvektionshülle hat und nicht XUV-ruhig ist. Größte Unsicherheit: ob Korona und Wind unter G×100 genauso skalieren wie das Innere (bestimmt die Dauer der aktiven Phase auf ×10, nimmt den Dynamo aber nicht weg).

**Folge (eigene Einschätzung, Stufe C):** Eine Xenon-Luft kann **nicht** über Milliarden Jahre ruhig liegen. Mit dem alten Stern ist das XUV 4–100× über dem, was eine Exobase ≲ 235–290 K erlaubt; ohne stärkeren Kühler verliert die Luft über Mrd a viel oder alles. Drei Auswege, die sich nicht ausschließen: (a) **Die dichte Luft ist jung** (≲ 300 Mio a) – das verlangt der Kohlenstoff ohnehin (5.16), und dann zählt die Gesamtmenge, nicht die Dauer: Das Budget war 10 % in 1–3 Mrd a; bei 4× davon gehen in 300 Mio a ~4–12 % des Xenons, bei ≳ 30× alles. (b) **Mehr Kühlung oben** (mehr CO₂ – stößt unten an das Klima, Punkt 3). (c) **Ein Magnetfeld** aus dem großen Metallkern könnte den Ionenabtrag mindern (ungeprüft). Die aktive Phase muss vorbei sein, bevor das Xenon kommt; damit ist der Weg von innen für Xenon nur tragfähig, wenn das Xenon spät und langsam ausgast (z. B. aus Hydrat oder Eis, das erst die Provinz aufschmilzt).

### 5.18 Hält Xenon 300 Mio a gegen einen sonnenartigen Stern? (damals Rang 1) – 11. Dezember 2026

**Entscheidungen des Spielers vorab (11. Dezember 2026):** Das Hauptgas ist **Xenon** (Radon bleibt formal als Alternative, wahrscheinlich bleibt es bei Xenon). **Die dichte Luft ist höchstens ~300 Mio a alt.**

**Was „jung“ heißt (Frage des Spielers; eigene Einschätzung, Stufe C, nicht gerechnet):** Jung ist die **ganze dichte Luft**, also die 10 bar Xenon – an ihr zehrt das XUV, sie kommt erst nach der aktiven Phase des Sterns, und für ihre ganze Dauer muss CO₂ nachkommen. O₂ und CO₂ sind ohnehin immer jung (jedes Molekül ~10⁵ a, ein Fluss); bei ihnen zählt die Dauer der Nachlieferung, und die ist höchstens die Xenon-Zeit. **Davor war Grünhafen fast luftlos**, wie ein großer Mond: Leichte Gase halten bei 1,12 km/s nicht lange, Fotolyse-Produkte entweichen schon mit ~0,1 eV (O). Ohne Druck gibt es kein flüssiges Meer – **das Meer und wohl auch das Leben wären etwa so jung wie die dichte Luft**; das passt zum trockenen 800 Mio a alten Hochland und zur Panspermie.

**Annahmen:** R 63,5 km, g 9,81, GM = g·R²; 10 bar, 99 % Xe, 1 % CO₂ (Fälle 0,3 und 3 %); Boden 310 K, Tropopause 2,5 km bei 200 K, isotherm bis zur Homopause (K 10–1 000 m²/s gegen die binäre Diffusion CO₂–Xe, harte Kugeln); Durchmesser Xe 4,4 Å, CO₂ 3,9 Å, O 3,0 Å; Anregung von CO₂(ν₂) durch Xe ~3·10⁻¹⁵, durch O ~1,5·10⁻¹² cm³/s; XUV am Planeten **0,004–0,24 W/m²** (alt 0,004–0,03 nach 5.17; bei ~1 Mrd a Sternalter bis ~5–8× mehr, wenn der Stern erst nach 4 Mrd a ganz ruhig ist); Heizeffizienz ε 0,05–0,3. Budget: 10 % der Luft (5,2·10¹⁵ kg) in 300 Mio a = **55 g/s**. Stoffdaten aus dem Gedächtnis. Skripte: `pruefung/r3/xe2.py` (gültig), `xe.py` (statisches Modell, siehe 1).

**1. Die leichten Gase liegen oben, tragen aber nichts.** Über der Homopause (~35–50 km) entmischt sich die Luft; CO₂ und O werden oben häufiger als Xenon. Ein statisches Modell setzt die Exobasis dann auf ~1 200 km – ein Kunstprodukt: CO₂ und O haben dort λ ≈ 1–5, sie bilden keine ruhende Hülle, sondern fließen ab (wie 5.17: CO₂ hält 10⁵ a). **Mitreißen können sie das Xenon nicht:** Sie entweichen höchstens an ihrer Diffusionsgrenze durch das Xenon, dann ist die Übergangsmasse ≤ m_Xe (Hunten 1987).

**2. Die Schwelle: Xenons eigene Oberschicht muss unter ~270 K bleiben.**

| Temperatur der Xe-Oberschicht | 200 K | 230 K | 260 K | 290 K | 320 K | 350 K | ≥ 400 K |
|---|---|---|---|---|---|---|---|
| Exobasis über Grund | 90 km | 105 km | 124 km | 153 km | 201 km | 311 km | hydrodynamisch |
| λ | 20 | 16 | 13 | 10 | 7 | 5 | < 2 |
| Verlust / Budget (300 Mio a) | 0,0003 | 0,02 | 0,3 | 4 | 31 | 220 | > 7 000 |

Das bestätigt 5.13 und 5.17 (≲ 235–290 K); die Luftzeit von 300 statt 1–3 000 Mio a verschiebt die Schwelle nur um ~20 K.

**3. Wird die Oberschicht wärmer, bremst nur noch die Energie – und die reicht bei weitem.** Die Bindung ist schwach: GM/R = 6,2·10⁵ J/kg (Erde 6,3·10⁷). Das XUV, das der Planet in 300 Mio a abfängt, ist ~150× (Scheibe πR²) bis ~600× (volle Kugel 4πR²) die Bindungsenergie der ganzen Luft (Frage 78). Energiebegrenzt geht die **ganze Luft in 0,06–23 Mio a** (Faktor offen) (7–2 500 kg/s, 130–46 000× Budget).

**4. Und die Oberschicht wird warm.** Das XUV wird bei n ~ 10¹⁷ m⁻³ geschluckt, wo das Xenon noch ~93 % stellt (CO₂ ~7 % durch die Entmischung). Xenon ist ein Atom und strahlt im Infrarot nicht; kühlen kann nur CO₂ bei 15 µm, angeregt durch Stöße:

| Kühlung / Heizung (ε 0,15) | XUV 0,004 W/m² | 0,03 | 0,24 |
|---|---|---|---|
| CO₂ angeregt durch Xe, 300 K | 0,006 | 0,0008 | 0,0001 |
| CO₂ angeregt durch O (O = CO₂), 300 K | 0,2 | 0,03 | 0,003 |
| dasselbe, 600 K | 1,0 | 0,13 | 0,016 |

Wärmeleitung nach unten trägt nur 0,2–3 mW/m² (Heizung 0,6–36 mW/m²). Gleichgewicht stellt sich erst bei ≳ 600 K ein – weit über der Schwelle aus 2.

**5. Ein CO₂-Deckel, der das XUV oben schluckt?** Damit das XUV in einer CO₂-Schicht über dem Xenon hängen bleibt (τ ≳ 6–8), bräuchte es **≳ 10–20 % CO₂** am Boden. Dieser Deckel hätte selbst λ ≈ 6 und entwiche energiebegrenzt mit bis zu ~160 kg/s – der Kohlenstoff hielte nur Mio a. Bei 1–5 % ist der Deckel zu dünn (τ ≈ 1–2).

**Urteil (Stufe C, eigene Rechnung, blind zu prüfen):** **Xenon hält auch 300 Mio a nicht – in fast allen Fällen um Faktor 10–5 000.** Nur der mildeste Fall reicht knapp: XUV ≈ 0,004 W/m² (kleinster Stern im Fenster auf 7 d, schon ganz ruhig), geringe Heizeffizienz (ε ≲ 0,02–0,05, wenn Xenon die Energie der Fotoelektronen über seine UV-Resonanzlinien abstrahlt) und O-angeregte CO₂-Kühlung; dann bleibt die Oberschicht bei ~270–300 K, am Rand des Budgets. **Radon** hält die Schwelle ~1,7× höher (~460 K) und verliert energiebegrenzt genauso viel, sobald sie überschritten ist – wohl auch zu wenig. Der Ionenabtrag (5.17: 0,2–10× Budget) ist daneben zweitrangig; ein **Magnetfeld (P6) hilft gegen das thermische Entweichen nicht**.

**Mögliche Auswege (nicht gerechnet):**
- (a) **ein starker Kühler in der Heizschicht**: viel mehr CO₂ oder ein anderes Molekül, das bei ~10¹⁷ m⁻³ effizient abstrahlt (CO, NO, H₂O, O-Feinstruktur bei 63 µm) – CO₂ stößt unten ans Klima (L5);
- (b) **die Heizeffizienz in Xenon** ist viel kleiner als angenommen – das ist die größte Unbekannte;
- (c) **ein größerer Planet**: Die Schwelle wächst mit v_esc², bei 1:50 (127 km) auf ~1 100 K;
- (d) **eine noch jüngere Luft** (≲ 1–20 Mio a, ein Ereignis), die gerade verdampft – ein sichtbarer Xenon-Schweif wäre Teil der Welt;
- (e) **ständiger Nachschub** aus dem Inneren – braucht im mildesten Fall ~13 Luftmassen (~1 % der Planetenmasse) Xenon in 300 Mio a, in den anderen Fällen unmöglich viel.

**Nachtrag: Zufuhr von außen (Einwand des Spielers, 11. Dezember 2026; eigene Rechnung, Stufe C, `pruefung/r3/zufuhr.py`).** 5.16 hat nur den **schnellen** Weg von außen ausgeschlossen, nicht den Weg von außen überhaupt. Kommt das Xenon von außen, können auch CO₂ und Wasser so kommen, und zwar laufend.

| Zufuhr | Geschwindigkeit | mitgebrachte Energie je kg, in Bindungsenergien der Luft | Folge |
|---|---|---|---|
| Einschläge um den Stern (Kometen, Staub) | 40–64 km/s | **1 300–3 300** | heizt und trägt ab, statt zu liefern (bestätigt 5.16) |
| aus Grünhafens eigener Umlaufbahn (Ring, zerfallener Eismond) oder mitlaufende Trümmer | ~0,8–1,1 km/s | **1,5–2** | sanft: liefert Xenon, CO₂ und Wasser zusammen, von oben in die Luft |

- **Der langsame Weg trägt energetisch.** Vorbild ist Saturns Ringregen, nur je Fläche ~10³–10⁵× stärker. Ein Eismond aus **Xenon-Hydrat** (Xe·5,75 H₂O, 56 % Xenon; Xenon muss ohnehin als Eis unter ~45 K kommen, 5.13) zerfällt innerhalb der Roche-Grenze zu einem Ring, und der Ring regnet ab. **Das Alter der Luft wäre das Alter des Rings** – und ein Ring stünde am Himmel.
- **Mit Nachschub von außen fällt die Kohlenstoffgrenze (A1)**, denn CO₂ und Wasser kommen mit; auch der Wasserverbrauch durch O₂ (L4) wird gedeckt.
- **Aber Zufuhr allein schlägt einen energiebegrenzten Verlust nicht:**

| Xenon-Verlust | Material in 300 Mio a (56 % Xe) | Anteil der Planetenmasse | entspricht einem Eismond von |
|---|---|---|---|
| 0,055 kg/s (= Budget, Oberschicht kalt) | 1·10¹⁵ kg | 0,02 % | 5,5 km Radius |
| 7 kg/s (mildester energiebegrenzter Fall) | 1,3·10¹⁷ kg | 2 % | 28 km |
| 50 kg/s | 9,5·10¹⁷ kg | 16 % | 53 km |
| ≥ 500 kg/s | ≥ 10¹⁹ kg | > 100 % | unmöglich |

**Urteil zum Nachtrag (Stufe C):** Von außen, langsam aus der eigenen Umlaufbahn, ist ein tragfähiger Weg für **Ankunft und Nachschub** von Xenon, CO₂ und Wasser – besser als der Weg von innen (F10). Er hält die Luft aber nur, wenn ihre Oberschicht **kühl** bleibt (Verlust nahe dem Budget, dann reicht ein Mond von ~5–12 km); gegen eine heiße, energiebegrenzt entweichende Oberschicht bräuchte es Monde von 28 km bis unmöglich. **Neue, ungeprüfte Spur:** Der Ringregen bringt Wasser, CO₂ und CO genau in die Heizschicht, wo 5.18 einen Kühler vermisst – Wasser strahlt im Infrarot gut. Vielleicht hält der Ringregen die Oberschicht selbst kühl. Zu prüfen.

### 5.19 Blindprüfung zu 5.18 – und die Spielentscheidungen – 11. Dezember 2026

**Blind geprüft** (eigener Agent, nur Eingaben und Fragen, eigener Ordner, kein Zugriff aufs Repo; ein erster Lauf wurde angehalten, der zweite las dessen Skripte, baute aber ein eigenes Modell). Modell: 1-D-Oberschicht ab 1 Pa, 300 km hoch, g ∝ 1/r², fünf Gase (Xe, CO₂, O₂, O, H₂O) mit Diffusion durch Xenon und Entweichen jedes leichten Gases, XUV-Heizung in fünf Bändern, Wärmeleitung, Kühlung durch CO₂ (15 µm, außerhalb des Gleichgewichts, Stoßpartner O, Xe, CO₂, O₂), O (63/147 µm) und H₂O (Rotationslinien). Heizeffizienz 0,2 (0,1–0,35). Stoffdaten aus dem Gedächtnis, mit Sicherheitsangabe. **Prüfstufe B.**

| | 5.18 (eigen, Stufe C) | Prüfer |
|---|---|---|
| Schwelle der Oberschicht für 300 Mio a | ≲ 270 K | ≲ 280 K ± 20 (λ 15 bei 250 K, Abheben ab ~340–350 K) |
| XUV, ab dem die Oberschicht abhebt (1 % CO₂, 1 % O) | – | **0,0018–0,0029 W/m²**; günstigster Fall 0,007; reines Xenon 4·10⁻⁴ |
| Xenon bei 0,004 W/m² | hält nur im mildesten Fall, knapp | **hält nicht**: ~26 kg/s (1–125), 10 % fort in ~0,6 Mio a (0,1–15); günstigster Fall ~110 Mio a |
| bei 0,03 / 0,2 W/m² | ganze Luft in 0,06–23 Mio a | 10 % fort in 13–47 / 2–7 Tsd. a |
| Mitreißen durch leichte Gase | nein | nein (hohe Sicherheit) |
| heiße O-Atome | – | 0,02–2× Budget (geringe Sicherheit) |
| Ionenabtrag | 0,2–10× Budget (5.17) | bei 0,004: Xe⁺-Bildung 2–7× Budget, durch den Wind gedeckelt 5–60× (geringe Sicherheit) |
| O₂ und CO₂ | ~10⁵ a | ~10 kg/s zusammen; O₂ ~80 Tsd. a, CO₂ ~130 Tsd. a |

**Auswege nach Rang (Prüfer):**
1. **Größerer Planet** bei gleichem g: ~150 km (XUV 0,004), ~300 km (0,03), 1 000–2 000 km (0,2). Dann bleiben CO₂ und O gebunden und kühlen wie auf der Venus. Dichte fällt ∝ 1/R, ~300 km ist die Grenze. *Korrigiert meine Einschätzung aus 5.18 (c): 127 km reichen nicht sicher.*
2. **Wasser oben** ist der stärkste Kühler (je Molekül ~100× CO₂+O): 1 % hält bis ~0,01, 3 % bis ~0,015–0,025 W/m²; nie bei 0,1–0,2. Kostet 10–40 kg/s Wassernachschub (Eisquelle 29–47 km Radius über 300 Mio a).
3. Mehr CO₂ (10 % mit 5 % O hält bis 0,004): über der Klimagrenze, entweicht mit 12–40 kg/s.
4. Andere Kühler (O, CO, NO): keiner allein.
5. Magnetfeld: nur gegen Ionen, Dynamo unplausibel.

**Zufuhr von außen:** Langsamer Ringregen (0,8–1 km/s) ist sanft und liefert ~100 % (bestätigt). Die ganze Luft entspricht einem Hydratmond von 10,6 km; den hydrodynamischen Verlust zu ersetzen bräuchte Monde von Planetengröße. **Ein Mond aus Xenon-Hydrat ist unglaubwürdig** (hohe Sicherheit): Xe/Wasser müsste ~2,5·10⁵× kosmisch sein; bei 190–245 K Gleichgewichtstemperatur zersetzt sich Hydrat (hält nur ≲ 140–150 K); er müsste weit draußen entstehen und eingefangen werden; ein Ring, der 10 kg/s liefert, hält nur ~10⁵ a.

**Vor der dichten Luft** (bestätigt die Einschätzung aus 5.18): fast luftlos (10⁻⁷–10⁻⁴ Pa), kein flüssiges Meer (1 km verdampft in 400 a bis 40 Tsd. a), Eis nur in Kältefallen.

**Urteil der Prüfung:** Eine 10-bar-Xenonluft hält auf 63,5 km um einen echten sonnenartigen Stern nominal **einige Mio a**, im günstigsten Fall ~100 Mio a und nur beim niedrigsten XUV. Das bestätigt 5.18 in der Richtung und ist strenger.

**Spielentscheidungen (Spieler, 11. Dezember 2026)**, vorbereitet in einer Durchsicht aller Dokumente:

1. **Spielrahmen (G0):** kleine, selbst gebaute Raketen sollen weit kommen, 2–3 km/s (am 12. Dezember 2026 auf 3–4, spät 4–5 km/s angehoben, s. G0), keine riesigen Raketen. Eigene Rechnung dazu (Hohmann bei 45 km/s Bahngeschwindigkeit um den Stern): Nachbarbahnen 5 / 7 / 10 / 20 % auseinander kosten 1,1 / 1,5 / 2,1 / 3,9 km/s (Abflug + Ankunft), Startfenster alle 14 / 10 / 7,5 / 4 Grünhafen-Jahre (ein Jahr 3–7 d, also alle 1–3 Monate), Flug ~0,5 Jahre (1,5–4 d). Vom Boden bis „unterwegs“ bei 7 %: 0,9 km/s (12,7 km), 1,35 km/s (63,5 km), 1,75 km/s (127 km). **Der Hebel für das Δv ist der Bau des Systems, nicht die Größe der Heimat.**
2. **Größe (F2): 63,5 km, vorerst.** Fest wird sie, wenn der Rest passt.
3. **Luft (F6, L1): Dehnung „schwache Korona“** statt Ringmond, Wasserregen oder kurzlebiger Luft. Gewählt ist XUV alt ≲ 4·10⁻⁴ W/m² (korrigiert: vorher 5·10⁻⁴, über der Grenze 4,3·10⁻⁴ der Wärmeleitung nach 5.19-Prüfung), ~10× unter dem ruhigsten echten alten Stern, weil dort schon die Wärmeleitung reiner Xenonluft die Oberschicht kühl hält. Damit braucht die Oberschicht kein CO₂ mehr, und der Ionenabtrag fällt unter das Budget.
4. **Drehung (P2): 3:2**, Sonnentag 7–12 d; Zeit läuft echt mit Zeitraffer (Z1).
5. **Feuer (T1): keines an offener Luft.** Mehr O₂ wurde verworfen (Wasserhaushalt).

Skripte und Ausgaben des Prüfers: `pruefung/r3/blind-5.19/` (Modell `thermo.py`, dazu bigR.py, analytic.py, ion.py und die Ausgabedateien).

### 5.20 Der Stern als Leuchtkörper – und eine eigene Drehung – 11. Dezember 2026

**Frage des Spielers:** Warum laufen die Planeten mit 40–46 km/s statt ~30 km/s wie die Erde? **Antwort (eigene Rechnung):** v² = G·M/a. Ein Fusionsstern bei G = 100× wiegt ~4·10⁻⁴ M☉ und zieht (mit dem hundertfachen G) auf gleiche Entfernung ~25× schwächer als die Sonne; er leuchtet aber nur ~5·10⁻⁴ L☉, also muss Grünhafen ~40–50× näher heran. Zusammen: √(45/25) ≈ 1,4× die Erdgeschwindigkeit. Entscheidend fürs Spiel ist das Verhältnis Bahn um den Planeten zu Lauf um den Stern: Erde und Kerbin 1 : 4, Grünhafen beim Fusionsstern **1 : 55** – Übergänge zwischen Planeten wären relativ 14× teurer als in KSP.

**Entscheidung des Spielers:** Der Stern wird ein **anomaler Leuchtkörper** wie die Sonne in KSP – viel leichter als ein Fusionsstern, ohne Korona. Die schon gewählte „UV-Sonnenbrille“ (5.19) geht darin auf: **eine Anomalie statt zwei**. Dafür bleibt das System normal gebaut (Planeten verschieden warm, weit auseinander). Das Herunterskalieren des ganzen Systems (12,7 km) hatte der Spieler abgewogen und verworfen: Dort hält keine Luft ohne eine zweite Anomalie.

**Reisekosten** (eigene Rechnung, Stufe C; Hohmann, Nachbar 1,5× weiter, vom Boden ohne Luft- und Schwereverluste, Fluchtgeschwindigkeit 1,12 km/s):

| Lauf um den Stern | Abflug vom Boden | Ankunft (v∞) | zusammen |
|---|---|---|---|
| 3 km/s | 1,16 | 0,26 | ~1,4 km/s |
| 5 km/s | 1,22 | 0,43 | ~1,7 km/s |
| 8 km/s | 1,36 | 0,69 | ~2,1 km/s |
| 10 km/s | 1,47 | 0,86 | ~2,3 km/s |

**Gewählt: 6–8 km/s, Jahr 20–30 d.** Daraus (eigene Rechnung, Einstrahlung 2 200 W/m²):

| | Lauf 6 km/s, Jahr 20 d | Lauf 8 km/s, Jahr 30 d |
|---|---|---|
| Masse des Leuchtkörpers | 1,5 Erdmassen | 5,3 Erdmassen |
| Abstand | 1,65·10⁹ m | 3,3·10⁹ m |
| Leuchtkraft | 7,5·10²² W | 3,0·10²³ W |
| Anteil der Ruheenergie je Mrd a | ~0,3 % | ~0,3 % |
| Radius bei 5 500 K | ~10 700 km | ~21 500 km |
| Grünhafens Hill-Radius | ~10 000 km (157 R) | ~13 000 km (206 R) |

Am Himmel ist der Leuchtkörper ~0,75° groß (Sonne 0,53°). Ein Fusionsstern bräuchte bei G = 100× mindestens 25–35 Erdmassen.

**Die Drehung neu (eigene Überschlagsrechnung, Stufe C; Blindprüfung läuft).** Annahmen: Trägheitsmoment 0,33·MR², k₂ 0,011, Q 10–100, Anfangsdrehung 4 h (kleine Körper entstehen mit Stunden; Zerreißgrenze 8,4 min). Felsgezeit ∝ (M/a³)²; thermische Flut aus 5.14 mit dem Gezeitenfeld skaliert und für schnelle Drehung um ~50 abgeschwächt (±10×).

| Lauf, Jahr | Gezeitenfeld gegenüber dem Fusionsstern (5.14) | Gestein bremst 4 h ab in | thermische Flut wirkt in |
|---|---|---|---|
| 6–8 km/s, 10 d | 13 % | 0,15–1,5 Mrd a | 10⁷–10⁸ a |
| 6–8 km/s, 20 d | 3 % | 2,4–24 Mrd a | 4·10⁷–3·10⁸ a |
| 6–8 km/s, 30 d | 1,4 % | 12–120 Mrd a | 10⁸–10⁹ a |

- Ab einem Jahr von ~20 d überlebt eine Drehung aus der Entstehung das Planetenalter. Die thermische Flut treibt von der gebundenen Drehung weg, sie bremst eine schnelle nicht.
- **Untergrenze:** Trifft der halbe Tag eine Eigenschwingung des Meeres (je nach Tiefe ~0,3–2 h), schaukelt sich die (sonst mm–cm kleine) Flut auf und bremst. Bis die Meerestiefe entschieden ist, gilt **Tag ≥ ~4 h**.
- **Entscheidung des Spielers: Jahr 20–30 d, Tag 4–6 h, eigene Drehung** (ersetzt 3:2). Die Richtung ist frei.
- **Mein Fehler:** Die letzte Spalte zeigt selbst, dass die thermische Flut die Drehung innerhalb der ≤ 300 Mio a dichter Luft verändert. Ich habe nur ihre Richtung bedacht (weg von der Bindung) und daraus geschlossen, sie störe eine schnelle Drehung nicht. Weg von der Bindung heißt aber: schneller.

**Folgen, die neu offen sind:**
- **Ohne Korona keine aktive Phase.** Damit trägt vermutlich der Weg von innen für das Xenon (5.16): Es darf früh ausgasen und bleiben (F10).
- **Das Luftalter (A1) ist neu zu entscheiden:** Xenon und aktive Phase begrenzen es nicht mehr, nur noch der Kohlenstoff.
- Das System ist neu zu bauen (F7), jetzt mit verschieden warmen Planeten.

**Blind geprüft (Drehung; eigener Agent, nur Eingaben, Skript `pruefung/r3/blind-5.20/spin.py`, Stoffdaten aus dem Gedächtnis; Prüfstufe B).**

| | eigene Rechnung | Prüfer |
|---|---|---|
| Felsgezeit | 4 h überlebt ab Jahr ~20 d | **bestätigt**: überlebt 1 Mrd a, außer k₂/Q ≳ 10⁻³ bei 20–25 d. Neu: Die Abbremsrate hängt nur am Jahr, nicht an der Masse des Leuchtkörpers (GM/a³ = n²). k₂ 0,008–0,018 fest, 0,015–0,04 mit flüssigem Kern; Q (Andrade) 15–170 |
| thermische Flut | „bremst schnelle Drehung nicht“ | **beschleunigt sie** (sichere Richtung, Betrag ~3×): δp 12–70 Pa, Moment 0,6–8·10⁹ N·m, je Planet ~1 000× stärker als auf der Erde. Von 5 h nach 300 Mio a: Tag **40–135 min**; Endpunkt Lamb-Resonanz (15–19 min Periode) bei einem Tag von **30–40 min** |
| Schwereflut der Luft | – | vernachlässigbar (~10⁻⁵ der thermischen) |
| Meer | Tag ≥ 4 h, um Resonanz zu meiden | umgekehrt: **die Resonanz rettet den Tag.** Gleichgewichtsflut 2–8 mm. Eigenperioden: 30 m → 2,8 h global / 4,8–8,2 h Becken; 100 m → 1,5 / 2,6–4,5 h; 300 m → 0,9 / 1,5–2,6 h; 1 km → 0,5 / 0,8–1,4 h; 4 km → 0,24 / 0,4–0,7 h. Trifft die halbtägige Flut (2–3 h) eine Beckenschwingung, bremst das Meer so stark, dass es die thermische Flut ausgleicht – ein **stabiles Gleichgewicht** knapp auf der langsamen Seite der Schwingung, wie die Venus (Luft gegen Gezeit), hier mit dem Meer als Bremse |
| Abplattung, Präzession | – | 0,5–1,2·10⁻³ (Äquatorwulst 30–75 m), Präzession 4 000–13 000 a; Gezeiten treiben die Achse Richtung 0° oder 180° |
| Klima | Tag–Nacht 2–5 K | freie Luft < 1 K, Land einige K; Rossby-Zahl 0,2–0,3, 1–2 Zellen je Halbkugel |

**Urteil der Prüfung:** Ein 4–6-h-Tag hält nicht einfach so; die Luft würde ihn in ≤ 300 Mio a auf ~1 h treiben. **Er hält als Gleichgewicht, wenn das Meer flach ist:** ~180–400 m im Mittel bei Becken auf 30–70 % der Fläche, ~30–60 m bei fast globalem Meer. Tiefe Meere (≥ 0,5 km) halten ihn nicht. Andere Wege (thermische Flut 20× schwächer, dichte Luft jünger als 10–50 Mio a) sind unwahrscheinlich. Vor- und rückwärts sind beide möglich, vorwärts etwas natürlicher. **Der Tag wird damit eine Folge der Meeresform** – er wandert mit Meeresspiegel und Beckenform (ein Spielthema: alte Tageslängen im Gestein).

**Entscheidung des Spielers (11. Dezember 2026):** Das Meer wird flach (Becken auf 30–70 % der Fläche, ~180–400 m im Mittel, Knoten M1; korrigiert in 6); es hält den 4–6-h-Tag.

### 5.21 Das System um den Leuchtkörper – und der Ballonstart – 11. Dezember 2026

**Entscheidungen des Spielers:** Lauf **7 km/s**, Jahr **25 d** (Leuchtkörper 2,96 Erdmassen, a₀ = 2,41·10⁹ m, Leuchtkraft 1,6·10²³ W, Radius ~15 700 km bei 5 500 K, Grünhafens Hill-Radius ~11 600 km). **Ballonstart** als Weg ins All. **Die Liste der Körper** wie unten, mit **heißer Schwester und zweitem Riesen als Probekörpern**: Sie werden gebaut und im Spiel ausprobiert; ob sie bleiben, entscheidet der Spieler danach.

**Eigene Rechnung (Stufe C; Skripte `pruefung/r3/sys-5.21/`).**

*Was G = 100× erlaubt:*
- Felskörper bei fester Dichte: g ∝ G·ρ·R. Erdschwere bei R ~64 km (Flucht 1,12 km/s), Marsschwere bei ~34 km (0,50 km/s), Mondschwere bei ~17 km (0,24 km/s).
- Luft hält nur auf Körpern ab etwa Grünhafens Größe. Jeans-Parameter λ = v_esc²/v_th² für Xenon bei 300 K: Grünhafen 33, marsgroß 6,6. N₂ und CH₄ halten auf keinem kleinen Körper.
- **Gasriesen behalten die Fluchtgeschwindigkeit ihres echten Vorbilds** (M ∝ G^−³ᐟ², R ∝ G^−½): Neptun-Analog 0,017 Erdmassen, R ~2 500 km, g ~110 m/s², Flucht 23 km/s; Sub-Neptun 0,005 Erdmassen, R ~1 500 km, Flucht 16 km/s. Landen nie; Monde über Zünden tief im Schwerefeld oder Bremsen in der Luft.
- Unter 10 bar regnet Xenon unter ~220 K (Clausius-Clapeyron, ΔH 12,6 kJ/mol, Siedepunkt 165 K; grob). Unter 161 K ist es fest.

*Der Start durch 10 bar Xenon* (einfache Bahnrechnung: senkrechter Start, Kippprogramm optimiert, cw 0,3, Isp 300 s, Kreisbahn in 20 km Höhe; ohne Schubverlust der Düse bei 10 bar Außendruck und ohne Wellenwiderstand – eher zu günstig):

| Start | 0,3 t (Ø 0,5 m) | 2 t (Ø 1 m) | 10 t (Ø 1,6 m) | 60 t (Ø 3 m) |
|---|---|---|---|---|
| Boden | 2,89 km/s | 2,37 | 1,91 | 1,65 |
| 2 km | 1,90 | 1,64 | 1,42 | 1,25 |
| 4 km | 1,38 | 1,22 | 1,10 | 1,04 |
| 8 km | 0,95 | 0,93 | 0,91 | 0,91 |
| 12 km | 0,85 | 0,85 | 0,84 | 0,84 |

Ohne Ballon frisst schon der Weg in die Bahn den Spielrahmen G0. Ein Ballon in Xenon trägt gewaltig: am Boden ~56 kg je m³ leichten Gases, in 8 km Höhe noch ~0,8 kg. Mit dem Ballonstart (G1) hängen langsame Zeit, Ballonfeld und Hüpfer zusammen.

*Das System* (Hohmann, ab niedriger Bahn um Grünhafen; Kosten ab Ballonstart bis zur Landung, ohne Vorbeiflüge; T_eq bei Albedo 0,3 nur als Maß für die Lage):

| a/a₀ | Körper | T_eq | Ab Bahn | v∞ an | Landen | Ab Ballon gesamt | Flug |
|---|---|---|---|---|---|---|---|
| 0,4 | Glutstein: klein, luftlos, gebunden; Blei- und Zinnseen am Sonnenpunkt (~650 K; der Prüfer: Metallseen 800–1 000 K, Blei verdampft) | ~455 K | 1,28 | 2,16 | 2,18 | ~4,4 km/s | 7 d |
| 0,7 | **Probe:** heiße Schwester | ~345 K | 0,48 | 0,71 | ~0 (Luft) | ~1,4 | 10 d |
| 1 | Grünhafen; Monde ab Bahn ~0,35 km/s (eigene Rechnung; der Prüfer fand 0,13–0,26), Flug 0,5–18 h | 287 K | | | | | |
| 1,9 | kalte Schwester: Xenonregen, Seen aus flüssigem Xenon | ~210 K | 0,72 | 0,86 | ~0 (Luft) | ~1,65 | 22 d |
| 2,6 | Gürtel | ~180 K | 1,03 | 1,11 | ~1,1 | ~3,1 | 30 d |
| 4 | erster Riese, Neptun-artig | ~145 K | 1,41 | 1,29 | – | ~2,3 bis zur Ankunft | 49 d |
| 7–8 | **Probe:** zweiter Riese, Saturn-artig mit Ringen; ferner Zwerg als Mond | ~105 K | ~1,8 | ~1,3 | – | ~2,7 bis zur Ankunft | ~100–110 d |

**Die heiße Schwester** (eigene Einschätzung, nicht gerechnet): Bei 0,7 a₀ kommen im Mittel ~1 100 W/m² an; selbst Albedo 0,7 liegt über der Runaway-Schwelle. Das Meer verdampft. Ohne Kältefalle erreicht Wasserdampf die Oberschicht und entweicht (λ für H₂O bei 300 K ~4,5), CO₂ ebenso. Übrig bleibt **eine trockene Wüste unter ~10 bar Xenon, ~350–380 K**, kaum Treibhaus, Dünen in dichter Luft. Ohne Meer bremst nichts die thermische Gezeit: **Tag ~30–40 min** (Endpunkt aus 5.20), sichtbar abgeplattet. Keine Venus, sondern Grünhafen ohne Meer.

**Grünhafens Monde:** Synchronbahn bei Tag 5 h in 687 km Abstand vom Mittelpunkt. Ein kleiner Mond darunter wandert langsam nach innen (die Kiesel-Idee; wie schnell, ist offen). Ein größerer Mond bei ~3 000–5 000 km liegt sicher in der Hill-Sphäre.

**Mein Fehler beim Gespräch:** Ich nannte zwei Riesen mit je ~0,2–0,6 % der Masse des Leuchtkörpers „stabil wie Jupiter und Saturn“. Nachgerechnet liegen sie bei 4 und 7,5 a₀ dann nur ~4 gegenseitige Hill-Radien auseinander; Jupiter und Saturn haben ~8 bei 0,1 % und 0,03 %. Die Massen der Riesen müssen wohl kleiner sein (≤ 0,1–0,2 %, also Sub-Neptune), oder die Abstände größer. Das prüft die Blindprüfung.

**Blind geprüft** (eigener Agent, nur Eingaben und Fragen, Repository nicht gelesen; Skripte und Bericht `pruefung/r3/blind-5.21/`; Stoffdaten teils aus dem Gedächtnis; Prüfstufe B. Der Lauf brach einmal an einem Zeitlimit ab und wurde mit seinen Dateien fortgesetzt; ein Teil des Rasters zum Bodenstart fehlt, die Spannen decken ihn ab.)

| | eigene Rechnung | Prüfer | Grund der Abweichung |
|---|---|---|---|
| Bahnhöhe | Kreisbahn in 20 km | **erste haltbare Bahn bei 80–100 km** (492 m/s) | **mein Fehler:** Luft mit fester Skalenhöhe gerechnet; g fällt nach oben stark (bei 2 R auf ¼), die Luft reicht darum weit hinaus |
| Bodenstart 0,3 / 2 / 10 t | 2,89 / 2,37 / 1,91 km/s | 3,0–3,3 / 2,5–2,7 / 2,2–2,4 | dazu höhere Bahn, Schallnähe, Schubverlust der Düse (14–38 %) |
| Ballon 8 km | 0,93 | **1,1–1,2** (ideal 1,05) | höhere Bahn |
| Ballon für 2 t auf 8 km | „wie ein Heißluftballon“ | 2 600–3 600 m³ H₂ (Ø 17–19 m), N₂ 3 300–4 500 m³, heißes Xenon 7 000–16 000 m³; H₂ brennt in 1 % O₂ nicht (+230 K, wenn alles O₂ reagiert) | – |
| Reisen ab Bahn | Schwestern 0,48–0,72 + Landung in der Luft; Glutstein ~3,5 | heiße Schwester ~0,6, kalte ~0,85, Gürtel ~2,2, Glutstein ~3,5 (2,8–3,2 mit Vorbeiflug an der heißen Schwester), Monde 0,13–0,26 | Schwestern, Gürtel, Glutstein bestätigt; **Monde weichen ab** (eigene 0,35 – Prüfer niedriger, Grund offen) |
| Riesen | „Bremsen in der Luft“ | **Eintritt mit 12–22 km/s, für kleine Raketen unmöglich**; stattdessen Zünden in der Periapsis: Einfang 0,07–0,14 km/s, zum Mond 0,5–1,4 → Riese 1 ~2,1–2,6, Riese 2 ~2,5–3,0 ab Bahn | Wärmelast nicht bedacht |
| Masse der Riesen | 0,2–0,6 %, dann „vermutlich zu eng“ | **≤ 0,1 %** (≤ 1,77·10²² kg), bis 0,3 % mit Vorbehalt; kalte Mini-Neptune, R 900–1 350 km, 44–65 m/s², Flucht 9–13 km/s (5.25/5.26 korrigiert); H₂ halten sie leicht (Exobase 80–120 K) | bestätigt die Korrektur |
| Resonanzen | nicht gerechnet | **Riese 1 bei 4 a₀: kalte Schwester genau auf 3:1 (1,92 a₀), Gürtel auf 2:1 (2,52 a₀).** Riese 1 nach ~4,5 a₀, Riese 2 nach ~8 a₀ (Periodenverhältnis 2,37) – oder kalte Schwester nach 1,8 und Gürtel nach 2,3 | neu |
| kleiner Mond innerhalb der Synchronbahn | „fällt langsam“ | **fällt in 0,04–60 Mio a bis zur Roche-Grenze**; über 1 Mrd a nur, wenn er jung ist oder kleiner als ~1 km | neu |
| kalte Schwester | ~210 K, Xenonregen, Seen | Boden ~205–255 K; Xenon kondensiert bei 10 bar unter ~220 K; **die kalten Stellen setzen den Druck: ~2–8 bar, typisch 3–5 (das gilt bei 187–200 K; bei 205 K sind es ~6 bar, Frage 76)**; Wolken, Regen und Seen an Pol und Nachtseite, wie Titan; Eis schwimmt. **Hydrat:** schon ~80 m Wasser (globale Schicht) binden die ganzen 10 bar Xenon; Hydrat ist dort ab 0,005–0,1 bar stabil (Sicherheit gering) | neu: Druck und Hydrat |
| heiße Schwester | trockene Xenonwüste 350–380 K, Tag 30–40 min | Runaway bestätigt (337–786 W/m² absorbiert, außer Albedo ≥ 0,7); Meer entweicht in 0,25–8 Mio a; Boden 350–450 K; Tag ~0,5–2 h in ~Mio a. **Aber: Hauttemperatur 265–290 K – liegt die Exobase nahe daran, verliert sie das Xenon in ≪ 1 Mrd a** | neu: Xenonverlust |
| Glutstein | Blei- und Zinnseen, ~650 K | gebunden in 3 Mio–0,8 Mrd a (wahrscheinlich); Gestein ~700 K, Metallseen 800–1 000 K (Metall strahlt im IR schlecht). **Blei verdampft (~830 km je Mrd a bei 700 K) und schlägt sich als Bleifrost auf der Nachtseite nieder; stabil sind Seen aus Zinn (flüssig auf 37 % der Fläche), Gallium, Indium** | neu |

**Der dünnste Faden – auch für Grünhafen:** Der Jeans-Verlust von Xenon hängt extrem an der Temperatur der Exobase: 0,005 % je Mrd a bei 200 K, 0,3 % bei 220 K, 9 % bei 240 K, bei ≥ 260 K ist die ganze Luft weg. Grünhafens Hauttemperatur liegt bei Albedo 0,5 um 222 K; ohne Röntgen- und EUV-Licht ist eine Exobase unter ~230–240 K plausibel, aber nicht gerechnet (vgl. 5.16, 5.18, 5.19). **Nebenbefund:** 1 % O₂ entweicht in ~10⁵ a (bestätigt L9); Wasser hält die Kältefalle.

**Urteil:** Ballonstart und Reisen tragen den Spielrahmen (damals 2–3 km/s, heute 3–4); Grünhafens Weg in die Bahn liegt ab Ballon bei 1,1–1,2 km/s, danach kosten Monde und Schwestern je unter 1 km/s, die Riesen samt Mond 2,3–3,5 km/s (korrigiert in 5.26). Zu entscheiden: Lage der Riesen, der kleine Mond, das Wasser der kalten Schwester, die Luft der heißen Schwester.

### 5.22 Einschlaggeschwindigkeiten beim Leuchtkörper – 12. Dezember 2026

**Frage:** Die 40–64 km/s aus 5.16 und 5.18 galten für den Fusionsstern (Lauf 40–46 km/s). Was gilt mit 7 km/s Lauf? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skript und Ausgabe `pruefung/r3/einschlag-5.22/`.

**Annahmen:** Öpik-Näherung (Grünhafen auf Kreisbahn, Körper auf ungestörter Kepler-Bahn, v∞ aus a, e, i), Aufschlag v² = v∞² + v_esc² mit v_esc = 1,116 km/s, Bahnen nur, soweit sie Grünhafens Bahn kreuzen. Keine N-Körper-Rechnung, keine Resonanzen, die Bahnverteilungen sind Annahmen, nicht Folgen des Systems. Die Schwellen für Verdampfen und Luftverlust stehen aus dem Gedächtnis (Stufe C).

| Herkunft | v_imp (10 / 50 / 90 %) | in v_esc |
|---|---|---|
| lokale Trümmer (a 0,8–1,3 a₀, e ≤ 0,15, i ≤ 10°), auch Auswurf der Nachbarplaneten | 1,2 / 1,4 / 1,7 km/s | 1,1–1,5 |
| Gürtel (2,2–3,0 a₀, e ≤ 0,7, i ≤ 15°) | 2,6 / 3,4 / 4,3 | 2,4–3,8 |
| Streukörper der Riesen (3–9 a₀, e ≤ 0,9, i ≤ 30°) | 3,7 / 5,2 / 6,9 | 3,3–6,1 |
| Kometen (10–100 a₀, e ≤ 0,99, alle Neigungen) | 6,5 / 12 / 16 (rückläufig bis ~16) | 6–14 |

Statt **36–57** mal die Fluchtgeschwindigkeit sind es meist **1–6**; nur seltene rückläufige Kometen liegen bei 10–14.

**Was daraus folgt (Stufe C):**
- **Die Luft schützt kleine Körper.** Die Luftsäule (10 bar, ~1·10⁵ kg/m²) bremst Körper bis etwa **100 m (Eis), 35 m (Stein), 13 m (Eisen)** Durchmesser merklich. Ein Felsbrocken von 1 m sinkt danach mit ~25 m/s (Endgeschwindigkeit in 58 kg/m³). **Die Kandidaten „sanfter Staub“ (5.16 a) und „langsame Körper“ (c) tragen damit besser als gedacht.**
- **Lithopanspermie** zwischen Nachbarplaneten ist wieder möglich: Auswurf trifft mit ~1,3–1,5 km/s ein und wird in der dichten Luft gebremst; die Heizenergie (~10⁶ J/kg) liegt unter der Verdampfungswärme von Gestein (~10⁷ J/kg), das Innere von Zentimeter- bis Meterbrocken bleibt kühl. Ob Mikroben den Start durch 10 bar überstehen, ist offen. Die Aussage in B9 „gibt es nicht“ fällt weg.
- **Große Körper** (über ~100 m) schlagen mit 3–7 km/s auf: Eis verdampft dabei großenteils (Schwelle ~2–3 km/s), Silikat teilweise. Ob das Luft abträgt oder dazugibt, hängt an Größe und Menge; mit 3–6 v_esc ist es nicht mehr eindeutig Verlust wie bei 40 v_esc. **Das ist nicht gerechnet.**
- **Nicht gelöst:** Die Herkunft ändert sich nicht – Xenon müsste im Körper stecken (5.19: Xe/Wasser ~2,5·10⁵× kosmisch bei einem Hydrat-Mond), und Xenon-Eis hält nur unter ~90–140 K. Bei 3–7 km/s Aufschlag wird es freigesetzt, ob es bleibt, hängt an der Exobase (5.21: 222 K bei Albedo 0,5, „dünnster Faden“). Die nötige Luftmasse ist ~5·10¹⁵ kg (0,09 % des Planeten), die Entweichenergie ~3·10²¹ J.

**Folgen für die Karte:** F10 war X (Quelle des Xenons offen; seit 12. Dezember D), aber der Grund „Einschläge sind zu schnell“ entfällt; Weg „von innen“ ist nicht mehr der einzige. B9: Lithopanspermie wieder offen.

**Blind geprüft** (eigener Agent, nur Setzungen und fünf offene Fragen, Repository nicht gelesen; Skripte, Ausgaben und Bericht `pruefung/r3/blind-5.22/`; Stoffdaten teils aus dem Gedächtnis; eigener N-Körper-Code in C, 5 Planeten, ~800 Testkörper je Quelle, 10⁵ a, Schritt 1 d, Energiefehler nicht geprüft; Prüfstufe B. Im Skript 08 steht eine Zeile „gelöst im Ozean“ mit Einheitenfehler; der Bericht nennt den richtigen Wert, ~5·10¹⁴ kg Xenon, ~10 % der Luft. Die sehr großen Rohläufe `nb_m*_s*.out` liegen nur zum Teil im Ordner.)

| | eigene Rechnung (Stufe C) | Prüfer | Grund der Abweichung |
|---|---|---|---|
| Aufschlag, lokaler Auswurf und Gürtel | 1,4 / 3,4 km/s (Median) | **1,5–5 km/s, Median 2–4, also 1,3–4,5 v_esc**; Mindestwerte aus Hohmann: heiße Schwester 1,29, kalte 1,51, Gürtel 1,80, Riese 1 2,21, Glutstein 2,04 | im Kern **bestätigt**; meine Verteilungen waren gleichverteilt gewählt, seine kommen aus Hohmann und N-Körper |
| Streukörper der Riesen | 3,7–6,9 km/s | **werden ausgeworfen:** 95 % in 10⁵ a, weniger als 10⁻⁵ treffen Grünhafen (Θ_Safronov 8–13) | **mein Fehler:** Diese Population gibt es für Grünhafen praktisch nicht |
| Kometen | 6,5–16 km/s | 6–17 km/s, nur wenn es eine Oortwolke gibt | bestätigt, Annahme offen |
| Öpik-Näherung | als gegeben benutzt | trägt für Raten und Fokussierung (~35 % Fehler an einer Testbahn); als Quelle der Bahnelemente nicht, weil sie sich entwickeln (Median Auswurf heiße Schwester 1,7 → 2,5 km/s) | neu |
| Bremsgrenze (sanft, < ~100 m/s am Boden) | Stein 35 m, Eis 100 m, Eisen 13 m | Stein ≲ 10–30 m, Eis ≲ 30 m, poröses Kometeneis ≲ 100 m, Eisen ≲ 3 m; Endgeschwindigkeit bei 1 m: Stein 28 m/s, Eisen 45, Eis 15 | Stein bestätigt; **Eis und Eisen waren zu günstig** (Faktor 3–4) |
| Eintrittshitze | – | Gas am Staupunkt 6 500 K; Oberfläche ~1 150 K (1 cm) bis 3 300–4 200 K (1 m); Ablation nur mm; Erwärmung im Mittel ~30 K, höchstens ~100 K; ~13–18 g; **Inneres bleibt kalt** | bestätigt **Lithopanspermie** (ungerechnet: Startstoß, Strahlung über 10⁵ a) |
| Luftverlust durch große Einschläge | „nicht mehr eindeutig Verlust, nicht gerechnet“ | Verlust ab D ≳ 0,2–1,4 H: 2,8 km bei 1,3 km/s, 1,1 km bei 3 km/s, 0,35 km bei 15 km/s; **netto Verlust**, sobald Einschläge über ~1 km vorkommen; Lieferung nur bei Xenon-Anteil des Körpers ≳ 2–50 % | neu |
| Xenon-Inventar | ~5·10¹⁵ kg | 8,4·10⁻⁴ der Planetenmasse = **~175 × die Xenonmenge, die Gestein bei solarer Zusammensetzung höchstens enthält**, ~740 × Gestein plus Eis | neu |
| Lieferbudget der Quellen | – | 10¹²–3·10¹⁷ kg in 1 Mrd a; nötiger Xenon-Anteil ≳ 2 % bis > 100 %; reale Körper 10⁻¹¹–3·10⁻⁶ | neu |
| Ankunft des Xenons | – | bei 1,3–2,5 km/s kommt es weitgehend an, ab ~4–5 km/s entweicht ein wachsender Anteil | neu |
| Nebelgas-Einfang | – | scheitert: Bondi-Radius 27 km < Planetenradius | neu |
| Stabilität | Resonanzen nur gerechnet | Gürtel 2,6 auf der 2:1-Lücke von Riese 1 bei 4,0, kalte Schwester nahe 3:1; bei Riesen an der Massenobergrenze werden 23 % des Gürtels (2,0–3,0 a₀) in 10⁵ a ausgeworfen | bestätigt 5.21 |

**Urteil der Prüfung:** Die Geschwindigkeiten sind nicht mehr das Problem, **die Menge ist es:** 5·10¹⁵ kg Xenon sind rund 175-mal so viel, wie solares Gestein enthält. Lieferung durch Einschläge bräuchte Körper mit ≳ 2 % Xenon, reale Körper haben 10⁻¹¹ bis ~3·10⁻⁶. Auswege nach Rang (Prüfer): (1) **natives Xenon durch Setzung** (Material ≥ 200 × solar je Gestein), die einzige konsistente Erklärung; (2) **ein einzelner Körper aus Xenon-Hydrat oder -Eis** von 9–15 km Radius bei 1,3–2 km/s, als Ankunft konsistent, seine Herkunft erfunden; (3) Kometenregen aus dem Eisgürtel nach einer Riesen-Instabilität, erklärt das späte Alter, bräuchte ≳ 2 % Xenon im Eis; (4) Übertragung der Schwesteratmosphäre, Nebelgas-Einfang oder Zerfall: ausgeschlossen. Wasser (9·10¹⁶ kg = 1,5 % der Planetenmasse) ist nativ plausibel, per Komet nur im äußersten Fall.

**Folgen:** F10 war X und wurde zur **Setzungsfrage** (seit 12. Dezember D) (Herkunft des Xenons, gehört zu U3 und F9; Entscheidung des Spielers). B9: Meterbrocken von den Nachbarplaneten kommen kühl an. F7: Die Resonanzen sind bestätigt, die Vorschläge 4,5 und 8 a₀ gewinnen, oder leichtere Riesen. Einschläge über ~1 km tragen netto Luft ab; ein ruhiges System braucht wenige davon.

### 5.23 Das schwindende Meer bei Luft von ~1 Mrd a – 12. Dezember 2026

**Frage:** Mit A1 (Luft so alt wie der Planet) verbraucht der Sauerstoffverlust Wasser. Wie viel bleibt nach 1 Mrd a, und was wird aus dem 4–6-h-Tag, den ein flaches Meer hält? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skript und Ausgabe `pruefung/r3/meer-5.23/`.

**Annahmen:** A = 5,07·10¹⁰ m², g 9,81; O₂ 1 % bei 10 bar = 1,26·10¹³ kg (korrigiert, Nachtrag A1; vorher 5,2·10¹³), Verweilzeit 0,7–1,3·10⁵ a (L9, passt zu diesem Inventar); O₂ wird nachgeliefert, indem Kohlenstoff vergraben wird (CO₂ + x H₂O → organischer Kohlenstoff + O₂, x = 0,5–1 mol Wasser je mol O₂, mit Wasserstoffverlust bis 2); Gesamtwasser W₀ = 9·10¹⁶ kg (1,5 % der Planetenmasse, global 1 780 m, 5.22); heutiges Meer nach M1 (30–70 % der Fläche, 180–400 m) = 2,7·10¹⁵–1,4·10¹⁶ kg; Tag = 2 × Beckenperiode des Meeres aus 5.20. Die Rate wird als konstant angesetzt.

**Befunde:**
1. **Der O₂-Verlust passt zu L9.** Mit dem richtigen Inventar (1,26·10¹³ kg) folgen 3,1–5,7 kg/s für O₂ (L9: ~10 kg/s zusammen mit CO₂). Mein erster Wert (12–24 kg/s) hatte das Inventar um Faktor 4,1 zu groß angesetzt; der Widerspruch war ein Rechenfehler.
2. **Kohlenstoff:** Für 1 Mrd a werden bei 3,1–5,7 kg/s O₂ (0,25–0,375 kg C je kg O₂) **2,5–6,8·10¹⁶ kg Kohlenstoff** vergraben, das sind **0,4–1,1 % der Planetenmasse** bzw. **1,2–3,3 % des Silikats**. Das passt zu A1 (1,2–3,3 %, korrigiert) und verlangt, dass der Vorrat oxidiert vorliegt (Frage 75).
3. **Wasser:** Bei 3,1–5,7 kg/s O₂ und 0,5–1 mol Wasser je mol O₂ (0,28–0,56 kg je kg O₂) reicht W₀ = 9·10¹⁶ kg **0,9–3,3 Mrd a**. Meine erste Angabe (0,1–1 Mrd a) war mit dem falschen Inventar gerechnet. Das Wasser ist damit kein harter Engpass mehr; das heutige Meer dagegen schon (Befund 4).
4. **Verlauf bei konstanter Rate:** Das Meer ist früher ~3,5 km tief (Becken auf 50 % der Fläche), nach 0,5 Mrd a ~1,8 km, heute 180–400 m und **in 30–260 Mio a trocken** (Standard ~100 Mio a). Der Verlauf davor war mit der alten, viermal zu hohen Rate gerechnet. Die Gegenwart liegt dann in der **Spätzeit des Meeres**. Das ist die Folge der Setzung A1 plus M1, nicht eine Annahme.
5. **Der Tag wandert mit dem Meer** (5.20: Tag = 2 × Beckenperiode): bei 4 km Tiefe ~1 h, bei 1 km 1,6–2,8 h, bei 300 m 3–5 h, bei 100 m 5–9 h, bei 30 m ~10–16 h. Der Tag war früher kürzer und wird länger; ob die Drehung dem Meer folgen kann (Bremszeit des Meeres gegen die Tiefenänderung), ist nicht gerechnet. **Alte Tageslängen im Gestein** sind damit ein Fund; 4–6 h gilt für heute (M1).

**Was daraus folgt (Stufe C, ungeprüft):** Mit dem korrigierten Inventar trägt A1 knapper, als 5.23 zuerst zeigte (siehe Urteil). Möglichkeiten für den Spieler: (a) **das Meer stirbt**: Grünhafen ist am Ende des flachen Meeres (Zivilisation der Spätzeit, Meer bald trocken); (b) **oxidierter Kohlenstoff und mehr Wasser gesetzt** (Frage 75); (c) **weniger O₂-Verlust** – zu rechnen, ob die fehlende Korona ihn senkt (L9). **Nächster Schritt:** die Zweitrechnung mit dem neuen Inventar (Frage 75).

**Blind geprüft** (eigener Agent, nur Setzungen und fünf offene Fragen, Repository nicht gelesen; Skripte, Ausgaben und Bericht `pruefung/r3/blind-5.23/`; Stoffdaten aus dem Gedächtnis, keine Quellen nachgeschlagen; Prüfstufe B).

| | eigene Rechnung (Stufe C) | Prüfer | Grund der Abweichung |
|---|---|---|---|
| O₂-Verlust | 3,1–5,7 kg/s (korrigiert; vorher 12–24) aus Vorrat und Verweilzeit 0,7–1,3·10⁵ a | Verlustmodell (Jeans + Diffusion durch Xenon, Hunten-Grenze): **6·10⁷–4·10⁸ kg O₂/a (2–13 kg/s)**, Verweilzeit 1,3–9·10⁵ a, kaum abhängig von T_exo und Kzz, **linear im O₂-Anteil**; nichtthermisch nur 1–2·10⁶ kg/a | **Der Widerspruch zu L9 ist gelöst** (Nachtrag A1: der Prüfer rechnet mit demselben Inventar, Rate × Verweilzeit = 5,2–5,4·10¹³ kg; seine Bestätigung zu L9 ist deshalb nicht unabhängig): L9 (~10 kg/s) liegt in der Spanne des Prüfers; mein Wert war oben, weil ich die kürzeste Verweilzeit nahm. Ein zweiter Weg (Vorrat, erdähnliche Senken) gibt 10⁶–10⁷ kg/a – Faktor 30–300 weniger, nicht vereinbar |
| Kohlenstoff in 1 Mrd a | 5,7–13,7 % des Silikats | 0,25–0,375 kg C je kg O₂; bei 6·10⁷–6·10⁸ kg/a **1–13 % des Silikats** (0,3–3,8 % der Planetenmasse) | bestätigt; Stöchiometrie genauer (Graphit 0 Wasser, Kerogen CH 0,225, CH₂O 0,56, H₂-Verlust 1,125 kg Wasser je kg O₂); mit 1,26·10¹³ kg sinkt der Anteil um Faktor 4,1 (Nachtrag A1) |
| **Neu: Oxidationszustand** | – | **Der Kohlenstoff muss als oxidierter Vorrat (CO₂/Karbonat) vorliegen**, sonst liefert das Vergraben keinen O₂. Bei 10⁸ kg O₂/a sind das ~1,8 % Kohlenstoff des Silikats, als Karbonat ~15 % (die ursprünglichen 14 % des Prüfers stimmen, Nachtrag 7 B), bei 6·10⁸ rund 11 % Kohlenstoff. **Tragbar über 1 Mrd a ist nur L ≲ 5·10⁶ kg O₂/a**; Rückführung durch Vulkanismus ist wegen der Planetengröße klein | neu, entscheidend |
| Wasser | 0,1–1 Mrd a bis W₀ verbraucht | bei c_w = 0,56 und L = 1,6·10⁸ kg/a in 1 Mrd a aufgezehrt; **Obergrenze der mittleren Rate ~1–1,5·10⁸ kg O₂/a** | bestätigt |
| Meer | in 30–260 Mio a trocken (korrigiert) | heutiges Meer 1,5·10¹⁵–1,1·10¹⁶ kg ist bei L = 10⁸ in 30–470 Mio a leer (Standard ~110 Mio a), mit Rückkopplung 10–30 % länger; bei L ≤ 3·10⁷ konsistent mit dem Inventar | bestätigt, Spanne breiter |
| Wasser im Gestein | – | Poren und Hydrate fassen 10¹⁶–10¹⁷ kg; das Gesamtwasser kann ganz im Gestein liegen, das Meer wäre nur 2–12 % davon; Rückkehr nur über Vulkanismus (≤ 10⁵–5·10⁷ kg/a) | neu |
| Tageslänge | Tag = 2 × Beckenperiode, wandert mit der Tiefe | Eigenperioden bestätigt (±10 %); Gleichgewichtstag bei 300 m 4,6 h, 200 m 5,6 h, 100 m 7,9 h, 30 m 14,5 h (D ∝ h^−½); **die Drehung folgt dem Meer** (Relaxation 7·10⁴–1,3·10⁶ a); **fällt die Meeresfläche unter ~25 % der Planetenfläche, bricht das Gleichgewicht, und die Luft beschleunigt die Drehung**; mit L₀ = 3·10⁷ war der Tag vor 1 Mrd a 3,2 h, vor 0,5 Mrd a 4,4 h, in 250 Mio a kein Gleichgewicht mehr | bestätigt, neu: Bruch bei zu kleiner Fläche |
| Xenon-Rückhalt | Exobase < 230–240 K | hält 1 Mrd a nur bei T_exo ≲ 270 K (Lebensdauer 280 K: 3,7·10⁸ a, 300 K: 10⁸ a) | strenger als „≲ 280 K“ |

**Fehler des Prüfers (hier gestellt, nicht gefunden):** Er meldet „2,96 Erdmassen, 7 km/s und 25 d passen nicht zusammen“, „Zentraldruck 17 MPa“ und „der Körper ist innen so kalt wie die Oberfläche“. **Alle drei folgen daraus, dass er G echt statt 100 × rechnete** (mit G = 100 × gilt v² = G·M/a, 1,77·10²⁵ kg bei 2,41·10⁹ m ergeben genau 7 km/s und 25 d; der Zentraldruck ist 1,7 GPa; die Gleichgewichtsflut ~5 mm ist von G unabhängig und richtig, sein Fall B mit 0,35 m entfällt). **Mein Fehler im Auftrag:** Ich gab Uran und Thorium (25–45 ppm U, Th/U ≈ 4) nicht mit; er nahm erdähnliche Radioaktivität, daher „Provinz braucht eigene Wärmequelle“ – das gilt nicht, die Setzung P0/P1 deckt sie. Seine Aussagen zu Wärme, Druck und Hydrat im Inneren sind deshalb nicht zu übernehmen.

**Urteil:** Die Luft von ~1 Mrd a mit 1 % O₂ ist mit dem korrigierten Inventar **knapp tragbar**, wenn der Planet einen oxidierten Kohlenstoff-Vorrat von **etwa 1–3 % der Schale** hat (Frage 75). Ohne Vorrat wäre der O₂-Verlust (9,8·10⁷–1,8·10⁸ kg/a, über 1 Mrd a 1–1,8·10¹⁷ kg) nicht zu decken; er liegt 20–36× über der Grenze ≲ 5·10⁶ kg/a, die ein reiner Eigenvorrat zuließe. Das Meer reicht nur 30–260 Mio a. Möglichkeiten nach Rang (Prüfer, ergänzt): (1) **die Luft jünger** (≲ 300 Mio a): der Aufwand schrumpft im selben Maß; (2) **oxidierter Kohlenstoff und Wasser gesetzt** (Vorrat 1–3 % der Schale, Frage 75); (3) O₂-Anteil senken (kollidiert mit B7); (4) stärkere innere Wärmequelle (nicht nötig, P0/P1 gesetzt); (5) leichteres Hintergrundgas statt Xenon (gibt die Xenon-Setzung auf). **Folge für A1:** Die Entscheidung „Luft so alt wie der Planet“ (12. Dezember 2026) steht und trägt mit (2). **Zu prüfen bleibt:** die Zahlen der O₂-Geschichte (Frage 75), ob die Diffusionsgrenze hält, die Eintrittsrechnung, die Xenon-Exobase.

### 5.24 Stetiger Eintrag von Kohlenstoff und Wasser von außen – 12. Dezember 2026

**Frage (Spieler):** Statt Karbonat im Planeten: Kann kleines Material (1-m-Karbonatsteine mit etwas Wasser oder Ähnliches) regelmäßig auf Grünhafen fallen und den Kohlenstoff und das Wasser für 1 Mrd a Luft (5.23) nachliefern? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skript und Ausgabe `pruefung/r3/zufuhr-5.24/`.

**Annahmen:** nötiger Eintrag aus 5.23 (Prüfer): O₂-Verlust 6·10⁷–4·10⁸ kg/a, je kg O₂ 0,3125 kg Kohlenstoff (als CO₂ geliefert 1,15 kg) und 0,2–1,1 kg Wasser; Einschlagswahrscheinlichkeit nach Öpik mit Monte Carlo (Planet auf Kreisbahn, gemittelt über sein Perihel-Argument und seine Phase, R_eff mit Fokussierung); als Gegenprobe derselbe Code für die Erde (a 1,3 AU, e 0,4, i 10°: 4,6·10⁻⁹ je Jahr, bekannt 10⁻⁹–10⁻⁸); Lebensdauer der Kreuzer 10⁵–10⁷ a angenommen, nicht gerechnet; Stoffwerte aus dem Gedächtnis; Festigkeit von Eis 10⁵–3·10⁶ Pa, Stein 3·10⁷ Pa.

| Größe | Ergebnis |
|---|---|
| Nötiger Eintrag | Karbonat 1,6·10⁸–10⁹ kg/a (bei 1 m: 1 Stein je 43–290 s, über Grünhafen verteilt), oder CO₂-Wassereis 8·10⁷–9·10⁸ kg/a; in 1 Mrd a **1–8 km Karbonatschicht** oder 8·10¹⁶–9·10¹⁷ kg Eis (Kugel R 27–61 km) |
| Einschlagswahrscheinlichkeit je kreuzendem Körper | Gürtel (a 2,6, e 0,65–0,85): 1,3·10⁻⁸–3,4·10⁻⁹ je Jahr, v_imp 3,1–7,0 km/s; Streubahnen der Riesen (4,5): 2,8·10⁻⁹–9·10⁻¹⁰; (8): 5,6·10⁻¹⁰. Unabhängig von der Masse des Körpers |
| Treffer je Körper in seiner Kreuzerzeit | 10⁻⁴ (Lebensdauer 10⁵ a) bis 5·10⁻² (10⁷ a) |
| **Verbrauchtes Reservoir in 1 Mrd a** | **1,7·10¹⁸ kg** (günstigster Fall: 6·10⁷ kg O₂/a, Kreuzerzeit 10⁷ a) bis **> 10²⁰ kg** (Kreuzerzeit 10⁵ a), bei 4·10⁸ kg O₂/a ×7 |
| Vergleich | Erd-Hauptgürtel auf diese Welt skaliert (G^−3/2) ~2,4·10¹⁸ kg; Grünhafen selbst 5,9·10¹⁸ kg; Karbonat im Planeten (5.23, korrigiert): 1–3 % des Silikats = 2·10¹⁶–6·10¹⁶ kg |
| Eintritt, 1 m | Endgeschwindigkeit Stein 25 m/s, Wassereis 15, CO₂-Eis 18, poröses Eis 10. **Eis zerbricht** (Staudruck = Festigkeit) in 10–16 km Höhe, **Stein** in ~5 km; Ablation je nach Wärmeanteil (1–30 %): Wassereis 1–33 %, CO₂-Eis 5–100 % der Masse; Stein landet |

**Befunde:**
1. **Eintritt und Wirkung der Steine sind harmlos.** Die Heizenergie im Mittel (10⁸ W) ist gegen das Sonnenlicht (10¹⁷ W) nichts; der Himmel hätte alle paar Minuten einen Meteor; Eis zerfällt hoch oben, CO₂ und Wasser bleiben in der Luft; Karbonat landet als Stein.
2. **Die Menge ist das Problem.** Von dem Material, das in die Kreuzerbahnen kommt, trifft nur ein Bruchteil (10⁻⁴–5·10⁻²) Grünhafen, der Rest wird ausgeworfen oder trifft anderes. Dafür muss ein Reservoir von **1,7·10¹⁸ bis über 10²⁰ kg** (CO₂-Wassereis oder Karbonat) liegen – **das 6–600 fache der in-planet-Setzung** und mindestens so viel wie der natürliche Gürtel dieser Skala. **Die Setzung ist also nicht billiger, sondern teurer** als Karbonat im Planeten; sie lohnt nur erzählerisch.
3. **Die Riesen verkürzen die Kreuzerzeit.** 5.22 (blind): 95 % der gestreuten Körper werden in 10⁵ a ausgeworfen; mit Θ_Safronov 8–13 liegt die Kreuzerzeit näher an 10⁵–10⁶ a, die Treffer je Körper bei 10⁻⁴–10⁻³ und das Reservoir bei 10¹⁹–10²¹ kg. Nur ein Gürtel mit Körpern, die 10⁷ a lang kreuzen (wie bei der Erde) trägt, und das braucht leichte Riesen.
4. **Die Chemie spricht für CO₂-Eis, nicht für Karbonat.** Gelöstes Karbonat lässt überschüssiges Kalzium und Alkalinität zurück; oxidierter Kohlenstoff als CO₂ im Wassereis liefert beides (Kohlenstoff und Wasser) ohne Rest, braucht aber ein Reservoir im äußeren System.
5. **Ein lokaler Weg** wäre effizienter: Ein Mond oder Ring, der auf Grünhafen fällt, liefert fast alles (Wirkungsgrad ~100 %), aber 10¹⁷ kg Eis sind ein Körper von 30–40 km Radius, also mehr als die Hälfte des Planeten. Der kleine Mond (F7) ist viel kleiner.

**Urteil (Stufe C):** Stetiger Eintrag von außen ist physikalisch möglich und gibt ein hübsches Bild, aber sechs- bis mehrhundertmal teurer als Karbonat im Planeten. **Blind geprüft, bestätigt und schärfer: siehe unten.**

**Blind geprüft** (eigener Agent, nur Setzungen mit G = 100 × und U/Th im Auftrag, Repository nicht gelesen; Skripte, N-Körper-Läufe, Ausgaben und Bericht `pruefung/r3/blind-5.24/`; Stoffdaten aus dem Gedächtnis; Prüfstufe B, N-Körper bis 0,3–1,5 Mio a, nicht 1 Mrd a).

| | eigene Rechnung (Stufe C) | Prüfer | Urteil |
|---|---|---|---|
| Einschlag je Jahr und kreuzender Körper | 0,5–13·10⁻⁹ (Öpik, Monte Carlo) | **1,3–3,2·10⁻⁸** (Öpik-Wetherill entlang N-Körper-Bahnen; Gegenprobe Erde ×2, Brute-Force 1,05 ± 0,09) | bestätigt (Faktor 2–3, höher) |
| Lebensdauer unter den Riesen | angenommen 10⁵–10⁷ a | riesengekoppelt (Aphel > 3,5 a₀): Median ~10⁴ a, 82 % ausgeworfen, 12 % vom Zentralkörper verschluckt; innere Kreuzer (Aphel < 3 a₀) ≥ 10⁶ a, 33 % nach 1,5 Mio a noch da; mit leichten Riesen (10⁻⁴) 47 % nach 0,5 Mio a | **meine Annahme 10⁵–10⁷ a gilt nur für innere Bahnen**; zweigipflig |
| Treffer je Startkörper | 10⁻⁴–5·10⁻² | 3,5·10⁻⁴ (schwere Riesen, 0,3 Mio a), 2,5·10⁻³ (leichte), 1,6·10⁻² (innere, 1,5 Mio a) | bestätigt |
| Kreuzermasse ständig | 1,7·10¹⁶–2,9·10¹⁶ kg | 2,6·10¹⁵–6,4·10¹⁶ kg | bestätigt |
| **Quellmasse in 1 Mrd a** | 1,7·10¹⁸ – > 10²⁰ kg | **Gürtel 2·10¹⁹ kg (günstigster Fall) bis 5·10²¹; plausibel 10²⁰–10²¹ kg = ~17–170 Grünhafen-Massen**, Reservoir (Eis, 12–30 a₀) **10²⁶–10²⁷ kg, unmöglich** | bestätigt, schärfer: mein günstigster Wert war zu niedrig |
| Gürtel speist nicht | – | Kern 2,4–2,6 a₀: 0 von 93 Körpern in 1 Mio a verloren, die Ränder (≤ 2,35 und ≥ 2,68 a₀) leeren sich in 10–20 Mio a; Eisreservoir bei 12–30 a₀: 0 von 300 verloren | neu: **Resonanzen speisen nicht dauerhaft** |
| Eintritt 1 cm–100 m | Stein bis ~5 km, Eis zerbricht in 10–16 km | alles wird bei 2,3–4,7 km/s in 0–15 km Höhe gebremst; 1 m Karbonat in 1,9 km; 30 und 100 m Luftsprengung (100 m: 7·10¹⁵ J ≈ 1,7 Mt); 9–27 % Ablation (bei c_H 0,5 mehr); Rest Splitt und Staub; Energie 0,7–7 ppm der Einstrahlung | bestätigt; neu: **die Masse trägt der größte Körper, Luftsprengungen alle 2–20 a bei 100 m** |
| Chemie | CO₂-Eis sauber, Karbonat lässt Kalzium zurück | **Karbonat liefert nur mit Entgasung** (CaCO₃ + SiO₂ → CaSiO₃ + CO₂, Tiefe ~900 K bei 3,7–5,9 km, 10⁷ a Verzögerung), sonst 4,67 kg CaO je kg C; Rest als Gestein 1,4–14 % der Planetenmasse; CO₂-Eis nicht lieferbar (Sublimation 0,2–5 m/a) | bestätigt, schärfer |
| Wasser je kg O₂ | 0,2–1,1 | 0,38–0,56 (1,1 ist Obergrenze) | enger |

**Eintrag der Fehler:** Dieses Mal waren G = 100 × und U/Th im Auftrag; keine Kennzeichnung eines Prüfer-Fehlers nötig. Zu prüfen bleibt: Seine Läufe mit schweren Riesen (μ = 10⁻³, 1,77·10²² kg) lassen die Exzentrizität Grünhafens bis **0,067** (Lage 4,25/7,5 a₀) bzw. 0,026 (4/8 a₀) und die der kalten Schwester bis 0,06 steigen (nur 0,3 Mio a). Das widerspricht „nahezu kreisförmig“ und ist ein Hinweis, die Riesen **leichter** zu setzen (Frage 64, offene Punkte der Systemauslegung). Sein Satz „g ändert sich um > 10 %“ gilt nur, wenn die Karbonatmasse zum Planeten **dazukommt**; als Zusammensetzung im Planeten (ohne zusätzliche Masse) gilt er nicht.

**Rang der Auswege (Prüfer, ergänzt):** (1) **größerer Vorrat im Planeten**, ≥ 1 Gew.-% C in der Gesteinsschale (Karbonat oder organisch), Rückweg durch Entgasung im Wärmefluss; keine zusätzliche gesetzte Masse; (2) **geringerer Verlust** (kältere Exosphäre; Verlust ∝ O₂-Anteil); (3) kleiner Mond oder Ring als **Einmalschub** für eine junge Biosphäre (Dauer 0,04–60 Mio a, nicht 1 Mrd a); (4) Gürtel nur als Zusatz, ≥ 10²⁰ kg; (5) Staub (µm) als Nebenzufluss (Poynting-Robertson-Zeit 8·10³ a für 1 µm); (6) Komet und CO₂-Eis verwerfen.

**Urteil (Stufe B):** Ein **stetiger Eintrag von außen trägt in dieser Anordnung nicht**: Er braucht ~17–170 Grünhafen-Massen an Karbonat im Gürtel (plausibel 10²⁰–10²¹ kg), und die Gesteinsmenge, die dabei am Boden bleibt, ist derselbe Karbonatvorrat, den man auch gleich in den Planeten setzen kann. **Er ist 6–600 × teurer als der Vorrat im Planeten (meine Rechnung) und bleibt es nach der blinden Prüfung** (Quellmasse eher höher). Damit sprechen für A1 (Luft ~1 Mrd a) der Vorrat im Planeten, die Geschichte des Sauerstoffs (5.23, Vorschlag vom 12. Dezember 2026: O₂ niedrig bis vor ~300 Mio a, dann Anstieg) und ein **Einmalschub** durch einen fallenden kleinen Mond; ein Dauerstrom von außen nicht. **Zu prüfen bleibt:** die Riesenmassen und -lagen (Exzentrizität Grünhafens), der Zweiwege-Streit des O₂-Verlusts (5.23), die Xenon-Exobase.

### 5.25 Riesenmassen, Riesenlagen und die Exzentrizität Grünhafens – 12. Dezember 2026

**Frage (Spieler):** Warum ist e = 0,067 (blinde Prüfung 5.24, schwere Riesen) ein Problem, und endet Grünhafens Bahn chaotisch? Welche Riesenmassen und -lagen sind tragbar? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skripte und Ausgaben `pruefung/r3/riesen-5.25/` (`lagrange.py`, `planets2.c` als Kopie des Integrators des blinden Prüfers 5.24 mit Riesen-e und Zwillingsstörung, `run.sh`, `auswertung.py`).

**Annahmen:** G = 100 ×, Zentralmasse 1,77·10²⁵ kg, a₀ = 2,41·10⁹ m; Glutstein 0,4 (3 % einer Grünhafen-Masse), heiße und kalte Schwester gleich der Masse Grünhafens (3,35·10⁻⁷, Annahme), Riesen μ = 10⁻⁴ bis 10⁻³; Anfangsbahnen e der Planeten ≤ 0,005, i ≤ 1,3°, Riesen e wählbar. Säkulartheorie nach Laplace-Lagrange (linear, ohne Resonanzen mittlerer Bewegung, ohne Relativität und Gezeitenpräzession). N-Körper: Democratic-Heliocentric-Integrator, Schritt 0,02 P₀ (Glutstein 12 Schritte je Umlauf), **je 3 Mio a** (0,3 % der Zeit), ein Anfangszustand (Seed 1), Energiefehler nicht geprüft.

**Befunde:**
1. **Die Exzentrizität schwingt, sie wächst nicht.** In allen acht Läufen ist das Maximum in der ersten und zweiten Hälfte gleich (zum Beispiel 0,013 und 0,012). **0,067 aus 5.24 war die Folge der Anfangswerte** (Riesen mit e = 0,01–0,04), nicht eine Instabilität.
2. **e Grünhafens folgt der Exzentrizität der Riesen und hängt kaum von ihrer Masse ab:** Riesen e ≈ 0,01 geben e(Grünhafen) ≤ 0,006–0,013; Riesen e ≈ 0,03 geben 0,032. Die Masse bestimmt die Periode der Schwingung (10³–2·10⁴ a bei μ = 10⁻³, 10⁴–10⁵ a bei 10⁻⁴) und, in einzelnen Lagen, ob eine säkulare Resonanz anspringt.
3. **Chaos, soweit auf 3 Mio a prüfbar: nein.** Zwillingsläufe (Grünhafen um 10⁻⁹ a₀ verschoben) laufen **linear** auseinander (Exponent 1,0), nicht exponentiell: die Verschiebung ändert die Halbachse um ~10⁻⁹ und damit die Umlaufzeit, mehr nicht. Eine Lyapunov-Zeit unter ~1 Mio a ist damit ausgeschlossen. Über 1 Mrd a ist es nicht bewiesen.
4. **Säkulare Resonanzen schalten einzelne Anordnungen aus** (lineare Rechnung, e der Riesen 0,02, 1 Gyr): μ = 3·10⁻⁴ bei 4,25/7,5 a₀ lässt die heiße Schwester auf e = 0,29 steigen (bei e der Riesen 0,05 auf 0,72); μ = 3·10⁻⁴ bei 4/7 a₀ auf 0,66; μ = 10⁻⁴ bei 4,5/7,5 a₀ lässt Grünhafen selbst auf 0,107 steigen. Ungefährlich sind 4/8, 4,5/8 und 5/9 a₀ bei allen vier Massen (Grünhafen ≤ 0,02–0,045 bei e der Riesen 0,02).
5. **Die kalte Schwester reagiert am stärksten:** e bis 0,05 und i bis 4–5° bei Riesen e ≈ 0,01 (bis 0,105 bei e = 0,03). Sie ist auf ihrer Bahn bei 1,9 a₀ dem Riesen am nächsten.
6. **Schwere Riesen (10⁻³) stören einander:** Die Halbachse des äußeren Riesen schwankt in 3 Mio a um 0,7 % (7,997–8,056). Leichtere Riesen (≤ 3·10⁻⁴) lassen sie auf 0,02 % stehen.
7. **Klima:** Bei e = 0,01 schwankt die Einstrahlung um ~4 % (~3 K im Gleichgewicht), bei 0,067 um 27 % (~18 K). Erstes ist für ein 25-Tage-Jahr harmlos.

**Vorschlag (noch nicht gesetzt):** Riesen **4,5 / 8 a₀** (statt 4 oder 4,25: 4 a₀ steht in 3:1 zur kalten Schwester), **μ ≤ 3·10⁻⁴** (≤ 5,3·10²¹ kg; ruhigere Riesen, e(Grünhafen) 0,006), **Exzentrizität der Riesen ≤ 0,01–0,02**. Meine Riesen-R (innen 1 350 km, außen 900 km nach Nachtrag A3) und die 5.24-Gürtelrechnung bleiben (Gürtel bei 2,6 a₀ liegt zwischen 5:2 bei 2,43 und 2:1 bei 2,83; das ist zu prüfen). Gefahr: Die Masse eines Mini-Neptuns von 5·10²¹ kg ist 0,03 % der Zentralmasse, das heißt 900 Grünhafen-Massen; ob das noch ein „Mini-Neptun“ ist, hängt an seiner Dichte (innen R 1 120–1 380 km für 1 600–3 000 kg/m³; Nachtrag A3).

**Urteil (Stufe C):** Die Befürchtung „Grünhafen endet chaotisch“ ist bei den vorgeschlagenen Werten nicht belegt, aber auch nicht widerlegt (3 Mio a, ein Zustand). **Nächster Schritt:** blinde Zweitrechnung (Säkulartheorie, Resonanzen mittlerer Bewegung, N-Körper über möglichst lange Zeit, mehrere Anfangszustände, Gürtel- und Reservoir-Stabilität mit den neuen Lagen).

**Blind geprüft** (eigener Agent, nur Setzungen mit G = 100 × und Fragen, Repository nicht gelesen; Skripte, Läufe, Tabellen und Bericht `pruefung/r3/blind-5.25/`, die Rohläufe (500 MB) und drei Ausgaben der Sonnensystem-Gegenprobe (35 MB) sind nicht abgelegt; Stoffdaten aus dem Gedächtnis; Prüfstufe B; eigener Wisdom-Holman-Integrator mit Energiefehler 2–9·10⁻⁸ und Drehimpulsfehler 10⁻¹², Läufe 10⁶–4·10⁶ a, 42 Läufe mit je 1–3 Anfangswinkeln).

| | eigene Rechnung (Stufe C) | Prüfer | Urteil |
|---|---|---|---|
| e Grünhafens und die Riesen | schwingt, wächst nicht; folgt der Riesen-e (0,6–1,3 ×) | **e₃,max ≈ 0,4–2,3 × e_R**; Jupiter-Saturn-artig 1,1–1,25 × e_R, Gasriese innen und Eisriese außen ~0,7 ×; bei antiparallelen Riesen-e-Vektoren 0,4–0,56 ×; kein Trend, nur Schwingung | bestätigt; **für e₃ < 0,02 braucht Jupiter-Saturn-artig e_R ≲ 0,017 (ausgerichtet) oder ≲ 0,05 (antiparallel)** |
| Chaos | auf 3 Mio a nicht erkennbar | **offen:** streng quasiperiodisch über 1–4 Mio a, Zwillinge wachsen linear (Exponent 1,00), daraus T_L ≳ 3·10⁷ a; keine Chirikov-Überlappung; längster Lauf = 0,4 % von 1 Mrd a | wie meine Rechnung, ein Beweis für 1 Mrd a fehlt |
| Engpass | – | **die Schwestern, nicht Grünhafen:** (a) bei 4,5/8 wirft eine säkulare Neigungsresonanz die kalte Schwester aus (i₄ bis 8°; zwei von drei Läufen, nach 10⁵ a und 1,4·10⁶ a); die heiße Schwester erreicht bei 5,2/9 e₂ bis 0,14–0,25 | neu und wichtig |
| ausgeschieden | 4/7 und 4,25/7,5 bei 3·10⁻⁴ (lineare Theorie) | a₁ ≈ 4,0–4,1 (3:1 mit kalter Schwester), a₁ ≈ 4,8 (4:1); (b) 3·10⁻³/3·10⁻³ chaotisch (Lyapunov-Zeit ~10³ a, e₃ 0,22–0,46) und nur 4,2 R_H Abstand; (b) 10⁻³/10⁻³ und (e) bei 5,2/9,0 säkular resonant; a₁ ≥ 5,4 zerstört den inneren Gürtel (ν₆-Analogon) | bestätigt, erweitert |
| Gürtel und Eisgürtel | – | Kern 2,4–2,6 verträgt a₁ = 4,4–4,7 (in 5·10⁴ a 1–3 % verloren, 2:1 und 3:1 leeren sich langfristig); Eisgürtel ab 12 a₀ verträgt a₂ ≤ 8,5–9 mit μ₂ ≤ 10⁻⁴–3·10⁻⁴; bei a₂ = 10 werden 41 % der Körper bei 12–15 a₀ stark angeregt | neu |
| Klima | Einstrahlung ±4 % bei e = 0,01 | Jahresmittel < 0,2 % (< 0,13 K); **Jahreszeit Perihel–Aphel 3,3 K (e = 0,012) bis 16 K (e = 0,056)**, Wechsel über 2–60·10³ a; Bahnebene ±0,1–0,5° | bestätigt, Zahlen enger |
| **Die Riesen selbst** | „Mini-Neptune ≤ 0,1 %“ (5.21) | **Ein „Gasriese“ im Jupiter-Sinn ist bei G = 100 × nicht möglich:** Ein Körper der Masse M′ ist strukturgleich zu einem echten Planeten mit 1000·M′ und 10 × Radius (gleiche Dichte, Druck, Fluchtgeschwindigkeit); μ = 10⁻³ entspricht 3,0, μ = 3·10⁻³ entspricht 8,9 Erdmassen, ein echter Jupiter wäre μ ≈ 0,11. Die Riesen sind Mini-Neptune mit H₂/He-Hülle ≲ 1–3 % (bei 3·10⁻³ bis ~20 %), Radien ~1 200–4 000 km; Fluchtgeschwindigkeit 5–7 km/s (10⁻⁴), 11–13,5 (10⁻³), 17–19 (3·10⁻³); die Hülle hält 10⁹ a, solange die Exobasis unter ~5–10 T_eq bleibt | neu: der Wunsch „näher an Jupiter-Saturn“ gilt für Massenverhältnis und Lage, nicht für die Größe |

**Rang (Prüfer):**
1. **Jupiter-Saturn-artig, trägt noch:** innen μ₁ = 10⁻³ bei **4,4 a₀**, außen μ₂ = 3·10⁻⁴ bei **8,5 a₀** (Massenverhältnis 3,3 wie Jupiter/Saturn 3,34, Bahnverhältnis 1,93, Periodenverhältnis 2,69, Hill-Reserve 8,4 R_H); Riesen-e ≤ 0,05 (besser 0,03), Perihele **gegenüber** (ϖ₂ − ϖ₁ = 180°), Neigungen 0,3° und 0,9°. Ergebnis: **e₃,max = 0,014–0,019 (e_R = 0,03; 5.27) bzw. 0,021 (e_R = 0,05)**, kalte Schwester e₄ ≤ 0,072 und i₄ ≤ 2,0° (5.27); der 10⁶-a-Lauf ist quasiperiodisch; Kern des Gürtels unberührt; Eisgürtel: 18 % der Körper bei 12–15 a₀ angeregt.
2. (d) Gasriese innen, Eisriese außen: 10⁻³/10⁻⁴ bei 4,7/9,0 (e_R ≲ 0,036, e₃ = 0,0165 bei e_R = 0,03); 3·10⁻³/10⁻⁴ bei 4,5/8,0 (4 Mio a regelmäßig).
3. (e) leicht: 10⁻⁴/10⁻⁴ bei 5,4/8,0 (stabilste Lösung, nicht Jupiter-artig).
4. (c) außen schwerer und (b) 10⁻³/10⁻³: nur mit weiterer Prüfung.

**Was kippen könnte:** nur 1–3 Anfangswinkel je Anordnung (die kalte Schwester reagiert empfindlich; **nachgeholt in 5.27**, 20 Winkel, siehe dort); 10⁹ a bleibt Extrapolation; nicht gerechnet: Monde, Gezeiten, Schiefe, Gürtel über 10⁹ a; Säkulartheorie linear. Der Prüfer fand die Saturn-Umlaufzeit in seiner Sonnensystem-Gegenprobe 0,7 % daneben (Jupiter 0,04 %), Ursache ungeklärt (vermutlich Startwerte).

**Urteil (Stufe B):** Die Anordnung **μ₁ = 10⁻³ bei 4,4 a₀, μ₂ = 3·10⁻⁴ bei 8,5 a₀, Riesen-e 0,03 mit gegenüberliegenden Perihelen** trägt in 4 Mio a und gibt dem Spieler sein Jupiter-Saturn-Bild (Masse 1,77·10²² und 5,3·10²¹ kg). **Meine Anordnung aus dem ersten Teil (4,5/8, μ ≤ 3·10⁻⁴) ist damit ersetzt:** 4,5/8 mit schwerem inneren Riesen wirft die kalte Schwester aus. Setzung als Probeeinstellung getroffen (13. Dezember 2026); der Test der kalten Schwester mit 20 Anfangswinkeln ist in **5.27** bestanden. Offen: Langzeitstabilität (10⁹ a), Eisgürtel bei 12–15 a₀.

### 5.26 Reisekosten zu den Riesen in der Probeeinstellung (4,4 und 8,5 a₀) – 13. Dezember 2026

**Frage (Spieler):** Was kosten Reisen zu den Riesen in der Probeeinstellung? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skript und Ausgabe `pruefung/r3/reisen-5.26/` (`reisen.py`, `reisen.out`).

**Annahmen:** Hohmann-Übergang in der Ebene (Neigungen ≤ 1°, ohne Ebenenwechsel), kreisförmige Planetenbahnen; Start aus der Kreisbahn in 90 km Höhe (508 m/s, Flucht von dort 718 m/s); Ankunft durch Zünden im Periapsis bei 1,2 Radien der Riesen (kein Bremsen in der Luft) in eine gestreckte Ellipse mit Apoapsis bei 0,1 Hill-Radius (73 500 km beim inneren, 95 000 km beim äußeren Riesen); Massen 1,77·10²² und 5,3·10²¹ kg, Radien 1 350 km (innen) und 900 km (außen, gleiche Dichte; Nachtrag A3). **Gegenprobe:** derselbe Code gibt für die Erde nach Mars 2,946 und 2,650 km/s und 259 d (bekannt 2,94, 2,65, 259).

| Ziel | a₀ | Abflug | Einfang | Summe ab Bahn | Flug | Fenster (synodisch) |
|---|---|---|---|---|---|---|
| heiße Schwester | 0,7 | 0,46 km/s | 0,35 | **0,81** | 10 d | 35 d |
| kalte Schwester | 1,9 | 0,73 | 0,43 | **1,16** | 22 d | 40 d |
| Gürtel | 2,6 | 1,08 | 1,11 | **2,18** | 30 d | 33 d |
| Riese 1 (alt, 4,0) | 4,0 | 1,48 | 0,21 | 1,69 | 49 d | 29 d |
| **Riese 1 (neu, 4,4)** | 4,4 | **1,56** | **0,20** | **1,76** | **56 d** | 28 d |
| Riese 2 (alt, 7,5) | 7,5 | 1,90 | 0,15 | 2,05 | 110 d | 26 d |
| **Riese 2 (neu, 8,5; R 900 km)** | 8,5 | **1,96** | **0,15** | **2,11** | **130 d** | 26 d |
| Glutstein | 0,4 | 1,35 | 2,06 | 3,41 | 7 d | 8 d |

**Befunde:**
1. **Die Lagen ändern wenig:** Riese 1 kostet 0,07 km/s mehr (1,76 statt 1,69), Riese 2 0,06 mehr (2,11 statt 2,05); die Flugzeiten wachsen von 49 auf 56 d und von 110 auf 130 d. **Zum Mond kommen weiter 0,5–1,4 km/s (5.21):** ab Bahn **Riese 1 samt Mond ~2,3–3,2, Riese 2 ~2,6–3,5 km/s**, mit dem Ballonstart 3,4–4,7 km/s, also in der späten Stufe (4–5). Die Angabe „2–3“ im Plan war zu niedrig (5.21 nannte 2,1–2,6 und 2,5–3,0).
2. **Der leichtere äußere Riese** (5,3·10²¹ kg, R 900 km) hat Flucht 8,9 km/s und g ≈ 44 m/s² an den Wolken; sein Einfang kostet 0,15 km/s (Hill-Radius 950 000 km). Die frühere Rechnung mit R 1 350 km (7,2 km/s, 19 m/s²) war falsch (Nachtrag A3).
3. **Fenster zu den Riesen alle 26–28 d**, zu den Schwestern 35–40 d, zum Gürtel 33 d. Bei 56 und 130 d Flug ist der Zeitraffer nötig (Z1).
4. **Glutstein bleibt Meisterziel (3,4 km/s)**, der Einfang in eine Ellipse ist dort das Teuerste (2,1 km/s).
5. **Nicht gerechnet:** Exzentrizität der Riesen (0,03 verschiebt Abflug um ~±50 m/s), Ebenenwechsel (≤ 1°, ~0,1 km/s), Gravitationsschleudern (Hohmann ist nur die Obergrenze für einfache Reisen), die Kosten zu den Monden der Riesen (aus 5.21 übernommen), Gezeiten des Zentralkörpers, die Photonendruck-Bahnen.

**Urteil (Stufe C):** Die Probeeinstellung ändert die Reisekosten kaum. Alle Ziele bleiben im Rahmen von 3–4 km/s; der äußere Riese samt Mond liegt mit bis 3,5 km/s an dessen oberer Kante (spät 4–5 km/s reichen).

### 5.27 Test der kalten Schwester mit 20 Anfangswinkeln (Probeeinstellung 4,4/8,5) – 13. Dezember 2026

**Frage:** Trägt die Probeeinstellung aus 5.25 über viele Anfangswinkel, besonders für die kalte Schwester, die im blinden Lauf die empfindlichste war? **Eigene Rechnung, Stufe C, nicht blind geprüft;** Skripte und Ausgaben `pruefung/r3/riesen-5.25/` (`planets3.c`, `run3.sh`, `auswertung3.py`, `auswertung3.out`, `out3/`).

**Annahmen:** wie 5.25 (N-Körper, Democratic-Heliocentric, G = 100 ×), ohne Glutstein (3 % Masse, nur für den Schritt); Riesen 1,77·10²² kg bei 4,4 a₀ und 5,3·10²¹ kg bei 8,5 a₀, e 0,03 mit gegenüberliegenden Perihelen, Neigungen 0,3° und 0,9°; 20 Anfangswinkel je 4 Mio a (Schritt 0,04 Jahre-Einheit); Kontrolle: 10 Läufe bei 4,5/8,0 (im blinden Lauf 5.25 wurde die kalte Schwester dort in 2 von 3 Fällen ausgeworfen); Schrittweitenprobe 0,3 Mio a mit halbem Schritt.

| | Probe 4,4/8,5 (20 Läufe) | Kontrolle 4,5/8,0 (10 Läufe) |
|---|---|---|
| Auswürfe der kalten Schwester | **0 von 20** | **6 von 10** (nach 0,06–0,77 Mio a) |
| kalte Schwester e max (Median, Spanne) | **0,048** (0,042–0,072) | nach Auswurf unbrauchbar |
| kalte Schwester i max (Median, Spanne) | **1,5°** (1,0–2,0) | nach Auswurf unbrauchbar |
| kalte Schwester Halbachse | 1,8997–1,9008 (keine Drift) | – |
| Grünhafen e max (Median, max) | **0,015** (max 0,019) | 0,030 (max 0,088) |
| heiße Schwester e max (Median, max) | 0,015 (max 0,020) | 0,040 (max 0,107) |
| Trend erste/zweite Hälfte | keiner (0,048 / 0,046) | – |

**Schrittweitenprobe:** kalte Schwester e max 0,0455 (Schritt 0,02) gegen 0,0460 (Schritt 0,04), Grünhafen 0,0158 in beiden. Der Schritt ist nicht der Grund.

**Befunde:**
1. **Die Probeeinstellung trägt über 20 Anfangswinkel:** keine Auswürfe, kein Trend, keine Drift der Halbachse. Die kalte Schwester bleibt bei e ≤ 0,072 und i ≤ 2,0°.
2. **Die Kontrolle bestätigt den blinden Befund:** bei 4,5/8,0 wirft die kalte Schwester in 6 von 10 Läufen aus. Das Ergebnis ist also nicht Zufall der Anfangswinkel, sondern die Lage 4,5/8,0 selbst.
3. **Meine Zahlen aus 5.25 und dem Plan waren zu knapp:** Ich hatte e der kalten Schwester ≤ 0,09 und i ≤ 1,9° angegeben. Über 20 Winkel liegt das Maximum bei e 0,072 und i 2,0°. Grünhafens e reicht bis 0,019 statt 0,014. Die Werte sind richtiggestellt.

**Urteil (Stufe C):** Die Probeeinstellung 4,4 a₀ (1,77·10²² kg) und 8,5 a₀ (5,3·10²¹ kg), Riesen-e 0,03 mit gegenüberliegenden Perihelen, trägt über 20 Anfangswinkel für 4 Mio a. Die kalte Schwester ist damit nicht mehr offen, **über 1 Mrd a bleibt Extrapolation.**

---

## 6. Nachtrag: Durchsicht auf Fehler und Uneinigkeiten – 13. Dezember 2026

Dieser Nachtrag hält fest, was eine Durchsicht der Karte am 13. Dezember 2026 an Fehlern und Uneinigkeiten gefunden hat. **Die bestätigten Korrekturen sind eingearbeitet** (Abschnitt E zeigt, wo); was offen blieb, steht als Fragen 75–82 in [plan.md](plan.md). Jede Zeile nennt die Stelle (Abschnitt und Zeile im Stand vor diesem Nachtrag), den Befund, die Nachrechnung und den Korrekturvorschlag. Zeilenangaben beziehen sich auf die Datei vor dem Anhängen dieses Abschnitts (1 503 Zeilen).

**Übersicht nach Dringlichkeit**

| # | Stelle | Kurz | Art | Auswirkung |
|---|---|---|---|---|
| A1 | 5.23 Annahmen (Z. 1 341), Folgen (Z. 1 344–1 348), A1 (Z. 125) | O₂-Inventar 5,2·10¹³ statt 1,26·10¹³ kg | Rechenfehler (Faktor 4,1) | O₂-Verlust, Kohlenstoff, Wasser, A1-Status |
| A2 | M1 (Z. 141), P2 (Z. 150), 5.20 (Z. 1 222), 5.23 (Z. 1 348, 1 362) | „100–300 m hält 4–6 h“; 100 m gibt 7,9–8,0 h | innerer Widerspruch | Tag, Synchronbahn, Meerestiefe |
| A3 | 5.25 (Z. 1 428, 1 442), 5.26 (Z. 1 458), F7 (Z. 121) | äußerer Riese bei R 1 350 km nur ~515 kg/m³ | Zahlenfehler | Dichte, g, v_esc, Einfangkosten |
| A4 | 5.21 blind (Z. 1 285), weltenbau (Z. 93) | 3–5 bar Xe verlangt 187–200 K, nicht 205–255 K | innerer Widerspruch | Druck/Temperatur der kalten Schwester |
| A5 | 5.16 (Z. 905 gegen Z. 963), P0 (Z. 147), P5 (Z. 153) | 30–85 ppm U+Th gegen 125–225 ppm | Zahlenfehler | Wärmequelle, P0/P1/P5 |
| A6 | 5.24 (Z. 1 401, 1 411) | 10²⁰–10²¹ kg = 2–800 Grünhafen-Massen | Rechenfehler | nur Einordnung |
| A7 | F7 (Z. 121) | Massenverhältnis 3,3, aber 1,8/0,53 = 3,4 | Rundung | kosmetisch |
| A8 | A1 (Z. 125), L9 (Z. 137), 5.23 (Z. 1 345, 1 357), 5.24 (Z. 1 409) | mehrere Kohlenstoff-Bezüge ohne klare Trennung | Unstimmigkeit | A1/L9 |
| B1 | Kopf (Z. 3), 2.2 (Z. 105), Rangliste (Z. 253) | „Stand 11. Dezember“ bei Inhalt bis 13. Dezember | veralteter Status | Orientierung |
| B2 | Diagramm 2.1 (Z. 59–101), Text (Z. 103) | F7 und F10 als „open“, F7 ist B, F10 ist D; Pfeil F2→F4 | veralteter Status | Karte |
| B3 | 5.22 (Z. 1 314, 1 335) | „F10 bleibt X“ gegen F10 = D | veralteter Status | F10 |
| B4 | G0 (Z. 113), Z1 (Z. 168), 5.26 (Z. 1 472), weltenbau (Z. 102) | Δv-Rahmen 2–3 / 3–4 / 3,5–4,7 km/s | Unstimmigkeit | Spielrahmen |
| B5 | G0 (Z. 113), G1 (Z. 114), 5.21 (Z. 1 277) | Bodenstart 2,5–3,3 gegen 2,2–2,4 (10 t) | Unstimmigkeit | Δv-Rahmen |
| B6 | 5.21 (Z. 1 256–1 264) | Spalte „Ab Ballon gesamt“ nicht einheitlich | Unstimmigkeit | Reisekosten |
| B7 | F6 (Z. 120), 5.19 (Z. 1 163) | XUV 5·10⁻⁴ gegen Grenze 4,3·10⁻⁴ | Unstimmigkeit | L1/F6 |
| B8 | F7 (Z. 121), 5.25 (Z. 1 442) | Flucht 11–16 gegen 11–13,5 km/s | Unstimmigkeit | Riesen |
| B9 | 5.16 (Z. 957) | „5 526 (ohne Meer)“ ist die Dichte mit Meer | Label | P0 |
| B10 | F10 (Z. 124), 5.22 (Z. 1 332) | Kohlenstoff+Wasser 1,5 % gegen Wasser allein 1,5 % | Unstimmigkeit | F10/A1 |
| B11 | 5.18 (Z. 1 088) | „~400×“ gegen ~600× | Zahlenfehler klein | 5.18 |
| B12 | F7 (Z. 121), 5.25 (Z. 1 452), 5.27 (Z. 1 480) | 5.27 korrigiert e/i, F7/5.25-Urteil noch alt | veralteter Status | F7 |
| C | — | geprüfte, aber konsistente Punkte | kein Fehler | — |
| D | — | empfohlene Reihenfolge | — | — |

---

### A. Rechenfehler und echte Widersprüche

#### A1. O₂-Inventar in 5.23 um Faktor 4,1 zu groß – und die Folgen

**Stelle:** 5.23 Annahmen (Z. 1 341: „O₂ 1 % bei 10 bar = 5,2·10¹³ kg“); Befunde (Z. 1 344–1 348); A1 (Z. 125).

**Befund:** In einer gut durchmischten 10-bar-Xenon-Luft ist die O₂-Säule nicht `p_O₂/g`, sondern `(p_O₂/g)·(M_O₂/M̄)` mit M̄ ≈ 131 g/mol:

```
m_O2 = (10⁴/9,81) · (32/131) = 249 kg/m²
× A = 5,07·10¹⁰ m²  ⇒  1,26·10¹³ kg
```

5,2·10¹³ kg entsteht nur, wenn man O₂ so behandelt, als hätte es die Xenon-Skalenhöhe und die volle Säule. Der Fehler ist **Faktor 4,1**.

**Nachrechnung der Folgen:**

| Größe | 5.23 (falsch) | korrekt | passt zu |
|---|---|---|---|
| O₂-Verlust bei 0,7–1,3·10⁵ a | 12–24 kg/s | **3,1–5,7 kg/s** | 5.17 („3,2–5,5 kg/s O₂“) |
| O₂ + CO₂ zusammen | – | **~6–10 kg/s** | L9 („~10 kg/s“) |
| Kohlenstoff für 1 Mrd a (konstant 1 %) | 5,7–13,7 % des Silikats | **~1,5–3 %** | A1 („1,5–4,7 %“) |
| Wasserzehrzeit W₀ | 0,1–1 Mrd a | **~0,4–1,7 Mrd a** | A1/L4 plausibler |

Der in 5.23 gemeldete „Widerspruch in den Zahlen“ („O₂-Verlust größer als in L9“) ist ein **Artefakt dieses Rechenfehlers**. L9 (~10 kg/s) und 5.17 (3,2–5,5 kg/s) sind richtig; 5.23 ist der Ausreißer. Auch der blinde Prüfer (2–13 kg/s, Verweilzeit 1,3–9·10⁵ a) hat offenbar dieselbe 5,2·10¹³-kg-Annahme benutzt; seine „Bestätigung“ ist hier **nicht unabhängig**.

**Korrekturvorschlag:** 5,2·10¹³ → **1,26·10¹³ kg**; daraus O₂-Verlust 3,1–5,7 kg/s, Karbonatbedarf ~1,5–3 % des Silikats (bzw. mit O₂-Geschichte A1s 5·10¹⁵–3,5·10¹⁶ kg C), Wasser- und Meeresschlüsse entspannen. Die Aussagen „A1 trägt nicht“, „5,7–13,7 %“ und „Meer in 0–250 Mio a trocken“ sind in dieser Schärfe nicht haltbar.

#### A2. „100–300 m hält den 4–6-h-Tag“ – 100 m ergibt 7,9–8,0 h

**Stelle:** M1 (Z. 141), P2 (Z. 150), 5.20 blind (Z. 1 222), 5.23 (Z. 1 348, 1 362).

**Befund:** Die Karte benutzt selbst `Tag = 2 × Beckenperiode` mit den Eigenperioden aus 5.20. Nachgerechnet:

| Mittlere Tiefe | Tag |
|---|---|
| 300 m | 4,6 h |
| 200 m | 5,6 h |
| 100 m | 7,9–8,0 h |
| 30 m | 14,5 h |

**4–6 h entspricht ~150–300 m**, nicht 100–300 m. M1 sagt aber „100–300 m“, und P2 nennt im selben Satz „7,9 h bei 100 m“. **Korrektur:** M1 auf „~200–300 m“ verengen (oder P2 auf „4–8 h“ erweitern); dann passt auch F7 (Synchronbahn 590–780 km) wieder. Der Tag hängt über 5.23 zusätzlich am Wasser (siehe A1).


#### A3. Äußerer Riese: R 1 350 km ergibt ~515 kg/m³, nicht „1 600–3 000“

**Stelle:** 5.25 (Z. 1 428: „R 1 200–1 500 km passt zu ~1 600–3 000 kg/m³“; Z. 1 442 blind), 5.26 Annahmen (Z. 1 458: „Massen 1,77·10²² und 5,3·10²¹ kg, Radius 1 350 km“), F7 (Z. 121).

**Rechnung** (ρ = M/(4/3·πR³), G = 100 × real):

| Masse | R | Dichte | g | v_esc |
|---|---|---|---|---|
| 1,77·10²² kg (innen) | 1 350 km | 1 718 kg/m³ | 64,8 m/s² | 13,2 km/s |
| **5,3·10²¹ kg (außen)** | **1 350 km** | **514 kg/m³** | **19,4 m/s²** | **7,2 km/s** |
| 5,3·10²¹ kg | 1 200 km | 732 kg/m³ | 24,6 m/s² | 7,7 km/s |
| 5,3·10²¹ kg | 900 km | 1 736 kg/m³ | 43,7 m/s² | 8,9 km/s |

Der Satz in 5.25 stimmt nur für den **inneren** Riesen (dort R ≈ 1 120–1 350 km für 1 600–3 000 kg/m³). Für den **äußeren** ergibt R = 1 350 km nur ~515 kg/m³ – leichter als Saturn (687) und unvereinbar mit „H₂/He-Hülle ≲ 1–3 %“. Für 1 600–3 000 kg/m³ müsste der äußere R ≈ **670–840 km** haben, für einen plausiblen Mini-Neptun R ≈ **900–1 000 km**. **Korrektur:** Satz in 5.25 auf den inneren Riesen beziehen, äußeren R anpassen und 5.26 (g ≈ 19, v_esc 7,2, Einfang 0,18 km/s) neu rechnen.

#### A4. Kalte Schwester: 3–5 bar Xenon passen nicht zu 205–255 K

**Stelle:** 5.21 blind (Z. 1 285), weltenbau (Z. 93).

**Rechnung** (Clausius-Clapeyron wie 5.21, Tb 165 K, ΔH 12,6 kJ/mol):

| p_sat | T |
|---|---|
| 2 bar | 178,5 K |
| 3 bar | 187,4 K |
| 5 bar | 200,0 K |
| 10 bar | 220,1 K |

Bei 205 K ist p_sat ≈ **6 bar**. „Typisch 3–5 bar“ verlangt eine Kältefalle bei **~187–200 K**. **Korrektur:** Kältefalle auf 190–200 K setzen oder den Druck auf ~6 bar anheben; die Temperaturspanne „205–255 K“ und den Druck getrennt prüfen.

#### A5. U+Th in 5.16: 30–85 ppm gegen 125–225 ppm

**Stelle:** 5.16 (Z. 905) gegen 5.16 blind (Z. 963), P0 (Z. 147), P5 (Z. 153).

**Befund:** P0/P5 und das blinde Urteil benutzen 25–45 ppm U, Th/U ≈ 4 → 100–180 ppm Th → **125–225 ppm U+Th**. Die Zeile „30–85 ppm U+Th“ ist um Faktor 2–3 zu niedrig (vermutlich „U“ statt „U+Th“ oder eine alte Schätzung). **Korrektur:** auf 25–45 ppm U bzw. 125–225 ppm U+Th vereinheitlichen.

#### A6. 5.24: „10²⁰–10²¹ kg = 2–800 Grünhafen-Massen“

**Stelle:** 5.24 (Z. 1 401, 1 411). Mit M_Grünhafen = 5,93·10¹⁸ kg ist 10²⁰ kg = **17** und 10²¹ kg = **169** Grünhafen-Massen. „2–800“ gehört zum vollen Bereich 2·10¹⁹–5·10²¹ (3,4–843). **Korrektur:** „~17–170“.

#### A7. Massenverhältnis 3,3 gegen 3,4

**Stelle:** F7 (Z. 121). 1,8·10²²/5,3·10²¹ = **3,40**; mit 1,77·10²² (5.26) = 3,34. **Korrektur:** 1,77·10²² schreiben oder „3,3–3,4“.

#### A8. A1: mehrere Kohlenstoff-Bezüge ohne klare Trennung

**Stelle:** A1 (Z. 125), L9 (Z. 137), 5.23 (Z. 1 345, 1 357), 5.24 (Z. 1 409).

**Befund:** In A1 stehen „1,5–4,7 % des Silikats“ (konstant 1 % O₂), „Karbonat 14–30 %“ (hoher Verlust), „mindestens 1 Gew.-% (2,7·10¹⁶ kg)“ und „Bedarf 5·10¹⁵–3,5·10¹⁶ kg“ (O₂-Geschichte) nebeneinander; 5.23 nennt „5,7–13,7 %“. Mit dem korrigierten O₂-Inventar (A1) ist der konstante 1-%-Fall **~1,5–3 %** des Silikats; die 5,7–13,7 % sind um ~2–4× zu hoch. **Korrektur:** die drei Szenarien (konstant 1 %, O₂-Geschichte, hoher Verlust) explizit trennen und die 5.23-Zahlen an A1 anpassen.


---

### B. Status- und Querverweis-Inkonsistenzen (im aktuellen Dokument)

#### B1. Kopfzeilen auf dem Stand vom 11., Inhalt bis 13. Dezember
Z. 3 „Stand: 11. Dezember 2026“ (im selben Satz „am 12. Dezember“), Z. 105 „Stand 11. Dezember 2026 … 5.19“, Z. 253 „Neu geordnet am 11. Dezember 2026“; die Datei enthält 5.26/5.27 vom 13. Dezember und F7 „Probeeinstellung … 13. Dezember 2026“. **Korrektur:** Kopf auf 13. Dezember ziehen (5.26, 5.27).

#### B2. Diagramm 2.1 und Text danach nicht auf 2.2/5.25/5.27 nachgezogen
Z. 67 `F7 … :::open`, Z. 73 `F10 … :::open`, Z. 103 „Offen bleiben vor allem das System selbst (F7), die Ankunft des Xenons (F10)“. Im Knoten 2.2 ist F7 = **B** (Z. 121) und F10 = **D** (Z. 124). Außerdem zeigt Z. 65 `F2 --> F4` (Grünhafen → Leuchtkörper), sachlich verkehrt. **Korrektur:** F7/F10 aus „open“ nehmen, Satz anpassen, Pfeilrichtung prüfen.

#### B3. 5.22 sagt „F10 bleibt X“, F10 ist D
Z. 1 314/1 335 „F10 bleibt X und wird zur Setzungsfrage“; F10 (Z. 124) ist seit 12. Dezember **D** (natives Xenon). **Korrektur:** 5.22 als überholt markieren oder den F10-Verweis aktualisieren.

#### B4. G0-Δv-Rahmen gegen 5.26 und weltenbau
G0 (Z. 113): 3–4 km/s für „die Riesen samt Mond“, spät 4–5 für Glutstein/ferne Ziele. 5.26 (Z. 1 472): Riese 1 samt Mond 2,3–3,2, Riese 2 2,6–3,5 ab Bahn; plus Ballonaufstieg 1,1–1,2 ⇒ **3,7–4,7**. weltenbau (Z. 102): „2–3 km/s“. **Korrektur:** den äußeren Riesen samt Mond in die späte Stufe (4–5) verschieben oder den Ballonaufstieg ausdrücklich zum Rahmen addieren; weltenbau auf 2,3–3,5 korrigieren.

#### B5. Bodenstart 2,5–3,3 gegen 2,2–2,4 (10 t)
G0 (Z. 113), G1 (Z. 114) nennen 2,5–3,3; 5.21 blind (Z. 1 277) für 10 t 2,2–2,4. **Korrektur:** „2,2–3,3 km/s“.

#### B6. 5.21: Spalte „Ab Ballon gesamt“ nicht einheitlich
Z. 1 256–1 264. Für Glutstein passt sie zu Abflug+Einfang+Ballon (≈ 4,4), für die Schwestern/Gürtel eher ohne Ballon, für die Riesen zu keinem (Riese 1: 1,41+0,2+1,1 ≈ 2,7 gegen 2,3; 5.26: 1,76 ab Bahn ⇒ 2,9 ab Ballon). **Korrektur:** Spalte definieren und mit 5.26 abgleichen.

#### B7. F6/5.19: XUV 5·10⁻⁴ gegen 4,3·10⁻⁴
F6 (Z. 120), 5.19 (Z. 1 163): gewählt ≲ 5·10⁻⁴, als Grenze der Wärmeleitung aber 4,3·10⁻⁴. **Korrektur:** auf ≲ 4·10⁻⁴ senken oder den Satz entschärfen.

#### B8. F7: Flucht 11–16 gegen 11–13,5 km/s
F7 (Z. 121) gegen 5.25 blind (Z. 1 442) für μ = 10⁻³. Bei R 1 200–1 500 km sind es 12,5–14,1 km/s; 16 verlangt R ≈ 1 000 km. **Korrektur:** „11–14 km/s“.

#### B9. 5.16: „5 526 (ohne Meer)“ ist die Dichte mit Meer
Z. 957. 5 526 kg/m³ ist die Gesamtdichte; ohne Meer ~5 850 (so sagt es die rechte Spalte selbst). **Korrektur:** „5 526 (mit Meer) / 5 850 (ohne Meer)“.

#### B10. F10: Kohlenstoff+Wasser 1,5 % gegen Wasser allein 1,5 %
F10 (Z. 124): „Kohlenstoff und Wasser (1,5 % der Planetenmasse)“; 5.22 (Z. 1 332): Wasser allein 9·10¹⁶ kg = 1,5 %. **Korrektur:** in F10 „Wasser“ präzisieren oder 1,5 % auf Wasser plus die ≥ 1 Gew.-% C aufteilen.

#### B11. 5.18: „~400×“ gegen ~600×
Z. 1 088. Mit 0,004 W/m², 300 Mio a und 3,2·10²¹ J Bindungsenergie sind es ~600×. **Korrektur:** „~600×“ (die übrigen Zahlen der Zeile stimmen).

#### B12. 5.27 korrigiert e/i, F7 und 5.25-Urteil sind noch alt
5.27 (Z. 1 480 ff.) sagt: kalte Schwester e ≤ 0,072, i ≤ 2,0°, Grünhafen e bis 0,019; „die Werte sind richtiggestellt“. F7 (Z. 121) nennt aber weiter e ≤ 0,014 und kalte Schwester e ≤ 0,09 / i ≤ 1,9°; 5.25-Urteil (Z. 1 452) nennt e₃,max = 0,014. **Korrektur:** F7 und 5.25-Urteil auf 0,019 / 0,072 / 2,0° nachziehen (5.27 ist Stufe C, nicht blind).


---

### C. Geprüft und bewusst nicht als Fehler gelistet

- **5.20-Hill-Radien 157 R / 206 R:** korrekt, weil der Leuchtkörper in den drei Fällen 1,5 / 2,96 / 5,3 Erdmassen hat; mit μ = 3,35·10⁻⁷ und a = 1,65 bzw. 3,3·10⁹ m kommen 9 970 km (157 R) und 13 090 km (206 R); für 7 km/s / 2,96 Erdmassen 11 600 km (183 R).
- **5.21 „Hauttemperatur 222 K bei Albedo 0,5“:** korrekt als Skin-Temperatur einer Grau-Atmosphäre (T_skin = T_eff/2^¼; T_eff = 264 K).
- **5.21-Tabelle T_eq (287 / 345 / 210 / 180 / 145 / 105 K):** mit A = 0,3 und S = L/(4πa²) nachgerechnet, stimmig.
- **5.26 Hohmann-Δv, Flugzeiten, synodische Fenster:** stichprobenartig konsistent (heiße 0,81 / 10 d / 35 d; kalte 1,16 / 22 / 40; Gürtel 2,18 / 30 / 33; Riese 1 1,76 / 56 / 28; Riese 2 2,11 / 130 / 26; Glutstein 3,41 / 7 / 8), inkl. Erd-Mars-Gegenprobe.
- **2,96 Erdmassen / 7 km/s / 25 d / a = 2,41·10⁹ m / L = 1,6·10²³ W / R ≈ 15 700 km / 0,75° / 0,3 % Ruheenergie je Mrd a:** konsistent.
- **Synchronbahn 687 km bei 5 h und 590–780 km bei 4–6 h:** korrekt (a ∝ T^{2/3}).
- **5.18-Budget 55 g/s und 0,06–23 Mio a:** korrekt.
- **5.26 „Riese 1 samt Mond 2,3–3,2 / Riese 2 2,6–3,5“:** die Addition stimmt; das Problem ist nur die Einordnung in G0 (B4).

---

### D. Empfohlene Reihenfolge der Korrektur

1. **A1 (O₂-Inventar in 5.23)** – der einzige Fund, der den „A1 steht / steht nicht“-Status wirklich umdreht; danach A8.
2. **A2 (M1/P2-Tiefe)** und die Synchronbahn in F7.
3. **A3 (Riesen außen: R/Dichte)** und 5.26-Einfang.
4. **A4 (kalte Schwester: 3–5 bar ↔ 190–200 K).**
5. **A5 (U+Th in 5.16).**
6. **B1/B2/B12 (Status und 5.27-Nachzug in F7).**
7. **B4–B11, A6, A7** (Rahmen, Tabellen, Labels).

**Hinweis:** Dieser Nachtrag ist eine Durchsicht, keine Änderung. Die Fundstellen oben bleiben unverändert; die Korrekturen werden erst nach Freigabe in den Text eingearbeitet. 5.27 (nach der ersten Durchsicht entstanden) ist bereits berücksichtigt (B12).

---

### E. Einarbeitung (13. Dezember 2026)

Was die Nachrechnung bestätigt hat, ist in den Text eingearbeitet; was nur teilweise oder gar nicht hält, ist als Frage gestellt (Plan, Fragen 75–82) und in der Rangliste (Rang 1, 4, 5, 9, 11) vermerkt.

| # | Stand | Wo eingearbeitet bzw. offene Frage |
|---|---|---|
| A1 | eingearbeitet, Rest Frage 75 | 5.23 (Annahmen, Befunde 1–4, Urteil, „Was daraus folgt“), A1-Zeile, Rang 4. Inventar 1,26·10¹³ kg; die Verweilzeit 0,7–1,3·10⁵ a aus L9 passt zu diesem Inventar (Gegenprobe) |
| A2 | eingearbeitet (Beckenskala), Faktor offen: Frage 79 | M1, P2, A1-Zeile, Meer (5.20, 5.23, weltenbau 5, Plan): 180–400 m statt 100–300 m; daraus Meer 2,7·10¹⁵–1,4·10¹⁶ kg und 30–260 Mio a |
| A3 | eingearbeitet, Radius: Frage 77 | F7, 5.21-Tabelle, 5.25, 5.26 (Riese 2: R 900 km, Einfang 0,15 km/s, Flucht 8,9 km/s, 44 m/s²), weltenbau 5 |
| A4 | Siedepunkt 220 K eingearbeitet; Widerspruch Frage 76 | 5.21-Tabelle, weltenbau 5 (kalte Schwester) |
| A5 | eingearbeitet, Wärmefenster Frage 82 | 5.16 (U+Th 125–225 ppm, zwei Stellen), Rang 9 |
| A6 | eingearbeitet | 5.24, zwei Stellen: ~17–170 Grünhafen-Massen |
| A7 | eingearbeitet | überall 1,77·10²² kg, Massenverhältnis 3,3 |
| A8 | eingearbeitet | 5.23 und A1 mit getrennten Szenarien (konstant 1 %: 1,2–3,3 %; O₂-Geschichte offen, Frage 75) |
| B1 | eingearbeitet | Kopf, 2.1, 2.2, Rangliste |
| B2 | eingearbeitet, Pfeil Frage 81 | Diagramm (F7, F10 auf „gesetzt“; F6 auf 4·10⁻⁴), Text 2.1 |
| B3 | eingearbeitet | 5.22 zu F10 (war X, seit 12. Dezember D) |
| B4 | eingearbeitet | G0, weltenbau 5, 5.26 (Riesen samt Mond 3,4–4,7 vom Ballon aus, späte Stufe) |
| B5 | eingearbeitet | G0, weltenbau 5, Plan (Bodenstart 2,2–3,3 km/s) |
| B6 | Frage 80 | 5.21, Spalte „Ab Ballon gesamt“ |
| B7 | eingearbeitet | F6, Diagramm, weltenbau 2, 5.19: XUV ≲ 4·10⁻⁴ W/m² |
| B8 | eingearbeitet | F7, 5.21-Tabelle, weltenbau 5: Flucht innen 13, außen 9 km/s |
| B9 | eingearbeitet | 5.16: 5 526 mit Meer, 5 850 ohne |
| B10 | eingearbeitet | F10: Kohlenstoff ≥ 1 Gew.-% der Schale, Wasser 1,5 % |
| B11 | Frage 78 | 5.18: ~150× (πR²) oder ~600× (4πR²) statt ~400×; die Verlustzeit neu |
| B12 | eingearbeitet | F7, 5.25 (e₃ 0,014–0,019; e₄ ≤ 0,072; i₄ ≤ 2,0°) |
| C | unverändert | – |

**Nachprüfung der Durchsicht selbst.** Beim Gegenrechnen waren drei Angaben im Nachtrag falsch; sie sind hier richtiggestellt:
1. **A3:** Für 1 600–3 000 kg/m³ bei 5,3·10²¹ kg ergibt sich R = 750–925 km, nicht 670–840 km.
2. **A1 (Wasser):** Die Wasserdauer W₀ = 9·10¹⁶ kg reicht bei 3,1–5,7 kg/s O₂ und 0,28–0,56 kg Wasser je kg O₂ rund **0,9–3,3 Mrd a**, nicht 0,4–1,7 Mrd a.
3. **B11:** Der Nachtrag rechnet mit 4πR². Für die mittlere Absorption eines Planeten ist πR² die passende Fläche; das ergibt rund 150×, nicht 600×. Welche Fläche gilt, ist Frage 78.

Außerdem zeigt die Nachrechnung: Die blinde Prüfung 5.23 benutzt dasselbe falsche O₂-Inventar (Rate × Verweilzeit ergibt 5,2–5,4·10¹³ kg). Ihre Bestätigung zu L9 war deshalb nicht unabhängig. Die Karbonat-Zahl „14–30 %“ aus 5.23 stimmt (Nachtrag 7 B): Sie ist die Masse des Karbonats; 1,2–1,8 % ist die Masse des Kohlenstoffs bei 10⁸ kg O₂/a (1,8 % C = 15 % CaCO₃).

---

## 7. Nachtrag: Kritische Durchsicht von Rechnungen, Abhängigkeiten und Methode – 13. Dezember 2026

Eine zweite Durchsicht nach Nachtrag 6, auf Wunsch des Spielers: Rechnungen, Laufpfad, Abhängigkeiten nach Enge und Reichweite, Methoden. **Eigene Rechnungen, Stufe C, nicht blind geprüft; Stoffdaten aus dem Gedächtnis.** Skripte: `pruefung/r3/durchsicht-7/` (`check.py`, `ret.py`). Nachgerechnet und **bestätigt** wurden: Leuchtkörper (7 km/s, 25 d, 1,6·10²³ W, R 15 700 km, mittlere Dichte ~1 090 kg/m³, Kelvin-Helmholtz-Zeit nur ~26 000 a, also wirklich eine Anomalie), Grünhafen (5,93·10¹⁸ kg, 5 526 kg/m³, Flucht 1,116 km/s), O₂-Inventar 1,26·10¹³ kg, Synchronbahn 687 km bei 5 h, Diffusionsgrenze des O₂ durch Xenon ~6–25 kg/s (passt zu L9 und zum Prüfer in 5.23; kaum abhängig von der Exobase, weil diese bei ~2,5 R liegt und O₂ dort λ ≈ 4 hat). Die offenen Befunde stehen als Fragen 83–88 in [plan.md](plan.md#fragen).

### A. Die Oberschicht hat mehr Heizquellen als XUV (Enge 5, Reichweite 5) – Frage 83

F6 deckelt nur das XUV (≲ 4·10⁻⁴ W/m²). Nach 5.19 hält reine Xenonluft ihre Oberschicht nur bis ~4·10⁻⁴ W/m² Heizung kühl, mit 1 % CO₂ und atomarem O bis 1,8–2,9·10⁻³ W/m². Zwei Heizquellen waren nirgends bilanziert, jetzt gerechnet (Abschätzung A, 13. Dezember 2026; Skripte `pruefung/r3/heizung-A`):

- **Fernes UV im eigenen O₂:** 130–175 nm (Schumann-Runge-Kontinuum) kommt am Planeten mit **0,44 W/m²** an (5 500-K-Körper, `planetBandFlux`; 175–200 nm: 1,55; 100–130 nm: nur 0,006, solange keine Chromosphäre da ist). Gemittelt (÷4, Wirkungsgrad ~0,4) heizt das ~**0,04 W/m²** und wird bei ~6·10¹⁹ m⁻³ (5 km über 1 Pa) absorbiert, wo die Luft ≥ 0,3 W/m² trägt. **Das ist tragbar**; die erste Schätzung (10⁻⁴–10⁻³) war um das Hundertfache zu klein, der Schluss kippt trotzdem nicht. Bei 10¹⁹ m⁻³ (10 km) trägt sie 0,04–0,11 W/m²: Abstand zur Heizung nur 2–3.
- **Wellen der thermischen Flut:** Fluss am Boden **0,008–0,26 W/m²** (`tideWaveFlux`, 12–70 Pa, nur Größenordnung). Die Oberschicht trägt bei 10¹⁷ m⁻³ nur 1,3·10⁻⁴, bei 10¹⁸ m⁻³ 8,9·10⁻⁴ W/m² (CO₂ 0,3 %, O 1 %): bei Dichten über 10¹⁸ m⁻³ dürfen höchstens ~1 % (bei kleinem Fluss) bis 0,05 % (bei großem) der Wellenenergie ankommen, bei 10¹⁸ selbst ~10 % bzw. 0,3 %. **Setzung W (Spieler, 13. Dezember 2026):** der Großteil der Wellenenergie wird bei Dichten über 10¹⁸ m⁻³ gedämpft, also tiefer als die Oberschicht, und in Wärme gewandelt (brechen, Newtonsche Kühlung, Turbulenz). Plausibel nach dem Verlauf der Dämpfung auf der Erde, **nicht gerechnet**. **Zahl (auf Wunsch des Spielers, 13. Dezember 2026):** höchstens 0,009 % des Wellenflusses am Boden (0,26 W/m² bei 70 Pa) erreichen Dichten unter 10¹⁸ m⁻³; so liegt die Heizung bei allen gescannten Dichten unter der Obergrenze (strengster Fall 10¹⁶ m⁻³, Grenze 0,0096 bis 0,0135 %). Die frühere Fassung („unterhalb von 10¹⁸“) war mehrdeutig und ist ersetzt.
- **Atomarer Sauerstoff als Kühler und Hebel:** Die Kühlung der Oberschicht hängt stark an O (Linien 63/147 µm, CO₂-Stöße). Mit nur 0,01 % O trägt die Luft 10–300× weniger (bei 10¹⁷: 7·10⁻⁶ statt 6,7·10⁻⁵) und die Grundlinie ist schon 218 K statt 151 K. Das ferne UV macht den O selbst: O₂ wird gespalten, die Wiederverbindung (O+O+Xe) dauert bei 6·10¹⁹ m⁻³ ~8 Tage (N₂-Rate; mit der 10fachen noch ~18 h, mit der 60fachen ~3 h ≈ Nachtlänge), der Tag ist 4–6 h. Also **x(O) ≈ 2·x(O₂) ≈ 1–2 %** (`atomicOxygen`): das ferne UV ist hier eher Helfer als Heizer. Nicht gerechnet: Ozon, HOx-Kreisläufe, Mischung nach unten.

**Ergebnis (Weltblatt 2: `HEAT_TOLERANCE`, `heatTolerance`):** Tragbare Zusatzheizung der Oberschicht (Mittel, nach Wirkungsgrad) bei CO₂ 0,3 %, O 1 %: 10¹⁶ m⁻³ 3,5·10⁻⁵ · 10¹⁷ 1,3·10⁻⁴ · 10¹⁸ 8,9·10⁻⁴ · 10¹⁹ 0,11 · 6·10¹⁹ > 0,3 W/m²; bei CO₂ 0,1 % etwa 30–50 % weniger (2,5·10⁻⁵ … 4,3·10⁻² …). Die XUV-Heizung bei F6 (2·10⁻⁵) liegt 3–7× darunter. **CO₂ nicht unter 0,3 %** senken (Zeilen für 1 % CO₂ stehen noch aus, Scan in `pruefung/r3/heizung-A`). **F6 neu gefasst:** der Deckel 4·10⁻⁴ W/m² gilt für **alles Licht unter ~145 nm** (100–130 nm eingeschlossen, dort würde eine Chromosphäre ein Vielfaches des Schwarzkörpers liefern), nicht nur für „XUV“.

**Folge:** Die Luft hält unter **Setzung W** (neue Fassung, noch nicht geprüft) und mit **x(O) ≈ 1 %**. Neue Pfeile bleiben: **P2 → L1, L0 → L1, L5 → L1**, dazu **F4 (Spektrum 130–175 nm) → L1** und **O₂ (L0) → O → L1**. **Offen (Eingangsliste):** blinde Zweitprüfung mit Eingaben aus dem Weltblatt; O₃/Hartley (200–310 nm) heizt die Stratosphäre (L2, nicht gerechnet).

### B. Kohlenstoff-Vorrat der Luft – Frage 84 (zu Frage 75)

**Rechnung (Abschätzung B, 13. Dezember 2026; Weltblatt 2: `oxygenEscape`, `carbonShareHistory`, `maxAge`):**
1. **Das Entweichen ist größer als bisher gerechnet.** Das ferne UV spaltet den O₂ (Abschätzung A), und atomarer O entweicht leichter: 3,5 kg/s je 1 % O, 3,7 kg/s je 1 % O₂ am Boden der Oberschicht (Modell 5.19, `pruefung/r3/kohlenstoff-B`). Bei „1 % O₂“ in gespaltener Luft sind das **~6,7 kg/s statt 3,1–5,7**; bei 0,1 % O₂ 0,67 kg/s. **Kopplung A↔B:** der O kühlt (Abschätzung A), aber er entweicht; wenig O senkt den Verlust und die tragbare Heizung zugleich (0,5 % O: 1,7 kg/s).
2. **Lava-Senke** bleibt 0,3–6 kg/s O₂ (5.16; hängt nicht am O₂-Anteil, wohl aber an der Oberflächenoxidation bei pO₂ = 0,1 bar, halb so viel wie auf der Erde); sie ist der größte Schwankungsbereich (Faktor 20).
3. **Bedarf an Kohlenstoff** (Schale 1,9–2,3·10¹⁸ kg): **1 Mrd a bei konstant 1 % O₂: 3,6–7,9 % C**; mit der O₂-Geschichte aus A1 (0,1 % für 700 Mio a, dann 1 % für 300 Mio a): **1,4–5,3 %**; 300 Mio a bei 1 %: 1,1–2,4 %.
4. **Maßstab:** CI-Chondrit ~3,5 % C, CM ~2 %, gewöhnliche Chondrite 0,1–0,5 %, Erdmantel 0,01–0,02 % [mem]. Die Luft von 1 Mrd a bei konstant 1 % verlangt also **mehr Kohlenstoff als der kohlenstoffreichste Meteorit**; auf Erdniveau trüge die Schale die Luft nur 3–6 Mio a. Bei CI-Kohlenstoff trägt sie konstant 1 % O₂ für **540–990 Mio a** (Kern 0,61; bei 0,68: 445–810 Mio a).
5. **Chemie (unverändert):** Ein Merkur-Kern nimmt Kohlenstoff auf; ein CI-reiches Silikat passt nur, wenn der Kohlenstoff **nach** der Kernbildung kommt (spätes Material, F10). Nicht gerechnet: ob der Kohlenstoff als Karbonat (Ca+Mg-Kapazität ~12 % C) oder reduziert vorliegt.

**Entscheidung (Spieler, 13. Dezember 2026, bestätigt):** Die Luft von ~1 Mrd a trägt nur mit **drei Dingen zugleich**: (1) **Kohlenstoff auf CI-Niveau (~3,5 % der Silikatschale)**, später als der Kern geliefert; (2) die **O₂-Geschichte** aus A1 (niedrig bis vor ~300 Mio a); (3) **Lava-Senke ≲ 3 kg/s**. Fällt eines weg, wird die Luft jünger: konstant 1 % O₂ ergibt 0,5–1 Mrd a. Die bisherige Setzung „≥ 1 Gew.-% C“ ist damit **zu klein** und wird durch „~3,5 %“ ersetzt. Neuer Pfeil: **P1/P3 → L4**, **P0 → A1**, **A (O) → B**.

### C. Hydrat an Land – L8 prüft nur das Meer (Enge 4, Reichweite 5) – Frage 85

Die Luft kühlt mit 62 K/km (trocken, c_p von Xenon 159 J/(kg·K)) bzw. 35–40 K/km (feucht). Bei 305–320 K am Meer und 10 bar liegt die **Hydratgrenze bei 0,23–0,50 km Höhe** (`lineHeights`), die **Schneegrenze bei ~0,5–1,3 km**. Regen und Schnee oberhalb der Hydratgrenze werden zu Xenon-Hydrat; es bleibt liegen und wächst zu **Hydratgletschern**, die sich unten an der Grenze wieder auflösen (das Xenon kehrt in die Luft zurück). Die Luft ist dadurch **nicht** zwangsläufig verloren, es stellt sich ein Gleichgewicht ein wie bei Eis auf der Erde. Die ganze Luft (5·10¹⁵ kg Xenon) steckt in ~4 800 km³ Hydrat (56 % Xe, `hydrateSink`).

**Rechnung (Abschätzung C, 13. Dezember 2026, `hydrateHeld`, `steadyPressure`):** Land, dessen Fläche über der Höhe z wie exp(−z/hs) abnimmt (hs = mittlere Landhöhe; Erde ~840 m), 50 % der Kugel, Gletscherdicke H im Gleichgewicht:
- **hs 150 m (flach):** 4 % der Kugel über der Grenze; Luft hält bei H 100 m 9,5 bar, bei 300 m 8,8, bei 1 km 6,9, bei 2 km 5,3 (312 K).
- **hs 300 m:** 15 % über der Grenze; H 100 m: 8,5 bar, 300 m: 6,3, 1 km: 2,7, 2 km: 1,1.
- **hs 600 m (Erdähnlich):** H 100 m: 7,4 bar, 300 m: 3,6; ab H 1 km schluckt das Land die ganze Luft.
- Der Druck stützt sich selbst nur wenig: je bar Verlust steigt die Grenze nur um 0,02–0,03 km (die frühere Angabe 0,04–0,1 km war zu hoch).
- **Je 1 bar (10 %) Verlust darf die Fläche über der Grenze höchstens ~9 % (H 100 m), ~3 % (300 m) oder ~1 % (1 km) der Kugel sein.** Die Zeit ist nicht der Engpass (Wasser für 4 800 km³ Hydrat ist ein kleiner Bruchteil des Meeres).
- **Obergrenze der Höhe:** Über **1,9–2,2 km** (trockene Adiabate; feuchte Pseudoadiabate 2,1–2,7 km, `xenonCondensationMoist`) kondensiert Xenon aus der Luft (Kältefalle, `xenonFrostHeight`). **Korrigiert (Durchsicht 8, 13. Dezember 2026):** Am Schnittpunkt ist es 176–186 K, über dem Tripelpunkt (161,4 K): Xenon fällt **flüssig** aus (Tau, Nebel, Regen), nicht als Reif. Die frühere Angabe „feucht 3,2–3,7 km“ nahm den Druck aus der trockenen Adiabate; mit konstant 37 K/km wären es 4,0–4,5 km, aber so weit hinauf bleibt die Luft nicht feucht. Ob die Kältefalle überhaupt erreicht wird, hängt an der Tropopause (Eingangsliste). Höher ist also nur Gipfelfläche mit Xenonreif, nie ein Hochland.

**Entscheidung (Spieler, 13. Dezember 2026, bestätigt):** Der Gelände-Generator begrenzt **die Fläche**, nicht die Gipfelhöhe: **höchstens ~3 % der Kugel (~1 500 km²) liegen über 0,35 km** (Meereshöhe 0 = Meeresspiegel), Gipfel bis ~2 km; der Rest ist Tiefland, Küste und Meer. Das gilt für H ≈ 300 m (Hydratgletscher wie Bergletscher der Erde); sind die Gletscher dicker (Eisschild 1–2 km), fällt der Wert auf ~1 %. Die Hochländer tragen dann Hydratgletscher und (über ~2 km, falls die Kältefalle erreicht wird) flüssigen Xenontau als **sichtbaren Fund** (Hydrat statt Wassereis, löst sich unten). Das trockene Hochland (P3) bleibt Option (kein Niederschlag, kein Hydrat). Neuer Pfeil: **L3/Gelände → L0**; Spalte „Reichweite“ des Generators.

**Offene Modellfrage: der Gletscher-Abschluss (13. Dezember 2026, vor jeder weiteren Hydrat-Rechnung zu klären).** Die Restdrücke der Tabelle oben hängen an der Gletscherdicke H, und die ist nicht festgelegt. Zwei Modelle stehen gegeneinander:
- **(a) Weltblatt** (`steadyPressure`, `hydrateHeld`): H ist eine Annahme (100 m bis 2 km). Der Druck folgt nur aus der Massenbilanz, Zahlen wie 9,5 bar bei hs 150 m, H 100 m.
- **(b) Blindtest Lauf 2** (`pruefung/r3/hydrat-C/lauf2_rechnung.py`, Funktionen `ps_top`, `H_eq`): Die Oberseite der Schicht (Höhe z* + H) muss im Gleichgewicht mit der Luft darüber sein. Dann ist H eine Folge: trocken H* ≈ 658 m bei hs 300 m, Restdruck ≈ 0,25 bar; feucht 35 K/km H* ≈ 2 km. Unter (b) verlieren Hydratgletscher fast die ganze Luft, Frage 6 hat keine Obergrenze aus dem Druckverlust.

**Warum das vor den nächsten Prüfungen zählt:** Die Flächenregel aus Frage 85 (≤ ~3 % der Kugel über 0,35 km) rechnet mit H ≈ 300 m, also mit (a). Unter (b) fällt die Zahl deutlich. Die Frage, ob (b) physikalisch gilt, ist offen; dazu kommt, dass die feuchte Setzung 35–40 K/km nach Lauf 1 nicht zu reinem Xenon passt (21–33 K/km).

**Regel für alle folgenden Hydrat-, Frost- und Flächenprüfungen:** Jede Rechnung nennt, welches Abschlussmodell sie nutzt, und gibt (a) und (b) getrennt an. Keine Restdruck-Zahl wandert in die Weltkarte, bevor der Spieler (a), (b) oder ein drittes Modell gewählt hat. Die Flächenregel aus Frage 85 bleibt vorläufig.

### D. U3 passt nicht zu den eigenen Zahlen – Frage 86

Gegen CI-Chondrite: Uran (25–45 ppm in der Schale, ~35 % der Masse) **1,1–2·10³-fach**; Platinmetalle (10–30 % von 61–68 % der Masse) **1,8–6·10⁴-fach**; Xenon **~175 × solar** (je Gestein). „~10⁵ × r-Prozess“ trifft keinen davon genau, und ein einziger Faktor gibt nicht alle drei. Folgte das Uran dem Faktor der Platinmetalle, wäre die Wärme 10–50× größer – der Planet wäre geschmolzen (P1). Der Zerfall des Urans in einer alten Galaxis erklärt nur Faktor ~2–5.

**Folge:** U3 als Element-für-Element-Setzung führen (Anreicherung je Element, mit Begründung), oder die Platinmetalle aus dem Kern nehmen (68 % Fe-Ni gibt die Dichte fast allein). **Reichweite von U3 auf 5**: Es ist Vorfahr von F9, F10 und P0 (alle R 4–5).

### E. Der Δv-Rahmen gilt nur für den Hinweg – Frage 87

Grob, ab Grünhafens Bahn, mit Ballon daheim (+1,1–1,2), Rückkehr mit Eintritt in die Luft (Hitzeschild):

| Ziel | hin und zurück | Eintritt daheim |
|---|---|---|
| Monde | ~0,9–1,2 (Übergang 0,24–0,27 je Richtung, dazu Landung) + Ballon | – |
| kalte Schwester, Ballon dort | ~3,6 km/s | 1,5 km/s |
| kalte Schwester, Bodenstart dort | ~5,4 km/s | 1,5 km/s |
| Gürtel | ~4,4 km/s | 1,8 km/s |
| Riese samt Mond | ~4–6,5 km/s | 2,2 km/s |
| Glutstein | ~6–7 km/s | 2,0 km/s |

**Folgen:** (1) G0 muss sagen, ob der Rahmen Hin- und Rückweg meint, pro Stufe oder gesamt, und ob der Ballon zählt. (2) **Der Ballon wird zum Modul für den Rückweg** von Körpern mit Xenonluft: ein H₂-Ballon für 2 t braucht nur 40–60 kg H₂ (der Auftrieb eines Ballons mit offenem Hals hängt nicht an der Höhe: ~64 kg je kg H₂). (3) Glutstein ist auch spät ohne Tanken vor Ort kein Ziel mit Rückweg.

**Monde (offen in 5.21):** Übergang ab 90-km-Bahn mit Angleichen 0,24 km/s (Mond bei 690 km) bis 0,27 km/s (3 000–4 600 km), dazu die Landung. Die 0,13 des Prüfers decken nur den Abflug; die eigenen 0,35 enthalten wohl die Landung. Erledigt.

### F. Andere Körper und die eigene Setzung

- **Kalte Schwester:** F10 setzt Material reich an Xenon, Kohlenstoff und Wasser. Bei 1,9 a₀ (nahe der Schneegrenze, ~2,8 a₀ bei T_eq 170 K) wäre sie eher **nasser** als Grünhafen, und ~80 m Wasser binden ihr Xenon als Hydrat. „Muss trocken sein“ widerspricht der eigenen Setzung. Neuer Pfeil: **F10 → F7**. Frage 88.
- **Heiße Schwester:** Der F6-Deckel liegt bei 0,7 a₀ doppelt so hoch (~8·10⁻⁴ W/m²), und trocken fehlt ihr CO₂ und Wasser als Kühler. Sie verliert ihr Xenon also wahrscheinlich – ein **sichtbarer Xenon-Schweif** als Lockruf. Frage 88.

### G. Schnell erledigt

- **Frage 79 (Faktor 2):** Die Flut, die das Meer anregt, ist halbtägig; ihre Periode ist der halbe Tag. Also gilt Tag ≈ 2 × Beckenperiode (das Gleichgewicht knapp auf der langsamen Seite). Hergeleitet.
- **Frage 82 (Wärmefenster):** 25–45 ppm U mit Th/U 4 (125–225 ppm U+Th) in 1,9–2,3·10¹⁸ kg Schale geben **0,19–0,42 W/m²** – das ist P1. Das Fenster 0,15–0,4 W/m² war mit den richtigen Zahlen gerechnet; falsch war nur die Beschriftung „30–85 ppm“ in 5.16. Die Kohlenstoffgrenze ändert sich dadurch nicht.
- **Xenon bei 10 bar ist nicht ideal:** Die kritische Temperatur (289,7 K) liegt im Klima; Dichte und c_p weichen um ~5–8 % ab (Kompressibilität ~0,93–0,95). Betrifft L2, die Temperaturabnahme mit der Höhe und den Code.
- **Feuerfenster (T1):** Bei c_p ~21 J/(mol·K) und ~4 kJ je mol Luft und % O₂ brennt eine Flamme erst ab ~6–7 % O₂. Mit B7 (≥ 0,7–0,8 %) liegt O₂ also in einem Fenster von ~0,7–6 %; L9, L4 und A1 drücken nach unten.

### H. Methode

1. **Das Weltblatt für die neue Welt fehlt.** `src/world/sheet.test.ts` rechnet noch mit G = 1000×. Ohne es erreicht kein Wert Stufe A, und „eine Zahl, ein Ort“ gilt nicht. Fast alle Fehler aus Nachtrag 6 und 7 (Inventar, Schalenmasse, Radius des äußeren Riesen, Einheiten C gegen CaCO₃) hätte eine Rechnung in Code gefangen. **Das Weltblatt 2 ist der größte Hebel und billig** (reine Arithmetik aus den Setzungen).
2. **„Blind“ ist nicht unabhängig genug.** Prüfer aus derselben Modellfamilie, Auftrag vom Autor; Fehler im Auftrag laufen mit (5.23: echtes G, falsches Inventar). Blindprüfungen für Schranken und Größenordnungen; Arithmetik gehört als Test ins Weltblatt.
3. **Enge sitzt zwischen den Knoten.** E × R bewertet Knoten; eng sind die Fenster, die mehrere Knoten gemeinsam setzen (O₂ zwischen B7, T1, L9, A1; Meerestiefe zwischen P2, M1, L4, A1). **Vorschlag: eine Liste der Fenster** – jeder gesetzte Wert mit Unter- und Obergrenze und dem Knoten, der die Grenze liefert. Gesetzte Werte bekommen heute keine Enge, obwohl gerade zwischen ihnen die engsten Stellen liegen.
4. **Reichweite aus dem Graphen:** Ein Knoten hat mindestens die Reichweite seiner Folgeknoten (U3 → 5).
5. **Filter der Seele:** Ändert die Antwort etwas, das der Spieler sieht oder misst? Ja: Kalk und Karst, Hydratgletscher, Xenonseen, Xenon-Schweif, ob es die Luft gibt. Nein: N-Körper über 1 Mrd a, Fläche des XUV-Eintrags (Frage 78), Pfeil F2 → F4 (Frage 81).

### I. Laufpfad (Vorschlag)

1. Nur drei billige Abschätzungen, die eine Setzung mit Reichweite 5 kippen können: **A** (Heizung der Oberschicht), **B** (Lava-Senke, Kern gegen Kalk), **C** (Hydrat an Land, Berghöhe).
2. **Weltblatt 2 in Code.**
3. Welt 1 einfrieren, Code-Umbau (braucht fast nur stehende Zahlen, dazu die Berghöhe aus C und Xenon-Stoffdaten).
4. Langzeit-N-Körper, Radien der Riesen, Kältefalle, B9 warten, bis der Erkundungs-Test zeigt, was der Spieler misst.

---

## 8. Eingangsliste

Neue Befunde landen **nur hier**, eine Zeile je Befund: Datum · Befund · Enge · Reichweite · Stelle. Sie wandern erst nach einer Prüfung in Knoten und Weltblatt, und der Eintrag wird dann gestrichen. Nichts hier gilt als Tatsache.

| Datum | Befund | E | R | Stelle |
|---|---|---|---|---|
| 13.12.2026 | Abschätzung A: blinde Zweitprüfung mit Eingaben aus `HEAT_TOLERANCE` fehlt; Zeilen CO₂ 1 % im Scan; Ozon/Hartley (200–310 nm) heizt die Stratosphäre, nicht gerechnet (L2) | 4 | 4 | L1, L2 |
| 13.12.2026 | Abschätzung C: Dicke der Hydratgletscher (100 m–2 km) und Landhöhenverteilung (hs) sind Annahmen; **blinde Zweitprüfung (Lauf 2, mit Sugahara-Kurve) 13.12.2026:** stimmt überein bei Grenzhöhe (trocken 230/362/493 m), Landanteil, Xe-Menge (~4 990 km³), Kältefalle flüssig (1,9–2,2 km). **Abweichung:** Der Prüfer verlangt, dass die Oberseite der Gletscher im Gleichgewicht mit der Luft darüber ist; damit wird die Dicke eine Folge (H* trocken 658 m, Restdruck 0,25 bar), statt eine Annahme zu sein. Das Weltblatt setzt H frei und rechnet nur die Massenbilanz. Dazu: feuchte Hydratgrenze fehlt im Weltblatt (Prüfer 439–939 m); feste Kältefalle 2,3–2,6 km fehlt. **Entscheidung des Spielers offen** (Gletscher-Abschluss, betrifft die Flächenregel aus Frage 85); Xenon-Sättigung ideal gerechnet (T_krit 289,7 K, Realgas); die Kurve L8 (291,9 K bei 10 bar, Sugahara 2016) steht gegen 294,5 K (Süßwasser, 5.13): die Grenze läge ~0,05 km tiefer (nachgerechnet über die Adiabate), die Flächenregel eher enger. Die frühere Blindprüfung (Lauf 1) rechnete mit einer eigenen Kurve (4,5 bar bei 273 K) und lag deshalb um ~0,15 km daneben; ihr Ergebnis ist verworfen, nicht die Flächenregel | 4 | 5 | L8, L0, Generator |
| 13.12.2026 | Abschätzung B: Kohlenstoff-Maßstäbe (CI 3,5 % usw.) aus dem Gedächtnis `[mem]`; Lava-Senke 0,3–6 kg/s ist Faktor 20 breit; Karbonat- gegen Reduziert-Form und Kern-Aufnahme nicht gerechnet; blinde Prüfung fehlt | 5 | 5 | A1, L9, P0 |
| 13.12.2026 | Blindprüfung A, Lauf 1 (`pruefung/r3/blind-A`): Auftrag fragte nach der Heizung, die die Exobase „bei 270 K hält“ (mehrdeutig); der Prüfer rechnete die Mindestheizung, nicht die Obergrenze. Fragen 2 und 5 sind damit nicht mit `HEAT_TOLERANCE` vergleichbar; Lauf 2 mit „höchstens“ läuft | 4 | 4 | L1 (Prüfung) |
| 13.12.2026 | Blindprüfung A, Lauf 2 (`pruefung/r3/blind-A/lauf2`): Obergrenzen stimmen in der Größenordnung mit `HEAT_TOLERANCE` überein (Faktor 2–10). Heizung gegen Grenze: für n ≤ 10¹⁸ m⁻³ übersteigt die Wellenheizung die Grenze, weil `tideWaveFlux` den akustischen statt den Schwerewellen-Fluss nimmt (Periode 4–6 h ≪ N, also Schwerewelle; Faktor 10–30 kleiner) und das Band nicht tiefenaufgelöst ist. **Annahme W trägt damit für n ≤ 10¹⁸ nicht ohne Weiteres** | 4 | 5 | A (Annahme W), `tideWaveFlux`, L1 |
| 13.12.2026 | Schwarzkörper 5 500 K gibt unter 145 nm im Mittel 8,6·10⁻³ W/m², die Schranke F6 erlaubt 4·10⁻⁴ (22-fach): F6 setzt ein unterdrücktes UV unter 145 nm voraus, das nirgends begründet ist | 4 | 5 | F6, L1 |
| 13.12.2026 | Atomarer O: Xenon-Abschirmung (σ_Xe unbekannt, 10⁻²³…10⁻²² m²) lässt O bei 10¹⁹ m⁻³ auf ~0,04 % und bei 6·10¹⁹ auf ~0 fallen; `atomicOxygen` = 2·x(O₂) gilt nur ohne Abschirmung | 4 | 5 | L1, O (L0) |
| 13.12.2026 | Blindprüfung A, Lauf 3 (`pruefung/r3/blind-A/lauf3`, Setzung W neu gefasst): Heizungsobergrenze im Faktor 2–10 mit Lauf 2 und `HEAT_TOLERANCE` verträglich. **Setzung W nennt keinen Anteil**, der die Oberschicht erreicht; ohne Zahl bleibt Frage 4 offen. Die Wellenheizung schwankt zwischen Lauf 2, Lauf 3 und Weltblatt um 10² bis 10³ | 4 | 5 | W (Zahl fehlt), `tideWaveFlux`, L1 |
| 13.12.2026 | Sauerstoff: Lauf 3 hält O bei 10¹⁹ m⁻³ auch bei σ_Xe = 10⁻²² m² bei ~2 %, Lauf 2 findet dort fast null; Ergebnis hängt an der Massenbilanz und der Verweilzeit, nicht geklärt | 4 | 4 | O (L0), L1 |
| 13.12.2026 | Die Obergrenze gilt für eine Schicht bei Dichte n, nicht für die Exobase (Exobase bei n ≈ 8–9·10¹⁴ m⁻³ in Lauf 2 und 3); das Weltblatt nennt sie „Exobase ≤ 270 K“ | 4 | 4 | L1, Weltblatt (`HEAT_TOLERANCE`) |
| 13.12.2026 | Durchsicht 8 (`pruefung/r3/durchsicht-8`): **Spektrum zweimal verschieden.** F6 braucht unter 145 nm ≲ 0,05 × Planck(5 500 K); Abschätzung A nimmt für 130–175 nm Planck(5 500 K) = 0,44 W/m². Mit dem kühlen Temperaturminimum (~4 400–4 600 K), das F6 natürlich begründet, sind es 0,008–0,02 W/m²: weniger O-Spaltung, also x(O) ≈ 1 % unsicher (A: Kühlung) und weniger Entweichen (B). Spektrum als eine Setzung ins Weltblatt, A und B damit neu | 5 | 5 | F4, F6, L1, A1 |
| 13.12.2026 | Durchsicht 8: **Kältefalle gegen Tropopause.** Skin-Temperatur ~212–227 K; dort kondensiert Xenon erst ab 7,6–12 bar, an der Tropopause sind ~3–4 bar: wahrscheinlich keine Xenonkondensation, „Gipfel bis ~2 km“ nicht erzwungen. Säule aus Strahlung und Konvektion nötig (L3). `xenonFrostHeight` feucht korrigiert, neu `xenonCondensationMoist` (2,1–2,7 km) | 4 | 4 | L3, Generator |
| 13.12.2026 | Durchsicht 8: **Hydratgrenze trocken gerechnet** (0,23–0,49 km); feucht 0,33–0,81 km, Flächenregel damit vorsichtig. Gletscher-Abschluss: (b) ist der Grenzfall ohne Fließen; Hydrat fließt zäher als Eis [mem], also eher (b). Vorschlag: entscheiden statt rechnen | 4 | 5 | L8, Frage 85 |
| 13.12.2026 | Durchsicht 8: **Kohlenstoff ist eine Redox-Frage.** CI-Kohlenstoff ist überwiegend organisch [mem], also eine O₂-Senke; zählen dürfen nur Karbonat und Wasser (3,5 % C als Karbonat = ~29 % Kalk). CI-Schale brächte ~3,7·10¹⁷ kg Wasser (~7 km Meer, 4× die Setzung). Folge als Fund: ~8·10¹⁶ kg begrabener organischer C in 1 Mrd a (Schwarzschiefer, Graphit) | 4 | 5 | A1, L9, L4, P0 |
| 13.12.2026 | Durchsicht 8: **F10 ist eine Anomalie des Festhaltens**, nicht der Häufigkeit (120–460× solar je Gestein; auch U3 mit ×10³ verlangte 10–50 % Einfang aus dem Nebel). Vorschlag: F10 in Weltenbau 2 als Anomalie führen, Xenon aus U3 nehmen | 3 | 5 | F10, U3, Frage 86 |
| 13.12.2026 | Durchsicht 8, Methode: Die Setzungen W, x(O), C 3,5 %, Lava, O₂-Geschichte, Flächenregel und „kalte Schwester trocken“ fehlen in Weltenbau 2 (Regel 6). Vorschlag: aufnehmen; A1 auf „≥ 0,5 Mrd a“ lockern prüfen | 3 | 5 | Weltenbau 2, A1 |
| 15.12.2026 | **Sauerstoff aus dem lokalen Photolyse-Gleichgewicht** (Option A, T_UV 4 500 K; O₂-Querschnitt Yoshino 2005 130–175 nm und SR-Banden 179–203 nm, CfA; `pruefung/r3/sauerstoff`, `pruefung/r3/heizung-A/README_O.md`). Box-Gleichgewicht mit k₃ (N₂-Rate): x(O) ≈ 2 % bis 10¹⁷ m⁻³, 0,17 % bei 10¹⁸, 0,017 % bei 10¹⁹, 0,003 % bei 6·10¹⁹; Band 175–203 nm trägt nur ~1 % bei. Tragbare Heizung (rf 1): 6,4·10⁻⁴ (10¹⁸, alt 8,9·10⁻⁴), 0,031 (10¹⁹, alt 0,11), 0,023 W/m² (6·10¹⁹, alt unbegrenzt). **Spanne rf 0,1–10 (bisektiert, ±2,5 %, `pruefung/r3/heizung-A/README_O.md`):** **Nachprüfung 16.12. (Bracket-Status je Punkt):** 10¹⁸ gültig: rf 10 → 3,31·10⁻⁴, rf 0,1 → 1,13·10⁻³ W/m². Bei 10¹⁹ und 6·10¹⁹ wird die 270-K-Grenze im geprüften Bereich nicht erreicht; frühere Werte dort (6·10⁻³, 0,024, 0,015, 8,4·10⁻³) waren Löserabbrüche und sind zurückgenommen. **Anderson-Scan 17.12. (10¹⁹):** rf 0,1 ohne Schwelle bis 0,1 W/m² (206 K); rf 10 bei 2,6–3,0·10⁻² W/m² (264 K, Löserabbruch), Grenze nicht sicher bestimmt, `README_O.md`. **Korrektur (Feingitter, Blindprüfung):** Die Grenzen ab 10¹⁹ sind Löser- bzw. Abflussgrenzen (noconv, hydro), keine 270-K-Übergänge; die Nichtmonotonie ist daher nicht belegt, siehe `README_O.md`, Korrektur. Gültig nur 10¹⁸ (rf 0,1 und 10) und tiefere Dichten. **Folge für W:** nur für 10¹⁸ belastbar: höchstens 0,13–0,43 % der Wellenenergie (bis 0,26 W/m²) als Wärme; 10¹⁹ und 6·10¹⁹ offen. **Offen:** Tag–Nacht-Mittel, Transport | 4 | 5 | L1, L0 (O), W, L9, A1 |
| 19.12.2026 | **Phase 0 entschieden** (Spieler, [Entscheidungsblatt](pruefung/r3/phase-0-entscheidungen/README.md)): Spektrum 4 500 K unter 200 nm bestätigt (F6); Heizungsrechnung auf dem Stand vom 17.12. abgeschlossen (L1); F10 als Anomalie, U3 ohne Xenon; Luft ≥ 0,5 Mrd a (A1); Vorrat als Redox-Bilanz, Material trockener als CI; Gletscher H ≈ 300 m (L8); Δv-Rahmen = Hinweg (G0); kalte Schwester trocken, heiße Schwester mit Xenon-Schweif (F7). **Offen daraus:** (1) ~~Redox-Bilanz als Zahl im Weltblatt~~ **erledigt 19.12.:** `redoxCarbonNeed`, `redoxAge` (ersetzt die Rechnung mit `carbonShareHistory` für den Vorrat; Annahme Wasser s. A1, zu bestätigen); (2) ~~Abschätzung B mit dem Spektrum 4 500 K~~ **nachgerechnet 19.12.:** Verlust 6,9 statt 6,7 kg/s bei 1 % O₂ + 1 % O (`pruefung/r3/kohlenstoff-B/escape_A.py`); Zahlen von B bleiben; (3) **Setzung W bei 10¹⁹–6·10¹⁹ m⁻³**: Heizgrenze dort offen, nur rechnen, wenn ein sichtbares Ergebnis daran hängt | 4 | 5 | F6, L1, F10, U3, A1, L8, G0, F7 |
