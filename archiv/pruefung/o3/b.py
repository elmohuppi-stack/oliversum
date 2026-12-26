import math as m
k=1.380649e-23; u=1.66053907e-27; R_=8.314462; G=6.674e-8
g=9.81; R=6350; GM=g*R*R; mu=222*u
# gamma consistency
for cpk in (4,):
  print("cp=4k -> gamma",cpk/(cpk-1))
print("gamma1.23 -> cp/k",1.23/0.23,"lapse",g*mu/(1.23/0.23*k)*1000)
# real PFC cp (J/mol K) approx: C3F8 ~149, C4F10 ~194 (NIST-ish), mix 68/32
cp=0.68*194+0.32*149; print("cp mix J/molK",cp, "cp/R",cp/R_, "gamma",cp/(cp-R_), "J/kgK",cp/0.222,"lapse K/km",g/(cp/0.222)*1000, "c",m.sqrt(cp/(cp-R_)*R_*288/0.222))
# density halving along adiabat cp=4k (rho~T^3)
z=(1-0.5**(1/3))*288/65.5; print("half density adiabat km",z, "rho ratio 750m",((288-65.5*.75)/288)**3)
# exobase
p0=3e4; n0=p0/(k*288); print("n0",n0)
for sig in (5e-19,1e-18):
  H=k*288/(mu*g); nex=1/(sig*H); print("isoth 288 const g exobase km",H*m.log(n0/nex)/1000)
  # plan profile: adiabat to 1.48 km (rho~T^3 => n~T^3), then 137K? use 190K
  for Tup in (190,137):
    n1=n0*(190/288)**3; H2=k*Tup/(mu*g); nex=1/(sig*H2)
    print(" sig",sig,"Tup",Tup,"const g exobase km",1.48+H2*m.log(n1/nex)/1000)
    r1=R+1480; lam1=GM*mu/(k*Tup*r1); print("  lam at 1.48km",lam1,"n_inf",n1*m.exp(-lam1),"n_exo needed",nex)
# with exobase 24 km altitude
print("lam at r=R+24km, 200K",GM*mu/(k*200*(R+24000)),"288K",GM*mu/(k*288*(R+24000)))
# Parker isothermal 137K
Tup=137; cs=m.sqrt(k*Tup/mu); rs=GM/(2*cs**2); n1=n0*(190/288)**3; r1=R+1480; lam1=GM*mu/(k*Tup*r1)
ns=n1*m.exp(-lam1*(1-r1/rs)); Md=4*m.pi*rs**2*ns*mu*cs; Matm=3058*4*m.pi*R**2
print("Parker rs km",rs/1000,"Mdot kg/s",Md,"Matm",Matm,"t_loss h",Matm/Md/3600, "power needed W",Md*GM/R)
print("sun-limited: insol 390W/m2 on piR2, all to escape: days",Matm/(390*m.pi*R**2/(GM/R))/86400)
# accretion & radiogenic heat
M=GM/G; Eb=0.6*G*M**2/R; A=4*m.pi*R**2
print("M",M,"E_b J",Eb,"per kg",Eb/M,"dT K (c=1000)",Eb/M/1000, "avg flux over 1e5 yr",Eb/(1e5*3.156e7*A))
print("radiogenic Earth-like 3.4e-12W/kg: flux",3.4e-12*M/A, "ΔT center",3.4e-12*5530*R**2/(6*3))
print("cooling time R^2/kappa yr",R**2/1e-6/3.156e7)
# hopper sim
def hop(CdA,tb):
  mdot=60/tb; ve=1400; mass=240; v=0; h=0; t=0; dt=0.01; vmax=0
  while True:
    rho=2.8*m.exp(-h/1099) if h<6350 else 0
    gg=GM/(R+h)**2
    th=mdot*ve if t<tb else 0
    if t<tb: mass-=mdot*dt
    a=th/mass-gg-0.5*rho*v*abs(v)*CdA/mass
    v+=a*dt; h+=v*dt; t+=dt; vmax=max(vmax,v)
    if v<0 and t>tb: return h,vmax
for CdA in (0.15,0.3,0.6):
  for tb in (2,5,10,20):
    h,vm=hop(CdA,tb); print("hop CdA",CdA,"tb",tb,"apex m",round(h),"vmax",round(vm))
