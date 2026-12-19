# Prüfung der F6-Schranke gegen das Spektrum Option A (Roadmap, 19. Dezember 2026)

Frage: Passt die Schranke F6 („Licht unter 145 nm am Planeten ≲ 4·10⁻⁴ W/m²“) zum Planck-Spektrum 4 500 K unter 200 nm
(Option A, Schritt 0.1)?

## Rechnung

Funktion `planetBandFluxA` / `planetBandFlux` aus `src/world/sheet2.ts` (Planck-Strahlung, Radius des Leuchtkörpers
15,7·10⁶ m, Abstand a₀ = 2,41·10⁹ m). Ausgabe: `baender.txt` (W/m² am Planeten, ohne Atmosphäre).

| Band (nm) | Fluss am Planeten, 4 500 K (Option A) |
|---|---|
| 0–100 | 7,2·10⁻⁸ |
| 0–130 | 5,4·10⁻⁵ |
| 130–145 | 4,5·10⁻⁴ |
| 0–145 | **5,0·10⁻⁴** |
| 130–147 | 5,9·10⁻⁴ |
| 0–200 | 8,6·10⁻² |

Gegenprobe, analytisch: Der Anteil der Schwarzkörperstrahlung unter λ = 145 nm bei 4 500 K ist x = hc/(λkT) = 22,0,
Anteil ≈ (15/π⁴)·e⁻ˣ(x³+3x²+6x+6) ≈ 5,3·10⁻⁷ von σT⁴. Mit σT⁴ = 2,33·10⁷ W/m² und (R/a₀)² = 4,24·10⁻⁵ ergibt
sich 5,2·10⁻⁴ W/m². Das bestätigt die Funktion.

## Ergebnis

1. **Die Schranke F6 (4·10⁻⁴) wird vom Option-A-Spektrum um 25 % überschritten** (5,0·10⁻⁴ unter 145 nm). Die Schranke
   ist mit diesem Spektrum also nicht erfüllt, sie ist aber nah dran.
2. **Die Zahl 1,2·10⁻⁴ W/m² (ROADMAP 0.1, `escape_A.py`) ist aus dem Spektrum nicht reproduzierbar.** Keine
   Wellenlängenbande ergibt diesen Wert (0–130 nm: 5,4·10⁻⁵; 0–145 nm: 5,0·10⁻⁴). Die Zahl ist in `escape_A.py` als
   Konstante `FA = 1.2e-4` gesetzt, ohne Rechnung. Die Abschätzung B unter Option A stützt sich auf diese Konstante.
3. **Der Prüfer (Blindprüfung 1.6) hat 1,7·10⁻² W/m² unter 145 nm angegeben.** Das ist um den Faktor ~35 zu hoch
   (richtig: 5,0·10⁻⁴). Seine Angabe für 130–147 nm (0,0205 W/m²) ist ebenfalls zu hoch.
4. **Die Weltkarte nennt für 5 500 K unter 145 nm 8,6·10⁻³ W/m²** (Eingangsliste 13.12.2026). Die Funktion ergibt
   3,5·10⁻² W/m². Die Angabe in der Weltkarte ist also um den Faktor 4 zu niedrig, oder sie meint eine andere Größe.
   Das ist ungeklärt.

## Was daraus folgt

- Die Festlegung „Licht unter 145 nm 1,2·10⁻⁴ W/m²“ (ROADMAP 0.1) ist nicht belegt. Der Spieler hat das Spektrum
  bestätigt, nicht diesen Zahlenwert. Die Entscheidung über F6 muss mit 5,0·10⁻⁴ neu getroffen werden: entweder die
  Schranke auf etwa 5·10⁻⁴ anheben, oder das UV unter 145 nm unter den Planck-Wert drücken (dann braucht es eine
  Begründung, Stufe A).
- Die Heizungs- und Escape-Rechnungen, die mit 1,2·10⁻⁴ gerechnet wurden (`escape_A`, Abschätzung A), müssen mit
  5,0·10⁻⁴ wiederholt werden, bevor ihre Zahlen ins Weltblatt gehen.
- Geprüft, nicht neu gerechnet: Die Heizungsmodelle wurden hier nicht neu laufen gelassen.
