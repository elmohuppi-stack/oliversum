import math
k=1.380649e-23; u=1.66053907e-27; G=6.674e-11*1000; SIG=5.670374e-8; c=3e5
K=6350/2600; SUNF=100**(1/3)
R=2600*K; g=9.81; GMp=g*R*R; Mp=GMp/G
Rs=10000*K; GMs=564*Rs**2; Ms=GMs/G
a=42000*SUNF*K
print("R",R,"Mp",Mp,"rho",3*g/(4*math.pi*G*R),"area km2",4*math.pi*R**2/1e6)
print("Ms",Ms,"Ms/Mp",Ms/Mp,"rho_s",Ms/(4/3*math.pi*Rs**3))
print("a",a,"light s",a/c,"belt",183000*SUNF*K/c,193000*SUNF*K/c,"ring",300000*SUNF*K, 2*300000*SUNF*K/c)
print("star 9.5e11 days",9.5e11/c/86400,"falke %",1900/c*100)
print("lightpress",2229/c,"earth",1361/3e8,"ratio",(2229/c)/(1361/3e8),"alpha",1000/137.036)
print("rs",2*GMs/c**2,"1km mass factor",1000/(2*GMs/c**2))
vo=math.sqrt(GMs/a); print("v orb",vo,"aberration deg",math.degrees(vo/c),"sunset shift s",math.degrees(vo/c)/(360/1194))
T=2*math.pi*math.sqrt(a**3/GMs); print("year min",T/60)
Tsol=1/(1/1800+1/T); print("solar day min",Tsol/60)
ar=300000*SUNF*K; print("ringfels year h",2*math.pi*math.sqrt(ar**3/GMs)/3600)
print("Glut year min",2*math.pi*math.sqrt((18000*SUNF*K)**3/GMs)/60)
# star scaling
Msun=1.989e30; print("star M G^-1.5",Msun/1000**1.5,"ratio",Msun/1000**1.5/Ms,"Mmin",0.08*Msun/1000**1.5/Ms,"R star",696000/1000**0.5,"ratio",696000/1000**0.5/6.35)
# counting
ey=365.25*1440; print("earth yr in GH yrs",ey/(T/60),"sol",ey/(Tsol/60),"sid",ey/30)
mer=4.6e9*365.25/87.969; print("mercury",mer, 1e9*ey/(T/60)/mer, 4.6e9*ey/(T/60)/mer)
# tides
tid=lambda M,Mpl,Rp,d: (M/Mpl)*(Rp/d)**3*Rp
h=tid(Ms,Mp,R,a); print("sun tide amp",h,"range eq 1.5x",1.5*h)
ak=11500*K; Rk=550*K; GMk=0.7*Rk**2; Mk=GMk/G
hk=tid(Mk,Mp,R,ak); print("kiesel tide",hk,"ratio",h/hk)
print("Kiesel rho",3*0.7/(4*math.pi*G*Rk),"hueter rho",3*4/(4*math.pi*G*120*K))
n=math.sqrt(GMp/ak**3); Om=2*math.pi/1800; print("n",n,"P min",2*math.pi/n/60,"sync",(GMp/Om**2)**(1/3))
rH=a*(Mp/(3*Ms))**(1/3); print("rH",rH,ak/rH,34500/rH,a/rH,"tidal ratio 2x",2*Ms/Mp*(ak/a)**3,"3x",3*Ms/Mp*(ak/a)**3)
print("roche",2.44*R*(5526/(3*0.7/(4*math.pi*G*Rk)))**(1/3))
print("long drift h",2*math.pi/(n-Om)/3600)
# migration
kQ=1e-5
Tq=1.5*kQ*G*Mk**2*R**5/ak**6; dadt=2*Tq/(Mk*n*ak); print("kiesel torque",Tq,"da/dt m/a",dadt*3.156e7,"P W",Tq*(n-Om))
# time to roche: da/dt = C a^-5.5
C=dadt*ak**5.5; ar_=22250; t=(ak**6.5-ar_**6.5)/(6.5*C)/3.156e7; print("t to roche a",t)
I=0.4*Mp*R**2; Ts=1.5*kQ*G*Ms**2*R**5/a**6; Omsol=2*math.pi/Tsol
print("sun torque",Ts,"spin stop a(0.4)",I*Om/Ts/3.156e7,"(0.33)",0.33/0.4*I*Om/Ts/3.156e7,"P",Ts*Omsol,"W/m2",Ts*Omsol/(4*math.pi*R**2))
L=Mk*math.sqrt(GMp*ak); print("L/(C Om)",L/(I*Om),"L/(3*0.33MR2 Om)",L/(3*0.33*Mp*R**2*Om))
# glut
ag=18000*SUNF*K; Rg=1100*K; Mg=7*Rg**2/G; print("glut M/d3",Ms/ag**3,"kiesel M/d3",Mk/ak**3,"ratio",Ms/ag**3/(Mk/ak**3),"glut tide",tid(Ms,Mg,Rg,ag))
yrg=2*math.pi*math.sqrt(ag**3/GMs); print("glut sidereal min",1/(1/7200+1/yrg)/60)
# rigidity
for nm,rho,gg,RR in [("GH",5526,9.81,R),("Glut",3*7/(4*math.pi*G*Rg),7,Rg)]:
  mu=5e10; mt=19*mu/(2*rho*gg*RR); print(nm,"mu~",mt,"h2",2.5/(1+mt),"k2",1.5/(1+mt))
