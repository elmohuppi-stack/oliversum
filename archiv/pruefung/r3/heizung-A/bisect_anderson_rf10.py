"""Bisektion der 270-K-Grenze bei rf 10, 1e19 m⁻³, mit Anderson (anderson=5). Nur Punkte mit status=ok zählen."""
import math, thermo as t, numpy as np
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
def f(Fx):
    d=t.run(4e-4,Fx=Fx,ndep=1e19,x0=X0,it_max=1500,oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=10.0),anderson=5)
    return d['status'],d['Texo']
lo,hi=2.2676e-2,2.9698e-2
for _ in range(9):
    mid=math.sqrt(lo*hi); st,T=f(mid)
    print(f"Fx={mid:.4e} status={st} Texo={T:.1f}",flush=True)
    if st=='ok' and T<=270: lo=mid
    elif st=='ok': hi=mid
    else: print("  nicht konvergiert/hydro, Punkt verworfen",flush=True); hi=mid
print(f"ERGEBNIS rf10 1e19 (Anderson): Grenze in [{lo:.4e}, {hi:.4e}]")
