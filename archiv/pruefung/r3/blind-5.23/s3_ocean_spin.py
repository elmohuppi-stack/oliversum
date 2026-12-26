# s3_ocean_spin.py - Meerwasser(t), Tiefe(t), Gleichgewichts-Tageslaenge, Relaxationszeit
import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
yr=3.156e7; Gyr=1e9; R=63.5e3; g0=9.81; A=4*np.pi*R**2; Mpl=5.9e18; rho=5530.
# ---- 1. Eigenperioden pruefen
print("Eigenperioden (nichtrotierend): global l=2: T=2piR/sqrt(6gh); Becken: T=2L/sqrt(gh), L=150..250 km")
print(" h[m]  global[h]  Becken150[h] Becken250[h]  eps=(2*Omega*R)^2/(g h) bei P=5h")
Om=2*np.pi/(5*3600)
for h in (30,100,300,1000,4000):
    c=np.sqrt(g0*h); print(" %5d  %6.2f   %6.2f  %6.2f   %6.2f"%(h,2*np.pi*R/np.sqrt(6*g0*h)/3600,2*150e3/c/3600,2*250e3/c/3600,(2*Om*R)**2/(g0*h)))
# Resonanztiefe: halber Sonnentag = Beckenperiode
print("\nResonanz Beckenmode: D=4L/sqrt(g h) -> h_res=(4L/D)^2/g ; global: h=(4 pi R/D)^2/(6g)")
for D in (4,5,6):
    print(" Tag %d h: h_res Becken L=150/200/250 km: %s m ; global: %.0f m"%(D,["%.0f"%((4*L/(D*3600))**2/g0) for L in (150e3,200e3,250e3)],(4*np.pi*R/(D*3600))**2/(6*g0)))
# ---- 2. Meeresentwicklung
def ocean(M0,alpha,L0,cw,s,Vw,tmax,feedback,direction=1,N=2001):
    A0=0.5*A; 
    def rhs(t,M):
        M=max(M[0],0.0)
        a=(M/M0)**alpha
        P=L0*((1-s)+s*a) if feedback else L0
        if M<=0: return [0.0]
        return [direction*(-cw*P+Vw)]
    ev=lambda t,M:M[0]-1e12; ev.terminal=True
    sol=solve_ivp(rhs,[0,tmax],[M0],events=ev,dense_output=True,rtol=1e-8,atol=1e8,max_step=tmax/200)
    return sol
rows=[]
print("\nMeer jetzt M0 (kg), Becken-Exponent alpha (Flaeche~M^alpha), Verlust L0 [kg O2/yr], cw [kg H2O/kg O2], Rueckfuhr Vw [kg/yr], Rueckkopplung (Photosynthese~Meeresflaeche, s=0,5)")
print("M0     alpha  L0     cw    Vw   fb | M(+1Gyr)/M0 | t_leer[Myr] | M(-1Gyr)/M0 (frueher) ")
for M0 in (1.5e15,5e15,1.06e16):
  for alpha in (0.3,0.6):
    for L0 in (1e7,1e8,3e8):
      for cw in (0.225,0.56):
        for Vw in (0,1e7):
          for fb in (False,True):
            f=ocean(M0,alpha,L0,cw,0.5,Vw,Gyr,fb,1)
            tdry=f.t_events[0][0]/1e6 if len(f.t_events[0]) else np.inf
            Mend=f.y[0,-1]/M0 if not len(f.t_events[0]) else 0.0
            b=ocean(M0,alpha,L0,cw,0.5,Vw,Gyr,fb,-1)
            Mpast=b.y[0,-1]/M0
            if (alpha==0.6 and M0==5e15) or (M0!=5e15 and alpha==0.3 and Vw==0 and cw==0.56) or fb==False and Vw==0 and alpha==0.3:
                print("%.1e %.1f  %.0e %.3f %.0e %d | %6.2f | %8s | %6.2f"%(M0,alpha,L0,cw,Vw,fb,Mend,"inf" if tdry==np.inf else "%.0f"%tdry,Mpast))
