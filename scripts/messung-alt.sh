#!/bin/bash
# Misst ältere Versionen auf diesem Rechner, damit sie sich mit dem heutigen Stand vergleichen lassen.
# Je Version: den Commit finden, der sie in package.json einführt, einen Worktree bauen, dessen eigenes
# das heutige scripts/messung.mjs laufen lassen (drei Läufe, Median; mit ALT_SKRIPT=1 das damalige) und das
# Ergebnis nach messungen/<system>/ kopieren. Dauer: gut 3 Minuten je Version, mit sichtbarem Chrome-Fenster; den Rechner dabei in Ruhe lassen.
#
#   bash scripts/messung-alt.sh 0.6.26 0.6.47 0.6.69
#   SIZE=welt2 bash scripts/messung-alt.sh 0.6.89      (andere Größe; Datei <version>-welt2.json)
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
SYS="$(node -p "process.platform")"
OUT="$ROOT/messungen/$SYS"
[ "$SYS" = darwin ] && OUT="$ROOT/messungen"
mkdir -p "$OUT"
SUF="${SIZE:+-$SIZE}"
for V in "$@"; do
  if [ -f "$OUT/$V$SUF.json" ]; then echo "== $V: schon gemessen ($OUT/$V$SUF.json), übersprungen"; continue; fi
  C="$(git log --format=%h -S"\"version\": \"$V\"" -- package.json | tail -1)"
  if [ -z "$C" ]; then echo "== $V: kein Commit gefunden" >&2; continue; fi
  echo "== $V (Commit $C)"
  WT="$(mktemp -d)/v$V"
  git worktree add --detach "$WT" "$C" >/dev/null 2>&1 || { echo "   Worktree ging nicht" >&2; continue; }
  ln -s "$ROOT/node_modules" "$WT/node_modules"
  rm -rf "$WT/messungen"
  # das heutige Messskript (drei Läufe, Median), damit alle Versionen gleich gemessen sind; mit ALT_SKRIPT=1 das damalige
  [ -n "${ALT_SKRIPT:-}" ] || cp "$ROOT/scripts/messung.mjs" "$WT/scripts/messung.mjs"
  ( cd "$WT" && node scripts/messung.mjs ${SIZE:+--size "$SIZE"} 2>&1 | tail -22 )
  # die Datei liegt im Worktree unter messungen/ (Mac-Ordner) oder messungen/<system>/
  F="$(ls "$WT"/messungen/"$V$SUF".json "$WT"/messungen/*/"$V$SUF".json 2>/dev/null | head -1)"
  if [ -n "$F" ]; then cp "$F" "$OUT/$V$SUF.json"; echo "   → $OUT/$V$SUF.json"; else echo "   keine Messdatei entstanden" >&2; fi
  git worktree remove --force "$WT" 2>/dev/null
done
git worktree prune
