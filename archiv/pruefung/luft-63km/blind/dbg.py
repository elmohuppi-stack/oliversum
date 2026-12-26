from modell import *
o=run(uv=20,nsteps=1600,trace=80,dtmax=1e7,verbose=True); print(fmt(o))
o=run(uv=1,nsteps=4000); print(fmt(o))
