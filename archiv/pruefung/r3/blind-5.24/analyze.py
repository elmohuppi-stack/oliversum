"""Auswertung der N-Körper-Läufe: Kreuzer-Lebensdauer, Öpik-Treffer, Gürtel-/Reservoir-Leck."""
import numpy as np, glob, sys, pandas as pd
YR=1.0
def load(pattern):
    dfs=[];hdr=[]
    for f in sorted(glob.glob(pattern)):
        lines=[l for l in open(f) if not l.startswith('#')]
        if len(lines)<2: continue
        hdr+=[l.strip() for l in open(f) if l.startswith('#')]
        from io import StringIO
        d=pd.read_csv(StringIO(''.join(lines))); d['file']=f; dfs.append(d)
    return (pd.concat(dfs,ignore_index=True) if dfs else None),hdr
FATE={0:'lebt',1:'ausgeworfen',2:'Zentralkoerper'}
def cross_summary(pat,label):
    d,h=load(pat)
    if d is None: print(label,"keine Daten"); return
    N=len(d); T=d.tend_yr.max()
    print(f"== {label}: N={N}, max Zeit {T:.3g} a ==")
    for k,v in d.fate.value_counts().items(): print(f"   Schicksal {FATE.get(k,k)}: {v} ({100*v/N:.0f} %)")
    dead=d[d.fate>0]
    print(f"   Zeit bis Verlust (Ausgeworfen/Stern): Median {dead.tend_yr.median():.3g} a, Mittel {dead.tend_yr.mean():.3g} a (nur Gestorbene); alle gesamt Mittel(zensiert) {d.tend_yr.mean():.3g} a")
    print(f"   Zeit als Kreuzer: Median {d.tcross_yr.median():.3g} a, Mittel {d.tcross_yr.mean():.3g} a, 90%% {d.tcross_yr.quantile(0.9):.3g} a")
    print(f"   P(Treffer Gruenhafen) je Startkoerper: Mittel {d.Phit.mean():.3e}  (Median {d.Phit.median():.2e}, max {d.Phit.max():.2e}); je Jahr Kreuzerzeit: {d.Phit.sum()/d.tcross_yr.sum():.3e} /a")
    print(f"   P(Treffer Riese1) {d.Phit_g1.mean():.3e}  P(Treffer Riese2) {d.Phit_g2.mean():.3e}  (je Startkoerper)")
    # Zeitfenster
    edges=[0,1e2,1e3,1e4,1e5,3e5,1e6,3e6,1e7,1e8,1e9]
    cw=d[[f'cw{i}' for i in range(10)]].sum()/N; pw=d[[f'pw{i}' for i in range(10)]].sum()/N
    print("   Fenster [a]:  Kreuzerzeit je Startkoerper | P_Treffer je Startkoerper")
    for i in range(10):
        if cw.iloc[i]>0 or pw.iloc[i]>0: print(f"     {edges[i]:.0e}-{edges[i+1]:.0e}: {cw.iloc[i]:.3g} a | {pw.iloc[i]:.3e}")
    return d
def vinf_hist(d,label,dU=0.1):
    pb=d[[f'Pb{b}' for b in range(14)]].sum(); tot=pb.sum()
    print(f"   v_inf-Verteilung der Treffer ({label}), U in Einheiten 7,0 km/s:")
    cum=0
    for b in range(14):
        if pb.iloc[b]>0: print(f"     U={b*dU:.1f}-{(b+1)*dU:.1f} ({b*0.7:.1f}-{(b+1)*0.7:.1f} km/s): {100*pb.iloc[b]/tot:.1f} %")
    Um=(np.array([ (b+0.5)*dU for b in range(14)])*pb.values).sum()/tot
    v_in=np.sqrt((np.array([ (b+0.5)*dU for b in range(14)])*7.0)**2+1.116**2)
    vm2=(v_in**2*pb.values).sum()/tot
    print(f"     mittlere v_inf = {Um*7:.2f} km/s ; Eintrittsgeschwindigkeit rms = {np.sqrt(vm2):.2f} km/s")
    return np.sqrt(vm2)
if __name__=="__main__":
    for pat,label in [("out/base_cross_*.csv","Kreuzer-Start, mu=1e-3"),]+[(a,b) for a,b in zip(sys.argv[1::2],sys.argv[2::2])]:
        d=cross_summary(pat,label)
        if d is not None and d.Phit.sum()>0: vinf_hist(d,label)
