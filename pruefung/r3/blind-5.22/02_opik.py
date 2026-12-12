import numpy as np
rng=np.random.default_rng(1)
G=6.674e-9; M=1.77e25; GM=G*M; a0=2.41e9; Rg=63.5e3; vesc=1116.; vc=np.sqrt(GM/a0); Om=vc/a0
yr=3.156e7
def elements_from_state(a_s,vinf_vec_over_vc):
    # source on circular orbit radius a_s (units a0), velocity relative = vinf (units vc): returns a,e,i of body (in units a0)
    vcs=1/np.sqrt(a_s)
    # frame: x radial, y prograde, z normal
    v=np.array([vinf_vec_over_vc[:,0],vcs+vinf_vec_over_vc[:,1],vinf_vec_over_vc[:,2]]).T
    r=a_s; v2=(v**2).sum(1)
    a=1/(2/r-v2); h=np.sqrt(((np.array([0,0,r])*0)**2).sum()) if False else None
    # h = r x v ; r=(r,0,0)
    hv=np.array([np.zeros(len(v)),-r*v[:,2],r*v[:,1]]).T
    h2=(hv**2).sum(1); e=np.sqrt(np.maximum(1-h2/a,0)); i=np.arccos(hv[:,2]/np.sqrt(h2))
    return a,e,i
def opik(a,e,i):
    """a,e,i in units of a_p=a0 (planet circular, coplanar). returns mask crossing, U (units vc), P per yr, v_imp m/s"""
    q=a*(1-e); Q=a*(1+e)
    cross=(q<1)&(Q>1)&(a>0)
    c=np.where(cross,np.sqrt(np.maximum(a*(1-e**2),0))*np.cos(i),0)
    U2=3-1/np.where(a>0,a,1)-2*c
    U=np.sqrt(np.maximum(U2,1e-8))
    Ux2=2-1/np.where(a>0,a,1)-a*(1-e**2); Ux=np.sqrt(np.maximum(Ux2,1e-12))
    Reff2=(Rg/a0)**2*(1+(vesc/vc)**2/U2)
    si=np.maximum(np.sin(i),1e-3)
    Prev=Reff2*U/(np.pi*Ux*si)
    T=2*np.pi*np.where(a>0,a,1)**1.5/Om/yr   # years
    Pyr=np.where(cross,Prev/T,0)
    vimp=np.sqrt((U*vc)**2+vesc**2)
    return cross,U*vc,Pyr,vimp
def wq(x,w,qs=(0.05,0.25,0.5,0.75,0.95)):
    o=np.argsort(x); x=x[o]; w=w[o]; c=np.cumsum(w)/w.sum(); return [float(np.interp(q,c,x)) for q in qs]
def report(name,a,e,i):
    cross,U,P,vimp=opik(a,e,i)
    f=cross.mean()
    print(f"\n== {name}: N={len(a)}, crossing fraction {f:.3f}")
    if cross.sum()==0: return
    print("  v_inf km/s (impact-weighted 5,25,50,75,95%):",np.round(np.array(wq(U[cross],P[cross]))/1e3,2))
    print("  v_imp km/s:",np.round(np.array(wq(vimp[cross],P[cross]))/1e3,2),"  v_imp/vesc median",round(wq(vimp[cross],P[cross])[2]/vesc,2))
    print("  v_imp unweighted among crossers:",np.round(np.array(wq(vimp[cross],np.ones(cross.sum())))/1e3,2))
    print(f"  mean P_hit per crossing body per yr {P[cross].mean():.2e} (median {np.median(P[cross]):.2e}); focusing mean {np.average(1+(vesc/U[cross])**2,weights=P[cross]):.2f}")
    return P[cross].mean(),f
N=200000
# A: ejecta from a source planet (a_s) with Pareto launch speed
def ejecta(a_s,N,vmax_over=4.0,alpha=1.5):
    u=rng.uniform(0,1,N); vl=vesc*np.minimum(u**(-1/alpha),vmax_over)
    vi=np.sqrt(np.maximum(vl**2-vesc**2,0))/vc
    cth=rng.uniform(-1,1,N); ph=rng.uniform(0,2*np.pi,N); s=np.sqrt(1-cth**2)
    vec=np.array([vi*s*np.cos(ph),vi*s*np.sin(ph),vi*cth]).T
    return elements_from_state(a_s,vec)
for name,a_s in [("A1 ejecta hot sister 0.7",0.7),("A2 ejecta cold sister 1.9",1.9),("A3 ejecta Glutstein 0.4",0.4)]:
    for alpha,vm in [(1.5,4.0)]:
        a,e,i=ejecta(a_s,N,vm,alpha); report(name+f" (Pareto {alpha}, vmax {vm}vesc)",a,e,i)
# A4: ejecta of Gruenhafen itself returning? skip
# B belt 2.0-3.2 pumped
for tag,emax,sig in [("B1 belt pumped e<=0.7 i~Ray0.10",0.7,0.10),("B2 belt pumped e to 0.9 i~Ray0.2",0.9,0.20)]:
    a=rng.uniform(2.0,3.2,N); e=rng.uniform(0.5,emax,N); i=rng.rayleigh(sig,N)
    report(tag,a,e,i)
# C giant-scattered inward: a 1.5-8, q 0.4-1.0
for tag,sig in [("C1 scattered Jupiter-family-like i Ray0.15",0.15),("C2 same, i Ray0.3",0.3)]:
    a=np.exp(rng.uniform(np.log(1.5),np.log(8),N)); q=rng.uniform(0.5,1.0,N); e=1-q/a; i=rng.rayleigh(sig,N)
    report(tag,a,e,i)
# D long-period/Halley: a large, isotropic, q<1
a=np.exp(rng.uniform(np.log(30),np.log(1e4),N)); q=rng.uniform(0.3,1.0,N); e=1-q/a; i=np.arccos(rng.uniform(-1,1,N))
report("D1 long-period isotropic",a,e,i)
# E: low-speed local: hot-sister ejecta only slow tail
