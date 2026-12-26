#!/bin/bash
# 5.27: Test der kalten Schwester mit vielen Anfangswinkeln. 20 Anfangszustaende (Seeds 101-120) fuer die Probeeinstellung 4,4/8,5 (mu 1e-3/3e-4, e der Riesen 0,03,
# Perihele gegenueber), 10 Kontrolllaeufe bei 4,5/8,0 (Seeds 201-210, im blinden Lauf 5.25 wurde die kalte Schwester dort in 2 von 3 Laeufen ausgeworfen),
# je 4 Mio a, dtfac 0.04; dazu Schrittweitenprobe (Seed 101, dtfac 0.02, 0,3 Mio a).
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"
{
for s in $(seq 101 120); do echo "./planets3 4 1e-3 3e-4 4.4 8.5 $s 0.04 3.35e-7 out3/rec_$s.txt 0.03"; done
for s in $(seq 201 210); do echo "./planets3 4 1e-3 3e-4 4.5 8.0 $s 0.04 3.35e-7 out3/ctl_$s.txt 0.03"; done
echo "./planets3 0.3 1e-3 3e-4 4.4 8.5 101 0.02 3.35e-7 out3/conv_dt02.txt 0.03"
echo "./planets3 0.3 1e-3 3e-4 4.4 8.5 101 0.04 3.35e-7 out3/conv_dt04.txt 0.03"
} | python3 "$HERE/../../fortschritt.py" -j 7
