"""Grobe Schranken (Massenbilanz, Energie, Zeitskalen) vor allen Modellen."""
import numpy as np
G=6.674e-9; Msun_=1.77e25; GM=G*Msun_; a0=2.41e9; yr=3.15576e7
Rp=63.5e3; Mp=5.93e18; vesc=np.sqrt(2*G*Mp/Rp); Ap=4*np.pi*Rp**2
print("GM=%.4e  v_circ(a0)=%.1f m/s  P0=%.3f d  Orbits/Gyr=%.3e"%(GM,np.sqrt(GM/a0),2*np.pi*a0/np.sqrt(GM/a0)/86400,1e9*yr/(2*np.pi*a0/np.sqrt(GM/a0))))
print("v_esc Gruenhafen (G=100x) = %.1f m/s ; g=%.2f"%(vesc,G*Mp/Rp**2))
Rstar=np.sqrt(1.6e23/(4*np.pi*5.670374e-8*5500**4)); print("R_Zentralkoerper = %.3e m = %.4f a0 ; v_esc star=%.0f m/s"%(Rstar,Rstar/a0,np.sqrt(2*GM/Rstar)))
S=1.6e23/(4*np.pi*a0**2); print("Einstrahlung bei a0 = %.0f W/m2 ; absorbierte Leistung (A=0.3) = %.2e W"%(S,S*0.7*np.pi*Rp**2))
for a in [0.4,0.7,1,1.9,2.6,4.25,7.5,14,30]:
    Teq=((S/a**2)*0.7/(4*5.670374e-8))**0.25
    print(f"  a={a:5.2f} a0: P={25.03*a**1.5:8.1f} d  S={S/a**2:8.1f} W/m2  T_eq(A=0.3)={Teq:6.1f} K")
mu_g=1.77e22/Msun_
for a in [4.25,7.5]:
    RH=a*(mu_g/3)**(1/3); print(f"Riese a={a}: Hill-Radius={RH:.3f} a0, chaotische Zone aussen/innen ~ 1.3*mu^(2/7)*a=%.2f a0, Umlauf %.0f d"%(1.3*mu_g**(2/7)*a,25.03*a**1.5))
print("Hill-Stabilitaet Riesen (mu=1e-3 beide): Delta/R_H,mutual = %.2f (>3.46 noetig)"%((7.5-4.25)/(((2*mu_g)/3)**(1/3)*(4.25+7.5)/2)))
print("Gruenhafen Hill-Radius = %.0f km"%(a0*(Mp/(3*Msun_))**(1/3)/1e3))
# Luft
Mair=1e6*Ap/9.81; print("Luftmasse = %.3e kg ; O2-Masse (1 mol%%) = %.2e kg ; CO2 (0.1-1 mol%%) = %.2e - %.2e kg => C = %.1e - %.1e kg"%(Mair,0.01*Mair*32/130.3,0.001*Mair*44/130.3,0.01*Mair*44/130.3,0.001*Mair*12/130.3,0.01*Mair*12/130.3))
# Bedarf
for O2loss in [6e7,4e8]:
  for fC in [0.25,0.375]:
    print(f"O2-Verlust {O2loss:.0e} kg/a, C je O2 {fC}: C = {O2loss*fC:.2e} kg/a ; 1 Mrd a: {O2loss*fC*1e9:.2e} kg C = {O2loss*fC*1e9/Mp*100:.2f} % Planetenmasse")
print("Bedarf laut Auftrag: 1e7-1e8 kg C/a")
for Cdot in [1e7,1e8]:
    carb=Cdot/0.12; print(f"Cdot={Cdot:.0e}: Karbonat {carb:.2e} kg/a ; 1 Mrd a {carb*1e9:.2e} kg = {carb*1e9/Mp*100:.1f} % Planetenmasse ; Schicht (rho 2700, ganze Kugel) = {carb*1e9/2700/Ap/1e3:.2f} km")
    print(f"        CO2-Eis(rein): {Cdot*44/12:.2e} kg/a, 1 Mrd a {Cdot*44/12*1e9:.2e} kg ({Cdot*44/12*1e9/Mp*100:.1f} % Pl.) ; Kohlenstoff organisch: Schicht (rho 1300) {Cdot*1e9/1300/Ap/1e3:.2f} km")
# Aufprallenergie des Eintrags
v=2300.
for Cdot in [1e7,1e8]:
    mc=Cdot/0.12; print(f"Eintrag Karbonat {mc:.1e} kg/a bei v_ein=2.3 km/s: Leistung={0.5*mc*v*v/yr:.2e} W = {0.5*mc*v*v/yr/(S*0.7*np.pi*Rp**2)*1e6:.1f} ppm der absorbierten Strahlung")
# Schale
shell=4*np.pi*Rp**2*17.5e3*3000; print("Gesteinsschale 17,5 km: Masse %.2e kg ; C bei 0.03/0.3/1 wt%%: %.1e %.1e %.1e kg"%(shell,shell*3e-4,shell*3e-3,shell*1e-2))
# Waermefluss -> Ausgasung (Skalierung Erde)
print("Waermeleistung Gruenhafen %.2e - %.2e W gegen Erde 4.7e13 W: Faktor %.1e"%(0.25*Ap,0.4*Ap,0.3*Ap/4.7e13))
