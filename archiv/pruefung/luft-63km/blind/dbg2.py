from modell import *
for u in [1,10,20,30]:
    o=run(uv=u,nsteps=2500,trace=0,dtmax=3e8); print(u,fmt(o),flush=True)
o=run(uv=20,nsteps=2500,trace=250,verbose=True); print(fmt(o))
