import math as m
G=6.674e-8; k=6350/2600
R=4860*k; Rc=6350.0; Mc=9.81*Rc**2/G
rho=1000.0
N=100000; p=3e5; r=R; dr=(R-Rc)/N
Mtot=5.62*R**2/G
for i in range(N):
  Mr=Mtot-rho*4/3*m.pi*(R**3-r**3)
  g=G*Mr/r**2; p+=rho*g*dr; r-=dr
print("R",R,"depth",R-Rc,"Mc",Mc,"M water from total", Mtot-Mc, "water shell vol*1000",1000*4/3*m.pi*(R**3-Rc**3))
print("g at core",G*(Mtot-rho*4/3*m.pi*(R**3-Rc**3))/Rc**2, "p floor bar",p/1e5, "without air", (p-3e5)/1e5)
print("depth 2250*k",2250*k)
