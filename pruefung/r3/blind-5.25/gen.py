import numpy as np, math, sys
G=6.674e-9; M0=1.77e25; a0=2.41e9; D=86400.0; YR=365.25*D
Mp3=5.93e18
def build(tag,mu1,mu2,a1,a2,eg1,eg2,T_yr,dt_d=0.4,out_yr=10.0,planets=(1,2,3,4),ntest=0,seed=1,dphi=0.0,
          ig=(0.3,0.9),snap_yr=0,rhf=1.0,belts=None,dM3=0.0,p3shift=0.0):
    rng=np.random.default_rng(seed)
    pl={1:(0.4,0.03*Mp3),2:(0.7,Mp3),3:(1.0,Mp3),4:(1.9,Mp3)}
    rows=[]
    for k in planets:
        a,m=pl[k]
        e=0.002; inc=math.radians(rng.uniform(0.2,1.0)); Om=rng.uniform(0,2*np.pi); vp=rng.uniform(0,2*np.pi)
        M=rng.uniform(0,2*np.pi)
        w=vp-Om
        q=[m,a*a0,e,inc,Om,w,M]
        rows.append(q)
    # giants
    for (mu,a,e,inc,vp,Om) in [(mu1,a1,eg1,math.radians(ig[0]),0.0,rng.uniform(0,2*np.pi)),
                                (mu2,a2,eg2,math.radians(ig[1]),dphi,rng.uniform(0,2*np.pi))]:
        M=rng.uniform(0,2*np.pi)
        rows.append([mu*M0,a*a0,e,inc,Om,vp-Om,M])
    tests=[]
    if belts:
        for (lo,hi,n,emax,imax) in belts:
            for _ in range(n):
                a=rng.uniform(lo,hi); e=rng.uniform(0,emax); inc=math.radians(rng.uniform(0,imax))
                tests.append([a*a0,e,inc,rng.uniform(0,2*np.pi),rng.uniform(0,2*np.pi),rng.uniform(0,2*np.pi)])
    if dM3 and 3 in planets:
        idx=list(planets).index(3); rows[idx][0]  # unchanged mass
        rows[idx][1]+=p3shift  # shift semimajor axis [m] (twin perturbation)
    lines=[f"{G} {M0} {dt_d*D} {T_yr*YR} {out_yr*YR} {len(rows)} {len(tests)} {snap_yr*YR} {rhf}"]
    for r in rows: lines.append(" ".join(f"{x:.16g}" for x in r))
    for r in tests: lines.append(" ".join(f"{x:.16g}" for x in r))
    open(f"{tag}.in","w").write("\n".join(lines)+"\n")
    return len(rows)
if __name__=="__main__":
    pass
