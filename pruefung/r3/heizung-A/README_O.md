# Heizungsgrenze mit dichteabhängigem Sauerstoff (15. Dezember 2026)

Modell: `thermo.py` mit neuem Parameter `oxy` (ohne ihn unverändert, geprüft). Mit `oxy` ersetzt das lokale
Photolyse-Gleichgewicht den festen Sauerstoff: n_O² = J·n_O₂/(k₃·n_tot), J = 3,0·10⁻⁶ s⁻¹ (130–203 nm, `o_gleich2.py`),
gedämpft durch die O₂-Säule darüber (σ_eff 2,8·10⁻²² m²), Deckel O ≤ 2·x_O₂(Basis)·n_tot. k₃ mit Rekombinationsfaktor 1 (N₂-Rate).
CO₂ 0,3 %, O₂ 1 % am Boden, Kriterium Texo > 270 K oder hydro, Skript `scanO.py`.

| Dichte (m⁻³) | 10¹⁶ | 10¹⁷ | 10¹⁸ | 10¹⁹ | 6·10¹⁹ |
|---|---|---|---|---|---|
| Grenze alt (O = 1 % fest), `scanO_alt.out` | 3,5·10⁻⁵ | 1,3·10⁻⁴ | 8,9·10⁻⁴ | 0,11 | > 0,3 |
| Grenze neu (O aus Gleichgewicht), `scanO_neu.out` | 3,5·10⁻⁵ | 1,3·10⁻⁴ | 6,4·10⁻⁴ | 0,031 | 0,023 |

Lesart:
- Die alte Tabelle wird exakt reproduziert (Gegenprobe bestanden).
- Dünne Schichten (10¹⁶–10¹⁷) ändern sich nicht. Dort ist die Grenze durch andere Prozesse bestimmt.
- Bei 10¹⁸ sinkt die Grenze um ~28 %, bei 10¹⁹ um den Faktor ~3,6, bei 6·10¹⁹ von „unbegrenzt“ auf 0,023 W/m².
- Setzung W lässt bei Dichten unter 10¹⁸ höchstens 2,3·10⁻⁵ W/m² durch. Das liegt unter allen Grenzen dort (3,5·10⁻⁵ ist die kleinste).
- Dichter als 10¹⁸ ist die Lage neu: Die Grenze (0,03 bzw. 0,023 W/m²) liegt unter der möglichen Wellenheizung (bis 0,26 W/m²). Setzung W muss also präziser sagen, wie viel der Welle erst oberhalb 10¹⁸ absorbiert wird.

Nicht drin: Rekombinationsrate mit Xenon (rf unbekannt, Spanne offen), Tag–Nacht-Mittel (J ist Tagmaximum, ohne Mittelung → Obergrenze für O),
Transport des Sauerstoffs, O₃/HOx. Der Sauerstoffverlust (Kohlenstoffbudget) ist mit diesem O neu zu rechnen.

## Spanne der Rekombinationsrate (Xenon als Stoßpartner), Scans `scanO_neu_rf0.1.out`, `scanO_neu_rf10.out`

| Dichte (m⁻³) | 10¹⁶ | 10¹⁷ | 10¹⁸ | 10¹⁹ | 6·10¹⁹ |
|---|---|---|---|---|---|
| rf 0,1 (langsame Rekombination, mehr O) | 4,8·10⁻⁵ | 1,3·10⁻⁴ | 1,2·10⁻³ | 6,2·10⁻³ | unbegrenzt |
| rf 1 (N₂-Rate) | 3,5·10⁻⁵ | 1,3·10⁻⁴ | 6,4·10⁻⁴ | 0,031 | 0,023 |
| rf 10 (schnelle Rekombination, weniger O) | 3,5·10⁻⁵ | 9,3·10⁻⁵ | 3,4·10⁻⁴ | 0,016 | 8,6·10⁻³ |

Lesart, ehrlich:
- **Grid-Auflösung:** Die Werte sind Punkte eines 40er-Gitters (Schritt ~30 %). Die Spanne ist also nur bis auf etwa diese Breite genau.
- **Nicht monoton:** Mit mehr Sauerstoff (rf 0,1) sinkt die Grenze bei 10¹⁹, bei 6·10¹⁹ wird sie dagegen unbegrenzt. Sauerstoff wirkt im Modell gleichzeitig kühlend (Strahlungsverlust) und heizend (XUV-Absorption). Welche Seite überwiegt, hängt von der Dichte ab. Deshalb kann man aus einem Gitterwert nicht auf „mehr O ist besser/schlechter“ schließen.
- **Vor Verwendung verfeinern:** Die Grenzen in 10¹⁸–6·10¹⁹ durch Bisektion auf ±5 % bestimmen, bevor ein Wert ins Weltblatt geht.

