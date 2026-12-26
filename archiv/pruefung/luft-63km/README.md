# Hält Grünhafen bei 63,71 km seine Luft? (26. Dezember 2026)

Frage: Behält Grünhafen über 500 Mio a mindestens 90 % seines Xenons?
Eigene Rechnung: `eigen.py`, `eigen.out`. Blinde Gegenprüfung ohne Kenntnis des Ergebnisses: `blind/bericht.md`.
Beide sind eigene 1D-Modelle, nicht an einer echten Atmosphäre geeicht; Stoffdaten zum Teil aus dem Gedächtnis.

| | eigen | blind |
|---|---|---|
| Xenon-Verlust, heutiges UV | unter 0,001 % | 0,004 % (Spanne 0,001–1 %) |
| UV-Reserve bis 10 % Verlust | zwischen 10- und 30-fach | etwa 30-fach, wohl um 100 |
| Tragbare Wellenheizung oben (W/m²) | 1·10⁻⁴ bis 1·10⁻³ | 1·10⁻⁴ bis 4·10⁻⁴ |
| Ohne CO₂ | Luft geht verloren | Luft geht verloren |
| Kleinster Radius | nicht gerechnet | 54 km, ungünstig 60 km |

**Urteil: Die Luft hält.** Bedingungen: CO₂ in der Luft (Setzung mindestens 0,3 %) und Setzung W (die Wellen der
Luftflut brechen tief). Nicht geprüft: kurze, schnelle Wellen (Wetter, Gelände), Ströme, Tag-Nacht-Unterschiede.