# ---- 3. Drehung
print("\n--- Drehung: Resonanzantwort Meer + konstante Luft-Beschleunigung")
Icm=0.35*Mpl*R**2   # Traegheitsmoment (Eisenreich ~0,3-0,4 MR^2)
rho_w=1000.
def spin_model(etaeq,Q,kappa,Lb,h0=200.,D0=5.0,margin=0.5,A_oc0=0.5*A):
    w0=lambda h:2*np.pi/(2*Lb/np.sqrt(g0*h))
    def Noc(Om,h,Aoc):
        s=2*Om; w=w0(h)
        im=w**2*(s*w/Q)/((w**2-s**2)**2+(s*w/Q)**2)  # Imag(zeta/eta_eq), Spitze=Q bei s=w
        return kappa*rho_w*g0*etaeq**2*Aoc*im
    Npeak0=kappa*rho_w*g0*etaeq**2*A_oc0*Q
    Na=margin*Npeak0
    return w0,Noc,Na,Npeak0
def Deq(h,Aoc,model):
    w0,Noc,Na,Np=model
    # stabile Flanke: sigma<w0 ; Om aus Noc=Na, Om<w0/2
    f=lambda Om:Noc(Om,h,Aoc)-Na
    Om_hi=w0(h)/2
    if Noc(Om_hi,h,Aoc)<Na: return np.nan,Om_hi
    Om=brentq(f,Om_hi*0.3,Om_hi)
    return 2*np.pi/Om/3600,Om
for (etaeq,lbl) in ((5e-3,'A: eta_eq=5 mm (Setzung)'),(0.35,'B: eta_eq=0,35 m (konsistent mit 2,96 ME + 25 d)')):
  for Q in (5,20):
    for margin in (0.5,):
        kappa=0.5; Lb=200e3
        mod=spin_model(etaeq,Q,kappa,Lb,margin=margin)
        w0,Noc,Na,Np=mod
        # Halbtag-Tageslaenge bei Resonanzspitze h0=200: bestimme h0 so, dass Deq=5 h
        h0=brentq(lambda h:(Deq(h,0.5*A,mod)[0]-5.0) if not np.isnan(Deq(h,0.5*A,mod)[0]) else 1e3,60,600)
        Dh,Om0=Deq(h0,0.5*A,mod)
        # Relaxationszeit: d(Na-Noc)/dOm
        dN=(Noc(Om0*1.001,h0,0.5*A)-Noc(Om0*0.999,h0,0.5*A))/(0.002*Om0)
        tau_rel=Icm/dN/yr
        tau_spin=Icm*Om0/Na/yr
        print("\n%s Q=%d kappa=0.5 margin=%.1f : Na=Npeak*%.1f=%.2e N m ; h0(5h)=%.0f m ; tau_rel=%.2e yr ; tau_spin(I Om/Na)=%.2e yr"%(lbl,Q,margin,margin,Na,h0,tau_rel,tau_spin))
        # Gleichgewichtstag gegen Tiefe (feste Flaeche) 
        print("   h[m]:  "+"  ".join("%5.0f"%h for h in (300,200,150,100,70,50,30,20,10)))
        print("   Deq[h]:"+"  ".join("%5.1f"%Deq(h,0.5*A,mod)[0] for h in (300,200,150,100,70,50,30,20,10)))
        # Zeitreihe aus Meeresmodell: M0=5e15, alpha=0.6, L0=1e8, cw=0.56, fb=True; mit Flaechenschrumpfung
        M0=5e15;alpha=0.6
        for dirn,lab in ((-1,'frueher'),(1,'spaeter')):
            f=ocean(M0,alpha,1e8,0.56,0.5,0,Gyr,True,dirn)
            out=[]
            for tt in (0,0.25,0.5,0.75,1.0):
                t=tt*Gyr
                if t>f.t[-1]: continue
                M=f.sol(t)[0]; a=(M/M0)**alpha; Aoc=0.5*A*a; h=h0*(M/M0)**(1-alpha)
                d=Deq(h,Aoc,mod)[0]
                out.append("t=%+.2f Gyr h=%.0f m A=%.2f D=%s"%(dirn*tt,h,a,"kein Gleichgew." if np.isnan(d) else "%.1f h"%d))
            print("   "+lab+": "+" | ".join(out))
