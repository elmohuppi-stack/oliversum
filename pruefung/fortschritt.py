"""Fortschritt für rechenaufwendige Scans, Batches und Prüfungen (Regel: plan.md, Abschnitt 11).

Jeder abgeschlossene Schritt schreibt eine Zeile in die Ausgabe (sofort, flush) und den aktuellen
Stand in eine Datei neben dem Skript: <skriptname>.fortschritt. Die Restzeit ist eine Schätzung aus
dem Mittel der bisher gerechneten Schritte; sie wird genauer, je mehr gerechnet ist.

Verwendung (Schritte in der Schleife, Ausgabe nach dem Schritt):

    from fortschritt import schritte
    for x in schritte(werte, label=lambda x: f"x={x}"):
        ...  # Rechnung

Mit mehreren Schleifen: die innerste mit `schritte(...)` umschließen, oder alle Kombinationen
vorher in eine Liste schreiben (itertools.product), damit die Restzeit stimmt.
"""
import sys
import time
from pathlib import Path


def _fmt(sekunden):
    s = int(sekunden)
    if s >= 3600:
        return f"{s // 3600} h {(s % 3600) // 60:02d} min"
    return f"{s // 60}:{s % 60:02d} min"


def schritte(werte, label=str, name=None):
    """Gibt jeden Wert zurück und meldet danach den Fortschritt."""
    werte = list(werte)
    gesamt = len(werte)
    if name is None:
        name = Path(sys.argv[0]).stem or "lauf"
    datei = Path(sys.argv[0]).resolve().with_suffix(".fortschritt") if sys.argv[0] else Path(f"{name}.fortschritt")
    t0 = time.time()
    for k, w in enumerate(werte, 1):
        yield w
        vergangen = time.time() - t0
        rest = vergangen / k * (gesamt - k)
        msg = (f"[{k}/{gesamt}] {label(w)}  vergangen {_fmt(vergangen)}"
               f"  Rest etwa {_fmt(rest) if k < gesamt else '0:00 min'}")
        print(msg, flush=True)
        datei.write_text(msg + "\n", encoding="utf-8")
    print(f"FERTIG: {gesamt} Schritte in {_fmt(time.time() - t0)}", flush=True)


def laufe(befehle, jobs=4):
    """Führt Shell-Befehle parallel aus (wie `&` und `wait`) und meldet jeden fertigen Lauf.

    Zeigt nur fertige Läufe, nicht den Stand innerhalb eines Laufs. Gibt die Zahl der Läufe mit
    Rückgabewert ungleich 0 zurück.
    """
    import subprocess
    from concurrent.futures import ThreadPoolExecutor, as_completed

    befehle = [b.strip() for b in befehle if b.strip()]
    gesamt = len(befehle)
    datei = Path.cwd() / "laufe.fortschritt"
    t0 = time.time()
    fehler = 0

    def lauf(b):
        return b, subprocess.run(b, shell=True).returncode

    with ThreadPoolExecutor(max_workers=jobs) as pool:
        futures = [pool.submit(lauf, b) for b in befehle]
        for k, fut in enumerate(as_completed(futures), 1):
            b, rc = fut.result()
            fehler += rc != 0
            vergangen = time.time() - t0
            rest = vergangen / k * (gesamt - k)
            msg = (f"[{k}/{gesamt}] {b[:70]}  Rückgabe {rc}  vergangen {_fmt(vergangen)}"
                   f"  Rest etwa {_fmt(rest) if k < gesamt else '0:00 min'}")
            print(msg, flush=True)
            datei.write_text(msg + "\n", encoding="utf-8")
    print(f"FERTIG: {gesamt} Läufe in {_fmt(time.time() - t0)}, davon {fehler} mit Fehler", flush=True)
    return fehler


if __name__ == "__main__":
    # Aufruf: <Befehle, einer je Zeile> | python3 fortschritt.py -j 7
    import argparse
    p = argparse.ArgumentParser(description="Befehle von der Eingabe parallel ausführen, mit Fortschritt")
    p.add_argument("-j", "--jobs", type=int, default=4)
    a = p.parse_args()
    sys.exit(1 if laufe(sys.stdin.read().splitlines(), a.jobs) else 0)
