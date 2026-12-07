# Stufe 6 – Inhalt des Standard-Systems

Stand: 7. Dezember 2026. Kurzer Plan und Stand für Stufe 6 aus [plan.md](../plan.md), Abschnitt 10.

## Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Womit anfangen? | **Kiesel zuerst:** Monde in der Bahnmechanik, dann Kiesel als kleiner Kratermond um Grünhafen. Danach Orte und Logbuch. |
| Wie fühlt sich Kiesel zu Fuß an? | **Jetpack bis in die Umlaufbahn:** etwa 0,4 m/s². Ein Sprung geht gut 25 m hoch, mit etwa 15 m/s kreist man um den Mond, ab etwa 21 m/s fliegt man weg. |
| Tag und Nacht | **Echte Drehung wie in KSP:** Boden, Luft und gelandete Schiffe drehen mit, ein Start nach Osten spart Treibstoff. Kommt als eigener Teil spät in Stufe 6. |

## Teile, in dieser Reihenfolge

1. **Monde und Kiesel** (0.6.0): Einflussbereiche in drei Ebenen (Sonne → Planet → Mond), Vorhersage, Zeitraffer und Karte mit Monden, Kiesel als Kratermond.
2. ~~Orte und Logbuch~~: wandert hinter die Module (Stufe 7), davor ein kleiner Test mit einem Instrument. Konzept: [erkundung.md](erkundung.md).
3. **Wanderer**, der Komet mit Schweif (0.6.5).
4. **Asteroidengürtel**, dicht, mit Instancing.
5. **Gelände im Worker**, danach größere Außenplaneten und **Ringfels** mit Ringen.
6. **Tag und Nacht** mit echter Drehung.

## Teil 1: Monde und Kiesel

**Zahlen bei „Groß“:** Kiesel hat 550 m Radius und 0,4 m/s² am Boden. Er kreist in 15 km Abstand um Grünhafen, einmal in etwa 25 Minuten mit 64 m/s.

**Warum 15 km statt 6,5 km wie in plan.md:** Ein so leichter Mond zieht nur in einem kleinen Bereich stärker als sein Planet. Bei 6,5 km Abstand wäre dieser Einflussbereich kleiner als der Mond selbst. Bei 15 km reicht er bis etwa 1,2 km, also gut 650 m über den Boden, und liegt noch innerhalb des Einflussbereichs von Grünhafen (17 km). Eine tiefe Umlaufbahn für den Jetpack passt hinein. Den Mond zu treffen ist so knifflig wie Minmus in KSP.

### Gebaut (0.6.0)

- **Monde in der Bahnmechanik** (`src/systems/system.ts`, `src/orbit/frames.ts`): Jeder Körper hat einen Elternkörper. Ein Mond kreist um seinen Planeten und fährt mit ihm um die Sonne. Es gilt der tiefste Einflussbereich, in dem man ist: Mond vor Planet vor Sonne. Vorhersage und Zeitraffer prüfen in jedem Bezugssystem nur die Einflussbereiche, die man von dort treffen kann: eigener, Monde, Geschwister, Elternkörper.
- **Kiesel** (Kraterkörper): 550 m Radius, 0,4 m/s², Bahn in 15 km Abstand um Grünhafen, Einflussbereich 1,25 km. Er hat einen Leuchtmast an der Landestelle.
  - Gemessen im Browser: Ein Sprung geht 26,5 m hoch. Eine Kreisbahn 125 m über dem Boden hält mit 13,4 m/s, die Anzeige zeigt „Bahn um Kiesel“.
- **Karte:** Die Bahn des Monds zieht mit dem Planeten mit. Kiesel lässt sich als Ziel wählen.
- **Systemprüfung und Generator:** Ein Mond braucht einen Planeten als Elternkörper (keine Monde von Monden, keine Basis). Er muss über dessen Luft kreisen, und sein Einflussbereich muss in dem des Planeten liegen. Der Generator reicht Monde vorerst unverändert durch.
- Die vier Planeten sind unverändert, der Vergleich mit dem Schnappschuss bestätigt das.

