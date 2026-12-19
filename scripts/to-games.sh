#!/bin/bash
# Baut Oliversum und legt das Ergebnis in die Spielesammlung (../games/games/oliversum).
# Die Spielesammlung hat keinen Build-Schritt: ausgeliefert wird dort genau diese Kopie.
# Der eingefrorene Build von Welt 1 liegt in ../games/games/oliversum/welt-1/ und bleibt dabei unberührt
# (er kommt aus `npm run welt-1`, Version 0.6.71, Tag `welt-1`).
# Danach in ../games committen und dort deployen (./deploy.sh main elmarhepp).
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="../games/games/oliversum"
test -d ../games/games || { echo "❌ ../games/games fehlt – Abbruch." >&2; exit 1; }
npm run build
mkdir -p "$TARGET"
# alles außer welt-1/ ersetzen
find "$TARGET" -mindepth 1 -maxdepth 1 ! -name welt-1 -exec rm -rf {} +
cp -R dist/. "$TARGET/"
echo "✅ $(du -sh "$TARGET" | cut -f1) nach $TARGET kopiert ($(git rev-parse --short HEAD))"
test -d "$TARGET/welt-1" || echo "⚠️  $TARGET/welt-1 fehlt: Welt 1 mit 'npm run welt-1' bauen, sonst führt der Hinweis im Menü ins Leere."
