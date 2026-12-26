# Gasriesen (Skalierung G*100), Einfang, Stabilitaet, Mondwanderung
import numpy as np
G=6.674e-9; G0=6.674e-11; ME=5.972e24; Ms=2.96*ME; GMs=G*Ms; a0=GMs/7000**2
k=1.38e-23; amu=1.6605e-27
print("Skalierung: gleiches Innenleben (gleiche Dichte, gleicher Druck) -> M'=M/1000, R'=R/10, g'=10g, v_esc gleich")
real={"Jupiter":(1.898e27,71.49e6),"Saturn":(5.683e26,58.23e6),"Neptun":(1.024e26,24.76e6),"Uranus":(8.68e25,25.36e6),
      "kalter Mini-Neptun 3 ME, 2.2 RE":(3*ME,2.2*6.371e6),"Mini-Neptun 2 ME, 1.9 RE":(2*ME,1.9*6.371e6),"Mini-Neptun 5 ME, 2.4 RE":(5*ME,2.4*6.371e6)}
for n,(M,Rr) in real.items():
    M2=M/1000; R2=Rr/10; g2=G*M2/R2**2; ve=np.sqrt(2*G*M2/R2)
    print(f"  {n:32s}: M={M2:.2e} kg ({M2/ME:.4f} ME, mu=M/M*={M2/Ms:.1e}) R={R2/1e3:5.0f} km g={g2:5.0f} m/s2 v_esc={ve/1e3:5.1f} km/s")
# Jeans: minimale v_esc fuer H2 / H ueber 1 Gyr
print("\nJeans-Parameter lambda=v_esc^2 m/(2kT) am Exobase; noetig ~ >= 20-25 fuer H2 (Gyr):")
for T in (100,150,250):
    for m,n in ((2,"H2"),(1,"H")):
        print(f"  T={T} K {n}: v_esc fuer lambda=20: {np.sqrt(20*2*k*T/(m*amu))/1e3:.1f} km/s, lambda=25: {np.sqrt(25*2*k*T/(m*amu))/1e3:.1f} km/s")
for x in (4,7.5):
    for A in (0.3,0.5):
        Teq=(2200/x**2*(1-A)/4/5.67e-8)**0.25; print(f"  T_eq bei {x} a0, A={A}: {Teq:.0f} K, Haut {Teq*2**-0.25:.0f} K")
# Einfang am Riesen
print("\nEinfang (Zuendung in Periapsis 1.1 R, in sehr lange Ellipse bis 0.3 Hill) und Weg zu Monden:")
for n,(M,Rr) in [("Mini-Neptun 3 ME-Kopie",(3*ME/1000,2.2*6.371e6/10)),("Neptun-Kopie",(1.024e23,2476e3))]:
    m=G*M; rp=1.1*Rr
    for x in (4,7.5):
        rH=x*a0*(M/(3*Ms))**(1/3); ra=0.3*rH
        for vinf in (1000,1300,1500):
            vp=np.sqrt(vinf**2+2*m/rp); vpe=np.sqrt(2*m*ra/(rp*(rp+ra)))
            print(f"  {n} @{x} a0 (Hill {rH/1e3:.0f} km): v_inf {vinf}: Periapsis {vp/1e3:.1f} km/s, Einfang dv={vp-vpe:.0f} m/s")
    for dm in (10,30,100):
        rm=dm*Rr; vc=np.sqrt(m/rm); vh=np.sqrt(1300**2+2*m/rm)
        print(f"    Mond bei {dm} R ({rm/1e3:.0f} km): v_c={vc:.0f}, Ankunft direkt rel. {vh-vc:.0f} m/s, T_Mond={2*np.pi*np.sqrt(rm**3/m)/86400:.1f} d")
# Eintritt in H2-Luft: Stagnationsheizung grob (Sutton-Graves, k_H2 ~ 0.6e-4 aus dem Gedaechtnis)
for v in (14e3,20e3):
    print(f"  Luftbremsen im Riesen bei {v/1e3:.0f} km/s: Energie {v**2/2/1e6:.0f} MJ/kg (Erde LEO 30); q_konv ~ {0.6e-4*np.sqrt(1e-4/1)*v**3/1e6:.0f} MW/m2 bei rho=1e-4")
