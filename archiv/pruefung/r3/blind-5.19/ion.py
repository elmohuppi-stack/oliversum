import numpy as np
k=1.380649e-23; amu=1.66054e-27; mXe=131.29*amu; R=63.5e3; GM=9.81*R**2; mp=1.6726e-27
Bud=0.0549
Pdyn_E=1.5e-9  # Pa, Earth typical solar wind dynamic pressure (memory: 1-2 nPa)
vsw=4e5
for F in [0.004,0.03,0.2]:
    phot=F/(25*1.602e-19)    # photons/m2/s, mean XUV photon 25 eV (assumption)
    J=phot*3e-21*1.5         # photoionisation*1.5 for electron impact + charge exchange
    for rexo in [150e3,250e3]:
        Nexo=1/5.2e-19
        prod=Nexo*J*np.pi*rexo**2*mXe       # ions/s produced above Xe exobase (dayside), kg/s
        for fP in [2,6]:
            mom=fP*Pdyn_E*np.pi*rexo**2/np.sqrt(2*GM/rexo)
            # energy argument with Mars-like efficiency 1e-4..1e-2 of SW kinetic power on cross-section
            Psw=0.5*fP*Pdyn_E*vsw*np.pi*rexo**2
            Eesc=GM*mXe/rexo
            print(f"F={F} rexo={rexo/1e3:.0f}km Pdyn={fP}xE: exospheric Xe+ production {prod:.2g} kg/s ({prod/Bud:.1f}xB); SW momentum cap {mom:.2g} kg/s ({mom/Bud:.1f}xB); SW power {Psw:.2g} W -> at eff 1e-3: {1e-3*Psw/Eesc*mXe:.2g} kg/s ({1e-3*Psw/Eesc*mXe/Bud:.1f}xB)")
# magnetic standoff
mu0=4e-7*np.pi
for fP in [2,6]:
    for rmp in [300e3,500e3]:
        Bs=np.sqrt(2*mu0*fP*Pdyn_E)/2*(rmp/R)**3   # /2: compression factor ~2 at magnetopause
        print(f"dipole to hold magnetopause at {rmp/1e3:.0f} km (Pdyn {fP}xE): surface field ~{Bs*1e6:.0f} uT")
# gyroradius
for B in [5e-9,15e-9]:
    print(f"Xe+ pickup gyroradius at B={B*1e9:.0f} nT: {mXe*vsw/(1.602e-19*B)/1e3:.0f} km; H+ {mp*vsw/(1.602e-19*B)/1e3:.0f} km; convection E={vsw*B*1e3:.2f} mV/m -> 0.85 eV gained over {0.85/(vsw*B):.0f} m")
# Lyman-alpha limited water photolysis
for Fly in [4e15,1.2e16]:
    print(f"Lya-limited H2O photolysis (dayside {Fly:.0e} ph/m2/s): {Fly*np.pi*(1.2e5)**2*18*amu:.2g} kg/s")
# hot O knock-on of Xe: max energy transfer
mO=16*amu; f=4*mO*mXe/(mO+mXe)**2
for EO in [2.5,3.5]:
    print(f"hot O {EO} eV -> max {f*EO:.2f} eV to Xe (escape energy at 1.5-2R: {GM*mXe/(1.5*R)/1.602e-19:.2f}-{GM*mXe/(2*R)/1.602e-19:.2f} eV)")
