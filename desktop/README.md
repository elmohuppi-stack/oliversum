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

Noch offen: Eine Verpackung als `.exe`, `.app` oder `.AppImage` (zum Beispiel mit electron-builder) ist hier noch nicht gebaut.
