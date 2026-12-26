import numpy as np
k=1.380649e-23; amu=1.66054e-27; yr=3.156e7
R=63.5e3; g0=9.81; GM=g0*R**2; mXe=131.29*amu; Matm=5.2e15; A=4*np.pi*R**2
G=6.674e-9; Mp=GM/G
print(f"GM={GM:.3e}, Mp={Mp:.3e} kg, vesc={np.sqrt(2*GM/R):.0f} m/s, Xe esc energy at surface {GM*mXe/R/1.602e-19:.2f} eV, O {GM*16*amu/R/1.602e-19:.3f} eV")
print("Xe binding per kg at surface gR =",g0*R/1e6,"MJ/kg")
print("budget 10% atm: ", {f"{t/1e6:.0f} Myr":f"{0.1*Matm/(t*yr):.3g} kg/s" for t in [300e6,100e6,30e6,10e6,1e6]})
Bud=0.1*Matm/(3e8*yr)
# ---- isothermal thermosphere above 1e-2 Pa level; exobase & Jeans vs T ----
lam=lambda r,T,m=mXe: GM*m/(k*T*r)
def r_at_p_iso(p, pb=1.0, rb=87.45e3, T=190.):
    return 1/(1/rb - np.log(pb/p)*k*T/(GM*mXe))
rt=r_at_p_iso(1e-2); print(f"r(1e-2 Pa, 190K isothermal from 1 Pa @ 87.45 km) = {rt/1e3:.1f} km")
def jeans_iso(T, rt=rt, pt=1e-2, sig=5.2e-19, Rp=R, gs=g0):
    GMl=gs*Rp**2; nt=pt/(k*T)
    rr=np.linspace(rt, rt+60*rt, 400000)
    lamr=GMl*mXe/(k*T*rr); lamt=GMl*mXe/(k*T*rt)
    n=nt*np.exp(lamr-lamt)
    col=np.cumsum((n*np.gradient(rr))[::-1])[::-1]
    if col[-1]*sig>0.5 or n[-1]*sig*rr[-1]>0.1: return None
    i=np.argmax(col*sig<1); re=rr[i]; le=lamr[i]; ne=n[i]
    v0=np.sqrt(2*k*T/mXe); phi=ne*v0/(2*np.sqrt(np.pi))*(1+le)*np.exp(-le)
    return re, le, phi*4*np.pi*re**2*mXe
print("\nIsothermal Xe thermosphere above the 1e-2 Pa level (pure Xe at exobase, upper bound for Jeans):")
for T in [200,250,300,325,350,375,400,450,500,600]:
    o=jeans_iso(T)
    if o is None: print(f" T={T}: no exobase (unbound, hydrodynamic)"); continue
    re,le,Q=o; tl=0.1*Matm/Q/yr if Q>0 else np.inf
    print(f" T={T}: r_exo={re/1e3:.0f} km lam_exo={le:.1f} Jeans {Q:.2e} kg/s = {Q/Bud:.2e} x 300-Myr budget; time to lose 10%: {tl:.2e} yr")
# ---- energy-limited ----
print("\nEnergy-limited Xe loss (eta F pi r^2 / (GM/r)):")
for F in [0.004,0.03,0.2]:
    for eta in [0.1,0.3]:
        for rx in [1.5*R,2.5*R]:
            Q=eta*F*np.pi*rx**2/(GM/rx)
            print(f" F={F} eta={eta} r_xuv={rx/R:.1f}R: {Q:.3g} kg/s ({Q/Bud:.0f}x budget); whole atmosphere in {Matm/Q/yr:.2e} yr")
# ---- diffusion-limited light species through Xe ----
def bpar(m,d,T):
    mu=m*mXe/(m+mXe); dd=0.5*(d+4.05e-10)
    return 3/(8*dd*dd)*np.sqrt(k*300/(2*np.pi*mu))*(T/300)**0.75
print("\nDiffusion-limited escape through Xe at homopause (r~100 km, T=190 K), per unit mixing ratio:")
rh=100e3; gh=GM/rh**2
for nm,m,d in [("O",16,2.9e-10),("CO",28,3.7e-10),("O2",32,3.46e-10),("CO2",44,3.3e-10),("H2O",18,2.65e-10),("H2",2,2.9e-10),("H",1,2.5e-10)]:
    b=bpar(m*amu,d,190.); Phi=b*(mXe-m*amu)*gh/(k*190.)
    print(f" {nm}: b={b:.2e} m-1s-1, Phi_dl/x={Phi:.2e} m-2s-1 -> {Phi*4*np.pi*rh**2*m*amu:.3g} kg/s per unit x  (x=0.01: {0.01*Phi*4*np.pi*rh**2*m*amu:.3g} kg/s)")
