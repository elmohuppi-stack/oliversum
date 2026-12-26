# Rang 3: Haelt Xenon ueber <= 300 Mio a gegen einen sonnenartigen Stern?
# Annahmen (ausgeschrieben):
#  - Grünhafen R 63,5 km, g0 9,81, M = g0 R^2/G' (G' = 100 G); g(r) = g0 (R/r)^2
#  - 10 bar am Boden, 99 % Xe, 1 % CO2 (Faelle 0,3 % und 3 %); O aus Fotolyse am Homopause-Niveau als Anteil von CO2
#  - Temperatur: Boden 310 K, Troposphaere bis 2,5 km auf 200 K (Kaltfalle), isotherm 200 K bis zur Homopause,
#    darueber Bates-Profil T = Tex - (Tex - 200) exp(-(z - zh)/L), L = 2 Xe-Skalenhoehen an der Homopause
#  - Homopause: K = b/n (b binäre Diffusion CO2-Xe, harte Kugeln, Chapman-Enskog 1. Naeherung); K 10..1000 m^2/s
#  - darueber Diffusionsgleichgewicht je Art (eigene Skalenhoehe, mit Thermodiffusion vernachlaessigt)
#  - Exobasis: Saeule ueber r mal Stossquerschnitt der dort herrschenden Mischung = 1
#  - Xe-Verlust: Jeans an der Exobasis (Xe ist dort Spurengas); Budget: 10 % der Luft in 300 Mio a
#  - Stoffdaten aus dem Gedaechtnis (Durchmesser Xe 4,4 A, CO2 3,9 A, O 3,0 A): Stufe C
import math
k=1.380649e-23; amu=1.66054e-27
R=63.5e3; g0=9.81; GM=g0*R*R
m={'Xe':131.29*amu,'CO2':44.01*amu,'O':16.0*amu}
d={'Xe':4.4e-10,'CO2':3.9e-10,'O':3.0e-10}
def g(r): return GM/r/r
area=4*math.pi*R*R
Mair=1e6/g0*area
budget=0.10*Mair/(300e6*3.156e7)
def run(Tex,K=100.,fco2=0.01,fO=0.01,Ts=310.,Tt=200.,ztrop=2.5e3):
    # integrate upward in z with dz steps; total n with mixing until homopause
    # Chapman-Enskog b for CO2-Xe at T
    def b(T):
        mu=m['CO2']*m['Xe']/(m['CO2']+m['Xe']); d12=(d['CO2']+d['Xe'])/2
        return 3/16*math.sqrt(2*math.pi*k*T/mu)/(math.pi*d12**2)
    z=0.; P=1e6; dz=20.
    frac={'Xe':1-fco2,'CO2':fco2,'O':0.}
    mbar=sum(frac[s]*m[s] for s in frac)
    zh=None
    # below homopause
    while True:
        T=Ts-(Ts-Tt)*min(z,ztrop)/ztrop
        r=R+z; n=P/(k*T)
        if b(T)/n>=K:  # molecular diffusion wins
            zh=z; break
        P*=math.exp(-mbar*g(r)*dz/(k*T)); z+=dz
    nh=P/(k*Tt)
    ns={'Xe':nh*(1-fco2),'CO2':nh*fco2,'O':nh*fco2*fO}
    Th=Tt; L=2*k*Th/(m['Xe']*g(R+zh))
    prof=[]
    zz=zh; dz=10.
    cur=dict(ns)
    while True:
        T=Tex-(Tex-Th)*math.exp(-(zz-zh)/L)
        r=R+zz
        prof.append((zz,T,dict(cur)))
        ntot=sum(cur.values())
        if ntot<1e6 or zz>20*R: break
        # each species own scale height, T gradient term: n T = p_s, dp_s/dz = -n m g
        Tn=Tex-(Tex-Th)*math.exp(-(zz+dz-zh)/L)
        for s in cur:
            p=cur[s]*k*T; p*=math.exp(-m[s]*g(r)*dz/(k*T)); cur[s]=p/(k*Tn)
        zz+=dz
        if dz<2000 and zz-zh>50*L: dz=50.
    # exobase: column above * sigma_mix = 1 (scan from top)
    col=0.; exo=None
    for i in range(len(prof)-1,0,-1):
        zz,T,c=prof[i]; dzz=prof[i][0]-prof[i-1][0]
        ntot=sum(c.values())
        sig=sum(c[s]*math.pi*d[s]**2 for s in c)/max(ntot,1e-30)
        col+=ntot*dzz
        if col*sig>=1: exo=(zz,T,c); break
    zx,Tx,cx=exo; rx=R+zx
    lam=GM*m['Xe']/(k*Tx*rx)
    v0=math.sqrt(2*k*Tx/m['Xe'])
    phi=cx['Xe']*v0/(2*math.sqrt(math.pi))*(1+lam)*math.exp(-lam)
    rate=phi*4*math.pi*rx*rx*m['Xe']
    dom=max(cx,key=cx.get)
    return dict(zh=zh/1e3,zx=zx/1e3,Tx=Tx,lam=lam,nXe=cx['Xe'],dom=dom,rate=rate,ratio=rate/budget,
                xe_frac_exo=cx['Xe']/sum(cx.values()))
print(f"Luftmasse {Mair:.3g} kg, Budget (10 % in 300 Mio a) {budget*1e3:.1f} g/s")
print("Tex   K     CO2   O/CO2  | Homop km  Exob km  lambda  Xe-Anteil Exob  dominant  Verlust/Budget")
for K in (10,100,1000):
  for fco2 in (0.01,):
    for Tex in (300,400,500,600,700,800,1000,1300):
        r=run(Tex,K=K,fco2=fco2)
        print(f"{Tex:5d} {K:5g} {fco2:5.3f} {0.01:5.2f}  | {r['zh']:7.1f} {r['zx']:8.1f} {r['lam']:7.2f} {r['xe_frac_exo']:10.2e}  {r['dom']:4s}  {r['ratio']:10.3g}")
print("Empfindlichkeit CO2-Anteil und O (K=100):")
for fco2 in (0.003,0.03):
  for fO in (0.0,0.1,1.0):
    for Tex in (400,600,800):
        r=run(Tex,K=100,fco2=fco2,fO=fO)
        print(f"{Tex:5d} CO2 {fco2:5.3f} O/CO2 {fO:4.1f} | Exob {r['zx']:6.1f} km lam {r['lam']:5.2f} Xe {r['xe_frac_exo']:.1e} {r['dom']:4s} Verlust/Budget {r['ratio']:.3g}")
