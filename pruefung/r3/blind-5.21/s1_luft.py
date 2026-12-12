# Atmosphaere Gruenhafen: Xenon 10 bar, g(r), Troposphaere trockenadiabatisch bzw. flacher, Stratosphaere isotherm
import numpy as np
G=6.674e-9; R=63.5e3; mu=9.81*R**2
Rg=8.314; Mx=0.1313*0.99+0.032*0.01+0.044*0.005  # mol. Masse ~0.1305
cp_mol=20.8; cp=cp_mol/Mx
def make(Ts=310., lapse_frac=1.0, Tstrat=222., p0=1e6, ztop=200e3, dz=10.):
    z=np.arange(0,ztop,dz); T=np.empty_like(z); p=np.empty_like(z)
    T[0]=Ts; p[0]=p0
    for i in range(1,len(z)):
        r=R+z[i-1]; gg=mu/r**2
        Tn=max(Tstrat, T[i-1]-lapse_frac*gg/cp*dz)
        Tm=0.5*(T[i-1]+Tn)
        p[i]=p[i-1]*np.exp(-Mx*gg*dz/(Rg*Tm)); T[i]=Tn
    rho=p*Mx/(Rg*T)
    return z,T,p,rho
if __name__=="__main__":
    print(f"cp Xe-Luft={cp:.0f} J/kgK, trockenadiabat. Gradient am Boden={9.81/cp*1e3:.0f} K/km")
    print(f"Schall 310K={np.sqrt(5/3*Rg*310/Mx):.0f} m/s, 222K={np.sqrt(5/3*Rg*222/Mx):.0f} m/s")
    print(f"Dichte Boden={1e6*Mx/(Rg*310):.1f} kg/m3; Saeule p/g={1e6/9.81:.3g} kg/m2")
    for name,kw in [("A: trockenadiabat 310->222K",dict()),
                    ("B: halber Gradient, Strat 240K",dict(lapse_frac=0.5,Tstrat=240.)),
                    ("C: isotherm 310K (oberes Extrem)",dict(lapse_frac=0.0,Tstrat=310.))]:
        z,T,p,rho=make(**kw)
        print("\n"+name)
        for h in (0,2,4,8,12,16,20,30,40,50,60,80,100,150):
            i=int(h*1e3/10)
            print(f"  z={h:4d} km T={T[i]:5.0f} K p={p[i]/1e5:9.3e} bar rho={rho[i]:9.3e} kg/m3")
