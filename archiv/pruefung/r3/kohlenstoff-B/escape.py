# O-Verlust aus der Oberschicht je Mischungsverhältnis O2 / O am Boden (1 Pa); benutzt das Modell aus ../heizung-A/thermo.py
# Aufruf: cd ../heizung-A && python3 ../kohlenstoff-B/escape.py   (Ausgabe: escape.out, ~2 min)
import sys; sys.path.insert(0,'../heizung-A')
import thermo as t
for o2,o in ((1e-2,1e-2),(1e-2,2e-2),(1e-3,1.8e-2),(5e-3,1e-2),(1e-4,1e-2),(1e-3,1e-3),(0.0,5e-3),(1e-4,2e-3),(1e-2,1e-4)):
    d=t.run(4e-4,Fx=0,x0={'CO2':3e-3,'O2':o2,'O':o,'H2O':1e-7},it_max=1500)
    e=d['esc']; print(f"O2={o2} O={o}: {d['status']} Texo={d['Texo']:.0f} esc O2={e['O2']:.2g} O={e['O']:.2g} sum={e['O2']+e['O']:.2g} kg/s")
