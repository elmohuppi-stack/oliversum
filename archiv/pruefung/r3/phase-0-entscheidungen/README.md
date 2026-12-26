# Phase 0: Entscheidungsblatt – 19. Dezember 2026

Alle offenen Punkte aus [ROADMAP.md, Phase 0](../../../../ROADMAP.md) auf einer Seite. Zu jedem Punkt: die Frage, was dahintersteht, die Optionen mit ihren Folgen und eine **Empfehlung**. Die Empfehlungen sind **Vorschläge**; es gilt erst, was der Spieler wählt (Grundregel 3). Die Zahlen sind aus Weltkarte, Weltblatt und den Prüfordnern übernommen, hier nicht neu gerechnet.

## Entschieden am 19. Dezember 2026 (Spieler)

**Alle Empfehlungen übernommen; 0.1 bestätigt.** Zu Frage 88: Die **kalte Schwester ist trocken** – „kalte, eisige Welten kenne ich schon; dann ist es mehr wie ein Mars, aber größer und mit mehr Luft, eine Art Planet, die ich neu finde“. Die **heiße Schwester hat ihren Xenon-Schweif**. Eingetragen in Weltenbau 2, Weltkarte (G0, F6, F7, F10, A1, L1, L8, U3, Eingangsliste), plan.md (Fragen 83–88) und ROADMAP. Danach erledigt: B mit dem Spektrum nachgerechnet (`pruefung/r3/kohlenstoff-B/escape_A.py`), Redox-Bilanz gerechnet. **Wasserannahme bestätigt (Spieler, 19. Dezember 2026):** das Wasser wird über die Zeit verbraucht wie in L4. Damit ist Phase 0 abgeschlossen.

## Auf einen Blick

| # | Frage | Empfehlung | Hängt an |
|---|---|---|---|
| 0.1 | Spektrum: T_UV 4 500 K unter 200 nm? | **ja, 4 500 K** (klären: schon bestätigt?) | – |
| 0.1a | Heizungsrechnung jetzt abschließen? | **ja, auf heutigem Stand festhalten** | 0.1 |
| 0.5 | F10 als eigene Anomalie, Xenon aus U3 heraus? | **ja** | – |
| 0.4 | Luftalter „≥ 0,5 Mrd a“ statt „~1 Mrd a“? | **ja** | – |
| 0.3 | Kohlenstoff als Redox-Bilanz führen? | **ja, mit trockenerem Material als CI** | 0.4 |
| 0.2 | Gletscher-Abschluss: (a), (b) oder trockenes Hochland? | **(a) als benannte Setzung** | – |
| 0.6 | Δv-Rahmen für Hinweg oder Hin- und Rückweg? | **Hinweg; Rückweg als eigene Bauaufgabe** | – |

**Sinnvolle Reihenfolge:** 0.1 und 0.5 zuerst (unabhängig, schnell), dann **0.4 vor 0.3** (0.4 entscheidet, wie eng 0.3 ist), 0.2 und 0.6 jederzeit.

**Antworten genügen so:** „0.1 ja, 0.1a ja, 0.5 ja, 0.4 nein, 0.3 b, 0.2 a, 0.6 a“ – oder mit eigenen Worten.

---

## 0.1 Spektrum des Leuchtkörpers

**Frage:** Wird das UV-Licht des Leuchtkörpers als Planck-Verlauf mit **T_UV = 4 500 K unter 200 nm** gesetzt (darüber 5 500 K, sonnenartig)?

**Hintergrund** (Durchsicht 8, 3.1): F6 deckelt das Licht unter 145 nm auf 4·10⁻⁴ W/m². Abschätzung A rechnete das ferne UV aber mit 5 500 K, das liegt 22× über dem Deckel. Ohne Chromosphäre kommt das UV aus kühleren äußeren Schichten. Dann hält F6 von selbst, und der Deckel braucht keine eigene Begründung mehr.

| Option | Licht < 145 nm | fernes UV 130–175 nm | Folge |
|---|---|---|---|
| **(a) 4 500 K** (im Weltblatt, `planetBandFluxA`) | 1,2·10⁻⁴ W/m², unter F6 | 0,013 W/m² (÷35) | F6 folgt aus dem Spektrum. Weniger atomarer O über 10¹⁷ m⁻³, die Oberschicht wird **knapper** (siehe 0.1a) |
| (b) 4 600 K | 2,1·10⁻⁴, knapp unter F6 | 0,019 | etwas mehr O, sonst wie (a) |
| (c) 5 500 K überall | 8,7·10⁻³, **22× über F6** | 0,44 | F6 bräuchte eine eigene Dehnung; widerspricht sich |

