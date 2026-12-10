import numpy as np
from math import *
k=6350/2600; F=100**(1/3); D=pi/180; HP=0.55
Rs=10000*k; GMs=564*Rs**2
def pdir(u,i,node):
    x=np.cos(u); z=np.sin(u); y=z*sin(i); z=z*cos(i)
    c,s=cos(node),sin(node); return np.stack([x*c-z*s,y,x*s+z*c],-1)
def pos(a,phase,i,node,t):
    n=sqrt(GMs/a**3); u=phase-node+n*t; return a*pdir(u,i,node)
B={'home':(42000*F*k,HP,0,0,6350),'glut':(18000*F*k,HP+.35,3.5*D,1.0,1100*k),'duene':(88000*F*k,HP+.65,1.5*D,4.8,2000*k),'frost':(148000*F*k,HP-.25,2.5*D,4.2,1700*k)}
dt=5.0; T=3*86400; t=np.arange(0,T,dt)
P={n:pos(a,ph,i,nd,t) for n,(a,ph,i,nd,R) in B.items()}
h=P['home']
def ang(n1,n2):
    v1=P[n1]-h if n1!='sun' else -h; v2=P[n2]-h
    c=(v1*v2).sum(1)/np.linalg.norm(v1,axis=1)/np.linalg.norm(v2,axis=1); return np.degrees(np.arccos(np.clip(c,-1,1))),np.linalg.norm(v1,axis=1),np.linalg.norm(v2,axis=1)
a,d1,d2=ang('duene','frost')
# occultation if angle < sum of angular radii
rsum=np.degrees(np.arctan(B['duene'][4]/d1))+np.degrees(np.arctan(B['frost'][4]/d2))
occ=a<rsum
# events
ed=np.flatnonzero(np.diff(occ.astype(int))==1)*dt/3600
print('min angle duene-frost',a.min(),'n occ events',len(ed)); print('intervals h',np.round(np.diff(ed),1)[:20])
# conjunction minima
g,dg,ds=ang('sun','glut')
print('glut-sun min angle',g.min())
rs=np.degrees(np.arctan(Rs/np.linalg.norm(h,axis=1)))
print('transits (within sun disc)',np.sum(np.diff((g<rs).astype(int))==1),'over 40 days')
inf=(g<rs)&(ds<np.linalg.norm(h,axis=1))
print('inferior transits in 3 days',np.sum(np.diff(inf.astype(int))==1), 'conj expected',3*1440/23.12)
print('max lat at inf conj', degrees(atan(B['glut'][0]*sin(3.5*D)/(B['home'][0]-B['glut'][0]))),'sun rad',degrees(atan(Rs/B['home'][0])))
m=ds<np.linalg.norm(h,axis=1)
print('min angle inferior',g[m].min(),'superior',g[~m].min(), 'frac time in disc', np.mean(g<rs))
