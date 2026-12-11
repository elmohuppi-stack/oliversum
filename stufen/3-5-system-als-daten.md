# Stufe 3.5 – System als Daten, Generator als Werkzeug

> Abgeschlossene Stufe (Protokoll). Beschreibt den Code im alten Maßstab; Weltaussagen sind überholt – es gilt [weltkarte.md](../weltkarte.md) und [weltenbau.md](../weltenbau.md). Aktueller Stand des Codes: [plan.md](../plan.md).

Stand: 7. Dezember 2026. Kurzer Plan für Schritt 3.5 aus [plan.md](../plan.md), Abschnitt 10. Hintergrund in Abschnitt 1a (Seele) und Abschnitt 7 (Multiversum-Generator).

## Ziel

Ein Sternsystem ist **reine Daten**: Stern, Körper, Parameter, Seeds. Ein Generator erzeugt solche Daten aus einem Seed, wobei gesperrte Werte stehen bleiben. Ein Entwickler-Panel im Spiel zeigt die Daten, lässt sie ändern und würfeln und baut die Welt danach neu.

Wozu: Die Bandbreite des Spiels ausprobieren (ein Spielplatz-Mond neben einem großen Außenplaneten, ein dichtes oder weites System) und das Standard-System **mit diesem Werkzeug** weiterbauen. Es geht um ein Werkzeug, nicht um ein Menü für Spieler.

## Ausgangslage im Code

- Jeder Planet ist ein eigenes Rezept in `src/systems/standard.ts`: eine Höhenfunktion, eine Farbfunktion und eine Regel für den Landeplatz, alles mit fest eingetragenen Zahlen.
- `main.ts` (`buildPlace`) wählt Bäume, Steine, Eisnadeln, Basis und Leuchtmast über die ID des Planeten (`'home'`, `'glut'` …).
- Die Größen (Klein bis „ein kleines bisschen größer“) sind ein globaler Faktor `k`. Ein Wechsel lädt die Seite neu.
- Der Spielstand speichert die Größe. Das Format hat eine Versionsnummer, damit später ein Seed dazukommen kann.
- Planeten fahren auf Kreisbahnen, es gibt keine Monde. Einflussbereiche haben nur zwei Ebenen: Sonne und Planet.

## Umfang

**Dabei:**

1. **Planetenarten statt Rezepte.** Die vier Rezepte werden zu vier Arten mit Parametern: *erdähnlich* (bisher Grünhafen), *vulkanisch* (Glutstein), *Wüste* (Dünenkamm), *Eis* (Frostkern). Die fest eingetragenen Zahlen (Höhe der Gebirge, Anteil Land, Zahl der Vulkane, Tiefe der Canyons …) werden Parameter mit den heutigen Werten als Standard. Seeds für das Rauschen werden ein Parameter je Körper.
2. **Datenformat** (`SystemData`, als JSON speicherbar):
   - Stern: Radius, Schwerkraft am Boden.
   - Maßstab `scale` (der heutige Faktor `k`).
   - Körper: ID, Name, Art, Seed, Radius, Schwerkraft am Boden, Bahnradius, Phase, Atmosphäre (an/aus, Höhe, Dichte, Farben), Meer (an/aus, Größe), Basis ja/nein, Farbe des Leuchtmasts, die Parameter der Art.
   - Ein Feld `parent` für Monde gibt es von Anfang an, auch wenn Monde erst später gebaut werden.
3. **Das Standard-System als Datei** in diesem Format. Es muss **genau** dieselbe Welt ergeben wie heute (siehe Prüfen).
4. **`buildPlace` nach Art statt nach ID:** Bäume und Steine je Art, Basis und Startbahn dort, wo `base` gesetzt ist, sonst ein Leuchtmast.
5. **Abgeleitete Werte** für jeden Körper, im Panel sichtbar: Einflussbereich, Orbit am Boden, Fluchtgeschwindigkeit, Umlaufzeit, Bahngeschwindigkeit, Delta-v für den sparsamen Flug vom Heimatplaneten (dieselbe Rechnung wie in plan.md, Abschnitt 5), Dichte.
6. **Prüfung** des Systems:
   - *Fehler* (wird nicht gebaut): Körper im Stern oder näher als sein eigener Radius plus Abstand; Einflussbereich kleiner als etwa der doppelte Radius; Atmosphäre ragt über den Einflussbereich hinaus; kein Landeplatz gefunden; kein Heimatplanet mit Basis.
   - *Warnung* (wird gebaut): Einflussbereiche überlappen (das geht heute schon, der relativ nähere Körper gewinnt); Hänge über 50° auf mehr als 1 % der Fläche; Schwerkraft unter 5 m/s².
