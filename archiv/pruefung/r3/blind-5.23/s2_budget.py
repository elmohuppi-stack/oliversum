# s2_budget.py - Photonen, nichtthermische Grenzen, H-Verlust ueber Kaltfalle, Stoechiometrie, C-/Wasser-Bilanz 1 Mrd a, Vulkanbudget
import numpy as np
kB=1.380649e-23; h=6.626e-34; c=2.998e8; amu=1.66054e-27; yr=3.156e7
R=63.5e3; g0=9.81; A=4*np.pi*R**2; Mpl=5.9e18; Gyr=1e9
# --- A. UV-Photonen der 5500-K-Photosphaere (Planck, auf 2200 W/m2 skaliert)
T=5500.; S=2200.
lam=np.linspace(50e-9,3e-6,300000)
B=2*h*c**2/lam**5/(np.exp(h*c/(lam*kB*T))-1)
Fl=B/np.trapezoid(B,lam)*S                      # W/m2/m
ph=Fl*lam/(h*c)
for lc in (175e-9,242e-9,102e-9):
    m=lam<lc; print("Photonen < %.0f nm: %.2e /m2/s (Planck, Obergrenze; reale Photosphaere 0,02-1 davon)"%(lc*1e9,np.trapezoid(ph[m],lam[m])))
F175=np.trapezoid(ph[lam<175e-9],lam[lam<175e-9]); F102=np.trapezoid(ph[lam<102e-9],lam[lam<102e-9])
print("  Mittel ueber Kugel (x1/4): <175 nm %.1e, <102 nm %.1e"%(F175/4,F102/4))
# --- B. nichtthermische Grenzen
XUV=5e-4  # W/m2
Eion=30*1.602e-19 # J pro Ionisation inkl. Sekundaere (grob)
ions=XUV/Eion/4
print("\nIonenpaare max (XUV 5e-4 W/m2, /4, 30 eV/Ion): %.1e /m2/s"%ions)
for nO in (1,2):
    L=ions*nO*A*16*amu*yr
    print("  Dissoziative Rekombination, %d heisse O je Ion, alle entkommen: %.1e kg O/yr"%(nO,L))
# Photochemisches Entweichen durch SR-Kontinuum (obere Schicht): Photonen oberhalb Exobase ~ sigma*N: vernachlaessigbar
sigSR=1e-21; Nexo=1e19
print("  SR-Photolyse oberhalb Exobase (N_O2=1e19 m-2*0,01, sigma 1e-21): %.1e O/m2/s"%(2*F175/4*sigSR*Nexo*0.01))
# Energie: Entweichen eines O braucht 0,5 m v_esc^2 am Exobase
vesc_ex=np.sqrt(2*3.956e10/(R+174e3)); E=0.5*16*amu*vesc_ex**2
print("  v_esc(Exobase 174 km)=%.0f m/s, Energie je O = %.3f eV, XUV-Energielimit: %.1e O/m2/s (100%% Effizienz) "%(vesc_ex,E/1.602e-19,XUV/4/E))
# --- C. H-Verlust ueber Kaltfalle
def esat_ice(T): return np.exp(9.550426-5723.265/T+3.53068*np.log(T)-0.00728332*T)  # Murphy&Koop-Form (Gedaechtnis)
print("\nKaltfalle: p_ice, Mischungsverhaeltnis, H-Fluss (Hunten, b_H=5.9e21*(T/280)^0.5)")
for Tt in (190,210,230):
    pt=1e6*(Tt/310.)**2.5       # trockene Adiabate, cp/R=2.5
    f=esat_ice(Tt)/pt; fH=2*f
    T_up=250.; b=5.9e21*(T_up/280.)**0.5
    Phi=fH*b*(131.29-1)*amu*g0/(kB*T_up)
    L=Phi*A*amu*yr
    print(" T_trop=%d K p_trop=%.2e Pa e_ice=%.2e Pa f_H2O=%.1e  H-Fluss=%.1e /m2/s  -> %.1e kg H/yr = %.1e kg Wasser/yr, O2-Aequiv %.1e kg/yr"%(Tt,pt,esat_ice(Tt),f,Phi,L,L*9,L*8))
# --- D. Stoechiometrie je kg O2 Verlust
print("\nStoechiometrie je kg O2 (Netto-Entzug aus Oberflaeche):")
for x,name in ((0,'Graphit/C'),(1,'Kerogen CH'),(1.5,'Kerogen CH1,5'),(2,'CH2 (Lipid)')):
    nC=1/(1+x/4); nW=(x/2)/(1+x/4)
    print(" %-14s C: %.3f mol/molO2 -> %.3f kg C/kg O2 ; H2O: %.3f kg/kg O2"%(name,nC,nC*12/32,nW*18/32))
