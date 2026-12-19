# Oliversum – Roadmap

**Gilt seit dem 19. Dezember 2026** (E1–E5 vom Spieler angenommen). Ersetzt die Phasen 0–6 der früheren Fassung (`git show 950003a:ROADMAP.md`). Dies ist die einzige Reihenfolge der Arbeit; `plan.md`, Weltenbau und Weltkarte verweisen hierher.

Diese Datei zeigt nur, **was offen ist**. Erledigtes wird gestrichen; die Geschichte steht in Git.

## 1. Warum ein neuer Plan

- **Gebaut wurde seit dem 13. Dezember nichts mehr am Spiel.** Von 71 Commits seit dem 11. Dezember sind drei Spielversionen (0.6.69–0.6.71). Der Rest ging in Welt-Dokumente und Rechnungen, zuletzt sechs Tage in die Heizung der Oberschicht bei 10¹⁸–10¹⁹ m⁻³. Die sieht und misst kein Spieler.
- **Die Rechnungen sind genauer als ihre Eingaben.** Die Grenzen wurden auf ±2,5 % bisektiert, obwohl die Rekombinationsrate nur auf Faktor 100 (rf 0,1–10) und σ_Xe nur auf Faktor 10 bekannt ist und die Blindläufe um 10²–10³ auseinanderliegen. Ein Ergebnis, das ein Modell nicht festlegt, wird **gesetzt**, nicht weiter geprüft.
- **Regel 5 hat ein Schlupfloch.** „Oder eine Setzung mit Reichweite 5 kippt“: Fast jeder Befund bekommt R = 5, und R vergibt der Agent selbst. Jede Rechnung zieht neue nach sich (Heizung → F6 → `HEAT_TOLERANCE` → Bisektion → 10¹⁹ offen).
- **Das größte Risiko liegt im Spiel, nicht in der Physik.** Ob Neugier trägt (Plan 1a: „bis heute zieht wenig den Spieler irgendwohin“), ob 63,5 km flüssig laufen (bei 26 km ruckelte es schon) und ob die langsame Zeit Spaß macht, prüfte die alte Reihenfolge erst nach 6–10 Wochen.
- **Die Regeln widersprachen sich** (Ort der gültigen Zahlen, Verweise auf das alte `sheet.test.ts`, Reihenfolge doppelt, Erledigtes in der Eingangsliste). Am 19. Dezember bereinigt (Scheibe 0).

<a id="entscheidungen"></a>
## 2. Entscheidungen

Vom Spieler angenommen am 19. Dezember 2026.