7. **Generator** `generate(seed, vorgaben)`:
   - Zahl der Planeten, Abstände (wachsend nach außen), Größen, Arten (vulkanisch eher innen, Eis eher außen), Atmosphäre und Meer nach Art, Phasen.
   - **Schlösser:** Jeder Wert eines Körpers und des Sterns lässt sich sperren. Gesperrte Werte bleiben, alle anderen kommen aus dem Seed.
   - Jeder Wert hat seinen **eigenen Zufallsstrom** aus Seed, Körper und Name des Werts. Sperren oder Entsperren eines Werts würfelt die anderen also nicht neu.
   - „Würfle ein paar dazu“: vorhandene Körper bleiben, neue kommen in die Lücken.
   - Erzeugte Systeme bestehen die Prüfung. Gelingt das nicht, würfelt der Generator die betroffenen Werte neu, höchstens einige Male, und meldet sonst den Grund.
8. **Entwickler-Panel** (eine Taste, etwa F2, und nur, wenn es in den Einstellungen eingeschaltet ist):
   - Seed des Systems mit Würfel-Knopf, Maßstab, Stern.
   - Liste der Körper. Je Wert: Eingabe oder Regler, Schloss, Würfel.
   - Körper hinzufügen und entfernen, Art wählen.
   - Abgeleitete Werte und die Meldungen der Prüfung.
   - „Anwenden“ speichert das System und lädt die Seite neu (wie heute beim Größenwechsel). „Zurück zum Standard“. Kopieren und Einfügen als JSON.
9. **Spielstand:** neue Formatversion. Der Spielstand enthält das ganze System als Daten (wenige KB). Alte Spielstände mit nur einer Größe laden weiter und ergeben das Standard-System in dieser Größe.
10. **Größen als Vorlagen:** Die heutigen fünf Größen sind das Standard-System mit fünf Werten für `scale`. Die Einstellung „Planetengröße“ bleibt, bis es das Hauptmenü gibt.

**Nicht dabei** (kommt später, siehe plan.md):
- Monde und verschachtelte Einflussbereiche, exzentrische Planetenbahnen, Drehung der Planeten, Gasplaneten.
- Neue Planetenarten außer dem Kraterkörper.
- Hauptmenü, Systemliste, schematische Bau-Ansicht, Oberfläche anmalen.
- Änderungen ohne Neuladen der Seite.
- Ferne Sterne.

## Reihenfolge

Jeder Schritt passt in ein bis zwei Sitzungen und lässt das Spiel spielbar.

1. **Schnappschuss-Test zuerst:** Für jeden heutigen Planeten werden Höhe und Farbe an etwa 2 000 festen Richtungen, Landeplatz, Startbahn, Einflussbereich und Bahn festgehalten. Dieser Test ist der Maßstab für alles Folgende.
2. **Arten mit Parametern** aus den Rezepten, Datenformat, Standard-System als Datei, `buildPlace` nach Art. Der Schnappschuss-Test bleibt grün.
3. **Abgeleitete Werte und Prüfung**, mit Tests (absichtlich kaputte Systeme werden erkannt).
4. **Generator mit Schlössern**, mit Tests: gleicher Seed ergibt dasselbe System, gesperrte Werte bleiben, ein entsperrter Wert ändert nur sich selbst, 200 zufällige Seeds bestehen alle die Prüfung.
5. **Entwickler-Panel und Spielstand.**
6. **Ausprobieren und messen:** zehn zufällige Systeme anspielen, die Zeit pro Bild bei „Groß“ messen wie in plan.md, Abschnitt 11.

## Stand (7. Dezember 2026): gebaut

