import math
G=6.674e-11*100; ME=5.972e24; k=1.380649e-23; amu=1.6605e-27; sig=5.67e-8; day=86400
# Grünhafen
gG=9.81; RG=63.5e3; muG=gG*RG**2; MG=muG/G
print(f"Grünhafen M={MG:.3e} kg = {MG/ME:.2e} ME, vesc={math.sqrt(2*muG/RG):.0f}")
def rocky(g,rho): R=3*g/(4*math.pi*G*rho); return R, math.sqrt(2*g*R)
print("Felskörper (R km, vesc m/s):")
for name,g,rho in [("Erdartig",9.81,5500),("Super",15,6000),("Mars-art",3.7,3900),("Mond-art",1.6,3300),("Eismond",1.3,1900),("klein Eis",0.3,1500),("Fels 1 km",None,None)]:
    if g is None: continue
    R,v=rocky(g,rho); print(f"  {name:10s} g={g:5.2f} R={R/1e3:6.1f} vesc={v:5.0f}")
def vth(T,m): return math.sqrt(2*k*T/(m*amu))
print("Jeans-Parameter lambda=vesc²/vth² (halten über Gyr braucht ~>25-30):")
for name,v in [("Grünhafen",1120),("Super R100",1900),("Mars-art",500)]:
    for gas,m in [("Xe",131),("Kr",84),("CO2",44),("N2",28),("CH4",16)]:
        print(f"  {name:10s} {gas:4s}", " ".join(f"{T}K:{(v/vth(T,m))**2:5.1f}" for T in (100,200,300,500)))
# Gasplaneten: v_esc bleibt wie im echten All (Skalierung R~G^-1/2, M~G^-3/2)
for name,Mr,Rr in [("Jupiter-Analog",1.898e27,71492e3),("Saturn",5.68e26,60268e3),("Neptun",1.024e26,24764e3),("Sub-Neptun 5ME",5*ME,2.3*6371e3)]:
    M=Mr/1000; R=Rr/10; v=math.sqrt(2*G*M/R)
    print(f"{name:15s} M={M/ME:.4f} ME R={R/1e3:6.0f} km g={G*M/R**2:6.1f} vesc={v/1e3:5.1f} km/s vcirc={v/1e3/2**.5:5.1f}")
