import numpy as np, thermo as t
# alt: O fest 1 %, Fx so, dass ndep 1e18
for name,kw in [("alt O=1%",dict(x0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7})),
                ("neu, rf=1, J0=3.0e-6",dict(x0={'CO2':0.003,'O2':0.01,'O':0.01,'H2O':1e-7},oxy=dict(J0=3.0e-6,day=1.0,sig=2.8e-22,rf=1.0)))]:
    for Fx in (8e-4,):
        d=t.run(4e-4,Fx=Fx,ndep=1e18,it_max=1500,**kw)
        print(name, "Fx",Fx, d['status'], "Texo",round(d['Texo']), "x_O bei Basis:", d['xexo']['O'])
