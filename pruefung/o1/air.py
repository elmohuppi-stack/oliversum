import math
kB=1.380649e-23; u=1.66054e-27; G=6.674e-8; Rg=8.314
def parker(R,g,T,m_u,p):
    m=m_u*u; GM=g*R*R; c=math.sqrt(kB*T/m); lam=g*R*m/(kB*T)
    rho0=p*m/(kB*T); Matm=4*math.pi*R*R*p/g
    if lam>2:
        rs=lam*R/2; rhos=rho0*math.exp(1.5-lam); Md=4*math.pi*rs**2*rhos*c
    else:
        rs=R; Md=4*math.pi*R*R*rho0*c
    return lam, Md, Matm, Matm/Md
L=0.024*5.670e-8*5000**4*4*math.pi*24423**2
print("L",L)
for nm,R,g,T,m,p,a in [('home',6350,9.81,288,222,30000,476.1e3),('home N2',6350,9.81,288,28,30000,476.1e3),('duene',4885,6,200,222,300,997.6e3),('glut',2687,7,500,222,1,204.1e3),('glut SO2',2687,7,500,64,1,204.1e3)]:
    lam,Md,Ma,tau=parker(R,g,T,m,p)
    F=L/(4*math.pi*a*a); Pabs=F*math.pi*R*R*0.7; Mel=Pabs/(g*R)
    print(nm,"lam %.2f Mdot %.3g kg/s Matm %.3g tau_parker %.3g s; F %.0f W/m2, energy-limited Mdot %.3g -> tau %.3g s = %.3g d"%(lam,Md,Ma,tau,F,Mel,Ma/Mel,Ma/Mel/86400))
# Jeans for home with cold exobase: estimate exobase
def jeans(R,g,m_u,p,T,sigma=1e-18):
    m=m_u*u; GM=g*R*R
    N=p/(m*g) # column number
    # isothermal at T with r-dependent g: find r where column above = 1/sigma
    lam0=GM*m/(kB*T*R); n0=p/(kB*288) # rough
    # crude: n(r)= n0 exp(lam0(R/r-1)) (ignores lapse)
    r=R
    while True:
        lr=GM*m/(kB*T*r); n=n0*math.exp(lam0*(R/r-1)); H=kB*T*r*r/(GM*m)
        if n*H*sigma<1: break
        r*=1.01
        if r>100*R: return (float('inf'),0,0)
    v0=math.sqrt(2*kB*T/m); lr=GM*m/(kB*T*r)
    phi=n*v0/(2*math.sqrt(math.pi))*(1+lr)*math.exp(-lr)
    Ntot=N; flux_surface=phi*(r/R)**2
    return r/R, lr, Ntot/flux_surface/3.156e7
for T in [80,137,150,200,288]:
    print("jeans home T_exo",T, ["%.3g"%x for x in jeans(6350,9.81,222,30000,T)])
# sound / lapse realistic
for cpmass in [0.65,0.80]:
    Cp_c=cpmass*256 # J/molK carrier
    Cp=0.85*Cp_c+0.15*29.4; Cv=Cp-Rg; gam=Cp/Cv; M=0.222
    print("cp_kg",cpmass,"gamma %.3f c %.1f lapse K/km %.1f"%(gam, math.sqrt(gam*Rg*288/M), 9.81*M/Cp*1000))
print("code gamma1.23 c", math.sqrt(1.23*kB*288/(220*u)), "cp=4k/m lapse", 9.81/(4*kB/(220*u))*1000, "gamma implied by cp=4k/m", 4/3, "cp implied by gamma 1.23 lapse", 9.81/((1.23/0.23)*kB/(220*u))*1000)
# iron body lambda
for rho in [7874,15000]:
    g=4/3*math.pi*G*rho*1e4; print("iron rho",rho,"g",g,"lam N2 90K", g*1e4*28*u/(kB*90), "Pc GPa", 2*math.pi/3*G*rho**2*1e8/1e9)
g=4/3*math.pi*G*5514*26e3; print("26km earth dens lam N2", g*26e3*28*u/(kB*288))
# R for lam=10 at g=9.81
print("R lam10 g9.81 N2", 10*kB*288/(9.81*28*u))
# Salzlauf ocean floor pressure
Mc=4/3*math.pi*6350**3*5526; p=3e5; r=11870; dr=1
while r>6350:
    Mr=Mc+4/3*math.pi*(r**3-6350**3)*1000; gr=G*Mr/r**2; p+=1000*gr*dr; r-=dr
print("salzlauf floor bar", p/1e5, "total mass", Mc+4/3*math.pi*(11870**3-6350**3)*1000)
# kleinplaneten Teq relative to 81 K at 5990
for nm,a in [('Scherbe',7849),('Flocke',11500),('Kruemel',9509),('Scholle',16000)]:
    print(nm, 81*math.sqrt(5990/a))
F=L/(4*math.pi*5.99e6**2); print("Teq salz A0.3", (F*0.7/(4*5.67e-8))**0.25)
for nm,a in [('glut',204.1e3),('home',476.1e3),('duene',997.6e3),('frost',1678e3),('ring',3401e3)]:
    F=L/(4*math.pi*a*a); print(nm,"Teq A0.3 %.0f"%((F*0.7/(4*5.67e-8))**0.25))
# isothermal exp vs real hydrostatic at h = R (top)
lam=6350/1099.3
print("rho(top) code", math.exp(-6350/1099.3), "hydrostatic 1/r^2", math.exp(lam*(0.5-1)))
# adiabat vs code at 3 km
T0=288; lapse=65; h=3000; T=max(80,T0-lapse*h/1000)
print("code p ratio", math.exp(-h/1099), "rho ratio", math.exp(-h/1099), "implied T from p/rho =", 288, "adiabat p ratio", (T/T0)**(4), "rho ratio", (T/T0)**3)
# refraction
print("refr fac earth", math.sqrt(2*math.pi*6371/8.5), "home", math.sqrt(2*math.pi*6350/1099))
