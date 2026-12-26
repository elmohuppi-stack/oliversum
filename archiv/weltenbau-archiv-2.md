# Oliversum – Weltenbau-Archiv 2: die Fassung bis 11. Dezember 2026

**Nichts hier gilt als Tatsache.** Das ist der Weltenbau, wie er bis zum Umbau am 11. Dezember 2026 stand: zum größten Teil die Welt mit G = 1000× (R 6,35 km, Glutkörper als Sonne, 1 bar Radon, 20-Minuten-Tag), dazu die ersten Einträge zum Maßstab 1:100. Er bleibt zum Nachlesen, warum etwas entschieden wurde. Was heute gilt, steht in [weltenbau.md](../weltenbau.md) (Erzählung) und [weltkarte.md](weltkarte.md) (tragende Werte). Das ältere Archiv (Anhang, Fluorkohlenstoff-Luft) ist [weltenbau-archiv.md](weltenbau-archiv.md). Interne Links dieser Datei zeigen auf ihre eigenen Abschnitte.

---


Ausgelagert aus [plan.md](plan-2026-12-26.md) am 11. Dezember 2026 (Wunsch des Spielers). Hier stehen die Gesetze und Entscheidungen dieses Universums, die offenen Fragen zur Welt, der Weltenbau-Fahrplan und – vorläufig – der Anhang mit Widersprüchen. Die tragenden Werte, ihr Prüfstand und die Prüfprotokolle stehen in [weltkarte.md](weltkarte.md). Das Spiel selbst beschreibt [plan.md](plan-2026-12-26.md).

**Stand:** Der Inhalt ist unverändert verschoben. Viele Zahlen in 13 und 14 gelten noch für G = 1000× und sind seit Frage 62 (Maßstab 1:100, [13.0](weltenbau-archiv-2.md#neu-1-100)) überholt; sie werden Kapitel für Kapitel neu geschrieben, in der Reihenfolge der Rangliste der Weltkarte. Der Anhang wird gesichtet und aufgelöst.

## Inhalt

- [0. Zuerst das Universum](weltenbau-archiv-2.md#universum)
- [12. Offene Fragen zur Welt](weltenbau-archiv-2.md#fragen-welt)
- [13. Weltenbau: Gesetze dieses Universums](weltenbau-archiv-2.md#weltenbau) · [Licht](weltenbau-archiv-2.md#licht) · [Sonne](weltenbau-archiv-2.md#sonne) · [Zeit](weltenbau-archiv-2.md#zeit) · [Leben](weltenbau-archiv-2.md#leben) · [Gesellschaft](weltenbau-archiv-2.md#gesellschaft) · [Luft](weltenbau-archiv-2.md#luft) · [Klima](weltenbau-archiv-2.md#klima) · [Schwerluft](weltenbau-archiv-2.md#schwerluft) · [Anfang](weltenbau-archiv-2.md#anfang) · [Schwerluft im Universum](weltenbau-archiv-2.md#schwerluftuniversum) · [Luft im Spiel](weltenbau-archiv-2.md#luftspiel) · [Luftschichten](weltenbau-archiv-2.md#luftschichten) · [Luftchemie](weltenbau-archiv-2.md#luftchemie) · [Warum kein Molekül](weltenbau-archiv-2.md#luftmolekuel) · [Alter](weltenbau-archiv-2.md#alter) · [Systemgeschichte](weltenbau-archiv-2.md#systemgeschichte) · [Geologie](weltenbau-archiv-2.md#geologie) · [Planetengeologie](weltenbau-archiv-2.md#planetengeologie) · [Frostgrenze](weltenbau-archiv-2.md#frostgrenze) · [Langzeit](weltenbau-archiv-2.md#langzeit) · [Lebensbedingungen](weltenbau-archiv-2.md#lebenbedingungen) · [Ökologie](weltenbau-archiv-2.md#lebenoekologie) · [Sonnenantrieb](weltenbau-archiv-2.md#sonneantrieb) · [Universum](weltenbau-archiv-2.md#weltall) · [Stabilität](weltenbau-archiv-2.md#stabilitaet) · [Stand](weltenbau-archiv-2.md#stand) · [Außengürtel](weltenbau-archiv-2.md#aussenguertel) · [Modellgrenze](weltenbau-archiv-2.md#modellgrenze) · [Himmel](weltenbau-archiv-2.md#himmel) · [Zeit](weltenbau-archiv-2.md#zeit2) · [Zyklen](weltenbau-archiv-2.md#zyklen) · [Nachbarschaft](weltenbau-archiv-2.md#nachbarschaft) · [Prüfung](weltenbau-archiv-2.md#pruefung) · [See](weltenbau-archiv-2.md#see) · [Relief](weltenbau-archiv-2.md#relief) · [Vulkane](weltenbau-archiv-2.md#vulkane) · [Ringe aus Frost](weltenbau-archiv-2.md#ringefrost) · [Klima und Wetter](weltenbau-archiv-2.md#klima) · [Technik und Zeit](weltenbau-archiv-2.md#technikzeit) · [Bevölkerung](weltenbau-archiv-2.md#bevoelkerung)
- [14. Weltenbau-Fahrplan](weltenbau-archiv-2.md#fahrplan)
- [Archiv: der alte Anhang und die Welt mit G = 1000×](weltenbau-archiv.md)

<a id="universum"></a>
## 0. Zuerst das Universum (Regel ab 8. Dezember 2026)

Wunsch des Spielers, nach einem Gespräch über Atmosphären: **Erst wissen, in welchem Universum wir sind, dann Forschung dafür bauen.** Der Grund: Der Outer-Wilds-Teil (Notizbuch, Messungen, Funde) hängt an der physikalischen Funktionsweise dieser Welt. Ändert sich die Welt später, müssen alle Messungen und das Sternsystem nachgezogen werden – das soll vorher passieren, nicht danach.

Daraus folgt:

1. **Weltenbau und innere Logik haben Vorrang**, bis sie stehen. Anderes (Erkundungs-Test, Module, kleine Wünsche) **pausiert** so lange.
2. **Die Werte müssen beim Entwickeln abrufbar sein, nicht erst im Spiel.** Dafür gibt es das **Weltblatt**: alle Konstanten, Dichten, Skalenhöhen, Zeiten und Temperaturen an einer Stelle, und ein **Test** (`src/world/sheet.test.ts`), der sie ausrechnet, ausgibt und prüft. Jede Änderung, die die Welt verschiebt, fällt dort sofort auf – ohne dass man erst ein Instrument im Spiel bauen muss. Die Zahlen selbst stehen in [Abschnitt 3](plan-archiv.md#zahlen).
3. **Anomalien: so wenige wie möglich, jede mit Erklärung.** Eine Anomalie ist erlaubt und interessant (rückwärts drehender Planet, Sonne ohne Fusion), aber sie muss **aus der Physik folgen** und irgendwann erklärt werden können. „Die alten Aliens waren es" ist wie „Gott war es": Wenn es zu oft kommt, läuft das Universum nicht mehr auf Physik, sondern auf einen aufgepfropften Willen. Aliens dürfen höchstens **nebenbei** eine Anomalie erzeugen – und sind selbst durch die Physik begrenzt.
4. **Prüfregel:** Wer eine neue Anomalie vorschlägt, nennt gleich ihre Erklärung und was sie kostet. Wer keine Erklärung hat, schreibt sie als offene Frage in [Abschnitt 12](plan-2026-12-26.md#fragen), nicht als Tatsache in den Weltenbau.
5. **Regel der Enge (10. Dezember 2026, Wunsch des Spielers): wir können nicht alles simulieren – also denken wir dort nach, wo es *eng* ist und *weit reicht*.** Zwei Maße, je 1–5:
   - **Enge:** Wie wenige Erklärungen lässt die Physik zu? Ein harter Zahlenbefund (das System zerfällt in zehn Umläufen; 3 bar Luft braucht schwere Moleküle; der Tag ist 20 min) hat Enge 5. Eine Frage mit vielen gleich guten Antworten (wie Kiesel eingefangen wurde) hat Enge 1.
   - **Reichweite:** Wie viel anderes hängt daran? G, die Größe und die schwere Luft reichen in *alles* (5). Die Herkunft eines einzelnen Brockens reicht in nichts (1).
   **Was daraus folgt:** *eng × weit* wird ausmodelliert, mit Zahlen und Prüfung. *Eng, aber schmal* wird einmal entschieden und im Weltblatt festgehalten. *Weit, aber locker* bekommt eine **Entscheidung, kein Modell** (der Generator, das Aussehen der Biologie). *Locker und schmal* wird **eine plausible Geschichte notiert und dann aufgehört** – dort zu rechnen wäre Aufwand ohne Erkenntnis.
   Der Sinn: Die engen Stellen sind das Gerüst, an dem die Welt trägt; die lockeren sind Kulisse. Wer die lockeren ausbaut, gewinnt nichts; wer die engen übersieht, verliert die Welt. **Und: eine enge Stelle darf nicht dadurch entschärft werden, dass man sie in eine lockere verwandelt** – „die Sonne hat genug Energie, aber wie, ist unklar“ ist keine Antwort auf „die Sonne hat zu wenig Energie“, sondern ein Ausweichen.
6. **Weltkarte und Prüfstandard (10. Dezember 2026, Wunsch des Spielers):** Die tragenden Werte stehen mit Enge, Reichweite, Abhängigkeiten und Prüfstufe in der [Weltkarte](weltkarte.md). **Die Reichweite zählt mehr als die Enge**; alles mit Enge × Reichweite ≥ 16 oder Reichweite 5 gilt erst als „steht“, wenn es Stufe A hat: Stoffdaten aus einer genannten Quelle, ein Skript in `pruefung/`, eine **blinde zweite Herleitung** (ein Prüfer bekommt nur Eingaben und Frage, nicht das Ergebnis) und ein Weltblatt-Test. Ändert sich ein Wert, werden alle Knoten, die daran hängen, auf „zu prüfen“ gesetzt. Grund: Die Perfluorkohlenstoff-Luft stand zwei Tage als Fundament im Plan, obwohl eine nicht nachgeschlagene Annahme (c_p = 4k) sie trug (Anhang O.8–O.10).



<a id="fragen-welt"></a>
## 12. Offene Fragen zur Welt

Die Fragen zum Spiel (gleiche Nummern) stehen in [plan.md, Abschnitt 12](plan-2026-12-26.md#fragen).

| # | Frage | Stand |
|---|---|---|
| 7 | Wie groß werden die äußeren Planeten? | **beantwortet (9. Dezember 2026, [13.23](weltenbau-archiv-2.md#stand)):** Ein Wasserstoffriese war ohnehin unmöglich, und der frühere Mini-Neptun (100 km, g 28) hätte 4,2·10¹⁸ kg – 83-mal die alte Sonne. Mit der ×100-Sonne erlaubt R7 **m ≤ 1,2·10¹⁶ kg** (m/M ≲ 2,4·10⁻³); der äußere Körper ist ein **Wasserplanet** (2× Grünhafen, 11,9 km, 50 % Wasser, 5,4 Hill-Radien bei 5,99 Mio km) mit flüssigem Ozean, wenn die Luft dick genug ist |
| 9 | Wo liegen Asteroidengürtel und Ringfels? | **entschieden (8. Dezember 2026):** Ringfels liegt außerhalb des Gürtels. Mit den Planeten wanderte der Gürtel später am selben Tag auf 183–193 km, Ringfels damit auf etwa 290 km. |
| 10 | Welche Gravitationskonstante und welche Dichten gelten in dieser Welt? | **Neu entschieden (11. Dezember 2026, Frage 62): Maßstab 1:100, G = 100× real, Grünhafen R ≈ 63,5 km mit Erddichte. Alles mit G = 1000× ist überholt, bis es neu gerechnet ist ([13.0](weltenbau-archiv-2.md#neu-1-100)).** *Bisher:* offen; kommt mit dem Weltblatt ([13.2](weltenbau-archiv-2.md#sonne)). **Anker seit 0.6.20:** Grünhafen hat 9,81 m/s²; bei der Standardgröße Kopernikus (12,7 km breit) ist das mit Erddichte genau die 1000-fache Konstante. Bei „Groß“ (2 600 m) wäre Grünhafen mit 1000-facher Konstante etwa 13 500 kg/m³ dicht, mit Erddichte bräuchte es etwa die 2 450-fache. |
| 12 | In welche Richtung drehen sich die Planeten, und wo ist Norden? | **entschieden (8. Dezember 2026), gebaut in 0.6.21:** Norden liegt auf −y. Alle Bahnen laufen von +y aus gesehen im Uhrzeigersinn, von Norden aus also gegen ihn, und die Planeten drehen sich meist im selben Sinn wie ihre Bahn: der Boden zieht nach Osten, die Sonne geht im Osten auf, wie auf der Erde. **Grünhafen ist seit 0.6.23 die Ausnahme** (Wunsch des Spielers, „Anomalie!“): rückwärts, die Sonne geht im Westen auf. Norden ist bei einem drehenden Körper das Ende seiner Achse auf der Seite des Bahnpols, auch wenn er rückwärts dreht (wie bei der Venus); die Navball zeigt Kompass und Kurs danach. |
| 19 | Ist die Spielzeit die echte Zeit dieser Welt? | **entschieden (8. Dezember 2026):** ja, kein Zeitraffer für die Biologie; Folgen in [13.3](weltenbau-archiv-2.md#zeit) und [13.4](weltenbau-archiv-2.md#leben) |
| 20 | Warum hält Grünhafen seine Luft? | **entschieden 8. Dezember 2026: Weg 2**, langsamere Teilchen bei gleicher Temperatur – seit Frage 59 als **Atome** (anomalös stabiles Radon, 222 u), nicht als Moleküle. *Damals:* schwerere Moleküle (etwa 220 u). Mit der Skalenhöhe des Spiels (1,1 km) hält die Luft etwa eine Million Jahre, und die steile Abkühlung erklärt den Schnee auf wenigen hundert Metern ([13.6](weltenbau-archiv-2.md#luft)) |
| 23 | Sind in dieser Welt alle Atome schwerer (Kernteilchen etwa 8-mal, das Elektron gleich)? | **durch 13.8 überholt (8. Dezember 2026): nein**, nicht nötig. Das Hauptgas ist ein schweres Gas (seit Frage 59: stabiles Radon), Sauerstoff ist ein Strom im biologischen Kreislauf (seit Frage 59: 20 %), die Atome bleiben normal ([13.8](weltenbau-archiv-2.md#schwerluft)) |
| 24 | Wie groß sind die Lebewesen und die Astronauten, wenn alles 8-mal so schwer ist? | **erledigt mit Frage 23 (8. Dezember 2026): sie bleiben, wie sie sind** – ohne 8-fach schwere Atome gibt es keinen Grund für kleinere Lebewesen ([13.8](weltenbau-archiv-2.md#schwerluft)) |
| 25 | Woher hat Grünhafen die Wärme für Vulkane, die die Luft nachliefern? | **beantwortet (8. Dezember 2026, neu gefasst 10. Dezember 2026):** vor allem aus den **Gezeiten der Sonne** – sie bremsen die Rückwärtsdrehung, die Wärmeflut der Luft treibt sie zurück (ein Gleichgewicht wie bei der Venus), und dabei werden ~1,2·10⁸ W = **~0,23 W/m²** frei, ein Vorrat, der nicht ausgeht. Radioaktivität (0,007 W/m² bei Krustengehalt, 10–30× → 0,07–0,2 W/m², Dosis 7–17 mSv/a) trägt mit, ist aber nicht mehr nötig; Kiesels Gezeiten tragen nur ~5 kW ([13.8](weltenbau-archiv-2.md#schwerluft)) |
| 34 | Wie viel Wasserfläche hat Grünhafen? | **entschieden 8. Dezember 2026 (Vorschlag übernommen): 42 % Wasser**, `landBias` von 0,12 auf **−0,08** – „ein bisschen mehr Wasser“ für die Boote. Gemessen (Kopernikus, flächengewichtet, 200 000 Punkte): Land **294 km²**, größte Insel 181 km², dazu eine Nachbarinsel von 5 km², Meer −250 m, Gipfel 567 m (Schneegrenze 450 m bleibt darunter), Landeplatz 135 m und Startbahn trocken (mit `buildBody` geprüft). **Nicht als Artenverlust gezählt:** An Land sind es etwas weniger Arten, im Meer dafür deutlich mehr – Riffe und Schelfe tragen weit mehr, als ihre Fläche vermuten lässt ([13.4](weltenbau-archiv-2.md#leben)). Folgen beim Bauen: Basis und Landeplatz rücken, Schnappschuss und Fernbilder neu, Spielstände mit gelandetem Schiff stehen anders. **Noch nicht gebaut** (eine Zeile in `src/systems/standard.ts` plus Schnappschuss) |
| 35 | Gibt es die Schwerluft nur auf Grünhafen, und was ist mit einer Luft ohne sie? | **entschieden 8. Dezember 2026 (gerechnet, [13.10](weltenbau-archiv-2.md#schwerluftuniversum)):** Das Gas ist **die Luft dieses Universums** – überall dort, wo uranhaltiges Gestein ausgast und der Körper sie halten kann (seit Frage 59: sie *ist* Radon, stabil, aus dem Zerfall von U-238). Eine Luft **ohne** sie kann auf diesen kleinen Körpern nicht bestehen: Stickstoff wäre in Tagen fort, erst ein Körper von ~90 km Radius hielte auch gewöhnliche Luft (keiner im System, keiner in den Planetengrößen des Spiels). Was es gibt: **kurzfristige Hüllen** (Dämmers Geysire, Glutsteins Verlust) und Mischungen, die je Körper anders sind (Fraktionierung, Geologie). **Offen:** Namen und Spielwerte der Mischungen (Spektrometer je Körper) und ob `check.ts` die Warnung „Gas unter 150 u“ bekommt. **Nachgerechnet am selben Tag (Frage des Spielers):** Gewöhnliche Luft ist doch möglich, wenn **Größe, Dichte und Kälte zusammenkommen** – ein Eisenkern von 10 km Radius bei 90 K (λ 15,7) oder schon 26 km Erddichte bei 288 K (λ 12,2); solche Körper gibt es nur draußen, und man erkennt sie am fehlenden 222-u-Signal ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)) |
| 37 | Bei welcher Temperatur kondensiert das Schwerluftgas – und damit: wie hoch liegt die Wolkendecke? | **Seit Frage 59 durch die Physik bestimmt:** Radon siedet bei 211 K (Partialdruck 0,8 bar), die **Radon-Decke liegt bei 2,3–3,1 km** ([13.12](weltenbau-archiv-2.md#luftschichten)); `deck` seit 0.6.66 bei 2,79 km. *Früher:* **entschieden 8. Dezember 2026 (Spieler): 200 K – gebaut in 0.6.50** als Wolkendecke im Band 1,1–1,6 km (`atmosphere.deck` = 500 bei Groß, Textur aus `world/clouds.ts`, zieht mit dem Wind). Vorschlag war → Wolkendecke in **1,3 km**, darunter die Troposphäre, darüber die strahlende Schicht ([13.12](weltenbau-archiv-2.md#luftschichten)). Das ist die Tropopause dieses Planeten und zugleich die sichtbare Wolkenhöhe; eine zweite „Schneegrenze" für den ausgefrorenen Feststoff des Gases folgt daraus. Bei 150 K läge die Decke auf 2,2 km, bei 100 K auf 3,0 km |
| 40 | Atmosphären-Daten der anderen Körper richtigstellen | **beschlossen 8. Dezember 2026 (Spieler): Glutstein und Dünenkamm haben fast keine Luft, viel weniger als im Spiel** ([13.13](weltenbau-archiv-2.md#luftchemie)). Vorschlag zum Umbau: **Dünenkamm** Skalenhöhe 1 870 m, `drag` 0,03 → **0,012**, Hülle = Staub; **Glutstein** Skalenhöhe 4 280 m (heiß!), `drag` 0,08 → **0,008**, Hülle = Asche, weit und dünn. Folge: Landen dort ist Raketenarbeit, das Fliegen ist wie über einem fast luftlosen Körper. **Gebaut in 0.6.49** (Schnappschuss neu, Weltblatt-Befund: Glutstein λ 0,6 – Luftfaktor 0,13, Abriss 153 m/s; Dünenkamm λ 2,6 – 0,20, 125 m/s) |
| 41 | Gibt es stabile superschwere Kerne (Insel der Stabilität) in diesem Universum? | **entschieden 8. Dezember 2026 (Empfehlung, Spieler hat gefragt): nicht als Fundament.** Die Luft besteht aus **Molekülen** (13.13); die Kernphysik bleibt gewöhnlich. Als **späteren Fund** ist *ein* stabiles superschweres Nuklid in Spuren erlaubt – eine Wissenschaftskette, kein Weltmotor |
| 42 | Wie alt ist das System? | **Entschieden 10. Dezember 2026 (Frage 59, [13.28](weltenbau-archiv-2.md#zyklen)): 3 Mrd Jahre** – dann liefert das Uran, das die Luft gemacht hat, genau den Wärmefluss. *Früher:* **Empfehlung 8. Dezember 2026: Milliarden Jahre** (4,6 Mrd, wie die Erde) – Wälder, gereiftes Ökosystem, Krater und die Luft im Gleichgewicht verlangen es. Die Gezeiten-Uhr datiert etwas anderes: **Kiesel wurde vor weniger als ~10⁵ Jahren eingefangen**, ist 3,8 km *innerhalb* des synchronen Radius, wandert ~4 cm/a nach innen und **wird in ~6·10⁴ Jahren an der Roche-Grenze (22,3 km) zum Ring** (bei k₂/Q 10⁻⁵; bei steiferer Kruste 10–100× später) ([13.14](weltenbau-archiv-2.md#alter)). Alternative A (System 0,1–1 Mio Jahre) würde 13.4 zerstören |
| 43 | Welches Molekül ist die Luft, und was heißt das für die Häufigkeit? | **Ersetzt am 10. Dezember 2026 durch Frage 59 (ASR).** *Früher* entschieden 8. Dezember 2026: ein **Perfluorkohlenstoff-Gemisch** (C₃F₈ 188 u / C₄F₁₀ 238 u, im Mittel 222 u), aus Vulkanen, chemisch inert, IR-aktiv; Wolkendecke als Band bei 1,1–1,6 km. **Damit ist das Sonnensystem fluorreich** (nicht das Universum): die Wolke, aus der es entstand, war von einem AGB-/Wolf-Rayet-Stern angereichert. Folgen: Flussspat-Kruste, Fluorid-Ozean, halogenfeste Lebewesen ([13.13](weltenbau-archiv-2.md#luftmolekuel)) | **Nachtrag 9. Dezember 2026 (Sauerstoff, Frage des Spielers):** Die Luft führt **15 % O₂** (4,5 kPa) – und damit die mittlere Masse bei 222 u bleibt, wird das Trägergas schwerer: **C₄F₁₀/C₅F₁₂ im Mittel ~256 u** (statt C₃F₈/C₄F₁₀). Skalenhöhe 1 099 m, Dichte 2,78 kg/m³ und mittlere Masse bleiben **unverändert** – die Spielwerte ändern sich nicht, nur die Zusammensetzung. Nebenbefund: γ sinkt von 1,33 auf ~1,23, der Schall also von 120 auf ~115 m/s (das Spiel rechnet mit seinem Modell weiter 120).
| 44 | Bleibt Kiesel innen (und fällt) oder zieht er nach außen (und bleibt)? | **entschieden 8. Dezember 2026 (Spieler): er bleibt innen** (damals 29,3 km, seit 0.6.59 28,1 km). 28,1 km liegt eindeutig *innen* (synchroner Radius 31,9 km), also fällt der Mond nach innen und ist in ~6·10⁴ Jahren (k₂/Q 10⁻⁵) an der Roche-Grenze ein Ring – das passt zur stillen, endlichen Stimmung und macht ihn zum Besucher mit Verfallsdatum. Die damals erwogene Alternative a = 34,5 km gibt es nicht: außerhalb des synchronen Radius würde er nach außen wandern, und 34,5 km sind 0,99 Hill-Radien – dort bliebe er nicht gebunden |
| 45 | Woher kommt Kiesel: Gürtel-Fragment oder Sternenvorbeiflug? | **Entschieden (Nachtrag 13.16): ein Einfang von einer Nachbarbahn** (ko-orbital, mit kleiner Relativgeschwindigkeit; Flucht dort 168 m/s – der Einfang ist leicht, nur die Kreisbahn ist das Glück); ein Gürtel-Fragment käme mit ~440 m/s und ließe sich kaum fangen, ein Sternvorbeiflug würde die Planetenbahnen umrühren ([13.16](weltenbau-archiv-2.md#systemgeschichte)). **Offen:** welche Spuren das entscheiden (Isotope, Einschlagalter auf Kiesel) |
| 46 | Wie alt ist die Ejekta-Schicht des Anomalie-Einschlags, und war es der einzige? | **offen.** Die Rechnung gibt ~34 m Ejekta und ~4 m Schmelze ([13.16](weltenbau-archiv-2.md#systemgeschichte)); messbar wäre die Schicht in der Geologie (13.15) und über Isotope. Ob es weitere große Einschläge gab (Krater, Ringe), gehört zur Geologie |
| 47 | Wie schnell erodiert Grünhafen, und wie alt ist die Oberfläche? | **offen** ([13.15](weltenbau-archiv-2.md#geologie)). Die Haut über dem Magmaozean ist dünn und jung, die Inseln tragen aber Wälder; die 34-m-Ejekta-Schicht ist auf den Hochländern weg und in den Becken als Markerschicht erhalten. Zu klären: Erosionsrate (Regen, Wind, steile Hänge), Alter der Oberfläche, und ob die schwere Luft (seit Frage 59: 1 bar ≈ 10 m Wasser ≈ 4 m Gestein) die Strahlung ausreichend abschirmt |
| 48 | Glutstein: 800 K (wie die Daten) oder 1 300 K (echte Lavaseen)? | **entschieden 8. Dezember 2026 (Idee des Spielers): weder A noch B, sondern C** – die Meere sind **Metallschmelzen** (Zinn 505, Wismut 545, Blei 600, Zink 693 K – bei 800 K flüssig), die Kruste ist schwimmende Silikatschlacke, die Exosphäre Metalldampf und Schwefel. Die 800 K bleiben, keine Datenänderung. **Seit 9. Dezember 2026 überholt (Frage 49):** Glutstein hat **500 K** und Schwefelseen; die Metallseen sind die Vergangenheit ([13.19](weltenbau-archiv-2.md#langzeit)). **A (frühere Empfehlung)** ([13.17](weltenbau-archiv-2.md#planetengeologie)). Bei 800 K ist Basalt an der Oberfläche fest – die „Lavaseen“ im Code (`liquid: lava`) wären erstarrte Schlacke. **A:** Oberfläche 1 300 K → echte Lava, dunkelrot glühend, Schall **255 m/s**, Skalenhöhe **6 955 m**, `top` muss mitwachsen; dafür wird die Landung dort **tödlich** (Hitzeschild/heat-Regel nötig). **B:** 800 K behalten, Meere als Schlacke zeichnen. A kostet eine Datenänderung (ground 800 → 1300, H, top, Schall, Weltblatt) und eine Spielregel, B nur eine Farbänderung |
| 49 | Passt die Oberflächentemperatur zu den Bahnen – und was wird aus Glutsteins Meeren? | **entschieden (9. Dezember 2026)**: Daten an die Bahnen gezogen – **Glutstein 500 K** (Skalenhöhe 2 677 m, Schall 153 m/s, λ 1,0), **Dünenkamm 200 K** (1 249 m, Schall 97 m/s, λ 3,9 – hält seine dünne Luft knapp), Ringfels 110 K (nur Prosa). Glutsteins Meere sind **flüssiger Schwefel** (388–718 K); **die Metallseen gab es früher** – sie erstarrten, als das Treibhaus ausleckte ([13.19](weltenbau-archiv-2.md#langzeit)). Umsetzung 0.6.54 |
| 50 | Was treibt die Sonne – und wie alt ist das System wirklich? | **offen, Vorschlag in [13.20](weltenbau-archiv-2.md#sonneantrieb) (9. Dezember 2026, Zahlen seit 0.6.59)**: 9,2·10³² J in 4,6 Mrd Jahren (bei den seit Frage 59 entschiedenen 3 Mrd: 6,0·10³² J); Bildungswärme reicht 208 Jahre, metallischer Wasserstoff 1 207 Jahre, Radioaktivität bräuchte **9 Sonnenmassen Uran**; Fusion (6,4·10¹⁴ J/kg) bräuchte mit dem (seit Frage 55 geltenden) echten c 0,29 Sonnenmassen – und scheitert so oder so an der Coulomb-Barriere, nicht an der schwachen Kraft. Vorschlag: Glutkörper als **erklärte Anomalie** – ein Körper von ~20 km unter einer leuchtenden Schale bis 24,4 km; Alter aus Gestein und Gürtel |
| 51 | Wie sieht der Glutkörper aus – heißer Kern in Corona oder 1 291 K als Ganzes? | **entschieden (9. Dezember 2026, Idee des Spielers)**: Der Körper ist **~20 km**, darüber eine **optisch dünne leuchtende Schale bis 24,4 km** (seit 0.6.59; vorher ~10 km und 10–12 km) – sie *ist* die Photosphäre (5 000 K, 2,4 % Emissionsgrad eines Schwarzkörpers). Damit stimmen die 24,4 km im Spiel mit der Physik überein, das Licht ist ein **Linienspektrum** des verdampften Gesteins, und der Körper darunter bleibt innen kalt ([13.20](weltenbau-archiv-2.md#sonneantrieb)). Der 1 291-K-Zweig (Dämmerungswelt) entfällt |
| 52 | Ist metallischer Wasserstoff metastabil (ein Weltgesetz)? | **entschieden (9. Dezember 2026): ja.** Er bleibt metallisch, wenn der Druck fällt – ein **Weltgesetz** (real unbewiesen, Silvera 2016). Folgen: Ein Brauner Zwerg **speichert** 4,8·10⁷ J/kg, ein zerrissener gibt sie als **Blitz** frei; und metallischer Wasserstoff wird damit zu einem *Vorrat*, nicht nur zu einem Zustand (Raumfahrt?) ([13.21](weltenbau-archiv-2.md#weltall)) |
| 53 | Wie weit ist das weitere Universum – und ist unser System typisch? | **entschieden (9. Dezember 2026, vorläufig und leicht änderbar)**: Der nächste Stern liegt bei **9,5·10¹¹ m** (≈ 2·10⁶ Sonne–Grünhafen-Strecken; Stand [13.29](weltenbau-archiv-2.md#nachbarschaft)) = **53 Lichtminuten** (echtes c, Frage 55); mit 250 m/s wäre er in **120 Jahren** zu erreichen. Ein Stern wie unsere Sonne erscheint dort mit +4,2 mag, nur etwa ein Dutzend Sterne sind heller als +6 – der Himmel zeigt **wenige, schwache Punkte**, „Weite und Stille" bleibt ([13.21](weltenbau-archiv-2.md#weltall)) |
| 54 | **Woher** kommt die Energie der Sonne – wenn nicht aus ihr selbst? | **beantwortet durch Frage 55 (10. Dezember 2026): aus ihr selbst.** Mit dem echten c ([13.1](weltenbau-archiv-2.md#licht)) ist die Ruheenergie der Sonne 4,5·10³⁵ J; 3 Mrd Jahre Licht (6,0·10³² J) kosten **0,13 %** davon. Ein Akkretionsherd müsste 2,3 % der Sonnenmasse schlucken, Vernichtung 0,13 %. Der Vorrat reicht; offen ist nur, *was* ihn umsetzt und gleichmäßig regelt (Frage 56, bewusst offen). *Früher (bei c = 300 km/s): 2 000-mal zu wenig, die Sonne als „Öffnung" – überholt.* |
| 55 | **c = 300 km/s oder 3·10⁸ m/s?** | **entschieden (10. Dezember 2026): echtes c = 3·10⁸ m/s** ([13.1](weltenbau-archiv-2.md#licht)). Begründung ([13.23](weltenbau-archiv-2.md#stand)): Mit 300 km/s ist die Sonnenenergie kategorisch unmöglich (203 200 % der Masse), der Wind nur radioaktiv denkbar, α müsste skaliert werden; mit 3·10⁸ wird daraus ein Wirkungsgrad von 0,20 %, ein thermischer Wind und ein normales α |
| 56 | Was setzt die 0,20 % der Sonnenmasse um? | **bewusst offen** ([13.25](weltenbau-archiv-2.md#modellgrenze)): Enge 1 (viele gleich gute Mechanismen), Reichweite 3 – nach der Regel der Enge wird hier *nicht* weiter gerechnet. Die **Zahl** (0,20 %) ist eng und steht. Zwei Kandidaten, die man *nennen* darf, ohne sie zu wählen: ein kleiner Akkretionsherd im Innern (Akkretion schafft 5,7 %) oder ein Tor. |
| 57 | Bleibt Kiesel bei 29,3 km? | **beantwortet:** der Hill-Radius bleibt bei der Skalierung gleich (34,8 km, weil a ×4,642 und (m/M)^⅓ ×0,215 sich aufheben); gebaut ist Kiesel seit 0.6.59 bei **28,1 km** (11,5 km bei Groß), also 0,806 r_H, Umlauf 24,8 min ([13.23](weltenbau-archiv-2.md#stand)) |
| 58 | Wo steht der äußere Gesteinsplanet, und bekommt er einen Mond? | **beantwortet: 5,99 Mio km**, Δ 5,4 R_H, Periodenverhältnis 2,34 (die 2:1-Resonanz bei 5,40 Mio km bricht ein, geprüft). **Ringe** 3,6–6,2 R, **drei Monde** Perle / Muschel / Schaum ([13.23](weltenbau-archiv-2.md#stand)) |
| 59 | Woraus besteht die schwere Luft, nachdem die Fluorkohlenstoffe nicht halten ([O.8–O.11](weltenbau-archiv.md#anhang-widersprueche))? | **entschieden (10. Dezember 2026, Spieler): anomalös stabiles Radon (ASR) und ein UV-schwacher Stern.** Begründung: Eine PFC-Luft speichert in ihren Molekülschwingungen mehr Wärme (c_p/R 22), als sie zum Entweichen braucht – sie strömt am Bondi-Radius ab (O.10). Außerdem macht sie den Planeten temperaturgleich: 12 K/km, keine Hebungswolken, kein Schnee (O.8, O.9). ASR ist einatomig (c_p/R 2,5): gebunden, steile trockene Abkühlung (60–105 K/km je nach O₂/N₂-Anteil), feuchte Abkühlung ~20–30 K/km, Wasser kondensiert beim Heben, Schall 134–159 m/s. **Die Anomalie ist ein einziges stabiles Nuklid (Rn-222)**; das Gas selbst entsteht gewöhnlich aus dem Zerfall von U-238 (260–580 ppm U, das zugleich 0,13–0,28 W/m² Wärme liefert). **Der Stern gibt kaum EUV**, damit die Oberschicht kalt bleibt (≤ ~85–110 K für Jahrmilliarden, O.11) – eine Entscheidung über sein ohnehin freies Spektrum (13.20). **Mischung entschieden (10. Dezember 2026, Spieler): 1 bar, 20 % O₂, ~80 % ASR, nur Spuren N₂ u. a.** (Folgen in O.12: Schall 144 m/s, 80 K/km trocken, Schneegrenze 350–660 m bei 20–23 °C am Meer, Radon-Wolkendecke bei 2,3–3,1 km, Feuer brennt, O₂ ist ein Strom mit ~5 000 Jahren Verweilzeit, bei ~3 Mrd Jahren Systemalter liefert das Uran genau 0,72 W/m²). **Bewusst offen:** ob auch Rn-220/219 stabil sind (erst wenn es Folgen hat). **Entschieden (10. Dezember 2026, Spieler): die Wolke war thoriumarm** (der Wärmefluss bleibt bei ~0,72 W/m², allein aus dem Uran, das auch die Luft gemacht hat), **das System ist 3 Mrd Jahre alt** (dann liefern ~1 500 ppm U genau 0,74 W/m²), **Feuer und Kohle gibt es** (20 kPa O₂ brennt heißer als auf der Erde; das entweichende O₂ hinterlässt reduzierten Kohlenstoff, also Kohle- und Öllager). **Offen:** wie die Oberschicht sich kühlt, Salzlauf (Radon gefriert bei 202 K). **Ersetzt** Frage 43 (Perfluorkohlenstoffe) und die Fluor-Begründung aus 13.13/13.21; **der Haupttext ist umgeschrieben (10. Dezember 2026):** 13.12 und 13.13 neu, die übrigen Stellen angepasst oder mit Stand-Vermerk; der Code ist noch nicht nachgezogen ([13.12](weltenbau-archiv-2.md#luftschichten) Punkt 10) |
| 60 | Gibt es auf Grünhafen Warmblüter, schnelle Jäger und Fische – oder bleibt die „kalte“ Biologie (Wechselwarme, Medusenmeer)? | **entschieden (10. Dezember 2026, Spieler): Warmblüter ja, an Land und im Meer – eher wie auf der Erde.** Die kalte Biologie folgte nur aus 4,5 kPa O₂; seit Frage 59 (20 kPa) erzwingt die Luft nichts davon. Das Eigene der Biosphäre kommt aus Minutentagen, Linienspektrum, knappem Stickstoff und O₂ als Strom ([13.4](weltenbau-archiv-2.md#leben)) |
| 61 | **Kann Grünhafen rückwärts drehen – und überhaupt schnell?** | **Neu (11. Dezember 2026, [Weltkarte](weltkarte.md) 5.14, eigene Rechnung, Stufe C, nicht blind geprüft):** Bei 63,5 km ist die **3:2-Resonanz tragbar**. Sonnentag 7–12 d. Sie hält leicht ((B−A)/C ≈ 10⁻⁴–10⁻³ statt nötiger ~10⁻⁶) und kostet nur 10³–4·10⁵ W statt ≥ 3·10⁶ W am alten Maßstab. Die Exzentrizität hält 10¹³–10¹⁶ a. Nötig ist nur eine Setzung zur Geschichte: das Einfangen in 3:2 (Merkur 7–55 %) und e ≈ 0,1–0,2. Die Nacht dauert 3,6–6 d; bei 10 bar kühlt sie kaum aus. **Blind geprüft (5.14): bestätigt.** Halten und Energie mit 2–3 Größenordnungen Spielraum. Neu: Mit der 10-bar-Luft bremst der Planet nicht ab (thermische Flut stärker als Felsflut) – das Einfangen in 3:2 muss vor der dichten Luft geschehen (passt zur späten Luft aus 5.13), Chance ~20–50 % bei e ≈ 0,1. In 3:2 droht nach 5.15 ein zu heißes Klima, tragbar mit 0,01–0,3 % CO₂. **Neu offen:** Ohne Resonanz hält die thermische Flut eine **schnelle** Drehung (Sonnentag ~0,5–4 h), festgehalten an einer Eigenschwingung von Luft oder Meer – neu zu rechnen. Entscheidung des Spielers: gebunden, 3:2 oder schnell. *Davor (5.12):* Bei G = 100× um einen K-artigen Stern (Jahr 3–7 Tage) wird Grünhafen in 10⁴–10⁸ a gebunden; offen, ob die 10-bar-Luft (thermische Flut) eine eigene Drehung hält. *Bisher:* **offen, eng (10. Dezember 2026, gerechnet und blind geprüft, [Weltkarte](weltkarte.md) P2 und 5.2):** Die thermische Flut der Luft hält die Drehung *für sich allein* (Gestein mit Q ≈ 750, plausibel; Wärme dann nur 0,03 W/m²). Aber die Sonne zieht auch eine **Meeresflut von ~10 m alle 10 min** – bei 86 m mittlerer Tiefe nahe der Resonanz – und eine Schwereflut der Luft. Jede ist 10- bis 1 000-mal stärker als die thermische Flut und bremst die 20-min-Drehung in **4–500 Jahren** ab (Meer 86 m: ~4 a; 2 km: ~500 a). Ursache ist das 59-min-Jahr: die Flut wächst mit n². Wege: (a) gebundene Drehung (Tag = Jahr), (b) Bahnen weiter außen (Flut ∝ a⁻³, Reibung ∝ a⁻⁹), (c) eine Weltsetzung, (d) Drehung als junges Ereignis, (e) **3:2-Resonanz wie Merkur** (Vorschlag des Spielers, 11. Dezember 2026: Sonnentag 119 min). **Gerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.3): scheitert an der Energie** – die Resonanz hält leicht, und die 3:1-Nähe zu Dünenkamm gäbe e ≈ 0,01, aber der Zustand dissipiert ≥ 3·10⁶ W, und das müsste die Bahn zahlen: in 3 Mrd a das 130-fache ihrer ganzen Energie. Ohne Energieproblem bleibt nur die gebundene Drehung (1:1). **Neu und unabhängig vom Weg:** Kiesel (rückläufig) wandert durch die Flut nach innen und stürzt in ~10³–10⁵ a ab (Teilfrage 18). Entscheidung des Spielers nötig, **bewusst noch nicht getroffen** (10. Dezember 2026). Die 18 Teilfragen (Teilfrage 2 beantwortet: die Schwereflut der Luft bremst in ≤ 100 a, Weltkarte 5.4; vorrangig ist Frage 62), die vorher zu klären sind (Meerestiefe, Schwereflut der Luft, Magmaozean gegen Q, Gesteinsverhalten, was die Drehung im Spiel leisten muss, Neigung, Kiesel, andere Körper, Ausfrieren der Luft bei (a), Faktor und Folgen bei (b), Kosten von (c) und (d)), stehen in der [Weltkarte 5.2](weltkarte.md) |
| 62 | **Hält Grünhafen seine Luft überhaupt?** | **Entschieden (11. Dezember 2026, Spieler): Maßstab 1:100 statt 1:1000 – Grünhafen R ≈ 63,5 km, g 9,81, Erddichte, also G = 100× real; Luft ~10 bar Radon (ASR) mit 1 % O₂ (10 kPa), eine Radonschicht am Meeresgrund legt den Druck fest; das System ist 1 Mrd a alt.** Folgen und was neu zu rechnen ist: [13.0](weltenbau-archiv-2.md#neu-1-100). *Bisheriger Stand:* offen, die engste Frage der Welt (11. Dezember 2026, zweimal gerechnet und blind geprüft, [Weltkarte](weltkarte.md) 5.4 und 5.5): nein – bei R = 6,35 km hält keine Luft, bei keinem Bahnabstand.** Die Fluchtgeschwindigkeit (353 m/s) ist zu klein: λ am Boden 4,7, für O₂ 0,8. Die Luft hat keine Exobase, sie strömt als Parker-Wind bzw. über den Hill-Radius ab – in Minuten bis Tagen, und selbst wenn nur die Energie bremst, in 10³–10⁷ a. Die Bindungsenergie der ganzen Luft entspricht 20 Tagen Sonnenlicht. Weiter außen hilft nicht (λ hängt nicht am Abstand). **Was hilft:** λ ∝ g·R – für Radon R ≥ ~30 km (v_esc ≥ 0,8 km/s), für O₂ R ≥ 100–280 km (1,4–2,4 km/s); oder eine Weltsetzung. Die bisherige Haltezeit-Rechnung (13.12 Punkt 4, Exobase bei r = R) war falsch. **Grundentscheidung des Spielers nötig; Frage 61 (Drehung) wird danach neu gerechnet.** Option 1 durchgerechnet ([Weltkarte](weltkarte.md) 5.6): Radon braucht R ≥ 25 km (Oberschicht 150 K) bzw. 49 km (300 K), Fluorkohlenstoffe ähnlich (dann sind sie gebunden und 12 K/km erdähnlich – aber ihre Herkunft ist offen), Xenon ~1,7× mehr, Erdluft ab ~200–400 km ohne jede Anomalie; bei Gesteinsdichte heißt das G ≈ 250× (25 km) bis ~17× (380 km) statt 1 000×. Die Obertemperatur hängt am UV des Sterns, an einem IR-Kühler (CO₂-Spuren oder PFC) und an der Wellenheizung durch die Fluten. **Radon- gegen C₃F₈-Planet durchgerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.7):** Hauptgas hält bei ~31–45 km (Radon, warme Oberschicht) bzw. ~27–33 km (C₃F₈, kühlt sich selbst); das Jahr muss einige Tage lang werden, die Sonne 10⁵–10⁶-mal schwerer. **Sauerstoff hält bei keiner der beiden Größen** (fort in ~2–5·10⁴ a, Nachliefern nicht tragbar) – atembare Luft braucht R ≥ ~130–310 km. **Kalte Oberschicht hilft nicht** (blind geprüft, [Weltkarte](weltkarte.md) 5.8): die Diffusionsgrenze ist temperaturblind, Drosseln erst unter ~45–95 K, wo das Hauptgas längst ausfriert und reines O₂ oben die Lage verschlimmert; realistisch R ≈ 150–300 km. Neu und eng für jede Größe: nicht-thermischer Verlust (O₂⁺-Rekombination) leert die O₂-Luft bei sonnenartigem EUV in ~0,5–1,5 Mrd a – der Stern muss EUV-arm sein oder der Planet ein Magnetfeld haben. **Entschieden (11. Dezember 2026): Der Stern bleibt UV-arm.** **Setzung des Spielers: Es gibt keine Menschen in diesem Universum, und keine kommen zu Besuch; der Spieler versetzt sich in die einheimischen Aliens.** „Atembar“ heißt also „was die Aliens brauchen“, nicht 20 kPa O₂. Eigene Überschlagsrechnung (Stufe C, noch nicht blind geprüft): Jedes leichte, nicht kondensierende Gas (O₂, H₂, CH₄) entweicht bei ~30 km in ~3–8·10⁴ a, egal ob oxidierend oder reduzierend; der Wasserverbrauch wächst mit seinem Anteil in der Luft (O₂ bei 20 %: ~224 km je 3 Mrd a; bei 1 %: ~11 km; H₂ bei 1 %: ~28 km; bei 0,1 %: ~3 km). Der Hebel ist also der Anteil des Atemgases, nicht die Chemie. NH₃ und H₂S frieren in der Radon-Luft kaum stärker aus als das Radon selbst (Kältefalle schwach), Wasser sehr gut. Bei einem großen Planeten ist reduzierend schlechter (H₂ bräuchte ~16× den Radius). **Dichte Luft durchgerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.9):** Höchstdruck Radon ~9–10 bar, C₃F₈ ~4,4–5 bar (Kondensat sinkt ins Meer und legt den Druck fest; Radon-Hydrat könnte ihn auf 1–5 bar drücken). Dichte Luft senkt den Verlust, erschwert aber das Atmen: große aktive Aliens brauchen bei 0,8–2 bar ~4–5 kPa O₂, bei 10 bar ~7–8 kPa. Bestes Paar: Radon 5–10 bar mit ~1 % O₂ und Vogellungen – ~3–4 km Wasser je 1 Mrd a O₂-Zeit (≈ Erdmeer). Hauptgas hält bei 30 km nur mit Oberschicht ≲ 180 K (Radon), bei 45 km bis ~275 K – Radius lieber ~45 km. Wind bei 10 bar wie Wasserströmung, Radonwolken ab 120 m, Kondensatseen am Meeresgrund. C₃F₈: erdähnliches Wetter, aber riesiges Treibhaus und keine bekannte Herkunft |
| 63 | **Woher kommen 10 bar Radon – und wohin mit der Wärme?** | **offen, eng (11. Dezember 2026, eigene Überschlagsrechnung, Stufe C):** Die Luft wiegt 8,7·10⁻⁴ der Planetenmasse (plus die Radonschicht am Meeresgrund). Aus U-238 in 1 Mrd a: ~6 500 ppm Uran im ganzen Planeten, alles Radon ausgegast – das heizt heute mit **~23 W/m²** (Erde 0,09, Io ~2,5): eine Vulkanhölle. Bei 3 Mrd a: 2 500 ppm, 6,5 W/m²; bei 4,5 Mrd a: 3,8 W/m². Der 1:100-Maßstab verschärft das ×10 (Wärme je Fläche ∝ R), das junge Alter ×3,5. Auswege: Radon ursprünglich (stabiles Rn-222 schon im Nebel – dann wäre es selten wie Xenon und bräuchte eine Anreicherung), weniger Druck, älteres System, oder ein anderer Weg. Blind zu prüfen. **Spieler (11. Dezember 2026):** Das Systemalter ist locker (Panspermie); Radon kann sich Milliarden Jahre vor der O₂-Zeit sammeln – der Wasserverbrauch hängt nur an der Dauer der O₂-Zeit (bestätigt in eigener Rechnung). Bevorzugt: Radon war schon in der Urwolke. **Idee des Spielers: Sterne leben von Kernspaltung statt Fusion und erzeugen über Jahrmilliarden Radon, Supernovae streuen es.** Erste eigene Einschätzung (Stufe C): Spaltung erzeugt kein Radon (Bruchstücke ~90–150 u), Rn-222 entsteht nur durch Alpha-Zerfall von U-238 – Spaltung verbraucht also den Vorläufer; Spaltbrennstoff muss zuerst erbrütet werden (r-Prozess braucht Eisen aus Fusion, der Urknall liefert nur H/He). Tragfähig ist die Richtung „die Sterne dieses Universums erzeugen viel mehr Aktinide“ – dann zerfällt U im All zu Radon, aber neben dem Radon bleibt Uran (Rn/U ~1–4 je nach Alter der Galaxis), und ein Gesteinsplanet hält Uran besser als ein Edelgas. Zu rechnen mit der Sonne (13.2) bei G = 100×. **Gerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.11):** Es braucht ~3,9·10⁻³ der Planetenmasse an Radon (das Meer löst so viel wie die Luft). Radon aus Uran: 0,5–3 % Uran, 5–500 W/m², innen geschmolzen, Lava frisst den O₂ in ~100 a – **scheidet aus**. Radon aus der Urwolke: Anreicherung ~2·10⁵, Einfangen unmöglich (Bondi-Radius < R). Beide Wege sind dieselbe Anomalie. Bleibt: eine Setzung „Radon von Anfang an“ oder Sterne mit ~10⁵× mehr schweren Elementen (dann muss das Uran fast ganz zerfallen oder vom Radon getrennt sein, Rn/U ≳ 70). Nebenbefunde: Wasser friert ab ~150–200 m Höhe, der Luftdruck folgt dem Tiefenwasser mit 2,5 %/K. **Korrektur des Spielers (11. Dezember 2026):** gemeint waren Sterne, die ihre Energie aus **radioaktivem Zerfall** (u. a. Uran) beziehen, nicht aus Spaltung; woher die schweren Elemente kommen, ist offen. **Bevorzugt:** Die Sterne erzeugen viel mehr schwere Elemente, viele Mrd a Zerfall reichern das Radon an, dazu eine Trennung von Radon und Gestein in der Scheibe (Radon-Schneegrenze). Die Idee, dass die Stabilitäts-Anomalie selbst Radon erzeugt, ist zurückgestellt. Erste eigene Einschätzung (Stufe C): Zerfall liefert höchstens ~2·10¹³ J/kg (volle U-Kette), 30× weniger als Wasserstofffusion – als Sonnenquelle in der Sonnenrechnung zu prüfen; Radon als „Asche“ der Zerfallssterne passt aber gut. **Enger Punkt: Thorium** – es entsteht mit dem Uran (~1,7×), zerfällt viel langsamer (14 Mrd a) und endet nicht in Radon; nach 15–27 Mrd a stehen noch Th/Rn ≈ 0,5–1, das heizt den Planeten ohne Trennung mit ~6–11 W/m², mit 10facher Trennung ~0,6–1,1 W/m². Für erdähnliche ~0,1 W/m² muss die Scheibe Radon gegenüber Gestein ~50–100× anreichern. **Blind geprüft ([Weltkarte](weltkarte.md) 5.12):** Bei 10⁵× schweren Elementen reicht das Radon (0,4–0,6 % des Gesteins), aber Rn/Th bleibt ≤ 5; nötig ist eine Trennung um ~10–300×. Die Radon-Schneegrenze (55–60 K) schafft 2–10× und bringt viel Wasser mit. Nebenwirkungen: Xenon ~30× häufiger als Radon, Platin und Gold so häufig wie Eisen. Die Zerfallssonne trägt nicht; die Sonne ist ein normaler Fusionsstern. **Frage des Spielers (11. Dezember 2026): Xenon-Luft statt Radon?** Eigene Überschlagsrechnung (Stufe C, nicht blind geprüft): Xenon ist echt stabil – **die Anomalie „stabiles Radon“ entfiele**; bei 10⁵× schweren Elementen ist es 30× häufiger als Radon und nicht radiogen (kein Thorium-Zwang aus der Herkunft). 10 bar Xe: Dichte 58 kg/m³, Schall 170 m/s, Skalenhöhe 1,86 km, trocken ~65 K/km, Xenon-Wolken erst ab ~1,5 km (Radon: 120 m); O₂-Verlust ~0,5–0,6× (kleineres Δm). **Haken:** hält bei 63,5 km nur mit Oberschicht ≲ ~230 K (Radon ≲ ~390 K) – mit sonnenartigem XUV braucht es einen IR-Kühler (CO₂ wie bei Venus/Mars); kein Xenon-See am Meeresgrund (Sättigung bei 280 K erst 48 bar), aber Xenon-Hydrat im kalten Tiefenwasser könnte den Druck auf wenige bar ziehen; Xenon muss als Eis (unter ~45 K) in den Planeten. **Blind geprüft ([Weltkarte](weltkarte.md) 5.13):** Radon hält sich besser (bis ~510 K Exobase, Xe ~250 K), Xenon ist in der Herkunft glaubhafter (r-Prozess-Gipfel bei A ≈ 130, ohne Aktinide), hat milderes Wetter (Wolken ab 1,6 km statt 80 m) und friert erst unter 219 K aus (Radon unter 282 K – Nachtseite eines gebundenen Planeten!). **Beide** brauchen 1–5 % CO₂ als Kühler (sonst fliegt die Oberschicht weg) und eine Luft, die nach der aktiven Phase des Sterns kommt; Xenon zusätzlich einen ruhigen Stern (XUV ≲ 3·10⁻³ W/m²). **Hydrat zieht beide unter 10 bar** (Xe ~1,4–5, Rn ~0,1–3,6 bar bei 275–285 K Tiefenwasser); der Radonsee legt den Druck nicht fest. **Frage des Spielers: Was bräuchte warmes Tiefenwasser?** Eigene Einschätzung (Stufe C, nicht gerechnet): Das Tiefenwasser hat die Temperatur des kältesten Oberflächenwassers, das absinkt (Erde: Polarmeere, ~275 K; Kreidezeit ~285–293 K). Für 10 bar Xe braucht es ≥ 291–301 K überall, auch auf der Nachtseite: ein Treibhausklima (die 1–5 % CO₂ als Kühler oben wärmen unten mit, bei 10 bar stark), kleine Tag-Nacht-Unterschiede durch die dichte Luft, eventuell sehr salziges Meer (Salz verschiebt die Hydratgrenze um einige K). Vorbild: Kreidezeit, Bodenwasser 17–25 °C (Huber et al.; „warm saline bottom water“, Brass et al. 1982). Zu rechnen. **Spieler (11. Dezember 2026):** Die Nachtseite ist kein hartes Problem, solange nicht geprüft ist, ob bei 63,5 km eine 3:2-Resonanz von Drehung und Umlauf möglich ist (Frage 61). **Blind geprüft ([Weltkarte](weltkarte.md) 5.15):** Warmes Tiefenwasser ist möglich, die Gefahr ist eher zu heiß: Unter Albedo ~0,49 geht das Treibhaus durch, bei 1 % CO₂ und Albedo 0,57–0,65 liegt das Mittel bei ~305–335 K. Die Kältefalle ist die kälteste nasse Oberfläche (Nachtseite oder Pole ≥ 293–295 K), nicht nur das Tiefenwasser. Kreidezeit-Bodenwasser mit normalem Salz liegt genau auf der Hydratgrenze; Sole (100–200 g/kg) gibt Abstand, braucht aber Verdunstungsbecken auf 4–30 % der Fläche. Neu: Hydratgletscher im Hochland, Xenonwolken an der Tropopause, CO₂ auf dem kleinen Planeten kaum nachzuliefern, und ein Widerspruch zu 5.13 (1–5 % CO₂ als Kühler oben gegen ein zu starkes Treibhaus unten). In 3:2 wird es eher zu heiß (nur mit 0,01–0,3 % CO₂). **CO₂-Widerspruch gerechnet ([Weltkarte](weltkarte.md) 5.16, Stufe C):** Die Oberschicht braucht nur ~0,3–1 % CO₂ (mehr bringt oben kaum etwas); Engpass ist das XUV des Sterns (≲ 2·10⁻³ W/m² am Planeten). **Frage des Spielers: weiter draußen?** Ja, um ~10–30 %: dann tragen 1–5 % CO₂ auch bei dunklerem Himmel (auch 3:2), das XUV sinkt 1,2- bis 1,7-fach. Kühler als ~305 K im Mittel darf es nicht werden, sonst friert Hydrat das Xenon aus. **Blind geprüft (5.16): meine Aussage widerlegt.** Oben braucht es ≳ 1–5 % CO₂ **und** einen außergewöhnlich ruhigen Stern (XUV am Planeten ≲ 0,3–1·10⁻³ W/m², XUV/L ≲ 5·10⁻⁷, ~7× ruhiger als die Sonne). Der Abstand bringt nur ×1,10–1,15; CO₂ ist unten ein schwacher Hebel, die Albedo (0,52–0,56) dominiert. **Neu und sehr eng:** CO₂ hält nur ~10⁵–10⁶ a (entweicht durch das schwerere Xenon), O₂ 10⁴–10⁵ a, und der Planet ist **geologisch tot** (6·10⁻⁴ W/m², kein Vulkanismus). Die Luft braucht also eine Quelle oder muss jung sein. Auswege offen: junge Luft, Weltsetzung für eine Quelle, Kreislauf durch Leben, andere Kühlung, größerer Planet. **Frage des Spielers: mehr Radioaktivität im Kern?** Ja (Stufe C, 5.16 Nachtrag): „tot“ folgt nur aus erdähnlicher Radioaktivität je kg. Mit 120–600× davon (0,1–0,5 W/m²) schmilzt das Innere teilweise, Vulkanismus wird möglich; das passt zur Xenon-Herkunft (Xenon-Gipfel ~100× über den Aktiniden gibt ~0,2–0,6 W/m²). Braucht kohlenstoffreiches Baumaterial. **Blind geprüft (5.16):** Fenster **0,15–0,4 W/m²** (am besten 0,2–0,3), nur aus **Uran und Thorium** (30–85 ppm, thoriumreich; Kalium geht nicht) – passt zum r-Prozess. Kohlenstoff 1–2,5 % (bis 4 %, wie kohlige Chondrite), kleiner oder kein Eisenkern. Neu: Frische Lava frisst O₂ (über ~0,2 W/m² mehr als das Entweichen). Oberfläche bei 0,15–0,2 W/m² 1–10 Mio a alt, Blockgebirge bis ~10 km. Offen: ob die U/Th-reiche Kruste wieder eingeschmolzen wird (sonst erlischt der Vulkanismus wie beim Mond). O₂ hält ~10⁵ a (0,7–3·10⁵), nicht 10⁴. **Spieler (11. Dezember 2026):** Großer Kern in Ordnung; mehr Geologie ist besser; **aber es muss uralte Krustenreste geben (~800 Mio a, Planet ~1 Mrd a) – für Wissenschaft an der frühen Kruste.** **Eigene Rechnung (Stufe C, 5.16):** Die Dichte 5 526 kg/m³ verlangt bei so geringem Druck einen Merkur-Kern (55–75 % der Masse, Mantel 10–23 km); der dünne Mantel schmilzt erst bei ~0,2–0,6 W/m², das Fenster wird enger. Kohlenstoff kommt am besten spät mit dem Xenon-Eis. Gleichmäßig verteilter Vulkanismus ließe nichts 800 Mio a überleben; nötig ist gebündelter Vulkanismus (wie Tharsis) mit stabilem altem Hochland. **Gerechnet (Stufe C, 5.16):** Vorbild Mond (KREEP): eine Provinz mit 2–10× mehr U+Th auf 10–50 % der Fläche ist vulkanisch (0,4–1 W/m², 800–2 000 kg/s Magma, genug CO₂). Das alte Hochland (0,1–0,2 W/m²) bleibt unter der Schmelze; angereicherte Kruste hält das Innere sogar kühler. Erosion nimmt 1–4 km in 800 Mio a: alte Gesteine bleiben (unter Sedimenten, in Schluchten), alte Landschaften nicht. ~70–250 ppm U+Th im Silikat. **Blind geprüft (5.16): stimmig, mit Zeitvorbehalt.** Kern Fe-Ni mit 10–30 % Platinmetallen (61–68 % der Masse; das Meer zählt mit, Gestein ~5 850 kg/m³), Gesteinsschale 15–20 km, 25–45 ppm U (Th/U ≈ 4). Provinz am besten im Meeresbecken (15–30 %, 0,7–1,3 W/m²): Karbonate und nasse Sedimente werden begraben und schmelzen; das trockene Hochland bleibt 200–500 K unter der Schmelze (der Metallkern gleicht Wärme aus, nur das Magma in der Provinz schützt das Hochland). Datierung sehr gut, Zirkon aber strahlengeschädigt. **Kohlenstoff reicht nur für ~100–600 Mio a: Die dichte Luft sollte höchstens ~300 Mio a alt sein.** **Entschieden (11. Dezember 2026):** Provinz im Meeresbecken, Platinmetalle im Kern; das Alter der Luft ist noch offen. **Neu offen (Stufe C, 5.16): Wie kommt die Luft an?** Einschläge treffen mit 40–64 km/s, dem 36- bis 57-fachen der Fluchtgeschwindigkeit – große Eiskörper tragen eher Luft ab, als sie zu liefern. Wege: sanft als Staub (braucht einen Träger, der Xenon warm hält), von innen über die Vulkane (der Planet entstand kalt und wanderte nach innen), langsame Trümmer auf ähnlicher Bahn, oder eine Setzung. **Weg von innen gerechnet (Stufe C, 5.16):** Für Kohlenstoff und Wasser trägt er (Minerale halten bis 700–900 K, frei erst beim Begraben in der Provinz; das Material muss nach der Kernbildung dazukommen). Für Xenon nicht: Es hält im warmen Inneren nicht und gast in ~10 Mio a aus, mitten in der aktiven Phase des Sterns. **Spur:** 5.12 fand den Stern radiativ – dann hätte er kaum eine Korona, keine aktive Phase und von selbst das kleine XUV, das Xenon braucht. 5.12 setzte das XUV aber wie bei einem K-Zwerg an (Widerspruch). Zu prüfen. **Nachprüfungen (5.17):** Xenon-Hydrat gemessen: bei 10 bar ab **291,5 K** (Meerwasser ~290,3 K), ~3 K tiefer als bisher – die kälteste Meeresoberfläche muss nur über ~290 K bleiben. O₂ hält ~10⁵ a (gelöst), CO₂ 1–2·10⁵ a; das Meer entweicht nicht, wird aber in 0,4–1,2 Mrd a verbraucht, wenn der Sauerstoff aus Wasser stammt. Xenon braucht eine Exobase ≲ 235–290 K; der Ionenverlust liegt bei 0,2–10× dem Budget. **Entschieden (11. Dezember 2026, Spieler): Hauptgas Xenon (Radon bleibt formal Alternative), dichte Luft ≤ 300 Mio a.** Davor war Grünhafen fast luftlos; Meer und Leben wären etwa so jung (eigene Einschätzung). **Eigene Rechnung ([Weltkarte](weltkarte.md) 5.18, Stufe C): Xenon hält auch 300 Mio a nicht**, außer im mildesten Fall – das XUV heizt die Oberschicht auf ≳ 600 K, Xenon strahlt nicht ab, 1 % CO₂ kühlt zu wenig, dann geht die Luft in 0,06–23 Mio a. Auswege: starker Kühler, kleine Heizeffizienz, größerer Planet (1:50), noch jüngere Luft. Blind zu prüfen. **Einwand des Spielers: von außen?** Ja – nur der schnelle Weg (40–64 km/s, bringt 1 300–3 300× die Bindungsenergie je kg) scheidet aus. **Langsam aus Grünhafens eigener Umlaufbahn** (ein zerfallener Eismond aus Xenon-Hydrat, Ringregen mit ~0,8 km/s) liefert Xenon, CO₂ und Wasser laufend und hebt die Kohlenstoffgrenze auf; das Alter der Luft wäre das Alter des Rings. Gegen eine heiße Oberschicht reicht aber auch er nicht (Mond 28 km bis unmöglich); bei kühler Oberschicht genügt ein Mond von ~5–12 km. Spur: Der Ringregen bringt Wasser in die Heizschicht und könnte sie selbst kühlen (Weltkarte 5.18 Nachtrag, Stufe C). **Klima, drittes Modell (5.17, Linie für Linie):** CO₂ ist ein starker Hebel (0,1 → 5 % gibt +45–65 K); Runaway erst ab ~330 W/m²; für 305–320 K passen **0,1–1 % CO₂** bei Albedo 0,45–0,58; Tag-Nacht-Kontrast nur 2–5 K. Oben will die Oberschicht ≳ 1–5 % CO₂ – bei ~1 % treffen sich beide knapp. **Der Stern (5.17, blind):** Er ist **nicht radiativ**, sondern sonnenartig mit Konvektionshülle und Korona (G/K-artig, 4 400–5 900 K); aktive Phase 5–300 Mio a, danach XUV 4–100× über dem, was Xenon verträgt. Die Spur „Stern ohne Korona“ ist tot; Xenon muss spät kommen, die junge Luft (≲ 300 Mio a) wird wahrscheinlicher. |

<a id="weltenbau"></a>
## 13. Weltenbau: Gesetze dieses Universums

Eigener Abschnitt seit 8. Dezember 2026 (Wunsch des Spielers): was in dieser Welt gilt, warum, und was daraus folgt. Spielregeln stehen weiter oben, hier steht die Welt. Neue Festlegungen kommen hierher, auch die, die nur Überlegung sind; jeweils mit Datum und ob entschieden.

**Was schon feststeht** (Kurzfassung, Einzelheiten in den Abschnitten):
- **Maßstab (neu entschieden 11. Dezember 2026, Frage 62): 1:100.** Grünhafen ist eine Erde mit R ≈ 63,5 km, g 9,81, Erddichte, also **G = 100× real** (Kerbin ist ~9,5× größer). Fluchtgeschwindigkeit 1,12 km/s, Kreisbahn am Boden 789 m/s, Umlauf 8,4 min. Was neu zu rechnen ist: [13.0](weltenbau-archiv-2.md#neu-1-100).
- ~~**Schwerkraft:** Bei der Standardgröße Kopernikus ist Grünhafen mit Erddichte eine Erde bei der 1000-fachen Gravitationskonstante (Frage 10).~~ (überholt durch 1:100) Alles ist klein und dicht, Monde und Ringmonde sind teils viel dichter als Eisen.
- **Licht:** echtes c = 3·10⁸ m/s (Frage 55, [13.1](weltenbau-archiv-2.md#licht)).
- **Die Sonne** ist ein kompakter glühender Körper ohne Fusion, ihre Energiequelle ein Rätsel ([13.2](weltenbau-archiv-2.md#sonne)). **Sie gibt kaum EUV** (entschieden 10. Dezember 2026, Frage 59): Nur so bleibt die Oberschicht der Radonluft kalt genug, um zu halten. *(Überholt, [Weltkarte](weltkarte.md) 5.12 und 5.17, beide blind: Die Sonne ist ein gewöhnlicher, **sonnenartiger Fusionsstern** (G/K, 4 400–5 900 K) mit Konvektionshülle und Korona. „Kaum EUV“ ist nicht möglich – aktiv 1–9 W/m² für 5–300 Mio a, alt 4–100× über dem, was Xenon verträgt.)*
- **Zeit:** Die Spielzeit ist die echte Zeit (entschieden 8. Dezember 2026, [13.3](weltenbau-archiv-2.md#zeit)).
- **Luft (neu entschieden 11. Dezember 2026, Frage 62): ~10 bar, 99 % ASR, 1 % O₂ (10 kPa).** Am Meeresgrund liegt eine Schicht flüssigen Radons (4,4 g/cm³); sie legt den Luftdruck auf den Sättigungsdruck des Tiefenwassers fest (~280 K → ~10 bar). *(Stand nach den Prüfungen 5.13–5.17: **Hauptgas Xenon, entschieden 11. Dezember 2026** (Radon formal Alternative); die dichte Luft ist ≤ 300 Mio a alt. Die Radonschicht legt den Druck nicht fest, das Hydrat bildet sich vorher; 10 bar Xenon halten, wenn die kälteste Meeresfläche über ~290 K bleibt. Klima 305–320 K bei 0,1–1 % CO₂. Ob Xenon gegen den sonnenartigen Stern überhaupt hält, ist offen (5.18: eigene Rechnung sagt nein, außer im mildesten Fall). Was steht und was offen ist: [Weltkarte](weltkarte.md), Abschnitte 2 und 3.)* Kein Mensch atmet hier – die einheimischen Aliens haben Vogellungen ([Weltkarte](weltkarte.md) 5.9). Feuer brennt praktisch nicht. **Das System ist 1 Mrd a alt** (Panspermie). *Bisher (Frage 59):* Grünhafens Luft ist **1 bar: 80 % anomalös stabiles Radon (ASR), 20 % O₂**, Spuren von N₂ und CO₂ (184 u im Mittel). Das Radon entsteht aus dem Zerfall von U-238 (~1 500 ppm im Planeten, thoriumarm, System 3 Mrd Jahre alt) und bleibt, weil Rn-222 in diesem Universum stabil ist – **die vierte Anomalie**, eine einzige Kernsorte. Die Luft ist gebunden, kühlt trocken mit 80 K/km und feucht mit ~20–30 K/km ab, Schnee liegt über 350–660 m, die Radon-Decke bei 2,3–3,1 km, der Schall läuft mit 144 m/s, Feuer brennt ([13.12](weltenbau-archiv-2.md#luftschichten), [13.13](weltenbau-archiv-2.md#luftchemie); Rechnungen in Anhang O.8–O.12). **Sie ist die Luft des ganzen Universums**: Wo uranhaltiges Gestein altert, entsteht ASR ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)).
- **Drehsinn:** Die Bahnen laufen von Norden (−y) aus gesehen gegen den Uhrzeigersinn, die Planeten drehen sich meist mit. **Grünhafen ist eine Anomalie** und dreht sich rückwärts (Frage 12, [Drehung](plan-2026-12-26.md#drehung)).
- **Ringfels und seine Monde:** Schäferhunde, ein Lückenmond, ein Dunstmond mit Methanseen wie Titan (0.6.24).
- **Weltblatt** (geplant): die Konstanten und Dichten an einer Stelle, mit einem Test, der Schwerkraft, Fluchtgeschwindigkeiten, Umlaufzeiten und Temperaturen nachrechnet.

<a id="neu-1-100"></a>
### 13.0 Neu nach Frage 62: Maßstab 1:100, 10 bar Radon, 1 % O₂, 1 Mrd a (11. Dezember 2026)

**Entscheidung des Spielers.** Der Maßstab 1:1000 trägt keine Luft (Weltkarte 5.4–5.9). Neu: 1:100, also immer noch ~10× kleiner als KSP.

**Was die Entscheidung trägt** (blind geprüft, Weltkarte 5.6–5.9):
- **Radon hält bei 63,5 km sicher** (bei 45 km bis ~275 K Oberschicht; λ wächst mit R).
- **10 kPa O₂ bei 10 bar** reichen großen, aktiven Aliens (Bedarf ~7–8 kPa) – mit Vogellungen, weiten Atemwegen, Wärmetauschern.
- **O₂-Verlust:** bei 63,5 km noch weitgehend diffusionsbegrenzt, höchstens ~3,6 km Wassersäule je 1 Mrd a (≈ 1,3 Erdmeere). Die Pflanzen liefern laufend nach; die O₂-Zeit ist kürzer als das Systemalter.
- **10 bar** liegen an der Obergrenze (Radonschicht im Tiefenwasser bei ~280 K). Offen: Radon-Hydrat im kalten Tiefenwasser könnte den Druck auf 1–5 bar drücken.

**Eigene Überschlagszahlen (Stufe C):** M = 5,9·10¹⁸ kg; Luftsäule ~102 t/m² (10× Erde), Skalenhöhe 1,1 km, Dichte am Boden ~100 kg/m³; trocken 105 K/km, Radonwolken ab ~120 m; Schall ~134 m/s; Wind 10 m/s drückt wie 87 m/s auf der Erde.

**Neu zu rechnen (Reihenfolge nach der Regel der Enge):**
1. **Frage 63: Herkunft des Radons und die Wärme** – aus Uran in 1 Mrd a ergäbe das ~23 W/m² Erdwärme. Engste neue Frage.
2. **Sonne und Bahn:** Masse, Abstand, Jahr, Leuchtkraft (F5) – bei G = 100× und 1 Mrd a.
3. **Drehung (Frage 61):** Fluten, thermische Flut, Luftflut mit 10 bar.
4. **Raketen und Flug:** Der Start führt durch 100 t/m² Luft mit 100 kg/m³ am Boden; oberhalb ~15 km ist fast Vakuum. Flugzeuge tragen leicht, Raketen müssen langsam durch die unteren km.
5. **Der Rest des Systems** (Monde, Ringe, Leiter der Körper) bei G = 100×.
6. **Code:** Größen, `sound.ts` (10 bar, 99 % Radon), Weltblatt-Test, Spielzeiten (Umlauf 8,4 statt ~2,7 min).

Bis dahin gelten alle Zahlen mit G = 1000× im Plan als **überholt**.

**Merkliste aus dem alten Anhang (Sichtung 11. Dezember 2026)** – Einsichten, die nicht am alten Maßstab hängen; sie kommen beim Neuschreiben an ihre Stelle:

- **Leben und Kultur (aus L 7):** **Leben/Kultur:** 13.4 „Funde könnten Module freischalten (Frage 1)“ · nur Instrumente; „Riff ohne Fische“ · kleine Fische; „keine Warmblüter, keine Vögel“ · Bewohneroption „Gefiedert“, intelligente Bewohner; „Kein Feuer“ (13.4, 13.9) · „Boote nach dem Feuer die älteste Technik“ und Feuerwerk (13.5).
- **Eis (aus O.0 Punkt 8):** **Eis und Kälte (13.17, 13.18, 13.24, 13.34).** Offenes Wassereis hält über Gyr nur unter ~110 K (nicht 200 K): Frostkern (153 K) verlöre seine 376-m-Schale in ~0,5 Mio a, die Gürteloberflächen (134–138 K) wären trocken – rettbar nur mit hoher Albedo. Salzlaufs Ringe: der Plan nimmt die Planetenstrahlung mit 275 K Boden, ein Treibhausplanet strahlt mit ~81 K ab → Ringe ~60–89 K; bei den genannten 92–118 K würde PFC-Reif km je Mio a absublimieren. Der Reif hält nur, weil er weiß und kalt ist.
- **Gesellschaft (aus O.0d, Prüfung von 13.37):**
  
  2. **Stickstoff ist der Engpass, nicht Licht oder Fläche:** ohne N₂ in der Luft (13.4) keine Fixierung, kein Kunstdünger; Verwitterung liefert 25–110 t N/a fürs ganze Land, 10⁵ warmblütige Esser brauchen ~290 t → nur mit > 80–90 % Rückführung.
  3. **„Kein fossiler Vorrat, weil nie verbrannt“ ist umgekehrt:** Lagerstätten entstehen gerade aus *nicht* Verbranntem; die O₂-Bilanz des Plans verlangt sogar 10⁶–10⁷ kg begrabenen Kohlenstoff im Jahr.
  4. **„1 % hier gegen ~20 % auf der Erde“ vergleicht Nahrung mit HANPP:** Menschen essen auf der Erde ~1,5 % der Land-NPP – der Fußabdruck ist relativ gleich groß, nicht 20× kleiner; die Pointe kippt.
  6. **„Wer die Photosynthese drosselt, verliert seine Luft“:** falscher Mechanismus (maßgeblich sind Rodung und Bodenoxidation), schärfere Folge: mit der richtigen O₂-Säule (66 kg/m²) kostet der Umbruch für 20 % Acker 5–10 % der Atemluft.
  8. **„Drei bis vier Städte zu je 10 000“** sind 3–4·10⁴, nicht 10⁵.
  9. **Dreifache Ernte schwach gestützt:** 1,64× Licht wirkt wegen Lichtsättigung unterlinear; die 2,7 m Regen sind unbegründet (O.6) und laugen aus; 190/3 = 63 km² (21,5 %), nicht 59 km² (20 %).


<a id="licht"></a>
### 13.1 Lichtgeschwindigkeit und Schwarze Löcher

Entschieden am 7. Dezember 2026 (c = 300 km/s), **neu entschieden am 10. Dezember 2026 (Frage 55): c ist das echte, 3·10⁸ m/s.** Das langsame Licht ist aufgegeben – es machte die Sonne energetisch unmöglich, verlangte ein skaliertes α und brachte im System nichts Spürbares.

- **Im System spürt man c nicht.** Quer durchs System braucht das Licht etwa 20 ms, der Falke schafft mit vollem Tank (1 900 m/s) 6·10⁻⁶ c. Zeitdehnung und Höchstgeschwindigkeit sind für das Spiel ohne Bedeutung.
- **Lichtzeiten:** Sonne → Grünhafen **1,6 ms**, Sonne → Gürtel ~7 ms, zum nächsten Stern ([13.29](weltenbau-archiv-2.md#nachbarschaft), 9,5·10¹¹ m) **53 Minuten**. Funk hat im System keine merkliche Laufzeit.
- **Was c bestimmt:** Die Sonne bezahlt 3 Mrd Jahre Licht mit **0,13 %** ihrer Masse-Energie ([13.20](weltenbau-archiv-2.md#sonneantrieb)) – der Vorrat reicht, offen ist der Umsatz (Frage 56). Die Feinstrukturkonstante bleibt 1/137, Atome und Chemie sind die irdischen. Der Lichtdruck am Boden ist 7,4·10⁻⁶ Pa (1,64-mal irdisch).
- **Größe Schwarzer Löcher:** r = 2·GM/c². Bei unserer Sonne (mit G = 1000× real) wären das 7,4 µm; ein Loch mit 1 km Radius bräuchte 1,3·10⁸ Sonnenmassen. Schwarze Löcher sind damit in diesem System keine Spielobjekte.
- **Sternreisen** sind langsam, nicht relativistisch: bei 250 m/s 120 Jahre zum nächsten Stern. „Die Heimat verändert sich" (Frage 3) kommt aus der Reisedauer, nicht aus Zeitdehnung.

<a id="sonne"></a>
### 13.2 Die Sonne ist kein gewöhnlicher Stern

> **Neu gerechnet am 11. Dezember 2026 (Maßstab 1:100, G = 100×, blind geprüft, [Weltkarte](weltkarte.md) 5.12): Die Sonne kann ein gewöhnlicher Fusionsstern sein** – K-artig, ~3,5–4,5·10⁻⁴ M☉ (7–9·10²⁶ kg), T_eff ~4 000–5 500 K, Abstand 0,013–0,025 AU, Jahr 3–7 Tage, Hill-Radius 43–78 R, Lebensdauer mehrere Mrd a. Die Zerfallssonne (Idee des Spielers) trägt nicht. **Neue Folgen:** Grünhafen wird in 10⁴–10⁸ a gebunden (Frage 61); die Korona gibt XUV wie die Sonne – „UV-arm“ gilt nur fürs nahe UV (Widerspruch zur Setzung, offen). *Blind bestätigt (5.17): Der Stern ist sonnenartig mit Konvektionshülle (G/K-artig), alt 4–100× mehr XUV, als Xenon verträgt.* **Der Abschnitt unten gilt für G = 1000× und ist überholt.**

Entschieden am 8. Dezember 2026.

- Grob überschlagen: Ein Fusionsstern kann bei keiner Wahl der Gravitationskonstante so klein sein wie unsere Sonne. Stärkere Schwerkraft macht Planeten mit Erdschwere winzig (bei 1000-facher Konstante hätte die Erde 12,7 km Durchmesser), Sterne schrumpfen aber viel weniger: Ein sonnenähnlicher Stern hätte dann etwa 20 000 km Radius, gut das 3 000-fache eines solchen Planeten.
- Unsere Sonne hat nur etwa die 850-fache Masse von Grünhafen (3·10⁷-mal zu leicht für einen Stern) und ist mit etwa 82 600 kg/m³ zehnmal dichter als Eisen.
- **Entscheidung:** Sie ist ein kompakter, sehr dichter, glühender Körper, kein Fusionsstern. Woher ihre Energie kommt, ist ein Rätsel und ein Forschungsziel: Wer ihre Masse und Dichte misst, merkt, dass etwas nicht stimmt.
- **Als Nächstes dazu:** ein Weltblatt mit den festgelegten Konstanten und Dichten, abgesichert durch einen Test, der Schwerkraft, Fluchtgeschwindigkeiten, Umlaufzeiten und Temperaturen nachrechnet. Die Messungen im Spiel stützen sich darauf.

<a id="zeit"></a>
### 13.3 Zeit

**Entschieden am 8. Dezember 2026: Die Spielzeit ist die echte Zeit, für die Biologie gibt es keinen Zeitraffer.** Es gilt der erste Punkt unten. Die Abwägung bleibt zum Nachlesen stehen. Bei Kopernikus dauert ein Jahr auf Grünhafen 59 min, ein Sonnentag 19,9 min, ein Jahr auf Ringfels 19 h. Zwei Möglichkeiten:

- **Die Spielzeit ist die echte Zeit.** Dann gelten die Zahlen, wie sie sind: 9,81 m/s², bei Erddichte die 1000-fache Gravitationskonstante (Frage 10). Die Wesen leben in sehr schnellen Rhythmen, die Jahreszeiten wechseln alle Viertelstunde.
- **Die Spielzeit ist gerafft** (die Welt läuft f-mal langsamer, als man spielt). Dann gilt, was der Spieler vermutet hat (8. Dezember 2026): **Die Schwerkraft ist in Wahrheit f²-mal kleiner.** Bahnen und Fallen sehen im Spiel gleich aus, aber in Weltsekunden dauert alles f-mal länger, und eine Beschleunigung ist Weg durch Zeit zum Quadrat. Rechnung dazu:
  - Mit f = √1000 ≈ 31,6 wäre die Gravitationskonstante genau die echte: Grünhafen mit Erddichte und 6,35 km Radius hat dann wirklich 0,0098 m/s², ein Jahr dauert 31 h, ein Tag 10,5 h.
  - Der Preis: Dann ist auch alles, was man im Spiel sieht, 31,6-mal schneller als in der Welt. Der Astronaut, der in einer Sekunde einen Schritt macht, bräuchte in seiner Welt eine halbe Minute; eine Flamme, ein Sprung, das Fahrwerk, alles im Zeitraffer. Für Bahnen stört das nicht, für alles am Boden schon.
  - Ein Mittelweg (wie KSP, das nichts erklärt): Die Welt ist, wie sie aussieht, und das Rätsel ihrer Gesetze (dichte kleine Körper, die seltsame Sonne) gehört zum Weltenbau.
- Die Antwort bestimmt die Biologie (13.4), die Uhren im Spiel und das Weltblatt.
- **Zum Zählen:** Ein Erdjahr sind 8 900 Jahre auf Grünhafen (Umläufe von 59 min), 26 400 Sonnentage und 17 500 Drehungen. Eine Milliarde Erdjahre sind also knapp 9 Billionen Umläufe. Merkur hat in 4,6 Mrd. Jahren etwa 19 Mrd. Umläufe hinter sich, Grünhafen schafft schon in einer Milliarde Jahre das 470-Fache, in gleichen 4,6 Mrd. Jahren das 2 100-Fache. Das System muss dafür weit genug auseinander liegen; im Spiel laufen die Bahnen auf Schienen und sind ohnehin stabil.

<a id="leben"></a>
### 13.4 Leben: Biologie von Grünhafen und Exobiologie

**Die Entscheidungen vom 8. Dezember 2026** (bleiben gültig, wo Teil 1 und 2 sie nicht verschieben):

- **Grünhafen ist eine Insel, und das Meer ist sein größter Lebensraum.** Entschieden am 8. Dezember 2026 (Frage 34): **42 % Wasser**, 294 km² Land, 212 km² Meer, größte Insel 181 km² (gut zwei Fünftel von Usedom), dazu eine Nachbarinsel. Wie viele Arten ein Gebiet trägt, wächst grob mit der vierten Wurzel der Fläche – **aber Fläche allein zählt nicht**: Auf der Erde liegen in Riffen weniger als 1 % der Meeresfläche und darin rund ein Viertel aller Meeresarten. Und das Meer ist **geschichtet** (Lichtzone, Dämmerzone, Tiefe, Meeresboden, Quellen), jede Schicht ein eigener Lebensraum. Erwartung: an Land etwas weniger Arten als vorher, **im Meer deutlich mehr**. Grünhafen ist damit kein ärmerer, sondern ein reicherer Planet geworden. Auf Inseln gilt die **Inselregel**: Große Tiere werden kleiner (Zwergelefanten auf Sizilien und Malta), kleine größer (der Komodowaran ist auf 390 km² das größte Raubtier). Erwartung für das Land: Pflanzenfresser bis zu einigen hundert Kilogramm, Räuber bis zu einigen zehn Kilogramm, keine Riesen.
- **Riffe und Schelfe** (8. Dezember 2026, Wunsch des Spielers): In den warmen Flachmeeren wachsen riffbauende Lebewesen wie die Korallen der Erde – sie brauchen Licht, Wärme und Kalk. Bei 20-Minuten-Tagen und 62 K je km ist das Flachwasser fast überall warm, Riffe dürfen also breit sein. Sie sind **vom Ballon und aus der Luft zu sehen** (türkisfarbene Untiefen, weiße Brandung) und damit ein Lockruf ohne Instrument. Ein Unterschied zur Erde: Die Flut hebt das Wasser um 25,6 m, alle 10 Minuten (die Sonne, [13.8](weltenbau-archiv-2.md#schwerluft)); bei Ebbe fällt ein breiter Wattgürtel aus nacktem Fels trocken ([13.31](weltenbau-archiv-2.md#see)) – das Leben am Wasser spielt sich **unter** der Niedrigwasserlinie ab.
- **Der Rhythmus wird zu schnell, um ihm zu folgen.** Tag 20 min, Jahr 59 min. Meere und Böden gleichen so schnelle Wechsel fast aus: kaum Unterschied zwischen Tag und Nacht, kaum Jahreszeiten, das Klima hängt fast nur von Breite und Höhe ab. Das ähnelt den Tropen, und die sind auf der Erde die artenreichsten und stabilsten Gebiete. Kleine, schnelle Wesen (Einzeller, Insekten, Blüten, die sich jeden Tag öffnen) folgen dem Takt; große mitteln ihn weg. Sie blühen und vermehren sich das ganze Jahr, schlafen in vielen kurzen Stücken und kennen keinen Winterschlaf und keine Wanderung der Jahreszeiten. Augen müssen alle zehn Minuten zwischen hell und dunkel wechseln.
- **Lebensdauer:** Sie hängt an Körpergröße und Gefahren, nicht an der Länge des Tages. Auf Inseln mit wenig Räubern leben Tiere eher länger und bekommen weniger Junge (Inselsyndrom). Kürzer wird das Leben also nicht. Die Wesen sind nur im Schnitt kleiner, und kleinere leben kürzer.
- **Klimazonen sind zusammengedrückt.** Vom Äquator zum Pol sind es 10 km, Schnee liegt auf wenigen hundert Metern Höhe. Übergänge zwischen Lebensräumen liegen überall, und an solchen Übergängen ist die Vielfalt am größten. Das passt zum Ziel: **mehr Interessantes pro Quadratkilometer**.
- **Einschläge sind sanft.** Im System bewegt sich alles mit einigen hundert m/s statt mit 20 km/s wie auf der Erde. Ein Einschlag bringt pro Kilogramm etwa ein Tausendstel der Energie, ein Massenaussterben durch Einschläge ist kaum möglich. Das stützt ein altes, stabiles, dichtes Ökosystem, anders als bei Kerbin.
- **Leben reist zwischen den Körpern.** Grünhafens Fluchtgeschwindigkeit ist 353 m/s, eine Umlaufbahn 250 m/s. Jeder größere Einschlag wirft Gestein in den Raum, das bei Nachbarn landet. Lithopanspermie ist hier fast sicher, viel leichter als zwischen Erde und Mars. Folgen: Das Leben im System hat einen gemeinsamen Ursprung (gleiche Bausteine, gleiche Händigkeit, ähnlicher Code), es kann älter sein als Grünhafen selbst und muss sich dort nicht schnell entwickeln. Das System ist ein **Archipel**: Jeder Körper ist eine Insel, die immer wieder neue Siedler bekommt, und das hält die Vielfalt hoch. Zwischen Sternen ist es viel schwerer, aber über lange Zeit denkbar.
- **Verträglichkeit hat zwei Seiten:** Was ähnlich gebaut ist, kann man vielleicht essen, es kann aber auch krank machen. Das ist ein Grund für Quarantäne nach der Rückkehr und ein Lockruf für die Wissenschaft.
- **Leben zwischen den Körpern** (Weltraumwale): Es bräuchte Licht (die Sonne), Stoff (Gürtel, Ringe) und einen Weg, sich zu vermehren. Am ehesten in den Ringen von Ringfels: Brocken mit Belag wie Flechten, die Brocken kaum bremsen. Große Wesen im freien Raum bleiben Fantasie, als seltener Fund aber reizvoll.

- **Wer steckt im Anzug?** Der Spieler kann sich noch nicht entscheiden. Wichtig ist das, weil ein besserer Anzug ohnehin einen abnehmbaren Helm nahelegt, und dann sieht man das Wesen. Richtungen, die zur Welt passen:
  - **Amphibisch:** Grünhafen hat Meere und Wälder, eine Lebensform zwischen Wasser und Land; große Augen, glatte Haut. Erklärt den Namen „Hafen“.
  - **Gefiedert, leicht gebaut:** bei 9,81 m/s² eher nicht fliegend, aber mit Resten davon; passt zum Fliegen als Kern des Spiels.
  - **Weichtierartig (wie Kraken):** viele Greifarme, klug, ungewöhnlich; schwer in einen Anzug mit zwei Beinen zu bringen.
  - **Pflanzenhaft oder pilzartig:** lebt vom Licht der rätselhaften Sonne; passt zu ihrem Rätsel ([13.2](weltenbau-archiv-2.md#sonne)), wirkt aber fremd.
  - **Entschieden:** Es passt in den heutigen Körperbau (zwei Beine, zwei Arme, aufrecht, Größe des Anzugs); der Anzug wird nicht umgebaut. Der kurze Tag passt zu Wesen mit kurzem Schlaf in vielen Stücken.
- **Exobiologie:** Leben auf anderen Körpern und im All als Lockruf zum Erkunden ([1a](plan-2026-12-26.md#seele), [stufen/erkundung.md](../stufen/erkundung.md)). Plätze, die sich anbieten: Dämmers Methanseen (Leben in flüssigem Methan, wie es für Titan diskutiert wird), die warmen Ränder der Lavaseen auf Glutstein, unter dem Eis von Frostkern bei den Geysiren, im Staub der Ringe. Funde könnten Module freischalten (Frage 1).
- **Die Luft dürfte nicht halten** (gefunden am 8. Dezember 2026, Frage 20): nachgerechnet in [13.6](weltenbau-archiv-2.md#luft), entschieden für Weg 2, schwerere Moleküle. Die frühere Zahl hier („dreißigmal langsamere Moleküle, Schall gut 10 m/s“) war falsch.

<a id="lebenbedingungen"></a>
**Teil 1: Die Bedingungen (9. Dezember 2026).** Bevor von Arten und Nahrungsnetzen die Rede sein kann, muss klar sein, was hier überhaupt *möglich* ist. Die Zahlen stehen schon im Plan (13.6, 13.8, 13.11, 13.12, 13.14, 13.20); hier werden sie zum Lebensraum.

| Bedingung | Zahl | Was sie erzwingt |
|---|---|---|
| **Licht** | 2 229 W/m² (1,64× Erde), aber **Linienspektrum** eines 5 000 K heißen Plasma (13.20) | Photosynthese ist *reichlich* möglich – aber nur auf den Linien, die da sind. Die Pigmente dieser Welt sind nicht Chlorophyll: Sie sind auf Fe-, Si- und O-Linien **gepolt**. Die Farben der Pflanzen sind darum andere, und ein irdisches Blatt wäre hier fast blind |
| **Tag** | 19,9 min Sonne zu Sonne (13.3) | Kein Tagesrhythmus, wie wir ihn kennen: Ein „Tag“ ist kürzer als ein Mittagessen. Organismen brauchen **Minutentakte**; Schlaf ist ein Nicken, kein Drittel des Lebens. Die Nacht kühlt den Boden um 5–8 K (Weltblatt) – genug, um Leben zu zwingen, nachtaktiv *oder* nachtgefroren zu sein |
| **Luftdruck** | 1 bar (13.12, Frage 59) | **Wasser siedet bei 100 °C** wie auf der Erde. Leben über 100 °C gibt es nur unter Wasser (in 100 m Tiefe bei 11 bar: ~185 °C), also **nur an Hydrothermalquellen** – das *einzige* Heißwasser-Labor der Welt. *(Bis 10. Dezember 2026: 0,3 bar, Wasser siedet bei 69 °C.)* |
| **Luft selbst** | 7,7 kg/m³, 80 % **anomalös stabiles Radon** (222 u), Mittel 184 u (13.13) | Radon ist ein **Edelgas**: chemisch träge, nicht radioaktiv, im Infraroten durchsichtig. Für Lebewesen ist es Ballast – und für irdische Besucher ein **Narkosegas** (0,8 bar). Stickstoff fehlt fast ganz |
| **Sauerstoff** | ein **Fluss**, kein Vorrat: **20 % der Luft = 20 kPa** (wie die Erde); λ_O₂ ≈ 0,7, **τ ≈ 5 000 a** (Anhang O.12) | Atmung wie auf der Erde. **Feuer brennt** – wegen des wärmearmen Verdünners Radon sogar heißer als bei uns. Und weil O₂ entweicht, ist der Luftsauerstoff **nur wenige tausend Jahre alt**: Wer ihn misst, misst die laufende Photosynthese – den Atem der Lebenden, nicht einen Vorrat. Die Photosynthese muss netto ~70 g O₂/(m²·a) nachliefern. *(Überholt durch Frage 62, 11. Dezember 2026: Bei **1 % O₂** in Xenon kommen auf 2 mol O₂ rund 200 mol Edelgas; eine stöchiometrische Methanflamme erwärmt das Gemisch nur um ~190 K statt ~2 000 K – an offener Luft brennt nichts, [Weltkarte](weltkarte.md) B3. Eigene Überschlagsrechnung, Stufe C. Feuer, Motoren und Ballonbrenner brauchen mitgeführten Sauerstoff oder einen anderen Weg.)* |
| **Stickstoff** | fehlt fast (nur Spuren N₂) | Stickstoff ist **Gestein**: Nitrate und Ammonium aus der Verwitterung, knapp und teuer. Leben ist hier **N-limitiert** – jeder Eiweißkörper ist ein Bergbauprodukt |
| **Uran** | ~1 500 ppm des Planeten (13.13, 13.15) | Die Kette endet bei Radon, und die starken Gammastrahler der irdischen Uranreihe (Pb-214, Bi-214) liegen *hinter* dem Radon – es gibt sie hier nicht. Die Strahlung kommt aus Alphastrahlern im Gestein (U, Th-230, Ra-226). **Offen:** die Dosis an der Oberfläche und was sie für Mutationsraten heißt. *(Bis 10. Dezember 2026 stand hier „Fluor überall häufig“ – entfallen mit der Perfluorkohlenstoff-Luft.)* |

**Die drei großen Folgerungen** (neu gefasst nach Frage 59).

1. **An Land und im Meer kann geatmet werden wie auf der Erde.** 20 kPa O₂ sind irdisch. Der Deckel, der bis 10. Dezember 2026 hier stand (4,5 kPa: keine Warmblüter, kleine Gliederfüßer, ein Medusenmeer), **ist mit Frage 59 gefallen**. **Entschieden (Frage 60): Warmblüter an Land und im Meer, eher wie auf der Erde** (Punkt 4). Weil O₂ ein *Fluss* ist (τ ~5 000 a), ist sein Niveau ein *Gleichgewicht der Biosphäre*: Diese Welt liefert ihren Sauerstoff ständig nach und verliert ihn an den Weltraum.
2. **Die Riffe sind der Höhepunkt.** In flachen, warmen, hellen Meeren gibt es Licht *und* Sauerstoff *und* Kalk – das ist der Ort, an dem diese Welt große, schnelle, vielfältige Lebewesen hervorbringen kann (bisherige Entscheidungen zu Riffen und Inseln gelten weiter).
3. **Die Biosphäre leckt.** Ihr Sauerstoff entweicht in den Weltraum; ihre Stickstoffquellen sind Steine. Beides hinterlässt Spuren im Gestein (Oxidationshorizonte aus Milliarden Jahren) und im Verhalten der Luft ([13.14](weltenbau-archiv-2.md#alter)) – *messbar*, und damit ein Forschungsauftrag, kein Hintergrundwissen.



**Forschungsidee: der Atem der Lebenden (9. Dezember 2026).** Weil τ(O₂) nur ~5 000 Jahre ist, ist der Luftsauerstoff **kein Vorrat, sondern ein Durchfluss**: Er kommt aus der Photosynthese und geht an den Weltraum. Damit wird eine einfache Messung zu einem der stärksten Sätze dieser Welt: **Wer den Sauerstoffgehalt misst, misst die Biosphäre im Augenblick.**
- **Was man sieht:** Ein O₂-Anteil von 20 kPa heißt „die Photosynthese läuft gerade". Fällt er, ist die Produktion eingebrochen (Jahreszeit? Krise?); steigt er, blüht die Welt.
- **Was man daraus schließen kann, ohne je ein Lebewesen gesehen zu haben:** Die *Menge* O₂ (Gleichgewicht C = Produktion × τ) und das Isotopenverhältnis (¹⁶O/¹⁸O, wie auf der Erde) verraten, *dass* photosynthetisches Leben arbeitet – aus dem Orbit, aus der Luft, ohne Landung.
- **Was es für den Spieler bedeutet:** Das ist der erste echte *Satz* der Weltforschung: „Hier ist Leben" – messbar mit einem Röhrchen und einem Funken Geduld. Es passt zur Erkundungsstufe ([stufen/erkundung.md](../stufen/erkundung.md)) und braucht keine neue Technik, nur ein Messgerät.
- **Und die Schattenseite:** Weil der Sauerstoff so jung ist, ist er *empfindlich*. Ein paar Prozent weniger Produktion, und die Luft verliert ihren Sauerstoff in Jahrtausenden – die Biosphäre dieser Welt ist **kein Zustand, sondern eine Leistung**.
**Die kalte Oberschicht bremst das Entweichen – beim schweren Gas viel stärker als beim leichten.** λ = GM·m/(R·k·T) steckt exponentiell im Jeans-Fluss. Für das Radon entscheidet die Temperatur der Exobase, ob die Luft Jahrmilliarden hält (≤ ~86 K bei 3 Mrd Jahren, [13.12](weltenbau-archiv-2.md#luftschichten)); der Sauerstoff ist mit λ ≈ 0,7 ohnehin leicht und entweicht diffusionsbegrenzt, also nicht schneller, als er durch das Radon nach oben kommt (Anhang O.12). Dazu kommt die **Kältefalle**: Was ausfriert (Wasser an der Frostgrenze bei 350–660 m), erreicht die Exosphäre nie. Antwort auf die Frage des Spielers (9. Dezember 2026): **Ja, eine kühle Oberschicht verlangsamt die Verluste stark – und sie verschiebt das Gleichgewicht zuungunsten der leichten Gase**, weshalb die Luft mit der Zeit schwerer wird, nicht leichter.

**Die drei offenen Punkte aus Teil 1 sind in Teil 2 beantwortet** (9. Dezember 2026): die Größenobergrenze folgt aus dem Sauerstoff, die Stickstoffquelle ist Gestein, und die Farben folgen aus den Linien der Sonne.


<a id="lebenoekologie"></a>
**Teil 2: Der Kreislauf, die Zonen und die Netze (9. Dezember 2026).** Teil 1 hat gesagt, was möglich ist; hier wird daraus ein Ökosystem. Der rote Faden: **Diese Biosphäre ist kein Bestand, sondern ein Fluss** – und weil alle ihre Flüsse schnell sind, kann man ihnen beim Fließen zusehen.

**1. Die drei Flüsse.**

| Stoff | Was in der Luft steht | Umsatzzeit | Wer liefert, wer nimmt |
|---|---|---|---|
| **Sauerstoff** | 20 kPa (~355 kg/m² Luftsäule) | **~5 000 a** (entweicht) | Photosynthese liefert; Senken sind der Weltraum und das **frische Vulkangestein** ([13.15](weltenbau-archiv-2.md#geologie), eine dünne Haut über dem Magmaozean) |
| **Kohlendioxid** | ~0,1–0,3 kPa | ~10⁴ a | Vulkane (4–9·10⁻⁴ kg/m²/a, so viel wie auf der Erde, [13.8](weltenbau-archiv-2.md#schwerluft)); Photosynthese und Verwitterung verbrauchen es – der Thermostat aus [13.7](weltenbau-archiv-2.md#klima) |
| **Stickstoff** | **nur Spuren** | – | nur Gestein (Nitrat, Ammonium); das Leben recycelt ihn fast vollständig |

Daraus folgt die Arbeitsteilung der drei Stoffe: **Sauerstoff ist die Anzeige** (er zeigt, dass Leben läuft), **Kohlendioxid ist der Thermostat** (er regelt die Temperatur über Jahrmillionen), **Stickstoff ist die Währung** (er ist knapp, und wer ihn hat, wächst).

**Wie viel CO₂ ist da? (Frage des Spielers, 9. Dezember 2026: „kein Treibhauseffekt – also kein CO₂ – also keine Photosynthese?")** Die Schlussfolgerung stimmt nicht, und die Verwechslung ist verbreitet: **Ein fehlender Treibhauseffekt heißt nicht fehlendes CO₂.** Der Treibhauseffekt ist eine *Wirkung* (ein paar Kelvin), CO₂ ist ein *Stoff*. Die Menge folgt aus dem Fluss: Vulkane liefern etwa so viel wie auf der Erde (4–9·10⁻⁴ kg/m²/a, [13.8](weltenbau-archiv-2.md#schwerluft)), die Verwitterung nimmt es ([13.7](weltenbau-archiv-2.md#klima)) und hält die Verweilzeit bei rund 10⁴ Jahren – daraus ergibt sich eine Säule von **2–6 kg/m²** (Erde: 6), in der schweren Luft (184 u, 1 bar) also **0,1–0,25 kPa oder 800–2 500 ppm** *(bis 10. Dezember 2026, bei 0,3 bar: 0,3–1 %)*. Das ist im Partialdruck, der für Pflanzen zählt, **das Zwei- bis Siebenfache der Erde** (0,04 kPa) und für Photosynthese reichlich (Pflanzen brauchen auf der Erde ab etwa 150 ppm, also 0,015 kPa). Diese Welt ist also nicht CO₂-arm – sie ist nur **treibhaus-arm**, weil das Hauptgas im Infraroten durchsichtig ist und die Sonne allein schon 390 W/m² liefert.
- **Warum es trotzdem *etwas* Treibhaus gibt:** Radon ist ein Atom und im Infraroten durchsichtig; das Treibhaus machen CO₂ und Wasserdampf (der hier nur 4–8 mm Säule hat, Erde 25 mm). Grob sind das **5–15 K** (Anhang O.0 Punkt 3). Dafür ist die **Wolkendecke** hell: Die Albedo 0,3 ist ein *Fit*, der die Wolken schon enthält, und sie ist der freie Regler (13.35), nicht die Temperatur. *(Bis 10. Dezember 2026 stand hier: „Die schwere Luft ist IR-aktiv, 10–20 K“ – das galt für Perfluorkohlenstoff.)*

**2. Die Zonen liegen übereinander, nicht nebeneinander.** [13.12](weltenbau-archiv-2.md#luftschichten) hat es ausgerechnet: In der freien Luft liegen zwischen Pol und Äquator nur 1–2 K (polare Landböden sind bis 12–30 K kälter), zwischen Meer und 100 m Höhe **2–3 K** in feuchter, **8 K** in trockener Luft. Das Klima dieser Welt ist vor allem **Höhe und Feuchte** – und damit ist auch die Biosphäre geschichtet wie ein Schnitt durch einen Berg:

| Höhe | Zone | Was dort lebt |
|---|---|---|
| **0–30 m** | **Riff und Brandung** – türkis, vom Ballon als Untiefe zu sehen | Riffbauer mit Kalkskelett, Schwämme, Weichtiere, Krebse, filtrierende Würmer. **Der Höhepunkt der Welt:** nur hier treffen Licht, Wärme, Sauerstoff und Kalk zusammen – ein Riff ohne Fische, wie die Riffe der Frühzeit |
| 30–250 m | offenes Meer und Seegraswiesen | Plankton, Quallenartige, Krebse, kleine Jäger – die Fläche ist groß, das Leben dünner verteilt |
| 0–300 m an Land | **Wald**, oft im Wolkennebel (Wolkenbasis ~50 m; Regen fällt reichlich) | Bäume, Gliederfüßer, Würmer, Pilzartiges, **warmblütige** Weidegänger und Jäger ([Frage 60](plan-2026-12-26.md#fragen)). Gründe für die *grüne* Farbe: siehe Punkt 7 |
| 300–500 m | Alm und Kräuter, Nebelwald, trockene Hänge kälter als feuchte | zähe Polsterpflanzen, Wanderer zwischen den Zonen |
| **über 350–660 m** (je nach Feuchte) | Schnee und Fels (Gipfel bis 724 m, −2 bis −7 °C) | fast nichts – eine *weiße* Zone mitten auf einer warmen Insel |

**3. Die Uhr im Holz tickt zu schnell, um Spuren zu lassen.** Ein Tag dauert 20 Minuten, ein Jahr 59 Minuten (also **drei Tage**), die Jahreszeiten wechseln alle Viertelstunde. Jahresringe gibt es deshalb **nicht**: Was ein Baum an einem „Jahr" zulegt, ist ein Tag. Und die Tagesringe wären bei 20 Minuten Abstand nur wenige Tausendstel Millimeter dick – unsichtbar. Das Holz dieser Welt ist **gleichmäßig**, und wer sein Alter daran ablesen will, findet nichts. Das ist selbst ein Fund: **Das Holz ist keine Uhr – die Uhr ist der Tag.**
- **Wachstum ist schneller – aber nur um die Hälfte, nicht um das Dreifache.** Was zählt, ist die **mittlere** Einstrahlung über Tag und Nacht: S·(1−A)/4 = **390 W/m²** gegen 238 auf der Erde, also **1,6-mal** so viel Licht je Fläche und Zeit. (Korrektur 9. Dezember 2026: Hier stand „3-mal“, das war ein Rechenfehler, der den kurzen Tag doppelt zählte. Der kurze Tag nimmt nichts weg und gibt nichts dazu – er verteilt nur anders.) Was bei uns fünf Jahrzehnte braucht, ist hier in **drei Jahrzehnten** ausgewachsen und hat dabei gut **eine Viertelmillion Jahre dieser Welt** erlebt (deren Jahr 59 Minuten dauert).
- **Und deshalb ist es hier komfortabel, obwohl die Sonne so viel liefert:** 390 W/m² mittlere Absorption ergeben mit dem Stefan-Boltzmann-Gesetz genau **288 K**. Die 2 229 W/m² sind nicht „mehr Sonne als auf der Erde“ im Sinn von Hitze – sie sind der Wert, der bei Albedo 0,3 *diese* Temperatur ergibt. Die Sonnenkonstante ist aus der Temperatur rückwärts bestimmt ([13.20](weltenbau-archiv-2.md#sonneantrieb)); die Erde bräuchte für dieselben 288 K einen Treibhaus-Effekt von 33 K, Grünhafen nicht.
- **Keine Jahreszeiten-Wanderung, sondern eine Tageswanderung:** Weil die Jahreszeiten 15 Minuten dauern, gibt es keine großen Wanderungen. Stattdessen wandert das Leben *senkrecht*: nachts (10 Minuten, 5–8 K kälter) tiefer, tagsüber höher. Das ist billiger als jede Reise.

**4. Sauerstoff deckelt nicht die Größe, sondern den Stoffwechsel – und bei 20 kPa deckelt er nichts mehr.** (Korrektur am 9. Dezember 2026, nach der Frage des Spielers; neu gefasst am 10. Dezember 2026 nach Frage 59.) Die Erde kennt den Gegenbeweis zur „Sauerstoff macht klein“-Regel: Die **Sauropoden**, die größten Landtiere aller Zeiten, lebten bei etwa **15 kPa O₂**. Was Sauerstoff wirklich begrenzt, ist der Stoffwechsel:

- **Warmblüter** brauchen je Kilogramm rund zehnmal so viel Sauerstoff wie Wechselwarme. Bei 4,5 kPa (alte Luft) war für sie Schluss; **bei 20 kPa sind sie möglich**.
- **Gliederfüßer** verteilen Gas durch Diffusion in Tracheen. Bei 20 kPa sind sie so groß wie auf der Erde, nicht größer (Rieseninsekten brauchten im Karbon ~30 %).
- **Im Wasser** löst sich bei 20 kPa O₂ etwa so viel wie auf der Erde (~7–9 mg/L): Fische, Tintenfische und schnelle Jäger sind möglich.
- **Die Riffe** nutzen weiter die Symbiose (Korallen, Riesenmuscheln mit Algen im Gewebe), aber nicht mehr als Ausweg, sondern als Vorteil.

**Entschieden (10. Dezember 2026, Frage 60, Spieler): Warmblüter ja, an Land und im Meer – eher wie auf der Erde.** Die alte „kalte“ Biologie (keine Warmblüter, große langsame Wechselwarme, ein Medusenmeer) folgte nur aus 4,5 kPa O₂ und fällt mit ihr. Was diese Welt trotzdem eigen macht, kommt aus anderen, engeren Gründen: den Minutentagen, dem Linienspektrum der Sonne, dem knappen Stickstoff und dem Sauerstoff als Strom.

Daraus folgen **drei** Nahrungsnetze:

| Netz | Wo | Wer | Was es trägt |
|---|---|---|---|
| **Lichtnetz** (das Hauptnetz) | Riff, Flachwasser, Wald | Photosynthese → Weidegänger → Jäger | vom Laich bis zu Tieren von einigen hundert Kilogramm (Wechselwarme und Warmblüter, Frage 60). Das Meer trägt mehr als das Land: Riffe, Schelfe, Schichtung |
| **Quellnetz** (unabhängig von der Sonne) | Hydrothermalquellen in 250 m Tiefe | Chemosynthese (Schwefelwasserstoff) → Würmer, Muscheln, Krebse | dichte, kleine Lebensgemeinschaften – **hier gibt es Leben ohne Licht** |
| **Stickstoffnetz** (die Notlösung) | überall an Land | **fleischfressende Pflanzen**, Pilzartige, enge Recyclingketten | weil Stickstoff nur im Gestein steckt ([13.7](weltenbau-archiv-2.md#klima)), ist er der Engpass: Wer ihn fängt, gewinnt |

**5. Das Meer ist die größere Hälfte.** (Idee des Spielers, 9. Dezember 2026: „Quallen brauchen viel weniger Sauerstoff als Fische.“) Bei der alten Luft (1,8 mg/L O₂ im Wasser) war daraus ein **Medusenmeer** geworden: das offene Meer gehörte Quallen, Rippenquallen und Salpen, schnelle Jäger fehlten. **Mit 20 kPa O₂ ist das kein Zwang mehr** – das Wasser hält ~7–9 mg/L wie auf der Erde. **Entschieden (Frage 60):** Fische, Tintenfische und warmblütige Meerestiere gehören dazu; Quallen sind ein Teil des Meeres, nicht sein Herr.
- **Für die Küche der Gesellschaft** ([13.5](weltenbau-archiv-2.md#gesellschaft)): Muscheln, Krebse, Algen und Fisch; Quallen sind *kein* Brot (95 % Wasser), eher Suppe.

212 km² Meer gegen 294 km² Land, und das Meer trägt mehr: Riffe auf weniger als 1 % der Fläche, aber ein Viertel der Arten (13.4). Drei Zonen, drei Rhythmen: das **Riff** (0–30 m, warm, hell, laut), das **offene Meer** (30–250 m, tief genug für Dämmerlicht) und die **Quellen** (auf 250 m, 25 bar, 200 °C). Die Flut hebt das Wasser um **25,6 m**, alle 10 Minuten (die Sonne, [13.8](weltenbau-archiv-2.md#schwerluft)): Bei Ebbe fällt ein **breiter Wattgürtel aus nacktem Fels** trocken ([13.31](weltenbau-archiv-2.md#see)) – das Leben am Wasser spielt sich unter der Niedrigwasserlinie ab, und die Küste ist eine *Tiden*-Küste. Für die Gesellschaft ([13.5](weltenbau-archiv-2.md#gesellschaft)) heißt das: Der **Fischgrund ist das Riff**, und das Lotsenwissen, von dem sie lebt, ist Riffwissen.

**6. Es gibt zwei Biosphären, nicht eine.** Das ist die größte Folge dieser Runde. Leben reist zwischen den Körpern (13.4, Lithopanspermie ist hier fast sicher), und **Frostkern hat einen Ozean unter 376 m Eis** ([13.17](weltenbau-archiv-2.md#planetengeologie)). Also:

- **Grünhafen:** Licht, Photosynthese, Sauerstoff – die Biosphäre, die man messen kann ([Atem der Lebenden](weltenbau-archiv-2.md#lebenbedingungen)).
- **Frostkern:** dunkel, aber **Quellen** – Chemosynthese ohne Sonne. Ein zweites Leben, älter oder gleich alt, mit **demselben Ursprung** (gleiche Händigkeit, ähnlicher Code), weil Steine zwischen den Körpern fliegen.
- **Glutstein: steril.** Bei 500 K (227 °C) ist jede bekannte Biochemie längst zerfallen – die Schwefelseen sind tot.
- **Kiesel und Ringfels: steril** (keine Luft, kein Wasser).
- **Dämmer:** Methanseen bei 90 K, darunter Wasser – ein Titan. Ob dort etwas lebt, bleibt offen (nicht als Frage geführt, weil es die Welt nicht trägt, sondern schmückt).

**Was das für den Spieler bedeutet – der Fund, der alles umdreht:** Wenn die Geysire von Frostkern organische Stoffe auswerfen (Spektrometer im Vorbeiflug!), dann steht dort: **Leben braucht die Sonne nicht.** Das ist der Satz, den diese Welt hergibt, und er ist mit einem einzigen Instrument zu haben. Der Geysir ist damit nicht nur ein Ort zum Ansehen, sondern der zweite große Lockruf nach dem Riff ([stufen/erkundung.md](../stufen/erkundung.md)).

**7. Was das für den Plan ändert.**

- **Die Wälder im Spiel sind gerechtfertigt** – und sie sind zu Recht grün: Die Sonne hat ein Linienspektrum, und ihre stärksten sichtbaren Linien von Eisen (527 nm) und Magnesium (518 nm) liegen **im Grünen**. Chlorophyll wäre hier fast blind, ein eisenhaltiges Pigment nicht. **Die Farbe der Pflanzen ist die Farbe der Sonne** – und ein Spektrometer beweist es.
- **Die Größe folgt dem Stoffwechsel:** Bei 20 kPa O₂ begrenzt der Sauerstoff weder Warmblüter noch Größe (Punkt 4). Entschieden ([Frage 60](plan-2026-12-26.md#fragen)): Warmblüter an Land und im Meer.
- **Feuer brennt, heißer als auf der Erde** (Frage 59): Gekocht wird am Feuer, und Holzkohle und Kohle (aus dem entweichenden Sauerstoff, Anhang O.12) machen Eisen erreichbar. Der **Sonnenofen** bleibt billig (2 229 W/m², gebündelt). *(Bis 10. Dezember 2026: „Kein Feuer, Eisen teuer“ – das galt bei 4,5 kPa O₂.)* *(Überholt durch Frage 62, 11. Dezember 2026: Bei **1 % O₂** in Xenon kommen auf 2 mol O₂ rund 200 mol Edelgas; eine stöchiometrische Methanflamme erwärmt das Gemisch nur um ~190 K statt ~2 000 K – an offener Luft brennt nichts, [Weltkarte](weltkarte.md) B3. Eigene Überschlagsrechnung, Stufe C. Feuer, Motoren und Ballonbrenner brauchen mitgeführten Sauerstoff oder einen anderen Weg.)*
- **Die Riffe sind der Lockruf ohne Instrument** (13.4, [stufen/erkundung.md](../stufen/erkundung.md)): vom Ballon als türkisfarbene Untiefe zu sehen, mit dem Boot erreichbar, beim Landen lebensgefährlich.
- **Sechs Gesetze, die man messen kann** (das ist der Ertrag dieser Biologie für das Spiel, nicht ein Artenkatalog – [1b](plan-2026-12-26.md#ist)): *Die Luft atmet* (O₂ = Leben), *das Holz ist keine Uhr* (Tag 20 min), *grün ist eine Eisenlinie* (das Spektrum schreibt die Farbe), *Stickstoff ist Gestein* (N-limitiert), *das Meer ist die größere Hälfte*, *Leben braucht die Sonne nicht* (Frostkern). Jedes dieser Gesetze hat eine Messung, einen Ort und einen nächsten Ort – die Form, die [stufen/erkundung.md](../stufen/erkundung.md) verlangt.

**8. Was offen bleibt** (nicht als Fragen geführt): Dämmers Methansee-Leben, die Artenzahlen (Inselregel, vierte Wurzel der Fläche – 181 km² tragen weniger als ein Kontinent, das Meer gleicht es aus), und wie groß die Riffe werden dürfen, ohne die Messungen im Riff zu teuer zu machen.

<a id="gesellschaft"></a>
### 13.5 Die Gesellschaft der Raumfahrer

Überlegung vom 8. Dezember 2026 (Wunsch des Spielers), nichts entschieden.

- **Ziel:** Das Volk, das die Raketen baut, hat das dichte Ökosystem nicht verdrängt. Es lebt stabil und mit viel Achtung vor der Natur, nicht ganz ohne Streit.
- **Was die Physik dazu beiträgt:** Eine Umlaufbahn kostet nur 250 m/s, eine Rakete braucht kaum mehr Treibstoff als ihr eigenes Gewicht. Raumfahrt braucht hier keine riesige Industrie, keine langen Lieferketten und keine Massenfertigung; eine kleine, geschickte Gesellschaft schafft sie. Rohstoffe liegen auf den Monden, im Gürtel und in den Ringen und sind billig zu erreichen. Abbau und schmutzige Arbeit können den Planeten verlassen.
- **Was die Fläche verlangt:** 294 km² Land (und 212 km² Meer, Frage 34) tragen ohne Zufuhr eher Zehntausende als Millionen – das Meer ernährt dabei mit, mehr als das Land (Muscheln, Krebse, Algen, [13.4](weltenbau-archiv-2.md#lebenbedingungen)). Eine kleine Bevölkerung ist Voraussetzung, keine Wahl.
- Welche Ordnung so eine Gesellschaft hat (der Spieler denkt an Syndikalismus, also Betriebe in der Hand der Arbeitenden), legt die Physik nicht fest. Klein, verteilt, ohne lange Lieferketten: Damit kommen mehrere Ordnungen gut aus. Das ist eine Frage der Geschichte, nicht der Gesetze dieser Welt.
- **Die Raumfahrt ist jung und die Wissenschaft jünger** (8. Dezember 2026, [13.9](weltenbau-archiv-2.md#anfang)): Weil eine Bahn nur 250 m/s kostet und ein Bündel Feuerwerksraketen sie fast schafft, fliegen sie, **bevor** sie verstehen. Raketenbau ist Handwerk wie Segeln: Kessel, Treibladung, Erfahrung, Tabellen. Von Zehntausenden fliegen ein paar Dutzend, und von denen hält einer ein Notizbuch. Die Physik ist unfertig, und das ist keine Schwäche der Welt, sondern die Stelle, an der der Spieler anfängt.
- **Das Meer ist älter als die Raumfahrt** (8. Dezember 2026, Frage 34): Mit 42 % Wasser, 294 km² Land und 212 km² Meer ist Grünhafen ein Planet der **Seefahrer**. Muscheln, Krebse und Algen sind die verlässliche Nahrung, dazu Fisch ([13.4](weltenbau-archiv-2.md#lebenbedingungen); welche Tiere, ist Frage 60); Boote sind nicht neu, sondern nach dem Feuer die älteste Technik – Rümpfe, Segel, Ruder, Lotsenwissen, Riffe als Gefahr und als Fanggrund. Auch das erklärt die kleine, bewegliche Gesellschaft: Wer über das Wasser kommt, braucht keine Straßen und keine Schwerindustrie, und wer die Küsten kennt, kennt die halbe Welt. Darum steht der **Hafen** am Weltraumcenter, lange bevor es Raketen gibt, und die Astronauten dieser Welt können schwimmen und segeln, bevor sie fliegen.

<a id="luft"></a>
### 13.6 Luft und Schnee

Überlegung vom 8. Dezember 2026: zwei Wege des Spielers, warum Grünhafen seine Luft hält, und seine Frage zum Schnee. **Entschieden am selben Tag: Weg 2, als schwerere Teilchen** (Frage 20).

> **Stand seit 10. Dezember 2026 (Frage 59):** Weg 2 gilt weiter, aber die schweren Teilchen sind **Atome eines Edelgases** (anomalös stabiles Radon, [13.13](weltenbau-archiv-2.md#luftchemie)), keine Moleküle. Die Zahlen unten sind die vom 8. Dezember; heute gelten: 1 bar, 184 u (mit 20 % O₂), Skalenhöhe 1 327 m, **Schall 144 m/s**, trocken 80 K/km, feucht 20–30 K/km, Schneegrenze 350–660 m ([13.12](weltenbau-archiv-2.md#luftschichten)). Die Haltezeit hängt an der Temperatur der Exobase, nicht am Boden (≤ ~86 K für 3 Mrd Jahre).

**Nachgerechnet** (Kopernikus: Radius 6 350 m, 9,81 m/s², Fluchtgeschwindigkeit 353 m/s):
- Ob ein Körper seine Luft hält, hängt an einem einzigen Verhältnis, dem Jeans-Parameter λ = Radius / Skalenhöhe (gemeint ist die Skalenhöhe ganz oben, wo die Teilchen frei fliegen). Wie schnell die Teilchen bei einer Temperatur sind, steckt schon in der Skalenhöhe H = k·T / (m·g). Bei der Erde ist λ für Stickstoff an der heißen Obergrenze etwa 200; ab etwa 16 hält eine Luft Milliarden Jahre.
- Echter Stickstoff bei 15 °C hätte auf Grünhafen 8,7 km Skalenhöhe, mehr als der Radius. Diese Luft flöge in Stunden weg; das stand bisher in 13.4.
- Das Spiel hat aber 1,1 km (`scaleHeight` 450 bei Groß, mal 2,44). Bei 15 °C geht das nur mit Teilchen, die 2,8-mal langsamer sind als Stickstoff, also mit Molekülen von etwa 220 u (Stickstoff: 28 u). Dann ist λ = 5,8, und die Luft hält grob eine Million Jahre (Abschätzung nach Jeans, Obergrenze so warm wie der Boden; ist sie doppelt so warm, 80 000 Jahre). Das sind 9 Milliarden Grünhafen-Jahre, erdgeschichtlich aber kurz.
- Für Milliarden Jahre bräuchte es etwa 400 m Skalenhöhe (λ ≈ 16).

**Weg 1: Die Luft ist eine sanfte Flüssigkeit.** Vom Spieler: Die Teilchen entkommen nicht so leicht, der Schall bleibt schnell; die Dichte nimmt nach oben kaum ab und endet abrupt an der Grenze zum All; nach oben wird es eher weniger kühl, weil die Konvektion stärker ist. Weiter gedacht:
- **Halten:** ja, solange über der Oberfläche kaum Dampf ist (wie Wasser, das nicht ins All verdunstet).
- **Kühl nach oben:** stimmt, und der Grund ist noch einfacher: Ein Fluid, das sich beim Aufsteigen nicht ausdehnt, kühlt dabei nicht ab. Die Temperatur bleibt bis oben fast gleich.
- **Druck** nimmt fast linear ab statt exponentiell. Weil die Schwere nach oben mit 1/r² fällt, gibt eine Schicht bis zur heutigen Obergrenze (6,3 km) bei 1,2 kg/m³ nur 0,37 bar, und selbst eine unendlich dicke nicht mehr als 0,75 bar: 1 bar ginge nur mit einer dichteren Flüssigkeit.
- **Eine Luft mit Oberfläche:** aus dem All eine scharfe Kante, vielleicht Wellen und Gezeiten (durch Kiesel und die Sonne). Was leichter ist als die Luft (Ballons, Pollen, vielleicht Wolken), steigt bis zur Oberfläche und schwimmt dort.
- **Fliegen:** in jeder Höhe gleich, ohne die dünnere Luft weiter oben, die heute den Aufstieg prägt. Beim Eintritt aus dem All trifft man sofort auf volle Dichte: bei 250 m/s 37,5 kPa Staudruck auf einmal, ein Bauchklatscher. Ganz flach könnte man abprallen wie ein Stein auf dem Wasser.
- **Schnee:** Kälte mit der Höhe gibt es kaum. Schnee nur an den Polen oder auf Gipfeln, die aus der Luft ragen; dort eher Raureif an der Grenze als Schneefall.
- **Physik:** Eine Flüssigkeit mit der Dichte von Luft heißt: Teilchen, die so weit auseinander sind wie in einem Gas, halten trotzdem zusammen. Das bräuchte eine Anziehung über viele Nanometer, die es bei uns nicht gibt, also ein neues Gesetz dieser Welt.
- **Im Spiel:** neues Luftmodell (gleiche Dichte, harte Grenze), neue Darstellung von Himmel und Luftrand, Schnee neu verteilen.

**Weg 2: Die Teilchen bewegen sich bei gleicher Temperatur langsamer.** Vom Spieler, mit seiner Frage, was Temperatur dann überhaupt bedeutet:
- **Temperatur** ist die Energie je Teilchen und Bewegungsrichtung (½·m·v² = 3/2·k·T). Gleiche Temperatur und langsamer heißt deshalb einfach: **schwerere Teilchen**. Das ist gewöhnliche Physik, auch die Erde kennt solche Gase: Xenon (131 u), Schwefelhexafluorid (146 u, damit spricht man mit tiefer Stimme). Fürs Spiel bräuchte es etwa 220 u – heute: Radon, 222 u ([13.13](weltenbau-archiv-2.md#luftchemie)). Chemie, Bindungen und elektromagnetische Kraft bleiben, wie sie sind.
- **Die Vermutung des Spielers** trifft einen wichtigen Punkt: Für die Chemie zählt k·T im Vergleich zu den Bindungsenergien. Sollten dieselben Moleküle (Stickstoff, Sauerstoff) langsamer sein, müsste k·T kleiner sein, und die Chemie wäre wie in einer viel kälteren Welt, Wasser fröre. Ausgleichen ließe sich das nur, wenn alle Bindungsenergien mitgingen, und das ändert auch die Größe der Atome, die Farben (das Licht für Pflanzen und Augen) und die Festigkeit der Gesteine. Darum besser: schwerere Teilchen, sonst nichts.
- **Schall:** etwa 110–120 m/s nach damaliger Rechnung, heute **144 m/s** (einatomig, γ 1,59), weniger als die Hälfte des Schalls auf der Erde. Der Falke flöge in der Luft oft schneller als der Schall. Widerstandsanstieg um Mach 1, Knall und Stoßkegel wären echt; heute rechnet das Flugmodell ohne. Ein Knall in 1 km Abstand käme 9 s später an. Tiefe Stimmen, und Ohren hören die Richtung leichter, weil der Schall länger von einem Ohr zum anderen braucht.
- **Schnee:** Aufsteigende Luft kühlt je Skalenhöhe um einen festen Teil ihrer Temperatur ab (82 K bei zweiatomigen, etwa 36 K bei schweren vielatomigen Molekülen). Mit 1,1 km Skalenhöhe sind das ohne Feuchte 33–75 K je km, 0 °C also schon nach 200–460 m, mit Feuchte etwas höher. Genau das zeigt das Spiel heute: Schneegrenze um 450 m (`snow` 185 bei Groß), höchster Berg 620 m. Weg 2 erklärt den Schnee also schon.
- **Leichte Gase entkommen trotzdem:** Sauerstoff (32 u) und Wasserdampf (18 u) haben eigene, viel größere Skalenhöhen und gehen oben verloren. Wasser bleibt, weil die steile Abkühlung es schon tief ausfriert (eine Kältefalle wie die Tropopause der Erde, nur viel tiefer). ~~Sauerstoff muss das Leben ständig nachliefern~~ (korrigiert am 8. Dezember 2026, siehe [13.7](weltenbau-archiv-2.md#klima)): Gewöhnlicher Sauerstoff hätte λ ≈ 0,8 und wäre in Tagen fort, kein Leben käme mit dem Nachliefern hinterher. Mit nur einem schweren Gas gäbe es also gar keinen Sauerstoff in der Luft; das löst erst die Idee des Spielers, alle Atome schwerer zu machen (13.7). Vielleicht sieht man einen schwachen Schweif aus entweichendem Gas, und ein Teil davon landet auf Kiesel (ein dünner Hauch dort?).
- **Halten:** grob eine Million Jahre bei heutigen 1,1 km, länger mit Nachschub aus Vulkanen oder vom Leben. Für Milliarden Jahre müsste die Skalenhöhe auf 400 m, dann läge Schnee fast am Meer. Eine Luft mit Nachschub passt besser, und woher der Nachschub kommt, ist eine Frage für die Forschung.
- **Im Spiel:** fast nichts zu ändern. Mit 0.6.47 gebaut: der Schall ist berechnet (120 m/s am Boden mit γ = 1,33, seit 0.6.54.1 116 m/s mit 15 % O₂, weniger mit der Höhe; **seit 0.6.66: 144 m/s**) und trägt die Mach-Effekte des Falken – Einzelheiten in [13.8](weltenbau-archiv-2.md#schwerluft) und der Wunschliste D.

**Zum Schnee (Frage des Spielers: ein paar Gipfel höher machen, und ist die Skalenhöhe zu groß?):** Mit Erdluft (6,5 K je km) läge die Schneegrenze bei 15 °C am Meer auf 2,3 km, in den Tropen auf 4–5 km. Ein paar Gipfel so hoch zu machen, ginge, sie wären aber 35–75 % des Radius: keine Berge mehr, sondern Stacheln auf der Kugel. Dort oben wäre die Luft bei 1,1 km Skalenhöhe fast weg (in 2,3 km Höhe noch 12 %), und es fiele kaum Schnee. Das Problem ist also umgekehrt: Die Skalenhöhe ist nicht zu groß, sondern für echte Luft bei dieser Temperatur viel zu klein. Echte Luft hätte 8,7 km. Mit Weg 2 passt alles zusammen: kleine Skalenhöhe, steile Abkühlung, Schnee auf wenigen hundert Metern.

**Empfehlung, so entschieden:** Weg 2, als schwerere Teilchen. Er erklärt Luft, Schnee und Höhe mit gewöhnlicher Physik, ändert am Spiel fast nichts und bringt Neues: Überschall, langsamen Schall. Weitergedacht in [13.7](weltenbau-archiv-2.md#klima): am besten als schwerere Atome, nicht als ein einzelnes schweres Gas. Weg 1 ist fürs Auge reizvoller (eine Luft mit Oberfläche, Bauchklatscher beim Eintritt), braucht aber ein neues Naturgesetz und ein neues Flugmodell. Beide lassen sich nicht mischen: Weg 1 nimmt die Kälte mit der Höhe, Weg 2 braucht sie.

<a id="klima"></a>
### 13.7 Klima, Geologie und schwere Atome

Überlegung vom 8. Dezember 2026. Die Fragen des Spielers:
- Wenn über Millionen Jahre alle Gase entweichen und das Leben nur Sauerstoff nachliefert, besteht die Luft dann irgendwann nur noch aus Sauerstoff? Und mit den Vulkanen aus Sauerstoff und CO₂?
- Liefern Vulkane und Leben auch andere Gase?
- Könnten nicht einfach Sauerstoff, CO₂ und alles andere schwerer sein, ja alle Atome? Dann bestünden die Dinge aus weniger Atomen und entwichen langsamer.

**Die Gase entweichen nicht gleich schnell.** Das Tempo hängt über den Jeans-Parameter (13.6) fast exponentiell an der Masse: Die leichten gehen zuerst, die schweren bleiben. Mit nur einem schweren Gas (220 u) und sonst gewöhnlichen Molekülen dreht sich die Sorge also um. Sauerstoff (λ ≈ 0,8) und CO₂ (λ ≈ 1,2) würden sich nicht anreichern, sie wären in Tagen fort. Die Luft bestünde nur aus dem schweren Gas, und niemand könnte sie atmen. In 13.6 stand dazu „Sauerstoff aus dem Leben“; das war falsch und ist dort korrigiert.

**Auch gehaltene Gase reichern sich nicht einfach an, weil sie verbraucht werden.** So hält es die Erde:
- **Quellen:**
  - Vulkane liefern vor allem Wasserdampf, dazu CO₂, Schwefeldioxid, Stickstoff, Schwefelwasserstoff und etwas Wasserstoff.
  - Das Leben liefert Sauerstoff (Photosynthese) und CO₂ (Atmung). Dazu kommen Methan, Stickstoff von Bakterien, die Nitrat abbauen, Lachgas und Schwefelgase aus dem Meer.
- **Senken:**
  - Sauerstoff verbrauchen Atmung, Verwesung, rostendes Gestein und die reduzierenden Gase der Vulkane.
  - CO₂ verbraucht die Photosynthese, vor allem aber die Verwitterung: Regen löst Gestein, und das CO₂ landet als Kalk im Meer. Wird es wärmer, verwittert mehr, und das CO₂ sinkt. Das ist ein Thermostat über Jahrmillionen. Vulkane geben das CO₂ zurück, wo Kalk in die Tiefe gerät.
- **Stickstoff** ist träge und wird kaum verbraucht. Darum ist er auf der Erde das Hauptgas, obwohl er nur langsam aus dem Inneren kommt.

Die Luft wird also nicht zu reinem Sauerstoff und CO₂. Sie stellt sich auf ein Gleichgewicht aus Quellen und Senken ein. Auf Grünhafen kommt das Entweichen als weitere Senke dazu. Sind alle Gase gleich schwer gemacht, wirkt diese Senke auf alle etwa gleich stark.

**Die Idee des Spielers: alle Atome schwerer.** Zum Beispiel wären Proton und Neutron je etwa 8-mal so schwer, das Elektron bliebe gleich. Das ist Weg 2 aus 13.6 für die ganze Materie statt für ein besonderes Gas. Es ist eleganter: eine Regel statt eines Sondergases.
- **Was bleibt:** Die Chemie hängt an den Elektronen. Atome sind gleich groß, Bindungen gleich stark, Farben und Licht gleich. Wasser gefriert fast wie bei uns, nur etwas wärmer (siehe „Was die Masse doch ändert“ unten). Sauerstoff bleibt Sauerstoff und wird geatmet.
- **Die Luft:**
  - Stickstoff hätte 224 u, Sauerstoff 256 u und CO₂ 352 u. Alle wären etwa so schwer wie das Gas aus 13.6 und hielten etwa gleich lange.
  - Wasserdampf (144 u) ist der leichteste und entkäme schneller. Er friert aber in der steilen Kälte schon tief unten aus, wie in einer Kältefalle.
  - Wasserstoff (16 u) und Helium (32 u) entkommen weiterhin. Die Luft enthält davon nichts, wie auf der Erde.
  - Wie in 13.6: Schall etwa 120 m/s, trockene Luft kühlt um 75 K je km ab, Schnee liegt schon auf wenigen hundert Metern.
- **Alles ist 8-mal dichter:** Wasser 8 t/m³, Gestein etwa 22 t/m³, Eisen 63 t/m³. Das räumt im Weltenbau auf:
  - Grünhafen mit Erddichte braucht heute die 1000-fache Gravitationskonstante. Mit 8-mal schwerer Materie reicht die 125-fache.
  - Die dichten Monde werden gewöhnliche Brocken und sind nicht mehr dichter als Eisen. Nur die Sonne (82 600 kg/m³) bliebe auch dann dichter als das schwere Eisen (63 t/m³).
- **Gleich groß heißt 8-mal so schwer, gleich schwer heißt 8-mal weniger Atome** (und dann halb so groß). Beides stimmt. Was ein Körper aushält, hängt aber an seiner Größe: Muskeln und Knochen haben die gleiche Chemie und die gleiche Festigkeit, ihr Querschnitt zählt. Was er tragen muss, hängt an seiner Masse. Ein Lebewesen, das bei 9,81 m/s² so gut läuft und springt wie wir, müsste deshalb etwa 8-mal kleiner sein: **Menschen um 22 cm**, Bäume viel niedriger. Das ist die größte Folge und eine Frage fürs Spiel (Frage 24).
- **Energie je Kilogramm ist 8-mal kleiner**, weil die Chemie je Molekül gleich bleibt. Das gilt für Nahrung, Treibstoff, Wärmespeicher und Schmelzwärme. Ein Raketenstrahl ist bei gleicher Chemie √8 ≈ 2,8-mal langsamer: Mit Sauerstoff und Kerosin etwa 1,2 km/s statt 3,3 km/s. Das passt zum Falken (1 900 m/s Δv) und zu den kleinen Bahngeschwindigkeiten (250 m/s dicht über Grünhafen).
- **Photosynthese** (Frage des Spielers, 8. Dezember 2026): Sie geht. Licht wird von den Elektronen geschluckt, deshalb schlucken Blattfarbstoffe dieselben Farben, die Pflanzen bleiben grün, und ein Lichtteilchen bringt dieselbe Energie. Je Lichtmenge baut eine Pflanze gleich viele Zuckermoleküle; jedes wiegt 8-mal so viel. Sie wächst also in Kilogramm 8-mal so schnell, und jedes Kilogramm hat 8-mal weniger Energie. Das geht auf: Ein Tier gleicher Größe hat gleich viele Zellen, braucht gleich viel Energie und frisst darum gleich viel Volumen, nur schwerer. Ein Feld nährt so viele Zellen wie bei uns.
- **Was die Masse doch ändert:** Schwingungen in Molekülen hängen an der Masse der Atome. Bei 8-facher Masse schwingen sie √8-mal langsamer, und der Wasserstoff ist schwerer als jedes Isotop bei uns.
  - **Langsamere Chemie mit Wasserstoff:** Reaktionen, die ein Proton weiterreichen oder es durch eine Schwelle tunneln lassen, laufen viel langsamer. Schon schweres Wasser (Wasserstoff doppelt so schwer) bremst Enzyme bei uns um das Mehrfache. Beim Wasserspalten der Photosynthese ist das zentral. Leben, das dort entstanden ist, hat seine Enzyme darauf eingestellt, es ist vielleicht langsamer. Leben von der Erde könnte dort nicht leben.
  - **Wasser:** Schweres Wasser gefriert bei 3,8 °C und siedet bei 101,4 °C. Mit 8-mal schwererem Wasserstoff wäre der Unterschied größer, grob geschätzt gefriert es um 10 °C. Das ist geschätzt, nicht gerechnet.
  - **Ein anderer Treibhauseffekt:** Gase halten Wärme mit ihren Schwingungen fest, und die liegen jetzt bei √8-mal längeren Wellen. CO₂ schluckt dann bei etwa 42 µm statt 15 µm, am Rand der Wärmestrahlung des Bodens, und wärmt kaum. Wasserdampf schluckt bei etwa 18 µm statt 6,3 µm, mitten darin, und wärmt mehr. Der Thermostat aus Verwitterung und CO₂ (oben) wirkte schwächer, Wasserdampf und vielleicht Methan stärker. Das ist frei gestaltbar und eine Frage für das Klima der Welten.
  - **Langsamere Teilchen:** Gase stoßen √8-mal seltener zusammen und Teilchen in Gasen wandern langsamer. Das ist ja der Sinn: Die Luft entweicht langsamer.
- **Offen:** Was schwerere Kernteilchen für Kerne, Radioaktivität und Sterne bedeuten. Die Sonne hat ohnehin keine Fusion (13.2). Ob es im Inneren Radioaktivität als Wärmequelle gibt, ist frei wählbar.

**Geologie: Woher kommt die Wärme für Vulkane?** Ein Körper mit 6,35 km Radius kühlt schnell aus: In einigen 100 000 bis einer Million Jahren ist er durchgekühlt (Zeit etwa Radius² durch die Wärmeleitzahl des Gesteins, 13.8 rechnet es nach). Schwere Atome ändern daran nichts, weil sich die höhere Dichte und die kleinere Wärme je Kilogramm aufheben. Vulkane, die Gas nachliefern, brauchen also eine Wärmequelle:
- **Gezeiten – die Sonne, nicht der Mond:** Kiesels Gezeiten heizen kaum (bei k₂/Q = 10⁻⁵ nur ~5 kW). Die Sonnenflut ist aber 55-mal höher und walkt den rückwärts drehenden Planeten zweimal je Sonnenlauf durch. Allein würde sie die 30-min-Drehung in ~390 Jahren anhalten (Drehmoment 2,3·10¹⁰ N·m). **Entscheidung (wie bei der Venus):** Die Drehung ist ein Gleichgewicht – die Sonnenflut im Gestein bremst, die thermische Flut der schweren, IR-aktiven Luft (die Sonne heizt die Tagseite, der Luftberg wird gezogen) treibt zurück. Das ist eine Weltannahme, nicht gerechnet ([13.25](weltenbau-archiv-2.md#modellgrenze)). **Gerechnet am 10. Dezember 2026 (Frage 61): Die Annahme hält nicht** – die thermische Flut allein reicht zwar (Q ≈ 750), aber die Meeresflut (~10 m alle 10 min) und die Schwereflut der Luft bremsen 10- bis 1 000-mal stärker; die Drehung wäre in Jahren bis Jahrhunderten weg. Die folgende Gezeitenwärme gilt damit nicht: ~1,2·10⁸ W, **~0,23 W/m²** (2,7× Erde) – eine Wärmequelle für die Vulkane, die nicht versiegt.
- **Radioaktivität:** trägt bei, ist aber seit der Venus-Entscheidung nicht mehr nötig. Erdkrusten-Konzentration gibt hier nur 0,007 W/m²; 10–30× die Konzentration der Erdkruste (0,07–0,2 W/m², Dosis dann 7–17 mSv/a, 13.8) wären heiße Granit-Kruste, kein Erz.
- **Grünhafen ist jung:** Die Bildungswärme allein gibt nach 1 Mio Jahren noch 0,44 W/m² (5× Erde) und nach 10 Mio Jahren praktisch nichts mehr (R²/κ = 1,3 Mio a). Ein junger Planet braucht keinen Nachschub. Dann müsste aber das Leben schnell gekommen sein, vielleicht von woanders.
- **Glutstein**, der Vulkanplanet (1 100 m Radius bei Groß), bekommt von der Sonne **viel** Wärme durch Gezeiten: Sie zieht dort 700-mal stärker als Kiesel an Grünhafen (M/d³: 593 gegen 0,85 kg/m³), die Flut ist ~41 m hoch, und weil er sich in 14,6 min gegen ein 16,6-min-Jahr dreht, walkt sie ihn ständig durch. Die Gezeitenheizung ist echt und passt zum Vulkanplaneten; Bildungswärme und Radioaktivität kommen dazu.

> **Stand seit 10. Dezember 2026 (Frage 59):** Die Luft ist anomalös stabiles Radon mit 20 % O₂ ([13.13](weltenbau-archiv-2.md#luftchemie)). Sauerstoff ist damit kein Spurengas mehr, sondern ein Fünftel der Luft – ein Strom mit ~5 000 Jahren Verweilzeit, den die Photosynthese trägt. Die Gezeitenheizung unten nennt eine „thermische Flut der IR-aktiven Luft“; Radon ist im Infraroten durchsichtig, die thermische Flut muss also aus Wolken, Wasserdampf und dem Boden kommen. **Neu zu prüfen**, ob sie die Drehung noch hält. Die Wärme kommt heute vor allem aus dem Uran (~0,74 W/m², [13.15](weltenbau-archiv-2.md#geologie)).

**Im Spiel ändert sich nichts.** Mit dem schweren Gas (13.8, entschieden: 220 u) wird die Idee „alle Atome 8-mal schwerer“ **nicht mehr gebraucht**: Sauerstoff bleibt ein Spurengas im biologischen Kreislauf, die Atome bleiben normal, die Lebewesen behalten ihre Größe. Das geplante Weltblatt rechnet also mit den heutigen Dichten und der 1000-fachen Konstante (Frage 10). Fragen 23–25 sind damit beantwortet, siehe [13.8](weltenbau-archiv-2.md#schwerluft). **Stand 8. Dezember 2026:** Der Spieler hat das Gas entschieden (220 u) und Kiesel mit der Drehung laufen lassen (0.6.40); als Nächstes geht es mit Mobil (B), Teil 3 weiter.

<a id="schwerluft"></a>
### 13.8 Schwerluft, Magnetfeld, alter Planet, Mond mit der Drehung

> **Stand seit 10. Dezember 2026 (Frage 59):** Das Hauptgas ist **anomalös stabiles Radon** (222 u), die Luft 1 bar mit 20 % O₂ ([13.13](weltenbau-archiv-2.md#luftchemie)). Die Tabelle unten gilt für ein 220-u-Gas mit 1 bar; die Haltezeit über 3 Mrd Jahre braucht eine Exobase ≤ ~86 K ([13.12](weltenbau-archiv-2.md#luftschichten)). „Radon in Tälern“ und „O₂ als Spurengas“ unten sind überholt (siehe die Punkte). Die Wärme kommt aus ~1 500 ppm Uran ([13.15](weltenbau-archiv-2.md#geologie)); die Dosisrechnung hier (10–30× Kruste) ist damit neu zu machen – wobei die Gammastrahler der Kette hinter dem stabilen Radon fehlen ([13.4](weltenbau-archiv-2.md#leben)).

Durchgerechnet am 8. Dezember 2026 (Version 0.6.40) auf den Zahlen von Kopernikus: R = 6 350 m, g = 9,81 m/s², v_esc = 353 m/s, Fläche 507 km², Masse 5,93·10¹⁵ kg, G = 1000 × real. **Entschieden:** Hauptgas **220 u** (Frage 20, Weg 2 in der Fassung „ein schweres Gas statt schwerer Atome“), und **Kiesel läuft mit der Drehung** (gebaut in 0.6.40). Der Rest ist Rechnung und Vorschlag; Zahlen sind Größenordnungen.

**Zwei Uhren, die man nicht verwechseln darf.** Die Verlustzeit τ der Luft ist eine **Rate, kein Alter**; verloren ist 1 − e^(−t/τ). Ein 100 000 Jahre alter Planet mit τ = 90 Mio a hat ein Tausendstel seiner Luft verloren – kein Widerspruch, eine unbenutzte Reserve.

| T oben | τ (220 u, 1 bar) | verloren nach 1 Mio a | nach 10 Mio a |
|---|---|---|---|
| 150 K | 91 Mio a | 1 % | 10 % |
| 200 K | 6,6 Mio a | 14 % | 78 % |
| 250 K | 1,4 Mio a | 52 % | 100 % |
| 288 K | 0,6 Mio a | 81 % | 100 % |

- **Die Gasmasse folgt aus der Skalenhöhe des Spiels.** 1 099 m (450·k bei Kopernikus) sind bei 15 °C genau **222 u**. Xe (131 u) hätte bei dieser Höhe −103 °C, dann wären die Meere Eis; mit Xe müsste `scaleHeight` auf 1,9 km. **Schall 120 m/s** bei 220 u und γ = 1,33 (mit γ = 1,4 wären es 123, mit Xe 175); das Spiel rechnete ab 0.6.47 mit 120 m/s, seit 0.6.54.1 mit 116 m/s, weil die Luft 15 % O₂ führt ([13.6](weltenbau-archiv-2.md#luft)). **Seit Frage 59:** 1 bar, 184 u, einatomig → Skalenhöhe 1 327 m, Schall 144 m/s.
- **Der Hebel ist die Temperatur oben, nicht die Masse.** 220 u halten bei 150 K 90 Mio a, bei 288 K 0,6 Mio. ~~Ein schweres vielatomiges Gas strahlt im Infraroten gut und kühlt seine eigene Oberschicht~~ – Radon strahlt nicht; die Kälte oben kommt aus der Radon-Kondensation und einer Sonne ohne EUV (Frage 59, [13.12](weltenbau-archiv-2.md#luftschichten)). Diese Zahl (heute: **≤ ~86 K** für 3 Mrd Jahre) gehört als Weltenbau-Wert in die Daten, sie folgt nicht aus der Oberflächentemperatur.
- **Erdluft wäre sofort weg:** N₂ bei 15 °C hat hier 408 m/s thermische Geschwindigkeit, mehr als die Fluchtgeschwindigkeit 353 m/s (λ = 0,75; unter λ ≈ 3 ist die Jeans-Formel ohnehin nicht mehr gültig, dann bläst die Luft hydrodynamisch ab). Das schwere Gas ist also keine Laune.
- **Sauerstoff ist ein Strom im Kreislauf** (seit Frage 59: 20 % bei 1 bar, diffusionsbegrenzt ~5 000 a, Anhang O.12; die Zahlen dieses Punkts sind die Jeans-Schätzung vom 8. Dezember): 20 % O₂ bei 1 bar wären in 17 000 a (288 K) bis 35 000 a (150 K) fort (bei 0,3 bar geht es dreimal so schnell, 5 000–10 000 a: der Verlust hängt am Anteil oben, die Säule ist kleiner); auf der Erde setzt die Photosynthese den Luftsauerstoff in 1 000–10 000 a um. Das Leben kann mitkommen, aber nur knapp (oberhalb der Homopause sind leichte Gase sogar angereichert, wo sie entweichen).
- **Die Luft ist ein Fluss, kein Vorrat** (seit Frage 59 umgekehrt: Das Radon ist ein *Vorrat* aus 3 Mrd Jahren Uranzerfall, der kaum verloren geht; nur der Sauerstoff ist ein Fluss): Gleichgewichtssäule = Nachschub × τ. Bei 0,3 bar und 200 K (τ = 2 Mio a) sind 1,5·10⁻³ kg/m²a nötig, also 2,5× Erd-Vulkan-CO₂ (6·10⁻⁴). Ein Planet mit 10–30× Krusten-Radioaktivität liefert 0,6–1,5× Erd-CO₂, also stellt sich ein Druck um 0,3–0,5 bar von selbst ein. **Druck und Nachschub bedingen sich gegenseitig.**

**Das Magnetfeld hält die Luft nicht, es schließt den Ionenkanal.** Ein Feld sieht neutrale Atome nicht; der Jeans-Verlauf läuft ungebremst. Und das „Förderband“ wirkt nur auf Plasma: Ein entweichendes Teilchen ist in 8–11 s über eine Skalenhöhe weg, vorher ionisiert sind bei 10⁻⁶ bis 10⁻⁴ /s nur **0,0008 % bis 0,08 %**. Was das Feld wirklich leistet:
- Es schließt den Ionenschwund (Erde ~1 kg/s, Mars ohne Feld 2–3 kg/s **plus** Sputtering): Faktor 10–100, nicht 1000. Der Gewinn gilt nur, wenn die Sonne einen Wind hat.
- Bei 10⁻³–10⁻² T steht die Magnetosphäre 40–60 Radien weit (250–380 km) und **umschließt Kiesel** bei 28 km: Polarlicht auf beiden Körpern, eine Flussröhre wie Io–Jupiter.
- **Das Bild ist umgekehrt:** Am Pol entweicht das Plasma, die Polarlichter sind der Rückweg in die Luft, nicht das Leck. „An den Polen wird es zurückgeschoben“ stimmt also nur für den kleinen Plasmateil.

**Geologie: Der Kern ist flüssig, die Wärme kommt aus Bildung und Radioaktivität.** Druck im Zentrum 171 MPa (Eisenkern 77 MPa, Erde 360 000), Eisenschmelzpunkt dort ~1 810–1 830 K: Der Kern ist **ganz flüssig**, es gibt keinen festen inneren Kern. Ein Dynamo ohne inneren Kern ist ein **thermischer** (kein Kompositions-Auftrieb): schwächer und weniger stabil, aber mit der 30-min-Drehung (48× Erde) plausibel; 10⁻³–10⁻² T kosten etwa 1 MW ohmsche Dissipation.
- **Square-cube:** Kühlzeit R²/κ = 1,3 Mio a (Fels), 13 000 a für einen 3-km-Eisenkern. Der Wärmestrom ohne Quellen ist q = 1,4·10¹³/t W/m²: **4,4 W/m² nach 100 000 a, 0,44 nach 1 Mio, 0,044 nach 10 Mio** (Erde 0,087, Io ~2).
- **Radioaktivität:** Erdkrusten-Konzentration (U 2,7 ppm, Th 10 ppm, K 2,3 %) gibt nur 0,007 W/m², weil die Fläche je Masse 1000× größer ist als bei der Erde. **10–30× Kruste** (etwa 30–80 ppm U, 100–300 ppm Th, Monazit-Niveau) geben 0,07–0,2 W/m², also Erd- bis 2,5-fach-Erde-Wärmestrom – und eine Dosis von **7–17 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260: dort leben Menschen). Eine alte heiße Welt mit Erz-Gehalt (380 ppm U-Äquivalent) wäre dagegen mit 50–700 mSv/a lebensfeindlich. **Radioaktivität ist der Nachbrenner, nicht der Motor** – für eine *junge* Welt (so war es hier gemeint). Für eine Milliarden Jahre alte ist seit der Venus-Entscheidung die **Sonnenflut der Motor** (~0,23 W/m², [13.7](weltenbau-archiv-2.md#klima)); die 60–85× Kruste aus [13.15](weltenbau-archiv-2.md#geologie) braucht es nicht mehr.
- ~~**Radon** sammelt sich als schweres radioaktives Spurengas in Tälern und Höhlen~~ – **überholt seit Frage 59:** Radon *ist* die Luft, stabil und harmlos ([13.13](weltenbau-archiv-2.md#luftchemie)). Unterhalb der Homopause trennt sich nichts nach Masse.

**Die Anomalie wählt den Mond.** Das Gezeiten-Drehmoment hängt an der *relativen* Winkelgeschwindigkeit zwischen Flutberg und Mond, signiert: T ∝ (Ω − n). Daraus folgt (korrigiert am 8. Dezember 2026):
- **Gegen die Drehung** laufend (n entgegengesetzt zu Ω, wie Triton): Der Mond verliert immer Bahnenergie und **fällt herein**.
- **Mit der Drehung** laufend (wie Kiesel seit 0.6.40: beide rückwärts, also im gleichen Sinn): Es gilt die normale Gezeitenregel – **innerhalb** des synchronen Radius (n > Ω) verliert der Mond Bahndrehmoment und **fällt nach innen** (wie Phobos), **außerhalb** (n < Ω) gewinnt er und **wandert nach außen**, vom synchronen Radius weg (wie Deimos und der Erdmond). **Der synchrone Radius ist kein Attraktor**, sondern von beiden Seiten instabil: Ein gebundener Endzustand bräuchte nach Darwin L_Bahn > 3·C·Ω, hier ist es 0,08.
- **Folge für Kiesel:** Bei 28,1 km (3,8 km innerhalb des synchronen Radius 31,9 km, n = 4,225·10⁻³/s > Ω = 3,491·10⁻³/s) fällt er nach innen, mit ~0,037 m/a bei schwacher Kopplung (kalt-starre Kruste, k₂/Q ~ 10⁻⁵, [13.14](weltenbau-archiv-2.md#alter)). Nach ~6·10⁴ Jahren erreicht er die Roche-Grenze (22,3 km) und wird ein Ring, bevor er aufschlägt. Einen stabilen Platz gibt es nicht: Außerhalb des synchronen Radius, etwa bei 34,5 km, würde er nach außen wandern, und dort stünde er schon bei 0,99 Hill-Radien und wäre nicht mehr gebunden. Weil die Drift am synchronen Radius endet, kann er nicht von dort gekommen sein: Er wurde auf ungefähr der heutigen Bahn eingefangen, vor weniger als ~10⁵ Jahren. Die Sonne stört dabei kräftig: Ihr Gezeitenzug ist 0,35 der Anziehung Grünhafens (Kiesel steht bei 0,806 Hill-Radien), die Planeten bringen bis 1·10⁻³. Die Geschichte dazu ist ein **später Einfänger** aus einer gemeinsamen Bahn ([13.16](weltenbau-archiv-2.md#systemgeschichte)), während die früheren vorwärts laufenden Monde längst Ringe sind.
- **Sichtbar:** Die Flut hat **25,6 m** Hub (±12,8 m), Hochwasser alle 10 Minuten – die Sonne, nicht Kiesel (±0,23 m); sie dominiert 55 : 1, weil Grünhafen nur 13,7 Hill-Radien von ihr steht. Die Basis auf 130 m ist trotzdem sicher. Weil Kiesels Bahn 22,5° gegen den Äquator steht, wandert er langsam in der Länge (**eine Runde über alle Längen in **2,4 h** (die Kiesel-Woche, [13.27](weltenbau-archiv-2.md#zeit2))**) und **nickt dabei ±22,5°** mit seiner 24,8-min-Umlaufzeit – er steht also nicht fest, und alle Seiten sehen ihn. Ein Test in `spin.test.ts` hält das fest.

**Was das für die Fragen 23–25 heißt:** Frage 23 (alle Atome 8-mal schwerer) wird **nicht gebraucht**; Frage 24 (Größe der Lebewesen) bleibt, wie sie ist; Frage 25 (Wärme) ist beantwortet: Die Sonnenflut heizt dauerhaft mit ~0,23 W/m² (Venus-Gleichgewicht der Drehung, [13.7](weltenbau-archiv-2.md#klima)); Bildungswärme bei junger Oberfläche und Radioaktivität kommen dazu, nur Kiesels Gezeiten tragen kaum.

**Gebaut in 0.6.40:** Kiesels Bahn `i = π`, Phase gespiegelt (`2π − 1,2`), damit er auf demselben Fleck startet; `day: 'locked'` dreht ihn automatisch richtig herum; Test in `src/physics/spin.test.ts`. `scaleHeight` bleibt 450·k. **Offen:** ~~Druck und Dichte der Luft (Vorschlag 0,3 bar, ρ 2,8 kg/m³), O₂-Anteil~~ (entschieden, Frage 59: 1 bar, 7,7 kg/m³, 20 % O₂), Feldstärke, die Mischungen je Körper ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)), das Weltblatt.

<a id="anfang"></a>
### 13.9 Der Anfang: junge Raumfahrt, Wissenschaft von innen

Entschieden am 8. Dezember 2026 (Wunsch des Spielers), auf den Zahlen von Kopernikus. Folgen für den Plan: [Abschnitt 5](plan-2026-12-26.md#huepfer), Fragen 28 und 29.

**Stand 8. Dezember 2026: Der ganz frühe Anfang ist zurückgestellt.** Solange der Erkundungsteil dünn ist, bleibt der starke Falke das Startfahrzeug – mit ihm lassen sich Planeten, Monde, Ringe und der Gürtel gut erproben. Und der Anfang wird **breiter** gedacht als hier beschrieben: nicht nur eine Kapsel, sondern eine **langsame Zeit** mit Auto, Boot, Ballon und Frühflugzeug, in der **Raketen erst später** kommen ([1b](plan-2026-12-26.md#ist), [Abschnitt 5](plan-2026-12-26.md#schiff), Frage 32). Die Kapsel („Hüpfer“) ist darin der **letzte** Schritt, nicht der erste. Das Folgende bleibt als Entwurf stehen, weil es die Welt erklärt, nicht weil es als Nächstes gebaut wird.

**Die Entscheidung.** Das Spiel beginnt nicht mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. Und die Wissenschaft dieser Welt ist früher als ihre Raumfahrt: **Sie fliegen, bevor sie verstehen.** Die Leute auf Grünhafen kennen nur *dieses* Universum. Sie können sich nicht wundern, dass es anders wäre als ein anderes; wundern kann sie nur ihre eigene Welt.

**Warum das aus den Gesetzen folgt.** Eine Umlaufbahn dicht über Grünhafen kostet 250 m/s, das Entkommen 353 m/s. Ein Bündel umgebauter Feuerwerksraketen kommt rechnerisch in diese Nähe: Kapsel 180 kg, 60 kg Treibstoff, Ausströmgeschwindigkeit 1 400 m/s ergeben 1 400 · ln(240/180) ≈ **400 m/s** im Leeren. Dass daraus trotzdem keine Bahn wird, liegt an der Luft und an der fehlenden Steuerung – nicht am Impuls. Raumfahrt braucht hier also keine Industrie, keine Lieferketten, keine Massenfertigung ([13.5](weltenbau-archiv-2.md#gesellschaft)) – und wer sie so billig haben kann, hat sie früh und mit wenig Theorie. Auch Ballons tragen weit: Bei 7,7 kg/m³ (seit Frage 59) hebt die Luft gut sechsmal so viel wie bei uns, ein Ballon steigt fast bis an den Rand der Luft. Die ersten Höhen dieser Welt kamen nicht mit Raketen.

**Der Gegner ist die Luft, nicht die Schwerkraft.** Bei 7,7 kg/m³ (seit Frage 59, [13.12](weltenbau-archiv-2.md#luftschichten); vorher 2,8) ist der Staudruck bei 250 m/s **2,4 bar**: Die Luft ist bei Bahngeschwindigkeit eine Wand. Darum fliegt der Anfang **Hüpfer** von 2 bis 6 km, und darum hat der Falke später 1 900 m/s für Strecken, die ideal 750 m/s kosten. Die Raumfahrt dieser Welt ist eine Geschichte über Luft, nicht über Gravitation – das ist der Unterschied zu KSP, wo die Schwerkraft der Gegner ist und die Luft oft nur eine Randnotiz.

**Die Umkehrung: Handwerk vor Lehrbuch.** Ihre Raketentechnik ist wie die Navigation der Polynesier ([1a](plan-2026-12-26.md#seele)): Erfahrung, Tabellen, Weitergabe, kein Lehrbuch. Man weiß, *dass* es geht, und lange nicht, *warum*.

| Sie wissen (gemessen, mit Handwerkszeug) | Sie vermuten (halb richtig) | Niemand weiß es |
|---|---|---|
| Der Tag dauert 20 Minuten, die Sonne geht im Westen auf | Die Luft wird oben kalt, weil die Berge sie kühlen (richtig ist die Abkühlung beim Aufsteigen, [13.6](weltenbau-archiv-2.md#luft)) | Warum die Sonne leuchtet, ohne Brennstoff zu verlieren ([13.2](weltenbau-archiv-2.md#sonne)) |
| Der Schall läuft 144 m/s (mit dem Echo gemessen; bis Frage 59: 116); er ist ihr Maß für Tempo | Der Mond steht schief, weil er an Grünhafen „hängt“ (richtig: gebundene Drehung, aber niemand rechnet es nach) | Dass die Luft zu vier Fünfteln aus **einem** sehr schweren Gas besteht – und dass es aus dem Uran im Gestein kommt |
| Schnee ab etwa 350–660 m (trockene Hänge tiefer), Gipfel bis 724 m | Der Boden ist warm, weil er „reift“ (richtig: Radioaktivität des Urans, [13.15](weltenbau-archiv-2.md#geologie)) | Dass der Mond langsam fällt ([13.8](weltenbau-archiv-2.md#schwerluft)) |
| Bahnen als Handwerk: Tabellen für Startfenster, Anflugwinkel, Treibstoff | Sterne sind Löcher in einer Hülle | Was die Kruste strahlt und warum |

**Die Sprache der Funde (Stilregel, entschieden).** Alle Texte – Logbuch, Meldungen, Schiffscomputer, Namen – sprechen **von innen**:

- Kein Vergleich mit einem anderen Universum, nie „Erde“, nie „bei uns“, nie „anders als normal“. Auch nicht „diese Teilchen sind übelst schwer“, sondern die Verwunderung, die hier möglich ist: **„Es gibt sehr schwere Teilchen in unserer Luft?“**
- Namen beschreiben, was man sieht und fühlt: Schwerluft, Steinwärme, der hängende Mond, die schnellen Tage, der Rückwärtsplanet.
- Maße bleiben m, s, kg, K. Einheiten sind Werkzeug, keine Herkunft.
- Das HUD darf „Mach 2,0“ sagen, weil der Spieler das kennt; die Leute dieser Welt sagen „dreifach Schall“.
- Die **Simulation bleibt ehrlich** und rechnet mit den heutigen Zahlen. Nur die *Texte* sind früh, und die Instrumente sind es auch.

**Das Notizbuch ist das erste Instrument.** Kein Modul, kein Schiffsteil, sondern ein Heft, das der Astronaut mitnimmt. Seiten entstehen aus Beobachtungen: Höhe, Druck, Temperatur, was man sieht, was man daraus schließt. Die ersten Einträge sind banal („in 750 m ist die Luft halb so dicht“), die letzten erschüttern die Welt („der Mond fällt“, „die Sonne verbrennt nichts“). Es ist damit der Anfang des Logbuchs aus [stufen/erkundung.md](../stufen/erkundung.md) und der Ort, an dem Wissen zu besseren Instrumenten führt: Wer die Luft versteht, baut ein besseres Barometer; wer die Strahlung sieht, baut ein Zählrohr.

**Die Fahrzeuge dieser Welt** (Vorschlag, Name offen, Frage 28):

| Fahrzeug | Was es kann | Was es nicht kann |
|---|---|---|
| **Hüpfer** (Anfang) | Kapsel, Feuerwerk, Flossen; 2–6 km hoch, zurück per Fallschirm; Barometer, Thermometer, Notizbuch | Karte, Autopilot, Schweben, Fahrwerk, richtiges Steuern |
| **Falke** (später) | 1 900 m/s, Flügel, VTOL, Karte, Autopilot, Landen überall | bauen: Er ist das Schiff, das man bekommt |

**Folgen fürs Spiel (noch nichts gebaut):**

- Ein neues Spiel beginnt im Weltraumcenter (Frage 22) – dort steht als erstes Fahrzeug der **Hüpfer**, nicht der Falke. Das braucht eine Fahrzeugliste, eine Fahrzeugart im Spielstand (Version 7) und Werte je Fahrzeug im Flugmodell ([Abschnitt 5](plan-2026-12-26.md#huepfer)).
- HUD und Instrumente hängen am Fahrzeug: Der Hüpfer hat keinen Kartenknopf, keinen Autopiloten und keinen Schwebemodus.
- Der **Erkundungs-Test** ([stufen/erkundung.md](../stufen/erkundung.md)) läuft zuerst billig mit dem Falken und dem Notizbuch; **„Der Anfang“** (Hüpfer, Fahrzeugliste, Startfahrzeug) kommt danach und **vor** Stufe 7.
- Der Falke kommt nicht durch Punkte, sondern durch ein Ereignis: die erste Bahn oder der erste große Fund. Das ist eine inhaltliche Stufe, kein Grind ([1b](plan-2026-12-26.md#frontier)).

<a id="schwerluftuniversum"></a>
### 13.10 Die Schwerluft im Universum: wo sie vorkommt und was eine Luft hält

Frage des Spielers (8. Dezember 2026): Gibt es das schwere Gas (~220 u, [13.8](weltenbau-archiv-2.md#schwerluft)) nur auf Grünhafen oder überall?

> **Stand seit 10. Dezember 2026 (Frage 59):** Das Gas ist **anomalös stabiles Radon (ASR)** aus dem Zerfall von Uran ([13.13](weltenbau-archiv-2.md#luftchemie)). Die Absätze „Woher das Gas kommt“ und „Fraktionierung“ sind dafür umgeschrieben; die λ-Tabelle gilt für 222 u. Und was ist mit einem Planeten, dessen Luft dieses Gas **nicht** enthält?

**Kurzantwort:** Das Gas ist überall – es ist die Luft dieses Universums, so wie Stickstoff die unsere ist. Was sich unterscheidet, ist nicht das Gas, sondern **wie viel Luft ein Körper halten kann**. Und eine Luft *ohne* das schwere Gas gibt es auf diesen kleinen Körpern nicht: Sie wäre längst fort.

**Ein einziges Verhältnis entscheidet:** λ = R · g · m / (k · T) mit R Radius, g Schwerkraft, m Molekülmasse, T Temperatur der Oberschicht. Ab λ ≈ 16 hält eine Luft Milliarden Jahre, bei λ ≈ 6 etwa eine Million, unter λ ≈ 2 verschwindet sie in Jahrtausenden ([13.6](weltenbau-archiv-2.md#luft), [13.8](weltenbau-archiv-2.md#schwerluft)).

| Körper | R bei Kopernikus | g | λ (Oberschicht 288 K) | λ (Oberschicht eisig) | Was das heißt |
|---|---|---|---|---|---|
| Grünhafen | 6,35 km | 9,81 | 5,8 | **~16** an der Exobase bei ≤ 86 K | hält die 3 Mrd Jahre des Systems – nur mit einer Sonne ohne EUV (Frage 59, [13.12](weltenbau-archiv-2.md#luftschichten)) |
| Salzlauf | 11,87 km | 5,62 | 5,9 (210 u) | **~13** bei 130 K (210 u) | **offen**: bei seinen Temperaturen gefriert Radon (202 K); die 3 bar standen auf Perfluorkohlenstoff ([13.23](weltenbau-archiv-2.md#stand)) |
| Glutstein | 2,69 km | 7 | 1,7 | **1,0** bei 500 K (Boden; oben nicht kälter, [13.12](weltenbau-archiv-2.md#luftschichten)) | hält nicht: eine Io-artige Hülle (1 Pa), nur von Vulkanen nachgeliefert |
| Dünenkamm | 4,89 km | 6 | 2,7 | **3,9** bei 200 K | dünn (300 Pa), verliert langsam |
| Dämmer | 1,71 km | 1,4 | 0,22 | 0,7 bei 90 K | **keine stabile Luft**, nur eine Geysir-Hülle |
| Frostkern | 4,15 km | 4 | 1,5 | – | Luft längst fort (in etwa 10 000 Jahren) |
| Kiesel, Wanderer, Brocken | 0,3–1,3 km | ≤ 0,7 | ≤ 0,1 | – | nichts |

**Der Hebel ist die Temperatur oben, nicht die Größe** (wie in [13.8](weltenbau-archiv-2.md#schwerluft)): Mit einer **eisigen Oberschicht** – bei ASR aus der Radon-Kondensation und einer Sonne ohne EUV, nicht aus eigener Strahlung (Radon ist im Infraroten durchsichtig) – halten Grünhafen und Dünenkamm ihre Luft; Glutstein mit seinem heißen Boden nicht, er lebt vom Nachschub ([13.12](weltenbau-archiv-2.md#luftschichten)). Die Skalenhöhen im Spiel (Glutstein 1 096 m, Dünenkamm 511 m bei „Groß“, also 2 677 m und 1 248 m bei Kopernikus) passen genau zu einem 222 u schweren Gas bei der eigenen Bodentemperatur (500 K und 200 K). Die Daten und die Physik sagen also dasselbe.

**Eine Luft ohne das Schwergas kann es hier nicht geben.** Gewöhnlicher Stickstoff hat bei 15 °C rund 410 m/s (wahrscheinlichste Geschwindigkeit), die Fluchtgeschwindigkeit von Grünhafen ist 353 m/s: Erdluft wäre in Tagen fort ([13.8](weltenbau-archiv-2.md#schwerluft)). Damit ein Körper N₂ halten könnte, bräuchte er bei Erdgravitation und 288 K **etwa 90 km Radius** (λ = 10) – das Vierzehnfache von Grünhafen, ein Körper von 180 km Durchmesser; dichter und kälter geht es auch kleiner (siehe unten). So einen gibt es im Standard-System nicht und in keiner Planetengröße des Spiels. Folge: **Kein Körper dieses Systems hat „normale“ Luft, und das ist ein Gesetz, kein Zufall.** Ein so großer Körper wäre ein anderer Ort: dicke, alte Luft, Wetter, vielleicht ein meerbedeckter Riese – ein Ziel für die Inseln ([Fragen 3 und 4](plan-2026-12-26.md#fragen)) und ein echtes Staunen.

**Was es stattdessen gibt: kurzfristige Hüllen.** Dämmers Dunst ist keine Luft, sondern eine Fontäne aus dem Inneren (wie bei Enceladus und Triton), und an Glutstein reißt die Luft oben ab. Beides sieht man vom Orbit: ein Schweif, ein Dunstmond, ein Verlust, der nie aufhört. Das sind Lockrufe und Messungen zugleich – ein Spektrometer zeigt dasselbe Gas, nur dünner und schneller.

**Woher das Gas kommt (und warum es überall ist):** aus dem Gestein – **aus radioaktivem Zerfall**. U-238 zerfällt über Radium zu Rn-222, und in diesem Universum bleibt die Kette dort stehen ([13.13](weltenbau-archiv-2.md#luftchemie)). *(Bis 10. Dezember 2026 stand hier das Gegenteil: schwere Fluor-Moleküle aus Vulkanen, Radon nur ein Spurengas. Das hielt nicht, Anhang O.8–O.10.)* Jeder Körper mit uranhaltigem Gestein gast Radon aus, und jeder, der es halten kann, sammelt es über Jahrmilliarden. Deshalb ist die Schwerluft keine Eigenheit von Grünhafen, sondern **die Luft dieses Universums**: **Viel Uran und viel Zeit geben viel Luft.**

**Die Mischung unterscheidet sich trotzdem**, auf zweierlei Weise – beides ist Physik:

- **Fraktionierung:** Leichte Anteile gehen zuerst. Ein kleiner, heißer Körper behält nur das Radon; Sauerstoff, Stickstoff und Wasserdampf verliert er. **Je kleiner der Körper, desto reiner sein Radon** (Grünhafen 184 u im Mittel, weil das Leben 20 % O₂ nachliefert; Dünenkamm und Glutstein fast reines Radon, 222 u). Die Daten im Spiel rechnen überall mit einem Gas – die Fraktionierung ist Welt, nicht Code ([13.11](weltenbau-archiv-2.md#luftspiel)).
- **Geologie:** Was das Gestein ausgast, ist verschieden. Vulkane geben Schwefel- und Chlorverbindungen dazu (Glutstein, wie Io), Leben gibt Sauerstoff (Grünhafen), Methan und organische Nebel kommen aus einem Ozean unter Eis (Dämmer), Staub aus Wüsten (Dünenkamm). Ein **Spektrometer** liest das, und dieselbe Messung ergibt auf jedem Körper ein anderes Bild.

**Die drei Gesetze, die der Spieler entdecken kann:**

1. **Je kleiner der Körper, desto reiner sein Radon** – zwei Messungen mit dem Spektrometer genügen (sobald die Mischungen in den Daten stehen).
2. **Unter einer Grenze gibt es gar keine Luft** (Frostkern, Kiesel) – und das ist eine Frage wert.
3. **Eine Luft ohne das Schwergas ist in Tagen fort** – deshalb hat kein Körper hier „normale“ Luft; wer eine findet, ist entweder weit von zu Hause oder hat eine Fontäne vor sich.

**Folge für den Generator:** Eine erfundene Atmosphäre muss zu einem Gas zwischen etwa 150 u und 222 u (reines Radon) passen, sonst ist sie in Jahren fort oder unmöglich schwer. Ihre Menge folgt aus Uran und Alter des Systems (13.13). Das lässt sich aus den Daten nachrechnen: m = k · T / (H · g), mit H als Skalenhöhe. Vorschlag: eine **Warnung in der Prüfung** (`src/systems/check.ts`, wo schon „unmögliche Systeme“ gemeldet werden): „Atmosphäre: Skalenhöhe H bei g verlangt ein Gas von m u – unter 150 u wäre sie fort.“ Gerechnet wird mit der Bodentemperatur des Körpers (`ground`): Bei Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) kommen so je 222 u heraus, bei Salzlauf (275 K) 210 u, bei Dämmer gar keine Luft.

**Und wenn ein Körper größer, dichter und kälter ist?** (Frage des Spielers, 8. Dezember 2026) – **Ja, dann geht es**, sobald Größe, Dichte und Kälte zusammenkommen. Für Stickstoff (28 u) gilt λ = R · g / (297 · T), R in Metern, T in Kelvin; ab λ ≈ 16 hält eine Luft Milliarden Jahre, ab ≈ 10 einige hundert Millionen ([13.6](weltenbau-archiv-2.md#luft)).

| Körper | Dichte | g | Flucht | λ (60 K) | λ (90 K) | λ (150 K) | λ (288 K) |
|---|---|---|---|---|---|---|---|
| Grünhafen, 6,35 km | 5 530 | 9,8 | 353 m/s | 3,5 | 2,3 | 1,4 | 0,7 |
| 10 km, Erddichte | 5 530 | 15,5 | 556 m/s | 8,7 | 5,8 | 3,5 | 1,8 |
| 10 km, Eisen | 7 900 | 22,1 | 665 m/s | 12,4 | 8,3 | 5,0 | 2,6 |
| **10 km, Eisenkern** | 15 000 | 41,9 | 916 m/s | **23,5** | **15,7** | 9,4 | 4,9 |
| 16 km, 9 600 | 9 600 | 42,9 | 1 172 m/s | 38,6 | 25,7 | 15,4 | 8,0 |
| 26 km, Erddichte | 5 530 | 40,2 | 1 446 m/s | 58,7 | 39,1 | 23,5 | **12,2** |

Daraus folgt:

- **Ein Eisenkern von 10 km Radius bei 90 K** (λ 15,7) hält Stickstoff – der erste Ort mit gewöhnlicher Luft.
- **Extremdichte ist nicht nötig:** 26 km mit Erddichte halten N₂ selbst bei 288 K noch rund 100 Millionen Jahre (λ 12,2). Größe allein tut es also fast.
- **Kohlendioxid ist viel leichter zu halten** (44 u; auf 12 km mit 20 000 kg/m³ bei 90 K wäre λ 47). **Wasserdampf (18 u) bleibt das Sorgenkind** – solche Welten sind trocken oder vereist, ihre Feuchte friert in einer Kältefalle aus (wie bei [13.6](weltenbau-archiv-2.md#luft) beschrieben).
- **Was es kostet:** Fluchtgeschwindigkeiten von 900–1 400 m/s und Schwerkraft bis **4,4 g**. Mit dem Falken (1 900 m/s) erreichbar, aber Landen und Starten sind dort eine eigene Kunst – ein solcher Körper braucht ein eigenes Fahrzeug ([Frage 31](plan-2026-12-26.md#fragen)). Die Luft ist relativ zum Körper dick (Skalenhöhe 640 m bei 10 km Radius, also bis etwa 3 km hoch) – vom Orbit sieht man einen dicken Saum, Wolken, Wetter.
- **Was es bedeutet:** Ist so eine Luft ohne Schwergas da, ist sie **nicht atembar**, solange kein Leben Sauerstoff nachliefert (Sauerstoff ist auch auf Grünhafen ein Strom aus der Photosynthese, [13.4](weltenbau-archiv-2.md#leben)). Eine **bewohnte** Welt mit gewöhnlicher Luft wäre der größte Fund dieses Universums.
- **Wo es so etwas gibt:** nicht im Standard-System (kein Körper erreicht λ 10). Draußen bei den Inseln ([Fragen 3 und 4](plan-2026-12-26.md#fragen)) oder als äußerer Planet ([Frage 7](plan-2026-12-26.md#fragen)) – und der Spieler erkennt es sofort: **im Spektrum fehlen die Radonlinien.** Die erste Luft, die nicht unsere ist.

**Vorsicht bei der Temperatur** (8. Dezember 2026, beim Nachrechnen aufgefallen): Die Oberschicht muss kalt sein, damit λ groß wird – aber das Gas muss am Boden auch **gasförmig bleiben**. Bei 1 bar gilt:

| Gas | Masse | bleibt Gas ab | λ bei 90 K, 10 km Eisenkern |
|---|---|---|---|
| Stickstoff | 28 u | **77 K** (siedet) | **15,7** – hält |
| Methan | 16 u | 111 K | 9,0 – hält einige 100 Mio a |
| Kohlenmonoxid | 28 u | 82 K | 15,7 – hält |
| Kohlendioxid | 44 u | 195 K | 24,7 – wäre am Boden **gefroren** |
| Wasser | 18 u | 373 K | 10,1 – entkommt trotzdem (und friert aus) |

Also: Eine sehr kalte Welt mit gewöhnlicher Luft wäre kein Erden-, sondern ein **Titan**: dicke Stickstoffluft mit Methan, darunter Methanseen, CO₂ als Eis am Boden, kein Wasser in der Luft. Eine **Kohlendioxid**-Welt müsste dagegen wärmer sein (über 195 K), und dann braucht sie mehr Größe oder Dichte: 16 km mit 10 500 kg/m³ halten CO₂ bei 250 K gerade (λ 16). Beides sind echte Orte, beide sind trocken, und **keiner** ist ohne Leben atembar.

**Gemerkte Idee (8. Dezember 2026):** Solche Körper gehören nicht ins Heimatsystem, aber sie sind ein guter Baustein für **andere Sternensysteme** – als Ziel der Inseln ([Fragen 3 und 4](plan-2026-12-26.md#fragen)) oder als äußerer Planet ([Frage 7](plan-2026-12-26.md#fragen)). Dort wären sie der Beweis, dass die Regel gilt und eine Ausnahme kennt.

<a id="luftspiel"></a>
### 13.11 Was von der Luft im Spiel steckt – und was nur Welt ist

Durchgesehen am 8. Dezember 2026 (Frage des Spielers): Code gegen Weltenbau, in drei Stufen des Wissens – **sicher** (gebaut und getestet), **weniger sicher** (entschieden, Zahlen sind Startwerte), **offen** (nicht entschieden oder im Spiel nicht vorhanden).

**Die Luft im Code, Körper für Körper** (Kopernikus, `src/systems/standard.ts` und `src/ship/flight.ts`):

| Körper | Skalenhöhe | Luft bis | `drag` | Luftfaktor | Luftatmung | Abriss | Sinken Bauch / Nase |
|---|---|---|---|---|---|---|---|
| Grünhafen | 1 099 m | 6,35 km | 0,06 | 1,00 | ganz | ~56 m/s | 63 / 381 m/s |
| Glutstein | 2 677 m | 2,93 km | 0,008 | 0,13 | kaum (Isp 570) | ~153 m/s | 173 / 1 046 m/s |
| Dünenkamm | 1 248 m | 6,10 km | 0,012 | 0,20 | wenig (Isp 620) | ~125 m/s | 141 / 852 m/s |
| Dämmer | 928 m | 2,69 km | 0,15 | 2,50 | ganz (gedeckelt) | ~35 m/s | 40 / 241 m/s |
| Salzlauf | 1 937 m | 11,87 km | 0,5 | 8,33 | ganz (gedeckelt) | ~19 m/s | 22 / 132 m/s |
| Frostkern, Kiesel, Brocken | – | – | 0 | 0 | – | kein Auftrieb | kein Widerstand |

Der Luftfaktor ist die einzige Größe, die zwischen den Körpern wirkt: `air = Dichte(relativ) · drag / 0,06` (0,06 ist Grünhafens Wert). Auftrieb, Widerstand, Luftatmung und der Klang hängen daran; die **absolute** Dichte steht nirgends im Code.

**Sicher (gebaut und getestet):**

- **Dichte fällt exponentiell** mit der Skalenhöhe, über `top` ist sie null (0,3 % übrig, dann hart zu).
- **Schall 116 m/s** am Boden (γ 1,23, 220 u), mit der Höhe langsamer (65 K je km, Deckel bei 80 K), ohne Luft null (`sound.ts`, mit Test). Mach 1 also bei 116 m/s: der Falke ist über dem Grund **fast immer im Überschall**. **Seit 0.6.66: 144,9 m/s** (184 u, γ 1,59), trocken 80 K/km, feucht flacher, Radon-Decke ([13.12](weltenbau-archiv-2.md#luftschichten) Punkt 10).
- **Mach-Widerstand** (bis 0,85 unverändert, 1,6 bei Mach 1, 1,25 ab Mach 2), **Knall mit Laufzeit**, **Stoßkegel**, **„Mach“ im HUD** (0.6.47).
- **Auftrieb und Widerstand** aus dem KSP-Würfel: Abriss bei 16°, Nase schlank (0,03), Bauch eine Wand (1,1), induzierter Widerstand; Endgeschwindigkeit Bauch voran 63 m/s, Nase voran 381 m/s – beides aus dem Modell nachgerechnet und stimmig.
- **Luftatmung** 10× sparsamer (Isp 507 → 5 070), Anteil = Luftfaktor, gedeckelt bei 1.
- **Treibstoff:** voll 14 660 kg, leer 10 000 kg, **Δv 1 902 m/s** (nachgerechnet aus Isp 507).
- **Schweben** kostet **rund 590 m/s Δv je Minute** (1 637 kg Treibstoff; mit Luftatmung dieselben 590 m/s, aber 10× mehr Δv im Tank, also 10× länger). Im Plan stand 540 – nachgerechnet sind es 590.
- **Frostkern hat keine Luft:** kein Auftrieb, kein Widerstand, kein Schall, kein Luftatmen – Landen dort ist reine Raketenarbeit.
- **Geräusche anderer Flugkörper** (gebaut in 0.6.48, war ein Fehler: es gab nur den Knall): Motoren und Steuerdüsen anderer Schiffe und Jetpacks kommen **von außen** – leiser, dumpfer und mit Laufzeit (`src/audio/remote.ts`: auf 1 km ein Fünftel so laut, gut 8 s später, die Höhen weg; nichts ohne Luft, nichts über 4 km). Vier Stimmen, nach Entfernung sortiert, links und rechts gepannt. Knall, Aufprall und Explosion anderer Flugkörper laufen über dieselbe Formel, statt wie vorher im Umkreis von 2 km ohne Laufzeit zu knallen. Test in `src/audio/remote.test.ts`.

**Weniger sicher** (entschieden, aber Startwerte): Druck und Dichte der Luft (seit Frage 59 **1 bar, ρ 7,6 kg/m³**; seit 0.6.66 rechnet das Flugmodell damit), die Skalenhöhen je Körper (450/1 096/511/380 m bei „Groß“, Salzlauf 793), die `drag`-Werte (0,008–0,5), der O₂-Anteil, die Gasmischungen, die Oberschichttemperaturen, die Winde.

**Offen oder falsch im Code** (gefunden beim Durchsehen):

1. ✅ **Kein Wind** (gebaut in 0.6.48): Bis dahin stand die Luft im Planetenbezug still, es gab keine Böen, keine Thermik, keinen Höhenwind. Jetzt bläst jeder luftige Körper ein glattes Feld (`src/physics/wind.ts`): Richtung aus einem Rauschen, Stärke aus den Daten (`wind` m/s am Boden: Grünhafen 8, Glutstein 12, Dünenkamm 6, Dämmer 14), **mit der Höhe stärker** (55 % am Boden bis 130 % oben), mit langsamen Böen und ohne Luft oder über `top` null. Es wirkt auf Auftrieb, Widerstand, Mach und den Windklang; das HUD zeigt „Wind 8 m/s“. Der Wind ist der Grund, warum ein Ballon überhaupt treiben kann. Test in `src/physics/wind.test.ts` (waagerecht, glatt, stärker oben, dreht mit der Zeit, deterministisch, null ohne Luft).
2. ✅ **Temperatur je Körper** (gebaut in 0.6.51, [13.12](weltenbau-archiv-2.md#luftschichten)): Jeder Körper hat seine Bodentemperatur (`ground`) und seine eigene Adiabate; heiße Luft schallt schneller (c ~ √T).
3. ✅ **Luftatmung ist bei 1 gedeckelt – und das ist die Physik** (entschieden 8. Dezember 2026, 0.6.51): Dichtere Luft gibt einem luftatmenden Triebwerk mehr **Masse**nstrom und damit mehr *Schub*, aber keinen besseren **spezifischen Impuls**. Der Isp (5 070 s) ist eine Eigenschaft des Triebwerks, nie der Luft; ein Körper mit dichterer Luft als Grünhafen gewinnt also keinen Treibstoff, nur Auftrieb und Widerstand. Test in `fuel.test.ts` (`airThrust(3) === 1`).
4. ✅ **Dämmer** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Dämmers Hülle ist **Staub und Asche**, kein Gas. Der `drag` 0,15 bleibt also, denn Staub entkommt nicht nach Jeans und bremst wirklich; 13.10 gilt weiter (keine stabile Luft), und das Fliegen dort bleibt zäh. Wer dort misst, findet Gesteinsstaub, kein Gas.
5. **Die Daten passen zu einem Gas:** Aus Skalenhöhe, Schwerkraft und der eigenen Bodentemperatur folgt für Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) jedes Mal **222 u**, für Salzlauf (275 K) 210 u. Die Fraktionierung aus 13.10 steht also nicht in den Daten; sie bleibt eine mögliche Feinheit der Mischung. Dämmer käme bei seinen 90 K auf 576 u – auch das sagt: Staub, kein Gas.

**Fliegt der Falke also „wie er soll“?** Im Verhalten **ja**, in den absoluten Zahlen **nein**:

- *Ja:* Schwere Luft heißt hier langsam fliegen, viel Auftrieb, viel Widerstand. Der Falke reißt bei ~56 m/s ab, fliegt waagerecht bei etwa 100 m/s und 5° Anstellwinkel – dabei schon **Mach 0,85** –, ist bei 116 m/s **Mach 1** (Widerstand ×1,6, Knall, Stoßkegel) und bei 232 m/s Mach 2. Bauch voran fällt er mit 63 m/s (kein Absturz, ein Bremsfallschirm), Nase voran mit 381 m/s. Zwischen den Körpern stimmt es ebenfalls: Dünenkamm fliegt sich dünn (Abriss 125 m/s), Glutstein noch dünner (153), Dämmer sehr zäh (35), Salzlauf wie Sirup (19), Frostkern gar nicht.
- *Nein (bis 0.6.66):* Die 7,7 kg/m³ und 1 bar (bis Frage 59: 2,8 kg/m³ und 0,3 bar) wurden nicht gerechnet; der Unterschied zwischen den Körpern ist **ein handgesetzter Koeffizient**, nicht aus Druck, Temperatur und Gashülle hergeleitet. Und weil die Dichte absolut nicht gerechnet wird, fliegt sich jede Luft mechanisch wie Grünhafen, nur dünner oder dicker (der Wind kam mit 0.6.48 dazu).

**Was noch fehlt, damit es ganz stimmig ist:** die absolute Dichte aus Druck und Temperatur statt des handgesetzten `drag`. **Erledigt in 0.6.66** (Entscheidung des Spielers: der Falke spürt die dichtere Luft): Der Luftfaktor ist die echte Dichte aus Druck, Gas und Temperatur, geteilt durch die Auslegungsdichte des Falken (2,78 kg/m³) – auf Grünhafen 2,72 ([13.12](weltenbau-archiv-2.md#luftschichten) Punkt 10). Wind und Dämmers Staub (0.6.48), Temperatur je Körper und die Deckelung der Luftatmung (0.6.51) sind erledigt; es bleibt der Unterschied zwischen „fühlt sich richtig an“ und „ist absolut gerechnet“.

<a id="luftschichten"></a>
### 13.12 Die Luftschichten: Konvektion, Tropopause und Wetter

*Neu geschrieben am 10. Dezember 2026 für die ASR-Luft (Frage 59). Die erste Fassung (8./9. Dezember) rechnete mit einem Perfluorkohlenstoff und c_p = 4k; nach Anhang O.8–O.10 war das falsch: Eine solche Luft kühlt nur mit 12 K/km ab, bildet beim Heben keine Wolken und ist nicht einmal gebunden. Rechnungen: Anhang O.11, O.12; Skripte `pruefung/o11`, `pruefung/o12`.*

Zahlen für Kopernikus: R = 6 350 m, g = 9,81 m/s². Die Luft ist **1 bar, 80 % ASR (222 u) und 20 % O₂**, also im Mittel **184 u**, c_p/R = 2,71, γ = 1,59. Daraus folgen:

| Größe | Wert | Erde zum Vergleich |
|---|---|---|
| Skalenhöhe (288 K) | **1 327 m** (R/H = 4,8; Code noch 1 099) | 8,4 km |
| Luftsäule p/g | **10 200 kg/m²** | 10 300 kg/m² |
| Dichte am Boden | **7,7 kg/m³** | 1,2 kg/m³ |
| Schall | **144 m/s** (288 K), 146 m/s (296 K) | 340 m/s |
| trockene Abkühlung g/c_p | **80 K/km** | 9,8 K/km |
| feuchte Abkühlung | **~20–30 K/km** | ~5 K/km |
| gebunden? | ja: λ = 4,8 gegen c_p/k = 2,7 | ja |

**1. Ein einatomiges Gas kühlt steil ab – und Wasser macht es mild.** Ein einatomiges Gas speichert kaum Wärme (keine Drehung, keine Schwingung), darum ist die trockene Adiabate mit 80 K/km achtmal so steil wie auf der Erde. Sobald aufsteigende Luft gesättigt ist, heizt das kondensierende Wasser sie: Weil die Luft so wenig Wärme fasst, bestimmt die Verdunstungswärme des Wassers die feuchte Adiabate, und sie liegt bei ~20–30 K/km. **Trockene Gebirge sind kalt, feuchte mild** – das Klima hängt an Höhe *und* Feuchte.

**2. Die Höhenleiter** (Meer 20 °C, 80 % Feuchte; an der Basis auf 15° S):

| Höhe | Temperatur | Was dort passiert |
|---|---|---|
| 0 m | 20 °C | Meer; die Luft darüber ist fast gesättigt |
| **~50 m** | 19 °C | **Wolkenbasis** – über trockenem Land ~150 m. Die Berge stecken oft in Wolken |
| **~520 m** | 0 °C | **Frostgrenze**; bei 23 °C am Meer ~660 m, über trockenem Land 350–450 m |
| 724 m | **−7 °C** | die höchsten Gipfel: **verschneit** (bei 23 °C am Meer −2 °C) |
| **~2,9 km** | ~174 K (Reifpunkt des Radons bei ~0,17 bar; NIST-Kurve, blind geprüft) | **Radon kondensiert** → die **Radon-Wolkendecke** (2,3–3,1 km je nach Meer und Feuchte) |
| darüber | −24 K/km entlang der Sättigung | Radon-Schnee, unter 202 K Radon-Reif; der Schnee verdampft auf dem Weg nach unten wieder |
| bis ~1 R | strahlend, kalt | dünner Dunst, kaum Bewegung |
| ~1,2 R | **≤ ~85–110 K** | **Exobase**; hier entscheidet die Sonne, ob die Luft hält (Punkt 4) |

| Meer | Feuchte | Wolkenbasis | 0 °C | Gipfel 724 m | Radon-Decke |
|---|---|---|---|---|---|
| 15 °C | 80 % | 50 m | 344 m | −15 °C | 2,3 km |
| **20 °C** | 80 % | 54 m | **524 m** | **−7 °C** | 2,9 km |
| 20 °C | 50 % | 160 m | 356 m | −14 °C | 2,4 km |
| **23 °C** | 80 % | 54 m | **658 m** | **−2 °C** | 3,1 km |
| 23 °C | 50 % | 164 m | 450 m | −10 °C | 2,6 km |

*Korrektur 10. Dezember 2026 (Radondaten belegt und blind geprüft, [Weltkarte](weltkarte.md) L2/L3):* Die Dampfdruckkurve ist jetzt die gemessene (NIST-WebBook-Antoine nach Stull 1947, 129–211,8 K, über flüssigem *und* festem Radon) statt einer Clausius-Clapeyron-Gerade aus dem Gedächtnis. Die Decke liegt damit bei **2,87 km und 174 K** (vorher 2,79 km, 180 K); eine blinde Zweitrechnung kam unabhängig auf 2,84 km und 174 K. Die anderen Zeilen liegen um ~0,1 km höher zu lesen.

- **Warmes Meer und Schnee auf den Gipfeln gehen zusammen.** Bei 20–23 °C am Meer liegt die Schneegrenze bei **350–660 m**, die 724-m-Gipfel sind weiß, trockene Ketten tiefer hinab.
- **Was nie ausfällt:** Sauerstoff (siedet bei 90 K) und Stickstoffspuren. Atembar bleibt die Luft bis zur Radon-Decke; darüber wird sie dünn, und ihr Radonanteil sinkt.
- **Zwei Wolkenstockwerke:** tief die Wasserwolken (ab ~50 m), hoch die Radon-Decke (2,3–3,1 km). Von unten sieht man zuerst das Wasser; die Radon-Decke ist die Grenze zwischen Wetter und Nichts.
- **Tau** gibt es wieder: Die Wolkenbasis liegt so tief, weil die Luft fast gesättigt ist, und der Boden kühlt nachts stärker als vorher (Punkt 5).

**3. Die Tropopause ist die Radon-Decke.** Die Kondensation des Hauptgases bricht die Adiabate: Oberhalb folgt die Temperatur der Sättigungslinie des Radons (~−24 K/km), die Decke strahlt ins All. Das ist dieselbe Rolle, die der Plan früher der C₄F₁₀-Decke gab – jetzt aber physikalisch begründet. Sie ist zugleich eine **Kältefalle**: Was über sie hinauswill, muss durch die kälteste Stelle der Säule.

**4. Was die Oberschicht kalt hält – und warum es eine Entscheidung ist.** *Widerlegt am 11. Dezember 2026 (Frage 62, [Weltkarte](weltkarte.md) 5.4/5.5): Die folgende Rechnung setzt die Exobase bei r ≈ R. Mit g ∝ 1/r² hat die Luft keine Exobase, sie strömt ab – bei R = 6,35 km hält keine Luft. Der Text bleibt als Stand vor der Prüfung stehen.* Masse allein reicht nicht. λ am Boden ist 4,8; über Jahrmilliarden hält die Luft nur, wenn die Exobase kalt ist:

| Haltezeit | Exobase kälter als |
|---|---|
| 1 Mio a | 192 K |
| 100 Mio a | 112 K |
| 3 Mrd a (Systemalter, [13.28](weltenbau-archiv-2.md#zyklen)) | **~86 K** |

Radon selbst strahlt im Infraroten nicht (ein Atom hat keine Schwingung). Die Kälte oben kommt deshalb aus zwei Dingen: aus der **Kondensation** (Punkt 3) und aus einer **Sonne, die kaum EUV gibt** (entschieden, Frage 59; ihr Spektrum ist ohnehin frei, [13.20](weltenbau-archiv-2.md#sonneantrieb)). Dazu kühlen Spuren von CO₂, Wasser und Ozon. **Offen:** welches Spurengas die Oberschicht tatsächlich unter ~90 K kühlt. Ohne Heizung von oben ist das plausibel, gerechnet ist es nicht.

**Eine Stratosphäre wie auf der Erde gibt es kaum.** Bei 20 kPa O₂ entsteht Ozon nur, wenn die Sonne genug fernes UV (< 240 nm) gibt. Bei einem UV-schwachen Stern ist die Ozonschicht dünn, die Erwärmung oben klein. **Offen:** wie dünn – das hängt am Spektrum, das noch nicht festgelegt ist (Folgen für das Leben an Land: [13.4](weltenbau-archiv-2.md#leben)).

**5. Tag, Nacht, Pol und Äquator.**

- **Tag und Nacht:** Die Luftsäule fasst 1,25 MJ/(m²·K) und koppelt fühlbar mit ~7 W/(m²·K) an den Boden. In den 10 Minuten Nacht kühlt die Luft kaum (< 1 K), der Boden aber mehrere Kelvin – nackter Fels mehr als feuchter Boden. **Die Nacht ist dunkel und am Boden frisch.**
- **Pol und Äquator:** Die freie Luft bleibt ≤ 1–2 K gleich: Der Planet ist klein, der Wind braucht 33 Minuten zum Pol. **Die Böden aber folgen ihrer eigenen Sonne:** Landböden am Pol sind bis ~12 K (feucht) bzw. ~30 K (Fels) kälter als am Äquator (obere Schätzungen, O.12). Das Meer ist durch die Gezeiten überall gleich warm ([13.31](weltenbau-archiv-2.md#see)). Zusammen mit der steilen Abkühlung reicht das für **polare Eiskappen auf Land und in Hochlagen**.
- **Das Klima ist Höhe, Feuchte und – am Boden – Breite.** Der Breitenterm im Code (`latFactor`) war mit ±8 K (0.6.65) für die Luft zu groß; **seit 0.6.66 ±1 K**, die Mitteltemperatur ist dafür 293 K (20 °C am Meer). Die Unterschiede gehören an den Boden (13.35); der Boden hat im Code noch keine eigene Temperatur.

**6. Bänder, Schauer und Gewitter.** Die Drehung ist schnell (Ω = 3,49·10⁻³/s, Coriolis **48-mal** die Erde, Rossby-Zahl ~0,3): Der Wind ordnet sich in **zonale Bänder**, bei rückwärts drehendem Grünhafen rückwärts (gebaut in 0.6.50, Frage 39: zwei Jets je Halbkugel, 14 % Meridiandrift, Böen). Neu ist, was die feuchte Luft dazubringt: Weil trockene Luft mit 80 K/km und gesättigte mit 20–30 K/km abkühlt, ist eine feuchte Schicht **bedingt labil** – aufsteigende Luft wird, sobald sie kondensiert, wärmer als ihre Umgebung. **Quellwolken, Schauer, Regenschatten und Gewitter sind möglich.** Fronten wie auf der Erde bleiben schwach, weil das Gefälle in der freien Luft klein ist; das Wetter kommt aus Feuchte, Bergen und Tag-Nacht-Wechsel, nicht aus Tiefdruckgebieten.

**7. Der Wind mit der Höhe.** Gebaut in 0.6.55: ein **Jet**-Profil, 55 % am Boden, **130 % am Kern bei 0,45 der Luftdicke**, 85 % oben (`heightFactor` in `wind.ts`). Dazu zeigen die Instrumente **Temperatur** und **Druck** (`p0`). Mit der ASR-Luft liegt der Jet sinnvoll knapp unter oder an der Radon-Decke (2–3 km). **Nur für die Instrumente** – das Flugmodell rechnet weiter mit `drag` und dem Luftfaktor ([13.11](weltenbau-archiv-2.md#luftspiel)).

**8. Sichtbar ist nur der Dunst.** Was man als Saum sieht, ist die Streuung bis 1–2 Skalenhöhen und die Radon-Decke darüber. Das Spiel zeichnet den Saum mit `scale` 1,30 (Frage 38, ~1,9 km); mit der höheren Skalenhöhe und der Decke bei 2,3–3,1 km darf er eher höher liegen. Das Spiel schneidet die Luft bei `top` (2 600 bei Groß = 6,3 km = 1 R) ab.

**9. Was das für die anderen Körper heißt:**

| Körper | Bild |
|---|---|
| Grünhafen | 1 bar ASR + O₂, Wasserwolken ab ~50 m, Schnee ab 350–660 m, Radon-Decke 2,3–3,1 km, hält Jahrmilliarden bei kalter Exobase |
| Dünenkamm | dünn und trocken (200 K am Boden): Radon steht dort an der Gefriergrenze (202 K) – **Radon-Polkappen** wie die CO₂-Kappen des Mars, die Luft ist der Dampf über ihnen |
| Glutstein | 500 K, λ ~3: die Luft geht; was da ist, liefern die Vulkane nach (Io-artig) |
| Salzlauf | **offen**: bei seinen Temperaturen gefriert Radon (202 K), [13.23](weltenbau-archiv-2.md#stand) |
| Dämmer | Staub und Geysire, keine Schichtung ([13.11](weltenbau-archiv-2.md#luftspiel)) |
| Frostkern, Kiesel | nichts |

**10. Was im Code gebaut ist – und was nicht mehr passt.** Gebaut (0.6.51–0.6.57, noch mit den alten Zahlen):

- **Bodentemperatur je Körper** (`ground`: Grünhafen 288, Glutstein 500, Dünenkamm 200, Dämmer 90, Salzlauf 275) und eine **eigene Adiabate** g/c_p je Körper; der Schall folgt der Temperatur, der **Klang** auch (0.6.52: alle Frequenzen skalieren mit c(Körper)/c(Grünhafen), `Sound.setAir`; nur die Cockpit-Piepser bleiben).
- **Zwei Wolkenschichten** (0.6.56/0.6.57): `deckLow` (Wasser, 125 bei Groß = 305 m) und `deck` (die schwere Decke, 500 bei Groß = 1 221 m), beide mit `k` skaliert; die Wasserschicht hat gedämpftes Licht und keinen eigenen Schatten (`clouds.ts`, Test in `clouds.test.ts`, `standard.test.ts`). Der Druck wird aus der Position gerechnet (`pos − R − seaLevel`), nicht aus der Höhe über Grund.
- **Gebaut in 0.6.66 (10. Dezember 2026):** `sound.ts` rechnet die Luft je Körper aus Gas (`molecule`, `cpR`, `radon`) und Feuchte (`humidity`): ein Profil vom Meer aufwärts – trocken 80 K/km, ab der Wolkenbasis die **feuchte Adiabate**, ab der **Radon-Decke** der Taupunkt des Radons, unten gedeckelt bei 80 K. Grünhafen: 1 bar, 184 u, c_p/R 2,71, 80 % Radon, 80 % Feuchte, **293 K** (20 °C am Meer; die Basis bei 15° S hat 20,5 °C); daraus **Schall 144,9 m/s**, Wolkenbasis 55 m, 0 °C bei 530 m, die 724-m-Gipfel bei −6 °C, Radon-Decke bei 2,79 km (−93 °C); **seit der Korrektur vom 10. Dezember 2026 (gemessene Dampfdruckkurve, blind geprüft) bei 2,87 km (−99 °C)**. Die Daten: `scaleHeight` 553 (1 350 m), `p0` 100 000, `deck` 1 175 (2,87 km; bis zur Korrektur 1 142), `deckLow` 61 (~150 m: die tiefen Wolken hängen an den Bergen). Glutstein und Dünenkamm sind reines ASR (222 u, γ 5/3): Schall 177 bzw. 112 m/s. **Salzlauf behält das alte Gas** (210 u, c_p/R 4, ohne Radon), weil seine Luft offen ist. Tests: `sound.test.ts` (Leiter, Schall, Breite), Weltblatt (Luft, Wetter, Exobase-λ), `standard.test.ts` (Wolkenhöhen). Die Schneegrenze im Gelände (452 m) bleibt: Sie liegt in der Spanne, die die Feuchte gibt (350–660 m).
- **Und der Falke spürt die echte Dichte** (Entscheidung des Spielers, 10. Dezember 2026; gebaut in 0.6.66): Der Luftfaktor ist jetzt **Dichte aus Druck, Gas und Temperatur geteilt durch die Auslegungsdichte des Falken** (2,78 kg/m³, die alte Annahme, auf die seine Flügel abgestimmt sind; `airFactorSea`). Auf Grünhafen sind das **2,72** am Meer: Abriss bei ~34 m/s statt 56, Sinken Bauch voran 38 m/s statt 63, mehr Widerstand, und die Triebwerke atmen bis ~1,4 km voll Luft (vorher nur am Meer). Damit die Drehung im Flug nicht leidet, gleichen die **Klappen die Drehdämpfung der Luft aus**, so weit ihre Kraft reicht (wie bei einem echten Flugzeug: dichtere Luft dämpft stärker, macht aber auch die Klappen stärker). `drag` gilt nur noch für Hüllen ohne Gasdruck (Dämmers Staub, 2,5). **Folge für die anderen Körper:** Dünenkamm (3 mbar) hat den Luftfaktor 0,014 statt 0,2, Glutstein (1 Pa) praktisch 0 – Landen dort ist reine Raketenarbeit, wie 13.13 es sagt; Salzlauf 9,9 statt 8,3.

<a id="luftchemie"></a>
### 13.13 Woraus die Luft besteht: anomalös stabiles Radon

*Neu geschrieben am 10. Dezember 2026 (Frage 59). Bis dahin stand hier ein Perfluorkohlenstoff-Gemisch (C₃F₈/C₄F₁₀, Frage 43) mit einer fluorreichen Welt. Das hielt der Prüfung nicht stand (Anhang O.8–O.10), die Geschichte steht unten.*

Frage des Spielers (8. Dezember 2026): Wenn das Gas 222 u schwer ist, ist es dann nicht Radon – und Radon ist radioaktiv (3,8 Tage Halbwertszeit)? **Heute lautet die Antwort: Ja, es ist Radon – und in diesem Universum ist Rn-222 stabil.**

<a id="luftmolekuel"></a>
**Warum kein Molekül.** Gesucht war ein Gas von ~220 u, gasförmig bei 288 K, aus häufigen Elementen. Die erste Antwort waren Perfluorkohlenstoffe (C₃F₈ 188 u, C₄F₁₀ 238 u). Sie scheiterte an einer Eigenschaft, die vielatomige Moleküle alle haben: Sie speichern Wärme in ihren Schwingungen. Mit echten Stoffdaten ist c_p/R = 22 statt der angenommenen 4 (O.8). Daraus folgte:

- **Keine Höhenstufen:** 12 K/km statt 65, beim Heben keine Kondensation, kein Schnee, Pole nur ~1 K kälter (O.8, O.9).
- **Keine gebundene Luft:** Die Enthalpie je Kilogramm (2,4·10⁵ J) ist größer als die Bindung an den Planeten (6,2·10⁴ J) – die Luft strömt am Bondi-Radius ab, in Minuten bis Jahrhunderten (O.10).

Schwere *und* flüchtige *und* wärmearme Gase gibt es in unserer Welt nicht: Xenon (131 u) ist zu leicht und selten, Hexafluoride zerfallen in Wasser, Radon ist radioaktiv. Größere Planeten (26 km) hätten die Luft gehalten, aber die 12 K/km nicht geändert (O.11 Punkt 6).

**Die Anomalie: ein einziges stabiles Nuklid.** Rn-222 zerfällt in diesem Universum nicht. Das ist die **vierte Anomalie** ([0](weltenbau-archiv-2.md#universum)) und die schmalste Form von „anderer Kernphysik“: kein neues Element, keine Insel der Stabilität, keine neuen Teilchen – nur ein Kern, der bleibt. **Bewusst offen:** ob auch Rn-220 und Rn-219 stabil sind (erst, wenn es Folgen hat).

**Woher es kommt: aus gewöhnlichem Uran.** U-238 zerfällt über Th-234, U-234, Th-230 und Ra-226 zu Rn-222 – und dort bleibt die Kette stehen. Jedes zerfallene Uranatom wird ein Radonatom.

| | Wert | Quelle |
|---|---|---|
| Luft | 1 bar, davon 0,8 bar ASR = 5·10¹² kg Radon | entschieden, Frage 59 |
| Systemalter | 3 Mrd Jahre (37 % des Urans zerfallen) | entschieden, [13.28](weltenbau-archiv-2.md#zyklen) |
| Uran heute | **~1 500 ppm** des Planeten (~10⁴-mal die Erdkruste) | O.12 |
| Wärme daraus (Kette bis Rn) | **0,74 W/m²** – genau der Wärmefluss aus [13.15](weltenbau-archiv-2.md#geologie) | O.12 |
| Nachlieferung heute | ~1 300 kg Radon je Jahr (wenn alles ausgast) | gerechnet aus Uran × Zerfallsrate |

**Luftmenge, Wärmefluss und Alter hängen an einer Zahl.** Annahme dabei: Das Radon gast fast vollständig aus. Bei einem Planeten mit Magmaozean unter einer dünnen Haut ([13.15](weltenbau-archiv-2.md#geologie)) ist das plausibel, gerechnet ist es nicht.

**Die Wolke war uranreich und thoriumarm** (entschieden, Frage 59). Uran entsteht im r-Prozess (Neutronensternverschmelzungen), nicht in AGB-Sternen. Die Geschichte der Wolke ändert sich damit: kein Fluor-, sondern ein **r-Prozess-Erbe** ([13.16](weltenbau-archiv-2.md#systemgeschichte), [13.21](weltenbau-archiv-2.md#weltall)). Thorium entsteht im r-Prozess mit; bei irdischem Th/U ≈ 4 käme ~2,5-mal so viel Wärme dazu (2–3 W/m²). **Preis:** Eine thoriumarme Wolke ist eine Besonderheit ohne Erklärung – eine Lücke, die in der Welt als Rätsel stehen darf, nicht als Mechanik.

**Was daraus folgt:**

- **Radon ist harmlos.** Es strahlt nicht, es ist nicht krebserregend. Der Warnwert „Radon im Keller“ gibt es hier nicht.
- **Die Uhren gehen anders.** Die U-238-Kette endet bei Rn: Es gibt kein radiogenes Pb-206 und kein Polonium aus dieser Kette. Die U-Pb-Datierung funktioniert anders – eine Wissenschaftskette ([13.9](weltenbau-archiv-2.md#anfang)).
- **Narkose für Besucher** (Schätzung): Xenon betäubt ab ~0,7 bar, Radon ist fettlöslicher. 0,8 bar ASR betäuben einen irdischen Menschen. Die Bewohner sind angepasst; wer landet, braucht eine Maske – nicht wegen Gift oder Strahlung, sondern wegen Narkose.
- **Die Kruste ist gewöhnlich.** Ohne Fluor-Sonderweg gibt es Kalk, Quarz und Silikate wie auf der Erde. Das Meer ist ein gewöhnliches Salzmeer. Uranreich ist nur der Planet als Ganzes; Uranerze sind häufiger und reicher als auf der Erde.
- **Feuer und Kohle** (entschieden, Frage 59): 20 kPa O₂ brennen, wegen des wärmearmen Verdünners heißer als auf der Erde. O₂ entweicht langsam (~5 000 Jahre Verweilzeit) und lässt reduzierten Kohlenstoff zurück – **es gibt Kohle- und Öllager** ([13.37](weltenbau-archiv-2.md#bevoelkerung)). *(Überholt durch Frage 62, 11. Dezember 2026: Bei **1 % O₂** in Xenon kommen auf 2 mol O₂ rund 200 mol Edelgas; eine stöchiometrische Methanflamme erwärmt das Gemisch nur um ~190 K statt ~2 000 K – an offener Luft brennt nichts, [Weltkarte](weltkarte.md) B3. Eigene Überschlagsrechnung, Stufe C. Feuer, Motoren und Ballonbrenner brauchen mitgeführten Sauerstoff oder einen anderen Weg.)*

**Im ganzen Universum** ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)): Wo uranhaltiges Gestein altert, entsteht ASR. Schwere Luft ist damit kein Glücksfall einer seltenen Chemie, sondern eine Uhr: **viel Uran und viel Zeit geben viel Luft.** Junge oder uranarme Systeme haben dünne Luft, alte uranreiche dicke. Das gibt dem Generator eine Regel aus einer Zahl.

**Die beiden anderen Wege, und was sie kosten** (beide vom Spieler angedacht, 8. Dezember):

- **Insel der Stabilität als Fundament:** stabile superschwere Kerne, superschwere Gase *und* Feststoffe. **Weiter nein** – sie würde Kerne, Chemie und Geologie grundlegend ändern. ASR nimmt von dieser Idee nur das Kleinste: einen Kern. Als *späterer Fund* bleibt ein stabiles superschweres Nuklid in Spuren reizvoll.
- **Eine Klasse neuer Teilchen:** **nein.** Teilchen, die man frei erfinden kann, erklären alles und damit nichts.

**Und Glutstein und Dünenkamm haben fast keine Luft** (umgebaut, Frage 40):

| Körper | Oberfläche | Skalenhöhe | λ | im Spiel | Bild |
|---|---|---|---|---|---|
| Grünhafen | 288 K | 1 327 m (184 u, mit O₂) | 4,8 | drag 0,06 | 1 bar, im Gleichgewicht (Radon-Decke 2,3–3,1 km) |
| Dünenkamm | 200 K | 1 250 m (222 u) | 3,9 | drag 0,012, 300 Pa | **etwa 1 % von Grünhafen**; Radon am Gefrierpunkt, Polkappen aus Radonreif; die Hülle ist Staub |
| Glutstein | 500 K | 2 680 m (222 u) | **1,0** | drag 0,008, 1 Pa | **Io-artige Exosphäre**; die Hülle ist Asche |
| Dämmer | ~90 K | Staub, keine Gasschichtung | – | drag 0,15 | Staub (entschieden) |
| Salzlauf | 81 K ([13.23](weltenbau-archiv-2.md#stand)) | – | – | drag 0,5, 3 bar | **offen:** Radon gefriert bei 202 K, die bisherige Treibhaus-Begründung war Perfluorkohlenstoff |

**Merksatz:** In diesem System haben **nur Grünhafen und (offen) Salzlauf Luft**. Die anderen haben Staub und Asche – ihre Hüllen sehen aus wie Luft, sind aber keine. Damit wird das Landen dort zu reiner Raketenarbeit, was [Abschnitt 5](plan-2026-12-26.md#schiff) ohnehin wollte.

<a id="alter"></a>
### 13.14 Wie alt ist das System? Die Gezeiten als Uhr

Frage des Spielers (8. Dezember 2026): Kiesel läuft 3,8 km **innerhalb** des synchronen Radius (28,1 statt 31,9 km) – nach der korrigierten Gezeitenregel (13.8) ist er damit **auf dem Weg nach innen**. Wie schnell – und lässt sich daraus ein Alter ablesen?

**Die Drift.** Für einen retrograde laufenden Mond ist da/dt = 3·(k₂/Q)·(m/M)·(R/a)⁵·n·a · (n−Ω)/n (das letzte Glied, weil das Drehmoment bei Ω = n verschwindet). Mit den Zahlen von Kopernikus (M = 5,93·10¹⁵ kg, R = 6 350 m, Kiesel m = 1,89·10¹³ kg, a = 28,1 km, n = 4,225·10⁻³/s, Ω = 3,491·10⁻³/s, (n−Ω)/n = 0,174):

| k₂/Q (Steifheit der Kruste) | Wanderung nach innen | bis zur Roche-Grenze (22,3 km; Oberfläche) |
|---|---|---|
| 10⁻⁵ (kalte, starre Kruste – Standard) | **0,037 m/a** | **~6·10⁴ Jahre** (Oberfläche ~7·10⁴; schneller, je näher er kommt) |
| 10⁻⁶ (sehr starr) | 0,0037 m/a | ~6·10⁵ Jahre (Oberfläche ~7·10⁵) |
| 10⁻⁷ (extrem) | 0,00037 m/a | ~6·10⁶ Jahre (Oberfläche ~7·10⁶) |

**Was das heißt.** Am synchronen Radius (31,9 km) steht die Drift still – Kiesel kann also nicht von dort hereingewandert sein, sondern wurde etwa auf seiner heutigen Bahn eingefangen, und das vor **weniger als etwa 10⁵ Jahren** (bei Standardsteifheit). Und er bleibt nicht: Bei 10⁻⁵ erreicht er in **etwa 60 000 Jahren** die Roche-Grenze (22,3 km) und zerfällt zu einem Ring, bevor er aufschlägt; bei steiferer Kruste in 0,6 bis 6 Mio Jahren. Daraus folgen zwei Geschichten:

- **A: Das System ist jung (unter etwa 0,1 Mio Jahre).** Dann passt der Mond ohne Zusatzannahme – aber es gibt keine Wälder, keine gereifte Biosphäre, kaum Krater und eine Oberfläche, die noch über 1,4 W/m² Bildungswärme abgibt (über 15× Erde, überall frischer Vulkanismus). Der Preis ist hoch.
- **B (Empfehlung): Das System ist alt (Milliarden Jahre), und Kiesel ist ein Neuzugang.** Er wurde vor **weniger als ~10⁵ Jahren** eingefangen – wie Triton bei Neptun, aus einer co-orbitalen Bahn, rückwärts – und ist deshalb noch nicht zum Ring zerfallen. Dafür spricht alles andere: Kiesel ist stark verkratert (ein alter Körper), das Ökosystem ist gereift ([13.4](weltenbau-archiv-2.md#leben)), die Luft ist im Gleichgewicht (Nachschub × Verlustzeit, [13.8](weltenbau-archiv-2.md#schwerluft)), und die Radioaktivität der Kruste trägt den Vulkanismus seit Milliarden Jahren.

**Die Uhr, die der Spieler ablesen kann:** Kiesel kommt dem Planeten mit **etwa 4 cm je Jahr** näher (die Erde–Mond-Entfernung wächst um 3,8 cm/a – fast dieselbe Zahl, nur andersherum). Mit Laser oder Radar über Jahre gemessen ist das ein echter Fund: „Der Mond fällt." Und die zweite Hälfte der Geschichte steht in Gestein und Aufzeichnungen: Er war vor kurzem noch nicht hier. **Zweite Uhr: die Luft.** Die Luft ist kein Vorrat, sondern ein Fluss: Bei 150 K Oberschicht ist ihre Verlustzeit 91 Mio Jahre ([13.8](weltenbau-archiv-2.md#schwerluft)), bei 200 K nur 6,6 Mio. Über 4,6 Mrd Jahre muss also **rund 50-mal die heutige Luftmasse** nachgeliefert worden sein (bei 200 K: einige hundert Mal). Das klingt viel und ist wenig: 3,4·10⁻⁵ kg/m²/a bei 150 K – **ein Zehntel** des irdischen Vulkan-CO₂-Flusses (3,9·10⁻⁴). Vulkane schaffen das leicht. Folge für die Welt: **Die Luft ist jung** – im Mittel nur einige zehn bis hundert Millionen Jahre, jünger als die Wälder. Wer sie misst, misst nicht die Ursuppe, sondern den letzten Ausstoß.


**Antwort auf die Frage nach der Zahl:** Das **System** ist nicht 1, 3, 10, 20, 50 oder 100 Mio Jahre alt, sondern **Milliarden** (entschieden: **3 Mrd**, [13.28](weltenbau-archiv-2.md#zyklen); hier stand zuerst 4,6 Mrd wie die Erde) – sonst gäbe es keine Wälder und kein gereiftes Leben. Was die Gezeiten-Uhr datiert, ist **die Ankunft des Mondes: vor weniger als etwa 10⁵ Jahren**. Wer die Uhr auf das System selbst anwendet, landet unter 0,1 Mio Jahren (Geschichte A) und verliert dabei die Biosphäre.

**Offen:** ob es bei Geschichte B bleibt (Empfehlung) oder A gewählt wird – dann müsste [13.4](weltenbau-archiv-2.md#leben) neu geschrieben werden (Leben von außen, keine Wälder) – und ob Kiesel wirklich ein Einfänger ist oder ein Überrest eines früheren Rings.

**Was das für die Kernfrage bedeutet:** Ich würde die Luft auf **Moleküle** stellen (13.13) und die Kernphysik in Ruhe lassen. Dann bleibt das Universum eines, das man nachrechnen kann – mit wenigen Anomalien (rückwärts drehender Planet, Sonne ohne Fusion), die jeweils eine Erklärung haben.

<a id="fahrplan"></a>
## 14. Weltenbau-Fahrplan (Wunsch des Spielers, 8. Dezember 2026)

Nach der Atmosphäre ist der Weltenbau noch nicht zu Ende – er fängt jetzt erst richtig an. Der Spieler will **deutlich mehr Weltenbau**, bevor Forschung gebaut wird (Regel [0](weltenbau-archiv-2.md#universum)). Das ist der Fahrplan; jede Zeile wird ein eigener Abschnitt in 13, mit Rechnung und Weltblatt-Prüfung, wo es Zahlen gibt.

| # | Thema | Leitfragen | Wohin |
|---|---|---|---|
| 1 | ✅ **Geologie** (erledigt: [13.15](weltenbau-archiv-2.md#geologie) und planetar [13.17](weltenbau-archiv-2.md#planetengeologie)) | Plattentektonik gibt es bei 6 km Radius nicht – wie entstehen Ketten, Vulkane, Becken? (Ein-Platten-Modell wie Mars und Io?) Wie alt ist die Kruste, wie schnell erodiert sie (Regen, Wind, steile Abkühlung)? Wo liegen Erze (seit Frage 59: viel Uran), Lava, Geysire? Was treibt den Kern (171 MPa, ganz flüssig)? Warum dreht Grünhafen rückwärts? | 13.15 |
| 2 | ✅ **Biologie und Ökologie** (Teil 1 „Die Bedingungen“ und Teil 2 „Kreislauf, Zonen, Netze“ 9. Dezember 2026, [13.4](weltenbau-archiv-2.md#lebenbedingungen) / [Ökologie](weltenbau-archiv-2.md#lebenoekologie)) | Wer lebt im Meer (Riffe), an Land (Wälder), in der Luft? Nahrungsketten bei 20-Minuten-Tagen; Photosynthese mit dem Spektrum dieser Sonne; Wachstum (Jahresringe in 59-Minuten-Jahren, Holz in Tagen?); wie viele Arten trägt die Insel; wo steht der Mensch? | 13.4 erweitern |
| 3 | **Geschichte des Systems** | Aus welcher Wolke kam es (seit Frage 59: uranreich und thoriumarm, r-Prozess, [13.13](weltenbau-archiv-2.md#luftchemie))? Wanderung der Planeten, Resonanzen, Gürtel, Ringfels' Ringe, der Wanderer (woher?), Kiesels Einfang vor < ~10⁵ Jahren, die Anomalie Grünhafens (Einschlag? Gezeiten?); planetare Geschichten je Körper (Glutstein: junge Lava? Frostkern: Ozean unter Eis?) | 13.16 |
| 4 | ✅ **Langzeitstabilität** (gebaut 9. Dezember 2026, [13.19](weltenbau-archiv-2.md#langzeit)) | Von der Entstehung **bis heute** gedacht (Korrektur des Spielers): Hill-Abstände heute 8,5–10,5 mutual Hill-Radien (das alte System lag bei 1,8–2,3), ruhig (e ≈ 0); Kiesel bei 0,81 r_H nur rückwärts stabil, noch außerhalb der Roche-Grenze (22,3 km); Ringe jung; Glutsteins Metallseen als erstarrte Vergangenheit; **Befund: die Sonne kann 4,6 Mrd Jahre nicht brennen** (Frage 50) | 13.19 |
| 5 | **Gesellschaft und Technik** | Zehntausende auf 294 km²: Ordnung, Bildung, Schrift, Werkzeug, Wissenschaftsstand; wer fliegt, wer zahlt, wer entscheidet; die Raumfahrt als Handwerk ([13.9](weltenbau-archiv-2.md#anfang)); das Notizbuch als Kulturtechnik | 13.5 erweitern |
| 6 | **Raumfahrt-Technik** (13.19) | Vom Feuerwerk zur Bahn (Isp 507 s): Was ist der Treibstoff, was der Oxidator (seit Frage 59 liegen Sauerstoff und Kohle/Öl nahe)? Werkstoffe, Kühlung, Lebenserhaltung, Funk (echtes c, im System ohne merkliche Laufzeit), Navigation mit Tabellen, Stationen, später der Sternenantrieb | 13.18 |
| 7 | ✅ **Kosmische Geschichte und Universum** (geschrieben 9. Dezember 2026, [13.21](weltenbau-archiv-2.md#weltall)) | Wo steht das System: Leiter der Körper mit G = 1000× (Gasriese < 1 690 km, Brauner Zwerg 1 690–33 700 km = metallischer Wasserstoff, Stern > 33 700 km), die Wolke, die Scheibe, Theia, die Einfänge – und was draußen ist (Frage 53) | 13.21 |

**Reihenfolge-Vorschlag:** 1 → 3 → 4 → 7 → 2 → 5 → 6. Grund: Geologie und Geschichte legen fest, *was* es gibt; die Stabilität sagt, was bleibt; Biologie hängt an Geologie und Klima; Gesellschaft und Technik zuletzt, weil sie auf allem anderen aufbauen. Der Spieler kann die Reihenfolge ändern – das ist sein Plan.

**Regel bleibt:** Jede Antwort mit Zahlen kommt ins Weltblatt (`src/world/sheet.test.ts`); jede Anomalie braucht eine Erklärung, sonst wird sie eine offene Frage (Abschnitt 12).

<a id="systemgeschichte"></a>
### 13.16 Geschichte des Kopernikus-Systems

Wunsch des Spielers (8. Dezember 2026): erst die Geschichte, und darin zuerst **warum Grünhafen rückwärts dreht** und **woher der Mond kommt**. Seine Vorschläge: ein früher Theia-artiger Einschlag, ein eingefangener Mond, dazu vielleicht ein chaotischer Vorbeiflug eines Sterns. Die Zahlen sagen: **es waren zwei Ereignisse, nicht eins** – und das ist beweisbar.

**1. Die Wolke (vor gut 3 Mrd Jahren, [13.28](weltenbau-archiv-2.md#zyklen)).** **Uranreich und thoriumarm**, ein r-Prozess-Erbe (entschieden, Frage 59, [13.13](weltenbau-archiv-2.md#luftchemie)); klein und dicht. *(Bis 10. Dezember 2026: „vor 4,7 Mrd Jahren, AGB-angereichert und fluorreich“ – das gehörte zur Perfluorkohlenstoff-Luft und zum alten Alter.)* Die Sonne ohne Fusion ([13.2](weltenbau-archiv-2.md#sonne)) bleibt das eigene Rätsel dieser Welt.

**2. Die Anomalie (früh, vor ~3 Mrd Jahren): ein schiefer Einschlag.** Der Spin-Drehimpuls ist 2,75·10²⁰ kg·m²/s (Trägheit 7,9·10²²); eine Umkehr braucht das Doppelte. Ein Körper von **~1,9 km Radius** (2,9 % der Masse, etwas größer als Kiesel) bei ~500 m/s (1,4× Fluchtgeschwindigkeit) liefert genau das.
- **Energie: 2,2·10¹⁹ J, knapp 10 % der Bindungsenergie.** Das klingt gewaltig, schmilzt aber nur **~4 m** der Oberfläche – der Körper ist klein, die Wärme verteilt sich. **Kein Magmaozean**, eine Biosphäre hätte überlebt. 10 % der Impaktormasse als Ejekta wären eine **~13 m dicke Schicht** (bei 2 700 kg/m³) über den ganzen Planeten: eine Markerschicht, die man im Gestein findet.
- **Derselbe Einschlag kippt die Achse** um 22,5° – Neigung und Rückwärtsdrehung sind bei einem schiefen Einschlag **ein einziges Ereignis** (wie Uranus, wie die Venus-Erklärung).
- **Der Mond entstand dabei nicht.** Ein Mond aus der Trümmerwolke wäre alt, liefe **im Äquator** – Kiesel steht 22,5° schief, das kann keine Scheibe – und hätte die Milliarden Jahre nicht überstanden: innerhalb des synchronen Radius fällt ein Mond in ~10⁵ Jahren herein, außerhalb wandert er hinaus und geht verloren ([13.14](weltenbau-archiv-2.md#alter)). **Der Himmel war die meiste Zeit leer.**

**3. Kiesel (vor weniger als ~10⁵ Jahren): ein Einfang, kein Kind des Planeten.** Drei Belege: die **Bahnneigung von 22,5°** gegen den Äquator; die **Gezeitenuhr**, die ihn erst seit weniger als ~10⁵ Jahren so nah sieht; und seine **fremde Zusammensetzung** (er passt nicht zur Kruste Grünhafens).
- **Die 22,5° sind keine Koinzidenz, sondern ein Beweis:** Kiesel läuft praktisch in der **Bahnebene des Systems** (1,5–3,5° Neigung, wie die Planeten) – und weil Grünhafens Achse um 22,5° gekippt ist, steht seine Bahn *automatisch* 22,5° gegen den Äquator. Ein Mond aus einer planetaren Scheibe liefe dagegen exakt im Äquator. Er kam also aus der Ebene des Systems, nicht aus einer Scheibe um den Planeten.
- Wie es geht: Aus dem **Gürtel** (2 075–2 187 km) käme ein Brocken mit rund 400 m/s, Grünhafen läuft 841 m/s – **etwa 440 m/s relativ**, bei nur 168 m/s Fluchtgeschwindigkeit in Kiesels Abstand (28,1 km): Der Gürtel-Einfang ist unmöglich. Kiesel kommt aus einer **co-orbitalen Bahn** (fast gleiche Geschwindigkeit wie Grünhafen), rückwärts eingefangen, und zwar auf ungefähr seiner heutigen Bahn – die Gezeitendrift hält am synchronen Radius an, er kann also nicht von dort gekommen sein. Schwer ist die **Fast-Kreisbahn** – ein Körper, der in 28 km hereinkommt, stürzt meist ab. In 3 Mrd Jahren passiert das Glück einmal. Kiesel ist also ein **Besucher** – und er fällt weiter (rund 4 cm/a, [13.14](weltenbau-archiv-2.md#alter)); Eis, poröser Stein und ein Alter unter ~10⁵ Jahren bleiben.

**4. Der Sternenvorbeiflug: als *Frühgeschichte*, nicht als Mond-Ursprung.** In diesem Mini-System (Bahnen 204–5 990 km, Geschwindigkeiten 237–1 284 m/s) richtet ein naher Vorbeiflug **verheerend** viel an: die Planeten hätten ihre niedrigen Neigungen (1,5–3,5°) nicht behalten. Ein Vorbeiflug, der einen Mond einfängt, rührt das ganze System um. Als **frühe** Geschichte ist er aber wertvoll: Er könnte die Kleinheit und die Trümmer erklären (die Wolke wurde von außen gestört, der äußere Teil ging verloren, der Gürtel ist, was übrig blieb). Das bleibt **offen** (Frage 45) und braucht Spuren statt Behauptung.

**5. Was der Spieler davon findet** (Lockrufe, keine Erzählung): die **Ejekta-Schicht** (~13 m) im Gestein mit fremder Isotopensignatur; **Kiesels fremde Zusammensetzung** im Spektrometer; die **4 cm/a**, mit Laser gemessen; und die **leere Vergangenheit** – keine alten Gezeitenaufzeichnungen im Gestein, keine Mondlegenden in der tiefsten Schicht. Der Mond ist neuer als die Fossilien.

**Offen:** Frage 45 (Gürtel-Fragment oder Vorbeiflug?), Frage 46 (wie alt ist die Ejekta-Schicht, und war es der einzige Einschlag?).

<a id="geologie"></a>
### 13.15 Geologie: Woher die Wärme kommt – und wie sie sich äußert

> **Neu seit 10. Dezember 2026 (Frage 59):** Die Wärme kommt aus **~1 500 ppm Uran** (thoriumarme Wolke, Systemalter 3 Mrd Jahre). Dasselbe Uran zerfällt zum stabilen Radon (ASR) und macht die Luft – Luftmenge, Wärmefluss und Alter hängen an einer Zahl (Anhang O.12). Die „40–65-fache Erdkruste“ unten ist damit durch eine Zahl für den ganzen Körper ersetzt; die Leitungsrechnung (Kern, Kruste, Magma) bleibt nach Anhang O.0 Punkt 4 zu prüfen.

Wunsch des Spielers (8. Dezember 2026), mit einer scharfen Frage: Die Luft braucht über 4,6 Mrd Jahre **stetigen** Vulkanismus (13.14: rund 50 Luftmassen). *(Seit Frage 59: Das System ist 3 Mrd Jahre alt, und die Luft ist ein Vorrat aus dem Uranzerfall, kein Fluss aus Vulkanen – sie braucht keine 50 Luftmassen Nachschub, nur eine kalte Exobase. Die Wärme braucht es weiter: für den flüssigen Kern und die Vulkane.)* Woher kommt die Energie – **ohne Kiesel**, der die meiste Zeit nicht da war?

**Die Bilanz.**

| Quelle | Was sie liefert | Reicht sie? |
|---|---|---|
| Bildungswärme | 1,4 W/m² nach 100 000 a, **0,44 nach 1 Mio**, nach 10 Mio Jahren praktisch null (nur wenn der Körper heiß entstand – die Gravitation allein gibt ~40 K, die Anfangshitze braucht kurzlebige Isotope wie ²⁶Al) | nein: nach ~1 Mio Jahren weg (R²/κ = 1,3 Mio a) |
| Gezeiten (Kiesel) | ~5 kW, praktisch **0** – und die meiste Zeit gab es keinen Mond | nein |
| **Gezeiten (Sonne)** | **~0,23 W/m²** (1,2·10⁸ W, 2,7× Erde), dauerhaft: die Sonnengezeit bremst die Rückwärtsdrehung, die Gezeit der schweren Luft treibt sie zurück – ein Gleichgewicht wie bei der Venus (Weltannahme, [13.25](weltenbau-archiv-2.md#modellgrenze)) | **ja, teilweise** – eine Quelle, die nicht versiegt |
| **Radioaktivität** | bei Erd-Krustenkonzentration nur 0,012 W/m² – **aber skalierbar**; seit Frage 59: **~1 500 ppm U, thoriumarm → 0,74 W/m²** | **ja** – und dasselbe Uran macht die Luft |

**Also ist die Radioaktivität nicht der Nachbrenner, sondern der Motor** (Korrektur zu [13.8](weltenbau-archiv-2.md#schwerluft)). Für eine Welt mit flüssigem Kern und Vulkanen braucht es **0,7–1,0 W/m²**. *Bis Frage 59* kam das aus der Sonnengezeit (~0,23) und 40–65-mal der Konzentration der Erdkruste (U ~110–170 ppm, Th ~400–600 ppm). **Seit Frage 59** liefert das Uran allein **0,74 W/m²** (~1 500 ppm im ganzen Körper, kaum Thorium). **Offen:** Bleibt die Sonnengezeit mit ~0,23 W/m² dazu, sind es ~1,0 W/m² – dann gilt die letzte Zeile der Tabelle (Magmaozean ab 3 km). Ob sie bleibt, hängt an der thermischen Flut der Luft, und Radon ist im Infraroten durchsichtig ([13.7](weltenbau-archiv-2.md#klima)). **Gerechnet am 10. Dezember 2026:** Im Gleichgewicht wären es nur ~0,03 W/m², und das Gleichgewicht selbst scheitert an der Meeresflut (Frage 61). Die 0,74 W/m² aus dem Uran tragen allein.

| Wärmestrom | Zentrum | was daraus folgt |
|---|---|---|
| 0,5 W/m² (23×) | 1 346 K | nur der Kern schmilzt, Silikat bleibt fest – knapp zu kalt |
| **0,72 W/m² (41×)** | **1 812 K** | **Eisen schmilzt genau** – der Kern ist flüssig, wie [13.8](weltenbau-archiv-2.md#schwerluft) es braucht |
| 1,0 W/m² (64×) | 2 405 K | Silikat schmilzt bis 3 km Tiefe: ein Magmaozean unter dünner Haut |

Die Dosis dabei war mit 40–65× Kruste **10–30 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260 – dort leben Menschen). **Seit Frage 59 neu zu rechnen:** Das Uran ist ~10-mal so konzentriert, aber die Kette endet beim stabilen Radon – die starken Gammastrahler (Pb-214, Bi-214) gibt es nicht, und Thorium fehlt fast. Die Dosis hängt damit vor allem daran, wie viel Uran in der Kruste sitzt und wie viel tiefer. Eine **Hochstrahlungswelt** bleibt es wahrscheinlich. Insgesamt setzt der Planet 360–510 MW um; über 4,6 Mrd Jahre (heute: 3) ist das **5·10²⁵ J**, neun Millionen Kelvin mal seine Wärmekapazität – die Wärme ist reichlich da, sie muss nur heraus.

**Der Aufbau: ein Pizzaofen.** Wärme fließt hier **leitend** (bei 6 km Größe konvektiert nichts Ordentliches: die Rayleigh-Zahl bleibt klein). Der Temperaturverlauf ist deshalb fast eine Gerade vom Kern zur Oberfläche: bei 0,72–1,0 W/m² liegt die Silikat-Schmelze bei **1,5–3 km Tiefe**, darüber eine feste Haut, darunter ein **Magmaozean**, in der Mitte ein **flüssiger Eisenkern**. Die Haut ist dünn – darum ist der Vulkanismus *überall* möglich, wo sie reißt, und das Radon aus dem Inneren gast seit Milliarden Jahren aus.

**Wie sich das äußert (die zweite Frage).**

- **Keine Plattentektonik.** Bei 6 km Radius gibt es keine Subduktion, keine Faltung, keine Plattengrenzen. Vulkane liegen **nicht** an Grenzen, sondern an **Rissen** – und Risse entstehen, wenn die Haut beim Abkühlen schrumpft.
- **Schrumpfung statt Gebirgsbildung:** 1 700 K Abkühlung ergeben **1,7 % kleineren Radius = 108 m**. Das klingt wenig, ist aber eine globale Spannung: **Runzelrücken** von einigen zehn Metern (wie Merkurs Lobate Scarps) und Risse, durch die Magma aufsteigt.
- **Die „Ketten“ im Gelände sind Vulkanreihen und Runzelrücken.** Wo ein Riss die Haut öffnet, sitzen die Vulkane in einer Linie (wie die isländische Riftzone) – das erklärt, warum die Berge im Gelände als Ketten erscheinen und nicht als einzelne Kegel; die höchsten Gipfel (bis 620 m) sind **Schildvulkane und Lavaplateaus**, keine gefalteten Berge.
- **Becken sind dünne Kruste.** Wo die Haut dünn ist, sackt sie isostatisch ab – dort liegen die **Meere** (42 % Wasser, [13.4](weltenbau-archiv-2.md#leben)); die Inseln sind die dickeren Stellen.
- **Heiße Quellen, Geysire, Solfataren.** Wasser trifft die Hitze: Hydrothermalquellen am Meeresboden (der beste Ort für den Ursprung des Lebens), Geysire an Land, **Solfataren mit Schwefel** und überall **Radon, das aus dem Gestein ausgast** – das ist die Quelle der Luft ([13.13](weltenbau-archiv-2.md#luftchemie)). Auch **Frostkern** hat darunter einen Ozean mit Quellen (13.4), obwohl seine Oberfläche Eis ist.
- **Ruhig, nicht feurig.** Die Sonnengezeit heizt stetig (~0,23 W/m²), aber ohne die Wucht von Io: die Aktivität ist *stetig und bescheiden* – genug für die Luft, zu wenig für ein Schlaraffenland aus Lava. Das passt zum Bild einer stillen Welt.
- **Die Ejekta-Schicht von 13.16** (~13 m) ist auf den Hochländern längst erodiert; in den Becken liegt sie als **Markerschicht** – dort findet man sie.

**Offen:** Wie schnell erodiert es (Regen, Wind, steile Hänge)? Wie alt ist die Oberfläche (die Haut ist dünn, also jung – aber die Inseln tragen Wälder)? Ist die Haut eine Platte oder viele Schollen? Und: reicht 40–65× Kruste für die Dosis, oder braucht es eine Abschirmung durch die Atmosphäre (die schwere Luft hilft: 1 bar sind 10 200 kg/m², also ~10 m Wasser oder ~4 m Gestein, wie auf der Erde)?

<a id="planetengeologie"></a>
### 13.17 Geologie der anderen Körper

Wunsch des Spielers (8. Dezember 2026), nach [13.15](weltenbau-archiv-2.md#geologie). **Klarstellung 10. Dezember 2026:** 0,72 W/m² bleibt die **Weltkonstante** für alle Körper – sie ist der Wert, bei dem Eisen im Kern schmilzt, und das braucht die ganze Welt (ein Magnetfeld überall). Die Gezeitenwärme der Sonne (~0,23 W/m²) kommt bei Grünhafen *dazu*, sie ersetzt nichts. Damit sind die Kerntemperaturen der anderen Körper nicht zu senken – die frühere Sorge war unbegründet. Dieselbe Rechnung für jeden Körper: Dichte aus g und R (mit der 1000-fachen Konstante), Abkühlzeit R²/κ, Wärmestrom 0,72 W/m² (wie auf Grünhafen), Zentrumstemperatur und was daraus folgt. **Monde tragen nirgends** – es gab fast immer keinen; die **Sonnengezeit** heizt aber Grünhafen (~0,23 W/m², [13.15](weltenbau-archiv-2.md#geologie)) und vor allem Glutstein.

| Körper | R | g | Dichte | Oberfläche | Zentrum | was daraus folgt |
|---|---|---|---|---|---|---|
| Grünhafen | 6 350 m | 9,81 | 5 526 | 288 K | 1 812 K | Haut 1,5–3 km über Magmaozean, Vulkanismus ([13.15](weltenbau-archiv-2.md#geologie)) |
| **Glutstein** | 2 687 m | 7,0 | **9 320** | **500 K** | 1 145 K (ohne Gezeiten) | silicatisch fest, aber die Sonnengezeit (~41 m) walkt ihn: Gezeitenwärme, Lava lokal; **eisenreich** (Kern eines größeren Körpers) |
| **Dünenkamm** | 4 885 m | 6,0 | 4 394 | 200 K | 1 372 K | knapp unter der Schmelze: wenig Vulkanismus; trocken |
| **Frostkern** | 4 152 m | 4,0 | 3 446 | 150 K | 1 146 K | **Eisschale ~376 m über einem Ozean** (k·ΔT/q), Geysire = die Schornsteine |
| **Ringfels** | 7 386 m | 5,0 | 2 422 | 110 K | 1 880 K | außen tot und verkratert, innen warm: ein kleiner Kern kann teilweise flüssig sein; Ringe = Trümmer eines zerbrochenen Mondes |
| **Dämmer** | 1 710 m | 1,4 | 2 929 | 90 K | 500 K | Methanseen oben, **Wasser-Ozean darunter** (wie Titan) |
| **Kiesel** | 1 343 m | 0,7 | 1 864 | 288 K | ~310 K | porös, **steinig** (Trümmerhaufen), alt und verkratert: ein Gürtelstück ([13.16](weltenbau-archiv-2.md#systemgeschichte)) |
| **Wanderer** | 733 m | 0,1 | **488** | ~200 K (Eis kühlt; Gleichgewicht 180–390 K) | ~200 K | ein fluffiger Komet (echte Kometen: 300–600) |

**Glutstein: der eisenreiche Ofen.** 9,3 t/m³ – dichter als jeder normale Stein, also ein **Kern**: der Überrest eines größeren, differenzierten Körpers, dessen Mantel verloren ging. Aus der Radioaktivität allein läge sein Zentrum bei 1 145 K, unter der Silikatschmelze; dazu kommt die Sonnengezeit (~41 m Hub – er dreht in 14,6 min gegen ein 16,6-min-Jahr), die ihn walkt: Lava tritt dort aus, wo Risse sie holen (Vulkanreihen wie auf Grünhafen, aber seltener), und die Luft (**Exosphäre**, 13.12) ist sein Ausgasen, das sofort wieder leckt.
- **Die „Lavaseen“ sind kein Silikat – sie sind Metall, und dann passt 800 K genau** (Idee des Spielers, 8. Dezember 2026): Zinn schmilzt bei **505 K**, Wismut 545, Blei 600, Zink 693 – alle bei 800 K **flüssig**. Auf einem eisenreichen Körper (9,3 t/m³) ist das die natürliche Folge: unten ein Eisenkern, darüber eine **Metallschmelze**, und darauf schwimmen **Schollen aus Silikatschlacke** wie Schlacke auf flüssigem Eisen. Kein Temperaturwechsel, keine Datenänderung: die 800 K stimmen, die Meere sind flüssig, das Gestein ist fest, und die Exosphäre ist ein **Metalldampf** (Zink hat bei 800 K rund 10⁻³ bar Dampfdruck) plus Schwefel. Wer dort landet, sinkt in flüssiges Metall statt zu verbrennen – die Hitze allein (527 °C) macht es trotzdem zu keinem Ort für einen Spaziergang. **Frage 48 ist damit beantwortet: weder A noch B, sondern C.** *Nachtrag 9. Dezember 2026:* Die Metallseen sind die **Vergangenheit** – für 800 K brauchte Glutstein eine dicke Treibhausluft, die ausleckte; heute sind es 500 K und **flüssiger Schwefel** ([13.19](weltenbau-archiv-2.md#langzeit)).

**Dünenkamm: eine ausgetrocknete Welt.** Dichte 4,4 t/m³ (Stein), Zentrum 1 372 K (knapp unter der Schmelze) – also *wenig* Vulkanismus, keine Luft, kein Wasser. Damit ist der Sand ein Rätsel: **Ohne Wasser und bei dünner Luft (Faktor 0,20) kann Verwitterung heute kaum Sand machen.** Die Erklärung: Dünenkamm war **einmal nass**. Die Dünen sind die Betten **toter Flüsse**, die Rinnen und Schotterfächer sind erhalten, der Sand ist alt. Ein Ort, an dem man die Vergangenheit liest – ein Lockruf ohne ein einziges Instrument.

**Frostkern: 376 Meter Eis über einem Ozean.** Die Radioaktivität (0,72 W/m²) treibt durch die Eisschale (k = 2,2 W/mK) einen Wärmestrom, der bei 150 K Oberfläche und 273 K Wasser genau **376 m** Eis trägt. Der Ozean ist global und flüssig, die **Geysire** aus 13.4 sind seine Schornsteine. Ohne Luft gibt es keine Winderosion – **aber die Geysire erodieren** (Hinweis des Spielers, wie Enceladus): Der zurückfallende Eisstaub legt die Oberfläche neu aus. Rechnung: Wenn nur **5 %** des Wärmestroms als Dampf entweicht (0,036 W/m², 2,8 MJ/kg), sind das 0,4 kg/m²/a – **0,4 m je 1 000 Jahre, 400 m je Million Jahre**. Die Oberfläche wird also **alle paar Millionen Jahre neu gepudert**, in der Umgebung der Schornsteine viel schneller: **keine alten Krater, eine junge, helle Oberfläche** – und früher, als es mehr sprühte, noch mehr davon. Genau das Gegenteil von „uralt“, und der Widerspruch löst sich: die Erosion ist *vertikal*, nicht seitwärts.

**Ringfels: ein Planet mit Trümmergürtel.** Dichte 2,4 t/m³ (Gestein mit Eis), keine Luft, verkraterte Hochländer, innen noch warm (~1 880 K im Zentrum). Seine Ringe sind die **Trümmer eines zerbrochenen Mondes** – derselbe Schicksalstyp, der Kiesel bevorsteht ([13.14](weltenbau-archiv-2.md#alter)): Was hier schon passiert ist, passiert auf Grünhafen in einigen Millionen Jahren. Die Schäfermonde halten die Ränder, der Lückenmond die Teilung.

**Dämmer: Titan mit zwei Meeren.** 90 K an der Oberfläche, Methanseen oben (flüssig bei 90 K ✓), darunter bei 500 K im Kern **flüssiges Wasser** – die Geysir-Hülle ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)) kommt aus dem Wasser-Ozean, nicht aus dem Methan. Zwei Flüssigkeiten, zwei Kreisläufe, ein kleiner Mond.

**Kiesel und Wanderer: die Kleinen erzählen die Geschichte.** Kiesel mit 1 864 kg/m³ ist porös und **steinig** (ein Trümmerhaufen) – kein Kind Grünhafens, sondern ein **eingefangenes Gürtelstück** ([13.16](weltenbau-archiv-2.md#systemgeschichte)), alt und verkratert, weil er nie eine Luft hatte, die ihn glättet. **Und darum hat er keinen Schweif** (Frage des Spielers): Wäre er eisig, wäre das Eis bei Grünhafens Sonnenabstand nicht zu halten – es sublimiert so viel, wie das Sonnenlicht verdampfen kann, rund **4 400 kg/m²/a** (~5 m Eis im Jahr), ein Kilometer Eis wäre in **~200 Jahren** weg (und hätte vorher einen Kometenschweif gemacht). Kiesel ist **heute Stein** (das Eis ist weg – wie und wann, steht in [13.18](weltenbau-archiv-2.md#frostgrenze)), der Wanderer ist **Eis**: das ist der ganze Unterschied zwischen einem Gürtelstück und einem Kometen. Der Wanderer mit **488 kg/m³** ist ein echter Komet: fluffiger als Kork, ein Haufen Eis und Staub, der beim Sonnenvorbeiflug einen Schweif bekommt.

**Der äußere Gasriese (geplant, Frage 7).** Er kommt hinter Ringfels – und die Physik grenzt ein, *was* für einer es sein kann. Ein **Wasserstoff**riese ist hier unmöglich: λ = R·g·m/(kT) mit m = 2 u, g = 10 m/s², R = 30 km und 120 K ergibt **0,6** – die Hülle wäre in Tagen fort. Es braucht also ein **schwereres Gas** und einen **großen Körper**: Bei R = 100 km, g = 28 m/s² und 150 K hält ein Gas von **~9 u** (Methan, Deuterium) mit H = 5 km und **λ = 20** sicher. Das ist ein **Mini-Neptun**: 200 km Durchmesser, eine sichtbar dicke Hülle (H/R = 5 %, also ein weicher Rand wie bei Jupiter), **zonale Bänder** ([13.12](weltenbau-archiv-2.md#luftschichten)) – aber aus Methan, nicht aus Wasserstoff. Er wäre der große Bruder des Systems: 16-mal größer als Grünhafen, 2,9-mal so schwer am Boden, und der einzige Körper, dessen Hülle man schon von weitem *fliegen sieht*. **Nachtrag 9. Dezember 2026: so geht es nicht.** m = g·R²/G = **4,2·10¹⁸ kg** – 83-mal die alte und 83 % der neuen Sonne. Der Plan hatte λ geprüft, aber nie die Masse. Mit der ×100 ist der äußere Planet ein **Wasserplanet** (2× Grünhafen, 11,9 km, 50 % Wasser) – kein Mini-Neptun, sondern ein Ozean unter schwerer Luft; die Zahlen stehen in [13.23](weltenbau-archiv-2.md#stand).

**Was das System als Ganzes sagt:** Überall ist die Wärme dieselbe Quelle (Radioaktivität), und alles skaliert mit der Größe. Grünhafen ist aktiv, Glutstein von der Sonnengezeit gewalkt, Dünenkamm fast tot, Ringfels außen tot (innen warm); die Eiskörper haben Ozeane statt Vulkane, und die Kleinen sind unverändert seit Milliarden Jahren. Draußen, hinter Ringfels, steht der einzige **Wasserplanet** – keine Gashülle (die gibt es hier nicht), sondern ein Ozean unter einer dichten Luft, der seine Wärme der Atmosphäre verdankt, nicht der Sonne. **Kein Körper verdankt seine Wärme einem Mond** – das ist die stille Konsequenz aus Kiesels später Ankunft.

<a id="frostgrenze"></a>
### 13.18 Frostgrenze, Oberflächentemperaturen und Kiesel als Eiskörper

Fragen des Spielers (8. Dezember 2026): Wo liegt die Frostgrenze des Systems – und behält Kiesel einen eisigen Kern?

**Die Frostgrenze folgt aus der Sonne, und die ist durch Grünhafen verankert.** Bei 476 100 m Bahn und 288 K (Albedo 0,3) gilt T = 288·√(476 100/d):

- **Eis kondensiert in der Scheibe** bei etwa 170 K → **1 366 km**.
- **Eis bleibt an einer Oberfläche** über Milliarden Jahre nur unter etwa 200 K → **987 km**.

**Der Gürtel liegt bei 2 075–2 187 km**: dort sind es **134–138 K**, also **weit jenseits beider Grenzen**: Der Gürtel ist **eisig**, wie der Kuipergürtel. Damit ist Kiesels Geschichte klar: Er kam als **Eiskörper** herein, bei Grünhafen (Gleichgewicht 288 K) sublimierte sein Eis sofort – bei 288 K hat Eis einen Dampfdruck von 1,7 kPa; was tatsächlich verdampft, begrenzt das Sonnenlicht: rund **4 400 kg je m² und Jahr**, ~5 m Eis im Jahr –, und er **trug nach dem Ankommen einen Schweif**, für Jahrhunderte. Heute ist er **trocken bis in den Kern**: Die Sublimationsfront wandert Meter im Jahr, ein Kilometer Eis ist in ~200 Jahren weg – lange vor heute. Was bleibt, ist der **poröse Stein** (1 864 kg/m³) – die Hohlräume sind die Nester des verlorenen Eises. Ein eisiger Kern kann sich nicht halten, weil Kiesel selbst keine Wärmequelle hat und die Sonne ihn auf 288 K treibt.

**Und dabei fällt ein Datenfehler auf: drei Oberflächentemperaturen passen nicht zu ihren Bahnen.** Interne Wärme kann eine Oberfläche nicht wärmen (0,72 W/m² machen 0,04 K), also bestimmt allein die Sonne:

| Körper | Bahn | T aus der Sonne | Daten heute | Urteil |
|---|---|---|---|---|
| Grünhafen | 476 km | 288 K | 288 K | ✓ Anker |
| Glutstein | 204 km | **440 K** | **800 K** | ✗ 360 K zu warm |
| Dünenkamm | 998 km | **199 K** | **300 K** | ✗ 100 K zu warm |
| Frostkern | 1 678 km | 153 K | 150 K | ✓ |
| Ringfels | 3 401 km | **108 K** | 200 K (Prosa) | ✗ 90 K zu warm |
| Dämmer | (Ringfels) | 108 K | 90 K | ✓ |

*Die Spalte „Prosa“ ist der Stand vom 9. Dezember 2026 – die Daten sind inzwischen nachgezogen: Glutstein 500 K (0.6.54), Ringfels 110 K (0.6.59, Weltblatt [3](plan-archiv.md#zahlen)).*
| Gürtel | 2 075–2 187 km | 134–138 K | – | eisig ✓ |

**Was das heißt:** Glutstein kann **nicht 800 K** haben – für 800 K müsste er auf 62 km Bahn (die Sonne hat 24,4 km Radius) oder eine Venus-artige Treibhauslufthaben, die er als leckende Exosphäre nicht halten kann. Das trifft die Metallschmelzen aus [13.17](weltenbau-archiv-2.md#planetengeologie): Bei **440–500 K** sind Zinn (505 K) und Wismut (545 K) fest. Aber es gibt eine bessere Lösung, und sie ist *einfacher*: **Schwefel schmilzt bei 388 K und siedet bei 718 K** – bei 450–500 K ist er **flüssig**. Glutsteins Meere sind also **flüssiger Schwefel** (wie die Schwefelseen in irdischen Vulkankratern), die Kruste ist Silikat, und der Name kommt von Farbe und Hitze (227 °C am Boden), nicht von sichtbarem Glühen (das beginnt erst bei 798 K).

**Entschieden (Frage 49, 9. Dezember 2026):** Die drei Datenwerte sind an die Bahnen gezogen – **Glutstein 500 K** (Schwefelseen, Schall 153 m/s, H 2 677 m, λ 1,0), **Dünenkamm 200 K** (kalte Wüste wie der Mars, Schall 97 m/s, H 1 248 m, λ 3,9 – es hält seine dünne Luft knapp), Ringfels 110 K (nur Prosa). Umgesetzt in 0.6.54. **Glutstein hatte früher Metallseen** – wie das zusammengeht, steht in [13.19](weltenbau-archiv-2.md#langzeit).

<a id="langzeit"></a>
### 13.19 Langzeitstabilität: von der Entstehung bis heute (und weiter)

Korrektur des Spielers (9. Dezember 2026): Stabilität ist nicht nur die Zukunft. Nach dem Formen der Planeten ist die Zukunft die Zeit, in der sie sich bis zur Gegenwart entwickeln – 4,6 Mrd Jahre. Die Frage lautet also: **Was haben diese Jahre aus dem System gemacht, und was werden die nächsten tun?** Und die Antwort steht in der Gegenwart: Jede heutige Eigenschaft ist ein Beweis über die Vergangenheit.

**1. Die Bahnen sind eng – und die Gegenwart beweist, dass sie ruhig waren.** Im alten System (bis 0.6.58: Sonne 5,0·10¹⁶ kg, GM 3,36·10⁹) waren die Planeten schwer gegen ihren Stern (Grünhafen wog 12 % der Sonne), die Hill-Abstände knapp:

| Paar | Abstand | Hill-Radien (mutual) | Verhältnis |
|---|---|---|---|
| Glutstein–Grünhafen | 58,6 km | 25,9 km | **2,3** |
| Grünhafen–Dünenkamm | 112,4 km | 59,9 km | **1,9** |
| Dünenkamm–Frostkern | 146 km | 79,5 km | **1,8** |

Die Faustregel für Milliarden Jahre ist Δ ≳ 3,5 mutual Hill-Radien (TRAPPIST-1 liegt bei 3–6); das alte System lag mit **1,8–2,3** darunter. Heute (Sonne ×100, Bahnen ×4,642, [13.23](weltenbau-archiv-2.md#stand)) liegen die vier inneren Paare bei **8,5–10,5**, Ringfels–Wasserplanet bei 5,4; der eigentliche Hebel war das Massenverhältnis (R7, [13.22](weltenbau-archiv-2.md#stabilitaet)). Dazu sind die Bahnen beinahe kreisrund (e ≈ 0) und die Neigungen liegen unter 3,5°. **Die Gegenwart ist der Beweis:** Wäre das System je gestört worden, stünden die Bahnen heute exzentrisch. Also waren die 4,6 Mrd Jahre **ruhig** – die Scheibe hat die Exzentrizität früh gedämpft, und danach kam nichts mehr. Dieselbe Ruhe liest man am Gürtel: 112 km breit bei 2 075–2 187 km (5 % der Bahn) – ein gestörter Gürtel wäre dick.

**2. Was die Gegenwart über die Vergangenheit sagt** (das ist der Kern dieser Frage):

- **Glutsteins gefrorene Metallseen** (Frage 49, entschieden): Heute 500 K und Schwefelseen, aber für flüssiges Zinn (505 K), Wismut (545 K) und Blei (600 K) brauchte es **800 K und mehr**. Die Sonne gibt bei 204 km Bahn nur 440 K – also hatte Glutstein damals eine **dicke Treibhausluft** (SO₂, ein Vulkanplanet wie die Venus). Über ~10⁹ Jahre ist sie **ausgeleckt** (λ = 1,0 heißt: Haltezeit 10⁸–10⁹ Jahre), das Treibhaus brach zusammen, die Temperatur fiel auf 500 K, und die Metallseen **erstarrten**. Die Geologie bewahrt die Reihenfolge: dunkle Metall-Ebenen (erstarrt) unter gelben Schwefelseen (heute). Das ist die Geschichte, die man im Gestein liest – nicht in der Zukunft.
- **Kiesel**: Er läuft **rückwärts** (seit 0.6.40) – und das ist nicht beliebig, sondern **notwendig**: Vorwärts laufende Monde sind nur bis etwa 0,5 Hill-Radien stabil, rückwärts laufende bis ~0,85 (wie Jupiters rückläufige Monde). Kiesel sitzt bei **0,81 r_H** – nur rückwärts kann er dort sein. Er liegt noch **außerhalb der Roche-Grenze** (28,1 km gegen 22,3 km), aber innerhalb des synchronen Radius (31,9 km): **Sein Ende steht schon in der Gegenwart** – er sinkt um rund 4 cm im Jahr, erreicht die Roche-Grenze in ~6·10⁴ Jahren (bei k₂/Q 10⁻⁵; steifer 6·10⁵–6·10⁶) und wird zum Ring ([13.14](weltenbau-archiv-2.md#alter)).
- **Ringfels' Ringe sind jung**: Staub zerfällt in ~10⁷ Jahren, die Ringe brauchen einen Nachschub – ein Zerfall vor kurzem, passend zur späten Akkretion aus [13.16](weltenbau-archiv-2.md#systemgeschichte). Dämmer (Staubmond) lebt von demselben Nachschub.
- **Die Luft ist alt** (seit Frage 59; vorher stand hier „jung, 50 Luftmassen in 4,6 Mrd Jahren“): Das Radon ist ein Vorrat aus 3 Mrd Jahren Uranzerfall und hält bei kalter Exobase ([13.12](weltenbau-archiv-2.md#luftschichten)). Nur der Sauerstoff ist jung (~5 000 Jahre) – wer ihn misst, misst die laufende Photosynthese.
- **Der Gürtel ist eisig** ([13.18](weltenbau-archiv-2.md#frostgrenze)): Er ist seit der Entstehung außerhalb der Frostgrenze geblieben – die Bahnen sind nicht gewandert.

**3. Der Befund, der nicht passt: die Sonne kann nicht 4,6 Mrd Jahre brennen** (und auch nicht die seit Frage 59 entschiedenen 3 Mrd: 6,0·10³² J, dieselbe Lücke). (Zahlen korrigiert am 9. Dezember 2026 – in der ersten Fassung stand hier 0,72 W/m², das ist Grünhafens **innere** Wärme, nicht die Sonne.) Die Sonne gibt bei Grünhafen **2 229 W/m²** (1,64× Erde, aus 288 K bei Albedo 0,3), also 6,35·10¹⁵ W. Über 4,6 Mrd Jahre sind das **9,2·10³² J**. Ein Körper von 5,04·10¹⁸ kg hat als Gravitationsenergie aber nur 4,2·10²⁵ J – das reicht **208 Jahre**. Es fehlt der Faktor 2·10⁷, und keine irdische Quelle hilft (Rechnung in [13.20](weltenbau-archiv-2.md#sonneantrieb)). **Die Sonne ist damit die dritte Anomalie des Systems** (neben G = 1000× real und Grünhafens Rückwärtsdrehung) – oder das System ist jung, was allem anderen widerspricht.

**Vorschlag (Frage 50):** Die Sonne als **erklärte Anomalie** führen (die Weltgesetze sind nicht die unseren – das ist die Prämisse des Spiels) und ihr einen Namen geben; das Alter des Systems kommt dann aus den Steinen (Radioaktivität, [13.15](weltenbau-archiv-2.md#geologie)) und dem eisigen Gürtel, nicht aus der Sonne. Alternative: die Sonne ohne Fusion als **kaltes Restlicht** deuten – dann müsste sie über die Zeit dunkler werden, und die Frostgrenze wanderte nach innen (Grünhafens Luft würde ausfrieren) – das wäre eine Geschichte für die ferne Zukunft, nicht für die Gegenwart.

**4. Die nächsten Milliarden Jahre (kurz):** Kiesel sinkt in ~6·10⁴ Jahren unter die Roche-Grenze → ein Ring um Grünhafen für ~10⁷ Jahre. Die Ringe von Ringfels erneuern sich, solange Brocken nachkommen. Der Gürtel bleibt ruhig, solange nichts ihn stört – und das System hat keine Riesenplaneten, die wandern könnten. Der Wanderer verliert bei jedem Vorbeiflug Eis (13.17) und ist in einigen Tausend Umläufen aufgebraucht. Die Sonne bleibt, was sie ist: eine Anomalie, die freundlich genug ist, Leben zu erlauben.

<a id="sonneantrieb"></a>
### 13.20 Was die Sonne antreibt – und warum keine irdische Antwort reicht

Frage des Spielers (9. Dezember 2026), nachdem [13.19](weltenbau-archiv-2.md#langzeit) den Energiebedarf ausgerechnet hatte. Er hatte recht: **die Sonne als Anomalie ist keine Verlegenheit, sondern die einzige Antwort, die die Zahlen zulassen.** Erst die Zahlen sauber (in 13.19 standen falsche):

- **Sonnenkonstante bei Grünhafen: 2 229 W/m²** (aus 288 K bei Albedo 0,3: S = 4σT⁴/(1−A)) – 1,64× die Erde.
- **Leuchtkraft: 6,35·10¹⁵ W** (S · 4πd², d = 476 100 m) – mit der ×100-Sonne seit 0.6.59.
- **In 4,6 Mrd Jahren: 9,2·10³² J** (in 3 Mrd: 6,0·10³² J).

Vier Antriebe, vier Zahlen (mit der ×100-Sonne).

| Antrieb | Vorrat im Körper | reicht für | Urteil |
|---|---|---|---|
| **Bildungswärme** (0,6·GM²/R) | 4,2·10²⁵ J | **208 Jahre** | ✗ Faktor 2·10⁷ zu wenig |
| **Metallischer Wasserstoff** (4,8·10⁷ J/kg) | 2,4·10²⁶ J | **1 207 Jahre** | ✗ Faktor 4·10⁶ |
| **Radioaktivität** (U/Th-Kette, 2,1·10¹³ J/kg) | bräuchte 4,4·10¹⁹ kg | – | ✗ **9 Sonnenmassen Uran** |
| **Kernfusion** (Wasserstoff, 6,4·10¹⁴ J/kg bei echtem c) | bräuchte 1,4·10¹⁸ kg | – | ✗ **0,29 Sonnenmassen** – die *Menge* reichte, aber es zündet nicht (Coulomb-Barriere, unten), und der Körper ist 3·10⁷-mal zu leicht für einen Stern; bei c = 300 km/s gibt der Massendefekt nur 6,3·10⁸ J/kg, ~3·10⁵ Sonnenmassen |

Die ×100-Sonne hat die Lücke **stark verkleinert** (vorher fehlten 41 Sonnenmassen Uran, jetzt 9) – geschlossen hat sie sie nicht: von jedem Antrieb außer der Fusion bräuchte es mehr, als der Körper selbst wiegt – und die Fusion scheitert nicht an der Menge, sondern an der Zündung.

**Warum „die schwache Kraft stärker" nicht hilft.** Die Fusion scheitert nicht an der schwachen Kraft, sondern an der **Coulomb-Barriere**: im Innern herrschen bei 2 000 K kT = 0,17 eV, die Barriere liegt bei ~0,4 MeV – der Faktor 10⁶. Die schwache Kraft ist nur der *zweite* Schritt (p+p → Deuterium); der erste ist die elektrische Abstoßung. Wer die aufhebt, hebt die Chemie und damit alles andere auf.

**Warum die Anomalie eine Aussage ist und kein Notausgang.** In diesem Universum ist G 1000× real – also ist die **Mindestmasse für Fusion 1000× kleiner**: ein Stern braucht hier 1,6·10²⁶ kg (Radius 33 700 km bei 1 000 kg/m³), keine 1,6·10²⁹. Die Sonne hat 5,04·10¹⁸ kg: **sie ist 3·10⁷-fach zu leicht für einen Stern** und 4·10³-fach zu leicht für einen Braunen Zwerg (13.21). Sie ist ein **Glutkörper** – ein Körper von 24,4 km und 82 600 kg/m³, der 6,35·10¹⁵ W abstrahlt.

**Und die Physik sagt, wie dieser Glutkörper aussehen muss.** Wäre die ganze 24,4-km-Kugel ein Schwarzkörper-Strahler, wäre ihre Oberfläche **1 966 K** – orangerot, sichtbares Licht nur etwa 0,7 %, am Boden 15 W/m²: eine Dämmerungswelt, in der Photosynthese kaum trägt. Für *helles* Licht muss die leuchtende Fläche **heiß und dünn** sein: 6,35·10¹⁵ W bei 5 000 K verlangen einen Schwarzkörper von 3,78 km Radius – oder, wie der Spieler vorschlägt, **eine optisch dünne Schale**: strahlt eine Schale von 24,4 km Radius bei 5 000 K nur **2,4 %** eines Schwarzkörpers, kommt genau die Leuchtkraft heraus. Die Gravitation hielte einen durchgehend heißen Körper aus (Bindungsenergie 8,3·10⁶ J/kg, Wärmeenergie bei 2 000 K nur 1–2·10⁶ J/kg) – die Schale bleibt wegen des Linienspektrums und des hellen Lichts, nicht wegen der Stabilität.

**Entschieden (Frage 51, 9. Dezember 2026 – Idee des Spielers): der Körper ist ~20 km, darüber liegt die leuchtende Schale bei 20–24,4 km.** Sie *ist* die Photosphäre: optisch dünn, 5 000 K, 2,4 % Emissionsgrad – und darum erscheint die Sonne im Spiel mit 24,4 km genau richtig. Der Körper darunter ist innen kühler (seine Haut sieht ~1 650 K, weil die Schale auch nach innen strahlt), die Schale liefert das Licht. Zwei Folgen: Das Licht ist **kein Schwarzkörperspektrum, sondern ein Linienspektrum** des verdampften Gesteins (Fe, Si, O) – die Farben dieser Welt sind *andere* als unsere, und Pflanzen müssten auf *diese* Linien geeicht sein ([13.4](weltenbau-archiv-2.md#leben)). Und die 24,4 km sind keine Zeichnung, sondern ein physikalisches Maß.

**E = mc² – und was ein schwarzes Loch leisten könnte (Idee des Spielers).** *Stand 10. Dezember 2026: Frage 55 ist entschieden, c ist das echte ([13.1](weltenbau-archiv-2.md#licht)). Die Rechnung mit c = 300 km/s steht unten nur noch als Begründung, warum.*

Mit dem echten c ist die Ruheenergie der Sonne **4,5·10³⁵ J**. 3 Mrd Jahre Licht (6,0·10³² J) sind **0,13 %** davon (über 4,6 Mrd Jahre wären es 0,20 %). Ein Akkretionsherd (5,7 % Wirkungsgrad) müsste 1,2·10¹⁷ kg schlucken – 2,3 % der Sonne, rund 1,2 kg/s. Hawking-Strahlung bräuchte ein Loch von 2,4·10⁵ kg, das in ~13 Tagen verdampft – scheidet aus.

*Überholt – so sah es mit c = 300 km/s aus:* Ruheenergie 4,5·10²⁹ J, Bedarf rund 2 000-fach größer:

| Weg | mit c = 300 km/s | Urteil |
|---|---|---|
| **Vernichtung** (100 %) | 1,0·10²² kg = **2 030 Sonnenmassen** | ✗ (die Sonne hat 1) |
| **Schwarzes Loch, Akkretion** (5,7 %) | 1,8·10²³ kg = **36 000 Sonnenmassen**, 1 234 t/s | ✗ |
| **Hawking-Strahlung** | für 6,4·10¹⁵ W bräuchte es **0,24 g** – die leben ~10⁻⁹ s | ✗ (c⁶ im Zähler) |
| **viele kleine Löcher** | sie verschmelzen, gleiche Rechnung | ✗ |

*(Überholt, Begründung für Frage 55:)* Bei irdischem c war die Sonne „nur" ein Regelungsproblem (0,2 % der Masse reicht; offen ist, was die Umsetzung regelt). Bei c = 300 km/s ist die Sonne **energetisch unmöglich aus sich selbst**: Ihre ganze Masse-Energie deckt nur ein Zweitausendstel dessen, was sie seit 4,6 Mrd Jahren ausgibt. Ein schwarzes Loch, das die fehlende Energie liefern sollte, müsste 36 000 Sonnenmassen verschlingen – sein Schwarzschild-Radius (~270 km) wäre größer als Glutsteins Bahn.

*(Mit c = 300 km/s hätte die Energie von außen kommen müssen. Mit dem echten c ist das hinfällig.)*

**Was das heißt (Frage 54, seit Frage 55 entschieden):** Die Energie ist erklärt – 0,13 % der Masse-Energie in 3 Mrd Jahren, und ein Akkretionsherd könnte sie tatsächlich liefern. Offen ist nicht der *Brennstoff*, sondern die **Regelung**: Etwas hält die Sonne 3 Mrd Jahre *gleichmäßig* am Brennen. *Das* ist die Anomalie – nicht ihr Vorrat.

<a id="weltall"></a>
### 13.21 Die kosmische Geschichte und das weitere Universum (neu, 9. Dezember 2026)

Wunsch des Spielers im selben Zug: nicht nur *dieses* System bauen, sondern sagen, **wo es steht**. Mit G = 1000× real sind die Himmelskörper *anders* als bei uns – und das ist der Schlüssel zu einer ganzen Klasse von Körpern.

**Die Leiter der Körper** (Dichte 1 000 kg/m³ für Wasserstoff, Zentrumsdruck P = ⅔πGρ²R²):

| Körper | Bedingung | Radius | Masse |
|---|---|---|---|
| Gasriese | kein metallischer Wasserstoff im Innern | < 1 690 km | < 2,0·10²² kg |
| **Brauner Zwerg** | **metallischer Wasserstoff** (400 GPa im Zentrum) | **1 690 – 33 700 km** | 2,0·10²² – 1,6·10²⁶ kg |
| Stern | Fusion (0,08 M☉ / 1000) | > 33 700 km | > 1,6·10²⁶ kg |
| **Glutkörper** (unsere Sonne) | keins von beiden | 24,4 km | 5,04·10¹⁸ kg |

**Die Idee des Spielers trägt – für das Universum, nicht für die Sonne.** Ein Brauner Zwerg ist genau das: ein **Klumpen mit einem Ozean aus metallischem Wasserstoff**. Geformt wird er nicht durch Druck von außen, sondern durch **die eigene Schwerkraft**: Eine Wasserstoffwolke zieht sich zusammen, bis das Zentrum 400 GPa erreicht – in diesem Universum schon bei **1 690 km** Radius (2,0·10²² kg), weil G 1000× größer ist. Danach ist der Ozean druckgetragen und stabil; der Körper ist ein Gasriese oder Brauner Zwerg. Er **ist metastabil** – entschieden am 9. Dezember 2026 (Frage 52): Der Ozean bleibt metallisch, auch wenn der Druck fällt. Real ist das unbewiesen (Silvera 2016), hier ist es ein **Weltgesetz**. Folge: Ein Brauner Zwerg **speichert** 4,8·10⁷ J/kg, und ein zerrissener gibt sie als **Blitz** frei. Und metallischer Wasserstoff ist damit nicht nur ein Zustand, sondern ein **Vorrat** – für die Raumfahrt eine der größten Energiedichten dieser Welt.

**Und darum hat dieses System keinen Gasriesen:** ein 1 690-km-Körper wäre **größer als die Sonne** (24,4 km). Die ganze Anlage ist eine *kleine*: Planeten von 3–12 km um einen Glutkörper von 24,4 km.

**Die Geschichte des Systems in fünf Schritten** (die Gegenwart ist der Beweis, [13.19](weltenbau-archiv-2.md#langzeit)):

1. **Die Wolke** war **uranreich und thoriumarm**, ein r-Prozess-Erbe (etwa aus einer nahen Neutronensternverschmelzung) – daher die Luft aus stabilem Radon ([13.13](weltenbau-archiv-2.md#luftchemie)) und die Wärme des Planeten (~1 500 ppm U, 0,74 W/m², [13.15](weltenbau-archiv-2.md#geologie)). Warum so wenig Thorium mitkam, bleibt ein Rätsel der Welt. *(Bis 10. Dezember 2026: AGB-angereichert und fluorreich.)*
2. **Die Scheibe** formte innen Glutstein, Grünhafen, Dünenkamm und Frostkern, draußen den Gürtel; die Frostgrenze lag bei 1 366 km ([13.18](weltenbau-archiv-2.md#frostgrenze)), also ist der Gürtel eisig.
3. **Der Theia-Einschlag** kippte die Achse auf 22,5° und drehte Grünhafen rückwärts ([13.16](weltenbau-archiv-2.md#systemgeschichte)).
4. **Der Mond kam später** (< ~10⁵ Jahre, rückwärts, aus einer co-orbitalen Bahn, [13.14](weltenbau-archiv-2.md#alter)); **Ringfels' Ringe** sind jung.
5. **Der Wanderer** ist ein Komet von außen – und **die Sonne ist der Ausreißer**: kein Stern, sondern ein Glutkörper. Die eigentliche Geschichte des Systems ist die eines **gescheiterten Sterns**, um den sich Planeten gebildet haben.

**Was draußen ist (entschieden, Frage 53 – vorläufig).** Der nächste Stern liegt bei **9,5·10¹¹ m** – rund 2·10⁶ Grünhafen-Bahnen oder 1,6·10⁵ Wasserplaneten-Bahnen ([13.29](weltenbau-archiv-2.md#nachbarschaft)) –, Licht braucht **53 Minuten** (echtes c, Frage 55). Mit 250 m/s wären es **120 Jahre**; interstellar wird das Spiel also erst mit einem Sternenantrieb (Fahrplan 6). Ein sonnenähnlicher Stern dort hat **+4,2 mag**, und nur etwa 12 Sterne sind heller als +6: ein **spärlicher Himmel** aus wenigen schwachen Punkten, ohne Milchstraße. Das ist ausdrücklich **vorläufig und leicht änderbar**: Die Zahl sagt sonst fast nichts aus, aber sie hält das System an einem Ort im Universum fest.

<a id="stabilitaet"></a>
### 13.22 Stabilität: die Regeln, die Prüfung – und das Massenverhältnis

**Der Befund am alten System.** Die Sonne hatte 5,03·10¹⁶ kg – **Grünhafen war 11,8 % davon**, die Sonne nur das 8,5-Fache ihres größten Planeten. Das ist kein Planetensystem, sondern ein **binäres System mit Anhang**; die Abstände lagen bei 1,84–2,35 mutual Hill-Radien:

| Paar | Abstand | Hill (mutual) | Verhältnis | Periode |
|---|---|---|---|---|
| Glutstein–Grünhafen | 58,6 km | 25,9 km | 2,26 | 3,56 : 1 |
| Grünhafen–Dünenkamm | 112,3 km | 59,8 km | 1,88 | 3,03 : 1 |
| Dünenkamm–Frostkern | 146,6 km | 79,6 km | 1,84 | 2,18 : 1 |
| Frostkern–Ringfels | 370,5 km | 157,5 km | 2,35 | 2,88 : 1 |

**Die sieben Regeln** – sechs aus der Literatur, die siebte aus der Prüfung:

- **R1 Hill-Abstand:** Milliarden Jahre brauchen **Δ ≳ 3,5 mutual Hill-Radien** (Gladman 1993); die dichtesten bekannten Systeme stehen bei 5–10.
- **R2 Umläufe:** 4,6 Mrd Jahre sind **4,1·10¹³ Umläufe** (die entschiedenen 3 Mrd: 2,7·10¹³) – 8 900-mal mehr als die Erde, und chaotische Diffusion wird um genau diesen Faktor verstärkt.
- **R3 Resonanzen:** *exakte* kleine Verhältnisse schützen, die **Nähe** dazu pumpt Exzentrizität (Kirkwood-Lücken). Regel: mindestens 5 % neben jeder kleinen Zahl.
- **R4 Monde:** vorwärts bis **0,5 r_H**, rückwärts bis **0,85**.
- **R5 Bahnkreuzer** können nicht alt sein – der Wanderer kreuzt Grünhafen und Dünenkamm, also ist er ein Neuzugang.
- **R6 Exzentrizität als Zeuge:** e ≈ 0 und i ≤ 3,5° heißen, dass die Geschichte ruhig war.
- **R7 Massenverhältnis: m/M ≲ 2,4·10⁻³.** Der Befund, den die ersten sechs Regeln nicht sehen konnten.

**Die Prüfung** (`src/orbit/nbody.ts`: Leapfrog mit fester Schrittweite, echte Massen, alle Paare, gemessen über 10 Umläufe des äußersten Planeten). Der Hill-Abstand rettet **nichts** – selbst die Lehrbuchgrenze zerfällt, weil die Hill-Regel m ≪ M voraussetzt:

| Konfiguration | höchste Exzentrizität | |
|---|---|---|
| alt (Δ 1,84–2,35) | 0,92 · 0,71 · **269** · 0,97 · 3,66 | zerfällt in Stunden |
| Abstände 2,5 | 21 · 1,01 · **1 687** · 0,83 · 2,69 | zerfällt |
| Abstände 3,5 | 0,13 · 0,08 · 0,72 · 1,61 · **33** | zerfällt auch |
| alte Bahnen, Massen ×0,02 | 0,005 · 0,002 · 0,006 · 0,011 · 0,020 | **ruhig** |
| Sonne ×50, Bahnen ×3,68 | 0,003 · 0,002 · 0,008 · 0,008 · 0,019 | **stabil** |

> **Nicht der Abstand ist der Hebel, sondern das Massenverhältnis** (R7). Und weil die Bahnen mit M^⅓ wachsen, kostet die Lösung **keine Sekunde Spielzeit**: Sonne ×100, Bahnen ×4,642, Umlaufzeiten unverändert. Geprüft mit sechs Planeten über 10⁴ Umläufe (max e 0,031) und als Phasen-Ensemble (0,029–0,035) – Einzelheiten in [13.23](weltenbau-archiv-2.md#stand).

**Was daraus für die Körper folgt.** Kiesel passt (R4: 0,806 r_H, nur rückwärts, neu, fallend – [13.14](weltenbau-archiv-2.md#alter)); der Wanderer bleibt ein Neuzugang (R5); **Dämmer muss rückwärts laufen** ([13.24](weltenbau-archiv-2.md#aussenguertel)); und die Kleinplaneten des Außengürtels überleben *innen* nur in Resonanzen, weil die Hill-Skala so eng ist.

**Die Energie hängt nicht an der Stabilität** (Frage 54). Der Bedarf ist *spezifisch*: 1,83·10¹⁴ J/kg (über 4,6 Mrd a; 1,2·10¹⁴ über 3 Mrd a) = 2,2-mal Uranspaltung. Ein schwererer Stern hilft kaum – die Leuchtkraft muss als a² mitwachsen, das Verhältnis steigt nur mit M^⅓. **Der Schuldige war c:** mit 3·10⁸ m/s sind es **0,13 %** der Sonnenmasse in 3 Mrd a (0,20 % in 4,6), mit 300 km/s wären es 203 200 % gewesen. Seit Frage 55 gilt das echte c. Alle Zahlen in [13.20](weltenbau-archiv-2.md#sonneantrieb). **Offen: Frage 56 (was die 0,13 % umsetzt), bewusst.**

<a id="stand"></a>
### 13.23 Das neue Kopernikus-System (Stand 10. Dezember 2026)

**Die Skalierung – gebaut in 0.6.59.** Eine Ursache, fünf Folgen:

| Was | Wert | Warum |
|---|---|---|
| **Sonne ×100** | 5,03·10¹⁸ kg | R7: mit 12 % Sonnenmasse war Grünhafen kein Planet, sondern ein „binäres System mit Anhang" ([13.22](weltenbau-archiv-2.md#stabilitaet)). Die Verdopplung von ×50 auf ×100 **bezahlt genau den doppelt so schweren Wasserplaneten** – sein m/M bleibt 0,0024 |
| **Bahnen ×4,642** | Grünhafen 476 km … Ringfels 3 398 km | 100^⅓: die **Umlaufzeiten bleiben exakt** (59-Minuten-Jahr, 20-Minuten-Tag) |
| **Leuchtkraft ×21,5** | L = 6,35·10¹⁵ W | Sonst fiele die Einstrahlung um 4,642² = 21,5, und Grünhafen läge bei 134 K. Die Sonnenkonstante bleibt 2 229 W/m² |
| **Sonnenradius ×2** | 24,4 km | „mehr Luft nach oben": Planet/Sonne fällt von 0,52 auf 0,26, die Scheibe misst 5,9° |
| **Ringfels ×1,59** | 4,09·10¹⁵ kg, Radius ×1,26 bei gleicher Schwere (5 m/s²) – die Masse wächst damit ×1,26² = ×1,59, die Dichte fällt auf 2 422 kg/m³ | R7 erlaubt mit der ×100 **1,2·10¹⁶ kg** (m/M ≲ 2,4·10⁻³), doppelt so viel wie mit der ×50; der größere Hill-Radius (220 km) gibt Dämmer und den Ringen Platz |

**Zwei Korrekturen**, beide aus dem Durchrechnen der Zusatzwünsche entstanden und beide auch für die ×50 gültig:

- **Die Leuchtkraft skaliert mit dem Quadrat des Bahnfaktors, nicht mit ihm selbst.** Hier stand „×3,684 leuchtkräftiger, T sinkt auf 4 600 K"; damit läge Grünhafen bei **207 K** – schon die eigene Zeile „sonst 150 K" verlangt ×13,57. Richtig: **L ∝ Bahnfaktor²** (×50: 4,0·10¹⁵ W, ×100: 6,35·10¹⁵ W).
- **Der Stern bleibt 5 000 K.** Die leuchtende Schale ist optisch dünn, ihre Temperatur ist frei; die Leuchtkraft kommt aus dem **Emissionsgrad** (2,4 % bei 24 km), nicht aus der Temperatur. Das Linienspektrum (Fe, Si, O – die grüne Pflanzenfarbe aus [13.4](weltenbau-archiv-2.md#lebenoekologie)) bleibt damit unangetastet.

**Was daraus folgt.**

- **Die Temperaturen bleiben** (der Sinn der Skalierung): 288 / 440 / 199 / 153 / 108 K, Wasserplanet 81 K.
- **Die Abstände wachsen auf 8,5–10,5 mutual Hill-Radien** (×50: 6,6–8,3; heute 1,8–2,3). Die ×100 hilft doppelt: die Bahnen wachsen ×1,26, die gegenseitigen Hill-Radien aber nicht.
- **Die Einflussbereiche (SOI) schrumpfen um 26 %** und liegen dann *innerhalb* des Hill-Radius – fürs Spiel die konservativere Wahl. SOI und Hill-Radius sind ohnehin fast dasselbe (Verhältnis 0,8–0,96, nur der Wanderer 0,5): Grünhafen 32,1/34,8 km, Ringfels 197/220, Kiesel 2,8/2,9. Folge für den Bau: **Glutsteins Luft endet jetzt bei 2,9 km** statt 5,4 (der Check verbietet Luft über den Einflussbereich, und der ist nur noch 6,0 km groß) – bei 1 Pa spürt das niemand.
- **Kiesel bleibt fast:** Der Hill-Radius ist unverändert (34,8 km; Kiesel steht bei 0,806 r_H), aber die **Einflussbereiche** schrumpfen um 26 % – und der Prüfcheck will den Mond innerhalb des Planetenbereichs. Er kreist deshalb bei **28,1 km** (11 500 statt 12 000 Groß), ein Jahr von 24,8 min statt 26,4; a ×4,642 und (m/M)^⅓ ×0,215 heben sich für den Hill-Radius auf. Auch an seiner *Stabilität* ändert keine Schraube etwas: Drehung unter 24,8 min ließe ihn steigen, und weil er schon nahe am Rand (0,85 r_H = 29,6 km) sitzt, wäre er in ~17 500 Jahren gestrippt; näher heran fällt er nur schneller. Eine dauerhaft stabile Bahn bräuchte Drehung < 12 min (Tag 10 min) und 17 km Abstand – eine andere Welt.
- **Die Bahngeschwindigkeiten** ×4,642 (181 → 840 m/s).
- **Der Preis:** bei 24,4 km Radius ist die Sonne **82 500 kg/m³** dicht (Innendruck ~0,6 TPa) – ein entarteter Rest, kein Gestein. Wer 6 600 kg/m³ will, nimmt **R = 56 km**; das ist die einzige offene Stellschraube.

**Die Stabilität** ([13.22](weltenbau-archiv-2.md#stabilitaet)). Der Hebel ist das **Massenverhältnis** (R7), nicht der Abstand. Die n-Körper-Prüfung zeigt es hart: das alte System zerfällt in **zehn Umläufen** (e bis 269), das ×50-System bleibt über **10⁶ Umläufe** ruhig (e schwingt 0,0004–0,025, keine Bahnkreuzung, Energie 10⁻⁶). Das sind 2 160 Jahre Simulationszeit – kein Beweis, aber der **Trend fehlt**, und mehr gibt diese Methode nicht her. Die ×100 wurde mit sechs Planeten über 10⁴ Umläufe geprüft (max e 0,031, unten).

**Kiesel** ([13.14](weltenbau-archiv-2.md#alter), [13.16](weltenbau-archiv-2.md#systemgeschichte)). Er bleibt, wo er ist; nur seine Herkunft muss neu erzählt werden. Mit der ×100 laufen Gürtel und Grünhafen ~400 und 841 m/s – die Relativgeschwindigkeit ist **~440 m/s**, mehr als doppelt so viel wie die Fluchtgeschwindigkeit von 168 m/s an Kiesels Bahn: **ein Gürtelstück ist nicht mehr einzufangen.** Ein Auswurf scheidet ebenfalls aus – er käme aus der Äquatorebene (22,5° gegen die Ekliptik, Kiesel läuft *in* der Ekliptik) und liefe vorwärts. Es bleibt ein **co-orbitaler Körper** (Hufeisenbahn, fast gleiche Geschwindigkeit), eisig, bei einer langsamen engen Begegnung rückwärts eingefangen.

**Der äußere Wasserplanet** ([13.17](weltenbau-archiv-2.md#planetengeologie), [13.18](weltenbau-archiv-2.md#frostgrenze)). Der „Mini-Neptun" dieses Universums ist keine Gashülle, sondern **Wasser**:

| | 2 × Grünhafen, 50 % Gestein / 50 % Wasser |
|---|---|
| Masse / Radius | 1,185·10¹⁶ kg / **11,87 km** (Kern 6,35 km) |
| Dichte / Schwere | 1 694 kg/m³ / **5,62 m/s²** |
| Ozean | **5,5 km tief**, ~380 bar am Grund |
| λ (137 K) | Luft **13,0** (Grünhafen 5,8), CO₂ 2,6, N₂ 1,6, H₂O 1,1, NH₃ 1,0 |

Ein Gas-*Mantel* bleibt unmöglich (λ ≥ 20 verlangt m/R ≥ 1,7·10¹², bei dieser Masse also höchstens 7 km Radius – kaum mehr als der Felskern), und eine *reine* Wasserwelt wäre luftleer – ohne Gestein kein Vulkanismus, also keine Gasquelle. Der Felskern unter dem Ozean ist deshalb keine Konzession, sondern die Bedingung.

> **Offen seit 10. Dezember 2026 (Frage 59):** Die Rechnung unten stützt Salzlaufs Meer auf eine 3-bar-Luft aus **Perfluorkohlenstoff**, der im Infraroten stark absorbiert. Mit ASR als Luft des Universums trägt das nicht: Radon ist im Infraroten durchsichtig und **gefriert bei 202 K**. Bei T_eff 81 K läge es als Eis am Boden. Was Salzlauf stattdessen warm hält (CO₂/H₂-Treibhaus, Wärme von innen, eine andere Bahn) oder ob es ein Eisplanet wird, ist zu entscheiden. Die Uranzeile unten (0,1 % U) passt dagegen gut zu ASR.

**Das Klima macht die Luft, nicht die Wärme.** Bei 5,99 Mio km ist T_eff **81 K** – ein Eisplanet, wenn nichts dazukommt. Mit einer dicken Luft gilt T_s = T_eff·(1+τ)^¼:

| Oberfläche | 173 K | 200 K | 273 K |
|---|---|---|---|
| nötiges τ | 20 | 36 | 127 |

Venus erreicht mit 92 bar CO₂ τ ≈ 100; Perfluorkohlenstoffe absorbieren im Infraroten um Größenordnungen stärker, **τ = 127 ist bei 0,3–1 bar erreichbar**. Ein echter Wasserplanet mit **flüssigem Ozean bei 250–273 K** ist also möglich – *die Atmosphäre leistet, was die Sonne nicht liefert.* (Hier stand „42–49 K, selbst ein Venus-Treibhaus käme nur auf 135–156 K"; das war mit der alten Leuchtkraft gerechnet und ist mit der korrigierten überholt.)

**Die Luft: 3 bar.** Der Vorschlag des Spielers passt – aber er erzwingt drei Dinge:

| | |
|---|---|
| Luftsäule | 53 400 kg/m² = 9,45·10¹³ kg = **0,80 % der Planetenmasse** |
| Skalenhöhe | **1,94 km** bei 275 K (16 % von R); oben (100 K) 0,70 km |
| Wolkenoberkante (0,5 bar) | **3,5 km über dem Ozean = 1,29 R** – das Meer ist unsichtbar |
| Roche-Grenze / synchron | **3,0 R** (35,5 km) / 38,4 km bei 28-min-Drehung |

**Die Zusammensetzung ist erzwungen, nicht gewählt.** Bei v_esc = 365 m/s bleibt nur das Schwere: λ = **6,7** für C₃F₈ auf 15 km, aber nur **1,6 für CO₂** und 1,0 für N₂ – die leichten Gase blasen ab. Die Luft war damit **fluorkohlenstoff-dominiert wie damals die Grünhafens** (mittlere Masse ~210 u; seit Frage 59 offen, siehe oben), mit CO₂ und N₂ als Spuren, die nachgeliefert werden müssen.

**Und darum ist die ganze Luft das Treibhaus.** Bei 81 K T_eff ergibt der Venus-Faktor (737/232 = 3,18) **258 K**, ein etwas stärkeres Profil **275 K**: kein Spurengas-Knopf, die 3 bar selbst halten den Ozean flüssig. **Die Welt hat ihr Meer, weil ihre Luft dick ist – nicht weil sie nah an der Sonne steht.**

**Und sie verliert sie trotzdem.** Energiebegrenzt (F_EUV 10⁻⁴–10⁻³ W/m²) sind das 0,45–4,5 kg/s, über 4,6 Mrd Jahre **690–6 900 Atmosphären** – die Luft ist nur **10⁶–10⁷ Jahre alt** und wird laufend nachgeliefert. Zum dritten Mal dasselbe Muster ([Sauerstoff](weltenbau-archiv-2.md#lebenoekologie), Sonnenenergie, jetzt die Luft eines ganzen Planeten): **ein Strom, kein Vorrat.** Und weil das Schwere bleibt, wird sie mit der Zeit schwerer – die Hülle von heute ist der Rest einer dickeren.

**Ringe.** Die Roche-Grenze liegt bei **3,0 R** (35,5 km), weit draußen, weil der Planet mit 1 694 kg/m³ leicht ist. Die Ringe stehen bei **3,6–6,2 R** (42,7–73,6 km), mit einer Lücke bei 5,2–5,45 R (61,7–64,7 km, an Perles 2:1-Resonanz), 30 m dick, 15° gegen die Bahn geneigt; sie liegen außerhalb des synchronen Radius (38,4 km) und wandern langsam nach außen. Umläufe 33–74 min.

**Drei Monde** (frei gewählt, alle drei mit Einflussbereich größer als ihr eigener Radius):

| Mond | Bahn | Radius | Umlauf | Charakter |
|---|---|---|---|---|
| **Perle** | 3,3 R (39 km) | 150 m | 29 min | innen am Ringrand, fast über einem Punkt stehend – die „schwebende Perle" |
| **Muschel** | 7,0 R (83 km) | 200 m | 89 min | außen am Ringrand, der Hirt, mit Rillen wie eine Schale |
| **Schaum** | 12 R (142 km) | 260 m | 3,3 h | ein eingefangener Eiskörper, der einzige unregelmäßige |

**Radioaktivität: als Antrieb unmöglich, als Charakter richtig.** Für einen Ozean bei 173 K bräuchte der Kern 51 W/m², bei 273 K 315 W/m² – das wären **7,6 % bzw. 47 % der Planetenmasse in Uran** (U/Th liefert 10⁻⁴ W/kg). Was geht: **0,1 % Uran = 0,67 W/m² = 7,7× Erdwärmefluss** (10⁵-fach irdische Konzentration) – ein geologisch wilder Körper, dessen Vulkanismus die Luft nachliefert. Und weil ²³⁵U vor 4,6 Mrd Jahren zu ~25 % angereichert war, war der Kern in seiner Jugend ein **natürlicher Reaktor** (Oklo) – passend zum actinidenreichen Reservoir, aus dem auch das Fluor der Luft stammt ([13.13](weltenbau-archiv-2.md#luft)).

**Ammoniak entweicht – und wird zu Stickstoff.** Mit 17 u ist es so leicht wie Wasser (18 u): λ = 1,0 bei 137 K, 1,5 bei 90 K. Geschützt wird es allein von der Kältefalle, und die muss **kälter als ~90 K** sein:

| Kältefalle | 130 K | 110 K | 90 K |
|---|---|---|---|
| Verlust | 21 t/m²/a | 0,12 t/m²/a | 7·10⁻⁵ t/m²/a |

Auf einem 273-K-Ozean liegt die Falle bei ~130 K – **Ammoniak ist dort in 10⁵–10⁶ Jahren fort**, photolysiert zu N₂ + H₂. Auf einem *kalten* Körper (≤ 120 K, wie Dämmer) bleibt es. Zwei Folgen: als Frostschutz auf dem Wasserplan ist Ammoniak nur **Spurengas mit Nachschub** – oder man akzeptiert eine **N₂-Luft** (wie Titan und Erde sie haben); und **Ammoniak ist die Transportform des Stickstoffs**, der in diesem Universum Gestein ist ([13.4](weltenbau-archiv-2.md#lebenoekologie)). Die Rechnung ist hart: ein Ozean mit 20 % NH₃ (gefriert bei 200 K) bräuchte **8 % der Planetenmasse in Stickstoff**, 10⁵-mal die irdische Häufigkeit. **Der Frostschutz ist billiger als der Stickstoff.**

**Die Stabilität mit sechs Planeten** (n-Körper, je 3 000 Umläufe, Wasserplanet 2× Grünhafen):

| Abstand | Δ/R_H | Periodenverhältnis | max e | |
|---|---|---|---|---|
| 4,60 Mio km | 2,9 | 1,58 | 0,098 | grenzwertig |
| 4,90 | 3,5 | 1,73 | 0,053 | ok |
| 5,10 | 3,9 | 1,84 | 0,069 | ok |
| 5,32 | 4,3 | **1,96** | 0,200 | **Bahnkreuzung – die 2:1-Resonanz** |
| 5,60 | 4,8 | 2,12 | 0,092 | ok |
| **5,99** | **5,4** | 2,34 | **0,037** | **Empfehlung** |
| 6,40 | 6,0 | 2,59 | 0,028 | ok |

Zwei Regeln für den Neuen: **Δ ≥ 3,5 mutual Hill-Radien** und **Periodenverhältnis ≥ 5 % weg von jeder kleinen Zahl** (R3 aus [13.22](weltenbau-archiv-2.md#stabilitaet)) – bei 1,96 bricht es ein, bei 1,84 und 2,12 nicht. Das doppelte Gewicht kostet nur ~30 % mehr Anregung (0,037 statt 0,028 bei halber Masse). **Nicht eine Glücksstelle.** Sechs verschiedene Startsätze (Phasen und Neigungen verschoben, je 3 000 Umläufe): max e **0,033 / 0,034 / 0,035 / 0,032 / 0,035 / 0,029**, keine Bahnkreuzung, engste Annäherung 271–273 km, Energie 2·10⁻⁶. Das Ergebnis hängt **nicht** an der Startkonfiguration.

Der lange Lauf bei 5,99 Mio km (10⁴ Umläufe, 1,27·10⁸ Schritte) bestätigt es: max e **0,031**, keine Kreuzung, engste Annäherung 274 km, Bahnwanderung ≤ 2,1 %, Energie 4·10⁻⁷ – die Exzentrizitäten **schwingen**, ohne Trend.

**Offen.**
- **Frage 55 (c): entschieden am 10. Dezember 2026 – echtes c.** Mit 300 km/s wäre die Energie der Sonne kategorisch unmöglich gewesen (203 200 % der Masse); mit 3·10⁸ ist es ein Wirkungsgrad von 0,13 % in 3 Mrd a, der Wind thermisch, α normal.
- **Frage 56:** Was setzt die 0,20 % um? **Bewusst nicht ausmodelliert** ([13.25](weltenbau-archiv-2.md#modellgrenze): Enge 1, Reichweite 3 – die Zahl steht, der Mechanismus ist Kulisse).
- **Frage 58:** Der Wasserplanet steht bei **5,99 Mio km** (Δ 5,4 R_H, 44-Stunden-Jahr); offen ist, ob er einen **Mond** bekommt.
- **Für 0.6.59 fehlen:** Sonne ×100 (Masse, Radius 24,4 km, L 6,35·10¹⁵ W), Bahnen ×4,642, Ringfels ×1,59 (Radius ×1,26), Wasserplanet (1,185·10¹⁶ kg, `a` 5,99·10⁶ m, 3 bar, Ringe 3,6–6,2 R mit Lücke bei 5,2–5,45 R, Monde Perle / Muschel / Schaum), der äußere Gürtel – und **Dämmer auf i = π** (vorwärts wird sie ausgeworfen) – dazu die Randkorrekturen (Glutsteins `top`, Dämmers Bahn, der Gürtel), `check.test`, die Plan-Tabellen und ein neuer Schnappschuss.

<a id="aussenguertel"></a>
### 13.24 Der Außengürtel, die Oortsche Wolke – und der Abschluss des Systems (10. Dezember 2026)

**Warum ein Gürtel folgt.** Der Wasserplanet ist der letzte große Körper; draußen können nur Kleinkörper stehen, und ihre Bahnen ordnen sich nach *seinen* Resonanzen. Die Leiter (Bahn / × Wasserplanetenbahn / Jahr):

| Resonanz | Bahn | × Wasserplanetenbahn | Jahr |
|---|---|---|---|
| 3:2 | 7 849 km | 1,31 | 66,2 h |
| 5:3 | 8 420 | 1,41 | 73,6 |
| 7:4 | 8 699 | 1,45 | 77,3 |
| 2:1 | 9 509 | 1,59 | 88,3 |
| 5:2 | 11 034 | 1,84 | 110 |
| 3:1 | 12 460 | 2,08 | 132 |

**Die Verhältnisse sind die des Kuipergürtels** – zwangsläufig, es ist Geometrie: Pluto läuft bei 1,31 Neptunbahnen, der klassische Gürtel bei 1,30–1,60, die Twotinos bei 1,59.

**Aber die Hill-Skala ist enger.** m/M = 2,35·10⁻³ (Neptun: 5,1·10⁻⁵), also liegen die Resonanzen bei nur **2,9 mutual Hill-Radien** (Pluto–Neptun: ~10). Folge: der Gürtel ist **stark gemeißelt** – n-Körper-Prüfung mit sechs Planeten und Testkörpern (900 Umläufe, zwei Schrittweiten, konvergiert auf 10⁻⁷):

| Zone | Ergebnis |
|---|---|
| 7,0–7,5 Mio km (innerhalb der 3:2) | **ausgeworfen** (e bis 2 558) |
| 3:2 genau / +5 % | e 0,11 / **0,92** – grenzwertig bis chaotisch |
| 5:3 genau | **ruhig** (e 0,065) |
| 7:4 genau | **ausgeworfen** |
| 2:1 genau / +5 % | ruhig (e 0,09 / 0,06) |
| 5:2, 3:1 und die Zwischenräume | **ruhig** (e ≤ 0,06) |
| 8,5–12,5 Mio (900 Umläufe = 13,7 Jahre, beide Schrittweiten) | ruhig, e ≤ 0,18; Maximum bei der 2:1 |
| dieselben Bahnen über 3 000 Umläufe (45,5 Jahre) | **innen chaotisch bis ausgeworfen** (7,5–10 Mio), außen e 0,10–0,16 – *welche* Körper fliegen, hängt an der Schrittweise (siehe unten) |

> **Der Gürtel ist innen „heiß" und außen „kalt":** bis ~1,6 Wasserplanetenbahnen überlappen sich die Resonanzen, die Bahnen werden exzentrisch oder die Körper fliegen hinaus; jenseits der 2:1 (9,5 Mio km) ist alles ruhig.

**Die Kleinplaneten.** „Rund" ist keine harte Grenze. Für *kalten, festen* Fels liegt die Kartoffelgrenze in diesem Universum bei **8,9 km** (Erde: 282 km – G ist 1000-mal größer), für schwaches Eis bei 3,0 km; die eigenen Körper liegen darunter, weil sie warm sind (Glutstein, 2,7 km, ist geschmolzen; Grünhafen, 6,4 km, aktiv; Frostkern, 4,2 km, ist Eis). Die Gürtelkörper sind also **Kiesel-Klasse** – und damit dynamisch bedeutungslos (m/M ~ 10⁻⁶):

| Name | Bahn | Radius | Masse | Vorbild |
|---|---|---|---|---|
| **Krümel** | 2:1 (9 509 km) | 0,6 km | 9·10¹¹ kg (0,015 % Grünhafens) | der kleinste, ein Twotino |
| **Flocke** | klassisch, 11 500 km | 1,0 km, länglich (1,4 × 0,8), 4-h-Rotation | 3,8·10¹² kg (0,06 %) | Haumea |
| **Scherbe** | 3:2 (7 849 km), e 0,15 | 1,5 km | 1,4·10¹³ kg (0,24 %) | Pluto – der Plutino, mit einem eigenen kleinen Mond |
| **Scholle** | gestreut, 16 000 km | 2,0 km | 3,4·10¹³ kg (0,57 %) | Eris – der größte |

Maßstab: Kiesel wiegt 1,9·10¹³ kg, Glutstein 7,6·10¹⁴, Grünhafen 5,9·10¹⁵. Die vier sind also **Kiesel-groß** (0,6–2,0 km, Schwere 0,17–0,56 m/s², Fluchtgeschwindigkeit 14–47 m/s) – und sie liegen unter der Kartoffelgrenze für Eis (3,0 km): **sie sind nicht rund**, sondern unregelmäßige Kleinplaneten.

**Warum Scherbe trotzdem auf der 3:2 sitzt:** nicht wegen seiner Masse, sondern weil der Gürtel *innen* nur in Resonanzen überlebt (siehe oben).

**Die Oortsche Wolke – und wie man sie *nicht* simuliert.** Der nächste Stern steht bei **9,5·10¹¹ m** (≈ 2·10⁶ Grünhafen-Bahnen, ≈ 1,6·10⁵ Wasserplaneten-Bahnen, [13.29](weltenbau-archiv-2.md#nachbarschaft)). Der Hill-Radius der Sonne gegen einen gleich schweren Nachbarn ist 0,69 × der Abstand; die Wolke reicht damit bis ~0,3–0,7 des Sternabstands, und ihre äußersten Bahnen dauern **5·10⁴ bis 2·10⁵ Jahre** (bei uns Millionen Jahre – hier ist alles kleiner). Sie ist **nicht isoliert**: der nächste Stern ist weniger als 1,5 Hill-Radien entfernt.

- **Wie man sie simulieren würde:** nicht als N-Körper. ~10¹¹ Testteilchen, eine *gemittelte* galaktische Gezeitenstörung und zufällige Sternbegegnungen (Monte-Carlo, Levison–Duncan). Hier kommt die Nachbarschaft hinzu: die Wolke wird von den *Sternen* regiert, nicht von der Sonne.
- **Warum es nicht nötig ist:** dort ändert sich in einem Jahrhundert nichts, und für das Spiel ist sie Kulisse.

**Der Abschluss des Systems.** Damit ist Kopernikus im Großen fertig: Sonne, fünf Planeten, ein Wasserplanet mit Ringen und drei Monden, Kiesel und der Wanderer, der innere Gürtel, der äußere Gürtel mit vier Kleinplaneten und die Oortsche Wolke. Was bleibt, ist Prüfarbeit:

| Prüfung | Ergebnis |
|---|---|
| **System um Ringfels** | **Nachgerechnet (0.6.61/0.6.62):** Hüter 10,4 / Nuss 16,0 / Treiber 25,5 km – das sind **5,5 mutual Hill-Radien**, und sie halten über **10 000 Umläufe** (e ≤ 0,06). Vorher standen sie bei 3,0 und 3,6 (nicht 5,4/6,4 – das war ein Rechenfehler) und der n-Körper warf sie in **60 Umläufen** hinaus, auch mit verteilten Startphasen. **Dämmer** bei **120 km (0,55 r_H), rückwärts**: bei 0,67 r_H (146,5 km) trieb der n-Körper ihre Exzentrizität in 3 000 Umläufen auf **0,40** – gebunden, aber die Bahn wild; bei 0,55 bleibt sie über 10 000 Umläufe unter **0,20** (a pendelt 118–131 km). Vorwärts wird sie ausgeworfen (a → −1,3 km). Die Ringe wachsen mit (1,46–3,24 R) und bleiben innerhalb der Roche-Grenze (3,37 R). |
| **Monde des Wasserplaneten** | Perle, Muschel, Schaum halten (e ≤ 0,03 über 200 Umläufe des äußersten). |
| **Ringe** | 16 Testteilchen über 2 000 Umläufe (103 Erdtage) halten (e ≤ 0,028); die stärkste Anregung sitzt bei **5,3 R** – nahe der 2:1-Resonanz mit Perle (62,2 km = 5,24 R), also **die Stelle der Lücke**. Ein echter Ring braucht Stöße, Eigengravitation und Gasreibung – ein anderes Werkzeug. |
| **Ganzes System** | Der 10⁴-Lauf (13.23) und der Gürtellauf oben; mehr gibt diese Methode nicht her. |

**Wie weit die Simulation trägt.** 900 Umläufe sind 13,7 Jahre, 3 000 sind 45,5 – gegen 4,6 Mrd Jahre nichts. Und die *einzelnen* Schicksale sind nicht belastbar: bei dt = 25 s und dt = 11,1 s fliegen **verschiedene** Testkörper hinaus, und sobald einer einem Planeten nahe kommt, steigt der Energie-Irrtum auf 10⁻⁴–10⁻³. Belastbar ist die **Statistik**: innen heiß, außen kalt. Wer die Ejektionen selbst prüfen will, braucht einen adaptiven Schritt oder eine regulierte Integrationsmethode – und für die 4,6 Mrd Jahre ohnehin einen anderen Ansatz (secular/averaged).

<a id="modellgrenze"></a>
### 13.25 Was wir modellieren – und wo wir aufhören (10. Dezember 2026)

Die Modelle dieses Plans sind eine winzige Teilmenge dessen, was die Wissenschaft rechnet, diese wieder eine Teilmenge dessen, was mit beliebig viel Rechenzeit auszurechnen wäre, und selbst das nur ein Teil dessen, was eine „Theorie von Allem“ wüsste. Also wird **ausgewählt** – nach der [Regel der Enge](weltenbau-archiv-2.md#universum): *eng × weit* wird gerechnet, *locker und schmal* wird notiert und dann aufgehört.

| Thema | Enge | Reichweite | Entscheidung |
|---|---|---|---|
| **G = 1000×** (die Wurzel) | 5 | 5 | ausmodelliert ([13.8](weltenbau-archiv-2.md#schwerluft)) |
| **Größe Kopernikus** (12,7 km) | 5 | 5 | ausmodelliert ([3](plan-2026-12-26.md#massstab)) |
| **Schwere Luft** (λ erzwingt ≥ ~90 km Körper) | 5 | 5 | ausmodelliert ([13.10](weltenbau-archiv-2.md#schwerluftuniversum)) |
| **Stabilität** (zerfällt in 10 Umläufen) | 5 | 5 | ausmodelliert ([13.22](weltenbau-archiv-2.md#stabilitaet)) |
| **Tag 20 min / Jahr 59 min** | 5 | 4 | ausmodelliert – *neu: keine Jahreszeiten, siehe unten* |
| **Sonnenmenge** (0,20 % der Masse in 4,6 Mrd a, 0,13 % in 3 Mrd a) | 4 | 5 | ausmodelliert als **Zahl** ([13.23](weltenbau-archiv-2.md#stand)) |
| **Sonnenmechanismus** (welcher Prozess) | 1 | 3 | **bleibt offen** – bewusst (Frage 56) |
| **Temperaturen, Frostgrenze** | 4 | 4 | ausmodelliert ([13.18](weltenbau-archiv-2.md#frostgrenze)) |
| **Roche-Grenze, synchroner Radius** | 5 | 3 | ausmodelliert (Ringe, Kiesel, Perle) |
| **Luft des Wasserplaneten** (3 bar, λ ≥ 7) | 4 | 4 | ausmodelliert ([13.23](weltenbau-archiv-2.md#stand)) |
| **Alter seiner Luft** (10⁶–10⁷ a) | 4 | 3 | ausmodelliert als **Fluss** |
| **Gürtel: Resonanzen** | 4 | 3 | Modell ja, Einzelkörper nein ([13.24](weltenbau-archiv-2.md#aussenguertel)) |
| **Kiesels Herkunft** | 1 | 2 | **aufgehört** (co-orbital notiert) |
| **Ringe: Alter und Quelle** | 1 | 2 | **aufgehört** (jung, Nachschub) |
| **Entstehung der Monde** | 1 | 2 | **aufgehört** (eingefangen oder Trümmer) |
| **Oortsche Wolke** | 1 | 1 | Kulisse ([13.24](weltenbau-archiv-2.md#aussenguertel)) |
| **Biologie: welche Arten** | 1 | 3 | **aufgehört** – Regeln statt Arten ([13.4](weltenbau-archiv-2.md#lebenoekologie)) |
| **Generator: Wertebereiche** | 1 | 4 | **Entscheidung, kein Modell** |

**Die Linie, gezogen:** Wo eine Frage *viele gleich gute Antworten* hat (Enge 1) **und** die Antwort *nirgends sonst hinreicht* (Reichweite ≤ 2), notieren wir eine plausible Geschichte und rechnen nicht weiter. Wo sie weit reicht, aber locker ist, treffen wir eine Entscheidung und halten sie im Weltblatt fest – ohne sie zu begründen, denn begründen ließe sie sich auf zehn Arten.

**Und die Gegenprobe:** Eine *enge* Stelle darf man nicht dadurch entschärfen, dass man sie in eine *lockere* verwandelt. „Die Sonne hat genug Energie, aber wie, ist unklar“ ist keine Antwort auf „die Sonne hat 10 000-fach zu wenig“ – es ist ein Ausweichen. Was eng ist, bleibt eng, auch wenn es unbequem ist; genau dort hängt die Welt.

**Ein Fund, der dabei herausfiel: es gibt keine Jahreszeiten.** Der Tag ist 20 min, das Jahr 59 min – eine **Jahreszeit dauert also 15 Minuten**. Die 22,5° Achsneigung erzeugt deshalb keinen Jahreslauf, sondern einen *Tages*wandel: die Mittagshöhe der Sonne springt von Tag zu Tag um bis zu 39° (ein Tag ist ein Drittel des Jahres), und am Pol dauern „Polartag“ und „Polarnacht“ je ein halbes Jahr, knapp 30 Minuten. Drei Folgen: (1) es gibt keine Klimazonen-Jahreszeiten, nur eine Höhen- und Tageszonung – das erklärt die fehlenden Jahresringe aus [13.4](weltenbau-archiv-2.md#lebenoekologie) *und* macht sie zwingend; (2) Pflanzen können keine Tageslänge als Kalender nutzen (die Hellphase springt von Tag zu Tag mit der Deklination und wiederholt sich alle drei Tage), also gibt es keine Blüh-Photoperiode; (3) am Pol ist der Himmel ein 30-Minuten-Wechsel aus Tag und Nacht – ein Ort, an dem ein Beobachter die *Zeit* an der Sonne ablesen kann wie an einem Uhrwerk.

**Was nach dieser Regel als Nächstes dran ist: der Himmel.** Er ist die engste offene Stelle mit der größten Reichweite, die noch nicht gerechnet ist – und 0.6.59 hat ihn verändert: Mit der ×100-Sonne und den ×4,64-Bahnen steht die Sonne von Grünhafen nur noch **5,9°** breit am Himmel (vorher 13,6°, irdisch 0,5°), die Planeten sind zu **Scheiben statt Punkten** geworden, und der nächste Stern steht bei 9,5·10¹¹ m ([13.29](weltenbau-archiv-2.md#nachbarschaft)). Was man von jedem Körper aus sieht – Sonnengröße, Planetenscheiben, der Gürtel als Band, die wenigen schwachen Sterne – ist reine Geometrie, also *eng*, und es reicht in das ganze Spiel (Orientierung, Lockrufe, Stimmung).

<a id="himmel"></a>
### 13.26 Der Himmel (10. Dezember 2026)

Nach der [Regel der Enge](weltenbau-archiv-2.md#universum) ist das die nächste Stelle: reine Geometrie (Enge 5), und sie reicht in alles – Orientierung, Lockrufe, Stimmung, und in das, was die Bewohner überhaupt *wissen können*.

**Die Sonne ist klein und wird kleiner.** Ihr Durchmesser am Himmel (Kopernikus, 0.6.59):

| Von | Glutstein | Grünhafen | Dünenkamm | Frostkern | Ringfels | Salzlauf |
|---|---|---|---|---|---|---|
| Scheibe | **13,7°** | **5,9°** | 2,8° | 1,7° | 0,8° | **0,47°** |

Zum Maßstab: die irdische Sonne ist 0,53°. Von Glutstein aus ist sie **26-mal** so breit wie bei uns, von Grünhafen 11-mal, und von **Salzlauf aus sieht sie aus wie die irdische** – der äußerste Planet hat den vertrautesten Himmel. Ihre *Fläche* ist dabei nicht heißer als die eines 5 000-K-Blackbodys zu 2,4 % (die optisch dünne Schale), ihr Licht ist ein **Linienspektrum** – keine glatte Farbkurve, sondern helle Streifen von Fe, Si und O.

**Die Planeten sind Scheiben, keine Punkte.** Von Grünhafen aus (nah / fern):

| | Glutstein | Dünenkamm | Frostkern | Ringfels | Salzlauf |
|---|---|---|---|---|---|
| Scheibe | 1,13° / 0,45° | 1,07° / 0,38° | 0,40° / 0,22° | 0,29° / 0,22° | 0,25° / 0,21° |
| Abstand | 272–680 km | 522–1 474 km | 1 202–2 154 km | 2 925–3 877 km | 5 514–6 466 km |

Das Auge trennt etwa 1 Bogenminute; **jeder dieser Körper ist 13–68 Bogenminuten groß, also mit bloßem Auge eine Scheibe**. Und sie sind *hell*: Dünenkamm bei Opposition strahlt etwa **4- bis 7-mal so hell wie der irdische Vollmond** (Albedo 0,3–0,5), Ringfels noch 2–4 % des Vollmonds (45- bis 75-mal die Venus), Salzlauf 0,6–1 % (10- bis 17-mal die Venus).

> **Folge, die weit reicht: dieses Volk braucht kein Teleskop, um zu wissen, dass die Planeten Welten sind.** Es sieht Scheiben, es sieht an Glutstein **Phasen** wie an der Venus (1,13° bei „neu“, 0,45° bei „voll“), und es sieht, dass die Scheiben wandern. Es gibt in dieser Kultur keine Kristallsphären – die Frage ist nicht *ob* die Planeten Körper sind, sondern **wie man hinkommt**.

**Kiesel verfinstert die Sonne.** Der Fund beim Nachrechnen: Kiesel ist von Grünhafen aus **5,5°** groß, die Sonne 5,9° – fast gleich. Vom mondnächsten Punkt der Oberfläche aus ist Kiesel **7,1°**, also *größer* als die Sonne:

- Von der Mitte des Planeten gesehen bleibt ein **Ring** (annular, Kiesel kleiner).
- Auf der Mondseite gibt es einen **echten Kernschatten: 450 m breit**. Er läuft mit ~143 m/s über den Boden (Kiesel rückwärts, die Sonne vorwärts, die Drehung abgezogen) – die Totalität an einem Ort dauert **~3,1 s**.
- Der Zyklus: Kiesel umläuft in 24,8 min, das Jahr dauert 59,3 min, und beide laufen gegeneinander → **alle 17,5 Minuten ein Durchgang**. Der Schatten wandert mit der Deklination der Sonne über den 3-Tage-Jahreslauf zwischen 22,5° Nord und 22,5° Süd – Kiesel läuft in der Ekliptik, sein Schatten fällt immer nahe dem Sonnenfußpunkt.

Das ist kein Schmuck, sondern ein **Uhrwerk am Himmel**: Wer die Schatten breite kennt, kennt die Größe von Sonne und Mond; wer die 3,1 s zählt, misst die Schattengeschwindigkeit. Und es ist das eine Ereignis, das ein Fußgänger *selbst* aufsuchen kann – 450 m, alle 17 Minuten.

**Der Gürtel ist Staub, nicht Gestein.** Die achtzehn Brocken (40–380 m Radius auf 2,1 Mio km) sind von Grünhafen aus höchstens **1–2 Bogenminuten** groß und dabei fast schwarz – sie wären einzeln *unsichtbar*. Das helle Band am Himmel, das das Spiel zeichnet, ist also **Staub** aus ihren Kollisionen: Die Brocken sind die Reste, der Staub ist das Sichtbare. Das paßt zu den jungen Ringen aus [13.19](weltenbau-archiv-2.md#langzeit) – in diesem System wird noch zusammengestoßen.

**Die Sterne sind fern – und der Himmel ist leer.** Der nächste Stern steht bei 9,5·10¹¹ m (≈ 2·10⁶ Grünhafen-Bahnen, [13.29](weltenbau-archiv-2.md#nachbarschaft)) und ist als sonnengleicher Stern mit **+4,2 mag** gerade noch zu sehen. Sein Licht ist **53 Minuten** alt (echtes c, Frage 55). Heller als die Sichtbarkeitsgrenze (+6 mag) sind nur **rund ein Dutzend** Sterne – ein spärlicher Himmel aus wenigen schwachen Punkten, ohne Milchstraße.

**Was das Spiel daraus macht.** (1) Die Sonne kleiner zeichnen – beim Blick von Salzlauf ist sie ein gewöhnlicher Stern, kein glühender Riese; die *Farbe* bleibt das Linienspektrum. (2) Die Planeten als kleine Scheiben mit **Phase** zeichnen (heute sind sie Marken); das ist der billigste Lockruf, den das Spiel haben kann. (3) Der **Kiesel-Schatten** ist ein Ereignis, das man verpassen kann – ein guter erster Anlass, auf den Himmel zu schauen. (4) Das Gürtelband bleibt, aber es ist Staub: es muß nicht aus den Brocken entstehen, sondern darf als Leuchten gezeichnet werden. (5) Die Sterne sind wenige und schwach – ein Dutzend Punkte; vor dem dunklen Himmel fallen die Planetenscheiben und das Gürtelband umso mehr auf.

<a id="zeit2"></a>
### 13.27 Die Zeit: Sonnenlauf, Umlauf, Kiesellauf, Sonnenatmung (10. Dezember 2026)

Eng (alles folgt aus drei Daten: Drehung 30 min, Jahr 59,3 min, Kiesel 24,8 min – alle gegen die Sterne) und weit reichend (Kalender, Alter, Geschichte, Biologie, wie „alt“ Ruinen sind).

**Die vier Namen** (Wunsch des Spielers, damit nichts verwechselt wird – die irdischen Wörter „Tag, Jahr, Woche“ sind hier verboten):

| Name | Was | Dauer |
|---|---|---|
| **Sonnenlauf** | ein Tag: die Sonne einmal über den Himmel (auf im Westen) | 19,93 min |
| **Umlauf** | ein Jahr: einmal um die Sonne | 59,3 min = 3 Sonnenläufe |
| **Kiesellauf** | eine Woche: Kiesel einmal über derselben Stelle | 143 min = 7,18 Sonnenläufe |
| **Sonnenatmung** | ein Sonnenzyklus (entschieden: 4 Erdjahre) | 35 453 Umläufe = 105 489 Sonnenläufe = 14 702 Kieselläufe |

| Zyklus | Dauer | in Tagen |
|---|---|---|
| **Sonnenlauf** (Sonne zu Sonne, im Westen auf) | **19,93 min** | 1 |
| **Umlauf** (Sonne einmal durch die Sterne) | **59,3 min** | **2,98** |
| Kiesel gegen die Sterne | 24,8 min | 1,24 |
| **Kiesellauf** (Kiesel über derselben Stelle) | **143 min = 2,38 h** | **7,18** |
| Eklipse (Kapitel [13.26](weltenbau-archiv-2.md#himmel)) | 17,5 min | 0,88 |
| Konjunktion Glutstein | 23,0 min | 1,15 |
| Konjunktion Salzlauf | 60,7 min | 3,0 |
| Konjunktion Ringfels | 62,6 min | 3,1 |
| Konjunktion Frostkern | 69,9 min | 3,5 |
| Konjunktion Dünenkamm | 88,5 min | 4,4 |

**Die Woche kommt aus Kiesel – und sie ist das, was der Spieler gesagt hat.** Weil der Mond nur *ein bisschen* schneller läuft als der Boden sich dreht (24,8 gegen 30 min, beide rückwärts), verschiebt er sich nur um 2,5° je Minute: für einen Umlauf über derselben Stelle braucht er **143 Minuten = 7,18 Tage**. Das ist der einzige lange, deutliche Zyklus am Himmel (Kiesel ist 5,5° groß und hell), also wird er die **Woche**.

> **Und nun die Merkwürdigkeit: der Kiesellauf ist länger als der Umlauf.** Ein Umlauf hat 2,98 Sonnenläufe, ein Kiesellauf 7,18. Die Rangfolge ist hier also **Sonnenlauf < Umlauf < Kiesellauf** – bei uns ist es umgekehrt. Ein Umlauf ist in diesem Kalender, was bei uns eine Stunde ist: eine Unterteilung des Kiesellaufs, kein Rahmen.

**Die Planeten taugen nicht als Monate.** Ihre synodischen Zyklen liegen alle bei 3–4,4 Tagen, weil für äußere Planeten S gegen das Jahr läuft (1/S = 1/P_Grünhafen − 1/P_Planet → P_Grünhafen = 2,98 Tage); sie **bestätigen** also das Jahr, statt eine eigene Einheit zu stiften. Nur **Glutstein** fällt heraus: er überholt uns alle **23 Minuten (1,15 Tage)** – ein schneller Takt, gut sichtbar, weil er als Scheibe mit Phasen am Himmel steht. Er ist kein Monat, sondern so etwas wie der Sekundenzeiger: der innere Planet, an dem man die *Stunde* (das Jahr) abliest.

**Was das für Alter und Geschichte heißt.** Ein irdisches Jahr sind **8 863 Jahre dieser Welt**; ein irdisches Menschenleben (80 Jahre) ist **709 000 Jahre** oder **294 000 Wochen**; tausend Jahre sind **41 irdische Tage**. Daraus folgt zwingend:

- **Niemand zählt Umläufe.** Sie taugen so wenig wie bei uns die Sekunde für ein Lebensalter. Man zählt **Sonnenläufe und Kieselläufe** – „er ist elfhundert Kieselläufe alt“, „die Stadt steht seit vierzigtausend Kieselläufen“. (Die irdischen Wörter „Tag, Jahr, Woche“ sind hier verboten – sie meinen etwas anderes.)
- **„Jahrtausend“ ist ein Wort für einen Monat.** Wer in dieser Welt von „zehn Millionen Jahren“ spricht, meint 1 130 irdische Jahre – die Geologie ([13.15](weltenbau-archiv-2.md#geologie)) redet also in Zahlen, die kein Mensch mehr fassen kann, und die Biologie ([13.4](weltenbau-archiv-2.md#lebenoekologie)) auch: ein Baum, der bei uns 50 Jahre braucht, ist hier nach **250 000 Jahren** ausgewachsen.
- **Die Eklipse ist ein Tageszeiger.** 17,5 gegen 19,9 Minuten – sie kommt fast einmal je Tag und wandert langsam durch ihn hindurch; die beiden schlagen alle **144 Minuten** gleich (praktisch die Woche). Wer die Eklipse sieht, weiß also, *welcher Teil* des Tages ist, ohne auf die Sonne zu schauen.
- **Es gibt genau einen langen Zyklus**, und ich hatte ihn übersehen: die **Achsenpräzession mit ~145 lokalen Jahren** (6 Erdtage, [13.28](weltenbau-archiv-2.md#zyklen)). Sonst nichts: keine Jahreszeiten von Belang (15 min, [13.25](weltenbau-archiv-2.md#modellgrenze)), kein Jahr als Rahmen, keine Neigungs- oder Exzentrizitäts-Zyklen. Das Fenster, in dem diese Welt schwingt, ist **Minuten bis Tage**, mit einem einzigen langsamen Rad darunter – **sie wiederholt sich schnell und ändert sich fast nie.**

<a id="zyklen"></a>
### 13.28 Korrekturen: die Zyklen, die ich übersehen habe (10. Dezember 2026)

Der Spieler hat [13.27](weltenbau-archiv-2.md#zeit2) an vier Stellen korrigiert – zu Recht. Was nachgerechnet ist, steht hier; was nicht nachgerechnet ist, steht als **Entscheidung** da.

**1. Es gibt sehr wohl einen langen Zyklus: die Achsenpräzession.** Ein abgeplatteter, schnell drehender Körper wird von Sonne und Mond am Äquatorwulst gezogen, und seine Achse kreist um die Bahnnormale:

dψ/dt ≈ 1,5 · (n²/ω) · (C−A)/C · cos θ

Mit Grünhafens Daten (Jahr 59,3 min, Drehung 30 min, θ = 22,5°, Abplattung f = 1,25·Ω²R³/GM = 9,9·10⁻³, also (C−A)/C ≈ 9,9·10⁻³ bei gleichmäßiger Dichte) gibt die **Sonne ≈ 6 Erdtage**; Kiesel zieht 55-mal schwächer (wie bei der Flut) und ändert daran fast nichts – zusammen **≈ 6 Erdtage ≈ 430 Sonnenläufe ≈ 145 lokale Jahre**. Die Formel mittelt über Drehung und Umlauf und ist hier nur eine Näherung: die Drehung ist nur doppelt so schnell wie der Umlauf.

> **Das ist der Milanković-Analog – und mehr gibt es nicht.** Keine Achsneigungs-Schwankung: die entsteht auf der Erde nur, weil der Mond *nicht* in der Äquatorebene läuft; Kiesel läuft in der Ekliptik wie die Sonne, also ziehen beide in dieselbe Richtung und die 22,5° bleiben. Keine Exzentrizitäts-Zyklen: die Bahnen sind Kreise. **Ein Zyklus, ~145 Jahre lang** – und er dreht den Himmelspol: der „Polarstern“ wechselt. (Die Zahl hängt an (C−A)/C: ein differenzierter Grünhafen mit Eisenkern wäre etwas weniger abgeplattet und präzedierte etwa ein Viertel langsamer.)

**2. Die feineren Aufstellungen – gerechnet, und sie sind ein Uhrwerk.** Aus den echten Bahndaten (Kopernikus, je 5 s Schritt):

| Ereignis | Ergebnis |
|---|---|
| **Dünenkamm verdeckt Frostkern** | alle **≈ 23 h**, im Rhythmus 16,5 / 16,5 / 39 h (die Konjunktionen kommen alle 5,5 h; nur nahe dem Knoten decken sie sich) |
| kleinster Winkel der beiden | **0,09°** – die Scheiben (0,2–0,4°) liegen wirklich übereinander |
| **Glutstein vor der Sonne** | kleinster Winkel **0,05°** – er zieht als kleine Scheibe über die Sonne |
| Salzlauf | Elongation 0–180°, also frei sichtbar |

**3. Salzlauf ist gut sichtbar** – der Spieler hat gefragt, ob er hinter dem Gürtel verschwindet. Nein: er steht 0,21–0,25° groß am Himmel (40 % des irdischen Mondes), bei Opposition **10- bis 17-mal heller als die Venus** (0,6–1 % des Vollmonds), und der Gürtel dazwischen ist Staub mit optischer Tiefe ~10⁻⁴ – er dämpft ihn um weniger als ein Prozent.

**4. Die Sternbilder stehen nicht still.** Bei 9,5·10¹¹ m Abstand ([13.29](weltenbau-archiv-2.md#nachbarschaft)) und 30 km/s Eigenbewegung verschiebt sich der nächste Stern um **1 rad in 367 Erdtagen** (≈ 26 500 lokale Tage). Über ein Menschenleben (294 000 Wochen) ist der Himmel **völlig neu**. Zwei Lesarten, und das ist eine **Entscheidung, kein Modell** (Enge 2, Reichweite 4):
- **Normale Geschwindigkeiten:** es gibt keine festen Sternbilder, keine Sternnavigation, keine alten Himmelsmythen – nur wandernde Lichter. Der einzige Halt am Himmel sind die *Planeten* (sie wiederholen sich exakt) und die eigene Achse.
- **Ein gemeinsamer Haufen** (die Sterne ziehen mit dem System): dann sind die Bilder stabil, und der Himmel ist eine Karte. Das wäre eine bewusste Setzung gegen die Erwartung.

**5. Das Alter ist nicht 4,6 Mrd Jahre, nur weil die Erde es ist.** Es ist **nicht eng** (Enge 2), aber es reicht weit – also wird es entschieden, und zwar durch *eine* echte Schranke: Glutsteins Metallseen brauchten **~10⁹ Jahre**, um zu erstarren ([13.19](weltenbau-archiv-2.md#langzeit)) – jünger darf das System also nicht sein. Nach oben begrenzt nichts Hartes. **Vorschlag: 2–3 Mrd Jahre.** **Entschieden am 10. Dezember 2026 (Frage 59): 3 Mrd Jahre** – bei diesem Alter liefert das Uran, das die ASR-Luft (1 bar) gemacht hat, genau den Wärmefluss von ~0,72 W/m² (Anhang O.12). Damit brauchen die Bahnen nur ~2·10¹³ Umläufe (die Stabilitätsfrage wird *leichter*), der Sonnenverlust halbiert sich, und die Biologie hat reichlich Zeit – erst recht mit **Panspermie**, die nicht nur möglich, sondern in einem System mit Kometen aus dem Außengürtel ([13.24](weltenbau-archiv-2.md#aussenguertel)) und einem Gürtel voller Kollisionen **wahrscheinlich** ist: Leben muss hier nicht neu erfunden werden, es kann angeflogen kommen.

**6. Grünhafen ist nicht „gaaanz stabil“**, und das ist eine Stärke. 0,72 W/m² Wärmefluss ([13.15](weltenbau-archiv-2.md#geologie)) bei 6 350 m Radius heißt: dünne Kruste, aktive Konvektion, Risse, **neue Vulkane**. Die Oberfläche ist damit *jung* – das erklärt, warum es keine 4-Mrd-Jahre-Kraterlandschaft gibt, und es gibt dem Spiel etwas, das sich ändert: ein neuer Riss, ein neuer Kegel, ein Gipfel, der nicht mehr der höchste ist.

**7. Die Sonne darf flackern.** Ihre Schale ist ein optisch dünnes Plasma mit 2,4 % Emissionsgrad – ein *stabiler* Zustand ist bei ihr nicht selbstverständlich. Ausbrüche sind also plausibel (Enge 3, Reichweite 3): ein heller werdender Disk, ein Schwall im Linienspektrum, eine Aurora in der schweren Luft. Als **Ereignis** brauchbar, nicht als Katastrophe.

<a id="nachbarschaft"></a>
### 13.29 Die Sternennachbarschaft, der Kalender der Lebewesen, ein Sonnenzyklus (10. Dezember 2026)

**1. Wo das System liegt – und warum die alte Zahl zu nah war.** Der Spieler hat gefragt, ob die Sterndichte katastrophale Begegnungen erzwingt. Sie tut es, und die Rechnung ist hart (n aus dem Abstand des nächsten Sterns, Rate = n·π·r²·v mit v = 30 km/s, r = 2·10⁷ m = dreifache Salzlaufbahn = „System wird umgerührt“):

| Nächster Stern | Dichte | Begegnungen in 2,5 Mrd Jahren | Flug dorthin (250 / 1 900 m/s) |
|---|---|---|---|
| 10⁵ Grünhafen-Bahnen (4,8·10¹⁰ m) | 4,6·10¹⁶ /pc³ | **4 686** | 6 a / 0,8 a |
| 10⁶ Bahnen (4,8·10¹¹ m) | 4,6·10¹³ /pc³ | **4,7** | 61 a / 8 a |
| **2·10⁶ Bahnen (9,5·10¹¹ m)** | 5,8·10¹² /pc³ | **0,6** | 121 a / 16 a |
| 10⁷ Bahnen (4,8·10¹² m) | 4,6·10¹⁰ /pc³ | 0,0 | 610 a / 80 a |

> **Mit 10⁵ Bahnen (4,8·10¹⁰ m) wäre das System 4 700-mal umgerührt worden** – es könnte die ruhigen, kreisrunden Bahnen (R6 in [13.22](weltenbau-archiv-2.md#stabilitaet)) nicht haben. **Empfehlung: der nächste Stern steht bei 2·10⁶ Grünhafen-Bahnen (9,5·10¹¹ m ≈ 10¹² m).** Dann gibt es **0,6 Begegnungen je Systemalter** – das System ist im Wesentlichen ungestört, wie seine kreisrunden Bahnen es verlangen. Kiesel (eingefangen vor weniger als ~10⁵ Jahren, [13.14](weltenbau-archiv-2.md#alter)) kam nicht durch einen Stern, sondern als co-orbitaler Körper ([13.16](weltenbau-archiv-2.md#systemgeschichte)): eine Sternbegegnung in so kurzer Zeit wäre ein Zufall von 1 : 40 000.

**2. Und der Himmel bleibt trotzdem ein Film.** Bei 10¹² m und 30 km/s wandert ein Stern **9,4 Bogenminuten je Erdtag** (ein Drittel des irdischen Monddurchmessers; je Sonnenlauf 0,13′) – 1 rad in 367 Erdtagen. Die Sternbilder sind damit **innerhalb eines Erdjahres neu**, und über ein Leben (80 irdische Jahre) um 80 rad. Folge: **jede Generation hat ihren eigenen Himmel.** Sternnavigation und alte Himmelsmythen gibt es nicht – was bleibt, ist der *Takt* (Tag, Woche, Planeten), nicht die Karte.

**3. Der Kalender kommt von den Lebewesen – genau wie der Spieler sagt.** Weil die Astronomie keinen *langen* Zyklus hergibt (Jahr 3 Tage, Woche 7 Tage, Präzession ~6 irdische Tage), nehmen die Bewohner das, was für sie zählt:

| Einheit | Dauer | Was sie ist |
|---|---|---|
| Tag | 19,93 min | astronomisch, **allen gemeinsam** |
| Woche | 2,38 h | astronomisch (Kiesel), **allen gemeinsam** |
| Präzession | ~6 irdische Tage (≈ 145 lokale Jahre) | astronomisch, aber zu langsam zum Zählen |
| **„Baum“** | **28 irdische Jahre** (250 000 lokale Jahre) | **biologisch**: die Zeit, in der eine Baumart erwachsen wird ([13.4](weltenbau-archiv-2.md#lebenoekologie)) |
| **Leben** | **80 irdische Jahre** (709 000 lokale Jahre) | biologisch: die eigene Spanne |
| Trächtigkeit / bis zum Schlüpfen | je Art | biologisch, **artspezifisch** |

> **Zwei Sorten Zeit, und sie gehören verschiedenen Leuten:** Was **allen gemeinsam** ist, ist *kurz* (Tag, Woche, Planetenkonjunktion) – das kann man teilen, vereinbaren, aufschreiben. Was **lang** ist, ist *privat* (Baum, Leben, Brutzeit) – es gilt nur für eine Art. Wer zwischen zwei Arten etwas Langfristiges vereinbart, muß deshalb in **Tagen** rechnen, und die Zahl wird riesig: „in zehntausend Tagen“ sind erst viereinhalb irdische Monate.

**4. Die Sonne darf einen Zyklus haben** (Enge 2, Reichweite 3 – Entscheidung, kein Modell). Ihre Schale ist ein optisch dünnes Plasma mit 2,4 % Emissionsgrad; ein ruhiger Zustand ist bei ihr nicht selbstverständlich. Ein Zyklus von **einigen Prozent Helligkeit** über **4 Erdjahre** (entschieden) – eine **Sonnenatmung**, 35 453 Umläufe lang, 20 je Menschenleben – wäre: 288 K → 285–291 K, mehr oder weniger Aurora in der schweren Luft, ein Sonnendisk, der sichtbar atmet. **Das wäre der einzige lange Zyklus, den die Bewohner *benutzen* könnten** – und er wäre ihnen erst nach Jahrzehnten aufgefallen, also spät in ihrer Wissenschaft.

<a id="pruefung"></a>
### 13.30 Prüfung: alle Weltbau-Zahlen nachgerechnet (10. Dezember 2026)

Auftrag des Spielers, nachdem ein Faktor-100-Fehler aufgefallen war (die Flut): **alle Dokumente und Zahlen des Weltenbaus neu rechnen, inklusive der kurzen n-Körper-Läufe.** Jede Zahl wurde aus ihren Rohdaten (R, g, Bahn, G, c, p₀) unabhängig neu hergeleitet und mit dem verglichen, was im Plan steht.

**Was gehalten hat** (unverändert richtig):

| Block | Ergebnis |
|---|---|
| Körperdaten | R, g → m, ρ, v_esc, v_circ für alle Körper stimmen (Grünhafen 5,93·10¹⁵ kg, 5 526 kg/m³, 250/353 m/s …) |
| Umlaufzeiten | 16,6 / 59,3 / 179,9 / 392,4 / 1 132,3 min – alle auf 0,1 min |
| Atmosphäre | *Stand 10. Dezember 2026 (Frage 59, Anhang O.12):* 1 bar, 80 % ASR + 20 % O₂ = 184 u, H = 1 327 m, λ = 4,8, trocken 80 K/km, feucht 20–30 K/km, Luftsäule 10 200 kg/m², ρ 7,7 kg/m³, CO₂ 0,1–0,25 kPa ≈ 800–2 500 ppm, **Schall 144 m/s**. *Hier stand die Prüfung vom 10. Dezember für die alte Luft:* H = 1 099 m, Adiabate 65,5 K/km, 3 058 kg/m², Schall 116 m/s (Spielkonstante 220 u) – der Code rechnet noch damit |
| Sonne | L = 6,35·10¹⁵ W, Bedarf 9,2·10³² J, Schale 2,39 % Emissionsgrad, v_esc 5 249 m/s, Dichte 82 605 kg/m³ |
| Stabilität | Δ/R_H = 5,4–10,5, Periodenverhältnisse 2,18–3,56, m/M ≤ 2,4·10⁻³ – wie in [13.22](weltenbau-archiv-2.md#stabilitaet) |
| Zeit | Sonnenlauf 19,93 min, Umlauf 2,98 Sonnenläufe, Kiesellauf 7,18, Synoden 1,15–4,4; die Präzession hielt **nicht**: ≈ 145 Umläufe (6 Erdtage), f = 9,9·10⁻³ statt 3,5·10⁻⁴ |
| Himmel | Sonnenscheiben 13,7° / 5,9° / 0,47°, Planetenscheiben 0,21–1,13°, Kiesels Kernschatten ~450 m; **nicht** gehalten: Totalität 3,1 s (Schatten 143 m/s), nächster Stern +4,2 mag bei 9,5·10¹¹ m |
| Ringe | Wasserplanet: Roche 3,0 R (35,8 km), synchron 38,4 km – beides wie im Plan |
| n-Körper (kurz) | nbody.test.ts und sheet.test.ts laufen durch (6 von 6) |

**Was falsch war – und jetzt richtig ist:**

| Nr. | Was | War | Ist |
|---|---|---|---|
| 1 | **Die Flut** ([13.8](weltenbau-archiv-2.md#schwerluft)) | 0,21 m | **25,6 m** – die Sonne dominiert 55 : 1, nicht Kiesel; Grünhafen steht nur 13,6 Hill-Radien von ihr |
| 2 | **13.20 komplett** | Zahlen der 0.6.58-Sonne | neu gerechnet: Bildungswärme 4,2·10²⁵ J (208 a), Metall-H 2,4·10²⁶ J (1 207 a), **9 Sonnenmassen Uran**, **2,3 Sonnenmassen Fusion**, Vernichtung 2 030 Sonnenmassen |
| 3 | **Ringfels' Masse** ([3](plan-archiv.md#zahlen)) | 5,15·10¹⁵ kg, 3 051 kg/m³ | **4,09·10¹⁵ kg, 2 422 kg/m³** – Radius ×1,26 bei gleichem g ergibt ×1,59 Masse, nicht ×2 |
| 4 | **Kiesels Drift** ([13.14](weltenbau-archiv-2.md#alter)) | 0,02 m/a, Fall in ~1 Mio a | **0,037 m/a** bei 28,1 km (0,020 m/a galt für 29,3 km); Roche-Grenze (22,3 km) in **~6·10⁴ a** |
| 5 | **Sonnenanteil** ([13.23](weltenbau-archiv-2.md#stand)) | 0,26 % und „944 000 %“ | **0,20 % und 203 200 %** |
| 6 | **Hill-Abstände** ([13.23](weltenbau-archiv-2.md#stand)) | 7,4–10,5 | **8,5–10,5** – die frühere Rechnung benutzte für Dünenkamm und Frostkern zu große Massen (3,35 / 1,5 statt 2,15 / 1,03 · 10¹⁵ kg) |
| 7 | **13.18, Spalte „Prosa“** | Glutstein 800 K, Ringfels 200 K | überholt: die Daten folgen seit 0.6.54 / 0.6.59 den **gerechneten** Werten (500 / 110 K) |

**Die Lehre, die im Plan bleibt.** Drei der sieben Fehler hatten dieselbe Ursache: **eine Größe wurde geändert, ihre Folgen aber nicht nachgezogen** (0.6.59 → Sonne ×100: 13.20 und der Anteil; Ringfels ×1,26: Masse und Dichte; die neue Kiesel-Bahn: die Drift). Der vierte war ein **vergessener Term** (die Flut – nur den Mond gerechnet). Deshalb steht in [11](plan-2026-12-26.md#pruefen) jetzt die Regel: *nach jeder Änderung einer Größe alle abhängigen Zahlen neu rechnen, nicht nur die, die man gerade im Kopf hat.*

<a id="see"></a>
### 13.31 Die See: ein einziger Riffgürtel (10. Dezember 2026)

Frage des Spielers: *Gibt es überhaupt Stellen tiefer als 200 m – oder ist das ganze Meer im Licht?* Gemessen am Gelände (30 000 Richtungen, Kopernikus):

| | Meer | Höhe | tiefste Stelle | 1 % tiefer als |
|---|---|---|---|---|
| **wie gebaut** (`landBias` 0,12) | **22 %** | −201 … 626 m | **201 m** | 179 m |
| **wie entschieden** (`landBias` −0,08, Frage 34) | **42 %** | −260 … 568 m | **260 m** | 227 m |

> **Es gibt praktisch kein dunkles Wasser.** Die tiefste Stelle ist 201 m (gebaut) bzw. 260 m (entschieden), und nur **1 % der Meeresfläche** liegt tiefer als 180–230 m. Die euphotische Zone – dort, wo noch 1 % des Lichts ankommt – reicht bei klarem Wasser 100–150 m, mit 1,64-facher Einstrahlung 110–165 m (das stärkere Licht bringt nur ~15 m); nur das tiefste Prozent (180–260 m) liegt im Dämmer. **Das ganze Meer ist Riff, und das Riff ist das Meer.**

**Zwei Folgen, die sofort gelten:**

1. **Es gibt keine Tiefsee.** Kein dunkles Wasser, keine Tiefseeorganismen, keine vertikale Wanderung, keine „schwarze Zone“. Die Hydrothermalquellen aus [13.4](weltenbau-archiv-2.md#lebenoekologie) sind keine dunklen Oasen, sondern **chemische** Oasen im hellen Wasser – ihre Chemosynthese ist eine *zweite* Nahrungsquelle neben dem Licht, nicht die einzige. Und das Riff ist nicht ein Saum um ein offenes Meer, sondern **die ganze See**.
2. **Die Flut ist ein Drittel bis die Hälfte des Wassers.** Bei einer mittleren Meerestiefe von ~45 m und 26 m Hub (±13 m) wird bei Ebbe alles flacher als 13 m trocken – ein **breiter Wattgürtel, der alle 10 Minuten trockenfällt** (Hochwasser alle 9,96 min, zweimal je Sonnenlauf). Die ±13 m sind der Gleichgewichtswert; bei 45 m Tiefe läuft die Flutwelle (21 m/s) fast so schnell wie ihr Antrieb (33 m/s am Äquator) – nahe der Resonanz kann der echte Hub größer sein. Für ihn gilt: nichts, was dort lebt, kann sich eingraben und warten; der Wattgürtel ist **nackter Fels und Algenfilz**, und das Leben beginnt unter der Niedrigwasserlinie.

**Und das Leben findet trotzdem statt – gerade weil das Meer flach ist.** Der Spieler hat recht: bewegtess Wasser schließt Quallen nicht aus, es wählt nur aus, *welche*.

- **Quallen bleiben, aber klein und robust.** Große, zarte Schirme würden von 4 m/s Strömung zerrissen; was bleibt, sind **zentimeterkleine, derbe Medusen** und Polypenstöcke, die im Flachwasser am Grund sitzen – Nesseltiere sind ja ohnehin die Gruppe, die mit Sauerstoffarmut und Trübung am besten fertig wird.
- **Das Benthos dominiert.** Licht bis zum Grund heißt: Algen, Korallen-artige Riffbauer und Seegraswiesen **überall**, nicht nur am Schelf. Die produktivste Zone ist nicht die Wasseroberfläche, sondern der **Grund** – eine Umkehrung der irdischen Verhältnisse, wo 90 % des Meeres dunkel ist.
- **Was fehlt, ist die Weite.** Kein Blauwasser, keine Hochseejäger, keine Wanderfische zwischen Kontinenten. Das Meer ist überall Küste.

**Die Hafenkultur – was bleibt und was nicht.** Der offene Hafen mit Kai und Liegeplätzen ist unmöglich (26 m Hub, alle 10 Minuten). Aber der Spieler hat recht: **das Meer verliert damit nicht seinen Nutzen, nur seine Form.** Was bleibt, ist genau das, was eine Welt mit Riesenflut erfindet:

| Was | Warum es geht |
|---|---|
| **Slipanlage statt Hafen** | Boote liegen an Land, werden auf Rollen zu Wasser gelassen – die *klassische* Form vor dem Kai |
| **Trockenfall-Becken** | Wer hinter einer Mauer bei Hochwasser einfährt, liegt bei Ebbe trocken – ein natürliches Dock, das man nur mauern muss |
| **Reusen und Wehre** | Die Flut trägt Nahrung herein; Zäune und Reusen fangen sie beim Zurücklaufen – eine Ernte, die alle 10 Minuten anfällt |
| **Gezeitenmühle** | 26 m Fallhöhe alle 10 Minuten ist die stärkste mechanische Energiequelle dieser Welt |
| **Salz** | Die Flut flutet Becken, die Sonne trocknet sie – das Meer liefert Salz in Minuten, nicht in Wochen |
| **Lotsenwissen** | Wer weiß, wann welches Riff trockenfällt, besitzt eine Karte, die sich alle 10 Minuten ändert |

> Die Kultur am Meer wird also **nicht kleiner, sondern handwerklicher**: keine Fernhändler mit großen Schiffen, sondern Müller, Fischer, Salzleute und Slip-Meister. Und der alte Satz aus [13.5](weltenbau-archiv-2.md#gesellschaft) bleibt wahr, nur anders begründet: **der Ort am Wasser ist der älteste**, weil die Flut alle zehn Minuten etwas zu tun gibt.

**Und Salzlauf hat kein Land (0.6.63).** Hier stand bis dahin „Ozeanplanet" mit dem *Erde*-Archetyp und Landmassen – ein Baufehler: Bei halb Gestein, halb Wasser liegt der Kern 5,5 km unter der Oberfläche, jeder „Kontinent" wäre also ein Berg von Kilometern Höhe, nur um die Luft zu berühren. Es gibt jetzt einen eigenen Archetyp **ozean**: ein Meeresboden als Schüssel (5 495 m tief, 155 bar am Grund) und `ok` überall – und weil das Spiel die See schon als Oberfläche behandelt (`surfaceRadius`, `water()`), **landet das Schiff auf dem Wasser**, nicht auf dem Grund. Salzlauf ist damit, was es sein soll: ein Mini-Neptun mit Kern, Wassermantel und dicker Luft, ohne einen Meter Land.

**Gebaut in 0.6.59.1:** der entschiedene Wasseranteil **`landBias` −0,08 ist jetzt in den Daten** (42 % Meer statt 22 %) – und mit ihm `peaks` 150 aus [13.33](weltenbau-archiv-2.md#vulkane).

**Und was mehr Wasser wirklich kostet – nachgemessen** (Korrektur eines Satzes, der hier zuerst falsch stand: „es kostet Tiefe“ war das Gegenteil der Wahrheit):

| | Landeplatz | tiefste Stelle | höchster Gipfel | Spanne |
|---|---|---|---|---|
| 22 % Meer (`landBias` 0,12, gebaut) | 126 m | 201 m | 619 m | 820 m |
| **42 % Meer** (`landBias` −0,08, entschieden) | **135 m** | **260 m** | **560 m** | 820 m |

`landBias` verschiebt das *ganze* Gelände nach unten, es staucht es nicht: die **Spanne bleibt 820 m**, die See wird **tiefer** (201 → 260 m), die Gipfel **niedriger** (619 → 560 m), und der Landeplatz **steigt** leicht (126 → 135 m) – die Basis bekommt also *mehr* Abstand zur 26-m-Flut, nicht weniger. **Es kostet Landfläche (78 % → 58 %), nicht Tiefe.** Und es paßt besser zum Plan: die „135 m“ der Basis und die 42 % stammen aus derselben Variante.

<a id="relief"></a>
### 13.32 Was die Berge und die Tiefen begrenzt – und was darunter liegt (10. Dezember 2026)

Frage des Spielers: *Was limitiert geologisch die höchsten Berge und die tiefsten Stellen?* Die Antwort ist nicht die Festigkeit des Gesteins – sie ist viel zu groß.

| Grenze | Zahl | bindend? |
|---|---|---|
| **Gesteinsfestigkeit** (h ≈ σ/ρg, σ = 1–3·10⁸ Pa) | 3,6–10,9 km = **0,6–1,7 Planetenradien** | **nein** – erlaubt Berge, die größer als der halbe Planet sind |
| **Größe des Körpers** | heutiger Relief 820 m = **12,9 % von R** (Erde: 0,31 %) | **ja** – relativ ist dieser Planet **42-mal dramatischer** als die Erde |
| **Dicke der festen Kruste** | Wärmefluss 0,72 W/m², Gradient **288 K/km** → duktil ab **1,43 km** | **ja** – die Kruste ist nur ~1,4 km dick (22 % von R) |
| **Isostasie** (Airy) | ein 620-m-Berg bräuchte eine **3,5 km tiefe Wurzel** | **nein, sie paßt nicht** – der Berg steht nicht auf einer Wurzel, sondern auf dynamischem Auftrieb |

> **Die Berge sind nicht durch das Gestein begrenzt, sondern durch den Planeten selbst: er ist klein, und seine Kruste ist heiß und dünn.** Der Relief von 820 m ist relativ schon Everest-Maßstab (12,9 % von R statt 0,31 %), und die Wurzeln, die er bräuchte, passen nicht in die 1,4 km feste Haut. Deshalb steht die Landschaft nicht still: sie wird von unten gehalten, nicht von unten getragen – **das ist der Grund für die Vulkane, die Risse und die jungen Oberfläche** aus [13.15](weltenbau-archiv-2.md#geologie).

**Daraus folgt der eine echte Handel:** höhere Berge brauchen eine **dickere, kältere Kruste** – also *weniger* Wärmefluss, also weniger Radioaktivität, also **keine Vulkane und eine alte Oberfläche**. Hohe Berge und lebendige Geologie sind in dieser Welt Feinde. Der Spieler will lieber hohe Berge als tiefe Meere; das geht, aber nur mit einem der drei Preise:

1. **Breitere statt steilere Ketten** (Preis: keine) – `chains` 0,9 → 0,5 und `chainWidth` 380 → 700, dazu `peaks` 75 → 130. Weniger Gebirge, dafür höhere (rund 1 000 m), und die Steilheit bleibt, weil die Kette breiter wird. **Das ist der richtige Weg.**
2. **Mehr Relief bei gleicher Breite** (Preis: Steilheit) – die 50°-Grenze im Prüfcheck und der Test „keine Flanken über 55°" würden brechen.
3. **Kältere Kruste** (Preis: Vulkane) – der Wärmefluss müsste von 0,72 auf ~0,3 W/m² fallen; dann wäre die Haut 3 km dick und Berge von 1,5 km möglich, aber Glutstein wäre der einzige aktive Körper.

**Und die Tiefen sind dasselbe in der anderen Richtung.** Es gibt keinen eigenen „Ozeanboden": die Becken sind das untere Ende desselben Reliefs. Deshalb ist die See 260 m tief, wenn das Land 560 m hoch ist – beide sind Hälften von 820 m. Wer die Berge erhöht, vertieft automatisch auch die See (oder verschiebt die Wasserlinie, `landBias`).

**U-Boote: die beste Nachricht des ganzen Kapitels.** Eine 260 m tiefe, überall helle See ist genau das Revier, für das U-Boote gebaut sind – 200 m sind die klassische Tauchtiefe, und das Ziel ist immer in Sicht (Riff, Seegras, Riffkante). Die Gefahr ist nicht der Druck, sondern die **Strömung**: 4 m/s über den Schelf, zweimal alle 10 Minuten die Richtung wechselnd. Ein U-Boot muss sich also *festhalten* können – Greifer, Ankerplatz, ein Riff zum Festkrallen.

**Risse und Höhlen: ja, und sie sind ein Kapitel für sich.**

- **Karst ist hier zwingend:** 1 112 ppm CO₂ in der Luft und flüssiges Wasser lösen Kalk – dieselbe Chemie wie auf der Erde, nur mit dreimal so viel CO₂. Dazu **Lavatunnel** aus der aktiven Vulkangeschichte. Beides zusammen ergibt ein verzweigtes, zugiges Untergrundsystem.
- **Die Tiefe ist begrenzt – aber nicht durch Wasser, sondern durch die Hitze:** unter 1,43 km wird das Gestein duktil, unter 2,5 km ist es magma-nah. **Die tiefste Höhle kann also ~1,2–1,4 km tief sein – tiefer, als der höchste Berg hoch ist.** Die Unterwelt reicht weiter hinab als der Himmel hinauf.
- **Sie sind ein technisches Tor:** In [Abschnitt 9](plan-2026-12-26.md#godot) steht „Höhlen oder Voxel" als Auslöser für einen Umzug. Das bleibt richtig – Höhlen sind der Punkt, an dem das Kachel-Gelände nicht mehr reicht. Bis dahin gilt: **Höhlenmund und Klamm ja** (beides ist Gelände), **echte verzweigte Höhlen später** (eigenes System).

<a id="vulkane"></a>
### 13.33 Höhere Berge, mehr Vulkane, alte Schilde (10. Dezember 2026)

Zwei Fragen des Spielers, beide gerechnet.

**1. „1 000-m-Gipfel bei 820 m Relief – wie paßt das?" Gar nicht, und das war mein Fehler.** Der Relief *ist* die Spanne zwischen tiefster und höchster Stelle; höhere Gipfel heißt zwangsläufig größerer Relief. Nachgemessen (Kopernikus, `landBias` −0,08):

| `peaks` | Gipfel | tiefste Stelle | **Spanne** | Meer | steiler als 50° |
|---|---|---|---|---|---|
| 75 (heute) | 550 m | 260 m | 810 m | 42 % | **0,1 %** |
| **150** | **724 m** | 260 m | **984 m** | 42 % | **1,7 %** |
| 250 | 955 m | 260 m | 1 215 m | 42 % | **5,0 %** ⚠ |

**Die See bleibt dabei 260 m tief** – die Becken hängen an `continent`, nicht an `peaks`. Der Relief wächst *nach oben*. Der Preis ist die **Steilheit**: 0,1 → 1,7 → 5,0 % der Landfläche über 50°. Der Prüfcheck warnt ab 3 %, der Test will 99 % unter 55°.

> **Mein Vorschlag „breitere statt steilere Ketten" war falsch** – gemessen ändert `chains` 0,9 → 0,5 mit `chainWidth` 700 die Gipfel *nicht* (612 → 610 m). Der Hebel ist `peaks` (die Gipfelhöhe) oder `chainBase` (die Sockelhöhe der Ketten: 80 → 150 gibt 725 m Gipfel, aber die See schrumpft von 42 auf 37 %, weil mehr Land über Wasser kommt). **Empfehlung: `peaks` 150** – 724 m Gipfel, 984 m Relief, 1,7 % steil, See unverändert. Wer 955 m will, zahlt mit 5 % Steilheit.

**2. Mehr Aktivität – und trotzdem alte Stellen zum Lesen.** Der Wärmefluss ist mit **0,72 W/m² schon achtmal der Erde** (Io hat 2). Grünhafen ist also *bereits* am aktiven Ende: 1,4 km feste Haut, Vulkane, Risse. „Mehr" geht auf zwei Wegen, und nur einer davon ist gratis:

| Weg | Wirkung | Preis |
|---|---|---|
| **Mehr *sichtbare* Aktivität** (mehr kleine Vulkane, Geysire, heiße Quellen, Beben) | der Planet *fühlt* sich lebendig an | **keiner** – der Fluss bleibt, er kommt nur anders heraus |
| **Mehr Wärmefluss** (0,72 → 1,5 W/m²) | dünnere Haut, mehr Magma | **niedrigere Berge** – und die Berge will der Spieler ja hoch |

**Das Magnetfeld gibt es schon, und es ist beobachtbar.** Ein Kern, der bei 1,4 km Tiefe schon duktil ist, ist im Innern flüssig; Konvektion darin ist ein Dynamo. Folgen fürs Spiel: **ein Kompass funktioniert** (und zeigt Norden auf −y, [Abschnitt 3](plan-2026-12-26.md#massstab)), **Aurora** an den Polen in der schweren Luft, und die Luft ist besser geschützt, als es ohne Feld wäre – ein kleiner Beitrag gegen den Verlust aus [13.6](weltenbau-archiv-2.md#luft).

**Und die alten Stellen: ja, aber sie sind flach, nicht hoch.** Hier ist die Physik unbeugsam: hoher Grund braucht eine Wurzel (Airy: ein 600-m-Berg will 3,5 km), und in eine 1,4-km-Haut paßt keine. **Auf diesem Planeten ist nichts isostatisch – alles ist dynamisch.** Also:

- **Die Berge sind jung** (10⁶–10⁷ Jahre): von der Konvektion hochgedrückt, von der Erosion wieder abgetragen. Sie sind keine alten Zeugen.
- **Die alten Stellen sind Schilde:** kalte, dicke, leichte Kiele, die der Strömung widerstehen. Sie stehen **nicht hoch**, sie sind **glatt und niedrig** – und genau deshalb bleiben sie: was hoch ist, wird abgetragen; was kalt und tief verwurzelt ist, bleibt liegen.
- **Ihr Alter:** 10⁶–10⁷ **Sonnenatmungen** (4–40 Mio irdische Jahre). Das ist genau die Größenordnung, die der Spieler genannt hat – und sie ist erreichbar, weil ein Schild kein Wurzelproblem hat, sondern ein Kühlproblem.
- **Was man dort liest:** Sedimentlagen (die Uhr dieser Welt, weil es keine Jahresringe gibt), Einschlagkrater aus der Frühzeit und Fossilien. **Die Schilde sind das Gedächtnis, die Vulkane sind die Gegenwart.**

**Für den Bau:** ein Schild ist im Gelände eine **glatte, dunkle, kraterübersäte Hochebene** inmitten junger Vulkane – ein eigener Geländetyp, kein Zufall. Das ist ein Kandidat für den Generator (eine „Provinz" je Körper), nicht für eine Handvoll Sonderfälle.

**Gebaut in 0.6.60:** ein neuer Parameter `shield` (0–1) im `erde`-Archetyp. Wo er wirkt, wird das Gelände zu einer glatten, niedrigen, kraterübersäten Hochebene (5 Einschlagbecken, dunkler Farbton, keine Ketten) – **5 % der Oberfläche** bei einer Kappe von 0,24–0,34 rad. Platz und Größe kommen aus dem Seed, nur die Stärke ist ein Parameter: so bekommt auch ein generierter Planet seinen Schild. Grünhafen: `shield` 0,9.

**Später (notiert am 10. Dezember 2026, Wunsch des Spielers):** statt *einer* Kappe je Planet **mehrere, unterschiedlich alte Schilde** – und an ihrem Rand sichtbar, wo die junge Lava darüberläuft. Das wäre die nächste Stufe der Provinz: nicht ein Fleck, sondern eine **Geschichte in Schichten**, an der man das Alter am Rand abliest.

<a id="ringefrost"></a>
### 13.34 Salzlaufs Ringe: aus Gestein, mit Frost aus der Luft (10. Dezember 2026)

Frage des Spielers: *Der Planet ist warm und strahlt IR ins All – verdampft das die Ringe? Und könnte der Ring aus Fluorkohlenstoffen bestehen, wo die Luft doch voll davon ist?* Die erste Sorge löst sich auf, die zweite ist besser als gedacht.

**Die Ringe sind kalt, nicht warm.** Die 275 K gelten an der *Oberfläche*; die Strahlung fällt mit 1/d²:

| Ort | Abstand | vom Planeten | + Sonne | Teilchentemperatur |
|---|---|---|---|---|
| Innenrand (3,6 R) | 42,7 km | 25,1 W/m² | 39,2 W/m² | **115 K** |
| Mitte | 60,0 km | 12,7 | 26,8 | **104 K** |
| Außenrand (6,2 R) | 73,6 km | 8,4 | 22,5 | **100 K** |
| Perle (Mond) | 39,2 km | 29,7 | 43,8 | **118 K** |
| Schaum (Mond) | 142 km | 2,3 | 16,4 | **92 K** |

Bei 92–118 K verdampft nichts: Wassereis hat dort einen Dampfdruck von ~10⁻¹³ Pa (es schmilzt erst bei 273 K), **C₄F₁₀ erstarrt bei ~200 K und C₃F₈ bei ~150 K, Radon bei 202 K** – alle sind längst fest, und Gestein ohnehin. Die Ringe sind nicht in Gefahr, sie sind kälter als die Antarktis.

**Aber die Luft kommt ins Spiel – als Frost.** Salzlaufs Luft ist jung (10⁶–10⁷ Jahre, [13.23](weltenbau-archiv-2.md#stand)) und entweicht mit 0,4–4,5 kg/s. Was davon auf die Ringe trifft (bei 1 % Trefferquote), gefriert dort sofort: **~6 mm Frost je Million Jahre** über die 11 300 km² Ringfläche. Die Ringe sind damit **mit der Luft des Planeten überzogen** – in diesem Universum das Gegenstück zu Ios SO₂-Frost: „Eis" ist hier nicht Wasser, sondern die Luft. *(Geschrieben für Perfluorkohlenstoff. Seit Frage 59 wäre es **Radon-Eis** – Radon gefriert bei 202 K, bei 92–118 K bleibt es erst recht fest. Das Bild bleibt, solange Salzlauf überhaupt Luft hat; das ist offen, [13.23](weltenbau-archiv-2.md#stand).)*

**Der Ring selbst** ist Gestein und Wassereis aus einem zerbrochenen Mond (bei 100 K bleibt Wassereis stabil – nur an der Oberfläche des Planeten hätte es keine Chance). Weil der Reif weiß ist, sind Salzlaufs Ringe **hell** wie die des Saturn, nicht dunkelstaubig.

**Drei Sätze fürs Spiel:** (1) Ringe und Monde **weiß und glänzend** zeichnen, nicht in Gesteinsfarben – der Reif ist das Sichtbare. (2) Die Deckschicht **wächst noch**: 10⁷ Jahre Ringalter sind ~6 cm. (3) Der Frost ist der einzige Ort, an dem man die Luft des Planeten *anfassen* kann, ohne zu landen – eine Probe von einem Ringteilchen verrät ihre Zusammensetzung.

**Gebaut in 0.6.64:** Die Ringe haben eine **weiße Palette** (0xf2f6fa / 0xe2ebf2 / 0xcdd9e2, Schattierung 0,2 statt 0,25), und die **sechs Schäfermonde** – Hüter, Nuss, Treiber um Ringfels, Perle, Muschel, Schaum um Salzlauf – tragen einen neuen Parameter `frost` (0…1), der ihre Oberfläche zu 75–100 % mit Reif überzieht (0xeef4fa, mit leichter Variation, wo er dünn ist). Die Ringe sind damit weiß statt eisgrau, und die kleinen Monde glänzen wie die Brocken neben ihnen.

<a id="klima"></a>
### 13.35 Klima und Wetter: wie die Temperaturen entstanden – und was daraus fällt (10. Dezember 2026)

Fragen des Spielers: *15 °C am Meer ist mir zu kalt, ich hätte lieber 20–25 °C. Wie hast du die Temperaturen überhaupt gerechnet? Wolken sind die größte Unsicherheit der Klimamodelle – brauchen wir einen Klimasimulator?*

**Die Kette lief rückwärts – und das ist wichtig zu wissen.** 288 K waren die **Vorgabe** (erdähnlich), die Albedo 0,3 die Annahme, und daraus folgte die Sonne:

> S = 4σT⁴/(1−A) → 2 229 W/m² → L = 6,35·10¹⁵ W.

Es heißt also nicht „die Sonne gibt 2 229 W/m², deshalb wird es 288 K", sondern **„wir wollen 288 K, deshalb muss die Sonne 2 229 W/m² geben".** Das ist keine Schande – die Sonne ist ohnehin eine Anomalie –, aber es heißt: **die Albedo ist der freie Regler**, nicht die Temperatur.

| Albedo | Gleichgewichtstemperatur |
|---|---|
| 0,25 | 295 K = **22 °C** (bei fast derselben Sonne: 2 290 W/m²) |
| **0,30 (heute)** | **288 K = 15 °C** |
| 0,35 | 281 K = 8 °C |

**Der Fehler war die Breite.** Der Plan sagte damals in 13.12 „Pol–Äquator 10–20 K", aber der Code hat die *Mitteltemperatur* überall angesetzt: Die Basis auf 15° Süd bekam 15 °C statt der tropischen 20 °C. **Gebaut in 0.6.65:** ein Breitenterm ±8 K (`latFactor`, 1 am Äquator, 0 bei 45°, −1 an den Polen):

| Breite | 0° | **15° S (Basis)** | 45° | 90° |
|---|---|---|---|---|
| Temperatur | 296 K = **23 °C** | **293 K = 20 °C** | 288 K = 15 °C | 280 K = 7 °C |

Damit ist der Wunsch erfüllt, **ohne** die globale Mitteltemperatur anzufassen. Und weil die Luft kälter ist, ist der Schall es auch: von 115 m/s am Äquator bis 109 m/s am Pol – das Mach steigt entsprechend.

**Korrektur nach Anhang O.9 und Frage 59:** Die freie Luft ist zwischen Pol und Äquator nur **1–2 K** verschieden – der Planet ist klein, der Wind braucht 33 Minuten zum Pol. Die ±8 K des `latFactor` gehören nicht in die Luft, sondern an den **Boden**: Mit ASR koppelt die Luft schwach an den Boden, und polare Landböden sind bis ~12 K (feucht) bzw. ~30 K (Fels) kälter als äquatoriale (O.12). Das Meer ist durch die Gezeiten überall gleich warm. Die 20–23 °C am Meer bleiben; die Sonderwärme der Tropen und die Kälte der Pole sind Sache des Landes. Seit 0.6.66 im Code: Breitenterm ±1 K, Mittel 293 K ([13.12](weltenbau-archiv-2.md#luftschichten) Punkt 10). Der Schall liegt bei **144–146 m/s**.

**Was vom Himmel fällt** (neu geschrieben nach Frage 59; vorher: „neutrale Luft, keine Gewitter, nur Landregen, 2,7 m/a“ – das galt für Perfluorkohlenstoff, Anhang O.9). Mit ASR kühlt trockene Luft mit 80 K/km, gesättigte nur mit 20–30 K/km ab: Eine feuchte Schicht ist **bedingt labil** ([13.12](weltenbau-archiv-2.md#luftschichten)). Es gibt also beides – **Landregen** aus Schichtwolken *und* **Schauer und Gewitter** aus Quellwolken, ausgelöst von Bergen, warmen Böden am Tag und den Bändern.

- **Wasservorrat der Luft:** Bei 20 °C am Meer und 80 % Feuchte sind es **1,8 g/kg** und nur **~6 mm Wassersäule** (4–8 mm bei 15–23 °C; Erde 25 mm). Weniger als auf der Erde, weil das Radon den Dampf verdünnt und die feuchte Luft schnell auskondensiert.
- **Regen:** energiebegrenzt. Die Größenordnung aus O.9 (1–2 m/a) gilt weiter; für ASR ist der latente Anteil eher etwas größer (der psychrometrische Faktor ist kleiner als auf der Erde). **Mehr Regen als auf der Erde**, und das ist der Grund für die Wälder überall. Genauer gerechnet ist es für ASR nicht.
- **Kreislauf:** ~6 mm Vorrat bei einigen mm Regen am Tag → das Wasser der Luft ist **in ein bis zwei Tagen einmal herum** (Erde: neun). Die Luft ist ein *schneller* Strom.
- **Schnee:** auf allen Gipfeln über 350–660 m, auf polarem Land tiefer – **Eiskappen** auf Land und Hochlagen ([13.12](weltenbau-archiv-2.md#luftschichten)).

**Und auf Salzlauf fällt kaum Regen** (geschrieben für die alte, neutrale Luft; seit Frage 59 ist Salzlaufs Luft selbst offen, [13.23](weltenbau-archiv-2.md#stand)). Ohne Land gibt es keine Berge, und ohne Berge keine orografische Hebung – bei neutraler Luft ist das der *einzige* Antrieb, den es hier gibt. Die Folge ist ein Planet aus **Nebel und Tau**: Die Luft ist über dem Meer gesättigt, das Meer ist überall gleich warm, also kondensiert nichts – außer an den Polen, wo die Luft kälter ist, und in der oberen Luft. **Keine Flüsse, keine Seen, kein Regen auf dem Meer** – die Wasserwelt hat einen Wasserkreislauf, der fast nur aus Verdunstung und Tau besteht. Das paßt zu ihrem Bild: ein Ozean, der sich selbst genügt.

**Brauchen wir einen Klimasimulator? Nein – und die Regel der Enge sagt genau das.** Von allem, was in diesem Plan steckt, sind die Wolken das **lose** Ende: ihre Bedeckung ist eine Zahl (0,3 Albedo), die aus dem gewünschten Ergebnis zurückgerechnet wurde. Ein GCM würde dieses lose Ende mit enormem Aufwand *präziser schätzen* – und dabei weiterhin um Größenordnungen danebenliegen (das ist der Stand der echten Wissenschaft). **Ein Klimasimulator wäre der aufwendigste Weg, das Unsicherste zu raten.**

Was dagegen *eng* ist, ist längst gerechnet: die **Energiebilanz** (eine Zeile), das **Breitenprofil** (jetzt im Code), die **Kondensationshöhen** (feuchte Adiabate + Siedepunkte, [13.12](weltenbau-archiv-2.md#luftschichten)) und der **Regen** (Latentwärme, oben). Mehr braucht das Spiel nicht: Der Spieler soll das Wetter *erleben* (20–23 °C am Meer, Nebelwald, Schauer, Gewitter, Schnee auf den Gipfeln), nicht eine Wetterkarte lesen.


<a id="technikzeit"></a>
### 13.36 Technik und Zeit: warum der Bogen kurz ist (10. Dezember 2026)

Frage des Spielers: *Wenn man eine Person spielt, am Anfang der Raumfahrt und der Wissenschaft – dann müsste die Technik in einer Lebenszeit von Ballon und Feuerwerksessel bis zu modernen Fliegern und interstellaren Schiffen kommen. Das ist technisch unrealistisch, und es sind zehntausende auf einem kleinen Planeten, nicht Millionen in einem Wettrennen.*

Nach der [Regel der Enge](weltenbau-archiv-2.md#universum) zerfällt das in zwei Teile, und der **enge** Teil löst den lockeren.

**Eng: die Energie.** Raumfahrt ist hier *billig*, und zwar um Größenordnungen:

| | Grünhafen | Erde | Verhältnis |
|---|---|---|---|
| Kreisbahn | 250 m/s = **31 kJ/kg** | 7 800 m/s = 30 MJ/kg | **1 : 970** |
| Flucht | 353 m/s = 62 kJ/kg | 11 200 m/s = 62 MJ/kg | 1 : 1 000 |
| Ferntransfer im System | 859 m/s = 369 kJ/kg | – | – |
| Falke, volle 1 900 m/s | 1,8 MJ/kg | – | 2,9 % der Erd-Orbit-Energie |
| **Nächster Stern** | 9,5·10¹¹ m: **16 Jahre** bei 1 900 m/s, 120 bei 250 | 4·10¹⁶ m bei 17 km/s: **74 000 Jahre** | 1 : 4 600 |

> **Der ganze technische Bogen dieses Spiels liegt in einer 1944er-Rakete.** Die V-2 schaffte 1,6 km/s – hier reicht das für *jede* Bahn im System und in 16 Jahren zu einem anderen Stern. Es braucht **nirgends** eine neue Physik: kein Fusionsantrieb, kein Antimaterie, kein Warp. Das ist der Grund, warum eine kleine Zivilisation das kann: **die Aufgabe ist 1 000-mal kleiner als auf der Erde.**

**Locker: das Tempo.** Wie schnell eine Kultur erfindet, ist kein physikalisches Gesetz – es hängt an der Zahl der Köpfe. Und die stand bisher **gar nicht im Plan**. Also wird sie entschieden:

| | Entscheidung | Warum |
|---|---|---|
| **Bevölkerung** | **~10⁵** auf 294 km² Land (340/km²) | ein kleines Land, ~100 Erfinder – genug für eine Werkstatt-Kultur, zu wenig für ein Apollo-Programm (und das braucht es nicht) |
| **Geschichte** | **10⁸ Sonnenläufe ≈ 11 000 Erdjahre** | so alt wie unsere Zivilisation, aber mit zehnmal weniger Köpfen: die Erfindungen kommen langsamer, die Kultur ist trotzdem alt |
| **Wer erfindet** | **die Werkstätten, über Generationen** | nicht der Spieler |
| **Was der Spieler tut** | **bedienen, verstehen, meistern** | der Falke ist *gegeben* ([Abschnitt 1b](plan-2026-12-26.md#ist)); gebaut wird zusammengebaut, nicht erfunden |

**Damit löst sich der Widerspruch auf.** In einer Lebenszeit passiert nicht „Ballon → Sternenschiff", sondern:

1. **Der Stand ist geerbt:** Die Welt steht bei den ersten Raketen (Feuerwerkssessel, [13.9](weltenbau-archiv-2.md#anfang)), und der Falke existiert – er ist 1944er-Technik, nicht Zukunft.
2. **Der Spieler wächst im Können**, nicht in der Erfindung – das ist die Seele des Spiels ([1a](plan-2026-12-26.md#seele)).
3. **Der letzte Schritt ist eine Reise, keine Erfindung:** 16 Jahre zu einem anderen Stern sind eine *Lebenszeit Frage der Ausdauer* (mit Zeitraffer), keine Frage neuer Physik.

**Was daraus für die Städte folgt:** 10⁵ Menschen sind **eine** Kultur, keine Nationen. Es gibt keine Wettrennen, keine Geheimdienste, keine Armeen – sondern **Werkstätten, Familien, ein Weltraumzentrum**. Wer ein Schiff baut, kennt den, der die Triebwerke macht. Das ist die Stille aus [1a](plan-2026-12-26.md#seele), und es ist der Grund, warum „Wissen als Lohn" hier funktioniert: Es gibt niemanden, der es dir vorenthält.

<a id="bevoelkerung"></a>
### 13.37 Kann eine Zivilisation von 10⁵ auf diesem Planeten leben? (10. Dezember 2026)

*Punkte 1 und 2 neu geschrieben nach Frage 59 (10. Dezember 2026): Bis dahin stand hier „kein Feuer, kein fossiler Vorrat“ (bei 4,5 kPa O₂). Platz und Nahrung bleiben zu prüfen (Anhang O.7).*

Frage des Spielers: *Können 100 000 Leute auf einem Planeten dieser Größe leben? Und die Zivilisation ist doch respektvoller gegenüber der Ökologie – setzt das nicht eine tiefere Grenze?* Ja, sie können – und die Rechnung zeigt, dass die Ökologie hier **nicht** durch Verzicht entsteht, sondern durch die Physik.

**Der Platz.** 507 km² Oberfläche, davon **294 km² Land** und 213 km² Meer. Bei 10⁵ Menschen sind das **340/km²** und 0,29 ha je Kopf – die Dichte der Niederlande.

**Das Essen ist nicht der Engpass.** Auf dem Land kommen 390 W/m² an, zusammen **115 GW**; bei 1 % Photosynthese sind das **1,15 GW Biomasse**. 10⁵ Menschen brauchen 12 MW Nahrung – **1 % davon** (auf der Erde nutzen die Menschen ~20 %):

| | Erde-Ernte | **3× Ernte** (kein Winter, 1,64× Licht, mehr Regen) |
|---|---|---|
| Ackerland für 10⁵ | 190 km² = **65 %** des Landes | **59 km² = 20 %** |
| Ackerland für 4·10⁴ | 76 km² = 26 % | **24 km² = 8 %** |

Die hohe Produktivität dieser Welt (kein Winter, viel Licht, viel Regen, Wachstum in 28 Erdjahren) ist der Grund, warum 10⁵ **ohne Landhunger** möglich sind: **20 % Acker, 3 % Siedlung, 77 % Wildnis** (226 km²).

**Warum diese Zivilisation ökologisch ist** (seit Frage 59: nicht mehr ohne es zu wollen, sondern weil sie es muss):

1. **Es gibt Feuer – und es brennt heißer als auf der Erde.** 20 kPa O₂ in einem Verdünner (Radon), der wenig Wärme schluckt ([13.13](weltenbau-archiv-2.md#luftchemie)). Holz, Kohle und Öl sind Brennstoffe. Ökologisch wird diese Zivilisation also **nicht von selbst**: Sie *könnte* verbrennen wie wir.
2. **Es gibt einen fossilen Vorrat – und er wächst.** Jedes entweichende O₂-Molekül lässt seinen Kohlenstoff reduziert zurück, rund 27 g C/(m²·a), hundertmal die Ablagerung der Erde (Anhang O.12): **Kohle- und Öllager**. Wer sie verbrennt, verbraucht Sauerstoff, den die Photosynthese erst in Jahrtausenden ersetzt – bei ~5 000 Jahren Verweilzeit ist das eine Grenze, die man *spürt*.
3. **Energie kommt von oben und aus der Flut:** 390 W/m² Sonne auf 294 km² sind **115 GW**, dazu 26 m Gezeitenhub alle 10 Minuten ([13.31](weltenbau-archiv-2.md#see)). Beides ist *sauber*, weil es keine andere Wahl gibt.
4. **Die Biosphäre ist die Lebenserhaltung.** Der Luftsauerstoff ist ein Fluss mit ~5 000 Jahren Verweilzeit ([13.4](weltenbau-archiv-2.md#lebenoekologie)): Wer die Photosynthese drosselt oder zu viel verbrennt, verliert seine Luft. Ökologie ist hier **Eigeninteresse, kein Moralismus** – seit Frage 59 nicht mehr erzwungen (Punkte 1–2), sondern gelernt.

**Und daraus folgt die Siedlungsform:** Weil Acker und Wildnis den Platz brauchen, lohnt es sich, **dicht** zu wohnen – drei bis vier Städte von je 10 000 Menschen (zusammen ~10 km² = 3 % des Landes) statt Zersiedelung. Die dichte Stadt ist hier die *ökologische* Wahl, nicht die unökologische.

**Der Preis der Ökologie ist nicht die Zahl der Menschen, sondern ihr Fußabdruck:** 1 % der Biomasse als Nahrung, 20 % des Landes als Acker, wenig Verbrennung, weil sie den eigenen Atem kostet. **Die 10⁵ bleiben** ([13.36](weltenbau-archiv-2.md#technikzeit)) – und es ist genug Wildnis übrig, dass die Bioforschung ein Labor von der Größe eines Landes hat: **226 km² unveränderter Ökosysteme**, die man *nicht* zerstören muss, um sie zu verstehen.

---
