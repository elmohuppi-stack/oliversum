from math import *
G=6.674e-8; k=6350/2600; F=100**(1/3)
Rs=10000*k; GMs=564*Rs**2; Ms=GMs/G
RH=6350; GMH=9.81*RH**2; aH=42000*F*k
# Kiesel
RK=550*k; GMK=0.7*RK**2; aK=11500*k
TK=2*pi*sqrt(aK**3/(GMH+GMK)); print('Kiesel T min',TK/60,'M',GMK/G,'rho',GMK/G/(4/3*pi*RK**3),'a',aK)
hill=aH*(GMH/(3*GMs))**(1/3); soi=aH*(GMH/GMs)**.4; print('hill',hill,'soi',soi,'aK/hill',aK/hill,'kiesel soi in home',aK*(GMK/GMH)**.4,'kiesel hill',aK*(GMK/(3*GMH))**(1/3))
print('aK 12000 T',2*pi*sqrt((12000*k)**3/GMH)/60)
print('sync 30',(GMH*1800**2/(4*pi**2))**(1/3), 'T17km',2*pi*sqrt(17000**3/GMH)/60)
print('vesc at aK',sqrt(2*GMH/aK))
TY=2*pi*sqrt(aH**3/(GMs+GMH)); Y=TY/60; print('year min',Y)
Rsid=30.0
S=1/(1/Rsid+1/Y); print('solar day',S)
Kl=1/(1/(TK/60)-1/Rsid); print('kiesellauf',Kl,Kl/S, 360/Kl)
E=1/(1/(TK/60)+1/Y); print('eclipse',E, 'beat',1/(1/E-1/S))
yr=365.25*1440
print('4yr in years',4*yr/Y,'days',4*yr/S,'kl',4*yr/Kl)
print('earth yr local',yr/Y,'80y',80*yr/Y,'weeks',80*yr/Kl,'1000y days',1000*Y/1440,'1e7 y earth',1e7*Y/yr,'250000 y',250000*Y/yr,'50y local',50*yr/Y,'10000 days months',10000*S/1440/30.44)
# max declination jump
eps=radians(22.5); step=2*pi*S/Y
mx=max(abs(degrees(asin(sin(eps)*sin(l+step))-asin(sin(eps)*sin(l)))) for l in [i*0.001 for i in range(6284)])
print('step deg',degrees(step),'max decl jump',mx)
# synodic
for n,ag in [('glut',18000),('duene',88000),('frost',148000),('ring',300000)]:
    T=Y*(ag/42000)**1.5; s=1/abs(1/T-1/Y); print(n,T,s,s/S)
Tw=2*pi*sqrt(5.99e6**3/GMs)/60; s=1/(1/Y-1/Tw); print('wasser',Tw,s,s/S)
# precession
n=2*pi/Y; w=2*pi/Rsid; Om=2*pi/1800; m=Om**2*RH**3/GMH; f=1.25*m; print('m',m,'f',f)
rate=1.5*n*n/w*f*cos(eps); P=2*pi/rate; print('prec min',P,'days',P/1440,'years',P/Y,'sol',P/S)
print('kiesel/sun torque',(GMs/aH**3)/(GMK/aK**3))
J2=(2*f-m)/3; print('J2',J2)
rL=(2*J2*RH**2*aH**3*GMH/GMs)**(1/5); print('Laplace radius',rL)
# Kiesel eclipse
dK=aK-RH; al=atan(Rs/aH); print('Kiesel deg center',2*degrees(atan(RK/aK)),'surface',2*degrees(atan(RK/dK)))
umb=RK-dK*tan(al); print('umbra width',2*umb)
vK=2*pi*aK/TK; vs=dK*2*pi/TY; vg=2*pi*RH/1800; print('vK',vK,'vs',vs,'vg',vg,'rel',vK+vs-vg,'dur',2*umb/(vK+vs-vg))
# brightness vs full moon
moon=1361*0.12*(1737.4/384400)**2
for nm,Rg,ag in [('duene',2000,88000),('ring',3024,300000)]:
    R=Rg*k; a=ag*F*k; Sx=2229*(aH/a)**2; d=a-aH
    for p in (0.3,0.5): print(nm,p,Sx*p*(R/d)**2/moon)
