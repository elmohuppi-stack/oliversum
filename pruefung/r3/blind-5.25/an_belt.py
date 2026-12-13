import numpy as np, sys, os
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
def res(a1,p,q): return a1*(q/p)**(2/3)   # interior MMR p:q of belt body with giant: n_b/n_g = p/q
out=[]
print("Belt 2.2-3.0 (150 Teilchen) und Eisguertel 12-30 (100 Teilchen), T=5e4 yr")
for l,(a1,a2) in lags.items():
  for g in groups:
    f=f"belt/{g}_{l}.final"
    if not os.path.exists(f): continue
    d=np.loadtxt(f); a0=np.loadtxt(f"belt/{g}_{l}.in",skiprows=1+6 if False else 0) if False else None
    # initial a from .in file
    lines=open(f"belt/{g}_{l}.in").read().strip().split("\n")[1+4:]
    ai=np.array([float(x.split()[0]) for x in lines])/2.41e9
    alive=d[:,1]>0; td=d[:,2]
    isb=ai<5
    def surv(mask): return alive[mask].mean()
    core=(ai>2.4)&(ai<2.6)&isb
    print(f"== {g} {l} (a1={a1}, a2={a2}, mu={groups[g]}): Gürtel überlebt {surv(isb):.2f} | Kern 2.4-2.6 {surv(core):.2f} | Eis 12-30 {surv(~isb):.2f}")
    # survival per a-bin of belt
    bins=np.arange(2.2,3.01,0.1)
    s=[ (alive[(ai>=bins[k])&(ai<bins[k+1])&isb].mean() if ((ai>=bins[k])&(ai<bins[k+1])&isb).sum() else np.nan) for k in range(len(bins)-1)]
    print("   Gürtel Überleben je 0.1 a0-Bin (2.2..3.0):"," ".join(f"{x:.2f}" for x in s))
    print("   MMR-Lagen (innere Resonanz mit G1): 3:1 %.2f, 5:2 %.2f, 7:3 %.2f, 2:1 %.2f; mit G2: 3:1 %.2f 5:2 %.2f 2:1 %.2f"%(res(a1,3,1),res(a1,5,2),res(a1,7,3),res(a1,2,1),res(a2,3,1),res(a2,5,2),res(a2,2,1)))
    # time of removal quantiles
    dead=~alive
    for name,msk in [("Gürtel",isb),("Eis",~isb)]:
        tt=td[dead&msk]
        if len(tt): print(f"   {name}: entfernt {dead[msk].sum()}/{msk.sum()}, Entfernungszeit [yr] Median {np.median(tt):.0f}, 10%% {np.percentile(tt,10):.0f}, 90%% {np.percentile(tt,90):.0f}")
    # Eisgürtel bins
    bi=np.array([12,15,18,21,24,27,30.0]); si=[alive[(ai>=bi[k])&(ai<bi[k+1])&~isb].mean() if ((ai>=bi[k])&(ai<bi[k+1])&~isb).sum() else np.nan for k in range(6)]
    print("   Eis Überleben 12-15,15-18,..:"," ".join(f"{x:.2f}" for x in si))
    # survivors mean maxe
    print("   Überlebende Gürtel: mittleres max-e %.3f, mean a-range %.2f..%.2f"%(d[alive&isb[:len(alive)] ,6].mean() if (alive&isb).any() else np.nan, ai[alive&isb].min() if (alive&isb).any() else 0, ai[alive&isb].max() if (alive&isb).any() else 0))
