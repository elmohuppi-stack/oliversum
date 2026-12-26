import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from grenzen import *
if __name__=='__main__':
    with Pool(8) as p:
        S=[("CO2 %g uv%g"%(c,u),dict(xco2=c,uv=u)) for c in (0.003,0.01,0.03) for u in (1,10,30,100)]
        for s in p.imap(single,S): print(s,flush=True)
    run(xco2=0.03,uv=30,nsteps=2500,verbose=True)
