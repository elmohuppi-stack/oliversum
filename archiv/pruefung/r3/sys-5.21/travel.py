import math
G=6.674e-11*100; ME=5.972e24; day=86400; sig=5.67e-8
vesc0=1116; S0=2200
def run(v0,T0d):
    T0=T0d*day; a0=v0*T0/(2*math.pi); mu=v0**2*a0
    print(f"\n== Lauf {v0/1e3:.0f} km/s, Jahr {T0d} d: Leuchtkörper {mu/G/ME:.2f} ME, a0={a0/1e9:.2f} Mio km")
    print(" a/a0   a[Mio km]  T_eq[K] Jahr[d]  v[km/s] | Abflug Boden  vinf_an  Flug[d] Fenster[d]")
    for r in (0.35,0.55,0.75,1,1.4,2,3,4.5,7):
        a=r*a0; v=math.sqrt(mu/a); P=2*math.pi*a/v/day
        Teq=(S0/r**2*0.7/(4*sig))**0.25
        if r==1: print(f" {r:4.2f} {a/1e9:8.2f}  {Teq:6.0f}  {P:6.1f}  {v/1e3:5.2f} | Grünhafen"); continue
        at=(a0+a)/2; v1=math.sqrt(mu*(2/a0-1/at)); v2=math.sqrt(mu*(2/a-1/at))
        vi1=abs(v1-v0); vi2=abs(v-v2); dep=math.sqrt(vi1**2+vesc0**2)
        tof=math.pi*math.sqrt(at**3/mu)/day; syn=1/abs(1/P-1/T0d)
        print(f" {r:4.2f} {a/1e9:8.2f}  {Teq:6.0f}  {P:6.1f}  {v/1e3:5.2f} |   {dep/1e3:5.2f}      {vi2/1e3:5.2f}  {tof:6.1f}  {syn:6.1f}")
for v0,T in ((6,20),(7,25),(8,30)): run(v0*1e3,T)
