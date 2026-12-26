import numpy as np, subprocess, sys, math
AU=1.495978707e11; G=6.6743e-11; Msun=1.98847e30; D=86400.0
P=[("Mer",0.38709927,0.20563593,7.00497902,252.25032350,77.45779628,48.33076593,1.6601e-7),
("Ven",0.72333566,0.00677672,3.39467605,181.97909950,131.60246718,76.67984255,2.4478e-6),
("EMB",1.00000261,0.01671123,0.00001531,100.46457166,102.93768193,0.0,3.0404e-6),
("Mar",1.52371034,0.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891,3.2272e-7),
("Jup",5.20288700,0.04838624,1.30439695,34.39644051,14.72847983,100.47390909,9.5479e-4),
("Sat",9.53667594,0.05386179,2.48599187,49.95424423,92.59887831,113.66242448,2.8589e-4),
("Ura",19.18916464,0.04725744,0.77263783,313.23810451,170.95427630,74.01692503,4.3662e-5),
("Nep",30.06992276,0.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,5.1514e-5)]
def run(names,dt_d,T_yr,out_yr,tag):
    sel=[p for p in P if p[0] in names]
    lines=[f"{G} {Msun} {dt_d*D} {T_yr*365.25*D} {out_yr*365.25*D} {len(sel)} 0 0 0"]
    r=math.radians
    for n,a,e,I,L,vp,Om,mr in sel:
        w=r(vp-Om); M=r(L-vp)
        lines.append(f"{mr*Msun} {a*AU} {e} {r(I)} {r(Om)} {w} {M}")
    open(f"ss_{tag}.in","w").write("\n".join(lines)+"\n")
    res=subprocess.run(["./nbody",f"ss_{tag}.in",f"ss_{tag}"],capture_output=True,text=True)
    print(tag,res.stderr.strip(),flush=True)
if __name__=="__main__":
    import time
    t=time.time()
    run(["Jup","Sat"],5.0,1e4,10,"js5"); 
    run(["Jup","Sat"],20.0,1e4,10,"js20")
    run(["Mer","Ven","EMB","Mar","Jup","Sat","Ura","Nep"],2.0,1e5,10,"ss2")
    run(["Mer","Ven","EMB","Mar","Jup","Sat","Ura","Nep"],4.0,1e5,10,"ss4")
    print(time.time()-t)
