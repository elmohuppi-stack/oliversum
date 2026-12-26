# Kalte Schwester (Xenon-Kondensation, Hydrat), heisse Schwester (Wasserverlust, Xenon-Halten), Glutstein (Metalle)
import numpy as np
sig=5.67e-8; k=1.380649e-23; amu=1.6605e-27
R=63.5e3; mu=9.81*R**2
# --- Xenon Dampfdruck: Clausius-Clapeyron-Fit durch Tripelpunkt (161.4 K, 0.8165 bar) und kritischen Punkt (289.7 K, 58.4 bar) [aus dem Gedaechtnis, hoch]
Ttp,ptp,Tc,pc=161.4,0.8165,289.7,58.4
B=np.log(pc/ptp)/(1/Ttp-1/Tc)
psat=lambda T: ptp*np.exp(B*(1/Ttp-1/T))
Tsat=lambda p: 1/(1/Ttp-np.log(p/ptp)/B)
print(f"Xe: B={B:.0f} K (L~{B*8.314/1e3:.1f} kJ/mol); Kontrolle Siedepunkt 1.013 bar -> {Tsat(1.01325):.1f} K (Tabelle 165.05)")
for p in (1,2,3,5,10,20): print(f"  T_sat({p} bar)={Tsat(p):.0f} K")
for T in (180,190,200,210,220,230): print(f"  p_sat({T} K)={psat(T):.2f} bar")
print("\nKalte Schwester 1.9 a0: S=609 W/m2")
S=2200/1.9**2
for A in (0.2,0.3,0.4,0.5):
    Teq=(S*(1-A)/4/sig)**0.25
    print(f"  A={A}: T_eq={Teq:.0f} K; mit Treibhaus +15..+45 K -> {Teq+15:.0f}-{Teq+45:.0f} K; Haut {Teq*2**-0.25:.0f} K")
# Pol/Nacht: Mittel minus 20-50 K
print("  Druck nach Kaltfalle (p = p_sat(T_kalt)):")
for Tk in (180,190,200,210,218): print(f"    kaelteste Stelle {Tk} K -> Luftdruck {psat(Tk):.1f} bar")
# Rayleigh-Albedo grob: Xe-Saeule
col=1e6/9.81/(131*amu); print(f"  Xe-Saeule bei 10 bar: {col:.2e} Atome/m2")
# Hydrat
print("\nXe-Hydrat (Xe*5.75 H2O, aus dem Gedaechtnis gering): Xe/H2O-Massenverh. =",round(131/(5.75*18),2))
print(f"  Wassersaeule, die 10 bar Xe (1.02e5 kg/m2) bindet: {1.02e5/(131/(5.75*18))/1000:.0f} m GEL")
p273=1.5  # bar, Zersetzungsdruck bei 273 K (Gedaechtnis, gering)
for T in (180,200,220,250):
    print(f"  Zersetzungsdruck auf Eis bei {T} K (dH~25 kJ/mol): {p273*np.exp(-25e3/8.314*(1/T-1/273)):.3f} bar")
for T in (280,290,300,310):
    print(f"  ueber fluess. Wasser {T} K (dH~65 kJ/mol): {p273*np.exp(-65e3/8.314*(1/T-1/273)):.1f} bar")
# ---- Entweichen: diffusionsbegrenzt durch Xe, und Jeans fuer Xe selbst
print("\nDiffusionsbegrenztes Entweichen durch Xenon (Koerper R 63.5 km, g 9.81):")
def bcoef(m1,m2,d1,d2,T):
    mr=m1*m2/(m1+m2)*amu; s=(d1+d2)/2*1e-10
    return 3/16*np.sqrt(2*np.pi*k*T/mr)/(np.pi*s**2)
for gas,m,d,f,col_kg in (("H2O heisse Schw. f=0.1-0.5",18,2.65,(0.1,0.5),(3e4,2.1e5)),
                         ("H2O Gruenhafen Kaltfalle f=6e-6 (220K,4bar)",18,2.65,(4e-7,6.5e-6),(3e4,2.1e5)),
                         ("O2 f=0.01",32,3.46,(0.01,0.01),(240,240))):
    T=230; b=bcoef(m,131,d,4.05,T)
    for ff in f:
        Phi=b*ff*(131-m)*amu*9.81/(k*T); mf=Phi*m*amu
        print(f"  {gas}: b={b:.2e}, f={ff:.1e}: {Phi:.2e} /m2s = {mf*3.156e7:.2e} kg/m2/a -> Vorrat {col_kg[0]:.0e}-{col_kg[1]:.0e} kg/m2 weg in {col_kg[0]/(mf*3.156e7):.1e}-{col_kg[1]/(mf*3.156e7):.1e} a")
