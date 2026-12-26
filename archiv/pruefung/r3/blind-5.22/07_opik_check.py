import numpy as np
a0=2.41e9;GM=1.18e17;vc=np.sqrt(GM/a0);Om=vc/a0;yr=3.156e7
a,e,i=1.6,0.5,0.1; d=0.01
Ux=np.sqrt(2-1/a-a*(1-e**2));U=np.sqrt(3-1/a-2*np.sqrt(a*(1-e**2))*np.cos(i))
Prev=d**2*U/(np.pi*Ux*np.sin(i)); T=2*np.pi*a**1.5/Om/yr
print("Opik: passes within 0.01 a0 per body per yr",Prev/T,"-> expected in 3000 yr x1600 bodies:",Prev/T*3000*1600)
