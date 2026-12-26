import numpy as np
cfgs=[("a L1",4.5,8.0,1e-3,3e-4),("a L2",5.2,9.0,1e-3,3e-4),("a C1",4.4,8.5,1e-3,3e-4),("a best",5.0,10.0,1e-3,3e-4),
("b1 L1",4.5,8.0,1e-3,1e-3),("b1 L2",5.2,9.0,1e-3,1e-3),("b2 L1",4.5,8.0,3e-3,3e-3),("b2 L2",5.2,9.0,3e-3,3e-3),
("c L1",4.5,8.0,3e-4,1e-3),("c L2",5.2,9.0,3e-4,1e-3),("d1 L1",4.5,8.0,1e-3,1e-4),("d1 N3",4.7,9.0,1e-3,1e-4),("d2 L1",4.5,8.0,3e-3,1e-4),("d2 N2",4.9,8.75,3e-3,1e-4),("d2 5.5/9.5",5.5,9.5,3e-3,1e-4),
("e L1",4.5,8.0,1e-4,1e-4),("e L2",5.2,9.0,1e-4,1e-4)]
print("Anordnung | Delta [a0] | Delta/R_H,mut | Hill-krit 2sqrt3 | Delta(apo-peri) bei e=.05 / R_H | Wisdom/Deck-Ueberlappung 1.46*(mu1+mu2)^(2/7) vs Delta/a_mittel | P2/P1 | Eisguertel: (12-a2)/R_H(G2), q(12,e=.1)-Q(G2,e=.05) in R_H(G2)")
for nm,a1,a2,m1,m2 in cfgs:
    rh=((m1+m2)/3)**(1/3)*(a1+a2)/2
    d=a2-a1; da=a2*(0.95)-a1*1.05
    ov=1.46*(m1+m2)**(2/7); am=(a1+a2)/2
    rh2=a2*(m2/3)**(1/3); gap=(12*0.9-a2*1.05)/rh2
    print(f"{nm:10s} | {d:.2f} | {d/rh:.1f} | 3.46 | {da/rh:.1f} | {ov:.3f} vs {d/am:.3f} | {(a2/a1)**1.5:.3f} | {(12-a2)/rh2:.1f} ; {gap:.1f}")
