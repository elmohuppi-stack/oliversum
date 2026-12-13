import gen
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
cmds=[]
for l,(a1,a2) in lags.items():
  for g,(m1,m2) in groups.items():
    tag=f"belt/{g}_{l}"
    gen.build(tag,m1,m2,a1,a2,0.03,0.03,5e4,dt_d=2.5,out_yr=50.0,planets=(3,4),
              belts=[(2.2,3.0,150,0.1,10.0),(12.0,30.0,100,0.1,10.0)],snap_yr=2500,rhf=1.0,seed=7)
    cmds.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
open("batch3.cmds","w").write("\n".join(cmds)+"\n"); print(len(cmds))
