# Schranken und Frage 1 (Bandfluss 130-175 nm), reines Python
import math
h=6.62607015e-34; c=2.99792458e8; k=1.380649e-23; sig=5.670374e-8; u=1.66053907e-27
T_s=5500.0; M_s=1.77e25; R_s=15.7e6; L_s=1.6e23
a=2.41e9
G=100*6.674e-11
R_p=63.5e3; g_p=9.81
Omega_rot=None

def planck_l(lam,T):
    x=h*c/(lam*k*T)
    if x>700: return 0.0
    return 2*h*c*c/lam**5/(math.expm1(x))

def band_frac(l1,l2,T,n=20000):
    # log-spaced Simpson
    a1,b1=math.log(l1),math.log(l2)
    N=n if n%2==0 else n+1
    hstep=(b1-a1)/N
    s=0.0
    for i in range(N+1):
        lam=math.exp(a1+i*hstep)
        w=1 if i in (0,N) else (4 if i%2 else 2)
        s+=w*planck_l(lam,T)*lam   # d(ln lam)=dlam/lam
    integ=s*hstep/3
    return integ*math.pi/(sig*T**4)   # Anteil am Gesamtstrahlungsfluss sigma T^4 (pi B_lambda)

# --- Stern-Konsistenz ---
F_s=sig*T_s**4
L_check=4*math.pi*R_s**2*F_s
print("Stern: sigma T^4 =%.4e W/m2, L=4piR^2 sigT^4 = %.4e W (Eingabe 1.6e23)"%(F_s,L_check))
print("Stern Oberflaechengravitation g_s=GM/R^2 = %.1f m/s^2 (mit G=100*G)"%(G*M_s/R_s**2))
print("Stern Mittlere Dichte rho = %.1f kg/m3"%(M_s/(4/3*math.pi*R_s**3)))

# --- Planet ---
M_p=g_p*R_p**2/G
v_esc=math.sqrt(2*G*M_p/R_p)
print("Planet: M_p = gR^2/G = %.3e kg, v_esc = %.1f m/s"%(M_p,v_esc))

# --- Bahn ---
GM_s=G*M_s
P_orb=2*math.pi*math.sqrt(a**3/GM_s)
print("Bahn: P_orb = %.3e s = %.2f Tage"%(P_orb,P_orb/86400))
print("Rotation 4-6 h: Verhaeltnis P_orb/P_rot = %.0f bis %.0f"%(P_orb/(6*3600),P_orb/(4*3600)))
Finc=L_s/(4*math.pi*a**2)
print("Einstrahlung am Planeten (bolometrisch, senkrecht): %.1f W/m2"%Finc)
print("Kontrolle: sigT^4 (R/a)^2 = %.1f W/m2"%(F_s*(R_s/a)**2))

# --- Schranke fernes UV < 145 nm ---
f145=band_frac(1e-9,145e-9,T_s)
F_mean_all=Finc/4
print("\nSchranke UV<145nm: Anteil BB = %.3e"%f145)
print("  Mittel ueber Kugel (Finc/4) * Anteil = %.3e W/m2 (Grenze laut Eingabe: 4e-4)"%(F_mean_all*f145))
print("  Verhaeltnis zur Grenze = %.2f"%(F_mean_all*f145/4e-4))

# --- Frage 1 ---
print("\nFrage 1: Band 130-175 nm")
for dT in (-300,0,300):
    T=T_s+dT
    f=band_frac(130e-9,175e-9,T)
    Fp=sig*T**4*(R_s/a)**2*f   # senkrecht am Planeten
    Fmean=Fp/4
    print(" T=%5.0f K  f=%.4e  F_perp=%.4e W/m2  Mittel (Tag+Kugel)=%.4e W/m2"%(T,f,Fp,Fmean))