- **Planetenarten** `erde`, `vulkan`, `wueste`, `eis` und neu `krater` in `src/systems/archetypes.ts`, Daten in `data.ts`, Bau in `system.ts`, das Standard-System als Datei in `standard.ts`. Bäume, Steine, Basis und Leuchtmast kommen aus der Art.
- **Schnappschuss-Test** (`snapshot.test.ts`): Das Standard-System ist in allen fünf Größen Zahl für Zahl dieselbe Welt wie vorher.
- **Prüfung** (`check.ts`): Fehler, Warnungen und Hinweise, dazu je Körper Orbit am Boden, Flucht, Einflussbereich, Umlauf, Δv und Flugzeit von daheim, Dichte (als Vielfaches der Erde: unsere kleinen Welten sind 1 500- bis 4 000-mal dichter), Meeresanteil und Anteil über 50°. Überlappende Einflussbereiche sind nur ein Hinweis; in kompakten Systemen sind sie normal. Steilhänge warnen ab 3 % der Fläche, knapp über Grünhafen (2,6 %).
- **Generator** (`generator.ts`): 3–7 Körper, Bahnen als geometrische Reihe, Art nach Abstand zum Stern, Höhen mit dem Radius skaliert (sonst werden kleine Körper zu steil), Namen aus Silben ohne Doppelte. Schlösser für jeden Wert, auch für Heimat und Zahl der Körper. Bei Fehlern werden nur die betroffenen Körper neu gewürfelt; von 40 Seeds brauchten 34 keine Nachbesserung, einer fünf Runden.
- **Entwickler-Panel** (`src/ui/devpanel.ts`): in den Einstellungen einschalten, dann F2. System würfeln, Körper würfeln oder von Hand anlegen, Schloss je Wert, Prüfung live, JSON zum Kopieren und Einfügen, Anwenden lädt neu, Zurück zum Standard-System.
- **Spielstand** Format 2: Ein eigenes System reist im Spielstand mit. Format-1-Stände laden weiter (Standard-System). Die Planetengröße im Menü setzt beim eigenen System dessen Maßstab.
- **Gemessen** im Wechsel mit dem Stand vor dem Umbau (dreimal je, bei „Groß“): Landeplatz 8,2–8,4 ms vorher, 7,9–8,0 ms nachher; 20 km Höhe gleich. Der Umbau kostet nichts. Dass beide Werte höher liegen als morgens (4,7 ms), kommt vom Zustand des Rechners (warm, Last um 3,8), nicht vom Code.

## Prüfen (Abnahme)

- Das Standard-System ist in allen fünf Größen **unverändert**: Der Schnappschuss-Test ist grün, Landeplätze und Startbahn liegen am selben Ort, alte Spielstände laden.
- Im Panel lässt sich ein zufälliges System würfeln, anwenden und anspielen: Start auf der Basis, Flug zu einem anderen Körper, Landung.
- Ein Wert, der gesperrt ist, bleibt beim Würfeln stehen. Ein entsperrter ändert sich, die anderen nicht.
- Ein erzeugtes System lässt sich speichern, neu laden und als JSON weitergeben.
- Die Zeit pro Bild bei „Groß“ im Standard-System ist so wie vorher (Landeplatz etwa 4,7 ms typisch).
- Typprüfung und alle Tests grün, keine Fehler in der Konsole.

## Fragen vor dem Bauen

Entschieden am 7. Dezember 2026: **Ja zu allen vier Vorschlägen.** Der Kraterkörper kommt als fünfte Art dazu, der Regler ist die Schwerkraft am Boden, im Panel ist fast alles erlaubt, „Anwenden“ lädt neu.

1. **Reichen die vier Arten?** Zufällige Systeme bestehen dann nur aus Abwandlungen von Grünhafen, Glutstein, Dünenkamm und Frostkern. Vorschlag: eine fünfte, einfache Art dazu, ein **Kraterkörper** (Fels, Krater, keine Luft), weil kleine luftlose Körper für „innen klein“ und Asteroiden gebraucht werden und Kiesel ohnehin so aussehen soll. Ohne Mond-Bahnen kreist er vorerst als kleiner Planet um die Sonne.
2. **Schwerkraft oder Dichte als Regler?** Vorschlag: Schwerkraft am Boden als Regler, die Dichte wird nur angezeigt. Wer am Radius dreht, behält dann das Gefühl beim Laufen und Landen, und die Dichte folgt.
3. **Wie frei sind die Regler im Panel?** Vorschlag: Im Panel ist fast alles erlaubt, auch Schwerkraft unter 5 m/s² (mit Warnung), damit man die Grenzen findet. Der Generator würfelt in vorsichtigeren Bereichen.
4. **Neuladen beim Anwenden** ist einfach und reicht für ein Werkzeug, dauert aber jedes Mal ein paar Sekunden. Ein Umbau ohne Neuladen wäre deutlich mehr Arbeit in `main.ts`. Vorschlag: Neuladen.

## Bezug zum Code-Umbau 1:100

Der Code-Umbau auf die neue Welt (Schritt 2 der [Reihenfolge der Arbeit](../plan.md#reihenfolge)) beginnt mit **einer Datenquelle für alle Weltwerte**: G, Größen, Luft, Tag, Jahr, Stern und System sollen aus Daten kommen, damit eine spätere Zahlenänderung nur Daten ändert ([plan.md, 9](../plan.md#architektur)). Diese Stufe hat dafür den Anfang gemacht: Das System ist hier schon reine Daten (`standard.ts`, `data.ts`, `archetypes.ts`), mit Prüfung (`check.ts`) und Schnappschuss-Test. Welche Weltwerte heute noch außerhalb dieser Daten im Code stehen und wie die Datenquelle aussieht, legt der Umbau fest; die Werte selbst kommen aus [weltkarte.md](../weltkarte.md) und dem Weltblatt (`src/world/sheet.test.ts`).
