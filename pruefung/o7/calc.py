import math
pi=math.pi
yr=365.25*86400
R=6350.0
A=4*pi*R**2/1e6
print("Flaeche km2",A, "Land 58%",A*0.58,"Meer",A*0.42, "Land shield 59.8%",A*0.598)
land=294e6
print("Dichte",1e5/294,"ha/Kopf",land/1e5/1e4)
# NL
print("NL pop/total, /land",17.9e6/41850,17.9e6/33670)
S=2229;Al=0.3
print("absorbed",S*(1-Al)/4,"TOA mean",S/4,"ratio Erde",S*(1-Al)/4/238)
P=390*land;print("Land Sonne GW",P/1e9,"1% GW",P*0.01/1e9)
for kcal in (2000,2500,2900):
    w=kcal*4184/86400;print(kcal,"kcal W/Kopf",w,"1e5 MW",w*1e5/1e6, "Anteil an 1.15GW %",w*1e5/(P*0.01)*100)
# Erde: Land-NPP
for pgc in (56,60):
    for kj in (39,42):
        npp=pgc*1e15*kj/yr  # g C * J/g? kj per gC *1e3
        npp=pgc*1e15*kj*1e3/yr
        print("Erde Land-NPP",pgc,"PgC",kj,"kJ/gC ->TW",npp/1e12,"W/m2 (1.3e14)",npp/1.3e14,"Eff. vs 180 W/m2 %",npp/1.3e14/180*100)
food_e=8e9*2500*4184/86400
print("Erde Nahrung TW",food_e/1e12,"Anteil an Land-NPP 65 TW %",food_e/65e12*100,"(2900kcal)",8e9*2900*4184/86400/65e12*100)
# Ackerflaeche
print("Erde Acker ha/Kopf",1.56e9/8e9, "fuer 1e5 km2",1.56e9/8e9*1e5/100,"Anteil",1.56e9/8e9*1e5/100/294)
print("Nahrung je m2 Acker Erde W/m2",food_e/1.56e13)
for f in (3,):
    a=190/f;print("3x:",a,"km2",a/294*100,"%"); a=76/f;print("4e4 3x",a,a/294*100)
print("190/59",190/59,"76/294",76/294*100)
# Wildnis
print("77% Land",0.77*294,"Rest", 294-59-10, (294-59-10)/294)
# Städte
for n in (3,4): print(n,"Städte",n*1e4,"Dichte bei 10 km2 fuer 1e5:",1e5/10)
print("10 km2/294",10/294*100)
# Stoffwechsel Ektotherm
print("ektotherm 1/5..1/10 MW", 12.1/5,12.1/10)
# O2 Einatmung
for T,pw in ((310,6.28),(288,1.70)):
    print("Einatem-pO2 bei",T,"K kPa",(30-pw)*0.15)
print("Everest inspir.",(33.7-6.28)*0.2095,"Meer",(101.3-6.28)*0.2095)
# O2 Vorrat
g=9.81;col=30000/g
mO2=col*0.15*32/222
print("Saeule total",col,"O2 kg/m2 gemischt",mO2,"p/g",4500/g)
Aplan=4*pi*R**2
stock=mO2*Aplan;print("O2 gesamt kg",stock)
for cdens in (10,20):
    for area in (59e6,294e6):
        o2=cdens*area*32/12;print("Roden",area/1e6,"km2 bei",cdens,"kgC/m2: O2",o2,"Anteil %",o2/stock*100,"(459er Saeule:",o2/(4500/g*Aplan)*100,")")
resp=1e5*0.84*365.25;print("Atmung 1e5 kg/a",resp,"Anteil",resp/stock*100)
for tau in (1e3,1e4):
    prod=stock/tau;print("tau",tau,"Netto-O2 kg/a",prod,"C-Begrabung kg/a",prod*12/32)
