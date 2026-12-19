# Oliversum – Roadmap

Stand: 19. Dezember 2026 (Durchsicht der Roadmap; davor 13. Dezember, nach der Durchsicht 8, [pruefung/r3/durchsicht-8](pruefung/r3/durchsicht-8/README.md)). Code: Version 0.6.71, alter Maßstab.

Diese Datei ist der **Fahrplan**: Was als Nächstes kommt, in welcher Reihenfolge, und woran man erkennt, dass ein Schritt fertig ist. Die Begründungen stehen in den verlinkten Dokumenten. Die Regeln für Welt-Dokumente stehen in [plan.md, Arbeitsregeln](plan.md#reihenfolge).

## Wo wir stehen

| Bereich | Stand |
|---|---|
| Spiel (Code) | 0.6.71 im alten Maßstab (G = 1000×, 1 bar, Tag 20 min). Gebaut: Falke, Karte, Flughilfen, Treibstoff, Astronaut, Planeten und Monde, Auto (Rumpler), Ballon und Frühflugzeug (Libelle) als Testversionen; **Boot und Hafen fehlen noch** (Phase 4.1). Messungen liegen bis 0.6.69 vor; `messungen/0.6.70.json` und `0.6.71.json` fehlen |
| Welt (Zahlen) | Entschieden am 11.–13. Dezember: G = 100×, R 63,5 km, Leuchtkörper 2,96 Erdmassen, 10 bar Xenon, kein Feuer, Tag 4–6 h, System ausgelegt; Flächenregel für den Gelände-Generator (Frage 85). **Phase 0 am 19. Dezember entschieden** ([Entscheidungsblatt](pruefung/r3/phase-0-entscheidungen/README.md)): Spektrum 4 500 K, F10 als Anomalie, Luft ≥ 0,5 Mrd a, Redox-Bilanz, Gletscher ~300 m, Δv-Rahmen = Hinweg, kalte Schwester trocken, heiße Schwester mit Xenon-Schweif |
| Weltblatt | [src/world/sheet2.ts](src/world/sheet2.ts) mit 40 Tests (`npx vitest run src/world/sheet2.test.ts`), mit dem Spektrum 4 500 K unter 200 nm (`planetBandFluxA`, bestätigt 19. Dezember). Noch nicht im Code benutzt |
| Letzte Rechnung | **Sauerstoff und Heizung der Oberschicht** (15.–17. Dezember, `pruefung/r3/sauerstoff`, [heizung-A/README_O.md](pruefung/r3/heizung-A/README_O.md)), am 19. Dezember auf diesem Stand abgeschlossen: belastbar nur bei 10¹⁸ m⁻³ (3,3·10⁻⁴ bis 1,1·10⁻³ W/m² für rf 10 bis 0,1), ab 10¹⁹ offen (Eingangsliste). **Noch nicht committet** |
| Offen aus Phase 0 | nichts mehr; Phase 0 ist mit der Wasserannahme (0.3, Spieler, 19. Dezember 2026) abgeschlossen. Nächster Schritt: Phase 1 |

## Grundregeln für alle Phasen

1. **Eine Zahl, ein Ort:** Zahlen stehen im Weltblatt, Dokumente verweisen über die Knoten-ID.
2. **Eine offene Rechnung zur Zeit.** Neue Befunde kommen nur als Zeile in die Eingangsliste der [Weltkarte](weltkarte.md#8-eingangsliste).
3. **Entscheidungen trifft der Spieler.** Alles mit „**Spieler**“ wartet auf sein Ja; vorher steht es als Vorschlag.
4. **Vor jedem Commit:** Tests grün, `npx tsc --noEmit` grün, alte Zahlen mit `grep` gesucht.
5. **Fortschritt sichtbar machen:** Lange Rechnungen laufen über `pruefung/fortschritt.py`.

---

## Phase 0 – Die Setzungen schließen (ca. 1–2 Wochen, überwiegend Entscheidungen)

Ziel: Die Welt hat eine Liste fester Setzungen, die sich nicht mehr gegenseitig untergraben. Danach beginnt der Code-Umbau.

**Entscheidungsblatt** (19. Dezember 2026): alle offenen Punkte mit Optionen, Folgen und Empfehlung in [pruefung/r3/phase-0-entscheidungen](pruefung/r3/phase-0-entscheidungen/README.md).

| # | Schritt | Wer | Fertig, wenn |
|---|---|---|---|
| 0.1 | **Spektrum des Leuchtkörpers festlegen** (Befund 3.1). ✅ **Entschieden 19. Dezember:** Planck 4 500 K unter 200 nm, 5 500 K darüber; Licht unter 145 nm 5·10⁻⁴ W/m² (Planck 4 500 K, `pruefung/r3/f6-pruefung`); **F6 angehoben von 4·10⁻⁴ auf 5·10⁻⁴ W/m² (Spieler, 19.12.2026)**. Die Zahl 1,2·10⁻⁴ war nicht reproduzierbar. ✅ **A** mit dichteabhängigem O neu gerechnet (0.1a). ✅ **B** nachgerechnet (`pruefung/r3/kohlenstoff-B/escape_A.py`): Verlust ändert sich um höchstens 3 %, die Zahlen bleiben | Rechnung | A und B in der Karte mit der neuen Zahl |
| 0.1a | **Heizungsrechnung auf dem heutigen Stand abschließen.** ✅ **Entschieden 19. Dezember:** Ergebnis festgehalten in L1 und Eingangsliste (belastbar bei 10¹⁸, offen ab 10¹⁹); Setzung W bleibt. **Offen:** Skripte und Ausgaben in `heizung-A` und `sauerstoff` aufräumen und committen | Agent | `heizung-A` und `sauerstoff` committet |
| 0.2 | **Gletscher-Abschluss** (Frage 85). ✅ **Entschieden 19. Dezember:** Modell (a), Hydrat fließt wie Eis, H ≈ 300 m, als Setzung; Flächenregel bleibt | – | erledigt |
| 0.3 | **Kohlenstoff als Redox-Bilanz** (Befund 3.4). ✅ **Entschieden 19. Dezember** und ✅ **gerechnet 19. Dezember:** Oxidationskraft aus Karbonat und Wasser (`redoxCarbonNeed`, `redoxAge`), Frage 84 umformuliert. Ergebnis: 1 Gyr bei 1 % O₂ und Lava 0,3 kg/s braucht 2,2 % C; 0,5 Gyr bei 3 kg/s 1,2 %. **Entschieden (Spieler, 19. Dezember 2026):** die Wasserannahme gilt, das Wasser wird über die Zeit verbraucht wie in L4 (keine Doppelzählung mit dem Meeresverlust)| – | Weltkarte A1 und Frage 84 nachgezogen |
| 0.4 | **Luftalter.** ✅ **Entschieden 19. Dezember:** mindestens 0,5 Mrd a, höchstens so alt wie der Planet; Sauerstoff-Geschichte erlaubt, nicht nötig (A1) | – | erledigt |
| 0.5 | **F10 als Anomalie** (Befund 3.5). ✅ **Entschieden 19. Dezember:** F10 in Weltenbau 2 als Anomalie, U3 nur noch Platinmetalle und U+Th (Frage 86 bleibt offen, aber kleiner) | – | erledigt |
| 0.6 | **Frage 87.** ✅ **Entschieden 19. Dezember:** Der Δv-Rahmen gilt für den Hinweg; der Rückweg ist eine eigene Bauaufgabe. Dazu Frage 88: kalte Schwester trocken, heiße Schwester mit Xenon-Schweif | – | erledigt |
| 0.7 | **Kältefalle und Tropopause** nur als Eingangszeile lassen; **nicht** rechnen, bis Phase 2 sie braucht | – | Nur die Eingangsliste zeigt sie |

**Ende von Phase 0:** Alle Setzungen mit Reichweite 5 sind Entscheidungen (Stufe D mit Folgen auf A oder B). Die Zahlen im Weltblatt stimmen mit der Karte überein.

## Phase 1 – Dokumente aufräumen und Welt-Setzungen sichern (ca. 1 Woche)

Ziel: Dokumente, die man anderen zeigen kann. Heute gibt es drei Fassungen derselben Zahl in einer Zelle.

| # | Schritt | Fertig, wenn |
|---|---|---|
| 1.1 | ✅ **Setzungen in [weltenbau.md, Abschnitt 2](weltenbau.md#dehnungen) vollständig aufnehmen** (W, x(O), C, Lava, O₂-Geschichte, Flächenregel, trockene kalte Schwester, F10). Erledigt 19. Dezember: zwei Anomalien und neun Setzungen in einer Tabelle | Alle acht Setzungen stehen mit Knoten-ID und Grenze |
| 1.2 | **Weltkarte entschlacken:** Die Knoten-Tabelle bekommt nur Stand und Quelle. Die Geschichte jeder Zelle wandert ins [Archiv](weltenbau-archiv.md). ✅ **Erledigt 19. Dezember:** Knoten-Tabelle (2.2) auf Wert, Stand und Quelle gekürzt; alte Karte (2.3) und Rangliste (3) auf den aktuellen Stand gebracht; Vollfassungen im Archiv. Die Prüfprotokolle (5.x) bleiben als Belege stehen | Keine Zelle mit mehr als einem Stand (erfüllt); `grep` nach „festgeschrieben“ und „Entscheidung offen“ findet in der Weltkarte keine Stelle mehr, weil die Geschichte im Archiv steht |
| 1.3 | **Nachträge zusammenführen:** Nachtrag 6 und 7 in den Knoten aufgehen lassen, Kommentare entfernen | ✅ **Erledigt 19. Dezember:** Nachträge 6 und 7 als Abschnitt „Nachträge 6 und 7 (aufgegangen)“ mit Verweis; Vollfassung im Archiv; offene Punkte als Zeilen in der Eingangsliste |
| 1.4 | **Stoffdaten belegen** (Stufe A): NIST Webbook für Xenon (T_krit, p_krit, ΔH, c_p), Asplund 2009 oder Lodders 2003 für Häufigkeiten, eine Quelle für Methanhydrat-Zähigkeit | ✅ **Teilweise erledigt 19. Dezember:** Xenon aus NIST belegt (M 131,293; T_krit 289,74 K; Tripelpunkt 161,38 K, 0,816 bar; Siedepunkt 165,02 K; c_p aus Shomate 20,786 J/(mol K)); CI-Häufigkeiten aus Lodders 2003 (U 8,4 ppb, Platinmetalle 3,4 ppm); Methanhydrat: Durham et al. 2003 (Festigkeit 20–40× Eis, belegt nur die Richtung). **Offen:** p_krit des Xenons (NIST-Seite nicht lesbar; Wert 5,84 MPa nur aus Sekundärquelle), ΔH-Verdampfung und Sublimation, Wärmeproduktion U/Th, Hydratdichte, Bolton 1980 und Wasserdaten (alle mit Begründung als [mem] im Weltblatt) | Jede [mem]-Marke im Weltblatt ist ersetzt oder mit Begründung stehen gelassen (Kopf von `sheet2.ts`). Tests 45/45, tsc grün. **Die Werte sind quellenbelegt; Stufe A verlangt zusätzlich die blinde Zweitprüfung (Phase 1.6).** |
| 1.5 | **Schrankentests** ins Weltblatt: konstanter Gradient gleich hydrostatischer Integration; Phase über oder unter dem Tripelpunkt | ✅ **Erledigt 19. Dezember:** zwei Tests in `sheet2.test.ts` (47/47 grün). (a) Trockenadiabate: Geschlossene Form p ∝ T^(c_p/R_s) gleich numerischer Integration der Hydrostatik auf 0,1 % über 0–4 km (Schritte 0,1 m; 1 m-Schritte gaben 0,18 %, also Euler-Fehler). (b) Phase: Dampfast oberhalb, festes Xenon unterhalb des Tripelpunkts 161,38 K; die beiden Äste treffen sich mit **0,85 % Abweichung** (0,823 gegen 0,816 bar), das ist die Grenze der Zwei-Punkt-Clausius-Clapeyron-Näherung und im Test als Schranke festgehalten |
| 1.6 | **Eine Blindprüfung mit Anker** (Stoffdaten aus 1.4 als Eingabe) für die Heizung, nicht mit dem alten Auftrag | 🟡 **Teilweise 19. Dezember:** Anker-Lauf (Molmasse ändert nichts) und unabhängiger Prüfer unter `pruefung/r3/blindpruefung-1.6/`. Prüfer: F_x ≈ 6,6·10⁻⁴ W/m² (Spanne 1·10⁻⁴–3·10⁻³), nur untere Grenze, volle Rechnung nicht konvergiert. **Befunde:** XUV-Basis 130–147 nm übersteigt die stationäre Kühlung der Schicht; F6-Schranke (4·10⁻⁴ unter 145 nm) ist mit 4 500 K nicht vereinbar (1,7·10⁻² am Planeten); Molenbrüche 1,003. **Offen:** vollständiger blinder Lauf ohne alte Zahlen im Auftrag; Quenching-Rate des CO₂ belegen |

## Phase 2 – Code-Umbau auf die neue Welt (ca. 4–8 Wochen)

Ziel: Das Spiel rechnet mit 1:100, 10 bar Xenon, Tag 4–6 h. Zahlen kommen aus dem Weltblatt, nicht aus dem Code.

| # | Schritt | Fertig, wenn |
|---|---|---|
| 2.0 | **Welt 1 einfrieren** (Frage 72): Build 0.6.71 unter eigenem Pfad, eigener `localStorage`-Schlüssel, Spielstände tragen ihre Welt | Alter Build ist unter `games/oliversum/welt-1/` spielbar; neue Stände und alte Stände sind getrennt |
| 2.1 | **Weltdaten als Datenquelle** (`src/world/`): G, Radien, Luft, Tag, Jahr, Stern, System aus Daten, nicht aus Konstanten im Code | Alle Weltwerte stammen aus einer Datei, die das Weltblatt speist |
| 2.2 | **Maßstab 1:100:** G, Grünhafen R 63,5 km, Bahn 0,79 km/s, System aus Phase 0. Gelände, Fernbilder und Leistung neu messen | Systemkarte zeigt sieben Körper, `npm run messung` läuft im Vergleich zu 0.6.71 |
| 2.3 | **Luft 10 bar Xenon:** Dichte, Schall, Skalenhöhe für 305–320 K aus dem Weltblatt; Xenon-Realgas (T_krit 289,7 K) prüfen; `sound.ts`, Flugmodell, Wind, Wolken, HUD | Schall und Dichte im Spiel stimmen mit dem Weltblatt (Test) |
| 2.4 | **Tag 4–6 h und Jahr 25 d:** Drehung, Sonnenstand, Zeitraffer | Ein Tag dauert im Spiel 4–6 h Echtzeit |
| 2.5 | **Ohne Feuer** (T1): Falke ohne Luftatmung, Propeller elektrisch, Rumpler und Libelle elektrisch oder mit Feder, Ballon mit Sonnenwärme oder leichtem Gas | Kein Brenner im Code, Test prüft das Fehlen |
| 2.6 | **Gelände-Generator** nach Frage 85: Fläche über 0,35 km ≤ 3 %, Gipfel bis ~2 km | Generator-Test grün |
| 2.7 | **Fähigkeiten-Schicht** (Frage 73): Anzeigen hängen an Fähigkeiten im Spielstand | Neue Anzeigen lassen sich ausschalten |

**Ende von Phase 2:** Das Spiel läuft in der neuen Welt ohne Fehler in der Konsole, mit der Messung im Vergleich zu 0.6.71. Version 0.7.0.

## Phase 3 – Erkundungs-Test (Frage 27, [stufen/erkundung.md](stufen/erkundung.md))

Ziel: Der Spieler findet heraus, ob Neugier trägt. Notizbuch als erstes Instrument, erprobt mit dem Falken.

| # | Schritt | Fertig, wenn |
|---|---|---|
| 3.1 | Notizbuch: Seiten entstehen aus Messungen (Temperatur und Druck mit der Höhe) | Erste Messung ist im Spiel möglich |
| 3.2 | Test mit dem Spieler: Zeigt das Logbuch Orte statt Lücken? | Ein kurzes Protokoll in `stufen/` |
| 3.3 | Auswertung: Was schaltet Instrumente frei, was ist Lockruf (Frage 1, 73) | Entscheidung in Frage 1 |

## Phase 4 – Die langsame Zeit (Fragen 32, 33, [5](plan.md#schiff))

| # | Schritt | Fertig, wenn |
|---|---|---|
| 4.1 | Hafen und Boot am Weltraumcenter; Startwerte Auto 15 m/s, Boot 6, Ballon 3, Frühflugzeug 35 prüfen | Boot fährt, Hafen ist ein Ort |
| 4.2 | Antriebe ohne Feuer, Feinschliff der Fahrzeuge | Keine Verbrennung im Code |
| 4.3 | **Zeitraffer für Wege** (Frage 33): bei 63,5 km werden Wege lang | Zeitraffer beim Fahren und Fliegen, Tests |

## Phase 5 – Der Hüpfer (Frage 28, [5](plan.md#huepfer))

Kapsel, Feuerwerk, Notizbuch. Der erste Raketenschritt, mit Salpeter als Oxidator (Weltenbau 9).

**Fertig, wenn:** Ein Hüpfer-Flug von Grünhafen in die Bahn ist möglich und misst mit dem Notizbuch.

## Phase 6 – Stufe 7: Schiffbau (Fragen 31, 32, G0)

Teile am Falken, dann der Hangar. Raketen klein: 3–4 km/s, spät 4–5. Kein Kolonisieren.

**Fertig, wenn:** Der Spieler baut ein Fluggerät aus Teilen, das in die Bahn kommt und einen Mond erreicht.

---

## Vorschläge zur Reihenfolge (19. Dezember 2026, noch nicht entschieden)

Aus der Durchsicht der Roadmap. Bis zum Ja des Spielers gilt die Reihenfolge oben.

1. **Phase 0 als ein Entscheidungsblatt:** die offenen Punkte 0.1–0.6 auf einer Seite, je mit Optionen, Folgen und Empfehlung, damit sie in einer Sitzung entschieden werden können. Am meisten wirkt 0.4: Mit „Luft ≥ 0,5 Mrd a“ ist die O₂-Geschichte nicht mehr nötig, und der Kohlenstoff (0.3) wird weniger eng.
2. **Phase 1 teilen:** 1.1 (Setzungen in Weltenbau 2) und 1.4 (Stoffdaten belegen) vor Phase 2; 1.2/1.3 (Weltkarte entschlacken, Nachträge zusammenführen) parallel zu Phase 2, weil sie keine Zahl im Spiel ändern.
3. **Leistung bei 63,5 km früh messen:** vor 2.2 Gelände und Fernbilder in der Werkstatt mit dem neuen Radius messen. Bei 26 km ruckelte es schon („Ein kleines bisschen größer“, [plan.md 3](plan.md#innen-aussen)).
4. **Messungen nachholen:** `npm run messung` für 0.6.71, damit Phase 2 eine Grundlage für den Vergleich hat.
5. **Offen (Spieler):** Ein Notizbuch-Prototyp für die erste Messung (Temperatur und Druck mit der Höhe) schon im alten Maßstab, um früh zu prüfen, ob Neugier trägt. Das widerspricht der Reihenfolge vom 11. Dezember (Code-Umbau vor dem Erkundungs-Test).

---

## Zurückgestellt (nicht in dieser Roadmap)

Diese Punkte sind nicht vergessen, sie kommen nur nicht vor Phase 2:

- **Tiefe Chemie:** Redox-Details, Gletscherfließen, Strahlungs- und Konvektionssäule (L3), N-Körper über 1 Mrd a, Kältefalle, Radien der Riesen (Fragen 76, 77). Sie ändern keine Zahl, die der Spieler sieht. Sie werden erst gerechnet, wenn der Erkundungs-Test zeigt, was gemessen wird.
- **Leben:** Zeit und Stickstoff (B9), Pflanzenfarbe (Frage 67), Kultur ohne Feuer (Frage 69).
- **Multiversum und Mehrspieler** (Fragen 74, 3, 4): später, Godot-Fassung.
- **Namen der Mannschaft** (Frage 71): offene Aufgabe für den Spieler.
- **Gamepad, Refraktion** (Fragen 16, Wunschliste).

## Arbeitsweise für neue Mitwirkende

1. Lesen: [README](README.md), dann diese Datei, dann [weltenbau.md](weltenbau.md) Abschnitt 0 und 2.
2. Die aktuelle Phase ist die erste Phase mit offenen Punkten. Zu Beginn jedes Schritts steht hier, was „fertig“ heißt.
3. Eine Rechnung kommt nur in `pruefung/r3/<name>/` mit `README.md` und ihrer Ausgabe. Lange Läufe sind abbrechbar und zeigen ihren Fortschritt.
4. Entscheidungen mit „Spieler“ werden nicht von Agenten getroffen. Vorschläge stehen als „Vorschlag“.
5. Änderungen ersetzen die alte Stelle. Das Alte wandert ins Archiv. Keine Nachträge auf Nachträge.
