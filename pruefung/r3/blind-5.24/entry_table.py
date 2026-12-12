import entry, numpy as np, json
Ds=[0.01,0.03,0.1,0.3,1,3,10,30,100]
def fmt(o):
    hb=o['h_break']; hb='-' if (hb!=hb) else f"{hb/1e3:.1f}"
    h50=o.get('h50',float('nan')); h50='-' if h50!=h50 else f"{h50/1e3:.1f}"
    if o['reached_ground']: end=f"Boden, v={o['v_surf']:.0f} m/s, E={o['KE_surf_J']:.1e} J"
    else: end=f"gestoppt in {o['h_stop']/1e3:.1f} km"
    return hb,h50,f"{100*o['m_abl_frac']:.0f}",end
res={}
for v0,lab in [(2300.,'Gürtel-Kreuzer 2,3 km/s'),(4300.,'kurzperiodisch 4,3 km/s'),(10000.,'langperiodisch 10 km/s')]:
    print(f"\n### {lab} (Winkel 45°, c_H=0,1)")
    for mat in entry.MAT:
        print(f"\n{mat} (rho={entry.MAT[mat]['rho']}, S={entry.MAT[mat]['S']:.0e} Pa, Q={entry.MAT[mat]['Q']:.1e} J/kg)")
        print("| D [m] | Bruch-Höhe [km] | Höhe 50 % Massenabtrag [km] | abgetragen [%] | Ende |\n|---|---|---|---|---|")
        for D in Ds:
            o=entry.run(D,mat,v0); res[f"{mat}|{v0}|{D}"]=o
            hb,h50,ab,end=fmt(o); print(f"| {D:g} | {hb} | {h50} | {ab} | {end} |")
# Empfindlichkeit c_H und Festigkeit
print("\n### Empfindlichkeit (Karbonat, 2,3 km/s): abgetragener Anteil [%] für c_H=0,03/0,1/0,5; Bruchhöhe für S=3e6/3e7/3e8 Pa")
for D in [0.01,0.1,1,10,100]:
    ab=[entry.run(D,'Karbonat',2300.,ch=c)['m_abl_frac']*100 for c in (0.03,0.1,0.5)]
    hb=[]
    for S in (3e6,3e7,3e8):
        o=entry.run(D,'Karbonat',2300.,S=S); h=o['h_break']; hb.append('-' if h!=h else f"{h/1e3:.1f}")
    print(f"D={D:g} m: abgetragen {ab[0]:.0f}/{ab[1]:.0f}/{ab[2]:.0f} %  Bruchhöhe {hb} km")
print("\n### Wassereis/CO2-Wassereis bei 10 km/s abgetragen % mit c_H=0,1 / 0,5")
for mat in ['Wassereis','CO2-Wassereis','Komet porös']:
    for D in [1,10,100]:
        a=[entry.run(D,mat,10000.,ch=c)['m_abl_frac']*100 for c in (0.1,0.5)]
        print(f"{mat} D={D}: {a[0]:.0f} / {a[1]:.0f} %")
json.dump(res,open('out/entry_results.json','w'),default=float)
