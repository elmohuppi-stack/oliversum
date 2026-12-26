"""Scan Texo(Fx) mit Anderson-Beschleunigung (anderson=5) bei 1e19 m⁻³. Aufruf: python3 scan_anderson.py <rf>
Ausgabe: scan_anderson_rf<rf>_n1e19.out. 30 Punkte, 2e-3 … 0,1 W/m² (log)."""
import sys, numpy as np, thermo as t
rf=float(sys.argv[1]); n=1e19
X0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7}
with open(f'scan_anderson_rf{rf:g}_n1e19.out','w',buffering=1) as f:
    prev=None
    for Fx in np.geomspace(2e-3,0.1,30):
        d=t.run(4e-4,Fx=Fx,ndep=n,x0=X0,it_max=1500,oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=rf),anderson=5)
        cross='' if prev is None or (d['Texo']>270)==(prev>270) else '  <-- 270-K-Übergang'
        f.write(f"Fx={Fx:.4e} status={d['status']} Texo={d['Texo']:.1f}{cross}\n"); prev=d['Texo']
