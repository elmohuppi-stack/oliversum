import math as m
k=1.380649e-23; u=1.66053907e-27; R_=8.314462; G=6.674e-8; K=6350/2600
def lam(R,g,mu,T): return R*g*mu*u/(k*T)
print("orbit",m.sqrt(9.81*6350),"esc",m.sqrt(2*9.81*6350))
print("hupf dv",1400*m.log(240/180))
print("q",0.5*2.8*250**2)
print("c 220",m.sqrt(1.23*k*288/(220*u)),"222",m.sqrt(1.23*k*288/(222*u)))
# year/day
GMs=564*(10000*K)**2; a=42000*100**(1/3)*K
yr=2*m.pi*m.sqrt(a**3/GMs); print("year min",yr/60, "solar day", 1/(1/30+1/(yr/60)))
print("half density 750 isotherm", 1099*m.log(2))
for nm,R,g,mu in [("Gr",6350,9.81,222),("Salz",4860*K,5.62,210),("Glut",1100*K,7,222),("Duene",2000*K,6,222),("Daem",700*K,1.4,222),("Frost",1700*K,4,222),("Kiesel",550*K,0.7,222),("Wand",300*K,0.1,222)]:
  print(nm,round(R),[round(lam(R,g,mu,T),2) for T in (288,200,130,500,90)])
for nm,H,g,T in [("Gr",450*K,9.81,288),("Glut",1096*K,7,500),("Duene",511*K,6,200),("Salz",793*K,5.62,275),("Daem",380*K,1.4,90)]:
  print("m from H",nm,round(H),k*T/(H*g)/u)
print("N2 vmp",m.sqrt(2*R_*288/0.028),"R N2 lam10",10*R_*288/(0.028*9.81))
for nm,R,rho in [("Gr",6350,5530),("10E",1e4,5530),("10Fe",1e4,7900),("10core",1e4,15000),("16",16e3,9600),("26",26e3,5530)]:
  g=4/3*m.pi*G*rho*R; print(nm,round(g,2),round(m.sqrt(2*g*R)),[round(R*g/(R_/0.028*T),1) for T in (60,90,150,288)], "Pc GPa",2*m.pi/3*G*rho**2*R**2/1e9)
g=4/3*m.pi*G*15000*1e4
for nm,mu in [("CH4",16),("CO",28),("CO2",44),("H2O",18)]: print(nm,1e4*g*mu/1000/(R_*90))
g12=4/3*m.pi*G*20000*12e3; print("CO2 12km",12e3*g12*0.044/(R_*90))
g16=4/3*m.pi*G*10500*16e3; print("CO2 16km",16e3*g16*0.044/(R_*250))
print("H N2 90K core",R_*90/0.028/g)
# Jeans timescale plan-like
def tau(lam_,T,mu,col,sig=1e-18,g=9.81):
  H=k*T/(mu*u*g); v0=m.sqrt(2*k*T/(mu*u)); N=col/(mu*u)
  return N*sig*H*2*m.sqrt(m.pi)/(v0*(1+lam_)*m.exp(-lam_))/3.156e7
for L in (16,10,8.3,6,3.9,2,1.5):
  print("tau yr lam",L, "%.2e"%tau(L,288,222,3058))
print("150u lam",5.78*150/222, "%.2e"%tau(5.78*150/222,288,222,3058))
