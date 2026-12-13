import numpy as np, sys, glob
from load import load
def summ(tag,nm=6,tmax=None):
    t,B,raw,dE,dL=load(tag,nm)
    out={}
    for j,n in enumerate(["Gl","Hs","Gr","Ks","G1","G2"][:nm]):
        e=B[j]['e']; i=B[j]['inc']; a=B[j]['a']
        out[n]=dict(emax=e.max(),emean=e.mean(),e_raw=B[j]['emax'].max(),imax=i.max(),imean=i.mean(),da=(a.max()-a.min())/a.mean(),adrift=(a[-len(a)//10:].mean()-a[:len(a)//10].mean())/a.mean())
    return t,B,out,dE.max(),dL.max()
if __name__=="__main__":
    for tag in sys.argv[1:]:
        t,B,o,dE,dL=summ(tag)
        print(tag,"tend %.0f yr dE %.1e dL %.1e"%(t[-1],dE,dL))
        for n,v in o.items(): print("  %s emax %.4f mean %.4f raw %.4f | imax %.2f imean %.2f | da/a %.1e drift %.1e"%(n,v['emax'],v['emean'],v['e_raw'],v['imax'],v['imean'],v['da'],v['adrift']))
