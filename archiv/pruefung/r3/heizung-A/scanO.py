"""Heizungsgrenze (Fcrit) je Dichte, mit gleichem Code: alt = O fest 1 %, neu = O aus lokalem Photolyse-Gleichgewicht.
Aufruf: python3 scanO.py alt|neu  → scanO_<mode>.out. Gleiche Fx-Liste und Kriterium wie scanA2 (Texo > 270 K oder hydro)."""
import sys, time, numpy as np, thermo as t
mode=sys.argv[1]
RF=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
FX=np.geomspace(1e-6,0.3,40)
NDEPS=(1e16,1e17,1e18,1e19,6e19)
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
OXY=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=RF) if mode=='neu' else None
kw=dict(x0=X0,it_max=1500)
if OXY: kw['oxy']=OXY
tag=mode if mode=='alt' else f'{mode}_rf{RF:g}'
out=open(f'scanO_{tag}.out','w',buffering=1)
T0=time.time()
res=[]
for n in NDEPS:
    fc=float('inf')
    for k,Fx in enumerate(FX,1):
        d=t.run(4e-4,Fx=Fx,ndep=n,**kw)
        out.write(f"dichte {n:.0e} Schritt {k}/40 Fx={Fx:.2e} Texo={d['Texo']:.0f} status={d['status']} {time.time()-T0:.0f}s\n")
        if d['status']!='ok' or d['Texo']>270:
            fc=Fx; break
    res.append(fc); out.write(f"FCRIT dichte {n:.0e} = {fc:.2e}\n")
out.write("ERGEBNIS "+tag+" "+" ".join(f"{x:.2e}" for x in res)+"\n")