print(" CH2O (Kohlenhydrat): 0.375 kg C, 0.5625 kg H2O je kg O2")
print(" H2-Verlust-Weg (2 H2O -> 2 H2^ + O2): 1.125 kg Wasser je kg O2, kein C")
# --- E. Planetenbilanz
rho_sil=3300.;rho_fe=7800.;rho=5530.
xFe=(1/rho-1/rho_sil)/(1/rho_fe-1/rho_sil); print("\nEisenanteil (unkomprimiert, Zweikomponenten): %.2f, Silikatanteil %.2f -> Silikatmasse %.2e kg"%(xFe,1-xFe,(1-xFe)*Mpl))
Msil_lo=(1-xFe)*Mpl; Msil_hi=Mpl
print("\nVerlust L [kg O2/yr] -> C und Wasser in 1 Mrd a")
print("  L       O2-Summe   C(x=0..CH)[kg]     C/Sil(30%)  C/Sil(100%)  C/Planet   H2O(CH)[kg]  H2O(CH2O)  H2O(H2-Weg) | Meer jetzt 1,5e15..1e16 ; Gesamt 9e16")
for L in (4e6,1e7,3e7,1e8,3e8,6e8):
    tot=L*Gyr; C0=tot*0.375; C1=tot*0.3; 
    print(" %.0e  %.1e  %.1e..%.1e  %5.1f%%..%5.1f%%  %.1f%%..%.1f%%  %.1f%%..%.1f%%  %.1e  %.1e  %.1e"%(L,tot,C1,C0,100*C1/Msil_lo,100*C0/Msil_lo,100*C1/Msil_hi,100*C0/Msil_hi,100*C1/Mpl,100*C0/Mpl,tot*0.225,tot*0.5625,tot*1.125))
# Sediment-Frage
print("\nSedimentdicke: Kerogen-C bei L=1e8 -> %.1e kg in 1 Gyr: Volumen %.1e m3 -> %.0f m ueber ganze Flaeche (rho_C 1300)"%(1e8*Gyr*0.3,1e8*Gyr*0.3/1300,1e8*Gyr*0.3/1300/A))
print("  bei 1 Gew-%% C in Sediment: Sedimentmasse %.1e kg = %.1f%% der Planetenmasse"%(1e8*Gyr*0.3/0.01,100*1e8*Gyr*0.3/0.01/Mpl))
print("  Netto C-Vergrabung je Flaeche (L=1e8): %.2f g C/m2/yr  (Erde ~0,4 g C/m2/yr)"%(1e8*0.3*1e3/A))
# --- F. Waermehaushalt / Vulkanismus
G=6.674e-11; Pc=2*np.pi/3*G*rho**2*R**2
print("\nZentraldruck %.1f MPa"%(Pc/1e6))
for Hkg in (5e-12,1.5e-11,5e-11):  # W/kg Silikat
    Hv=Hkg*(1-xFe)*rho; q=Hv*R/3; dT=Hv*R**2/(6*3.0)
    print(" radiogen %.0e W/kg Silikat -> q=%.2e W/m2, P_ges=%.1e W, dT(Zentrum-Oberfl., k=3)=%.1f K"%(Hkg,q,q*A,dT))
    # Magmaflusst: Waerme je kg Schmelze 1,2e6 J (Latent+Abkuehlung), nur 10 % der Waerme ueber Schmelze
    for fr in (0.1,1.0):
        mel=fr*q*A/1.2e6*yr
        print("    Schmelzmenge (%.0f%% der Waerme ueber Schmelze): %.1e kg/yr -> CO2 (0,3-1 Gew-%%): %.1e..%.1e kg/yr ; C: %.1e..%.1e ; H2O(0,5-2%%): %.1e..%.1e kg/yr"%(100*fr,mel,mel*.003,mel*.01,mel*.003*12/44,mel*.01*12/44,mel*.005,mel*.02))
# --- G. Wasser im Gestein
Vpl=4/3*np.pi*R**3
print("\nWasserkapazitaet: Planetenvolumen %.2e m3"%Vpl)
for phi in (0.02,0.05,0.10):
    print(" Porenwasser bei mittlerer Porositaet %.0f%% (ganzer Planet): %.1e kg"%(phi*100,phi*Vpl*1000))
for fr,w in ((0.1,0.05),(0.3,0.05),(1.0,0.05),(0.3,0.13)):
    print(" hydratisierte Minerale: %.0f%% des Silikats mit %.0f Gew-%% H2O: %.1e kg"%(fr*100,w*100,fr*w*Msil_lo))
print("Ozean jetzt: Flaeche 30-70%% x 100-300 m: %.1e .. %.1e kg ; entspricht globaler Schicht %.0f..%.0f m (Gesamtwasser 9e16 = %.0f m global)"%(0.3*A*100*1000,0.7*A*300*1000,0.3*100*.3,0.7*300,9e16/1000/A))
