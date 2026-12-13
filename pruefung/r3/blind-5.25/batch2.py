import gen
groups={"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
cmds=[]
for eg in (0.05,0.01,0.03):
  for g,(m1,m2) in groups.items():
    for l,(a1,a2) in lags.items():
            tag=f"runs/{g}_{l}_e{eg}"
            gen.build(tag,m1,m2,a1,a2,eg,eg,1e5,dt_d=0.5,out_yr=20.0)
            cmds.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
open("batch2.cmds","w").write("\n".join(cmds)+"\n")
print(len(cmds))
