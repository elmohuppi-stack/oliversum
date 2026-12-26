import numpy as np, os
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
rows=[]
for l,(a1,a2) in lags.items():
  for g in groups:
    f=f"belt/{g}_{l}.final"
    if not os.path.exists(f): continue
    d=np.loadtxt(f); lines=open(f"belt/{g}_{l}.in").read().strip().split("\n")[1+4:]
    T=[[float(x) for x in s.split()] for s in lines]; ai=np.array([t[0] for t in T])/2.41e9; ei=np.array([t[1] for t in T])
    alive=d[:,1]>0; maxe=d[:,6]; isb=ai<5
    # Kriterium 'instabil': max e > 0.3 (q innerhalb ~ Bahn der kalten Schwester fuer a>=2.7 ... ) oder entfernt
    bad=(~alive)|(maxe>0.30)
    bins=np.arange(2.2,3.001,0.1)
    fr=[bad[(ai>=bins[k])&(ai<bins[k+1])&isb].mean() for k in range(8)]
    me=[np.median(maxe[(ai>=bins[k])&(ai<bins[k+1])&isb]) for k in range(8)]
    core=(ai>2.4)&(ai<2.6)&isb
    print(f"{g:3s} {l}: instabil(maxe>0.3 oder weg) Gürtel {bad[isb].mean():.2f} Kern {bad[core].mean():.2f}; Eis {bad[~isb].mean():.2f}; weg G {np.mean(~alive[isb]):.2f} Eis {np.mean(~alive[~isb]):.2f}")
    print("     Anteil instabil je 0.1-Bin 2.2..3.0:"," ".join(f"{x:.2f}" for x in fr),"| Median maxe:"," ".join(f"{x:.2f}" for x in me))
