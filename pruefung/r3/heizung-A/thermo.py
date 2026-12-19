"""1D global-mean thermosphere for a Xe-dominated atmosphere on a 63.5 km, g=9.81 planet.
Multi-species diffusive structure (eddy K + molecular diffusion through Xe), escape fluxes of light
species closed by Jeans at the exobase (flux conserved r^2), XUV heating (5 bands), conduction,
CO2 15um NLTE cooling (O, Xe, CO2 partners), O 63/147um cooling, optional H2O rotational cooling.
"""
import numpy as np
from scipy.linalg import solve_banded
k=1.380649e-23; amu=1.66054e-27; h=6.626e-34; c=2.998e8
R=63.5e3; GM=9.81*R**2
yr=3.156e7; Matm=5.2e15; CAPF=1e-6; RELAX=0.3
SP=['Xe','CO2','O2','O','H2O']
M=np.array([131.29,44.01,32.0,16.0,18.02])*amu
d_kin=np.array([4.05,3.3,3.46,2.9,2.65])*1e-10      # kinetic diameters (memory, +-15%)
sig_col=np.pi*d_kin**2                               # gas-kinetic collision xs for exobase
# conductivities k_i(T) W/m/K (memory: Xe 5.5e-3@300, CO2 1.66e-2@300, O2 2.63e-2@300, O 7.59e-4 T^0.69, H2O ~1.9e-2@373)
def kcond(i,T):
    return [5.5e-3*(T/300)**0.85, 1.66e-2*(T/300)**1.25, 2.63e-2*(T/300)**0.8, 7.59e-4*T**0.69, 1.9e-2*(T/373)**1.1][i]
# binary diffusion parameter b=nD of species i in Xe, hard sphere CE, T^0.75 scaling
def bpar(i,T):
    mu=M[i]*M[0]/(M[i]+M[0]); d=0.5*(d_kin[i]+d_kin[0])
    return 3/(8*d*d)*np.sqrt(k*300/(2*np.pi*mu))*(T/300)**0.75
# XUV bands: fraction of XUV flux, cross sections per species [Xe,CO2,O2,O,H2O] (m^2), memory, factor ~2
BANDS=[(0.15,[5e-22,1e-22,8e-23,4e-23,5e-23]),   # 0.1-10 nm
       (0.15,[2e-21,6e-22,6e-22,3e-22,4e-22]),   # 10-20 nm (Xe 4d giant resonance)
       (0.30,[4e-22,2e-21,2e-21,1e-21,1.5e-21]), # 20-50 nm (Xe 5p Cooper minimum)
       (0.25,[3e-21,2.5e-21,2.2e-21,1.2e-21,2e-21]), # 50-92 nm
       (0.15,[1e-21,1e-21,1e-21,0.0,1e-21])]     # 92-120 nm
hnu15=h*c*667e2; th15=hnu15/k; A15=1.35
hnu63=h*c/63.18e-6; hnu147=h*c/145.5e-6

def lower_atm(Ts=312., Tt=190., pb=1.0):
    """Surface 10 bar, dry Xe adiabat to Tt, isothermal above; return radius where p=pb."""
    cp=2.5*k/M[0]; r=R; p=1e6; T=Ts; dr=5.0
    while p>pb:
        g=GM/r**2
        T=max(Tt,T-g/cp*dr)
        p*=np.exp(-M[0]*g*dr/(k*T)); r+=dr
        if T<=Tt: # analytic isothermal
            lam=GM*M[0]/(k*Tt)
            return 1/(1/r-np.log(p/pb)/lam), r
    return r, r