Ergebnis der Spanne (grob, nur die Gitterwerte): Bei 10¹⁸ liegt die Grenze zwischen 3·10⁻⁴ und 1,2·10⁻³ W/m², bei 10¹⁹ zwischen 6·10⁻³ und 3·10⁻² W/m².
Bezogen auf die Wellenheizung (bis 0,26 W/m²) heißt das: In 10¹⁹ bis 6·10¹⁹ m⁻³ dürfen nur etwa 2 bis 12 % der Wellenenergie als Wärme landen. Das ist eine neue Forderung an Setzung W.

## Bisektion der Grenzen (Skript `bisekt_grenze.py`, Ausgabe `bisect.out`), Toleranz ±2,5 %

| Dichte (m⁻³) | 10¹⁸ | 10¹⁹ | 6·10¹⁹ |
|---|---|---|---|
| rf 0,1 | 1,11·10⁻³ | 6,07·10⁻³ | > 0,3 (kein Übergang bis 0,3, Texo 168 K) |
| rf 1 | 6,31·10⁻⁴ | 2,40·10⁻² | 2,21·10⁻² |
| rf 10 | 3,30·10⁻⁴ | 1,53·10⁻² | 8,39·10⁻³ |

- Bei 10¹⁸ ist die Abhängigkeit monoton: mehr Sauerstoff (kleineres rf) → höhere Grenze.
- Bei 6·10¹⁹ ist sie ebenfalls monoton: mehr Sauerstoff → höhere Grenze.
- Bei 10¹⁹ bleibt die Nichtmonotonie: rf 0,1 (6·10⁻³) liegt unter rf 1 (2,4·10⁻²) und rf 10 (1,5·10⁻²). Hier findet die Bisektion nur einen Übergang pro Bracket; ob es weitere gibt, ist nicht geprüft.
- Gitterwerte (Schritt ~30 %) lagen bei rf 1 um bis zu 30 % daneben (10¹⁹: 0,031 gegen 0,024 bisektiert).

Neue Spanne für Setzung W (Wellenheizung bis 0,26 W/m²): In 10¹⁸ dürfen höchstens 0,1–0,4 % (rf 10 bis 0,1) der Wellenenergie als Wärme ankommen; in 10¹⁹ 2–9 %; in 6·10¹⁹ 3–9 %.

## KORREKTUR (15. Dezember 2026, nach Feingitter und Blindprüfung)

Die Grenzen bei ≥ 10¹⁹ m⁻³ und mehrere bei 6·10¹⁹ sind **keine** Übergänge bei Texo = 270 K. Die Abbruchgründe der Scans:
- `ok` mit Texo > 270 K: echter Übergang (gültig).
- `hydro`: Xenon-Abfluss wird hydrodynamisch. Das ist eine physikalische Grenze, aber eine andere als 270 K (Atmosphäre geht verloren). Gesondert ausweisen.
- `noconv`: Löser konvergiert nicht. **Kein Ergebnis.**

Einordnung der bisherigen Werte:
- Gültig (270 K): alt 10¹⁶, 10¹⁷, 10¹⁸ (8,9·10⁻⁴); rf 0,1 bei 10¹⁸ (1,2·10⁻³); rf 10 bei 10¹⁸ (3,4·10⁻⁴).
- Nicht gültig: rf 1 bei 10¹⁸ (noconv), alle 10¹⁹-Werte (hydro oder noconv), alle 6·10¹⁹-Werte außer „unbegrenzt“ (noconv oder hydro).
- Damit ist die **Nichtmonotonie bei 10¹⁹ zurückzunehmen**: Sie beruht auf Löserabbrüchen, nicht auf Physik. Das Feingitter (`fein_1e19_rf*.out`) zeigt bei allen drei rf eine glatte Kurve Texo(Fx) bis zum Abbruch, ohne Übergang über 270 K.
- Feingitter-Ablesung: rf 10 erreicht vor dem Abbruch 248 K (1,5·10⁻²), rf 1 vor dem Abbruch 203 K (2,2·10⁻²), rf 0,1 erst bei hydro (ab ~4·10⁻²) noch bei 180 K. Der Übergang über 270 K liegt also bei 10¹⁹ für rf 10 knapp oberhalb 1,5·10⁻², für rf 1 und 0,1 höher, ist aber nicht berechnet.

