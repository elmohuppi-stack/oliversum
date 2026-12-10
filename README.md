# Oliversum

Ein kleines Sonnensystem zum Erkunden, in 3D im Browser. Eine Sonne, dicht darum kreisende kleine Planeten und ein VTOL-Raumschiff. Man startet auf dem Heimatplaneten Grünhafen, hebt ab und fliegt überall hin. Die Schwerkraft folgt Einflusssphären wie in Kerbal Space Program, und eine Karte zeigt die vorhergesagte Flugbahn.

**Stand:** Stufe 2, der Flugprototyp, ist gebaut: Grünhafen und drei weitere Planeten (Glutstein, Dünenkamm, Frostkern), der Falke, Schweben und Flug, Schwerkraft mit Einflussbereichen, Landen und Schäden, Spielstände. Dazu aus Stufe 3 die Karte und das Sonnensystem: Die Planeten kreisen um die Sonne, außerhalb der Einflussbereiche zieht die Sonne, und die Karte zeigt die vorhergesagte Flugbahn mit Ziel und nächster Annäherung. Navball, Autopilot, Abgleich und Zeitraffer helfen bei der Orientierung. Die Planetengröße (von „Ein kleines bisschen kleiner“ bis „Ein kleines bisschen größer“, Standard ist „Kopernikus“ mit einem 12,7 km breiten Grünhafen) steht in den Einstellungen. Außerhalb von Frostkern liegt ein Asteroidengürtel mit benannten, versteckten und vielen kleinen Brocken. Noch weiter draußen kreist Ringfels, ein Hochlandplanet mit Ringen aus Brocken, durch die man fliegen kann, zwei Schäferhundmonden an den Rändern, einem Mond in der Ringlücke und weit draußen Dämmer, einem Mond wie Titan mit orangem Dunst und Methanseen. Die Planeten drehen sich, mit Tag und Nacht: Grünhafen dreht sich rückwärts (eine Anomalie wie die Venus), einmal in 30 Minuten, die Sonne geht alle 20 Minuten im Westen auf; die Achse ist 22,5° geneigt, Norden liegt auf −y. Kiesel kreist in dieselbe Richtung wie diese Drehung und steht deshalb nicht fest: er wandert in **2,4 Stunden** einmal über alle Längen (143 min – die „Kiesel-Woche“, nach der sich hier der Kalender richtet, weil sie der einzige lange Zyklus am Himmel ist) und nickt dabei um ±22,5°. Die Luft ist schwer: Der Schall läuft nur **116 m/s**, der Falke ist über dem Grund fast immer schneller als der Schall – das HUD zeigt „Mach 2,0“, am Schiff erscheint ein Stoßkegel, beim Durchbrechen knallt es, und die Luft bremst dort stärker. Seit 0.6.48 bläst jede Luft auch **Wind** (Grünhafen 8 m/s am Boden, mit der Höhe stärker, mit langsamen Böen; das HUD zeigt „Wind 8 m/s“), und man hört **andere Flugkörper**: Motoren und Düsen fremder Schiffe und Jetpacks, Knall, Aufprall und Explosionen kommen leiser, dumpfer und später an – auf 1 km ein Fünftel so laut und gut 8 s später, ohne Luft gar nicht. Seit 0.6.54.1 führt die Luft **15 % Sauerstoff** (4,5 kPa – genug zum Atmen, zu wenig für eine Flamme: die braucht bei 0,3 bar über 50 %), und das Trägergas ist dafür schwerer geworden (C₄F₁₀/C₅F₁₂): mittlere Masse, Skalenhöhe und Dichte bleiben gleich, aber der Schall sinkt auf **116 m/s**. Weil Sauerstoff schnell entweicht (τ 10³–10⁴ Jahre), ist der Luftsauerstoff nur wenige tausend Jahre alt – wer ihn misst, misst die laufende Photosynthese. Seit 0.6.54 gilt: **Glutsteins Meere sind flüssiger Schwefel** (500 K, Schwefel schmilzt bei 388 K und siedet bei 718 K), und seine **Metallseen sind die Vergangenheit**: Für 800 K brauchte er eine dicke Treibhausluft, die über Milliarden Jahre ausleckte – erstarrt liegen die Metall-Ebenen heute unter den gelben Seen. Seit 0.6.49 hat **nur Grünhafen echte Luft**: Glutstein ist eine
Exosphäre wie beim Io (Luftfaktor 0,13 – der Falke reißt erst bei 153 m/s ab), Dünenkamm ist dünn (0,20,
125 m/s), Dämmer ist Staub. Landen dort ist Raketenarbeit. Grünhafens sichtbarer Luftsaum ist etwas dicker
geworden (1,3 statt 1,13 Planetenradien). Seit 0.6.50 bläst der Wind in **Bändern** (zonale Jets wie bei einem Gasriesen, mit der Drehung) und Grünhafen hat eine **Wolkendecke** zwischen 1,1 und 1,6 km – die Höhe, in der das schwere Gas kondensiert; sie zieht mit dem Wind. Seit 0.6.51 hat jede Atmosphäre ihre eigene **Bodentemperatur** und damit ihren eigenen Schall: Grünhafen 116 m/s, Dünenkamm 96, Glutstein **153** (500 K), Dämmer 64 m/s (90 K) – und die Luft kühlt mit der Adiabate des jeweiligen Körpers ab (65 K/km auf Grünhafen, 47 auf Glutstein). Auch der **Klang** folgt dem: Auf Glutstein klingt alles 1,7-mal höher, auf Dämmer 0,56-mal so hoch (dumpf und tief) – wie Helium und Schwefelhexafluorid auf der Erde; nur die Cockpit-Piepser bleiben, wie sie sind. Seit 0.6.56 gibt es die **tiefe Wasserwolkenschicht bei 305 m** (feiner als die schwere Decke, ohne eigenen Schatten). 0.6.58 behebt die Windanzeige (sie zeigte im Stand die Bewegung des Bodens und im Flug Unsinn, weil die Geschwindigkeit durch die Luft im gedrehten System blieb). 0.6.57 hat die Wolken an die richtige Höhe gebracht (sie wurde 125 m hoch gebaut, weil die Höhe beim Skalieren vergessen wurde), ihr das grelle Eigenlicht genommen und den Druck im HUD auf die Höhe über Seehöhe umgestellt (auf dem Landeplatz 0,27 statt 0,30 bar). Seit 0.6.55 ist der Wind ein **Jet** (am Boden 55 %, am stärksten bei ~2,9 km mit 130 %, oben 85 %), und die Instrumente zeigen mehr von der Welt: unten links neben dem Wind die **Lufttemperatur** (12 °C), oben rechts unter der Höhe den **Druck** (0.30 bar, auf Dünenkamm 3 mbar, auf Glutstein 1.0 Pa). **0.6.65 macht die Temperaturen breitenabhängig:** Die Basisdaten nennen die *Mitteltemperatur* des Planeten (288 K = 15 °C); der Äquator ist aber wärmer und die Pole kälter. Jetzt gibt es einen Breitenterm (±8 K): Am Äquator 23 °C, auf 15° Süd (wo die Basis liegt) **20 °C**, an den Polen 7 °C – und weil kalte Luft langsamer ist, wandert der Schall von 115 auf 109 m/s. Dazu steht in plan.md 13.35, wie die Temperaturen überhaupt entstanden (rückwärts aus 288 K und Albedo 0,3), was an Regen fällt (2,7 m/Jahr Landregen, kein Gewitter, weil die Luft neutral ist) und warum es *keinen* Klimasimulator braucht. **0.6.64 überzieht Ringe und Schäfermonde mit Reif:** Perfluorkohlenstoff ist als Frost weiß (er ist farblos, aber ein Reif aus Mikrokristallen streut wie Schnee), und Salzlaufs Luft entweicht und gefriert auf den kalten Ringen (92–118 K). Die Ringe haben jetzt eine weiße Palette, und die sechs kleinen Monde (Hüter, Nuss, Treiber, Perle, Muschel, Schaum) tragen einen `frost`-Parameter. **0.6.63 macht Salzlauf zur echten Ozeanwelt:** Sie hatte den Erde-Archetyp und damit Landmassen – bei halb Gestein und halb Wasser wären das Berge von Kilometern Höhe gewesen. Jetzt ist die ganze Oberfläche Meer (ein eigener Archetyp `ozean`), 5,5 km tief über einem 6,35-km-Kern, und das Schiff landet auf dem Wasser. **0.6.62 holt Dämmer herein:** Auf 0,67 Hill-Radien trieb die Sonne ihre Bahnexzentrizität in 3 000 Umläufen auf 0,40 – sie blieb gebunden, aber die Bahn wurde wild. Bei **120 km (0,55 r_H)** bleibt sie über 10 000 Umläufe unter 0,20. **0.6.61 rückt Ringfels' Monde auseinander:** Die drei Schäfermonde standen bei nur 3,0 und 3,6 mutual Hill-Radien – die n-Körper-Rechnung warf sie in 60 Umläufen hinaus. Jetzt sitzen Nuss bei 16,0 km und Treiber bei 25,5 km (5,5 Hill-Radien), und sie halten über **10 000 Umläufe**. Die Ringe wachsen mit (1,46–3,24 Radien, weiter innerhalb der Roche-Grenze bei 3,37). **0.6.60 bringt den alten Schild, den Höhen-Klick und den Wolken-Schalter:** Der Schild ist eine **eigene Geländeprovinz** – 5 % der Oberfläche sind eine dunkle, glatte, kraterübersäte Hochebene ohne Gebirgsketten, dort liegt die lesbare Geschichte des Planeten (plan 13.33). Die **Höhenanzeige oben rechts schaltet per Klick (oder C) zwischen Höhe über Grund und Höhe über Meer**. Und die **Wolken sind standardmäßig aus** – sie sind hübsch, aber noch ein wenig fehlerhaft – mit einem Schalter „Wolken“ in den Einstellungen. **0.6.59.1 gibt Grünhafen sein Meer und seine Berge:** Der beschlossene Wasseranteil ist endlich in den Daten (42 % Meer statt 22 % – die Entscheidung war seit Frage 34 notiert, aber nie gebaut), und die Gipfel steigen von 550 auf **724 m** (Schneegrenze 452 m), was 3,3 % des Landes steiler als 50° macht. Die See ist damit 260 m tief, überall hell und ein einziges Riff (plan 13.31); der Landeplatz wandert auf 15° Süd. **0.6.59 baut das neue Kopernikus-System:** Die Sonne ist **100-mal schwerer** (5,04·10¹⁸ kg) und doppelt so groß (24,4 km), alle Bahnen wachsen um 100^⅓ = **4,642** (Grünhafen 476 km, Ringfels 3 401 km) – die **Umlaufzeiten bleiben exakt** (59-Minuten-Jahr, 20-Minuten-Tag), weil das der Trick der Skalierung ist. Das Massenverhältnis fällt damit von 12 % auf 1,2 %, und das ist es, was das System über Milliarden Jahre zusammenhält (vorher zerfiel es in zehn Umläufen). Draußen steht neu der **Ozeanplanet Salzlauf**: 11,9 km, 5,62 m/s², halb Gestein und halb Wasser, eine **3-bar-Luft** aus schweren Fluorkohlenstoffen (die einzige Stelle im System mit so viel Luft – sein Meer bleibt nur flüssig, weil die Luft dick ist), Ringe bei 3,6–6,2 Radien und drei Monde (Perle, Muschel, Schaum). Ringfels hat die doppelte Masse (Radius 7,39 km, Schwere bleibt 5), **Dämmer läuft jetzt rückwärts** (vorwärts wäre sie in wenigen Umläufen hinausgeworfen worden), und Kiesel kreist bei 28,1 km statt 29,3 – die Einflussbereiche sind mit der schweren Sonne um ein Viertel geschrumpft, und er muss hineinpassen. Nahe am Boden zeigen Navball und Anzeigen das Tempo über dem Boden („Boden“), weiter draußen das auf der Bahn („Bahn“). Was entschieden ist und wie es weitergeht, steht in [plan.md](plan.md) – dort in **1b**, was dieses Spiel ist und was es nicht ist, und in **2**, die Beschlüsse vom 8. Dezember 2026 –, der Plan für Stufe 2 in [stufen/2-flugprototyp.md](stufen/2-flugprototyp.md).