| # | Frage | Entscheidung |
|---|---|---|
| E1 | **Welt 1.0 einfrieren?** Die Setzungen von Phase 0 gelten als fest. Physik wird nur noch auf Abruf gerechnet ([Regeln](#regeln)) | **Ja** |
| E2 | **Senkrechte Scheiben statt Phasen?** Jede Scheibe endet spielbar und online, mit einem kurzen Spieltest | **Ja** |
| E3 | **Notizbuch vor dem vollen Umbau?** Erste Messung (Temperatur und Druck mit der Höhe) gleich nach der neuen Luft, nicht erst nach Maßstab, System und Fahrzeugen | **Ja** |
| E4 | **Stufe A nur für Messbares?** Quelle und Test für die ~15 Zahlen, die der Spieler misst ([Abschnitt 5](#messbar)); alles andere bleibt auf Stufe B oder C. Blinde Zweitprüfungen nur noch bei echtem Widerspruch | **Ja** |
| E5 | **Eine Wahrheit im Code:** Gültige Zahlen stehen in `src/world/sheet2.ts`. Die Weltkarte nennt Stand, Abhängigkeit und Quelle, keine eigenen Werte. `CLAUDE.md` wird entsprechend geändert | **Ja** |

<a id="regeln"></a>
## 3. Regeln (ersetzen die „Arbeitsregeln gegen das Chaos“ vom 13. Dezember)

1. **Gerechnet wird nur, was der Spieler sieht oder misst,** und nur, wenn das Ergebnis eine solche Zahl um mehr als ~10 % verschiebt. Die Reichweite allein ist kein Grund. E × R und die Rangliste entfallen.
2. **Eine Rechnung hat ein Zeitbudget:** höchstens eine Sitzung. Bleibt die Unsicherheit größer als Faktor 3, wird gesetzt (mit Spanne) und weitergearbeitet. Folgefragen landen in der Rätselbank, nicht in einer neuen Rechnung.
3. **Was die Physik nicht festlegt, wird Inhalt.** Ungeklärtes kommt in die [Rätselbank](#raetselbank) als Kandidat für Funde, so wie „der Stern ist zu leicht, um zu leuchten“.
4. **Jede Scheibe endet spielbar:** Version erhöht, Tests und `tsc` grün, `npm run messung` nach `messungen/<version>.json`, `npm run to-games`, ein kurzer Spieltest mit Protokoll in `stufen/`.
5. **Fragen an den Spieler sind Spielfragen** („Soll der Gipfel im Nebel stehen?“, nicht „F6 auf 5·10⁻⁴ W/m²?“), immer mit Vorschlag. Ohne Antwort gilt der Vorschlag, bis er widerrufen wird.
6. **Ersetzen statt anhängen** (bleibt). Datumsvermerke gehören in den Commit, nicht in den Fließtext.

## 4. Scheiben

Die Reihenfolge ist nach Risiko sortiert: Was am meisten unbekannt ist und am meisten kippen kann, kommt zuerst. Schätzungen grob.

### Scheibe 0 – Aufräumen und Ausgangspunkt (1–2 Tage)

Erledigt am 19. Dezember: Regeln und Verweise angeglichen, Eingangsliste aufgelöst, `messungen/0.6.71.json` gemessen. **Messen:** Die Mac-Messungen (M2, bis 0.6.69) liegen in `messungen/`, die vom Linux-Rechner (i7-1165G7) in `messungen/linux/`, dort auch zehn ältere Versionen (0.6.34–0.6.69) und 0.6.72; 0.6.26 ließ sich nicht messen, weil es das Messskript noch nicht gab. **Einzelläufe streuen stark:** derselbe Code gab im Abstieg p95 37 bis 104 ms. Vergleiche in Scheibe 1 mit mindestens drei Läufen je Stand und dem Median, auf demselben Rechner und ohne andere offene Fenster.

| Schritt | Fertig, wenn |
|---|---|
| 0.2 **Welt 1 einfrieren** (Frage 72). ✅ Code fertig 19. Dezember (0.6.72): Tag `welt-1` auf dem Stand 0.6.71, `npm run welt-1` baut ihn nach `../games/games/oliversum/welt-1/` (`to-games` lässt den Ordner stehen); Welt 2 schreibt unter `oliversum.welt2.*` ([epoch.ts](src/world/epoch.ts)), Spielstände tragen `world`, Dateien aus Welt 1 werden mit Hinweis abgelehnt, das Menü verweist auf `./welt-1/`. Lokal geprüft: beide Builds nebeneinander, getrennte Schlüssel und IndexedDB. **Offen:** `npm run welt-1` und `npm run to-games` einmal auf dem Rechner mit `../games` laufen lassen, dort committen und deployen (Spieler) | `games.elmarhepp.de/games/oliversum/welt-1/` ist spielbar |

### Scheibe 1 – Grünhafen groß, Leistung zuerst (ca. 1 Woche)

Das größte technische Risiko: R 63,5 km ist 2,4× „Ein kleines bisschen größer“ (26 km), das schon ruckelte.

| Schritt | Fertig, wenn |
|---|---|
| 1.1 **Probe ohne Umbau:** eine Größe „Welt 2“ (R 63,5 km) in `SIZE_SCALE` (`src/systems/standard.ts`), nur für Grünhafen; Werkstatt-Fotos und `npm run messung` damit. ✅ **Gemessen 19. Dezember** (`npm run messung -- --size welt2`, Median aus drei Läufen, `messungen/linux/0.6.72-welt2.json`): Tiefflug p95 145 ms gegen 93 ms bei Kopernikus (0.6.72) und 75 ms (0.6.71), mittlere Bildzeit 78 gegen 41 ms, Kachelschlange 1064 gegen 550, leert sich im Tiefflug nicht (20 s). Abstieg p95 106 gegen 49 ms (Einzelläufe 97–173 gegen 47–93). **Ein Werkstatt-Foto fehlt** (das Foto-Skript ist für den Mac eingerichtet) | Messung liegt neben 0.6.71; p95 der Bildzeit im Tiefflug bekannt |
| 1.2 **Befund, noch nicht gelöst** (`scripts/profil.mjs`): Eine Kachel kostet auf jeder Größe 4–5 ms; schneller oder langsamer wird die Erzeugung nicht. Gestiegen ist der **Bedarf**: bei 120 m Höhe liegt der Horizont bei 3,9 km statt 1,2 km, die feinste Stufe ist 12 statt 8 (Zellabstand 0,77 m statt 1,2 m, `maxLevel` rundet auf), 482 statt 316 Kachel-Meshes (243 statt 198 sichtbar) und 784 statt 586 Kacheln in der Schlange. Die Haupt-Thread-Zeit geht vor allem ins Zeichnen (`projectObject`, `uniformMatrix4fv`, ein Aufruf je Kachel), nicht ins Bauen. Unter dem Profil lagen beide Größen bei ~55 ms; der Unterschied der Messung ist also zum Teil Rauschen. ⚠️ **Zurückgenommen (0.6.74):** Der Versuch, die feinste Stufe bei 63,5 km von 12 auf 11 zu begrenzen (0.6.73), war falsch angesetzt. Eine Zählung der Kacheln (Kamera 120 m über dem Boden, ohne Browser) zeigt: Stufe 12 wird in diesem Flug nie erreicht (die Kamera ist weiter weg als 2 Kantenlängen), die Begrenzung ändert dort also nichts; die gemessene Besserung (Tiefflug p95 145 → 70 ms) ist nicht durch sie erklärt, wohl Rauschen, und gilt nicht. Außerdem hätte sie den Boden unscharf gemacht, was das Spiel nicht tauschen soll. **Was die Zählung zeigt** (sichtbare Kachel-Meshes, Kamera 120 m hoch): Kopernikus 372, Welt 2 507 (je Stufe 30–40 Kacheln, vier Stufen mehr); davon liegen **231 hinter dem Horizont** und werden nicht weggelassen; im Blickfeld sind es 127 (Kopernikus 90), davon ~50 hinter dem Horizont. Jede Kachel ist ein Zeichenaufruf mit nur 2 048 Dreiecken. **Der Befund ist der Aufbau, nicht die Größe:** Das LOD (Quadtree, Morphing, Fernbilder) gibt es; sein Kriterium ist aber „Abstand < 2 Kantenlängen“ unabhängig von Bildschirm und Sehwinkel, ein Horizont-Test fehlt, und die Kosten wachsen mit der Zahl der Stufen. Was ein größerer Planet braucht, steht in 1.2b. | – |
| 1.2b-Stand 19. Dezember (0.6.75): ✅ **Maß** `src/world/lod.test.ts` (Kacheln im Blickfeld und Dreiecke, ohne Browser). ✅ **Horizont-Test** (`Terrain.cullHorizon`, Kacheln hinter dem Horizont kommen auf eine Ebene, die die Kamera nicht zeichnet; ein Test prüft, dass keine Kachel verborgen wird, von der ein Punkt über das Meer zu sehen ist). **Zahlen bei 120 m Höhe, gezeichnet im Blickfeld:** Kopernikus 90 → 72, Welt 2 127 → 103, 184 000 und 264 000 Dreiecke; Welt 2 hat weiter 1,43× so viele wie Kopernikus. **Nebenbefund:** Die Bildzeit hängt nicht an der Pixelzahl (31,8 ms bei 1440×810, 30,2 ms bei 480×270): der Engpass ist der Haupt-Thread, nicht die Füllrate. Mit Grafik „niedrig“ (ohne Schatten, 2 Arbeiter) sind es 19,7 ms statt 30 ms; was davon die Schatten sind, ist noch nicht einzeln gemessen. **Gemessen in der Zeit (Welt 2, Median aus 3 Läufen, `0.6.75-welt2.json`):** Tiefflug p95 85,8 ms, mittlere Bildzeit 35,5 ms, also **keine Besserung** gegenüber 0.6.72 (31 ms; Streuung der Läufe 70–95 ms); der Horizont-Test spart gut ein Fünftel der Zeichenaufrufe, das liegt unter dem Rauschen. **Profil des Tiefflugs (inklusive Zeit, Haupt-Thread):** 60 % Zeichnen (`WebGLRenderer.render`), davon 29 % `setProgram` und 14 % allein `uniformMatrix4fv`, also die Kosten **je Zeichenaufruf** (Matrizen und Uniforms werden für jede Kachel neu gesetzt); Schattenpass 10 %; Kachelverwaltung (`update`, `resolve`, `build`) 7 %; `cullHorizon` 2 %. **Folgerung:** Der Hebel ist die Zahl der Zeichenaufrufe (Schritt 3: Bündeln), nicht die Zahl der Dreiecke und nicht die Pixel. **Noch offen:** Bündeln (Schritt 3, der große Hebel), Fehlergrenze in Pixeln (Schritt 2), Schatten der Kacheln | – |
| 1.2b **LOD für große Planeten** (Horizont-Test ✅ erledigt, 0.6.75; Zählmaß `lod.test.ts` ✅). **Rest bedingt:** (a) **Welt 2 auf dem Mac messen** (`npm run messung -- --size welt2`, drei Läufe; Vergleich mit Kopernikus auf dem Mac). Ist der Tiefflug dort flüssig (p95 nicht mehr als ~20 % über Kopernikus), ist 1.2b **abgeschlossen**, und die Grafikstufe „niedrig“ (19,7 statt 30 ms auf dem Laptop) bleibt der Weg für schwache Rechner. (b) Nur wenn nicht, folgt **Bündeln der Zeichenaufrufe** (Profil: 60 % der Zeit im Zeichnen, 29 % `setProgram` je Kachel) mit **festem Zeitfenster von einer Sitzung** und Abbruchkriterium: danach nicht mehr Zeichenaufrufe bei Welt 2 als bei Kopernikus, sonst zurückgestellt. (c) Die Pixel-Fehlergrenze statt „2 Kantenlängen“ erst nach (b). Die Roadmap läuft währenddessen mit 1.3 und 1.4 weiter | Mac-Messung liegt als `messungen/0.6.75-welt2.json` vor; Entscheidung (a) oder (b) steht hier
| 1.2c Wenn es danach noch ruckelt: Gelände-Stufen und Fernbilder nachziehen, bis Tiefflug und Abstieg so flüssig sind wie 0.6.71 auf demselben Rechner (Median aus drei Läufen, p95 nicht mehr als ~20 % schlechter) | Messung im Vergleich grün |
| 1.3 **Weltdaten als Datenquelle** (alte 2.1): G, Radius, Tag, Jahr, Stern aus `sheet2.ts`, nicht aus Konstanten. 🟡 **Teilweise 19. Dezember:** Radius und Schwerkraft von „welt2“ kommen aus `SET.R` und `SET.g` ([standard.ts](src/systems/standard.ts)), Test `world2.test.ts` (Radius, g, GM, Kreisbahn 0,79 km/s). **Rest verschoben, nicht vergessen:** Tag (4–6 h), Jahr (25 d) und Stern brauchen das neue System und nicht die alten Körper mit Skalierung; sie stehen als `it.todo` in `world2.test.ts` und gehören zu Scheibe 2.3 und 4. Damit gilt 1.3 als **erfüllt für Größe und Schwerkraft**, der Rest hängt an 2.3 | Ein Test prüft, dass Spiel und Weltblatt dieselben Werte nutzen |
| 1.4 **Maßstab 1:100 für Grünhafen und seine Monde** (G = 100×, Bahn 0,79 km/s); die übrigen Körper bleiben vorerst, wie sie sind, oder werden ausgeblendet. 🟡 **Stand 19. Dezember (Rechnung, noch kein Flug):** `world2-dv.test.ts` rechnet mit der Raketengleichung: Falke 1 900 m/s; Bahn in 90 km Höhe 0,51 km/s, Aufstieg mit 25 % Verlusten (Setzung) ~1,25 km/s; Hohmann zur Bahn von Kiesel (281 km) ~0,13 km/s; Landung auf Kiesel ~0,2 km/s. **Es geht hin, aber nicht zurück:** nach der Landung bleiben ~0,3 km/s, der Rückweg bräuchte mindestens 1,25. **Entschieden 19. Dezember (Spieler): Kiesel bekommt eine Landestation mit Tank** (wie Dünenkamm), sonst wäre er eine Einbahnstraße. **Offen für „fertig“:** Welt 2 als wählbare Größe ohne „Probe“, der Tank auf Kiesel im Code, ein Flug in die Bahn (Spieltest oder Skript) |
| 1.4b **Die Umgebung von Grünhafen entwerfen, bevor sie gebaut wird** (Anlass: Frage des Spielers, 19. Dezember). **Befund:** Die Probe „welt2“ skaliert alles alte um den Faktor 10 gegenüber Kopernikus; dabei bleibt die Einflusssphäre bei **5 Radien (320 km)** und Kiesel bei 4,4 Radien (281 km) = 0,88 der Sphäre. Das Weltblatt sagt etwas anderes: Grünhafen kreist bei 2,41 Mio km, Hill-Radius **11 600 km = 183 Radien**, Einflusssphäre (Laplace) **6 200 km = 98 Radien**; im Spiel kreist er bisher bei 4 761 km um die Sonne. Es gibt also viel mehr Platz als die Probe zeigt, und Kiesel (281 km) liegt **innerhalb der Synchronbahn** (592–776 km bei Tag 4–6 h), wo er nach `weltenbau.md` (Tabelle F7) fallen würde. **Beschlossen ist schon** (F7): Grünhafen hat **zwei Monde**: ein kleiner innerhalb der Synchronbahn (590–780 km, fällt in 0,04–60 Mio a, **offen**) und ein größerer bei ~3 000–4 600 km (stabil bis ~4 600–5 800 km). **Δv aus der 90-km-Bahn:** zu Kiesel 0,13 km/s, zu 3 800 km 0,27 km/s, bis zum halben Hill-Radius ebenfalls 0,27 km/s. **Vorschlag, zur Entscheidung:** (1) Kiesel bleibt der kleine innere Mond, rückt auf ~500 km (innerhalb der Synchronbahn) und trägt die Station mit Tank; (2) der zweite Mond, ~3 800 km, R etwa 30–60 km, ist das spätere Ziel der Erkundung (Scheibe 3); (3) die Bahn von Grünhafen um den Leuchtkörper wird auf die Werte des Weltblatts gesetzt, damit die Einflusssphäre stimmt. Schritt (3) ist größer, als er aussieht (Jahr 25 d, Zeitraffer, Stern am Himmel) und gehört zu Scheibe 4; bis dahin nimmt die Probe die Sphäre als **gesetzten Wert aus dem Weltblatt** statt aus der alten Skalierung **Entschieden am 19. Dezember und in Welt 2 eingebaut (0.6.76)** (`MOONS` in `sheet2.ts`, Test `moons2.test.ts`; Radius 63,71 km und g 9,807 m/s² gesetzt, `world2.test.ts`): Der große Mond höchstens halb so groß wie der Planet, damit es kein Pluto–Charon wird (Radius 0,51), und damit der innere Mond nicht destabilisiert wird. | Kiesel **R 8 km** (vorher 13 km), 500 km, g 0,67 m/s², Umlauf 3,1 h; großer Mond **R 20 km** (0,31 des Planeten, Erde–Mond 0,27; 1,9 % der Masse), **3 400 km** (von 3 800 verschoben, damit der dritte Mond Platz hat), g 1,85; **dritter Mond R 1 km**, a **5 200 km, e 0,18**, i 150° (rückläufig; die ganze Bahn bleibt innerhalb der Einflusssphäre von 6 210 km), g 0,06, Fluchtgeschwindigkeit 11 m/s, also mit dem Rückstoßgerät des Astronauten erreichbar; „als Idee, im fertigen Spiel nicht sicher“. Dichten (3 000, 3 300, 2 000 kg/m³) sind Setzungen. **Noch zu prüfen:** N-Körper-Lauf (`nbody.ts`) über viele Umläufe für den dritten Mond und für Kiesel/großen Mond; Hamilton & Burns 1991 steht aus dem Gedächtnis. **Im Code (nur Größe „welt2“, `applyWorld2` in `standard.ts`):** Leuchtkörper mit Masse und Radius aus dem Weltblatt, Grünhafen bei a₀ = 2,41 Mio km (**Jahr 25 d, Einflusssphäre 98 Radien**); die übrigen Planeten behalten ihre Verhältnisse zu Grünhafens Bahn (Probe, Scheibe 4). Kiesel mit Station und Tank, zweiter Mond („Zweiter Mond“, Name offen), dritter Mond verborgen bis zur Annäherung. Rauchtest: Tiefflug in Welt 2 läuft (mittlere Bildzeit 32 ms). **Nachtrag 19. Dezember, nach dem Anspielen (0.6.77):** (1) Die Höhen der Luft wuchsen mit dem Radius mit (Skalenhöhe 13,5 km statt 1,35 km): jetzt für „Newton“ in Metern wie bei Kopernikus, Obergrenze bei 10 Skalenhöhen; der Landeplatz liegt dadurch auf 1 362 m und hat 0,36 bar. (2) Der Auftrieb hing nicht von der Machzahl ab (Falke bei Mach 5 mit 5 g): `machLift` in `aero.ts`, Ackeret-Näherung, bei Mach 5 noch 13 %. (3) **Hyper-Falke** (`HYPERFALKE` in `spec.ts`, `buildHyperfalke`): 7 001 m/s, 1,25× größer, 4 Sitze, weiß-gold mit Perlblau. (4) Größe „Newton“, System „Aletheia“. (5) Die Karte zoomt bis zum doppelten Bahnradius des äußersten Planeten. (6) Flackernde Bahnlinie: Die Punkte wurden als Float32 mit 2,4 Mio km Offset geschrieben (Fehler 128 m bei einer Bahn von 150 km): jetzt relativ zum Körper. **Noch offen:** 10 bar Xenon statt 1 bar Radon (Scheibe 2.2); die Luft ist noch die alte, nur mit richtigen Höhen. **Geprüft am 19. Dezember** (`src/orbit/world2-flight.test.ts`, `scripts/himmel.mjs`): Das Spiel startet in Welt 2 ohne Fehlermeldung, Leuchtkörper 0,75° groß (nicht mehr ~6°). Auf der Schiene (so läuft der Zeitraffer): ein Hohmann-Transfer aus der 90-km-Bahn trifft die Einflusssphäre von **Kiesel** und vom **zweiten Mond**; 25 Tage (ein Jahr) Zeitraffer in der Bahn halten Energie auf 0,1 % und den Bezugskörper. **Nicht geprüft:** der Himmel mit dem Leuchtkörper im Bild (die zwei Bilder zeigten ihn nicht), Landung auf Kiesel und Tank von Hand, der dritte Mond im Flug, Namen | Falke kommt in die Bahn und zu einem Mond; Version 0.7.0-a |

**Spieltest:** Wie fühlt sich die Größe an? Wie lange dauert ein Weg?

### Scheibe 2 – Die neue Luft (ca. 1–2 Wochen)

| Schritt | Fertig, wenn |
|---|---|
| 2.1 **Messbare Zahlen auf Stufe A** ([Abschnitt 5](#messbar)): Xenon aus NIST mit Realgas (Kompressibilität ~0,93–0,95 bei 10 bar, T_krit 289,7 K), Dichte, Schall, c_p bei 305–320 K | Tests in `sheet2.test.ts` mit Quelle 🟡 **Dichte und Schall 20. Dezember (0.6.88):** `NIST_XE_10BAR` und `xenonReal(T)` in `sheet2.ts` (NIST-WebBook, Zustandsgleichung Lemmon & Span, bei 293, 305, 320 K und 10 bar heruntergeladen am 20.12.2026): Z = 0,94–0,96, Dichte 57,2 → 51,6 kg/m³, Schall 171,8 → 180,9 m/s, c_p 23,6 → 25,1 J/(mol K); Tests mit Quelle in `sheet2.test.ts`. Im Spiel: Newtons Luft ist jetzt das **echte** Gas (57,2 statt 53,9 kg/m³ am Boden, Schall 2 % langsamer). **0.6.88, Nachtrag:** Auf Frage des Spielers (zählt nicht die sinkende Temperatur?) ist das Realgas **temperaturabhängig**: zweiter Virialkoeffizient B(T) = −133,5 cm³/mol·(293/T)^1,95 und Schallabweichung aus den NIST-Isothermen 200–320 K (`XE_REAL`, `xenonZ`; Dichte auf 1 %, Schall auf 0,7 % gegen 26 NIST-Punkte, `NIST_XE_POINTS`). Z bleibt bis 2 km bei 0,94 (Kälte und fallender Druck heben sich auf), erst oben wird das Gas ideal. Und Druck und Dichte folgen jetzt dem **Temperaturprofil** (hydrostatisch mit Z und g(h)) statt exp(−h/H) für 293 K: in 2 km 17 % dichter, in 5 km halb so dicht, in 8 km 7-mal dünner als das alte Modell (nur Newton, `a.real`). Der Falke fliegt oben also in dünnerer Luft **Offen:** c_p des Realgases (13 % über ideal) geht noch nicht in die Temperaturschichtung (trockener Gradient, Wolkendecke) ein; die 1 % Sauerstoff sind nur in der Molekülmasse, nicht im Realgas; T_krit-Verhalten (Xenon nahe dem kritischen Punkt) nur durch die Tabelle abgedeckt |
| 2.2 **10 bar Xenon im Spiel:** Dichte, Schall (`sound.ts`), Flugmodell, Wind, HUD | Schall und Dichte im Spiel gleich Weltblatt (Test) 🟡 **Für „Newton“ eingebaut am 19. Dezember (0.6.78):** `gameAir()` in `sheet2.ts` (10 bar, 130,3 u, c_p/R 2,51, 293 K, H 1 906 m), Xenon-Sättigungslinie in `sound.ts` (Decke bei 1,84 km, Weltblatt feuchte Rechnung 1,78 km), Test `world2-air.test.ts` (Dichte 53,5 kg/m³ und Schall 176 m/s auf 1 % wie das Weltblatt). Der Falke spürt am Boden das 19-fache seiner Entwurfsdichte: nasenvoran höchstens ~125 m/s (Mach 0,7), Gleitflug ab ~15 m/s; **Abgestimmt in 0.6.79 (Teil von 2.4):** Die Flügel sind auf 34 kg/m³ eingestellt (`design` der Atmosphäre; am Boden das 1,6-Fache): Falke waagerecht ab ~80 m/s, Hyper-Falke etwas schneller (Test `world2-air.test.ts`); in Luft ohne Sauerstoff (Xenon) zeigen die Triebwerke mit Luftschub **keine Flamme** (Propeller; die Anzeige sagt „Propeller“), mit Rakete schon. Rechentest `newton-flight.test.ts`: Schweben 20 s ruhig, Beschleunigung ohne Ausreißer. **Nicht geprüft:** Handflug (Start, Reiseflug, Landung), Aussehen der Propeller (es gibt noch kein Propellerbild, nur keine Flamme). Bekannte Vereinfachung: die Dichte fällt mit exp(−h/H) für 293 K auch dort, wo die Luft kälter ist (in 5 km 145 K): sie ist oben zu dicht. **Wind und HUD (0.6.82, 19. Dezember):** `thermalWind()` in `sheet2.ts` (Thermischer-Wind-Gleichgewicht, Temperaturunterschied Äquator–Pol 5 K als **Annahme**, Ω aus 5 h) gibt ~14 m/s im Strahlstrom, der in zwei Skalenhöhen (3,8 km) liegt (`jetHeight`); Test in `world2-air.test.ts` (nirgends über 30 m/s). Das HUD zeigt Wind mit Gegen-/Rückenwind und Seitenanteil, Luftdichte in kg/m³ und Staudruck; Mach rechnet jetzt mit der Geschwindigkeit durch die Luft. **Propeller (0.6.85):** Im Einlass jedes Triebwerks sitzt ein elektrischer Propeller (7 Blätter, Nabe in Gold); nur in Luft ohne Sauerstoff sichtbar, im Stand langsam, mit Schub schnell, dann als heller Schleier (`falke-model.ts`, Test in `world2-air.test.ts`). Am Boden angesehen (Bild), im Flug nicht. **Berichtigt:** Staudruck, Mach und Fahrtgeräusch nahmen `airVel` (gegen das Weltsystem) statt der Fahrt durch die Luft (Boden minus Wind): die Anzeige zeigte 52 kPa im Stand, jetzt 0,5 kPa. **Noch offen:** Wind und HUD im Flug nicht angesehen |
| 2.3 **Tag 4–6 h, Jahr 25 d**, Leuchtkörper am Himmel (0,75°) | Ein Tag dauert im Spiel 4–6 h |
| 2.4 **Ohne Feuer** (T1): Falke ohne Luftatmung, Propeller elektrisch | Kein Brenner im Falken, Test prüft das Fehlen |

**Spieltest:** Fliegt sich der Falke in schwerer Luft anders? Hört man es? Version 0.7.0-b.

### Scheibe 3 – Notizbuch, die erste Messung (ca. 1–2 Wochen)

Die eigentliche Frage des Spiels: Trägt die Neugier? Plan: [stufen/erkundung.md](stufen/erkundung.md).

| Schritt | Fertig, wenn |
|---|---|
| 3.1 **Fähigkeiten-Schicht** (Frage 73), vor jeder neuen Anzeige | Anzeigen hängen an Fähigkeiten im Spielstand |
| 3.2 **Notizbuch:** Seiten entstehen aus Messungen; erste Kette Temperatur und Druck mit der Höhe an einem Berg | Eine Messung erzeugt eine Seite, die auf den nächsten Ort zeigt |
| 3.3 **Gelände nach der Flächenregel** (Frage 85: höchstens ~3 % über 0,35 km, Gipfel bis ~2 km) mit wenigstens einem Berg, der die Kette trägt | Generator-Test grün |
| 3.4 **Spieltest:** Zeigt das Logbuch Orte statt Lücken? Was zieht wohin? | Protokoll in `stufen/`, Entscheidung zu Frage 1 |

Version 0.7.0, dann online.

### Scheibe 4 – Das System (ca. 2–3 Wochen)

| Schritt | Fertig, wenn |
|---|---|
| 4.1 Die übrigen Körper aus `sheet2.ts`: heiße und kalte Schwester, Glutstein, Gürtel, Riesen (Probeeinstellung 4,4 und 8,5 a₀) | Systemkarte zeigt alle Körper, Reisekosten wie G0 |
| 4.2 Zeitraffer für Flüge von Wochen bis Monaten (Z1) | Flug zum ersten Riesen (~56 d) in Minuten |
| 4.3 Je Körper ein sichtbarer Lockruf (Xenon-Schweif der heißen Schwester, Xenonseen der kalten) | Vom Orbit aus zu sehen |

**Spieltest:** Welcher Körper zieht am meisten? Welche Probekörper bleiben?

### Danach, in dieser Reihenfolge (je eine Scheibe, Plan vor dem Bau)

5. **Die langsame Zeit:** Hafen und Boot, Rumpler, Libelle und Ballon ohne Feuer, Zeitraffer für Wege (Fragen 32, 33).
6. **Der Hüpfer:** Kapsel, Feuerwerk, Notizbuch (Frage 28).
7. **Stufe 7, Schiffbau:** Teile am Falken, dann der Hangar (Fragen 31, 32, G0).

<a id="messbar"></a>
## 5. Die Zahlen, die der Spieler misst (Stufe A, E4)

Nur diese brauchen Quelle, Skript und Test. Alles andere in der Weltkarte darf auf B oder C stehen bleiben.

| Zahl | Knoten | Wo der Spieler sie misst |
|---|---|---|
| g am Boden, R, Bahn- und Fluchtgeschwindigkeit | F2 | Fall, Pendel, Bahn |
| Bodendruck, Dichte, Schall | L0, L2 | Barometer, Echo, Flug |
| Skalenhöhe, Temperaturgradient trocken und feucht | L2 | Berg mit Thermometer und Barometer |
| Bodentemperatur, Tag–Nacht-Unterschied | L5 | Thermometer |
| Hydratgrenze (Höhe) | L8 | Hydratgletscher am Hang |
| O₂-Anteil | L0 | Gasprobe |
| Tag, Jahr, Sternwinkel | P2, F4 | Uhr, Schatten |
| Kondensation von Xenon an Gipfeln (ja oder nein) | L3 | Nebel und Tau am Gipfel |

L3 ist die einzige Zeile ohne Rechnung: Die Tropopause ist offen ([Abschnitt 6](#raetselbank)). Sie wird in Scheibe 3 gebraucht und dort innerhalb einer Sitzung gerechnet oder gesetzt.

<a id="raetselbank"></a>
## 6. Eingangsliste auflösen, Rätselbank

Was mit jeder Zeile der Eingangsliste geschah (aufgelöst 19. Dezember 2026; Wortlaut im [Archiv](weltenbau-archiv.md#eingangsliste-der-weltkarte-aufgelöst-19-dezember-2026)):

| Befund | Wohin |
|---|---|
| Heizung der Oberschicht bei 10¹⁹–6·10¹⁹ m⁻³, Setzung W ohne Anteil, Abschirmung des O durch Xenon, Wiederverbindungsrate | **gesetzt:** W gilt, L1 hält. Nicht messbar, Rechnung ruht |
| Blinde Zweitprüfungen A, B, C | **entfallen** (E4); Stufe B genügt |
| Spektrum, F10, Kohlenstoff als Redox, fehlende Setzungen in Weltenbau 2, Phase 0, F6 und `HEAT_TOLERANCE` | **erledigt**, streichen |
| Hydratgrenze feucht, Gletscher-Abschluss | **gesetzt** (300 m, Flächenregel); die feuchte Grenze geht nach Scheibe 2.1 |
| Xenon nicht ideal (5–8 %) | **Scheibe 2.1** (messbar) |
| Kältefalle gegen Tropopause | **Scheibe 3.3**, auf Abruf |
| Feuerfenster 0,7–6 % O₂ | **gesetzt** (T1, 1 % O₂) |
| Fragen 78, 80, 81 (XUV-Einfangfläche, „Ab Ballon gesamt“, Pfeil F2 → F4) | 80 bei Scheibe 6 (Reisekosten sichtbar); 78 und 81 ruhen |
| Liste der Fenster (Methode, Nachtrag 7 H) | **abgelehnt**, ersetzt durch Regel 1 |

**Rätselbank:** Kandidaten für Funde, keine Rechenaufträge.
- Der Stern ist zu leicht, um zu leuchten (F5).
- Woher kommt das viele Xenon im Stein (F10)?
- Xenon betäubt bei 10 bar etwa 15× über der irdischen Schwelle: Wie sind die Bewohner dagegen gebaut?
- Warum ist die kalte Schwester trocken?
- Der gefallene Mond im Gestein.
- Das Meer war einmal größer.
- Ausfrieren von Xenon bei ~220 K und Rekuperatoröfen als Weg zu hoher Hitze ohne Feuer (Frage 69).

## 7. Zurückgestellt

Unverändert aus der alten Fassung, nicht vor Scheibe 4:

- **Tiefe Chemie:** Strahlungs- und Konvektionssäule über die Tropopause hinaus, N-Körper über 1 Mrd a, Radien der Riesen (Fragen 76, 77).
- **Leben:** Zeit und Stickstoff (B9, Frage 66), Pflanzenfarbe (Frage 67), Kultur ohne Feuer (Frage 69).
- **Multiversum und Mehrspieler** (Fragen 74, 3, 4): später, Godot-Fassung.
- **Namen der Mannschaft** (Frage 71), **Gamepad, Refraktion** (Frage 16, Wunschliste).

## 8. Arbeitsweise je Sitzung

1. Lesen: README, diese Datei; den Weltenbau nur für den Abschnitt, den die Aufgabe braucht.
2. **Eine Aufgabe** aus der ersten offenen Scheibe. „Fertig“ steht in der Tabelle.
3. Rechnungen nur nach [Regel 1 und 2](#regeln), in `pruefung/r3/<name>/` mit `README.md`.
4. Fragen an den Spieler als Spielfragen mit Vorschlag (Regel 5).
5. Am Ende: erledigte Zeile hier streichen, Commit.

## Nachtrag 0.6.80 (19.12.2026): Karte und Automatik

Vom Spieler gemeldet und umgesetzt: (1) Bahnstücke um den Körper, den das Schiff gerade umkreist (und um dessen Monde), werden relativ zu dessen **jetziger** Lage gezeichnet, nicht mehr dort, wo der Planet beim Manöver sein wird; (2) Beschriftungen zitterten, weil die Kameramatrix erst nach dem Projizieren aktualisiert wurde (`updateMatrixWorld` vorher); (3) auf- und absteigender Knoten (AN grün, DN rot, Bezugsebene y = 0); (4) Pfeile für Schiff und Ziel bei der nächsten Annäherung; (5) Manövergriffe lassen sich auch zurückschieben (wirkt ein Viertel so stark gegen die Richtung); (6) zehn Knöpfe neben der Navball: Stabilisieren, Prograde, Retrograde, Normal, Antinormal, Radial aus/ein, Ziel, Gegen das Ziel, Manöver. **Nicht im Spiel geprüft:** das Verhalten der Bahn nach einem Manöver (1), das Zittern (2), die Pfeile und Knoten (3, 4) und das Ausrichten im Flug; geprüft sind nur Typen, Tests und ein Rauchtest (`scripts/karte.mjs`: Knöpfe da, Prograde schaltet, keine Konsolenfehler). Die Ebene für AN/DN ist die Systemebene, nicht die Äquatorebene des Planeten. `npm run messung` für 0.6.80 nicht gelaufen.

## Nachtrag 0.6.82 (19.12.2026)

Flugzeuge (Falke, Hyper-Falke, Libelle) starten im Raumfahrtzentrum standardmäßig auf der **Startbahn** (beim Wechsel des Fahrzeugs wird wieder der erste Startplatz gewählt). Die Monde heißen **Schönheit** (zweiter) und **Krümel** (dritter); Krümel ist nicht mehr verborgen, damit man ihn besuchen kann. Wind: siehe 2.2.

## Nachtrag 0.6.83 (19.12.2026)

Karte: Bahnstücke nach dem Verlassen einer Einflusssphäre (z. B. von Kiesel aus um Grünhafen) werden um den **jetzigen** Ort des Planeten gezeichnet, nicht dort, wo er dann sein wird (das ganze lokale System: Planet und seine Monde). Navball: Nasenzeichen wie im Wunschbild (Spitze von oben, kleine Spitze von der Leiste). **Nicht im Spiel geprüft:** der Austritt aus Kiesel auf der Karte; die Form des Nasenzeichens nur im Rauchtest-Bild (kleine Navball), nicht im Maßstab des Wunschbilds.

## Nachtrag 0.6.86 (20.12.2026)

**2.3:** Der Tag von Newton ist jetzt der des Weltblatts: eine Drehung gegen die Sterne in 5 h (Mittel von `SET.dayH`, rückwärts wie bisher; vorher 30 Minuten der alten Welt), Sonnentag bei Vor- und Rückwärtsdrehung in 4–6 h. Jahr (25 d, 100–150 Tage Grünhafens) und Leuchtkörper (0,75°) stimmten schon und sind jetzt getestet (`world2.test.ts`, die drei `it.todo` sind weg). Die Achsneigung ist noch 22,5° der alten Welt; das Weltblatt sagt, die Gezeiten trieben sie gegen 0° oder 180° – **offen, nicht entschieden**.

**Raumfahrtzentrum tief am Ufer** (Wunsch des Spielers): der Landeplatz liegt bei Newton auf ~215 m (8,9 bar statt 4,9 bar auf 1 357 m). Dafür `padMin`/`padTarget` in `BodyData` (die alten Größen bleiben unverändert); die Startbahn wurde neu gesetzt und ist da. Weitere Zentren auf Bergen (Raketenplatz, Startbahn für Raumflugzeuge über der dicken Luft) sind **zurückgestellt bis zur späteren Technik** (Auto, Ballon, mindestens zwei Zentren). **Nicht geprüft:** das Gelände rund um den neuen Platz im Detail (Wege, Wald, Kiesel-Landung), `check.test.ts` läuft bei Last in die Zeitgrenze (allein mit längerer Zeit grün).

## Nachtrag 0.6.87 (20.12.2026)

Auf Wunsch des Spielers dreht Newton jetzt **vorwärts** (mit seiner Bahn; Norden bei −y) und die Achse steht fast aufrecht (**5°**, vorher 22,5°). Gefunden habe ich dazu **keine ausdrückliche Entscheidung**: `weltenbau.md` sagt „Ob Grünhafen vor- oder rückwärts dreht, ist frei“; die Rückwärtsdrehung stammt aus der alten Welt (Sonnengezeiten, [plan.md](plan.md#drehung)), und die neue Welt hat die Anomalie im Leuchtkörper. Kiesel und Schönheit laufen mit der Drehung (i = 0), Krümel bleibt rückläufig (150°). **Folge für Kiesel:** 500 km liegen innerhalb des synchronen Radius (~690 km bei 5 h); bei vorwärts drehendem Planeten fällt er nach der Gezeitenregel langsam nach innen (nicht gerechnet, vgl. Weltkarte 5.2 Punkt 18 für die alte Welt). **Nicht geprüft:** Sonnenstand und Jahreszeiten (kaum noch), Lage des Landeplatzes gegen die neue Neigung im Spiel.
