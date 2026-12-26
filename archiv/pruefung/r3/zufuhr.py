# Zufuhr von aussen: schnell (um den Stern, 40-64 km/s) gegen langsam (aus Grünhafens eigener Umlaufbahn,
# Ring oder zerfallener Mond, ~0,8 km/s, oder mitlaufende Truemmer mit kleiner Relativgeschwindigkeit).
# Annahmen: Bindung GM/R = 6,23e5 J/kg; XUV-Leistung am Planeten F*pi*R^2; Xe-Anteil des Materials
# 0,5 (Xenon-Hydrat Xe·5,75 H2O, 56 % Xe) oder 0,05; Luftzeit 300 Mio a; Planetenmasse 5,93e18 kg.
import math
R=63.5e3; g0=9.81; GM=g0*R*R; Mp=GM/(100*6.674e-11); Mair=1e6/g0*4*math.pi*R*R
t=300e6*3.156e7; bind=GM/R
print(f"Planet {Mp:.3g} kg, Luft {Mair:.3g} kg, Bindung {bind:.3g} J/kg")
print("\nEnergie, die 1 kg Zufuhr mitbringt, in Bindungsenergien von Luft:")
for v in (0.8e3,1.12e3,3e3,40e3,64e3):
    e=0.5*v*v+bind
    print(f"  {v/1e3:5.2f} km/s: {e/bind:8.1f} kg Luft je kg (Leistung bei 7 kg/s: {7*e:.2g} W; XUV 0,004 W/m2 auf den Planeten: {0.004*math.pi*R*R:.2g} W)")
print("\nWie viel Material muesste in 300 Mio a kommen, damit es den Xenon-Verlust deckt:")
for loss in (0.055,7,50,500,2500):
    for fx in (0.5,0.05):
        m=loss*t/fx
        rmoon=(3*m/(4*math.pi*1500))**(1/3)
        print(f"  Verlust {loss:7.3f} kg/s, Xe-Anteil {fx:4.2f}: {m:.2g} kg = {m/Mp*100:8.3g} % der Planetenmasse (ein Eismond von {rmoon/1e3:6.1f} km Radius)")
print("\nVergleich: Saturns Ringregen 400-2800 kg/s auf 4,3e16 m2; Grünhafen 5,07e10 m2")
for loss in (7,50,500):
    print(f"  {loss} kg/s auf Grünhafen = {loss/5.07e10/(1600/4.3e16):.2g} x Saturns Ringregen je Flaeche")
