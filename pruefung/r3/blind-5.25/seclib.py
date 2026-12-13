import numpy as np, math
from scipy.integrate import quad
G=6.674e-9; M0=1.77e25; a0=2.41e9; Mp3=5.93e18
def lap(s,j,al):
    f=lambda psi: math.cos(j*psi)/(1-2*al*math.cos(psi)+al*al)**s
    return 2/math.pi*quad(f,0,math.pi,epsabs=1e-13,epsrel=1e-13,limit=200)[0]
def matrices(a,m):  # a in a0, m in M0 units (ratio)
    N=len(a); n=2*np.pi/ (25.03*(np.array(a))**1.5)  # rad/day (relative units; only ratios of times matter)
    A=np.zeros((N,N));B=np.zeros((N,N))
    for j in range(N):
        for k in range(N):
            if j==k: continue
            if a[k]>a[j]: al=a[j]/a[k]; alb=al
            else: al=a[k]/a[j]; alb=1.0
            b1=lap(1.5,1,al); b2=lap(1.5,2,al)
            c=0.25*n[j]*m[k]/(1+m[j])*al*alb
            A[j,j]+=c*b1; A[j,k]=-c*b2
            B[j,j]-=c*b1; B[j,k]=c*b1
    return A,B,n
def modes(a,m):
    A,B,n=matrices(a,m)
    gA,VA=np.linalg.eig(A); gB,VB=np.linalg.eig(B)
    return A,B,gA,VA,gB,VB
def evolve(a,m,e0,vp0,inc0,Om0,t_days):
    """z=e*exp(i varpi): dz/dt= i A z ; w=sin(i/2) exp(i Om): dw/dt = i B w. returns e(t), inc(t) [N x T] and w(t)"""
    A,B,n=matrices(a,m)
    z0=np.array(e0)*np.exp(1j*np.array(vp0)); w0=np.sin(np.array(inc0)/2)*np.exp(1j*np.array(Om0))
    gA,VA=np.linalg.eig(A); gB,VB=np.linalg.eig(B)
    cA=np.linalg.solve(VA,z0); cB=np.linalg.solve(VB,w0)
    ph=np.exp(1j*np.outer(gA,t_days)); z=VA@(cA[:,None]*ph)
    ph=np.exp(1j*np.outer(gB,t_days)); w=VB@(cB[:,None]*ph)
    return np.abs(z),2*np.degrees(np.arcsin(np.minimum(np.abs(w),1))),z,w,gA,gB
