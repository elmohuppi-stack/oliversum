import math
k=1.380649e-23; u=1.66053907e-27; NA=6.02214e23; Rg=8.314
R=6350; g=9.81; GM=g*R*R; A=4*math.pi*R**2
def H(T,m): return k*T/(m*u*g)
def lam(T,m): return g*R*m*u/(k*T)
print("H N2 288",H(288,28),"H 222",H(288,222),"R/H",R/H(288,222),"sqrt(220/28)",math.sqrt(220/28))
for m in (32,44,222,28):
  print("lam",m,lam(288,m),lam(137,m))
# Jeans ratios with n_exo fixed
def jf(T,m): l=lam(T,m); return math.sqrt(T)*(1+l)*math.exp(-l)
print("heavy 288->137",jf(137,222)/jf(288,222),"O2",jf(137,32)/jf(288,32))
# Jeans tau at surface (plan table), 1 bar
sig=5e-19
def tauJ(T,m,p=1e5,frac=1.0,mbar=None):
  mbar=mbar or m
  N=p/(g*mbar*u)*frac
  nexo=1/(sig*H(T,m)); v0=math.sqrt(2*k*T/(m*u)); l=lam(T,m)
  F=nexo*v0/(2*math.sqrt(math.pi))*(1+l)*math.exp(-l)
  return N/F/3.156e7
for T in (150,200,250,288): print("tauJ 222 1bar",T,tauJ(T,222)/1e6,"Myr")
print("tauJ 222 0.3bar 288",tauJ(288,222,3e4)/1e6,"576K",tauJ(576,222,3e4))
print("lam16 H",R/16)
# O2 minor
for T in (288,150,137):
  print("O2 Jeans tau a 0.3bar 15%",T,tauJ(T,32,3e4,0.15,220),"1bar 20%",tauJ(T,32,1e5,0.2,220))
# diffusion-limited
def b(T,mi,ma,d=4.9e-10):
  mu=mi*ma/(mi+ma)*u
  return 3/16*math.sqrt(2*math.pi*k*T/mu)/(math.pi*d*d)
for T in (288,150):
  bb=b(T,32,222); Ha=H(T,222)
  for p,f in ((1e5,0.2),(3e4,0.15)):
    Ntot=p/(g*220*u); F=bb*f/Ha*(1-32/222); print("DL",T,p,"b",bb,"tau a",f*Ntot/F/3.156e7)
# O2 column mass mixed vs plan
Ntot=3e4/(g*220*u); print("O2 col kg/m2 mixed",0.15*Ntot*32*u,"plan p/g",4500/g)
# CO2
for col in (2,6,4,9):
  x=(col/(44*u))/Ntot; print("CO2 col",col,"x %",x*100,"p Pa",x*3e4)
print("sheet co2: col 3.4 -> x",(3.4/(44*u))/Ntot*1e6,"ppm vs sheet 1112")
print("150 ppm earth =",150e-6*101325,"Pa -> here ppm",150e-6*101325/3e4*1e6)
# O2 escape flux and mass balance
for tau in (1e3,1e4,2e3):
  NO2=0.15*Ntot; F=NO2/(tau*3.156e7); mol=F/NA*3.156e7
  print("tau",tau,"O2 loss mol/m2/a",mol,"CO2 needed kg/m2/a",mol*0.044,"water if H escapes m/Myr",2*mol*0.018*1e6/1000)
print("volc CO2 mol/m2/a",4e-4/0.044,9e-4/0.044)
# energy
print("GM/R J/kg",GM/R,"per molecule eV",GM/R*222*u/1.602e-19)
Pabs=390*A; print("Pabs W",Pabs,"Mdot max kg/s",Pabs/(GM/R))
Matm=3e4/g*A; print("Matm",Matm,"tau if all sun days",Matm/(Pabs/(GM/R))/86400)
for f in (1e-6,3e-6,1e-5):
  P=f*2229*math.pi*(3.8*R)**2*0.15; md=P/(GM/R); print("EUV frac",f,"Mdot",md,"tau a",Matm/md/3.156e7)
print("allowed heating for 1Myr W",Matm/3.156e13*GM/R)
# isothermal n at infinity vs exobase
for T in (288,200,150,137):
  n0=3e4/(k*T); l=lam(T,222); print("T",T,"n_inf",n0*math.exp(-l),"n_exo~",1/(sig*H(T,222)),"lam needed",math.log(n0*sig*H(T,222)))
