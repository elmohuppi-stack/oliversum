import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from grenzen import *
def rb(args):
    tag,kw=args
    a,b_=45e3,75e3   # Verlust faellt mit R
    for i in range(9):
        c=0.5*(a+b_); l,_=loss({**kw,'R':c})
        if l<0.1: b_=c
        else: a=c
    return "%-20s R_min(10%%) = %.1f km"%(tag,b_/1000)
if __name__=='__main__':
    J=[("basis",{}),("pess",PESS),("K=1",dict(K=1.)),("K=0",dict(K=0.)),("uv x10",dict(uv=10.)),("uv x30",dict(uv=30.)),("uv x100",dict(uv=100.)),("Wd=1 (unphys.)",dict(Wd=1.0)),
       ("CO2-Kuehlung aus",dict(co2cool=False)),("kO/10",dict(kO=1.5e-19)),("Wirbelwaerme",dict(eddyheat=True)),("Welle 1e-5",dict(Fw=1e-5)),("Welle 1e-4",dict(Fw=1e-4))]
    with Pool(8) as p:
        for s in p.imap(rb,J): print(s,flush=True)
    for f in (0.0,1e-5,1e-4): print("Fw",f,fmt(run(Fw=f,nsteps=2500)))
