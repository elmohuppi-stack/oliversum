import math as m
G=6.674e-11*1000; sig=5.670374e-8; kB=1.380649e-23; u=1.66053907e-27; Rg=8.314462
k=6350/2600; SUN=100**(1/3)
R=2600*k; g=9.81; GM=g*R*R; M=GM/G
print("k",k,"R",R,"M",M,"rho",M/(4/3*m.pi*R**3),"vesc",m.sqrt(2*g*R),"vcirc",m.sqrt(g*R))
Rs=10000*k; gs=564; GMs=gs*Rs**2; Ms=GMs/G
print("Sun R",Rs,"M",Ms,"vesc",m.sqrt(2*gs*Rs),"rho",Ms/(4/3*m.pi*Rs**3))
a={'glut':18000,'home':42000,'duene':88000,'frost':148000,'ring':300000}
for n,v in a.items():
  A=v*SUN*k; T=2*m.pi*m.sqrt(A**3/GMs)
  print(n,"a",A,"T min",T/60,"sun disc deg",2*m.degrees(m.atan(Rs/A)))
aw=5990e3; print("salz sun disc",2*m.degrees(m.atan(Rs/aw)), "a(km)",aw/1e3)
d=42000*SUN*k
S=4*sig*288**4/0.7; L=S*4*m.pi*d**2; print("S",S,"L",L, "S/1361",S/1361)
for A in (0.25,0.3,0.35): print("A",A,"Teq",(S*(1-A)/(4*sig))**0.25)
print("S for 295K A0.25", 4*sig*295**4/0.75)
# atmosphere
for mu in (220,222):
  mm=mu*u; H=kB*288/(mm*g); print(mu,"H",H,"lam288",R/H,"lam137",R*mm*g/(kB*137))
cp=4*kB/(220*u); print("cp",cp,"lapse K/km",g/cp*1000, "col",30000/g)
print("cp 222",4*kB/(222*u), g/(4*kB/(222*u))*1000)
# sound
gam=1.23
c0=m.sqrt(gam*kB*288/(220*u)); print("c288",c0)
for T in (296,293.33,288,280): print(T, c0*m.sqrt(T/288))
print("c with gamma 4/3",m.sqrt(4/3*kB*288/(220*u)),"gamma 1.06",m.sqrt(1.06*kB*288/(220*u)))
print("gamma implied by cp=4k:",4/3, "cp implied by gamma 1.23 (k units):",1.23/0.23)
# lat profile mean
import numpy as np
phi=np.linspace(0,np.pi/2,200001); f=1-2*phi/(np.pi/2)
mean=np.trapezoid(f*np.cos(phi),phi)/np.trapezoid(np.cos(phi),phi); print("area mean latFactor",mean,"-> T mean",288+8*mean)
# also with T^4 mean (radiative)
T=288+8*f; print("radiative-eff T",(np.trapezoid(T**4*np.cos(phi),phi)/np.trapezoid(np.cos(phi),phi))**0.25)
# kiesel
Rk=550*k; Mk=0.7*Rk**2/G; ak=11500*k
print("Kiesel M",Mk,"a",ak,"T min",2*m.pi*m.sqrt(ak**3/GM)/60)
# tides
dsun=d
eta_s=(Ms/M)*(R/dsun)**3*R; eta_k=(Mk/M)*(R/ak)**3*R
print("Ms/M",Ms/M,"eta sun (W2/g coef)",eta_s,"range 1.5x",1.5*eta_s,"2x",2*eta_s,"kiesel",eta_k,"ratio",eta_s/eta_k)
rH=dsun*(M/(3*Ms))**(1/3); print("Hill radius",rH,"R/rH",R/rH, "dsun/rH?")
# solar day
sid=30; yr=2*m.pi*m.sqrt(dsun**3/GMs)/60; sol=1/(1/sid+1/yr); print("year",yr,"solar day",sol,"half",sol/2)
veq=2*m.pi*R/(sol*60); print("subsolar speed",veq,"c(45m)",m.sqrt(g*45),"Airy factor",1/(1-(veq/m.sqrt(g*45))**2))
for h in (20,45,100,111,200): print("h",h,"c",m.sqrt(g*h))
print("depth for resonance", veq**2/g)
# currents progressive shallow wave u=eta*sqrt(g/h)
for eta in (6.4,9.6,12.8): print("u for eta",eta, eta*m.sqrt(g/45))
# euphotic
for z in (100,150): Kd=m.log(100)/z; print(z,"Kd",Kd,"extra",m.log(1.64)/Kd)
# tidal power
for H in (19.2,25.6): print("tide power W/m2",1000*g*H**2/(sol*60))
