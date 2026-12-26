import math as m
R_=8.314462
G=12.13; ex=21.6
def es(T): return 611.2*m.exp(17.67*(T-273.15)/(T-29.65))
print("0C at km",(288-273.15)/G, "260K at", 28/G, "T at 6.35 top",288-G*6.35, "p top frac",((288-G*6.35)/288)**ex)
for nm,Tb,x in [("C4F10",271.4,0.578),("C3F8",236.4,0.272)]:
  dH=88*Tb
  for z in [i*0.001 for i in range(0,20000)]:
    Tz=288-G*z; p=0.3*(Tz/288)**ex
    if m.exp(-dH/R_*(1/Tz-1/Tb))<x*p: print(nm,"cond km",z,"T",Tz,"pp",x*p); break
  else: print(nm,"none")
for e0 in (1600,1000):
  for z in [i*0.001 for i in range(0,5000)]:
    Tz=288-G*z; e=e0*(Tz/288)**ex
    if es(Tz)<=e: print("water e0",e0,"LCL m",z*1000); break
# scale height check vs exp model: density at 3 km ratio
z=3; print("rho ratio 3km real-cp adiabat",((288-G*z)/288)**(ex-1),"isoth",m.exp(-z/1.099))
