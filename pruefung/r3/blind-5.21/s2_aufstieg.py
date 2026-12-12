# Aufstieg Gruenhafen -> niedrige Bahn (Apoapsis 100 km, dann Kreisen), 2D-Punktmasse, Planetendrehung beruecksichtigt (Aequator, Tag 5 h)
import numpy as np, sys
from s1_luft import make, Mx, Rg
R=63.5e3; mu=9.81*R**2; g0=9.80665
OMEGA=2*np.pi/(5*3600)
# --- Duese: gamma=1.2, Kammerdruck pc; Schubkoeffizient nach idealer Duesentheorie
gam=1.2
def pe_over_pc(eps):
    from scipy.optimize import brentq
    def area(pr):
        M=np.sqrt(2/(gam-1)*(pr**(-(gam-1)/gam)-1))
        return (1/M)*((2/(gam+1))*(1+(gam-1)/2*M**2))**((gam+1)/(2*(gam-1)))-eps
    return brentq(area,1e-7,0.5)
def CF(eps,pc,pa):
    pr=pe_over_pc(eps)
    mom=np.sqrt(2*gam**2/(gam-1)*(2/(gam+1))**((gam+1)/(gam-1))*(1-pr**((gam-1)/gam)))
    return mom+(pr-pa/pc)*eps, pr*pc
def CF_sep(eps,pc,pa):
    # Strahlabloesung (Summerfield-Kriterium grob): ab p_e < 0.35 p_a wirkt die Duese wie eine kuerzere
    cf,pe=CF(eps,pc,pa)
    if pe<0.35*pa:
        lo,hi=1.0001,eps
        for _ in range(50):
            m=0.5*(lo+hi); _,pm=CF(m,pc,pa)
            if pm<0.35*pa: hi=m
            else: lo=m
        cf2,_=CF(lo,pc,pa); return max(cf,cf2)
    return cf
_cache={}
def CFtab(eps,pc,pa):
    key=(eps,pc)
    if key not in _cache:
        pg=np.concatenate([[0],np.logspace(-1,7.1,300)])
        _cache[key]=(pg,np.array([CF_sep(eps,pc,x) for x in pg]))
    pg,cg=_cache[key]; return np.interp(pa,pg,cg)
def Cd_of_M(M):
    # schlanke Rakete: unterschall 0.30, Schallanstieg bis 0.75 bei M 1.1, dann Abfall auf 0.45
    if M<0.8: return 0.30
    if M<1.1: return 0.30+0.45*(M-0.8)/0.3
    if M<2.0: return 0.75-0.25*(M-1.1)/0.9
    return 0.50-0.05*min(1,(M-2)/3)
atm=make(); atmB=make(lapse_frac=0.5,Tstrat=240.)
def air(z,A):
    zz,T,p,rho=A
    i=min(int(max(z,0)/10),len(zz)-1)
    return T[i],p[i],rho[i]
def sim(m0,TW,h_end,expo,z0=0.,Isp_vac=330.,pc=100e5,eps=6.,rho_bulk=800.,A=atm,target=100e3,verbose=False,dt=0.05):
    D=(m0/(rho_bulk*2*np.pi))**(1/3); Aref=np.pi*D**2/4
    cfv,_=CF(eps,pc,0.)
    _,p_start,_=air(z0,A)
    # Schub so gewaehlt, dass T/W am Start (bei Startdruck, lokale g) = TW
    gst=mu/(R+z0)**2
    cfst=CF_sep(eps,pc,p_start)
    Fvac=TW*m0*gst*cfv/cfst
    mdot=Fvac/(Isp_vac*g0); At=Fvac/(cfv*pc)
    # Zustand: Inertialsystem, Start auf Aequator mit Mitdrehung (Ballon treibt mit Luft = Mitdrehung)
    r=R+z0; x,y=0.,r; vx,vy=OMEGA*r,0.
    m=m0; t=0; dv_ideal=0; L_drag=0; L_grav=0; L_p=0
    maxq=0; maxqM=0; burning=True
    while True:
        r=np.hypot(x,y); z=r-R
        if z<z0-50: return None
        ur=np.array([x,y])/r; ut=np.array([ur[1],-ur[0]])  # Richtung Osten (vx positiv am Start)
        if np.dot(ut,[1,0])<0 and t==0: ut=-ut
        ut=np.array([y,-x])/r
        T,p,rho=air(z,A)
        # Relativgeschwindigkeit zur mitrotierenden Luft
        vair=np.array([OMEGA*y*1,-OMEGA*x*1])*1  # Mitdrehung: v = Omega x r (im Uhrzeigersinn wie ut)
        vrel=np.array([vx,vy])-vair; vr=np.linalg.norm(vrel)
        a_s=np.sqrt(5/3*Rg*T/Mx); Mach=vr/a_s
        q=0.5*rho*vr**2
        Dg=q*Cd_of_M(Mach)*Aref
        if vr>0: aD=-Dg/m*vrel/vr
        else: aD=np.zeros(2)
        # Lenkung: Steigwinkel gegen Lokalhorizont als Funktion der Hoehe
        frac=min(1.,max(0.,(z-z0)/h_end))
        th=np.radians(90*(1-frac**expo))
        th=max(th,np.radians(0))
        F=0; aT=np.zeros(2)
        if burning:
            cf=CFtab(eps,pc,p); F=cf*pc*At
            aT=F/m*(np.sin(th)*ur+np.cos(th)*ut)
            dm=mdot*dt
        gv=-mu/r**2*ur
        a=aT+aD+gv
        vx+=a[0]*dt; vy+=a[1]*dt; x+=vx*dt; y+=vy*dt
        if burning:
            m-=dm; dv_ideal+=Fvac/m*dt
            L_drag+=Dg/m*dt; L_p+=(Fvac-F)/m*dt
            vv=np.array([vx,vy]); L_grav+=mu/r**2*np.dot(vv,ur)/np.linalg.norm(vv)*dt
            if q>maxq: maxq=q; maxqM=Mach
            # Apoapsis
            v2=vx*vx+vy*vy; E=v2/2-mu/r; h=x*vy-y*vx
            if E<0:
                aa=-mu/(2*E); e=np.sqrt(max(0,1+2*E*h*h/mu**2)); ra=aa*(1+e)
                if ra-R>=target: burning=False; t_burn=t; zb_=z
        t+=dt
        if not burning and np.dot([vx,vy],[x,y])<=0:
            # Apoapsis erreicht (Freiflug MIT Luftwiderstand integriert); Kosten bis Kreisbahn 100 km (Hohmann-artig)
            r=np.hypot(x,y); v=np.hypot(vx,vy); z=r-R
            if z<30e3: return None
            rt=R+target
            if r<rt:
                at=(r+rt)/2; dv1=np.sqrt(mu*(2/r-1/at))-v; dv2=np.sqrt(mu/rt)-np.sqrt(mu*(2/rt-1/at))
            else:
                dv1=np.sqrt(mu/r)-v; dv2=0
            dvc=max(dv1,0)+dv2
            return dict(D=D,dv=dv_ideal+dvc,asc=dv_ideal,circ=dvc,drag=L_drag,grav=L_grav,press=L_p,
                        maxq=maxq,maxqM=maxqM,tburn=t_burn,mf=m/m0,zb=zb_,zap=z)
        if t>3000: return None
