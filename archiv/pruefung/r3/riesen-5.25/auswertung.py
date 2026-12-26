import numpy as np, glob, os
names=["Glutstein","heisse Schw.","Gruenhafen","kalte Schw.","Riese1","Riese2"]
def load(f):
    rows=[l.split() for l in open(f) if not l.startswith('#') and l.strip() and not l.startswith('t=')]
    return np.array(rows,float)
res=[]
for f in sorted(glob.glob('out/*.txt')):
    d=load(f)
    if len(d)<10: print(os.path.basename(f),'zu kurz',len(d)); continue
    t=d[:,0]; E=lambda k:d[:,1+3*k+1]; A=lambda k:d[:,1+3*k]; I=lambda k:d[:,1+3*k+2]
    h=len(t)//2
    print(f"{os.path.basename(f)[:-4]:34s} t_end {t[-1]:.2f} Mio a | e Gruenhafen max {E(2).max():.3f} (1. Haelfte {E(2)[:h].max():.3f}, 2. {E(2)[h:].max():.3f}) | e heisse max {E(1).max():.3f} | e kalte max {E(3).max():.3f} i kalte max {I(3).max():.1f} | Glutstein e max {E(0).max():.3f} | a Gruenhafen {A(2).min():.4f}-{A(2).max():.4f} | Riese1 a {A(4).min():.3f}-{A(4).max():.3f} Riese2 a {A(5).min():.3f}-{A(5).max():.3f}")
    res.append((f,d))
# Zwillinge: Abstand Gruenhafen
for base,tw in (("A_1e-3_4.5-8_e01","A2_1e-3_4.5-8_e01_pert"),("B_1e-3_4-8_e01","B2_1e-3_4-8_e01_pert")):
    a=load(f'out/{base}.txt'); b=load(f'out/{tw}.txt'); n=min(len(a),len(b))
    dist=np.linalg.norm(a[:n,-3:]-b[:n,-3:],axis=1); t=a[:n,0]
    sel=[int(n*x)-1 for x in (0.02,0.05,0.1,0.2,0.4,0.7,1.0)]
    print(base,'Zwillingsabstand (a0) bei t =',', '.join(f"{t[i]:.2f} Mio a: {dist[i]:.2e}" for i in sel))
    # Wachstum: Anpassung log dist ueber zweite Haelfte
    m=n//4; p=np.polyfit(t[m:n],np.log10(dist[m:n]+1e-30),1); q=np.polyfit(np.log10(t[m:n]),np.log10(dist[m:n]+1e-30),1)
    print('   exponentielle Anpassung: Zehnerpotenz je Mio a',round(p[0],2),'| Potenzgesetz-Exponent',round(q[0],2))
