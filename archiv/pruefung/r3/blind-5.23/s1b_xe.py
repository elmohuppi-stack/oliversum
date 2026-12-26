# s1b_xe.py - Xe-Jeans-Verlust mit grossem Gitter (isotherm T oberhalb 1,5 km), plus Skalierung auf O/CO2 bei gleichen T
import numpy as np
kB=1.380649e-23; amu=1.66054e-27; yr=3.156e7
R=63.5e3; g0=9.81; GM=g0*R**2; A=4*np.pi*R**2; mXe=131.29*amu
def prof(T,zmax=3e6,N=400001,p0=4.2e5,z0=1.5e3):
    zz=np.linspace(z0,zmax,N); f=mXe*g0*(R/(R+zz))**2/(kB*T)
    I=np.concatenate([[0],np.cumsum(0.5*(f[1:]+f[:-1])*np.diff(zz))]); return zz,p0/(kB*T)*np.exp(-I)
print("T[K]  zex[km]  lam   Phi[m-2 s-1]  Verlust[kg/yr]  tau_Xe[yr] (Vorrat 5.2e15 kg)")
for sig in (3.2e-19,5.0e-19):
  print("sigma_coll=",sig)
  for T in (200,220,240,250,260,270,280,290,300,320,350):
    zz,n=prof(T); tau=np.concatenate([np.cumsum((n*sig*np.diff(zz,append=zz[-1]))[::-1])[::-1]])
    i=np.argmin(abs(tau-1)); rr=R+zz[i]; lam=GM*mXe/(kB*T*rr); v0=np.sqrt(2*kB*T/mXe)
    w=v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam); F=n[i]*w
    L=F*A*mXe*yr; print("%4d %8.0f %6.2f %10.2e %10.2e %10.2e"%(T,zz[i]/1e3,lam,F,L,5.2e15/L))
