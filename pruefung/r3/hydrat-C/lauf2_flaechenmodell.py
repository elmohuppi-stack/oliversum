#!/usr/bin/env python3
"""Sensitivitaet: Gletscher mit ebener Oberseite z_top = z0 + H. Auf Land der Hoehe h (z0 <= h < z_top)
liegt Hydrat der Dicke (z_top - h). Xe-Bilanz: Druckverlust = g rho w * integral (z_top-h) * (0,5/hs) exp(-h/hs) dh.
Gleichgewicht: ps'(z_top) = peq(T(z_top)) / f(z_top) (wie im Hauptmodell). Schnittpunkt wird gesucht."""
import math, importlib.util, io, contextlib, os

here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("r", os.path.join(here, "rechnung.py"))
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    r = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(r)

def removal_MPa(z0, zt, hs, rho):
    # Integral analytisch: int_{z0}^{zt} (zt-h) (0,5/hs) e^{-h/hs} dh
    # = 0,5 [ (zt-z0) e^{-z0/hs} - hs (e^{-z0/hs} - e^{-zt/hs}) ] ... wir rechnen numerisch (robust)
    N = 2000
    s = 0.0
    dh = (zt - z0) / N
    for i in range(N):
        h = z0 + (i + 0.5) * dh
        s += (zt - h) * (0.5 / hs) * math.exp(-h / hs) * dh
    return r.g * rho * r.w_Xe * s / 1e6

def phi(zt, z0, Ts, G, hs, rho):
    psr = r.peq(Ts - G * zt) / r.f_rel(zt, Ts, G)
    return (r.p0 - psr) - removal_MPa(z0, zt, hs, rho)

def root(z0, Ts, G, hs, rho):
    zmax = (Ts - r.T_tp_Xe) / G - 1.0
    prev = z0 + 1e-3
    fprev = phi(prev, z0, Ts, G, hs, rho)
    for i in range(1, 400):
        z = z0 + (zmax - z0) * i / 400
        v = phi(z, z0, Ts, G, hs, rho)
        if fprev > 0 and v <= 0:
            lo, hi = prev, z
            for _ in range(60):
                m = 0.5 * (lo + hi)
                if phi(m, z0, Ts, G, hs, rho) > 0:
                    lo = m
                else:
                    hi = m
            zt = 0.5 * (lo + hi)
            psr = r.peq(Ts - G * zt) / r.f_rel(zt, Ts, G)
            return zt, psr
        prev, fprev = z, v
    return None

print("Flaechenmodell (ebene Oberseite), Ts=312,5 K, rho=1806 kg/m^3")
for name, G in [("trocken 62 K/km", 0.062), ("feucht 35 K/km", 0.035), ("feucht 40 K/km", 0.040)]:
    Ts = 312.5
    z0 = r.z_star(Ts, G)
    print(f"== {name}, z0={z0:.1f} m")
    for hs in (150, 300, 600, 900):
        res = root(z0, Ts, G, hs, r.rho_mid)
        if res is None:
            print(f"  hs={hs:4d} m: keine Gleichgewichtsoberseite oberhalb 161,4 K")
        else:
            zt, psr = res
            print(f"  hs={hs:4d} m: Oberseite z_top={zt:7.1f} m, H_mittel~z_top-z0={zt-z0:7.1f} m, "
                  f"ps'={psr*10:.4f} bar, Verlust={(1-psr)*100:6.2f} %")
