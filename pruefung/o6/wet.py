import math as m
def es(T): # Pa, over water/ice Magnus-ish (Bolton)
  Tc=T-273.15; return 611.2*m.exp(17.67*Tc/(Tc+243.5))
Rv=461.5
for lapse in (65.5e-3,22.5e-3,12.3e-3,6.5e-3):
  col=0; z=0; dz=1
  while True:
    T=288-lapse*z
    if T<180: break
    col+=es(T)/(Rv*T)*dz; z+=dz
  print("lapse K/km",lapse*1e3,"sat column kg/m2",round(col,2))
q=18/222*es(288)/30000; print("q g/kg",q*1e3,"q*col_air",q*3058)
L=2.5e6; Rd=8.314/0.222; T=288
for cp in (150,800):
  r=q; gd=9.81/cp*1e3
  gm=9.81*(1+L*r/(Rd*T))/(cp+L*L*r/(Rv*T*T))*1e3
  print("cp",cp,"dry",gd,"moist",gm,"criterion cp<",L*Rd/(Rv*T))
print("rain mm/d 195W",195/2.45e6*86400,"per yr",195/2.45e6*86400*365.25/1000)
print("W needed for 7.5mm/d",7.5/86400*2.45e6)
print("Earth 80W",80/2.45e6*86400*365.25/1000)
# Flexure
E=7e10;nu=0.25;Te=1430;D=E*Te**3/(12*(1-nu**2)); alpha=(4*D/(3300*9.81))**0.25
print("D",D,"flexural parameter alpha",alpha,"wavelength 2pi*alpha",2*m.pi*alpha)
print("load stress 724m",2800*9.81*724/1e6,"MPa")
# conduction sphere
q0=0.72;kc=2.5;R=6350;H=3*q0/R
for d in (1430,2500,6350):
  r=R-d; print("depth",d,"T",288+H/(6*kc)*(R*R-r*r),"linear",288+288*d/1000)
print("H W/m3",H)
G=6.674e-8;M=5.927e15; print("P centre MPa",3*G*M*M/(8*m.pi*R**4)/1e6)
for L_ in (1430,3000,6350): print("thermal time L",L_, L_**2/1e-6/3.156e13,"Myr")