## Spiel starten

```bash
npm install
npm run dev        # Entwicklungsserver, Adresse steht in der Ausgabe
npm test           # Tests für Flugmodell und Bahnmechanik
npm run build      # Typprüfung und Build nach dist/
```

**Leistungsmessung:** `npm run messung` baut das Spiel, fliegt im Chrome einen Abstieg und einen Tiefflug über Grünhafen und legt die Zahlen nach `messungen/<version>.json`, verglichen mit der vorigen Version.

**Planetenwerkstatt** (nur im Entwicklungsserver): `werkstatt.html` zeigt einen Körper allein aus fünf festen Blicken, mit seinen Werten als Regler, Falschfarben für Höhe und Steilheit und Messwerten. Einstellungen gehen auch über die Adresse, zum Beispiel `werkstatt.html?body=home&layer=slope&p.peaks=90`; mit `&sheet` erscheinen alle Blicke auf einem Blatt. `node scripts/werkstatt.mjs bild.png "body=home"` startet den Server, fotografiert dieses Blatt im Chrome ohne Fenster und gibt die Messwerte aus. Die Abstandsleiter: `&views=m2,m20,m200,km2` (2 m bis 2 km über dem Boden). `&lod=1` färbt die Kacheln nach Feinheit, `&morph=0`, `&detail=0` und `&sharpen=0` schalten Gleiten, Detail und Schärfen zum Vergleich ab; das Blatt nennt je Blick Kacheln, Dreiecke und wie weit eine Kachel ohne Gleiten springen würde. Im Spiel schaltet `?terrain=nomorph,nodetail` dasselbe ab; `?terrain=main` baut die Kacheln wie vor 0.6.27 im Hauptfaden statt in Workern. Die Fernbilder behält das Spiel im Browser (IndexedDB) und liest sie beim nächsten Start; im Entwicklungsserver nur mit `?farcache`.

