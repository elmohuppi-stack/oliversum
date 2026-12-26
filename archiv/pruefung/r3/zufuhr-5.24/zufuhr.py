"""Stetiger Eintrag von CO2-Wassereis (oder Karbonat) auf Gruenhafen (5.24). Eigene Rechnung, Stufe C.
Einheiten: a0 = 1, GM = 1, Gruenhafen v_c = 1 (= 7 km/s), 1 Zeiteinheit = 25 d / 2 pi = 3,98 d.
Teil 1: Einschlagsrate einzelner kreuzender Bahnen (Monte Carlo, Planet auf Kreisbahn in der Ebene, Mittelung ueber seine Phase).
Teil 2: noetige Menge Quellmaterial. Teil 3: Eintritt eines 1-m-Eiskoerpers. Teil 4: Karbonatschicht, Himmel."""
import numpy as np
rng=np.random.default_rng(7)
VC=7.0; a0=2.41e9; Rg=63.5e3; vesc=1.116
UNIT_D=25/(2*np.pi)
def kepler(M,e):
    E=M.copy()
    for _ in range(30): E=E-(E-e*np.sin(E)-M)/(1-e*np.cos(E))
    return E
def rate(a,e,inc_deg,N=6_000_000,delta=0.01,VC=VC,Rg=Rg,a0=a0,vesc=vesc,UNIT_D=UNIT_D):
    inc=np.radians(inc_deg); w=rng.uniform(0,2*np.pi,N)   # Mittelung ueber das Perihel-Argument (saekular)
    M=rng.uniform(0,2*np.pi,N); E=kepler(M,e)
    xo=a*(np.cos(E)-e); yo=a*np.sqrt(1-e*e)*np.sin(E)
    r=a*(1-e*np.cos(E)); n=1/a**1.5
    vxo=-a*a*n*np.sin(E)/r; vyo=a*a*n*np.sqrt(1-e*e)*np.cos(E)/r
    def rot(x,y):
        x1=x*np.cos(w)-y*np.sin(w); y1=x*np.sin(w)+y*np.cos(w)
        return x1, y1*np.cos(inc), y1*np.sin(inc)
    x,y,z=rot(xo,yo); vx,vy,vz=rot(vxo,vyo)
    rho=np.hypot(x,y); s=np.hypot(rho-1,z); m=s<delta
    if m.sum()<20: return None
    phi=np.arctan2(y[m],x[m]); vpx,vpy=-np.sin(phi),np.cos(phi)
    vrel=np.sqrt((vx[m]-vpx)**2+(vy[m]-vpy)**2+vz[m]**2)*VC   # km/s (v_inf)
    Reff=Rg*np.sqrt(1+(vesc/vrel)**2)/a0
    Vtube=2*np.pi*1*np.pi*delta**2
    G=np.sum(np.pi*Reff**2*vrel/VC)/N/Vtube          # je Zeiteinheit
    per_yr=G*365.25/UNIT_D
    return per_yr, np.median(vrel), np.median(np.hypot(vrel,vesc))
print("Einschlagswahrscheinlichkeit je Koerper und Jahr auf Gruenhafen (Oepik/Monte Carlo)")
print("%-34s %12s %10s %10s %10s"%("Bahn a/a0, e, i","P/Jahr","P/Mio a","v_inf","v_imp"))
cases=[("Gurtel 2,6 e0,65 i5",2.6,0.65,5),("Gurtel 2,6 e0,75 i10",2.6,0.75,10),("Gurtel 2,6 e0,85 i15",2.6,0.85,15),
("Riese-Streu 4,5 e0,8 i10",4.5,0.8,10),("Riese-Streu 4,5 e0,9 i20",4.5,0.9,20),("Streu 8 e0,9 i20",8,0.9,20),
("Komet 30 e0,97 i30",30,0.97,30),("Komet 30 e0,97 i150 (rueckwaerts)",30,0.97,150)]
res={}
for n,a,e,i in cases:
    r=rate(a,e,i)
    if r is None: print(n,"kreuzt nicht / zu wenige Treffer"); continue
    P,vi,vm=r; res[n]=P
    print("%-34s %12.2e %10.2e %10.2f %10.2f"%(n,P,P*1e6,vi,vm))
