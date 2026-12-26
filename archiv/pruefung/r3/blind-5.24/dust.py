"""Poynting-Robertson-Drift, Sublimationsdauer (Eis bei Annaeherung), Abbremsung/Sinkgeschwindigkeit; Staub-Zufuhr als Nebenweg (Q5)."""
import numpy as np
G=6.674e-9;M=1.77e25;GM=G*M;c=2.998e8;L=1.6e23;a0=2.41e9;yr=3.15576e7
S0=L/(4*np.pi*a0**2)
print("PR-Zeit t = c r^2 /(4 beta GM) (Kreisbahn, Absorption Q_pr=1), beta = L Q A/(4 pi GM c m)")
for rho,name in [(2700,'Karbonat')]:
  for s in [1e-6,1e-5,1e-4,1e-3,1e-2,0.1,0.5,5.0]:
    A_m=3/(4*s*rho); beta=L*A_m/(4*np.pi*GM*c)
    row=[f"{name} r={s:g} m beta={beta:.2e}"]
    for r in [1.0,1.9,2.6]:
        t=c*(r*a0)**2/(4*beta*GM)/yr; row.append(f"t_PR({r}a0)={t:.2e} a")
    print("  ".join(row))
print("\nSublimationsrueckgang (Kugel, Gleichgewicht Absorption (1-A) S/4 = L_sub * Massenfluss), A=0.3:")
for name,rho,Ls in [('H2O-Eis',917,2.83e6),('CO2-Eis',1560,5.7e5)]:
    for r in [1,2.6,5,10,20,40]:
        rate=0.7*S0/r**2/4/Ls*yr/rho
        print(f"  {name:38s} r={r:4.1f} a0: Rueckgang {rate:9.3e} m/a")
print("\nVerweilzeit auf parabolischer Bahn q=1 innerhalb r<5 a0:  t = (2/3)sqrt2 ... ")
# Zeit r<R auf parabel mit q: t = sqrt(2 q^3/GM)*(x + x^3/3)... x=tan(f/2)
q=1.0*a0; 
for Rr in [2,5]:
    cosf=2*q/(Rr*a0)-1; x=np.sqrt((1-cosf)/(1+cosf)); t=2*np.sqrt(2*q**3/GM)*(x+x**3/3)/2*1  # Barker: t=sqrt(2q^3/GM)*(x+x^3/3)... 
    t=np.sqrt(2*q**3/GM)*(x+x**3/3)*2/2
    print(f" Verweil (beide Aeste) bei r<{Rr}a0: {2*np.sqrt(q**3*2/GM)*(x+x**3/3)/yr:.3f} a (Barker)")
