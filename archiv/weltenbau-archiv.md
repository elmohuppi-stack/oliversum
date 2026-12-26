# Oliversum – Weltenbau-Archiv

Hier liegt, was im Anhang von plan.md/weltenbau.md stand und seit dem Maßstab 1:100 (Frage 62, 11. Dezember 2026) oder durch spätere Entscheidungen **überholt** ist: Zahlen und Widersprüche der Welt mit G = 1000×, die Fluorkohlenstoff-Luft und die Kapitelprüfungen von 10. Dezember 2026. **Nichts hier gilt als Tatsache.** Es bleibt zum Nachlesen, warum etwas entschieden wurde. Was weiter gilt, steht in [plan.md](plan-2026-12-26.md) (Anhang „Bereinigung Spiel ↔ Code“), in [weltenbau.md, 13.0](../weltenbau.md#neu-1-100) (Merkliste) und in [weltkarte.md](weltkarte.md) (1.3).

<a id="anhang-widersprueche"></a>
## Anhang (vorläufig): Wiederholungen, Widersprüche, Code ↔ Weltenbau (Stand 10.12.2026, nach 0.6.65)


> **Vorläufig.** Das ist eine Bestandsaufnahme über alle Prosatexte (README.md, plan.md, stufen/*.md) und einen kurzen Abgleich mit `src/`. A–N sammeln, wo Texte einander oder dem Code widersprechen, wo Altes stehen geblieben ist und wo dasselbe mehrfach steht. **O** rechnet alle Rechnungen, Modelle und Simulationen nach (ohne lange n-Körper-Läufe) und entscheidet, wo möglich, die Widersprüche aus A–N. Jeder Punkt nennt die Stellen; die Auflösung (welcher Wert gilt) ist eigene Arbeit. Wenn alles eingearbeitet ist, kommt dieser Anhang wieder weg.



### Sichtung (11. Dezember 2026)

Jeder Teil des Anhangs hat eine Marke. **Spiel** = betrifft plan.md, README, stufen/ oder den Code und gilt für den heutigen Code (Maßstab Kopernikus); vieles davon wird mit der Umstellung des Codes auf 1:100 ohnehin neu geschrieben. **Welt, gilt weiter** = eine Einsicht, die nicht am alten Maßstab hängt; sie kommt beim Neuschreiben des Weltenbaus an ihre Stelle. **Überholt** = Zahlen oder Widersprüche der Welt mit G = 1000× oder der Fluorkohlenstoff-Luft; sie wandern ins Archiv, ohne Korrektur. **Arbeitsweise** = eine Lehre für die Regeln der Weltkarte (1.3). **Erledigt** = kann gestrichen werden.

| Teil | Marke | Wohin | Bemerkung |
|---|---|---|---|
| A 1–5, 11, 12 | überholt | – | Aufbau und Anker des alten plan.md; durch das Auslagern und das Neuschreiben gegenstandslos |
| A 6–10 | Spiel | plan.md 9/10, README, stufen/6-inhalt.md | Wunschliste D sortieren, Chronik, Ordnerstruktur, „Weltblatt geplant“ |
| B | überholt | – | Sonnenabstände von G = 1000× |
| C | überholt, bis auf drei Zeilen | Spiel: Wind am Boden, Mitteltemperatur (HUD 12/20 °C gegen Code 288 K), Druck Landeplatz | Schall, Gradient, Wolken, Haltezeit, CO₂: alte Luft |
| D 1, 2, 4, 5, 6 | Spiel | plan.md 3/6, README, `standard.ts:69` | Gipfelhöhe, **Steilheit (Tests still auf 57°/58° gelockert)**, Wasser gebaut, Landeplatz, Breite der Basis |
| D 3 | überholt | – | Schneegrenze; neu: Frost ab ~150–200 m (Weltkarte 5.11) |
| E 1, 2, 4–6 | überholt | – | Kiesel bei G = 1000×; wird mit dem System neu ausgelegt |
| E 3 | Spiel | `standard.ts:117` | Code-Kommentar zur Gezeitenregel |
| F 1–5 | Spiel | plan.md 3, README, stufen/6-inhalt.md | Monde von Ringfels und Salzlauf: Zahlen im Code gegen Texte |
| F 6 | Spiel ↔ Welt | mit L 1 | Was Dämmer ist |
| F 7 | überholt | – | |
| G 1–4 | überholt | – | Glutstein, Salzlauf bei G = 1000× |
| G 5, 6 | Spiel | plan.md | Geysire und Kleinplaneten nicht im Code, nicht als „geplant“ markiert |
| H 1–5 | überholt | – | Fluorkohlenstoff-Luft |
| H 6 | Spiel | weltenbau.md 13.11, Frage 36 | „nicht im Code“-Aussagen sind veraltet |
| I 1–9 | überholt | – | Wärme, Alter, Sonne, Zyklen bei G = 1000× |
| J | erledigt | streichen | c entschieden (Frage 55) |
| K | Spiel | plan.md, stufen/, README | ganze Tabelle; jede Zeile gegen den Code prüfen |
| L 1, 2 | Spiel ↔ Welt | beim Neuaufbau des Systems entscheiden | Dämmer (Titan oder luftlos), Glutstein (Lava oder Schwefel) |
| L 3, 5, 6 | Spiel | Code | Reif auf Ringfels, Wasser als Boden, Schall nach Breite |
| L 4 | überholt | – | 25-m-Flut gilt bei G = 100× nicht mehr (0,1–0,3 m); der Hafen ist wieder möglich |
| L 7 | Welt, gilt weiter | 13.4/13.5 beim Neuschreiben | Leben und Kultur widersprechen sich (Feuer, Warmblüter, Fische) – mit den neuen Entscheidungen (Weltkarte 5.9) neu fassen |
| M | geteilt | Spiel: README ↔ Plan, Wunschliste ↔ 6-inhalt, Hüpfer, langsame Zeit, Kopernikus-Tabellen · überholt: Kiesel, Sonnenenergie, Luft-Herkunft | |
| N | erledigt | streichen | ersetzt durch diese Sichtung |
| O.0 Punkt 1, 2, 6 | erledigt | – | c_p (ASR, 0.6.66), Entweichen (Weltkarte 5.5), c (Frage 55) |
| O.0 Punkt 3 | Arbeitsweise | Weltkarte 1.3 | Energiebilanz und Treibhaus an *einer* Stelle rechnen; 288 K ohne Treibhaus bei Albedo 0,3 |
| O.0 Punkt 4, 5, 7, 9 | überholt | – | Inneres, Gezeiten, Dichten, Himmel bei G = 1000× |
| O.0 Punkt 8 | Welt, gilt weiter | Kapitel Eis beim Neuschreiben | **offenes Wassereis hält über Mrd a nur unter ~110 K** |
| O.0 Punkt 10 | Spiel | plan.md 5 (Delta-v), Frage 2 | Δv-Tabellen und Ebenenwechsel stimmen für den heutigen Code nicht |
| O.0a | geteilt | Spiel: D-Steilheit · Rest überholt | |
| O.0b, O.0c | überholt | – | |
| O.0d und O.7 Punkt 2, 3, 4, 6, 8, 9 | Welt, gilt weiter | 13.5/13.37 beim Neuschreiben | Stickstoff als Engpass, Lagerstätten aus *nicht* Verbranntem, Nahrung ≠ HANPP, Rodung statt Photosynthese, Städtezahl, Ernte |
| O.0d und O.7 Punkt 1, 5, 7, 10 | überholt | – | Gezeitenkraft (Planet wohl gebunden), Warmblüter (5.9), Groß |
| O.1 (Abschnitte 1–12) | Spiel | plan.md | gilt für den heutigen Code; nur übernehmen, was nach der Umstellung auf 1:100 noch stimmt |
| O.2 – O.6 | überholt | Archiv | Kapitelprüfungen bei G = 1000×; ausgenommen die hier genannten Punkte (Eis, Steilheit, Gesellschaft) |
| O.8 – O.12 | überholt | Archiv | Luft bei 1 bar und Fluorkohlenstoff; die Lehre (Stoffdaten nachschlagen) steht in Weltkarte 1.3 |

**Ergebnis:** Von ~2 000 Zeilen bleiben für das Spiel die Teile A 6–10, C (drei Zeilen), D, E 3, F 1–6, G 5–6, H 6, K, L 1–3/5/6, M (Spielteil), O.0 Punkt 10 und O.1 – grob 250 Zeilen. Für die Welt bleiben drei Einsichten (Eis, Gesellschaft, Leben/Kultur) und eine Lehre (Energiebilanz). Alles andere ist überholt.



### A. Aufbau und Form
1. **Reihenfolge der Abschnitte:** „## 14 Fahrplan“ steht mitten in 13 (nach 13.14, vor 13.16); 13.16 steht vor 13.15; das Inhaltsverzeichnis nennt 14 vor 13.
2. **Doppelter Anker `#klima`:** 13.7 und 13.35 tragen beide `<a id="klima">`. Der Link in 13.4 meint 13.7, landet aber je nach Browser woanders.
3. **Kaputte Tabellen:** Frage 43 hat in einer Zeile eine vierte Spalte; in der Tabelle in 13.18 steht vor der Zeile „Gürtel“ eine kursive Anmerkung, die die Tabelle zerreißt.
4. **Falsche Querverweise:** 14 Fahrplan, Zeile 6, „Raumfahrt-Technik (13.19) → 13.18“ (die Nummern passen nicht zum Inhalt); 13.23 verlinkt „(13.13)“ auf `#luft` = 13.6; „Weiterarbeiten 4“ in C Teil 3 meint einen anderen Punkt.
5. **Fahrplan-Status veraltet:** Zeile 3 „Geschichte“ ohne ✅, obwohl 13.16 da ist.
11. **13.23 „Für 0.6.59 fehlen …“** – die Liste ist gebaut, steht aber noch als offen da.
12. **Tippfehler:** „Winstdruck“, „Wasserplan“ (statt Wasserplanet), „Schrittweise“ (Satzmitte), „bewegtess“.

### B. Einheitenfehler „Mio km“ statt „tausend km“

Die Sonnenabstände stehen an mehreren Stellen in **Mio km**, gemeint sind **tausend km** (die Zahlentabelle hat 5 990 km, 13.21 rechnet mit „1,6·10⁵ Wasserplaneten-Bahnen“, der Code mit `5990e3 m`):
- „5,99 Mio km“ – Frage 7, Frage 58, 13.23
- „7,0–7,5 Mio km“, „8,5–12,5 Mio“, „9,5 Mio km“ – 13.23/13.24
- „2,1 Mio km“ – 13.26; „4,60 Mio km“ – Tabelle in 13.23


### C. Zahlen, die an verschiedenen Stellen verschieden sind (Luft, Schall, Temperatur)

| Größe | Werte und Stellen |
|---|---|
| Schall am Boden Grünhafen | **120 m/s** (1b, erkundung.md, 6-inhalt 0.6.47, 13.6, 13.7, D „Mach 1 bei 120“) · **116** (README zweimal, 13.9, 13.11) · **~115, Spiel rechnet weiter 120** (Frage 43) · **116 statt 115,2** (13.30) · **115 am Äquator bis 109 am Pol** (13.35 – Äquator ist wärmer, müsste also *über* dem Mittel liegen) |
| Schall andere Körper | Dünenkamm 96 (README) / 97 (Plan); Dämmer 64 (README) / 65 (Plan) |
| Molekülmasse der Luft | 220 u (Code `MOLECULE = 220`, 13.30 „Spielkonstante“) · 222 u (Zahlentabelle, Teile von 13.13) |
| Tonhöhe Glutstein | „1,7-mal höher“ (README) · Faktor 1,32 (13.12) |
| Schall-Verzögerung 1 km | „9 s“ (13.6, 13.12, Wunsch in erkundung.md) · „gut 8 s“ (README, 0.6.47/48) |
| Temperaturgradient | 62 K/km (erkundung.md, 13.4, 0.6.47) · 65 / 65,5 K/km (README, 13.12, Code-Kommentar sound.ts „decided 65 K/km“) |
| Druck halbiert sich alle | 760 m und 750 m (beide in 13.9) |
| Nachtabkühlung | 5–8 K · 6 K (13.4 / 13.12) |
| Wind Glutstein | 12 m/s (0.6.48, 13.11, Frage 36) · 6 (0.6.49, Code) ; Dünenkamm 6 · 10 (Code 10) |
| Luft hält | ~1 Mio a (13.6, Frage 20) · ~10 Mio a (13.10, 13.12) · 6,6 Mio a (13.8) |
| CO₂ | 3 000–10 000 ppm (13.4, 13.30) · 1 112 ppm (13.32) |
| Wolkenhöhe | 1,3 km (Frage 37) · Decke 1 221 m / Band 1,1–1,6 km / Schleier 1,65 km (13.12, Code `deck: 500` Groß) |
| Hydrothermalquellen | 250 m, 25 bar, 200 °C · 100 m, 10 bar, 180 °C (beide 13.4) |



### D. Berge, Meer, Schnee, Landeplatz
3. **Schneegrenze:** 185 m (0.6.6, alt) · 450 / 430 / 452 m.

### E. Kiesel
1. **Bahn/Größe:** 15 km, 12 km, 11,5 km (Groß; Code 11 500) bzw. 29,3 → 28,1 km (Kop) – ältere Zahlen stehen unmarkiert.
2. **Lauf über die Längen:** „10 h“ (6-inhalt 0.6.40) · 2,4 h / 143 min (README, Plan 3 mit Hinweis auf den Fehler).
4. **Wann fällt er:** „in 1–10 Mio Jahren“ (D 0.6.51, 13.30 alt „1 Mio“) · ~6·10⁴ a (Frage 42/44, 13.14) · „passiert auf Grünhafen in einigen Millionen Jahren“ (13.17).
5. **Herkunft:** 13.16/13.23 „Einfang aus dem Gürtel unmöglich, co-orbital, eisig“ · 13.17 „steinig, eingefangenes Gürtelstück (13.16)“ · 13.18 „kam als Eiskörper aus dem eisigen Gürtel“. Frage 45 heißt „entschieden“, das Ende von 13.16 „Offen: Frage 45“.
6. **Gezeiten:** 0,21 m (6-inhalt 0.6.40, Kieselflut) neben 25,6 m Sonnenflut (13.8/13.30) – beides kann stimmen, steht aber unverbunden. Hill-Radius 13,7 · 13,6.

### F. Ringfels und seine Monde, Salzlaufs Monde
7. **13.21 „Planeten 3–12 km“** passt nicht zu den anderen Radiusangaben (Größe nicht genannt).

### G. Glutstein, Salzlauf, Frostkern
1. **Glutstein-Oberfläche:** „Lavaseen, rauchige Atmosphäre“ (stufe 2, Plan 3, 13.4 Exobiologie „warme Ränder der Lavaseen“, 13.12 „heiße Lava unten“) · Schwefelseen 500 K, Exosphäre 1 Pa (spätere Abschnitte). 13.24 „Glutstein ist geschmolzen“ · 13.17 „silikatisch fest“.
2. **Haltezeit der Glutsteinluft:** λ = 1,0 „10⁸–10⁹ a“ (13.19) · 13.10 „unter λ ≈ 2 in Jahrtausenden fort“.
3. **Gipfel Glutstein/Dünenkamm:** 0.6.49 2 200/3 500 (Groß) · Tabelle 13.11 2,93/6,10 km Kop (= 1 200/2 500 Groß).
4. **Salzlauf/Wasserplanet:** Name wechselt; „halb Gestein, halb Wasser“ · ganz Ozean (0.6.63); „Mini-Neptun“ · „kein Mini-Neptun“; Bodendruck ~380 bar (13.23) · 155 bar (13.31); Neigung 2° · ≤ 3°; Frage 58 entschieden (drei Monde) · 13.23 „offen, ob Mond“. Überschrift 13.17 noch „Der äußere Gasriese (geplant)“.

### H. Luft und Chemie
1. **Woher die Schwerluft kommt:** Plan 2 und Frage 35 „aus dem Zerfall schwerer Kerne, wie Radon“ · 13.10/13.13 „nicht aus Zerfall, Moleküle“. 13.23 „actinidenreiches Reservoir, aus dem das Fluor stammt“ · AGB-Herkunft des Fluors (13.13).
2. **Zusammensetzung:** 13.13 „Schwefel- und Kohlenstofffluoride, S–F-Signatur“ · später reine C/F-Luft.
3. **Wie verbreitet Fluor ist:** 13.13 „Fluor häufig im ganzen Universum“ · Frage 43 „das Sonnensystem ist fluorreich, nicht das Universum“ · 13.13 selbst „andere Systeme ohne schwere Luft“.
4. **Sauerstoff:** 13.4 Teil 1 „Luft enthält keinen Sauerstoff und keinen Stickstoff“ neben „15 % O₂“; 13.6/13.7 „O₂ in Tagen fort“, „ohne schwere Atome kein O₂“ · Frage 23 (nicht nötig) und 15 % O₂ mit τ 10³–10⁴ a; 13.12 Punkt 3 „kaum Sauerstoff, kein Ozon“, in Punkt 11 korrigiert, Punkt 3 steht aber noch.
5. **Kalk:** Kalk/Karst/Riffe mit Kalkskelett (13.4, 13.5) · 13.13 „Flussspat statt Kalk“.

### I. Wärme, Geologie, Alter, Zeit

1. **Was Grünhafen heizt:** Frage 25 / 13.7 / 13.8 „Sonnengezeiten sind der Motor, Radioaktivität nicht mehr nötig, 10–30×, 7–17 mSv/a, Kruste 0,007 W/m²“ · 13.15 „Radioaktivität ist der Motor, 40–65×, 0,012 W/m², 10–30 mSv/a“ · 13.8 zitiert „60–85× aus 13.15“ · 13.17 „0,72 W/m² Weltkonstante, Wärme überall Radioaktivität“ · 13.21 „40–65×“.
2. **Konvektion:** 13.15 „leitend, nichts konvektiert“ · 13.28/13.32/13.33 „aktive Konvektion, dynamischer Auftrieb“.
3. **Alter:** 13.7 „Grünhafen ist jung“ · 4,6 Mrd a (Frage 42, 13.14, 13.15, Energie 13.19/13.20) · Vorschlag 2–3 Mrd (13.28) · „2,5 Mrd“ (13.29). 13.28 „Oberfläche jung, keine Kraterlandschaft“ (13.33 löst das für Schildkrater teilweise).
4. **Auswurf:** 13 m (13.15/13.16) · 34 m (Frage 46/47).
5. **Der eine lange Zyklus:** Kiesel-Woche (README) · Präzession (13.27/13.28) · Sonnenatmung (13.29). 13.27 verbietet „Tag, Jahr, Woche“, 13.29 und README benutzen sie.
6. **Finsternis:** 13.30 sagt, Totalität 3,1 s / 143 m/s und +4,2 mag „nicht gehalten“ – 13.26 und Frage 53 nennen sie weiter, die Korrekturtabelle in 13.30 führt sie nicht.
7. **Sonne:** 13.30 „2,3 Sonnenmassen Fusion“ · 13.20/Frage 50 „0,29“; 13.25 „Sonne 10 000-fach zu wenig“ · 2·10⁷ / 2 000× an anderer Stelle.
8. **13.9 „Mach 2,0 = dreifacher Schall“** – Wortlaut widerspricht sich selbst.
9. **Zahl der Anomalien:** 13.19 zählt G als Anomalie, 13.13 hat G als Hintergrund entschieden; die rückläufige Drehung ist durch Einschlag erklärt, wird aber teils noch als Anomalie geführt.


### J. Lichtgeschwindigkeit

**Aufgelöst am 10. Dezember 2026:** Frage 55 entschieden, echtes c. 13.1, die Zusammenfassung, Fragen 3/50/54/55, 13.20, 13.26/13.29 und das Weltblatt (`sheet.test.ts`) sind umgestellt.


### L. Weltenbau ↔ Code (Physik, die der Code anders hat)
4. **Gezeiten:** 25,6 m Sonnenflut alle ~10 min (13.8/13.30), Häfen ausgeschlossen (13.31 „offener Hafen unmöglich → Slipanlage“) – das Meer im Spiel steht still. Gleichzeitig planen 1b, 5, 13.5 und Frage 33 weiter einen Hafen.
7. **Leben/Kultur:** 13.4 „Funde könnten Module freischalten (Frage 1)“ · nur Instrumente; „Riff ohne Fische“ · kleine Fische; „keine Warmblüter, keine Vögel“ · Bewohneroption „Gefiedert“, intelligente Bewohner; „Kein Feuer“ (13.4, 13.9) · „Boote nach dem Feuer die älteste Technik“ und Feuerwerk (13.5).

### M. Wiederholungen (dasselbe an mehreren Stellen – Kandidaten zum Zusammenlegen)

- **Kiesel (Lauf, Fall, Gezeiten):** Plan 3, 13.8, 13.14, 13.16, 13.19, Fragen 42/44/57.
- **Sonnenenergie / Alter der Sonne:** 13.19, 13.20, 13.22, Fragen 50/54/55.
- **Luft-Herkunft und Fluor:** 13.6, 13.10, 13.13, 13.23, Fragen 35/43.



### N. Vorschlag zur Reihenfolge der Bereinigung

1. Einheitenfehler B (rein mechanisch).
2. Eine Zahlentabelle als einzige Quelle für „heute“-Werte (Schall, Gipfel, Bahnen, Breite der Basis); alle anderen Stellen verweisen dorthin oder sind als „Stand x.y“ markiert.
3. Dämmer entscheiden (Titan wie im Code oder luftlos wie im Weltenbau) – das ist der größte Widerspruch Code ↔ Welt.
4. Kiesel-Herkunft und -Schicksal, Heizmotor Grünhafens, Alter: je eine Fassung festlegen, die anderen als überholt kennzeichnen.
0. **Zuerst die Modellannahmen aus O.0** (Wärmekapazität der Schwerluft, Entweichen, Energiebilanz/Treibhaus, Wärmequelle des Inneren) – davon hängen viele Zahlen in C, D, G, H, I ab; erst danach lohnt das Vereinheitlichen der Zahlen.
5. Aufbau (Reihenfolge 13/14, Anker, Wunschliste D sortieren) und veraltete „noch nicht gebaut“-Stellen.



### O. Nachgerechnet: Rechnungen, Modelle, Simulationen (Stand 10.12.2026)

> Alle Rechnungen, Modelle und Begründungen von Abschnitt 0 bis 13.37 wurden mit eigenen Python-Skripten nachgerechnet (Eingangswerte aus dem Plan bzw. aus `src/systems/standard.ts`, `check.ts`, `sound.ts`, `sheet.test.ts`), die Testsuite lief grün (47 Dateien, 269 Tests), kurze n-Körper-Tests wurden nachgefahren, **lange n-Körper-Läufe nicht** (deren e-Werte stehen mit „?“). 13.37 kam während der Prüfung dazu und ist in O.7 nachgeprüft. Zeilenangaben in O.1–O.6 beziehen sich auf plan.md im Stand von Commit `04f542c` (vor dem Verschieben dieses Anhangs ans Ende; für Zeilen bis 2201 gilt das unverändert). Einige Stoffwerte (c_p von C₄F₁₀/C₃F₈/SF₆, Schmelzpunkte, NH₃-Eutektikum) stammen aus dem Gedächtnis der Prüfung, nicht aus einer Tabelle – sie sind unten markiert und sollten gegengeprüft werden; die Folgerungen halten aber über den ganzen plausiblen Bereich.
>
> Urteile: **✓** stimmt · **≈** im Rahmen der Rundung · **✗** falsch · **⚠** Konzept fragwürdig · **?** nicht prüfbar.

**Bilanz.** Die *Arithmetik* des Plans ist fast überall sauber: Skalierung Groß ↔ Kopernikus, Massen, Dichten, Hill- und Einflussradien, Umlaufzeiten, Resonanzleiter, Leuchtkraft, Gleichgewichtstemperaturen, Kernschatten, Scheibengrößen, Kalender, Präzession, Δv- und Energiewerte von 13.36, die Werte aus dem kurzen n-Körper-Test in 13.22. Die schweren Fehler sitzen fast alle in **Modellannahmen**, und mehrere davon tragen ganze Ketten von Folgerungen. Sechs unabhängige Prüfungen sind dabei auf dieselben Kernprobleme gestoßen:

#### O.0 Die quer liegenden Befunde (nach Wirkung sortiert)
1. **Wärmekapazität der Schwerluft (betrifft 13.6, 13.7, 13.12, 13.30, 13.35, Fragen 20/37, `src/physics/sound.ts`).** Der Plan setzt c_p = 4k je Molekül („sechs Freiheitsgrade“). Ein Perfluorkarbon mit 200–250 u hat real etwa 17–27 k; die Luft hat **c_p/R = 22,1 (826 J/(kg·K)), γ = 1,047** (mit echten Stoffdaten nachgerechnet in **O.8**). Folgen:
   - trockene Abkühlung **≈ 12 K/km statt 62–65** (oben mit g ∝ 1/r² weniger), Schall **106 m/s** statt 116;
   - 0 °C liegt bei ~1,5 km, also über allen Gipfeln, nicht bei ~450 m; die Pole sind kaum kälter (O.9); die Wolkendecke bei 1,3 km / 200 K fällt;
   - ab c_p ≳ 0,7 kJ/(kg·K) kondensiert gehobene Luft gar nicht (der Partialdruck fällt schneller als der Sättigungsdruck) – die ganze Höhenleiter (`deck`, `deckLow`) hängt daran;
   - **der Code widerspricht sich selbst:** `CP = 4k/m` gehört zu γ = 4/3, das eingestellte `GAMMA = 1.23` ergäbe 49 K/km; der Kommentar „both fit“ stimmt nicht. Die Begründung „O₂ senkt γ“ ist umgekehrt (O₂ hebt γ).
   - Mit dem *Spiel*-c_p wiederum ist die feuchte Adiabate 22,6 K/km bei 65 K/km trocken – gesättigte Luft wäre stark labil, Gewitter zwingend. „Neutral, Landregen, kein Donner“ (13.35) hält **in keinem** der beiden Fälle. Auch „neutrale Troposphäre ⇒ keine barokline Instabilität“ ist umgekehrt (Eady-Wachstum ∝ 1/N).
   - Eine steile Abkühlung bekäme man nur mit *schweren Atomen* statt großer Moleküle (der in Frage 23 verworfene Weg).
2. **Entweichen der Luft (13.8, 13.10, 13.12, 13.19, Fragen 20/35, `sheet.test.ts`).** λ wird am Boden statt an der Exobase angesetzt. Bei λ_Boden ≈ 6–13, 0,3 bar und g ∝ 1/r² gibt es keine Exobase im üblichen Sinn; die Luft strömt hydrodynamisch, energiebegrenzt ab. Die Haltezeiten (1 Mio / 6,6 Mio / 10 Mio a) sind damit **nicht begründet**; mit erdähnlichem EUV wären es 10²–10⁴ a, für 1 Mio a dürfen nur ~3 kW in die Hebung gehen. **Glutstein** (λ ≈ 1, bei 800 K 0,63): freier Abfluss, 1 Pa in Sekunden bis ~10⁴ a – „thin but bound“ im Weltblatt stimmt nicht, die Haltezeit 10⁸–10⁹ a (13.19) ist falsch, 13.10 hat recht. **Dünenkamm** (λ 3,9): 300 Pa halten ~1 600 a, bei warmer Oberschicht Stunden. Das ist die größte offene Baustelle des Weltenbaus: entweder ein ausdrücklicher Nachschub-/Rückhalte-Mechanismus als Weltsetzung, oder die Luft bekommt eine kalte, dichte Oberschicht mit nachgerechneter Energiebilanz.
4. **Inneres und Wärme (13.7, 13.8, 13.15, 13.17, 13.28, 13.32, 13.33).** Bildungswärme 0,6·GM/R = 37 kJ/kg ≈ **37 K** Erwärmung; die Formel 1,4·10¹³/t ist ~30× zu groß, „1,4 W/m² Bildungswärme“ unmöglich (≤ 0,14). Radiogen liefert ein 6-km-Körper ~4·10⁻⁵ W/m². 0,72 W/m² lassen sich bei R = 6,35 km **rein leitend** abführen (Zentrum 760–1 140 K über der Oberfläche, konduktiv ~1 200 K) → kein flüssiger Eisenkern (Kernrand ~640 K), kein Dynamo aus „duktilem Kern“, „magma-nah unter 2,5 km“ falsch (870–1 010 K), aktive Konvektion folgt nicht. Bei ρ 5 526 und 172 MPa wäre Grünhafen ~69 % Eisen (Kern ~5 km, Silikat ~1,35 km). Die Isostasie-Begründung der Berghöhen trägt nicht: die 1,4-km-Platte trägt km-breite Ketten elastisch (Biegewellenlänge 43 km, Last 20 MPa ≪ Gesteinsfestigkeit) – der „Handel Berge gegen Vulkane“ folgt nicht. Gezeitenwärme wird starr gerechnet (k₂/Q 10⁻⁵), behauptet wird ein Magmaozean – beides zugleich geht nicht. **Wenn Vulkane, Dynamo und junge Oberfläche bleiben sollen, braucht es eine ausdrückliche Wärmequelle als Weltsetzung.**
5. **Gezeiten (13.8, 13.14, 13.15, 13.16, 13.19, 13.30, 13.31).**
   - Sonnenflut: Gleichgewichtshub **19,2 m (+12,8 / −6,4)**, nicht 25,6 m (P₂ läuft von −½ bis +1). Die im Code gemessene mittlere Meerestiefe ist 86 m (nicht 45), die Resonanztiefe für 10 min liegt bei ~114 m – die echte Flut kann ein Vielfaches sein. Trocken fallen ~5 % der Meeresfläche, nicht „ein Drittel bis die Hälfte“.
   - Kiesel: die Driftformel mischt Konstant-Q und konstanten Zeitverzug; mit dem genannten k₂/Q = 10⁻⁵ sind es **0,21 m/a und ~1,6·10⁴ a** bis zur Roche-Grenze, nicht 0,037 m/a / 6·10⁴ a. Ein fester Kiesel (Eigenspannung 0,9 MPa) zerfällt nicht an der Roche-Grenze, er schlägt auf. „Eingefangen vor < 10⁵ a“ folgt nicht (begrenzt ist nur die Restlebenszeit).
   - **Gezeitenbindung fehlt:** mit k₂/Q 10⁻⁵ wäre Glutstein in ~15 a gebunden, Dünenkamm in 3·10⁴ a, Frostkern in 2·10⁶ a, Ringfels in 6·10⁷ a – die Tageslängen im Code passen nicht zum Alter. Grünhafens Drehung bremst die Sonne in ~390 a; Rückwärtsdrehung und 22,5° sind ein **Gleichgewicht, kein Einschlagsrelikt** – Einschlag und Einfang sind damit nicht „bewiesen“ (Laplace-Radius ~7 km).
6. **c = 300 km/s (13.1, 13.19).** „Nur kinematisch“ geht nicht: bei festem α fällt die atomare Bindungsenergie um 10⁶, Atome werden 10³× größer. Strahlungsdruck ×10³ und Poynting-Robertson ×10⁶ fehlen: Ringstaub lebt Jahre bis Jahrhunderte statt 10⁷ a (Ringfels' Ringe, künftiger Kiesel-Ring). Muss als Anomalie mit Preis in den Plan oder c wird echt.
7. **Dichten, die keine Materie hat.** Sonne 82,5 g/cm³ bei 5,7·10¹¹ Pa Zentraldruck (Entartung bräuchte ~5·10¹⁴ Pa; normale Materie erreicht ~20 g/cm³) – Weltsetzung oder R ≈ 56 km. Glutstein 9 320 kg/m³ > reines Eisen. Die sechs kleinen Monde (Perle, Muschel, Schaum, Hüter, Nuss, Treiber) haben **20–49 g/cm³**, erzwungen nur durch den Code-Check „SOI ≥ Radius“; physikalisch maßgeblich ist der Hill-Radius, und der ist schon bei Eisdichte größer als der Körper → **eine Code-Grenze als Weltregel** (siehe Gedächtnisregel „keine Code-Grenzen als Regeln“). Der Eisenkern mit λ 15,7 (Frage 35) setzt 15 000 kg/m³ voraus (echtes Eisen: λ 8,2).
9. **Himmel und Zyklen (13.26–13.28).** Gürtelbrocken sind sichtbar: Knolle −2,7 bis −3,5 mag in Opposition, selbst 41 m ~+2 mag. Es gibt **säkulare e- und i-Zyklen** (Laplace-Lagrange mit Code-Bahnen: 100–7 400 Erdtage), länger als die Präzession – „einziger langer Zyklus“ fällt. Jede untere Konjunktion Glutsteins ist ein Transit (scheinbar 2,62° < Sonnenradius 2,94°), alle 23 min. Die irdische Schiefe-Schwankung kommt von den Planeten, nicht von der Mondbahn.
#### O.0a Welche Widersprüche aus A–N die Rechnung entscheidet

| Anhang | Entscheidung |
|---|---|
| B „Mio km“ | bestätigt: tausend km (5,99·10⁶ m) |
| C Schall | im Spielmodell 116–117 m/s; nach Breite **117 (Äquator) → 114 (Pol)**, nicht 115 → 109. Mit echtem c_p ≈ 106 (O.0 Punkt 1) |
| C Gradient, Schnee | im Spielmodell liegt 0 °C bei **~227 m**, nicht 430/450 m; mit echtem c_p über den Gipfeln |
| C CO₂ | das Weltblatt vergisst den Faktor 222/44: **~5 560 ppm** statt 1 112 → 3 000–10 000 ppm (13.4/13.30) stimmt |
| C Wassersäule | ~3 mm entlang der eigenen Adiabate, nicht 14 mm |
| E Kiesel-Fall | weder 1–10 Mio a noch 6·10⁴ a: mit den Plan-Eingängen ~1,6·10⁴ a (Modellmix bereinigen) |
| E Lauf | 141–142,5 min, nicht 143 (kleine Folgefehler bei Wochenzahlen) |
| G Glutstein-Luft | 13.10 hat recht (kurzlebig), 13.19 falsch |
| G Salzlauf-Boden | **~381 bar** (mit Eigengravitation); 155 bar falsch – auch der Kommentar in `standard.ts` |
| H Sauerstoff | „O₂ in Tagen fort“ falsch; Jahrtausende (13.4/13.8 hat recht). O₂-Säule 67 statt 459 kg/m². Die O₂-Bilanz geht nicht auf (Verlust bräuchte 10–100× Vulkan-CO₂ als begrabenen Kohlenstoff) |
| H Molekülmasse | 68 % C₄F₁₀ + 32 % C₃F₈ mit 15 % O₂ = **193 u**; für 222 u müsste der PFC-Anteil im Mittel 255 u haben (mehr als reines C₄F₁₀) |
| I Finsternis | 13.30 bestätigt die Korrektur |
| I Fusion | **0,29** Sonnenmassen, nicht 2,3 |
| F Perle | kreist bei 39,2 km **innerhalb** des inneren Ringrands (42,7 km), nicht in einer Lücke – „Lückenmond“ passt nicht zu den Daten |

#### O.0b Kleinere Rechenfehler (Auswahl)

13.36: 10⁸ Sonnenläufe ≈ 3 800 a (11 000 a sind 10⁸ Umläufe), „zehnmal weniger Köpfe“ → 20–50× bis 10⁴×. · 13.29: 250 000 lokale Jahre = 28 Erdjahre, nicht 50; Umrühren braucht b ≈ 2·10⁶ m, nicht 2·10⁷. · 13.24: Hill-Radius gegen einen gleich schweren Stern ungültig, Roche-Lobe ~0,38 d statt 0,7 d. · Wanderer hält ~5·10⁵ Umläufe (~120 a), nicht „einige Tausend“. · 0,72 W/m² heben Grünhafen um 0,13 K (nicht 0,04), Dämmer um 4,4 K. · Mindestmasse eines Sterns skaliert mit G^(−3/2): ~5·10²⁴ kg statt 1,6·10²⁶. · Dosis ohne Radon ~3× zu niedrig; Luft schirmt Bodenstrahlung nicht ab; Radon sinkt nicht in Täler (unter der Homopause mischt alles). · Knolles Einflussbereich 7,5 km (nicht 10,2), Hüter/Nuss/Treiber 0,72/0,73/1,60 km, Schaum 3,9 km. · Kleinplaneten 71/58/64/50 K, nicht alle 81 K. · Gürtelbrocken haben Kiesels alte Dichte. · Endgeschwindigkeit „Nase voran“ ohne eingebauten Mach-Widerstand: 341 statt 381 m/s. · Hüpfer realistisch 1–3 km, nicht 2–6. · XeF₄ ist bei 288 K fest; ein superschweres Edelgas hätte ~290 u. · Karst: CO₂-Partialdruck 33 Pa ≈ 0,8× Erde, nicht „dreimal“. · Falke: 5,9 % der Erd-Orbit-Energie (2,9 % ist die Flucht-Energie). · 20 % NH₃ gefrieren bei ~240 K, nicht 200 K (*Gedächtniswert*). · „Grün ist eine Eisenlinie“ umgekehrt: wer grüne Linien schluckt, sieht dunkel aus. · Feuer hängt am O₂-Anteil und am löschenden Trägergas, nicht an 16 kPa (Schluss „kein Feuer“ hält stärker). · Sonnenuntergang verschiebt sich um ~0,5 s (Aberration), nicht 1,6 s. · Option „alle Atome ×8“ macht die dichten Monde nicht gewöhnlich. · λ-Vergleich „13,0 vs. 5,8“ stellt 137 K gegen 288 K; bei gleicher Temperatur 12,9 vs. 12,0. · Thermische Schilde gleichen sich in < 1 Mio a aus, nicht 4–40 Mio a.

#### O.0c Nicht geprüft

(13.37 ist inzwischen geprüft, siehe O.7.) Die langen n-Körper-Läufe (10⁴ Umläufe, Gürtel, Zeilen „alt“ und „Sonne ×50“ in 13.22); Herkunft von R7 (2,4·10⁻³) und die Energiedichte von metallischem Wasserstoff (4,8·10⁷ J/kg).

#### O.0d 13.37 in Kürze (Einzelheiten in O.7)

Die Arithmetik von 13.37 stimmt fast überall (507 / 294 km², 340/km², 115 GW, 12 MW). 10⁵ Bewohner gehen auf dem Kopernikus-Grünhafen – aber **an der Grenze, nicht weit darunter, und aus anderen Gründen**:
1. **Gezeitenkraft ist nicht „sauber“:** sie wird der Drehung des Planeten entnommen, deren Vorrat gegenüber der Sonne nur ~1,8·10¹⁸ J ist. 1 GW hielte die Drehung in ~50 a an (ein 1-km²-Becken in ~16 a) – die Flut ist der „fossile Brennstoff“ dieser Welt; wer sie nutzt, verlängert den Tag. Hub 19,2 m statt 26 m.
5. **Warmblüter gegen 13.4:** gerechnet mit 121 W je Kopf, obwohl 13.4 Warmblüter bei 4,5 kPa O₂ ausschließt (eingeatmet 3,6 kPa, weniger als auf dem Everest). Wechselwarme Bewohner bräuchten ~⅕ der Nahrung.
7. **Nur in Kopernikus:** in Groß bräuchte der Acker selbst bei dreifacher Ernte 129 % des Landes.
10. Kleineres: „ohne Sauerstoff (4,5 kPa)“ widerspricht sich; Niederlande 430–530/km², nicht 340; 1 % Photosynthese-Wirkungsgrad ist ~3× der irdische Landwert.

Die vollständigen Prüftabellen je Abschnitt folgen (O.1–O.7). Die Rechenskripte liegen in `pruefung/o1` … `pruefung/o7` (Python mit `python3 <datei>`; die TS-Messungen am echten Code in `pruefung/o6` mit `npx vitest run --root pruefung/o6 --config vitest.config.mjs [datei]` – sie gehören nicht zur Testsuite; `pruefung/o1/chk.ts` ist ein Skript für `tsx`, das im Projekt nicht installiert ist); der Auftrag an die Prüfung steht in `pruefung/auftrag.md`. Literaturwerte aus dem Gedächtnis sind dort mit „(G)“ bzw. „aus dem Gedächtnis“ markiert.
#### O.2 Nachprüfung plan.md, Zeilen 690–1010 (13 Einleitung bis 13.8)

Gerechnet mit `python3` (Skripte: `pruefung/o2/calc.py`, `pruefung/o2/air.py`) und mit `npx vitest run src/world/sheet.test.ts` (Weltblatt-Ausgabe, grün). Eingangswerte aus dem Code: k = 6350/2600 = 2,4423; Grünhafen R = 6 350 m, g = 9,81; Sonne R = 24 423 m, g = 564 → GM☉ = 3,364·10¹¹ m³/s²; a(Grünhafen) = 42 000·100^(1/3)·k = 476 120 m; Kiesel a = 28 086 m, R = 1 343 m, g = 0,7; G = 1000 × 6,674·10⁻¹¹; Luft 220 u (Code) bzw. 222 u (Weltblatt), γ = 1,23, c_p = 4k/m, p₀ = 0,3 bar.

---

##### 13 Einleitung (Zeilen 690–703)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 696 | Grünhafen mit Erddichte bei G×1000 | ρ = 3g/(4πGR) = 5 526 kg/m³ | ✓ | |
| 696 | Monde teils viel dichter als Eisen | Hüter 48 800 kg/m³, Kiesel 1 864 kg/m³ | ✓ | |
| 700 | Luft ~220 u, Schall ~116 m/s „weil 15 % O₂“ | √(1,23·k·288/220 u) = 115,7 m/s | ≈ / ⚠ | Die Zahl stimmt, die Begründung nicht: Von 120 auf 116 kommt man allein über γ (1,33 → 1,23). Mehr O₂ macht die mittlere Masse *kleiner* und den Schall *schneller* (bei 222-u-Träger und 15 % O₂ wäre m̄ = 193 u und c = 124 m/s mit γ = 1,23). Siehe auch 13.6 zu γ und c_p. |

##### 13.1 Lichtgeschwindigkeit (Zeilen 704–727)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 710 | Quer durchs System ~20 s | 2·3 401 km / 300 km/s = 22,7 s | ≈ | |
| 710 | Falke 1 900 m/s = 0,6 % von c | 0,63 % | ✓ | |
| 715 | Sonne→Grünhafen 1,59 s; Gürtel 6,9–7,3 s; nächster Stern 37 d | 1,587 s; 6,92–7,29 s; 36,7 d | ✓ | |
| 715 | „Ein Sonnenuntergang ist 1,6 s später zu sehen, als er stattfindet“ | Sonne ruht (fast) im Schwerpunkt → keine Lichtlaufzeit-Verschiebung ihrer Richtung. Was wirkt, ist die Aberration durch Grünhafens Bahngeschwindigkeit: v/c = 840/300 000 → 0,16° → ±0,53 s Verschiebung des Untergangs | ⚠ | Der Untergang ist ein Ereignis am Beobachter (Drehung), nicht auf der Sonne. Um 1,59 s verspätet sieht man nur Ereignisse **auf** der Sonne (Flecken, Flackern). Der messbare Effekt beim Untergang ist die Aberration (~0,5 s, Vorzeichen je nach Bahnrichtung). Als Forschungsauftrag umformulieren. |
| 716 | Lichtdruck 7,4·10⁻³ Pa, 1 600× irdisch | 2 229/3·10⁵ = 7,43·10⁻³ Pa; 1 638× | ✓ | |
| 716 | α mit c/1000 ≈ 7,3 | 7,30 | ✓ | |
| 716 | „Die elektrische Kopplung muss mitziehen … c ist ein kinematischer Wert, kein neuer Freiheitsgrad“ | Hält man α = e²/(4πε₀ħc) fest und senkt c um 10³, muss e² um 10³ fallen. Dann sinkt Rydberg = α²m_ec²/2 um **10⁶** und der Bohr-Radius ħ/(αm_ec) wächst um **10³**: keine gewohnte Chemie. Chemie *und* α halten geht nur mit m_e × 10⁶ und ħ × 10³ (dann wird Materie bei festem m_p/m_e 10⁶-mal dichter). Außerdem: Photonen derselben Energie (2 eV) hätten bei festem h eine 1000-mal kürzere Wellenlänge (≈ 0,6 nm) | ⚠ | Mit „die Kopplung zieht mit“ allein ist das nicht zu retten. Die Elektronen in Atomen laufen mit αc ≈ 2 190 km/s, also schneller als dieses c. Ehrlich ist: c = 300 km/s ist ein **Axiom, das mit der Atomphysik nicht vereinbar ist**. Dann gehört es als Anomalie nach Regel 0.3/0.4, nicht als „kinematischer Wert“. |
| 718 | r_s(Sonne) = 7,5 m; 1 km braucht 134 M☉ | 2GM/c² = 7,48 m; 1 000/7,48 = 134 | ✓ | |
| 720 | Fahrt nahe c braucht ~160× das Δv des Falken | c/1 900 = 158 | ≈ | Das gilt für Δv = c. Um wirklich nahe an c zu kommen, braucht man die Rapidität: für 0,9 c sind es 1,47 c, also 230 × 1 900 m/s. Mit chemischem Strahl (≈1–3 km/s) wäre das Massenverhältnis e^(100…300), also unmöglich. Der Satz unterschätzt den Haken. |

##### 13.2 Sonne (Zeilen 728–736)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 732 | Erde bei G×1000: 12,7 km Durchmesser | R ∝ 1/G bei gleicher Dichte und gleichem g: 12,74 km | ✓ | |
| 732 | sonnenähnlicher Stern ~20 000 km Radius, ~3 000× Planet | M_Stern ∝ G^(−3/2) → 6,3·10²⁵ kg; R ∝ GM/T_c ∝ G^(−1/2) → 22 000 km; 3 470× | ≈ | Die Skalierung stimmt. Hinweis: Das Weltblatt (`rFusion`, 13.21) nimmt für die Fusionsgrenze M = 1,6·10²⁶ kg, also 0,08 M☉/1000 (∝ 1/G). Die Mindestmasse für Wasserstoffbrennen geht aber mit G^(−3/2): 0,08 M☉/31 623 = 5·10²⁴ kg. |
| 733 | Sonne = 850 M_Grünhafen; 82 600 kg/m³; 10× Eisen | 850,5; 82 605; 10,5× | ✓ | |
| 733 | „3·10⁷-mal zu leicht für einen Stern“ | sonnenähnlich (1 M☉·G^(−3/2)): 1,25·10⁷; Mindestmasse für Wasserstoffbrennen: 1,0·10⁶ | ≈ | Größenordnung 10⁷ stimmt für einen *sonnenähnlichen* Stern. Für *irgendeinen* Fusionsstern fehlt nur der Faktor 10⁶. |

##### 13.3 Zeit (Zeilen 737–750)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 740 | Jahr 59 min, Sonnentag 19,9 min, Ringfels-Jahr 19 h | 59,3 min; 1/(1/30+1/59,3) = 19,92 min (rückläufig); 18,9 h | ✓ | |
| 742 | Jahreszeiten alle Viertelstunde | 59,3/4 = 14,8 min | ✓ | |
| 744 | f = √1000: g = 0,0098; Jahr 31 h, Tag 10,5 h | 9,81/1000; 59,3·31,6 = 31,2 h; 19,9·31,6 = 10,5 h | ✓ | Die Folgerung (Zeitraffer am Boden) stimmt. |
| 749 | 1 Erdjahr = 8 900 GH-Jahre, 26 400 Sonnentage, 17 500 Drehungen | 8 867; 26 399; 17 532 | ✓ | |
| 749 | Merkur 19 Mrd Umläufe; 470× bzw. 2 100× | 1,91·10¹⁰; 464; 2 136 | ✓ | |

##### 13.4 Leben (Zeilen 751–862)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 755 | 42 % Wasser, 294 + 212 km² | 212/506 = 41,9 %; 4πR² = 506,7 km² | ✓ | |
| 755 | 181 km² = gut 2/5 Usedom; Komodo 390 km² | Usedom 445 km² → 0,41 | ✓ | Komodowarane leben auch auf Flores (13 500 km²). Als Beispiel für die Inselregel trägt das trotzdem. |
| 756 | Flut 25,6 m (±12,8 m) alle 10 min, Sonne | Gleichgewichtsflut ζ = (M☉/M)(R/d)³R·P₂: Amplitude 12,81 m (P₂ = 1) und −6,4 m (P₂ = −½). **Hub am Äquator = 1,5·12,8 = 19,2 m**; Halbperiode 19,9/2 = 9,96 min ✓ | ✗ | Hub 19,2 m statt 25,6 m (Faktor 4/3; „±12,8“ setzt fälschlich das Tal so tief wie den Berg). Für den festen Planeten ist h₂ ≈ 0,002 (μ̃ ≈ 1 400), also stimmt das Wasser mit der Gleichgewichtsflut überein. **⚠ Konzept:** Bei 10 min Periode, 250 m Tiefe (√(gh) = 50 m/s, Wellenlänge ≈ 30 km) und Becken von 10–20 km liegen die Meere nahe an der Resonanz. Die echte Flut kann ein Vielfaches oder einen Bruchteil davon betragen, und die Gezeitenströme am „breiten Watt“ wären heftig. Die Gleichgewichtsflut taugt hier nur als Größenordnung. |
| 757 | Pol–Äquator 10 km | πR/2 = 9,97 km | ✓ | |
| 761 | Einschläge: einige 100 m/s, ~1/1000 der Energie je kg | (300–1 000 m/s / 20 km/s)² = 2·10⁻⁴ … 2,5·10⁻³; Komet bei Grünhafens Bahn 990 m/s (vs. 840 m/s Bahn) | ≈ | Der Schluss „kein Massenaussterben“ folgt nicht aus der Energie je kg allein: Im Verhältnis zur Bindung des Planeten ((v/v_esc)²) ist ein Einschlag hier ähnlich „groß“ wie auf der Erde. Tragfähig ist ein anderes Argument: 0,05–0,5 MJ/kg reichen nicht, um Gestein zu schmelzen oder zu verdampfen (≈ 1–10 MJ/kg), also keine Dampfwolke und kein globaler Glutregen. |
| 762 | Flucht 353, Bahn 250 m/s | 353, 250 | ✓ | Lithopanspermie: Auswurf ohne Stoßsterilisation und Transfer in Stunden, das ist plausibel. |
| 775 | Licht 2 229 W/m² = 1,64× Erde | 1,638 | ✓ | |
| 776 | Nacht kühlt den Boden 5–8 K | Weltblatt 6,3 K (mit Ω siderisch); mit dem Sonnentag Ω = 5,26·10⁻³: 7,7 K | ≈ | Rechnet ohne Gegenstrahlung der IR-aktiven Luft, ist also eine Obergrenze. |
| 777 | 0,3 bar → Wasser siedet bei 69 °C; 100 m Tiefe: 10 bar, ~180 °C | p_sat(69 °C) = 29,8 kPa; p(100 m) = 10,1 bar, T_s = 180 °C | ✓ | Die Formulierung „Leben über 69 °C … ~180 °C“ liest sich, als gäbe es Leben bis 180 °C. Bekannt ist die Grenze bei ≈ 122 °C, 180 °C ist nur die Siedegrenze. |
| 778 | Luft 2,78 kg/m³, ~222 u | Weltblatt 2,78 | ✓ | Widerspruch „enthält keinen Sauerstoff“ steht schon im Anhang (H4). |
| 779/785 | O₂ 15 % = 4,5 kPa ≈ Erdluft auf gut 11 km; Fünftel des irdischen | 4,5/21,2 = 0,21; Normatmosphäre 11,5 km → 4,4 kPa O₂ | ✓ | |
| 779 | λ(O₂) = 0,83 (288 K) / 1,75 (137 K) | 0,832 / 1,750 | ✓ | |
| 779 | τ(O₂) ≈ 10³–10⁴ a | Jeans (Exobase-Dichte 1/(σH)), 0,3 bar, 15 %: 1 700–2 000 a; diffusionsbegrenzt (b ≈ 1,3–1,8·10²⁰ m⁻¹s⁻¹ für O₂ in C₄F₁₀-artigem Gas): 1 350–1 900 a | ≈ | Am **unteren** Rand: eher 1–2·10³ a als 10⁴. Im diffusionsbegrenzten Fall hilft eine kalte Oberschicht dem O₂ **nicht** (der Fluss ∝ b/H_a steigt sogar etwas, wenn es kälter wird). |
| 779 | „Feuer braucht ~16 kPa O₂, bei 0,3 bar über 50 %“ | 16/30 = 53 % | ⚠ | Rechnung ✓, Physik ✗: Ob etwas brennt, hängt vor allem am **Molenbruch** des O₂ und an der Wärmekapazität des Verdünners (adiabatische Flammentemperatur), nicht am Partialdruck. Auf dem Everest (pO₂ ≈ 7 kPa) brennen Kocher. Der Schluss „kein Feuer“ hält trotzdem, und zwar **stärker**: 15 % O₂ in einem Gas mit sehr hoher Wärmekapazität je Molekül, und Perfluorkohlenstoffe (C₄F₁₀ = CEA-410) sind technische **Löschmittel**. Die Begründung sollte man austauschen. Das Weltblatt (`'Feuer nein (16 kPa)'`) ebenso. |
| 785 | Warmblüter brauchen ~10× O₂ je kg | Ruhestoffwechsel endotherm/ektotherm ≈ 5–10× | ≈ | |
| 785 | Sauropoden bei 15 kPa O₂ = 71 % | 15/21,2 = 0,71 | ≈ / ? | Die Paläo-O₂-Werte für Jura/Kreide streuen (≈ 15–30 %). Sauropoden waren nach heutigem Stand eher **nicht** wechselwarm (schnelles Wachstum, Luftsäcke). Als Beleg für „große langsame Wechselwarme bei wenig O₂“ taugen sie also schwach, und 15 kPa sind das 3,3-Fache von 4,5 kPa. |
| 785 | Mehr O₂ geht nicht: das Trägergas müsste schwerer sein und würde bei 288 K ausregnen (C₅F₁₂ siedet bei 302 K) | Siedepunkt 302 K bei 1 atm ✓. p_sat(C₅F₁₂, 288 K) ≈ 60 kPa (Clausius-Clapeyron, ΔH ≈ 26 kJ/mol) > 24 kPa Partialdruck | ⚠ | Am Boden regnet es **nicht** aus. Auf der steilen Adiabate wäre p_sat = 24 kPa bei ≈ 265 K erreicht, also ≈ 350 m über dem Meer. Erst dort kondensiert es. Außerdem ist „schwereres Trägergas nötig“ nur eine Folge davon, dass die Skalenhöhe (1 099 m) aus dem Code festgehalten wird. Das ist eine Code-Annahme, kein Weltgesetz. |
| 791 | Jeans: Kühlung 288 → 137 K senkt den Verlust des 222-u-Gases auf 1/200–1/600, beim O₂ auf 1/2,4 | Verhältnis √T(1+λ)e^(−λ): 1/435 und 1/2,42 | ✓ | Gilt nur innerhalb des Jeans-Bilds. Zu dessen Gültigkeit siehe 13.8. |
| 805 | O₂-Säule 4,5 kPa = **459 kg/m²** | Bei 15 % Molenbruch in gut gemischter 220-u-Luft: N_O₂ = 0,15·p/(g·m̄) → **67 kg/m²** | ✗ | 459 kg/m² = p/g gilt nur für ein reines O₂-Gas. In der Mischung trägt das schwere Gas das leichte mit. Für CO₂ macht der Plan es genau richtig (Faktor m̄/m_i), für O₂ nicht. |
| 806/810 | Vulkan-CO₂ 4–9·10⁻⁴ kg/m²/a ≈ Erde | Erde 0,3 Gt/a / 5,1·10¹⁴ m² ≈ 6·10⁻⁴ | ✓ | |
| 810 | Säule **2–6 kg/m²** bei 10⁴ a Verweilzeit | Fluss × τ = 4–9 kg/m² | ✗ (klein) | Aus den eigenen Zahlen folgen 4–9 kg/m², also 0,2–0,44 kPa bzw. 0,65–1,5 %. |
| 810 | 2–6 kg/m² → 0,1–0,3 kPa, 0,3–1 %, 2–7× Erde | x = (col/44 u)/(p/(g·220 u)): 0,33–0,98 %; p = 98–294 Pa; Erde 0,042 kPa → 2,3–7× | ✓ | Das ist richtig gerechnet (gemischtes leichtes Gas). **Entscheidet den Anhang-Punkt C „CO₂“:** Das Weltblatt rechnet `co2ppm = col·g/p` **ohne** den Faktor m̄/m_CO₂ = 222/44. Aus seinen eigenen Eingaben (3,4 kg/m²) folgen **5 560 ppm (168 Pa)**, nicht 1 112 ppm (33 Pa). Der Fehler steht in `sheet.test.ts`, der Plan-Bereich 3 000–10 000 ppm ist konsistent. |
| 810 | „Pflanzen ab 150 ppm = 0,015 kPa“ | 150 ppm·101 kPa = 15 Pa ✓ | ⚠ (klein) | Für die Pflanze zählt der Partialdruck. 15 Pa sind hier ≈ **500 ppm**. Das Weltblatt vergleicht ppm mit 150 ppm, das ist der falsche Maßstab. |
| 810/811 | „treibhaus-arm, … Treibhaus grob 10–20 K; Albedo real 0,35–0,4, hebt sich auf“ | Weltblatt: IR-optische Tiefe τ = **31–61**, τ = 1 erst in 3,8–4,5 km Höhe. Graues Modell T_s = T_e(1+¾τ)^(1/4): τ = 31 → 640 K. Mit der Adiabate (65 K/km) unter einer Emissionshöhe von 3,8 km: T_s ≈ T_e + 250 K. 10–20 K entsprechen τ ≈ 0,2–0,4. Albedo 0,4 → T_e = 279 K, 0,35 → 284 K | ⚠ | Das passt nicht zusammen: Ein 0,3-bar-Mantel aus Perfluorkohlenstoff (C₄F₁₀ ist eines der stärksten Treibhausgase, mit Banden im 8–12-µm-Fenster) und eine „kalte Oberschicht“, die selbst abstrahlt, erzwingen eine **deutlich wärmere** Oberfläche als T_e. Entweder ist die Luft im IR fast durchsichtig, dann gibt es auch keine kalte Oberschicht als Strahler und keine Bremse für den Verlust (13.4 Z. 791, 13.8). Oder sie ist IR-dick, dann sind 288 K bei 390 W/m² nicht zu halten. Das ist der zentrale Widerspruch im Klima. |
| 811 | 390 W/m² → 288 K; Erde braucht 33 K | (390/σ)^(1/4) = 288,0 K; 255 → 288 | ✓ | |
| 815 | Meer → 100 m: 6,2 K | 62 K/km → 6,2 (Code 65,5 → 6,5) | ✓ | |
| 827 | Jahr = drei Tage | 59,3/19,9 = 2,98 | ✓ | |
| 827 | Tagesringe „wenige Tausendstel mm“ | 3 mm/a Zuwachs, ~200 Wachstumstage × 72 Tage/Erdtag, ×1,6 → ≈ 0,3 µm | ✗ (klein) | Es sind **Zehntausendstel** mm. Das stärkere Argument: Eine Holzzelle ist 20–40 µm groß, ein „Ring“ unter einer Zelle kann gar nicht entstehen. |
| 828 | Wachstum 1,6× (390 vs 238 W/m²); 50 → 30 Jahre; ¼ Mio GH-Jahre | 1,64; 50/1,64 = 30,5; 30·8 867 = 2,7·10⁵ | ≈ | Lichtsättigung und Linienspektrum (nur Teile nutzbar) sind nicht berücksichtigt. Linear 1,6× ist eine Obergrenze. |
| 836 | Hb bei 4,5 kPa halb gesättigt | P₅₀ (Mensch) = 3,6 kPa → ~60–65 % (alveolär weniger) | ≈ | |
| 836 | 4,5 kPa → 1,8 mg/L O₂ im Wasser (Erde 8–10) | Henry: 8,3·0,212 = 1,76 (25 °C), 10,1·0,212 = 2,14 (15 °C); Meerwasser ~20 % weniger | ✓ | |
| 837 | Karbon 30 % O₂, Riesentiere; Tracheen reichen bei 4,5 kPa nur Zentimeter | | ≈ | |
| 846 | Quallen 0,5–1 mg/L, Fische 4–5 mg/L | Literaturgrößen | ≈ | |
| 852 | Quellen „250 m, 25 bar, 200 °C“ | p = 0,3 + 24,5 = 24,8 bar; T_sied = 224 °C > 200 °C | ✓ | Die „100 m/10 bar/180 °C“ in Z. 777 sind die Siedegrenze, keine zweite Quellenangabe. Beide Zahlen sind physikalisch richtig (Anhang C). |
| 852 | Flut 25,6 m | siehe Z. 756 | ✗ | 19,2 m |
| 860 | Glutstein 500 K = 227 °C | ✓ | ✓ | |
| 869 | „Wälder zu Recht grün: Fe 527 nm, Mg 518 nm im Grünen … Die Farbe der Pflanzen ist die Farbe der Sonne“ | Linien: Fe I 527,0 nm, Mg b 517–518 nm ✓ | ✗ (Konzept) | **Umgekehrt.** Ein Blatt hat die Farbe des Lichts, das es *nicht* schluckt. Ein Pigment, das auf die grünen Linien abgestimmt ist, schluckt Grün und sieht unter dieser Sonne **dunkel** aus (fast schwarz, denn außerhalb der Linien kommt kaum Licht), unter weißem Licht purpurn. Chlorophyll sieht grün aus, *weil* es Grün nicht nutzt. Teil 1 (Z. 775: „Die Farben der Pflanzen sind darum andere“) ist richtig, Punkt 7 widerspricht ihm. Das „Gesetz“ „grün ist eine Eisenlinie“ (Z. 873) fällt damit. |
| 871 | Sonnenkocher statt Herd | 2 229 W/m², Tag 10 min hell | ✓ | |

##### 13.5 Gesellschaft (Zeilen 878–891)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 883 | Bahn 250 m/s, Treibstoff ≤ Eigengewicht | Δv ≈ 300–400 m/s mit Verlusten; Schwarzpulver v_e ≈ 800 m/s → Massenverhältnis 1,45–1,65 | ✓ | |
| 887 | Bündel Feuerwerksraketen schafft es fast | v_e ≈ 600–800 m/s, Treibstoffanteil 0,4 → Δv ≈ 300–400 m/s vor Widerstand | ≈ | Bei 2,78 kg/m³ Luft und kleinen Raketen sind die Widerstandsverluste groß. „Fast“ ist optimistisch. |
| 884 | 294 km² tragen Zehntausende | Ackerbau-Dichten 10–100/km² → 3·10³–3·10⁴ | ✓ | 13.36 setzt später 10⁵ (340/km²), das ist eher eine dichte Ackerbau- oder Stadtgesellschaft. Bei N-Mangel und ohne Feuer ist das hoch gegriffen. |

##### 13.6 Luft und Schnee (Zeilen 892–930)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 897 | Erde: λ(N₂) an der heißen Obergrenze ~200 | GMm/(r_exo kT) bei 500 km, 1 000 K: 195 | ✓ | |
| 898 | N₂ bei 15 °C: H = 8,7 km | 8,72 km | ✓ | |
| 898 | „flöge in Stunden weg“ | λ = 0,73 → Blow-off, durch die Energie begrenzt: 1 bar N₂ (10⁴ kg/m²·62 kJ/kg) braucht bei 390 W/m² ≥ 18 Tage, wenn alles Sonnenlicht dafür draufgeht | ≈ | Eher Wochen bis Jahre als Stunden. Die Aussage „flöge weg“ stimmt. |
| 899 | 450·k = 1,1 km; 220 u, 2,8× langsamer; λ = 5,8 | 1 099 m; √(220/28) = 2,80; 5,78 | ✓ | |
| 899 | hält ~1 Mio a; doppelt so warm 80 000 a; = 9 Mrd GH-Jahre | Jeans mit λ an der Oberfläche, 0,3 bar: 0,17 Mio a (288 K); bei 576 K: 23 000 a; 10⁶·8 867 = 8,9·10⁹ | ≈ / ⚠ | Im eigenen Modell eher 0,2 Mio a (13.8 sagt 0,6 Mio a für 1 bar, also 0,18 für 0,3 bar). Grundsätzlich siehe 13.8: Das Jeans-Bild ist hier nicht gültig. |
| 900 | Milliarden Jahre bei H ≈ 400 m (λ ≈ 16) | 6 350/16 = 397 m; Jeans → 1,3–2 Mrd a | ✓ / ⚠ | im eigenen Modell ✓ |
| 906 | Weg 1: bis 6,3 km bei 1,2 kg/m³ 0,37 bar, unendlich 0,75 bar | ρgR(1−R/r): 0,374 / 0,748 bar | ✓ | |
| 908 | Staudruck 37,5 kPa bei 250 m/s | ½·1,2·250² = 37 500 Pa | ✓ | |
| 914 | ½mv² = 3/2 kT; Xe 131 u, SF₆ 146 u | ✓ | ✓ | |
| 916 | Schall 110–120 m/s, Knall 1 km → 9 s | 115,7 m/s → 8,6 s | ✓ | |
| 917 | Abkühlung je Skalenhöhe: 82 K (zweiatomig), ~36 K (schwer, vielatomig); 33–75 K/km; 0 °C nach 200–460 m | ΔT_H = kT/(m c_p) = T/(c_p/k): zweiatomig 288·2/7 = 82,3 ✓; 36 K ↔ c_p = 8k | ⚠ **schwer** | **Für echte schwere vielatomige Gase ist c_p viel größer.** SF₆ (146 u, das Beispiel des Plans): c_p ≈ 0,665 kJ/(kg·K), γ ≈ 1,09. C₄F₁₀/C₅F₁₂ (13.13): c_p ≈ 0,8 kJ/(kg·K) (≈ 20–23 k je Molekül, Literaturwert aus dem Gedächtnis, nicht nachgeschlagen), γ ≈ 1,05. Damit: **Γ = g/c_p ≈ 12–15 K/km**, −13 °C-Isotherme (Schneegrenze) bei **≈ 2,1–2,5 km**, über allen Gipfeln (724 m). Der Code setzt c_p = 4k/m (sechs Freiheitsgrade), das passt zu einem dreiatomigen Gas, nicht zu einem Molekül mit 14–17 Atomen. Mehr Atome je Molekül machen die Adiabate **flacher**, nicht steiler. Steil (≈ 75 K/km) wird sie nur mit **schwereren Atomen** (Weg „alle Atome ×8“: N₂ mit 224 u, c_p = 3,5k → 75,5 K/km ✓ 13.7). Der Satz „Weg 2 erklärt den Schnee also schon“ stimmt nur für Frage 23, die verworfen wurde. |
| 917 | (Code) γ = 1,23 neben c_p = 4k | Ideales Gas: γ = c_p/(c_p−k) → c_p = 4k ⇒ γ = 1,33; γ = 1,23 ⇒ c_p = 5,35k ⇒ Γ = 49 K/km, Schneegrenze 570 m | ✗ | `sound.ts` ist in sich widersprüchlich (der Kommentar „6,5 Freiheitsgrade … both fit“ stimmt nicht). Schall 116 m/s mit γ = 1,23, Adiabate 65 K/km mit γ = 1,33: Beides zugleich geht nicht. |
| 917 | Schneegrenze ~450 m (`snow` 185·k) | 185·2,4423 = 452 m; Weltblatt 428 m bei c_p = 4k | ✓ (im Modell) | |
| 918 | O₂ λ ≈ 0,8, „in Tagen fort“; „ohne schwere Atome gäbe es gar keinen Sauerstoff“ | Jeans 1 700 a, diffusionsbegrenzt ~1 900 a (0,3 bar, 15 %) | ✗ | Als Nebengas im schweren Träger geht O₂ in **Jahrtausenden**, nicht in Tagen. Damit ist 13.4/13.8 (10³–10⁴ a) richtig und 13.6/13.7 falsch (entscheidet Anhang H4). |
| 924 | Erdluft 6,5 K/km → Schneegrenze 2,3 km; Gipfel 35–75 % R; in 2,3 km noch 12 % | 15/6,5 = 2,31 km; 2,3–4,75 km / 6,35; e^(−2,3/1,1) = 12,4 % | ✓ | Ironie: Mit realem C₄F₁₀ (≈ 12 K/km) läge man genau in diesem Fall. |

##### 13.7 Klima, Geologie, schwere Atome (Zeilen 931–973)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 938 | O₂ λ ≈ 0,8, CO₂ λ ≈ 1,2, „in Tagen fort“ | 0,83 / 1,14; τ ~ 10³ a | ✓ / ✗ | λ stimmt, „Tage“ ist falsch (siehe 13.6 Z. 918). |
| 944–946 | Atome ×8: N₂ 224, O₂ 256, CO₂ 352, H₂O 144, H₂ 16, He 32 u | ✓ | ✓ | |
| 946 | Schall ~120, 75 K/km | N₂×8: c_p = 3,5k → 75,5 K/km; Schall √(1,4·k·288/224 u) = 122 | ✓ | Nur in diesem (verworfenen) Weg stimmt die steile Adiabate (siehe 13.6). |
| 947 | Wasser 8 t/m³, Gestein 22, Eisen 63 | ✓ | ✓ | |
| 950 | G×125 reicht | 1000/8 | ✓ | |
| 951 | „Die dichten Monde werden gewöhnliche Brocken und sind nicht mehr dichter als Eisen; die Sonne (82 600) bliebe dichter als schweres Eisen“ | ρ = 3g/(4πGR): G/8 ⇒ **jede** abgeleitete Körperdichte ×8, ebenso Eisen ×8 | ✗ | Das Verhältnis Körperdichte zu Materialdichte bleibt **gleich**. Hüter wäre mit 390 t/m³ weiter 6× dichter als schweres Eisen. Die Sonne hätte 661 t/m³, nicht 82,6. Der behauptete Gewinn „räumt im Weltenbau auf“ existiert nicht. (Dass die Option verworfen ist, betrifft nur das Spiel, nicht diese Rechnung.) |
| 952 | Menschen ~22 cm | 1,75 m/8 | ✓ | |
| 953 | Strahl √8 langsamer: 1,2 statt 3,3 km/s | 3,3/2,83 = 1,17 | ✓ | |
| 957–960 | Schwingungen √8; CO₂ 42 µm, H₂O 18 µm; D₂O 3,8 °C/101,4 °C; Stöße √8 seltener | 15·2,83 = 42,4; 6,3·2,83 = 17,8 | ✓ | |
| 963 | Abkühlzeit R²/κ: 10⁵–10⁶ a | 6 350²/10⁻⁶ = 1,28 Mio a | ✓ | |
| 964 | Kiesel-Gezeitenwärme ~5 kW (k₂/Q = 10⁻⁵) | T = 1,5(k₂/Q)Gm²R⁵/a⁶ = 7,5·10⁶ N·m; ×|n−Ω| = 5,5 kW | ✓ | |
| 964 | Sonnenflut 55× höher; hält die Drehung in ~390 a an; Moment 2,3·10¹⁰ N·m; 1,2·10⁸ W = 0,23 W/m² = 2,7× Erde | 54,7; 2,25·10¹⁰ N·m; I = 0,33MR²: 387 a (0,4: 469 a); 1,18·10⁸ W; 0,234 W/m²; 0,234/0,087 = 2,7 | ✓ | k₂/Q = 10⁻⁵ passt zum steifen Körper (k₂ ≈ 1,1·10⁻³, Q ~ 100). Das Venus-Gleichgewicht ist eine Weltannahme. |
| 964 | „eine Wärmequelle für die Vulkane, die nicht versiegt“ | Gleichmäßig beheizte Kugel im Leitungsgleichgewicht: T_Zentrum − T_Oberfläche = qR/(2k) = 0,23·6 350/(2·3) = **243 K** | ⚠ **schwer** | Der Wärme*strom* ist da, die *Temperatur* nicht. Das Innere wird ≈ 530 K warm (mit Konvektion noch kühler). Für Schmelze (≥ 1 400 K) braucht es **q ≳ 1,4 W/m²** (2kΔT/R), also das 6-Fache. Ohne starke örtliche Bündelung gibt es **keine Vulkane und keinen flüssigen Kern** (siehe 13.8). |
| 965 | Erdkrusten-Radioaktivität 0,007 W/m²; 10–30× → 0,07–0,2 | H = 6,1·10⁻¹⁰ W/kg × M/A = 1,17·10⁷ kg/m² → 0,0071 | ✓ | Auch 0,2 W/m² ergeben nur ≈ 210 K Innenüberhöhung. |
| 966 | Bildungswärme gibt nach 1 Mio a noch 0,44 W/m² (5× Erde), nach 10 Mio fast nichts | Akkretionsenergie ≈ 0,6·GM/R = **37 kJ/kg → ΔT ≈ 37 K**. Die Formel q = 1,4·10¹³/t setzt 1,2 MJ/kg (ΔT ≈ 1 200 K) voraus | ✗ **schwer** | Ein Körper mit v_esc = 353 m/s (so viel wie Vesta) wird durch seine Bildung nur um einige zehn Kelvin warm. Richtig wäre q ≈ 4,4·10¹¹/t W/m², nach 10⁵ a 0,14 W/m². „Grünhafen ist jung und noch heiß“ trägt nicht. Heiß machen ihn nur kurzlebige Radionuklide (²⁶Al, wie bei Vesta). |
| 967 | Glutstein: M/d³ 593 vs 0,85 kg/m³, 700×; Flut ~41 m; dreht in 14,6 min gegen ein 16,6-min-Jahr | 593,3 / 0,854 → 695×; 40,8 m (Amplitude); 14,61 / 16,64 min | ✓ | Die 41 m sind die Gleichgewichtsflut eines **flüssigen** Körpers. Der feste Glutstein hebt sich nur um h₂·41 m ≈ 4 cm (h₂ ≈ 9·10⁻⁴). Für die Heizung zählt k₂/Q, das ist nur Wortwahl. |

##### 13.8 Schwerluft, Magnetfeld, Mond (Zeilen 974–1010)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 977 | R, g, v_esc, 507 km², 5,93·10¹⁵ kg | ✓ | ✓ | |
| 979 | verloren 1−e^(−t/τ); 10⁵ a bei τ = 90 Mio a → 1/1000 | 1,1·10⁻³ | ✓ | |
| 981–986 | Tabelle τ(220 u, 1 bar): 91 / 6,6 / 1,4 / 0,6 Mio a; Verlustanteile | Jeans mit λ **an der Oberfläche** und Exobase-Dichte 1/(σH): 45 / 4,3 / 1,1 / 0,55 Mio a; Anteile 1 %, 14 %, 78 %, 51 %, 81 % ✓ | ≈ im Modell / ⚠ **schwer** im Konzept | (1) Der Jeans-Parameter gilt an der **Exobase**, nicht am Boden. Das Weltblatt legt sie selbst auf 3,8 R → λ_exo = 5,8/3,8 = **1,5**, also Blow-off. (2) Rechnet man das isotherme Profil richtig mit 1/r²-Schwere, fällt die Dichte nie auf den Exobase-Wert: n(∞) = n₀e^(−λ) = 2·10²² (288 K) … 8·10¹⁹ m⁻³ (137 K) ≫ 1/(σH) ≈ 2–4·10¹⁵ m⁻³. Eine Exobase gibt es erst ab λ ≳ **22**. (3) Damit herrscht hydrodynamisches Entweichen, und die Rate ist **energiebegrenzt**. Die Bindung beträgt nur 62 kJ/kg (0,14 eV je 222-u-Molekül). Damit die 0,3-bar-Luft 1 Mio a hält, dürfen höchstens **≈ 3 kW** (1,5·10⁻⁸ des absorbierten Sonnenlichts, 2·10¹¹ W) in die Hebung gehen. Bei einem erdähnlichen EUV-Anteil (10⁻⁶–10⁻⁵ von S, Wirkungsgrad 0,15, Querschnitt bei 3,8 R) wären es **500–5 000 a**. Die Tabelle und der Satz „der Hebel ist die Temperatur oben“ hängen also an einer unbelegten Annahme: Die Sonne müsste fast kein EUV haben, oder die oberste Luft müsste jede Heizung sofort wieder abstrahlen. Bei einer Plasmasonne mit Linienspektrum (13.20) ist eher das Gegenteil zu erwarten. Zusätzlich: Mit realem c_p (≈ 0,8 kJ/(kg·K)) ist c_pT = 230 kJ/kg > GM/R = 62 kJ/kg, die Bernoulli-Konstante ist positiv, und die Luft könnte schon mit ihrer eigenen Wärme abströmen (mit c_p = 4k: 43 kJ/kg < 62, gebunden). |
| 988 | 1 099 m bei 15 °C ⇒ 222 u; Xe −103 °C; scaleHeight 1,9 km | 222,0 u; −103,3 °C; 1 863 m | ✓ | |
| 988 | Schall 120 (220 u, γ 1,33), 123 (γ 1,4), Xe 175 | 120,3 / 123,4 / 174,5 | ✓ | Das „116 wegen 15 % O₂“ siehe 13 Einleitung. |
| 989 | Schwere vielatomige Gase strahlen im IR gut und kühlen die Oberschicht; 200 K als Weltwert | – | ⚠ | Dieselbe IR-Dicke erzwingt einen großen Treibhauseffekt (13.4, Z. 811). Beides zugleich mit 288 K am Boden geht nicht. |
| 990 | N₂: 408 m/s > 353; λ = 0,75; unter λ ≈ 3 nicht mehr Jeans | v_p = 414 m/s; λ = 0,73 | ✓ | Die Gültigkeitsgrenze ist hier nicht λ ≈ 3, sondern die Existenz einer Exobase (λ ≳ 22, siehe oben). |
| 991 | 20 % O₂ bei 1 bar: 17 000 a (288 K) bis 35 000 a (150 K); 0,3 bar: 5 000–10 000 a | Jeans: 7 750 / 8 490 a; diffusionsbegrenzt: 6 230 / 4 500 a; bei 0,3 bar ÷3,3 | ≈ (Faktor 2–4 zu lang) | Kälte hilft O₂ kaum. Diffusionsbegrenzt verkürzt sie τ sogar. |
| 991 | Erde: Photosynthese setzt O₂ in 1 000–10 000 a um | ≈ 2 000–4 000 a | ✓ | |
| 991/795 | O₂ als Fluss (Gleichgewicht Produktion × τ) | Verlust = 0,15·N/τ = **0,2–2 mol O₂/(m²·a)**. Photosynthese gibt je O₂ ein C in Biomasse. Bleibt das O₂ nicht zum Rückoxidieren, muss dieses C begraben werden, und das braucht CO₂-Zufuhr von **0,01–0,09 kg/(m²·a)**. Vulkane liefern 4–9·10⁻⁴ kg/(m²·a) = 0,009–0,02 mol | ⚠ **schwer** | Die Massenbilanz geht nicht auf: Der Vulkan-CO₂-Fluss deckt nur **1–10 %** des O₂-Verlusts. Der CO₂-Vorrat (2–9 kg/m²) wäre in 20–1 000 Jahren in Biomasse gebunden. Die Alternative (H aus Wasser entweicht mit) kostet **7,5–75 m Wasser je Mio a**: Die Meere (≤ 250 m tief, 42 % Fläche) wären in wenigen Mio a fort. „Der Atem der Lebenden“ als Dauerzustand braucht also eine eigene Reduktionsquelle (CO₂ oder Fe²⁺ aus dem Gestein im Umfang von ~100× Erd-Vulkanismus) oder ist nur eine Episode. Die Forschungsidee ist trotzdem gut, gerade wegen dieses Rätsels. |
| 992 | Gleichgewichtssäule: 3 058 kg/m² / 2 Mio a = 1,5·10⁻³; 2,5× Erd-CO₂ | 1,53·10⁻³; 2,55× | ✓ (Arithmetik) | Das hängt am τ aus der Tabelle (siehe ⚠ oben). Dass Vulkane Perfluorkohlenstoffe in der Menge des Erd-CO₂ liefern, ist nicht belegt (?). |
| 994 | Ion in 8–11 s über eine Skalenhöhe; ionisiert 0,0008–0,08 % | H/v: 1 100/147 = 7,5 s; 8 s × 10⁻⁶ … 10⁻⁴ = 8·10⁻⁶ … 8·10⁻⁴ | ✓ | |
| 996 | Magnetosphäre bei 10⁻³–10⁻² T 40–60 R (250–380 km) | Chapman-Ferraro mit Erd-Sonnenwinddruck: 32–69 R | ≈ / ? | Der Sonnenwinddruck dieser Sonne ist unbekannt. |
| 1000 | Druck im Zentrum 171 MPa | ρgR/2 = 172 MPa | ✓ | „Eisenkern 77 MPa“ ? (nicht nachvollziehbar). Mit Eisenkern läge der Zentraldruck **höher** als 172 MPa, nicht niedriger. |
| 1000 | „Erddichte“ und „3-km-Eisenkern“ | Bei 172 MPa ist Gestein unkomprimiert. 5 526 kg/m³ mit Eisen 7 870 und Fels 3 300–4 000 kg/m³ verlangen einen Kern von **4,7–5,0 km Radius, 56–69 % der Masse** (merkurartig) | ⚠ | Die Erde hat 5,5 t/m³ nur durch Kompression (unkomprimiert ≈ 4,0–4,4). „Erddichte“ heißt hier: ein Merkur. Ein 3-km-Kern verlangt einen Mantel mit 5,2 t/m³. |
| 1000 | Eisenschmelzpunkt ~1 810–1 830 K; „Kern ganz flüssig“ | Schmelzpunkt ✓. Innentemperatur bei q = 0,07–0,44 W/m²: Überhöhung qR/2k = 75–470 K | ✗ **schwer** | Der Kern kann nicht flüssig sein. Er bekommt keine 1 800 K (Bildungswärme 37 K, Gezeiten 243 K, 10–30× Radioaktivität 75–210 K). Damit fällt auch der Dynamo. |
| 1000 | Thermischer Dynamo plausibel; ~1 MW Ohm | J = B/(μ₀L), σ = 10⁶ S/m, L = 3 km: 0,8 MW bei 10⁻² T ✓. Magnetische Reynoldszahl Rm = μ₀σUL = 3 770·U[m/s] | ⚠ | Selbst bei flüssigem Kern bräuchte es U ≳ 1 cm/s (Rm ≳ 40). Mischungsweg-Abschätzung bei q ~ 0,1 W/m²: U ~ 1 mm/s → Rm ≈ 4. Ein Dynamo ist bei L = 3 km schwer zu halten. |
| 1001 | R²/κ = 1,3 Mio a; 13 000 a für 3-km-Eisenkern | 1,28 Mio a; Eisen κ ≈ 2·10⁻⁵ → 14 000 a | ✓ | |
| 1001 | q = 1,4·10¹³/t: 4,4 / 0,44 / 0,044 W/m² | Rechenweg 1/t ✓; physikalisch: (a) Wärmeinhalt 30× zu groß (siehe 13.7, 37 K statt 1 200 K); (b) vor R²/κ gilt q ∝ t^(−1/2) (Halbraum: 1,1 W/m² bei 10⁵ a, bei ΔT = 1 200 K), danach exponentiell: nach 10 Mio a e^(−77) ≈ 0, **nicht 0,044** | ✗ | 13.7 („nach 10 Mio praktisch nichts“) ist richtig, 13.8 (0,044) falsch. |
| 1002 | U 2,7 ppm, Th 10 ppm, K 2,3 % → 0,007 W/m²; Fläche/Masse 1000× Erde; 10–30× → 0,07–0,2 | 0,0071; 1 000×; 0,071–0,21 | ✓ | |
| 1002 | Dosis 7–17 mSv/a (Erde 2,4), Guarapari 175, Ramsar 260 | Außenstrahlung skaliert ≈ 0,5 mSv/a × 10–30 = 5–15, plus Radon | ≈ | |
| 1003 | Radon 222 u: H 0,99× (220 u), 0,86× (192 u); „sinkt und sammelt sich in Tälern“ | 220/222 = 0,991; 192/222 = 0,865 | ✓ Arithmetik / ⚠ Konzept | Unterhalb der Homopause trennen sich Gase nicht nach Masse, Turbulenz mischt sie. Radon sammelt sich auf der Erde (7,6× schwerer als Luft!) wegen seiner **Quelle** im Boden und stiller Luft (Inversionen, Keller), nicht weil es sinkt. Bei 1 % Massenunterschied ist das Argument nichtig. Außerdem ist die Mischung nicht 192 u: Die Skalenhöhe 1 099 m verlangt eine *mittlere* Masse von 222 u einschließlich O₂, der Träger wäre also ≈ 255 u, und Radon ist **leichter** als der Träger. Den Ort als Lockruf kann man behalten (Höhlen, Inversionstäler), die Begründung muss man tauschen. |
| 1006 | Gezeitendrehmoment ∝ (Ω−n); gegenläufig fällt; innen fällt, außen wandert aus; synchroner Radius kein Attraktor; L_Bahn/(3CΩ) = 0,08 | L/(3·0,33MR²Ω) = 0,076 | ✓ | |
| 1009 | Kiesel 28,1 km, r_sync 31,9 km, n = 4,225·10⁻³ > Ω = 3,491·10⁻³ | 28,09; 31,90; 4,2253·10⁻³ | ✓ | |
| 1009 | Einwärtsdrift **0,037 m/a** bei k₂/Q = 10⁻⁵; **~6·10⁴ a** bis Roche (22,3 km) | da/dt = 3(k₂/Q)(m/M)(R/a)⁵na = **0,21 m/a**; Integration mit a^(−11/2): **1,6·10⁴ a**; Roche 2,44R(ρ_p/ρ_m)^(1/3) = 22,26 km ✓ | ✗ | Faktor 5,7 zu langsam. Kiesel zerfällt in ~16 000 a, nicht in 60 000 a. (Gleiche k₂/Q wie beim Sonnendrehmoment, das der Plan richtig hat.) „Eingefangen vor < 10⁵ a“ wird zu „< ~2·10⁴ a“. |
| 1009 | 34,5 km = 0,99 r_H; Kiesel bei 0,806 r_H; Sonnen-Gezeitenzug 0,35 | r_H = 34,84 km; 0,990; 0,806; 2(M☉/M)(a/d)³ = 0,349 (mit 3 statt 2, im rotierenden System: 0,52) | ✓ | |
| 1010 | Flut 25,6 m (±12,8), Kiesel ±0,23 m, 55:1; 13,7 r_H | 19,2 m Hub (siehe 13.4); 0,234; 54,7; 13,66 | ✗ / ✓ | nur der Hub ist falsch |
| 1010 | Längenlauf 2,4 h, Nicken ±22,5° mit 24,8 min | 2π/(n−Ω) = 2,38 h; P = 24,78 min | ✓ | Bei 0,81 r_H und einem Sonnenzug von 0,35 ist die Bahn stark gestört (Präzession, Exzentrizität). Das Nicken mit ±22,5° ist idealisiert. Im Spiel läuft die Bahn auf Schienen. |

---

##### Wichtigste Fehler (nach Schwere)

1. **Steile Adiabate und Schnee auf ~450 m passen nicht zu einem schweren vielatomigen Gas (13.6, 13.7, Code `sound.ts`).** ΔT je Skalenhöhe = T/(c_p/k). Echte schwere Perfluorkohlenstoffe (und schon SF₆) haben c_p ≈ 12–23 k je Molekül, also Γ ≈ 12–15 K/km und eine Schneegrenze bei ≈ 2 km, über allen Gipfeln. Der Code setzt c_p = 4k (≈ dreiatomig) und ist zudem mit γ = 1,23 unvereinbar (γ = 1,23 ⇒ c_p = 5,35k ⇒ 49 K/km). Eine steile Adiabate liefern nur schwerere *Atome* (der verworfene Weg, Frage 23: 75 K/km).
2. **Die Haltezeiten der Luft (Tabelle 13.8, 13.6 „1 Mio a“, 13.4 „1/200–1/600“) stehen auf einem Jeans-Bild, das hier nicht gilt.** λ wird am Boden statt an der Exobase genommen. Das Weltblatt legt die Exobase selbst auf 3,8 R (λ_exo ≈ 1,5), und eine isotherme Hülle mit 1/r²-Schwere hat bei λ < 22 gar keine Exobase. Das Entweichen ist energiebegrenzt: Für 1 Mio a dürfen nur ≈ 3 kW (1,5·10⁻⁸ des Sonnenlichts) in die Hebung gehen, bei erdähnlichem EUV wären es 500–5 000 a. Hält man an der Luft fest, braucht es eine benannte Weltannahme (z. B. eine Sonne ohne EUV).
3. **Kein heißes Inneres: kein flüssiger Kern, kein Dynamo, keine Vulkane aus Bildungswärme (13.7, 13.8).** Die Akkretionsenergie ist 0,6·GM/R = 37 kJ/kg, das gibt ≈ 37 K und nicht 1 200 K (die Formel 1,4·10¹³/t ist 30× zu groß). Bei 0,23 W/m² Gezeitenwärme liegt das Zentrum nur ≈ 240 K über der Oberfläche. Schmelze verlangt q ≳ 1,4 W/m².
4. **IR-dicke Luft gegen 288 K (13.4 Punkt 1, 13.8).** Das Weltblatt hat τ_IR = 31–61, der Plan nimmt 10–20 K Treibhaus an (das entspräche τ ≈ 0,3). Kalte, strahlende Oberschicht, 390 W/m² und 288 K am Boden schließen sich gegenseitig aus.
5. **Sauerstoff-Massenbilanz geht nicht auf (13.4 „Atem der Lebenden“, 13.8).** Ein O₂-Verlust von 0,2–2 mol/(m²·a) verlangt 10–100× den Vulkan-CO₂-Fluss (begrabener Kohlenstoff) oder kostet 7,5–75 m Wasser je Mio a.
6. **„Grün ist eine Eisenlinie“ ist physikalisch umgekehrt (13.4 Punkt 7).** Ein Pigment, das die grünen Fe/Mg-Linien schluckt, sieht nicht grün aus, sondern dunkel. Teil 1 und Punkt 7 widersprechen sich, und eines der „sechs messbaren Gesetze“ fällt.
7. **c = 300 km/s als „nur kinematisch“ (13.1)** ist mit der Atomphysik nicht zu vereinbaren. Hält man α fest, sinkt die Bindungsenergie um 10⁶, die Atome wachsen um 10³, und Photonen sichtbarer Energie hätten 0,6 nm Wellenlänge. Das gehört als Anomalie mit Preis in den Plan.
8. **Sonnenflut 25,6 m ist um 4/3 zu groß (13.4, 13.8):** Hub 19,2 m. Und bei 10 min Periode und Becken nahe der Resonanz ist die Gleichgewichtsflut nur eine Größenordnung.
9. **Kiesels Fall ist 5,7× zu langsam angesetzt (13.8):** 0,21 m/a statt 0,037, Roche-Grenze nach ~16 000 a statt ~60 000 a.
10. **Kleinere Rechen- und Begründungsfehler:** O₂-Säule 67 statt 459 kg/m²; CO₂-Säule aus Fluss × τ = 4–9 statt 2–6 kg/m². **Das Weltblatt rechnet CO₂ ohne den Faktor m̄/m_CO₂: 5 560 statt 1 112 ppm, damit entscheidet sich Anhang C zugunsten von 3 000–10 000 ppm.** Feuer hängt am Molenbruch und am Löschgas, nicht an 16 kPa. Radon „sinkt“ nicht (1 % Massenunterschied, Mischung unterhalb der Homopause). Die Option „Atome ×8“ macht die dichten Monde *nicht* gewöhnlich (alle Dichten ×8). „O₂ in Tagen fort“ (13.6/13.7) ist falsch, es sind Jahrtausende. Der Sonnenuntergang ist um ≈ 0,5 s (Aberration) verschoben, nicht um 1,6 s Lichtlaufzeit. Der Schall sinkt auf 116 m/s durch γ, nicht durch O₂.


#### O.3 Prüfung plan.md Zeilen 1011–1362 (13.9 bis 13.14)

Gerechnet mit k = 1,380649·10⁻²³, u = 1,6605·10⁻²⁷, R = 8,314, G_Welt = 6,674·10⁻⁸ (nbody.ts), Kopernikus k = 6350/2600 = 2,442; Grünhafen R 6 350 m, g 9,81 (g wird beim Skalieren nicht verändert, GM ∝ k², `system.ts`). Skripte: pruefung/o3/a.py … e.py.

Eine Annahme geht durch den ganzen Bereich und ist der Hauptbefund: **c_p = 4k/m (sechs Freiheitsgrade)**. Sie ist (a) in sich widersprüchlich zu γ = 1,23 (`sound.ts`) und (b) für die gewählten Moleküle (C₄F₁₀/C₃F₈) etwa fünfmal zu klein. Siehe 13.12.

---

##### 13.9 Der Anfang (Zeilen 1011–1061)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1017 | Kreisbahn dicht über Grünhafen 250 m/s, Flucht 353 m/s | √(gR) = 249,6; √(2gR) = 353,0 | ✓ | |
| 1017 | 1 400 · ln(240/180) ≈ 400 m/s | 402,8 m/s | ✓ | Im Leeren ist das **mehr als die Fluchtgeschwindigkeit** (353), nicht nur „in der Nähe“. Folgerung „die Luft verhindert die Bahn“ bleibt richtig. |
| 1017 | „umgebaute Feuerwerksraketen“ mit v_e = 1 400 m/s | Schwarzpulver Isp ≈ 80–100 s → 800–1 000 m/s; 1 400 m/s ≈ Isp 143 s (KNO₃/Zucker-Grenze, Komposit schon) | ⚠ | Feuerwerk liegt eher bei 800–1 000 m/s → Δv 230–290 m/s. Folgerung (keine Industrie nötig) bleibt, aber knapp. |
| 1017 | Ballon: bei 2,8 kg/m³ „mehr als doppelt so viel“ Auftrieb | He bei 0,3 bar/288 K: 0,050 kg/m³ → Netto 2,73 vs. Erde 1,06 kg/m³ = 2,6× | ✓ | |
| 1017 | Ballon steigt „fast bis an den Rand der Luft“ | ρ(top)/ρ₀ = e^(−5,78) = 1/320; Erdballons erreichen ~1/300–1/1000 | ≈ | Nur im isothermen Spielmodell; siehe 13.12 zum Profil. |
| 1019 | Staudruck bei 250 m/s fast 0,9 bar | ½·2,8·250² = 87,5 kPa | ✓ | Das ist das ~3-Fache des Bodendrucks (0,3 bar), Mach 2,2 – die Aussage „Wand“ stimmt. |
| 1019 | Hüpfer fliegt 2–6 km hoch | Eigene Simulation (240 kg, 60 kg Treibstoff, v_e 1 400, ρ = 2,8·e^(−h/1 099), g(r)): C_dA 0,15 m² → 2,8–3,7 km; 0,3 m² → 1,4–2,0 km; 0,6 m² → 0,7–1,2 km (Brenndauer 2–20 s), ohne Mach-Widerstand | ⚠ | Eine Einsitzerkapsel (Ø ~1 m, C_d ~0,5 → C_dA ~0,4) kommt auf **~1,5–2 km**; 6 km nur mit C_dA < 0,1. „2–6 km“ ist zu hoch; eher 1–3 km. |
| 1019 | Falke 1 900 m/s für Strecken, die „ideal 750 m/s“ kosten | – | ? | 750 m/s wird hier nicht hergeleitet. |
| 1027 | Tag 20 min, Sonne im Westen | Jahr 59,3 min (GM_Sonne = 564·(10 000·k)²), siderisch −30 min → Sonnentag 19,92 min | ✓ | |
| 1028 | Schall 116 m/s | √(1,23·kT/m), 220 u: 115,7 | ✓ (arithmetisch) | γ = 1,23 widerspricht c_p = 4k (→ γ 1,33); mit realem C₄F₁₀/C₃F₈ (γ ≈ 1,05) wären es **~106 m/s**. Siehe 13.12. |
| 1029 | Schnee ab etwa 450 m | 0 °C bei (288−273,15)/65,5 = **227 m**; 450 m sind 259 K (−14 °C) | ⚠ | Mit der Spieladiabate liegt die Frostgrenze bei 230 m. 450 m (≈ −14 °C Mittel) ist eher eine „ewige-Schnee“-Grenze; wenn so gemeint, sagen. Entscheidet den Widerspruch 450/430/452 im Anhang D nicht, zeigt aber: „Wasser gefriert bei 430 m/260 K“ (13.12) ist falsch formuliert. |
| 1029 | Boden warm durch „Bildungswärme und Radioaktivität“ | Bildungsenergie 0,6 GM/R = 37 kJ/kg → ΔT ≈ 37 K; Abkühlzeit R²/κ ≈ 1,3 Mio a; Radiogen (Erde, 3,4·10⁻¹² W/kg): Fluss ρHR/3 = **4·10⁻⁵ W/m²** | ✗ | Ein 6-km-Körper kann weder Bildungswärme halten noch durch Zerfall nennenswert heizen (2 000× weniger als die Erde je m²). Eine Wärmequelle müssen Gezeiten oder die Sonne sein. Siehe 13.14. |
| 1038 | „in 750 m ist die Luft halb so dicht“ | isotherm: H ln 2 = 762 m ✓; auf der Adiabate (ρ ∝ T³ bei c_p = 4k) erst bei **907 m** | ≈ | Stimmt fürs Spiel (Code rechnet `exp(−h/H)`), nicht für das Temperaturprofil, das das Spiel gleichzeitig zeigt. |

**Wichtigste Fehler 13.9**
1. Bildungswärme/Radioaktivität kann einen 6-km-Planeten nicht warm halten (✗, siehe 13.14).
2. Hüpferhöhe 2–6 km zu hoch; realistisch 1–3 km (⚠).

---

##### 13.10 Schwerluft im Universum (Zeilen 1063–1130)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1070 | λ = Rgm/(kT) entscheidet; λ 16 → Mrd a, 6 → 1 Mio a, < 2 → Jahrtausende | Jeans-Zeit mit Grünhafens Säule (3 058 kg/m²), σ = 10⁻¹⁸ m²: λ 16 → 3,7 Mrd a; 6 → 0,4 Mio a; 2 → 17 000 a | ≈ | Die Zahlenreihe passt zur Jeans-Formel – **aber nur, wenn λ an der Exobase gleich λ am Boden ist**. Siehe nächste Zeile. |
| 1070 | (Konzept) λ am **Boden** angesetzt | Jeans gilt mit r und T der **Exobase**. Der Plan selbst legt sie auf 24 km Höhe (r = 4,8 R): λ_exo = 8,3·6,35/30,35 = **1,7** (200 K) bzw. 1,2 (288 K). Mit g ∝ 1/r² sinkt die Dichte selbst im Unendlichen nur um e^(−λ): ab 1,5 km Höhe (190 K bzw. 137 K) bleibt n_∞ ≈ 10²⁰–10²¹ m⁻³ ≫ n_exo ≈ 2·10¹⁵ m⁻³ | ⚠ (schwer) | Für λ_Boden < ~20 bei dieser Säule (ln(n₀σH) ≈ 23) gibt es **keine hydrostatische Exobase**: Die Luft ist im hydrodynamischen Abfluss (Parker-Wind). Isothermer Parker-Wind bei 137 K: Ṁ ≈ 4·10⁸ kg/s, Luft in ~1 h fort – das braucht 2,6·10¹³ W. Der Verlust ist also **energiebegrenzt**: Mit der ganzen Einstrahlung (390 W/m² auf πR²) ~3 Wochen, mit nur dem EUV-Anteil (~10⁻⁵) Jahrzehntausende. Die „10 Mio Jahre“ folgen nicht aus Jeans. Sie hängen am Energiehaushalt der Oberschicht, den der Plan nicht rechnet. |
| 1074 | Grünhafen λ 5,8 / 8,3 (200 K) | 5,78 / 8,32 | ✓ | |
| 1075 | Salzlauf R 11,87 km, λ 5,9 (210 u, 288 K), ~13 bei 130 K | R = 11 870; 5,85; 12,96 | ✓ | |
| 1076 | Glutstein 2,69 km, λ 1,7 / 1,0 bei 500 K | 1,74 / 1,00 | ✓ | |
| 1076 | Glutstein: „Io-artige Hülle (1 Pa), von Vulkanen nachgeliefert“ | Bei λ = 1 strömt das Gas frei ab: ρ₀ = 5,3·10⁻⁵ kg/m³, c_s = 137 m/s → ~8·10⁴ kg/m²/a; die Säule (0,14 kg/m²) wäre in ~1 min fort. Der Planet (8,3·10⁶ kg/m²) wäre in **~100 Jahren** ausgegast. Io: λ(SO₂) ≈ 230 | ✗ | Io hält seine Hülle, weil sein λ 200-mal größer ist. Bei λ ≈ 1 kann kein Vulkanismus nachliefern. Glutstein hat entweder λ ≫ 10 (kälter, schwerer, größer) oder **keine** Gashülle. |
| 1077 | Dünenkamm 4,89 km, λ 2,7 / 3,9 bei 200 K | 2,72 / 3,91 | ✓ | |
| 1077 | „dünn (300 Pa), verliert langsam“ | Jeans mit eigener Säule (50 kg/m²), λ 3,9: **~1 600 a** | ⚠ | Nach der eigenen Regel des Plans ist das kein „langsam“, sondern geologisch sofort. Es bräuchte ständigen Nachschub. Ein Wüstenplanet ohne Vulkane hat keinen. |
| 1078 | Dämmer 1,71 km, λ 0,22 / 0,7 bei 90 K | 0,22 / 0,71 | ✓ | |
| 1079 | Frostkern 4,15 km, λ 1,5, Luft fort „in etwa 10 000 Jahren“ | λ 1,54; Jeans (Säule wie Grünhafen) ~1,2·10⁴ a | ≈ | Bei λ 1,5 hydrodynamisch, real eher Tage bis Jahre; jedenfalls „längst fort“ ✓. |
| 1080 | Kiesel u. a. λ ≤ 0,1 | Kiesel 0,09; Wanderer 0,01 | ✓ | |
| 1082 | Skalenhöhen 2 677 / 1 248 m passen zu 222 u bei 500 / 200 K | kT/(Hg) = 221,9 / 222,1 u | ✓ | Nur bei Kopernikus; bei „Groß“ (H ×1/2,44, g gleich) ergäben dieselben Daten 542 u. Fürs Weltblatt richtig gewählt. |
| 1082 | eisige Oberschicht hält Grünhafen und Dünenkamm | – | ⚠ | Siehe Exobase-Befund; Dünenkamms „eisige Oberschicht“ ist seine Bodentemperatur (200 K), da gibt es keinen Hebel mehr (λ 3,9). |
| 1084 | N₂ bei 15 °C wahrscheinlichste Geschwindigkeit ~410 m/s > 353 → in Tagen fort | √(2RT/M) = 414 m/s; λ = 0,73 | ✓ | |
| 1084 | N₂ halten: Erdschwere, 288 K, λ 10 → ~90 km Radius, 14× Grünhafen | 87,2 km; 13,7× | ✓ | |
| 1100 | Formel λ = Rg/(297 T) für N₂ | k/m = 296,9 J/(kg K) | ✓ | |
| 1100–1105 | Tabelle (g, Flucht, λ bei 60/90/150/288 K) für alle 6 Körper | g = 4/3·πGρR: 9,82 / 15,46 / 22,09 / 41,93 / 42,94 / 40,2; Flucht 353/556/665/916/1 172/1 446; alle λ auf 0,1 genau | ✓ | |
| 1103 | „Eisenkern“ mit 15 000 kg/m³ (auch 16 km mit 9 600, 12 km mit 20 000) | Zentraldruck (2π/3)Gρ²R² = 3,1 GPa (10 km, 15 000) bzw. 3,3 GPa. Eisen hat bei 3 GPa ~8 100 kg/m³ | ⚠ | 15 000 bzw. 20 000 kg/m³ erreicht kein Eisen bei diesem Druck (Erdkern: 10–13 t/m³ bei 135–360 GPa). Dafür bräuchte es W/Au/U-Körper (~19 t/m³), also eine Seltenheit. Es ist ein „Schwermetallkörper“, kein „Eisenkern“. Realistisch ist die Zeile „Eisen 7 900“ (λ 8,3 bei 90 K: hält N₂ nur ~10⁷ a). |
| 1110 | Eisenkern 10 km bei 90 K hält N₂ | λ 15,7 | ✓ (unter obiger Dichteannahme) | |
| 1111 | 26 km Erddichte, 288 K: λ 12,2, ~100 Mio a | 12,2 | ≈ | Zeitskala hängt an σ, Säule; Größenordnung plausibel. Gleiche Exobase-Warnung (hier ist λ aber groß genug). |
| 1112 | CO₂ auf 12 km mit 20 000 kg/m³ bei 90 K λ 47 | 47,3 | ✓ (Dichte ⚠ wie oben) | |
| 1113 | Fluchtgeschw. 900–1 400 m/s, bis 4,4 g | 916–1 446; 42,9/9,81 = 4,37 | ✓ | |
| 1113 | Skalenhöhe 640 m bei 10 km Radius | N₂ 90 K, g 41,9: 637 m | ✓ | |
| 1121–1127 | Siede-/Sublimationspunkte und λ (N₂ 77 K, CH₄ 111 K, CO 82 K, CO₂ 195 K, H₂O 373 K; λ 15,7/9,0/15,7/24,7/10,1) | Lit.: 77,4 / 111,7 / 81,6 / 194,7 / 373,1 K; λ 15,7/8,97/15,7/24,7/10,1 | ✓ | |
| 1129 | 16 km, 10 500 kg/m³ hält CO₂ bei 250 K gerade (λ 16) | g 46,97, λ 15,9 | ✓ (Dichte ⚠: Zentraldruck ~4 GPa, Eisen reicht nicht) | |
| 1092 | Generator: Gas < 150 u „wäre in Jahren fort“ | Grünhafen, 150 u, 288 K: λ 3,9 → Jeans ~7·10⁴ a | ✗ | Nach der Skala des Plans (λ 6 ≈ 1 Mio a) sind das Zehntausende Jahre, nicht „Jahre“. Die Warnschwelle ist vertretbar, der Text nicht. |
| 1092 | Salzlauf 210 u, Dämmer „gar keine Luft“ | kT/(Hg) = 210,1 u; Dämmer 576 u | ✓ | |

**Wichtigste Fehler 13.10**
1. **λ am Boden statt an der Exobase** (⚠, schwer): Bei λ_Boden 6–8 und 0,3 bar gibt es keine Exobase. Die Luft strömt hydrodynamisch ab, der Verlust ist energiebegrenzt. „Hält 10 Mio Jahre“ ist nicht begründet und hängt ganz an der (nicht gerechneten) Heizung der Oberschicht. Das betrifft die ganze Kette 13.8 → 13.10 → 13.12 → 13.14 (Luftalter, Nachschub).
2. **Glutstein „Io-artig 1 Pa“ ist bei λ = 1 unmöglich** (✗): Der Abfluss würde den Planeten in ~100 Jahren aufzehren.
3. **Dünenkamm 300 Pa bei λ 3,9 hält nur ~10³ a** (⚠): ohne Quelle nicht „langsam“.
4. 15 000–20 000 kg/m³ sind kein „Eisenkern“ (⚠).
5. „Unter 150 u in Jahren fort“: richtig wären Zehntausende Jahre (✗, klein).

---

##### 13.11 Luft im Spiel (Zeilen 1132–1186)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1140–1145 | Skalenhöhen/top Kopernikus: 1 099/6,35; 2 677/2,93; 1 248/6,10; 928/2,69; 1 937/11,87 km | 450·k = 1 099, 2 600·k = 6 350, 1 096·k = 2 677, 1 200·k = 2 931, 511·k = 1 248, 2 500·k = 6 105, 380·k = 928, 1 100·k = 2 687, 793·k = 1 937, 4 860·k = 11 869 | ✓ | |
| 1140–1145 | Luftfaktor 0,13/0,20/2,5/8,33 | drag/0,06 | ✓ | |
| 1140–1145 | Abriss 153/125/35/19, Sinken 173/141/40/22 und 1 046/852/241/132 | 56/√f und 63/√f bzw. 381/√f | ✓ | |
| 1141–1142 | Glutstein Isp 570, Dünenkamm Isp 620 | 1/((1−f)/507 + f/5 070): 576 / 618 | ≈ | Gilt nur, wenn der Luftanteil = f ist. Im Code (`burn`) ist der Luftschub f · 22 m/s² · Vollmasse; beim Schweben (9,81 m/s²) ist der Anteil auf Glutstein 0,30 → **Isp ≈ 690**. Die Zahl hängt am Schub. |
| 1148 | Dichte über `top` null, 0,3 % übrig | e^(−5,78) = 0,31 % | ✓ | |
| 1149 | Schall 116 m/s, γ 1,23, 220 u; 65 K/km | siehe 13.12 | ✓ arithm. / ⚠ Konzept | γ 1,23 und c_p = 4k schließen sich aus (Kommentar in `sound.ts` behauptet „both fit“ bei 6,5 FG: das gibt γ 1,31). |
| 1151 | Endgeschwindigkeit Bauch 63, Nase 381 m/s „aus dem Modell nachgerechnet“ | √(2g/(k·C_d)), k 0,0045: 62,96 / 381,2 | ≈ | Die Nase-Zahl lässt den **eingebauten Mach-Widerstand** weg: Bei 381 m/s ist Mach 3,3 → ×1,25 → **341 m/s** (am Boden). |
| 1151 / 1170 | Abriss ~56 m/s | v = √(2g/(k·4,5·0,28)) = 58,8 m/s | ≈ | Außenflügel-Anteile können 56 ergeben; nicht im Detail nachgebaut. |
| 1152 | Isp 507 → 5 070 | spec.ts | ✓ | |
| 1153 | Δv 1 902 m/s | 507·9,80665·ln(1,466) = 1 902,0 | ✓ | |
| 1154 | Schweben 590 m/s je Minute, 1 637 kg | g·60 = 589; m₀(1−e^(−589/4 972)) = 1 636,7 kg | ✓ | |
| 1156 | Fremdgeräusch 1 km → gut 8 s später | 1 000/116 = 8,6 s | ✓ | |
| 1162 | Wind 55 %→130 %; Jet bei 0,45 der Luftdicke | `wind.ts` JET 0,45, 0,55 + 0,75 sin … | ✓ | |
| 1164 | Isp ist Eigenschaft des Triebwerks, Deckel 1 ist „die Physik“ | – | ≈ | Als Spielregel vernünftig. Physikalisch hängt der luftatmende Isp aber an der Luft: Mit 15 % O₂ in 222-u-Gas sind nur **2,2 Massen-% O₂** in der Luft (Erde 23 %). Das ändert Brennstoff/Luft-Verhältnis und Austrittsgeschwindigkeit. Kein Fehler im Code, aber „nie eine Eigenschaft der Luft“ stimmt so nicht. |
| 1166 | Grünhafen/Glutstein/Dünenkamm 222 u, Salzlauf 210 u, Dämmer 576 u | 222,1 / 221,9 / 222,1 / 210,1 / 575,9 | ✓ | |
| 1170 | waagerecht bei ~100 m/s und 5°, Mach 0,85; Mach 1 bei 116, Mach 2 bei 232 | C_L = 2g/(k v²) = 0,436 → 5,55°; 100/116 = 0,86 | ✓ | |

**Wichtigste Fehler 13.11**
1. Endgeschwindigkeit Nase voran mit Mach-Widerstand ~341 statt 381 m/s (≈/klein).
2. „Isp 570/620“ gilt nur bei Vollschub-Anteil; beim Schweben ~690 (≈).
3. γ/c_p-Widerspruch (siehe 13.12).

---

##### 13.12 Luftschichten (Zeilen 1188–1280)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1191 | H = 1 099 m, R/H 5,8, Säule 3 058 kg/m², ρ₀ 2,78 | 1 099; 5,78; 3 058; p·m/(RT) = 2,78 | ✓ | |
| 1193 | Γ = g/c_p, c_p = 4k/m → 65 K/km; 5 FG → 75, 7 → 58 | 65,5 / 74,8 / 58,2 | ✓ arithm. | |
| 1193 | (Konzept) „sechs Freiheitsgrade, vielatomiges Gas“ | Für C₃F₈/C₄F₁₀ sind bei 288 K viele weiche Schwingungen angeregt (kT ≈ 200 cm⁻¹). Ideale Gaswärme etwa C₃F₈ ~149, C₄F₁₀ ~194 J/(mol K) (Lit., aus der Reihe CF₄ 61, C₂F₆ 107). Mischung 68/32: c_p ≈ 180 J/(mol K) = 21,6 R = **810 J/(kg K)** → **Γ ≈ 12 K/km**, γ ≈ 1,05, c ≈ 106 m/s | ✗ (schwer) | Sechs FG zählen nur Translation und Rotation. Werte für c_p aus dem Gedächtnis (±15 %), die Folgerung hängt daran aber kaum. Selbst mit c_p = 4k ist γ = 1,33, nicht die 1,23 in `sound.ts`. γ 1,23 hieße c_p = 5,35k → 49 K/km. **Das Modell ist dreifach uneinheitlich (Γ, γ, Molekül).** |
| 1193 | (Folge) die Höhenleiter (Punkt 9) mit realem c_p | Γ 12 K/km: 0 °C bei 1,2 km, oben (6,35 km) 211 K. Entlang der Adiabate ist p ∝ T^(c_p/R) = T^21,6. Clausius-Clapeyron hat für C₄F₁₀ d ln p_s/d ln T ≈ L/(RT) ≈ 13, für Wasser ≈ 19 | ✗ (schwer) | Weil 21,6 > 13 bzw. 19 ist, fällt der Partialdruck beim Aufsteigen **schneller** als der Sättigungsdruck: **Weder das Hauptgas noch Wasser kondensieren durch adiabatisches Aufsteigen** (nachgerechnet bis 20 km: keine Sättigung). Die Wolkendecken (Wasser 0,3 km, C₄F₁₀ 1,1, C₃F₈ 1,6) müssten durch Strahlungskühlung entstehen, nicht durch Konvektion. Mit c_p = 4k (Spiel) kondensiert es, aber dann ist das Molekül nicht C₄F₁₀. **Entweder ein anderes, „steiferes“ Gas annehmen (fiktiv) oder Γ ≈ 12 K/km und die Höhenleiter neu.** |
| 1193 | (Konzept) Spiel: Dichte isotherm `exp(−h/H)`, Temperatur adiabatisch | Adiabate (c_p = 4k): ρ ∝ T³ → halbe Dichte bei 907 m statt 762 m; bei 3 km 0,032 statt 0,065 | ⚠ | Das Spiel nutzt zwei Profile, die sich ausschließen. Das Weltblatt prüft H = kT/(mg) nur mit der Bodentemperatur. |
| 1197 | τ = κp/g = 30–60; τ = 1 bei 3,7–4,5 km (3,4–4,1 H) | 3 058·0,01/0,02 = 31/61; H ln 30 = 3,74, H ln 60 = 4,50 km | ✓ | |
| 1198 | Adiabate erreicht 0 K bei 4,4 km | 288/65,5 = 4,40 | ✓ (mit c_p = 4k) | |
| 1198 | Kondensation bei 200/150/100 K in 1,3/2,2/3,0 km | 1,34 / 2,11 / 2,87 | ≈ | |
| 1213 | Lapse Glutstein 47, Dünenkamm 40 K/km; Schall 116/153/97/65 m/s; Klangfaktoren 1,32/0,83/0,56 | 46,7 / 40,1; √(T/288)·116: 152,9 / 96,7 / 64,8 | ✓ | |
| 1213 | „In einem Gas skalieren *alle* Frequenzen mit der Schallgeschwindigkeit – wie Helium“ | – | ⚠ | Falsch verallgemeinert. Es skalieren nur **Resonanz**-Frequenzen (Rohre, Hohlräume, Formanten). Die Grundfrequenz einer Stimme bleibt in Helium gleich, ebenso Drehzahl- und Schaufelfrequenzen von Motoren. Windrauschen (Strouhal) geht mit v/d, nicht mit c. Fürs Spiel ein vertretbarer Effekt, aber die Begründung stimmt nicht. |
| 1213 | Laufzeit 1 km ≈ 9 s; Glutstein 6,5 s | 8,6 / 6,5 s | ✓ | |
| 1215 | bei 150 K 90 Mio a, bei 288 K 0,6 Mio a | Verhältnisse aus Jeans: τ150/τ200 = 14,3 (Plan 13,8), τ200/τ288 = 11,1 (Plan 11) | ✓ intern | Gültigkeit siehe 13.10 (Exobase). |
| 1229 | Eindringtiefe 15 mm bei 30-min-Drehung | √(κP/π): κ 10⁻⁶ → 24 mm (P 1 800 s), 19,5 mm (Sonnentag 1 195 s); 15 mm verlangt κ = 4·10⁻⁷ | ≈ | Für Tag/Nacht zählt der **Sonnentag (19,9 min)**, nicht die siderische Drehung (30 min). |
| 1229 | Nacht: Boden verliert 234 kJ/m², −6 K | σT⁴·600 s = 234 kJ/m²; ΔT 6 K ⇒ ρc·δ = 39 kJ/(m²K) | ≈ arithm. / ⚠ | Gerechnet ist Abstrahlung ins **All**. Laut Punkt 2 ist die Luft im IR optisch dick (τ 30–60). Die Gegenstrahlung hebt fast alles auf, die Nettokühlung ist viel kleiner. Die Folgerung „nicht kalt“ wird nur stärker. |
| 1229 | Luftsäule 458 kJ/(m²K), −0,5 K | 3 058·4R/0,222 = 458 kJ; mit realem c_p 2,5 MJ → 0,1 K | ✓ arithm. | |
| 1230 | πR = 20 km bei 10 m/s = 33 min = gut 1,5 Tage | 19,95 km; 33,2 min; 1,67 Sonnentage | ✓ | |
| 1231 | Schneegrenze 450 m 29 K unter Meer, Decke 1,3 km 85 K | 29,5 / 85,2 | ✓ | |
| 1235 | Ω = 3,49·10⁻³, Coriolis 48×, Rossby 0,29 (10 km, 20 m/s) | 3,491·10⁻³; 47,9; 20/(2Ω·10⁴) = 0,286 | ✓ arithm. | |
| 1235 | „Die Drehung bestimmt die Strömung“, Bänder wie Gasriesen; 1272: „wegen der schnellen Drehung **mehr** Bänder“ | Maßgeblich ist ΩR/U, nicht Ω. ΩR = 22 m/s (Erde 464). Rhines-Länge √(U/β) = 4,3 km, R/L_β = √(2ΩR/U) = **1,5** (Erde 6,8). Planetare Rossby-Zahl U/(2ΩR) = 0,45 | ✗ | Grünhafen ist trotz 48× Coriolis ein **langsamer Rotator** im dimensionslosen Sinn (wie Titan/Venus-Übergang): Platz für ~1 breiten Jet bzw. Superrotation, **weniger** Bänder als die Erde, nicht mehr. „Zwei Jets je Halbkugel“ ist physikalisch nicht gedeckt (als Spielwahl ok). |
| 1235 / 1275 | Neutrale (adiabatische) Troposphäre → keine barokline Instabilität, keine Fronten; keine CAPE, keine Gewitter | Eady-Wachstumsrate σ = 0,31·f·(∂u/∂z)/N **wächst** für N → 0 | ✗ | Neutrale Schichtung macht barokline Instabilität stärker (und kleinskalig), nicht unmöglich. Und wo Kondensation vorkommt (der Plan setzt Wasser bei 0,3 km und C₄F₁₀ bei 1,1 km), steigt ein Teilchen auf der feuchten Adiabate wärmer als die trockenadiabatische Umgebung auf → **CAPE > 0**, Gewitter möglich. Mit realem c_p (s. o.) gibt es freilich keine Kondensation beim Aufsteigen. |
| 1239 | Exobase bei 24 km = 3,8 R | Isotherm 288 K, g konstant, σ 5·10⁻¹⁹–10⁻¹⁸: 24,3–25,1 km ✓ arithm. Mit dem eigenen Profil (190 K/137 K ab 1,5 km): 12–17 km. Mit g ∝ 1/r²: **keine** Exobase (n_∞ ≫ n_exo) | ✗ | Siehe 13.10. Die 24 km setzen 288 K bis ganz oben und konstantes g voraus, beides widerspricht dem Plan selbst. |
| 1239 | Chapman-Weg √(2πRH) = 6,6 km; Saum bei 1–4 km unsichtbar (σ 5·10⁻³⁰–2·10⁻²⁹) | 6,62 km ✓. Waagerechtes τ am Boden: n₀σL = **0,25–1,0**; τ = 0,1 bei 1,0–2,5 km, τ = 0,03 bei 2,3–3,9 km | ≈ | Schwelle nicht genannt; mit τ ≈ 0,03–0,1 passt „1–4 km“. Der Saum ist schon am Boden nur τ ≲ 1, also eher zart. σ-Bereich für ein PFC-Molekül plausibel (N₂ 5·10⁻³¹, Polarisierbarkeit ~4–5×). |
| 1239 | Spiel 1,13 R = 830 m; Empfehlung 1,25–1,4 R; `scale` 1,30 → 1,9 km | 0,13·6 350 = 826; 0,3·6 350 = 1 905 | ✓ | |
| 1246 | Dünenkamm: 80 K bei 3 km | (200−80)/40,1 = 2,99 | ✓ | |
| 1247 | Glutstein ~360 K am Rand der Luft (2,9 km) | 500 − 46,7·2,93 = 363 K | ✓ | |
| 1258 | ~305 m / 268 K Wasser kondensiert; „Luft über Meer fast gesättigt“; 1 kPa → 120 m | LCL auf der Spieladiabate (e ∝ p ∝ T⁴): bei e₀ = 0,95·e_s(288) → **16 m**; e₀ = 1 kPa → 152 m; 305 m verlangt e₀ ≈ 0,5 kPa (RH ~30 %) | ⚠ | „fast gesättigt“ und „Wolkenbasis 305 m“ schließen sich aus (fast gesättigt ⇒ Nebel/Basis bei ~0–20 m). 1 kPa → ~150 m (≈ 120). |
| 1259 | ~430 m / 260 K „Wasser gefriert“ → Schneegrenze | Wasser gefriert bei 273 K → **227 m** | ✗ | 260 K ist kein Gefrierpunkt. Wenn die Schneegrenze bei −13 °C liegen soll, braucht das eine Begründung; sonst Schneegrenze ≈ 230 m (mit 65,5 K/km). |
| 1260–1261 | C₄F₁₀ fällt bei 219 K (~1 055 m), C₃F₈ bei 190 K (~1 480 m) aus | Arithmetik 288−65,5z ✓. Clausius-Clapeyron (Trouton 88 J/(mol K)) bei 0,08 bar: 219,1 / 190,9 K ✓. **Aber:** 0,08 bar ist nicht der Partialdruck dort. Selbstkonsistent (x = 0,58 bzw. 0,27 inkl. 15 % O₂, p ∝ T⁴): C₄F₁₀ bei **1,17 km / 212 K** (p_i 0,05 bar); C₃F₈ bei ~1,9 km / 163 K (p_i 0,008 bar) | ≈ / ⚠ | C₄F₁₀ passt ungefähr. Für C₃F₈ ist der angenommene Partialdruck 5–10× zu hoch. Nur innerhalb von c_p = 4k gültig (s. o.). |
| 1262 | 1,5–6,3 km: 190 → 137 K | – | ? | Herleitung der 137 K nicht angegeben. |
| 1265 | O₂ siedet 90 K; CO₂-Eis bei 128 K | O₂ 90,2 K ✓ | ✓ / ? | CO₂-Reifpunkt hängt am Partialdruck (nicht angegeben). Widerspruch: „oben ~180 K“ hier, 137 K in der Tabelle. |
| 1270 | 0,27 bar auf dem Landeplatz, 0,25 bar auf 70 m | 0,3·e^(−h/1 099): 0,27 ⇒ Platz bei 116 m; +70 m ⇒ 0,253 | ✓ | |
| 1271 | Tau gibt es nicht (Taupunkt 268 K, Nacht −6 K) | – | ⚠ | Folgt nur, wenn die Bodenluft RH ~30 % hat. Das widerspricht „fast gesättigt über dem Meer“ (Z. 1257): Dann liegt der Taupunkt nahe 288 K, und 6 K Abkühlung gäben Tau. |
| 1272 | Pol–Äquator 10–20 K | Code `LAT_BIAS` 8 → ±8 K = 16 K | ✓ (Code) / ? (Physik nicht hergeleitet) | |
| 1274 | Jetkern bei 0,45 der Luftdicke ≈ 2,9 km | 0,45·6 350 = 2 858 m | ✓ | Konzeptionell sitzt der Jet damit in der „Strahlungsschicht, kaum Bewegung“ (Tabelle Punkt 11). Kleiner innerer Widerspruch. |
| 1285 | Ozon bei ~3,5 km, wo der Druck auf 1/25 gefallen ist | isotherm e^(−3,5/1,099) = 1/24 ✓; mit dem eigenen Profil (Adiabate bis 1,48 km, dann 190 K): **1/85** | ≈ | Je nach Profil liegt 1/25 schon bei ~2,6 km. Lage der Ozonschicht hängt an der O₂-Säule darüber: Mit 4,5 kPa O₂ ergibt der Erdvergleich eher p/p₀ ~ 1/10–1/20. Größenordnung ok. |
| 1287 | 15 % O₂ (4,5 kPa) | 4,5/30 = 15 % | ✓ | Aber: 15 Mol-% O₂ (32 u) und Mittel 222 u verlangen ein PFC-Mittel von **255 u**, schwerer als reines C₄F₁₀ (238). Mit 68/32 C₄F₁₀/C₃F₈ + 15 % O₂ wäre die Luft **193 u** (max. 207 u mit reinem C₄F₁₀). Siehe 13.13. |

**Wichtigste Fehler 13.12**
1. **c_p = 4k ist für C₄F₁₀/C₃F₈ etwa 5× zu klein** (✗): Real sind Γ ≈ 12 K/km, γ ≈ 1,05, c ≈ 106 m/s. Bei so großem c_p kondensieren weder das Hauptgas noch Wasser beim Aufsteigen. Die ganze Höhenleiter (Schnee 0,43 km, Decken 0,3/1,1/1,6 km) und `deck`/`deckLow` hängen an der falschen Wärmekapazität. Zusätzlich widersprechen sich γ 1,23 und c_p = 4k (✗).
2. **Exobase 24 km / 3,8 R** ist ein Artefakt (isotherm 288 K, g konstant). Mit g(r) gibt es keine Exobase, die Luft ist hydrodynamisch (✗, siehe 13.10).
3. **„Neutral ⇒ keine barokline Instabilität, keine CAPE“** ist umgekehrt (✗): Eady-Wachstum ∝ 1/N, und Kondensation in adiabatischer Umgebung erzeugt CAPE.
4. **„Mehr Bänder wegen schneller Drehung“** (✗): ΩR = 22 m/s, R/L_β ≈ 1,5. Eher ein breiter Jet oder Superrotation als zwei Jets je Halbkugel.
5. „Wasser gefriert bei 260 K/430 m“ (✗): 0 °C liegt bei 227 m.
6. „Fast gesättigt“ ↔ Wolkenbasis 305 m ↔ kein Tau: untereinander unvereinbar (⚠).
7. „Alle Frequenzen skalieren mit c“ (⚠): nur Resonanzen.
8. Dichteprofil isotherm, Temperatur adiabatisch (⚠).

---

##### 13.13 Luftchemie (Zeilen 1282–1323)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1294 | SF₆ 146 u, sublimiert 209 K | 146,06; −63,8 °C = 209,3 K | ✓ | |
| 1295 | XeF₄ 207 u, „gasförmig bei 288 K: ja (sublimiert 390 K)“ | 207,3 u; Sublimation 115,7 °C = 389 K | ✗ | Wer erst bei 389 K sublimiert, ist bei 288 K **fest** (Dampfdruck bei 25 °C ~0,4 kPa). |
| 1296 | MoF₆ 210 u, siedet 307 K, gasförmig | 209,9 u; Sdp. 34 °C ✓; **Smp. 17,5 °C = 290,7 K** | ⚠ | Rein bei 288 K und 1 bar fest. Als Partialgas (Dampfdruck ~0,5 bar) möglich. |
| 1297 | C₄F₁₀ 238 u, siedet 271 K | 238,0; −1,7 °C | ✓ | |
| 1298 | TeF₆ 242 u, sublimiert 234 K | 241,6; −38,9 °C | ✓ | |
| 1299 | S₂F₁₀ 254 u, siedet 302 K | 254,1; ~30 °C | ✓ | |
| 1300 | WF₆ 298 u, siedet 290 K, gasförmig, „schwerstes bekanntes Gas“ | 297,8; 17,1 °C | ≈ | Bei 288 K und 1 bar knapp flüssig; als Partialgas ok. „Dichtestes Gas bei Normalbedingungen“ wird so zitiert. |
| 1304 | Fluor selten, aus AGB-Sternen | ✓ (Lit.: AGB, WR, ν-Prozess) | ✓ | |
| 1311–1315 | CF₄ 88/145 K, C₂F₆ 138/195 K, C₃F₈ 188/236 K, C₄F₁₀ 238/271 K, C₅F₁₂ 288/302 K | Massen und Siedepunkte stimmen | ✓ | |
| 1311–1312 | λ CF₄ 2,3, C₂F₆ 3,6 | 5,78·88/222 = 2,29; ·138/222 = 3,59 | ✓ | |
| 1313–1314 | Siedepunkt bei 0,08 bar: C₃F₈ ~191 K, C₄F₁₀ ~219 K | Clausius-Clapeyron (Trouton): 190,9 / 219,1 K | ✓ | Ob 0,08 bar der richtige Partialdruck ist: nein (s. 13.12). |
| 1315 | C₅F₁₂ bei 0,08 bar ~262 K → 0,4 km | Trouton: **244 K** → 0,67 km | ✗ (klein) | Folgerung „zu warm, kondensiert zu tief“ bleibt. |
| 1317 | 68 % C₄F₁₀ + 32 % C₃F₈ = 222 u | 0,68·238 + 0,32·188 = 222,0 | ✓ arithm. / ✗ mit O₂ | Mit den 15 % O₂ aus 13.12 Punkt 11 ergibt dieselbe Mischung **193 u**. Für 222 u bräuchte das PFC-Mittel 255 u, das geht nur mit viel C₅F₁₂ (das laut Tabelle zu warm kondensiert). Entweder O₂ ≪ 15 % oder Mittel ~195 u (dann H, Schall, λ neu). Code `sound.ts` schreibt „C₄F₁₀/C₅F₁₂“, der Plan „C₄F₁₀/C₃F₈“. |
| 1319 | Wolkendecke als Band 1,1–1,6 km | siehe 13.12 | ⚠ | Hängt an c_p = 4k. |
| 1320 | Fraktionierung: CF₄/C₂F₆ längst entkommen | λ 2,3/3,6 → Jeans 10³–10⁵ a | ≈ | Unterhalb der Homopause ist alles gemischt, die Flucht leichter Anteile ist diffusionsbegrenzt. Bei hydrodynamischem Abfluss (s. 13.10) werden schwere Moleküle mitgerissen, und die Fraktionierung wird schwächer. |
| 1326 | Ozean als Fluorid-Lauge, NaF „löst sich gut“ | NaF ~4 g/100 ml (NaCl 36); CaF₂ K_sp ≈ 4·10⁻¹¹ | ⚠ (klein) | „mäßig“ statt „gut“; mit gelöstem Ca²⁺ fällt Flussspat aus, ein fluoridreicher Ozean braucht wenig Calcium. |
| 1335 | Insel der Stabilität: „superschweres Edelgas mit 220 u“ | Z ≥ 114 ⇒ A ≳ 285 u (Og-294) | ✗ | Ein superschweres Edelgas hätte ~290–300 u, nicht 220. |
| 1335 | superschwere Feststoffe 30–40 t/m³ | Vorhersagen: Hs ~41, Mt ~37, Cn ~14, Fl ~11–14 t/m³ | ≈ | |
| 1342–1346 | Tabelle: H 1 100/1 250/2 680/1 940 m; λ 5,8/3,9/1,0/6,1 | 1 099/1 248/2 677/1 937; 5,78/3,91/1,00/6,13 (275 K) | ✓ | 13.10 nennt für Salzlauf 5,9 (bei 288 K). Beide stimmen für ihre Temperatur. |
| 1343 | Dünenkamm 300 Pa = 1 % | 300/30 000 | ✓ | Haltbarkeit ⚠, siehe 13.10. |
| 1344 | Glutstein 1 Pa = 10⁻⁵ bar, „Io-artige Exosphäre“ | | ✗ | Siehe 13.10: bei λ = 1 nicht haltbar, auch nicht mit Nachschub. |

**Wichtigste Fehler 13.13**
1. **Mischung 68/32 C₄F₁₀/C₃F₈ + 15 % O₂ ergibt 193 u, nicht 222 u** (✗): Das kippt Skalenhöhe, Schall, λ und den Generatorcheck, oder der O₂-Anteil muss weg.
2. Glutsteins „Io-artige“ 1-Pa-Hülle ist bei λ = 1 unmöglich (✗).
3. XeF₄ ist bei 288 K fest (✗, klein); superschweres Edelgas ≠ 220 u (✗, klein); C₅F₁₂ 244 statt 262 K (✗, klein).

---

##### 13.14 Alter, Gezeiten als Uhr (Zeilen 1325–1362)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1327 | Kiesel 3,8 km innerhalb des synchronen Radius (28,1 statt 31,9 km) | a = 11 500·k = 28,09 km; (GM/Ω²)^(1/3) = 31,90 km | ✓ | |
| 1329 | M = 5,93·10¹⁵, m = 1,89·10¹³, n = 4,225·10⁻³, Ω = 3,491·10⁻³, (n−Ω)/n = 0,174 | 5,927·10¹⁵; 1,893·10¹³; 4,2253·10⁻³; 3,4907·10⁻³; 0,1738 | ✓ | Kiesel läuft relativ zur Planetendrehung **prograd** (i = π bei rückwärts drehendem Planeten). „retrograde laufend“ (Z. 1329) heißt also nur „gegen das Bezugssystem“. Mechanik richtig (innerhalb a_sync → innen). |
| 1329 | da/dt = 3(k₂/Q)(m/M)(R/a)⁵ n a · (n−Ω)/n | Formel nachgerechnet: 0,0368 m/a (k₂/Q 10⁻⁵) | ✓ arithm. / ⚠ | Der Faktor (n−Ω)/n mischt zwei Modelle. Im Konstant-Q-Modell (zu dem „k₂/Q“ gehört) steht nur das Vorzeichen; der Betrag wäre **0,21 m/a** (5,8× schneller). Ein Faktor ∝ (n−Ω) gehört zum Konstant-Zeitverzug-Modell, dann ist k₂/Q frequenzabhängig. k₂/Q ≈ 10⁻⁵ ist plausibel (k₂ = 1,5/(1+19μ/2ρgR) ≈ 1,8·10⁻³, Q ~100). |
| 1333–1335 | bis Roche 22,3 km: ~6·10⁴ a (Oberfläche ~7·10⁴); 10⁻⁶ → 6·10⁵; 10⁻⁷ → 6·10⁶ | Numerisch integriert (mit Faktor): 6,19·10⁴ / 7,06·10⁴ a. Ohne Faktor (Konstant-Q): **1,6·10⁴ / 2,0·10⁴ a** | ✓ (Modell des Plans) / ⚠ | |
| 1333 | Roche-Grenze 22,3 km | ρ_Kiesel = 3g/(4πGR) = 1 864 kg/m³; 2,44·R·(5 530/1 864)^(1/3) = 22,26 km (flüssig) | ✓ arithm. / ⚠ Konzept | Die flüssige Roche-Grenze gilt für Körper ohne Festigkeit. Kiesels Eigengravitationsspannung im Zentrum: (2π/3)Gρ²R² ≈ **0,9 MPa**, Gestein hält 10–100 MPa. Ein **monolithischer** Kiesel zerfällt nicht, er schlägt auf (starre Grenze 11,5 km). Ein Ring entsteht nur, wenn Kiesel ein Schutthaufen ist. Das muss man festlegen. |
| 1337 | Kiesel kann nicht vom synchronen Radius hereingewandert sein, also eingefangen vor < 10⁵ a | Im Plan-Modell dauert der Weg von 31,5 km bis heute 3,6·10⁵ a, von 31,85 km 7,6·10⁵ a (am exakten a_sync unendlich). Konstant-Q: von 31,85 km nur **2,6·10⁴ a** | ✗ (Logik) | Das Alter seit der Ankunft ist **nicht** nach oben begrenzt: Der Startradius ist unbekannt, und knapp innerhalb a_sync geht es beliebig langsam. Sicher folgt nur, dass Kiesel **in ≤ 6·10⁴ a vergeht** (oder 1,6·10⁴ a bei Konstant-Q). „Eingefangen vor < 10⁵ a“ ist eine Annahme, keine Folgerung. |
| 1340 | Geschichte A: Oberfläche gibt > 1,4 W/m² Bildungswärme ab (> 15× Erde) | 1,4/0,087 = 16 ✓. Aber die ganze Bindungsenergie (0,6 GM²/R = 2,2·10²⁰ J) gleichmäßig über 10⁵ a verteilt ergibt nur **0,14 W/m²**; Aufheizung nur ~37 K; Leitungsfluss nach 10⁵ a ≈ kΔT/√(πκt) ≈ 0,04 W/m² | ✗ | 1,4 W/m² Bildungswärme sind für einen 6-km-Körper unmöglich. Geschichte A verliert damit auch ihren „Preis“ (frischer Vulkanismus); der echte Preis ist nur das Leben. |
| 1341 | Geschichte B: Radioaktivität der Kruste trägt den Vulkanismus seit Mrd Jahren | Erdähnliche Wärmeproduktion: **4·10⁻⁵ W/m²**, Zentrum +0,04 K | ✗ (schwer) | Ein Körper mit R = 6 km kann radiogen nicht schmelzen (Oberfläche/Volumen). Ohne andere Heizung (Gezeiten durch die Sonne? die Sonnenflut aus 13.8/13.30 wäre zu prüfen) gibt es **keinen Vulkanismus**, und damit keinen Luftnachschub. Das kippt das „Gleichgewicht“ der Luft (13.8/13.10/13.14). |
| 1343 | ~4 cm/a; Erde–Mond 3,8 cm/a | 3,7 cm/a (Plan-Modell); Konstant-Q 21 cm/a; Mond 3,82 cm/a | ✓ / ⚠ | Hängt am Modellfaktor, s. o. |
| 1343 | Verlustzeit 91 Mio a (150 K), 6,6 Mio a (200 K); Nachschub 50× bzw. „einige hundert Mal“ | 4 600/91 = 50,5; 4 600/6,6 = **697** | ≈ | „einige hundert“ → eher „rund 700“. Gültigkeit der Verlustzeiten siehe 13.10 (Exobase). |
| 1343 | 3,4·10⁻⁵ kg/m²/a = ein Zehntel des irdischen Vulkan-CO₂ (3,9·10⁻⁴) | 3 058/91·10⁶ = 3,36·10⁻⁵; 0,2 Gt/a / 5,1·10¹⁴ m² = 3,9·10⁻⁴ | ✓ arithm. / ⚠ | „Vulkane schaffen das leicht“ folgt nicht: Grünhafens möglicher Wärmefluss ist ~2 000× kleiner je m² als der der Erde (s. o.). Der Vergleich je Fläche verschweigt den Motor. |
| 1343 | Luft „im Mittel einige zehn bis hundert Mio Jahre“ jung | Verweilzeit = Verlustzeit 6,6–91 Mio a | ✓ (unter Plan-Annahmen) | |
| 1347 | System 4,6 Mrd a, Mondankunft < 10⁵ a | – | ⚠ | Siehe oben: Die Ankunft ist nicht datiert, nur das Ende. |

**Wichtigste Fehler 13.14**
1. **Kein Vulkanismus möglich** (✗, schwer): Radiogene Heizung eines 6-km-Körpers liefert ~4·10⁻⁵ W/m², Bildungswärme ist nach ~1 Mio a fort (und war nur ~37 K). Damit fehlt der Nachschub, auf dem das Luftgleichgewicht ruht. Eine andere Heizung (Gezeiten) müsste gerechnet werden.
2. **„Eingefangen vor < 10⁵ Jahren“ folgt nicht** (✗, Logik): Begrenzt ist nur die Restlebenszeit (≤ 6·10⁴ a), nicht das Alter seit der Ankunft.
3. **1,4 W/m² Bildungswärme in Geschichte A unmöglich** (≤ 0,14 W/m²) (✗).
4. Gezeitenformel mischt Konstant-Q und Konstant-Zeitverzug; Konstant-Q gäbe 0,21 m/a und Roche in 1,6·10⁴ a (⚠).
5. Roche-Zerfall zum Ring nur für einen Schutthaufen; ein fester Kiesel (0,9 MPa ≪ Gesteinsfestigkeit) schlägt auf (⚠).

---

##### Gesamtliste nach Schwere (Bereich 1011–1362)
1. **c_p = 4k (Γ 65 K/km) ist für Perfluorkarbone ~5× zu klein**; real Γ ≈ 12 K/km, γ ≈ 1,05, c ≈ 106 m/s. Dann kondensieren weder Hauptgas noch Wasser beim Aufsteigen. Die Höhenleiter, `deck`/`deckLow`, Schneegrenze und Klima „Höhenlage statt Breite“ stehen auf der falschen Wärmekapazität. Dazu widerspricht γ 1,23 im Code c_p = 4k (→ 1,33). (13.12, 13.9, 13.11)
2. **Jeans-λ am Boden statt an der Exobase**: Bei λ_Boden ≈ 6–8 gibt es keine Exobase (g ∝ 1/r²), die Luft fließt hydrodynamisch ab, energiebegrenzt. Die Haltezeiten (10 Mio a usw.) und die Exobase bei 24 km sind nicht belegt. (13.10, 13.12, 13.14)
3. **Kein innerer Wärmemotor für Vulkane** auf 6-km-Körpern (radiogen 4·10⁻⁵ W/m², Bildungswärme ≤ 37 K): Der Nachschub für das Luftgleichgewicht fehlt. (13.9, 13.14)
4. **Glutsteins 1-Pa-Hülle bei λ = 1** ist nicht haltbar, auch nicht durch Vulkane (Planet in ~100 a ausgegast). (13.10, 13.13)
5. **Mischung + 15 % O₂ = 193 u, nicht 222 u.** (13.12/13.13)
6. **Neutral ⇒ keine barokline Instabilität / keine CAPE** ist physikalisch umgekehrt. (13.12)
7. **„Schnelle Drehung ⇒ mehr Bänder“** falsch: ΩR = 22 m/s, R/L_β ≈ 1,5. (13.12)
8. **Kiesel „eingefangen vor < 10⁵ a“** ist keine Folgerung; Gezeitenformel mischt Modelle; Ringbildung nur bei Schutthaufen. (13.14)
9. Dünenkamm 300 Pa bei λ 3,9 hält nur ~10³ a. (13.10)
10. Kleinere: Wasser „gefriert“ bei 260 K/430 m (richtig 227 m); Hüpfer 2–6 km zu hoch (~1–3 km); Nase-Endgeschwindigkeit ohne Mach-Faktor; XeF₄ fest; superschweres Edelgas ≠ 220 u; C₅F₁₂ 244 K; „Jahre“ statt Zehntausende Jahre bei < 150 u; „alle Frequenzen ∝ c“.


#### O.4 Prüfung plan.md Zeilen 1363–1644 (14 Fahrplan, 13.16, 13.15, 13.17, 13.18, 13.19, 13.20, 13.21, 13.22)

Gerechnet mit python3 (Skripte: `pruefung/o4/calc.py` und Einzelläufe). Eingänge aus `src/systems/standard.ts` bei Kopernikus (k = 6350/2600 = 2,4423; Radien ×k, g unverändert, Sonnenbahnen ×4,6416×k, Zeiten ×√k), G_Welt = 6,674·10⁻⁸. Abgeleitet: M_Sonne = 5,041·10¹⁸ kg (R 24,42 km, ρ 82 600), M_Grünhafen = 5,927·10¹⁵ kg, GM_G = 3,956·10⁸, a_G = 476,1 km, Jahr 59,31 min, Hill-Radius Grünhafen 34,84 km. Kurzer n-Körper-Lauf `npx vitest run src/orbit/nbody.test.ts -t "spacing alone"` ausgeführt (siehe 13.22).

Wo ich eine „Steifigkeit“ brauche: μ = 5·10¹⁰ Pa, Q = 100 → k₂(Grünhafen, starr) = 1,09·10⁻³, k₂/Q ≈ 1,1·10⁻⁵ – das ist offenbar die Annahme des Plans (k₂/Q = 10⁻⁵), damit reproduzieren sich seine Zahlen.

---

##### 14 Weltenbau-Fahrplan (Zeilen 1363–1379)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1369 | Zentrum 171 MPa | P_c = ⅔πGρ²R² = 172 MPa | ✓ | |
| 1369 | Kern „ganz flüssig“ | siehe 13.15: bei ρ = 5 526 ohne Kompression ist Grünhafen zu ~69 % Eisen, Kern r ≈ 5,0 km; T am Kernrand ≈ 640 K | ⚠ | Folgerung kippt, s. 13.15 |
| 1372 | Hill-Abstände heute 8,5–10,5, alt 1,8–2,3 | heute 10,5 / 8,72 / 8,55 / 9,74; alt 2,26 / 1,88 / 1,84 | ✓ | |
| 1372 | Kiesel 0,81 r_H, Roche 22,3 km | 0,806; Roche (flüssig) 22,26 km | ✓ | |
| 1375 | Gasriese < 1 690 km, BZ 1 690–33 700 km, Stern > 33 700 km | 1 692 km ✓; Sterngrenze s. 13.21 | ⚠ | Mindestmasse skaliert mit G^(−3/2), nicht G⁻¹ (13.21) |

---

##### 13.16 Geschichte des Kopernikus-Systems (Zeilen 1381–1401)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1388 | L_Spin = 2,75·10²⁰, I = 7,9·10²² | I = 0,33·MR² = 7,89·10²²; ω = 2π/1800 s → L = 2,753·10²⁰ | ✓ | 0,33 statt 0,4 (homogen 9,56·10²²) passt sogar besser zu einem eisenreichen Körper |
| 1388 | Umkehr braucht 2L | ΔL = 2L·cos(11,25°) = 1,96 L (Umkehr + 22,5°) | ✓ | |
| 1388 | Impaktor ~1,9 km, 2,9 % Masse, 500 m/s = 1,4 v_esc | r(2,9 %, gleiche Dichte) = 1,95 km; v_esc = 353 m/s → 1,42; m·v·R = 5,46·10²⁰ ≈ 2L = 5,51·10²⁰ | ≈ | **nur bei streifendem Treffer (b = R) und vollständigem Verbleib** der Masse. Bei typischen 45° (b = 0,71 R) fehlen 30 %; ein streifender Treffer bei 1,4 v_esc verliert erfahrungsgemäß einen Großteil des Impaktors („hit-and-run“). „Liefert genau das“ ist der günstigste Grenzfall |
| 1389 | E = 2,2·10¹⁹ J, knapp 10 % der Bindungsenergie | ½mv² = 2,15·10¹⁹; E_bind = ⅗·gR·M = 2,22·10²⁰ → 9,7 % | ✓ | |
| 1389 | schmilzt nur ~4 m der Oberfläche | 2,15·10¹⁹ J / 1,6 MJ/kg / (4πR²·ρ): 4,8 m (ρ 5 526) bzw. 9,8 m (ρ 2 700) | ≈ / ⚠ | Konzept: Energie verteilt sich nicht global, sondern lokal. Richtig ist das Argument über die **spezifische** Energie: ½v² + gR = 1,9·10⁵ J/kg ≪ Schmelzwärme (~1,6·10⁶) → kaum Schockschmelze, kein Magmaozean ✓. Aber ein Körper mit 30 % von Grünhafens Radius ist geometrisch ein Rieseneinschlag (wie Theia/Erde): Topografie global umgebaut, „Biosphäre hätte überlebt“ ist nicht gedeckt |
| 1389 | Ejekta 10 % → ~13 m bei 2 700 kg/m³ | 1,72·10¹³ kg / 2 700 / 5,07·10⁸ m² = 12,6 m | ✓ | |
| 1390 | derselbe Einschlag kippt die Achse um 22,5° | geometrisch möglich (ΔL fast antiparallel zu L) | ⚠ | **Fehlender Effekt, der die Folgerung kippt:** Die Sonnengezeit bremst die Drehung in **~390 a** (Drehmoment 2,25·10¹⁰ N·m bei k₂/Q 10⁻⁵, L/T = 387 a; Plan 13.8 sagt selbst 390 a). Drehung und Neigung sind also ein **Gleichgewichtszustand** (Weltannahme 13.25, wie Venus), kein 4,6-Mrd-Jahre-Relikt. Was ein Einschlag vor 4,6 Mrd Jahren setzte, ist nach Jahrhunderten vergessen; Rückwärtsdrehung und 22,5° *beweisen* den Einschlag nicht. (Bei der Venus erklären atmosphärische Gezeiten die Rückwärtsdrehung auch ohne Einschlag, Correia & Laskar 2001.) |
| 1391 | Trümmermond liefe im Äquator, Kiesel steht 22,5° schief → kann keine Scheibe | Laplace-Radius r_L = (J₂R²a_p³·m/M_☉)^(1/5) mit J₂ ≈ q/2 = 3,9·10⁻³: **r_L ≈ 7,3 km ≈ 1,15 R** | ✗ (Schluss) | Außerhalb von ~2 R bestimmt die **Sonne** die Bahnebene (Laplace-Ebene = Bahnebene des Systems). Ein Mond aus der Äquatorscheibe, der langsam (gezeitengetrieben) nach außen wandert, folgt der Laplace-Ebene adiabatisch und landet **ebenfalls in der Systemebene**, also 22,5° gegen den Äquator (Goldreich 1966). Die 22,5° unterscheiden Einfang und Scheibe nicht. |
| 1391 | innen fällt ein Mond in ~10⁵ a, außen wandert er hinaus | Drift (13.14-Formel) 3,7 cm/a, Roche in 6,2·10⁴ a | ✓ | k₂/Q 10⁻⁵ s. unten (Widerspruch zum Magmaozean, 13.15) |
| 1394 | Kiesel praktisch in der Systemebene (1,5–3,5°) | Code: i = π (genau Bezugsebene, rückläufig) | ✓ | aber s. Laplace-Argument: kein Beweis |
| 1395 | Gürtel ~400 m/s, Grünhafen 841 m/s, „440 m/s relativ“ | v(2 131 km) = 398, v_G = 841 ✓; **Relativ­geschwindigkeit falsch gedacht**: ein Gürtelkörper, der auf Grünhafens Bahn fällt, hat dort nicht 400 m/s, sondern im Perihel (Hohmann 2 131→476 km) 1 075 m/s → v_∞ ≈ **234 m/s** | ✗ (Zahl) / ✓ (Schluss) | 234 > 168 m/s (v_esc bei 28,1 km ✓): Einfang trotzdem nicht ohne Energieverlust; überhaupt ist ein Einfang aus ungebundener Bahn ohne Dissipation/dritten Körper nie möglich – auch aus co-orbitaler Bahn nicht |
| 1395 | v_esc in 28,1 km = 168 m/s | √(2GM/a) = 167,8 | ✓ | |
| 1395 | co-orbitale Herkunft | – | ⚠ | Widerspricht 13.17/13.18 („Gürtelstück, kam als Eiskörper“): co-orbital bei 476 km heißt 288 K seit Milliarden Jahren → **nie eisig**. Die Rechnung oben spricht für co-orbital; dann fällt die Eis-/Schweif-Geschichte von 13.18 (Widerspruch ist im Anhang C.5 erfasst – die Rechnung entscheidet für co-orbital, also für „steinig von Anfang an“) |
| 1395 | „In 4,6 Mrd Jahren passiert das Glück einmal“ | – | ? | nicht quantifiziert |
| 1397 | Bahnen 204–5 990 km, v 237–1 284 m/s | 204,1 km / 1 284 m/s; 5 990 km / 237 m/s | ✓ | |
| 1399 | 4 cm/a messbar | 3,7 cm/a (bei k₂/Q 10⁻⁵) | ✓ | |

---

##### 13.15 Geologie (Zeilen 1403–1439)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1412 | R²/κ = 1,3 Mio a | 6 350²/10⁻⁶ = 1,28 Mio a | ✓ | |
| 1412 | 1,4 W/m² nach 10⁵ a, 0,44 nach 10⁶ a | Halbraumkühlung q = kΔT/√(πκt), k = 3, ΔT ≈ 1 470 K: 1,40 / 0,44 | ✓ | |
| 1412 | Gravitation allein ~40 K | ⅗gR/c_p = 37 K | ✓ | |
| 1413 | Kiesel-Gezeiten ~5 kW | 1,5(k₂/Q)Gm²R⁵/a⁶·|n−Ω| = 5,5 kW | ✓ | |
| 1414 | Sonnengezeit 0,23 W/m², 1,2·10⁸ W | T = 2,25·10¹⁰ N·m, (Ω+n) = 5,26·10⁻³/s → 1,18·10⁸ W = 0,234 W/m² | ✓ | „2,7× Erde“ = gegen den irdischen Wärmestrom 0,087 W/m² (2,7) – nicht gegen irdische Gezeitenwärme (das wäre ~30×); missverständlich |
| 1414 | dto., Konzept | k₂ = 1,1·10⁻³ gilt für einen **festen** Körper | ⚠ | **Widerspruch zum Aufbau derselben Seite:** unter 1,5–3 km Haut liegt ein Magmaozean. Dann ist k₂ fast flüssig (Io: k₂ ≈ 0,125, k₂/Q ≈ 0,015). Mit Io-artigem k₂/Q wäre die Gezeitenwärme ~10³-fach (≈ 300 W/m², so viel wie das absorbierte Sonnenlicht) und die Drehung in Wochen gebremst. Entweder starr (dann kein Magmaozean) oder Magmaozean (dann stimmen 0,23 W/m², 5 kW, 4 cm/a, 6·10⁴ a alle nicht). |
| 1415 | Erd-Krustenkonzentration → 0,012 W/m² | q = Hρ R/3, H = 9,6·10⁻¹⁰ W/kg: 0,0112 | ✓ | |
| 1417 | 40–65× für 0,7–1,0 W/m² (mit 0,23 Gezeit) | (0,72−0,23)/0,012 = 41; (1,0−0,23)/0,012 = 64; (0,5−0,23)/0,012 = 22,5 | ✓ | **13.17 (Klarstellung) nimmt 0,72 als reine Radioaktivität** – dann 0,72/0,012 = **60×** (bzw. 0,95 W/m² gesamt, Zentrum 2 300 K). Rechnerisch ist nur eine der beiden Lesarten konsistent; Anhang listet den Widerspruch |
| 1417 | U 110–170 ppm, Th 400–600 ppm | 2,7×41…64 = 111–173 ✓; Th 10,5×41…64 = 430–672 | ≈ | |
| 1421–1423 | Zentrum 1 346 / 1 812 / 2 405 K | T_c = T_s + qR/(2k) mit **k = 1,5 W/m/K** (impl.): 1 346 / 1 812 / 2 405 | ✓ (Formel) | k wird nicht genannt |
| 1422 | „Eisen schmilzt genau – Kern flüssig“ | – | ✗ (Konzept) | **Zwei Fehler, die den flüssigen Kern kippen:** (1) ρ = 5 526 kg/m³ bei nur 172 MPa Zentrumsdruck (keine Kompression) verlangt ~**69 Massen-% Eisen** (Mischung 7 870/3 300), Kernradius ≈ **5,0 km**, Silikatmantel nur ~1,35 km (merkurartig). U/Th sind lithophil → Wärme nur im Mantel; Leitung durch 1,35 km: **T am Kernrand ≈ 640 K** (numerisch integriert, k = 1,5, q = 0,72). Eisen (1 811 K) und selbst Fe-FeS-Eutektikum (~1 260 K) bleiben **fest**. (2) Selbst mit homogenem Modell: sobald Silikat schmilzt, konvektiert die Schmelze (Ra ≈ 6·10¹⁹ bei η = 0,1 Pa·s), das Leitungsprofil bis 1 812 K gilt nicht; das Innere hängt dann am Silikat-Solidus (~1 400 K) – reines Eisen schmilzt nicht |
| 1423 | 1,0 W/m²: Silikat schmilzt bis 3 km | 1 400 K erreicht bei 2,0 km (1,0) bzw. 3,0 km (0,72) | ≈ | „1,5–3 km“ passt (homogenes Modell) |
| 1425 | Dosis 10–30 mSv/a | irdische Bodenstrahlung 0,48 mSv/a ×41…64 = 20–31 | ⚠ | **Radon fehlt:** Radon (1,26 mSv/a auf der Erde) kommt aus derselben U-Kette und skaliert mit → +52–81 mSv/a. Gesamt eher **70–110 mSv/a** (Faktor ~3 höher). Immer noch unter Ramsar, aber „Hochstrahlungswelt“ deutlicher |
| 1425 | 360–510 MW, 5·10²⁵ J, 9 Mio K | 365 / 507 MW; 5,3·10²⁵ J (bei 0,72); /(M·1000) = 8,9·10⁶ K | ✓ | Zerfall ignoriert (vor 4,6 Mrd a ~2–4× mehr Wärme) |
| 1427 | Leitung, Rayleigh klein | Ra(fest, η 10²¹) ≈ 6·10⁻³ ✓; Ra(Schmelze) ≈ 6·10¹⁹ | ⚠ | für die feste Haut richtig, für den behaupteten Magmaozean falsch (s. 1422) |
| 1432 | 1 700 K Abkühlung → 1,7 % = 108 m | α = 10⁻⁵/K: 108 m | ✓ (Zahl) / ⚠ | Bei stationärer Heizung (0,72 W/m² dauerhaft) kühlt das Innere **nicht** um 1 700 K ab; Schrumpfung nur durch das Nachlassen der Radioaktivität (Faktor 2–4 in 4,6 Mrd a) und Erstarren – Größenordnung eher einige zehn m |
| 1433 | höchste Gipfel bis 620 m | Code: 724 m | – | bereits im Anhang (B.1) |
| 1434 | Becken = dünne Kruste, isostatisch | Airy-Isostasie | ✓ | |
| 1439 | 0,3 bar = 3 058 kg/m² ≈ 3 m Wasser ≈ 1,1 m Gestein | 30 000/9,81 = 3 058; 3,06 m; 1,13 m | ✓ (Zahl) / ⚠ | **Atmosphäre schirmt Bodenstrahlung nicht ab** – die Quelle liegt *unter* den Füßen. Abschirmung hilft nur gegen kosmische Strahlung; für die Krustendosis ist die Frage falsch gestellt |

**Wichtigste Fehler 13.15**
1. Flüssiger Eisenkern folgt nicht: ρ 5 526 ohne Kompression ⇒ ~69 % Eisen, Kern ~5 km, Mantel 1,35 km; Kernrand ~640 K. Dazu: konvektierender Magmaozean hält das Innere am Silikat-Solidus. Damit fallen „Eisen schmilzt genau bei 0,72 W/m²“ und die Begründung der „Weltkonstante“ in 13.17.
2. Gezeitenmodell (starr, k₂/Q 10⁻⁵) widerspricht dem Aufbau (Magmaozean unter 1,5–3 km Haut); mit flüssigem Inneren wären Gezeitenwärme und Kiesel-Drift um Größenordnungen anders.
3. Dosis ohne Radon ~3× zu niedrig; Atmosphäre schirmt Bodenstrahlung nicht.

---

##### 13.17 Geologie der anderen Körper (Zeilen 1441–1472)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1444 | 0,72 W/m² als Weltkonstante für alle Körper | Radiogener Wärmestrom bei gleicher Zusammensetzung q = H_m·ρ·R/3 | ⚠ | Ein **gleicher Wärmestrom** verlangt eine Wärmeproduktion je kg ∝ 1/(ρR): relativ zu Grünhafen Glutstein 1,4×, Dünenkamm 1,6×, Frostkern 2,5×, Ringfels 2,0×, **Dämmer 7×, Kiesel 14×, Wanderer 98×**. Physikalisch ist nicht der Fluss konstant, sondern die Konzentration. Außerdem: „flüssiger Kern ⇒ Magnetfeld“ ist zu kurz – ein Dynamo braucht Konvektion im Kern (Wärmefluss über dem adiabatischen), nicht nur Schmelze |
| 1448–1455 | Dichten 5 526 / 9 320 / 4 394 / 3 446 / 2 422 / 2 929 / 1 864 / 488 | 3g/(4πGR): exakt dieselben | ✓ | |
| 1448–1453 | Zentren 1 812 / 1 145 / 1 372 / 1 146 / 1 880 / 500 K | T_s + 0,72·R/3: 1 812 / 1 145 / 1 372 / 1 146 / 1 883 / 500 | ✓ (Formel) | Modellkritik wie 13.15 |
| 1454 | Kiesel Zentrum ~310 K | mit 0,72 W/m² (Weltkonstante): **610 K** | ✗ | widerspricht der eigenen Klarstellung (Z. 1444) |
| 1455 | Wanderer Zentrum ~200 K | mit 0,72: **376 K**; Gleichgewicht 176–388 K ✓ (Perihel 262 km, Aphel 1 280 km) | ✗ / ✓ | wie Kiesel |
| 1449 | Glutstein „eisenreich (Kern eines größeren Körpers)“ | Eisen hat 7 870 kg/m³; bei P_c = 88 MPa keine Kompression; Mischung ergäbe **111 % Eisen** | ✗ | 9 320 kg/m³ ist **dichter als reines Eisen** (Fe-Ni ~8 000). Braucht Schwermetalle (Pb, W, U …) – oder g/R ändern. Der „Eisenkern“ allein reicht nicht |
| 1449/1457 | Sonnengezeit ~41 m Hub | (M_☉/M)(R/a)³R = 40,8 m = Gleichgewichtshöhe mit h₂ = 1 | ⚠ | Echter Hub = h₂·40,8 m: flüssig (h₂ = 2,5) 102 m, **starr (h₂ ≈ 9·10⁻⁴) ~4 cm**. „41 m“ ist keine physikalische Flut eines festen Körpers |
| 1449/1457 | Sonnengezeit walkt Glutstein (Gezeitenwärme) | mit eigenem starren k₂ (5,5·10⁻⁴), Q 100: 0,26 W/m² ✓ – aber Abbremszeit L/T = **15 Jahre** | ✗ (Konzept) | **Glutstein wäre in ~15 a gebunden** (synchron); dann keine Gezeitenwärme mehr (Bahn kreisrund). Eine Gegen-Gezeit der Luft hat er nicht (λ = 1). Seine 14,6-min-Drehung ist unerklärt |
| 1457 | 14,6 min gegen 16,6-min-Jahr | Sonnentag 120 min (Code) → siderisch 1/(1/120+1/16,64) = 14,6 min; Jahr 16,64 min | ✓ | |
| 1458 | Sn 505, Bi 545, Pb 600, Zn 693 K | 505,1 / 544,6 / 600,6 / 692,7 | ✓ | |
| 1458 | Zn ~10⁻³ bar bei 800 K | Clausius-Clapeyron (T_b 1 180 K, ΔH 115 kJ/mol): 3,8·10⁻³ bar | ≈ | Faktor 4 |
| 1458 | 527 °C | 800 K | ✓ | |
| 1460 | Dünenkamm 4,4 t/m³ „Stein“ | erfordert ~43 % Eisen (Kern r ≈ 3,0 km) | ⚠ | „Stein“ nur wenn eisenreich; analog Grünhafen |
| 1462 | Eisschale 376 m (k 2,2, 150→273 K) | 2,2·123/0,72 = 375,8 | ✓ / ≈ | mit temperaturabhängigem k = 651/T: **541 m** |
| 1462 | Geysire: 5 % → 0,036 W/m², 2,8 MJ/kg → 0,4 kg/m²/a, 0,4 m/1 000 a | 0,401 kg/m²/a; /920 → 0,44 m/ka; 440 m/Ma | ✓ | |
| 1462 | Frostkern behält Eis + Ozean über Milliarden Jahre | Sublimation freien Eises bei 153 K (A 0,3): **~0,8 m je 1 000 a** (Murphy-Koop + Hertz-Knudsen); λ(H₂O) = gRm/kT = **0,23** → Dampf entweicht frei | ⚠ | Die 376-m-Schale wäre in ~0,5 Mio a weg, der ganze Wasservorrat in ~10 Mio a. Rettung: frisches Geysireis hat hohe Albedo (Enceladus 0,99). Bei A = 0,8 → 112 K, Verlust 4·10⁻⁴ m/Ma ✓. Der Plan muss die Albedo setzen, sonst ist Frostkern ausgetrocknet |
| 1464 | Ringfels außen tot, innen warm (~1 880 K) | mit 0,72 W/m², k 1,5: 273 K schon in **~350 m** Tiefe, 1 400 K in ~3,5 km | ⚠ | Folgerung „außen tot, verkratert, Gestein mit Eis“ widerspricht der eigenen Rechnung: Eis wäre ab ~350 m flüssig (Ozean), darunter Magma – ein Ozeankörper wie Frostkern |
| 1464 | „Grünhafen in einigen Millionen Jahren“ (Ring aus Kiesel) | 6,2·10⁴ a (13.14-Formel, k₂/Q 10⁻⁵) | ✗ | Zahl entscheidet für 6·10⁴ a (13.19) |
| 1466 | Methanseen bei 90 K flüssig | CH₄-Tripelpunkt 90,7 K / 11,7 kPa | ⚠ | reines Methan ist bei 90 K **fest**; flüssig nur als Gemisch (Ethan/N₂, wie Titan bei 94 K) und bei Druck ≥ 0,12 bar (Code: p0 = 0) |
| 1466 | Wasser-Ozean bei 500 K Kern | 273 K in ~440 m Tiefe; P_c = 35 bar > p_sat(500 K) = 26 bar | ✓ | knapp |
| 1468 | Kiesel-Sublimation 4 400 kg/m²/a, ~5 m/a, 1 km in ~200 a | σT⁴ = 390 W/m² / 2,83 MJ/kg → 4 350 kg/m²/a, 4,7 m/a, 211 a | ✓ (Zahl) / ⚠ | Obergrenze für **freies** Eis. Ein Trümmerhaufen bildet sofort eine Staubdecke (Lag); Sublimation sinkt dann um Größenordnungen (Kometenkerne behalten Eis unter cm–m Staub). „Trocken bis in den Kern in Jahrhunderten“ ist nicht belegt |
| 1468 | Wanderer 488 kg/m³ wie echte Kometen (300–600) | 488 | ✓ | |
| 1470 | λ(H₂, R 30 km, g 10, 120 K) = 0,6 | 0,601 | ✓ | |
| 1470 | 9 u bei R 100 km, g 28, 150 K: H = 5 km, λ = 20 | H = 4 950 m, λ = 20,2 | ✓ | λ = 20 ist für Gyr knapp (Faustregel > 20–30) |
| 1470 | m = 4,2·10¹⁸ kg = 83× alte, 83 % neue Sonne | 4,195·10¹⁸; 83,2×; 83,2 % | ✓ | |
| 1470 | 16× größer, 2,9× g | 200/12,7 = 15,7; 28/9,81 = 2,85 | ✓ | |
| 1470 | Wasserplanet 2× Grünhafen, 11,9 km | M = 1,186·10¹⁶ = 2,00×; **Radius** 11,87 km (Durchmesser 23,7 km) | ≈ | „11,9 km“ ist der Radius; der Code-Kommentar („11.87 km across“) nennt ihn fälschlich Durchmesser |

**Wichtigste Fehler 13.17**
1. Glutstein wäre durch die Sonnengezeit in ~15 Jahren gebunden – Gezeitenwärme und 14,6-min-Drehung passen nicht zusammen.
2. Frostkern (153 K, A 0,3, v_esc 182 m/s) verliert sein Eis durch Sublimation in ~0,5 Mio a; nur eine hohe Albedo rettet die Eisschale.
3. Glutstein 9 320 kg/m³ ist dichter als Eisen; „eisenreicher Kern“ erklärt die Dichte nicht.
4. „0,72 W/m² für alle Körper“ ist physikalisch kein Naturgesetz (Konzentration müsste ∝ 1/(ρR) wachsen); Kiesel/Wanderer-Zentren in der Tabelle halten sich selbst nicht daran.
5. Ringfels mit 1 880 K Zentrum ist innen ein Ozean über Magma, nicht „außen tot“.

---

##### 13.18 Frostgrenze, Oberflächentemperaturen (Zeilen 1474–1502)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1479 | T = 288·√(476 100/d) | Strahlungsgleichgewicht, A 0,3 | ✓ | Treibhaus/Wolken heben sich laut 13.7 auf (Z. 815); vgl. aber 13.23 (Z. 1692: PFC-Luft gibt bei 0,3–1 bar τ ≈ 127) – dann wäre Grünhafens 288 K kein Gleichgewichtswert (außerhalb meines Bereichs) |
| 1481 | 170 K → 1 366 km | 1 366,4 | ✓ | Scheibentemperatur ≠ heutiges Gleichgewicht (Akkretionsheizung, optisch dicke Scheibe); als Näherung ok |
| 1482 | Eis hält sich über Mrd Jahre unter ~200 K → 987 km | 987 km ✓; Sublimation freien Eises: 200 K **7 m/a**, 150 K 0,3 m/ka, 134–138 K **2,7–9,8 km/Gyr**, 110 K 0,16 m/Gyr | ✗ | Die Gyr-Grenze für offenes Eis liegt bei **~110 K**, nicht 200 K (Kuipergürtel ~40 K). Bei 200 K verdampft ein km in ~150 a |
| 1484 | Gürtel 134–138 K, „weit jenseits beider Grenzen, eisig wie Kuipergürtel“ | 134,3–138,0 K ✓; offenes Eis verliert dort 3–10 km/Gyr | ⚠ | Gürtelkörper haben 100–930 m Radius (Kopernikus) → an der Oberfläche **eisfrei**, Eis höchstens unter einer Staubdecke. „Eisig“ nur mit Albedo ≳ 0,6 (118 K, 7 m/Gyr) oder als begrabenes Eis |
| 1484 | Eis bei 288 K: 1,7 kPa | p_sat(288 K) = 1,70 kPa (über Wasser; über Eis extrapoliert ~1,9) | ✓ | |
| 1484 | 4 400 kg/m²/a, 1 km in ~200 a, Schweif Jahrhunderte | s. 13.17 | ✓ / ⚠ | Staubdecke |
| 1486 | 0,72 W/m² machen 0,04 K | ΔT = q/(4σT³): 288 K → **0,13 K**; 153 K → 0,9 K; 108 K → 2,5 K; 90 K → **4,4 K**; 0,04 K nur bei 440 K | ✗ (Zahl) / ✓ (Schluss) | Für Dämmer/Ringfels sind es einige K |
| 1490–1498 | 440 / 199 / 153 / 108 K; Gürtel 134–138 | 439,9 / 199,0 / 153,4 / 107,8 | ✓ | Bahnradien 204,1 / 997,6 / 1 677,8 / 3 400,9 km ✓ |
| 1495 | Dämmer 90 K ✓ gegen 108 K | 18 K unter dem Gleichgewicht bei A 0,3 | ≈ | braucht A ≈ 0,64 oder Anti-Treibhaus (Titan-Dunst: ok) |
| 1500 | 800 K → 62 km Bahn | 61,7 km | ✓ | |
| 1500 | S schmilzt 388 K, siedet 718 K; 227 °C; Glühen ab 798 K | 388,4 / 717,8 / 500 K / Draper 798 K | ✓ | |
| 1502 | Glutstein 500 K: Schall 153 m/s, H 2 677 m, λ 1,0 | c = 116·√(500/288) = 152,8; H = RT/(Mg) mit M 0,222 = 2 675 m; λ = 1,00 | ✓ | λ = 1 heißt: ungebunden (s. 13.19) |
| 1502 | Dünenkamm 200 K: Schall 97, H 1 248 m, λ 3,9, „hält seine dünne Luft knapp“ | 96,7 / 1 248 / 3,91 | ✓ (Zahlen) / ⚠ | Jeans-Skalierung gegen Grünhafen (λ ≈ 11,1 bei 150 K ↔ 91 Mio a): bei λ 3,9 ~**1,7·10⁵ a**. Das ist kein „knapp halten“ über Gyr; Dünenkamms Luft braucht ständigen Nachschub (den der „fast tote“ Körper nicht hat) |

**Wichtigste Fehler 13.18**
1. Die Gyr-Grenze für offenes Eis ist ~110 K, nicht 200 K – damit ist der Gürtel (134–138 K) an der Oberfläche nicht „eisig“, und Frostkern (153 K) verliert sein Eis (s. 13.17), solange die Albedo bei 0,3 bleibt.
2. λ = 3,9 (Dünenkamm) hält keine Luft über geologische Zeit (~10⁵ a).
3. 0,04 K ist um Faktor 3 (Grünhafen) bis 100 (Dämmer) zu klein; der Schluss bleibt.

---

##### 13.19 Langzeitstabilität (Zeilen 1504–1531)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1509 | alte Sonne 5,0·10¹⁶, GM 3,36·10⁹, Grünhafen 12 % | 5,04·10¹⁶; 3,364·10⁹; 11,76 % | ✓ | |
| 1513–1515 | 58,6/25,9/2,3; 112,4/59,9/1,9; 146/79,5/1,8 | 58,6/25,9/2,26; 112,3/59,8/1,88; 146,5/79,5/1,84 | ✓ | |
| 1517 | heute 8,5–10,5, Ringfels–Wasserplanet 5,4 | 10,50 / 8,72 / 8,55 / 9,74; 5,42 | ✓ | |
| 1517 | Faustregel Δ ≳ 3,5 (TRAPPIST-1 3–6) | – | ⚠ | 2√3 ≈ 3,46 (Gladman 1993) ist das Kriterium für **zwei** Planeten. Für ≥3 Planeten gibt es keine feste Grenze; die Instabilitätszeit wächst ~exponentiell mit Δ (Chambers et al. 1996), Gyr braucht typisch Δ ≳ 8–10 |
| 1517 | Gürtel 112 km bei 2 075–2 187 km = 5 % | 113 km, 5,3 % | ✓ (Zahl) / ⚠ | Die radiale **Breite** sagt nichts über Störung; Zeuge sind e- und i-Streuung (Code: e ≤ 10⁻⁴, i ≤ 1,4°) |
| 1517 | „e ≈ 0 beweist ruhige Geschichte“ | – | ⚠ | e ≈ 0 ist im Code gesetzt, kein Messwert; als Weltaussage ok |
| 1521 | λ = 1,0 heißt Haltezeit 10⁸–10⁹ a; Treibhaus 800 K über ~10⁹ a ausgeleckt | Jeans-Skalierung gegen Grünhafen (λ 11,1 ↔ 91 Mio a): λ = 1 → **~2·10⁴ a**; bei 800 K ist λ = **0,63** (hydrodynamischer Abfluss). Energiebegrenzt (Bindung gR = 1,9·10⁴ J/kg, Einstrahlung ~3 000 W/m²) ginge eine dicke Luft in Tagen bis Jahren | ✗ | **Um 4–8 Größenordnungen falsch.** Entscheidet den Anhang-Widerspruch C.2 zugunsten von 13.10 („unter λ ≈ 2 in Jahrtausenden fort“). Eine dicke SO₂-Treibhausluft auf Glutstein ist bei λ < 1 nicht haltbar – die Metallseen-Geschichte braucht einen anderen Grund |
| 1522 | vorwärts bis ~0,5 r_H, rückwärts bis ~0,85 (wie Jupiters rückläufige Monde) | Domingos et al. 2006: 0,49 bzw. **0,93** r_H (Kreisbahnen) | ≈ | Jupiters rückläufige Monde liegen bei ~0,3–0,5 r_H – der Vergleich trägt die 0,85 nicht |
| 1522 | 0,81 r_H, Roche 22,3, synchron 31,9 km | 0,806; 22,26 (flüssig; starr 11,5 km); 31,90 | ✓ | für einen Trümmerhaufen liegt die Grenze zwischen 11,5 und 22,3 km |
| 1522 | 4 cm/a, Roche in ~6·10⁴ a (k₂/Q 10⁻⁵) | 3,69 cm/a; integriert 6,19·10⁴ a | ✓ | Formel aus 13.14; Vorbehalt Magmaozean (13.15) |
| 1523 | Staub zerfällt in ~10⁷ a | Poynting-Robertson skaliert mit c²; bei c = 300 km/s: 1-mm-Korn bei Ringfels (3 401 km) in **~22 a** in die Sonne, planetozentrisch Größenordnung gleich; Strahlungsdruck β(1 µm) ≈ 3,8 | ⚠ | **Fehlender Effekt:** mit c = 300 km/s ist der Strahlungsdruck 10³-fach, PR 10⁶-fach stärker. Ringstaub lebt Jahre bis Jahrhunderte, Meter-Brocken ~10⁴ a. „Jung“ stimmt erst recht, aber 10⁷ a ist um Größenordnungen zu lang |
| 1524 | Luft 91 Mio a bei 150 K, 50 Luftmassen | aus 13.14 | ? | nicht mein Bereich; λ(150 K) ≈ 11,1 plausibel |
| 1525 | Gürtel seit Entstehung jenseits der Frostgrenze → eisig | s. 13.18: 134–138 K verdampft offenes Eis mit 3–10 km/Gyr | ⚠ | |
| 1527 | S = 2 229 W/m² (1,64× Erde), L = 6,35·10¹⁵ W, 9,2·10³² J | 2 229,0; 1,638; 6,350·10¹⁵; 9,22·10³² | ✓ | |
| 1527 | 0,6GM²/R = 4,2·10²⁵ J → 208 a, Faktor 2·10⁷ | 4,166·10²⁵; 207,9 a; 2,2·10⁷ | ✓ | |
| 1531 | Kiesel-Ring für ~10⁷ a | PR bei c = 300 km/s: planetozentrisch t ≈ 4ρsc²/(18 S) ≈ 0,3 a je mm Korngröße (S = 2 229 W/m²), 1-m-Brocken ~300 a | ⚠ | Ring um Grünhafen lebt eher Jahrhunderte als 10⁷ a |
| 1531 | Wanderer in einigen Tausend Umläufen aufgebraucht | Umlauf 122 min; mittlere Einstrahlung L/(16πa²√(1−e²)) ≈ 270 W/m² → 0,70 kg/m² je Umlauf = 1,4 mm; 733 m Radius → **~5·10⁵ Umläufe ≈ 120 a** | ✗ | 100× mehr Umläufe als behauptet (in Jahren aber nur ~ein Jahrhundert); mit Staubdecke länger |
| 1531 | „keine Riesenplaneten, die wandern könnten“ | – | ✓ | |
| fehlt | **Gezeitenbindung der Planeten** | Abbremszeit durch die Sonnengezeit (starres k₂, Q 100): Glutstein **15 a**, Grünhafen 390 a, Dünenkamm **3·10⁴ a**, Frostkern **2·10⁶ a**, Ringfels 6·10⁷ a | ⚠ (fehlender Effekt) | Alle Planeten außer Salzlauf wären nach 4,6 Mrd Jahren **synchron gebunden** (Tag = Jahr). Nur Grünhafen hat die Weltannahme „Luftgezeit treibt zurück“. Die Tageslängen im Code (Glutstein 2 h, Dünenkamm 90 min, Frostkern 45 min, Ringfels 40 min) widersprechen der eigenen Langzeit-These – das gehört in 13.19 |

**Wichtigste Fehler 13.19**
1. Glutstein λ = 1 → Haltezeit ~10⁴ a, nicht 10⁸–10⁹ a; die „ausgeleckte Treibhausluft über 10⁹ a“ trägt nicht.
2. Fehlende Gezeitenbindung: Glutstein, Dünenkamm, Frostkern (und Ringfels) wären längst gebunden.
3. Fehlender Strahlungsdruck/PR bei c = 300 km/s: Ring- und Staublebensdauern um viele Größenordnungen kürzer (10⁷ a → Jahre bis Jahrhunderte).
4. Wanderer: ~5·10⁵ statt „einige Tausend“ Umläufe.
5. Δ ≳ 3,5 ist ein Zwei-Planeten-Kriterium.

---

##### 13.20 Was die Sonne antreibt (Zeilen 1533–1576)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1538–1540 | 2 229 W/m², 1,64×, 6,35·10¹⁵ W, 9,2·10³² J | wie oben | ✓ | |
| 1546 | 4,2·10²⁵ J, 208 a, 2·10⁷ | ✓ | ✓ | |
| 1547 | met. H 4,8·10⁷ J/kg → 2,4·10²⁶ J, 1 207 a, 4·10⁶ | 2,42·10²⁶; 1 207 a; 3,8·10⁶ | ✓ (Rechnung) / ? | Wert 4,8·10⁷ J/kg nicht belegt (Literatur nennt für metastabilen met. H meist ~2·10⁸ J/kg); Schluss unverändert |
| 1548 | U/Th-Kette 2,1·10¹³ J/kg, 4,4·10¹⁹ kg, 9 Sonnenmassen | 51,7 MeV/238 u = 2,10·10¹³; 4,39·10¹⁹; 8,7 | ✓ | nur ~½ des U-238 zerfällt in 4,6 Mrd a → eher ~17 Sonnenmassen; Schluss gleich |
| 1549 | Fusion 6,4·10¹⁴ J/kg, 1,4·10¹⁸ kg = 0,29; bei c = 300 km/s 6,3·10⁸, ~3·10⁵ | 1,44·10¹⁸ / 0,286; 6,39·10⁸; 2,9·10⁵ | ✓ | |
| 1549/1555 | „3·10⁷-mal zu leicht für einen Stern“ | 1,6·10²⁶/5,04·10¹⁸ = 3,2·10⁷ (nach Plan-Grenze) | ⚠ | Grenze falsch skaliert, s. 13.21: richtig ~5·10²⁴ kg → **~10⁶-mal** zu leicht. Schluss bleibt |
| 1551 | vorher 41, jetzt 9 Sonnenmassen Uran | alt: L/21,5, M/100 → 40,4 | ✓ | |
| 1553 | kT(2 000 K) = 0,17 eV, Barriere ~0,4 MeV, Faktor 10⁶ | 0,172 eV; pp-Barriere ~0,5 MeV | ≈ | Der entscheidende Faktor ist der Gamow-Faktor exp(−√(E_G/kT)) ≈ e⁻¹⁷⁰⁰; Schluss ✓. ⚠ Bei c = 300 km/s und unverändertem e, ħ wäre α ≈ 7,3 – Atom- und Kernphysik (alle eV/MeV-Werte) wären nicht die unseren; der Plan rechnet hier mit echtem α, bei mc² mit kleinem c. Innerer Widerspruch der Weltannahme (13.1) |
| 1555 | Mindestmasse Stern 1,6·10²⁶ kg, R 33 700 km bei 1 000 kg/m³ | 0,08 M☉/1000 = 1,59·10²⁶; R = 33 600 km | ✗ (Skalierung) | Mindestmasse für H-Brennen ∝ G^(−3/2) (Degenerationsgrenze T_max ∝ G²M^(4/3)): bei G×1000 → **5,0·10²⁴ kg**, R(1 000 kg/m³) ≈ 10 600 km; ρ = 1 000 ist für einen Stern an der Grenze willkürlich |
| 1555 | Sonne 24,4 km, 82 600 kg/m³ | 82 605 | ✓ (Zahl) / ⚠ | Zentraldruck ~5·10¹¹ Pa; gewöhnliche Materie hat dort ~10–20 t/m³. 82,6 t/m³ (bzw. **150 t/m³** für den 20-km-Körper aus Frage 51) ist weder normal noch entartet haltbar (Fermi-Druck bei 82,6 t/m³ ≈ 1,6·10¹⁵ Pa ≫ Schweredruck) |
| 1557 | Schwarzkörper 1 966 K, sichtbar 0,7 %, 15 W/m² | 1 966 K; 0,68 % (400–700 nm); 15,2 W/m² | ✓ | |
| 1557 | 5 000 K → 3,78 km; Schale 2,4 % | 3 776 m; 2,39 % | ✓ | |
| 1557 | Bindung 8,3·10⁶ J/kg, Wärme 1–2·10⁶ | 8,26·10⁶; 1,25·10⁶ (20 u, 2 000 K) | ✓ | |
| 1559 | Körper innen ~1 650 K, weil Schale nach innen strahlt | 20-km-Kugel bei 1 650 K strahlt **2,1·10¹⁵ W = 33 % von L** | ⚠ | Die nach innen gestrahlte Hälfte wird vom Körper als ~2 000-K-Schwarzkörper wieder abgegeben und geht durch die optisch dünne Schale **nach außen**. Das Spektrum ist dann ein Drittel bis die Hälfte rotes Kontinuum + Linien, nicht reines Linienspektrum; die Leistungsbilanz der Schale muss das enthalten |
| 1563 | Mc² (c = 300 km/s) = 4,5·10²⁹ J, Bedarf ~2 000×; echtes c 0,20 % | 4,54·10²⁹; 2 032×; 0,203 % | ✓ | |
| 1567 | Vernichtung 1,0·10²² kg = 2 030 M | 1,024·10²²; 2 032 | ✓ | |
| 1568 | Akkretion 5,7 %: 1,8·10²³ kg, 36 000 M, 1 234 t/s; R_s ~270 km > Glutsteinbahn | 1,80·10²³; 35 650; 1 238 t/s; 266 km > 204 km | ✓ | |
| 1569 | Hawking 0,24 g, ~10⁻⁹ s | 0,236 g; 1,1·10⁻⁹ s (echtes ħ) | ✓ | |
| 1576 | bei echtem c reicht 0,2 % | ✓ | ✓ | |

**Wichtigste Fehler 13.20**
1. Die Leuchtschale-Lösung vergisst, dass die nach innen gestrahlte Energie vom Körper wieder nach außen geht (~⅓ von L als ~1 650–2 000-K-Kontinuum).
2. Dichte 82,6 t/m³ bzw. 150 t/m³ ist mit keiner Zustandsgleichung bei ~0,5–1 TPa vereinbar.
3. c = 300 km/s wird nur bei mc² und Licht angewandt, Atom-/Kernphysik bleibt real (α wäre 7,3) – Weltannahme inkonsistent (betrifft auch Coulomb-Argument).

---

##### 13.21 Kosmische Geschichte (Zeilen 1578–1604)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1583–1588 | P = ⅔πGρ²R² = 400 GPa bei R 1 690 km, 2,0·10²² kg | 1 692 km; 2,03·10²² kg | ✓ | |
| 1587–1588 | Gasriese = kein met. H; Brauner Zwerg = met. H | – | ⚠ | Begriffsfehler: Jupiter und Saturn haben metallischen Wasserstoff und sind Gasriesen. Braune Zwerge sind über Deuterium-Brennen/Entartung definiert. Die „Leiter“ sollte „Gasriese mit met.-H-Kern“ heißen |
| 1589 | Stern: 0,08 M☉/1000 = 1,6·10²⁶ kg, > 33 700 km | s. 13.20: ∝ G^(−3/2) → 5,0·10²⁴ kg, ~10 600 km | ✗ | BZ-Band schrumpft auf 2·10²²–5·10²⁴ kg; Schluss „Sonne ist kein Stern“ bleibt (10⁶× zu leicht) |
| 1590 | Sonne 4·10³× zu leicht für BZ | 2,03·10²²/5,04·10¹⁸ = 4 020 | ✓ | |
| 1592 | met. H speichert 4,8·10⁷ J/kg | – | ? | Quelle fehlt (s. 13.20) |
| 1594 | 1 690-km-Körper größer als die Sonne | trivial | ✓ | |
| 1599 | Frostgrenze 1 366 km → Gürtel eisig | s. 13.18 | ⚠ | Kondensation ja, Erhalt an der Oberfläche über Gyr nein (134–138 K) |
| 1600 | Theia-Einschlag kippte Achse und drehte zurück | s. 13.16 | ⚠ | Drehzustand ist bei 390-a-Abbremszeit ein Gleichgewicht, kein Relikt |
| 1601 | Mond aus co-orbitaler Bahn | s. 13.16 | ⚠ | dann nicht eisig |
| 1604 | 9,5·10¹¹ m = 2·10⁶ G-Bahnen, 1,6·10⁵ Wasserplanet-Bahnen | 2,0·10⁶; 1,59·10⁵ | ✓ | |
| 1604 | Licht 37 d, 250 m/s → 120 a | 36,7 d; 120 a | ✓ | |
| 1604 | sonnenähnlicher Stern +4,2 mag | m_☉(Grünhafen) = −26,74 − 2,5 lg(1,638) = −27,28; +2,5 lg((9,5·10¹¹/476 100)²) = 31,5 → **+4,22** | ✓ | „sonnenähnlich“ = gleiche Leuchtkraft wie *unsere* Sonne |
| 1604 | ~12 Sterne heller als +6 | – | ? | hängt an einer nicht genannten Sterndichte |

---

##### 13.22 Stabilität (Zeilen 1606–1642)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1609 | alte Sonne 5,03·10¹⁶, Grünhafen 11,8 %, 8,5-fach | 5,04·10¹⁶; 11,76 %; 8,5 | ✓ | |
| 1613–1616 | Hill-Tabelle | 58,6/25,9/2,26 · 112,3/59,8/1,88 · 146,5/79,5/1,84 · 371,2/157,5/2,36 (mit alter Ringfels-Masse 2,574·10¹⁵) | ✓ | 370,5 → 371,2 km |
| 1613–1616 | Perioden 3,56 / 3,03 / 2,18 / 2,88 | 3,564 / 3,033 / 2,181 / 2,886 | ✓ | |
| 1620 | R1 Δ ≳ 3,5 (Gladman 1993) | – | ⚠ | Zwei-Planeten-Kriterium (s. 13.19) |
| 1621 | R2 4,1·10¹³ Umläufe, 8 900× Erde | 4,08·10¹³; 8 868 | ✓ (Zahl) / ⚠ | „Chaotische Diffusion wird um genau diesen Faktor verstärkt“ ist falsch formuliert: lg(t_instab) wächst ~linear mit Δ; 8 900× mehr Umläufe kosten ~1–2 Hill-Radien zusätzlichen Abstand, keinen Faktor 8 900 |
| 1622 | R3: mindestens 5 % neben jeder kleinen Zahl | heutige Verhältnisse (Bahnen ×4,642 ändern sie nicht): Grünhafen–Dünenkamm **3,033 = 1,1 % neben 3:1**, Frostkern–Ringfels **2,886 = 3,8 % neben 3:1**, Ringfels–Salzlauf **2,338 = 0,2 % neben 7:3**, Glutstein–Grünhafen 3,564 = 1,8 % neben 7:2 | ✗ | **Das System verletzt seine eigene Regel R3** in drei Paaren. (3:1 ist 2. Ordnung, 7:3 4. Ordnung – schwach, aber die Regel sagt „jede kleine Zahl“.) Bisher nicht bemerkt |
| 1623 | R4 vorwärts 0,5, rückwärts 0,85 | Literatur 0,49 / 0,93 | ≈ | |
| 1624 | R5 Wanderer kreuzt Grünhafen und Dünenkamm | Perihel 262 km, Aphel 1 280 km | ✓ | |
| 1626 | R7 m/M ≲ 2,4·10⁻³ | heute 1,18·10⁻³ | ? | Herkunft der Schwelle nicht hergeleitet; Grünhafen liegt darunter |
| 1630–1635 | n-Körper-Tabelle (3,5; 2,5; ×0,02) | Test ausgeführt: 0,13·0,08·0,72·1,61·33,36 / 21,28·1,01·1687,20·0,83·2,69 / 0,005·0,002·0,006·0,011·0,020 | ✓ | Zeilen „alt“ und „Sonne ×50“ nicht im Kurztest → ? |
| 1638 | Sonne ×100, Bahnen ×4,642, Perioden gleich | 100^(1/3) = 4,6416; T ∝ √(a³/M) unverändert | ✓ | 10⁴-Umläufe-Lauf (max e 0,031) nicht nachgefahren (lang) → ? |
| 1640 | Kiesel 0,806 r_H | 0,8061 | ✓ | |
| 1642 | 1,83·10¹⁴ J/kg = 2 032 c² = 2,2× Uranspaltung | 1,829·10¹⁴; 2 032; 2,23 (8,2·10¹³) | ✓ | |
| 1642 | schwererer Stern: L ∝ a², Verhältnis steigt nur mit M^⅓ | L/M ∝ M^(2/3)/M = M^(−1/3) | ✓ | |
| 1642 | 0,20 % bzw. 203 200 % | 0,203 % / 203 200 % | ✓ | |

**Wichtigste Fehler 13.22**
1. R3 wird vom heutigen System selbst verletzt (3,03:1 liegt 1,1 % neben 3:1; 2,338 liegt 0,2 % neben 7:3).
2. R1 und R2 sind als Regeln falsch begründet (Zwei-Planeten-Kriterium; Instabilitätszeit nicht proportional zur Umlaufzahl).

---

##### Gesamt: die schwersten Befunde (nach Schwere)
1. **Grünhafens flüssiger Eisenkern folgt nicht** (13.15/13.17): ρ 5 526 bei 172 MPa ⇒ ~69 % Eisen, Kern ~5 km, Silikat nur 1,35 km; mit lithophilem U/Th ist der Kernrand ~640 K. Dazu hält ein konvektierender Magmaozean das Innere am Silikat-Solidus (~1 400 K < 1 811 K). Damit fällt die Herleitung der „Weltkonstante 0,72 W/m²“.
2. **Gezeitenbindung fehlt** (13.19): Glutstein wäre in 15 a, Dünenkamm in 3·10⁴ a, Frostkern in 2·10⁶ a, Ringfels in 6·10⁷ a synchron. Und Glutsteins „Sonnengezeit walkt ihn“ erlischt damit.
3. **Glutstein λ = 1: Haltezeit ~10⁴ a, nicht 10⁸–10⁹ a** (13.19). Die Geschichte von der langsam ausgeleckten Treibhausluft trägt nicht; das entscheidet Anhang C.2 für 13.10.
4. **Grünhafens Rückwärtsdrehung/Neigung „beweisen“ den Einschlag nicht** (13.16): Abbremszeit ~390 a, der Zustand ist ein Gleichgewicht. Und die 22,5° von Kiesel beweisen keinen Einfang: Der Laplace-Radius ist ~7 km, also läuft jeder ferne Mond in der Systemebene.
5. **Gezeitenmodell vs. Aufbau** (13.15): Gerechnet wird mit k₂/Q = 10⁻⁵ (starr), behauptet wird ein Magmaozean unter 1,5–3 km Haut. Mit flüssigem Inneren wären Gezeitenwärme, Kiesel-Drift und die Zeit bis zur Roche-Grenze um Größenordnungen anders.
6. **Eis-Bilanz** (13.17/13.18): Die Gyr-Grenze für offenes Eis liegt bei ~110 K, nicht 200 K. Frostkern (153 K, A 0,3, λ_H₂O = 0,23) verliert seine 376-m-Schale in ~0,5 Mio a, die Gürteloberflächen sind trocken – außer mit hoher Albedo.
7. **Strahlungsdruck und Poynting-Robertson bei c = 300 km/s fehlen** (13.19): PR ist 10⁶-fach stärker. Ringe und Staub leben Jahre bis Jahrhunderte, nicht 10⁷ a; das betrifft Ringfels' Ringe und den künftigen Kiesel-Ring.
8. **Glutstein 9 320 kg/m³ ist dichter als reines Eisen** (13.17); „eisenreicher Kern“ erklärt das nicht.
9. **R3 wird vom eigenen System verletzt** (13.22): Grünhafen–Dünenkamm 3,033:1, Ringfels–Salzlauf 2,338 ≈ 7:3.
10. **Kleinere Rechenfehler:** Wanderer hält ~5·10⁵ statt „einige Tausend“ Umläufe. 0,72 W/m² heben Grünhafen um 0,13 K, nicht 0,04 K. v_∞ für einen Gürtelkörper ist ~234 m/s, nicht 440. Die Mindestmasse eines Sterns skaliert mit G^(−3/2), also ~5·10²⁴ kg statt 1,6·10²⁶. Die Dosis ohne Radon ist ~3× zu niedrig.


#### O.5 Prüfung plan.md Zeilen 1645–1988 (13.23–13.29)

Rechenbasis: G = 1000·6,674·10⁻¹¹ = 6,674·10⁻⁸; Kopernikus k = 6350/2600 = 2,4423; Massen aus `g·(R·k)²/G` (`src/systems/standard.ts`, `system.ts: gmOf`); Bahnen `a·100^⅓·k`. Skripte: `pruefung/o5/a.py … d.py`.
Code-Werte (Kopernikus): Sonne R 24 423 m, M 5,04·10¹⁸ kg; Grünhafen a 476 120 m, M 5,93·10¹⁵; Glutstein a 204 051, M 7,57·10¹⁴; Dünenkamm a 997 585, M 2,15·10¹⁵; Frostkern a 1 677 756, M 1,03·10¹⁵; Ringfels a 3 400 856, M 4,09·10¹⁵; Salzlauf a 5,99·10⁶, M 1,186·10¹⁶; Kiesel a 28 087 m, M 1,89·10¹³.

##### 13.23 Das neue Kopernikus-System (Zeilen 1645–1762)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1651 | Sonne 5,03·10¹⁸ kg | 5,04·10¹⁸ | ✓ | |
| 1651 | m/M des (doppelten) Wasserplaneten bleibt 0,0024 | 1,186·10¹⁶/5,04·10¹⁸ = 2,35·10⁻³; bei ×50 mit 1× Grünhafen ebenfalls 2,35·10⁻³ | ✓ | |
| 1652 | Bahnen ×4,642, Grünhafen 476 km … Ringfels 3 398 km | 100^⅓ = 4,6416; 476,1 km; Ringfels **3 401 km** | ≈ | 3 398 kommt aus k = 2,44 statt 6350/2600 |
| 1652 | Umlaufzeiten bleiben exakt | T ∝ a^1,5/√M → 4,642^1,5/10 = 1 | ✓ | |
| 1653 | L ×21,5; 6,35·10¹⁵ W; sonst 134 K; Solarkonstante 2 229 W/m² | 4,642² = 21,54; 288/√4,642 = 133,7 K; L/(4πa²) = 2 229 W/m² | ✓ | T_eq bei A = 0,3 ergibt exakt 288,0 K – d. h. 288 K ist Gleichgewicht **ohne** Treibhaus (wichtig für den Treibhaus-Befund unten) |
| 1654 | Sonnenradius 24,4 km, Planet/Sonne 0,52 → 0,26, Scheibe 5,9° | 24,42 km; 6,35/12,2 = 0,52, /24,4 = 0,26; 2·atan(24 423/476 120) = 5,87° | ✓ | |
| 1655 | Ringfels 4,09·10¹⁵ kg, ×1,26² = ×1,59, Dichte 2 422 | 4,086·10¹⁵; 2 422 kg/m³ | ✓ | |
| 1655 | R7 erlaubt 1,2·10¹⁶ kg (m/M ≲ 2,4·10⁻³); Hill-Radius 220 km | 2,4·10⁻³·5,04·10¹⁸ = 1,21·10¹⁶; r_H = a(m/3M)^⅓ = 219,9 km | ✓ | |
| 1659 | „×3,684 → 207 K“, „sonst 150 K“ verlangt ×13,57 | 50^⅓ = 3,684; 3,684² = 13,57; 288·(3,684/13,57)^¼ = 207,9 K; 288/√3,684 = 150 K | ✓ | |
| 1659 | ×50: L = 4,0·10¹⁵ W | 6,35·10¹⁵/21,54·13,57 = 4,0·10¹⁵ | ✓ | |
| 1660 | Emissionsgrad 2,4 % bei 24 km, 5 000 K | L/(4πR²σT⁴) = 0,0239 | ✓ | |
| 1664 | Temperaturen 288/440/199/153/108, Wasser 81 K | 288·√(a_GH/a): 439,9 / 199,0 / 153,4 / 107,8 / 81,2 | ✓ | gleiche Albedo angenommen |
| 1665 | Abstände 8,5–10,5 mutual Hill-Radien (×50: 6,6–8,3; heute 1,8–2,3) | Glut–GH 10,50; GH–Düne 8,72; Düne–Frost 8,55; Frost–Ring 9,74; ×(1/100)^⅓: 1,84–2,26; ×50: 6,8–8,3 | ✓ | ×50 untere Grenze 6,8 statt 6,6 (Ringfels-Masse anders) – ≈ |
| 1665 | ×100 hilft doppelt: a ×1,26, mutual R_H nicht | R_H ∝ a·M^-⅓ → 1,26/1,26 = 1 | ✓ | |
| 1666 | SOI schrumpft 26 %, Hill bleibt | 4,642·100^-0,4 = 0,736; 4,642·100^-⅓ = 1,000 | ✓ | |
| 1666 | SOI/Hill 0,8–0,96; GH 32,1/34,8; Ringfels 197/220; Kiesel 2,8/2,9 km | 0,80 (Glut) … 0,96 (Salzlauf); 32,05/34,84; 197,3/219,9; 2,82/2,87 | ✓ | |
| 1666 | Glutstein: SOI 6,0 km, Luft endet bei 2,9 km (statt 5,4) | SOI 6,03 km; top 1200·k = 2 931 m Höhe → 5,62 km vom Zentrum < 6,03; alt 5,4 km Höhe → 8,1 km > SOI | ✓ | |
| 1667 | Kiesel 0,806 r_H, 28,1 km (11 500 Groß), Jahr 24,8 statt 26,4 min | 28 087/34 843 = 0,806; 24,74 min (mit M+m), 24,78 (Code: nur GM_GH); 12 000 Groß: 26,42 min | ✓ | Aber: 12 000 Groß = 29,3 km lag auch schon in der SOI (32,05 km); der Umzug war nur für SOI_K + a ≤ SOI_GH (29,3+2,8 > 32,05) nötig – Begründung im Text verkürzt |
| 1667 | Drehung < 24,8 min ließe ihn steigen; 0,85 r_H = 29,6 km; „~17 500 Jahre gestrippt“ | Richtung stimmt (gleichsinnig, innerhalb Synchronradius 31,9 km → fällt); 0,85·34,8 = 29,6 | ✓ / ? | Zeitskala hängt an k₂/Q, im Plan nicht angegeben – nicht prüfbar |
| 1667 | stabile Bahn bräuchte Drehung < 12 min (Tag 10 min) und 17 km | Umlauf bei 17 km = 11,7 min; Sonnentag bei 12 min siderisch rückläufig: 9,98 min | ≈ / ⚠ | Eine Drehung *schneller* als der Mond lässt ihn **steigen**, also nicht „dauerhaft stabil“ – dauerhaft wäre nur der synchrone Zustand; die Formulierung widerspricht der eigenen Steig-Regel eine Zeile vorher |
| 1668 | v ×4,642: 181 → 840 m/s | √(GM_s/a) = 840,6 | ✓ | |
| 1669 | Sonnendichte 82 500 kg/m³, Innendruck ~0,6 TPa | 82 600; P_c (homogen) = 3GM²/(8πR⁴) = 0,57 TPa | ✓ (Zahlen) | |
| 1669 | „ein entarteter Rest, kein Gestein“ | Entartungsdruck (nichtrel., voll ionisiert, Y_e = 0,5) bei 82,6 g/cm³: **5·10¹⁴ Pa** ≫ 5,7·10¹¹ Pa | **✗** | Eine entartete Kugel dieser Dichte würde sich weit ausdehnen – die Schwere hält sie nicht. Normale Materie erreicht bei 0,6 TPa nur ~15–25 g/cm³ (Eisen im Erdkern 13 g/cm³ bei 0,36 TPa). **82,5 g/cm³ bei 0,6 TPa ist mit keiner Materie möglich.** Entweder als Weltsetzung ausweisen oder R ≈ 56 km nehmen |
| 1669 | 6 600 kg/m³ → R = 56 km | (3M/4πρ)^⅓ = 56,7 km | ✓ | |
| 1671 | 10⁶ Umläufe = 2 160 Jahre | gilt für Ringfels-Umläufe (1 132 min): 2 152 a; Grünhafen-Umläufe wären 113 a | ≈ | „Umläufe“ = des äußersten Planeten – im Text nicht gesagt |
| 1671 | n-Körper-Ergebnisse (e 0,0004–0,025, 10⁴ Umläufe max e 0,031) | Langläufe nicht nachgefahren (Auftrag) | ? | Hinweis: der `WASSER`-Scan in `src/orbit/nbody.test.ts` rechnet mit Dünenkamm 3,35·10¹⁵, Frostkern 1,5·10¹⁵, Ringfels 5,15·10¹⁵ kg – das gebaute System hat 2,15 / 1,03 / 4,09·10¹⁵. Also nicht das gebaute System (schwerer → eher konservativ) |
| 1673 | Gürtel ~400 m/s, Grünhafen 841, Relativ ~440 m/s, v_esc an Kiesels Bahn 168 m/s | 397 / 841 / 168 | ✓ Zahlen, **⚠ Konzept** | Kreisgeschwindigkeiten an *verschiedenen* Radien zu subtrahieren ist keine Begegnungsgeschwindigkeit. Ein Gürtelstück auf Transferbahn (Aphel 2,13 Mio km, Perihel 476 km) kommt mit v_∞ = 1 075 − 841 = **234 m/s** an. Schluss (> 168 m/s) bleibt, aber: ohne Dissipation/dritten Körper ist Einfang bei *jedem* v_∞ > 0 unmöglich – das ist das eigentliche Argument |
| 1678–1683 | Wasserplanet 1,185·10¹⁶ kg, R 11,87 km (Kern 6,35), 1 694 kg/m³, 5,62 m/s², Ozean 5,5 km, ~380 bar | M 1,186·10¹⁶; Kern (GH-Dichte) + 5,93·10¹² m³ Wasser → R 11,867 km; 1 694; g 5,62; Tiefe 5,52 km; Bodendruck ∫ρg(r)dr + 3 bar = **381 bar** | ✓ | Nebenbefund (außerhalb): Code-Kommentar `standard.ts` „floor is 155 bar“ ist falsch (selbst ρ·g_Oberfläche·h gibt 309 bar) |
| 1684 | λ (137 K): Luft 13,0 (Grünhafen 5,8); CO₂ 2,6, N₂ 1,6, H₂O 1,1, NH₃ 1,0 | λ = GMm/(kTR), 220 u: Salzlauf 12,9; Grünhafen bei 137 K **12,0**, bei 288 K 5,7; Gase skaliert ✓ | **⚠** | Der Vergleich „13,0 (Grünhafen 5,8)“ stellt 137 K gegen 288 K. Bei gleicher Temperatur hält Salzlauf seine Luft nur ~7 % besser als Grünhafen, nicht doppelt so gut. Außerdem 220 u hier vs. 210 u bei der Skalenhöhe |
| 1686 | Gas-Mantel unmöglich: λ ≥ 20 verlangt m/R ≥ 1,7·10¹², also R ≤ 7 km | für 200 u bei 137 K: m/R = 20kT/(Gm) = 1,71·10¹²; R ≤ 6,95 km | ✓ Zahl, ⚠ | Gilt für ein 200-u-Gas; ein „Mini-Neptun-Mantel“ wäre H/He (2–4 u), dann m/R ≥ 10¹⁴ – die Aussage stimmt erst recht, die Rechnung nimmt aber das falsche Gas |
| 1688–1692 | T_s = T_eff(1+τ)^¼: τ 20 / 36 / 127 | 19,8 / 36,2 / 128,0 | ✓ | Grau-Modell, Venus mit derselben Formel τ = 101 ✓ |
| 1694 | „τ = 127 ist bei 0,3–1 bar (PFC) erreichbar“ | – | **⚠ (schwer)** | (a) PFC-Banden liegen bei 7–12 µm; ein grauer τ über das ganze Planck-Spektrum von 273 K (5–50 µm) braucht Breitband-Opazität, ein einzelnes Gas lässt Fenster. (b) **Grünhafen hat dieselbe PFC-Luft bei 0,3 bar (`p0` 30 000 Pa) und liegt mit 288 K genau auf T_eq ohne Treibhaus.** Gilt τ ≈ 127 bei 0,3–1 bar, wäre Grünhafen 288·(1+τ)^¼: τ ∝ p → τ ≈ 13 → **~550 K**; τ ∝ p² → ~350 K. Entweder die PFC-Aussage oder Grünhafens 288 K ist falsch – der Plan muss das auflösen |
| 1700 | Luftsäule 53 400 kg/m², 9,45·10¹³ kg, 0,80 % | 53 381; 9,45·10¹³; 0,80 % | ✓ | |
| 1701 | Skalenhöhe 1,94 km bei 275 K (16 % von R); oben 0,70 km | 1 937 m (210 u); 16,3 %; 704 m | ✓ | |
| 1702 | Wolkenoberkante 0,5 bar: 3,5 km = 1,29 R | isotherm, g konstant: H·ln 6 = 3,47 km ✓; mit g(r) (bei 16 % Skalenhöhe nicht vernachlässigbar): **4,9 km = 1,41 R** | ≈ / ⚠ | Abnehmende Temperatur zieht es wieder herunter; g-Abfall sollte man bei H/R = 0,16 aber nicht weglassen |
| 1703 | Roche 3,0 R (35,5 km); synchron 38,4 km bei 28 min | 2,44·(1694/911)^⅓ = 3,0 R (Eis 911 kg/m³) ✓; (GM·T²/4π²)^⅓ = 38,4 km | ✓ | 28 min ist im Code der Sonnentag; siderisch 27,7 min → 38,1 km |
| 1705 | v_esc 365 m/s; λ 6,7 für C₃F₈ auf 15 km, CO₂ 1,6, N₂ 1,0 | v_esc 365,3; λ = 6,7 verlangt T = 178 K bei 15 km; CO₂ 6,7·44/188 = 1,57 ✓ | ✓ | T nicht genannt; zwei verschiedene λ-Sätze (137 K/R und ~178 K/15 km) im selben Abschnitt |
| 1707 | Venus-Faktor 737/232 = 3,18 → 258 K | 3,177; 81·3,18 = 257,5 | ✓ Zahl, ⚠ | Venus hat ~20× so viel Säule (1,05·10⁶ vs. 5,3·10⁴ kg/m²); den Venus-Faktor auf 3 bar zu übertragen ist nur mit stärkerer Opazität begründbar – siehe ⚠ oben |
| 1709 | Energiebegrenzt 0,45–4,5 kg/s; 690–6 900 Atmosphären; Alter 10⁶–10⁷ a | Ṁ = εF·πR³/(GM): mit ε = 1 0,66–6,6 kg/s (0,45 entspricht ε ≈ 0,68); 0,45 kg/s·4,6 Gyr/9,45·10¹³ = 690 ✓; Alter 9,45·10¹³/(0,45…4,5) = **0,7–7·10⁶ a** | ≈ | F_EUV einer optisch dünnen 5 000-K-Linienschale ist unbekannt – ? |
| 1711 | Ringe 3,6–6,2 R (42,7–73,6 km), Lücke 5,2–5,45 R (61,7–64,7), an Perles 2:1, 30 m dick, Umläufe 33–74 min | Code: 42,73/73,59 km; Lücke 61,72–64,69; Perle·2^⅔ = 62,2 km = 5,24 R; Dicke 29,3 m; 32,9 / 74,3 min | ✓ | „wandern langsam nach außen“: Gezeitenmoment auf Ringteilchen ist vernachlässigbar; Ringe breiten sich viskos aus – ⚠ klein |
| 1717 | Perle 3,3 R (39 km), 150 m, 29 min; Muschel 7,0 R, 200 m, 89 min; Schaum 12 R, 260 m, 3,3 h | 39,2 km/3,30 R/149 m/28,9 min; 83,0 km/6,99 R/200 m/89,0 min; 142,0 km/11,96 R/259 m/**199 min = 3,32 h** | ✓ | |
| 1713 | alle drei mit Einflussbereich > eigener Radius; Schaum „eingefangener Eiskörper“ | SOI 592 / 2 096 / 3 924 m ✓ – **aber Dichten aus Code-g: Perle 24 000, Muschel 35 700, Schaum 20 700 kg/m³** | **✗ / ⚠** | Ein „Eiskörper“ mit 20,7 g/cm³ (Muschel dichter als Osmium) ist physikalisch unmöglich. Ursache ist der Code-Check „SOI ≥ Radius“ mit dem Exponenten 0,4. Physikalisch zählt der Hill-Radius: mit Eisdichte 1 000 kg/m³ sind es 286 / 815 / 1 801 m – **alle größer als der Radius**. Die Extremdichte ist also eine reine Code-Grenze (vgl. Gedächtnisregel „keine Code-Grenzen als Regeln“). Gleiches gilt für Hüter/Nuss/Treiber (s. 13.24) |
| 1719 | 51 / 315 W/m²; 7,6 % / 47 % Uran; 0,1 % U = 0,67 W/m² = 7,7× Erde; 10⁵-fach | σT⁴: 50,8 / 315 W/m²; 7,6 % / 47 %; 0,670 W/m²; 7,70×; Erde ~20 ppb → 5·10⁴ | ✓ | Nebenwirkung: 0,67 W/m² sind 27 % der absorbierten Sonne (2,47 W/m² bei A = 0,3) → T_eff 81 → **86 K**. Nicht vernachlässigbar |
| 1719 | ²³⁵U vor 4,6 Mrd a ~25 % | 0,72 % heute → 24,8 % | ✓ | Mit dem Vorschlag 2,5 Mrd a aus 13.28: **5,5 %** – reicht für Oklo weiterhin |
| 1721 | NH₃: λ 1,0 (137 K), 1,5 (90 K) | 220-u-λ·17/220 = 1,0; ×137/90 = 1,52 | ✓ | |
| 1723–1725 | Verluste 21 / 0,12 / 7·10⁻⁵ t/m²/a | Verhältnisse über Clausius-Clapeyron (L_sub 31,2 kJ/mol, Tripelpunkt 195,4 K, 6,06 kPa): 130/110 K = 190 (Plan 175), 110/90 K = 1 960 (Plan 1 714) | ≈ / ? | Verhältnisse passen; Absolutwerte (Diffusionsmodell) nicht prüfbar |
| 1727 | Ozean mit 20 % NH₃ gefriert bei 200 K; 8 % der Planetenmasse N; 10⁵× irdisch | 0,5·0,2·14/17 = 8,2 % ✓; Häufigkeit ~10⁵ ✓ | **⚠** | Liquidus NH₃–H₂O (Standard-Phasendiagramm, aus Literaturwissen): 20 Gew.-% → **~235–240 K**; 200 K braucht ~28–30 %, Eutektikum 176 K bei 32,6 %. Für 200 K wären es ~12 % der Planetenmasse N – die Schlussfolgerung wird *stärker* |
| 1729–1739 | Scan: Δ/R_H 2,9…6,0, Periodenverhältnis 1,58…2,59 | P-Verh. mit Ringfels 3,398·10⁶: 1,57/1,73/1,84/1,96/2,12/2,34/2,59 ✓; Δ/R_H 5,99 Mio: 5,30 (Scan-Masse) / 5,42 (gebaute Masse) | ✓ | max e-Werte: ? (nicht gerechnet) |
| 1741 | 0,037 statt 0,028 = ~30 % mehr | 1,32 | ✓ | |
| 1743 | 10⁴ Umläufe = 1,27·10⁸ Schritte | Wasserplanet 44,1 h → dt = 12,5 s | ✓ (konsistent) | Ergebnisse ? |
| 1746 | c = 300 km/s: 203 200 %; echtes c: 0,20 % | L·4,6 Gyr/(Mc²) = 2 032 bzw. 0,203 % | ✓ | Mit 2,5 Mrd a (13.28): 0,11 % |
| 1748 | 44-Stunden-Jahr | 44,06 h | ✓ | |

**Wichtigste Fehler 13.23**
1. **Treibhaus-Widerspruch (⚠ schwer):** „τ = 127 bei 0,3–1 bar PFC“ würde Grünhafen (0,3 bar derselben Luft, 288 K = Gleichgewicht ohne Treibhaus) auf ~350–550 K heizen. Entweder ist PFC-τ viel kleiner (dann hält die 3-bar-Luft den Ozean nicht ohne weiteres flüssig) oder Grünhafens 288 K stimmen nicht.
2. **Sonnendichte 82,5 g/cm³ „entarteter Rest“ (✗):** bei 0,57 TPa unmöglich; Entartungsdruck dieser Dichte ist ~5·10¹⁴ Pa. Als Setzung ausweisen oder R ≈ 56 km.
3. **Monddichten 20–36 g/cm³ (✗/⚠):** Perle, Muschel, „Eiskörper“ Schaum – erzwungen nur vom Code-Check SOI ≥ Radius; der physikalische Hill-Radius wäre mit Eisdichte schon groß genug.
4. **λ-Vergleich 13,0 vs. 5,8** vermischt 137 K und 288 K – bei gleicher T sind es 12,9 vs. 12,0.
5. **Kiesel-Einfang:** Relativgeschwindigkeit falsch hergeleitet (234 statt 440 m/s); Schluss bleibt.
6. NH₃-Gefrierpunkt (20 % → ~240 K, nicht 200 K); Wolkenoberkante ohne g(r) (3,5 statt ~4,9 km); radiogene Wärme hebt T_eff auf 86 K.

##### 13.24 Außengürtel, Oortsche Wolke, Abschluss (Zeilen 1764–1812)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1769–1776 | Resonanzen 3:2 7 849 / 5:3 8 420 / 7:4 8 699 / 2:1 9 509 / 5:2 11 034 / 3:1 12 460 km; Faktoren 1,31…2,08; Jahre 66,2…132 h | 7 849 / 8 420 / 8 699 / 9 509 / 11 034 / 12 460; 1,310…2,080; 66,2/73,5/77,2/88,2/110,3/132,3 h | ✓ | |
| 1778 | Pluto 1,31, klassisch 1,30–1,60, Twotinos 1,59 | 39,48/30,07 = 1,31; klassisch 42–48 AE = 1,40–1,60; 47,8/30,07 = 1,59 | ≈ | klassisch eher 1,40–1,60 |
| 1780 | m/M 2,35·10⁻³ (Neptun 5,1·10⁻⁵); 3:2 bei 2,9 mutual R_H (Pluto–Neptun ~10) | 2,354·10⁻³; 5,15·10⁻⁵; 2,91; 10,5 | ✓ | Resonanzüberlapp (Wisdom 1,3 µ^{2/7}): chaotisch bis **1,23 a_p = 7,37 Mio km** – passt zu „7,0–7,5 ausgeworfen“ ✓ |
| 1782–1791 | Zonen-Ergebnisse | n-Körper nicht nachgefahren | ? | **⚠:** „jenseits der 2:1 ist alles ruhig“ (Kasten) vs. 3 000 Umläufe „chaotisch bis 10 Mio km“: 10 Mio km = 1,67 a_p liegt weit außerhalb der Überlappzone (1,23) – eher numerisch (fester Schritt, siehe Z. 1812) als physikalisch |
| 1796 | Kartoffelgrenze Fels 8,9 km (Erde 282 km, G ×1000); Eis 3,0 km | R ∝ (G)^-½: 282/√1000 = 8,92 ✓; Eis: Lineweaver & Norman ~200 km → **6,3 km** | ✓ / ? | Quelle für 3,0 km nicht erkennbar. Nebenbei: Frostkern (4,2 km) liegt *über* 3,0, passt nicht zu „liegen darunter“ |
| 1798–1803 | Krümel 0,6 km/9·10¹¹ (0,015 %), Flocke 1,0/3,8·10¹² (0,06 %), Scherbe 1,5/1,4·10¹³ (0,24 %), Scholle 2,0/3,4·10¹³ (0,57 %) | Dichten 995/907/990/1 015 kg/m³ (Eis ✓); 0,015/0,064/0,236/0,574 % | ✓ | |
| 1800 | Flocke „länglich, 4-h-Rotation, Vorbild Haumea“ | kritische Periode √(3π/Gρ) = **6,6 min**; 4 h = 36× langsamer | ⚠ | Haumea dreht mit 1,7× P_krit. Eine 4-h-Drehung erzeugt hier keinerlei Streckung; für Haumea-artig bräuchte es ~11 min. (Unter der Kartoffelgrenze darf er trotzdem länglich sein – dann aber nicht „wie Haumea“) |
| 1805 | Kiesel 1,9·10¹³, Glutstein 7,6·10¹⁴, GH 5,9·10¹⁵; Schwere 0,17–0,56 m/s², Flucht 14–47 m/s; m/M ~10⁻⁶ | 1,89·10¹³; 7,57·10¹⁴; 5,93·10¹⁵; 0,167–0,567; 14,1–47,6; 1,8·10⁻⁷…6,7·10⁻⁶ | ✓ | |
| 1809 | Stern bei 9,5·10¹¹ m ≈ 2·10⁶ GH-Bahnen ≈ 1,6·10⁵ Wasserbahnen | 1,995·10⁶; 1,59·10⁵ | ✓ | |
| 1809 | Hill-Radius gegen gleich schweren Nachbarn 0,69 × Abstand; Wolke bis 0,3–0,7; „weniger als 1,5 Hill-Radien“ | (1/3)^⅓ = 0,693; 1/0,693 = 1,44 | ✓ Zahl, **⚠ Konzept** | Die Hill-Formel gilt nur für m ≪ M. Bei gleichen Massen liegt L1 bei 0,5 d, der Roche-Lobe-Radius (Eggleton, q = 1) bei **0,38 d**; stabile Bahnen reichen nur etwa bis 1/3 davon. 0,7 d gehört schon zum Nachbarn |
| 1809 | äußerste Bahnen 5·10⁴ bis 2·10⁵ Jahre | a = 0,3 d: 52 000 a; 0,7 d: 186 000 a | ✓ | mit realistischer Grenze ≤ 0,38 d: ≤ ~75 000 a |
| 1818 | Hüter 10,4 / Nuss 16,0 / Treiber 25,5 km, 5,5 mutual R_H | 10,40 / 16,00 / 25,50 km; Hüter–Nuss **5,12**, Nuss–Treiber **5,87** | ≈ | „5,5“ ist der Mittelwert |
| 1818 | Dichten der Hirten (Code-g) | Hüter **48 800**, Nuss 40 700, Treiber 19 500 kg/m³ | ⚠ | wie bei den Wasser-Monden: nur vom SOI-Check erzwungen |
| 1818 | Dämmer 120 km = 0,55 r_H, 0,67 r_H = 146,5 km; rückwärts stabil, vorwärts ausgeworfen | 120,0 km / 0,546; 0,666·220 = 146,5 | ✓ | Hamilton & Burns: prograd ~0,5 r_H, retrograd ~0,7 r_H – passt |
| 1818 | Ringe 1,46–3,24 R, Roche 3,37 R | 1,458 / 3,241; 2,44·(2 422/920)^⅓ = 3,37 | ✓ | |
| 1820 | Ringe: 2 000 Umläufe = 103 Erdtage; stärkste Anregung bei 5,3 R ≈ 2:1 mit Perle (62,2 km = 5,24 R) | 2 000·74,3 min = 103,2 d; 62,22 km = 5,24 R | ✓ | Ergebnisse ? |
| 1824 | 900 Umläufe = 13,7 a, 3 000 = 45,5 a | gilt für Umläufe bei 12,5 Mio km (133 h): 13,65 / 45,5 a; für den Wasserplaneten wären es 4,5 / 15,1 a | ≈ | Bezugskörper nennen |

**Wichtigste Fehler 13.24**
1. **Hill-Radius gegen gleich schweren Stern (⚠):** Formel außerhalb ihres Gültigkeitsbereichs; die Wolke endet bei ≲ 0,38 d (eher ~0,15–0,2 d stabil), nicht 0,7 d.
2. **Hirten-Monde mit 20–49 g/cm³:** gleiche Code-Grenze wie oben.
3. „Chaotisch bis 10 Mio km“ widerspricht der Resonanzüberlapp-Abschätzung (7,4 Mio km) – sehr wahrscheinlich Schrittweiten-Artefakt; Kasten und Tabelle widersprechen sich.
4. Flocke: 4-h-Drehung ist bei G×1000 viel zu langsam für eine Haumea-Form.

##### 13.25 Modellgrenze (Zeilen 1814–1852)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1820 | „λ erzwingt ≥ ~90 km Körper“ | Definition steht in 13.10 | ? | außerhalb |
| 1823 | Sonnenmenge 0,20 % in 4,6 Mrd a | 0,203 % | ✓ | |
| 1828 | Wasserplanet λ ≥ 7 | 6,7 (C₃F₈, 15 km) – 12,9 (220 u, R, 137 K) | ≈ | |
| 1846 | Jahreszeit 15 min | 59,3/4 = 14,8 min | ✓ | |
| 1846 | Mittagshöhe springt um bis zu 39° | Sonne wandert 121°/Sonnenlauf; max Δδ = 38,9° | ✓ | |
| 1846 | Polartag/-nacht je knapp 30 min; Hellphase wiederholt sich alle drei Tage | 29,6 min; Jahr = 2,976 Sonnenläufe | ≈ | „alle drei Tage“ driftet um 0,024 Tag/Jahr |
| 1846 | „keine Klimazonen-Jahreszeiten, nur Höhen- und Tageszonung“ | – | ⚠ klein | Breitenzonen gibt es (Jahresmittel der Einstrahlung hängt von der Breite ab, 0.6.65 baut das); gemeint sind fehlende *Jahreszeiten* – sauber formulieren |
| 1848 | Sonne von Grünhafen 5,9° (vorher 13,6°, irdisch 0,5°) | 5,87°; vorher 2·atan(12 211/102 577) = 13,6° | ✓ | |

Keine schweren Fehler in 13.25.

##### 13.26 Der Himmel (Zeilen 1850–1886)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1858 | Sonnenscheibe 13,7 / 5,9 / 2,8 / 1,7 / 0,8 / 0,47° | 13,65 / 5,87 / 2,80 / 1,67 / 0,82 / 0,47° | ✓ | |
| 1860 | 26× bzw. 11× irdisch | 13,65/0,53 = 25,8; 11,1 | ✓ | |
| 1864–1867 | Planetenscheiben und Abstände von GH | Glut 1,132/0,453° (272–680 km); Düne 1,073/0,380° (521–1 474); Frost 0,396/0,221° (1 202–2 154); Ring 0,289/0,218° (2 925–3 877); Salz 0,247/0,210° (5 514–6 466) | ✓ | |
| 1869 | 13–68 Bogenminuten | 12,6–68′ | ✓ | |
| 1869 | Dünenkamm in Opposition 4–7× Vollmond (A 0,3–0,5); Ringfels 2–4 % (45–75× Venus); Salzlauf 0,6–1 % (10–17× Venus) | 4,0–6,7×; 2,5–4,2 % (44–73×); 0,59–0,98 % (10–17×) | ✓ | Vollmond mit geometrischer Albedo 0,12; Venus −4,6 mag |
| 1871 | Glutstein Phasen, 1,13° neu / 0,45° voll | s. o. | ✓ | |
| 1873 | Kiesel von GH-Mitte 5,5°, vom mondnächsten Punkt 7,1°, Sonne 5,9° | 5,48° / 7,07° / 5,87° | ✓ | |
| 1876 | Kernschatten 450 m breit | 2·(R_K − d·tan α_☉) = 457 m | ✓ | |
| 1876 | ~143 m/s, Totalität ~3,1 s | v_K 118,9 + (a−R)·ω_☉ 38,4 − Boden 22,2 = **135 m/s** (am Äquator) → **3,4 s** | ≈ | 6 % zu schnell; abseits des Äquators langsamer abzuziehender Boden → ~137–140 m/s |
| 1877 | alle 17,5 min ein Durchgang | 1/(1/24,74 + 1/59,28) = 17,46 min | ✓ | Da Kiesel exakt in der Ekliptik läuft (i = π), ist *jede* Konjunktion eine Finsternis ✓; Laplace-Radius 8,3 km ≪ 28 km → Kiesels Bahnebene bleibt nahe der Ekliptik ✓ |
| 1881 | 18 Brocken, 40–380 m auf 2,1 Mio km, höchstens 1–2′, „einzeln unsichtbar“ | Code: 18 Körper, 41–380 m, a 2,07–2,19 Mio km; Knolle in Opposition 1,6′ | ✓ Größe, **✗ Sichtbarkeit** | Helligkeit (Fluss = S_Gürtel·p·(R/Δ)², S_Gürtel = 117 W/m², Δ = 1,6 Mio km): Knolle bei p = 0,05 **−2,7 mag**, p = 0,1 −3,5 mag – heller als Jupiter. Selbst ein 41-m-Brocken: ~+2 mag. **Die Brocken sind mit bloßem Auge deutlich sichtbare Punkte**, nicht unsichtbar. Die Folgerung „das helle Band ist Staub“ ist nicht nötig/falsch begründet |
| 1883 | nächster Stern +4,2 mag | −26,74 − 2,5·log(5,6·10⁻¹⁰/1 361) = +4,22 | ✓ | |
| 1883 | Licht 37 Tage (c = 300 km/s) / 53 min | 36,7 d / 52,8 min | ✓ | |
| 1883 | heller als +6 mag rund ein Dutzend Sterne | Grenzabstand 2,15·10¹² m, n = 5,8·10¹² /pc³ → **8** sonnengleiche | ≈ | |

**Wichtigste Fehler 13.26**
1. **Gürtelbrocken „unsichtbar“ (✗):** die großen sind −2,7 bis −3,5 mag, alle 18 sind mit bloßem Auge sichtbar. Das kippt den Abschnitt „Der Gürtel ist Staub“ und Punkt (4) für das Spiel.
2. Kiesel-Schatten etwas langsamer (≈135 m/s, 3,4 s) – klein.

##### 13.27 Die Zeit (Zeilen 1888–1928)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1891 | Drehung 30 min, Jahr 59,3, Kiesel 24,8 | 30,000 (Code exakt); 59,28 (mit M+m) / 59,31 (Code, nur GM_☉); 24,74 / 24,78 | ✓ | |
| 1897 | Sonnenlauf 19,93 min | 19,92 | ✓ | |
| 1899/1902 | Kiesellauf 143 min = 7,18 Sonnenläufe; 2,5°/min | physikalisch 1/(1/24,74 − 1/30) = **141,2 min = 7,09**; Code 142,5 min = 7,15; 2,55°/min | ≈ | Schwebung verstärkt Rundung: 24,8 statt 24,74 ändert das Ergebnis um 1,3 % |
| 1900 | Sonnenatmung 4 Erdjahre = 35 453 Umläufe = 105 489 Sonnenläufe = 14 702 Kieselläufe | Code: 35 469 / 105 597 / 14 760; physikalisch 35 490 / 105 618 / 14 895 | ≈ | Fünfstellige Zahlen sind Scheinpräzision |
| 1903–1909 | Umlauf 2,98 Tage; Kiesel 1,24; Eklipse 17,5 min/0,88; Konj. Glut 23,0/1,15; Salz 60,7/3,0; Ring 62,6/3,1; Frost 69,9/3,5; Düne 88,5/4,4 | 2,98; 1,24; 17,46/0,88; 23,1/1,16; 60,6/3,04; 62,6/3,14; 69,8/3,51; 88,4/4,44 | ✓ | |
| 1911 | „1/S = 1/P_GH − 1/P_Planet → P_GH = 2,98 Tage“ | ✓ | ✓ | |
| 1917 | 1 Erdjahr = 8 863 lokale Jahre; 80 a = 709 000 Jahre = 294 000 Wochen; 1 000 Jahre = 41 Tage | 8 867–8 872; 709 400–709 800; **295 000–298 000**; 41,2 d | ≈ | Wochen wegen Kiesellauf |
| 1920 | 10 Mio Jahre = 1 130 irdische Jahre | 1 127–1 128 | ✓ | |
| 1920 | „ein Baum, der bei uns 50 Jahre braucht, ist hier nach 250 000 Jahren ausgewachsen“ | 250 000 lokale Jahre = **28,2 Erdjahre**; 50 Erdjahre = 443 000 lokale | ⚠ | Satz suggeriert Gleichheit; 13.29 sagt 28 Erdjahre. Entweder „wächst fast doppelt so schnell“ dazuschreiben oder 443 000 |
| 1921 | Eklipse vs. Sonnenlauf schlagen alle 144 min gleich („praktisch die Woche“) | 1/(1/17,46 − 1/19,92) = 141,2 min | ✓ | Nicht „praktisch“, sondern **identisch** mit dem Kiesellauf: 1/E − 1/S = 1/P_K − 1/P_Drehung |
| 1922 | Präzession ~145 lokale Jahre (6 Erdtage) als einziger langer Zyklus; „keine Neigungs- oder Exzentrizitäts-Zyklen“ | Präzession ✓ (s. 13.28); **Laplace-Lagrange für die 6 Planeten (Code-Massen/-Bahnen): Exzentrizitäts-Moden 107, 243, 508, 773, 932, 7 389 Erdtage; Neigungs-Moden 100, 216, 510, 844, 5 040 Erdtage** | **✗** | Es gibt säkulare e- und i-Zyklen von 3 Monaten bis 20 Erdjahren – *länger* als die Präzession. Die eigene n-Körper-Rechnung (13.23: e schwingt 0,0004–0,025) zeigt sie. Durch die Bahnneigungen der anderen Planeten (1,5–3,5°) wackelt Grünhafens Bahnebene → Schiefe-Schwankung von einigen Grad |

**Wichtigste Fehler 13.27**
1. **„Präzession ist der einzige lange Zyklus“ (✗):** Säkulare Zyklen von e (bis 0,025 → ±5 % Einstrahlung) und Bahnneigung (→ Achsneigung) mit 100 Tagen bis ~20 Jahren existieren und sind die eigentlichen Milanković-Analoga; der „Sonnenatmung“-Abschnitt (13.29) hat damit Konkurrenz.
2. Baum-Satz: 250 000 lokale Jahre sind 28, nicht 50 Erdjahre.
3. Kiesellauf 141–142,5 statt 143 min (Folgezahlen 7,18, 294 000, 14 702 leicht daneben).

##### 13.28 Korrekturen (Zeilen 1930–1966)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1936–1938 | dψ/dt ≈ 1,5(n²/ω)·H·cos θ; f = 1,25Ω²R³/GM = 9,9·10⁻³; ≈ 6 Erdtage ≈ 430 Sonnenläufe ≈ 145 Jahre | f = 9,86·10⁻³; H = f (homogen, J₂ = 3,94·10⁻³, C = 0,4MR²) ✓; P = 8 574 min = 5,95 d = 144,6 Jahre = 430 Sonnenläufe | ✓ | Rückläufige Drehung → Schiefe 157,5°, cos < 0: Richtung kehrt sich um, Betrag gleich |
| 1938 | Kiesel zieht 55× schwächer | (GM_☉/a³)/(GM_K/a_K³) = 54,7 | ✓ | |
| 1940 | differenziert ~¼ langsamer | H ≈ 0,95 m vs. 1,25 m → 0,76 | ✓ | |
| 1940 | „Keine Achsneigungs-Schwankung: die entsteht auf der Erde nur, weil der Mond nicht in der Äquatorebene läuft“ | – | **✗** | Die 41-ka-Schiefe-Schwankung der Erde kommt von der **Präzession der Erdbahnebene durch die Planeten** (säkulare Neigungs-Moden), nicht von der Mondbahnneigung (die macht die 18,6-a-Nutation). Hier haben Glutstein/Dünenkamm/Frostkern/Salzlauf 1,5–3,5° Neigung → Neigungsmoden 100–5 040 Erdtage (s. 13.27) → Achsneigung schwankt |
| 1940 | „Keine Exzentrizitäts-Zyklen: die Bahnen sind Kreise“ | n-Körper 13.23: e 0,0004–0,025 | **✗** | Kreise nur im Kepler-Modell des Spiels; physikalisch schwingt e mit 107–7 389 Erdtagen |
| 1946 | Dünenkamm verdeckt Frostkern alle ≈ 23 h, Rhythmus 16,5/16,5/39 h; Konjunktionen alle 5,5 h | eigene Simulation mit Code-Bahnelementen (5-s-Schritt, 40 Tage): Konjunktionen 5,54 h ✓; Bedeckungen 31 in 40 d = **~31 h im Mittel**, Abstände 39,1/16,5/16,5/38,7/16,9/**72**/22,2/33/… | ≈ | Muster 16,5/16,5/39 vorhanden, aber mit Lücken bis 72 h; „≈ 23 h“ ist zu häufig |
| 1947 | kleinster Winkel 0,09° | 0,023° (10 d) / 0,019° (40 d) | ✓ | |
| 1948 | Glutstein vor der Sonne, kleinster Winkel 0,05° | 0,050° ✓ – **aber bei der oberen Konjunktion (hinter der Sonne)**; vor der Sonne min. 0,23° in 3 d | ⚠ | Wichtiger: bei der unteren Konjunktion ist Glutsteins maximale scheinbare Breite atan(a_G·sin 3,5°/272 km) = 2,62° < Sonnenradius 2,94° → **jede untere Konjunktion ist ein Transit**, also **alle 23,1 min** (Simulation: 186 von 187 in 3 Tagen). Ein Uhrwerk, das der Plan übersieht |
| 1953 | Salzlauf 0,21–0,25° = 40 % des Mondes, 10–17× Venus | 40–48 %; s. 13.26 | ✓ | |
| 1953 | Gürtel τ ~10⁻⁴ | – | ? | |
| 1955 | 1 rad in 367 Erdtagen ≈ 26 500 lokale Tage | 366,5 d; 26 500 | ✓ | |
| 1961 | 2–3 Mrd a → ~2·10¹³ Umläufe; Sonnenverlust halbiert | 2,5 Gyr·8 867 = 2,2·10¹³ | ✓ | Folge für 13.23: ²³⁵U-Anteil dann 5,5 %, nicht 25 % |
| 1963 | 0,72 W/m² bei 6 350 m: „dünne Kruste, aktive Konvektion, neue Vulkane“ | Leitungslösung mit gleichmäßiger Heizung: H = 3q/R = 3,4·10⁻⁴ W/m³, ΔT_Zentrum = HR²/6k = **760 K (k = 3) bis 1 140 K (k = 2)**; Leitungszeit R²/κ ≈ 1,3 Mio a; Zentraldruck nur 1,7 kbar | **⚠** | Ein 6-km-Körper kann 0,72 W/m² **rein durch Wärmeleitung** abführen, mit einem Zentrum bei ~1 050–1 430 K – an oder unter dem Solidus. Die „Lithosphäre“ (k·1 000 K/q ≈ 3–4 km) ist mehr als die halbe Planetenradius-Länge, nicht „dünn“. Konvektion/Vulkanismus folgt nicht zwingend; braucht niedrigere Leitfähigkeit, mehr Wärme oder Gezeitenheizung |

**Wichtigste Fehler 13.28**
1. **Schiefe-Schwankung falsch erklärt und Exzentrizitäts-Zyklen geleugnet (✗):** beide existieren (Perioden 100 d–20 a).
2. **Grünhafens „aktive Konvektion“ (⚠):** bei R = 6,35 km reicht Wärmeleitung; der Schluss „junge Oberfläche“ hängt an einer ungeprüften Annahme.
3. **Glutstein-Transit:** nicht ein seltenes Ereignis, sondern jede untere Konjunktion (alle 23 min); die 0,05° gehören zur Bedeckung hinter der Sonne.

##### 13.29 Sternennachbarschaft, Kalender, Sonnenzyklus (Zeilen 1968–1988)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1972–1977 | Dichten 4,6·10¹⁶ / 4,6·10¹³ / 5,8·10¹² / 4,6·10¹⁰ pc⁻³; Begegnungen 4 686 / 4,7 / 0,6 / 0,0; Flug 6/0,8, 61/8, 121/16, 610/80 a | n = (0,554/d)³ (Poisson-Nächstnachbar): 4,63·10¹⁶ / 4,63·10¹³ / 5,79·10¹² / 4,63·10¹⁰; 4 690 / 4,69 / 0,59 / 0,005; 6,0/0,8, 60/8, 121/16, 603/79 a | ✓ | |
| 1972 | r = 2·10⁷ m (dreifache Salzlaufbahn) = „System wird umgerührt“ | Impuls-Näherung, v = 30 km/s: Gezeiten-Δv an Salzlauf (a = 6·10⁶) bei b = 2·10⁷: 2GM·a/(b²v) = **0,34 m/s** vs. v_Bahn 237 m/s → δe ≈ 0,003 | **⚠** | Bei v_* = 126 × v_Bahn sind Begegnungen schnell und schwach; δe ≈ 0,1 erst bei b ≈ 2,4·10⁶ m (innerhalb der Salzlaufbahn). Der „Umrühr-Radius“ ist ~10× zu groß angesetzt, die Raten für echtes Umrühren sind ~(1/8)² ≈ 60× kleiner. Die Empfehlung (2·10⁶ Bahnen) bleibt richtig – sie ist sogar sehr großzügig; auch 10⁶ Bahnen wären noch ungestört |
| 1974 | Kiesel durch Sternbegegnung 1 : 40 000 | 0,59/2,5·10⁹·10⁵ = 2,4·10⁻⁵ = 1 : 42 000 | ✓ | |
| 1978 | 9,4′ je Erdtag bei 10¹² m; ⅓ Monddurchmesser; 0,13′ je Sonnenlauf; 1 rad in 367 d; 80 rad je Leben | bei 10¹² m: **8,9′**, bei 9,5·10¹¹ m: 9,4′; 0,30; 0,130′; 366,5 d; 79,7 rad | ≈ | Zahl gehört zu 9,5·10¹¹, nicht 10¹² |
| 1984 | „Baum“ 28 Erdjahre = 250 000 lokale; Leben 80 = 709 000 | 28,2; 709 400–709 800 | ✓ | |
| 1986 | „zehntausend Tage = viereinhalb irdische Monate“ | 10 000·19,92 min = 138 d = 4,54 Monate | ✓ | |
| 1988 | 4 Erdjahre = 35 453 Umläufe, 20 je Leben; ±einige % → 285–291 K | 35 469 (Code); 80/4 = 20; T ∝ L^¼: ±4 % → ±2,9 K | ✓ / ≈ | |
| 1988 | „der einzige lange Zyklus, den die Bewohner benutzen könnten“ | säkulare e-/i-Zyklen 100 d–20 a (s. 13.27) | ⚠ | Es gibt astronomische Zyklen in derselben Größenordnung (Exzentrizität 0,025 ≈ ±5 % Einstrahlung, d. h. stärker als „einige Prozent“) |

**Wichtigste Fehler 13.29**
1. **Begegnungskriterium (⚠):** r = 3× Salzlaufbahn „rührt nicht um“ – bei 30 km/s sind Begegnungen viel schwächer; Schluss bleibt, Begründung falsch.
2. „Einziger langer Zyklus“: säkulare Zyklen existieren (s. 13.27/13.28).

##### Gesamt – nach Schwere
1. **13.23 Treibhaus:** PFC-τ ≈ 127 bei 0,3–1 bar widerspricht Grünhafens 288 K (= Gleichgewicht ohne Treibhaus bei derselben 0,3-bar-PFC-Luft); konsistent wären ~350–550 K.
2. **13.26 Gürtelbrocken sind sichtbar** (Knolle −2,7 bis −3,5 mag), „Gürtel ist Staub, die Brocken unsichtbar“ ist falsch.
3. **13.27/13.28 säkulare Zyklen** (e, i, damit Achsneigung) mit 100 d–20 a existieren; die Erdbegründung für die Schiefe-Schwankung ist falsch; „Bahnen sind Kreise“ widerspricht dem eigenen n-Körper.
4. **13.23 Sonne 82,5 g/cm³ als „entarteter Rest“** ist physikalisch unmöglich (Entartungsdruck 5·10¹⁴ ≫ 5,7·10¹¹ Pa).
5. **Monde mit 20–49 g/cm³** (Perle, Muschel, Schaum „Eiskörper“, Hüter, Nuss, Treiber) – reine Code-Grenze (SOI-Check); mit Hill-Radius genügt Eisdichte.
6. **13.28 Grünhafen-Konvektion:** 0,72 W/m² lässt sich bei R = 6,35 km per Leitung abführen (ΔT_Zentrum 760–1 140 K).
7. **13.24 Hill-Radius gegen gleich schweren Stern** außerhalb der Gültigkeit; Wolke ≲ 0,38 d.
8. **13.29 Umrühr-Kriterium** ~10× zu groß angesetzt (Schluss bleibt).
9. **13.28 Glutstein transitiert bei jeder unteren Konjunktion** (alle 23 min); die 0,05° sind die Bedeckung hinter der Sonne.
10. Kleinere: λ-Vergleich 137 K vs. 288 K; Kiesel-Einfanggeschwindigkeit 234 statt 440 m/s; NH₃ 20 % gefriert bei ~240 K; Baum-Satz 28 statt 50 Erdjahre; Kiesellauf 141–142,5 statt 143 min; Flocke-Rotation; Code-Kommentar „155 bar“ (richtig 381).


#### O.6 Prüfung plan.md Zeilen 1989–2203 und 2376–Ende (13.30–13.36)

Gerechnet mit python3 (Skripte: `pruefung/o6/*.py`) und Geländemessungen über den echten Code (`buildBody`, Kopernikus, 30 000 Richtungen; `pruefung/o6/relief.test.ts`, `extra.test.ts`, `check.test.ts`). Eingangswerte: k = 6350/2600 = 2,4423; G' = 1000·G; Grünhafen R = 6 350 m, g = 9,81; Sonne R = 24 423 m, g = 564; Bahnradien aus `standard.ts` (×100^(1/3)×k). Projektdateien wurden nicht verändert.

---

##### 13.30 Prüfung: alle Weltbau-Zahlen nachgerechnet (Zeilen 1989–2019)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 1997 | Grünhafen 5,93·10¹⁵ kg, 5 526 kg/m³, 250/353 m/s | 5,927·10¹⁵ kg; 5 526; v_circ 249,6; v_esc 353,0 | ✓ | |
| 1998 | Umläufe 16,6 / 59,3 / 179,9 / 392,4 / 1 132,3 min | 16,64 / 59,31 / 179,89 / 392,36 / 1 132,33 | ✓ | |
| 1999 | H = 1 099 m, λ = 5,8 / 12,1 | mit 222 u: H = 1 099,5 m, λ = 5,78 / 12,14 (mit den 220 u des Codes: 1 110 m, 5,72 / 12,03) | ✓ | |
| 1999 | Adiabate 65,5 K/km | g/c_p mit c_p = 4k/m = 150 J/(kg K) → 65,5 K/km (222 u) | ⚠ | Rechnung stimmt, das Modell nicht. **(a)** c_p = 4k/m ist ein starres, nichtlineares Molekül ohne Schwingungen. Echte C₃F₈/C₄F₁₀ haben molar c_p ≈ 150–190 J/(mol K) ≈ 0,8 kJ/(kg K), also eine Adiabate von **≈ 12 K/km**. **(b)** Der Code ist in sich widersprüchlich: `sound.ts` nimmt γ = 1,23, aber zu c_p = 4k gehört γ = 4/3. Zu γ = 1,23 gehört c_p = γ/(γ−1)·k = 5,35 k (also 49 K/km). Für ein ideales Gas gilt immer c_p − c_v = k. Ein echtes PFC hat γ ≈ 1,04–1,06. Folgen für 13.35 siehe unten. |
| 1999 | Luftsäule 3 058 kg/m² | p₀/g = 30 000/9,81 = 3 058 | ✓ | |
| 1999 | CO₂ 0,1–0,3 kPa ≈ 3 000–10 000 ppm | 0,1/30 = 3 333 ppm; 0,3/30 = 10 000 ppm | ✓ | Arithmetik stimmt. Das Weltblatt und 13.32 nennen 1 112 ppm (= 33 Pa); dieser Widerspruch ist im Anhang. |
| 1999 | Wind 4,4 m/s | Formel aus `sheet.test.ts`: 4,43 m/s | ✓ | nur die Arithmetik geprüft |
| 1999 | Schall 116 m/s (220 u) | √(1,23·k·288/220 u) = 115,7 m/s | ✓ | mit realem γ ≈ 1,05: **107 m/s**; mit dem zu c_p = 4k passenden γ = 4/3: 120,5 m/s (siehe Adiabate) |
| 2000 | L = 6,35·10¹⁵ W; Bedarf 9,2·10³² J | S = 2 229,2 W/m², L = 6,350·10¹⁵ W; L·4,6 Mrd a = 9,22·10³² J | ✓ | |
| 2000 | Sonne v_esc 5 249 m/s, ρ 82 605 kg/m³ | 5 248,7; 82 605 | ✓ | |
| 2000 | Schale 2,39 % Emissionsgrad | ? | ? | 5 000 K ist eine Annahme aus 13.20; die Formel im Weltblatt stimmt |
| 2001 | Δ/R_H 5,4–10,5; P-Verhältnisse 2,18–3,56; m/M ≤ 2,4·10⁻³ | 5,42 (Ringfels–Salzlauf) … 10,50; 2,18 … 3,56; max. 2,35·10⁻³ (Salzlauf) | ✓ | |
| 2002 | Sonnenlauf 19,93 min, Umlauf 2,98 Sonnenläufe | 1/(1/30 + 1/59,31) = 19,92 min; 59,31/19,92 = 2,98 | ✓ | |
| 2002 | Kiesellauf 7,18 | Kiesel T = 24,78 min (a = 28,09 km), synodisch zum Boden 142,4 min = 7,15 Sonnenläufe | ≈ | Der Code-Kommentar in `standard.ts` nennt 26,4 min, das ist veraltet. |
| 2002 | Präzession ≈ 145 Umläufe, f = 9,9·10⁻³ | – | ? | Die Eingangsgrößen (J₂, C/MR²) stehen nicht in diesem Abschnitt. |
| 2003 | Sonnenscheiben 13,7° / 5,9° / 0,47° | Glutstein 13,65°, Grünhafen 5,87°, Salzlauf 0,467° | ✓ | |
| 2003 | Kernschatten ~450 m; Totalität 3,1 s, Schatten 143 m/s | Durchmesser 2·(1 343 − 21 737·0,0513) = 457 m; Schatten zentral am Äquator 135 m/s → 3,4 s | ≈ | Die Neigung der Achse ändert das etwas, Größenordnung stimmt. |
| 2003 | nächster Stern +4,2 mag bei 9,5·10¹¹ m | gleiche Leuchtkraft: F = 5,6·10⁻¹⁰ W/m² → +4,27 mag | ✓ | |
| 2004 | Roche 3,0 R (35,8 km), synchron 38,4 km | ρ(Salzlauf) = 1 693; flüssiges Roche mit Eis (≈ 910) = 3,0 R = 35,6 km; Sterntag 27,71 min → 38,1 km | ≈ | |
| 2005 | n-Körper/Weltblatt grün | `vitest.txt`: 47/47 Dateien, 269/269 Tests grün | ✓ | |
| 2011 | **Flut 25,6 m** („Sonne dominiert 55 : 1“, „13,6 Hill-Radien“) | ζ = (M☉/M)(R/d)³R·P₂ = 850,5·2,37·10⁻⁶·6 350 = **12,8 m**. Weil P₂ von −½ bis +1 läuft, ist der **Hub 1,5 × 12,8 = 19,2 m**, nicht 2 × 12,8 = 25,6. Kiesel: 0,234 m → 54,7 : 1 ✓. d/r_H = 476,1/34,8 = 13,7 ✓ | ✗ | Richtig: **Hub ≈ 19 m** (Hochwasser +12,8 m, Niedrigwasser −6,4 m), nicht ±13 m. Die Selbstanziehung der Wasserlast (Faktor 1/(1 − 3ρ_w/5ρ̄) = 1,12) gibt ≈ 21,5 m. Dazu kommt die Resonanz (siehe 13.31). Wenn das Innere wirklich flüssig ist (13.33: „Kern … flüssig“), läuft eine Körpergezeit mit (h₂ → 5/2), und der Hub relativ zum Boden wird deutlich **kleiner**. Bei elastischem Gestein ist h₂ ≈ 0,003 und vernachlässigbar. |
| 2012 | Bildungswärme 4,2·10²⁵ J (208 a), Metall-H 2,4·10²⁶ J (1 207 a) | 0,6GM²/R = 4,17·10²⁵ J → 208 a ✓; 2,4·10²⁶/L = 1 198 a ✓ | ✓/? | Die Energie je kg für Metall-H (4,8·10⁷ J/kg) ist nicht belegt. |
| 2012 | 9 Sonnenmassen Uran | Zerfallskette U-238 (51,7 MeV/Atom = 2,1·10¹³ J/kg) → 8,7 M☉ | ✓ | |
| 2012 | **2,3 Sonnenmassen Fusion** | 9,2·10³²/6,4·10¹⁴ J/kg = 1,44·10¹⁸ kg = **0,29 M☉** (echtes c) | ✗ | Zeile 679 des Plans sagt selbst 0,29. 2,3 M☉ entspräche 7,9·10¹³ J/kg, wofür es keine Grundlage gibt. **Richtig ist 0,29 M☉** (mit c = 300 km/s ≈ 3·10⁵ M☉). |
| 2012 | Vernichtung 2 030 M☉ | 9,2·10³²/(3·10⁵)² = 1,02·10²² kg = 2 030 M☉ | ✓ | |
| 2013 | Ringfels 4,09·10¹⁵ kg, 2 422 kg/m³ | 4,09·10¹⁵; 2 423 | ✓ | |
| 2014 | Kiesel-Drift 0,037 m/a bei 28,1 km (0,020 bei 29,3 km); Roche (22,3 km) in ~6·10⁴ a | Roche, flüssig: 2,44·R·(5 526/1 862)^⅓ = 22,3 km ✓. Gezeitenmigration geht mit ȧ ∝ a^(−11/2): aus 0,020 bei 29,3 km folgt **0,025** bei 28,1 km, nicht 0,037. Mit ȧ = 0,037 · (a/28,1)^(−11/2) integriert: Fall bis 22,3 km in **≈ 9·10⁴ a** (linear 1,6·10⁵ a) | ⚠ | Die beiden Drift-Werte passen nicht zu derselben Gezeitenformel. Die Fallzeit ist mit 0,037 m/a eher 9·10⁴ a als 6·10⁴ a. k₂/Q steht nicht hier, deshalb keine absolute Prüfung. |
| 2015 | Sonnenanteil 0,20 % und 203 200 % | Summe der Planetenmassen/Sonne = 0,51 % | ? | Was „Sonnenanteil“ genau ist, steht hier nicht. Als Massenanteil der Planeten passt 0,20 % nicht. |
| 2016 | Hill-Abstände 8,5–10,5 | ohne Salzlauf: 8,55 … 10,50 | ✓ | |

**Wichtigste Fehler 13.30**
1. **Die Flut: Hub 19 m (+12,8/−6,4), nicht 25,6 m bzw. ±13 m.** Faktor 2 statt 1,5 aus P₂. Das zieht sich durch 13.31 (Watt, Mühle, Hafen).
2. **Fusion 0,29 M☉, nicht 2,3 M☉.**
3. **Die Adiabate (c_p = 4k/m) und γ = 1,23 widersprechen sich, und beide sind weit weg von echten Perfluorkarbonen** (c_p ≈ 0,8 kJ/(kg K), γ ≈ 1,05). Die Prüfung hat nur die Arithmetik bestätigt, nicht die Physik.
4. Kiesels Drift: 0,037 m/a und 0,020 m/a passen nicht zur a^(−11/2)-Skalierung; Fallzeit eher 9·10⁴ a.

---

##### 13.31 Die See: ein einziger Riffgürtel (Zeilen 2021–2068)

Gemessen mit dem echten Gelände (30 000 Richtungen, Kopernikus):

| Variante | Meer | min/max | Spanne | 1 % tiefer | Landeplatz | **mittl. Tiefe** | Meer flacher als 6,4 / 13 m | Wasservolumen über −6,4 / −13 m |
|---|---|---|---|---|---|---|---|---|
| landBias 0,12, peaks 75 | 22,0 % | −201/614 | 815 | 181 | 126,2 | **64,7 m** | 5,6 / 11,7 % | 9,6 / 18,9 % |
| landBias −0,08, peaks 75 | 42,0 % | −260/555 | 815 | 230 | 135,3 | **85,7 m** | 4,9 / 9,4 % | 7,3 / 14,4 % |
| heutige Daten (−0,08, peaks 150, shield 0,9) | **40,2 %** | −260/737 | 997 | 230 | 135,3 | 86,9 m | 4,6 / 9,0 % | 7,2 / 14,3 % |

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2028–29 | 22 % / 42 %; −201…626 / −260…568; tiefste 201/260; 1 % tiefer 179/227 | 22,0/42,0 %; −201…614 / −260…555; 181/230 | ≈ | Die Maxima liegen je nach Stichprobe 10–15 m daneben. |
| 2031 | euphotische Zone 100–150 m, mit 1,64× Licht 110–165 m (+~15 m) | S/1361 = 1,638; Δz = ln 1,64/K_d = 10,7 … 16,1 m | ✓ | Rechnung stimmt. **Konzept ⚠:** „klares Wasser“ (K_d 0,03–0,05 /m) ist bei 19–26 m Hub alle 10 min und 4 m/s Strömung unplausibel. Makrotidale Flachmeere (Fundy, Severn) sind trüb, K_d ~ 0,2–1 /m, euphotisch nur ~5–20 m. Dann ist der größte Teil der See (mittlere Tiefe 86 m) **dunkel**, und die Folgerung „kein dunkles Wasser“ kippt. |
| 2036 | „mittlere Meerestiefe ~45 m“ | gemessen **86 m** (bei 22 % Meer: 65 m) | ✗ | |
| 2036 | „Flut ist ein Drittel bis die Hälfte des Wassers“, „alles flacher als 13 m fällt trocken“ | Niedrigwasser ist −6,4 m (nicht −13). Trocken fallen **4,6–4,9 % der Meeresfläche**; über −6,4 m liegen **7 %** des Wasservolumens, selbst über −13 m nur 14 % | ✗ | Richtig: rund **ein Zwanzigstel der Meeresfläche** fällt trocken. Dazu kommen ≈ 4 % der Planetenoberfläche als Land zwischen 0 und +12,8 m, das bei Hochwasser überflutet wird. Ein Wattgürtel bleibt, nur schmaler. |
| 2036 | Hochwasser alle 9,96 min | Sonnenlauf/2 = 9,96 min | ✓ | |
| 2036 | Flutwelle 21 m/s bei 45 m, Antrieb 33 m/s | √(9,81·45) = 21,0; 2πR/19,92 min = 33,4 m/s | ✓ (Arithmetik) / ⚠ | Bei 45 m Tiefe gäbe Airys Kanaltheorie |1/(1−(33,4/21)²)| = 0,66, also **kleiner** und invertiert. Mit der **gemessenen** Tiefe 86 m ist c = 29 m/s, und der Verstärkungsfaktor wird ≈ 3. Resonanztiefe v²/g = **114 m**, und die liegt mitten im Tiefenbereich. Der Satz „kann größer sein“ stimmt also, aber aus dem entgegengesetzten Grund, und zwar dramatisch (Hub bis mehrfach 19 m möglich). |
| 2040 | 4 m/s Strömung | u ≈ ζ·c/h = 12,8·29/86 = 4,3 m/s | ✓ | |
| 2051 | Gezeitenmühle, „26 m Fallhöhe“ | Leistung je m² Becken ρgH²/T: bei 19,2 m **3,0 kW/m²**, bei 25,6 m 5,4 kW/m² | ≈ | Die Aussage „stärkste Quelle“ bleibt; nur die Zahl 26 m ist zu ersetzen (19 m). |
| 2052 | „Salz in Minuten statt Wochen“ | Verdunstung höchstens ~1 kW/m²/2,45 MJ/kg ≈ 0,4 g/(m² s) ≈ **0,25 mm je 10 min** | ⚠ | Ein Becken, das alle 10 min neu geflutet wird, löst sein Salz jedes Mal wieder auf. Salz geht nur oberhalb der Hochwasserlinie (gepumpt/gemauert), und dann in Stunden bis Tagen. |
| 2057 | Salzlauf: Kern 5,5 km unter der Oberfläche; halb Gestein, halb Wasser | R = 11 870 m, Kern 6 350 m → 5 520 m Wasser; Kern 5,93·10¹⁵ kg + Wasserschale 5,93·10¹⁵ kg = 2× Grünhafen | ✓ | |
| 2057 | **Meeresboden 5 495 m tief, 155 bar am Grund** | ∫ρg(r)dr mit g von 5,62 (Oberfläche) bis 9,82 m/s² (Kern) plus 3 bar Luft = **≈ 380 bar**. Schon naiv mit 5,62 m/s²: 312 bar | ✗ | 155 bar ist ungefähr die Hälfte von ρ·g_Oberfl.·h (309 bar). **Richtig: ≈ 380 bar.** |
| 2059 | landBias −0,08 in den Daten → 42 % Meer | mit `shield` 0,9 sind es **40,2 %** (ohne Schild 42,0 %); `checkSystem` meldet 41,2 % | ≈ | Der Schild hat 2 Prozentpunkte Meer in Land verwandelt. |
| 2065–66 | Landeplatz 126/135 m, tiefste 201/260, Gipfel 619/560, Spanne 820 | 126,2/135,3; 201/260; 614/555; 815 | ✓ | |
| 2068 | „landBias verschiebt, staucht nicht; kostet Landfläche 78 → 58 %“ | Spanne bleibt 815 m ✓; Land 78 → 58 % ✓ | ✓ | |

**Wichtigste Fehler 13.31**
1. **Die Gezeitenresonanz ist bei der wirklichen Tiefe nah:** mittlere Tiefe 86 m (nicht 45), c ≈ 29 m/s gegen 33,4 m/s Antrieb, Resonanztiefe 114 m. Der echte Hub kann ein Vielfaches der Gleichgewichtsflut sein. Das kippt die ganze Hafen- und Watt-Kalkulation in Richtung „noch extremer“.
2. **Trübung:** 19+ m Hub alle 10 min und 4 m/s Strömung machen das Wasser trüb. Die Prämisse „klares Wasser, 100–150 m euphotisch“ ist dann nicht haltbar, und mit 86 m mittlerer Tiefe gäbe es sehr wohl dunkles Wasser.
3. **Salzlauf-Grund: ≈ 380 bar, nicht 155 bar.**
4. **Die Flut ist nicht „ein Drittel bis die Hälfte des Wassers“, sondern ≈ 7 %** (trockenfallend ≈ 5 % der Meeresfläche). Grund: −6,4 m statt −13 m und 86 m statt 45 m mittlere Tiefe.
5. „Salz in Minuten“ ist physikalisch falsch (die Flut löst das Salz alle 10 min wieder auf; Verdunstung nur ~0,25 mm je 10 min).

---

##### 13.32 Was die Berge und die Tiefen begrenzt (Zeilen 2070–2098)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2077 | h ≈ σ/ρg = 3,6–10,9 km = 0,6–1,7 R | ρ = 2 800: 3,64 / 10,9 km; 0,57 / 1,72 R | ✓ | Bei h ~ R wäre g(h) nicht mehr konstant, aber „nicht bindend“ stimmt. |
| 2078 | Relief 820 m = 12,9 % R; Erde 0,31 %; 42× | 820/6 350 = 12,9 %; 19,8 km/6 371 km = 0,31 %; 41,6× | ✓ | heute 997 m = 15,7 % R (peaks 150) |
| 2079 | 0,72 W/m², 288 K/km, duktil ab 1,43 km | k = q/∇T = 2,5 W/(m K) (plausibel); 288 + 288·1,43 = 700 K | ✓ | Mit kugelsymmetrischer innerer Heizung (H = 3q/R = 3,4·10⁻⁴ W/m³) wird der Gradient nach innen flacher: 653 K bei 1,43 km. Kleiner Unterschied. |
| 2080, 2082 | Airy: 620-m-Berg braucht 3,5 km Wurzel, die passt nicht, also trägt „dynamischer Auftrieb“ | h·ρ_c/(ρ_m−ρ_c) = 620·2 800/500 = 3,47 km ✓ | ⚠ | **Der Schluss folgt nicht.** Eine 1,43 km dicke elastische Platte hat D = E·T_e³/12(1−ν²) = 1,8·10¹⁹ N m und die Biegewellenlänge 2π(4D/Δρg)^¼ = **43 km**, also mehr als den ganzen Planetenumfang (40 km). Die ~1 km breiten Ketten tragen sich elastisch, ganz ohne Wurzel. Die Last ρgh = 20 MPa (724 m) liegt weit unter σ = 100–300 MPa. Das sagt die erste Zeile der eigenen Tabelle selbst. Airy-Isostasie ist auf diesem Planeten nicht die richtige Grenze. |
| 2082, 2084 | „Höhere Berge brauchen dickere, kältere Kruste; hohe Berge und lebendige Geologie sind Feinde“ | folgt aus der Airy-Prämisse, die nicht trägt (siehe oben) | ⚠ | Mit Biegesteifigkeit und Festigkeit sind 1,5 km auch bei 0,72 W/m² mechanisch möglich. Begrenzend sind eher Erosion/Hangstabilität und der Generator (Steilheit). |
| 2086 | Option 1: chains 0,5 / chainWidth 700 / peaks 130 → ~1 000 m | in 13.33 selbst widerrufen; gemessen: chains/Breite allein **senkt** die Gipfel (555 → 448 m bei −0,08; 604 → 506 m bei 0,12) | ✗ | in 13.33 bereits korrigiert |
| 2088 | Option 3: 0,3 W/m² → Haut 3 km, Berge 1,5 km | 412 K/(0,3/2,5 K/m) = 3,4 km ✓ | ✓ / ? | Die „1,5 km Berge“ haben keine angegebene Regel. |
| 2090 | „See 260 m tief, wenn Land 560 m hoch – beide Hälften von 820 m“ | 260 + 560 = 820 ✓ (aber keine Hälften) | ≈ | nur Wortwahl |
| 2092 | 200 m klassische U-Boot-Tiefe; Druck kein Problem | 260 m: 1 025·9,81·260 + 0,3 bar = 26,5 bar | ✓ | wie auf der Erde |
| 2092 | 4 m/s, zweimal je 10 min Richtungswechsel | 4,3 m/s (siehe 13.31); Umkehr zweimal je 9,96 min | ✓ | |
| 2096 | Karst: 1 112 ppm CO₂, „dreimal so viel CO₂“ | Mischungsverhältnis 1 112/420 = 2,6× ✓; **Partialdruck** 1 112·10⁻⁶·0,3 bar = **33 Pa gegen 42 Pa auf der Erde = 0,8×** | ✗ | Kalklösung hängt nach Henry am Partialdruck, nicht am ppm-Wert. Mit 1 112 ppm ist die Lösekraft der Luft **kleiner** als auf der Erde. Erst mit den 0,1–0,3 kPa aus 13.30 wäre sie 2,4–7× größer. Karst bleibt möglich (Bodenatmung erhöht pCO₂), aber nicht „zwingend wegen dreimal so viel CO₂“. |
| 2097 | „unter 2,5 km magma-nah“ | linear: 288 + 720 = 1 008 K; mit innerer Heizung 866 K. Basaltsolidus bei geringem Druck ≈ 1 350–1 400 K | ✗ | 2,5 km ist **nicht** magma-nah. Mit dem Plan-Modell erreicht selbst das Zentrum nur ≈ 1 200 K (konduktiv, H gleichverteilt). |
| 2097 | tiefste Höhle 1,2–1,4 km, tiefer als der höchste Berg | Bei 1,4 km ist die Gesteinslast 38 MPa (wie in 1,4 km Tiefe auf der Erde; Erdhöhlen erreichen 2,2 km) | ✓ | |

**Wichtigste Fehler 13.32**
1. **Die Begründungskette „Airy-Wurzel passt nicht → dynamisch getragen → Vulkane/junge Oberfläche → hohe Berge und Vulkanismus sind Feinde“ trägt nicht.** Die 1,4-km-Platte hat eine Biegewellenlänge von 43 km und trägt km-breite Ketten elastisch. Die Last (20 MPa) liegt weit unter der Festigkeit. Der beschriebene „Handel“ ist keine physikalische Notwendigkeit.
2. **„Magma-nah unter 2,5 km“ ist falsch** (≈ 870–1 010 K, das Solidus liegt bei ≈ 1 350 K). Mit 0,72 W/m² ist das konduktive Zentrum nur ≈ 1 200 K heiß.
3. **CO₂ für Karst:** Der Partialdruck ist 33 Pa (0,8× Erde), nicht „dreimal so viel“.

---

##### 13.33 Höhere Berge, mehr Vulkane, alte Schilde (Zeilen 2100–2137)

Gemessen (Kopernikus, landBias −0,08, ohne Schild; Steilheit über finite Differenzen wie in `check.ts`):

| peaks | Gipfel | Spanne | > 50°, ganze Fläche | **> 50°, Land** | > 55°, Land |
|---|---|---|---|---|---|
| 75 | 555 m | 815 m | 0,19 % | **0,32 %** | 0,06 % |
| 150 | 737 m | 997 m | 1,81 % | **3,12 %** | 1,46 % |
| 250 | 980 m | 1 240 m | 5,08 % | **8,76 %** | 6,10 % |

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2109–11 | Gipfel 550/724/955 m; Spanne 810/984/1 215; See 260 m, 42 % | 555/737/980; 815/997/1 240; 260 m, 42 % | ≈ | Stichprobenunterschied 1–3 % |
| 2109–13 | „steiler als 50°: 0,1 / 1,7 / 5,0 % **der Landfläche**“ | Die Plan-Werte sind Anteile der **ganzen** Oberfläche (0,19 / 1,81 / 5,08 %). Auf das Land bezogen: **0,3 / 3,1 / 8,8 %** | ✗ | Der Test `src/tools/relief.test.ts` sagt selbst „3,3 % of the land“. peaks 150 liegt damit über der 3-%-Warnschwelle, sobald man sie aufs Land bezieht. `check.ts` bezieht sie auf die ganze Fläche und meldet für Grünhafen 1,6 %. |
| 2113 | „der Test will 99 % unter 55°“ | Mit peaks 150 sind 1,46 % des Landes steiler als 55°, das 99. Perzentil liegt also über 55°. Der Test wurde auf **58°** gelockert (`standard.test.ts`), `relief.test.ts` auf 57° | ✗ | Die Empfehlung peaks 150 bricht die genannte Grenze. Die Tests wurden angepasst, der Plantext nicht. |
| 2115 | chains 0,5 + chainWidth 700 ändern die Gipfel nicht (612 → 610 m) | gemessen 604 → **506 m** (landBias 0,12) bzw. 555 → 448 m (−0,08) | ✗ | Die Gipfel **sinken** um ~100 m. Die Schlussfolgerung „nicht der Hebel“ gilt erst recht. |
| 2115 | chainBase 150: 725 m Gipfel, See 42 → 37 % | 725 m, 37,3 % | ✓ | |
| 2117 | 0,72 W/m² = 8× Erde; Io ~2 | 0,72/0,087 = 8,3; Io ≈ 2–2,5 W/m² | ✓ | |
| 2124 | **„Ein Kern, der bei 1,4 km duktil ist, ist im Innern flüssig; Konvektion = Dynamo“** | duktil (≈ 650–700 K) heißt nicht flüssig. Konduktives Zentrum ≈ 1 200 K bei 1,7 kbar, das liegt unter Fe (1 811 K) und knapp unter dem Fe-FeS-Eutektikum (≈ 1 260 K) | ⚠ | Ein flüssiger Kern folgt nicht aus der Prämisse. Selbst wenn er flüssig wäre: Bei L ≈ 3 km und magnetischer Diffusivität η ≈ 1 m²/s braucht ein Dynamo (Rm ≳ 10–50) U ≳ 0,01 m/s. Eine Mischungsweg-Abschätzung gibt ~10⁻³ m/s, also Rm ~ 5–10, grenzwertig. Kompass und Aurora sind eine Setzung, keine Folgerung. |
| 2126 | Airy: 600-m-Berg will 3,5 km | 3,36 km | ≈ | Zum Konzept siehe 13.32 (Biegesteifigkeit) |
| 2129–30 | Schilde: „kalte, dicke Kiele“, 10⁶–10⁷ Sonnenatmungen = 4–40 Mio a | 4 a × 10⁶–10⁷ ✓. **Thermische Zeitkonstante** L²/κ: 1,4 km → 0,065 Myr; 3 km → 0,29 Myr; ganzer Planet → 1,3 Myr | ⚠ | Ein *thermischer* Kiel gleicht sich in < 1 Myr aus und kann keine 4–40 Myr kalt bleiben. Haltbar ist nur ein *chemisch* anderer Schild (verarmt an Wärmequellen, leichter). Das Wort „Kühlproblem“ beschreibt also genau das, was ihn auflösen würde. |
| 2135 | shield: 5 % der Oberfläche bei Kappe 0,24–0,34 rad | Kappe 0,24–0,34 rad = 1,4–2,9 % der Fläche. Mit dem Übergangssaum (±0,06 in cos) ist das Wirkgebiet 4,4–5,9 %. Bei kleinen Kappen erreicht w nie 1 (Kern ≈ 0,83). Gemessen: 1,8 Prozentpunkte Meer wurden zu Schild | ≈ | |

**Wichtigste Fehler 13.33**
1. **Steilheit: peaks 150 macht 3,1 % des *Landes* steiler als 50° (nicht 1,7 %)** und bricht die genannte 55°-Grenze. Die Tests wurden auf 57°/58° gelockert, der Text verschweigt das.
2. **Der Dynamo folgt nicht**: duktil ≠ flüssig, das konduktive Zentrum hat ≈ 1 200 K, und Rm ist grenzwertig.
3. **Thermische Schilde können nicht 4–40 Myr überleben** (Zeitkonstante < 1 Myr). Es braucht chemische Schilde.
4. chains/chainWidth senken die Gipfel um ~100 m, statt sie „nicht zu ändern“.

---

##### 13.34 Salzlaufs Ringe (Zeilen 2139–2162)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2148–52 | Abstände 42,7 / 73,6 km (3,6/6,2 R), Perle 39,2, Schaum 142 km | 17 496·k = 42,73; 30 132·k = 73,59; 16 050·k = 39,20; 58 140·k = 142,0 | ✓ | **Nebenbefund:** Perle (39,2 km) liegt **innerhalb** des Innenrands (42,7 km), nicht in der Lücke (61,7–64,7 km). Der Kommentar in `standard.ts` („Perle sits in the ring gap“) und `kind` „Lückenmond“ passen nicht zu den Daten. |
| 2144–52 | Planetenstrahlung σ·275⁴·(R/d)² = 25,1 / 12,7 / 8,4 / 29,7 / 2,3 W/m²; Sonne 14,1 W/m²; T = (F/4σ)^¼ → 115/104/100/118/92 K | Arithmetik ✓ (114,6 / 104,2 / 99,8 / 117,9 / 92,1 K) | ✗ (Konzept) | **Ein Planet mit Treibhaus strahlt ins All nicht mit seiner Bodentemperatur (275 K), sondern mit der Effektivtemperatur.** Die ausgehende Strahlung ist im Gleichgewicht gleich der absorbierten Sonne: 14,08·0,7/4 = 2,46 W/m² (+ ≤ 0,7 W/m² Innenwärme), also ≈ 81 K. Die Planeteneinstrahlung am Ring ist damit **~100× kleiner** (0,08–0,29 W/m²). Richtige Teilchentemperaturen: **≈ 89 K** (dunkel, A = 0) überall; **75 K** bei A = 0,5; **≈ 60 K** bei weißem Reif (A = 0,8). Die Ringe sind also noch kälter, als der Plan sagt. |
| 2154 | Wassereis-Dampfdruck ~10⁻¹³ Pa bei 92–118 K | Murphy-Koop: 6·10⁻¹⁷ (92 K) … 1·10⁻¹⁰ Pa (118 K) | ≈ | stimmt nur in der Mitte (104 K) |
| 2154 | C₄F₁₀ erstarrt bei ~200 K, C₃F₈ bei ~150 K | Literatur (aus dem Gedächtnis, bitte gegenprüfen): Schmelzpunkt C₄F₁₀ ≈ 145 K (−128 °C), C₃F₈ ≈ 125 K (−148 °C) | ✗? | Beide Werte zu hoch. Für die Folgerung zählt aber ohnehin der Sublimationsdruck, nicht der Schmelzpunkt (nächste Zeile). |
| 2154 | **„Bei 92–118 K verdampft nichts“ (für PFC-Reif)** | Clausius-Clapeyron ab dem Siedepunkt (C₄F₁₀: 271 K, ΔH_sub 25–30 kJ/mol; C₃F₈: 236 K, 22–26 kJ/mol), Hertz-Knudsen-Verlust bei ρ = 1 700 kg/m³: C₄F₁₀ bei 100 K **1,6–73 km/Myr**, bei 115 K 170–3 400 km/Myr; C₃F₈ noch 10–100× schneller. Stabil (< 6 mm/Myr) erst unter **≈ 65–70 K** | ✗ | Bei den Plan-Temperaturen sublimiert PFC-Reif um **6–9 Größenordnungen schneller**, als er anwächst. Die Extrapolation ist auf 1–2 Größenordnungen unsicher, die Marge ist größer. **Rettung:** Mit der richtigen Strahlungsbilanz (siehe oben) und hoher Albedo des weißen Reifs (≈ 60 K) ist C₄F₁₀-Reif gerade stabil, C₃F₈ grenzwertig. Die Aussage „weißer Ring aus Luftfrost“ hält also nur mit der Rückkopplung „weiß → kalt → stabil“, und dunkle Stellen würden abdampfen. |
| 2156 | 0,4–4,5 kg/s Verlust, 1 % Treffer, 11 300 km² → ~6 mm/Myr | Ringfläche π(73,59² − 42,73²) = 11 278 km² ✓ (ohne Lücke 10 099). 0,4 kg/s → 11,2 kg/m²/Myr = **6,6 mm/Myr**; 4,5 kg/s → **74 mm/Myr** (ρ 1 700) | ≈ | Die 6 mm gelten nur für das untere Ende der Spanne. Richtig: **6–75 mm/Myr**. Die Trefferquote von 1 % ist eine Annahme (?). Entweichende Moleküle fliegen radial hinaus; gebundene ballistische Bahnen treffen eher. |
| 2160 | 10⁷ a → ~6 cm | 6,6 mm × 10 = 6,6 cm (bzw. bis 0,74 m) | ≈ | |
| 2158 | Wassereis bei 100 K stabil | ✓ (siehe Dampfdruck) | ✓ | |

**Wichtigste Fehler 13.34**
1. **Die Planeten-IR mit 275 K anzusetzen ist falsch.** Ein Treibhausplanet strahlt mit ≈ 81 K. Die Ringe sind ≈ 60–89 K kalt (je nach Albedo), nicht 92–118 K.
2. **Bei den angegebenen 92–118 K wäre PFC-Reif nicht stabil** (Sublimation km/Myr gegen 6–75 mm/Myr Zuwachs). Er überlebt nur, weil die Ringe in Wahrheit kälter sind und der Reif weiß ist (≈ 60 K). Die Begründung muss umgestellt werden.
3. Perle liegt innen vor dem Ring, nicht in der Lücke (Daten gegen Kommentar/„Lückenmond“).
4. Die Frostrate ist 6–75 mm/Myr, nicht pauschal 6 mm.

---

##### 13.35 Klima und Wetter (Zeilen 2164–2199)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2171 | S = 4σT⁴/(1−A) → 2 229 W/m² → L = 6,35·10¹⁵ W | 2 229,2; 6,350·10¹⁵ | ✓ | |
| 2169–73 | 288 K = Gleichgewichtstemperatur = Bodentemperatur | – | ⚠ | Das setzt **null Treibhauseffekt** voraus, obwohl die Luft laut 13.12 (Z. 1206) „vielatomig, also IR-aktiv“ ist und 3 t/m² PFC (C–F-Banden 1 000–1 300 cm⁻¹, mitten im Fenster) plus Wasserdampf trägt. Auf Salzlauf rechnet derselbe Plan mit +194 K Treibhaus (81 → 275 K). Mit Treibhaus wäre der Boden deutlich wärmer als 288 K, oder die Albedo müsste viel höher sein. |
| 2177 | A = 0,25 → 295 K = 22 °C („bei fast derselben Sonne: 2 290 W/m²“) | mit S = 2 229: **293,0 K = 20 °C**; 295 K braucht 2 290 W/m² (+2,7 %) | ≈/✗ | Bei gleicher Sonne: 293 K. |
| 2179 | A = 0,35 → 281 K = 8 °C | **282,7 K = 9,6 °C** | ✗ | klein |
| 2185 | 0° 296 K, 15° 293 K, 45° 288 K, 90° 280 K | latFactor: +8 / +5,33 / 0 / −8 K → 296 / 293,3 / 288 / 280 | ✓ | Nebenbefund: `standard.ts` sagt, die Basis liegt auf **14° Nord**, der Plan sagt 15° Süd. Für die Temperatur egal (|φ|). |
| 2187 | „ohne die globale Mitteltemperatur anzufassen“ | Flächenmittel von (1 − 2|φ|/90) mit cos φ gewichtet = 1 − 2 + 4/π = **0,273** → Mittel **290,2 K (+2,2 K)** | ✗ | Der lineare Breitenterm ist erst bei 45° null, aber die Hälfte der Kugelfläche liegt unter 30°. Neutral wäre z. B. 1 − 3 sin²φ (P₂-Form, Mittel 0) oder ein Nullpunkt bei ≈ 33°. Auch der Code-Kommentar „45° gives the mean“ ist falsch. |
| 2187 | Schall „115 m/s am Äquator bis 109 m/s am Pol“ | Code: 115,7·√(T/288) → **117,3 m/s** (Äquator), 115,7 (45°), **114,1 m/s** (Pol) | ✗ | Der Äquator ist schneller als das Mittel, nicht langsamer, und der Unterschied ist 3 m/s, nicht 6. 109 m/s entspräche 255 K. |
| 2189 | „Luft auf der Adiabate → neutral, keine CAPE, keine Gewitter“ | Mit dem Spiel-c_p = 150 J/(kg K) ist die trockene Adiabate 65,4 K/km und die **feuchte 22,6 K/km** (L·r/c_p = 77 K!) | ✗ | Eine Umgebung auf der *trockenen* Adiabate ist für gesättigte Luft **stark bedingt labil**: Ein gesättigtes Paket ist nach 1 km ~40 K wärmer als die Umgebung, CAPE ~10³ J/kg. Mit diesem c_p sind **Gewitter zwingend**, nicht ausgeschlossen. |
| 2189 | „Landregen durch Hebung an Bändern und Bergen“ | Hebung kondensiert nur, wenn c_p < L·R_d/(R_v·T) = **704 J/(kg K)** (bei 222 u). Spiel-c_p 150: ja. **Echtes PFC (c_p ≈ 800): nein**, gehobene Luft wird *untersättigt*, weil der Druck mit H = 1,1 km schneller fällt als e_s | ⚠ | Das ist der Kern: Mit dem Spiel-c_p gibt es Gewitter, mit realem c_p gibt es kaum Hebungsregen. Die Plan-Aussage „neutral + Landregen“ passt zu keinem der beiden Fälle. |
| 2191 | Sättigungsmischung 4,6 g/kg | (18/222)·1 705 Pa/30 000 Pa = 4,56 g/kg (288 K) | ✓ | |
| 2191 | **→ 14 mm Wassersäule** | 14 = q·p/g, also konstantes Mischungsverhältnis bis ganz oben. Gesättigt entlang der eigenen Adiabate (65,5 K/km) sind es nur **2,8 mm** (8,2 mm bei 22,5 K/km; 15 mm bei realen 12 K/km) | ✗ | Der Wasserdampf hat bei 65 K/km eine Skalenhöhe von nur ~230 m. **Richtig (Spielmodell): ≈ 3 mm.** |
| 2191 | „weniger als auf der Erde, obwohl wärmer, weil 222 u den Dampf verdünnen“ | Die Dampfdichte bei Sättigung hängt nur von T ab, nicht vom Trägergas | ✗ | Der Grund für wenig Wasser ist die steile Adiabate (kalte Luft schon in wenigen 100 m Höhe), nicht die Molmasse. „Obwohl wärmer“: im Mittel ist es nicht wärmer (288 K wie die Erde). |
| 2192 | 50 % von 390 W/m² latent → 7,5 mm/Tag = 2,7 m/a (Erde 1,0) | 390 = 2 229·0,7/4 ✓; 195 W/m² / 2,45 MJ/kg = **6,9 mm/Tag = 2,5 m/a**; 7,5 mm/Tag bräuchte 213 W/m². Erde: 80 W/m² → 1,03 m/a ✓ | ≈ / ⚠ | Die Zahl liegt 8 % zu hoch. **Konzept:** Ohne Treibhaus (T_Boden = T_eq) strahlt der Boden die gesamten 390 W/m² direkt ab, und für Verdunstung bleibt im globalen Mittel **nichts** übrig. Latente Wärme als Transportweg setzt eine IR-undurchsichtige Atmosphäre voraus, also Treibhaus, also T_Boden > 288 K. Die 50 % (Erde: 33 %) sind eine freie Annahme. |
| 2193 | Umlauf 14/7,5 → ~2 Tage; Erde 9 | 1,9 d; Erde 25/2,7 = 9,3 d ✓ | ✓ (Arithmetik) | Mit der richtigen Säule von ≈ 3 mm: **≈ 0,4 Tage** |
| 2195 | Salzlauf: kaum Regen, weil keine Orografie; „Meer überall gleich warm“ | – | ⚠ | Auf der Erde fallen ~78 % des Niederschlags übers Meer, getrieben von Konvektion und großräumiger Konvergenz, nicht von Bergen. Ein Treibhausplanet (Salzlauf: +194 K) **muss** Wärme vom Boden in die strahlende obere Luft schaffen. Das geht nur über Konvektion bzw. latente Wärme, also mit Kondensation aloft. „Überall gleich warm“ widerspricht 15° Achsneigung und dem Breitengang der Einstrahlung. |
| 2197 | „Ein GCM läge um Größenordnungen daneben (Stand der Wissenschaft)“ | Wolkenunsicherheit ≈ Faktor 2 in der Klimasensitivität (≈ 2–5 K je CO₂-Verdopplung); Mitteltemperaturen innerhalb weniger K | ✗ | übertrieben. Die Schlussfolgerung „kein Simulator nötig“ bleibt vertretbar. |
| 2199 | „Kondensationshöhen (Adiabate + Siedepunkte) sind eng“ | hängen voll an c_p (65 vs 12 K/km = Faktor 5 in der Höhe) | ⚠ | Gerade das ist nicht eng, solange c_p = 4k/m nicht begründet ist. |

**Wichtigste Fehler 13.35**
1. **„Keine CAPE, keine Gewitter“ ist mit dem Spiel-c_p falsch.** Feuchte Adiabate 22,6 gegen trockene 65,4 K/km bedeutet starke bedingte Labilität. Mit realem c_p wiederum gäbe es kaum Hebungsregen. Der „Landregen aus neutraler Luft“ passt zu keinem konsistenten c_p.
2. **Energiebilanz in sich widersprüchlich:** T_Boden = T_eq (kein Treibhaus) und gleichzeitig 195 W/m² Verdunstung geht nicht zusammen, und auf Salzlauf rechnet derselbe Plan mit 194 K Treibhaus.
3. **Wassersäule ≈ 3 mm, nicht 14 mm** (konstantes Mischungsverhältnis angenommen). Die Begründung „222 u verdünnen“ ist falsch.
4. **Der Breitenterm hebt das globale Mittel um 2,2 K** (290,2 K), entgegen „ohne die Mitteltemperatur anzufassen“.
5. **Schall 117 → 114 m/s** (Äquator → Pol), nicht 115 → 109.

---

##### 13.36 Technik und Zeit (Zeilen 2376–2409)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 2386 | 250 m/s = 31 kJ/kg; Erde 30 MJ/kg; 1 : 970 | 31,1 kJ/kg; 30,4 MJ/kg; 1 : 973 | ✓ | |
| 2387 | 353 m/s = 62 kJ/kg; Erde 62 MJ/kg; 1 : 1 000 | 62,3 kJ; 62,7 MJ; 1 : 1 006 | ✓ | |
| 2388 | Ferntransfer 859 m/s = 369 kJ/kg | `checkSystem`: Grünhafen → Salzlauf, Boden zu Boden ohne Verluste = 859 m/s; 859²/2 = 369 kJ/kg | ✓ | |
| 2389 | Falke 1 900 m/s = 1,8 MJ/kg = „2,9 % der Erd-Orbit-Energie“ | 1,805 MJ/kg; /30,4 MJ = **5,9 %**; /62,7 MJ (Flucht) = 2,9 % | ✗ | Richtig: 5,9 % der Orbit-Energie bzw. 2,9 % der Flucht-Energie. |
| 2390 | 9,5·10¹¹ m: 16 a bei 1 900 m/s, 120 a bei 250 m/s; Erde 74 000 a; 1 : 4 600 | 15,9 a; 120,4 a; 4·10¹⁶/17 000 = 74 600 a; 4 690 | ✓ (Arithmetik) / ⚠ | **250 m/s Reisegeschwindigkeit** braucht mindestens den Ausstieg aus der Sonne: v_esc☉ bei Grünhafen = 1 189 m/s. Mit Oberth vom Boden sind dafür ≈ 514 m/s Δv nötig, nicht 250. Mit dem ganzen Falke-Δv (1 900) gibt der Oberth-Effekt sogar v∞ ≈ 2,4 km/s (12 a), aber dann bleibt nichts zum Abbremsen am Ziel. |
| 2392 | V-2 1,6 km/s reicht „für jede Bahn im System und in 16 Jahren zu einem anderen Stern“ | max. Transfer 859 m/s ✓ (Hinflug). Hin und zurück 1 718 m/s > 1 600 | ≈ | Einfache Strecken ja. Hin- und Rückflug nach Salzlauf geht knapp nicht (ohne Luftbremsung). Zum Stern bei 1,6 km/s Reise: 18,8 a. |
| 2392 | „Aufgabe 1 000-mal kleiner“ | Energie: ✓ (~1 000×) | ≈ | Für Raketen zählt Δv (31× kleiner) bzw. das Massenverhältnis e^(Δv/v_e). Das ist noch dramatischer (Erde ~23, hier ~1,1). Die Richtung stimmt. |
| 2398 | 10⁵ auf 294 km² Land, 340/km² | 4π·6,35² = 506,7 km² × 0,58 = 293,9 km²; 340/km² ✓ | ✓ | mit Schild (40,2 % Meer): 303 km², 330/km² |
| 2399 | **10⁸ Sonnenläufe ≈ 11 000 Erdjahre** | 10⁸ × 19,92 min = **3 790 a**; 10⁸ **Umläufe** (59,31 min) = 11 280 a | ✗ | Entweder „10⁸ Umläufe“ oder „≈ 3 800 Jahre“. Für 11 000 a: 2,9·10⁸ Sonnenläufe. |
| 2399 | „so alt wie unsere Zivilisation, aber mit zehnmal weniger Köpfen“ | Weltbevölkerung um 10 000 v. Chr. ≈ 2–5·10⁶, Antike ~10⁸, heute 8·10⁹ | ✗ | 10⁵ sind **20–50× weniger als das Minimum** und 10³–10⁵× weniger als in den Jahrhunderten, in denen die Raketentechnik entstand. Das stützt das Argument „langsamer“ sogar noch stärker. |
| 2407 | 16 Jahre zu einem anderen Stern sind eine Frage der Ausdauer | siehe oben (Abbremsen am Ziel nicht eingerechnet) | ≈ | |

**Wichtigste Fehler 13.36**
1. **10⁸ Sonnenläufe sind 3 800 Jahre, nicht 11 000** (verwechselt mit Umläufen).
2. „Zehnmal weniger Köpfe“: real 20–50× (Steinzeit) bis 10⁴× (Neuzeit) weniger.
3. Der Falke hat 5,9 % der Erd-*Orbit*-Energie (2,9 % ist die Flucht-Energie).
4. Der Sternflug „bei 250 m/s“ ist so nicht möglich: Allein der Sonnenausstieg braucht ≥ 514 m/s Δv vom Boden, und Abbremsen am Ziel ist nirgends eingerechnet.

---

##### Gesamtrangfolge (nach Wirkung auf Spiel/Weltenbau)
1. **Wetter-Thermodynamik (13.35 / 13.30):** c_p = 4k/m mit γ = 1,23 ist inkonsistent. Mit dem Spiel-c_p ist die Luft für feuchte Pakete stark labil (Gewitter zwingend), mit realem PFC-c_p kondensiert gehobene Luft gar nicht. „Neutral, Landregen, kein Donner“ stimmt in keinem Fall.
2. **Kein Treibhaus auf Grünhafen und trotzdem 195 W/m² Verdunstung**, während Salzlauf +194 K Treibhaus bekommt: Die Energiebilanz widerspricht sich.
3. **Flut: Hub 19 m (+12,8/−6,4), nicht 25,6 m.** Aber die gemessene mittlere Tiefe von 86 m (nicht 45) liegt nahe der Resonanztiefe (114 m), der echte Hub kann ein Vielfaches sein.
4. **Ringtemperaturen** mit Planeten-IR bei 275 K statt ≈ 81 K. Bei den angegebenen 92–118 K würde PFC-Reif in km/Myr absublimieren. Er hält nur bei ≈ 60 K (weißer Reif).
5. **Salzlauf-Grund ≈ 380 bar, nicht 155 bar.**
6. **Isostasie-Argument (13.32/13.33)**: Die 1,4-km-Platte trägt km-breite Ketten elastisch (Biegewellenlänge 43 km). Der „Handel Berge gegen Vulkane“ und der Dynamo aus einem „duktilen Kern“ folgen nicht. „Magma-nah unter 2,5 km“ ist falsch (≈ 900–1 000 K).
7. **Steilheit peaks 150: 3,1 % des Landes > 50°** (nicht 1,7 %), die 55°-Grenze ist gerissen und die Tests wurden still gelockert.
8. **10⁸ Sonnenläufe = 3 800 a, nicht 11 000 a.**
9. **Wassersäule ≈ 3 mm statt 14 mm**, und die Begründung (222 u „verdünnt“) ist falsch.
10. **Fusion 0,29 M☉, nicht 2,3 M☉**; der Breitenterm hebt das globale Mittel um 2,2 K; Schall am Pol 114 m/s, nicht 109.

#### O.7 Prüfung plan.md 13.37 (Zeilen 2238–2265)

Geprüft am 10.12.2026 auf Stand `91f0284`. Rechenskript: `pruefung/o7/calc.py` (python3, alle Zahlen unten daraus). Eingangswerte aus plan.md (Abschnitt und Zeile angegeben), aus `src/systems/standard.ts` und aus Literatur. **Literaturwerte, die ich aus dem Gedächtnis nehme, sind mit „(G)“ markiert** und sollten gegengeprüft werden. Die Folgerungen hängen aber nirgends an der zweiten Stelle dieser Werte.

Urteile: **✓** stimmt · **≈** im Rahmen der Rundung/Größenordnung · **✗** falsch · **⚠** Konzept fragwürdig · **?** nicht prüfbar.

##### Eingangswerte, die 13.37 benutzt oder benutzen müsste

| Größe | Wert | Quelle |
|---|---|---|
| Radius Grünhafen (Kopernikus) | 6 350 m (Groß 2 600 m × `SIZE_SCALE.kopernikus` = 6350/2600) | `src/systems/standard.ts:18`, `:62` |
| Meeranteil | 42 % (`landBias` −0,08); mit `shield` 0,9 gemessen 40,2 % | plan 3 (Z. 400), Frage 34; O.6/13.31 |
| Sonnenkonstante, Albedo | S = 2 229 W/m², A = 0,3 → S(1−A)/4 = 390 W/m² | 13.4 (Z. 828), 13.20 |
| Luft | 0,3 bar, 222 u, 15 % O₂ = 4,5 kPa | 13.4 (Z. 779), 13.12 |
| O₂-Verweilzeit | 10³–10⁴ a | 13.4 (Z. 779, 808) |
| Tag / Jahr / Drehung | Sonnenlauf 19,92 min, Jahr 59,31 min, Drehung 30 min rückwärts, Achse 22,5° | `standard.ts:67–70`, 13.3 |
| Sonnengezeit | Plan: 25,6/26 m Hub; Dissipation 1,2·10⁸ W, bremst die Drehung in ~390 a (Drehmoment 2,3·10¹⁰ N·m) | 13.8 (Z. 963), 13.15 (Z. 1414), 13.31 |
| Regen | 2,7 m/a | 13.35 (Z. 2192) |
| Stickstoff | „kein N₂ … Leben ist N-limitiert“ | 13.4 (Z. 781, 811) |
| Warmblüter | „keine Warmblüter … bei 4,5 kPa ist Schluss“ | 13.4 (Z. 785, 834) |
| Feuer | „Boote … nach dem Feuer die älteste Technik“ | 13.5 (Z. 885) |
| Erde: Ackerland | 1,56·10⁹ ha für 8·10⁹ Menschen = 0,195 ha/Kopf (G, FAO) | – |
| Erde: Land-NPP | 56–60 Pg C/a (G); 1 g C ≈ 39–42 kJ Biomasse (G) → 69–80 TW | – |
| Erde: mittlere Sonne am Boden über Land | ~180 W/m² (G) | – |
| Erde: HANPP | ~24 % der potenziellen NPP (Haberl u. a. 2007, G) | – |
| Erde: Stickstoff aus Gesteinsverwitterung | ~11–19 Tg N/a (Houlton u. a. 2018, G) → ~0,8–1,4 kg N/(ha·a) | – |
| Niederlande | 17,9 Mio Einw., 41 850 km² gesamt / 33 670 km² Land (G) | – |

##### Prüftabelle 13.37 (jede Behauptung eine Zeile)

| Z. | Behauptung (Kurzzitat) | Formel | Eingangswerte (Quelle) | Ergebnis | Urteil | Begründung, richtiger Wert, Folge |
|---|---|---|---|---|---|---|
| 2240 | „Ja, sie können“ (10⁵ auf diesem Planeten) | Gesamturteil aus Fläche, Nahrung, Energie | siehe unten | – | ⚠ | Das Urteil kann stimmen, aber nicht aus den genannten Gründen. Es prüft Fläche und Lichtenergie. Der begrenzende Faktor, den der Plan selbst nennt (Stickstoff, 13.4), fehlt (Z. 2244, Befund N1). Und es gilt nur für die Größe Kopernikus (Befund S1). |
| 2240 | „die Ökologie entsteht hier nicht durch Verzicht, sondern durch die Physik“ | qualitativ | Punkte 1–4 | – | ⚠ | Von den vier Begründungen hält eine (Punkt 4) in verschärfter Form. Punkt 2 ist umgekehrt, Punkt 3 ist für die Gezeit falsch, Punkt 1 nur für offenes Feuer richtig. Einzeln siehe Z. 2255–2258. |
| 2242 | „507 km² Oberfläche“ | A = 4πR² | R = 6 350 m (`standard.ts`) | 506,7 km² | ✓ | |
| 2242 | „294 km² Land und 213 km² Meer“ | A·(1−0,42), A·0,42 | 42 % Meer (Frage 34) | 293,9 / 212,8 km² | ✓ | 13.4 schreibt 212 km² (Rundung). **Mit dem heutigen Code** (`shield` 0,9, 40,2 % Meer, O.6/13.31) sind es **303 km² Land / 204 km² Meer**. Das ändert keine Folgerung. |
| 2242 | „340/km²“ | N/A_Land | 10⁵, 294 km² | 340,1 /km² | ✓ | Mit 303 km²: 330 /km². |
| 2242 | „0,29 ha je Kopf“ | A_Land/N | 294 km², 10⁵ | 0,294 ha | ✓ | |
| 2242 | „die Dichte der Niederlande“ | Einw./Fläche | NL 17,9 Mio; 41 850 / 33 670 km² (G) | 428 /km² (gesamt), 532 /km² (Land) | ✗ | 340/km² ist ~65–80 % der niederländischen Dichte. Passender: **Belgien (~380), Japan (~330)** (G). Für die Folgerung egal, aber der Vergleich übertreibt die Enge. |
| 2244 | „Auf dem Land kommen 390 W/m² an“ | S(1−A)/4 | 2 229 W/m², A 0,3 (13.4) | 390,1 W/m² | ≈ / ⚠ | Rechnung ✓. Begriff ⚠: 390 W/m² ist die **vom ganzen Planeten absorbierte** Leistung (Boden + Luft + Wolken), nicht die, die am Boden „ankommt“. Am Oberrand kommen S/4 = 557 W/m² an. Am Boden wird weniger als 390 absorbiert (Erde: 161 von 238 W/m², also ~68 %, G). Für Pflanzen zählt die Bodenzahl, also eher ~260–300 W/m². Das senkt alle folgenden Zahlen um ~25–30 %, kippt aber nichts. |
| 2244 | „zusammen 115 GW“ | 390 W/m² · A_Land | 294 km² | 114,7 GW | ✓ | Arithmetik richtig (mit Boden-Absorption ~80 GW). |
| 2244 | „bei 1 % Photosynthese … 1,15 GW Biomasse“ | 0,01 · 115 GW | – | 1,15 GW | ✓ (Arithmetik) / ⚠ | **1 % ist für die Netto-Primärproduktion (NPP) hoch.** Die Erde schafft an Land im Mittel NPP ≈ 69–80 TW (G) auf ~1,3·10¹⁴ m² bei ~180 W/m² Bodeneinstrahlung, also **0,30–0,34 %**. 1 % erreichen nur Hochleistungskulturen in der Wachstumszeit. Die Bruttoproduktion (GPP) ist etwa doppelt so hoch, aber „Biomasse“ ist NPP. Mit Erd-Wirkungsgrad: **0,35–0,4 GW**. Mit dem Linienspektrum (13.20, 13.4) ist der Wirkungsgrad grundsätzlich **?**: gut abgestimmte Pigmente auf wenige starke Linien könnten mehr, schlecht abgestimmte weniger schaffen. Folge: Der Nahrungsanteil an der NPP liegt eher bei **3 %** als bei 1 %. |
| 2244 | „10⁵ Menschen brauchen 12 MW Nahrung“ | N · E_Nahrung | 2 500 kcal/Tag = 121 W (2 000 kcal: 97 W) | 12,1 MW (9,7 MW) | ✓ für Menschen / ⚠ für diese Welt | **Konzeptfehler gegen 13.4:** 121 W je Kopf ist der Grundumsatz eines **warmblütigen** Menschen. 13.4 (Z. 785, 834) schließt Warmblüter bei 4,5 kPa O₂ aus. Der Einatem-O₂-Druck wäre bei 37 °C Körpertemperatur (30 − 6,3 kPa Wasserdampf)·0,15 = **3,6 kPa**, weniger als auf dem Everest-Gipfel (5,7 kPa). Ein Mensch wäre dort nicht lebensfähig. Also gibt es zwei Möglichkeiten. (a) Die Bewohner sind **wechselwarm**, wie es 13.4 verlangt: Dann brauchen sie 1/5–1/10 der Nahrung, **1,2–2,4 MW**, und die Nahrungsfrage wird noch leichter. (b) Sie sind warmblütig: Dann widerspricht das 13.4, und die Atemluft ist das Problem, nicht das Essen. 13.37 muss sagen, welcher Fall gilt; „Menschen“ ist hier missverständlich. |
| 2244 | „1 % davon“ | 12 MW / 1,15 GW | – | 1,06 % | ✓ (Arithmetik) | Mit Erd-Wirkungsgrad (0,35–0,4 GW): **3–3,5 %**. |
| 2244 | „(auf der Erde nutzen die Menschen ~20 %)“ | Vergleich Nahrung/NPP | Erde: 8·10⁹ × 2 500 kcal = 0,97 TW; Land-NPP ~65–80 TW (G); HANPP ~24 % (G) | **Nahrung/Land-NPP auf der Erde = 1,2–1,5 %** (mit 2 900 kcal Angebot 1,7 %) | ✗ | **Äpfel mit Birnen.** Die ~20–25 % der Erde sind die HANPP, also alles, was der Mensch der Biosphäre entzieht: Ernte samt Stroh und Verlusten, Viehfutter, Weide, verbaute Fläche, Produktivitätsverlust durch Landnutzung. Was die Menschen tatsächlich **essen**, ist auf der Erde ~1,5 % der Land-NPP, also **dasselbe wie die 1 % hier**. Das HANPP-Gegenstück auf Grünhafen ist grob der Ackeranteil des Landes: **20 % (Z. 2251) ≈ Erde**. Der Satz suggeriert einen 20-fach kleineren Fußabdruck als auf der Erde. Richtig ist: **gleich groß, relativ zur Fläche**. Damit kippt auch die Pointe in Z. 2262 („Der Preis ist der Fußabdruck: 1 % der Biomasse“). |
| 2246 | „3× Ernte (kein Winter, 1,64× Licht, 2,7× Regen)“ | Produkt der Faktoren, implizit | 390/238 = 1,64 (13.4); 2,7 m/a (13.35) | 1,64 × (1,5–2, kein Winter) × (1–1,2, Regen) ≈ 2,5–3,9 | ⚠ | Als **Obergrenze bei unbegrenzten Nährstoffen** ist 3× vertretbar. Vier Einwände senken den Wert: (1) **Lichtsättigung:** Am Mittag liefert die Sonne am Boden ~1 700 W/m² (2 229 × ~0,75 Transmission, G), 1,7× der Erde. C3-Blätter sättigen schon bei ~⅓–½ der irdischen Mittagssonne (G). Mehr Licht bringt also unterlinear mehr Ertrag. (2) **Regen:** 2,7 m/a ist laut O.6/13.35 nicht begründet (bei null Treibhaus bleibt keine Energie für Verdunstung). Und wo Wasser schon reicht, hebt mehr Regen den Ertrag nicht. Bei 2,7 m/a wird der Boden **ausgewaschen** (tropische Böden mit 2–3 m Regen sind nährstoffarm, Laterit). Der Regenfaktor ist eher < 1 als > 1. (3) **Stickstoff** (Befund N1) deckelt den Ertrag weit unter der Lichtgrenze. (4) „Kein Winter“ stimmt (Jahreszeiten 15 min, 22,5° Achse, `standard.ts:70`). Die Tropen der Erde haben aber auch keinen Winter und keine 3-fachen Erträge. |
| 2248 | „Ackerland für 10⁵: 190 km² = 65 % (Erde-Ernte)“ | N · Acker je Kopf | 0,195 ha/Kopf (G, FAO) | 195 km² = 66 % | ≈ | Die Zahl ist der **heutige Weltmittelwert**. Er enthält Viehfutter (~⅓ der Kalorien gehen ins Futter, G) und Biokraftstoff. Für eine pflanzliche Kost wären es ~0,1 ha/Kopf. Er enthält aber auch den **Kunstdünger** (Haber-Bosch; ~die Hälfte des Eiweiß-N der Menschheit, G), den es hier nicht gibt. Ohne synthetischen N und **ohne biologische N-Fixierung** (kein N₂, 13.4) gelten vorindustrielle oder schlechtere Erträge, siehe N1. Die Basis „Erde-Ernte“ ist für diese Welt also **zu optimistisch**, nicht pessimistisch. |
| 2248 | „3× Ernte: 59 km² = 20 %“ | 190/3 | – | **63,3 km² = 21,5 %** | ≈ / ✗ (klein) | 190/59 = 3,2, nicht 3. Richtig: 63 km² ≈ 22 %. Mit dem gemessenen Land (303 km²): 21 %. |
| 2249 | „Ackerland für 4·10⁴: 76 km² = 26 %“ | 0,4 · 190 | – | 76 km² = 25,9 % | ✓ | Woher 4·10⁴ kommt, sagt der Abschnitt nicht (13.5: „Zehntausende“). |
| 2249 | „3× Ernte: 24 km² = 8 %“ | 76/3 | – | 25,3 km² = 8,6 % | ≈ | |
| 2251 | „Wachstum in 28 Erdjahren“ | 50 a / 1,64 bzw. 250 000 × 59,31 min | 13.4 (Z. 828: „drei Jahrzehnte“); O.0b | 30,5 a bzw. 28,2 a | ≈ / ⚠ | Zwei verschiedene Herleitungen, beide ~30 a. **Für die Ackerfrage irrelevant:** Feldfrüchte sind einjährig. Ihr Ertrag hängt an Licht, Wasser und Nährstoffen je Fläche, nicht an der Reifezeit eines Baumes. |
| 2251 | „ohne Landhunger möglich: 20 % Acker, 3 % Siedlung, 77 % Wildnis (226 km²)“ | 0,77 · 294 | – | 226,4 km² | ✓ (Arithmetik) / ⚠ | Rechnung ✓. Es fehlen **Holzeinschlag** (Holz ist nach Z. 2255 *der* Baustoff; bei ~1–3 m³ je Kopf und Jahr (G) und 10–20 m³/(ha·a) Zuwachs (G) braucht das 5–30 km², 2–10 % des Landes), **Wege**, **Weiden** (falls Tiere gehalten werden; Wechselwarme sind als Nutztiere 5–10× effizienter) und **Unbebaubares**: Schnee und Fels über 450 m, Steilhänge 3,1 % des Landes (O.0a D), Watt. Wie viel Land überhaupt ackerfähig ist, kann man aus dem Gelände messen; das ist hier **?**. „77 % Wildnis“ ist damit eine Obergrenze. Realistischer sind 60–70 %, ohne N-Grenze. |
| 2251 | 10⁵ „ohne Landhunger“, **in jeder Spielgröße?** | A_Land ∝ R², Bedarf fest | `SIZE_SCALE` (`standard.ts:18`); Land 58 % | **Groß** (R 2 600 m): Land 49 km², Acker (3×) 63 km² = **129 % des Landes**; tragbar bei 20 % Acker: ~1,6·10⁴. Mittel: 6 km² Land, ~1 900 Menschen. Kopernikus: 9,3·10⁴. ×10 („größer“): 1,6·10⁶ | ⚠ | **Befund S1.** Die Aussage gilt **nur für Kopernikus**. In „Groß“ passen 10⁵ selbst mit 3× Ernte nicht auf das ganze Land. Das ist zulässig, weil Kopernikus der Standard ist. Der Plan sollte es aber sagen, sonst ist „10⁵“ in den anderen Größen eine falsche Weltangabe. (Gedächtnisregel: zuerst Kopernikus stimmen lassen, Groß danach.) |
| 2255 | „Es gibt kein Feuer.“ | Löschgrenze, qualitativ | 15 % O₂ in C₃F₈/C₄F₁₀ (13.13); O.2 (Z. 2738) | – | ✓ (Ergebnis) | Für **offenes Feuer in der Umgebungsluft** stimmt es, und zwar stärker als begründet. Perfluorkarbone sind technische Löschmittel, und 15 % O₂ in einem Gas mit hoher Wärmekapazität je Molekül liegt unter jeder Zündgrenze (O.2). |
| 2255 | „Ohne Sauerstoff in der Luft (4,5 kPa) verbrennt nichts“ | – | 4,5 kPa O₂ (13.4) | – | ✗ (Wortlaut) | Selbstwiderspruch: 4,5 kPa *ist* Sauerstoff in der Luft (15 %). Der Grund ist nicht das Fehlen von O₂, sondern der kleine O₂-**Anteil** zusammen mit dem löschenden Trägergas. Auch 13.4s „~16 kPa“ ist die falsche Begründung (O.0b, O.2). |
| 2255 | „Holz, Kohle, Öl sind keine Brennstoffe, sondern Baustoffe“ | – | – | – | ⚠ / ✗ (intern) | (1) Selbstwiderspruch zur nächsten Zeile: Z. 2256 sagt, es gibt **keine** Kohle und kein Öl. (2) „Keine Brennstoffe“ gilt nur für offenes Feuer. Brennstoffe bleiben sie, sobald man ein **Oxidationsmittel** hat. O₂ lässt sich hier sogar leicht anreichern: Kühlt man Luft auf ~190 K, kondensiert das C₃F₈ fast ganz aus (Taupunkt bei 8 kPa Partialdruck ≈ 188 K; C₄F₁₀ schon bei ~230 K; Verdampfungswärmen (G)), und zurück bleibt fast reiner Sauerstoff. Dazu kommt Fluor-Chemie (13.13, die Raketen fliegen mit Fluorid-Chemie, Isp 507). Eine Raketenkultur *hat* Oxidationsmittel. „Eine Industrie, die nicht verbrennen kann“ stimmt also nur für die **vorindustrielle** Stufe. Und es widerspricht 13.5 (Z. 885: „Boote … nach dem Feuer die älteste Technik“, schon in Anhang L.7 erfasst). |
| 2255 | „kein Ruß, kein CO₂ aus Schornsteinen, keine Versauerung“ | – | CO₂ 0,1–0,3 kPa (13.4) | ΔpH ≈ −0,34 bis −0,74 gegenüber heutiger Erde bei gleicher Alkalinität (grob, Faktor 0,85 je Dekade pCO₂, G) | ≈ | Keine *menschengemachte* Versauerung: ✓, wenn nichts verbrannt wird. Das Meer ist aber von Natur aus **saurer als das der Erde** (2,5–7,5× pCO₂). Für Riffe (13.4) zählt die Karbonatsättigung, und die regelt über Jahrmillionen die Verwitterung. Kein Widerspruch, nur keine „Reinheit“. |
| 2256 | „Es gibt keinen fossilen Vorrat. Was nie verbrannt wurde, liegt auch nicht als Kohle oder Öl herum“ | O₂-Bilanz: Netto-O₂ = begrabener org. Kohlenstoff × 32/12 | O₂-Säule 66 kg/m² (gemischt: 3 058 kg/m² · 0,15 · 32/222; O.0a H), τ 10³–10⁴ a (13.4), Fläche 5,07·10⁸ m² | Netto-O₂-Erzeugung 3,4·10⁶–3,4·10⁷ kg/a ⇒ **begrabener Kohlenstoff 1,3·10⁶–1,3·10⁷ kg C/a**; über 4,6 Gyr selbst am Vulkan-Limit (0,55–1,2·10⁵ kg C/a) **5·10⁵–1,1·10⁶ kg C je m²** | ✗ | **Die Logik ist umgekehrt.** Kohle und Öl entstehen auf der Erde gerade aus organischem Material, das **nicht** oxidiert, sondern begraben wurde. Feuer hat mit ihrer Entstehung nichts zu tun. Wenig Sauerstoff fördert die Erhaltung sogar (anoxische Becken, Torf). Und der Plan **braucht** Begrabung: Ein O₂-Fluss mit τ 10³–10⁴ a in einer Welt, deren O₂ in den Weltraum geht, geht nur auf, wenn der zugehörige Kohlenstoff im Gestein verschwindet. Das sind 0,14 % der hier angenommenen NPP, erdähnlich. Diese Welt sollte also **mehr** Kerogen haben, nicht weniger. Ob daraus Öl wird, hängt am Erdwärmegradienten. Mit den 0,72 W/m² des Plans (q/k ≈ 0,24 K/m, k ≈ 3 W/(m·K), G) läge das Ölfenster in wenigen 100 m Tiefe, also reichlich Öl und Gas. Mit dem kalten Inneren aus O.0 Punkt 4 (radiogen ~4·10⁻⁵ W/m²) bliebe es unreifes Kerogen und Torf. Bleiben kann der Satz: **„Es gibt Kohlenstofflager, aber man kann sie in dieser Luft nicht verbrennen.“** Nach O.0a H geht die O₂-Bilanz ohnehin nur mit 10–100× des vulkanischen CO₂ auf. Das ist ein Modellfehler, auf dem dieser Punkt aufbaut. |
| 2257 | „390 W/m² Sonne auf 294 km² sind 115 GW“ | wie Z. 2244 | – | 114,7 GW | ✓ / ⚠ | Wiederholung. Als Energieangebot ist die Zahl unerheblich, nutzbar ist ein kleiner Teil. Rechnet man nach: 10⁵ × 0,3–5 kW/Kopf (vorindustriell bis modern, G) = **30–500 MW** = 0,03–0,4 % der Sonne. Mit Solarzellen (15 %, ~300 W/m² Boden) sind das **0,7–11 km²**. ✓ machbar. Ein Vorteil, den der Plan nicht nennt: Die Nacht dauert nur **10 Minuten**, Speicher sind darum fast überflüssig. Wirkungsgrad von Solarzellen unter einem Linienspektrum: **?**. |
| 2257 | „dazu 26 m Gezeitenhub alle 10 Minuten (13.31)“ | Gleichgewichtsflut, P₂ von −½ bis +1 | O.0 Punkt 5 | **19,2 m (+12,8/−6,4)** im Gleichgewicht; nahe Resonanz (Tiefe 86 m, Resonanztiefe 114 m) ein Vielfaches | ✗ | Modellfehler aus O.0 Punkt 5 übernommen. Hochwasser alle 9,96 min ✓. |
| 2257 | „Beides ist *sauber*, weil es keine andere Wahl gibt“ (die Flut) | Leistung aus Gezeiten = Drehmoment × relative Drehrate; P = T·ω_rel; Abbremszeit t = I·Ω·ω_rel / P | I = 0,4·M·R² = 9,6·10²² kg·m² (homogen; M 5,93·10¹⁵ kg); Ω = 2π/1 800 s (`standard.ts:70`); ω_rel = 2π/19,92 min = 5,26·10⁻³ s⁻¹; Plan: 1,2·10⁸ W → 390 a (13.15) | Abbremsen bis zum Stillstand: **1 GW → 47–56 a**; 0,2 GW → 234–278 a; 3 GW → 16–19 a. Becken: ρgH²/T = 6,2 kW/m² (½ davon nutzbar 3,1 kW/m², O.6) | ✗ / ⚠ | **Befund T1, der schwerste physikalische Fehler des Abschnitts.** Gezeitenenergie stammt aus der **Drehung des Planeten**. Auf der Erde ist das egal: Die Erddrehung speichert ~2·10²⁹ J (G). Grünhafen speichert relativ zur Sonne nur **I·Ω·ω_rel ≈ 1,8·10¹⁸ J**, so viel wie ~15 Tage der heutigen Welt-Primärenergie (G). Schon die natürliche Sonnengezeit (1,2·10⁸ W) hielte die Drehung laut 13.15 in ~390 a an; der Plan rettet das mit einem Gleichgewicht gegen die Luftgezeit. **Jedes Gezeitenkraftwerk verschiebt dieses Gleichgewicht.** Ein einziges Becken von 1 km² (~3 GW) brächte die Drehung in ~16 Jahren zum Stillstand, wenn die Luftgezeit nicht nachliefert. Ob sie das tut, ist **?** (O.0 Punkt 5: Das Gleichgewicht selbst ist nicht nachgerechnet). Schon 0,2 GW (2 kW je Kopf) ändern den Tag um ~0,4 % im Jahr. Folge für die Welt: Die Gezeit ist nicht „sauber“, sondern **die eine endliche, gefährliche Energiequelle dieser Welt**, das Gegenstück zu fossilen Brennstoffen: Wer sie nutzt, verlängert den Tag. Das ist ein starker, eigener Weltbau-Satz („wer die Flut mahlt, bremst den Tag“) und eine ökologische Grenze aus der Physik, genau die Art, die der Abschnitt sucht. Nur zeigt sie in die andere Richtung. |
| 2258 | „Luftsauerstoff ist ein Fluss mit 10³–10⁴ Jahren Verweilzeit“ | τ aus Jeans-Entweichen | 13.4; O.0 Punkt 2 | – | ⚠ | Laut O.0 Punkt 2 sind die Haltezeiten nicht begründet: λ ist am Boden statt an der Exobase angesetzt, das Entweichen wäre hydrodynamisch. „O₂ in Jahrtausenden fort“ (O.0a H) ist die beste vorhandene Zahl, aber nicht nachgerechnet. Auch die O₂-Bilanz geht nicht auf (O.0a H). Diesen Modellfehler erbt 13.37. |
| 2258 | „Wer die Photosynthese drosselt, verliert seine Luft“ | Netto-O₂ = Begrabung, nicht Brutto-Photosynthese; Einmal-Verlust durch Roden = C_Biomasse · 32/12 | O₂-Vorrat 66 kg/m² × 5,07·10⁸ m² = **3,35·10¹⁰ kg** (gemischte Säule, O.0a H; mit den 459 kg/m² aus 13.4 wäre er 7× größer); Wald + Boden 10–20 kg C/m² (G) | Roden der 59–63 km² Acker: **4,7–9,4 % des Luftsauerstoffs** auf einmal (mit 459 kg/m²: 0,7–1,4 %); alles Land: 23–47 %. Atmung von 10⁵ Wesen: 0,09 % je Jahr, aber durch die eigene Ernte ausgeglichen | ⚠ (Mechanismus) / ✓ (Folgerung, verschärft) | Der Mechanismus stimmt nicht. Felder betreiben auch Photosynthese, und der **dauerhafte** O₂-Gewinn hängt an der Begrabung von Kohlenstoff, nicht an der Menge des Grüns. Die Folgerung „Ökologie ist Eigeninteresse“ stimmt aber, und **stärker** als begründet: Weil die O₂-Säule nur 66 kg/m² ist, ist der **Kohlenstoff im Wald und im Boden** von derselben Größe wie der Sauerstoff in der Luft. Wer Wald rodet und Böden pflügt (der Humus oxidiert), verbraucht beim Umbruch für 20 % Acker **5–10 % der Atemluft**, die erst in 10³–10⁴ a wiederkommt. Das ist eine harte, messbare Grenze. Sie sollte statt „Photosynthese drosseln“ im Plan stehen. |
| 2258 | „Ökologie ist hier Eigeninteresse, kein Moralismus“ | – | – | – | ✓ | Mit der Begründung oben (Rodung, Stickstoff, Gezeit) hält der Satz sogar besser. |
| 2260 | „drei bis vier Städte von je 10 000 Menschen“ | N_Stadt · n | – | **3–4·10⁴**, nicht 10⁵ | ✗ | Widerspruch zum Thema des Abschnitts. Wo leben die übrigen 6–7·10⁴? Entweder sind es 3–4 Städte mit je 25–30 000 Menschen, oder 60–70 % leben verstreut auf dem Land (bei Ackerbau ohne Maschinen der Normalfall). Dann stimmt aber „statt Zersiedelung“ nicht. |
| 2260 | „zusammen ~10 km² = 3 % des Landes“ | 10/294 | – | 3,4 % | ≈ | Für 10⁵ in 10 km²: 10 000 /km², also dicht wie eine europäische Innenstadt (Paris ~20 000, G). Für 3–4·10⁴: 3 000–4 000 /km², eine Kleinstadt. Beides möglich. |
| 2260 | „Die dichte Stadt ist hier die ökologische Wahl“ | qualitativ | – | – | ✓ | Folgt richtig, wenn Fläche knapp ist. Für eine Ackerbaugesellschaft gegenläufig: Die Wege der Bauern zum Feld sind kurz nur bei Streusiedlung. Bei 12,7 km Planetendurchmesser ist das aber kaum ein Argument. |
| 2262 | „1 % der Biomasse als Nahrung“ | wie Z. 2244 | – | 1 % (Plan-NPP) bzw. 3–3,5 % (Erd-Wirkungsgrad) | ✗ (als Pointe) | Siehe Z. 2244: Das ist **kein** kleinerer Fußabdruck als auf der Erde (dort 1,2–1,7 %). |
| 2262 | „20 % des Landes als Acker“ | – | – | 21,5 % (Lichtgrenze) | ⚠ | Mit der N-Grenze (N1) ist ein viel größerer Anteil nötig oder eine kleinere Bevölkerung. |
| 2262 | „Die 10⁵ bleiben (13.36)“ | – | 13.36 | – | ⚠ | Über Fläche und Licht: ja (Kopernikus). Über Stickstoff: nur bei fast vollständiger Rückführung (N1). In Groß: nein (S1). Zur Arbeitsteilung einer Raketenkultur mit 10⁵ siehe O.6/13.36 (10⁵ sind 20–50× weniger als jede reale Zivilisation, die Raketen erfand). Die **genetische Mindestpopulation** (Größenordnung 10³–10⁴, G) ist kein Problem: ✓. |
| 2262 | „226 km² unveränderter Ökosysteme“ | 294 − 59 − 9 | – | 226 km² | ≈ / ⚠ | Abzüglich Holzeinschlag, Wege, Gezeitenwerke usw. (Z. 2251) eher 180–200 km². Und „unverändert“ heißt bei gleichem Atemluftvorrat: auch **nicht durch Rodung oxidiert** (Z. 2258). |

##### Prüfung der Konzeption (was 13.37 nicht rechnet, aber für seine Folgerung braucht)

**N1 – Stickstoff ist der Engpass, nicht Licht und nicht Fläche (Liebig).** 13.4 legt fest: kein N₂ in der Luft, „Leben ist hier N-limitiert – jeder Eiweißkörper ist ein Bergbauprodukt“ (Z. 781), „Stickstoff ist die Währung“. Ohne N₂ gibt es **keine biologische Stickstofffixierung** (Hülsenfrüchte, Cyanobakterien), **keine Blitzfixierung** und kein Haber-Bosch-Verfahren. Neuer Stickstoff kommt nur aus der Gesteinsverwitterung.
- Bedarf: ~50 g Eiweiß je Tag (G) × 16 % N = 2,9 kg N je Kopf und Jahr → **~290 t N/a für 10⁵** (für wechselwarme Esser grob ein Viertel bis Fünftel davon, ~60–75 t).
- Bedarf des Ackers: 60–100 kg N/(ha·a) für mittlere Getreideerträge (G) auf 59 km² → **350–590 t N/a** Entzug.
- Zufuhr: Verwitterung auf der Erde ~0,8–1,4 kg N/(ha·a) (G). Selbst mit 2,7× Regen (~3,8 kg) bringt das **25–110 t N/a für das ganze Land**.
- Ohne Rückführung trüge das einen Getreideertrag von 0,05–0,15 t/ha (bei 2 % N im Korn), also **1–5 % eines irdischen Ertrags**.

Folge: 10⁵ warmblütige Esser gehen nur mit einer Kreislaufwirtschaft, die **> 80–90 %** des Stickstoffs aus Ausscheidungen und Abfällen auf die Felder zurückbringt. Bei 2,7 m Regen im Jahr (Auswaschung) und Denitrifizierung ist das sehr schwer. Das irdische Mittel der N-Nutzungseffizienz liegt bei ~40 % (G). Wechselwarme Bewohner (Z. 2244, Fall a) entspannen die Rechnung um das 4–5-Fache. Das ist **die eigentliche ökologische Grenze**, und sie folgt wirklich aus der Physik dieser Welt (keine N₂-Luft). Sie wäre die bessere Antwort auf die Frage des Spielers: Die Zivilisation ist ökologisch, weil jedes Stickstoffatom zählt. Kompost, Latrinen und Knochenmehl wären hier Staatskunst. Der Abschnitt verfehlt das, weil er den Ertrag mit irdischen Hektarzahlen schätzt, die auf Kunstdünger beruhen.

**N2 – Trophische Stufen und das Meer.** 13.37 rechnet stillschweigend mit pflanzlicher Kost. 13.5 sagt dagegen: „Muscheln, Krebse und Algen sind die verlässliche Nahrung“, „das Meer ernährt mehr als das Land“. Muscheln und Krebse stehen eine Stufe höher (Wirkungsgrad ~10 % je Stufe, G). Die Meeres-NPP der Erde beträgt ~0,17 W/m² (50 Pg C/a auf 3,6·10¹⁴ m², G). Auf 212 km² mit 1,64× Licht wären das ~60 MW, eine Stufe höher ~6 MW, davon nachhaltig fangbar vielleicht ein Viertel bis die Hälfte: **~1,5–3 MW**. Das ist ein Achtel bis ein Viertel des Nahrungsbedarfs von 10⁵ Menschen. Riffe sind lokal 10× produktiver, aber klein. Auch das Meer ist ohne N-Fixierung N-limitiert. Ergebnis: 13.37 tut gut daran, das Meer nicht einzurechnen. Dann ist aber die Aussage von 13.5 („das Meer ernährt mehr als das Land“) für 10⁵ falsch. Bei 10⁴ wäre sie möglich.

**N3 – Licht, Tag und Spektrum.** Der kurze Tag (10 min Nacht) schadet der Photosynthese nicht ✓ (13.4: „verteilt nur anders“). Das Linienspektrum ist für den Wirkungsgrad ein echtes **?**: Pflanzen, deren Pigmente auf die Fe/Mg-Linien abgestimmt sind (13.4 Punkt 7), könnten einen **höheren** Anteil nutzen als Chlorophyll im Sonnenspektrum, solange die Linien den größten Teil der Leistung tragen. Ob sie das tun, ist nicht festgelegt. Die Mittagsspitze (~1,7× Erde) liegt über der Lichtsättigung (Z. 2246).

**N4 – Boden.** Der Plan sagt nichts über Böden. Junge vulkanische Böden (13.15: „frisches Vulkangestein“) sind fruchtbar an Phosphor und Kalium, aber arm an Stickstoff und Kohlenstoff. 2,7 m Regen laugen aus. Ohne N₂ fehlt jede Humusbildung über Leguminosen. **?** für Zahlen, die Richtung zeigt aber nach unten.

**N5 – Tragfähigkeit, zusammengefasst** (Kopernikus, Land 294–303 km²):

| Grenze | trägt etwa |
|---|---|
| Fläche bei Erd-Ernte (0,195 ha/Kopf), ganzes Land | 1,5·10⁵ |
| Fläche bei 3× Ernte, 20 % Acker | 9·10⁴ |
| Fläche bei 3× Ernte, 50 % Acker | 2,3·10⁵ |
| Licht/NPP (Nahrung ≤ 5 % der NPP bei Erd-Wirkungsgrad) | ~1,5·10⁵ warmblütig, ~10⁶ wechselwarm |
| **Stickstoff, Neuzufuhr ohne Rückführung** (25–110 t N/a bei 2,9 kg/Kopf) | **~10⁴–4·10⁴** warmblütig, ~5·10⁴–2·10⁵ wechselwarm |
| Stickstoff mit 90 % Rückführung | ~10⁵–4·10⁵ (warmblütig) |

10⁵ liegt also **an** der Grenze, nicht weit darunter. Das ist für das Spiel gut: Es gibt der Kultur einen Grund, sparsam zu sein, ohne Moralismus. 13.36 (O.6) und 13.5 („eher Zehntausende“, O.2: „bei N-Mangel und ohne Feuer hoch gegriffen“) stützen dieselbe Richtung.

**N6 – Skalierung mit der Spielgröße.** Siehe Z. 2251 (S1). Nahrung, Energie und Stickstoff wachsen alle mit der Landfläche ∝ R². Die Bevölkerung ist also eine **Kopernikus-Zahl**: Groß trägt bei gleicher Ökologie ~1,6·10⁴, Mittel ~2·10³. Für die Gezeitenrechnung (T1) gilt bei festem g = 9,81 m/s² (M ∝ R², I ∝ R⁴, Zeiten ∝ √R, also Ω·ω_rel ∝ 1/R): Der Drehvorrat skaliert ∝ R³, der Energiebedarf einer flächenproportionalen Bevölkerung ∝ R². Die Zeit bis zum Stillstand wächst also ∝ R, und in kleineren Größen ist die Gezeitenfalle noch schärfer.

**N7 – Was die Bewohner sind.** Der ganze Abschnitt spricht von „Menschen“. Nach 13.4 können sie keine Warmblüter sein (4,5 kPa O₂). Bei wechselwarmen Bewohnern sinken Nahrung, Stickstoff und Atemluftverbrauch auf ~⅕. Das macht 10⁵ deutlich leichter tragbar und ist die konsistente Lesart. Der Plan sollte das entscheiden (Frage „Wer steckt im Anzug?“ in 13.4 ist offen). Sonst rechnet 13.37 mit einem Stoffwechsel, den 13.4 verbietet.

##### Wo 13.37 auf den bekannten Modellfehlern aus O.0 aufbaut

| O.0-Befund | Stelle in 13.37 | Was es für die Folgerung heißt |
|---|---|---|
| Punkt 5: Gezeiten 19,2 m statt 25,6/26 m; Resonanz bei 86 m mittlerer Tiefe; Abbremsen der Drehung in ~390 a, Gleichgewicht gegen die Luftgezeit nur behauptet | Z. 2257 „26 m Gezeitenhub“, „sauber“ | Die Zahl ist zu ersetzen. Schwerer wiegt: Weil das Drehgleichgewicht schon ohne Menschen wackelt, ist jede Gezeitennutzung ein Eingriff in die Tageslänge (T1). Die Folgerung „sauber“ kippt. |
| Punkt 2: Entweichen (λ am Boden statt an der Exobase), Haltezeiten unbegründet | Z. 2258 „Fluss mit 10³–10⁴ Jahren Verweilzeit“ | Die Zeitskala ist unsicher, vermutlich kürzer. Die Folgerung „Ökologie ist Eigeninteresse“ hält in jedem Fall, und bei kürzerem τ sogar stärker. |
| O.0a H: O₂-Säule 67 statt 459 kg/m², O₂-Bilanz geht nicht auf (Begrabung 10–100× Vulkan-CO₂) | Z. 2256 (kein fossiler Vorrat), Z. 2258 | Bei 67 kg/m² ist der Kohlenstoff in Wald und Boden dem Luftsauerstoff ebenbürtig (Rodung kostet 5–10 % der Luft). Die nötige Begrabung widerlegt „kein fossiler Vorrat“. |
| Punkt 3: Energiebilanz/Treibhaus (288 K = T_eq bei null Treibhaus) und O.6/13.35: 2,7 m Regen ohne Energiequelle | Z. 2246 „2,7× Regen“ | Der Regenfaktor ist nicht begründet. Bei echtem Treibhaus wäre es wärmer (Ertrag unbestimmt); ohne Treibhaus gäbe es kaum Verdunstung. Der Faktor 3× verliert eine seiner drei Stützen. |
| Punkt 1: Wärmekapazität der Schwerluft (Schneegrenze, Höhenstufen) | Z. 2251 implizit (Höhenzonen, Schnee über 450 m, aus 13.4) | Mit echtem c_p läge Schnee über allen Gipfeln. Dann wäre **mehr** Land nutzbar, und die Wildnis-/Ackerbilanz verschiebt sich leicht zugunsten des Ackers. Klein. |
| Punkt 4: kaltes Inneres (0,72 W/m² unbegründet, kein Magmaozean) | Z. 2256 (Reifung von Kerogen), 13.4 „frisches Vulkangestein“ als O₂-Senke und Bodenquelle | Mit kaltem Inneren gibt es unreifes Kerogen statt Öl und weniger frischen Boden. Mit 0,72 W/m² gibt es Öl in wenigen 100 m Tiefe. In beiden Fällen ist „keine Lagerstätten“ falsch. |
| O.0b / O.2: Feuer hängt am O₂-Anteil und am löschenden Trägergas | Z. 2255 | Der Schluss „kein offenes Feuer“ hält stärker. Begründung und Wortlaut („ohne Sauerstoff“) sind zu ersetzen. |
| O.0b: 250 000 lokale Jahre = 28 Erdjahre | Z. 2251 „Wachstum in 28 Erdjahren“ | Konsistent, aber für Feldfrüchte irrelevant. |

##### Was von 13.37 trägt und was nicht

**Die Arithmetik trägt fast überall.** Oberfläche, Landfläche, Dichte, die 115 GW, die 12 MW Nahrung, die Ackerflächen der Tabelle und die 226 km² Wildnis sind richtig gerechnet. Nur „59 km²“ sollte 63 km² heißen, und die Niederlande sind dichter besiedelt als 340/km². Auch das Gesamturteil, dass 10⁵ Bewohner auf dem Kopernikus-Grünhafen möglich sind, lässt sich halten. Es folgt aber nicht aus den genannten Gründen, und es liegt nicht „weit unter“ einer Grenze, sondern ungefähr **an** ihr.

**Die Kernbehauptung „das Essen ist nicht der Engpass“ ist richtig für Licht und Fläche, aber am falschen Faktor geprüft.** Der Plan hat in 13.4 selbst festgelegt, dass es keinen Luftstickstoff gibt und das Leben N-limitiert ist. Damit fallen die Ertragszahlen der Erde als Basis weg, denn sie beruhen zur Hälfte auf Kunstdünger und dazu auf Leguminosen. Neuer Stickstoff aus dem Gestein reicht ohne Rückführung für 10⁴–4·10⁴ warmblütige Esser. 10⁵ gehen nur mit einer fast geschlossenen Stickstoffwirtschaft. Das ist die eigentliche, physikalisch erzwungene ökologische Grenze. Der Plan sollte sie an die Stelle der Lichtrechnung setzen, denn sie beantwortet die Frage des Spielers viel besser: Diese Kultur ist sparsam, weil jedes Stickstoffatom aus dem Stein kommt.

**Der Vergleich mit der Erde (1 % gegen 20 %) ist falsch und trägt die Pointe des Abschnitts.** Auf der Erde essen die Menschen ~1,5 % der Land-NPP. Die ~20–25 % sind die gesamte menschliche Aneignung der Primärproduktion, und deren Gegenstück hier ist der Ackeranteil von 20 %. Der Fußabdruck dieser Zivilisation ist also relativ zur Fläche **gleich groß wie der der Menschheit**, nicht zwanzigmal kleiner. Mit irdischem Photosynthese-Wirkungsgrad (0,3 % statt 1 %) wäre der Nahrungsanteil sogar 3 %.

**Von den vier ökologischen Begründungen trägt eine wirklich, und zwar stärker als gesagt; zwei kippen.** „Kein offenes Feuer“ hält, wegen des löschenden Trägergases (nicht „ohne Sauerstoff“). Für eine Raketenkultur, die Sauerstoff durch Ausfrieren der Perfluorkarbone gewinnen und Fluor-Oxidatoren herstellen kann, gilt es aber nicht als Verbot jeder Verbrennung. „Kein fossiler Vorrat“ ist umgekehrt: Kohle und Öl entstehen, wo Organisches **nicht** verbrennt, und die O₂-Bilanz des Plans verlangt sogar das Begraben großer Kohlenstoffmengen. „Sauber aus der Flut“ ist physikalisch falsch. Gezeitenenergie wird aus der Drehung des Planeten genommen, und deren Vorrat (~1,8·10¹⁸ J relativ zur Sonne) ist so klein, dass 1 GW Gezeitenkraft die Drehung in einem halben Jahrhundert anhielte. Das ist der stärkste Einzelbefund, und er ist ein Geschenk für den Weltenbau: Diese Welt *hat* einen fossilen Brennstoff, nämlich ihren Tag. „Die Biosphäre ist die Lebenserhaltung“ stimmt, aber über einen anderen Mechanismus als „Photosynthese drosseln“. Bei der richtigen O₂-Säule (66 kg/m²) steckt im Wald und im Boden etwa so viel Kohlenstoff, wie die Luft Sauerstoff hat. Wer für 20 % Acker rodet und pflügt, verbrennt langsam 5–10 % der Atemluft, die erst in Jahrtausenden wiederkommt.

**Zwei innere Widersprüche sind leicht zu beheben, berühren aber die Grundlagen.** Erstens rechnet der Abschnitt mit dem Stoffwechsel warmblütiger Menschen (121 W, 12 MW), obwohl 13.4 Warmblüter bei 4,5 kPa O₂ ausschließt. Ein Mensch atmete dort 3,6 kPa O₂ ein, weniger als auf dem Everest. Konsistent wären wechselwarme Bewohner mit einem Fünftel des Bedarfs, und das würde alle Grenzen (Nahrung, Stickstoff, Atemluft) um denselben Faktor entspannen. Zweitens beherbergen „drei bis vier Städte zu 10 000“ nur 3–4·10⁴ Menschen, nicht 10⁵.

**Die Aussage gilt nur für Kopernikus.** In „Groß“ (49 km² Land) bräuchten 10⁵ selbst bei dreifacher Ernte 129 % des Landes. Weil Kopernikus der Standard ist, ist das zulässig, aber der Abschnitt sollte die Größe nennen.

##### Wichtigste Fehler (nach Schwere)

1. **Gezeitenenergie ist nicht sauber, sie ist die Drehung des Planeten (Z. 2257).** Der Drehvorrat relativ zur Sonne ist ~1,8·10¹⁸ J. 1 GW Gezeitenkraft hält die Drehung in ~50 Jahren an, ein 1-km²-Becken (~3 GW) in ~16 Jahren, schon 0,2 GW ändern den Tag um ~0,4 % je Jahr. Dazu ist der Hub 19,2 m (Gleichgewicht), nicht 26 m.
2. **Stickstoff, nicht Licht, ist der Engpass, und 13.37 übersieht ihn (Z. 2244–2251), obwohl 13.4 ihn festlegt.** Ohne N₂ in der Luft gibt es weder Fixierung noch Kunstdünger. Die Verwitterung liefert 25–110 t N/a für das ganze Land, 10⁵ Esser brauchen ~290 t. Die „Erde-Ernte“ als Basis ist zu optimistisch, nicht konservativ.
3. **„Kein fossiler Vorrat, weil nie verbrannt“ ist logisch umgekehrt (Z. 2256).** Lagerstätten entstehen aus *nicht* verbranntem Organischem. Die O₂-Bilanz des Plans verlangt 1,3·10⁶–1,3·10⁷ kg begrabenen Kohlenstoff im Jahr.
4. **Der Vergleich „1 % hier, ~20 % auf der Erde“ vergleicht Nahrung mit HANPP (Z. 2244, 2262).** Auf der Erde essen die Menschen ~1,5 % der Land-NPP. Der Fußabdruck ist relativ gleich groß, nicht zwanzigmal kleiner. Die Pointe „der Preis ist der kleine Fußabdruck“ kippt.
5. **Stoffwechsel warmblütiger Menschen gegen 13.4 (Z. 2244).** 4,5 kPa O₂ schließen Warmblüter aus; ein Mensch atmete 3,6 kPa O₂ ein (Everest-Gipfel 5,7). Entweder sind die Bewohner wechselwarm (dann ~⅕ der Nahrung), oder 13.4 muss weichen.
6. **„Wer die Photosynthese drosselt, verliert seine Luft“: falscher Mechanismus, richtige und schärfere Folgerung (Z. 2258).** Maßgeblich sind die Rodung und die Bodenoxidation. Bei 66 kg/m² O₂ kostet der Umbruch für 20 % Acker 5–10 % der Atemluft.
7. **10⁵ gelten nur in Kopernikus (Z. 2242–2251).** In Groß reicht das ganze Land nicht (129 %).
8. **„Drei bis vier Städte zu 10 000“ sind 3–4·10⁴, nicht 10⁵ (Z. 2260).**
9. **Die 3-fache Ernte steht auf schwachen Stützen (Z. 2246).** Die Lichtsättigung macht 1,64× Licht unterlinear. Der Regen von 2,7 m/a ist unbegründet (O.6/13.35) und laugt den Boden aus. Die N-Grenze deckelt ohnehin. Außerdem ist 190/3 = 63 km² (21,5 %), nicht 59 km² (20 %).
10. **Kleinere Punkte.** „Ohne Sauerstoff in der Luft (4,5 kPa)“ widerspricht sich selbst. „Holz, Kohle, Öl sind Baustoffe“ widerspricht dem nächsten Satz. 13.5 hat Feuer. 1 % Photosynthese-Wirkungsgrad ist ~3× der irdische Landwert. 390 W/m² sind planetar absorbiert, nicht am Boden angekommen. Die Niederlande haben 430–530/km², nicht 340. Die 77 % Wildnis lassen Holzeinschlag, Wege und Unbebaubares weg.

#### O.8 Wärmekapazität der Luft gegen echte Stoffdaten (10.12.2026)

Auftrag des Spielers: *die Wärmekapazität der Atmosphäre gegen die echten Stoffdaten prüfen.* O.0 Punkt 1 hatte das aus dem Gedächtnis geschätzt; hier steht es mit echten Daten. Skript und Ausgabe: `pruefung/o8/waermekapazitaet.py`, `pruefung/o8/ergebnis.txt`.

**Quelle der Stoffdaten.** CoolProp (Referenz-Zustandsgleichungen; c_p des idealen Gases, Dampfdruck und Verdampfungswärme aus der Sättigungslinie) für C₃F₈ (R218), C₄F₁₀ (Gao, Köster, Thol, Wu, Lemmon 2021), C₅F₁₂, O₂, SF₆, C₂F₆. Gegenprobe mit NIST-JANAF bei 298 K: SF₆ 97,07 gegen 96,88, C₂F₆ 106,4 gegen 106,3 J/(mol·K) – die Quelle stimmt dort auf 0,2 %. Die Folge C₂F₆ → C₅F₁₂ wächst je CF₂ um 41,6 / 57,0 / 26,7 J/(mol·K) statt gleichmäßig ~43; C₄F₁₀ liegt also vermutlich ~7 % hoch, C₅F₁₂ ~3 % tief. **Unsicherheit der Gemischwerte: etwa ±5 %.** An keinem Schluss unten ändert das etwas.

**Wo der Plan das schon behandelt – und welche Annahme dort steckt.** 13.12 Punkt 1: „Γ = g/c_p. Mit c_p = 4k/m (sechs Freiheitsgrade, also ein vielatomiges Gas) kommen 65 K/km heraus.“ Sechs Freiheitsgrade sind **nur Translation und Rotation** (c_v = 3k, c_p = 4k) – das Modell eines starren Moleküls, dessen Schwingungen eingefroren sind. Ein Perfluorkarbon mit 11–17 Atomen hat 27–45 Schwingungen, und viele davon (C–F-Biegungen, Gerüsttorsionen, 50–600 cm⁻¹) sind bei 288 K **voll angeregt** (kT entspricht 200 cm⁻¹). Dieselbe Annahme steckt in 13.6 Weg 2 („36 K je Skalenhöhe bei schweren vielatomigen Molekülen“), 13.7 (75 K/km), 13.8 (γ 1,33), Frage 43 (γ 1,23), 13.30 („Adiabate 65,5 K/km“ als *gehalten*), 0.6.47 / 0.6.51 / 0.6.54.1, README, erkundung.md und `src/physics/sound.ts`.

**1. c_p der Einzelstoffe (ideales Gas, J/(mol·K))**

| Stoff | M | 150 K | 200 K | 250 K | 288 K | 320 K | c_p/R bei 288 K | c_p (J/(kg·K)) | γ |
|---|---|---|---|---|---|---|---|---|---|
| O₂ | 32 | 29,1 | 29,1 | 29,2 | 29,3 | 29,5 | 3,53 | 917 | 1,396 |
| SF₆ | 146 | – | – | 84,4 | 94,6 | 102,0 | 11,4 | 648 | 1,096 |
| C₂F₆ | 138 | – | 82,5 | 95,3 | 104,2 | 111,0 | 12,5 | 755 | 1,087 |
| C₃F₈ | 188 | 93,5 | 115,0 | 132,8 | 144,9 | 154,3 | 17,4 | 771 | 1,061 |
| C₄F₁₀ | 238 | 144,8 | 168,6 | 189,4 | 202,1 | 210,8 | 24,3 | 849 | 1,043 |
| C₅F₁₂ | 288 | 154,2 | 180,3 | 207,6 | 226,8 | 241,6 | 27,3 | 788 | 1,038 |
| **Plan (4k)** | 220 | 33,3 | 33,3 | 33,3 | 33,3 | 33,3 | **4,0** | **151** | **1,333** |

**Der Plan setzt die Wärmekapazität je Kilogramm um den Faktor 5,5 zu klein an** (151 statt ~830 J/(kg·K)).

**2. Die Luft Grünhafens** (Mischung A = Stand Frage 43: 15 % O₂, Träger 64 % C₄F₁₀ / 36 % C₅F₁₂ = 256 u, Mittel 222,4 u; Mischung B = 13.13: 68 % C₄F₁₀ / 32 % C₃F₈, 222 u – beide geben auf 0,1 % dasselbe):

| Größe | Plan / Code | **echt (288 K)** | echt (220 K) |
|---|---|---|---|
| c_p | 4R = 33 J/(mol·K), 151 J/(kg·K) | **184 J/(mol·K) = 826 J/(kg·K)**, c_p/R = 22,1 | 160 J/(mol·K) = 717 J/(kg·K) |
| γ | 1,333 (Plan) / 1,23 (Code) | **1,047** | 1,055 |
| Schall | 120 → 116 m/s | **106 m/s** (293 K: 107) | 93 m/s |
| trockene Adiabate | 65 K/km | **11,9 K/km** am Boden; mit g ∝ 1/r² oben weniger (1 km: 9, 3 km: 5,7, 6,35 km: 3,2 K/km) | 13,7 K/km |
| Wärmekapazität der Säule | 458 kJ/(m²·K) | **2 526 kJ/(m²·K)** | – |
| Abkühlung in einer Nacht (234 kJ/m²) | 0,5 K | **0,09 K** | – |

Der Code ist dabei **in sich widersprüchlich**: `CP = 4k/m` gehört zu γ = 4/3, `GAMMA = 1.23` zu c_p = 5,35k. Der Kommentar „both fit“ stimmt nicht. Die Begründung „γ sinkt wegen 15 % O₂“ ist umgekehrt: O₂ (γ 1,40) **hebt** γ, hier um 0,004.

**3. Das Temperaturprofil** (Trockenadiabate mit c_p(T) und g(z) = g₀·(R/(R+z))², hydrostatischer Druck, 288 K und 0,3 bar am Boden, Wasser mit 80 % relativer Feuchte als Spur; S = Partialdruck/Sättigungsdampfdruck):

| Höhe | T | p | S(C₄F₁₀) | S(C₅F₁₂) | S(H₂O) |
|---|---|---|---|---|---|
| 0 m | 288,0 K | 30,0 kPa | 0,086 | 0,159 | 0,80 |
| 305 m | 284,5 K | 23,0 kPa | 0,074 | 0,141 | 0,77 |
| 430 m | 283,2 K | 20,7 kPa | 0,070 | 0,134 | 0,76 |
| 620 m | 281,2 K | 17,8 kPa | 0,065 | 0,126 | 0,74 |
| 1 000 m | 277,6 K | 13,4 kPa | 0,056 | 0,111 | 0,72 |
| 1 500 m | 273,4 K | 9,6 kPa | 0,047 | 0,097 | 0,70 |
| 3 000 m | 263,3 K | 4,3 kPa | 0,032 | 0,071 | 0,74 |
| 6 350 m | 248,9 K | 1,3 kPa | 0,019 | 0,049 | 0,88 |

- **0 °C liegt bei ~1,5 km** im globalen Mittel (Plan: Schneegrenze 430 m, „29 K unter dem Meer“). Die höchsten Gipfel (550–724 m) sind nur **7–9 K** kälter als das Meer, nicht 38–47 K. *(Hier stand zuerst „an den Polen bei ~0,6 km, Schnee nur auf polnahen Gipfeln“ – das setzte den Breitenterm aus 0.6.65 voraus, und den widerlegt O.9: die Pole sind höchstens ~1 K kälter.)* **Schnee gibt es bei 288 K nirgends.**
- 219 K (die C₄F₁₀-Wolkendecke) und 190 K (C₃F₈-Schleier) werden in der ganzen Luft bis 6,35 km **nicht** erreicht (tiefster Wert 249 K).

**4. Der eigentliche Befund: gehobene Luft kondensiert nicht.** Beim Aufsteigen fallen Druck und Sättigungsdampfdruck beide mit der Temperatur. Der Druck fällt mit d ln p/d ln T = c_p/R, der Sättigungsdruck mit L/(RT) (Clausius-Clapeyron). Gehobene Luft nähert sich der Sättigung nur, wenn **L/(RT) > c_p/R**. Auf der Erde ist c_p/R = 3,5 und L/(RT) für Wasser ≈ 19 – deshalb gibt es Wolken. Hier ist c_p/R = **22,1**:

| Stoff | T | L (kJ/mol) | L/(RT) | gegen c_p/R = 22,1 |
|---|---|---|---|---|
| C₃F₈ | 236 K | 19,8 | 10,1 | kondensiert **nicht** beim Heben |
| C₄F₁₀ | 250 / 271 K | 24,8 / 23,2 | 11,9 / 10,3 | **nicht** |
| C₅F₁₂ | 288 K | 27,3 | 11,4 | **nicht** |
| H₂O (Wasser) | 288 / 273 K | 44,4 / 45,0 | 18,6 / 19,8 | **nicht** |
| H₂O (Eis) | 260 K | 51,1 | 23,6 | knapp ja |

Die Tabelle in Punkt 3 zeigt es direkt: S fällt für das Trägergas mit der Höhe immer weiter (0,16 → 0,05), und für Wasser fällt sie bis ~1,5 km (0,80 → 0,70). Erst oben, wo g und Γ klein werden und Eis die höhere Sublimationswärme hat, steigt sie wieder; gesättigte Bodenluft (S 1,0) erreicht Sättigung erst bei ~5,5 km. **Konvektion und Hebung an Bergen machen in dieser Luft keine Wolken und keinen Regen.** Kondensieren kann es nur bei Abkühlung *ohne* Druckabfall: Strahlungskühlung der Luft, kalter Boden, Mischung zweier Luftmassen – also Nebel, Hochnebel, Nieselregen, Reif, nicht Quellwolken.

**5. Was das trifft (Reichweite):**

- **13.12 Punkte 1, 2, 5, 9, 11:** Die Höhenleiter (Wasserwolken 305 m, Schneegrenze 430 m, C₄F₁₀-Decke 1,06 km, C₃F₈-Schleier 1,48 km, „hier endet die Adiabate“) und „die Tropopause ist der Wolkenrand“ fallen alle. Die Strahlungsgrenze (τ = 1 bei 3,7–4,5 km) bleibt die einzige Obergrenze der Konvektion.
- **13.35 (Regen):** „Landregen aus Schichtwolken, ausgelöst durch die Bänder und die Berge“ fällt. Orografische Hebung *trocknet* die Luft relativ. 2,7 m/a Regen, „Wälder überall“ und die dreifache Ernte aus 13.37 hängen daran. Die Verdunstung von 195 W/m² braucht eine Senke, und die gibt es nur über Strahlungskühlung. Das ist eng und reicht weit.
- **13.6 Weg 2, 13.7, Frage 20, Frage 37 (`deck` 200 K), 13.8 (Schall 120), Frage 43 (γ 1,23), 13.30 („Adiabate 65,5 K/km gehalten“), 13.35 (Schall 115 → 109 m/s)**, README (65 / 47 K/km), erkundung.md (Schnee bei 450 m, 620-m-Berg 38 K kälter).
- **Code:** `sound.ts` (`GAMMA`, `CP`, Schall 116 → 106 m/s, die Mach-Zahlen ~9 % höher), die Temperaturanzeige (Adiabate 65 → ~12 K/km), `clouds.ts`/`deck`/`deckLow` (physikalisch nicht begründet), die Klangskala `Sound.setAir` (Verhältnisse bleiben ähnlich, weil γ überall ~1,05 ist). Glutstein (500 K) und Dünenkamm (200 K): dieselbe Luft, also Γ ≈ g/c_p mit c_p(T) – Glutstein ~8 K/km statt 47, Dünenkamm ~9 K/km statt 40.
- **13.12 Punkt 5 und 13.35 (Nacht, Breite):** Die Luft ist thermisch noch träger als gedacht (0,09 K je Nacht). Die senkrechte Spanne ist jetzt klein (7–9 K bis zum Gipfel), und die waagerechte auch (O.9: ~1 K in der Luft): **das Klima ist weder eine Höhenlage noch ein Breitengrad – der Planet hat überall fast dieselbe Temperatur.** *(Hier stand zuerst „eher ein Breitengrad“; das hat O.9 widerlegt.)*

**6. Was eng ist und was nicht** (nach der Regel der Enge):

- **Eng × weit:** c_p folgt zwingend aus der Wahl „schwere Luft aus großen Molekülen“. Mittlere Masse ~220 u mit gewöhnlichen leichten Atomen (C, F) heißt viele Atome, und viele Atome heißen viele Schwingungen, also c_p/R ≈ 20. **Das ist keine Stellschraube, sondern eine Kopplung.** Wer die Luft aus C₄F₁₀/C₅F₁₂ behält, behält γ ≈ 1,05, Γ ≈ 12 K/km und „keine Hebungswolken“.
- **Die Hebel, falls die steile Abkühlung und die Wolken bleiben sollen** (nur aufgezählt, nicht entschieden):
  1. **Wenige schwere Atome statt vieler leichter.** Die Wärmekapazität hängt an der Zahl der Atome, nicht an der Masse. Xe (131 u, c_p/R = 2,5, 72 K/km bei der Skalenhöhe von Xe) war in Frage 23 verworfen; Metallhexafluoride (WF₆ 298 u, MoF₆ 210 u, 7 Atome, c_p/R ≈ 13–15 – *Wert nicht nachgeschlagen*) brauchen seltene Metalle. 13.13 hat sie deshalb verworfen.
  2. **Die Luft leichter machen** (C₃F₈/C₂F₆, c_p/R 12–17): dann kondensiert Wasser beim Heben knapp, aber die Skalenhöhe und λ ändern sich – Folgen für das Entweichen (O.0 Punkt 2).
  3. **Die neue Physik annehmen:** flache Adiabate, kaum Höhenkälte, Nebel- und Strahlungsklima statt Quellwolken, Schall ~106 m/s. Das ist ein *anderes* Wetter, kein schlechteres – und ein echter Fund für den Spieler („die Berge sind nicht kalt“, „Wolken entstehen hier nicht beim Aufsteigen“).
- **Locker:** die genaue Mischung (A oder B ändert nichts), ±5 % in c_p, die genaue Oberschicht-Temperatur.

**Kurz:** Ja, die Wärmekapazität stand schon im Plan (13.12 Punkt 1). Sie ist dort aber mit eingefrorenen Schwingungen gerechnet: c_p = 4k statt ~22k je Molekül. Mit den echten Stoffdaten wird aus 65 K/km etwa 12, aus 116 m/s 106 m/s, aus γ 1,23 1,047 – und die Luft kann beim Aufsteigen weder Wasser- noch Fluorkohlenstoff-Wolken bilden.

#### O.9 Wasserkreislauf und Pol–Äquator-Gefälle mit der echten Wärmekapazität (10.12.2026)

Auftrag des Spielers: *den Wasserkreislauf durchrechnen* – und die Frage, ob die Pole dann nicht ohnehin kaum kälter wären als der Äquator. Skript und Ausgabe: `pruefung/o9/wasserkreislauf.py`, `pruefung/o9/ergebnis.txt` (Stoffdaten wie O.8). **Geschätzt** und nicht nachgeschlagen sind: die Austauschzahl Boden–Luft (1,5·10⁻³), die Wärmeleitfähigkeit (0,012 W/(m·K)) und die Dampfdiffusion (3,1·10⁻⁵ m²/s) im PFC-Gas, die Schichtung N der Troposphäre und die graue Strahlung (ein τ für alle Wellenlängen).

**1. Die Pole sind kaum kälter – die Vermutung des Spielers stimmt.**

| Breite | 0° | 15° | 30° | 45° | 60° | 75° | 90° |
|---|---|---|---|---|---|---|---|
| absorbierte Sonne im Jahresmittel (W/m²) | 478 | 463 | 419 | 352 | 269 | 206 | 190 |

Der Antrieb ist da: 288 W/m² Unterschied zwischen Äquator und Pol, wie auf der Erde. Die Luft gleicht ihn aber fast vollständig aus. Drei unabhängige Wege führen zum selben Ergebnis:

- **Zeitskalen.** Die Luft braucht 5,4 Erdtage, um sich durch Strahlung umzustellen. Der Wind trägt sie in **33 Minuten** vom Äquator zum Pol. Das Verhältnis liegt bei ~250; auf der Erde (Strahlungszeit ~1 Monat, Weg 10 000 km) liegt es bei ~5. Die Luft sieht außerdem nur das Jahresmittel: Ein Umlauf dauert 59 Minuten.
- **Energiebilanzmodell** (diffusiver Transport): ΔT = ΔQ / (B + 6·C·D/a²), mit der Säule C = 2,53 MJ/(m²·K) und a = 6 350 m.

  | Mischung D (m²/s) | 30 | 100 | 300 | 1 000 | 3 000 | 10 000 |
  |---|---|---|---|---|---|---|
  | ΔT Äquator–Pol | 22 K | 7 K | 2,5 K | 0,8 K | 0,25 K | 0,08 K |

  Die 16 K des Codes (0.6.65: 296 → 280 K) verlangen D ≈ 40 m²/s, also eine Mischung von 1 cm/s über 3 km. Das ist praktisch stehende Luft. Setzt man selbstkonsistent an (Wirbel aus dem thermischen Wind: 2,8 m/s je K Gefälle, Deformationsradius ~2,6 km), kommt **ΔT ≈ 0,3–1 K** heraus.
- **Hadley-Zelle** (Held–Hou): Die „Planetengeschwindigkeit“ Ωa ist nur 22 m/s (Erde: 465). Schon 5 K Gefälle ergeben eine thermische Rossby-Zahl von 1,4: Die Hadley-Zelle reicht dann bis zum Pol, wie auf Venus und Titan. Für die *Temperatur* ist Grünhafen trotz 30-Minuten-Drehung ein **langsamer Dreher**. 13.12 Punkt 6 (Rossby 0,29, „die Drehung bestimmt die Strömung“, Bänder) gilt für den Wind auf kleinen Skalen, nicht für die Wärme.

**Am Boden** bleibt etwas übrig. Die Sonne heizt den Boden, nicht die Luft, und der Boden gibt die Wärme mit ~17 (fühlbar) + ~15 (feucht) + ~3 W/(m²·K) (Strahlung) an die Luft ab. Bei gleichförmiger Luft ist der Boden im Jahresmittel am Pol kälter als am Äquator: **feuchtes Land ~8 K, nackter Fels ~14 K** (die bodennahe Luft liegt dazwischen). Das **Meer** zeigt **~0 K**: Die Gezeitenströme (4 m/s, 10-Minuten-Takt) mischen 86 m Wasser über ~400 m Hub.

> **Ergebnis:** Die freie Luft ist überall auf **~1 K** gleich warm, das Meer ebenso. Nur Landböden an den Polen sind einige Kelvin kühler. Mit den 7–9 K zum höchsten Gipfel (O.8) heißt das: **Grünhafen hat überall fast dieselbe Temperatur.** Der Breitenterm ±8 K aus 0.6.65 (`latFactor`) und „Pol–Äquator 10–20 K“ aus 13.12 Punkt 5 halten nicht. Die Basis auf 15° S liegt nicht 5 K über dem Mittel. Wer 20–25 °C will, muss die **globale** Temperatur heben (Albedo oder Treibhaus, Punkt 2), nicht die Breite.

**2. Der Strahlungshaushalt: Treibhaus und Kühlung der Luft.** Ein Wasserkreislauf braucht eine Luft, die Wärme ins All abstrahlt. Kondensieren heißt Wärme freisetzen, und die muss irgendwohin. Ohne Strahlungskühlung der Luft gibt es im Gleichgewicht keinen Regen. Gerechnet ist ein graues Strahlungs-Konvektions-Gleichgewicht: Sonne am Boden, Infrarot mit optischer Tiefe τ₀ ∝ pⁿ (n = 1: gleichmäßig gemischter Absorber, n = 2: druckverbreitert), Troposphäre auf der **echten** Adiabate.

Entscheidend ist κ = R/c_p = **0,045** (Erde 0,286). Die Bodentemperatur folgt T_Boden ≈ T_Abstrahlung · (p_Boden/p_Abstrahlung)^κ, und mit κ = 0,045 wächst sie mit τ nur sehr langsam.

| n | τ₀ | T_Boden bei Albedo 0,3 | Albedo für 288 K | Konvektionsfluss F_c (= Kühlung der Luft) bei 288 K | 50 % der Kühlung unterhalb von |
|---|---|---|---|---|---|
| 1 | 0,5 | 296 K | 0,37 | 151 W/m² | 0,7 km |
| 1 | 1 | 302 K | 0,42 | 215 W/m² | 0,9 km |
| 1 | 3 | 315 K | 0,52 | 247 W/m² | 1,9 km |
| 1 | 10 | 332 K | 0,62 | 207 W/m² | 4,4 km |
| 1 | 31 / 61 (Weltblatt) | 348 / 358 K | 0,70 / 0,74 | 168 / 147 W/m² | 8,5 / 12,8 km |
| 2 | 0,5 | 292 K | 0,34 | 183 W/m² | 0,4 km |
| 2 | 1 | 295 K | 0,37 | 261 W/m² | 0,6 km |
| 2 | 3 | 302 K | 0,42 | 310 W/m² | 1,1 km |
| 2 | 31 | 318 K | 0,54 | 257 W/m² | 3,1 km |

- **Korrektur zu O.0 Punkt 3:** Mit der echten Adiabate führt das Weltblatt-τ von 31–61 zu **318–358 K**, nicht zu 350–550 K. Der Widerspruch zu 288 K bleibt, ist aber kleiner. **20–25 °C bekommt man bei Albedo 0,3 mit einer schwachen IR-Trübung (τ₀ ≈ 0,5–1).** Das ist ein sauberer Weg zum Wunsch aus 13.35, ohne Breitenterm.
- **Eine Tropopause in 0–6 km gibt es nicht.** In allen Fällen liegt sie bei ≤ 2 % des Bodendrucks, also weit draußen in der verdünnten Hülle, die der Code bei 6,35 km abschneidet. Die „Strahlungsgrenze bei 3,7–4,5 km“ (13.12 Punkt 2) und die Schichtentabelle (13.12 Punkt 11) fallen. Für das Entweichen (O.0 Punkt 2) heißt das: Die Konvektion reicht bis in die äußerste Hülle.

**3. Wie viel Regen.** Der Regen folgt aus der Energie: P = (latenter Anteil) · F_c / L.

- **Latenter Anteil:** Für feuchte Flächen ist Δ/(Δ+γ) = **0,47** (Erde 0,63), nach Priestley–Taylor 0,59 (Erde 0,79, passt zur Erde). Die schwere Luft trägt fühlbare Wärme besser, weil ρc_p = 2 300 J/(m³·K) ist, doppelt so viel wie auf der Erde.
- **Regen: 1,0–2,3 m je Erdjahr** über alle Fälle. Plausibel (n = 1, τ₀ 1–3) sind **1,3–1,9 m/a**. Die 2,7 m/a aus 13.35 liegen über allen Fällen; „2,7-mal die Erde“ wird **„1,3- bis 2-mal die Erde“**.
- **Wasserdampf:** 5,6 % der Luftmoleküle bei Sättigung, weil die Luft nur 0,3 bar hat. Die Säule ist 11–14 mm (die 14 mm aus 13.35 stimmen). Der Dampf bleibt **2–4 Erdtage** in der Luft (13.35: zwei).
- **Auftrieb:** Wasserdampf mit 18 u in einer 222-u-Luft. Gesättigte Luft ist **5,2 % leichter** als trockene, das wirkt wie **15 K Erwärmung** (Erde: 3 K). **Feuchte ist der stärkste Auftrieb dieser Welt:** Feuchte Luft steigt, trockene sinkt – stärker, als Temperaturunterschiede es könnten.

**4. Wo Wolken entstehen.** Gehobene Luft entfernt sich von der Sättigung (O.8). Mit 80 % Feuchte am Boden ist S: 0,80 (0 km), 0,72 (1 km), 0,71 (2 km), 0,74 (3 km), 0,78 (4 km), 0,86 (6 km). Gesättigt wird gehobene Luft erst über Eis, und nur wenn sie am Boden schon gesättigt war: ab **~4,6 km**. Bis zur Sättigung muss bodennahe Luft bei gleichem Druck um **~3,4 K** abkühlen.

Daraus folgt eine andere Wolkenwelt als auf der Erde:

- **Wolken entstehen, wo die Luft durch Strahlung abkühlt, nicht wo sie steigt.** Bei schwacher IR-Trübung (τ₀ ≤ 3) liegt die Hälfte der Kühlung in den untersten 0,4–1,9 km. Dort bilden sich **Schichtwolken, Hochnebel und Nebel**, wie die Stratocumulus-Decken über irdischen kalten Meeren: oben gekühlt, von oben her durchmischt. Die Wolke kühlt, das Wasser fällt aus, die entfeuchtete Luft wird schwerer und sinkt. Die Abwinde kommen aus der Wolke, nicht von unten.
- **Bei starker Trübung (τ₀ ≳ 10)** liegt die Kühlung bei 4–13 km. Dann wären die Wolken hohe Eisschleier in der verdünnten Hülle, und der Regen fiele durch Kilometer trockener Luft.
- **Ob der Regen ankommt** (geschätzte Stoffwerte, S = 0,7 unter der Wolke): Tropfen von 0,05 mm verdunsten nach 20 m, von 0,2 mm nach 0,7 km, von 0,5 mm nach 3,7 km, von 1 mm erst nach 13 km. Die schlechte Wärmeleitung des PFC-Gases bremst das Verdunsten um ~80 %. Aus niedrigen Schichtwolken (0,5–1,5 km) kommt also **Niesel und feiner Regen** an. Aus hohen Schleiern kommen nur große Tropfen an, der Rest verdunstet unterwegs (Fallstreifen).
- **Keine Quellwolken, keine Gewitter** – jetzt aus einem anderen Grund als in 13.35: Steigende Luft trocknet aus, statt zu kondensieren. **Kein Schnee** bei 288 K, nirgends.

**5. Was das trifft.**

- **13.12:** Punkte 2, 5 (Pol–Äquator 10–20 K), 9 (Höhenleiter), 10 (Jet über der Wolkendecke bei 2–4 km) und 11 (Schichten).
- **13.35:** Die Breite ist nicht der Grund für 15 °C an der Basis. Regen fällt nicht als „Landregen, ausgelöst durch Bänder und Berge“, sondern als Niesel aus strahlungsgekühlten Schichtwolken. 2,7 m/a werden 1,3–1,9 m/a. Der Satz „auf Salzlauf … Nebel und Tau“ gilt jetzt für **Grünhafen**.
- **13.37:** Die dreifache Ernte stützt sich unter anderem auf 2,7× Regen, also auf eine schwächere Stütze.
- **13.4:** Wälder „überall“: Der Regen reicht für Wälder (1,3–1,9 m/a, ohne Winter), verteilt sich aber nach Nebel und Wolkenlage, nicht nach Gebirgen. Es gibt keinen Regenschatten hinter Bergen.
- **Code:** `latFactor` (0.6.65) ist physikalisch falsch. `deck` und `deckLow` sind als Höhen nicht begründet: Die Schicht läge bei ~0,5–2 km, wo die Strahlungskühlung sitzt, und wäre **eine** Wasserdecke, nicht drei Decken. Die Temperaturanzeige fällt mit ~12 K/km (O.8).
- **erkundung.md:** Schnee bei 450 m, kalte Berge – beides fällt.

**6. Nebenbefund: Salzlauf kann seinen Ozean nicht halten.** Dieselbe Rechnung mit 3 bar und T_eff = 81 K gibt einen Boden von 99 K (τ₀ = 10), 117 K (τ₀ = 127), 133 K (τ₀ = 10³) und 177 K (τ₀ = 10⁵). Der „Venus-Faktor 3,18“ aus 13.23 gilt für CO₂ (κ ≈ 0,2), nicht für eine Luft mit κ = 0,045. Der Treibhauseffekt einer PFC-Luft ist mit jeder Trübung zu schwach für einen flüssigen Ozean bei 81 K. Schlimmer noch: Bei 100–150 K hat C₄F₁₀ einen Dampfdruck von wenigen Pa (3,2 Pa bei 150 K). **Eine 3-bar-PFC-Luft würde auf Salzlauf ausfrieren.** Das betrifft 13.23 (Klima, Luft, Ozean), 13.34 (Frost aus der Luft) und 13.35 (Salzlauf). Ein eigener Abschnitt ist nötig, enge × weite Stelle.

**7. Kurz.** Grünhafen ist ein Planet **ohne Temperaturgegensätze**: überall ~gleich warm, Gipfel 7–9 K kälter, Pole ≤ 1 K (Luft) bis einige K (Landböden). Sein Wetter ist ein **Feuchtewetter**: Feuchte Luft steigt, Wolken entstehen durch Abstrahlung als Schichtwolken und Nebel, und es fällt **Niesel, 1,3–1,9 m im Erdjahr**. Es gibt weder Schnee noch Gewitter noch Regenschatten. Die Temperatur stellt man über die globale Bilanz ein, und schwache IR-Trübung (τ₀ ≈ 0,5–1) gibt die gewünschten 20–25 °C.

#### O.10 Der Aufbau der Luft vom Meer bis nach außen – und warum sie nicht hält (10.12.2026)

Frage des Spielers: *Wie baut sich die Atmosphäre von Meereshöhe bis zur äußeren Exosphäre auf?* Gerechnet mit der echten Wärmekapazität (O.8), g ∝ 1/r² und dem Strahlungs-Konvektions-Gleichgewicht aus O.9. Skript und Ausgabe: `pruefung/o10/aufbau.py`, `pruefung/o10/ergebnis.txt`. **Geschätzt** sind der Stoßquerschnitt (1,3·10⁻¹⁸ m²) und, im energiebegrenzten Fall, der Anteil der Sonne, der den Wind treibt.

**1. So sähe die Luft aus, wenn sie ruhen könnte** (Adiabate von 288 K / 0,3 bar nach außen; nach O.9 reicht die Konvektion bis 10–16 km, also gilt die Adiabate im ganzen Bereich):

| r | Höhe | T | p | g | Skalenhöhe | λ (lokal) |
|---|---|---|---|---|---|---|
| 1,00 R | 0 | 288 K | 30 000 Pa | 9,81 | 1,10 km | 5,8 |
| 1,25 R | 1,6 km | 273 K | 9 130 Pa (30 %) | 6,28 | 1,62 km | 4,9 |
| 1,50 R | 3,2 km | 262 K | 3 980 Pa (13 %) | 4,36 | 2,25 km | 4,2 |
| 2,0 R | 6,3 km (`top`) | 249 K | 1 340 Pa (4,5 %) | 2,45 | 3,8 km | 3,4 |
| 3,0 R | 12,7 km | 235 K | 426 Pa (1,4 %) | 1,09 | 8,1 km | 2,4 |
| 3,6 R | 16,5 km | 231 K | 286 Pa (1,0 %) | 0,76 | 11,4 km | 2,0 |
| 10 R | 57 km | 215 K | 76 Pa | 0,10 | 82 km | 0,8 |
| ∞ | – | **206 K** | **39 Pa** | 0 | – | 0 |

- Die Luft wird nach außen **nicht dünn**: Die Skalenhöhe wächst mit r², weil g fällt, und die Adiabate kühlt kaum (O.8). Bei 2 R – dort schneidet der Code ab – stehen noch 4,5 % des Bodendrucks.
- **Es gibt keine Exobase.** Bei 24 km (13.12 Punkt 7: „Exobase bei 3,8 R“) ist die freie Weglänge 6,5 µm gegen eine Skalenhöhe von 12 km – das Gas ist dicht und stößt.
- **Die Adiabate endet bei T∞ ≈ 206 K mit 39 Pa Restdruck im Unendlichen.** Eine Hülle mit Restdruck im Unendlichen kann nicht ruhen (Parker 1958): Sie strömt ab.

**2. Der Kern: Die Luft enthält mehr Wärme, als sie zum Entweichen braucht.**

- Wärmeinhalt am Boden c_p·T = **2,4·10⁵ J/kg**. Bindung an den Planeten GM/R = **6,2·10⁴ J/kg** – ein Viertel davon.
- Je Molekül: Die Bindung ist λ·kT = 5,8 kT, der Wärmeinhalt c_p·T = 22 kT. Eine konvektive (adiabatische) Luft ist nur gebunden, wenn **λ > c_p/k**. Die PFC-Luft hat 5,8 < 22: **nicht gebunden**. Zum Vergleich: N₂ auf der Erde 731 > 3,5; Xenon 3,4 > 2,5 und Radon 5,8 > 2,5 wären adiabatisch gebunden.
- **Die Schwingungen sind ein Wärmespeicher, und der bezahlt die Flucht.** Steigende Luft wandelt ihre innere Wärme in Lageenergie um, ohne dass sie Energie von außen braucht.
- **Der Bondi-Radius** (wo die Fluchtgeschwindigkeit gleich der Schallgeschwindigkeit ist) liegt bei 18–23 km = **2,9–3,6 R**. Die Konvektion reicht nach O.9 bis 2,7–3,5 R, also **bis an den Bondi-Radius**. Dort liegt noch ~1 % der Luft.

**3. Wie schnell sie geht.**

| Ansatz | Verlust | Luft (1,55·10¹² kg) weg nach |
|---|---|---|
| Parker-Wind, isotherm ab der Tropopause (240/235 K) – obere Schranke, braucht Wärmezufuhr | 1,2·10¹⁰ kg/s | ~2 Minuten |
| energiebegrenzt, die ganze absorbierte Sonne (2·10¹¹ W) hebt Gas | 3,2·10⁶ kg/s | 6 Erdtage |
| … 1 % der Sonne | 3,2·10⁴ kg/s | 1,5 Erdjahre |
| … 0,01 % der Sonne | 3,2·10² kg/s | 150 Erdjahre |

Die Wahrheit liegt irgendwo zwischen der oberen Schranke und dem energiebegrenzten Fall. Der Speicher der Luft selbst reicht für ihre ganze Masse (Punkt 2), also ist der erste Abfluss **nicht** energiebegrenzt. **In jedem Fall ist es geologisch ein Augenblick.** Zum Nachliefern bräuchte es 10²–10⁶ kg/s Ausgasung. Alle Vulkane der Erde geben ~10⁴ kg/s, auf einer 10⁶-mal größeren Fläche.

**4. Wohin sie geht.** Das abströmende Gas bleibt dicht bis weit hinaus: Bei 400 kg/s wird es erst bei ~900 km stoßfrei, bei 4·10⁴ kg/s bei ~10⁵ km. Grünhafens Hill-Radius ist 34,8 km. Die Luft verlässt den Planeten also **als Strömung** und würde sich als **Gasring entlang der Bahn um die Sonne** verteilen – wie Ios Torus, nur neutral und aus Fluorkohlenstoff. Eine Exosphäre im üblichen Sinn gibt es nicht.

**5. Was das heißt (Regel der Enge).** Das ist die engste Stelle des ganzen Weltenbaus, und sie reicht in alles: Flug, Schall, Wetter, Leben, Atmung, Schwere Luft „im ganzen Universum“ (13.10).

- O.0 Punkt 2 hatte das Entweichen schon als ungelöst markiert, damals mit der Annahme einer **kalten** Oberschicht (150–200 K). Mit der echten Wärmekapazität gibt es diese kalte Oberschicht nicht: Die Konvektion trägt die Wärme bis an den Bondi-Radius.
- Die Haltezeiten des Plans (0,6 / 6,6 / 91 Mio Jahre, 13.8, 13.12, 13.14, 13.19), „Luft als Fluss“ mit 50 Luftmassen in 4,6 Mrd Jahren (13.14) und die Exobase bei 3,8 R (13.12 Punkt 7) fallen.
- **Der Grund liegt nicht in einer einzelnen Zahl, sondern in der Kombination:** G ×1000 auf einem 6-km-Körper gibt GM/R = 6,2·10⁴ J/kg. Das ist **1 000-mal weniger als auf der Erde**, aber die Wärme je kg Luft ist dieselbe wie auf der Erde. Jedes Gas mit vielen Atomen trägt dann mehr Wärme als Bindung.
- **Die Hebel**, nur aufgezählt:
  1. **Größerer Planet:** GM/R ×3,8 bindet die Luft adiabatisch – R 12,4 km bei gleicher Dichte (g 19 m/s²) oder R 24 km bei gleichem g (Dichte 1 450 kg/m³). Für Jahrmilliarden bräuchte es mehr, weil λ an der Oberschicht ≳ 20–30 sein muss.
  2. **Einatomiges Gas** (Xe, Rn): adiabatisch gebunden, aber mit λ 3,4–5,8 für Jahrmilliarden zu leicht, außer die Oberschicht ist sehr kalt. Dazu die Probleme aus O.8 (Häufigkeit, Radioaktivität).
  3. **Eine Weltsetzung,** die Gas bindet oder ersetzt (eine Anomalie mit Preis, wie die Sonne), oder die Luft ausdrücklich als **dauernder Zustrom** aus einer Quelle, deren Mechanismus offen bleibt (Enge 5, Mechanismus Kulisse, wie Frage 56).
  4. **Keine Luft:** Grünhafen als luftlose Welt. Das wirft Flug, Schall, Wetter und Leben über den Haufen.

#### O.11 Anomalös stabiles Radon (ASR) gegen größere Planeten (10.12.2026)

Vorschlag des Spielers: Weil die PFC-Luft ein Planet ohne Temperaturgegensätze ist (O.8, O.9) **und** nicht gebunden ist (O.10), wird **anomalös stabiles Radon (ASR)** zum Schwergas. Die Alternative sind viel größere Planeten („Ein kleines bisschen größer“, 26 km). Skript und Ausgabe: `pruefung/o11/asr.py`, `pruefung/o11/ergebnis.txt`. **Radondaten aus dem Gedächtnis** (Siedepunkt 211 K, Schmelzpunkt 202 K, 18,1 kJ/mol, Atomdurchmesser 0,44 nm), nicht nachgeschlagen. Der Anteil der Uran-Kette bis Rn an der Wärme (44 %) ist eine Schätzung.

**1. Die Luft mit ASR** (288 K, 0,3 bar):

| Mischung | M | c_p/R | γ | Schall | Γ trocken | Skalenhöhe | λ | gebunden (λ > c_p/k)? |
|---|---|---|---|---|---|---|---|---|
| reines ASR | 222 | 2,50 | 1,67 | 134 m/s | 105 K/km | 1 100 m | 5,8 | ja (2,3×) |
| ASR 85 % + O₂ 15 % | 194 | 2,65 | 1,61 | 141 m/s | 86 K/km | 1 261 m | 5,0 | ja (1,9×) |
| ASR 70 % + O₂ 15 % + N₂ 15 % | 164 | 2,80 | 1,55 | 150 m/s | 69 K/km | 1 485 m | 4,3 | ja (1,5×) |
| ASR 60 % + O₂ 15 % + N₂ 25 % | 145 | 2,90 | 1,53 | 159 m/s | 59 K/km | 1 683 m | 3,8 | ja (1,3×) |
| *PFC (O.8)* | *222* | *22,1* | *1,05* | *106 m/s* | *12 K/km* | *1 100 m* | *5,8* | *nein (0,26×)* |

Ein einatomiges Gas speichert kaum Wärme. **Der Abfluss aus O.10 verschwindet**, und die trockene Abkühlung ist steil. Mit dem Anteil leichter Gase lässt sie sich zwischen ~60 und 105 K/km einstellen.

**2. Die Höhenleiter: Wasser macht sie mild, Trockenheit steil.** Wasser kondensiert beim Heben wieder (L/RT ≈ 19 ≫ c_p/R ≈ 2,7): Quellwolken, Regen, Regenschatten und Gewitter sind wieder möglich. Weil die Luft so wenig Wärme fasst, bestimmt die Verdunstungswärme des Wassers die feuchte Adiabate.

| Mischung, Boden | Wolkenbasis (80 % Feuchte) | 0 °C | Gipfel 724 m | ASR kondensiert |
|---|---|---|---|---|
| 85/15, 288 K | ~50 m | **550 m** | 270 K | ab 4,8 km (151 K) |
| 85/15, 296 K | ~50 m | 1 140 m | 280 K | nicht unter 6 km |
| 60/15/25, 288 K | ~70 m | 770 m | 274 K | – |
| 60/15/25, 296 K | ~75 m | 1 640 m | 283 K | – |

- **Feuchte Luft kühlt mit ~25–30 K/km ab, trockene mit 60–105.** Trockene Gebirge sind kalt, feuchte mild. Daraus entstehen Biome nach Feuchte *und* Höhe.
- **Die Wolkenbasis liegt sehr tief** (50–75 m bei 80 % Feuchte, über trockenem Land höher). Die Berge stecken oft in Wolken.
- **20–25 °C am Meer und Schnee auf 724-m-Gipfeln gehen zusammen – aber nur bei trockenerer Luft oder höherem Druck.** *(Hier stand zuerst „schließen sich aus“; das galt nur für 80 % Feuchte bei 0,3 bar. Nachgefragt vom Spieler.)* Der Grund: Bei 0,3 bar ist gesättigter Dampf bei 23 °C **9 % der Luft**, und jedes kondensierende Prozent heizt die wärmearme ASR-Luft um ~20 K. Gesättigt aufsteigende Luft kühlt deshalb nur mit ~20–30 K/km ab, trockene mit 60–105. ASR 85/15, Meer 296 K:

  | Druck | Feuchte | Wolkenbasis | 0 °C | 500 m | 724 m |
  |---|---|---|---|---|---|
  | 0,3 bar | 80 % | 50 m | 1 140 m | +10 °C | +7 °C |
  | 0,3 bar | 50 % | 150 m | 640 m | +3 °C | −1 °C |
  | 0,3 bar | 30 % | 260 m | 320 m | −4 °C | −9 °C |
  | 0,6 bar | 50 % | 150 m | 500 m | 0 °C | −6 °C |
  | 1,0 bar | 80 % | 50 m | 620 m | +4 °C | −3 °C |
  | 1,0 bar | 50 % | 150 m | 420 m | −3 °C | −12 °C |

  Höherer Druck verdünnt den Dampf und macht die feuchte Abkühlung steiler. Der Druck steht im Code nur für die Instrumente (`p0`) und ist damit eine freie Stellschraube.
- **Oben fällt Radon selbst aus** (Gefrierpunkt 202 K): Wo die Luft kälter wird, gibt es eine Radon-Reifschicht oder Radon-Schnee. Dünenkamm (200 K) hätte Radon-Polkappen wie der Mars CO₂-Kappen.

**3. Pol und Äquator mit ASR.** In der freien Luft bleibt es bei **~0,5–1,6 K**: Der Planet ist klein, der Wind braucht 33 Minuten zum Pol. Aber die Luft fasst nur 0,35–0,5 MJ/(m²·K) (PFC: 2,5) und koppelt kaum an den Boden: fühlbar nur ~2 W/(m²·K), weil ρc_p klein ist. **Landböden folgen deshalb fast nur der eigenen Sonne**: Äquator gegen Pol bis **~15 K** (feuchter Boden) bzw. **~60 K** (nackter Fels) – das sind obere Schätzungen. **Eiskappen auf polarem Land sind damit plausibel**, das Meer bleibt durch die Gezeiten überall gleich warm. Auch Tag und Nacht schwanken am Boden stärker.

**4. Woher ASR kommt: Uran-238 zerfällt über Rn-222 und bleibt dort stehen.** Das ist der stärkste Punkt. Jeder Zerfall von U-238 endet als ein ASR-Atom. Die Anomalie ist nur **ein stabiles Nuklid**, ihre Herkunft ist gewöhnliche Radioaktivität.

| Systemalter | zerfallenes Uran | nötiges U heute (für 0,3 bar) | Wärme daraus (Kette bis Rn) | Nachlieferung heute |
|---|---|---|---|---|
| 2,5 Mrd a | 32 % | 576 ppm des Planeten | 0,28 W/m² | 495 kg/a |
| 4,6 Mrd a | 51 % | 262 ppm | 0,13 W/m² | 225 kg/a |

Dasselbe Uran liefert ein Fünftel bis zwei Fünftel der 0,72 W/m², die der Plan braucht (O.0 Punkt 4 fand bei Erdgehalt nur 4·10⁻⁵). Thorium (Th-232 → Rn-220) gäbe mehr Gas und mehr Wärme, wenn auch Rn-220 stabil ist – das ist zu entscheiden. Der Preis: 10⁴-mal das Uran der Erde, also eine **uranreiche Wolke** (r-Prozess, Kilonova). Das ersetzt die Fluor-/AGB-Geschichte (13.13, 13.21): U und Th entstehen im r-Prozess, nicht in AGB-Sternen. Und es **erklärt 13.10 besser als Fluor**: Jeder uranhaltige Fels gibt ASR ab, schwere Luft ist überall dort, wo Gestein altert.

**5. Was ASR nicht löst: den langsamen Verlust über Jahrmilliarden.** λ am Boden bleibt 5,8. Gegen den Jeans-Verlust an der Exobase (bei ~1,15 R) muss die Oberschicht kalt sein:

| Haltezeit | Exobase kälter als | λ_exo |
|---|---|---|
| 1 Mio a | 192 K | 7,5 |
| 100 Mio a | 112 K | 12,8 |
| 2,5 Mrd a | 87 K | 16,4 |
| 4,6 Mrd a | 84 K | 17,0 |

Die Nachlieferung (225–495 kg/a) hält die Luft nur, wenn sie Milliarden Jahre bleibt. **Bei Kopernikus braucht ASR eine Oberschicht von ≤ 85–110 K** – so kalt wie bei Pluto, wo HCN kühlt. Radon selbst strahlt nicht. Das geht nur mit einer Sonne, die **kaum EUV** gibt (ihr Spektrum ist ohnehin frei, 13.20), und mit Spurenkühlern (CO₂, H₂O, O₃). Das ist eine Entscheidung mit Preis, keine sichere Folge.

**Der Hebel dagegen ist die Größe** (gleiches g, Dichte ∝ 1/R). Für 4,6 Mrd a mit ASR braucht es, je nach Temperatur der Oberschicht:

| Oberschicht | nötiges GM/R | Radius | Dichte |
|---|---|---|---|
| 150 K | ×1,75 | 11,1 km | 3 160 kg/m³ |
| 200 K | ×2,35 | 14,9 km | 2 360 kg/m³ |
| 250 K | ×2,9 | 18,6 km | 1 890 kg/m³ |

**6. Größere Planeten ohne ASR** („Ein kleines bisschen größer“: R 26 km, g 9,81, Dichte **1 350 kg/m³** – Eis, kein Fels): λ = 23,7. Die PFC-Luft ist adiabatisch knapp gebunden und hält gegen Jeans-Verlust sicher. **Aber die Abkühlung bleibt 12 K/km**, weil sie an c_p hängt, nicht an der Größe. Es gibt also weiter keinen Schnee, keine Höhenstufen, kaum Pol-Äquator-Gefälle und keine Regenwolken (O.9). **Größe allein löst nur die Hälfte**, und sie macht Grünhafen zu einem Eiskörper.

**7. Was ASR kostet** (Regel 0: jede Anomalie braucht eine Erklärung und einen Preis):

- **Kernphysik:** ein stabiles Nuklid (Rn-222; Rn-220/219 offen). Folgen: Die U-238-Kette endet bei Rn, es gibt kein radiogenes Pb-206 und kein Polonium aus U-238 (U-Pb-Datierung anders, eine Wissenschaftskette). Radon ist **nicht** radioaktiv, also nicht krebserregend. 13.13 hatte neue Kernphysik als Fundament abgelehnt; ASR ist die schmalste Form davon.
- **Narkose (Schätzung):** Xenon betäubt ab ~0,7 bar, Radon ist fettlöslicher. 0,25 bar ASR wären für irdische Menschen wahrscheinlich narkotisch, die Bewohner sind angepasst. Für Besucher ein Fund.
- **Umschreiben:** 13.13 (Fluor-Welt, Flussspat, PFC-Wolken, S–F-Signatur), Frage 43, 13.12, 13.35, 13.21 (Wolke), Schall und `GAMMA` im Code (134–159 m/s), Skalenhöhe je nach O₂/N₂-Anteil (1 100–1 700 m, `scaleHeight`), Wolkenhöhen.
- **Salzlauf** (81 K) bleibt ungelöst: Radon gefriert bei 202 K.
- **Glutstein** (500 K, λ ~3): Seine Luft geht weiterhin.

**Entschieden (10. Dezember 2026, Frage 59): ASR und ein UV-schwacher Stern.**

**Kurz:** ASR löst den Abfluss, bringt Höhenstufen, Schnee, Quellwolken, Regenschatten und polare Eiskappen zurück und erklärt Herkunft und Nachlieferung der Luft über das Uran, das der Plan für die Wärme ohnehin braucht. Offen bleibt der **Jeans-Verlust über Jahrmilliarden**: entweder eine sehr kalte Oberschicht (≤ 85–110 K, Sonne ohne EUV) als Entscheidung, oder ein mäßig größerer Grünhafen (R 11–15 km). Größere Planeten ohne ASR bringen die Temperaturgegensätze nicht zurück.

#### O.12 Die gewählte Mischung: 1 bar, 20 % O₂, Rest ASR (10.12.2026)

Vorschlag des Spielers (Frage 59): **1 bar, 20 % O₂, ~80 % ASR, nur Spuren von N₂ und anderen Gasen.** Ob auch Rn-220/219 stabil sind, bleibt bewusst offen, bis es eine wichtige Folge hat. Skript und Ausgabe: `pruefung/o12/mischung.py`, `pruefung/o12/ergebnis.txt`. Die Diffusion von O₂ in Rn ist **geschätzt** (Chapman–Enskog, σ₁₂ = 0,36 nm), ebenso die Oberschicht (150 K) und die Flammentemperatur.

**1. Die Luft.** M = 184 u, c_p/R = 2,71, γ = 1,59. **Schall 144 m/s** (288 K) bzw. 146 m/s (296 K). Trockene Abkühlung **80 K/km**. Skalenhöhe 1 327 m (Code heute 1 099). λ = 4,8, gebunden mit Faktor 1,8. **Dichte am Boden 7,7 kg/m³** (6,4× Erde; der Plan hatte 2,78). O₂-Partialdruck **20 kPa**, wie auf Meereshöhe der Erde.

**2. Die Höhenleiter bei 1 bar** – der Wunsch „warmes Meer und Schnee auf den Gipfeln“ geht auf:

| Meer | Feuchte | Wolkenbasis | 0 °C | 550 m | 724 m | ASR fällt aus ab |
|---|---|---|---|---|---|---|
| 15 °C | 80 % | 50 m | 344 m | −8 °C | −15 °C | 2,3 km |
| **20 °C** | 80 % | 54 m | **524 m** | −1 °C | **−7 °C** | 2,8 km |
| 20 °C | 50 % | 160 m | 356 m | −7 °C | −14 °C | 2,4 km |
| **23 °C** | 80 % | 54 m | **658 m** | +3 °C | **−2 °C** | 3,1 km |
| 23 °C | 50 % | 164 m | 450 m | −3 °C | −10 °C | 2,6 km |

- **Bei 20–23 °C am Meer liegt die Schneegrenze bei 350–660 m**, die Gipfel (724 m) sind verschneit, trockene Ketten tiefer hinab.
- **Neu: Das Hauptgas selbst kondensiert.** Radon siedet bei 211 K. Bei 0,8 bar Partialdruck erreicht die Adiabate seinen Taupunkt schon in **2,3–3,1 km Höhe**. Darüber liegt eine **Radon-Wolkendecke**, aus der Radon-Schnee fällt und auf dem Weg nach unten wieder verdampft. Oberhalb folgt die Temperatur der Sättigungslinie (dT/dz ≈ −M g T/L ≈ −24 K/km). Radon gefriert bei 202 K, dort wird aus Tropfen Reif. **Das ist die Wolkendecke aus dem Hauptgas, die der Plan mit C₄F₁₀ wollte – jetzt physikalisch begründet**, und zugleich eine Kältefalle: Sie hält die Oberschicht kalt (gut für Frage 59).

**3. Uran und Wärme: 1 bar passt genau zur Wärme, die der Plan braucht.** Für 1 bar ASR (5·10¹² kg Rn) braucht es heute:

| Systemalter | Uran heute | Wärme daraus (Kette bis Rn) |
|---|---|---|
| 2,0 Mrd a | 2 480 ppm | 1,21 W/m² |
| 2,5 Mrd a | 1 900 ppm | 0,93 W/m² |
| **3,0 Mrd a** | **1 520 ppm** | **0,74 W/m²** |
| 4,6 Mrd a | 870 ppm | 0,42 W/m² |

Bei einem Systemalter von ~3 Mrd Jahren (13.28 schlägt 2–3 Mrd vor) liefert **dasselbe Uran, das die Luft gemacht hat, genau die 0,72 W/m²** aus 13.15. Luftmenge, Wärmefluss und Alter hängen damit an einer Zahl. **Neue Stellschraube:** Thorium. Bei irdischem Th/U (~4) käme ~2,5-mal so viel Wärme dazu. Die Wolke muss also **thoriumarm** sein, oder der Wärmefluss wird 2–3 W/m². Das ist zu entscheiden.

**4. Pol und Äquator bei 1 bar.** Die Luft fasst 1,25 MJ/(m²·K) und koppelt fühlbar mit 7 W/(m²·K) an den Boden. Landböden am Pol sind bis ~12 K (feucht) bzw. ~30 K (Fels) kälter als am Äquator (obere Schätzung). Die freie Luft bleibt ≤ 1–2 K. Zusammen mit der steilen Abkühlung reicht das für **polare Eiskappen auf Land und Hochlagen**.

**5. Sauerstoff ist ein Strom, kein Vorrat.** O₂ ist leicht (λ_O₂ ≈ 0,7) und entweicht diffusionsbegrenzt: ~2·10⁻⁹ kg/(m²·s). Die O₂-Säule (355 kg/m²) reicht **~5 000 Jahre**. Die Photosynthese muss netto **~70 g O₂/(m²·a)** nachliefern. Das passt zu 13.4 (O₂ als Fluss, 10³–10⁴ Jahre Verweilzeit). **Folge:** Jedes entweichende O₂ lässt seinen Kohlenstoff reduziert zurück, ~27 g C/(m²·a) – rund hundertmal die Kohlenstoffablagerung der Erde. **Es entstehen Kohle- und Öllager.** 13.37 („kein fossiler Vorrat“) dreht sich damit um.

**6. Feuer brennt wieder – und heißer.** 20 kPa O₂ sind irdisch. Der Verdünner Radon trägt aber je Molekül weniger Wärme als N₂ (2,5 statt 3,5 k), die Flammen werden also **heißer** und brennen leichter als auf der Erde (geschätzt einige hundert K mehr). **13.37 („Es gibt kein Feuer“) und die Folgerungen daraus fallen:** kein Ruß, keine Industrie ohne Verbrennung, Ökologie ohne Absicht. Dafür ist der Widerspruch „Warmblüter bei 4,5 kPa O₂“ (O.7 Punkt 5) gelöst.

**7. Für irdische Besucher:** 0,8 bar Radon betäuben. Xenon wirkt schon ab ~0,7 bar, Radon ist fettlöslicher (Schätzung). Die Bewohner sind angepasst. Wer landet, braucht eine Maske – nicht wegen Gift oder Strahlung, sondern wegen Narkose.

**8. Was im Code folgt** (noch nicht gebaut): `sound.ts` (M 184, γ 1,59 → 144 m/s), die Abkühlung (80 K/km trocken, feucht flacher – im einfachsten Fall ein Mittelwert ~40–50 K/km), `scaleHeight` (1 327 m bei Kopernikus statt 1 099, also 543 statt 450 bei Groß), `p0` 100 000, die Wolkenhöhen (Wasser ab ~50–150 m, **Radon-Decke bei ~2,5–3 km**), der Breitenterm `latFactor` (für die Luft ≤ 1–2 K; die Unterschiede liegen am Boden), und die Dichte: Sie ist 2,8× so groß wie bisher angenommen. Weil das Flugmodell mit dem handgesetzten `drag` rechnet, ist das eine Entscheidung (ändern oder als „gefühlt richtig“ lassen).

---

## Knotenhistorie der Weltkarte, Abschnitt 2.2 (vollständig, Stand 19. Dezember 2026 vor der Entschlackung)

Wortgleich aus [weltkarte.md, 2.2](weltkarte.md#22-die-knoten-stand-13-dezember-2026-nach-den-spielentscheidungen-und-519-massstab-1100) übernommen, bevor die Knoten-Tabelle nur noch Stand und Quelle zeigt (Roadmap 1.2). Die Geschichte der Zellen steht hier; die aktuellen Werte stehen in der Weltkarte.

### 2.2 Die Knoten (Stand 13. Dezember 2026, nach den Spielentscheidungen und 5.19, Maßstab 1:100)

E = Enge, R = Reichweite, P = E × R. Stufe nach 1.2. „zu prüfen“ heißt: hing an G = 1000× oder an einem geänderten Knoten und ist noch nicht neu gerechnet. **Entscheidung** heißt: Die Physik ist gerechnet, der Spieler wählt.

**Fundament**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| G0 | **Spielrahmen**: kleine, selbst gebaute Raketen kommen weit – **3–4 km/s** reichen für Grünhafens Bahn, seine Monde und die Nachbarplaneten; **spät (Stufe 7, größere gebaute Raketen) 4–5 km/s** für Glutstein samt Landung, die Riesen samt Mond (3,4–4,7 km/s vom Ballon aus, 5.26) und die fernen Ziele (Mischung aus KSP und Outer Wilds, keine riesigen Raketen). **Der Ballon bleibt der Anfangsweg ins All** (G1); der Bodenstart (2,2–3,3 km/s bis in die Bahn, je nach Masse) ist möglich, lässt aber kaum Δv für die Reise und gilt als Meisterleistung guten Baus. **Der Rahmen gilt für den Hinweg** (Frage 87, 19. Dezember 2026); der Rückweg ist eine eigene Bauaufgabe (Ballon als Rückkehr-Modul, Stufen am Ziel lassen, später Tanken vor Ort) | – | 5 | – | D | – | F2, F7, Z1, Code | **Spieler, 11. Dezember 2026; am 12. Dezember von 2–3 auf 3–4 km/s (spät 4–5) angehoben**, Ballon bleibt Anfangsweg. Der Falke ist provisorisch; später werden Fluggeräte aus Teilen gebaut. **Spieler, 19. Dezember 2026:** Rahmen = Hinweg (Nachtrag 7 E) |
| G1 | **Start von Grünhafen: Ballon als erste Stufe.** Die erste haltbare Bahn liegt bei **~80–100 km Höhe** (492 m/s; g fällt nach oben stark, die Luft reicht weit hinaus); ideal ohne Verluste 1,05 km/s. Vom Boden: 3,0–3,3 km/s (0,3 t), 2,5–2,7 (2 t), 2,2–2,4 (10 t) – Staudruck 2–6× realer Raketen, Düse verliert bei 10 bar 14–38 % Schub. **Ab Ballon in 8 km: 1,1–1,2 km/s** (4 km: 1,3–1,7; 12 km: 1,04–1,07). Ballon für 2 t auf 8 km: 2 600–3 600 m³ Wasserstoff (Ø 17–19 m), der in 1 % O₂ nicht brennt | 4 | 5 | 20 | **B** | G0, L2 | Hüpfer, Ballon, Fahrzeuge, Code | **Spieler, 11. Dezember 2026**; blind geprüft (5.21). Heikel: Druck in 8 km hängt um ×3 am unbekannten Temperaturprofil (L3); Zündung unter dem Ballon; 222 K in der Höhe. Rückkehr: Eintritt mit 0,8–2 km/s in engem Korridor, bis 15 g, 14–450 kW/m²; der Stoß in Xenon wird schon bei 2 km/s 7 000–12 000 K heiß und leuchtet – ein Hitzeschild ist nötig |
| F1 | G = 100 × wirklich | – | 5 | – | D | – | alles | Frage 62 (vorher 1000×) |
| F2 | Grünhafen: R 63,5 km, g 9,81, ρ 5 530 kg/m³, v_esc 1,12 km/s, Bahn 0,79 km/s | – | 5 | – | D | F1, G0 | alles | Frage 62; **bestätigt 11. Dezember 2026 als „vorerst“** – wird fest, wenn der Rest passt. 127 km fällt am Δv (Abflug ~1,75 km/s), 12,7 km bräuchte zwei Anomalien (Sonne, Luft) |
| F3 | c = 3·10⁸ m/s (echt) | 1 | 5 | 5 | D | – | Funk, Sternwind | Frage 55 |
| F4 | **Der Stern ist ein Leuchtkörper (Anomalie)**: **2,96 Erdmassen** – weit unter jedem Fusionsstern (bei G = 100× ab 25–35 Erdmassen) –, sonnenartiges Spektrum (~5 500 K), Radius ~15 700 km, am Himmel ~0,75°, Leuchtkraft 1,6·10²³ W. Grünhafen läuft mit **7 km/s** in **25 d** um ihn (a 2,41·10⁹ m) | – | 5 | – | D (Anomalie) | F1, G0 | F5, F6, F7, P2, alle Temperaturen | **Spieler, 11. Dezember 2026** (wie die Sonne in KSP; Punkt 7 km/s, 25 d gewählt am selben Tag, 5.21). Grund: Ein Fusionsstern ließe Grünhafen mit 40–46 km/s laufen; Reisen zwischen normal verteilten Planeten kosteten dann mehrere km/s. Ersetzt den „sonnenartigen Fusionsstern“ (5.12, 5.17) |
| F5 | Energie des Leuchtkörpers: ~0,3 % seiner Ruheenergie je Mrd a | 1 | 3 | 3 | D / bewusst offen | F4 | – | eigene Rechnung 11. Dezember 2026. Der Vorrat reicht; der Umwandlungsweg bleibt ein Rätsel der Welt (wie früher Frage 56) – ein Forschungsziel im Spiel |
| F6 | **XUV und Wind**: Der Leuchtkörper hat keine Korona – Licht unter ~145 nm (XUV und fernes UV bis 145 nm) am Planeten ≲ 4·10⁻⁴ W/m², kaum Wind, keine aktive Phase | 4 | 5 | 20 | D (Teil von F4; folgt seit 19. Dezember 2026 aus dem Spektrum) | F4 | L1, L4, F10, B4 | **Spieler, 11. Dezember 2026.** Die zuerst gewählte Dehnung „schwache Korona eines Fusionssterns“ ist in der Anomalie F4 aufgegangen: eine Abweichung statt zwei. Bei ≲ 4·10⁻⁴ W/m² (Grenze der Wärmeleitung 4,3·10⁻⁴, 5.19) hält schon die Wärmeleitung reiner Xenonluft die Oberschicht kühl (5.19). **Spektrum (Spieler, 19. Dezember 2026):** Planck 5 500 K im Sichtbaren, **4 500 K unter 200 nm** (`T_UV`, `planetBandFluxA` im Weltblatt 2); damit Licht < 145 nm 1,2·10⁻⁴ W/m², unter dem Deckel; fernes UV 130–175 nm 0,013 statt 0,44 W/m² |
| F7 | **Das System um den Leuchtkörper** (5.21): Glutstein 0,4 a₀ · heiße Schwester 0,7 a₀ (**Probe**) · Grünhafen 1 a₀ mit zwei Monden · kalte Schwester 1,9 a₀ · Gürtel 2,6 a₀ · **erster Riese 4,4 a₀ (1,77·10²² kg)** · **zweiter Riese 8,5 a₀ (5,3·10²¹ kg; Probe, der ferne Zwerg als sein Mond)**, ein Jupiter-Saturn-artiges Paar (Massenverhältnis 3,3). Riesen sind **kalte Mini-Neptune**: innen R 1 350 km, ~1 720 kg/m³, an den Wolken 65 m/s², Flucht 13 km/s; außen R 900 km (Vorschlag, Frage 77; bei 1 350 km wäre er mit 515 kg/m³ unmöglich), 44 m/s², Flucht 9 km/s; ein Gasriese im Jupiter-Sinn wäre bei G = 100 × 0,11 des Leuchtkörpers (5.25). Grünhafens Monde: Synchronbahn 590–780 km, Roche-Grenze 80–155 km, stabil bis ~4 600–5 800 km | 5 | 5 | 25 | **B** (Riesen: Probeeinstellung, 13. Dezember 2026; offen: kleiner Mond) | F1, F4, G0 | Ziele, Ringe, Code | **Spieler, 11. Dezember 2026**; blind geprüft (5.21). **Riese 1 bei 4 a₀ setzte kalte Schwester auf 3:1 und Gürtel auf 2:1** (5.21, 5.22 blind). **Probeeinstellung der Riesen, Spieler, 13. Dezember 2026, nach 5.25 (eigen und blind):** innen μ₁ = 10⁻³ bei **4,4 a₀**, außen μ₂ = 3·10⁻⁴ bei **8,5 a₀**, Exzentrizität der Riesen 0,03 mit gegenüberliegenden Perihelen, Neigungen 0,3° und 0,9°; Grünhafen e ≤ 0,019, kalte Schwester e ≤ 0,072 und i ≤ 2,0° (5.27, 20 Anfangswinkel), 4 Mio a regelmäßig. **Zu prüfen:** Langzeit 1 Mrd a, Eisgürtel (18 % bei 12–15 a₀ angeregt), Gürtel auf 5:2 (2,39 a₀) und 7:3 (2,50 a₀) statt 2:1 (2,77 a₀), Kältefalle (Frage 76), Radius des äußeren Riesen (Frage 77). Reisekosten gerechnet (5.26), kalte Schwester geprüft (5.27). **Spieler, 19. Dezember 2026 (Frage 88):** die **kalte Schwester ist trocken** (Setzung; eine kalte Wüste wie ein Mars, aber größer und mit Xenonluft; Grund in der Welt offen, F10 legt eher Wasser nahe); die **heiße Schwester verliert ihr Xenon und trägt einen sichtbaren Xenon-Schweif** (nicht gerechnet) |
| F8 | Alter: Planet ~1 Mrd a, Galaxis alt (Panspermie); **alte Kruste ~800 Mio a muss erhalten sein** | 2 | 4 | 8 | D | – | A1, P3, L9 | Spieler, 11. Dezember 2026 |
| F9 | Hauptgas: **Xenon** (echt stabil, aus dem r-Prozess-Gipfel, milderes Wetter, friert erst unter 219 K); **entschieden 11. Dezember 2026**, Radon bleibt formal Alternative | 5 | 5 | 25 | D | U3 | alles an der Luft, Code | 5.13 blind: Radon hält besser, Xenon ist glaubhafter in der Herkunft. 5.15–5.17 rechnen alle mit Xenon |
| F10 | **Ankunft der Luft** (~0,1 % der Planetenmasse): **natives Xenon** – Grünhafen entsteht aus Material mit 120–460× dem Xenon, das solares Gestein mitbrächte (~0,24 % des Silikats); das Xenon gast früh aus dem Inneren aus | 5 | 5 | 25 | **D (Anomalie**, Folgen B) | F9 | A1, L9, L4, F7 | **Spieler, 12. Dezember 2026** als Setzung, **19. Dezember 2026 als Anomalie** (Durchsicht 8, 3.5): Das Problem ist das Festhalten, nicht die Häufigkeit – echtes Gestein hält 10⁻¹¹ bis 3·10⁻⁶ des Xenons, auch eine Galaxis mit 10³× Xenon verlangte 10–50 % Einfang aus dem Nebel. Xenon hängt darum **nicht mehr an U3**. Einschläge liefern die Menge nicht (5.22 blind). Folge (5.16): Das Xenon gast in den ersten ~10 Mio a aus, und ohne aktive Phase des Sterns bleibt es. Das Material bringt auch Kohlenstoff und Wasser mit, ist aber **trockener als CI-Chondrite** (Setzung zu A1, 19. Dezember 2026). Die kalte Schwester ist trotzdem trocken (Setzung, F7) |
| A1 | **Die dichte Luft ist mindestens 0,5 Mrd a alt, höchstens so alt wie der Planet** (~1 Mrd a); sie entstand mit dem frühen Ausgasen des nativen Xenons (F10) | 5 | 5 | 25 | D (Folgen B) | F8, F10, L9 | L9, L4, P2, Meer, Leben, Erzählung | **Spieler, 19. Dezember 2026** (Phase 0, Schritt 0.4; vorher „so alt wie der Planet“, 12. Dezember). **Getragen von:** (1) einem **Vorrat an Oxidationskraft** im Gestein, gezählt als **Redox-Bilanz** (mol O₂-Äquivalent aus Karbonat und Wasser, minus Lava, minus begrabenem organischem C; Spieler, 19. Dezember 2026, ersetzt „~3,5 % C, CI-Niveau“ vom 13. Dezember); das Material ist **trockener als CI** (CI-Wasser gäbe ~7 km Meer); **gerechnet 19. Dezember 2026** (Frage 84, `redoxCarbonNeed`, `redoxAge` im Weltblatt): mit Wasser 9·10¹⁶ kg (je kg H₂O 0,889 kg O₂) trägt CI-Kohlenstoff (3,5 %) die 1-%-Luft bei Lava 0,3 kg/s ~1,36 Gyr; 0,5 Gyr brauchen bei Lava 3 kg/s 1,2 % C, bei 6 kg/s 1,9 %; 1 Gyr bei 6 kg/s 5,2 % C (über CI). **Gesetzt (Spieler, 19. Dezember 2026):** das Wasser wird über die Zeit verbraucht wie in L4 (keine Doppelzählung mit dem Meeresverlust); (2) **Lava ≲ 3 kg/s** O₂; (3) dem Meer, das schwindet (L4). Die **Sauerstoff-Geschichte** (O₂ ~0,1 % bis vor ~300 Mio a) ist erlaubt, nicht nötig. Frühere Rechnung ohne Wasser (Nachtrag 7 B): konstant 1 % O₂ trägt mit CI-Kohlenstoff 0,5–1 Mrd a; mit Wasser (s. o.) deutlich länger. Ein Dauerstrom von außen trägt nicht (5.24). **Funde:** „früher mehr Wasser“, „Mondschutt im Gestein“, Kalk und Karst, Schwarzschiefer und Graphit (~4·10¹⁶–8·10¹⁶ kg begrabener C, je nach Alter). **Zu prüfen:** P2 (der Tag folgt dem schwindenden Meer, 5.23), B9 (Tiere mit Vogellungen erst seit ~100–300 Mio a nur mit der Sauerstoff-Geschichte), Xenon-Exobase (≲ 270 K) |

**Luft und Klima (Grünhafen)**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| L0 | ~10 bar, 99 % Hauptgas, 1 % O₂ (10 kPa), **CO₂ 0,1–1 %** | – | 5 | – | D | F9 | L1–L9, S1, T1 | Frage 62; CO₂-Spanne aus 5.17 Punkt 3 (noch nicht entschieden) |
| L1 | **Halten des Xenons**: Oberschicht muss ≲ 280 K (± 20) bleiben | 5 | 5 | 25 | D (über F6); **Heizbilanz gerechnet (Nachtrag 7 A), blinde Prüfung offen** | F6, L0, **P2, L5** | ob es die Luft gibt | 5.18 eigen, **5.19 blind: ohne Dehnung hebt die Oberschicht schon ab XUV ~0,002–0,003 W/m² ab** (10 % fort in 0,6 Mio a bei 0,004; 2–50 Tsd. a bei 0,03–0,2). Mit F6 (≲ 4·10⁻⁴) hält sie durch Wärmeleitung kühl. Ionenabtrag dann ≲ Budget (Xe⁺-Bildung 0,016–0,05 kg/s gegen 0,055 kg/s). Ein Magnetfeld ist nicht nötig. **Nachtrag 7 A (Abschätzung A, 13. Dezember 2026):** F6 deckelt alles Licht < 145 nm; fernes UV (~0,04 W/m² gemittelt) wird tief absorbiert und ist tragbar, es macht den atomaren O (≈ 1–2 %), der kühlt; die Wellen der thermischen Flut (0,008–0,26 W/m² am Boden) tragen nur, wenn sie bei Dichten über ~10¹⁸ m⁻³ gedämpft werden und höchstens 0,009 % des Flusses die Oberschicht erreichen (**Setzung W, Spieler, 13. Dezember 2026**). Tragbar bei CO₂ 0,3 %, O 1 %: 1,3·10⁻⁴ (10¹⁷) bis 0,11 W/m² (10¹⁹); ohne O 10–300× weniger. Blinde Prüfung offen (Frage 83). **Stand 19. Dezember 2026 (Spektrum 4 500 K, O aus dem Photolyse-Gleichgewicht, `pruefung/r3/heizung-A/README_O.md`):** x(O) ≈ 2 % bis ~10¹⁷ m⁻³, darüber ∝ 1/n; tragbare Zusatzheizung bei 10¹⁸ m⁻³ 3,3·10⁻⁴ (rf 10) bis 1,1·10⁻³ W/m² (rf 0,1), belastbar. Bei 10¹⁹ und 6·10¹⁹ m⁻³ **offen** (Löser findet keinen sicheren 270-K-Übergang). Setzung W bleibt in der Fassung vom 13. Dezember; ob sie für 10¹⁹ m⁻³ und dichter reicht, steht in der Eingangsliste (Spieler, 19. Dezember 2026: hier nicht weiterrechnen) |
| L2 | Gas Xenon 10 bar: 58 kg/m³, Schall ~170 m/s, Skalenhöhe 1,86 km, trocken 61–65 K/km, feucht 35–40 K/km, Troposphäre ~2–2,5 km (**Dichte, Schall und Skalenhöhe gelten für ~270–285 K; bei 305–320 K sind es ~50 kg/m³, ~180 m/s, ~2,0 km – neu zu rechnen**) | 4 | 5 | 20 | B | L0, F9 | L3, S1, P2 | 5.13 (Stufe C), 5.17 Punkt 3 (line-by-line). Der Code hat noch 1 bar / 184 u (Stufe A für den alten Stand) |
| L3 | Wetter und Höhe: einige hundert m Gelände = ~10 K kälter, Xenonwolken an der Tropopause | 4 | 4 | 16 | C | L2, L5 | Gelände, Biome, Karte | 5.13, 5.15; Schneegrenze für 305–320 K neu zu rechnen; die Radon-Werte (Wolken ab 120 m) gelten nicht mehr |
| L5 | **Klima**: Mittel 305–320 K, Albedo 0,45–0,58 bei 0,1–1 % CO₂ (A ≈ 0,47 + 0,035·log₂(CO₂/0,1 %)); CO₂-Hebel +45–65 K; Runaway ab ~330 W/m² absorbiert; Tag–Nacht 2–5 K | 4 | 5 | 20 | B | F4, L0, P2 | L3, L8, B1 | 5.15 blind, 5.17 Punkt 3. Die Oberschicht braucht kein CO₂ mehr (F6), unten darf es wenig sein. Mit 4–6-h-Tag ist der Tag–Nacht-Unterschied noch kleiner als gerechnet |
| L8 | Hydrat: Gleichgewicht **291,9 K bei 10 bar** (Sugahara 2016, Gl. 1; Messwert 291,5 ± 1; Meerwasser ~290,3 K), +1 K/km Tiefe | 3 | 5 | 15 | **A** (Kurve) / B (Folgen) | L0, L5 | L0, Klima | 5.17 Punkt 1, Messdaten. Kälteste Meeresfläche ≳ 290 K – bei L5 erfüllt. **An Land (Abschätzung C, Nachtrag 7 C):** Hydratgrenze 0,23–0,50 km; Hydratgletscher oberhalb halten das Xenon im Gleichgewicht, wenn höchstens ~3 % der Kugel über 0,35 km liegen (Frage 85). **Gletscher-Abschluss (Spieler, 19. Dezember 2026): Modell (a), Hydrat fließt wie Eis, H ≈ 300 m** – Setzung, die Flächenregel bleibt; Modell (b) (Oberseite im Gleichgewicht, Blindtest C Lauf 2) ist verworfen, obwohl die Zähigkeit von Hydrat eher dickere Gletscher nahelegt. Der Radonsee (Frage 62) legt den Druck nicht fest (5.13) |
| L9 | **Spurengase**: CO₂ 1,2–2,1·10⁵ a, O₂ 0,7–1,3·10⁵ a, zusammen ~10 kg/s Verlust; Nachschub aus der Provinz (P3) und vom Leben; **Kohlenstoff reicht ~100–600 Mio a beim bisherigen Vorrat; für ~1 Mrd a mit ≥ 1 Gew.-% C in der Schale und der O₂-Geschichte (A1, 5.23)** | 5 | 5 | 25 | B | P1, P3, A1 | L4, L5 | 5.16 blind, 5.17 Punkt 2, 5.19 bestätigt (~10 kg/s, O₂ ~80 Tsd. a, CO₂ ~130 Tsd. a). Mit der schwachen Korona entweichen sie vermutlich langsamer (nicht gerechnet) |
| L4 | O₂ und Wasser: O₂ aus Fotosynthese spaltet Wasser; entweicht O, ist **das Meer in 30–260 Mio a verbraucht** (5.23, korrigiert); bezahlt CO₂ den O₂, wächst der Kohlenstoffbedarf | 4 | 4 | 16 | B | L9, A1 | B7, Meer | 5.17 Punkt 2. Bei Luft von ~1 Mrd a (A1, 12. Dezember 2026) **schwindet das Meer** über die Zeit: früher viel mehr Wasser (9·10¹⁶ kg ≈ 1,8 km global), heute das flache Meer (~2,7·10¹⁵–1,4·10¹⁶ kg, M1); das Wasser selbst entweicht nicht (≥ 10¹⁰ a). Rate und Restzeit: 5.23 (blind bestätigt): bei L = 10⁸ kg O₂/a ist das heutige Meer in 30–470 Mio a leer, 1 Mrd a Luft trägt nur mit L ≲ 5·10⁶ oder mehr Wasser; **B7 verlangt ≥ 7–8 kPa O₂, ein niedrigerer O₂-Anteil scheidet aus** |
| L6 | Pol–Äquator, Tag–Nacht: 2–5 K | 2 | 3 | 6 | B | L5, P2 | Eiskappen, Biome | 5.17 Punkt 3 |
| L7 | Regen, Wasser in der Luft | 3 | 3 | 9 | zu prüfen | L2, L5 | Wälder, Erosion | für Xenon nicht gerechnet |
| M1 | **Meer: flach** – Becken auf 30–70 % der Fläche, mittlere Tiefe ~180–400 m (Tag 4–6 h, Frage 79; langsamste Eigenschwingung ~2–3 h) | 4 | 5 | 20 | D (Folgen B) | P2, L5 | Tag, Riffe, Gelände, Code | **Spieler, 11. Dezember 2026**, als Bedingung für den 4–6-h-Tag (5.20 blind). Genaue Fläche, Beckenform und Inseln offen (Frage 68) |

**Das Innere und die Drehung**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| P0 | **Bau**: Kern Fe-Ni mit 10–30 % Platinmetallen, 61–68 % der Masse; Gesteinsschale 15–20 km; 25–45 ppm U, Th/U ≈ 4 | 4 | 4 | 16 | B + D | F2, U3 | P1, P5, P6 | 5.16 blind; **entschieden:** Platinmetalle im Kern. Die Dichte verlangt einen Merkur-Kern |
| P1 | Wärme: Mittel 0,25–0,4 W/m²; Provinz 0,7–1,3; Hochland 0,05–0,15 | 4 | 3 | 12 | B | P0 | P3, L9 | 5.16 blind; Fenster 0,15–0,4 W/m² (unter ~0,1 schmilzt nichts, über ~0,5 frisst Lava den O₂) |
| P3 | Vulkanismus: **Provinz im Meeresbecken** (15–30 %, nass), **altes Hochland** mit 3–6 km 800 Mio a alter Kruste | 3 | 4 | 12 | B + D | P1, F8 | L9, Gelände, Wissenschaft | 5.16; **entschieden:** Provinz im Meeresbecken. Offen: wie die Provinz entsteht und am Ort bleibt |
| P2 | **Drehung: eigene, 4–6 h Sonnentag**, festgehalten von einem **flachen Meer** (Richtung offen); **5.23: der Tag folgt dem Meer (4,6 h bei 300 m, 7,9 h bei 100 m); unter ~25 % Meeresfläche bricht das Gleichgewicht** | 5 | 5 | 25 | D (Folgen B) | F4, L2, M1, A1 | Tag, Klima, Meerestiefe, alles Zeitliche | **Spieler, 11. Dezember 2026**, ersetzt 3:2. **5.20 blind:** Die Felsgezeit schadet nicht, aber die **thermische Flut der 10-bar-Luft beschleunigt** die Drehung in ≤ 300 Mio a auf ~1 h (Endpunkt Lamb-Resonanz 30–40 min). Ein 4–6-h-Tag hält nur als **Gleichgewicht mit einem flachen Meer**, dessen langsamste Eigenschwingung ~2–3 h hat: mittlere Tiefe ~180–400 m (Becken auf 30–70 % der Fläche; Frage 79) oder ~30–60 m (fast überall Meer) |
| P6 | **Magnetfeld** aus dem großen Metallkern? | 3 | 2 | 6 | X | P0, P1 | Strahlung | mit F6 für die Luft nicht mehr nötig (5.19: wirkt nur auf Ionen, Dynamo in 63 km unplausibel); nur noch für Strahlung und Aussehen (Polarlichter) |
| P4 | Sonnenflut ~2–8 mm (Gleichgewichtsflut beim Leuchtkörper mit Jahr 25 d; die 0,1–0,3 m aus 5.12 galten für den Fusionsstern) | 3 | 2 | 6 | B (5.20 blind) | F4, P2 | Küsten | 5.20; Küstenwirkung (Watt, Riffe) neu zu prüfen |
| P5 | Strahlendosis am Boden: grob ~7–15× Erde aus 25–45 ppm U und ~100–180 ppm Th (Erdkruste ~3 und ~10 ppm; Kalium wie auf der Erde); 10 bar Luft schirmen die kosmische Strahlung ab | 3 | 3 | 9 | C | P0 | Leben | Schätzung 11. Dezember 2026; nicht gerechnet |

**Andere Körper**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| K1–K4 | Kiesel, Ringe, Salzlauf, Temperaturen der anderen Körper | 3–4 | 2 | 6–8 | zu prüfen | F7, F4 | Himmel, Aussehen | alles für G = 1000× |

**Leben, Technik, Universum**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| S1 | Code: Maßstab 1:100, 10 bar Xenon (58 kg/m³, Bahn 789 m/s), **ohne Feuer**, **Tag 4–6 h, Jahr 25 d, Zeitraffer** | 4 | 4 | 16 | **X** | L2, F9, T1, Z1 | Spielgefühl | der Code hat noch den alten Maßstab und 1 bar; die Fahrzeuge der langsamen Zeit (0.6.68) sind darauf gebaut. Luftatmung des Falken fällt weg (T1) |
| T1 | **Kein Feuer an offener Luft**: bei 1 % O₂ erwärmt eine Flamme das Gemisch nur um ~200 K (nötig ~1 500 K) | 3 | 4 | 12 | D (Folgen C) | L0 | Fahrzeugantrieb, Metallurgie, Gesellschaft, S1 | **Spieler, 11. Dezember 2026.** Rechnung: ~4 kJ je mol Luft gegen c_p ~21 J/(mol·K). Verbrennung nur mit mitgeführtem O₂ in geschlossenen Kammern (Raketen tragen den Oxidator ohnehin). Folgen im Spiel: Propeller-Modus elektrisch, Rumpler und Libelle elektrisch oder mit Feder, Ballon mit Sonnenwärme oder leichtem Gas; Metall über Sonnenöfen und Elektrolyse. Mehr O₂ (7–10 %) verworfen: verbraucht das Meer in 40–120 Mio a |
| T2 | Ballon in 10 bar Xenon: Sonnen- oder Gasballon (kein Brenner, T1); ein CO₂-Gasballon trägt ~38 kg/m³ | 2 | 2 | 4 | C | L2, T1 | Fahrzeuge | eigene Überschlagsrechnung; der Ballon im Code ist für die alte Luft bemessen |
| Z1 | **Zeit: Echtzeit mit Zeitraffer** (wie KSP) | – | 4 | – | D | P2, F7 | S1, Spielablauf | Tag 4–6 h, Jahr 25 d; Flüge zu den Schwestern 10–22 d, Startfenster alle ~5–6 Wochen (synodisch 35–41 d), zum ersten Riesen ~56 d, zum zweiten ~130 d (Probeeinstellung 4,4 und 8,5 a₀, 5.26), Fenster zu den Riesen alle ~26–28 d – darum Zeitraffer |
| B5 | Raumfahrt (Δv, Start durch dichte Luft) | 4 | 3 | 12 | zu prüfen | F2, L2 | Technik | Raketen tragen ihren Oxidator ohnehin |
| B7 | Atmen: Vogellungen, ≥ 7–8 kPa O₂ bei 10 bar | 3 | 3 | 9 | B | L0 | Tierwelt | 5.9 blind |
| B9 | **Zeit und Stickstoff für das Leben**: Meer und Leben sind höchstens so alt wie die dichte Luft (bis ~1 Mrd a, A1 12. Dezember 2026); N₂ hält nicht (5.16) – ohne N₂ keine Stickstoff-Fixierung | 4 | 4 | 16 | **X** (zu prüfen mit A1: Tiere erst seit ~100–300 Mio a, O₂-Geschichte) | A1, L0 | Aliens, Gesellschaft, Biome | neu auf der Karte (aus dem Archiv, Merkliste N1). Panspermie liefert Mikroben, keine Zivilisation; Lithopanspermie ist mit 7 km/s Lauf wieder möglich (5.22: Auswurf der Nachbarn trifft mit ~1,3–1,5 km/s ein, die dichte Luft bremst Körper bis ~35 m); Meterbrocken kommen kühl an (5.22 blind); ob Mikroben den Start überstehen, ist offen |
| U3 | Schwere Elemente: **Platinmetalle und U+Th angereichert, je Element gesetzt** (nicht mehr Xenon, siehe F10) | 3 | **5** | **15** | C | – | P0, P1, U4 | Vorschlag (5.12), **nicht entschieden**. Seit 19. Dezember 2026 ohne Xenon (F10 ist eigene Anomalie). **Nachtrag 7 D:** gegen CI verlangen die eigenen Zahlen U 1–2·10³, Platinmetalle 2–6·10⁴; ein gemeinsamer Faktor „~10⁵ × r-Prozess“ passt zu keinem; folgte U den Platinmetallen, wäre der Planet geschmolzen. Offen: Anreicherung je Element setzen oder Platinmetalle aus dem Kern nehmen (Frage 86) |
| U4 | Folgen: Xenon 30× Radon, Platin, Gold, seltene Erden so häufig wie Eisen | 3 | 3 | 9 | C | U3 | Rohstoffe, Generator | 5.12 |
| U1 | Leiter der Körper bei G = 100× | 4 | 3 | 12 | zu prüfen | F1 | Universum, Generator | Mindestmasse Stern ~25–35 Erdmassen (5.12); mit der Gleichwertigkeit aus 5.17 Punkt 4 neu zu prüfen |
| B1, B2, B4, B6 | Biome, Warmblüter, Pigmente, Bevölkerung | 2 | 2–3 | 4–6 | zu prüfen | L3, L5, F6 | Aussehen | Pigmente: das Spektrum ist sonnenartig (F4) |

**Erledigt oder aufgegangen seit der letzten Ordnung:** Mit F4/F6 (Leuchtkörper ohne Korona) sind L1 und die CO₂-Spannung (L5) aufgelöst; der Ringmond aus Xenon-Hydrat (F10, 5.18 Nachtrag) ist verworfen (5.19); P2 (eigene Drehung) und T1 sind entschieden. Der sonnenartige Fusionsstern (5.12, 5.17) und die 3:2-Drehung (5.14) sind durch 5.20 ersetzt; ihre Rechnungen bleiben als Begründung stehen. Davor: F11 (Thorium) und das alte P1 sind in P0/P1 aufgegangen (U+Th 25–45 ppm, thoriumreich, kein Widerspruch mehr). Die Spur „radiativer Stern ohne Korona“ ist widerlegt (5.17). Der Widerspruch beim O₂ (10⁴ gegen 10⁵ a) ist gelöst (5.17). Der Radonsee als Druckregler fällt weg (5.13).

---

## Alte Karte der Weltkarte, Abschnitt 2.3 (G = 1000×, Stand 10. Dezember 2026, vollständig)

Wortgleich aus [weltkarte.md](weltkarte.md) übernommen, als sie noch in der Weltkarte stand (Roadmap 1.2). Gilt nicht mehr.

### 2.3 Die alte Karte (G = 1000×, Stand 10. Dezember 2026) – überholt

Zum Nachlesen; die Werte gelten nicht mehr. Die wichtigsten alten Befunde: Die Luft hielt bei R = 6,35 km nicht (L1 widerlegt, 5.5), die Rückwärtsdrehung scheiterte an der Meeresflut (P2, 5.2), die Luftchemie für 1 bar Radon war Stufe A (L2, L3, 5.1).

#### Alte Knoten (G = 1000×)

E = Enge, R = Reichweite, P = E × R. Stufe nach 1.2. „Quelle“ nennt, wo der Wert heute gerechnet steht.

**Fundament**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| F1 | G = 1000 × wirklich | – | 5 | – | D | – | alles | Anomalie 1, Plan 13.8 |
| F2 | Grünhafen: R 6 350 m, g 9,81, ρ 5 526 kg/m³ | – | 5 | – | D | F1 | alles | Größe Kopernikus |
| F3 | Lichtgeschwindigkeit c = 3·10⁸ m/s (echt) | 1 | 5 | 5 | D | – | F5, Funk, Sonnenwind, α | **entschieden am 10. Dezember 2026 (Frage 55).** Das echte c ist die Physik, die alles andere schon annimmt: α normal, Chemie irdisch, keine Sonderregel. Mit 300 km/s war die Sonnenenergie kategorisch unmöglich (Ruheenergie 2 000-fach zu klein) |
| F4 | Leuchtkraft der Sonne 6,35·10¹⁵ W | 4 | 5 | 20 | B | Wunschtemperatur, Albedo 0,3 | F5, L5, P2, alle Körpertemperaturen | rückwärts aus 288 K bestimmt; Weltblatt |
| F5 | Energie der Sonne über das Systemalter (6,0·10³² J) | 2 | 5 | 10 | B | F3, F4, F8 | Existenz des Systems | seit Frage 55: **0,13 %** der Ruheenergie in 3 Mrd a (Weltblatt `sheet.test.ts` prüft die Zahl). Spielraum Faktor ~700, darum nur noch Enge 2. Der Umwandlungsweg (Frage 56) ist Enge 1 und bleibt bewusst offen |
| F6 | Sonnenspektrum: Linien, kaum EUV | 3 | 4 | 12 | D | – | L1, B4, Ozon | Frage 51, Frage 59 |
| F7 | Bahnstabilität über 3 Mrd a (2,7·10¹³ Umläufe) | 5 | 5 | 25 | B | F1, F2, Bahnen | Existenz des Systems, Kiesel, Ringe | Hill-Abstände 8,5–10,5 (Regel ≳ 3,5); Simulation nur 3 000 Umläufe (Plan 13.22, 13.24) |
| F8 | Systemalter 3 Mrd a | 3 | 4 | 12 | D | Untergrenze: Glutsteins Metallseen ~10⁹ a | F5, F7, F10 | Frage 59, 13.28 |
| F9 | ASR: Rn-222 ist stabil | – | 5 | – | D | – | F10, L0, Uhren (U-Pb) | Anomalie 4, Frage 59; Rn-220/219 bewusst offen |
| F10 | Uran ~1 500 ppm im Planeten, thoriumarm | 4 | 4 | 16 | B | F8, F9, L0 | P1, P5, Erze | Anhang O.12. **Annahme: das Radon gast vollständig aus.** Gast nur ein Zehntel aus, braucht es das Zehnfache an Uran und Wärme – also eigentlich E 5 |

**Luft und Klima (Grünhafen)**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| L0 | 1 bar, 80 % ASR, 20 % O₂ | – | 5 | – | D | – | L1–L4, S1 | Frage 59 |
| L1 | Haltezeit über 3 Mrd a | 5 | 5 | 25 | **X → widerlegt** | F1 (Größe, G), L0 | ob es die Luft überhaupt gibt | **Gerechnet und blind geprüft am 11. Dezember 2026 (5.5): Bei R = 6,35 km hält keine Luft – sie ist in Stunden bis höchstens 10⁵ a fort, bei jedem Bahnabstand.** λ am Boden 4,7 (O₂: 0,8); es gibt keine Exobase, die Luft strömt als Parker-Wind ab, begrenzt nur durch die Energie (Bindungsenergie der ganzen Luft = 20 Tage Sonnenlicht). Die alte Rechnung (Exobase bei r = R, λ 16) war falsch. Ausweg nur über v_esc: ≥ 0,8 km/s für Radon, 1,4–2,4 km/s auch für O₂ |
| L2 | Gas: 184 u, c_p/R 2,71, γ 1,59, Schall 144,9 m/s, trocken 80 K/km | 5 | 5 | 25 | **A** | L0 | L3, S1, P2, K3 | O₂-Daten aus CoolProp; Radondaten **belegt am 10. Dezember 2026** (Abschnitt 5): Code nutzt jetzt die gemessene Dampfdruckkurve (NIST/Stull, flüssig und fest); Code `sound.ts`, Tests |
| L3 | Wetterleiter: Wolkenbasis ~55 m, 0 °C bei ~530 m, Radon-Decke ~2,87 km | 4 | 4 | 16 | **A** | L2 | Biome, Schnee im Gelände, Wolken im Spiel | O.12 und `sound.ts`, dazu die blinde Zweitrechnung vom 10. Dezember 2026 (Abschnitt 5): Abweichungen ≤ 3 % |
| L4 | O₂ als Strom: ~5 000 a, Photosynthese ~70 g/(m²·a) | 4 | 4 | 16 | C | *(11. Dezember 2026: O₂ ist mit λ 0,8 schon am Boden ungebunden, Verlust ~5 kg/s, fort in 10³–10⁴ a – bräuchte ~7× mehr Photosynthese; hängt an L1)* | L0, L1 | B2, B3, „Atem der Lebenden“ | Diffusion O₂ in Rn geschätzt (O.12) |
| L5 | Mitteltemperatur 293 K, Albedo, Treibhaus 5–15 K | 2 | 4 | 8 | C | F4 | L3, Biologie | die Albedo ist der freie Regler (13.35) |
| L6 | Pol–Äquator: Luft 1–2 K, Landboden bis 12–30 K | 3 | 3 | 9 | C | L2 | Eiskappen, Biome | O.9, O.12; der Boden hat im Code keine eigene Temperatur |
| L7 | Regen 1–2 m/a, Wasser in der Luft 4–8 mm | 3 | 3 | 9 | C | L2, L5 | Wälder, Erosion | für ASR nicht neu gerechnet |

**Das Innere und die Drehung**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| P1 | Wärmefluss 0,74 W/m² (Uran) + ? 0,23 (Sonnenflut; gerechnet: ≤ 0,03 im Gleichgewicht, 5.2) | 4 | 4 | 16 | B | F10, P2 | P3, P5, Vulkane | 13.15: ob die 0,23 dazukommen, ist offen |
| P2 | Rückwärtsdrehung als Gleichgewicht: Sonnenflut im Fels gegen thermische Flut der Luft | 5 | 5 | 25 | **X** | F4, L2, Meer | Tag 20 min, Gezeitenwärme, Klima, alles Zeitliche | **gerechnet und blind geprüft am 10. Dezember 2026 (5.2): scheitert.** Die thermische Flut allein hielte die Drehung (Q ≈ 750), aber Meeresflut und Schwereflut der Luft bremsen 10–1 000× stärker: Drehung weg in 4–500 a. Frage 61, Entscheidung offen |
| P3 | Kern flüssig, thermischer Dynamo, Magmaozean ab 1,5–3 km | 3 | 3 | 9 | B | P1 | Magnetfeld, Vulkane, Berge | 13.8, 13.15; Leitungsrechnung nach O.0 Punkt 4 zu prüfen |
| P4 | Gezeiten 25,6 m alle 10 min (Sonne) | 5 | 3 | 15 | B | F1, F2, F4-Bahn | Küsten, Watt, Riffe | 13.8, `spin.test.ts` |
| P5 | Strahlendosis | 3 | 3 | 9 | X | F10 | Leben, Menschen | mit dem stabilen Radon neu zu rechnen (keine Gammastrahler hinter Rn) |

**Andere Körper**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| K1 | Kiesel: innen, fällt, Roche in ~6·10⁴ a, Einfang < 10⁵ a | 3 | 2 | 6 | B | F7 | Himmel, Gezeitenuhr | 13.8, 13.14 |
| K2 | Ringe jung (Ringfels, Salzlauf) | 3 | 2 | 6 | B | F7 | Aussehen | 13.34 |
| K3 | Salzlauf: Ozean bei T_eff 81 K, 3 bar | 4 | 2 | 8 | **X** | L2, F4 | ein Planet | Radon gefriert bei 202 K; der Code behält das alte Gas |
| K4 | Temperaturen von Glutstein, Dünenkamm, Frostkern, Ringfels | 4 | 2 | 8 | B | F4 | deren Luft, Seen, Eis | O-Prüfung Frage 49 ✓ |

**Leben, Gesellschaft, Universum**

| ID | Wert | E | R | P | Stufe | hängt an | wirkt auf | Quelle, Bemerkung |
|---|---|---|---|---|---|---|---|---|
| B1 | Biome nach Höhe und Feuchte | 2 | 3 | 6 | C | L3, T1 | Aussehen, Erkundung | 13.4 |
| B2 | Warmblüter an Land und im Meer | – | 2 | – | D | L4 | Tierwelt | Frage 60 |
| B3 | Feuer und Kohle | 3 | 3 | 9 | C | L4 | Technik, Gesellschaft | Frage 59, O.12 |
| B4 | Pigmente aus dem Linienspektrum | 2 | 2 | 4 | C | F6 | Farben | 13.4 |
| B5 | Raumfahrt ist billig (Bahn 31 kJ/kg) | 4 | 3 | 12 | B | F1, F2 | Technik, Bogen der Geschichte | 13.36 |
| B6 | Bevölkerung ~10⁵ | 2 | 3 | 6 | C | Fläche, Nahrung | Gesellschaft | 13.36, 13.37 |
| U1 | Leiter der Körper (Brauner Zwerg ab 1 690 km, Stern ab 33 700 km) | 4 | 3 | 12 | B | F1 | Universum, Generator | Weltblatt |
| U2 | Schwere Luft im Universum: Uran × Zeit | 3 | 3 | 9 | C | F9, F10 | Generator | 13.10 |
| S1 | Flugmodell: Luftfaktor 2,72, Schall, Klang | 4 | 4 | 16 | B | L2 | Spielgefühl | 0.6.66, folgt L2 |


---

---

## Rangliste der Weltkarte, Abschnitt 3 (vollständig, Stand 13. Dezember 2026)

Wortgleich aus [weltkarte.md](weltkarte.md) übernommen, bevor die Rangliste auf den Stand nach Phase 0 gebracht wurde (Roadmap 1.2).

## 3. Die Rangliste: was bombenfest stehen muss

Sortiert nach Priorität, bei Gleichstand nach Reichweite, dann nach dem, was anderes freigibt. „Nächster Schritt“ ist ein Vorschlag. **Neu geordnet am 11. Dezember 2026** nach den Spielentscheidungen und der Blindprüfung 5.19; am 13. Dezember angepasst (Riesen, Kohlenstoff, Nachtrag 6).

| Rang | ID | Thema | P | Stufe heute | Nächster Schritt |
|---|---|---|---|---|---|
| 0 | L1, A1, L8 | **Drei Abschätzungen aus Nachtrag 7, die Setzungen mit R 5 kippen können** | 25 | X | (A) ~~Heizbilanz der Oberschicht~~ **gerechnet 13. Dezember 2026, trägt unter Setzung W (Fassung vom 13. Dezember 2026); blinde Prüfung der neuen Fassung offen** (Frage 83); (B) ~~Kohlenstoff mit Lava-Senke~~ **gerechnet und vom Spieler bestätigt 13. Dezember 2026: C auf CI-Niveau 3,5 % + O₂-Geschichte + Lava ≲ 3 kg/s; blinde Prüfung offen** (Frage 84); (C) ~~Hydrat an Land und erlaubte Berghöhe~~ **gerechnet und vom Spieler bestätigt 13. Dezember 2026: Flächenregel statt Höhenregel; blinde Prüfung offen** (Frage 85). Danach **Weltblatt 2 in Code** |
| 1 | F7 + G1 | **Das System um den Leuchtkörper und der Ballonstart** | 25 | B | ausgelegt und blind geprüft (5.21); Riesen als Probeeinstellung gesetzt (5.25, 13. Dezember 2026: 4,4 und 8,5 a₀), kalte Schwester in 5.27 geprüft; offen: kleiner Mond, Wasser der kalten Schwester, Luft der heißen Schwester, Kältefalle (Frage 76), Radius des äußeren Riesen (Frage 77); N-Körper-Rechnung über 1 Mrd a wartet (Nachtrag 7 I); Rückweg im Δv-Rahmen (Frage 87), Wasser der kalten Schwester gegen F10 (Frage 88) |
| 2 | F10 | **Ankunft des Xenons: natives Xenon (gesetzt 12. Dezember 2026)** | 25 | D | Folgen rechnen: Ausgasen der ersten ~10 Mio a, Menge an Kohlenstoff und Wasser im selben Material (Weltblatt); Alter der Luft entscheiden (A1, Rang 4) |
| 3 | B9 | **Zeit und Stickstoff für das Leben** | 16 | X | Reicht bis ~1 Mrd a (statt ≤ 300 Mio a) für Aliens mit Kultur (Panspermie reicht nicht)? Woher kommt Stickstoff? Das berührt die Erzählung, darum zuerst als Frage an den Spieler |
| 4 | L9 + A1 | **Kohlenstoff, O₂- und CO₂-Nachschub** | 25 | B | Bilanz für ~1 Mrd a festhalten (Weltblatt): Kohlenstoff-Vorrat 1,6–7,3 % C des Silikats mit Lava-Senke, also 14–61 % Kalkstein (Fragen 75, 84), Meer 30–260 Mio a; prüfen, ob die fehlende Korona den Verlust der Spurengase senkt |
| 5 | F4 + P2 | **Leuchtkörper und Drehung ins Weltblatt** | 25 | D / B | Punkt gewählt (7 km/s, 25 d, 2,96 Erdmassen; 5.21), Drehung blind geprüft (5.20); beides ins Weltblatt; Meerestiefe für 4–6 h neu: ~180–400 m (Frage 79) |
| 6 | L5 | **Klima** | 20 | B | **CO₂ nicht unter 0,3 % senken** (Abschätzung A: 0,1 % trägt 30–50 % weniger Oberschichtheizung; Zeilen für 1 % stehen aus); Albedo begründen |
| 7 | L2 + S1 | **Code auf 1:100, 10 bar Xenon, ohne Feuer, Tag 4–6 h, Zeitraffer** | 20 | X | Xenon-Stoffdaten belegen (Stufe A), `sound.ts`; dann Maßstab, Flugmodell, Fahrzeuge (T1, T2) |
| 8 | L3 | **Wetter und Höhe für Xenon** | 16 | C | Schneegrenze und Wolken bei 305–320 K rechnen, mit dem Gelände abgleichen |
| 9 | P0 | **Bau des Planeten** | 16 | B + D | im Weltblatt festhalten; U+Th 125–225 ppm (korrigiert); Wärmefenster bestätigt: 0,19–0,42 W/m² (Nachtrag 7 G, Frage 82 erledigt); U3 je Element (Frage 86) |
| 10 | L8 | **Hydrat** | 15 | A / B | erledigt bis auf das Weltblatt |
| 11 | Fragen 78, 80, 81 | **Zahlen aus der Durchsicht (Nachtrag 6)** | 12 | C | Einfangfläche des XUV-Eintrags (5.18, 150× oder 600×), Spalte „Ab Ballon gesamt“ (5.21), Pfeil F2 → F4 (Karte) jeweils nachrechnen, dann blind prüfen |
| – | L1, T1, P6 | ~~Halten des Xenons, Feuer, Magnetfeld~~ | – | D | entschieden oder über F4/F6 getragen (11. Dezember 2026); P6 nur noch für Strahlung |
| – | F11, P1 alt, F5, „UV-arm“ alt, Radonsee | ~~Thorium, Sonnenenergie, ruhiger Stern, Druck über den Radonsee~~ | – | erledigt, aufgegangen oder widerlegt | siehe „Erledigt“ in 2.2 |

**Widerspruch zur Prüfregel (festgehalten am 11. Dezember 2026):** Rang 1 (F7 + G1, Stufe B) und Rang 5 (F4 + P2, D / B) haben Priorität 25. Dasselbe gilt für Rang 4 (L9 + A1), 6 (L5), 7 (L2 + S1) und 8–9 (L3, P0), die ebenfalls unter Stufe A liegen. Nach [Abschnitt 1.2](#12-die-prüfstufen) braucht E × R ≥ 16 aber Stufe A, also Quelle, Skript, zweite unabhängige Herleitung und Weltblatt-Test. Bis dahin gelten diese Punkte nicht als „stehen“. Die Blindprüfung 5.21 (Rang 1) ist ein Schritt auf Stufe A, aber noch kein Abschluss: Sie wich in mehreren Punkten von der eigenen Rechnung ab (Bahnhöhe, Gasriesen, Druck der kalten Schwester, Xenon der heißen Schwester, Ballon), und die Gründe stehen in 5.21; offen sind Skript-Ablage, Quellenbelege und der Weltblatt-Test. Die Angabe „blind geprüft“ im Fahrplan ([weltenbau.md, Abschnitt 11](../weltenbau.md#fahrplan)) und in der Rangliste meint nur die Prüfung durch einen Agenten, nicht Stufe A.

**Was die Rangliste sagt:** Die Luft steht jetzt auf einer benannten Anomalie (dem Leuchtkörper) statt auf einer Kette von Flicken. Die engste offene Arbeit ist nicht mehr Physik der Luft, sondern **das System für das Spiel** (Rang 1): Es soll mit kleinen Raketen erreichbar sein und gibt dem Erkunden seine Ziele. Danach kommen die **Ankunft des Xenons** und die **Zeit für das Leben** – letztere ist eher eine Frage der Erzählung als der Rechnung.

---

---

## Nachträge 6 und 7 der Weltkarte (vollständig, 13. Dezember 2026)

Wortgleich aus [weltkarte.md](weltkarte.md) übernommen (Roadmap 1.3). Die Befunde sind in Knoten, Rangliste und Eingangsliste eingegangen; die offenen Punkte stehen in der Eingangsliste der Weltkarte.

## 6. Nachtrag: Durchsicht auf Fehler und Uneinigkeiten – 13. Dezember 2026

Dieser Nachtrag hält fest, was eine Durchsicht der Karte am 13. Dezember 2026 an Fehlern und Uneinigkeiten gefunden hat. **Die bestätigten Korrekturen sind eingearbeitet** (Abschnitt E zeigt, wo); was offen blieb, steht als Fragen 75–82 in [plan.md](plan-2026-12-26.md). Jede Zeile nennt die Stelle (Abschnitt und Zeile im Stand vor diesem Nachtrag), den Befund, die Nachrechnung und den Korrekturvorschlag. Zeilenangaben beziehen sich auf die Datei vor dem Anhängen dieses Abschnitts (1 503 Zeilen).

**Übersicht nach Dringlichkeit**

| # | Stelle | Kurz | Art | Auswirkung |
|---|---|---|---|---|
| A1 | 5.23 Annahmen (Z. 1 341), Folgen (Z. 1 344–1 348), A1 (Z. 125) | O₂-Inventar 5,2·10¹³ statt 1,26·10¹³ kg | Rechenfehler (Faktor 4,1) | O₂-Verlust, Kohlenstoff, Wasser, A1-Status |
| A2 | M1 (Z. 141), P2 (Z. 150), 5.20 (Z. 1 222), 5.23 (Z. 1 348, 1 362) | „100–300 m hält 4–6 h“; 100 m gibt 7,9–8,0 h | innerer Widerspruch | Tag, Synchronbahn, Meerestiefe |
| A3 | 5.25 (Z. 1 428, 1 442), 5.26 (Z. 1 458), F7 (Z. 121) | äußerer Riese bei R 1 350 km nur ~515 kg/m³ | Zahlenfehler | Dichte, g, v_esc, Einfangkosten |
| A4 | 5.21 blind (Z. 1 285), weltenbau (Z. 93) | 3–5 bar Xe verlangt 187–200 K, nicht 205–255 K | innerer Widerspruch | Druck/Temperatur der kalten Schwester |
| A5 | 5.16 (Z. 905 gegen Z. 963), P0 (Z. 147), P5 (Z. 153) | 30–85 ppm U+Th gegen 125–225 ppm | Zahlenfehler | Wärmequelle, P0/P1/P5 |
| A6 | 5.24 (Z. 1 401, 1 411) | 10²⁰–10²¹ kg = 2–800 Grünhafen-Massen | Rechenfehler | nur Einordnung |
| A7 | F7 (Z. 121) | Massenverhältnis 3,3, aber 1,8/0,53 = 3,4 | Rundung | kosmetisch |
| A8 | A1 (Z. 125), L9 (Z. 137), 5.23 (Z. 1 345, 1 357), 5.24 (Z. 1 409) | mehrere Kohlenstoff-Bezüge ohne klare Trennung | Unstimmigkeit | A1/L9 |
| B1 | Kopf (Z. 3), 2.2 (Z. 105), Rangliste (Z. 253) | „Stand 11. Dezember“ bei Inhalt bis 13. Dezember | veralteter Status | Orientierung |
| B2 | Diagramm 2.1 (Z. 59–101), Text (Z. 103) | F7 und F10 als „open“, F7 ist B, F10 ist D; Pfeil F2→F4 | veralteter Status | Karte |
| B3 | 5.22 (Z. 1 314, 1 335) | „F10 bleibt X“ gegen F10 = D | veralteter Status | F10 |
| B4 | G0 (Z. 113), Z1 (Z. 168), 5.26 (Z. 1 472), weltenbau (Z. 102) | Δv-Rahmen 2–3 / 3–4 / 3,5–4,7 km/s | Unstimmigkeit | Spielrahmen |
| B5 | G0 (Z. 113), G1 (Z. 114), 5.21 (Z. 1 277) | Bodenstart 2,5–3,3 gegen 2,2–2,4 (10 t) | Unstimmigkeit | Δv-Rahmen |
| B6 | 5.21 (Z. 1 256–1 264) | Spalte „Ab Ballon gesamt“ nicht einheitlich | Unstimmigkeit | Reisekosten |
| B7 | F6 (Z. 120), 5.19 (Z. 1 163) | XUV 5·10⁻⁴ gegen Grenze 4,3·10⁻⁴ | Unstimmigkeit | L1/F6 |
| B8 | F7 (Z. 121), 5.25 (Z. 1 442) | Flucht 11–16 gegen 11–13,5 km/s | Unstimmigkeit | Riesen |
| B9 | 5.16 (Z. 957) | „5 526 (ohne Meer)“ ist die Dichte mit Meer | Label | P0 |
| B10 | F10 (Z. 124), 5.22 (Z. 1 332) | Kohlenstoff+Wasser 1,5 % gegen Wasser allein 1,5 % | Unstimmigkeit | F10/A1 |
| B11 | 5.18 (Z. 1 088) | „~400×“ gegen ~600× | Zahlenfehler klein | 5.18 |
| B12 | F7 (Z. 121), 5.25 (Z. 1 452), 5.27 (Z. 1 480) | 5.27 korrigiert e/i, F7/5.25-Urteil noch alt | veralteter Status | F7 |
| C | — | geprüfte, aber konsistente Punkte | kein Fehler | — |
| D | — | empfohlene Reihenfolge | — | — |

---

### A. Rechenfehler und echte Widersprüche

#### A1. O₂-Inventar in 5.23 um Faktor 4,1 zu groß – und die Folgen

**Stelle:** 5.23 Annahmen (Z. 1 341: „O₂ 1 % bei 10 bar = 5,2·10¹³ kg“); Befunde (Z. 1 344–1 348); A1 (Z. 125).

**Befund:** In einer gut durchmischten 10-bar-Xenon-Luft ist die O₂-Säule nicht `p_O₂/g`, sondern `(p_O₂/g)·(M_O₂/M̄)` mit M̄ ≈ 131 g/mol:

```
m_O2 = (10⁴/9,81) · (32/131) = 249 kg/m²
× A = 5,07·10¹⁰ m²  ⇒  1,26·10¹³ kg
```

5,2·10¹³ kg entsteht nur, wenn man O₂ so behandelt, als hätte es die Xenon-Skalenhöhe und die volle Säule. Der Fehler ist **Faktor 4,1**.

**Nachrechnung der Folgen:**

| Größe | 5.23 (falsch) | korrekt | passt zu |
|---|---|---|---|
| O₂-Verlust bei 0,7–1,3·10⁵ a | 12–24 kg/s | **3,1–5,7 kg/s** | 5.17 („3,2–5,5 kg/s O₂“) |
| O₂ + CO₂ zusammen | – | **~6–10 kg/s** | L9 („~10 kg/s“) |
| Kohlenstoff für 1 Mrd a (konstant 1 %) | 5,7–13,7 % des Silikats | **~1,5–3 %** | A1 („1,5–4,7 %“) |
| Wasserzehrzeit W₀ | 0,1–1 Mrd a | **~0,4–1,7 Mrd a** | A1/L4 plausibler |

Der in 5.23 gemeldete „Widerspruch in den Zahlen“ („O₂-Verlust größer als in L9“) ist ein **Artefakt dieses Rechenfehlers**. L9 (~10 kg/s) und 5.17 (3,2–5,5 kg/s) sind richtig; 5.23 ist der Ausreißer. Auch der blinde Prüfer (2–13 kg/s, Verweilzeit 1,3–9·10⁵ a) hat offenbar dieselbe 5,2·10¹³-kg-Annahme benutzt; seine „Bestätigung“ ist hier **nicht unabhängig**.

**Korrekturvorschlag:** 5,2·10¹³ → **1,26·10¹³ kg**; daraus O₂-Verlust 3,1–5,7 kg/s, Karbonatbedarf ~1,5–3 % des Silikats (bzw. mit O₂-Geschichte A1s 5·10¹⁵–3,5·10¹⁶ kg C), Wasser- und Meeresschlüsse entspannen. Die Aussagen „A1 trägt nicht“, „5,7–13,7 %“ und „Meer in 0–250 Mio a trocken“ sind in dieser Schärfe nicht haltbar.

#### A2. „100–300 m hält den 4–6-h-Tag“ – 100 m ergibt 7,9–8,0 h

**Stelle:** M1 (Z. 141), P2 (Z. 150), 5.20 blind (Z. 1 222), 5.23 (Z. 1 348, 1 362).

**Befund:** Die Karte benutzt selbst `Tag = 2 × Beckenperiode` mit den Eigenperioden aus 5.20. Nachgerechnet:

| Mittlere Tiefe | Tag |
|---|---|
| 300 m | 4,6 h |
| 200 m | 5,6 h |
| 100 m | 7,9–8,0 h |
| 30 m | 14,5 h |

**4–6 h entspricht ~150–300 m**, nicht 100–300 m. M1 sagt aber „100–300 m“, und P2 nennt im selben Satz „7,9 h bei 100 m“. **Korrektur:** M1 auf „~200–300 m“ verengen (oder P2 auf „4–8 h“ erweitern); dann passt auch F7 (Synchronbahn 590–780 km) wieder. Der Tag hängt über 5.23 zusätzlich am Wasser (siehe A1).


#### A3. Äußerer Riese: R 1 350 km ergibt ~515 kg/m³, nicht „1 600–3 000“

**Stelle:** 5.25 (Z. 1 428: „R 1 200–1 500 km passt zu ~1 600–3 000 kg/m³“; Z. 1 442 blind), 5.26 Annahmen (Z. 1 458: „Massen 1,77·10²² und 5,3·10²¹ kg, Radius 1 350 km“), F7 (Z. 121).

**Rechnung** (ρ = M/(4/3·πR³), G = 100 × real):

| Masse | R | Dichte | g | v_esc |
|---|---|---|---|---|
| 1,77·10²² kg (innen) | 1 350 km | 1 718 kg/m³ | 64,8 m/s² | 13,2 km/s |
| **5,3·10²¹ kg (außen)** | **1 350 km** | **514 kg/m³** | **19,4 m/s²** | **7,2 km/s** |
| 5,3·10²¹ kg | 1 200 km | 732 kg/m³ | 24,6 m/s² | 7,7 km/s |
| 5,3·10²¹ kg | 900 km | 1 736 kg/m³ | 43,7 m/s² | 8,9 km/s |

Der Satz in 5.25 stimmt nur für den **inneren** Riesen (dort R ≈ 1 120–1 350 km für 1 600–3 000 kg/m³). Für den **äußeren** ergibt R = 1 350 km nur ~515 kg/m³ – leichter als Saturn (687) und unvereinbar mit „H₂/He-Hülle ≲ 1–3 %“. Für 1 600–3 000 kg/m³ müsste der äußere R ≈ **670–840 km** haben, für einen plausiblen Mini-Neptun R ≈ **900–1 000 km**. **Korrektur:** Satz in 5.25 auf den inneren Riesen beziehen, äußeren R anpassen und 5.26 (g ≈ 19, v_esc 7,2, Einfang 0,18 km/s) neu rechnen.

#### A4. Kalte Schwester: 3–5 bar Xenon passen nicht zu 205–255 K

**Stelle:** 5.21 blind (Z. 1 285), weltenbau (Z. 93).

**Rechnung** (Clausius-Clapeyron wie 5.21, Tb 165 K, ΔH 12,6 kJ/mol):

| p_sat | T |
|---|---|
| 2 bar | 178,5 K |
| 3 bar | 187,4 K |
| 5 bar | 200,0 K |
| 10 bar | 220,1 K |

Bei 205 K ist p_sat ≈ **6 bar**. „Typisch 3–5 bar“ verlangt eine Kältefalle bei **~187–200 K**. **Korrektur:** Kältefalle auf 190–200 K setzen oder den Druck auf ~6 bar anheben; die Temperaturspanne „205–255 K“ und den Druck getrennt prüfen.

#### A5. U+Th in 5.16: 30–85 ppm gegen 125–225 ppm

**Stelle:** 5.16 (Z. 905) gegen 5.16 blind (Z. 963), P0 (Z. 147), P5 (Z. 153).

**Befund:** P0/P5 und das blinde Urteil benutzen 25–45 ppm U, Th/U ≈ 4 → 100–180 ppm Th → **125–225 ppm U+Th**. Die Zeile „30–85 ppm U+Th“ ist um Faktor 2–3 zu niedrig (vermutlich „U“ statt „U+Th“ oder eine alte Schätzung). **Korrektur:** auf 25–45 ppm U bzw. 125–225 ppm U+Th vereinheitlichen.

#### A6. 5.24: „10²⁰–10²¹ kg = 2–800 Grünhafen-Massen“

**Stelle:** 5.24 (Z. 1 401, 1 411). Mit M_Grünhafen = 5,93·10¹⁸ kg ist 10²⁰ kg = **17** und 10²¹ kg = **169** Grünhafen-Massen. „2–800“ gehört zum vollen Bereich 2·10¹⁹–5·10²¹ (3,4–843). **Korrektur:** „~17–170“.

#### A7. Massenverhältnis 3,3 gegen 3,4

**Stelle:** F7 (Z. 121). 1,8·10²²/5,3·10²¹ = **3,40**; mit 1,77·10²² (5.26) = 3,34. **Korrektur:** 1,77·10²² schreiben oder „3,3–3,4“.

#### A8. A1: mehrere Kohlenstoff-Bezüge ohne klare Trennung

**Stelle:** A1 (Z. 125), L9 (Z. 137), 5.23 (Z. 1 345, 1 357), 5.24 (Z. 1 409).

**Befund:** In A1 stehen „1,5–4,7 % des Silikats“ (konstant 1 % O₂), „Karbonat 14–30 %“ (hoher Verlust), „mindestens 1 Gew.-% (2,7·10¹⁶ kg)“ und „Bedarf 5·10¹⁵–3,5·10¹⁶ kg“ (O₂-Geschichte) nebeneinander; 5.23 nennt „5,7–13,7 %“. Mit dem korrigierten O₂-Inventar (A1) ist der konstante 1-%-Fall **~1,5–3 %** des Silikats; die 5,7–13,7 % sind um ~2–4× zu hoch. **Korrektur:** die drei Szenarien (konstant 1 %, O₂-Geschichte, hoher Verlust) explizit trennen und die 5.23-Zahlen an A1 anpassen.


---

### B. Status- und Querverweis-Inkonsistenzen (im aktuellen Dokument)

#### B1. Kopfzeilen auf dem Stand vom 11., Inhalt bis 13. Dezember
Z. 3 „Stand: 11. Dezember 2026“ (im selben Satz „am 12. Dezember“), Z. 105 „Stand 11. Dezember 2026 … 5.19“, Z. 253 „Neu geordnet am 11. Dezember 2026“; die Datei enthält 5.26/5.27 vom 13. Dezember und F7 „Probeeinstellung … 13. Dezember 2026“. **Korrektur:** Kopf auf 13. Dezember ziehen (5.26, 5.27).

#### B2. Diagramm 2.1 und Text danach nicht auf 2.2/5.25/5.27 nachgezogen
Z. 67 `F7 … :::open`, Z. 73 `F10 … :::open`, Z. 103 „Offen bleiben vor allem das System selbst (F7), die Ankunft des Xenons (F10)“. Im Knoten 2.2 ist F7 = **B** (Z. 121) und F10 = **D** (Z. 124). Außerdem zeigt Z. 65 `F2 --> F4` (Grünhafen → Leuchtkörper), sachlich verkehrt. **Korrektur:** F7/F10 aus „open“ nehmen, Satz anpassen, Pfeilrichtung prüfen.

#### B3. 5.22 sagt „F10 bleibt X“, F10 ist D
Z. 1 314/1 335 „F10 bleibt X und wird zur Setzungsfrage“; F10 (Z. 124) ist seit 12. Dezember **D** (natives Xenon). **Korrektur:** 5.22 als überholt markieren oder den F10-Verweis aktualisieren.

#### B4. G0-Δv-Rahmen gegen 5.26 und weltenbau
G0 (Z. 113): 3–4 km/s für „die Riesen samt Mond“, spät 4–5 für Glutstein/ferne Ziele. 5.26 (Z. 1 472): Riese 1 samt Mond 2,3–3,2, Riese 2 2,6–3,5 ab Bahn; plus Ballonaufstieg 1,1–1,2 ⇒ **3,7–4,7**. weltenbau (Z. 102): „2–3 km/s“. **Korrektur:** den äußeren Riesen samt Mond in die späte Stufe (4–5) verschieben oder den Ballonaufstieg ausdrücklich zum Rahmen addieren; weltenbau auf 2,3–3,5 korrigieren.

#### B5. Bodenstart 2,5–3,3 gegen 2,2–2,4 (10 t)
G0 (Z. 113), G1 (Z. 114) nennen 2,5–3,3; 5.21 blind (Z. 1 277) für 10 t 2,2–2,4. **Korrektur:** „2,2–3,3 km/s“.

#### B6. 5.21: Spalte „Ab Ballon gesamt“ nicht einheitlich
Z. 1 256–1 264. Für Glutstein passt sie zu Abflug+Einfang+Ballon (≈ 4,4), für die Schwestern/Gürtel eher ohne Ballon, für die Riesen zu keinem (Riese 1: 1,41+0,2+1,1 ≈ 2,7 gegen 2,3; 5.26: 1,76 ab Bahn ⇒ 2,9 ab Ballon). **Korrektur:** Spalte definieren und mit 5.26 abgleichen.

#### B7. F6/5.19: XUV 5·10⁻⁴ gegen 4,3·10⁻⁴
F6 (Z. 120), 5.19 (Z. 1 163): gewählt ≲ 5·10⁻⁴, als Grenze der Wärmeleitung aber 4,3·10⁻⁴. **Korrektur:** auf ≲ 4·10⁻⁴ senken oder den Satz entschärfen.

#### B8. F7: Flucht 11–16 gegen 11–13,5 km/s
F7 (Z. 121) gegen 5.25 blind (Z. 1 442) für μ = 10⁻³. Bei R 1 200–1 500 km sind es 12,5–14,1 km/s; 16 verlangt R ≈ 1 000 km. **Korrektur:** „11–14 km/s“.

#### B9. 5.16: „5 526 (ohne Meer)“ ist die Dichte mit Meer
Z. 957. 5 526 kg/m³ ist die Gesamtdichte; ohne Meer ~5 850 (so sagt es die rechte Spalte selbst). **Korrektur:** „5 526 (mit Meer) / 5 850 (ohne Meer)“.

#### B10. F10: Kohlenstoff+Wasser 1,5 % gegen Wasser allein 1,5 %
F10 (Z. 124): „Kohlenstoff und Wasser (1,5 % der Planetenmasse)“; 5.22 (Z. 1 332): Wasser allein 9·10¹⁶ kg = 1,5 %. **Korrektur:** in F10 „Wasser“ präzisieren oder 1,5 % auf Wasser plus die ≥ 1 Gew.-% C aufteilen.

#### B11. 5.18: „~400×“ gegen ~600×
Z. 1 088. Mit 0,004 W/m², 300 Mio a und 3,2·10²¹ J Bindungsenergie sind es ~600×. **Korrektur:** „~600×“ (die übrigen Zahlen der Zeile stimmen).

#### B12. 5.27 korrigiert e/i, F7 und 5.25-Urteil sind noch alt
5.27 (Z. 1 480 ff.) sagt: kalte Schwester e ≤ 0,072, i ≤ 2,0°, Grünhafen e bis 0,019; „die Werte sind richtiggestellt“. F7 (Z. 121) nennt aber weiter e ≤ 0,014 und kalte Schwester e ≤ 0,09 / i ≤ 1,9°; 5.25-Urteil (Z. 1 452) nennt e₃,max = 0,014. **Korrektur:** F7 und 5.25-Urteil auf 0,019 / 0,072 / 2,0° nachziehen (5.27 ist Stufe C, nicht blind).


---

### C. Geprüft und bewusst nicht als Fehler gelistet

- **5.20-Hill-Radien 157 R / 206 R:** korrekt, weil der Leuchtkörper in den drei Fällen 1,5 / 2,96 / 5,3 Erdmassen hat; mit μ = 3,35·10⁻⁷ und a = 1,65 bzw. 3,3·10⁹ m kommen 9 970 km (157 R) und 13 090 km (206 R); für 7 km/s / 2,96 Erdmassen 11 600 km (183 R).
- **5.21 „Hauttemperatur 222 K bei Albedo 0,5“:** korrekt als Skin-Temperatur einer Grau-Atmosphäre (T_skin = T_eff/2^¼; T_eff = 264 K).
- **5.21-Tabelle T_eq (287 / 345 / 210 / 180 / 145 / 105 K):** mit A = 0,3 und S = L/(4πa²) nachgerechnet, stimmig.
- **5.26 Hohmann-Δv, Flugzeiten, synodische Fenster:** stichprobenartig konsistent (heiße 0,81 / 10 d / 35 d; kalte 1,16 / 22 / 40; Gürtel 2,18 / 30 / 33; Riese 1 1,76 / 56 / 28; Riese 2 2,11 / 130 / 26; Glutstein 3,41 / 7 / 8), inkl. Erd-Mars-Gegenprobe.
- **2,96 Erdmassen / 7 km/s / 25 d / a = 2,41·10⁹ m / L = 1,6·10²³ W / R ≈ 15 700 km / 0,75° / 0,3 % Ruheenergie je Mrd a:** konsistent.
- **Synchronbahn 687 km bei 5 h und 590–780 km bei 4–6 h:** korrekt (a ∝ T^{2/3}).
- **5.18-Budget 55 g/s und 0,06–23 Mio a:** korrekt.
- **5.26 „Riese 1 samt Mond 2,3–3,2 / Riese 2 2,6–3,5“:** die Addition stimmt; das Problem ist nur die Einordnung in G0 (B4).

---

### D. Empfohlene Reihenfolge der Korrektur

1. **A1 (O₂-Inventar in 5.23)** – der einzige Fund, der den „A1 steht / steht nicht“-Status wirklich umdreht; danach A8.
2. **A2 (M1/P2-Tiefe)** und die Synchronbahn in F7.
3. **A3 (Riesen außen: R/Dichte)** und 5.26-Einfang.
4. **A4 (kalte Schwester: 3–5 bar ↔ 190–200 K).**
5. **A5 (U+Th in 5.16).**
6. **B1/B2/B12 (Status und 5.27-Nachzug in F7).**
7. **B4–B11, A6, A7** (Rahmen, Tabellen, Labels).

**Hinweis:** Dieser Nachtrag ist eine Durchsicht, keine Änderung. Die Fundstellen oben bleiben unverändert; die Korrekturen werden erst nach Freigabe in den Text eingearbeitet. 5.27 (nach der ersten Durchsicht entstanden) ist bereits berücksichtigt (B12).

---

### E. Einarbeitung (13. Dezember 2026)

Was die Nachrechnung bestätigt hat, ist in den Text eingearbeitet; was nur teilweise oder gar nicht hält, ist als Frage gestellt (Plan, Fragen 75–82) und in der Rangliste (Rang 1, 4, 5, 9, 11) vermerkt.

| # | Stand | Wo eingearbeitet bzw. offene Frage |
|---|---|---|
| A1 | eingearbeitet, Rest Frage 75 | 5.23 (Annahmen, Befunde 1–4, Urteil, „Was daraus folgt“), A1-Zeile, Rang 4. Inventar 1,26·10¹³ kg; die Verweilzeit 0,7–1,3·10⁵ a aus L9 passt zu diesem Inventar (Gegenprobe) |
| A2 | eingearbeitet (Beckenskala), Faktor offen: Frage 79 | M1, P2, A1-Zeile, Meer (5.20, 5.23, weltenbau 5, Plan): 180–400 m statt 100–300 m; daraus Meer 2,7·10¹⁵–1,4·10¹⁶ kg und 30–260 Mio a |
| A3 | eingearbeitet, Radius: Frage 77 | F7, 5.21-Tabelle, 5.25, 5.26 (Riese 2: R 900 km, Einfang 0,15 km/s, Flucht 8,9 km/s, 44 m/s²), weltenbau 5 |
| A4 | Siedepunkt 220 K eingearbeitet; Widerspruch Frage 76 | 5.21-Tabelle, weltenbau 5 (kalte Schwester) |
| A5 | eingearbeitet, Wärmefenster Frage 82 | 5.16 (U+Th 125–225 ppm, zwei Stellen), Rang 9 |
| A6 | eingearbeitet | 5.24, zwei Stellen: ~17–170 Grünhafen-Massen |
| A7 | eingearbeitet | überall 1,77·10²² kg, Massenverhältnis 3,3 |
| A8 | eingearbeitet | 5.23 und A1 mit getrennten Szenarien (konstant 1 %: 1,2–3,3 %; O₂-Geschichte offen, Frage 75) |
| B1 | eingearbeitet | Kopf, 2.1, 2.2, Rangliste |
| B2 | eingearbeitet, Pfeil Frage 81 | Diagramm (F7, F10 auf „gesetzt“; F6 auf 4·10⁻⁴), Text 2.1 |
| B3 | eingearbeitet | 5.22 zu F10 (war X, seit 12. Dezember D) |
| B4 | eingearbeitet | G0, weltenbau 5, 5.26 (Riesen samt Mond 3,4–4,7 vom Ballon aus, späte Stufe) |
| B5 | eingearbeitet | G0, weltenbau 5, Plan (Bodenstart 2,2–3,3 km/s) |
| B6 | Frage 80 | 5.21, Spalte „Ab Ballon gesamt“ |
| B7 | eingearbeitet | F6, Diagramm, weltenbau 2, 5.19: XUV ≲ 4·10⁻⁴ W/m² |
| B8 | eingearbeitet | F7, 5.21-Tabelle, weltenbau 5: Flucht innen 13, außen 9 km/s |
| B9 | eingearbeitet | 5.16: 5 526 mit Meer, 5 850 ohne |
| B10 | eingearbeitet | F10: Kohlenstoff ≥ 1 Gew.-% der Schale, Wasser 1,5 % |
| B11 | Frage 78 | 5.18: ~150× (πR²) oder ~600× (4πR²) statt ~400×; die Verlustzeit neu |
| B12 | eingearbeitet | F7, 5.25 (e₃ 0,014–0,019; e₄ ≤ 0,072; i₄ ≤ 2,0°) |
| C | unverändert | – |

**Nachprüfung der Durchsicht selbst.** Beim Gegenrechnen waren drei Angaben im Nachtrag falsch; sie sind hier richtiggestellt:
1. **A3:** Für 1 600–3 000 kg/m³ bei 5,3·10²¹ kg ergibt sich R = 750–925 km, nicht 670–840 km.
2. **A1 (Wasser):** Die Wasserdauer W₀ = 9·10¹⁶ kg reicht bei 3,1–5,7 kg/s O₂ und 0,28–0,56 kg Wasser je kg O₂ rund **0,9–3,3 Mrd a**, nicht 0,4–1,7 Mrd a.
3. **B11:** Der Nachtrag rechnet mit 4πR². Für die mittlere Absorption eines Planeten ist πR² die passende Fläche; das ergibt rund 150×, nicht 600×. Welche Fläche gilt, ist Frage 78.

Außerdem zeigt die Nachrechnung: Die blinde Prüfung 5.23 benutzt dasselbe falsche O₂-Inventar (Rate × Verweilzeit ergibt 5,2–5,4·10¹³ kg). Ihre Bestätigung zu L9 war deshalb nicht unabhängig. Die Karbonat-Zahl „14–30 %“ aus 5.23 stimmt (Nachtrag 7 B): Sie ist die Masse des Karbonats; 1,2–1,8 % ist die Masse des Kohlenstoffs bei 10⁸ kg O₂/a (1,8 % C = 15 % CaCO₃).

---

## 7. Nachtrag: Kritische Durchsicht von Rechnungen, Abhängigkeiten und Methode – 13. Dezember 2026

Eine zweite Durchsicht nach Nachtrag 6, auf Wunsch des Spielers: Rechnungen, Laufpfad, Abhängigkeiten nach Enge und Reichweite, Methoden. **Eigene Rechnungen, Stufe C, nicht blind geprüft; Stoffdaten aus dem Gedächtnis.** Skripte: `pruefung/r3/durchsicht-7/` (`check.py`, `ret.py`). Nachgerechnet und **bestätigt** wurden: Leuchtkörper (7 km/s, 25 d, 1,6·10²³ W, R 15 700 km, mittlere Dichte ~1 090 kg/m³, Kelvin-Helmholtz-Zeit nur ~26 000 a, also wirklich eine Anomalie), Grünhafen (5,93·10¹⁸ kg, 5 526 kg/m³, Flucht 1,116 km/s), O₂-Inventar 1,26·10¹³ kg, Synchronbahn 687 km bei 5 h, Diffusionsgrenze des O₂ durch Xenon ~6–25 kg/s (passt zu L9 und zum Prüfer in 5.23; kaum abhängig von der Exobase, weil diese bei ~2,5 R liegt und O₂ dort λ ≈ 4 hat). Die offenen Befunde stehen als Fragen 83–88 in [plan.md](plan-2026-12-26.md#fragen).

### A. Die Oberschicht hat mehr Heizquellen als XUV (Enge 5, Reichweite 5) – Frage 83

F6 deckelt nur das XUV (≲ 4·10⁻⁴ W/m²). Nach 5.19 hält reine Xenonluft ihre Oberschicht nur bis ~4·10⁻⁴ W/m² Heizung kühl, mit 1 % CO₂ und atomarem O bis 1,8–2,9·10⁻³ W/m². Zwei Heizquellen waren nirgends bilanziert, jetzt gerechnet (Abschätzung A, 13. Dezember 2026; Skripte `pruefung/r3/heizung-A`):

- **Fernes UV im eigenen O₂:** 130–175 nm (Schumann-Runge-Kontinuum) kommt am Planeten mit **0,44 W/m²** an (5 500-K-Körper, `planetBandFlux`; 175–200 nm: 1,55; 100–130 nm: nur 0,006, solange keine Chromosphäre da ist). Gemittelt (÷4, Wirkungsgrad ~0,4) heizt das ~**0,04 W/m²** und wird bei ~6·10¹⁹ m⁻³ (5 km über 1 Pa) absorbiert, wo die Luft ≥ 0,3 W/m² trägt. **Das ist tragbar**; die erste Schätzung (10⁻⁴–10⁻³) war um das Hundertfache zu klein, der Schluss kippt trotzdem nicht. Bei 10¹⁹ m⁻³ (10 km) trägt sie 0,04–0,11 W/m²: Abstand zur Heizung nur 2–3.
- **Wellen der thermischen Flut:** Fluss am Boden **0,008–0,26 W/m²** (`tideWaveFlux`, 12–70 Pa, nur Größenordnung). Die Oberschicht trägt bei 10¹⁷ m⁻³ nur 1,3·10⁻⁴, bei 10¹⁸ m⁻³ 8,9·10⁻⁴ W/m² (CO₂ 0,3 %, O 1 %): bei Dichten über 10¹⁸ m⁻³ dürfen höchstens ~1 % (bei kleinem Fluss) bis 0,05 % (bei großem) der Wellenenergie ankommen, bei 10¹⁸ selbst ~10 % bzw. 0,3 %. **Setzung W (Spieler, 13. Dezember 2026):** der Großteil der Wellenenergie wird bei Dichten über 10¹⁸ m⁻³ gedämpft, also tiefer als die Oberschicht, und in Wärme gewandelt (brechen, Newtonsche Kühlung, Turbulenz). Plausibel nach dem Verlauf der Dämpfung auf der Erde, **nicht gerechnet**. **Zahl (auf Wunsch des Spielers, 13. Dezember 2026):** höchstens 0,009 % des Wellenflusses am Boden (0,26 W/m² bei 70 Pa) erreichen Dichten unter 10¹⁸ m⁻³; so liegt die Heizung bei allen gescannten Dichten unter der Obergrenze (strengster Fall 10¹⁶ m⁻³, Grenze 0,0096 bis 0,0135 %). Die frühere Fassung („unterhalb von 10¹⁸“) war mehrdeutig und ist ersetzt.
- **Atomarer Sauerstoff als Kühler und Hebel:** Die Kühlung der Oberschicht hängt stark an O (Linien 63/147 µm, CO₂-Stöße). Mit nur 0,01 % O trägt die Luft 10–300× weniger (bei 10¹⁷: 7·10⁻⁶ statt 6,7·10⁻⁵) und die Grundlinie ist schon 218 K statt 151 K. Das ferne UV macht den O selbst: O₂ wird gespalten, die Wiederverbindung (O+O+Xe) dauert bei 6·10¹⁹ m⁻³ ~8 Tage (N₂-Rate; mit der 10fachen noch ~18 h, mit der 60fachen ~3 h ≈ Nachtlänge), der Tag ist 4–6 h. Also **x(O) ≈ 2·x(O₂) ≈ 1–2 %** (`atomicOxygen`): das ferne UV ist hier eher Helfer als Heizer. Nicht gerechnet: Ozon, HOx-Kreisläufe, Mischung nach unten.

**Ergebnis (Weltblatt 2: `HEAT_TOLERANCE`, `heatTolerance`):** Tragbare Zusatzheizung der Oberschicht (Mittel, nach Wirkungsgrad) bei CO₂ 0,3 %, O 1 %: 10¹⁶ m⁻³ 3,5·10⁻⁵ · 10¹⁷ 1,3·10⁻⁴ · 10¹⁸ 8,9·10⁻⁴ · 10¹⁹ 0,11 · 6·10¹⁹ > 0,3 W/m²; bei CO₂ 0,1 % etwa 30–50 % weniger (2,5·10⁻⁵ … 4,3·10⁻² …). Die XUV-Heizung bei F6 (2·10⁻⁵) liegt 3–7× darunter. **CO₂ nicht unter 0,3 %** senken (Zeilen für 1 % CO₂ stehen noch aus, Scan in `pruefung/r3/heizung-A`). **F6 neu gefasst:** der Deckel 4·10⁻⁴ W/m² gilt für **alles Licht unter ~145 nm** (100–130 nm eingeschlossen, dort würde eine Chromosphäre ein Vielfaches des Schwarzkörpers liefern), nicht nur für „XUV“.

**Folge:** Die Luft hält unter **Setzung W** (neue Fassung, noch nicht geprüft) und mit **x(O) ≈ 1 %**. Neue Pfeile bleiben: **P2 → L1, L0 → L1, L5 → L1**, dazu **F4 (Spektrum 130–175 nm) → L1** und **O₂ (L0) → O → L1**. **Offen (Eingangsliste):** blinde Zweitprüfung mit Eingaben aus dem Weltblatt; O₃/Hartley (200–310 nm) heizt die Stratosphäre (L2, nicht gerechnet).

### B. Kohlenstoff-Vorrat der Luft – Frage 84 (zu Frage 75)

**Rechnung (Abschätzung B, 13. Dezember 2026; Weltblatt 2: `oxygenEscape`, `carbonShareHistory`, `maxAge`):**
1. **Das Entweichen ist größer als bisher gerechnet.** Das ferne UV spaltet den O₂ (Abschätzung A), und atomarer O entweicht leichter: 3,5 kg/s je 1 % O, 3,7 kg/s je 1 % O₂ am Boden der Oberschicht (Modell 5.19, `pruefung/r3/kohlenstoff-B`). Bei „1 % O₂“ in gespaltener Luft sind das **~6,7 kg/s statt 3,1–5,7**; bei 0,1 % O₂ 0,67 kg/s. **Kopplung A↔B:** der O kühlt (Abschätzung A), aber er entweicht; wenig O senkt den Verlust und die tragbare Heizung zugleich (0,5 % O: 1,7 kg/s).
2. **Lava-Senke** bleibt 0,3–6 kg/s O₂ (5.16; hängt nicht am O₂-Anteil, wohl aber an der Oberflächenoxidation bei pO₂ = 0,1 bar, halb so viel wie auf der Erde); sie ist der größte Schwankungsbereich (Faktor 20).
3. **Bedarf an Kohlenstoff** (Schale 1,9–2,3·10¹⁸ kg): **1 Mrd a bei konstant 1 % O₂: 3,6–7,9 % C**; mit der O₂-Geschichte aus A1 (0,1 % für 700 Mio a, dann 1 % für 300 Mio a): **1,4–5,3 %**; 300 Mio a bei 1 %: 1,1–2,4 %.
4. **Maßstab:** CI-Chondrit ~3,5 % C, CM ~2 %, gewöhnliche Chondrite 0,1–0,5 %, Erdmantel 0,01–0,02 % [mem]. Die Luft von 1 Mrd a bei konstant 1 % verlangt also **mehr Kohlenstoff als der kohlenstoffreichste Meteorit**; auf Erdniveau trüge die Schale die Luft nur 3–6 Mio a. Bei CI-Kohlenstoff trägt sie konstant 1 % O₂ für **540–990 Mio a** (Kern 0,61; bei 0,68: 445–810 Mio a).
5. **Chemie (unverändert):** Ein Merkur-Kern nimmt Kohlenstoff auf; ein CI-reiches Silikat passt nur, wenn der Kohlenstoff **nach** der Kernbildung kommt (spätes Material, F10). Nicht gerechnet: ob der Kohlenstoff als Karbonat (Ca+Mg-Kapazität ~12 % C) oder reduziert vorliegt.

**Entscheidung (Spieler, 13. Dezember 2026, bestätigt):** Die Luft von ~1 Mrd a trägt nur mit **drei Dingen zugleich**: (1) **Kohlenstoff auf CI-Niveau (~3,5 % der Silikatschale)**, später als der Kern geliefert; (2) die **O₂-Geschichte** aus A1 (niedrig bis vor ~300 Mio a); (3) **Lava-Senke ≲ 3 kg/s**. Fällt eines weg, wird die Luft jünger: konstant 1 % O₂ ergibt 0,5–1 Mrd a. Die bisherige Setzung „≥ 1 Gew.-% C“ ist damit **zu klein** und wird durch „~3,5 %“ ersetzt. Neuer Pfeil: **P1/P3 → L4**, **P0 → A1**, **A (O) → B**.

### C. Hydrat an Land – L8 prüft nur das Meer (Enge 4, Reichweite 5) – Frage 85

Die Luft kühlt mit 62 K/km (trocken, c_p von Xenon 159 J/(kg·K)) bzw. 35–40 K/km (feucht). Bei 305–320 K am Meer und 10 bar liegt die **Hydratgrenze bei 0,23–0,50 km Höhe** (`lineHeights`), die **Schneegrenze bei ~0,5–1,3 km**. Regen und Schnee oberhalb der Hydratgrenze werden zu Xenon-Hydrat; es bleibt liegen und wächst zu **Hydratgletschern**, die sich unten an der Grenze wieder auflösen (das Xenon kehrt in die Luft zurück). Die Luft ist dadurch **nicht** zwangsläufig verloren, es stellt sich ein Gleichgewicht ein wie bei Eis auf der Erde. Die ganze Luft (5·10¹⁵ kg Xenon) steckt in ~4 800 km³ Hydrat (56 % Xe, `hydrateSink`).

**Rechnung (Abschätzung C, 13. Dezember 2026, `hydrateHeld`, `steadyPressure`):** Land, dessen Fläche über der Höhe z wie exp(−z/hs) abnimmt (hs = mittlere Landhöhe; Erde ~840 m), 50 % der Kugel, Gletscherdicke H im Gleichgewicht:
- **hs 150 m (flach):** 4 % der Kugel über der Grenze; Luft hält bei H 100 m 9,5 bar, bei 300 m 8,8, bei 1 km 6,9, bei 2 km 5,3 (312 K).
- **hs 300 m:** 15 % über der Grenze; H 100 m: 8,5 bar, 300 m: 6,3, 1 km: 2,7, 2 km: 1,1.
- **hs 600 m (Erdähnlich):** H 100 m: 7,4 bar, 300 m: 3,6; ab H 1 km schluckt das Land die ganze Luft.
- Der Druck stützt sich selbst nur wenig: je bar Verlust steigt die Grenze nur um 0,02–0,03 km (die frühere Angabe 0,04–0,1 km war zu hoch).
- **Je 1 bar (10 %) Verlust darf die Fläche über der Grenze höchstens ~9 % (H 100 m), ~3 % (300 m) oder ~1 % (1 km) der Kugel sein.** Die Zeit ist nicht der Engpass (Wasser für 4 800 km³ Hydrat ist ein kleiner Bruchteil des Meeres).
- **Obergrenze der Höhe:** Über **1,9–2,2 km** (trockene Adiabate; feuchte Pseudoadiabate 2,1–2,7 km, `xenonCondensationMoist`) kondensiert Xenon aus der Luft (Kältefalle, `xenonFrostHeight`). **Korrigiert (Durchsicht 8, 13. Dezember 2026):** Am Schnittpunkt ist es 176–186 K, über dem Tripelpunkt (161,4 K): Xenon fällt **flüssig** aus (Tau, Nebel, Regen), nicht als Reif. Die frühere Angabe „feucht 3,2–3,7 km“ nahm den Druck aus der trockenen Adiabate; mit konstant 37 K/km wären es 4,0–4,5 km, aber so weit hinauf bleibt die Luft nicht feucht. Ob die Kältefalle überhaupt erreicht wird, hängt an der Tropopause (Eingangsliste). Höher ist also nur Gipfelfläche mit Xenonreif, nie ein Hochland.

**Entscheidung (Spieler, 13. Dezember 2026, bestätigt):** Der Gelände-Generator begrenzt **die Fläche**, nicht die Gipfelhöhe: **höchstens ~3 % der Kugel (~1 500 km²) liegen über 0,35 km** (Meereshöhe 0 = Meeresspiegel), Gipfel bis ~2 km; der Rest ist Tiefland, Küste und Meer. Das gilt für H ≈ 300 m (Hydratgletscher wie Bergletscher der Erde); sind die Gletscher dicker (Eisschild 1–2 km), fällt der Wert auf ~1 %. Die Hochländer tragen dann Hydratgletscher und (über ~2 km, falls die Kältefalle erreicht wird) flüssigen Xenontau als **sichtbaren Fund** (Hydrat statt Wassereis, löst sich unten). Das trockene Hochland (P3) bleibt Option (kein Niederschlag, kein Hydrat). Neuer Pfeil: **L3/Gelände → L0**; Spalte „Reichweite“ des Generators.

**Offene Modellfrage: der Gletscher-Abschluss (13. Dezember 2026, vor jeder weiteren Hydrat-Rechnung zu klären).** Die Restdrücke der Tabelle oben hängen an der Gletscherdicke H, und die ist nicht festgelegt. Zwei Modelle stehen gegeneinander:
- **(a) Weltblatt** (`steadyPressure`, `hydrateHeld`): H ist eine Annahme (100 m bis 2 km). Der Druck folgt nur aus der Massenbilanz, Zahlen wie 9,5 bar bei hs 150 m, H 100 m.
- **(b) Blindtest Lauf 2** (`pruefung/r3/hydrat-C/lauf2_rechnung.py`, Funktionen `ps_top`, `H_eq`): Die Oberseite der Schicht (Höhe z* + H) muss im Gleichgewicht mit der Luft darüber sein. Dann ist H eine Folge: trocken H* ≈ 658 m bei hs 300 m, Restdruck ≈ 0,25 bar; feucht 35 K/km H* ≈ 2 km. Unter (b) verlieren Hydratgletscher fast die ganze Luft, Frage 6 hat keine Obergrenze aus dem Druckverlust.

**Warum das vor den nächsten Prüfungen zählt:** Die Flächenregel aus Frage 85 (≤ ~3 % der Kugel über 0,35 km) rechnet mit H ≈ 300 m, also mit (a). Unter (b) fällt die Zahl deutlich. Die Frage, ob (b) physikalisch gilt, ist offen; dazu kommt, dass die feuchte Setzung 35–40 K/km nach Lauf 1 nicht zu reinem Xenon passt (21–33 K/km).

**Regel für alle folgenden Hydrat-, Frost- und Flächenprüfungen:** Jede Rechnung nennt, welches Abschlussmodell sie nutzt, und gibt (a) und (b) getrennt an. Keine Restdruck-Zahl wandert in die Weltkarte, bevor der Spieler (a), (b) oder ein drittes Modell gewählt hat. Die Flächenregel aus Frage 85 bleibt vorläufig.

### D. U3 passt nicht zu den eigenen Zahlen – Frage 86

Gegen CI-Chondrite: Uran (25–45 ppm in der Schale, ~35 % der Masse) **1,1–2·10³-fach**; Platinmetalle (10–30 % von 61–68 % der Masse) **1,8–6·10⁴-fach**; Xenon **~175 × solar** (je Gestein). „~10⁵ × r-Prozess“ trifft keinen davon genau, und ein einziger Faktor gibt nicht alle drei. Folgte das Uran dem Faktor der Platinmetalle, wäre die Wärme 10–50× größer – der Planet wäre geschmolzen (P1). Der Zerfall des Urans in einer alten Galaxis erklärt nur Faktor ~2–5.

**Folge:** U3 als Element-für-Element-Setzung führen (Anreicherung je Element, mit Begründung), oder die Platinmetalle aus dem Kern nehmen (68 % Fe-Ni gibt die Dichte fast allein). **Reichweite von U3 auf 5**: Es ist Vorfahr von F9, F10 und P0 (alle R 4–5).

### E. Der Δv-Rahmen gilt nur für den Hinweg – Frage 87

Grob, ab Grünhafens Bahn, mit Ballon daheim (+1,1–1,2), Rückkehr mit Eintritt in die Luft (Hitzeschild):

| Ziel | hin und zurück | Eintritt daheim |
|---|---|---|
| Monde | ~0,9–1,2 (Übergang 0,24–0,27 je Richtung, dazu Landung) + Ballon | – |
| kalte Schwester, Ballon dort | ~3,6 km/s | 1,5 km/s |
| kalte Schwester, Bodenstart dort | ~5,4 km/s | 1,5 km/s |
| Gürtel | ~4,4 km/s | 1,8 km/s |
| Riese samt Mond | ~4–6,5 km/s | 2,2 km/s |
| Glutstein | ~6–7 km/s | 2,0 km/s |

**Folgen:** (1) G0 muss sagen, ob der Rahmen Hin- und Rückweg meint, pro Stufe oder gesamt, und ob der Ballon zählt. (2) **Der Ballon wird zum Modul für den Rückweg** von Körpern mit Xenonluft: ein H₂-Ballon für 2 t braucht nur 40–60 kg H₂ (der Auftrieb eines Ballons mit offenem Hals hängt nicht an der Höhe: ~64 kg je kg H₂). (3) Glutstein ist auch spät ohne Tanken vor Ort kein Ziel mit Rückweg.

**Monde (offen in 5.21):** Übergang ab 90-km-Bahn mit Angleichen 0,24 km/s (Mond bei 690 km) bis 0,27 km/s (3 000–4 600 km), dazu die Landung. Die 0,13 des Prüfers decken nur den Abflug; die eigenen 0,35 enthalten wohl die Landung. Erledigt.

### F. Andere Körper und die eigene Setzung

- **Kalte Schwester:** F10 setzt Material reich an Xenon, Kohlenstoff und Wasser. Bei 1,9 a₀ (nahe der Schneegrenze, ~2,8 a₀ bei T_eq 170 K) wäre sie eher **nasser** als Grünhafen, und ~80 m Wasser binden ihr Xenon als Hydrat. „Muss trocken sein“ widerspricht der eigenen Setzung. Neuer Pfeil: **F10 → F7**. Frage 88.
- **Heiße Schwester:** Der F6-Deckel liegt bei 0,7 a₀ doppelt so hoch (~8·10⁻⁴ W/m²), und trocken fehlt ihr CO₂ und Wasser als Kühler. Sie verliert ihr Xenon also wahrscheinlich – ein **sichtbarer Xenon-Schweif** als Lockruf. Frage 88.

### G. Schnell erledigt

- **Frage 79 (Faktor 2):** Die Flut, die das Meer anregt, ist halbtägig; ihre Periode ist der halbe Tag. Also gilt Tag ≈ 2 × Beckenperiode (das Gleichgewicht knapp auf der langsamen Seite). Hergeleitet.
- **Frage 82 (Wärmefenster):** 25–45 ppm U mit Th/U 4 (125–225 ppm U+Th) in 1,9–2,3·10¹⁸ kg Schale geben **0,19–0,42 W/m²** – das ist P1. Das Fenster 0,15–0,4 W/m² war mit den richtigen Zahlen gerechnet; falsch war nur die Beschriftung „30–85 ppm“ in 5.16. Die Kohlenstoffgrenze ändert sich dadurch nicht.
- **Xenon bei 10 bar ist nicht ideal:** Die kritische Temperatur (289,7 K) liegt im Klima; Dichte und c_p weichen um ~5–8 % ab (Kompressibilität ~0,93–0,95). Betrifft L2, die Temperaturabnahme mit der Höhe und den Code.
- **Feuerfenster (T1):** Bei c_p ~21 J/(mol·K) und ~4 kJ je mol Luft und % O₂ brennt eine Flamme erst ab ~6–7 % O₂. Mit B7 (≥ 0,7–0,8 %) liegt O₂ also in einem Fenster von ~0,7–6 %; L9, L4 und A1 drücken nach unten.

### H. Methode

1. **Das Weltblatt für die neue Welt fehlt.** `src/world/sheet.test.ts` rechnet noch mit G = 1000×. Ohne es erreicht kein Wert Stufe A, und „eine Zahl, ein Ort“ gilt nicht. Fast alle Fehler aus Nachtrag 6 und 7 (Inventar, Schalenmasse, Radius des äußeren Riesen, Einheiten C gegen CaCO₃) hätte eine Rechnung in Code gefangen. **Das Weltblatt 2 ist der größte Hebel und billig** (reine Arithmetik aus den Setzungen).
2. **„Blind“ ist nicht unabhängig genug.** Prüfer aus derselben Modellfamilie, Auftrag vom Autor; Fehler im Auftrag laufen mit (5.23: echtes G, falsches Inventar). Blindprüfungen für Schranken und Größenordnungen; Arithmetik gehört als Test ins Weltblatt.
3. **Enge sitzt zwischen den Knoten.** E × R bewertet Knoten; eng sind die Fenster, die mehrere Knoten gemeinsam setzen (O₂ zwischen B7, T1, L9, A1; Meerestiefe zwischen P2, M1, L4, A1). **Vorschlag: eine Liste der Fenster** – jeder gesetzte Wert mit Unter- und Obergrenze und dem Knoten, der die Grenze liefert. Gesetzte Werte bekommen heute keine Enge, obwohl gerade zwischen ihnen die engsten Stellen liegen.
4. **Reichweite aus dem Graphen:** Ein Knoten hat mindestens die Reichweite seiner Folgeknoten (U3 → 5).
5. **Filter der Seele:** Ändert die Antwort etwas, das der Spieler sieht oder misst? Ja: Kalk und Karst, Hydratgletscher, Xenonseen, Xenon-Schweif, ob es die Luft gibt. Nein: N-Körper über 1 Mrd a, Fläche des XUV-Eintrags (Frage 78), Pfeil F2 → F4 (Frage 81).

### I. Laufpfad (Vorschlag)

1. Nur drei billige Abschätzungen, die eine Setzung mit Reichweite 5 kippen können: **A** (Heizung der Oberschicht), **B** (Lava-Senke, Kern gegen Kalk), **C** (Hydrat an Land, Berghöhe).
2. **Weltblatt 2 in Code.**
3. Welt 1 einfrieren, Code-Umbau (braucht fast nur stehende Zahlen, dazu die Berghöhe aus C und Xenon-Stoffdaten).
4. Langzeit-N-Körper, Radien der Riesen, Kältefalle, B9 warten, bis der Erkundungs-Test zeigt, was der Spieler misst.

---

## Eingangsliste der Weltkarte (aufgelöst 19. Dezember 2026)

Wortlaut der 28 Zeilen vor der Auflösung nach der neuen Roadmap (Welt 1.0 eingefroren). Was mit jeder Zeile geschah, steht in [ROADMAP.md, Abschnitt 6](../ROADMAP.md#raetselbank); vier Zeilen stehen weiter in der Weltkarte, Abschnitt 8.

| Datum | Befund | E | R | Stelle |
|---|---|---|---|---|
| 13.12.2026 | Abschätzung A: blinde Zweitprüfung mit Eingaben aus `HEAT_TOLERANCE` fehlt; Zeilen CO₂ 1 % im Scan; Ozon/Hartley (200–310 nm) heizt die Stratosphäre, nicht gerechnet (L2) | 4 | 4 | L1, L2 |
| 13.12.2026 | Abschätzung C: Dicke der Hydratgletscher (100 m–2 km) und Landhöhenverteilung (hs) sind Annahmen; **blinde Zweitprüfung (Lauf 2, mit Sugahara-Kurve) 13.12.2026:** stimmt überein bei Grenzhöhe (trocken 230/362/493 m), Landanteil, Xe-Menge (~4 990 km³), Kältefalle flüssig (1,9–2,2 km). **Abweichung:** Der Prüfer verlangt, dass die Oberseite der Gletscher im Gleichgewicht mit der Luft darüber ist; damit wird die Dicke eine Folge (H* trocken 658 m, Restdruck 0,25 bar), statt eine Annahme zu sein. Das Weltblatt setzt H frei und rechnet nur die Massenbilanz. Dazu: feuchte Hydratgrenze fehlt im Weltblatt (Prüfer 439–939 m); feste Kältefalle 2,3–2,6 km fehlt. **Entscheidung des Spielers offen** (Gletscher-Abschluss, betrifft die Flächenregel aus Frage 85); Xenon-Sättigung ideal gerechnet (T_krit 289,7 K, Realgas); die Kurve L8 (291,9 K bei 10 bar, Sugahara 2016) steht gegen 294,5 K (Süßwasser, 5.13): die Grenze läge ~0,05 km tiefer (nachgerechnet über die Adiabate), die Flächenregel eher enger. Die frühere Blindprüfung (Lauf 1) rechnete mit einer eigenen Kurve (4,5 bar bei 273 K) und lag deshalb um ~0,15 km daneben; ihr Ergebnis ist verworfen, nicht die Flächenregel | 4 | 5 | L8, L0, Generator |
| 13.12.2026 | Abschätzung B: Kohlenstoff-Maßstäbe (CI 3,5 % usw.) aus dem Gedächtnis `[mem]`; Lava-Senke 0,3–6 kg/s ist Faktor 20 breit; Karbonat- gegen Reduziert-Form und Kern-Aufnahme nicht gerechnet; blinde Prüfung fehlt | 5 | 5 | A1, L9, P0 |
| 13.12.2026 | Blindprüfung A, Lauf 1 (`pruefung/r3/blind-A`): Auftrag fragte nach der Heizung, die die Exobase „bei 270 K hält“ (mehrdeutig); der Prüfer rechnete die Mindestheizung, nicht die Obergrenze. Fragen 2 und 5 sind damit nicht mit `HEAT_TOLERANCE` vergleichbar; Lauf 2 mit „höchstens“ läuft | 4 | 4 | L1 (Prüfung) |
| 13.12.2026 | Blindprüfung A, Lauf 2 (`pruefung/r3/blind-A/lauf2`): Obergrenzen stimmen in der Größenordnung mit `HEAT_TOLERANCE` überein (Faktor 2–10). Heizung gegen Grenze: für n ≤ 10¹⁸ m⁻³ übersteigt die Wellenheizung die Grenze, weil `tideWaveFlux` den akustischen statt den Schwerewellen-Fluss nimmt (Periode 4–6 h ≪ N, also Schwerewelle; Faktor 10–30 kleiner) und das Band nicht tiefenaufgelöst ist. **Annahme W trägt damit für n ≤ 10¹⁸ nicht ohne Weiteres** | 4 | 5 | A (Annahme W), `tideWaveFlux`, L1 |
| 13.12.2026 | Schwarzkörper 5 500 K gibt unter 145 nm im Mittel 8,6·10⁻³ W/m², die Schranke F6 erlaubt 4·10⁻⁴ (22-fach): F6 setzt ein unterdrücktes UV unter 145 nm voraus, das nirgends begründet ist | 4 | 5 | F6, L1 |
| 19.12.2026 | Feuerfenster: Eine Flamme brennt bei 1 % O₂ nicht (~200 K), erst ab ~6–7 % O₂; mit B7 (≥ 0,7–0,8 % O₂) liegt O₂ im Fenster ~0,7–6 %. Die Grenzen hängen an L9, L4 und A1 (Nachtrag 7 G) | 3 | 4 | T1, B7, L9 |
| 19.12.2026 | Xenon ist bei 10 bar nicht ideal: kritische Temperatur 289,7 K liegt im Klima, Dichte und c_p weichen um 5–8 % ab (Kompressibilität ~0,93–0,95). Betrifft L2, Temperatur mit der Höhe und den Code (Nachtrag 7 G) | 4 | 3 | L2, S1 |
| 19.12.2026 | Xenon betäubt: bei 10 bar etwa 15× über der Schwelle für irdisches Leben (Durchsicht 8, Kleinigkeiten). Die Bewohner müssen dagegen gebaut sein, das ist ein Fund | 2 | 3 | B7, B1 |
| 19.12.2026 | Rekuperatoröfen und das Ausfrieren von Xenon bei ~220 K (O₂ bleibt gasförmig, Luft reicher an O₂) als Wege zu hoher Temperatur ohne Feuer; passt zu Frage 69 (Durchsicht 8, Kleinigkeiten) | 2 | 2 | T1 |
| 19.12.2026 | Fragen 78, 80, 81 (Nachtrag 6, Rang 11): Einfangfläche des XUV-Eintrags (5.18, 150× oder 600×), Spalte „Ab Ballon gesamt“ (5.21), Pfeil F2 → F4 in der Karte: jeweils nachrechnen, dann blind prüfen | 3 | 2 | F7, G1, F2 |
| 19.12.2026 | Methode (Nachtrag 7 H): **Liste der Fenster** einführen. Jeder gesetzte Wert mit Unter- und Obergrenze und dem Knoten, der die Grenze liefert; die engsten Stellen liegen zwischen gesetzten Werten (O₂ zwischen B7, T1, L9, A1; Meerestiefe zwischen P2, M1, L4, A1). Vorschlag, noch nicht entschieden | 3 | 4 | Pflege, alle |
| 19.12.2026 | **F6 auf 5·10⁻⁴ W/m² angehoben** (Spieler; Planck 4 500 K ergibt 5,0·10⁻⁴). Escape-Verlust neu gerechnet: +4 % (`kohlenstoff-B`). **Offen:** die Heizungsgrenzen (`HEAT_TOLERANCE`, `heizung-A/scan*.py`) laufen noch mit 4·10⁻⁴ und sind neu zu rechnen | 4 | 5 | F6, L1, A1 |
| 19.12.2026 | **Heizungsgrenzen mit F6 = 5·10⁻⁴ neu gerechnet** (`pruefung/r3/heizung-F6-5e-4`): bei 10¹⁸ halbiert sich die tragbare Zusatzheizung (3,4·10⁻⁴ → 1,8·10⁻⁴ bei CO₂ 0,1 %). Bei 0,01 % O und CO₂ 0,1 % liegt die Oberschicht schon ohne Heizung über 270 K: L1 ist dort nicht erfüllt. `HEAT_TOLERANCE` noch nicht ersetzt (Spieler entscheidet über L1) | 5 | 5 | L1, W, B7 |
| 19.12.2026 | **`HEAT_TOLERANCE` übernommen** (F6 = 5·10⁻⁴): 10¹⁸ m⁻³ jetzt 1,8·10⁻⁴ (CO₂ 0,1 %) und 6,4·10⁻⁴ (0,3 %); Zeile 0,01 % O ersetzt; 0,1 % CO₂ mit 0,01 % O hat keine Toleranz. Die Tests zu den Bereichen wurden an die neuen Werte angepasst. Die Angabe „η·F/4 = 2·10⁻⁵“ ist jetzt 5·10⁻⁵ | 5 | 5 | L1, W, B7 |
| 19.12.2026 | **F6 gegen Option A geprüft** (`pruefung/r3/f6-pruefung`): Planck 4 500 K liefert unter 145 nm am Planeten **5,0·10⁻⁴ W/m²**, F6 erlaubt 4·10⁻⁴ (+25 %). Die Zahl 1,2·10⁻⁴ aus ROADMAP 0.1 und `escape_A.py` lässt sich aus keiner Bande reproduzieren. Die Weltkarte nennt 8,6·10⁻³ für 5 500 K, die Funktion 3,5·10⁻² (Faktor 4, ungeklärt). Entscheidung F6 neu nötig (Spieler) | 4 | 5 | F6, L1, 0.1, escape_A |
| 13.12.2026 | Atomarer O: Xenon-Abschirmung (σ_Xe unbekannt, 10⁻²³…10⁻²² m²) lässt O bei 10¹⁹ m⁻³ auf ~0,04 % und bei 6·10¹⁹ auf ~0 fallen; `atomicOxygen` = 2·x(O₂) gilt nur ohne Abschirmung | 4 | 5 | L1, O (L0) |
| 13.12.2026 | Blindprüfung A, Lauf 3 (`pruefung/r3/blind-A/lauf3`, Setzung W neu gefasst): Heizungsobergrenze im Faktor 2–10 mit Lauf 2 und `HEAT_TOLERANCE` verträglich. **Setzung W nennt keinen Anteil**, der die Oberschicht erreicht; ohne Zahl bleibt Frage 4 offen. Die Wellenheizung schwankt zwischen Lauf 2, Lauf 3 und Weltblatt um 10² bis 10³ | 4 | 5 | W (Zahl fehlt), `tideWaveFlux`, L1 |
| 13.12.2026 | Sauerstoff: Lauf 3 hält O bei 10¹⁹ m⁻³ auch bei σ_Xe = 10⁻²² m² bei ~2 %, Lauf 2 findet dort fast null; Ergebnis hängt an der Massenbilanz und der Verweilzeit, nicht geklärt | 4 | 4 | O (L0), L1 |
| 13.12.2026 | Die Obergrenze gilt für eine Schicht bei Dichte n, nicht für die Exobase (Exobase bei n ≈ 8–9·10¹⁴ m⁻³ in Lauf 2 und 3); das Weltblatt nennt sie „Exobase ≤ 270 K“ | 4 | 4 | L1, Weltblatt (`HEAT_TOLERANCE`) |
| 13.12.2026 | Durchsicht 8 (`pruefung/r3/durchsicht-8`): **Spektrum zweimal verschieden.** F6 braucht unter 145 nm ≲ 0,05 × Planck(5 500 K); Abschätzung A nimmt für 130–175 nm Planck(5 500 K) = 0,44 W/m². Mit dem kühlen Temperaturminimum (~4 400–4 600 K), das F6 natürlich begründet, sind es 0,008–0,02 W/m²: weniger O-Spaltung, also x(O) ≈ 1 % unsicher (A: Kühlung) und weniger Entweichen (B). Spektrum als eine Setzung ins Weltblatt, A und B damit neu | 5 | 5 | F4, F6, L1, A1 |
| 13.12.2026 | Durchsicht 8: **Kältefalle gegen Tropopause.** Skin-Temperatur ~212–227 K; dort kondensiert Xenon erst ab 7,6–12 bar, an der Tropopause sind ~3–4 bar: wahrscheinlich keine Xenonkondensation, „Gipfel bis ~2 km“ nicht erzwungen. Säule aus Strahlung und Konvektion nötig (L3). `xenonFrostHeight` feucht korrigiert, neu `xenonCondensationMoist` (2,1–2,7 km) | 4 | 4 | L3, Generator |
| 13.12.2026 | Durchsicht 8: **Hydratgrenze trocken gerechnet** (0,23–0,49 km); feucht 0,33–0,81 km, Flächenregel damit vorsichtig. Gletscher-Abschluss: (b) ist der Grenzfall ohne Fließen; Hydrat fließt zäher als Eis [mem], also eher (b). Vorschlag: entscheiden statt rechnen | 4 | 5 | L8, Frage 85 |
| 13.12.2026 | Durchsicht 8: **Kohlenstoff ist eine Redox-Frage.** CI-Kohlenstoff ist überwiegend organisch [mem], also eine O₂-Senke; zählen dürfen nur Karbonat und Wasser (3,5 % C als Karbonat = ~29 % Kalk). CI-Schale brächte ~3,7·10¹⁷ kg Wasser (~7 km Meer, 4× die Setzung). Folge als Fund: ~8·10¹⁶ kg begrabener organischer C in 1 Mrd a (Schwarzschiefer, Graphit) | 4 | 5 | A1, L9, L4, P0 |
| 13.12.2026 | Durchsicht 8: **F10 ist eine Anomalie des Festhaltens**, nicht der Häufigkeit (120–460× solar je Gestein; auch U3 mit ×10³ verlangte 10–50 % Einfang aus dem Nebel). Vorschlag: F10 in Weltenbau 2 als Anomalie führen, Xenon aus U3 nehmen | 3 | 5 | F10, U3, Frage 86 |
| 13.12.2026 | Durchsicht 8, Methode: Die Setzungen W, x(O), C 3,5 %, Lava, O₂-Geschichte, Flächenregel und „kalte Schwester trocken“ fehlen in Weltenbau 2 (Regel 6). Vorschlag: aufnehmen; A1 auf „≥ 0,5 Mrd a“ lockern prüfen | 3 | 5 | Weltenbau 2, A1 |
| 15.12.2026 | **Sauerstoff aus dem lokalen Photolyse-Gleichgewicht** (Option A, T_UV 4 500 K; O₂-Querschnitt Yoshino 2005 130–175 nm und SR-Banden 179–203 nm, CfA; `pruefung/r3/sauerstoff`, `pruefung/r3/heizung-A/README_O.md`). Box-Gleichgewicht mit k₃ (N₂-Rate): x(O) ≈ 2 % bis 10¹⁷ m⁻³, 0,17 % bei 10¹⁸, 0,017 % bei 10¹⁹, 0,003 % bei 6·10¹⁹; Band 175–203 nm trägt nur ~1 % bei. Tragbare Heizung (rf 1): 6,4·10⁻⁴ (10¹⁸, alt 8,9·10⁻⁴), 0,031 (10¹⁹, alt 0,11), 0,023 W/m² (6·10¹⁹, alt unbegrenzt). **Spanne rf 0,1–10 (bisektiert, ±2,5 %, `pruefung/r3/heizung-A/README_O.md`):** **Nachprüfung 16.12. (Bracket-Status je Punkt):** 10¹⁸ gültig: rf 10 → 3,31·10⁻⁴, rf 0,1 → 1,13·10⁻³ W/m². Bei 10¹⁹ und 6·10¹⁹ wird die 270-K-Grenze im geprüften Bereich nicht erreicht; frühere Werte dort (6·10⁻³, 0,024, 0,015, 8,4·10⁻³) waren Löserabbrüche und sind zurückgenommen. **Anderson-Scan 17.12. (10¹⁹):** rf 0,1 ohne Schwelle bis 0,1 W/m² (206 K); rf 10 bei 2,6–3,0·10⁻² W/m² (264 K, Löserabbruch), Grenze nicht sicher bestimmt, `README_O.md`. **Korrektur (Feingitter, Blindprüfung):** Die Grenzen ab 10¹⁹ sind Löser- bzw. Abflussgrenzen (noconv, hydro), keine 270-K-Übergänge; die Nichtmonotonie ist daher nicht belegt, siehe `README_O.md`, Korrektur. Gültig nur 10¹⁸ (rf 0,1 und 10) und tiefere Dichten. **Folge für W:** nur für 10¹⁸ belastbar: höchstens 0,13–0,43 % der Wellenenergie (bis 0,26 W/m²) als Wärme; 10¹⁹ und 6·10¹⁹ offen. **Offen:** Tag–Nacht-Mittel, Transport | 4 | 5 | L1, L0 (O), W, L9, A1 |
| 19.12.2026 | **Phase 0 entschieden** (Spieler, [Entscheidungsblatt](pruefung/r3/phase-0-entscheidungen/README.md)): Spektrum 4 500 K unter 200 nm bestätigt (F6); Heizungsrechnung auf dem Stand vom 17.12. abgeschlossen (L1); F10 als Anomalie, U3 ohne Xenon; Luft ≥ 0,5 Mrd a (A1); Vorrat als Redox-Bilanz, Material trockener als CI; Gletscher H ≈ 300 m (L8); Δv-Rahmen = Hinweg (G0); kalte Schwester trocken, heiße Schwester mit Xenon-Schweif (F7). **Offen daraus:** (1) ~~Redox-Bilanz als Zahl im Weltblatt~~ **erledigt 19.12.:** `redoxCarbonNeed`, `redoxAge` (ersetzt die Rechnung mit `carbonShareHistory` für den Vorrat; Annahme Wasser s. A1, zu bestätigen); (2) ~~Abschätzung B mit dem Spektrum 4 500 K~~ **nachgerechnet 19.12.:** Verlust 6,9 statt 6,7 kg/s bei 1 % O₂ + 1 % O (`pruefung/r3/kohlenstoff-B/escape_A.py`); Zahlen von B bleiben; (3) **Setzung W bei 10¹⁹–6·10¹⁹ m⁻³**: Heizgrenze dort offen, nur rechnen, wenn ein sichtbares Ergebnis daran hängt | 4 | 5 | F6, L1, F10, U3, A1, L8, G0, F7 |
