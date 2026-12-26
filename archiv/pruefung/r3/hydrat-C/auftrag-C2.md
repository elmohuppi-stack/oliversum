# Auftrag 2: Hydrat an Land (blinde Zweitprüfung, Frage 85), mit belegter Hydratkurve

Du prüfst eine physikalische Frage für ein ausgedachtes Universum. Die Eingaben unten sind **Setzungen**: Sie gelten, auch wenn sie von der Wirklichkeit abweichen. Alles andere ist echte Physik mit echten Stoffdaten.

**Arbeitsweise:**

- **Lies kein Repository und keine Projektdateien.** Du bekommst alles, was du brauchst, in diesem Auftrag. Fehlt dir eine Eingabe, nimm eine begründete Annahme und kennzeichne sie.
- **Arbeite nur in deinem Ordner:** `hydrat-C2` außerhalb des Repositorys. Rechne mit eigenen Skripten (`python3`), lege jedes Skript und seine Ausgabe dort ab.
- **Annahmen zuerst:** Beginne mit einer Liste aller Annahmen und Näherungen (zum Beispiel trockene oder feuchte Adiabate, Gleichgewicht, Gletscher als Schicht) und woher jede Zahl kommt.
- **Stoffdaten:** Nenne für jeden Stoffwert und jede Konstante die Quelle. Werte aus dem Gedächtnis sind erlaubt, werden aber als **„aus dem Gedächtnis“** markiert, mit deiner Sicherheit. Die Hydratkurve ist unten als Eingabe gesetzt und gilt so.
- **Schranken vor Modellen:** Prüfe zuerst die groben Schranken (Energie, Druck, Zeitskalen, Stoffdaten). Fällt eine Schranke, sag das und baue kein Modell darauf.
- **Ehrlich in Spannen:** Gib jedes Ergebnis als Spanne mit dem Grund der Spanne an, dazu deine **Sicherheit** (hoch, mittel, gering). Nenne Effekte, die das Ergebnis kippen könnten.
- **Keine Vorgabe bestätigen:** Es gibt kein erwartetes Ergebnis. Widerspricht deine Rechnung einer Eingabe oder einer Frage, sag es.

### Eingaben

- Planet: Radius 63,5 km, Schwerebeschleunigung 9,81 m/s², Gesamtmasse aus diesen beiden Werten (die Schwerkraft ist 100-mal stärker als die echte Gravitationskonstante, also G = 100 × wirklich).
- Luft: 10 bar, reines Xenon, Oberflächentemperatur 305–320 K. Die Luft kühlt mit der Höhe trocken mit 62 K/km oder feucht mit 35–40 K/km ab.
- Xenon, molare Masse 131,3 g/mol.
- **Gleichgewicht des einfachen Xenonhydrats (sI, ohne Gast), Setzung:** ln(p / 1 MPa) = −29,204 + 0,10004 · T, mit T in K und p in MPa. Gilt zwischen dem Gefrierpunkt und dem Gleichgewicht bei 10 bar nahe 292 K. Quelle: Sugahara, J. Chem. Eng. Data 2016, 61(12), 4057–4060, doi:10.1021/acs.jced.6b00541, Gleichung (1).
- Xenon-Hydrat als Xe·5,75 H₂O, Massenanteil Xenon 56 % (Stoffdaten aus dem Gedächtnis, bitte Sicherheit angeben). Dichte des Hydrats: aus dem Gedächtnis oder aus der Kristallstruktur abschätzen, Spanne angeben.
- Land: 50 % der Planetenoberfläche. Die Landhöhe nimmt über der Höhe z wie exp(−z/hs) ab, mit einer mittleren Landhöhe hs zwischen 150 und 600 m.
- Gletscher: Dicke H im Gleichgewicht, zwischen 100 m und 2 km.
- Das Meer liegt bei Höhe 0. Meer und Land tragen dieselbe Luft.

### Fragen

1. Bis zu welcher Höhe über dem Meeresspiegel kann die Luft als Xenon-Hydrat an der Landoberfläche gebunden werden? Gib die Spanne für trockene und feuchte Abkühlung an.
2. Wie groß ist der Anteil der Kugeloberfläche, der über dieser Grenze liegt, für die Landhöhen hs = 150, 300 und 600 m?
3. Welche Dicke stellen die Hydratgletscher über dieser Grenze im Gleichgewicht ein, und welcher Luftdruck bleibt dann? Rechne für H = 100 m, 300 m, 1 km und 2 km.
4. Wie viel Xenon steckt in der Hydratschicht, und wie viel Hydrat ist das in Kubikkilometern?
5. Ab welcher Höhe gefriert Xenon aus der Luft (Kältefalle)?
6. Welche Obergrenze für die Höhe des Landes folgt daraus, wenn die Luft erhalten bleiben soll? Begründe die Grenze mit dem Druckverlust, den sie zulässt.

### Bericht

Schreib den Bericht auf Deutsch, als Markdown, in deinen Ordner (`bericht.md`) und schick ihn als Abschlussnachricht. Er enthält:

1. **Annahmen** (Liste, mit Quelle oder „aus dem Gedächtnis“).
2. **Schranken**, die du geprüft hast, und ihr Ergebnis.
3. **Antwort je Frage:** Ergebnis als Spanne, Sicherheit, Modell in zwei, drei Sätzen, das Skript, aus dem es kommt.
4. **Was das Ergebnis kippen könnte** und was du nicht rechnen konntest.
5. **Liste der Dateien** in deinem Ordner (Skripte und Ausgaben).
