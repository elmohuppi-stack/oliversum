import math as m
k=1.380649e-23; u=1.66053907e-27; R_=8.314462; G=6.674e-8; yr=3.15576e7
GM=9.81*6350**2; M=GM/G; Rp=6350
mk=0.7*(550*6350/2600)**2/G; print("M",M,"mk",mk)
Om=2*m.pi/1800
a0=11500*6350/2600; n=lambda a: m.sqrt(GM/a**3)
print("a0",a0,"n",n(a0),"P min",2*m.pi/n(a0)/60,"async",(GM/Om**2)**(1/3))
def dadt(a,kq,fac=True):
  r=3*kq*(mk/M)*(Rp/a)**5*n(a)*a
  return -r*((n(a)-Om)/n(a) if fac else 1)
for kq in (1e-5,1e-6,1e-7):
  print("kq",kq,"rate m/a",dadt(a0,kq)*yr, "no factor",dadt(a0,kq,False)*yr)
rhok=3*0.7/(4*m.pi*G*550*6350/2600); dR=2.44*Rp*(5530/rhok)**(1/3); print("rho kiesel",rhok,"Roche fluid",dR,"rigid",1.26*Rp*(5530/rhok)**(1/3))
def T(a1,a2,kq,fac=True):
  N=200000; t=0; h=(a2-a1)/N; a=a1
  for i in range(N):
    am=a+h/2; t+= h/dadt(am,kq,fac); a+=h
  return t/yr
for fac in (True,False):
  print("fac",fac,"to Roche",T(a0,dR,1e-5,fac),"to surface",T(a0,Rp+1343,1e-5,fac))
  print(" from 31.5km to now", T(31500,a0,1e-5,fac), "from 31.85", T(31850,a0,1e-5,fac))
# self-gravity stress vs strength
print("kiesel central stress Pa", 2*m.pi/3*G*rhok**2*(1343)**2)
# condensation with partial pressures; adiabat T=288-65.5z, p=0.3*(T/288)^4
def psat(T,Tb,dH): return m.exp(-dH/R_*(1/T-1/Tb))  # bar
for nm,Tb,x in [("C4F10",271.4,0.68*0.85),("C3F8",236.4,0.32*0.85)]:
  dH=88*Tb
  print(nm,"T at 0.08 bar",1/(1/Tb+R_*m.log(1/0.08)/dH))
  for z in [i*0.001 for i in range(0,4400)]:
    Tz=288-65.5*z; p=0.3*(Tz/288)**4
    if psat(Tz,Tb,dH)<x*p: print("  self-consistent cond z km",z,"T",Tz,"pp bar",x*p); break
print("C5F12 at 0.08", 1/(1/302+R_*m.log(1/0.08)/(88*302)))
# O2 15% mean mass
print("needed PFC mean with 15% O2 for 222:",(222-0.15*32)/0.85,"max with pure C4F10",0.85*238+0.15*32)
# water condensation
def es(T): return 611.2*m.exp(17.67*(T-273.15)/(T-29.65))
print("es268",es(268),"es288",es(288))
for e0 in (es(288)*0.95, 1000, es(268)):
  for z in [i*0.001 for i in range(0,2000)]:
    Tz=288-65.5*z; e=e0*(Tz/288)**4
    if es(Tz)<=e: print(" water e0",round(e0),"LCL m",z*1000,"T",Tz); break
print("freeze 273 at m",(288-273.15)/65.5*1000)
# ozone 3.5km pressure with plan profile
p15=(190/288)**4; H190=k*190/(222*u*9.81); print("p at 1.48 frac",p15,"p(3.5)/p0 plan-profile",p15*m.exp(-(3500-1480)/H190),"isoth",m.exp(-3.5/1.099))
# skin depth
for kap in (1e-6,4e-7):
  for P in (1800,1195):
    print("skin kappa",kap,"P",P,"mm",1000*m.sqrt(kap*P/m.pi))
print("night loss",5.670e-8*288**4*600)
print("air column heat cap 4k/m",3058*4*R_/0.222,"real",3058*809)
print("Rossby",20/(2*Om*1e4),"Coriolis ratio",Om/7.2921e-5)
beta=2*Om/Rp; Lb=m.sqrt(20/beta); print("Rhines km",Lb/1000,"jets pole-pole ~", m.pi*Rp/(m.pi*Lb))
print("chapman",m.sqrt(2*m.pi*6350*1099))
n0=3e4/(k*288)
for s in (5e-30,2e-29): 
  t0=n0*s*6620; print("limb tau at ground",t0, "z(tau=0.1)",1099*m.log(t0/0.1),"z(0.03)",1099*m.log(t0/0.03))
print("dew 0.27 bar alt",1099*m.log(.3/.27),"0.25",1099*m.log(.3/.25))
# stall/terminal
kk=0.0045
print("stall",m.sqrt(2*9.81/(kk*4.5*0.28)),"belly",m.sqrt(2*9.81/(kk*1.1)),"nose",m.sqrt(2*9.81/(kk*0.03)),"nose w mach1.25",m.sqrt(2*9.81/(kk*0.03*1.25)))
print("alpha at 100",2*9.81/(kk*1e4)/4.5*180/m.pi)
print("dv",507*9.80665*m.log(14660/10000),"hover fuel 60s",14660*(1-m.exp(-9.81*60/(507*9.80665))))
for f in (0.133,0.2): print("isp blend",1/((1-f)/507+f/5070))
fa=0.133*22*14660; fe=9.81*14660; s=fa/fe; print("hover share glut",s, 1/((1-s)/507+s/5070))
print("resupply",3058/91e6, 4600/91, 4600/6.6, "Earth CO2 0.2Gt/a per m2",0.2e12/5.1e14)
print("lapse glut",65.5*7/9.81,"duene",65.5*6/9.81,"c factors",[m.sqrt(T/288) for T in (500,200,90)])
print("glut top T",500-46.7*2.931,"duene 80K at",(200-80)/40.1)
