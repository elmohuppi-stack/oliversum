import numpy as np
G=6.674e-9; Gr=6.674e-11; M0=1.77e25; a0=2.41e9; L=1.6e23; sig=5.670374e-8; kB=1.380649e-23; amu=1.66054e-27
ME=5.972e24; RE=6.371e6; yr=3.15576e7
print("Skalierung: G'=100G  => Struktur identisch zu realem Planeten M_real=1000*M, R_real=10*R (gleiche rho(P), P(r/10) ); v_esc,T,H/R unveraendert")
def Rcore(Mr,kind):   # real-equivalent core radius [R_E], Mr in M_E
    if kind=="rock": return Mr**0.27      # Zeng+2016/2019 Earth-like, aus dem Gedaechtnis (mittel)
    if kind=="ice":  return 1.40*Mr**0.27 # ~50% Wasser/50% Gestein (grob, aus dem Gedaechtnis, gering-mittel)
def Renv(Mr,f,S,age=1.0): # Lopez&Fortney 2014 Eq.~3, aus dem Gedaechtnis (mittel): R_env=2.06 R_E M^-0.21 (f/5%)^0.59 (F/F_E)^0.044 (age/5Gyr)^-0.18 ; Gyr-Alter 1 Gyr..4.5
    return 2.06*Mr**-0.21*(f/0.05)**0.59*S**0.044*(age/5.0)**-0.18
print("\nMasse-Radius (reales Aequivalent, dann /10 fuer G'=100G):")
print("%-7s %-8s %-6s %-9s | R_real[R_E]  R_fake[km]"%("mu","M[kg]","M_E,eq","Kern"))
for mu in (1e-4,3e-4,1e-3,3e-3):
    M=mu*M0; Mr=M*1000/ME
    for kind in ("rock","ice"):
        row=[]
        for f in (0.0,0.01,0.03,0.10,0.20):
            S=1.6/ (4.5**2)/1.0 *  (1/1.0)   # Einstrahlung/Erdwert ~ (S0=2191 W/m2=1.6 S_E) bei a=4.5 -> /4.5^2
            R=Rcore(Mr,kind)+ (Renv(Mr,f,S) if f>0 else 0)
            row.append(R*RE/10/1e3)
        print("%-7.0e %-8.2e %-6.2f %-5s     "%(mu,M,Mr,kind)+"  ".join("f=%2d%%: %6.0f km"%(f,r) for f,r in zip((0,1,3,10,20),row)))
print("\nEntweichen (Jeans), v_esc aus Radius R (km) und M; T_eq=(L(1-A)/(16 pi sig a^2))^.25, A=0.3 ; Exobasis ueber 1 Skalenhoehe-Spanne  R_exo~R*(1+ 5H/R) -> hier 1.1R")
def Teq(a,A=0.3): return (L*(1-A)/(16*np.pi*sig*(a*a0)**2))**0.25
def jeans(M,R,T,m,sigma=3e-19):
    Rx=1.1*R; g=G*M/Rx**2; H=kB*T/(m*amu*g); n=1/(sigma*H); v0=np.sqrt(2*kB*T/(m*amu)); lam=G*M*m*amu/(kB*T*Rx)
    flux=n*v0/(2*np.sqrt(np.pi))*(1+lam)*np.exp(-lam)   # 1/m2/s
    mdot=4*np.pi*Rx**2*flux*m*amu
    return lam,mdot*1e9*yr