# inventories
for nm,m,x in [("O2",32,0.01),("CO2",44,0.01),("CO2",44,0.001)]:
    Minv=Matm*x*m/131.29; print(f" inventory {nm} x={x}: {Minv:.2e} kg")
# ---- Q4: infall energetics and hydrate ----
print("\n== Q4 ==")
for v in [800,1000]: print(f" ring infall {v} m/s: KE {0.5*v*v/1e6:.2f} MJ/kg = {0.5*v*v/(g0*R):.2f} x Xe binding; < ice vaporisation ~2.8 MJ/kg")
for v in [40e3,64e3]: print(f" heliocentric {v/1e3:.0f} km/s: KE {0.5*v*v/1e6:.0f} MJ/kg = {0.5*v*v/(g0*R):.0f} x Xe binding")
Hs=k*310/(mXe*g0); cap=Hs/(2*R)*Matm; Ecap=cap*g0*R
print(f" surface scale height {Hs/1e3:.2f} km; tangent-plane cap mass {cap:.2e} kg ({cap/Matm*100:.2f}% atm); energy {Ecap:.2e} J")
for v in [40e3,64e3]:
    m=Ecap/(0.5*v*v); print(f"   impactor with that KE at {v/1e3:.0f} km/s: {m:.2e} kg, radius {(3*m/(4*np.pi*2000))**(1/3):.0f} m (rho 2000)")
print(" column mass",1e6/g0,"kg/m2 -> icy bodies with rho*a < ~1e5 kg/m2 (a < ~50 m) are stopped in the atmosphere")
mh=131.29+5.75*18.015; fx=131.29/mh
a=11.86e-10; rho=(8*131.29+46*18.015)*amu/a**3
print(f" Xe hydrate: M={mh:.1f} g/mol, Xe mass fraction {fx:.3f}, density (sI, a=11.86 A, full) {rho:.0f} kg/m3")
for lab,Md in [("budget 0.055 kg/s",Bud),("0.3 kg/s",0.3),("1 kg/s",1),("10 kg/s",10),("100 kg/s",100)]:
    m=Md*3e8*yr/fx; r=(3*m/(4*np.pi*rho))**(1/3)
    print(f"  replace {lab:18s} over 300 Myr: Xe {Md*3e8*yr:.2e} kg ({Md*3e8*yr/Matm:.2g} atm), hydrate {m:.2e} kg, moon radius {r/1e3:.1f} km")
m=Matm/fx; print(f"  whole atmosphere as hydrate: {m:.2e} kg, radius {(3*m/(4*np.pi*rho))**(1/3)/1e3:.1f} km")
# Roche, Hill, tides
print(" fluid Roche (rho_m=1870):",2.44*R*(5530/1870)**(1/3)/1e3,"km; rigid:",1.26*R*(5530/1870)**(1/3)/1e3,"km")
for P in [3,7]:
    Om=2*np.pi/(P*86400); rH=(GM/(3*Om**2))**(1/3)
    print(f"  P={P} d: Hill {rH/1e3:.0f} km ({rH/R:.0f} R); stable prograde <~0.45 rH = {0.45*rH/1e3:.0f} km; synchronous orbit (if locked) {(GM*(P*86400)**2/(4*np.pi**2))**(1/3)/1e3:.0f} km")
k2=1.5/(1+19*5e10/(2*5530*g0*R)); print(" planet k2 (rigid, mu=5e10)",k2)
for Q in [10,100]:
    for mm in [1e15,1e16,1e17]:
        for a0 in [400e3,1000e3]:
            C=3*k2/Q*(mm/Mp)*R**5*np.sqrt(GM); arc=222e3
            t=(2/13)*(a0**6.5-arc**6.5)/C
            print(f"  tidal decay Q={Q} m={mm:.0e} kg from {a0/1e3:.0f} km to Roche: {t/yr:.2e} yr")
# drag on ring particles near Roche: density from model needed; use range
for rhog in [1e-9,1e-10,1e-11,1e-12]:
    v=np.sqrt(GM/200e3); s=1870*0.01
    print(f"  1-cm particle at 200 km, gas density {rhog:.0e} kg/m3: drag decay time ~ {s/(rhog*v)/yr:.2e} yr")
