# Durchsicht 8: Projektlage, Methode, nachrechenbare Inhalte – 13. Dezember 2026

Auf Wunsch des Spielers: weltkarte.md, weltenbau.md, plan.md und das Weltblatt (`src/world/sheet2.ts`) gelesen, die leicht nachrechenbaren und die konzeptionellen Teile geprüft. Schwere Rechnungen (N-Körper, Thermosphärenmodell 5.19, Gezeitengleichgewicht 5.20) sind **nicht** nachgerechnet. Skript: `check.py` in diesem Ordner. Stoffdaten aus dem Gedächtnis sind mit [mem] markiert. Stufe C, nicht blind geprüft.

## 1. Bestätigt (nachgerechnet, stimmt)

| Was | Ergebnis |
|---|---|
| Grünhafen | M 5,93·10¹⁸ kg, ρ 5 526 kg/m³, Bahn 789 m/s, Flucht 1 116 m/s |
| Leuchtkörper | 7,00 km/s, Jahr 25,03 d, Fluss 2 192 W/m², T 5 494 K, 0,75° |
| Hill-Radius, Synchronbahn | 11 600 km; 592 / 687 / 776 km bei 4 / 5 / 6 h |
| Xenon- und O₂-Inventar | 5,17·10¹⁵ kg (8,7·10⁻⁴ der Masse); O₂ 1,27·10¹³ kg |
| Kern und Schale | Kern ~40 % des Volumens, 64 % der Masse, Schale ~17 km: passt |
| Wärme aus U+Th | ~0,37 W/m² bei 35 ppm U, Th/U 4, 17,5 km Schale: passt zu P1 |
| Gas Xenon | Skalenhöhe 1,8–2,0 km, Schall 169–181 m/s, trocken 62 K/km; feucht am Meer 34–43 K/km (305–320 K) |
| Hydrat als Senke | ganze Luft = 140–340 m Hydrat über 30–70 % Land, ~80 m Wasser bindet alles |
| Feuer, Ballon | Flamme +212 K bei 1 % O₂; 64 kg Auftrieb je kg H₂ |
| Reisen (Hohmann, ab 90 km) | Abflug heiße Schwester 0,46, kalte 0,73, Gürtel 1,08, Riesen 1,56 / 1,96 km/s; Flugzeit 10 / 22 / 30 / 56 / 130 d; synodisch 35 / 41 / 33 / 28 / 26 d |
| Xenon gegen solar | 120–460× die Xenonmenge, die in solarer Zusammensetzung mit dem Gestein käme (je nach Normierung auf Fe oder Si); „~175 ×“ liegt in der Spanne |

Die Arithmetik der tragenden Zahlen ist in Ordnung. Die Probleme liegen in Modellannahmen, in der Bilanzführung und in der Dokumentpflege.

## 2. Korrigiert in dieser Durchsicht

1. **Rechenfehler im Weltblatt, `xenonFrostHeight` mit eigener Temperaturabnahme:** Der Druck kam aus der Exponenten der trockenen Adiabate, auch wenn 37 K/km übergeben wurde. Das Ergebnis „feucht 3,2–3,7 km“ war falsch. Mit richtiger Hydrostatik ergibt konstant 37 K/km 4,0–4,5 km. So weit hinauf bleibt die Luft aber nicht feucht. Neue Funktion `xenonCondensationMoist`: Pseudoadiabate, unten feucht, oben trocken, ergibt **2,1–2,7 km**. Die Tests waren auf den falschen Wert festgelegt; sie prüften, ob Dokument und Code übereinstimmen, nicht ob die Rechnung stimmt.
2. **Xenon kondensiert flüssig, nicht als Reif.** Am Schnittpunkt herrschen 176–186 K, der Tripelpunkt liegt bei 161,4 K. „Gefriert aus“ und „Xenonreif“ sind ersetzt durch flüssigen Xenontau und Xenonnebel (weltenbau 6, Weltkarte Nachtrag 7 C, plan Frage 85). Die Blindprüfung von C hatte „flüssig“ schon gefunden; in die Texte war es nicht übernommen.
3. **Veraltete Stellen:** README Version 0.6.68 → 0.6.71; plan 1 und 2 „3–4 km/s … und die Riesen“ (G0: Riesen erst spät mit 4–5); plan „Reisen ~2 km/s“ an zwei Stellen; plan „Weltblatt der neuen Welt fehlt noch“ (`sheet2.ts` gibt es mit 40 Tests); weltenbau 1 „Kohlenstoff … offen, Frage 84“ (am 13. Dezember entschieden: 3,5 %); Weltkarte 4.6 „B ist als Nächstes dran“ (B ist gerechnet).

