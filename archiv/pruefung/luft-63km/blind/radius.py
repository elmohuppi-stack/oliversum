import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from multiprocessing import Pool
from modell import run,fmt
from grenzen import loss,PESS
def f(args):
    tag,R,kw=args
    l,o=loss(dict(R=R*1000.,**kw))
    s="%-6s R=%g km Verlust %.3g"%(tag,R,l)
    if not isinstance(o,str): s+=" rx/R %.2f Tx %.0f xXe %.2g it %d chgT %.1e"%(o['rx'],o['Tx'],o['xXe'],o['it'],o['chgT'])
    else: s+=" "+o
    # UV-Schwelle
    if l<0.1:
        a,b_=0.,np.log(3000)
        lb,_=loss(dict(R=R*1000.,**{**kw,'uv':3000.}))
        if lb>0.1:
            for i in range(8):
                c=0.5*(a+b_); lc,_=loss(dict(R=R*1000.,**{**kw,'uv':float(np.exp(c))}))
                if lc<0.1: a=c
                else: b_=c
            s+=" | UV-Schwelle x%.3g"%np.exp(0.5*(a+b_))
    return s
if __name__=='__main__':
    J=[("basis",R,{}) for R in (20,25,30,35,40,50,63.71,80,100)]+[("pess",R,PESS) for R in (30,35,40,45,50,55,63.71,80,100)]
    with Pool(8) as p:
        for s in p.imap(f,J): print(s,flush=True)
