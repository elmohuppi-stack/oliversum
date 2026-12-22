# Oliversum – Roadmap

Dies ist die einzige Reihenfolge der Arbeit; `plan.md`, Weltenbau und Weltkarte verweisen hierher. Hier steht nur, **was gilt und was offen ist**. Erledigtes wird gestrichen, die Geschichte steht in Git (die lange Fassung vom Dezember 2026: `git show e4a0bcc:ROADMAP.md`).

<a id="wofuer"></a>
## 1. Wofür wir bauen

**Ein Planetenspiel wie Outer Wilds, in dem man fliegt wie in KSP, und in dem man vorankommt, weil man die Welt versteht.**

- **Am Anfang** stand der Wunsch nach kleinen Planeten, zwischen denen man herumfliegt.
- **Dann kam KSP dazu:** Bahnen, Treibstoff, Landen, später selbst bauen. Aber nicht sein Fortschritt: keine Wissenschaftspunkte, kein Abhaken.
- **Darum das Notizbuch:** Man misst, wundert sich, versteht. Was man verstanden hat, zeigt den nächsten Ort.
- **Darum die echte Physik:** Verstehen lohnt sich nur, wenn die Welt Regeln hat, die überall gelten.

**Ob Messen Spaß macht, ist eine Wette.** Wir glauben daran, geprüft hat es noch niemand. Alles vor Scheibe 3 dient dazu, das schnell und fair auszuprobieren.

**Das Weltrechnen ist vorbei.** Die Welt ist gut genug begründet. Ab jetzt zählt, was man spielen kann.

<a id="regeln"></a>
## 2. Regeln

**Bauen**

