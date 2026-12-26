import math
h=6.62607015e-34; c=2.99792458e8; k=1.380649e-23; sig=5.670374e-8; u=1.66053907e-27
T_s=5500.0; a=2.41e9; R_s=15.7e6; M_s=1.77e25; G=100*6.674e-11; M_p=5.927e18
def planck_l(lam,T):
    x=h*c/(lam*k*T)
    return 0.0 if x>700 else 2*h*c*c/lam**5/math.expm1(x)
def integ_log(fun,l1,l2,n=20000):
    a1,b1=math.log(l1),math.log(l2); hs=(b1-a1)/n; s=0.0
    for i in range(n+1):
        lam=math.exp(a1+i*hs); w=1 if i in (0,n) else (4 if i%2 else 2)
        s+=w*fun(lam)*lam
    return s*hs/3
def frac(l1,l2,T): return integ_log(lambda l: planck_l(l,T),l1,l2)*math.pi/(sig*T**4)
F_perp=sig*T_s**4*(R_s/a)**2
print("Energiebilanz: T_eq (A=0, Tagesmittel=F/4) = %.1f K (Eingabe Oberflaeche 305-320 K)"%((F_perp/4/sig)**0.25))
print("Hill-Radius Planet = %.3e m (Bahn a=%.2e m)"%(a*(M_p/(3*M_s))**(1/3),a))
f1=frac(130e-9,145e-9,T_s); f2=frac(145e-9,175e-9,T_s)
Fm=F_perp/4
print("Band 130-145 nm: f=%.3e, Mittel %.4f W/m2 | 145-175 nm: f=%.3e, Mittel %.4f W/m2"%(f1,(F_perp/4)*f1,f2,(F_perp/4)*f2))
print("Mit Schranke (130-145 nm <= 4e-4 W/m2): Band-Mittel <= %.4f W/m2 (statt %.4f)"%(4e-4+(F_perp/4)*f2, (F_perp/4)*(f1+f2)))
# Exobase-Kriterium: Knudsen 1 (lambda = H), Xe sigma ~ pi d^2 with d~4.1 A
sig_Xe=math.pi*(4.1e-10)**2; H=1743.0
n_exo=1/(math.sqrt(2)*sig_Xe*H)
print("\nXe sigma_kin ~ %.2e m2: Exobase (lambda=H) bei n ~ %.2e m-3"%(sig_Xe,n_exo))
for n in (1e16,1e18,6e19):
    print("  n=%.0e: mittlere freie Weglaenge = %.2e m (H=%d m)"%(n,1/(math.sqrt(2)*sig_Xe*n),H))
