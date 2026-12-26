# Hohmann-Reisen von Gruenhafen (a0) zu allen Koerpern; Abflug aus 100-km-Bahn, Ankunft v_inf, Fenster
import numpy as np
G=6.674e-9; ME=5.972e24; GMs=G*2.96*ME; v0=7000.; a0=GMs/v0**2; P0=2*np.pi*a0/v0; d=86400
R=63.5e3; mu=9.81*R**2; rL=R+100e3
def dep(vinf,mu_=mu,r=rL): return np.sqrt(vinf**2+2*mu_/r)-np.sqrt(mu_/r)
def hoh(x):
    a1,a2=a0,x*a0; at=(a1+a2)/2
    v1=np.sqrt(GMs/a1); v2=np.sqrt(GMs/a2)
    vp=np.sqrt(GMs*(2/a1-1/at)); va=np.sqrt(GMs*(2/a2-1/at))
    tt=np.pi*np.sqrt(at**3/GMs)
    P2=2*np.pi*np.sqrt(a2**3/GMs); syn=1/abs(1/P0-1/P2)
    return abs(vp-v1),abs(v2-va),tt,syn,P2
# Zielkoerper: (Name, x, mu, Radius, Landeart)
gl_R=17.6e3; gl_mu=1.62*gl_R**2
targets=[("Glutstein",0.4,gl_mu,gl_R,"luftlos"),("heisse Schwester",0.7,mu,R,"Luft"),
         ("kalte Schwester",1.9,mu,R,"Luft"),("Guertel (Brocken R 5 km)",2.6,0,0,"Treffen"),
         ("Riese 1",4.0,None,None,"Riese"),("Riese 2",7.5,None,None,"Riese")]
print(f"Abflugbahn Gruenhafen 100 km: v_c={np.sqrt(mu/rL):.0f} m/s, v_esc={np.sqrt(2*mu/rL):.0f} m/s")
print("Name | v_inf ab | dv Abflug | v_inf an | dv Ankunft/Landung | Flugzeit | Fensterabstand")
for n,x,m,Rb,kind in targets:
    vd,va,tt,syn,P2=hoh(x)
    dvd=dep(vd)
    if kind=="luftlos":
        dva=np.sqrt(va**2+2*m/Rb); note="(Landung direkt, Abbremsen auf 0 am Boden)"
        dvb=dep(va,m,Rb+5e3)  # Einfang in niedrige Bahn
        note=f"Einfang niedr. Bahn {dvb:.0f}, Landung gesamt ~{dva:.0f}"
    elif kind=="Luft":
        note=f"Eintritt mit {np.sqrt(va**2+2*m/R):.0f} m/s, Luftbremse+Schirm ~50-150 m/s; Einfang in Bahn ohne Luft {dep(va,m):.0f}"
    elif kind=="Treffen": note=f"Geschwindigkeit angleichen ~{va:.0f} m/s"
    else: note="siehe s5_riesen"
    print(f"{n:24s} | {vd:5.0f} | {dvd:5.0f} | {va:5.0f} | {note} | {tt/d:5.1f} d | {syn/d:6.1f} d (Umlauf {P2/d:.0f} d)")
# Rueckkehr zu Gruenhafen: Eintrittsgeschwindigkeit
print("\nRueckkehr: v_inf bei Gruenhafen = v_inf Abflug der Hinreise (symmetrisch)")
for n,x,*_ in targets:
    vd,va,tt,syn,P2=hoh(x)
    print(f"  von {n:24s}: Eintritt (100 km Hoehe) {np.sqrt(vd**2+2*mu/rL):.0f} m/s; Einfang in 100-km-Bahn antriebsgest. {dep(vd):.0f} m/s")
# Gruenhafens Monde
print("\nMonde Gruenhafen (aus 100-km-Bahn, Hohmann im Schwerefeld):")
for rm in (300e3,500e3,1000e3,2000e3,4000e3):
    at=(rL+rm)/2; dv1=np.sqrt(mu*(2/rL-1/at))-np.sqrt(mu/rL); dv2=np.sqrt(mu/rm)-np.sqrt(mu*(2/rm-1/at))
    print(f"  Mondbahn {rm/1e3:5.0f} km: dv={dv1+dv2:4.0f} m/s, Flugzeit {np.pi*np.sqrt(at**3/mu)/3600:.1f} h, v_c Mond {np.sqrt(mu/rm):.0f} m/s")
# Vorbeiflug an heisser Schwester: max. Umlenkung
vinf=hoh(0.7)[1]; rp=R+20e3
delta=2*np.arcsin(1/(1+rp*vinf**2/mu))
print(f"\nVorbeiflug heisse Schwester mit v_inf {vinf:.0f}: Umlenkung bis {np.degrees(delta):.0f} Grad, dv_max={2*vinf*np.sin(delta/2):.0f} m/s")
