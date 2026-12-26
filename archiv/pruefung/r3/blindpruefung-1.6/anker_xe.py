"""Anker-Lauf (Roadmap 1.6): Wirkung der Stoffdaten aus Schritt 1.4 auf die Heizungsrechnung.
Aufruf aus pruefung/r3/heizung-A: python3 ../blindpruefung-1.6/anker_xe.py
Vergleicht thermo.py mit der Molmasse des Xenons aus thermo.py (131,29) und mit NIST (131,293), bei 10^18 m⁻³.
Fälle: (1) O fest 1 % (Modus alt), Fx = 8,9e-4 W/m² (Grenze laut scanO_alt, 270 K erwartet);
(2) O aus Gleichgewicht, rf 10, Fx = 3,31e-4 W/m² (gültige Bracket-Grenze laut bracket_rf10_n1e+18, 270 K erwartet)."""
import sys, time
import numpy as np
import thermo as t

X0 = {'CO2': 0.003, 'O2': 0.01, 'O': 0.01, 'H2O': 1e-7}
CASES = [
    ("alt O fest", 8.9e-4, dict(x0=X0, it_max=1500, ndep=1e18)),
    ("neu rf10", 3.31e-4, dict(x0=X0, it_max=1500, ndep=1e18, oxy=dict(J0=3.0e-6, day=1.0, sig=2.8e-22, rf=10.0))),
]
M_ALT = t.M.copy()
M_NIST = M_ALT.copy()
M_NIST[0] = 131.293 * t.amu
for label, M in [("thermo 131,29", M_ALT), ("NIST 131,293", M_NIST)]:
    t.M[:] = M
    for name, Fx, kw in CASES:
        t0 = time.time()
        d = t.run(4e-4, Fx=Fx, **kw)
        print(f"{label:14s} {name:10s} Fx={Fx:.2e}  status={d['status']}  Texo={d['Texo']:.1f} K  ({time.time()-t0:.0f}s)", flush=True)
