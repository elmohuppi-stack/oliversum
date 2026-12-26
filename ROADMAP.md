# Sternentdeckung – Roadmap

Dies ist die einzige Reihenfolge der Arbeit; `plan.md`, Weltenbau und Weltkarte verweisen hierher. Hier steht nur, was gilt und was offen ist. Erledigtes wird gelöscht, die Geschichte steht in Git (die Fassung davor: `git show 74d3922:ROADMAP.md`).

<a id="wofuer"></a>
## 1. Wofür wir bauen

**Ein Flugspiel in einer Welt, die man verstehen kann.** Fliegen ist das Fundament, Forschen gibt dem Flug ein Ziel (26. Dezember 2026).

- **Fliegen heißt alles Fliegen:** in der Luft, in die Umlaufbahn, Manöver planen und zünden, andere Körper treffen, dort landen und heimkommen.
- **Forschen kommt aus dem Fliegen.** Man spürt am Schiff etwas Merkwürdiges, misst, versteht es und fliegt danach besser oder weiter.
- **Von KSP:** Bahnen, Treibstoff und Landen mit ehrlicher Physik. Nicht übernommen werden Wissenschaftspunkte und Abhaken.
- **Von Outer Wilds:** gestaltete Orte, die neugierig machen und aufeinander verweisen.

**Ob Messen Spaß macht, ist eine Wette.** Geprüft hat es noch niemand; das tut der Spieltest in Scheibe 5. **Fliegen hängt nicht davon ab:** Trägt die Wette, gehören Flug und Forschung zusammen. Trägt sie nicht, bleibt ein Flugspiel mit schönen Orten.

**Das Multiversum profitiert von selbst.** Dort fliegt man mit denselben Schiffen und Bahnen, nur ohne Forschung. Gebaut wird es später, aber das Fliegen darf schon jetzt nicht an Grünhafen hängen (Regel 10).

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
9. **Alles andere darf gesetzt sein.** Gerechnet wird nur, wenn sich eine messbare Zahl um mehr als etwa 10 % ändert, höchstens eine Sitzung lang.
10. **Das Fliegen gilt überall gleich.** Luft, Schwere und Boden kommen aus den Daten des Körpers. Kein Flugcode fragt nach Grünhafen oder Kiesel.
11. **Hilfen verstecken die Physik nicht.** Jede Flughilfe lässt sich abschalten, und auch ohne sie ist alles zu schaffen.

**Schreiben**

12. **Ersetzen statt anhängen.** Keine Nachträge, keine Versionsgeschichte.

<a id="entscheidungen"></a>
## 3. Was entschieden ist

