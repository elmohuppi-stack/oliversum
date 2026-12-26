import gen, math
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
cmds=[]
for g,l in [("d2","L1"),("a","L2"),("e","L1"),("d1","L1")]:
    m1,m2=groups[g]; a1,a2=lags[l]; tag=f"belt/{g}_{l}"
    gen.build(tag,m1,m2,a1,a2,0.03,0.03,5e4,dt_d=2.5,out_yr=50.0,planets=(3,4),belts=[(2.2,3.0,150,0.1,10.0),(12.0,30.0,100,0.1,10.0)],snap_yr=2500,rhf=1.0,seed=7)
    cmds.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
for g,l in [("a","L1"),("d2","L1"),("b1","L1"),("a","L2")]:
    m1,m2=groups[g]; a1,a2=lags[l]; tag=f"belt/long_{g}_{l}"
    gen.build(tag,m1,m2,a1,a2,0.03,0.03,2e5,dt_d=3.0,out_yr=500.0,planets=(3,4),belts=[(2.1,3.0,100,0.1,10.0)],snap_yr=0,rhf=1.0,seed=11)
    cmds.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
open("batch5.cmds","w").write("\n".join(cmds)+"\n")
