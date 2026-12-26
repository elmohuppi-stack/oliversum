import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from opik import *
from fortschritt import schritte
print("== Öpik analytische Formel vs. Monte-Carlo-Kreuzungslogik (korrigierte Zählung) ==")
for (a,e,i_deg) in schritte([(2.0,0.6,20.0),(1.5,0.45,10.0),(3.0,0.7,30.0),(2.5,0.8,5.0)], label=lambda c: f"a={c[0]} e={c[1]} i={c[2]}"):
    inc=np.radians(i_deg); r_crit=0.01
    P_an,U=opik_prev(a,e,inc,r_crit); P_mc,h=mc_crossing(a,e,inc,r_crit)
    print(f"a={a} e={e} i={i_deg}: U={U:.3f}  analytisch {P_an:.4e}  MC {P_mc:.4e} (Treffer {h})  Verhaeltnis MC/an={P_mc/P_an:.3f}")
