import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from modell import *
from multiprocessing import Pool
cases=[("Basis",{}),("N=1000",dict(N=1000)),("rmax=20",dict(rmax=20))]
cases+=[("uv x%g"%u,dict(uv=u)) for u in [0.3,3,10,30,50,100,150,200,300,600,1000,3000]]
cases+=[("K=%g"%K,dict(K=K)) for K in [0,0.1,1,3,30,100,300,1000]]
cases+=[("Wirbelwaerme ein K=10",dict(eddyheat=True)),("CO2-Kuehlung aus",dict(co2cool=False)),("CO2 0.03%",dict(xco2=0.0003)),("CO2 3%",dict(xco2=0.03)),
 ("kO/10",dict(kO=1.5e-19)),("kO*4",dict(kO=6e-18)),("kXe=0",dict(kXe=0)),("kXe*10",dict(kXe=1e-21)),("Wd=1",dict(Wd=1.0)),("Wd=0",dict(Wd=0.0)),
 ("b/3",dict(bfac=1/3)),("b*3",dict(bfac=3)),("Leitung/3",dict(condfac=1/3)),("Leitung*3",dict(condfac=3)),("sigma/3",dict(sigfac=1/3)),("sigma*3",dict(sigfac=3)),
 ("sig_x/10",dict(sig_x=3e-20)),("sig_x*3",dict(sig_x=1e-18)),("O2 0.1%",dict(xo2=0.001)),("O2 3%",dict(xo2=0.03))]
def f(c):
    try: return "%-24s %s"%(c[0],fmt(run(nsteps=2500,**c[1])))
    except Exception as e: return "%-24s FEHLER %s"%(c[0],str(e)[:200])
if __name__=='__main__':
    with Pool(8) as p:
        for l in p.imap(f,cases): print(l,flush=True)
