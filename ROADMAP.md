# Sternentdeckung – Roadmap

Dies ist die einzige Reihenfolge der Arbeit; `plan.md`, Weltenbau und Weltkarte verweisen hierher. Hier steht nur, was gilt und was offen ist. Erledigtes wird gelöscht, die Geschichte steht in Git (die Fassung davor: `git show 333b73c:ROADMAP.md`).

<a id="wofuer"></a>
## 1. Wofür wir bauen

**Ein Forschungsspiel: Man kommt voran, weil man die Welt versteht.** Fliegen ist das Mittel dazu, nicht das Ziel.

- **Von Outer Wilds:** gestaltete Orte, die neugierig machen und aufeinander verweisen.
- **Von KSP:** Bahnen, Treibstoff und Landen mit ehrlicher Physik. Nicht übernommen werden Wissenschaftspunkte und Abhaken.
- **Eigen:** das Notizbuch. Man misst, wundert sich, versteht, und das Verstandene zeigt den nächsten Ort.

**Ob Messen Spaß macht, ist eine Wette.** Geprüft hat es noch niemand. Bis zum Spieltest in Scheibe 3 dient alles nur dieser Frage.

<a id="regeln"></a>
## 2. Regeln

**Bauen**

1. **Eine Scheibe nach der anderen.** Die nächste beginnt erst, wenn jede Zeile der jetzigen fertig oder vom Spieler gestrichen ist.
2. **Was nicht in der Scheibe steht, wird nicht gebaut.** Neue Ideen kommen in den [Parkplatz](#parkplatz), auch kleine und auch gute.
3. **Jede Scheibe endet mit einem Spieltest von Hand** und einem kurzen Protokoll in `stufen/`. „Nicht geprüft“ ist kein Abschluss.
4. **Jede Version:** Versionsnummer erhöhen, Tests und `tsc` grün. Ein Push auf `master` geht live.
5. **Leistung messen** nur, wenn sich Gelände, Grafik oder Ladezeit ändern, und immer alte und neue Version direkt nacheinander auf demselben Rechner. Fällt eine Zahl aus der Reihe, wird sie wiederholt oder erklärt.
6. **Fragen an den Spieler sind Spielfragen** mit Vorschlag. Ohne Antwort gilt der Vorschlag.

**Physik**

7. **Zwei Anomalien, keine dritte:** der zu leichte Leuchtkörper und das viele Xenon im Stein.
8. **Ehrlich ist, was der Spieler nachmessen kann** ([Liste](#messbar)). Diese Zahlen stehen im Weltblatt `src/world/sheet2.ts`, ein Test vergleicht das Spiel damit.
9. **Alles andere darf gesetzt sein.** Gerechnet wird nur, wenn sich eine messbare Zahl um mehr als etwa 10 % ändert, höchstens eine Sitzung lang. Die einzige geplante Ausnahme ist Scheibe 4.

**Schreiben**

10. **Ersetzen statt anhängen.** Keine Nachträge, keine Versionsgeschichte.

<a id="entscheidungen"></a>
## 3. Was entschieden ist

| Thema | Entscheidung |
|---|---|
| Welches Spiel zuerst | **Das Forschungsspiel** (24. Dezember 2026). Multiversum und Mehrspieler warten |
| Bewohner | **Grünhafen ist bewohnt, und draußen gibt es wenige kleine Posten** (24. Dezember 2026). Näheres unter [Bewohner und Posten](#bewohner) |
| Größe | **Grünhafen bleibt bei 63,7 km Radius.** Gestaltet wird vorerst nur eine Gegend |
| Rückweg | **Müsste Grünhafen für seine Luft noch größer sein, gehen wir zurück auf 1:1000** (Kopernikus, 6,35 km Radius). Größer als heute wird er nicht. Geprüft wird das einmal, in Scheibe 4 |
| Welt | Die Welt ist eingefroren (Stand 19. Dezember 2026). Setzungen: [Weltenbau 2](weltenbau.md#dehnungen), Zahlen: `sheet2.ts` |
| Klima | 312 K am Meer, nach oben kälter bis 220 K in 1,8 km Höhe, darüber gleich kalt |
| Gelände | höchstens etwa 3 % der Kugel über 350 m, Gipfel bis etwa 2 km, Meer im Mittel 180–400 m tief |
| Monde | Kiesel (500 km), Schönheit (3 400 km), Krümel (5 200 km, rückläufig) |
| Δv-Rahmen | 3–4 km/s für den Hinweg, spät 4–5 |
| Technik | Browser und Three.js bis nach dem Hüpfer |

<a id="bewohner"></a>
### Bewohner und Posten

**Der Spieler ist nicht der Erste, der fliegt, sondern der Erste, der versteht.** Das Volk von Grünhafen baut Raketen wie Boote: aus Erfahrung, nicht aus Wissen. So steht es schon in [Weltenbau 9](weltenbau.md#anfang). Damit passen beide Ideen zusammen, die bewohnte Heimat und die Posten draußen.

- **Zu Hause wohnt jemand.** Am Raumfahrtzentrum und am Hafen stehen ein paar Figuren. Sie sagen Volksweisheiten wie „Die Berge kühlen die Luft.“ So bekommt jede Frage im Heft einen Absender.
- **Draußen gibt es wenige kleine Posten.** Vier Landestationen stehen schon im Spiel, auf Kiesel, Dünenkamm, Frostkern und Ringfels. Bisher erklärt niemand, wer sie gebaut hat.
- **Aufträge sind Fragen, keine Lieferungen.** Ein Posten sagt: „Hier fällt alles langsamer. Warum?“ Er sagt nicht: „Bring mir zehn Eis für 50 Punkte.“
- **Klein halten:** stehende Figuren mit wenigen Sätzen. Keine Dialogbäume, keine Tagesabläufe, keine Wirtschaft, keine erzählte Geschichte.
- **Kein zweites, untergegangenes Volk.** Die alten Rätsel stellt die Natur selbst.

## 4. Scheiben

### Scheibe 2 – Einmal wirklich geflogen

Der automatische Testflug kommt zu Kiesel und heil zurück. Es fehlt der Mensch am Steuer.

| Schritt | Fertig, wenn |
|---|---|
| ~~2.1 **Der Flug zum Berg**~~ · **erledigt (24.12.2026):** Der Spieler fliegt frei herum, es macht Spaß | Das Notizbuch hat seine Einträge nicht erkannt; wahrscheinliche Ursache behoben in 0.6.98 |
| 2.2 **Kiesel anfliegen, landen, tanken:** Der Spieler findet das schwer. Was genau zu schwer ist, notieren, dann entscheiden | Im Protokoll [stufen/flug-zum-berg.md](stufen/flug-zum-berg.md): Was fehlt beim Anflug? Gibt es eine Hilfe, die man nicht nötig hat, wenn man es kann? |
| 2.3 Die gefundenen Störungen beheben | Der Spieler fliegt den Anflug auf Kiesel ohne Ärger |

**Reihenfolge (Spieler, 24.12.2026):** Zuerst die Flugschule (3.8), danach 2.2 und 2.3.

Für den Spieltest in Scheibe 3 zählt nur der Berg. Was Kiesel betrifft, kommt in Scheibe 6.

### Scheibe 3 – Das Notizbuch: Macht Messen Spaß?

Die wichtigste Scheibe. Das Heft ist gebaut, verrät aber den Weg und überrascht nicht. Plan: [stufen/erkundung.md](stufen/erkundung.md).

| Schritt | Fertig, wenn |
|---|---|
| 3.1 **Messen heißt messen:** Temperatur und Druck stehen nicht mehr ständig in der Anzeige, sondern erscheinen erst durch das Messen | Ohne Messung kennt der Spieler die Temperatur nicht |
| 3.2 **Kein Lösungsweg im Heft:** Auf der offenen Seite stehen nur der Satz und die eigenen Messungen | Der Hinweis „Miss auf einem Hang und über dem Meer“ ist weg |
| 3.3 **Raten lohnt nicht:** Nach einer falschen Vorhersage braucht es erst eine neue Messung, und das Heft vermerkt den Versuch | Blindes Durchprobieren führt nicht zu „verstanden“ |
| 3.4 **Die Überraschung:** Bis 1,8 km wird es stetig kälter, darüber nicht mehr. Das Heft fragt nach 3 000 m. Wer die Reihe fortsetzt, tippt auf etwa 160 K, gemessen werden 220 K | Die verstandene Seite geht wieder auf und fragt: „Warum wird es hier oben nicht mehr kälter?“ |
| 3.5 **Der nächste Ort liegt auf Grünhafen** und ist vom Berg aus zu sehen. Vorschlag: das Eis am Hang, das kein gewöhnliches Eis ist | Das Heft verweist nicht mehr auf Kiesel, wo es nichts zu messen gibt |
| 3.6 **Das Heft gehört zum Spielstand** und zählt nur Messungen desselben Körpers zusammen | Ein neues Spiel beginnt mit leerem Heft; Tests dazu |
| 3.7 **Der erste Blick:** Am Start sieht man den Berg. Heute steht er hinter dem Schiff | Bild vom Start mit Berg |
| 3.8 **Flugschule** ([Lehrplan](stufen/flugschule.md)): Übungen im Spiel für Leute ohne KSP-Erfahrung, vom Schweben über den Navball bis zur Umlaufbahn. **Wird vorgezogen** (Spieler, 24.12.2026): vor 2.2 und 2.3 | Eine Person ohne KSP-Erfahrung kann nach Teil A ohne Hilfe starten, zu einem Punkt fliegen und landen |
| 3.9 **Spieltest** mit 2–3 Personen, die das Spiel nicht kennen. Erst nach 3.8 | Protokolle nach [Vorlage](stufen/notizbuch-spieltest.md) und eine Entscheidung |

**Die Entscheidung, vorher festgelegt:**

- **Weiter so:** Mindestens zwei Personen bringen die Frage von selbst zu Ende und wollen zum nächsten Ort.
- **Ändern:** Sie messen gern, bleiben aber an einer Stelle hängen. Dann wird diese Stelle geändert und einmal neu getestet.
- **Verwerfen:** Sie verlieren die Lust, obwohl sie alles verstanden haben. Dann bleibt ein Flugspiel mit schönen Orten, und Scheibe 5 wird ohne Heft geplant.

### Scheibe 4 – Hält die Luft?

**Diese Frage steht hier, weil die nächste Scheibe an der Größe hängt.** Orte, die für 63,7 km gebaut sind, passen nicht auf 6,35 km. Der Spieltest davor gilt in beiden Fällen.

**Stand heute: nicht widerlegt, aber auch nicht gesichert.**

- Mit 0,3 % CO₂ und genug atomarem Sauerstoff bleibt die Oberschicht in der eigenen Rechnung kühl genug (`pruefung/r3/heizung-F6-5e-4`). Mit wenig von beidem wird sie schon ohne weitere Heizung zu warm.
- Von den zwei verwertbaren blinden Prüfungen sagte eine „nein, nicht durchgehend“ und eine „knapp ja“ (`pruefung/r3/blind-A`). Beide rechneten noch mit mehr UV, als der Leuchtkörper seit dem 19. Dezember hat.
- Mit dem heutigen, schwächeren UV hat noch niemand blind nachgerechnet.

| Schritt | Fertig, wenn |
|---|---|
| 4.1 **Eine Rechnung und eine blinde Gegenprüfung** mit den heutigen Setzungen: Hält Grünhafen bei 63,7 km mindestens 90 % seines Xenons über 0,5 Milliarden Jahre? Höchstens je eine Sitzung | Antwort in drei Sätzen in der [Weltkarte](weltkarte.md), Knoten L1 |

**Was danach gilt:**

- **Sie hält:** Die Frage ist für immer geschlossen.
- **Es bleibt unklar:** Es bleibt bei 63,7 km. Die Luft gilt als Setzung, und es wird nicht weiter gerechnet.
- **Sie hält nur mit anderen Setzungen im erlaubten Rahmen** (etwa CO₂ bis 1 %): Die Setzung wird geändert, die Größe bleibt.
- **Sie hielte nur auf einem größeren Planeten:** Zurück auf 1:1000, die Luft wird als Setzung aufgegeben.

**Warum der Rückweg trotzdem gewollt ist:** Ein kleinerer Planet hält seine Luft physikalisch noch schlechter, das bleibt richtig. Der Rückweg ist aber eine bewusste Entscheidung: Die kleine Welt behält die Nähe, die das Spiel ausmacht, und die Luft wird als Setzung aufgegeben, ohne Rechnung. Dann gibt es keine Anomalie mehr, die aus einer großen Welt folgt, nur die Setzung „Die Luft hält“. Notizbuch, Orte, Bewohner und Flugmodell bleiben. Maßstab, Luftwerte und Reisekosten kommen von Kopernikus, und die Überraschung aus 3.4 muss neu gewählt werden, weil es dort über 1,8 km weiter kälter wird. Darum bleibt Kopernikus bis zu dieser Entscheidung spielbar.

### Scheibe 5 – Eine dichte Gegend

**3 bis 5 gestaltete Orte im Umkreis von etwa 15 km um das Raumfahrtzentrum.** Jeder ist von einem anderen aus zu sehen, zeigt etwas, das es nur in dieser Welt gibt, und gibt dem Heft eine Frage. Der Rest von Grünhafen bleibt erzeugtes Gelände.

Vorschläge, aus denen der Spieler wählt:

| Ort | Was man sieht | Welche Frage |
|---|---|---|
| **Der Berg** (steht schon) | Schnee und Fels über der Ebene | Warum wird es oben kälter und dann nicht mehr? |
| **Das Hydrateis am Hang** | Eis, das bei Wärme zischt und Gas abgibt | Woraus ist unsere Luft? |
| **Die Echowand** | eine lange Felswand am Wasser | Wie schnell ist der Schall? (hier 178 m/s) |
| **Der alte Strand** | Muschelbänke weit über dem heutigen Meer | Wo ist das Wasser geblieben? |
| **Der Hafen** | Boote, Häuser, ein paar Bewohner | Hier wohnen die Volksweisheiten |

| Schritt | Fertig, wenn |
|---|---|
| 5.0 **Das Cockpit** (Spieler, 24.12.2026): erste Person im Falken, gute Sicht nach draußen, ausgeschmückter Innenraum, wie in Outer Wilds. Der Spieler ist eher eine Einzelperson als ein Raumfahrtprogramm. Zuerst eine Probe: Kamera im Cockpit und ein einfacher Innenraum | Der Spieler ist damit eine Runde geflogen und gelandet und hat die Fragen unten beantwortet |
| 5.1 **Karte der Gegend** mit Orten und Sichtlinien, erst als Skizze | Der Spieler hat Orte gewählt |
| 5.2 **Die Luft wird sichtbar:** Farbe, Dunst, Pflanzen. Heute sieht Grünhafen aus wie die Erde | Ein Bild vom Start verrät, dass man woanders ist |
| 5.3 **Ein Ort ganz fertig,** mit Frage im Heft | Der Spieler hat ihn von Hand besucht |
| 5.4 **Der Hafen mit den ersten Bewohnern** ([Bewohner](#bewohner)) | Eine Figur stellt eine Frage, die ins Heft kommt |
| 5.5 Die übrigen gewählten Orte | Jeder verweist auf einen nächsten |
| 5.6 **Spieltest** mit 2–3 neuen Personen | Protokoll: Wohin gehen sie von selbst, und wann hören sie auf? |

**Offene Fragen zum Cockpit, nach der Probe zu entscheiden:**

- Fällt die dritte Person weg, bis auf Kameras am Schiff wie bei echten Raumschiffen? Vorher prüfen: Kann man ohne sie landen?
- Sitzen Navball, Höhe und Tank dann als echte Geräte im Cockpit? Die [Flugschule](stufen/flugschule.md) müsste sie dort zeigen.
- Was wird aus Mannschaft, Weltraumcenter und dem Wechseln zwischen Schiffen, wenn der Spieler eine einzelne Person ist?

### Scheibe 6 – Hinaus: Kiesel und das System

| Schritt | Fertig, wenn |
|---|---|
| 6.1 **Kiesel als erster Ort außerhalb:** ein Posten mit einer Frage, die ohne Luft messbar ist, zum Beispiel die Fallzeit | Das Heft kann dort etwas eintragen, und ein geübter Neuling kommt mit dem Tank hin |
| 6.2 **Zeitraffer bis 100 000×** (heute 1 000×: 80 Minuten zum ersten Riesen) | Flug zum ersten Riesen in wenigen Minuten |
| 6.3 **Die Körper aus dem Weltblatt** statt der vergrößerten alten | Karte und Reisekosten wie im Weltblatt |
| 6.4 **Je Körper ein Lockruf** und eine Frage | Vom Orbit aus zu sehen |

### Danach, je eine Scheibe mit eigenem kurzen Plan

7. **Die langsame Zeit:** Auto, Boot, Ballon, Frühflugzeug.
8. **Der Hüpfer:** die erste kleine Rakete, Start vom Ballon.
9. **Schiffbau:** starre Schiffe aus Teilen.

<a id="technik"></a>
## 5. Technik

**Three.js im Browser trägt alles bis einschließlich starrem Schiffbau.** Über Godot wird nach dem Hüpfer entschieden.

- **`main.ts` schrumpft.** Die Funktion `start()` hat 2 425 Zeilen. Wer dort etwas ändert, zieht den betroffenen Teil in ein eigenes Modul. Am Ende jeder Scheibe hat die Datei weniger Zeilen als am Anfang.
- **Alte Größen gehen nach Scheibe 4.** Bis dahin bleiben Newton und Kopernikus wählbar. „Groß“ steckt noch als Rechenbasis im Code und wird erst danach abgelöst.
- **Ziel im Tiefflug:** 60 Bilder pro Sekunde auf dem Mac. Auf dem schwächeren Linux-Laptop sind es über Grünhafen (Größe Newton) etwa 28 (0.6.94).
- **Offen:** Beim schnellen Abstieg aus 15 km auf Grünhafen stockt das Bild einmal für etwa 1 s. Ursache unbekannt.
- **Verworfen:** Kacheln bündeln mit `BatchedMesh`. Es gab halb so viele Zeichenaufrufe, aber keine kürzeren Bilder.
- **Genauigkeit:** Bei 64 km Radius rundet die Grafikkarte auf etwa 4 mm. Shader brauchen einen Nullpunkt nahe der Kamera.

<a id="messbar"></a>
## 6. Die Zahlen, die der Spieler misst

Nur diese brauchen Quelle und Test.

| Zahl | Knoten | Wo der Spieler sie misst |
|---|---|---|
| g am Boden, R, Bahn- und Fluchtgeschwindigkeit | F2 | Fall, Pendel, Bahn |
| Bodendruck, Dichte, Schall | L0, L2 | Barometer, Echo, Flug |
| Temperatur und Druck mit der Höhe, Tropopause | L2, L3 | Berg mit Thermometer und Barometer |
| Bodentemperatur, Tag-Nacht-Unterschied | L5 | Thermometer |
| Hydratgrenze (Höhe) | L8 | Eis am Hang |
| O₂-Anteil | L0 | Gasprobe |
| Tag, Jahr, Sternwinkel | P2, F4 | Uhr, Schatten |

<a id="raetselbank"></a>
## 7. Rätselbank

Kandidaten für Funde, keine Rechenaufträge:

- Der Stern ist zu leicht, um zu leuchten.
- Woher kommt das viele Xenon im Stein?
- Kiesel fällt. Wie alt kann er sein, und was fiel vor ihm?
- Xenon betäubt bei 10 bar. Warum sind die Bewohner wach?
- Warum ist die kalte Schwester trocken?
- Der gefallene Mond im Gestein.
- Das Meer war einmal größer.
- Wie kommt man ohne Feuer zu Metall? Diese Antwort braucht der Hafen in Scheibe 5.

<a id="parkplatz"></a>
## 8. Parkplatz

Nicht vergessen, aber nicht jetzt:

- **Gebaut, ruht:** Englisch und das eigene Programm (Electron). Beides bleibt, wird aber nicht ausgebaut. Neue Texte dürfen vorerst nur deutsch sein.
- **Nach dem Notizbuch:** Texte kürzen (`plan.md` auf das, was gilt; Archive und `pruefung/` in einen Ordner `archiv/`), Anzeigen durch Funde freischalten, Namen der Mannschaft, weitere Raumfahrtzentren auf Bergen.
- **Später:** Multiversum, Mehrspieler, Gamepad, Lichtbrechung, Gasplanet von innen, Rohstoffe und Herstellung.
- **Ruht:** Oberschicht (außer Scheibe 4), tiefe Chemie, Stickstoff und Alter des Lebens.

## 9. Arbeitsweise je Sitzung

1. `git pull`, dann README und diese Datei lesen. Weltenbau und Weltkarte nur, wenn die Aufgabe sie braucht.
2. **Eine Aufgabe** aus der ersten offenen Scheibe.
3. Am Ende die erledigte Zeile hier löschen, Version erhöhen und pushen, damit der andere Rechner denselben Stand hat.
