#!/usr/bin/env bash
# Tests in zwei Stufen: die leichten Dateien parallel zuerst, danach die aufwendigen
# einzeln, eine nach der anderen. Aufwendig sind die Dateien, die seriell über 10 s brauchen
# (Messung mit Node 22, 13.12.2026). Neue schwere Dateien hier eintragen.
# Aufruf: bash scripts/test-gestuft.sh   (Node 22 muss im PATH stehen)

set -u
cd "$(dirname "$0")/.."

HEAVY=(
  src/systems/generator.test.ts
  src/systems/check.test.ts
  src/world/terrain.test.ts
  src/systems/standard.test.ts
  src/world/ring.test.ts
)

EXCL=()
for f in "${HEAVY[@]}"; do EXCL+=(--exclude "$f"); done

echo "== Stufe 1: leichte Tests, parallel =="
npx vitest run "${EXCL[@]}"
r1=$?

echo "== Stufe 2: aufwendige Tests, nacheinander =="
r2=0
for f in "${HEAVY[@]}"; do
  echo "-- $f"
  npx vitest run "$f" || r2=1
done

if [ "$r1" -ne 0 ] || [ "$r2" -ne 0 ]; then
  echo "Ergebnis: Fehler (Stufe 1: $r1, Stufe 2: $r2)"
  exit 1
fi
echo "Ergebnis: alle Tests grün"
