# critical heating Fx (global-mean, after efficiency) per deposition density and CO2 content: Texo reaches 270 K or hydro
import thermo as t, numpy as np, sys
def crit(ndep,co2,o,o2=1e-2):
    lo,hi=0.0,1.0
    for Fx in np.geomspace(1e-6,0.3,40):
        d=t.run(5e-4,Fx=Fx,ndep=ndep,x0={'CO2':co2,'O2':o2,'O':o,'H2O':1e-7},it_max=1500)
        if d['status']!='ok' or d['Texo']>270: return Fx
    return float('inf')
rows=[]
for co2 in (1e-3,3e-3,1e-2):
    for o in (1e-2,1e-4):
        r=[crit(n,co2,o) for n in (1e16,1e17,1e18,1e19,6e19)]
        print(f"CO2={co2:g} O={o:g}  Fcrit at n=1e16,1e17,1e18,1e19,6e19: "+"  ".join(f"{x:.1e}" for x in r),flush=True)
