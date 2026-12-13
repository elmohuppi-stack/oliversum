#!/bin/bash
# Batch 1: Basis (mu=1e-3, a=4.25/7.5)
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"
{
for s in 11 12 13 14; do echo "nohup ./nbody belt $s 100 1.0 1e-3 1e-3 4.25 7.5 out/base_belt_$s.csv 1 > /dev/null 2>&1"; done
for s in 21 22 23; do echo "nohup ./nbody res $s 100 1.0 1e-3 1e-3 4.25 7.5 out/base_res_$s.csv 1 > /dev/null 2>&1"; done
echo "nohup ./nbody cross 31 200 0.3 1e-3 1e-3 4.25 7.5 out/base_cross_31.csv 1 > /dev/null 2>&1"
} | python3 "$HERE/../../fortschritt.py" -j 8
