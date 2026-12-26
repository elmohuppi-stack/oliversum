# 1D-Thermosphaere: Diffusion+Wirbel, Photochemie, Energiebilanz, Jeans-Flucht; Xe als Hintergrund/Rest
import numpy as np
from scipy.linalg import solve_banded
from scipy.integrate import quad
h,cl,k,amu=6.626e-34,2.998e8,1.381e-23,1.6605e-27
g=9.807; eV=1.602e-19
M={'O2':32*amu,'O':16*amu,'CO2':44*amu,'CO':28*amu,'Xe':131.29*amu}
SP=['O2','O','CO2','CO']
# binaere Diffusion b=D*n bei 300 K [1/m/s], ~T^0.75
B300={('O','Xe'):4.1e20,('O2','Xe'):2.8e20,('CO2','Xe'):2.2e20,('CO','Xe'):2.8e20,
      ('O','O2'):7e20,('O','CO2'):6e20,('O','CO'):7e20,('O2','CO2'):4e20,('O2','CO'):5e20,('CO','CO2'):4e20}
def b(i,j,T): return B300.get((i,j),B300.get((j,i)))*(T/300)**0.75
dil=(1.57e7/2.41e9)**2
def planck(lnm,T):
    l=lnm*1e-9; x=h*cl/(l*k*T)
    return 2*np.pi*h*cl*cl/l**5*np.exp(-x)/(-np.expm1(-x))*1e-9
# Baender: (lo,hi,sigO2,sigCO2) in m2
BANDS=[(60,145,8e-22,6e-23),(145,155,1.2e-21,7e-23),(155,165,5e-22,4e-23),(165,175,1e-22,1e-23),(175,185,3e-24,2.5e-24),(185,200,3e-25,2e-25)]
FL=[];EN=[]
for lo,hi,a,c in BANDS:
    N=quad(lambda l:planck(l,4500)*l*1e-9/(h*cl),lo,hi)[0]*dil
    E=quad(lambda l:planck(l,4500),lo,hi)[0]*dil
    if hi==145:  # Setzungs-Obergrenze 5e-4 W/m2
        N*=5e-4/E; E=5e-4
    FL.append(N);EN.append(E/N)