## 3. Befunde, die Setzungen mit Reichweite 5 berühren (in die Eingangsliste eingetragen)

### 3.1 Das Spektrum des Leuchtkörpers ist zweimal verschieden angenommen (E 5, R 5)

F6 deckelt das Licht unter 145 nm auf 4·10⁻⁴ W/m². Abschätzung A rechnet das ferne UV aber mit einem Schwarzkörper von 5 500 K. Nachgerechnet, gemittelt am Planeten:

| Strahlungstemperatur | < 145 nm (÷4) | 130–175 nm |
|---|---|---|
| 5 500 K | 8,7·10⁻³ (22× über F6) | 0,44 W/m² |
| 5 000 K | 1,3·10⁻³ | 0,089 |
| 4 600 K | 2,1·10⁻⁴ (passt zu F6) | 0,019 |
| 4 400 K | 7·10⁻⁵ | 0,008 |

**Die gute Nachricht:** F6 hat eine natürliche Begründung. Ohne Chromosphäre kommt das UV aus den kühlen äußeren Schichten (Temperaturminimum ~0,8 T_eff). Dann liegt es von selbst unter dem Deckel. **Die schlechte:** Mit diesem Spektrum ist das ferne UV 20–50× schwächer, als A annimmt. Davon hängen zwei Setzungen ab, und zwar gegenläufig:
- **A (Kühlung):** x(O) ≈ 1–2 % kommt aus der Spaltung des O₂ durch dieses ferne UV. Ohne O trägt die Oberschicht 10–300× weniger Heizung.
- **B (Entweichen):** 6,7 kg/s gelten für gespaltene Luft. Weniger O heißt weniger Verlust, also braucht es weniger Kohlenstoff.

**Vorschlag:** Das Spektrum wird **eine** Setzung (eine Funktion im Weltblatt, z. B. Planck mit T(λ): 5 500 K im Sichtbaren, ~4 500 K unter 200 nm). Damit werden A und B einmal neu gerechnet. Die Anomalie ist ohnehin gesetzt, also darf das Spektrum frei gewählt werden. Es muss nur überall dasselbe sein.

### 3.2 Die Kältefalle bei 2 km setzt eine Luft voraus, die der Adiabate bis ~180 K folgt (E 4, R 4)

Die Kondensationshöhen (1,9–2,7 km) verlängern die Adiabate ohne Ende. Darüber liegt aber eine Schicht im Strahlungsgleichgewicht. Grobe Skin-Temperatur: T_e/2^¼ ≈ **212–227 K** (Albedo 0,45–0,58). Dort kondensiert Xenon erst ab 7,6–12 bar, an der Tropopause sind es ~3–4 bar. **Wahrscheinlich kondensiert auf Grünhafen nirgends Xenon**, es sei denn, CO₂ kühlt die Höhe stark (wie die Mesopause der Erde). Damit sind „Gipfel bis ~2 km“ und „Xenonwolken an der Tropopause“ nicht von der Physik erzwungen. Bis eine Säule aus Strahlung und Konvektion gerechnet ist (L3), sind beide offen. Die 222 K in 8 km aus G1 passen zur Skin-Temperatur. Fürs Spiel heißt das: Die Gipfelhöhe ist vermutlich frei; begrenzt wird nur die **Fläche** über der Hydratgrenze.

### 3.3 Hydratgrenze aus der trockenen Adiabate, Gletscherdicke offen (E 4, R 5)

`lineHeights` rechnet die Hydratgrenze mit 62 K/km: 0,23–0,49 km. Mit der feuchten Pseudoadiabate sind es **0,33–0,81 km**. Die mittlere Temperaturabnahme echter Atmosphären liegt näher am feuchten Wert (Erde: 6,5 gegen 9,8 K/km). Bei hs 300 m wäre die erlaubte Fläche dann 1,5–3× größer. Die Flächenregel 3 % ist also vorsichtig gewählt.

