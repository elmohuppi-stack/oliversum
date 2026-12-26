"""Hält Grünhafen (R 63,71 km) sein Xenon über 500 Mio a? Eigene Rechnung, 26.12.2026, mit den heutigen Setzungen.

1D-Oberschicht (Kugel, g ∝ 1/r²) ab 10 Pa: Wärmebilanz stationär aus Leitung, Heizung durch das ferne UV
(O2-Schumann-Runge-Kontinuum, gemessene Querschnitte, mit Abschirmung), O-Rekombination, Wellen (wahlweise),
Kühlung durch CO2 15 µm und O 63/147 µm. Atomarer Sauerstoff aus Photolyse, Rekombination, Diffusion und
Entweichen. Xenon-Verlust: Jeans an der Exobase.
"""
import numpy as np
from pathlib import Path
from scipy.linalg import solve_banded

k, amu, h, c = 1.380649e-23, 1.66054e-27, 6.626e-34, 2.998e8
R, g0 = 63.71e3, 9.807
GM = g0 * R * R
YEAR = 3.156e7
T_BASE, P_BASE = 220.0, 10.0          # Tropopause/obere Luft (Setzung 220 K)
M_XE, M_CO2, M_O2, M_O = (x * amu for x in (131.29, 44.01, 32.0, 16.0))
INVENTORY = 1e6 / g0 * 4 * np.pi * R**2   # kg Xenon (10 bar)

# Leuchtkörper unter 200 nm: Planck 4500 K, R 15 700 km, a 2,41e9 m
DIL = (15.7e6 / 2.41e9) ** 2
def planck_flux(lam):                     # W/m² je m Wellenlänge am Planeten
    return np.pi * 2 * h * c**2 / lam**5 / np.expm1(h * c / (lam * k * 4500)) * DIL

# O2-Querschnitte (Yoshino 2005, 295 K), 130–175 nm, in 1-nm-Bins
_f = Path(__file__).parent.parent / 'r3/sauerstoff/o2_sr_295K_yoshino2005.xsc'
_d = []
for line in _f.read_text(errors='ignore').splitlines():
    p = line.split()
    try:
        _d.append((float(p[0]), float(p[1])))
    except (ValueError, IndexError):
        pass
_d = np.array([x for x in _d if 120 < x[0] < 180])
_edges = np.arange(130, 176, 1.0)
LAM = 0.5 * (_edges[1:] + _edges[:-1]) * 1e-9
FLUX = planck_flux(LAM) * 1e-9
SIG = np.interp(LAM * 1e9, _d[:, 0], _d[:, 1]) * 1e-4   # m²
PHOT = h * c / LAM
E_DISS = 5.12 * 1.602e-19
F_SHORT = 5.4e-5                          # W/m² unter 130 nm (Weltblatt-Funktion)

