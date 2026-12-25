# Die Flugschule

Stand: 25. Dezember 2026. Auftrag des Spielers: Eine Person ohne KSP-Erfahrung (im Projekt „Normie“) ist beim Fliegen und in der Anzeige verloren. Sie soll die Mechaniken **beigebracht bekommen**, nicht erraten müssen. Vorbild ist die Idee aus KSP 2: kurze Erklärungen und eingebaute Übungen.

## Regeln

1. **Tun, dann verstehen.** Jede Übung ist ein Handgriff. Das Spiel merkt selbst, wann er gelungen ist.
2. **Eine Sache auf einmal.** Die Anzeige ist am Anfang leer. Jedes Instrument erscheint erst, wenn die Übung es braucht, und leuchtet dann auf.
3. **Der Grund steht dabei,** in einem Satz ohne Fachwort. Das Fachwort kommt danach, damit man es in der Anzeige wiederfindet.
4. **Scheitern kostet nichts.** Nach einem Absturz beginnt die Lektion von vorn. Der Tank wird nicht leer, und eigene Spielstände bleiben unberührt.
5. **Freiwillig.** Wer es kann, überspringt sie. Jede Lektion lässt sich einzeln starten.
6. **Der Spieler bestimmt das Tempo.** Ist eine Übung geschafft, wartet sie: weiter geht es nur mit dem Knopf „Weiter“ oder der Eingabetaste. Weil das Schiff dabei weiterfliegt, endet jede Übung in einer sicheren Lage (steigend, schwebend oder mit Schub aus).
7. **Neue Tasten fühlen.** Führt eine Übung Tasten ein, sind sie gelb markiert, und jede muss kurz gehalten worden sein, nicht nur die eine, die zum Ziel führt.
8. **Die Schule verrät keine Antworten.** Sie bringt das Fliegen und Messen bei, nicht die Lösung der Frage im Notizbuch.

## Lehrplan

| Teil | Lektion | Man kann danach | Stand |
|---|---|---|---|
| A Fliegen | 1 Schweben | abheben, steuern, bremsen, drehen, landen | gebaut |
| A Fliegen | 2 Flug | in den Flug wechseln, Schub einteilen, Nase, Kurve in Schräglage, zurück ins Schweben | gebaut |
| A Fliegen | 3 Navball | Kurs und Neigung ablesen, Flugrichtung von Nasenrichtung unterscheiden | gebaut |
| A Fliegen | 4 Ein ganzer Flug | wegfliegen, mit der lila Raute und dem Navball zurückfinden, rechtzeitig bremsen, im gelben Ring landen | gebaut |
| B Messen | 5 Das Notizbuch | an einem Ort messen und die Seite lesen; danach beginnt die Frage mit den Bergen | offen, nach 3.1–3.3 |
| C Bahnen | 6 Was eine Umlaufbahn ist | vorwärts und rückwärts brennen, höchster und tiefster Punkt | gebaut |
| C Bahnen | 7 Die Karte | Bahn ansehen, Zeitraffer, Manöver setzen, Manöver ausrichten und zünden | gebaut, noch nicht im Spiel durchgespielt |
| C Bahnen | 8 In die Umlaufbahn | vom Boden in die Bahn, Apo und Peri anheben | gebaut, noch nicht im Spiel durchgespielt |
| C Bahnen | 9 Zu Kiesel | Ziel, Übergang, Landung, Tanken | offen, zusammen mit Schritt 2.2 |
| D Mehr | Zu Fuß und Jetpack, Ganzkontrolle, die übrigen Richtungen (Normal, Radial) | | Ideen |

**Kurze Erklärfilme** wie in KSP 2 sind eine spätere Zugabe: am besten kleine bewegte Zeichnungen auf der Karte der Übung, etwa eine Bahn, die sich beim Brennen verformt. Zuerst zeigt der Test mit einer Person, wo Text und Übung nicht reichen.

## Prüfung

Eine Person ohne KSP-Erfahrung macht Lektion 1 bis 4. Niemand hilft. Notieren: Wo hängt sie länger als eine Minute? Welchen Satz liest sie zweimal? Kann sie danach ohne Anleitung starten, zu einem Punkt fliegen und landen?

**Automatischer Schüler:** `scripts/flugschule.mjs` fliegt jede Lektion im echten Spiel, nur mit den Tasten von der Karte. Er zeigt, dass jede Übung zu schaffen ist, nicht, dass ein Mensch sie versteht.

## Offen

- Die Übungen nennen Tasten. Für Touch gibt es sie noch nicht; dort fehlt der Knopf.
- Außerhalb der Schule ist die Anzeige so voll wie zuvor. Vorschlag: eine einfache Anzeige für den Anfang, die mit den bestandenen Lektionen wächst.
- Strg+W (sinken und vorwärts) schließt in Browsern den Tab, und eine Seite kann das nicht verhindern. Das Spiel lässt den Browser während des Flugs nachfragen. In Brave lässt sich das Kürzel entfernen (`brave://settings/system/shortcuts`, Zeile „Schließen“). Offen: „sinken“ von vornherein auf eine andere Taste legen.
