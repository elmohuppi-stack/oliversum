#!/usr/bin/env python3
"""Obergrenze der Kaeltefallen-Senke: Xe-Masse oberhalb der Gefrierhoehe z_s (T = 161,4 K) als Anteil
der Gesamtmasse. Hydrostatik: Masse oberhalb z proportional zu p(z)/p(0) = f(z)."""
import math

g = 9.81
R = 8.314462618
M = 0.1313
Rs = R / M
T_tp = 161.4

def n_exp(G):
    return g / (Rs * G)

def f_rel(z, Ts, G):
    return (1 - G * z / Ts) ** n_exp(G)

for name, G in [("trocken 62 K/km", 0.062), ("feucht 35 K/km", 0.035), ("feucht 40 K/km", 0.040)]:
    for Ts in (305.0, 312.5, 320.0):
        zs = (Ts - T_tp) / G
        frac = f_rel(zs, Ts, G)
        print(f"{name:16s} Ts={Ts:5.1f}: z_s = {zs:7.0f} m, Xe oberhalb z_s = {frac*100:5.1f} % der Gesamtmasse")
