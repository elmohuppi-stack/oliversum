import sys, json, numpy as np, multiprocessing as mp
sys.path.insert(0,'/private/tmp/claude-501/s/933323109790/scratchpad/blind-r3b')
import thermo as t
B=t.budget(3e8)
FT=[0.001,0.004,0.01,0.03,0.1,0.2]
def job(args):
    lab,kw=args
    Fs=np.unique(np.concatenate([np.geomspace(1e-5,0.2,22),FT]))
    T0=None; out={}; Fh=None
    for F in Fs:
        d=t.run(F,T0=T0,**kw)
        if d['status']=='hydro': Fh=F; break
        T0=(d['r'],d['T'])
        if any(abs(F-f)<1e-12 for f in FT):
            out[F]=(d['Texo'],d['Tmax'],d['rexo']/1e3,d['lam'],d['QXe'],{k:float(v) for k,v in d['esc'].items()},d['status'])
    s=f"{lab}: hydro at F>={Fh}" if Fh else f"{lab}: bound to 0.2"
    for F,v in out.items():
        s+=f"\n   F={F}: Texo={v[0]:.0f} Tmax={v[1]:.0f} rexo={v[2]:.0f} lam={v[3]:.1f} QXe={v[4]:.2e} ({v[4]/B:.1e}xB) esc "+" ".join(f"{a}={b:.2g}" for a,b in v[5].items())+f" [{v[6]}]"
    return s
def X(c,o,w=1e-7,o2=0.005): return {'CO2':c,'O2':o2,'O':o,'H2O':w}
if __name__=="__main__":
    name=sys.argv[1]
    cases={
     'co2':[(f"CO2={c} O={o} kO={kO:.0e}",dict(x0=X(c,o),kO=kO,extra_esc_heat=False)) for c in [1e-2,3e-2,1e-1] for o in [0.01,0.05] for kO in [3e-18]],
     'h2o':[(f"H2O={w} CO2=0.01 O=0.01",dict(x0=X(0.01,0.01,w),extra_esc_heat=False)) for w in [1e-4,1e-3,1e-2,3e-2]],
     'misc':[("CO2=0.01 O=0.01 eta=0.1 kO=6e-18 K=30",dict(x0=X(0.01,0.01),eta=0.1,kO=6e-18,K=30.,extra_esc_heat=False)),
             ("CO2=0.01 O=0.01 eta=0.35",dict(x0=X(0.01,0.01),eta=0.35,extra_esc_heat=False)),
             ("CO2=0.01 O=0.01 K=1000",dict(x0=X(0.01,0.01),K=1000.,extra_esc_heat=False)),
             ("CO2=0.01 O=0.01 with esc-energy sink",dict(x0=X(0.01,0.01))),
             ("CO2=0.001 O=0.01",dict(x0=X(0.001,0.01),extra_esc_heat=False)),
             ("CO2=0 O=0 O2=0 (pure Xe+1e-7 H2O)",dict(x0=X(0,0,o2=0),extra_esc_heat=False))],
     'esc':[(f"LOCALESC CO2={c} O={o} H2O={w}",dict(x0=X(c,o,w),extra_esc_heat='local')) for c,o,w in [(0.01,0.01,1e-7),(0.1,0.05,1e-7),(0.01,0.01,1e-3),(0.01,0.01,1e-2),(0.01,0.01,3e-2),(0.01,0.01,0.1),(0.001,0.01,1e-7),(0,0,1e-7)]],
     'h2os':[(f"H2O=0.01 {lab}",dict(x0=X(0.01,0.01,0.01),extra_esc_heat='local',**kw)) for lab,kw in [("PW=1e-21",dict(PW300=1e-21)),("PW=1e-20",dict(PW300=1e-20)),("KW=2e-17",dict(KW=2e-17)),("N0w=3e18",dict(N0w=3e18)),("eta=0.1",dict(eta=0.1)),("eta=0.35",dict(eta=0.35)),("K=1000",dict(K=1000.)),("Tb=175",dict(Tb=175.,Tt=175.))]],
     'sens':[("CO2 1% kXe=1e-20 kO=6e-18",dict(x0=X(0.01,0.01),kXe=1e-20,kO=6e-18,extra_esc_heat='local')),
             ("CO2 1% O 2% kO=6e-18 eta=0.1",dict(x0=X(0.01,0.02),kO=6e-18,eta=0.1,extra_esc_heat='local')),
             ("CO2 3% O 2% kO=6e-18",dict(x0=X(0.03,0.02),kO=6e-18,extra_esc_heat='local')),
             ("CO2 1% O 1% Tb=210 Tt=210",dict(x0=X(0.01,0.01),Tb=210.,Tt=210.,extra_esc_heat='local'))],
    }[name]
    with mp.Pool(8) as p:
        for s in p.imap(job,cases): print(s,flush=True)
