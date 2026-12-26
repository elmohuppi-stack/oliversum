# Stufe 2 – Flugprototyp

> Abgeschlossene Stufe (Protokoll). Beschreibt den Code im alten Maßstab; Weltaussagen sind überholt – es gilt [weltkarte.md](../weltkarte.md) und [weltenbau.md](../../weltenbau.md). Aktueller Stand des Codes: [plan.md](../plan-2026-12-26.md).

Stand: 6. Dezember 2026. Kurzer Plan für Stufe 2 aus [plan.md](../plan-2026-12-26.md), Abschnitt 10.

## Ziel

Ein Planet (Grünhafen) und der Falke. Man startet auf dem Landeplatz, hebt im Schwebemodus ab, wechselt in den Flugmodus, fliegt um den Planeten oder in eine Umlaufbahn und landet wieder. Schwerkraft, Bodenkollision, Schäden und Landen funktionieren. Es geht um das Fluggefühl, nicht um Inhalt.

## Umfang

**Dabei:**
- Vite-Projekt mit TypeScript (strict), Three.js aus npm, Vitest.
- Grünhafen wie in den Mockups (Stil C): Gelände, Meer, Atmosphäre, Wälder, Felsen, Landeplatz mit Tankstation, Kuppeln und Antenne. Sonne, Sternenhimmel, Himmel und Nebel je nach Höhe.
- Der Falke mit schwenkbaren Gondeln und Flammen, Fahrwerk fährt nur in Bodennähe aus.
- Flugmodell mit Schweben und Flug, Schwerkraft, etwas Luftwiderstand in der Atmosphäre.
- Bodenkollision aus derselben Höhenfunktion wie das Gelände. Der Landeplatz zählt als Boden, das Meer nicht (siehe unten).
- Schäden: zu harter Aufsetzer kostet einen von drei Hüllenpunkten. Bei null startet man am Landeplatz neu.
- HUD: Modus, Höhe über Grund, Vertikal- und Gesamtgeschwindigkeit, Apoapsis und Periapsis, Schub, Hülle, Flugrichtung.
- Verfolgerkamera mit Mausrad-Zoom. Gerechnet wird relativ zum Planeten, gezeichnet relativ zum Schiff („floating origin“).

**Nachgereicht nach dem ersten Ausprobieren (6.12.2026):**
- Das Schiff ist ein Starrkörper mit Drehimpuls und Trägheit. Die Lageregelung hat nur begrenztes Drehmoment: Sie strebt die gewünschte Lage an, Stöße können das Schiff aber herumwirbeln. Nach einem Zusammenstoß ist sie kurz fast ausgefallen, das Schiff taumelt.
- Das Fahrwerk ist gefedert. Auf unebenem Boden setzt das Schiff ungleich auf und schwankt nach, bis es ruht.
- Dritter Modus **Ganzkontrolle**: WASDQE drehen, IJKLUO verschieben, ohne Autopilot.
- Steuerung wahlweise nur Tastatur (Standard) oder Maus als Steuerknüppel wie im Cockpit. Alle Tasten sind in den Einstellungen änderbar.
- Geräusche aus Web Audio: Triebwerke, Düsen, Wind, Schleifen, Aufprall, Cockpit-Töne. Einstellung „Spaßhaft“ (immer hörbar) oder „Ein bissel realistischer“ (ohne Luft nur Zusammenstöße und Cockpit-Töne). Generative Hintergrundmusik, getrennt einstellbar.
- Menü mit Start, Pause und Einstellungen. Die Modus-Anzeige steht beschriftet unten links.
- Die Sonne ist fest: Man prallt ab, jede Berührung verbrennt einen Hüllenpunkt, vorher warnt das HUD vor Hitze. Die Sonne zieht in Stufe 2 noch nicht an.
- Caps Lock hält die gerade gedrückten Tasten fest (etwa Dauerschub), Caps Lock allein lässt los.

