import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
import numpy as np, seclib
from fortschritt import schritte
yr=365.25
def test_particle_freqs(a,a1,a2,m1,m2):
    # A_pp(a) and B_pp(a) from both giants (rad/day), test particle at a [a0]
    n=2*np.pi/(25.03*a**1.5); A=0;B=0
    for ak,mk in ((a1,m1),(a2,m2)):
        if ak>a: al=a/ak; alb=al
        else: al=ak/a; alb=1.0
        b1=seclib.lap(1.5,1,al); c=0.25*n*mk*al*alb
        A+=c*b1; B-=c*b1
    return A,B
def giant_modes(a1,a2,m1,m2):
    A,B,n=seclib.matrices([a1,a2],[m1,m2])
    gA=np.linalg.eigvals(A); gB=np.linalg.eigvals(B)
    return np.sort(gA.real),np.sort(gB.real)
def locate(a1,a2,m1,m2,lo=1.9,hi=3.2):
    gA,gB=giant_modes(a1,a2,m1,m2)
    aa=np.linspace(lo,hi,261); Ap=[];Bp=[]
    for a in aa:
        A,B=test_particle_freqs(a,a1,a2,m1,m2); Ap.append(A);Bp.append(B)
    Ap=np.array(Ap);Bp=np.array(Bp)
    res=[]
    for nm,arr,modes in (("g",Ap,gA),("s",Bp,gB)):
        for k,gm in enumerate(modes):
            if abs(gm)<1e-12: continue
            f=arr-gm
            for i in range(len(aa)-1):
                if f[i]*f[i+1]<0: res.append((nm,k,aa[i]+(aa[i+1]-aa[i])*f[i]/(f[i]-f[i+1]),2*np.pi/abs(gm)/yr))
    return res
if __name__=="__main__":
    cfgs=[("a L1",4.5,8.0,1e-3,3e-4),("a L2",5.2,9.0,1e-3,3e-4),("a C1",4.4,8.5,1e-3,3e-4),("a best",5.0,10.0,1e-3,3e-4),("d2 L1",4.5,8.0,3e-3,1e-4),("d2 N2",4.9,8.75,3e-3,1e-4),("d1 N3",4.7,9.0,1e-3,1e-4),("b1 L1",4.5,8.0,1e-3,1e-3),("b2 L1",4.5,8.0,3e-3,3e-3),("c L1",4.5,8.0,3e-4,1e-3),("e L1",4.5,8.0,1e-4,1e-4)]
    for nm,a1,a2,m1,m2 in schritte(cfgs, label=lambda c: c[0]):
        r=locate(a1,a2,m1,m2)
        print(f"{nm:7s} a1={a1} a2={a2}: saekulare Resonanzen im Gebiet 1.9-3.2 a0 (Typ, Mode, a [a0], Periode yr): "+"; ".join(f"{t}{k}@{a:.2f} (P={P:.0f}yr)" for t,k,a,P in r))
