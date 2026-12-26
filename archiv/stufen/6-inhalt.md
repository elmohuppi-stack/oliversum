# Stufe 6 – Inhalt des Standard-Systems

> Abgeschlossene Stufe (Protokoll). Beschreibt den Code im alten Maßstab; Weltaussagen sind überholt – es gilt [weltkarte.md](../weltkarte.md) und [weltenbau.md](../../weltenbau.md). Aktueller Stand des Codes: [plan.md](../plan-2026-12-26.md).

Stand: 8. Dezember 2026. Kurzer Plan und Stand für Stufe 6 aus [plan.md](../plan-2026-12-26.md), Abschnitt 10.

## Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Womit anfangen? | **Kiesel zuerst:** Monde in der Bahnmechanik, dann Kiesel als kleiner Kratermond um Grünhafen. Danach Orte und Logbuch. |
| Wie fühlt sich Kiesel zu Fuß an? | **Jetpack bis in die Umlaufbahn:** zuerst 0,4 m/s², seit 0.6.17 0,7 m/s². Ein Sprung geht etwa 15 m hoch, mit etwa 20 m/s kreist man um den Mond, ab etwa 28 m/s fliegt man weg. |
| Tag und Nacht | **Echte Drehung wie in KSP:** Boden, Luft und gelandete Schiffe drehen mit, ein Start im Drehsinn spart Treibstoff. Vorgezogen und gebaut in 0.6.21, Grünhafen seit 0.6.23 rückwärts (siehe unten). |

## Teile, in dieser Reihenfolge

1. **Monde und Kiesel** (0.6.0): Einflussbereiche in drei Ebenen (Sonne → Planet → Mond), Vorhersage, Zeitraffer und Karte mit Monden, Kiesel als Kratermond.
2. ~~Orte und Logbuch~~: wandert hinter die Module (Stufe 7), davor ein kleiner Test mit einem Instrument. Konzept: [erkundung.md](../../stufen/erkundung.md).
3. **Wanderer**, der Komet mit Schweif (0.6.5).
   - Danach eingeschoben: **Planetenwerkstatt und Fernbild** (0.6.6).
