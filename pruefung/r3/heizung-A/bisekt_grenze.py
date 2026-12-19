"""Bisektion der Heizungsgrenze Fcrit (Texo > 270 K oder hydro), Abbruch bei Verhältnis hi/lo ≤ 1,05.
Start: Gitterbracket aus scanO_neu_rf*.out (letzter bestandener Gitterpunkt, erster versagender).
Aufruf: python3 bisect.py  → bisect.out. Gleiches Modell wie scanO.py (neu, J0 3,0e-6, day 1, σ 2,8e-22).
Hinweis: Bisektion findet EINEN Übergang im Bracket; Nichtmonotonie wird nicht ausgeschlossen (siehe README_O)."""
import math, re, time, numpy as np, thermo as t
FX=np.geomspace(1e-6,0.3,40)
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
NDEPS=(1e18,1e19,6e19)
out=open('bisect.out','w',buffering=1)
T0=time.time()
def ok(Fx,n,rf):
    d=t.run(4e-4,Fx=Fx,ndep=n,x0=X0,it_max=1500,oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=rf))
    return d['status']=='ok' and d['Texo']<=270, d['Texo']
def grid_fail(path,n):
    for line in open(path):
        m=re.match(r"FCRIT dichte ([0-9e+.]+) = ([0-9.e+-]+|inf)",line.strip())
        if m and abs(float(m.group(1))-n)/n<1e-6:
            return float(m.group(2))
for rf in (0.1,1.0,10.0):
    path=f'scanO_neu_rf{rf:g}.out' if rf!=1.0 else None
    for n in NDEPS:
        if path is None:
            # rf 1: aus scanO_neu.out
            fail=grid_fail('scanO_neu.out',n)
        else:
            fail=grid_fail(path,n)
        if not np.isfinite(fail):
            lo=FX[-1]; hi=0.3
            okhi,Th=ok(hi,n,rf)
            if okhi:
                out.write(f"rf={rf:g} n={n:.0e}: kein Übergang bis 0,3 W/m² (Texo {Th:.0f} K) -> >0,3\n"); continue
            hi=0.3
        else:
            idx=int(np.argmin(np.abs(FX-fail)))
            hi=fail; lo=FX[idx-1]
        # Abbruch nach Verhältnis
        while hi/lo>1.05:
            mid=math.sqrt(lo*hi)
            passed,Tm=ok(mid,n,rf)
            out.write(f"rf={rf:g} n={n:.0e} Fx={mid:.4e} Texo={Tm:.0f} {'ok' if passed else 'fail'} {time.time()-T0:.0f}s\n")
            if passed: lo=mid
            else: hi=mid
        out.write(f"ERGEBNIS rf={rf:g} n={n:.0e}: Fcrit ∈ [{lo:.4e}, {hi:.4e}], Mitte {math.sqrt(lo*hi):.4e}\n")
out.write("FERTIG\n")
