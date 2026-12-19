"""Bisektion der Heizungsgrenze bei n = 10¹⁸ m⁻³ mit F6 = 5·10⁻⁴ W/m² (19.12.2026).
Aufruf: python3 bisekt_1e18.py <rf>. Erst ein Gitter (40 Punkte, wie scanO), dann Bisektion bis hi/lo ≤ 1,05.
Ein Punkt gilt nur als 'ok', wenn der Löser konvergiert (status 'ok') und Texo ≤ 270 K. Jeder Punkt wird mit Status protokolliert."""
import sys, math, time, numpy as np, thermo as t
rf = float(sys.argv[1])
N = 1e18
FX = np.geomspace(1e-6, 0.3, 40)
X0 = {'CO2': 0.003, 'O2': 0.01, 'O': 0.01, 'H2O': 1e-7}
OXY = dict(J0=3.0e-6, day=1.0, sig=2.8e-22, rf=rf)
out = open(f'bisekt_1e18_rf{rf:g}.out', 'w', buffering=1)
T0 = time.time()
def run(Fx):
    d = t.run(5e-4, Fx=Fx, ndep=N, x0=X0, it_max=1500, oxy=OXY)
    return d['status'], d['Texo']
def ok(Fx):
    st, T = run(Fx)
    passed = st == 'ok' and T <= 270
    out.write(f"  Fx={Fx:.4e} status={st} Texo={T:.1f} {'ok' if passed else 'fail'} {time.time()-T0:.0f}s\n")
    return passed
# Gitter: letzter ok-Punkt und erster Fehlschlag
last_ok = None; first_fail = None
for Fx in FX:
    p = ok(Fx)
    if p: last_ok = Fx
    else:
        first_fail = Fx; break
if first_fail is None:
    out.write("ERGEBNIS: kein Fehlschlag bis 0,3 W/m²\n")
elif last_ok is None:
    out.write("ERGEBNIS: schon am untersten Gitterpunkt nicht ok\n")
else:
    lo, hi = last_ok, first_fail
    while hi / lo > 1.05:
        mid = math.sqrt(lo * hi)
        if ok(mid): lo = mid
        else: hi = mid
    out.write(f"ERGEBNIS rf={rf:g} n=1e18 F6=5e-4: Fcrit ∈ [{lo:.4e}, {hi:.4e}], Mitte {math.sqrt(lo*hi):.4e}\n")
out.write("FERTIG\n")
