# Frage 3 mit Massenbilanz: O + 2 O2 = N_O (konstant), Photolyse J, Rekombination O+O+Xe -> O2 (k2)
import math
h=6.62607015e-34; c=2.99792458e8
H_ex=1743.0; Phi_perp=3.637e17            # Photonen/m2/s, 130-175 nm, senkrecht, 5500 K (aus q1/q2)
k2=1e-33*1e-12                            # m6/s, aus dem Gedaechtnis (O+O+Xe), Faktor ~3 Unsicherheit
x_O2=0.01
print("Bedingung: O-Mischungsverhaeltnis Obergrenze (volle Dissoziation) = 2*x_O2 = %.1f %%"%(200*x_O2))
print("n[m-3] sO2[m2] sXe[m2] tau_Xe  slab   J_mean[1/s]  t_J[d]   nO_eq[m-3]  nO/n_ges[%%]  O2_rest[%%]")
for n in (1e19,6e19):
    N_O=2*x_O2*n                         # O-Atome-Aequivalent pro m3 (2 O je O2)
    for sO2 in (1e-24,1e-23,1e-22):
        for sXe in (1e-24,1e-23,1e-22):
            tau=(sXe+x_O2*sO2)*n*H_ex
            slab=(1-math.exp(-tau))/tau
            Jm=sO2*Phi_perp*slab/math.pi      # Tagesmittel der Photolyserate je O2
            tJ=1/Jm/86400
            # Gleichgewicht: 2 k2 n nO^2 + J nO - J N = 0   (J*N aus Produktion 2 J nO2, nO2=(N-nO)/2)
            a=2*k2*n; b=Jm; cc=-Jm*N_O
            nO=(-b+math.sqrt(b*b-4*a*cc))/(2*a)
            nO=min(nO,N_O)
            O2rest=(N_O-nO)/(2*x_O2*n)*100*0+ (N_O-nO)/(N_O)*100
            print("%.0e %.0e %.0e %6.3f %.3f %.3e %9.2f %.3e %10.4f %10.3f"%(n,sO2,sXe,tau,slab,Jm,tJ,nO,100*nO/n,O2rest))
