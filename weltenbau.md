# Oliversum – Weltenbau

Neu geschrieben am 11. Dezember 2026, nach den Spielentscheidungen und den Prüfungen 5.19 bis 5.21. Hier steht die **Erzählung** der Welt: was in diesem Universum gilt, warum, und was daraus folgt. Die **tragenden Zahlen** mit Prüfstand stehen nur in der [Weltkarte](weltkarte.md); dieser Text nennt sie höchstens zur Orientierung und verweist auf den Knoten (F2, L1 …). Das Spiel beschreibt [plan.md](plan.md).

**Was nicht mehr hier steht:** die Welt mit G = 1000× (R 6,35 km, Glutkörper als Sonne, 1 bar Radon, 20-Minuten-Tag, Kiesel bei 28 km) und alle Kapitel 13.1–13.37 alter Fassung. Sie liegen vollständig in [weltenbau-archiv-2.md](weltenbau-archiv-2.md); der ältere Anhang und die Fluorkohlenstoff-Luft in [weltenbau-archiv.md](weltenbau-archiv.md). **Keine Klammervermerke mehr:** Was überholt ist, wandert ins Archiv; was gilt, steht hier neu formuliert.

## Inhalt

- [0. Arbeitsregeln](#universum)
- [1. Was gilt – kurz](#weltenbau)
- [2. Anomalien und offene Setzungen](#dehnungen)
- [3. Das Universum](#licht)
- [4. Der Stern](#sonne)
- [5. Das System](#system)
- [6. Grünhafen](#gruenhafen) · [Drehung und Zeit](#zeit)
- [7. Leben](#leben)
- [8. Gesellschaft und Technik ohne Feuer](#gesellschaft)
- [9. Der Anfang: Wissenschaft von innen](#anfang)
- [10. Offene Fragen zur Welt](#fragen-welt)
- [11. Fahrplan](#fahrplan)

---

<a id="universum"></a>
## 0. Arbeitsregeln

1. **Erst wissen, in welchem Universum wir sind, dann Forschung dafür bauen** (Wunsch des Spielers, 8. Dezember 2026). Der Outer-Wilds-Teil hängt an der Funktionsweise der Welt. *Wie weit das andere Arbeit pausieren lässt, regelt [plan.md](plan.md).*
2. **Spielentscheidungen vor Physik** (11. Dezember 2026). Größe, Tageslänge, Kosten der Raumfahrt und Feuer sind Fragen an das Spiel. Sie werden zuerst entschieden; die Physik rechnet darauf, statt sie still festzulegen.
3. **Eine Zahl, ein Ort.** Tragende Werte stehen in der Weltkarte und im Weltblatt (`src/world/sheet.test.ts`). Hier wird verwiesen, nicht wiederholt.
4. **Regel der Enge.** Gerechnet wird, wo es eng ist und weit reicht (Priorität = Enge × Reichweite, [Weltkarte 1.1](weltkarte.md)). Eine enge Stelle wird nicht dadurch entschärft, dass man sie locker umformuliert.
5. **Prüfstandard.** Alles mit Enge × Reichweite ≥ 16 oder Reichweite 5 braucht Stufe A (Quelle, Skript, blinde Zweitprüfung, Weltblatt-Test), bevor es „steht“ ([Weltkarte 1.2–1.3](weltkarte.md)).
6. **Dehnungen statt Flicken** (11. Dezember 2026). Wo die echte Physik das Spiel nicht trägt, darf sie gedehnt werden – aber **benannt, an genau einer Stelle, mit ihren Folgen**, und in [Abschnitt 2](#dehnungen) gelistet. Eine Dehnung, die man der Welt ansieht, heißt **Anomalie**. Eine Kette von Hilfsannahmen, die eine enge Stelle verdeckt, ist schlechter als eine ehrliche Dehnung. Dehnungen bleiben selten.
7. **Keine Menschen.** Das Universum kennt nur seine eigenen Wesen. Anforderungen kommen aus ihrer Biologie, nicht aus unserer.

<a id="weltenbau"></a>
## 1. Was gilt – kurz

| Thema | Stand | Karte |
|---|---|---|
| Spielrahmen | kleine, selbst gebaute Raketen kommen weit: **3–4 km/s** reichen für Bahn, Monde und Nachbarplaneten, spät (größere gebaute Raketen) **4–5 km/s** für Glutstein, die Riesen samt Mond und die fernen Ziele; der **Ballon bleibt der Anfangsweg** (vom Boden kostet die Bahn allein 2,2–3,3, das lässt kaum Rest für die Reise). **Der Rahmen gilt für den Hinweg**; der Rückweg ist eine eigene Bauaufgabe (19. Dezember 2026) | G0 |
| Schwerkraft, Licht | **G = 100× real**, echtes c | F1, F3 |
| Grünhafen | **R 63,5 km** (vorerst), g 9,81, Erddichte, Bahn 0,79 km/s, Flucht 1,12 km/s | F2 |
| Stern | **anomaler Leuchtkörper** von wenigen Erdmassen, sonnenartiges Licht, ohne Korona (wie die Sonne in KSP); Grünhafen läuft mit 7 km/s, **Jahr 25 d** | F4, F6 |
| Drehung | **eigene Drehung, Tag 4–6 h** | P2 |
| Zeit | echte Zeit, mit **Zeitraffer** | Z1 |
| Luft | **~10 bar, 99 % Xenon, 1 % O₂**, CO₂ 0,1–1 % | F9, L0 |
| Feuer | **keines an offener Luft** | T1 |
| Klima | Mittel 305–320 K, kaum Tag–Nacht-Unterschied | L5 |
| Meer | **flach**: Becken auf 30–70 % der Fläche, ~180–400 m tief; es hält den Tag | M1 |
| Inneres | Merkur-artig: großer Metallkern mit Platinmetallen, dünne Gesteinsschale, U+Th-reich | P0, P1 |
| Alter | Planet ~1 Mrd a, alte Kruste ~800 Mio a; **dichte Luft mindestens 0,5 Mrd a alt, höchstens so alt wie der Planet** (entschieden 19. Dezember 2026); getragen von einem **Vorrat an Oxidationskraft** im Gestein (Karbonat und Wasser, als Redox-Bilanz gezählt; das Material ist trockener als CI-Chondrite; Zahl wird gerechnet, Frage 84) und Lava ≲ 3 kg/s. Ein später Anstieg des Sauerstoffs (niedrig bis vor ~300 Mio a) ist erlaubt, aber nicht mehr nötig; ein fallender kleiner Mond kann ihn angestoßen haben | F8, A1 |
| Bewohner | Aliens mit Vogellungen, zwei Beine, zwei Arme, aufrecht | B7 |

<a id="dehnungen"></a>
## 2. Anomalien und Setzungen

Alle Setzungen, auf denen die Luft und das System stehen, an einer Stelle (Weltenbau-Regel 6; vervollständigt am 19. Dezember 2026 nach dem [Entscheidungsblatt Phase 0](pruefung/r3/phase-0-entscheidungen/README.md)). Die Zahlen stehen in der Weltkarte unter dem genannten Knoten. Die Kette ist lang: **zwei Anomalien** (Leuchtkörper, natives Xenon) und **neun Setzungen** tragen die 10-bar-Xenonluft und das System.

| Was | Art | Warum | Kostet |
|---|---|---|---|
| **G = 100×** | Grundsetzung | ein kleiner, schneller Kosmos mit Erdschwere | alles folgt daraus |
| **Der Stern ist ein Leuchtkörper** (F4, F6): 2,96 Erdmassen, weit unter jedem Fusionsstern, ohne Korona | **Anomalie** (11. Dezember 2026) | Ein Fusionsstern ließe Grünhafen mit 40–46 km/s laufen – Reisen zwischen Planeten kosteten mehrere km/s. Und seine Korona bliese die Xenonluft in Jahrtausenden bis wenigen Mio a fort (Weltkarte 5.19, 5.20) | Woher er ~0,3 % seiner Ruheenergie je Mrd a umsetzt, ist ein Rätsel – ein Forschungsziel im Spiel. Die zuerst gewählte Dehnung „schwache Korona“ ist darin aufgegangen |
| **Spektrum des Leuchtkörpers** (F4, F6): sonnenartig im Sichtbaren (5 500 K), unter 200 nm wie ein Körper von **4 500 K** | Teil der Anomalie (19. Dezember 2026) | Ohne Chromosphäre kommt das UV aus kühleren äußeren Schichten. So liegt das Licht unter 145 nm von selbst unter dem Deckel F6 | Das ferne UV ist ~35× schwächer als bei 5 500 K: weniger atomarer Sauerstoff in der Oberschicht über ~10¹⁷ m⁻³, sie wird knapper (L1) |
| **Natives Xenon** (F10): Grünhafen entsteht aus Material mit 120–460× so viel Xenon, wie solares Gestein mitbrächte; es gast früh aus dem Inneren aus | **Anomalie** (19. Dezember 2026; als Setzung seit 12. Dezember) | 10 bar Xenon müssen nach Grünhafen. Einschläge liefern die Menge nicht (Weltkarte 5.22, blind bestätigt), und auch eine xenonreiche Galaxis erklärt nicht, warum Gestein so viel Edelgas festhält | Ein zweites Rätsel neben dem Leuchtkörper: Wie kam so viel Edelgas in den Stein? Möglicher später Fund |
| **Schwere Elemente** (U3): Platinmetalle und Uran/Thorium angereichert, **je Element gesetzt** | offene Setzung | trägt den Merkur-Kern mit Platinmetallen (P0) und die Wärme aus U+Th (P1) | Xenon gehört seit dem 19. Dezember nicht mehr dazu (F10). Ein gemeinsamer Faktor passt nicht: U 1–2·10³, Platinmetalle 2–6·10⁴ gegen CI (Frage 86) |
| **Wellen der Luftflut brechen tief** (Setzung W, L1) | Setzung (13. Dezember 2026) | Die thermische Flut trägt 0,008–0,26 W/m² nach oben; die Oberschicht hält das nur, wenn höchstens 0,009 % davon Dichten unter 10¹⁸ m⁻³ erreichen | nicht gerechnet, nur plausibel. Mit dem Spektrum oben belastbar bei 10¹⁸ m⁻³; ob W auch für 10¹⁹–6·10¹⁹ m⁻³ reicht, ist offen (Weltkarte, Eingangsliste) |
| **Atomarer Sauerstoff kühlt die Oberschicht** (L1) | Folge, keine freie Setzung | Das ferne UV spaltet O₂; der O strahlt Wärme ab | x(O) ≈ 2 % in den dünnen Schichten (bis ~10¹⁷ m⁻³), darüber fällt er mit der Dichte. Die Rate der Wiederverbindung mit Xenon als Stoßpartner ist unbekannt (Faktor 0,1–10) |
| **CO₂ nicht unter 0,3 %** (L5, L1) | Setzung (13. Dezember 2026) | CO₂ kühlt die Oberschicht mit; 0,1 % trägt 30–50 % weniger | – |
| **Vorrat an Oxidationskraft** (A1, L9): Karbonat und Wasser im Gestein, als Redox-Bilanz gezählt; das Material ist **trockener als CI-Chondrite** | Setzung (19. Dezember 2026; ersetzt „~3,5 % C“ vom 13. Dezember) | Jedes entweichende O₂ muss ein oxidierter Stoff bezahlen. Organischer Kohlenstoff ist selbst eine Senke, zählt also nicht | Zahl gerechnet 19. Dezember 2026: mit Wasser trägt CI-Kohlenstoff die 1-%-Luft bei Lava 0,3 kg/s ~1,4 Gyr; 0,5 Gyr brauchen bei Lava 3 kg/s 1,2 % C (Weltkarte A1, Frage 84). Sichtbare Folgen: **Kalk und Karst** in der Schale, **Schwarzschiefer und Graphit** aus begrabenem organischem Kohlenstoff |
| **Lava frisst wenig Sauerstoff** (P1, P3): ≲ 3 kg/s O₂ | Setzung (13. Dezember 2026) | Die Lava-Senke schwankt um den Faktor 20 (0,3–6 kg/s) | – |
| **Alter der dichten Luft** (A1): mindestens 0,5 Mrd a, höchstens so alt wie der Planet | Setzung (19. Dezember 2026; vorher „so alt wie der Planet“) | Mit 1 Mrd a trug die Luft nur mit CI-Kohlenstoff, Sauerstoff-Geschichte und kleiner Lava-Senke zugleich | Die Sauerstoff-Geschichte (niedrig bis vor ~300 Mio a) ist nicht mehr nötig, bleibt aber als Erzählung erlaubt |
| **Hydratgletscher fließen wie Eis** (L8): Dicke ~300 m | Setzung (19. Dezember 2026) | Hält die Luft bei ~10 bar, wenn höchstens ~3 % der Kugel über 0,35 km liegen (**Flächenregel** für den Gelände-Generator, 13. Dezember) | Die Physik spricht eher für dickere Gletscher (Hydrat ist zäher als Eis); dann schluckte das Hochland fast die ganze Luft |
| **Die kalte Schwester ist trocken** (F7) | Setzung (19. Dezember 2026, Wunsch des Spielers) | Schon ~80 m Wasser bänden ihr ganzes Xenon als Hydrat. Trocken wird sie ein neuer Planetentyp: wie ein Mars, aber größer und mit dichter Xenonluft | Aus dem nativen, wasserreichen Material (F10) wäre sie eher nass. Ein Grund in der Welt ist offen |

<a id="licht"></a>
## 3. Das Universum

- **Schwerkraft:** G ist 100-mal so stark wie in der Wirklichkeit. Planeten mit Erdschwere sind klein (Grünhafen 63,5 km), Sterne viel kleiner und leichter als die Sonne. Alle Massenskalen wandern mit G^−³ᐟ²: Das Wasserstoffbrennen beginnt schon bei ~25–35 Erdmassen.
- **Licht:** c ist das echte (entschieden 10. Dezember 2026, Frage 55). Atome und Chemie sind die gewohnten; im System spürt man c nicht.
- **Schwere Elemente:** Als Arbeitsannahme sind Platinmetalle und Uran/Thorium stark angereichert, je Element gesetzt (U3, [Abschnitt 2](#dehnungen)); Platin, Gold und seltene Erden sind viel häufiger. Das viele Xenon kommt nicht daher, sondern ist eine eigene Anomalie (F10).
- **Die Leiter der Körper:** Fusionssterne beginnen bei G = 100× bei ~25–35 Erdmassen. Der eigene Leuchtkörper liegt weit darunter – er ist keine Sorte Stern, sondern eine Ausnahme. Was die Nachbarsterne sind, ist offen (U1).

<a id="sonne"></a>
## 4. Der Stern: ein Leuchtkörper

**Die Anomalie** (entschieden 11. Dezember 2026, wie die Sonne in KSP): Das Licht dieses Systems kommt von einem Körper, der für einen Stern viel zu leicht ist – **2,96 Erdmassen**, wo ein Fusionsstern bei G = 100× mindestens 25–35 Erdmassen bräuchte.

- **Er leuchtet sonnenartig** (~5 500 K), hat einen Radius von ~15 700 km und steht ~0,75° am Himmel. Unter 200 nm strahlt er wie ein Körper von ~4 500 K (entschieden 19. Dezember 2026): ohne Chromosphäre ist sein UV schwach.
- **Er hat keine Korona:** kaum Röntgen-, Extrem- und fernes UV-Licht (unter ~145 nm ≲ 5·10⁻⁴ W/m² am Planeten, seit 19.12.2026), kaum Wind, keine aktive Jugend. Darum hält die Xenonluft (L1) – gezählt sind auch das fernere UV (es spaltet den Sauerstoff, und der atomare Sauerstoff kühlt) und die Wellen der Luftflut (sie müssen weit unten brechen: gesetzt, Frage 83).
- **Grünhafen** läuft in 2,41 Mio km Abstand mit **7 km/s** um ihn; ein Jahr dauert **25 Tage** (gewählt 11. Dezember 2026, Weltkarte 5.21).
- **Seine Energie:** In 1 Mrd a strahlt er ~0,3 % seiner Ruheenergie ab. Der Vorrat reicht, der Weg ist ein Rätsel (F5) – und damit ein großes Ziel der Forschung im Spiel: Wer seine Masse misst, merkt, dass er nicht sein dürfte.
- **Warum diese Anomalie:** Ein echter Fusionsstern ließe Grünhafen mit 40–46 km/s laufen. Reisen zwischen den Planeten kosteten dann mehrere km/s, und seine Korona bliese die Luft fort (Weltkarte 5.19, 5.20). Die alte Rechnung für den Fusionsstern steht in Weltkarte 5.12 und 5.17.

<a id="system"></a>
## 5. Das System

**Ein normal gebautes System** um den Leuchtkörper (ausgelegt 11. Dezember 2026, blind geprüft, Weltkarte 5.21): Die Planeten liegen weit auseinander und bekommen verschieden viel Licht, von heiß bis eisig – **ihre Vielfalt kommt aus der Temperatur**, dazu aus Stoff, Größe und Geschichte. Weil die ganze Galaxis reich an Xenon ist, kann jeder Felsplanet von Grünhafens Größe Xenonluft haben; was daraus wird, entscheidet der Abstand.

| Abstand (in a₀ = Grünhafens Bahnradius, 2,41 Mio km) | Körper | Kniff |
|---|---|---|
| 0,4 | **Glutstein**, klein, luftlos, dem Leuchtkörper gebunden | Seen aus Zinn, Gallium und Indium am Sonnenpunkt (800–1 000 K); Blei verdampft dort und liegt als Bleifrost auf der Nachtseite |
| 0,7 | **heiße Schwester** (Probe) | Grünhafen ohne Meer: das Wasser verdampft und entweicht in 0,25–8 Mio a, übrig bleibt eine trockene Wüste (~350–450 K); ohne Meer treibt die Luft die Drehung auf einen Tag von ~0,5–2 h. Bei ihrer Wärme verliert sie ihr Xenon: Sie trägt einen **sichtbaren Xenon-Schweif**, einen Lockruf am Himmel (entschieden 19. Dezember 2026, Frage 88; nicht gerechnet) |
| 1 | **Grünhafen** mit zwei Monden | ein kleiner Mond innerhalb der Synchronbahn (590–780 km), der fällt – in 0,04–60 Mio a bis zur Roche-Grenze, also jung oder winzig (**offen**); ein größerer bei ~3 000–4 600 km (stabil bis ~4 600–5 800 km) |
| 1,9 | **kalte Schwester** | ~205–255 K: Xenon regnet an Pol und Nachtseite, Seen aus flüssigem Xenon, Wassereis schwimmt darauf; die kalten Stellen halten den Druck bei ~3–5 bar (das gilt bei 187–200 K; Frage 76). Sie ist **trocken** (Setzung, 19. Dezember 2026, Frage 88): eine kalte Wüste wie ein Mars, aber größer und mit dichter Xenonluft. Schon ~80 m Wasser bänden ihr Xenon als Hydrat; warum sie trotz des nativen Materials trocken ist, ist offen |
| 2,6 | **Gürtel**, dicht | |
| 4,4 (Probeeinstellung) | **erster Riese**, kalter Mini-Neptun, 1,77·10²² kg | ein Eismond mit Ozean und Geysiren |
| 8,5 (Probeeinstellung) | **zweiter Riese** (Probe), kalter Mini-Neptun mit Ringen, 5,3·10²¹ kg (leichter als der innere, wie Saturn gegen Jupiter; nicht Saturn-artig in der Größe) | der ferne Zwerg als sein Mond, mit Xenonschnee |

- **Probekörper** werden gebaut und im Spiel ausprobiert; ob sie bleiben, entscheidet der Spieler danach.
- **Riesen sind tiefe Brunnen.** Bei G = 100× behält ein Gasriese die Fluchtgeschwindigkeit seines Vorbilds. Kopien von Saturn oder Jupiter wögen 3–11 % des Leuchtkörpers und störten das System; die Riesen sind darum **kalte Mini-Neptune** (höchstens 0,1 % des Leuchtkörpers; innen R 1 350 km, außen 900 km, an den Wolken 44–65 m/s², Flucht 9–13 km/s). Auf ihnen landet niemand, und in ihrer Luft zu bremsen hieße Eintritt mit 12–22 km/s. Man kommt hinein mit einer **Zündung tief im Schwerefeld** (~0,1 km/s) und zu den Monden mit Vorbeiflügen. **Probeeinstellung (13. Dezember 2026, Spieler, nach Weltkarte 5.25):** Die Riesen bilden ein Paar im Verhältnis von Jupiter und Saturn (Massenverhältnis 3,3), bei 4,4 und 8,5 a₀; bei 4 a₀ stünde die kalte Schwester auf 3:1. Ein Gasriese im Jupiter-Sinn wöge bei G = 100× 0,11 des Leuchtkörpers; diese hier haben nur 1–3 % Hülle aus Wasserstoff und Helium. **Zu prüfen:** kalte Schwester mit vielen Anfangswinkeln, 1 Mrd a, Reisekosten.
- **Luft nur auf großen Körpern.** Kleinere Körper als Grünhafen halten kein Xenon; Stickstoff und Methan hält kein kleiner Körper.

**Reisen** (G0, G1): Ins All geht es **mit dem Ballon**. Die erste haltbare Bahn liegt bei ~80–100 km Höhe, weil die Schwere nach oben stark fällt und die Luft weit hinausreicht. Vom Boden kostet sie eine kleine Rakete ~2,5–3,3 km/s, aus 8 km Höhe ~1,1–1,2 km/s; ein Wasserstoffballon von 17–19 m Durchmesser hebt 2 t dorthin und brennt in der sauerstoffarmen Luft nicht. Ab der Bahn kosten die Monde 0,24–0,27 km/s und die Landung (Weltkarte Nachtrag 7 E), die heiße Schwester ~0,6, die kalte ~0,85, der Gürtel ~2,2, die Riesen samt einem Mond 2,3–3,5 km/s (5.26); Glutstein (~3,5, mit Vorbeiflug an der heißen Schwester 2,8–3,2) ist ein Ziel der späten Stufe. Wer ohne Ballon vom Boden startet (2,2–3,3), hat vom Rahmen von 3–4 km/s kaum mehr als die Monde übrig – das ist möglich und eine Meisterleistung des Baus, aber nicht der Weg des Anfangs. **Alle diese Zahlen gelten für den Hinweg.** Mit Rückweg kosten die kalte Schwester ~3,6 km/s (mit einem Ballon für den Start dort) oder ~5,4 (ohne), der Gürtel ~4,4, ein Riese samt Mond ~4–6,5, Glutstein ~6–7 – **der Rahmen gilt für den Hinweg** (entschieden 19. Dezember 2026, Frage 87). Der Rückweg ist eine eigene Bauaufgabe: Der Ballon wird zum Modul für den Rückweg von Körpern mit Xenonluft, Stufen und Tanks bleiben am Ziel, später tankt man vor Ort. Glutstein ist ohne Tanken eine Reise ohne Rückkehr. Heim geht es billig, aber nicht umsonst: Der Eintritt in Grünhafens Luft verlangt einen engen Korridor und einen Hitzeschild – der Stoß in Xenon wird schon bei 2 km/s 7 000–12 000 K heiß und leuchtet. Ein Flug zu den Schwestern dauert 10–22 Tage, zum ersten Riesen ~56, zum zweiten ~130 Tage (Probeeinstellung 4,4 und 8,5 a₀), Startfenster zu den Schwestern alle ~5–6 Wochen, zu den Riesen alle ~4 – darum der Zeitraffer ([Zeit](#zeit)).

Die alten Körper (Glutstein, Dünenkamm, Frostkern, Salzlauf, Ringfels, Kiesel) waren für G = 1000× gebaut; ihre Ideen sind in die Liste eingegangen. Die alten Zahlen stehen in [Archiv 2, 13.17–13.24](weltenbau-archiv-2.md#stand).

<a id="gruenhafen"></a>
## 6. Grünhafen

**Bau.** Bei 63,5 km und Erdschwere hat Grünhafen die Dichte der Erde, aber im Zentrum nur 1,7 GPa Druck – fast nichts wird zusammengedrückt. Darum steckt viel Metall darin: ein **Merkur-artiger Kern** aus Eisen-Nickel mit 10–30 % Platinmetallen (61–68 % der Masse), darüber nur **15–20 km Gestein** (P0). Das Gestein ist reich an Uran und Thorium (25–45 ppm U, Th/U ≈ 4).

**Wärme und Landschaft.** Der Wärmefluss liegt im Mittel bei 0,25–0,4 W/m² (P1), aber ungleich verteilt:
- Eine **vulkanische Provinz im Meeresbecken** (15–30 % der Fläche, 0,7–1,3 W/m²) schmilzt nass auf: Begrabene Karbonate und Sedimente senken dort die Schmelztemperatur. Sie liefert CO₂ nach (P3).
- Das **alte Hochland** ist trocken und kühl (0,05–0,15 W/m²) und bewahrt **Gesteine von ~800 Mio a** – keine alten Landschaften (Erosion 1–8 km), aber alte Minerale, oft in Schluchten angeschnitten (F8).
- **Datierung** ist leicht (viel U, Th, Pb), aber Zirkon ist durch Strahlung amorph; datiert wird über Monazit, Baddeleyit, Titanit. K-Ar und Spaltspuren datieren die Hebung – selbst ein Spielthema.

**Geschichte.** Der Planet ist ~1 Mrd a alt. **Die dichte Luft ist mindestens 0,5 Mrd a alt, höchstens so alt wie der Planet** (entschieden 19. Dezember 2026, Weltkarte A1): Das Xenon steckte im Entstehungsmaterial und gaste früh aus; ohne Korona und aktive Jugend des Sterns blieb es. Mit der Luft kamen das Meer und das Leben früh. Das Meer **schwindet** aber: Der Sauerstoff der Lebenden entweicht, und das Wasser wird dabei verbraucht (0,4–1,2 Mrd a, L4); früher gab es viel mehr davon. Was die Luft so lange hält, ist ein Vorrat an Oxidationskraft im Gestein (Karbonat und Wasser, L9) und das Meer; die Redox-Bilanz ist im Weltblatt festzuhalten.

**Luft.** ~10 bar, 99 % Xenon, 1 % O₂ (10 kPa), wenig CO₂ (L0). Xenon ist ein Edelgas: schwer (58 kg/m³ am Boden), träge, im Infraroten durchsichtig. Der Schall läuft ~170 m/s, die Skalenhöhe ist ~1,9 km, die Troposphäre nur ~2–2,5 km dick (L2). Gelände einige hundert Meter hoch ist schon zehn Grad kälter; an der Tropopause können **Xenonwolken** stehen (L3, noch zu rechnen). O₂ und CO₂ sind keine Vorräte, sondern **Flüsse**: Jedes Molekül bleibt nur ~10⁵ a, dann ist es ins All entwichen; Leben und Provinz liefern laufend nach (L9).

**Berge.** Über ~0,3–0,5 km (Hydratgrenze) werden Regen und Schnee zu Xenon-Hydrat: Hochland trägt Hydratgletscher, die sich unten wieder auflösen und wie Eis fließen, ~300 m dick (Setzung, 19. Dezember 2026); höher als ~2 km (feucht ~2,1–2,7 km) kondensiert Xenon aus der Luft – **flüssig**, denn dort ist es noch 176–186 K, über dem Tripelpunkt von 161 K: Gipfel stehen in Xenonnebel und tragen Xenontau (sofern die Luft dort so kalt wird; das hängt an der Tropopause, noch nicht gerechnet). Damit die Luft bei 10 bar bleibt, liegt nur ein kleiner Teil der Kugel (~3 %) über der Grenze (Frage 85).

**Klima.** Warm: im Mittel 305–320 K (L5). Die dichte Luft verteilt die Wärme in Stunden, Tag und Nacht unterscheiden sich nur um 2–5 K. **Kälter darf es nicht werden:** Unter ~290 K an der Meeresoberfläche bildet sich **Xenon-Hydrat**, ein Eis aus Wasser und Xenon, das schwerer als Wasser ist, absinkt und die Luft aus dem Himmel zieht (L8, gemessen). Hochland über ~0,3–0,5 km liegt schon unter der Hydratgrenze und kann zur Senke werden (Hydratgletscher); die ganze Luft passt in 140–320 m Hydrat über dem Land (30–70 % der Fläche). Wie hoch Berge sein dürfen, ist darum offen (Frage 85).

**Meer und Land.** Das Meer ist **flach** (entschieden 11. Dezember 2026): Becken auf 30–70 % der Fläche, im Mittel ~180–400 m tief (M1, korrigiert). Das hält den Tag ([Drehung](#zeit)) und gibt viel warmes, helles Flachwasser für Riffe. Wie groß Meer und Inseln genau sind, ist offen (Frage 68). Die Oberfläche ist jetzt ~50 700 km² – hundertmal so groß wie im alten Spiel.

<a id="zeit"></a>
### Drehung und Zeit

- **Eigene Drehung, Tag 4–6 h** (P2, entschieden 11. Dezember 2026). Der leichte Leuchtkörper hebt nur schwache Gezeiten im Gestein; eine Drehung aus der Entstehung überlebt das Planetenalter. **Aber die dichte Luft treibt die Drehung schneller:** Die Tageswärme hebt eine Druckwelle, die den Planeten antreibt, und ohne Gegenhalt läge der Tag nach 300 Mio a bei ~1 h (blind geprüft, Weltkarte 5.20). **Den 4–6-h-Tag hält das Meer**, wenn es flach ist: Seine langsamste Schwingung (~2–3 h) bremst genau so stark, wie die Luft antreibt – ein Gleichgewicht wie bei der Venus. Der Tag ist damit eine Folge der Meeresform. Ob Grünhafen vor- oder rückwärts dreht, ist frei.
- **Ein Jahr dauert 25 Tage**, also 100–150 Tage Grünhafens. Jahreszeiten sind unwahrscheinlich: Die Gezeiten treiben die Achse Richtung 0° oder 180° (5.20).
- **Zeit:** Die Spielzeit ist die echte Zeit; der Spieler kann sie raffen (Z1).

<a id="leben"></a>
## 7. Leben

Was aus dem bisherigen Weltenbau trägt (neu formuliert für Xenon, 10 bar, Tag 4–6 h):

- **Der Atem der Lebenden.** O₂ bleibt nur ~10⁵ a in der Luft, dann ist es entwichen. Wer den Sauerstoff misst, misst die laufende Photosynthese – den Atem der Biosphäre, nicht einen Vorrat. Die Biosphäre ist **keine Lage, sondern eine Leistung**.
- **Stickstoff ist Gestein.** N₂ hält auf Grünhafen nicht (Weltkarte 5.16); Stickstoff gibt es nur aus der Verwitterung (Nitrat, Ammonium). Leben ist **stickstoffbegrenzt**, jedes Eiweiß ein Bergbauprodukt; wer Stickstoff fängt, gewinnt (fleischfressende Pflanzen, enge Kreisläufe).
- **Das Meer ist die größere Hälfte.** Riffe in warmen, hellen Flachmeeren sind der Höhepunkt: Licht, Wärme, Sauerstoff und Kalk zusammen. An Hydrothermalquellen lebt ein **Quellnetz** ohne Licht.
- **Warmblüter** an Land und im Meer (Frage 60). 10 kPa O₂ reichen mit **Vogellungen** und weiten Atemwegen (B7); die dichte Luft macht das Atmen mühsamer.
- **Die Bewohner** passen in den Anzug: zwei Beine, zwei Arme, aufrecht. Wer genau im Anzug steckt, ist offen.

**Was nicht mehr gilt:** Minutentage und Minutentakte (der Tag dauert jetzt 4–6 h), „grün ist eine Eisenlinie“ (das Spektrum ist sonnenartig, kein Linienspektrum – welche Farbe Pflanzen haben, ist neu zu fragen, Frage 67), die Inselregel mit alten Flächen.

**Neu durch den 4–6-h-Tag:** Tag und Nacht von je 2–3 Stunden – ein schneller Rhythmus, aber kein Minutentakt. Wie sich Pflanzen und Tiere darauf einstellen, ist offen.

**Offen und eng (B9):** Meer und Leben sind höchstens so alt wie die dichte Luft, also bis ~1 Mrd a (entschieden 12. Dezember 2026; vorher ≤ ~300 Mio a). Reicht das für Aliens mit Kultur und Technik? Panspermie bringt Mikroben, keine Zivilisation; sie ist beim Leuchtkörper möglich, weil Auswurf der Nachbarplaneten mit ~1,3–1,5 km/s eintrifft und die dichte Luft ihn bremst (Weltkarte 5.22). Und woher kommt Stickstoff überhaupt in nennenswerter Menge? Frage 66.

<a id="gesellschaft"></a>
## 8. Gesellschaft und Technik ohne Feuer

- **Klein, verteilt, am Meer.** Ein Volk von Seefahrern; Boote sind älter als die Raumfahrt. Es hat das dichte Ökosystem nicht verdrängt. Welche Ordnung es hat, legt die Physik nicht fest.
- **Kein Feuer an offener Luft** (T1, entschieden 11. Dezember 2026): Bei 1 % O₂ erwärmt eine Flamme die Luft nur um ~200 K. Das prägt alles:
  - **Energie** kommt aus Sonne, Wasser, Wind, Federn – und aus **Strom**.
  - **Metall** über Sonnenöfen und Elektrolyse; Platin und Gold sind häufig, Eisen ist Arbeit.
  - **Kochen, Wärme, Licht** ohne Flamme – in einer warmen Welt ohnehin wenig nötig.
  - **Verbrennen geht nur geschlossen**, mit mitgeführtem Sauerstoff.
- **Raumfahrt:** Die Kreisbahngeschwindigkeit am Boden ist 0,79 km/s, die erste haltbare Bahn liegt in 80–100 km Höhe; durch 10 bar Luft kostet sie vom Boden 2,5–3,3, ab Ballon 1,1–1,2 km/s. **Raketen tragen ihren Oxidator ohnehin** – Feuerlosigkeit trifft sie nicht. Naheliegend (Vorschlag, nicht entschieden): Sonnenstrom spaltet Wasser in Wasserstoff und Sauerstoff, also genau den Treibstoff einer Rakete. Fluggeräte in der Luft fliegen elektrisch oder mit Federkraft; Ballone tragen mit Sonnenwärme oder leichtem Gas.
- **Offen:** der genaue Weg vom Handwerk zur Rakete (Frage 69), und was es für eine Kultur heißt, nie ein offenes Feuer gekannt zu haben.

<a id="anfang"></a>
## 9. Der Anfang: Wissenschaft von innen

Entschieden am 8. Dezember 2026, Grundsätze unverändert:

- **Sie fliegen, bevor sie verstehen.** Raketenbau ist Handwerk wie Segeln: Erfahrung, Tabellen, Weitergabe. Man weiß, *dass* es geht, und lange nicht, *warum*.
- **Die Sprache der Funde (Stilregel):** Alle Texte sprechen **von innen**. Kein Vergleich mit einem anderen Universum, nie „Erde“, nie „bei uns“, nie „anders als normal“. Namen beschreiben, was man sieht und fühlt. Maße bleiben m, s, kg, K. Die Simulation bleibt ehrlich; nur die Texte und Instrumente sind früh.
- **Das Notizbuch ist das erste Instrument.** Seiten entstehen aus Beobachtungen; die ersten sind banal, die letzten erschüttern die Welt.
- **Was sie wissen, vermuten und nicht wissen** wird für die neue Welt neu geschrieben. Kandidaten für Funde, die die Welt erschüttern: *Die Luft ist ein einziges schweres Gas* · *der Sauerstoff ist jung* · *der Stern ist zu leicht, um zu leuchten* · *Grünhafen hatte einmal viel mehr Wasser* (das Meer schwindet, weil der Sauerstoff entweicht) · *ein Mond ist gefallen und liegt als Staub und Schutt im Gestein* (Gestein aus der Zeit, als Kiesel oder ein Vorgänger entstand oder zerbrach).
- **Der Hüpfer** (Kapsel mit Feuerwerk) bleibt zurückgestellt ([plan.md](plan.md)). Feuerwerk geht auch ohne Luft – es trägt seinen Oxidator selbst (Salpeter); dass Salpeter Stickstoff braucht, macht ihn auf Grünhafen kostbar.

Die alte Fassung mit den Zahlen von Kopernikus steht in [Archiv 2, 13.9](weltenbau-archiv-2.md#anfang).

<a id="fragen-welt"></a>
## 10. Offene Fragen zur Welt

Die Nummern laufen weiter; beantwortete und überholte Fragen 1–62 stehen in [Archiv 2, Abschnitt 12](weltenbau-archiv-2.md#fragen-welt). Die Fragen zum Spiel stehen in [plan.md](plan.md#fragen).

| # | Frage | Stand | Karte |
|---|---|---|---|
| 63 | Woher kommen die schweren Elemente? (In der Weltkarte 5.11/5.15/5.16 hieß „Frage 63“ noch „Woher kommen 10 bar Radon?“ – das ist jetzt Frage 65.) | offen; U3 trägt seit 19. Dezember 2026 nur noch Platinmetalle und U+Th, je Element gesetzt (Frage 86 in [plan.md](plan.md#fragen)); Xenon ist eine eigene Anomalie (F10) | U3 |
| 64 | Wie sieht das System um den Leuchtkörper aus: welche Körper, wo, welche Monde, welcher Kniff je Körper? | **entschieden 11. Dezember 2026** ([5](#system)): sieben Körper samt Gürtel, heiße Schwester und zweiter Riese als Probe; Ballonstart. blind geprüft (Weltkarte 5.21); **Riesen als Probeeinstellung 13. Dezember 2026: 4,4 und 8,5 a₀, 1,77·10²² und 5,3·10²¹ kg (5.25)**; offen: kleiner Mond, Wasser der kalten Schwester, Luft der heißen Schwester | F7, G0, G1 |
| 65 | Wie kommen 10 bar Xenon nach Grünhafen? | **entschieden 12. Dezember 2026: natives Xenon**, seit 19. Dezember 2026 als **Anomalie** geführt ([Abschnitt 2](#dehnungen)): Material mit 120–460× dem Xenon solaren Gesteins; Einschläge können es nicht liefern (5.22 blind). Folge: es gast früh aus | F10 |
| 70 | Wie alt ist die dichte Luft, nachdem Xenon und Stern sie nicht mehr begrenzen? | **entschieden 19. Dezember 2026 (Spieler): mindestens 0,5 Mrd a, höchstens so alt wie der Planet** (vorher, 12. Dezember: so alt wie der Planet). Getragen von einem Vorrat an Oxidationskraft (Karbonat und Wasser, Redox-Bilanz, Material trockener als CI) und Lava ≲ 3 kg/s; die Sauerstoff-Geschichte (niedrig bis vor ~300 Mio a) ist erlaubt, nicht nötig. Ein Dauerstrom von außen trägt nicht (5.24). Funde: „früher mehr Wasser“, „Mondschutt im Gestein“, Kalk und Karst, Schwarzschiefer und Graphit. Offen: die Redox-Bilanz als Zahl (Frage 84), Wirkung des schwindenden Meeres auf den Tag (P2); ob Tiere mit Vogellungen erst seit ~100–300 Mio a leben, hängt daran, ob die Sauerstoff-Geschichte bleibt (B9) | A1 |
| 66 | Reicht die Zeit (bis ~1 Mrd a seit der dichten Luft) für Aliens mit Kultur – und woher kommt Stickstoff? | offen, Rang 3 | B9 |
| 67 | Welche Farbe haben die Pflanzen unter einem sonnenartigen Stern in 10 bar Xenon? | offen | B4 |
| 68 | Wie viel Meer, wie tief, wie groß die Inseln bei 63,5 km? | **teils entschieden (11. Dezember 2026): flach**, damit es den 4–6-h-Tag hält: ~180–400 m im Mittel (Becken auf 30–70 % der Fläche) oder ~30–60 m (fast überall Meer). Das alte Spiel hatte 42 % Meer, 86 m tief | P2 |
| 69 | Wie kommt eine Kultur ohne Feuer zu Metall, Strom und Raketen? | offen | T1 |

<a id="fahrplan"></a>
## 11. Fahrplan

Der aktuelle Fahrplan mit Phasen und Fertig-Kriterien steht in [ROADMAP.md](ROADMAP.md). Der Text unten ist der Stand vom 11. Dezember 2026.

Die Reihenfolge folgt der [Rangliste der Weltkarte](weltkarte.md). **Zuerst** (Nachtrag 7, 13. Dezember 2026) drei Abschätzungen, die tragende Setzungen kippen können – Heizung der Oberschicht, Kohlenstoff mit Lava-Senke, Hydrat an Land (Fragen 83–85) – und das Weltblatt der neuen Welt in Code. Bisher: das System um den Leuchtkörper (64) ist ausgelegt und blind geprüft, vier Punkte sind offen; dann die Ankunft des Xenons (65) und die Zeit für das Leben (66), dann Luftalter (70), Kohlenstoff, Leuchtkörper und Klima als Zahlen ins Weltblatt. Gesellschaft, Technik und der Anfang werden neu geschrieben, wenn System und Leben stehen. Jede Antwort mit Zahlen kommt in die Weltkarte und ins Weltblatt; jede Dehnung in [Abschnitt 2](#dehnungen).
