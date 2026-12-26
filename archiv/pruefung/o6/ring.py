import math as m
sig=5.670374e-8; kB=1.380649e-23; u=1.66053907e-27; Rg=8.314; G=6.674e-8
k=6350/2600
Rz=4860*k; gz=5.62; Mz=gz*Rz**2/G
print("Salz R",Rz,"M",Mz,"vs home",Mz/5.927e15)
aw=5990e3; S=2229.17*(476119.9/aw)**2; print("S at Salz",S,"Teq A0.3",(S*0.7/(4*sig))**0.25)
olr=S*0.7/4; print("OLR (absorbed solar)",olr)
for name,dkm in [("inner",42.73),("mitte",60.0),("outer",73.6),("perle",39.2),("schaum",142.0)]:
  d=dkm*1e3; f=(Rz/d)**2
  Fp_plan=sig*275**4*f; Fp_true=(olr+0.72)*f
  Tplan=((Fp_plan+S)/(4*sig))**0.25
  for A in (0.0,0.5,0.8):
    T=((1-A)*(Fp_true+S)/(4*sig))**0.25
    print(name,round(dkm,1),"Fp_plan",round(Fp_plan,1),"T_plan",round(Tplan,1),"A",A,"Fp_true",round(Fp_true,3),"T",round(T,1))
# water ice vapour (Murphy-Koop)
for T in (60,70,89,92,104,115,118):
  lp=9.550426-5723.265/T+3.53068*m.log(T)-0.00728332*T; print("ice",T,m.exp(lp))
# PFC sublimation via Clausius-Clapeyron from normal boiling point
def p(T,Tb,dH): return 101325*m.exp(-dH/Rg*(1/T-1/Tb))
for name,Tb,mu,dHs in [("C4F10",271.1,238,(25e3,30e3)),("C3F8",236.5,188,(22e3,26e3))]:
  for dH in dHs:
    for T in (60,70,80,89,100,115):
      pv=p(T,Tb,dH); mm=mu*u; J=pv*m.sqrt(mm/(2*m.pi*kB*T)); rate=J/1700*3.156e13  # m per Myr
      print(name,dH,T,"p %.2e Pa"%pv,"loss %.3g m/Myr"%rate)
# deposition
area=m.pi*((30132*k)**2-(17496*k)**2); gap=m.pi*((26487*k)**2-(25272*k)**2)
print("ring area km2",area/1e6,"minus gap",(area-gap)/1e6)
for q in (0.4,4.5):
  dep=q*0.01*3.156e13/area; print("escape",q,"kg/m2/Myr",dep,"mm/Myr rho1700",dep/1700*1e3)
