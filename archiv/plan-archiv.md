# Oliversum – Plan-Archiv

Fassung des Plans bis zum 11. Dezember 2026 (Code-Version 0.6.68), ausgelagert aus [plan.md](plan-2026-12-26.md), als die Welt neu entschieden wurde. **Nichts hier gilt als Tatsache.** Die Texte beschreiben die alte Welt (G = 1000×, Grünhafen R 6,35 km bei der Standardgröße Kopernikus, 1 bar Schwerluft aus Radon, Sonnentag 20 min, die Sonne als Glutkörper, Feuer an offener Luft, Raumfahrt mit 250 m/s Bahngeschwindigkeit) oder ältere Stände des Spiels. Sie stehen hier wörtlich, damit nichts verloren geht.

Was gilt: das Spiel in [plan.md](plan-2026-12-26.md), die Erzählung der Welt in [weltenbau.md](../weltenbau.md), die tragenden Zahlen und ihr Prüfstand in [weltkarte.md](weltkarte.md). Die alte Welt selbst steht in [weltenbau-archiv-2.md](weltenbau-archiv-2.md) und [weltenbau-archiv.md](weltenbau-archiv.md).

Links in diesem Archiv zeigen auf plan.md, wenn der Abschnitt dort weiter besteht, sonst auf eine Stelle in diesem Archiv. Links auf den Weltenbau zeigen auf dessen alte Fassung (weltenbau-archiv-2.md). Die Zeilennummern im Anhang beziehen sich auf ältere Fassungen von plan.md.

## Inhalt

