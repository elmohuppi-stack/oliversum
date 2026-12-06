#!/bin/bash
# Baut Oliversum und legt das Ergebnis in die Spielesammlung (../games/games/oliversum).
# Die Spielesammlung hat keinen Build-Schritt: ausgeliefert wird dort genau diese Kopie.
# Danach in ../games committen und dort deployen (./deploy.sh main elmarhepp).
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="../games/games/oliversum"
test -d ../games/games || { echo "❌ ../games/games fehlt – Abbruch." >&2; exit 1; }
npm run build
rm -rf "$TARGET"
mkdir -p "$TARGET"
cp -R dist/. "$TARGET/"
echo "✅ $(du -sh "$TARGET" | cut -f1) nach $TARGET kopiert ($(git rev-parse --short HEAD))"