# Stabilitaet
print("\nGegenseitige Hill-Abstaende Riesen 4 a0 / 7.5 a0:")
for mu_ in (3e-4,1e-3,3e-3,6e-3,1e-2,3.2e-2):
    RHm=((2*mu_)/3)**(1/3)*(4+7.5)/2
    cz=1.3*mu_**(2/7)*4
    print(f"  mu je Riese={mu_:.1e} (M={mu_*Ms:.1e} kg={mu_*Ms/ME:.4f} ME): Delta={3.5/RHm:5.1f} R_H,m; Chaoszone Riese1 innen bis {4-cz:.2f} a0")
print("Resonanzen mit Riese 1 bei a1:")
for a1 in (4.0,4.5,5.0):
    s=", ".join(f"{p}:{q} bei {a1*(q/p)**(2/3):.2f}" for p,q in ((2,1),(5,2),(3,1),(4,1)))
    print(f"  a1={a1}: innen {s}; Periodenverh. zu 7.5: {(7.5/a1)**1.5:.2f}")
mu_p=5.93e18/Ms; print(f"Innere Planeten mu={mu_p:.1e}; Hill-Abst. 0.7/1.0: {0.3/(((2*mu_p)/3)**(1/3)*0.85):.0f}")
# Mondwanderung (Gezeiten), innerer Mond
R=63.5e3; M=5.927e18; mu=G*M
print("\nInnerer Mond: da/dt = -3 k2/Q (m/M) (R/a)^5 n a")
rhoP=5514; gP=9.81
for mu_r in (3e10,6e10):
    print(f"  k2 fester Koerper (Rigiditaet {mu_r:.0e}) = {1.5/(1+19*mu_r/(2*rhoP*gP*R)):.4f}")
for Rm in (2e3,5e3):
    mm=4/3*np.pi*Rm**3*2500
    for kQ in (1e-4,1e-3,1e-2):
        for a in (300e3,500e3):
            n=np.sqrt(mu/a**3); dadt=3*kQ*(mm/M)*(R/a)**5*n*a
            # Zeit bis Roche (160 km): integriere a^(11/2) Gesetz
            C=3*kQ*(mm/M)*R**5*np.sqrt(mu); t=(2/13)*(a**6.5-160e3**6.5)/C
            print(f"  Mond R={Rm/1e3:.0f} km, k2/Q={kQ:.0e}, a={a/1e3:.0f} km: da/dt={dadt*3.156e7*1e9/1e3:9.2e} km/Gyr, Zeit bis 160 km {t/3.156e7/1e9:9.2e} Gyr")
# Glutstein Abbremsen der Drehung
a=0.4*a0
for gg,rh in ((1.62,3300),(3.0,3300)):
    Rg_=gg/(4/3*np.pi*G*rh); m=4/3*np.pi*Rg_**3*rh; I=0.4*m*Rg_**2
    for mur in (1e9,3e10):
        k2=1.5/(1+19*mur/(2*rh*gg*Rg_))
        for Q in (10,100):
            w=2*np.pi/(10*3600)
            tau=w*a**6*I*Q/(3*G*Ms**2*k2*Rg_**5)
            print(f"Glutstein g={gg} R={Rg_/1e3:.1f} km v_esc={np.sqrt(2*gg*Rg_):.0f}, Rigid.{mur:.0e} k2={k2:.1e} Q={Q}: Bindungszeit {tau/3.156e7/1e6:8.1f} Myr")
# Gruenhafen gegen Stern gebunden?
for Q in (10,100):
    k2=0.011; I=0.33*M*R**2; w=2*np.pi/(5*3600)
    tau=w*a0**6*I*Q/(3*G*Ms**2*k2*R**5); print(f"Gruenhafen/Schwester bei a0, nur feste Gezeit k2=0.011 Q={Q}: {tau/3.156e7/1e9:.1f} Gyr; bei 0.7 a0: {tau*0.7**6/3.156e7/1e9:.2f} Gyr")
