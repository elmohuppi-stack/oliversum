import numpy as np
L=1.6e23; sig=5.670374e-8; a0=2.41e9; A=0.3
S0=L/(4*np.pi*a0**2)
T0=(S0*(1-A)/(4*sig))**0.25
print("S0 = %.0f W/m2, T_eq(e=0,A=0.3) = %.1f K"%(S0,T0))
print("e     S_peri   S_apo   (Sp-Sa)/S0   dT_eq peri-apo [K]   Tmax/Tmin [K]   mittl. Fluss 1/sqrt(1-e^2)-1   dT_mean [K]")
for e in (0.005,0.0116,0.02,0.0335,0.0555,0.06,0.10):
    Sp=S0/(1-e)**2; Sa=S0/(1+e)**2
    Tp=(Sp*(1-A)/(4*sig))**.25; Ta=(Sa*(1-A)/(4*sig))**.25
    fm=1/np.sqrt(1-e*e)-1; dTm=T0*((1+fm)**.25-1)
    print("%.4f %7.0f %7.0f   %.3f      %6.2f            %.1f/%.1f        %.5f   %.3f"%(e,Sp,Sa,(Sp-Sa)/S0,Tp-Ta,Tp,Ta,fm,dTm))
# Zeitskala: e oszilliert zwischen ~0 und e_max mit Periode P (nur Planet-3-Eigenmode). Max. Aenderungsrate de/dt ~ pi*e_max/P
for emax,P in ((0.0116,6842),(0.0335,6842),(0.0555,6842),(0.007,2462),(0.0309,2462)):
    print("e_max %.4f, P %d yr: max |de/dt| ~ %.1e /yr -> d(Tperi-Tapo)/dt ~ %.2f K per 1000 yr"%(emax,P,np.pi*emax/P, 2*T0*0.5*2*np.pi*emax/P*1000/ (2*np.pi) *0+ (T0*0.25*4*np.pi*emax/P)*1000))
print("Waermeinertia 10 bar Xe: c_p(Xe)=158 J/kg/K, Saeulenmasse p/g=1e6/9.8: tau_rad ~ cp*p/g/(4 sigma T^3) = %.1e s = %.0f d = %.1f Umlaeufe"%(158*1e6/9.8/(4*sig*T0**3),158*1e6/9.8/(4*sig*T0**3)/86400,158*1e6/9.8/(4*sig*T0**3)/86400/25.03))
print("g(Gruenhafen) = G'M/R^2 = %.2f m/s2"%(6.674e-9*5.93e18/(63.5e3)**2))
