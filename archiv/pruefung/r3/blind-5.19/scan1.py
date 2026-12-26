import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
import thermo as t, numpy as np, time
from fortschritt import schritte
B=t.budget(3e8)
def show(F,**kw):
    t0=time.time(); d=t.run(F,**kw)
    T=d['T']
    print(f"F={F:<6} {kw} -> {d['status']} Tmax={d['Tmax']:.0f} Texo={d['Texo']:.0f} rexo={d['rexo']/1e3:.0f} lamXe={d['lam']:.1f} QXe={d['QXe']:.1e} ({d['QXe']/B:.1e}xB) esc:"+" ".join(f"{s}={v:.2g}" for s,v in d['esc'].items())+f" rpk={d['rpk']/1e3:.0f} rhom={d['rhom']/1e3:.0f} xXe_exo={d['xexo']['Xe']:.1e} it={d['its']} ch={d['ch']:.0e} {time.time()-t0:.0f}s",flush=True)
    return d
if __name__=="__main__":
    combos=[(xc,F) for xc in [1e-2,1e-3,1e-4,1e-5,0] for F in [0.004,0.03,0.2]]
    for xc,F in schritte(combos, label=lambda c: f"CO2={c[0]:g} F={c[1]:g}"):
        show(F,x0={'CO2':xc,'O2':0.005,'O':0.01,'H2O':1e-7})