volc=[4e-4*Aplan*12/44,9e-4*Aplan*12/44];print("Vulkan C kg/a",volc)
# Begrabung ueber 4.6 Gyr am Vulkan-Limit
for v in volc: print("C/m2 ueber 4.6Gyr",v/Aplan*4.6e9,"vs Saeule Planet",5.93e15/Aplan)
# NPP C-Fluss
npp_c=1.15e9*yr/39e3/1e3;print("NPP 1.15GW -> kgC/a",npp_c,"benoetigter Begrabungsanteil tau1e4 %",stock/1e4*12/32/npp_c*100)
# Stickstoff
nperson=50*0.16*365.25/1000;print("N je Kopf kg/a",nperson,"1e5 t/a",nperson*1e5/1000)
for inp in (0.8,1.4,3.8): print("Verwitterung",inp,"kg N/ha/a -> Land t/a",inp*29400/1000)
print("Ernte-N Acker 59 km2 bei 60-100 kg/ha: t/a",5900*60/1000,5900*100/1000)
# Getreide N-limitiert
for nin in (1,3):
    print("Ertrag ohne Recycling t/ha",nin/20)
# Tiden
rho=1025;H=19.2;T=19.92*60/2
print("Becken kW/m2 rho g H^2/T",rho*g*H**2/T/1e3,"halb",0.5*rho*g*H**2/T/1e3)
I=0.4*5.93e15*R**2
Om=2*pi/1800;n=2*pi/(59.31*60);wrel=Om+n
print("I",I,"wrel",wrel,"Erel 2pi/19.92min",2*pi/(19.92*60))
print("Abbremszeit (I Om wrel/P) a fuer 1.2e8 W",I*Om*wrel/1.2e8/yr)
for Pw in (2e7,1e8,2e8,1e9,3e9):
    t=I*Om*wrel/Pw/yr;tp=390*1.2e8/Pw
    print("P",Pw/1e9,"GW -> Stillstand homogen a",t,"Plan-Skal. a",tp,"Tageslaenge-Aenderung %/a ~",100/tp)
# Energiebedarf
for kw in (0.3,2,5):
    e=kw*1e3*1e5;print("Bedarf",kw,"kW/Kopf ->MW",e/1e6,"% von 115GW",e/115e9*100,"PV 15% von 300 W/m2 km2",e/(0.15*300)/1e6)
# Skalierung Groesse
for name,sc in (("kleiner",0.025),("klein",0.1),("mittel",0.35),("gross",1),("kopernikus",6350/2600),("groesser",10)):
    r=2600*sc;a=4*pi*r**2/1e6;l=a*0.58
    print(name,"R m",r,"Land km2",round(l,3),"Dichte 1e5",round(1e5/l),"Acker3x/Land %",round(63.3/l*100,1),"Max Pop bei 20% Acker",round(0.2*l/63.3*1e5))
# Meer
for npp in (0.14,):
    e=npp*1e3/12*0  # placeholder
ocean_w=50e15*39e3/yr/3.6e14
print("Meer-NPP Erde W/m2",ocean_w,"212 km2 *1.64 MW",ocean_w*212e6*1.64/1e6,"Stufe2 MW",ocean_w*212e6*1.64/1e6*0.1)
# CO2-Partialdruck pH grob
for f in (2.5,7.5): print("pH-Verschiebung bei gleicher Alkalinitaet ~",-math.log10(f)*0.85)
# Wachstum
print("50/1.64",50/1.64,"250000*59min a",250000*59.31/60/24/365.25)
# PFC-Trennung: C3F8 Dampfdruck 8 kPa
dH=19600;Rg=8.314
for p in (8e3,1e3):
    Tb=1/(1/236.4+Rg/dH*math.log(101.3e3/p));print("C3F8 Taupunkt bei",p,"Pa:",Tb)
dH2=23000
for p in (17.5e3,1e3):
    Tb=1/(1/271.4+Rg/dH2*math.log(101.3e3/p));print("C4F10 Taupunkt bei",p,"Pa:",Tb)
