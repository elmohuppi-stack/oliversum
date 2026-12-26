import math
G=6.674e-11*100; R=63.5e3; g=9.81
GM=g*R*R; M=GM/G
print("M",M,"rho",M/(4/3*math.pi*R**3),"vorb",math.sqrt(g*R),"vesc",math.sqrt(2*g*R))
Ms=1.77e25; a0=2.41e9; L=1.6e23; Rs=15.7e6
mu=G*Ms; v=math.sqrt(mu/a0); print("v",v,"year d",2*math.pi*a0/v/86400,"flux",L/(4*math.pi*a0**2))
print("Teff",(L/(4*math.pi*Rs**2*5.670374e-8))**.25,"ang",2*Rs/a0*180/math.pi)
print("hill km",a0*(M/(3*Ms))**(1/3)/1e3)
for T in (4,5,6): print("sync",T,(GM*(T*3600)**2/(4*math.pi**2))**(1/3)/1e3)
# blackbody band fluxes at planet (photon energy flux), diluted
h=6.626e-34;c=2.998e8;k=1.381e-23
def band(l1,l2,T,N=4000):
    s=0
    for i in range(N):
        l=(l1+(i+.5)/N*(l2-l1))*1e-9
        s+=2*math.pi*h*c*c/l**5/(math.exp(h*c/(l*k*T))-1)*(l2-l1)*1e-9/N
    return s*(Rs/a0)**2
for T in (5500,5000,4600,4400):
    print(T,"<145nm",band(10,145,T),"/4:",band(10,145,T)/4,"130-175",band(130,175,T))
# Xe saturation (CC from nbp) and condensation height along dry and pseudo-moist profile
Rx=8.314/0.1313; cp=2.5*Rx
def psat(T): return 1.013*math.exp(-(12640/8.314)*(1/T-1/165.05)) if T>=161.4 else 0.8168*math.exp(-(15800/8.314)*(1/T-1/161.4))
def ew(T): # water sat Pa (Magnus-like, Bolton) over liquid
    Tc=T-273.15; return 611.2*math.exp(17.67*Tc/(Tc+243.5))
def profile(T0,moist):
    z=0;T=T0;p=10e5;dz=1.0
    while z<6000:
        if moist:
            e=ew(T); r=0.1372*e/(p-e); Lv=2.5e6
            Gam=g/cp*(1+Lv*r/(Rx*T))/(1+Lv*Lv*r/(cp*461.5*T*T))
        else: Gam=g/cp
        T-=Gam*dz; p*=math.exp(-g*dz/(Rx*T)); z+=dz
        if psat(T)*1e5<=p*0.99: return z,T,p/1e5
    return None
for T0 in (305,312,320):
    print("cond dry",T0,profile(T0,False),"moist",profile(T0,True))
# moist lapse at surface
for T0 in (305,312,320):
    e=ew(T0);p=10e5;r=0.1372*e/(p-e);Lv=2.43e6
    print("Gm surface",T0,1000*g/cp*(1+Lv*r/(Rx*T0))/(1+Lv*Lv*r/(cp*461.5*T0*T0)))
# hydrate line with dry vs moist profile, Sugahara
def thyd(pbar): return (math.log(pbar/10)+29.204)/0.10004
def hline(T0,moist):
    z=0;T=T0;p=10e5;dz=1.0
    while z<3000:
        if moist:
            e=ew(T); r=0.1372*e/(p-e); Lv=2.5e6
            Gam=g/cp*(1+Lv*r/(Rx*T))/(1+Lv*Lv*r/(cp*461.5*T*T))
        else: Gam=g/cp
        T-=Gam*dz; p*=math.exp(-g*dz/(Rx*T)); z+=dz
        if T<=thyd(p/1e5): return z
for T0 in (305,312,320): print("hydrate line",T0,"dry",hline(T0,False),"moist",hline(T0,True))
# trips
def hoh(r2):
    a1=a0;a2=r2*a0;v1=math.sqrt(mu/a1);v2=math.sqrt(mu/a2)
    dep=abs(v1*(math.sqrt(2*a2/(a1+a2))-1)); arr=abs(v2*(1-math.sqrt(2*a1/(a1+a2))))
    t=math.pi*math.sqrt(((a1+a2)/2)**3/mu)/86400
    rr=R+90e3; burn=math.sqrt(dep**2+2*GM/rr)-math.sqrt(GM/rr)
    P1=2*math.pi*math.sqrt(a1**3/mu)/86400;P2=2*math.pi*math.sqrt(a2**3/mu)/86400
    return round(dep),round(arr),round(burn),round(t,1),round(1/abs(1/P1-1/P2),1)
for r in (0.4,0.7,1.9,2.6,4.4,8.5): print("trip",r,hoh(r))
# xenon inventory & hydrate
mXe=1e6/g*4*math.pi*R*R; print("Xe kg",mXe,"frac planet",mXe/M)
# O2 inventory
print("O2 kg",1e4*(32/(0.99*131.3+0.01*32))/g*4*math.pi*R*R)
# solar Xe per kg rock (Asplund09: Xe 2.24, Si 7.51, Fe 7.50)
xe_si=10**(2.24-7.51); xe_fe=10**(2.24-7.50)
print("solarXe per kg CI(Si 10.65%)",0.1065/0.02809*xe_si*0.1313)
print("needed/solar (silicate 36%, Si 21%)",(mXe/(0.36*M))/(0.21/0.02809*xe_si*0.1313))
print("needed/solar per planet, Fe-normalised (Fe 55%)",(mXe/M)/(0.55/0.05585*xe_fe*0.1313))
# Carbon as CaCO3
for C in (0.01,0.035,0.073): print("C",C,"CaCO3",C*100.09/12.01)
# CI water vs shell
print("CI water in shell (18%)", 0.18*0.35*M, "global m", 0.18*0.35*M/1000/(4*math.pi*R*R))
# flame
print("flame dT 1% O2", 0.01*440e3/20.8)
print("balloon lift per kg H2", 131.3/2.016-1)