def run(uv=1.0, co2=0.003, o2=0.01, K=100.0, rf=1.0, eta=1.0, etax=0.3, kxe=2e-21, co2cool=1.0, ocool=1.0,
        wave=0.0, n_wave=1e18, dz=200.0, top=80e3, iters=6000, verbose=False,
        esc_cool=1.0, t_base=T_BASE, t_sky=200.0):
    r0 = R + 14e3                          # 10 Pa liegt etwa 14 km über dem Meer (nur für g und r)
    z = np.arange(0, top, dz); r = r0 + z; n_ = len(z); g = GM / r**2
    nb = P_BASE / (k * t_base)
    T = np.full(n_, t_base); nO = np.zeros(n_); nco2 = np.zeros(n_); no2 = np.zeros(n_)
    rm2 = (0.5 * (r[1:] + r[:-1])) ** 2; vol = dz * r**2
    B = lambda x: np.where(np.abs(x) < 1e-8, 1.0, x / np.expm1(np.where(np.abs(x) < 1e-8, 1.0, np.minimum(x, 500))))
    def minor(m, n, n_base, src, loss, dt, old):
        """Kontinuität eines Nebengases: Wirbel- und Molekulardiffusion durch das Gemisch, oben Jeans-Entweichen.
        Das Entweichen ist damit von selbst durch die Diffusion begrenzt. Liefert Dichte und Fluss oben (m⁻²s⁻¹)."""
        D = 6e20 * (T / 300) ** 0.75 * np.sqrt(M_CO2 / m) ** 0.5 / n     # b ≈ 6e20 (T/300)^.75 m⁻¹s⁻¹
        E = D + K
        v = -(D * m + K * M_XE) * g / (k * T) / E - np.gradient(np.log(T), dz)
        Em = 0.5 * (E[1:] + E[:-1]); pe = 0.5 * (v[1:] + v[:-1]) * dz
        cl = Em / dz * B(-pe); cr = Em / dz * B(pe)          # Fluss nach oben = cl·n_i − cr·n_i+1
        ab = np.zeros((3, n_)); ab[1] = vol * (1 / dt + loss)
        ab[1, :-1] += rm2 * cl; ab[1, 1:] += rm2 * cr
        ab[0, 1:] = -rm2 * cr; ab[2, :-1] = -rm2 * cl
        rhs = vol * (old / dt + src)
        lam_i = GM * m / (k * T[-1] * r[-1])
        w = np.sqrt(k * T[-1] / (2 * np.pi * m)) * (1 + lam_i) * np.exp(-lam_i)
        ab[1, -1] += r[-1] ** 2 * w
        ab[1, 0], ab[0, 1], rhs[0] = 1.0, 0.0, n_base
        out = np.maximum(solve_banded((1, 1), ab, rhs), 0)
        return out, out[-1] * w
    n = nb * np.exp(-z / 1500.0)
    for it in range(iters):
        H = k * T / (M_XE * g)
        lnn = np.r_[0, np.cumsum(-dz * 0.5 * (1 / H[1:] + 1 / H[:-1]))] - np.log(T / t_base)
        nxe = nb * (1 - o2 - co2) * np.exp(np.maximum(lnn, -80))
        if it == 0:
            nco2 = co2 * nxe; no2 = o2 * nxe
        n = nxe + nco2 + no2 + nO
        dt = min(1e2 * 1.02**it, 1e9)
        k3 = 4.7e-45 * (300 / T) ** 2 * rf               # m⁶/s
        # ferne UV: Abschirmung durch O2 darüber
        col = np.cumsum(no2[::-1])[::-1] * dz
        att = np.exp(-SIG[:, None] * col / 0.5)
        rate = (uv * FLUX / 4 / PHOT * SIG)[:, None] * att / 0.5     # je O2, 1/s (global gemittelt)
        J = rate.sum(0)
        q_uv = eta * (rate * (PHOT - E_DISS)[:, None]).sum(0) * no2
        col_xe = np.cumsum(n[::-1])[::-1] * dz
        q_x = etax * uv * F_SHORT / 4 * 2e-21 * n * np.exp(-2e-21 * col_xe / 0.5) / 0.5
        # CO2, O2, O
        x_co2, f_co2 = minor(M_CO2, n, co2 * nb, 0 * T, 0 * T, dt, nco2)
        x_o2, f_o2 = minor(M_O2, n, o2 * nb, k3 * n * nO**2, J, dt, no2)
        base_o = min(np.sqrt(J[0] * no2[0] / (k3[0] * n[0])), 2 * o2 * nb)
        nO_new, f_o = minor(M_O, n, base_o, 2 * J * no2 + 2 * k3 * n * nO**2, 4 * k3 * n * nO, dt, nO)
        nco2 = 0.7 * nco2 + 0.3 * x_co2; no2 = 0.7 * no2 + 0.3 * x_o2; nO = 0.7 * nO + 0.3 * nO_new
        q_rec = k3 * nO**2 * n * E_DISS
        # Wellen: Fluss `wave` (W/m²) in einer Skalenhöhe um die Dichte n_wave
        q_w = np.zeros(n_)
        if wave > 0:
            j = int(np.argmin(np.abs(np.log(n / n_wave))))
            prof = np.exp(-0.5 * ((r - r[j]) / H[j]) ** 2)
            q_w = wave * prof / (prof.sum() * dz)
        Q = q_uv + q_x + q_rec + q_w
        ie = int(np.argmax(n * (k * T / (M_XE * g)) * 5.2e-19 < 1.0)) or n_ - 1
        p_esc = sum(f * (r[-1] / r[ie]) ** 2 * (GM * m / r[ie] + 2 * k * T[ie])
                    for f, m in ((f_co2, M_CO2), (f_o2, M_O2), (f_o, M_O)))
        j0 = max(ie - 20, 1)
        cool_esc = np.zeros(n_); cool_esc[j0:ie + 1] = esc_cool * min(p_esc, 0.8 * float((Q * dz).sum())) / ((ie + 1 - j0) * dz)
        # Kühlung
        th = 960.0; hnu = k * th; A = 1.35
        C = 3e-18 * nO + kxe * n + 5e-21 * nco2 + 5e-21 * no2
        Nc = np.cumsum(nco2[::-1])[::-1] * dz
        pref = co2cool * nco2 * hnu * 2 * A * C / (C + A) / (1 + Nc / 1e21)
        L = pref * (np.exp(-th / T) - np.exp(-th / t_sky))
        dL = pref * np.exp(-th / T) * th / T**2
        NO = np.cumsum(nO[::-1])[::-1] * dz
        Z = 5 + 3 * np.exp(-227.7 / T) + np.exp(-325.9 / T)
        e1, e2 = h * c / 63.18e-6, h * c / 145.5e-6
        pO = ocool * nO / (1 + NO / 3e21) / Z
        LO = pO * (3 * 8.91e-5 * e1 * np.exp(-227.7 / T) + 1.75e-5 * e2 * np.exp(-325.9 / T))
        dLO = pO * (3 * 8.91e-5 * e1 * np.exp(-227.7 / T) * 227.7 / T**2
                    + 1.75e-5 * e2 * np.exp(-325.9 / T) * 325.9 / T**2)
        L = L + LO; dL = dL + dLO
        kk = 5.5e-3 * (T / 300) ** 0.85
        G = 0.5 * (kk[1:] + kk[:-1]) * rm2 / dz
        Dg = np.r_[G, 0] + np.r_[0, G]
        cap = vol * 2.5 * n * k / (min(1.0 * 1.02**it, 1e12))
        ab = np.zeros((3, n_)); ab[1] = cap + Dg + vol * dL
        ab[0, 1:] = -G; ab[2, :-1] = -G
        rhs = cap * T + vol * (Q - L - cool_esc + dL * T)
        ab[1, 0], ab[0, 1], rhs[0] = 1.0, 0.0, t_base
        Tn = np.clip(solve_banded((1, 1), ab, rhs), 60, 3000)
        change = np.max(np.abs(Tn - T) / T)
        T = 0.7 * T + 0.3 * Tn
        if it > 900 and change < 1e-6 and np.max(np.abs(nO_new - nO) / (nO + 1e-6 * n)) < 1e-4:
            break
    # Exobase: Säule darüber · Stoßquerschnitt = 1; Xenon entweicht nach Jeans von dort
    lam = GM * M_XE / (k * T[ie] * r[ie])
    flux = nxe[ie] * np.sqrt(2 * k * T[ie] / M_XE) / (2 * np.sqrt(np.pi)) * (1 + lam) * np.exp(-lam)
    lost = flux * 4 * np.pi * r[ie] ** 2 * M_XE * 5e8 * YEAR / INVENTORY
    column = lambda q: float((q * r**2).sum() * dz / r0**2)
    return dict(Texo=float(T[ie]), Tmax=float(T.max()), zexo=float((r[ie] - R) / 1e3), lam=float(lam),
                lost=float(lost), converged=bool(it < iters - 1), its=it, change=float(change),
                Q_uv=column(q_uv), Q_rec=column(q_rec), Q_w=column(q_w), Q_esc=float(p_esc),
                esc=dict(O2=float(f_o2 * 4 * np.pi * r[-1]**2 * M_O2), O=float(f_o * 4 * np.pi * r[-1]**2 * M_O),
                         CO2=float(f_co2 * 4 * np.pi * r[-1]**2 * M_CO2)),
                top={k_: float(v[ie] / n[ie]) for k_, v in (('Xe', nxe), ('CO2', nco2), ('O2', no2), ('O', nO))},
                xO={f'{d:.0e}': float((nO / n)[np.argmin(np.abs(np.log(n / d)))]) for d in (1e19, 1e17, 1e15)})

