import numpy as np, glob, os, sys
from load import load
def line(tag):
    t,B,raw,dE,dL=load(tag,6)
    r=lambda j,k: B[j][k]
    return "%-28s T=%6.0f | e3 max %.4f mean %.4f i3max %.2f | e1 %.3f e2 %.3f e4 %.3f (mean %.3f) | i1 %.2f i2 %.2f i4 %.2f | eG %.3f %.3f | a3 range %.1e a4 range %.1e | dE %.0e"%(
      os.path.basename(tag),t[-1],r(2,'e').max(),r(2,'e').mean(),r(2,'inc').max(),r(0,'e').max(),r(1,'e').max(),r(3,'e').max(),r(3,'e').mean(),r(0,'inc').max(),r(1,'inc').max(),r(3,'inc').max(),r(4,'e').max(),r(5,'e').max(),(r(2,'a').max()-r(2,'a').min())/r(2,'a').mean(),(r(3,'a').max()-r(3,'a').min())/r(3,'a').mean(),dE.max())
if __name__=="__main__":
    for f in sorted(glob.glob(sys.argv[1])):
        tag=f[:-4]
        if os.path.exists(tag+".final"): print(line(tag))
