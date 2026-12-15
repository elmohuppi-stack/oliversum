# Oliversum – Roadmap

Stand: 13. Dezember 2026, nach der Durchsicht 8 ([pruefung/r3/durchsicht-8](pruefung/r3/durchsicht-8/README.md)). Code: Version 0.6.71, alter Maßstab.

Diese Datei ist der **Fahrplan**: Was als Nächstes kommt, in welcher Reihenfolge, und woran man erkennt, dass ein Schritt fertig ist. Die Begründungen stehen in den verlinkten Dokumenten. Die Regeln für Welt-Dokumente stehen in [plan.md, Arbeitsregeln](plan.md#reihenfolge).

## Wo wir stehen

| Bereich | Stand |
|---|---|
| Spiel (Code) | 0.6.71 im alten Maßstab (G = 1000×, 1 bar, Tag 20 min). Gebaut: Falke, Karte, Flughilfen, Treibstoff, Astronaut, Planeten und Monde, Auto, Boot, Ballon und Frühflugzeug als Testversionen |
| Welt (Zahlen) | Entschieden am 11.–13. Dezember: G = 100×, R 63,5 km, Leuchtkörper 2,96 Erdmassen, 10 bar Xenon, kein Feuer, Tag 4–6 h, System ausgelegt |
| Weltblatt | [src/world/sheet2.ts](src/world/sheet2.ts) mit 40 Tests (`npx vitest run src/world/sheet2.test.ts`). Noch nicht im Code benutzt |
| Offene Setzungen | Spektrum des Leuchtkörpers, Gletscher-Abschluss, Redox des Kohlenstoffs, Anomalie F10, Hin- und Rückweg (siehe Phase 0) |

## Grundregeln für alle Phasen

1. **Eine Zahl, ein Ort:** Zahlen stehen im Weltblatt, Dokumente verweisen über die Knoten-ID.
2. **Eine offene Rechnung zur Zeit.** Neue Befunde kommen nur als Zeile in die Eingangsliste der [Weltkarte](weltkarte.md#8-eingangsliste).
3. **Entscheidungen trifft der Spieler.** Alles mit „**Spieler**“ wartet auf sein Ja; vorher steht es als Vorschlag.
4. **Vor jedem Commit:** Tests grün, `npx tsc --noEmit` grün, alte Zahlen mit `grep` gesucht.
5. **Fortschritt sichtbar machen:** Lange Rechnungen laufen über `pruefung/fortschritt.py`.

---

## Phase 0 – Die Setzungen schließen (ca. 1–2 Wochen, überwiegend Entscheidungen)

Ziel: Die Welt hat eine Liste fester Setzungen, die sich nicht mehr gegenseitig untergraben. Danach beginnt der Code-Umbau.

| # | Schritt | Wer | Fertig, wenn |
|---|---|---|---|
| 0.1 | **Spektrum des Leuchtkörpers festlegen** (Befund 3.1): ein Planck-Verlauf mit Temperaturminimum, der F6 begründet. Danach Abschätzung A und B mit demselben Spektrum neu rechnen | Spieler (Entscheidung), dann Rechnung | Eine Funktion im Weltblatt, A und B in der Karte mit der neuen Zahl |
| 0.2 | **Gletscher-Abschluss entscheiden** (Frage 85): Modell (a) „H ≈ 300 m“ oder (b) „Gleichgewicht der Oberseite“ | Spieler | Entscheidung in Frage 85; Flächenregel bestätigt oder neu gesetzt |
| 0.3 | **Kohlenstoff als Redox-Bilanz** statt „% C“: Karbonat und Wasser zählen, organischer Kohlenstoff ist eine Senke (Befund 3.4). Frage 84 entsprechend umformulieren | Spieler (Setzung), dann Rechnung | Redox-Bilanz im Weltblatt, Frage 84 aktualisiert |
| 0.4 | **Luftalter** prüfen: genügt „≥ 0,5 Mrd a“ (Befund zu A1, Durchsicht 8, Abschnitt 4.1)? | Spieler | Entscheidung zu A1 in der Karte |
| 0.5 | **F10 als Anomalie** führen, Xenon aus U3 herausnehmen (Befund 3.5, Frage 86) | Spieler | F10 in Weltenbau 2 als Anomalie, U3 nur Platinmetalle und U+Th |
| 0.6 | **Frage 87** (Δv für Hin- oder Hin- und Rückweg) und **Frage 85** (Gelände-Generator) entscheiden | Spieler | Beide Fragen mit „entschieden“ und Datum |
| 0.7 | **Kältefalle und Tropopause** nur als Eingangszeile lassen; **nicht** rechnen, bis Phase 2 sie braucht | – | Nur die Eingangsliste zeigt sie |

**Ende von Phase 0:** Alle Setzungen mit Reichweite 5 sind Entscheidungen (Stufe D mit Folgen auf A oder B). Die Zahlen im Weltblatt stimmen mit der Karte überein.

## Phase 1 – Dokumente aufräumen und Welt-Setzungen sichern (ca. 1 Woche)

Ziel: Dokumente, die man anderen zeigen kann. Heute gibt es drei Fassungen derselben Zahl in einer Zelle.

| # | Schritt | Fertig, wenn |
|---|---|---|
| 1.1 | **Setzungen in [weltenbau.md, Abschnitt 2](weltenbau.md#dehnungen) vollständig aufnehmen** (W, x(O), C, Lava, O₂-Geschichte, Flächenregel, trockene kalte Schwester, F10). Die Kette wird sichtbar | Alle acht Setzungen stehen mit Knoten-ID und Grenze |
| 1.2 | **Weltkarte entschlacken:** Die Knoten-Tabelle bekommt nur Stand und Quelle. Die Geschichte jeder Zelle (A1 mit drei Fassungen) wandert ins [Archiv](weltenbau-archiv.md) | Keine Zelle mit mehr als einem Stand; `grep` nach „festgeschrieben“ und „Entscheidung offen“ findet je eine Stelle |
| 1.3 | **Nachträge zusammenführen:** Nachtrag 6 und 7 in den Knoten aufgehen lassen, Kommentare entfernen | Nachtragsabschnitte sind weg oder nur noch Verweise |
| 1.4 | **Stoffdaten belegen** (Stufe A): NIST Webbook für Xenon (T_krit, p_krit, ΔH, c_p), Asplund 2009 oder Lodders 2003 für Häufigkeiten, eine Quelle für Methanhydrat-Zähigkeit | Jede [mem]-Markierung im Weltblatt ist ersetzt oder bleibt mit Begründung |
| 1.5 | **Schrankentests** ins Weltblatt: konstanter Gradient gleich hydrostatischer Integration; Phase über oder unter dem Tripelpunkt | Neue Tests in `sheet2.test.ts` laufen grün |
| 1.6 | **Eine Blindprüfung mit Anker** (Stoffdaten aus 1.4 als Eingabe) für die Heizung, nicht mit dem alten Auftrag | Ergebnis unter `pruefung/r3/` mit README |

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
