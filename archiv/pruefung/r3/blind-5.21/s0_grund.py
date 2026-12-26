# Grunddaten des Systems (Setzungen + abgeleitete Groessen)
import numpy as np
G = 6.674e-9; ME = 5.972e24; AU_d = 86400.0
Ms = 2.96*ME; GMs = G*Ms
v0 = 7000.0; a0 = GMs/v0**2; P0 = 2*np.pi*a0/v0
R = 63.5e3; g = 9.81; rho = 5514
M = g*R**2/G; mu = G*M
print(f"M_Stern={Ms:.3e} kg GM={GMs:.3e}")
print(f"a0={a0:.4e} m = {a0/1.496e11:.4f} AE, P0={P0/AU_d:.2f} d")
print(f"Gruenhafen M={M:.3e} kg, mu={mu:.3e}, g(rho)={4/3*np.pi*G*rho*R:.2f}")
print(f"v_esc={np.sqrt(2*mu/R):.0f} m/s, v_kreis Boden={np.sqrt(mu/R):.0f} m/s")
rH = a0*(M/(3*Ms))**(1/3); print(f"Hill-Radius={rH/1e3:.0f} km = {rH/R:.0f} R")
for T in (4,5,6):
    rs = (mu*(T*3600)**2/(4*np.pi**2))**(1/3); print(f"Synchronbahn Tag {T} h: {rs/1e3:.0f} km ({rs/R:.1f} R)")
print(f"Roche fluessig (gleiche Dichte) 2.44R={2.44*R/1e3:.0f} km, starr 1.26R={1.26*R/1e3:.0f} km")
print(f"Breakup-Periode: {2*np.pi/np.sqrt(mu/R**3)/60:.1f} min")
# Fluss
for x in (0.4,0.7,1.0,1.9,2.6,4,7.5):
    S = 2200/x**2
    print(f"a={x} a0: S={S:.0f} W/m2, v_kreis={v0/np.sqrt(x)/1e3:.2f} km/s, P={P0*x**1.5/AU_d:.1f} d")
# Leuchtkraft
L = 2200*4*np.pi*a0**2; Rs = np.sqrt(L/(4*np.pi*5.67e-8*5500**4))
print(f"L={L:.3e} W = {L/3.828e26:.4f} Lsun, Radius Leuchtkoerper={Rs/1e3:.0f} km, Winkel von GH {2*Rs/a0*57.3:.2f} deg")
