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
2. **Orte und Logbuch:** 3–5 Lockrufe je Körper, von Weitem sichtbar, Logbuch mit „gesehen“ und „besucht“.
3. **Wanderer**, der Komet mit Schweif.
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
