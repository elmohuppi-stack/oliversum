"""Q2-Bilanz aus den N-Koerper-Ergebnissen (Zahlen aus out/auswertung_final.txt)."""
Mp=5.93e18
F=(1.3e-8,3.2e-8)          # Treffer je Kreuzerjahr (Gruenhafen), Spanne ueber Laeufe
tauc={'riesengekoppelt mu=1e-3':2.2e4,'riesengekoppelt mu=1e-4':1.4e5,'innere Kreuzer (zensiert, >=)':5e5}
Y_belt_Myr=5.7e-6          # P(Treffer) je Gürtelkörper in 1 Mio a (mu=1e-3, a 2.2-3.0)
for Cd in (1e7,1e8):
    Mdot=Cd/0.12
    print(f"\nCdot={Cd:.0e} kg C/a -> Karbonat {Mdot:.2e} kg/a, 1 Mrd a {Mdot*1e9:.2e} kg")
    for f in F:
        Mc=Mdot/f; print(f"  F={f:.1e}/a: Karbonatmasse in Kreuzerbahnen M_c = {Mc:.2e} kg ({Mc/Mp:.3f} Grünhafen-Massen)")
        for k,t in tauc.items():
            print(f"     {k}: Zufluss in den Kreuzerzustand {Mc/t:.2e} kg/a -> {Mc/t*1e9:.1e} kg in 1 Mrd a")
    for sust in (1.0,0.3,0.03):
        Mb=Mdot*1e9/(Y_belt_Myr*1e3*sust)
        print(f"  Gürtelmasse aus Treffer-Ausbeute (konstante Rate wie in 1. Mio a, Anteil nachhaltig {sust}): {Mb:.1e} kg = {Mb/Mp:.0f} Grünhafen-Massen")