def ideal(z0=0.,target=100e3):
    r1=R+z0; r2=R+target; vrot=OMEGA*r1
    vp=np.sqrt(2*mu*r2/(r1*(r1+r2))); va=vp*r1/r2
    return vp-vrot+np.sqrt(mu/r2)-va
def best(m0,z0=0.,A=atm,**kw):
    res=None
    for TW in (1.2,1.4,1.7,2.0,2.5,3.5):
        for h_end in (5e3,10e3,20e3,35e3,50e3,80e3):
            for expo in (0.3,0.5,0.8,1.2):
                try:
                    with np.errstate(all='ignore'): s=sim(m0,TW,h_end,expo,z0=z0,A=A,dt=0.1,**kw)
                except (OverflowError,ValueError): s=None
                if s and (res is None or s['dv']<res[0]['dv']): res=(s,TW,h_end,expo)
    return res
if __name__=="__main__":
    print("Duese pc=100 bar, gamma 1.2:")
    for eps in (2,3,4,6,10,20,40):
        cfv,pe=CF(eps,100e5,0)
        print(f"  eps={eps:3d} pe={pe/1e5:6.2f} bar  CF_vak={cfv:.3f}  CF(10bar)={CF_sep(eps,100e5,10e5):.3f}  Anteil={CF_sep(eps,100e5,10e5)/cfv:.2f}")
    for pc in (50e5,200e5):
        for eps in (3,6,10):
            cfv,_=CF(eps,pc,0); print(f"  pc={pc/1e5:.0f} eps={eps}: Schubanteil bei 10 bar={CF_sep(eps,pc,10e5)/cfv:.2f}")
    print(f"\nIdeal (ohne Verluste, Hohmann vom Boden, Drehung 5h): {ideal():.0f} m/s; Kreisbahn 100 km v={np.sqrt(mu/(R+100e3)):.0f} m/s")
    for z0 in (4e3,8e3,12e3): print(f"Ideal ab {z0/1e3:.0f} km: {ideal(z0):.0f} m/s")
    mode=sys.argv[1] if len(sys.argv)>1 else "A"
    A=atm if mode=="A" else atmB
    for eps in ((4,10) if mode=='A' else (4,)):
      print(f"\n=== Luftmodell {mode}, Duese eps={eps}, pc=100 bar, Isp_vak 330 s ===")
      for z0 in (0.,4e3,8e3,12e3):
        for m0 in (300.,2000.,10000.):
            r=best(m0,z0=z0,A=A,eps=eps)
            if r is None: print(z0,m0,"kein Erfolg"); continue
            s,TW,he,ex=r
            print(flush=True,end='');print(f"z0={z0/1e3:4.0f} km m0={m0:6.0f} kg D={s['D']:.2f} m | dv={s['dv']:5.0f} (Aufstieg {s['asc']:.0f}+Kreisen {s['circ']:.0f}) "
                  f"Verl.: Wid {s['drag']:4.0f} Schw {s['grav']:4.0f} Druck {s['press']:4.0f} | max q={s['maxq']/1e3:6.1f} kPa bei M {s['maxqM']:.2f} | T/W={TW} h_end={he/1e3:.0f} km p={ex} tB={s['tburn']:.0f}s")
