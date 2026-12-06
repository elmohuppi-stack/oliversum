# Oliversum – Plan

Stand: 6. Dezember 2026. Dieses Dokument hält fest, was entschieden ist, wie das Spiel aufgebaut wird und in welcher Reihenfolge es entsteht. Es wird mit jeder Ausbaustufe fortgeschrieben.

## 1. Idee

Ein kleines Sonnensystem zum Erkunden im Browser, in 3D. Eine Sonne, dicht darum kreisende kleine Planeten und Monde, ein VTOL-Raumschiff. Man startet auf einem erdähnlichen Heimatplaneten, hebt ab und fliegt überall hin: auf andere Planeten, in Umlaufbahnen, durch das ganze System.

Vorbilder für das Spielgefühl sind Outer Wilds (kleines, handgemachtes System, Erkunden aus Neugier) sowie Kerbal Space Program und Spaceflight Simulator (Orbitalmechanik, die man beim Spielen intuitiv lernt). Wir übernehmen nur die Spielideen. Planeten, Namen, Schiffe und Grafik sind eigene Entwürfe.

**Bewusst nicht dabei:** Zeitschleife, Sonnenexplosion, Alien-Geschichte und Kämpfe.

## 1a. Seele des Spiels

Jede neue Idee wird an diesem Abschnitt gemessen: Dient sie der Seele des Spiels, oder ist sie nur „schön zu haben“?

- **Multiversum: Weite und Stille.** Man reist durch unendlich viele Sonnensysteme. Sie sind generiert, sollen sich aber anfühlen wie ein echtes, weites Universum. Man ist allein, es ist still, und jedes System ist ein Ort, an dem vorher niemand war.
- **Standard-System: bewusst noch offen.** Zwei Richtungen ziehen, und die Entscheidung fällt später:
  - *Heimathafen und Pionier:* ein vertrautes System, das man mit Stationen, Aufträgen und Versorgung nach und nach erschließt.
  - *Neugier, Verstehen und Meisterschaft der Bahnen:* eine Mischung aus Outer Wilds und KSP. Man erkundet aus Neugier, versteht das System, und gute Bahnen sind die eigentliche Belohnung.

  Die Spannung ist gewollt festgehalten. Bis sie aufgelöst ist, gilt: Bausteine, die **beiden** Richtungen dienen (Karte, Bahnen, Speichern, Generator), haben Vorrang. Was nur einer Richtung dient (zum Beispiel Aufträge oder eine Geschichte zum Entdecken), wartet.

## 2. Entscheidungen

| Thema | Entscheidung |
|---|---|
| Engine | Three.js, nicht Phaser (Phaser ist 2D) |
| Projekt | eigenes Repository `oliversum`, getrennt von der Spielesammlung. Das fertige Spiel kann dort trotzdem als Kachel erscheinen. |
| Plattform | Desktop mit Maus und Tastatur, Gamepad optional. Keine Touch-Steuerung. |
| Grafikstil | **C – Halbrealistisch**: feine Oberflächen, metallisches Schiff, Lichtstreuung am Planetenrand, schwarzer Weltraum mit dichtem Sternenhimmel, technisches HUD mit dünnen Linien |
| Schwerkraft | Einflusssphären („patched conics“) wie in KSP. Es zieht immer genau ein Körper. |
| Planetenbahnen | feste Kreisbahnen, exakt aus der Zeit berechnet. Planeten bewegen sich. Monde kreisen um ihren Planeten (noch nicht gebaut). Planeten drehen sich noch nicht um sich selbst. |
| Maßstab | echter Maßstab, auch in der Systemansicht. Ring und eigenes Symbol halten jeden Körper sichtbar. |
| Spielmodi | *Standard*: ein von Hand gepflegtes System. *Multiversum*: System und Planeten aus einem Seed, jedes Mal neu. Die Trennung kommt erst, wenn die Grundlagen stehen (siehe Ausbaustufen). |
| Zu Fuß | kommt später (Astronaut). Die Architektur ist von Anfang an darauf ausgelegt. |
| Treibstoff | begrenzt. Stationen haben einen eigenen Vorrat, später auch Sammeln, Herstellung und Aufträge. |
| Schiff | **Falke** ist das Hauptschiff. Weitere Schiffe (eigene Ideen) kommen später dazu. |
| Sprache | **TypeScript** für das Spiel. Die Mockups bleiben JavaScript. |