**Empfehlung: (a).** Eine Funktion, ein Ort, und F6 ist erklärt statt gesetzt.

**Zu klären:** Die Commit-Nachricht vom 13. Dezember nennt 4 500 K „vom Spieler noch zu bestätigen“, [sauerstoff/README.md](../sauerstoff/README.md) schreibt „Spieler, bestätigt“. Ein Ja hier beendet den Widerspruch.

**Nach dem Ja:** F6 in der Karte „folgt aus F4 (Spektrum)“; Abschätzung B mit dem neuen O neu rechnen. Erwartung, nicht gerechnet: In den dünnen Schichten (≤ 10¹⁷ m⁻³), aus denen der O entweicht, bleibt x(O) am Deckel von ~2 %. B ändert sich deshalb vermutlich wenig.

## 0.1a Heizungsrechnung abschließen

**Frage:** Wird die Rechnung zu Sauerstoff und Heizung der Oberschicht (15.–17. Dezember, [heizung-A/README_O.md](../heizung-A/README_O.md)) auf dem heutigen Stand abgeschlossen?

**Hintergrund:** Mit O aus dem Photolyse-Gleichgewicht ist die tragbare Zusatzheizung nur bei **10¹⁸ m⁻³** belastbar bestimmt: 3,3·10⁻⁴ bis 1,1·10⁻³ W/m² (Rekombination rf 10 bis 0,1). Bei 10¹⁹ und 6·10¹⁹ findet der Löser keinen sicheren 270-K-Übergang; die früheren Werte dort waren Löserabbrüche. Auch mit Anderson-Beschleunigung bleibt das offen. Mehr Rechnen braucht einen anderen Löser oder ein anderes Modell der O-Kappe. Die Rate mit Xenon als Stoßpartner ist unbekannt.

| Option | Folge |
|---|---|
| **(a) abschließen** | Ergebnis so in Karte (L1) und Eingangsliste; Setzung W bleibt in der Fassung vom 13. Dezember (0,009 %); „W ab 10¹⁹ offen“ als Eingangszeile. Skripte und Ausgaben committen |
| (b) weiterrechnen | neuer Löser oder weiche Kappe als Modellwahl, dazu Literatur für k₃ mit Xenon; Tage bis Wochen, ohne Zahl, die der Spieler sieht |
| (c) W verschärfen | W sagt zusätzlich, dass in 10¹⁸–6·10¹⁹ m⁻³ höchstens ~2–12 % der Wellenenergie als Wärme landen (Lesart der Gitterwerte, nicht belastbar) |

**Empfehlung: (a).** Ob die Luft hält, ist über die Anomalie F4/F6 und Setzung W ohnehin gesetzt. Die offene Grenze ändert keine Zahl im Spiel (Pflege, Regel 5).

## 0.5 F10 als Anomalie

**Frage:** Wird das native Xenon (F10) in Weltenbau 2 als **eigene Anomalie** geführt und Xenon aus U3 (r-Prozess-Galaxis) herausgenommen?

**Hintergrund** (Durchsicht 8, 3.5; Frage 86): 0,24 % Xenon im Silikat sind 120–460× mehr, als in solarer Zusammensetzung mit diesem Gestein überhaupt käme. Echtes Gestein hält davon nur 10⁻¹¹ bis 3·10⁻⁶. Auch eine Galaxis mit 10³× Xenon verlangte noch, dass das Gestein 10–50 % aus dem Nebel einfängt. Das Problem ist das **Festhalten**, nicht die Häufigkeit.

| Option | Folge |
|---|---|
| **(a) F10 als Anomalie** | ehrlich nach Weltenbau-Regel 6. U3 trägt nur noch Platinmetalle und U+Th, je Element gesetzt; Frage 86 wird einfacher. Ein zweites Rätsel neben dem Leuchtkörper: „Wie kam so viel Edelgas in den Stein?“, ein möglicher später Fund |
| (b) bleibt Setzung unter U3 | verdeckt eine enge Stelle mit einer Kette; widerspricht Regel 6 |

**Empfehlung: (a).**

**Nach dem Ja:** Weltenbau 2 neue Zeile „Anomalie“; U3 in der Karte ohne Xenon; Frage 86 neu fassen (U und Platinmetalle je Element, oder Platinmetalle aus dem Kern).

## 0.4 Alter der Luft

**Frage:** Genügt **„dichte Luft ≥ 0,5 Mrd a“** statt „so alt wie der Planet, ~1 Mrd a“ (A1, entschieden 12. Dezember)?

