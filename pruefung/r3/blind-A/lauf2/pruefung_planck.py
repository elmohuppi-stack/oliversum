# Unabhaengige Kontrolle: direkte numerische Integration des Planck-Spektrums (Trapez, log-Gitter)
import math
h=6.62607015e-34; c=2.99792458e8; k=1.380649e-23
def B(lam,T):
    x=h*c/(lam*k*T)
    return 2*h*c*c/lam**5/math.expm1(x) if x<700 else 0.0
def band(l1,l2,T,N=200000):
    # Integration ueber Wellenlaenge (log-Gitter), Verhaeltnis zur Gesamtleistung
    import math
    lo,hi=math.log(l1),math.log(l2)
    s=0.0; dl=(hi-lo)/N
    for i in range(N+1):
        lam=math.exp(lo+i*dl); w=0.5 if i in (0,N) else 1.0
        s+=w*B(lam,T)*lam*dl
    # Gesamtleistung sigma T^4
    sig=5.670374e-8
    return s/(sig*T**4)
for (l1,l2,T) in [(130e-9,175e-9,5500.),(130e-9,175e-9,5200.),(130e-9,175e-9,5800.),(0,145e-9,5500.)]:
    if l1==0: l1=1e-9
    print(f"{l1*1e9:.0f}-{l2*1e9:.0f} nm, T={T:.0f} K: numerisch = {band(l1,l2,T):.5e}")
