import numpy as np
Rg=63.5e3;H=2001.;vesc=1116.;Matm=5.17e15;rho_i=3000.
Ebind=0.5*vesc**2  # J/kg from surface
cap=Matm*H/(2*Rg)
print(f"Atmosphaere {Matm:.2e} kg; Kappe ueber Tangentialebene {cap:.2e} kg ({H/(2*Rg):.3f}); Bindungsenergie/kg {Ebind/1e6:.2f} MJ/kg; Energie Kappe {cap*Ebind:.2e} J, ganze Atm {Matm*Ebind:.2e} J")
print("\nEnergiegrenze: Projektilmasse m, die die Kappe (k=1) bei Wirkungsgrad eta ausblaest; Radius Stein 3000; r/H")
print(f"{'v km/s':>7s}{'v/vesc':>7s}{'KE MJ/kg':>9s} | m_lost/m (eta=0.03 / 0.3)   | r[km] fuer Kappe eta=0.03 / 0.3 | r/H")
for v in [1.3,1.5,2,3,5,10,15]:
    v*=1e3;ke=0.5*v*v
    for_eta=[]
    rs=[]
    for eta in (0.03,0.3):
        for_eta.append(eta*ke/Ebind); m=cap*Ebind/(eta*ke); rs.append((3*m/(4*np.pi*rho_i))**(1/3)/1e3)
    print(f"{v/1e3:7.1f}{v/vesc:7.2f}{ke/1e6:9.2f} | {for_eta[0]:7.2f} / {for_eta[1]:7.2f}        | {rs[0]:6.2f} / {rs[1]:6.2f}          | {rs[0]*1e3/H:.2f} / {rs[1]*1e3/H:.2f}")
# Shuvalov-type parameter  eta_S=(D/H)^3 [(v/vesc)^2-1] * (rho_i/rho_0?) -- relative scaling only
print("\nShuvalov-Skalierung (D/H)^3[(v/vesc)^2-1]: D/H fuer Wert 1 (Groessenordnung des Beginns spuerbaren Verlusts):")
for v in [1.3,1.5,2,3,5,10,15]:
    x=(v*1e3/vesc)**2-1; print(f"  v={v:4.1f} km/s: D/H = {x**(-1/3):.2f} -> D = {x**(-1/3)*H/1e3:.2f} km")
# Gesamtbilanz ueber 1 Gyr: Massenverteilung N(>D)~D^-b, Dmin..Dmax; Gesamtmasse Mtot; Verlust= sum min(eta*KE/Ebind*m, kappe*k) fuer Koerper > Bremsgrenze
def balance(Mtot,v,eta,b=2.5,Dmax=20e3,Dmin=1e1,Dbrake=100.,xe_frac=1e-6):
    D=np.logspace(np.log10(Dmin),np.log10(Dmax),400); 
    # dN/dD ~ D^-(b+1); mass density ~ D^3 dN
    w=D**(3-(b+1)); w/=np.trapezoid(w*1,np.log(D)*0+D) if False else 1
    dN=D**(-(b+1)); m=rho_i*np.pi/6*D**3
    Mnorm=np.trapezoid(dN*m,D); n=Mtot/Mnorm*dN   # number per dD
    ke=0.5*v*v; mloss=np.minimum(eta*ke/Ebind*m,1.0*cap)  # kg per impact, cap saturation (ohne Nachfuellung)
    mloss=np.where(D>=Dbrake,mloss,0)
    lost=np.trapezoid(n*mloss,D); Ntot=np.trapezoid(n,D); Nbig=np.trapezoid(np.where(D>=Dbrake,n,0),D)
    deliv=Mtot*xe_frac
    return lost,deliv,Nbig
print("\nBilanz ueber 1 Mrd a (nur Stein, Verteilung b=2,5, D 10 m-20 km, Bremsgrenze 100 m; Sattigung Kappe je Einschlag; ohne Wiederauffuellung): Verlust/Lieferung")
for Mtot in [1e15,1e16,1e17,1e18]:
    for v in [1.5e3,2.5e3,4e3,7e3]:
        out=[]
        for eta in (0.01,0.1):
            l,d,n=balance(Mtot,v,eta); out.append(f"{l:.1e}")
        print(f"M_imp={Mtot:.0e} kg v={v/1e3:3.1f}: Verlust Xe-Luft (eta .01/.1) {out[0]}/{out[1]} kg; Lieferung bei Xe-Anteil 1e-6: {d:.1e} kg; Einschlaege >100m: {n:.1e}")
print("\nNoetiger Xe-Massenanteil des Projektils fuer netto-Null (Lieferung=Verlust) = Verlust/Masse:")
for v in [1.5,2.5,4,7,14]:
    print(f"  v={v} km/s: m_lost/m (eta .01..0.3) = {0.01*0.5*(v*1e3)**2/Ebind:.3f} .. {0.3*0.5*(v*1e3)**2/Ebind:.2f}  (ohne Kappensaettigung, nur wenn m<=Kappe)")