def show(label, d):
    print(f"{label:34s} Texo {d['Texo']:6.0f} K  Tmax {d['Tmax']:6.0f}  λ {d['lam']:6.1f}  "
          f"Verlust/500 Mio a {d['lost']:.1e}  UV {d['Q_uv']:.1e} Entw {d['Q_esc']:.1e}  kg/s "
          + " ".join(f"{k_}:{v:.2g}" for k_, v in d["esc"].items()) + "  "
          f"oben " + " ".join(f"{k_}:{v:.2f}" for k_, v in d["top"].items()) + "  "
          f"{'ok' if d['converged'] else f'NICHT konvergiert {d[chr(99)+chr(104)+chr(97)+chr(110)+chr(103)+chr(101)]:.0e}'}", flush=True)

if __name__ == '__main__':
    print(f"Kritisch: λ für 10 % Verlust liegt je nach Exobase bei ~16–18; Inventar {INVENTORY:.2e} kg")
    show('Grundfall', run())
    for uv in (3, 10, 30, 100):
        show(f'UV × {uv}', run(uv=uv))
    for co2 in (0.001, 0.01, 0.0):
        show(f'CO2 {co2:.1%}', run(co2=co2))
    for K in (1.0, 1000.0):
        show(f'Wirbeldiffusion K={K:g}', run(K=K))
    for rf in (0.1, 10.0):
        show(f'O-Rekombination × {rf:g}', run(rf=rf))
    show('CO2-Kühlung /10', run(co2cool=0.1))
    show('CO2-Stoß mit Xe /10', run(kxe=2e-22))
    show('ohne O-Kühlung', run(ocool=0.0))
    show('schlecht: CO2 0,1 %, Kühlung /10', run(co2=0.001, co2cool=0.1, kxe=2e-22, ocool=0.3))
    show('schlecht und UV × 3', run(uv=3, co2=0.001, co2cool=0.1, kxe=2e-22, ocool=0.3))
    show('halbes Gitter dz=100', run(dz=100.0))
    print('\nGegenproben: was trägt das Ergebnis?')
    show('ohne Entweich-Kühlung', run(esc_cool=0.0))
    for uv in (3, 10):
        show(f'ohne Entweich-Kühlung, UV × {uv}', run(uv=uv, esc_cool=0.0))
    for tb in (250.0, 280.0):
        show(f'unten und Strahlung {tb:.0f} K, ohne Entw.', run(t_base=tb, t_sky=tb, esc_cool=0.0))
    show('O2 0,1 %', run(o2=0.001))
    show('O2 0,1 %, ohne Entw.-Kühlung', run(o2=0.001, esc_cool=0.0))
    print('\nWellen (Setzung W): größter Wellenfluss, bei dem der 10-%-Verlust nicht erreicht wird')
    for label, kw in (('Grundfall', {}), ('CO2 0,3 %, K 1000', dict(K=1000.0)), ('ohne Entw.-Kühlung', dict(esc_cool=0.0))):
        for nw in (1e16, 1e18, 1e20):
            if run(iters=2500, **kw)['lost'] >= 0.1:
                print(f'  {label}: schon ohne Wellen über 10 %'); break
            lo, hi = 1e-7, 1.0
            for _ in range(11):
                mid = np.sqrt(lo * hi)
                if run(wave=mid, n_wave=nw, iters=2500, **kw)['lost'] < 0.1:
                    lo = mid
                else:
                    hi = mid
            print(f"  Dichte {nw:.0e}: {lo:.1e} W/m²  ({label})", flush=True)