def run(F, eta=0.2, x0=None, K=100., Tb=190., kO=3e-18, kXe=2e-21, kCO2=5e-21, kO2=5e-21,
        N0=1e21, Tup=200., N0O=3e21, dz=100., H=300e3, mu=0.5, Tt=190., Ts=312., T0=None,
        it_max=4000, Fx=0.0, ndep=1e18, wdep=1.0, hydro_lam=2.5, h2o_cool=True, PW300=3e-21, N0w=3e19, KW=1e-16, extra_esc_heat=True, quiet=True, oxy=None, anderson=0):
    if x0 is None: x0={'CO2':0.01,'O2':0.005,'O':0.01,'H2O':1e-7}
    xb=np.array([0.0]+[x0.get(s,0.0) for s in SP[1:]]); xb[0]=1-xb[1:].sum()
    pb=1.0
    rb,_=lower_atm(Ts,Tt,pb)
    r=rb+np.arange(0,H,dz); n=len(r); g=GM/r**2
    T=np.full(n,Tb) if T0 is None else np.interp(r,T0[0],T0[1])
    ntot_b=pb/(k*Tb)
    nsp=np.zeros((5,n)); Phi=np.zeros(5)
    ntot=ntot_b*np.exp(-np.cumsum(M[0]*g/(k*Tb))*dz)
    status='ok'
    hX=[]; hG=[]   # Anderson-Historie (anderson>0)
    for it in range(it_max):
        Tm=T
        # --- species structure (linear ODE per species, given ntot, mbar from previous) ---
        if True:
            for _ in range(1):
                mbar=(nsp*M[:,None]).sum(0)/np.maximum(nsp.sum(0),1e-300) if it>0 or _>0 else np.full(n,M[0])
                if not (it>0 or _>0): pass
                dlnT=np.gradient(np.log(Tm),dz)
                for i in range(5):
                    if xb[i]==0: nsp[i]=0; continue
                    Di=bpar(i,Tm)/ntot
                    A=(Di*M[i]+K*mbar)*g/(k*Tm)/(Di+K)+dlnT
                    if i==0: A=(Di*M[i]+K*mbar)*g/(k*Tm)/(Di+K)+dlnT
                    IA=np.concatenate([[0],np.cumsum(0.5*(A[1:]+A[:-1])*dz)])
                    yh=xb[i]*ntot_b*np.exp(-IA)
                    src=(rb/r)**2/(Di+K)*np.exp(IA)
                    ypart=np.exp(-IA)*np.concatenate([[0],np.cumsum(0.5*(src[1:]+src[:-1])*dz)])
                    nsp[i]=yh; Phi[i]=0
                    if i>0:
                        # exobase from current total
                        pass
                    nsp[i]=yh
                    globals()['_yp%d'%i]=ypart
                ntot=nsp.sum(0)
                # exobase
                colsig=np.cumsum((nsp*sig_col[:,None]).sum(0)[::-1])[::-1]*dz
                ie=int(np.argmax(colsig<1.0)); re=r[ie]; Te=T[ie]
                for i in range(1,5):
                    if xb[i]==0: continue
                    lam=GM*M[i]/(k*Te*re); v0=np.sqrt(2*k*Te/M[i])
                    w=v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)
                    yp=globals()['_yp%d'%i]
                    cc=(re/rb)**2*w
                    Phi[i]=cc*nsp[i][ie]/(1+cc*yp[ie])
                    nsp[i]=np.maximum(nsp[i]-Phi[i]*yp,1e-30*nsp[i])
                ntot=nsp.sum(0)
        # --- Sauerstoff aus lokalem Photolyse-Gleichgewicht (Option A, 15.12.2026; oxy=None: alt, fest) ---
        if oxy is not None:
            col=np.cumsum(nsp[2][::-1])[::-1]*dz                 # O2-Säule oberhalb jeder Höhe, m⁻²
            Jr=oxy['J0']*oxy['day']*np.exp(-oxy['sig']*col)       # Photolyserate, gedämpft durch O2 darüber
            k3=4.7e-39*(300.0/T)**2*oxy['rf']                     # m⁶/s, O+O+M, M = Hauptgas
            nO=np.sqrt(np.maximum(Jr*nsp[2],0.0)/(k3*ntot))       # n_O² = J·n_O2/(k3·n_M)
            nsp[3]=np.minimum(nO,2*xb[2]*ntot)                    # Deckel: Sauerstoffbilanz am Basis-Mischungsverhältnis (nicht lokal, O2 wird oben nicht nachgeliefert)
            ntot=nsp.sum(0)
        # --- heating ---
        Q=np.zeros(n)
        for fr,sg in BANDS:
            sg=np.array(sg)
            a=(nsp*sg[:,None]).sum(0)
            tau=np.cumsum(a[::-1])[::-1]*dz
            Q+=eta*F/4*fr*a/mu*np.exp(-tau/mu)
        if Fx>0:
            j=int(np.argmin(np.abs(np.log(ntot/ndep)))); Hs=k*T[j]/(M[0]*g[j])*wdep
            w=np.exp(-0.5*((r-r[j])/Hs)**2); w/=w.sum()*dz
            Q=Q+Fx*w
        # --- cooling ---
        Nc_above=np.cumsum(nsp[1][::-1])[::-1]*dz
        C=kO*nsp[3]+kXe*nsp[0]+kCO2*nsp[1]+kO2*nsp[2]
        pref=nsp[1]*hnu15*2*A15*C/(C+A15)/(1+Nc_above/N0)
        L=pref*(np.exp(-th15/T)-np.exp(-th15/Tup)); dL=pref*np.exp(-th15/T)*th15/T**2
        NO_above=np.cumsum(nsp[3][::-1])[::-1]*dz
        Z=5+3*np.exp(-227.7/T)+np.exp(-325.9/T)
        eO=1/(1+NO_above/N0O)
        LO=nsp[3]*eO*(3*8.91e-5*hnu63*np.exp(-227.7/T)+1.75e-5*hnu147*np.exp(-325.9/T))/Z
        dLO=nsp[3]*eO*(3*8.91e-5*hnu63*np.exp(-227.7/T)*227.7/T**2+1.75e-5*hnu147*np.exp(-325.9/T)*325.9/T**2)/Z
        L=L+LO; dL=dL+dLO
        if h2o_cool and xb[4]>0:
            # H2O pure rotational: optically thin LTE total band emission per molecule ~ 3e-22*(T/300)^? W (memory-based fit: thin rotational cooling ~1e-22..5e-22 W/molecule at 200-300K)
            Nw=np.cumsum(nsp[4][::-1])[::-1]*dz
            Cw=KW*ntot; Aw=3.0
            Bw=lambda TT: 1/(np.exp(288./TT)-1)
            pw=nsp[4]*PW300/Bw(300.)*Cw/(Cw+Aw)/(1+Nw/N0w)
            Lw=pw*(Bw(T)-Bw(Tup)); dLw=pw*Bw(T)**2*np.exp(288./T)*288./T**2
            L=L+Lw; dL=dL+dLw
        # escape energy sink: flux * (GM m/re) taken in exobase layer region
        if extra_esc_heat=='local':
            Lesc=sum(Phi[i]*(rb/r)**2*M[i]*g for i in range(1,5))
        elif extra_esc_heat:
            Pesc=sum(Phi[i]*(rb/re)**2*(GM*M[i]/re+2*k*Te) for i in range(1,5))  # W per m2 at re
            Lesc=np.zeros(n); j0=max(ie-20,1); Lesc[j0:ie+1]=Pesc/((ie+1-j0)*dz)
        else: Lesc=0
        # --- conduction ---
        kk=sum(nsp[i]/ntot*kcond(i,T) for i in range(5))
        rh=0.5*(r[1:]+r[:-1]); kh=0.5*(kk[1:]+kk[:-1]); G_=kh*rh**2/dz
        vol=r**2*dz
        D=np.r_[G_,0]+np.r_[0,G_]; cap=CAPF*D+vol*1e-12
        ab=np.zeros((3,n)); ab[1]=cap+D+vol*dL; ab[0,1:]=-G_; ab[2,:-1]=-G_
        rhs=cap*T+vol*(Q-L-Lesc+dL*T)
        ab[1,0]=1; ab[0,1]=0; rhs[0]=Tb
        Tn=np.clip(solve_banded((1,1),ab,rhs),50,2e4)
        ch=np.max(np.abs(Tn-T)/T)
        if anderson>0:
            # Anderson-Beschleunigung der Fixpunktiteration T = Φ(T) (Typ II, Mischung RELAX).
            # Hilft gegen Oszillationen; bei harter O-Kappe ohne stetigen Fixpunkt kann sie nicht helfen.
            hX.append(T.copy()); hG.append(Tn-T)
            if len(hX)>anderson+1: hX.pop(0); hG.pop(0)
            if len(hX)==1:
                T=T+RELAX*(Tn-T)
            else:
                dG=np.array([hG[i+1]-hG[i] for i in range(len(hG)-1)]).T
                dX=np.array([hX[i+1]-hX[i] for i in range(len(hX)-1)]).T
                gam=np.linalg.lstsq(dG,-hG[-1],rcond=None)[0]
                T=T+RELAX*hG[-1]+(dX+RELAX*dG)@gam
            T=np.clip(T,50,2e4)
        else:
            T=(1-RELAX)*T+RELAX*Tn
        ix=int(np.argmax(nsp[0]<0.5*ntot)) if np.any(nsp[0]<0.5*ntot) else n-1
        lamXe=GM*M[0]/(k*T[ix]*r[ix])
        if lamXe<hydro_lam or T.max()>1.5e4: status='hydro'; break
        if ch<1e-6 and it>40: break
    if status!='hydro' and ch>1e-4: status='noconv'
    # Xe Jeans at exobase
    lam=GM*M[0]/(k*Te*re); v0=np.sqrt(2*k*Te/M[0])
    phiXe=nsp[0][ie]*v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)
    QXe=phiXe*4*np.pi*re**2*M[0]
    esc={SP[i]:Phi[i]*4*np.pi*rb**2*M[i] for i in range(1,5)}
    # homopause (Xe vs CO2 D=K)
    Dc=bpar(1,T)/ntot; ih=int(np.argmax(Dc>K))
    # absorption peak
    ipk=int(np.argmax(Q))
    return dict(lamXe_top=lamXe,rXe_top=r[ix],status=status,Texo=Te,rexo=re,lam=lam,QXe=QXe,esc=esc,T=T,r=r,n=nsp,rb=rb,ie=ie,
                rhom=r[ih],phom=ntot[ih]*k*T[ih],rpk=r[ipk],Tmax=T.max(),xexo={SP[i]:nsp[i][ie]/ntot[ie] for i in range(5)},
                Qint=(Q*r**2).sum()*dz/rb**2, its=it, ch=ch)

