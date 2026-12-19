# Heizungsgrenzen neu gerechnet mit F6 = 5·10⁻⁴ W/m² (19. Dezember 2026)

Kopie von `heizung-A/thermo.py`, `scanA2.py` und `scanO.py`; in den Skripten ist der XUV-Fluss von 4·10⁻⁴ auf
5·10⁻⁴ W/m² gesetzt (F6, Spieler-Entscheidung 19.12.2026). Alles andere ist unverändert. Ausgaben: `scanO_alt.out`,
`scanO_neu_rf1.out`, `log_A2.txt`.

Kriterium wie vorher: Die Grenze ist der erste Gitterpunkt (40 Punkte, Schritt ~30 %), an dem die Exobase über 270 K
liegt oder der Abfluss hydrodynamisch wird.

## Ergebnisse (W/m², zusätzliche Heizung, global)

| Fall | 10¹⁶ | 10¹⁷ | 10¹⁸ | 10¹⁹ | 6·10¹⁹ |
|---|---|---|---|---|---|
| CO₂ 0,1 %, O₂ 1 %, O 1 % (`scanA2`) | 2,5·10⁻⁵ | 6,7·10⁻⁵ | 1,8·10⁻⁴ | 4,3·10⁻² | > 0,3 |
| CO₂ 0,3 %, O₂ 1 %, O 1 % (`scanA2`) | 3,5·10⁻⁵ | 9,3·10⁻⁵ | 6,4·10⁻⁴ | 0,11 | > 0,3 |
| CO₂ 1 %, O₂ 1 %, O 1 % (`scanA2`) | 4,8·10⁻⁵ | 1,8·10⁻⁴ | 3,2·10⁻³ | 0,22 | > 0,3 |
| CO₂ 0,1 %, O 0,01 % (`scanA2`) | **schon Grundfall > 270 K** (289,6 K bei 10¹⁶, 280,5 K bei 10¹⁸) | | | | |
| CO₂ 0,3 %, O 0,01 % (`scanA2`) | 3,6·10⁻⁶ | 7,0·10⁻⁶ | 1,8·10⁻⁵ | 1,8·10⁻⁴ | 8,6·10⁻³ |
| CO₂ 1 %, O 0,01 % (`scanA2`) | 1,3·10⁻⁵ | 3,5·10⁻⁵ | 1,3·10⁻⁴ | 3,2·10⁻³ | 0,30 |
| O₂ 1 %, O aus Gleichgewicht, rf 1 (`scanO_neu_rf1`) | 3,5·10⁻⁵ | 4,8·10⁻⁵ | 1,3·10⁻⁴ ⚠ | 3,1·10⁻² | > 0,3 |
| O fest 1 % (`scanO_alt`) | 3,5·10⁻⁵ | 9,3·10⁻⁵ | 6,4·10⁻⁴ | 0,11 | > 0,3 |

⚠ Bei 10¹⁸ und rf 1 bricht der Löser ab (`noconv`) bei 1,28·10⁻⁴. Das ist kein physikalischer Grenzwert, sondern
derselbe Löserfehler wie in `heizung-A/README_O.md`. Der Wert ist nicht verwertbar.

## Vergleich mit der alten Tabelle (`HEAT_TOLERANCE`, F6 = 4·10⁻⁴)

- **10¹⁸, CO₂ 0,1 %, O 1 %:** 3,4·10⁻⁴ → 1,8·10⁻⁴ (halb so viel tragbar).
- **10¹⁸, CO₂ 0,3 %, O 1 %:** 8,9·10⁻⁴ → 6,4·10⁻⁴.
- **0,01 % O, CO₂ 0,1 %:** Die alte Tabelle hatte 3,6·10⁻⁶ bis 2,3·10⁻³. Jetzt liegt die Oberschicht schon ohne
  Zusatzheizung über 270 K. Die Bedingung „Halten des Xenons“ (L1) ist in diesem Fall nicht mehr erfüllt.
- Die alte Zeile „0,01 % O (CO₂ 0,1 %)“ passt zur neuen Zeile CO₂ 0,3 %. Die Bezeichnung der alten Tabelle ist also
  unklar; das bleibt zu prüfen.

## Einordnung

- Die Heizungsgrenze hängt stark am XUV-Fluss. Eine Erhöhung um 25 % halbiert die tragbare Zusatzheizung bei 10¹⁸.
- Bei niedrigem Sauerstoff (0,01 %) reicht F6 = 5·10⁻⁴ nicht mehr, um die Oberschicht unter 270 K zu halten. Das
  betrifft die Setzung L1 (Halten des Xenons) und die Frage, wie viel atomarer Sauerstoff die Welt braucht.
- Die Werte sind auf dem Gitter von ~30 % genau. Die Bisektion ist für 10¹⁸ und 10¹⁹ noch nicht gemacht.

## Offen

- `HEAT_TOLERANCE` in `src/world/sheet2.ts` ist mit dieser Tabelle zu ersetzen. Ich habe das nicht geändert, weil
  daraus eine Entscheidung zu L1 folgt (Spieler).
- L1 (Halten des Xenons) und die Setzung W müssen mit dem Fall 0,01 % O neu bewertet werden.
- Die Bisektion (`bisekt_grenze.py`) mit 5·10⁻⁴ ist nicht gelaufen.

## Bisektion bei 10¹⁸ m⁻³ mit F6 = 5·10⁻⁴ (19.12.2026, `bisekt_1e18.py`, Ausgaben `bisekt_1e18_rf*.out`)

Gitter (40 Punkte) und Bisektion bis Verhältnis 1,05, je Rekombinationsrate rf. Ein Punkt zählt nur als „ok“, wenn der
Löser konvergiert und Texo ≤ 270 K ist.

| rf | Ergebnis (W/m²) | Bewertung |
|---|---|---|
| 10 (schnelle Rekombination) | [2,34·10⁻⁴, 2,44·10⁻⁴], Mitte 2,4·10⁻⁴ | Oberer Bracket-Punkt ist `noconv` (Texo 269,9 K). Der Übergang ist plausibel (265 K bei 2,34·10⁻⁴), aber nicht durch einen konvergierten Punkt gesichert. |
| 1 (N₂-Rate) | [1,23·10⁻⁴, 1,28·10⁻⁴], Mitte 1,25·10⁻⁴ | **Nicht verwertbar.** Der Bracket-Punkt ist `noconv`; der letzte konvergierte Punkt liegt bei 194 K. Die 270-K-Schwelle wird nicht erreicht. |
| 0,1 (langsame Rekombination) | [3,24·10⁻⁴, 3,37·10⁻⁴], Mitte 3,3·10⁻⁴ | **Nicht verwertbar.** Letzter konvergierter Punkt 206 K; der Fehlschlag bei 3,37·10⁻⁴ ist `noconv`. Die Grenze steht nicht fest. |

Vergleich mit F6 = 4·10⁻⁴ (`heizung-A/bisect.out`): rf 0,1: 1,13·10⁻³ (gültig); rf 10: 3,31·10⁻⁴ (gültig); rf 1: noconv.
Mit 5·10⁻⁴ ist rf 0,1 nicht mehr gültig bestimmbar, und die Grenze für rf 10 liegt etwa 28 % tiefer.

Lesart: Die Löser-Abbrüche sind auch hier das Problem, das in `heizung-A/README_O.md` beschrieben ist. Eine belastbare
Grenze bei 10¹⁸ m⁻³ mit 5·10⁻⁴ braucht einen stabileren Löser (z. B. die Behandlung der harten Kappe für O), bevor
ein Wert ins Weltblatt geht.
