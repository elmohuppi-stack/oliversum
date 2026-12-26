import math
G=6.674e-11*100; R=63.5e3; g=9.81
M=g*R**2/G; A=4*math.pi*R**2; GM=g*R*R
print("M",M,"rho",M/(4/3*math.pi*R**3),"vesc",math.sqrt(2*g*R))
# shell mass
for core in (0.61,0.68):
    print("silicate mass core",core,(1-core)*M, "1wt%",0.01*(1-core)*M)
# O2 inventory
mO2=(1e4/g)*(32/131)*A; print("O2 inv",mO2)
# Hunten diffusion limit O2 in Xe, b ~ 1e21 m^-1 s^-1 (rough), T 250
k=1.38e-23; amu=1.6605e-27
for b in (5e20,1e21,2e21):
    phi=b*0.01*(131-32)*amu*g/(k*250)
    print("b",b,"O2 loss kg/s",phi*32*amu*A)
# carbon requirement: escape 3.1-5.7 kg/s + lava 0.2-8.6 kg/s O2, 1 Gyr
yr=3.156e7
for esc,lava in ((3.1,0.2),(5.7,0),(3.1,3),(5.7,8.6)):
    O2=(esc+lava)*yr*1e9; C=O2*12/32
    print(f"esc {esc} lava {lava}: C {C:.2e} kg = {100*C/(0.35*M):.1f}% of silicate C, CaCO3 {100*C*100/12/(0.35*M):.0f}%")
# Pruefer: 1e8 kg O2/a -> C and carbonate
C=1e8*1e9*0.375; print("1e8 kg/a: C %.2e, C%% %.2f, CaCO3%% %.1f"%(C,100*C/(0.35*M),100*C*100/12/(0.35*M)))
# heat
for U in (25e-6,45e-6):
    H=(U*9.8e-5+4*U*2.64e-5)*0.35*M
    print("U",U,"heat W/m2",H/A)
# enrichment vs CI
Ubulk=(25e-6,45e-6); print("U enrich CI", [u*0.35/8e-9 for u in Ubulk])
print("PGE enrich CI", [f*c/3.3e-6 for f in (0.1,0.3) for c in (0.61,0.68)])
# luminous body
Ms=1.77e25; a0=2.41e9; Rs=15.7e6
print("v",math.sqrt(G*Ms/a0),"P d",2*math.pi*a0/math.sqrt(G*Ms/a0)/86400,"rho*",Ms/(4/3*math.pi*Rs**3),"gsurf",G*Ms/Rs**2,"tKH yr",G*Ms**2/(Rs*1.6e23)/yr)
# moons transfer from 90 km orbit
r1=R+90e3
def hoh(r1,r2,mu):
    v1=math.sqrt(mu/r1); a=(r1+r2)/2
    return v1*(math.sqrt(2*r2/(r1+r2))-1), math.sqrt(mu/r2)*(1-math.sqrt(2*r1/(r1+r2)))
for r2 in (690e3,3000e3,4600e3): print("moon",r2/1e3,[round(x) for x in hoh(r1,r2,GM)])
# tidal/ wave energy flux estimate
for dp in (12,70):
    u=dp/(58*44); w=u*20/200; print("dp",dp,"wave flux W/m2",dp*w/2)
# Xe hydrate / fire window
print("fire O2 % for 1300K", 1300*20.8/4000)
