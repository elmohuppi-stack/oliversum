# Stufe 5 – Astronaut zu Fuß

> Abgeschlossene Stufe (Protokoll). Beschreibt den Code im alten Maßstab; Weltaussagen sind überholt – es gilt [weltkarte.md](../weltkarte.md) und [weltenbau.md](../../weltenbau.md). Aktueller Stand des Codes: [plan.md](../plan-2026-12-26.md).

Stand: 7. Dezember 2026. Kurzer Plan und Stand für Stufe 5 aus [plan.md](../plan-2026-12-26.md), Abschnitt 10.

## Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Ich-Perspektive oder von außen? | **Beides.** X (sonst die Schiffskamera) wechselt zu Fuß zwischen 1. und 3. Person. Die Wahl wird gemerkt. |
| Wann aussteigen? | **Gelandet und im All** (ohne Luft). Nicht im Flug durch die Atmosphäre und nicht im Schweben. |
| Jetpack | **Eigener kleiner Vorrat**, 150 m/s. Beim Einsteigen wird er aus dem Schiffstank aufgefüllt (0,15 kg je m/s, voll also etwa 22 kg). |
| Verletzungen | **Erst einmal nicht.** Wasser, Lava und Sonne schicken ihn nur zurück ans Schiff. |

## Gebaut

- **Physik** (`src/astro/astronaut.ts`): Gehen auf der Kugel mit 4,5 m/s und Springen mit 4,5 m/s (gut 1 m hoch auf Grünhafen). Die Füße greifen höchstens mit dem 1,2-Fachen der örtlichen Schwerkraft. Auf einem winzigen Mond braucht er deshalb lange zum Anlaufen, und wer schneller als die Kreisbahngeschwindigkeit wird, hebt von selbst ab. Bis 60 m über Grund steht er aufrecht, darüber und im All schwebt er frei.
- **Jetpack:** 8 m/s² mit 150 m/s Vorrat. Shift und Strg schieben nach oben und unten. WASD schiebt nur im freien Schweben, in Bodennähe nur zusammen mit Shift oder Strg. Ein Sprung nach vorn kostet also nichts.
- **Wände:** Eine Stufe über 0,5 m hält ihn auf, z. B. die 0,9 m hohe Kante des Landeplatzes. Mit einem Sprung kommt er hinauf. In Bodennähe bleibt ihm in der Luft ein wenig Lenkung (15 % des Griffs, ohne Treibstoff). Das ist ein Zugeständnis ans Spiel, keine Physik. Frei schwebend gibt es sie nicht.
- **Kamera** (`src/view/foot-camera.ts`): In der 1. Person auf Augenhöhe (1,65 m). In der 3. Person 7 m hinter und über ihm, mit dem Rad zoombar, nie unter dem Boden oder dem Meer. Die Maus schaut (im Maus-Modus ohne Ziehen), die horizontale Bewegung dreht ihn. Im freien Schweben dreht die Maus den ganzen Körper.
- **Figur** (`src/view/astronaut-model.ts`): weißer Anzug, goldenes Visier, Jetpack mit Flamme. In der 1. Person ausgeblendet.
- **Ein- und Aussteigen:** Y auf einer deutschen Tastatur (Code `KeyZ`, frei belegbar). Gelandet stellt er sich 7 m neben das Schiff, an Land, notfalls auf die andere Seite. Im All schwebt er 5 m daneben mit der Geschwindigkeit des Schiffs. Einsteigen geht bis 9 m Abstand. Die Anzeige zeigt den Abstand zum Schiff und, wenn es nah genug ist, die Taste.
- **Mitlaufende Welt:** Zu Fuß ist der Astronaut der Bezugspunkt fürs Zeichnen, und der Wechsel des Einflussbereichs richtet sich nach ihm. Das Schiff wird ohne Steuerung weitergerechnet: Gelandet bleibt es stehen, im All fliegt es auf seiner Bahn. Autopilot und Ausrichten gibt es zu Fuß nicht. Zeitraffer bis 1000× gibt es wie beim Schiff: ruhig stehend (seit 0.6.30) und im All ohne Jetpack (seit 0.6.28); sonst Physik-Zeitraffer. Der Notruf setzt beide an den Landeplatz.
- **Anzeige:** Modus „Zu Fuß“, „In der Luft“, „Jetpack“ oder „Schwebt“, dazu ein Jetpack-Balken mit Δv. Höhe, Geschwindigkeit, Bahn und Navball zeigen den Astronauten.
- **Tastennamen:** Wo der Browser die Tastaturbelegung verrät (Chrome), zeigen Hinweise und Einstellungen die Buchstaben der eigenen Tastatur, also Y und Z vertauscht auf einer deutschen.