- [1. Kopf und Versionschronik](#kopf)
- [2. Aus 1 und 1b: alte Fassungen](#alt-1)
- [3. Aus 2: alte Entscheidungen](#alt-2)
- [4. Aus 3: alter Maßstab und das System in Zahlen](#alt-3) · [System in Zahlen](#zahlen)
- [5. Aus 4 und 5: Bahnen, Delta-v, Propeller, langsame Zeit, Hüpfer](#alt-5) · [Hüpfer, alte Werte](#huepfer-alt)
- [6. Aus 6 bis 9](#alt-6)
- [7. Aus 10: alte Reihenfolgen und Einträge](#alt-10)
- [8. Aus 11: alte Prüfregel](#alt-11)
- [9. Beantwortete und überholte Fragen zum Spiel](#fragen-archiv)
- [10. Anhang (vorläufig): Bereinigung Spiel ↔ Code](#bereinigung)
- [11. Versionschronik aus dem README](#readme-chronik)

<a id="kopf"></a>
## 1. Kopf und Versionschronik (bis 0.6.68)

Stand: 11. Dezember 2026 (**Version 0.6.68**: erste Testversionen der langsamen Zeit – Auto „Rumpler“, Ballon, Frühflugzeug „Libelle“, dazu Parkplatz und Ballonplatz am Weltraumcenter ([Abschnitt 5](plan-2026-12-26.md#schiff)); **0.6.67**: echtes c (Frage 55), Radondaten belegt und die Luft blind geprüft – die Radon-Decke liegt nach der gemessenen Dampfdruckkurve bei 2,87 km ([Weltkarte](weltkarte.md) 5.1); **0.6.66**: die ASR-Luft im Code – 1 bar, Schall 144 m/s, feuchte Adiabate, Radon-Decke, der Falke spürt die echte Dichte; seit 0.6.60 mit dem alten Schild als Geländeprovinz, dem Höhen-Klick und den Wolken standardmäßig aus; Grünhafen hat jetzt 42 % Meer und 724-m-Gipfel ([13.31](weltenbau-archiv-2.md#see), [13.33](weltenbau-archiv-2.md#vulkane)); gebaut sind Wind, Atmosphären, Wolken, Temperatur je Körper, Klang, Jet-Windprofil, HUD – und seit 0.6.59 das **neue Kopernikus-System**: Sonne ×100, Bahnen ×4,642, Ringfels ×2, der Ozeanplanet Salzlauf mit Ringen und drei Monden, Dämmer rückwärts ([13.23](weltenbau-archiv-2.md#stand), [13.24](weltenbau-archiv-2.md#aussenguertel)). Alle Zahlen an einer Stelle: [das System in Zahlen](#zahlen).)

> **Weltenbau ausgelagert (11. Dezember 2026, Wunsch des Spielers):** Die Gesetze des Universums (früher Abschnitt 0, 13 und 14), die offenen Fragen zur Welt und der Anhang mit den Widersprüchen stehen jetzt in [weltenbau.md](../weltenbau.md); die tragenden Werte und ihr Prüfstand in [weltkarte.md](weltkarte.md). Die Abschnittsnummern (13.x, 14) und die Nummern der Fragen bleiben gleich, damit alle Verweise stimmen. plan.md beschreibt nur noch das Spiel.

<a id="alt-1"></a>
## 2. Aus 1 und 1b: alte Fassungen

**Idee:**

Ein kleines Sonnensystem zum Erkunden im Browser, in 3D. Eine Sonne, dicht darum kreisende kleine Planeten und Monde, ein VTOL-Raumschiff. Man startet auf einem erdähnlichen Heimatplaneten, hebt ab und fliegt überall hin: auf andere Planeten, in Umlaufbahnen, durch das ganze System. Schiffe baut man selbst, wie in KSP, aber mit der ehrlichen Physik dieser Welt. **Der Anfang ist langsam:** zu Fuß, mit dem Auto, dem Boot, einem Ballon und einem frühen Flugzeug; Raketen kommen später ([13.9](weltenbau-archiv-2.md#anfang)).

**Bewusst nicht dabei:** Zeitschleife, Sonnenexplosion, Alien-Geschichte und Kämpfe.

**Seele, Lockrufe und Kerne:**

  - **Wissen dient als Lockruf, nicht als Rätsel.** In Outer Wilds war irgendwann unklar, wo und wie man die Lücken im Logbuch füllt. Deshalb: Orte, die man von Weitem sieht oder per Scanner findet und die schwer zu erreichen sind (ein Geysir auf Frostkern, ein Bogen im Ring, ein Wrack). Das Logbuch zeigt *Orte* („gesehen, nie gelandet“) statt logischer Lücken. Man weiß immer, **wohin**, nur nicht **wie**.

| Kern | Was er ist | Bewertung |
|---|---|---|
| Astronaut Quests | halb kleines System, überall kleine Basen, vielleicht Menschen, denen man mit Rohstoffen und Treibstoff hilft | passt als Beiwerk zum Heimatsystem; im Multiversum ist man allein |

**1b, Satz und Säule 2:**

**In einem Satz:** Ein stilles KSP in einer kleinen, dichten Welt, deren Gesetze das Rätsel sind. Man fliegt ein Schiff, das man nicht gebaut hat, und der Lohn für das Können ist, die Welt zu verstehen.

2. **Eine Welt mit Gesetzen** (das hat keines der anderen vier Spiele): Alles folgt aus *einer* Entscheidung – klein und 1000-fach schwer. Daraus die schwere Luft (stabiles Radon aus dem Uran, Schall 144 m/s, der Falke über dem Grund fast überall im Überschall, Schnee auf den Gipfeln über warmem Meer), der Tag von 20 Minuten, der rückwärts drehende Grünhafen, der hängende Mond, die warme, radioaktive Kruste ([13](weltenbau-archiv-2.md#weltenbau)). Die Kohärenz **ist** der Inhalt, nicht die Kulisse.

**1b, Vergleich (Zeilen der alten Tabelle):**

| | **Oliversum** (gebaut) | **Benweltall** (gebaut) | **Frontier** (Konzept) | **KSP** | **Outer Wilds** |
|---|---|---|---|---|---|
| Welt | Heimat 12,7 km, äußerste Bahn ~290 km | Heimat 600 km, großes System | Körper 3–5 km, System bis ~800 km | Kerbin 600 km, echtes System | ~10 km, 22 Minuten |
| Fortbewegung | Auto, Boot, Ballon, Frühflugzeug, später Raketen | Rakete, SSTO | zu Fuß, Schiff, Pulsantrieb | Rakete, Flugzeug, Rover | zu Fuß, Jetpack, Schiff |

**1b, Bauen und langsamer Anfang:**

**Das Bauen gehört zu Oliversum** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Der Spieler baut seine Schiffe **selbst, wie in KSP** – Teile, Masse, Schub, Treibstoff, Schwerpunkt. Das ist kein Widerspruch zu „Oliversum = fliegen“, es ist derselbe Gedanke von der anderen Seite: **Ein Schiff gut zu bauen heißt, die Physik dieser Welt zu verstehen.** Wer baut, rechnet mit 7,7 kg/m³ Luft (seit Frage 59; vorher 2,8) und 250 m/s Bahngeschwindigkeit; wer fliegt, merkt, ob es stimmt. Der Unterschied zu Benweltall ist nicht das Bauen, sondern die Physik: Dort ist die Montagehalle arcade (keine Massen, kein Delta-v), hier wiegt jedes Teil. Der Unterschied zu KSP ist das Ziel: **besteigen, nicht besiedeln** – keine Kolonien, keine Produktionsketten, keine Wirtschaft.

- Bauen scheitert **lehrreich**: zu wenig Schub, Schwerpunkt vor dem Auftrieb, Tank zu klein, Triebwerk atmet keine Luft. Jeder Fehlversuch ist eine Messung (siehe [stufen/erkundung.md](../stufen/erkundung.md), „Wie das Spiel merkt, dass man verstanden hat“).
- Der **Falke bleibt** das erste, fertige Schiff – und vorerst das Startfahrzeug, weil man mit ihm die anderen Planeten und Monde gut erproben kann. Gebaut wird danach.

**Der langsame Anfang gehört dazu** (8. Dezember 2026, Wunsch des Spielers). Mit dem Falken fühlt sich Grünhafen klein an: 250 m/s Bahngeschwindigkeit, 12,7 km Durchmesser, in Minuten umrundet. Wer aber **langsam** ist, sieht, wie groß er schon ist. Darum ist der Anfang nicht ein schwaches Raumschiff, sondern eine **Epoche**: zu Fuß, mit dem **Auto**, dem **Boot**, einem **Ballon** und einem **frühen Flugzeug** (Wright-Brüder-Look) – und **Raketen und Raketensessel kommen erst später**. Dafür bekommt das Weltraumcenter zwei neue Orte: einen **Hafen für Boote** und einen **Parkplatz für Autos** (dazu ein Ballonfeld; die Startbahn bleibt für Flugzeuge, der Hangar für Schiffe).

- **Reihenfolge:** Der Erkundungs-Test läuft vorher billig mit dem Falken; danach kommt die langsame Zeit in kleinen Schritten (Weiterarbeiten 5). Solange bleibt der Falke das Startfahrzeug, weil man mit ihm die anderen Körper gut erprobt.

**1b, Grenze zu Frontier:**

Daraus folgt die Grenze, die am leichtesten verwischt: **Oliversums Wissen ist Physik, nicht Katalog.** Frontier sammelt Arten, Kristalle und Baupläne; Oliversum misst Gesetze – wie schwer die Luft ist, warum der Mond hängt, warum die Sonne ohne Brennstoff leuchtet, warum der Schall so langsam ist. Funde schalten hier keine Macht frei, sondern **bessere Instrumente** ([stufen/erkundung.md](../stufen/erkundung.md)); was gebaut wird, entscheiden Rohstoffe und Handwerk (Stufe 8). Sonst wäre Oliversum „Frontier mit Bahnen“, und Frontier ist das Spiel, das dafür entworfen ist.

**1b, Was es nicht ist (alte Zeile):**

1. Es ist still, man ist allein, und niemand sagt, was zu tun ist.

<a id="alt-2"></a>
## 3. Aus 2: alte Entscheidungen

**Die alte Entscheidungstabelle:**

| Thema | Entscheidung |
|---|---|
| Engine | Three.js, nicht Phaser (Phaser ist 2D) |
| Projekt | eigenes Repository `oliversum`, getrennt von der Spielesammlung. Das fertige Spiel kann dort trotzdem als Kachel erscheinen. |
| Plattform | Browser, Desktop mit Maus und Tastatur, seit 0.6.36 auch Telefon und Tablet mit Touch (quer gehalten), Gamepad optional. Ein späterer Umzug (etwa nach Godot) ist möglich, wenn Spielmechanik, Look und Seele klar sind; Auslöser in [Abschnitt 9](plan-2026-12-26.md#godot). |
| Grafikstil | **C – Halbrealistisch**: feine Oberflächen, metallisches Schiff, Lichtstreuung am Planetenrand, schwarzer Weltraum mit dichtem Sternenhimmel, technisches HUD mit dünnen Linien |
| Schwerkraft | Einflusssphären („patched conics“) wie in KSP. Es zieht immer genau ein Körper. |
| Planetenbahnen | feste Kepler-Bahnen (Ellipsen mit Neigung, seit 0.6.5), exakt aus der Zeit berechnet. Monde kreisen um ihren Planeten (Kiesel seit 0.6.0). Seit 0.6.21 drehen sich die Körper um sich selbst, Tag und Nacht inklusive ([Drehung](plan-2026-12-26.md#drehung)). |
| Maßstab | echter Maßstab, auch in der Systemansicht. Ring und eigenes Symbol halten jeden Körper sichtbar. |
| Spielmodi | *Standard*: ein von Hand gepflegtes System. *Multiversum*: System und Planeten aus einem Seed, mit Schlössern für Werte, die fest bleiben sollen. Die Systeme können als ferne Inseln zum selben Universum gehören (Abschnitt 1a). Der Generator kommt früh als Werkzeug, die Trennung der Modi im Menü erst später (Abschnitt 10). |
| Zu Fuß | **vorgezogen** (7. Dezember 2026): Astronaut mit Jetpack. Erst er macht kleine Monde, Asteroiden und Orte zu Fuß sinnvoll. |
| Treibstoff | begrenzt, **etwa 1 900 m/s** mit der Rakete (seit 0.6.16 für die Standardgröße Kopernikus, vorher 1 200 m/s; [offene Fragen 2 und 11](plan-2026-12-26.md#fragen)). In Luft atmen die Triebwerke und sind etwa zehnmal sparsamer. Aufgetankt wird gelandet auf dem Landeplatz daheim und auf den **Landestationen** von Dünenkamm und Frostkern (0.6.16). Stationen mit eigenem Vorrat, Sammeln und Herstellung kommen später. |
| Schiff | **Falke** ist das Hauptschiff und vorerst das Startfahrzeug. Das Schiff ist immer starr, nichts wankt. Biegen und Brechen unter Last vielleicht später. **Entschieden am 8. Dezember 2026: Der Spieler baut seine Schiffe selbst, wie in KSP** (Frage 31), ohne Kolonien und Wirtschaft. **Der Anfang ist langsam** (Frage 33): Auto, Boot, Ballon, Frühflugzeug, dann erst Raketen (Frage 32); die Kapsel „Hüpfer“ ist der letzte Schritt dieser Zeit ([13.9](weltenbau-archiv-2.md#anfang)). |
| Reisen zwischen Sternen | **nur langsamer als das Licht**, kein Warp, kein Sprungtor (Abschnitt 1a). |
| Sprache | **TypeScript** für das Spiel. Die Mockups bleiben JavaScript. |

**Beschlüsse vom 8. Dezember 2026, Zeilen der alten Welt:**

| Thema | Beschluss | Wo |
|---|---|---|
| Meer | **42 % Wasser** (`landBias` −0,08, Frage 34); an Land etwas weniger Arten, **im Meer deutlich mehr** (Riffe, Schelfe, Schichtung) | [13.4](weltenbau-archiv-2.md#leben), [6](plan-2026-12-26.md#oberflaechen) |
| Schwerluft | **Anomalös stabiles Radon** (222 u) aus dem Zerfall von Uran – die Luft des **ganzen Universums**; Grünhafen: 1 bar, 20 % O₂, Schall 144 m/s. Ohne sie hält kein Körper Luft, erst ab etwa 90 km Radius | [13.13](weltenbau-archiv-2.md#luftchemie), [13.10](weltenbau-archiv-2.md#schwerluftuniversum), Fragen 35, 59 |
| Atmosphären | Die Skalenhöhen im Spiel folgen 222 u (Grünhafen seit 0.6.66: 184 u mit O₂, 293 K, 1 350 m) und der **Bodentemperatur** jedes Körpers (Grünhafen 293 K seit 0.6.66, Glutstein 500 K, Dünenkamm 200 K, seit 0.6.54; Dämmer 90 K, aber Staub statt Gas); Dämmer hat keine Luft, nur eine Geysir-Hülle | [13.10](weltenbau-archiv-2.md#schwerluftuniversum) |

<a id="alt-3"></a>
## 4. Aus 3: alter Maßstab und das System in Zahlen

**Die alte Größentabelle (Maße von Groß):**

Alle Zahlen sind Startwerte und werden beim Spielen nachgestimmt.

| Größe | Wert |
|---|---|
| Sonne | Radius 10 000 m, GM = 5,64 · 10¹⁰ m³/s² (seit 0.6.59; kein gewöhnlicher Stern, [Abschnitt 13.2](weltenbau-archiv-2.md#sonne)) |
| Planeten | Radius 1 000–3 000 m, Oberflächenschwerkraft 5–12 m/s² |
| Monde, Kometen, Brocken | Radius 300–800 m und kleiner, Schwerkraft auch weit unter 5 m/s² (Kiesel 0,7 m/s², Wanderer 0,1 m/s²) |
| Bahnneigung | Grünhafens Bahn ist die Bezugsebene. Glutstein 3,5°, Dünenkamm 1,5°, Frostkern 2,5° (seit 0.6.20): ein kleiner Ebenenwechsel beim Flug, höchstens einige Kilometer neben der Ebene, die Einflussbereiche trifft man trotzdem. Der Wanderer ist 29° geneigt, die Brocken bis 1,4°. Umlaufsinn: alle Bahnen **außer Kiesels** (seit 0.6.40, siehe [13.8](weltenbau-archiv-2.md#schwerluft)) laufen von +y aus gesehen im Uhrzeigersinn; Norden ist −y (seit 0.6.21), von dort aus laufen sie gegen den Uhrzeigersinn; Grünhafen dreht sich dagegen (Anomalie, seit 0.6.23). |
| <a id="drehung-alt"></a>Drehung (seit 0.6.21) | Grünhafen (seit 0.6.23) ist eine **Anomalie wie die Venus**: Er dreht sich rückwärts, gegen seine Bahn, einmal in 30 min gegenüber den Sternen (bei Kopernikus). Mit dem Jahr von 59 min geht die Sonne alle 19,9 min auf, im **Westen**. Der Äquator zieht mit 22 m/s nach Westen, die Basis liegt auf **15° Süd** (seit 0.6.59.1; vorher 7,6°, weil das neue Gelände mit 42 % Meer den flachen Landeplatz weiter südlich findet). Achse genau 22,5° geneigt. Folge: Eine Umlaufbahn (alle Bahnen außer Kiesels laufen nach Osten) kostet etwa 44 m/s mehr als bei einem Planeten, der sich wie die Erde dreht. Glutstein: Tag 2 h, Drehung 14,6 min (fast gebunden, sein Jahr ist 17 min), 2° geneigt. Dünenkamm: Tag 1,5 h, Drehung 60 min, 12°. Frostkern: Tag 45 min, Drehung 40 min, 30°. **Kiesel läuft seit 0.6.40 mit der Drehung rückwärts** (i = π): Ein Mond gegen die Drehung fällt immer herein; einer mit ihr fällt innerhalb des synchronen Radius (bei 30 min Tag 31,9 km) nach innen und wandert außerhalb nach außen – Kiesel liegt mit 28,1 km innen. Er zeigt Grünhafen immer dieselbe Seite, ist aber noch nicht eingefangen: er überholt den Boden langsam (in **2,4 h** über alle Längen (143 min, die „Kiesel-Woche“ aus [13.27](weltenbau-archiv-2.md#zeit2); hier stand fälschlich 10 h), dazu nickt er ±22,5°, Rechnung in [13.8](weltenbau-archiv-2.md#schwerluft)). Ringfels: Tag 40 min (Drehung 38,6 min), 20° geneigt, seine Monde kreisen in seinem Äquator und sind gebunden. Der Wanderer dreht sich in 17 min, 60° gekippt. Die Brocken drehen sich nicht. Tage (Sonne zu Sonne, `day`) oder Drehungen gegen die Sterne (`turn`, negativ rückwärts) stehen in den Daten bei Groß und wachsen wie alle Zeiten mit der Wurzel der Größe. |
| Bahnradien | etwa 84 bis 896 km (Gürtel), der Wasserplanet 2 453 km (seit 0.6.59, Sonne ×100, Bahnen ×4,642); die Einflussbereiche zweier Planeten dürfen sich nie überlappen (seit 0.6.16, sonst zieht in einer hohen Umlaufbahn der Nachbar fast so stark wie der eigene Planet) |
| Umlaufzeiten | 16,6 Minuten (Glutstein) bis 6,5 Stunden (Frostkern); Ringfels 18,9 Stunden, der Gürtel 9–9,7 Stunden, der Wasserplanet 44,1 Stunden (die Jahre blieben mit der ×100-Sonne gleich) |
| Flug zum Nachbarplaneten | Glutstein–Grünhafen 111 km: gut 9 Minuten bei 200 m/s; Hohmann-Transfer Grünhafen → Dünenkamm: etwa 37 Minuten, also nur mit Zeitraffer sinnvoll |

**Das Standard-System, alte Zeilen:**

**Das Standard-System** (Arbeitsstand, in den Mockups so umgesetzt):

| Körper | Art | Radius | Bahn | Besonderheit |
|---|---|---|---|---|
| Sonne | kompakter Glutkörper | 10 000 m | – | leuchtend, zu nah heran beschädigt das Schiff; woher die Energie kommt, ist ein Rätsel ([13.2](weltenbau-archiv-2.md#sonne)) |
| Grünhafen | Heimatplanet | 2 600 m | 195 km, Bezugsebene | 9,81 m/s² (seit 0.6.20, vorher 9: bei Kopernikus mit Erddichte genau die 1000-fache Gravitationskonstante). Meere, Wälder, Berge, Landeplatz mit Tankstation, Wohnkuppeln, Antenne |
| Kiesel | Mond von Grünhafen | 550 m | 11,5 km um Grünhafen, **mit** dessen Drehung rückwärts (seit 0.6.40, [13.8](weltenbau-archiv-2.md#schwerluft)) | Kraterlandschaft, 0,7 m/s² (gebaut 0.6.0; seit 0.6.17 näher und schwerer, sein Einflussbereich misst 1,2 km, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md)) |
| Hüter, Nuss, Treiber | Monde von Ringfels | 120 / 90 / 150 m | 4,3 / 5,7 / 7,3 km um Ringfels | Schäferhundmonde am Innen- und Außenrand der Ringe, Nuss in der Lücke; sehr dicht, damit ihr Einflussbereich mindestens ihre eigene Größe misst |
| Dämmer | Dunstmond von Ringfels | 700 m | 60 km um Ringfels, weit draußen | wie Titan: dichte orange Dunstluft, Tholinstaub über dem Eis, dunkle Methanseen, 1,4 m/s² |
| Salzlauf | Wasserplanet | 4 860 m | 2 453 km, 2° geneigt | Ozean unter 3 bar Luft, Ringe 3,6–6,2 Radien, drei Monde Perle, Muschel, Schaum (seit 0.6.59, [13.23](weltenbau-archiv-2.md#stand)) |

<a id="zahlen"></a>
**Das System in Zahlen** (Weltblatt, 10. Dezember 2026). Alle Werte in Kopernikus-Maßen. Radien, Massen, Schwere und Temperaturen gelten für **beide** Stände; die Bahnen stehen für **vorher (0.6.58)** und **heute (0.6.59)**.

| Körper | Typ | Radius | Dichte | Masse | Schwere | Flucht | Kreisbahn | Bodentemp. | Drehung gegen Sterne | Achse | Luft am Boden |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sonne | Glutkörper | 12,2 km (0.6.59: **24,4**) | 6 600 (82 500) | 5,04·10¹⁶ (5,04·10¹⁸) | 22,6 (564) | 742 (5 249) | – | 5 000 K Schale | – | – | – |
| Glutstein | Vulkanplanet | 2,69 km | 9 320 | 7,57·10¹⁴ | 7,0 | 194 | 137 | **500 K** | 14,6 min | 2° | 1 Pa (SO₂) |
| Grünhafen | Heimatplanet | 6,35 km | 5 526 | 5,93·10¹⁵ | 9,81 | 353 | 250 | **288 K** | 30 min **rückwärts** | 22,5° | **1 bar** (ASR + 20 % O₂, 184 u) |
| Kiesel | Mond von Grünhafen | 1,34 km | 1 864 | 1,89·10¹³ | 0,7 | 43 | 31 | – | gebunden | – | keine |
| Dünenkamm | Wüstenplanet | 4,88 km | 4 394 | 2,14·10¹⁵ | 6,0 | 242 | 171 | **200 K** | 60 min | 12° | 3 mbar (ASR, 222 u) |
| Frostkern | Eisplanet | 4,15 km | 3 446 | 1,03·10¹⁵ | 4,0 | 182 | 129 | **150 K** | 40 min | 30° | keine |
| Ringfels | Ringplanet | 5,86 km (0.6.59: 7,39) | 3 051 (**2 422**) | 2,57·10¹⁵ (**4,09·10¹⁵**) | 5,0 | 242 (272) | 171 (192) | **110 K** | 38,6 min | 20° | keine |
| Hüter / Nuss / Treiber | Schäfermonde | 293 / 220 / 366 m | dicht | 5,2·10¹² / 1,8·10¹² / 4,0·10¹² | 4 / 2,5 / 2 | 48 / 33 / 38 | – | – | gebunden | – | keine |
| Dämmer | Dunstmond | 1,71 km | 2 927 | 6,1·10¹³ | 1,4 | 69 | 49 | **90 K** | gebunden | – | Staub, 0 Pa |
| Wanderer | Komet | 730 m | 490 | 8,0·10¹¹ | 0,1 | 12 | 9 | – | 17 min | 60° | keine |
| Wasserplanet | Ozeanplanet | 11,87 km | 1 694 | 1,185·10¹⁶ | 5,62 | 365 | 258 | **275 K** | 28 min | 15° | **3 bar** (210 u; seit Frage 59 offen) |
| Perle / Muschel / Schaum | Monde des Wasserplaneten | 150 / 200 / 260 m | dicht | 3,4·10¹¹ / 1,2·10¹² / 1,5·10¹² | 1 / 2 / 1,5 | 17 / 28 / 28 | – | – | gebunden | – | keine |
| Scherbe / Flocke / Krümel / Scholle | Kleinplaneten | 1,5 / 1,0 / 0,6 / 2,0 km | 1 000 / 900 / 1 000 / 1 000 | 1,4·10¹³ / 3,8·10¹² / 9·10¹¹ / 3,4·10¹³ | 0,42 / 0,25 / 0,17 / 0,56 | 35 / 22 / 14 / 47 | – | 81 K (T_eff) | – | – | keine |

| Körper | Bahn heute | Jahr heute | Bahn 0.6.59 | Jahr (unverändert) | Neigung | Hill 0.6.59 | Einflussbereich 0.6.59 |
|---|---|---|---|---|---|---|---|
| Glutstein | 44,0 km | 16,6 min | **204 km** | 16,6 min | 3,5° | 7,5 km | 6,0 km |
| Grünhafen | 102,6 km | 59,3 min | **476 km** | 59,3 min | Bezugsebene | 35 km | 32,1 km |
| Kiesel | 29,3 km um Grünhafen | 26,4 min | **28,1 km** | 24,8 min | i = π (rückwärts) | 2,9 km | 2,8 km |
| Dünenkamm | 214,9 km | 3,0 h | **998 km** | 3,0 h | 1,5° | 52 km | 44,7 km |
| Frostkern | 361,5 km | 6,5 h | **1 678 km** | 6,5 h | 2,5° | 69 km | 56,2 km |
| Ringfels | 732,7 km | 18,9 h | **3 401 km** | 18,9 h | – | 220 km | 197 km |
| Hüter / Nuss / Treiber | 8,25 / 11,11 / 14,07 km um Ringfels | 6,0 / 9,4 / 13,4 min | **10,4 / 16,0 / 25,5 km**, 6,7 / 12,8 / 25,8 min (0.6.61: weiter auseinander, plan 13.24) | – | Äquatorebene | – | 0,6 / 0,9 / 1,2 km |
| Dämmer | 146,5 km um Ringfels | 7,5 h | **120 km** (0,55 r_H), **rückwärts** | **4,4 h** | Äquatorebene | – | 22,3 km |
| Wanderer | a = 166 km, e = 0,66 | veränderlich | **a = 771 km, e = 0,66** | 2,0 h | 29° | – | 1,5 km |
| Wasserplanet | – | – | **5 990 km** | 44,1 h | ≤ 3° | 552 km | – |
| Perle / Muschel / Schaum | – | – | 39,2 / 83 / 142 km um den Wasserplaneten | 29 / 89 min / 3,3 h | Äquatorebene | – | 0,6 / 2,2 / 4,3 km |
| Scherbe | – | – | 7 849 km (3:2) | 66,2 h | ≤ 3° | – | – |
| Flocke | – | – | 11 500 km | 4,9 d | ≤ 3° | – | – |
| Krümel | – | – | 9 509 km (2:1) | 88,3 h | ≤ 3° | – | – |
| Scholle | – | – | 16 000 km | 8,0 d | ≤ 3° | – | – |
| Gürtel | 447–471 km | 9,0–9,7 h | 2 075–2 187 km | 9,0–9,7 h | bis 1,4° | – | 10,2 km (Knolle) |

**Was an den Bahnen mit der ×100 skaliert.** Bahnradius ×4,642, Umlaufzeit **unverändert**, Bahngeschwindigkeit ×4,642 (Grünhafen 181 → 841 m/s), Einflussbereiche −26 %. Der Wanderer skaliert mit (a ×4,642), weil er um die Sonne läuft; Kiesel und alle anderen Monde **nicht**, weil ihre Bahnen am Hill-Radius ihres Planeten hängen, und der bleibt gleich (a ×4,642, M ×100 → drittes Wurzelverhältnis 1,000).

<a id="alt-5"></a>
## 5. Aus 4 und 5: Bahnen, Delta-v, Propeller, langsame Zeit, Hüpfer

**Abschnitt 4, Sprung am Rand der Sphäre:**

- Bekannter Nachteil: Am Rand einer Sphäre springt die Beschleunigung, weil die Anziehung des einen Körpers wegfällt und die des anderen dazukommt. Position und Geschwindigkeit bleiben dabei stetig, nur die Krümmung der Bahn knickt. Bei Grünhafen (Sphäre etwa 17 km) beträgt der Sprung etwa 0,2 bis 0,5 m/s², also 1 bis 3 % des Haupttriebwerks. Das ist relativ mehr als in KSP, weil unser System so dicht ist, im Spiel aber nicht zu spüren. Und weil Spiel und Vorhersage dasselbe Modell rechnen, stimmt die Vorhersage trotzdem exakt.

**Abschnitt 5, alte Punkte:**

- **Flughilfen:** Geschwindigkeit an das Ziel angleichen (G halten, gebaut), Markierungen für Ziel und Flugrichtung im HUD (gebaut), Landehilfe (noch nicht gebaut).
- **Schäden:** Eine harte Landung oder ein Flug in die Sonne beschädigt die Hülle. Nach drei Treffern startet man am letzten Landeplatz neu. Es gibt kein Game Over.
- **Treibstoff:** begrenzter Tank. Schub verbraucht Treibstoff. Eine kleine Notreserve und ein Notruf (zurück zur Basis, Entdeckungen bleiben erhalten) verhindern, dass man hilflos treibt. Begrenzter Treibstoff lässt sich in den Einstellungen abschalten. Gebaut am 7. Dezember 2026, siehe [stufen/4-treibstoff.md](stufen/4-treibstoff.md).
- <a id="delta-v-alt"></a>**Benötigtes Delta-v bei „Groß“** (gerechnet am 7. Dezember 2026, Idealwerte ohne Verluste; beim Start real geschätzt 20–40 % mehr):

  | Körper | Orbit am Boden | Fluchtgeschwindigkeit | Bahngeschwindigkeit um die Sonne |
  |---|---|---|---|
  | Grünhafen | 160 m/s | 226 m/s | 116 m/s |
  | Dünenkamm | 110 m/s | 155 m/s | 80 m/s |
  | Glutstein | 88 m/s | 124 m/s | 177 m/s |
  | Frostkern | 82 m/s | 117 m/s | 62 m/s |

  (Stand 0.6.20: Grünhafen 9,81 m/s², Bahnen seit 0.6.16 weiter außen.)

  | Flug von Grünhafen | Sparsam (Hohmann, Boden bis Boden) | Flugzeit | Direkt mit 200 m/s |
  |---|---|---|---|
  | → Dünenkamm | ~370 m/s | 26 min | ~790 m/s, 1,7 min bei günstigster Stellung |
  | → Glutstein | ~345 m/s | 12 min | – |
  | → Frostkern | ~335 m/s | 34 min | ~770 m/s, 3,3 min |

  Hin und zurück mit guter Bahn: rund 700–750 m/s plus Verluste beim Start.
- **Was die Zahlen zeigen:**
  - *Der Transfer selbst kostet fast nichts* (10–28 m/s), weil die Planeten langsam um die Sonne laufen. Über 90 % gehen für Starten und Landen drauf. Meisterschaft der Bahnen zeigt sich hier also vor allem in der **Zeit** (sparsam in 26 Minuten oder doppelter Treibstoff in 2 Minuten), weniger im Treibstoff. Das ist eine andere Art von Meisterschaft als in KSP.
  - *Ein Tank von etwa 450 m/s* reichte mit guter Bahn gerade zu einem Nachbarplaneten, aber nicht zurück. Der Rückweg müsste an einer Station oder durch Sammeln nachgetankt werden. Nur eine Rechengröße, keine Festlegung.
  - *Schweben mit Raketenschub frisst den Tank:* Auf Grünhafen kostet eine Minute Schweben rund 590 m/s (nachgerechnet am 8. Dezember 2026, [13.11](weltenbau-archiv-2.md#luftspiel); im Plan stand vorher 540).
- **Lösung fürs Schweben: Propeller-Modus.** Die Triebwerke haben einen VTOL-Propellermodus, der sich wie ein Düsentriebwerk an der Luft abstützt und deshalb viel weniger Treibstoff verbraucht. Er funktioniert nur in der Atmosphäre. Luftatmende Antriebe sind in Wirklichkeit etwa zehnmal sparsamer als Raketen. Folge: Landen ohne Atmosphäre (Frostkern, Monde, Asteroiden) wird teuer und anspruchsvoll, und das ist gewollt.
  - **Entschieden am 8. Dezember 2026 (Wunsch des Spielers): Der Spieler baut seine Schiffe selbst, wie in KSP.** Kein Kolonisieren, keine Produktionsketten – ein Schiff, das fliegt. Der Weg dahin ist Stufe 7: erst Module am Falken (Tanks, Triebwerke, Sitze, Instrumente), dann ein Hangar, in dem jedes Teil gesetzt, gedreht und gewogen wird, mit Masse, Schwerpunkt, Trägheit, Schub und Luftverbrauch als Summe der Teile. **Bauen ist angewandtes Verstehen** – wer ein Schiff baut, das in dieser Luft und bei 250 m/s Bahngeschwindigkeit fliegt, hat die Physik der Welt begriffen ([stufen/erkundung.md](../stufen/erkundung.md)).
- **Die langsame Zeit: Auto, Boot, Ballon, Frühflugzeug** (entschieden am 8. Dezember 2026, Wunsch des Spielers; **erste Testversionen von Auto, Ballon und Frühflugzeug gebaut in 0.6.68**, siehe unten; Boot und Hafen fehlen; [13.9](weltenbau-archiv-2.md#anfang), [1b](plan-2026-12-26.md#ist)): Bevor es Raketen gibt, erkundet man Grünhafen **langsam** – und merkt dabei, wie groß er ist. Dafür bekommt das Weltraumcenter außer Hangar und Startbahn zwei neue Orte, einen **Parkplatz** und einen **Hafen**, dazu ein **Ballonfeld**.
  - **Ballon** (Ballonfeld): steigt mit heißer Luft, treibt mit dem Wind, landet, wo es will. Startwert 3 m/s steigend, Wind darüber. Er ist das erste „Luftfahrzeug“ und der billigste Weg, eine Höhe zu messen.
  - *Zeiten* (Kopernikus: 12,7 km Durchmesser; entschieden: 294 km² Land und 42 % Wasser, größte Insel 181 km², Frage 34): quer über die Insel mit dem Auto 14 Minuten, **einmal um die größte Insel herum mit dem Boot gut zwei Stunden** (etwa 50 km Küste bei 6 m/s, mit 10 m/s knapp anderthalb), mit dem Ballon Stunden. Darum braucht diese Zeit einen **Zeitraffer für Wege** oder kürzere Strecken – offen, Frage 33.
  - *Gebaut in 0.6.68 (11. Dezember 2026, Wunsch des Spielers: „erstmal zum Testen und ein Geschmack von dem, was das Spiel werden soll“):* Fahrzeugarten als Daten (`VehicleKind`, `VEHICLES` in `spec.ts`; die Art steht im Schiffszustand und im Spielstand als `kind`, fehlt sie, ist es der Falke – darum keine Version 7). **Rumpler** (Auto, 2 Sitze, kantig und grob, bis ~16 m/s, schiebt nur mit Bodenkontakt, Lenkung höchstens ~4 m/s² quer, damit er sich nicht überschlägt). **Ballon** (2 Sitze, der Brenner hebt bis 1,2 m/s² über dem Gewicht, steigt/sinkt bis 3 m/s, hält ohne Taste die Höhe, treibt mit dem Wind). **Libelle** (Frühflugzeug, 1 Sitz, Doppeldecker mit Entenleitwerk und zwei Druckpropellern, Flügel mit 0,1 rad Einstellwinkel: hebt allein bei ~20 m/s ab, steigt bei Vollgas, kein Schweben). Weltraumcenter mit Fahrzeugwahl; **Parkplatz** und **Ballonplatz** ~65 m vom Landeplatz auf der anderen Seite als die Startbahn, eingeebnet (`fields` in `system.ts`, Bilder in `props.ts`). Eigene Modelle (`vehicle-models.ts`), eigene Tastenhinweise und HUD-Wörter. Tests: `vehicles.test.ts` (rollt, kann nicht schweben, lenkt, überschlägt sich nicht, Flugzeug hebt ab, Ballon steigt, hält, treibt, landet). Im Browser geprüft. *Noch offen:* **was die Fahrzeuge antreibt** – bei 1 % O₂ brennt an offener Luft nichts (Benzinmotor und Ballonbrenner bräuchten mitgeführten Sauerstoff; Federwerk, Strom oder Dampf aus Sonnenwärme wären andere Wege); **der Ballon in 10 bar Xenon** (58 kg/m³) trägt je m³ ~50× mehr als auf der Erde – nach dem Umbau des Codes auf 1:100 wird er viel kleiner, oder ein Gasballon mit CO₂ oder Wasserdampf trägt schon; alle Zahlen sind Startwerte, nicht an der Welt gemessen; die Kamera ist auf den 15-m-Falken eingestellt; Treibstoff zählt nicht; Boot und Hafen; Zeitraffer für Wege (Frage 33); eine Fahrzeugtiefe (Gänge, Bremsen, Ballonhülle, die abkühlt) erst mit dem Spieler.
- <a id="huepfer-alt"></a>**Der Hüpfer: Kapsel, Feuerwerk, Notizbuch** (gedacht am 8. Dezember 2026, zurückgestellt; der **erste Raketenschritt** dieser Epoche – Welt, Zahlen und Sprache dazu in [13.9](weltenbau-archiv-2.md#anfang)): Gedacht war der Start **nicht** mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. **Warum zurückgestellt (Wunsch des Spielers):** Der starke Falke ist gerade das beste Werkzeug, um die anderen Planeten, Monde und Ringe zu erproben; eine Welt mit Kapsel und Feuerwerk passt nicht zu einem Spiel, dessen Erkundungsteil noch dünn ist. Solange bleibt der Falke das Startfahrzeug. Der Hüpfer kommt, **wenn die langsame Zeit und der Outer-Wilds-Teil stehen** – dann trägt die frühe Technik auch erzählerisch.
  - *Startwerte* (Vorschlag, noch abzustimmen): Kapsel 180 kg mit Sitz, Luke, zwei Stunden Luft, Barometer, Thermometer und Notizbuch; zwölf umgebaute Motoren mit zusammen 60 kg Treibstoff und 1 400 m/s Ausströmgeschwindigkeit. Im Leeren sind das 1 400 · ln(240/180) ≈ **400 m/s** – genug für den Luftrand (2–6 km), nicht für eine Bahn: Die Luft frisst bei 7,7 kg/m³ (seit Frage 59; vorher 2,8) das meiste, und steuern kann die Kapsel fast nicht (nur Flossen, kein Schubvektor).
  - *Was sie nicht hat:* Karte, Autopilot, Zeitraffer über den Physik-Zeitraffer hinaus, Schwebe-Modus, Fahrwerk, Treibstoffanzeige in Delta-v. Dafür: Kompass, Höhenmesser, Luftdruck, Temperatur, das Notizbuch. Der Falke bringt später alles, was Komfort ist – die Karte, den Autopiloten, das Landen überall.
  - *Folgen für den Code* (gelten, wenn er gebaut wird): Das Weltraumcenter braucht eine **Fahrzeugliste** statt „Neues Schiff = Falke“ ([Abschnitt 10](plan-2026-12-26.md#stufen), C), die Spielstände eine Fahrzeugart (gebaut in 0.6.68 als optionales Feld `kind`, ohne neue Version), HUD und Flugmodell Werte je Fahrzeug. Weil „Der Anfang“ zurückgestellt ist, ist das **kein Vorlauf für Stufe 7 mehr** – der Schiffbau hängt dann an den Teilen, nicht an der Fahrzeugliste.

<a id="alt-6"></a>
## 6. Aus 6 bis 9

- **Nächste Schritte der Nahansicht:** Streuung (Steine, Gras, Büsche als Instanzen) an den feinsten Kacheln; danach kleine Formen in der Geometrie mit Kollision. **Wolken** als eigener Punkt: zuerst eine Wolkenschicht als Kugelhülle mit Schatten, Wolken mit Volumen vielleicht später und abschaltbar (sie kosten grob 2–6 ms pro Bild).
- **Wasserfläche** (entschieden am 8. Dezember 2026, Frage 34: mehr Wasser für die Boote): Grünhafen ist bei Kopernikus zu **21,9 % Wasser** (396 km² Land, größte Insel 252 km², Meer −201 m). Der Regler `landBias` geht von 0,12 auf **−0,08**: dann **42 % Wasser**, 294 km² Land, 212 km² Meer, größte Insel 181 km²; mit `buildBody` geprüft: Landeplatz (135 m) und Startbahn bleiben trocken, der Gipfel sinkt von 626 auf 567 m. Jeder Wert verschiebt den Landeplatz, also müssen Schnappschuss und Fernbilder neu aufgenommen werden. **Noch nicht gebaut.**

- *Laden* zeigt eine Liste vorgefertigter Systeme. Dort landen die Systeme der heutigen Größen (Klein, Mittel, Groß, die beiden Experimente), dazu eins in KSP-Größe, eins in echter Größe und weitere, die anders sind.

| Billig, mit dem heutigen Code fast da | Mittel | Teuer, eigenes Projekt |
|---|---|---|
| Größe von Planet und Stern, Bahnradius, Höhe der Atmosphäre, Größe der Ozeane | Exzentrizität der Planetenbahnen (heute Kreisbahnen; Kepler gibt es schon fürs Schiff), Monde | **Rotation**: gebaut in 0.6.21 fürs Standard-System ([Drehung](plan-2026-12-26.md#drehung)), seit 0.6.22 auch im Generator: Monde gebunden, Planeten mit einem Tag von 30 min bis 3 h bei Kopernikus, jeder siebte rückwärts, die Achse meist bis 30° geneigt, jeder zehnte liegt auf der Seite (60–98°). Im Entwickler-Panel einstellbar und festzuhalten (Schloss „Drehung“) |

- Stationen weit draußen oder an unwirtlichen Orten haben wenig oder keinen Treibstoff. Dort hilft der Spieler mit gesammelten Rohstoffen bei der Herstellung, zum Beispiel mit Eis von Frostkern, Gas aus dem Kometenschweif oder Erz aus dem Asteroidengürtel.
- Aufträge (Rohstoffe sammeln, wissenschaftliche Messungen) sind **Beiwerk**, nicht der Antrieb des Spiels (Abschnitt 1a). Vielleicht mit Menschen in kleinen Basen („Astronaut Quests“).

- **Daten statt Code** für das System: Beide Spielmodi erzeugen dieselbe Struktur.

Mögliche Ordnerstruktur:

```
src/
  main.ts            Start, Schleife
  orbit/             Kepler, SOI, Vorhersage (getestet)
  world/             System-Daten, Generator (Multiversum), Planeten-Meshes, Kacheln
  physics/           Bezugssysteme, Integration, Bodenkollision
  ship/              Modell, Flugmodell, Treibstoff
  ui/                HUD, Karte, Logbuch, Menüs
  systems/standard.ts
```

<a id="alt-10"></a>
## 7. Aus 10: alte Reihenfolgen und Einträge

**Stufe 6, alter Text:**

6. **Inhalt des Standard-Systems** (das Wichtigste, in Arbeit, Plan und Stand: [stufen/6-inhalt.md](stufen/6-inhalt.md); 0.6.0: Monde und Kiesel): innen kleine Monde (Kiesel, zum Abhüpfen), außen größere Planeten (Gelände im Worker seit 0.6.27), Ringfels mit Ringen (gebaut 0.6.24), ein dichter Asteroidengürtel, Wanderer. Orte als Lockrufe, Logbuch der Orte. Tag und Nacht mit der Drehung der Planeten (gebaut in 0.6.21). **Entschieden (7. Dezember 2026):** Orte und Logbuch wandern hinter die Module. Erst geht Stufe 6 ohne sie weiter, danach kommt ein kleiner Test mit dem **Notizbuch des Astronauten** als erstem Instrument, siehe [stufen/erkundung.md](../stufen/erkundung.md) (seit 8. Dezember 2026 nach den kleinen Wünschen D und vor der Welt E, siehe „Weiterarbeiten“ in der Wunschliste; „Der Anfang“ mit dem Hüpfer folgt dem Test und geht Stufe 7 vor, [13.9](weltenbau-archiv-2.md#anfang)). **Eingeschoben (7. Dezember 2026, 0.6.6): Planetenwerkstatt und Fernbild** vor dem Asteroidengürtel, weil alle weiteren Körper davon profitieren. Die Werkstatt ist vorerst ein Werkzeug zum Entwickeln. Später soll sie ein Editor für den Spieler werden, auch in der Live-Version, nach dem Mittelweg: Regler über die Schichten, dazu einzelne Dinge setzen (eine Kette hierhin, ein Krater dorthin), nur für das Standard-System. Das hat keine Eile. **Eingeschoben (8. Dezember 2026, 0.6.10–0.6.11): Nahansicht** vor dem Asteroidengürtel: Gleiten statt Ploppen, Detail pro Bildpunkt, schärfere Ränder (siehe [Abschnitt 6](plan-2026-12-26.md#oberflaechen)). Danach der Gürtel (gebaut in 0.6.12), außerdem das **Weltblatt** ([13.2](weltenbau-archiv-2.md#sonne)).

**Wunschliste und Weiterarbeiten (8. Dezember 2026), mit der Pause-Regel „Universum zuerst“:**

   **Wunschliste vor dem Ende der Browserversion** (vom Spieler, 8. Dezember 2026; A ist mit 0.6.28 erledigt). **Entscheidung dazu:** Stufe 7 (Module) wird wahrscheinlich der Auslöser für den Umzug ([Browser oder Godot](plan-2026-12-26.md#godot)); die letzte Version 7.x ist dann auch die letzte Browserversion, danach ändert sich dort wenig. Darum soll die Browserversion vorher alles haben, was gut spielbar macht. Reihenfolge (entschieden 8. Dezember 2026): erst die Fehler, dann was Grundlage ist (Mobil, mehrere Flugkörper), dann die kleinen Wünsche und die Welt. Grundsatz: Was später teuer zu ändern ist (Datenmodell, Eingabe, wie viele Fahrzeuge es gibt), kommt vor die Funktionen, die darauf bauen; optimiert wird erst, wenn eine Messung es zeigt (`npm run messung`, [Abschnitt 9](plan-2026-12-26.md#grenzen)).

   **Weiterarbeiten (Vorschläge vom 8. Dezember 2026, vom Spieler übernommen):**

   **Vor allem anderen (Regel [0](weltenbau-archiv-2.md#universum)): das Universum.** Zuerst das **Weltblatt** (`src/world/sheet.test.ts` rechnet und prüft alle Werte, ohne Spiel) und die offenen Weltenbau-Fragen **37–39**; der Erkundungs-Test, die langsamen Fahrzeuge und die kleinen Wünsche **pausieren** so lange. Grund: Der Outer-Wilds-Teil hängt an der Physik dieser Welt, und Umbauten am System sollen vorher passieren, nicht nach den ersten Messungen.
   1. **Mobil abschließen:** die letzte Prüfung am Telefon (Grafik Mittel gegen Hoch im schnellen Tiefflug über Dünenkamm). Tablet und Telefon laufen sonst gut.
   2. **D. Kleine Wünsche:** bis auf **Ziel durch Klick auf den Körper** erledigt (Glanz 0.6.41, Weltraumhafen 0.6.43/0.6.44, Flammenfarben 0.6.44, Symbole auf der Karte 0.6.45, Schall in schwerer Luft 0.6.47).
   3. **Erkundungs-Test** ([stufen/erkundung.md](../stufen/erkundung.md)) vor E statt hinter den Modulen (Frage 27): Die Seele des Spiels ist die Neugier ([1a](plan-2026-12-26.md#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Der Namensgeber-Modus (0.6.46) ist dafür der erste Schritt und schon gebaut. **Das erste Instrument ist das Notizbuch des Astronauten**, kein fest eingebautes Modul: billiger zu bauen, näher an der Sache – und mit dem **Falken** gut zu erproben (der Falke bleibt vorerst das Startfahrzeug, siehe 6.).
   4. **E. Welt, gekürzt** (Frage 26): vor Stufe 7 nur Planetenschein und Wolken als Schicht (der Namensgeber-Modus ist mit 0.6.46 fertig). Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kommen nach einem Umzug, sonst wird doppelt gebaut.
   5. **Die langsame Zeit** (entschieden 8. Dezember 2026, Wunsch des Spielers; **0.6.68: erste Testversionen von Auto, Ballon, Frühflugzeug, Parkplatz und Ballonplatz**, ohne Feinschliff; [Abschnitt 5](plan-2026-12-26.md#schiff), [1b](plan-2026-12-26.md#ist)): **zuerst mehr Wasser** (Frage 34 entschieden: `landBias` −0,08, dann 42 % Wasser und 294 km² Land; Schnappschuss neu), dann **Parkplatz und Auto** (am wenigsten Arbeit, zeigt am meisten), dann **Ballonfeld und Ballon** – **vor dem Ballon muss der Wind gebaut werden** ([13.11](weltenbau-archiv-2.md#luftspiel) Punkt 1: heute steht die Luft still, ein Ballon triebe nirgendwohin) –, dann **Hafen und Boot**, dann das **Frühflugzeug**. Dazu eine Fahrzeugliste und ein Zeitraffer für Wege (Frage 33). Das ist die Outer-Wilds-Arbeit: derselbe Planet, aber groß, langsam und messbar – und die erste Messkette wird damit ohne Raumschiff möglich.
   6. **Stufe 7, Module – und damit der Weg zum Schiffbau und zu den Raketen** (entschieden 8. Dezember 2026, [Abschnitt 5](plan-2026-12-26.md#schiff), [1b](plan-2026-12-26.md#ist)): erst Module am Falken (Tanks, Triebwerke, Sitze, Instrumente), dann der Hangar, in dem der Spieler seine Schiffe selbst baut, wie in KSP, aber mit der ehrlichen Physik dieser Welt. Kein Kolonisieren. Raketen und Raketensessel erst hier (Frage 32).
   7. **Der Anfang: Hüpfer und Notizbuch** (gedacht 8. Dezember 2026, **zurückgestellt**, kommt nach 5 und 6): Der starke Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erprobt; die Kapsel mit Feuerwerk ist der letzte Schritt der langsamen Zeit, nicht ihr erster ([13.9](weltenbau-archiv-2.md#anfang), [Abschnitt 5](plan-2026-12-26.md#huepfer), Frage 28).
   - **Nebenbei, nur wenn nötig:** Ferne Fahrzeuge nur auf der Bahn rechnen (C, noch offen), erst wenn die Messung oder das Spiel es zeigt.
   - **Schilde, mehrere und verschieden alt** (Wunsch 10. Dezember 2026, [13.33](weltenbau-archiv-2.md#vulkane)): heute ist es eine Kappe je Planet; später mehrere, mit einem sichtbaren Rand, wo die junge Lava über die alte Kruste läuft.
   - **Vor dem Weltblatt** sind die Fragen 23 bis 25 beantwortet (8. Dezember 2026, [13.8](weltenbau-archiv-2.md#schwerluft)); offen bleiben 3, 4 und 10 (Sterne, Dichten) sowie 16 (Refraktion, erst mit E) und 28 (Werte und Name des Hüpfers); Frage 7 ist mit [13.23](weltenbau-archiv-2.md#stand) beantwortet.

**Alte Einträge aus C, D und E:**

     - ✅ **Teil 3 (0.6.33): Weltraumcenter.** Ein Bildschirm im Menü (`ui/center.ts`), Knopf „Weltraumcenter“ im Start- und im Pausenmenü; die Fahrzeuge draußen bleiben, wo sie sind. Neues Schiff: Fahrzeug (zuerst nur der Falke, später mehr und selbst gebaut; **mit „Der Anfang“ wird der Hüpfer das erste Fahrzeug**, Weiterarbeiten 4), Start auf dem Landeplatz oder der Startbahn, Mannschaft aus der Basis (bis zu den Sitzen; vorgewählt ist der Erste dort; „Anwerben“, solange weniger in der Basis sind, als Sitze da sind). Neue Schiffe heißen Falke, Falke 2, … Liste aller Flugkörper mit Ort und Mannschaft: hinwechseln oder bergen. Basis und Vermisste mit Rückkehrzeit. Alles mit großen Knöpfen, auch für Touch.
   - **D. Kleine Wünsche** (nach den mehreren Flugkörpern, weil die Wünsche zur Karte schon für mehrere Flugkörper gebaut werden sollen)
     - **Karte: Ziel durch Klick auf den Körper** (die Liste bleibt, so entschieden in Frage 14 und gebaut in 0.6.38; nur die Knöpfe „Ziel“ fallen weg, wenn der Klick auf den Körper das Ziel setzt).
   - **E. Welt** (entschieden 8. Dezember 2026, Frage 26: vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht; Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion nach dem Umzug, sonst doppelte Arbeit)
     - **Weltenbau** als eigener Abschnitt: [13](weltenbau-archiv-2.md#weltenbau) (gemacht).
     - **Astronomische Refraktion:** Nahe am Horizont hebt die Luft Sonne und Sterne an und plattet die Sonne ab. Ehrlich gerechnet ist das bei uns fast nicht zu sehen: Die Ablenkung am Horizont wächst etwa mit √(2πR/H) (R Radius, H Skalenhöhe). Bei der Erde ist der Faktor 69, bei Grünhafen (Kopernikus, H = 1,1 km) nur 6, also wären es bei erdähnlicher Luft etwa 0,05° statt 0,57°. Sichtbar wird sie nur bei sehr dichter Luft (Dämmer?) oder als bewusste Übertreibung. Offene Frage 16.
     - ~~Atmosphäre, die mit der Skalenhöhe exponentiell dünner wird~~: ist schon so (Dichte = e^(−Höhe/Skalenhöhe), `airDensity`): Jeder gleiche Schritt nach oben teilt die Dichte durch denselben Faktor, auf Grünhafen bei Kopernikus alle 1,1 km durch e (alle 760 m halbiert). Darüber eine harte Grenze bei `top`, wo nur noch 0,3 % übrig sind. Geklärt am 8. Dezember 2026 (Frage 17).
     - **Wolken:** zuerst als Schicht (Textur auf einer Kugel über dem Boden, mit Schatten), Wolken mit Volumen sind teuer ([Grenzen](plan-2026-12-26.md#grenzen)).
     - **Äußere Planeten** hinter Ringfels, mit einem Gasplaneten (entschieden: später als eigener Körper). Flüge dorthin dauern bei Kopernikus viele Stunden: der Zeitraffer muss dafür gut sein. Frage 7.
     - **Biologie von Grünhafen und Exobiologie:** im Weltenbau ([13.4](weltenbau-archiv-2.md#leben)), zuerst Überlegungen, keine Entscheidung.
7. **Module für den Falken:** Tanks, Triebwerke, Scanner; Masse, Schwerpunkt und Trägheit als Summe der Teile. Wahrscheinlich der Auslöser für den Umzug, siehe Wunschliste oben. **Seit 8. Dezember 2026 ist das mehr als Module: der Weg zum Schiffbau** (Frage 31) – erst Teile am Falken, dann der Hangar, in dem der Spieler seine Schiffe selbst baut, wie in KSP.

<a id="alt-11"></a>
## 8. Aus 11: alte Prüfregel

- **Nach jedem Update dieses Dokuments gegenlesen** (Wunsch des Spielers, 8. Dezember 2026, gilt ab 0.6.47): Passen Entscheidungen, Tabellen, Fragen und Wunschlisten noch zum gebauten Stand? Widersprüche werden aufgehoben, veraltete Zusätze gestrichen, erledigte Punkte abgehakt, und der Stand oben wird fortgeschrieben. Und **nach jeder Änderung einer Größe werden alle abhängigen Zahlen neu gerechnet**, nicht nur die, die man gerade im Kopf hat (Regel seit der Prüfung [13.30](weltenbau-archiv-2.md#pruefung): Sonne ×100 ließ 13.20 stehen, Ringfels ×1,26 ließ die Masse stehen, die neue Kiesel-Bahn ließ die Drift stehen). Was dabei auffiel, wird an der Stelle vermerkt (in 0.6.47: „Ziel per Klick" trug noch die längst entschiedene „offene Frage 14", und der Name „Kopernikus" galt noch als „nicht ganz fest", obwohl er seit 0.6.18 der Standard ist; am 8. Dezember 2026 beim Erweitern um [1b](plan-2026-12-26.md#ist) und [13.9](weltenbau-archiv-2.md#anfang): „Vor dem Weltblatt entscheidet der Spieler die Fragen 23 bis 25“ war überholt, sie sind seit [13.8](weltenbau-archiv-2.md#schwerluft) beantwortet, und in Abschnitt 10, C stand noch „zuerst nur der Falke“; in der zweiten Runde desselben Tages: die „900 m“ der Berge-These lagen über dem höchsten Gipfel (620 m), jetzt 450 m, und „gebaut wird zuerst nur der Falke“ widersprach dem neuen Schiffbau).

<a id="fragen-archiv"></a>
## 9. Beantwortete und überholte Fragen zum Spiel

Die Fragen 2, 5, 6, 11, 13–15, 17, 18, 21, 22, 26, 27, 29, 36, 38 und 39 sind beantwortet oder überholt; von 3, 16, 28, 30 und 33 steht hier die alte Fassung, die neue in [plan.md](plan-2026-12-26.md#fragen).

Die Fragen zur Welt (gleiche Nummern) stehen in [weltenbau.md, Offene Fragen](weltenbau-archiv-2.md#fragen-welt).

| # | Frage | Stand |
|---|---|---|
| 2 | Wie groß ist der Tank? | 1 900 m/s seit 8. Dezember 2026 (vorher 1 200 m/s), siehe Frage 11; ~450 m/s wäre „knapp ein Nachbarplanet“, ~750 m/s „hin und zurück“ |
| 3 | Was kostet die Reise zu anderen Sternen, damit die Entfernung zählt? | offen: kein Rückweg, nur das Mitgenommene, die Heimat verändert sich. Seit Frage 55 gilt das echte c ([13.1](weltenbau-archiv-2.md#licht)): Zeitdehnung spielt keine Rolle, „die Heimat verändert sich“ kommt allein aus der Reisedauer (bei 250 m/s 120 Jahre zum nächsten Stern). |
| 5 | Wie klein dürfen Monde und Asteroiden werden, und darf ihre Schwerkraft unter 5 m/s² fallen? | **ja** (7. Dezember 2026): Kiesel hat 0,7 m/s² (seit 0.6.17, vorher 0,4), der Jetpack bringt in die Umlaufbahn |
| 6 | Astronaut in der Ich-Perspektive oder von außen? | **beides**, X wechselt (7. Dezember 2026) |
| 11 | Wie viel Treibstoff hat der Falke bei Kopernikus (damals „Test“)? | **entschieden (8. Dezember 2026):** 1 900 m/s (sparsamere Triebwerke statt mehr Treibstoff, Masse und Flugverhalten bleiben), dazu Landestationen mit Tank auf Dünenkamm und Frostkern. |
| 13 | Welcher Glanz soll abschaltbar sein? | **entschieden (8. Dezember 2026):** Glanzlichter auf Metall und Wasser, das Strahlen der Sonne, das Leuchten des Kometenschweifs |
| 14 | Bleibt die Liste der Körper oben links in der Karte (nur ohne die Ziel-Knöpfe), oder fällt sie ganz weg? | **entschieden 8. Dezember 2026:** sie bleibt und ist klappbar (Wunsch des Spielers, gebaut in 0.6.38): die ganze Liste, Flugkörper, Stationen, die Monde je Planet und der Gürtel |
| 15 | Welche Körper haben im Namensgeber-Modus von Anfang an Namen? | **entschieden (8. Dezember 2026, gebaut in 0.6.46):** die Sonne, der Heimatplanet, seine Monde und die Planeten (alles, was um die Sonne kreist, außer Brocken und Komet). Die Monde anderer Planeten, die Brocken, der Komet und alles Ferne sind Funde: Fragezeichen, bis man dort war |
| 16 | Refraktion ehrlich (kaum zu sehen) oder bewusst übertrieben? | offen, siehe Wunschliste E |
| 17 | Was ist mit der logarithmischen Atmosphäre gemeint? | **geklärt (8. Dezember 2026):** Gemeint war die exponentielle Abnahme, und die gibt es schon; der Spieler dachte, sie sei linear. Nichts zu tun |
| 18 | Mobil früh oder am Ende? | **früh (entschieden 8. Dezember 2026):** direkt nach den Fehlern; jede neue Bedienung geht ab jetzt auch mit Touch |
| 21 | Weltraumcenter: Was passiert beim Start, wenn auf dem Platz noch ein Fahrzeug steht? | **entschieden 8. Dezember 2026, wie in KSP:** Es wird geborgen, seine Mannschaft geht zurück in die Basis (gebaut in 0.6.33, auch beim Notruf) |
| 22 | Beginnt ein neues Spiel im Weltraumcenter oder wie bisher direkt auf dem Landeplatz? | **entschieden 8. Dezember 2026: im Weltraumcenter** (gebaut in 0.6.34) |
| 26 | Kommt die ganze Wunschliste E vor Stufe 7, oder nur ein Teil? | **entschieden 8. Dezember 2026 (Vorschlag übernommen):** vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht. Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kämen nach einem Umzug ([Browser oder Godot](plan-2026-12-26.md#godot)) doppelt |
| 27 | Kommt der kleine Erkundungs-Test ([stufen/erkundung.md](../stufen/erkundung.md)) vor E statt hinter die Module? | **entschieden 8. Dezember 2026 (Vorschlag übernommen): ja.** Die Seele des Spiels ist die Neugier ([1a](plan-2026-12-26.md#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Passt zum Namensgeber-Modus. Erstes Instrument ist das Notizbuch |
| 28 | Mit welchem Fahrzeug beginnt ein neues Spiel? | **Gedacht am 8. Dezember 2026** (nicht mit dem Falken, sondern Kapsel, Feuerwerk, Notizbuch), **am selben Tag zurückgestellt (Wunsch des Spielers):** Der Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erproben kann; die Kapsel kommt, wenn der Outer-Wilds-Teil gut ausgebaut ist ([13.9](weltenbau-archiv-2.md#anfang)). Offen bleiben Name, Werte und ob es ein drittes Fahrzeug gibt |
| 29 | In welcher Sprache spricht das Spiel über seine Welt? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): von innen.** Die Leute kennen nur dieses Universum; kein Vergleich mit einem anderen, nie „Erde“, nie „bei uns“, kein Verwundern über die eigene Schwere. Funde sind die **ersten** dieser Welt und staunen über das Eigene („Es gibt sehr schwere Teilchen in unserer Luft“), Namen beschreiben, was man sieht (Schwerluft, Steinwärme, der hängende Mond). Maße bleiben m, s, kg, K. Stilregel in [13.9](weltenbau-archiv-2.md#anfang) |
| 30 | Was ist der Spieler im Spiel: ein Programm wie in KSP oder eine Person wie in Outer Wilds? | **Vorschlag (8. Dezember 2026), Entscheidung offen:** eine **Person** – ein Astronaut des kleinen Programms, der das Notizbuch führt; das Weltraumcenter ist seine Werkstatt und das Büro des Programms, die Kollegen in der Basis sind seine Mannschaft. Wechseln zu einem anderen Schiff bleibt (gebaute Funktion), aber **das Notizbuch hängt an der Person, nicht am Schiff**. Warum: Die Seele ist persönlich, still, allein ([1a](plan-2026-12-26.md#seele)); in [13.5](weltenbau-archiv-2.md#gesellschaft) fliegen von Zehntausenden ein paar Dutzend, und von denen hält **einer** ein Notizbuch – das ist der Spieler. KSP-Modell (der Spieler ist das Programm, jede Rakete ist seine) macht Funde zu Verwaltungsakten. **Stand 8. Dezember 2026: Der Spieler nimmt den Vorschlag an** („wahrscheinlich hast du mit der Person recht“). Der Astronaut trägt **nicht** den Namen des Spielers, sondern einen **neutralen, etwas exotischen** Namen; Vorschläge (Entscheidung später): **Auren, Iven, Solin, Nemi, Oren, Tavi, Kiri, Arun, Ilan, Elu, Maro, Senn, Vale, Siv, Nuri, Rune, Alin, Tev, Ilo, Miren.** Er soll nicht wie die Kollegen klingen, die nach echten Raumfahrern benannt sind (Juri, Valentina, Sigmund, Sally, Alexander, Mae, Thomas, Swetlana, Neil, Samantha) |
| 33 | Wie wird die langsame Zeit nicht langweilig? | **entschieden 8. Dezember 2026: Auto, Boot, Ballon und Frühflugzeug gehören dazu, mit Parkplatz, Hafen und Ballonfeld am Weltraumcenter** ([1b](plan-2026-12-26.md#ist), [Abschnitt 5](plan-2026-12-26.md#schiff)). **Offen:** die Startwerte (Auto 15 m/s, Boot 6, Ballon 3 steigend, Frühflugzeug 35), ob es einen **Zeitraffer für Wege** gibt (heute nur im Stand und fürs Schiff; einmal um die größte Insel sind mit dem Boot gut zwei Stunden), ob die Insel **Wege und Anleger** bekommt, die man anfährt, und in welcher Reihenfolge gebaut wird (Vorschlag: Auto zuerst, Ballon zweitens) |
| 36 | Luft: was beim Durchsehen auffiel ([13.11](weltenbau-archiv-2.md#luftspiel)) | **Stand 0.6.48:** (1) ✅ **Wind gebaut** – glattes Feld je Körper (8/12/6/14 m/s), stärker oben, Böen, wirkt auf Auftrieb, Widerstand und Mach, im HUD als „Wind x m/s“; (4) ✅ **Dämmers Hülle ist Staub** (entschieden 8. Dezember 2026), `drag` 0,15 bleibt. **Offen:** (2) **keine Temperatur je Körper** – Glutstein schallt wie Grünhafen, obwohl heiß; (3) **Luftatmung bei 1 gedeckelt** – Glutsteins 1,33 wirkt nur als Auftrieb/Widerstand |
| 38 | Wie dick wird der Luftsaum gezeichnet? | **geklärt 8. Dezember 2026:** Die Exosphäre bis 3,8 R ist **unsichtbar** (Vakuum); sichtbar ist der Dunst bis 1–4 km über dem Grund, also **1,15–1,4 R**. Das Spiel zeichnet 1,13 R – etwas knapp. **Entscheidung: 1,25–1,4 R**, gebaut in 0.6.49 als `scale` 1,30 (etwa 2 km Saum) |
| 39 | Bekommt der Wind Bänder statt Rauschen? | **entschieden 8. Dezember 2026 (Spieler): ja, Bänder – gebaut in 0.6.50** (zonale Jets, etwa zwei je Halbkugel, mit der Drehung, 14 % Meridionaldrift, Böen). Die Drehung ist schnell, also gibt es **zonale Bänder** ([13.12](weltenbau-archiv-2.md#luftschichten); seit Frage 59 ist die feuchte Luft bedingt labil – Schauer und Gewitter kommen dazu, die Bänder bleiben). Der Wind ist seit 0.6.50 ein Bandfeld; Bänder (Ost–West, rückwärts wegen der Anomalie, 8–15 m/s) wären physikalisch richtiger und für den Ballon schöner |

<a id="bereinigung"></a>
## 10. Anhang (vorläufig): Bereinigung Spiel ↔ Code

Aus dem alten Anhang übernommen (Sichtung vom 11. Dezember 2026, [weltenbau-archiv.md](weltenbau-archiv.md)). Jeder Punkt wird gegen den heutigen Code geprüft und dann an seiner Stelle im Plan, im README oder in stufen/ eingearbeitet oder gestrichen. Vieles wird mit der Umstellung des Codes auf 1:100 ohnehin neu geschrieben; zuerst kommt, was danach noch stimmt (z. B. die still gelockerten Steilheitstests).

**Aus A (Aufbau und Form)**

6. **Wunschliste D:** Einträge nicht in Reihenfolge (0.6.58, 0.6.56, 0.6.55, 0.6.51 …), es fehlen 0.6.52, 0.6.54, 0.6.57, 0.6.59 ff.; der Kopf des Plans nennt 0.6.65, der Text reicht nur bis 0.6.60.
7. **stufen/6-inhalt.md** endet bei 0.6.47; alles danach steht nur im README und im Plan.
8. **README:** „Stand: Stufe 2 ist gebaut“ passt nicht zu 0.6.x; die Chronik ist durcheinander; „Aufbau von src siehe stufen/2-flugprototyp.md“ ist veraltet (heute u. a. `systems/`, `physics/`, `world/`).
9. **Plan 9 „Mögliche Ordnerstruktur“** (Generator in `world/`, `ui/Logbuch`) ≠ wirkliche Struktur (`src/systems`, kein Logbuch-Modul). „Letzte Version 7.x“ passt nicht zur Zählung 0.x.
10. **Weltblatt:** Die Einleitung zu 13 sagt „Weltblatt (geplant)“, Frage 10 „kommt mit dem Weltblatt“, Weiterarbeiten „Vor dem Weltblatt …“ – `src/world/sheet.test.ts` gibt es längst.

**Aus C (Zahlen im Code gegen Texte)**

| Größe | Werte und Stellen |
|---|---|
| Druck Landeplatz | „0.30 bar“ (README) · 0,27 bar (Plan, Landeplatz) – Code `p0: 30000` ist der Meeresspiegel |
| Mitteltemperatur | 12 °C (HUD 0.6.55) · 20 °C (0.6.65); Code `ground: 288` (15 °C) – prüfen, welcher Wert gemeint ist |
| Wind am Boden Grünhafen | 8 m/s (README 0.6.48, Code `wind: 8` als Körperwert) · 4,4 m/s (13.30: 55 % des Jets) |

**Aus D (Berge, Meer, Landeplatz)**

1. **Gipfelhöhe Grünhafen** wandert: 630 (stufe 2) → 1000/350 (10.3.3 Geschichte) → 254 (0.6.6) → 620 („vorher 620“ in Plan 3, 13.6, 13.15, 13.32) → 550 (README „von 550“, Tabelle 13.33) → 567/568/560 (Frage 34, Zonentabelle 13.4, 13.31) → 626 → **724** (Code-Kommentar, heute). Viele Texte nennen noch einen alten Wert als „heute“.
2. **Steile Fläche:** Plan 3 und README „3,3 % des Landes steiler als 50°“, 13.33 „1,7 %“ für peaks 150. Die Prüfung warnt ab **3 %** (`systems/check.ts:168`), Stufe 3.5 Punkt 6 nennt „> 1 %“ – mit 3,3 % würde die Warnung anschlagen.
4. **Wasser:** Abschnitt 6 „Wasserfläche … noch nicht gebaut“, Frage 34 „noch nicht gebaut“ – gebaut seit 0.6.59.1 (42 %, `landBias -0.08`). Weiterarbeiten 5 „zuerst mehr Wasser“ und „vor dem Ballon muss Wind gebaut werden (heute steht die Luft still)“ – Wind gibt es seit 0.6.48. Tabelle 13.31 „wie gebaut 22 %“.
5. **Höhe Landeplatz:** 130 m (13.8, 0.6.18) · 135 m (13.31) · 126 m.
6. **Breite der Basis:** 14° N (6-inhalt 0.6.21) · 7,6° S (0.6.26, Wunschliste A) · **15° S** (README, Plan 3). Der **Code-Kommentar** in `systems/standard.ts:69` sagt noch „leaning so that the base lies at 14° north“.

**Aus E (Kiesel)**

3. **Gezeitenregel widersprüchlich:** 6-inhalt 0.6.40 „von beiden Seiten zum synchronen Radius gezogen, Bindung 10⁴–10⁵ a“ · 13.8 und Code-Kommentar (`standard.ts:117`) „der synchrone Radius ist kein Attraktor, wer innen gegenläufig ist, fällt“.

**Aus F (Ringfels, Salzlauf, Dämmer)**

1. **Mondbahnen:** Plan 3 Standardtabelle (Groß) Hüter/Nuss/Treiber 4,3/5,7/7,3 km · 0.6.61 10,4/16,0/25,5 km Kop (Code Groß 4 259/6 550/10 440 → passt zu 0.6.61). 6-inhalt-Tabelle (Kop): Radius 5 860 m, Bahn 732 km, Monde 8,25/11,1/14,05, Ringe 8,5–13,7 km, Dämmer 146 km, „vier Monde“ – alles alt.
2. **Zahl und Art der Schäfermonde:** README „zwei Schäferhundmonde + Lückenmond“ · README 0.6.61 „drei Schäfermonde“ · 13.34/README 0.6.64 „sechs Schäfermonde“. Im Code sind es drei Monde bei Ringfels (Hüter, Treiber = Schäferhund; Nuss = Lückenmond) und drei bei Salzlauf (Muschel = Schäferhund, Perle = Lückenmond, **Schaum = „Eismond“**, nach 13.23 ein eingefangener unregelmäßiger). „Sechs Schäfermonde“ stimmt also weder in der Zahl noch in der Art.
3. **Masse:** „doppelte Masse“ (README 0.6.59, Plankopf „Ringfels ×2“) · ×1,59 (13.23, 13.30, Code-Kommentar „not twice“).
4. **Bahn:** 3 401 · 3 398 km. „drei Stufen“ · „wenigen Stufen“ (Gelände).
5. **Dämmer-Bahn:** 60 km Groß / 146 km (alt) · 120 km (Code 49 134 Groß ×2,44).
6. **Was Dämmer ist** – sechs Fassungen: „dichte orange Dunstluft“ (Plan 3, README „wie Titan mit Dunst“, Code-Kommentar `standard.ts:162` „thick orange haze and dark methane lakes, like Titan … a glider's world“) · „zweieinhalbmal so zäh“ (6-inhalt) · „Staub“ (README, 0.6.48, Zahlentabelle „0 Pa“) · „keine Luft, nur Geysir-Hülle“ (Plan 2, 13.10, 13.17) · „Staub und Asche“ (13.11) · „Staubmond“ (13.19).

**Aus G (Frostkern, Kleinplaneten)**

5. **Frostkern:** „sechs Geysire“ (Weltenbau) – im Code gibt es keine Geysire (weder Frostkern noch Dämmer).
6. **Kleinplaneten Scherbe, Flocke, Krümel, Scholle** und Scherbes Mond (13.2x) – im Code nicht vorhanden, README erwähnt sie nicht; im Plan nicht als „geplant“ markiert.

**Aus H (veraltete Code-Aussagen)**

6. **Veraltete Code-Aussagen im Weltenbau:** 13.11 „Druck nicht im Code“ (p0 seit 0.6.55); Frage 36 „offen: keine Temperatur je Körper, Luftatmung“ (gebaut 0.6.51); 13.11 Punkt 1 Wind „55 → 130 % gleichmäßig nach oben“ (Jet seit 0.6.55, Code `wind.ts:36` 55/130/85 %); Frage 39 Restsatz „Bänder wären physikalisch richtiger“ (Bänder gebaut).

**Aus K (Spiel/Dokumente ↔ Code)**

| Text sagt | Code/Stand |
|---|---|
| Notruf auf Taste N (stufe 2) | `input/bindings.ts:26` N = Schub auf null (`throttleCut`), Notruf ist ein Knopf |
| Schaden: 3 Hüllenpunkte, Neustart am Landeplatz, kein Game Over (Plan 5, stufe 2) | Besatzung, Vermisste, Weltraumcenter gebaut; Hülle `x/3` gibt es weiter (main.ts) |
| Fahrwerk-Grenzen 5/3/25 m/s (stufe 2) | 11/9/30 (Plan 10.3.3); Code `safeGearSpeed 11`, `safeHullSpeed 9` |
| Isp 320/3 200 (stufe 4 „Gebaut“) | `ship/spec.ts:104` 507/5 070 (seit 0.6.16) |
| Landehilfe „noch nicht gebaut“ (Plan 5) | gebaut (stufe 2) |
| Notreserve (Plan 5) | nicht gebaut (stufe 4) |
| README „unter Hoch bauen nur zwei Helfer“ | stimmt mit `terrainPool.ts` (Hoch bis vier, Mittel/Niedrig zwei) – aber 0.6.39-Text klingt anders, prüfen |
| Gamepad (Plan 2, optional) | nicht gebaut, nirgends als offen geführt |
| Spielstände nur für das geflogene Schiff, zu Fuß nicht (stufe 5) | Spielstand v5/v6 hält Besatzung und Fußgänger; `SAVE_VERSION = 6` |
| Spielstand v7 | doppelt vergeben: Notizbuch (erkundung.md) und Fahrzeugart (Plan 5/13.9) |
| „Flamme zeigt immer nach unten“ (stufe 5) | Gondeln drehen sich |
| „fünf Größen“ (stufe 3.5) | sechs Größen |
| Plan 7 Laden-Liste ohne Kopernikus; „Exzentrizität (heute Kreisbahnen)“ | Kopernikus ist Standard; Komet hat e = 0,66 |
| Grünhafen-Einfluss „etwa 17 km“ (Plan 4, 6-inhalt) | 32,1 Kop / 13,2 Groß; Knolle 7,2–7,6 · 10,2 km |
| Plan 3 „Planeten 1 000–3 000 m Radius“, „5–12 m/s²“ | Ringfels 3 024, Salzlauf 4 860 m; Frostkern 4 m/s² |
| „Alle Bahnen außer Kiesels prograd“ | Dämmer auch rückläufig (`i: π − plane.i`) |
| Delta-v-Tabelle „Stand 0.6.20“, „Transfer kostet fast nichts“ | vor 0.6.59 (Sonne ×100) |
| 1b „äußerste Bahn ~290 km“, Frage 9 „Ringfels ~290 km“ | 3 401 km |
| 1b „Fortbewegung: Auto, Boot …“ in der Spalte „gebaut“; „fliegt ein Schiff, das man nicht gebaut hat“ | Fahrzeuge nicht gebaut; Spieler baut Schiffe |
| Plan 6 „Wolken – nächste Schritte“, E-Liste ohne ✅ | Wolken gebaut 0.6.50 |
| D „Ziel durch Klick“ als offen | „gebaut in 0.6.38“ im selben Eintrag |
| erkundung.md Haken 6 „Drehung kommt erst mit Stufe 6“; Reihenfolge-Punkte | Drehung gebaut; Punkte erledigt |
| erkundung.md „Teilchenzähler“ / „Zählrohr“, „Logbuch“ / „Notizbuch“ | Namen uneinheitlich |
| Hüpfer: „der Anfang geht Stufe 7 vor / erstes Fahrzeug im Weltraumcenter“ (10.6, 13.9), „mit ihm beginnt der Spieler“ (erkundung) · „kommt nach 5 und 6“ (Weiterarbeiten 7) · „Auto ist erstes Fahrzeug“ (Plan 5) | Reihenfolge ungeklärt |
| Plan 3 Standardtabelle „in den Mockups so umgesetzt“ | Mockups überholt |
| Zahlentabelle Spalte „Bahn heute“ | enthält 0.6.58-Werte; 13.23 „heute 1,8–2,3“ ebenso |
| 13.26 Brocken „40–380 m“ in einem Kopernikus-Abschnitt | Groß-Werte |
| 13.26 Sonne kleiner zeichnen, Planeten mit Phasen („heute Marken“) | nicht gebaut, nicht als Wunsch geführt |

**Aus L (Welt ↔ Code)**

1. **Dämmer ist im Code ein Titan:** `systems/standard.ts:186–193` – `liquid: 'methane'`, Seen (`seaLevel -10`), Atmosphäre mit `drag 0.15`, `wind 14`, Schall (64/65 m/s im README), aber `p0: 0`. Der Weltenbau (13.10, 13.17) sagt: keine Luft, nur Geysir-Hülle. Ein luftloser Körper mit Wind, Widerstand und Schall widerspricht beidem.
2. **Glutstein hat im Code Lava** (`liquid: 'lava'`, Hülle verbrennt, main.ts:1111–1122), der neuere Weltenbau Schwefelseen bei 500 K.
3. **Reif auf Ringfels:** 13.34 begründet den Reif mit Salzlaufs entweichender Luft. Im Code tragen auch Hüter/Nuss/Treiber `frost: 1`, und die Ringe von Ringfels sind seit 0.6.64 reifweiß (`world/belt.ts:99`) – 3 401 km von Salzlauf entfernt.
5. **Wasser als Boden:** Regel „Wasser ist kein Boden“ (stufe 2, Plan 4) gegen Salzlauf (nur Ozean, `liquid: 'water'`) – wo landet man dort? Im Text nicht geklärt.
6. **Schall nach Breite:** 13.35 115 → 109 m/s, `wind.ts` kennt die Breite – ob `sound.ts` sie nutzt, prüfen.

**Aus M (Wiederholungen im Spiel)**

- **README ↔ Plan:** Das README wiederholt große Teile des Plans und die Versionschronik (116 m/s steht zweimal im README selbst).
- **Wunschliste D ↔ stufen/6-inhalt.md ↔ 13.11/13.12:** Wind, Schall und Wolken sind je dreimal beschrieben, mit abweichenden Zahlen (siehe C).
- **Hüpfer:** Plan 5, 10.6, 13.9, Frage 28, Weiterarbeiten 7, erkundung.md.
- **Langsame Zeit / Zeitalter vor dem Flug:** 1b, 5, 10, Fragen 32/33, erkundung.md.
- **Kopernikus-Zahlen:** drei Tabellen (Plan 3, 6-inhalt, Zahlentabelle in 13) mit verschiedenen Ständen.

**Aus O.0 Punkt 10 (Bahnen und Δv im Spiel)**

10. **Bahnen und Δv im Spiel (Abschnitt 5, Fragen).** Die Δv-Tabellen sind von vor der ×100-Sonne: der Transfer kostet 51–158 m/s (8–22 % der Reise); Bahnplanung spart jetzt Treibstoff; Tankgrößen 450/750 m/s gelten nicht mehr. Ebenenwechsel: Glutstein (12,5 km) und Frostkern (73 km) liegen bis jenseits ihres Einflussbereichs neben der Ebene („man trifft trotzdem“ falsch), am Knoten eingefaltet kostet der Wechsel aber nur 0,3–12 m/s statt 79/14/19. Gürtel-Ankunft v_∞ ≈ 231–234 m/s, nicht 440 (Schluss „Einfang schwer“ bleibt). Das System verletzt die eigene Regel R3 (Grünhafen–Dünenkamm 3,033:1, 1,1 % neben 3:1; Ringfels–Salzlauf 0,2 % neben 7:3).

**Aus O.0a (Steilheit)**

| Anhang | Entscheidung |
|---|---|
| D Steilheit | 3,1 % des *Landes* (1,7 % der ganzen Fläche) – README/Plan 3 haben recht, 13.33 verwechselt die Bezugsfläche; die genannte 55°-Grenze ist gerissen, Tests wurden still auf 57°/58° gelockert |

**Aus O.1 (Prüfung der Spielabschnitte 0–12, Stand 10. Dezember 2026; Zeilennummern beziehen sich auf das alte plan.md)**

Grundlage: `src/systems/standard.ts` (k = SIZE_SCALE.kopernikus = 6350/2600 = 2,4423; Sonne ×100 mit SUN_F = 100^⅓), `check.ts` (GM = g·(R·k)², SOI = a·(m/M)^0,4), `sound.ts`, `sheet.test.ts`. Masse/Dichte mit G = 1000·6,674·10⁻¹¹. Skripte: `pruefung/o1/` (sys.py, more.py, air.py, chk.ts; chk.ts ruft `checkSystem(standardData('kopernikus'))` und tastet Grünhafen mit 200 000 Punkten ab).

---

##### 1b / 2 Entscheidungen (Zeilen 99–183)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 99, 591 | Schall 120 m/s, Falke über Grund fast überall Überschall (240 m/s = Mach 2) | c = √(γkT/m): γ 1,33 → 120,3; γ 1,23 (Code) → 115,7 m/s | ✓ (rechnerisch) / ⚠ (Physik) | Rechnung stimmt mit dem γ im Code. Das γ selbst ist für das Gas falsch, siehe 13er-Block unten (Z. 591/599): ein realistisches γ ≈ 1,05 ergibt c ≈ 106 m/s. Der Überschall-Befund wird damit noch stärker. |
| 106, 123 | Heimat 12,7 km, Bahn 250 m/s | 2·6350 m; √(9,81·6350) = 249,6 | ✓ | |
| 106 | „äußerste Bahn ~290 km“ | heute: Ringfels 3 401 km, Salzlauf 5 990 km (Kopernikus) | ✗ | Überholt seit 0.6.59 (Sonne ×100). Das ist der Wert vor 0.6.59, bei Groß. |
| 117 | 2,8 kg/m³ Luft | ρ = pM/(RT) = 30 000·0,222/(8,314·288) = 2,78 | ✓ | |
| 182 | „ohne Schwerluft hält kein Körper Luft, erst ab etwa 90 km Radius“ | λ = gRm/kT = 10 bei g = 9,81 (festes g), N₂, 288 K → R = 87 km | ⚠ | Gilt nur bei festem g = 9,81. Bei Erddichte (Skalierung wie im Spiel, g ∝ R) reichen 26 km (λ 12,2), wie Frage 35 selbst nachträgt. Die Zeile widerspricht der eigenen Nachrechnung. Richtig ist **26 km bei Erddichte** (oder 87 km bei g = 9,81). |
| 183 | Skalenhöhen nach 222 u und Bodentemperatur | H = kT/(mg) Grünhafen 1 100 m (Code 450·k = 1 099) ✓; Dünenkamm 1 249 (Code 511·k = 1 248) ✓; Glutstein 2 676 (Code 1096·k = 2 677) ✓ | ✓ | |

##### 3 Maßstab und System, Tabelle Groß (Zeilen 186–219)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 192 | Sonne R 10 000 m, GM 5,64·10¹⁰ | 564·10⁸ | ✓ | |
| 193 | Planeten R 1 000–3 000 m | Salzlauf 4 860 m, Ringfels 3 024 m (Groß) | ✗ | Der Bereich ist veraltet und muss bis ~5 000 m gehen. |
| 195 | Neigungen 3,5/1,5/2,5°, Wanderer 29°, Brocken ≤ 1,4° | Daten: 0,5 rad = 28,6°, 0,025 rad = 1,43° | ✓ | |
| 195 | „höchstens einige Kilometer neben der Ebene, die Einflussbereiche trifft man trotzdem“ | max. Abstand von der Ebene = a·sin i. Kopernikus: Glutstein 12,5 km (SOI 6,0), Dünenkamm 26 km (SOI 44,7), **Frostkern 73 km (SOI 56)**; Groß: Frostkern 30 km (SOI 23) | ✗ | Seit 0.6.59 (Bahnen ×4,642) sind es Dutzende km. Abseits der Knotenlinie verfehlt man **Glutstein und Frostkern** ohne Ebenenwechsel. |
| 196 | Sonnenaufgang alle 19,9 min, im Westen | 1/(1/30 + 1/59,31) = 19,92 min, rückläufig | ✓ | |
| 196 | Äquator 22 m/s | 2π·6350/1800 = 22,17 | ✓ | |
| 196 | „Umlaufbahn kostet etwa 44 m/s mehr“ | 2·22,2·cos 15° = 42,8 | ≈ / ⚠ | Gilt nur, wenn man unbedingt nach Osten (prograd zur Bahn) in die Umlaufbahn will. Man kann nach Westen starten und spart 22 m/s. Auch Abflüge zu anderen Planeten lassen sich aus einer rückläufigen Parkbahn brennen, denn die Richtung der Austrittshyperbel hängt nur vom Brennort ab. Es ist also kein Zwangsaufschlag. Ziel Kiesel: der Start nach Westen ist sogar der richtige. |
| 196 | Glutstein Drehung 14,6 min, Jahr 17 | 1/(1/120 + 1/16,64) = 14,61; Jahr 16,64 | ✓ | |
| 196 | Dünenkamm 60, Frostkern 40, Ringfels 38,6, Wanderer 17 min | 60,0 / 40,4 / 38,64 / 17,2 | ✓ | |
| 196 | synchroner Radius 31,9 km, Kiesel innen bei 28,1 km | (GM·T²/4π²)^⅓ = 31,90 km; a = 11 500·k = 28,09 | ✓ | |
| 196 | Kiesel überholt den Boden in 2,4 h (143 min) | Umlauf 24,78 min; 1/(1/24,78 − 1/30) = 142,5 min | ✓ | Der Code-Kommentar in standard.ts („Its own lap is 26.4 min“) ist veraltet. |
| 196 | Konzept: Mond gegen die Drehung fällt immer, mit der Drehung innen fällt / außen wandert | Gezeitenmoment ∝ sign(n−Ω) | ✓ | |
| 196 | Zeiten wachsen mit √Größe | T ∝ √(R/g) bei festem g | ✓ | |
| 197 | Bahnradien 84–896 km (Gürtel), Wasserplanet 2 453 km | 18 000·4,642 = 83,6; 193 000·4,642 = 895,9; 5 990/2,442 = 2 452,6 | ✓ | |
| 198 | Umlaufzeiten 16,6 min … 6,5 h, Ringfels 18,9 h, Gürtel 9–9,7 h, Wasser 44,1 h | Kopernikus: 16,64 min / 6,54 h / 18,87 h / 9,00–9,73 h / 44,1 h | ✓ (Kopernikus) / ✗ (Einheit) | Die Tabelle ist laut Z. 201 in Groß-Maßen. Die Zeiten sind aber Kopernikus-Zeiten; bei Groß sind sie um den Faktor 1,563 kürzer (Glutstein 10,6 min). |
| 199 | Glutstein–Grünhafen 111 km, gut 9 min bei 200 m/s; Hohmann → Dünenkamm 37 min | 195,0 − 83,6 = 111,4 km → 557 s; Hohmann Groß 36,5 min | ✓ | Groß-Werte, stimmig. |
| 201 | ×10 → Geschwindigkeiten, Zeiten ×≈3; GM ×100; „kleiner“ 65 m, „größer“ 26 km | √10 = 3,16; k² = 100; 2600·0,025; 2600·10 | ✓ | |
| 210 | 9,81 m/s² = Erddichte bei 1000·G (Kopernikus) | g = 4/3·π·G·ρ·R = 4/3·π·6,674·10⁻⁸·5514·6350 = 9,79 | ≈ | 0,2 % daneben; „genau“ ist leicht übertrieben. |
| 211 | Kiesel 11,5 km, SOI 1,2 km (Groß) | SOI Groß = 2 820/2,442 = 1 155 m | ✓ | |
| 214 | Ringe 1,46–3,24 R | 4410/3024 = 1,458; 9800/3024 = 3,241 | ✓ | Die Roche-Grenze aus dem Code-Kommentar (3,37 R = 24,9 km) passt zu Ringteilchen mit ρ ≈ 920 kg/m³ (Eis) ✓. |
| 215 | Hüter/Nuss/Treiber 4,3 / 5,7 / 7,3 km (Groß) | Daten seit 0.6.61: 4 259 / 6 550 / 10 440 m | ✗ | Nuss und Treiber sind veraltet: richtig sind **6,55 / 10,44 km**. |
| 216 | Dämmer 60 km um Ringfels (Groß) | Daten seit 0.6.62: 49 134 m | ✗ | Richtig ist **49,1 km** (Kopernikus 120 km, wie in der Tabelle Z. 233). |
| 217 | Wanderer a 316 km, e 0,66 | 68 000·4,642 = 315,6 | ✓ | |
| 218 | Salzlauf Ringe 3,6–6,2 R | 17 496/4 860 = 3,60; 30 132/4 860 = 6,20 | ✓ | |

##### 3 Kopernikus-Tabelle (Zeilen 221–241)

| Z. | Behauptung | Nachgerechnet (`checkSystem` bei Kopernikus) | Urteil | Anmerkung |
|---|---|---|---|---|
| 225–235 | Radien, Bahnen, SOI, Kreisbahn, Flucht | Glut 2 687/204,1 km/6,03/137,1/193,9; Grün 6 350/476,1/32,05/249,6/353,0; Kiesel 1 343/28,09/2,82/30,7/43,4; Düne 4 885/997,6/44,72/171,2/242,1; Frost 4 152/1 678/56,16/128,9/182,3; Wanderer 733/771/1,47/8,6/12,1; Ring 7 386/3 401/197,3/192,2/271,8; Dämmer 1 710/120,0/22,4/48,9/69,2; Salz 11 870/5 990/532,3/258,3/365,3 | ✓ | alle innerhalb der Rundung |
| 226–234 | Flüge 705 / 646 / 646 / 761 / 859 m/s; 18 / 57 / 101 min / 4,1 h / 8,8 h | 705,5 / 646,4 / 646,1 / 760,8 / 858,9; 17,9 / 57,1 / 100,9 / 243,6 min / 524,8 min | ✓ | |
| 235 | Gürtel 2 075–2 187 km, Knolle SOI 7,2–7,6 km, 16/23 m/s, 580–584 m/s, 130–139 min | a 2 076–2 186; Knolle (a = 2 166 km) SOI 7,51; 16,0/22,6; 579–584; 130,1–138,7 | ✓ | |
| 237 | Ebenenwechsel Glutstein 79, Dünenkamm 14, Frostkern 19 m/s „am Knoten gebrannt“ | 2·v_Planet·sin(i/2) = 78,4 / 15,2 / 19,5 | ≈ (Formel) / ⚠ (Konzept) | Das ist ein **eigener Brennvorgang bei Bahngeschwindigkeit**. Liegt der Knoten am Abflug- oder Ankunftsort (dann liegt auch der andere Endpunkt auf der Knotenlinie), wird der Wechsel in den Hyperbel-Brennvorgang gefaltet und kostet durch den Oberth-Effekt fast nichts: Glutstein +11,7 m/s bei der Ankunft bzw. +2,5 m/s beim Abflug, Dünenkamm 0,3–0,7, Frostkern 0,5–2,0. Abseits der Knoten braucht es einen Brennvorgang auf halbem Weg (Größenordnung v_Transfer·sin i, für Glutstein ~50–90 m/s). Die Tabelle überschätzt also den Fall „am Knoten“ etwa ×7. |
| 237 | Groß: 160 / 226 / 413 m/s; ×1,56 | 159,7 / 225,9 / 413,6; √2,442 = 1,563 | ✓ | |
| 238 | Grünhafen–Dünenkamm hin und zurück 1 290 m/s | 2·646,4 = 1 292,8 | ✓ | |
| 239 | Fernbild 9,7 m/px statt 4 m | (π/2)·R/1024: 9,74 / 3,99 | ✓ | |
| 240 | höchster Berg 724 m, 3,3 % des Landes steiler als 50° | 200 000 Stichproben: Maximum **748 m**. checkSystem: steep 1,6 % der Oberfläche, Meer 41,2 % → 2,7 % des Landes (±0,6 bei 1 500 Stichproben) | ≈ | Der Code-Kommentar in standard.ts sagt 1,7 %. Das passt zum Flächenanteil, nicht zum Landanteil: einheitlich angeben, worauf sich der Anteil bezieht. |
| 240/394 | feinste Stufe 8 statt 7, etwa 1 m zwischen den Punkten | 9 975 m/2⁸/32 = 1,22 m (Kop.), 4 084/2⁷/32 = 1,0 m (Groß) | ✓ | Annahme: 32 Segmente je Kachel (35² Höhen mit Rand, Z. 395). |
| 241 | dichte Brocken 48 und 41 m | Daten | ✓ | |

##### 3 „System in Zahlen“ (Zeilen 244–281)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 248 | Sonne alt 12,2 km, 5,04·10¹⁶, 742; neu 24,4 km, 5,04·10¹⁸, 82 500, 564, 5 249 | M = 564·24 423²/G = 5,04·10¹⁸; ρ = 82 500; v = √(2gR) = 5 249 | ✓ | |
| 249–258 | Dichten, Massen, Fluchtgeschwindigkeiten aller Körper | Glut 9 320 / 7,57·10¹⁴; Grün 5 526 / 5,93·10¹⁵; Kiesel 1 864; Düne 4 394 / 2,14·10¹⁵; Frost 3 446 / 1,03·10¹⁵; Ring 2 422 / 4,09·10¹⁵; Dämmer 2 929 / 6,13·10¹³; Wanderer 488 / 8,0·10¹¹; Salz 1 694 / 1,186·10¹⁶; Hüter/Nuss/Treiber 5,1/1,8/4,0·10¹²; Perle/Muschel/Schaum 3,3/1,2/1,5·10¹¹⁻¹² | ✓ | |
| 249 | Glutstein „1 Pa (SO₂)“ | Der Code rechnet H mit 222 u (2 677 m). SO₂ (64 u) hätte H = 9,3 km und λ = 0,29. | ✗ (Konzept) | Gas und Skalenhöhe passen nicht zusammen. Bei λ = 1,0 (oder 0,29) ist keine Luft gebunden (Abfluss mit ~Schallgeschwindigkeit, Lebensdauer von 1 Pa ~Sekunden bis Stunden, Bedarf ~10⁵–10⁶ kg/s). Der Kommentar in sheet.test.ts „thin but bound“ ist falsch: eine Hülle bei λ ≈ 1 ist ein Wind, keine Atmosphäre. |
| 252 | Dünenkamm 3 mbar, „hält seine dünne Luft knapp“ (auch Frage 49) | λ = 3,9 bei 200 K | ⚠ | Wäre die Hülle bis weit hinauf 200 K warm, ergäbe das einen Parker-Wind (Schallpunkt 1,95 R). Die Energie begrenzt den Verlust auf ~9·10⁵ kg/s, die Luftmasse (1,5·10¹⁰ kg) wäre in **Stunden** fort. „Hält knapp“ gilt nur mit einer sehr kalten Oberschicht. Das muss gerechnet sein, nicht behauptet. |
| 258 | Wasserplanet 275 K, 3 bar (210 u) | T_eq (A 0,3) = 81,3 K aus L = 0,024·σ·5000⁴·4π·24,4 km² = 6,4·10¹⁵ W | ✓ (81 K) | Das Treibhaus von 81 → 275 K ist hier nicht geprüft (13.x). |
| 260 | Kleinplaneten: Massen, g, Flucht | Scherbe 1,41·10¹³ / 0,419 / 35,5; Flocke 3,77·10¹² / 0,252 / 22,4; Krümel 9,0·10¹¹ / 0,168 / 14,2; Scholle 3,35·10¹³ / 0,559 / 47,3 | ✓ | |
| 260 | „81 K (T_eff)“ für alle vier | T ∝ a^-½ von 81 K bei 5 990 km: Scherbe 70,8, Flocke 58,5, Krümel 64,3, Scholle 49,6 K | ✗ | 81 K gilt nur im Abstand von Salzlauf. |
| 264–279 | alte Bahnen/Jahre (0.6.58), neue Bahnen, Jahre, Hill, SOI | Hill: Glut 7,52, Grün 34,84, Düne 52,0, Frost 68,6, Ring 219,9, Salz 552,5, Kiesel 2,87 ✓; Jahre: Kiesel 24,78 min, Dämmer 4,39 h, Wanderer 122 min, Hüter/Nuss/Treiber 6,73/12,83/25,82 min ✓; Scherbe 3:2 → 5 990·1,5^⅔ = 7 849,5 km, 66,2 h ✓; Krümel 2:1 → 9 508,6 km, 88,2 h ✓; Flocke 4,89 d ✓; Scholle 8,02 d ✓; Dämmer 0,546 r_H ✓; alte Jahre (Kiesel 26,4, Hüter 6,0, Nuss 9,4, Treiber 13,3, Dämmer 7,47 h) ✓ | ✓ | |
| 270 | SOI Hüter/Nuss/Treiber 0,6 / 0,9 / 1,2 km | auf den heutigen Bahnen 0,72 / 0,73 / 1,60 km | ✗ | Die Werte gehören nicht zu den fett gesetzten Bahnen (10,4/16,0/25,5 km). |
| 274 | SOI Perle/Muschel/Schaum 0,6 / 2,2 / 4,3 km | 0,59 / 2,10 / **3,92** | ✗ (Schaum), ≈ (Muschel) | |
| 279 | Gürtel: SOI 0.6.59 „10,2 km (Knolle)“ | 7,51 km (die 10,2 sind der Wert vor 0.6.59: 7,51/0,7356) | ✗ | **7,5 km** ist richtig, wie in der Kopernikus-Tabelle Z. 235. |
| 233/271 | Dämmer SOI 22,3 km | 22,37 km; der Hill-Radius von Dämmer ist aber nur **20,5 km** | ⚠ | SOI > Hill, weil m/M = 0,015 groß ist (r_SOI/r_H = 3^⅓·(m/M)^(1/15) = 1,09). Im Saum zwischen 20,5 und 22,4 km rechnet das Spiel um Dämmer gebundene Bahnen, die real nicht gebunden wären. Klein, aber der einzige Körper mit diesem Fall. |
| 281 | ×100: v ×4,642 (181 → 841 m/s), SOI −26 %, Hill unverändert | √(3,364·10⁹/102 600) = 181; 840,6; 4,642·100^-0,4 = 0,7356; 4,642·100^-⅓ = 1 | ✓ | |
| 288 | v = √(2gr); Grünhafen Groß 226; Kiesel bräuchte 0,02 m/s² für 5 m/s | 225,9; 25/1100 = 0,0227 | ✓ | |
| 291 | „Brocken haben die Dichte von Kiesel“ | `beltG = 0,4·r/550`, das ist Kiesels **alte** Schwere (0,4 m/s²). Knolle 1 065 kg/m³, Kiesel heute 1 864 | ✗ | Seit 0.6.17 (Kiesel 0,7) ist der Gürtel nur noch 57 % so dicht wie Kiesel. Entweder den Text oder `beltG` anpassen. |
| 291 | Gürtel 849–896 km (Kop. 2 075–2 187) | 183 000·4,642 = 849,5; 895,9 | ✓ | |

##### 4 Schwerkraft und Bahnen (Zeilen 294–325)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 299 | r_SOI = a·(m/M)^⅖ | Laplace-Formel, so im Code | ✓ | |
| 301 | Start nach Osten „kostet auf Grünhafen doppelt“ | +22 statt −22 m/s gegenüber ruhendem Planeten | ≈ / ⚠ | wie bei Z. 196: nach Westen starten schenkt 22 m/s. |
| 305 | „Sphäre etwa 17 km“, Sprung 0,2–0,5 m/s², 1–3 % des Haupttriebwerks, mehr als in KSP | SOI Groß 13,1 km, Kop. 32,1 km. g_Planet am SOI-Rand = 0,385 m/s² (größenunabhängig), Gezeitenterm der Sonne ~0,2; 0,385/20 = 1,9 %; Kerbin am SOI-Rand 5·10⁻⁴ m/s² | ✓ (Sprung) / ✗ (17 km) | Die 17 km sind veraltet: richtig sind 13,1 km (Groß) bzw. 32,1 km (Kopernikus). |

##### 5 Schiff, Delta-v, langsame Zeit, Hüpfer (Zeilen 328–388)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 340–343 | Groß: Orbit/Flucht 160/226, 110/155, 88/124, 82/117 | √(gR): 159,7/225,9; 109,5/154,9; 87,7/124,1; 82,5/116,6 | ✓ | |
| 340–343 | Bahngeschwindigkeit um die Sonne 116 / 80 / 177 / 62 m/s | alte Sonne (GM 5,65·10⁸, Groß): 116,0/80,1/177,2/61,8 ✓. **Heute** (Groß): 538 / 372 / 822 / 287 | ✗ (veraltet) | Seit 0.6.59 ×4,642. |
| 349–351 | Hohmann 370/345/335 m/s, 26/12/34 min | mit den Bahnen von 0.6.20 und der alten Sonne: Düne 382/36,5 min, Glut 356/11,4, Frost 346/**64,5** min. Heute (Groß): 414/451/413 m/s, 36,5/11,5/64,6 min; Kop. 646/705/646 | ✗ (veraltet) | Die Tabelle passt weder zu 0.6.20 (die Flugzeiten weichen ab, sie stammt von vor 0.6.16) noch zu heute. Die „Direkt mit 200 m/s“-Spalte ist nicht mehr nachrechenbar (?): heute laufen die Planeten mit 260–1 420 m/s relativ zueinander. |
| 355 | „Transfer kostet fast nichts (10–28 m/s), über 90 % gehen für Starten und Landen drauf; Meisterschaft vor allem in der Zeit“ | Kopernikus heute: Transferanteil (Hohmann − Summe der Fluchtgeschwindigkeiten) Glut 158 m/s (22 %), Düne 51 (8 %), Frost 111 (17 %), Ring 137 (18 %), Salz 141 (16 %); v∞ bis 304 m/s | ✗ | Seit der ×100-Sonne ist der Transfer kein „fast nichts“ mehr. Die Folgerung im Spiel kippt teilweise: Bahnplanung (Fenster, Oberth, Knoten) spart jetzt echten Treibstoff, nicht nur Zeit. |
| 356 / Frage 2 | Tank ~450 m/s = Nachbarplanet, ~750 hin und zurück | heute Kop. 646–705 m/s einfach, 1 290–1 410 hin und zurück | ✗ (veraltet) | |
| 357 | 1 min Schweben = 590 m/s | 9,81·60 = 588,6 | ✓ | |
| 358 | luftatmend ~10× sparsamer | Isp Strahltriebwerk ~3 000–6 000 s gegen Rakete 300–450 s | ≈ / ⚠ | Ein **Brenn**-Triebwerk braucht Sauerstoff aus der Luft. Die Luft hat 15 % O₂ (4,5 kPa, Frage 43), also ~0,6× des irdischen O₂-Partialdrucks (21 kPa) pro Volumen. Das trägt, aber die „×10“ sind nicht nachgewiesen. Auf Dünenkamm (3 mbar) und Glutstein ist praktisch kein Oxidator da. |
| 374 | 294 km² Land, 42 % Wasser; Boot 50 km bei 6 m/s = gut 2 h, 10 m/s knapp 1,5 h; Auto 14 min quer | 0,58·506,7 = 293,9 ✓; 50 000/6 = 2,31 h ✓; 1,39 h ✓; der Kreis mit 181 km² hat 15,2 km Durchmesser → 16,9 min bei 15 m/s | ✓ / ≈ | Die Stichprobe (Z. 240) gibt heute 304 km² Land (40 % Meer). |
| 377 | Hüpfer: 1 400·ln(240/180) ≈ 400 m/s, reicht für den Luftrand, nicht für eine Bahn | 402,8 m/s. Ideal (Vakuum) zur Kreisbahn 4 km über Grund: 278 + 25 = **303 m/s** < 400 | ✓ (mit Begründung Luft) | Im Vakuum würde es reichen. Nur der Widerstand verhindert es: 1 m², c_w 0,5, 280 m/s in 2,78 kg/m³ → ~300 m/s² Verzögerung. Die Begründung „die Luft frisst das meiste“ ist also die einzige und trägt. |
| 371 | Ballon mit heißer Luft | Auftrieb Δρ = ρ(1 − T₀/T), 2,3× irdisch | ✓ / ⚠ | Naheliegender wäre in Schwerluft ein **Leichtgasballon** mit jedem gewöhnlichen Gas: Wasserdampf, N₂ oder O₂ gibt 87–92 % von ρ als Auftrieb, etwa 2,4 kg/m³, ohne Brenner. Ein Weltenbau-Befund, kein Fehler. |

##### 6 Oberflächen (Zeilen 393–403)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 395 | 1 225 Höhen, 1 089 Farben | 35², 33² | ✓ | |
| 396 | 1024² je Seite, 24 MB | 6·1024²·4 B = 24 MiB | ✓ | |
| 397 | „alle 30 Körper“ | heute 33 Körper (15 + 18 Gürtel) + Sonne | ≈ | Stand 0.6.25. |
| 400 | 21,9 % Wasser = 396 km² Land | 0,781·506,7 = 395,7 | ✓ | Gipfel/Meerestiefen: ? (alter Geländestand) |

##### 7–9 Generator, Architektur (Zeilen 406–527)

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 427 | nur G·M zählt | Bahnen hängen nur an μ | ✓ | |
| 430 | Kerbin 600 km = 23× „größer“ (26 km); echter Mars-Flug braucht 10⁵× | 23,1; 259 d/10⁵ = 224 s | ✓ | |
| 473–503 | Messwerte | Messungen, nicht nachrechenbar | ? | |

##### 10 Ausbaustufen (Zeilen 530–612), physikalische Punkte

| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 570 | 200-m-Kreisbahn → alle Punkte bei 6 550 m | 6 350 + 200 | ✓ | |
| 591 | 1 km Schall „gut 8 s“ | 1000/116 = 8,6 s | ✓ | |
| 591 | γ = 1,33 → 1,23 „weil die Luft 15 % O₂ führt“ | Siehe unten | ⚠ / ✗ | **Der schwerste Befund dieses Abschnitts.** Ein Perfluorkarbon (C₃F₈ … C₅F₁₂) hat bei 288 K viele angeregte Schwingungsmoden. c_p (Gas) liegt bei ~0,65–0,8 kJ/(kg·K) (zum Vergleich SF₆, 146 u: γ = 1,10; C₃F₈ ≈ 1,06). Mit 85 % Trägergas (256 u) und 15 % O₂ folgt γ ≈ **1,05**, nicht 1,23 oder 1,33. Daraus: c ≈ **106 m/s** (statt 116). Die 1,33 = 6 Freiheitsgrade ohne Schwingungen ist das Modell eines kleinen starren Moleküls; O₂ (γ 1,4) mit 15 % hebt γ nur um ~0,003. Die Richtung „O₂ senkt γ“ ist falsch: O₂ **hebt** γ. Die Senkung von 1,33 auf 1,23 hat in der Plan-Rechnung (Frage 43) einen anderen Grund (schwereres Trägergas), wird hier aber dem O₂ zugeschrieben. |
| 599 | Adiabate g/c_p = 65 / 47 / 40 K/km, mit c_p = 4k/m | 9,81/(4k/m) = 64,9 K/km ✓ (rechnerisch) | ✗ (Physik) / ✗ (Konsistenz) | (a) **Im Code widersprüchlich:** `GAMMA = 1,23` und `CP = 4k/m` passen nicht zusammen. c_p = 4k/m bedeutet γ = 4/3; γ = 1,23 bedeutet c_p = γ/(γ−1)·k/m = 5,35 k/m → 48,5 K/km. Der Kommentar „6,5 Freiheitsgrade, beide passen“ ist falsch (Mayer: c_p − c_v = k/m). (b) **Realistisch:** c_p ≈ 0,8 kJ/(kg·K) → Γ = g/c_p ≈ **12–15 K/km**, also 4–5× flacher. Folgen: Frage 20 („die steile Abkühlung erklärt den Schnee auf wenigen hundert Metern“) kippt, denn 450 m mal 12 K/km sind nur 5,5 K. Frage 37 (Wolkendecke 200 K bei 1,3 km) kippt: 200 K lägen bei ~6–7 km, über `top`. Das HUD zeigt in 724 m Höhe 47 K Abkühlung statt ~9 K. |
| 599 | Schall 116 / 153 / 97 / 65 m/s | √(T/288)·116: 152,8 / 96,7 / 64,8 | ✓ (rechnerisch) | Glutstein mit „SO₂“ hätte 283 m/s. |
| 599 | „Luftatmung bei 1 gedeckelt: dichtere Luft gibt Masse und Schub, nicht besseren Impuls“ | Strahltheorie: Schwebeleistung P = T^1,5/√(2ρA) | ⚠ | Für Propeller oder Mantelstrom (Z. 358 „Propeller-Modus“) **senkt** dichtere Luft den Treibstoffbedarf beim Schweben: ×1/√(ρ/ρ_ref). 2,3× dichtere Luft heißt 1,5× weniger Leistung. Der Satz gilt für ein reines Strahltriebwerk bei fester Austrittsgeschwindigkeit, nicht allgemein. |
| 593 | Weltblatt 0.6.49: Grünhafen λ 5,8, Dünenkamm 2,6, Glutstein 0,6; Glutstein SOI 8 198 m; H 4 274 / 1 868 m | 6 350/1 099 = 5,78 ✓; mit 300 K / 800 K von damals 2,61 / 0,63 ✓; alte SOI 6 031/0,7356 = 8 199 ✓ | ✓ (historisch) | Heute λ 3,9 / 1,0 (Frage 49 ✓). Abrissgeschwindigkeiten: ? (Aerodynamik nicht nachgerechnet) |
| 604 | Refraktion ∝ √(2πR/H): Erde 69, Grünhafen 6; ~0,05° statt 0,57° | 68,6; 6,03; 0,57·6/69 = 0,050° | ✓ / ≈ | „Erdähnliche Luft“ heißt gleiches n−1. Die Schwerluft hat ~0,3× so viele Moleküle, aber ~5× die Polarisierbarkeit (PFC gegen N₂), also n−1 ≈ 1,4× Erde → ~0,07°. Die Schlussfolgerung „kaum sichtbar“ bleibt. |
| 605 | alle 1,1 km ÷ e, 760 m halbiert; an `top` 0,3 % übrig | 1 099·ln 2 = 762; e^(−6350/1099) = 0,31 % | ✓ (Modell) / ⚠ | (a) Konstantes g ist bei H/R = 0,17 schlecht. Hydrostatisch mit g ∝ 1/r² ist es bei h = R noch **5,6 %**, also 18× mehr. (b) `airPressure` und `airDensity` nehmen dieselbe Exponentialfunktion wie isotherm, `airTemperature` aber 65 K/km. Bei 3 km sind p und ρ laut Code 6,5 %, für die Adiabate wären es 1,1 % und 3,4 %. p = ρkT/m gilt im Spiel also nicht. Klein fürs Fliegen, aber ein Bruch im „Weltblatt“. |

##### 12 Offene Fragen (Zeilen 628–687)

| Nr. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
|---|---|---|---|---|
| 7 | Mini-Neptun 100 km, g 28 → 4,2·10¹⁸ kg = 83× alte Sonne; R7 m ≤ 1,2·10¹⁶ (2,4·10⁻³); Wasserplanet 2× Grünhafen, 5,4 Hill | 4,195·10¹⁸; 83,2; 2,38·10⁻³; 1,186·10¹⁶/5,93·10¹⁵ = 2,00; Δa/R_H,mutual = 2 589/478 = 5,42 | ✓ | **„bei 5,99 Mio km“ ✗:** 5 990 km = 5,99·10⁶ **m**. Ebenso Frage 58. Der Kern (6,35 km, 5 526 kg/m³) plus 5,52 km Wasser ergibt genau 1,186·10¹⁶ kg ✓. Außerhalb des Bereichs: der Code-Kommentar „floor 155 bar“ in standard.ts ist ✗, mit Eigengravitation sind es **≈ 381 bar**. |
| 8 | Jetpack 8 < 9,81 | – | ✓ | |
| 10 | Groß mit 1000·G: 13 500 kg/m³; mit Erddichte 2 450·G | 13 497; 2 448 | ✓ | |
| 20 | Luft hält ~1 Mio Jahre mit H = 1,1 km; steile Abkühlung erklärt den Schnee | λ = 5,78 | ⚠ / ✗ | Die Haltezeit hängt exponentiell an der Temperatur der Oberschicht. Bei isothermen 288 K bildet sich ein Parker-Wind (Schallpunkt 2,9 R, ρ_s = ρ₀·e^(1,5−λ)). Die Energiegrenze (2 240 W/m², 2·10¹¹ W absorbiert, gR = 62 kJ/kg) gibt dann ~3·10⁶ kg/s, also **Tage**. Nur eine kalte Oberschicht (≤ 150 K, PFC als IR-Kühler) gibt Jahrmillionen; das muss die Begründung tragen. Der Plan nennt dafür an anderer Stelle 91 Mio a (150 K) bzw. 6,6 Mio a (200 K), hier 1 Mio a: drei Werte. Der „Schnee“-Teil ist ✗, siehe Z. 599 (realistisch 12–15 K/km). |
| 25 | 1,2·10⁸ W = 0,23 W/m²; Radioaktivität 0,007 W/m² | 1,2·10⁸/5,07·10⁸ = 0,237 ✓; H·R/3 mit 3,3·10⁻⁶ W/m³ = 0,007 ✓ (plausibel) | ✓ / ? | Gezeitenleistung der Sonne und 5 kW von Kiesel: ? (13.8, nicht nachgerechnet) |
| 35 | Stickstoff „in Tagen fort“ | λ_N₂ = 0,73 → freier Abfluss; Energiegrenze ~6 Tage, hydrodynamisch sogar Minuten | ≈ | |
| 35 | Eisenkern 10 km, 90 K: λ 15,7 | mit ρ = 7 874 (Eisen): g = 22,0, **λ = 8,2**. 15,7 braucht ρ = 15 000 | ✗ | Der Zentraldruck ist nur 0,9 GPa (Eisen: K = 170 GPa, Kompression < 1 %), also bleibt es bei 7 900 kg/m³. λ 8,2 hält N₂ nur schwach. Der Satz „der erste Ort mit gewöhnlicher Luft“ wird fraglich. |
| 35 | 26 km Erddichte, 288 K: λ 12,2 | 12,18 (N₂) | ✓ | |
| 37 | 150 K → 2,2 km, 100 K → 3,0 km | (288−T)/62: 2,23 / 3,03 | ✓ (rechnerisch) / ✗ (Physik) | hängt an der falschen Adiabate (Z. 599). Dazu: C₅F₁₂ (Siedepunkt 302 K) und C₄F₁₀ (271 K) kondensieren bei den Partialdrücken am Boden (~0,09 bzw. 0,16 bar) nach Clausius-Clapeyron schon bei **~245 bzw. ~230 K** (ΔH ≈ 26/23 kJ/mol, grob ±10 K). Die gewählten 200 K passen nicht zum Trägergas aus Frage 43. |
| 38 | sichtbarer Saum 1,15–1,4 R | ? | ? | Exosphäre 3,8 R nicht nachgerechnet |
| 42/44 | Kiesel 3,8 km innen; Roche 22,3 km; ~4 cm/a; Ring in ~6·10⁴ a (k₂/Q 10⁻⁵) | 31,90 − 28,09 = 3,81 ✓; Roche (flüssig) 2,44·R·(5526/1864)^⅓ = 22,26 ✓. Drift mit konstantem Q: **21 cm/a**, Zeit bis Roche **1,6·10⁴ a**. Mit dem Plan-Faktor (n−Ω)/n = 0,174: 3,7 cm/a und 6,2·10⁴ a | ⚠ | Der Plan mischt die Modelle. Der Faktor (n−Ω)/n gehört zum Modell mit konstanter Zeitverzögerung; „k₂/Q = 10⁻⁵“ ist die Angabe des Modells mit konstantem Q. Bei konstantem Q ist der Mond 4–6× schneller unten. Die Größenordnung der Erzählung („Besucher mit Verfallsdatum“) hält, die Zahl „4 cm/a, fast wie Erde–Mond“ nicht sicher. |
| 44 | 34,5 km = 0,99 Hill-Radien | 34,5/34,84 = 0,990 | ✓ | Kiesel steht bei 0,806 r_H. Selbst rückläufig liegt das am Rand der Stabilität (~0,7–0,9). Im Spiel ist das unsichtbar, weil die Sonne in Grünhafens SOI nicht zieht. Die starke Störung (Evektion) fehlt, Kiesel läuft auf einer perfekten Ellipse. |
| 45 | Flucht in Kiesels Abstand 168 m/s; Gürtel-Fragment käme mit ~440 m/s | √(2GM/a) = 167,8 ✓. Hohmann-artig vom Gürtel: v∞ = **231–237 m/s** | ✗ | 440 = 841 − 400 vergleicht die Bahngeschwindigkeit des Gürtels **dort** mit der von Grünhafen **hier**. Ein fallender Brocken gewinnt aber Geschwindigkeit. Die Folgerung (Einfang schwer) bleibt. Außerdem ist ein dauerhafter Einfang im Zweikörperproblem bei jedem v∞ > 0 unmöglich; „leicht bei co-orbital“ braucht Dreikörper-Dynamik oder Dämpfung. |
| 48/49 | 1 300 K: Schall 255, H 6 955; 500 K: H 2 677, 153 m/s, λ 1,0; Dünenkamm 1 249, 97, 3,9 | 255 / 6 956 / 2 676 / 152,8 / 1,00 / 1 249 / 96,7 / 3,91 | ✓ (rechnerisch) | Die Schallwerte erben das γ-Problem. „λ 1,0“ heißt **nicht gebunden** (siehe Z. 249). |
| 49 | Temperaturen passen zu den Bahnen | T_eq (A 0,3, L 6,4·10¹⁵ W): Glut 440, Grün 288, Düne 199, Frost 154, Ring 108 K | ✓ | Nebenbefund: Grünhafen erreicht 288 K schon **ohne** Treibhaus (A 0,3), trotz 0,3 bar eines extrem IR-aktiven Gases (C₄F₁₀ hat GWP ~9 000). Entweder ist die Albedo viel höher oder die Oberfläche deutlich wärmer: ⚠ für 13.x. |
| 50 | Fusion 0,29 Sonnenmassen (c echt), ~3·10⁵ (c = 300 km/s); Uran 9 M☉; Bildungswärme 208 a; metallisches H 1 207 a | 0,285; 2,86·10⁵; 8,7 (vollständiger Zerfall U-238, 2,1·10¹³ J/kg; in 4,6 Mrd a zerfällt nur ~½ → ~18); 8,3·10⁶ J/kg ✓; 4,79·10⁷ J/kg = Frage 52 ✓ | ✓ / ≈ | Uran nur unter der Annahme, dass alles zerfällt. |
| 51 | 5 000 K, 2,4 % Emissionsgrad, Schale 24,4 km | L = 6,38·10¹⁵ W = 9,2·10³²/4,6 Mrd a = 6,34·10¹⁵ | ✓ | |
| 53 | 9,5·10¹¹ m ≈ 2·10⁶ Bahnen, 37 Lichttage, 120 a bei 250 m/s | 1,995·10⁶; 36,7 d; 120,4 a | ✓ | +4,2 mag: ? |
| 54 | Mc² = 4,5·10²⁹ J; ×2 000; Vernichtung 2 030 M☉; Akkretion 36 000; Hawking 0,24 g, 10⁻⁹ s | 4,54·10²⁹; 2 028; 35 600 (bei 5,7 %); Hawking (G×1000, c/1000): M = 0,237 g, τ = 1,1·10⁻⁹ s | ✓ | |
| 55 | 203 200 %; 0,20 % mit echtem c | 202 800 %; 0,203 % | ✓ | |
| 57 | Hill 34,8 km; 0,806 r_H; 24,8 min | 34,84; 0,806; 24,78 | ✓ | |
| 58 | Δ 5,4 R_H, Periodenverhältnis 2,34 | 5,42; (5 990/3 401)^1,5 = 2,34 | ✓ | Die 2:1-Resonanz liegt bei 3 401·2^⅔ = 5 399 km ✓. Hier auch „Mio km“ ✗ (Mio m). |

---

##### Wichtigste Fehler (nach Schwere)

1. **Wärmekapazität der Schwerluft falsch (γ, Adiabate)**, Z. 591/599, Fragen 20, 37, 43, Code `sound.ts`. Ein Perfluorkarbon mit 220–256 u hat γ ≈ 1,05 und c_p ≈ 0,8 kJ/(kg·K), nicht γ 1,23/1,33 und c_p = 4k/m. Daraus folgen c ≈ 106 m/s und eine trockene Adiabate von **≈ 12–15 K/km statt 62–65**. Es kippen: der Schnee „auf wenigen hundert Metern“ durch Abkühlung, die Wolkendecke bei 1,3 km / 200 K, die HUD-Temperaturen in der Höhe. Dazu ist der Code in sich widersprüchlich (GAMMA 1,23 mit CP = 4k/m, das γ = 4/3 bedeutet). „O₂ senkt γ“ ist falsch herum.
2. **Atmosphären mit λ ≤ 4 sind nicht „gebunden“**, Z. 249/252, Fragen 20, 49, `sheet.test.ts`. Glutstein (λ 1,0) verliert 1 Pa in Sekunden bis Stunden. Dünenkamm (λ 3,9) wäre bei warmer Oberschicht in Stunden leer. Grünhafens Haltezeit (λ 5,8) hängt ganz an einer kalten Oberschicht, warm wären es Tage (energiebegrenzt). Diese enge Stelle (Enge 5) muss mit der Temperatur der Exobase begründet werden. Glutsteins „SO₂“ passt nicht zur Skalenhöhe für 222 u.
3. **Transfers kosten seit 0.6.59 nicht mehr „fast nichts“**, Z. 340–356, Frage 2. Die Delta-v-Tabellen und Folgerungen in Abschnitt 5 sind von vor 0.6.16 bzw. vor 0.6.59. Heute ist der Transferanteil 51–158 m/s (8–22 %), v∞ bis 300 m/s. Bahnkunst spart jetzt Treibstoff, nicht nur Zeit, und die Tankgrößen „450 / 750 m/s“ gelten nicht mehr.
4. **Ebenenwechsel**, Z. 195/237. Seit ×4,642 liegen Glutstein (12,5 km) und Frostkern (73 km) bis über ihre SOI neben der Bezugsebene, „man trifft trotzdem“ ist falsch. Umgekehrt sind die 79/14/19 m/s „am Knoten“ als eigener Brennvorgang gerechnet; in den Hyperbel-Brennvorgang gefaltet kostet es 0,3–12 m/s.
5. **Kiesels Gezeitendrift modellabhängig**, Fragen 42/44. Mit dem genannten konstanten k₂/Q: 21 cm/a und 1,6·10⁴ a bis zur Roche-Grenze statt 4 cm/a und 6·10⁴ a. Der Faktor (n−Ω)/n stammt aus einem anderen Gezeitenmodell.
6. **Gürtel-Einfang**, Frage 45. v∞ vom Gürtel ist ~231 m/s, nicht 440 (falsche Differenz zweier Bahngeschwindigkeiten an verschiedenen Orten). Die Schlussfolgerung bleibt.
7. **Eisenkern λ 15,7**, Frage 35. Das braucht 15 000 kg/m³. Echtes Eisen bei 0,9 GPa Zentraldruck gibt λ 8,2: der „erste Ort mit gewöhnlicher Luft“ ist nicht belegt.
8. **Veraltete Tabellenwerte**, bei denen die Rechnung entscheidet: SOI Knolle **7,5 km** (nicht 10,2); SOI Hüter/Nuss/Treiber **0,72/0,73/1,60 km**; Schaum **3,9 km**; Nuss/Treiber/Dämmer bei Groß **6,55/10,44/49,1 km**; Grünhafens SOI **13,1 (Groß) / 32,1 km (Kop.)**, nicht 17; Kleinplaneten T_eff **71/58/64/50 K**, nicht 81; Gürtel-Dichte = Kiesels **alte** Dichte; Umlaufzeiten der Groß-Tabelle sind Kopernikus-Zeiten; „5,99 Mio km“ = 5,99 Mio m.
9. **Kleinere Konzeptpunkte:** Der 44-m/s-Aufschlag ist vermeidbar (Start nach Westen); Dämmers SOI ragt über seinen Hill-Radius; Druck, Dichte und Temperatur im Code passen nicht zum idealen Gas (isotherme Exponentialfunktion gegen Adiabate); dichtere Luft verbessert sehr wohl den Treibstoffverbrauch beim Propeller-Schweben; außerhalb des Bereichs: der Meeresboden von Salzlauf liegt bei ~381 bar, nicht 155.

<a id="readme-chronik"></a>
## 11. Versionschronik aus dem README (bis 0.6.68)

Am 11. Dezember 2026 aus dem README hierher verschoben, als das README neu gefasst wurde. Wörtlich, mit den Weltzahlen der alten Welt (G = 1000×, Kopernikus, schwere Fluorkohlenstoff- und später Radonluft); nichts davon gilt als Tatsache. Die Bedienung und die Werkzeuge stehen hier in voller Länge, weil das neue README sie nur kurz nennt; sie beschreiben den Code 0.6.68 und gelten für ihn weiter.

### Einleitung und Stand

Ein kleines Sonnensystem zum Erkunden, in 3D im Browser. Eine Sonne, dicht darum kreisende kleine Planeten und ein VTOL-Raumschiff. Man startet auf dem Heimatplaneten Grünhafen, hebt ab und fliegt überall hin. Die Schwerkraft folgt Einflusssphären wie in Kerbal Space Program, und eine Karte zeigt die vorhergesagte Flugbahn.

**Stand:** Stufe 2, der Flugprototyp, ist gebaut: Grünhafen und drei weitere Planeten (Glutstein, Dünenkamm, Frostkern), der Falke, Schweben und Flug, Schwerkraft mit Einflussbereichen, Landen und Schäden, Spielstände. Dazu aus Stufe 3 die Karte und das Sonnensystem: Die Planeten kreisen um die Sonne, außerhalb der Einflussbereiche zieht die Sonne, und die Karte zeigt die vorhergesagte Flugbahn mit Ziel und nächster Annäherung. Navball, Autopilot, Abgleich und Zeitraffer helfen bei der Orientierung. Die Planetengröße (von „Ein kleines bisschen kleiner“ bis „Ein kleines bisschen größer“, Standard ist „Kopernikus“ mit einem 12,7 km breiten Grünhafen) steht in den Einstellungen. Außerhalb von Frostkern liegt ein Asteroidengürtel mit benannten, versteckten und vielen kleinen Brocken. Noch weiter draußen kreist Ringfels, ein Hochlandplanet mit Ringen aus Brocken, durch die man fliegen kann, zwei Schäferhundmonden an den Rändern, einem Mond in der Ringlücke und weit draußen Dämmer, einem Mond wie Titan mit orangem Dunst und Methanseen. Die Planeten drehen sich, mit Tag und Nacht: Grünhafen dreht sich rückwärts (eine Anomalie wie die Venus), einmal in 30 Minuten, die Sonne geht alle 20 Minuten im Westen auf; die Achse ist 22,5° geneigt, Norden liegt auf −y. Kiesel kreist in dieselbe Richtung wie diese Drehung und steht deshalb nicht fest: er wandert in **2,4 Stunden** einmal über alle Längen (143 min – die „Kiesel-Woche“, nach der sich hier der Kalender richtet, weil sie der einzige lange Zyklus am Himmel ist) und nickt dabei um ±22,5°. Die Luft ist schwer: Der Schall läuft nur **116 m/s**, der Falke ist über dem Grund fast immer schneller als der Schall – das HUD zeigt „Mach 2,0“, am Schiff erscheint ein Stoßkegel, beim Durchbrechen knallt es, und die Luft bremst dort stärker. Seit 0.6.48 bläst jede Luft auch **Wind** (Grünhafen 8 m/s am Boden, mit der Höhe stärker, mit langsamen Böen; das HUD zeigt „Wind 8 m/s“), und man hört **andere Flugkörper**: Motoren und Düsen fremder Schiffe und Jetpacks, Knall, Aufprall und Explosionen kommen leiser, dumpfer und später an – auf 1 km ein Fünftel so laut und gut 8 s später, ohne Luft gar nicht. Seit 0.6.54.1 führt die Luft **15 % Sauerstoff** (4,5 kPa – genug zum Atmen, zu wenig für eine Flamme: die braucht bei 0,3 bar über 50 %), und das Trägergas ist dafür schwerer geworden (C₄F₁₀/C₅F₁₂): mittlere Masse, Skalenhöhe und Dichte bleiben gleich, aber der Schall sinkt auf **116 m/s**. Weil Sauerstoff schnell entweicht (τ 10³–10⁴ Jahre), ist der Luftsauerstoff nur wenige tausend Jahre alt – wer ihn misst, misst die laufende Photosynthese. Seit 0.6.54 gilt: **Glutsteins Meere sind flüssiger Schwefel** (500 K, Schwefel schmilzt bei 388 K und siedet bei 718 K), und seine **Metallseen sind die Vergangenheit**: Für 800 K brauchte er eine dicke Treibhausluft, die über Milliarden Jahre ausleckte – erstarrt liegen die Metall-Ebenen heute unter den gelben Seen. Seit 0.6.49 hat **nur Grünhafen echte Luft**: Glutstein ist eine
Exosphäre wie beim Io (Luftfaktor 0,13 – der Falke reißt erst bei 153 m/s ab), Dünenkamm ist dünn (0,20,
125 m/s), Dämmer ist Staub. Landen dort ist Raketenarbeit. Grünhafens sichtbarer Luftsaum ist etwas dicker
geworden (1,3 statt 1,13 Planetenradien). Seit 0.6.50 bläst der Wind in **Bändern** (zonale Jets wie bei einem Gasriesen, mit der Drehung) und Grünhafen hat eine **Wolkendecke** zwischen 1,1 und 1,6 km – die Höhe, in der das schwere Gas kondensiert; sie zieht mit dem Wind. Seit 0.6.51 hat jede Atmosphäre ihre eigene **Bodentemperatur** und damit ihren eigenen Schall: Grünhafen 116 m/s, Dünenkamm 96, Glutstein **153** (500 K), Dämmer 64 m/s (90 K) – und die Luft kühlt mit der Adiabate des jeweiligen Körpers ab (65 K/km auf Grünhafen, 47 auf Glutstein). Auch der **Klang** folgt dem: Auf Glutstein klingt alles 1,7-mal höher, auf Dämmer 0,56-mal so hoch (dumpf und tief) – wie Helium und Schwefelhexafluorid auf der Erde; nur die Cockpit-Piepser bleiben, wie sie sind. Seit 0.6.56 gibt es die **tiefe Wasserwolkenschicht bei 305 m** (feiner als die schwere Decke, ohne eigenen Schatten). 0.6.58 behebt die Windanzeige (sie zeigte im Stand die Bewegung des Bodens und im Flug Unsinn, weil die Geschwindigkeit durch die Luft im gedrehten System blieb). 0.6.57 hat die Wolken an die richtige Höhe gebracht (sie wurde 125 m hoch gebaut, weil die Höhe beim Skalieren vergessen wurde), ihr das grelle Eigenlicht genommen und den Druck im HUD auf die Höhe über Seehöhe umgestellt (auf dem Landeplatz 0,27 statt 0,30 bar). Seit 0.6.55 ist der Wind ein **Jet** (am Boden 55 %, am stärksten bei ~2,9 km mit 130 %, oben 85 %), und die Instrumente zeigen mehr von der Welt: unten links neben dem Wind die **Lufttemperatur** (12 °C), oben rechts unter der Höhe den **Druck** (0.30 bar, auf Dünenkamm 3 mbar, auf Glutstein 1.0 Pa). **0.6.65 macht die Temperaturen breitenabhängig:** Die Basisdaten nennen die *Mitteltemperatur* des Planeten (288 K = 15 °C); der Äquator ist aber wärmer und die Pole kälter. Jetzt gibt es einen Breitenterm (±8 K): Am Äquator 23 °C, auf 15° Süd (wo die Basis liegt) **20 °C**, an den Polen 7 °C – und weil kalte Luft langsamer ist, wandert der Schall von 115 auf 109 m/s. Dazu steht in plan.md 13.35, wie die Temperaturen überhaupt entstanden (rückwärts aus 288 K und Albedo 0,3), was an Regen fällt (2,7 m/Jahr Landregen, kein Gewitter, weil die Luft neutral ist) und warum es *keinen* Klimasimulator braucht. **0.6.64 überzieht Ringe und Schäfermonde mit Reif:** Perfluorkohlenstoff ist als Frost weiß (er ist farblos, aber ein Reif aus Mikrokristallen streut wie Schnee), und Salzlaufs Luft entweicht und gefriert auf den kalten Ringen (92–118 K). Die Ringe haben jetzt eine weiße Palette, und die sechs kleinen Monde (Hüter, Nuss, Treiber, Perle, Muschel, Schaum) tragen einen `frost`-Parameter. **0.6.63 macht Salzlauf zur echten Ozeanwelt:** Sie hatte den Erde-Archetyp und damit Landmassen – bei halb Gestein und halb Wasser wären das Berge von Kilometern Höhe gewesen. Jetzt ist die ganze Oberfläche Meer (ein eigener Archetyp `ozean`), 5,5 km tief über einem 6,35-km-Kern, und das Schiff landet auf dem Wasser. **0.6.62 holt Dämmer herein:** Auf 0,67 Hill-Radien trieb die Sonne ihre Bahnexzentrizität in 3 000 Umläufen auf 0,40 – sie blieb gebunden, aber die Bahn wurde wild. Bei **120 km (0,55 r_H)** bleibt sie über 10 000 Umläufe unter 0,20. **0.6.61 rückt Ringfels' Monde auseinander:** Die drei Schäfermonde standen bei nur 3,0 und 3,6 mutual Hill-Radien – die n-Körper-Rechnung warf sie in 60 Umläufen hinaus. Jetzt sitzen Nuss bei 16,0 km und Treiber bei 25,5 km (5,5 Hill-Radien), und sie halten über **10 000 Umläufe**. Die Ringe wachsen mit (1,46–3,24 Radien, weiter innerhalb der Roche-Grenze bei 3,37). **0.6.60 bringt den alten Schild, den Höhen-Klick und den Wolken-Schalter:** Der Schild ist eine **eigene Geländeprovinz** – 5 % der Oberfläche sind eine dunkle, glatte, kraterübersäte Hochebene ohne Gebirgsketten, dort liegt die lesbare Geschichte des Planeten (plan 13.33). Die **Höhenanzeige oben rechts schaltet per Klick (oder C) zwischen Höhe über Grund und Höhe über Meer**. Und die **Wolken sind standardmäßig aus** – sie sind hübsch, aber noch ein wenig fehlerhaft – mit einem Schalter „Wolken“ in den Einstellungen. **0.6.59.1 gibt Grünhafen sein Meer und seine Berge:** Der beschlossene Wasseranteil ist endlich in den Daten (42 % Meer statt 22 % – die Entscheidung war seit Frage 34 notiert, aber nie gebaut), und die Gipfel steigen von 550 auf **724 m** (Schneegrenze 452 m), was 3,3 % des Landes steiler als 50° macht. Die See ist damit 260 m tief, überall hell und ein einziges Riff (plan 13.31); der Landeplatz wandert auf 15° Süd. **0.6.59 baut das neue Kopernikus-System:** Die Sonne ist **100-mal schwerer** (5,04·10¹⁸ kg) und doppelt so groß (24,4 km), alle Bahnen wachsen um 100^⅓ = **4,642** (Grünhafen 476 km, Ringfels 3 401 km) – die **Umlaufzeiten bleiben exakt** (59-Minuten-Jahr, 20-Minuten-Tag), weil das der Trick der Skalierung ist. Das Massenverhältnis fällt damit von 12 % auf 1,2 %, und das ist es, was das System über Milliarden Jahre zusammenhält (vorher zerfiel es in zehn Umläufen). Draußen steht neu der **Ozeanplanet Salzlauf**: 11,9 km, 5,62 m/s², halb Gestein und halb Wasser, eine **3-bar-Luft** aus schweren Fluorkohlenstoffen (die einzige Stelle im System mit so viel Luft – sein Meer bleibt nur flüssig, weil die Luft dick ist), Ringe bei 3,6–6,2 Radien und drei Monde (Perle, Muschel, Schaum). Ringfels hat die doppelte Masse (Radius 7,39 km, Schwere bleibt 5), **Dämmer läuft jetzt rückwärts** (vorwärts wäre sie in wenigen Umläufen hinausgeworfen worden), und Kiesel kreist bei 28,1 km statt 29,3 – die Einflussbereiche sind mit der schweren Sonne um ein Viertel geschrumpft, und er muss hineinpassen. Nahe am Boden zeigen Navball und Anzeigen das Tempo über dem Boden („Boden“), weiter draußen das auf der Bahn („Bahn“). Was entschieden ist und wie es weitergeht, steht in [plan.md](plan-2026-12-26.md) – dort in **1b**, was dieses Spiel ist und was es nicht ist, und in **2**, die Beschlüsse vom 8. Dezember 2026 –, der Plan für Stufe 2 in [stufen/2-flugprototyp.md](stufen/2-flugprototyp.md).

### Spiel starten, Werkzeuge und Bedienung (Stand 0.6.68)

**Leistungsmessung:** `npm run messung` baut das Spiel, fliegt im Chrome einen Abstieg und einen Tiefflug über Grünhafen und legt die Zahlen nach `messungen/<version>.json`, verglichen mit der vorigen Version.

**Planetenwerkstatt** (nur im Entwicklungsserver): `werkstatt.html` zeigt einen Körper allein aus fünf festen Blicken, mit seinen Werten als Regler, Falschfarben für Höhe und Steilheit und Messwerten. Einstellungen gehen auch über die Adresse, zum Beispiel `werkstatt.html?body=home&layer=slope&p.peaks=90`; mit `&sheet` erscheinen alle Blicke auf einem Blatt. `node scripts/werkstatt.mjs bild.png "body=home"` startet den Server, fotografiert dieses Blatt im Chrome ohne Fenster und gibt die Messwerte aus. Die Abstandsleiter: `&views=m2,m20,m200,km2` (2 m bis 2 km über dem Boden). `&lod=1` färbt die Kacheln nach Feinheit, `&morph=0`, `&detail=0` und `&sharpen=0` schalten Gleiten, Detail und Schärfen zum Vergleich ab; das Blatt nennt je Blick Kacheln, Dreiecke und wie weit eine Kachel ohne Gleiten springen würde. Im Spiel schaltet `?terrain=nomorph,nodetail` dasselbe ab; `?terrain=main` baut die Kacheln wie vor 0.6.27 im Hauptfaden statt in Workern. Die Fernbilder behält das Spiel im Browser (IndexedDB) und liest sie beim nächsten Start; im Entwicklungsserver nur mit `?farcache`.

Im Browser auf „Starten“ klicken. Esc pausiert und öffnet das Menü. Unter „Einstellungen“ lassen sich Eingabe (nur Tastatur oder Maus als Steuerknüppel), Grafik und Glanz, der Namensgeber-Modus, alle Tasten sowie Geräusche und Musik einstellen. Die Einstellungen bleiben im Browser gespeichert. Unter „Spielstände“ wird gespeichert und geladen (auch als `.json`-Datei); das Spiel speichert außerdem alle 30 Sekunden und beim Pausieren selbst, „Fortsetzen“ im Startmenü macht dort weiter. Mit `?autostart` an der Adresse startet das Spiel ohne Menü (für automatische Prüfungen).

Standardtasten:

| | Schweben | Flug | Ganzkontrolle |
|---|---|---|---|
| W / S | vor / zurück | Nase runter / hoch | Nase runter / hoch |
| A / D | links / rechts | gieren links / rechts | gieren links / rechts |
| Q / E | drehen links / rechts | rollen links / rechts | rollen links / rechts |
| Shift / Strg | steigen / sinken | Schubstufe hoch / runter (bleibt stehen; unter null rückwärts) | – |
| I K J L U O | – | – | bewegen vor, zurück, links, rechts, hoch, runter |

Caps Lock zusammen mit gedrückten Tasten hält diese fest, zum Beispiel Shift beim Schweben. Caps Lock allein lässt wieder los. Leertaste: im Stand rollen (Flugmodus auf den Rädern), sonst Schweben ⇄ Flug. Shift im Stand: senkrecht abheben. Am Boden lenken A/D das Bugrad, F bremst die Räder. V: Ganzkontrolle an/aus. F: bremsen. Im Flug: Y (auf deutscher Tastatur Z) Schubstufe voll, N Schubstufe null; auf dem Weg durch null hält die Stufe einmal an, erst ein neuer Druck geht rückwärts. Notruf: Knopf SOS im Navball-Pult (zweimal drücken), die Mannschaft kommt zurück in die Basis. Maus ziehen: Kamera drehen, Mausrad: Zoom. In den Einstellungen lassen sich Kamera und Maus-Knüppel je waagerecht und senkrecht umkehren. M: Karte. T: Ziel wählen (Planet in der Bildmitte; in der Karte der Körper in der Mitte oder ein Klick auf den Namen). R: Autopilot zum Ziel; ohne Ziel in der Luft: Kurs halten (Richtung, Höhe, Tempo). G halten: Abgleich, relativ zum Ziel stehen bleiben. B: Navball relativ zum Ziel. Navball ein/aus: Knopf im Navball-Pult. H: Tastenhinweise (auch als Knopf). Notruf und Navball haben keine Taste mehr, lassen sich aber in den Einstellungen belegen. Komma und Punkt: Zeitraffer; mit Schub, in der Luft und nah am Boden bis 4× (Physik), sonst auf der Bahn bis 1000×; der Astronaut ebenso, wenn er ruhig steht oder ohne Jetpack im All schwebt. Um die Navball zeigen Zeigerbögen die senkrechte Geschwindigkeit, den Schub und die gefühlte Beschleunigung; links im Pult stehen die senkrechte Geschwindigkeit als Zahl und, mit Ziel, Abstand, Geschwindigkeit relativ zum Ziel und nächste Annäherung. In der Karte wechselt Tab den Körper in der Mitte; die Liste links lässt sich ganz einklappen, Stationen, Monde und der Gürtel sind Gruppen zum Aufklappen. F5: schnell speichern, F9: schnell laden. Ü und + (englisch [ und ]): zum vorigen oder nächsten Flugkörper wechseln, Schiffe und Astronauten draußen; ein Schiff ohne Pilot lässt sich erst steuern, wenn jemand einsteigt. Ziele sind Körper, Landestationen und die anderen Flugkörper (Liste in der Karte). Ein zerstörtes Schiff hinterlässt seine Mannschaft als vermisst; ein neuer Falke bekommt seine Mannschaft aus der Basis. Ein neues Spiel beginnt im Weltraumcenter, im Menü führt ein Knopf dorthin zurück: neue Schiffe auf Landeplatz oder Startbahn mit Mannschaft aus der Basis starten, zu jedem Flugkörper wechseln, auf Grünhafen Gelandetes bergen (die Mannschaft geht in die Basis); was beim Start auf dem Platz steht, wird geborgen. Nach einem Notruf oder Absturz fragt ein Menü: neue Runde mit dem Falken, zum nächsten Flugkörper oder ins Weltraumcenter (in den Einstellungen: gleich neu starten). X: Kamera umschalten (festgebunden: dreht und rollt sofort mit dem Schiff · mitgeführt: folgt mit etwas Verzögerung und schwingt hinter das Schiff zurück · Normalkamera: waagerecht, nur die Maus dreht sie · Freikamera: ohne oben und unten). P: Maus-Knüppel zentrieren. Manöverknoten: in der Karte auf die Bahn klicken und den kleinen Knopf „Manöverknoten erstellen“ drücken, dann an den sechs Griffen ziehen (je weiter, desto schneller ändert sich der Schub) oder die Werte im Feld unten eintippen; den Knoten selbst kann man entlang der Bahn ziehen. Im Flug zeigt die Navball die Brennrichtung (✚) und oben steht, wann die Zündung kommt. Enter: Schiff aufs Manöver ausrichten.

Telefon und Tablet (quer gehalten, Eingabe „Touch“, auf solchen Geräten von selbst): zwei Sticks. Schweben wie eine Drohne: links drehen und steigen, rechts seitwärts und vorwärts. Flug: rechts Steuerknüppel (nicken, rollen), links gieren und mit oben/unten die Schubstufe. Ganzkontrolle: rechts nicken und rollen, links gieren und vorwärts, seitwärts, hoch und runter mit Knöpfen. Zu Fuß: links gehen, rechts umsehen. Die Knöpfe wechseln mit der Lage (gestrichelte hält man gedrückt), oben stehen Menü (☰), Karte, Kamera, Zeitraffer und der Wechsel zwischen den Flugkörpern. Auf dem freien Bildschirm ziehen: umsehen, zwei Finger: zoomen. Manöverknoten: auf die Bahn tippen, Griffe mit dem Finger ziehen. Einstellung „Grafik“ (Hoch, Mittel, Niedrig) für schwächere Geräte; auf Touch-Geräten ist Mittel vorgewählt. Unter Hoch bauen nur zwei Helfer den Boden, damit der Ton auf dem Telefon nicht knackt; im schnellen Tiefflug wird der Boden dann etwas später scharf.

### Three.js in den Mockups

Seit Version r160 bringt Three.js nur noch ES-Module mit, und Module laden nicht über `file://`. Damit die Mockups trotzdem per Doppelklick starten, liegt in `mockups/vendor/` ein einmal gebautes Bundle als klassisches Script. Es enthält Three.js 0.187.0 sowie OrbitControls, EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass und BufferGeometryUtils als `window.THREE`. Gebaut wurde es so:

```bash
npm i three@0.187.0 esbuild
# entry.js importiert three und die Addons und legt sie auf window.THREE
npx esbuild entry.js --bundle --minify --format=iife --outfile=three-0.187.0.min.js
```

Das Spiel selbst wird dagegen mit Vite und Three.js aus npm gebaut, siehe [plan.md](plan-2026-12-26.md), Abschnitt 9.
