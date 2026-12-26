import numpy as np
g=9.81; H=2001.; rho0=51.; Tgas=310.; vs=181.
mats={ # rho, strength0 [Pa] at 1 m, Weibull exp, Habl [J/kg] (heat to melt/vaporise skin), kappa m2/s
 "Stein":(3000,5e6,0.25,3e6,1e-6),
 "Eisen":(7800,1e8,0.0,1.0e6,1e-5),
 "Eis(fest)":(920,1e6,0.25,3.4e6,1.2e-6),
 "Kometeneis(por.)":(500,5e4,0.25,3.4e6,3e-7)}
def run(mat,r0,v0=1400.,ang=45.,Cd=1.0,Ch=0.03,breakup=True):
    rho_m,s0,wb,Habl,kap=mats[mat]; sig=s0*max(r0,1e-3)**(-wb)
    z=60e3; v=v0; r=r0; m=4/3*np.pi*r0**3*rho_m; s=np.sin(np.radians(ang))
    t=0;E=0;qmax=0;pmax=0;zb=None;t_hot=0;dt=1e-4;rmax=6*r0;broke=False
    while z>0 and v>30.:
        rho=rho0*np.exp(-z/H); A=np.pi*r*r
        dyn=rho*v*v; pmax=max(pmax,dyn)
        if breakup and not broke and dyn>sig: broke=True; zb=z
        if broke and r<rmax:
            r=min(rmax,r+v*np.sqrt(3.5*rho/rho_m)*dt)
            A=np.pi*r*r
        a=-0.5*Cd*rho*A*v*v/m + g*s*0  # gravity along path small
        q=0.5*Ch*rho*v**3
        if q>1e6: t_hot+=dt
        qmax=max(qmax,q); E+=q*dt
        v+=a*dt; z-=v*s*dt; t+=dt
        dt=(H/100)/max(v*s,1.0)
        if t>600: break
    # nose energy per area -> ablation depth if all into skin
    vt=np.sqrt(4/3*(2*r0)*rho_m*g/(Cd*rho0)); v=max(v,vt)  # am Boden mind. Endgeschwindigkeit (v<30 m/s abgebrochen)
    abl=E/(rho_m*Habl)
    skin=np.sqrt(kap*max(t_hot,1e-3))
    return dict(v_end=v,zb=zb,qmax=qmax,E=E,abl_mm=abl*1e3,skin_mm=skin*1e3,t_hot=t_hot,pmax=pmax,t=t)
print("Eintritt 1,4 km/s, 45 Grad, Xe 10 bar (isotherm H=2 km), Ch=0.03 (Spanne 0.01-0.1 -> E,abl linear)")
print(f"{'Stoff':18s}{'D':>8s}{'v_Boden m/s':>12s}{'Zerbr.[km]':>11s}{'q_max MW/m2':>12s}{'E MJ/m2':>9s}{'abl mm':>8s}{'Haut mm':>8s}{'pmax MPa':>9s}")
for mat in mats:
    for D in [0.01,0.1,1,3,10,30,100,300,1000]:
        o=run(mat,D/2)
        zb="-" if o['zb'] is None else f"{o['zb']/1e3:.1f}"
        print(f"{mat:18s}{D:8.2f}{o['v_end']:12.1f}{zb:>11s}{o['qmax']/1e6:12.1f}{o['E']/1e6:9.2f}{o['abl_mm']:8.2f}{o['skin_mm']:8.2f}{o['pmax']/1e6:9.2f}")
# analytic: D at which v_end=0.5 v0 / 0.1 v0 (vertical column S=P/g, no breakup), Cd=1
S=1e6/g
print("\nAnalytik ohne Zerbrechen: v_end/v0=exp(-Cd*S/(sin*(8/3)*r*rho_m)... (Kugel)")
for mat,(rm,*_) in mats.items():
    for f in [0.5,0.1]:
        for ang in [90,45]:
            r=S/(np.sin(np.radians(ang))*(8/3)*rm*(-np.log(f))/2*2/2) if False else S/(np.sin(np.radians(ang))*(4/3)*rm*(-np.log(f)))
            print(f"{mat:18s} v_end={f:.1f} v0 ab D>{2*r:8.1f} m (Einfall {ang} Grad)")
# terminal velocities at ground
for D in [0.01,0.1,1,10]:
    print("terminal v m/s D=",D,{k:round(np.sqrt(4/3*D*mats[k][0]*g/(1.0*rho0)),1) for k in mats})
# stagnation gas temperature
cp=158.3; print("T_stag K at 1.4 km/s",310+1400**2/2/cp,"post-shock T (strong shock) K",310*0.3125*(1400/vs)**2)