Rw=4860*k; Sx=2229*(aH/5.99e6)**2; d=5.99e6-aH
for p in (0.3,0.5): print('salz',p,Sx*p*(Rw/d)**2/moon)
venus=1361*10**(-0.4*(-4.6+26.74)); print('venus/moon',venus/moon)
# belt chunk
BI=183000*F*k; BO=193000*F*k; print('belt',BI,BO,'v',sqrt(GMs/((BI+BO)/2)))
d=BI-aH; Sb=2229*(aH/BI)**2
for p in (0.05,0.1):
    fl=Sb*p*(380/d)**2; print('knolle mag',p,-26.74-2.5*log10(fl/1361), 'arcmin',2*degrees(atan(380/d))*60)
# transfer velocity from belt
ab=(BI+BO)/2; at=(ab+aH)/2; vp=sqrt(GMs*(2/aH-1/at)); print('vperi',vp,'vinf',vp-sqrt(GMs/aH))
# star
L=6.35e15; dst=9.5e11; fl=L/(4*pi*dst**2); mag=-26.74-2.5*log10(fl/1361); print('star mag',mag,'c days',dst/3e5/86400,'min',dst/3e8/60)
pc=3.0857e16
for d in [1e5*aH,1e6*aH,2e6*aH,1e7*aH]:
    nn=(0.554/d)**3; rate=nn*pi*(2e7)**2*3e4*2.5e9*3.156e7
    print('d %.3e n/pc3 %.2e enc %.3g fly %.1f %.1f'%(d,nn*pc**3,rate,d/250/3.156e7,d/1900/3.156e7))
nn=(0.554/9.5e11)**3; dl=9.5e11*10**((6-mag)/5); print('N brighter 6',4/3*pi*dl**3*nn,'dlim',dl)
print('1 rad days',9.5e11/3e4/86400,'arcmin/day',3e4*86400/9.5e11*180/pi*60,'per sol',3e4*S*60/9.5e11*180/pi*60,'per 1e12',3e4*86400/1e12*180/pi*60)
# impulse at b=2e7
print('dv b=2e7',2*GMs/(2e7*3e4),'tidal dv a=6e6',2*GMs*6e6/((2e7)**2*3e4),'vorb',sqrt(GMs/5.99e6))
print('kiesel star chance',0.59/2.5e9*1e5)
# Oort
for f_ in (0.3,0.7):
    a=f_*dst; print('oort T yr',2*pi*sqrt(a**3/GMs)/3.156e7)
print('hill eq',(1/3)**(1/3))
# energy
E=L*4.6e9*3.156e7; print('frac c=3e8',E/(Ms*9e16),'c=3e5',E/(Ms*9e10))
# potato
print('potato',282/sqrt(1000), 200/sqrt(1000), 300/sqrt(1000))
for nm,R,M in [('kr',600,9e11),('fl',1000,3.8e12),('sch',1500,1.4e13),('scho',2000,3.4e13)]:
    print(nm,M/(4/3*pi*R**3),M/5.927e15*100,G*M/R**2,sqrt(2*G*M/R),M/Ms)
# resonances
aw=5.99e6
for p,q in [(3,2),(5,3),(7,4),(2,1),(5,2),(3,1)]:
    r=(p/q)**(2/3); print(p,q,aw*r,r,Tw/60*p/q)
mu=1.1864e16/Ms; print('mu',mu,'wisdom edge',1+1.3*mu**(2/7))
rh=(mu/3)**(1/3)*(aw+aw*1.5**(2/3))/2; print('3:2 dH',(aw*1.5**(2/3)-aw)/rh)
mN=1.024e26/1.989e30; rh=(mN/3)**(1/3)*(30.07+39.48)/2; print('neptune',mN,(39.48-30.07)/rh)
for a in [12.5e6]: Tt=Tw*(a/aw)**1.5; print('900 orbits yr', 900*Tt/60/24/365.25, 3000*Tt/60/24/365.25)
print('2000 ring orbits days',2000*74.3/1440)
print('1e6 ring orbits yr',1e6*1131.9/525960, '1e6 GH',1e6*Y/525960)
print('1e4 water steps dt',1e4*Tw*60/1.27e8)
