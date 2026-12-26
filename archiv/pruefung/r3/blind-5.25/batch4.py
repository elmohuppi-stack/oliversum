import gen, math
groups={"a":(1e-3,3e-4),"b1":(1e-3,1e-3),"b2":(3e-3,3e-3),"c":(3e-4,1e-3),"d1":(1e-3,1e-4),"d2":(3e-3,1e-4),"e":(1e-4,1e-4)}
lags={"L1":(4.5,8.0),"L2":(5.2,9.0)}
cA=[];cB=[];cC=[]
# (A) anti-aligned giant e-vectors, all planets, 1e5 yr
for g,l in [("a","L1"),("a","L2"),("d2","L1"),("d1","L1"),("b1","L1"),("b1","L2"),("b2","L2"),("c","L1")]:
    m1,m2=groups[g]; a1,a2=lags[l]
    tag=f"exp/A_{g}_{l}_e0.05_pi"
    gen.build(tag,m1,m2,a1,a2,0.05,0.05,1e5,dt_d=0.5,out_yr=20.0,dphi=math.pi)
    cA.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
# (B) twin runs 1e6 yr
for g,l,dphi in [("a","L1",math.pi),("a","L2",0.0),("d2","L1",math.pi),("b2","L1",0.0)]:
    m1,m2=groups[g]; a1,a2=lags[l]
    for tw in (0,1):
        tag=f"exp/B_{g}_{l}_tw{tw}"
        gen.build(tag,m1,m2,a1,a2,0.03,0.03,1e6,dt_d=0.8,out_yr=100.0,planets=(2,3,4),dphi=dphi,dM3=1,p3shift=(1.0 if tw else 0.0))
        cB.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
# (C) long runs
for g,l,dphi in [("a","L1",math.pi),("d2","L1",math.pi)]:
    m1,m2=groups[g]; a1,a2=lags[l]
    tag=f"exp/C_{g}_{l}_long"
    gen.build(tag,m1,m2,a1,a2,0.03,0.03,4e6,dt_d=1.2,out_yr=200.0,planets=(3,4),dphi=dphi)
    cC.append(f"./nbody {tag}.in {tag} 2> {tag}.err")
open("batch4.cmds","w").write("\n".join(cC+cB+cA)+"\n"); print(len(cA),len(cB),len(cC))