print("exobase lam at 3.8R",lam(288,222)/3.8)
# Parker 288
T=288; m=222*u; cs=math.sqrt(k*T/m); l=lam(T,222); rs=l/2*R; rho0=3e4/(g*H(T,222)); rhos=rho0*math.exp(1.5-l)
Md=4*math.pi*rs**2*rhos*cs; print("Parker Mdot",Md,"tau s",Matm/Md,"power need",Md*GM/R)
# enthalpy vs binding
print("cpT code",4*k/(222*u)*288,"real cp 800",800*288,"GM/R",GM/R)
# lapse
for cp_k in (4,8,20,23):
  cpm=cp_k*k/(222*u); print("cp",cp_k,"k: lapse K/km",g/cpm*1000,"per H",cp_k and 288/cp_k,"snow (-13C) m",28/(g/cpm))
print("diatomic per H",288*2/7)
# heavy atoms N2 224
print("lapse N2x8",g*224*u/(3.5*k)*1000)
# sound
for gam,m in ((1.33,220),(1.4,220),(1.23,220),(5/3,131),(1.23,192),(1.05,207)):
  print("sound",gam,m,math.sqrt(gam*k*288/(m*u)))
print("N2 v_p",math.sqrt(2*k*288/(28*u)),"vrms",math.sqrt(3*k*288/(28*u)))
print("Xe T",1099*131*u*g/k-273.15,"Xe H",H(288,131))
# boiling
def psat(Tc): # Antoine water mmHg
  A,B,C=(8.07131,1730.63,233.426) if Tc<100 else (8.14019,1810.94,244.485)
  return 10**(A-B/(C+Tc))*133.322
for Tc in (69,69.1,180,224): print("psat",Tc,psat(Tc))
print("p 100m",3e4+1000*9.81*100,"250m",3e4+1000*9.81*250)
# C5F12 vapour
dH=26000
for T in (288,265):
  print("C5F12 psat kPa",T,101.325*math.exp(-dH/Rg*(1/T-1/302.4)))
# weg1 pressure
rho=1.2; print("weg1 p",rho*g*R*(1-R/(2*R))/1e5,rho*g*R/1e5,"q",0.5*1.2*250**2)
print("exp(-2.3/1.1)",math.exp(-2.3/1.1))
# O2 alt equivalent
print("O2 frac",4.5/21.2)
# O2 solubility
print("O2 mg/L",8.3*4.5/21.2,10.1*4.5/21.2)
# heat
kr=3; 
for q in (0.07,0.23,0.44):
  print("q",q,"dT centre uniform heating",q*R/(2*kr))
print("q needed for 1500K",2*kr*1500/R)
eps=0.6*GM/R; print("accretion J/kg",eps,"dT K",eps/1000,"col kg/m2",(GM/g)/ (4*math.pi*R**2)*0+ (GM/6.674e-8)/(4*math.pi*R**2))
colm=(GM/6.674e-8)/(4*math.pi*R**2); print("E/A acc",eps*colm,"plan 1.4e13 -> dT",1.4e13/colm/1000)
kap=1e-6; print("R2/kappa Myr",R**2/kap/3.156e13)
for t in (1e5,1e6,1e7):
  ts=t*3.156e7; print("t",t,"halfspace q(dT1200)",kr*1200/math.sqrt(math.pi*kap*ts),"1/t",1.4e13/ts,"exp factor",math.exp(-math.pi**2*kap*ts/R**2))
# radio
Hk=2.7e-6*9.8e-5+10e-6*2.64e-5+0.023*3.48e-9; print("H W/kg",Hk,"q",Hk*colm)
# central pressure
print("Pc uniform MPa",5526*9.81*R/2/1e6)
# Mercury-like core
for rm in (3300,4000):
  x3=(5526-rm)/(7870-rm); print("rho_m",rm,"core x",x3**(1/3),"rc",x3**(1/3)*R,"mass frac",x3*7870/5526)
# dynamo Rm
for U in (1e-3,1,10):
  print("Rm",U,4e-7*math.pi*1e6*U*3000)
J=1e-2/(4e-7*math.pi*3000); print("ohmic W",J**2/1e6*4/3*math.pi*3000**3)
# magnetopause
for B in (1e-3,1e-2): print("mp R",10*(B/3e-5)**(1/3))
# tree rings
print("ring um",3e-3/(200*72)*1.6*1e6)
# impact
for v in (300,500,1000): print("impact E ratio",(v/20000)**2)
ac=68000*4.6416*2.4423; GMs=564*(10000*2.4423)**2; r=476120
vc=math.sqrt(GMs*(2/r-1/ac)); print("comet speed at GH orbit",vc)
