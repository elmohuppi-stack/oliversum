import math as m
R=6350; a=28086.5; GM=9.81*R*R
wm=-m.sqrt(GM/a**3); wy=2*m.pi/(59.3148*60); Om=-2*m.pi/1800
def psi(t):
  al=wy*t; th=wm*t
  sx,sy=m.cos(al),m.sin(al); Mx,My=a*m.cos(th),a*m.sin(th)
  # P=M - l s ; |P|^2=R^2
  b=-(Mx*sx+My*sy); c=a*a-R*R
  l=-b-m.sqrt(b*b-c)
  Px,Py=Mx-l*sx,My-l*sy
  return m.atan2(Py,Px)
dt=0.01
dpsi=(psi(dt)-psi(-dt))/(2*dt)
v=R*(dpsi-Om); print("shadow inertial speed",R*dpsi,"rel ground",v,"umbra dia",2*(1343.27-(a-R)*24423/476120))
print("totality s",2*(1343.27-(a-R)*24423/476120)/abs(v))
print("moon v",m.sqrt(GM/a))
