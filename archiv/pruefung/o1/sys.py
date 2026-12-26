import math
k=6350/2600
SUN_F=100**(1/3)
G=6.674e-11*1000
starR=10000*k; starGM=564*starR**2
print("k",k,"starR",starR,"starGM %.4g"%starGM, "Groß starGM %.4g"%(564*1e4**2))
B={ # id: R(Groß), g, a(Groß), parent
'glut':(1100,7,18000*SUN_F,None),
'home':(2600,9.81,42000*SUN_F,None),
'duene':(2000,6,88000*SUN_F,None),
'frost':(1700,4,148000*SUN_F,None),
'ring':(3024,5,300000*SUN_F,None),
'wasser':(4860,5.62,5990e3/k,None),
'wanderer':(300,0.1,68000*SUN_F,None),
'kiesel':(550,0.7,11500,'home'),
'hueter':(120,4,4259,'ring'),'nuss':(90,2.5,6550,'ring'),'treiber':(150,2,10440,'ring'),
'daemmer':(700,1.4,49134,'ring'),
'perle':(61,1,16050,'wasser'),'muschel':(82,2,33985,'wasser'),'schaum':(106,1.5,58140,'wasser'),
'knolle':(380,0.4*380/550,None,None),
}
def gm(i,kk=k):
    R,g,a,p=B[i]; return g*(R*kk)**2
def info(i,kk=k):
    R,g,a,p=B[i]; R*=kk
    mu=g*R**2
    M=mu/G; rho=M/(4/3*math.pi*R**3)
    out=dict(R=R,M=M,rho=rho,vo=math.sqrt(mu/R),ve=math.sqrt(2*mu/R))
    if a:
        a*=kk; cg=gm(p,kk) if p else 564*(10000*kk)**2
        out.update(a=a,T=2*math.pi*math.sqrt(a**3/cg)/60,soi=a*(mu/cg)**0.4,hill=a*(mu/(3*cg))**(1/3),v=math.sqrt(cg/a))
    return out
for i in B:
    d=info(i); print(i, {kk:(round(v,4) if isinstance(v,float) and v<100 else ('%.4g'%v)) for kk,v in d.items()})
# hohmann
def hoh(i,kk=k):
    sGM=564*(10000*kk)**2
    r1=B['home'][2]*kk; r2=B[i][2]*kk; at=(r1+r2)/2
    v1=abs(math.sqrt(sGM*(2/r1-1/at))-math.sqrt(sGM/r1)); v2=abs(math.sqrt(sGM/r2)-math.sqrt(sGM*(2/r2-1/at)))
    dv=math.sqrt(v1**2+2*gm('home',kk)/(B['home'][0]*kk))+math.sqrt(v2**2+2*gm(i,kk)/(B[i][0]*kk))
    return dv, math.pi*math.sqrt(at**3/sGM)/60, v1, v2
for i in ['glut','duene','frost','ring','wasser']:
    print('hoh',i,['%.1f'%x for x in hoh(i)])
print('groß home vo ve', info('home',1)['vo'], info('home',1)['ve'], 'hoh duene groß', hoh('duene',1))
