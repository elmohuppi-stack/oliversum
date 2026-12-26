# s1_escape.py - Verlustmodell O/O2/CO2/CO/Xe/H: Jeans + diffusionsbegrenzt (Hunten), Photochemie, Energie
import numpy as np
from scipy.integrate import solve_ivp
kB=1.380649e-23; amu=1.66054e-27; G=6.674e-11; yr=3.156e7
R=63.5e3; g0=9.81; GM=g0*R**2; A=4*np.pi*R**2
mXe=131.29*amu
sig={'O':3.5e-10,'O2':3.76e-10,'CO2':4.0e-10,'CO':3.8e-10,'H':3.2e-10}   # LJ-artige Durchmesser Spezies-Xe (Gedaechtnis, +-15%)
mass={'O':16,'O2':32,'CO2':44,'CO':28,'H':1.0}
def g(z): return g0*(R/(R+z))**2
def bcoef(sp,T):
    mu=mass[sp]*amu*mXe/(mass[sp]*amu+mXe)
    return 3/(16*sig[sp]**2)*np.sqrt(2*np.pi*kB*T/mu)      # D*n [1/m/s], Omega11=1
# Hintergrund: Xe, isotherm T oberhalb z0=1.5 km, p0 am Fuss der Isothermen
def nbg_fun(T,z0=1.5e3,p0=4.2e5):
    zz=np.linspace(z0,600e3,60001)
    integrand=mXe*g(zz)/(kB*T)
    I=np.concatenate([[0],np.cumsum(0.5*(integrand[1:]+integrand[:-1])*np.diff(zz))])
    n=p0/(kB*T)*np.exp(-I)
    return zz,n
def solve(sp,T,K0,f0,verbose=False):
    zz,n=nbg_fun(T)
    m=mass[sp]*amu; b=bcoef(sp,T)
    # Exobasis: kollisionale Dicke tau(z)=int sigma_coll*n dz =1 ; sigma_coll=pi*sig^2 (Xe + Spezies)
    sc=np.pi*sig[sp]**2
    tau=np.concatenate([np.cumsum((n*sc*np.diff(zz,append=zz[-1]))[::-1])[::-1]])
    iex=np.argmin(abs(tau-1)); zex=zz[iex]; nex_bg=n[iex]
    # Spurenspezies-Teil: r=n_i/n_bg ; dr/dz=(r b s - Phi)/(b+K n); s=(mXe-m)g/kT
    s=lambda z:(mXe-m)*g(z)/(kB*T)
    nint=lambda z:np.interp(z,zz,n)
    def rhs(z,r,Phi): return (r*b*s(z)-Phi)/(b+K0*nint(z))
    zs=np.linspace(zz[0],zex,4000)
    ra=solve_ivp(lambda z,r:rhs(z,r,0.0),[zz[0],zex],[f0],t_eval=[zex],rtol=1e-8,atol=1e-30,method='LSODA').y[0,-1]
    rb=solve_ivp(lambda z,r:rhs(z,r,1.0),[zz[0],zex],[0.0],t_eval=[zex],rtol=1e-8,atol=1e-30,method='LSODA').y[0,-1]
    # Spezies-Dichte am Exobasis: n_i=r*n_bg. Hinweis: oberhalb der Homopause ist n_bg(Xe) nur Buchhaltung.
    r_ex_dyn=lambda Phi: ra+Phi*rb
    # Jeans-Randbedingung: Phi = n_i(zex)*w ; aber n_i am Exobasis des *Spurenstoffs* liegt hoeher (leicht) als Xe-Exobasis -> iteriere zex je Spezies via eigenes tau (O2 etc.)
    rr=zex+R
    lam=GM*m/(kB*T*rr); v0=np.sqrt(2*kB*T/m); w=v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)
    Phi_j=w*nex_bg*ra/(1-w*nex_bg*rb)      # gekoppelt (diffusion + Jeans)
    Phi_lim=f0*b*s(zz[0])                  # Hunten-Grenze am Fuss (g bei z0)
    Phi_lim2=f0*b*(mXe-m)*g(0)/(kB*T)
    # Homopause-Hoehe: b = K n
    ih=np.argmin(abs(b-K0*n)); zh=zz[ih]
    return dict(zex=zex,lam=lam,w=w,Phi=Phi_j,Phi_lim=Phi_lim2,zh=zh,nex=nex_bg)
def kgyr(Phi,sp): return Phi*A*mass[sp]*amu*yr   # kg/yr (Phi in m^-2 s^-1)
if __name__=="__main__":
    print("v_esc Boden=%.0f m/s, GM=%.3e"%(np.sqrt(2*GM/R),GM))
    mp=mXe
    print("Schwerpunkt Xe-Skalenhoehe 280K: %.0f m"%(kB*280/(mXe*g0)))
    # Inventar
    M_atm=1e6/g0*A; M_O2=1e4/g0*A
    print("Atmosphaere %.2e kg ; O2 (10kPa) %.2e kg ; CO2 0.1-1%% -> %.2e..%.2e kg, C %.2e..%.2e kg"%(M_atm,M_O2,1e3/g0*A*0+ (1e3/g0*A), (1e4/g0*A), 1e3/g0*A*12/44,1e4/g0*A*12/44))
    # Spezies-Tabelle: O (f=0.02 Gesamt-O-Atome, d.h. alle O2 zu O), O2 (f=0.01), CO2 (0.001..0.01), CO(=CO2-Photolyse, f=0.001..0.01)
    cases=[('O',0.02),('O2',0.01),('CO2',0.001),('CO2',0.01),('CO',0.001),('CO',0.01)]
    print("\nT_exo  K0   Spez   f     zex[km] zh[km] lam  Jeans+Diff[kg/yr]  Hunten-Grenze[kg/yr]")
    for T in (220,250,280,350,500):
        for K0 in (1e1,1e3):
            for sp,f0 in cases:
                if sp in('CO2','CO') and f0==0.01 and K0==10: pass
                r=solve(sp,T,K0,f0)
                print("%4d %6.0e %-4s %6.3f %7.1f %6.1f %5.2f %10.2e %10.2e"%(T,K0,sp,f0,r['zex']/1e3,r['zh']/1e3,r['lam'],kgyr(r['Phi'],sp),kgyr(r['Phi_lim'],sp)))
    # Xe
    print("\nXe Jeans (einfach): ")
    sc=np.pi*(4.05e-10)**2
    for T in (250,350,500,800):
        zz,n=nbg_fun(T); tau=np.cumsum((n*sc*np.diff(zz,append=zz[-1]))[::-1])[::-1]; i=np.argmin(abs(tau-1))
        rr=R+zz[i]; lam=GM*mXe/(kB*T*rr); v0=np.sqrt(2*kB*T/mXe); w=v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)
        F=n[i]*w; print(" T=%d zex=%.0f km lam=%.1f Phi=%.2e/m2/s -> %.2e kg/yr (Vorrat 5.2e15 kg)"%(T,zz[i]/1e3,lam,F,kgyr(F,'O')*131.29/16))