# sublimation
def psat(T): return np.exp(28.868-6132.9/T)  # ice, Pa (approx fit; memory)
for T in [130,150,170,200,220,250]:
    J=psat(T)*np.sqrt(18.015*amu/(2*np.pi*k*T)); print(f"  ice T={T}: psat {psat(T):.2e} Pa, vacuum sublimation {J:.2e} kg/m2/s = {J/917*yr*1e3:.3g} mm/yr")
for S in [700,1361,2000]:
    print(f"  energy-limited sublimation at {S} W/m2 (A=0.5): {S*0.5/2.83e6:.1e} kg/m2/s; fast-rotator T_eq (A=0.6) {(S*0.4/(4*5.67e-8))**0.25:.0f} K")
# Xe hydrate dissociation pressure extrapolation (Clausius-Clapeyron below 273 K, dH~ 24 kJ/mol Xe for H->ice+gas; memory)
for T in [150,180,210,240,273]:
    print(f"  Xe hydrate dissociation pressure ~{1.5e5*np.exp(-24000/8.314*(1/T-1/273.15)):.2e} Pa at {T} K")
XeH=1.7e-10; OH=4.9e-4
print(f" cosmic Xe/H2O <= {XeH/(OH/2):.1e} (half of O in water) vs hydrate 1/5.75={1/5.75:.3f}: enrichment {1/5.75/(XeH/(OH/2)):.1e}x")
print(f" planet: Xe atm/planet mass {Matm/Mp:.1e}; solar Xe mass fraction {XeH*131.29*0.711:.1e}; solar rock fraction ~0.005 -> Xe/rock {XeH*131.29*0.711/0.005:.1e}; required {Matm/Mp:.1e} ({Matm/Mp/(XeH*131.29*0.711/0.005):.0f}x solar, all Xe captured)")
# ---- Q5 ----
print("\n== Q5 thin atmosphere ==")
def jeans_thin(m,T,sig=4e-19):
    l=GM*m*amu/(k*T*R); H=R/l; n=1/(sig*H); v0=np.sqrt(2*k*T/(m*amu))
    return l, n*v0/(2*np.sqrt(np.pi))*(1+l)*np.exp(-l)*A*m*amu
for nm,m in [("CO2",44),("N2/CO",28),("O2",32),("H2O",18),("O",16),("Xe",131.29)]:
    print(" ",nm,"  ".join(f"T={T}: lam={jeans_thin(m,T)[0]:.1f} Jeans(exobase at surface) {jeans_thin(m,T)[1]:.1e} kg/s" for T in [200,250,350]))
out=9.5e3*Mp/5.97e24; print(f" Earth CO2 outgassing ~9.5e3 kg/s scaled by mass -> {out:.1e} kg/s")
for J in [1e-6,1e-5]:
    for S in [out,10*out,1.0]:
        N=S/(44*amu*J*A); p=N*44*amu*g0
        print(f"  photolysis-limited steady CO2: J={J:.0e}/s supply {S:.2g} kg/s -> column {N:.1e} m-2, p={p:.1e} Pa")
print(f" FUV photolysis upper bound loss (1e16 ph/m2/s dayside, CO2 lost as CO+O): {1e16*np.pi*R**2*44*amu:.2g} kg/s")
# water vapour Parker wind & bolometric limit
for T in [250,280]:
    m=18.015*amu; cs=np.sqrt(k*T/m); rs=GM/(2*cs**2); l0=GM*m/(k*T*R)
    p0=611*np.exp(5420*(1/273.15-1/T)); rho0=p0*m/(k*T)
    rhos=rho0*np.exp(-l0*(1-R/rs)-0.5)
    print(f"  H2O vapour over ocean T={T}: p={p0:.0f} Pa lam0={l0:.1f} sonic r={rs/R:.1f}R Parker Mdot={4*np.pi*rs**2*rhos*cs:.1e} kg/s")
Sabs=240*A; print(f"  bolometric cap (240 W/m2 absorbed): {Sabs/(2.5e6+g0*R):.1e} kg/s; 1-km global ocean {1000*1000*A:.1e} kg lasts {1000*1000*A/(Sabs/(2.5e6+g0*R))/yr:.0f} yr at 100% / {100*1000*1000*A/(Sabs/(2.5e6+g0*R))/yr:.0f} yr at 1%")
for H_ in [5e-12,1.5e-11]:
    q=H_*Mp/A; print(f"  radiogenic {H_:.0e} W/kg -> {q:.1e} W/m2; conductive ice shell for dT=150 K, k=3: {3*150/q/1e3:.0f} km (planet R=63.5 km)")
