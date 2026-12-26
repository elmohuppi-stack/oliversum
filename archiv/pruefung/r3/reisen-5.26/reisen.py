"""Reisekosten fuer die Probeeinstellung der Riesen (4,4 und 8,5 a0), Weltkarte 5.26. Eigene Rechnung, Stufe C.
Hohmann-Bahnen in der Ebene (Neigungen <= 1 Grad, Plane Change ~ 0), Planeten kreisfoermig; Start: Kreisbahn um Gruenhafen in 90 km Hoehe;
Ankunft: Einfang in eine gestreckte Ellipse (Apoapsis 0,1 Hill-Radius des Ziels) mit Zuendung im Periapsis (r_p wie unten). G = 100 x echt."""
import numpy as np
G = 6.674e-9; Ms = 1.77e25; a0 = 2.41e9; GMs = G*Ms; yr = 3.15576e7; d = 86400
Pg = 2*np.pi*np.sqrt(a0**3/GMs)
GMg = 9.81*(63.5e3)**2; rLEO = 63.5e3 + 90e3
vLEO = np.sqrt(GMg/rLEO); vesc = np.sqrt(2*GMg/rLEO)
print(f"Gruenhafen: GM {GMg:.3e}, Kreisbahn 90 km Hoehe {vLEO:.0f} m/s, Flucht von dort {vesc:.0f} m/s, Jahr {Pg/d:.2f} d")
def hohmann(a1, a2):
    at = (a1+a2)/2; v1 = np.sqrt(GMs/a1); v2 = np.sqrt(GMs/a2)
    dv1 = abs(np.sqrt(GMs*(2/a1-1/at))-v1); dv2 = abs(v2-np.sqrt(GMs*(2/a2-1/at)))
    T = np.pi*np.sqrt(at**3/GMs); return dv1, dv2, T
def leave(vinf): return np.sqrt(vinf**2+vesc**2)-vLEO
def capture(vinf, GM, rp, hill, frac=0.1):
    ra = frac*hill; vp = np.sqrt(vinf**2+2*GM/rp); a = (rp+ra)/2; ve = np.sqrt(GM*(2/rp-1/a)); return vp-ve
# Ziele: name, a (a0), Masse (kg), Radius (m), Periapsis-Faktor
ziele = [("Glutstein", 0.4, 0.03*5.93e18, 30e3, None), ("heisse Schwester", 0.7, 5.93e18, 63.5e3, None), ("kalte Schwester", 1.9, 5.93e18, 63.5e3, None),
         ("Guertel 2,6", 2.6, None, None, None),
         ("Riese 1 ALT 4,0", 4.0, 1.77e22, 1.35e6, 1.2), ("Riese 1 NEU 4,4", 4.4, 1.77e22, 1.35e6, 1.2), ("Riese 1 4,5", 4.5, 1.77e22, 1.35e6, 1.2),
         ("Riese 2 ALT 7,5 (R 1350)", 7.5, 1.77e22, 1.35e6, 1.2), ("Riese 2 NEU 8,5 (R 900 km)", 8.5, 5.3e21, 0.9e6, 1.2)]
print(f"{'Ziel':20s} {'a':>5s} {'dv Abflug':>9s} {'dv Einfang':>10s} {'Summe':>7s} {'Flug d':>7s} {'synod d':>8s}  v_inf Abflug/Ankunft  Hill-Radius  Flucht Riese")
for n, a, M, R, f in ziele:
    dv1, dv2, T = hohmann(a0, a*a0)
    out = leave(dv1)
    synod = 1/abs(1/Pg - 1/(2*np.pi*np.sqrt((a*a0)**3/GMs)))/d if True else 0
    synod = abs(1/(1/Pg - 1/(2*np.pi*np.sqrt((a*a0)**3/GMs))))/d
    line = f"{n:20s} {a:5.2f} {out:9.0f} "
    if M is None:
        # Guertel: Annaeherung an einen Brocken, Anpassung der Geschwindigkeit
        line += f"{dv2:10.0f} {out+dv2:7.0f} {T/d:7.0f} {synod:8.0f}  {dv1:.0f}/{dv2:.0f}"
    else:
        GM = G*M; rhill = a*a0*(M/(3*Ms))**(1/3)
        if f is None:   # Planet: Einfang in 1,5 Radien, Apoapsis 0,1 Hill
            rp = 1.0*R + 90e3
            c = capture(dv2, GM, rp, rhill, 0.1)
        else:
            rp = f*R; c = capture(dv2, GM, rp, rhill, 0.1)
        line += f"{c:10.0f} {out+c:7.0f} {T/d:7.0f} {synod:8.0f}  {dv1:.0f}/{dv2:.0f}  {rhill/1e3:.0f} km  {np.sqrt(2*GM/R)/1e3:.1f} km/s, g {GM/R**2:.0f} m/s2" if f else f"{c:10.0f} {out+c:7.0f} {T/d:7.0f} {synod:8.0f}  {dv1:.0f}/{dv2:.0f}  {rhill/1e3:.0f} km"
    print(line)
print("\nEinfang in 0,1 Hill-Radius, danach bis zu den Monden/Ringen: zusaetzlich 0,1-1,4 km/s je nach Mond (Weltkarte 5.21: 0,5-1,4 zum Mond)")
print("Mit Oberth-Zuendung im Periapsis 1,2 R; ohne Bremsen in der Luft (Eintritt waere v_inf,Ankunft + Flucht).")
# Gegenprobe: Hohmann Erde-Mars real
GMsun=1.327e20; a1=1.496e11; a2=1.524*a1
at=(a1+a2)/2; print("Gegenprobe Erde-Mars (real): dv1 %.0f m/s (bekannt 2,94 km/s), dv2 %.0f (bekannt 2,65), T %.0f d (bekannt 259)"%(abs(np.sqrt(GMsun*(2/a1-1/at))-np.sqrt(GMsun/a1)),abs(np.sqrt(GMsun/a2)-np.sqrt(GMsun*(2/a2-1/at))),np.pi*np.sqrt(at**3/GMsun)/d))
