import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
import numpy as np, seclib
from fortschritt import schritte
mp=5.93e18/1.77e25
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
yr=365.25
tgrid=np.arange(0,3e6,40.0)*yr
a1s=np.arange(4.0,5.51,0.1); a2s=np.arange(7.0,10.01,0.25)
out=open("scan_sec2.csv","w"); out.write("grp a1 a2 dphi e1 e2 e3 e4 e3bound eg1max eg2max i1 i2 i3 i4 hill\n")
combos=[(g,m1,m2,a1,a2) for g,(m1,m2) in groups.items() for a1 in a1s for a2 in a2s]
for g,m1,m2,a1,a2 in schritte(combos, label=lambda c: f"{c[0]} a1={c[3]:.2f} a2={c[4]:.2f}"):
      a=[0.4,0.7,1.0,1.9,a1,a2]; m=np.array([0.03*mp,mp,mp,mp,m1,m2])
      A,B,n=seclib.matrices(a,m)
      gA,VA=np.linalg.eig(A); gB,VB=np.linalg.eig(B)
      L=m*np.sqrt(a)
      for dphi in (0.0,np.pi):
        z0=np.array([0]*4+[0.05,0.05],complex)*np.exp(1j*np.array([0]*4+[0,dphi]))
        c=np.linalg.solve(VA,z0)
        z=VA@(c[:,None]*np.exp(1j*np.outer(gA,tgrid)))
        em=np.abs(z).max(axis=1); bound=np.abs(VA[2,:]*c).sum()
        # inclinations
        wg=np.sin(np.radians(np.array([0.3,0.9]))/2)*np.exp(1j*np.array([0,np.pi/2]))
        w0=np.zeros(6,complex); w0[4:]=wg
        winv=(L*w0).sum()/L.sum(); w0[:4]=winv   # planets coplanar with invariant plane initially
        cb=np.linalg.solve(VB,w0)
        w=VB@(cb[:,None]*np.exp(1j*np.outer(gB,tgrid)))
        wr=np.abs(w-(L[:,None]*w).sum(axis=0)[None,:]/L.sum())
        im=2*np.degrees(np.arcsin(wr.max(axis=1)))
        hill=0
        mm=(m1+m2)/3; rh=mm**(1/3)*(a1+a2)/2; hill=(a2-a1)/rh
        out.write(f"{g} {a1:.2f} {a2:.2f} {dphi:.2f} "+" ".join(f"{x:.5f}" for x in [em[0],em[1],em[2],em[3],bound,em[4],em[5],im[0],im[1],im[2],im[3],hill])+"\n")
out.flush()
