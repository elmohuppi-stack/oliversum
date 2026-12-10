import math
k=6350/2600; G=6.674e-8; kB=1.380649e-23; u=1.66054e-27
sGM=564*(10000*k)**2
GMh=9.81*6350**2; R=6350
print("GMhome",GMh)
# synchronous radius 30 min sidereal
T=1800; print("sync r km", (GMh*T**2/(4*math.pi**2))**(1/3)/1000)
# Kiesel
a=11500*k; mK=0.7*(550*k)**2/G; MH=GMh/G
n=math.sqrt(GMh/a**3); Om=2*math.pi/1800
print("Kiesel a",a,"n",n,"Om",Om,"T",2*math.pi/n/60)
syn=1/(1/(2*math.pi/n/60)-1/30); print("synodic min",syn)
rhoK=mK/(4/3*math.pi*(550*k)**3); rhoH=MH/(4/3*math.pi*R**3)
print("roche fluid km",2.44*R*(rhoH/rhoK)**(1/3)/1000, "rigid", 1.26*R*(rhoH/rhoK)**(1/3)/1000)
k2Q=1e-5
dadt=3*k2Q*(mK/MH)*(R/a)**5*n*a
yr=3.156e7
print("da/dt constQ m/yr",dadt*yr, "with (n-Om)/n", dadt*yr*(n-Om)/n)
# integrate to roche, constant Q: da/dt = C a^-5.5
aR=2.44*R*(rhoH/rhoK)**(1/3)
C=3*k2Q*(mK/MH)*R**5*math.sqrt(GMh)
t=(a**6.5-aR**6.5)/(6.5*C)/yr; print("t to roche constQ yr",t)
# with factor (n-Om)/n integrate numerically
aa=a; tt=0; dt=10*yr
while aa>aR:
    nn=math.sqrt(GMh/aa**3); r=3*k2Q*(mK/MH)*(R/aa)**5*nn*aa*(nn-Om)/nn
    aa-=r*dt; tt+=dt
print("t to roche with factor yr",tt/yr)
# hill of home
print("hill home km",476.1e3*(MH*G/(3*sGM))**(1/3)/1000, "34.5/hill", 34.5e3/(476.1e3*(GMh/(3*sGM))**(1/3)))
print("kiesel / hill", a/(476.1e3*(GMh/(3*sGM))**(1/3)))
# escape at kiesel dist
print("vesc at 28.1",math.sqrt(2*GMh/a))
# belt to home Hohmann vinf
r1=42000*100**(1/3)*k
for r2 in [2075e3,2187e3]:
    at=(r1+r2)/2; vp=math.sqrt(sGM*(2/r1-1/at)); print("belt vinf at home",vp-math.sqrt(sGM/r1), "belt circ", math.sqrt(sGM/r2))
# plane changes
def vc(r): return math.sqrt(sGM/r)
data={'glut':(18000,3.5,7,1100),'duene':(88000,1.5,6,2000),'frost':(148000,2.5,4,1700)}
for nm,(ag,inc,g,Rg) in data.items():
    r2=ag*100**(1/3)*k; at=(r1+r2)/2
    v1t=math.sqrt(sGM*(2/r1-1/at)); v2t=math.sqrt(sGM*(2/r2-1/at))
    i=math.radians(inc)
    sep=2*vc(r2)*math.sin(i/2)
    # fold into arrival hyperbola
    vinf2=abs(vc(r2)-v2t); vinf2t=math.sqrt(vc(r2)**2+v2t**2-2*vc(r2)*v2t*math.cos(i))
    ve2=math.sqrt(2*g*Rg*k)
    arr=math.sqrt(vinf2t**2+ve2**2)-math.sqrt(vinf2**2+ve2**2)
    vinf1=abs(v1t-vc(r1)); vinf1t=math.sqrt(vc(r1)**2+v1t**2-2*vc(r1)*v1t*math.cos(i))
    ve1=math.sqrt(2*GMh/R)
    dep=math.sqrt(vinf1t**2+ve1**2)-math.sqrt(vinf1**2+ve1**2)
    # max out-of-plane offset
    print(nm,"sep burn at planet speed",round(sep,1),"fold arrival",round(arr,1),"fold departure",round(dep,1),"max z km",round(r2*math.sin(i)/1000,1), "groß z", round(ag*100**(1/3)*math.sin(i)/1000,1))
# old Groß hohmann table (sun 22.6 g, R 5000, orbits pre x4.642)
oGM=22.6*5000**2
def hoh(a1,a2,g1,R1,g2,R2,GM):
    at=(a1+a2)/2; v1=abs(math.sqrt(GM*(2/a1-1/at))-math.sqrt(GM/a1)); v2=abs(math.sqrt(GM/a2)-math.sqrt(GM*(2/a2-1/at)))
    return math.sqrt(v1**2+2*g1*R1)+math.sqrt(v2**2+2*g2*R2), math.pi*math.sqrt(at**3/GM)/60, v1, v2
for nm,(ag,inc,g,Rg) in data.items():
    print("old groß",nm,[round(x,1) for x in hoh(42000,ag,9.81,2600,g,Rg,oGM)], "vsun old",round(math.sqrt(oGM/ag),1),"new",round(math.sqrt(564e8/(ag*100**(1/3))),1))
print("old groß home vsun", math.sqrt(oGM/42000))
# transfer share now (kop)
