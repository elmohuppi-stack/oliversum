# Sternentdeckung

Ein kleines Sonnensystem zum Erkunden, in 3D im Browser (Vite, TypeScript, Three.js). Man beginnt auf dem Heimatplaneten Grünhafen und kommt mit der Zeit überall hin: auf andere Planeten und Monde, in Umlaufbahnen, durch das ganze System. Die Schwerkraft folgt Einflusssphären wie in Kerbal Space Program, die Karte zeigt die vorhergesagte Bahn. Vorbilder für das Spielgefühl sind KSP und Outer Wilds: Fluggeräte, die man selbst baut, und eine kleine Welt, deren Gesetze das Rätsel sind. Was das Spiel ist und was nicht: [plan.md, 1–1b](plan.md#idee).

## Stand

- **Code:** Gespielt wird auf **Newton**, der Welt im Maßstab 1:100 (Zahlen im Weltblatt `src/world/sheet2.ts`). Die alten Größen sind Vorlagen fürs Multiversum; die alte Welt „Welt 1“ bleibt unter `welt-1/` spielbar. Gebaut sind unter anderem der Falke (VTOL-Raumflugzeug), Karte mit Manöverknoten, Flughilfen, Treibstoff, Astronaut zu Fuß, mehrere Planeten und Monde mit Gelände, Tag und Nacht, Wind, Klang, Spielstände, Touch-Steuerung und erste Testversionen von Auto, Ballon und Frühflugzeug.
- **Welt: am 11. Dezember 2026 neu entschieden.** Maßstab 1:100 (G = 100×, Grünhafen R 63,71 km), ein anomaler Leuchtkörper als Stern, 10 bar Xenonluft, kein Feuer an offener Luft, Tag 4–6 h. Die Zahlen stehen in [weltkarte.md](archiv/weltkarte.md), die Erzählung in [weltenbau.md](weltenbau.md).
- **Als Nächstes** steht in der [Roadmap](ROADMAP.md): Fliegen ist das Fundament. Erst zwei Proben (2), dann das Fliegen in der Luft (3) und im All mit Manövern und Landungen auf anderen Körpern (4), danach das Notizbuch mit der Frage, ob Messen Spaß macht (5), eine dichte Gegend (6) und das ganze System (7).

## Starten, bauen, testen

Als eigenes Programm (ohne Website): siehe [desktop/README.md](desktop/README.md).

```bash
npm install
npm run dev          # Entwicklungsserver, Adresse steht in der Ausgabe
npm test             # alle Tests (Vitest)
npm run typecheck    # nur Typprüfung
npm run build        # Typprüfung und Build nach dist/
npm run preview      # den Build lokal ansehen
npm run messung      # Leistungsmessung, Ergebnis nach messungen/<version>-welt2.json
npm run welt-1       # baut den eingefrorenen Stand von Welt 1 (0.6.71, Commit f326edf) nach public/welt-1/
```

Im Browser auf „Starten“ klicken. Esc öffnet das Menü mit Einstellungen (Eingabe, Grafik, Tasten, Ton) und Spielständen; H zeigt die Tastenhinweise. Wichtigste Tasten: W/S, A/D, Q/E steuern, Shift/Strg steigen und sinken oder Schubstufe, Leertaste Schweben ⇄ Flug, M Karte, T Ziel, R Autopilot, X Kamera, Komma/Punkt Zeitraffer, F5/F9 schnell speichern und laden. `?autostart` an der Adresse startet ohne Menü (für automatische Prüfungen).

**Planetenwerkstatt** (nur im Entwicklungsserver): `werkstatt.html` zeigt einen Körper allein, mit Reglern und Messwerten, zum Beispiel `werkstatt.html?body=home&layer=slope&sheet`. `node scripts/werkstatt.mjs bild.png "body=home"` fotografiert das Blatt im Chrome ohne Fenster.

Eine ältere ausführliche Beschreibung von Bedienung, Touch-Steuerung und Werkstatt-Parametern (Stand 0.6.68) steht im [Plan-Archiv, 11](archiv/plan-archiv.md#readme-chronik).

## Veröffentlichen

Sternentdeckung läuft online unter `https://games.elmarhepp.de/games/oliversum/` (Spielesammlung, Adresse unverändert, damit die Spielstände im Browser bleiben). Es wird auf dem Server in einem eigenen Container gebaut: ein Push auf `master` rollt aus (GitHub Actions, Workflow `deploy`), zurück geht es über *Actions → deploy → Run workflow* mit einem älteren Commit. Kein Kopieren in `../games` mehr. Vor jedem Ausrollen die Version in `package.json` erhöhen; sie erscheint im Menü und unten rechts, mit Commit und Baudatum (auf dem Server fehlt `.git` im Build, dort steht der Commit leer). Das Startmenü verlinkt relativ auf `../../index.html` und `../../datenschutz.html`; lokal führen diese Links ins Leere.

## Wo was steht

| Datei oder Ordner | Inhalt |
|---|---|
| [plan.md](plan.md) | was das Spiel ist: Seele, Entscheidungen, Multiversum, offene Fragen |
| [weltenbau.md](weltenbau.md) | die Erzählung der Welt: was gilt, warum, was daraus folgt |
| [ROADMAP.md](ROADMAP.md) | was als Nächstes kommt, Regeln, Rätselbank |
| [archiv/](archiv/) | alles, was nicht mehr gilt: frühere Fassungen, die [Weltkarte](archiv/weltkarte.md) mit Quellen, Protokolle der alten Stufen, Prüfskripte |
| [stufen/](stufen/) | Pläne und Protokolle zur Roadmap ([erkundung.md](stufen/erkundung.md), [flugschule.md](stufen/flugschule.md)) |
| `src/` | das Spiel: `orbit/`, `physics/`, `ship/`, `astro/`, `systems/` (System als Daten), `world/` (Gelände, Himmel, Weltblatt der neuen Welt `sheet2.ts` mit `sheet2.test.ts`; `sheet.test.ts` rechnet noch die alte Welt), `ui/`, `view/`, `input/`, `audio/` |
| `scripts/`, `messungen/` | Werkstatt-Fotos, Leistungsmessung; Messergebnisse je Version |
| `mockups/` | Stil-Mockups: `mockups/index.html` per Doppelklick öffnen, ohne Server; nur zum Anschauen (Stil C ist gewählt) |

## Lizenzen

- Three.js: MIT License
- Baloo 2: SIL Open Font License
