# Oliversum – Plan

Stand: 10. Dezember 2026 (**Version 0.6.65**; seit 0.6.60 mit dem alten Schild als Geländeprovinz, dem Höhen-Klick und den Wolken standardmäßig aus; Grünhafen hat jetzt 42 % Meer und 724-m-Gipfel ([13.31](#see), [13.33](#vulkane)); gebaut sind Wind, Atmosphären, Wolken, Temperatur je Körper, Klang, Jet-Windprofil, HUD – und seit 0.6.59 das **neue Kopernikus-System**: Sonne ×100, Bahnen ×4,642, Ringfels ×2, der Ozeanplanet Salzlauf mit Ringen und drei Monden, Dämmer rückwärts ([13.23](#stand), [13.24](#aussenguertel)). Alle Zahlen an einer Stelle: [das System in Zahlen](#zahlen).)

## Inhalt

- [0. Zuerst das Universum](#universum)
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
- [12. Offene Fragen](#fragen)
- [14. Weltenbau-Fahrplan](#fahrplan)
- [13. Weltenbau: Gesetze dieses Universums](#weltenbau) · [Licht](#licht) · [Sonne](#sonne) · [Zeit](#zeit) · [Leben](#leben) · [Gesellschaft](#gesellschaft) · [Luft](#luft) · [Klima](#klima) · [Schwerluft](#schwerluft) · [Anfang](#anfang) · [Schwerluft im Universum](#schwerluftuniversum) · [Luft im Spiel](#luftspiel) · [Luftschichten](#luftschichten) · [Luftchemie](#luftchemie) · [Molekül](#luftmolekuel) · [Alter](#alter) · [Systemgeschichte](#systemgeschichte) · [Geologie](#geologie) · [Planetengeologie](#planetengeologie) · [Frostgrenze](#frostgrenze) · [Langzeit](#langzeit) · [Lebensbedingungen](#lebenbedingungen) · [Ökologie](#lebenoekologie) · [Sonnenantrieb](#sonneantrieb) · [Universum](#weltall) · [Stabilität](#stabilitaet) · [Stand](#stand) · [Außengürtel](#aussenguertel) · [Modellgrenze](#modellgrenze) · [Himmel](#himmel) · [Zeit](#zeit2) · [Zyklen](#zyklen) · [Nachbarschaft](#nachbarschaft) · [Prüfung](#pruefung) · [See](#see) · [Relief](#relief) · [Vulkane](#vulkane) · [Ringe aus Frost](#ringefrost) · [Klima und Wetter](#klima) · [Technik und Zeit](#technikzeit) · [Bevölkerung](#bevoelkerung)
- [Anhang (vorläufig): Widersprüche und Wiederholungen](#anhang-widersprueche)

<a id="universum"></a>
## 0. Zuerst das Universum (Regel ab 8. Dezember 2026)

Wunsch des Spielers, nach einem Gespräch über Atmosphären: **Erst wissen, in welchem Universum wir sind, dann Forschung dafür bauen.** Der Grund: Der Outer-Wilds-Teil (Notizbuch, Messungen, Funde) hängt an der physikalischen Funktionsweise dieser Welt. Ändert sich die Welt später, müssen alle Messungen und das Sternsystem nachgezogen werden – das soll vorher passieren, nicht danach.

Daraus folgt:

1. **Weltenbau und innere Logik haben Vorrang**, bis sie stehen. Anderes (Erkundungs-Test, Module, kleine Wünsche) **pausiert** so lange.
2. **Die Werte müssen beim Entwickeln abrufbar sein, nicht erst im Spiel.** Dafür gibt es das **Weltblatt**: alle Konstanten, Dichten, Skalenhöhen, Zeiten und Temperaturen an einer Stelle, und ein **Test** (`src/world/sheet.test.ts`), der sie ausrechnet, ausgibt und prüft. Jede Änderung, die die Welt verschiebt, fällt dort sofort auf – ohne dass man erst ein Instrument im Spiel bauen muss. Die Zahlen selbst stehen in [Abschnitt 3](#zahlen).
3. **Anomalien: so wenige wie möglich, jede mit Erklärung.** Eine Anomalie ist erlaubt und interessant (rückwärts drehender Planet, Sonne ohne Fusion), aber sie muss **aus der Physik folgen** und irgendwann erklärt werden können. „Die alten Aliens waren es" ist wie „Gott war es": Wenn es zu oft kommt, läuft das Universum nicht mehr auf Physik, sondern auf einen aufgepfropften Willen. Aliens dürfen höchstens **nebenbei** eine Anomalie erzeugen – und sind selbst durch die Physik begrenzt.
4. **Prüfregel:** Wer eine neue Anomalie vorschlägt, nennt gleich ihre Erklärung und was sie kostet. Wer keine Erklärung hat, schreibt sie als offene Frage in [Abschnitt 12](#fragen), nicht als Tatsache in den Weltenbau.
5. **Regel der Enge (10. Dezember 2026, Wunsch des Spielers): wir können nicht alles simulieren – also denken wir dort nach, wo es *eng* ist und *weit reicht*.** Zwei Maße, je 1–5:
   - **Enge:** Wie wenige Erklärungen lässt die Physik zu? Ein harter Zahlenbefund (das System zerfällt in zehn Umläufen; 3 bar Luft braucht schwere Moleküle; der Tag ist 20 min) hat Enge 5. Eine Frage mit vielen gleich guten Antworten (wie Kiesel eingefangen wurde) hat Enge 1.
   - **Reichweite:** Wie viel anderes hängt daran? G, die Größe und die schwere Luft reichen in *alles* (5). Die Herkunft eines einzelnen Brockens reicht in nichts (1).
   **Was daraus folgt:** *eng × weit* wird ausmodelliert, mit Zahlen und Prüfung. *Eng, aber schmal* wird einmal entschieden und im Weltblatt festgehalten. *Weit, aber locker* bekommt eine **Entscheidung, kein Modell** (der Generator, das Aussehen der Biologie). *Locker und schmal* wird **eine plausible Geschichte notiert und dann aufgehört** – dort zu rechnen wäre Aufwand ohne Erkenntnis.
   Der Sinn: Die engen Stellen sind das Gerüst, an dem die Welt trägt; die lockeren sind Kulisse. Wer die lockeren ausbaut, gewinnt nichts; wer die engen übersieht, verliert die Welt. **Und: eine enge Stelle darf nicht dadurch entschärft werden, dass man sie in eine lockere verwandelt** – „die Sonne hat genug Energie, aber wie, ist unklar“ ist keine Antwort auf „die Sonne hat zu wenig Energie“, sondern ein Ausweichen.



<a id="idee"></a>
## 1. Idee

Ein kleines Sonnensystem zum Erkunden im Browser, in 3D. Eine Sonne, dicht darum kreisende kleine Planeten und Monde, ein VTOL-Raumschiff. Man startet auf einem erdähnlichen Heimatplaneten, hebt ab und fliegt überall hin: auf andere Planeten, in Umlaufbahnen, durch das ganze System. Schiffe baut man selbst, wie in KSP, aber mit der ehrlichen Physik dieser Welt. **Der Anfang ist langsam:** zu Fuß, mit dem Auto, dem Boot, einem Ballon und einem frühen Flugzeug; Raketen kommen später ([13.9](#anfang)).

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
2. **Eine Welt mit Gesetzen** (das hat keines der anderen vier Spiele): Alles folgt aus *einer* Entscheidung – klein und 1000-fach schwer. Daraus die schwere Luft (Schall 120 m/s, der Falke über dem Grund fast überall im Überschall), der Tag von 20 Minuten, der rückwärts drehende Grünhafen, der hängende Mond, die warme, radioaktive Kruste ([13](#weltenbau)). Die Kohärenz **ist** der Inhalt, nicht die Kulisse.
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

**Das Bauen gehört zu Oliversum** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Der Spieler baut seine Schiffe **selbst, wie in KSP** – Teile, Masse, Schub, Treibstoff, Schwerpunkt. Das ist kein Widerspruch zu „Oliversum = fliegen“, es ist derselbe Gedanke von der anderen Seite: **Ein Schiff gut zu bauen heißt, die Physik dieser Welt zu verstehen.** Wer baut, rechnet mit 2,8 kg/m³ Luft und 250 m/s Bahngeschwindigkeit; wer fliegt, merkt, ob es stimmt. Der Unterschied zu Benweltall ist nicht das Bauen, sondern die Physik: Dort ist die Montagehalle arcade (keine Massen, kein Delta-v), hier wiegt jedes Teil. Der Unterschied zu KSP ist das Ziel: **besteigen, nicht besiedeln** – keine Kolonien, keine Produktionsketten, keine Wirtschaft.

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
| Schiff | **Falke** ist das Hauptschiff und vorerst das Startfahrzeug. Das Schiff ist immer starr, nichts wankt. Biegen und Brechen unter Last vielleicht später. **Entschieden am 8. Dezember 2026: Der Spieler baut seine Schiffe selbst, wie in KSP** (Frage 31), ohne Kolonien und Wirtschaft. **Der Anfang ist langsam** (Frage 33): Auto, Boot, Ballon, Frühflugzeug, dann erst Raketen (Frage 32); die Kapsel „Hüpfer“ ist der letzte Schritt dieser Zeit ([13.9](#anfang)). |
| Reisen zwischen Sternen | **nur langsamer als das Licht**, kein Warp, kein Sprungtor (Abschnitt 1a). |
| Sprache | **TypeScript** für das Spiel. Die Mockups bleiben JavaScript. |

**Die Beschlüsse vom 8. Dezember 2026** (aus einem längeren Gespräch, alle an einer Stelle; die Einzelheiten stehen in den verlinkten Abschnitten):

| Thema | Beschluss | Wo |
|---|---|---|
| Abgrenzung | Drei eigene Spiele, drei Motoren des Fortschritts: Benweltall baut im Spielzeug, Frontier versteht, Oliversum fliegt – und baut, weil es versteht | [1b](#ist) |
| Schiffbau | Der Spieler baut seine Schiffe **selbst, wie in KSP**, mit ehrlicher Physik (Masse, Schub, Schwerpunkt); **kein Kolonisieren**, keine Wirtschaft | [1b](#ist), [5](#schiff), Frage 31 |
| Spieler | **Eine Person**, kein Programm: ein Astronaut mit neutralem Namen (Vorschläge in Frage 30); das Notizbuch hängt an der Person, nicht am Schiff | Frage 30 |
| Wissen | Funde schalten **Instrumente** frei, keine Macht; das erste Instrument ist das **Notizbuch** | [1b](#frontier), [stufen/erkundung.md](stufen/erkundung.md) |
| Sprache | Von innen: keine „Erde“, kein Vergleich mit einem anderen Universum, Staunen über das Eigene | [13.9](#anfang), Frage 29 |
| Früher Anfang | Kapsel und Feuerwerk (**Hüpfer**) **zurückgestellt**; der Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die Körper gut erprobt | [13.9](#anfang), Frage 28 |
| Langsamer Anfang | **Auto, Boot, Ballon, Frühflugzeug**, dazu **Parkplatz, Hafen und Ballonfeld** am Weltraumcenter; **Raketen kommen später** | [1b](#ist), [5](#schiff), Fragen 32/33 |
| Meer | **42 % Wasser** (`landBias` −0,08, Frage 34); an Land etwas weniger Arten, **im Meer deutlich mehr** (Riffe, Schelfe, Schichtung) | [13.4](#leben), [6](#oberflaechen) |
| Seefahrer | Boote sind **älter als die Raumfahrt**; der Hafen ist der älteste Ort, die Gesellschaft kennt Küsten, Riffe und Lotsenwissen | [13.5](#gesellschaft) |
| Erste Messung | **Temperatur und Druck mit der Höhe** (Berg und Meer; heute mit dem Falken, später mit Auto und Ballon); die Volksweisheit „die Berge kühlen die Luft“ wird widerlegt | [stufen/erkundung.md](stufen/erkundung.md) |
| Verstehen | Geprüft durch **Vergleichsmessung, Vorhersage, Anwendung**; kein Freitext, kein Sprachmodell, kein Multiple-Choice-Hauptweg; Gesetze dürfen wieder aufbrechen | [stufen/erkundung.md](stufen/erkundung.md) |
| Schwerluft | Sie ist die Luft des **ganzen Universums** (aus dem Zerfall schwerer Kerne, wie Radon mit 222 u); ohne sie hält kein Körper Luft, erst ab etwa 90 km Radius | [13.10](#schwerluftuniversum), Frage 35 |
| Atmosphären | Die Skalenhöhen im Spiel folgen 222 u und der **Bodentemperatur** jedes Körpers (Grünhafen 288 K, Glutstein 500 K, Dünenkamm 200 K, seit 0.6.54; Dämmer 90 K, aber Staub statt Gas); Dämmer hat keine Luft, nur eine Geysir-Hülle | [13.10](#schwerluftuniversum) |

<a id="massstab"></a>
## 3. Maßstab und System

Alle Zahlen sind Startwerte und werden beim Spielen nachgestimmt.

| Größe | Wert |
|---|---|
| Sonne | Radius 10 000 m, GM = 5,64 · 10¹⁰ m³/s² (seit 0.6.59; kein gewöhnlicher Stern, [Abschnitt 13.2](#sonne)) |
| Planeten | Radius 1 000–3 000 m, Oberflächenschwerkraft 5–12 m/s² |
| Monde, Kometen, Brocken | Radius 300–800 m und kleiner, Schwerkraft auch weit unter 5 m/s² (Kiesel 0,7 m/s², Wanderer 0,1 m/s²) |
| Bahnneigung | Grünhafens Bahn ist die Bezugsebene. Glutstein 3,5°, Dünenkamm 1,5°, Frostkern 2,5° (seit 0.6.20): ein kleiner Ebenenwechsel beim Flug, höchstens einige Kilometer neben der Ebene, die Einflussbereiche trifft man trotzdem. Der Wanderer ist 29° geneigt, die Brocken bis 1,4°. Umlaufsinn: alle Bahnen **außer Kiesels** (seit 0.6.40, siehe [13.8](#schwerluft)) laufen von +y aus gesehen im Uhrzeigersinn; Norden ist −y (seit 0.6.21), von dort aus laufen sie gegen den Uhrzeigersinn; Grünhafen dreht sich dagegen (Anomalie, seit 0.6.23). |
| <a id="drehung"></a>Drehung (seit 0.6.21) | Grünhafen (seit 0.6.23) ist eine **Anomalie wie die Venus**: Er dreht sich rückwärts, gegen seine Bahn, einmal in 30 min gegenüber den Sternen (bei Kopernikus). Mit dem Jahr von 59 min geht die Sonne alle 19,9 min auf, im **Westen**. Der Äquator zieht mit 22 m/s nach Westen, die Basis liegt auf **15° Süd** (seit 0.6.59.1; vorher 7,6°, weil das neue Gelände mit 42 % Meer den flachen Landeplatz weiter südlich findet). Achse genau 22,5° geneigt. Folge: Eine Umlaufbahn (alle Bahnen außer Kiesels laufen nach Osten) kostet etwa 44 m/s mehr als bei einem Planeten, der sich wie die Erde dreht. Glutstein: Tag 2 h, Drehung 14,6 min (fast gebunden, sein Jahr ist 17 min), 2° geneigt. Dünenkamm: Tag 1,5 h, Drehung 60 min, 12°. Frostkern: Tag 45 min, Drehung 40 min, 30°. **Kiesel läuft seit 0.6.40 mit der Drehung rückwärts** (i = π): Ein Mond gegen die Drehung fällt immer herein; einer mit ihr fällt innerhalb des synchronen Radius (bei 30 min Tag 31,9 km) nach innen und wandert außerhalb nach außen – Kiesel liegt mit 28,1 km innen. Er zeigt Grünhafen immer dieselbe Seite, ist aber noch nicht eingefangen: er überholt den Boden langsam (in **2,4 h** über alle Längen (143 min, die „Kiesel-Woche“ aus [13.27](#zeit2); hier stand fälschlich 10 h), dazu nickt er ±22,5°, Rechnung in [13.8](#schwerluft)). Ringfels: Tag 40 min (Drehung 38,6 min), 20° geneigt, seine Monde kreisen in seinem Äquator und sind gebunden. Der Wanderer dreht sich in 17 min, 60° gekippt. Die Brocken drehen sich nicht. Tage (Sonne zu Sonne, `day`) oder Drehungen gegen die Sterne (`turn`, negativ rückwärts) stehen in den Daten bei Groß und wachsen wie alle Zeiten mit der Wurzel der Größe. |
| Bahnradien | etwa 84 bis 896 km (Gürtel), der Wasserplanet 2 453 km (seit 0.6.59, Sonne ×100, Bahnen ×4,642); die Einflussbereiche zweier Planeten dürfen sich nie überlappen (seit 0.6.16, sonst zieht in einer hohen Umlaufbahn der Nachbar fast so stark wie der eigene Planet) |
| Umlaufzeiten | 16,6 Minuten (Glutstein) bis 6,5 Stunden (Frostkern); Ringfels 18,9 Stunden, der Gürtel 9–9,7 Stunden, der Wasserplanet 44,1 Stunden (die Jahre blieben mit der ×100-Sonne gleich) |
| Flug zum Nachbarplaneten | Glutstein–Grünhafen 111 km: gut 9 Minuten bei 200 m/s; Hohmann-Transfer Grünhafen → Dünenkamm: etwa 37 Minuten, also nur mit Zeitraffer sinnvoll |

**Standard ist die Größe Kopernikus** (×2,44 gegenüber Groß, Grünhafen 12,7 km breit; [Werte unten](#kopernikus)). Die Tabellen hier sind in den Maßen von „Groß“ geschrieben, weil die Daten des Systems so hinterlegt sind und alle Größen davon skalieren; „Mittel“ (×0,35) und „Klein“ (×0,1) skalieren alles mit, die Schwerkraft am Boden bleibt. Zum Experimentieren gibt es außerdem „Ein kleines bisschen kleiner“ (×0,025, Grünhafen 65 m Radius) und „Ein kleines bisschen größer“ (×10, Grünhafen 26 km Radius). Nach dem ersten Ausprobieren wurde alles zehnmal größer (6.12.2026). Schiff, Bäume und Gebäude behalten ihre echte Größe, die Schwerkraft an jeder Oberfläche bleibt gleich (GM also hundertmal größer). Damit werden Bahngeschwindigkeiten etwa dreimal, Umlaufzeiten etwa dreimal so groß. Für Stufe 3 heißt das: Zeitraffer oder schnellere Antriebe einplanen.

<a id="standard-system"></a>
**Das Standard-System** (Arbeitsstand, in den Mockups so umgesetzt):

| Körper | Art | Radius | Bahn | Besonderheit |
|---|---|---|---|---|
| Sonne | kompakter Glutkörper | 10 000 m | – | leuchtend, zu nah heran beschädigt das Schiff; woher die Energie kommt, ist ein Rätsel ([13.2](#sonne)) |
| Glutstein | Vulkanplanet | 1 100 m | 84 km, 3,5° geneigt | Lavaseen, drei Vulkane, rauchige Atmosphäre |
| Grünhafen | Heimatplanet | 2 600 m | 195 km, Bezugsebene | 9,81 m/s² (seit 0.6.20, vorher 9: bei Kopernikus mit Erddichte genau die 1000-fache Gravitationskonstante). Meere, Wälder, Berge, Landeplatz mit Tankstation, Wohnkuppeln, Antenne |
| Kiesel | Mond von Grünhafen | 550 m | 11,5 km um Grünhafen, **mit** dessen Drehung rückwärts (seit 0.6.40, [13.8](#schwerluft)) | Kraterlandschaft, 0,7 m/s² (gebaut 0.6.0; seit 0.6.17 näher und schwerer, sein Einflussbereich misst 1,2 km, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md)) |
| Dünenkamm | Wüstenplanet | 2 000 m | 408 km, 1,5° geneigt | Tafelberge mit Gesteinsschichten, Canyons, Dünenfelder; Landestation mit Tank |
| Frostkern | Eisplanet | 1 700 m | 687 km, 2,5° geneigt | Gletscherspalten, Eisnadeln, sechs Geysire; Landestation mit Tank |
| Ringfels | Ringplanet | 3 024 m | 1 392 km, außerhalb des Gürtels | 5 m/s², keine Luft. Hochebenen auf drei Stufen mit steilen, dunkel geschichteten Abbrüchen und Gräben; Landestation mit Tank. Ringe aus Brocken in seinem Äquator (20° geneigt), 1,46–3,24 Radien (0.6.61), mit einer Lücke. Gebaut 0.6.24, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md), Teil 5 |
| Hüter, Nuss, Treiber | Monde von Ringfels | 120 / 90 / 150 m | 4,3 / 5,7 / 7,3 km um Ringfels | Schäferhundmonde am Innen- und Außenrand der Ringe, Nuss in der Lücke; sehr dicht, damit ihr Einflussbereich mindestens ihre eigene Größe misst |
| Dämmer | Dunstmond von Ringfels | 700 m | 60 km um Ringfels, weit draußen | wie Titan: dichte orange Dunstluft, Tholinstaub über dem Eis, dunkle Methanseen, 1,4 m/s² |
| Wanderer | Komet | 300 m | Ellipse, a = 316 km, e = 0,66, 29° geneigt | Schweif zeigt von der Sonne weg, nur nahe der Sonne; 0,1 m/s² (gebaut 0.6.5, siehe [stufen/6-inhalt.md](stufen/6-inhalt.md)) |
| Salzlauf | Wasserplanet | 4 860 m | 2 453 km, 2° geneigt | Ozean unter 3 bar Luft, Ringe 3,6–6,2 Radien, drei Monde Perle, Muschel, Schaum (seit 0.6.59, [13.23](#stand)) |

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
- **Leistung:** eine Stufe mehr im Gelände (feinste Stufe 8 statt 7), aus der Nähe etwa 5 % mehr Dreiecke. Höhen wachsen mit; seit 0.6.59.1 ist der höchste Berg **724 m** (vorher 620 m) und 3,3 % des Landes sind steiler als 50° (der Preis der Schneezone, [13.33](#vulkane)).
- **Kleine Brocken:** Die zwei dichten (48 und 41 m bei Groß) sind bei Kopernikus zu über der Hälfte steiler als 50°. Ihre Form gehört nachgestellt (offen).

<a id="zahlen"></a>
**Das System in Zahlen** (Weltblatt, 10. Dezember 2026). Alle Werte in Kopernikus-Maßen. Radien, Massen, Schwere und Temperaturen gelten für **beide** Stände; die Bahnen stehen für **vorher (0.6.58)** und **heute (0.6.59)**.

| Körper | Typ | Radius | Dichte | Masse | Schwere | Flucht | Kreisbahn | Bodentemp. | Drehung gegen Sterne | Achse | Luft am Boden |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sonne | Glutkörper | 12,2 km (0.6.59: **24,4**) | 6 600 (82 500) | 5,04·10¹⁶ (5,04·10¹⁸) | 22,6 (564) | 742 (5 249) | – | 5 000 K Schale | – | – | – |
| Glutstein | Vulkanplanet | 2,69 km | 9 320 | 7,57·10¹⁴ | 7,0 | 194 | 137 | **500 K** | 14,6 min | 2° | 1 Pa (SO₂) |
| Grünhafen | Heimatplanet | 6,35 km | 5 526 | 5,93·10¹⁵ | 9,81 | 353 | 250 | **288 K** | 30 min **rückwärts** | 22,5° | **0,30 bar** (222 u) |
| Kiesel | Mond von Grünhafen | 1,34 km | 1 864 | 1,89·10¹³ | 0,7 | 43 | 31 | – | gebunden | – | keine |
| Dünenkamm | Wüstenplanet | 4,88 km | 4 394 | 2,14·10¹⁵ | 6,0 | 242 | 171 | **200 K** | 60 min | 12° | 3 mbar (222 u) |
| Frostkern | Eisplanet | 4,15 km | 3 446 | 1,03·10¹⁵ | 4,0 | 182 | 129 | **150 K** | 40 min | 30° | keine |
| Ringfels | Ringplanet | 5,86 km (0.6.59: 7,39) | 3 051 (**2 422**) | 2,57·10¹⁵ (**4,09·10¹⁵**) | 5,0 | 242 (272) | 171 (192) | **110 K** | 38,6 min | 20° | keine |
| Hüter / Nuss / Treiber | Schäfermonde | 293 / 220 / 366 m | dicht | 5,2·10¹² / 1,8·10¹² / 4,0·10¹² | 4 / 2,5 / 2 | 48 / 33 / 38 | – | – | gebunden | – | keine |
| Dämmer | Dunstmond | 1,71 km | 2 927 | 6,1·10¹³ | 1,4 | 69 | 49 | **90 K** | gebunden | – | Staub, 0 Pa |
| Wanderer | Komet | 730 m | 490 | 8,0·10¹¹ | 0,1 | 12 | 9 | – | 17 min | 60° | keine |
| Wasserplanet | Ozeanplanet | 11,87 km | 1 694 | 1,185·10¹⁶ | 5,62 | 365 | 258 | **275 K** | 28 min | 15° | **3 bar** (210 u) |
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
  - *Schweben mit Raketenschub frisst den Tank:* Auf Grünhafen kostet eine Minute Schweben rund 590 m/s (nachgerechnet am 8. Dezember 2026, [13.11](#luftspiel); im Plan stand vorher 540).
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
- **Die langsame Zeit: Auto, Boot, Ballon, Frühflugzeug** (entschieden am 8. Dezember 2026, Wunsch des Spielers, nicht gebaut; [13.9](#anfang), [1b](#ist)): Bevor es Raketen gibt, erkundet man Grünhafen **langsam** – und merkt dabei, wie groß er ist. Dafür bekommt das Weltraumcenter außer Hangar und Startbahn zwei neue Orte, einen **Parkplatz** und einen **Hafen**, dazu ein **Ballonfeld**.
  - **Auto** (Parkplatz): fährt auf dem Boden, Räder mit Federung und Reibung, Hänge hinauf und hinunter. Startwert 15 m/s. Es ist das erste Fahrzeug, weil es am wenigsten kann und am meisten zeigt.
  - **Boot** (Hafen): schwimmt, verdrängt Wasser, folgt der Küste, kommt über Meere zu Inseln und Klippen. Startwert 6 m/s. Der **Hafen ist der älteste Ort** des Weltraumcenters – Boote sind hier keine Errungenschaft, sondern Alltag ([13.5](#gesellschaft)).
  - **Ballon** (Ballonfeld): steigt mit heißer Luft, treibt mit dem Wind, landet, wo es will. Startwert 3 m/s steigend, Wind darüber. Er ist das erste „Luftfahrzeug“ und der billigste Weg, eine Höhe zu messen.
  - **Frühflugzeug** (Startbahn): sieht aus wie etwas von den Wright-Brüdern, 35 m/s, empfindlich, kein VTOL, braucht eine freie Bahn. Der erste Schritt zum Fliegen, lange vor dem Falken.
  - **Raketen und Raketensessel kommen später** (Frage 32). Der Falke ist das Ende dieser Epoche, nicht ihr Anfang.
  - *Zeiten* (Kopernikus: 12,7 km Durchmesser; entschieden: 294 km² Land und 42 % Wasser, größte Insel 181 km², Frage 34): quer über die Insel mit dem Auto 14 Minuten, **einmal um die größte Insel herum mit dem Boot gut zwei Stunden** (etwa 50 km Küste bei 6 m/s, mit 10 m/s knapp anderthalb), mit dem Ballon Stunden. Darum braucht diese Zeit einen **Zeitraffer für Wege** oder kürzere Strecken – offen, Frage 33.
  - *Was dafür im Code fehlt:* Fahrzeugarten als Daten (Räder und Boden fürs Auto, Verdrängung fürs Boot, Auftrieb für den Ballon, langsamer Auftrieb fürs Frühflugzeug), die drei neuen Orte am Weltraumcenter und eine Fahrzeugliste. Ein- und Aussteigen gibt es schon (0.6.31).
- <a id="huepfer"></a>**Der Hüpfer: Kapsel, Feuerwerk, Notizbuch** (gedacht am 8. Dezember 2026, zurückgestellt; der **erste Raketenschritt** dieser Epoche – Welt, Zahlen und Sprache dazu in [13.9](#anfang)): Gedacht war der Start **nicht** mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. **Warum zurückgestellt (Wunsch des Spielers):** Der starke Falke ist gerade das beste Werkzeug, um die anderen Planeten, Monde und Ringe zu erproben; eine Welt mit Kapsel und Feuerwerk passt nicht zu einem Spiel, dessen Erkundungsteil noch dünn ist. Solange bleibt der Falke das Startfahrzeug. Der Hüpfer kommt, **wenn die langsame Zeit und der Outer-Wilds-Teil stehen** – dann trägt die frühe Technik auch erzählerisch.
  - *Startwerte* (Vorschlag, noch abzustimmen): Kapsel 180 kg mit Sitz, Luke, zwei Stunden Luft, Barometer, Thermometer und Notizbuch; zwölf umgebaute Motoren mit zusammen 60 kg Treibstoff und 1 400 m/s Ausströmgeschwindigkeit. Im Leeren sind das 1 400 · ln(240/180) ≈ **400 m/s** – genug für den Luftrand (2–6 km), nicht für eine Bahn: Die Luft frisst bei 2,8 kg/m³ das meiste, und steuern kann die Kapsel fast nicht (nur Flossen, kein Schubvektor).
  - *Was sie nicht hat:* Karte, Autopilot, Zeitraffer über den Physik-Zeitraffer hinaus, Schwebe-Modus, Fahrwerk, Treibstoffanzeige in Delta-v. Dafür: Kompass, Höhenmesser, Luftdruck, Temperatur, das Notizbuch. Der Falke bringt später alles, was Komfort ist – die Karte, den Autopiloten, das Landen überall.
  - *Folgen für den Code* (gelten, wenn er gebaut wird): Das Weltraumcenter braucht eine **Fahrzeugliste** statt „Neues Schiff = Falke“ ([Abschnitt 10](#stufen), C), die Spielstände eine Fahrzeugart (Version 7), HUD und Flugmodell Werte je Fahrzeug. Weil „Der Anfang“ zurückgestellt ist, ist das **kein Vorlauf für Stufe 7 mehr** – der Schiffbau hängt dann an den Teilen, nicht an der Fahrzeugliste.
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
6. **Inhalt des Standard-Systems** (das Wichtigste, in Arbeit, Plan und Stand: [stufen/6-inhalt.md](stufen/6-inhalt.md); 0.6.0: Monde und Kiesel): innen kleine Monde (Kiesel, zum Abhüpfen), außen größere Planeten (Gelände im Worker seit 0.6.27), Ringfels mit Ringen (gebaut 0.6.24), ein dichter Asteroidengürtel, Wanderer. Orte als Lockrufe, Logbuch der Orte. Tag und Nacht mit der Drehung der Planeten (gebaut in 0.6.21). **Entschieden (7. Dezember 2026):** Orte und Logbuch wandern hinter die Module. Erst geht Stufe 6 ohne sie weiter, danach kommt ein kleiner Test mit dem **Notizbuch des Astronauten** als erstem Instrument, siehe [stufen/erkundung.md](stufen/erkundung.md) (seit 8. Dezember 2026 nach den kleinen Wünschen D und vor der Welt E, siehe „Weiterarbeiten“ in der Wunschliste; „Der Anfang“ mit dem Hüpfer folgt dem Test und geht Stufe 7 vor, [13.9](#anfang)). **Eingeschoben (7. Dezember 2026, 0.6.6): Planetenwerkstatt und Fernbild** vor dem Asteroidengürtel, weil alle weiteren Körper davon profitieren. Die Werkstatt ist vorerst ein Werkzeug zum Entwickeln. Später soll sie ein Editor für den Spieler werden, auch in der Live-Version, nach dem Mittelweg: Regler über die Schichten, dazu einzelne Dinge setzen (eine Kette hierhin, ein Krater dorthin), nur für das Standard-System. Das hat keine Eile. **Eingeschoben (8. Dezember 2026, 0.6.10–0.6.11): Nahansicht** vor dem Asteroidengürtel: Gleiten statt Ploppen, Detail pro Bildpunkt, schärfere Ränder (siehe [Abschnitt 6](#oberflaechen)). Danach der Gürtel (gebaut in 0.6.12), außerdem das **Weltblatt** ([13.2](#sonne)).
<a id="wunschliste"></a>
   **Wunschliste vor dem Ende der Browserversion** (vom Spieler, 8. Dezember 2026; A ist mit 0.6.28 erledigt). **Entscheidung dazu:** Stufe 7 (Module) wird wahrscheinlich der Auslöser für den Umzug ([Browser oder Godot](#godot)); die letzte Version 7.x ist dann auch die letzte Browserversion, danach ändert sich dort wenig. Darum soll die Browserversion vorher alles haben, was gut spielbar macht. Reihenfolge (entschieden 8. Dezember 2026): erst die Fehler, dann was Grundlage ist (Mobil, mehrere Flugkörper), dann die kleinen Wünsche und die Welt. Grundsatz: Was später teuer zu ändern ist (Datenmodell, Eingabe, wie viele Fahrzeuge es gibt), kommt vor die Funktionen, die darauf bauen; optimiert wird erst, wenn eine Messung es zeigt (`npm run messung`, [Abschnitt 9](#grenzen)).

   **Weiterarbeiten (Vorschläge vom 8. Dezember 2026, vom Spieler übernommen):**

   **Vor allem anderen (Regel [0](#universum)): das Universum.** Zuerst das **Weltblatt** (`src/world/sheet.test.ts` rechnet und prüft alle Werte, ohne Spiel) und die offenen Weltenbau-Fragen **37–39**; der Erkundungs-Test, die langsamen Fahrzeuge und die kleinen Wünsche **pausieren** so lange. Grund: Der Outer-Wilds-Teil hängt an der Physik dieser Welt, und Umbauten am System sollen vorher passieren, nicht nach den ersten Messungen.
   1. **Mobil abschließen:** die letzte Prüfung am Telefon (Grafik Mittel gegen Hoch im schnellen Tiefflug über Dünenkamm). Tablet und Telefon laufen sonst gut.
   2. **D. Kleine Wünsche:** bis auf **Ziel durch Klick auf den Körper** erledigt (Glanz 0.6.41, Weltraumhafen 0.6.43/0.6.44, Flammenfarben 0.6.44, Symbole auf der Karte 0.6.45, Schall in schwerer Luft 0.6.47).
   3. **Erkundungs-Test** ([stufen/erkundung.md](stufen/erkundung.md)) vor E statt hinter den Modulen (Frage 27): Die Seele des Spiels ist die Neugier ([1a](#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Der Namensgeber-Modus (0.6.46) ist dafür der erste Schritt und schon gebaut. **Das erste Instrument ist das Notizbuch des Astronauten**, kein fest eingebautes Modul: billiger zu bauen, näher an der Sache – und mit dem **Falken** gut zu erproben (der Falke bleibt vorerst das Startfahrzeug, siehe 6.).
   4. **E. Welt, gekürzt** (Frage 26): vor Stufe 7 nur Planetenschein und Wolken als Schicht (der Namensgeber-Modus ist mit 0.6.46 fertig). Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kommen nach einem Umzug, sonst wird doppelt gebaut.
   5. **Die langsame Zeit** (entschieden 8. Dezember 2026, Wunsch des Spielers; [Abschnitt 5](#schiff), [1b](#ist)): **zuerst mehr Wasser** (Frage 34 entschieden: `landBias` −0,08, dann 42 % Wasser und 294 km² Land; Schnappschuss neu), dann **Parkplatz und Auto** (am wenigsten Arbeit, zeigt am meisten), dann **Ballonfeld und Ballon** – **vor dem Ballon muss der Wind gebaut werden** ([13.11](#luftspiel) Punkt 1: heute steht die Luft still, ein Ballon triebe nirgendwohin) –, dann **Hafen und Boot**, dann das **Frühflugzeug**. Dazu eine Fahrzeugliste und ein Zeitraffer für Wege (Frage 33). Das ist die Outer-Wilds-Arbeit: derselbe Planet, aber groß, langsam und messbar – und die erste Messkette wird damit ohne Raumschiff möglich.
   6. **Stufe 7, Module – und damit der Weg zum Schiffbau und zu den Raketen** (entschieden 8. Dezember 2026, [Abschnitt 5](#schiff), [1b](#ist)): erst Module am Falken (Tanks, Triebwerke, Sitze, Instrumente), dann der Hangar, in dem der Spieler seine Schiffe selbst baut, wie in KSP, aber mit der ehrlichen Physik dieser Welt. Kein Kolonisieren. Raketen und Raketensessel erst hier (Frage 32).
   7. **Der Anfang: Hüpfer und Notizbuch** (gedacht 8. Dezember 2026, **zurückgestellt**, kommt nach 5 und 6): Der starke Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erprobt; die Kapsel mit Feuerwerk ist der letzte Schritt der langsamen Zeit, nicht ihr erster ([13.9](#anfang), [Abschnitt 5](#huepfer), Frage 28).
   - **Nebenbei, nur wenn nötig:** Ferne Fahrzeuge nur auf der Bahn rechnen (C, noch offen), erst wenn die Messung oder das Spiel es zeigt.
   - **Schilde, mehrere und verschieden alt** (Wunsch 10. Dezember 2026, [13.33](#vulkane)): heute ist es eine Kappe je Planet; später mehrere, mit einem sichtbaren Rand, wo die junge Lava über die alte Kruste läuft.
   - **Vor dem Weltblatt** sind die Fragen 23 bis 25 beantwortet (8. Dezember 2026, [13.8](#schwerluft)); offen bleiben 3, 4 und 10 (Sterne, Dichten) sowie 16 (Refraktion, erst mit E) und 28 (Werte und Name des Hüpfers); Frage 7 ist mit [13.23](#stand) beantwortet.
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
     - ✅ **Schall in schwerer Luft** (gebaut in 0.6.47): Neues Modul `src/physics/sound.ts` – die Luft ist das schwere Gas (~220 u), also ist der Schall langsam: c = √(γ·k·T/m) gibt am Boden **120 m/s** (γ = 1,33; seit 0.6.54.1: **116 m/s** mit γ = 1,23, weil die Luft 15 % O₂ führt), nach oben mit der Abkühlung (62 K/km, unten Deckel bei 80 K) weniger, ohne Luft 0. Damit rechnet das Spiel: **Mach 1 bei 120 m/s**, der Falke ist über dem Boden fast überall **überschall** (240 m/s = Mach 2). Drei Folgen sind gebaut: (1) **Widerstandsanstieg** um Mach 1 in `aero.ts` (`machDrag`: bis 0,85 unverändert, 1,6 bei Mach 1, 1,25 ab Mach 2); (2) **Knall** beim Durchbrechen (`sound.boom`, ein Riss und ein dumpfer Schlag) – der eigene sofort, der eines **anderen** Schiffes erst nach der **Laufzeit** (Entfernung ÷ Schallgeschwindigkeit, 1 km also gut 8 s); (3) **Stoßkegel** am Falken (`falke-model.ts`: Kegel vom Bug nach hinten, halber Winkel asin 1/M, breiter kurz über Mach 1). Dazu zeigt das HUD **„Mach 2,0“** neben dem Tempo. Tests: `src/physics/sound.test.ts` (120 m/s am Boden, kälter oben, nichts ohne Luft, größenunabhängig) und ein Mach-Test in `aero.test.ts`.
      - ✅ **Wind und Geräusche anderer Flugkörper** (gebaut in 0.6.48, Wunsch des Spielers; Frage 36): Neu `src/physics/wind.ts` – jeder luftige Körper bläst ein glattes, waagerechtes Feld (Richtung aus einem Rauschen, Stärke `wind` m/s am Boden: Grünhafen 8, Glutstein 12, Dünenkamm 6, Dämmer 14), **stärker mit der Höhe** (55 → 130 %), mit langsamen Böen, ohne Luft oder über `top` null. Das Schiff führt jetzt `airVel` (Geschwindigkeit durch die Luft): Auftrieb, Widerstand, Mach und der Windklang rechnen damit statt mit dem Tempo über Grund; das HUD zeigt „Wind x m/s“. **War ein Fehler:** Von anderen Flugkörpern war nur der Knall zu hören. Neu `src/audio/remote.ts` (Abstand, Dämpfung, Laufzeit: 1 km ≈ 0,2 Lautstärke und 8 s später, nichts ohne Luft, nichts über 4 km) und vier Stimmen in `sound.ts` für Motoren und Düsen fremder Schiffe und Jetpacks, links/rechts gepannt; Knall, Aufprall und Explosion anderer laufen über dieselbe Formel statt im 2-km-Umkreis ohne Laufzeit. **Dämmer** ist entschieden **Staub** (13.10 bleibt, `drag` 0,15 bleibt). Tests: `wind.test.ts` (5), `remote.test.ts` (4). **Messung** `messungen/0.6.48.json`: unter Last gelaufen; die vorige Version 0.6.47 wurde gleich danach im Worktree gemessen (Tiefflug 19,5 ms gegen 14,7 ms), 0.6.48 ist also nicht langsamer – die Zahlen stehen mit `hinweis` und `ausgelassen_beim_vergleich` in der Datei.
      - ✅ **Atmosphären richtiggestellt und der Rand dicker** (gebaut in 0.6.49, Fragen 38 und 40): Glutstein und Dünenkamm hatten im Spiel mehr Luft als Grünhafen bzw. halb so viel – physikalisch falsch. Neu: **Glutstein** Skalenhöhe 300 → **1 750** (bei Kopernikus 4 274 m, heiß), `top` 1 400 → **2 200** (mehr geht nicht: die Prüfung verbietet Luft über den Einflussbereich, und Glutsteins SOI liegt bei 8 198 m – die Exosphäre wird bei 2 R abgeschnitten, was bei ihrem Winstdruck nichts kostet), `drag` 0,08 → **0,008**, Wind 6; **Dünenkamm** 350 → **765** (1 868 m), `top` 1 600 → 3 500, `drag` 0,03 → **0,012**, Wind 10; **Grünhafen** `scale` 1,13 → **1,30** (dickerer sichtbarer Saum, 13.12 Punkt 7). Das **Weltblatt** (`sheet.test.ts`) prüft jetzt je Körper λ und Luftfaktor: Grünhafen 5,8 / 1,00 (Abriss 56 m/s), Dünenkamm 2,6 / 0,20 (125 m/s), Glutstein 0,6 / 0,13 (153 m/s), Dämmer Staub 2,50. **Nur Grünhafen hat also Luft zum Fliegen**; Landen auf den anderen ist Raketenarbeit. Schnappschuss neu (nur Atmosphären).
      - ✅ **Windbänder und Wolkendecke** (gebaut in 0.6.50, Fragen 37, 39 und 44): Der Wind bläst jetzt in **zonalen Bändern** – `src/physics/wind.ts` nimmt die Drehachse (das Rotationsvektor `p.spin.w`, damit ein rückwärts drehender Planet rückwärts weht), bildet die Richtung der Oberfläche (Achse × oben) und legt etwa **zwei Jets je Halbkugel** darüber (cos 2·2,1·Breite, mit Rauschen verschoben), dazu 14 % Meridionaldrift, Böen ±30 % und mit der Höhe 55 → 130 %. Test: zonal (> 75 % entlang der Bänder), Vorzeichenwechsel mit der Breite (≥ 2), glatt, begrenzt, stärker oben, Böen, deterministisch. **Wolkendecke:** neues Datenfeld `atmosphere.deck` (Grünhafen 500 bei Groß = 1 221 m, also mitten im Kondensationsband 1,1–1,6 km aus 13.13); `src/world/clouds.ts` erzeugt eine 512×256-Textur (Bänder + Turbulenz + Lücken, etwa halbe Bedeckung) und eine dünne Hülle (`MeshLambertMaterial`, beidseitig, **Cutout** mit `alphaTest` statt Blending – billiger und die Lücken zeigen den Boden; etwas Eigenlicht, damit die Unterseite nicht schwarz ist), die mit der Sonne beleuchtet wird und mit dem Wind zieht (Texturversatz). Beim ersten Ansehen war die Decke viel zu dicht (Schneekugel) und die Unterseite schwarz; jetzt gut ein Drittel Bedeckung und grau-blaue Unterseiten, geprüft mit `scripts/werkstatt.mjs` (Blicke „weit weg“, „Umlaufbahn“, „hoch“, „Tiefflug“).
      - ✅ **Wolken: Schatten, zwei Schichten, Bänder** (0.6.53, nach den Notizen des Spielers: „nicht vom Schatten betroffen“, „etwas dünn“, „nicht in den Windbändern“): Die Decke besteht jetzt aus **zwei Hüllen** – einer dichten Hauptdecke (1 221 m), die **Schatten auf den Boden wirft** (`castShadow`, Cutout mit `alphaTest`, funktioniert im Spiel; die Werkstatt hat keine Schattenkarte, dort sieht man sie nicht), und einem dünnen Schleier bei 1,65 km, der etwas langsamer zieht (Parallaxe, „Dicke“). Das Eigenlicht ist gesenkt (0x2f3a4a, 0,5), damit die Sonne die Oberseiten modelliert und die Unterseite trotzdem Wolke bleibt statt schwarzem Loch. **Die Bänder sind jetzt an dieselben Jets gekoppelt wie der Wind** (`BANDS` aus `wind.ts` geteilt): `d = 0,5 + 0,36·cos(2·BANDS·Breite + Rauschen) + 0,2·Turbulenz`, also **abwechselnd bewölkte und klare Gürtel** statt einer einzigen Kappe. Test: Bedeckung 30–80 % für die Decke, der Schleier deutlich weniger, Bänder (Vorzeichenwechsel der Zeilenmittel), deterministisch.
      - ✅ **Windanzeige: der Bezugssystem-Fehler** (gebaut in 0.6.58, nach dem Screenshot des Spielers): Die Statuszeile zeigte „Wind 22 m/s" im Stand (das ist die Bewegung des Bodens) und „118 m/s" im Flug. Ursache: `airVel` (Geschwindigkeit durch die Luft) wurde nur im *Körper*-System gesetzt – `intoBody`/`outOfBody` drehen Position, Geschwindigkeit, Lage und Drall, aber `airVel` ist kein Teil des starren Zustands und blieb im gedrehten System, während die HUD-Geschwindigkeit im festen System steht. Dazu kam, dass ein *schlafendes* Schiff (geparkt) den Schritt vor der Zuweisung verließ, sodass `airVel` auf 0 stehen blieb. Beides behoben: Die Zuweisung steht jetzt vor dem Schlaf-Rücksprung, und nach `leave()` wird `airVel` im festen System neu gesetzt. Test in `standard.test.ts` (geparkt und im Flug: |v − airVel| = |Wind|, unter 15 m/s).
      - ✅ **Wolkenschicht bei 305 m und der Druck über Seehöhe** (gebaut in 0.6.56, Wunsch des Spielers): Die Wasserwolken aus 13.12 Punkt 9 sind jetzt im Spiel – `deckLow` 125 bei Groß (305 m bei Kopernikus), eigener Modus `water` in `clouds.ts` (feiner, weißer, schwächere Bänder, kein eigener Schatten), Test für Abdeckung, Feinheit und Determinismus. Dazu ein Fehler gefunden und behoben: Der Druck im HUD nahm die Höhe über Grund statt über Seehöhe (0,30 statt 0,27 bar auf dem Landeplatz).
      - ✅ **HUD: Temperatur und Druck, Wind als Jet** (gebaut in 0.6.55, Fragen des Spielers): Das Windprofil steigt nicht mehr monoton, sondern ist ein **Jet** (55 % am Boden, 130 % bei 2,9 km, 85 % oben, `heightFactor` mit Test). Die Statuszeile unten links zeigt neben dem Wind die **Lufttemperatur** (12 °C), das Kästchen oben rechts unter der Höhe den **Druck** (0.30 bar, auf Dünenkamm 3 mbar, auf Glutstein 1.0 Pa). Der Druck kommt aus `p0` in den Daten (neu) über `airPressure` (`gravity.ts`), mit eigenem Test; das Flugmodell bleibt bei `drag` und Luftfaktor.
      - ✅ **Temperatur je Körper und die Deckelung der Luftatmung** (gebaut in 0.6.51, Abschnitt 13.12 und 13.11 Punkt 3): Jede Atmosphäre trägt `ground` (K): Grünhafen 288, Glutstein 800, Dünenkamm 300, Dämmer 90 (seit 0.6.54: Glutstein 500, Dünenkamm 200); die Luft kühlt mit der **eigenen Adiabate** g/c_p ab (65 / 47 / 40 K/km), und der Schall folgt der Temperatur: heute **116 / 153 / 97 / 65 m/s**. Das Weltblatt prüft je Körper H = kT/(mg) (innerhalb 6 %) und zeigt Temperatur, Schall und Skalenhöhe an. Die **Luftatmung bleibt bei 1 gedeckelt** – nicht als Grenze, sondern als Physik: dichtere Luft gibt Masse und Schub, nicht besseren Impuls; Isp gehört zum Triebwerk (Test in `fuel.test.ts`). Test: `clouds.test.ts` (Bedeckung, Bänder, deterministisch). Kiesel bleibt bei 29,3 km (Frage 44: er fällt in 1–10 Mio Jahren).
   - **E. Welt** (entschieden 8. Dezember 2026, Frage 26: vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht; Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion nach dem Umzug, sonst doppelte Arbeit)
     - **Weltenbau** als eigener Abschnitt: [13](#weltenbau) (gemacht).
     - ✅ **Namensgeber-Modus** (Einstellung, gebaut in 0.6.46; Frage 15 damit entschieden): Solange er an ist, tragen nur die **Sonne, der Heimatplanet, seine Monde und die Planeten** einen Namen; alle anderen Körper – die Monde anderer Planeten, die Brocken des Gürtels, der Komet – zeigen ein graues Fragezeichen und ihr Symbol ist das Fragezeichen. **Kommt man in ihren Einflussbereich** (Besuch; geprüft viermal je Sekunde), wird der Körper bekannt: in der Kartenliste erscheint neben ihm ein Knopf **„Name“**, der ein Feld öffnet; Enter speichert, Esc bricht ab. Der Name bleibt im Browser (`oliversum.names.v1`, zusammen mit dem, was man gesehen hat) und steht danach überall: Karte, HUD, Ziel, Meldungen. Ausgeschaltet zeigen alle Körper wieder ihre eigenen Namen; die Daten behalten sie immer (`systems/naming.ts`). Test in `src/systems/naming.test.ts`; im Spiel geprüft: mit dem Modus an zeigen Sonne, Heimat, Planeten und Ringfels ihre Namen, Komet und Gürtelbrocken ein „?“, beim gesehenen Brocken „Name“ → „Kartoffel“ gespeichert und in der Liste.
     - **Planetenschein:** Die Tagseite eines nahen Körpers beleuchtet die Nachtseite des anderen (Grünhafen über Kiesel, Ringfels über Dämmer und seinen Ringmonden). Günstig: ein zusätzliches Licht aus Richtung des Nachbarn, Stärke nach Albedo, Größe am Himmel und Phase.
     - **Astronomische Refraktion:** Nahe am Horizont hebt die Luft Sonne und Sterne an und plattet die Sonne ab. Ehrlich gerechnet ist das bei uns fast nicht zu sehen: Die Ablenkung am Horizont wächst etwa mit √(2πR/H) (R Radius, H Skalenhöhe). Bei der Erde ist der Faktor 69, bei Grünhafen (Kopernikus, H = 1,1 km) nur 6, also wären es bei erdähnlicher Luft etwa 0,05° statt 0,57°. Sichtbar wird sie nur bei sehr dichter Luft (Dämmer?) oder als bewusste Übertreibung. Offene Frage 16.
     - ~~Atmosphäre, die mit der Skalenhöhe exponentiell dünner wird~~: ist schon so (Dichte = e^(−Höhe/Skalenhöhe), `airDensity`): Jeder gleiche Schritt nach oben teilt die Dichte durch denselben Faktor, auf Grünhafen bei Kopernikus alle 1,1 km durch e (alle 760 m halbiert). Darüber eine harte Grenze bei `top`, wo nur noch 0,3 % übrig sind. Geklärt am 8. Dezember 2026 (Frage 17).
     - **Wolken:** zuerst als Schicht (Textur auf einer Kugel über dem Boden, mit Schatten), Wolken mit Volumen sind teuer ([Grenzen](#grenzen)).
     - **Mehr Bodenfeatures, Kollision mit Bäumen und Steinen** (für Schiff und Astronaut; in „Mein Planet“ sind Bäume fest). Braucht ein Raster der Bäume und Steine nahe am Spieler.
     - **Äußere Planeten** hinter Ringfels, mit einem Gasplaneten (entschieden: später als eigener Körper). Flüge dorthin dauern bei Kopernikus viele Stunden: der Zeitraffer muss dafür gut sein. Frage 7.
     - **Biologie von Grünhafen und Exobiologie:** im Weltenbau ([13.4](#leben)), zuerst Überlegungen, keine Entscheidung.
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
- **Nach jedem Update dieses Dokuments gegenlesen** (Wunsch des Spielers, 8. Dezember 2026, gilt ab 0.6.47): Passen Entscheidungen, Tabellen, Fragen und Wunschlisten noch zum gebauten Stand? Widersprüche werden aufgehoben, veraltete Zusätze gestrichen, erledigte Punkte abgehakt, und der Stand oben wird fortgeschrieben. Und **nach jeder Änderung einer Größe werden alle abhängigen Zahlen neu gerechnet**, nicht nur die, die man gerade im Kopf hat (Regel seit der Prüfung [13.30](#pruefung): Sonne ×100 ließ 13.20 stehen, Ringfels ×1,26 ließ die Masse stehen, die neue Kiesel-Bahn ließ die Drift stehen). Was dabei auffiel, wird an der Stelle vermerkt (in 0.6.47: „Ziel per Klick" trug noch die längst entschiedene „offene Frage 14", und der Name „Kopernikus" galt noch als „nicht ganz fest", obwohl er seit 0.6.18 der Standard ist; am 8. Dezember 2026 beim Erweitern um [1b](#ist) und [13.9](#anfang): „Vor dem Weltblatt entscheidet der Spieler die Fragen 23 bis 25“ war überholt, sie sind seit [13.8](#schwerluft) beantwortet, und in Abschnitt 10, C stand noch „zuerst nur der Falke“; in der zweiten Runde desselben Tages: die „900 m“ der Berge-These lagen über dem höchsten Gipfel (620 m), jetzt 450 m, und „gebaut wird zuerst nur der Falke“ widersprach dem neuen Schiffbau).
- **„Deployed und live"** wird nur gesagt, wenn es am Server geprüft ist: Live-Datei, Version, Commit und HTTP-Status (Wunsch des Spielers, 8. Dezember 2026).

<a id="fragen"></a>
## 12. Offene Fragen

| # | Frage | Stand |
|---|---|---|
| 1 | Was wächst am meisten: Können, Schiff oder Wissen? | Vorschlag: Können führt, das Schiff wächst mit, Wissen als Lockruf. Seit 7. Dezember 2026 schalten Funde passende Module frei, also treibt Wissen das Schiff. Neuer Vorschlag: „Können bringt dich hin, Wissen schaltet frei, das Schiff wächst mit.“ Noch nicht endgültig entschieden. **Stand 8. Dezember 2026:** Wissen schaltet keine Macht mehr frei, sondern **Instrumente** ([1b](#frontier), [stufen/erkundung.md](stufen/erkundung.md)); das Schiff wächst mit der **Geschichte der Raumfahrt** (Hüpfer → Falke, [13.9](#anfang)), nicht mit Punkten. Damit lautet die Fassung: „Können bringt dich hin, Wissen öffnet die Augen, das Schiff wächst mit der Zeit.“ **Seit demselben Tag:** Das Schiff wächst nicht von selbst – der Spieler **baut** es (Frage 31), also sind Können und Bauen dasselbe Thema von zwei Seiten. |
| 2 | Wie groß ist der Tank? | 1 900 m/s seit 8. Dezember 2026 (vorher 1 200 m/s), siehe Frage 11; ~450 m/s wäre „knapp ein Nachbarplanet“, ~750 m/s „hin und zurück“ |
| 3 | Was kostet die Reise zu anderen Sternen, damit die Entfernung zählt? | offen: kein Rückweg, nur das Mitgenommene, die Heimat verändert sich. Mit c = 300 km/s und Zeitdehnung (Abschnitt 13.1) bekommt „die Heimat verändert sich“ eine physikalische Grundlage. |
| 4 | Wie reist man zu anderen Sternen, langsamer als das Licht? | offen; erst wenn das Standard-System spielbar ist |
| 5 | Wie klein dürfen Monde und Asteroiden werden, und darf ihre Schwerkraft unter 5 m/s² fallen? | **ja** (7. Dezember 2026): Kiesel hat 0,7 m/s² (seit 0.6.17, vorher 0,4), der Jetpack bringt in die Umlaufbahn |
| 6 | Astronaut in der Ich-Perspektive oder von außen? | **beides**, X wechselt (7. Dezember 2026) |
| 7 | Wie groß werden die äußeren Planeten? | **beantwortet (9. Dezember 2026, [13.23](#stand)):** Ein Wasserstoffriese war ohnehin unmöglich, und der frühere Mini-Neptun (100 km, g 28) hätte 4,2·10¹⁸ kg – 83-mal die alte Sonne. Mit der ×100-Sonne erlaubt R7 **m ≤ 1,2·10¹⁶ kg** (m/M ≲ 2,4·10⁻³); der äußere Körper ist ein **Wasserplanet** (2× Grünhafen, 11,9 km, 50 % Wasser, 5,4 Hill-Radien bei 5,99 Mio km) mit flüssigem Ozean, wenn die Luft dick genug ist |
| 8 | Soll der Jetpack auf Grünhafen abheben (wie Outer Wilds) oder nur auf leichteren Körpern (wie KSP)? | vorerst KSP: 8 m/s² gegen 9,81 m/s² auf Grünhafen, der Heimatplanet gehört dem Schiff |
| 9 | Wo liegen Asteroidengürtel und Ringfels? | **entschieden (8. Dezember 2026):** Ringfels liegt außerhalb des Gürtels. Mit den Planeten wanderte der Gürtel später am selben Tag auf 183–193 km, Ringfels damit auf etwa 290 km. |
| 10 | Welche Gravitationskonstante und welche Dichten gelten in dieser Welt? | offen; kommt mit dem Weltblatt ([13.2](#sonne)). **Anker seit 0.6.20:** Grünhafen hat 9,81 m/s²; bei der Standardgröße Kopernikus (12,7 km breit) ist das mit Erddichte genau die 1000-fache Konstante. Bei „Groß“ (2 600 m) wäre Grünhafen mit 1000-facher Konstante etwa 13 500 kg/m³ dicht, mit Erddichte bräuchte es etwa die 2 450-fache. |
| 11 | Wie viel Treibstoff hat der Falke bei Kopernikus (damals „Test“)? | **entschieden (8. Dezember 2026):** 1 900 m/s (sparsamere Triebwerke statt mehr Treibstoff, Masse und Flugverhalten bleiben), dazu Landestationen mit Tank auf Dünenkamm und Frostkern. |
| 12 | In welche Richtung drehen sich die Planeten, und wo ist Norden? | **entschieden (8. Dezember 2026), gebaut in 0.6.21:** Norden liegt auf −y. Alle Bahnen laufen von +y aus gesehen im Uhrzeigersinn, von Norden aus also gegen ihn, und die Planeten drehen sich meist im selben Sinn wie ihre Bahn: der Boden zieht nach Osten, die Sonne geht im Osten auf, wie auf der Erde. **Grünhafen ist seit 0.6.23 die Ausnahme** (Wunsch des Spielers, „Anomalie!“): rückwärts, die Sonne geht im Westen auf. Norden ist bei einem drehenden Körper das Ende seiner Achse auf der Seite des Bahnpols, auch wenn er rückwärts dreht (wie bei der Venus); die Navball zeigt Kompass und Kurs danach. |
| 13 | Welcher Glanz soll abschaltbar sein? | **entschieden (8. Dezember 2026):** Glanzlichter auf Metall und Wasser, das Strahlen der Sonne, das Leuchten des Kometenschweifs |
| 14 | Bleibt die Liste der Körper oben links in der Karte (nur ohne die Ziel-Knöpfe), oder fällt sie ganz weg? | **entschieden 8. Dezember 2026:** sie bleibt und ist klappbar (Wunsch des Spielers, gebaut in 0.6.38): die ganze Liste, Flugkörper, Stationen, die Monde je Planet und der Gürtel |
| 15 | Welche Körper haben im Namensgeber-Modus von Anfang an Namen? | **entschieden (8. Dezember 2026, gebaut in 0.6.46):** die Sonne, der Heimatplanet, seine Monde und die Planeten (alles, was um die Sonne kreist, außer Brocken und Komet). Die Monde anderer Planeten, die Brocken, der Komet und alles Ferne sind Funde: Fragezeichen, bis man dort war |
| 16 | Refraktion ehrlich (kaum zu sehen) oder bewusst übertrieben? | offen, siehe Wunschliste E |
| 17 | Was ist mit der logarithmischen Atmosphäre gemeint? | **geklärt (8. Dezember 2026):** Gemeint war die exponentielle Abnahme, und die gibt es schon; der Spieler dachte, sie sei linear. Nichts zu tun |
| 18 | Mobil früh oder am Ende? | **früh (entschieden 8. Dezember 2026):** direkt nach den Fehlern; jede neue Bedienung geht ab jetzt auch mit Touch |
| 19 | Ist die Spielzeit die echte Zeit dieser Welt? | **entschieden (8. Dezember 2026):** ja, kein Zeitraffer für die Biologie; Folgen in [13.3](#zeit) und [13.4](#leben) |
| 20 | Warum hält Grünhafen seine Luft? | **entschieden 8. Dezember 2026: Weg 2**, langsamere Teilchen bei gleicher Temperatur, als schwerere Moleküle (etwa 220 u). Mit der Skalenhöhe des Spiels (1,1 km) hält die Luft etwa eine Million Jahre, und die steile Abkühlung erklärt den Schnee auf wenigen hundert Metern ([13.6](#luft)) |
| 21 | Weltraumcenter: Was passiert beim Start, wenn auf dem Platz noch ein Fahrzeug steht? | **entschieden 8. Dezember 2026, wie in KSP:** Es wird geborgen, seine Mannschaft geht zurück in die Basis (gebaut in 0.6.33, auch beim Notruf) |
| 22 | Beginnt ein neues Spiel im Weltraumcenter oder wie bisher direkt auf dem Landeplatz? | **entschieden 8. Dezember 2026: im Weltraumcenter** (gebaut in 0.6.34) |
| 23 | Sind in dieser Welt alle Atome schwerer (Kernteilchen etwa 8-mal, das Elektron gleich)? | **durch 13.8 überholt (8. Dezember 2026): nein**, nicht nötig. Das Hauptgas ist ein schweres Gas (220 u), Sauerstoff bleibt ein Spurengas im biologischen Kreislauf, die Atome bleiben normal ([13.8](#schwerluft)) |
| 24 | Wie groß sind die Lebewesen und die Astronauten, wenn alles 8-mal so schwer ist? | **erledigt mit Frage 23 (8. Dezember 2026): sie bleiben, wie sie sind** – ohne 8-fach schwere Atome gibt es keinen Grund für kleinere Lebewesen ([13.8](#schwerluft)) |
| 25 | Woher hat Grünhafen die Wärme für Vulkane, die die Luft nachliefern? | **beantwortet (8. Dezember 2026, neu gefasst 10. Dezember 2026):** vor allem aus den **Gezeiten der Sonne** – sie bremsen die Rückwärtsdrehung, die Wärmeflut der Luft treibt sie zurück (ein Gleichgewicht wie bei der Venus), und dabei werden ~1,2·10⁸ W = **~0,23 W/m²** frei, ein Vorrat, der nicht ausgeht. Radioaktivität (0,007 W/m² bei Krustengehalt, 10–30× → 0,07–0,2 W/m², Dosis 7–17 mSv/a) trägt mit, ist aber nicht mehr nötig; Kiesels Gezeiten tragen nur ~5 kW ([13.8](#schwerluft)) |
| 26 | Kommt die ganze Wunschliste E vor Stufe 7, oder nur ein Teil? | **entschieden 8. Dezember 2026 (Vorschlag übernommen):** vor Stufe 7 nur Namensgeber-Modus, Planetenschein und Wolken als Schicht. Kollision mit Bäumen und Steinen, äußere Planeten und Refraktion sind je eine größere Arbeit und kämen nach einem Umzug ([Browser oder Godot](#godot)) doppelt |
| 27 | Kommt der kleine Erkundungs-Test ([stufen/erkundung.md](stufen/erkundung.md)) vor E statt hinter die Module? | **entschieden 8. Dezember 2026 (Vorschlag übernommen): ja.** Die Seele des Spiels ist die Neugier ([1a](#seele)), aber bis heute zieht wenig den Spieler irgendwohin. Passt zum Namensgeber-Modus. Erstes Instrument ist das Notizbuch |
| 28 | Mit welchem Fahrzeug beginnt ein neues Spiel? | **Gedacht am 8. Dezember 2026** (nicht mit dem Falken, sondern Kapsel, Feuerwerk, Notizbuch), **am selben Tag zurückgestellt (Wunsch des Spielers):** Der Falke bleibt vorerst das Startfahrzeug, weil man mit ihm die anderen Körper gut erproben kann; die Kapsel kommt, wenn der Outer-Wilds-Teil gut ausgebaut ist ([13.9](#anfang)). Offen bleiben Name, Werte und ob es ein drittes Fahrzeug gibt |
| 29 | In welcher Sprache spricht das Spiel über seine Welt? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): von innen.** Die Leute kennen nur dieses Universum; kein Vergleich mit einem anderen, nie „Erde“, nie „bei uns“, kein Verwundern über die eigene Schwere. Funde sind die **ersten** dieser Welt und staunen über das Eigene („Es gibt sehr schwere Teilchen in unserer Luft“), Namen beschreiben, was man sieht (Schwerluft, Steinwärme, der hängende Mond). Maße bleiben m, s, kg, K. Stilregel in [13.9](#anfang) |
| 30 | Was ist der Spieler im Spiel: ein Programm wie in KSP oder eine Person wie in Outer Wilds? | **Vorschlag (8. Dezember 2026), Entscheidung offen:** eine **Person** – ein Astronaut des kleinen Programms, der das Notizbuch führt; das Weltraumcenter ist seine Werkstatt und das Büro des Programms, die Kollegen in der Basis sind seine Mannschaft. Wechseln zu einem anderen Schiff bleibt (gebaute Funktion), aber **das Notizbuch hängt an der Person, nicht am Schiff**. Warum: Die Seele ist persönlich, still, allein ([1a](#seele)); in [13.5](#gesellschaft) fliegen von Zehntausenden ein paar Dutzend, und von denen hält **einer** ein Notizbuch – das ist der Spieler. KSP-Modell (der Spieler ist das Programm, jede Rakete ist seine) macht Funde zu Verwaltungsakten. **Stand 8. Dezember 2026: Der Spieler nimmt den Vorschlag an** („wahrscheinlich hast du mit der Person recht“). Der Astronaut trägt **nicht** den Namen des Spielers, sondern einen **neutralen, etwas exotischen** Namen; Vorschläge (Entscheidung später): **Auren, Iven, Solin, Nemi, Oren, Tavi, Kiri, Arun, Ilan, Elu, Maro, Senn, Vale, Siv, Nuri, Rune, Alin, Tev, Ilo, Miren.** Er soll nicht wie die Kollegen klingen, die nach echten Raumfahrern benannt sind (Juri, Valentina, Sigmund, Sally, Alexander, Mae, Thomas, Swetlana, Neil, Samantha) |
| 31 | Wie weit geht der Schiffbau? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): Schiffe ja, Kolonien nein.** Der Spieler baut seine Schiffe selbst, wie in KSP, mit Masse, Schub, Treibstoff und Schwerpunkt ([Abschnitt 5](#schiff), [1b](#ist)). Keine Basen mit Produktionsketten, keine Wirtschaft. **Offen:** der Weg (erst Module am Falken, dann Hangar?), welche Teile (Rumpf, Sitze, Tanks, Triebwerke, Flügel, Fahrwerk, Instrumente), Stapel wie in KSP oder Stecksystem, und wie ein selbst gebautes Schiff in Spielstände, Weltraumcenter und Karte kommt |
| 32 | Was schaltet die Raketen frei, wenn der Anfang langsam ist? | **entschieden 8. Dezember 2026 (Wunsch des Spielers): Am Anfang gar keine Raketen und keine Raketensessel, das kommt ein bisschen später** ([1b](#ist), [Abschnitt 5](#schiff)). **Offen, wie:** (a) **Ort** – die Werkstatt kann Raketen bauen, sobald der Spieler den Platz und die Zutat gefunden hat (ein Lockruf, kein Kauf, kein Grind); (b) **Programm** – die Werkstatt wächst, wenn etwas geschafft ist (erster Ballonflug über die Schneegrenze, erster Gipfel, erste Messkette); (c) **Erkenntnis** – ein bestimmter Satz im Notizbuch (passt zu [13.9](#anfang), ist aber „Wissen schaltet Macht frei“, das sonst Frontier gehört). **Vorschlag:** (a) und (b) zusammen, ohne Punkte, ohne Geld; (c) nur, wo es erzählerisch sitzt |
| 33 | Wie wird die langsame Zeit nicht langweilig? | **entschieden 8. Dezember 2026: Auto, Boot, Ballon und Frühflugzeug gehören dazu, mit Parkplatz, Hafen und Ballonfeld am Weltraumcenter** ([1b](#ist), [Abschnitt 5](#schiff)). **Offen:** die Startwerte (Auto 15 m/s, Boot 6, Ballon 3 steigend, Frühflugzeug 35), ob es einen **Zeitraffer für Wege** gibt (heute nur im Stand und fürs Schiff; einmal um die größte Insel sind mit dem Boot gut zwei Stunden), ob die Insel **Wege und Anleger** bekommt, die man anfährt, und in welcher Reihenfolge gebaut wird (Vorschlag: Auto zuerst, Ballon zweitens) |
| 34 | Wie viel Wasserfläche hat Grünhafen? | **entschieden 8. Dezember 2026 (Vorschlag übernommen): 42 % Wasser**, `landBias` von 0,12 auf **−0,08** – „ein bisschen mehr Wasser“ für die Boote. Gemessen (Kopernikus, flächengewichtet, 200 000 Punkte): Land **294 km²**, größte Insel 181 km², dazu eine Nachbarinsel von 5 km², Meer −250 m, Gipfel 567 m (Schneegrenze 450 m bleibt darunter), Landeplatz 135 m und Startbahn trocken (mit `buildBody` geprüft). **Nicht als Artenverlust gezählt:** An Land sind es etwas weniger Arten, im Meer dafür deutlich mehr – Riffe und Schelfe tragen weit mehr, als ihre Fläche vermuten lässt ([13.4](#leben)). Folgen beim Bauen: Basis und Landeplatz rücken, Schnappschuss und Fernbilder neu, Spielstände mit gelandetem Schiff stehen anders. **Noch nicht gebaut** (eine Zeile in `src/systems/standard.ts` plus Schnappschuss) |
| 35 | Gibt es die Schwerluft nur auf Grünhafen, und was ist mit einer Luft ohne sie? | **entschieden 8. Dezember 2026 (gerechnet, [13.10](#schwerluftuniversum)):** Das Gas ist **die Luft dieses Universums** – überall dort, wo Gestein ausgast und der Körper sie halten kann (sie kommt aus dem Zerfall schwerer Kerne, wie Radon mit 222 u). Eine Luft **ohne** sie kann auf diesen kleinen Körpern nicht bestehen: Stickstoff wäre in Tagen fort, erst ein Körper von ~90 km Radius hielte auch gewöhnliche Luft (keiner im System, keiner in den Planetengrößen des Spiels). Was es gibt: **kurzfristige Hüllen** (Dämmers Geysire, Glutsteins Verlust) und Mischungen, die je Körper anders sind (Fraktionierung, Geologie). **Offen:** Namen und Spielwerte der Mischungen (Spektrometer je Körper) und ob `check.ts` die Warnung „Gas unter 150 u“ bekommt. **Nachgerechnet am selben Tag (Frage des Spielers):** Gewöhnliche Luft ist doch möglich, wenn **Größe, Dichte und Kälte zusammenkommen** – ein Eisenkern von 10 km Radius bei 90 K (λ 15,7) oder schon 26 km Erddichte bei 288 K (λ 12,2); solche Körper gibt es nur draußen, und man erkennt sie am fehlenden 222-u-Signal ([13.10](#schwerluftuniversum)) |
| 36 | Luft: was beim Durchsehen auffiel ([13.11](#luftspiel)) | **Stand 0.6.48:** (1) ✅ **Wind gebaut** – glattes Feld je Körper (8/12/6/14 m/s), stärker oben, Böen, wirkt auf Auftrieb, Widerstand und Mach, im HUD als „Wind x m/s“; (4) ✅ **Dämmers Hülle ist Staub** (entschieden 8. Dezember 2026), `drag` 0,15 bleibt. **Offen:** (2) **keine Temperatur je Körper** – Glutstein schallt wie Grünhafen, obwohl heiß; (3) **Luftatmung bei 1 gedeckelt** – Glutsteins 1,33 wirkt nur als Auftrieb/Widerstand |
| 37 | Bei welcher Temperatur kondensiert das Schwerluftgas – und damit: wie hoch liegt die Wolkendecke? | **entschieden 8. Dezember 2026 (Spieler): 200 K – gebaut in 0.6.50** als Wolkendecke im Band 1,1–1,6 km (`atmosphere.deck` = 500 bei Groß, Textur aus `world/clouds.ts`, zieht mit dem Wind). Vorschlag war → Wolkendecke in **1,3 km**, darunter die Troposphäre, darüber die strahlende Schicht ([13.12](#luftschichten)). Das ist die Tropopause dieses Planeten und zugleich die sichtbare Wolkenhöhe; eine zweite „Schneegrenze" für den ausgefrorenen Feststoff des Gases folgt daraus. Bei 150 K läge die Decke auf 2,2 km, bei 100 K auf 3,0 km |
| 38 | Wie dick wird der Luftsaum gezeichnet? | **geklärt 8. Dezember 2026:** Die Exosphäre bis 3,8 R ist **unsichtbar** (Vakuum); sichtbar ist der Dunst bis 1–4 km über dem Grund, also **1,15–1,4 R**. Das Spiel zeichnet 1,13 R – etwas knapp. **Entscheidung: 1,25–1,4 R**, gebaut in 0.6.49 als `scale` 1,30 (etwa 2 km Saum) |
| 39 | Bekommt der Wind Bänder statt Rauschen? | **entschieden 8. Dezember 2026 (Spieler): ja, Bänder – gebaut in 0.6.50** (zonale Jets, etwa zwei je Halbkugel, mit der Drehung, 14 % Meridionaldrift, Böen). Die Drehung ist schnell und die Troposphäre neutral, also gibt es **zonale Bänder** statt Stürmen ([13.12](#luftschichten)). Der Wind ist seit 0.6.50 ein Bandfeld; Bänder (Ost–West, rückwärts wegen der Anomalie, 8–15 m/s) wären physikalisch richtiger und für den Ballon schöner |
| 40 | Atmosphären-Daten der anderen Körper richtigstellen | **beschlossen 8. Dezember 2026 (Spieler): Glutstein und Dünenkamm haben fast keine Luft, viel weniger als im Spiel** ([13.13](#luftchemie)). Vorschlag zum Umbau: **Dünenkamm** Skalenhöhe 1 870 m, `drag` 0,03 → **0,012**, Hülle = Staub; **Glutstein** Skalenhöhe 4 280 m (heiß!), `drag` 0,08 → **0,008**, Hülle = Asche, weit und dünn. Folge: Landen dort ist Raketenarbeit, das Fliegen ist wie über einem fast luftlosen Körper. **Gebaut in 0.6.49** (Schnappschuss neu, Weltblatt-Befund: Glutstein λ 0,6 – Luftfaktor 0,13, Abriss 153 m/s; Dünenkamm λ 2,6 – 0,20, 125 m/s) |
| 41 | Gibt es stabile superschwere Kerne (Insel der Stabilität) in diesem Universum? | **entschieden 8. Dezember 2026 (Empfehlung, Spieler hat gefragt): nicht als Fundament.** Die Luft besteht aus **Molekülen** (13.13); die Kernphysik bleibt gewöhnlich. Als **späteren Fund** ist *ein* stabiles superschweres Nuklid in Spuren erlaubt – eine Wissenschaftskette, kein Weltmotor |
| 42 | Wie alt ist das System? | **Empfehlung 8. Dezember 2026: Milliarden Jahre** (4,6 Mrd, wie die Erde) – Wälder, gereiftes Ökosystem, Krater und die Luft im Gleichgewicht verlangen es. Die Gezeiten-Uhr datiert etwas anderes: **Kiesel wurde vor weniger als ~10⁵ Jahren eingefangen**, ist 3,8 km *innerhalb* des synchronen Radius, wandert ~4 cm/a nach innen und **wird in ~6·10⁴ Jahren an der Roche-Grenze (22,3 km) zum Ring** (bei k₂/Q 10⁻⁵; bei steiferer Kruste 10–100× später) ([13.14](#alter)). Alternative A (System 0,1–1 Mio Jahre) würde 13.4 zerstören |
| 43 | Welches Molekül ist die Luft, und was heißt das für die Häufigkeit? | **entschieden 8. Dezember 2026:** ein **Perfluorkohlenstoff-Gemisch** (C₃F₈ 188 u / C₄F₁₀ 238 u, im Mittel 222 u), aus Vulkanen, chemisch inert, IR-aktiv; Wolkendecke als Band bei 1,1–1,6 km. **Damit ist das Sonnensystem fluorreich** (nicht das Universum): die Wolke, aus der es entstand, war von einem AGB-/Wolf-Rayet-Stern angereichert. Folgen: Flussspat-Kruste, Fluorid-Ozean, halogenfeste Lebewesen ([13.13](#luftmolekuel)) | **Nachtrag 9. Dezember 2026 (Sauerstoff, Frage des Spielers):** Die Luft führt **15 % O₂** (4,5 kPa) – und damit die mittlere Masse bei 222 u bleibt, wird das Trägergas schwerer: **C₄F₁₀/C₅F₁₂ im Mittel ~256 u** (statt C₃F₈/C₄F₁₀). Skalenhöhe 1 099 m, Dichte 2,78 kg/m³ und mittlere Masse bleiben **unverändert** – die Spielwerte ändern sich nicht, nur die Zusammensetzung. Nebenbefund: γ sinkt von 1,33 auf ~1,23, der Schall also von 120 auf ~115 m/s (das Spiel rechnet mit seinem Modell weiter 120).
| 44 | Bleibt Kiesel innen (und fällt) oder zieht er nach außen (und bleibt)? | **entschieden 8. Dezember 2026 (Spieler): er bleibt innen** (damals 29,3 km, seit 0.6.59 28,1 km). 28,1 km liegt eindeutig *innen* (synchroner Radius 31,9 km), also fällt der Mond nach innen und ist in ~6·10⁴ Jahren (k₂/Q 10⁻⁵) an der Roche-Grenze ein Ring – das passt zur stillen, endlichen Stimmung und macht ihn zum Besucher mit Verfallsdatum. Die damals erwogene Alternative a = 34,5 km gibt es nicht: außerhalb des synchronen Radius würde er nach außen wandern, und 34,5 km sind 0,99 Hill-Radien – dort bliebe er nicht gebunden |
| 45 | Woher kommt Kiesel: Gürtel-Fragment oder Sternenvorbeiflug? | **Entschieden (Nachtrag 13.16): ein Einfang von einer Nachbarbahn** (ko-orbital, mit kleiner Relativgeschwindigkeit; Flucht dort 168 m/s – der Einfang ist leicht, nur die Kreisbahn ist das Glück); ein Gürtel-Fragment käme mit ~440 m/s und ließe sich kaum fangen, ein Sternvorbeiflug würde die Planetenbahnen umrühren ([13.16](#systemgeschichte)). **Offen:** welche Spuren das entscheiden (Isotope, Einschlagalter auf Kiesel) |
| 46 | Wie alt ist die Ejekta-Schicht des Anomalie-Einschlags, und war es der einzige? | **offen.** Die Rechnung gibt ~34 m Ejekta und ~4 m Schmelze ([13.16](#systemgeschichte)); messbar wäre die Schicht in der Geologie (13.15) und über Isotope. Ob es weitere große Einschläge gab (Krater, Ringe), gehört zur Geologie |
| 47 | Wie schnell erodiert Grünhafen, und wie alt ist die Oberfläche? | **offen** ([13.15](#geologie)). Die Haut über dem Magmaozean ist dünn und jung, die Inseln tragen aber Wälder; die 34-m-Ejekta-Schicht ist auf den Hochländern weg und in den Becken als Markerschicht erhalten. Zu klären: Erosionsrate (Regen, Wind, steile Hänge), Alter der Oberfläche, und ob die schwere Luft (0,3 bar ≈ 3 m Wasser ≈ 1,1 m Gestein) die Strahlung ausreichend abschirmt |
| 48 | Glutstein: 800 K (wie die Daten) oder 1 300 K (echte Lavaseen)? | **entschieden 8. Dezember 2026 (Idee des Spielers): weder A noch B, sondern C** – die Meere sind **Metallschmelzen** (Zinn 505, Wismut 545, Blei 600, Zink 693 K – bei 800 K flüssig), die Kruste ist schwimmende Silikatschlacke, die Exosphäre Metalldampf und Schwefel. Die 800 K bleiben, keine Datenänderung. **Seit 9. Dezember 2026 überholt (Frage 49):** Glutstein hat **500 K** und Schwefelseen; die Metallseen sind die Vergangenheit ([13.19](#langzeit)). **A (frühere Empfehlung)** ([13.17](#planetengeologie)). Bei 800 K ist Basalt an der Oberfläche fest – die „Lavaseen“ im Code (`liquid: lava`) wären erstarrte Schlacke. **A:** Oberfläche 1 300 K → echte Lava, dunkelrot glühend, Schall **255 m/s**, Skalenhöhe **6 955 m**, `top` muss mitwachsen; dafür wird die Landung dort **tödlich** (Hitzeschild/heat-Regel nötig). **B:** 800 K behalten, Meere als Schlacke zeichnen. A kostet eine Datenänderung (ground 800 → 1300, H, top, Schall, Weltblatt) und eine Spielregel, B nur eine Farbänderung |
| 49 | Passt die Oberflächentemperatur zu den Bahnen – und was wird aus Glutsteins Meeren? | **entschieden (9. Dezember 2026)**: Daten an die Bahnen gezogen – **Glutstein 500 K** (Skalenhöhe 2 677 m, Schall 153 m/s, λ 1,0), **Dünenkamm 200 K** (1 249 m, Schall 97 m/s, λ 3,9 – hält seine dünne Luft knapp), Ringfels 110 K (nur Prosa). Glutsteins Meere sind **flüssiger Schwefel** (388–718 K); **die Metallseen gab es früher** – sie erstarrten, als das Treibhaus ausleckte ([13.19](#langzeit)). Umsetzung 0.6.54 |
| 50 | Was treibt die Sonne – und wie alt ist das System wirklich? | **offen, Vorschlag in [13.20](#sonneantrieb) (9. Dezember 2026, Zahlen seit 0.6.59)**: 9,2·10³² J in 4,6 Mrd Jahren; Bildungswärme reicht 208 Jahre, metallischer Wasserstoff 1 207 Jahre, Radioaktivität bräuchte **9 Sonnenmassen Uran**; Fusion (6,4·10¹⁴ J/kg) bräuchte mit echtem c nur 0,29 Sonnenmassen, mit c = 300 km/s ~3·10⁵ – und scheitert so oder so an der Coulomb-Barriere, nicht an der schwachen Kraft. Vorschlag: Glutkörper als **erklärte Anomalie** – ein Körper von ~20 km unter einer leuchtenden Schale bis 24,4 km; Alter aus Gestein und Gürtel |
| 51 | Wie sieht der Glutkörper aus – heißer Kern in Corona oder 1 291 K als Ganzes? | **entschieden (9. Dezember 2026, Idee des Spielers)**: Der Körper ist **~20 km**, darüber eine **optisch dünne leuchtende Schale bis 24,4 km** (seit 0.6.59; vorher ~10 km und 10–12 km) – sie *ist* die Photosphäre (5 000 K, 2,4 % Emissionsgrad eines Schwarzkörpers). Damit stimmen die 24,4 km im Spiel mit der Physik überein, das Licht ist ein **Linienspektrum** des verdampften Gesteins, und der Körper darunter bleibt innen kalt ([13.20](#sonneantrieb)). Der 1 291-K-Zweig (Dämmerungswelt) entfällt |
| 52 | Ist metallischer Wasserstoff metastabil (ein Weltgesetz)? | **entschieden (9. Dezember 2026): ja.** Er bleibt metallisch, wenn der Druck fällt – ein **Weltgesetz** (real unbewiesen, Silvera 2016). Folgen: Ein Brauner Zwerg **speichert** 4,8·10⁷ J/kg, ein zerrissener gibt sie als **Blitz** frei; und metallischer Wasserstoff wird damit zu einem *Vorrat*, nicht nur zu einem Zustand (Raumfahrt?) ([13.21](#weltall)) |
| 53 | Wie weit ist das weitere Universum – und ist unser System typisch? | **entschieden (9. Dezember 2026, vorläufig und leicht änderbar)**: Der nächste Stern liegt bei **9,5·10¹¹ m** (≈ 2·10⁶ Sonne–Grünhafen-Strecken; Stand [13.29](#nachbarschaft)) = **37 Lichttage** bei c = 300 km/s; mit 250 m/s wäre er in **120 Jahren** zu erreichen. Ein Stern wie unsere Sonne erscheint dort mit +4,2 mag, nur etwa ein Dutzend Sterne sind heller als +6 – der Himmel zeigt **wenige, schwache Punkte**, „Weite und Stille" bleibt ([13.21](#weltall)) |
| 54 | **Woher** kommt die Energie der Sonne – wenn nicht aus ihr selbst? | **offen, das ist die eigentliche Anomalie** ([13.20](#sonneantrieb)): Mit c = 300 km/s ([13.1](#licht)) ist die Ruheenergie der Sonne 4,5·10²⁹ J – der Bedarf (9,2·10³² J) ist **rund 2 000-fach größer**. Vernichtung bräuchte rund 2 030 Sonnenmassen, Akkretion 36 000, Hawking 0,24 g (lebt ~10⁻⁹ s). **Kein lokaler Vorrat reicht, nicht einmal die ganze Sonne.** Damit ist die Sonne kein Brenner, sondern eine Öffnung – die Frage ist nicht „welcher Brennstoff", sondern „woher" |
| 55 | **c = 300 km/s oder 3·10⁸ m/s?** | **offen, Empfehlung echtes c** ([13.23](#stand)): Mit 300 km/s ist die Sonnenenergie kategorisch unmöglich (203 200 % der Masse), der Wind nur radioaktiv denkbar, α müsste skaliert werden; mit 3·10⁸ wird daraus ein Wirkungsgrad von 0,20 %, ein thermischer Wind und ein normales α |
| 56 | Was setzt die 0,20 % der Sonnenmasse um? | **bewusst offen** ([13.25](#modellgrenze)): Enge 1 (viele gleich gute Mechanismen), Reichweite 3 – nach der Regel der Enge wird hier *nicht* weiter gerechnet. Die **Zahl** (0,20 %) ist eng und steht. Zwei Kandidaten, die man *nennen* darf, ohne sie zu wählen: ein kleiner Akkretionsherd im Innern (Akkretion schafft 5,7 %) oder ein Tor. |
| 57 | Bleibt Kiesel bei 29,3 km? | **beantwortet:** der Hill-Radius bleibt bei der Skalierung gleich (34,8 km, weil a ×4,642 und (m/M)^⅓ ×0,215 sich aufheben); gebaut ist Kiesel seit 0.6.59 bei **28,1 km** (11,5 km bei Groß), also 0,806 r_H, Umlauf 24,8 min ([13.23](#stand)) |
| 58 | Wo steht der äußere Gesteinsplanet, und bekommt er einen Mond? | **beantwortet: 5,99 Mio km**, Δ 5,4 R_H, Periodenverhältnis 2,34 (die 2:1-Resonanz bei 5,40 Mio km bricht ein, geprüft). **Ringe** 3,6–6,2 R, **drei Monde** Perle / Muschel / Schaum ([13.23](#stand)) |

<a id="weltenbau"></a>
## 13. Weltenbau: Gesetze dieses Universums

Eigener Abschnitt seit 8. Dezember 2026 (Wunsch des Spielers): was in dieser Welt gilt, warum, und was daraus folgt. Spielregeln stehen weiter oben, hier steht die Welt. Neue Festlegungen kommen hierher, auch die, die nur Überlegung sind; jeweils mit Datum und ob entschieden.

**Was schon feststeht** (Kurzfassung, Einzelheiten in den Abschnitten):
- **Schwerkraft:** Bei der Standardgröße Kopernikus ist Grünhafen mit Erddichte eine Erde bei der 1000-fachen Gravitationskonstante (Frage 10). Alles ist klein und dicht, Monde und Ringmonde sind teils viel dichter als Eisen.
- **Licht:** c = 300 km/s ([13.1](#licht)).
- **Die Sonne** ist ein kompakter glühender Körper ohne Fusion, ihre Energiequelle ein Rätsel ([13.2](#sonne)).
- **Zeit:** Die Spielzeit ist die echte Zeit (entschieden 8. Dezember 2026, [13.3](#zeit)).
- **Luft:** Grünhafens Luft besteht aus schweren Molekülen (etwa 220 u), langsam bei gewöhnlicher Temperatur: Sie hält, kühlt steil mit der Höhe ab (Schnee auf wenigen hundert Metern), und der Schall ist mit etwa 116 m/s langsam (bis 0.6.54: 120; die Luft führt seitdem 15 % O₂, [13.13](#luftmolekuel)) (entschieden 8. Dezember 2026, Frage 20, [13.6](#luft)). **Sie ist die Luft des ganzen Universums**, nicht eine Eigenheit von Grünhafen, und ein Körper ohne sie kann keine Luft halten ([13.10](#schwerluftuniversum)). Das Hauptgas ist kein Atmosphären-Rest, sondern kommt aus dem Gestein ([13.8](#schwerluft)).
- **Drehsinn:** Die Bahnen laufen von Norden (−y) aus gesehen gegen den Uhrzeigersinn, die Planeten drehen sich meist mit. **Grünhafen ist eine Anomalie** und dreht sich rückwärts (Frage 12, [Drehung](#drehung)).
- **Ringfels und seine Monde:** Schäferhunde, ein Lückenmond, ein Dunstmond mit Methanseen wie Titan (0.6.24).
- **Weltblatt** (geplant): die Konstanten und Dichten an einer Stelle, mit einem Test, der Schwerkraft, Fluchtgeschwindigkeiten, Umlaufzeiten und Temperaturen nachrechnet.

<a id="licht"></a>
### 13.1 Lichtgeschwindigkeit und Schwarze Löcher

Entschieden am 7. Dezember 2026.

- Das Licht ist hier viel langsamer als in Wirklichkeit: **c = 300 km/s**, einstellbar (im System-Datenformat).
- **Im Standard-System spürt man das nicht.** Quer durchs System braucht das Licht etwa 20 s, der Falke schafft mit vollem Tank (1 900 m/s) 0,6 % von c. c wirkt erst bei Reisen zu anderen Sternen und an Schwarzen Löchern.
- **Was c bewirkt:**
  - **Zeitdehnung:** Nahe c vergeht an Bord weniger Zeit als daheim, die Heimat verändert sich während der Reise (offene Frage 3).
  - **Höchstgeschwindigkeit:** Nichts wird schneller als c.
  - **Verzögerung:** Signale und Bilder ferner Sterne kommen verspätet an.
  - **Lichtzeiten im System (9. Dezember 2026 nachgerechnet):** Sonne → Grünhafen **1,59 s**, Sonne → Gürtel 6,9–7,3 s, zum nächsten Stern ([13.29](#nachbarschaft), 9,5·10¹¹ m) **37 Tage**. Ein Sonnenuntergang ist damit 1,6 s später zu sehen, als er stattfindet – messbar, und ein schöner erster Forschungsauftrag.
- **Was c sonst noch bestimmt:** Der Lichtdruck am Boden ist 7,4·10⁻³ Pa (1 600× irdisch: 1,64-mal das Licht bei 1000-mal kleinerem c, immer noch nichts gegen 1 bar). Und die Feinstrukturkonstante α = e²/(4πε₀ħc) wäre mit c/1000 rund **7,3** statt 1/137 – dann gäbe es keine Atome. **Die elektrische Kopplung muss also mitziehen** (wie G um 1000×): c ist hier ein *kinematischer* Wert, kein neuer Freiheitsgrad. Was bleibt: Zeitdehnung, Höchstgeschwindigkeit, Verzögerung.
- **Größe Schwarzer Löcher:** Der Schwarzschild-Radius ist r = 2·GM/c². Bei unserer Sonne wären das 7,5 m. Ein Schwarzes Loch mit 1 km Radius bräuchte etwa die 134-fache Masse der Sonne.
- **Haken:**
  - Für Fahrt nahe c braucht es einen eigenen Sternenantrieb, etwa 160-mal mehr Δv als der Falke heute hat (1 900 m/s).
  - Nahe an einem Schwarzen Loch stimmen Kepler-Bahnen nicht mehr. Dort braucht es ein eigenes Schwerkraftmodell, etwa das Paczyński-Wiita-Potential, wie es Spiele oft nutzen.
  - Beides kommt mit den Sternreisen, nicht vorher.

<a id="sonne"></a>
### 13.2 Die Sonne ist kein gewöhnlicher Stern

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
- **Riffe und Schelfe** (8. Dezember 2026, Wunsch des Spielers): In den warmen Flachmeeren wachsen riffbauende Lebewesen wie die Korallen der Erde – sie brauchen Licht, Wärme und Kalk. Bei 20-Minuten-Tagen und 62 K je km ist das Flachwasser fast überall warm, Riffe dürfen also breit sein. Sie sind **vom Ballon und aus der Luft zu sehen** (türkisfarbene Untiefen, weiße Brandung) und damit ein Lockruf ohne Instrument. Ein Unterschied zur Erde: Die Flut hebt das Wasser um 25,6 m, alle 10 Minuten (die Sonne, [13.8](#schwerluft)); bei Ebbe fällt ein breiter Wattgürtel aus nacktem Fels trocken ([13.31](#see)) – das Leben am Wasser spielt sich **unter** der Niedrigwasserlinie ab.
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
  - **Pflanzenhaft oder pilzartig:** lebt vom Licht der rätselhaften Sonne; passt zu ihrem Rätsel ([13.2](#sonne)), wirkt aber fremd.
  - **Entschieden:** Es passt in den heutigen Körperbau (zwei Beine, zwei Arme, aufrecht, Größe des Anzugs); der Anzug wird nicht umgebaut. Der kurze Tag passt zu Wesen mit kurzem Schlaf in vielen Stücken.
- **Exobiologie:** Leben auf anderen Körpern und im All als Lockruf zum Erkunden ([1a](#seele), [stufen/erkundung.md](stufen/erkundung.md)). Plätze, die sich anbieten: Dämmers Methanseen (Leben in flüssigem Methan, wie es für Titan diskutiert wird), die warmen Ränder der Lavaseen auf Glutstein, unter dem Eis von Frostkern bei den Geysiren, im Staub der Ringe. Funde könnten Module freischalten (Frage 1).
- **Die Luft dürfte nicht halten** (gefunden am 8. Dezember 2026, Frage 20): nachgerechnet in [13.6](#luft), entschieden für Weg 2, schwerere Moleküle. Die frühere Zahl hier („dreißigmal langsamere Moleküle, Schall gut 10 m/s“) war falsch.

<a id="lebenbedingungen"></a>
**Teil 1: Die Bedingungen (9. Dezember 2026).** Bevor von Arten und Nahrungsnetzen die Rede sein kann, muss klar sein, was hier überhaupt *möglich* ist. Die Zahlen stehen schon im Plan (13.6, 13.8, 13.11, 13.12, 13.14, 13.20); hier werden sie zum Lebensraum.

| Bedingung | Zahl | Was sie erzwingt |
|---|---|---|
| **Licht** | 2 229 W/m² (1,64× Erde), aber **Linienspektrum** eines 5 000 K heißen Plasma (13.20) | Photosynthese ist *reichlich* möglich – aber nur auf den Linien, die da sind. Die Pigmente dieser Welt sind nicht Chlorophyll: Sie sind auf Fe-, Si- und O-Linien **gepolt**. Die Farben der Pflanzen sind darum andere, und ein irdisches Blatt wäre hier fast blind |
| **Tag** | 19,9 min Sonne zu Sonne (13.3) | Kein Tagesrhythmus, wie wir ihn kennen: Ein „Tag“ ist kürzer als ein Mittagessen. Organismen brauchen **Minutentakte**; Schlaf ist ein Nicken, kein Drittel des Lebens. Die Nacht kühlt den Boden um 5–8 K (Weltblatt) – genug, um Leben zu zwingen, nachtaktiv *oder* nachtgefroren zu sein |
| **Luftdruck** | 0,3 bar (13.12) | **Wasser siedet bei 69 °C.** Mehr geht an der Oberfläche nicht – Leben über 69 °C gibt es nur unter Wasser (in 100 m Tiefe bei 10 bar: ~180 °C), also **nur an Hydrothermalquellen**. Die Quellen sind damit nicht nur ein Lebensraum, sondern das *einzige* Heißwasser-Labor der Welt |
| **Luft selbst** | 2,78 kg/m³, ~222 u, Perfluorkohlenstoff (13.13) | Sie ist **chemisch träge** (C–F ist die stärkste Bindung der organischen Chemie) und enthält **keinen Sauerstoff und keinen Stickstoff**. Daraus folgt fast alles Weitere |
| **Sauerstoff** | ein **Fluss**, kein Vorrat: **15 % der Luft = 4,5 kPa**; λ = 0,83 (288 K) bzw. 1,75 (137 K), **τ ≈ 10³–10⁴ a** bei der kalten Oberschicht | Atmung geht (4,5 kPa ≈ irdische Luft auf gut 11 km). **Feuer gibt es nicht** – nicht wegen des Sauerstoffs, sondern wegen des Drucks: eine Flamme braucht ~16 kPa O₂, bei 0,3 bar wären das über 50 %. Und weil O₂ so schnell entweicht, ist der Luftsauerstoff **nur wenige tausend Jahre alt**: Wer ihn misst, misst die laufende Photosynthese – den Atem der Lebenden, nicht einen Vorrat |
| **Stickstoff** | fehlt (kein N₂) | Stickstoff ist **Gestein**: Nitrate und Ammonium aus der Verwitterung, knapp und teuer. Leben ist hier **N-limitiert** – jeder Eiweißkörper ist ein Bergbauprodukt |
| **Fluor** | überall häufig (13.13) | Leben baut **C–F-Bindungen** ein, wie die Erde C–H: fluorierte Membranen, fluorierte Wachse als Hautschutz, vielleicht fluorsubstituierte Botenstoffe. Ein irdischer Organismus wäre hier *nicht* giftig für die Welt – die Welt ist giftig für ihn (Fluorid) |

**Die drei großen Folgerungen.**

1. **An Land gibt es Atmer – aber keine Warmblüter.** 4,5 kPa O₂ ist ein **Fünftel** des irdischen Sauerstoffs (wie in gut 11 km Höhe). Das reicht für Wechselwarme, nicht für Tiere mit heißem Motor: **Warmblüter brauchen je Kilogramm etwa zehnmal so viel Sauerstoff.** Große, langsame Wechselwarme sind dagegen möglich (Teil 2, Punkt 4 – die Sauropoden lebten bei 71 % des heutigen Sauerstoffs). Und mehr Sauerstoff geht nicht: Ein höherer O₂-Anteil verlangt ein schwereres Trägergas, und das würde bei 288 K ausregnen (C₅F₁₂ siedet bei 302 K). **Der Deckel schließt den Stoffwechsel, nicht die Größe.** Und weil O₂ ein *Fluss* ist (τ nur 10³–10⁴ a), ist sein Niveau ein *Gleichgewicht der Biosphäre*: Diese Welt liefert ihren Sauerstoff ständig nach und verliert ihn an den Weltraum.
2. **Die Riffe sind der Höhepunkt.** In flachen, warmen, hellen Meeren gibt es Licht *und* Sauerstoff *und* Kalk – das ist der Ort, an dem diese Welt große, schnelle, vielfältige Lebewesen hervorbringen kann (bisherige Entscheidungen zu Riffen und Inseln gelten weiter).
3. **Die Biosphäre leckt.** Ihr Sauerstoff entweicht in den Weltraum; ihre Stickstoffquellen sind Steine. Beides hinterlässt Spuren im Gestein (Oxidationshorizonte aus Milliarden Jahren) und im Verhalten der Luft ([13.14](#alter)) – *messbar*, und damit ein Forschungsauftrag, kein Hintergrundwissen.



**Forschungsidee: der Atem der Lebenden (9. Dezember 2026).** Weil τ(O₂) nur 10³–10⁴ Jahre ist, ist der Luftsauerstoff **kein Vorrat, sondern ein Durchfluss**: Er kommt aus der Photosynthese und geht an den Weltraum. Damit wird eine einfache Messung zu einem der stärksten Sätze dieser Welt: **Wer den Sauerstoffgehalt misst, misst die Biosphäre im Augenblick.**
- **Was man sieht:** Ein O₂-Anteil von 4,5 kPa heißt „die Photosynthese läuft gerade". Fällt er, ist die Produktion eingebrochen (Jahreszeit? Krise?); steigt er, blüht die Welt.
- **Was man daraus schließen kann, ohne je ein Lebewesen gesehen zu haben:** Die *Menge* O₂ (Gleichgewicht C = Produktion × τ) und das Isotopenverhältnis (¹⁶O/¹⁸O, wie auf der Erde) verraten, *dass* photosynthetisches Leben arbeitet – aus dem Orbit, aus der Luft, ohne Landung.
- **Was es für den Spieler bedeutet:** Das ist der erste echte *Satz* der Weltforschung: „Hier ist Leben" – messbar mit einem Röhrchen und einem Funken Geduld. Es passt zur Erkundungsstufe ([stufen/erkundung.md](stufen/erkundung.md)) und braucht keine neue Technik, nur ein Messgerät.
- **Und die Schattenseite:** Weil der Sauerstoff so jung ist, ist er *empfindlich*. Ein paar Prozent weniger Produktion, und die Luft verliert ihren Sauerstoff in Jahrtausenden – die Biosphäre dieser Welt ist **kein Zustand, sondern eine Leistung**.
**Die kalte Oberschicht bremst das Entweichen – beim schweren Gas viel stärker als beim leichten.** λ = GM·m/(R·k·T) steckt exponentiell im Jeans-Fluss. Kühlt die Exosphäre von 288 K auf 137 K ab, steigt λ für das schwere 222-u-Gas von 5,8 auf 12,1, für O₂ von 0,83 auf 1,75. Der Verlust fällt dann beim schweren Gas auf **etwa 1/200 bis 1/600**, beim Sauerstoff nur auf **etwa 1/2,4** – der schwere Anteil profitiert überproportional, weil sein λ schon groß ist. Dazu kommt die **Kältefalle**: Was ausfriert (Wasser am Schneehorizont bei ~400 m, [13.12](#luftschichten)), erreicht die Exosphäre nie. Antwort auf die Frage des Spielers (9. Dezember 2026): **Ja, eine kühle Oberschicht verlangsamt die Verluste stark – und sie verschiebt das Gleichgewicht zuungunsten der leichten Gase**, weshalb die Luft mit der Zeit schwerer wird, nicht leichter.

**Die drei offenen Punkte aus Teil 1 sind in Teil 2 beantwortet** (9. Dezember 2026): die Größenobergrenze folgt aus dem Sauerstoff, die Stickstoffquelle ist Gestein, und die Farben folgen aus den Linien der Sonne.


<a id="lebenoekologie"></a>
**Teil 2: Der Kreislauf, die Zonen und die Netze (9. Dezember 2026).** Teil 1 hat gesagt, was möglich ist; hier wird daraus ein Ökosystem. Der rote Faden: **Diese Biosphäre ist kein Bestand, sondern ein Fluss** – und weil alle ihre Flüsse schnell sind, kann man ihnen beim Fließen zusehen.

**1. Die drei Flüsse.**

| Stoff | Was in der Luft steht | Umsatzzeit | Wer liefert, wer nimmt |
|---|---|---|---|
| **Sauerstoff** | 4,5 kPa (459 kg/m² Luftsäule) | **10³–10⁴ a** (entweicht) | Photosynthese liefert; Senken sind der Weltraum und das **frische Vulkangestein** ([13.15](#geologie), eine dünne Haut über dem Magmaozean) |
| **Kohlendioxid** | ~0,1–0,3 kPa | ~10⁴ a | Vulkane (4–9·10⁻⁴ kg/m²/a, so viel wie auf der Erde, [13.8](#schwerluft)); Photosynthese und Verwitterung verbrauchen es – der Thermostat aus [13.7](#klima) |
| **Stickstoff** | **nichts** | – | nur Gestein (Nitrat, Ammonium); das Leben recycelt ihn fast vollständig |

Daraus folgt die Arbeitsteilung der drei Stoffe: **Sauerstoff ist die Anzeige** (er zeigt, dass Leben läuft), **Kohlendioxid ist der Thermostat** (er regelt die Temperatur über Jahrmillionen), **Stickstoff ist die Währung** (er ist knapp, und wer ihn hat, wächst).

**Wie viel CO₂ ist da? (Frage des Spielers, 9. Dezember 2026: „kein Treibhauseffekt – also kein CO₂ – also keine Photosynthese?")** Die Schlussfolgerung stimmt nicht, und die Verwechslung ist verbreitet: **Ein fehlender Treibhauseffekt heißt nicht fehlendes CO₂.** Der Treibhauseffekt ist eine *Wirkung* (ein paar Kelvin), CO₂ ist ein *Stoff*. Die Menge folgt aus dem Fluss: Vulkane liefern etwa so viel wie auf der Erde (4–9·10⁻⁴ kg/m²/a, [13.8](#schwerluft)), die Verwitterung nimmt es ([13.7](#klima)) und hält die Verweilzeit bei rund 10⁴ Jahren – daraus ergibt sich eine Säule von **2–6 kg/m²** (Erde: 6), in der dünnen, schweren Luft also **0,1–0,3 kPa oder 0,3–1 % (3 000–10 000 ppm)**. Das ist im Partialdruck, der für Pflanzen zählt, **das Zwei- bis Siebenfache der Erde** (0,04 kPa) und für Photosynthese reichlich (Pflanzen brauchen auf der Erde ab etwa 150 ppm, also 0,015 kPa). Diese Welt ist also nicht CO₂-arm – sie ist nur **treibhaus-arm**, weil ihre Luft dünn ist und die Sonne allein schon 390 W/m² liefert.
- **Warum es trotzdem *etwas* Treibhaus gibt:** Die schwere Luft ist IR-aktiv (sie *muss* es sein, sonst hätte sie keinen kalten Gipfel, [13.12](#luftschichten)). Sie fängt einen Teil der Wärmestrahlung – grob 10–20 K. Dafür ist die **Wolkendecke** hell: Die Albedo 0,3 ist ein *Fit*, der die Wolken schon enthält; real liegt sie eher bei 0,35–0,4. Treibhaus und Wolken heben sich auf, und am Ende stehen die 288 K, die aus 390 W/m² folgen.

**2. Die Zonen liegen übereinander, nicht nebeneinander.** [13.12](#luftschichten) hat es ausgerechnet: Zwischen Pol und Äquator liegen 10–20 K, zwischen Meer und 100 m Höhe **6,2 K**. Das Klima dieser Welt ist eine **Höhenlage**, kein Breitengrad – und damit ist auch die Biosphäre geschichtet wie ein Schnitt durch einen Berg:

| Höhe | Zone | Was dort lebt |
|---|---|---|
| **0–30 m** | **Riff und Brandung** – türkis, vom Ballon als Untiefe zu sehen | Riffbauer mit Kalkskelett, Schwämme, Weichtiere, Krebse, filtrierende Würmer. **Der Höhepunkt der Welt:** nur hier treffen Licht, Wärme, Sauerstoff und Kalk zusammen – ein Riff ohne Fische, wie die Riffe der Frühzeit |
| 30–250 m | offenes Meer und Seegraswiesen | Plankton, Quallenartige, Krebse, kleine Jäger – die Fläche ist groß, das Leben dünner verteilt |
| 0–300 m an Land | **Wald** (Regen fällt reichlich, Schnee erst bei 450 m) | Bäume, Gliederfüßer in allen Größen, Würmer, Pilzartiges – **keine großen Wirbeltiere**. Gründe für die *grüne* Farbe: siehe Punkt 7 |
| 300–450 m | Alm und Kräuter, oft über den Wolken | zähe Polsterpflanzen, Wanderer zwischen den Zonen |
| **über 450 m** | Schnee und Fels (Gipfel 567 m) | fast nichts – eine *weiße* Zone mitten auf einer warmen Insel |

**3. Die Uhr im Holz tickt zu schnell, um Spuren zu lassen.** Ein Tag dauert 20 Minuten, ein Jahr 59 Minuten (also **drei Tage**), die Jahreszeiten wechseln alle Viertelstunde. Jahresringe gibt es deshalb **nicht**: Was ein Baum an einem „Jahr" zulegt, ist ein Tag. Und die Tagesringe wären bei 20 Minuten Abstand nur wenige Tausendstel Millimeter dick – unsichtbar. Das Holz dieser Welt ist **gleichmäßig**, und wer sein Alter daran ablesen will, findet nichts. Das ist selbst ein Fund: **Das Holz ist keine Uhr – die Uhr ist der Tag.**
- **Wachstum ist schneller – aber nur um die Hälfte, nicht um das Dreifache.** Was zählt, ist die **mittlere** Einstrahlung über Tag und Nacht: S·(1−A)/4 = **390 W/m²** gegen 238 auf der Erde, also **1,6-mal** so viel Licht je Fläche und Zeit. (Korrektur 9. Dezember 2026: Hier stand „3-mal“, das war ein Rechenfehler, der den kurzen Tag doppelt zählte. Der kurze Tag nimmt nichts weg und gibt nichts dazu – er verteilt nur anders.) Was bei uns fünf Jahrzehnte braucht, ist hier in **drei Jahrzehnten** ausgewachsen und hat dabei gut **eine Viertelmillion Jahre dieser Welt** erlebt (deren Jahr 59 Minuten dauert).
- **Und deshalb ist es hier komfortabel, obwohl die Sonne so viel liefert:** 390 W/m² mittlere Absorption ergeben mit dem Stefan-Boltzmann-Gesetz genau **288 K**. Die 2 229 W/m² sind nicht „mehr Sonne als auf der Erde“ im Sinn von Hitze – sie sind der Wert, der bei Albedo 0,3 *diese* Temperatur ergibt. Die Sonnenkonstante ist aus der Temperatur rückwärts bestimmt ([13.20](#sonneantrieb)); die Erde bräuchte für dieselben 288 K einen Treibhaus-Effekt von 33 K, Grünhafen nicht.
- **Keine Jahreszeiten-Wanderung, sondern eine Tageswanderung:** Weil die Jahreszeiten 15 Minuten dauern, gibt es keine großen Wanderungen. Stattdessen wandert das Leben *senkrecht*: nachts (10 Minuten, 5–8 K kälter) tiefer, tagsüber höher. Das ist billiger als jede Reise.

**4. Sauerstoff deckelt nicht die Größe, sondern den Stoffwechsel.** (Korrektur am 9. Dezember 2026, nach der Frage des Spielers.) Die Erde kennt den Gegenbeweis: Die **größten Landtiere aller Zeiten, die Sauropoden**, lebten in einer Luft mit etwa **15 kPa O₂ – 71 % des heutigen Werts**. Wenig Sauerstoff verkleinert Tiere also nicht einfach. Was er wirklich tut:

- **Warmblüter verlieren die Grundlage.** Ein heißer Motor kostet je Kilogramm rund zehnmal so viel Sauerstoff wie ein kalter. Bei 4,5 kPa ist für sie Schluss – **keine Säugetiere, keine Vögel** auf dieser Welt.
- **Wechselwarme kommen durch, aber langsam.** Der Blutfarbstoff ist bei 4,5 kPa nur halb gesättigt; das reicht für ein kaltes, zähes, krokodilartiges Leben, nicht für einen Hetzjäger. Auch kleine Fische sind möglich: 4,5 kPa O₂ in der Luft ergeben **1,8 mg/L im Wasser** (Erde 8–10), und zähe Arten halten 2 mg/L aus. **Groß und langsam statt klein und schnell.**
- **Gliederfüßer bleiben klein – und hier hat der Spieler recht.** Ihr Tracheen-System verteilt Gas durch Diffusion; bei 4,5 kPa reicht das nur Zentimeter. Umgekehrt stimmt es genauso: Im Karbon mit 30 % O₂ gab es Rieseninsekten. **Für Tracheenatmer gilt der Satz, für Lungenatmer nicht.**
- **Die Riffe umgehen den Deckel durch Symbiose.** Korallen und Riesenmuscheln halten Algen im Gewebe, die ihnen den Sauerstoff direkt liefern – darum sind die größten Wirbellosen dieser Welt Riffbewohner.

Also: **keine Warmblüter, große langsame Wechselwarme, kleine Gliederfüßer, symbiotische Riesen im Riff.** Daraus folgen **drei** Nahrungsnetze:

| Netz | Wo | Wer | Was es trägt |
|---|---|---|---|
| **Lichtnetz** (das Hauptnetz) | Riff, Flachwasser, Wald | Photosynthese → Weidegänger → Jäger | vom Laich bis zum zähen Wechselwarmen von einigen hundert Kilogramm, **ohne ein einziges warmblütiges Tier**. Das Meer trägt mehr als das Land, weil das Plankton den Sauerstoff *im Wasser* hält |
| **Quellnetz** (unabhängig von der Sonne) | Hydrothermalquellen in 250 m Tiefe | Chemosynthese (Schwefelwasserstoff) → Würmer, Muscheln, Krebse | dichte, kleine Lebensgemeinschaften – **hier gibt es Leben ohne Licht** |
| **Stickstoffnetz** (die Notlösung) | überall an Land | **fleischfressende Pflanzen**, Pilzartige, enge Recyclingketten | weil Stickstoff nur im Gestein steckt ([13.7](#klima)), ist er der Engpass: Wer ihn fängt, gewinnt |

**5. Das Meer ist die größere Hälfte – und es ist ein Medusenmeer.** (Idee des Spielers, 9. Dezember 2026: „Quallen brauchen viel weniger Sauerstoff als Fische.") Das stimmt und es ändert das Bild: Nesseltiere atmen über die Haut, ohne Kiemen und ohne Herz, und halten **0,5–1 mg/L** aus, wo Fische 4–5 mg/L brauchen. In einer Welt mit 1,8 mg/L ist das der Unterschied zwischen „geht nicht" und „gedeiht". Die Folge:
- **Das offene Meer gehört den Quallen**, Rippenquallen und Salpen (den filtrierenden Manteltieren). Sie sind 95 % Wasser, treiben, filtern und brauchen kaum Sauerstoff – **die Lebensweise dieser See ist das Driften, nicht das Jagen**.
- **Schnelle Jäger fehlen.** Tintenfische und Thunfisch-artige Schwimmer brauchen viel Sauerstoff; sie gibt es hier nicht. Was jagt, jagt langsam: Krebse, Seesterne, Schnecken, zähe kleine Fische im flachsten, sauerstoffreichsten Wasser.
- **Für die Küche der Gesellschaft** ([13.5](#gesellschaft)) heißt das: Muscheln, Krebse, Algen – und Quallen sind *kein* Brot (95 % Wasser, wenig Eiweiß), eher Suppe oder Zutat.
- Die **Riffbewohner umgehen den Deckel** ohnehin durch Symbiose (Punkt 4): Korallen und Riesenmuscheln mit Algen im Gewebe.

212 km² Meer gegen 294 km² Land, und das Meer trägt mehr: Riffe auf weniger als 1 % der Fläche, aber ein Viertel der Arten (13.4). Drei Zonen, drei Rhythmen: das **Riff** (0–30 m, warm, hell, laut), das **offene Meer** (30–250 m, tief genug für Dämmerlicht) und die **Quellen** (auf 250 m, 25 bar, 200 °C). Die Flut hebt das Wasser um **25,6 m**, alle 10 Minuten (die Sonne, [13.8](#schwerluft)): Bei Ebbe fällt ein **breiter Wattgürtel aus nacktem Fels** trocken ([13.31](#see)) – das Leben am Wasser spielt sich unter der Niedrigwasserlinie ab, und die Küste ist eine *Tiden*-Küste. Für die Gesellschaft ([13.5](#gesellschaft)) heißt das: Der **Fischgrund ist das Riff**, und das Lotsenwissen, von dem sie lebt, ist Riffwissen.

**6. Es gibt zwei Biosphären, nicht eine.** Das ist die größte Folge dieser Runde. Leben reist zwischen den Körpern (13.4, Lithopanspermie ist hier fast sicher), und **Frostkern hat einen Ozean unter 376 m Eis** ([13.17](#planetengeologie)). Also:

- **Grünhafen:** Licht, Photosynthese, Sauerstoff – die Biosphäre, die man messen kann ([Atem der Lebenden](#lebenbedingungen)).
- **Frostkern:** dunkel, aber **Quellen** – Chemosynthese ohne Sonne. Ein zweites Leben, älter oder gleich alt, mit **demselben Ursprung** (gleiche Händigkeit, ähnlicher Code), weil Steine zwischen den Körpern fliegen.
- **Glutstein: steril.** Bei 500 K (227 °C) ist jede bekannte Biochemie längst zerfallen – die Schwefelseen sind tot.
- **Kiesel und Ringfels: steril** (keine Luft, kein Wasser).
- **Dämmer:** Methanseen bei 90 K, darunter Wasser – ein Titan. Ob dort etwas lebt, bleibt offen (nicht als Frage geführt, weil es die Welt nicht trägt, sondern schmückt).

**Was das für den Spieler bedeutet – der Fund, der alles umdreht:** Wenn die Geysire von Frostkern organische Stoffe auswerfen (Spektrometer im Vorbeiflug!), dann steht dort: **Leben braucht die Sonne nicht.** Das ist der Satz, den diese Welt hergibt, und er ist mit einem einzigen Instrument zu haben. Der Geysir ist damit nicht nur ein Ort zum Ansehen, sondern der zweite große Lockruf nach dem Riff ([stufen/erkundung.md](stufen/erkundung.md)).

**7. Was das für den Plan ändert.**

- **Die Wälder im Spiel sind gerechtfertigt** – und sie sind zu Recht grün: Die Sonne hat ein Linienspektrum, und ihre stärksten sichtbaren Linien von Eisen (527 nm) und Magnesium (518 nm) liegen **im Grünen**. Chlorophyll wäre hier fast blind, ein eisenhaltiges Pigment nicht. **Die Farbe der Pflanzen ist die Farbe der Sonne** – und ein Spektrometer beweist es.
- **Die Größe folgt dem Stoffwechsel, nicht dem Sauerstoff allein:** Warmblüter sind ausgeschlossen, große langsame Wechselwarme nicht (Punkt 4). Aus „Pflanzenfresser bis einige hundert Kilogramm“ (8. Dezember 2026) wird „**zähe, kalte Riesen bis einige hundert Kilogramm – aber kein einziges warmblütiges Tier**“.
- **Kein Feuer, also andere Küche und andere Technik:** Gekocht wird mit **Sonnenlicht** (2 229 W/m², gebündelt – ein Sonnenkocher ist hier billiger als ein Herd), Metall geschmolzen im **Sonnenofen**. Holzkohle gibt es nicht, also ist Eisen *teuer* und bleibt eine Sache weniger Handwerker ([13.9](#anfang), Stufe 8).
- **Die Riffe sind der Lockruf ohne Instrument** (13.4, [stufen/erkundung.md](stufen/erkundung.md)): vom Ballon als türkisfarbene Untiefe zu sehen, mit dem Boot erreichbar, beim Landen lebensgefährlich.
- **Sechs Gesetze, die man messen kann** (das ist der Ertrag dieser Biologie für das Spiel, nicht ein Artenkatalog – [1b](#ist)): *Die Luft atmet* (O₂ = Leben), *das Holz ist keine Uhr* (Tag 20 min), *grün ist eine Eisenlinie* (das Spektrum schreibt die Farbe), *Stickstoff ist Gestein* (N-limitiert), *das Meer ist die größere Hälfte*, *Leben braucht die Sonne nicht* (Frostkern). Jedes dieser Gesetze hat eine Messung, einen Ort und einen nächsten Ort – die Form, die [stufen/erkundung.md](stufen/erkundung.md) verlangt.

**8. Was offen bleibt** (nicht als Fragen geführt): Dämmers Methansee-Leben, die Artenzahlen (Inselregel, vierte Wurzel der Fläche – 181 km² tragen weniger als ein Kontinent, das Meer gleicht es aus), und wie groß die Riffe werden dürfen, ohne die Messungen im Riff zu teuer zu machen.

<a id="gesellschaft"></a>
### 13.5 Die Gesellschaft der Raumfahrer

Überlegung vom 8. Dezember 2026 (Wunsch des Spielers), nichts entschieden.

- **Ziel:** Das Volk, das die Raketen baut, hat das dichte Ökosystem nicht verdrängt. Es lebt stabil und mit viel Achtung vor der Natur, nicht ganz ohne Streit.
- **Was die Physik dazu beiträgt:** Eine Umlaufbahn kostet nur 250 m/s, eine Rakete braucht kaum mehr Treibstoff als ihr eigenes Gewicht. Raumfahrt braucht hier keine riesige Industrie, keine langen Lieferketten und keine Massenfertigung; eine kleine, geschickte Gesellschaft schafft sie. Rohstoffe liegen auf den Monden, im Gürtel und in den Ringen und sind billig zu erreichen. Abbau und schmutzige Arbeit können den Planeten verlassen.
- **Was die Fläche verlangt:** 294 km² Land (und 212 km² Meer, Frage 34) tragen ohne Zufuhr eher Zehntausende als Millionen – das Meer ernährt dabei mit, mehr als das Land (Muscheln, Krebse, Algen, [13.4](#lebenbedingungen)). Eine kleine Bevölkerung ist Voraussetzung, keine Wahl.
- Welche Ordnung so eine Gesellschaft hat (der Spieler denkt an Syndikalismus, also Betriebe in der Hand der Arbeitenden), legt die Physik nicht fest. Klein, verteilt, ohne lange Lieferketten: Damit kommen mehrere Ordnungen gut aus. Das ist eine Frage der Geschichte, nicht der Gesetze dieser Welt.
- **Die Raumfahrt ist jung und die Wissenschaft jünger** (8. Dezember 2026, [13.9](#anfang)): Weil eine Bahn nur 250 m/s kostet und ein Bündel Feuerwerksraketen sie fast schafft, fliegen sie, **bevor** sie verstehen. Raketenbau ist Handwerk wie Segeln: Kessel, Treibladung, Erfahrung, Tabellen. Von Zehntausenden fliegen ein paar Dutzend, und von denen hält einer ein Notizbuch. Die Physik ist unfertig, und das ist keine Schwäche der Welt, sondern die Stelle, an der der Spieler anfängt.
- **Das Meer ist älter als die Raumfahrt** (8. Dezember 2026, Frage 34): Mit 42 % Wasser, 294 km² Land und 212 km² Meer ist Grünhafen ein Planet der **Seefahrer**. Muscheln, Krebse und Algen sind die verlässliche Nahrung, dazu kleine zähe Fische (4,5 kPa O₂ – keine Warmblüter, aber Wechselwarme, [13.4](#lebenbedingungen)); Boote sind nicht neu, sondern nach dem Feuer die älteste Technik – Rümpfe, Segel, Ruder, Lotsenwissen, Riffe als Gefahr und als Fanggrund. Auch das erklärt die kleine, bewegliche Gesellschaft: Wer über das Wasser kommt, braucht keine Straßen und keine Schwerindustrie, und wer die Küsten kennt, kennt die halbe Welt. Darum steht der **Hafen** am Weltraumcenter, lange bevor es Raketen gibt, und die Astronauten dieser Welt können schwimmen und segeln, bevor sie fliegen.

<a id="luft"></a>
### 13.6 Luft und Schnee

Überlegung vom 8. Dezember 2026: zwei Wege des Spielers, warum Grünhafen seine Luft hält, und seine Frage zum Schnee. **Entschieden am selben Tag: Weg 2, als schwerere Moleküle** (Frage 20).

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
- **Temperatur** ist die Energie je Teilchen und Bewegungsrichtung (½·m·v² = 3/2·k·T). Gleiche Temperatur und langsamer heißt deshalb einfach: **schwerere Teilchen**. Das ist gewöhnliche Physik, auch die Erde kennt solche Gase: Xenon (131 u), Schwefelhexafluorid (146 u, damit spricht man mit tiefer Stimme). Fürs Spiel bräuchte es etwa 220 u. Chemie, Bindungen und elektromagnetische Kraft bleiben, wie sie sind.
- **Die Vermutung des Spielers** trifft einen wichtigen Punkt: Für die Chemie zählt k·T im Vergleich zu den Bindungsenergien. Sollten dieselben Moleküle (Stickstoff, Sauerstoff) langsamer sein, müsste k·T kleiner sein, und die Chemie wäre wie in einer viel kälteren Welt, Wasser fröre. Ausgleichen ließe sich das nur, wenn alle Bindungsenergien mitgingen, und das ändert auch die Größe der Atome, die Farben (das Licht für Pflanzen und Augen) und die Festigkeit der Gesteine. Darum besser: schwerere Teilchen, sonst nichts.
- **Schall:** etwa 110–120 m/s, ein Drittel des Schalls auf der Erde. Der Falke flöge in der Luft oft schneller als der Schall. Widerstandsanstieg um Mach 1, Knall und Stoßkegel wären echt; heute rechnet das Flugmodell ohne. Ein Knall in 1 km Abstand käme 9 s später an. Tiefe Stimmen, und Ohren hören die Richtung leichter, weil der Schall länger von einem Ohr zum anderen braucht.
- **Schnee:** Aufsteigende Luft kühlt je Skalenhöhe um einen festen Teil ihrer Temperatur ab (82 K bei zweiatomigen, etwa 36 K bei schweren vielatomigen Molekülen). Mit 1,1 km Skalenhöhe sind das ohne Feuchte 33–75 K je km, 0 °C also schon nach 200–460 m, mit Feuchte etwas höher. Genau das zeigt das Spiel heute: Schneegrenze um 450 m (`snow` 185 bei Groß), höchster Berg 620 m. Weg 2 erklärt den Schnee also schon.
- **Leichte Gase entkommen trotzdem:** Sauerstoff (32 u) und Wasserdampf (18 u) haben eigene, viel größere Skalenhöhen und gehen oben verloren. Wasser bleibt, weil die steile Abkühlung es schon tief ausfriert (eine Kältefalle wie die Tropopause der Erde, nur viel tiefer). ~~Sauerstoff muss das Leben ständig nachliefern~~ (korrigiert am 8. Dezember 2026, siehe [13.7](#klima)): Gewöhnlicher Sauerstoff hätte λ ≈ 0,8 und wäre in Tagen fort, kein Leben käme mit dem Nachliefern hinterher. Mit nur einem schweren Gas gäbe es also gar keinen Sauerstoff in der Luft; das löst erst die Idee des Spielers, alle Atome schwerer zu machen (13.7). Vielleicht sieht man einen schwachen Schweif aus entweichendem Gas, und ein Teil davon landet auf Kiesel (ein dünner Hauch dort?).
- **Halten:** grob eine Million Jahre bei heutigen 1,1 km, länger mit Nachschub aus Vulkanen oder vom Leben. Für Milliarden Jahre müsste die Skalenhöhe auf 400 m, dann läge Schnee fast am Meer. Eine Luft mit Nachschub passt besser, und woher der Nachschub kommt, ist eine Frage für die Forschung.
- **Im Spiel:** fast nichts zu ändern. Mit 0.6.47 gebaut: der Schall ist berechnet (120 m/s am Boden mit γ = 1,33, seit 0.6.54.1 116 m/s mit 15 % O₂, weniger mit der Höhe) und trägt die Mach-Effekte des Falken – Einzelheiten in [13.8](#schwerluft) und der Wunschliste D.

**Zum Schnee (Frage des Spielers: ein paar Gipfel höher machen, und ist die Skalenhöhe zu groß?):** Mit Erdluft (6,5 K je km) läge die Schneegrenze bei 15 °C am Meer auf 2,3 km, in den Tropen auf 4–5 km. Ein paar Gipfel so hoch zu machen, ginge, sie wären aber 35–75 % des Radius: keine Berge mehr, sondern Stacheln auf der Kugel. Dort oben wäre die Luft bei 1,1 km Skalenhöhe fast weg (in 2,3 km Höhe noch 12 %), und es fiele kaum Schnee. Das Problem ist also umgekehrt: Die Skalenhöhe ist nicht zu groß, sondern für echte Luft bei dieser Temperatur viel zu klein. Echte Luft hätte 8,7 km. Mit Weg 2 passt alles zusammen: kleine Skalenhöhe, steile Abkühlung, Schnee auf wenigen hundert Metern.

**Empfehlung, so entschieden:** Weg 2, als schwerere Teilchen. Er erklärt Luft, Schnee und Höhe mit gewöhnlicher Physik, ändert am Spiel fast nichts und bringt Neues: Überschall, langsamen Schall. Weitergedacht in [13.7](#klima): am besten als schwerere Atome, nicht als ein einzelnes schweres Gas. Weg 1 ist fürs Auge reizvoller (eine Luft mit Oberfläche, Bauchklatscher beim Eintritt), braucht aber ein neues Naturgesetz und ein neues Flugmodell. Beide lassen sich nicht mischen: Weg 1 nimmt die Kälte mit der Höhe, Weg 2 braucht sie.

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
- **Gezeiten – die Sonne, nicht der Mond:** Kiesels Gezeiten heizen kaum (bei k₂/Q = 10⁻⁵ nur ~5 kW). Die Sonnenflut ist aber 55-mal höher und walkt den rückwärts drehenden Planeten zweimal je Sonnenlauf durch. Allein würde sie die 30-min-Drehung in ~390 Jahren anhalten (Drehmoment 2,3·10¹⁰ N·m). **Entscheidung (wie bei der Venus):** Die Drehung ist ein Gleichgewicht – die Sonnenflut im Gestein bremst, die thermische Flut der schweren, IR-aktiven Luft (die Sonne heizt die Tagseite, der Luftberg wird gezogen) treibt zurück. Das ist eine Weltannahme, nicht gerechnet ([13.25](#modellgrenze)). Die Gezeitenenergie ist damit echt: ~1,2·10⁸ W, **~0,23 W/m²** (2,7× Erde) – eine Wärmequelle für die Vulkane, die nicht versiegt.
- **Radioaktivität:** trägt bei, ist aber seit der Venus-Entscheidung nicht mehr nötig. Erdkrusten-Konzentration gibt hier nur 0,007 W/m²; 10–30× die Konzentration der Erdkruste (0,07–0,2 W/m², Dosis dann 7–17 mSv/a, 13.8) wären heiße Granit-Kruste, kein Erz.
- **Grünhafen ist jung:** Die Bildungswärme allein gibt nach 1 Mio Jahren noch 0,44 W/m² (5× Erde) und nach 10 Mio Jahren praktisch nichts mehr (R²/κ = 1,3 Mio a). Ein junger Planet braucht keinen Nachschub. Dann müsste aber das Leben schnell gekommen sein, vielleicht von woanders.
- **Glutstein**, der Vulkanplanet (1 100 m Radius bei Groß), bekommt von der Sonne **viel** Wärme durch Gezeiten: Sie zieht dort 700-mal stärker als Kiesel an Grünhafen (M/d³: 593 gegen 0,85 kg/m³), die Flut ist ~41 m hoch, und weil er sich in 14,6 min gegen ein 16,6-min-Jahr dreht, walkt sie ihn ständig durch. Die Gezeitenheizung ist echt und passt zum Vulkanplaneten; Bildungswärme und Radioaktivität kommen dazu.

**Im Spiel ändert sich nichts.** Mit dem schweren Gas (13.8, entschieden: 220 u) wird die Idee „alle Atome 8-mal schwerer“ **nicht mehr gebraucht**: Sauerstoff bleibt ein Spurengas im biologischen Kreislauf, die Atome bleiben normal, die Lebewesen behalten ihre Größe. Das geplante Weltblatt rechnet also mit den heutigen Dichten und der 1000-fachen Konstante (Frage 10). Fragen 23–25 sind damit beantwortet, siehe [13.8](#schwerluft). **Stand 8. Dezember 2026:** Der Spieler hat das Gas entschieden (220 u) und Kiesel mit der Drehung laufen lassen (0.6.40); als Nächstes geht es mit Mobil (B), Teil 3 weiter.

<a id="schwerluft"></a>
### 13.8 Schwerluft, Magnetfeld, alter Planet, Mond mit der Drehung

Durchgerechnet am 8. Dezember 2026 (Version 0.6.40) auf den Zahlen von Kopernikus: R = 6 350 m, g = 9,81 m/s², v_esc = 353 m/s, Fläche 507 km², Masse 5,93·10¹⁵ kg, G = 1000 × real. **Entschieden:** Hauptgas **220 u** (Frage 20, Weg 2 in der Fassung „ein schweres Gas statt schwerer Atome“), und **Kiesel läuft mit der Drehung** (gebaut in 0.6.40). Der Rest ist Rechnung und Vorschlag; Zahlen sind Größenordnungen.

**Zwei Uhren, die man nicht verwechseln darf.** Die Verlustzeit τ der Luft ist eine **Rate, kein Alter**; verloren ist 1 − e^(−t/τ). Ein 100 000 Jahre alter Planet mit τ = 90 Mio a hat ein Tausendstel seiner Luft verloren – kein Widerspruch, eine unbenutzte Reserve.

| T oben | τ (220 u, 1 bar) | verloren nach 1 Mio a | nach 10 Mio a |
|---|---|---|---|
| 150 K | 91 Mio a | 1 % | 10 % |
| 200 K | 6,6 Mio a | 14 % | 78 % |
| 250 K | 1,4 Mio a | 52 % | 100 % |
| 288 K | 0,6 Mio a | 81 % | 100 % |

- **Die Gasmasse folgt aus der Skalenhöhe des Spiels.** 1 099 m (450·k bei Kopernikus) sind bei 15 °C genau **222 u**. Xe (131 u) hätte bei dieser Höhe −103 °C, dann wären die Meere Eis; mit Xe müsste `scaleHeight` auf 1,9 km. **Schall 120 m/s** bei 220 u und γ = 1,33 (mit γ = 1,4 wären es 123, mit Xe 175); das Spiel rechnete ab 0.6.47 mit 120 m/s, seit 0.6.54.1 mit 116 m/s, weil die Luft 15 % O₂ führt ([13.6](#luft)).
- **Der Hebel ist die Temperatur oben, nicht die Masse.** 220 u halten bei 150 K 90 Mio a, bei 288 K 0,6 Mio. Ein **schweres vielatomiges Gas strahlt im Infraroten gut** und kühlt seine eigene Oberschicht; nur deshalb darf ein junger, aktiver Planet oben kalt sein. Diese Zahl (Vorschlag: **200 K**) gehört als Weltenbau-Wert in die Daten, sie folgt nicht aus der Oberflächentemperatur.
- **Erdluft wäre sofort weg:** N₂ bei 15 °C hat hier 408 m/s thermische Geschwindigkeit, mehr als die Fluchtgeschwindigkeit 353 m/s (λ = 0,75; unter λ ≈ 3 ist die Jeans-Formel ohnehin nicht mehr gültig, dann bläst die Luft hydrodynamisch ab). Das schwere Gas ist also keine Laune.
- **Sauerstoff ist ein Spurengas im Kreislauf:** 20 % O₂ bei 1 bar wären in 17 000 a (288 K) bis 35 000 a (150 K) fort (bei 0,3 bar geht es dreimal so schnell, 5 000–10 000 a: der Verlust hängt am Anteil oben, die Säule ist kleiner); auf der Erde setzt die Photosynthese den Luftsauerstoff in 1 000–10 000 a um. Das Leben kann mitkommen, aber nur knapp (oberhalb der Homopause sind leichte Gase sogar angereichert, wo sie entweichen).
- **Die Luft ist ein Fluss, kein Vorrat:** Gleichgewichtssäule = Nachschub × τ. Bei 0,3 bar und 200 K (τ = 2 Mio a) sind 1,5·10⁻³ kg/m²a nötig, also 2,5× Erd-Vulkan-CO₂ (6·10⁻⁴). Ein Planet mit 10–30× Krusten-Radioaktivität liefert 0,6–1,5× Erd-CO₂, also stellt sich ein Druck um 0,3–0,5 bar von selbst ein. **Druck und Nachschub bedingen sich gegenseitig.**

**Das Magnetfeld hält die Luft nicht, es schließt den Ionenkanal.** Ein Feld sieht neutrale Atome nicht; der Jeans-Verlauf läuft ungebremst. Und das „Förderband“ wirkt nur auf Plasma: Ein entweichendes Teilchen ist in 8–11 s über eine Skalenhöhe weg, vorher ionisiert sind bei 10⁻⁶ bis 10⁻⁴ /s nur **0,0008 % bis 0,08 %**. Was das Feld wirklich leistet:
- Es schließt den Ionenschwund (Erde ~1 kg/s, Mars ohne Feld 2–3 kg/s **plus** Sputtering): Faktor 10–100, nicht 1000. Der Gewinn gilt nur, wenn die Sonne einen Wind hat.
- Bei 10⁻³–10⁻² T steht die Magnetosphäre 40–60 Radien weit (250–380 km) und **umschließt Kiesel** bei 28 km: Polarlicht auf beiden Körpern, eine Flussröhre wie Io–Jupiter.
- **Das Bild ist umgekehrt:** Am Pol entweicht das Plasma, die Polarlichter sind der Rückweg in die Luft, nicht das Leck. „An den Polen wird es zurückgeschoben“ stimmt also nur für den kleinen Plasmateil.

**Geologie: Der Kern ist flüssig, die Wärme kommt aus Bildung und Radioaktivität.** Druck im Zentrum 171 MPa (Eisenkern 77 MPa, Erde 360 000), Eisenschmelzpunkt dort ~1 810–1 830 K: Der Kern ist **ganz flüssig**, es gibt keinen festen inneren Kern. Ein Dynamo ohne inneren Kern ist ein **thermischer** (kein Kompositions-Auftrieb): schwächer und weniger stabil, aber mit der 30-min-Drehung (48× Erde) plausibel; 10⁻³–10⁻² T kosten etwa 1 MW ohmsche Dissipation.
- **Square-cube:** Kühlzeit R²/κ = 1,3 Mio a (Fels), 13 000 a für einen 3-km-Eisenkern. Der Wärmestrom ohne Quellen ist q = 1,4·10¹³/t W/m²: **4,4 W/m² nach 100 000 a, 0,44 nach 1 Mio, 0,044 nach 10 Mio** (Erde 0,087, Io ~2).
- **Radioaktivität:** Erdkrusten-Konzentration (U 2,7 ppm, Th 10 ppm, K 2,3 %) gibt nur 0,007 W/m², weil die Fläche je Masse 1000× größer ist als bei der Erde. **10–30× Kruste** (etwa 30–80 ppm U, 100–300 ppm Th, Monazit-Niveau) geben 0,07–0,2 W/m², also Erd- bis 2,5-fach-Erde-Wärmestrom – und eine Dosis von **7–17 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260: dort leben Menschen). Eine alte heiße Welt mit Erz-Gehalt (380 ppm U-Äquivalent) wäre dagegen mit 50–700 mSv/a lebensfeindlich. **Radioaktivität ist der Nachbrenner, nicht der Motor** – für eine *junge* Welt (so war es hier gemeint). Für eine Milliarden Jahre alte ist seit der Venus-Entscheidung die **Sonnenflut der Motor** (~0,23 W/m², [13.7](#klima)); die 60–85× Kruste aus [13.15](#geologie) braucht es nicht mehr.
- **Radon** (222 u) ist das schwerste häufige Gas, also schwerer als die Schwerluft: eigene Skalenhöhe 0,99× gegen das 220-u-Gas, 0,86× gegen die Mischung mit 15 % O₂ (192 u), es sinkt und sammelt sich in **Tälern und Höhlen** – ein Ort, ein Warngerät, ein Lockruf.

**Die Anomalie wählt den Mond.** Das Gezeiten-Drehmoment hängt an der *relativen* Winkelgeschwindigkeit zwischen Flutberg und Mond, signiert: T ∝ (Ω − n). Daraus folgt (korrigiert am 8. Dezember 2026):
- **Gegen die Drehung** laufend (n entgegengesetzt zu Ω, wie Triton): Der Mond verliert immer Bahnenergie und **fällt herein**.
- **Mit der Drehung** laufend (wie Kiesel seit 0.6.40: beide rückwärts, also im gleichen Sinn): Es gilt die normale Gezeitenregel – **innerhalb** des synchronen Radius (n > Ω) verliert der Mond Bahndrehmoment und **fällt nach innen** (wie Phobos), **außerhalb** (n < Ω) gewinnt er und **wandert nach außen**, vom synchronen Radius weg (wie Deimos und der Erdmond). **Der synchrone Radius ist kein Attraktor**, sondern von beiden Seiten instabil: Ein gebundener Endzustand bräuchte nach Darwin L_Bahn > 3·C·Ω, hier ist es 0,08.
- **Folge für Kiesel:** Bei 28,1 km (3,8 km innerhalb des synchronen Radius 31,9 km, n = 4,225·10⁻³/s > Ω = 3,491·10⁻³/s) fällt er nach innen, mit ~0,037 m/a bei schwacher Kopplung (kalt-starre Kruste, k₂/Q ~ 10⁻⁵, [13.14](#alter)). Nach ~6·10⁴ Jahren erreicht er die Roche-Grenze (22,3 km) und wird ein Ring, bevor er aufschlägt. Einen stabilen Platz gibt es nicht: Außerhalb des synchronen Radius, etwa bei 34,5 km, würde er nach außen wandern, und dort stünde er schon bei 0,99 Hill-Radien und wäre nicht mehr gebunden. Weil die Drift am synchronen Radius endet, kann er nicht von dort gekommen sein: Er wurde auf ungefähr der heutigen Bahn eingefangen, vor weniger als ~10⁵ Jahren. Die Sonne stört dabei kräftig: Ihr Gezeitenzug ist 0,35 der Anziehung Grünhafens (Kiesel steht bei 0,806 Hill-Radien), die Planeten bringen bis 1·10⁻³. Die Geschichte dazu ist ein **später Einfänger** aus einer gemeinsamen Bahn ([13.16](#systemgeschichte)), während die früheren vorwärts laufenden Monde längst Ringe sind.
- **Sichtbar:** Die Flut hat **25,6 m** Hub (±12,8 m), Hochwasser alle 10 Minuten – die Sonne, nicht Kiesel (±0,23 m); sie dominiert 55 : 1, weil Grünhafen nur 13,7 Hill-Radien von ihr steht. Die Basis auf 130 m ist trotzdem sicher. Weil Kiesels Bahn 22,5° gegen den Äquator steht, wandert er langsam in der Länge (**eine Runde über alle Längen in **2,4 h** (die Kiesel-Woche, [13.27](#zeit2))**) und **nickt dabei ±22,5°** mit seiner 24,8-min-Umlaufzeit – er steht also nicht fest, und alle Seiten sehen ihn. Ein Test in `spin.test.ts` hält das fest.

**Was das für die Fragen 23–25 heißt:** Frage 23 (alle Atome 8-mal schwerer) wird **nicht gebraucht**; Frage 24 (Größe der Lebewesen) bleibt, wie sie ist; Frage 25 (Wärme) ist beantwortet: Die Sonnenflut heizt dauerhaft mit ~0,23 W/m² (Venus-Gleichgewicht der Drehung, [13.7](#klima)); Bildungswärme bei junger Oberfläche und Radioaktivität kommen dazu, nur Kiesels Gezeiten tragen kaum.

**Gebaut in 0.6.40:** Kiesels Bahn `i = π`, Phase gespiegelt (`2π − 1,2`), damit er auf demselben Fleck startet; `day: 'locked'` dreht ihn automatisch richtig herum; Test in `src/physics/spin.test.ts`. `scaleHeight` bleibt 450·k. **Offen:** Druck und Dichte der Luft (Vorschlag 0,3 bar, ρ 2,8 kg/m³), O₂-Anteil, Feldstärke, Radontäler, die Mischungen je Körper ([13.10](#schwerluftuniversum)), das Weltblatt.

<a id="anfang"></a>
### 13.9 Der Anfang: junge Raumfahrt, Wissenschaft von innen

Entschieden am 8. Dezember 2026 (Wunsch des Spielers), auf den Zahlen von Kopernikus. Folgen für den Plan: [Abschnitt 5](#huepfer), Fragen 28 und 29.

**Stand 8. Dezember 2026: Der ganz frühe Anfang ist zurückgestellt.** Solange der Erkundungsteil dünn ist, bleibt der starke Falke das Startfahrzeug – mit ihm lassen sich Planeten, Monde, Ringe und der Gürtel gut erproben. Und der Anfang wird **breiter** gedacht als hier beschrieben: nicht nur eine Kapsel, sondern eine **langsame Zeit** mit Auto, Boot, Ballon und Frühflugzeug, in der **Raketen erst später** kommen ([1b](#ist), [Abschnitt 5](#schiff), Frage 32). Die Kapsel („Hüpfer“) ist darin der **letzte** Schritt, nicht der erste. Das Folgende bleibt als Entwurf stehen, weil es die Welt erklärt, nicht weil es als Nächstes gebaut wird.

**Die Entscheidung.** Das Spiel beginnt nicht mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. Und die Wissenschaft dieser Welt ist früher als ihre Raumfahrt: **Sie fliegen, bevor sie verstehen.** Die Leute auf Grünhafen kennen nur *dieses* Universum. Sie können sich nicht wundern, dass es anders wäre als ein anderes; wundern kann sie nur ihre eigene Welt.

**Warum das aus den Gesetzen folgt.** Eine Umlaufbahn dicht über Grünhafen kostet 250 m/s, das Entkommen 353 m/s. Ein Bündel umgebauter Feuerwerksraketen kommt rechnerisch in diese Nähe: Kapsel 180 kg, 60 kg Treibstoff, Ausströmgeschwindigkeit 1 400 m/s ergeben 1 400 · ln(240/180) ≈ **400 m/s** im Leeren. Dass daraus trotzdem keine Bahn wird, liegt an der Luft und an der fehlenden Steuerung – nicht am Impuls. Raumfahrt braucht hier also keine Industrie, keine Lieferketten, keine Massenfertigung ([13.5](#gesellschaft)) – und wer sie so billig haben kann, hat sie früh und mit wenig Theorie. Auch Ballons tragen weit: Bei 2,8 kg/m³ hebt die Luft mehr als doppelt so viel wie bei uns, ein Ballon steigt fast bis an den Rand der Luft. Die ersten Höhen dieser Welt kamen nicht mit Raketen.

**Der Gegner ist die Luft, nicht die Schwerkraft.** Bei 2,8 kg/m³ (Vorschlag, [13.8](#schwerluft)) ist der Staudruck bei 250 m/s fast 0,9 bar: Die Luft ist bei Bahngeschwindigkeit eine Wand. Darum fliegt der Anfang **Hüpfer** von 2 bis 6 km, und darum hat der Falke später 1 900 m/s für Strecken, die ideal 750 m/s kosten. Die Raumfahrt dieser Welt ist eine Geschichte über Luft, nicht über Gravitation – das ist der Unterschied zu KSP, wo die Schwerkraft der Gegner ist und die Luft oft nur eine Randnotiz.

**Die Umkehrung: Handwerk vor Lehrbuch.** Ihre Raketentechnik ist wie die Navigation der Polynesier ([1a](#seele)): Erfahrung, Tabellen, Weitergabe, kein Lehrbuch. Man weiß, *dass* es geht, und lange nicht, *warum*.

| Sie wissen (gemessen, mit Handwerkszeug) | Sie vermuten (halb richtig) | Niemand weiß es |
|---|---|---|
| Der Tag dauert 20 Minuten, die Sonne geht im Westen auf | Die Luft wird oben kalt, weil die Berge sie kühlen (richtig ist die Abkühlung beim Aufsteigen, [13.6](#luft)) | Warum die Sonne leuchtet, ohne Brennstoff zu verlieren ([13.2](#sonne)) |
| Der Schall läuft 116 m/s (mit dem Echo gemessen); er ist ihr Maß für Tempo | Der Mond steht schief, weil er an Grünhafen „hängt“ (richtig: gebundene Drehung, aber niemand rechnet es nach) | Dass die Luft aus **einem** sehr schweren Gas besteht |
| Schnee ab etwa 450 m, Gipfel um 600 m | Der Boden ist warm, weil er „reift“ (richtig: Bildungswärme und Radioaktivität, [13.8](#schwerluft)) | Dass der Mond langsam fällt ([13.8](#schwerluft)) |
| Bahnen als Handwerk: Tabellen für Startfenster, Anflugwinkel, Treibstoff | Sterne sind Löcher in einer Hülle | Was die Kruste strahlt und warum |

**Die Sprache der Funde (Stilregel, entschieden).** Alle Texte – Logbuch, Meldungen, Schiffscomputer, Namen – sprechen **von innen**:

- Kein Vergleich mit einem anderen Universum, nie „Erde“, nie „bei uns“, nie „anders als normal“. Auch nicht „diese Teilchen sind übelst schwer“, sondern die Verwunderung, die hier möglich ist: **„Es gibt sehr schwere Teilchen in unserer Luft?“**
- Namen beschreiben, was man sieht und fühlt: Schwerluft, Steinwärme, der hängende Mond, die schnellen Tage, der Rückwärtsplanet.
- Maße bleiben m, s, kg, K. Einheiten sind Werkzeug, keine Herkunft.
- Das HUD darf „Mach 2,0“ sagen, weil der Spieler das kennt; die Leute dieser Welt sagen „dreifach Schall“.
- Die **Simulation bleibt ehrlich** und rechnet mit den heutigen Zahlen. Nur die *Texte* sind früh, und die Instrumente sind es auch.

**Das Notizbuch ist das erste Instrument.** Kein Modul, kein Schiffsteil, sondern ein Heft, das der Astronaut mitnimmt. Seiten entstehen aus Beobachtungen: Höhe, Druck, Temperatur, was man sieht, was man daraus schließt. Die ersten Einträge sind banal („in 750 m ist die Luft halb so dicht“), die letzten erschüttern die Welt („der Mond fällt“, „die Sonne verbrennt nichts“). Es ist damit der Anfang des Logbuchs aus [stufen/erkundung.md](stufen/erkundung.md) und der Ort, an dem Wissen zu besseren Instrumenten führt: Wer die Luft versteht, baut ein besseres Barometer; wer die Strahlung sieht, baut ein Zählrohr.

**Die Fahrzeuge dieser Welt** (Vorschlag, Name offen, Frage 28):

| Fahrzeug | Was es kann | Was es nicht kann |
|---|---|---|
| **Hüpfer** (Anfang) | Kapsel, Feuerwerk, Flossen; 2–6 km hoch, zurück per Fallschirm; Barometer, Thermometer, Notizbuch | Karte, Autopilot, Schweben, Fahrwerk, richtiges Steuern |
| **Falke** (später) | 1 900 m/s, Flügel, VTOL, Karte, Autopilot, Landen überall | bauen: Er ist das Schiff, das man bekommt |

**Folgen fürs Spiel (noch nichts gebaut):**

- Ein neues Spiel beginnt im Weltraumcenter (Frage 22) – dort steht als erstes Fahrzeug der **Hüpfer**, nicht der Falke. Das braucht eine Fahrzeugliste, eine Fahrzeugart im Spielstand (Version 7) und Werte je Fahrzeug im Flugmodell ([Abschnitt 5](#huepfer)).
- HUD und Instrumente hängen am Fahrzeug: Der Hüpfer hat keinen Kartenknopf, keinen Autopiloten und keinen Schwebemodus.
- Der **Erkundungs-Test** ([stufen/erkundung.md](stufen/erkundung.md)) läuft zuerst billig mit dem Falken und dem Notizbuch; **„Der Anfang“** (Hüpfer, Fahrzeugliste, Startfahrzeug) kommt danach und **vor** Stufe 7.
- Der Falke kommt nicht durch Punkte, sondern durch ein Ereignis: die erste Bahn oder der erste große Fund. Das ist eine inhaltliche Stufe, kein Grind ([1b](#frontier)).

<a id="schwerluftuniversum"></a>
### 13.10 Die Schwerluft im Universum: wo sie vorkommt und was eine Luft hält

Frage des Spielers (8. Dezember 2026): Gibt es das schwere Gas (~220 u, [13.8](#schwerluft)) nur auf Grünhafen oder überall? Und was ist mit einem Planeten, dessen Luft dieses Gas **nicht** enthält?

**Kurzantwort:** Das Gas ist überall – es ist die Luft dieses Universums, so wie Stickstoff die unsere ist. Was sich unterscheidet, ist nicht das Gas, sondern **wie viel Luft ein Körper halten kann**. Und eine Luft *ohne* das schwere Gas gibt es auf diesen kleinen Körpern nicht: Sie wäre längst fort.

**Ein einziges Verhältnis entscheidet:** λ = R · g · m / (k · T) mit R Radius, g Schwerkraft, m Molekülmasse, T Temperatur der Oberschicht. Ab λ ≈ 16 hält eine Luft Milliarden Jahre, bei λ ≈ 6 etwa eine Million, unter λ ≈ 2 verschwindet sie in Jahrtausenden ([13.6](#luft), [13.8](#schwerluft)).

| Körper | R bei Kopernikus | g | λ (Oberschicht 288 K) | λ (Oberschicht eisig) | Was das heißt |
|---|---|---|---|---|---|
| Grünhafen | 6,35 km | 9,81 | 5,8 | **8,3** bei 200 K | hält rund 10 Millionen Jahre, Vulkane liefern nach |
| Salzlauf | 11,87 km | 5,62 | 5,9 (210 u) | **~13** bei 130 K (210 u) | hält 3 bar – die einzige dichte Luft außer Grünhafen ([13.23](#stand)) |
| Glutstein | 2,69 km | 7 | 1,7 | **1,0** bei 500 K (Boden; oben nicht kälter, [13.12](#luftschichten)) | hält nicht: eine Io-artige Hülle (1 Pa), nur von Vulkanen nachgeliefert |
| Dünenkamm | 4,89 km | 6 | 2,7 | **3,9** bei 200 K | dünn (300 Pa), verliert langsam |
| Dämmer | 1,71 km | 1,4 | 0,22 | 0,7 bei 90 K | **keine stabile Luft**, nur eine Geysir-Hülle |
| Frostkern | 4,15 km | 4 | 1,5 | – | Luft längst fort (in etwa 10 000 Jahren) |
| Kiesel, Wanderer, Brocken | 0,3–1,3 km | ≤ 0,7 | ≤ 0,1 | – | nichts |

**Der Hebel ist die Temperatur oben, nicht die Größe** (wie in [13.8](#schwerluft)): Mit einer **eisigen Oberschicht** – ein schweres vielatomiges Gas strahlt im Infraroten stark und kühlt sich selbst – halten Grünhafen und Dünenkamm ihre Luft; Glutstein mit seinem heißen Boden nicht, er lebt vom Nachschub ([13.12](#luftschichten)). Die Skalenhöhen im Spiel (Glutstein 1 096 m, Dünenkamm 511 m bei „Groß“, also 2 677 m und 1 248 m bei Kopernikus) passen genau zu einem 222 u schweren Gas bei der eigenen Bodentemperatur (500 K und 200 K). Die Daten und die Physik sagen also dasselbe.

**Eine Luft ohne das Schwergas kann es hier nicht geben.** Gewöhnlicher Stickstoff hat bei 15 °C rund 410 m/s (wahrscheinlichste Geschwindigkeit), die Fluchtgeschwindigkeit von Grünhafen ist 353 m/s: Erdluft wäre in Tagen fort ([13.8](#schwerluft)). Damit ein Körper N₂ halten könnte, bräuchte er bei Erdgravitation und 288 K **etwa 90 km Radius** (λ = 10) – das Vierzehnfache von Grünhafen, ein Körper von 180 km Durchmesser; dichter und kälter geht es auch kleiner (siehe unten). So einen gibt es im Standard-System nicht und in keiner Planetengröße des Spiels. Folge: **Kein Körper dieses Systems hat „normale“ Luft, und das ist ein Gesetz, kein Zufall.** Ein so großer Körper wäre ein anderer Ort: dicke, alte Luft, Wetter, vielleicht ein meerbedeckter Riese – ein Ziel für die Inseln ([Fragen 3 und 4](#fragen)) und ein echtes Staunen.

**Was es stattdessen gibt: kurzfristige Hüllen.** Dämmers Dunst ist keine Luft, sondern eine Fontäne aus dem Inneren (wie bei Enceladus und Triton), und an Glutstein reißt die Luft oben ab. Beides sieht man vom Orbit: ein Schweif, ein Dunstmond, ein Verlust, der nie aufhört. Das sind Lockrufe und Messungen zugleich – ein Spektrometer zeigt dasselbe Gas, nur dünner und schneller.

**Woher das Gas kommt (und warum es überall ist):** aus dem Gestein – aber **nicht aus radioaktivem Zerfall**. Die Luft besteht aus **schweren Molekülen** (Schwefel- und Kohlenstofffluoride, im Mittel ~220 u, [13.13](#luftchemie)), die Vulkane zusammen mit Schwefel und Fluorwasserstoff ausgasen. **Radon** (222 u) hat nur zufällig fast dieselbe Masse; es bleibt, was es ist – ein seltenes, radioaktives Spurengas und Warnzeichen in Tälern ([13.8](#schwerluft)). Jeder Körper kann solche schweren Moleküle ausgasen, wenn er Vulkane hat und sie halten kann. Deshalb ist die Schwerluft keine Eigenheit von Grünhafen, sondern **die Luft dieses Universums** – sie steht in jeder Atmosphäre, in unterschiedlicher Mischung.

**Die Mischung unterscheidet sich trotzdem**, auf zweierlei Weise – beides ist Physik:

- **Fraktionierung:** Leichte Anteile gehen zuerst. Ein kleiner, heißer Körper behält nur die schwersten Moleküle. Deshalb wäre die Luft kleiner Körper im Mittel schwerer: **Je kleiner der Körper, desto schwerer seine Luft.** (Die Daten im Spiel rechnen überall mit demselben Gas, 222 u – die Fraktionierung ist Welt, nicht Code, [13.11](#luftspiel).)
- **Geologie:** Was das Gestein ausgast, ist verschieden. Vulkane geben Schwefel- und Chlorverbindungen dazu (Glutstein, wie Io), Leben gibt Sauerstoff (Grünhafen), Methan und organische Nebel kommen aus einem Ozean unter Eis (Dämmer), Staub aus Wüsten (Dünenkamm). Ein **Spektrometer** liest das, und dieselbe Messung ergibt auf jedem Körper ein anderes Bild.

**Die drei Gesetze, die der Spieler entdecken kann:**

1. **Je kleiner der Körper, desto schwerer seine Luft** – zwei Messungen mit dem Spektrometer genügen (sobald die Mischungen in den Daten stehen).
2. **Unter einer Grenze gibt es gar keine Luft** (Frostkern, Kiesel) – und das ist eine Frage wert.
3. **Eine Luft ohne das Schwergas ist in Tagen fort** – deshalb hat kein Körper hier „normale“ Luft; wer eine findet, ist entweder weit von zu Hause oder hat eine Fontäne vor sich.

**Folge für den Generator:** Eine erfundene Atmosphäre muss zu einem Gas von mindestens etwa 150 u passen, sonst ist sie in Jahren fort. Das lässt sich aus den Daten nachrechnen: m = k · T / (H · g), mit H als Skalenhöhe. Vorschlag: eine **Warnung in der Prüfung** (`src/systems/check.ts`, wo schon „unmögliche Systeme“ gemeldet werden): „Atmosphäre: Skalenhöhe H bei g verlangt ein Gas von m u – unter 150 u wäre sie fort.“ Gerechnet wird mit der Bodentemperatur des Körpers (`ground`): Bei Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) kommen so je 222 u heraus, bei Salzlauf (275 K) 210 u, bei Dämmer gar keine Luft.

**Und wenn ein Körper größer, dichter und kälter ist?** (Frage des Spielers, 8. Dezember 2026) – **Ja, dann geht es**, sobald Größe, Dichte und Kälte zusammenkommen. Für Stickstoff (28 u) gilt λ = R · g / (297 · T), R in Metern, T in Kelvin; ab λ ≈ 16 hält eine Luft Milliarden Jahre, ab ≈ 10 einige hundert Millionen ([13.6](#luft)).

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
- **Kohlendioxid ist viel leichter zu halten** (44 u; auf 12 km mit 20 000 kg/m³ bei 90 K wäre λ 47). **Wasserdampf (18 u) bleibt das Sorgenkind** – solche Welten sind trocken oder vereist, ihre Feuchte friert in einer Kältefalle aus (wie bei [13.6](#luft) beschrieben).
- **Was es kostet:** Fluchtgeschwindigkeiten von 900–1 400 m/s und Schwerkraft bis **4,4 g**. Mit dem Falken (1 900 m/s) erreichbar, aber Landen und Starten sind dort eine eigene Kunst – ein solcher Körper braucht ein eigenes Fahrzeug ([Frage 31](#fragen)). Die Luft ist relativ zum Körper dick (Skalenhöhe 640 m bei 10 km Radius, also bis etwa 3 km hoch) – vom Orbit sieht man einen dicken Saum, Wolken, Wetter.
- **Was es bedeutet:** Ist so eine Luft ohne Schwergas da, ist sie **nicht atembar**, solange kein Leben Sauerstoff nachliefert (Sauerstoff ist ein Spurengas, [13.8](#schwerluft)). Eine **bewohnte** Welt mit gewöhnlicher Luft wäre der größte Fund dieses Universums.
- **Wo es so etwas gibt:** nicht im Standard-System (kein Körper erreicht λ 10). Draußen bei den Inseln ([Fragen 3 und 4](#fragen)) oder als äußerer Planet ([Frage 7](#fragen)) – und der Spieler erkennt es sofort: **im Spektrum fehlt die 222-u-Linie.** Die erste Luft, die nicht unsere ist.

**Vorsicht bei der Temperatur** (8. Dezember 2026, beim Nachrechnen aufgefallen): Die Oberschicht muss kalt sein, damit λ groß wird – aber das Gas muss am Boden auch **gasförmig bleiben**. Bei 1 bar gilt:

| Gas | Masse | bleibt Gas ab | λ bei 90 K, 10 km Eisenkern |
|---|---|---|---|
| Stickstoff | 28 u | **77 K** (siedet) | **15,7** – hält |
| Methan | 16 u | 111 K | 9,0 – hält einige 100 Mio a |
| Kohlenmonoxid | 28 u | 82 K | 15,7 – hält |
| Kohlendioxid | 44 u | 195 K | 24,7 – wäre am Boden **gefroren** |
| Wasser | 18 u | 373 K | 10,1 – entkommt trotzdem (und friert aus) |

Also: Eine sehr kalte Welt mit gewöhnlicher Luft wäre kein Erden-, sondern ein **Titan**: dicke Stickstoffluft mit Methan, darunter Methanseen, CO₂ als Eis am Boden, kein Wasser in der Luft. Eine **Kohlendioxid**-Welt müsste dagegen wärmer sein (über 195 K), und dann braucht sie mehr Größe oder Dichte: 16 km mit 10 500 kg/m³ halten CO₂ bei 250 K gerade (λ 16). Beides sind echte Orte, beide sind trocken, und **keiner** ist ohne Leben atembar.

**Gemerkte Idee (8. Dezember 2026):** Solche Körper gehören nicht ins Heimatsystem, aber sie sind ein guter Baustein für **andere Sternensysteme** – als Ziel der Inseln ([Fragen 3 und 4](#fragen)) oder als äußerer Planet ([Frage 7](#fragen)). Dort wären sie der Beweis, dass die Regel gilt und eine Ausnahme kennt.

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
- **Schall 116 m/s** am Boden (γ 1,23, 220 u), mit der Höhe langsamer (65 K je km, Deckel bei 80 K), ohne Luft null (`sound.ts`, mit Test). Mach 1 also bei 116 m/s: der Falke ist über dem Grund **fast immer im Überschall**.
- **Mach-Widerstand** (bis 0,85 unverändert, 1,6 bei Mach 1, 1,25 ab Mach 2), **Knall mit Laufzeit**, **Stoßkegel**, **„Mach“ im HUD** (0.6.47).
- **Auftrieb und Widerstand** aus dem KSP-Würfel: Abriss bei 16°, Nase schlank (0,03), Bauch eine Wand (1,1), induzierter Widerstand; Endgeschwindigkeit Bauch voran 63 m/s, Nase voran 381 m/s – beides aus dem Modell nachgerechnet und stimmig.
- **Luftatmung** 10× sparsamer (Isp 507 → 5 070), Anteil = Luftfaktor, gedeckelt bei 1.
- **Treibstoff:** voll 14 660 kg, leer 10 000 kg, **Δv 1 902 m/s** (nachgerechnet aus Isp 507).
- **Schweben** kostet **rund 590 m/s Δv je Minute** (1 637 kg Treibstoff; mit Luftatmung dieselben 590 m/s, aber 10× mehr Δv im Tank, also 10× länger). Im Plan stand 540 – nachgerechnet sind es 590.
- **Frostkern hat keine Luft:** kein Auftrieb, kein Widerstand, kein Schall, kein Luftatmen – Landen dort ist reine Raketenarbeit.
- **Geräusche anderer Flugkörper** (gebaut in 0.6.48, war ein Fehler: es gab nur den Knall): Motoren und Steuerdüsen anderer Schiffe und Jetpacks kommen **von außen** – leiser, dumpfer und mit Laufzeit (`src/audio/remote.ts`: auf 1 km ein Fünftel so laut, gut 8 s später, die Höhen weg; nichts ohne Luft, nichts über 4 km). Vier Stimmen, nach Entfernung sortiert, links und rechts gepannt. Knall, Aufprall und Explosion anderer Flugkörper laufen über dieselbe Formel, statt wie vorher im Umkreis von 2 km ohne Laufzeit zu knallen. Test in `src/audio/remote.test.ts`.

**Weniger sicher** (entschieden, aber Startwerte): Druck und Dichte der Luft (Vorschlag 0,3 bar, ρ 2,8 kg/m³ – **nicht im Code**), die Skalenhöhen je Körper (450/1 096/511/380 m bei „Groß“, Salzlauf 793), die `drag`-Werte (0,008–0,5), der O₂-Anteil, die Gasmischungen, die Oberschichttemperaturen, die Winde.

**Offen oder falsch im Code** (gefunden beim Durchsehen):

1. ✅ **Kein Wind** (gebaut in 0.6.48): Bis dahin stand die Luft im Planetenbezug still, es gab keine Böen, keine Thermik, keinen Höhenwind. Jetzt bläst jeder luftige Körper ein glattes Feld (`src/physics/wind.ts`): Richtung aus einem Rauschen, Stärke aus den Daten (`wind` m/s am Boden: Grünhafen 8, Glutstein 12, Dünenkamm 6, Dämmer 14), **mit der Höhe stärker** (55 % am Boden bis 130 % oben), mit langsamen Böen und ohne Luft oder über `top` null. Es wirkt auf Auftrieb, Widerstand, Mach und den Windklang; das HUD zeigt „Wind 8 m/s“. Der Wind ist der Grund, warum ein Ballon überhaupt treiben kann. Test in `src/physics/wind.test.ts` (waagerecht, glatt, stärker oben, dreht mit der Zeit, deterministisch, null ohne Luft).
2. ✅ **Temperatur je Körper** (gebaut in 0.6.51, [13.12](#luftschichten)): Jeder Körper hat seine Bodentemperatur (`ground`) und seine eigene Adiabate; heiße Luft schallt schneller (c ~ √T).
3. ✅ **Luftatmung ist bei 1 gedeckelt – und das ist die Physik** (entschieden 8. Dezember 2026, 0.6.51): Dichtere Luft gibt einem luftatmenden Triebwerk mehr **Masse**nstrom und damit mehr *Schub*, aber keinen besseren **spezifischen Impuls**. Der Isp (5 070 s) ist eine Eigenschaft des Triebwerks, nie der Luft; ein Körper mit dichterer Luft als Grünhafen gewinnt also keinen Treibstoff, nur Auftrieb und Widerstand. Test in `fuel.test.ts` (`airThrust(3) === 1`).
4. ✅ **Dämmer** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Dämmers Hülle ist **Staub und Asche**, kein Gas. Der `drag` 0,15 bleibt also, denn Staub entkommt nicht nach Jeans und bremst wirklich; 13.10 gilt weiter (keine stabile Luft), und das Fliegen dort bleibt zäh. Wer dort misst, findet Gesteinsstaub, kein Gas.
5. **Die Daten passen zu einem Gas:** Aus Skalenhöhe, Schwerkraft und der eigenen Bodentemperatur folgt für Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) jedes Mal **222 u**, für Salzlauf (275 K) 210 u. Die Fraktionierung aus 13.10 steht also nicht in den Daten; sie bleibt eine mögliche Feinheit der Mischung. Dämmer käme bei seinen 90 K auf 576 u – auch das sagt: Staub, kein Gas.

**Fliegt der Falke also „wie er soll“?** Im Verhalten **ja**, in den absoluten Zahlen **nein**:

- *Ja:* Schwere Luft heißt hier langsam fliegen, viel Auftrieb, viel Widerstand. Der Falke reißt bei ~56 m/s ab, fliegt waagerecht bei etwa 100 m/s und 5° Anstellwinkel – dabei schon **Mach 0,85** –, ist bei 116 m/s **Mach 1** (Widerstand ×1,6, Knall, Stoßkegel) und bei 232 m/s Mach 2. Bauch voran fällt er mit 63 m/s (kein Absturz, ein Bremsfallschirm), Nase voran mit 381 m/s. Zwischen den Körpern stimmt es ebenfalls: Dünenkamm fliegt sich dünn (Abriss 125 m/s), Glutstein noch dünner (153), Dämmer sehr zäh (35), Salzlauf wie Sirup (19), Frostkern gar nicht.
- *Nein:* Die 2,8 kg/m³ und 0,3 bar werden nicht gerechnet; der Unterschied zwischen den Körpern ist **ein handgesetzter Koeffizient**, nicht aus Druck, Temperatur und Gashülle hergeleitet. Und weil die Dichte absolut nicht gerechnet wird, fliegt sich jede Luft mechanisch wie Grünhafen, nur dünner oder dicker (der Wind kam mit 0.6.48 dazu).

**Was noch fehlt, damit es ganz stimmig ist:** die absolute Dichte aus Druck und Temperatur statt des handgesetzten `drag`. Wind und Dämmers Staub (0.6.48), Temperatur je Körper und die Deckelung der Luftatmung (0.6.51) sind erledigt; es bleibt der Unterschied zwischen „fühlt sich richtig an“ und „ist absolut gerechnet“.

<a id="luftschichten"></a>
### 13.12 Die Luftschichten: Konvektion, Tropopause und Wetter

Durchgerechnet am 8. Dezember 2026 (Frage des Spielers). Zahlen für Kopernikus: R = 6 350 m, g = 9,81 m/s², Gas 222 u, Boden 288 K, **H = 1 099 m** (R/H = 5,8), Druck 0,3 bar (Vorschlag) → Luftsäule p/g = **3 058 kg/m²**, Dichte am Boden **2,78 kg/m³**.

**1. Der Temperaturverlauf im Spiel ist der einer konvektiven Luft.** Die 65 K je km sind genau die **trockenadiabatische** Abkühlung: Γ = g/c_p. Mit c_p = 4k/m (sechs Freiheitsgrade, also ein vielatomiges Gas) kommen **65 K/km** heraus, mit fünf 75, mit sieben 58. Das Spiel rechnet also nicht irgendeine Kurve, sondern die Adiabate – solange die Konvektion reicht, ist der ganze Luftraum Troposphäre.

**2. Wo die Konvektion aufhört.** Zwei Grenzen, die frühere zählt:

- **Strahlungsgrenze:** Konvektion endet, wo die Luft dünn genug ist, dass Wärme direkt ins All strahlt (τ ≈ 1). Die Gesamtdicke hängt nur am Druck und an der Absorption: τ = κ · p/g; mit κ = 0,01–0,02 m²/kg sind das 30–60, und τ = 1 liegt bei **3,7–4,5 km** (3,4–4,1 H).
- **Kondensation:** Die Adiabate erreicht **0 K bei 4,4 km** – vorher muss etwas die Kurve abflachen, und das kann nur das schwere Gas selbst: Es **kondensiert**, gibt Wärme ab, die Kurve wird flacher. Wo, hängt an seiner Siedetemperatur: bei 200 K in **1,3 km**, bei 150 K in **2,2 km**, bei 100 K in **3,0 km**.

**Also ist die Tropopause der Wolkenrand.** Darüber hört die feuchte Konvektion auf, die Wolkendecke strahlt ins All: die Grenze zwischen Wetter und Nichts, sichtbar von unten und von oben.

| Höhe | Was | Temperatur |
|---|---|---|
| 0 – Wolkenrand | Troposphäre, adiabatisch, Konvektion, Wind, Wetter | 288 K bis zum Kondensationspunkt |
| Wolkenrand – 1 R | strahlend, dunstig, kaum Bewegung | fast gleichbleibend, kalt |
| 1 R – 3,8 R | Thermosphäre und Exosphäre, nur Spuren | vom Stern aufgeheizt – **hier entscheidet die Sonne** |
| darüber | All | – |

**Gebaut in 0.6.51:** Jede Atmosphäre trägt jetzt ihre **Bodentemperatur** (`ground`, K: Grünhafen 288, Glutstein 500, Dünenkamm 200, Dämmer 90, Salzlauf 275) und kühlt mit **ihrer eigenen Adiabate** g/c_p ab (65 K/km auf Grünhafen, 47 auf Glutstein, 40 auf Dünenkamm). Der Schall folgt: **116 / 153 / 97 / 65 m/s**. Das Weltblatt prüft, dass die Skalenhöhe der Daten zu kT/(mg) mit der eigenen Temperatur passt (innerhalb 6 %). **Und der Klang folgt der Temperatur** (gebaut in 0.6.52): In einem Gas skalieren *alle* Frequenzen mit der Schallgeschwindigkeit – wie Helium (hoch) und Schwefelhexafluorid (tief) auf der Erde. Der Faktor ist c(Körper)/c(Grünhafen): Grünhafen 1,00, **Glutstein 1,32** (alles klingt höher und dünner), Dünenkamm 0,83 (etwas tiefer), **Dämmer 0,56** (dumpf und tief). Er wirkt auf Motoren, Düsen, Wind, Knall, Aufprall, Explosion und die Stimmen anderer Flugkörper (`Sound.setAir`); nur die Cockpit-Piepser bleiben auf ihrer Tonhöhe, weil sie Elektronik sind. Die Laufzeit (1 km ≈ 9 s bei 116 m/s) war schon vorher temperaturabhängig: auf Glutstein sind es 6,5 s.

**3. Eine Stratosphäre wie bei uns gibt es nicht.** Sie entsteht auf der Erde, weil Ozon UV schluckt und die Luft von oben heizt. Grünhafen hat kaum Sauerstoff ([13.8](#schwerluft)), also keinen Ozonschild: über der Tropopause wird es **nicht wärmer**, außer durch die UV-Strahlung des Sterns ([13.2](#sonne)). Ob der obere Dunst warm oder kalt ist, **entscheidet das Spektrum der Sonne** – und damit, wie schnell die Luft entweicht (13.8: bei 150 K hält sie 90 Mio Jahre, bei 288 K nur 0,6 Mio).

**4. Kühlt das schwere Gas die Oberschicht immer?** Nein, zwei Dinge sind zu trennen:

- **Masse hilft immer:** kleineres H, kleineres λ, längere Haltezeit. Das ist reine Mechanik.
- **Woher die Kälte oben kommt** (Präzisierung 9. Dezember 2026): in erster Linie von der **Kondensation** (Punkt 2) – die Adiabate flacht ab, wo das Gas ausfällt, und darüber liegt die Wolkendecke mit etwa 200 K. Die IR-Aktivität erklärt nur, *dass* diese Oberschicht ihre Wärme loswird. Beides ist nötig, aber die Kondensation ist der Motor.
- **Ein kalter Gipfel** ist keine Folge der Masse, sondern der **Strahlung**. Ein Gas kühlt seine Oberschicht nur, wenn es im Infraroten gut strahlt und das Photosphärenniveau hoch in der Säule liegt. Ein schweres, aber IR-durchsichtiges Gas (Xenon) hätte einen **warmen** Gipfel und verlöre schneller. Unser Gas ist vielatomig, also IR-aktiv – eine Eigenschaft dieses Gases, kein Naturgesetz.
- Es ist eine **Rückkopplung**: schwer und IR-aktiv → kalte Oberschicht → längere Haltezeit. Sie kann kippen, wenn die Sonne oben stärker heizt, als das Gas strahlt.

**5. Der Planet ist thermisch fast einförmig – das Wetter ist senkrecht.** Nachgerechnet:

- **Tag und Nacht:** Die tägliche Eindringtiefe im Boden ist bei 30-Minuten-Drehung nur **15 mm**; in den 10 Minuten Nacht verliert der Boden 234 kJ/m² und kühlt um **6 K**. Die Luftsäule hat 458 kJ/(m²·K) und kühlt in derselben Nacht um **0,5 K**. **Die Nacht ist dunkel, aber nicht kalt.**
- **Waagerecht:** Luft wandert in **33 Minuten** um den halben Planeten (πR = 20 km bei 10 m/s), also in gut anderthalb Tagen. Tag- und Nachtseite gleichen sich aus; Pol und Äquator trennen vielleicht 10–20 K.
- **Senkrecht:** 65 K je km. Die Schneegrenze bei 450 m liegt **29 K** unter dem Meer, die Wolkendecke bei 1,3 km **85 K**. **Das Klima ist eine Höhenlage, kein Breitengrad.**

**6. Stürme gibt es nicht, Bänder schon.** Die Drehung ist schnell (Ω = 3,49·10⁻³/s, Coriolis **48-mal** die Erde), bei 10 km und 20 m/s ist die Rossby-Zahl 0,29 – die Drehung bestimmt die Strömung. Aber eine Troposphäre auf der Adiabate ist **neutral**, und ein neutraler Luftraum kennt keine barokline Instabilität: keine Fronten, keine Tiefs. Was bleibt, sind **zonale Bänder** (Ost–West) wie bei den Gasriesen – bei rückwärts drehendem Grünhafen rückwärts. Der Wind bekommt seit 0.6.50 **zonale Bänder** (Frage 39): etwa zwei Jets je Halbkugel, mit der Drehung, mit Böen – wie bei einem Gasriesen, nicht wie ein Sturm.

**7. Sichtbar ist nur der Dunst, nicht die Exosphäre.** Die **Exobase** (wo die freie Weglänge H erreicht) liegt bei **24 km = 3,8 R** – aber dort ist die Luft so dünn, dass sie nichts streut: unsichtbar. Was man als Saum sieht, ist die Streuung bis etwa **1–2 Skalenhöhen** über dem Boden. Mit dem Chapman-Weg (√(2πRH) = 6,6 km) und einem Streuquerschnitt von 5·10⁻³⁰ bis 2·10⁻²⁹ m² wird der Saum bei **1–4 km über dem Boden unsichtbar**, also bei **1,15–1,6 R**. Das Spiel zeichnet 1,13 R (830 m) – dieselbe Größenordnung, nur etwas knapp. **Empfehlung: 1,25–1,4 R** (etwa 2 km Saum). Die „3,8 R“ sind echt, aber sie sind Vakuum.

**8. Was das für die anderen Körper heißt:**

| Körper | Bild |
|---|---|
| Grünhafen | im Gleichgewicht: Wolkendecke bei ~1,3 km, kalte Oberschicht, hält ~10 Mio Jahre |
| Dünenkamm | dünn und trocken; Gipfel kalt (200 K am Boden, 40 K/km: die Adiabate erreicht den Deckel von 80 K schon bei 3 km), hält lange; Staub statt Wolken |
| Glutstein | **kein Gleichgewicht**: heiße Lava unten, adiabatisch oben → warmer Gipfel (~360 K am Rand der Luft, 2,9 km) → die Luft **leckt** und wird von Vulkanen nachgeliefert. Deshalb ist sie dünn. **Korrektur zu [13.10](#schwerluftuniversum):** „eiskalte Oberschicht“ war falsch gedacht – ein Vulkanplanet mit heißem Boden hat oben keine Kälte, er hat nur Nachschub |
| Dämmer | Staub und Geysire, keine Schichtung ([13.11](#luftspiel)) |
| Frostkern, Kiesel | nichts |

**Alle drei Punkte sind inzwischen entschieden:** Kondensation bei 200 K (Frage 37, gebaut als `deck` 1,2 km), Luftsaum `scale` 1,30 (Frage 38, ~1,9 km sichtbar), Wind als Bänder (Frage 39, gebaut in 0.6.50). Die Höhenleiter dazu steht in Punkt 9.

**9. Was in welcher Höhe ausfällt – die Höhenleiter** (9. Dezember 2026, Fragen des Spielers). Die Adiabate ist 65,5 K/km, und sie gilt nur bis zum ersten Ausfall:

| Höhe | Temperatur | Was dort passiert |
|---|---|---|
| 0 m | 288 K | Meer und Regen; die Luft über dem Meer ist fast gesättigt |
| **~305 m** | 268 K | **Wasser** kondensiert → Wasserwolken und Regen (bei 1 kPa Feuchte schon bei 120 m) |
| **~430 m** | 260 K | Wasser **gefriert** → **Schneegrenze**, die Kältefalle; darüber ist die Luft trocken |
| **~1 055 m** | 219 K | **C₄F₁₀** fällt aus → die **Hauptwolkendecke** (`deck`, 1,2 km) |
| **~1 480 m** | 190 K | **C₃F₈** fällt aus → der **Schleier** (1,6 km); **hier endet die Adiabate** |
| 1,5–6,3 km | 190 → 137 K (strahlend) | dünn, Dunst, Ozonschicht bei ~3,5 km |
| über 6,3 km | – | Exosphäre, unsichtbar, bis 24 km (3,8 R) |

- **Was nie ausfällt:** Sauerstoff (siedet bei 90 K) und CO₂ (Eis bei 128 K – die Luft ist dort oben schon ~180 K warm, weil die Kondensation die Adiabate vorher gestoppt hat). Darum bleibt atembare Luft bis oben.
- **Drei Wolkendecken übereinander:** Wasser bei 0,3 km, C₄F₁₀ bei 1,2 km, C₃F₈ bei 1,6 km. Von unten sieht man zuerst die tiefen Wasserwolken, dann die schwere Decke. **Gebaut in 0.6.56, korrigiert in 0.6.57:** Die tiefe Wasserschicht ist da (`deckLow` 125 bei Groß = 305 m; `clouds.ts` mit dem Modus `water` – feiner, weißer, schwächere Bänder als die schwere Decke, eigener Lichtanteil, **ohne** eigenen Schatten, weil die Decke darüber schon schattet; Test in `clouds.test.ts`). Beim Bauen und Ansehen fielen **drei Fehler** auf (Screenshot des Spielers, 9. Dezember 2026):
- **Die Schicht lag auf dem Boden** (125 m statt 305): `deckLow` wurde beim Skalieren der Größe nicht mitgezogen (nur `scaleHeight`, `top` und `deck` standen in der Liste). Seit 0.6.57 wird es wie `deck` mit `k` skaliert – Test in `standard.test.ts` (305 m und 1 221 m bei Kopernikus).
- **Sie glänzte weiß:** Das eigene Licht war zu stark (0x5a6675 bei 0,75) und wurde vom Glühen am Bildschirm verstärkt. Jetzt hat sie dasselbe gedämpfte Licht wie die Decke (0x2f3a4a bei 0,5) – von unten ist sie grau wie jede Wolke.
- **Der Druck war um die Platzhöhe daneben:** `s.altitude` ist die Höhe **über Grund**, nicht über Seehöhe. Jetzt rechnet die Anzeige wie das Mach aus der Position (`pos − R − seaLevel`): auf dem Landeplatz **0,27 bar**, auf 70 m **0,25 bar** – geprüft im Spiel.
- **Tau gibt es nicht:** Der Taupunkt liegt bei 268 K, der Boden kühlt nachts nur 6 K. Statt Tau: Nebel über dem Wasser und Reif an kalten Hängen.

**10. Wie der Wind mit der Höhe geht** (zweite Frage). Im Code: **Breitenbänder** (zwei Jets je Halbkugel, 14 % Meridiandrift, Böen) und **stärker mit der Höhe** (55 → 130 %), aber keine Auf- und Abwinde. Physikalisch:

- **Die Bänder sind die Hauptsache** (Coriolis 48×, Rossby 0,29, neutrale Troposphäre → keine Fronten).
- **Zellen gibt es, aber schwach:** Der Unterschied Pol–Äquator ist nur 10–20 K (Erde: 40 K), die Meridionalzirkulation ist also schwach. Wegen der schnellen Drehung gibt es dafür **mehr Bänder**, nicht weniger: zwei Jets je Halbkugel sind dieselbe Struktur wie die drei Zellen der Erde.
- **Senkrecht ist es kein Zellenmuster, sondern ein Jet:** schwach am Boden (55 %), am stärksten bei **2–4 km** (über der Wolkendecke, 130 %), darüber wieder weniger. ***Gebaut in 0.6.55:*** Das Profil ist jetzt ein **Jet** – 55 % am Boden, **130 % am Kern bei 0,45 der Luftdicke** (bei Grünhafen ~2,9 km), 85 % oben; glatt am Kern, mit eigenem Test (`heightFactor` in `wind.ts`). Dazu zeigen die Instrumente seit derselben Version **Temperatur** (Statuszeile unten links, neben dem Wind) und **Druck** (oben rechts, unter der Höhe). Die Drücke stehen als `p0` in den Daten: Grünhafen 30 000 Pa, Dünenkamm 300, Glutstein 1 (Io-artige Exosphäre), Dämmer 0 (Staub, keine Luft). **Nur für die Instrumente** – das Flugmodell rechnet weiter mit `drag` und dem Luftfaktor ([13.11](#luftspiel)).
- **Keine Gewitter:** Eine neutrale Troposphäre hat keine CAPE. Thermik gibt es (der Ballon lebt davon), aber keine Fronten und keine Böenwalzen.

**11. Die Schichten darüber** (dritte Frage).

| Schicht | Höhe (Kopernikus) | Was darin gilt |
|---|---|---|
| **Troposphäre** | 0 – 1,2 km | Adiabate, Wind, Konvektion, Wolken, Wetter |
| **Kondensationsdeckel** (Tropopause) | 1,2 – 1,6 km | die Adiabate endet bei ~190 K |
| **Strahlungsschicht** | 1,6 – 6,3 km (1 R) | optisch dünn, Dunst, kaum Bewegung; **Ozonschicht bei ~3,5 km** |
| **Thermosphäre / Exosphäre** | 6,3 – 24 km (1–3,8 R) | Spuren, vom Stern aufgeheizt, **hier entweicht die Luft**; unsichtbar |
| All | über 24 km | Vakuum |

- Das Spiel schneidet die Luft bei **6,3 km = 1,0 R** ab (`top` 2 600 bei Groß) – genau die Grenze zur Thermosphäre. Sichtbar ist nur der Dunst bis ~1,9 km (`scale` 1,30); die **Exobase bei 24 km (3,8 R)** ist echt, aber ein Vakuum.
- **Korrektur zu Punkt 3 oben:** „kein Ozonschild“ galt, als Sauerstoff ein Spurengas war. Mit 15 % O₂ (4,5 kPa) gibt es eine **dünne Ozonschicht bei ~3,5 km** (wo der Druck auf 1/25 gefallen ist) und damit eine *schwache* Stratosphäre – nicht +50 K wie auf der Erde, aber ein paar Kelvin.

<a id="luftchemie"></a>
### 13.13 Woraus die Luft besteht: Moleküle statt neuer Kerne

Frage des Spielers (8. Dezember 2026): Wenn das Gas 222 u schwer ist, ist es dann nicht Radon – und Radon ist radioaktiv (3,8 Tage Halbwertszeit)? Müssten dann nicht die Kerne anders funktionieren, oder gibt es eine ganze Klasse neuer Teilchen – und wenn es stabile superschwere Gase gibt, warum nicht auch superschwere Feststoffe? Dazu: Glutstein und Dünenkamm dürften kaum Luft haben, viel weniger als im Spiel.

**Der Fehler zuerst: Ich hatte Radon als Quelle genannt.** Das war falsch gedacht. Richtig ist: Radon ist nur ein **Vergleich für die Masse** (222 u) und bleibt, was es ist – ein seltenes radioaktives Spurengas aus dem Zerfall von Uran und Thorium, ein Warnzeichen in Tälern ([13.8](#schwerluft)). Als Hauptgas wäre es nach Tagen weg.

**Die Luft besteht aus Molekülen, nicht aus neuen Kernen.** 220 u sind mit gewöhnlichen Atomen leicht zu erreichen:

| Molekül | Masse | gasförmig bei 288 K? | Bemerkung |
|---|---|---|---|
| SF₆ (Schwefelhexafluorid) | 146 u | ja (sublimiert 209 K) | berühmt inert, schwer, stark IR-aktiv |
| XeF₄ | 207 u | ja (sublimiert 390 K) | Edelgasfluorid |
| MoF₆ | 210 u | ja (siedet 307 K) | Übergangsmetallfluorid |
| **C₄F₁₀** (Perfluorbutan) | 238 u | ja (siedet 271 K) | sehr stabil, ungiftig |
| TeF₆ | 242 u | ja (sublimiert 234 K) | |
| S₂F₁₀ (Dischwefeldecafluorid) | 254 u | knapp (siedet 302 K) | Schwefel und Fluor – beides Vulkangase |
| WF₆ | 298 u | ja (siedet 290 K) | das schwerste bekannte Gas |

**Empfehlung: Schwefel- und Kohlenstofffluoride, gemischt, im Mittel etwa 220 u.** Gründe: Vulkane geben genau das aus, was man dafür braucht (Schwefel, Fluorwasserstoff); SF₆ und Perfluorkohlenstoffe sind **chemisch fast inert** – die Luft wäre nicht ätzend, obwohl sie aus Fluor besteht; und sie hat starke Infrarotbanden, also die Eigenschaft, die für den kalten Gipfel gebraucht wird ([13.12](#luftschichten)). Ein Spektrometer sieht eine **S–F-Signatur**, und die Mischung hängt an der Geologie – das ist die Variation aus [13.10](#schwerluftuniversum).

**Kosten, ehrlich gesagt:** Fluor ist im Universum selten (entsteht vor allem in AGB-Sternen, nicht in Supernovae). Eine fluorreiche Kruste ist also eine Besonderheit, aber keine Anomalie – sie erklärt sich über die Geschichte des Körpers (Anreicherung in einer kleinen, differentierten Kruste). Frische Vulkangase sind aggressiv (HF), der Ozean wäscht sie aus; das stabile Molekül bleibt.

<a id="luftmolekuel"></a>
**Welches Molekül es genau ist** (Frage des Spielers, 8. Dezember 2026). Gesucht: ~220 u, bei 288 K gasförmig, bei etwa 200 K kondensierend, IR-aktiv, aus **häufigen** Elementen. Die reinen Edelgase fallen aus (Xe 131 u ist zu leicht, Rn 222 u ist radioaktiv), die Metallfluoride (MoF₆ 210, WF₆ 298) brauchen seltene Metalle. Es bleibt die Familie, die nur **Kohlenstoff und Fluor** braucht – und das ist genau die richtige Antwort:

| Molekül | Masse | Siedepunkt (1 bar) | Siedepunkt bei 0,08 bar | Wolkendecke |
|---|---|---|---|---|
| CF₄ | 88 u | 145 K | – | entkommt (λ 2,3) |
| C₂F₆ | 138 u | 195 K | – | entkommt langsam |
| **C₃F₈** (Perfluorpropan) | **188 u** | 236 K | **~191 K** | **1,6 km** |
| **C₄F₁₀** (Perfluorbutan) | **238 u** | 271 K | **~219 K** | **1,1 km** |
| C₅F₁₂ | 288 u | 302 K | ~262 K | 0,4 km (zu warm) |

**Die Luft ist also ein Perfluorkohlenstoff-Gemisch, im Mittel ~222 u** (68 % C₄F₁₀, 32 % C₃F₈). Zwei Dinge passen dabei von selbst:

1. **Die Wolkendecke wird ein Band, keine Kante:** C₄F₁₀ kondensiert bei ~219 K (1,1 km), C₃F₈ bei ~191 K (1,6 km). Genau die 1,3 km aus [Frage 37](#fragen), aber als Dunstschicht von 1,1 bis 1,6 km – so sehen echte Wolken aus.
2. **Die Fraktionierung erklärt die Masse:** CF₄ (88 u) und C₂F₆ (138 u) sind leicht und längst entkommen (λ 2,3 bzw. 3,6), die schweren Perfluorbutane bleiben. Was heute in der Luft ist, ist die **schwere Schwanzflosse** der ursprünglichen Vulkangase – dieselbe Regel wie in [13.10](#schwerluftuniversum), nur mit Zahlen.

**Und ja: dann ist Fluor in diesem Universum häufig – überall, nicht nur hier.** Das ist **eine** Hintergrundentscheidung, so wie die 1000-fache Gravitationskonstante: Fluor entsteht in AGB- und Wolf-Rayet-Sternen, und in diesem Universum tun sie das reichlich. Damit sind **schwere, flüchtige Verbindungen überall häufig**, und fast jedes System kann schwere Luft haben. Das ist wichtig für den Generator: Sonst gäbe es in den meisten Systemen **keine oder fast keine Atmosphäre**, und die anderen Welten wären langweilig. Die Vielfalt kommt dann aus Schwerkraft, Temperatur und Geologie – nicht aus einem seltenen Element. (In *unserer* Welt ist Fluor selten; hier ist es ein Salz der Kruste.) Folgen, die die Welt färben:

- **Die Kruste ist fluoridisch:** Flussspat (CaF₂) statt Kalk, Kryolith, Fluorapatit; der „Kalk“ der Berge ist ein Fluorid.
- **Der Ozean ist eine Fluorid-Lauge** (Natriumfluorid löst sich gut in Wasser): nicht giftig in kleinen Mengen, aber gewöhnungsbedürftig – die Lebewesen dieser Welt haben einen anderen Umgang mit Halogenen als wir.
- **Andere Systeme haben andere Lüfte:** Wo die Wolke nicht fluorreich war, gibt es keine schwere Luft – dort ist die Atmosphäre dünn oder fort ([13.10](#schwerluftuniversum)). Das erklärt die Vielfalt, ohne dass jedes System eine eigene Regel braucht.


**Damit ist keine neue Kernphysik nötig.** Kein superschweres Isotop, keine Insel der Stabilität, keine neuen Teilchen – nur schwere Chemie.

**Die beiden anderen Wege, und was sie kosten** (beide vom Spieler angedacht):

- **Insel der Stabilität, real in diesem Universum.** Stabile superschwere Kerne (etwa um Z = 114–126, dort, wo sie in unserer Welt nur Minuten bis Jahre leben). Dann gäbe es wirklich superschwere Gase *und* Feststoffe (Dichten 30–40 t/m³), und die Luft wäre ein superschweres Edelgas mit 220 u. **Preis:** Das ist eine *grundlegende* Änderung der Kernphysik, mit Folgen für Kerne, Chemie (relativistische Effekte, unbekannte Bindungen), Geologie und Radioaktivität. Sie wäre die größte Anomalie des Spiels und müsste nach Regel [0](#universum) erklärt werden. **Empfehlung: nicht als Fundament.** Als *späterer Fund* ist sie reizvoll: **ein** stabiles superschweres Nuklid in Spuren im Gestein, das niemand einordnen kann – eine Wissenschaftskette, kein Weltmotor. Die Welt läuft weiter auf gewöhnlicher Physik, und die Ausnahme bleibt eine Ausnahme.
- **Eine Klasse neuer Teilchen** (statt Kerne). **Empfehlung: nein.** Das ist das „Gott war es“ der Physik: Teilchen, die man frei erfinden kann, erklären alles und damit nichts. Sie dürfen als *Vermutung* in einem Text stehen, nie als Mechanik.

**Und Glutstein und Dünenkamm haben fast keine Luft – der Spieler hat recht** (umgebaut, Frage 40). Mit einem einzigen Gas (222 u) und ihren Oberflächentemperaturen folgt:

| Körper | Oberfläche | Skalenhöhe bei 222 u | λ | im Spiel | Bild |
|---|---|---|---|---|---|
| Grünhafen | 288 K | 1 100 m | 5,8 | drag 0,06 | 0,3 bar, im Gleichgewicht (Wolkendecke 1,3 km) |
| Dünenkamm | 200 K | 1 250 m | 3,9 | drag 0,012, 300 Pa | **etwa 1 % von Grünhafen**; die Hülle ist Staub |
| Glutstein | 500 K | 2 680 m | **1,0** | drag 0,008, 1 Pa | **Io-artige Exosphäre**, 10⁻⁵ bar; die Hülle ist Asche und reicht weit (H ist groß, der Druck winzig) |
| Dämmer | ~90 K | Staub, keine Gasschichtung | – | drag 0,15 | Staub (entschieden), Staub-Skalenhöhe ~0,9 km bleibt |
| Salzlauf | 275 K | 1 940 m (210 u) | 6,1 (oben ~13) | drag 0,5, 3 bar | dichte, schwere Luft ([13.23](#stand)) |

**Merksatz:** In diesem System haben **nur Grünhafen und Salzlauf Luft**. Die anderen haben Staub und Asche – ihre Hüllen sehen aus wie Luft, sind aber keine. Damit wird auch das Landen dort zu reiner Raketenarbeit, was [Abschnitt 5](#schiff) ohnehin wollte, und die „dicke Luft“ auf Glutstein war ein **Datenfehler, der mit dem Umbau verschwunden ist** (Frage 40).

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
- **B (Empfehlung): Das System ist alt (Milliarden Jahre), und Kiesel ist ein Neuzugang.** Er wurde vor **weniger als ~10⁵ Jahren** eingefangen – wie Triton bei Neptun, aus einer co-orbitalen Bahn, rückwärts – und ist deshalb noch nicht zum Ring zerfallen. Dafür spricht alles andere: Kiesel ist stark verkratert (ein alter Körper), das Ökosystem ist gereift ([13.4](#leben)), die Luft ist im Gleichgewicht (Nachschub × Verlustzeit, [13.8](#schwerluft)), und die Radioaktivität der Kruste trägt den Vulkanismus seit Milliarden Jahren.

**Die Uhr, die der Spieler ablesen kann:** Kiesel kommt dem Planeten mit **etwa 4 cm je Jahr** näher (die Erde–Mond-Entfernung wächst um 3,8 cm/a – fast dieselbe Zahl, nur andersherum). Mit Laser oder Radar über Jahre gemessen ist das ein echter Fund: „Der Mond fällt." Und die zweite Hälfte der Geschichte steht in Gestein und Aufzeichnungen: Er war vor kurzem noch nicht hier. **Zweite Uhr: die Luft.** Die Luft ist kein Vorrat, sondern ein Fluss: Bei 150 K Oberschicht ist ihre Verlustzeit 91 Mio Jahre ([13.8](#schwerluft)), bei 200 K nur 6,6 Mio. Über 4,6 Mrd Jahre muss also **rund 50-mal die heutige Luftmasse** nachgeliefert worden sein (bei 200 K: einige hundert Mal). Das klingt viel und ist wenig: 3,4·10⁻⁵ kg/m²/a bei 150 K – **ein Zehntel** des irdischen Vulkan-CO₂-Flusses (3,9·10⁻⁴). Vulkane schaffen das leicht. Folge für die Welt: **Die Luft ist jung** – im Mittel nur einige zehn bis hundert Millionen Jahre, jünger als die Wälder. Wer sie misst, misst nicht die Ursuppe, sondern den letzten Ausstoß.


**Antwort auf die Frage nach der Zahl:** Das **System** ist nicht 1, 3, 10, 20, 50 oder 100 Mio Jahre alt, sondern **Milliarden** (4,6 Mrd, wie die Erde) – sonst gäbe es keine Wälder und kein gereiftes Leben. Was die Gezeiten-Uhr datiert, ist **die Ankunft des Mondes: vor weniger als etwa 10⁵ Jahren**. Wer die Uhr auf das System selbst anwendet, landet unter 0,1 Mio Jahren (Geschichte A) und verliert dabei die Biosphäre.

**Offen:** ob es bei Geschichte B bleibt (Empfehlung) oder A gewählt wird – dann müsste [13.4](#leben) neu geschrieben werden (Leben von außen, keine Wälder) – und ob Kiesel wirklich ein Einfänger ist oder ein Überrest eines früheren Rings.

**Was das für die Kernfrage bedeutet:** Ich würde die Luft auf **Moleküle** stellen (13.13) und die Kernphysik in Ruhe lassen. Dann bleibt das Universum eines, das man nachrechnen kann – mit wenigen Anomalien (rückwärts drehender Planet, Sonne ohne Fusion), die jeweils eine Erklärung haben.

<a id="fahrplan"></a>
## 14. Weltenbau-Fahrplan (Wunsch des Spielers, 8. Dezember 2026)

Nach der Atmosphäre ist der Weltenbau noch nicht zu Ende – er fängt jetzt erst richtig an. Der Spieler will **deutlich mehr Weltenbau**, bevor Forschung gebaut wird (Regel [0](#universum)). Das ist der Fahrplan; jede Zeile wird ein eigener Abschnitt in 13, mit Rechnung und Weltblatt-Prüfung, wo es Zahlen gibt.

| # | Thema | Leitfragen | Wohin |
|---|---|---|---|
| 1 | ✅ **Geologie** (erledigt: [13.15](#geologie) und planetar [13.17](#planetengeologie)) | Plattentektonik gibt es bei 6 km Radius nicht – wie entstehen Ketten, Vulkane, Becken? (Ein-Platten-Modell wie Mars und Io?) Wie alt ist die Kruste, wie schnell erodiert sie (Regen, Wind, steile Abkühlung)? Wo liegen Erze, Fluorit, Lava, Geysire? Was treibt den Kern (171 MPa, ganz flüssig)? Warum dreht Grünhafen rückwärts? | 13.15 |
| 2 | ✅ **Biologie und Ökologie** (Teil 1 „Die Bedingungen“ und Teil 2 „Kreislauf, Zonen, Netze“ 9. Dezember 2026, [13.4](#lebenbedingungen) / [Ökologie](#lebenoekologie)) | Wer lebt im Meer (Riffe), an Land (Wälder), in der Luft? Nahrungsketten bei 20-Minuten-Tagen; Photosynthese mit dem Spektrum dieser Sonne; Wachstum (Jahresringe in 59-Minuten-Jahren, Holz in Tagen?); wie viele Arten trägt die Insel; wo steht der Mensch? | 13.4 erweitern |
| 3 | **Geschichte des Systems** | Aus welcher Wolke kam es (AGB-angereichert, fluorreich, [13.13](#luftmolekuel))? Wanderung der Planeten, Resonanzen, Gürtel, Ringfels' Ringe, der Wanderer (woher?), Kiesels Einfang vor < ~10⁵ Jahren, die Anomalie Grünhafens (Einschlag? Gezeiten?); planetare Geschichten je Körper (Glutstein: junge Lava? Frostkern: Ozean unter Eis?) | 13.16 |
| 4 | ✅ **Langzeitstabilität** (gebaut 9. Dezember 2026, [13.19](#langzeit)) | Von der Entstehung **bis heute** gedacht (Korrektur des Spielers): Hill-Abstände heute 8,5–10,5 mutual Hill-Radien (das alte System lag bei 1,8–2,3), ruhig (e ≈ 0); Kiesel bei 0,81 r_H nur rückwärts stabil, noch außerhalb der Roche-Grenze (22,3 km); Ringe jung; Glutsteins Metallseen als erstarrte Vergangenheit; **Befund: die Sonne kann 4,6 Mrd Jahre nicht brennen** (Frage 50) | 13.19 |
| 5 | **Gesellschaft und Technik** | Zehntausende auf 294 km²: Ordnung, Bildung, Schrift, Werkzeug, Wissenschaftsstand; wer fliegt, wer zahlt, wer entscheidet; die Raumfahrt als Handwerk ([13.9](#anfang)); das Notizbuch als Kulturtechnik | 13.5 erweitern |
| 6 | **Raumfahrt-Technik** (13.19) | Vom Feuerwerk zur Bahn (Isp 507 s, Fluorid-Chemie): Was ist der Treibstoff, was der Oxidator? Werkstoffe (Fluorid-Korrosion!), Kühlung, Lebenserhaltung, Funk (c = 300 km/s, also Laufzeit), Navigation mit Tabellen, Stationen, später der Sternenantrieb | 13.18 |
| 7 | ✅ **Kosmische Geschichte und Universum** (geschrieben 9. Dezember 2026, [13.21](#weltall)) | Wo steht das System: Leiter der Körper mit G = 1000× (Gasriese < 1 690 km, Brauner Zwerg 1 690–33 700 km = metallischer Wasserstoff, Stern > 33 700 km), die Wolke, die Scheibe, Theia, die Einfänge – und was draußen ist (Frage 53) | 13.21 |

**Reihenfolge-Vorschlag:** 1 → 3 → 4 → 7 → 2 → 5 → 6. Grund: Geologie und Geschichte legen fest, *was* es gibt; die Stabilität sagt, was bleibt; Biologie hängt an Geologie und Klima; Gesellschaft und Technik zuletzt, weil sie auf allem anderen aufbauen. Der Spieler kann die Reihenfolge ändern – das ist sein Plan.

**Regel bleibt:** Jede Antwort mit Zahlen kommt ins Weltblatt (`src/world/sheet.test.ts`); jede Anomalie braucht eine Erklärung, sonst wird sie eine offene Frage (Abschnitt 12).

<a id="systemgeschichte"></a>
### 13.16 Geschichte des Kopernikus-Systems

Wunsch des Spielers (8. Dezember 2026): erst die Geschichte, und darin zuerst **warum Grünhafen rückwärts dreht** und **woher der Mond kommt**. Seine Vorschläge: ein früher Theia-artiger Einschlag, ein eingefangener Mond, dazu vielleicht ein chaotischer Vorbeiflug eines Sterns. Die Zahlen sagen: **es waren zwei Ereignisse, nicht eins** – und das ist beweisbar.

**1. Die Wolke (vor 4,7 Mrd Jahren).** AGB/Wolf-Rayet-angereichert und fluorreich ([13.13](#luftmolekuel)), klein und dicht. Die Sonne ohne Fusion ([13.2](#sonne)) bleibt das eigene Rätsel dieser Welt.

**2. Die Anomalie (vor ~4,6 Mrd Jahren): ein schiefer Einschlag.** Der Spin-Drehimpuls ist 2,75·10²⁰ kg·m²/s (Trägheit 7,9·10²²); eine Umkehr braucht das Doppelte. Ein Körper von **~1,9 km Radius** (2,9 % der Masse, etwas größer als Kiesel) bei ~500 m/s (1,4× Fluchtgeschwindigkeit) liefert genau das.
- **Energie: 2,2·10¹⁹ J, knapp 10 % der Bindungsenergie.** Das klingt gewaltig, schmilzt aber nur **~4 m** der Oberfläche – der Körper ist klein, die Wärme verteilt sich. **Kein Magmaozean**, eine Biosphäre hätte überlebt. 10 % der Impaktormasse als Ejekta wären eine **~13 m dicke Schicht** (bei 2 700 kg/m³) über den ganzen Planeten: eine Markerschicht, die man im Gestein findet.
- **Derselbe Einschlag kippt die Achse** um 22,5° – Neigung und Rückwärtsdrehung sind bei einem schiefen Einschlag **ein einziges Ereignis** (wie Uranus, wie die Venus-Erklärung).
- **Der Mond entstand dabei nicht.** Ein Mond aus der Trümmerwolke wäre alt, liefe **im Äquator** – Kiesel steht 22,5° schief, das kann keine Scheibe – und hätte die Milliarden Jahre nicht überstanden: innerhalb des synchronen Radius fällt ein Mond in ~10⁵ Jahren herein, außerhalb wandert er hinaus und geht verloren ([13.14](#alter)). **Der Himmel war die meiste Zeit leer.**

**3. Kiesel (vor weniger als ~10⁵ Jahren): ein Einfang, kein Kind des Planeten.** Drei Belege: die **Bahnneigung von 22,5°** gegen den Äquator; die **Gezeitenuhr**, die ihn erst seit weniger als ~10⁵ Jahren so nah sieht; und seine **fremde Zusammensetzung** (er passt nicht zur Kruste Grünhafens).
- **Die 22,5° sind keine Koinzidenz, sondern ein Beweis:** Kiesel läuft praktisch in der **Bahnebene des Systems** (1,5–3,5° Neigung, wie die Planeten) – und weil Grünhafens Achse um 22,5° gekippt ist, steht seine Bahn *automatisch* 22,5° gegen den Äquator. Ein Mond aus einer planetaren Scheibe liefe dagegen exakt im Äquator. Er kam also aus der Ebene des Systems, nicht aus einer Scheibe um den Planeten.
- Wie es geht: Aus dem **Gürtel** (2 075–2 187 km) käme ein Brocken mit rund 400 m/s, Grünhafen läuft 841 m/s – **etwa 440 m/s relativ**, bei nur 168 m/s Fluchtgeschwindigkeit in Kiesels Abstand (28,1 km): Der Gürtel-Einfang ist unmöglich. Kiesel kommt aus einer **co-orbitalen Bahn** (fast gleiche Geschwindigkeit wie Grünhafen), rückwärts eingefangen, und zwar auf ungefähr seiner heutigen Bahn – die Gezeitendrift hält am synchronen Radius an, er kann also nicht von dort gekommen sein. Schwer ist die **Fast-Kreisbahn** – ein Körper, der in 28 km hereinkommt, stürzt meist ab. In 4,6 Mrd Jahren passiert das Glück einmal. Kiesel ist also ein **Besucher** – und er fällt weiter (rund 4 cm/a, [13.14](#alter)); Eis, poröser Stein und ein Alter unter ~10⁵ Jahren bleiben.

**4. Der Sternenvorbeiflug: als *Frühgeschichte*, nicht als Mond-Ursprung.** In diesem Mini-System (Bahnen 204–5 990 km, Geschwindigkeiten 237–1 284 m/s) richtet ein naher Vorbeiflug **verheerend** viel an: die Planeten hätten ihre niedrigen Neigungen (1,5–3,5°) nicht behalten. Ein Vorbeiflug, der einen Mond einfängt, rührt das ganze System um. Als **frühe** Geschichte ist er aber wertvoll: Er könnte die Kleinheit und die Trümmer erklären (die Wolke wurde von außen gestört, der äußere Teil ging verloren, der Gürtel ist, was übrig blieb). Das bleibt **offen** (Frage 45) und braucht Spuren statt Behauptung.

**5. Was der Spieler davon findet** (Lockrufe, keine Erzählung): die **Ejekta-Schicht** (~13 m) im Gestein mit fremder Isotopensignatur; **Kiesels fremde Zusammensetzung** im Spektrometer; die **4 cm/a**, mit Laser gemessen; und die **leere Vergangenheit** – keine alten Gezeitenaufzeichnungen im Gestein, keine Mondlegenden in der tiefsten Schicht. Der Mond ist neuer als die Fossilien.

**Offen:** Frage 45 (Gürtel-Fragment oder Vorbeiflug?), Frage 46 (wie alt ist die Ejekta-Schicht, und war es der einzige Einschlag?).

<a id="geologie"></a>
### 13.15 Geologie: Woher die Wärme kommt – und wie sie sich äußert

Wunsch des Spielers (8. Dezember 2026), mit einer scharfen Frage: Die Luft braucht über 4,6 Mrd Jahre **stetigen** Vulkanismus (13.14: rund 50 Luftmassen). Woher kommt die Energie – **ohne Kiesel**, der die meiste Zeit nicht da war?

**Die Bilanz.**

| Quelle | Was sie liefert | Reicht sie? |
|---|---|---|
| Bildungswärme | 1,4 W/m² nach 100 000 a, **0,44 nach 1 Mio**, nach 10 Mio Jahren praktisch null (nur wenn der Körper heiß entstand – die Gravitation allein gibt ~40 K, die Anfangshitze braucht kurzlebige Isotope wie ²⁶Al) | nein: nach ~1 Mio Jahren weg (R²/κ = 1,3 Mio a) |
| Gezeiten (Kiesel) | ~5 kW, praktisch **0** – und die meiste Zeit gab es keinen Mond | nein |
| **Gezeiten (Sonne)** | **~0,23 W/m²** (1,2·10⁸ W, 2,7× Erde), dauerhaft: die Sonnengezeit bremst die Rückwärtsdrehung, die Gezeit der schweren Luft treibt sie zurück – ein Gleichgewicht wie bei der Venus (Weltannahme, [13.25](#modellgrenze)) | **ja, teilweise** – eine Quelle, die nicht versiegt |
| **Radioaktivität** | bei Erd-Krustenkonzentration nur 0,012 W/m² – **aber skalierbar** | **ja**, wenn sie stark genug ist |

**Also ist die Radioaktivität nicht der Nachbrenner, sondern der Motor** (Korrektur zu [13.8](#schwerluft)). Für eine 4,6 Mrd Jahre alte Welt mit Vulkanen braucht es **0,7–1,0 W/m²**; die Sonnengezeit liefert davon ~0,23, die Radioaktivität den Rest – also **40–65-mal die Konzentration der Erdkruste** (U ~110–170 ppm, Th ~400–600 ppm, K ein Vielfaches):

| Wärmestrom | Zentrum | was daraus folgt |
|---|---|---|
| 0,5 W/m² (23×) | 1 346 K | nur der Kern schmilzt, Silikat bleibt fest – knapp zu kalt |
| **0,72 W/m² (41×)** | **1 812 K** | **Eisen schmilzt genau** – der Kern ist flüssig, wie [13.8](#schwerluft) es braucht |
| 1,0 W/m² (64×) | 2 405 K | Silikat schmilzt bis 3 km Tiefe: ein Magmaozean unter dünner Haut |

Die Dosis dabei: **10–30 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260 – dort leben Menschen). Also: eine **Hochstrahlungswelt**, in der man lebt, aber nicht sorglos. Insgesamt setzt der Planet 360–510 MW um; über 4,6 Mrd Jahre ist das **5·10²⁵ J**, neun Millionen Kelvin mal seine Wärmekapazität – die Wärme ist reichlich da, sie muss nur heraus.

**Der Aufbau: ein Pizzaofen.** Wärme fließt hier **leitend** (bei 6 km Größe konvektiert nichts Ordentliches: die Rayleigh-Zahl bleibt klein). Der Temperaturverlauf ist deshalb fast eine Gerade vom Kern zur Oberfläche: bei 0,72–1,0 W/m² liegt die Silikat-Schmelze bei **1,5–3 km Tiefe**, darüber eine feste Haut, darunter ein **Magmaozean**, in der Mitte ein **flüssiger Eisenkern**. Die Haut ist dünn – darum ist der Vulkanismus *überall* möglich, wo sie reißt, und die Luft wird seit Milliarden Jahren nachgeliefert.

**Wie sich das äußert (die zweite Frage).**

- **Keine Plattentektonik.** Bei 6 km Radius gibt es keine Subduktion, keine Faltung, keine Plattengrenzen. Vulkane liegen **nicht** an Grenzen, sondern an **Rissen** – und Risse entstehen, wenn die Haut beim Abkühlen schrumpft.
- **Schrumpfung statt Gebirgsbildung:** 1 700 K Abkühlung ergeben **1,7 % kleineren Radius = 108 m**. Das klingt wenig, ist aber eine globale Spannung: **Runzelrücken** von einigen zehn Metern (wie Merkurs Lobate Scarps) und Risse, durch die Magma aufsteigt.
- **Die „Ketten“ im Gelände sind Vulkanreihen und Runzelrücken.** Wo ein Riss die Haut öffnet, sitzen die Vulkane in einer Linie (wie die isländische Riftzone) – das erklärt, warum die Berge im Gelände als Ketten erscheinen und nicht als einzelne Kegel; die höchsten Gipfel (bis 620 m) sind **Schildvulkane und Lavaplateaus**, keine gefalteten Berge.
- **Becken sind dünne Kruste.** Wo die Haut dünn ist, sackt sie isostatisch ab – dort liegen die **Meere** (42 % Wasser, [13.4](#leben)); die Inseln sind die dickeren Stellen.
- **Heiße Quellen, Geysire, Solfataren.** Wasser trifft die Hitze: Hydrothermalquellen am Meeresboden (der beste Ort für den Ursprung des Lebens), Geysire an Land, **Solfataren mit Schwefel und Fluorid** – das ist die Quelle der Luft ([13.13](#luftmolekuel)). Auch **Frostkern** hat darunter einen Ozean mit Quellen (13.4), obwohl seine Oberfläche Eis ist.
- **Ruhig, nicht feurig.** Die Sonnengezeit heizt stetig (~0,23 W/m²), aber ohne die Wucht von Io: die Aktivität ist *stetig und bescheiden* – genug für die Luft, zu wenig für ein Schlaraffenland aus Lava. Das passt zum Bild einer stillen Welt.
- **Die Ejekta-Schicht von 13.16** (~13 m) ist auf den Hochländern längst erodiert; in den Becken liegt sie als **Markerschicht** – dort findet man sie.

**Offen:** Wie schnell erodiert es (Regen, Wind, steile Hänge)? Wie alt ist die Oberfläche (die Haut ist dünn, also jung – aber die Inseln tragen Wälder)? Ist die Haut eine Platte oder viele Schollen? Und: reicht 40–65× Kruste für die Dosis, oder braucht es eine Abschirmung durch die Atmosphäre (die schwere Luft hilft: 0,3 bar sind 3 058 kg/m², also ~3 m Wasser oder ~1,1 m Gestein)?

<a id="planetengeologie"></a>
### 13.17 Geologie der anderen Körper

Wunsch des Spielers (8. Dezember 2026), nach [13.15](#geologie). **Klarstellung 10. Dezember 2026:** 0,72 W/m² bleibt die **Weltkonstante** für alle Körper – sie ist der Wert, bei dem Eisen im Kern schmilzt, und das braucht die ganze Welt (ein Magnetfeld überall). Die Gezeitenwärme der Sonne (~0,23 W/m²) kommt bei Grünhafen *dazu*, sie ersetzt nichts. Damit sind die Kerntemperaturen der anderen Körper nicht zu senken – die frühere Sorge war unbegründet. Dieselbe Rechnung für jeden Körper: Dichte aus g und R (mit der 1000-fachen Konstante), Abkühlzeit R²/κ, Wärmestrom 0,72 W/m² (wie auf Grünhafen), Zentrumstemperatur und was daraus folgt. **Monde tragen nirgends** – es gab fast immer keinen; die **Sonnengezeit** heizt aber Grünhafen (~0,23 W/m², [13.15](#geologie)) und vor allem Glutstein.

| Körper | R | g | Dichte | Oberfläche | Zentrum | was daraus folgt |
|---|---|---|---|---|---|---|
| Grünhafen | 6 350 m | 9,81 | 5 526 | 288 K | 1 812 K | Haut 1,5–3 km über Magmaozean, Vulkanismus ([13.15](#geologie)) |
| **Glutstein** | 2 687 m | 7,0 | **9 320** | **500 K** | 1 145 K (ohne Gezeiten) | silicatisch fest, aber die Sonnengezeit (~41 m) walkt ihn: Gezeitenwärme, Lava lokal; **eisenreich** (Kern eines größeren Körpers) |
| **Dünenkamm** | 4 885 m | 6,0 | 4 394 | 200 K | 1 372 K | knapp unter der Schmelze: wenig Vulkanismus; trocken |
| **Frostkern** | 4 152 m | 4,0 | 3 446 | 150 K | 1 146 K | **Eisschale ~376 m über einem Ozean** (k·ΔT/q), Geysire = die Schornsteine |
| **Ringfels** | 7 386 m | 5,0 | 2 422 | 110 K | 1 880 K | außen tot und verkratert, innen warm: ein kleiner Kern kann teilweise flüssig sein; Ringe = Trümmer eines zerbrochenen Mondes |
| **Dämmer** | 1 710 m | 1,4 | 2 929 | 90 K | 500 K | Methanseen oben, **Wasser-Ozean darunter** (wie Titan) |
| **Kiesel** | 1 343 m | 0,7 | 1 864 | 288 K | ~310 K | porös, **steinig** (Trümmerhaufen), alt und verkratert: ein Gürtelstück ([13.16](#systemgeschichte)) |
| **Wanderer** | 733 m | 0,1 | **488** | ~200 K (Eis kühlt; Gleichgewicht 180–390 K) | ~200 K | ein fluffiger Komet (echte Kometen: 300–600) |

**Glutstein: der eisenreiche Ofen.** 9,3 t/m³ – dichter als jeder normale Stein, also ein **Kern**: der Überrest eines größeren, differenzierten Körpers, dessen Mantel verloren ging. Aus der Radioaktivität allein läge sein Zentrum bei 1 145 K, unter der Silikatschmelze; dazu kommt die Sonnengezeit (~41 m Hub – er dreht in 14,6 min gegen ein 16,6-min-Jahr), die ihn walkt: Lava tritt dort aus, wo Risse sie holen (Vulkanreihen wie auf Grünhafen, aber seltener), und die Luft (**Exosphäre**, 13.12) ist sein Ausgasen, das sofort wieder leckt.
- **Die „Lavaseen“ sind kein Silikat – sie sind Metall, und dann passt 800 K genau** (Idee des Spielers, 8. Dezember 2026): Zinn schmilzt bei **505 K**, Wismut 545, Blei 600, Zink 693 – alle bei 800 K **flüssig**. Auf einem eisenreichen Körper (9,3 t/m³) ist das die natürliche Folge: unten ein Eisenkern, darüber eine **Metallschmelze**, und darauf schwimmen **Schollen aus Silikatschlacke** wie Schlacke auf flüssigem Eisen. Kein Temperaturwechsel, keine Datenänderung: die 800 K stimmen, die Meere sind flüssig, das Gestein ist fest, und die Exosphäre ist ein **Metalldampf** (Zink hat bei 800 K rund 10⁻³ bar Dampfdruck) plus Schwefel. Wer dort landet, sinkt in flüssiges Metall statt zu verbrennen – die Hitze allein (527 °C) macht es trotzdem zu keinem Ort für einen Spaziergang. **Frage 48 ist damit beantwortet: weder A noch B, sondern C.** *Nachtrag 9. Dezember 2026:* Die Metallseen sind die **Vergangenheit** – für 800 K brauchte Glutstein eine dicke Treibhausluft, die ausleckte; heute sind es 500 K und **flüssiger Schwefel** ([13.19](#langzeit)).

**Dünenkamm: eine ausgetrocknete Welt.** Dichte 4,4 t/m³ (Stein), Zentrum 1 372 K (knapp unter der Schmelze) – also *wenig* Vulkanismus, keine Luft, kein Wasser. Damit ist der Sand ein Rätsel: **Ohne Wasser und bei dünner Luft (Faktor 0,20) kann Verwitterung heute kaum Sand machen.** Die Erklärung: Dünenkamm war **einmal nass**. Die Dünen sind die Betten **toter Flüsse**, die Rinnen und Schotterfächer sind erhalten, der Sand ist alt. Ein Ort, an dem man die Vergangenheit liest – ein Lockruf ohne ein einziges Instrument.

**Frostkern: 376 Meter Eis über einem Ozean.** Die Radioaktivität (0,72 W/m²) treibt durch die Eisschale (k = 2,2 W/mK) einen Wärmestrom, der bei 150 K Oberfläche und 273 K Wasser genau **376 m** Eis trägt. Der Ozean ist global und flüssig, die **Geysire** aus 13.4 sind seine Schornsteine. Ohne Luft gibt es keine Winderosion – **aber die Geysire erodieren** (Hinweis des Spielers, wie Enceladus): Der zurückfallende Eisstaub legt die Oberfläche neu aus. Rechnung: Wenn nur **5 %** des Wärmestroms als Dampf entweicht (0,036 W/m², 2,8 MJ/kg), sind das 0,4 kg/m²/a – **0,4 m je 1 000 Jahre, 400 m je Million Jahre**. Die Oberfläche wird also **alle paar Millionen Jahre neu gepudert**, in der Umgebung der Schornsteine viel schneller: **keine alten Krater, eine junge, helle Oberfläche** – und früher, als es mehr sprühte, noch mehr davon. Genau das Gegenteil von „uralt“, und der Widerspruch löst sich: die Erosion ist *vertikal*, nicht seitwärts.

**Ringfels: ein Planet mit Trümmergürtel.** Dichte 2,4 t/m³ (Gestein mit Eis), keine Luft, verkraterte Hochländer, innen noch warm (~1 880 K im Zentrum). Seine Ringe sind die **Trümmer eines zerbrochenen Mondes** – derselbe Schicksalstyp, der Kiesel bevorsteht ([13.14](#alter)): Was hier schon passiert ist, passiert auf Grünhafen in einigen Millionen Jahren. Die Schäfermonde halten die Ränder, der Lückenmond die Teilung.

**Dämmer: Titan mit zwei Meeren.** 90 K an der Oberfläche, Methanseen oben (flüssig bei 90 K ✓), darunter bei 500 K im Kern **flüssiges Wasser** – die Geysir-Hülle ([13.10](#schwerluftuniversum)) kommt aus dem Wasser-Ozean, nicht aus dem Methan. Zwei Flüssigkeiten, zwei Kreisläufe, ein kleiner Mond.

**Kiesel und Wanderer: die Kleinen erzählen die Geschichte.** Kiesel mit 1 864 kg/m³ ist porös und **steinig** (ein Trümmerhaufen) – kein Kind Grünhafens, sondern ein **eingefangenes Gürtelstück** ([13.16](#systemgeschichte)), alt und verkratert, weil er nie eine Luft hatte, die ihn glättet. **Und darum hat er keinen Schweif** (Frage des Spielers): Wäre er eisig, wäre das Eis bei Grünhafens Sonnenabstand nicht zu halten – es sublimiert so viel, wie das Sonnenlicht verdampfen kann, rund **4 400 kg/m²/a** (~5 m Eis im Jahr), ein Kilometer Eis wäre in **~200 Jahren** weg (und hätte vorher einen Kometenschweif gemacht). Kiesel ist **heute Stein** (das Eis ist weg – wie und wann, steht in [13.18](#frostgrenze)), der Wanderer ist **Eis**: das ist der ganze Unterschied zwischen einem Gürtelstück und einem Kometen. Der Wanderer mit **488 kg/m³** ist ein echter Komet: fluffiger als Kork, ein Haufen Eis und Staub, der beim Sonnenvorbeiflug einen Schweif bekommt.

**Der äußere Gasriese (geplant, Frage 7).** Er kommt hinter Ringfels – und die Physik grenzt ein, *was* für einer es sein kann. Ein **Wasserstoff**riese ist hier unmöglich: λ = R·g·m/(kT) mit m = 2 u, g = 10 m/s², R = 30 km und 120 K ergibt **0,6** – die Hülle wäre in Tagen fort. Es braucht also ein **schwereres Gas** und einen **großen Körper**: Bei R = 100 km, g = 28 m/s² und 150 K hält ein Gas von **~9 u** (Methan, Deuterium) mit H = 5 km und **λ = 20** sicher. Das ist ein **Mini-Neptun**: 200 km Durchmesser, eine sichtbar dicke Hülle (H/R = 5 %, also ein weicher Rand wie bei Jupiter), **zonale Bänder** ([13.12](#luftschichten)) – aber aus Methan, nicht aus Wasserstoff. Er wäre der große Bruder des Systems: 16-mal größer als Grünhafen, 2,9-mal so schwer am Boden, und der einzige Körper, dessen Hülle man schon von weitem *fliegen sieht*. **Nachtrag 9. Dezember 2026: so geht es nicht.** m = g·R²/G = **4,2·10¹⁸ kg** – 83-mal die alte und 83 % der neuen Sonne. Der Plan hatte λ geprüft, aber nie die Masse. Mit der ×100 ist der äußere Planet ein **Wasserplanet** (2× Grünhafen, 11,9 km, 50 % Wasser) – kein Mini-Neptun, sondern ein Ozean unter schwerer Luft; die Zahlen stehen in [13.23](#stand).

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

*Die Spalte „Prosa“ ist der Stand vom 9. Dezember 2026 – die Daten sind inzwischen nachgezogen: Glutstein 500 K (0.6.54), Ringfels 110 K (0.6.59, Weltblatt [3](#zahlen)).*
| Gürtel | 2 075–2 187 km | 134–138 K | – | eisig ✓ |

**Was das heißt:** Glutstein kann **nicht 800 K** haben – für 800 K müsste er auf 62 km Bahn (die Sonne hat 24,4 km Radius) oder eine Venus-artige Treibhauslufthaben, die er als leckende Exosphäre nicht halten kann. Das trifft die Metallschmelzen aus [13.17](#planetengeologie): Bei **440–500 K** sind Zinn (505 K) und Wismut (545 K) fest. Aber es gibt eine bessere Lösung, und sie ist *einfacher*: **Schwefel schmilzt bei 388 K und siedet bei 718 K** – bei 450–500 K ist er **flüssig**. Glutsteins Meere sind also **flüssiger Schwefel** (wie die Schwefelseen in irdischen Vulkankratern), die Kruste ist Silikat, und der Name kommt von Farbe und Hitze (227 °C am Boden), nicht von sichtbarem Glühen (das beginnt erst bei 798 K).

**Entschieden (Frage 49, 9. Dezember 2026):** Die drei Datenwerte sind an die Bahnen gezogen – **Glutstein 500 K** (Schwefelseen, Schall 153 m/s, H 2 677 m, λ 1,0), **Dünenkamm 200 K** (kalte Wüste wie der Mars, Schall 97 m/s, H 1 248 m, λ 3,9 – es hält seine dünne Luft knapp), Ringfels 110 K (nur Prosa). Umgesetzt in 0.6.54. **Glutstein hatte früher Metallseen** – wie das zusammengeht, steht in [13.19](#langzeit).

<a id="langzeit"></a>
### 13.19 Langzeitstabilität: von der Entstehung bis heute (und weiter)

Korrektur des Spielers (9. Dezember 2026): Stabilität ist nicht nur die Zukunft. Nach dem Formen der Planeten ist die Zukunft die Zeit, in der sie sich bis zur Gegenwart entwickeln – 4,6 Mrd Jahre. Die Frage lautet also: **Was haben diese Jahre aus dem System gemacht, und was werden die nächsten tun?** Und die Antwort steht in der Gegenwart: Jede heutige Eigenschaft ist ein Beweis über die Vergangenheit.

**1. Die Bahnen sind eng – und die Gegenwart beweist, dass sie ruhig waren.** Im alten System (bis 0.6.58: Sonne 5,0·10¹⁶ kg, GM 3,36·10⁹) waren die Planeten schwer gegen ihren Stern (Grünhafen wog 12 % der Sonne), die Hill-Abstände knapp:

| Paar | Abstand | Hill-Radien (mutual) | Verhältnis |
|---|---|---|---|
| Glutstein–Grünhafen | 58,6 km | 25,9 km | **2,3** |
| Grünhafen–Dünenkamm | 112,4 km | 59,9 km | **1,9** |
| Dünenkamm–Frostkern | 146 km | 79,5 km | **1,8** |

Die Faustregel für Milliarden Jahre ist Δ ≳ 3,5 mutual Hill-Radien (TRAPPIST-1 liegt bei 3–6); das alte System lag mit **1,8–2,3** darunter. Heute (Sonne ×100, Bahnen ×4,642, [13.23](#stand)) liegen die vier inneren Paare bei **8,5–10,5**, Ringfels–Wasserplanet bei 5,4; der eigentliche Hebel war das Massenverhältnis (R7, [13.22](#stabilitaet)). Dazu sind die Bahnen beinahe kreisrund (e ≈ 0) und die Neigungen liegen unter 3,5°. **Die Gegenwart ist der Beweis:** Wäre das System je gestört worden, stünden die Bahnen heute exzentrisch. Also waren die 4,6 Mrd Jahre **ruhig** – die Scheibe hat die Exzentrizität früh gedämpft, und danach kam nichts mehr. Dieselbe Ruhe liest man am Gürtel: 112 km breit bei 2 075–2 187 km (5 % der Bahn) – ein gestörter Gürtel wäre dick.

**2. Was die Gegenwart über die Vergangenheit sagt** (das ist der Kern dieser Frage):

- **Glutsteins gefrorene Metallseen** (Frage 49, entschieden): Heute 500 K und Schwefelseen, aber für flüssiges Zinn (505 K), Wismut (545 K) und Blei (600 K) brauchte es **800 K und mehr**. Die Sonne gibt bei 204 km Bahn nur 440 K – also hatte Glutstein damals eine **dicke Treibhausluft** (SO₂, ein Vulkanplanet wie die Venus). Über ~10⁹ Jahre ist sie **ausgeleckt** (λ = 1,0 heißt: Haltezeit 10⁸–10⁹ Jahre), das Treibhaus brach zusammen, die Temperatur fiel auf 500 K, und die Metallseen **erstarrten**. Die Geologie bewahrt die Reihenfolge: dunkle Metall-Ebenen (erstarrt) unter gelben Schwefelseen (heute). Das ist die Geschichte, die man im Gestein liest – nicht in der Zukunft.
- **Kiesel**: Er läuft **rückwärts** (seit 0.6.40) – und das ist nicht beliebig, sondern **notwendig**: Vorwärts laufende Monde sind nur bis etwa 0,5 Hill-Radien stabil, rückwärts laufende bis ~0,85 (wie Jupiters rückläufige Monde). Kiesel sitzt bei **0,81 r_H** – nur rückwärts kann er dort sein. Er liegt noch **außerhalb der Roche-Grenze** (28,1 km gegen 22,3 km), aber innerhalb des synchronen Radius (31,9 km): **Sein Ende steht schon in der Gegenwart** – er sinkt um rund 4 cm im Jahr, erreicht die Roche-Grenze in ~6·10⁴ Jahren (bei k₂/Q 10⁻⁵; steifer 6·10⁵–6·10⁶) und wird zum Ring ([13.14](#alter)).
- **Ringfels' Ringe sind jung**: Staub zerfällt in ~10⁷ Jahren, die Ringe brauchen einen Nachschub – ein Zerfall vor kurzem, passend zur späten Akkretion aus [13.16](#systemgeschichte). Dämmer (Staubmond) lebt von demselben Nachschub.
- **Die Luft ist jung** (13.14): 50-mal die heutige Masse in 4,6 Mrd Jahren, Haltezeit 91 Mio Jahre bei 150 K – wer sie misst, misst den letzten Ausstoß, nicht die Ursuppe.
- **Der Gürtel ist eisig** ([13.18](#frostgrenze)): Er ist seit der Entstehung außerhalb der Frostgrenze geblieben – die Bahnen sind nicht gewandert.

**3. Der Befund, der nicht passt: die Sonne kann nicht 4,6 Mrd Jahre brennen.** (Zahlen korrigiert am 9. Dezember 2026 – in der ersten Fassung stand hier 0,72 W/m², das ist Grünhafens **innere** Wärme, nicht die Sonne.) Die Sonne gibt bei Grünhafen **2 229 W/m²** (1,64× Erde, aus 288 K bei Albedo 0,3), also 6,35·10¹⁵ W. Über 4,6 Mrd Jahre sind das **9,2·10³² J**. Ein Körper von 5,04·10¹⁸ kg hat als Gravitationsenergie aber nur 4,2·10²⁵ J – das reicht **208 Jahre**. Es fehlt der Faktor 2·10⁷, und keine irdische Quelle hilft (Rechnung in [13.20](#sonneantrieb)). **Die Sonne ist damit die dritte Anomalie des Systems** (neben G = 1000× real und Grünhafens Rückwärtsdrehung) – oder das System ist jung, was allem anderen widerspricht.

**Vorschlag (Frage 50):** Die Sonne als **erklärte Anomalie** führen (die Weltgesetze sind nicht die unseren – das ist die Prämisse des Spiels) und ihr einen Namen geben; das Alter des Systems kommt dann aus den Steinen (Radioaktivität, [13.15](#geologie)) und dem eisigen Gürtel, nicht aus der Sonne. Alternative: die Sonne ohne Fusion als **kaltes Restlicht** deuten – dann müsste sie über die Zeit dunkler werden, und die Frostgrenze wanderte nach innen (Grünhafens Luft würde ausfrieren) – das wäre eine Geschichte für die ferne Zukunft, nicht für die Gegenwart.

**4. Die nächsten Milliarden Jahre (kurz):** Kiesel sinkt in ~6·10⁴ Jahren unter die Roche-Grenze → ein Ring um Grünhafen für ~10⁷ Jahre. Die Ringe von Ringfels erneuern sich, solange Brocken nachkommen. Der Gürtel bleibt ruhig, solange nichts ihn stört – und das System hat keine Riesenplaneten, die wandern könnten. Der Wanderer verliert bei jedem Vorbeiflug Eis (13.17) und ist in einigen Tausend Umläufen aufgebraucht. Die Sonne bleibt, was sie ist: eine Anomalie, die freundlich genug ist, Leben zu erlauben.

<a id="sonneantrieb"></a>
### 13.20 Was die Sonne antreibt – und warum keine irdische Antwort reicht

Frage des Spielers (9. Dezember 2026), nachdem [13.19](#langzeit) den Energiebedarf ausgerechnet hatte. Er hatte recht: **die Sonne als Anomalie ist keine Verlegenheit, sondern die einzige Antwort, die die Zahlen zulassen.** Erst die Zahlen sauber (in 13.19 standen falsche):

- **Sonnenkonstante bei Grünhafen: 2 229 W/m²** (aus 288 K bei Albedo 0,3: S = 4σT⁴/(1−A)) – 1,64× die Erde.
- **Leuchtkraft: 6,35·10¹⁵ W** (S · 4πd², d = 476 100 m) – mit der ×100-Sonne seit 0.6.59.
- **In 4,6 Mrd Jahren: 9,2·10³² J.**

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

**Entschieden (Frage 51, 9. Dezember 2026 – Idee des Spielers): der Körper ist ~20 km, darüber liegt die leuchtende Schale bei 20–24,4 km.** Sie *ist* die Photosphäre: optisch dünn, 5 000 K, 2,4 % Emissionsgrad – und darum erscheint die Sonne im Spiel mit 24,4 km genau richtig. Der Körper darunter ist innen kühler (seine Haut sieht ~1 650 K, weil die Schale auch nach innen strahlt), die Schale liefert das Licht. Zwei Folgen: Das Licht ist **kein Schwarzkörperspektrum, sondern ein Linienspektrum** des verdampften Gesteins (Fe, Si, O) – die Farben dieser Welt sind *andere* als unsere, und Pflanzen müssten auf *diese* Linien geeicht sein ([13.4](#leben)). Und die 24,4 km sind keine Zeichnung, sondern ein physikalisches Maß.

**E = mc² – und was ein schwarzes Loch leisten könnte (Idee des Spielers).** *Nachtrag 9. Dezember 2026: Die Rechnung war mit der irdischen Lichtgeschwindigkeit gemacht. Hier ist c = 300 km/s ([13.1](#licht)) – und das ändert alles.*

Die Ruheenergie der Sonnenmasse ist mit c = 300 km/s nur **4,5·10²⁹ J**. Gebraucht werden 9,2·10³² J – **rund das 2 000-fache der ganzen Sonne**. Mit der echten Lichtgeschwindigkeit wären es 4,5·10³⁵ J, und der Bedarf ist dann **0,20 %** davon.

| Weg | mit c = 300 km/s | Urteil |
|---|---|---|
| **Vernichtung** (100 %) | 1,0·10²² kg = **2 030 Sonnenmassen** | ✗ (die Sonne hat 1) |
| **Schwarzes Loch, Akkretion** (5,7 %) | 1,8·10²³ kg = **36 000 Sonnenmassen**, 1 234 t/s | ✗ |
| **Hawking-Strahlung** | für 6,4·10¹⁵ W bräuchte es **0,24 g** – die leben ~10⁻⁹ s | ✗ (c⁶ im Zähler) |
| **viele kleine Löcher** | sie verschmelzen, gleiche Rechnung | ✗ |

**Das ist ein starkes Ergebnis, kein Rückschlag.** Bei irdischem c war die Sonne „nur" ein Regelungsproblem (0,2 % der Masse reicht; offen ist, was die Umsetzung regelt). Bei c = 300 km/s ist die Sonne **energetisch unmöglich aus sich selbst**: Ihre ganze Masse-Energie deckt nur ein Zweitausendstel dessen, was sie seit 4,6 Mrd Jahren ausgibt. Ein schwarzes Loch, das die fehlende Energie liefern sollte, müsste 36 000 Sonnenmassen verschlingen – sein Schwarzschild-Radius (~270 km) wäre größer als Glutsteins Bahn.

**Die Energie kommt also nicht aus der Sonne.** Sie muss von außen kommen – aus etwas, das 2 000-mal mehr liefert, als in der Sonne steckt.

**Was das heißt (Frage 54):** Bei echtem c (Frage 55) ist die Energie erklärt – 0,2 % der Masse-Energie, und ein schwarzes Loch könnte sie tatsächlich liefern. Offen ist nicht der *Brennstoff*, sondern die **Regelung**: Etwas hält die Sonne 4,6 Mrd Jahre *gleichmäßig* am Brennen. *Das* ist die Anomalie – nicht ihr Vorrat.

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

**Die Geschichte des Systems in fünf Schritten** (die Gegenwart ist der Beweis, [13.19](#langzeit)):

1. **Die Wolke** war AGB-angereichert – daher der Fluorreichtum der Luft ([13.13](#luftmolekuel)) und die Radioaktivität der Kruste (40–65×, [13.15](#geologie)).
2. **Die Scheibe** formte innen Glutstein, Grünhafen, Dünenkamm und Frostkern, draußen den Gürtel; die Frostgrenze lag bei 1 366 km ([13.18](#frostgrenze)), also ist der Gürtel eisig.
3. **Der Theia-Einschlag** kippte die Achse auf 22,5° und drehte Grünhafen rückwärts ([13.16](#systemgeschichte)).
4. **Der Mond kam später** (< ~10⁵ Jahre, rückwärts, aus einer co-orbitalen Bahn, [13.14](#alter)); **Ringfels' Ringe** sind jung.
5. **Der Wanderer** ist ein Komet von außen – und **die Sonne ist der Ausreißer**: kein Stern, sondern ein Glutkörper. Die eigentliche Geschichte des Systems ist die eines **gescheiterten Sterns**, um den sich Planeten gebildet haben.

**Was draußen ist (entschieden, Frage 53 – vorläufig).** Der nächste Stern liegt bei **9,5·10¹¹ m** – rund 2·10⁶ Grünhafen-Bahnen oder 1,6·10⁵ Wasserplaneten-Bahnen ([13.29](#nachbarschaft)) –, Licht braucht bei 300 km/s **37 Tage**. Mit 250 m/s wären es **120 Jahre**; interstellar wird das Spiel also erst mit einem Sternenantrieb (Fahrplan 6). Ein sonnenähnlicher Stern dort hat **+4,2 mag**, und nur etwa 12 Sterne sind heller als +6: ein **spärlicher Himmel** aus wenigen schwachen Punkten, ohne Milchstraße. Das ist ausdrücklich **vorläufig und leicht änderbar**: Die Zahl sagt sonst fast nichts aus, aber sie hält das System an einem Ort im Universum fest.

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
- **R2 Umläufe:** 4,6 Mrd Jahre sind **4,1·10¹³ Umläufe** – 8 900-mal mehr als die Erde, und chaotische Diffusion wird um genau diesen Faktor verstärkt.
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

> **Nicht der Abstand ist der Hebel, sondern das Massenverhältnis** (R7). Und weil die Bahnen mit M^⅓ wachsen, kostet die Lösung **keine Sekunde Spielzeit**: Sonne ×100, Bahnen ×4,642, Umlaufzeiten unverändert. Geprüft mit sechs Planeten über 10⁴ Umläufe (max e 0,031) und als Phasen-Ensemble (0,029–0,035) – Einzelheiten in [13.23](#stand).

**Was daraus für die Körper folgt.** Kiesel passt (R4: 0,806 r_H, nur rückwärts, neu, fallend – [13.14](#alter)); der Wanderer bleibt ein Neuzugang (R5); **Dämmer muss rückwärts laufen** ([13.24](#aussenguertel)); und die Kleinplaneten des Außengürtels überleben *innen* nur in Resonanzen, weil die Hill-Skala so eng ist.

**Die Energie hängt nicht an der Stabilität** (Frage 54). Der Bedarf ist *spezifisch*: 1,83·10¹⁴ J/kg = **2 032·c²** (bei c = 300 km/s) = 2,2-mal Uranspaltung. Ein schwererer Stern hilft kaum – die Leuchtkraft muss als a² mitwachsen, das Verhältnis steigt nur mit M^⅓. **Der Schuldige ist c:** mit 3·10⁸ m/s sind es **0,20 %** der Sonnenmasse, mit 300 km/s **203 200 %**. Alle Zahlen in [13.20](#sonneantrieb). **Offen: Frage 55 (c) und 56 (was die 0,20 % umsetzt).**

<a id="stand"></a>
### 13.23 Das neue Kopernikus-System (Stand 10. Dezember 2026)

**Die Skalierung – gebaut in 0.6.59.** Eine Ursache, fünf Folgen:

| Was | Wert | Warum |
|---|---|---|
| **Sonne ×100** | 5,03·10¹⁸ kg | R7: mit 12 % Sonnenmasse war Grünhafen kein Planet, sondern ein „binäres System mit Anhang" ([13.22](#stabilitaet)). Die Verdopplung von ×50 auf ×100 **bezahlt genau den doppelt so schweren Wasserplaneten** – sein m/M bleibt 0,0024 |
| **Bahnen ×4,642** | Grünhafen 476 km … Ringfels 3 398 km | 100^⅓: die **Umlaufzeiten bleiben exakt** (59-Minuten-Jahr, 20-Minuten-Tag) |
| **Leuchtkraft ×21,5** | L = 6,35·10¹⁵ W | Sonst fiele die Einstrahlung um 4,642² = 21,5, und Grünhafen läge bei 134 K. Die Sonnenkonstante bleibt 2 229 W/m² |
| **Sonnenradius ×2** | 24,4 km | „mehr Luft nach oben": Planet/Sonne fällt von 0,52 auf 0,26, die Scheibe misst 5,9° |
| **Ringfels ×1,59** | 4,09·10¹⁵ kg, Radius ×1,26 bei gleicher Schwere (5 m/s²) – die Masse wächst damit ×1,26² = ×1,59, die Dichte fällt auf 2 422 kg/m³ | R7 erlaubt mit der ×100 **1,2·10¹⁶ kg** (m/M ≲ 2,4·10⁻³), doppelt so viel wie mit der ×50; der größere Hill-Radius (220 km) gibt Dämmer und den Ringen Platz |

**Zwei Korrekturen**, beide aus dem Durchrechnen der Zusatzwünsche entstanden und beide auch für die ×50 gültig:

- **Die Leuchtkraft skaliert mit dem Quadrat des Bahnfaktors, nicht mit ihm selbst.** Hier stand „×3,684 leuchtkräftiger, T sinkt auf 4 600 K"; damit läge Grünhafen bei **207 K** – schon die eigene Zeile „sonst 150 K" verlangt ×13,57. Richtig: **L ∝ Bahnfaktor²** (×50: 4,0·10¹⁵ W, ×100: 6,35·10¹⁵ W).
- **Der Stern bleibt 5 000 K.** Die leuchtende Schale ist optisch dünn, ihre Temperatur ist frei; die Leuchtkraft kommt aus dem **Emissionsgrad** (2,4 % bei 24 km), nicht aus der Temperatur. Das Linienspektrum (Fe, Si, O – die grüne Pflanzenfarbe aus [13.4](#lebenoekologie)) bleibt damit unangetastet.

**Was daraus folgt.**

- **Die Temperaturen bleiben** (der Sinn der Skalierung): 288 / 440 / 199 / 153 / 108 K, Wasserplanet 81 K.
- **Die Abstände wachsen auf 8,5–10,5 mutual Hill-Radien** (×50: 6,6–8,3; heute 1,8–2,3). Die ×100 hilft doppelt: die Bahnen wachsen ×1,26, die gegenseitigen Hill-Radien aber nicht.
- **Die Einflussbereiche (SOI) schrumpfen um 26 %** und liegen dann *innerhalb* des Hill-Radius – fürs Spiel die konservativere Wahl. SOI und Hill-Radius sind ohnehin fast dasselbe (Verhältnis 0,8–0,96, nur der Wanderer 0,5): Grünhafen 32,1/34,8 km, Ringfels 197/220, Kiesel 2,8/2,9. Folge für den Bau: **Glutsteins Luft endet jetzt bei 2,9 km** statt 5,4 (der Check verbietet Luft über den Einflussbereich, und der ist nur noch 6,0 km groß) – bei 1 Pa spürt das niemand.
- **Kiesel bleibt fast:** Der Hill-Radius ist unverändert (34,8 km; Kiesel steht bei 0,806 r_H), aber die **Einflussbereiche** schrumpfen um 26 % – und der Prüfcheck will den Mond innerhalb des Planetenbereichs. Er kreist deshalb bei **28,1 km** (11 500 statt 12 000 Groß), ein Jahr von 24,8 min statt 26,4; a ×4,642 und (m/M)^⅓ ×0,215 heben sich für den Hill-Radius auf. Auch an seiner *Stabilität* ändert keine Schraube etwas: Drehung unter 24,8 min ließe ihn steigen, und weil er schon nahe am Rand (0,85 r_H = 29,6 km) sitzt, wäre er in ~17 500 Jahren gestrippt; näher heran fällt er nur schneller. Eine dauerhaft stabile Bahn bräuchte Drehung < 12 min (Tag 10 min) und 17 km Abstand – eine andere Welt.
- **Die Bahngeschwindigkeiten** ×4,642 (181 → 840 m/s).
- **Der Preis:** bei 24,4 km Radius ist die Sonne **82 500 kg/m³** dicht (Innendruck ~0,6 TPa) – ein entarteter Rest, kein Gestein. Wer 6 600 kg/m³ will, nimmt **R = 56 km**; das ist die einzige offene Stellschraube.

**Die Stabilität** ([13.22](#stabilitaet)). Der Hebel ist das **Massenverhältnis** (R7), nicht der Abstand. Die n-Körper-Prüfung zeigt es hart: das alte System zerfällt in **zehn Umläufen** (e bis 269), das ×50-System bleibt über **10⁶ Umläufe** ruhig (e schwingt 0,0004–0,025, keine Bahnkreuzung, Energie 10⁻⁶). Das sind 2 160 Jahre Simulationszeit – kein Beweis, aber der **Trend fehlt**, und mehr gibt diese Methode nicht her. Die ×100 wurde mit sechs Planeten über 10⁴ Umläufe geprüft (max e 0,031, unten).

**Kiesel** ([13.14](#alter), [13.16](#systemgeschichte)). Er bleibt, wo er ist; nur seine Herkunft muss neu erzählt werden. Mit der ×100 laufen Gürtel und Grünhafen ~400 und 841 m/s – die Relativgeschwindigkeit ist **~440 m/s**, mehr als doppelt so viel wie die Fluchtgeschwindigkeit von 168 m/s an Kiesels Bahn: **ein Gürtelstück ist nicht mehr einzufangen.** Ein Auswurf scheidet ebenfalls aus – er käme aus der Äquatorebene (22,5° gegen die Ekliptik, Kiesel läuft *in* der Ekliptik) und liefe vorwärts. Es bleibt ein **co-orbitaler Körper** (Hufeisenbahn, fast gleiche Geschwindigkeit), eisig, bei einer langsamen engen Begegnung rückwärts eingefangen.

**Der äußere Wasserplanet** ([13.17](#planetengeologie), [13.18](#frostgrenze)). Der „Mini-Neptun" dieses Universums ist keine Gashülle, sondern **Wasser**:

| | 2 × Grünhafen, 50 % Gestein / 50 % Wasser |
|---|---|
| Masse / Radius | 1,185·10¹⁶ kg / **11,87 km** (Kern 6,35 km) |
| Dichte / Schwere | 1 694 kg/m³ / **5,62 m/s²** |
| Ozean | **5,5 km tief**, ~380 bar am Grund |
| λ (137 K) | Luft **13,0** (Grünhafen 5,8), CO₂ 2,6, N₂ 1,6, H₂O 1,1, NH₃ 1,0 |

Ein Gas-*Mantel* bleibt unmöglich (λ ≥ 20 verlangt m/R ≥ 1,7·10¹², bei dieser Masse also höchstens 7 km Radius – kaum mehr als der Felskern), und eine *reine* Wasserwelt wäre luftleer – ohne Gestein kein Vulkanismus, also keine Gasquelle. Der Felskern unter dem Ozean ist deshalb keine Konzession, sondern die Bedingung.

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

**Die Zusammensetzung ist erzwungen, nicht gewählt.** Bei v_esc = 365 m/s bleibt nur das Schwere: λ = **6,7** für C₃F₈ auf 15 km, aber nur **1,6 für CO₂** und 1,0 für N₂ – die leichten Gase blasen ab. Die Luft ist also **fluorkohlenstoff-dominiert wie die Grünhafens** (mittlere Masse ~210 u), mit CO₂ und N₂ als Spuren, die nachgeliefert werden müssen.

**Und darum ist die ganze Luft das Treibhaus.** Bei 81 K T_eff ergibt der Venus-Faktor (737/232 = 3,18) **258 K**, ein etwas stärkeres Profil **275 K**: kein Spurengas-Knopf, die 3 bar selbst halten den Ozean flüssig. **Die Welt hat ihr Meer, weil ihre Luft dick ist – nicht weil sie nah an der Sonne steht.**

**Und sie verliert sie trotzdem.** Energiebegrenzt (F_EUV 10⁻⁴–10⁻³ W/m²) sind das 0,45–4,5 kg/s, über 4,6 Mrd Jahre **690–6 900 Atmosphären** – die Luft ist nur **10⁶–10⁷ Jahre alt** und wird laufend nachgeliefert. Zum dritten Mal dasselbe Muster ([Sauerstoff](#lebenoekologie), Sonnenenergie, jetzt die Luft eines ganzen Planeten): **ein Strom, kein Vorrat.** Und weil das Schwere bleibt, wird sie mit der Zeit schwerer – die Hülle von heute ist der Rest einer dickeren.

**Ringe.** Die Roche-Grenze liegt bei **3,0 R** (35,5 km), weit draußen, weil der Planet mit 1 694 kg/m³ leicht ist. Die Ringe stehen bei **3,6–6,2 R** (42,7–73,6 km), mit einer Lücke bei 5,2–5,45 R (61,7–64,7 km, an Perles 2:1-Resonanz), 30 m dick, 15° gegen die Bahn geneigt; sie liegen außerhalb des synchronen Radius (38,4 km) und wandern langsam nach außen. Umläufe 33–74 min.

**Drei Monde** (frei gewählt, alle drei mit Einflussbereich größer als ihr eigener Radius):

| Mond | Bahn | Radius | Umlauf | Charakter |
|---|---|---|---|---|
| **Perle** | 3,3 R (39 km) | 150 m | 29 min | innen am Ringrand, fast über einem Punkt stehend – die „schwebende Perle" |
| **Muschel** | 7,0 R (83 km) | 200 m | 89 min | außen am Ringrand, der Hirt, mit Rillen wie eine Schale |
| **Schaum** | 12 R (142 km) | 260 m | 3,3 h | ein eingefangener Eiskörper, der einzige unregelmäßige |

**Radioaktivität: als Antrieb unmöglich, als Charakter richtig.** Für einen Ozean bei 173 K bräuchte der Kern 51 W/m², bei 273 K 315 W/m² – das wären **7,6 % bzw. 47 % der Planetenmasse in Uran** (U/Th liefert 10⁻⁴ W/kg). Was geht: **0,1 % Uran = 0,67 W/m² = 7,7× Erdwärmefluss** (10⁵-fach irdische Konzentration) – ein geologisch wilder Körper, dessen Vulkanismus die Luft nachliefert. Und weil ²³⁵U vor 4,6 Mrd Jahren zu ~25 % angereichert war, war der Kern in seiner Jugend ein **natürlicher Reaktor** (Oklo) – passend zum actinidenreichen Reservoir, aus dem auch das Fluor der Luft stammt ([13.13](#luft)).

**Ammoniak entweicht – und wird zu Stickstoff.** Mit 17 u ist es so leicht wie Wasser (18 u): λ = 1,0 bei 137 K, 1,5 bei 90 K. Geschützt wird es allein von der Kältefalle, und die muss **kälter als ~90 K** sein:

| Kältefalle | 130 K | 110 K | 90 K |
|---|---|---|---|
| Verlust | 21 t/m²/a | 0,12 t/m²/a | 7·10⁻⁵ t/m²/a |

Auf einem 273-K-Ozean liegt die Falle bei ~130 K – **Ammoniak ist dort in 10⁵–10⁶ Jahren fort**, photolysiert zu N₂ + H₂. Auf einem *kalten* Körper (≤ 120 K, wie Dämmer) bleibt es. Zwei Folgen: als Frostschutz auf dem Wasserplan ist Ammoniak nur **Spurengas mit Nachschub** – oder man akzeptiert eine **N₂-Luft** (wie Titan und Erde sie haben); und **Ammoniak ist die Transportform des Stickstoffs**, der in diesem Universum Gestein ist ([13.4](#lebenoekologie)). Die Rechnung ist hart: ein Ozean mit 20 % NH₃ (gefriert bei 200 K) bräuchte **8 % der Planetenmasse in Stickstoff**, 10⁵-mal die irdische Häufigkeit. **Der Frostschutz ist billiger als der Stickstoff.**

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

Zwei Regeln für den Neuen: **Δ ≥ 3,5 mutual Hill-Radien** und **Periodenverhältnis ≥ 5 % weg von jeder kleinen Zahl** (R3 aus [13.22](#stabilitaet)) – bei 1,96 bricht es ein, bei 1,84 und 2,12 nicht. Das doppelte Gewicht kostet nur ~30 % mehr Anregung (0,037 statt 0,028 bei halber Masse). **Nicht eine Glücksstelle.** Sechs verschiedene Startsätze (Phasen und Neigungen verschoben, je 3 000 Umläufe): max e **0,033 / 0,034 / 0,035 / 0,032 / 0,035 / 0,029**, keine Bahnkreuzung, engste Annäherung 271–273 km, Energie 2·10⁻⁶. Das Ergebnis hängt **nicht** an der Startkonfiguration.

Der lange Lauf bei 5,99 Mio km (10⁴ Umläufe, 1,27·10⁸ Schritte) bestätigt es: max e **0,031**, keine Kreuzung, engste Annäherung 274 km, Bahnwanderung ≤ 2,1 %, Energie 4·10⁻⁷ – die Exzentrizitäten **schwingen**, ohne Trend.

**Offen.**
- **Frage 55 (c):** Mit c = 300 km/s ist die Energie der Sonne kategorisch unmöglich (203 200 % der Masse); mit c = 3·10⁸ wird daraus ein Wirkungsgrad von 0,20 %, der Wind thermisch, α normal. **Empfehlung: echtes c.**
- **Frage 56:** Was setzt die 0,20 % um? **Bewusst nicht ausmodelliert** ([13.25](#modellgrenze): Enge 1, Reichweite 3 – die Zahl steht, der Mechanismus ist Kulisse).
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

**Die Oortsche Wolke – und wie man sie *nicht* simuliert.** Der nächste Stern steht bei **9,5·10¹¹ m** (≈ 2·10⁶ Grünhafen-Bahnen, ≈ 1,6·10⁵ Wasserplaneten-Bahnen, [13.29](#nachbarschaft)). Der Hill-Radius der Sonne gegen einen gleich schweren Nachbarn ist 0,69 × der Abstand; die Wolke reicht damit bis ~0,3–0,7 des Sternabstands, und ihre äußersten Bahnen dauern **5·10⁴ bis 2·10⁵ Jahre** (bei uns Millionen Jahre – hier ist alles kleiner). Sie ist **nicht isoliert**: der nächste Stern ist weniger als 1,5 Hill-Radien entfernt.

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

Die Modelle dieses Plans sind eine winzige Teilmenge dessen, was die Wissenschaft rechnet, diese wieder eine Teilmenge dessen, was mit beliebig viel Rechenzeit auszurechnen wäre, und selbst das nur ein Teil dessen, was eine „Theorie von Allem“ wüsste. Also wird **ausgewählt** – nach der [Regel der Enge](#universum): *eng × weit* wird gerechnet, *locker und schmal* wird notiert und dann aufgehört.

| Thema | Enge | Reichweite | Entscheidung |
|---|---|---|---|
| **G = 1000×** (die Wurzel) | 5 | 5 | ausmodelliert ([13.8](#schwerluft)) |
| **Größe Kopernikus** (12,7 km) | 5 | 5 | ausmodelliert ([3](#massstab)) |
| **Schwere Luft** (λ erzwingt ≥ ~90 km Körper) | 5 | 5 | ausmodelliert ([13.10](#schwerluftuniversum)) |
| **Stabilität** (zerfällt in 10 Umläufen) | 5 | 5 | ausmodelliert ([13.22](#stabilitaet)) |
| **Tag 20 min / Jahr 59 min** | 5 | 4 | ausmodelliert – *neu: keine Jahreszeiten, siehe unten* |
| **Sonnenmenge** (0,20 % der Masse in 4,6 Mrd a) | 4 | 5 | ausmodelliert als **Zahl** ([13.23](#stand)) |
| **Sonnenmechanismus** (welcher Prozess) | 1 | 3 | **bleibt offen** – bewusst (Frage 56) |
| **Temperaturen, Frostgrenze** | 4 | 4 | ausmodelliert ([13.18](#frostgrenze)) |
| **Roche-Grenze, synchroner Radius** | 5 | 3 | ausmodelliert (Ringe, Kiesel, Perle) |
| **Luft des Wasserplaneten** (3 bar, λ ≥ 7) | 4 | 4 | ausmodelliert ([13.23](#stand)) |
| **Alter seiner Luft** (10⁶–10⁷ a) | 4 | 3 | ausmodelliert als **Fluss** |
| **Gürtel: Resonanzen** | 4 | 3 | Modell ja, Einzelkörper nein ([13.24](#aussenguertel)) |
| **Kiesels Herkunft** | 1 | 2 | **aufgehört** (co-orbital notiert) |
| **Ringe: Alter und Quelle** | 1 | 2 | **aufgehört** (jung, Nachschub) |
| **Entstehung der Monde** | 1 | 2 | **aufgehört** (eingefangen oder Trümmer) |
| **Oortsche Wolke** | 1 | 1 | Kulisse ([13.24](#aussenguertel)) |
| **Biologie: welche Arten** | 1 | 3 | **aufgehört** – Regeln statt Arten ([13.4](#lebenoekologie)) |
| **Generator: Wertebereiche** | 1 | 4 | **Entscheidung, kein Modell** |

**Die Linie, gezogen:** Wo eine Frage *viele gleich gute Antworten* hat (Enge 1) **und** die Antwort *nirgends sonst hinreicht* (Reichweite ≤ 2), notieren wir eine plausible Geschichte und rechnen nicht weiter. Wo sie weit reicht, aber locker ist, treffen wir eine Entscheidung und halten sie im Weltblatt fest – ohne sie zu begründen, denn begründen ließe sie sich auf zehn Arten.

**Und die Gegenprobe:** Eine *enge* Stelle darf man nicht dadurch entschärfen, dass man sie in eine *lockere* verwandelt. „Die Sonne hat genug Energie, aber wie, ist unklar“ ist keine Antwort auf „die Sonne hat 10 000-fach zu wenig“ – es ist ein Ausweichen. Was eng ist, bleibt eng, auch wenn es unbequem ist; genau dort hängt die Welt.

**Ein Fund, der dabei herausfiel: es gibt keine Jahreszeiten.** Der Tag ist 20 min, das Jahr 59 min – eine **Jahreszeit dauert also 15 Minuten**. Die 22,5° Achsneigung erzeugt deshalb keinen Jahreslauf, sondern einen *Tages*wandel: die Mittagshöhe der Sonne springt von Tag zu Tag um bis zu 39° (ein Tag ist ein Drittel des Jahres), und am Pol dauern „Polartag“ und „Polarnacht“ je ein halbes Jahr, knapp 30 Minuten. Drei Folgen: (1) es gibt keine Klimazonen-Jahreszeiten, nur eine Höhen- und Tageszonung – das erklärt die fehlenden Jahresringe aus [13.4](#lebenoekologie) *und* macht sie zwingend; (2) Pflanzen können keine Tageslänge als Kalender nutzen (die Hellphase springt von Tag zu Tag mit der Deklination und wiederholt sich alle drei Tage), also gibt es keine Blüh-Photoperiode; (3) am Pol ist der Himmel ein 30-Minuten-Wechsel aus Tag und Nacht – ein Ort, an dem ein Beobachter die *Zeit* an der Sonne ablesen kann wie an einem Uhrwerk.

**Was nach dieser Regel als Nächstes dran ist: der Himmel.** Er ist die engste offene Stelle mit der größten Reichweite, die noch nicht gerechnet ist – und 0.6.59 hat ihn verändert: Mit der ×100-Sonne und den ×4,64-Bahnen steht die Sonne von Grünhafen nur noch **5,9°** breit am Himmel (vorher 13,6°, irdisch 0,5°), die Planeten sind zu **Scheiben statt Punkten** geworden, und der nächste Stern steht bei 9,5·10¹¹ m ([13.29](#nachbarschaft)). Was man von jedem Körper aus sieht – Sonnengröße, Planetenscheiben, der Gürtel als Band, die wenigen schwachen Sterne – ist reine Geometrie, also *eng*, und es reicht in das ganze Spiel (Orientierung, Lockrufe, Stimmung).

<a id="himmel"></a>
### 13.26 Der Himmel (10. Dezember 2026)

Nach der [Regel der Enge](#universum) ist das die nächste Stelle: reine Geometrie (Enge 5), und sie reicht in alles – Orientierung, Lockrufe, Stimmung, und in das, was die Bewohner überhaupt *wissen können*.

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

**Der Gürtel ist Staub, nicht Gestein.** Die achtzehn Brocken (40–380 m Radius auf 2,1 Mio km) sind von Grünhafen aus höchstens **1–2 Bogenminuten** groß und dabei fast schwarz – sie wären einzeln *unsichtbar*. Das helle Band am Himmel, das das Spiel zeichnet, ist also **Staub** aus ihren Kollisionen: Die Brocken sind die Reste, der Staub ist das Sichtbare. Das paßt zu den jungen Ringen aus [13.19](#langzeit) – in diesem System wird noch zusammengestoßen.

**Die Sterne sind fern – und der Himmel ist leer.** Der nächste Stern steht bei 9,5·10¹¹ m (≈ 2·10⁶ Grünhafen-Bahnen, [13.29](#nachbarschaft)) und ist als sonnengleicher Stern mit **+4,2 mag** gerade noch zu sehen. Sein Licht ist mit c = 300 km/s **37 Tage** alt (mit dem echten c: 53 min). Heller als die Sichtbarkeitsgrenze (+6 mag) sind nur **rund ein Dutzend** Sterne – ein spärlicher Himmel aus wenigen schwachen Punkten, ohne Milchstraße.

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
| Eklipse (Kapitel [13.26](#himmel)) | 17,5 min | 0,88 |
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
- **„Jahrtausend“ ist ein Wort für einen Monat.** Wer in dieser Welt von „zehn Millionen Jahren“ spricht, meint 1 130 irdische Jahre – die Geologie ([13.15](#geologie)) redet also in Zahlen, die kein Mensch mehr fassen kann, und die Biologie ([13.4](#lebenoekologie)) auch: ein Baum, der bei uns 50 Jahre braucht, ist hier nach **250 000 Jahren** ausgewachsen.
- **Die Eklipse ist ein Tageszeiger.** 17,5 gegen 19,9 Minuten – sie kommt fast einmal je Tag und wandert langsam durch ihn hindurch; die beiden schlagen alle **144 Minuten** gleich (praktisch die Woche). Wer die Eklipse sieht, weiß also, *welcher Teil* des Tages ist, ohne auf die Sonne zu schauen.
- **Es gibt genau einen langen Zyklus**, und ich hatte ihn übersehen: die **Achsenpräzession mit ~145 lokalen Jahren** (6 Erdtage, [13.28](#zyklen)). Sonst nichts: keine Jahreszeiten von Belang (15 min, [13.25](#modellgrenze)), kein Jahr als Rahmen, keine Neigungs- oder Exzentrizitäts-Zyklen. Das Fenster, in dem diese Welt schwingt, ist **Minuten bis Tage**, mit einem einzigen langsamen Rad darunter – **sie wiederholt sich schnell und ändert sich fast nie.**

<a id="zyklen"></a>
### 13.28 Korrekturen: die Zyklen, die ich übersehen habe (10. Dezember 2026)

Der Spieler hat [13.27](#zeit2) an vier Stellen korrigiert – zu Recht. Was nachgerechnet ist, steht hier; was nicht nachgerechnet ist, steht als **Entscheidung** da.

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

**4. Die Sternbilder stehen nicht still.** Bei 9,5·10¹¹ m Abstand ([13.29](#nachbarschaft)) und 30 km/s Eigenbewegung verschiebt sich der nächste Stern um **1 rad in 367 Erdtagen** (≈ 26 500 lokale Tage). Über ein Menschenleben (294 000 Wochen) ist der Himmel **völlig neu**. Zwei Lesarten, und das ist eine **Entscheidung, kein Modell** (Enge 2, Reichweite 4):
- **Normale Geschwindigkeiten:** es gibt keine festen Sternbilder, keine Sternnavigation, keine alten Himmelsmythen – nur wandernde Lichter. Der einzige Halt am Himmel sind die *Planeten* (sie wiederholen sich exakt) und die eigene Achse.
- **Ein gemeinsamer Haufen** (die Sterne ziehen mit dem System): dann sind die Bilder stabil, und der Himmel ist eine Karte. Das wäre eine bewusste Setzung gegen die Erwartung.

**5. Das Alter ist nicht 4,6 Mrd Jahre, nur weil die Erde es ist.** Es ist **nicht eng** (Enge 2), aber es reicht weit – also wird es entschieden, und zwar durch *eine* echte Schranke: Glutsteins Metallseen brauchten **~10⁹ Jahre**, um zu erstarren ([13.19](#langzeit)) – jünger darf das System also nicht sein. Nach oben begrenzt nichts Hartes. **Vorschlag: 2–3 Mrd Jahre.** Damit brauchen die Bahnen nur ~2·10¹³ Umläufe (die Stabilitätsfrage wird *leichter*), der Sonnenverlust halbiert sich, und die Biologie hat reichlich Zeit – erst recht mit **Panspermie**, die nicht nur möglich, sondern in einem System mit Kometen aus dem Außengürtel ([13.24](#aussenguertel)) und einem Gürtel voller Kollisionen **wahrscheinlich** ist: Leben muss hier nicht neu erfunden werden, es kann angeflogen kommen.

**6. Grünhafen ist nicht „gaaanz stabil“**, und das ist eine Stärke. 0,72 W/m² Wärmefluss ([13.15](#geologie)) bei 6 350 m Radius heißt: dünne Kruste, aktive Konvektion, Risse, **neue Vulkane**. Die Oberfläche ist damit *jung* – das erklärt, warum es keine 4-Mrd-Jahre-Kraterlandschaft gibt, und es gibt dem Spiel etwas, das sich ändert: ein neuer Riss, ein neuer Kegel, ein Gipfel, der nicht mehr der höchste ist.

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

> **Mit 10⁵ Bahnen (4,8·10¹⁰ m) wäre das System 4 700-mal umgerührt worden** – es könnte die ruhigen, kreisrunden Bahnen (R6 in [13.22](#stabilitaet)) nicht haben. **Empfehlung: der nächste Stern steht bei 2·10⁶ Grünhafen-Bahnen (9,5·10¹¹ m ≈ 10¹² m).** Dann gibt es **0,6 Begegnungen je Systemalter** – das System ist im Wesentlichen ungestört, wie seine kreisrunden Bahnen es verlangen. Kiesel (eingefangen vor weniger als ~10⁵ Jahren, [13.14](#alter)) kam nicht durch einen Stern, sondern als co-orbitaler Körper ([13.16](#systemgeschichte)): eine Sternbegegnung in so kurzer Zeit wäre ein Zufall von 1 : 40 000.

**2. Und der Himmel bleibt trotzdem ein Film.** Bei 10¹² m und 30 km/s wandert ein Stern **9,4 Bogenminuten je Erdtag** (ein Drittel des irdischen Monddurchmessers; je Sonnenlauf 0,13′) – 1 rad in 367 Erdtagen. Die Sternbilder sind damit **innerhalb eines Erdjahres neu**, und über ein Leben (80 irdische Jahre) um 80 rad. Folge: **jede Generation hat ihren eigenen Himmel.** Sternnavigation und alte Himmelsmythen gibt es nicht – was bleibt, ist der *Takt* (Tag, Woche, Planeten), nicht die Karte.

**3. Der Kalender kommt von den Lebewesen – genau wie der Spieler sagt.** Weil die Astronomie keinen *langen* Zyklus hergibt (Jahr 3 Tage, Woche 7 Tage, Präzession ~6 irdische Tage), nehmen die Bewohner das, was für sie zählt:

| Einheit | Dauer | Was sie ist |
|---|---|---|
| Tag | 19,93 min | astronomisch, **allen gemeinsam** |
| Woche | 2,38 h | astronomisch (Kiesel), **allen gemeinsam** |
| Präzession | ~6 irdische Tage (≈ 145 lokale Jahre) | astronomisch, aber zu langsam zum Zählen |
| **„Baum“** | **28 irdische Jahre** (250 000 lokale Jahre) | **biologisch**: die Zeit, in der eine Baumart erwachsen wird ([13.4](#lebenoekologie)) |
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
| Atmosphäre | H = 1 099 m, λ = 5,8 (288 K) und 12,1 (137 K), Adiabate 65,5 K/km, Luftsäule 3 058 kg/m², CO₂ 0,1–0,3 kPa ≈ 3 000–10 000 ppm (Vulkanfluss wie auf der Erde, [13.8](#schwerluft)), Wind 4,4 m/s, Schall 116 m/s – die **Spielkonstante** ist 220 u, nicht 222, daher 116 statt 115,2 |
| Sonne | L = 6,35·10¹⁵ W, Bedarf 9,2·10³² J, Schale 2,39 % Emissionsgrad, v_esc 5 249 m/s, Dichte 82 605 kg/m³ |
| Stabilität | Δ/R_H = 5,4–10,5, Periodenverhältnisse 2,18–3,56, m/M ≤ 2,4·10⁻³ – wie in [13.22](#stabilitaet) |
| Zeit | Sonnenlauf 19,93 min, Umlauf 2,98 Sonnenläufe, Kiesellauf 7,18, Synoden 1,15–4,4; die Präzession hielt **nicht**: ≈ 145 Umläufe (6 Erdtage), f = 9,9·10⁻³ statt 3,5·10⁻⁴ |
| Himmel | Sonnenscheiben 13,7° / 5,9° / 0,47°, Planetenscheiben 0,21–1,13°, Kiesels Kernschatten ~450 m; **nicht** gehalten: Totalität 3,1 s (Schatten 143 m/s), nächster Stern +4,2 mag bei 9,5·10¹¹ m |
| Ringe | Wasserplanet: Roche 3,0 R (35,8 km), synchron 38,4 km – beides wie im Plan |
| n-Körper (kurz) | nbody.test.ts und sheet.test.ts laufen durch (6 von 6) |

**Was falsch war – und jetzt richtig ist:**

| Nr. | Was | War | Ist |
|---|---|---|---|
| 1 | **Die Flut** ([13.8](#schwerluft)) | 0,21 m | **25,6 m** – die Sonne dominiert 55 : 1, nicht Kiesel; Grünhafen steht nur 13,6 Hill-Radien von ihr |
| 2 | **13.20 komplett** | Zahlen der 0.6.58-Sonne | neu gerechnet: Bildungswärme 4,2·10²⁵ J (208 a), Metall-H 2,4·10²⁶ J (1 207 a), **9 Sonnenmassen Uran**, **2,3 Sonnenmassen Fusion**, Vernichtung 2 030 Sonnenmassen |
| 3 | **Ringfels' Masse** ([3](#zahlen)) | 5,15·10¹⁵ kg, 3 051 kg/m³ | **4,09·10¹⁵ kg, 2 422 kg/m³** – Radius ×1,26 bei gleichem g ergibt ×1,59 Masse, nicht ×2 |
| 4 | **Kiesels Drift** ([13.14](#alter)) | 0,02 m/a, Fall in ~1 Mio a | **0,037 m/a** bei 28,1 km (0,020 m/a galt für 29,3 km); Roche-Grenze (22,3 km) in **~6·10⁴ a** |
| 5 | **Sonnenanteil** ([13.23](#stand)) | 0,26 % und „944 000 %“ | **0,20 % und 203 200 %** |
| 6 | **Hill-Abstände** ([13.23](#stand)) | 7,4–10,5 | **8,5–10,5** – die frühere Rechnung benutzte für Dünenkamm und Frostkern zu große Massen (3,35 / 1,5 statt 2,15 / 1,03 · 10¹⁵ kg) |
| 7 | **13.18, Spalte „Prosa“** | Glutstein 800 K, Ringfels 200 K | überholt: die Daten folgen seit 0.6.54 / 0.6.59 den **gerechneten** Werten (500 / 110 K) |

**Die Lehre, die im Plan bleibt.** Drei der sieben Fehler hatten dieselbe Ursache: **eine Größe wurde geändert, ihre Folgen aber nicht nachgezogen** (0.6.59 → Sonne ×100: 13.20 und der Anteil; Ringfels ×1,26: Masse und Dichte; die neue Kiesel-Bahn: die Drift). Der vierte war ein **vergessener Term** (die Flut – nur den Mond gerechnet). Deshalb steht in [11](#pruefen) jetzt die Regel: *nach jeder Änderung einer Größe alle abhängigen Zahlen neu rechnen, nicht nur die, die man gerade im Kopf hat.*

<a id="see"></a>
### 13.31 Die See: ein einziger Riffgürtel (10. Dezember 2026)

Frage des Spielers: *Gibt es überhaupt Stellen tiefer als 200 m – oder ist das ganze Meer im Licht?* Gemessen am Gelände (30 000 Richtungen, Kopernikus):

| | Meer | Höhe | tiefste Stelle | 1 % tiefer als |
|---|---|---|---|---|
| **wie gebaut** (`landBias` 0,12) | **22 %** | −201 … 626 m | **201 m** | 179 m |
| **wie entschieden** (`landBias` −0,08, Frage 34) | **42 %** | −260 … 568 m | **260 m** | 227 m |

> **Es gibt praktisch kein dunkles Wasser.** Die tiefste Stelle ist 201 m (gebaut) bzw. 260 m (entschieden), und nur **1 % der Meeresfläche** liegt tiefer als 180–230 m. Die euphotische Zone – dort, wo noch 1 % des Lichts ankommt – reicht bei klarem Wasser 100–150 m, mit 1,64-facher Einstrahlung 110–165 m (das stärkere Licht bringt nur ~15 m); nur das tiefste Prozent (180–260 m) liegt im Dämmer. **Das ganze Meer ist Riff, und das Riff ist das Meer.**

**Zwei Folgen, die sofort gelten:**

1. **Es gibt keine Tiefsee.** Kein dunkles Wasser, keine Tiefseeorganismen, keine vertikale Wanderung, keine „schwarze Zone“. Die Hydrothermalquellen aus [13.4](#lebenoekologie) sind keine dunklen Oasen, sondern **chemische** Oasen im hellen Wasser – ihre Chemosynthese ist eine *zweite* Nahrungsquelle neben dem Licht, nicht die einzige. Und das Riff ist nicht ein Saum um ein offenes Meer, sondern **die ganze See**.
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

> Die Kultur am Meer wird also **nicht kleiner, sondern handwerklicher**: keine Fernhändler mit großen Schiffen, sondern Müller, Fischer, Salzleute und Slip-Meister. Und der alte Satz aus [13.5](#gesellschaft) bleibt wahr, nur anders begründet: **der Ort am Wasser ist der älteste**, weil die Flut alle zehn Minuten etwas zu tun gibt.

**Und Salzlauf hat kein Land (0.6.63).** Hier stand bis dahin „Ozeanplanet" mit dem *Erde*-Archetyp und Landmassen – ein Baufehler: Bei halb Gestein, halb Wasser liegt der Kern 5,5 km unter der Oberfläche, jeder „Kontinent" wäre also ein Berg von Kilometern Höhe, nur um die Luft zu berühren. Es gibt jetzt einen eigenen Archetyp **ozean**: ein Meeresboden als Schüssel (5 495 m tief, 155 bar am Grund) und `ok` überall – und weil das Spiel die See schon als Oberfläche behandelt (`surfaceRadius`, `water()`), **landet das Schiff auf dem Wasser**, nicht auf dem Grund. Salzlauf ist damit, was es sein soll: ein Mini-Neptun mit Kern, Wassermantel und dicker Luft, ohne einen Meter Land.

**Gebaut in 0.6.59.1:** der entschiedene Wasseranteil **`landBias` −0,08 ist jetzt in den Daten** (42 % Meer statt 22 %) – und mit ihm `peaks` 150 aus [13.33](#vulkane).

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

> **Die Berge sind nicht durch das Gestein begrenzt, sondern durch den Planeten selbst: er ist klein, und seine Kruste ist heiß und dünn.** Der Relief von 820 m ist relativ schon Everest-Maßstab (12,9 % von R statt 0,31 %), und die Wurzeln, die er bräuchte, passen nicht in die 1,4 km feste Haut. Deshalb steht die Landschaft nicht still: sie wird von unten gehalten, nicht von unten getragen – **das ist der Grund für die Vulkane, die Risse und die jungen Oberfläche** aus [13.15](#geologie).

**Daraus folgt der eine echte Handel:** höhere Berge brauchen eine **dickere, kältere Kruste** – also *weniger* Wärmefluss, also weniger Radioaktivität, also **keine Vulkane und eine alte Oberfläche**. Hohe Berge und lebendige Geologie sind in dieser Welt Feinde. Der Spieler will lieber hohe Berge als tiefe Meere; das geht, aber nur mit einem der drei Preise:

1. **Breitere statt steilere Ketten** (Preis: keine) – `chains` 0,9 → 0,5 und `chainWidth` 380 → 700, dazu `peaks` 75 → 130. Weniger Gebirge, dafür höhere (rund 1 000 m), und die Steilheit bleibt, weil die Kette breiter wird. **Das ist der richtige Weg.**
2. **Mehr Relief bei gleicher Breite** (Preis: Steilheit) – die 50°-Grenze im Prüfcheck und der Test „keine Flanken über 55°" würden brechen.
3. **Kältere Kruste** (Preis: Vulkane) – der Wärmefluss müsste von 0,72 auf ~0,3 W/m² fallen; dann wäre die Haut 3 km dick und Berge von 1,5 km möglich, aber Glutstein wäre der einzige aktive Körper.

**Und die Tiefen sind dasselbe in der anderen Richtung.** Es gibt keinen eigenen „Ozeanboden": die Becken sind das untere Ende desselben Reliefs. Deshalb ist die See 260 m tief, wenn das Land 560 m hoch ist – beide sind Hälften von 820 m. Wer die Berge erhöht, vertieft automatisch auch die See (oder verschiebt die Wasserlinie, `landBias`).

**U-Boote: die beste Nachricht des ganzen Kapitels.** Eine 260 m tiefe, überall helle See ist genau das Revier, für das U-Boote gebaut sind – 200 m sind die klassische Tauchtiefe, und das Ziel ist immer in Sicht (Riff, Seegras, Riffkante). Die Gefahr ist nicht der Druck, sondern die **Strömung**: 4 m/s über den Schelf, zweimal alle 10 Minuten die Richtung wechselnd. Ein U-Boot muss sich also *festhalten* können – Greifer, Ankerplatz, ein Riff zum Festkrallen.

**Risse und Höhlen: ja, und sie sind ein Kapitel für sich.**

- **Karst ist hier zwingend:** 1 112 ppm CO₂ in der Luft und flüssiges Wasser lösen Kalk – dieselbe Chemie wie auf der Erde, nur mit dreimal so viel CO₂. Dazu **Lavatunnel** aus der aktiven Vulkangeschichte. Beides zusammen ergibt ein verzweigtes, zugiges Untergrundsystem.
- **Die Tiefe ist begrenzt – aber nicht durch Wasser, sondern durch die Hitze:** unter 1,43 km wird das Gestein duktil, unter 2,5 km ist es magma-nah. **Die tiefste Höhle kann also ~1,2–1,4 km tief sein – tiefer, als der höchste Berg hoch ist.** Die Unterwelt reicht weiter hinab als der Himmel hinauf.
- **Sie sind ein technisches Tor:** In [Abschnitt 9](#godot) steht „Höhlen oder Voxel" als Auslöser für einen Umzug. Das bleibt richtig – Höhlen sind der Punkt, an dem das Kachel-Gelände nicht mehr reicht. Bis dahin gilt: **Höhlenmund und Klamm ja** (beides ist Gelände), **echte verzweigte Höhlen später** (eigenes System).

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

**Das Magnetfeld gibt es schon, und es ist beobachtbar.** Ein Kern, der bei 1,4 km Tiefe schon duktil ist, ist im Innern flüssig; Konvektion darin ist ein Dynamo. Folgen fürs Spiel: **ein Kompass funktioniert** (und zeigt Norden auf −y, [Abschnitt 3](#massstab)), **Aurora** an den Polen in der schweren Luft, und die Luft ist besser geschützt, als es ohne Feld wäre – ein kleiner Beitrag gegen den Verlust aus [13.6](#luft).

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

Bei 92–118 K verdampft nichts: Wassereis hat dort einen Dampfdruck von ~10⁻¹³ Pa (es schmilzt erst bei 273 K), **C₄F₁₀ erstarrt bei ~200 K und C₃F₈ bei ~150 K** – beide sind längst fest, und Gestein ohnehin. Die Ringe sind nicht in Gefahr, sie sind kälter als die Antarktis.

**Aber die Luft kommt ins Spiel – als Frost.** Salzlaufs Luft ist jung (10⁶–10⁷ Jahre, [13.23](#stand)) und entweicht mit 0,4–4,5 kg/s. Was davon auf die Ringe trifft (bei 1 % Trefferquote), gefriert dort sofort: **~6 mm Frost je Million Jahre** über die 11 300 km² Ringfläche. Die Ringe sind damit **mit der Luft des Planeten überzogen** – in diesem Universum das Gegenstück zu Ios SO₂-Frost: „Eis" ist hier nicht Wasser, sondern **Perfluorkohlenstoff**.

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

**Der Fehler war die Breite.** Der Plan sagt seit 13.12 „Pol–Äquator 10–20 K", aber der Code hat die *Mitteltemperatur* überall angesetzt: Die Basis auf 15° Süd bekam 15 °C statt der tropischen 20 °C. **Gebaut in 0.6.65:** ein Breitenterm ±8 K (`latFactor`, 1 am Äquator, 0 bei 45°, −1 an den Polen):

| Breite | 0° | **15° S (Basis)** | 45° | 90° |
|---|---|---|---|---|
| Temperatur | 296 K = **23 °C** | **293 K = 20 °C** | 288 K = 15 °C | 280 K = 7 °C |

Damit ist der Wunsch erfüllt, **ohne** die globale Mitteltemperatur anzufassen. Und weil die Luft kälter ist, ist der Schall es auch: von 115 m/s am Äquator bis 109 m/s am Pol – das Mach steigt entsprechend.

**Was vom Himmel fällt.** Die Luft liegt auf der Adiabate, ist also **neutral** – keine Labilität, keine CAPE, keine Gewitter ([13.12](#luftschichten)). Regen kommt deshalb nicht als Schauer, sondern als **Landregen** aus Schichtwolken, ausgelöst durch die Bänder und die Berge:

- **Wasservorrat der Luft:** Sättigungsmischung 4,6 g/kg → **14 mm Wassersäule** (Erde: 25 mm). Weniger als auf der Erde, obwohl es wärmer ist – weil das Trägergas mit 222 u den Dampf *verdünnt*.
- **Regen:** energiebegrenzt. Bei ~50 % latentem Anteil der 390 W/m² verdunsten 7,5 mm/Tag = **2,7 m/Jahr** (Erde: 1,0). Also **2,7-mal so viel Regen wie auf der Erde** – und das ist der Grund für die Wälder überall.
- **Kreislauf:** 14 mm Vorrat bei 7,5 mm/Tag → das Wasser der Luft ist **nach zwei Tagen einmal herum** (Erde: neun). Die Luft ist also nicht nur ein Strom (13.4), sie ist ein *schneller* Strom.

**Und auf Salzlauf fällt kaum Regen.** Ohne Land gibt es keine Berge, und ohne Berge keine orografische Hebung – bei neutraler Luft ist das der *einzige* Antrieb, den es hier gibt. Die Folge ist ein Planet aus **Nebel und Tau**: Die Luft ist über dem Meer gesättigt, das Meer ist überall gleich warm, also kondensiert nichts – außer an den Polen, wo die Luft kälter ist, und in der oberen Luft. **Keine Flüsse, keine Seen, kein Regen auf dem Meer** – die Wasserwelt hat einen Wasserkreislauf, der fast nur aus Verdunstung und Tau besteht. Das paßt zu ihrem Bild: ein Ozean, der sich selbst genügt.

**Brauchen wir einen Klimasimulator? Nein – und die Regel der Enge sagt genau das.** Von allem, was in diesem Plan steckt, sind die Wolken das **lose** Ende: ihre Bedeckung ist eine Zahl (0,3 Albedo), die aus dem gewünschten Ergebnis zurückgerechnet wurde. Ein GCM würde dieses lose Ende mit enormem Aufwand *präziser schätzen* – und dabei weiterhin um Größenordnungen danebenliegen (das ist der Stand der echten Wissenschaft). **Ein Klimasimulator wäre der aufwendigste Weg, das Unsicherste zu raten.**

Was dagegen *eng* ist, ist längst gerechnet: die **Energiebilanz** (eine Zeile), das **Breitenprofil** (jetzt im Code), die **Kondensationshöhen** (Adiabate + Siedepunkte, [13.12](#luftschichten)) und der **Regen** (Latentwärme, oben). Mehr braucht das Spiel nicht: Der Spieler soll das Wetter *erleben* (15–23 °C, Landregen, kein Donner), nicht eine Wetterkarte lesen.

---

<a id="anhang-widersprueche"></a>
## Anhang (vorläufig): Wiederholungen, Widersprüche, Code ↔ Weltenbau (Stand 10.12.2026, nach 0.6.65)

> **Vorläufig.** Das ist eine Bestandsaufnahme über alle Prosatexte (README.md, plan.md, stufen/*.md) und einen kurzen Abgleich mit `src/`. **Rechnungen, Modelle und Simulationen wurden nicht nachgeprüft** – hier steht nur, wo Texte einander oder dem Code widersprechen, wo Altes stehen geblieben ist und wo dasselbe mehrfach steht. Jeder Punkt nennt die Stellen; die Auflösung (welcher Wert gilt) ist eigene Arbeit. Wenn alles eingearbeitet ist, kommt dieser Anhang wieder weg.

### A. Aufbau und Form

1. **Reihenfolge der Abschnitte:** „## 14 Fahrplan“ steht mitten in 13 (nach 13.14, vor 13.16); 13.16 steht vor 13.15; das Inhaltsverzeichnis nennt 14 vor 13.
2. **Doppelter Anker `#klima`:** 13.7 und 13.35 tragen beide `<a id="klima">`. Der Link in 13.4 meint 13.7, landet aber je nach Browser woanders.
3. **Kaputte Tabellen:** Frage 43 hat in einer Zeile eine vierte Spalte; in der Tabelle in 13.18 steht vor der Zeile „Gürtel“ eine kursive Anmerkung, die die Tabelle zerreißt.
4. **Falsche Querverweise:** 14 Fahrplan, Zeile 6, „Raumfahrt-Technik (13.19) → 13.18“ (die Nummern passen nicht zum Inhalt); 13.23 verlinkt „(13.13)“ auf `#luft` = 13.6; „Weiterarbeiten 4“ in C Teil 3 meint einen anderen Punkt.
5. **Fahrplan-Status veraltet:** Zeile 3 „Geschichte“ ohne ✅, obwohl 13.16 da ist.
6. **Wunschliste D:** Einträge nicht in Reihenfolge (0.6.58, 0.6.56, 0.6.55, 0.6.51 …), es fehlen 0.6.52, 0.6.54, 0.6.57, 0.6.59 ff.; der Kopf des Plans nennt 0.6.65, der Text reicht nur bis 0.6.60.
7. **stufen/6-inhalt.md** endet bei 0.6.47; alles danach steht nur im README und im Plan.
8. **README:** „Stand: Stufe 2 ist gebaut“ passt nicht zu 0.6.x; die Chronik ist durcheinander; „Aufbau von src siehe stufen/2-flugprototyp.md“ ist veraltet (heute u. a. `systems/`, `physics/`, `world/`).
9. **Plan 9 „Mögliche Ordnerstruktur“** (Generator in `world/`, `ui/Logbuch`) ≠ wirkliche Struktur (`src/systems`, kein Logbuch-Modul). „Letzte Version 7.x“ passt nicht zur Zählung 0.x.
10. **Weltblatt:** Die Einleitung zu 13 sagt „Weltblatt (geplant)“, Frage 10 „kommt mit dem Weltblatt“, Weiterarbeiten „Vor dem Weltblatt …“ – `src/world/sheet.test.ts` gibt es längst.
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
| Druck Landeplatz | „0.30 bar“ (README) · 0,27 bar (Plan, Landeplatz) – Code `p0: 30000` ist der Meeresspiegel |
| Mitteltemperatur | 12 °C (HUD 0.6.55) · 20 °C (0.6.65); Code `ground: 288` (15 °C) – prüfen, welcher Wert gemeint ist |
| Nachtabkühlung | 5–8 K · 6 K (13.4 / 13.12) |
| Wind am Boden Grünhafen | 8 m/s (README 0.6.48, Code `wind: 8` als Körperwert) · 4,4 m/s (13.30: 55 % des Jets) |
| Wind Glutstein | 12 m/s (0.6.48, 13.11, Frage 36) · 6 (0.6.49, Code) ; Dünenkamm 6 · 10 (Code 10) |
| Luft hält | ~1 Mio a (13.6, Frage 20) · ~10 Mio a (13.10, 13.12) · 6,6 Mio a (13.8) |
| CO₂ | 3 000–10 000 ppm (13.4, 13.30) · 1 112 ppm (13.32) |
| Wolkenhöhe | 1,3 km (Frage 37) · Decke 1 221 m / Band 1,1–1,6 km / Schleier 1,65 km (13.12, Code `deck: 500` Groß) |
| Hydrothermalquellen | 250 m, 25 bar, 200 °C · 100 m, 10 bar, 180 °C (beide 13.4) |

### D. Berge, Meer, Schnee, Landeplatz

1. **Gipfelhöhe Grünhafen** wandert: 630 (stufe 2) → 1000/350 (10.3.3 Geschichte) → 254 (0.6.6) → 620 („vorher 620“ in Plan 3, 13.6, 13.15, 13.32) → 550 (README „von 550“, Tabelle 13.33) → 567/568/560 (Frage 34, Zonentabelle 13.4, 13.31) → 626 → **724** (Code-Kommentar, heute). Viele Texte nennen noch einen alten Wert als „heute“.
2. **Steile Fläche:** Plan 3 und README „3,3 % des Landes steiler als 50°“, 13.33 „1,7 %“ für peaks 150. Die Prüfung warnt ab **3 %** (`systems/check.ts:168`), Stufe 3.5 Punkt 6 nennt „> 1 %“ – mit 3,3 % würde die Warnung anschlagen.
3. **Schneegrenze:** 185 m (0.6.6, alt) · 450 / 430 / 452 m.
4. **Wasser:** Abschnitt 6 „Wasserfläche … noch nicht gebaut“, Frage 34 „noch nicht gebaut“ – gebaut seit 0.6.59.1 (42 %, `landBias -0.08`). Weiterarbeiten 5 „zuerst mehr Wasser“ und „vor dem Ballon muss Wind gebaut werden (heute steht die Luft still)“ – Wind gibt es seit 0.6.48. Tabelle 13.31 „wie gebaut 22 %“.
5. **Höhe Landeplatz:** 130 m (13.8, 0.6.18) · 135 m (13.31) · 126 m.
6. **Breite der Basis:** 14° N (6-inhalt 0.6.21) · 7,6° S (0.6.26, Wunschliste A) · **15° S** (README, Plan 3). Der **Code-Kommentar** in `systems/standard.ts:69` sagt noch „leaning so that the base lies at 14° north“.

### E. Kiesel

1. **Bahn/Größe:** 15 km, 12 km, 11,5 km (Groß; Code 11 500) bzw. 29,3 → 28,1 km (Kop) – ältere Zahlen stehen unmarkiert.
2. **Lauf über die Längen:** „10 h“ (6-inhalt 0.6.40) · 2,4 h / 143 min (README, Plan 3 mit Hinweis auf den Fehler).
3. **Gezeitenregel widersprüchlich:** 6-inhalt 0.6.40 „von beiden Seiten zum synchronen Radius gezogen, Bindung 10⁴–10⁵ a“ · 13.8 und Code-Kommentar (`standard.ts:117`) „der synchrone Radius ist kein Attraktor, wer innen gegenläufig ist, fällt“.
4. **Wann fällt er:** „in 1–10 Mio Jahren“ (D 0.6.51, 13.30 alt „1 Mio“) · ~6·10⁴ a (Frage 42/44, 13.14) · „passiert auf Grünhafen in einigen Millionen Jahren“ (13.17).
5. **Herkunft:** 13.16/13.23 „Einfang aus dem Gürtel unmöglich, co-orbital, eisig“ · 13.17 „steinig, eingefangenes Gürtelstück (13.16)“ · 13.18 „kam als Eiskörper aus dem eisigen Gürtel“. Frage 45 heißt „entschieden“, das Ende von 13.16 „Offen: Frage 45“.
6. **Gezeiten:** 0,21 m (6-inhalt 0.6.40, Kieselflut) neben 25,6 m Sonnenflut (13.8/13.30) – beides kann stimmen, steht aber unverbunden. Hill-Radius 13,7 · 13,6.

### F. Ringfels und seine Monde, Salzlaufs Monde

1. **Mondbahnen:** Plan 3 Standardtabelle (Groß) Hüter/Nuss/Treiber 4,3/5,7/7,3 km · 0.6.61 10,4/16,0/25,5 km Kop (Code Groß 4 259/6 550/10 440 → passt zu 0.6.61). 6-inhalt-Tabelle (Kop): Radius 5 860 m, Bahn 732 km, Monde 8,25/11,1/14,05, Ringe 8,5–13,7 km, Dämmer 146 km, „vier Monde“ – alles alt.
2. **Zahl und Art der Schäfermonde:** README „zwei Schäferhundmonde + Lückenmond“ · README 0.6.61 „drei Schäfermonde“ · 13.34/README 0.6.64 „sechs Schäfermonde“. Im Code sind es drei Monde bei Ringfels (Hüter, Treiber = Schäferhund; Nuss = Lückenmond) und drei bei Salzlauf (Muschel = Schäferhund, Perle = Lückenmond, **Schaum = „Eismond“**, nach 13.23 ein eingefangener unregelmäßiger). „Sechs Schäfermonde“ stimmt also weder in der Zahl noch in der Art.
3. **Masse:** „doppelte Masse“ (README 0.6.59, Plankopf „Ringfels ×2“) · ×1,59 (13.23, 13.30, Code-Kommentar „not twice“).
4. **Bahn:** 3 401 · 3 398 km. „drei Stufen“ · „wenigen Stufen“ (Gelände).
5. **Dämmer-Bahn:** 60 km Groß / 146 km (alt) · 120 km (Code 49 134 Groß ×2,44).
6. **Was Dämmer ist** – sechs Fassungen: „dichte orange Dunstluft“ (Plan 3, README „wie Titan mit Dunst“, Code-Kommentar `standard.ts:162` „thick orange haze and dark methane lakes, like Titan … a glider's world“) · „zweieinhalbmal so zäh“ (6-inhalt) · „Staub“ (README, 0.6.48, Zahlentabelle „0 Pa“) · „keine Luft, nur Geysir-Hülle“ (Plan 2, 13.10, 13.17) · „Staub und Asche“ (13.11) · „Staubmond“ (13.19).
7. **13.21 „Planeten 3–12 km“** passt nicht zu den anderen Radiusangaben (Größe nicht genannt).

### G. Glutstein, Salzlauf, Frostkern

1. **Glutstein-Oberfläche:** „Lavaseen, rauchige Atmosphäre“ (stufe 2, Plan 3, 13.4 Exobiologie „warme Ränder der Lavaseen“, 13.12 „heiße Lava unten“) · Schwefelseen 500 K, Exosphäre 1 Pa (spätere Abschnitte). 13.24 „Glutstein ist geschmolzen“ · 13.17 „silikatisch fest“.
2. **Haltezeit der Glutsteinluft:** λ = 1,0 „10⁸–10⁹ a“ (13.19) · 13.10 „unter λ ≈ 2 in Jahrtausenden fort“.
3. **Gipfel Glutstein/Dünenkamm:** 0.6.49 2 200/3 500 (Groß) · Tabelle 13.11 2,93/6,10 km Kop (= 1 200/2 500 Groß).
4. **Salzlauf/Wasserplanet:** Name wechselt; „halb Gestein, halb Wasser“ · ganz Ozean (0.6.63); „Mini-Neptun“ · „kein Mini-Neptun“; Bodendruck ~380 bar (13.23) · 155 bar (13.31); Neigung 2° · ≤ 3°; Frage 58 entschieden (drei Monde) · 13.23 „offen, ob Mond“. Überschrift 13.17 noch „Der äußere Gasriese (geplant)“.
5. **Frostkern:** „sechs Geysire“ (Weltenbau) – im Code gibt es keine Geysire (weder Frostkern noch Dämmer).
6. **Kleinplaneten Scherbe, Flocke, Krümel, Scholle** und Scherbes Mond (13.2x) – im Code nicht vorhanden, README erwähnt sie nicht; im Plan nicht als „geplant“ markiert.

### H. Luft und Chemie

1. **Woher die Schwerluft kommt:** Plan 2 und Frage 35 „aus dem Zerfall schwerer Kerne, wie Radon“ · 13.10/13.13 „nicht aus Zerfall, Moleküle“. 13.23 „actinidenreiches Reservoir, aus dem das Fluor stammt“ · AGB-Herkunft des Fluors (13.13).
2. **Zusammensetzung:** 13.13 „Schwefel- und Kohlenstofffluoride, S–F-Signatur“ · später reine C/F-Luft.
3. **Wie verbreitet Fluor ist:** 13.13 „Fluor häufig im ganzen Universum“ · Frage 43 „das Sonnensystem ist fluorreich, nicht das Universum“ · 13.13 selbst „andere Systeme ohne schwere Luft“.
4. **Sauerstoff:** 13.4 Teil 1 „Luft enthält keinen Sauerstoff und keinen Stickstoff“ neben „15 % O₂“; 13.6/13.7 „O₂ in Tagen fort“, „ohne schwere Atome kein O₂“ · Frage 23 (nicht nötig) und 15 % O₂ mit τ 10³–10⁴ a; 13.12 Punkt 3 „kaum Sauerstoff, kein Ozon“, in Punkt 11 korrigiert, Punkt 3 steht aber noch.
5. **Kalk:** Kalk/Karst/Riffe mit Kalkskelett (13.4, 13.5) · 13.13 „Flussspat statt Kalk“.
6. **Veraltete Code-Aussagen im Weltenbau:** 13.11 „Druck nicht im Code“ (p0 seit 0.6.55); Frage 36 „offen: keine Temperatur je Körper, Luftatmung“ (gebaut 0.6.51); 13.11 Punkt 1 Wind „55 → 130 % gleichmäßig nach oben“ (Jet seit 0.6.55, Code `wind.ts:36` 55/130/85 %); Frage 39 Restsatz „Bänder wären physikalisch richtiger“ (Bänder gebaut).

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

13.1 und die Zusammenfassung von 13 „c = 300 km/s entschieden“ · Frage 55 offen, Empfehlung echtes c · 13.20 (Ende), 13.22, 13.25 (0,20 %) rechnen mit echtem c · 13.26 nennt beides.

### K. Spiel/Dokumente ↔ Code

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

### L. Weltenbau ↔ Code (Physik, die der Code anders hat)

1. **Dämmer ist im Code ein Titan:** `systems/standard.ts:186–193` – `liquid: 'methane'`, Seen (`seaLevel -10`), Atmosphäre mit `drag 0.15`, `wind 14`, Schall (64/65 m/s im README), aber `p0: 0`. Der Weltenbau (13.10, 13.17) sagt: keine Luft, nur Geysir-Hülle. Ein luftloser Körper mit Wind, Widerstand und Schall widerspricht beidem.
2. **Glutstein hat im Code Lava** (`liquid: 'lava'`, Hülle verbrennt, main.ts:1111–1122), der neuere Weltenbau Schwefelseen bei 500 K.
3. **Reif auf Ringfels:** 13.34 begründet den Reif mit Salzlaufs entweichender Luft. Im Code tragen auch Hüter/Nuss/Treiber `frost: 1`, und die Ringe von Ringfels sind seit 0.6.64 reifweiß (`world/belt.ts:99`) – 3 401 km von Salzlauf entfernt.
4. **Gezeiten:** 25,6 m Sonnenflut alle ~10 min (13.8/13.30), Häfen ausgeschlossen (13.31 „offener Hafen unmöglich → Slipanlage“) – das Meer im Spiel steht still. Gleichzeitig planen 1b, 5, 13.5 und Frage 33 weiter einen Hafen.
5. **Wasser als Boden:** Regel „Wasser ist kein Boden“ (stufe 2, Plan 4) gegen Salzlauf (nur Ozean, `liquid: 'water'`) – wo landet man dort? Im Text nicht geklärt.
6. **Schall nach Breite:** 13.35 115 → 109 m/s, `wind.ts` kennt die Breite – ob `sound.ts` sie nutzt, prüfen.
7. **Leben/Kultur:** 13.4 „Funde könnten Module freischalten (Frage 1)“ · nur Instrumente; „Riff ohne Fische“ · kleine Fische; „keine Warmblüter, keine Vögel“ · Bewohneroption „Gefiedert“, intelligente Bewohner; „Kein Feuer“ (13.4, 13.9) · „Boote nach dem Feuer die älteste Technik“ und Feuerwerk (13.5).

### M. Wiederholungen (dasselbe an mehreren Stellen – Kandidaten zum Zusammenlegen)

- **README ↔ Plan:** Das README wiederholt große Teile des Plans und die Versionschronik (116 m/s steht zweimal im README selbst).
- **Wunschliste D ↔ stufen/6-inhalt.md ↔ 13.11/13.12:** Wind, Schall und Wolken sind je dreimal beschrieben, mit abweichenden Zahlen (siehe C).
- **Kiesel (Lauf, Fall, Gezeiten):** Plan 3, 13.8, 13.14, 13.16, 13.19, Fragen 42/44/57.
- **Sonnenenergie / Alter der Sonne:** 13.19, 13.20, 13.22, Fragen 50/54/55.
- **Hüpfer:** Plan 5, 10.6, 13.9, Frage 28, Weiterarbeiten 7, erkundung.md.
- **Langsame Zeit / Zeitalter vor dem Flug:** 1b, 5, 10, Fragen 32/33, erkundung.md.
- **Kopernikus-Zahlen:** drei Tabellen (Plan 3, 6-inhalt, Zahlentabelle in 13) mit verschiedenen Ständen.
- **Luft-Herkunft und Fluor:** 13.6, 13.10, 13.13, 13.23, Fragen 35/43.

### N. Vorschlag zur Reihenfolge der Bereinigung

1. Einheitenfehler B (rein mechanisch).
2. Eine Zahlentabelle als einzige Quelle für „heute“-Werte (Schall, Gipfel, Bahnen, Breite der Basis); alle anderen Stellen verweisen dorthin oder sind als „Stand x.y“ markiert.
3. Dämmer entscheiden (Titan wie im Code oder luftlos wie im Weltenbau) – das ist der größte Widerspruch Code ↔ Welt.
4. Kiesel-Herkunft und -Schicksal, Heizmotor Grünhafens, Alter: je eine Fassung festlegen, die anderen als überholt kennzeichnen.
5. Aufbau (Reihenfolge 13/14, Anker, Wunschliste D sortieren) und veraltete „noch nicht gebaut“-Stellen.

<a id="technikzeit"></a>
### 13.36 Technik und Zeit: warum der Bogen kurz ist (10. Dezember 2026)

Frage des Spielers: *Wenn man eine Person spielt, am Anfang der Raumfahrt und der Wissenschaft – dann müsste die Technik in einer Lebenszeit von Ballon und Feuerwerksessel bis zu modernen Fliegern und interstellaren Schiffen kommen. Das ist technisch unrealistisch, und es sind zehntausende auf einem kleinen Planeten, nicht Millionen in einem Wettrennen.*

Nach der [Regel der Enge](#universum) zerfällt das in zwei Teile, und der **enge** Teil löst den lockeren.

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
| **Was der Spieler tut** | **bedienen, verstehen, meistern** | der Falke ist *gegeben* ([Abschnitt 1b](#ist)); gebaut wird zusammengebaut, nicht erfunden |

**Damit löst sich der Widerspruch auf.** In einer Lebenszeit passiert nicht „Ballon → Sternenschiff", sondern:

1. **Der Stand ist geerbt:** Die Welt steht bei den ersten Raketen (Feuerwerkssessel, [13.9](#anfang)), und der Falke existiert – er ist 1944er-Technik, nicht Zukunft.
2. **Der Spieler wächst im Können**, nicht in der Erfindung – das ist die Seele des Spiels ([1a](#seele)).
3. **Der letzte Schritt ist eine Reise, keine Erfindung:** 16 Jahre zu einem anderen Stern sind eine *Lebenszeit Frage der Ausdauer* (mit Zeitraffer), keine Frage neuer Physik.

**Was daraus für die Städte folgt:** 10⁵ Menschen sind **eine** Kultur, keine Nationen. Es gibt keine Wettrennen, keine Geheimdienste, keine Armeen – sondern **Werkstätten, Familien, ein Weltraumzentrum**. Wer ein Schiff baut, kennt den, der die Triebwerke macht. Das ist die Stille aus [1a](#seele), und es ist der Grund, warum „Wissen als Lohn" hier funktioniert: Es gibt niemanden, der es dir vorenthält.

<a id="bevoelkerung"></a>
### 13.37 Kann eine Zivilisation von 10⁵ auf diesem Planeten leben? (10. Dezember 2026)

Frage des Spielers: *Können 100 000 Leute auf einem Planeten dieser Größe leben? Und die Zivilisation ist doch respektvoller gegenüber der Ökologie – setzt das nicht eine tiefere Grenze?* Ja, sie können – und die Rechnung zeigt, dass die Ökologie hier **nicht** durch Verzicht entsteht, sondern durch die Physik.

**Der Platz.** 507 km² Oberfläche, davon **294 km² Land** und 213 km² Meer. Bei 10⁵ Menschen sind das **340/km²** und 0,29 ha je Kopf – die Dichte der Niederlande.

**Das Essen ist nicht der Engpass.** Auf dem Land kommen 390 W/m² an, zusammen **115 GW**; bei 1 % Photosynthese sind das **1,15 GW Biomasse**. 10⁵ Menschen brauchen 12 MW Nahrung – **1 % davon** (auf der Erde nutzen die Menschen ~20 %):

| | Erde-Ernte | **3× Ernte** (kein Winter, 1,64× Licht, 2,7× Regen) |
|---|---|---|
| Ackerland für 10⁵ | 190 km² = **65 %** des Landes | **59 km² = 20 %** |
| Ackerland für 4·10⁴ | 76 km² = 26 % | **24 km² = 8 %** |

Die hohe Produktivität dieser Welt (kein Winter, viel Licht, viel Regen, Wachstum in 28 Erdjahren) ist der Grund, warum 10⁵ **ohne Landhunger** möglich sind: **20 % Acker, 3 % Siedlung, 77 % Wildnis** (226 km²).

**Warum diese Zivilisation ökologisch ist – ohne es zu wollen:**

1. **Es gibt kein Feuer.** Ohne Sauerstoff in der Luft (4,5 kPa, [13.4](#lebenoekologie)) verbrennt nichts. Holz, Kohle, Öl sind **keine Brennstoffe**, sondern Baustoffe. Eine Industrie, die nicht verbrennen kann, hat keinen Ruß, kein CO₂ aus Schornsteinen, keine Versauerung.
2. **Es gibt keinen fossilen Vorrat.** Was nie verbrannt wurde, liegt auch nicht als Kohle oder Öl herum – es gibt schlicht keine Kohlenwasserstoff-Lagerstätten, die man ausbeuten könnte.
3. **Energie kommt von oben und aus der Flut:** 390 W/m² Sonne auf 294 km² sind **115 GW**, dazu 26 m Gezeitenhub alle 10 Minuten ([13.31](#see)). Beides ist *sauber*, weil es keine andere Wahl gibt.
4. **Die Biosphäre ist die Lebenserhaltung.** Der Luftsauerstoff ist ein Fluss mit 10³–10⁴ Jahren Verweilzeit ([13.4](#lebenoekologie)): Wer die Photosynthese drosselt, verliert seine Luft. Ökologie ist hier **Eigeninteresse, kein Moralismus**.

**Und daraus folgt die Siedlungsform:** Weil Acker und Wildnis den Platz brauchen, lohnt es sich, **dicht** zu wohnen – drei bis vier Städte von je 10 000 Menschen (zusammen ~10 km² = 3 % des Landes) statt Zersiedelung. Die dichte Stadt ist hier die *ökologische* Wahl, nicht die unökologische.

**Der Preis der Ökologie ist nicht die Zahl der Menschen, sondern ihr Fußabdruck:** 1 % der Biomasse als Nahrung, 20 % des Landes als Acker, kein Feuer, kein fossiler Brennstoff. **Die 10⁵ bleiben** ([13.36](#technikzeit)) – und es ist genug Wildnis übrig, dass die Bioforschung ein Labor von der Größe eines Landes hat: **226 km² unveränderter Ökosysteme**, die man *nicht* zerstören muss, um sie zu verstehen.
