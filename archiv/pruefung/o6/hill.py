import math as m
G=6.674e-8; k=6350/2600; S=100**(1/3)
Ms=564*(10000*k)**2/G
P={'glut':(1100,7,18000*S*k),'home':(2600,9.81,42000*S*k),'duene':(2000,6,88000*S*k),'frost':(1700,4,148000*S*k),'ring':(3024,5,300000*S*k),'wasser':(4860,5.62,5990e3)}
L=[]
for n,(r,g,a) in P.items():
  M=g*(r*k)**2/G; L.append((a,n,M)); print(n,"M %.3g"%M,"m/M %.2e"%(M/Ms))
L.sort()
for (a1,n1,m1),(a2,n2,m2) in zip(L,L[1:]):
  RH=((m1+m2)/(3*Ms))**(1/3)*(a1+a2)/2
  print(n1,n2,"Delta/RH %.2f"%((a2-a1)/RH),"Pratio %.2f"%((a2/a1)**1.5))
