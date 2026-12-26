import numpy as np, glob, os, pickle, seclib
from load import load
mp=5.93e18/1.77e25
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
yr=365.25
def per(t,z):  # dominant period of complex series (mean-removed)
    z=z-z.mean(); n=len(z); dt=t[1]-t[0]
    F=np.abs(np.fft.fft(z*np.hanning(n))); f=np.fft.fftfreq(n,dt)
    k=np.argmax(F[1:])+1
    return 1/abs(f[k]) if f[k]!=0 else np.nan
rows=[]
hdr="grp lag eg Tyr | e3max e3mean e3min | i3max | e1max e2max e4max | i1max i2max i4max | eg1max eg2max | da3 | P_e3[yr] | dE dL"
print(hdr)
for g,(m1,m2) in groups.items():
  for l,(a1,a2) in lags.items():
    for eg in (0.01,0.03,0.05):
      tag=f"runs/{g}_{l}_e{eg}"
      if not os.path.exists(tag+".final"): continue
      t,B,raw,dE,dL=load(tag,6)
      e3=B[2]['e']; z3=B[2]['k']+1j*B[2]['h']
      r=dict(g=g,l=l,eg=eg,T=t[-1],e3max=e3.max(),e3mean=e3.mean(),e3min=e3.min(),i3max=B[2]['inc'].max(),
        e1max=B[0]['e'].max(),e2max=B[1]['e'].max(),e4max=B[3]['e'].max(),i1=B[0]['inc'].max(),i2=B[1]['inc'].max(),i4=B[3]['inc'].max(),
        eg1=B[4]['e'].max(),eg2=B[5]['e'].max(),da3=(B[2]['a'].max()-B[2]['a'].min())/B[2]['a'].mean(),
        a3drift=(B[2]['a'][-50:].mean()-B[2]['a'][:50].mean())/B[2]['a'].mean(),
        P=per(t,z3),dE=dE.max(),dL=dL.max(),e3trend=np.polyfit(t,e3,1)[0]*t[-1],
        e4mean=B[3]['e'].mean(),e2mean=B[1]['e'].mean(),e1mean=B[0]['e'].mean(),i4mean=B[3]['inc'].mean(),i1mean=B[0]['inc'].mean(),i2mean=B[1]['inc'].mean(),i3mean=B[2]['inc'].mean())
      rows.append(r)
      print("%-3s %s %.2f %6.0f | %.4f %.4f %.4f | %.2f | %.3f %.3f %.3f | %.2f %.2f %.2f | %.3f %.3f | %.1e | %6.0f | %.0e %.0e"%(g,l,eg,t[-1],r['e3max'],r['e3mean'],r['e3min'],r['i3max'],r['e1max'],r['e2max'],r['e4max'],r['i1'],r['i2'],r['i4'],r['eg1'],r['eg2'],r['da3'],r['P'],r['dE'],r['dL']))
pickle.dump(rows,open("nbody_rows.pkl","wb"))