**Wo der Jetpack abhebt** (8 m/s² gegen die Schwerkraft bei „Groß“):

| Körper | Schwerkraft | Jetpack hebt ab? | Fluchtgeschwindigkeit |
|---|---|---|---|
| Grünhafen | 9,81 m/s² | nein, verlängert nur Sprünge | 226 m/s |
| Glutstein | 7,0 m/s² | knapp | 124 m/s |
| Dünenkamm | 6,0 m/s² | ja | 155 m/s |
| Frostkern | 4,0 m/s² | gut | 117 m/s |

Von keinem der vier Körper kommt er mit dem Jetpack allein weg. Das ändert sich mit den kleinen Monden aus Stufe 6.

## Teil 2: Physikkörper und mehrere Fahrzeuge (0.5.2)

Entscheidungen vom 7. Dezember 2026: Der Astronaut wird ein starrer Körper, der umfallen kann, wie ein Kerbal. Für mehrere Fahrzeuge kommt jetzt der Unterbau, die Inhalte später. Zusammenstöße rechnen eigene einfache Formen, eine Physik-Bibliothek erst mit Gelenken oder Andocken.

- **Starre Körper** (`src/physics/rigid.ts`): Stoß an einem Hebelarm, Kontakt zwischen zwei Körpern mit Rückprall und Reibung, Kugel gegen Quader. Schiff und Astronaut nutzen dieselben Bausteine.
- **Astronaut:** 100 kg mit Trägheit und drei Kontaktkugeln (Füße, Körper, Kopf). Er hat vier Haltungen: steht, in der Luft, liegt, steht auf.
  - **Stehen:** Die Beine halten ihn aufrecht, gehen und springen wie bisher.
  - **In der Luft** ist er ein freier Körper und behält seinen Drall. Der Jetpack hat kleine Drehdüsen (4 rad/s², Hebelarm 0,4 m). Sie richten ihn auf oder drehen ihn dorthin, wohin die Maus will, und kosten Vorrat. Ohne Vorrat taumelt er weiter.
  - **Umfallen:** bei einer Landung über 8 m/s, schräger als 34°, mit Drall, auf einem Hang über 46° (nach 0,3 s) oder wenn ein Schiff mit über 3 m/s in ihn fährt. Er rollt aus, bleibt 1 s liegen und steht in 0,7 s wieder auf. Einen zusätzlichen Kipp-Drall in Bewegungsrichtung (2,5–5,5 rad/s) bekommt er nur, wenn er im Stehen stolpert oder abrutscht. Nach einem Stoß (ein Schiff fährt in ihn, er prallt in der Luft gegen etwas) dreht ihn nur der Stoß selbst, als starrer Körper mit Hebelarm und Reibung (seit 0.6.19; vorher kam der Kipp-Drall obendrauf, und schon 0,5 m/s gegen den Falken drehten ihn mit 2,5 rad/s). In der Schwerelosigkeit, weit weg vom Boden, wirft ihn eine Berührung nicht um: Er bleibt frei und prallt nur ab.
  - Die Hangneigung zählt nur das natürliche Gelände. Plattform und Startbahn sind flach, ihre Kanten sind Stufen.