**Hintergrund** (Durchsicht 8, 4.1; Nachtrag 7 B): Die 1 Mrd a tragen heute nur mit **drei Dingen zugleich**: Kohlenstoff auf CI-Niveau (3,5 %), die O₂-Geschichte (niedrig bis vor ~300 Mio a) und Lava ≲ 3 kg/s. Bei konstant 1 % O₂ und CI-Kohlenstoff trägt die Luft **0,5–1 Mrd a**. Das Alter der Luft sieht der Spieler nicht direkt, nur über Funde.

| Option | Folge |
|---|---|
| **(a) ≥ 0,5 Mrd a** | Die O₂-Geschichte ist nicht mehr nötig (darf bleiben, als Erzählung). Kohlenstoff weniger eng: 0,5 Mrd a bei konstant 1 % brauchen grob 1,8–4 % C (halbiert aus 3,6–7,9 %, nicht gerechnet). Die Kette der Setzungen wird um ein Glied kürzer. Funde „früher mehr Wasser“ und „Mondschutt“ bleiben. Planet ~1 Mrd a, alte Kruste 800 Mio a (F8) bleiben; die Luft kann jünger als die Kruste sein, dann gibt es den Fund „Kruste älter als die dichte Luft“ wieder |
| (b) bleibt ~1 Mrd a | alle drei Bedingungen bleiben zwingend, 0.3 wird enger |

**Empfehlung: (a).** Die billigste Lockerung, und der Spieler sieht sie nicht. Eine Lücke bleibt: F10 sagt, das native Xenon gast in den ersten ~10 Mio a aus. Ist die Luft jünger als der Planet, braucht es einen Grund, warum sie es ist (spätes Ausgasen, frühe Verluste). Das ist **nicht gerechnet**; bei (a) käme es als erste Zeile in die Eingangsliste. Sagt (a) nur „mindestens 0,5 Mrd a“ und lässt ~1 Mrd a zu, entfällt die Lücke.

## 0.3 Kohlenstoff als Redox-Bilanz

**Frage:** Wird der Vorrat der Luft im Weltblatt als **Bilanz der Oxidationskraft** geführt (mol O₂-Äquivalent aus Karbonat und Wasser, minus Lava, minus begrabenem organischem C) statt als „% C“?

**Hintergrund** (Durchsicht 8, 3.4): Jedes entweichende O₂ muss ein oxidierter Stoff bezahlen. Kohlenstoff in CI-Chondriten ist aber überwiegend organisch, also selbst eine **Senke**. „3,5 % C“ trägt nur, wenn er als Karbonat vorliegt: **~29 % Kalkstein** in der Schale. CI-Material bringt außerdem ~18 % Wasser mit, also ein Meer von **~7 km**, 4× die Setzung „früher mehr Wasser“.

| Option | Folge |
|---|---|
| **(a) Redox-Bilanz, Material trockener als CI** | Die Bilanz zählt das Richtige; Wasser im Material wird so gesetzt, dass „früher mehr Wasser“ (9·10¹⁶ kg) passt. Sichtbare Funde: **Kalk und Karst** in der Schale, **Schwarzschiefer und Graphit** (~8·10¹⁶ kg begrabener C in 1 Mrd a; bei 0.4 (a) etwa die Hälfte) |
| (b) Redox-Bilanz, CI-Wasser behalten | Grünhafen begann mit ~7 km Meer; dann muss gesagt werden, wohin das Wasser ging (in die Schale gebunden? entwichen?) – eine neue offene Rechnung |
| (c) „% C“ bleibt | einfacher, aber zählt das Falsche; widerspricht dem Befund |

**Empfehlung: (a).** Erst nach 0.4 rechnen, weil 0.4 die Menge halbiert.

**Nach dem Ja:** Abschätzung als eigener Ordner `pruefung/r3/redox-…`, Weltblatt-Funktion statt `carbonShareHistory`, Frage 84 umformulieren.

## 0.2 Gletscher-Abschluss

**Frage:** Was begrenzt die Dicke der Hydratgletscher im Hochland (Frage 85, Nachtrag 7 C)?

**Hintergrund:** Die Flächenregel des Gelände-Generators (≤ ~3 % der Kugel über 0,35 km) gilt für eine Gletscherdicke H ≈ 300 m. Der Blindtest Lauf 2 fand ein anderes Modell: Liegt die Oberseite des Gletschers im Gleichgewicht mit der Luft, wird er ~0,7–2 km dick und schluckt fast die ganze Luft (Restdruck ~0,25 bar bei hs 300 m). Gashydrate sind zäher als Eis (Methanhydrat ~20×, [mem]); das spricht eher für dicke Gletscher. Nach der feuchten Adiabate liegt die Hydratgrenze außerdem höher (0,33–0,81 km statt 0,23–0,50); die 3 % sind also vorsichtig.

