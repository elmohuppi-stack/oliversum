import numpy as np
G=6.674e-9; ME=5.972e24; R=63.5e3; g=9.81; M=g*R**2/G; rho=M/(4/3*np.pi*R**3)
yr=3.156e7; day=86400
print("M=%.3e rho=%.0f"%(M,rho))
# orbit consistency
for P in (20,30):
  for v in (6e3,7e3,8e3):
    GM=P*day*v**3/(2*np.pi); a=GM/v**2
    print(f"P={P}d v={v/1e3}km/s -> M*={GM/G/ME:.2f} ME a={a:.2e} m")
# structure: two-layer
rr=3300.; x3=1-0.35*rho/rr; rc=0.65*rho/x3; x=x3**(1/3)
alpha=0.4*(rc*x**5+rr*(1-x**5))/rho
s=1.5*(1-1.5*alpha); kf=(4-s**2)/(1+s**2)
print(f"core rho={rc:.0f} rcore={x*R/1e3:.1f} km shell={R*(1-x)/1e3:.1f} km C/MR2={alpha:.3f} k2fluid(DR)={kf:.2f}")
for mu in (3e10,5e10,7e10):
  print(f" mu={mu:.0e}: homogeneous k2={1.5/(1+19*mu/(2*rho*g*R)):.4f}")
# Andrade Q at semidiurnal forcing for 5h day
from math import gamma,sin,pi
for eta in (1e16,1e17,1e18,1e19,1e20):
  w=2*2*pi/(5*3600); tau=eta/5e10
  for a_ in (0.2,0.3):
    Qi=(w*tau)**(-a_)*gamma(1+a_)*sin(a_*pi/2)+1/(w*tau)
    print(f" eta={eta:.0e} alpha={a_}: Q_andrade~{1/Qi:.0f}")
def n_(P): return 2*np.pi/(P*day)
def solid_rate(kQ,P): return 1.5*kQ*n_(P)**4*R/(alpha*g)
print("\n== Q1 solid tide: dOmega over 700 Myr / 1 Gyr (constant Q) ==")
for P in (20,25,30):
  for kQ in (8e-5,3e-4,1e-3,4e-3):
    r=solid_rate(kQ,P); 
    out=[]
    for P0h in (2,4,6,10):
      O0=2*np.pi/(P0h*3600)
      for T in (0.7e9,1e9):
        O=O0-r*T*yr
        out.append("despun" if O<=n_(P)*1.0 else f"{2*np.pi/O/3600:.2f}")
    print(f"P={P}d k2/Q={kQ:.0e} rate={r:.2e}  P0=2,4,6,10h -> [0.7Gyr,1Gyr]:",out)
print("\n== Q2 thermal tide ==")
cp=2.5*8.314/0.1313; Rs=8.314/0.1313; kap=Rs/cp
for Tm in (250,):
  H=Rs*Tm/g
for P in (20,30):
  for fatm in (0.15,0.4,0.7):
    for A in (0.45,0.58):
      F0=2200*(1-A); Q22=15/64*F0*fatm
      Ph=5; Om=2*np.pi/(Ph*3600); sig=2*(Om-n_(P))
      H=Rs*250/g
      dps=kap*Q22/(sig*H)
      N=8*np.pi/5*n_(P)**2*R**4*dps*1.0/g
      C=alpha*M*R**2
      rate=N/C; Aconst=rate*Om
      print(f"P={P} fatm={fatm} A={A}: Q22={Q22:.0f} W/m2 dps={dps:.1f} Pa N={N:.2e} Nm dOm/dt={rate:.2e} t_e={Om/rate/yr/1e6:.0f} Myr; equiv solid k2/Q={rate/solid_rate(1,P):.3f}")
      # evolve 300 Myr with dO/dt=Aconst/O (sigma~2Om), from 5h
      for t in (50e6,300e6):
        O2=Om**2+2*Aconst*t*yr; print(f"     after {t/1e6:.0f} Myr from 5h: day={2*np.pi/np.sqrt(O2)/60:.0f} min ; from rest: {2*np.pi/np.sqrt(2*Aconst*t*yr)/60:.0f} min")
print("H=%.0f m kappa=%.2f cp=%.0f tau_rad=%.0f d"%(Rs*250/g,kap,cp,cp*1e6/g/(4*5.67e-8*250**3)/day))
for T in (190,250,310):
  c=np.sqrt(5/3*Rs*T); sL=np.sqrt(6)*c/R
  print(f"Lamb T={T}: c={c:.0f} m/s, deg2 period={2*np.pi/sL/60:.1f} min -> semidiurnal lock day~{2*2*np.pi/sL/60:.0f} min; Lamb param(5h)={4*(2*np.pi/18000)**2*R**2/c**2:.2f}")
print("\n== Q3 ocean ==")
for P in (20,30): print(f"P={P}: eq tide W22/g amplitude={0.75*n_(P)**2*R**2/g*1e3:.2f} mm (sectoral), full range ~{1.5*n_(P)**2*R**2/g*1e3:.1f} mm")
for H in (30,50,100,200,300,500,1000,2000,4000):
  c=np.sqrt(g*H); w2=np.sqrt(6*g*H*(1-3*1000/(5*rho)))/R
  out=f"H={H} m c={c:.0f}: global deg2 period={2*np.pi/w2/3600:.2f} h"
  for cov,th in ((0.3,np.arccos(1-0.6)),(0.5,np.pi/2),(0.7,np.arccos(1-1.4))):
    Pk=2*np.pi*R*np.sin(th); D=2*th*R
    out+=f" | cov{cov}: Kelvin-perim {Pk/c/3600:.2f} h, slosh {2*D/c/3600:.2f} h"
  print(out)
# ocean torque per unit Im k
for P in (20,30):
  print(f"P={P}: torque per Im k = {1.5*n_(P)**4*R**5/G:.2e} Nm; k_ocean scale 3rho_w/5rho={0.6*1000/rho:.3f}")
# rotation
for Ph in (4,6):
  Om=2*np.pi/(Ph*3600); q=Om**2*R/g; J2=kf*q/3
  for P in (20,30):
    prec=1.5*n_(P)**2/Om*J2/alpha
    print(f"day {Ph}h: q={q:.2e} J2={J2:.1e} flattening~{(kf+... if False else 0)+0.5*q*(1+kf):.1e} precession period={2*np.pi/prec/yr:.0f} yr (P={P}d)")
print("breakup period %.1f min"%(2*np.pi/np.sqrt(g/R)/60))