- **Falke als Körper:** für den Astronauten das Dreiecksmodell des Falken (seit 0.6.15, die Triebwerke drehen mit; vorher drei Quader für Rumpf, Flügel und Leitwerk, die bleiben für Schiff gegen Schiff). Der Astronaut stößt dagegen, kann auf Rücken und Flügeln stehen und gehen, auch wenn sich das Schiff bewegt. Unter dem gelandeten Falken geht er hindurch, die Beine sind 2,8 m hoch. Ein gelandetes, ruhendes Schiff gibt nicht nach.
- **Schiff gegen Schiff** (`src/ship/contacts.ts`): Die Rumpfpunkte des einen treffen die Quader des anderen. Es gibt Stöße mit Masse und Hebelarm, Schaden wie am Boden (ab 9 m/s), und ein ruhendes Schiff wird bei einem echten Stoß geweckt.
- **Mehrere Schiffe:** Jedes Schiff rechnet in seinem eigenen Bezugssystem, jeden Schritt voll, auch weit weg. Bei einer Handvoll ist das billig. Im Zeitraffer fliegen alle auf ihrer Bahn, gelandete bleiben stehen. Einsteigen geht ins nächste Schiff in Reichweite, so wechselt man auch das Schiff. Ein zerstörtes Schiff verschwindet. Ist es das eigene, wartet daheim ein neues. Seit 0.6.31 haben Schiffe eine Mannschaft, es kann mehrere Astronauten geben, und Ü und + wechseln zwischen allen Flugkörpern ([6-inhalt.md](6-inhalt.md), Zwischendurch 0.6.31).
- **Zum Ausprobieren:** Entwickler-Panel (F2) → „Weiteren Falken holen (Test)“ stellt einen zweiten Falken 25 m neben dich.
- **Triebwerke:** Nur Schwebe- und Haupttriebwerk atmen Luft. Rückwärts- und Seitenschub laufen über Steuerdüsen mit Rakete. Drehen kostet Treibstoff über den Hebelarm der Steuerdüsen (5 m): eine Nick-Bewegung mit Anhalten etwa 0,8 % des Tanks.

**Noch nicht:** Spielstände halten nur das geflogene Schiff fest, andere Schiffe und der Astronaut gehen beim Laden verloren. Wechseln ohne Aussteigen und Andocken kommen mit den Stationen.

## Teil 3: Triebwerke rundum und Steuerdüsen (0.5.3)

Entschieden am 7. Dezember 2026. Vorher standen die Gondeln nur zwischen „nach hinten“ und „nach unten“, und jeder andere Schub sprang auf „unten“. Das war das Glitchen.

- **Gondeln rundum:** Die beiden großen Triebwerke drehen sich um die Querachse des Schiffs, ganz herum, mit 180° pro Sekunde, immer den kürzeren Weg. Sie schieben vor (20 m/s²), zurück (20 m/s²), hoch und runter (22 m/s²) und atmen in der Luft. Schräg dazwischen liegt der Schub dazwischen.
- **Bis sie gedreht sind**, geben die Gondeln nur den Teil, der in ihre Richtung fällt. Den Rest übernehmen die Steuerdüsen mit höchstens 8 m/s² und Rakete. Rückwärts bremst also sofort schwach und nach einer Sekunde kräftig.
- **Ruhelage:** Im Flug ohne Schub drehen die Gondeln zurück nach vorn, in der Ganzkontrolle bleiben sie stehen. Im Schweben zeigen sie, wohin der Autopilot schiebt. Der Schub selbst wirkt dort sofort, sonst würde der Autopilot beim Umschalten absacken. Gelandet zeigen sie nach unten.
- **Steuerdüsen mit Flammen** (`src/ship/falke-model.ts`): je zwei an Nase und Heck seitlich und oben und unten (Gieren und Nicken), an jeder Flügelspitze oben und unten (Rollen), dazu Bremsdüsen an der Nase und Schubdüsen am Heck. Jede Düse brennt, wenn ihr Stoß oder ihr Drehmoment zum Gewollten passt. Sie laufen immer mit Rakete.
- Damit gilt „rückwärts immer Rakete“ von oben nicht mehr. Seitenschub und Drehen bleiben Rakete.

## Teil 4: Klappen und RCS-Schalter (0.5.4)

Wunsch vom 7. Dezember 2026: Klappen an Trag- und Steuerflügeln, die in der Luft ohne Treibstoff drehen. Die Steuerdüsen lassen sich mit einem Knopf neben dem Navball abschalten, bewusst ohne Taste.

