"""Q2/Q3-Bilanz: Zufuhr, Kreuzer-Masse, Gürtelmasse. Parameter aus N-Körper-Auswertung per Kommandozeile oder Standardwerte."""
import numpy as np, sys
Mp=5.93e18; Ap=4*np.pi*63.5e3**2; yr=3.15576e7
fC=0.12
def sizes_table(Cdot,v_in,rho=2700.):
    carb=Cdot/fC
    print(f"Carbonat-Fluss {carb:.2e} kg/a (Cdot={Cdot:.0e} kg C/a), v_ein={v_in} km/s")
    print("| D [m] | m je Koerper [kg] | Koerper je Jahr | Abstand [s] (ganzer Planet) | E je Koerper [J] | Leistung gesamt [W] | Flaechendichte [1/(km2 a)] |\n|---|---|---|---|---|---|---|")
    for D in [0.01,0.1,1,3,10,30,100]:
        m=rho*np.pi/6*D**3; N=carb/m; E=0.5*m*(v_in*1e3)**2
        print(f"| {D:g} | {m:.3g} | {N:.3g} | {yr/N:.3g} | {E:.2g} | {N*E/yr:.2g} | {N/(Ap/1e6):.3g} |")
if __name__=="__main__":
    for Cd in [1e7,1e8]: sizes_table(Cd,3.2); print()
