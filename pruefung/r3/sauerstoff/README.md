# Sauerstoff unter Spektrum-Option A (Schritt 0.1, Stand 13. Dezember 2026)

Ziel: die Sauerstoff-Zeile (x(O) in der Oberschicht) neu rechnen, nachdem das ferne UV bei 130–175 nm unter
T_UV = 4 500 K (Spieler, bestätigt) um rund den Faktor 35 gefallen ist.

## Eingaben
- **Wirkungsquerschnitt O₂ (Stufe A für σ):** Schumann-Runge-Kontinuum, Yoshino et al. (2005), J. Mol. Spectrosc. 229, 238,
  Tabelle 295 K, 130,04–175,24 nm, von der CfA-Seite (`https://lweb.cfa.harvard.edu/amp/ampdata/16o2/srcntrt.xsc`),
  Datei `o2_sr_295K_yoshino2005.xsc`. Die 90-K-Tabelle liegt ebenfalls dort (`srcnt90.xsc`), nicht übernommen.
- **Spektrum:** Planck 4 500 K, skaliert wie `planetBandFlux` (Weltblatt). Band 130–175 nm: 1,30·10⁻² W/m².
- **Rekombination:** k3 = 4,7·10⁻³³ cm⁶/s·(300/T)² (N₂-Rate, [mem] aus `weltkarte` Abschätzung A). Die Rate mit Xenon als Stoßpartner ist **unbekannt**; deshalb der Faktor `rateFactor` (0,1 / 1 / 10).

## Ergebnis (Skript `o_gleich.py`, Ausgabe `o_gleich.out`)
- Photolyse-Rate O₂ (unattenuiert, 130–175 nm): **J = 3,0·10⁻⁶ s⁻¹**; flussgewichteter Querschnitt 2,8·10⁻²² m².
- Optische Dicke: τ = 1 erst bei ~0,8 Pa; die Schichten mit 10¹⁶–6·10¹⁹ m⁻³ liegen darunter, also ist J dort unattenuiert.
- Stationäres Gleichgewicht ohne Transport: n_O = √(J·x_O2/k3), x_O = n_O/n_tot, gedeckelt bei 2·x_O2 = 2 %.

| Dichte (m⁻³) | 10¹⁶ | 10¹⁷ | 10¹⁸ | 10¹⁹ | 6·10¹⁹ |
|---|---|---|---|---|---|
| x_O, rateFactor 1, 200 K | ≥ 2 % (Deckel) | ≥ 1,7 % | 0,17 % | 0,017 % | 0,003 % |
| x_O, rateFactor 1, 300 K | ≥ 2 % (Deckel) | ≥ 2 % (Deckel) | 0,25 % | 0,025 % | 0,004 % |
| x_O, rateFactor 0,1 (langsame Rekombination) | Deckel | Deckel | 0,5–0,8 % | 0,05–0,08 % | 0,009–0,013 % |
| x_O, rateFactor 10 | 5–8 % → Deckel 2 % | 0,5–0,8 % | 0,05–0,08 % | 0,005–0,008 % | 0,001 % |

**Folge gegenüber der alten Rechnung:** Die alte Annahme x(O) = 2·x(O₂) = 2 % galt überall (Abschätzung A, Weltblatt
`atomicOxygen`). Unter Option A gilt sie nur bis etwa 10¹⁷ m⁻³. Darüber sinkt der Sauerstoff steil mit der Dichte
(∝ 1/n_tot). Die Heizungstabelle (`scanA4.out`) kennt O nur bis 0,1 %; für 10¹⁸–6·10¹⁹ m⁻³ liegt der Wert also außerhalb
der gescannten Zeilen.

## Was fehlt (warum das noch keine Setzung ist)
1. **175–200 nm ist nachgerechnet** (`o_gleich2.py`, `o_gleich2.out`): Die SR-Banden (1,0)–(12,0) bei 300 K (Yoshino 1992, CfA) tragen nur J = 4·10⁻⁸ s⁻¹ bei, also ~1 % der Gesamtrate. Die Lücke 175,2–179,3 nm ist nicht belegt; mit der oberen Schranke σ = 2,2·10⁻¹⁹ cm² kommen höchstens +3 % dazu. J liegt damit bei 3,03–3,14·10⁻⁶ s⁻¹. Die Rate wird also praktisch vollständig von 130–175 nm bestimmt. Das Herzberg-Kontinuum (200–242 nm) fehlt; es ist nach Yoshino 1992 kleiner als die Banden und ändert J nicht spürbar.
2. **Rate mit Xenon als Stoßpartner unbekannt** (rateFactor). Das ist das Thema der Eingangsliste (Blindprüfung A, Lauf 2/3,
   Sauerstoff: Lauf 3 hält O bei σ_Xe = 10⁻²² m² bei ~2 %, Lauf 2 findet fast null).
