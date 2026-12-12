"""Einschlaggeschwindigkeiten auf Gruenhafen beim Leuchtkoerper (5.22).
Eingaben: Lauf v_c = 7 km/s (a0 = 2,41e9 m), v_esc = 1,116 km/s, Planetenmasse 5,93e18 kg.
Annahmen: Oepik-Naeherung (Planet auf Kreisbahn, Koerper auf Kepler-Bahn um den Leuchtkoerper, ungestoertes v_inf),
v_imp = sqrt(v_inf^2 + v_esc^2). Bahnen: a in a0, e, i (Grad). Kein N-Koerper, keine Resonanzen."""
import numpy as np
vc=7.0; vesc=1.116
def vinf(a,e,i):
    # a in a0, e, i in rad; Oepik: v_inf/vc = sqrt(3 - 1/a - 2 sqrt(a(1-e^2)) cos i)
    x=3-1/a-2*np.sqrt(a*(1-e**2))*np.cos(i)
    return vc*np.sqrt(np.maximum(x,0))
def vimp(a,e,i): return np.sqrt(vinf(a,e,i)**2+vesc**2)
print("Einzelbahnen (Bahn kreuzt Gruenhafen: q<=1<=Q)")
print("%-34s %6s %5s %5s %8s %8s %6s"%("Quelle","a/a0","e","i","v_inf","v_imp","v/vesc"))
rows=[("Gesteinstruemmer, nah (Ko-Orbital)",1.0,0.02,1),("Trummer, e 0,1 i 5",1.05,0.10,5),
("Traegt nah: Hohmann-artig aus 0,7",0.85,0.176,3),("Gurtel 2,6 mit e 0,6 (Resonanzrand)",2.6,0.62,10),
("Gurtel 2,6 mit e 0,7",2.6,0.7,15),("kalte Schwester-Naehe 1,9 e 0,5",1.9,0.5,10),
("Riesen-Streukoerper a 4,5 e 0,8",4.5,0.8,15),("Riesen-Streukoerper a 8 e 0,9",8,0.9,20),
("Komet a 30 e 0,97 i 30",30,0.97,30),("Komet a 30 e 0,97 i 150 (rueckwaerts)",30,0.97,150)]
for n,a,e,i in rows:
    if a*(1-e)>1 or a*(1+e)<1: print(n,"kreuzt nicht"); continue
    vi=vinf(a,e,np.radians(i)); print("%-34s %6.2f %5.2f %5.0f %8.2f %8.2f %6.1f"%(n,a,e,i,vi,np.hypot(vi,vesc),np.hypot(vi,vesc)/vesc))
# Population: Monte Carlo, Bahnen die Gruenhafen kreuzen
rng=np.random.default_rng(1)
def pop(name,alo,ahi,emax,imax,n=200000):
    a=rng.uniform(alo,ahi,n); e=rng.uniform(0,emax,n); i=np.radians(rng.uniform(0,imax,n))
    ok=(a*(1-e)<=1)&(a*(1+e)>=1)
    # Kreuzungswahrscheinlichkeit ~ 1/(Q-q) Gewichtung grob ignoriert; Gewicht ~ 1/(v_rel) fuer Begegnungsrate vernachlaessigt
    v=vimp(a[ok],e[ok],i[ok])
    p=np.percentile(v,[10,50,90]); print("%-40s Anteil kreuzend %.2f  v_imp 10/50/90 %% = %.1f / %.1f / %.1f km/s (%.1f/%.1f/%.1f x v_esc)"%(name,ok.mean(),*p,*(p/vesc)))
print("\nPopulationen (gleichverteilt, nur kreuzende)")
pop("lokale Truemmer a 0,8-1,3, e<=0,15, i<=10",0.8,1.3,0.15,10)
pop("Gurtel a 2,2-3,0, e<=0,7, i<=15",2.2,3.0,0.7,15)
pop("Streukoerper a 3-9, e<=0,9, i<=30",3,9,0.9,30)
pop("Kometen a 10-100, e<=0,99, i<=180",10,100,0.99,180)
# Luftbremse: Saeulenmasse 10 bar / g
g=9.81; col=1e6/g
print("\nLuftsaeule %.2e kg/m2; Koerper mit Durchmesser D wird merklich gebremst, wenn rho*D <~ Saeule*cw-Faktor:"%col)
for rho,n in [(1000,"Eis"),(3000,"Stein"),(7800,"Eisen")]:
    print("  %-6s D <~ %.0f m (Faktor 2 Unsicherheit)"%(n,col/rho))
# Hydrodynamik: Staudruck v^2*rho_air in 10 bar Xe (58 kg/m3) vs Festigkeit
for v in (3,6,9):
    print("  Staudruck am Boden bei %d km/s: %.2e Pa (Stein 1e7-1e8 Pa)"%(v,58*(v*1e3)**2))
# Einschlagenergie fuer Gesamtmenge Luft (Xe): Entweichenergie 0,1% Planetenmasse
M=5.93e18; mair=0.00087*M; E=0.5*mair*vesc**2*1e6
print("\nLuftmasse %.2e kg, Entweichenergie %.2e J"%(mair,E))
