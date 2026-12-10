from math import *
G=6.674e-8; k=6350/2600; F=100**(1/3); u=1.66054e-27; kB=1.380649e-23; sig=5.670374e-8
def body(Rg,g): R=Rg*k; GM=g*R*R; return R,GM,GM/G
Rs,GMs,Ms=body(10000,564); print('sun R,M,rho',Rs,Ms,Ms/(4/3*pi*Rs**3))
Pc=3*G*Ms**2/(8*pi*Rs**4); print('Pc uniform',Pc)
# degeneracy pressure at rho
rho=Ms/(4/3*pi*Rs**3); ne=rho/(2*u); hbar=1.0546e-34; me=9.109e-31
print('Pdeg NR',(hbar**2/(5*me))*(3*pi**2)**(2/3)*ne**(5/3))
print('R for 6600', (3*Ms/(4*pi*6600))**(1/3))
P={'glut':(1100,7,18000),'home':(2600,9.81,42000),'duene':(2000,6,88000),'frost':(1700,4,148000),'ring':(3024,5,300000)}
D={}
for n,(Rg,g,a) in P.items():
    R,GM,M=body(Rg,g); A=a*F*k; D[n]=(R,GM,M,A)
Rw=4860*k; GMw=5.62*Rw**2; D['wasser']=(Rw,GMw,GMw/G,5.99e6)
for n,(R,GM,M,A) in D.items():
    T=2*pi*sqrt(A**3/(GMs+GM)); soi=A*(GM/GMs)**0.4; hill=A*(GM/(3*GMs))**(1/3)
    print(n,'R %.0f M %.3e a %.0f T %.2f min soi %.1f km hill %.1f km ratio %.2f rho %.0f v %.1f sun %.2f deg Teq %.1f'%(R,M,A,T/60,soi/1e3,hill/1e3,soi/hill,M/(4/3*pi*R**3),sqrt(GMs/A),2*degrees(atan(Rs/A)),288*sqrt(D['home'][3]/A) if 'home' in D else 0))
names=list(D)
for i in range(len(names)-1):
    a1=D[names[i]];a2=D[names[i+1]]
    rh=((a1[2]+a2[2])/(3*Ms))**(1/3)*(a1[3]+a2[3])/2
    print(names[i],names[i+1],'dH %.2f'%((a2[3]-a1[3])/rh))
# Luminosity
L=6.35e15; aH=D['home'][3]; print('S',L/(4*pi*aH**2), 'Teq A.3',(L/(4*pi*aH**2)*0.7/(4*sig))**.25)
print('eps',L/(4*pi*Rs**2*sig*5000**4))
print('ring mass',D['ring'][2],'R7 1.2e16 ratio', 1.2e16/Ms)
# water
Mw=D['wasser'][2]; print('Mw',Mw,'m/M',Mw/Ms, 2*D['home'][2])
Vc=4/3*pi*6350**3; Vw=D['home'][2]/1000; print('Rw from mix',(3*(Vc+Vw)/(4*pi))**(1/3))
# ocean floor pressure
import numpy as np
r=np.linspace(6350,Rw,20001); Mr=D['home'][2]+1000*4/3*pi*(r**3-6350**3); g=G*Mr/r**2
print('floor bar', (np.trapz(1000*g,r)+3e5)/1e5, 'g core',g[0])
for m,T in [(220,137),(210,137),(220,288)]:
    print('lambda',m,T, GMw/Rw*m*u/(kB*T), 'GH', D['home'][1]/D['home'][0]*m*u/(kB*T))
print('m/R lam20 200u 137K', 20*kB*137/(G*200*u), Mw/(20*kB*137/(G*200*u)))
for Ts in [173,200,273]: print('tau',Ts,(Ts/81)**4-1)
print('venus', (737/232)**4-1)
col=3e5/5.62; print('col',col,col*4*pi*Rw**2,col*4*pi*Rw**2/Mw)
H=kB*275/(210*u*5.62); print('H',H,H/Rw, H*100/275, 'z0.5',H*log(6))
# with g(r)
x=log(6)*kB*275/(210*u*GMw); r2=1/(1/Rw-x); print('z0.5 var g',r2-Rw,(r2)/Rw, 'iso pos 1.29R',1.29*Rw-Rw)
print('vesc',sqrt(2*GMw/Rw))
print('roche ratio needs rho_m', 1694/(3.0/2.44)**3)
sync=lambda GM,T:(GM*T*T/(4*pi**2))**(1/3)
print('sync 28min',sync(GMw,1680))
print('lam C3F8 15km T for 6.7', GMw*188*u/(kB*15000*6.7))
# loss
for Fx in [1e-4,1e-3]:
    md=pi*Rw**3*Fx/GMw; print('mdot eps1',md, 'atms in 4.6Gy',md*4.6e9*3.156e7/(col*4*pi*Rw**2), 'age yr', col*4*pi*Rw**2/md/3.156e7)
print('F bol at water', L/(4*pi*5.99e6**2))
# rings and moons
for nm,a in [('ring in',17496*k),('ring out',30132*k),('gap1',25272*k),('gap2',26487*k)]:
    print(nm,a,a/Rw,2*pi*sqrt(a**3/GMw)/60)
for nm,Rg,g,ag in [('perle',61,1,16050),('muschel',82,2,33985),('schaum',106,1.5,58140)]:
    R=Rg*k; GM=g*R*R; a=ag*k; print(nm,'R',R,'a',a,a/Rw,'T min',2*pi*sqrt(a**3/GMw)/60,'soi',a*(GM/GMw)**0.4,'rho',GM/G/(4/3*pi*R**3),'hill_ice',a*((1000*4/3*pi*R**3)/(3*Mw))**(1/3))
print('2:1 perle',16050*k*2**(2/3), 16050*k*2**(2/3)/Rw)
Hw=5.99e6*(Mw/(3*Ms))**(1/3); print('water hill',Hw,'soi',5.99e6*(GMw/GMs)**0.4)
# radioactivity
A=4*pi*Rw**2
for Ts in [173,273]: q=sig*Ts**4; print('q',Ts,q, q*A/1e-4/Mw)
print('0.1%U',Mw*1e-3*1e-4/A, Mw*1e-3*1e-4/A/0.087)
def U235frac(t):
    r=0.0072/0.9928*2**(t/0.7038)/2**(t/4.468); return r/(1+r)
print('U235 4.6',U235frac(4.6),'2.5',U235frac(2.5))
print('N fraction', 0.5*Mw*0.2*14/17/Mw)