**Nachgereicht, zweite Runde (6.12.2026):**
- **Alles zehnmal größer:** Grünhafen hat 2 600 m Radius, die Sonne 5 000 m in 42 km Abstand. Schiff, Bäume und Gebäude behalten ihre echte Größe, die Schwerkraft an der Oberfläche bleibt 9 m/s².
- **Gelände mit Detailstufen:** Jede Würfelseite ist ein Quadtree aus Kacheln mit 32 × 32 Feldern. Am Schiff liegen etwa 1 m zwischen den Punkten, aus dem All ist eine Seite eine Kachel. Schürzen unter den Kachelrändern verdecken Ritzen.
- **Sanftere Berge:** Berge bis etwa 630 m, breite Kämme statt Wände. Gemessen: Median 9,5°, 99 % unter 34°, steilste Stelle 43°. Ein Fehler im Rauschen (Kernradius 0,6 statt 0,5) machte vorher kleine Kanten.
- **Zu schneller Aufprall zerstört das Schiff ganz:** ab 25 m/s auf Boden oder Sonne, ab 40 m/s aufs Wasser. Effekte kommen später.
- **Wasser ist kein Boden:** Unter Wasser bremst es wie Luft, nur viel stärker, und zwar mit dem Anteil des Schiffs, der eintaucht. Boden ist erst der Meeresgrund. Ohne Auftrieb sinkt das Schiff langsam (etwa 6 m/s). Ab 15 m/s senkrecht aufs Wasser kostet es einen Hüllenpunkt.
- Beim Aufsetzen am Hang folgt die Lage dem Boden, sobald ein Bein aufsetzt, damit auch die anderen den Boden erreichen.

**Nachgereicht, dritte Runde (6.12.2026):**
- **Planetengröße einstellbar:** Klein (×0,1, Grünhafen 260 m), Mittel (×0,35, 910 m), Groß (×1, 2 600 m). Es skaliert alles mit: Radien, Höhen, Bahnen, Atmosphären, Einflussbereiche. Schiff, Bäume und Gebäude bleiben gleich groß, die Schwerkraft am Boden auch. Ein Wechsel baut die Welt neu auf.
- **Drei weitere Planeten**, erreichbar im Flug:

  | Planet | Radius (Groß) | Schwerkraft | Luft | Gelände |
  |---|---|---|---|---|
  | Glutstein | 1 100 m | 7 m/s² | rauchig, dicht am Boden | Basalt, drei Vulkane mit glühendem Krater, Lavaseen |
  | Dünenkamm | 2 000 m | 6 m/s² | dünn, staubig | Tafelberge mit Gesteinsschichten, Canyons, Dünen |
  | Frostkern | 1 700 m | 4 m/s² | keine | Eisebenen, blaue Gletscherspalten, Eisnadeln |

  Jeder hat eine Landestelle mit Lampenring und Blinkmast. Repariert wird nur am Landeplatz von Grünhafen.
- **Einflussbereiche:** Ein Planet zieht nur in seinem Einflussbereich (r = a · (m/M)^(2/5)). Das Schiff wird relativ zum Planeten gerechnet, in dessen Bereich es ist; beim Eintritt in einen anderen wechselt der Bezug. Planeten und Sonne stehen noch still, die Sonne zieht noch nicht. Dazwischen fliegt man also ohne Schwerkraft geradeaus.
- **Lava** bremst dreimal so stark wie Wasser und verbrennt jede Sekunde einen Hüllenpunkt.
- Steigungen gemessen: auf allen Planeten 99 % unter 40°, vereinzelt bis etwa 50°.

**Noch nicht dabei:** Planeten auf Bahnen, Anziehung der Sonne, Karte, Tag und Nacht (Planet dreht sich nicht; seit 0.6.21 schon), Treibstoff, Gamepad, Kollision mit Gebäuden und Bäumen, Auftrieb im Wasser, Monde, Komet und Ringfels.

