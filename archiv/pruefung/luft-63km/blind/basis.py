from modell import *
print("Photonen",["%.2e"%f for f in FL])
o=run(verbose=True,nsteps=4000); print(fmt(o))
