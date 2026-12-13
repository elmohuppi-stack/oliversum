import numpy as np, pickle
rows=pickle.load(open("nbody_rows.pkl","rb"))
import collections
D=collections.defaultdict(dict)
for r in rows: D[(r['g'],r['l'])][r['eg']]=r
def crit(pts,thr):
    xs=sorted(pts); ys=[pts[x]['e3max'] for x in xs]
    xs=[0.0]+xs; ys=[0.002]+ys
    for k in range(len(xs)-1):
        if ys[k]<=thr<=ys[k+1]: return xs[k]+(thr-ys[k])/(ys[k+1]-ys[k])*(xs[k+1]-xs[k])
    if thr>ys[-1]: # extrapolate with last slope
        s=(ys[-1]-ys[-2])/(xs[-1]-xs[-2]); return xs[-1]+(thr-ys[-1])/s
    return np.nan
print("grp lag | e3max(eg=.01,.03,.05) | e_g,krit fuer e3max<0.02 | <0.06 | Verhaeltnis e3max/e_g (0.01)")
out=[]
for k,pts in sorted(D.items()):
    v=[pts[x]['e3max'] if x in pts else np.nan for x in (0.01,0.03,0.05)]
    c2=crit(pts,0.02); c6=crit(pts,0.06)
    print(f"{k[0]:3s} {k[1]} | {v[0]:.4f} {v[1]:.4f} {v[2]:.4f} | {c2:.4f} | {c6:.4f} | {v[0]/0.01:.2f}")
