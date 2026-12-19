# Abschätzung B: Kohlenstoff der Luft (13. Dezember 2026)
Rechnung im Weltblatt 2 (`oxygenEscape`, `oxygenEscapeSplit`, `carbonShare`, `carbonShareHistory`, `maxAge`, `CARBON_BENCH`), Tests in `sheet2.test.ts`. `escape.py` liefert den O-Verlust aus der Oberschicht (Modell 5.19 mit O-Stützpunkten aus Abschätzung A); Ergebnis: 3,5 kg/s je 1 % O, 3,7 je 1 % O₂ am Boden. Stand: gerechnet, vom Spieler bestätigt (C ~3,5 %, O₂-Geschichte, Lava ≲ 3 kg/s); blinde Prüfung offen.

## Nachrechnung mit Spektrum-Option A (19. Dezember 2026, Roadmap 0.1)

`escape_A.py` (Ausgabe `escape_A.out`): dasselbe Modell (`heizung-A/thermo.py`, Kriterium Texo, Fx 0), aber XUV unter 145 nm = 1,2·10⁻⁴ W/m² (Option A) statt 4·10⁻⁴ W/m² (Deckel F6).

| Fall (Mischungsverhältnis am Boden) | Verlust O₂ + O, alt (4·10⁻⁴) | Verlust neu (1,2·10⁻⁴) |
|---|---|---|
| O₂ 1 %, O 1 % | 6,7 kg/s | 6,9 kg/s |
| O₂ 1 %, O 1,8 % | 9,6 kg/s | 9,5 kg/s |
| O₂ 0,1 %, O 0,18 % | 1,0 kg/s | 1,0 kg/s |

**Ergebnis:** Der Verlust ändert sich innerhalb von ~3 %. Die Zahlen von Abschätzung B (3,5 kg/s je 1 % O, 3,7 je 1 % O₂) bleiben gültig. Die Schwäche des XUV wirkt auf die Temperatur der Obergrenze, nicht spürbar auf den Entweichungsfluss, weil der Verlust vor allem vom O-Anteil am Boden bestimmt wird.

**Offen:** Die alte Ausgabe mit 4·10⁻⁴ W/m² wurde in dieser Sitzung nicht neu erzeugt; der Vergleich stützt sich auf die Zahlen von 13. Dezember (`escape.py`, Fassung der Abschätzung B). Die Fälle bilden die Stützpunkte aus Abschätzung A ab.
