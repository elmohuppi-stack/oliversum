import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from grenzen import *
if __name__=='__main__':
    with Pool(8) as p:
        S=[("CO2 0.03 uv%g"%u,dict(xco2=0.03,uv=u)) for u in (15,18,21,24,27,300,1000,3000)]
        for s in p.imap(single,S): print(s,flush=True)
