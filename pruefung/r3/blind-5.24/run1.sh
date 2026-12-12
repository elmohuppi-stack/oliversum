#!/bin/bash
# Batch 1: Basis (mu=1e-3, a=4.25/7.5)
cd "$(dirname "$0")"
for s in 11 12 13 14; do nohup ./nbody belt $s 100 1.0 1e-3 1e-3 4.25 7.5 out/base_belt_$s.csv 1 > /dev/null 2>&1 & done
for s in 21 22 23; do nohup ./nbody res $s 100 1.0 1e-3 1e-3 4.25 7.5 out/base_res_$s.csv 1 > /dev/null 2>&1 & done
nohup ./nbody cross 31 200 0.3 1e-3 1e-3 4.25 7.5 out/base_cross_31.csv 1 > /dev/null 2>&1 &
wait