Im Browser auf „Starten“ klicken. Esc pausiert und öffnet das Menü. Unter „Einstellungen“ lassen sich Eingabe (nur Tastatur oder Maus als Steuerknüppel), Grafik und Glanz, der Namensgeber-Modus, alle Tasten sowie Geräusche und Musik einstellen. Die Einstellungen bleiben im Browser gespeichert. Unter „Spielstände“ wird gespeichert und geladen (auch als `.json`-Datei); das Spiel speichert außerdem alle 30 Sekunden und beim Pausieren selbst, „Fortsetzen“ im Startmenü macht dort weiter. Mit `?autostart` an der Adresse startet das Spiel ohne Menü (für automatische Prüfungen).

Standardtasten:

| | Schweben | Flug | Ganzkontrolle |
|---|---|---|---|
| W / S | vor / zurück | Nase runter / hoch | Nase runter / hoch |
| A / D | links / rechts | gieren links / rechts | gieren links / rechts |
| Q / E | drehen links / rechts | rollen links / rechts | rollen links / rechts |
| Shift / Strg | steigen / sinken | Schubstufe hoch / runter (bleibt stehen; unter null rückwärts) | – |
| I K J L U O | – | – | bewegen vor, zurück, links, rechts, hoch, runter |

Caps Lock zusammen mit gedrückten Tasten hält diese fest, zum Beispiel Shift beim Schweben. Caps Lock allein lässt wieder los. Leertaste: im Stand rollen (Flugmodus auf den Rädern), sonst Schweben ⇄ Flug. Shift im Stand: senkrecht abheben. Am Boden lenken A/D das Bugrad, F bremst die Räder. V: Ganzkontrolle an/aus. F: bremsen. Im Flug: Y (auf deutscher Tastatur Z) Schubstufe voll, N Schubstufe null; auf dem Weg durch null hält die Stufe einmal an, erst ein neuer Druck geht rückwärts. Notruf: Knopf SOS im Navball-Pult (zweimal drücken), die Mannschaft kommt zurück in die Basis. Maus ziehen: Kamera drehen, Mausrad: Zoom. In den Einstellungen lassen sich Kamera und Maus-Knüppel je waagerecht und senkrecht umkehren. M: Karte. T: Ziel wählen (Planet in der Bildmitte; in der Karte der Körper in der Mitte oder ein Klick auf den Namen). R: Autopilot zum Ziel; ohne Ziel in der Luft: Kurs halten (Richtung, Höhe, Tempo). G halten: Abgleich, relativ zum Ziel stehen bleiben. B: Navball relativ zum Ziel. Navball ein/aus: Knopf im Navball-Pult. H: Tastenhinweise (auch als Knopf). Notruf und Navball haben keine Taste mehr, lassen sich aber in den Einstellungen belegen. Komma und Punkt: Zeitraffer; mit Schub, in der Luft und nah am Boden bis 4× (Physik), sonst auf der Bahn bis 1000×; der Astronaut ebenso, wenn er ruhig steht oder ohne Jetpack im All schwebt. Um die Navball zeigen Zeigerbögen die senkrechte Geschwindigkeit, den Schub und die gefühlte Beschleunigung; links im Pult stehen die senkrechte Geschwindigkeit als Zahl und, mit Ziel, Abstand, Geschwindigkeit relativ zum Ziel und nächste Annäherung. In der Karte wechselt Tab den Körper in der Mitte; die Liste links lässt sich ganz einklappen, Stationen, Monde und der Gürtel sind Gruppen zum Aufklappen. F5: schnell speichern, F9: schnell laden. Ü und + (englisch [ und ]): zum vorigen oder nächsten Flugkörper wechseln, Schiffe und Astronauten draußen; ein Schiff ohne Pilot lässt sich erst steuern, wenn jemand einsteigt. Ziele sind Körper, Landestationen und die anderen Flugkörper (Liste in der Karte). Ein zerstörtes Schiff hinterlässt seine Mannschaft als vermisst; ein neuer Falke bekommt seine Mannschaft aus der Basis. Ein neues Spiel beginnt im Weltraumcenter, im Menü führt ein Knopf dorthin zurück: neue Schiffe auf Landeplatz oder Startbahn mit Mannschaft aus der Basis starten, zu jedem Flugkörper wechseln, auf Grünhafen Gelandetes bergen (die Mannschaft geht in die Basis); was beim Start auf dem Platz steht, wird geborgen. Nach einem Notruf oder Absturz fragt ein Menü: neue Runde mit dem Falken, zum nächsten Flugkörper oder ins Weltraumcenter (in den Einstellungen: gleich neu starten). X: Kamera umschalten (festgebunden: dreht und rollt sofort mit dem Schiff · mitgeführt: folgt mit etwas Verzögerung und schwingt hinter das Schiff zurück · Normalkamera: waagerecht, nur die Maus dreht sie · Freikamera: ohne oben und unten). P: Maus-Knüppel zentrieren. Manöverknoten: in der Karte auf die Bahn klicken und den kleinen Knopf „Manöverknoten erstellen“ drücken, dann an den sechs Griffen ziehen (je weiter, desto schneller ändert sich der Schub) oder die Werte im Feld unten eintippen; den Knoten selbst kann man entlang der Bahn ziehen. Im Flug zeigt die Navball die Brennrichtung (✚) und oben steht, wann die Zündung kommt. Enter: Schiff aufs Manöver ausrichten.