## 3. Maßstab und System

Alle Zahlen sind Startwerte und werden beim Spielen nachgestimmt.

| Größe | Wert |
|---|---|
| Sonne | Radius 5 000 m, GM = 5,64 · 10⁸ m³/s² |
| Planeten | Radius 1 000–3 000 m, Oberflächenschwerkraft 5–12 m/s² |
| Monde | Radius 400–800 m |
| Bahnradien | etwa 20 bis 105 km |
| Umlaufzeiten | etwa 12,5 Minuten (innen) bis 2,5 Stunden (außen) |
| Flug zum Nachbarplaneten | 20 km: knapp 2 Minuten bei 200 m/s; Hohmann-Transfer Grünhafen → Dünenkamm: etwa 26 Minuten, also nur mit Zeitraffer sinnvoll |

Die Tabelle gilt für die Größe „Groß“; „Mittel“ (×0,35) und „Klein“ (×0,1) skalieren alles mit, die Schwerkraft am Boden bleibt. Zum Experimentieren gibt es außerdem „Ein kleines bisschen kleiner“ (×0,025, Grünhafen 65 m Radius) und „Ein kleines bisschen größer“ (×10, Grünhafen 26 km Radius). Nach dem ersten Ausprobieren wurde alles zehnmal größer (6.12.2026). Schiff, Bäume und Gebäude behalten ihre echte Größe, die Schwerkraft an jeder Oberfläche bleibt gleich (GM also hundertmal größer). Damit werden Bahngeschwindigkeiten etwa dreimal, Umlaufzeiten etwa dreimal so groß. Für Stufe 3 heißt das: Zeitraffer oder schnellere Antriebe einplanen.

**Das Standard-System** (Arbeitsstand, in den Mockups so umgesetzt):

| Körper | Art | Radius | Bahn | Besonderheit |
|---|---|---|---|---|
| Sonne | Stern | 5 000 m | – | leuchtend, zu nah heran beschädigt das Schiff |
| Glutstein | Vulkanplanet | 1 100 m | 20 km | Lavaseen, drei Vulkane, rauchige Atmosphäre |
| Grünhafen | Heimatplanet | 2 600 m | 42 km | Meere, Wälder, Berge, Landeplatz mit Tankstation, Wohnkuppeln, Antenne |
| Kiesel | Mond von Grünhafen | 550 m | 6,5 km um Grünhafen | Kraterlandschaft |
| Dünenkamm | Wüstenplanet | 2 000 m | 62 km | Tafelberge mit Gesteinsschichten, Canyons, Dünenfelder |
| Frostkern | Eisplanet | 1 700 m | 82 km | Gletscherspalten, Eisnadeln, sechs Geysire |
| Ringfels | Ringplanet | 2 400 m | 105 km | Hochebenen, Ringsystem mit Lücke |
| Wanderer | Komet | 300 m | Ellipse, a = 68 km, e = 0,66, geneigt | Schweif zeigt von der Sonne weg |

## 4. Schwerkraft und Bahnen

