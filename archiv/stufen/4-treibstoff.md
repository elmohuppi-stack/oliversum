# Stufe 4 – Treibstoff

> Abgeschlossene Stufe (Protokoll). Beschreibt den Code im alten Maßstab; Weltaussagen sind überholt – es gilt [weltkarte.md](../weltkarte.md) und [weltenbau.md](../../weltenbau.md). Aktueller Stand des Codes: [plan.md](../plan-2026-12-26.md).

Stand: 7. Dezember 2026. Kurzer Plan und Stand für Stufe 4 aus [plan.md](../plan-2026-12-26.md), Abschnitt 10. Zahlen und Hintergrund in Abschnitt 5.

## Entscheidungen (7. Dezember 2026)

| Frage | Entscheidung |
|---|---|
| Tankgröße | **großzügig, etwa 1 200 m/s** mit der Rakete (seit 0.6.16: 1 900 m/s über einen höheren spezifischen Impuls, 507 s statt 320 s). Ein Wert in der Spec, wird beim Spielen nachgestellt. Knappheit kommt später über Module und Stationen. |
| Propeller-Modus | **automatisch, Schub je nach Luft.** In Luft atmen die Triebwerke, etwa zehnmal sparsamer, aber nur so stark, wie die Luft trägt. Was mehr verlangt wird, liefert die Rakete. |
| Auftanken | **nur gelandet auf dem Landeplatz daheim**, voll in etwa 15 Sekunden. Woanders leer: Notruf. Seit 0.6.16 auch auf den Landestationen von Dünenkamm und Frostkern (Landeplatte und Tanks, ohne Reparatur). |

## Gebaut

- **Masse:** Der Falke hat 10 t Leermasse und 4,66 t Treibstoff, spezifischer Impuls 320 s (Rakete) und 3 200 s (luftatmend). Die bisherigen Beschleunigungen gelten bei vollem Tank, damit sich das Fliegen am Anfang genau wie vorher anfühlt. Mit leerem Tank ist das Schiff 1,47-mal so beweglich. Auch die Luftkräfte wirken auf ein leichteres Schiff stärker.
- **Verbrauch** (`src/ship/fuel.ts`): Triebwerksschub zuerst aus der Luft (bis zu `Luftdichte × Drag-Wert / 0,06` mal dem vollen Schwebeschub), der Rest und die Steuerdüsen aus der Rakete. Leer: kein Schub mehr, Meldung mit Notruf-Taste.
- **Anzeige:** Treibstoffbalken (rot unter 15 %), restliches Δv der Rakete, beim Schub „Luft“, „Luft 40 %“ oder „Rakete“.
- **Einstellung** „Begrenzter Treibstoff“ (an). Aus: Der Tank leert sich nie.
- **Spielstand:** Der Tankinhalt wird gespeichert, ältere Stände laden mit vollem Tank.
- Manöver-Countdown, Karte und Schub-Anzeige rechnen mit der Beschleunigung des aktuellen, leichteren Schiffs. Der Autopilot plant weiter mit der Beschleunigung bei vollem Tank; das ist vorsichtig und reicht.

**Gemessen, eine Minute Schweben** (Anteil des Tanks, bei „Groß“):

| Höhe | Grünhafen | Glutstein | Dünenkamm | Frostkern (ohne Luft) |
|---|---|---|---|---|
| 20 m | 5 % | 4 % | 3 % | 24 % |
| 600 m | 6 % (Luft trägt 92 %) | 2 % | 12 % (41 %) | 13 % |
| 1 000 m | 15 % (49 %) | 6 % (51 %) | 12 % (17 %) | 10 % |

Auf Grünhafen trägt die Luft das Schweben bis etwa 600 m allein; darüber hilft die Rakete mit. Das ist die natürliche Gipfelhöhe. Auf kleinen Planeten sinkt mit der Höhe auch die Schwerkraft spürbar, deshalb wird Schweben auf Frostkern weiter oben billiger.

## Nicht gebaut

- **Notreserve:** Der Plan nannte eine kleine Reserve. Der Notruf bringt einen schon jetzt mit vollem Tank zum Landeplatz; eine Reserve wäre nur nötig, wenn der Notruf später etwas kostet.
- Die Steuerdüsen in der Ganzkontrolle (seitlich, rückwärts) zählen beim Verbrauch als Triebwerk, nicht als Düsen. Der Unterschied ist klein.
- Echter Tankwagen, Stationen mit eigenem Vorrat, Sammeln: Stufe 8.
