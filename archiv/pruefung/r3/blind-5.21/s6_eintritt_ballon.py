# Eintritt in Gruenhafens Xenonluft (Rueckkehr) + Stosstemperatur + Ballon
import numpy as np
from s1_luft import make, Mx, Rg
R=63.5e3; mu=9.81*R**2; k=1.380649e-23; amu=1.6605e-27
zz,T,p,rho=make()
def air(z):
    i=min(int(max(z,0)/10),len(zz)-1); return rho[i],T[i],p[i]
def entry(v0,zp,beta,rn=0.5,z0=150e3,ksg=(1.74e-4,4e-4)):
    r=R+z0; x,y=0.,r
    rp=R+zp; vinf2=v0**2-2*mu/r; vp=np.sqrt(vinf2+2*mu/rp); g=np.arccos(min(1,rp*vp/(r*v0)))
    vx=v0*np.cos(g); vy=-v0*np.sin(g)
    t=0; dt=0.05; qmax=0; amax=0; Q=0; qz=0; vq=0
    while True:
        r=np.hypot(x,y); z=r-R
        rh,TT,pp=air(z); v=np.hypot(vx,vy)
        aD=rh*v**2/(2*beta)
        ax=-mu*x/r**3-aD*vx/v; ay=-mu*y/r**3-aD*vy/v
        vx+=ax*dt; vy+=ay*dt; x+=vx*dt; y+=vy*dt; t+=dt
        q=ksg[0]*np.sqrt(rh/rn)*v**3
        Q+=q*dt
        if q>qmax: qmax=q; qz=z; vq=v; rq=rh
        amax=max(amax,aD)
        if z<0 or v<150 or (z>z0+1 and x*vx+y*vy>0 and t>10) or t>4000: break
    return dict(qmax=qmax,qmax_hi=qmax*ksg[1]/ksg[0],z_q=qz,v_q=vq,rho_q=rq,amax_g=amax/9.81,Q=Q,z_end=z,v_end=v,t=t)
print("Eintritt Gruenhafen (Kapsel, Nasenradius 0.5 m), Sutton-Graves k 1.74e-4 (Luft) .. 4e-4 (schweres Gas, Annahme)")
for vinf in (460,740,1080,1490,1910):
    ve=np.sqrt(vinf**2+2*mu/(R+150e3))
    for beta in (100,300):
        for gd in (10e3,25e3,40e3):
            e=entry(ve,gd,beta)
            print(f" v_inf {vinf} -> v_E {ve:.0f} m/s, beta {beta}, Ziel-Periapsis {gd/1e3:.0f} km: q_max {e['qmax']/1e3:.0f}-{e['qmax_hi']/1e3:.0f} kW/m2 bei z={e['z_q']/1e3:.0f} km (v {e['v_q']:.0f}), a_max {e['amax_g']:.1f} g, Ende z={e['z_end']/1e3:.0f} km v={e['v_end']:.0f} t={e['t']:.0f}s")
# Stosstemperatur Xenon mit Ionisation (Saha, Gleichgewicht), starker Stoss: h2 = v^2/2 (pro Masse)
I=12.13*1.602e-19; m=131*amu; me=9.109e-31; h=6.626e-34
def shock(v,p2):
    hm=0.5*v**2*m  # Energie pro Atom
    lo,hi=300,60000
    for _ in range(80):
        Tm=0.5*(lo+hi)
        # Saha: x^2/(1-x^2) = (2pi me kT/h^2)^1.5 kT/p * 2*g+/g0 (g+/g0 ~ 4/1, aus dem Gedaechtnis Xe+ 2P3/2: g=4)
        S=(2*np.pi*me*k*Tm/h**2)**1.5*k*Tm/p2*2*4*np.exp(-I/(k*Tm))
        x=np.sqrt(S/(1+S))
        e=2.5*k*Tm*(1+x)+x*I
        if e>hm: hi=Tm
        else: lo=Tm
    return Tm,x
print("\nStoss vor der Kapsel im Xenon (frozen ohne Ionisation T=3 m v^2/16k; Gleichgewicht mit Saha):")
for v in (1000,1500,2000,2500):
    Tf=3*m*v**2/(16*k)
    for rh in (1e-4,1e-2,1):
        p2=rh*v**2; Te,x=shock(v,p2)
        print(f"  v={v}: T_frozen={Tf:.0f} K; rho={rh:g}: p2={p2/1e5:.3g} bar T_eq={Te:.0f} K Ionisationsgrad {x:.3f}")
print("  Vergleich: Erde LEO-Eintritt 7.8 km/s: Energie pro Masse", round(7.8e3**2/2/1e6,1),"MJ/kg; hier 2 km/s:",round(2e3**2/2/1e6,1),"MJ/kg")
# Ballon: 2 t auf 8 km
print("\nBallon fuer 2 t Nutzlast:")
for nm,(zA,mod) in {"A":(8e3,{}),"B":(8e3,dict(lapse_frac=0.5,Tstrat=240.))}.items():
    z_,T_,p_,r_=make(**mod)
    for hb in (4e3,8e3,12e3):
        i=int(hb/10); ra=r_[i]; Ta=T_[i]; pa=p_[i]
        for gas,mg in (("H2",0.002),("He",0.004),("N2",0.028),("Wasserdampf (kondensiert!)",0.018)):
            rg=pa*mg/(8.314*Ta); lift=ra-rg
            V=2000/lift
            # Huelle: Kugel, 0.05-0.1 kg/m2 Folie fuer Hochdruck-Nullballon (Annahme)
            A=4*np.pi*(3*V/(4*np.pi))**(2/3)
            Vt=(2000+0.1*A)/lift
            if gas in ("H2","N2"): print(f"  Luft {nm} {hb/1e3:.0f} km (p={pa/1e5:.3f} bar, T={Ta:.0f}, rho={ra:.2f}): {gas}: Volumen {Vt:.0f} m3, Durchm. {2*(3*Vt/(4*np.pi))**(1/3):.0f} m, Huelle {0.1*A:.0f} kg; Start-Volumen am Boden {Vt*pa/1e6*310/Ta:.0f} m3")
        for Ti in (Ta+60,Ta+120):
            lift=ra*(1-Ta/Ti); V=2000/lift
            print(f"     Heissxenon {Ti-Ta:.0f} K waermer: {V:.0f} m3 (Durchm. {2*(3*V/(4*np.pi))**(1/3):.0f} m)")
# Brennbarkeit H2 in 1 % O2 / Xe
dT=0.02*242e3/20.8; print(f"\nH2-Brennbarkeit: alles O2 (1%) mit 2% H2 verbrannt -> Temperaturanstieg nur {dT:.0f} K (cp Xe 20.8 J/molK); magere H2-Luft-Grenze braucht ~330 K Anstieg -> nicht brennbar")