**Zum Gletscher-Abschluss (a gegen b):** (b) ist das thermodynamische Endstadium **ohne Fließen**. Die Oberseite eines Gletschers liegt höher, ist kälter und damit stabiler; das ist die Höhen-Rückkopplung, wie bei den CO₂-Kappen des Mars. Was die Dicke wirklich begrenzt, ist das Fließen. Gashydrate sind deutlich zäher als Eis (Methanhydrat ~20× [mem, Durham 2003]). Hydratgletscher würden also eher dicker als Eisgletscher, also eher in Richtung (b). **Vorschlag:** Nicht weiterrechnen, sondern entscheiden. Entweder „Hydrat fließt wie Eis, H ≈ 300 m“ (Setzung, in Abschnitt 2 des Weltenbaus) oder „Hochland ist trocken“ (P3 bietet das schon an: kein Niederschlag, kein Hydrat).

### 3.4 „Kohlenstoff auf CI-Niveau“ zählt das Falsche (E 4, R 5)

1. **Was die Luft braucht, ist Oxidationskraft, nicht Kohlenstoff.** Jedes entweichende O₂ muss ein oxidierter Stoff bezahlen: Karbonat, das CO₂ liefert, dazu Wasser, Fe³⁺ oder Sulfat. Der Kohlenstoff in CI-Chondriten ist aber überwiegend organisch, also reduziert; Karbonat ist nur ein kleiner Teil [mem]. Reduzierter Kohlenstoff ist eine zusätzliche **Senke** für O₂, wie die Lava. Der Vergleich „3,5 % = CI“ passt deshalb nur, wenn der Kohlenstoff als Karbonat vorliegt: **~29 % Kalkstein** in der Schale.
2. **CI-Material bringt Wasser mit.** Eine Schale aus CI-artigem Material mit ~18 % Wasser [mem] trüge ~3,7·10¹⁷ kg, also ein globales Meer von **~7 km**. Das ist 4× das gesetzte „früher mehr Wasser“ (9·10¹⁶ kg) und das 90-fache dessen, was alles Xenon als Hydrat bindet. Die Setzung muss sagen, wohin dieses Wasser geht, oder dass das Material trockener war als CI.
3. **Eine sichtbare Folge, die noch fehlt:** Jedes kg entwichenes O₂ hinterlässt 0,375 kg begrabenen organischen Kohlenstoff. In 1 Mrd a bei ~6,7 kg/s sind das ~8·10¹⁶ kg, ~4 % der Schale. Grünhafen hätte damit **überall Schwarzschiefer und Graphit**: ein guter Fund, der zur Erzählung „der Atem der Lebenden entweicht“ passt.

**Vorschlag:** Den Vorrat im Weltblatt als Redox-Bilanz führen (mol O₂-Äquivalent aus Karbonat + Wasser − Lava − begrabener C) statt als „% C“.

### 3.5 Natives Xenon ist ein Problem des Festhaltens, nicht der Häufigkeit (E 3, R 5)

0,24 % Xenon im Silikat sind 120–460× mehr als das ganze Xenon, das in solarer Zusammensetzung mit diesem Gestein käme. Echtes Gestein hält davon nur einen winzigen Bruchteil (5.22: 10⁻¹¹ bis 3·10⁻⁶). Auch eine Galaxis mit 10³× mehr Xenon (U3) verlangte noch, dass das Gestein 10–50 % des Xenons aus dem Nebel einfängt. **F10 ist damit sachlich eine zweite Anomalie** und keine Folge von U3. **Vorschlag:** F10 in Weltenbau Abschnitt 2 als Anomalie führen. Xenon aus U3 herausnehmen; U3 trägt dann nur noch Platinmetalle und U+Th, je Element gesetzt. Das vereinfacht Frage 86.

## 4. Methode und Verlauf

