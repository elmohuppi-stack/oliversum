# Oliversum – Plan

Stand: 11. Dezember 2026 (**Version 0.6.68**: erste Testversionen der langsamen Zeit – Auto „Rumpler“, Ballon, Frühflugzeug „Libelle“, dazu Parkplatz und Ballonplatz am Weltraumcenter ([Abschnitt 5](#schiff)); **0.6.67**: echtes c (Frage 55), Radondaten belegt und die Luft blind geprüft – die Radon-Decke liegt nach der gemessenen Dampfdruckkurve bei 2,87 km ([Weltkarte](weltkarte.md) 5.1); **0.6.66**: die ASR-Luft im Code – 1 bar, Schall 144 m/s, feuchte Adiabate, Radon-Decke, der Falke spürt die echte Dichte; seit 0.6.60 mit dem alten Schild als Geländeprovinz, dem Höhen-Klick und den Wolken standardmäßig aus; Grünhafen hat jetzt 42 % Meer und 724-m-Gipfel ([13.31](weltenbau.md#see), [13.33](weltenbau.md#vulkane)); gebaut sind Wind, Atmosphären, Wolken, Temperatur je Körper, Klang, Jet-Windprofil, HUD – und seit 0.6.59 das **neue Kopernikus-System**: Sonne ×100, Bahnen ×4,642, Ringfels ×2, der Ozeanplanet Salzlauf mit Ringen und drei Monden, Dämmer rückwärts ([13.23](weltenbau.md#stand), [13.24](weltenbau.md#aussenguertel)). Alle Zahlen an einer Stelle: [das System in Zahlen](#zahlen).)

## Inhalt

- [1. Idee](#idee)
- [1a. Seele des Spiels](#seele) · [Kerne](#kerne)
- [1b. Was dieses Spiel ist – und was es nicht ist](#ist) · [Vergleich](#ist) · [Grenze zu Frontier](#frontier)
- [2. Entscheidungen](#entscheidungen)
- [3. Maßstab und System](#massstab) · [Standard-System](#standard-system) · [Kopernikus](#kopernikus) · [System in Zahlen](#zahlen) · [Innen klein, außen groß](#innen-aussen) · [Ringe und Gürtel](#guertel)
- [4. Schwerkraft und Bahnen](#bahnen) · [Karte](#karte) · [Flughilfen](#flughilfen)
- [5. Schiff und Flugmodell](#schiff) · [Delta-v](#delta-v) · [Steuerung](#steuerung)
- [6. Oberflächen](#oberflaechen)
- [7. Spielmodi und Multiversum-Generator](#generator)
- [8. Stationen, Rohstoffe und Aufträge](#stationen)
- [9. Architektur](#architektur) · [Grenzen der Technik](#grenzen) · [Browser oder Godot](#godot)
- [10. Ausbaustufen](#stufen)
- [11. Prüfen](#pruefen)
- [12. Offene Fragen zum Spiel](#fragen)

> **Weltenbau ausgelagert (11. Dezember 2026, Wunsch des Spielers):** Die Gesetze des Universums (früher Abschnitt 0, 13 und 14), die offenen Fragen zur Welt und der Anhang mit den Widersprüchen stehen jetzt in [weltenbau.md](weltenbau.md); die tragenden Werte und ihr Prüfstand in [weltkarte.md](weltkarte.md). Die Abschnittsnummern (13.x, 14) und die Nummern der Fragen bleiben gleich, damit alle Verweise stimmen. plan.md beschreibt nur noch das Spiel.

<a id="idee"></a>
## 1. Idee

Ein kleines Sonnensystem zum Erkunden im Browser, in 3D. Eine Sonne, dicht darum kreisende kleine Planeten und Monde, ein VTOL-Raumschiff. Man startet auf einem erdähnlichen Heimatplaneten, hebt ab und fliegt überall hin: auf andere Planeten, in Umlaufbahnen, durch das ganze System. Schiffe baut man selbst, wie in KSP, aber mit der ehrlichen Physik dieser Welt. **Der Anfang ist langsam:** zu Fuß, mit dem Auto, dem Boot, einem Ballon und einem frühen Flugzeug; Raketen kommen später ([13.9](weltenbau.md#anfang)).

Vorbilder für das Spielgefühl sind Outer Wilds (kleines, handgemachtes System, Erkunden aus Neugier) sowie Kerbal Space Program und Spaceflight Simulator (Orbitalmechanik, die man beim Spielen intuitiv lernt). Wir übernehmen nur die Spielideen. Planeten, Namen, Schiffe und Grafik sind eigene Entwürfe.

**Bewusst nicht dabei:** Zeitschleife, Sonnenexplosion, Alien-Geschichte und Kämpfe.

<a id="seele"></a>
## 1a. Seele des Spiels

Jede neue Idee wird an diesem Abschnitt gemessen: Dient sie der Seele des Spiels, oder ist sie nur „schön zu haben“?

- **Multiversum: Weite und Stille.** Man reist durch viele Sonnensysteme. Sie sind generiert, sollen sich aber anfühlen wie ein echtes, weites Universum. Man ist allein, es ist still, und jedes System ist ein Ort, an dem vorher niemand war.
- **Sterne sind Inseln, und wir haben kleine Boote** (7. Dezember 2026). Es gibt **keine Reise schneller als das Licht**. Überlichtantriebe in Filmen und Spielen holen nur die moderne Nähe von allem auf die Ebene der Sterne. Unsere Vorfahren haben sich über Jahrtausende langsam ausgebreitet und waren oft isoliert. Die Polynesier haben Insel um Insel erkundet, ohne Internet. Wir haben kleine Boote, aber kein Smartphone und kein Containerschiff.
  - Daraus folgt: Das Heimatsystem und die generierten Systeme können **dasselbe Universum** sein. Die generierten Systeme sind die fernen Inseln, die man vom Heimatsystem aus erreicht, und kein getrennter Modus, der „jedes Mal neu“ beginnt.
  - Lange Reisezeit allein erzeugt noch kein Gefühl der Ferne: Mit Zeitraffer sind 40 Jahre Flug nur ein paar Minuten Warten. Die Entfernung muss **etwas kosten**. Kandidaten: kein Rückweg oder nur ein sehr teurer; was man mitnimmt, ist alles, was man hat (Treibstoffherstellung vor Ort wird zur Überlebensfrage); die Heimat verändert sich, während man weg ist. Offen, siehe Abschnitt 12.
- **Standard-System: Outer Wilds und „Kleines KSP“.** Das ist die Richtung, die sich nach dem Durchgehen aller Kerne (siehe unten) als die ergiebigste zeigt.
  - **Können wächst als Hauptsache.** In KSP hat den Spieler nicht der Karrieremodus getragen, sondern die Sandbox: Mit den Jahren klappten Docken, ein Flug nach Bop, eine Rettungsmission nach Duna, Landungen auf der Startbahn, gute Flugzeuge. Die Ziele setzt man sich selbst.
  - **Das Schiff wächst mit**: Module machen neue Ziele *möglich* (ein großer Tank etwa die äußeren Planeten), aber sie ersetzen nicht das Können.
  - **Wissen dient als Lockruf, nicht als Rätsel.** In Outer Wilds war irgendwann unklar, wo und wie man die Lücken im Logbuch füllt. Deshalb: Orte, die man von Weitem sieht oder per Scanner findet und die schwer zu erreichen sind (ein Geysir auf Frostkern, ein Bogen im Ring, ein Wrack). Das Logbuch zeigt *Orte* („gesehen, nie gelandet“) statt logischer Lücken. Man weiß immer, **wohin**, nur nicht **wie**.
  - Aufträge sind höchstens Beiwerk. Risiko: Viele Spieler setzen sich nicht selbst Ziele. Die Lockrufe müssen diese Lücke füllen.

**Heimathafen und Neugier sind kein Gegensatz.** Der Plan stellte bis zum 6. Dezember „Heimathafen und Pionier“ gegen „Neugier, Verstehen und Meisterschaft der Bahnen“. Das war zu grob: Die Karriere in KSP hat Aufträge, für KSP 2 waren Basen mit Lieferketten geplant. Was wirklich kollidieren kann, sind einzelne Mechaniken:
1. **Ist Treibstoff knapp?** Meisterschaft der Bahnen braucht knappen Treibstoff, sonst fliegt man gerade hin. Versorgung und Stationen brauchen ihn auch knapp. Diese beiden sind also Verbündete. Gegen Knappheit steht nur das Outer-Wilds-Gefühl, spontan und kostenlos überall hinzuhüpfen.
2. **Wer bestimmt das Ziel?** Aufträge sagen, wohin. Neugier lebt davon, dass es niemand sagt.
3. **Wiederholung.** Versorgungsflüge wiederholen Strecken. Das ist Meisterschaft, solange man dabei besser wird, sonst Pflichtarbeit, die Automatisierung braucht, und die nimmt das Fliegen weg.
4. **Vertraut gegen unbekannt.** Ein Heimathafen ist gezähmt, Neugier braucht Unbekanntes. Aufgelöst durch die Inseln: Das Unbekannte liegt draußen bei den anderen Sternen.

<a id="kerne"></a>
**Die Kerne, die beim Spielen anziehen** (Stand 7. Dezember 2026), teils widersprüchlich:

| Kern | Was er ist | Bewertung |
|---|---|---|
| Weltraumspielplatz | winzige Planeten (etwa „ein kleines bisschen kleiner“), winziges Schiff oder nur ein Jetpack, schnelles Hüpfen zwischen Körpern | lebt als kleine innere Monde, Asteroiden und als Vorlage im Generator weiter |
| Outer Wilds | deutlich größere, aber noch kleine Planeten, jeder mit eigenen Hürden und Geheimnissen | **Teil der Hauptrichtung** |
| Kleines KSP | eigene Schiffe, Treibstoff, Wissenschaft, Missionen, Bahnen, in einem kleinen System mit eigener Dynamik | **Teil der Hauptrichtung**, Missionen nur als Beiwerk |
| Kleines KSP 2 | dazu ganze Basen mit eigener Werkstatt, Treibstoffherstellung vor Ort (ISRU), irgendwann ein interstellares Schiff | spätes Ziel; das interstellare Schiff ist das Boot zu den Inseln |
| Astronaut Quests | halb kleines System, überall kleine Basen, vielleicht Menschen, denen man mit Rohstoffen und Treibstoff hilft | passt als Beiwerk zum Heimatsystem; im Multiversum ist man allein |
| Kolonisiere das Universum | Produktionsketten, immer größere Schiffe, Megastrukturen, die Planeten verändern sich | gestrichen |

**Regel:** Neue Ideen werden an der Hauptrichtung gemessen. Was nur einem anderen Kern dient, wartet oder landet als Vorlage im Generator.

<a id="ist"></a>
## 1b. Was dieses Spiel ist – und was es nicht ist

Festgehalten am 8. Dezember 2026 (Wunsch des Spielers), weil drei eigene Projekte im selben Feld stehen: Benweltall („Mein Planet“) und „Frontier“ (`elmos-sky`) sind seine, KSP und Outer Wilds die Vorbilder. Wie 1a wird jede neue Idee auch hier gemessen: Dient sie diesem Bild, oder gehört sie zu einem der anderen Spiele?

**In einem Satz:** Ein stilles KSP in einer kleinen, dichten Welt, deren Gesetze das Rätsel sind. Man fliegt ein Schiff, das man nicht gebaut hat, und der Lohn für das Können ist, die Welt zu verstehen.

**Die drei Säulen, in dieser Reihenfolge:**

1. **Fliegen als Sprache** (KSP): Einflusssphären, Bahnen, Delta-v, Treibstoff, Landen. Das *Wie* ist die Meisterschaft, und sie wächst mit jedem Flug. Das ist gebaut und bleibt das Gerüst.
2. **Eine Welt mit Gesetzen** (das hat keines der anderen vier Spiele): Alles folgt aus *einer* Entscheidung – klein und 1000-fach schwer. Daraus die schwere Luft (stabiles Radon aus dem Uran, Schall 144 m/s, der Falke über dem Grund fast überall im Überschall, Schnee auf den Gipfeln über warmem Meer), der Tag von 20 Minuten, der rückwärts drehende Grünhafen, der hängende Mond, die warme, radioaktive Kruste ([13](weltenbau.md#weltenbau)). Die Kohärenz **ist** der Inhalt, nicht die Kulisse.
3. **Neugier als Motor** (Outer Wilds): Orte, die man sieht und nicht erreicht, ein Logbuch der Funde, kein Questtext. Man weiß immer *wohin*, nur nicht *wie*.

**Die vier Spiele im Vergleich** (Benweltall und „Frontier“ am 8. Dezember 2026 gelesen):

| | **Oliversum** (gebaut) | **Benweltall** (gebaut) | **Frontier** (Konzept) | **KSP** | **Outer Wilds** |
|---|---|---|---|---|---|
| Welt | Heimat 12,7 km, äußerste Bahn ~290 km | Heimat 600 km, großes System | Körper 3–5 km, System bis ~800 km | Kerbin 600 km, echtes System | ~10 km, 22 Minuten |
| Physik | **echt**: Einflusssphären, Delta-v, Luft, Treibstoff | arcade: keine Massen, kein Delta-v | arcade: Pulsantrieb, keine Bahnen | echt, in 1/10-Maßstab | handgemachte Rätsel |
| Fortbewegung | Auto, Boot, Ballon, Frühflugzeug, später Raketen | Rakete, SSTO | zu Fuß, Schiff, Pulsantrieb | Rakete, Flugzeug, Rover | zu Fuß, Jetpack, Schiff |
| Fortschritt | **Können und Bauen**, Wissen als Lohn | Flaggen, Geheimnisse | **Verstehen** (Codex → Baupläne) | Wissenschaft → Teile | Verstehen (Geschichte) |
| Bauen | **ja**: Schiffbau wie in KSP, aber mit ehrlicher Physik (jedes Teil wiegt) | **Montagehalle**, arcade (keine Massen) | Module und Upgrades | **hunderte Teile**, Wissenschaft schaltet sie frei | nein |
| Erzählung | keine | keine | **ja** (die Kartografen, das Tor) | keine | **ja** (Zeitschleife) |
| Zeit | echt und bleibend | echt | echt | echt | 22-Minuten-Schleife |
| Was es ist | **fliegen** – und bauen, um fliegen zu können | **bauen** (Spielzeug) | **verstehen** | Raketenbau | ein Rätsel |

**Drei Spiele, ein Instinkt.** Alle drei wollen kleine, handgemachte Sonnensysteme, in denen man die Krümmung sieht und in Minuten von einem Körper zum nächsten kommt. Getrennt sind sie durch den Motor des Fortschritts: **Benweltall = bauen im Spielzeug, Frontier = verstehen, Oliversum = fliegen.** Jede neue Idee gehört genau zu einem der drei; was zwei Spiele gleichzeitig bedient, wird geteilt, nicht doppelt gebaut.

**Das Bauen gehört zu Oliversum** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Der Spieler baut seine Schiffe **selbst, wie in KSP** – Teile, Masse, Schub, Treibstoff, Schwerpunkt. Das ist kein Widerspruch zu „Oliversum = fliegen“, es ist derselbe Gedanke von der anderen Seite: **Ein Schiff gut zu bauen heißt, die Physik dieser Welt zu verstehen.** Wer baut, rechnet mit 7,7 kg/m³ Luft (seit Frage 59; vorher 2,8) und 250 m/s Bahngeschwindigkeit; wer fliegt, merkt, ob es stimmt. Der Unterschied zu Benweltall ist nicht das Bauen, sondern die Physik: Dort ist die Montagehalle arcade (keine Massen, kein Delta-v), hier wiegt jedes Teil. Der Unterschied zu KSP ist das Ziel: **besteigen, nicht besiedeln** – keine Kolonien, keine Produktionsketten, keine Wirtschaft.

- Was gebaut wird, ist **ein Schiff**, kein Stützpunkt: Rumpf, Sitze, Tanks, Triebwerke, Flügel, Fahrwerk, Instrumente, Module.
- Bauen scheitert **lehrreich**: zu wenig Schub, Schwerpunkt vor dem Auftrieb, Tank zu klein, Triebwerk atmet keine Luft. Jeder Fehlversuch ist eine Messung (siehe [stufen/erkundung.md](stufen/erkundung.md), „Wie das Spiel merkt, dass man verstanden hat“).
- Der **Falke bleibt** das erste, fertige Schiff – und vorerst das Startfahrzeug, weil man mit ihm die anderen Planeten und Monde gut erproben kann. Gebaut wird danach.

**Der langsame Anfang gehört dazu** (8. Dezember 2026, Wunsch des Spielers). Mit dem Falken fühlt sich Grünhafen klein an: 250 m/s Bahngeschwindigkeit, 12,7 km Durchmesser, in Minuten umrundet. Wer aber **langsam** ist, sieht, wie groß er schon ist. Darum ist der Anfang nicht ein schwaches Raumschiff, sondern eine **Epoche**: zu Fuß, mit dem **Auto**, dem **Boot**, einem **Ballon** und einem **frühen Flugzeug** (Wright-Brüder-Look) – und **Raketen und Raketensessel kommen erst später**. Dafür bekommt das Weltraumcenter zwei neue Orte: einen **Hafen für Boote** und einen **Parkplatz für Autos** (dazu ein Ballonfeld; die Startbahn bleibt für Flugzeuge, der Hangar für Schiffe).

- Das ist die eigentliche Outer-Wilds-Arbeit: **derselbe Planet, aber groß, langsam und messbar.** Die erste Messung braucht dann kein Raumschiff – ein Berg, ein Thermometer, ein Heft.
- Es ist auch **mehr Arbeit** als ein Raumschiff: Auto (Räder, Federung, Reibung, Hänge), Boot (Verdrängung, Wellen, Küste), Ballon (Auftrieb, Wind, Drift), Frühflugzeug (langsam, empfindlich, kein VTOL). Dazu Zeitraffer für lange Wege (Frage 33).
- **Reihenfolge:** Der Erkundungs-Test läuft vorher billig mit dem Falken; danach kommt die langsame Zeit in kleinen Schritten (Weiterarbeiten 5). Solange bleibt der Falke das Startfahrzeug, weil man mit ihm die anderen Körper gut erprobt.

<a id="frontier"></a>
Daraus folgt die Grenze, die am leichtesten verwischt: **Oliversums Wissen ist Physik, nicht Katalog.** Frontier sammelt Arten, Kristalle und Baupläne; Oliversum misst Gesetze – wie schwer die Luft ist, warum der Mond hängt, warum die Sonne ohne Brennstoff leuchtet, warum der Schall so langsam ist. Funde schalten hier keine Macht frei, sondern **bessere Instrumente** ([stufen/erkundung.md](stufen/erkundung.md)); was gebaut wird, entscheiden Rohstoffe und Handwerk (Stufe 8). Sonst wäre Oliversum „Frontier mit Bahnen“, und Frontier ist das Spiel, das dafür entworfen ist.

**Was Oliversum ausdrücklich nicht ist:**

- **kein arcade-Baukasten** ohne Massen und Delta-v (das ist Benweltall) – hier wiegt jedes Teil
- **kein Kolonisieren**: keine Basen mit Produktionsketten, keine Wirtschaft, kein Handel; gebaut wird ein Schiff, das fliegt
- kein Codex mit Bauplänen, kein Punkte- oder Freischaltgrind (das ist Frontier)
- kein Science-Grind wie in KSP (keine Labore, keine Datenpunkte für Teile)
- kein Überlichtantrieb und keine Sprungtore ([1a](#seele)), keine Kämpfe, keine Kampagne, keine Alien-Geschichte
- keine prozedurale Gleichförmigkeit im Standard-System: die Orte sind gesetzt, nicht gewürfelt

**Die vier Sätze, an denen sich alles messen lässt:**

1. Es ist still, man ist allein, und niemand sagt, was zu tun ist.
2. Man kommt überall hin, wenn man es kann.
3. Die Welt ist stimmig bis in die letzte Zahl – und das merkt man beim Fliegen.
4. Der Lohn ist Wissen, und Wissen macht das nächste Wissen möglich.

<a id="entscheidungen"></a>
## 2. Entscheidungen

| Thema | Entscheidung |
|---|---|
| Engine | Three.js, nicht Phaser (Phaser ist 2D) |
| Projekt | eigenes Repository `oliversum`, getrennt von der Spielesammlung. Das fertige Spiel kann dort trotzdem als Kachel erscheinen. |
| Plattform | Browser, Desktop mit Maus und Tastatur, seit 0.6.36 auch Telefon und Tablet mit Touch (quer gehalten), Gamepad optional. Ein späterer Umzug (etwa nach Godot) ist möglich, wenn Spielmechanik, Look und Seele klar sind; Auslöser in [Abschnitt 9](#godot). |
| Grafikstil | **C – Halbrealistisch**: feine Oberflächen, metallisches Schiff, Lichtstreuung am Planetenrand, schwarzer Weltraum mit dichtem Sternenhimmel, technisches HUD mit dünnen Linien |
| Schwerkraft | Einflusssphären („patched conics“) wie in KSP. Es zieht immer genau ein Körper. |
| Planetenbahnen | feste Kepler-Bahnen (Ellipsen mit Neigung, seit 0.6.5), exakt aus der Zeit berechnet. Monde kreisen um ihren Planeten (Kiesel seit 0.6.0). Seit 0.6.21 drehen sich die Körper um sich selbst, Tag und Nacht inklusive ([Drehung](#drehung)). |
| Maßstab | echter Maßstab, auch in der Systemansicht. Ring und eigenes Symbol halten jeden Körper sichtbar. |
| Spielmodi | *Standard*: ein von Hand gepflegtes System. *Multiversum*: System und Planeten aus einem Seed, mit Schlössern für Werte, die fest bleiben sollen. Die Systeme können als ferne Inseln zum selben Universum gehören (Abschnitt 1a). Der Generator kommt früh als Werkzeug, die Trennung der Modi im Menü erst später (Abschnitt 10). |
| Zu Fuß | **vorgezogen** (7. Dezember 2026): Astronaut mit Jetpack. Erst er macht kleine Monde, Asteroiden und Orte zu Fuß sinnvoll. |
| Treibstoff | begrenzt, **etwa 1 900 m/s** mit der Rakete (seit 0.6.16 für die Standardgröße Kopernikus, vorher 1 200 m/s; [offene Fragen 2 und 11](#fragen)). In Luft atmen die Triebwerke und sind etwa zehnmal sparsamer. Aufgetankt wird gelandet auf dem Landeplatz daheim und auf den **Landestationen** von Dünenkamm und Frostkern (0.6.16). Stationen mit eigenem Vorrat, Sammeln und Herstellung kommen später. |
| Schiff | **Falke** ist das Hauptschiff und vorerst das Startfahrzeug. Das Schiff ist immer starr, nichts wankt. Biegen und Brechen unter Last vielleicht später. **Entschieden am 8. Dezember 2026: Der Spieler baut seine Schiffe selbst, wie in KSP** (Frage 31), ohne Kolonien und Wirtschaft. **Der Anfang ist langsam** (Frage 33): Auto, Boot, Ballon, Frühflugzeug, dann erst Raketen (Frage 32); die Kapsel „Hüpfer“ ist der letzte Schritt dieser Zeit ([13.9](weltenbau.md#anfang)). |
| Reisen zwischen Sternen | **nur langsamer als das Licht**, kein Warp, kein Sprungtor (Abschnitt 1a). |
| Sprache | **TypeScript** für das Spiel. Die Mockups bleiben JavaScript. |

**Die Beschlüsse vom 8. Dezember 2026** (aus einem längeren Gespräch, alle an einer Stelle; die Einzelheiten stehen in den verlinkten Abschnitten):

| Thema | Beschluss | Wo |
|---|---|---|
| Abgrenzung | Drei eigene Spiele, drei Motoren des Fortschritts: Benweltall baut im Spielzeug, Frontier versteht, Oliversum fliegt – und baut, weil es versteht | [1b](#ist) |
| Schiffbau | Der Spieler baut seine Schiffe **selbst, wie in KSP**, mit ehrlicher Physik (Masse, Schub, Schwerpunkt); **kein Kolonisieren**, keine Wirtschaft | [1b](#ist), [5](#schiff), Frage 31 |
| Spieler | **Eine Person**, kein Programm: ein Astronaut mit neutralem Namen (Vorschläge in Frage 30); das Notizbuch hängt an der Person, nicht am Schiff | Frage 30 |
| Wissen | Funde schalten **Instrumente** frei, keine Macht; das erste Instrument ist das **Notizbuch** | [1b](#frontier), [stufen/erkundung.md](stufen/erkundung.md) |
| Sprache | Von innen: keine „Erde“, kein Vergleich mit einem anderen Universum, Staunen über das Eigene | [13.9](weltenbau.md#anfang), Frage 29 |
| Früher Anfang | Kapsel und Feuerwerk (**Hüpfer**) **zurückgestellt**; der Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die Körper gut erprobt | [13.9](weltenbau.md#anfang), Frage 28 |
| Langsamer Anfang | **Auto, Boot, Ballon, Frühflugzeug**, dazu **Parkplatz, Hafen und Ballonfeld** am Weltraumcenter; **Raketen kommen später** | [1b](#ist), [5](#schiff), Fragen 32/33 |
| Meer | **42 % Wasser** (`landBias` −0,08, Frage 34); an Land etwas weniger Arten, **im Meer deutlich mehr** (Riffe, Schelfe, Schichtung) | [13.4](weltenbau.md#leben), [6](#oberflaechen) |
| Seefahrer | Boote sind **älter als die Raumfahrt**; der Hafen ist der älteste Ort, die Gesellschaft kennt Küsten, Riffe und Lotsenwissen | [13.5](weltenbau.md#gesellschaft) |
| Erste Messung | **Temperatur und Druck mit der Höhe** (Berg und Meer; heute mit dem Falken, später mit Auto und Ballon); die Volksweisheit „die Berge kühlen die Luft“ wird widerlegt | [stufen/erkundung.md](stufen/erkundung.md) |
| Verstehen | Geprüft durch **Vergleichsmessung, Vorhersage, Anwendung**; kein Freitext, kein Sprachmodell, kein Multiple-Choice-Hauptweg; Gesetze dürfen wieder aufbrechen | [stufen/erkundung.md](stufen/erkundung.md) |
| Schwerluft | **Anomalös stabiles Radon** (222 u) aus dem Zerfall von Uran – die Luft des **ganzen Universums**; Grünhafen: 1 bar, 20 % O₂, Schall 144 m/s. Ohne sie hält kein Körper Luft, erst ab etwa 90 km Radius | [13.13](weltenbau.md#luftchemie), [13.10](weltenbau.md#schwerluftuniversum), Fragen 35, 59 |
| Atmosphären | Die Skalenhöhen im Spiel folgen 222 u (Grünhafen seit 0.6.66: 184 u mit O₂, 293 K, 1 350 m) und der **Bodentemperatur** jedes Körpers (Grünhafen 293 K seit 0.6.66, Glutstein 500 K, Dünenkamm 200 K, seit 0.6.54; Dämmer 90 K, aber Staub statt Gas); Dämmer hat keine Luft, nur eine Geysir-Hülle | [13.10](weltenbau.md#schwerluftuniversum) |

<a id="massstab"></a>
## 3. Maßstab und System

Alle Zahlen sind Startwerte und werden beim Spielen nachgestimmt.

| Größe | Wert |
|---|---|
| Sonne | Radius 10 000 m, GM = 5,64 · 10¹⁰ m³/s² (seit 0.6.59; kein gewöhnlicher Stern, [Abschnitt 13.2](weltenbau.md#sonne)) |
| Planeten | Radius 1 000–3 000 m, Oberflächenschwerkraft 5–12 m/s² |
| Monde, Kometen, Brocken | Radius 300–800 m und kleiner, Schwerkraft auch weit unter 5 m/s² (Kiesel 0,7 m/s², Wanderer 0,1 m/s²) |
| Bahnneigung | Grünhafens Bahn ist die Bezugsebene. Glutstein 3,5°, Dünenkamm 1,5°, Frostkern 2,5° (seit 0.6.20): ein kleiner Ebenenwechsel beim Flug, höchstens einige Kilometer neben der Ebene, die Einflussbereiche trifft man trotzdem. Der Wanderer ist 29° geneigt, die Brocken bis 1,4°. Umlaufsinn: alle Bahnen **außer Kiesels** (seit 0.6.40, siehe [13.8](weltenbau.md#schwerluft)) laufen von +y aus gesehen im Uhrzeigersinn; Norden ist −y (seit 0.6.21), von dort aus laufen sie gegen den Uhrzeigersinn; Grünhafen dreht sich dagegen (Anomalie, seit 0.6.23). |
| <a id="drehung"></a>Drehung (seit 0.6.21) | Grünhafen (seit 0.6.23) ist eine **Anomalie wie die Venus**: Er dreht sich rückwärts, gegen seine Bahn, einmal in 30 min gegenüber den Sternen (bei Kopernikus). Mit dem Jahr von 59 min geht die Sonne alle 19,9 min auf, im **Westen**. Der Äquator zieht mit 22 m/s nach Westen, die Basis liegt auf **15° Süd** (seit 0.6.59.1; vorher 7,6°, weil das neue Gelände mit 42 % Meer den flachen Landeplatz weiter südlich findet). Achse genau 22,5° geneigt. Folge: Eine Umlaufbahn (alle Bahnen außer Kiesels laufen nach Osten) kostet etwa 44 m/s mehr als bei einem Planeten, der sich wie die Erde dreht. Glutstein: Tag 2 h, Drehung 14,6 min (fast gebunden, sein Jahr ist 17 min), 2° geneigt. Dünenkamm: Tag 1,5 h, Drehung 60 min, 12°. Frostkern: Tag 45 min, Drehung 40 min, 30°. **Kiesel läuft seit 0.6.40 mit der Drehung rückwärts** (i = π): Ein Mond gegen die Drehung fällt immer herein; einer mit ihr fällt innerhalb des synchronen Radius (bei 30 min Tag 31,9 km) nach innen und wandert außerhalb nach außen – Kiesel liegt mit 28,1 km innen. Er zeigt Grünhafen immer dieselbe Seite, ist aber noch nicht eingefangen: er überholt den Boden langsam (in **2,4 h** über alle Längen (143 min, die „Kiesel-Woche“ aus [13.27](weltenbau.md#zeit2); hier stand fälschlich 10 h), dazu nickt er ±22,5°, Rechnung in [13.8](weltenbau.md#schwerluft)). Ringfels: Tag 40 min (Drehung 38,6 min), 20° geneigt, seine Monde kreisen in seinem Äquator und sind gebunden. Der Wanderer dreht sich in 17 min, 60° gekippt. Die Brocken drehen sich nicht. Tage (Sonne zu Sonne, `day`) oder Drehungen gegen die Sterne (`turn`, negativ rückwärts) stehen in den Daten bei Groß und wachsen wie alle Zeiten mit der Wurzel der Größe. |
| Bahnradien | etwa 84 bis 896 km (Gürtel), der Wasserplanet 2 453 km (seit 0.6.59, Sonne ×100, Bahnen ×4,642); die Einflussbereiche zweier Planeten dürfen sich nie überlappen (seit 0.6.16, sonst zieht in einer hohen Umlaufbahn der Nachbar fast so stark wie der eigene Planet) |
| Umlaufzeiten | 16,6 Minuten (Glutstein) bis 6,5 Stunden (Frostkern); Ringfels 18,9 Stunden, der Gürtel 9–9,7 Stunden, der Wasserplanet 44,1 Stunden (die Jahre blieben mit der ×100-Sonne gleich) |
| Flug zum Nachbarplaneten | Glutstein–Grünhafen 111 km: gut 9 Minuten bei 200 m/s; Hohmann-Transfer Grünhafen → Dünenkamm: etwa 37 Minuten, also nur mit Zeitraffer sinnvoll |

**Standard ist die Größe Kopernikus** (×2,44 gegenüber Groß, Grünhafen 12,7 km breit; [Werte unten](#kopernikus)). Die Tabellen hier sind in den Maßen von „Groß“ geschrieben, weil die Daten des Systems so hinterlegt sind und alle Größen davon skalieren; „Mittel“ (×0,35) und „Klein“ (×0,1) skalieren alles mit, die Schwerkraft am Boden bleibt. Zum Experimentieren gibt es außerdem „Ein kleines bisschen kleiner“ (×0,025, Grünhafen 65 m Radius) und „Ein kleines bisschen größer“ (×10, Grünhafen 26 km Radius). Nach dem ersten Ausprobieren wurde alles zehnmal größer (6.12.2026). Schiff, Bäume und Gebäude behalten ihre echte Größe, die Schwerkraft an jeder Oberfläche bleibt gleich (GM also hundertmal größer). Damit werden Bahngeschwindigkeiten etwa dreimal, Umlaufzeiten etwa dreimal so groß. Für Stufe 3 heißt das: Zeitraffer oder schnellere Antriebe einplanen.

<a id="standard-system"></a>
**Das Standard-System** (Arbeitsstand, in den Mockups so umgesetzt):

| Körper | Art | Radius | Bahn | Besonderheit |
|---|---|---|---|---|
| Sonne | kompakter Glutkörper | 10 000 m | – | leuchtend, zu nah heran beschädigt das Schiff; woher die Energie kommt, ist ein Rätsel ([13.2](weltenbau.md#sonne)) |
| Glutstein | Vulkanplanet | 1 100 m | 84 km, 3,5° geneigt | Lavaseen, drei Vulkane, rauchige Atmosphäre |
| Grünhafen | Heimatplanet | 2 600 m | 195 km, Bezugsebene | 9,81 m/s² (seit 0.6.20, vorher 9: bei Kopernikus mit Erddichte genau die 1000-fache Gravitationskonstante). Meere, Wälder, Berge, Landeplatz mit Tankstation, Wohnkuppeln, Antenne |
| Kiesel | Mond von Grünhafen | 550 m | 11,5 km um Grünhafen, **mit** dessen Drehung rückwärts (seit 0.6.40, [13.8](weltenbau.md#schwerluft)) | Kraterlandschaft, 0,7 m/s² (gebaut 0.6.0; seit 0.6.17 näher und schwerer, sein Einflussbereich misst 1,2 km, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md)) |
| Dünenkamm | Wüstenplanet | 2 000 m | 408 km, 1,5° geneigt | Tafelberge mit Gesteinsschichten, Canyons, Dünenfelder; Landestation mit Tank |
| Frostkern | Eisplanet | 1 700 m | 687 km, 2,5° geneigt | Gletscherspalten, Eisnadeln, sechs Geysire; Landestation mit Tank |
| Ringfels | Ringplanet | 3 024 m | 1 392 km, außerhalb des Gürtels | 5 m/s², keine Luft. Hochebenen auf drei Stufen mit steilen, dunkel geschichteten Abbrüchen und Gräben; Landestation mit Tank. Ringe aus Brocken in seinem Äquator (20° geneigt), 1,46–3,24 Radien (0.6.61), mit einer Lücke. Gebaut 0.6.24, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md), Teil 5 |
| Hüter, Nuss, Treiber | Monde von Ringfels | 120 / 90 / 150 m | 4,3 / 5,7 / 7,3 km um Ringfels | Schäferhundmonde am Innen- und Außenrand der Ringe, Nuss in der Lücke; sehr dicht, damit ihr Einflussbereich mindestens ihre eigene Größe misst |
| Dämmer | Dunstmond von Ringfels | 700 m | 60 km um Ringfels, weit draußen | wie Titan: dichte orange Dunstluft, Tholinstaub über dem Eis, dunkle Methanseen, 1,4 m/s² |
| Wanderer | Komet | 300 m | Ellipse, a = 316 km, e = 0,66, 29° geneigt | Schweif zeigt von der Sonne weg, nur nahe der Sonne; 0,1 m/s² (gebaut 0.6.5, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md)) |
| Salzlauf | Wasserplanet | 4 860 m | 2 453 km, 2° geneigt | Ozean unter 3 bar Luft, Ringe 3,6–6,2 Radien, drei Monde Perle, Muschel, Schaum (seit 0.6.59, [13.23](weltenbau.md#stand)) |

<a id="kopernikus"></a><a id="test-groesse"></a>
**Kopernikus, die Standardgröße** (entschieden 8. Dezember 2026, bis 0.6.17 „Test“ genannt): alles × 2,44 gegenüber Groß, Grünhafen 12,7 km breit, die Schwerkraft am Boden bleibt. Neue Spiele starten in dieser Größe, Neues wird hier zuerst geprüft und abgestimmt, Groß danach. Alte Einstellungen und Spielstände mit „Test“ werden beim Laden zu Kopernikus. Die Werte (ohne Verluste, Flug von Boden zu Boden, gerechnet mit `checkSystem`, gesichert in `check.test.ts`):

| Körper | Radius | Bahn | Einfluss bis | Kreisbahn am Boden | Flucht | Flug von Grünhafen | Dauer |
|---|---|---|---|---|---|---|---|
| Sonne | 24,4 km | – | – | – | – | – | – |
| Glutstein | 2 690 m | 204 km | 6,0 km | 137 m/s | 194 m/s | 705 m/s | 18 min |
| Grünhafen | 6 350 m | 476 km | 32,1 km | 250 m/s | 353 m/s | – | – |
| Kiesel | 1 340 m | 28,1 km um Grünhafen | 2,8 km | 31 m/s | 43 m/s | – | – |
| Dünenkamm | 4 890 m | 998 km | 44,7 km | 171 m/s | 242 m/s | 646 m/s | 57 min |
| Frostkern | 4 150 m | 1 678 km | 56,2 km | 129 m/s | 182 m/s | 646 m/s | 101 min |
| Wanderer | 730 m | a = 771 km | 1,5 km | 9 m/s | 12 m/s | – | – |
| Ringfels | 7 390 m | 3 401 km | 197 km | 192 m/s | 272 m/s | 761 m/s | 4,1 h |
| Dämmer | 1 710 m | **120 km** um Ringfels | **22,3 km** | 49 m/s | 69 m/s | – | – |
| Salzlauf | 11 870 m | 5 990 km | 532 km | 258 m/s | 365 m/s | 859 m/s | 8,8 h |
| Gürtel | Knolle 930 m | 2 075–2 187 km | Knolle 7,2–7,6 km | 16 m/s | 23 m/s | 580–584 m/s | 130–139 min |

Stand 0.6.59 (Sonne ×100, Bahnen ×4,642: die Flugzeiten bleiben, die Bahngeschwindigkeiten und damit die Kosten wachsen; die Flüge gerechnet ohne den Ebenenwechsel, den die geneigten Bahnen zusätzlich kosten: bei Glutstein etwa 79 m/s, bei Dünenkamm 14 m/s, bei Frostkern 19 m/s, am Knoten gebrannt). Zum Vergleich bei Groß: Kreisbahn um Grünhafen 160 m/s, Flucht 226 m/s, Flug zu Dünenkamm 413 m/s. Geschwindigkeiten wachsen mit √2,44 ≈ 1,56, Abstände und Zeiten mit 2,44 bzw. 1,56. Was daraus folgt:
- **Treibstoff:** Der Falke hatte 1 200 m/s, abgestimmt bei Groß; seit 0.6.16 sind es 1 900 m/s, dazu Landestationen auf Dünenkamm und Frostkern. Bei Kopernikus kostet Grünhafen–Dünenkamm hin und zurück ohne Verluste etwa 1 290 m/s (seit 0.6.59; vorher 1 200), gerechnet ganz mit der Rakete. In der Luft atmen die Triebwerke und sparen beim Aufstieg und bei der Landung durch die Atmosphäre; wie viel, muss ein Probeflug zeigen. Knapp wird es so oder so ([offene Frage 11](#fragen), verwandt mit [Frage 2](#fragen)).
- **Fernbild:** 1024² je Würfelseite heißt bei Kopernikus 9,7 m je Bildpunkt statt 4 m (offen: feiner backen). Aus 50–300 m wirken Ränder (Waldrand, Schnee) weicher. Aus der Nähe ändert sich nichts, das Detail rechnet in Metern.
- **Leistung:** eine Stufe mehr im Gelände (feinste Stufe 8 statt 7), aus der Nähe etwa 5 % mehr Dreiecke. Höhen wachsen mit; seit 0.6.59.1 ist der höchste Berg **724 m** (vorher 620 m) und 3,3 % des Landes sind steiler als 50° (der Preis der Schneezone, [13.33](weltenbau.md#vulkane)).
- **Kleine Brocken:** Die zwei dichten (48 und 41 m bei Groß) sind bei Kopernikus zu über der Hälfte steiler als 50°. Ihre Form gehört nachgestellt (offen).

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

<a id="innen-aussen"></a>
**Innen klein, außen groß** (Idee vom 7. Dezember 2026): Das Standard-System bleibt kompakt, aber die äußeren Planeten sind größer und weiter weg und fühlen sich mehr nach KSP an. Innere Planeten und Monde sind klein und erlauben ein Erlebnis wie in Outer Wilds.
- Daraus entsteht eine natürliche Steigerung: innen billig, schnell und verspielt, außen teuer, langsam und planungsintensiv. Die Knappheit des Treibstoffs wächst mit der Entfernung, ohne Zusatzregeln.
- Haken 1: Der Falke (15 m, 20 m/s²) ist für einen Mond zum Abhüpfen zu groß und zu stark. Dafür braucht es den Astronauten mit Jetpack, deshalb wird er vorgezogen.
- Haken 2: Große Außenplaneten kosten Leistung. „Ein kleines bisschen größer“ (26 km) ruckelte in Bodennähe schon leicht (Messung in Abschnitt 9, noch ohne Worker). Der Umbau, bei dem das Gelände in Web Workern entsteht, ist seit 0.6.27 gemacht; was dann noch kostet, ist das Zeichnen. Vor Außenplaneten deutlich über 3 km Radius neu messen.
- Ob man von einem Körper zu Fuß abhüpfen kann, hängt nicht von der Größe des Systems ab, sondern von der Fluchtgeschwindigkeit v = √(2·g·r) des einzelnen Körpers. Grünhafen bei „Groß“: etwa 226 m/s. Kiesel (550 m) bräuchte etwa 0,02 m/s² Schwerkraft, damit man mit 5 m/s davonspringt. Die Regel „Schwerkraft am Boden 5–12 m/s²“ gilt deshalb nur für Planeten (entschieden am 7. Dezember 2026); Kiesel hat 0,7 m/s² (bis 0.6.16: 0,4), der Jetpack bringt dort in die Umlaufbahn.

<a id="guertel"></a>
**Ringe und ein dichter Asteroidengürtel** verbinden klein und groß: Weltraumspielplatz und Outer Wilds mit Rohstoffsammeln und KSP. Tausende Brocken lassen sich mit Instancing zeichnen, Kollision braucht nur die Brocken nahe am Schiff (seit 0.6.19: für den Falken Kugeln gegen sein Dreiecksmodell, für den Astronauten die gezeichnete Form samt Drehung). Auf Brocken mit 20 m Radius entsteht das Spielplatz-Gefühl von selbst. Echte Gürtel sind fast leer, ein dichter ist eine bewusste Spiel-Entscheidung. Abbau setzt Rohstoffe und Inventar voraus. Kiesel (0.6.0), Wanderer (0.6.5) und Ringfels mit Ringen und vier Monden (0.6.24) sind gebaut. Die Ringe sind derselbe Code wie der Gürtel (ein Feld aus Brocken um einen Körper, in seiner Äquatorebene, mit Lücken), aus der Ferne eine Scheibe mit dem Schatten des Planeten. **Entscheidungen zum Gürtel** (7. Dezember 2026, gebaut in 0.6.12; Einzelheiten in [stufen/6-inhalt.md](stufen/6-inhalt.md), Teil 4): Brocken haben die Dichte von Kiesel; über 200 m Radius benannt und mit Einflussbereich (3–5 Stück), 70–200 m mit verstecktem Einflussbereich, der erst nach einem Besuch auf der Karte erscheint, unter 70 m ohne Schwerkraft, bis auf einige dichte Ausnahmen. Lage außerhalb von Frostkern, seit 0.6.16 bei 183–193 km (vorher 100–110 km, dann wanderten die Planeten nach außen), seit 0.6.59 mit der ×100-Sonne bei 849–896 km (Kopernikus 2 075–2 187 km).

<a id="bahnen"></a>
## 4. Schwerkraft und Bahnen

**Warum Einflusssphären und keine n-Körper-Simulation:** Die Kraft vieler Körper auf ein Schiff zu summieren wäre billig. Teuer und unzuverlässig wird bei n Körpern aber die *Vorhersage der Flugbahn*: Sie müsste in jedem Frame Tausende Schritte vorausrechnen, und das Ergebnis ist chaotisch. Mit Einflusssphären ist die Bahn eine exakte Ellipse oder Hyperbel (Kepler), in einem Schritt berechnet und beliebig weit voraus gültig. Auch Outer Wilds nutzt Einflusssphären statt n-Körper ([PC Gamer](https://pcgamer.com/how-to-build-a-black-hole)).

**Regeln:**
- Einflussradius: r_SOI = a · (m / M)^(2/5). Planeten liegen in der Sphäre der Sonne, Monde in der ihres Planeten.
- Das Schiff rechnet immer im Bezugssystem seines aktuellen Körpers. Beim Übertritt werden Position und Geschwindigkeit umgerechnet, ohne Sprung.
- **Drehende Körper (seit 0.6.21):** Das Bezugssystem dreht sich nicht mit, Bahnen bleiben echte Kepler-Bahnen. Der Boden (Höhe, Landeplatz, Startbahn, Bäume) steht im Körpersystem, das zur Zeit 0 mit den festen Richtungen zusammenfällt und sich danach um die Achse dreht. Nahe am Körper (bis zur Oberkante der Luft oder anderthalb Radien) rechnen Schiff und Astronaut jeden Schritt im mitdrehenden System, wo Boden und Luft stillstehen, mit Coriolis- und Fliehkraft, und drehen danach zurück. Landen, Schweben, Bremsen und Luftwiderstand gelten so über dem Boden. Weiter draußen bleibt es exakt wie vorher. Ein gelandetes Schiff zieht mit dem Boden mit (bei Grünhafen 22 m/s nach Westen), auch im Zeitraffer. Auf einem Körper, der sich mit seiner Bahn dreht, schenkt ein Start nach Osten dieses Tempo; auf Grünhafen kostet er es doppelt.
- Ohne Schub läuft das Schiff „auf Schienen“ auf seinem Kegelschnitt, ohne Drift. Mit Schub oder in Bodennähe wird numerisch integriert und danach die Bahn neu bestimmt.
- Rechenschwäche großer Zahlen wird vermieden: gerechnet wird relativ zum aktuellen Körper, gezeichnet relativ zur Kamera („floating origin“).
- Planeten mit Atmosphäre bremsen mit etwas Luftwiderstand. Das hilft beim Landen. Wasser bremst genauso, nur viel stärker; es ist kein Boden.
- Bekannter Nachteil: Am Rand einer Sphäre springt die Beschleunigung, weil die Anziehung des einen Körpers wegfällt und die des anderen dazukommt. Position und Geschwindigkeit bleiben dabei stetig, nur die Krümmung der Bahn knickt. Bei Grünhafen (Sphäre etwa 17 km) beträgt der Sprung etwa 0,2 bis 0,5 m/s², also 1 bis 3 % des Haupttriebwerks. Das ist relativ mehr als in KSP, weil unser System so dicht ist, im Spiel aber nicht zu spüren. Und weil Spiel und Vorhersage dasselbe Modell rechnen, stimmt die Vorhersage trotzdem exakt.

<a id="karte"></a>
**Karte (Taste M):**
- Draufsicht auf das System mit Planetenbahnen und Einflusssphären.
- Die vorhergesagte Flugbahn wird über mehrere Sphären fortgesetzt. Ein Sphären-Eintritt wird gefunden, indem man Punkte auf der Bahn mit der Position des Planeten *zum selben Zeitpunkt* vergleicht.
- Markiert sind die nächste Annäherung, Ein- und Austritt aus den Sphären sowie Periapsis und Apoapsis. Das Ziel wird zweimal gezeigt: wo es jetzt ist und wo es bei der Ankunft sein wird. Genau das fehlt in Outer Wilds.
- Ein Körper lässt sich als Ziel wählen. Bahn und Marker erscheinen dann auch im HUD.
- Geplante Manöver wie in KSP: gebaut (Stufe 3.3, siehe [Abschnitt 10](#stufen)). Seit 0.6.18 legt ein Klick auf die Bahn noch keinen Knoten an, sondern zeigt dort einen kleinen Knopf „Manöverknoten erstellen“; erst dessen Klick legt ihn an. Drehen oder Zoomen der Karte verwirft das Angebot. So entstehen keine Knoten aus Versehen.

**Stand der Karte (gebaut):** Systemansicht im echten Maßstab mit Bahnen und Einflussbereichen. Die Körper sehen seit 0.6.18 aus wie vom All aus: dasselbe Fernbild (Farbe und Relief), das auch das Gelände aus der Umlaufbahn zeigt, von der Sonne beleuchtet, mit Nachtseite, Atmosphärensaum und glühender Lava; bis die Fernbilder gebacken sind, erscheinen sie einfarbig (seit 0.6.25 nur noch die ersten Sekunden, siehe [Abschnitt 6](#oberflaechen)). Die Ansicht kreist um das Schiff oder einen Körper (Tab). Die Vorhersage läuft über bis zu vier Abschnitte und mehrere Einflussbereiche, mit Periapsis, Apoapsis, Austritt, Eintritt und Aufprall. Ein Ziel (T oder Liste) zeigt die nächste Annäherung, das Ziel jetzt und bei der Annäherung, und einen Ziel-Marker mit Abstand und Annäherungsgeschwindigkeit im HUD. Die Vorhersage rechnet ohne Schub und ohne Luftwiderstand; der Teil der Bahn in einer Atmosphäre ist rot markiert.

<a id="flughilfen"></a>
**Orientierung und Flughilfen (gebaut), eine Mischung aus KSP und Outer Wilds:** Bei kleinen Planeten fehlte die Orientierung, bei großen dominieren die Bahnkräfte. Deshalb:
- *Navball* (KSP): Horizont, Kurs und Neigung, Marker für prograd, retrograd, normal, radial und das Ziel. Bezug ist der Körper, in dessen Einflussbereich man ist; B schaltet auf das Ziel um. Pro- und Retrograd erscheinen auch im Bild. Seit 0.6.21 wie in KSP: nahe an einem drehenden Körper zeigt sie „Boden“ (Tempo über dem Boden, mit der Luft), weiter draußen „Bahn“ (das echte Tempo auf der Bahn); die Geschwindigkeiten oben rechts folgen dem. Norden ist die Achse des Körpers.
- *Navball-Pult* (0.6.18): Navball, Anzeigen und Knöpfe sitzen in einem dunklen Gehäuse unten rechts, modern, aber wie eingebaut: Knöpfe mit Lämpchen, die eingedrückt bleiben, solange etwas an ist; vertiefte Anzeigefelder; ein Metallring um die Kugel. Links der Kugel zwei Bögen nebeneinander wie Zeigerinstrumente: außen die senkrechte Geschwindigkeit (Null in der Mitte, logarithmisch bis 1 000 m/s), innen der Schub (0 unten, voll oben). Rechts ein Bogen für die gefühlte Beschleunigung (wie ein G-Messer: am Boden die Schwerkraft, im freien Fall 0, im Zeitraffer auf der Bahn 0; Skala bis 40 m/s², rot ab 25), darunter die Zahl. Die Zeiger schwingen mit etwas Trägheit. Links im Pult steht oben die senkrechte Geschwindigkeit als Zahl, darunter die Knöpfe (Hinweise, Navball, SOS, RCS).
- *Ziel anklicken* (Outer Wilds): T wählt den Planeten in der Bildmitte, in der Karte auch ein Klick auf den Namen. Mit Ziel erscheint links im Pult ein Feld mit Abstand zur Oberfläche, Geschwindigkeit relativ zum Ziel und der nächsten Annäherung mit Zeit; das Pult wächst dabei nach links, die Navball bleibt stehen.
- *Abgleich* (G halten): bleibt relativ zum Ziel stehen.
- *Ziel-Anzeige* (Outer Wilds): um das Zielsymbol Balken und Zahlen für die eigene Bewegung relativ zum Ziel nach links/rechts und oben/unten, dazu die Annäherung.
- *Autopilot* (R) wie in Outer Wilds: beschleunigen, gleiten, bremsen, vor dem Ziel anhalten. Er plant, als gäbe es keine Schwerkraft. Seitliche Abweichung gleicht er nur beim Beschleunigen aus; beim Gleiten korrigiert er nicht, beim Bremsen nur entlang der Sichtlinie. Drift durch die Sonne bleibt also bei der Ankunft übrig. Liegt ein Körper auf der Linie, startet er nicht.
- *Zeitraffer* (Komma, Punkt) in zwei Arten wie in KSP. **Physik-Zeitraffer** 2×–4×: mehr Physikschritte je Bild, geht auch mit Schub, in der Luft, nah am Boden und im Schweben (seit 0.6.8). **Bahn-Zeitraffer** 5×, 25×, 100×, 1000×: nur ohne Schub, nicht im Schweben und nicht in der Atmosphäre; er hält beim Wechsel des Einflussbereichs, vor der Atmosphäre, nah am Boden, bei einer nahen Begegnung mit dem Ziel und 10 s vor einem Manöver.

<a id="schiff"></a>
## 5. Schiff und Flugmodell

- **Zwei Schubmodi:**
  - *Schweben*: Die Triebwerke zeigen nach unten, das Schiff hält die Höhe und richtet sich zum Boden aus. Für Start, Landung und Tiefflug.
  - *Flug*: Newton-Physik in 6 Achsen, die Triebwerke zeigen nach hinten.
- **Flughilfen:** Geschwindigkeit an das Ziel angleichen (G halten, gebaut), Markierungen für Ziel und Flugrichtung im HUD (gebaut), Landehilfe (noch nicht gebaut).
- **Schäden:** Eine harte Landung oder ein Flug in die Sonne beschädigt die Hülle. Nach drei Treffern startet man am letzten Landeplatz neu. Es gibt kein Game Over.
- **Treibstoff:** begrenzter Tank. Schub verbraucht Treibstoff. Eine kleine Notreserve und ein Notruf (zurück zur Basis, Entdeckungen bleiben erhalten) verhindern, dass man hilflos treibt. Begrenzter Treibstoff lässt sich in den Einstellungen abschalten. Gebaut am 7. Dezember 2026, siehe [stufen/4-treibstoff.md](stufen/4-treibstoff.md).
- <a id="delta-v"></a>**Benötigtes Delta-v bei „Groß“** (gerechnet am 7. Dezember 2026, Idealwerte ohne Verluste; beim Start real geschätzt 20–40 % mehr):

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
  - *Schweben mit Raketenschub frisst den Tank:* Auf Grünhafen kostet eine Minute Schweben rund 590 m/s (nachgerechnet am 8. Dezember 2026, [13.11](weltenbau.md#luftspiel); im Plan stand vorher 540).
- **Lösung fürs Schweben: Propeller-Modus.** Die Triebwerke haben einen VTOL-Propellermodus, der sich wie ein Düsentriebwerk an der Luft abstützt und deshalb viel weniger Treibstoff verbraucht. Er funktioniert nur in der Atmosphäre. Luftatmende Antriebe sind in Wirklichkeit etwa zehnmal sparsamer als Raketen. Folge: Landen ohne Atmosphäre (Frostkern, Monde, Asteroiden) wird teuer und anspruchsvoll, und das ist gewollt.
- **Masse statt Beschleunigung** (gebaut am 7. Dezember 2026, vor dem Treibstoff): Die Spec in `src/ship/spec.ts` rechnet mit echter Masse, Schub und Verbrauch statt mit Beschleunigungen. Das braucht die Raketengleichung und später Module, die das Schiff schwerer machen.
- **Module:** Zuerst der Falke mit austauschbaren Modulen (Tanks, Triebwerke, Propeller-Modus, Scanner). Das Schiff bleibt immer starr. Masse, Schwerpunkt und Trägheit werden aber gleich als Summe der Teile gerechnet und der Schub greift an der Position des Triebwerks an. Das ergibt echtes KSP-Gefühl (Schub am Schwerpunkt vorbei dreht das Schiff) ohne Physik-Bibliothek, und freier Schiffbau aus Teilen wird vor allem Editor-Arbeit. Andocken und abgeworfene Stufen brauchen mehrere Körper und sind ein eigener Schritt.
  - **Entschieden am 8. Dezember 2026 (Wunsch des Spielers): Der Spieler baut seine Schiffe selbst, wie in KSP.** Kein Kolonisieren, keine Produktionsketten – ein Schiff, das fliegt. Der Weg dahin ist Stufe 7: erst Module am Falken (Tanks, Triebwerke, Sitze, Instrumente), dann ein Hangar, in dem jedes Teil gesetzt, gedreht und gewogen wird, mit Masse, Schwerpunkt, Trägheit, Schub und Luftverbrauch als Summe der Teile. **Bauen ist angewandtes Verstehen** – wer ein Schiff baut, das in dieser Luft und bei 250 m/s Bahngeschwindigkeit fliegt, hat die Physik der Welt begriffen ([stufen/erkundung.md](stufen/erkundung.md)).
- **Entwürfe in den Mockups:**
  - **Falke** (Mehrzweck, **Hauptschiff**): Deltaflügel, zwei schwenkbare Gondeln
  - **Kranich** (Transport und Rettung): hoher gerader Flügel, Mantelpropeller, T-Leitwerk, Laderampe
  - **Pfeil** (Abfangjäger): Nurflügler mit Hubgebläsen und Haupttriebwerk, V-Leitwerk
  - **Hornisse** (kompakt): vier schwenkbare Gondeln, Kufen
- Solange die langsame Zeit nicht gebaut ist, fängt es mit dem Falken an. Kranich, Pfeil und Hornisse bleiben Entwürfe; mit dem Schiffbau kommen sie als Teilesätze zurück, und das Flugmodell liest Werte je Schiff (Masse, Schub, Gondeln) aus Daten.
- **Die langsame Zeit: Auto, Boot, Ballon, Frühflugzeug** (entschieden am 8. Dezember 2026, Wunsch des Spielers; **erste Testversionen von Auto, Ballon und Frühflugzeug gebaut in 0.6.68**, siehe unten; Boot und Hafen fehlen; [13.9](weltenbau.md#anfang), [1b](#ist)): Bevor es Raketen gibt, erkundet man Grünhafen **langsam** – und merkt dabei, wie groß er ist. Dafür bekommt das Weltraumcenter außer Hangar und Startbahn zwei neue Orte, einen **Parkplatz** und einen **Hafen**, dazu ein **Ballonfeld**.
  - **Auto** (Parkplatz): fährt auf dem Boden, Räder mit Federung und Reibung, Hänge hinauf und hinunter. Startwert 15 m/s. Es ist das erste Fahrzeug, weil es am wenigsten kann und am meisten zeigt.
  - **Boot** (Hafen): schwimmt, verdrängt Wasser, folgt der Küste, kommt über Meere zu Inseln und Klippen. Startwert 6 m/s. Der **Hafen ist der älteste Ort** des Weltraumcenters – Boote sind hier keine Errungenschaft, sondern Alltag ([13.5](weltenbau.md#gesellschaft)).
  - **Ballon** (Ballonfeld): steigt mit heißer Luft, treibt mit dem Wind, landet, wo es will. Startwert 3 m/s steigend, Wind darüber. Er ist das erste „Luftfahrzeug“ und der billigste Weg, eine Höhe zu messen.
  - **Frühflugzeug** (Startbahn): sieht aus wie etwas von den Wright-Brüdern, 35 m/s, empfindlich, kein VTOL, braucht eine freie Bahn. Der erste Schritt zum Fliegen, lange vor dem Falken.
  - **Raketen und Raketensessel kommen später** (Frage 32). Der Falke ist das Ende dieser Epoche, nicht ihr Anfang.
  - *Zeiten* (Kopernikus: 12,7 km Durchmesser; entschieden: 294 km² Land und 42 % Wasser, größte Insel 181 km², Frage 34): quer über die Insel mit dem Auto 14 Minuten, **einmal um die größte Insel herum mit dem Boot gut zwei Stunden** (etwa 50 km Küste bei 6 m/s, mit 10 m/s knapp anderthalb), mit dem Ballon Stunden. Darum braucht diese Zeit einen **Zeitraffer für Wege** oder kürzere Strecken – offen, Frage 33.
  - *Gebaut in 0.6.68 (11. Dezember 2026, Wunsch des Spielers: „erstmal zum Testen und ein Geschmack von dem, was das Spiel werden soll“):* Fahrzeugarten als Daten (`VehicleKind`, `VEHICLES` in `spec.ts`; die Art steht im Schiffszustand und im Spielstand als `kind`, fehlt sie, ist es der Falke – darum keine Version 7). **Rumpler** (Auto, 2 Sitze, kantig und grob, bis ~16 m/s, schiebt nur mit Bodenkontakt, Lenkung höchstens ~4 m/s² quer, damit er sich nicht überschlägt). **Ballon** (2 Sitze, der Brenner hebt bis 1,2 m/s² über dem Gewicht, steigt/sinkt bis 3 m/s, hält ohne Taste die Höhe, treibt mit dem Wind). **Libelle** (Frühflugzeug, 1 Sitz, Doppeldecker mit Entenleitwerk und zwei Druckpropellern, Flügel mit 0,1 rad Einstellwinkel: hebt allein bei ~20 m/s ab, steigt bei Vollgas, kein Schweben). Weltraumcenter mit Fahrzeugwahl; **Parkplatz** und **Ballonplatz** ~65 m vom Landeplatz auf der anderen Seite als die Startbahn, eingeebnet (`fields` in `system.ts`, Bilder in `props.ts`). Eigene Modelle (`vehicle-models.ts`), eigene Tastenhinweise und HUD-Wörter. Tests: `vehicles.test.ts` (rollt, kann nicht schweben, lenkt, überschlägt sich nicht, Flugzeug hebt ab, Ballon steigt, hält, treibt, landet). Im Browser geprüft. *Noch offen:* **was die Fahrzeuge antreibt** – bei 1 % O₂ brennt an offener Luft nichts (Benzinmotor und Ballonbrenner bräuchten mitgeführten Sauerstoff; Federwerk, Strom oder Dampf aus Sonnenwärme wären andere Wege); **der Ballon in 10 bar Xenon** (58 kg/m³) trägt je m³ ~50× mehr als auf der Erde – nach dem Umbau des Codes auf 1:100 wird er viel kleiner, oder ein Gasballon mit CO₂ oder Wasserdampf trägt schon; alle Zahlen sind Startwerte, nicht an der Welt gemessen; die Kamera ist auf den 15-m-Falken eingestellt; Treibstoff zählt nicht; Boot und Hafen; Zeitraffer für Wege (Frage 33); eine Fahrzeugtiefe (Gänge, Bremsen, Ballonhülle, die abkühlt) erst mit dem Spieler.
- <a id="huepfer"></a>**Der Hüpfer: Kapsel, Feuerwerk, Notizbuch** (gedacht am 8. Dezember 2026, zurückgestellt; der **erste Raketenschritt** dieser Epoche – Welt, Zahlen und Sprache dazu in [13.9](weltenbau.md#anfang)): Gedacht war der Start **nicht** mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. **Warum zurückgestellt (Wunsch des Spielers):** Der starke Falke ist gerade das beste Werkzeug, um die anderen Planeten, Monde und Ringe zu erproben; eine Welt mit Kapsel und Feuerwerk passt nicht zu einem Spiel, dessen Erkundungsteil noch dünn ist. Solange bleibt der Falke das Startfahrzeug. Der Hüpfer kommt, **wenn die langsame Zeit und der Outer-Wilds-Teil stehen** – dann trägt die frühe Technik auch erzählerisch.
  - *Startwerte* (Vorschlag, noch abzustimmen): Kapsel 180 kg mit Sitz, Luke, zwei Stunden Luft, Barometer, Thermometer und Notizbuch; zwölf umgebaute Motoren mit zusammen 60 kg Treibstoff und 1 400 m/s Ausströmgeschwindigkeit. Im Leeren sind das 1 400 · ln(240/180) ≈ **400 m/s** – genug für den Luftrand (2–6 km), nicht für eine Bahn: Die Luft frisst bei 7,7 kg/m³ (seit Frage 59; vorher 2,8) das meiste, und steuern kann die Kapsel fast nicht (nur Flossen, kein Schubvektor).
  - *Was sie nicht hat:* Karte, Autopilot, Zeitraffer über den Physik-Zeitraffer hinaus, Schwebe-Modus, Fahrwerk, Treibstoffanzeige in Delta-v. Dafür: Kompass, Höhenmesser, Luftdruck, Temperatur, das Notizbuch. Der Falke bringt später alles, was Komfort ist – die Karte, den Autopiloten, das Landen überall.
  - *Folgen für den Code* (gelten, wenn er gebaut wird): Das Weltraumcenter braucht eine **Fahrzeugliste** statt „Neues Schiff = Falke“ ([Abschnitt 10](#stufen), C), die Spielstände eine Fahrzeugart (gebaut in 0.6.68 als optionales Feld `kind`, ohne neue Version), HUD und Flugmodell Werte je Fahrzeug. Weil „Der Anfang“ zurückgestellt ist, ist das **kein Vorlauf für Stufe 7 mehr** – der Schiffbau hängt dann an den Teilen, nicht an der Fahrzeugliste.
- <a id="steuerung"></a>**Steuerung (Stand Stufe 2, noch zum Ausprobieren):** Standard ist nur Tastatur, wahlweise Maus als Steuerknüppel. Alle Tasten sind änderbar. Belegung siehe README. Drei Modi: Schweben (Autopilot), Flug (Pilot) und Ganzkontrolle (sechs Achsen von Hand). F bremst, G gleicht an das Ziel an, M öffnet die Karte, Notruf seit 0.6.4 als Knopf SOS. Kamera und Maus-Knüppel lassen sich je waagerecht und senkrecht umkehren (0.6.7). Hinweis: Unter Windows schließt Strg+W den Browser-Tab. Wer dort spielt, sollte „sinken“ umbelegen.
- **Steuerung und Tasten neu ordnen** (entschieden am 7. Dezember 2026, weil Module und künftige Funktionen Tasten brauchen und fast alle Buchstaben belegt sind). Alle vier Teile wirken zusammen:
  - **Schubstufe wie KSP:** Im Flug verstellen Shift und Strg eine Schubstufe von 0 bis 100 %, die stehen bleibt. Je eine Taste setzt voll und aus. Das ist nötig für lange Brenndauern, Schub im Zeitraffer und mehrere Triebwerke. Das Schweben bleibt, wie es ist.
  - **Seltenes als Knöpfe** am Bildschirmrand, wie der RCS-Knopf: Navball, Hinweise, Notruf, Kamera-Modus, Entwickler-Panel. Ihre Tasten werden frei, lassen sich aber weiter belegen.
  - **Ziffern 1–0 für Aktionsgruppen** wie in KSP: Stufen zünden, Fahrwerk, Lichter und frei belegbare Gruppen für Module.
  - **Alt + Taste** als zweite Ebene für Seltenes.
  - **Tastenverwaltung mit Konfliktprüfung:** Alle Aktionen sind nach Zusammenhang geordnet (Flug, Schweben, zu Fuß, Karte, später Bau). Die Einstellungen zeigen Doppelbelegungen innerhalb eines Zusammenhangs.
  - **Stand 0.6.4:** Schubstufe (Y voll, N null), Notruf als Knopf SOS, Navball nur noch als Knopf (beide Tasten frei, belegbar), Konfliktprüfung über alle Gruppen nach Lage (Schweben, Flug, Ganzkontrolle, zu Fuß). Kamera (X) bleibt eine Taste, sie wird oft gebraucht; das Entwickler-Panel liegt auf F2, kein Buchstabe. **Ziffern und Alt-Ebene kommen mit den ersten Modulen**, die sie brauchen: Ohne etwas, das man in Gruppen legen kann, wäre eine Ziffernbelegung leer.
- **Physik des Schiffs:** Starrkörper mit Trägheit. Die Lageregelung strebt die gewünschte Lage an, ist aber nicht daran gekoppelt: Stöße wirbeln das Schiff herum, das Fahrwerk federt.

<a id="oberflaechen"></a>
## 6. Oberflächen

- Jede Oberfläche ist eine Höhenfunktion über der Einheitskugel: Rauschen (fBm, Grate), Krater, Terrassen, Canyons, dazu von Hand gesetzte Orte. Aus **derselben Funktion** entstehen das Mesh und die Kollision. Eine Physik-Bibliothek ist nicht nötig.
- Das Mesh ist eine Cube-Sphere in **Kacheln mit Detailstufen** (bis etwa 1 m zwischen den Punkten). Neue Kacheln gleiten aus der Form und Farbe ihrer Elternkachel in die eigene, statt zu ploppen (0.6.10).
- **Kacheln aus Web Workern (seit 0.6.27):** Eine Kachel braucht 1 225 Höhen und 1 089 Farben, etwa 2 ms. Bis 0.6.26 entstanden sie im Hauptfaden, 4 ms je Bild für den Körper, an dem man ist, 0,7 ms für jeden anderen; im Tiefflug blieb das Gelände zurück. Jetzt bauen 2–4 Worker (die Hälfte der Kerne) die Kacheln aller Körper, die nächste zuerst, gleich auf welchem Körper; nicht mehr gebrauchte werden übersprungen. Jeder Körper hat höchstens 12 Kacheln in Arbeit, damit die Reihenfolge frisch bleibt. Beim Start wird der Boden am Startplatz in den Workern gebaut, und das Backen der Fernbilder wartet so lange, weil beide alle Kerne wollen. Teleport, Werkstatt und Tests bauen weiter sofort im Hauptfaden. Mit `?terrain=main` geht es zum Vergleich wie früher. Gemessen in Abschnitt 9.
- **Was beim Fliegen sonst ruckelte (0.6.27 gefunden):** Ein Fernbild ging bei seinem ersten Zeichnen ganz zur Grafikkarte, bei 1024² je Seite 24 MB auf einmal; jetzt geht es beim Eintreffen hinauf, etwa 1 MB je Bild (`cubeUpload.ts`), und erscheint erst dann. Jede Abfrage an WebGL (`getParameter`) wartet, bis die Grafikkarte alles Angefangene fertig hat (0,2 s): keine solche Abfrage im laufenden Spiel. Shader werden beim Laden übersetzt (alles einmal gezeichnet, auch Verstecktes). Die Asteroidenfelder schickten jedes Bild 0,9 MB zur Grafikkarte, auch ohne Brocken in der Nähe. Der Speicher der Fernbilder kodiert ohne Grafikkarte. Der Kometenschweif rechnet aus der Ferne nur jedes zweite bis achte Bild.
- **Farbe und Licht** kommen je nach Abstand aus drei Quellen: nah die Farben an den Eckpunkten, ab etwa 80 m das gebackene **Fernbild** (Farbe und Normalen pro Bildpunkt, 0.6.6), dessen Ränder aus mittlerer Höhe mit Rauschen ausgefranst und geschärft werden (0.6.11). **Laden der Fernbilder (seit 0.6.25):** Ein großer Planet hat 6 × 1024² Bildpunkte, jeder mit dem vollen Gelände; alle 30 Körper zusammen brauchten bei Kopernikus etwa 70 s, in fester Reihenfolge. Jetzt (1) liest das Spiel, was der Browser vom letzten Start behalten hat (IndexedDB, als WebP, etwa 6 MB für das Standard-System; neu bei jeder Version), (2) backt alle übrigen Körper zuerst grob (128² je Seite, alle in etwa 2 s) und (3) dann fein, zuerst den Körper, an dem man ist, dann das Ziel (zählt wie fünfmal näher), dann den nächsten. Gemessen bei Kopernikus: beim ersten Start alle sichtbar nach 6 s, Grünhafen fein nach 11 s, die großen Körper nach 29 s; beim zweiten Start alles fein nach 4 s. Im Entwicklungsserver bleibt nichts gespeichert, außer mit `?farcache`. Darüber liegt nah ein erzeugtes **Detail pro Bildpunkt** (Körnung und kleine Buckel, 0.6.10; seit 0.6.13 von 8 m bis etwa 1 cm, die feinen Stufen fast so stark wie die groben, dazu Büschel und helle Halme oder Steinchen; das Licht kommt aus der in der Rauschtextur gespeicherten Steigung, ein Abruf pro Stufe). Seit 0.6.27 schärfer im flachen Blick: Rauschtextur und Fernbild werden anisotrop gefiltert (8-fach), und das Detail blendet nach der kurzen Seite des Bildpunkts aus statt nach der langen; vorher war der Boden schon ab wenigen Metern verwaschen. Gestaltet und gemessen wird mit der **Planetenwerkstatt** (nur Entwicklung, siehe README).
- **Nächste Schritte der Nahansicht:** Streuung (Steine, Gras, Büsche als Instanzen) an den feinsten Kacheln; danach kleine Formen in der Geometrie mit Kollision. **Wolken** als eigener Punkt: zuerst eine Wolkenschicht als Kugelhülle mit Schatten, Wolken mit Volumen vielleicht später und abschaltbar (sie kosten grob 2–6 ms pro Bild).
- Landeplätze werden aus Daten gesucht und eingeebnet. Beispiel: Grünhafen sucht festes Tiefland auf der Tagseite.
- **Wasserfläche** (entschieden am 8. Dezember 2026, Frage 34: mehr Wasser für die Boote): Grünhafen ist bei Kopernikus zu **21,9 % Wasser** (396 km² Land, größte Insel 252 km², Meer −201 m). Der Regler `landBias` geht von 0,12 auf **−0,08**: dann **42 % Wasser**, 294 km² Land, 212 km² Meer, größte Insel 181 km²; mit `buildBody` geprüft: Landeplatz (135 m) und Startbahn bleiben trocken, der Gipfel sinkt von 626 auf 567 m. Jeder Wert verschiebt den Landeplatz, also müssen Schnappschuss und Fernbilder neu aufgenommen werden. **Noch nicht gebaut.**
- **Erkundung und Wissenschaft** (Konzept vom 7. Dezember 2026, überarbeitet am 8. Dezember 2026, noch nicht gebaut: [stufen/erkundung.md](stufen/erkundung.md)): Erstes Instrument ist das **Notizbuch** des Spielers, kein Modul; Messgeräte sind später Module am Schiff. Funde aus der Ferne führen zu schwer erreichbaren Orten, Messungen vor Ort liefern Erkenntnisse. Funde schalten **Instrumente** frei, keine Macht. Grundlage ist eher wahre Physik. Dasselbe Signal kann je nach System verschiedene Ursachen haben, damit man die Regel lernt und nicht die Antwort. Instrumente schlagen auch an, wofür sie nicht gebaut sind (echte Querempfindlichkeit). Wie das Spiel merkt, dass man verstanden hat: eine widersprechende Vergleichsmessung, eine Vorhersage, die aufgeht, und die Anwendung im Bau – im Konzept beschrieben. Der folgende Punkt ist die ältere, dünnere Fassung; wo sie widerspricht, gilt das Konzept.
- Zum Erkunden bekommt jeder Planet 3–5 **Orte** (Steinbogen, Geysirfeld, Wrack …). Sie sind **Lockrufe** (Abschnitt 1a): von Weitem sichtbar oder per Scanner gefunden, schwer zu erreichen. Das Logbuch zeigt Orte mit ihrem Stand („gesehen, nie gelandet“, „besucht“), keine logischen Lücken. Eine Geschichte gibt es nicht.
- Höhlen und Überhänge kann eine Höhenfunktion nicht abbilden. Sie bräuchten Voxel, also ein zweites Geländesystem (Abschnitt 9).

<a id="generator"></a>
## 7. Spielmodi und Multiversum-Generator

- **Standard:** Das System ist eine Datendatei (Sonne, Körper, Bahnen, Seeds, Rauschparameter, gesetzte Orte) und wird von Hand verfeinert wie eine Karte.
- **Multiversum:** Ein Generator erzeugt aus einem Seed dieselbe Datenstruktur, mit Regeln für Abstände, Größen und Arten. Danach läuft beides durch denselben Code.
- **Der Generator als Werkzeug zuerst:** Schon in einfacher Form erlaubt er, die Bandbreite des Spiels zu erkunden und zu testen (etwa ein Spielplatz-Mond mit 60 m Radius neben einem großen Außenplaneten). Deshalb kommt er früh, als Entwickler-Panel, und das Standard-System wird **mit ihm** gebaut. Was beim Ausprobieren gefällt, fließt direkt ins Standard-System.

**Menü (später):**
- Hauptmenü, ganz normal. Unter „Neues Spiel“ zwei Knöpfe: groß und mit eigener Ecke „Standard-System“, daneben „Multiversum erkunden“.
- Unter „Multiversum erkunden“: „Sternsystem laden“, „Sternsystem bauen“, „Zufälliges Sternsystem“.
- *Laden* zeigt eine Liste vorgefertigter Systeme. Dort landen die Systeme der heutigen Größen (Klein, Mittel, Groß, die beiden Experimente), dazu eins in KSP-Größe, eins in echter Größe und weitere, die anders sind.
- *Zufällig* führt sofort ins Spiel, in ein ganz zufällig erzeugtes System.
- *Bauen* fragt zuerst: zufällig oder von Hand? Von Hand öffnet eine schematische Ansicht: der Stern ganz links, die Planeten in einer Reihe von links nach rechts, Monde über ihrem Planeten. Am Anfang gibt es nur den Stern und einen Knopf „Planet hinzufügen“.

**Parameter, jeweils zufällig oder von Hand:**

| Billig, mit dem heutigen Code fast da | Mittel | Teuer, eigenes Projekt |
|---|---|---|
| Größe von Planet und Stern, Bahnradius, Höhe der Atmosphäre, Größe der Ozeane | Exzentrizität der Planetenbahnen (heute Kreisbahnen; Kepler gibt es schon fürs Schiff), Monde | **Rotation**: gebaut in 0.6.21 fürs Standard-System ([Drehung](#drehung)), seit 0.6.22 auch im Generator: Monde gebunden, Planeten mit einem Tag von 30 min bis 3 h bei Kopernikus, jeder siebte rückwärts, die Achse meist bis 30° geneigt, jeder zehnte liegt auf der Seite (60–98°). Im Entwickler-Panel einstellbar und festzuhalten (Schloss „Drehung“) |
| Dichte | Material Eis oder Stein (Farben, Gelände) | **Gasplaneten** (keine Oberfläche, andere Darstellung und Physik). Entschieden 8. Dezember 2026: Ringfels bleibt felsig, ein Gasplanet kommt später als eigener Körper |
| | | **Oberfläche interaktiv ändern**: vor allem die Höhe, vielleicht auch Objekte platzieren. Das ist ein Level-Editor. Praktisch auch fürs Standard-System. |

- **Gravitationskonstante und Dichte nicht beide anbieten.** Für die Physik zählt nur das Produkt G·M, zwei Regler für dasselbe verwirren. Vorschlag: je Körper Dichte *oder* Schwerkraft am Boden, G bleibt fest.
- **Schlösser:** Jeder Parameter lässt sich festlegen, der Rest kommt aus dem Seed. Beispiele: „Masse und Bahn dieses Planeten stehen fest, sonst nichts“ oder „diese Planeten habe ich schon, würfle ein paar dazu“.
- **Prüfung:** Mit Einflusssphären lassen sich Systeme bauen, die nicht funktionieren: überlappende Sphären, Monde außerhalb der Sphäre ihres Planeten. Der Generator muss das erkennen und ablehnen oder korrigieren.
- **KSP-Größe und echte Größe sind keine einfachen Vorlagen.** Kerbin hat 600 km Radius, 23-mal mehr als „ein kleines bisschen größer“. Das braucht tiefere Gelände-Stufen (das Gelände kommt seit 0.6.27 aus Workern). In echter Größe dauert ein Flug zum Mars Monate, der Zeitraffer endet heute bei 1 000×; nötig wäre eher 100 000× oder mehr.
- **Ferne Sterne:** In jedem System, ob Standard oder generiert, gibt es weit weg andere Sterne, zu denen man reisen kann, langsamer als das Licht (Abschnitt 1a). Das braucht eine zweite Koordinatenebene zwischen den Sternen und einen sehr großen Zeitraffer, aber keine Physik zwischen den Sternen. Wie die Reise aussieht und was sie kostet, ist offen (Abschnitt 12). Zurückgestellt, bis das Standard-System spielbar ist.
- **Reihenfolge im Generator:** Systemliste aus den heutigen Größen → zufälliges System aus einem Seed → Schlösser je Parameter → schematische Bau-Ansicht → ganz zuletzt das Anmalen. Ein Oberflächen-Editor ist ein Werkzeug, kein Spiel, und kann Monate fressen, bevor es etwas zu spielen gibt.

<a id="stationen"></a>
## 8. Stationen, Rohstoffe und Aufträge

Noch nicht gebaut.


- Stationen sind eigene Objekte mit Vorrat an Treibstoff und Rohstoffen, auch wenn das anfangs noch nicht genutzt wird.
- Stationen weit draußen oder an unwirtlichen Orten haben wenig oder keinen Treibstoff. Dort hilft der Spieler mit gesammelten Rohstoffen bei der Herstellung, zum Beispiel mit Eis von Frostkern, Gas aus dem Kometenschweif oder Erz aus dem Asteroidengürtel.
- Aufträge (Rohstoffe sammeln, wissenschaftliche Messungen) sind **Beiwerk**, nicht der Antrieb des Spiels (Abschnitt 1a). Vielleicht mit Menschen in kleinen Basen („Astronaut Quests“).
- Später: eigene Basen mit eigener Werkstatt und Treibstoffherstellung vor Ort, schließlich das interstellare Schiff als Boot zu den Inseln.
- Ein geschlossener Browser-Tab rechnet nichts. Was weiterlaufen soll, während man weg ist (Versorgung, Herstellung), muss beim Wiederkommen aus der verstrichenen Zeit nachgerechnet werden.

<a id="architektur"></a>
## 9. Architektur

So angelegt, dass spätere Stufen nichts umbauen müssen:

- **Gemeinsame Physik:** Schwerkraft, Bezugssystem und Bodenkollision liegen in einem eigenen Modul. Schiff und Astronaut sind nur zwei verschiedene Steuerungen. Kamera und Eingabe sind davon getrennt, Ein- und Aussteigen wechselt nur die aktive Steuerung.
- **Daten statt Code** für das System: Beide Spielmodi erzeugen dieselbe Struktur.
- **Bahnmechanik als reine Funktionen** (Kepler, Einflussradien, Kegelschnitt aus Zustand und zurück, Vorhersage), damit sie sich gut testen lassen.

**Technik:**
- Vite als Entwicklungsserver und für das Build, Three.js aus npm, ES-Module, TypeScript (strict).
- Vitest für die Bahnmechanik. `tsc --noEmit` prüft die Typen, Vite selbst übersetzt nur.
- Nichts von fremden Servern laden: Schriften und Bibliotheken werden mit ausgeliefert. Das gilt auch, wenn das Spiel in der Spielesammlung erscheint.
- Speichern (Spielstände, Einstellungen, später Entdeckungen) im `localStorage`. Das fasst nur etwa 5 MB. Große Basen, viele entdeckte Orte oder angemalte Oberflächen brauchen IndexedDB.

<a id="grenzen"></a>
**Grenzen der Technik** (Stand 7. Dezember 2026). three.js zeichnet nur; Physik, Bahnen, Gelände und Spiellogik sind eigener Code. Die meisten Grenzen kommen vom Browser, von JavaScript und von eigenen Entscheidungen.

| | Geht gut | Geht mit viel Aufwand | Praktisch nicht |
|---|---|---|---|
| Grafik | Tausende Objekte über Instancing, Atmosphäre und Wasser als Shader, Partikel | Schatten über große Flächen, Wolken mit Volumen, Ringe mit Schatten (der Schatten des Planeten auf den Ringen seit 0.6.24, der Ringe auf dem Planeten noch nicht) | Grafik wie in AAA-Spielen |
| Größe | Planeten bis Erdgröße, beliebig viele Systeme aus Seeds | echte Entfernungen zwischen Sternen (zweite Koordinatenebene) | – |
| Gelände | alles, was eine Höhenfunktion beschreibt | Höhlen, Überhänge, verformbarer Boden (Voxel) | – |
| Physik | ein starres Schiff, Bahnen, Zeitraffer, Astronaut und Fahrzeuge als eigene Körper | Schiffe aus vielen beweglichen Teilen (Physik-Bibliothek wie Rapier) | hunderte Teile gleichzeitig unter Schub |
| Rechenlast | was ein Thread pro Bild schafft; Gelände in Web Workern (seit 0.6.27) | Physik in Web Workern | Simulation bei geschlossenem Tab |
| Mehrspieler | asynchron: geteilte Entdeckungen, Bojen | Echtzeit mit Physik im Gleichtakt | großes MMO |

**Gemessen** am 7. Dezember 2026 auf dem MacBook Air M2 (Chrome, Fenster 1440 × 810, ohne 60-Hz-Bremse; Zeit pro Bild typisch / langsamste 5 %, Budget für 60 fps: 16,7 ms):

| Szene | Groß | Ein kleines bisschen größer |
|---|---|---|
| Landeplatz | 4,7 / 8,8 ms | 8,6–9,1 / 18–28 ms |
| 200 m über Boden | 4,6 / 8,4 ms | 8,5–8,8 / 18–28 ms |
| Tiefflug 250 m/s | 3,2 / 7,6 ms | 8,0–8,6 / 17–25 ms |
| 20 km Höhe | 2,9 / 5,4 ms | 2,9–3,1 / 5,4–5,6 ms |
| Karte | 2,4 / 2,9 ms | 2,3–2,4 / 2,9–3,0 ms |

Bei „Groß“ ist am Boden noch etwa das Dreifache an Platz. Bei „größer“ ist etwa jedes zwanzigste Bild zu langsam, das ergibt leichtes Ruckeln. Was kostet, ist fast nur das Gelände in Bodennähe. Einzelne Hänger von 90–340 ms kamen meist vom Teleport der Messung; ein Hänger von etwa 150 ms auf dem Landeplatz ist ungeklärt. Das MacBook Air hat keinen Lüfter und drosselt bei längerem Spielen.

**Gemessen am 8. Dezember 2026, Kopernikus, vor und nach den Workern (0.6.26 → 0.6.27)**, gleicher Rechner, Zeit pro Bild Mittel / längstes in der Sekunde; Abstieg von 15 km auf 150 m in 15 s, Tiefflug 120 m über Grund mit 250 m/s für 20 s:

| | 0.6.26 | 0.6.27 |
|---|---|---|
| Abstieg | 7–13 / 18–33 ms, Hänger 224 und 147 ms | 4,4–9 / 12–25 ms, drei Hänger 60–106 ms |
| Tiefflug | 11–13 / 19–52 ms, zu Beginn 182 ms | 7,4–8,9 / 16–46 ms |
| fehlende Kacheln im Tiefflug | 187 → 120 → 59, danach immer 7–40 | 192 → 8 in 1 s, danach 8–20 |
| Start bis spielbereit (Entwicklung) | 3,0 s, davon Boden 1,4 s | 1,9 s, davon Boden 0,55 s (gebaut: 1,5–1,8 s) |

Die verbliebenen Hänger sind Wartezeiten auf die Grafikkarte, wenn ein Fernbild hinaufgeht oder der Wald erscheint. Im Hauptfaden steht kein Gelände mehr. Diese Tabelle kommt aus dem Entwicklungsserver, mit Fernbildern, die noch gebacken wurden.

**Seit 0.6.27 misst `npm run messung`** dasselbe an der fertig gebauten Version, nach einem ersten Start, der die Fernbilder im Browser ablegt, also im gewohnten Fall. Jede Messung kommt nach `messungen/<version>.json` und wird mit der vorigen Version verglichen. Stand (M2, Kopernikus, je zweimal gemessen):

| | 0.6.26 | 0.6.27 |
|---|---|---|
| Start bis spielbereit | 3,0 s | 1,8–2,0 s |
| Abstieg: Mittel / 95 % / längstes Bild | 5,9 / 13,6 / 181 ms, 2 Hänger über 50 ms | 5,3–5,5 / 12–15 / 19–27 ms, keiner |
| Tiefflug: Mittel / 95 % / längstes Bild | 7,7 / 13,9 / 46 ms | 7,6–7,8 / 14–15 / 26–32 ms |
| Tiefflug: fehlende Kacheln nach der ersten Sekunde | bis 54 | bis 12–20 |

Ehrlich gesagt: Im Mittel war 0.6.26 in der fertigen Version kaum langsamer. Die Bilder sind durch die Grafikkarte begrenzt, nicht durch das Gelände. Gewonnen sind der Start, die Hänger und der Rückstand beim Nachladen. Für Mobil zählt dagegen das Mittel: Dort muss die Grafik sparen (Qualitätsstufen).

<a id="godot"></a>
**Browser oder Godot:** Godot ist besser bei Physik mit vielen Teilen (Jolt), Threads, sehr großen Welten (Build mit doppelter Genauigkeit) und für einen Steam-Release. Der Browser ist besser zum Teilen per Link, zum sofortigen Ausprobieren und für Menüs und Editoren in HTML. Der Plan: hier die Spielmechanik, den Look, die Logik und die Seele finden und das Spiel später vielleicht neu bauen. Weil jeder weitere Baustein den Umzug teurer macht, gelten feste **Auslöser**. Umgezogen wird, sobald eins davon wirklich gebraucht wird:
- Schiffe aus vielen beweglichen Teilen
- Höhlen oder Voxel
- Welten in KSP-Größe mit vielen Inhalten
- ein Release auf Steam

Bis dahin bleiben Bahnmechanik, Generator und Geländefunktionen frei von three.js, damit sie leicht mitzunehmen sind.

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

<a id="stufen"></a>
## 10. Ausbaustufen

Jede Stufe bekommt vor dem Bauen einen eigenen, kurzen Plan.

1. ✅ **Stil-Mockups** (`mockups/`): drei Stile, fünf Ansichten, vier Schiffsentwürfe, Planeten-Markierungen. Stil C ist gewählt.
2. ✅ **Flugprototyp:** Vite-Projekt, ein Planet, Schiff mit Schweben und Flug, Schwerkraft, Bodenkollision, Landen. Plan und Umfang: [stufen/2-flugprototyp.md](stufen/2-flugprototyp.md). Vorgezogen: Glutstein, Dünenkamm und Frostkern als feststehende Planeten mit Einflussbereichen, Planetengröße Klein/Mittel/Groß einstellbar.
3. **Grundlagen** (neu geordnet am 6. Dezember 2026). Die Trennung in Standard und Multiversum ergibt erst Sinn, wenn diese Bausteine stehen. Einiges aus dem Generator wird deshalb vorgezogen, weil das Ausprobieren von Planeten in verschiedenen Größen viel wert ist:
   1. ✅ **Karte und Sonnensystem:** Planeten kreisen um die Sonne, die Sonne zieht außerhalb aller Einflussbereiche, Übertritte zwischen den Bereichen, Karte mit Vorhersage und Ziel. Der Mond um Grünhafen ist bewusst weggelassen.
   2. ✅ **Orientierung und Flughilfen:** Navball, Ziel im Bild wählen, Abgleich, Autopilot, Zeitraffer (vorgezogen aus Stufe 4).
   3. ✅ **Flugmodell in der Atmosphäre** (eingeschoben am 6. Dezember 2026, weil „Groß“ die wichtigste Größe ist und dort der Flug in der Luft viel vom Spielen ausmacht): Der Falke ist ein SSTO-Flugzeug mit VTOL. Flügel mit Auftrieb und Strömungsabriss, Widerstand je Achse („Drag-Würfel“ wie in KSP), das Schiff dreht sich in den Fahrtwind. Räder: rollen, lenken, bremsen. Eine 1 km lange Startbahn neben der Basis. Leichte Berührungen schaden nicht mehr. Danach: Grünhafen bekommt echte Gebirge (Gipfel bis etwa 1000 m, Flanken mit Graten und Rinnen, Fels an steilen Hängen, kaum Hänge über 45°), das Schiff hält härtere Stöße aus (Fahrwerk 11 m/s, Rumpf 9 m/s, Totalschaden ab 30 m/s), eine Explosion mit einer Sekunde Pause am Unglücksort vor dem Neustart, und R hält in der Luft ohne Ziel den Kurs (Richtung, Höhe, Tempo). X schaltet die Kamera um: festgebunden, mitgeführt, frei. Danach: Grünhafen bekommt statt einzelner Riesenberge Bergketten aus vielen kleineren Gipfeln (bis etwa 350 m), die sich aneinanderreihen, abbrechen und ineinander übergehen. Manöverknoten wie in KSP: Klick auf die Bahn in der Karte (seit 0.6.18 mit Bestätigung), sechs Griffe und ein Feld für die genauen Werte, mehrere Knoten hintereinander, Countdown und Richtung auf der Navball, Enter richtet das Schiff aus, den Schub gibt man selbst; der Zeitraffer hält 10 s vor dem Brennen.
   4. ✅ **Spielstände speichern:** überall, auch im Flug (Spielzeit und damit die Stellung der Planeten, Bezugskörper, Ort, Tempo, Lage, Drehung, Modus, Hülle, Ziel). Automatisch alle 30 Sekunden und beim Pausieren, „Fortsetzen“ im Startmenü, benannte Spielstände im Menü, Schnellspeichern mit F5 und F9, Herunterladen und Einlesen als `.json`. Ein Spielstand einer anderen Planetengröße baut die Welt in dieser Größe neu auf. Das Format hat eine Versionsnummer, damit später der Samen des Generators dazukommen kann.
   5. ✅ **System als Daten und Generator als Werkzeug** (neu geordnet am 7. Dezember 2026): Ein System ist reine Daten (Körper, Parameter, Seed). Dazu ein Entwickler-Panel mit Reglern, Schlössern je Parameter, einem Würfel-Knopf und der Prüfung auf unmögliche Systeme. Kein Hauptmenü, keine schematische Ansicht, kein Anmalen. Plan: [stufen/3-5-system-als-daten.md](stufen/3-5-system-als-daten.md).
4. ✅ **Treibstoff** (7. Dezember 2026): Masse, Schub und Verbrauch in der Spec, Tank mit etwa 1 200 m/s (seit 0.6.16: 1 900 m/s), Raketengleichung, Anzeige, luftatmender Antrieb automatisch je nach Luft, Auftanken auf dem Landeplatz daheim, Einstellung für endlosen Treibstoff. Plan und Messwerte: [stufen/4-treibstoff.md](stufen/4-treibstoff.md).
5. ✅ **Astronaut zu Fuß, mit Jetpack** (vorgezogen, 7. Dezember 2026): Ein- und Aussteigen (gelandet und im All), Gehen und Springen auf der Kugel mit Griff je nach Schwerkraft, Wände ab 0,5 m, Jetpack mit 150 m/s aus dem Schiffstank, 1. und 3. Person mit X. Feinere Detailstufen fürs Gelände wandern in Stufe 6 (dort seit 0.6.10). Plan und Stand: [stufen/5-astronaut.md](stufen/5-astronaut.md). Teil 2 (0.5.2): Astronaut als starrer Körper, der umfällt und aufsteht, Zusammenstöße mit dem Falken und zwischen Schiffen, Unterbau für mehrere Schiffe. 0.5.3: Die Triebwerke drehen sich rundum in 1 s je halbe Drehung und schieben vor, zurück, hoch und runter. Kleine Steuerdüsen mit Flammen übernehmen Seitenschub und Drehen. 0.5.4: Klappen an Flügeln und Leitwerk drehen in der Luft kostenlos, ein RCS-Knopf neben dem Navball schaltet die Steuerdüsen ab. 0.5.5: Außenflügel sitzen an den Gondeln und drehen mit (Auftrieb, Widerstand, Form), halbe Drehung in 0,5 s, auch im Schweben spürbar.
6. **Inhalt des Standard-Systems** (das Wichtigste, in Arbeit, Plan und Stand: [stufen/6-inhalt.md](stufen/6-inhalt.md); 0.6.0: Monde und Kiesel): innen kleine Monde (Kiesel, zum Abhüpfen), außen größere Planeten (Gelände im Worker seit 0.6.27), Ringfels mit Ringen (gebaut 0.6.24), ein dichter Asteroidengürtel, Wanderer. Orte als Lockrufe, Logbuch der Orte. Tag und Nacht mit der Drehung der Planeten (gebaut in 0.6.21). **Entschieden (7. Dezember 2026):** Orte und Logbuch wandern hinter die Module. Erst geht Stufe 6 ohne sie weiter, danach kommt ein kleiner Test mit dem **Notizbuch des Astronauten** als erstem Instrument, siehe [stufen/erkundung.md](stufen/erkundung.md) (seit 8. Dezember 2026 nach den kleinen Wünschen D und vor der Welt E, siehe „Weiterarbeiten“ in der Wunschliste; „Der Anfang“ mit dem Hüpfer folgt dem Test und geht Stufe 7 vor, [13.9](weltenbau.md#anfang)). **Eingeschoben (7. Dezember 2026, 0.6.6): Planetenwerkstatt und Fernbild** vor dem Asteroidengürtel, weil alle weiteren Körper davon profitieren. Die Werkstatt ist vorerst ein Werkzeug zum Entwickeln. Später soll sie ein Editor für den Spieler werden, auch in der Live-Version, nach dem Mittelweg: Regler über die Schichten, dazu einzelne Dinge setzen (eine Kette hierhin, ein Krater dorthin), nur für das Standard-System. Das hat keine Eile. **Eingeschoben (8. Dezember 2026, 0.6.10–0.6.11): Nahansicht** vor dem Asteroidengürtel: Gleiten statt Ploppen, Detail pro Bildpunkt, schärfere Ränder (siehe [Abschnitt 6](#oberflaechen)). Danach der Gürtel (gebaut in 0.6.12), außerdem das **Weltblatt** ([13.2](weltenbau.md#sonne)).
<a id="wunschliste"></a>
   **Wunschliste vor dem Ende der Browserversion** (vom Spieler, 8. Dezember 2026; A ist mit 0.6.28 erledigt). **Entscheidung dazu:** Stufe 7 (Module) wird wahrscheinlich der Auslöser für den Umzug ([Browser oder Godot](#godot)); die letzte Version 7.x ist dann auch die letzte Browserversion, danach ändert sich dort wenig. Darum soll die Browserversion vorher alles haben, was gut spielbar macht. Reihenfolge (entschieden 8. Dezember 2026): erst die Fehler, dann was Grundlage ist (Mobil, mehrere Flugkörper), dann die kleinen Wünsche und die Welt. Grundsatz: Was später teuer zu ändern ist (Datenmodell, Eingabe, wie viele Fahrzeuge es gibt), kommt vor die Funktionen, die darauf bauen; optimiert wird erst, wenn eine Messung es zeigt (`npm run messung`, [Abschnitt 9](#grenzen)).

   **Weiterarbeiten (Vorschläge vom 8. Dezember 2026, vom Spieler übernommen):**

   **Vor allem anderen (Regel [0](weltenbau.md#universum)): das Universum.** Zuerst das **Weltblatt** (`src/world/sheet.test.ts` rechnet und prüft alle Werte, ohne Spiel) und die offenen Weltenbau-Fragen **37–39**; der Erkundungs-Test, die langsamen Fahrzeuge und die kleinen Wünsche **pausieren** so lange. Grund: Der Outer-Wilds-Teil hängt an der Physik dieser Welt, und Umbauten am System sollen vorher passieren, nicht nach den ersten Messungen.
   1. **Mobil abschließen:** die letzte Prüfung am Telefon (Grafik Mittel gegen Hoch im schnellen Tiefflug über Dünenkamm). Tablet und Telefon laufen sonst gut.
   2. **D. Kleine Wünsche:** bis auf **Ziel durch Klick auf den Körper** erledigt (Glanz 0.6.41, Weltraumhafen 0.6.43/0.6.44, Flammenfarben 0.6.44, Symbole auf der Karte 0.6.45, Schall in schwerer Luft 0.6.47).
   3. **Erkundungs-Test** ([stufen/erkundung.md](stufen/erkundung.md)) vor E statt hinter den Modulen (Frage 27): Die Seele des Spiels ist die Neugier ([1a](#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Der Namensgeber-Modus (0.6.46) ist dafür der erste Schritt und schon gebaut. **Das erste Instrument ist das Notizbuch des Astronauten**, kein fest eingebautes Modul: billiger zu bauen, näher an der Sache – und mit dem **Falken** gut zu erproben (der Falke bleibt vorerst das Startfahrzeug, siehe 6.).
   4. **E. Welt, gekürzt** (Frage 26): vor Stufe 7 nur Planetenschein und Wolken als Schicht (der Namensgeber-Modus ist mit 0.6.46 fertig). Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kommen nach einem Umzug, sonst wird doppelt gebaut.
   5. **Die langsame Zeit** (entschieden 8. Dezember 2026, Wunsch des Spielers; **0.6.68: erste Testversionen von Auto, Ballon, Frühflugzeug, Parkplatz und Ballonplatz**, ohne Feinschliff; [Abschnitt 5](#schiff), [1b](#ist)): **zuerst mehr Wasser** (Frage 34 entschieden: `landBias` −0,08, dann 42 % Wasser und 294 km² Land; Schnappschuss neu), dann **Parkplatz und Auto** (am wenigsten Arbeit, zeigt am meisten), dann **Ballonfeld und Ballon** – **vor dem Ballon muss der Wind gebaut werden** ([13.11](weltenbau.md#luftspiel) Punkt 1: heute steht die Luft still, ein Ballon triebe nirgendwohin) –, dann **Hafen und Boot**, dann das **Frühflugzeug**. Dazu eine Fahrzeugliste und ein Zeitraffer für Wege (Frage 33). Das ist die Outer-Wilds-Arbeit: derselbe Planet, aber groß, langsam und messbar – und die erste Messkette wird damit ohne Raumschiff möglich.
   6. **Stufe 7, Module – und damit der Weg zum Schiffbau und zu den Raketen** (entschieden 8. Dezember 2026, [Abschnitt 5](#schiff), [1b](#ist)): erst Module am Falken (Tanks, Triebwerke, Sitze, Instrumente), dann der Hangar, in dem der Spieler seine Schiffe selbst baut, wie in KSP, aber mit der ehrlichen Physik dieser Welt. Kein Kolonisieren. Raketen und Raketensessel erst hier (Frage 32).
   7. **Der Anfang: Hüpfer und Notizbuch** (gedacht 8. Dezember 2026, **zurückgestellt**, kommt nach 5 und 6): Der starke Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erprobt; die Kapsel mit Feuerwerk ist der letzte Schritt der langsamen Zeit, nicht ihr erster ([13.9](weltenbau.md#anfang), [Abschnitt 5](#huepfer), Frage 28).
   - **Nebenbei, nur wenn nötig:** Ferne Fahrzeuge nur auf der Bahn rechnen (C, noch offen), erst wenn die Messung oder das Spiel es zeigt.
   - **Schilde, mehrere und verschieden alt** (Wunsch 10. Dezember 2026, [13.33](weltenbau.md#vulkane)): heute ist es eine Kappe je Planet; später mehrere, mit einem sichtbaren Rand, wo die junge Lava über die alte Kruste läuft.
   - **Vor dem Weltblatt** sind die Fragen 23 bis 25 beantwortet (8. Dezember 2026, [13.8](weltenbau.md#schwerluft)); offen bleiben 3, 4 und 10 (Sterne, Dichten) sowie 16 (Refraktion, erst mit E) und 28 (Werte und Name des Hüpfers); Frage 7 ist mit [13.23](weltenbau.md#stand) beantwortet.
   - **A. Fehler**
     - ✅ **Achsneigung sah nach Taumeln aus** (seit 0.6.21, behoben in 0.6.26): Das Gelände hatte seine Pole (Eiskappen, Klima) auf ±y, die Drehachse war um 22,5° dagegen gekippt, der Drehpol lag neben der Eiskappe. Jetzt wird die Oberfläche auf die Achse gelegt (Kippung, danach Drehung um die Achse). Die Landschaft samt Basis bleibt dabei, wie sie war; nur der ganze Planet liegt anders im Raum. Die Basis liegt damit auf 7,6° Süd, beim Start geht dort die Sonne gerade auf. Spielstände Version 4, ältere stellen ein gelandetes Schiff auf denselben Fleck. Dabei fiel ein Fehler in den Scheinkräften auf (ω im falschen System), den der Autopilot-Test fand.
     - ✅ **Astronaut stand nach dem Taumeln unter dem Falken auf** statt auf ihm (behoben in 0.6.28): Das Aufstehen suchte nur unter dem Schwerpunkt, 0,9 m weit. Lag er quer über der Kante des Rückens, traf der Strahl daneben, und er landete auf dem Boden darunter. Jetzt sucht es auch unter den Kugeln, die gerade aufliegen, und nimmt die höchste tragende Stelle; findet es keine, rutscht er von der Kante. Ein Test wirft ihn 24-mal auf den Rücken des Falken (`rise.test.ts`).
     - ✅ **Astronaut fehlt auf der Karte** (behoben in 0.6.28): Ist er draußen, folgt die Karte ihm, mit eigenem rundem Zeichen, seiner Bahn samt Ap/Pe und der Vorhersage; der Falke erscheint blasser als zweiter Flugkörper. Am Boden zeigt sie keine Bahn. Alle Flugkörper und Stationen als Ziel bleiben Teil C.
     - ✅ **Astronaut nur mit Physik-Zeitraffer** (behoben in 0.6.28): Schwebt er ohne Jetpack auf einer Bahn (mehr als 60 m über dem Boden), geht der Bahn-Zeitraffer bis 1000× wie beim Schiff; der Falke zieht dabei auf seiner eigenen Bahn weiter. Ein Druck aufs Jetpack schaltet den Zeitraffer aus. Zu Fuß bleibt es beim Physik-Zeitraffer.
     - ✅ **Infokasten der Karte überdeckte das Panel unten links** (behoben in 0.6.29): Er stand fest 160 px über dem Rand, das Panel ist mit Jetpack-Leiste und langen Statuszeilen höher. Jetzt sitzt er immer 10 px über dem Panel.
     - ✅ **Ein gelandetes Schiff rutschte nach dem Laden davon** (seit 0.6.21, behoben in 0.6.31): Beim Laden wurde es neu auf den Boden gestellt und seine Geschwindigkeit auf null gesetzt; der Boden dreht sich aber mit (auf Grünhafen 22 m/s). Jetzt bekommt es die Bewegung des Bodens mit.
     - ✅ **Der Asteroidengürtel fehlte** (seit 0.6.24, behoben in 0.6.38): Weder das helle Staubband am Himmel noch die kleinen Brocken wurden angelegt. Die Bedingung suchte Brocken ohne Elternkörper, seit 0.6.24 kreisen sie aber um die Sonne als Elternkörper. Das Band nimmt jetzt auch keinen Nebel mehr an: Bei Kopernikus liegt es in der Nebelweite des Alls und wäre auf der Nachtseite dunkel geworden. Wie die Sterne liegt es hinter dem Himmel, der es tagsüber verdeckt.
     - ✅ **Astronaut im Stand ohne Bahn-Zeitraffer** (gewünscht und gebaut in 0.6.30): Steht er eine halbe Sekunde ruhig, gilt er wie ein gelandetes Schiff und darf bis 1000×; er dreht dabei mit dem Boden mit. Auf dem Rücken eines gelandeten Schiffs ebenso, auf etwas, das sich bewegt (ein Schiff im Flug, ein Brocken), nur Physik-Zeitraffer. Gehen, Springen oder Jetpack schalten ihn aus.
     - ✅ **Die Karte zeichnete die Bahnen der anderen Flugkörper nicht** (gemeldet und behoben in 0.6.42): Gezeichnet wurde nur die Vorhersage des GEFOLGTEN Flugkörpers (über Einflussbereiche hinweg), die anderen hatten nur eine Marke. Jetzt bekommt jeder Flugkörper im Flug (und jeder Astronaut im All) seine eigene Bahn als Konus um seinen Körper: die ganze Ellipse, beim Vorbeiflug der Ast bis zum Rand des Einflussbereichs, exakt aus dem Zustand (`orbitPoints` mit `propagate`, `src/orbit/kepler.ts`). Blass in der Farbe seiner Marke (Schiff cyan, Astronaut grün), im Luftbereich rot wie bei der Vorhersage; ein gelandetes Schiff oder ein stehender Astronaut hat keine Bahn. Damit die Karte die Geschwindigkeit hat, gibt `main.ts` sie mit (`MapCraft.vel`). Die Form wird fünfmal je Sekunde gerechnet wie die Vorhersage, gezeichnet wird sie mit dem Körper an seinem jetzigen Ort. Tests in `src/orbit/kepler.test.ts` (Kreis, Ellipse zwischen Pe und Ap, Vorbeiflug, ohne Geschwindigkeit); im Spiel geprüft mit einem künstlichen Flugkörper auf einer 200-m-Kreisbahn: 200 Punkte, alle bei 6550 m.
   - **B. Mobil (vorgezogen, entschieden 8. Dezember 2026):** Spielen im Browser auf Telefon und Tablet: Touch-Steuerung (zwei virtuelle Sticks, Knöpfe für Schub und Modus), Karte mit Gesten, kleinere Grafik-Stufen. Groß, aber für die letzte Browserversion wertvoll, weil man sie per Link teilt. Früh, weil dann jede neue Bedienung gleich mit Touch entsteht und nichts nachgerüstet werden muss. **Regel ab jetzt:** Jede neue Bedienung (Weltraumcenter, Fahrzeugwahl, Karte) geht auch mit Touch.
     - ✅ **Teil 1 (0.6.36): Touch-Steuerung.** Eingabe „Touch“ in den Einstellungen, auf Geräten, die man vor allem berührt, von selbst. Zwei Sticks: Schweben und gelandet wie eine Drohne (Mode 2: links drehen und steigen, rechts seitwärts und vorwärts), im Flug rechts der Steuerknüppel (nicken, rollen), links gieren und mit oben und unten die Schubstufe, in der Ganzkontrolle rechts nicken und rollen, links seitwärts und vorwärts, hoch und runter mit Knöpfen (seit Teil 2: links gieren und vorwärts, seitwärts, hoch und runter mit Knöpfen). Zu Fuß links gehen, rechts umsehen. Knöpfe, die mit der Lage wechseln (gestrichelt: halten), oben eine Leiste mit Menü, Karte, Kamera, Zeitraffer und Flugkörper-Wechsel. Die Knöpfe drücken die belegten Tasten, das Spiel liest sie wie die Tastatur. Auf dem freien Bildschirm ziehen: umsehen, zwei Finger: zoomen (auch in der Karte). Die Navball sitzt zwischen den Sticks wie in KSP, die Anzeigen kleiner in den oberen Ecken; die Karte ordnet sich für Touch um. Hochkant ein Hinweis, das Gerät quer zu halten; beim Losspielen Vollbild, wo der Browser es erlaubt. Geprüft im Browser als Telefon (844 × 390 mit echten Touch-Ereignissen): abheben, vorwärts, Flug, Schubstufe, umsehen, zoomen, Karte, Menü, Weltraumcenter, zu Fuß gehen.
     - ✅ **Teil 2 (0.6.37): Grafik, Manöver, Ganzkontrolle, Einstellungen.** Einstellung „Grafik“: Hoch (Pixeldichte bis 2, Glühen, Schatten 2048, Geländedetail), Mittel (1,5, Glühen, Schatten 1024, Detail; auf Touch-Geräten vorgewählt), Niedrig (1, ohne Glühen, ohne Schatten, ohne Geländedetail). Ganzkontrolle mit Touch: links gieren und vorwärts, seitwärts, hoch und runter mit Knöpfen als Kreuz; rechts nicken und rollen wie im Flug. Manöverknoten mit dem Finger: Tippen trifft die Bahn großzügiger (12 px Wackeln, 28 px Fangradius), Griffe ebenso, das Feld der Werte sitzt neben der Liste. Einstellungen auf dem Telefon ohne Tastenliste und ohne Entwickler-Panel, dafür ein Hinweis. Geprüft im Browser als Telefon (844 × 390, Pixeldichte 3): Mittel zeichnet mit 1266 px Breite, Niedrig mit 844 px und etwa 55 Bildern je Sekunde; Knoten neben der Bahn angetippt, erstellt, Griff gezogen (Prograd 43 m/s).
     - **Teil 3:** auf echten Geräten spielen (der Spieler: Telefon und Tablet), dort messen und nachbessern. Erster Bericht (8. Dezember 2026, Telefon): „sonst super“. Musik und Geräusche knacken alle paar Sekunden kurz, unklar ob Gerät oder Spiel. Versuch in 0.6.38: auf Touch-Geräten ein größerer Tonpuffer (`latencyHint: 'playback'`). Verdacht: Die Arbeiter für das Gelände (bis 4) und für die Fernbilder (bis Kerne − 1) lassen dem Tonfaden auf dem Telefon zu wenig Luft; der Hall der Musik (3,5 s) kostet auch. Zu prüfen: Knackt es auch im Stand auf dem Landeplatz, wenn keine Kacheln entstehen? Knackt es nur mit Musik oder nur mit Geräuschen? Die Kartenliste ist jetzt klappbar (auch am Desktop). Zweiter Bericht (8. Dezember 2026, 0.6.38): Es knackt gar nicht mehr, nur noch ein bisschen im schnellen Flug über Dünenkamm, wenn viel Gelände entsteht. Damit ist der Verdacht bestätigt. In 0.6.39 bauen bei Grafik Mittel und Niedrig nur zwei Helfer den Boden, bei Hoch bis zu vier. Telefon und Tablet beginnen mit Mittel. Gemessen am Rechner bei 250 m/s im Tiefflug: Mit zwei Helfern liegt der Boden ohne Last bis zu 119 Kacheln zurück, mit vier 55; unter starker Last 287 bis 434 gegen 104. Der Boden wird also etwas später scharf, die Bildzeit ist mit zwei etwas besser. Zu prüfen am Telefon: Knackt es mit Mittel noch, und wie sieht der Boden im schnellen Tiefflug mit Mittel gegen Hoch aus? Neu: `npm run messung -- --touch` misst wie ein Touch-Gerät (`messungen/<version>-touch.json`). Dritter Bericht (8. Dezember 2026): Auf dem Tablet läuft alles gut. **Damit ist Mobil bis auf eine Prüfung fertig:** am Telefon schnell und tief über Dünenkamm, Grafik Mittel gegen Hoch (knackt es mit Mittel noch, stört der später scharfe Boden?).
   - **C. Mehrere Flugkörper und das Weltraumcenter** (vorgezogen, entschieden 8. Dezember 2026: das ist Grundlage, kein Zusatz. Auf Wunsch des Spielers vor B gebaut, nach dem Wunsch, den Astronauten wie einen Flugkörper zu behandeln. Der Code geht heute von einem Schiff und einem Astronauten aus, und Karte, HUD, Spielstände und Zeitraffer hängen daran; jede weitere Funktion auf dieser Annahme machte den Umbau teurer)
     - **Entschieden (8. Dezember 2026), Mannschaft wie in KSP:** Fahrzeugtypen haben Sitze und brauchen einen Piloten oder nicht (eine Sonde fliegt ohne). Jedes Schiff hat eine Mannschaft aus Astronauten mit Namen; wer aussteigt, ist ein eigener Flugkörper. Ein Schiff, das einen Piloten braucht, lässt sich ohne ihn nicht steuern. Der Falke braucht einen und hat 2 Sitze, damit man einen gestrandeten Astronauten abholen kann. **Weltraumcenter:** ein Bildschirm im Stil des Menüs, kein 3D-Blick (schnell gebaut, auf dem Telefon gut bedienbar; 3D kann später darüber kommen).
     - ✅ **Teil 1 (0.6.31): Mannschaft, Astronauten als Flugkörper, Spielstände, Wechseln.** Der erste Falke fliegt mit Juri; weitere Namen: Valentina, Sigmund, Sally, Alexander, Mae, Thomas, Swetlana, Neil, Samantha. Astronauten draußen haben je ein eigenes Modell und rechnen weiter, auch unbeaufsichtigt (stehen, schweben, landen); im Zeitraffer drehen sie mit dem Boden oder ziehen ihre Bahn. Ü und + (englisch [ und ], der Code `BracketLeft` / `BracketRight`) wechseln zwischen allen Schiffen und Astronauten draußen; Manöverknoten bleiben bei ihrem Schiff. Spielstände Version 5 halten alle Schiffe mit Mannschaft, alle Astronauten draußen und wer gesteuert wird; ältere sind ein Falke mit Juri. Notruf nur, wenn jemand an Bord ist.
     - ✅ **Zerstörte Schiffe wie in KSP** (entschieden 8. Dezember 2026, gebaut in 0.6.32): Ob gesteuert oder nicht, die Mannschaft ist vermisst. In den Einstellungen „Vermisste kehren zurück“: an (Standard) nach 6 Stunden Spielzeit in die Basis, aus nie. In der Basis warten zu Beginn Valentina, Sigmund und Sally (mit Juri vier, wie in KSP); ein neuer Falke bekommt seinen Piloten von dort, ist dort niemand, wird jemand Neues angeworben (seit 0.6.34 entfällt der erste Falke mit Juri: alle vier beginnen in der Basis).
     - ✅ **Teil 2 (0.6.32): Ziele.** Ein Ziel ist ein Körper, eine Landestation (die Basis und die Stationen mit Tank), ein Schiff oder ein Astronaut draußen (`orbit/target.ts`). Jedes weiß, wo es zu jeder Zeit sein wird: Körper auf ihrer Bahn, Stationen und Ruhende drehen mit ihrem Körper, Fliegende ziehen eine Kepler-Bahn um ihren Körper. Damit gehen nächste Annäherung, Abgleich, Navball relativ zum Ziel und der Autopilot (nicht zu etwas am Boden) für alle. Die Kartenliste zeigt oben die anderen Flugkörper und die Stationen, dann die Körper. Die nächste Annäherung überspringt den Anfang, solange der Abstand nur wächst: zwei Flugkörper, die auseinandertreiben, treffen sich eine Bahn später, nicht „jetzt“. Grenzen: Die Vorhersage reicht etwa eine Bahn weit; ein Flugkörper als Ziel wird nur innerhalb des Einflussbereichs seines Körpers vorausgerechnet; T im Flug wählt weiter nur Körper.
     - ✅ **Teil 3 (0.6.33): Weltraumcenter.** Ein Bildschirm im Menü (`ui/center.ts`), Knopf „Weltraumcenter“ im Start- und im Pausenmenü; die Fahrzeuge draußen bleiben, wo sie sind. Neues Schiff: Fahrzeug (zuerst nur der Falke, später mehr und selbst gebaut; **mit „Der Anfang“ wird der Hüpfer das erste Fahrzeug**, Weiterarbeiten 4), Start auf dem Landeplatz oder der Startbahn, Mannschaft aus der Basis (bis zu den Sitzen; vorgewählt ist der Erste dort; „Anwerben“, solange weniger in der Basis sind, als Sitze da sind). Neue Schiffe heißen Falke, Falke 2, … Liste aller Flugkörper mit Ort und Mannschaft: hinwechseln oder bergen. Basis und Vermisste mit Rückkehrzeit. Alles mit großen Knöpfen, auch für Touch.
       - **Bergen wie in KSP** (entschieden 8. Dezember 2026, Frage 21): Was auf Grünhafen gelandet ist oder steht, lässt sich bergen: die Mannschaft geht in die Basis, das Schiff ist weg. Was beim Start auf dem Platz steht (40 m), wird geborgen. Wird das Gesteuerte geborgen, ist nichts mehr gesteuert, und das Spiel geht erst im Weltraumcenter weiter. Im Weltraumcenter läuft die Zeit weiter wie in KSP (seit 0.6.35, in Echtzeit; Zeitraffer dort noch nicht), im Pausenmenü steht sie.
       - ✅ **Ohne Pflichtschiff, Start im Weltraumcenter, Menü nach einem Verlust** (gewünscht 8. Dezember 2026, gebaut in 0.6.34): Das Spiel braucht kein Schiff mehr; in 0.6.33 hielt es eins fest, weil der Code an „dem geflogenen Schiff“ hing, ein Spielgrund war das nie. Ein neues Spiel beginnt im Weltraumcenter, ohne Schiff, alle vier in der Basis (Frage 22). Nach einem Notruf (Mannschaft in die Basis, Schiff geborgen; zu Fuß der Astronaut), einem zerstörten Schiff oder einem verlorenen Astronauten ohne Schiff fragt ein Menü: neue Runde mit dem Falken (auf dem Startplatz des alten, mit dessen Mannschaft, wenn sie in der Basis ist), zum nächsten steuerbaren Flugkörper (Schiff mit Pilot oder Astronaut, vom Ort des Verlusts aus) oder ins Weltraumcenter. Einstellung „Nach Notruf oder Absturz gleich neu starten“ (Standard aus) überspringt das Menü. Ein Astronaut kann ohne Schiff draußen sein. Spielstände Version 6 halten auch „kein Schiff“.
     - **Der Astronaut als Flugkörper:** Seit 0.6.31 gleich mit den Schiffen: Karte, Zeitraffer, Bezugssystem, Spielstände, Wechseln; seit 0.6.32 auch als Ziel. Noch anders: keine Manöverknoten (Jetpack mit 150 m/s), kein Autopilot.
     - **Noch offen:** Fahrzeuge fern vom Spieler nur auf der Bahn (wie KSP: physikalisch nur in der Nähe). Heute rechnet jeder Flugkörper jeden Schritt voll; bei einer Handvoll ist das billig, bei vielen nicht. Zusammenstöße zwischen Schiffen gibt es seit 0.5.2; ein Schiff stößt nicht gegen einen Astronauten (nur er gegen das Schiff).
   - **D. Kleine Wünsche** (nach den mehreren Flugkörpern, weil die Wünsche zur Karte schon für mehrere Flugkörper gebaut werden sollen)
     - ✅ **Einstellung „Glanz“** an und aus (gebaut in 0.6.41, entschieden 8. Dezember 2026, Frage 13): Die Metalle und das Wasser melden sich in `view/gloss.ts` an und werden matt (Rauheit 1, kein Metall, kein Klarlack: Schiff, Astronaut, Wasser und Methan; Lava glüht aus sich selbst und bleibt). Dazu fällt das Glühen am Bildschirm weg (`bloom.enabled`) und die Korona der Sonne verschwindet; der Kometenschweif bleibt aus. Der Schalter steht in den Einstellungen unter „Welt“ und spart auf schwachen Geräten Arbeit. Ein Test prüft das An- und Abschalten, auch für Materialien, die erst später entstehen (ein zweites Schiff).
     - ✅ **Weltraumhafen 45° im Uhrzeigersinn drehen** (gebaut in 0.6.43, verallgemeinert in 0.6.44): Die Startbahn sucht sich wie bisher die flachste Richtung am Landeplatz; danach wird der ganze Weltraumhafen um 45° im Uhrzeigersinn gedreht (von oben gesehen), die Gebäude mit (`Runway.turn`, die Basis setzt ihren Winkel dazu). Wo der Boden die Drehung nicht trägt – bei „Groß“ (−30°) und „Mittel“ (−15°) läge die Bahn sonst im Meer –, nimmt sie die nächste trockene Richtung; bei Kopernikus, „größer“ und „Klein“ bleiben die vollen 45°. Startbahn und Platz liegen danach wieder eben: die Höhenfunktion ebnet die Bahn auf die Höhe des Landeplatzes ein (bei Kopernikus mit einer bis zu 58 m tiefen, über 600 m breiten Schneise). Getestet in `standard.test.ts`; der Schnappschuss wurde neu aufgenommen, geändert hat sich nur Grünhafen (Bahn und Boden entlang ihr), in allen sechs Größen. **Verallgemeinert (0.6.44):** Der Winkel ist ein **Datenwert** (`spaceportTurn`, rad, negativ im Uhrzeigersinn; fehlt er, sind es −45°), den der **Generator** für jeden Heimatplaneten würfelt (0 bis 90° im Uhrzeigersinn, in 7,5°-Schritten, eigener Zufallsstrom und Schloss `spaceport`), und der im **Entwickler-Panel** als Regler steht. `placeRunway` rechnet in ganzen Schritten des Richtungsgitters, kostet also nichts extra.
     - ✅ **Flammenfarben** (gebaut in 0.6.44): Die Flamme der großen Triebwerke ist **orange-weiß, solange die Rakete schiebt**, und **blassblau und fast durchsichtig, wenn die Triebwerke Luft atmen** (wie ein Düsentriebwerk). Der Übergang gleitet mit dem Anteil, den die Luft trägt (`airShare` aus `fuel.ts`, geglättet über etwa eine Viertelsekunde), auch das Glühen an der Düse folgt. Die kleinen Steuerdüsen brennen immer Rakete und bleiben orange-weiß. Test in `src/ship/flames.test.ts`.
     - ✅ **Karte: eigene Symbole und Farben je Körper** (gebaut in 0.6.45): Neues Modul `src/ui/symbols.ts` mit den Zeichen aus den Stil-Mockups (Sonne, Heimat mit Kreuz, Erde, Vulkan, Wüste, Eis, Ringplanet, Mond, Komet) und neuen für **Brocken**, **Landestation** und **unbekannt** (Fragezeichen). Vergeben werden sie **nach dem, was ein Körper ist** (Archetyp, Ringe, Heimat), nicht nach seinem Namen – so bekommt auch ein generiertes System seine Zeichen. Die Marke eines Körpers ist sein Zeichen in seiner Farbe (SVG als CSS-Hintergrund, einmal je Art gebaut), **die Bahnlinie hat dieselbe Farbe** in halber Deckkraft; ein Ziel leuchtet violett. Schiffe, Astronaut und Marken behalten ihre bisherigen Zeichen (Rauten, Punkte, Ereignispunkte), sie waren schon unterschieden. Test in `src/ui/symbols.test.ts`; im Spiel geprüft (die Karte zeigt home lava desert ice ringed comet rock moon … sun und die Station).
     - **Karte: Ziel durch Klick auf den Körper** (die Liste bleibt, so entschieden in Frage 14 und gebaut in 0.6.38; nur die Knöpfe „Ziel“ fallen weg, wenn der Klick auf den Körper das Ziel setzt).
     - ✅ **Schall in schwerer Luft** (gebaut in 0.6.47): Neues Modul `src/physics/sound.ts` – die Luft ist das schwere Gas (~220 u), also ist der Schall langsam: c = √(γ·k·T/m) gibt am Boden **120 m/s** (γ = 1,33; seit 0.6.54.1: **116 m/s** mit γ = 1,23, weil die Luft 15 % O₂ führt; *seit 0.6.66: 144 m/s, ASR*), nach oben mit der Abkühlung (62 K/km, unten Deckel bei 80 K) weniger, ohne Luft 0. Damit rechnet das Spiel: **Mach 1 bei 120 m/s**, der Falke ist über dem Boden fast überall **überschall** (240 m/s = Mach 2). Drei Folgen sind gebaut: (1) **Widerstandsanstieg** um Mach 1 in `aero.ts` (`machDrag`: bis 0,85 unverändert, 1,6 bei Mach 1, 1,25 ab Mach 2); (2) **Knall** beim Durchbrechen (`sound.boom`, ein Riss und ein dumpfer Schlag) – der eigene sofort, der eines **anderen** Schiffes erst nach der **Laufzeit** (Entfernung ÷ Schallgeschwindigkeit, 1 km also gut 8 s); (3) **Stoßkegel** am Falken (`falke-model.ts`: Kegel vom Bug nach hinten, halber Winkel asin 1/M, breiter kurz über Mach 1). Dazu zeigt das HUD **„Mach 2,0“** neben dem Tempo. Tests: `src/physics/sound.test.ts` (120 m/s am Boden, kälter oben, nichts ohne Luft, größenunabhängig) und ein Mach-Test in `aero.test.ts`.
      - ✅ **Wind und Geräusche anderer Flugkörper** (gebaut in 0.6.48, Wunsch des Spielers; Frage 36): Neu `src/physics/wind.ts` – jeder luftige Körper bläst ein glattes, waagerechtes Feld (Richtung aus einem Rauschen, Stärke `wind` m/s am Boden: Grünhafen 8, Glutstein 12, Dünenkamm 6, Dämmer 14), **stärker mit der Höhe** (55 → 130 %), mit langsamen Böen, ohne Luft oder über `top` null. Das Schiff führt jetzt `airVel` (Geschwindigkeit durch die Luft): Auftrieb, Widerstand, Mach und der Windklang rechnen damit statt mit dem Tempo über Grund; das HUD zeigt „Wind x m/s“. **War ein Fehler:** Von anderen Flugkörpern war nur der Knall zu hören. Neu `src/audio/remote.ts` (Abstand, Dämpfung, Laufzeit: 1 km ≈ 0,2 Lautstärke und 8 s später, nichts ohne Luft, nichts über 4 km) und vier Stimmen in `sound.ts` für Motoren und Düsen fremder Schiffe und Jetpacks, links/rechts gepannt; Knall, Aufprall und Explosion anderer laufen über dieselbe Formel statt im 2-km-Umkreis ohne Laufzeit. **Dämmer** ist entschieden **Staub** (13.10 bleibt, `drag` 0,15 bleibt). Tests: `wind.test.ts` (5), `remote.test.ts` (4). **Messung** `messungen/0.6.48.json`: unter Last gelaufen; die vorige Version 0.6.47 wurde gleich danach im Worktree gemessen (Tiefflug 19,5 ms gegen 14,7 ms), 0.6.48 ist also nicht langsamer – die Zahlen stehen mit `hinweis` und `ausgelassen_beim_vergleich` in der Datei.
      - ✅ **Atmosphären richtiggestellt und der Rand dicker** (gebaut in 0.6.49, Fragen 38 und 40): Glutstein und Dünenkamm hatten im Spiel mehr Luft als Grünhafen bzw. halb so viel – physikalisch falsch. Neu: **Glutstein** Skalenhöhe 300 → **1 750** (bei Kopernikus 4 274 m, heiß), `top` 1 400 → **2 200** (mehr geht nicht: die Prüfung verbietet Luft über den Einflussbereich, und Glutsteins SOI liegt bei 8 198 m – die Exosphäre wird bei 2 R abgeschnitten, was bei ihrem Winstdruck nichts kostet), `drag` 0,08 → **0,008**, Wind 6; **Dünenkamm** 350 → **765** (1 868 m), `top` 1 600 → 3 500, `drag` 0,03 → **0,012**, Wind 10; **Grünhafen** `scale` 1,13 → **1,30** (dickerer sichtbarer Saum, 13.12 Punkt 7). Das **Weltblatt** (`sheet.test.ts`) prüft jetzt je Körper λ und Luftfaktor: Grünhafen 5,8 / 1,00 (Abriss 56 m/s), Dünenkamm 2,6 / 0,20 (125 m/s), Glutstein 0,6 / 0,13 (153 m/s), Dämmer Staub 2,50. **Nur Grünhafen hat also Luft zum Fliegen**; Landen auf den anderen ist Raketenarbeit. Schnappschuss neu (nur Atmosphären).
      - ✅ **Windbänder und Wolkendecke** (gebaut in 0.6.50, Fragen 37, 39 und 44): Der Wind bläst jetzt in **zonalen Bändern** – `src/physics/wind.ts` nimmt die Drehachse (das Rotationsvektor `p.spin.w`, damit ein rückwärts drehender Planet rückwärts weht), bildet die Richtung der Oberfläche (Achse × oben) und legt etwa **zwei Jets je Halbkugel** darüber (cos 2·2,1·Breite, mit Rauschen verschoben), dazu 14 % Meridionaldrift, Böen ±30 % und mit der Höhe 55 → 130 %. Test: zonal (> 75 % entlang der Bänder), Vorzeichenwechsel mit der Breite (≥ 2), glatt, begrenzt, stärker oben, Böen, deterministisch. **Wolkendecke:** neues Datenfeld `atmosphere.deck` (Grünhafen 500 bei Groß = 1 221 m, also mitten im Kondensationsband 1,1–1,6 km aus 13.13); `src/world/clouds.ts` erzeugt eine 512×256-Textur (Bänder + Turbulenz + Lücken, etwa halbe Bedeckung) und eine dünne Hülle (`MeshLambertMaterial`, beidseitig, **Cutout** mit `alphaTest` statt Blending – billiger und die Lücken zeigen den Boden; etwas Eigenlicht, damit die Unterseite nicht schwarz ist), die mit der Sonne beleuchtet wird und mit dem Wind zieht (Texturversatz). Beim ersten Ansehen war die Decke viel zu dicht (Schneekugel) und die Unterseite schwarz; jetzt gut ein Drittel Bedeckung und grau-blaue Unterseiten, geprüft mit `scripts/werkstatt.mjs` (Blicke „weit weg“, „Umlaufbahn“, „hoch“, „Tiefflug“).
      - ✅ **Wolken: Schatten, zwei Schichten, Bänder** (0.6.53, nach den Notizen des Spielers: „nicht vom Schatten betroffen“, „etwas dünn“, „nicht in den Windbändern“): Die Decke besteht jetzt aus **zwei Hüllen** – einer dichten Hauptdecke (1 221 m), die **Schatten auf den Boden wirft** (`castShadow`, Cutout mit `alphaTest`, funktioniert im Spiel; die Werkstatt hat keine Schattenkarte, dort sieht man sie nicht), und einem dünnen Schleier bei 1,65 km, der etwas langsamer zieht (Parallaxe, „Dicke“). Das Eigenlicht ist gesenkt (0x2f3a4a, 0,5), damit die Sonne die Oberseiten modelliert und die Unterseite trotzdem Wolke bleibt statt schwarzem Loch. **Die Bänder sind jetzt an dieselben Jets gekoppelt wie der Wind** (`BANDS` aus `wind.ts` geteilt): `d = 0,5 + 0,36·cos(2·BANDS·Breite + Rauschen) + 0,2·Turbulenz`, also **abwechselnd bewölkte und klare Gürtel** statt einer einzigen Kappe. Test: Bedeckung 30–80 % für die Decke, der Schleier deutlich weniger, Bänder (Vorzeichenwechsel der Zeilenmittel), deterministisch.
      - ✅ **Windanzeige: der Bezugssystem-Fehler** (gebaut in 0.6.58, nach dem Screenshot des Spielers): Die Statuszeile zeigte „Wind 22 m/s" im Stand (das ist die Bewegung des Bodens) und „118 m/s" im Flug. Ursache: `airVel` (Geschwindigkeit durch die Luft) wurde nur im *Körper*-System gesetzt – `intoBody`/`outOfBody` drehen Position, Geschwindigkeit, Lage und Drall, aber `airVel` ist kein Teil des starren Zustands und blieb im gedrehten System, während die HUD-Geschwindigkeit im festen System steht. Dazu kam, dass ein *schlafendes* Schiff (geparkt) den Schritt vor der Zuweisung verließ, sodass `airVel` auf 0 stehen blieb. Beides behoben: Die Zuweisung steht jetzt vor dem Schlaf-Rücksprung, und nach `leave()` wird `airVel` im festen System neu gesetzt. Test in `standard.test.ts` (geparkt und im Flug: |v − airVel| = |Wind|, unter 15 m/s).
      - ✅ **Wolkenschicht bei 305 m und der Druck über Seehöhe** (gebaut in 0.6.56, Wunsch des Spielers): Die Wasserwolken aus 13.12 Punkt 9 sind jetzt im Spiel – `deckLow` 125 bei Groß (305 m bei Kopernikus), eigener Modus `water` in `clouds.ts` (feiner, weißer, schwächere Bänder, kein eigener Schatten), Test für Abdeckung, Feinheit und Determinismus. Dazu ein Fehler gefunden und behoben: Der Druck im HUD nahm die Höhe über Grund statt über Seehöhe (0,30 statt 0,27 bar auf dem Landeplatz).
      - ✅ **HUD: Temperatur und Druck, Wind als Jet** (gebaut in 0.6.55, Fragen des Spielers): Das Windprofil steigt nicht mehr monoton, sondern ist ein **Jet** (55 % am Boden, 130 % bei 2,9 km, 85 % oben, `heightFactor` mit Test). Die Statuszeile unten links zeigt neben dem Wind die **Lufttemperatur** (12 °C), das Kästchen oben rechts unter der Höhe den **Druck** (0.30 bar, auf Dünenkamm 3 mbar, auf Glutstein 1.0 Pa). Der Druck kommt aus `p0` in den Daten (neu) über `airPressure` (`gravity.ts`), mit eigenem Test; das Flugmodell bleibt bei `drag` und Luftfaktor.
      - ✅ **Temperatur je Körper und die Deckelung der Luftatmung** (gebaut in 0.6.51, Abschnitt 13.12 und 13.11 Punkt 3): Jede Atmosphäre trägt `ground` (K): Grünhafen 288, Glutstein 800, Dünenkamm 300, Dämmer 90 (seit 0.6.54: Glutstein 500, Dünenkamm 200); die Luft kühlt mit der **eigenen Adiabate** g/c_p ab (65 / 47 / 40 K/km), und der Schall folgt der Temperatur: heute **116 / 153 / 97 / 65 m/s** (*seit 0.6.66: 145 / 177 / 112 / 75 m/s, ASR*). Das Weltblatt prüft je Körper H = kT/(mg) (innerhalb 6 %) und zeigt Temperatur, Schall und Skalenhöhe an. Die **Luftatmung bleibt bei 1 gedeckelt** – nicht als Grenze, sondern als Physik: dichtere Luft gibt Masse und Schub, nicht besseren Impuls; Isp gehört zum Triebwerk (Test in `fuel.test.ts`). Test: `clouds.test.ts` (Bedeckung, Bänder, deterministisch). Kiesel bleibt bei 29,3 km (Frage 44: er fällt in 1–10 Mio Jahren).
   - **E. Welt** (entschieden 8. Dezember 2026, Frage 26: vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht; Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion nach dem Umzug, sonst doppelte Arbeit)
     - **Weltenbau** als eigener Abschnitt: [13](weltenbau.md#weltenbau) (gemacht).
     - ✅ **Namensgeber-Modus** (Einstellung, gebaut in 0.6.46; Frage 15 damit entschieden): Solange er an ist, tragen nur die **Sonne, der Heimatplanet, seine Monde und die Planeten** einen Namen; alle anderen Körper – die Monde anderer Planeten, die Brocken des Gürtels, der Komet – zeigen ein graues Fragezeichen und ihr Symbol ist das Fragezeichen. **Kommt man in ihren Einflussbereich** (Besuch; geprüft viermal je Sekunde), wird der Körper bekannt: in der Kartenliste erscheint neben ihm ein Knopf **„Name“**, der ein Feld öffnet; Enter speichert, Esc bricht ab. Der Name bleibt im Browser (`oliversum.names.v1`, zusammen mit dem, was man gesehen hat) und steht danach überall: Karte, HUD, Ziel, Meldungen. Ausgeschaltet zeigen alle Körper wieder ihre eigenen Namen; die Daten behalten sie immer (`systems/naming.ts`). Test in `src/systems/naming.test.ts`; im Spiel geprüft: mit dem Modus an zeigen Sonne, Heimat, Planeten und Ringfels ihre Namen, Komet und Gürtelbrocken ein „?“, beim gesehenen Brocken „Name“ → „Kartoffel“ gespeichert und in der Liste.
     - **Planetenschein:** Die Tagseite eines nahen Körpers beleuchtet die Nachtseite des anderen (Grünhafen über Kiesel, Ringfels über Dämmer und seinen Ringmonden). Günstig: ein zusätzliches Licht aus Richtung des Nachbarn, Stärke nach Albedo, Größe am Himmel und Phase.
     - **Astronomische Refraktion:** Nahe am Horizont hebt die Luft Sonne und Sterne an und plattet die Sonne ab. Ehrlich gerechnet ist das bei uns fast nicht zu sehen: Die Ablenkung am Horizont wächst etwa mit √(2πR/H) (R Radius, H Skalenhöhe). Bei der Erde ist der Faktor 69, bei Grünhafen (Kopernikus, H = 1,1 km) nur 6, also wären es bei erdähnlicher Luft etwa 0,05° statt 0,57°. Sichtbar wird sie nur bei sehr dichter Luft (Dämmer?) oder als bewusste Übertreibung. Offene Frage 16.
     - ~~Atmosphäre, die mit der Skalenhöhe exponentiell dünner wird~~: ist schon so (Dichte = e^(−Höhe/Skalenhöhe), `airDensity`): Jeder gleiche Schritt nach oben teilt die Dichte durch denselben Faktor, auf Grünhafen bei Kopernikus alle 1,1 km durch e (alle 760 m halbiert). Darüber eine harte Grenze bei `top`, wo nur noch 0,3 % übrig sind. Geklärt am 8. Dezember 2026 (Frage 17).
     - **Wolken:** zuerst als Schicht (Textur auf einer Kugel über dem Boden, mit Schatten), Wolken mit Volumen sind teuer ([Grenzen](#grenzen)).
     - **Mehr Bodenfeatures, Kollision mit Bäumen und Steinen** (für Schiff und Astronaut; in „Mein Planet“ sind Bäume fest). Braucht ein Raster der Bäume und Steine nahe am Spieler.
     - **Äußere Planeten** hinter Ringfels, mit einem Gasplaneten (entschieden: später als eigener Körper). Flüge dorthin dauern bei Kopernikus viele Stunden: der Zeitraffer muss dafür gut sein. Frage 7.
     - **Biologie von Grünhafen und Exobiologie:** im Weltenbau ([13.4](weltenbau.md#leben)), zuerst Überlegungen, keine Entscheidung.
7. **Module für den Falken:** Tanks, Triebwerke, Scanner; Masse, Schwerpunkt und Trägheit als Summe der Teile. Wahrscheinlich der Auslöser für den Umzug, siehe Wunschliste oben. **Seit 8. Dezember 2026 ist das mehr als Module: der Weg zum Schiffbau** (Frage 31) – erst Teile am Falken, dann der Hangar, in dem der Spieler seine Schiffe selbst baut, wie in KSP.
8. **Stationen, Rohstoffe, Herstellung**, Aufträge als Beiwerk.
9. **Später:** Hauptmenü mit Systemliste, Trennung von Standard und Multiversum, schematische Bau-Ansicht, Oberfläche anmalen, ferne Sterne als Inseln mit Reisen langsamer als das Licht, eigene Basen (**kein Kolonisieren**, [1b](#ist)). Der **freie Schiffbau aus Teilen** ist daraus vorgezogen: Er ist das Ziel von Stufe 7 (Frage 31).

<a id="pruefen"></a>
## 11. Prüfen

- Jede Stufe läuft im Browser ohne Fehler in der Konsole und mit 60 fps auf einem aktuellen Mac.
- Die Bahnmechanik hat Tests. Zum Beispiel muss eine vorhergesagte Bahn mit der numerisch geflogenen Bahn übereinstimmen.
- Screenshots der Ansichten entstehen automatisch mit Chrome ohne Fenster (Playwright; bei den Mockups noch Puppeteer). Für Planeten macht `scripts/werkstatt.mjs` Bildblätter samt Messwerten.
- Leistung wird mit Chrome **mit echter Grafikkarte** und ohne 60-Hz-Bremse gemessen (`--disable-gpu-vsync --disable-frame-rate-limit`), sonst zeigen alle Szenen nur 60 fps. Maßstab ist die Zeit pro Bild, auch die der langsamsten 5 %. Der MacBook Air wird warm und drosselt, und andere Programme laufen mit: Werte von verschiedenen Tageszeiten sind nicht vergleichbar. Vergleiche deshalb immer **im Wechsel** mit dem alten Stand (alter Commit in einem Worktree, abwechselnd gemessen).
- **Bei jeder Version `npm run messung`** (etwa 2 min, Chrome mit Fenster): Start, Abstieg und Tiefflug, Ergebnis in `messungen/`, Vergleich mit der vorigen Version. Ein Rückschritt wird vor dem Deploy erklärt oder behoben. Zahlen nur vom selben Rechner vergleichen. Die Zahlen hängen stark davon ab, was der Rechner sonst tut (0.6.28 unter Last: alles doppelt so langsam, die alte Version im selben Moment ebenso). Bei einem Rückschritt deshalb die vorige Version gleich danach messen (`git worktree` auf den letzten Commit); eine Messung unter Last bekommt einen `hinweis` und `ausgelassen_beim_vergleich`.
- **Nach jedem Update dieses Dokuments gegenlesen** (Wunsch des Spielers, 8. Dezember 2026, gilt ab 0.6.47): Passen Entscheidungen, Tabellen, Fragen und Wunschlisten noch zum gebauten Stand? Widersprüche werden aufgehoben, veraltete Zusätze gestrichen, erledigte Punkte abgehakt, und der Stand oben wird fortgeschrieben. Und **nach jeder Änderung einer Größe werden alle abhängigen Zahlen neu gerechnet**, nicht nur die, die man gerade im Kopf hat (Regel seit der Prüfung [13.30](weltenbau.md#pruefung): Sonne ×100 ließ 13.20 stehen, Ringfels ×1,26 ließ die Masse stehen, die neue Kiesel-Bahn ließ die Drift stehen). Was dabei auffiel, wird an der Stelle vermerkt (in 0.6.47: „Ziel per Klick" trug noch die längst entschiedene „offene Frage 14", und der Name „Kopernikus" galt noch als „nicht ganz fest", obwohl er seit 0.6.18 der Standard ist; am 8. Dezember 2026 beim Erweitern um [1b](#ist) und [13.9](weltenbau.md#anfang): „Vor dem Weltblatt entscheidet der Spieler die Fragen 23 bis 25“ war überholt, sie sind seit [13.8](weltenbau.md#schwerluft) beantwortet, und in Abschnitt 10, C stand noch „zuerst nur der Falke“; in der zweiten Runde desselben Tages: die „900 m“ der Berge-These lagen über dem höchsten Gipfel (620 m), jetzt 450 m, und „gebaut wird zuerst nur der Falke“ widersprach dem neuen Schiffbau).
- **„Deployed und live"** wird nur gesagt, wenn es am Server geprüft ist: Live-Datei, Version, Commit und HTTP-Status (Wunsch des Spielers, 8. Dezember 2026).

<a id="fragen"></a>
## 12. Offene Fragen zum Spiel

Die Fragen zur Welt (gleiche Nummern) stehen in [weltenbau.md, Offene Fragen](weltenbau.md#fragen-welt).

| # | Frage | Stand |
|---|---|---|
| 1 | Was wächst am meisten: Können, Schiff oder Wissen? | Vorschlag: Können führt, das Schiff wächst mit, Wissen als Lockruf. Seit 7. Dezember 2026 schalten Funde passende Module frei, also treibt Wissen das Schiff. Neuer Vorschlag: „Können bringt dich hin, Wissen schaltet frei, das Schiff wächst mit.“ Noch nicht endgültig entschieden. **Stand 8. Dezember 2026:** Wissen schaltet keine Macht mehr frei, sondern **Instrumente** ([1b](#frontier), [stufen/erkundung.md](stufen/erkundung.md)); das Schiff wächst mit der **Geschichte der Raumfahrt** (Hüpfer → Falke, [13.9](weltenbau.md#anfang)), nicht mit Punkten. Damit lautet die Fassung: „Können bringt dich hin, Wissen öffnet die Augen, das Schiff wächst mit der Zeit.“ **Seit demselben Tag:** Das Schiff wächst nicht von selbst – der Spieler **baut** es (Frage 31), also sind Können und Bauen dasselbe Thema von zwei Seiten. |
| 2 | Wie groß ist der Tank? | 1 900 m/s seit 8. Dezember 2026 (vorher 1 200 m/s), siehe Frage 11; ~450 m/s wäre „knapp ein Nachbarplanet“, ~750 m/s „hin und zurück“ |
| 3 | Was kostet die Reise zu anderen Sternen, damit die Entfernung zählt? | offen: kein Rückweg, nur das Mitgenommene, die Heimat verändert sich. Seit Frage 55 gilt das echte c ([13.1](weltenbau.md#licht)): Zeitdehnung spielt keine Rolle, „die Heimat verändert sich“ kommt allein aus der Reisedauer (bei 250 m/s 120 Jahre zum nächsten Stern). |
| 4 | Wie reist man zu anderen Sternen, langsamer als das Licht? | offen; erst wenn das Standard-System spielbar ist |
| 5 | Wie klein dürfen Monde und Asteroiden werden, und darf ihre Schwerkraft unter 5 m/s² fallen? | **ja** (7. Dezember 2026): Kiesel hat 0,7 m/s² (seit 0.6.17, vorher 0,4), der Jetpack bringt in die Umlaufbahn |
| 6 | Astronaut in der Ich-Perspektive oder von außen? | **beides**, X wechselt (7. Dezember 2026) |
| 8 | Soll der Jetpack auf Grünhafen abheben (wie Outer Wilds) oder nur auf leichteren Körpern (wie KSP)? | vorerst KSP: 8 m/s² gegen 9,81 m/s² auf Grünhafen, der Heimatplanet gehört dem Schiff |
| 11 | Wie viel Treibstoff hat der Falke bei Kopernikus (damals „Test“)? | **entschieden (8. Dezember 2026):** 1 900 m/s (sparsamere Triebwerke statt mehr Treibstoff, Masse und Flugverhalten bleiben), dazu Landestationen mit Tank auf Dünenkamm und Frostkern. |
| 13 | Welcher Glanz soll abschaltbar sein? | **entschieden (8. Dezember 2026):** Glanzlichter auf Metall und Wasser, das Strahlen der Sonne, das Leuchten des Kometenschweifs |
| 14 | Bleibt die Liste der Körper oben links in der Karte (nur ohne die Ziel-Knöpfe), oder fällt sie ganz weg? | **entschieden 8. Dezember 2026:** sie bleibt und ist klappbar (Wunsch des Spielers, gebaut in 0.6.38): die ganze Liste, Flugkörper, Stationen, die Monde je Planet und der Gürtel |
| 15 | Welche Körper haben im Namensgeber-Modus von Anfang an Namen? | **entschieden (8. Dezember 2026, gebaut in 0.6.46):** die Sonne, der Heimatplanet, seine Monde und die Planeten (alles, was um die Sonne kreist, außer Brocken und Komet). Die Monde anderer Planeten, die Brocken, der Komet und alles Ferne sind Funde: Fragezeichen, bis man dort war |
| 16 | Refraktion ehrlich (kaum zu sehen) oder bewusst übertrieben? | offen, siehe Wunschliste E |
| 17 | Was ist mit der logarithmischen Atmosphäre gemeint? | **geklärt (8. Dezember 2026):** Gemeint war die exponentielle Abnahme, und die gibt es schon; der Spieler dachte, sie sei linear. Nichts zu tun |
| 18 | Mobil früh oder am Ende? | **früh (entschieden 8. Dezember 2026):** direkt nach den Fehlern; jede neue Bedienung geht ab jetzt auch mit Touch |
| 21 | Weltraumcenter: Was passiert beim Start, wenn auf dem Platz noch ein Fahrzeug steht? | **entschieden 8. Dezember 2026, wie in KSP:** Es wird geborgen, seine Mannschaft geht zurück in die Basis (gebaut in 0.6.33, auch beim Notruf) |
| 22 | Beginnt ein neues Spiel im Weltraumcenter oder wie bisher direkt auf dem Landeplatz? | **entschieden 8. Dezember 2026: im Weltraumcenter** (gebaut in 0.6.34) |
| 26 | Kommt die ganze Wunschliste E vor Stufe 7, oder nur ein Teil? | **entschieden 8. Dezember 2026 (Vorschlag übernommen):** vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht. Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kämen nach einem Umzug ([Browser oder Godot](#godot)) doppelt |
| 27 | Kommt der kleine Erkundungs-Test ([stufen/erkundung.md](stufen/erkundung.md)) vor E statt hinter die Module? | **entschieden 8. Dezember 2026 (Vorschlag übernommen): ja.** Die Seele des Spiels ist die Neugier ([1a](#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Passt zum Namensgeber-Modus. Erstes Instrument ist das Notizbuch |
| 28 | Mit welchem Fahrzeug beginnt ein neues Spiel? | **Gedacht am 8. Dezember 2026** (nicht mit dem Falken, sondern Kapsel, Feuerwerk, Notizbuch), **am selben Tag zurückgestellt (Wunsch des Spielers):** Der Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erproben kann; die Kapsel kommt, wenn der Outer-Wilds-Teil gut ausgebaut ist ([13.9](weltenbau.md#anfang)). Offen bleiben Name, Werte und ob es ein drittes Fahrzeug gibt |
| 29 | In welcher Sprache spricht das Spiel über seine Welt? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): von innen.** Die Leute kennen nur dieses Universum; kein Vergleich mit einem anderen, nie „Erde“, nie „bei uns“, kein Verwundern über die eigene Schwere. Funde sind die **ersten** dieser Welt und staunen über das Eigene („Es gibt sehr schwere Teilchen in unserer Luft“), Namen beschreiben, was man sieht (Schwerluft, Steinwärme, der hängende Mond). Maße bleiben m, s, kg, K. Stilregel in [13.9](weltenbau.md#anfang) |
| 30 | Was ist der Spieler im Spiel: ein Programm wie in KSP oder eine Person wie in Outer Wilds? | **Vorschlag (8. Dezember 2026), Entscheidung offen:** eine **Person** – ein Astronaut des kleinen Programms, der das Notizbuch führt; das Weltraumcenter ist seine Werkstatt und das Büro des Programms, die Kollegen in der Basis sind seine Mannschaft. Wechseln zu einem anderen Schiff bleibt (gebaute Funktion), aber **das Notizbuch hängt an der Person, nicht am Schiff**. Warum: Die Seele ist persönlich, still, allein ([1a](#seele)); in [13.5](weltenbau.md#gesellschaft) fliegen von Zehntausenden ein paar Dutzend, und von denen hält **einer** ein Notizbuch – das ist der Spieler. KSP-Modell (der Spieler ist das Programm, jede Rakete ist seine) macht Funde zu Verwaltungsakten. **Stand 8. Dezember 2026: Der Spieler nimmt den Vorschlag an** („wahrscheinlich hast du mit der Person recht“). Der Astronaut trägt **nicht** den Namen des Spielers, sondern einen **neutralen, etwas exotischen** Namen; Vorschläge (Entscheidung später): **Auren, Iven, Solin, Nemi, Oren, Tavi, Kiri, Arun, Ilan, Elu, Maro, Senn, Vale, Siv, Nuri, Rune, Alin, Tev, Ilo, Miren.** Er soll nicht wie die Kollegen klingen, die nach echten Raumfahrern benannt sind (Juri, Valentina, Sigmund, Sally, Alexander, Mae, Thomas, Swetlana, Neil, Samantha) |
| 31 | Wie weit geht der Schiffbau? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): Schiffe ja, Kolonien nein.** Der Spieler baut seine Schiffe selbst, wie in KSP, mit Masse, Schub, Treibstoff und Schwerpunkt ([Abschnitt 5](#schiff), [1b](#ist)). Keine Basen mit Produktionsketten, keine Wirtschaft. **Offen:** der Weg (erst Module am Falken, dann Hangar?), welche Teile (Rumpf, Sitze, Tanks, Triebwerke, Flügel, Fahrwerk, Instrumente), Stapel wie in KSP oder Stecksystem, und wie ein selbst gebautes Schiff in Spielstände, Weltraumcenter und Karte kommt |
| 32 | Was schaltet die Raketen frei, wenn der Anfang langsam ist? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): Am Anfang gar keine Raketen und keine Raketensessel, das kommt ein bisschen später** ([1b](#ist), [Abschnitt 5](#schiff)). **Offen, wie:** (a) **Ort** – die Werkstatt kann Raketen bauen, sobald der Spieler den Platz und die Zutat gefunden hat (ein Lockruf, kein Kauf, kein Grind); (b) **Programm** – die Werkstatt wächst, wenn etwas geschafft ist (erster Ballonflug über die Schneegrenze, erster Gipfel, erste Messkette); (c) **Erkenntnis** – ein bestimmter Satz im Notizbuch (passt zu [13.9](weltenbau.md#anfang), ist aber „Wissen schaltet Macht frei“, das sonst Frontier gehört). **Vorschlag:** (a) und (b) zusammen, ohne Punkte, ohne Geld; (c) nur, wo es erzählerisch sitzt |
| 33 | Wie wird die langsame Zeit nicht langweilig? | **entschieden 8. Dezember 2026: Auto, Boot, Ballon und Frühflugzeug gehören dazu, mit Parkplatz, Hafen und Ballonfeld am Weltraumcenter** ([1b](#ist), [Abschnitt 5](#schiff)). **Offen:** die Startwerte (Auto 15 m/s, Boot 6, Ballon 3 steigend, Frühflugzeug 35), ob es einen **Zeitraffer für Wege** gibt (heute nur im Stand und fürs Schiff; einmal um die größte Insel sind mit dem Boot gut zwei Stunden), ob die Insel **Wege und Anleger** bekommt, die man anfährt, und in welcher Reihenfolge gebaut wird (Vorschlag: Auto zuerst, Ballon zweitens) |
| 36 | Luft: was beim Durchsehen auffiel ([13.11](weltenbau.md#luftspiel)) | **Stand 0.6.48:** (1) ✅ **Wind gebaut** – glattes Feld je Körper (8/12/6/14 m/s), stärker oben, Böen, wirkt auf Auftrieb, Widerstand und Mach, im HUD als „Wind x m/s“; (4) ✅ **Dämmers Hülle ist Staub** (entschieden 8. Dezember 2026), `drag` 0,15 bleibt. **Offen:** (2) **keine Temperatur je Körper** – Glutstein schallt wie Grünhafen, obwohl heiß; (3) **Luftatmung bei 1 gedeckelt** – Glutsteins 1,33 wirkt nur als Auftrieb/Widerstand |
| 38 | Wie dick wird der Luftsaum gezeichnet? | **geklärt 8. Dezember 2026:** Die Exosphäre bis 3,8 R ist **unsichtbar** (Vakuum); sichtbar ist der Dunst bis 1–4 km über dem Grund, also **1,15–1,4 R**. Das Spiel zeichnet 1,13 R – etwas knapp. **Entscheidung: 1,25–1,4 R**, gebaut in 0.6.49 als `scale` 1,30 (etwa 2 km Saum) |
| 39 | Bekommt der Wind Bänder statt Rauschen? | **entschieden 8. Dezember 2026 (Spieler): ja, Bänder – gebaut in 0.6.50** (zonale Jets, etwa zwei je Halbkugel, mit der Drehung, 14 % Meridionaldrift, Böen). Die Drehung ist schnell, also gibt es **zonale Bänder** ([13.12](weltenbau.md#luftschichten); seit Frage 59 ist die feuchte Luft bedingt labil – Schauer und Gewitter kommen dazu, die Bänder bleiben). Der Wind ist seit 0.6.50 ein Bandfeld; Bänder (Ost–West, rückwärts wegen der Anomalie, 8–15 m/s) wären physikalisch richtiger und für den Ballon schöner |

<a id="bereinigung"></a>
## Anhang (vorläufig): Bereinigung Spiel ↔ Code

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
