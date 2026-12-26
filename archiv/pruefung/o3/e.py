import math as m
k=1.380649e-23; u=1.66053907e-27; G=6.674e-8; mu=222*u; yr=3.156e7
# Glutstein 1 Pa, 500K, g7, R 2687
R=2687; g=7; T=500; p=1
rho=p*mu/(k*T); cs=m.sqrt(k*T/mu); lam=R*g*mu/(k*T)
flux=rho*cs*m.exp(-lam)  # crude
M=g*R*R/G; A=4*m.pi*R*R
print("glut rho0",rho,"cs",cs,"lam",lam,"flux kg/m2/a",flux*yr,"column",p/g,"t_res s",p/g/flux,"planet mass/area",M/A,"years to lose planet",M/A/(flux*yr))
# Jeans for Duene 300 Pa,200K
def tau(lam_,T,mu,col,g,sig=1e-18):
  H=k*T/(mu*g); v0=m.sqrt(2*k*T/(mu)); N=col/(mu)
  return N*sig*H*2*m.sqrt(m.pi)/(v0*(1+lam_)*m.exp(-lam_))/yr
print("duene tau yr",tau(3.91,200,mu,300/6,6))
print("Io SO2 lam",1.821e6*1.796*64*u/(k*110))