**Aufgefallen, noch offen:**

- **Gehen auf Kiesel ist zäh.** Die Füße greifen mit dem 1,2-Fachen der Schwerkraft, also 0,48 m/s². Nach 2 s geht er erst 1 m/s, volle 4,5 m/s erreicht er nach etwa 9 s. Das ist physikalisch richtig (Reibung), fühlt sich aber träge an. Ein Mindestgriff wäre ein Zugeständnis ans Spiel.
- **Grünhafen und Dünenkamm überholen sich** regelmäßig, ihre Einflussbereiche überlappen dann. Liegt Kiesel gerade im Überlappungsbereich, kann man zwischen Kiesel und Dünenkamm wechseln, ohne über Grünhafen zu gehen. Das gab es zwischen Planeten schon vorher.

### Fix 0.6.1: alte Kopien des Standard-Systems

Beim Spieler lag eine eigene Kopie des Standard-Systems von vor Kiesel im Browser, die ebenfalls „Standard-System“ hieß. Das Menü zeigte „eigenes System ‚Standard-System‘“ mit „Zurück zum Standard-System“, und Kiesel fehlte. Jetzt gilt:

- Ein System, das genau dem Standard-System entspricht, wird nie als eigenes gespeichert, weder aus dem Panel noch aus einem Spielstand.
- Eine unveränderte ältere Kopie erkennt das Menü: „eine ältere Kopie des Standard-Systems, ohne Kiesel“, mit dem Knopf „Auf den neuen Stand wechseln“. Das hilft auch bei allem, was später dazukommt.

### Zwischendurch 0.6.2: Kamera

- **Maus vertikal umgedreht:** Maus runter heißt Kamera runter, Maus rechts heißt Kamera rechts. Das gilt für die Schiffskamera, die 3. Person zu Fuß und die Karte. Die 1. Person zu Fuß bleibt beim Üblichen: Maus runter heißt runterschauen.
- **Vier Kameras** mit X: festgebunden → mitgeführt → **Normalkamera** (die bisherige „freie“, waagerecht zum Horizont) → **Freikamera** (neu). Die Freikamera hat kein Oben und Unten, wie ein orientierungsloser Astronaut. Die Maus dreht sie um ihre eigenen Achsen, über jeden Pol hinweg, und sie behält ihre Lage im Raum, egal was Schiff und Planet tun.
- **0.6.3:** Die festgebundene Kamera bleibt, wo die Maus sie hinsetzt, relativ zum Schiff. Sie schwingt nicht mehr zurück und lässt sich rundum stellen, bis kurz vor senkrecht über oder unter das Schiff.

### Zwischendurch 0.6.4: Schubstufe und Tasten

Vorbereitung für das modulare Schiff, Entscheidungen in [plan.md](../plan.md) Abschnitt 5.

- **Schubstufe wie KSP** (`src/input/throttle.ts`): Im Flug verstellen Shift und Strg eine Stufe, die stehen bleibt (in 1 s von 0 auf 100 %). Y (deutsch: Z) setzt voll, N auf null. Durch null hindurch hält sie einmal an, erst ein neuer Druck geht rückwärts. Die Anzeige zeigt „Schub · Stufe 40 %“. Schweben, Landen und Ganzkontrolle setzen die Stufe auf null, ebenso Autopilot und Kurs halten beim Start.
- **Zeitraffer** nur mit Stufe null; eine laufende Stufe beendet ihn. Der Autopilot bricht nur ab, wenn man Schubtasten drückt, nicht wegen einer stehenden Stufe.
- **Gelandet im Flugmodus** (rollen) parkt das Schiff erst mit Stufe null.
- **Notruf** als Knopf SOS neben der Navball, mit Nachfrage (zweimal drücken), weil er den Flug verwirft. Notruf und Navball haben keine Taste mehr; wer sie noch auf N und C hatte, verliert sie beim Laden, sonst stieße N mit „Schub null“ zusammen.
- **Konfliktprüfung über alle Gruppen** (`clashes` in `src/input/bindings.ts`): Jede Aktion gilt in bestimmten Lagen (Schweben, Flug, Ganzkontrolle, zu Fuß). Rot wird eine Taste nur, wenn zwei Aktionen sie in derselben Lage brauchen; Shift darf also beim Schweben steigen und im Flug die Stufe heben. Entf macht eine Belegung frei. Ein Test prüft, dass die Standardtasten nie zusammenstoßen.
- **Noch nicht:** Ziffern 1–0 als Aktionsgruppen und die Alt-Ebene kommen mit den ersten Modulen.

