"""Saekulare Theorie (Laplace-Lagrange, linear) fuer das System Gluthstein 0.4, heisse Schwester 0.7, Gruenhafen 1, kalte Schwester 1.9, Riese 1, Riese 2.
Frage (5.25): Wie gross wird die Exzentrizitaet Gruenhafens und wie schnell ist der Wechsel, fuer verschiedene Riesenmassen und Lagen?
Einheiten: a0 = 1, GM = 1, Zeit in Jahren: Gruenhafen P0 = 25.03 d. Eigene Rechnung, Stufe C. Keine Resonanzen mittlerer Bewegung, keine Allgemeine Relativitaet, kein Gezeitenpraezess."""
import numpy as np
from scipy.integrate import quad
P0_YR = 25.03/365.25
def b(s, j, alpha):
    f = lambda x: np.cos(j*x)/(1-2*alpha*np.cos(x)+alpha**2)**s
    return quad(f, 0, 2*np.pi, limit=200)[0]/np.pi
def LL(a, m):
    N = len(a); n = 2*np.pi/(np.array(a)**1.5*P0_YR)   # rad/yr
    A = np.zeros((N, N)); 
    for j in range(N):
        for k in range(N):
            if j == k: continue
            al = min(a[j], a[k])/max(a[j], a[k]); alb = al if a[j] < a[k] else 1.0
            A[j, j] += n[j]/4*m[k]*al*alb*b(1.5, 1, al)
            A[j, k] = -n[j]/4*m[k]*al*alb*b(1.5, 2, al)
    return A, n
def run(a, m, e0, names, tmax_yr=1e9, label=""):
    A, n = LL(a, m); g, V = np.linalg.eig(A); order = np.argsort(g); g = g[order]; V = V[:, order]
    # e_j cos(varpi) + i e_j sin(varpi) = z_j; z' = i A z -> z(t) = V exp(i g t) V^-1 z0
    z0 = np.array(e0, dtype=complex); c = np.linalg.solve(V, z0)
    t = np.linspace(0, tmax_yr, 400001)
    z = (V*c) @ np.exp(1j*np.outer(g, t))
    e = np.abs(z)
    j = names.index("Gruenhafen")
    per = 2*np.pi/np.abs(g[np.abs(g) > 1e-12])
    amp = np.abs(V[j, :]*c)
    # eingeschlossen: Obergrenze = Summe der Amplituden
    return dict(emax=e[j].max(), emean=e[j].mean(), upper=amp.sum(), periods=np.sort(per), emax_all=e.max(axis=1), g=g, amp=amp)
names = ["Gluthstein", "heisse Schw.", "Gruenhafen", "kalte Schw.", "Riese1", "Riese2"]
msm = 3.35e-7
out = []
for mu in (3e-5, 1e-4, 3e-4, 1e-3):
    for a1, a2 in ((4.0, 8.0), (4.25, 7.5), (4.5, 8.0), (4.5, 7.5), (4.0, 7.0), (5.0, 9.0)):
        a = [0.4, 0.7, 1.0, 1.9, a1, a2]; m = [0.03*msm, msm, msm, msm, mu, mu]
        for eg in (0.02, 0.05):
            r = run(a, m, [0, 0, 0, 0, eg, eg], names)
            out.append((mu, a1, a2, eg, r))
            per = r['periods']
            print(f"mu={mu:.0e} Riesen {a1}/{a2} e_Riesen0={eg}: e(Gruenhafen) max {r['emax']:.4f} (Obergrenze {r['upper']:.4f}) mittel {r['emean']:.4f}; e(kalte Schw.) max {r['emax_all'][3]:.3f}, e(heisse) max {r['emax_all'][1]:.3f}; Perioden der Saekularmoden (a): {', '.join('%.0f'%p for p in per[:6])}")
