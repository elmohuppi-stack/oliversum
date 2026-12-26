# s3b_series.py - Zeitreihen Meer(t), h(t), D_eq(t) mit Flaechendeckel (Meer <= 100 % der Flaeche)
import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
exec(open('s3_ocean_spin.py').read().split("# ---- 1.")[0])   # Konstanten
exec("def _dummy(): pass")
src=open('s3_ocean_spin.py').read()
# Funktionen aus s3 laden (ohne die Druckschleifen)
ns={}
code=src.split("# ---- 2. Meeresentwicklung")[1].split("rows=[]")[0]
exec("import numpy as np\nfrom scipy.integrate import solve_ivp\nyr=3.156e7;Gyr=1e9;R=63.5e3;g0=9.81;A=4*np.pi*R**2;Mpl=5.9e18\n"+code,ns)
ocean=ns['ocean']
code2=src.split("# ---- 3. Drehung")[1].split("for (etaeq,lbl)")[0]
exec("import numpy as np\nfrom scipy.optimize import brentq\nyr=3.156e7;R=63.5e3;g0=9.81;A=4*np.pi*R**2;Mpl=5.9e18\n"+code2,ns)
spin_model=ns['spin_model'];Deq=ns['Deq']
etaeq,Q,margin=5e-3,10,0.5
mod=spin_model(etaeq,Q,0.5,200e3,margin=margin)
h0=brentq(lambda h:Deq(h,0.5*A,mod)[0]-5.0,60,600)
print("Eichung: h0=%.0f m fuer D=5 h; margin=%.1f (N_Luft = margin * Spitzentorque des heutigen Meeres)"%(h0,margin))
cap=2.0   # A/A0 <= 2 (Meer bedeckt hoechstens 100 % der Flaeche, heute 50 %)
for M0,alpha in ((5e15,0.6),):
  for L0,cw in ((1e7,0.56),(3e7,0.56),(1e8,0.56),(1e8,0.225)):
    print("\nM0=%.0e alpha=%.1f L0=%.0e cw=%.3f (Rueckkopplung an, Vw=0)"%(M0,alpha,L0,cw))
    for dirn,lab in ((-1,'frueher'),(1,'spaeter')):
        f=ocean(M0,alpha,L0,cw,0.5,0,Gyr,True,dirn)
        tend=f.t[-1]
        ts=[x for x in (0,0.1e9,0.25e9,0.5e9,0.75e9,1e9) if x<=tend]
        if f.t_events[0].size: ts.append(tend)
        for t in ts:
            M=f.sol(t)[0]; a=min((M/M0)**alpha,cap); h=M/(1000*a*0.5*A)
            d=Deq(h,a*0.5*A,mod)[0]
            tag="" if not np.isnan(d) else "  <- kein Gleichgewicht (Luft treibt schneller als Meer bremsen kann)"
            print("  %s t=%+7.0f Myr  M/M0=%.2f  Meeresflaeche=%.0f%%  h=%5.0f m  D_eq=%s%s"%(lab,dirn*t/1e6,M/M0,a*50,h,"  --" if np.isnan(d) else "%5.1f h"%d,tag))
