"""Oepik/Wetherill-Einschlagswahrscheinlichkeit: analytische Formel, Monte-Carlo-Gegenprobe,
Brute-Force-Gegenprobe (Zeitschritt-Zaehlung), bekannter Fall (Erde/Erdnahe Asteroiden), Werte fuer Gruenhafen."""
import numpy as np, sys
rng=np.random.default_rng(42)

def opik_prev(a,e,inc,r_eff,uxcap=1e-3):
    """Wahrscheinlichkeit je Umlauf des Koerpers; a,e,inc (rad) in Einheiten des Planeten; r_eff in a_p (ohne Fokussierung).
    Gibt (P_rev, U)"""
    q=a*(1-e);Q=a*(1+e)
    if not(q<1<Q): return 0.0,0.0
    p=a*(1-e*e); Ux2=2-1/a-p
    U2=3-1/a-2*np.sqrt(p)*np.cos(inc); U=np.sqrt(U2)
    return r_eff**2*U/(np.pi*np.sin(inc)*max(np.sqrt(Ux2),uxcap)),U

def rotmat(om,inc,Om):
    co,so,cO,sO,ci,si=np.cos(om),np.sin(om),np.cos(Om),np.sin(Om),np.cos(inc),np.sin(inc)
    P=np.array([co*cO-so*sO*ci, co*sO+so*cO*ci, so*si]); Q=np.array([-so*cO-co*sO*ci,-so*sO+co*cO*ci,co*si]); return P,Q

def mc_crossing(a,e,inc,r_crit,N=4_000_000,W=0.05):
    """Monte Carlo ueber Kreuzungspunkte (r=1): zufaelliges omega, Planetenphase in +-W um die Koerperlaenge.
    Treffer: Mindestabstand der geraden Relativbahn < r_crit. Je Umlauf 2 Kreuzungen."""
    p=a*(1-e*e); cf=(p-1)/e; f0=np.arccos(cf); hits=0; tot=0
    om=rng.uniform(0,2*np.pi,N)
    for sgn in (+1,-1):
        f=sgn*f0
        # Ort/Geschw. in Bahnebene bei wahrer Anomalie f (mu=1)
        r=p/(1+e*np.cos(f)); xp=r*np.cos(f); yp=r*np.sin(f)
        vxp=-np.sin(f)/np.sqrt(p); vyp=(e+np.cos(f))/np.sqrt(p)
        co,so=np.cos(om),np.sin(om); ci,si=np.cos(inc),np.sin(inc)
        # Omega=0
        Px=co; Py=so*ci; Pz=so*si; Qx=-so; Qy=co*ci; Qz=co*si
        X=np.array([xp*Px+yp*Qx, xp*Py+yp*Qy, xp*Pz+yp*Qz]); V=np.array([vxp*Px+vyp*Qx, vxp*Py+vyp*Qy, vxp*Pz+vyp*Qz])
        lam=np.arctan2(X[1],X[0]); phi=lam+rng.uniform(-W,W,N)
        Xp=np.array([np.cos(phi),np.sin(phi),0*phi]); Vp=np.array([-np.sin(phi),np.cos(phi),0*phi])
        dR=X-Xp; dV=V-Vp; dv2=(dV**2).sum(0)
        tca=-(dR*dV).sum(0)/dv2; dmin=np.sqrt(((dR+dV*tca)**2).sum(0))
        # nur Begegnungen, die nahe dem Kreuzungszeitpunkt liegen (gerade Bahn gueltig)
        ok=(dmin<r_crit)&(np.abs(tca*np.sqrt(dv2))<5*W)
        hits+=ok.sum(); tot+=N
    # Wahrscheinlichkeit je Kreuzung = Anteil * (Fenster 2W / 2pi) ; 2 Kreuzungen je Umlauf
    frac=hits/tot  # je Kreuzung (tot = Stichproben beider Kreuzungen zusammen)
    return frac*(2*W/(2*np.pi))*2, hits

def kepler_pos(a,e,Mm):
    E=Mm.copy()
    for _ in range(12): E=E-(E-e*np.sin(E)-Mm)/(1-e*np.cos(E))
    return a*(np.cos(E)-e), a*np.sqrt(1-e*e)*np.sin(E)

def brute(a,e,inc,r_crit,nb=1500,norb=150,dt=0.004):
    """Brute-Force: nb Koerper mit zufaelligem omega, M0; Planet mit zufaelliger Phase; Zeitschritte dt, Zaehlung d<r_crit.
    Unabhaengig von der Kreuzungslogik."""
    om=rng.uniform(0,2*np.pi,nb); M0=rng.uniform(0,2*np.pi,nb); lam0=rng.uniform(0,2*np.pi,nb)
    n=a**-1.5; T=norb*2*np.pi/n; ns=int(T/dt)
    co,so=np.cos(om),np.sin(om); ci,si=np.cos(inc),np.sin(inc)
    Px=co;Py=so*ci;Pz=so*si;Qx=-so;Qy=co*ci;Qz=co*si
    hitcount=np.zeros(nb,int); inside=np.zeros(nb,bool)
    for k in range(ns):
        t=k*dt
        xp,yp=kepler_pos(a,e,M0+n*t)
        X=xp*Px+yp*Qx; Y=xp*Py+yp*Qy; Z=xp*Pz+yp*Qz
        lp=lam0+t
        d2=(X-np.cos(lp))**2+(Y-np.sin(lp))**2+Z**2
        now=d2<r_crit**2
        hitcount+= (now&~inside); inside=now
    return hitcount.sum()/(nb*norb), hitcount.sum()

if __name__=="__main__":
    out=[]
    print("== Test 1: analytische Formel gegen Monte-Carlo (Kreuzungslogik) und Brute-Force-Zeitschrittzaehlung ==")
    for (a,e,i_deg) in [(2.0,0.6,20.0),(1.5,0.45,10.0),(3.0,0.7,30.0)]:
        inc=np.radians(i_deg); r_crit=0.01
        P_an,U=opik_prev(a,e,inc,r_crit)
        P_mc,h=mc_crossing(a,e,inc,r_crit)
        print(f"a={a} e={e} i={i_deg}: U={U:.3f}  analytisch {P_an:.4e}  MC {P_mc:.4e} (Treffer {h})  Verhaeltnis MC/an={P_mc/P_an:.3f}")
        sys.stdout.flush()
    for (a,e,i_deg) in [(2.0,0.6,20.0),(1.5,0.45,10.0)]:
        inc=np.radians(i_deg); r_crit=0.02
        P_an,U=opik_prev(a,e,inc,r_crit)
        P_b,h=brute(a,e,inc,r_crit)
        print(f"BRUTE a={a} e={e} i={i_deg}: analytisch {P_an:.4e}  Zeitschritt {P_b:.4e} (Treffer {h}, +-{P_b/np.sqrt(max(h,1)):.1e})  Verh.={P_b/P_an:.3f}")
        sys.stdout.flush()
