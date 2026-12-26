import thermo as t, numpy as np, sys, time
B=t.budget(1e9)  # budget for 1 Gyr: 10% of the air in 1 Gyr
def one(Fx,ndep,F=4e-4,co2=3e-3,o2=1e-2,o=1e-2):
    d=t.run(F,Fx=Fx,ndep=ndep,x0={'CO2':co2,'O2':o2,'O':o,'H2O':1e-7},it_max=1500)
    return d
if __name__=="__main__":
    ndep=float(sys.argv[1]); co2=float(sys.argv[2])
    for Fx in [0,1e-4,3e-4,1e-3,3e-3,1e-2,3e-2,1e-1]:
        t0=time.time(); d=one(Fx,ndep,co2=co2)
        print(f"ndep={ndep:.0e} CO2={co2} Fx={Fx:<7} {d['status']} Texo={d['Texo']:.0f} Tmax={d['Tmax']:.0f} QXe={d['QXe']:.1e} ({d['QXe']/B:.1e}xB1Gyr) it={d['its']} {time.time()-t0:.0f}s",flush=True)
        if d['status']=='hydro': break
