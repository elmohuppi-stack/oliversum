# Auftrag: Rechnungen im Plan rigoros nachprüfen

Projekt: dieses Repository – ein Browser-Raumfahrtspiel (Vite/TS/Three.js) mit eigenem, ausgedachtem Universum. `plan.md` ist der Plan auf Deutsch; Abschnitt 13 ist der „Weltenbau“ (Physik dieses Universums: Schwerkraft 1000-fach, kleine Planeten, schwere Luft ~220 u aus Perfluorkarbonen, Schall ~116 m/s usw.). Die Spielgrößen: „Groß“ ist die Datenbasis in `src/systems/standard.ts`, „Kopernikus“ (×2,44, siehe `SIZE_SCALE`) ist der Standard, in dem der Plan meist rechnet. Physik-Code: `src/physics/` (gravity, sound, wind, spin), `src/world/` (clouds, ring, sheet.test.ts = „Weltblatt“), `src/orbit/` (kepler, nbody), `src/systems/` (standard.ts, check.ts, archetypes.ts).

## Deine Aufgabe
Prüfe **jede Rechnung, jedes Modell, jede Simulation und jede physikalische Begründung** in deinem Abschnitt von plan.md (Zeilenbereich unten). Lies den Bereich vollständig (in Stücken von ~150 Zeilen; Zeilen sind sehr lang).

Für jede Behauptung mit Zahlen oder physikalischer Folgerung:
1. Rechne sie mit `python3` nach (eigene Skripte, heute in `pruefung/o1` … `pruefung/o7`). Echte Naturkonstanten und die Annahmen des Plans verwenden; wo der Plan seine Eingangswerte nennt, mit genau denen rechnen. Wo der Plan Werte aus dem Code nimmt, die Werte im Code nachsehen.
2. Prüfe auch die **Konzeption**: ist die Physik richtig angewandt (richtige Formel, richtiger Gültigkeitsbereich, Größenordnung, Einheiten, Vorzeichen, Skalierung zwischen Groß/Kopernikus, Folgerung folgt aus Prämisse)? Fehlende Effekte, die die Folgerung kippen würden, sind Befunde.
3. Simulationen/Tests: die ganze Testsuite lief gerade grün (47 Dateien, 269 Tests). Kurze Läufe einzelner Tests oder kleiner node/tsx-Skripte sind erlaubt (`npx vitest run <datei>`), **keine langen n-Körper-Langzeitläufe**. Prüfe, ob Zahlen im Text zu dem passen, was Code/Tests tatsächlich liefern.
4. Ändere **keine** Projektdateien. Nur lesen und rechnen.

Reine Textwidersprüche zwischen Abschnitten (gleiche Größe, verschiedene Zahl) sind schon erfasst (plan.md „Anhang (vorläufig)“, ab ca. Zeile 2204) – nicht wiederholen, außer deine Rechnung entscheidet, welcher Wert richtig ist (dann sag das).

## Ausgabe
Schreibe deine Befunde **auf Deutsch** als Markdown in die Datei, die unten steht. Form:

```
#### <Abschnitt, z. B. 13.8 Schwerluft …> (Zeilen a–b)
| Z. | Behauptung | Nachgerechnet | Urteil | Anmerkung |
```
Urteil: **✓** stimmt · **≈** stimmt im Rahmen der Rundung/Größenordnung · **✗** falsch · **⚠** Konzept fragwürdig · **?** nicht prüfbar (Grund). Bei ✗ und ⚠ den richtigen Wert bzw. die Begründung knapp, aber nachvollziehbar angeben (Formel + Eingangswerte). Die ✓-Fälle dürfen knapp sein, aber sie gehören hinein, damit man sieht, was geprüft wurde. Am Ende des Abschnitts eine Liste „Wichtigste Fehler“ (die, die Folgerungen im Spiel oder im Weltenbau kippen), nach Schwere sortiert.

Deine Abschlussnachricht an mich: nur die 5–10 schwersten Befunde in je einem Satz und der Pfad der Datei. Sei rigoros und kritisch; erfinde nichts – wenn du etwas nicht nachrechnen konntest, schreib „?“.
