import sys, numpy as np, multiprocessing as mp
sys.path.insert(0,'/private/tmp/claude-501/s/933323109790/scratchpad/blind-r3b')
import thermo as t
FT=[0.004,0.01,0.03,0.1,0.2]
def job(a):
    Rkm,lab,kw=a
    t.R=Rkm*1e3; t.GM=9.81*t.R**2
    Matm=5.2e15*(Rkm/63.5)**2; B=0.1*Matm/(3e8*t.yr)
    Fs=np.unique(np.concatenate([np.geomspace(1e-5,0.2,22),FT])); T0=None; out={}; Fh=None
    for F in Fs:
        d=t.run(F,T0=T0,**kw)
        if d['status']=='hydro': Fh=F; break
        T0=(d['r'],d['T'])
        if any(abs(F-f)<1e-12 for f in FT): out[F]=(d['Texo'],d['lam'],d['QXe']/B)
    s=f"R={Rkm} km {lab}: "+(f"hydro at F>={Fh:.3g}" if Fh else "bound to 0.2")+" | "+" ".join(f"F={F}:T={v[0]:.0f},lam={v[1]:.1f},xB={v[2]:.1e}" for F,v in out.items())
    return s
if __name__=="__main__":
    X=lambda c,o,w: {'CO2':c,'O2':0.005,'O':o,'H2O':w}
    cases=[(Rk,lab,kw) for Rk in [150,300,600,1000,2000] for lab,kw in [("CO2 1%",dict(x0=X(0.01,0.01,1e-7),extra_esc_heat='local')),("CO2 0",dict(x0=X(0,0.0,1e-7),extra_esc_heat='local'))]]
    with mp.Pool(8) as p:
        for s in p.imap(job,cases): print(s,flush=True)
