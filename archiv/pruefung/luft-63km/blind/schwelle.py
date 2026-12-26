from modell import *
for u in [10,13,16,20]:
    o=run(uv=u,nsteps=4000,verbose=(u in(16,20))); print("uv",u,fmt(o),flush=True)
