import numpy as np, pickle, glob, os
from load import load
rows=pickle.load(open("nbody_rows.pkl","rb"))
out=[]
P=out.append
P("### Tabelle 1: N-Körper, Lagen L1=(4,5/8,0), L2=(5,2/9,0); Riesen-e-Vektoren ausgerichtet (Δϖ=0), Start e_Planet=0,002, i_Riesen=0,3°/0,9°")
P("| Gruppe | Lage | e_R | T [yr] | e3 max | e3 mittel | i3 max [°] | Glutstein e max / i max | Heiße S. e max / i max | Kalte S. e max / i max | Riesen e max (1/2) | Δa3/a3 |")
P("|---|---|---|---|---|---|---|---|---|---|---|---|")
for r in rows:
    P("| %s | %s | %.2f | %.0e | %.4f | %.4f | %.2f | %.3f / %.2f | %.3f / %.2f | %.3f / %.2f | %.3f / %.3f | %.1e |"%(r['g'],r['l'],r['eg'],r['T'],r['e3max'],r['e3mean'],r['i3max'],r['e1max'],r['i1'],r['e2max'],r['i2'],r['e4max'],r['i4'],r['eg1'],r['eg2'],r['da3']))
open("tabelle1.md","w").write("\n".join(out)+"\n")
# Tabelle 2: best-lag runs
out=[];P=out.append
P("### Tabelle 2: Läufe mit anti-ausgerichteten (π) bzw. ausgerichteten (0) Riesen-e-Vektoren; A = Lagen L1/L2, F/G/H/N = andere Lagen (siehe Name/Bericht)")
P("| Lauf | T [yr] | e3 max | e3 mittel | i3 max | Glut e/i | Heiße e/i | Kalte e/i | Riesen e max | dE |")
P("|---|---|---|---|---|---|---|---|---|---|")
for f in sorted(glob.glob("exp/A_*.out")+glob.glob("exp/F_*.out")+glob.glob("exp/H_*.out")+glob.glob("exp/N*.out")+glob.glob("exp/G_*.out")):
    tag=f[:-4]
    if not os.path.exists(tag+".final") and "G_" not in tag: continue
    try: t,B,raw,dE,dL=load(tag,6)
    except Exception as ex: continue
    r=lambda j,k: B[j][k]
    P("| %s | %.0f | %.4f | %.4f | %.2f | %.3f / %.2f | %.3f / %.2f | %.3f / %.2f | %.3f / %.3f | %.0e |"%(os.path.basename(tag),t[-1],r(2,'e').max(),r(2,'e').mean(),r(2,'inc').max(),r(0,'e').max(),r(0,'inc').max(),r(1,'e').max(),r(1,'inc').max(),r(3,'e').max(),r(3,'inc').max(),r(4,'e').max(),r(5,'e').max(),dE.max()))
open("tabelle2.md","w").write("\n".join(out)+"\n")
