import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from grenzen import *
if __name__=='__main__':
    with Pool(8) as p:
        S=[("pess uv%g"%u,{**PESS,'uv':u}) for u in (0.3,1,10,30,100)]+[("K=%g uv%g"%(K,u),dict(K=K,uv=u)) for K in (1,3,30) for u in (3,10,30,100)]
        for s in p.imap(single,S): print(s,flush=True)
        J=[("UV pess","uv",1,3000,PESS),("UV K=1","uv",1,2000,dict(K=1.)),("UV K=3","uv",1,2000,dict(K=3.)),("UV K=30","uv",1,2000,dict(K=30.)),
           ("Welle pess n=5e17","Fw",1e-8,1.0,{**PESS,'nw':5e17}),("UV ohne CO2-Ausgang xco2 3%","uv",1,3000,dict(xco2=0.03))]
        for s in p.imap(bis,J): print(s,flush=True)
