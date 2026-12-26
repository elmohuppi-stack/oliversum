import math
k=1.380649e-23; amu=1.66054e-27; R=63.5e3; g0=9.81; GM=g0*R*R
mXe=131.29*amu; sXe=math.pi*(4.4e-10)**2
area=4*math.pi*R*R; Mair=1e6/g0*area; budget=0.10*Mair/(300e6*3.156e7)
print(f"Budget 10 % in 300 Mio a: {budget*1e3:.0f} g/s; Bindungsenergie GM/R = {GM/R:.3g} J/kg (Erde 6,3e7)")
# (1) Xenon allein: isotherme obere Schicht ab Homopause (n_h, r_h), Exobasis wo Xe-Saeule = 1/sigma
def xe_only(T, nh=2e18, zh=42e3):
    r=R+zh; n=nh; dr=5.
    # Saeule bis unendlich, iterativ von unten: finde r mit col(r)*s = 1
    rs=[];ns=[]
    while n>1e8 and r<30*R:
        rs.append(r); ns.append(n)
        n*=math.exp(-GM*mXe/(k*T)*(1/r-1/(r+dr))); r+=dr
        # bei kleinem lambda kommt n nicht unter 1e8: Abbruch
    col=0.
    for i in range(len(rs)-1,-1,-1):
        col+=ns[i]*dr
        if col*sXe>=1:
            rx=rs[i]; nx=ns[i]; break
    else:
        return None
    lam=GM*mXe/(k*T*rx); v0=math.sqrt(2*k*T/mXe)
    phi=nx*v0/(2*math.sqrt(math.pi))*(1+lam)*math.exp(-lam)
    return rx-R, lam, phi*4*math.pi*rx*rx*mXe
print("\n(1) Xenon-Exobasis ohne Deckel aus leichtem Gas (konservativ):")
for T in (200,230,260,290,320,350,400,500,600):
    o=xe_only(T)
    if o: print(f"  T {T:4d} K: Exobasis {o[0]/1e3:6.1f} km, lambda {o[1]:5.1f}, Verlust/Budget {o[2]/budget:9.3g}")
    else: print(f"  T {T:4d} K: keine Exobasis - hydrodynamisch")
# (2) Mitreissen durch die leichten Gase (Hunten): Uebergangsmasse m_c = m_l + kT F_l/(b g x_l)
# leichtes Gas entweicht hoechstens an seiner Diffusionsgrenze durch Xe: F_dl = b x g (mXe - m_l)/(kT)
# => m_c <= mXe: Xenon wird NICHT mitgerissen (Grenzfall genau bei F = F_dl, dann Anteil 0)
print("\n(2) Mitreissen: Die leichten Gase entweichen hoechstens an ihrer Diffusionsgrenze durch das Xenon;")
print("    dann ist die Uebergangsmasse m_c <= m_Xe, und Xenon wird nicht mitgerissen (Hunten 1987).")
# (3) Energie: was das XUV koennte, wenn die Kuehlung versagt (energiebegrenzt)
print("\n(3) Energiebegrenzter Verlust  dM/dt = eps * F * pi R_x^2 / (GM/R_x), R_x = 1,2 R:")
Rx=1.2*R
for F in (0.004,0.03,0.24):
    for eps in (0.05,0.15,0.3):
        md=eps*F*math.pi*Rx*Rx/(GM/Rx)
        print(f"  XUV {F:5.3f} W/m2 eps {eps:4.2f}: {md:7.2f} kg/s = {md/budget:7.0f} x Budget; ganze Luft in {Mair/md/3.156e13:6.2f} Mio a")
# (4) Heizung gegen Kuehlung in der Heizschicht (Xe-dominiert, CO2 ~5-10 %, n ~ 1e17 m^-3)
print("\n(4) Heizung gegen CO2-Kuehlung (15 um) in der Heizschicht, n_tot 1e17 m^-3, H ~ 3 km:")
hnu=1.33e-20; A=1.35
for F,eps in ((0.004,0.15),(0.03,0.15),(0.24,0.15)):
    heat=eps*F/3e3
    for T in (300,600,900):
        for who,kex,ncoll in (("Xe-Stoesse",3e-21,1e17),("O-Stoesse (O = CO2)",1.5e-18,7e15)):
            nco2=7e15
            rate=kex*ncoll*math.exp(-960/T)   # Anregungen je CO2 und s (k in m^3/s)
            cool=nco2*rate*hnu
            print(f"  XUV {F:5.3f} T {T:4d} K {who:20s}: Kuehlung/Heizung = {cool/heat:8.3g}")
# Leitung nach unten
kap=lambda T: 5.5e-3*(T/300)**0.8
for dT in (100,300,700):
    print(f"  Waermeleitung bei dT {dT} K ueber 3 km: {kap(200+dT)*dT/3e3*1e3:.2f} mW/m2 (Heizsaeule eps F = 0,6 / 4,5 / 36 mW/m2)")