| Thema | Entscheidung |
|---|---|
| Was das Spiel trägt | **Das Fliegen, in der Luft und im All** (26. Dezember 2026). Forschung baut darauf auf und wird in Scheibe 5 geprüft |
| Welches Spiel zuerst | Das Spiel im Standard-System. Multiversum und Mehrspieler warten |
| Bewohner | **Grünhafen ist bewohnt, und draußen gibt es wenige kleine Posten** (24. Dezember 2026). Näheres unter [Bewohner und Posten](#bewohner) |
| Größe | **Grünhafen bleibt endgültig bei 63,7 km Radius** (26. Dezember 2026). Gestaltet wird vorerst nur eine Gegend |
| Luft | **Dass Grünhafen seine Luft hält, ist eine Setzung** (26. Dezember 2026). Es wird nicht weiter gerechnet, und der Rückweg auf 1:1000 entfällt |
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

### Scheibe 2 – Wie soll es sich anfühlen?

Zwei kurze Proben und einmal Aufräumen, bevor das Flugmodell umgebaut wird.

| Schritt | Fertig, wenn |
|---|---|
| 2.1 **Fremde fliegen lassen:** 2 Personen ohne KSP-Erfahrung machen Lektion 1–4 der [Flugschule](stufen/flugschule.md#prüfung), ohne Hilfe | Protokoll: wo sie hängen, und ob sie danach allein starten, zu einem Punkt fliegen und landen |
| 2.2 **Probe „ehrliche Luft“:** Die Flügel des Falken wirken heute wie 2 m², abgestimmt waren sie auf 24 m². Gebaut: `npm run dev`, dann `?luft=heute` an die Adresse hängen; der Knopf oben schaltet am Boden um. Rechnerisch (26. Dezember) kommt er ehrlich auch von Hand in die Bahn, braucht dafür aber 1 700–1 900 statt 1 100 m/s Δv (Tank: 1 900). Beim Übergang in den Flug stürzt der Testpilot ab, der wie die Ausrichten-Knöpfe steuert | Der Spieler ist beides geflogen und hat entschieden: ehrlich, wie heute, oder kleinere sichtbare Flügel |
| 2.3 **Aufräumen:** alte Größen aus Spiel und Tests, Doku kürzen, Zeilengrenze für `main.ts` ([Technik](#technik)) | Alle Tests laufen auch unter Last ohne Zeitüberschreitung durch, und kein geltendes Dokument widerspricht der Roadmap |

### Scheibe 3 – Fliegen in der Luft

Heute ist der Falke ein einziger Körper mit einer Auftriebskurve. Künftig rechnet jede Fläche für sich. Dasselbe Modell trägt danach Libelle, Hyper-Falke und den Schiffbau.

| Schritt | Fertig, wenn |
|---|---|
| 3.1 **Flächenmodell:** 12–20 Flächen (Flügel, Entenflügel, Leitwerk, Rumpf) mit eigenem Ort, Winkel und eigener Anströmung. Die Beiwerte kommen aus Daten, nicht aus dem Code | Gieren und Rollen hängen zusammen, und beim Abriss kann ein Flügel zuerst fallen. Tests: Gleitzahl, Abrisstempo, Kurvenrate |
| 3.2 **Trimmung:** Ohne Eingabe hält das Schiff ein Tempo. Heute kippt es in 30 s auf 49° Sturzflug | Test: Es pendelt um das getrimmte Tempo, statt zu stürzen |
| 3.3 **Steuern über Klappen,** nicht über eine Drehregelung. Die heutige Regelung bleibt als Flughilfe, zuerst eingeschaltet | Beide Arten sind von Hand geflogen und gelandet |
| 3.4 **Belastung:** Rütteln, Ton und Warnung, danach Schaden. Heute bleiben fast 8 g und Mach 1,8 am Boden ohne Folgen | Man merkt die Grenze, bevor etwas bricht |
| 3.5 **Lebendige Luft:** Aufwind am Hang und über warmem Land, Böen, Bodeneffekt, Auftrieb durch die dichte Luft | Man kann am Berg ohne Schub Höhe gewinnen |
| 3.6 **Strom:** Die Propeller verbrauchen einen Akku. Heute kosten sie nichts | Reichweite steht in der Anzeige, der Berg und zurück ist bequem zu schaffen |
| 3.7 **Flugschule anpassen** und Spieltest von Hand | Lektion 1–4 und 8 sind mit dem neuen Modell geflogen |

### Scheibe 4 – Fliegen im All und zu anderen Körpern

Schon da sind Karte mit Manöverknoten, Ausrichten auf Knopfdruck, Zeitraffer bis 1 000×, Δv-Anzeige bis zum Mond und Tanken auf Kiesel. Der automatische Testflug schafft Kiesel und zurück. Der Spieler findet es von Hand schwer.

| Schritt | Fertig, wenn |
|---|---|
| 4.1 **Kiesel von Hand:** anfliegen, landen, tanken, heimkehren. Was genau zu schwer ist, notieren | Protokoll in [stufen/flug-zum-berg.md](stufen/flug-zum-berg.md); danach werden 4.2–4.4 angepasst |
| 4.2 **Manöver zünden:** Beginn, Dauer und Rest des Burns stehen im Flugbild, ohne die Karte zu öffnen | Wer den Burn wie angezeigt fliegt, kommt im Einflussbereich des Mondes an |
| 4.3 **Landen ohne Luft:** Aufschlagpunkt im Bild, seitliches Tempo über dem Boden, Zeitpunkt zum Bremsen | Der Spieler landet auf Kiesel dreimal hintereinander heil und in der Nähe des Ziels |
| 4.4 **Den Rückweg kennen:** Vor dem Abflug zeigt die Karte, was Hin- und Rückweg kosten | Niemand strandet, ohne dass er es vorher sehen konnte |
| 4.5 **Heimkehr durch die Luft:** Eintritt mit Hitze, Bremsen in der Luft, dann Gleitflug zur Basis | Zu steil wird gefährlich, richtig geflogen spart er Treibstoff |
| 4.6 **Drei verschiedene Monde:** Kiesel, Schönheit und Krümel (rückläufig) verlangen je einen anderen Flug | Alle drei sind von Hand besucht |
| 4.7 **Treffen im All:** ein anderes Schiff oder eine Station einholen und daneben anhalten. Andocken ist eine eigene Frage danach | Einmal von Hand geschafft |
| 4.8 **Es gilt überall:** Der Testflug startet, kreist und landet auch in erzeugten Systemen | Test mit mehreren Seeds; das ist die Vorarbeit fürs Multiversum |
| 4.9 **Flugschule: Lektion 9 „Zu Kiesel“** und Spieltest | Eine Person, die Lektion 1–8 kann, schafft Kiesel und zurück |

### Scheibe 5 – Das Notizbuch: Macht Messen Spaß?

Das Heft ist gebaut, verrät aber den Weg, überrascht nicht und hat mit dem Fliegen wenig zu tun. Plan: [stufen/erkundung.md](stufen/erkundung.md).

| Schritt | Fertig, wenn |
|---|---|
| 5.1 **Messen heißt messen:** Temperatur und Druck stehen nicht mehr ständig in der Anzeige, sondern erscheinen erst durch das Messen | Ohne Messung kennt der Spieler die Temperatur nicht |
| 5.2 **Kein Lösungsweg im Heft:** Auf der offenen Seite stehen nur der Satz und die eigenen Messungen | Der Hinweis „Miss auf einem Hang und über dem Meer“ ist weg |
| 5.3 **Raten lohnt nicht:** Nach einer falschen Vorhersage braucht es erst eine neue Messung, und das Heft vermerkt den Versuch | Blindes Durchprobieren führt nicht zu „verstanden“ |
| 5.4 **Die erste Frage kommt aus dem Fliegen.** Vorschläge: „Warum trägt die Luft unten so stark?“ · „Was passiert bei 178 m/s?“ (Schall) · „Warum fällt auf Kiesel alles langsamer?“ | Der Spieler hat gewählt. Wer die Antwort kennt, fliegt danach messbar besser |
| 5.5 **Die Überraschung:** Bis 1,8 km wird es stetig kälter, darüber nicht mehr. Wer die Reihe bis 3 000 m fortsetzt, tippt auf etwa 160 K, gemessen werden 220 K | Die verstandene Seite geht wieder auf und fragt nach dem Grund |
| 5.6 **Der nächste Ort** ist vom Berg aus zu sehen. Vorschlag: das Eis am Hang, das kein gewöhnliches Eis ist. Kiesel folgt, sobald man dort etwas messen kann | Das Heft verweist nie auf einen Ort, an dem es nichts einträgt |
| 5.7 **Das Heft gehört zum Spielstand** und zählt nur Messungen desselben Körpers zusammen | Ein neues Spiel beginnt mit leerem Heft; Tests dazu |
| 5.8 **Der erste Blick:** Am Start sieht man den Berg. Heute steht er hinter dem Schiff | Bild vom Start mit Berg |
| 5.9 **Spieltest** mit 2–3 Personen, die das Spiel nicht kennen und die Flugschule gemacht haben | Protokolle nach [Vorlage](stufen/notizbuch-spieltest.md) und eine Entscheidung |

**Die Entscheidung, vorher festgelegt:**

- **Weiter so:** Mindestens zwei Personen bringen die Frage von selbst zu Ende und wollen zum nächsten Ort. Flug und Forschung wachsen ab dann gemeinsam.
- **Ändern:** Sie messen gern, bleiben aber an einer Stelle hängen. Dann wird diese Stelle geändert und einmal neu getestet.
- **Verwerfen:** Sie verlieren die Lust, obwohl sie alles verstanden haben. Dann bleibt das Flugspiel, und Scheibe 6 wird ohne Heft geplant: Die Orte werden Flugziele.

### Scheibe 6 – Eine dichte Gegend

**3 bis 5 gestaltete Orte im Umkreis von etwa 15 km um das Raumfahrtzentrum.** Jeder ist von einem anderen aus zu sehen, zeigt etwas, das es nur in dieser Welt gibt, und ist auch als Flugziel reizvoll. Trägt das Heft, gibt jeder ihm eine Frage. Der Rest von Grünhafen bleibt erzeugtes Gelände.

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
| 6.1 **Karte der Gegend** mit Orten und Sichtlinien, erst als Skizze | Der Spieler hat Orte gewählt |
| 6.2 **Die Luft wird sichtbar:** Farbe, Dunst, Pflanzen. Heute sieht Grünhafen aus wie die Erde | Ein Bild vom Start verrät, dass man woanders ist |
| 6.3 **Ein Ort ganz fertig,** mit Frage im Heft | Der Spieler hat ihn von Hand besucht |
| 6.4 **Der Hafen mit den ersten Bewohnern** ([Bewohner](#bewohner)) | Eine Figur stellt eine Frage, die ins Heft kommt |
| 6.5 Die übrigen gewählten Orte | Jeder verweist auf einen nächsten |
| 6.6 **Spieltest** mit 2–3 neuen Personen | Protokoll: Wohin gehen sie von selbst, und wann hören sie auf? |

### Scheibe 7 – Das ganze System

| Schritt | Fertig, wenn |
|---|---|
| 7.1 **Zeitraffer bis 100 000×** (heute 1 000×: 80 Minuten zum ersten Riesen) | Flug zum ersten Riesen in wenigen Minuten |
| 7.2 **Die Körper aus dem Weltblatt** statt der vergrößerten alten | Karte und Reisekosten wie im Weltblatt |
| 7.3 **Ein Posten auf Kiesel** mit einer Frage, die ohne Luft messbar ist | Das Heft kann dort etwas eintragen |
| 7.4 **Je Körper ein Lockruf** und eine eigene Flugaufgabe | Vom Orbit aus zu sehen, und die Landung fühlt sich anders an als überall sonst |

### Danach, je eine Scheibe mit eigenem kurzen Plan

8. **Die langsame Zeit:** Auto, Boot, Ballon, Frühflugzeug.
9. **Der Hüpfer:** die erste kleine Rakete, Start vom Ballon.
10. **Schiffbau:** starre Schiffe aus Teilen, mit dem Flächenmodell aus Scheibe 3.
11. **Multiversum:** Der Flug ist dann fertig, es fehlen Eingang, Auswahl und Vielfalt der Systeme.

<a id="technik"></a>
## 5. Technik

**Three.js im Browser trägt alles bis einschließlich starrem Schiffbau.** Über Godot wird nach dem Hüpfer entschieden.

- **`main.ts` schrumpft.** Die Datei hat 2 784 Zeilen (0.6.105), davon rund 2 580 in `start()`, und ist trotz dieser Regel gewachsen. Darum begrenzt ein Test die Zeilenzahl, und die Grenze sinkt mit jeder Scheibe. Zuerst ziehen Manöver und Flughilfen aus, weil Scheibe 4 sie braucht.
- **Alte Größen gehen in Scheibe 2.** Im Spiel bleibt nur Newton. Kopernikus bleibt als eingefrorene Welt 1 spielbar. Vorher klären, was mit alten Spielständen in diesen Größen geschieht; keiner geht still verloren. „Groß“ steckt noch als Rechenbasis im Code und wird danach abgelöst.
- **Doku aufräumen, in Scheibe 2:** Es gelten README, Roadmap, ein kurzes Weltdokument und das Weltblatt. `plan.md` wird auf das gekürzt, was gilt; Archive, alte Stufen und `pruefung/` kommen nach `archiv/`.
- **Messung nachholen:** Die letzte (0.6.95, Linux) zeigt 66 ms je Bild im Tiefflug und 23 s Startzeit, ohne Erklärung.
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
- Wie kommt man ohne Feuer zu Metall? Diese Antwort braucht der Hafen in Scheibe 6.

<a id="parkplatz"></a>
## 8. Parkplatz

Nicht vergessen, aber nicht jetzt:

- **Gebaut, ruht:** Englisch und das eigene Programm (Electron). Beides bleibt, wird aber nicht ausgebaut. Neue Texte dürfen vorerst nur deutsch sein.
- **Nach dem Notizbuch:** Anzeigen durch Funde freischalten, Namen der Mannschaft, weitere Raumfahrtzentren auf Bergen.
- **Das Cockpit** (Spieler, 24. Dezember 2026): erste Person im Falken, gute Sicht, ausgeschmückter Innenraum. Zuerst eine Probe. Offen: Fällt die dritte Person weg, und kann man ohne sie landen? Sitzen Navball, Höhe und Tank als Geräte im Cockpit? Was wird aus Mannschaft und Weltraumcenter, wenn der Spieler eine einzelne Person ist?
- **Windkanal nach dem Bauen** (Idee des Spielers, 26. Dezember 2026, gehört zu Scheibe 10): Nach dem Bauen rechnet das Spiel einmal aufwendiger, wie die Luft um das Flugzeug strömt, und das Flugmodell übernimmt die Werte. Vorschlag: ein Wirbelgitter-Verfahren im Hintergrund statt voller Strömungssimulation. Das Flächenmodell (3.1) liest seine Beiwerte darum aus Daten.
- **Später:** Mehrspieler, Andocken, Gamepad, Lichtbrechung, Gasplanet von innen, Rohstoffe und Herstellung.
- **Ruht:** Oberschicht und Alter der Luft, tiefe Chemie, Stickstoff und Alter des Lebens.

## 9. Arbeitsweise je Sitzung

1. `git pull`, dann README und diese Datei lesen. Weltenbau und Weltkarte nur, wenn die Aufgabe sie braucht.
2. **Eine Aufgabe** aus der ersten offenen Scheibe.
3. Am Ende die erledigte Zeile hier löschen, Version erhöhen und pushen, damit der andere Rechner denselben Stand hat.
