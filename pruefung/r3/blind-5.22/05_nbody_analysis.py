# Auswertung der N-Körper-Probe. WICHTIG: Schritt dt=1 d => Relativweg pro Schritt (v*dt ~ 2-4e8 m) >> Kugelradius d=2,41e7 m:
# Nur ein Teil der Durchgaenge wird erfasst (Nachweiswahrsch. ~ 2d/(v dt)). Korrektur: Gewicht w = v*dt/(2d) je erfasstem Durchgang (validiert in 07_opik_check).
import glob,numpy as np
a0=2.41e9;d=0.01*a0;dt=86400.;vesc=1116.;R=63.5e3
names={0:"Guertel a 2,0-3,0, e 0.02-0.12, i<0.1",1:"Auswurf heisse Schwester (0,7)",2:"Auswurf kalte Schwester (1,9)",3:"gestreut a 3-12, q 0.8-3.5",4:"Test a=1,6 e=0,5 (Oepik-Validierung)"}
def wq(x,w,qs=(5,25,50,75,95)):
    o=np.argsort(x);x=x[o];w=w[o];c=np.cumsum(w)/w.sum();return [float(np.interp(q/100,c,x)) for q in qs]
for m in range(5):
    V=[];N=0;ej=0;inn=0;tdie=[]
    for f in sorted(glob.glob(f"nb_m{m}_s*.out")):
        N+=400 if m!=4 else 400
        for l in open(f):
            if l[0]=='E':
                p=l.split()
                if p[3]=='pl1': V.append(float(p[5].split('=')[1]))
            elif l[0]=='X':
                if l.split()[3]=='ej': ej+=1; tdie.append(float(l.split()[2]))
                else: inn+=1; tdie.append(float(l.split()[2]))
    V=np.array(V);w=V*dt/(2*d)
    print(f"\nmode {m}: {names[m]}: N={N}; ausgeworfen(>150a0) {ej}, nach innen(<0.3a0) {inn}")
    if len(V)<5: print("  Durchgaenge (erfasst):",len(V)); continue
    vimp=np.sqrt(V**2+vesc**2)
    foc=1+vesc**2/V**2
    Ppass=(R**2*foc)/(d**2)                      # Treffer-Wahrscheinlichkeit je Durchgang (Kugel d, Fokussierung in d vernachlaessigt)
    exp_true=w.sum(); hit=(w*Ppass).sum()
    print(f"  erfasste Durchgaenge <2 R_H: {len(V)}; auf Nachweis korrigiert ~ {exp_true:.0f} ({exp_true/N:.2f} je Teilchen in der Laufzeit)")
    print(f"  v_rel (korr. gewichtet) m/s 5/25/50/75/95%: {np.round(wq(V,w),0)}")
    print(f"  v_Aufschlag km/s: {np.round(np.array(wq(vimp,w))/1e3,2)}; Median/vesc {wq(vimp,w)[2]/vesc:.2f}")
    print(f"  daraus Treffer auf Gruenhafen je Teilchen in der Laufzeit ~ {hit/N:.2e} (Durchgaenge mit Wiederholung/Kobahn-Teilchen enthalten)")
