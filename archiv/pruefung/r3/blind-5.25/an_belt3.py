import numpy as np, os, glob, sys
A0=2.41e9
def analyze(tag,verbose=True):
    lines=open(tag+".in").read().strip().split("\n")
    hdr=lines[0].split(); nm=int(hdr[5]); nt=int(hdr[6]); T=float(hdr[3])/86400/365.25
    rows=[[float(x) for x in l.split()] for l in lines[1:1+nm]]
    a1=rows[nm-2][1]/A0; a2=rows[nm-1][1]/A0; m1=rows[nm-2][0]/1.77e25; m2=rows[nm-1][0]/1.77e25
    P=[[float(x) for x in l.split()] for l in lines[1+nm:1+nm+nt]]
    ai=np.array([p[0] for p in P])/A0
    d=np.loadtxt(tag+".final"); alive=d[:,1]>0; maxe=d[:,6]; td=d[:,2]
    isb=ai<5
    res=lambda p,q,a: a*(q/p)**(2/3)
    bad=(~alive)|(maxe>0.30)
    core=(ai>2.4)&(ai<2.6)&isb
    s=f"{os.path.basename(tag):16s} a1={a1:.2f} a2={a2:.2f} mu=({m1:.0e},{m2:.0e}) T={T:.0f}yr | Gürtel: weg {np.mean(~alive[isb]):.2f}, instabil(weg|e>0.3) {bad[isb].mean():.2f}, Kern 2.4-2.6: weg {np.mean(~alive[core]):.2f}, instabil {bad[core].mean():.2f} | Eis: weg {np.mean(~alive[~isb]):.2f}, instabil {bad[~isb].mean():.2f}"
    bins=np.arange(2.1 if ai[isb].min()<2.15 else 2.2,3.001,0.1)
    fr=[bad[(ai>=bins[k])&(ai<bins[k+1])&isb].mean() if ((ai>=bins[k])&(ai<bins[k+1])&isb).sum() else np.nan for k in range(len(bins)-1)]
    s+="\n    Gürtel instabil je 0.1-Bin ab %.1f: "%bins[0]+" ".join(f"{x:.2f}" for x in fr)
    s+="\n    MMR-Lagen mit G1: 3:1 %.2f 7:2 %.2f 5:2 %.2f 7:3 %.2f 2:1 %.2f | mit G2: 3:1 %.2f 5:2 %.2f 2:1 %.2f"%(res(3,1,a1),res(7,2,a1),res(5,2,a1),res(7,3,a1),res(2,1,a1),res(3,1,a2),res(5,2,a2),res(2,1,a2))
    if (~isb).any():
        bi=np.array([12,15,18,21,24,27,30.0]); si=[bad[(ai>=bi[k])&(ai<bi[k+1])&~isb].mean() for k in range(6)]
        s+="\n    Eis instabil 12-15,15-18..: "+" ".join(f"{x:.2f}" for x in si)+" ; MMR G2 ext.: 3:2 %.1f 2:1 %.1f 5:2 %.1f 3:1 %.1f"%(a2*1.5**(2/3),a2*2**(2/3),a2*2.5**(2/3),a2*3**(2/3))
    dead=~alive
    if dead.any(): s+="\n    Entfernungszeit (Gürtel+Eis) median %.0f yr, min %.0f"%(np.median(td[dead]),td[dead].min())
    return s
if __name__=="__main__":
    for f in sys.argv[1:]:
        for t in sorted(glob.glob(f)):
            tag=t[:-6]
            if os.path.exists(tag+".final"): print(analyze(tag))