Telefon und Tablet (quer gehalten, Eingabe „Touch“, auf solchen Geräten von selbst): zwei Sticks. Schweben wie eine Drohne: links drehen und steigen, rechts seitwärts und vorwärts. Flug: rechts Steuerknüppel (nicken, rollen), links gieren und mit oben/unten die Schubstufe. Ganzkontrolle: rechts nicken und rollen, links gieren und vorwärts, seitwärts, hoch und runter mit Knöpfen. Zu Fuß: links gehen, rechts umsehen. Die Knöpfe wechseln mit der Lage (gestrichelte hält man gedrückt), oben stehen Menü (☰), Karte, Kamera, Zeitraffer und der Wechsel zwischen den Flugkörpern. Auf dem freien Bildschirm ziehen: umsehen, zwei Finger: zoomen. Manöverknoten: auf die Bahn tippen, Griffe mit dem Finger ziehen. Einstellung „Grafik“ (Hoch, Mittel, Niedrig) für schwächere Geräte; auf Touch-Geräten ist Mittel vorgewählt. Unter Hoch bauen nur zwei Helfer den Boden, damit der Ton auf dem Telefon nicht knackt; im schnellen Tiefflug wird der Boden dann etwas später scharf.

## Veröffentlichen

Oliversum läuft online in der Spielesammlung unter `games.elmarhepp.de/games/oliversum/`. Die Spielesammlung (`../games`) hat keinen Build-Schritt, sie liefert eine fertig gebaute Kopie aus:

```bash
npm run to-games     # baut und kopiert dist/ nach ../games/games/oliversum/
```

Danach in `../games` committen, pushen und dort `./deploy.sh main elmarhepp` ausführen.

**Version:** steht in `package.json` und erscheint im Menü unter dem Titel sowie unten rechts neben den FPS, zusammen mit Commit und Baudatum (ein `+` am Commit heißt: mit nicht committeten Änderungen gebaut). Die mittlere Zahl ist die Ausbaustufe aus [plan.md](plan.md) (0.5 = Astronaut), die letzte zählt Korrekturen innerhalb einer Stufe. Vor jedem `npm run to-games` die Version erhöhen. Das Startmenü verlinkt deshalb relativ auf `../../index.html` (alle Spiele) und `../../datenschutz.html`; lokal mit `npm run dev` führen diese beiden Links ins Leere.

## Mockups ansehen

`mockups/index.html` im Browser öffnen, per Doppelklick. Ein Server oder Build ist nicht nötig, und die Seite lädt nichts aus dem Netz.

| Bedienung | |
|---|---|
| A, B, C | Stil: Low-Poly, Weich, Halbrealistisch (gewählt: **C**) |
| 1–5 | Ansicht: System, Heimatplanet, Schiff, Flugansicht, Karte |
| Maus | drehen und zoomen. In der Systemansicht fliegt ein Klick auf Name oder Symbol zum Körper. |
| Schiff-Ansicht | oben links den Entwurf wählen (Falke, Kranich, Pfeil, Hornisse), unten den Modus (Gelandet, Schweben, Flug) |
| Karte | Mausrad zoomt, Ziehen verschiebt |

