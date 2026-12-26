# Fragen 2-5 plus Zusatzschranken. Reines Python, Annahmen siehe bericht.md
import math
h=6.62607015e-34; c=2.99792458e8; k=1.380649e-23; sig=5.670374e-8; u=1.66053907e-27; R_gas=8.314462618
T_s=5500.0; a=2.41e9; R_s=15.7e6; g=9.81
m_Xe=131.293*u
T_ex=270.0
H_ex=k*T_ex/(m_Xe*g)          # Xe-Skalenhoehe bei 270 K
print("H_exo (Xe, 270 K, g=9.81) = %.1f m"%H_ex)

def planck_l(lam,T):
    x=h*c/(lam*k*T)
    if x>700: return 0.0
    return 2*h*c*c/lam**5/math.expm1(x)

def integ_log(fun,l1,l2,n=20000):
    a1,b1=math.log(l1),math.log(l2); N=n
    hs=(b1-a1)/N; s=0.0
    for i in range(N+1):
        lam=math.exp(a1+i*hs); w=1 if i in (0,N) else (4 if i%2 else 2)
        s+=w*fun(lam)*lam
    return s*hs/3

def band_frac(l1,l2,T):
    return integ_log(lambda l: planck_l(l,T),l1,l2)*math.pi/(sig*T**4)  # F_lambda = pi B_lambda

# --- Schranke 145 nm, Aufteilung ---
f130_145=band_frac(130e-9,145e-9,T_s)
F_mean=sig*T_s**4*(R_s/a)**2/4
print("Schranke: Anteil 130-145 nm = %.3e -> Mittel %.3e W/m2 (Grenze 4e-4 gesamt <145 nm)"%(f130_145,F_mean*f130_145))

# --- Fluss 130-175 nm (Frage 1, zentral) ---
f_band=band_frac(130e-9,175e-9,T_s)
F_perp=sig*T_s**4*(R_s/a)**2*f_band
Fmean_band=F_perp/4
# Photonenfluss (senkrecht, Mittel ueber Band)  Phi = (R/a)^2 * pi/(hc) * int B_l * l dl
Phi_perp=(R_s/a)**2*math.pi/(h*c)*integ_log(lambda l: planck_l(l,T_s)*l,130e-9,175e-9)
print("Band 130-175 nm: f=%.4e, F_perp=%.4f W/m2, Mittel=%.4f W/m2, Photonenfluss senkrecht=%.3e /m2/s"%(f_band,F_perp,Fmean_band,Phi_perp))

# ===== Frage 2: Obergrenze Heizung bei T_exo = 270 K =====
A_CO2=0.7; A_lo, A_hi = 0.3, 1.5     # s^-1, aus dem Gedaechtnis
nu_CO2=667.4                          # cm^-1, 01^10-Biegemode
E_CO2=h*c*nu_CO2*100                  # J
x_CO2=E_CO2/(k*T_ex)
fu_CO2=2*math.exp(-x_CO2)/(1/(1-math.exp(-x_CO2))**2)   # Biegemode g=2, Vib-Partition ~ (1-e^-x)^-2
P_CO2=A_CO2*E_CO2*fu_CO2
# atomarer O, 63 um Feinstruktur 3P1->3P2
nu_O=158.27; E_O=h*c*nu_O*100; A_O=8.91e-5
E1=nu_O; E0=226.98
Z=5+3*math.exp(-E1*1.4388/T_ex)+1*math.exp(-E0*1.4388/T_ex)
fu_O=3*math.exp(-E1*1.4388/T_ex)/Z
P_O=A_O*E_O*fu_O
print("\nKuehlung je Teilchen (T=270 K): CO2 15um: %.3e W (f_u=%.4f); O 63um: %.3e W (f_u=%.4f)"%(P_CO2,fu_CO2,P_O,fu_O))
print("Verhaeltnis P_CO2/P_O = %.2e"%(P_CO2/P_O))

def Qmax(n,xco2,xO,A=A_CO2,layer=1.0):
    q=n*(xco2*A/A_CO2*P_CO2+xO*P_O)      # W/m3
    return q*H_ex*layer                  # W/m2 absorbiert (nach Wirkungsgrad)

