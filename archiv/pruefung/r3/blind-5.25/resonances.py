import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
import numpy as np, itertools
from fortschritt import schritte
mp=5.93e18/1.77e25
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
names=["Glut","Heiss","Gruen","Kalt","G1","G2"]
def width(mu_pert,e,k,j,jk):  # half-width in a/a (pendulum, C~1) ; j:(j-k) with j=p, order k
    return (4/3)*np.sqrt(3*mu_pert*e**k)*j/max(jk,1)
combos=[(l,a1,a2,g,m1,m2) for l,(a1,a2) in lags.items() for g,(m1,m2) in groups.items()]
for l,a1,a2,g,m1,m2 in schritte(combos, label=lambda c: f"{c[3]} {c[0]}"):
    a=np.array([0.4,0.7,1.0,1.9,a1,a2]); mu=np.array([0.03*mp,mp,mp,mp,m1,m2])
    P=a**1.5
    print(f"== {g} {l} a1={a1} a2={a2} mu=({m1:g},{m2:g}); P/P0 giants: {P[4]:.2f} {P[5]:.2f}; giant ratio P2/P1={P[5]/P[4]:.3f}")
    # giant-giant
    r=P[5]/P[4]; lst=[]
    for q in range(1,8):
        for p in range(q+1,q+8):
            if p-q<=7 and abs(r-p/q)/ (p/q)<0.02 and np.gcd(p,q)==1: lst.append((abs(r-p/q)/(p/q),p,q))
    lst.sort(); print("  G2:G1 nahe Resonanzen (p:q, Ordnung, rel. Abst.):",[(f"{p}:{q}",p-q,f"{d:.4f}") for d,p,q in lst[:4]])
    # hill / chirikov
    rh=((m1+m2)/3)**(1/3)*(a1+a2)/2; print("  Delta/R_H,mutual = %.1f  (Hill-stabil > 3.46); Wisdom-Chaoszone 1.3 mu^(2/7): G1: %.3f a1 (innen bis %.2f, aussen bis %.2f); G2: %.3f"%((a2-a1)/rh,1.3*m1**(2/7),a1*(1-1.3*m1**(2/7)),a1*(1+1.3*m1**(2/7)),1.3*m2**(2/7)))
    # planets vs giants
    for i in range(4):
        for j in (4,5):
            r=P[j]/P[i]; best=[]
            for q in range(1,12):
                for k in range(1,7):
                    p=q+k
                    if np.gcd(p,q)!=1: continue
                    d=abs(r-p/q)/(p/q)
                    # width criterion: resonance sits at frequency ratio; compare detuning (in n) with half-width of order-k with e~0.05 (giant e) 
                    w=width(mu[j],0.05,k,p,k)*1.5   # in dn/n ~ (3/2) da/a
                    if k<=6 and p<=30 and d<0.1: best.append((d/w if w>0 else 9,p,q,k,d,w))
            best.sort()
            print("   %s-%s: P ratio %.3f; naechste Resonanzen (Ordnung<=6, p<=30; Abst/Breite): %s"%(names[i],names[j],r,([(f"{p}:{q}",k,f"d={d:.3f}",f"w={w:.1e}") for _,p,q,k,d,w in best[:2]] or 'keine mit Ordnung<=6 innerhalb 10%')))

print("\nPlanet-Planet innen (Massen 3e-7: Breiten ~ sqrt(3e-7 e^k) < 1e-4):")
P=np.array([0.4,0.7,1.0,1.9])**1.5
for i in range(4):
    for j in range(i+1,4): print(" ",names[i],names[j],"P-Verhaeltnis %.3f"%(P[j]/P[i]))
