# Sternentdeckung als Programm (Electron)

Die gebaute Seite läuft in einem eigenen Fenster, ohne Browser und ohne Website.

**Einmal vorbereiten** (im Projektordner):

```bash
npm run build                 # baut dist/
cd desktop && npm install     # holt Electron
```

**Starten:**

```bash
cd desktop && npm start
```

Auf manchen Linux-Rechnern (wo die Variable `GTK_MODULES` gesetzt ist) bricht Electron mit „GTK 2/3 symbols detected“ ab. Dann so starten:

```bash
cd desktop && env -u GTK_MODULES npm start
```

Die Spielstände liegen im Speicher des Programms (fester Adresse `127.0.0.1:47807`). Wer nach einer Änderung neu baut, startet das Programm neu; `npm run build` muss vorher laufen, sonst fehlt `dist/`.

## Als Datei zum Teilen

Im Ordner `desktop/` (nachdem `npm run build` im Projektordner lief):

```bash
npm run dist:linux    # Linux: Sternentdeckung-<Version>.AppImage in desktop/release/
npm run dist:win      # Windows: .exe (portable), am besten auf einem Windows-Rechner gebaut
npm run dist:mac      # macOS: .zip, am besten auf einem Mac gebaut
```

Die AppImage (Linux) ist getestet: Sie startet und öffnet das Fenster. Auf Linux reicht die Datei; `chmod +x` und Doppelklick. Die anderen Ziele sind konfiguriert, aber auf diesem Rechner nicht gebaut. Der Ordner `desktop/release/` ist nicht im Git.

Die Datei enthält das Spiel und Electron. Auf dem Weg zu anderen Leuten: Ein Programm ohne Signatur löst auf macOS und Windows eine Warnung aus; das lässt sich nur mit einem Entwicklerzertifikat beheben.