def budget(tlife_yr): return 0.1*Matm/(tlife_yr*yr)
if __name__=="__main__":
    print("rb for pb=1 Pa:",lower_atm()[0]/1e3,"km; budget 300 Myr",budget(3e8),"kg/s")
    for F in [0.001,0.004,0.01,0.03,0.1,0.2]:
        d=run(F)
        print(f"F={F}: {d['status']} Texo={d['Texo']:.0f} rexo={d['rexo']/1e3:.0f} lamXe={d['lam']:.1f} QXe={d['QXe']:.2e} kg/s x{d['QXe']/budget(3e8):.1e} | esc "+" ".join(f"{s}={v:.2g}" for s,v in d['esc'].items())+f" | rhom={d['rhom']/1e3:.0f}km phom={d['phom']:.1e} rpk={d['rpk']/1e3:.0f} xexo="+" ".join(f"{s}:{v:.2g}" for s,v in d['xexo'].items())+f" its={d['its']}")

def cont(F, nstep=25, F0=1e-5, **kw):
    T0=None; last=None
    for Fi in np.geomspace(F0,F,nstep):
        d=run(Fi,T0=T0,**kw)
        if d['status']=='hydro':
            d['F_hydro']=Fi; d['last']=last; return d
        T0=(d['r'],d['T']); last=d
    return d
