"""Prüft jeden Punkt eines Bisektions-Brackets auf Löserstatus (ok / noconv / hydro) und Texo.
Aufruf: python3 bracket_check.py <rf> <ndep> <lo> <hi>  → bracket_rf<rf>_n<ndep>.out
Gitter: 21 log-Punkte von 0,9·lo bis 1,1·hi. Modell wie scanO.py (harte O-Kappe, unverändert)."""
import sys, numpy as np, thermo as t
rf=float(sys.argv[1]); n=float(sys.argv[2]); lo=float(sys.argv[3]); hi=float(sys.argv[4])
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
F=np.geomspace(0.9*lo,1.1*hi,21)
with open(f'bracket_rf{rf:g}_n{n:.0e}.out','w',buffering=1) as f:
    for Fx in F:
        d=t.run(4e-4,Fx=Fx,ndep=n,x0=X0,it_max=1500,oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=rf))
        cls='PASS' if d['status']=='ok' and d['Texo']<=270 else ('FAIL' if d['status']=='ok' else 'UNGUELTIG')
        f.write(f"Fx={Fx:.4e} status={d['status']} Texo={d['Texo']:.1f} {cls}\n")