**Warum Einflusssphären und keine n-Körper-Simulation:** Die Kraft vieler Körper auf ein Schiff zu summieren wäre billig. Teuer und unzuverlässig wird bei n Körpern aber die *Vorhersage der Flugbahn*: Sie müsste in jedem Frame Tausende Schritte vorausrechnen, und das Ergebnis ist chaotisch. Mit Einflusssphären ist die Bahn eine exakte Ellipse oder Hyperbel (Kepler), in einem Schritt berechnet und beliebig weit voraus gültig. Auch Outer Wilds nutzt Einflusssphären statt n-Körper ([PC Gamer](https://pcgamer.com/how-to-build-a-black-hole)).

**Regeln:**
- Einflussradius: r_SOI = a · (m / M)^(2/5). Planeten liegen in der Sphäre der Sonne, Monde in der ihres Planeten.
- Das Schiff rechnet immer im Bezugssystem seines aktuellen Körpers. Beim Übertritt werden Position und Geschwindigkeit umgerechnet, ohne Sprung.
- Ohne Schub läuft das Schiff „auf Schienen“ auf seinem Kegelschnitt, ohne Drift. Mit Schub oder in Bodennähe wird numerisch integriert und danach die Bahn neu bestimmt.
- Rechenschwäche großer Zahlen wird vermieden: gerechnet wird relativ zum aktuellen Körper, gezeichnet relativ zur Kamera („floating origin“).
- Planeten mit Atmosphäre bremsen mit etwas Luftwiderstand. Das hilft beim Landen. Wasser bremst genauso, nur viel stärker; es ist kein Boden.
- Bekannter Nachteil: Am Rand einer Sphäre springt die Beschleunigung, weil die Anziehung des einen Körpers wegfällt und die des anderen dazukommt. Position und Geschwindigkeit bleiben dabei stetig, nur die Krümmung der Bahn knickt. Bei Grünhafen (Sphäre etwa 17 km) beträgt der Sprung etwa 0,2 bis 0,5 m/s², also 1 bis 3 % des Haupttriebwerks. Das ist relativ mehr als in KSP, weil unser System so dicht ist, im Spiel aber nicht zu spüren. Und weil Spiel und Vorhersage dasselbe Modell rechnen, stimmt die Vorhersage trotzdem exakt.

**Karte (Taste M):**
- Draufsicht auf das System mit Planetenbahnen und Einflusssphären.
- Die vorhergesagte Flugbahn wird über mehrere Sphären fortgesetzt. Ein Sphären-Eintritt wird gefunden, indem man Punkte auf der Bahn mit der Position des Planeten *zum selben Zeitpunkt* vergleicht.
- Markiert sind die nächste Annäherung, Ein- und Austritt aus den Sphären sowie Periapsis und Apoapsis. Das Ziel wird zweimal gezeigt: wo es jetzt ist und wo es bei der Ankunft sein wird. Genau das fehlt in Outer Wilds.
- Ein Körper lässt sich als Ziel wählen. Bahn und Marker erscheinen dann auch im HUD.
- Später: geplante Manöver wie in KSP.

**Stand der Karte (gebaut):** Systemansicht im echten Maßstab mit Symbolen, Bahnen und Einflussbereichen. Die Ansicht kreist um das Schiff oder einen Körper (Tab). Die Vorhersage läuft über bis zu vier Abschnitte und mehrere Einflussbereiche, mit Periapsis, Apoapsis, Austritt, Eintritt und Aufprall. Ein Ziel (T oder Liste) zeigt die nächste Annäherung, das Ziel jetzt und bei der Annäherung, und einen Ziel-Marker mit Abstand und Annäherungsgeschwindigkeit im HUD. Die Vorhersage rechnet ohne Schub und ohne Luftwiderstand; der Teil der Bahn in einer Atmosphäre ist rot markiert.

**Orientierung und Flughilfen (gebaut), eine Mischung aus KSP und Outer Wilds:** Bei kleinen Planeten fehlte die Orientierung, bei großen dominieren die Bahnkräfte. Deshalb:
- *Navball* (KSP): Horizont, Kurs und Neigung, Marker für prograd, retrograd, normal, radial und das Ziel. Bezug ist der Körper, in dessen Einflussbereich man ist; B schaltet auf das Ziel um. Pro- und Retrograd erscheinen auch im Bild.
- *Ziel anklicken* (Outer Wilds): T wählt den Planeten in der Bildmitte, in der Karte auch ein Klick auf den Namen. Das HUD zeigt Abstand, Annäherung und die seitliche Geschwindigkeit.
- *Abgleich* (G halten): bleibt relativ zum Ziel stehen.
- *Ziel-Anzeige* (Outer Wilds): um das Zielsymbol Balken und Zahlen für die eigene Bewegung relativ zum Ziel nach links/rechts und oben/unten, dazu die Annäherung.
- *Autopilot* (R) wie in Outer Wilds: beschleunigen, gleiten, bremsen, vor dem Ziel anhalten. Er plant, als gäbe es keine Schwerkraft. Seitliche Abweichung gleicht er nur beim Beschleunigen aus; beim Gleiten korrigiert er nicht, beim Bremsen nur entlang der Sichtlinie. Drift durch die Sonne bleibt also bei der Ankunft übrig. Liegt ein Körper auf der Linie, startet er nicht.
- *Zeitraffer* (Komma, Punkt: 1×, 5×, 25×, 100×, 1000×): nur ohne Schub, nicht im Schweben und nicht in der Atmosphäre. Er hält beim Wechsel des Einflussbereichs, vor der Atmosphäre, nah am Boden und bei einer nahen Begegnung mit dem Ziel.

## 5. Schiff und Flugmodell

- **Zwei Schubmodi:**
  - *Schweben*: Die Triebwerke zeigen nach unten, das Schiff hält die Höhe und richtet sich zum Boden aus. Für Start, Landung und Tiefflug.
  - *Flug*: Newton-Physik in 6 Achsen, die Triebwerke zeigen nach hinten.
- **Flughilfen:** Geschwindigkeit an das Ziel angleichen (Taste halten), Landehilfe, Markierungen für Ziel und Flugrichtung im HUD.
- **Schäden:** Eine harte Landung oder ein Flug in die Sonne beschädigt die Hülle. Nach drei Treffern startet man am letzten Landeplatz neu. Es gibt kein Game Over.
- **Treibstoff:** begrenzter Tank. Schub verbraucht Treibstoff, Schweben in Bodennähe wenig. Eine kleine Notreserve und ein Notruf (zurück zur Basis, Entdeckungen bleiben erhalten) verhindern, dass man hilflos treibt. Begrenzter Treibstoff lässt sich in den Einstellungen abschalten.
- **Entwürfe in den Mockups:**
  - **Falke** (Mehrzweck, **Hauptschiff**): Deltaflügel, zwei schwenkbare Gondeln
  - **Kranich** (Transport und Rettung): hoher gerader Flügel, Mantelpropeller, T-Leitwerk, Laderampe
  - **Pfeil** (Abfangjäger): Nurflügler mit Hubgebläsen und Haupttriebwerk, V-Leitwerk
  - **Hornisse** (kompakt): vier schwenkbare Gondeln, Kufen
- Gebaut wird zuerst nur der Falke. Kranich, Pfeil und Hornisse bleiben Entwürfe. Weitere Schiffe kommen später, das Flugmodell soll dafür Werte je Schiff (Masse, Schub, Gondeln) aus Daten lesen.
- **Steuerung (Stand Stufe 2, noch zum Ausprobieren):** Standard ist nur Tastatur, wahlweise Maus als Steuerknüppel. Alle Tasten sind änderbar. Belegung siehe README. Drei Modi: Schweben (Autopilot), Flug (Pilot) und Ganzkontrolle (sechs Achsen von Hand). F bremst (später: Geschwindigkeit an das Ziel angleichen), N Notruf, später M Karte. Hinweis: Unter Windows schließt Strg+W den Browser-Tab. Wer dort spielt, sollte „sinken“ umbelegen.
- **Physik des Schiffs:** Starrkörper mit Trägheit. Die Lageregelung strebt die gewünschte Lage an, ist aber nicht daran gekoppelt: Stöße wirbeln das Schiff herum, das Fahrwerk federt.

## 6. Oberflächen

- Jede Oberfläche ist eine Höhenfunktion über der Einheitskugel: Rauschen (fBm, Grate), Krater, Terrassen, Canyons, dazu von Hand gesetzte Orte. Aus **derselben Funktion** entstehen das Mesh und die Kollision. Eine Physik-Bibliothek ist nicht nötig.
- Das Mesh ist eine Cube-Sphere mit Farben je Ecke nach Höhe und Steigung. Im Spiel wird es in **Kacheln mit Detailstufen** aufgebaut, weil der Astronaut später aus 1,8 m Augenhöhe feinere Oberflächen braucht.
- Landeplätze werden aus Daten gesucht und eingeebnet. Beispiel: Grünhafen sucht festes Tiefland auf der Tagseite.
- Zum Erkunden bekommt jeder Planet 3–5 **Orte** (Höhle, Steinbogen, Geysirfeld, Wrack …). Ein Logbuch zählt die Entdeckungen, zum Beispiel „12 / 24 entdeckt“. Eine Geschichte gibt es nicht.

## 7. Spielmodi

- **Standard:** Das System ist eine Datendatei (Sonne, Körper, Bahnen, Seeds, Rauschparameter, gesetzte Orte) und wird von Hand verfeinert wie eine Karte.
- **Multiversum:** Ein Generator erzeugt aus einem Seed dieselbe Datenstruktur, mit Regeln für Abstände, Größen und Arten. Danach läuft beides durch denselben Code.

## 8. Stationen, Rohstoffe und Aufträge (später)

- Stationen sind eigene Objekte mit Vorrat an Treibstoff und Rohstoffen, auch wenn das in Stufe 4 noch nicht genutzt wird.
- Stationen weit draußen oder an unwirtlichen Orten haben wenig oder keinen Treibstoff. Dort hilft der Spieler mit gesammelten Rohstoffen bei der Herstellung, zum Beispiel mit Eis von Frostkern oder Gas aus dem Kometenschweif.
- Stationen vergeben Aufträge: Rohstoffe sammeln, wissenschaftliche Messungen.

## 9. Architektur

So angelegt, dass spätere Stufen nichts umbauen müssen:

- **Gemeinsame Physik:** Schwerkraft, Bezugssystem und Bodenkollision liegen in einem eigenen Modul. Schiff und Astronaut sind nur zwei verschiedene Steuerungen. Kamera und Eingabe sind davon getrennt, Ein- und Aussteigen wechselt nur die aktive Steuerung.
- **Daten statt Code** für das System: Beide Spielmodi erzeugen dieselbe Struktur.
- **Bahnmechanik als reine Funktionen** (Kepler, Einflussradien, Kegelschnitt aus Zustand und zurück, Vorhersage), damit sie sich gut testen lassen.

**Technik:**
- Vite als Entwicklungsserver und für das Build, Three.js aus npm, ES-Module, TypeScript (strict).
- Vitest für die Bahnmechanik. `tsc --noEmit` prüft die Typen, Vite selbst übersetzt nur.
- Nichts von fremden Servern laden: Schriften und Bibliotheken werden mit ausgeliefert. Das gilt auch, wenn das Spiel in der Spielesammlung erscheint.
- Speichern (Spielstände, Einstellungen, später Entdeckungen) im `localStorage`.

Mögliche Ordnerstruktur:

```
src/
  main.ts            Start, Schleife
  orbit/             Kepler, SOI, Vorhersage (getestet)
  world/             System-Daten, Generator (Multiversum), Planeten-Meshes, Kacheln
  physics/           Bezugssysteme, Integration, Bodenkollision
  ship/              Modell, Flugmodell, Treibstoff
  ui/                HUD, Karte, Logbuch, Menüs
  systems/standard.ts
```

## 10. Ausbaustufen

Jede Stufe bekommt vor dem Bauen einen eigenen, kurzen Plan.

1. ✅ **Stil-Mockups** (`mockups/`): drei Stile, fünf Ansichten, vier Schiffsentwürfe, Planeten-Markierungen. Stil C ist gewählt.
2. ✅ **Flugprototyp:** Vite-Projekt, ein Planet, Schiff mit Schweben und Flug, Schwerkraft, Bodenkollision, Landen. Plan und Umfang: [stufen/2-flugprototyp.md](stufen/2-flugprototyp.md). Vorgezogen: Glutstein, Dünenkamm und Frostkern als feststehende Planeten mit Einflussbereichen, Planetengröße Klein/Mittel/Groß einstellbar.
3. **Grundlagen** (neu geordnet am 6. Dezember 2026). Die Trennung in Standard und Multiversum ergibt erst Sinn, wenn diese Bausteine stehen. Einiges aus dem Generator wird deshalb vorgezogen, weil das Ausprobieren von Planeten in verschiedenen Größen viel wert ist:
   1. ✅ **Karte und Sonnensystem:** Planeten kreisen um die Sonne, die Sonne zieht außerhalb aller Einflussbereiche, Übertritte zwischen den Bereichen, Karte mit Vorhersage und Ziel. Der Mond um Grünhafen ist bewusst weggelassen.
   2. ✅ **Orientierung und Flughilfen:** Navball, Ziel im Bild wählen, Abgleich, Autopilot, Zeitraffer (vorgezogen aus Stufe 4).
   3. ✅ **Flugmodell in der Atmosphäre** (eingeschoben am 6. Dezember 2026, weil „Groß“ die wichtigste Größe ist und dort der Flug in der Luft viel vom Spielen ausmacht): Der Falke ist ein SSTO-Flugzeug mit VTOL. Flügel mit Auftrieb und Strömungsabriss, Widerstand je Achse („Drag-Würfel“ wie in KSP), das Schiff dreht sich in den Fahrtwind. Räder: rollen, lenken, bremsen. Eine 1 km lange Startbahn neben der Basis. Leichte Berührungen schaden nicht mehr. Danach: Grünhafen bekommt echte Gebirge (Gipfel bis etwa 1000 m, Flanken mit Graten und Rinnen, Fels an steilen Hängen, kaum Hänge über 45°), das Schiff hält härtere Stöße aus (Fahrwerk 11 m/s, Rumpf 9 m/s, Totalschaden ab 30 m/s), eine Explosion mit einer Sekunde Pause am Unglücksort vor dem Neustart, und R hält in der Luft ohne Ziel den Kurs (Richtung, Höhe, Tempo). X schaltet die Kamera um: festgebunden, mitgeführt, frei. Danach: Grünhafen bekommt statt einzelner Riesenberge Bergketten aus vielen kleineren Gipfeln (bis etwa 350 m), die sich aneinanderreihen, abbrechen und ineinander übergehen. Manöverknoten wie in KSP: Klick auf die Bahn in der Karte, sechs Griffe und ein Feld für die genauen Werte, mehrere Knoten hintereinander, Countdown und Richtung auf der Navball, Enter richtet das Schiff aus, den Schub gibt man selbst; der Zeitraffer hält 10 s vor dem Brennen.
   4. ✅ **Spielstände speichern:** überall, auch im Flug (Spielzeit und damit die Stellung der Planeten, Bezugskörper, Ort, Tempo, Lage, Drehung, Modus, Hülle, Ziel). Automatisch alle 30 Sekunden und beim Pausieren, „Fortsetzen“ im Startmenü, benannte Spielstände im Menü, Schnellspeichern mit F5 und F9, Herunterladen und Einlesen als `.json`. Ein Spielstand einer anderen Planetengröße baut die Welt in dieser Größe neu auf. Das Format hat eine Versionsnummer, damit später der Samen des Generators dazukommen kann.
   5. **Planeten und Systeme erzeugen,** mit fließendem Übergang zwischen zufällig und von Hand gebaut.
4. **Standard-System und Multiversum trennen**, je nach Entscheidung in Abschnitt 1a. Dazu Tag und Nacht (mit der Drehung der Planeten), Logbuch.
5. **Treibstoff und Stationen** mit eigenem Vorrat, Notruf.
6. **Astronaut zu Fuß:** feinere Detailstufen, Ein- und Aussteigen.
7. **Rohstoffe, Herstellung, Aufträge.**

## 11. Prüfen

- Jede Stufe läuft im Browser ohne Fehler in der Konsole und mit 60 fps auf einem aktuellen Mac.
- Die Bahnmechanik hat Tests. Zum Beispiel muss eine vorhergesagte Bahn mit der numerisch geflogenen Bahn übereinstimmen.
- Screenshots der Ansichten entstehen automatisch mit Headless Chrome (Puppeteer), wie bei den Mockups.
