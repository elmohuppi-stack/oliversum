#!/bin/bash
# 5.25: 8 Laeufe je 3 Mio a (dtfac 0.02, Planeten m = 3.35e-7, Glutstein 3 %), Seed 1; Zwillinge mit Stoerung 1e-9 a0 an Gruenhafen
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"
r(){ echo "nohup ./planets2 3 $1 $2 $3 1 0.02 3.35e-7 out/$4.txt $5 $6 > /dev/null 2>&1"; }
{
r 1e-3 4.5 8 A_1e-3_4.5-8_e01 0.01 0
r 1e-3 4.5 8 A2_1e-3_4.5-8_e01_pert 0.01 1e-9
r 1e-3 4.0 8 B_1e-3_4-8_e01 0.01 0
r 1e-3 4.0 8 B2_1e-3_4-8_e01_pert 0.01 1e-9
r 1e-3 4.25 7.5 C_1e-3_4.25-7.5_e01 0.01 0
r 3e-4 4.5 8 D_3e-4_4.5-8_e01 0.01 0
r 1e-4 4.5 8 E_1e-4_4.5-8_e01 0.01 0
r 1e-3 4.5 8 F_1e-3_4.5-8_e03 0.03 0
} | python3 "$HERE/../../fortschritt.py" -j 8
