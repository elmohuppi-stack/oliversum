# Oliversum – Plan

Stand: 10. Dezember 2026 (**Version 0.6.67**: echtes c (Frage 55), Radondaten belegt und die Luft blind geprüft – die Radon-Decke liegt nach der gemessenen Dampfdruckkurve bei 2,87 km ([Weltkarte](weltkarte.md) 5.1); **0.6.66**: die ASR-Luft im Code – 1 bar, Schall 144 m/s, feuchte Adiabate, Radon-Decke, der Falke spürt die echte Dichte; seit 0.6.60 mit dem alten Schild als Geländeprovinz, dem Höhen-Klick und den Wolken standardmäßig aus; Grünhafen hat jetzt 42 % Meer und 724-m-Gipfel ([13.31](#see), [13.33](#vulkane)); gebaut sind Wind, Atmosphären, Wolken, Temperatur je Körper, Klang, Jet-Windprofil, HUD – und seit 0.6.59 das **neue Kopernikus-System**: Sonne ×100, Bahnen ×4,642, Ringfels ×2, der Ozeanplanet Salzlauf mit Ringen und drei Monden, Dämmer rückwärts ([13.23](#stand), [13.24](#aussenguertel)). Alle Zahlen an einer Stelle: [das System in Zahlen](#zahlen).)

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
- [13. Weltenbau: Gesetze dieses Universums](#weltenbau) · [Licht](#licht) · [Sonne](#sonne) · [Zeit](#zeit) · [Leben](#leben) · [Gesellschaft](#gesellschaft) · [Luft](#luft) · [Klima](#klima) · [Schwerluft](#schwerluft) · [Anfang](#anfang) · [Schwerluft im Universum](#schwerluftuniversum) · [Luft im Spiel](#luftspiel) · [Luftschichten](#luftschichten) · [Luftchemie](#luftchemie) · [Warum kein Molekül](#luftmolekuel) · [Alter](#alter) · [Systemgeschichte](#systemgeschichte) · [Geologie](#geologie) · [Planetengeologie](#planetengeologie) · [Frostgrenze](#frostgrenze) · [Langzeit](#langzeit) · [Lebensbedingungen](#lebenbedingungen) · [Ökologie](#lebenoekologie) · [Sonnenantrieb](#sonneantrieb) · [Universum](#weltall) · [Stabilität](#stabilitaet) · [Stand](#stand) · [Außengürtel](#aussenguertel) · [Modellgrenze](#modellgrenze) · [Himmel](#himmel) · [Zeit](#zeit2) · [Zyklen](#zyklen) · [Nachbarschaft](#nachbarschaft) · [Prüfung](#pruefung) · [See](#see) · [Relief](#relief) · [Vulkane](#vulkane) · [Ringe aus Frost](#ringefrost) · [Klima und Wetter](#klima) · [Technik und Zeit](#technikzeit) · [Bevölkerung](#bevoelkerung)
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
6. **Weltkarte und Prüfstandard (10. Dezember 2026, Wunsch des Spielers):** Die tragenden Werte stehen mit Enge, Reichweite, Abhängigkeiten und Prüfstufe in der [Weltkarte](weltkarte.md). **Die Reichweite zählt mehr als die Enge**; alles mit Enge × Reichweite ≥ 16 oder Reichweite 5 gilt erst als „steht“, wenn es Stufe A hat: Stoffdaten aus einer genannten Quelle, ein Skript in `pruefung/`, eine **blinde zweite Herleitung** (ein Prüfer bekommt nur Eingaben und Frage, nicht das Ergebnis) und ein Weltblatt-Test. Ändert sich ein Wert, werden alle Knoten, die daran hängen, auf „zu prüfen“ gesetzt. Grund: Die Perfluorkohlenstoff-Luft stand zwei Tage als Fundament im Plan, obwohl eine nicht nachgeschlagene Annahme (c_p = 4k) sie trug (Anhang O.8–O.10).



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
2. **Eine Welt mit Gesetzen** (das hat keines der anderen vier Spiele): Alles folgt aus *einer* Entscheidung – klein und 1000-fach schwer. Daraus die schwere Luft (stabiles Radon aus dem Uran, Schall 144 m/s, der Falke über dem Grund fast überall im Überschall, Schnee auf den Gipfeln über warmem Meer), der Tag von 20 Minuten, der rückwärts drehende Grünhafen, der hängende Mond, die warme, radioaktive Kruste ([13](#weltenbau)). Die Kohärenz **ist** der Inhalt, nicht die Kulisse.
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
| Schwerluft | **Anomalös stabiles Radon** (222 u) aus dem Zerfall von Uran – die Luft des **ganzen Universums**; Grünhafen: 1 bar, 20 % O₂, Schall 144 m/s. Ohne sie hält kein Körper Luft, erst ab etwa 90 km Radius | [13.13](#luftchemie), [13.10](#schwerluftuniversum), Fragen 35, 59 |
| Atmosphären | Die Skalenhöhen im Spiel folgen 222 u (Grünhafen seit 0.6.66: 184 u mit O₂, 293 K, 1 350 m) und der **Bodentemperatur** jedes Körpers (Grünhafen 293 K seit 0.6.66, Glutstein 500 K, Dünenkamm 200 K, seit 0.6.54; Dämmer 90 K, aber Staub statt Gas); Dämmer hat keine Luft, nur eine Geysir-Hülle | [13.10](#schwerluftuniversum) |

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
  - *Startwerte* (Vorschlag, noch abzustimmen): Kapsel 180 kg mit Sitz, Luke, zwei Stunden Luft, Barometer, Thermometer und Notizbuch; zwölf umgebaute Motoren mit zusammen 60 kg Treibstoff und 1 400 m/s Ausströmgeschwindigkeit. Im Leeren sind das 1 400 · ln(240/180) ≈ **400 m/s** – genug für den Luftrand (2–6 km), nicht für eine Bahn: Die Luft frisst bei 7,7 kg/m³ (seit Frage 59; vorher 2,8) das meiste, und steuern kann die Kapsel fast nicht (nur Flossen, kein Schubvektor).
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
| 3 | Was kostet die Reise zu anderen Sternen, damit die Entfernung zählt? | offen: kein Rückweg, nur das Mitgenommene, die Heimat verändert sich. Seit Frage 55 gilt das echte c ([13.1](#licht)): Zeitdehnung spielt keine Rolle, „die Heimat verändert sich“ kommt allein aus der Reisedauer (bei 250 m/s 120 Jahre zum nächsten Stern). |
| 4 | Wie reist man zu anderen Sternen, langsamer als das Licht? | offen; erst wenn das Standard-System spielbar ist |
| 5 | Wie klein dürfen Monde und Asteroiden werden, und darf ihre Schwerkraft unter 5 m/s² fallen? | **ja** (7. Dezember 2026): Kiesel hat 0,7 m/s² (seit 0.6.17, vorher 0,4), der Jetpack bringt in die Umlaufbahn |
| 6 | Astronaut in der Ich-Perspektive oder von außen? | **beides**, X wechselt (7. Dezember 2026) |
| 7 | Wie groß werden die äußeren Planeten? | **beantwortet (9. Dezember 2026, [13.23](#stand)):** Ein Wasserstoffriese war ohnehin unmöglich, und der frühere Mini-Neptun (100 km, g 28) hätte 4,2·10¹⁸ kg – 83-mal die alte Sonne. Mit der ×100-Sonne erlaubt R7 **m ≤ 1,2·10¹⁶ kg** (m/M ≲ 2,4·10⁻³); der äußere Körper ist ein **Wasserplanet** (2× Grünhafen, 11,9 km, 50 % Wasser, 5,4 Hill-Radien bei 5,99 Mio km) mit flüssigem Ozean, wenn die Luft dick genug ist |
| 8 | Soll der Jetpack auf Grünhafen abheben (wie Outer Wilds) oder nur auf leichteren Körpern (wie KSP)? | vorerst KSP: 8 m/s² gegen 9,81 m/s² auf Grünhafen, der Heimatplanet gehört dem Schiff |
| 9 | Wo liegen Asteroidengürtel und Ringfels? | **entschieden (8. Dezember 2026):** Ringfels liegt außerhalb des Gürtels. Mit den Planeten wanderte der Gürtel später am selben Tag auf 183–193 km, Ringfels damit auf etwa 290 km. |
| 10 | Welche Gravitationskonstante und welche Dichten gelten in dieser Welt? | **Neu entschieden (11. Dezember 2026, Frage 62): Maßstab 1:100, G = 100× real, Grünhafen R ≈ 63,5 km mit Erddichte. Alles mit G = 1000× ist überholt, bis es neu gerechnet ist ([13.0](#neu-1-100)).** *Bisher:* offen; kommt mit dem Weltblatt ([13.2](#sonne)). **Anker seit 0.6.20:** Grünhafen hat 9,81 m/s²; bei der Standardgröße Kopernikus (12,7 km breit) ist das mit Erddichte genau die 1000-fache Konstante. Bei „Groß“ (2 600 m) wäre Grünhafen mit 1000-facher Konstante etwa 13 500 kg/m³ dicht, mit Erddichte bräuchte es etwa die 2 450-fache. |
| 11 | Wie viel Treibstoff hat der Falke bei Kopernikus (damals „Test“)? | **entschieden (8. Dezember 2026):** 1 900 m/s (sparsamere Triebwerke statt mehr Treibstoff, Masse und Flugverhalten bleiben), dazu Landestationen mit Tank auf Dünenkamm und Frostkern. |
| 12 | In welche Richtung drehen sich die Planeten, und wo ist Norden? | **entschieden (8. Dezember 2026), gebaut in 0.6.21:** Norden liegt auf −y. Alle Bahnen laufen von +y aus gesehen im Uhrzeigersinn, von Norden aus also gegen ihn, und die Planeten drehen sich meist im selben Sinn wie ihre Bahn: der Boden zieht nach Osten, die Sonne geht im Osten auf, wie auf der Erde. **Grünhafen ist seit 0.6.23 die Ausnahme** (Wunsch des Spielers, „Anomalie!“): rückwärts, die Sonne geht im Westen auf. Norden ist bei einem drehenden Körper das Ende seiner Achse auf der Seite des Bahnpols, auch wenn er rückwärts dreht (wie bei der Venus); die Navball zeigt Kompass und Kurs danach. |
| 13 | Welcher Glanz soll abschaltbar sein? | **entschieden (8. Dezember 2026):** Glanzlichter auf Metall und Wasser, das Strahlen der Sonne, das Leuchten des Kometenschweifs |
| 14 | Bleibt die Liste der Körper oben links in der Karte (nur ohne die Ziel-Knöpfe), oder fällt sie ganz weg? | **entschieden 8. Dezember 2026:** sie bleibt und ist klappbar (Wunsch des Spielers, gebaut in 0.6.38): die ganze Liste, Flugkörper, Stationen, die Monde je Planet und der Gürtel |
| 15 | Welche Körper haben im Namensgeber-Modus von Anfang an Namen? | **entschieden (8. Dezember 2026, gebaut in 0.6.46):** die Sonne, der Heimatplanet, seine Monde und die Planeten (alles, was um die Sonne kreist, außer Brocken und Komet). Die Monde anderer Planeten, die Brocken, der Komet und alles Ferne sind Funde: Fragezeichen, bis man dort war |
| 16 | Refraktion ehrlich (kaum zu sehen) oder bewusst übertrieben? | offen, siehe Wunschliste E |
| 17 | Was ist mit der logarithmischen Atmosphäre gemeint? | **geklärt (8. Dezember 2026):** Gemeint war die exponentielle Abnahme, und die gibt es schon; der Spieler dachte, sie sei linear. Nichts zu tun |
| 18 | Mobil früh oder am Ende? | **früh (entschieden 8. Dezember 2026):** direkt nach den Fehlern; jede neue Bedienung geht ab jetzt auch mit Touch |
| 19 | Ist die Spielzeit die echte Zeit dieser Welt? | **entschieden (8. Dezember 2026):** ja, kein Zeitraffer für die Biologie; Folgen in [13.3](#zeit) und [13.4](#leben) |
| 20 | Warum hält Grünhafen seine Luft? | **entschieden 8. Dezember 2026: Weg 2**, langsamere Teilchen bei gleicher Temperatur – seit Frage 59 als **Atome** (anomalös stabiles Radon, 222 u), nicht als Moleküle. *Damals:* schwerere Moleküle (etwa 220 u). Mit der Skalenhöhe des Spiels (1,1 km) hält die Luft etwa eine Million Jahre, und die steile Abkühlung erklärt den Schnee auf wenigen hundert Metern ([13.6](#luft)) |
| 21 | Weltraumcenter: Was passiert beim Start, wenn auf dem Platz noch ein Fahrzeug steht? | **entschieden 8. Dezember 2026, wie in KSP:** Es wird geborgen, seine Mannschaft geht zurück in die Basis (gebaut in 0.6.33, auch beim Notruf) |
| 22 | Beginnt ein neues Spiel im Weltraumcenter oder wie bisher direkt auf dem Landeplatz? | **entschieden 8. Dezember 2026: im Weltraumcenter** (gebaut in 0.6.34) |
| 23 | Sind in dieser Welt alle Atome schwerer (Kernteilchen etwa 8-mal, das Elektron gleich)? | **durch 13.8 überholt (8. Dezember 2026): nein**, nicht nötig. Das Hauptgas ist ein schweres Gas (seit Frage 59: stabiles Radon), Sauerstoff ist ein Strom im biologischen Kreislauf (seit Frage 59: 20 %), die Atome bleiben normal ([13.8](#schwerluft)) |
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
| 35 | Gibt es die Schwerluft nur auf Grünhafen, und was ist mit einer Luft ohne sie? | **entschieden 8. Dezember 2026 (gerechnet, [13.10](#schwerluftuniversum)):** Das Gas ist **die Luft dieses Universums** – überall dort, wo uranhaltiges Gestein ausgast und der Körper sie halten kann (seit Frage 59: sie *ist* Radon, stabil, aus dem Zerfall von U-238). Eine Luft **ohne** sie kann auf diesen kleinen Körpern nicht bestehen: Stickstoff wäre in Tagen fort, erst ein Körper von ~90 km Radius hielte auch gewöhnliche Luft (keiner im System, keiner in den Planetengrößen des Spiels). Was es gibt: **kurzfristige Hüllen** (Dämmers Geysire, Glutsteins Verlust) und Mischungen, die je Körper anders sind (Fraktionierung, Geologie). **Offen:** Namen und Spielwerte der Mischungen (Spektrometer je Körper) und ob `check.ts` die Warnung „Gas unter 150 u“ bekommt. **Nachgerechnet am selben Tag (Frage des Spielers):** Gewöhnliche Luft ist doch möglich, wenn **Größe, Dichte und Kälte zusammenkommen** – ein Eisenkern von 10 km Radius bei 90 K (λ 15,7) oder schon 26 km Erddichte bei 288 K (λ 12,2); solche Körper gibt es nur draußen, und man erkennt sie am fehlenden 222-u-Signal ([13.10](#schwerluftuniversum)) |
| 36 | Luft: was beim Durchsehen auffiel ([13.11](#luftspiel)) | **Stand 0.6.48:** (1) ✅ **Wind gebaut** – glattes Feld je Körper (8/12/6/14 m/s), stärker oben, Böen, wirkt auf Auftrieb, Widerstand und Mach, im HUD als „Wind x m/s“; (4) ✅ **Dämmers Hülle ist Staub** (entschieden 8. Dezember 2026), `drag` 0,15 bleibt. **Offen:** (2) **keine Temperatur je Körper** – Glutstein schallt wie Grünhafen, obwohl heiß; (3) **Luftatmung bei 1 gedeckelt** – Glutsteins 1,33 wirkt nur als Auftrieb/Widerstand |
| 37 | Bei welcher Temperatur kondensiert das Schwerluftgas – und damit: wie hoch liegt die Wolkendecke? | **Seit Frage 59 durch die Physik bestimmt:** Radon siedet bei 211 K (Partialdruck 0,8 bar), die **Radon-Decke liegt bei 2,3–3,1 km** ([13.12](#luftschichten)); `deck` seit 0.6.66 bei 2,79 km. *Früher:* **entschieden 8. Dezember 2026 (Spieler): 200 K – gebaut in 0.6.50** als Wolkendecke im Band 1,1–1,6 km (`atmosphere.deck` = 500 bei Groß, Textur aus `world/clouds.ts`, zieht mit dem Wind). Vorschlag war → Wolkendecke in **1,3 km**, darunter die Troposphäre, darüber die strahlende Schicht ([13.12](#luftschichten)). Das ist die Tropopause dieses Planeten und zugleich die sichtbare Wolkenhöhe; eine zweite „Schneegrenze" für den ausgefrorenen Feststoff des Gases folgt daraus. Bei 150 K läge die Decke auf 2,2 km, bei 100 K auf 3,0 km |
| 38 | Wie dick wird der Luftsaum gezeichnet? | **geklärt 8. Dezember 2026:** Die Exosphäre bis 3,8 R ist **unsichtbar** (Vakuum); sichtbar ist der Dunst bis 1–4 km über dem Grund, also **1,15–1,4 R**. Das Spiel zeichnet 1,13 R – etwas knapp. **Entscheidung: 1,25–1,4 R**, gebaut in 0.6.49 als `scale` 1,30 (etwa 2 km Saum) |
| 39 | Bekommt der Wind Bänder statt Rauschen? | **entschieden 8. Dezember 2026 (Spieler): ja, Bänder – gebaut in 0.6.50** (zonale Jets, etwa zwei je Halbkugel, mit der Drehung, 14 % Meridionaldrift, Böen). Die Drehung ist schnell, also gibt es **zonale Bänder** ([13.12](#luftschichten); seit Frage 59 ist die feuchte Luft bedingt labil – Schauer und Gewitter kommen dazu, die Bänder bleiben). Der Wind ist seit 0.6.50 ein Bandfeld; Bänder (Ost–West, rückwärts wegen der Anomalie, 8–15 m/s) wären physikalisch richtiger und für den Ballon schöner |
| 40 | Atmosphären-Daten der anderen Körper richtigstellen | **beschlossen 8. Dezember 2026 (Spieler): Glutstein und Dünenkamm haben fast keine Luft, viel weniger als im Spiel** ([13.13](#luftchemie)). Vorschlag zum Umbau: **Dünenkamm** Skalenhöhe 1 870 m, `drag` 0,03 → **0,012**, Hülle = Staub; **Glutstein** Skalenhöhe 4 280 m (heiß!), `drag` 0,08 → **0,008**, Hülle = Asche, weit und dünn. Folge: Landen dort ist Raketenarbeit, das Fliegen ist wie über einem fast luftlosen Körper. **Gebaut in 0.6.49** (Schnappschuss neu, Weltblatt-Befund: Glutstein λ 0,6 – Luftfaktor 0,13, Abriss 153 m/s; Dünenkamm λ 2,6 – 0,20, 125 m/s) |
| 41 | Gibt es stabile superschwere Kerne (Insel der Stabilität) in diesem Universum? | **entschieden 8. Dezember 2026 (Empfehlung, Spieler hat gefragt): nicht als Fundament.** Die Luft besteht aus **Molekülen** (13.13); die Kernphysik bleibt gewöhnlich. Als **späteren Fund** ist *ein* stabiles superschweres Nuklid in Spuren erlaubt – eine Wissenschaftskette, kein Weltmotor |
| 42 | Wie alt ist das System? | **Entschieden 10. Dezember 2026 (Frage 59, [13.28](#zyklen)): 3 Mrd Jahre** – dann liefert das Uran, das die Luft gemacht hat, genau den Wärmefluss. *Früher:* **Empfehlung 8. Dezember 2026: Milliarden Jahre** (4,6 Mrd, wie die Erde) – Wälder, gereiftes Ökosystem, Krater und die Luft im Gleichgewicht verlangen es. Die Gezeiten-Uhr datiert etwas anderes: **Kiesel wurde vor weniger als ~10⁵ Jahren eingefangen**, ist 3,8 km *innerhalb* des synchronen Radius, wandert ~4 cm/a nach innen und **wird in ~6·10⁴ Jahren an der Roche-Grenze (22,3 km) zum Ring** (bei k₂/Q 10⁻⁵; bei steiferer Kruste 10–100× später) ([13.14](#alter)). Alternative A (System 0,1–1 Mio Jahre) würde 13.4 zerstören |
| 43 | Welches Molekül ist die Luft, und was heißt das für die Häufigkeit? | **Ersetzt am 10. Dezember 2026 durch Frage 59 (ASR).** *Früher* entschieden 8. Dezember 2026: ein **Perfluorkohlenstoff-Gemisch** (C₃F₈ 188 u / C₄F₁₀ 238 u, im Mittel 222 u), aus Vulkanen, chemisch inert, IR-aktiv; Wolkendecke als Band bei 1,1–1,6 km. **Damit ist das Sonnensystem fluorreich** (nicht das Universum): die Wolke, aus der es entstand, war von einem AGB-/Wolf-Rayet-Stern angereichert. Folgen: Flussspat-Kruste, Fluorid-Ozean, halogenfeste Lebewesen ([13.13](#luftmolekuel)) | **Nachtrag 9. Dezember 2026 (Sauerstoff, Frage des Spielers):** Die Luft führt **15 % O₂** (4,5 kPa) – und damit die mittlere Masse bei 222 u bleibt, wird das Trägergas schwerer: **C₄F₁₀/C₅F₁₂ im Mittel ~256 u** (statt C₃F₈/C₄F₁₀). Skalenhöhe 1 099 m, Dichte 2,78 kg/m³ und mittlere Masse bleiben **unverändert** – die Spielwerte ändern sich nicht, nur die Zusammensetzung. Nebenbefund: γ sinkt von 1,33 auf ~1,23, der Schall also von 120 auf ~115 m/s (das Spiel rechnet mit seinem Modell weiter 120).
| 44 | Bleibt Kiesel innen (und fällt) oder zieht er nach außen (und bleibt)? | **entschieden 8. Dezember 2026 (Spieler): er bleibt innen** (damals 29,3 km, seit 0.6.59 28,1 km). 28,1 km liegt eindeutig *innen* (synchroner Radius 31,9 km), also fällt der Mond nach innen und ist in ~6·10⁴ Jahren (k₂/Q 10⁻⁵) an der Roche-Grenze ein Ring – das passt zur stillen, endlichen Stimmung und macht ihn zum Besucher mit Verfallsdatum. Die damals erwogene Alternative a = 34,5 km gibt es nicht: außerhalb des synchronen Radius würde er nach außen wandern, und 34,5 km sind 0,99 Hill-Radien – dort bliebe er nicht gebunden |
| 45 | Woher kommt Kiesel: Gürtel-Fragment oder Sternenvorbeiflug? | **Entschieden (Nachtrag 13.16): ein Einfang von einer Nachbarbahn** (ko-orbital, mit kleiner Relativgeschwindigkeit; Flucht dort 168 m/s – der Einfang ist leicht, nur die Kreisbahn ist das Glück); ein Gürtel-Fragment käme mit ~440 m/s und ließe sich kaum fangen, ein Sternvorbeiflug würde die Planetenbahnen umrühren ([13.16](#systemgeschichte)). **Offen:** welche Spuren das entscheiden (Isotope, Einschlagalter auf Kiesel) |
| 46 | Wie alt ist die Ejekta-Schicht des Anomalie-Einschlags, und war es der einzige? | **offen.** Die Rechnung gibt ~34 m Ejekta und ~4 m Schmelze ([13.16](#systemgeschichte)); messbar wäre die Schicht in der Geologie (13.15) und über Isotope. Ob es weitere große Einschläge gab (Krater, Ringe), gehört zur Geologie |
| 47 | Wie schnell erodiert Grünhafen, und wie alt ist die Oberfläche? | **offen** ([13.15](#geologie)). Die Haut über dem Magmaozean ist dünn und jung, die Inseln tragen aber Wälder; die 34-m-Ejekta-Schicht ist auf den Hochländern weg und in den Becken als Markerschicht erhalten. Zu klären: Erosionsrate (Regen, Wind, steile Hänge), Alter der Oberfläche, und ob die schwere Luft (seit Frage 59: 1 bar ≈ 10 m Wasser ≈ 4 m Gestein) die Strahlung ausreichend abschirmt |
| 48 | Glutstein: 800 K (wie die Daten) oder 1 300 K (echte Lavaseen)? | **entschieden 8. Dezember 2026 (Idee des Spielers): weder A noch B, sondern C** – die Meere sind **Metallschmelzen** (Zinn 505, Wismut 545, Blei 600, Zink 693 K – bei 800 K flüssig), die Kruste ist schwimmende Silikatschlacke, die Exosphäre Metalldampf und Schwefel. Die 800 K bleiben, keine Datenänderung. **Seit 9. Dezember 2026 überholt (Frage 49):** Glutstein hat **500 K** und Schwefelseen; die Metallseen sind die Vergangenheit ([13.19](#langzeit)). **A (frühere Empfehlung)** ([13.17](#planetengeologie)). Bei 800 K ist Basalt an der Oberfläche fest – die „Lavaseen“ im Code (`liquid: lava`) wären erstarrte Schlacke. **A:** Oberfläche 1 300 K → echte Lava, dunkelrot glühend, Schall **255 m/s**, Skalenhöhe **6 955 m**, `top` muss mitwachsen; dafür wird die Landung dort **tödlich** (Hitzeschild/heat-Regel nötig). **B:** 800 K behalten, Meere als Schlacke zeichnen. A kostet eine Datenänderung (ground 800 → 1300, H, top, Schall, Weltblatt) und eine Spielregel, B nur eine Farbänderung |
| 49 | Passt die Oberflächentemperatur zu den Bahnen – und was wird aus Glutsteins Meeren? | **entschieden (9. Dezember 2026)**: Daten an die Bahnen gezogen – **Glutstein 500 K** (Skalenhöhe 2 677 m, Schall 153 m/s, λ 1,0), **Dünenkamm 200 K** (1 249 m, Schall 97 m/s, λ 3,9 – hält seine dünne Luft knapp), Ringfels 110 K (nur Prosa). Glutsteins Meere sind **flüssiger Schwefel** (388–718 K); **die Metallseen gab es früher** – sie erstarrten, als das Treibhaus ausleckte ([13.19](#langzeit)). Umsetzung 0.6.54 |
| 50 | Was treibt die Sonne – und wie alt ist das System wirklich? | **offen, Vorschlag in [13.20](#sonneantrieb) (9. Dezember 2026, Zahlen seit 0.6.59)**: 9,2·10³² J in 4,6 Mrd Jahren (bei den seit Frage 59 entschiedenen 3 Mrd: 6,0·10³² J); Bildungswärme reicht 208 Jahre, metallischer Wasserstoff 1 207 Jahre, Radioaktivität bräuchte **9 Sonnenmassen Uran**; Fusion (6,4·10¹⁴ J/kg) bräuchte mit dem (seit Frage 55 geltenden) echten c 0,29 Sonnenmassen – und scheitert so oder so an der Coulomb-Barriere, nicht an der schwachen Kraft. Vorschlag: Glutkörper als **erklärte Anomalie** – ein Körper von ~20 km unter einer leuchtenden Schale bis 24,4 km; Alter aus Gestein und Gürtel |
| 51 | Wie sieht der Glutkörper aus – heißer Kern in Corona oder 1 291 K als Ganzes? | **entschieden (9. Dezember 2026, Idee des Spielers)**: Der Körper ist **~20 km**, darüber eine **optisch dünne leuchtende Schale bis 24,4 km** (seit 0.6.59; vorher ~10 km und 10–12 km) – sie *ist* die Photosphäre (5 000 K, 2,4 % Emissionsgrad eines Schwarzkörpers). Damit stimmen die 24,4 km im Spiel mit der Physik überein, das Licht ist ein **Linienspektrum** des verdampften Gesteins, und der Körper darunter bleibt innen kalt ([13.20](#sonneantrieb)). Der 1 291-K-Zweig (Dämmerungswelt) entfällt |
| 52 | Ist metallischer Wasserstoff metastabil (ein Weltgesetz)? | **entschieden (9. Dezember 2026): ja.** Er bleibt metallisch, wenn der Druck fällt – ein **Weltgesetz** (real unbewiesen, Silvera 2016). Folgen: Ein Brauner Zwerg **speichert** 4,8·10⁷ J/kg, ein zerrissener gibt sie als **Blitz** frei; und metallischer Wasserstoff wird damit zu einem *Vorrat*, nicht nur zu einem Zustand (Raumfahrt?) ([13.21](#weltall)) |
| 53 | Wie weit ist das weitere Universum – und ist unser System typisch? | **entschieden (9. Dezember 2026, vorläufig und leicht änderbar)**: Der nächste Stern liegt bei **9,5·10¹¹ m** (≈ 2·10⁶ Sonne–Grünhafen-Strecken; Stand [13.29](#nachbarschaft)) = **53 Lichtminuten** (echtes c, Frage 55); mit 250 m/s wäre er in **120 Jahren** zu erreichen. Ein Stern wie unsere Sonne erscheint dort mit +4,2 mag, nur etwa ein Dutzend Sterne sind heller als +6 – der Himmel zeigt **wenige, schwache Punkte**, „Weite und Stille" bleibt ([13.21](#weltall)) |
| 54 | **Woher** kommt die Energie der Sonne – wenn nicht aus ihr selbst? | **beantwortet durch Frage 55 (10. Dezember 2026): aus ihr selbst.** Mit dem echten c ([13.1](#licht)) ist die Ruheenergie der Sonne 4,5·10³⁵ J; 3 Mrd Jahre Licht (6,0·10³² J) kosten **0,13 %** davon. Ein Akkretionsherd müsste 2,3 % der Sonnenmasse schlucken, Vernichtung 0,13 %. Der Vorrat reicht; offen ist nur, *was* ihn umsetzt und gleichmäßig regelt (Frage 56, bewusst offen). *Früher (bei c = 300 km/s): 2 000-mal zu wenig, die Sonne als „Öffnung" – überholt.* |
| 55 | **c = 300 km/s oder 3·10⁸ m/s?** | **entschieden (10. Dezember 2026): echtes c = 3·10⁸ m/s** ([13.1](#licht)). Begründung ([13.23](#stand)): Mit 300 km/s ist die Sonnenenergie kategorisch unmöglich (203 200 % der Masse), der Wind nur radioaktiv denkbar, α müsste skaliert werden; mit 3·10⁸ wird daraus ein Wirkungsgrad von 0,20 %, ein thermischer Wind und ein normales α |
| 56 | Was setzt die 0,20 % der Sonnenmasse um? | **bewusst offen** ([13.25](#modellgrenze)): Enge 1 (viele gleich gute Mechanismen), Reichweite 3 – nach der Regel der Enge wird hier *nicht* weiter gerechnet. Die **Zahl** (0,20 %) ist eng und steht. Zwei Kandidaten, die man *nennen* darf, ohne sie zu wählen: ein kleiner Akkretionsherd im Innern (Akkretion schafft 5,7 %) oder ein Tor. |
| 57 | Bleibt Kiesel bei 29,3 km? | **beantwortet:** der Hill-Radius bleibt bei der Skalierung gleich (34,8 km, weil a ×4,642 und (m/M)^⅓ ×0,215 sich aufheben); gebaut ist Kiesel seit 0.6.59 bei **28,1 km** (11,5 km bei Groß), also 0,806 r_H, Umlauf 24,8 min ([13.23](#stand)) |
| 58 | Wo steht der äußere Gesteinsplanet, und bekommt er einen Mond? | **beantwortet: 5,99 Mio km**, Δ 5,4 R_H, Periodenverhältnis 2,34 (die 2:1-Resonanz bei 5,40 Mio km bricht ein, geprüft). **Ringe** 3,6–6,2 R, **drei Monde** Perle / Muschel / Schaum ([13.23](#stand)) |
| 59 | Woraus besteht die schwere Luft, nachdem die Fluorkohlenstoffe nicht halten ([O.8–O.11](#anhang-widersprueche))? | **entschieden (10. Dezember 2026, Spieler): anomalös stabiles Radon (ASR) und ein UV-schwacher Stern.** Begründung: Eine PFC-Luft speichert in ihren Molekülschwingungen mehr Wärme (c_p/R 22), als sie zum Entweichen braucht – sie strömt am Bondi-Radius ab (O.10). Außerdem macht sie den Planeten temperaturgleich: 12 K/km, keine Hebungswolken, kein Schnee (O.8, O.9). ASR ist einatomig (c_p/R 2,5): gebunden, steile trockene Abkühlung (60–105 K/km je nach O₂/N₂-Anteil), feuchte Abkühlung ~20–30 K/km, Wasser kondensiert beim Heben, Schall 134–159 m/s. **Die Anomalie ist ein einziges stabiles Nuklid (Rn-222)**; das Gas selbst entsteht gewöhnlich aus dem Zerfall von U-238 (260–580 ppm U, das zugleich 0,13–0,28 W/m² Wärme liefert). **Der Stern gibt kaum EUV**, damit die Oberschicht kalt bleibt (≤ ~85–110 K für Jahrmilliarden, O.11) – eine Entscheidung über sein ohnehin freies Spektrum (13.20). **Mischung entschieden (10. Dezember 2026, Spieler): 1 bar, 20 % O₂, ~80 % ASR, nur Spuren N₂ u. a.** (Folgen in O.12: Schall 144 m/s, 80 K/km trocken, Schneegrenze 350–660 m bei 20–23 °C am Meer, Radon-Wolkendecke bei 2,3–3,1 km, Feuer brennt, O₂ ist ein Strom mit ~5 000 Jahren Verweilzeit, bei ~3 Mrd Jahren Systemalter liefert das Uran genau 0,72 W/m²). **Bewusst offen:** ob auch Rn-220/219 stabil sind (erst wenn es Folgen hat). **Entschieden (10. Dezember 2026, Spieler): die Wolke war thoriumarm** (der Wärmefluss bleibt bei ~0,72 W/m², allein aus dem Uran, das auch die Luft gemacht hat), **das System ist 3 Mrd Jahre alt** (dann liefern ~1 500 ppm U genau 0,74 W/m²), **Feuer und Kohle gibt es** (20 kPa O₂ brennt heißer als auf der Erde; das entweichende O₂ hinterlässt reduzierten Kohlenstoff, also Kohle- und Öllager). **Offen:** wie die Oberschicht sich kühlt, Salzlauf (Radon gefriert bei 202 K). **Ersetzt** Frage 43 (Perfluorkohlenstoffe) und die Fluor-Begründung aus 13.13/13.21; **der Haupttext ist umgeschrieben (10. Dezember 2026):** 13.12 und 13.13 neu, die übrigen Stellen angepasst oder mit Stand-Vermerk; der Code ist noch nicht nachgezogen ([13.12](#luftschichten) Punkt 10) |
| 60 | Gibt es auf Grünhafen Warmblüter, schnelle Jäger und Fische – oder bleibt die „kalte“ Biologie (Wechselwarme, Medusenmeer)? | **entschieden (10. Dezember 2026, Spieler): Warmblüter ja, an Land und im Meer – eher wie auf der Erde.** Die kalte Biologie folgte nur aus 4,5 kPa O₂; seit Frage 59 (20 kPa) erzwingt die Luft nichts davon. Das Eigene der Biosphäre kommt aus Minutentagen, Linienspektrum, knappem Stickstoff und O₂ als Strom ([13.4](#leben)) |
| 61 | **Kann Grünhafen rückwärts drehen – und überhaupt schnell?** | **Neu (11. Dezember 2026, [Weltkarte](weltkarte.md) 5.12):** Bei G = 100× um einen K-artigen Stern (Jahr 3–7 Tage) wird Grünhafen in 10⁴–10⁸ a gebunden; offen, ob die 10-bar-Luft (thermische Flut) eine eigene Drehung hält. *Bisher:* **offen, eng (10. Dezember 2026, gerechnet und blind geprüft, [Weltkarte](weltkarte.md) P2 und 5.2):** Die thermische Flut der Luft hält die Drehung *für sich allein* (Gestein mit Q ≈ 750, plausibel; Wärme dann nur 0,03 W/m²). Aber die Sonne zieht auch eine **Meeresflut von ~10 m alle 10 min** – bei 86 m mittlerer Tiefe nahe der Resonanz – und eine Schwereflut der Luft. Jede ist 10- bis 1 000-mal stärker als die thermische Flut und bremst die 20-min-Drehung in **4–500 Jahren** ab (Meer 86 m: ~4 a; 2 km: ~500 a). Ursache ist das 59-min-Jahr: die Flut wächst mit n². Wege: (a) gebundene Drehung (Tag = Jahr), (b) Bahnen weiter außen (Flut ∝ a⁻³, Reibung ∝ a⁻⁹), (c) eine Weltsetzung, (d) Drehung als junges Ereignis, (e) **3:2-Resonanz wie Merkur** (Vorschlag des Spielers, 11. Dezember 2026: Sonnentag 119 min). **Gerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.3): scheitert an der Energie** – die Resonanz hält leicht, und die 3:1-Nähe zu Dünenkamm gäbe e ≈ 0,01, aber der Zustand dissipiert ≥ 3·10⁶ W, und das müsste die Bahn zahlen: in 3 Mrd a das 130-fache ihrer ganzen Energie. Ohne Energieproblem bleibt nur die gebundene Drehung (1:1). **Neu und unabhängig vom Weg:** Kiesel (rückläufig) wandert durch die Flut nach innen und stürzt in ~10³–10⁵ a ab (Teilfrage 18). Entscheidung des Spielers nötig, **bewusst noch nicht getroffen** (10. Dezember 2026). Die 18 Teilfragen (Teilfrage 2 beantwortet: die Schwereflut der Luft bremst in ≤ 100 a, Weltkarte 5.4; vorrangig ist Frage 62), die vorher zu klären sind (Meerestiefe, Schwereflut der Luft, Magmaozean gegen Q, Gesteinsverhalten, was die Drehung im Spiel leisten muss, Neigung, Kiesel, andere Körper, Ausfrieren der Luft bei (a), Faktor und Folgen bei (b), Kosten von (c) und (d)), stehen in der [Weltkarte 5.2](weltkarte.md) |
| 62 | **Hält Grünhafen seine Luft überhaupt?** | **Entschieden (11. Dezember 2026, Spieler): Maßstab 1:100 statt 1:1000 – Grünhafen R ≈ 63,5 km, g 9,81, Erddichte, also G = 100× real; Luft ~10 bar Radon (ASR) mit 1 % O₂ (10 kPa), eine Radonschicht am Meeresgrund legt den Druck fest; das System ist 1 Mrd a alt.** Folgen und was neu zu rechnen ist: [13.0](#neu-1-100). *Bisheriger Stand:* offen, die engste Frage der Welt (11. Dezember 2026, zweimal gerechnet und blind geprüft, [Weltkarte](weltkarte.md) 5.4 und 5.5): nein – bei R = 6,35 km hält keine Luft, bei keinem Bahnabstand.** Die Fluchtgeschwindigkeit (353 m/s) ist zu klein: λ am Boden 4,7, für O₂ 0,8. Die Luft hat keine Exobase, sie strömt als Parker-Wind bzw. über den Hill-Radius ab – in Minuten bis Tagen, und selbst wenn nur die Energie bremst, in 10³–10⁷ a. Die Bindungsenergie der ganzen Luft entspricht 20 Tagen Sonnenlicht. Weiter außen hilft nicht (λ hängt nicht am Abstand). **Was hilft:** λ ∝ g·R – für Radon R ≥ ~30 km (v_esc ≥ 0,8 km/s), für O₂ R ≥ 100–280 km (1,4–2,4 km/s); oder eine Weltsetzung. Die bisherige Haltezeit-Rechnung (13.12 Punkt 4, Exobase bei r = R) war falsch. **Grundentscheidung des Spielers nötig; Frage 61 (Drehung) wird danach neu gerechnet.** Option 1 durchgerechnet ([Weltkarte](weltkarte.md) 5.6): Radon braucht R ≥ 25 km (Oberschicht 150 K) bzw. 49 km (300 K), Fluorkohlenstoffe ähnlich (dann sind sie gebunden und 12 K/km erdähnlich – aber ihre Herkunft ist offen), Xenon ~1,7× mehr, Erdluft ab ~200–400 km ohne jede Anomalie; bei Gesteinsdichte heißt das G ≈ 250× (25 km) bis ~17× (380 km) statt 1 000×. Die Obertemperatur hängt am UV des Sterns, an einem IR-Kühler (CO₂-Spuren oder PFC) und an der Wellenheizung durch die Fluten. **Radon- gegen C₃F₈-Planet durchgerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.7):** Hauptgas hält bei ~31–45 km (Radon, warme Oberschicht) bzw. ~27–33 km (C₃F₈, kühlt sich selbst); das Jahr muss einige Tage lang werden, die Sonne 10⁵–10⁶-mal schwerer. **Sauerstoff hält bei keiner der beiden Größen** (fort in ~2–5·10⁴ a, Nachliefern nicht tragbar) – atembare Luft braucht R ≥ ~130–310 km. **Kalte Oberschicht hilft nicht** (blind geprüft, [Weltkarte](weltkarte.md) 5.8): die Diffusionsgrenze ist temperaturblind, Drosseln erst unter ~45–95 K, wo das Hauptgas längst ausfriert und reines O₂ oben die Lage verschlimmert; realistisch R ≈ 150–300 km. Neu und eng für jede Größe: nicht-thermischer Verlust (O₂⁺-Rekombination) leert die O₂-Luft bei sonnenartigem EUV in ~0,5–1,5 Mrd a – der Stern muss EUV-arm sein oder der Planet ein Magnetfeld haben. **Entschieden (11. Dezember 2026): Der Stern bleibt UV-arm.** **Setzung des Spielers: Es gibt keine Menschen in diesem Universum, und keine kommen zu Besuch; der Spieler versetzt sich in die einheimischen Aliens.** „Atembar“ heißt also „was die Aliens brauchen“, nicht 20 kPa O₂. Eigene Überschlagsrechnung (Stufe C, noch nicht blind geprüft): Jedes leichte, nicht kondensierende Gas (O₂, H₂, CH₄) entweicht bei ~30 km in ~3–8·10⁴ a, egal ob oxidierend oder reduzierend; der Wasserverbrauch wächst mit seinem Anteil in der Luft (O₂ bei 20 %: ~224 km je 3 Mrd a; bei 1 %: ~11 km; H₂ bei 1 %: ~28 km; bei 0,1 %: ~3 km). Der Hebel ist also der Anteil des Atemgases, nicht die Chemie. NH₃ und H₂S frieren in der Radon-Luft kaum stärker aus als das Radon selbst (Kältefalle schwach), Wasser sehr gut. Bei einem großen Planeten ist reduzierend schlechter (H₂ bräuchte ~16× den Radius). **Dichte Luft durchgerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.9):** Höchstdruck Radon ~9–10 bar, C₃F₈ ~4,4–5 bar (Kondensat sinkt ins Meer und legt den Druck fest; Radon-Hydrat könnte ihn auf 1–5 bar drücken). Dichte Luft senkt den Verlust, erschwert aber das Atmen: große aktive Aliens brauchen bei 0,8–2 bar ~4–5 kPa O₂, bei 10 bar ~7–8 kPa. Bestes Paar: Radon 5–10 bar mit ~1 % O₂ und Vogellungen – ~3–4 km Wasser je 1 Mrd a O₂-Zeit (≈ Erdmeer). Hauptgas hält bei 30 km nur mit Oberschicht ≲ 180 K (Radon), bei 45 km bis ~275 K – Radius lieber ~45 km. Wind bei 10 bar wie Wasserströmung, Radonwolken ab 120 m, Kondensatseen am Meeresgrund. C₃F₈: erdähnliches Wetter, aber riesiges Treibhaus und keine bekannte Herkunft |
| 63 | **Woher kommen 10 bar Radon – und wohin mit der Wärme?** | **offen, eng (11. Dezember 2026, eigene Überschlagsrechnung, Stufe C):** Die Luft wiegt 8,7·10⁻⁴ der Planetenmasse (plus die Radonschicht am Meeresgrund). Aus U-238 in 1 Mrd a: ~6 500 ppm Uran im ganzen Planeten, alles Radon ausgegast – das heizt heute mit **~23 W/m²** (Erde 0,09, Io ~2,5): eine Vulkanhölle. Bei 3 Mrd a: 2 500 ppm, 6,5 W/m²; bei 4,5 Mrd a: 3,8 W/m². Der 1:100-Maßstab verschärft das ×10 (Wärme je Fläche ∝ R), das junge Alter ×3,5. Auswege: Radon ursprünglich (stabiles Rn-222 schon im Nebel – dann wäre es selten wie Xenon und bräuchte eine Anreicherung), weniger Druck, älteres System, oder ein anderer Weg. Blind zu prüfen. **Spieler (11. Dezember 2026):** Das Systemalter ist locker (Panspermie); Radon kann sich Milliarden Jahre vor der O₂-Zeit sammeln – der Wasserverbrauch hängt nur an der Dauer der O₂-Zeit (bestätigt in eigener Rechnung). Bevorzugt: Radon war schon in der Urwolke. **Idee des Spielers: Sterne leben von Kernspaltung statt Fusion und erzeugen über Jahrmilliarden Radon, Supernovae streuen es.** Erste eigene Einschätzung (Stufe C): Spaltung erzeugt kein Radon (Bruchstücke ~90–150 u), Rn-222 entsteht nur durch Alpha-Zerfall von U-238 – Spaltung verbraucht also den Vorläufer; Spaltbrennstoff muss zuerst erbrütet werden (r-Prozess braucht Eisen aus Fusion, der Urknall liefert nur H/He). Tragfähig ist die Richtung „die Sterne dieses Universums erzeugen viel mehr Aktinide“ – dann zerfällt U im All zu Radon, aber neben dem Radon bleibt Uran (Rn/U ~1–4 je nach Alter der Galaxis), und ein Gesteinsplanet hält Uran besser als ein Edelgas. Zu rechnen mit der Sonne (13.2) bei G = 100×. **Gerechnet und blind geprüft ([Weltkarte](weltkarte.md) 5.11):** Es braucht ~3,9·10⁻³ der Planetenmasse an Radon (das Meer löst so viel wie die Luft). Radon aus Uran: 0,5–3 % Uran, 5–500 W/m², innen geschmolzen, Lava frisst den O₂ in ~100 a – **scheidet aus**. Radon aus der Urwolke: Anreicherung ~2·10⁵, Einfangen unmöglich (Bondi-Radius < R). Beide Wege sind dieselbe Anomalie. Bleibt: eine Setzung „Radon von Anfang an“ oder Sterne mit ~10⁵× mehr schweren Elementen (dann muss das Uran fast ganz zerfallen oder vom Radon getrennt sein, Rn/U ≳ 70). Nebenbefunde: Wasser friert ab ~150–200 m Höhe, der Luftdruck folgt dem Tiefenwasser mit 2,5 %/K. **Korrektur des Spielers (11. Dezember 2026):** gemeint waren Sterne, die ihre Energie aus **radioaktivem Zerfall** (u. a. Uran) beziehen, nicht aus Spaltung; woher die schweren Elemente kommen, ist offen. **Bevorzugt:** Die Sterne erzeugen viel mehr schwere Elemente, viele Mrd a Zerfall reichern das Radon an, dazu eine Trennung von Radon und Gestein in der Scheibe (Radon-Schneegrenze). Die Idee, dass die Stabilitäts-Anomalie selbst Radon erzeugt, ist zurückgestellt. Erste eigene Einschätzung (Stufe C): Zerfall liefert höchstens ~2·10¹³ J/kg (volle U-Kette), 30× weniger als Wasserstofffusion – als Sonnenquelle in der Sonnenrechnung zu prüfen; Radon als „Asche“ der Zerfallssterne passt aber gut. **Enger Punkt: Thorium** – es entsteht mit dem Uran (~1,7×), zerfällt viel langsamer (14 Mrd a) und endet nicht in Radon; nach 15–27 Mrd a stehen noch Th/Rn ≈ 0,5–1, das heizt den Planeten ohne Trennung mit ~6–11 W/m², mit 10facher Trennung ~0,6–1,1 W/m². Für erdähnliche ~0,1 W/m² muss die Scheibe Radon gegenüber Gestein ~50–100× anreichern. **Blind geprüft ([Weltkarte](weltkarte.md) 5.12):** Bei 10⁵× schweren Elementen reicht das Radon (0,4–0,6 % des Gesteins), aber Rn/Th bleibt ≤ 5; nötig ist eine Trennung um ~10–300×. Die Radon-Schneegrenze (55–60 K) schafft 2–10× und bringt viel Wasser mit. Nebenwirkungen: Xenon ~30× häufiger als Radon, Platin und Gold so häufig wie Eisen. Die Zerfallssonne trägt nicht; die Sonne ist ein normaler Fusionsstern. **Frage des Spielers (11. Dezember 2026): Xenon-Luft statt Radon?** Eigene Überschlagsrechnung (Stufe C, nicht blind geprüft): Xenon ist echt stabil – **die Anomalie „stabiles Radon“ entfiele**; bei 10⁵× schweren Elementen ist es 30× häufiger als Radon und nicht radiogen (kein Thorium-Zwang aus der Herkunft). 10 bar Xe: Dichte 58 kg/m³, Schall 170 m/s, Skalenhöhe 1,86 km, trocken ~65 K/km, Xenon-Wolken erst ab ~1,5 km (Radon: 120 m); O₂-Verlust ~0,5–0,6× (kleineres Δm). **Haken:** hält bei 63,5 km nur mit Oberschicht ≲ ~230 K (Radon ≲ ~390 K) – mit sonnenartigem XUV braucht es einen IR-Kühler (CO₂ wie bei Venus/Mars); kein Xenon-See am Meeresgrund (Sättigung bei 280 K erst 48 bar), aber Xenon-Hydrat im kalten Tiefenwasser könnte den Druck auf wenige bar ziehen; Xenon muss als Eis (unter ~45 K) in den Planeten. |

<a id="weltenbau"></a>
## 13. Weltenbau: Gesetze dieses Universums

Eigener Abschnitt seit 8. Dezember 2026 (Wunsch des Spielers): was in dieser Welt gilt, warum, und was daraus folgt. Spielregeln stehen weiter oben, hier steht die Welt. Neue Festlegungen kommen hierher, auch die, die nur Überlegung sind; jeweils mit Datum und ob entschieden.

**Was schon feststeht** (Kurzfassung, Einzelheiten in den Abschnitten):
- **Maßstab (neu entschieden 11. Dezember 2026, Frage 62): 1:100.** Grünhafen ist eine Erde mit R ≈ 63,5 km, g 9,81, Erddichte, also **G = 100× real** (Kerbin ist ~9,5× größer). Fluchtgeschwindigkeit 1,12 km/s, Kreisbahn am Boden 789 m/s, Umlauf 8,4 min. Was neu zu rechnen ist: [13.0](#neu-1-100).
- ~~**Schwerkraft:** Bei der Standardgröße Kopernikus ist Grünhafen mit Erddichte eine Erde bei der 1000-fachen Gravitationskonstante (Frage 10).~~ (überholt durch 1:100) Alles ist klein und dicht, Monde und Ringmonde sind teils viel dichter als Eisen.
- **Licht:** echtes c = 3·10⁸ m/s (Frage 55, [13.1](#licht)).
- **Die Sonne** ist ein kompakter glühender Körper ohne Fusion, ihre Energiequelle ein Rätsel ([13.2](#sonne)). **Sie gibt kaum EUV** (entschieden 10. Dezember 2026, Frage 59): Nur so bleibt die Oberschicht der Radonluft kalt genug, um zu halten.
- **Zeit:** Die Spielzeit ist die echte Zeit (entschieden 8. Dezember 2026, [13.3](#zeit)).
- **Luft (neu entschieden 11. Dezember 2026, Frage 62): ~10 bar, 99 % ASR, 1 % O₂ (10 kPa).** Am Meeresgrund liegt eine Schicht flüssigen Radons (4,4 g/cm³); sie legt den Luftdruck auf den Sättigungsdruck des Tiefenwassers fest (~280 K → ~10 bar). Kein Mensch atmet hier – die einheimischen Aliens haben Vogellungen ([Weltkarte](weltkarte.md) 5.9). Feuer brennt praktisch nicht. **Das System ist 1 Mrd a alt** (Panspermie). *Bisher (Frage 59):* Grünhafens Luft ist **1 bar: 80 % anomalös stabiles Radon (ASR), 20 % O₂**, Spuren von N₂ und CO₂ (184 u im Mittel). Das Radon entsteht aus dem Zerfall von U-238 (~1 500 ppm im Planeten, thoriumarm, System 3 Mrd Jahre alt) und bleibt, weil Rn-222 in diesem Universum stabil ist – **die vierte Anomalie**, eine einzige Kernsorte. Die Luft ist gebunden, kühlt trocken mit 80 K/km und feucht mit ~20–30 K/km ab, Schnee liegt über 350–660 m, die Radon-Decke bei 2,3–3,1 km, der Schall läuft mit 144 m/s, Feuer brennt ([13.12](#luftschichten), [13.13](#luftchemie); Rechnungen in Anhang O.8–O.12). **Sie ist die Luft des ganzen Universums**: Wo uranhaltiges Gestein altert, entsteht ASR ([13.10](#schwerluftuniversum)).
- **Drehsinn:** Die Bahnen laufen von Norden (−y) aus gesehen gegen den Uhrzeigersinn, die Planeten drehen sich meist mit. **Grünhafen ist eine Anomalie** und dreht sich rückwärts (Frage 12, [Drehung](#drehung)).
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

<a id="licht"></a>
### 13.1 Lichtgeschwindigkeit und Schwarze Löcher

Entschieden am 7. Dezember 2026 (c = 300 km/s), **neu entschieden am 10. Dezember 2026 (Frage 55): c ist das echte, 3·10⁸ m/s.** Das langsame Licht ist aufgegeben – es machte die Sonne energetisch unmöglich, verlangte ein skaliertes α und brachte im System nichts Spürbares.

- **Im System spürt man c nicht.** Quer durchs System braucht das Licht etwa 20 ms, der Falke schafft mit vollem Tank (1 900 m/s) 6·10⁻⁶ c. Zeitdehnung und Höchstgeschwindigkeit sind für das Spiel ohne Bedeutung.
- **Lichtzeiten:** Sonne → Grünhafen **1,6 ms**, Sonne → Gürtel ~7 ms, zum nächsten Stern ([13.29](#nachbarschaft), 9,5·10¹¹ m) **53 Minuten**. Funk hat im System keine merkliche Laufzeit.
- **Was c bestimmt:** Die Sonne bezahlt 3 Mrd Jahre Licht mit **0,13 %** ihrer Masse-Energie ([13.20](#sonneantrieb)) – der Vorrat reicht, offen ist der Umsatz (Frage 56). Die Feinstrukturkonstante bleibt 1/137, Atome und Chemie sind die irdischen. Der Lichtdruck am Boden ist 7,4·10⁻⁶ Pa (1,64-mal irdisch).
- **Größe Schwarzer Löcher:** r = 2·GM/c². Bei unserer Sonne (mit G = 1000× real) wären das 7,4 µm; ein Loch mit 1 km Radius bräuchte 1,3·10⁸ Sonnenmassen. Schwarze Löcher sind damit in diesem System keine Spielobjekte.
- **Sternreisen** sind langsam, nicht relativistisch: bei 250 m/s 120 Jahre zum nächsten Stern. „Die Heimat verändert sich" (Frage 3) kommt aus der Reisedauer, nicht aus Zeitdehnung.

<a id="sonne"></a>
### 13.2 Die Sonne ist kein gewöhnlicher Stern

> **Neu gerechnet am 11. Dezember 2026 (Maßstab 1:100, G = 100×, blind geprüft, [Weltkarte](weltkarte.md) 5.12): Die Sonne kann ein gewöhnlicher Fusionsstern sein** – K-artig, ~3,5–4,5·10⁻⁴ M☉ (7–9·10²⁶ kg), T_eff ~4 000–5 500 K, Abstand 0,013–0,025 AU, Jahr 3–7 Tage, Hill-Radius 43–78 R, Lebensdauer mehrere Mrd a. Die Zerfallssonne (Idee des Spielers) trägt nicht. **Neue Folgen:** Grünhafen wird in 10⁴–10⁸ a gebunden (Frage 61); die Korona gibt XUV wie die Sonne – „UV-arm“ gilt nur fürs nahe UV (Widerspruch zur Setzung, offen). **Der Abschnitt unten gilt für G = 1000× und ist überholt.**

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
| **Luftdruck** | 1 bar (13.12, Frage 59) | **Wasser siedet bei 100 °C** wie auf der Erde. Leben über 100 °C gibt es nur unter Wasser (in 100 m Tiefe bei 11 bar: ~185 °C), also **nur an Hydrothermalquellen** – das *einzige* Heißwasser-Labor der Welt. *(Bis 10. Dezember 2026: 0,3 bar, Wasser siedet bei 69 °C.)* |
| **Luft selbst** | 7,7 kg/m³, 80 % **anomalös stabiles Radon** (222 u), Mittel 184 u (13.13) | Radon ist ein **Edelgas**: chemisch träge, nicht radioaktiv, im Infraroten durchsichtig. Für Lebewesen ist es Ballast – und für irdische Besucher ein **Narkosegas** (0,8 bar). Stickstoff fehlt fast ganz |
| **Sauerstoff** | ein **Fluss**, kein Vorrat: **20 % der Luft = 20 kPa** (wie die Erde); λ_O₂ ≈ 0,7, **τ ≈ 5 000 a** (Anhang O.12) | Atmung wie auf der Erde. **Feuer brennt** – wegen des wärmearmen Verdünners Radon sogar heißer als bei uns. Und weil O₂ entweicht, ist der Luftsauerstoff **nur wenige tausend Jahre alt**: Wer ihn misst, misst die laufende Photosynthese – den Atem der Lebenden, nicht einen Vorrat. Die Photosynthese muss netto ~70 g O₂/(m²·a) nachliefern |
| **Stickstoff** | fehlt fast (nur Spuren N₂) | Stickstoff ist **Gestein**: Nitrate und Ammonium aus der Verwitterung, knapp und teuer. Leben ist hier **N-limitiert** – jeder Eiweißkörper ist ein Bergbauprodukt |
| **Uran** | ~1 500 ppm des Planeten (13.13, 13.15) | Die Kette endet bei Radon, und die starken Gammastrahler der irdischen Uranreihe (Pb-214, Bi-214) liegen *hinter* dem Radon – es gibt sie hier nicht. Die Strahlung kommt aus Alphastrahlern im Gestein (U, Th-230, Ra-226). **Offen:** die Dosis an der Oberfläche und was sie für Mutationsraten heißt. *(Bis 10. Dezember 2026 stand hier „Fluor überall häufig“ – entfallen mit der Perfluorkohlenstoff-Luft.)* |

**Die drei großen Folgerungen** (neu gefasst nach Frage 59).

1. **An Land und im Meer kann geatmet werden wie auf der Erde.** 20 kPa O₂ sind irdisch. Der Deckel, der bis 10. Dezember 2026 hier stand (4,5 kPa: keine Warmblüter, kleine Gliederfüßer, ein Medusenmeer), **ist mit Frage 59 gefallen**. **Entschieden (Frage 60): Warmblüter an Land und im Meer, eher wie auf der Erde** (Punkt 4). Weil O₂ ein *Fluss* ist (τ ~5 000 a), ist sein Niveau ein *Gleichgewicht der Biosphäre*: Diese Welt liefert ihren Sauerstoff ständig nach und verliert ihn an den Weltraum.
2. **Die Riffe sind der Höhepunkt.** In flachen, warmen, hellen Meeren gibt es Licht *und* Sauerstoff *und* Kalk – das ist der Ort, an dem diese Welt große, schnelle, vielfältige Lebewesen hervorbringen kann (bisherige Entscheidungen zu Riffen und Inseln gelten weiter).
3. **Die Biosphäre leckt.** Ihr Sauerstoff entweicht in den Weltraum; ihre Stickstoffquellen sind Steine. Beides hinterlässt Spuren im Gestein (Oxidationshorizonte aus Milliarden Jahren) und im Verhalten der Luft ([13.14](#alter)) – *messbar*, und damit ein Forschungsauftrag, kein Hintergrundwissen.



**Forschungsidee: der Atem der Lebenden (9. Dezember 2026).** Weil τ(O₂) nur ~5 000 Jahre ist, ist der Luftsauerstoff **kein Vorrat, sondern ein Durchfluss**: Er kommt aus der Photosynthese und geht an den Weltraum. Damit wird eine einfache Messung zu einem der stärksten Sätze dieser Welt: **Wer den Sauerstoffgehalt misst, misst die Biosphäre im Augenblick.**
- **Was man sieht:** Ein O₂-Anteil von 20 kPa heißt „die Photosynthese läuft gerade". Fällt er, ist die Produktion eingebrochen (Jahreszeit? Krise?); steigt er, blüht die Welt.
- **Was man daraus schließen kann, ohne je ein Lebewesen gesehen zu haben:** Die *Menge* O₂ (Gleichgewicht C = Produktion × τ) und das Isotopenverhältnis (¹⁶O/¹⁸O, wie auf der Erde) verraten, *dass* photosynthetisches Leben arbeitet – aus dem Orbit, aus der Luft, ohne Landung.
- **Was es für den Spieler bedeutet:** Das ist der erste echte *Satz* der Weltforschung: „Hier ist Leben" – messbar mit einem Röhrchen und einem Funken Geduld. Es passt zur Erkundungsstufe ([stufen/erkundung.md](stufen/erkundung.md)) und braucht keine neue Technik, nur ein Messgerät.
- **Und die Schattenseite:** Weil der Sauerstoff so jung ist, ist er *empfindlich*. Ein paar Prozent weniger Produktion, und die Luft verliert ihren Sauerstoff in Jahrtausenden – die Biosphäre dieser Welt ist **kein Zustand, sondern eine Leistung**.
**Die kalte Oberschicht bremst das Entweichen – beim schweren Gas viel stärker als beim leichten.** λ = GM·m/(R·k·T) steckt exponentiell im Jeans-Fluss. Für das Radon entscheidet die Temperatur der Exobase, ob die Luft Jahrmilliarden hält (≤ ~86 K bei 3 Mrd Jahren, [13.12](#luftschichten)); der Sauerstoff ist mit λ ≈ 0,7 ohnehin leicht und entweicht diffusionsbegrenzt, also nicht schneller, als er durch das Radon nach oben kommt (Anhang O.12). Dazu kommt die **Kältefalle**: Was ausfriert (Wasser an der Frostgrenze bei 350–660 m), erreicht die Exosphäre nie. Antwort auf die Frage des Spielers (9. Dezember 2026): **Ja, eine kühle Oberschicht verlangsamt die Verluste stark – und sie verschiebt das Gleichgewicht zuungunsten der leichten Gase**, weshalb die Luft mit der Zeit schwerer wird, nicht leichter.

**Die drei offenen Punkte aus Teil 1 sind in Teil 2 beantwortet** (9. Dezember 2026): die Größenobergrenze folgt aus dem Sauerstoff, die Stickstoffquelle ist Gestein, und die Farben folgen aus den Linien der Sonne.


<a id="lebenoekologie"></a>
**Teil 2: Der Kreislauf, die Zonen und die Netze (9. Dezember 2026).** Teil 1 hat gesagt, was möglich ist; hier wird daraus ein Ökosystem. Der rote Faden: **Diese Biosphäre ist kein Bestand, sondern ein Fluss** – und weil alle ihre Flüsse schnell sind, kann man ihnen beim Fließen zusehen.

**1. Die drei Flüsse.**

| Stoff | Was in der Luft steht | Umsatzzeit | Wer liefert, wer nimmt |
|---|---|---|---|
| **Sauerstoff** | 20 kPa (~355 kg/m² Luftsäule) | **~5 000 a** (entweicht) | Photosynthese liefert; Senken sind der Weltraum und das **frische Vulkangestein** ([13.15](#geologie), eine dünne Haut über dem Magmaozean) |
| **Kohlendioxid** | ~0,1–0,3 kPa | ~10⁴ a | Vulkane (4–9·10⁻⁴ kg/m²/a, so viel wie auf der Erde, [13.8](#schwerluft)); Photosynthese und Verwitterung verbrauchen es – der Thermostat aus [13.7](#klima) |
| **Stickstoff** | **nur Spuren** | – | nur Gestein (Nitrat, Ammonium); das Leben recycelt ihn fast vollständig |

Daraus folgt die Arbeitsteilung der drei Stoffe: **Sauerstoff ist die Anzeige** (er zeigt, dass Leben läuft), **Kohlendioxid ist der Thermostat** (er regelt die Temperatur über Jahrmillionen), **Stickstoff ist die Währung** (er ist knapp, und wer ihn hat, wächst).

**Wie viel CO₂ ist da? (Frage des Spielers, 9. Dezember 2026: „kein Treibhauseffekt – also kein CO₂ – also keine Photosynthese?")** Die Schlussfolgerung stimmt nicht, und die Verwechslung ist verbreitet: **Ein fehlender Treibhauseffekt heißt nicht fehlendes CO₂.** Der Treibhauseffekt ist eine *Wirkung* (ein paar Kelvin), CO₂ ist ein *Stoff*. Die Menge folgt aus dem Fluss: Vulkane liefern etwa so viel wie auf der Erde (4–9·10⁻⁴ kg/m²/a, [13.8](#schwerluft)), die Verwitterung nimmt es ([13.7](#klima)) und hält die Verweilzeit bei rund 10⁴ Jahren – daraus ergibt sich eine Säule von **2–6 kg/m²** (Erde: 6), in der schweren Luft (184 u, 1 bar) also **0,1–0,25 kPa oder 800–2 500 ppm** *(bis 10. Dezember 2026, bei 0,3 bar: 0,3–1 %)*. Das ist im Partialdruck, der für Pflanzen zählt, **das Zwei- bis Siebenfache der Erde** (0,04 kPa) und für Photosynthese reichlich (Pflanzen brauchen auf der Erde ab etwa 150 ppm, also 0,015 kPa). Diese Welt ist also nicht CO₂-arm – sie ist nur **treibhaus-arm**, weil das Hauptgas im Infraroten durchsichtig ist und die Sonne allein schon 390 W/m² liefert.
- **Warum es trotzdem *etwas* Treibhaus gibt:** Radon ist ein Atom und im Infraroten durchsichtig; das Treibhaus machen CO₂ und Wasserdampf (der hier nur 4–8 mm Säule hat, Erde 25 mm). Grob sind das **5–15 K** (Anhang O.0 Punkt 3). Dafür ist die **Wolkendecke** hell: Die Albedo 0,3 ist ein *Fit*, der die Wolken schon enthält, und sie ist der freie Regler (13.35), nicht die Temperatur. *(Bis 10. Dezember 2026 stand hier: „Die schwere Luft ist IR-aktiv, 10–20 K“ – das galt für Perfluorkohlenstoff.)*

**2. Die Zonen liegen übereinander, nicht nebeneinander.** [13.12](#luftschichten) hat es ausgerechnet: In der freien Luft liegen zwischen Pol und Äquator nur 1–2 K (polare Landböden sind bis 12–30 K kälter), zwischen Meer und 100 m Höhe **2–3 K** in feuchter, **8 K** in trockener Luft. Das Klima dieser Welt ist vor allem **Höhe und Feuchte** – und damit ist auch die Biosphäre geschichtet wie ein Schnitt durch einen Berg:

| Höhe | Zone | Was dort lebt |
|---|---|---|
| **0–30 m** | **Riff und Brandung** – türkis, vom Ballon als Untiefe zu sehen | Riffbauer mit Kalkskelett, Schwämme, Weichtiere, Krebse, filtrierende Würmer. **Der Höhepunkt der Welt:** nur hier treffen Licht, Wärme, Sauerstoff und Kalk zusammen – ein Riff ohne Fische, wie die Riffe der Frühzeit |
| 30–250 m | offenes Meer und Seegraswiesen | Plankton, Quallenartige, Krebse, kleine Jäger – die Fläche ist groß, das Leben dünner verteilt |
| 0–300 m an Land | **Wald**, oft im Wolkennebel (Wolkenbasis ~50 m; Regen fällt reichlich) | Bäume, Gliederfüßer, Würmer, Pilzartiges, **warmblütige** Weidegänger und Jäger ([Frage 60](#fragen)). Gründe für die *grüne* Farbe: siehe Punkt 7 |
| 300–500 m | Alm und Kräuter, Nebelwald, trockene Hänge kälter als feuchte | zähe Polsterpflanzen, Wanderer zwischen den Zonen |
| **über 350–660 m** (je nach Feuchte) | Schnee und Fels (Gipfel bis 724 m, −2 bis −7 °C) | fast nichts – eine *weiße* Zone mitten auf einer warmen Insel |

**3. Die Uhr im Holz tickt zu schnell, um Spuren zu lassen.** Ein Tag dauert 20 Minuten, ein Jahr 59 Minuten (also **drei Tage**), die Jahreszeiten wechseln alle Viertelstunde. Jahresringe gibt es deshalb **nicht**: Was ein Baum an einem „Jahr" zulegt, ist ein Tag. Und die Tagesringe wären bei 20 Minuten Abstand nur wenige Tausendstel Millimeter dick – unsichtbar. Das Holz dieser Welt ist **gleichmäßig**, und wer sein Alter daran ablesen will, findet nichts. Das ist selbst ein Fund: **Das Holz ist keine Uhr – die Uhr ist der Tag.**
- **Wachstum ist schneller – aber nur um die Hälfte, nicht um das Dreifache.** Was zählt, ist die **mittlere** Einstrahlung über Tag und Nacht: S·(1−A)/4 = **390 W/m²** gegen 238 auf der Erde, also **1,6-mal** so viel Licht je Fläche und Zeit. (Korrektur 9. Dezember 2026: Hier stand „3-mal“, das war ein Rechenfehler, der den kurzen Tag doppelt zählte. Der kurze Tag nimmt nichts weg und gibt nichts dazu – er verteilt nur anders.) Was bei uns fünf Jahrzehnte braucht, ist hier in **drei Jahrzehnten** ausgewachsen und hat dabei gut **eine Viertelmillion Jahre dieser Welt** erlebt (deren Jahr 59 Minuten dauert).
- **Und deshalb ist es hier komfortabel, obwohl die Sonne so viel liefert:** 390 W/m² mittlere Absorption ergeben mit dem Stefan-Boltzmann-Gesetz genau **288 K**. Die 2 229 W/m² sind nicht „mehr Sonne als auf der Erde“ im Sinn von Hitze – sie sind der Wert, der bei Albedo 0,3 *diese* Temperatur ergibt. Die Sonnenkonstante ist aus der Temperatur rückwärts bestimmt ([13.20](#sonneantrieb)); die Erde bräuchte für dieselben 288 K einen Treibhaus-Effekt von 33 K, Grünhafen nicht.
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
| **Stickstoffnetz** (die Notlösung) | überall an Land | **fleischfressende Pflanzen**, Pilzartige, enge Recyclingketten | weil Stickstoff nur im Gestein steckt ([13.7](#klima)), ist er der Engpass: Wer ihn fängt, gewinnt |

**5. Das Meer ist die größere Hälfte.** (Idee des Spielers, 9. Dezember 2026: „Quallen brauchen viel weniger Sauerstoff als Fische.“) Bei der alten Luft (1,8 mg/L O₂ im Wasser) war daraus ein **Medusenmeer** geworden: das offene Meer gehörte Quallen, Rippenquallen und Salpen, schnelle Jäger fehlten. **Mit 20 kPa O₂ ist das kein Zwang mehr** – das Wasser hält ~7–9 mg/L wie auf der Erde. **Entschieden (Frage 60):** Fische, Tintenfische und warmblütige Meerestiere gehören dazu; Quallen sind ein Teil des Meeres, nicht sein Herr.
- **Für die Küche der Gesellschaft** ([13.5](#gesellschaft)): Muscheln, Krebse, Algen und Fisch; Quallen sind *kein* Brot (95 % Wasser), eher Suppe.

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
- **Die Größe folgt dem Stoffwechsel:** Bei 20 kPa O₂ begrenzt der Sauerstoff weder Warmblüter noch Größe (Punkt 4). Entschieden ([Frage 60](#fragen)): Warmblüter an Land und im Meer.
- **Feuer brennt, heißer als auf der Erde** (Frage 59): Gekocht wird am Feuer, und Holzkohle und Kohle (aus dem entweichenden Sauerstoff, Anhang O.12) machen Eisen erreichbar. Der **Sonnenofen** bleibt billig (2 229 W/m², gebündelt). *(Bis 10. Dezember 2026: „Kein Feuer, Eisen teuer“ – das galt bei 4,5 kPa O₂.)*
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
- **Das Meer ist älter als die Raumfahrt** (8. Dezember 2026, Frage 34): Mit 42 % Wasser, 294 km² Land und 212 km² Meer ist Grünhafen ein Planet der **Seefahrer**. Muscheln, Krebse und Algen sind die verlässliche Nahrung, dazu Fisch ([13.4](#lebenbedingungen); welche Tiere, ist Frage 60); Boote sind nicht neu, sondern nach dem Feuer die älteste Technik – Rümpfe, Segel, Ruder, Lotsenwissen, Riffe als Gefahr und als Fanggrund. Auch das erklärt die kleine, bewegliche Gesellschaft: Wer über das Wasser kommt, braucht keine Straßen und keine Schwerindustrie, und wer die Küsten kennt, kennt die halbe Welt. Darum steht der **Hafen** am Weltraumcenter, lange bevor es Raketen gibt, und die Astronauten dieser Welt können schwimmen und segeln, bevor sie fliegen.

<a id="luft"></a>
### 13.6 Luft und Schnee

Überlegung vom 8. Dezember 2026: zwei Wege des Spielers, warum Grünhafen seine Luft hält, und seine Frage zum Schnee. **Entschieden am selben Tag: Weg 2, als schwerere Teilchen** (Frage 20).

> **Stand seit 10. Dezember 2026 (Frage 59):** Weg 2 gilt weiter, aber die schweren Teilchen sind **Atome eines Edelgases** (anomalös stabiles Radon, [13.13](#luftchemie)), keine Moleküle. Die Zahlen unten sind die vom 8. Dezember; heute gelten: 1 bar, 184 u (mit 20 % O₂), Skalenhöhe 1 327 m, **Schall 144 m/s**, trocken 80 K/km, feucht 20–30 K/km, Schneegrenze 350–660 m ([13.12](#luftschichten)). Die Haltezeit hängt an der Temperatur der Exobase, nicht am Boden (≤ ~86 K für 3 Mrd Jahre).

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
- **Temperatur** ist die Energie je Teilchen und Bewegungsrichtung (½·m·v² = 3/2·k·T). Gleiche Temperatur und langsamer heißt deshalb einfach: **schwerere Teilchen**. Das ist gewöhnliche Physik, auch die Erde kennt solche Gase: Xenon (131 u), Schwefelhexafluorid (146 u, damit spricht man mit tiefer Stimme). Fürs Spiel bräuchte es etwa 220 u – heute: Radon, 222 u ([13.13](#luftchemie)). Chemie, Bindungen und elektromagnetische Kraft bleiben, wie sie sind.
- **Die Vermutung des Spielers** trifft einen wichtigen Punkt: Für die Chemie zählt k·T im Vergleich zu den Bindungsenergien. Sollten dieselben Moleküle (Stickstoff, Sauerstoff) langsamer sein, müsste k·T kleiner sein, und die Chemie wäre wie in einer viel kälteren Welt, Wasser fröre. Ausgleichen ließe sich das nur, wenn alle Bindungsenergien mitgingen, und das ändert auch die Größe der Atome, die Farben (das Licht für Pflanzen und Augen) und die Festigkeit der Gesteine. Darum besser: schwerere Teilchen, sonst nichts.
- **Schall:** etwa 110–120 m/s nach damaliger Rechnung, heute **144 m/s** (einatomig, γ 1,59), weniger als die Hälfte des Schalls auf der Erde. Der Falke flöge in der Luft oft schneller als der Schall. Widerstandsanstieg um Mach 1, Knall und Stoßkegel wären echt; heute rechnet das Flugmodell ohne. Ein Knall in 1 km Abstand käme 9 s später an. Tiefe Stimmen, und Ohren hören die Richtung leichter, weil der Schall länger von einem Ohr zum anderen braucht.
- **Schnee:** Aufsteigende Luft kühlt je Skalenhöhe um einen festen Teil ihrer Temperatur ab (82 K bei zweiatomigen, etwa 36 K bei schweren vielatomigen Molekülen). Mit 1,1 km Skalenhöhe sind das ohne Feuchte 33–75 K je km, 0 °C also schon nach 200–460 m, mit Feuchte etwas höher. Genau das zeigt das Spiel heute: Schneegrenze um 450 m (`snow` 185 bei Groß), höchster Berg 620 m. Weg 2 erklärt den Schnee also schon.
- **Leichte Gase entkommen trotzdem:** Sauerstoff (32 u) und Wasserdampf (18 u) haben eigene, viel größere Skalenhöhen und gehen oben verloren. Wasser bleibt, weil die steile Abkühlung es schon tief ausfriert (eine Kältefalle wie die Tropopause der Erde, nur viel tiefer). ~~Sauerstoff muss das Leben ständig nachliefern~~ (korrigiert am 8. Dezember 2026, siehe [13.7](#klima)): Gewöhnlicher Sauerstoff hätte λ ≈ 0,8 und wäre in Tagen fort, kein Leben käme mit dem Nachliefern hinterher. Mit nur einem schweren Gas gäbe es also gar keinen Sauerstoff in der Luft; das löst erst die Idee des Spielers, alle Atome schwerer zu machen (13.7). Vielleicht sieht man einen schwachen Schweif aus entweichendem Gas, und ein Teil davon landet auf Kiesel (ein dünner Hauch dort?).
- **Halten:** grob eine Million Jahre bei heutigen 1,1 km, länger mit Nachschub aus Vulkanen oder vom Leben. Für Milliarden Jahre müsste die Skalenhöhe auf 400 m, dann läge Schnee fast am Meer. Eine Luft mit Nachschub passt besser, und woher der Nachschub kommt, ist eine Frage für die Forschung.
- **Im Spiel:** fast nichts zu ändern. Mit 0.6.47 gebaut: der Schall ist berechnet (120 m/s am Boden mit γ = 1,33, seit 0.6.54.1 116 m/s mit 15 % O₂, weniger mit der Höhe; **seit 0.6.66: 144 m/s**) und trägt die Mach-Effekte des Falken – Einzelheiten in [13.8](#schwerluft) und der Wunschliste D.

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
- **Gezeiten – die Sonne, nicht der Mond:** Kiesels Gezeiten heizen kaum (bei k₂/Q = 10⁻⁵ nur ~5 kW). Die Sonnenflut ist aber 55-mal höher und walkt den rückwärts drehenden Planeten zweimal je Sonnenlauf durch. Allein würde sie die 30-min-Drehung in ~390 Jahren anhalten (Drehmoment 2,3·10¹⁰ N·m). **Entscheidung (wie bei der Venus):** Die Drehung ist ein Gleichgewicht – die Sonnenflut im Gestein bremst, die thermische Flut der schweren, IR-aktiven Luft (die Sonne heizt die Tagseite, der Luftberg wird gezogen) treibt zurück. Das ist eine Weltannahme, nicht gerechnet ([13.25](#modellgrenze)). **Gerechnet am 10. Dezember 2026 (Frage 61): Die Annahme hält nicht** – die thermische Flut allein reicht zwar (Q ≈ 750), aber die Meeresflut (~10 m alle 10 min) und die Schwereflut der Luft bremsen 10- bis 1 000-mal stärker; die Drehung wäre in Jahren bis Jahrhunderten weg. Die folgende Gezeitenwärme gilt damit nicht: ~1,2·10⁸ W, **~0,23 W/m²** (2,7× Erde) – eine Wärmequelle für die Vulkane, die nicht versiegt.
- **Radioaktivität:** trägt bei, ist aber seit der Venus-Entscheidung nicht mehr nötig. Erdkrusten-Konzentration gibt hier nur 0,007 W/m²; 10–30× die Konzentration der Erdkruste (0,07–0,2 W/m², Dosis dann 7–17 mSv/a, 13.8) wären heiße Granit-Kruste, kein Erz.
- **Grünhafen ist jung:** Die Bildungswärme allein gibt nach 1 Mio Jahren noch 0,44 W/m² (5× Erde) und nach 10 Mio Jahren praktisch nichts mehr (R²/κ = 1,3 Mio a). Ein junger Planet braucht keinen Nachschub. Dann müsste aber das Leben schnell gekommen sein, vielleicht von woanders.
- **Glutstein**, der Vulkanplanet (1 100 m Radius bei Groß), bekommt von der Sonne **viel** Wärme durch Gezeiten: Sie zieht dort 700-mal stärker als Kiesel an Grünhafen (M/d³: 593 gegen 0,85 kg/m³), die Flut ist ~41 m hoch, und weil er sich in 14,6 min gegen ein 16,6-min-Jahr dreht, walkt sie ihn ständig durch. Die Gezeitenheizung ist echt und passt zum Vulkanplaneten; Bildungswärme und Radioaktivität kommen dazu.

> **Stand seit 10. Dezember 2026 (Frage 59):** Die Luft ist anomalös stabiles Radon mit 20 % O₂ ([13.13](#luftchemie)). Sauerstoff ist damit kein Spurengas mehr, sondern ein Fünftel der Luft – ein Strom mit ~5 000 Jahren Verweilzeit, den die Photosynthese trägt. Die Gezeitenheizung unten nennt eine „thermische Flut der IR-aktiven Luft“; Radon ist im Infraroten durchsichtig, die thermische Flut muss also aus Wolken, Wasserdampf und dem Boden kommen. **Neu zu prüfen**, ob sie die Drehung noch hält. Die Wärme kommt heute vor allem aus dem Uran (~0,74 W/m², [13.15](#geologie)).

**Im Spiel ändert sich nichts.** Mit dem schweren Gas (13.8, entschieden: 220 u) wird die Idee „alle Atome 8-mal schwerer“ **nicht mehr gebraucht**: Sauerstoff bleibt ein Spurengas im biologischen Kreislauf, die Atome bleiben normal, die Lebewesen behalten ihre Größe. Das geplante Weltblatt rechnet also mit den heutigen Dichten und der 1000-fachen Konstante (Frage 10). Fragen 23–25 sind damit beantwortet, siehe [13.8](#schwerluft). **Stand 8. Dezember 2026:** Der Spieler hat das Gas entschieden (220 u) und Kiesel mit der Drehung laufen lassen (0.6.40); als Nächstes geht es mit Mobil (B), Teil 3 weiter.

<a id="schwerluft"></a>
### 13.8 Schwerluft, Magnetfeld, alter Planet, Mond mit der Drehung

> **Stand seit 10. Dezember 2026 (Frage 59):** Das Hauptgas ist **anomalös stabiles Radon** (222 u), die Luft 1 bar mit 20 % O₂ ([13.13](#luftchemie)). Die Tabelle unten gilt für ein 220-u-Gas mit 1 bar; die Haltezeit über 3 Mrd Jahre braucht eine Exobase ≤ ~86 K ([13.12](#luftschichten)). „Radon in Tälern“ und „O₂ als Spurengas“ unten sind überholt (siehe die Punkte). Die Wärme kommt aus ~1 500 ppm Uran ([13.15](#geologie)); die Dosisrechnung hier (10–30× Kruste) ist damit neu zu machen – wobei die Gammastrahler der Kette hinter dem stabilen Radon fehlen ([13.4](#leben)).

Durchgerechnet am 8. Dezember 2026 (Version 0.6.40) auf den Zahlen von Kopernikus: R = 6 350 m, g = 9,81 m/s², v_esc = 353 m/s, Fläche 507 km², Masse 5,93·10¹⁵ kg, G = 1000 × real. **Entschieden:** Hauptgas **220 u** (Frage 20, Weg 2 in der Fassung „ein schweres Gas statt schwerer Atome“), und **Kiesel läuft mit der Drehung** (gebaut in 0.6.40). Der Rest ist Rechnung und Vorschlag; Zahlen sind Größenordnungen.

**Zwei Uhren, die man nicht verwechseln darf.** Die Verlustzeit τ der Luft ist eine **Rate, kein Alter**; verloren ist 1 − e^(−t/τ). Ein 100 000 Jahre alter Planet mit τ = 90 Mio a hat ein Tausendstel seiner Luft verloren – kein Widerspruch, eine unbenutzte Reserve.

| T oben | τ (220 u, 1 bar) | verloren nach 1 Mio a | nach 10 Mio a |
|---|---|---|---|
| 150 K | 91 Mio a | 1 % | 10 % |
| 200 K | 6,6 Mio a | 14 % | 78 % |
| 250 K | 1,4 Mio a | 52 % | 100 % |
| 288 K | 0,6 Mio a | 81 % | 100 % |

- **Die Gasmasse folgt aus der Skalenhöhe des Spiels.** 1 099 m (450·k bei Kopernikus) sind bei 15 °C genau **222 u**. Xe (131 u) hätte bei dieser Höhe −103 °C, dann wären die Meere Eis; mit Xe müsste `scaleHeight` auf 1,9 km. **Schall 120 m/s** bei 220 u und γ = 1,33 (mit γ = 1,4 wären es 123, mit Xe 175); das Spiel rechnete ab 0.6.47 mit 120 m/s, seit 0.6.54.1 mit 116 m/s, weil die Luft 15 % O₂ führt ([13.6](#luft)). **Seit Frage 59:** 1 bar, 184 u, einatomig → Skalenhöhe 1 327 m, Schall 144 m/s.
- **Der Hebel ist die Temperatur oben, nicht die Masse.** 220 u halten bei 150 K 90 Mio a, bei 288 K 0,6 Mio. ~~Ein schweres vielatomiges Gas strahlt im Infraroten gut und kühlt seine eigene Oberschicht~~ – Radon strahlt nicht; die Kälte oben kommt aus der Radon-Kondensation und einer Sonne ohne EUV (Frage 59, [13.12](#luftschichten)). Diese Zahl (heute: **≤ ~86 K** für 3 Mrd Jahre) gehört als Weltenbau-Wert in die Daten, sie folgt nicht aus der Oberflächentemperatur.
- **Erdluft wäre sofort weg:** N₂ bei 15 °C hat hier 408 m/s thermische Geschwindigkeit, mehr als die Fluchtgeschwindigkeit 353 m/s (λ = 0,75; unter λ ≈ 3 ist die Jeans-Formel ohnehin nicht mehr gültig, dann bläst die Luft hydrodynamisch ab). Das schwere Gas ist also keine Laune.
- **Sauerstoff ist ein Strom im Kreislauf** (seit Frage 59: 20 % bei 1 bar, diffusionsbegrenzt ~5 000 a, Anhang O.12; die Zahlen dieses Punkts sind die Jeans-Schätzung vom 8. Dezember): 20 % O₂ bei 1 bar wären in 17 000 a (288 K) bis 35 000 a (150 K) fort (bei 0,3 bar geht es dreimal so schnell, 5 000–10 000 a: der Verlust hängt am Anteil oben, die Säule ist kleiner); auf der Erde setzt die Photosynthese den Luftsauerstoff in 1 000–10 000 a um. Das Leben kann mitkommen, aber nur knapp (oberhalb der Homopause sind leichte Gase sogar angereichert, wo sie entweichen).
- **Die Luft ist ein Fluss, kein Vorrat** (seit Frage 59 umgekehrt: Das Radon ist ein *Vorrat* aus 3 Mrd Jahren Uranzerfall, der kaum verloren geht; nur der Sauerstoff ist ein Fluss): Gleichgewichtssäule = Nachschub × τ. Bei 0,3 bar und 200 K (τ = 2 Mio a) sind 1,5·10⁻³ kg/m²a nötig, also 2,5× Erd-Vulkan-CO₂ (6·10⁻⁴). Ein Planet mit 10–30× Krusten-Radioaktivität liefert 0,6–1,5× Erd-CO₂, also stellt sich ein Druck um 0,3–0,5 bar von selbst ein. **Druck und Nachschub bedingen sich gegenseitig.**

**Das Magnetfeld hält die Luft nicht, es schließt den Ionenkanal.** Ein Feld sieht neutrale Atome nicht; der Jeans-Verlauf läuft ungebremst. Und das „Förderband“ wirkt nur auf Plasma: Ein entweichendes Teilchen ist in 8–11 s über eine Skalenhöhe weg, vorher ionisiert sind bei 10⁻⁶ bis 10⁻⁴ /s nur **0,0008 % bis 0,08 %**. Was das Feld wirklich leistet:
- Es schließt den Ionenschwund (Erde ~1 kg/s, Mars ohne Feld 2–3 kg/s **plus** Sputtering): Faktor 10–100, nicht 1000. Der Gewinn gilt nur, wenn die Sonne einen Wind hat.
- Bei 10⁻³–10⁻² T steht die Magnetosphäre 40–60 Radien weit (250–380 km) und **umschließt Kiesel** bei 28 km: Polarlicht auf beiden Körpern, eine Flussröhre wie Io–Jupiter.
- **Das Bild ist umgekehrt:** Am Pol entweicht das Plasma, die Polarlichter sind der Rückweg in die Luft, nicht das Leck. „An den Polen wird es zurückgeschoben“ stimmt also nur für den kleinen Plasmateil.

**Geologie: Der Kern ist flüssig, die Wärme kommt aus Bildung und Radioaktivität.** Druck im Zentrum 171 MPa (Eisenkern 77 MPa, Erde 360 000), Eisenschmelzpunkt dort ~1 810–1 830 K: Der Kern ist **ganz flüssig**, es gibt keinen festen inneren Kern. Ein Dynamo ohne inneren Kern ist ein **thermischer** (kein Kompositions-Auftrieb): schwächer und weniger stabil, aber mit der 30-min-Drehung (48× Erde) plausibel; 10⁻³–10⁻² T kosten etwa 1 MW ohmsche Dissipation.
- **Square-cube:** Kühlzeit R²/κ = 1,3 Mio a (Fels), 13 000 a für einen 3-km-Eisenkern. Der Wärmestrom ohne Quellen ist q = 1,4·10¹³/t W/m²: **4,4 W/m² nach 100 000 a, 0,44 nach 1 Mio, 0,044 nach 10 Mio** (Erde 0,087, Io ~2).
- **Radioaktivität:** Erdkrusten-Konzentration (U 2,7 ppm, Th 10 ppm, K 2,3 %) gibt nur 0,007 W/m², weil die Fläche je Masse 1000× größer ist als bei der Erde. **10–30× Kruste** (etwa 30–80 ppm U, 100–300 ppm Th, Monazit-Niveau) geben 0,07–0,2 W/m², also Erd- bis 2,5-fach-Erde-Wärmestrom – und eine Dosis von **7–17 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260: dort leben Menschen). Eine alte heiße Welt mit Erz-Gehalt (380 ppm U-Äquivalent) wäre dagegen mit 50–700 mSv/a lebensfeindlich. **Radioaktivität ist der Nachbrenner, nicht der Motor** – für eine *junge* Welt (so war es hier gemeint). Für eine Milliarden Jahre alte ist seit der Venus-Entscheidung die **Sonnenflut der Motor** (~0,23 W/m², [13.7](#klima)); die 60–85× Kruste aus [13.15](#geologie) braucht es nicht mehr.
- ~~**Radon** sammelt sich als schweres radioaktives Spurengas in Tälern und Höhlen~~ – **überholt seit Frage 59:** Radon *ist* die Luft, stabil und harmlos ([13.13](#luftchemie)). Unterhalb der Homopause trennt sich nichts nach Masse.

**Die Anomalie wählt den Mond.** Das Gezeiten-Drehmoment hängt an der *relativen* Winkelgeschwindigkeit zwischen Flutberg und Mond, signiert: T ∝ (Ω − n). Daraus folgt (korrigiert am 8. Dezember 2026):
- **Gegen die Drehung** laufend (n entgegengesetzt zu Ω, wie Triton): Der Mond verliert immer Bahnenergie und **fällt herein**.
- **Mit der Drehung** laufend (wie Kiesel seit 0.6.40: beide rückwärts, also im gleichen Sinn): Es gilt die normale Gezeitenregel – **innerhalb** des synchronen Radius (n > Ω) verliert der Mond Bahndrehmoment und **fällt nach innen** (wie Phobos), **außerhalb** (n < Ω) gewinnt er und **wandert nach außen**, vom synchronen Radius weg (wie Deimos und der Erdmond). **Der synchrone Radius ist kein Attraktor**, sondern von beiden Seiten instabil: Ein gebundener Endzustand bräuchte nach Darwin L_Bahn > 3·C·Ω, hier ist es 0,08.
- **Folge für Kiesel:** Bei 28,1 km (3,8 km innerhalb des synchronen Radius 31,9 km, n = 4,225·10⁻³/s > Ω = 3,491·10⁻³/s) fällt er nach innen, mit ~0,037 m/a bei schwacher Kopplung (kalt-starre Kruste, k₂/Q ~ 10⁻⁵, [13.14](#alter)). Nach ~6·10⁴ Jahren erreicht er die Roche-Grenze (22,3 km) und wird ein Ring, bevor er aufschlägt. Einen stabilen Platz gibt es nicht: Außerhalb des synchronen Radius, etwa bei 34,5 km, würde er nach außen wandern, und dort stünde er schon bei 0,99 Hill-Radien und wäre nicht mehr gebunden. Weil die Drift am synchronen Radius endet, kann er nicht von dort gekommen sein: Er wurde auf ungefähr der heutigen Bahn eingefangen, vor weniger als ~10⁵ Jahren. Die Sonne stört dabei kräftig: Ihr Gezeitenzug ist 0,35 der Anziehung Grünhafens (Kiesel steht bei 0,806 Hill-Radien), die Planeten bringen bis 1·10⁻³. Die Geschichte dazu ist ein **später Einfänger** aus einer gemeinsamen Bahn ([13.16](#systemgeschichte)), während die früheren vorwärts laufenden Monde längst Ringe sind.
- **Sichtbar:** Die Flut hat **25,6 m** Hub (±12,8 m), Hochwasser alle 10 Minuten – die Sonne, nicht Kiesel (±0,23 m); sie dominiert 55 : 1, weil Grünhafen nur 13,7 Hill-Radien von ihr steht. Die Basis auf 130 m ist trotzdem sicher. Weil Kiesels Bahn 22,5° gegen den Äquator steht, wandert er langsam in der Länge (**eine Runde über alle Längen in **2,4 h** (die Kiesel-Woche, [13.27](#zeit2))**) und **nickt dabei ±22,5°** mit seiner 24,8-min-Umlaufzeit – er steht also nicht fest, und alle Seiten sehen ihn. Ein Test in `spin.test.ts` hält das fest.

**Was das für die Fragen 23–25 heißt:** Frage 23 (alle Atome 8-mal schwerer) wird **nicht gebraucht**; Frage 24 (Größe der Lebewesen) bleibt, wie sie ist; Frage 25 (Wärme) ist beantwortet: Die Sonnenflut heizt dauerhaft mit ~0,23 W/m² (Venus-Gleichgewicht der Drehung, [13.7](#klima)); Bildungswärme bei junger Oberfläche und Radioaktivität kommen dazu, nur Kiesels Gezeiten tragen kaum.

**Gebaut in 0.6.40:** Kiesels Bahn `i = π`, Phase gespiegelt (`2π − 1,2`), damit er auf demselben Fleck startet; `day: 'locked'` dreht ihn automatisch richtig herum; Test in `src/physics/spin.test.ts`. `scaleHeight` bleibt 450·k. **Offen:** ~~Druck und Dichte der Luft (Vorschlag 0,3 bar, ρ 2,8 kg/m³), O₂-Anteil~~ (entschieden, Frage 59: 1 bar, 7,7 kg/m³, 20 % O₂), Feldstärke, die Mischungen je Körper ([13.10](#schwerluftuniversum)), das Weltblatt.

<a id="anfang"></a>
### 13.9 Der Anfang: junge Raumfahrt, Wissenschaft von innen

Entschieden am 8. Dezember 2026 (Wunsch des Spielers), auf den Zahlen von Kopernikus. Folgen für den Plan: [Abschnitt 5](#huepfer), Fragen 28 und 29.

**Stand 8. Dezember 2026: Der ganz frühe Anfang ist zurückgestellt.** Solange der Erkundungsteil dünn ist, bleibt der starke Falke das Startfahrzeug – mit ihm lassen sich Planeten, Monde, Ringe und der Gürtel gut erproben. Und der Anfang wird **breiter** gedacht als hier beschrieben: nicht nur eine Kapsel, sondern eine **langsame Zeit** mit Auto, Boot, Ballon und Frühflugzeug, in der **Raketen erst später** kommen ([1b](#ist), [Abschnitt 5](#schiff), Frage 32). Die Kapsel („Hüpfer“) ist darin der **letzte** Schritt, nicht der erste. Das Folgende bleibt als Entwurf stehen, weil es die Welt erklärt, nicht weil es als Nächstes gebaut wird.

**Die Entscheidung.** Das Spiel beginnt nicht mit dem Falken und seinen 1 900 m/s, sondern mit einem **luftdichten Cockpit für einen**, ein paar **umgebauten Feuerwerksraketen** und einem **Notizbuch**. Und die Wissenschaft dieser Welt ist früher als ihre Raumfahrt: **Sie fliegen, bevor sie verstehen.** Die Leute auf Grünhafen kennen nur *dieses* Universum. Sie können sich nicht wundern, dass es anders wäre als ein anderes; wundern kann sie nur ihre eigene Welt.

**Warum das aus den Gesetzen folgt.** Eine Umlaufbahn dicht über Grünhafen kostet 250 m/s, das Entkommen 353 m/s. Ein Bündel umgebauter Feuerwerksraketen kommt rechnerisch in diese Nähe: Kapsel 180 kg, 60 kg Treibstoff, Ausströmgeschwindigkeit 1 400 m/s ergeben 1 400 · ln(240/180) ≈ **400 m/s** im Leeren. Dass daraus trotzdem keine Bahn wird, liegt an der Luft und an der fehlenden Steuerung – nicht am Impuls. Raumfahrt braucht hier also keine Industrie, keine Lieferketten, keine Massenfertigung ([13.5](#gesellschaft)) – und wer sie so billig haben kann, hat sie früh und mit wenig Theorie. Auch Ballons tragen weit: Bei 7,7 kg/m³ (seit Frage 59) hebt die Luft gut sechsmal so viel wie bei uns, ein Ballon steigt fast bis an den Rand der Luft. Die ersten Höhen dieser Welt kamen nicht mit Raketen.

**Der Gegner ist die Luft, nicht die Schwerkraft.** Bei 7,7 kg/m³ (seit Frage 59, [13.12](#luftschichten); vorher 2,8) ist der Staudruck bei 250 m/s **2,4 bar**: Die Luft ist bei Bahngeschwindigkeit eine Wand. Darum fliegt der Anfang **Hüpfer** von 2 bis 6 km, und darum hat der Falke später 1 900 m/s für Strecken, die ideal 750 m/s kosten. Die Raumfahrt dieser Welt ist eine Geschichte über Luft, nicht über Gravitation – das ist der Unterschied zu KSP, wo die Schwerkraft der Gegner ist und die Luft oft nur eine Randnotiz.

**Die Umkehrung: Handwerk vor Lehrbuch.** Ihre Raketentechnik ist wie die Navigation der Polynesier ([1a](#seele)): Erfahrung, Tabellen, Weitergabe, kein Lehrbuch. Man weiß, *dass* es geht, und lange nicht, *warum*.

| Sie wissen (gemessen, mit Handwerkszeug) | Sie vermuten (halb richtig) | Niemand weiß es |
|---|---|---|
| Der Tag dauert 20 Minuten, die Sonne geht im Westen auf | Die Luft wird oben kalt, weil die Berge sie kühlen (richtig ist die Abkühlung beim Aufsteigen, [13.6](#luft)) | Warum die Sonne leuchtet, ohne Brennstoff zu verlieren ([13.2](#sonne)) |
| Der Schall läuft 144 m/s (mit dem Echo gemessen; bis Frage 59: 116); er ist ihr Maß für Tempo | Der Mond steht schief, weil er an Grünhafen „hängt“ (richtig: gebundene Drehung, aber niemand rechnet es nach) | Dass die Luft zu vier Fünfteln aus **einem** sehr schweren Gas besteht – und dass es aus dem Uran im Gestein kommt |
| Schnee ab etwa 350–660 m (trockene Hänge tiefer), Gipfel bis 724 m | Der Boden ist warm, weil er „reift“ (richtig: Radioaktivität des Urans, [13.15](#geologie)) | Dass der Mond langsam fällt ([13.8](#schwerluft)) |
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

Frage des Spielers (8. Dezember 2026): Gibt es das schwere Gas (~220 u, [13.8](#schwerluft)) nur auf Grünhafen oder überall?

> **Stand seit 10. Dezember 2026 (Frage 59):** Das Gas ist **anomalös stabiles Radon (ASR)** aus dem Zerfall von Uran ([13.13](#luftchemie)). Die Absätze „Woher das Gas kommt“ und „Fraktionierung“ sind dafür umgeschrieben; die λ-Tabelle gilt für 222 u. Und was ist mit einem Planeten, dessen Luft dieses Gas **nicht** enthält?

**Kurzantwort:** Das Gas ist überall – es ist die Luft dieses Universums, so wie Stickstoff die unsere ist. Was sich unterscheidet, ist nicht das Gas, sondern **wie viel Luft ein Körper halten kann**. Und eine Luft *ohne* das schwere Gas gibt es auf diesen kleinen Körpern nicht: Sie wäre längst fort.

**Ein einziges Verhältnis entscheidet:** λ = R · g · m / (k · T) mit R Radius, g Schwerkraft, m Molekülmasse, T Temperatur der Oberschicht. Ab λ ≈ 16 hält eine Luft Milliarden Jahre, bei λ ≈ 6 etwa eine Million, unter λ ≈ 2 verschwindet sie in Jahrtausenden ([13.6](#luft), [13.8](#schwerluft)).

| Körper | R bei Kopernikus | g | λ (Oberschicht 288 K) | λ (Oberschicht eisig) | Was das heißt |
|---|---|---|---|---|---|
| Grünhafen | 6,35 km | 9,81 | 5,8 | **~16** an der Exobase bei ≤ 86 K | hält die 3 Mrd Jahre des Systems – nur mit einer Sonne ohne EUV (Frage 59, [13.12](#luftschichten)) |
| Salzlauf | 11,87 km | 5,62 | 5,9 (210 u) | **~13** bei 130 K (210 u) | **offen**: bei seinen Temperaturen gefriert Radon (202 K); die 3 bar standen auf Perfluorkohlenstoff ([13.23](#stand)) |
| Glutstein | 2,69 km | 7 | 1,7 | **1,0** bei 500 K (Boden; oben nicht kälter, [13.12](#luftschichten)) | hält nicht: eine Io-artige Hülle (1 Pa), nur von Vulkanen nachgeliefert |
| Dünenkamm | 4,89 km | 6 | 2,7 | **3,9** bei 200 K | dünn (300 Pa), verliert langsam |
| Dämmer | 1,71 km | 1,4 | 0,22 | 0,7 bei 90 K | **keine stabile Luft**, nur eine Geysir-Hülle |
| Frostkern | 4,15 km | 4 | 1,5 | – | Luft längst fort (in etwa 10 000 Jahren) |
| Kiesel, Wanderer, Brocken | 0,3–1,3 km | ≤ 0,7 | ≤ 0,1 | – | nichts |

**Der Hebel ist die Temperatur oben, nicht die Größe** (wie in [13.8](#schwerluft)): Mit einer **eisigen Oberschicht** – bei ASR aus der Radon-Kondensation und einer Sonne ohne EUV, nicht aus eigener Strahlung (Radon ist im Infraroten durchsichtig) – halten Grünhafen und Dünenkamm ihre Luft; Glutstein mit seinem heißen Boden nicht, er lebt vom Nachschub ([13.12](#luftschichten)). Die Skalenhöhen im Spiel (Glutstein 1 096 m, Dünenkamm 511 m bei „Groß“, also 2 677 m und 1 248 m bei Kopernikus) passen genau zu einem 222 u schweren Gas bei der eigenen Bodentemperatur (500 K und 200 K). Die Daten und die Physik sagen also dasselbe.

**Eine Luft ohne das Schwergas kann es hier nicht geben.** Gewöhnlicher Stickstoff hat bei 15 °C rund 410 m/s (wahrscheinlichste Geschwindigkeit), die Fluchtgeschwindigkeit von Grünhafen ist 353 m/s: Erdluft wäre in Tagen fort ([13.8](#schwerluft)). Damit ein Körper N₂ halten könnte, bräuchte er bei Erdgravitation und 288 K **etwa 90 km Radius** (λ = 10) – das Vierzehnfache von Grünhafen, ein Körper von 180 km Durchmesser; dichter und kälter geht es auch kleiner (siehe unten). So einen gibt es im Standard-System nicht und in keiner Planetengröße des Spiels. Folge: **Kein Körper dieses Systems hat „normale“ Luft, und das ist ein Gesetz, kein Zufall.** Ein so großer Körper wäre ein anderer Ort: dicke, alte Luft, Wetter, vielleicht ein meerbedeckter Riese – ein Ziel für die Inseln ([Fragen 3 und 4](#fragen)) und ein echtes Staunen.

**Was es stattdessen gibt: kurzfristige Hüllen.** Dämmers Dunst ist keine Luft, sondern eine Fontäne aus dem Inneren (wie bei Enceladus und Triton), und an Glutstein reißt die Luft oben ab. Beides sieht man vom Orbit: ein Schweif, ein Dunstmond, ein Verlust, der nie aufhört. Das sind Lockrufe und Messungen zugleich – ein Spektrometer zeigt dasselbe Gas, nur dünner und schneller.

**Woher das Gas kommt (und warum es überall ist):** aus dem Gestein – **aus radioaktivem Zerfall**. U-238 zerfällt über Radium zu Rn-222, und in diesem Universum bleibt die Kette dort stehen ([13.13](#luftchemie)). *(Bis 10. Dezember 2026 stand hier das Gegenteil: schwere Fluor-Moleküle aus Vulkanen, Radon nur ein Spurengas. Das hielt nicht, Anhang O.8–O.10.)* Jeder Körper mit uranhaltigem Gestein gast Radon aus, und jeder, der es halten kann, sammelt es über Jahrmilliarden. Deshalb ist die Schwerluft keine Eigenheit von Grünhafen, sondern **die Luft dieses Universums**: **Viel Uran und viel Zeit geben viel Luft.**

**Die Mischung unterscheidet sich trotzdem**, auf zweierlei Weise – beides ist Physik:

- **Fraktionierung:** Leichte Anteile gehen zuerst. Ein kleiner, heißer Körper behält nur das Radon; Sauerstoff, Stickstoff und Wasserdampf verliert er. **Je kleiner der Körper, desto reiner sein Radon** (Grünhafen 184 u im Mittel, weil das Leben 20 % O₂ nachliefert; Dünenkamm und Glutstein fast reines Radon, 222 u). Die Daten im Spiel rechnen überall mit einem Gas – die Fraktionierung ist Welt, nicht Code ([13.11](#luftspiel)).
- **Geologie:** Was das Gestein ausgast, ist verschieden. Vulkane geben Schwefel- und Chlorverbindungen dazu (Glutstein, wie Io), Leben gibt Sauerstoff (Grünhafen), Methan und organische Nebel kommen aus einem Ozean unter Eis (Dämmer), Staub aus Wüsten (Dünenkamm). Ein **Spektrometer** liest das, und dieselbe Messung ergibt auf jedem Körper ein anderes Bild.

**Die drei Gesetze, die der Spieler entdecken kann:**

1. **Je kleiner der Körper, desto reiner sein Radon** – zwei Messungen mit dem Spektrometer genügen (sobald die Mischungen in den Daten stehen).
2. **Unter einer Grenze gibt es gar keine Luft** (Frostkern, Kiesel) – und das ist eine Frage wert.
3. **Eine Luft ohne das Schwergas ist in Tagen fort** – deshalb hat kein Körper hier „normale“ Luft; wer eine findet, ist entweder weit von zu Hause oder hat eine Fontäne vor sich.

**Folge für den Generator:** Eine erfundene Atmosphäre muss zu einem Gas zwischen etwa 150 u und 222 u (reines Radon) passen, sonst ist sie in Jahren fort oder unmöglich schwer. Ihre Menge folgt aus Uran und Alter des Systems (13.13). Das lässt sich aus den Daten nachrechnen: m = k · T / (H · g), mit H als Skalenhöhe. Vorschlag: eine **Warnung in der Prüfung** (`src/systems/check.ts`, wo schon „unmögliche Systeme“ gemeldet werden): „Atmosphäre: Skalenhöhe H bei g verlangt ein Gas von m u – unter 150 u wäre sie fort.“ Gerechnet wird mit der Bodentemperatur des Körpers (`ground`): Bei Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) kommen so je 222 u heraus, bei Salzlauf (275 K) 210 u, bei Dämmer gar keine Luft.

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
- **Was es bedeutet:** Ist so eine Luft ohne Schwergas da, ist sie **nicht atembar**, solange kein Leben Sauerstoff nachliefert (Sauerstoff ist auch auf Grünhafen ein Strom aus der Photosynthese, [13.4](#leben)). Eine **bewohnte** Welt mit gewöhnlicher Luft wäre der größte Fund dieses Universums.
- **Wo es so etwas gibt:** nicht im Standard-System (kein Körper erreicht λ 10). Draußen bei den Inseln ([Fragen 3 und 4](#fragen)) oder als äußerer Planet ([Frage 7](#fragen)) – und der Spieler erkennt es sofort: **im Spektrum fehlen die Radonlinien.** Die erste Luft, die nicht unsere ist.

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
- **Schall 116 m/s** am Boden (γ 1,23, 220 u), mit der Höhe langsamer (65 K je km, Deckel bei 80 K), ohne Luft null (`sound.ts`, mit Test). Mach 1 also bei 116 m/s: der Falke ist über dem Grund **fast immer im Überschall**. **Seit 0.6.66: 144,9 m/s** (184 u, γ 1,59), trocken 80 K/km, feucht flacher, Radon-Decke ([13.12](#luftschichten) Punkt 10).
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
2. ✅ **Temperatur je Körper** (gebaut in 0.6.51, [13.12](#luftschichten)): Jeder Körper hat seine Bodentemperatur (`ground`) und seine eigene Adiabate; heiße Luft schallt schneller (c ~ √T).
3. ✅ **Luftatmung ist bei 1 gedeckelt – und das ist die Physik** (entschieden 8. Dezember 2026, 0.6.51): Dichtere Luft gibt einem luftatmenden Triebwerk mehr **Masse**nstrom und damit mehr *Schub*, aber keinen besseren **spezifischen Impuls**. Der Isp (5 070 s) ist eine Eigenschaft des Triebwerks, nie der Luft; ein Körper mit dichterer Luft als Grünhafen gewinnt also keinen Treibstoff, nur Auftrieb und Widerstand. Test in `fuel.test.ts` (`airThrust(3) === 1`).
4. ✅ **Dämmer** (entschieden am 8. Dezember 2026, Wunsch des Spielers): Dämmers Hülle ist **Staub und Asche**, kein Gas. Der `drag` 0,15 bleibt also, denn Staub entkommt nicht nach Jeans und bremst wirklich; 13.10 gilt weiter (keine stabile Luft), und das Fliegen dort bleibt zäh. Wer dort misst, findet Gesteinsstaub, kein Gas.
5. **Die Daten passen zu einem Gas:** Aus Skalenhöhe, Schwerkraft und der eigenen Bodentemperatur folgt für Grünhafen (288 K), Glutstein (500 K) und Dünenkamm (200 K) jedes Mal **222 u**, für Salzlauf (275 K) 210 u. Die Fraktionierung aus 13.10 steht also nicht in den Daten; sie bleibt eine mögliche Feinheit der Mischung. Dämmer käme bei seinen 90 K auf 576 u – auch das sagt: Staub, kein Gas.

**Fliegt der Falke also „wie er soll“?** Im Verhalten **ja**, in den absoluten Zahlen **nein**:

- *Ja:* Schwere Luft heißt hier langsam fliegen, viel Auftrieb, viel Widerstand. Der Falke reißt bei ~56 m/s ab, fliegt waagerecht bei etwa 100 m/s und 5° Anstellwinkel – dabei schon **Mach 0,85** –, ist bei 116 m/s **Mach 1** (Widerstand ×1,6, Knall, Stoßkegel) und bei 232 m/s Mach 2. Bauch voran fällt er mit 63 m/s (kein Absturz, ein Bremsfallschirm), Nase voran mit 381 m/s. Zwischen den Körpern stimmt es ebenfalls: Dünenkamm fliegt sich dünn (Abriss 125 m/s), Glutstein noch dünner (153), Dämmer sehr zäh (35), Salzlauf wie Sirup (19), Frostkern gar nicht.
- *Nein (bis 0.6.66):* Die 7,7 kg/m³ und 1 bar (bis Frage 59: 2,8 kg/m³ und 0,3 bar) wurden nicht gerechnet; der Unterschied zwischen den Körpern ist **ein handgesetzter Koeffizient**, nicht aus Druck, Temperatur und Gashülle hergeleitet. Und weil die Dichte absolut nicht gerechnet wird, fliegt sich jede Luft mechanisch wie Grünhafen, nur dünner oder dicker (der Wind kam mit 0.6.48 dazu).

**Was noch fehlt, damit es ganz stimmig ist:** die absolute Dichte aus Druck und Temperatur statt des handgesetzten `drag`. **Erledigt in 0.6.66** (Entscheidung des Spielers: der Falke spürt die dichtere Luft): Der Luftfaktor ist die echte Dichte aus Druck, Gas und Temperatur, geteilt durch die Auslegungsdichte des Falken (2,78 kg/m³) – auf Grünhafen 2,72 ([13.12](#luftschichten) Punkt 10). Wind und Dämmers Staub (0.6.48), Temperatur je Körper und die Deckelung der Luftatmung (0.6.51) sind erledigt; es bleibt der Unterschied zwischen „fühlt sich richtig an“ und „ist absolut gerechnet“.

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
| 3 Mrd a (Systemalter, [13.28](#zyklen)) | **~86 K** |

Radon selbst strahlt im Infraroten nicht (ein Atom hat keine Schwingung). Die Kälte oben kommt deshalb aus zwei Dingen: aus der **Kondensation** (Punkt 3) und aus einer **Sonne, die kaum EUV gibt** (entschieden, Frage 59; ihr Spektrum ist ohnehin frei, [13.20](#sonneantrieb)). Dazu kühlen Spuren von CO₂, Wasser und Ozon. **Offen:** welches Spurengas die Oberschicht tatsächlich unter ~90 K kühlt. Ohne Heizung von oben ist das plausibel, gerechnet ist es nicht.

**Eine Stratosphäre wie auf der Erde gibt es kaum.** Bei 20 kPa O₂ entsteht Ozon nur, wenn die Sonne genug fernes UV (< 240 nm) gibt. Bei einem UV-schwachen Stern ist die Ozonschicht dünn, die Erwärmung oben klein. **Offen:** wie dünn – das hängt am Spektrum, das noch nicht festgelegt ist (Folgen für das Leben an Land: [13.4](#leben)).

**5. Tag, Nacht, Pol und Äquator.**

- **Tag und Nacht:** Die Luftsäule fasst 1,25 MJ/(m²·K) und koppelt fühlbar mit ~7 W/(m²·K) an den Boden. In den 10 Minuten Nacht kühlt die Luft kaum (< 1 K), der Boden aber mehrere Kelvin – nackter Fels mehr als feuchter Boden. **Die Nacht ist dunkel und am Boden frisch.**
- **Pol und Äquator:** Die freie Luft bleibt ≤ 1–2 K gleich: Der Planet ist klein, der Wind braucht 33 Minuten zum Pol. **Die Böden aber folgen ihrer eigenen Sonne:** Landböden am Pol sind bis ~12 K (feucht) bzw. ~30 K (Fels) kälter als am Äquator (obere Schätzungen, O.12). Das Meer ist durch die Gezeiten überall gleich warm ([13.31](#see)). Zusammen mit der steilen Abkühlung reicht das für **polare Eiskappen auf Land und in Hochlagen**.
- **Das Klima ist Höhe, Feuchte und – am Boden – Breite.** Der Breitenterm im Code (`latFactor`) war mit ±8 K (0.6.65) für die Luft zu groß; **seit 0.6.66 ±1 K**, die Mitteltemperatur ist dafür 293 K (20 °C am Meer). Die Unterschiede gehören an den Boden (13.35); der Boden hat im Code noch keine eigene Temperatur.

**6. Bänder, Schauer und Gewitter.** Die Drehung ist schnell (Ω = 3,49·10⁻³/s, Coriolis **48-mal** die Erde, Rossby-Zahl ~0,3): Der Wind ordnet sich in **zonale Bänder**, bei rückwärts drehendem Grünhafen rückwärts (gebaut in 0.6.50, Frage 39: zwei Jets je Halbkugel, 14 % Meridiandrift, Böen). Neu ist, was die feuchte Luft dazubringt: Weil trockene Luft mit 80 K/km und gesättigte mit 20–30 K/km abkühlt, ist eine feuchte Schicht **bedingt labil** – aufsteigende Luft wird, sobald sie kondensiert, wärmer als ihre Umgebung. **Quellwolken, Schauer, Regenschatten und Gewitter sind möglich.** Fronten wie auf der Erde bleiben schwach, weil das Gefälle in der freien Luft klein ist; das Wetter kommt aus Feuchte, Bergen und Tag-Nacht-Wechsel, nicht aus Tiefdruckgebieten.

**7. Der Wind mit der Höhe.** Gebaut in 0.6.55: ein **Jet**-Profil, 55 % am Boden, **130 % am Kern bei 0,45 der Luftdicke**, 85 % oben (`heightFactor` in `wind.ts`). Dazu zeigen die Instrumente **Temperatur** und **Druck** (`p0`). Mit der ASR-Luft liegt der Jet sinnvoll knapp unter oder an der Radon-Decke (2–3 km). **Nur für die Instrumente** – das Flugmodell rechnet weiter mit `drag` und dem Luftfaktor ([13.11](#luftspiel)).

**8. Sichtbar ist nur der Dunst.** Was man als Saum sieht, ist die Streuung bis 1–2 Skalenhöhen und die Radon-Decke darüber. Das Spiel zeichnet den Saum mit `scale` 1,30 (Frage 38, ~1,9 km); mit der höheren Skalenhöhe und der Decke bei 2,3–3,1 km darf er eher höher liegen. Das Spiel schneidet die Luft bei `top` (2 600 bei Groß = 6,3 km = 1 R) ab.

**9. Was das für die anderen Körper heißt:**

| Körper | Bild |
|---|---|
| Grünhafen | 1 bar ASR + O₂, Wasserwolken ab ~50 m, Schnee ab 350–660 m, Radon-Decke 2,3–3,1 km, hält Jahrmilliarden bei kalter Exobase |
| Dünenkamm | dünn und trocken (200 K am Boden): Radon steht dort an der Gefriergrenze (202 K) – **Radon-Polkappen** wie die CO₂-Kappen des Mars, die Luft ist der Dampf über ihnen |
| Glutstein | 500 K, λ ~3: die Luft geht; was da ist, liefern die Vulkane nach (Io-artig) |
| Salzlauf | **offen**: bei seinen Temperaturen gefriert Radon (202 K), [13.23](#stand) |
| Dämmer | Staub und Geysire, keine Schichtung ([13.11](#luftspiel)) |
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

**Die Anomalie: ein einziges stabiles Nuklid.** Rn-222 zerfällt in diesem Universum nicht. Das ist die **vierte Anomalie** ([0](#universum)) und die schmalste Form von „anderer Kernphysik“: kein neues Element, keine Insel der Stabilität, keine neuen Teilchen – nur ein Kern, der bleibt. **Bewusst offen:** ob auch Rn-220 und Rn-219 stabil sind (erst, wenn es Folgen hat).

**Woher es kommt: aus gewöhnlichem Uran.** U-238 zerfällt über Th-234, U-234, Th-230 und Ra-226 zu Rn-222 – und dort bleibt die Kette stehen. Jedes zerfallene Uranatom wird ein Radonatom.

| | Wert | Quelle |
|---|---|---|
| Luft | 1 bar, davon 0,8 bar ASR = 5·10¹² kg Radon | entschieden, Frage 59 |
| Systemalter | 3 Mrd Jahre (37 % des Urans zerfallen) | entschieden, [13.28](#zyklen) |
| Uran heute | **~1 500 ppm** des Planeten (~10⁴-mal die Erdkruste) | O.12 |
| Wärme daraus (Kette bis Rn) | **0,74 W/m²** – genau der Wärmefluss aus [13.15](#geologie) | O.12 |
| Nachlieferung heute | ~1 300 kg Radon je Jahr (wenn alles ausgast) | gerechnet aus Uran × Zerfallsrate |

**Luftmenge, Wärmefluss und Alter hängen an einer Zahl.** Annahme dabei: Das Radon gast fast vollständig aus. Bei einem Planeten mit Magmaozean unter einer dünnen Haut ([13.15](#geologie)) ist das plausibel, gerechnet ist es nicht.

**Die Wolke war uranreich und thoriumarm** (entschieden, Frage 59). Uran entsteht im r-Prozess (Neutronensternverschmelzungen), nicht in AGB-Sternen. Die Geschichte der Wolke ändert sich damit: kein Fluor-, sondern ein **r-Prozess-Erbe** ([13.16](#systemgeschichte), [13.21](#weltall)). Thorium entsteht im r-Prozess mit; bei irdischem Th/U ≈ 4 käme ~2,5-mal so viel Wärme dazu (2–3 W/m²). **Preis:** Eine thoriumarme Wolke ist eine Besonderheit ohne Erklärung – eine Lücke, die in der Welt als Rätsel stehen darf, nicht als Mechanik.

**Was daraus folgt:**

- **Radon ist harmlos.** Es strahlt nicht, es ist nicht krebserregend. Der Warnwert „Radon im Keller“ gibt es hier nicht.
- **Die Uhren gehen anders.** Die U-238-Kette endet bei Rn: Es gibt kein radiogenes Pb-206 und kein Polonium aus dieser Kette. Die U-Pb-Datierung funktioniert anders – eine Wissenschaftskette ([13.9](#anfang)).
- **Narkose für Besucher** (Schätzung): Xenon betäubt ab ~0,7 bar, Radon ist fettlöslicher. 0,8 bar ASR betäuben einen irdischen Menschen. Die Bewohner sind angepasst; wer landet, braucht eine Maske – nicht wegen Gift oder Strahlung, sondern wegen Narkose.
- **Die Kruste ist gewöhnlich.** Ohne Fluor-Sonderweg gibt es Kalk, Quarz und Silikate wie auf der Erde. Das Meer ist ein gewöhnliches Salzmeer. Uranreich ist nur der Planet als Ganzes; Uranerze sind häufiger und reicher als auf der Erde.
- **Feuer und Kohle** (entschieden, Frage 59): 20 kPa O₂ brennen, wegen des wärmearmen Verdünners heißer als auf der Erde. O₂ entweicht langsam (~5 000 Jahre Verweilzeit) und lässt reduzierten Kohlenstoff zurück – **es gibt Kohle- und Öllager** ([13.37](#bevoelkerung)).

**Im ganzen Universum** ([13.10](#schwerluftuniversum)): Wo uranhaltiges Gestein altert, entsteht ASR. Schwere Luft ist damit kein Glücksfall einer seltenen Chemie, sondern eine Uhr: **viel Uran und viel Zeit geben viel Luft.** Junge oder uranarme Systeme haben dünne Luft, alte uranreiche dicke. Das gibt dem Generator eine Regel aus einer Zahl.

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
| Salzlauf | 81 K ([13.23](#stand)) | – | – | drag 0,5, 3 bar | **offen:** Radon gefriert bei 202 K, die bisherige Treibhaus-Begründung war Perfluorkohlenstoff |

**Merksatz:** In diesem System haben **nur Grünhafen und (offen) Salzlauf Luft**. Die anderen haben Staub und Asche – ihre Hüllen sehen aus wie Luft, sind aber keine. Damit wird das Landen dort zu reiner Raketenarbeit, was [Abschnitt 5](#schiff) ohnehin wollte.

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


**Antwort auf die Frage nach der Zahl:** Das **System** ist nicht 1, 3, 10, 20, 50 oder 100 Mio Jahre alt, sondern **Milliarden** (entschieden: **3 Mrd**, [13.28](#zyklen); hier stand zuerst 4,6 Mrd wie die Erde) – sonst gäbe es keine Wälder und kein gereiftes Leben. Was die Gezeiten-Uhr datiert, ist **die Ankunft des Mondes: vor weniger als etwa 10⁵ Jahren**. Wer die Uhr auf das System selbst anwendet, landet unter 0,1 Mio Jahren (Geschichte A) und verliert dabei die Biosphäre.

**Offen:** ob es bei Geschichte B bleibt (Empfehlung) oder A gewählt wird – dann müsste [13.4](#leben) neu geschrieben werden (Leben von außen, keine Wälder) – und ob Kiesel wirklich ein Einfänger ist oder ein Überrest eines früheren Rings.

**Was das für die Kernfrage bedeutet:** Ich würde die Luft auf **Moleküle** stellen (13.13) und die Kernphysik in Ruhe lassen. Dann bleibt das Universum eines, das man nachrechnen kann – mit wenigen Anomalien (rückwärts drehender Planet, Sonne ohne Fusion), die jeweils eine Erklärung haben.

<a id="fahrplan"></a>
## 14. Weltenbau-Fahrplan (Wunsch des Spielers, 8. Dezember 2026)

Nach der Atmosphäre ist der Weltenbau noch nicht zu Ende – er fängt jetzt erst richtig an. Der Spieler will **deutlich mehr Weltenbau**, bevor Forschung gebaut wird (Regel [0](#universum)). Das ist der Fahrplan; jede Zeile wird ein eigener Abschnitt in 13, mit Rechnung und Weltblatt-Prüfung, wo es Zahlen gibt.

| # | Thema | Leitfragen | Wohin |
|---|---|---|---|
| 1 | ✅ **Geologie** (erledigt: [13.15](#geologie) und planetar [13.17](#planetengeologie)) | Plattentektonik gibt es bei 6 km Radius nicht – wie entstehen Ketten, Vulkane, Becken? (Ein-Platten-Modell wie Mars und Io?) Wie alt ist die Kruste, wie schnell erodiert sie (Regen, Wind, steile Abkühlung)? Wo liegen Erze (seit Frage 59: viel Uran), Lava, Geysire? Was treibt den Kern (171 MPa, ganz flüssig)? Warum dreht Grünhafen rückwärts? | 13.15 |
| 2 | ✅ **Biologie und Ökologie** (Teil 1 „Die Bedingungen“ und Teil 2 „Kreislauf, Zonen, Netze“ 9. Dezember 2026, [13.4](#lebenbedingungen) / [Ökologie](#lebenoekologie)) | Wer lebt im Meer (Riffe), an Land (Wälder), in der Luft? Nahrungsketten bei 20-Minuten-Tagen; Photosynthese mit dem Spektrum dieser Sonne; Wachstum (Jahresringe in 59-Minuten-Jahren, Holz in Tagen?); wie viele Arten trägt die Insel; wo steht der Mensch? | 13.4 erweitern |
| 3 | **Geschichte des Systems** | Aus welcher Wolke kam es (seit Frage 59: uranreich und thoriumarm, r-Prozess, [13.13](#luftchemie))? Wanderung der Planeten, Resonanzen, Gürtel, Ringfels' Ringe, der Wanderer (woher?), Kiesels Einfang vor < ~10⁵ Jahren, die Anomalie Grünhafens (Einschlag? Gezeiten?); planetare Geschichten je Körper (Glutstein: junge Lava? Frostkern: Ozean unter Eis?) | 13.16 |
| 4 | ✅ **Langzeitstabilität** (gebaut 9. Dezember 2026, [13.19](#langzeit)) | Von der Entstehung **bis heute** gedacht (Korrektur des Spielers): Hill-Abstände heute 8,5–10,5 mutual Hill-Radien (das alte System lag bei 1,8–2,3), ruhig (e ≈ 0); Kiesel bei 0,81 r_H nur rückwärts stabil, noch außerhalb der Roche-Grenze (22,3 km); Ringe jung; Glutsteins Metallseen als erstarrte Vergangenheit; **Befund: die Sonne kann 4,6 Mrd Jahre nicht brennen** (Frage 50) | 13.19 |
| 5 | **Gesellschaft und Technik** | Zehntausende auf 294 km²: Ordnung, Bildung, Schrift, Werkzeug, Wissenschaftsstand; wer fliegt, wer zahlt, wer entscheidet; die Raumfahrt als Handwerk ([13.9](#anfang)); das Notizbuch als Kulturtechnik | 13.5 erweitern |
| 6 | **Raumfahrt-Technik** (13.19) | Vom Feuerwerk zur Bahn (Isp 507 s): Was ist der Treibstoff, was der Oxidator (seit Frage 59 liegen Sauerstoff und Kohle/Öl nahe)? Werkstoffe, Kühlung, Lebenserhaltung, Funk (echtes c, im System ohne merkliche Laufzeit), Navigation mit Tabellen, Stationen, später der Sternenantrieb | 13.18 |
| 7 | ✅ **Kosmische Geschichte und Universum** (geschrieben 9. Dezember 2026, [13.21](#weltall)) | Wo steht das System: Leiter der Körper mit G = 1000× (Gasriese < 1 690 km, Brauner Zwerg 1 690–33 700 km = metallischer Wasserstoff, Stern > 33 700 km), die Wolke, die Scheibe, Theia, die Einfänge – und was draußen ist (Frage 53) | 13.21 |

**Reihenfolge-Vorschlag:** 1 → 3 → 4 → 7 → 2 → 5 → 6. Grund: Geologie und Geschichte legen fest, *was* es gibt; die Stabilität sagt, was bleibt; Biologie hängt an Geologie und Klima; Gesellschaft und Technik zuletzt, weil sie auf allem anderen aufbauen. Der Spieler kann die Reihenfolge ändern – das ist sein Plan.

**Regel bleibt:** Jede Antwort mit Zahlen kommt ins Weltblatt (`src/world/sheet.test.ts`); jede Anomalie braucht eine Erklärung, sonst wird sie eine offene Frage (Abschnitt 12).

<a id="systemgeschichte"></a>
### 13.16 Geschichte des Kopernikus-Systems

Wunsch des Spielers (8. Dezember 2026): erst die Geschichte, und darin zuerst **warum Grünhafen rückwärts dreht** und **woher der Mond kommt**. Seine Vorschläge: ein früher Theia-artiger Einschlag, ein eingefangener Mond, dazu vielleicht ein chaotischer Vorbeiflug eines Sterns. Die Zahlen sagen: **es waren zwei Ereignisse, nicht eins** – und das ist beweisbar.

**1. Die Wolke (vor gut 3 Mrd Jahren, [13.28](#zyklen)).** **Uranreich und thoriumarm**, ein r-Prozess-Erbe (entschieden, Frage 59, [13.13](#luftchemie)); klein und dicht. *(Bis 10. Dezember 2026: „vor 4,7 Mrd Jahren, AGB-angereichert und fluorreich“ – das gehörte zur Perfluorkohlenstoff-Luft und zum alten Alter.)* Die Sonne ohne Fusion ([13.2](#sonne)) bleibt das eigene Rätsel dieser Welt.

**2. Die Anomalie (früh, vor ~3 Mrd Jahren): ein schiefer Einschlag.** Der Spin-Drehimpuls ist 2,75·10²⁰ kg·m²/s (Trägheit 7,9·10²²); eine Umkehr braucht das Doppelte. Ein Körper von **~1,9 km Radius** (2,9 % der Masse, etwas größer als Kiesel) bei ~500 m/s (1,4× Fluchtgeschwindigkeit) liefert genau das.
- **Energie: 2,2·10¹⁹ J, knapp 10 % der Bindungsenergie.** Das klingt gewaltig, schmilzt aber nur **~4 m** der Oberfläche – der Körper ist klein, die Wärme verteilt sich. **Kein Magmaozean**, eine Biosphäre hätte überlebt. 10 % der Impaktormasse als Ejekta wären eine **~13 m dicke Schicht** (bei 2 700 kg/m³) über den ganzen Planeten: eine Markerschicht, die man im Gestein findet.
- **Derselbe Einschlag kippt die Achse** um 22,5° – Neigung und Rückwärtsdrehung sind bei einem schiefen Einschlag **ein einziges Ereignis** (wie Uranus, wie die Venus-Erklärung).
- **Der Mond entstand dabei nicht.** Ein Mond aus der Trümmerwolke wäre alt, liefe **im Äquator** – Kiesel steht 22,5° schief, das kann keine Scheibe – und hätte die Milliarden Jahre nicht überstanden: innerhalb des synchronen Radius fällt ein Mond in ~10⁵ Jahren herein, außerhalb wandert er hinaus und geht verloren ([13.14](#alter)). **Der Himmel war die meiste Zeit leer.**

**3. Kiesel (vor weniger als ~10⁵ Jahren): ein Einfang, kein Kind des Planeten.** Drei Belege: die **Bahnneigung von 22,5°** gegen den Äquator; die **Gezeitenuhr**, die ihn erst seit weniger als ~10⁵ Jahren so nah sieht; und seine **fremde Zusammensetzung** (er passt nicht zur Kruste Grünhafens).
- **Die 22,5° sind keine Koinzidenz, sondern ein Beweis:** Kiesel läuft praktisch in der **Bahnebene des Systems** (1,5–3,5° Neigung, wie die Planeten) – und weil Grünhafens Achse um 22,5° gekippt ist, steht seine Bahn *automatisch* 22,5° gegen den Äquator. Ein Mond aus einer planetaren Scheibe liefe dagegen exakt im Äquator. Er kam also aus der Ebene des Systems, nicht aus einer Scheibe um den Planeten.
- Wie es geht: Aus dem **Gürtel** (2 075–2 187 km) käme ein Brocken mit rund 400 m/s, Grünhafen läuft 841 m/s – **etwa 440 m/s relativ**, bei nur 168 m/s Fluchtgeschwindigkeit in Kiesels Abstand (28,1 km): Der Gürtel-Einfang ist unmöglich. Kiesel kommt aus einer **co-orbitalen Bahn** (fast gleiche Geschwindigkeit wie Grünhafen), rückwärts eingefangen, und zwar auf ungefähr seiner heutigen Bahn – die Gezeitendrift hält am synchronen Radius an, er kann also nicht von dort gekommen sein. Schwer ist die **Fast-Kreisbahn** – ein Körper, der in 28 km hereinkommt, stürzt meist ab. In 3 Mrd Jahren passiert das Glück einmal. Kiesel ist also ein **Besucher** – und er fällt weiter (rund 4 cm/a, [13.14](#alter)); Eis, poröser Stein und ein Alter unter ~10⁵ Jahren bleiben.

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
| **Gezeiten (Sonne)** | **~0,23 W/m²** (1,2·10⁸ W, 2,7× Erde), dauerhaft: die Sonnengezeit bremst die Rückwärtsdrehung, die Gezeit der schweren Luft treibt sie zurück – ein Gleichgewicht wie bei der Venus (Weltannahme, [13.25](#modellgrenze)) | **ja, teilweise** – eine Quelle, die nicht versiegt |
| **Radioaktivität** | bei Erd-Krustenkonzentration nur 0,012 W/m² – **aber skalierbar**; seit Frage 59: **~1 500 ppm U, thoriumarm → 0,74 W/m²** | **ja** – und dasselbe Uran macht die Luft |

**Also ist die Radioaktivität nicht der Nachbrenner, sondern der Motor** (Korrektur zu [13.8](#schwerluft)). Für eine Welt mit flüssigem Kern und Vulkanen braucht es **0,7–1,0 W/m²**. *Bis Frage 59* kam das aus der Sonnengezeit (~0,23) und 40–65-mal der Konzentration der Erdkruste (U ~110–170 ppm, Th ~400–600 ppm). **Seit Frage 59** liefert das Uran allein **0,74 W/m²** (~1 500 ppm im ganzen Körper, kaum Thorium). **Offen:** Bleibt die Sonnengezeit mit ~0,23 W/m² dazu, sind es ~1,0 W/m² – dann gilt die letzte Zeile der Tabelle (Magmaozean ab 3 km). Ob sie bleibt, hängt an der thermischen Flut der Luft, und Radon ist im Infraroten durchsichtig ([13.7](#klima)). **Gerechnet am 10. Dezember 2026:** Im Gleichgewicht wären es nur ~0,03 W/m², und das Gleichgewicht selbst scheitert an der Meeresflut (Frage 61). Die 0,74 W/m² aus dem Uran tragen allein.

| Wärmestrom | Zentrum | was daraus folgt |
|---|---|---|
| 0,5 W/m² (23×) | 1 346 K | nur der Kern schmilzt, Silikat bleibt fest – knapp zu kalt |
| **0,72 W/m² (41×)** | **1 812 K** | **Eisen schmilzt genau** – der Kern ist flüssig, wie [13.8](#schwerluft) es braucht |
| 1,0 W/m² (64×) | 2 405 K | Silikat schmilzt bis 3 km Tiefe: ein Magmaozean unter dünner Haut |

Die Dosis dabei war mit 40–65× Kruste **10–30 mSv/a** (Erde 2,4; Guarapari 175, Ramsar 260 – dort leben Menschen). **Seit Frage 59 neu zu rechnen:** Das Uran ist ~10-mal so konzentriert, aber die Kette endet beim stabilen Radon – die starken Gammastrahler (Pb-214, Bi-214) gibt es nicht, und Thorium fehlt fast. Die Dosis hängt damit vor allem daran, wie viel Uran in der Kruste sitzt und wie viel tiefer. Eine **Hochstrahlungswelt** bleibt es wahrscheinlich. Insgesamt setzt der Planet 360–510 MW um; über 4,6 Mrd Jahre (heute: 3) ist das **5·10²⁵ J**, neun Millionen Kelvin mal seine Wärmekapazität – die Wärme ist reichlich da, sie muss nur heraus.

**Der Aufbau: ein Pizzaofen.** Wärme fließt hier **leitend** (bei 6 km Größe konvektiert nichts Ordentliches: die Rayleigh-Zahl bleibt klein). Der Temperaturverlauf ist deshalb fast eine Gerade vom Kern zur Oberfläche: bei 0,72–1,0 W/m² liegt die Silikat-Schmelze bei **1,5–3 km Tiefe**, darüber eine feste Haut, darunter ein **Magmaozean**, in der Mitte ein **flüssiger Eisenkern**. Die Haut ist dünn – darum ist der Vulkanismus *überall* möglich, wo sie reißt, und das Radon aus dem Inneren gast seit Milliarden Jahren aus.

**Wie sich das äußert (die zweite Frage).**

- **Keine Plattentektonik.** Bei 6 km Radius gibt es keine Subduktion, keine Faltung, keine Plattengrenzen. Vulkane liegen **nicht** an Grenzen, sondern an **Rissen** – und Risse entstehen, wenn die Haut beim Abkühlen schrumpft.
- **Schrumpfung statt Gebirgsbildung:** 1 700 K Abkühlung ergeben **1,7 % kleineren Radius = 108 m**. Das klingt wenig, ist aber eine globale Spannung: **Runzelrücken** von einigen zehn Metern (wie Merkurs Lobate Scarps) und Risse, durch die Magma aufsteigt.
- **Die „Ketten“ im Gelände sind Vulkanreihen und Runzelrücken.** Wo ein Riss die Haut öffnet, sitzen die Vulkane in einer Linie (wie die isländische Riftzone) – das erklärt, warum die Berge im Gelände als Ketten erscheinen und nicht als einzelne Kegel; die höchsten Gipfel (bis 620 m) sind **Schildvulkane und Lavaplateaus**, keine gefalteten Berge.
- **Becken sind dünne Kruste.** Wo die Haut dünn ist, sackt sie isostatisch ab – dort liegen die **Meere** (42 % Wasser, [13.4](#leben)); die Inseln sind die dickeren Stellen.
- **Heiße Quellen, Geysire, Solfataren.** Wasser trifft die Hitze: Hydrothermalquellen am Meeresboden (der beste Ort für den Ursprung des Lebens), Geysire an Land, **Solfataren mit Schwefel** und überall **Radon, das aus dem Gestein ausgast** – das ist die Quelle der Luft ([13.13](#luftchemie)). Auch **Frostkern** hat darunter einen Ozean mit Quellen (13.4), obwohl seine Oberfläche Eis ist.
- **Ruhig, nicht feurig.** Die Sonnengezeit heizt stetig (~0,23 W/m²), aber ohne die Wucht von Io: die Aktivität ist *stetig und bescheiden* – genug für die Luft, zu wenig für ein Schlaraffenland aus Lava. Das passt zum Bild einer stillen Welt.
- **Die Ejekta-Schicht von 13.16** (~13 m) ist auf den Hochländern längst erodiert; in den Becken liegt sie als **Markerschicht** – dort findet man sie.

**Offen:** Wie schnell erodiert es (Regen, Wind, steile Hänge)? Wie alt ist die Oberfläche (die Haut ist dünn, also jung – aber die Inseln tragen Wälder)? Ist die Haut eine Platte oder viele Schollen? Und: reicht 40–65× Kruste für die Dosis, oder braucht es eine Abschirmung durch die Atmosphäre (die schwere Luft hilft: 1 bar sind 10 200 kg/m², also ~10 m Wasser oder ~4 m Gestein, wie auf der Erde)?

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
- **Die Luft ist alt** (seit Frage 59; vorher stand hier „jung, 50 Luftmassen in 4,6 Mrd Jahren“): Das Radon ist ein Vorrat aus 3 Mrd Jahren Uranzerfall und hält bei kalter Exobase ([13.12](#luftschichten)). Nur der Sauerstoff ist jung (~5 000 Jahre) – wer ihn misst, misst die laufende Photosynthese.
- **Der Gürtel ist eisig** ([13.18](#frostgrenze)): Er ist seit der Entstehung außerhalb der Frostgrenze geblieben – die Bahnen sind nicht gewandert.

**3. Der Befund, der nicht passt: die Sonne kann nicht 4,6 Mrd Jahre brennen** (und auch nicht die seit Frage 59 entschiedenen 3 Mrd: 6,0·10³² J, dieselbe Lücke). (Zahlen korrigiert am 9. Dezember 2026 – in der ersten Fassung stand hier 0,72 W/m², das ist Grünhafens **innere** Wärme, nicht die Sonne.) Die Sonne gibt bei Grünhafen **2 229 W/m²** (1,64× Erde, aus 288 K bei Albedo 0,3), also 6,35·10¹⁵ W. Über 4,6 Mrd Jahre sind das **9,2·10³² J**. Ein Körper von 5,04·10¹⁸ kg hat als Gravitationsenergie aber nur 4,2·10²⁵ J – das reicht **208 Jahre**. Es fehlt der Faktor 2·10⁷, und keine irdische Quelle hilft (Rechnung in [13.20](#sonneantrieb)). **Die Sonne ist damit die dritte Anomalie des Systems** (neben G = 1000× real und Grünhafens Rückwärtsdrehung) – oder das System ist jung, was allem anderen widerspricht.

**Vorschlag (Frage 50):** Die Sonne als **erklärte Anomalie** führen (die Weltgesetze sind nicht die unseren – das ist die Prämisse des Spiels) und ihr einen Namen geben; das Alter des Systems kommt dann aus den Steinen (Radioaktivität, [13.15](#geologie)) und dem eisigen Gürtel, nicht aus der Sonne. Alternative: die Sonne ohne Fusion als **kaltes Restlicht** deuten – dann müsste sie über die Zeit dunkler werden, und die Frostgrenze wanderte nach innen (Grünhafens Luft würde ausfrieren) – das wäre eine Geschichte für die ferne Zukunft, nicht für die Gegenwart.

**4. Die nächsten Milliarden Jahre (kurz):** Kiesel sinkt in ~6·10⁴ Jahren unter die Roche-Grenze → ein Ring um Grünhafen für ~10⁷ Jahre. Die Ringe von Ringfels erneuern sich, solange Brocken nachkommen. Der Gürtel bleibt ruhig, solange nichts ihn stört – und das System hat keine Riesenplaneten, die wandern könnten. Der Wanderer verliert bei jedem Vorbeiflug Eis (13.17) und ist in einigen Tausend Umläufen aufgebraucht. Die Sonne bleibt, was sie ist: eine Anomalie, die freundlich genug ist, Leben zu erlauben.

<a id="sonneantrieb"></a>
### 13.20 Was die Sonne antreibt – und warum keine irdische Antwort reicht

Frage des Spielers (9. Dezember 2026), nachdem [13.19](#langzeit) den Energiebedarf ausgerechnet hatte. Er hatte recht: **die Sonne als Anomalie ist keine Verlegenheit, sondern die einzige Antwort, die die Zahlen zulassen.** Erst die Zahlen sauber (in 13.19 standen falsche):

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

**Entschieden (Frage 51, 9. Dezember 2026 – Idee des Spielers): der Körper ist ~20 km, darüber liegt die leuchtende Schale bei 20–24,4 km.** Sie *ist* die Photosphäre: optisch dünn, 5 000 K, 2,4 % Emissionsgrad – und darum erscheint die Sonne im Spiel mit 24,4 km genau richtig. Der Körper darunter ist innen kühler (seine Haut sieht ~1 650 K, weil die Schale auch nach innen strahlt), die Schale liefert das Licht. Zwei Folgen: Das Licht ist **kein Schwarzkörperspektrum, sondern ein Linienspektrum** des verdampften Gesteins (Fe, Si, O) – die Farben dieser Welt sind *andere* als unsere, und Pflanzen müssten auf *diese* Linien geeicht sein ([13.4](#leben)). Und die 24,4 km sind keine Zeichnung, sondern ein physikalisches Maß.

**E = mc² – und was ein schwarzes Loch leisten könnte (Idee des Spielers).** *Stand 10. Dezember 2026: Frage 55 ist entschieden, c ist das echte ([13.1](#licht)). Die Rechnung mit c = 300 km/s steht unten nur noch als Begründung, warum.*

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

**Die Geschichte des Systems in fünf Schritten** (die Gegenwart ist der Beweis, [13.19](#langzeit)):

1. **Die Wolke** war **uranreich und thoriumarm**, ein r-Prozess-Erbe (etwa aus einer nahen Neutronensternverschmelzung) – daher die Luft aus stabilem Radon ([13.13](#luftchemie)) und die Wärme des Planeten (~1 500 ppm U, 0,74 W/m², [13.15](#geologie)). Warum so wenig Thorium mitkam, bleibt ein Rätsel der Welt. *(Bis 10. Dezember 2026: AGB-angereichert und fluorreich.)*
2. **Die Scheibe** formte innen Glutstein, Grünhafen, Dünenkamm und Frostkern, draußen den Gürtel; die Frostgrenze lag bei 1 366 km ([13.18](#frostgrenze)), also ist der Gürtel eisig.
3. **Der Theia-Einschlag** kippte die Achse auf 22,5° und drehte Grünhafen rückwärts ([13.16](#systemgeschichte)).
4. **Der Mond kam später** (< ~10⁵ Jahre, rückwärts, aus einer co-orbitalen Bahn, [13.14](#alter)); **Ringfels' Ringe** sind jung.
5. **Der Wanderer** ist ein Komet von außen – und **die Sonne ist der Ausreißer**: kein Stern, sondern ein Glutkörper. Die eigentliche Geschichte des Systems ist die eines **gescheiterten Sterns**, um den sich Planeten gebildet haben.

**Was draußen ist (entschieden, Frage 53 – vorläufig).** Der nächste Stern liegt bei **9,5·10¹¹ m** – rund 2·10⁶ Grünhafen-Bahnen oder 1,6·10⁵ Wasserplaneten-Bahnen ([13.29](#nachbarschaft)) –, Licht braucht **53 Minuten** (echtes c, Frage 55). Mit 250 m/s wären es **120 Jahre**; interstellar wird das Spiel also erst mit einem Sternenantrieb (Fahrplan 6). Ein sonnenähnlicher Stern dort hat **+4,2 mag**, und nur etwa 12 Sterne sind heller als +6: ein **spärlicher Himmel** aus wenigen schwachen Punkten, ohne Milchstraße. Das ist ausdrücklich **vorläufig und leicht änderbar**: Die Zahl sagt sonst fast nichts aus, aber sie hält das System an einem Ort im Universum fest.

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

> **Nicht der Abstand ist der Hebel, sondern das Massenverhältnis** (R7). Und weil die Bahnen mit M^⅓ wachsen, kostet die Lösung **keine Sekunde Spielzeit**: Sonne ×100, Bahnen ×4,642, Umlaufzeiten unverändert. Geprüft mit sechs Planeten über 10⁴ Umläufe (max e 0,031) und als Phasen-Ensemble (0,029–0,035) – Einzelheiten in [13.23](#stand).

**Was daraus für die Körper folgt.** Kiesel passt (R4: 0,806 r_H, nur rückwärts, neu, fallend – [13.14](#alter)); der Wanderer bleibt ein Neuzugang (R5); **Dämmer muss rückwärts laufen** ([13.24](#aussenguertel)); und die Kleinplaneten des Außengürtels überleben *innen* nur in Resonanzen, weil die Hill-Skala so eng ist.

**Die Energie hängt nicht an der Stabilität** (Frage 54). Der Bedarf ist *spezifisch*: 1,83·10¹⁴ J/kg (über 4,6 Mrd a; 1,2·10¹⁴ über 3 Mrd a) = 2,2-mal Uranspaltung. Ein schwererer Stern hilft kaum – die Leuchtkraft muss als a² mitwachsen, das Verhältnis steigt nur mit M^⅓. **Der Schuldige war c:** mit 3·10⁸ m/s sind es **0,13 %** der Sonnenmasse in 3 Mrd a (0,20 % in 4,6), mit 300 km/s wären es 203 200 % gewesen. Seit Frage 55 gilt das echte c. Alle Zahlen in [13.20](#sonneantrieb). **Offen: Frage 56 (was die 0,13 % umsetzt), bewusst.**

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
- **Frage 55 (c): entschieden am 10. Dezember 2026 – echtes c.** Mit 300 km/s wäre die Energie der Sonne kategorisch unmöglich gewesen (203 200 % der Masse); mit 3·10⁸ ist es ein Wirkungsgrad von 0,13 % in 3 Mrd a, der Wind thermisch, α normal.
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
| **Sonnenmenge** (0,20 % der Masse in 4,6 Mrd a, 0,13 % in 3 Mrd a) | 4 | 5 | ausmodelliert als **Zahl** ([13.23](#stand)) |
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

**Die Sterne sind fern – und der Himmel ist leer.** Der nächste Stern steht bei 9,5·10¹¹ m (≈ 2·10⁶ Grünhafen-Bahnen, [13.29](#nachbarschaft)) und ist als sonnengleicher Stern mit **+4,2 mag** gerade noch zu sehen. Sein Licht ist **53 Minuten** alt (echtes c, Frage 55). Heller als die Sichtbarkeitsgrenze (+6 mag) sind nur **rund ein Dutzend** Sterne – ein spärlicher Himmel aus wenigen schwachen Punkten, ohne Milchstraße.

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

**5. Das Alter ist nicht 4,6 Mrd Jahre, nur weil die Erde es ist.** Es ist **nicht eng** (Enge 2), aber es reicht weit – also wird es entschieden, und zwar durch *eine* echte Schranke: Glutsteins Metallseen brauchten **~10⁹ Jahre**, um zu erstarren ([13.19](#langzeit)) – jünger darf das System also nicht sein. Nach oben begrenzt nichts Hartes. **Vorschlag: 2–3 Mrd Jahre.** **Entschieden am 10. Dezember 2026 (Frage 59): 3 Mrd Jahre** – bei diesem Alter liefert das Uran, das die ASR-Luft (1 bar) gemacht hat, genau den Wärmefluss von ~0,72 W/m² (Anhang O.12). Damit brauchen die Bahnen nur ~2·10¹³ Umläufe (die Stabilitätsfrage wird *leichter*), der Sonnenverlust halbiert sich, und die Biologie hat reichlich Zeit – erst recht mit **Panspermie**, die nicht nur möglich, sondern in einem System mit Kometen aus dem Außengürtel ([13.24](#aussenguertel)) und einem Gürtel voller Kollisionen **wahrscheinlich** ist: Leben muss hier nicht neu erfunden werden, es kann angeflogen kommen.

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
| Atmosphäre | *Stand 10. Dezember 2026 (Frage 59, Anhang O.12):* 1 bar, 80 % ASR + 20 % O₂ = 184 u, H = 1 327 m, λ = 4,8, trocken 80 K/km, feucht 20–30 K/km, Luftsäule 10 200 kg/m², ρ 7,7 kg/m³, CO₂ 0,1–0,25 kPa ≈ 800–2 500 ppm, **Schall 144 m/s**. *Hier stand die Prüfung vom 10. Dezember für die alte Luft:* H = 1 099 m, Adiabate 65,5 K/km, 3 058 kg/m², Schall 116 m/s (Spielkonstante 220 u) – der Code rechnet noch damit |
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

Bei 92–118 K verdampft nichts: Wassereis hat dort einen Dampfdruck von ~10⁻¹³ Pa (es schmilzt erst bei 273 K), **C₄F₁₀ erstarrt bei ~200 K und C₃F₈ bei ~150 K, Radon bei 202 K** – alle sind längst fest, und Gestein ohnehin. Die Ringe sind nicht in Gefahr, sie sind kälter als die Antarktis.

**Aber die Luft kommt ins Spiel – als Frost.** Salzlaufs Luft ist jung (10⁶–10⁷ Jahre, [13.23](#stand)) und entweicht mit 0,4–4,5 kg/s. Was davon auf die Ringe trifft (bei 1 % Trefferquote), gefriert dort sofort: **~6 mm Frost je Million Jahre** über die 11 300 km² Ringfläche. Die Ringe sind damit **mit der Luft des Planeten überzogen** – in diesem Universum das Gegenstück zu Ios SO₂-Frost: „Eis" ist hier nicht Wasser, sondern die Luft. *(Geschrieben für Perfluorkohlenstoff. Seit Frage 59 wäre es **Radon-Eis** – Radon gefriert bei 202 K, bei 92–118 K bleibt es erst recht fest. Das Bild bleibt, solange Salzlauf überhaupt Luft hat; das ist offen, [13.23](#stand).)*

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

**Korrektur nach Anhang O.9 und Frage 59:** Die freie Luft ist zwischen Pol und Äquator nur **1–2 K** verschieden – der Planet ist klein, der Wind braucht 33 Minuten zum Pol. Die ±8 K des `latFactor` gehören nicht in die Luft, sondern an den **Boden**: Mit ASR koppelt die Luft schwach an den Boden, und polare Landböden sind bis ~12 K (feucht) bzw. ~30 K (Fels) kälter als äquatoriale (O.12). Das Meer ist durch die Gezeiten überall gleich warm. Die 20–23 °C am Meer bleiben; die Sonderwärme der Tropen und die Kälte der Pole sind Sache des Landes. Seit 0.6.66 im Code: Breitenterm ±1 K, Mittel 293 K ([13.12](#luftschichten) Punkt 10). Der Schall liegt bei **144–146 m/s**.

**Was vom Himmel fällt** (neu geschrieben nach Frage 59; vorher: „neutrale Luft, keine Gewitter, nur Landregen, 2,7 m/a“ – das galt für Perfluorkohlenstoff, Anhang O.9). Mit ASR kühlt trockene Luft mit 80 K/km, gesättigte nur mit 20–30 K/km ab: Eine feuchte Schicht ist **bedingt labil** ([13.12](#luftschichten)). Es gibt also beides – **Landregen** aus Schichtwolken *und* **Schauer und Gewitter** aus Quellwolken, ausgelöst von Bergen, warmen Böden am Tag und den Bändern.

- **Wasservorrat der Luft:** Bei 20 °C am Meer und 80 % Feuchte sind es **1,8 g/kg** und nur **~6 mm Wassersäule** (4–8 mm bei 15–23 °C; Erde 25 mm). Weniger als auf der Erde, weil das Radon den Dampf verdünnt und die feuchte Luft schnell auskondensiert.
- **Regen:** energiebegrenzt. Die Größenordnung aus O.9 (1–2 m/a) gilt weiter; für ASR ist der latente Anteil eher etwas größer (der psychrometrische Faktor ist kleiner als auf der Erde). **Mehr Regen als auf der Erde**, und das ist der Grund für die Wälder überall. Genauer gerechnet ist es für ASR nicht.
- **Kreislauf:** ~6 mm Vorrat bei einigen mm Regen am Tag → das Wasser der Luft ist **in ein bis zwei Tagen einmal herum** (Erde: neun). Die Luft ist ein *schneller* Strom.
- **Schnee:** auf allen Gipfeln über 350–660 m, auf polarem Land tiefer – **Eiskappen** auf Land und Hochlagen ([13.12](#luftschichten)).

**Und auf Salzlauf fällt kaum Regen** (geschrieben für die alte, neutrale Luft; seit Frage 59 ist Salzlaufs Luft selbst offen, [13.23](#stand)). Ohne Land gibt es keine Berge, und ohne Berge keine orografische Hebung – bei neutraler Luft ist das der *einzige* Antrieb, den es hier gibt. Die Folge ist ein Planet aus **Nebel und Tau**: Die Luft ist über dem Meer gesättigt, das Meer ist überall gleich warm, also kondensiert nichts – außer an den Polen, wo die Luft kälter ist, und in der oberen Luft. **Keine Flüsse, keine Seen, kein Regen auf dem Meer** – die Wasserwelt hat einen Wasserkreislauf, der fast nur aus Verdunstung und Tau besteht. Das paßt zu ihrem Bild: ein Ozean, der sich selbst genügt.

**Brauchen wir einen Klimasimulator? Nein – und die Regel der Enge sagt genau das.** Von allem, was in diesem Plan steckt, sind die Wolken das **lose** Ende: ihre Bedeckung ist eine Zahl (0,3 Albedo), die aus dem gewünschten Ergebnis zurückgerechnet wurde. Ein GCM würde dieses lose Ende mit enormem Aufwand *präziser schätzen* – und dabei weiterhin um Größenordnungen danebenliegen (das ist der Stand der echten Wissenschaft). **Ein Klimasimulator wäre der aufwendigste Weg, das Unsicherste zu raten.**

Was dagegen *eng* ist, ist längst gerechnet: die **Energiebilanz** (eine Zeile), das **Breitenprofil** (jetzt im Code), die **Kondensationshöhen** (feuchte Adiabate + Siedepunkte, [13.12](#luftschichten)) und der **Regen** (Latentwärme, oben). Mehr braucht das Spiel nicht: Der Spieler soll das Wetter *erleben* (20–23 °C am Meer, Nebelwald, Schauer, Gewitter, Schnee auf den Gipfeln), nicht eine Wetterkarte lesen.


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

1. **Es gibt Feuer – und es brennt heißer als auf der Erde.** 20 kPa O₂ in einem Verdünner (Radon), der wenig Wärme schluckt ([13.13](#luftchemie)). Holz, Kohle und Öl sind Brennstoffe. Ökologisch wird diese Zivilisation also **nicht von selbst**: Sie *könnte* verbrennen wie wir.
2. **Es gibt einen fossilen Vorrat – und er wächst.** Jedes entweichende O₂-Molekül lässt seinen Kohlenstoff reduziert zurück, rund 27 g C/(m²·a), hundertmal die Ablagerung der Erde (Anhang O.12): **Kohle- und Öllager**. Wer sie verbrennt, verbraucht Sauerstoff, den die Photosynthese erst in Jahrtausenden ersetzt – bei ~5 000 Jahren Verweilzeit ist das eine Grenze, die man *spürt*.
3. **Energie kommt von oben und aus der Flut:** 390 W/m² Sonne auf 294 km² sind **115 GW**, dazu 26 m Gezeitenhub alle 10 Minuten ([13.31](#see)). Beides ist *sauber*, weil es keine andere Wahl gibt.
4. **Die Biosphäre ist die Lebenserhaltung.** Der Luftsauerstoff ist ein Fluss mit ~5 000 Jahren Verweilzeit ([13.4](#lebenoekologie)): Wer die Photosynthese drosselt oder zu viel verbrennt, verliert seine Luft. Ökologie ist hier **Eigeninteresse, kein Moralismus** – seit Frage 59 nicht mehr erzwungen (Punkte 1–2), sondern gelernt.

**Und daraus folgt die Siedlungsform:** Weil Acker und Wildnis den Platz brauchen, lohnt es sich, **dicht** zu wohnen – drei bis vier Städte von je 10 000 Menschen (zusammen ~10 km² = 3 % des Landes) statt Zersiedelung. Die dichte Stadt ist hier die *ökologische* Wahl, nicht die unökologische.

**Der Preis der Ökologie ist nicht die Zahl der Menschen, sondern ihr Fußabdruck:** 1 % der Biomasse als Nahrung, 20 % des Landes als Acker, wenig Verbrennung, weil sie den eigenen Atem kostet. **Die 10⁵ bleiben** ([13.36](#technikzeit)) – und es ist genug Wildnis übrig, dass die Bioforschung ein Labor von der Größe eines Landes hat: **226 km² unveränderter Ökosysteme**, die man *nicht* zerstören muss, um sie zu verstehen.

---

<a id="anhang-widersprueche"></a>
## Anhang (vorläufig): Wiederholungen, Widersprüche, Code ↔ Weltenbau (Stand 10.12.2026, nach 0.6.65)

> **Vorläufig.** Das ist eine Bestandsaufnahme über alle Prosatexte (README.md, plan.md, stufen/*.md) und einen kurzen Abgleich mit `src/`. A–N sammeln, wo Texte einander oder dem Code widersprechen, wo Altes stehen geblieben ist und wo dasselbe mehrfach steht. **O** rechnet alle Rechnungen, Modelle und Simulationen nach (ohne lange n-Körper-Läufe) und entscheidet, wo möglich, die Widersprüche aus A–N. Jeder Punkt nennt die Stellen; die Auflösung (welcher Wert gilt) ist eigene Arbeit. Wenn alles eingearbeitet ist, kommt dieser Anhang wieder weg.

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

**Aufgelöst am 10. Dezember 2026:** Frage 55 entschieden, echtes c. 13.1, die Zusammenfassung, Fragen 3/50/54/55, 13.20, 13.26/13.29 und das Weltblatt (`sheet.test.ts`) sind umgestellt.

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
0. **Zuerst die Modellannahmen aus O.0** (Wärmekapazität der Schwerluft, Entweichen, Energiebilanz/Treibhaus, Wärmequelle des Inneren) – davon hängen viele Zahlen in C, D, G, H, I ab; erst danach lohnt das Vereinheitlichen der Zahlen.
5. Aufbau (Reihenfolge 13/14, Anker, Wunschliste D sortieren) und veraltete „noch nicht gebaut“-Stellen.

<a id="technikzeit"></a>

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
3. **Energiebilanz und Treibhaus (13.7, 13.23, 13.35, Weltblatt).** Grünhafens 288 K sind genau die Gleichgewichtstemperatur ohne Treibhaus (2 229 W/m², A 0,3). Gleichzeitig: Weltblatt τ_IR = 31–61, 13.23 „τ ≈ 127 schon bei 0,3–1 bar“ (Salzlauf +194 K), 13.7 „10–20 K Treibhaus“ (entspräche τ ≈ 0,3), 13.35 rechnet 195 W/m² Verdunstung bei null Treibhaus. Das passt nicht zusammen; mit τ ≫ 1 läge Grünhafen bei 350–550 K *(mit der echten Adiabate: 318–358 K bei τ 31–61, und τ₀ ≈ 0,5–1 gibt 292–302 K – siehe O.9)*. Einzelne Banden bei 7–12 µm erlauben außerdem keinen grauen τ von 127. Der Breitenterm (0.6.65) hebt das globale Mittel um 2,2 K auf 290,2 K statt es zu halten.
4. **Inneres und Wärme (13.7, 13.8, 13.15, 13.17, 13.28, 13.32, 13.33).** Bildungswärme 0,6·GM/R = 37 kJ/kg ≈ **37 K** Erwärmung; die Formel 1,4·10¹³/t ist ~30× zu groß, „1,4 W/m² Bildungswärme“ unmöglich (≤ 0,14). Radiogen liefert ein 6-km-Körper ~4·10⁻⁵ W/m². 0,72 W/m² lassen sich bei R = 6,35 km **rein leitend** abführen (Zentrum 760–1 140 K über der Oberfläche, konduktiv ~1 200 K) → kein flüssiger Eisenkern (Kernrand ~640 K), kein Dynamo aus „duktilem Kern“, „magma-nah unter 2,5 km“ falsch (870–1 010 K), aktive Konvektion folgt nicht. Bei ρ 5 526 und 172 MPa wäre Grünhafen ~69 % Eisen (Kern ~5 km, Silikat ~1,35 km). Die Isostasie-Begründung der Berghöhen trägt nicht: die 1,4-km-Platte trägt km-breite Ketten elastisch (Biegewellenlänge 43 km, Last 20 MPa ≪ Gesteinsfestigkeit) – der „Handel Berge gegen Vulkane“ folgt nicht. Gezeitenwärme wird starr gerechnet (k₂/Q 10⁻⁵), behauptet wird ein Magmaozean – beides zugleich geht nicht. **Wenn Vulkane, Dynamo und junge Oberfläche bleiben sollen, braucht es eine ausdrückliche Wärmequelle als Weltsetzung.**
5. **Gezeiten (13.8, 13.14, 13.15, 13.16, 13.19, 13.30, 13.31).**
   - Sonnenflut: Gleichgewichtshub **19,2 m (+12,8 / −6,4)**, nicht 25,6 m (P₂ läuft von −½ bis +1). Die im Code gemessene mittlere Meerestiefe ist 86 m (nicht 45), die Resonanztiefe für 10 min liegt bei ~114 m – die echte Flut kann ein Vielfaches sein. Trocken fallen ~5 % der Meeresfläche, nicht „ein Drittel bis die Hälfte“.
   - Kiesel: die Driftformel mischt Konstant-Q und konstanten Zeitverzug; mit dem genannten k₂/Q = 10⁻⁵ sind es **0,21 m/a und ~1,6·10⁴ a** bis zur Roche-Grenze, nicht 0,037 m/a / 6·10⁴ a. Ein fester Kiesel (Eigenspannung 0,9 MPa) zerfällt nicht an der Roche-Grenze, er schlägt auf. „Eingefangen vor < 10⁵ a“ folgt nicht (begrenzt ist nur die Restlebenszeit).
   - **Gezeitenbindung fehlt:** mit k₂/Q 10⁻⁵ wäre Glutstein in ~15 a gebunden, Dünenkamm in 3·10⁴ a, Frostkern in 2·10⁶ a, Ringfels in 6·10⁷ a – die Tageslängen im Code passen nicht zum Alter. Grünhafens Drehung bremst die Sonne in ~390 a; Rückwärtsdrehung und 22,5° sind ein **Gleichgewicht, kein Einschlagsrelikt** – Einschlag und Einfang sind damit nicht „bewiesen“ (Laplace-Radius ~7 km).
6. **c = 300 km/s (13.1, 13.19).** „Nur kinematisch“ geht nicht: bei festem α fällt die atomare Bindungsenergie um 10⁶, Atome werden 10³× größer. Strahlungsdruck ×10³ und Poynting-Robertson ×10⁶ fehlen: Ringstaub lebt Jahre bis Jahrhunderte statt 10⁷ a (Ringfels' Ringe, künftiger Kiesel-Ring). Muss als Anomalie mit Preis in den Plan oder c wird echt.
7. **Dichten, die keine Materie hat.** Sonne 82,5 g/cm³ bei 5,7·10¹¹ Pa Zentraldruck (Entartung bräuchte ~5·10¹⁴ Pa; normale Materie erreicht ~20 g/cm³) – Weltsetzung oder R ≈ 56 km. Glutstein 9 320 kg/m³ > reines Eisen. Die sechs kleinen Monde (Perle, Muschel, Schaum, Hüter, Nuss, Treiber) haben **20–49 g/cm³**, erzwungen nur durch den Code-Check „SOI ≥ Radius“; physikalisch maßgeblich ist der Hill-Radius, und der ist schon bei Eisdichte größer als der Körper → **eine Code-Grenze als Weltregel** (siehe Gedächtnisregel „keine Code-Grenzen als Regeln“). Der Eisenkern mit λ 15,7 (Frage 35) setzt 15 000 kg/m³ voraus (echtes Eisen: λ 8,2).
8. **Eis und Kälte (13.17, 13.18, 13.24, 13.34).** Offenes Wassereis hält über Gyr nur unter ~110 K (nicht 200 K): Frostkern (153 K) verlöre seine 376-m-Schale in ~0,5 Mio a, die Gürteloberflächen (134–138 K) wären trocken – rettbar nur mit hoher Albedo. Salzlaufs Ringe: der Plan nimmt die Planetenstrahlung mit 275 K Boden, ein Treibhausplanet strahlt mit ~81 K ab → Ringe ~60–89 K; bei den genannten 92–118 K würde PFC-Reif km je Mio a absublimieren. Der Reif hält nur, weil er weiß und kalt ist.
9. **Himmel und Zyklen (13.26–13.28).** Gürtelbrocken sind sichtbar: Knolle −2,7 bis −3,5 mag in Opposition, selbst 41 m ~+2 mag. Es gibt **säkulare e- und i-Zyklen** (Laplace-Lagrange mit Code-Bahnen: 100–7 400 Erdtage), länger als die Präzession – „einziger langer Zyklus“ fällt. Jede untere Konjunktion Glutsteins ist ein Transit (scheinbar 2,62° < Sonnenradius 2,94°), alle 23 min. Die irdische Schiefe-Schwankung kommt von den Planeten, nicht von der Mondbahn.
10. **Bahnen und Δv im Spiel (Abschnitt 5, Fragen).** Die Δv-Tabellen sind von vor der ×100-Sonne: der Transfer kostet 51–158 m/s (8–22 % der Reise); Bahnplanung spart jetzt Treibstoff; Tankgrößen 450/750 m/s gelten nicht mehr. Ebenenwechsel: Glutstein (12,5 km) und Frostkern (73 km) liegen bis jenseits ihres Einflussbereichs neben der Ebene („man trifft trotzdem“ falsch), am Knoten eingefaltet kostet der Wechsel aber nur 0,3–12 m/s statt 79/14/19. Gürtel-Ankunft v_∞ ≈ 231–234 m/s, nicht 440 (Schluss „Einfang schwer“ bleibt). Das System verletzt die eigene Regel R3 (Grünhafen–Dünenkamm 3,033:1, 1,1 % neben 3:1; Ringfels–Salzlauf 0,2 % neben 7:3).

#### O.0a Welche Widersprüche aus A–N die Rechnung entscheidet

| Anhang | Entscheidung |
|---|---|
| B „Mio km“ | bestätigt: tausend km (5,99·10⁶ m) |
| C Schall | im Spielmodell 116–117 m/s; nach Breite **117 (Äquator) → 114 (Pol)**, nicht 115 → 109. Mit echtem c_p ≈ 106 (O.0 Punkt 1) |
| C Gradient, Schnee | im Spielmodell liegt 0 °C bei **~227 m**, nicht 430/450 m; mit echtem c_p über den Gipfeln |
| C CO₂ | das Weltblatt vergisst den Faktor 222/44: **~5 560 ppm** statt 1 112 → 3 000–10 000 ppm (13.4/13.30) stimmt |
| C Wassersäule | ~3 mm entlang der eigenen Adiabate, nicht 14 mm |
| D Steilheit | 3,1 % des *Landes* (1,7 % der ganzen Fläche) – README/Plan 3 haben recht, 13.33 verwechselt die Bezugsfläche; die genannte 55°-Grenze ist gerissen, Tests wurden still auf 57°/58° gelockert |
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
2. **Stickstoff ist der Engpass, nicht Licht oder Fläche:** ohne N₂ in der Luft (13.4) keine Fixierung, kein Kunstdünger; Verwitterung liefert 25–110 t N/a fürs ganze Land, 10⁵ warmblütige Esser brauchen ~290 t → nur mit > 80–90 % Rückführung.
3. **„Kein fossiler Vorrat, weil nie verbrannt“ ist umgekehrt:** Lagerstätten entstehen gerade aus *nicht* Verbranntem; die O₂-Bilanz des Plans verlangt sogar 10⁶–10⁷ kg begrabenen Kohlenstoff im Jahr.
4. **„1 % hier gegen ~20 % auf der Erde“ vergleicht Nahrung mit HANPP:** Menschen essen auf der Erde ~1,5 % der Land-NPP – der Fußabdruck ist relativ gleich groß, nicht 20× kleiner; die Pointe kippt.
5. **Warmblüter gegen 13.4:** gerechnet mit 121 W je Kopf, obwohl 13.4 Warmblüter bei 4,5 kPa O₂ ausschließt (eingeatmet 3,6 kPa, weniger als auf dem Everest). Wechselwarme Bewohner bräuchten ~⅕ der Nahrung.
6. **„Wer die Photosynthese drosselt, verliert seine Luft“:** falscher Mechanismus (maßgeblich sind Rodung und Bodenoxidation), schärfere Folge: mit der richtigen O₂-Säule (66 kg/m²) kostet der Umbruch für 20 % Acker 5–10 % der Atemluft.
7. **Nur in Kopernikus:** in Groß bräuchte der Acker selbst bei dreifacher Ernte 129 % des Landes.
8. **„Drei bis vier Städte zu je 10 000“** sind 3–4·10⁴, nicht 10⁵.
9. **Dreifache Ernte schwach gestützt:** 1,64× Licht wirkt wegen Lichtsättigung unterlinear; die 2,7 m Regen sind unbegründet (O.6) und laugen aus; 190/3 = 63 km² (21,5 %), nicht 59 km² (20 %).
10. Kleineres: „ohne Sauerstoff (4,5 kPa)“ widerspricht sich; Niederlande 430–530/km², nicht 340; 1 % Photosynthese-Wirkungsgrad ist ~3× der irdische Landwert.

Die vollständigen Prüftabellen je Abschnitt folgen (O.1–O.7). Die Rechenskripte liegen in `pruefung/o1` … `pruefung/o7` (Python mit `python3 <datei>`; die TS-Messungen am echten Code in `pruefung/o6` mit `npx vitest run --root pruefung/o6 --config vitest.config.mjs [datei]` – sie gehören nicht zur Testsuite; `pruefung/o1/chk.ts` ist ein Skript für `tsx`, das im Projekt nicht installiert ist); der Auftrag an die Prüfung steht in `pruefung/auftrag.md`. Literaturwerte aus dem Gedächtnis sind dort mit „(G)“ bzw. „aus dem Gedächtnis“ markiert.

#### O.1 Prüfung plan.md, Zeilen 1–689 (Abschnitte 0–12)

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
