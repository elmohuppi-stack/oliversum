"""Eintrittsmodell (Q3): Einzelkoerper, Luftwiderstand, Ablation, Pancake-Zerbrechen (Chyba 1993 / Collins 2005 Stil)
in Grünhafens Xenon-Luft (10 bar, 58 kg/m3 am Boden). Ebene Atmosphaere (R=63,5 km >> H=2 km), konstanter Winkel, g=9,81."""
import numpy as np, sys, json
from scipy.integrate import solve_ivp
R_GAS=8.314; Mw=0.1303; g=9.81
P0=1.0e6; T0=312.0; Tt=220.0; ht=2250.0
GAM=(T0-Tt)/ht                   # K/m Troposphaere
EXPN=g*Mw/(R_GAS*GAM)
Pt=P0*(Tt/T0)**EXPN; Ht=R_GAS*Tt/(Mw*g)
RHO0=58.0                          # Setzung
corr=RHO0/(P0*Mw/(R_GAS*T0))       # Nichtidealitaet
def rho_air(h):
    h=np.maximum(h,0.0)
    if h<=ht:
        T=T0-GAM*h; P=P0*(T/T0)**EXPN
    else:
        T=Tt; P=Pt*np.exp(-(h-ht)/Ht)
    return corr*P*Mw/(R_GAS*T)

MAT={ # rho, Festigkeit (Pa) [Spanne], Q_abl (J/kg) , Quelle in Bericht
 'Karbonat':   dict(rho=2700,S=3e7,Q=3.0e6),
 'Wassereis':  dict(rho=917, S=1e6, Q=2.8e6),
 'CO2-Wassereis':dict(rho=1300,S=5e5,Q=2.0e6),
 'Komet porös':dict(rho=400, S=2e4, Q=2.5e6),
}
CD=1.0; CH=0.1; CAP=7.0; DISP=3.5   # Cd, Waermeuebertragung, Pancake-Begrenzung, Streuparameter (7/2)

def run(D,mat,v0,theta_deg=45.0,S=None,Q=None,rho=None,ch=CH,cap=CAP):
    m=MAT[mat]; rho_m=rho or m['rho']; S=S or m['S']; Q=Q or m['Q']
    th=np.radians(theta_deg); r0=D/2; m0=4/3*np.pi*r0**3*rho_m
    h0=40e3
    # Zustand: h, v, mass, r (Querschnittsradius), flag zerbrochen
    state=dict(broken=False,h_break=np.nan,qmax=0,h_qmax=np.nan)
    def rhs(t,y):
        h,v,mm,r=y
        ra=rho_air(h); A=np.pi*r*r
        dv=-CD*ra*A*v*v/(2*mm)+g*np.sin(th)
        dm=-ch*ra*A*v**3/(2*Q)
        dr=0.0
        if state['broken'] and r<cap*r0:
            dr=v*np.sqrt(DISP/2*ra/rho_m)*1.0
        return [-v*np.sin(th),dv,dm,dr]
    def ev_break(t,y):
        return rho_air(y[0])*y[1]**2-S if not state['broken'] else 1.0
    ev_break.terminal=False
    t=0; y=[h0,v0,m0,r0]
    ts=[];ys=[]
    # manuelle Integration mit kleinem Schritt (ds)
    h,v,mm,r=y; E_dep_h=[]; hist=[]
    dt_base=lambda v,r:min(0.002*max(r,0.01)/max(v,10.0)*5,0.02)
    while h>0 and mm>1e-6*m0 and v>30.0:
        ra=rho_air(h); q=ra*v*v
        if q>state['qmax']: state['qmax']=q; state['h_qmax']=h
        if (not state['broken']) and q>S:
            state['broken']=True; state['h_break']=h
        A_=np.pi*r*r
        t_h=H_loc(h)/(v*np.sin(th)+1e-9)
        t_d=2*mm/(CD*ra*A_*v+1e-30)
        t_a=2*Q*mm/(ch*ra*A_*v**3+1e-30)
        t_r=r/(v*np.sqrt(DISP/2*max(ra,1e-9)/rho_m)+1e-9) if state['broken'] else 1e9
        dt=0.02*min(t_h,t_d,t_a,t_r)
        k=rhs(0,[h,v,mm,r]); 
        # RK2
        y1=[h+0.5*dt*k[0],v+0.5*dt*k[1],max(mm+0.5*dt*k[2],1e-9),r+0.5*dt*k[3]]
        k2=rhs(0,y1)
        dm=k2[2]*dt
        hist.append((h,v,mm,-dm,0.5*(-dm)*v*v))
        h+=k2[0]*dt; v+=k2[1]*dt; mm=max(mm+dm,0); r+=k2[3]*dt
        if r<0: break
    hist=np.array(hist)
    out=dict(D=D,mat=mat,v0=v0,theta=theta_deg,m0=m0,h_break=state['h_break'],h_qmax=state['h_qmax'],q_max=state['qmax'])
    out['m_left_frac']=mm/m0                       # unabgetragener Rest (fest/Truemmer)
    out['m_abl_frac']=1-mm/m0                      # verdampft/zersetzt
    out['reached_ground']=bool(h<=0)
    out['h_stop']=max(h,0.0) if h>0 else 0.0       # Hoehe, in der der Rest auf <30 m/s abgebremst ist
    out['v_surf']=v if h<=0 else 0.0
    out['KE_surf_frac']=(0.5*mm*v*v)/(0.5*m0*v0*v0) if h<=0 else 0.0
    out['KE_surf_J']=(0.5*mm*v*v) if h<=0 else 0.0
    # Hoehe der Ablagerung: Massenmedian der abgetragenen Masse, 10/90 Perzentile; Rest (Boden) separat
    if len(hist)>10:
        dmcum=np.cumsum(hist[:,3]); tot=dmcum[-1]
        if tot>0:
            for p,name in [(0.1,'h10'),(0.5,'h50'),(0.9,'h90')]:
                idx=np.searchsorted(dmcum,p*tot); out[name]=hist[min(idx,len(hist)-1),0]
        # Energiedeposition: Hoehe des Maximums von dE/dh (Verlust kinetischer Energie)
        KE=0.5*hist[:,2]*hist[:,1]**2
        dKE=-np.gradient(KE,hist[:,0]*(-1)) # KE-Verlust pro Hoehe
        out['h_dEdh_max']=hist[np.argmax(np.abs(np.gradient(KE))/np.maximum(np.abs(np.gradient(hist[:,0])),1e-9)),0]
    return out

def H_loc(h):
    return 2000.0 if h<ht else Ht

if __name__=="__main__":
    rows=[]
    for v0,label in [(2300.,'Gürtel-Kreuzer v_ein=2,3 km/s'),(4300.,'Kurzperiodischer Komet v_ein=4,3 km/s'),(10000.,'Langperiodischer Komet v_ein=10 km/s')]:
        for mat in MAT:
            for D in [0.01,0.03,0.1,0.3,1,3,10,30,100]:
                try: o=run(D,mat,v0)
                except Exception as ex: o=dict(D=D,mat=mat,v0=v0,err=str(ex))
                o['label']=label; rows.append(o)
    json.dump(rows,open('out/entry_results.json','w'),default=float,indent=0)
    print("Atmosphaere: Gamma=%.1f K/km, Exp=%.2f, P_trop=%.2f bar, rho_trop=%.1f, H_iso=%.0f m, rho(10km)=%.2f, rho(20km)=%.3f, rho(50km)=%.2e"%(GAM*1e3,EXPN,Pt/1e5,rho_air(ht),Ht,rho_air(1e4),rho_air(2e4),rho_air(5e4)))
