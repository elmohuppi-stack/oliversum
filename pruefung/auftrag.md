# Vorlage: Auftrag für eine blinde Zweitprüfung

Diese Vorlage wird für jede blinde Zweitprüfung ausgefüllt, so wie sie seit den Runden 5.19 und 5.20 der [Weltkarte](../weltkarte.md) laufen. Grundlage ist [Weltkarte 1.3](../weltkarte.md): Ein Agent, der sein eigenes Ergebnis nachrechnet, findet meist seine eigenen Annahmen wieder. Darum bekommt der Prüfer **nur die Eingaben und die Fragen** – nicht das Ergebnis, nicht die Herleitung, nicht das Repository. Pflicht ist das für jeden Knoten mit E × R ≥ 16 oder R = 5 ([Weltkarte 1.1–1.2](../weltkarte.md)).

## Für den Auftraggeber (wird nicht mitgeschickt)

1. **Eingaben auswählen:** nur das, was gesetzt oder entschieden ist (Knoten mit Stufe D) und was der Prüfer zum Rechnen braucht. Keine eigenen Zwischenergebnisse, keine Spannen, die man selbst herausbekommen hat, keine Vermutung, was herauskommen sollte.
2. **Fragen offen stellen:** „Wie lange hält …?“, nicht „Bestätige, dass … 300 Mio a hält“. Wo eine Entscheidung des Spielers ansteht, nach den Möglichkeiten fragen, nicht nach der bevorzugten.
3. **Ordner anlegen:** einen leeren Arbeitsordner außerhalb des Repositorys (zum Beispiel im Scratchpad), Name `<runde>`.
4. **Danach:** Skripte und Ausgaben des Prüfers nach `pruefung/<runde>/` kopieren (bisher etwa `pruefung/r3/blind-5.19/`, `pruefung/r3/blind-5.20/`). Den Bericht als neues Protokoll in [Weltkarte 5](../weltkarte.md) eintragen: was blind geprüft wurde, Modell und Stoffdaten, Tabelle „eigene Rechnung gegen Prüfer“, Urteil, Prüfstufe. Weichen die Ergebnisse ab, wird der Grund gesucht, bevor ein Wert in Karte, Weltenbau oder Plan wandert. Dann die Knoten in 2.2 und die Rangliste nachführen, und was an einem geänderten Knoten hängt, auf „zu prüfen“ setzen.

---

## Auftrag (dieser Teil geht an den Prüfer)

Du prüfst eine physikalische Frage für ein ausgedachtes Universum. Die Eingaben unten sind **Setzungen**: Sie gelten, auch wenn sie von der Wirklichkeit abweichen. Alles andere ist echte Physik mit echten Stoffdaten.

**Arbeitsweise:**

- **Lies kein Repository und keine Projektdateien.** Du bekommst alles, was du brauchst, in diesem Auftrag. Fehlt dir eine Eingabe, nimm eine begründete Annahme und kennzeichne sie.
- **Arbeite nur in deinem Ordner:** `<arbeitsordner>`. Rechne mit eigenen Skripten (`python3`), lege jedes Skript und seine Ausgabe dort ab.
- **Annahmen zuerst:** Beginne mit einer Liste aller Annahmen und Näherungen (zum Beispiel ideales Gas, isotherm, eingefroren, Gleichgewicht) und woher jede Zahl kommt.
- **Stoffdaten:** Nenne für jeden Stoffwert und jede Konstante die Quelle. Werte aus dem Gedächtnis sind erlaubt, werden aber als **„aus dem Gedächtnis“** markiert, mit deiner Sicherheit.
- **Schranken vor Modellen:** Prüfe zuerst die groben Schranken – Energieerhaltung, Bindung gegen Schwerkraft, Zeitskalen gegen das Alter, Freiheitsgrade, echte Stoffdaten. Fällt eine Schranke, sag das und baue kein Modell darauf.
- **Ehrlich in Spannen:** Gib jedes Ergebnis als Spanne mit dem Grund der Spanne an, dazu deine **Sicherheit** (hoch, mittel, gering). Nenne Effekte, die das Ergebnis kippen könnten, auch wenn du sie nicht rechnen konntest.
- **Keine Vorgabe bestätigen:** Es gibt kein erwartetes Ergebnis. Widerspricht deine Rechnung einer Eingabe oder einer Frage, sag es.

### Eingaben

<!-- Nur Setzungen und Entscheidungen, je mit Wert und Einheit. Beispiel der Form, nicht der Werte:
- Schwerkraftkonstante: G = <Faktor> × wirklich
- Planet: Radius <…> km, Schwere <…> m/s², Dichte <…> kg/m³, Alter <…>
- Luft: <Druck> bar, <Zusammensetzung>
- Stern: <Masse>, <Spektrum>, <Abstand>, <Bahngeschwindigkeit>, <XUV am Planeten>
- Meer: <Fläche>, <mittlere Tiefe>
- Weitere Setzungen: <…> -->

- <Eingabe 1>
- <Eingabe 2>
- <…>

### Fragen

<!-- Offen gestellt, eine Frage je Punkt, ohne erwartetes Ergebnis. -->

1. <Frage 1>
2. <Frage 2>
3. <…>

### Bericht

Schreib den Bericht auf Deutsch, als Markdown, in deinen Ordner (`bericht.md`) und schick ihn als Abschlussnachricht. Er enthält:

1. **Annahmen** (Liste, mit Quelle oder „aus dem Gedächtnis“).
2. **Schranken**, die du geprüft hast, und ihr Ergebnis.
3. **Antwort je Frage:** Ergebnis als Spanne, Sicherheit, Modell in zwei, drei Sätzen, das Skript, aus dem es kommt.
4. **Was das Ergebnis kippen könnte** und was du nicht rechnen konntest.
5. **Auswege oder Möglichkeiten**, wo eine Frage danach fragt, nach Rang geordnet.
6. **Liste der Dateien** in deinem Ordner (Skripte und Ausgaben).
