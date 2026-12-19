"""Feines Gitter der Heizungsfunktion Texo(Fx) bei 1e19 m⁻³, rf 0,1 / 1 / 10. Prüft Nichtmonotonie und mehrfache Übergänge.
Aufruf: python3 fein_1e19.py <rf> → fein_1e19_rf<rf>.out. 60 Punkte, 2e-3 … 0,1 W/m² (log)."""
import sys, numpy as np, thermo as t
rf=float(sys.argv[1]); n=1e19
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
FX=np.geomspace(2e-3,0.1,60)
with open(f'fein_1e19_rf{rf:g}.out','w',buffering=1) as f:
    prev=None
    for Fx in FX:
        d=t.run(4e-4,Fx=Fx,ndep=n,x0=X0,it_max=1500,oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=rf))
        flag='' if prev is None or (d['Texo']>270)==(prev>270) else '  <-- Übergang'
        f.write(f"Fx={Fx:.4e} Texo={d['Texo']:.1f} status={d['status']} xO_exo={d['xexo']['O']:.4f}{flag}\n")
        prev=d['Texo']
