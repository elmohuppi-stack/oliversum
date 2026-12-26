"""Sauerstoff-Gleichgewicht unter Spektrum-Option A (Spieler 13.12.2026, T_UV 4500 K).

Quelle des Wirkungsquerschnitts: CfA-Tabelle der Schumann-Runge-Kontinuum-Messung von Yoshino et al. 2005,
J. Mol. Spectrosc. 229, 238 (295 K), Datei o2_sr_295K_yoshino2005.xsc (Stufe A für σ).
Spektrum: Planck 4500 K, auf den Leuchtkörper skaliert wie planetBandFlux (weltkarte, Abschätzung A).

Modell (Box, stationär): O₂ + hν → 2 O (Rate J); 2 O + M → O₂ + M (k3 = 4.7e-33 cm⁶/s·(300/T)², M = Hauptgas Xenon,
Rate des Xenons unbekannt, Faktor rateFactor). Stationär: x_O² = x_O2·J/(k3·n_M) ... hier mit n_M = n_tot:
n_O² = J·n_O2/(k3·n_M)  →  x_O = sqrt(x_O2·J/(k3·n_tot)), gedeckelt bei 2·x_O2 (vollständige Spaltung).

ACHTUNG Grenzen: nur 130–175 nm (Tabellenbereich). 175–200 nm (SR-Banden, Herzberg) liegt NICHT drin, obwohl dort
mehr Fluss liegt (0,073 W/m² bei 4500 K gegen 0,013). Optische Dicke oberhalb der Schicht: τ ≪ 1 bis ~0,6 Pa (nicht eingerechnet).
"""
import math
h=6.626e-34; c=2.998e8; kB=1.381e-23
Rs=15.7e6; a0=2.41e9; scale=math.pi*(Rs/a0)**2
T_UV=4500.0

# Tabelle einlesen (Wellenlänge nm, σ cm²)
rows=[]
for line in open('o2_sr_295K_yoshino2005.xsc'):
    p=line.split()
    if len(p)==2:
        try: rows.append((float(p[0]),float(p[1])))
        except ValueError: pass
rows.sort()
def planck_lambda(lnm,T):  # W/(m²·m·sr) spectral radiance
    l=lnm*1e-9
    return 2*h*c*c/l**5/(math.exp(h*c/(l*kB*T))-1)

# Photonenfluss am Planeten je Wellenlänge (Photonen/(m²·s·m)), Planck nach planetBandFlux-Skalierung
def photon_density(lnm):
    return scale*planck_lambda(lnm,T_UV)*lnm*1e-9/(h*c)   # Photonen m⁻² s⁻¹ m⁻¹

# J = ∫ σ(λ) · Photonenfluss dλ (σ in m²)
J=0.0; F_band=0.0; Fe=0.0
lo,hi=rows[0][0],rows[-1][0]
for (l1,s1),(l2,s2) in zip(rows,rows[1:]):
    dl=abs(l2-l1)*1e-9; lm=0.5*(l1+l2)
    sig=0.5*(s1+s2)*1e-4          # cm² -> m²
    phot=photon_density(lm)
    J+=sig*phot*dl
    F_band+=planck_lambda(lm,T_UV)*scale*dl
    Fe+=phot*(h*c/(lm*1e-9))*dl
print(f"Band {lo:.2f}–{hi:.2f} nm: Energie {Fe:.4e} W/m² (Planck-Modell), J = {J:.3e} s⁻¹ (unattenuiert)")
print(f"Gewichtete Mittelwerte: σ_eff = {J/ (sum(photon_density(0.5*(a+b))*abs(b-a)*1e-9 for (a,_),(b,_) in zip(rows,rows[1:]))):.3e} m²")

# Gleichgewicht: n_O² = J·n_O2/(k3·n_M), n_O2 = x_O2·n_tot, n_M ≈ n_tot  ⇒  n_O = sqrt(J·x_O2/k3), x_O = n_O/n_tot
# (k3 = 4.7e-33 cm⁶/s·(300/T)² = 4.7e-39 m⁶/s·(300/T)²; M = Hauptgas Xenon, Rate unbekannt, rateFactor)
x_O2=0.01
print("Sauerstoff-Gleichgewicht (x_O in Volumenanteil), rateFactor = Faktor auf k3:")
for rf in (0.1,1.0,10.0):
  for T in (200.0,300.0):
    k3=4.7e-39*(300.0/T)**2*rf
    nO=math.sqrt(J*x_O2/k3)
    row=[]
    for n in (1e16,1e17,1e18,1e19,6e19):
        row.append(f"{n:.0e}: {nO/n:.2e}")
    print(f"  rf={rf:4.1f} T={T:.0f} K  |  " + "  ".join(row))
