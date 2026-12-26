import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from multiprocessing import Pool
from modell import run,fmt
PESS=dict(kO=1e-18,K=100.,sigfac=2.0)   # Wd bleibt 0.5 (geometrische Obergrenze)
def loss(kw):
    try:
        o=run(nsteps=2500,**kw)
        return (10. if o['open'] else o['loss']),o
    except Exception as e: return (np.nan,str(e)[:150])
def bis(args):
    tag,var,lo,hi,kw=args   # Verlust steigt von lo nach hi
    a,b_=np.log(lo),np.log(hi)
    la,_=loss({**kw,var:lo}); lb,_=loss({**kw,var:hi})
    if not (la<0.1<lb): return "%-28s %s: kein Vorzeichenwechsel, Verlust(%g)=%.2g Verlust(%g)=%.2g"%(tag,var,lo,la,hi,lb)
    for i in range(9):
        c=0.5*(a+b_); l,_=loss({**kw,var:float(np.exp(c))})
        if l<0.1: a=c
        else: b_=c
    return "%-28s Schwelle %s = %.3g (10%% Verlust)"%(tag,var,np.exp(0.5*(a+b_)))
def single(args):
    tag,kw=args; l,o=loss(kw)
    return "%-28s %s"%(tag,o if isinstance(o,str) else fmt(o))
if __name__=='__main__':
    with Pool(8) as p:
        for s in p.imap(single,[("b/3",dict(bfac=1/3)),("b*3",dict(bfac=3)),("pess uv1",PESS)]): print(s,flush=True)
        J=[("UV Basis","uv",1,2000,{}),("UV K=0","uv",1,2000,dict(K=0.)),("UV K=100","uv",1,2000,dict(K=100.)),("UV CO2 1%","uv",1,3000,dict(xco2=0.01)),
           ("UV Wd=1","uv",1,2000,dict(Wd=1.0)),("UV kO/10","uv",1,2000,dict(kO=1.5e-19)),("UV O2 0.1%","uv",1,2000,dict(xo2=0.001)),("UV O2 3%","uv",1,2000,dict(xo2=0.03)),
           ("UV pessimistisch","uv",0.1,2000,PESS),("UV b*3","uv",1,2000,dict(bfac=3)),("UV Leitung/3","uv",1,2000,dict(condfac=1/3))]
        J+=[("Welle n=%g"%nw,"Fw",1e-7,1.0,dict(nw=nw)) for nw in (1e16,1e17,5e17,1e18)]
        J+=[("Welle pess n=5e17","Fw",1e-8,1.0,{**PESS,'nw':5e17}),("Welle n=5e17 K=100","Fw",1e-7,1.0,dict(nw=5e17,K=100.))]
        J+=[("K Basis","K",10,1e5,{}),("K uv10","K",1,1e5,dict(uv=10.)),("CO2 Basis (hoch=wenig)","xco2inv",1,1,{})][:2]
        for s in p.imap(bis,J): print(s,flush=True)