Blindprüfung (Agent, unabhängig, nur Eingaben und Frage): **nicht verwertbar als Ergebnis.** Sie hat ihr Modell nicht stabil bekommen (Basislinie ohne Heizung bei 70–80 K, Randartefakt am Boden) und keinen Fx-Wert bestimmt. Zwei Befunde bleiben zu klären:
1. **Photolyserate J.** Der Prüfer nennt J ≈ 2,4·10⁻⁸ bis 1,3·10⁻⁷ s⁻¹, wir 3,0·10⁻⁶ s⁻¹. Nachprüfung hier: Die Tabelle gibt im Kontinuum 130–175 nm einen Mittelwert von 6,7·10⁻¹⁸ cm² (Maximum 1,4·10⁻¹⁷ cm²), Photonenfluss 1,08·10¹⁶ m⁻² s⁻¹, daraus J = 3,0·10⁻⁶ s⁻¹ (reproduziert). Die Abweichung des Prüfers liegt also in seiner Rechnung oder in einer anderen Lesart der Einheiten oder des Spektrums. **Offen:** Einheiten und Plausibilität der Tabelle (Mittelwert 6,7·10⁻¹⁸ cm² ist für die Schumann-Runge-Region hoch; die Quelle muss gegen eine zweite Quelle geprüft werden).
2. **Vorzeichen des Sauerstoffeinflusses:** Der Prüfer sagt, Kühlung überwiegt (mehr O hebt die Grenze). Das stützt die Lesart, dass die Grenzen mit mehr O steigen, aber nur, wo die Rechnung konvergiert.

**Konsequenz:** Die Zahlen in der Eingangszeile vom 15.12. sind für ≥ 10¹⁹ nicht belastbar und werden in der Karte als „offen (Löser)“ geführt. Für 10¹⁸ gilt nur rf 0,1 und rf 10 (gültig), rf 1 fehlt.

## Löserstabilität bei 10¹⁸ m⁻³ (15.12.2026)

Befund: Die `noconv`-Punkte bei rf 1 (6,3–6,4·10⁻⁴ W/m²) sind kein Rechenzeitproblem, sondern ein Grenzzyklus der Fixpunktiteration (Periode ~3, Amplitude ~0,5 K, Residuum 2–4·10⁻³ statt < 10⁻⁶).
- Nicht ursächlich: Iterationszahl (bis 4000), Relaxation (0,1 / 0,3 / 0,5), gedämpfte O-Aktualisierung (Gewicht 0,3 / 0,1).
- Ursächlich: die harte Kappe `min(n_O, 2·x_O2·n_tot)` am Exobasisbereich. Ohne Kappe steigt O auf 99,98 % (unphysisch). Mit weicher harmonischer Kappe konvergiert jeder Fall, aber die Temperatur verschiebt sich stark (5·10⁻⁴: 273 K statt 242 K).
- Folge: Die 270-K-Grenze hängt an der Form der O-Kappe, nicht nur an der Physik. Die Bisektion bei 10¹⁸ (rf 1: 6,3·10⁻⁴) ist deshalb nicht belastbar. Bei rf 0,1 und rf 10 muss jeder Bracket-Punkt auf `ok` geprüft werden, sonst gilt er als Versagen.
- Dateien: Diagnosekopien unter `/tmp/claude-1002/s/671466400801/scratchpad/diag/`. Das Projekt `thermo.py` ist unverändert.

## Bracket-Prüfung rf 0,1 und 10 (16.12.2026, `bracket_check.py`, Ausgaben `bracket_rf*_n*.out`)

Jeder Punkt eines Brackets wurde einzeln auf Status und Texo geprüft (21 Punkte je Bracket, 0,9·lo bis 1,1·hi).

| rf | Dichte | Ergebnis | Bewertung |
|---|---|---|---|
| 0,1 | 10¹⁸ | Übergang 270 K zwischen 1,119·10⁻³ (ok, 269 K) und 1,133·10⁻³ (ok, 270,3 K), alle Punkte `ok` | **gültig: 1,13·10⁻³** |
| 10 | 10¹⁸ | Übergang zwischen 3,286·10⁻⁴ (ok, 270,0 K) und 3,326·10⁻⁴ (ok, 271 K), alle `ok` | **gültig: 3,31·10⁻⁴** |
| 0,1 | 10¹⁹ | Texo bleibt bei 160–162 K bis 6,8·10⁻³; im Bracket 5,96–6,26·10⁻³ fünf `noconv`-Punkte | **nicht bestimmt**: kein 270-K-Übergang im Bracket; der frühere Wert 6,1·10⁻³ war ein Löserartefakt |
| 10 | 10¹⁹ | Texo steigt bis 250 K bei 1,55·10⁻², ein `noconv` bei 1,56·10⁻², danach `hydro` ab 1,64·10⁻² | **nicht bestimmt**: der frühere Wert 1,53·10⁻² ist kein 270-K-Übergang |
| 10 | 6·10¹⁹ | Texo bei 159–160 K bis 9,4·10⁻³; ein `noconv` bei 8,55·10⁻³ | **nicht bestimmt**: der frühere Wert 8,4·10⁻³ war ein Löserartefakt |

