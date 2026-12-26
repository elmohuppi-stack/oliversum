import numpy as np
G=6.674e-11*100; M=1.77e25; GM=G*M; a0=2.41e9; Rg=63.5e3; mg=9.81*Rg**2/G
print("GM",GM,"v_c(a0)",np.sqrt(GM/a0),"P d",2*np.pi*np.sqrt(a0**3/GM)/86400)
print("m_G",mg,"vesc",np.sqrt(2*G*mg/Rg),"rho",mg/(4/3*np.pi*Rg**3))
RH=a0*(mg/(3*M))**(1/3); print("Hill m",RH,"Omega*RH m/s",np.sqrt(GM/a0**3)*RH)
vc=lambda a:np.sqrt(GM/(a*a0))
for a in [0.4,0.7,1,1.9,2.6,4.25,7.5]:
    print("a",a,"v_c km/s",vc(a)/1e3,"P d",25.0*a**1.5,"T_bb K",313/np.sqrt(a))
# Hohmann-type minimum v_inf at Grünhafen from source orbit a_s
for a in [0.4,0.7,1.9,2.6,4.25]:
    at=(1+a)/2; v=np.sqrt(GM*(2/a0-1/(at*a0))); print("a_s",a,"min v_inf at G km/s",abs(v-vc(1))/1e3,"v_imp",np.hypot(v-vc(1),1116)/1e3)
# giants
mgi=1.77e22; Rgi=1.35e6; ves=np.sqrt(2*G*mgi/Rgi); print("giant vesc km/s",ves/1e3,"rho",mgi/(4/3*np.pi*Rgi**3))
for a in [4.25,7.5]:
    print("giant a",a,"Safronov Theta",ves**2/2/vc(a)**2,"Hill AU-a0",a*(mgi/3/M)**(1/3))
# resonances of giant 1 at 4.0..4.5
for ag in [4.0,4.25,4.5]:
    print("giant",ag,{f"{p}:{q}":round(ag*(q/p)**(2/3),2) for p,q in [(2,1),(5,2),(3,1),(7,3),(4,1)]} )
# atmosphere
R=8.314;Mx=0.1313;T=310;P=1e6
print("rho_Xe ideal",P*Mx/(R*T),"H",R*T/(Mx*9.81),"c_s",np.sqrt(5/3*R*T/Mx),"cp",2.5*R/Mx,"adiab K/km",9.81/(2.5*R/Mx)*1e3)
print("M_atm",4*np.pi*Rg**2*P/9.81,"ocean depth km",9e16/1000/(4*np.pi*Rg**2)/1e3)
print("sky H/2R cap frac",2e3/(2*Rg), "Mcap Xe kg",5.2e15*2e3/(2*Rg))
print("bind per kg MJ",0.5*1116**2/1e6)
# Xe per planet mass
print("Xe/planet mass",5e15/mg, "stellar Xe mass frac ~1.7e-8; rock frac 4e-3 -> Xe/rock 4e-6; ratio",5e15/mg/4e-6)
RS=np.sqrt(1.6e23/(4*np.pi*5.67e-8*5500**4)); print("star radius km",RS/1e3, "flux W/m2 at a0",1.6e23/(4*np.pi*a0**2))