Die Mockups sind nur zum Anschauen. Es gibt keine Steuerung, keine Physik und keine Spiellogik. Die Werte im HUD sind Platzhalter, Bahnen und Karte sind aber echt berechnet.

## Aufbau

```
.
├── plan.md                 Entscheidungen, Maßstab, Schwerkraftmodell, Architektur, Ausbaustufen
├── stufen/                 kurzer Plan je Ausbaustufe
├── index.html              Seite, HUD, Startbild
├── werkstatt.html          Planetenwerkstatt (nur Entwicklung)
├── scripts/werkstatt.mjs   fotografiert die Werkstatt
├── src/                    das Spiel (TypeScript), Aufbau siehe stufen/2-flugprototyp.md
└── mockups/
    ├── index.html          Seite, Bedienleiste, HUD, Karte, Stile (CSS)
    ├── js/
    │   ├── noise.js        Zufall mit Seed, Simplex-Rauschen, fBm
    │   ├── styles.js       die drei Stilrichtungen (Farben, Licht, Auflösung)
    │   ├── system.js       das Standard-System als Daten: Körper, Bahnen, Höhen- und Farbfunktionen
    │   ├── planet.js       Planeten-Meshes (Cube-Sphere), Atmosphäre, Wasser, Sonne, Sterne, Bäume, Basis
    │   ├── symbols.js      eigene Symbole der Himmelskörper
    │   ├── ship.js         vier Schiffsentwürfe aus Grundformen, schwenkbare Triebwerke
    │   ├── map.js          2D-Karte mit vorhergesagter Flugbahn über drei Einflusssphären
    │   └── main.js         Szene je Stil, Ansichten, Markierungen, HUD, Bedienung
    └── vendor/
        ├── three-0.187.0.min.js   Three.js als klassisches Script (siehe unten)
        └── baloo2*                Schrift Baloo 2 (SIL Open Font License)
```

### Three.js in den Mockups

Seit Version r160 bringt Three.js nur noch ES-Module mit, und Module laden nicht über `file://`. Damit die Mockups trotzdem per Doppelklick starten, liegt in `mockups/vendor/` ein einmal gebautes Bundle als klassisches Script. Es enthält Three.js 0.187.0 sowie OrbitControls, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass und BufferGeometryUtils als `window.THREE`. Gebaut wurde es so:

```bash
npm i three@0.187.0 esbuild
# entry.js importiert three und die Addons und legt sie auf window.THREE
npx esbuild entry.js --bundle --minify --format=iife --outfile=three-0.187.0.min.js
```

Das Spiel selbst wird dagegen mit Vite und Three.js aus npm gebaut, siehe [plan.md](plan.md), Abschnitt 9.

## Lizenzen

- Three.js: MIT License
- Baloo 2: SIL Open Font License
