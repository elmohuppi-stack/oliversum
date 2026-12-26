# Sternentdeckung – Plan

Stand: 26. Dezember 2026. Dieser Plan sagt, **was das Spiel ist**. Was als Nächstes gebaut wird, steht nur in der [Roadmap](ROADMAP.md), die Welt in [weltenbau.md](weltenbau.md), die gültigen Zahlen im Weltblatt `src/world/sheet2.ts`. Die lange Fassung mit allen früheren Beschlüssen, Messungen und Fragen liegt als [Archiv](archiv/plan-2026-12-26.md); nichts davon gilt, soweit es hier oder in der Roadmap anders steht.

<a id="idee"></a>
## 1. Idee

Ein kleines Sonnensystem zum Erkunden im Browser, in 3D. In der Mitte ein Leuchtkörper, der für einen Stern viel zu leicht ist; um ihn Planeten und Monde, weit auseinander und verschieden warm. Man beginnt auf dem Heimatplaneten Grünhafen und kommt mit der Zeit überall hin: auf andere Planeten, in Umlaufbahnen, durch das ganze System. Fluggeräte baut man selbst, wie in KSP, aber klein und mit der ehrlichen Physik dieser Welt: **3–4 km/s reichen für die Bahn, die Monde und die Nachbarplaneten**, spät 4–5 km/s für Glutstein, die Riesen samt Mond und die fernen Ziele ([Weltkarte G0](archiv/weltkarte.md)). **Der Anfang ist langsam:** zu Fuß, mit dem Auto, dem Boot, einem Ballon und einem frühen Flugzeug; Raketen kommen später ([Weltenbau 9](weltenbau.md#anfang)).

Vorbilder für das Spielgefühl sind Outer Wilds (kleines, handgemachtes System, Erkunden aus Neugier) sowie Kerbal Space Program und Spaceflight Simulator (Orbitalmechanik, die man beim Spielen intuitiv lernt). Wir übernehmen nur die Spielideen. Planeten, Namen, Schiffe und Grafik sind eigene Entwürfe.

**Bewusst nicht dabei:** Zeitschleife, Sonnenexplosion, eine erzählte Geschichte über ein fremdes Volk und Kämpfe. Menschen gibt es in diesem Universum nicht; die Bewohner Grünhafens sind eigene Wesen ([Weltenbau, Regel 7](weltenbau.md#universum)).

<a id="seele"></a>
## 1a. Seele des Spiels

Jede neue Idee wird an diesem Abschnitt gemessen: Dient sie der Seele des Spiels, oder ist sie nur „schön zu haben“?

- **Multiversum: Weite und Stille** (zwei Eingänge, entschieden 12. Dezember 2026, Frage 74: am **Ende des Forschungs-Spiels** nach der interstellaren Reise, und als **eigener Eingang** mit allen Fähigkeiten und ohne Forschung, zurückgelehnt, auch für gemeinsames Spielen). Man reist durch viele Sonnensysteme. Sie sind generiert, sollen sich aber anfühlen wie ein echtes, weites Universum. Man ist allein, es ist still, und jedes System ist ein Ort, an dem vorher niemand war.
- **Sterne sind Inseln, und wir haben kleine Boote** (7. Dezember 2026). Es gibt **keine Reise schneller als das Licht**. Überlichtantriebe in Filmen und Spielen holen nur die moderne Nähe von allem auf die Ebene der Sterne. Unsere Vorfahren haben sich über Jahrtausende langsam ausgebreitet und waren oft isoliert. Die Polynesier haben Insel um Insel erkundet, ohne Internet. Wir haben kleine Boote, aber kein Smartphone und kein Containerschiff.
  - Daraus folgt: Das Heimatsystem und die generierten Systeme können **dasselbe Universum** sein. Die generierten Systeme sind die fernen Inseln, die man vom Heimatsystem aus erreicht, und kein getrennter Modus, der „jedes Mal neu“ beginnt.
  - Lange Reisezeit allein erzeugt noch kein Gefühl der Ferne: Mit Zeitraffer sind 40 Jahre Flug nur ein paar Minuten Warten. Die Entfernung muss **etwas kosten**. Kandidaten: kein Rückweg oder nur ein sehr teurer; was man mitnimmt, ist alles, was man hat (Treibstoffherstellung vor Ort wird zur Überlebensfrage); die Heimat verändert sich, während man weg ist. Offen, siehe Abschnitt 12.
- **Standard-System: Outer Wilds und „Kleines KSP“.** Das ist die Richtung, die sich als die ergiebigste gezeigt hat.
  - **Können wächst als Hauptsache.** In KSP hat den Spieler nicht der Karrieremodus getragen, sondern die Sandbox: Mit den Jahren klappten Docken, ein Flug nach Bop, eine Rettungsmission nach Duna, Landungen auf der Startbahn, gute Flugzeuge. Die Ziele setzt man sich selbst.
  - **Das Schiff wächst mit**: Module machen neue Ziele *möglich* (ein großer Tank etwa die äußeren Planeten), aber sie ersetzen nicht das Können.
  - **Wissen dient als Lockruf, nicht als Rätsel.** In Outer Wilds war irgendwann unklar, wo und wie man die Lücken im Logbuch füllt. Deshalb: Orte, die man von Weitem sieht oder per Scanner findet und die schwer zu erreichen sind (ein Geysirfeld, ein Bogen im Ring, ein Wrack). Das Logbuch zeigt *Orte* („gesehen, nie gelandet“) statt logischer Lücken. Man weiß immer, **wohin**, nur nicht **wie**.
  - Lieferaufträge sind höchstens Beiwerk; die Posten stellen Fragen ([8](#stationen)). Risiko: Viele Spieler setzen sich nicht selbst Ziele. Die Lockrufe müssen diese Lücke füllen.

**Heimathafen und Neugier sind kein Gegensatz.** Der Plan stellte bis zum 6. Dezember „Heimathafen und Pionier“ gegen „Neugier, Verstehen und Meisterschaft der Bahnen“. Das war zu grob: Die Karriere in KSP hat Aufträge, für KSP 2 waren Basen mit Lieferketten geplant. Was wirklich kollidieren kann, sind einzelne Mechaniken:
1. **Ist Treibstoff knapp?** Meisterschaft der Bahnen braucht knappen Treibstoff, sonst fliegt man gerade hin. Versorgung und Stationen brauchen ihn auch knapp. Diese beiden sind also Verbündete. Gegen Knappheit steht nur das Outer-Wilds-Gefühl, spontan und kostenlos überall hinzuhüpfen.
2. **Wer bestimmt das Ziel?** Aufträge sagen, wohin. Neugier lebt davon, dass es niemand sagt.
3. **Wiederholung.** Versorgungsflüge wiederholen Strecken. Das ist Meisterschaft, solange man dabei besser wird, sonst Pflichtarbeit, die Automatisierung braucht, und die nimmt das Fliegen weg.
4. **Vertraut gegen unbekannt.** Ein Heimathafen ist gezähmt, Neugier braucht Unbekanntes. Aufgelöst durch die Inseln: Das Unbekannte liegt draußen bei den anderen Sternen.

<a id="ist"></a>
## 1b. Was dieses Spiel ist – und was es nicht ist

Festgehalten am 8. Dezember 2026 (Wunsch des Spielers), weil drei eigene Projekte im selben Feld stehen: Benweltall („Mein Planet“) und „Frontier“ (`elmos-sky`) sind seine, KSP und Outer Wilds die Vorbilder. Wie 1a wird jede neue Idee auch hier gemessen: Dient sie diesem Bild, oder gehört sie zu einem der anderen Spiele?

**In einem Satz:** Ein stilles KSP in einer kleinen, dichten Welt, deren Gesetze das Rätsel sind. Man fliegt Fluggeräte, die man selbst baut, und der Lohn für das Können ist, die Welt zu verstehen.


**Die drei Säulen, in dieser Reihenfolge:**

1. **Fliegen als Sprache** (KSP): Einflusssphären, Bahnen, Delta-v, Treibstoff, Landen. Das *Wie* ist die Meisterschaft, und sie wächst mit jedem Flug. Das ist gebaut und bleibt das Gerüst.
2. **Eine Welt mit Gesetzen** (das hat keines der anderen vier Spiele): Alles folgt aus wenigen Setzungen – die Schwerkraft ist 100-mal so stark wie in der Wirklichkeit, der Stern ist ein Leuchtkörper, der nicht sein dürfte, und die Luft besteht aus 10 bar Xenon. Daraus die schwere, träge Luft (58 kg/m³, Schall ~170 m/s), eine Welt **ohne offenes Feuer**, ein Tag von 4–6 h, den das flache Meer hält, und ein Sauerstoff, der nicht bleibt, sondern der Atem der Lebenden ist ([Weltenbau](weltenbau.md#weltenbau)). Die Kohärenz **ist** der Inhalt, nicht die Kulisse.
3. **Neugier als Motor** (Outer Wilds): Orte, die man sieht und nicht erreicht, ein Logbuch der Funde, kein Questtext. Man weiß immer *wohin*, nur nicht *wie*.

**Drei Spiele, ein Instinkt.** Alle drei wollen kleine, handgemachte Sonnensysteme, in denen man die Krümmung sieht und in Minuten von einem Körper zum nächsten kommt. Getrennt sind sie durch den Motor des Fortschritts: **Benweltall = bauen im Spielzeug, Frontier = verstehen, Sternentdeckung = fliegen.** Jede neue Idee gehört genau zu einem der drei; was zwei Spiele gleichzeitig bedient, wird geteilt, nicht doppelt gebaut.

**Das Bauen gehört zu Sternentdeckung** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Der Spieler baut seine Fluggeräte **selbst, wie in KSP** – Teile, Masse, Schub, Treibstoff, Schwerpunkt –, aber **klein**: keine riesigen Raketen, 3–4 km/s reichen weit, spät 4–5 (G0, 11./12. Dezember 2026). Das ist kein Widerspruch zu „Sternentdeckung = fliegen“, es ist derselbe Gedanke von der anderen Seite: **Ein Schiff gut zu bauen heißt, die Physik dieser Welt zu verstehen.** Wer baut, rechnet mit 58 kg/m³ Luft, ohne Feuer an offener Luft und mit 0,79 km/s Bahngeschwindigkeit; wer fliegt, merkt, ob es stimmt. Der Unterschied zu Benweltall ist nicht das Bauen, sondern die Physik: Dort ist die Montagehalle arcade (keine Massen, kein Delta-v), hier wiegt jedes Teil. Der Unterschied zu KSP ist das Ziel: **besteigen, nicht besiedeln** – keine Kolonien, keine Produktionsketten, keine Wirtschaft.

- Der **Falke** ist provisorisch: das erste, fertige Schiff und vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erproben kann. Später werden Fluggeräte aus kleineren Teilen gebaut (G0). **Am Ende des Forschungs-Spiels gibt es keine oder nur wenige voreingestellte Fahrzeuge** (Frage 74 (f)).

<a id="frontier"></a>
Daraus folgt die Grenze, die am leichtesten verwischt: **Das Wissen in Sternentdeckung ist Physik, nicht Katalog.** Frontier sammelt Arten, Kristalle und Baupläne; Sternentdeckung misst Gesetze – wie schwer die Luft ist, warum nichts brennt, warum der Stern leuchtet, obwohl er zu leicht dafür ist, warum der Sauerstoff nicht bleibt ([Weltenbau 9](weltenbau.md#anfang)). Funde schalten hier keine Macht frei, sondern **bessere Instrumente** ([stufen/erkundung.md](stufen/erkundung.md)); was gebaut wird, entscheiden Rohstoffe und Handwerk (Stufe 8). Sonst wäre Sternentdeckung „Frontier mit Bahnen“, und Frontier ist das Spiel, das dafür entworfen ist.

**Was Sternentdeckung ausdrücklich nicht ist:**

- **kein arcade-Baukasten** ohne Massen und Delta-v (das ist Benweltall) – hier wiegt jedes Teil
- **kein Kolonisieren**: keine Basen mit Produktionsketten, keine Wirtschaft, kein Handel; gebaut wird ein Schiff, das fliegt
- kein Codex mit Bauplänen, kein Punkte- oder Freischaltgrind (das ist Frontier)
- kein Science-Grind wie in KSP (keine Labore, keine Datenpunkte für Teile)
- kein Überlichtantrieb und keine Sprungtore ([1a](#seele)), keine Kämpfe, keine Kampagne, keine erzählte Geschichte über ein fremdes Volk
- keine prozedurale Gleichförmigkeit im Standard-System: die Orte sind gesetzt, nicht gewürfelt

**Die vier Sätze, an denen sich alles messen lässt:**

1. Es ist still, und niemand sagt, was zu tun ist. Zu Hause und an wenigen Posten lebt jemand, draußen ist man allein.
2. Man kommt überall hin, wenn man es kann.
3. Die Welt ist stimmig bis in die letzte Zahl – und das merkt man beim Fliegen.
4. Der Lohn ist Wissen, und Wissen macht das nächste Wissen möglich.

<a id="entscheidungen"></a>
## 2. Entscheidungen

Was das Spiel trägt, die Größe der Welt und die Bewohner stehen in der [Roadmap 3](ROADMAP.md#entscheidungen).

**Die Welt** (entschieden 11. Dezember 2026; jede Zeile mit ihrem Knoten in der [Weltkarte](archiv/weltkarte.md) und dem Abschnitt im [Weltenbau](weltenbau.md)):

| Thema | Entscheidung | Karte · Weltenbau |
|---|---|---|
| Spielrahmen | Mischung aus KSP und Outer Wilds: **kleine, selbst gebaute Raketen kommen weit**, **3–4 km/s** reichen für Grünhafens Bahn, seine Monde, die Nachbarplaneten und die Riesen, **spät (Stufe 7) 4–5 km/s** (angehoben am 12. Dezember 2026). Der Ballon bleibt der Anfangsweg ins All. **Der Rahmen gilt für den Hinweg**, der Rückweg ist eine eigene Bauaufgabe (19. Dezember 2026, Frage 87). Keine riesigen Raketen. Der Falke ist provisorisch; später werden Fluggeräte aus kleineren Teilen gebaut | G0 · [1](weltenbau.md#weltenbau) |
| Maßstab 1:100 | **G = 100× real**, echtes c. Grünhafen **R 63,7 km** (endgültig, 26. Dezember 2026), g 9,81 m/s², Kreisbahn 0,79 km/s, Flucht 1,12 km/s | F1, F2, F3 · [3](weltenbau.md#licht), [6](weltenbau.md#gruenhafen) |
| Stern | **anomaler Leuchtkörper** (wie die Sonne in KSP), 2,96 Erdmassen, sonnenartiges Licht, ohne Korona. Grünhafen läuft mit 7 km/s, ein Jahr dauert 25 Tage. Woher seine Energie kommt, ist ein Rätsel – ein Forschungsziel im Spiel | F4, F5, F6 · [2](weltenbau.md#dehnungen), [4](weltenbau.md#sonne) |
| System | **normal gebaut**: Planeten verschieden warm, weit auseinander; Reisen ab der Bahn 0,24–0,85 km/s (Monde, Schwestern), ~2,2 (Gürtel), 2,3–3,5 (Riesen samt Mond), alles Hinweg (Weltkarte 5.26, Frage 87). Die heutigen Körper sind für den alten Maßstab und werden neu ausgelegt | F7 · [5](weltenbau.md#system), Frage 64 |
| Luft | **~10 bar, 99 % Xenon, 1 % O₂**, wenig CO₂ (0,1–1 %); 58 kg/m³, Schall ~170 m/s (gelten für ~270–285 K; bei 305–320 K ~50 kg/m³, ~180 m/s – Weltkarte L2, neu zu rechnen) | L0, L2 · [6](weltenbau.md#gruenhafen) |
| Feuer | **keines an offener Luft.** Die Luftatmung des Falken entfällt (Propeller-Modus elektrisch), Fahrzeuge fahren elektrisch oder mit Feder, der Ballon trägt mit Sonnenwärme oder leichtem Gas. Raketen tragen ihren Oxidator | T1, T2 · [8](weltenbau.md#gesellschaft) |
| Drehung, Zeit | **eigene Drehung, Tag 4–6 h**, gehalten von einem flachen Meer; Echtzeit mit Zeitraffer | P2, Z1 · [Drehung und Zeit](weltenbau.md#zeit) |
| Meer | **flach**: Becken auf 30–70 % der Fläche, ~180–400 m tief (korrigiert, Frage 79); Fläche und Inseln offen | M1 · Frage 68 |
| Bewohner | **keine Menschen**, nur eigene Wesen: Aliens mit Vogellungen, zwei Beine, zwei Arme, aufrecht | B7 · [0](weltenbau.md#universum), [7](weltenbau.md#leben) |
| Sprache | **von innen**: kein Vergleich mit einem anderen Universum, nie „Erde“ | – · [9](weltenbau.md#anfang) |

**Spiel und Technik:**

| Thema | Entscheidung | Wo |
|---|---|---|
| Engine | Three.js, nicht Phaser (Phaser ist 2D) | [9](#architektur) |
| Plattform | Browser, Desktop mit Maus und Tastatur, seit 0.6.36 auch Telefon und Tablet mit Touch (quer gehalten); Gamepad optional, nicht gebaut. Ein späterer Umzug (etwa nach Godot) ist möglich, wenn Spielmechanik, Look und Seele klar sind | [9](archiv/plan-2026-12-26.md#godot) |
| Grafikstil | **C – Halbrealistisch**: feine Oberflächen, metallisches Schiff, Lichtstreuung am Planetenrand, schwarzer Weltraum mit dichtem Sternenhimmel, technisches HUD mit dünnen Linien | – |
| Schwerkraft | Einflusssphären („patched conics“) wie in KSP. Es zieht immer genau ein Körper. | – |
| Planetenbahnen | feste Kepler-Bahnen (Ellipsen mit Neigung, seit 0.6.5), exakt aus der Zeit berechnet. Monde kreisen um ihren Planeten (seit 0.6.0). Die Körper drehen sich um sich selbst, Tag und Nacht inklusive (seit 0.6.21) | – |
| Maßstab der Darstellung | echter Maßstab, auch in der Systemansicht. Ring und eigenes Symbol halten jeden Körper sichtbar. | – |
| Spielmodi | *Standard*: ein von Hand gepflegtes System. *Multiversum*: System und Planeten aus einem Seed, mit Schlössern für Werte, die fest bleiben sollen. Die Systeme können als ferne Inseln zum selben Universum gehören. Der Generator kommt früh als Werkzeug, die Trennung der Modi im Menü erst später | [1a](#seele), [7](#generator) |
| Zu Fuß | **vorgezogen** (7. Dezember 2026): Astronaut mit Jetpack. Erst er macht kleine Monde, Asteroiden und Orte zu Fuß sinnvoll. | [5](#schiff) |
| Treibstoff | begrenzt; Maßstab ist der Spielrahmen von 3–4 km/s (spät 4–5) für kleine Raketen (G0). Aufgetankt wird gelandet an Stationen; Stationen mit eigenem Vorrat, Sammeln und Herstellung kommen später. Die Werte im Code gehören zum alten Maßstab | [5](#schiff), [8](#stationen) |
| Schiff | Der **Falke** ist provisorisch und vorerst das Startfahrzeug. **Am Ende fast keine vorgebauten Fahrzeuge im Forschungs-Spiel** (Frage 74 (f)). Das Schiff ist immer starr, nichts wankt; Biegen und Brechen unter Last vielleicht später. **Der Spieler baut seine Fluggeräte selbst, wie in KSP** (8. Dezember 2026, Frage 31), klein und ohne Kolonien und Wirtschaft. **Der Anfang ist langsam** (Frage 33): Auto, Boot, Ballon, Frühflugzeug, dann erst Raketen (Frage 32); die Kapsel „Hüpfer“ ist der letzte Schritt dieser Zeit | [5](#schiff) |
| Reisen zwischen Sternen | **nur langsamer als das Licht**, kein Warp, kein Sprungtor | [1a](#seele) |
| Sprache des Codes | **TypeScript** für das Spiel. Die Mockups bleiben JavaScript. | [9](#architektur) |
| Alte Spielstände | **Welt-Epochen:** Vor jedem Weltumbau wird die letzte Version eingefroren und bleibt spielbar (eigener Pfad, eigener Speicherbereich); Spielstände tragen ihre Welt und bleiben auf ihr. Innerhalb einer Welt werden Spielstände weiter umgewandelt wie bisher (11. Dezember 2026) | Frage 72 |

<a id="schiff"></a>
## 5. Schiff und der langsame Anfang

Der Anfang ist langsam: zu Fuß, mit Auto, Boot, Ballon und frühem Flugzeug, Raketen kommen später. Das Flugmodell wird nach der [Roadmap](ROADMAP.md) (Scheiben 3 und 4) umgebaut.

- <a id="huepfer"></a>**Der Hüpfer: Kapsel, Feuerwerk, Notizbuch** (gedacht am 8. Dezember 2026, zurückgestellt; der **erste Raketenschritt** – Grundsätze in [Weltenbau 9](weltenbau.md#anfang)): ein **luftdichtes Cockpit für einen**, ein paar **umgebaute Feuerwerksraketen** und ein **Notizbuch**. Feuerwerk geht auch ohne Feuer an offener Luft, weil es seinen Oxidator selbst trägt (Salpeter); Salpeter braucht Stickstoff und ist auf Grünhafen kostbar. **Warum zurückgestellt (Wunsch des Spielers):** Der starke Falke ist gerade das beste Werkzeug, um die anderen Körper zu erproben. Der Hüpfer kommt **nach der langsamen Zeit und vor Stufe 7** ([Roadmap](ROADMAP.md)). **Er startet unter dem Ballon** (Ballonstart, entschieden 11. Dezember 2026, Weltkarte G1): Vom Boden fräße die dichte Luft fast den ganzen Spielrahmen.

<a id="generator"></a>
## 7. Spielmodi und Multiversum-Generator

- **Standard:** Das System ist eine Datendatei (Sonne, Körper, Bahnen, Seeds, Rauschparameter, gesetzte Orte) und wird von Hand verfeinert wie eine Karte.
- **Multiversum:** Es ist das Ende des Forschungs-Spiels und zugleich ein eigener Eingang mit allen Fähigkeiten (Frage 74; Spielstände getrennt gezählt). Ein Generator erzeugt aus einem Seed dieselbe Datenstruktur, mit Regeln für Abstände, Größen und Arten. Danach läuft beides durch denselben Code.
- **Der Generator als Werkzeug zuerst:** Schon in einfacher Form erlaubt er, die Bandbreite des Spiels zu erkunden und zu testen (etwa ein Spielplatz-Mond mit 60 m Radius neben einem großen Außenplaneten). Deshalb kommt er früh, als Entwickler-Panel, und das Standard-System wird **mit ihm** gebaut. Was beim Ausprobieren gefällt, fließt direkt ins Standard-System.

**Menü (später):**
- Hauptmenü, ganz normal. Unter „Neues Spiel“ zwei Knöpfe: groß und mit eigener Ecke „Standard-System“, daneben „Multiversum erkunden“.
- Unter „Multiversum erkunden“: „Sternsystem laden“, „Sternsystem bauen“, „Zufälliges Sternsystem“.
- *Laden* zeigt eine Liste vorgefertigter Systeme. Dort landen die alten Größen (im Code als Vorlagen, `presetData` in `src/systems/standard.ts`), dazu eins in KSP-Größe, eins in echter Größe und weitere, die anders sind.
- *Zufällig* führt sofort ins Spiel, in ein ganz zufällig erzeugtes System.
- *Bauen* fragt zuerst: zufällig oder von Hand? Von Hand öffnet eine schematische Ansicht: der Stern ganz links, die Planeten in einer Reihe von links nach rechts, Monde über ihrem Planeten. Am Anfang gibt es nur den Stern und einen Knopf „Planet hinzufügen“.

**Parameter, jeweils zufällig oder von Hand:**

| Billig, mit dem heutigen Code fast da | Mittel | Teuer, eigenes Projekt |
|---|---|---|
| Größe von Planet und Stern, Bahnradius, Höhe der Atmosphäre, Größe der Ozeane | Exzentrizität der Planetenbahnen (heute Kreisbahnen außer dem Kometen; Kepler-Ellipsen kann der Code seit 0.6.5), Monde | **Rotation**: gebaut in 0.6.21 fürs Standard-System ([Drehung](archiv/plan-2026-12-26.md#drehung)), seit 0.6.22 auch im Generator: Monde gebunden, Planeten mit einem Tag von 30 min bis 3 h bei Kopernikus, jeder siebte rückwärts, die Achse meist bis 30° geneigt, jeder zehnte liegt auf der Seite (60–98°). Im Entwickler-Panel einstellbar und festzuhalten (Schloss „Drehung“) |
| Dichte | Material Eis oder Stein (Farben, Gelände) | **Gasplaneten** (keine Oberfläche, andere Darstellung und Physik). Entschieden 8. Dezember 2026: Ringfels bleibt felsig, ein Gasplanet kommt später als eigener Körper |
| | | **Oberfläche interaktiv ändern**: vor allem die Höhe, vielleicht auch Objekte platzieren. Das ist ein Level-Editor. Praktisch auch fürs Standard-System. |

- **Gravitationskonstante und Dichte nicht beide anbieten.** Für die Physik zählt nur das Produkt G·M, zwei Regler für dasselbe verwirren. Vorschlag: je Körper Dichte *oder* Schwerkraft am Boden, G bleibt fest.
- **Schlösser:** Jeder Parameter lässt sich festlegen, der Rest kommt aus dem Seed. Beispiele: „Masse und Bahn dieses Planeten stehen fest, sonst nichts“ oder „diese Planeten habe ich schon, würfle ein paar dazu“.
- **Prüfung:** Mit Einflusssphären lassen sich Systeme bauen, die nicht funktionieren: überlappende Sphären, Monde außerhalb der Sphäre ihres Planeten. Der Generator muss das erkennen und ablehnen oder korrigieren.
- **KSP-Größe und echte Größe sind keine einfachen Vorlagen.** Kerbin hat 600 km Radius, 23-mal mehr als „ein kleines bisschen größer“. Das braucht tiefere Gelände-Stufen (das Gelände kommt seit 0.6.27 aus Workern). In echter Größe dauert ein Flug zum Mars Monate, der Zeitraffer endet heute bei 1 000×; 100 000× kommt in [Roadmap Scheibe 7](ROADMAP.md).
- **Ferne Sterne:** In jedem System, ob Standard oder generiert, gibt es weit weg andere Sterne, zu denen man reisen kann, langsamer als das Licht (Abschnitt 1a). Das braucht eine zweite Koordinatenebene zwischen den Sternen und einen sehr großen Zeitraffer, aber keine Physik zwischen den Sternen. Wie die Reise aussieht und was sie kostet, ist offen (Abschnitt 12). Zurückgestellt, bis das Standard-System spielbar ist.
- **Reihenfolge im Generator:** Systemliste aus den heutigen Größen → zufälliges System aus einem Seed → Schlösser je Parameter → schematische Bau-Ansicht → ganz zuletzt das Anmalen. Ein Oberflächen-Editor ist ein Werkzeug, kein Spiel, und kann Monate fressen, bevor es etwas zu spielen gibt.

<a id="stationen"></a>
## 8. Stationen, Rohstoffe und Aufträge

Noch nicht gebaut.

- Stationen sind eigene Objekte mit Vorrat an Treibstoff und Rohstoffen, auch wenn das anfangs noch nicht genutzt wird.
- Stationen weit draußen oder an unwirtlichen Orten haben wenig oder keinen Treibstoff. Dort hilft der Spieler mit gesammelten Rohstoffen bei der Herstellung, zum Beispiel mit Eis, Gas aus einem Kometenschweif oder Erz aus einem Gürtel. Naheliegend (Vorschlag, nicht entschieden): Sonnenstrom spaltet Wasser in Wasserstoff und Sauerstoff, also genau den Treibstoff einer Rakete ([Weltenbau 8](weltenbau.md#gesellschaft)).
- **Aufträge sind Fragen, keine Lieferungen** (24. Dezember 2026): Ein Posten nennt etwas, das er sich nicht erklären kann, und das Notizbuch nimmt es auf ([Roadmap](ROADMAP.md#bewohner)). Rohstoffe zu sammeln bleibt Beiwerk (Abschnitt 1a).
- Später: eigene Basen mit eigener Werkstatt und Treibstoffherstellung vor Ort, schließlich das interstellare Schiff als Boot zu den Inseln.
- Ein geschlossener Browser-Tab rechnet nichts. Was weiterlaufen soll, während man weg ist (Versorgung, Herstellung), muss beim Wiederkommen aus der verstrichenen Zeit nachgerechnet werden.

<a id="architektur"></a>
## 9. Architektur

So angelegt, dass spätere Stufen nichts umbauen müssen:

- **Gemeinsame Physik:** Schwerkraft, Bezugssystem und Bodenkollision liegen in einem eigenen Modul. Schiff und Astronaut sind nur zwei verschiedene Steuerungen. Kamera und Eingabe sind davon getrennt, Ein- und Aussteigen wechselt nur die aktive Steuerung.
- **Daten statt Code** für das System: Beide Spielmodi erzeugen dieselbe Struktur. **Alle Weltwerte kommen aus einer Datenquelle** (entschieden 11. Dezember 2026): G, Größen, Luft, Tag, Jahr, Stern und System stehen im Weltblatt und in den Systemdaten („System als Daten“, [System als Daten](archiv/stufen/3-5-system-als-daten.md)), damit eine spätere Zahlenänderung nur Daten ändert, keinen Code.
- **Bahnmechanik als reine Funktionen** (Kepler, Einflussradien, Kegelschnitt aus Zustand und zurück, Vorhersage), damit sie sich gut testen lassen.

**Technik:**
- Vite als Entwicklungsserver und für das Build, Three.js aus npm, ES-Module, TypeScript (strict).
- Vitest für die Bahnmechanik. `tsc --noEmit` prüft die Typen, Vite selbst übersetzt nur.
- Nichts von fremden Servern laden: Schriften und Bibliotheken werden mit ausgeliefert. Das gilt auch, wenn das Spiel in der Spielesammlung erscheint.
- Speichern (Spielstände, Einstellungen, später Entdeckungen) im `localStorage`. Das fasst nur etwa 5 MB. Große Basen, viele entdeckte Orte oder angemalte Oberflächen brauchen IndexedDB.

Über Godot wird nach dem Hüpfer entschieden ([Roadmap 5](ROADMAP.md#technik)).

<a id="fragen"></a>
## 12. Offene Fragen zum Spiel

Die Fragen zur Welt (eine gemeinsame Nummernfolge) stehen in [weltenbau.md, Offene Fragen](weltenbau.md#fragen-welt). Beantwortete und überholte Fragen zum Spiel stehen im [Archiv](archiv/plan-archiv.md#fragen-archiv).
| # | Frage | Stand |
|---|---|---|
| 1 | Was wächst am meisten: Können, Schiff oder Wissen? | Vorschlag: Können führt, das Schiff wächst mit, Wissen als Lockruf. Seit 7. Dezember 2026 schalten Funde passende Module frei, also treibt Wissen das Schiff. Neuer Vorschlag: „Können bringt dich hin, Wissen schaltet frei, das Schiff wächst mit.“ Noch nicht endgültig entschieden. **Stand 8. Dezember 2026:** Wissen schaltet keine Macht mehr frei, sondern **Instrumente** ([1b](#frontier), [stufen/erkundung.md](stufen/erkundung.md)); das Schiff wächst mit der **Geschichte der Raumfahrt** (Hüpfer → Falke, [Weltenbau 9](weltenbau.md#anfang)), nicht mit Punkten. Damit lautet die Fassung: „Können bringt dich hin, Wissen öffnet die Augen, das Schiff wächst mit der Zeit.“ **Seit demselben Tag:** Das Schiff wächst nicht von selbst – der Spieler **baut** es (Frage 31), also sind Können und Bauen dasselbe Thema von zwei Seiten. |
| 3 | Was kostet die Reise zu anderen Sternen, damit die Entfernung zählt? | offen: kein Rückweg, nur das Mitgenommene, die Heimat verändert sich. Es gilt das echte c ([Weltenbau 3](weltenbau.md#licht)): Zeitdehnung spielt keine Rolle, „die Heimat verändert sich“ kommt allein aus der Reisedauer. |
| 4 | Wie reist man zu anderen Sternen, langsamer als das Licht? | offen; erst wenn das Standard-System spielbar ist |
| 8 | Soll der Jetpack auf Grünhafen abheben (wie Outer Wilds) oder nur auf leichteren Körpern (wie KSP)? | vorerst KSP: 8 m/s² gegen 9,81 m/s² auf Grünhafen, der Heimatplanet gehört dem Schiff |
| 30 | Was ist der Spieler im Spiel: ein Programm wie in KSP oder eine Person wie in Outer Wilds? | **Vorschlag (8. Dezember 2026), vom Spieler angenommen** („wahrscheinlich hast du mit der Person recht“): eine **Person** – ein Astronaut des kleinen Programms, der das Notizbuch führt; das Weltraumcenter ist seine Werkstatt und das Büro des Programms, die Kollegen in der Basis sind seine Mannschaft. Wechseln zu einem anderen Schiff bleibt (gebaute Funktion), aber **das Notizbuch hängt an der Person, nicht am Schiff**. Warum: Die Seele ist persönlich, still, allein ([1a](#seele)); KSP-Modell (der Spieler ist das Programm, jede Rakete ist seine) macht Funde zu Verwaltungsakten. **Offen:** der Name. Der Astronaut trägt **nicht** den Namen des Spielers, sondern einen **neutralen, etwas exotischen** Namen; Vorschläge (Entscheidung später): **Auren, Iven, Solin, Nemi, Oren, Tavi, Kiri, Arun, Ilan, Elu, Maro, Senn, Vale, Siv, Nuri, Rune, Alin, Tev, Ilo, Miren.** Die Kollegen tragen heute Platzhalternamen nach echten Raumfahrern; sie bekommen eigene Namen dieser Welt (Frage 71) **Wer die anderen Fahrzeuge steuert: entschieden 12. Dezember 2026 (Spieler, Wahl b):** Wechseln geht nur zu **unbemannten Sonden und eigenen Fahrzeugen** (Fernsteuerung); die Person bleibt eine, das Notizbuch bleibt an ihr. Die Wechsel-Taste des Codes bleibt, aber ohne Sprung in fremde Mannschaften. Technisch der kleinste Umbau: eine feste Person mit Namen im Spielstand (`save.ts`) und Fahrzeugarten ohne Pilot. |
| 31 | Wie weit geht der Schiffbau? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): Schiffe ja, Kolonien nein.** Der Spieler baut seine Schiffe selbst, wie in KSP, mit Masse, Schub, Treibstoff und Schwerpunkt ([Abschnitt 5](#schiff), [1b](#ist)). Keine Basen mit Produktionsketten, keine Wirtschaft. **Offen:** der Weg (erst Module am Falken, dann Hangar?), welche Teile (Rumpf, Sitze, Tanks, Triebwerke, Flügel, Fahrwerk, Instrumente), Stapel wie in KSP oder Stecksystem, und wie ein selbst gebautes Schiff in Spielstände, Weltraumcenter und Karte kommt |
| 33 | Wie wird die langsame Zeit nicht langweilig? | **entschieden 8. Dezember 2026: Auto, Boot, Ballon und Frühflugzeug gehören dazu, mit Parkplatz, Hafen und Ballonfeld am Weltraumcenter** ([1b](#ist), [Abschnitt 5](#schiff)); Auto, Ballon und Frühflugzeug gibt es seit 0.6.68 als Testversionen. **Offen:** die Startwerte (Auto 15 m/s, Boot 6, Ballon 3 steigend, Frühflugzeug 35), ob es einen **Zeitraffer für Wege** gibt (heute nur im Stand und fürs Schiff; bei 63,7 km werden die Wege viel länger), ob die Insel **Wege und Anleger** bekommt, die man anfährt, und wann Boot und Hafen kommen |
| 71 | Welche eigenen Namen bekommt die Mannschaft? | **offene Aufgabe** (11. Dezember 2026, Wunsch des Spielers). Die Namen Juri, Valentina, Sigmund, Sally, Alexander, Mae, Thomas, Swetlana, Neil, Samantha (im Code dazu Ulf, Peggy, „Juri II“) sind Namen echter Raumfahrer; in diesem Universum gibt es keine Menschen. Die Mannschaft soll **eigene Namen dieser Welt** bekommen, aus der Sprache von innen ([Weltenbau 9](weltenbau.md#anfang), Frage 29 im [Archiv](archiv/plan-archiv.md#fragen-archiv)). Noch keine Namen gewählt. Stellen: `src/save.ts` (`FIRST_PILOT`, `FIRST_CREW`), `src/main.ts` (`NAMES`, Kommentare), `src/save.test.ts`, `src/orbit/target.test.ts`, [stufen/6-inhalt.md](archiv/stufen/6-inhalt.md), dieser Plan ([10](archiv/plan-2026-12-26.md#wunschliste) C). Gespeicherte Spielstände tragen die alten Namen |
| 74 | Zwei Spiele: Forschungs-Spiel und zurückgelehntes Multiversum – und Mehrspieler | **Klarstellung des Spielers, 12. Dezember 2026:** Das Projekt besteht eigentlich aus **zwei Spielen**: (1) die wissenschaftliche, stille Entwicklung der Technik im Standard-System, wie bisher geplant; (2) das **Multiversum**, in dem man ohne viele Sorgen unbegrenzt durch erzeugte Sonnensysteme und Planeten fliegt, zurückgelehnter, mit anderen Zielen und anderem Rahmen. Nur dort wäre es schön, sich schnell mit Freunden zu verbinden und gemeinsam durch ein System zu fliegen. **Entschieden:** Echter Mehrspieler kommt **später in der Godot-Fassung**; die Browserfassung bleibt, höchstens mit **Spielständen, die man einander zuschickt** (Stufe A in [Grenzen](archiv/plan-2026-12-26.md#grenzen)). **Offen:** (a) Wie schickt man? Ohne Server geht nur ein Code zum Kopieren oder eine Datei; ein Weg „im Spiel“ braucht ein kleines Backend. (b) Was steht im Zugeschickten: nur der Stand eines Schiffs und der Ort, oder auch Notizbuchseiten? Der Spielstand trägt seine Welt (Frage 72). (c) **Entschieden 12. Dezember 2026 (Spieler):** Das Multiversum ist **kein Gegensatz zu 1a, sondern das Ende des Forschungs-Spiels**: Der letzte Schritt dort ist die interstellare Reise; danach tritt man ins Multiversum, weil nur wenige weitere Sterne von Hand gebaut sind und alle übrigen erzeugt werden. **Dazu ein zweiter Eingang:** Im Multiversum-Modus springt man gleich in ein erzeugtes System, alle Technik ist da. Dort ist der Sinn das **Entdecken der fast unendlichen Vielfalt** von Planeten und Systemen; Forschung und Technikentwicklung stünden im Weg. Darum ist es zurückgelehnter und eignet sich für **gemeinsames Spielen und das Teilen von Spielständen**. Wer will, kann auch das Forschungs-Spiel gemeinsam spielen. **Bedenken und Regeln dazu:** (c1) Der direkte Eingang nimmt dem Ende des Forschungs-Spiels die Belohnung vorweg; **Regel:** Spielstände zählen getrennt (Forschung → Multiversum behält das Notizbuch, **aber nicht das Fahrzeug**: im Multiversum fliegt man nur dessen eigene Schiffe, siehe (f); der direkte Eingang beginnt mit denselben), und der Eingang heißt anders. (c2) Das Multiversum hat **alle Fähigkeiten an** (Frage 73); im Forschungs-Spiel gilt die Entfernung weiter (1a), im direkten Eingang gilt der Sprung. (c3) Erzeugte Systeme haben **andere Physik** als die Welt der Seele; die Instrumente und das Notizbuch müssen damit zurechtkommen. (c4) **Gemeinsam im Forschungs-Spiel** ist der schwerere Fall: Wessen Notizbuch, wessen Funde, wessen Fähigkeiten? Vorschlag, offen: jede Person trägt ihre eigenen, Funde teilt man nur per Zuschicken. (d) Dem Standard-System bleibt der Spieler allein; ein Gast darf höchstens als Geist erscheinen oder gar nicht. (e) Was die Godot-Fassung dafür braucht, steht noch nicht fest; billig jetzt: die Simulation weiter vom Zeichnen trennen und Zustände serialisierbar halten. (f) **Die zwei Spiele unterscheiden sich in der Art zu spielen, nicht nur im Stand der Technik (Idee des Spielers, 13. Dezember 2026; Grundsätze gesetzt, Einzelheiten offen).** *Multiversum:* Der Spieler bekommt **zwei bis drei vorgebaute, hyper-fähige Schiffe** (wie den Falken), vielleicht eine Rakete oder einen Lander, später ein **größeres Mutterschiff** für die interstellare Reise, das direkt zum nächsten System springen lässt. **Kein Hangar, kein Umbauen, keine Ressourcen, keine Wissenschaft; Treibstoff reichlich, siehe (f3).** *Forschungs-Spiel:* Am Ende gibt es **keine oder nur wenige voreingestellte Fahrzeuge**; fast alles baut der Spieler selbst, **anders als in Outer Wilds**: Wer auf einem anderen Planeten etwas herausfindet, tut es mit einem Schiff, das er selbst entworfen hat, und baut es um, wenn er Fehler findet, bessere Ideen oder bessere Technik hat. **Regel:** Die Multiversum-Fahrzeuge sind **so gebaut, dass sie aus den Teilen des Forschungs-Spiels nie genau nachbaubar sind, auch im Endspiel**, und kommen dort nie vor. So ist das Multiversum **nicht das Endspiel des anderen, sondern ein qualitativ anderer Modus**. **Folgen und offene Punkte:** (f1) Das **Ende des Forschungs-Spiels** ist damit kein Weiterfliegen im eigenen Schiff, sondern ein Wechsel in andere Fahrzeuge (Entscheidung (c) gilt weiter für das Notizbuch, nicht für das Fahrzeug). (f2) Der **Falke ist ein Platzhalter** im Forschungs-Spiel (Plan, Schiff, Stufe 7); sein endgültiger Platz wäre das Multiversum, im Forschungs-Spiel ersetzt ihn ein selbst gebautes Schiff; **zu entscheiden:** Gehört der Falke am Ende ganz dorthin oder bleibt ein Anfangsfahrzeug (Frage 33: Auto, Boot, Ballon …)? (f3) **Treibstoff, geändert und entschieden am 13. Dezember 2026 (Spieler):** Die Multiversum-Schiffe **haben Treibstoff, aber viel mehr Delta-v** als im Forschungs-Spiel (**etwa 5–10 km/s**), genug, um fast überall direkt hinzufliegen. Das **Mutterschiff hat unbegrenzt Treibstoff** und lädt sie immer wieder auf. Das ersetzt „kein Treibstoff“ weiter oben; es bleibt Flugphysik mit einem Haushalt, nur großzügig. **Zu prüfen:** Reicht 5–10 km/s für jedes erzeugte System (Landen auf schweren Körpern, Hohmann zu den fernen Riesen kostet im Standard-System 2,2–3,5 km/s)? Wo die Grenze liegt, braucht der Generator als Regel. (f4) Der Mutter-Sprung ersetzt die Reise zwischen Sternen; die Entfernung (1a) gilt dort nicht. (f5) **Kein Raumfahrtzentrum im Multiversum (Spieler, 13. Dezember 2026):** Man startet **am Mutterschiff im Weltraum**, in einer Bahn um den Stern eines fremden Systems; das Mutterschiff übernimmt die Rolle des Raumfahrtzentrums (Start, Aufladen, Rückkehr, Spielstand). Der Anfang ist dort also im Orbit, nicht auf einem Planeten; das Forschungs-Spiel beginnt am Boden mit dem Ballon. (f6) **Falke (Spieler, 13. Dezember 2026):** Er ist sehr fähig; wenn überhaupt, kommt er **spät** ins Spiel (nicht als Startfahrzeug); sein Platz ist offen, am ehesten im Multiversum. Damit ist (f2) teils beantwortet: Er ist kein Anfangsfahrzeug; im Forschungs-Spiel bleibt er Platzhalter für den Erkundungs-Test, bis der Schiffbau kommt. (g) **Das Mutterschiff kann sich bewegen, aber träge** (Spieler, 13. Dezember 2026): nie so schnell und wendig wie die kleinen Schiffe. **Prinzip „wenig, aber nicht keine Reibung“ (Spieler, 13. Dezember 2026; von mir noch auszuwerten, nicht entschieden):** Das Multiversum soll die unendliche Vielfalt zeigen, darum fallen die meisten Hindernisse weg; ein Rest bleibt, damit man Größe und Einzelheiten der Körper **spürt** (begrenztes Delta-v der kleinen Schiffe, träges Mutterschiff, Atmosphären, …). Sonst wäre man mit „Teleportieren“ schnell fertig. Der Spieler weiß nicht, ob das trägt oder nur Pfosten in den Weg stellt. **Meine Einschätzung (offen, zum Gegenlesen):** Es trägt, **wenn die Reibung Handlung ist, nicht Wartezeit.** Gut: Anflug mit dem kleinen Schiff, Abbremsen, Landen durch die Luft, die Entscheidung, das Mutterschiff umzusetzen. Schlecht: Aufladeschleifen, Warten auf ein träges Mutterschiff ohne Zeitraffer, feste Kosten, die in jedem System gleich sind. **Regeln zum Prüfen:** (1) Jede Reibung muss die Größe oder Eigenart eines Körpers sichtbar machen (Atmosphäre, Schwere, Abstand), nicht nur Zeit kosten. (2) Wartezeit läuft mit Zeitraffer (Z1). (3) Ein **Messwert**: Zeit vom Eintritt in ein System bis zur ersten Landung auf einem Körper nach Wahl; Zielwert zu setzen, vorläufig im Bereich von Minuten, nicht Stunden. (4) Auswahl vor Ort: ein Planet, der wegen Delta-v unerreichbar ist, soll das Mutterschiff bewusst umsetzen lassen (Entscheidung), nicht ausschließen. Erst mit einem Prototyp im erzeugten System ist die Frage zu beantworten. |