- **Klappen:** Höhen- und Querruder an der Hinterkante der Deltaflügel, Klappen an den Entenflügeln vorn, Seitenruder an beiden Leitwerken. Sie bewegen sich sichtbar, sobald Luft da ist.
- **Stärke:** Die Klappen wirken mit dem Staudruck, also mit Luftdichte mal Geschwindigkeit zum Quadrat. Ein paar hundert Meter über Grünhafen ersetzen sie die Steuerdüsen ab etwa 80 m/s ganz, bei 50 m/s schaffen sie etwa 40 %, bei 30 m/s nur 15 %. Weiter oben braucht es mehr Fahrt. Im All tun sie nichts.
- **RCS an** (Standard): Die Klappen drehen zuerst und kostenlos. Die Steuerdüsen geben nur den Rest dazu und verbrauchen dafür Rakete. Schnell in der Luft kostet Drehen also nichts mehr.
- **RCS aus** (Knopf „RCS“ unter dem Navball, orange heißt aus): Alle kleinen Düsen schweigen, also auch Seitenschub, die Hilfe beim Schwenken der Gondeln und das Angleichen an ein Ziel. Im All dreht sich der Falke dann gar nicht, auch nicht für Autopilot und Ausrichten. Das gilt pro Schiff und wird gespeichert.
- **Schweben:** Hier halten die Triebwerke selbst die Lage, über Schubunterschied und Schwenken, mit Luftatmung. Das geht auch bei RCS aus, sonst könnte der Falke nicht schweben.
- **Leerer Tank:** Die Klappen steuern weiter, der Falke kann also gleiten.

## Teil 5: Außenflügel an den Gondeln, schnellere Drehung (0.5.5)

Wunsch vom 7. Dezember 2026, gegen das Glitchen der Gondeln durch den Flügel.

- **Zweigeteilte Flügel:** Der innere Flügel endet dort, wo die Gondeln anfangen (2,6 m von der Mitte). Die Außenflügel samt Spitze, Sensor und Querruder sitzen an den Gondeln und drehen sich mit ihnen. Gelandet und im Schweben stehen sie senkrecht, im Flug liegen sie flach. Die Höhenruder sitzen jetzt am inneren Flügel.
- **Drehzeit:** eine halbe Drehung in 0,5 s (vorher 1 s).
- **Auch im Schweben** gilt die Drehzeit. Die Gondeln geben nur den Schub in ihre Richtung, die Steuerdüsen den Rest. Beim Umschalten von Flug auf Schweben sackt der Falke deshalb kurz durch, mit RCS aus mehr.
- **Auftrieb und Luftwiderstand:** Die Außenflügel tragen etwa 35 % des Auftriebs. Stehen sie quer, fällt dieser Teil weg, und sie bremsen wie eine Wand. Die Gondeln im Flug hochzuschwenken ist also auch eine Luftbremse.
- **Form und Trägheit:** Rumpfpunkte und Kollisionsquader von Gondeln und Außenflügeln drehen sich mit, der Astronaut kann also auch auf den gedrehten Flügeln stehen. Die Trägheit ändert sich nur wenig (etwa 1 bis 2 %). Die Drehung läuft um die Querachse, der Abstand zu dieser Achse bleibt also gleich. Nur Sehnenlänge und Gondellänge wandern von der Gier- zur Rollachse.
- Die Roll-Düsen sitzen jetzt am Ende der inneren Flügel. Die Querruder rollen nur, solange die Außenflügel flach liegen.

## Nicht gebaut, bewusst

- **Spielstand zu Fuß.** Speichern hält nur das Schiff fest. Wer zu Fuß speichert, lädt im Schiff.
- **Flamme in Schubrichtung.** Sie zeigt immer nach unten.
- **Feinere Detailstufen fürs Gelände aus Augenhöhe.** Gras, Steine und Spuren kommen mit dem Inhalt in Stufe 6.

## Offen für den Spieler

- Soll der Jetpack auf Grünhafen abheben können (wie in Outer Wilds) oder nur auf leichteren Körpern (wie in KSP)? Im Moment gilt die KSP-Variante. Damit gehört der Heimatplanet dem Schiff, und die Monde gehören dem Astronauten.
