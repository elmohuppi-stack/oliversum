import gen, math
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
best={"a":(5.0,10.0),"b1":(5.5,8.75),"b2":(5.2,9.0),"c":(5.4,10.0),"d1":(5.3,10.0),"d2":(5.5,9.5),"e":(5.4,8.0)}
cmds=[]
for g,(a1,a2) in best.items():
    m1,m2=groups[g]
    for dphi,nm in ([(math.pi,"pi")]+([(0.0,"0")] if g in ("a","d2","e") else [])):
        tag=f"exp/F_{g}_best_e0.03_{nm}"
        gen.build(tag,m1,m2,a1,a2,0.03,0.03,1e5,dt_d=0.5,out_yr=20.0,dphi=dphi,seed=3)
        cmds.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
open("batch6.cmds","w").write("\n".join(cmds)+"\n"); print(len(cmds))
