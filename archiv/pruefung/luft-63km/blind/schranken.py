import numpy as np
from scipy.integrate import quad
h,c,k,sig,amu=6.626e-34,2.998e8,1.381e-23,5.67e-8,1.6605e-27
R,g=63710.,9.807; GM=g*R*R; mXe=131.29*amu
Rs,d,L=1.57e7,2.41e9,1.6e23; dil=(Rs/d)**2
print("M",GM/6.674e-9,"rho",GM/6.674e-9/(4/3*np.pi*R**3),"v_esc",np.sqrt(2*g*R))
print("Flux bol",L/(4*np.pi*d*d))
print("lambda_Xe(R,220K)",GM*mXe/(k*220*R),"H220",k*220/(mXe*g))
def B(l,T): return 2*np.pi*h*c*c/l**5/np.expm1(h*c/(l*k*T))
for a,b in [(1,145),(145,175),(175,200),(1,200)]:
    E=quad(lambda l:B(l*1e-9,4500)*1e-9,a,b)[0]*dil
    N=quad(lambda l:B(l*1e-9,4500)*l*1e-9/(h*c)*1e-9,a,b)[0]*dil
    print("Band",a,b,"W/m2 %.3g  Phot/m2/s %.3g"%(E,N))
P=1e6; col=P/g; A=4*np.pi*R*R; N=col*A*1.045/mXe
print("Xe Atome",N,"10%% Verlust -> Fluss/m2/s",0.1*N/(5e8*3.156e7)/A)
print("noetige Leistung W/m2",0.1*N/(5e8*3.156e7)/A*mXe*g*R/1.5)
# Flut
cp,T,Om=158.3,220,2*np.pi/(5*3600); Nb=np.sqrt(g/T*g/cp); kh=1/R
for S,rho in [(100,30),(300,30),(600,10)]:
    print("Flutfluss S=%g rho=%g: %.3g W/m2"%(S,rho,(g/(cp*T))**2*kh*S**2/(8*Om**2*rho*Nb)))
c_=Om*R; H=k*T/(mXe*g)
print("N",Nb,"c",c_,"lambda_z",2*np.pi*c_/Nb)
for n in (1e18,1e19,1e20):
    print("saett. Fluss bei n=%g: %.3g W/m2"%(n,n*mXe*kh*c_**3/(2*Nb)))
print("K Lindzen",kh*c_**4/(2*H*Nb**3))