4. **Asteroidengürtel**, dicht, mit Instancing.
5. ✅ **Gelände im Worker** (0.6.27), danach größere Außenplaneten und ✅ **Ringfels** mit Ringen und vier Monden (0.6.24). Gasplaneten später.
6. ✅ **Tag und Nacht** mit echter Drehung (vorgezogen, 0.6.21).
7. **Wunschliste vor dem Ende der Browserversion** (8. Dezember 2026): in dieser Reihenfolge: Fehler (✅ Achsneigung; Astronaut auf dem Falken, Astronaut auf der Karte und im Zeitraffer), Mobil, Weltraumcenter mit mehreren Flugkörpern, kleine Wünsche, Welt. Steht in [plan.md](../plan-2026-12-26.md#wunschliste), Abschnitt 10.

## Teil 1: Monde und Kiesel

**Zahlen bei „Groß“:** Kiesel hat 550 m Radius und 0,7 m/s² am Boden. Er kreist in 12 km Abstand um Grünhafen, einmal in etwa 18 Minuten mit 72 m/s. (Bis 0.6.16: 0,4 m/s² in 15 km. Weil die Planeten nach außen gewandert sind, rückte er näher; mit mehr Schwerkraft bleibt sein Einflussbereich bei 1,24 km.)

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

Vorbereitung für das modulare Schiff, Entscheidungen in [plan.md](../plan-2026-12-26.md) Abschnitt 5.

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
- **Wanderer:** 300 m Radius, 0,1 m/s², Einflussbereich 820 m. Die Bahn führt von 23 km (nahe Glutstein) bis 113 km (damals hinter Frostkern, seit 0.6.16 zwischen Dünenkamm und Frostkern), ist 20° geneigt (seit 0.6.16: 29°) und dauert 78 Minuten. Am sonnennächsten Punkt fliegt er 200 m/s, ganz draußen 40 m/s. Das Spiel beginnt 7 Minuten vor dem sonnennächsten Punkt, der Schweif wächst gerade.
  - **Lage der Bahn:** Der sonnennächste Punkt liegt auf dem Knoten. So bleibt die Bahn mindestens 14 km von der Bahn Grünhafens und 3 km von der Glutsteins entfernt. Den Einflussbereichen der großen Planeten (je gut 17 km) kann eine Bahn quer durchs System nicht ganz ausweichen. Ob es eine nahe Begegnung gibt, hängt wie bei echten Kometen davon ab, wann er vorbeikommt.
  - **Kern:** neuer Archetyp „Komet“, dunkel, unförmig, mit einer Taille wie eine Erdnuss, mit Senken, in denen helles Eis liegt.
  - **Schweif** (`src/world/comet.ts`): wacht ab 60 km Sonnenabstand auf und ist ab 26 km ganz wach. Er besteht aus einer Koma um den Kern, einem weißen Staubschweif (bis 9 km), der sich hinter der Bahn krümmt, einem geraden, bläulichen Ionenschweif (bis 13 km) und Gasfontänen auf der Sonnenseite. Ganz draußen ist er ein kahler, dunkler Brocken.
  - Im Browser gemessen: Landen, Aussteigen und Springen gehen; ein Sprung steigt nach 8 s noch, 34 m hoch. Von Grünhafen aus sieht man ihn mit Schweif neben der Sonne.

**Aufgefallen, noch offen:**

- Seit 0.6.21 dreht sich der Kern (in 17 min, 60° gekippt); die Fontänen sitzen fest auf ihm und blasen nur, solange ihr Fleck in der Sonne liegt. Schweife und Koma richten sich weiter nach der Sonne.

## Eingeschoben: Planetenwerkstatt und Fernbild (0.6.6)

### Anlass und Entscheidungen (7. Dezember 2026)

Der Spieler verglich Grünhafen aus der Umlaufbahn mit einem anderen Spiel: verwaschen, Berge als Klumpen. Er hatte sich schon zweimal über die Berge beschwert (über 50° unnatürlich, dann zu flach, dann „Bergketten statt einem riesigen Ding“). Sein Vorschlag: erst Werkzeuge bauen, dann gestalten.

| Frage | Entscheidung |
|---|---|
| Welcher Look? | **Natürlicher, nur schärfer als bisher.** Zuerst zählt der Blick aus der Umlaufbahn und von weit weg. |
| Editor für den Spieler | Später, nach dem **Mittelweg**: Regler, dazu einzelne Dinge setzen, nur im Standard-System. |
| Wo? | Vorerst **nur zum Entwickeln**, als Werkzeug für Claude. Für den Spieler und live später, ohne Eile. |

**Ursache, gemessen:** Zwei Dinge zusammen. (1) Aus der Ferne ist jede Würfelseite ein Netz aus 32 × 32 Zellen, bei Grünhafen 130 m groß, und Farbe gab es nur an den Ecken. (2) Farbe und Höhen selbst waren zu weich: Die Ketten waren ein über 1 km breites Band um die Nullstelle eines Rauschens, das dort, wo das Rauschen flach ist, zu Massiven anschwoll. 3 % des Landes waren steiler als 50°.

### Gebaut

- **Fernbild** (`src/world/bake.ts`, `bakePool.ts`, `bake.worker.ts`): Farbe und Oberflächenrichtung jedes Körpers werden in eine Würfeltextur gebacken, bei Grünhafen 1024² je Seite, gut 4 m je Bildpunkt. Das geschieht in mehreren Workern, für Grünhafen in 2–3 s, während das Spiel schon läuft. Aus der Ferne nimmt das Gelände Farbe, Licht und Schatten pro Bildpunkt daraus, nah wie bisher von den Ecken; der Übergang liegt bei Grünhafen bei 160–440 m Abstand. Das Meer bekommt eine Tiefe: hell an der Küste, dunkel draußen. Weit weg wird der Boden unter dem Meer bis knapp über die Oberfläche gehoben, damit die Küste dort liegt, wo das Fernbild sie hat, nicht wo eine grobe Zelle sie schneidet. Lava leuchtet auch aus der Ferne. Die gröbsten Geländestücke teilen sich früher, damit der Umriss rund bleibt.
- **Planetenwerkstatt** (`werkstatt.html`, `src/tools/werkstatt.ts`, nur im Entwicklungsserver): ein Körper allein, aus fünf festen Blicken (weit weg, Umlaufbahn, hoch, Tiefflug, Boden), mit allen Werten als Regler, Falschfarben für Höhe und Steilheit und Messwerten (`src/tools/relief.ts`: Landanteil, Höhen, Steilheit, Anteil über 30°, 45°, 50°). Alles lässt sich auch über die Adresse setzen. `node scripts/werkstatt.mjs bild.png "body=home&layer=slope&p.peaks=90"` fotografiert alle Blicke auf ein Blatt.
- **Neue Gebirge auf Grünhafen:** Ketten folgen den Nulllinien zweier langsamer Rauschen (das zweite Netz gibt Verzweigungen). Der Abstand zur Linie ist der Rauschwert geteilt durch seine Steigung, also ein echter Abstand in Metern; so behält eine Kette ihre Breite und schwillt nirgends zum Massiv an. Ein drittes Rauschen lässt Stücke auslaufen. Gipfel mit Graten sitzen auf dem Kamm, nicht auf den Flanken; feine Zacken und Rinnen machen die Hänge schroff, ohne sie steil zu machen. Neue Regler: Dichte, Anteil und Breite der Ketten, Zacken.
  - Gemessen: 99 % des Landes flacher als 47°, 0,5 % steiler als 50° (vorher 3 %), höchster Gipfel 254 m, 11 % steiler als 30°.
  - Versucht und verworfen: Ketten an Plattengrenzen wie auf der Erde. Bei vielen Platten sind die Grenzen kürzer als eine Kette breit, und jede Art, Ketten an den Ecken auslaufen zu lassen, schnitt Steilwände in die Flanken.
  - Ein Test hält die Regeln fest: kaum etwas über 50°, aber Gipfel über 200 m und genug schroffes Gelände.
- **Neue Farben auf Grünhafen:** Wald mit ausgefransten Rändern und Lichtungen, Wiesen in zwei Tönen, über der Baumgrenze Almwiesen, Fels auf steilen Hängen und weit oben, Schnee auf den Gipfeln (Schneegrenze jetzt 185 m), aber nicht auf Wänden über 45°, schmale Strände.
- **Landeplatz:** Weil das Gelände neu ist, sucht sich die Basis einen neuen Platz. Ein alter Spielstand mit gelandetem Schiff stellt es auf den neuen Boden; nichts beginnt mehr im Berg.
- Die anderen drei Planeten sind unverändert, der Vergleich mit dem Schnappschuss bestätigt das; nur Grünhafen wurde neu aufgenommen.

**Aufgefallen, noch offen:**

- Nah am Boden (unter etwa 400 m Abstand) gilt weiter die Eckpunktfarbe; dort sind die Berge weicher als aus der Ferne.
- Die anderen Körper haben das Fernbild, aber noch ihre alten Formen. Frostkern ist sehr klumpig.
- Grafikspeicher: Das Fernbild aller Körper belegt etwa 170 MB. Auf schwachen Geräten könnte das zu viel sein.

### Zwischendurch 0.6.7: Maus umkehren

Vier Schalter in den Einstellungen: Kamera waagerecht und senkrecht umkehren (gilt für jede Kamera und die Karte, ausgehend von deren üblicher Richtung), Knüppel senkrecht (gab es schon) und seitlich umkehren (rollen im Flug, drehen beim Schweben). Die Knüppel-Schalter erscheinen nur bei Maus und Tastatur.

### Zwischendurch 0.6.8: Physik-Zeitraffer und größere Navball

- Zeitraffer wie in KSP in zwei Arten, auf denselben Tasten (Komma, Punkt). Wo der Bahn-Zeitraffer nicht geht (Schub, Luft, nah am Boden, Schweben, Autopilot, zu Fuß), schaltet Punkt den Physik-Zeitraffer 2×, 3×, 4× ein: Die Physik rechnet dann mehr Schritte je Bild, Schub, Luft und Landen verhalten sich wie sonst, nur schneller. Geht der Bahn-Zeitraffer, führt Punkt nach 4× weiter zu 5×. Ein Treffer, Aussteigen, Laden oder Notruf schalten ihn aus.
- Die Navball ist 1,5-mal so groß (180 statt 120 Bildpunkte).
- Neben der Navball stehen jetzt die senkrechte Geschwindigkeit und, mit Ziel, Abstand zur Oberfläche, Geschwindigkeit relativ zum Ziel (→ nähert, ← entfernt) und die nächste Annäherung mit Zeit. Rechts oben sind diese Felder weg. Die Bahn wird dafür mit Ziel immer berechnet, fünfmal je Sekunde.

### Zwischendurch 0.6.9: Schiff im Zeitraffer unsichtbar

- Fehler behoben: Wechselte das Schiff im Bahn-Zeitraffer den Einflussbereich, blieb es an den alten Körper gebunden gezeichnet, also weit weg und unsichtbar. Speichern und Laden half, weil das den Bezug neu setzt.
- Die Zielangaben standen danach rechts neben der Navball, die senkrechte Geschwindigkeit links. Seit 0.6.18 sitzt beides im Navball-Pult (siehe unten).

### Zwischendurch 0.6.10: Nahansicht, erster Schritt (Gleiten und Detail)

Beschluss vom 8.12.: Nahansicht vor den Asteroiden. Stil erzeugt (Rauschen im Shader, keine Bilddateien). Zuerst Ploppen und verwaschene Flächen, kleine Formen in der Geometrie später.

- Werkstatt: Abstandsleiter 2 m, 20 m, 200 m, 2 km; Stufenfarben der Kacheln; Messwert „Ploppen ohne Gleiten“ in Bildpunkten (bei 1080p am Landeplatz etwa 7 px).
- Gleiten (Geomorphing): Eine neue Kachel beginnt in der Form und Farbe ihrer Elternkachel und gleitet mit dem Näherkommen in ihre eigene. Gemessen wird am Abstand zur Mitte der Elternkachel, also genau dort, wo das Teilen entschieden wird. Der Schatten rechnet das Gleiten nicht mit; aufgefallen ist dabei nichts.
- Detail pro Bildpunkt: Rauschen in neun Stufen von 24 m abwärts, jede blendet aus, bevor sie kleiner als einige Bildpunkte wird. Es macht die Farbe körnig (auf Gras auch trockene und sattere Flecken) und das Licht hügelig, stärker auf steilem Fels, nicht auf Wasser und nicht auf den Schürzen unter den Kachelrändern. Nur Aussehen, die Kollision kennt es nicht.
- Kosten: Das Rauschen kommt aus einer 64³-Textur (16 Bit). Wo ein Texturpunkt viele Bildpunkte deckt, mischt der Shader selbst, weil die Grafikkarte nur mit 8 Bit mischt und das als feine Schraffur im Licht zu sehen war. Im Test 60 fps bei einfacher Auflösung wie vorher.

### Zwischendurch 0.6.11: schärfere Ränder aus mittlerer Höhe

- Das Fernbild wird an einer mit Rauschen leicht verschobenen Stelle gelesen (bis 1,4 Texel). Weiche Übergänge zwischen Wald, Wiese, Fels und Schnee werden so zu ausgefransten Kanten.
- Dazu wird der Kontrast gegen eine unschärfere Stufe desselben Bildes angehoben (Unscharf-Maskieren, Stärke 0,7).
- Beides nur, wo ein Texel einige Bildpunkte deckt: Aus der Umlaufbahn bleibt das Fernbild wie gebacken.
- Das Fernbild übernimmt schon ab etwa 80 m (vorher 160 m), voll ab 200 m.
- Werkstatt: `&sharpen=0` zum Vergleich.
- Gewählt statt gebackener Stoffanteile, weil es für jeden Planetentyp ohne eigene Regeln geht. Bleibt der Unterschied zu klein, kommen die Stoffanteile doch noch.

Noch offen: Aus 100–300 m wirken Schneegrenzen weiter weich, weil die Farbregeln selbst dort sanft übergehen. Danach Streuung (Steine, Gras, Büsche) an den feinsten Kacheln, dann kleine Formen mit Kollision. Wolken als eigener Punkt im Plan: erst eine Schicht, Volumen vielleicht später und abschaltbar.

## Teil 4: Asteroidengürtel (gebaut in 0.6.12)

### Entscheidungen (7. Dezember 2026)

Brocken haben dieselbe Dichte wie Kiesel bis 0.6.16, die Schwerkraft wächst also mit dem Radius (0,4 m/s² × r / 550 m). Kiesel ist seit 0.6.17 dichter (0,7 m/s²), die Brocken bleiben so. Größen gelten als Radius bei Groß.

| Stufe | Radius | Schwerkraft | Karte und Vorhersage |
|---|---|---|---|
| groß | über 200 m | eigener Einflussbereich, 3–5 Körper mit Namen | wie Kiesel: auf der Karte, als Ziel wählbar, in der Vorhersage |
| mittel | 70–200 m | eigener Einflussbereich, **unsichtbar**: Drinnen wechselt das Bezugssystem (Landen, Gehen, Zeitraffer wie bei Kiesel), von außen sagt die Vorhersage nichts | erst auf der Karte, wenn man dort war |
| klein | unter 70 m | keine, nur Hindernisse | nein |

- **Ausreißer:** Wenige kleine Brocken sind besonders dicht und haben doch Schwerkraft (technisch die mittlere Stufe). Später ein Fund für „Schwerkraft und Bahnen“.
- **Lage:** außerhalb von Frostkern, etwa 100–110 km (seit 0.6.16: 183–193 km, weil die Planeten nach außen wanderten und sich ihre Einflussbereiche nicht mehr überlappen dürfen). Zwischen Dünenkamm und Frostkern überlappten deren Einflussbereiche damals, dort war kein freier Streifen. Wanderer kreuzte den Gürtel damals am fernsten Punkt.
- **Dicht** wie im Film, bewusst gegen die echte Leere.
### Gebaut (0.6.12, 8. Dezember 2026)

- **Große Brocken:** Knolle (380 m), Klotz (320 m), Schotter (260 m), Splitter (230 m), mit Namen, auf der Karte und als Ziel.
- **Mittlere Brocken:** zwölf zwischen 70 und 200 m und zwei dichte (48 und 41 m, zehnfache Dichte), „Brocken 1“ bis „Brocken 14“. Unsichtbar für Karte, Ziel und Vorhersage, bis man in ihren Einflussbereich fliegt; dann eine Meldung, ab da auf der Karte. Der Spielstand merkt sich, was entdeckt ist.
- **Lage:** fast kreisrunde, leicht geneigte Bahnen, nach außen gereiht, so dass sich keine zwei Bahnen näher kommen als die beiden Radien. Feste Zufallszahlen, also bei jedem Spiel gleich.
- **Kleine Brocken** (1,5–70 m) in `src/world/belt.ts`: Der Gürtel ist in Ringe geteilt, die als Ganzes mit der Kreisbahngeschwindigkeit ihrer Mitte umlaufen; jede Zelle eines Rings erzeugt ihre Brocken aus festen Zufallszahlen. Nur Zellen nahe der Kamera entstehen (kleine bis 1,8 km, große bis 11 km), gezeichnet mit Instancing. Rund um die großen und mittleren Brocken bleibt frei. Aus der Ferne zeigt ein Staubband, wo der Gürtel liegt.
- **Kollision mit kleinen Brocken** (Stand 0.6.19): Für den Falken ist ein Brocken eine bewegte Kugel in seiner mittleren Größe, die gegen das Dreiecksmodell des Falken stößt (vorher gegen seine rund 20 Rumpfpunkte, zwischen denen ein Brocken von 2–5 m einfach hindurchflog). Für den Astronauten hat jeder Brocken seine gezeichnete Form (dieselben Dreiecke, klumpig und gestreckt) und dreht sich wie gezeichnet; die Oberfläche eines großen Brockens bewegt sich dadurch mit bis zu 7 m/s. Rutscht etwas doch ins Innere, schiebt ein fester Kern (0,68 des Radius) es nach außen. Auf Brocken mit Dreiecken kann er stehen. Vorher (0.6.15) waren sie für ihn glatte Kugeln mit 0,92 des Radius ohne Drehung: bis zu 30 % neben der sichtbaren Form, und die sichtbare Drehung fehlte, daher wirkte es chaotisch.
- **Noch nicht:** Abbau. (Ringfels: 0.6.24, Teil 5.)

- Verworfen: beide Schwerkräfte zugleich ohne Vorhersage. Das hätte einen neuen Bodenkontakt gebraucht, Zeitraffer in der Nähe verhindert, und eine Bahn um den Brocken wäre nicht zu sehen gewesen.

## Zwischendurch 0.6.18: Navball-Pult, Karte wie vom All, Knoten mit Bestätigung, Kopernikus

Wünsche vom 8. Dezember 2026.

- **Navball-Pult:** Navball, Anzeigen und Knöpfe in einem dunklen Gehäuse, modern, aber wie eingebaut. Knöpfe mit Lämpchen, die eingedrückt bleiben, solange etwas an ist. Um die Kugel ein Metallring, Kurs und Bahngeschwindigkeit in vertieften Feldern.
  - Links der Kugel zwei Zeigerbögen nebeneinander (wie in KSP): außen die senkrechte Geschwindigkeit (Null in der Mitte, logarithmisch mit Strichen bei 1, 10, 100 und 1 000 m/s), innen der Schub (0 unten, voll oben). Rechts die gefühlte Beschleunigung, Skala bis 40 m/s² mit roter Zone ab 25, darunter die Zahl.
  - Die Beschleunigung ist die, die man spürt: Änderung der Geschwindigkeit minus Schwerkraft, im Bezug des aktuellen Körpers. Am Landeplatz von Grünhafen zeigt sie 8,6 m/s², weil der Platz 130 m hoch liegt (dort genau die Schwerkraft); im freien Fall 0; mit vollem Schub im Flug etwa 25. Im Bahn-Zeitraffer zeigt sie 0, beim Wechsel des Einflussbereichs oder zwischen Schiff und Astronaut wird ein Bild übersprungen.
  - Die senkrechte Geschwindigkeit als Zahl steht links oben im Pult, darunter die vier Knöpfe (Hinweise, Navball, SOS, RCS). Das Zielfeld erscheint nur mit Ziel, ganz links; das Pult wächst nach links, die Navball bleibt stehen.
- **Karte:** Die Körper zeigen ihr Fernbild (Farbe und Relief aus denselben Würfeltexturen wie das Gelände aus der Umlaufbahn), von der Sonne beleuchtet, mit Nachtseite, Atmosphärensaum und glühender Lava. Bis die Fernbilder gebacken sind, bleiben sie einfarbig.
- **Manöverknoten mit Bestätigung:** Ein Klick auf die Bahn zeigt an der Klickstelle einen kleinen Knopf „Manöverknoten erstellen“ (und ✕). Erst dessen Klick legt den Knoten an. Drehen oder Zoomen der Karte, ein Klick daneben oder das Verstreichen der Zeit verwirft das Angebot. Der Knopf bleibt an der Klickstelle stehen, statt mit der Bahn mitzuwandern, sonst ließe er sich bei schneller Bahn kaum treffen.
- **Kopernikus:** Die Größe „Test“ heißt jetzt „Kopernikus“ (Name noch nicht ganz fest) und ist der Standard: oben in der Liste, Voreinstellung für neue Spiele. Alte Einstellungen und Spielstände mit „Test“ werden beim Laden umgestellt. Im Code bleiben die Hilfsfunktionen (`standardData()` und Co.) ohne Angabe bei „Groß“, weil die Physik-Tests dort festgelegt sind.

## Zwischendurch 0.6.19: Brocken und Stöße

Meldungen vom 8. Dezember 2026: Der Falke prallt nicht an kleinen Brocken ab; der Astronaut verhält sich an ihnen chaotisch; nach einem sanften Stoß gegen den Falken dreht er sich zu schnell.

- **Falke und kleine Brocken:** Ursache waren die nur etwa 20 Rumpfpunkte auf 15 m Länge. Kugeln unter 150 m stoßen jetzt gegen das Dreiecksmodell des Falken. Ein Test lässt 2-m-Brocken von unten gegen alle Stellen des Schiffs fliegen: vorher flogen alle 12 getroffenen Stellen hindurch, jetzt keine.
- **Astronaut und kleine Brocken:** echte Form und Drehung statt glatter Kugel (siehe Teil 4 oben).
- **Drehung nach Stößen:** Jede Berührung in der Luft, die keine saubere Landung war, warf ihn um und gab pauschal 2,5 rad/s Kipp-Drall dazu, auch in der Schwerelosigkeit. Gemessen: 0,5 m/s seitlich gegen den Falken ergab 2,5 rad/s, und er wurde dabei sogar schneller (1,0 m/s danach). Jetzt: 0,48 rad/s und 0,32 m/s, von oben gar keine Drehung; 2 m/s ergeben 0,9 rad/s. Ein Schiff, das mit 3,5 m/s in den stehenden Astronauten fährt, dreht ihn mit höchstens 1,8 rad/s, mit 8 m/s mit 4,3 rad/s.


## Zwischendurch 0.6.20: Grünhafen mit 9,81 m/s², geneigte Bahnen

Entschieden am 8. Dezember 2026.

- **Grünhafen 9,81 m/s²** (vorher 9): Bei Kopernikus ist Grünhafen damit mit Erddichte genau eine Erde bei 1000-facher Gravitationskonstante. Folgen bei Kopernikus: Kreisbahn am Boden 250 m/s (vorher 239), Flucht 353 m/s (338), Einflussbereich 43,6 km (42,1), Flug zu Dünenkamm 598 m/s (583). Kiesels Einflussbereich schrumpft dadurch von 1,24 auf 1,2 km; er bleibt, wo er ist.
- **Geneigte Bahnen:** Glutstein 3,5°, Dünenkamm 1,5°, Frostkern 2,5° gegen Grünhafens Bahn, die Knotenlinien verteilt. Ein Ebenenwechsel am Knoten kostet bei Kopernikus etwa 17, 3 und 4 m/s. Die Bahnen liegen höchstens 2,7, 5,6 und 15,8 km neben der Ebene, weniger als die Einflussbereiche groß sind: Man trifft sie auch ohne Korrektur, aber nicht mehr genau. Dünenkamms Knotenlinie ist so gelegt, dass der Wanderer mehr Abstand hält als vorher (20,5 km statt etwa 19 km bei Groß).
- **Generator:** Er nahm jede geneigte Bahn für einen Kometen und ließ sie beim Verteilen aus; mit den geneigten Planeten stellte er neue Planeten mitten in Dünenkamms Einflussbereich. Jetzt gelten Bahnen erst ab e > 0,05 oder mehr als 8,6° Neigung als Sonderfall.
- Frage 12 (Drehsinn und Norden) ist mit 0.6.21 entschieden: Norden auf −y, siehe unten.

## Zwischendurch 0.6.21: Die Körper drehen sich

Entschieden am 8. Dezember 2026 (der Spieler: „Norden auf −y, Tageslänge 1 Stunde, eine Neigung von genau 22,5°“).

- **Tageslänge (seit 0.6.23 rückwärts):** Grünhafens Jahr dauert bei Kopernikus nur 59 min. In 0.6.21 war der Sonnentag eine Stunde lang (eine Drehung in 29,8 min nach Osten); Tag und Jahr fast gleich lang gefiel dem Spieler nicht. Jetzt dreht sich Grünhafen als **Anomalie** rückwärts, einmal in 30 min gegen die Sterne (in den Daten `turn`, bei Groß −1 152 s, wächst mit √Größe). Weil Drehung und Umlauf sich nun addieren, geht die Sonne alle 19,9 min auf, im Westen. Der Äquator zieht mit 22 m/s nach Westen, die Basis auf 14° Nord mit 21,5 m/s.
- **Achse:** die Bahnachse (Norden −y), genau 22,5° geneigt. Bis 0.6.25 so gelegt, dass die Basis auf 14° Nord lag; das war aber falsch gebaut (siehe 0.6.26 unten), seitdem liegt sie auf 7,6° Süd. Die Jahreszeiten sind kurz: ein Jahr ist eine knappe Stunde.
- **Die anderen** (Vorschlag, nachstimmbar): Glutstein Tag 2 h, dreht sich damit in 14,6 min, fast gebunden an die Sonne (sein Jahr: 17 min), 2°. Dünenkamm Tag 1,5 h (Drehung 60 min), 12°. Frostkern Tag 45 min (Drehung 40 min), 30°. Kiesel ist gebunden und zeigt Grünhafen immer dieselbe Seite. Der Wanderer dreht sich in 17 min, 60° gekippt. Brocken drehen sich nicht.
- **Physik:** Das Bezugssystem dreht sich nicht mit; die Bahnen bleiben Kepler-Bahnen. Der Boden steht im Körpersystem (zur Zeit 0 gleich den festen Richtungen). Nahe am Körper (bis zur Luftoberkante oder 1,5 Radien) rechnen Schiff und Astronaut jeden Schritt im mitdrehenden System, mit Coriolis- und Fliehkraft, und drehen danach mit der Stellung am Ende des Schritts zurück; gelandet und schwebend immer. So gelten Landen, Schlafen, Schweben, Bremsen, Räder und Luft unverändert über dem Boden. Ein Wurf über Frostkern folgt mit und ohne Drehung derselben Bahn (Test, ohne die Scheinkräfte wären es 2,9 m daneben).
- **Gelandete Schiffe** ziehen mit dem Boden mit, auch im Zeitraffer und beim Sprung in der Zeit. Ihre echte Geschwindigkeit ist die des Bodens (22 m/s): Wer aussteigt oder abhebt, hat sie mit. Auf Grünhafen zeigt sie nach Westen, gegen alle Bahnen: Eine Umlaufbahn kostet dort etwa 44 m/s mehr als auf einem Planeten, der sich wie die Erde dreht.
- **Anzeigen:** Navball und Geschwindigkeit oben rechts zeigen nahe am Körper „Boden“ (Tempo über dem Boden), weiter draußen „Bahn“. Norden der Navball ist die Achse. „Kurs halten“ hält das Tempo durch die Luft und dreht seinen Kurs mit dem Boden. Die freie Kamera („normal“) dreht ihre Bezugsrichtung mit.
- **Bild:** Gelände, Bäume, Basis und Meer drehen als Gruppe; die Karte dreht die Kugeln mit, ihr Relief wird mit der Sonne im Körpersystem beleuchtet. Tag und Nacht entstehen von selbst.
- **Spielstände:** Version 3. Ältere Stände kommen aus einer Welt ohne Drehung; sie werden beim Laden mit der Stellung des Körpers gedreht, ein gelandetes Schiff steht danach auf demselben Fleck.
- **Generator (0.6.22):** Monde gebunden; Planeten mit einem Tag von 30 min bis 3 h bei Kopernikus (gleich verteilt im Verhältnis), jeder siebte rückwärts, die Achse meist bis 30° geneigt (kleine Neigungen häufiger), jeder zehnte liegt auf der Seite (60–98°), Richtung der Neigung zufällig. Eigenes Schloss „Drehung“ und Regler im Entwickler-Panel.
- **Norden** bleibt bei einem rückwärts drehenden Körper auf der Seite des Bahnpols (wie bei der Venus), der Boden zieht dann nach Westen der Navball.
- **Offen:** Kiesel bei Schiffen in seiner Nähe prüfen; ob 22 m/s am Äquator beim Landen stören (Landeplatz trifft man jetzt „im Flug“).

## Teil 5: Ringfels mit Ringen und Monden (0.6.24)

Wunsch vom 8. Dezember 2026: „Ringfels mit Ringen, ein paar Monde, Schäferhundmonde? Und Gasplaneten?“ Entschieden mit dem Spieler: **felsig jetzt, Gas später**; die Ringe **aus Brocken, fliegbar**; Monde: **Schäferhundmonde, ein Lückenmond und ein großer Mond**, wie bei Saturn klein bis auf einen großen weit draußen. Ob der große eher wie Titan oder wie Enceladus wird, sollte eine Überraschung sein: **Titan** (Dämmer).

Werte bei Kopernikus (in den Daten bei Groß, alles ÷ 2,44):

| Körper | Radius | Bahn | Schwerkraft | Einfluss bis | Besonderheit |
|---|---|---|---|---|---|
| Ringfels | 5 860 m | 732 km um die Sonne, außerhalb des Gürtels | 5 m/s² | 223 km | Hochland, keine Luft, Landestation mit Tank auf 8° Nord; Tag 40 min, Achse 20° geneigt; Kreisbahn 171 m/s, Flucht 242 m/s, Flug von Grünhafen 602 m/s in 4,1 h |
| Hüter | 293 m | 8,25 km um Ringfels (6 min) | 4 m/s² | 0,7 km | Schäferhund am Innenrand, länglich |
| Nuss | 220 m | 11,1 km (9,4 min) | 2,5 m/s² | 0,6 km | in der Lücke, rund |
| Treiber | 366 m | 14,05 km (13,3 min) | 2 m/s² | 1,1 km | Schäferhund am Außenrand, metallisch |
| Dämmer | 1 710 m | 146 km (7,5 h) | 1,4 m/s² | 32,9 km | Titan: Dunstluft bis 2,7 km, zweieinhalbmal so zäh wie auf Grünhafen; Tholinstaub, Dünen, Methanseen (17 %) |

- **Ringe:** 8,5–13,7 km vom Mittelpunkt (2,7–7,8 km über dem Boden), Lücke bei 10,7–11,5 km, etwa ±50 m dick, in Ringfels' Äquator. Die Monde kreisen in derselben Ebene, im Drehsinn des Planeten. Vom Landeplatz aus steht der Ringbogen mit Lücke am Himmel.
- **Ein Code für Gürtel und Ringe** (`src/world/belt.ts`): Ein Feld aus Brocken um einen Mittelpunkt (die Sonne oder einen Planeten), in einer Ebene, mit Lücken und weichen Rändern, die Dichte in Bändern. Die Ringe haben kleinere Brocken (0,6–22 m, dichter als der Gürtel). Jedes Band läuft als Ganzes um, mit dem Tempo seiner Mitte: ein Brocken am Rand eines Bandes weicht bis zu 6 % von seiner Kreisbahn ab, dafür verschieben sich Nachbarn nie gegeneinander. Um die Monde herum bleibt frei.
- **Ringscheibe** (`src/world/ring.ts`): Aus der Ferne zeigt eine Scheibe dieselbe Dichte wie die Brocken, mit dem Schatten des Planeten, beidseitig beleuchtet. In der Nähe blendet sie aus (ab 1 km bei Kopernikus), dort sieht man die einzelnen Brocken. Auch die Karte zeigt die Ringe.
- **Hochland** (neuer Typ `hochland`): Hochebenen auf wenigen Stufen, steile, dunkel geschichtete Abbrüche, Gräben. Geprüft in der Planetenwerkstatt: Abbrüche 0,12 breit (vorher 0,1) senkt den Anteil über 50° von 2,5 auf 1,7 %, ohne dass es anders aussieht. Noch nicht im Generator.
- **Kleine, dichte Monde:** So nah am Planeten halten kleine Körper nur, was sie berühren. Damit ihr Einflussbereich mindestens ihre eigene Größe misst (die Prüfung verlangt das), sind sie sehr dicht. Ihre Unebenheit ist klein (3 m), sonst wäre auf so kleinen Körpern bis zu 23 % der Fläche steiler als 50°.
- **Dämmer:** Eismond mit dem neuen Regler „Tholin-Schicht“: orangebrauner Staub aus dem Dunst, dunkle Dünen in den Senken. Unter einer dicken Schicht wachsen keine Eisnadeln. Methan ist eine eigene Flüssigkeit, dunkelbraun mit Glanz.
- **Prüfung:** Der Sicherheitsabstand eines Mondes über dem Gelände seines Planeten (100 m) schrumpft jetzt mit der Größe, sonst passten die Schäferhunde bei „ein kleines bisschen kleiner“ (×0,025) nicht.
- **Tests:** Monde in der Äquatorebene, Brocken flach im Ring und mit Kreisbahntempo, Lücke leer, kein Brocken am Hüter.
- **Offen:** Schatten der Ringe auf Ringfels; Hochland im Generator; Ringe im Generator; Gasplaneten als eigener Körper später; Abbau.

## Zwischendurch 0.6.26: Die Oberfläche liegt auf der Achse

Gemeldet am 8. Dezember 2026: „Die Neigung sieht aus, als würde der Planet taumeln, als ob der Nordpol der Erde in Kanada wäre.“

- **Ursache:** In 0.6.21 war das Körpersystem zur Zeit 0 gleich dem festen System. Die Oberfläche hat ihre Pole aber auf ±y (Eiskappen, Klima), und die Achse war gegen −y geneigt. So drehte sich das Land um einen Punkt neben der Eiskappe.
- **Jetzt:** Das Körpersystem ist zur Zeit 0 um die Kippung gedreht, die −y auf die Achse legt; danach dreht es sich um die Achse. Die Pole der Oberfläche sind die Drehpole, bei jedem drehenden Körper.
- **Die Landschaft bleibt:** Der Landeplatz wird wie vorher gewählt (mit der Sonnenrichtung zur Zeit 0 im Körpersystem); Basis, Startbahn und Gelände liegen auf demselben Fleck Land. Nur der ganze Planet liegt anders im Raum. Die Basis liegt dadurch auf 7,6° Süd statt 14° Nord; beim Start geht die Sonne dort gerade auf (13°, eine Minute später 30°).
- **Scheinkräfte:** Im Körpersystem liegt ω jetzt auf −y. Der Code nahm ω aus dem festen System, das fiel bisher nicht auf, weil die Achse in beiden gleich lag. Der Autopilot-Test fand es (Ankunft mit 5 statt 2 m/s); danach wieder genau die alten Werte.
- **Spielstände Version 4:** Ein Stand der Version 3 wird mit der alten Stellung ins Körpersystem und mit der neuen zurück gedreht; ein gelandetes Schiff steht danach auf demselben Fleck (Test).
- **Tests:** Der Pol der Oberfläche ist zu jeder Zeit die Achse; Spielstand der Version 3; der Wurf über Frostkern (jetzt aus 1 500 m Höhe, damit der Vergleich ohne Drehung den Boden nicht berührt).

## Zwischendurch 0.6.27: Boden nah, Laden und Nachladen

Gewünscht am 8. Dezember 2026: „dass der Boden in Nähe gut aussieht, das Laden gut optimiert ist und dann auch gut nach lädt.“ Erst gemessen (Abstieg 15 km → 150 m in 15 s, Tiefflug 120 m mit 250 m/s, Profil des Hauptfadens, später eine Spur von Chrome), dann Ursache für Ursache:

- **Kacheln in Workern** (`chunkData.ts` rein und ohne Szene, `terrain.worker.ts`, `terrainPool.ts`): 2–4 Worker für alle Körper, die nächste Kachel zuerst, verworfene werden übersprungen, höchstens 12 je Körper in Arbeit. Im Tiefflug fehlen nach 1 s nur noch 8–20 Kacheln statt dauernd 7–40 (vorher anfangs 187). Ein Test prüft, dass eine Kachel aus den Systemdaten (wie im Worker) Bit für Bit der aus dem Spiel gleicht.
- **Start:** Der Boden am Startplatz entsteht in den Workern (0,55 s statt 1,4 s), die anderen Körper kommen in den ersten Bildern nach; das Backen der Fernbilder wartet, bis der Boden steht. Spielbereit nach 1,9 statt 3,0 s.
- **Hänger beim Fliegen,** gefunden mit der Spur: ein Fernbild ging erst beim ersten Zeichnen auf die Grafikkarte, 24 MB auf einmal (jetzt beim Eintreffen, 1 MB je Bild, `cubeUpload.ts`); eine WebGL-Abfrage wartete 0,2 s auf die Grafikkarte; ein Shader wurde erst mitten im Abstieg übersetzt (jetzt alles beim Laden einmal gezeichnet); die Felder schickten 0,9 MB je Bild hinauf; der Speicher der Fernbilder kodierte auf der Grafikkarte; der Kometenschweif rechnete auch weit weg jedes Bild. Übrig: drei Hänger von 60–106 ms im Abstieg (Warten auf die Grafikkarte), vorher 147 und 224 ms, im Tiefflug keiner über 46 ms.
- **Boden nah schärfer:** Rauschtextur und Fernbild anisotrop gefiltert, das Detail blendet nach der kurzen Seite des Bildpunkts aus. In der Werkstatt bei 2 m und 20 m Höhe deutlich mehr Struktur bis in 50 m Abstand, vorher verwaschen.
- **Offen:** Streuung (Gras, Steine, Büsche als Instanzen) an den feinsten Kacheln ist der nächste Schritt für den Boden nah ([plan.md, Abschnitt 6](../plan-2026-12-26.md#oberflaechen)). Der Wald erscheint unter 1 800 m · k über dem Meer auf einmal; das kostet im ersten Bild etwa 0,1 s auf der Grafikkarte.

## Zwischendurch 0.6.28: Astronauten-Fehler

Teil A der Wunschliste ([plan.md](../plan-2026-12-26.md#wunschliste)):

- **Aufstehen auf dem, worauf er liegt:** Das Aufstehen sucht unter dem Schwerpunkt und unter jeder Kugel, die gerade aufliegt (Boden oder Schiff), und nimmt die höchste Stelle, die trägt und nicht zu steil ist. Findet es keine, schiebt es ihn mit 1 m/s von dem Schiff weg, auf dem er liegt, und er rutscht über die Kante. `rise.test.ts` wirft ihn 24-mal auf den Rücken des Falken; mit dem alten Code fiel er in einem Fall 2,7 m tief auf den Boden.
- **Karte:** Die Karte nimmt Flugkörper als Liste (`MapCraft`): den, dem sie folgt, und die anderen. Der Astronaut hat ein rundes grünes Zeichen, die anderen sind blasser. Vorhersage und Ap/Pe gelten für den, dem sie folgt; am Boden zeigt sie keine Bahn.
- **Bahn-Zeitraffer im All:** Schwebt der Astronaut (Haltung „in der Luft“, über 60 m), läuft er auf der Bahn wie das Schiff, bis 1000×; mit dem Astronauten draußen ziehen alle Schiffe auf ihren eigenen Bahnen. Manöverknoten bremsen ihn nicht. Jetpack schaltet aus.
- **0.6.29:** Der Infokasten der Karte stand fest 160 px über dem Rand und überdeckte das Panel unten links, sobald es höher wurde (Jetpack-Leiste, umbrochene Statuszeile). Ein `ResizeObserver` auf das Panel setzt ihn jetzt 10 px darüber; kein Messen in jedem Bild.

## Zwischendurch 0.6.30: Astronaut im Stand mit Bahn-Zeitraffer

Gewünscht am 8. Dezember 2026: steht der Astronaut stabil, soll der Zeitraffer bis 1000× gehen wie beim gelandeten Falken; allgemein soll er fast wie ein anderer Flugkörper gelten.

- **Ruhig stehen** (`atRest`): im Stand, eine halbe Sekunde ohne Eingabe und mit weniger als 5 cm/s gegenüber dem, worauf er steht. Der Astronaut merkt sich, worauf er steht (`standsOn`: der Zustand des Schiffs, oder null für den Boden).
- **Zeitraffer:** Ruhig auf dem Boden oder auf einem gelandeten Schiff geht er bis 1000×. Er dreht dabei mit dem Boden mit wie ein gelandetes Schiff (`carry`), auch seine Blickrichtung. Auf einem Schiff im Flug oder einem Brocken gibt es nur Physik-Zeitraffer. Im Spiel geprüft: 50 Minuten bei 1000×, fast zwei Drehungen von Grünhafen, Abstand zum Falken blieb auf den Zentimeter gleich, auf dem Boden wie auf dem Rücken.
- **Was noch fehlt,** damit er ganz wie ein Flugkörper gilt (Spielstände, Ziel, Manöverknoten), gehört zu Teil C der Wunschliste ([plan.md](../plan-2026-12-26.md#wunschliste)).

## Zwischendurch 0.6.31: Mannschaft und mehrere Flugkörper (Wunschliste C, Teil 1)

Entschieden am 8. Dezember 2026: Mannschaft wie in KSP, Weltraumcenter als Bildschirm ([plan.md](../plan-2026-12-26.md#wunschliste), Teil C).

- **Datenmodell:** `ShipSpec` hat `seats` und `needsPilot` (Falke: 2, ja). Jedes Schiff (`Craft`) hat `crew` (Name und Jetpack-Vorrat je Astronaut) und seine Manöverknoten, solange ein anderer gesteuert wird. Astronauten draußen sind `Walker` (Zustand, Bezugskörper, Name, eigenes Modell). Gesteuert wird ein Schiff (`cur`) oder ein Astronaut (`me`); `astro` ist der Zustand des gesteuerten Astronauten wie bisher.
- **Unbeaufsichtigte Astronauten** rechnen jeden Schritt mit leerer Eingabe in ihrem eigenen Bezugssystem, mit den Schiffen in der Nähe als Untergrund; im Zeitraffer drehen sie stehend mit dem Boden oder ziehen ihre Bahn. Geprüft: 40 Minuten bei 1000×, Juri stand danach auf den Zentimeter am selben Fleck.
- **Wechseln** mit Ü und + (Schiffe, dann Astronauten draußen). Ein Schiff ohne Pilot liegt oder fliegt, wie es ist; Autopilot und Notruf gehen dort nicht.
- **Spielstände Version 5:** `crew`, `shipName`, `shipBody` (wenn das Schiff in einem anderen Bezugssystem ist als der Gesteuerte), `others`, `walkers`, `ctrl`. Ältere Spielstände: ein Falke mit Juri. Geprüft im Spiel: gespeichert mit Juri draußen, weitergegangen, geladen: Juri steht wieder am selben Fleck; ein Spielstand Version 4 lädt mit Juri an Bord.
- **Nebenbei gefunden:** Ein gelandetes Schiff rutschte nach dem Laden mit 17 m/s über den Boden, weil seine Geschwindigkeit auf null gesetzt wurde statt auf die des drehenden Bodens (seit 0.6.21). Behoben.
- **Karte:** die erste Zeile der Liste trägt den Namen dessen, dem die Karte folgt; die anderen Flugkörper erscheinen blasser, Astronauten mit rundem Zeichen.

## Zwischendurch 0.6.32: Vermisste wie in KSP, Flugkörper und Stationen als Ziel (Wunschliste C, Teil 2)

- **Vermisste:** Ein zerstörtes Schiff, ob gesteuert oder nicht, hinterlässt seine Mannschaft als vermisst (`missing`, mit Rückkehrzeit). Mit der Einstellung „Vermisste kehren zurück“ (Standard an) sind sie nach 6 Stunden Spielzeit wieder in der Basis (`base`), sonst nie. Die Basis beginnt mit Valentina, Sigmund und Sally; der neue Falke nach einem Absturz nimmt den ersten von dort, bei leerer Basis wird jemand angeworben. Beides steht im Spielstand (Version 5, ältere: alle, die nicht draußen sind, in der Basis). Geprüft im Spiel: Absturz mit Juri, Valentina fliegt den neuen Falken, 6 Stunden später ist Juri zurück.
- **Ziele** (`orbit/target.ts`): `Target` mit Name, Lage und Tempo jetzt, Radius, Abstand für den Halt im Zeitraffer und `at(Zeit)` für die Vorhersage. `bodyTarget`, `stationTarget` (der Landeplatz dreht mit dem Körper), `craftTarget` (ruhend mit dem Boden, fliegend auf der Kepler-Bahn um seinen Körper). Vorhersage und Manöverplan nehmen alles, was `at` hat. Im Spielstand steht das Ziel als Kennung: Körper-Id, `station:`, `ship:`, `walker:`. Ein Ziel, das verschwindet (zerstört, eingestiegen), wird aufgehoben; wer zu seinem Ziel wechselt, hat keins mehr.
- **Nächste Annäherung:** Solange der Abstand am Anfang nur wächst, zählt der Anfang nicht. Test: Ein Astronaut stößt sich auf der Bahn mit 3 m/s nach außen ab; die Annäherung kommt nach einer Umlaufzeit (10:30 Minuten auf 2,5 Radien), vorher stand dort „jetzt, entfernt sich“.
- **Karte:** oben der Gefolgte, dann die anderen Flugkörper (grün) und die Stationen (gelb), dann Sonne und Körper; die Liste scrollt, wenn sie zu lang wird. Ein Flugkörper als Ziel ist violett; eine Station als Ziel bekommt ein Zeichen, wo sie ist. Die Marken der Annäherung stehen bei einem Flugkörper oder einer Station relativ zu deren Körper (vorher lagen sie dort, wo der Körper bis dahin auf seiner Sonnenbahn hinwandert, weit weg).


## Zwischendurch 0.6.33: Weltraumcenter (Wunschliste C, Teil 3)

- **Weltraumcenter** (`ui/center.ts`): ein Bildschirm im Menü, Knopf im Start- und im Pausenmenü. Neues Schiff mit Fahrzeug (nur der Falke, 2 Sitze), Startplatz (Landeplatz oder Startbahn) und Mannschaft aus der Basis; der Erste dort ist vorgewählt, „Anwerben“ gibt es, solange die Basis weniger Leute hat, als Sitze da sind. Neue Schiffe heißen Falke, Falke 2, … Darunter alle Flugkörper mit Ort und Mannschaft, mit „Hinwechseln“ (beim Gesteuerten „Weiterfliegen“) und „Bergen“, dann Basis und Vermisste mit Rückkehrzeit. Während ein zerstörtes Schiff noch brennt, geht dort nichts.
- **Bergen wie in KSP** (Frage 21): gelandet auf Grünhafen oder dort stehend; die Mannschaft (oder der Astronaut) geht in die Basis, das Schiff ist weg. Beim Start wird geborgen, was in 40 m um den Startplatz steht, beim Notruf, was auf dem Landeplatz steht. Das letzte Schiff ließ sich nicht von Hand bergen (aufgehoben in 0.6.34).
- **Im Code:** Wechseln zu einem Flugkörper ist jetzt eine Funktion (`take`), die Ü/+, das Weltraumcenter und das Bergen nutzen; `setCur` nimmt die Manöverknoten mit. Die Startbahn-Lage (`onRunway`) teilt sich das Weltraumcenter mit dem Testhaken `toRunway`. Testhaken `center()` gibt die Schnittstelle des Weltraumcenters.
- **Geprüft im Spiel:** Start auf der Startbahn mit Valentina und Sigmund, dann auf dem Landeplatz mit Sally und einem Angeworbenen (Alexander): der alte Falke mit Juri wird geborgen, Juri ist in der Basis. Falke 2 auf der Startbahn geborgen, das letzte Schiff nicht. Juri steigt aus und steht; ein Notruf von Falke 2 birgt den Falken und Juri auf dem Landeplatz.
- **Weg 2 für die Luft** (Frage 20) und Bergen (Frage 21) entschieden; offen ist, ob ein neues Spiel im Weltraumcenter beginnt (Frage 22). Heute beginnt es wie bisher direkt auf dem Landeplatz.

## Zwischendurch 0.6.34: Ohne Pflichtschiff, Start im Weltraumcenter, Menü nach einem Verlust

- **Kein Pflichtschiff:** `cur` (das geflogene oder zuletzt geflogene Schiff) darf fehlen. Die Grenze in 0.6.33 („das letzte Schiff bleibt“) war ein Überbleibsel des Codes, kein Spielgrund. Ohne Schiff kann ein Astronaut draußen sein; ist gar nichts gesteuert, geht „Weiter“ ins Weltraumcenter. `addCraft` baut ein Schiff ins Spiel (das zu Beginn gebaute Modell, dessen Shader schon übersetzt sind, für das erste), `launchCraft` startet eins auf einem Startplatz.
- **Neues Spiel im Weltraumcenter** (Frage 22): kein Schiff, Juri, Valentina, Sigmund und Sally in der Basis. Mit `?autostart` (Tests, Messung) steht gleich der Falke mit Juri auf dem Landeplatz.
- **Nach einem Verlust** ein Menü mit drei Knöpfen: neue Runde mit dem Falken, zum nächsten steuerbaren Flugkörper, zum Weltraumcenter. Verluste: Notruf (birgt Schiff und Mannschaft oder den Astronauten), zerstörtes Schiff (nach dem Feuer), ein Astronaut, der ohne Schiff ins Wasser, in die Lava oder an die Sonne gerät. Die neue Runde startet dort, wo das alte Schiff startete, mit dessen Mannschaft aus der Basis; sonst der Nächste dort oder jemand Neues. Einstellung „Nach Notruf oder Absturz gleich neu starten“ (aus) überspringt das Menü. Esc im Menü führt ins Weltraumcenter.
- **Zerstört, während der Astronaut draußen ist:** kein neuer Falke mehr auf dem Landeplatz, er ist dann ohne Schiff. Ein unbeaufsichtigter Astronaut, der verloren geht, kommt ohne Schiff in die Basis.
- **Spielstände Version 6:** `noShip` für „kein Schiff“ (das gespeicherte Schiff ist dann nur ein Platzhalter). Nach dem Bergen im Weltraumcenter wird gleich automatisch gespeichert.
- **Geprüft im Spiel:** neues Spiel bis zum Start; Notruf, Menü, neue Runde; Absturz mit einem zweiten Schiff draußen, „Zu Falke 2 (Valentina)“; das Gesteuerte geborgen, „Weiter“ führt ins Weltraumcenter; Neuladen und Fortsetzen; Automatik beim Notruf; zu Fuß ohne Schiff, Notruf zu Fuß.

## Zwischendurch 0.6.35: Die Zeit läuft im Weltraumcenter

- Wie in KSP: Solange das Weltraumcenter offen ist, läuft die Spielzeit in Echtzeit weiter. Alle Schiffe fliegen von selbst weiter, auch das gesteuerte, und alle Astronauten ebenso; Vermisste kehren zurück. Im Pausenmenü, in den Einstellungen und im Menü nach einem Verlust steht die Zeit weiter still. Das Weltraumcenter zeigt sich neu, wenn sich etwas ändert (zweimal je Sekunde geprüft). Geprüft: Ein Falke auf einer Kreisbahn fliegt in 5 s Weltraumcenter 800 m weiter und bleibt auf seiner Bahn.
- Noch nicht: Zeitraffer im Weltraumcenter (in KSP gibt es ihn dort, nützlich, um auf Vermisste zu warten).
- Plan: neuer Abschnitt 13.7 (Klima, Geologie, schwere Atome) mit den Fragen 23 bis 25; in 13.6 korrigiert, dass gewöhnlicher Sauerstoff mit nur einem schweren Gas in Tagen entwiche.

## Zwischendurch 0.6.36: Mobil, Teil 1: Touch-Steuerung

- **Eingabe „Touch“** (`ui/touch.ts`): auf Geräten mit grobem Zeiger (`pointer: coarse`) von selbst, sonst in den Einstellungen wählbar. Die Knöpfe drücken die Tasten, die der Spieler belegt hat (`Input.tap`, `Input.hold`), so bleibt die Spiel-Logik eine; die Sticks liest `readControls` direkt (`TouchSticks`), die Schubstufe im Flug kommt vom linken Stick nach oben und unten. Ziehen auf dem freien Bildschirm geht in `Input.addLook`, zwei Finger in `Input.addWheel`.
- **Belegung:** Schweben und gelandet wie eine Drohne (Mode 2), Flug rechts Knüppel und links gieren und Schub, Ganzkontrolle rechts drehen und links schieben, zu Fuß links gehen und rechts umsehen. Die Knöpfe wechseln mit der Lage (gelandet, Schweben, Flug, Ganzkontrolle, zu Fuß, Karte); was beim Wechsel gehalten war, wird losgelassen.
- **Aussehen:** Navball unten in der Mitte, Modus-Feld oben links, Höhe und Tempo oben rechts, alles kleiner, auf niedrigen Bildschirmen noch kleiner; je Seite zwei Knöpfe in einer Reihe über dem Stick. In der Karte die Liste links über die ganze Höhe, Leiste und Info rechts, ohne Navball und Modus-Feld. Hochkant ein Hinweis „Bitte das Gerät quer halten“. Vollbild beim Losspielen.
- **Tests:** Belegung der Sticks (3 neue). Im Browser als Telefon geprüft (siehe Plan), am Desktop die Abläufe aus 0.6.34 noch einmal, unverändert.
- **Noch nicht:** Grafik-Stufen, Gieren in der Ganzkontrolle mit Touch, Manöverknoten mit Touch geprüft, echte Geräte (alles außer den echten Geräten in 0.6.37).

## Zwischendurch 0.6.37: Mobil, Teil 2: Grafik-Stufen, Ganzkontrolle, Manöver mit dem Finger

- **Grafik** (`settings.graphics`, `applyGraphics` in `main.ts`): Hoch, Mittel, Niedrig. Sie stellen die Pixeldichte (2, 1,5, 1), das Glühen (Bloom an, an, aus), die Schatten (2048, 1024, keine) und das Geländedetail (an, an, aus; nicht, wenn `?terrain=nodetail` gesetzt ist). Auf Geräten mit grobem Zeiger ist Mittel vorgewählt, sonst Hoch.
- **Ganzkontrolle mit Touch:** links gieren (x) und vorwärts und zurück (y), rechts nicken und rollen. Seitwärts, hoch und runter sind Halte-Knöpfe als Kreuz (links, runter, rechts unten, hoch darüber); bei mehr als vier Knöpfen stehen drei in einer Reihe.
- **Karte mit dem Finger:** Tippen darf 12 px wackeln (Maus 5), Bahn und Griffe fangen in 28 px (Maus 14). Das Feld der Manöverwerte sitzt neben der Liste, nicht über ihr.
- **Einstellungen auf dem Telefon:** keine Tastenliste, kein „Tasten zurücksetzen“, kein Entwickler-Panel; ein Hinweis sagt, dass die Knöpfe die Tasten drücken.
- **Tests:** Belegung der Ganzkontrolle angepasst. Im Browser als Telefon geprüft (siehe Plan).
- **Noch nicht:** echte Geräte (Teil 3).

## Zwischendurch 0.6.38: Asteroidengürtel wieder da, Kartenliste klappbar, Ton auf dem Telefon

- **Gürtel:** Seit 0.6.24 legte `main.ts` den Gürtel nicht mehr an (`!b.parent`, die Brocken haben aber die Sonne als Elternkörper). Damit fehlten das Staubband und alle kleinen Brocken. Jetzt `b.parent === system.sun`. Das Staubband nimmt keinen Nebel mehr an und liegt wie die Sterne vor dem Himmel in der Zeichenreihenfolge (`renderOrder −2`), der es tagsüber und in dichter Luft verdeckt. Geprüft im Browser: Von der Bahn um Grünhafen ist das helle Band wieder quer über den Himmel zu sehen.
- **Kartenliste klappbar:** Kopf „Liste“ klappt die ganze Liste ein und aus. Gruppen: Flugkörper (offen), Stationen, die Monde je Planet (▸ neben dem Planeten) und der Asteroidengürtel, alle zu Beginn zu außer den Flugkörpern. Eine Gruppe öffnet sich von selbst, wenn die Ansicht oder das Ziel darin liegt, außer man hat sie von Hand zugeklappt. Der Zustand bleibt, solange das Spiel läuft.
- **Ton:** Auf Touch-Geräten läuft der Ton mit größerem Puffer (`latencyHint: 'playback'`) gegen Knacken, wenn das Telefon ausgelastet ist. Am echten Gerät noch zu prüfen.
- **Plan:** Photosynthese und was schwerere Atome doch ändern (Schwingungen, Wasserstoff-Chemie, Treibhauseffekt) in 13.7; Frage 14 entschieden.

## Zwischendurch 0.6.39: Weniger Helfer für den Boden unter Grafik Hoch

- **Bericht vom Telefon:** Mit 0.6.38 knackt der Ton nicht mehr, nur noch ein wenig im schnellen Tiefflug, wenn viel Gelände entsteht.
- **Helfer je Grafik** (`setTerrainWorkers` in `world/terrainPool.ts`, gesetzt von `applyGraphics`): Hoch bis zu vier, Mittel und Niedrig zwei. Der Pool startet nur so viele Worker, wie erlaubt sind, und mehr, wenn die Stufe steigt. Am Desktop (Hoch) ändert sich nichts.
- **Messung als Touch-Gerät:** `node scripts/messung.mjs --touch` (grober Zeiger, also Grafik Mittel), gespeichert als `messungen/<version>-touch.json`, verglichen nur mit solchen. Zahlen im Plan (B Mobil, Teil 3).
- **Einstellungen:** Der Hinweis zu Grafik nennt die Helfer und den Tausch (Boden später scharf gegen ruhigen Ton).

## Zwischendurch 0.6.40: Kiesel läuft mit der Drehung

Wunsch des Spielers (8. Dezember 2026): Kiesel soll dieselbe Richtung umkreisen, in die Grünhafen sich dreht. Der Orbit bleibt (a = 12 km, Startstelle gespiegelt), nur die Richtung dreht sich; das System soll noch nicht eingenistet sein, und alle Stellen des Planeten sollen den Mond irgendwann sehen.

- **Daten** (`standard.ts`): `orbit: { a: 12000, phase: 2π − 1,2, i: π }` – dieselbe Bahn, dieselbe Startstelle, umgekehrter Umlauf. `day: 'locked'` dreht ihn von selbst richtig herum (der Bahnpol kippt mit `i`), der Startplatz bleibt, weil die Position bei t = 0 gleich bleibt.
- **Regel** (Rechnung in [plan.md](../weltenbau-archiv-2.md#schwerluft), 13.8): Ein Mond, der **gegen** die Drehung eines rückwärts drehenden Planeten läuft, fällt immer herein (bei 29,3 km in 100 bis 30 000 Jahren, je nach Gezeiten-Q). Einer, der **mit**läuft, wird von beiden Seiten zum synchronen Radius gezogen (bei 30 min Tag: 31,9 km). Kiesel steht 2,6 km davor; die Bindung dauert mit schwacher Kopplung 10⁴–10⁵ Jahre, die Tageslänge wächst dabei um 42 s.
- **Sichtbar:** Der Mond steht nicht fest. Weil seine Bahn 22,5° gegen den Äquator liegt, wandert er in der Länge (eine Runde über alle Längen in etwa 10 Stunden) und nickt dabei ±22,5° mit seiner 26,4-min-Umlaufzeit. Die Flut auf dem Boden ist 0,21 m (Erde 0,36).
- **Test:** `src/physics/spin.test.ts` prüft gleiche Startstelle, umgekehrte Geschwindigkeit, die Längendrift über alle Längen und das Nicken. Der Schnappschuss enthält nur Planeten und bleibt unverändert.

## Zwischendurch 0.6.41: Einstellung „Glanz“

Erster Punkt aus **D. Kleine Wünsche** ([plan.md](../plan-2026-12-26.md#wunschliste)), entschieden am 8. Dezember 2026 (Frage 13: „Glanzlichter auf Metall und Wasser, das Strahlen der Sonne, das Leuchten des Kometenschweifs“).

- **Materialien** (`src/view/gloss.ts`): Metall und Wasser melden sich mit `glossy(...)` an; ihre eigenen Werte werden gemerkt. Aus: Rauheit 1, kein Metall, kein Klarlack (Schiff samt Kabinenglas, Astronaut samt Visier, Wasser und Methan). Lava glüht aus sich selbst und bleibt. Ein Material, das erst später entsteht (ein zweites Schiff), beginnt gleich matt und bekommt beim Einschalten seine Werte zurück.
- **Glühen am Bildschirm** (`applyGraphics` in `main.ts`): `bloom.enabled = Grafik nicht „Niedrig“ && Glanz`. Damit verschwindet das Strahlen der Sonne, der Lava und der Sterne, was auf schwachen Geräten Arbeit spart.
- **Sonne und Komet:** Die Korona der Sonne (`world/sky.ts`, `sun(radius, show)`) und der Schweif des Wanderers (`world/comet.ts`, `cometGlow(body, k, show)`) fragen den Schalter in jedem Bild ab; ohne Glanz bleibt die Sonne eine Scheibe und der Komet ein dunkler Brocken.
- **Einstellungen:** Schalter „Glanz“ unter „Welt“, mit Hinweis. Gespeichert wie die übrigen Einstellungen, gilt sofort (kein Neuladen).
- **Test:** `src/view/gloss.test.ts` (3 Tests: dimmen und zurück, Material während „Aus“, fremde Materialien bleiben unberührt).

## Zwischendurch 0.6.42: Bahnen der anderen Flugkörper auf der Karte

Gemeldet: „Bei der Karte werden die Bahnkurven von anderen Flugobjekten nicht gezeichnet.“

- **Ursache:** Die Karte zeichnete nur die **Vorhersage des gefolgten** Flugkörpers (`plan.legs`, mit Übergängen zwischen den Einflussbereichen); die anderen hatten nur eine Marke (seit 0.6.28).
- **Bahn als Konus** (`orbitPoints` in `src/orbit/kepler.ts`): aus Position und Geschwindigkeit im eigenen Bezugssystem, exakt für jeden Kegelschnitt (`propagate`): die ganze Ellipse, beim Vorbeiflug der Ast bis zum Rand des Einflussbereichs. Blass in der Farbe der Marke (Schiff cyan, Astronaut grün, `opacity 0.6`), im Luftbereich rot wie bei der Vorhersage.
- **Wer eine Bahn bekommt:** Schiffe im Flug (Modus nicht „gelandet“) und Astronauten im All (Haltung „in der Luft“). Gelandete und stehende nicht – wie beim Gefolgten („Gelandet: keine Bahn“). `main.ts` gibt dafür die Geschwindigkeit mit (`MapCraft.vel`).
- **Kosten:** Die Form wird fünfmal je Sekunde gerechnet (wie die Vorhersage, `craftTimer 0,2 s`), gezeichnet mit dem Körper an seinem jetzigen Ort. Eine Linie je Flugkörper, angelegt beim ersten Bedarf.
- **Tests:** `src/orbit/kepler.test.ts` neu (Kreis bleibt ein Kreis, Ellipse zwischen Pe und Ap, Vorbeiflug offen und innerhalb des Einflussbereichs, ohne Geschwindigkeit leer). Im Spiel mit einem künstlichen Flugkörper auf einer 200-m-Kreisbahn geprüft (200 Punkte, alle bei 6 550 m) und mit einem gelandeten (keine Linie).

## Zwischendurch 0.6.43: Weltraumhafen um 45° gedreht

Wunsch vom 8. Dezember 2026 (D, zweiter Punkt): „Weltraumhafen 45° im Uhrzeigersinn drehen (von oben gesehen); Startbahn und Platz müssen danach wieder eben liegen.“

- **Startbahn** (`placeRunway` in `systems/system.ts`): sucht wie bisher die flachste Richtung am Landeplatz (24 Richtungen, bewertet nach Höhenunterschied und Meer) und dreht sie dann um **−45°** (im Uhrzeigersinn von oben) um den Landeplatz. Wäre die gedrehte Bahn nass, rückt sie in 7,5°-Schritten zur nächsten trockenen Richtung (höchstens ±45°); ist dort nichts trocken, nimmt sie die beste dieser Richtungen. Ergebnis je Größe gemessen: Kopernikus, „größer“ und „Klein“ **−45°**, „Groß“ −30°, „Mittel“ −15° (dort liefe 45° ins Meer), der winzige Versuchskörper 0° (dort ist fast alles Meer).
- **Gebäude:** Der Winkel steht als `Runway.turn` in den Daten; die Basis dreht ihre Anordnung um denselben Winkel (`placeOnSurface(..., 0,3 + turn)`), der ganze Weltraumhafen dreht also mit.
- **Eben:** Die Höhenfunktion ebnet Bahn und Platz weiterhin auf die Höhe des Landeplatzes ein (bei Kopernikus bis 58 m Abtrag, Übergang über gut 600 m Breite). `standard.test.ts` prüft Ebenheit, Trockenheit und die Drehung (Kopernikus genau −45°, sonst 0 bis −45°).
- **Schnappschuss:** neu aufgenommen; geändert hat sich nur Grünhafen (die Bahn und der Boden entlang ihr), in allen sechs Größen.

## Zwischendurch 0.6.44: Drehung als Datenwert, Flammenfarben

**Weltraumhafen verallgemeinert** (Wunsch: „wenn du es sowieso bei verschiedenen Körpern ausprobierst, verallgemeinere es und baue es in den Generator ein“):

- **Datenwert** `spaceportTurn` (`BodyData`, rad, negativ im Uhrzeigersinn; fehlt er, sind es −45° wie bisher). `buildBody` gibt ihn an `placeRunway`; der rechnet ihn auf ganze Schritte des 24er-Richtungsgitters um (7,5°), damit keine zusätzlichen Bahnen gemessen werden müssen.
- **Generator:** würfelt für jeden Körper einen Winkel von 0 bis 90° im Uhrzeigersinn, in 7,5°-Schritten, mit eigenem Zufallsstrom (`<id>.spaceport`) und Schloss `spaceport` (in `BODY_FIELDS`). Erst der Heimatplanet baut daraus eine Bahn.
- **Entwickler-Panel:** Regler „Weltraumhafen gedreht (°, im Uhrzeigersinn)“ beim Heimatplaneten; `active.ts` prüft den Wert beim Laden.
- **Test:** `generator.test.ts` (fünf Seeds: Winkel in 0 bis −90°, in 7,5°-Schritten, gebaute Bahn vorhanden); `standard.test.ts` hält fest, dass das Standard-System bei Kopernikus weiter genau −45° hat.

**Flammenfarben:**

- `ShipViewInput.air` trägt den Anteil, den die Luft am Schub hat (`airShare` aus `fuel.ts`); die Sicht glättet ihn über rund eine Viertelsekunde.
- Die Flammen und das Düsen-Glühen der großen Triebwerke mischen zwischen **orange-weiß** (Rakete, Deckkraft 0,75) und **blassblau, fast durchsichtig** (Luft, 0,30) – wie ein Düsentriebwerk.
- Die kleinen Steuerdüsen brennen immer Rakete und sind jetzt orange-weiß (vorher blassblau).
- **Test:** `src/ship/flames.test.ts` (die zwei großen Flammen wechseln, Rot > Blau mit Rakete, Blau > Rot in der Luft, in der Luft klarer; die Düsen bleiben).

## Zwischendurch 0.6.45: Eigene Symbole auf der Karte

Wunsch aus D („Karte: eigene Symbole und Farben je Körper“).

- **`src/ui/symbols.ts`:** die Zeichen aus `mockups/js/symbols.js` (Sonne, Heimat mit Kreuz, Vulkan, Wüste, Eis, Ringplanet, Mond, Komet) als SVG-Pfade auf 24×24, dazu neu: **Erde** (belebt ohne Heimat), **Brocken**, **Landestation** und **unbekannt** (Fragezeichen). `symbolSvg(kind, farbe)` macht daraus eine Data-URL (einmal je Art und Farbe gebaut), `symbolOf({ sun, archetype, home, rings })` wählt **nach dem, was der Körper ist** – so bekommen auch generierte Systeme ein Zeichen.
- **Karte:** Die Marke eines Körpers ist sein Zeichen in der Farbe seiner Art (`--sym` als CSS-Hintergrund, Klasse `sym`), die **Bahnlinie** nimmt dieselbe Farbe mit halber Deckkraft, ein Ziel leuchtet violett (`filter: drop-shadow`). Die Landestation als Ziel bekommt das Stationszeichen. Schiffe, Astronaut und Marken behalten ihre Zeichen.
- **Gefunden beim Einbauen:** Der Body-Loop setzte jedes Bild `el.className` neu und löschte so die `sym`-Klasse wieder; sie steht jetzt im Klassennamen selbst.
- **Test:** `src/ui/symbols.test.ts` (Zeichen je Archetyp, Heimat gegen Erde, Ringe gewinnen, unbekannt → Fragezeichen, jede Art eine Farbe und eine gecachte Data-URL). Im Spiel geprüft: die Karte zeigt `home lava desert ice ringed comet rock moon … sun` und die Station.

## Zwischendurch 0.6.46: Namensgeber-Modus

Wunsch aus E („Namensgeber-Modus“, Frage 15 damit entschieden).

- **`src/systems/naming.ts`:** `born` sind Sonne, Heimatplanet, seine Monde und die Planeten (alles um die Sonne außer Brocken und Komet). `applyNaming(sys, an, naming, born)` schreibt die gezeigten Namen in die Körper (aus: die eigenen aus den Daten); `shownName` gibt „?“ für Unbekanntes; `markSeen` merkt Besuche; `namable` erlaubt einen Namen nur für Gesehenes ohne Namen; `loadNaming`/`saveNaming` liegen in `oliversum.names.v1`.
- **Einstellung:** „Namensgeber-Modus“ unter „Welt“, mit Hinweis; aus ist der Standard. `applySettings` wendet die Namen an und zeichnet die Kartenliste neu.
- **Sehen:** Im Bild viermal je Sekunde geprüft, ob das Gesteuerte (Schiff oder Astronaut) im Einflussbereich eines unbekannten Körpers ist; dann eine Meldung und der Knopf in der Karte.
- **Karte:** In der Liste steht bei einem bekannten, aber namenlosen Körper der Knopf „Name“; er wird zu einem Feld, Enter speichert (Esc bricht ab). Der Name steht danach in der Karte, im HUD, als Ziel und in Meldungen.
- **Test:** `src/systems/naming.test.ts` (5: was von Anfang an benannt ist, Fragezeichen und gegebene Namen, an/aus schreiben und zurück, nur Gesehenes und nur einmal benennbar, Speichern und Laden). Im Spiel geprüft: Modus an → Sonne/Heimat/Planeten/Ringfels benannt, Komet und Gürtelbrocken „?“, gesehener Brocken mit „Name“ → „Kartoffel“ gespeichert.

## Zwischendurch 0.6.47: Schall in schwerer Luft

Wunsch aus D (letzter Punkt der Liste): „Schall mit etwa 110–120 m/s, also mit Laufzeit (ein Knall in 1 km Abstand kommt 9 s später), und Mach-Effekte beim Falken (Widerstandsanstieg um Mach 1, Knall, Stoßkegel).“

**Alle Infos zusammengesucht:** 13.6/13.8 (Luft aus schwerem Gas, ~220 u, γ ≈ 1,33, 62 K/km, Schnee auf wenigen hundert Metern), `aero.ts` (Widerstand aus dem Drag-Würfel, `k` je Achse), `fuel.ts` (`airShare`), `sound.ts` (Web Audio, Modus „Spaßhaft“/„Ein bissel realistischer“), `hud.ts` (Tempo, Höhe), die Falken-Sicht.

- **`src/physics/sound.ts`:** c = √(γ·k·T/m). Mit γ = 1,33, 220 u und 15 °C sind das **120 m/s am Boden** – unabhängig von der Planetengröße, denn das Gas ist dasselbe. Mit der Höhe fällt die Temperatur (62 K/km, Deckel 80 K), also auch der Schall; ohne Luft ist er 0. `machOf` gibt das Mach-Verhältnis.
- **Widerstandsanstieg** (`machDrag` in `aero.ts`, neuer 8. Parameter `sound` von `aero()`, den `flight.ts` mit der Schallgeschwindigkeit füllt): bis Mach 0,85 unverändert, **1,6-fach bei Mach 1**, 1,25-fach ab Mach 2. Ohne Angabe (Tests) keine Änderung.
- **Knall** (`Sound.boom(strength, delay)`): Riss (Rauschen durch einen Hochpass) und dumpfer Schlag; der Verzögerungsparameter ist die **Laufzeit**. `main.ts` merkt sich das Mach-Verhältnis jedes Schiffes und lässt knallen, wenn es Mach 1 durchbricht – das eigene sofort, ein anderes nach Entfernung ÷ Schall (1 km ≈ 8 s).
- **Stoßkegel** (`falke-model.ts`, `ShipViewInput.mach`): ein Kegel vom Bug nach hinten, halber Winkel asin 1/M (breiter kurz über Mach 1), Deckkraft mit dem Überschuss.
- **HUD:** neben dem Tempo steht „· Mach 2,0“, sobald es über 0,9 geht.
- **Tests:** `src/physics/sound.test.ts` (3) und „faster than sound the air pulls harder“ in `aero.test.ts`.
- **Nebenwirkung, ehrlich:** Bei 240 m/s am Boden bremst die Luft jetzt 25 % stärker als vorher; die Höchstgeschwindigkeit sinkt entsprechend, das Fluggefühl wird „dicker“. Die Aero-Tests rechnen ohne Schall und bleiben unverändert.