rows=[1e16,1e17,1e18,1e19,6e19]
print("\nTabelle Qmax (W/m2, absorbiert), zentral; Spanne ueber A_CO2 0.3-1.5 und Schichtdicke 0.5-2 H")
print("n[m-3]   | CO2 0.1%, O 1%  | CO2 0.1%, O 0.01% | CO2 0.3%, O 1%  | CO2 0.3%, O 0.01% | Spanne CO2 0.1%")
tab=[]
for n in rows:
    v=[Qmax(n,0.001,0.01),Qmax(n,0.001,0.0001),Qmax(n,0.003,0.01),Qmax(n,0.003,0.0001)]
    lo=Qmax(n,0.001,0.0001,A=A_lo,layer=0.5); hi=Qmax(n,0.001,0.0001,A=A_hi,layer=2.0)
    tab.append((n,v,lo,hi))
    print("%.0e | %.3e | %.3e | %.3e | %.3e | %.1e ... %.1e"%(n,v[0],v[1],v[2],v[3],lo,hi))
print("Eingestrahlt noetig (= Qmax/0.4): n=1e19, CO2 0.1%%: %.3e W/m2"%(Qmax(1e19,0.001,0.0001)/0.4))

# ===== Frage 4: Wellen am Boden =====
p0=1e6; T0=310.0; M_air=131.293e-3; gam=5/3
rho0=p0*M_air/(R_gas*T0)
c0=math.sqrt(gam*R_gas*T0/M_air)
print("\nBoden: rho=%.2f kg/m3, c=%.1f m/s, rho*c=%.1f"%(rho0,c0,rho0*c0))
Nbv=math.sqrt((gam-1)/gam)*g/c0      # Brunt-Vaisala (isotherm)
P_tide=5*3600.0
omega=2*math.pi/P_tide
print("Brunt-Vaisala N=%.4f rad/s (Periode %.0f s); Tide-Frequenz omega=%.2e rad/s, omega/N=%.4f"%(Nbv,2*math.pi/Nbv,omega,omega/Nbv))
print("Akustische Grenzfrequenz c/(2H) = %.3f rad/s (Periode %.0f s); Gezeit ist darunter -> keine Schallwelle"%(c0/(2*H_ex*0+2*2000.0),2*math.pi*2*2000.0/c0))
Fwave={}
for pA in (12.0,70.0):
    Fac=pA**2/(2*rho0*c0)
    Fg=Fac*omega/Nbv
    Fwave[pA]=(Fac,Fg)
    print("p=%4.0f Pa: F_akustisch (obere Schranke) = %.3e W/m2, Skalierung omega/N: %.3e W/m2"%(pA,Fac,Fg))

# Schwelle: welcher Anteil f_W der Bodenwelle muss die Oberschicht erreichen, damit Heizung > Qmax?
print("\nSchwellenanteil f* = Qmax/(0.4*F_Boden) (akustische obere Schranke)")
for n in (1e16,1e17,1e18,1e19):
    qm=Qmax(n,0.001,0.0001)
    fs=[qm/(0.4*Fwave[p][0]) for p in (12.0,70.0)]
    print("  n=%.0e: Qmax=%.2e  f*(12Pa)=%.2e  f*(70Pa)=%.2e"%(n,qm,fs[0],fs[1]))

# ===== Frage 5: Heizbilanz =====
print("\nFrage 5: UV-Heizung der Oberschicht 0.4*F_mean*(1-exp(-tau)), tau=sigXe*n*H")
for n in (1e16,1e17,1e18,1e19,6e19):
    row=[]
    for sXe in (1e-24,1e-23,1e-22):
        tau=sXe*n*H_ex
        row.append(0.4*Fmean_band*(1-math.exp(-tau)))
    print("  n=%.0e: sXe=1e-24 -> %.2e, 1e-23 -> %.2e, 1e-22 -> %.2e  | Qmax(CO2 0.1%%, O 0.01%%)=%.2e"%(n,row[0],row[1],row[2],Qmax(n,0.001,0.0001)))
print("  Obergrenze (volle Absorption): 0.4*F_mean = %.4f W/m2"%(0.4*Fmean_band))