| Option | Folge |
|---|---|
| **(a) Setzung „Hydrat fließt wie Eis, H ≈ 300 m“** | Flächenregel bleibt. Hydratgletscher als sichtbarer Fund. In Weltenbau 2 als Setzung gelistet, mit dem Hinweis, dass die Physik eher dickere Gletscher nahelegt |
| (b) Gleichgewicht der Oberseite | Hochland mit Niederschlag schluckt die Luft; die erlaubte Fläche fällt deutlich unter 1 %. Fast kein Hochland, Gelände sehr flach |
| (c) Hochland ist trocken (P3) | kein Niederschlag oben, also kein Hydrat; Fläche über der Grenze fast frei. Verliert den Fund „Hydratgletscher“, gewinnt Wüstenhochland. Braucht eine Begründung fürs Wetter (Regenschatten, Wind) |
| (a)+(c) | Hydratgletscher nur auf den feuchten Hochländern nahe dem Meer, trockene Hochländer im Inneren. Am meisten Vielfalt im Gelände; zwei Setzungen statt einer |

**Empfehlung: (a)**, gelistet als Setzung. Sie hält den Generator unverändert und den Fund im Spiel. (a)+(c) ist die reichere Welt, wenn der Generator die Unterscheidung tragen soll.

## 0.6 Frage 87: Hinweg oder Hin- und Rückweg

**Frage:** Meint der Δv-Rahmen (3–4 km/s, spät 4–5, G0) den **Hinweg** oder **Hin- und Rückweg**?

**Hintergrund** (Nachtrag 7 E): Ab Grünhafens Bahn, mit Ballon daheim:

| Ziel | Hinweg | hin und zurück |
|---|---|---|
| Monde | 0,24–0,27 + Landung | ~0,9–1,2 |
| kalte Schwester | ~0,85 | ~3,6 mit Ballon dort, ~5,4 ohne |
| Gürtel | ~2,2 | ~4,4 |
| Riese samt Mond | 2,3–3,5 | ~4–6,5 |
| Glutstein | ~3,5 | ~6–7 |

| Option | Folge |
|---|---|
| **(a) Rahmen = Hinweg** | Zahlen bleiben. Der Rückweg ist eine eigene Bauaufgabe: Ballon als **Rückkehr-Modul** auf Körpern mit Xenonluft (40–60 kg H₂ für 2 t), Stufen, die man dort lässt, später Tanken vor Ort. Glutstein ist ohne Tanken eine Reise ohne Rückkehr. Passt zu „Die Entfernung muss etwas kosten“ ([plan 1a](../../../plan-2026-12-26.md#seele)) |
| (b) Rahmen = hin und zurück, gesamt | Rahmen müsste auf ~5–7 km/s steigen, oder Gürtel, Riesen und Glutstein fallen aus dem Spiel. Raketen größer als „klein“ (G0) |
| (c) je Stufe | jede Stufe hat 3–4 km/s; eine zweistufige Rakete käme fast überall hin und zurück. Weicht die Knappheit auf, die Meisterschaft der Bahnen braucht ([plan 1a](../../../plan-2026-12-26.md#seele), Punkt 1) |

**Empfehlung: (a).** Der Notruf bleibt das Netz, wenn der Rückweg nicht reicht. Ob man Stufen, Ballone oder Tanks am Ziel zurücklassen kann, ist dann eine Frage an Stufe 7, nicht an die Welt.

---

## Nicht in Phase 0, aber billig mitzuentscheiden

- **Frage 88, kalte Schwester:** „muss trocken sein“ widerspricht dem nativen, wasserreichen Material. Vorschlag: als Setzung „trocken“ in Weltenbau 2 listen (wie 0.2) oder sie nass sein lassen. Dann bindet Hydrat ihr Xenon, und sie wird ein Eiskörper ohne dichte Luft: ein anderer, nicht schlechterer Ort. Die Reisekosten mit „Ballon dort“ (0.6) entfallen dann.
- **Frage 88, heiße Schwester:** Sie verliert ihr Xenon wahrscheinlich. Vorschlag: als **Xenon-Schweif** annehmen, ein sichtbarer Lockruf; nicht rechnen.

## Was danach kommt

Mit den Antworten: Weltenbau 2 um alle Setzungen ergänzen (Phase 1.1), Karte und Fragen nachziehen, dann Phase 1.4 (Stoffdaten) und der Code-Umbau. Gerechnet wird danach nur noch B (0.1), die Redox-Bilanz (0.3) und, bei 0.4 (a), das späte Ausgasen.
