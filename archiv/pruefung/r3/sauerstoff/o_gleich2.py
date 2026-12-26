"""Sauerstoff-Gleichgewicht unter Option A, Erweiterung auf 175–203 nm (Schritt 0.1, 15. Dezember 2026).

Quellen (CfA, lweb.cfa.harvard.edu/amp/ampdata):
- 130–175,24 nm: Schumann-Runge-Kontinuum, Yoshino et al. 2005, 295 K (o2_sr_295K_yoshino2005.xsc)
- 179–203 nm: SR-Banden (1,0)–(12,0), hochaufgelöst, 300 K, Yoshino et al. 1992 (o2_sr_band_*_300K_cfa.xsc), WNO in cm⁻¹, σ in cm²
- Lücke 175,24–179,3 nm: nicht belegt. Brackets: untere Schranke σ = 0, obere Schranke σ = 2,2·10⁻¹⁹ cm² (Wert bei 175 nm)
- Herzberg-Kontinuum 200–242 nm: NICHT drin (kleiner als die Banden nach Yoshino 1992; Abschätzung 0 bis wenige %).
- Band-Linienstruktur wird über das breite Planck-Spektrum gemittelt (Linien ~0,1 cm⁻¹ breit, Flussgewichtung).
Gleichgewicht wie o_gleich.py: n_O = sqrt(J·x_O2/k3), x_O = n_O/n_tot.
"""
import math, glob
h=6.626e-34; c=2.998e8; kB=1.381e-23
Rs=15.7e6; a0=2.41e9; scale=math.pi*(Rs/a0)**2; T_UV=4500.0

def planck_lambda(lnm,T):
    l=lnm*1e-9
    return 2*h*c*c/l**5/(math.exp(h*c/(l*kB*T))-1)
def photon_density(lnm):  # photons m⁻² s⁻¹ m⁻¹ at planet
    return scale*planck_lambda(lnm,T_UV)*lnm*1e-9/(h*c)

def read_nm(path):  # (nm, σ in m²)
    out=[]
    for line in open(path):
        p=line.split()
        if len(p)==2 and p[0].replace('.','').isdigit() and False: pass
        if len(p)>=2:
            try: a=float(p[0]); b=float(p[1])
            except ValueError: continue
            out.append((a,b))
    return out

seg_cont=[]  # 130–175.24 nm, cm² in file -> m²
for a,b in read_nm('o2_sr_295K_yoshino2005.xsc'):
    seg_cont.append((a,b*1e-4))
seg_cont.sort()

bands=[]
for f in sorted(glob.glob('o2_sr_band_*_300K_cfa.xsc')):
    for line in open(f):
        p=line.split()
        if len(p)==2:
            try: wno=float(p[0]); s=float(p[1])
            except ValueError: continue
            bands.append((1e7/wno, s*1e-4))
bands=sorted(set(bands))

def integrate(pts):
    J=0.0; Phi=0.0; E=0.0
    for (l1,s1),(l2,s2) in zip(pts,pts[1:]):
        dl=abs(l2-l1)*1e-9; lm=0.5*(l1+l2); s=0.5*(s1+s2)
        ph=photon_density(lm)*dl
        J+=s*ph; Phi+=ph; E+=ph*h*c/(lm*1e-9)
    return J,Phi,E

J1,P1,E1=integrate(seg_cont)
J2,P2,E2=integrate(bands)
print(f"130,04–175,24 nm (Kontinuum): J = {J1:.3e} s⁻¹, Energie {E1:.4e} W/m²")
print(f"{bands[0][0]:.2f}–{bands[-1][0]:.2f} nm (Banden, 300 K): J = {J2:.3e} s⁻¹, Energie {E2:.4e} W/m²")

# Lücke 175,24 – 179,3 nm: Photonenfluss
gap=[(175.24,0),(179.3,0)]
Pg=sum(photon_density(175.24+0.05*i)*0.05e-9 for i in range(int((179.3-175.24)/0.05)))
Jg_lo=0.0; Jg_hi=2.2e-23*Pg   # σ_max 2,2e-19 cm² = 2,2e-23 m²
print(f"Lücke 175,24–179,3 nm: Photonenfluss {Pg:.3e} m⁻² s⁻¹; J_gap ∈ [0, {Jg_hi:.3e}] s⁻¹")
# Hinweis: 2,2e-19 cm² = 2,2e-23 m² (Obergrenze); im Kontinuum-Ende bei 175 nm waren 2,2e-19 cm²

Jtot_lo=J1+J2+Jg_lo
Jtot_hi=J1+J2+Jg_hi
print(f"J gesamt (130–203 nm): [{Jtot_lo:.3e}, {Jtot_hi:.3e}] s⁻¹")

x_O2=0.01
print("x_O (Gleichgewicht ohne Transport), Schranken J_lo / J_hi, rateFactor = Faktor auf k3:")
for rf in (0.1,1.0,10.0):
    for T in (200.0,300.0):
        k3=4.7e-39*(300.0/T)**2*rf
        lo=math.sqrt(Jtot_lo*x_O2/k3); hi=math.sqrt(Jtot_hi*x_O2/k3)
        cells=[]
        for n in (1e16,1e17,1e18,1e19,6e19):
            cells.append(f"{n:.0e}: {min(lo/n,2*x_O2):.2e}–{min(hi/n,2*x_O2):.2e}")
        print(f"  rf={rf:4.1f} T={T:.0f} K | "+"  ".join(cells))
