import numpy as np
def load(pre,nm):
    d=np.loadtxt(pre+".out",comments="#")
    t=d[:,0]; B=[]
    for i in range(nm):
        c=d[:,1+6*i:7+6*i]
        a,emax,h,k,p,q=c.T
        B.append(dict(a=a,emax=emax,h=h,k=k,p=p,q=q,e=np.hypot(h,k),inc=2*np.degrees(np.arcsin(np.minimum(np.hypot(p,q),1)))))
    raw=d[:,1+6*nm:1+12*nm].reshape(len(t),nm,6)
    return t,B,raw,d[:,-2],d[:,-1]
