import numpy as np
G=6.674e-9; mg=5.93e18; Rg=63.5e3
# Solar Xe (Asplund+2009 log eps 2.24, aus Gedaechtnis, Sicherheit mittel)
XeH=10**(2.24-12); mXe=131.29
wXe_abs=XeH*mXe/1.355      # Massenanteil Xe an Gesamtmasse (X=0.738 -> 1/X=1.355)
OH=10**(8.69-12)
print(f"solarer Xe-Massenanteil {wXe_abs:.2e}; Xe/O (Zahl) {XeH/OH:.2e}; Xe/H2O-Eis massenmaessig falls alles O in H2O: {XeH/OH*131.29/18:.2e}")
rock=0.0035; ices=0.0147
print(f"Xe/Gestein solar (alles Xe im Gestein, Obergrenze) {wXe_abs/rock:.1e}; Xe/(Gestein+Eis) {wXe_abs/ices:.1e}")
need=5e15/mg; print(f"Bedarf Xe/Planetenmasse {need:.2e} -> {need/(wXe_abs/rock):.0f}x solar/Gestein, {need/(wXe_abs/ices):.0f}x solar/(Gestein+Eis)")
# Chondrit: Xe ~1e-10..1e-8 cm3STP/g (aus Gedaechtnis, gering-mittel)
for c in [1e-10,1e-9,1e-8]:
    f=c*mXe/22414/1e3*1e3  # g/g: cm3 STP -> mol = c/22414 -> g = *131.29
    f=c/22414*131.29
    print(f"Chondrit Xe {c:.0e} cm3STP/g -> Massenanteil {f:.1e}; noetige Masse fuer 5e15 kg: {5e15/f:.1e} kg = {5e15/f/mg:.1e} Grünhafen-Massen")
# Lieferbare Masse in 1 Mrd a: M_quelle * f_in * P_hit
print("\nLieferbare Masse M_lief = M_quelle * f_zu_Kreuzern * P_Treffer (Spannen)")
srcs={"Guertel (1e19..1e21 kg), f_Kreuzer 0.2-0.5 (N-Koerper 23% ausgeworfen/1e5a), P_Treffer(Lebenszeit) 3e-5..3e-4":(1e19,1e21,0.2*3e-5,0.5*3e-4),
 "Eisguertel (1e20..1e22 kg), f_innen 1e-3..3e-2, P_Treffer 1e-5..1e-3 (Gesamtweg: N-Koerper 4 Durchgaenge/800)":(1e20,1e22,1e-3*1e-5,3e-2*1e-3),
 "Auswurf Schwestern (Auswurfmasse 1e15..1e17 kg), P_Treffer 1e-3..1e-2":(1e15,1e17,1e-3,1e-2)}
for k,(m1,m2,p1,p2) in srcs.items():
    lo=m1*p1;hi=m2*p2; print(f" {k}\n   M_lief = {lo:.1e} .. {hi:.1e} kg -> noetiger Xe-Massenanteil {5e15/hi:.1e} .. {5e15/lo:.1e}")
print("Xe-Clathrat Xe*5.75H2O Xe-Massenanteil",131.3/(131.3+5.75*18.0),"; reines Xe-Eis 1.0")
# Nebelhuelle? Bondi
cs=1.2e3; print("Bondi-Radius H2-Huelle 300K [m]",G*mg/cs**2,"< R =",Rg)
# Xe-Loeslichkeit im Ozean, Henry 4.3e-3 mol/L/atm bei 25C (aus Gedaechtnis, mittel)
kH=4.3e-3; P=9.87; c=kH*P*131.29; print(f"geloest im Ozean bei 10 bar: {c:.1f} g/L -> {c*9e16/1000/1e3*1e0:.2e} kg (Ozean 9e16 kg ~ 9e13 m3)")
print("Ozeanmasse/Planetenmasse",9e16/mg,"(Erde 2.3e-4)")
