#!/bin/bash
# Baut den eingefrorenen Stand von Welt 1 (Commit f326edf, Version 0.6.71, G = 1000×) und legt ihn nach
# public/welt-1/; von dort kommt er mit jedem Build ins Spiel (der Server baut ohne .git, darum liegt er fertig im Repo). Der Build behält die alten Schlüssel `oliversum.*`
# im Browser-Speicher; das Spiel in Welt 2 benutzt `oliversum.welt2.*` (src/world/epoch.ts).
#
#   npm run welt-1                 baut und kopiert nach public/welt-1/
#   bash scripts/welt-1.sh <ziel>  baut und kopiert in einen anderen Ordner (zum Ausprobieren)
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
TARGET="${1:-public/welt-1}"
COMMIT=f326edf
git cat-file -e "$COMMIT^{commit}" 2>/dev/null || { echo "❌ Commit $COMMIT fehlt." >&2; exit 1; }
WT="$(mktemp -d)/welt-1"
trap 'git worktree remove --force "$WT" 2>/dev/null || true' EXIT
git worktree add --detach "$WT" "$COMMIT" >/dev/null
ln -s "$ROOT/node_modules" "$WT/node_modules"
( cd "$WT" && npx vite build --logLevel error )
rm -rf "$TARGET"
mkdir -p "$TARGET"
cp -R "$WT/dist/." "$TARGET/"
# die Links aus dem Menü liegen eine Ebene tiefer
grep -rl --include=*.html --include=*.js '\.\./\.\./' "$TARGET" | xargs -r sed -i 's#\.\./\.\./index\.html#../../../index.html#g; s#\.\./\.\./datenschutz\.html#../../../datenschutz.html#g'
echo "✅ Welt 1 ($(du -sh "$TARGET" | cut -f1)) nach $TARGET kopiert (Commit $COMMIT)"
