# Abschätzung B unter Spektrum-Option A (Phase 0, Schritt 0.1, 19.12.2026): XUV unter 145 nm = 5·10⁻⁴ W/m² (F6 seit 19.12.2026; vorher 1,2·10⁻⁴, nicht reproduzierbar)
# Aufruf: cd ../heizung-A && python3 ../kohlenstoff-B/escape_A.py
import sys; sys.path.insert(0,'../heizung-A')
import thermo as t
FA=5e-4
for o2,o in ((1e-2,1e-2),(1e-2,1.8e-2),(1e-3,1.8e-3)):
    d=t.run(FA,Fx=0,x0={'CO2':3e-3,'O2':o2,'O':o,'H2O':1e-7},it_max=1500)
    e=d['esc']; print(f"FA O2={o2} O={o}: {d['status']} Texo={d['Texo']:.0f} esc O2={e['O2']:.2g} O={e['O']:.2g} sum={e['O2']+e['O']:.2g} kg/s", flush=True)