Folgerung: Die 270-K-Grenze wird bei 10¹⁹ und 6·10¹⁹ im geprüften Bereich nicht erreicht. Die früheren „Grenzen“ dort waren Abbrüche des Lösers (`noconv`) oder des hydrodynamischen Abflusses (`hydro`). Das ist keine Heizgrenze. Für eine Aussage über diese Dichten braucht es zuerst einen stabilen Löser (siehe Abschnitt Löserstabilität) und eine Entscheidung zur O-Kappe.

## Tieferer Löser-Check (16.12.2026)

Getestet: Aktivmengen-Verfahren für die O-Kappe, Ableitung der O-Kühlung, Dämpfung, Ausschalten einzelner Terme (siehe vorher) und zuletzt **Anderson-Beschleunigung** der Temperatur-Fixpunktiteration (`thermo_and.py`, Historie m = 5 und 10, Dämpfung 0,3).

| Fall | harte Kappe, Relaxation | Anderson m=5 |
|---|---|---|
| 10¹⁸, rf 1, Fx 5·10⁻⁴ | ok, 241,5 K | ok, 241,6 K |
| 10¹⁸, rf 1, Fx 6,5·10⁻⁴ | ok, 259,6 K | ok, 259,6 K |
| 10¹⁸, rf 1, Fx 6,4·10⁻⁴ | noconv | noconv (m = 5 und 10, 3000 Iterationen) |
| 10¹⁹, rf 10, Fx 1,55·10⁻² | ok, 250,2 K | ok, 250,3 K |
| 10¹⁹, rf 0,1, Fx 6,0·10⁻³ | noconv | noconv (m = 10, 3000 Iterationen) |

Befund: Anderson reproduziert die konvergierten Werte auf 0,1 K und löst den Zyklus in den meisten Fällen. Zwei Fälle bleiben ungelöst, auch mit längerer Historie. Das spricht dafür, dass die Abbildung T → T' mit harter Kappe an diesen Punkten **keinen stetigen Fixpunkt** hat, nicht nur einen schlecht konvergierenden. Bewiesen ist das nicht.

Konsequenz für die Zahlen: Für 10¹⁹ bleibt die Grenze offen. Mit Anderson lässt sich rf 10 bei 10¹⁹ jetzt durchrechnen; rf 0,1 bei 10¹⁹ und rf 1 bei 10¹⁸ knapp über der Grenze nicht. Die weiche Kappe konvergiert überall, verschiebt aber die Temperaturen um bis 30 K und ist daher keine Lösung, sondern eine andere Modellannahme.

## Scan bei 10¹⁹ m⁻³ mit Anderson (anderson=5, 17.12.2026, `scan_anderson_rf*_n1e19.out`, `bisect_anderson_rf10.out`)

- **rf 0,1:** Texo steigt glatt von 154 K (2·10⁻³) auf 206 K (0,1 W/m²). Keine 270-K-Schwelle bis 0,1 W/m². Einzelne `noconv` bei 2,3·10⁻³ und 5,1·10⁻² W/m², sonst konvergiert. **Grenze: > 0,1 W/m².**
- **rf 10:** Texo steigt bis 264 K bei 2,59·10⁻² W/m² (konvergiert). Dort bricht der Löser ab (`noconv`, Texo springt auf 113 K). Die Bisektion läuft in ein Fenster, in dem die 270-K-Schwelle nicht konvergiert erreicht wird. Ein Punkt bei 2,97·10⁻² zeigt 270,4 K (`ok`), liegt aber jenseits des Abbruchs; oberhalb 3,4·10⁻² treten `hydro`-Ergebnisse mit unphysischen Temperaturen auf (50 bis 395 K). **Grenze: nicht sicher bestimmt, liegt bei etwa 2,6 bis 3,0·10⁻² W/m², Verlässlichkeit gering.**
- Der frühere Wert bei rf 10, 10¹⁹ (1,53·10⁻²) war mit der harten Kappe ein Löserartefakt. Mit Anderson ist der Zustand bei 1,5 bis 2,3·10⁻² stabil (250 bis 260 K).
- Befund zur Methode: Anderson stabilisiert den Bereich unterhalb des Abbruchs. Oberhalb davon fehlt weiterhin ein verlässlicher Fixpunkt; das ist dieselbe Frage wie die harte Kappe (siehe oben).