def run(R=63710.,uv=1.0,K=10.,xco2=0.003,xo2=0.01,kO=1.5e-18,kXe=1e-22,co2cool=True,Fw=0.0,nw=5e17,
        eddyheat=False,sig_x=3e-19,bfac=1.0,condfac=1.0,uvfac_low=1.0,nsteps=1500,N=500,rmax=10.0,verbose=False,sigfac=1.0,trace=0,dtmax=3e8):
    GM=g*R*R
    # untere Atmosphaere: 10 bar, 312->220 K in 1.8 km, darueber 220 K bis n=n0m
    n0m=1e22
    z=0.; lnp=np.log(10e5); dz=20.
    while True:
        T=max(220.,312-92*z/1800.)
        if np.exp(lnp)/(k*T)<=n0m: break
        lnp-=M['Xe']*g*(R/(R+z))**2/(k*T)*dz; z+=dz
        if z>20*R: raise ValueError("unten ungebunden")
    r0=R+z
    xi_max=(1/r0)*(1-r0/(rmax*R+r0))
    xi=np.linspace(0,xi_max,N); r=1/(1/r0-xi)
    rf=0.5*(r[1:]+r[:-1]); dr=np.diff(r)
    V=np.zeros(N); edges=np.concatenate([[r[0]],rf,[r[-1]]]); V=(edges[1:]**3-edges[:-1]**3)/3
    T=np.full(N,220.)
    X={'O2':np.full(N,xo2),'O':np.full(N,1e-8),'CO2':np.full(N,xco2),'CO':np.full(N,1e-8)}
    xXe=1-xo2-xco2+0*r
    n=np.full(N,n0m); jx=N-1
    FX={s:np.zeros(N-1) for s in SP}
    dt=1e2; hist=[]
    def Bern(z):
        z=np.clip(z,-500,500)
        return np.where(np.abs(z)<1e-8,1-z/2,z/np.where(np.abs(z)<1e-8,1,np.expm1(z)))
    for it in range(nsteps):
        # Dichte: hydrostatisch
        xs=xXe+sum(X[s] for s in SP)
        mbar=(xXe*M['Xe']+sum(X[s]*M[s] for s in SP))/xs
        Hinv=mbar*GM/(k*T)
        lnp=np.log(n0m*k*220)-np.concatenate([[0],np.cumsum(0.5*(Hinv[1:]+Hinv[:-1])*np.diff(xi))])
        nnew=np.exp(np.maximum(lnp,-200))/(k*T)
        n=nnew
        H=k*T*r**2/(mbar*GM)
        ex=np.where(n*sig_x*H<1.0)[0]
        jx=int(max(ex[0],5)) if len(ex) else N-1
        J=slice(0,jx+1); m=jx+1
        nn=n[J]; TT=T[J]; rr=r[J]; vol=V[J].copy()
        vol[-1]=(rr[-1]**3-rf[jx-1]**3)/3
        d=dr[:jx]; A=rf[:jx]**2
        # Photonen
        Ncol={}
        for s in ('O2','CO2'):
            nd=n[J]*X[s][J]
            seg=0.5*(nd[1:]+nd[:-1])*d
            top=nd[-1]*H[jx]
            Ncol[s]=np.concatenate([np.cumsum(seg[::-1])[::-1],[0]])+top
        Jr={'O2':0,'CO2':0}; Q=np.zeros(m)
        for (lo,hi,a,c),F,E in zip(BANDS,FL,EN):
            a*=sigfac;c*=sigfac
            tau=2*(a*Ncol['O2']+c*Ncol['CO2'])
            f=uv*F/4*np.exp(-tau)   # Kugelmittel: F/4, Schraege 2
            jo=a*f; jc=c*f
            Jr['O2']=Jr['O2']+jo; Jr['CO2']=Jr['CO2']+jc
            Q+=nn*X['O2'][J]*jo*max(E-5.12*eV,0)+nn*X['CO2'][J]*jc*max(E-5.45*eV,0)
        k3=3e-45*(300/TT)**2
        nO=nn*X['O'][J]
        Rrec=k3*nO*nO*nn   # O-Atome verbraucht/2 = O2 gebildet
        Q+=Rrec*5.12*eV
        # Spezies
        Tf=0.5*(TT[1:]+TT[:-1]); nf=np.sqrt(nn[1:]*nn[:-1])
        mbf=0.5*(mbar[J][1:]+mbar[J][:-1]); gf=GM/rf[:jx]**2
        chg=0
        Xf={s:0.5*(X[s][J][1:]+X[s][J][:-1]) for s in SP}; Xf['Xe']=0.5*(xXe[J][1:]+xXe[J][:-1])
        for s in SP:
            den=0
            for o in SP+['Xe']:
                if o!=s: den=den+np.maximum(Xf[o],0)/(b(s,o,Tf)*bfac)
            tot=sum(Xf[o] for o in SP+['Xe'] if o!=s)
            D=np.maximum(tot,1e-3)/(np.maximum(den,1e-40))/nf
            E=D+K
            w=-D*(M[s]-mbf)*gf/(k*Tf)
            Pe=w*d/E
            cp=nf*E/d*Bern(-Pe)*A; cm=nf*E/d*Bern(Pe)*A   # F*A = cp*x_j - cm*x_{j+1}
            x=X[s][J]
            lam=M[s]*GM/(k*TT[-1]*rr[-1])
            vj=np.sqrt(2*k*TT[-1]/M[s])/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)
            top=nn[-1]*vj*rr[-1]**2
            P=np.zeros(m); L=np.zeros(m)  # L: Frequenz bezogen auf x
            if s=='O2':
                P=Rrec*1.0; L=Jr['O2']*nn
            elif s=='O':
                P=2*Jr['O2']*nn*X['O2'][J]+Jr['CO2']*nn*X['CO2'][J]; L=2*k3*nO*nn*nn
            elif s=='CO2':
                L=Jr['CO2']*nn
            else:
                P=Jr['CO2']*nn*X['CO2'][J]
            C=nn*vol/dt
            diag=C+L*vol; up=np.zeros(m); lo=np.zeros(m); rhs=C*x+P*vol
            diag[:-1]+=cp; up[1:]=-cm
            diag[1:]+=cm; lo[:-1]=-cp
            diag[-1]+=top
            diag[0]=1; up[1]=0; rhs[0]={'O2':xo2,'CO2':xco2,'O':0,'CO':0}[s]
            ab=np.vstack([up,diag,lo])
            xn=np.clip(solve_banded((1,1),ab,rhs),0,1)
            chg=max(chg,np.max(np.abs(xn-x)))
            X[s][J]=0.5*x+0.5*xn
            FX[s]=np.zeros(N-1); FX[s][:jx]=(cp*X[s][J][:-1]-cm*X[s][J][1:])
        # Summe begrenzen
        tot=sum(X[s] for s in SP)
        over=np.maximum(tot,1.0)
        for s in SP: X[s]=X[s]/over
        # Xe: Stefan-Maxwell mit Mitschlepp durch die anderen Gase
        xs=np.clip(1-sum(X[s] for s in SP),0,1)
        lnx=np.zeros(m); lnx[0]=np.log(1-xo2-xco2)
        for j in range(jx):
            Tm=Tf[j]; xj=np.exp(min(lnx[j],0))
            num=0; drag=0
            for s in SP:
                fl=FX[s][j]/A[j]
                num+=0.5*(X[s][j]+X[s][j+1])/(b(s,'Xe',Tm)*bfac); 
                drag+=fl/(b(s,'Xe',Tm)*bfac)
            D=max(1-xj,1e-3)/max(num,1e-40)/nf[j]
            mo=sum(0.5*(X[s][j]+X[s][j+1])*M[s] for s in SP); xl=max(sum(0.5*(X[s][j]+X[s][j+1]) for s in SP),1e-12)
            mb=xj*M['Xe']+(1-xj)*mo/xl
            dl=(-D*(M['Xe']-mb)*gf[j]/(k*Tm)+D*drag)/(D+K)
            lnx[j+1]=min(lnx[j]+dl*d[j],0)
        xXe=xs.copy()
        xx=np.exp(lnx)
        # Rest-Summe und Integral: wo Xe Spurengas ist, gilt das Integral
        xXe[J]=np.where(xs[J]<0.3,np.maximum(xx,xs[J]*0),xs[J])
        xXe[J]=np.maximum(xXe[J],1e-30)
        # Energie
        kc={'Xe':5.5e-3*(T/300)**0.8,'O':75.9e-5*T**0.69,'O2':36e-5*T**0.69,'CO2':0.0166*(T/300)**1.3,'CO':0.025*(T/300)**0.7}
        xs2=xXe+sum(X[s] for s in SP)
        kap=condfac*(xXe*kc['Xe']+sum(X[s]*kc[s] for s in SP))/xs2
        kapf=0.5*(kap[J][1:]+kap[J][:-1])
        rhoc=(mbf*nf)*np.zeros(jx)
        cpm=(2.5*k*nf)
        ked=cpm*K if eddyheat else 0*cpm
        adi=mbf*gf/(2.5*k)  # g/cp
        def cool(Tc):
            q=np.zeros(m)
            if co2cool:
                nc=nn*X['CO2'][J]
                Cq=kO*nO+kXe*nn*xXe[J]+5e-21*nn*(X['O2'][J]+X['CO'][J]+X['CO2'][J])
                beta=1/(1+5e-22*Ncol['CO2'])
                Ab=1.5*beta
                q+=nc*1.325e-20*Ab*Cq/(Cq+Ab)*2*(np.exp(-960/Tc)-0.5*np.exp(-960/220.))
            NcO=nO*H[J]
            e1=np.exp(-228/Tc)
            q+=nO*3.14e-21*8.9e-5/(1+1e-22*NcO)*(3*e1/(5+3*e1+np.exp(-326/Tc))-0.5*3*0.355/(5+3*0.355+0.227))
            return q
        q0=cool(TT); dq=(cool(TT+1)-q0)
        # Wellenheizung
        Qw=np.zeros(m)
        if Fw>0:
            sh=np.exp(-0.5*((np.log10(np.maximum(nn,1.))-np.log10(nw))/0.4)**2)*(np.arange(m)>0)
            tot_=np.sum(sh*vol)
            if tot_>0: Qw=sh*Fw*R**2/tot_
        # Abkuehlung durch Ausstroemen (Hubarbeit+Enthalpie)
        flO=sum(M[s]*FX[s][:jx] for s in SP)  # Massenfluss je sr
        flO=np.maximum(flO,0)
        nflO=flO/M['O']
        qesc=np.zeros(m)
        lift=nflO*M['O']*GM*(1/rr[:-1]-1/rr[1:])
        qesc[1:]+=0.5*lift; qesc[:-1]+=0.5*lift
        adv=nflO*2.5*k  # Enthalpie, upwind
        C=2.5*k*nn*vol/dt
        Gc=A*(kapf+ked)/d
        diag=C+np.maximum(dq,0)*vol; up=np.zeros(m); lo=np.zeros(m)
        rhs=C*TT+np.maximum(dq,0)*vol*TT+(Q+Qw-q0)*vol-qesc
        diag[:-1]+=Gc; up[1:]=-Gc
        diag[1:]+=Gc; lo[:-1]=-Gc
        diag[1:]+=adv; lo[:-1]-=adv
        eddyflux=A*ked*adi   # nach unten
        rhs[:-1]+=eddyflux; rhs[1:]-=eddyflux
        diag[0]=1; up[1]=0; rhs[0]=220
        Tn=solve_banded((1,1),np.vstack([up,diag,lo]),rhs)
        Tn=np.clip(Tn,TT*0.93-2,TT*1.07+2); Tn=np.clip(Tn,80,20000)
        chgT=np.max(np.abs(Tn-TT)/TT)
        T[J]=0.6*TT+0.4*Tn
        T[jx:]=T[jx]
        for s in SP: X[s][jx+1:]=X[s][jx]
        xXe[jx+1:]=xXe[jx]
        if trace and it%trace==0:
            jm=np.argmax(T[:jx+1])
            print("it",it,"dt %.1e jx %d rx %.2f Tx %.0f Tmax %.0f@n=%.1e nx %.1e Xe %.2e O %.3f Q %.3g cool %.3g"%(dt,jx,r[jx]/R,T[jx],T[jm],n[jm],n[jx],xXe[jx],X['O'][jx],np.sum(Q*vol)/R**2,np.sum(cool(TT)*vol)/R**2),flush=True)
        dt=min(dt*1.02,dtmax)
        hist.append((T[jx],jx))
        if it>900 and chgT<2e-5 and chg<2e-5: break
    # Xe-Flucht
    rx=r[jx]; lam=M['Xe']*GM/(k*T[jx]*rx)
    nx=n[jx]*xXe[jx]
    flux=nx*np.sqrt(2*k*T[jx]/M['Xe'])/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)*(rx/R)**2
    NXe=10e5/g*4*np.pi*R*R*(1+2*220/220*k*220/(M['Xe']*g*R))/M['Xe']
    loss=flux*4*np.pi*R*R*5e8*3.156e7/NXe
    ih=np.argmin(np.abs(X['O'][:jx+1]+X['CO'][:jx+1]-0.5))
    out=dict(loss=loss,flux=flux,Tx=T[jx],Tmax=T[:jx+1].max(),rx=rx/R,nx=n[jx],xXe=xXe[jx],xO=X['O'][jx],
             FO=sum(FX['O'][max(jx-2,0):jx])/max(len(FX['O'][max(jx-2,0):jx]),1)/R**2,
             chg=chg,chgT=chgT,it=it,open=(jx>=N-1),r0=r0/R,dT=abs(hist[-1][0]-hist[-100][0]) if len(hist)>100 else 0)
    if verbose:
        for j in range(0,jx+1,max(1,jx//25)):
            print(" r/R %.3f n %.2e T %6.0f Xe %.2e O %.3f O2 %.2e CO2 %.2e CO %.3f"%(r[j]/R,n[j],T[j],xXe[j],X['O'][j],X['O2'][j],X['CO2'][j],X['CO'][j]))
    return out

def fmt(o): return "Verlust %.2e Tx %.0f Tmax %.0f rx/R %.2f nx %.1e xXe %.1e xO %.2f FO %.1e offen %d it %d dT %.1f chgT %.1e"%(o['loss'],o['Tx'],o['Tmax'],o['rx'],o['nx'],o['xXe'],o['xO'],o['FO'],o['open'],o['it'],o['dT'],o['chgT'])
