import numpy as np, seclib
mp=5.93e18/1.77e25; yr=365.25
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
print("LL: dominante Moden der Exzentrizitaet von Planet 3 (Periode yr, Anteil an Summe der Amplituden) fuer e_g=0.05, dphi=0 / pi; plus Giganten-Moden")
for g,(m1,m2) in groups.items():
  for l,(a1,a2) in lags.items():
    a=[0.4,0.7,1.0,1.9,a1,a2]; m=np.array([0.03*mp,mp,mp,mp,m1,m2])
    A,B,n=seclib.matrices(a,m); gA,VA=np.linalg.eig(A); gB,VB=np.linalg.eig(B)
    out=[]
    for dphi in (0,np.pi):
        z0=np.array([0]*4+[0.05,0.05],complex)*np.exp(1j*np.array([0]*4+[0,dphi]))
        c=np.linalg.solve(VA,z0); amp=np.abs(VA[2,:]*c); idx=np.argsort(-amp)[:3]
        out.append(" ".join(f"{2*np.pi/abs(gA[i].real)/yr:.0f}yr:{amp[i]/amp.sum():.2f}" for i in idx)+f" sum={amp.sum():.3f}")
    gp=np.sort(2*np.pi/np.abs(gA.real)/yr)
    # eigenfrequency of planet 3 alone driven (A33) 
    print(f"{g:3s} {l}: dphi=0: {out[0]} | dphi=pi: {out[1]} | alle g-Perioden {np.round(gp).astype(int).tolist()} | planet3 A33-Periode {2*np.pi/A[2,2]/yr:.0f} yr; s-Perioden {np.round(np.sort(2*np.pi/np.abs(gB.real[np.abs(gB.real)>1e-12])/yr)).astype(int).tolist()}")
