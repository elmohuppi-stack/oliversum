import numpy as np, sys, os
from load import load
a0=2.41e9
def twin(tag0,tag1,ip=1,nm=5):
    t,B0,r0,dE0,_=load(tag0,nm); t1,B1,r1,dE1,_=load(tag1,nm)
    n=min(len(t),len(t1)); t=t[:n]
    d=np.linalg.norm(r0[:n,ip,:3]-r1[:n,ip,:3],axis=1)/a0
    dv=np.linalg.norm(r0[:n,ip,3:]-r1[:n,ip,3:],axis=1)/7000.0
    ds=np.sqrt(sum((B0[ip][k][:n]-B1[ip][k][:n])**2 for k in ('h','k','p','q')))
    return t,d,dv,ds,max(dE0.max(),dE1.max())
def fit(t,d,t0,t1):
    m=(t>=t0)&(t<=t1)&(d>0)
    if m.sum()<5: return np.nan,np.nan
    lam=np.polyfit(t[m],np.log(d[m]),1)[0]            # exp rate 1/yr
    p=np.polyfit(np.log(t[m]),np.log(d[m]),1)[0]       # power-law exponent
    # residual of fits
    r_exp=np.std(np.log(d[m])-np.polyval(np.polyfit(t[m],np.log(d[m]),1),t[m]))
    r_pow=np.std(np.log(d[m])-np.polyval(np.polyfit(np.log(t[m]),np.log(d[m]),1),np.log(t[m])))
    return lam,p,r_exp,r_pow
if __name__=="__main__":
    for tag in sys.argv[1:]:
        if not os.path.exists(tag+"_tw1.out"): continue
        t,d,dv,ds,dE=twin(tag+"_tw0",tag+"_tw1")
        print(tag,"T=%.0f yr, dE %.1e"%(t[-1],dE))
        for tt in (1e3,1e4,1e5,2e5,3e5,5e5,1e6):
            k=np.searchsorted(t,tt)
            if k<len(t): print("   t=%.0e yr: |dQ3|/a=%.2e |dv|/v=%.2e |d(h,k,p,q)|=%.2e"%(tt,d[k],dv[k],ds[k]))
        for (a,b) in [(1e4,1e5),(1e5,t[-1]),(t[-1]/2,t[-1])]:
            r=fit(t,d,a,b); 
            if len(r)==4: print("   Fenster %.0e-%.0e: exp-Rate %.2e /yr (T_L=%.2e yr) | Potenzexponent %.2f | Residuum exp %.2f pow %.2f"%(a,b,r[0],(1/r[0] if r[0]>0 else np.inf),r[1],r[2],r[3]))
