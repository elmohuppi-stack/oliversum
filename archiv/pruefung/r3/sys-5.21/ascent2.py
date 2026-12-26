import math
mu=9.81*63.5e3**2; R=63.5e3; H=1860.; rho0=58.
def sim(m0,TW,d,h0,hend,ex,Cd=0.3,isp=300,target=20e3):
    A=math.pi*d*d/4; m=m0; T=TW*m0*9.81; mdot=T/(isp*9.81)
    x,y=0.,R+h0; vx,vy=0.,0.; dt=0.02; t=0; drag=0; burned=0
    while m>0.01*m0 and t<3000:
        r=math.hypot(x,y); h=r-R; v=math.hypot(vx,vy)
        ux,uy=x/r,y/r; tx,ty=uy,-ux
        th=math.radians(90*min(1,max(0,(h-h0)/hend))**ex)
        dirx=ux*math.cos(th)+tx*math.sin(th); diry=uy*math.cos(th)+ty*math.sin(th)
        rho=rho0*math.exp(-h/H); g=mu/r**2; D=0.5*rho*v*v*Cd*A
        dx,dy=(vx/v,vy/v) if v>0 else (0,0)
        vx+=(T/m*dirx-D/m*dx-g*ux)*dt; vy+=(T/m*diry-D/m*dy-g*uy)*dt
        x+=vx*dt; y+=vy*dt; m-=mdot*dt; t+=dt; drag+=D/m*dt; burned+=T/m*dt
        r=math.hypot(x,y)
        if r<R+h0-1 and t>2: return None
        E=0.5*(vx*vx+vy*vy)-mu/r; hh=abs(x*vy-y*vx)
        if E>=0: return None
        a=-mu/(2*E); e=math.sqrt(max(0,1+2*E*hh*hh/mu**2)); ra=a*(1+e)
        if ra>=R+target:
            # Ausrollen ohne Luftwiderstand (über ~10 km vernachlässigbar), dann Kreis
            va=hh/ra; vc=math.sqrt(mu/ra)
            if a*(1-e)<R: pass
            return burned+(vc-va),drag, h
    return None
def best(m0,d,h0):
    b=None
    for TW in (1.2,1.5,2,3,5,8):
      for hend in (2e3,4e3,6e3,10e3,15e3,25e3):
        for ex in (0.3,0.5,0.8,1.2):
          r=sim(m0,TW,d,h0,hend,ex)
          if r and (b is None or r[0]<b[0]): b=(r[0],r[1],TW,hend,ex)
    return b
if __name__=="__main__":
  for h0 in (0,2e3,4e3,8e3,12e3):
    for d,m0 in ((0.5,300),(1.0,2000),(1.6,10000),(3,60000)):
      b=best(m0,d,h0); rho=58*math.exp(-h0/1860)
      print(f"Start {h0/1e3:3.0f} km (Luft {rho:5.1f} kg/m³), Ø {d} m, {m0:6d} kg:", f"{b[0]/1e3:.2f} km/s, Widerstand {b[1]/1e3:.2f}, T/W {b[2]}" if b else "keine Bahn")
  print("ohne Luft: Bahn in 20 km Höhe ~", )
