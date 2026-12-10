import math as m
G=6.674e-11*1000; k=6350/2600; F=100**(1/3); yr=3.15576e7; sig=5.670e-8
def M(g,R): return g*R*R/G
def rho(g,R): return 3*g/(4*m.pi*G*R)
GMs=564*(10000*k)**2; Ms=GMs/G; Rs=10000*k
print("sun GM",GMs,"M",Ms,"R",Rs,"rho",Ms/(4/3*m.pi*Rs**3))
B={'glut':(1100,7,18000),'home':(2600,9.81,42000),'duene':(2000,6,88000),'frost':(1700,4,148000),'ring':(3024,5,300000)}
P={}
for n,(r,g,a) in B.items():
    R=r*k;A=a*F*k;P[n]=(R,g,A,M(g,R))
    print(n,"R",round(R),"a km",round(A/1e3,1),"M %.3e"%M(g,R),"rho",round(rho(g,R)),"v",round(m.sqrt(GMs/A)),"T",round(2*m.pi*m.sqrt(A**3/GMs)/60,2),"min Teq",round(288*m.sqrt(476.1e3/A),1))
Pw=(4860*k,5.62,5990e3,M(5.62,4860*k)); P['wasser']=Pw; print("wasser R",Pw[0],"M %.3e"%Pw[3],"ratio",Pw[3]/P['home'][3])
for n,(r,g) in {'daem':(700,1.4),'kies':(550,0.7),'wand':(300,0.1)}.items():
    print(n,r*k,"rho",round(rho(g,r*k)),"M %.3e"%M(g,r*k))
R,g,a,Mh=P['home']
print("home GM",g*R*R,"mass ratio old",Mh/(Ms/100),"new",Mh/Ms)
# Hill
order=['glut','home','duene','frost','ring','wasser']
for f,lab,Msun in [(1/F,'old',Ms/100),(1,'new',Ms)]:
    for i in range(len(order)-1):
        a1=P[order[i]][2]*f; a2=P[order[i+1]][2]*f
        if order[i+1]=='wasser': a2=5990e3*f
        m1=P[order[i]][3]; m2=P[order[i+1]][3]
        RH=((m1+m2)/(3*Msun))**(1/3)*(a1+a2)/2
        print(lab,order[i],order[i+1],"d km",round((a2-a1)/1e3,1),"RH",round(RH/1e3,1),"ratio",round((a2-a1)/RH,2),"Pratio",round((a2/a1)**1.5,3))
rH=a*(Mh/(3*Ms))**(1/3); ak=11500*k
print("Hill home",rH,"Kiesel a",ak,ak/rH)
Om=2*m.pi/1800; n_s=m.sqrt(GMs/a**3)
print("sync",(g*R*R/Om**2)**(1/3),"Kiesel n",m.sqrt(g*R*R/ak**3),"P min",2*m.pi/m.sqrt(g*R*R/ak**3)/60)
mk=M(0.7,550*k); print("roche fluid",2.44*R*(rho(g,R)/rho(0.7,550*k))**(1/3),"rigid",1.26*R*(rho(g,R)/rho(0.7,550*k))**(1/3))
# Laplace radius
q=Om**2*R**3/(g*R*R); J2=q/2
rL=(J2*R*R*a**3*Mh/Ms)**0.2; print("q",q,"J2",J2,"Laplace r",rL)
# impact
I=0.33*Mh*R*R; L=I*Om; print("I",I,"0.4MR2",0.4*Mh*R*R,"L",L)
mi=0.029*Mh; vesc=m.sqrt(2*g*R); print("vesc",vesc,"500/vesc",500/vesc,"mvR",mi*500*R,"2L",2*L,"r_imp equal rho",R*0.029**(1/3))
E=0.5*mi*500**2; Eb=0.6*g*R*Mh; print("E",E,"Eb",Eb,E/Eb,"specE",0.5*500**2+g*R)
A4=4*m.pi*R*R; print("area",A4)
for rh in (2700,5526): print("melt m (1.6MJ/kg) rho",rh,E/1.6e6/(A4*rh))
print("ejecta m",0.1*mi/2700/A4)
# tides
def torque(Mper,a_,k2Q): return 1.5*k2Q*G*Mper**2*R**5/a_**6
mu=5e10; k2=1.5/(1+19*mu/(2*rho(g,R)*g*R)); print("k2 rigid",k2,"k2/Q Q100",k2/100)
Tk=torque(mk,ak,1e-5); nk=m.sqrt(g*R*R/ak**3); print("Kiesel tide P",Tk*abs(nk-Om))
Ts=torque(Ms,a,1e-5); print("sun torque",Ts,"P",Ts*(Om+n_s),"W/m2",Ts*(Om+n_s)/A4,"despin yr",L/Ts/yr)
# radioactivity
H=9.6e-10; print("q crust",H*rho(g,R)*R/3)
kc=1.5
for q_ in (0.5,0.72,1.0): 
    Tc=288+q_*R/(2*kc); print("q",q_,"Tc",Tc,"ratio",(q_-0.23)/0.012,"depth 1400K",(R*(1-m.sqrt(1-(1400-288)/(Tc-288))) if Tc>1400 else "nicht erreicht"))
print("U ppm",2.7*41,2.7*64,"Th",10.5*41,10.5*64)
print("MW",0.72*A4/1e6,1.0*A4/1e6,"J 4.6Gyr",0.72*A4*4.6e9*yr,"K",0.72*A4*4.6e9*yr/(Mh*1000))
print("contraction",1e-5*1700*R)
print("cool R2/kappa yr",R*R/1e-6/yr, "accretion dT",0.6*g*R/1000)
for t in (1e5,1e6): print("halfspace q t",t, 3*1469/m.sqrt(m.pi*1e-6*t*yr))
print("air column",30000/9.81)
# Ra
print("Ra magma",3000*5*3e-5*500*3000**3/(1e-6*0.1),"Ra solid",3000*5*3e-5*500*3000**3/(1e-6*1e21))
