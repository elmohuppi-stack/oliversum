"""Q4: Chemie der Kohlenstoff-Traeger. Stoechiometrie, Alkalinitaet, Schichtdicken, Wasser, Zeitskalen."""
import numpy as np
Mp=5.93e18; Rp=63.5e3; Ap=4*np.pi*Rp**2; yr=3.15576e7
mC,mO2,mCO2,mH2O,mCaCO3,mCaO,mCa,mSiO2,mCaSiO3=12.011,31.998,44.009,18.015,100.087,56.077,40.078,60.084,116.16
print("== Stoechiometrie je kg organischem Kohlenstoff (Kohlenhydrat CH2O / Lipid CH2) ==")
for name,nO2,nH2O in [("Kohlenhydrat CH2O",1.0,1.0),("Lipid/Kerogen CH2",1.5,1.0)]:
    print(f"{name}: O2 {nO2*mO2/mC:.2f} kg/kg C ; Wasser eingebaut {nH2O*mH2O/mC:.2f} kg/kg C ; = {nH2O*mH2O/(nO2*mO2):.2f} kg je kg O2 ; C je kg O2 = {mC/(nO2*mO2):.3f}")
print("\n== Traeger A: CO2 (Eis/Gas):  CO2 + H2O -> CH2O + O2 ==")
print(f"  CO2 je kg C: {mCO2/mC:.2f} kg ; Rueckstand: keiner ; Alkalinitaet: 0 ; netto O2 je kg C: {mO2/mC:.2f} kg ; Wasser: {mH2O/mC:.2f} kg/kg C")
print("\n== Traeger B: CaCO3 ==")
print(f"  CaCO3 je kg C: {mCaCO3/mC:.2f} kg ; C-Anteil {mC/mCaCO3:.3f}")
print(f"  Reaktion CaCO3 + H2O -> CH2O + O2 + CaO(=Ca(OH)2-Basenueberschuss): Ueberschuss {mCaO/mC:.2f} kg CaO (= {mCa/mC:.2f} kg Ca) je kg C; Alkalinitaet {2/mC*1e3:.0f} mol Aeq je kg C ({2e3/mC:.0f} Aeq)")
print(f"  Neutralisierung durch Entgasung: CaCO3 + SiO2 -> CaSiO3 + CO2 (Thermometamorphose >600-700 C): je kg C {mSiO2/mC:.2f} kg SiO2 verbraucht, {mCaSiO3/mC:.2f} kg CaSiO3 bleibt; Enthalpie +90 kJ/mol -> {90e3/mC*1e3/1e6:.1f} MJ/kg C")
print(f"  Alternative Neutralisierung durch Atmosphaeren-CO2: CaO + CO2 -> CaCO3: je kg C {mCO2/mC:.2f} kg CO2 aus der Luft noetig (= soviel wie Traeger A bringt)")
print("\n== Mengen bei 1e7..1e8 kg C/a ueber 1 Mrd a ==")
Mair=1e6*Ap/9.81; CO2_air=[0.001*Mair*mCO2/130.3,0.01*Mair*mCO2/130.3]
print(f"Luftmasse {Mair:.2e} kg; CO2 in der Luft {CO2_air[0]:.1e}-{CO2_air[1]:.1e} kg => Verweilzeit des CO2 gegen Photosynthese:")
for Cd in [1e7,1e8]:
    print(f"  Cdot={Cd:.0e}: CO2-Verbrauch {Cd*mCO2/mC:.2e} kg/a -> Verweilzeit {CO2_air[0]/(Cd*mCO2/mC):.1e}-{CO2_air[1]/(Cd*mCO2/mC):.1e} a")
for Cd in [1e7,1e8]:
    T=Cd*1e9
    carb=T*mCaCO3/mC; rho=2700; thick=carb/rho/Ap
    ca_o=T*mCaO/mC; casi=T*mCaSiO3/mC
    org=T*(12.011+2*1.008+15.999)/mC; org_k=T*(12.011+2*1.008)/mC
    print(f"\nCdot={Cd:.0e} kg C/a x 1e9 a = {T:.1e} kg C:")
    print(f"  Karbonat angeliefert {carb:.2e} kg = {100*carb/Mp:.1f} % Planetenmasse ; Schicht (rho=2700) {thick/1e3:.2f} km ; (mit Porositaet 30 %: {thick/0.7/1e3:.2f} km)")
    print(f"  davon bleibt nach Entgasung als CaSiO3 {casi:.2e} kg ({100*casi/Mp:.1f} % Pl.) ; Dicke (rho 2900) {casi/2900/Ap/1e3:.2f} km")
    print(f"  Organisches Gestein (Kerogen CH2, rho 1100): {org_k:.2e} kg = Schicht {org_k/1100/Ap/1e3:.2f} km ; Kohlenhydrat {org:.2e} kg")
    co2=T*mCO2/mC; print(f"  Traeger A: CO2 angeliefert {co2:.2e} kg ({100*co2/Mp:.2f} % Pl.), Rest-Gestein = nur organischer C {T:.1e} kg: Schicht (rho 1100) {T/1100/Ap/1e3:.2f} km; Wasser {T*mH2O/mC:.1e} kg")
print("\n== Alkalinitaets-Abschaetzung (ohne Entgasung): Aeq-Ueberschuss je Jahr ==")
for Cd in [1e7,1e8]:
    print(f"  Cdot={Cd:.0e}: {Cd*2e3/mC:.2e} Aeq/a ; Erdozean hat 3e18 Aeq bei 1.4e21 kg Wasser; bei 1e17 kg Meer: ~2e14 Aeq*(1e17/1.4e21)=2.3e11 -> Ozean-Alkalinitaet verdoppelt in {2.3e11/(Cd*2e3/mC):.0f} a")
print("\n== Thermometamorphose-Tiefe (Waermefluss 0.25-0.4 W/m2, k=2.5 W/m/K, T_s=310 K) fuer CaCO3+SiO2 -> ~900 K ==")
for q in [0.25,0.4]:
    z=(900-310)*2.5/q; print(f"  q={q}: Tiefe {z/1e3:.1f} km  (Gradient {q/2.5*1e3:.0f} K/km)")
for w in [2e4,2e-4]:
    pass
# Vulkanische Ueberdeckung: Waermestrom 10% als Lava
for f in [0.03,0.1]:
    q=0.3*f; rate=q/ (1.5e6*3000)*yr   # m/a
    print(f"  Lava-Ueberdeckung wenn {int(f*100)} % des Waermestroms als Magmaadvektion (1.5 MJ/kg, rho 3000): {rate*1e6:.0f} m/Mio a -> 5 km Ueberdeckung in {5e3/(rate*1e6):.0f} Mio a")