print("%-7s %-5s %-6s %-8s %-7s | T_eq | lam(H2) at T=Teq,2Teq,4Teq | loss H2 in 1Gyr [kg] at 2Teq,4Teq | envelope mass @f=3%% kg"%("mu","a","R_km","vesc","M"))
for mu,R,a in [(1e-4,500e3/1e3*1e3,9),(1e-4,900e3,9),(3e-4,1000e3,8),(1e-3,1300e3,4.5),(1e-3,1900e3,4.5),(1e-3,1900e3,9),(3e-3,2000e3,4.5),(3e-3,2300e3,8.0),(3e-3,2300e3,9)]:
    M=mu*M0; ve=np.sqrt(2*G*M/R); T=Teq(a)
    lam=[jeans(M,R,k*T,2.016)[0] for k in (1,2,4)]
    loss=[jeans(M,R,k*T,2.016)[1] for k in (2,4)]
    print("%-7.0e %-5.1f %-6.0f %-8.0f %-7.1e | %5.0f K | %6.1f %6.1f %6.1f | %9.2e %9.2e | %8.1e"%(mu,a,R/1e3,ve,M,T,*lam,*loss,0.03*M))
print("\nBondi-Radius GM/(2cs^2), cs=sqrt(kT/(2.3 amu)) at Teq vs. Hill-Radius (a(mu/3)^(1/3)) vs R:")
for mu,a,R in [(1e-4,9,0.9e6),(1e-3,4.5,1.9e6),(3e-3,4.5,2.3e6)]:
    M=mu*M0; T=Teq(a); cs=np.sqrt(kB*T/(2.3*amu)); print(" mu %.0e a %.1f: R_B=%.2e m, R_Hill=%.2e m, R=%.1e m, c_s=%.2f km/s, v_esc/c_s=%.1f"%(mu,a,G*M/(2*cs**2),a*a0*(mu/3)**(1/3),R,cs/1e3,np.sqrt(2*G*M/R)/cs))
print("\nT_eq(a) with A=0.3:",{a:round(Teq(a),1) for a in (1,4,4.5,5.2,8,9,10)})
print("Flux S(a=1)=%.0f W/m2, S(4.5)=%.0f, S(9)=%.0f"%(L/(4*np.pi*a0**2),L/(4*np.pi*(4.5*a0)**2),L/(4*np.pi*(9*a0)**2)))
# energy limited XUV (solar-like early-sun XUV at 1AU ~5e-3 W/m2 *(here L ratio 0.4 Lsun->0.4)
for mu,R,a in [(1e-4,0.9e6,9),(1e-3,1.9e6,4.5),(1e-3,1.9e6,9)]:
    M=mu*M0; F=5e-3*(L/3.83e26)*(1.496e11/(a*a0))**2
    md=0.1*np.pi*F*R**3/(G*M)
    print("XUV energy-limited (angenommen solarer XUV-Fluss! Setzung 'keine Korona' => real viel kleiner): mu %.0e a %.1f: Mdot %.2e kg/s -> %.1e kg/Gyr (= %.1e of M)"%(mu,a,md,md*1e9*yr,md*1e9*yr/M))


print("\nExobasis-Temperatur, bei der der Jeans-Parameter lam(H2)=3 (Blow-off-Regime), 6 und 15 wird; Verhaeltnis zu T_eq; Jeans-Verlust bei lam=15 in 1 Gyr:")
for mu,R,a in [(1e-4,0.9e6,9),(1e-4,0.5e6,9),(3e-4,1.0e6,8),(1e-3,1.3e6,4.5),(1e-3,1.9e6,4.5),(3e-3,2.0e6,4.5)]:
    M=mu*M0; Rx=1.1*R
    T=lambda X: G*M*2.016*amu/(kB*X*Rx)
    print(" mu %.0e R %.0f km a %.1f: v_esc %.1f km/s, T_eq %.0f K | T(lam=3)=%.0f K (%.1fx), T(lam=6)=%.0f K (%.1fx), T(lam=15)=%.0f K (%.1fx); Verlust bei lam=15: %.1e kg/Gyr vs 3%% Huelle %.1e"%(mu,R/1e3,a,np.sqrt(2*G*M/R)/1e3,Teq(a),T(3),T(3)/Teq(a),T(6),T(6)/Teq(a),T(15),T(15)/Teq(a),jeans(M,R,T(15),2.016)[1],0.03*M))
