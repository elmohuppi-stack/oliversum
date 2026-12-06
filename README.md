# Oliversum

Ein kleines Sonnensystem zum Erkunden, in 3D im Browser. Eine Sonne, dicht darum kreisende kleine Planeten und ein VTOL-Raumschiff. Man startet auf dem Heimatplaneten Grünhafen, hebt ab und fliegt überall hin. Die Schwerkraft folgt Einflusssphären wie in Kerbal Space Program, und eine Karte zeigt die vorhergesagte Flugbahn.

**Stand:** Es gibt Stil-Mockups, das Spiel selbst ist noch nicht gebaut. Was entschieden ist und wie es weitergeht, steht in [plan.md](plan.md).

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
