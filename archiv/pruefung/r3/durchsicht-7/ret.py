import math
G=6.674e-9; Ms=1.77e25; a0=2.41e9; mu=G*Ms
def vinf(a1,a2):
    at=(a1+a2)/2; v1=math.sqrt(mu/a1); v2=math.sqrt(mu/a2)
    return abs(v1*(math.sqrt(2*a2/(a1+a2))-1)), abs(v2*(1-math.sqrt(2*a1/(a1+a2))))
vG=1116
for name,x in (("Glut",0.4),("hot",0.7),("cold",1.9),("belt",2.6),("R1",4.4)):
    d,arr=vinf(a0,x*a0)
    # return: depart target with v_inf=arr, arrive Gruenhafen with v_inf=d -> entry speed
    entry=math.sqrt(d**2+vG**2)
    print(name,"vinf at Gruen %.2f km/s, entry on return %.2f km/s, vinf at target %.2f"%(d/1e3,entry/1e3,arr/1e3))