1. **Eine Scheibe nach der anderen.** Die nächste beginnt erst, wenn jede Zeile der jetzigen fertig oder ausdrücklich gestrichen ist. Neue Ideen kommen in den [Parkplatz](#parkplatz).
2. **Jede Scheibe endet mit einem Spieltest von Hand,** mit kurzem Protokoll in `stufen/`. „Nicht geprüft“ ist kein Abschluss.
3. **Jede Version:** Version erhöhen, Tests und `tsc` grün, `npm run messung`. Ein Push auf `master` rollt aus.
4. **Fragen an den Spieler sind Spielfragen** mit Vorschlag („Soll der Gipfel im Nebel stehen?“). Ohne Antwort gilt der Vorschlag.

**Physik**

5. **Zwei Anomalien, keine dritte:** der Leuchtkörper, der zu leicht ist, und das viele Xenon im Stein. Alles andere folgt gewöhnlicher Physik. Passt etwas nicht, ändern wir die Setzung (Höhe, Temperatur, Tiefe), statt eine Ausnahme zu erfinden.
6. **Ehrlich ist, was der Spieler nachmessen kann** ([Liste](#messbar)). Diese Zahlen stimmen untereinander und stehen im Weltblatt `src/world/sheet2.ts`; ein Test vergleicht das Spiel damit.
7. **Alles andere darf gesetzt sein.** Gerechnet wird nur, wenn sich eine messbare Zahl um mehr als ~10 % ändert, höchstens eine Sitzung lang. Danach wird gesetzt oder es wird ein [Rätsel](#raetselbank).

**Schreiben**

8. **Ersetzen statt anhängen.** Keine Nachträge, keine Versionsgeschichte in Tabellen; das gehört in den Commit.

<a id="entscheidungen"></a>
## 3. Was entschieden ist

| Thema | Entscheidung |
|---|---|
| Welt | **Welt 1.0 ist eingefroren.** Setzungen: [Weltenbau 2](weltenbau.md#dehnungen), Zahlen: `sheet2.ts` |
| Name | Im Spiel heißt die neue Welt **Newton** (Größe) und **Aletheia** (System), im Code `welt2`. Newton ist die Welt, in der weitergebaut wird; Kopernikus und die anderen Größen bleiben zum Vergleich |
| Klima Grünhafens | **312 K** am Meer. Ab ~220 K wird es nach oben nicht kälter (Tropopause). Darum kondensiert **kein Xenon an den Gipfeln** |
| Gelände | höchstens ~3 % der Kugel über 350 m, Gipfel bis ~2 km, Meer im Mittel 180–400 m tief |
| Monde | Kiesel (500 km, Tank, **jung**: er fällt langsam), Schönheit (3 400 km), Krümel (5 200 km, rückläufig) |
| Δv-Rahmen | 3–4 km/s, spät 4–5, für den Hinweg. Der **Hyper-Falke** (7 km/s) ist ein Testfahrzeug und kein Maß |
| Technik | **Browser und Three.js** bis nach dem Hüpfer, siehe [Technik](#technik) |

## 4. Scheiben

### Scheibe 2 – Einmal wirklich geflogen

Scheibe 1 (Newton als eigene Welt: Klima, Gelände, kein Feuer, Startwelt) ist gebaut, geprüft durch Tests. Der automatische Testflug (`src/ship/newton-mission.test.ts`) kommt mit dem Falken zu Kiesel und heil zurück. Es fehlt der Mensch am Steuer.

| Schritt | Fertig, wenn |
|---|---|
| 2.3 **Von Hand fliegen** (Spieler), siehe Liste | Protokoll `stufen/newton.md` |

**Liste für 2.3** (sammelt alles, was bisher „nicht geprüft“ hieß): Start von der Bahn, Reiseflug und Landung · Propeller, Wind und Anzeigen im Flug · Bahn und Manöver auf der Karte, auch beim Verlassen von Kiesel · Landung auf Kiesel und Tanken · Krümel besuchen · Leuchtkörper am Himmel · Wie fühlt sich die Größe an, und wie lange dauert ein Weg? · Reicht der Tank bis Kiesel? Der Testpilot braucht 1 780 von 1 902 m/s, das ist knapp · Ruckelt der schnelle Tiefflug?

### Scheibe 3 – Das Notizbuch: Macht Messen Spaß?

Die wichtigste Scheibe. Plan: [stufen/erkundung.md](stufen/erkundung.md). **Klein halten: ein Berg, eine Frage, ein Heft.**

| Schritt | Fertig, wenn |
|---|---|
| ~~3.1 **Das Heft:** Temperatur und Druck mit einem Tastendruck eintragen, mit Ort und Höhe~~ | ~~Einträge überleben Speichern und Laden, geht auch mit Touch~~ · **erledigt in 0.6.91:** Taste 1 trägt ein, Taste 2 zeigt die Seiten, Touch-Knöpfe „Heft +“ und „Heft“; Einträge liegen im Browser (`src/systems/notebook.ts`) |
| 3.2 **Die erste Frage:** „Die Berge kühlen die Luft.“ Messen am Hang und über dem Meer, widerlegen, vorhersagen, anwenden | Die Seite wechselt von offen über widerlegt zu verstanden · **in 0.6.92 gebaut** (`notebook.ts`, `verdict`): offen → widerlegt bei Hang und Meer in gleicher Höhe (±50 m, ±1 K) → verstanden bei zwei Vorhersagen in ±3 K, in 1 000 m und auf einem Gipfel von 1 800 m. „Anwenden“ ist hier nur die zweite Höhe; die echte Anwendung (Ballon, Gipfel) kommt mit der langsamen Zeit |
| ~~3.3 **Der nächste Ort:** die verstandene Seite zeigt auf etwas, das man vom Berg aus sieht~~ | ~~Man weiß, wohin man als Nächstes will~~ · **erledigt in 0.6.93:** die verstandene Seite nennt Kiesel, den Mond ohne Luft (`nextPlace`) |
| 3.4 **Spieltest** mit dem Spieler und mindestens einer Person, die das Spiel nicht kennt | Protokoll mit der Antwort: weiter so, ändern oder verwerfen? · Vorlage: [stufen/notizbuch-spieltest.md](stufen/notizbuch-spieltest.md) |

Erst wenn 3.4 „weiter so“ sagt, bekommen Anzeigen ihre Freischaltung durch Funde (Frage 73). Sagt er „verwerfen“, bleibt ein gutes Flugspiel mit schönen Orten, und wir denken neu nach, bevor mehr gebaut wird.

### Scheibe 4 – Das System

| Schritt | Fertig, wenn |
|---|---|
| 4.1 **Zeitraffer bis 100 000×** zwischen den Planeten (heute 1 000×: 80 Minuten zum ersten Riesen) | Flug zum ersten Riesen in wenigen Minuten |
| 4.2 **Die Körper aus dem Weltblatt** statt der vergrößerten alten: zuerst heiße und kalte Schwester, dann die übrigen | Karte und Reisekosten wie im Weltblatt |
| 4.3 **Je Körper ein Lockruf,** den man von Weitem sieht, und eine Frage fürs Heft | Vom Orbit aus zu sehen |

### Danach, je eine Scheibe mit eigenem kurzen Plan

5. **Die langsame Zeit:** Auto, Boot, Ballon, Frühflugzeug; Zeitraffer für Wege (Fragen 32, 33).
6. **Der Hüpfer:** die erste kleine Rakete, Start vom Ballon (Frage 28).
7. **Schiffbau:** starre Schiffe aus Teilen (Frage 31).

<a id="technik"></a>
## 5. Technik

**Three.js im Browser trägt alles bis einschließlich starrem Schiffbau.** Nach dem Hüpfer wird neu entschieden. Auslöser für Godot sind nur: Schiffe mit beweglichen Teilen, Höhlen oder verformbarer Boden, Echtzeit-Mehrspieler, ein Release auf Steam. Schiffbau mit starren Schiffen ist keiner.

- **Newton hat eigene Daten.** Längen, die nicht mit dem Radius wachsen sollen, stehen in echten Metern im Weltblatt.
- **`main.ts` wächst nicht weiter.** Neues (Heft, Fähigkeiten) entsteht als eigenes Modul ohne DOM, mit Tests; `main.ts` verbindet nur.
- **Engpass ist der Haupt-Thread,** nicht die Pixelzahl. Verglichen wird auf demselben Rechner, Median aus drei Läufen. Weniger Zeichenaufrufe allein sind kein Gewinn: Es zählen Bildzeit und längster Aussetzer.
- **Kacheln bündeln ist erprobt und verworfen** (22. Dezember 2026, `BatchedMesh`): halb so viele Zeichenaufrufe, aber keine messbar kürzeren Bilder, mit großen Puffern ein langes Warten beim Hochladen (1,1 s in einem Lauf). Geholfen hat, die Kacheln schneller zu rechnen und im schnellen Flug gröber zu bleiben.
- **Offen (Stand 0.6.90, Linux-Rechner):** Newton stockt beim schnellen Abstieg aus 15 km einmal für gut 1 s, schon in 0.6.89 und auch ohne Bündeln; Ursache unbekannt. Im Tiefflug über Kopernikus sind die langsamsten Bilder schlechter als in 0.6.89 (p95 125 statt 87 ms), dafür fehlen kaum noch Kacheln.
- **Genauigkeit:** Bei 64 km Radius rundet die Grafikkarte auf ~4 mm. Rechnungen im Shader brauchen einen Nullpunkt nahe der Kamera.

<a id="messbar"></a>
## 6. Die Zahlen, die der Spieler misst

Nur diese brauchen Quelle und Test.

| Zahl | Knoten | Wo der Spieler sie misst |
|---|---|---|
| g am Boden, R, Bahn- und Fluchtgeschwindigkeit | F2 | Fall, Pendel, Bahn |
| Bodendruck, Dichte, Schall | L0, L2 | Barometer, Echo, Flug |
| Temperatur und Druck mit der Höhe, Tropopause | L2, L3 | Berg mit Thermometer und Barometer |
| Bodentemperatur, Tag–Nacht-Unterschied | L5 | Thermometer |
| Hydratgrenze (Höhe) | L8 | Hydratgletscher am Hang |
| O₂-Anteil | L0 | Gasprobe |
| Tag, Jahr, Sternwinkel | P2, F4 | Uhr, Schatten |

<a id="raetselbank"></a>
## 7. Rätselbank

Kandidaten für Funde, keine Rechenaufträge:

- Der Stern ist zu leicht, um zu leuchten (F5).
- Woher kommt das viele Xenon im Stein (F10)?
- Kiesel fällt. Wie alt kann er sein, und was fiel vor ihm?
- Xenon betäubt bei 10 bar weit über der irdischen Schwelle: Wie sind die Bewohner dagegen gebaut?
- Warum ist die kalte Schwester trocken?
- Der gefallene Mond im Gestein.
- Das Meer war einmal größer.
- Hohe Hitze ohne Feuer: wie kommt man zu Metall (Frage 69)?

<a id="parkplatz"></a>
## 8. Parkplatz

Nicht vergessen, aber nicht jetzt:

- **Nach dem Notizbuch:** weitere Raumfahrtzentren auf Bergen, Namen der Mannschaft (Frage 71), feuchte Hydratgrenze, c_p des echten Gases in der Schichtung.
- **Später:** Multiversum und Mehrspieler (Fragen 3, 4, 74), Gamepad, Refraktion (Frage 16), Gasplanet von innen.
- **Ruht:** Oberschicht und Heizung, tiefe Chemie, Stickstoff und Alter des Lebens (B9, Fragen 66, 67, 76–78, 81).

## 9. Arbeitsweise je Sitzung

1. README und diese Datei lesen; Weltenbau und Weltkarte nur, wenn die Aufgabe sie braucht.
2. **Eine Aufgabe** aus der ersten offenen Scheibe.
3. Am Ende: erledigte Zeile hier streichen.
