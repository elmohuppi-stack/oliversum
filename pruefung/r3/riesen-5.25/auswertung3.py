"""Auswertung 5.27: kalte Schwester (Index 2) und Grünhafen (Index 1) in den Läufen out3/*.txt. Spalten: t, dann je Körper a e i (heisse, Gruenhafen, kalte, R1, R2), dann x y z von Gruenhafen."""
import numpy as np, glob, os
def load(f): return np.array([l.split() for l in open(f) if l.strip() and not l.startswith('#')],float)
def col(d,k,j): return d[:,1+3*k+j]
for grp,pat in (("Probeeinstellung 4,4/8,5","out3/rec_*.txt"),("Kontrolle 4,5/8,0","out3/ctl_*.txt")):
    rows=[]
    for f in sorted(glob.glob(pat)):
        d=load(f)
        if len(d)<20: continue
        t=d[:,0]; a=col(d,2,0); e=col(d,2,1); i=col(d,2,2)
        eject=np.where((e>0.5)|(np.abs(a-1.9)>0.3))[0]
        rows.append((os.path.basename(f)[:-4],t[-1],e.max(),i.max(),np.abs(a-1.9).max(),col(d,1,1).max(),col(d,0,1).max(),t[eject[0]] if len(eject) else np.nan, e[:len(e)//2].max(), e[len(e)//2:].max(), i[:len(i)//2].max(), i[len(i)//2:].max()))
    if not rows: print(grp,'keine Läufe'); continue
    R=np.array([r[1:] for r in rows],float)
    print(f"== {grp}: {len(rows)} Läufe, längster t = {R[:,0].max():.2f} Mio a, kürzester {R[:,0].min():.2f}")
    print(f"   kalte Schwester: e max Median {np.median(R[:,1]):.3f} (Spanne {R[:,1].min():.3f}-{R[:,1].max():.3f}), i max Median {np.median(R[:,2]):.1f}° (Spanne {R[:,2].min():.1f}-{R[:,2].max():.1f}), |Δa| max {R[:,3].max():.3f}")
    print(f"   ausgeworfen oder e>0,5: {int(np.sum(~np.isnan(R[:,6])))} von {len(rows)}; Zeiten: {[round(x,2) for x in R[:,6][~np.isnan(R[:,6])]]}")
    print(f"   Grünhafen e max Median {np.median(R[:,4]):.3f} (max {R[:,4].max():.3f}); heisse Schwester e max Median {np.median(R[:,5]):.3f} (max {R[:,5].max():.3f})")
    print(f"   Trend kalte Schwester: e max erste Hälfte/zweite Hälfte im Median {np.median(R[:,7]):.3f}/{np.median(R[:,8]):.3f}, i {np.median(R[:,9]):.1f}/{np.median(R[:,10]):.1f}°")
    for r in rows: 
        if (not np.isnan(r[7])) or r[2]>0.15: print('   auffällig:',r[0],'e4 max %.3f i4 max %.1f ausgeworfen bei %s'%(r[2],r[3],r[7]))
for f in sorted(glob.glob('out3/conv_*.txt')):
    d=load(f); print(os.path.basename(f), 'e4 max %.4f i4 max %.2f e3 max %.4f a4 %.4f-%.4f'%(col(d,2,1).max(),col(d,2,2).max(),col(d,1,1).max(),col(d,2,0).min(),col(d,2,0).max()))