r=rate(1.3,0.4,10,VC=29.8,Rg=6.371e6,a0=1.496e11,vesc=11.2,UNIT_D=365.25/(2*np.pi))
print("\nGegenprobe, derselbe Code fuer die Erde (a=1,3 AU, e 0,4, i 10): P/Jahr %.1e, v_inf %.1f km/s  (bekannt: NEA ~1e-9...1e-8 je Jahr, v_inf ~15-20)"%(r[0],r[1]) if r else "Gegenprobe: zu wenige Treffer")
# Teil 2
print("\nTeil 2: noetiger Eintrag (kg/a) fuer O2-Verlust L; CO2-Eis: kg C je kg O2 0,3125 -> CO2 1,146 kg je kg O2; Wasser 0,2-1,1 kg je kg O2 (5.23)")
P_ref=[res.get("Gurtel 2,6 e0,75 i10"),res.get("Riese-Streu 4,5 e0,8 i10")]
for L in (6e7,1e8,4e8):
    F_ice=L*(1.146+0.2); Fh=L*(1.146+1.1)
    print(" L=%.0e: Eis %.1e-%.1e kg/a, in 1 Mrd a %.1e-%.1e kg (Kugel R %.0f-%.0f km bei 930 kg/m3)"%(L,F_ice,Fh,F_ice*1e9,Fh*1e9,(3*F_ice*1e9/(4*np.pi*930))**(1/3)/1e3,(3*Fh*1e9/(4*np.pi*930))**(1/3)/1e3))
    for name,P in zip(("Gurtelbahn 2,6","Streubahn 4,5"),P_ref):
        if P is None: continue
        Mcross=F_ice/P
        print("    %-15s P=%.1e/a: stehende Kreuzermasse %.1e kg"%(name,P,Mcross))
        for tau in (1e5,1e6,1e7):
            print("       Lebensdauer als Kreuzer %.0e a: Treffer je Koerper %.1e; Reservoir verbraucht in 1 Mrd a %.1e kg"%(tau,P*tau,F_ice*1e9/(P*tau)))
print("Zum Vergleich: Erd-Hauptgurtel 2,4e21 kg, mit G^-3/2 = 1e-3 auf diese Welt skaliert ~2,4e18 kg; Leuchtkoerper 1,77e25 kg")
# Teil 3: Eintritt
print("\nTeil 3: 1-m-Koerper, Xenon 10 bar (58 kg/m3 am Boden, H = 2 km)")
g=9.81; rho_a=58; Sigma0=1e6/g
for name,rho,strength,dHsub in (("Wassereis",930,3e6,2.8e6),("CO2-Eis",1500,1e6,5.7e5),("Karbonatstein",2700,3e7,None),("poroeses Kometeneis",400,1e5,2.8e6)):
    D=1.0; m=rho*np.pi/6*D**3
    vt=np.sqrt(4*rho*D*g/(3*1.0*rho_a))
    Sig=rho*D*2/3   # Saeulenmasse, bei der der Koerper seine Masse an Luft traegt
    z=2000*np.log(Sigma0/Sig) if Sig<Sigma0 else 0
    zf=2000*np.log(rho_a*(2500)**2/strength*1.0 / (rho_a*np.exp(0)) ) if False else None
    # Zerbrechhoehe bei 2,5 km/s: rho_a(z) v^2 = strength
    v=2500.; rz=strength/v**2; zb=2000*np.log(rho_a/rz) if rz<rho_a else 0
    line="  %-20s m=%4.0f kg, Endgeschw. %5.1f m/s, bremst bei ~%.1f km, Staudruck=Festigkeit bei ~%.1f km Hoehe"%(name,m,vt,z/1e3,zb/1e3)
    if dHsub:
        KE=0.5*m*v**2
        line+=", Ablation bei Waermeanteil 1/10/30 %%: %.0f/%.0f/%.0f %% der Masse"%tuple(100*min(1,f*KE/(m*dHsub)) for f in (0.01,0.1,0.3))
    print(line)
# Teil 4
print("\nTeil 4: Folgen")
for L in (6e7,1e8,4e8):
    F=L*0.3125/0.12   # Karbonat
    n=F/(2700*np.pi/6)
    print(" L=%.0e: Karbonat %.1e kg/a = %.1e Steine (1 m) je Jahr = einer je %.0f s; Flaeche je Stein %.0f m2; in 1 Mrd a Schicht %.1f km"%(L,F,n,3.156e7/n,5.07e10/n,F*1e9/2700/5.07e10/1e3))