print("\nJeans-Verlust von Xenon als Funktion der Exobasen-Temperatur (isotherme Oberluft):")
mX=131*amu; Ncol=1e6/9.81/mX; sX=4e-19
for T in (180,200,220,240,260,280,300,350):
    lam_s=mu*mX/(k*T*(R+2e3))
    # Exobase: Saeule oberhalb ~1/sigma; isotherm in 1/r: N(r) ~ N0 exp(-(lam_s-lam(r)))*(Faktor ~ r/H); grob: lam_exo = lam_s - ln(Ncol*sX)
    lam_exo=lam_s-np.log(Ncol*sX)
    if lam_exo<=1.5:
        print(f"  T={T}: lambda_Boden={lam_s:.1f}, Exobasen-lambda<=1.5 -> hydrodynamisch, Xe geht verloren"); continue
    rexo=(R+2e3)*lam_s/lam_exo; gx=mu/rexo**2; H=k*T/(mX*gx); n=1/(sX*H)
    v0=np.sqrt(2*k*T/mX); vJ=v0/(2*np.sqrt(np.pi))*(1+lam_exo)*np.exp(-lam_exo)
    flux=n*vJ*(rexo/R)**2*mX*3.156e7*1e9
    print(f"  T={T} K: lambda_Boden={lam_s:.1f}, lambda_Exo={lam_exo:.1f}, r_exo={rexo/1e3:.0f} km, Verlust {flux:.2e} kg/m2/Gyr = {flux/1.02e5*100:.2g} % der 10-bar-Luft je Gyr")
# Heisse Schwester Energie
S7=2200/0.7**2
for A in (0.3,0.5,0.7):
    Ab=S7*(1-A)/4; print(f"Heisse Schwester A={A}: absorbiert {Ab:.0f} W/m2 (Runaway ab 330+-25), T_eq {(Ab/sig)**0.25:.0f} K, Haut {(Ab/sig/2)**0.25:.0f} K")
for gel in (30,210): print(f"  Wasser {gel} m GEL -> Dampfdruck {gel*1000*9.81/1e5:.0f} bar")
# Thermische Gezeit vs. Koerpergezeit, Lamb-Resonanz
G=6.674e-9; Ms=2.96*5.972e24; a0=G*Ms/7000**2; a=0.7*a0; M=mu/G
for dpp in (1e-4,1e-3):
    dp=dpp*1e6; Gth=0.3*4*np.pi*R**4*(dp/9.81)*G*Ms/a**3
    print(f"Thermische Gezeit dp/p={dpp}: Drehmoment ~{Gth:.1e} Nm")
for kQ in (1e-4,1e-3):
    print(f"Koerpergezeit k2/Q={kQ}: {1.5*kQ*G*Ms**2*R**5/a**6:.1e} Nm")
Lz=0.33*M*R**2*2*np.pi/(5*3600); print(f"Drehimpuls bei 5 h: {Lz:.1e} -> Aenderungszeit bei 6e10 Nm: {Lz/6e10/3.156e13:.1f} Myr")
cs=170; sL=np.sqrt(6)*cs/R; print(f"Lamb-Resonanz halbtaegig: Tag ~ {2*2*np.pi/sL/60:.0f} min")
# ---- Glutstein
print("\nGlutstein 0.4 a0: S=13750 W/m2")
S4=2200/0.16
for A,e in ((0.05,0.95),(0.1,0.9),(0.2,0.85)):
    print(f"  Gestein A={A} eps={e}: Sonnenpunkt {(S4*(1-A)/(e*sig))**0.25:.0f} K")
for alpha,e in ((0.3,0.15),(0.4,0.1),(0.5,0.3)):
    print(f"  Metallsee alpha_sicht={alpha} eps_IR={e}: {(S4*alpha/(e*sig))**0.25:.0f} K (ohne Waermeabfluss)")
T0=(S4*0.9/(0.9*sig))**0.25
for n,Tm in (("Gallium",303),("Indium",430),("Zinn",505),("Bismut",545),("Thallium",577),("Cadmium",594),("Blei",601),("Zink",693),("Tellur",723),("Pb-Sn-Eutektikum",456)):
    c=(Tm/T0)**4; ang=np.degrees(np.arccos(c)) if c<1 else 0
    print(f"  {n:16s} Schmelzp. {Tm} K: fluessig bis {ang:.0f} Grad vom Sonnenpunkt ({(1-np.cos(np.radians(ang)))/2*100:.0f} % der Oberflaeche)")
# Dampfdruck: log10 p[Pa]=A-B/T aus zwei Punkten (CRC, aus dem Gedaechtnis, mittel)
vp={"Blei":((978,1),(1088,10)),"Zinn":((1497,1),(1657,10)),"Bismut":((941,1),(1041,10)),"Zink":((610,1),(670,10)),"Cadmium":((530,1),(583,10)),"Gallium":((1310,1),(1448,10)),"Indium":((1196,1),(1325,10))}
for n,((T1,p1),(T2,p2)) in vp.items():
    Bv=(np.log10(p2)-np.log10(p1))/(1/T1-1/T2); Av=np.log10(p1)+Bv/T1
    mm={"Blei":207,"Zinn":119,"Bismut":209,"Zink":65,"Cadmium":112,"Gallium":70,"Indium":115}[n]*amu
    rhom={"Blei":10.7e3,"Zinn":7.0e3,"Bismut":10.0e3,"Zink":6.6e3,"Cadmium":8.0e3,"Gallium":6.1e3,"Indium":7.0e3}[n]
    out=[]
    for T in (600,700,800,1000):
        p=10**(Av-Bv/T); J=p*np.sqrt(mm/(2*np.pi*k*T)); out.append(f"{T}K: {J/rhom*3.156e7*1e9/1e3:.1e} km/Gyr")
    print(f"  Verdampfung ins Vakuum {n:8s}: "+"; ".join(out))
gR=17.6e3; ve=np.sqrt(2*1.62*gR)
for n,m in (("Blei",207),("Zinn",119)):
    for T in (700,1000): print(f"  Jeans lambda {n} bei {T} K, v_esc {ve:.0f}: {m*amu*ve**2/(2*k*T):.2f}")
