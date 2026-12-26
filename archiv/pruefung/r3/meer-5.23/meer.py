"""Schwindendes Meer auf Gruenhafen bei Luft von ~1 Mrd a (5.23). Eigene Rechnung, Stufe C.
Annahmen: R 63,5 km (A = 5,07e10 m2), g 9,81, Luft 10 bar, O2 1 % (mol), CO2 0,1-1 %.
O2-Verweilzeit 0,7-1,3e5 a (L9, 5.17/5.19). O2 wird durch Kohlenstoff-Vergrabung nachgeliefert:
CO2 + (x) H2O -> C(H_2x...) + O2; Wasserverbrauch x = 0,5...1 mol je mol O2 (Kerogen H/C 1...2 gegen CH2O), bei H2-Verlust bis 2.
Gesamtwasser W0 ~ 9e16 kg (1,5 % der Planetenmasse, 5.22). Heutiges Meer (M1): 30-70 % der Flaeche, 100-300 m tief."""
import numpy as np
A=4*np.pi*63.5e3**2; g=9.81; yr=3.156e7
m_air=lambda p: p*A/g
O2=m_air(1e4); print("O2-Inventar %.2e kg"%O2)
for tau in (0.7e5,1.0e5,1.3e5):
    F=O2/(tau*yr); print("  Verweilzeit %.1e a -> Verlust O2 %.1f kg/s"%(tau,F))
for pco2,n in ((1e3,"0,1 %"),(1e4,"1 %")):
    c=m_air(pco2); print("CO2 %s: Inventar %.1e kg, bei 1,3e5 a: %.1f kg/s"%(n,c,c/(1.3e5*yr)))
print("(L9 nennt ~10 kg/s zusammen; Rueckrechnung aus dem Inventar gibt fuer O2 allein 12-24 kg/s: Abweichung merken)\n")
W0=9e16
sea_now=lambda f,d: f*A*d*1000
lo,hi=sea_now(.3,100),sea_now(.7,300)
print("heutiges flaches Meer: %.1e - %.1e kg (%.1f-%.1f %% von W0)"%(lo,hi,100*lo/W0,100*hi/W0))
print("globale Tiefe von W0: %.0f m\n"%(W0/1000/A))
print("Kohlenstoff, der in 1 Mrd a vergraben wird (= O2-Verlust x 12/32):")
for F in (10,15,24):
    C=F*yr*1e9*12/32; print("  O2-Verlust %2d kg/s: C %.1e kg = %.1f %% der Planetenmasse = %.1f %% des Silikats (35 %%)"%(F,C,100*C/5.93e18,100*C/(0.35*5.93e18)))
print("\nWasserverbrauch je kg O2 (x mol H2O je mol O2 -> 18x/32 kg/kg), Zeit bis W0 verbraucht (Jahre):")
print("%6s"%"F\\x"+"".join("%12s"%("x=%.1f"%x) for x in (0.25,0.5,1,2)))
for F in (5,10,15,24):
    print("%5d "%F+"".join("%12.2e"%(W0/(F*18*x/32*yr)) for x in (0.25,0.5,1,2)))
print("\nWasserverbrauch, den das heutige Meer nach 1 Mrd a verlangt: %.1f - %.1f kg/s"%((W0-hi)/(1e9*yr),(W0-lo)/(1e9*yr)))
need=lambda F: (W0-hi)/(1e9*yr)/(F)  # kg Wasser je kg O2
print("  entspricht bei O2-Verlust 10/24 kg/s: %.2f / %.2f kg Wasser je kg O2 (x = %.2f / %.2f)"%(need(10),need(24),need(10)*32/18,need(24)*32/18))
# Tag gegen Meerestiefe: aus 5.20 (Pruefer): Eigenperiode Becken (h) je Tiefe; halbtaegige Flut 2-3 h trifft die Schwingung -> Tag = 2 * Periode (knapp auf der langsamen Seite)
tiefe=[30,100,300,1000,4000]; becken=[(4.8,8.2),(2.6,4.5),(1.5,2.6),(0.8,1.4),(0.4,0.7)]
print("\nTag, den das Meer haelt (Tag = 2 x Beckenperiode, aus 5.20, Stufe C):")
for d,(a,b) in zip(tiefe,becken): print("  Tiefe %5d m: Beckenperiode %.1f-%.1f h -> Tag %.1f-%.1f h"%(d,a,b,2*a,2*b))
# Sinken der Tiefe mit der Zeit bei konstanter Rate (lineare Naeherung), Becken 50 % der Flaeche
print("\nMittlere Tiefe auf 50 %% der Flaeche (Becken), Wasser W(t)=W0-r*t, r aus dem heutigen Meer (x so, dass heute 100-300 m):")
for lab,Wnow in (("heute 100 m (flach)",sea_now(.5,100)),("heute 300 m",sea_now(.5,300))):
    r=(W0-Wnow)/1e9
    print(" ",lab,": r = %.1e kg/a"%r)
    for t in (0,0.25e9,0.5e9,0.75e9,1e9,1.25e9,1.5e9):
        W=W0-r*t; d=max(W,0)/1000/(0.5*A); print("     t=%.2f Mrd a: Tiefe %.0f m"%(t/1e9,d))