1. **Die Setzungen bilden eine Kette, und die eigene Regel 6 warnt genau davor.** Die 10-bar-Xenonluft trägt inzwischen: Leuchtkörper ohne Korona → natives Xenon → Setzung W (0,009 %) → x(O) ≈ 1 % → C 3,5 % → Lava ≲ 3 kg/s → O₂-Geschichte → Flächenregel → „kalte Schwester trocken“. In Weltenbau Abschnitt 2 stehen davon nur drei. Weltenbau Regel 6 sagt: *Eine Kette von Hilfsannahmen, die eine enge Stelle verdeckt, ist schlechter als eine ehrliche Dehnung.* **Vorschlag:** Alle diese Setzungen in Abschnitt 2 aufnehmen, damit die Länge der Kette sichtbar wird. Dann prüfen, ob **ein** Ziel nachgeben kann. Am billigsten ist A1: Das Alter der Luft sieht der Spieler nicht, nur über Funde. „Luft ≥ 0,5 Mrd a“ statt „1 Mrd a“ trägt schon bei konstant 1 % O₂ und CI-Kohlenstoff (B: 0,5–1 Mrd a). Damit fällt der Zwang zur O₂-Geschichte, und der Kohlenstoff ist weniger eng.
2. **Die Dokumente wachsen schneller, als sie sich pflegen lassen.** In 8 Tagen 295 Commits; Weltkarte 261 KB, Plan 157 KB, Archive ~700 KB. Die Weltkarte hat Nachtrag 6, Nachtrag 7 und eine Eingangsliste mit Läufen 1–3, obwohl am selben Tag „keine Nachträge auf Nachträge“ beschlossen wurde. Alle Widersprüche aus Abschnitt 2 dieser Durchsicht waren **veraltete Kopien** derselben Zahl. Die Zelle A1 in 2.2 enthält drei Fassungen hintereinander („Entscheidung des Spielers offen“ und „Festgeschrieben“ in derselben Zelle). Rang 4 nennt noch 1,6–7,3 % C und 14–61 % Kalk, L4 nennt 30–260 und 30–470 Mio a. **Vorschlag:** Weltenbau und Plan nennen Zahlen nur noch über die Knoten-ID, mit höchstens einer Kopfzahl. Die Weltkarte bekommt eine reine Tabelle ohne Geschichte; die Geschichte gehört ins Archiv.
3. **Die Tests des Weltblatts sichern Übereinstimmung, nicht Richtigkeit.** Der Fehler in 2.1 war durch einen Test festgeschrieben. Tests sollten zusätzlich **unabhängige** Grenzfälle prüfen (z. B. dass ein konstanter Gradient denselben Druck gibt wie die hydrostatische Integration) und physikalische Schranken (Phase über oder unter dem Tripelpunkt).
4. **Blindprüfung mit Agenten derselben Familie und ein vom Autor geschriebener Auftrag** (Lauf 1 von A hat die Frage missverstanden) bringen weniger als Anker aus der Fachliteratur. Gute Anker [mem, zu belegen]: Hunten 1973 (diffusionsbegrenztes Entweichen), Ingersoll & Dobrovolskis 1978 und Leconte et al. 2015 (thermische Flut und Drehung), Forget und Soto et al. 2015 (Zusammenbruch kondensierender Atmosphären), NIST Webbook (Xenon: T_krit, p_krit, ΔH_v, reales c_p), Lodders 2003 oder Asplund 2009 (Häufigkeiten). Belegte Stoffdaten heben viele Werte **billig** von B auf A.
5. **Prioritäten gegen die Seele des Spiels.** S1 (Code in der neuen Welt) steht seit dem 11. Dezember auf X. Was der Spieler sieht und misst, steht längst fest genug: g, R, 10 bar Xenon (Dichte, Schall, 62 K/km), Tag, Jahr, Bahn, Δv, kein Feuer, Hydratgletscher ab ~0,3–0,8 km. Der Rest (Redox, Oberschicht, Gletscherfließen) ändert keine Zahl im Code. **Vorschlag:** Die Weltzahlen für den Code-Umbau jetzt einfrieren, die Tiefe in der Eingangsliste lassen und in festen Zeitfenstern abarbeiten.
6. **Offene Fragen an das Spiel, die schneller zählen als die Physik:** Frage 87 (Rahmen für Hinweg oder Hin- und Rückweg) bestimmt Teile, Ballon als Rückkehrmodul und den Sinn von Glutstein. Frage 85 bestimmt den Gelände-Generator. Beide sind Entscheidungen des Spielers, keine Rechnungen.

## 5. Kleinigkeiten

- Xenon betäubt: bei 10 bar etwa 15× über der Schwelle für irdisches Leben (stand in 5.13, fehlt im heutigen Weltenbau unter Leben und B7). Die Bewohner müssen dagegen gebaut sein; das ist ein Fund.
- Weltenbau 2 stellt die Eintrittsgeschwindigkeit „1,3–4,5-fache Fluchtgeschwindigkeit“ als Erfolg dar; für die Menge ist sie belanglos (siehe 3.5).
- T1 (kein Feuer) ist robust. Aber Rekuperatoröfen (Abwärme heizt die Zuluft vor) und das Ausfrieren von Xenon bei ~220 K (O₂ bleibt gasförmig, die Luft wird reicher an O₂) wären für eine Kultur ohne Feuer naheliegende Wege zu hoher Temperatur. Das passt zu Frage 69.