## Teil 3: Wanderer (0.6.5)

### Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Bahn | **Wie im Plan:** echte Kepler-Ellipse mit Neigung. Dafür kann jetzt jeder Körper auf einer Ellipse kreisen. |
| Schwerkraft | **0,1 m/s², fast schwerelos**, wie echte Kometen. Ab knapp 8 m/s fliegt man weg. |
| Schweif | **Sichtbar, je nach Sonnennähe**, ohne Kräfte aufs Schiff. |

### Gebaut

- **Ellipsenbahnen** (`src/systems/kepler.ts`): Jeder Körper kann außer Bahnradius und Stellung auch Exzentrizität, Neigung, aufsteigenden Knoten und die Lage des sonnennächsten Punkts haben. Ohne diese Werte bleibt es der alte Kreis; die vier Planeten sind unverändert, der Vergleich mit dem Schnappschuss bestätigt das. Vorhersage, Zeitraffer, Karte und Prüfung rechnen mit den Ellipsen. Die Prüfung misst den kleinsten Abstand zweier Bahnen im Raum. Der Generator reicht Körper mit Ellipse oder Neigung vorerst unverändert durch, wie die Monde. Im Entwickler-Panel gibt es die vier neuen Werte als Regler.
- **Wanderer:** 300 m Radius, 0,1 m/s², Einflussbereich 820 m. Die Bahn führt von 23 km (nahe Glutstein) bis 113 km (hinter Frostkern), ist 20° geneigt und dauert 78 Minuten. Am sonnennächsten Punkt fliegt er 200 m/s, ganz draußen 40 m/s. Das Spiel beginnt 7 Minuten vor dem sonnennächsten Punkt, der Schweif wächst gerade.
  - **Lage der Bahn:** Der sonnennächste Punkt liegt auf dem Knoten. So bleibt die Bahn mindestens 14 km von der Bahn Grünhafens und 3 km von der Glutsteins entfernt. Den Einflussbereichen der großen Planeten (je gut 17 km) kann eine Bahn quer durchs System nicht ganz ausweichen. Ob es eine nahe Begegnung gibt, hängt wie bei echten Kometen davon ab, wann er vorbeikommt.
  - **Kern:** neuer Archetyp „Komet“, dunkel, unförmig, mit einer Taille wie eine Erdnuss, mit Senken, in denen helles Eis liegt.
  - **Schweif** (`src/world/comet.ts`): wacht ab 60 km Sonnenabstand auf und ist ab 26 km ganz wach. Er besteht aus einer Koma um den Kern, einem weißen Staubschweif (bis 9 km), der sich hinter der Bahn krümmt, einem geraden, bläulichen Ionenschweif (bis 13 km) und Gasfontänen auf der Sonnenseite. Ganz draußen ist er ein kahler, dunkler Brocken.
  - Im Browser gemessen: Landen, Aussteigen und Springen gehen; ein Sprung steigt nach 8 s noch, 34 m hoch. Von Grünhafen aus sieht man ihn mit Schweif neben der Sonne.

**Aufgefallen, noch offen:**

- Der Kern dreht sich nicht. Das kommt mit „Tag und Nacht“; dann blasen die Fontänen nur noch auf der jeweils hellen Seite.
