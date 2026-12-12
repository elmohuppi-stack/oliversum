"""Bekannter Fall: Erde und Erdnahe Asteroiden mit der Öpik-Formel (gleiche Formel wie in nbody.c)."""
import numpy as np
from opik import opik_prev
Re=6371e3; vesc=11.19e3; vp=29.78e3; AU=1.496e11; yr=3.15576e7
def p_per_yr(a,e,i_deg,Rp=Re,vescp=vesc,vp=vp,ap=1.0,simin=0.5,uxcap=0.01):
    inc=np.radians(i_deg); r=Rp/(AU)  # in a_p
    U2=3-1/a-2*np.sqrt(a*(1-e*e))*np.cos(inc); U=np.sqrt(U2)
    reff=r*np.sqrt(1+(vescp/(U*vp))**2)
    inc_eff=max(inc,np.radians(simin))
    P=reff**2*U/(np.pi*np.sin(inc_eff)*max(np.sqrt(max(2-1/a-a*(1-e*e),0)),uxcap))
    T=a**1.5
    return P/T
print("Erde, Einzelorbits (a,e,i) -> Treffer je Jahr:")
for name,(a,e,i) in {"Eros":(1.458,0.223,10.83),"Apophis-aehnlich Apollo":(1.2,0.4,10),"Typischer Apollo a=1.8 e=0.55 i=10":(1.8,0.55,10),"Amor a=1.9 e=0.45 i=8":(1.9,0.45,8),"Icarus":(1.078,0.827,22.8)}.items():
    if a*(1-e)<1<a*(1+e): print(f"  {name}: {p_per_yr(a,e,i):.2e} /a")
# gewichtete Mischung grober NEO-Verteilung (Bottke 2002: a 1.0-3.0, e 0.2-0.7, i 0-30 deg), nur Kreuzer
rng=np.random.default_rng(1); vals=[]
for _ in range(200000):
    a=rng.uniform(1.0,3.0); e=rng.uniform(0.1,0.8); i=abs(rng.normal(0,12))
    if a*(1-e)<1<a*(1+e): vals.append(p_per_yr(a,e,i))
vals=np.array(vals); print(f"Mischung kreuzender Orbits: Mittel {vals.mean():.2e} /a, Median {np.median(vals):.2e} /a (Literatur: ~1.5-2e-9 /a je NEA >1km bei 1000 Objekten, 1 Einschlag/0.5-0.7 Mio a)")
