import numpy as np
from math import *
G=6.674e-8; k=6350/2600; F=100**(1/3)
Rs=10000*k; GMs=564*Rs**2
pl=[(1100,7,18000),(2600,9.81,42000),(2000,6,88000),(1700,4,148000),(3024,5,300000)]
a=[x[2]*F*k for x in pl]+[5.99e6]; gm=[x[1]*(x[0]*k)**2 for x in pl]+[5.62*(4860*k)**2]
a=np.array(a); m=np.array(gm)/GMs
def b(s,j,al):
    th=np.linspace(0,2*pi,20001)[:-1]; return np.mean(np.cos(j*th)/(1-2*al*np.cos(th)+al*al)**s)*2
N=len(a); n=np.sqrt(GMs/a**3)
A=np.zeros((N,N)); B=np.zeros((N,N))
for j in range(N):
    for kk in range(N):
        if j==kk: continue
        al=min(a[j],a[kk])/max(a[j],a[kk]); ab=al if a[kk]>a[j] else 1  # alpha_bar
        fac=n[j]/4*m[kk]*al*ab
        A[j,j]+=fac*b(1.5,1,al); A[j,kk]=-fac*b(1.5,2,al)
        B[j,j]-=fac*b(1.5,1,al); B[j,kk]=fac*b(1.5,1,al)
ge=np.linalg.eigvals(A); gi=np.linalg.eigvals(B)
Y=2*pi/n[1]
print('e-mode periods (GH years)', sorted(np.abs(2*pi/ge.real)/Y))
print('e-mode periods (earth days)', sorted(np.abs(2*pi/ge.real)/86400))
print('i-mode periods (earth days)', sorted([abs(2*pi/x)/86400 for x in gi.real if abs(x)>1e-15]))
