# Oliversum

Ein kleines Sonnensystem zum Erkunden, in 3D im Browser (Vite, TypeScript, Three.js). Man beginnt auf dem Heimatplaneten Grünhafen und kommt mit der Zeit überall hin: auf andere Planeten und Monde, in Umlaufbahnen, durch das ganze System. Die Schwerkraft folgt Einflusssphären wie in Kerbal Space Program, die Karte zeigt die vorhergesagte Bahn. Vorbilder für das Spielgefühl sind KSP und Outer Wilds: Fluggeräte, die man selbst baut, und eine kleine Welt, deren Gesetze das Rätsel sind. Was das Spiel ist und was nicht: [plan.md, 1–1b](plan.md#idee).

## Stand

- **Code: Version 0.6.71**, noch im **alten Maßstab** (G = 1000×, Grünhafen in der Standardgröße „Kopernikus“, 1 bar Schwerluft). Gebaut sind unter anderem der Falke (VTOL-Raumflugzeug), Karte mit Manöverknoten, Flughilfen, Treibstoff, Astronaut zu Fuß, mehrere Planeten und Monde mit Gelände, Tag und Nacht, Wind, Klang, Spielstände, Touch-Steuerung und erste Testversionen von Auto, Ballon und Frühflugzeug.
- **Welt: am 11. Dezember 2026 neu entschieden.** Maßstab 1:100 (G = 100×, Grünhafen R 63,5 km), ein anomaler Leuchtkörper als Stern, 10 bar Xenonluft, kein Feuer an offener Luft, Tag 4–6 h. Die Zahlen stehen in [weltkarte.md](weltkarte.md), die Erzählung in [weltenbau.md](weltenbau.md).
- **Als Nächstes** steht in der [Roadmap](ROADMAP.md) (19. Dezember 2026): Die Welt ist als Welt 1.0 eingefroren; jetzt folgen Scheiben, die jeweils spielbar enden: Aufräumen und Welt 1 einfrieren (0), Grünhafen groß mit Leistungsmessung (1), neue Luft (2), Notizbuch (3), System (4), danach langsame Zeit, Hüpfer, Stufe 7.

## Starten, bauen, testen

```bash
npm install
npm run dev          # Entwicklungsserver, Adresse steht in der Ausgabe
npm test             # alle Tests (Vitest)
npm run typecheck    # nur Typprüfung
npm run build        # Typprüfung und Build nach dist/
npm run preview      # den Build lokal ansehen
npm run messung      # Leistungsmessung, Ergebnis nach messungen/<version>.json
npm run welt-1       # baut den eingefrorenen Stand von Welt 1 (Tag welt-1, 0.6.71) nach ../games/games/oliversum/welt-1/
```

Im Browser auf „Starten“ klicken. Esc öffnet das Menü mit Einstellungen (Eingabe, Grafik, Tasten, Ton) und Spielständen; H zeigt die Tastenhinweise. Wichtigste Tasten: W/S, A/D, Q/E steuern, Shift/Strg steigen und sinken oder Schubstufe, Leertaste Schweben ⇄ Flug, M Karte, T Ziel, R Autopilot, X Kamera, Komma/Punkt Zeitraffer, F5/F9 schnell speichern und laden. `?autostart` an der Adresse startet ohne Menü (für automatische Prüfungen).

**Planetenwerkstatt** (nur im Entwicklungsserver): `werkstatt.html` zeigt einen Körper allein, mit Reglern und Messwerten, zum Beispiel `werkstatt.html?body=home&layer=slope&sheet`. `node scripts/werkstatt.mjs bild.png "body=home"` fotografiert das Blatt im Chrome ohne Fenster.

Die vollständige Beschreibung von Bedienung, Touch-Steuerung und Werkstatt-Parametern (Stand 0.6.68) steht im [Plan-Archiv, 11](plan-archiv.md#readme-chronik).

## Veröffentlichen

Oliversum läuft online in der Spielesammlung unter `games.elmarhepp.de/games/oliversum/`. Die Sammlung (`../games`) hat keinen Build-Schritt und liefert eine fertig gebaute Kopie aus:

```bash
npm run to-games     # baut und kopiert dist/ nach ../games/games/oliversum/
```

`to-games` lässt `welt-1/` stehen. Welt 1 selbst baut `npm run welt-1` aus dem Tag `welt-1`; es behält die alten Browser-Schlüssel `oliversum.*`, das Spiel in Welt 2 benutzt `oliversum.welt2.*` ([src/world/epoch.ts](src/world/epoch.ts)). Danach in `../games` committen, pushen und dort `./deploy.sh main elmarhepp` ausführen. Vor jedem `npm run to-games` die Version in `package.json` erhöhen; sie erscheint im Menü und unten rechts, mit Commit und Baudatum (ein `+` am Commit heißt: mit nicht committeten Änderungen gebaut). Das Startmenü verlinkt relativ auf `../../index.html` und `../../datenschutz.html`; lokal führen diese Links ins Leere.

## Wo was steht

| Datei oder Ordner | Inhalt |
|---|---|
| [plan.md](plan.md) | das Spiel: Seele, Entscheidungen, Architektur, Ausbaustufen, Reihenfolge, offene Fragen zum Spiel |
| [weltenbau.md](weltenbau.md) | die Erzählung der Welt: was gilt, warum, was daraus folgt |
| [ROADMAP.md](ROADMAP.md) | was als Nächstes kommt, Regeln für Rechnungen, Rätselbank |
| [weltkarte.md](weltkarte.md) | Stand, Abhängigkeit und Quelle der tragenden Zahlen, Prüfprotokolle (die Zahlen selbst stehen im Weltblatt) |
| [plan-archiv.md](plan-archiv.md), [weltenbau-archiv-2.md](weltenbau-archiv-2.md), [weltenbau-archiv.md](weltenbau-archiv.md) | ältere Fassungen und die alte Welt (G = 1000×), wörtlich; nichts davon gilt |
| [stufen/](stufen/) | Protokolle der gebauten Stufen 2–6 (alter Maßstab) und der Plan für den Erkundungs-Test ([erkundung.md](stufen/erkundung.md)) |
| [pruefung/](pruefung/) | Prüfskripte und Ausgaben je Runde; [auftrag.md](pruefung/auftrag.md) ist die Vorlage für blinde Zweitprüfungen |
| `src/` | das Spiel: `orbit/`, `physics/`, `ship/`, `astro/`, `systems/` (System als Daten), `world/` (Gelände, Himmel, Weltblatt der neuen Welt `sheet2.ts` mit `sheet2.test.ts`; `sheet.test.ts` rechnet noch die alte Welt), `ui/`, `view/`, `input/`, `audio/` |
| `scripts/`, `messungen/` | Werkstatt-Fotos, Leistungsmessung, `to-games`; Messergebnisse je Version |
| `mockups/` | Stil-Mockups: `mockups/index.html` per Doppelklick öffnen, ohne Server; nur zum Anschauen (Stil C ist gewählt) |

## Lizenzen

- Three.js: MIT License
- Baloo 2: SIL Open Font License
