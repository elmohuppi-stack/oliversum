import pathlib, sys; sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
import numpy as np, seclib, json, itertools
from fortschritt import schritte
mp=5.93e18/1.77e25
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
yr=365.25
tgrid=np.arange(0,3e6,40.0)*yr   # 3 Myr, 40-yr step
res=[]
a1s=np.arange(4.0,5.51,0.1); a2s=np.arange(7.0,10.01,0.25)
out=open("scan_sec.csv","w"); out.write("grp a1 a2 dphi e3max e3bound e4max e2max e1max inc3max g3_period_yr gmin_gap\n")
rng=np.random.default_rng(5)
combos=[(g,m1,m2,a1,a2) for g,(m1,m2) in groups.items() for a1 in a1s for a2 in a2s]
for g,m1,m2,a1,a2 in schritte(combos, label=lambda c: f"{c[0]} a1={c[3]:.2f} a2={c[4]:.2f}"):
      a=[0.4,0.7,1.0,1.9,a1,a2]; m=[0.03*mp,mp,mp,mp,m1,m2]
      A,B,n=seclib.matrices(a,m)
      gA,VA=np.linalg.eig(A)
      # use fixed small free e for planets, giants eg=0.05 unit; linear so e3max scales
      for dphi in (0.0,np.pi):
        e0=np.array([0.0]*4+[0.05,0.05]); vp0=np.array([0]*4+[0,dphi])
        z0=e0*np.exp(1j*vp0); c=np.linalg.solve(VA,z0)
        amp=np.abs(VA[2,:]*c)   # planet 3 mode amplitudes
        # time series max
        ph=np.exp(1j*np.outer(gA,tgrid)); z=VA@(c[:,None]*ph)
        em=np.abs(z)
        gp=np.sort(2*np.pi/np.abs(gA.real))/yr
        # period of planet 3 free precession ~ 2pi/|A33|
        out.write(f"{g} {a1:.2f} {a2:.2f} {dphi:.2f} {em[2].max():.5f} {amp.sum():.5f} {em[3].max():.5f} {em[1].max():.5f} {em[0].max():.5f} 0 {2*np.pi/abs(A[2,2])/yr:.0f} 0\n")
out.flush()