3. **Tag und Nacht:** Photolyse läuft nur am Tag (4–6 h), die Rekombination auch nachts. Die Mittelung halbiert J grob.
4. **Transport und Entweichen** sind nicht drin. Der Sauerstoff wird nach oben verfrachtet und entweicht; das senkt x_O.
5. **Ozon und HOx** nicht gerechnet (wie in Abschätzung A).

## Konsequenz für die Heizung (vorläufig, nicht gesetzt)
Mit x_O ≈ 0,02–0,3 % in 10¹⁷–10¹⁹ m⁻³ liegt die tragbare Zusatzheizung nach der Tabelle `scanA4.out` (bei O = 0,1 %) unter
1,3·10⁻⁵ bis 1,7·10⁻³ W/m². Die Setzung W verlangt, dass die Wellen-Heizung bei Dichten unter 10¹⁸ dünn bleibt, und lässt
dann nur etwa 2·10⁻⁵ W/m² durch. Ob die Oberschicht unter Option A trägt, ist damit **offen und eher knapp**. Das ist
die eigentliche Erkenntnis: Die Option A vereinfacht F6, verschärft aber die Oberschicht.

## Nächste Schritte (nicht erledigt)
- Heizungsscan bei O = 0,01 %, 0,03 %, 0,3 % (mit `scanA2b`-Muster, numpy/scipy aus dem Scratchpad).
- rateFactor: Xenon-Rate aus Literatur oder als Spanne offen halten.
- Erst danach: Sauerstoff-Zeile im Weltblatt (`HEAT_TOLERANCE`, `atomicOxygen`) neu setzen, Test ändern, Karte nachziehen.

## Quellenprüfung (15. Dezember 2026)

- Die Datei `o2_sr_295K_yoshino2005.xsc` (CfA) stimmt mit der Veröffentlichung Yoshino et al., J. Mol. Spectrosc. 229, 238 (2005), überein. Stichproben: 150 nm 1,11·10⁻¹⁷ cm², 140 nm 1,44·10⁻¹⁷ cm², 160 nm 4,2·10⁻¹⁸ cm², 170 nm 7,3·10⁻¹⁹ cm², 130 nm 3,6·10⁻¹⁹ cm². Der Verlauf (Maximum ~1,44·10⁻¹⁷ cm² bei 140 nm) ist glatt und plausibel.
- Der MPI-Mainz-Atlas enthält dieselbe Messung (Yoshino 2005, 90 K und 295 K). Er ist deshalb **keine unabhängige Zweitquelle**. Der automatische Download liefert dort nur HTML, eine Zahlen-Gegenprobe konnte ich daher nicht durchführen.
- Die Größenordnung von J ist unabhängig nachvollziehbar: Der Photonenfluss im Band 130–175 nm am Planeten beträgt 0,013 W/m² / (8,2 eV) ≈ 1,0·10¹⁶ m⁻² s⁻¹. Mit dem Mittelwert 6,7·10⁻²² m² des Kontinuums folgt J ≈ 7·10⁻⁶ s⁻¹ ungewichtet, mit spektraler Gewichtung 3,0·10⁻⁶ s⁻¹ (reproduziert). Der Blindprüfer nannte 2,4·10⁻⁸ s⁻¹; diese Zahl folgt aus dieser Rechnung nicht und ist fehlerhaft.
- **Offen:** Eine echte Zweitquelle für J (z. B. Lu et al. 2010 oder Minschwaner et al. 1992, Photonenstrom-Tabellen) fehlt noch. Ebenso fehlt die Quantenausbeute (hier als 1 angenommen, für die Photolyse O₂ → 2 O im Kontinuum nahe 1).

## Zweitquelle für J: Minschwaner (NMT), Stand 15.12.2026

- Heruntergeladen: `fitcoef_hot.txt` (280–500 K, 16 003 Zeilen, 49 000,5–57 000 cm⁻¹ = 175,4–204 nm, 0,5 cm⁻¹ Auflösung), aus dem Mainz-/NMT-Ordner `kestrel.nmt.edu/~krm/RESEARCH/SRBANDS/`. Die Readme-Datei (`readme.o2sr`) liefert 404, die Kaltfit-Datei fehlt auf dem Server.
- **Nicht dekodiert:** Die Kopfzeile sagt „fit to xsec vs ((T-100)/10)^2“ mit Spalten a0, a1, a2, maxerr, T. Die einfache Form a0 + a1·X + a2·X² mit X = ((T-100)/10)² ergibt für 49361,5 cm⁻¹ keinen Wert in der Größenordnung 8·10⁻²⁴ cm² (CfA, 300 K). Ohne Readme ist die Formel nicht gesichert, deshalb keine Zahl für J aus dieser Datei.
- **Nutzen trotzdem:** Die Datei deckt 175,4–179,2 nm ab, also die Lücke, für die bisher nur die Schranken 0 bis 1,1·10⁻⁷ s⁻¹ galten. Diese Lücke trägt höchstens ~3 % zu J bei.
- **Ergebnis der Zweitquellen-Suche:** Lu et al. (2010) nicht gefunden. Eine unabhängige Zweitquelle für den Kontinuumsteil (99 % von J) fehlt weiterhin.
