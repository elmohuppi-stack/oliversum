# Stufe 5 – Astronaut zu Fuß

Stand: 7. Dezember 2026. Kurzer Plan und Stand für Stufe 5 aus [plan.md](../plan.md), Abschnitt 10.

## Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Ich-Perspektive oder von außen? | **Beides.** X (sonst die Schiffskamera) wechselt zu Fuß zwischen 1. und 3. Person. Die Wahl wird gemerkt. |
| Wann aussteigen? | **Gelandet und im All** (ohne Luft). Nicht im Flug durch die Atmosphäre und nicht im Schweben. |
| Jetpack | **Eigener kleiner Vorrat**, 150 m/s. Beim Einsteigen wird er aus dem Schiffstank aufgefüllt (0,15 kg je m/s, voll also etwa 22 kg). |
| Verletzungen | **Erst einmal nicht.** Wasser, Lava und Sonne schicken ihn nur zurück ans Schiff. |

## Gebaut

- **Physik** (`src/astro/astronaut.ts`): Gehen auf der Kugel mit 4,5 m/s und Springen mit 4,5 m/s (gut 1 m hoch auf Grünhafen). Die Füße greifen höchstens mit dem 1,2-Fachen der örtlichen Schwerkraft. Auf einem winzigen Mond braucht er deshalb lange zum Anlaufen, und wer schneller als die Kreisbahngeschwindigkeit wird, hebt von selbst ab. Bis 60 m über Grund steht er aufrecht, darüber und im All schwebt er frei.
- **Jetpack:** 8 m/s² mit 150 m/s Vorrat. Shift und Strg schieben nach oben und unten. WASD schiebt nur im freien Schweben, in Bodennähe nur zusammen mit Shift oder Strg. Ein Sprung nach vorn kostet also nichts.
- **Wände:** Eine Stufe über 0,5 m hält ihn auf, z. B. die 0,9 m hohe Kante des Landeplatzes. Mit einem Sprung kommt er hinauf. In Bodennähe bleibt ihm in der Luft ein wenig Lenkung (15 % des Griffs, ohne Treibstoff). Das ist ein Zugeständnis ans Spiel, keine Physik. Frei schwebend gibt es sie nicht.
- **Kamera** (`src/view/foot-camera.ts`): In der 1. Person auf Augenhöhe (1,65 m). In der 3. Person 7 m hinter und über ihm, mit dem Rad zoombar, nie unter dem Boden oder dem Meer. Die Maus schaut (im Maus-Modus ohne Ziehen), die horizontale Bewegung dreht ihn. Im freien Schweben dreht die Maus den ganzen Körper.
- **Figur** (`src/view/astronaut-model.ts`): weißer Anzug, goldenes Visier, Jetpack mit Flamme. In der 1. Person ausgeblendet.
- **Ein- und Aussteigen:** Y auf einer deutschen Tastatur (Code `KeyZ`, frei belegbar). Gelandet stellt er sich 7 m neben das Schiff, an Land, notfalls auf die andere Seite. Im All schwebt er 5 m daneben mit der Geschwindigkeit des Schiffs. Einsteigen geht bis 9 m Abstand. Die Anzeige zeigt den Abstand zum Schiff und, wenn es nah genug ist, die Taste.
- **Mitlaufende Welt:** Zu Fuß ist der Astronaut der Bezugspunkt fürs Zeichnen, und der Wechsel des Einflussbereichs richtet sich nach ihm. Das Schiff wird ohne Steuerung weitergerechnet: Gelandet bleibt es stehen, im All fliegt es auf seiner Bahn. Zeitraffer, Autopilot und Ausrichten gibt es zu Fuß nicht. Der Notruf setzt beide an den Landeplatz.
- **Anzeige:** Modus „Zu Fuß“, „In der Luft“, „Jetpack“ oder „Schwebt“, dazu ein Jetpack-Balken mit Δv. Höhe, Geschwindigkeit, Bahn und Navball zeigen den Astronauten.
- **Tastennamen:** Wo der Browser die Tastaturbelegung verrät (Chrome), zeigen Hinweise und Einstellungen die Buchstaben der eigenen Tastatur, also Y und Z vertauscht auf einer deutschen.

**Wo der Jetpack abhebt** (8 m/s² gegen die Schwerkraft bei „Groß“):

| Körper | Schwerkraft | Jetpack hebt ab? | Fluchtgeschwindigkeit |
|---|---|---|---|
| Grünhafen | 9,0 m/s² | nein, verlängert nur Sprünge | 216 m/s |
| Glutstein | 7,0 m/s² | knapp | 124 m/s |
| Dünenkamm | 6,0 m/s² | ja | 155 m/s |
| Frostkern | 4,0 m/s² | gut | 117 m/s |

Von keinem der vier Körper kommt er mit dem Jetpack allein weg. Das ändert sich mit den kleinen Monden aus Stufe 6.

## Nicht gebaut, bewusst

- **Zusammenstöße zwischen Astronaut und Schiff.** Er läuft durch den Falken hindurch, und das Schiff weicht ihm nicht aus.
- **Spielstand zu Fuß.** Speichern hält nur das Schiff fest. Wer zu Fuß speichert, lädt im Schiff.
- **Flamme in Schubrichtung.** Sie zeigt immer nach unten.
- **Feinere Detailstufen fürs Gelände aus Augenhöhe.** Gras, Steine und Spuren kommen mit dem Inhalt in Stufe 6.

## Offen für den Spieler

- Soll der Jetpack auf Grünhafen abheben können (wie in Outer Wilds) oder nur auf leichteren Körpern (wie in KSP)? Im Moment gilt die KSP-Variante. Damit gehört der Heimatplanet dem Schiff, und die Monde gehören dem Astronauten.