## Flugmodell

| Größe | Wert |
|---|---|
| Schwerkraft Grünhafen | 9 m/s² an der Oberfläche, GM = 6,08 · 10⁷ m³/s² (seit 0.6.20: 9,81 m/s², siehe plan.md) |
| Kreisbahn knapp über den Bergen (r = 3 300 m) | etwa 136 m/s, Umlauf etwa 2,5 min |
| Fluchtgeschwindigkeit an der Oberfläche | etwa 216 m/s |
| Luftwiderstand | 0,06/s am Boden, nimmt mit der Luftdichte ab (Skalenhöhe 450 m, Ende bei 2 600 m) |
| Wasserwiderstand | (1,5/s + 0,04/m · Geschwindigkeit) × eingetauchter Anteil |
| Schweben | bis 40 m/s waagerecht, 14 m/s steigen, Schub höchstens 22 m/s² |
| Flug | Haupttriebwerk 20 m/s², Steuerdüsen 8 m/s² in jede Richtung |
| sicher aufsetzen | Fahrwerk bis 5 m/s (Federweg 0,7 m), Rumpf bis 3 m/s |
| Totalschaden | ab 25 m/s Aufprall auf Boden oder Sonne, ab 40 m/s aufs Wasser |

- **Schweben:** Ein Autopilot hält Höhe und Lage. WASD verschiebt das Schiff waagerecht, Shift steigt, Strg sinkt, Q/E dreht. Es neigt sich in die Bewegungsrichtung, die Triebwerke schieben entlang der Schiffsachse und schwenken nur wenig. Nahe am Boden wird die Sinkrate kleiner (Landehilfe). Setzt das Fahrwerk sanft auf, ist das Schiff gelandet.
- **Flug:** Newton-Physik. Shift/Strg Schub vor und zurück, W/S nicken, A/D gieren, Q/E rollen. Ohne Eingabe bremst die Lageregelung die Drehung ab.
- **Ganzkontrolle:** WASDQE drehen, IJKLUO verschieben.
- **F** bremst relativ zum Planeten. **N** ist der Notruf: zurück auf den Landeplatz.
- Feste Schrittweite 1/120 s, semi-implizites Euler-Verfahren. Es hält Bahnen stabil.

## Aufbau

```
src/
  main.ts               Start, Schleife, Szene
  input/input.ts        Tastatur, Maus (Pointer Lock)
  physics/ground.ts     Bodenradius, Bodennormale
  physics/gravity.ts    Schwerkraft, Luftdichte
  orbit/kepler.ts       Apoapsis und Periapsis aus Zustand
  ship/spec.ts          Werte und Kontaktpunkte des Falken
  ship/flight.ts        Flugmodell: Schweben, Flug, Kollision, Landen, Schäden
  ship/falke-model.ts   3D-Modell des Falken
  systems/standard.ts   Grünhafen als Daten
  world/                Rauschen, Gelände mit Detailstufen, Requisiten, Himmel
  view/camera.ts        Verfolgerkamera
  ui/hud.ts             HUD
```

Physik, Bahnmechanik und Planetendaten kommen ohne DOM und WebGL aus und werden mit Vitest geprüft.

## Fertig, wenn

- `npm run build` und `npm test` laufen ohne Fehler.
- Im Browser keine Fehler in der Konsole, flüssig auf einem aktuellen Mac.
- Tests belegen: Schwerkraft an der Oberfläche stimmt, Schweben hält die Höhe, sanftes Sinken endet gelandet ohne Schaden, freier Fall aus 10 m kostet Hülle, aus 200 m zerstört er das Schiff, Wasser bremst und trägt nicht, eine Kreisbahn bleibt über einen Umlauf auf 1 % genau.
- Ein Screenshot aus Headless Chrome zeigt das Schiff auf dem Landeplatz mit HUD.
