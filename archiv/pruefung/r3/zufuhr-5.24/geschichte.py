"""O2-Geschichte statt konstantem 1 % (Vorschlag des Spielers, 12.12.2026): O2-Anteil f(t) niedrig, dann Anstieg, heute 1 %.
Verlust L(f) = L1 * f/1 % (linear im O2-Anteil, Pruefer 5.23), L1 = 6e7...4e8 kg O2/a bei 1 %.
Je kg O2: 0,25-0,375 kg C (oxidiert), 0,2-1,1 kg Wasser (5.23). Eigene Rechnung, Stufe C."""
import numpy as np
t=np.linspace(0,1000,100001)   # Mio a seit Entstehung der Luft; heute = 1000
def f_hist(f0,t_start,t_end):  # f0 bis t_start, linear auf 1 % bis t_end, dann 1 %
    return np.interp(t,[0,t_start,t_end,1000],[f0,f0,1.0,1.0])
print("%-48s %10s %12s %12s %12s"%("O2-Geschichte (Anteil in % von 1 %)","L1","O2 verloren","C (kg)","Wasser (kg)"))
for name,f in (("konstant 1 % (5.23)",np.ones_like(t)),
 ("0,1 % bis -300 Mio a, Anstieg bis -100 Mio a",f_hist(0.1,700,900)),
 ("0,05 % bis -300 Mio a, Anstieg bis -100 Mio a",f_hist(0.05,700,900)),
 ("0,1 % bis -150 Mio a, Anstieg bis -50 Mio a",f_hist(0.1,850,950)),
 ("0,3 % bis -300 Mio a, Anstieg bis -100 Mio a",f_hist(0.3,700,900))):
    for L1 in (6e7,4e8):
        lost=np.trapezoid(f*L1,t*1e6)
        print("%-48s %10.0e %12.1e %12.1e %12s"%(name,L1,lost,0.3125*lost,"%.1e-%.1e"%(0.2*lost,1.1*lost)))
print("\nZum Vergleich: Kohlenstoff im Planeten bisher 3e16-1e17 kg (1,5-4,7 % des Silikats, 5.16), Wasser gesamt 9e16 kg, heutiges Meer 1,5e15-1e16 kg")
# Einschlagszeitalter: Menge und Dauer
print("\nEinschlagszeitalter: Eintrag E kg Eis (CO2+Wasser) in D Mio a -> kg/a, Steine (1 m, Eis 500 kg) je Jahr, Schichtdicke")
A=5.07e10
for E in (3e16,1e17):
    for D in (20,100):
        r=E/(D*1e6); print(" E=%.0e kg in %3d Mio a: %.1e kg/a, 1-m-Eisbrocken je Jahr %.1e (einer je %.0f s), Flaeche je Brocken %.0f m2"%(E,D,r,r/500,3.156e7/(r/500),A/(r/500)))
print("Reservoir fuer ein einmaliges Zeitalter bei Treffer je Koerper 1e-4...1e-2 (5.24, Oepik, Kreuzerzeit): %.0e - %.0e kg fuer E=1e17"%(1e17/1e-2,1e17/1e-4))
print("Lokale Quelle (Ring/Mond, Wirkungsgrad ~1): Eisbrocken mit 1e17 kg = Kugel R %.0f km (930 kg/m3), das %.1f %% der Planetenmasse"%((3*1e17/(4*np.pi*930))**(1/3)/1e3,100*1e17/5.93e18))
