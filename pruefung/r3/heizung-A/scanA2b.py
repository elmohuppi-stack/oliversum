# Rest des scanA2.py: die drei Zeilen, die in scanA2.out fehlen (CO2 3e-3 mit O 1e-4; CO2 1e-2 mit O 1e-2 und 1e-4).
# Dieselbe Funktion wie scanA2.py, mit Fortschritt: jeder Rechenschritt schreibt eine Zeile in die Ausgabe
# und den aktuellen Stand in scanA2b.fortschritt (jederzeit ansehen). Die Restzeit ist eine Schätzung aus
# den bisher gerechneten Schritten.
import thermo as t, numpy as np, time
from pathlib import Path

ROWS = [(3e-3, 1e-4), (1e-2, 1e-2), (1e-2, 1e-4)]
NDEPS = (1e16, 1e17, 1e18, 1e19, 6e19)
FX = np.geomspace(1e-6, 0.3, 40)
PROG = Path(__file__).with_name('scanA2b.fortschritt')
T0 = time.time()
TOTAL = len(ROWS) * len(NDEPS)
steps_used = []   # Schritte je abgeschlossener Dichte
ndone = [0]       # abgeschlossene Dichten insgesamt

def fmt(s):
    s = int(s)
    return f"{s // 3600}h{(s % 3600) // 60:02d}" if s >= 3600 else f"{s // 60}:{s % 60:02d} min"

def eta(k_cur):
    so_far = sum(steps_used) + k_cur
    if so_far == 0:
        return None
    t_per_step = (time.time() - T0) / so_far
    per = np.mean(steps_used) if steps_used else len(FX)
    remaining = max(per - k_cur, 0) + (TOTAL - ndone[0] - 1) * per
    return remaining * t_per_step

def crit(ndep, co2, o, label, o2=1e-2):
    for k, Fx in enumerate(FX, 1):
        d = t.run(4e-4, Fx=Fx, ndep=ndep, x0={'CO2': co2, 'O2': o2, 'O': o, 'H2O': 1e-7}, it_max=1500)
        texo = d.get('Texo', float('nan'))
        e = eta(k)
        msg = (f"{label}  Schritt {k}/{len(FX)}  Fx={Fx:.2e}  Texo={texo:.0f} K  "
               f"vergangen {fmt(time.time() - T0)}  Rest etwa {fmt(e) if e is not None else '?'}")
        print(msg, flush=True)
        PROG.write_text(msg + "\n", encoding='utf-8')
        if d['status'] != 'ok' or d['Texo'] > 270:
            return Fx, k
    return float('inf'), len(FX)

for ri, (co2, o) in enumerate(ROWS, 1):
    res = []
    for ni, n in enumerate(NDEPS, 1):
        label = f"Zeile {ri}/{len(ROWS)} CO2={co2:g} O={o:g}  Dichte {n:.0e} ({ni}/{len(NDEPS)})"
        fx, k = crit(n, co2, o, label)
        steps_used.append(k)
        ndone[0] += 1
        res.append(fx)
        print(f"  -> Fcrit = {fx:.2e}", flush=True)
    print(f"ERGEBNIS CO2={co2:g} O={o:g}  Fcrit bei 1e16,1e17,1e18,1e19,6e19: " + "  ".join(f"{x:.1e}" for x in res), flush=True)

print(f"FERTIG nach {fmt(time.time() - T0)}", flush=True)
