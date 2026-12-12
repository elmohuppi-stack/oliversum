// nbody.c: symplektischer (Democratic-Heliocentric, Duncan et al. 1998) Integrator
// fuer Zentralkoerper + 2 massive Riesen + N masselose Testkoerper.
// Einheiten: GM_zentral = 1, a0 = 1 (Gruenhafen-Bahn). Zeiteinheit = 0.010908 a (P0 = 2 pi Einheiten = 25.03 d).
// Gruenhafen & Schwestern sind MASSELOS in der Integration (Mu ~3e-7 gegen 1e-3 der Riesen); Treffer auf Gruenhafen und
// Riesen werden ueber Oepik-Rate (Wetherill 1967) aus den oskulierenden Elementen jedes Testkoerpers aufsummiert.
// Aufruf: nbody mode seed N tmax_Myr mu1 mu2 a1 a2 outfile [gseed] [dtfac]
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define PI 3.14159265358979323846
#define NPL 2
#define NU 14
#define NW 10
static const double TU_YR = 0.0109083;          // Zeiteinheit in Jahren
static const double RSTAR = 0.0065;             // Radius Zentralkoerper in a0 (1.57e7 m / 2.41e9 m)
static const double RGR = 5.6e-4;               // Riesenradius 1350 km / a0
static const double RP = 63.5e3/2.41e9;         // Gruenhafen-Radius in a0
static const double VESC_P = 1.116/7.0;         // Gruenhafen-Fluchtgeschw. in Einheiten v_circ(a0)
static const double UXCAP = 0.01;
static const double SOFT2 = 4e-8;
static double wedges_yr[NW-1] = {1e2,1e3,1e4,1e5,3e5,1e6,3e6,1e7,1e8};

static double rnd(){ return drand48(); }
static void stumpff(double z,double*C,double*S){
  if (fabs(z)<1e-6){*C=0.5-z/24+z*z/720; *S=1./6-z/120+z*z/5040; return;}
  if (z>0){double s=sqrt(z); *C=(1-cos(s))/z; *S=(s-sin(s))/(s*z);}
  else {double s=sqrt(-z); *C=(cosh(s)-1)/(-z); *S=(sinh(s)-s)/(s*(-z));}
}
static void kepler(double mu,double*x,double*v,double dt){
  double r0=sqrt(x[0]*x[0]+x[1]*x[1]+x[2]*x[2]);
  double v2=v[0]*v[0]+v[1]*v[1]+v[2]*v[2];
  double al=2/r0-v2/mu, eta=x[0]*v[0]+x[1]*v[1]+x[2]*v[2], sm=sqrt(mu);
  if (al>1e-12){ double P=2*PI/(sm*al*sqrt(al)); if (dt>P) dt=fmod(dt,P);} 
  double chi=sm*dt*al; if (al<=1e-12) chi=sm*dt/r0;
  double lo=0, hi=-1;
  double C,S,z,t,rr;
  for(int it=0;it<100;it++){
    z=al*chi*chi; stumpff(z,&C,&S);
    t=(eta/sm*chi*chi*C+(1-al*r0)*chi*chi*chi*S+r0*chi)/sm;
    rr=chi*chi*C+eta/sm*chi*(1-z*S)+r0*(1-z*C);
    double f=t-dt;
    if (fabs(f)<1e-13*(fabs(dt)+1e-300)+1e-300) break;
    if (f<0) lo=chi; else hi=chi;
    double chn=chi-f*sm/rr;
    if (hi<0){ if(!(chn>chi)) chn=chi*2+1e-3; }
    else if (chn<=lo||chn>=hi||chn!=chn) chn=0.5*(lo+hi);
    if (fabs(chn-chi)<1e-15*fabs(chi)) {chi=chn;break;}
    chi=chn;
  }
  z=al*chi*chi; stumpff(z,&C,&S);
  rr=chi*chi*C+eta/sm*chi*(1-z*S)+r0*(1-z*C);
  double f=1-chi*chi*C/r0, g=dt-chi*chi*chi*S/sm;
  double fd=sm/(rr*r0)*chi*(z*S-1), gd=1-chi*chi*C/rr;
  double nx[3],nv[3];
  for(int k=0;k<3;k++){nx[k]=f*x[k]+g*v[k]; nv[k]=fd*x[k]+gd*v[k];}
  for(int k=0;k<3;k++){x[k]=nx[k];v[k]=nv[k];}
}
static void el2cart(double mu,double a,double e,double inc,double om,double Om,double M,double*x,double*v){
  double E=M; for(int k=0;k<60;k++) E=E-(E-e*sin(E)-M)/(1-e*cos(E));
  double xp=a*(cos(E)-e), yp=a*sqrt(1-e*e)*sin(E);
  double n=sqrt(mu/(a*a*a)); double vxp=-a*n*sin(E)/(1-e*cos(E)), vyp=a*n*sqrt(1-e*e)*cos(E)/(1-e*cos(E));
  double co=cos(om),so=sin(om),cO=cos(Om),sO=sin(Om),ci=cos(inc),si=sin(inc);
  double P[3]={co*cO-so*sO*ci, co*sO+so*cO*ci, so*si};
  double Q[3]={-so*cO-co*sO*ci, -so*sO+co*cO*ci, co*si};
  for(int k=0;k<3;k++){x[k]=xp*P[k]+yp*Q[k]; v[k]=vxp*P[k]+vyp*Q[k];}
}
typedef struct { double x[3],v[3]; int id; double a0,e0,i0; double ct; int nce; int incr; double tfirst;
  double ph, ph0, ph2, pg[NPL]; double phbin[NU]; double cw[NW], pw[NW], pgw[NW][NPL]; double qmin; } TP;

static double opik_rate(double a_abs,double ap,double e,double inc,double vescp_u,double rp_a,double *Uout,double simin_deg,double uxcap){
  // a_abs, ap in a0; vescp_u: Fluchtgeschw. des Planeten in Einheiten v_circ(ap); rp_a: Radius in ap
  double a=a_abs/ap; double q=a*(1-e),Q=a*(1+e);
  if(!(q<1&&Q>1)) return 0;
  double p=a*(1-e*e); double Ux2=2-1/a-p; if(Ux2<=0) return 0;
  double U2=3-1/a-2*sqrt(p)*cos(inc); if(U2<1e-8) U2=1e-8;
  double U=sqrt(U2); *Uout=U;
  double re2=rp_a*rp_a*(1+vescp_u*vescp_u/U2);
  double si=sin(inc); double ree=sqrt(re2); if(si<3*ree) si=3*ree; double smin=sin(simin_deg*PI/180); if(si<smin) si=smin;
  double Ux=sqrt(Ux2); if(Ux<uxcap) Ux=uxcap;
  double Prev=re2*U/(PI*si*Ux);
  double Tb=2*PI*pow(a_abs,1.5);   // Einheiten
  return Prev/Tb;   // pro Zeiteinheit
}

int main(int argc,char**argv){
  if(argc<10){fprintf(stderr,"usage\n");return 1;}
  const char*mode=argv[1]; long seed=atol(argv[2]); int N=atoi(argv[3]); double tmax_Myr=atof(argv[4]);
  double mu[NPL]={atof(argv[5]),atof(argv[6])}; double aa[NPL]={atof(argv[7]),atof(argv[8])};
  const char*outf=argv[9]; long gseed=argc>10?atol(argv[10]):1; double dtfac=argc>11?atof(argv[11]):0.1;
  double dt=dtfac*2*PI;   // dtfac * P0
  double tmax=tmax_Myr*1e6/TU_YR;
  long nsteps=(long)(tmax/dt);
  // Riesen
  srand48(gseed);
  double q[NPL][3],v[NPL][3]; double M0=1;
  for(int k=0;k<NPL;k++){
    double e=0.01+0.03*rnd(), inc=(0.2+1.0*rnd())*PI/180, om=2*PI*rnd(), Om=2*PI*rnd(), Mm=2*PI*rnd();
    el2cart(M0+mu[k],aa[k],e,inc,om,Om,Mm,q[k],v[k]);
  }
  srand48(seed*7919+13);
  TP*tp=calloc(N,sizeof(TP)); double (*tq)[3]=calloc(N,sizeof(*tq)); double (*tv)[3]=calloc(N,sizeof(*tv));
  for(int i=0;i<N;i++){
    double a,e,inc;
    if(!strcmp(mode,"belt")){a=2.2+0.8*rnd(); e=0.1*rnd(); inc=10*rnd()*PI/180;}
    else if(!strcmp(mode,"res")){a=12+18*rnd(); e=0.1*rnd(); inc=10*rnd()*PI/180;}
    else if(!strcmp(mode,"inner")){a=1.4+1.4*rnd(); double qq=0.6+0.39*rnd(); e=1-qq/a; inc=15*rnd()*PI/180;}
    else if(!strcmp(mode,"cross")){a=1.5+4.5*rnd(); double qq=0.2+0.799*rnd(); e=1-qq/a; inc=15*rnd()*PI/180;}
    else {fprintf(stderr,"mode?\n");return 1;}
    double om=2*PI*rnd(),Om=2*PI*rnd(),Mm=2*PI*rnd();
    el2cart(M0,a,e,inc,om,Om,Mm,tq[i],tv[i]);
    tp[i].id=i; tp[i].a0=a; tp[i].e0=e; tp[i].i0=inc*180/PI; tp[i].tfirst=-1; tp[i].incr=0; tp[i].qmin=1e9;
  }
  // heliozentrisch -> baryzentrische Geschwindigkeit
  double Mt=M0,Vc[3]={0,0,0}; for(int k=0;k<NPL;k++){Mt+=mu[k]; for(int c=0;c<3;c++)Vc[c]+=mu[k]*v[k][c];}
  for(int c=0;c<3;c++)Vc[c]/=Mt;
  for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)v[k][c]-=Vc[c];
  for(int i=0;i<N;i++)for(int c=0;c<3;c++)tv[i][c]-=Vc[c];
  int nact=N; FILE*fo=fopen(outf,"w");
  fprintf(fo,"# mode=%s seed=%ld N=%d tmax_Myr=%g mu=%g,%g a=%g,%g dtfac=%g gseed=%ld\n",mode,seed,N,tmax_Myr,mu[0],mu[1],aa[0],aa[1],dtfac,gseed);
  fprintf(fo,"id,a0,e0,i0,fate,tend_yr,tcross_yr,ncross,tfirst_yr,qmin,Phit,Phit_g1,Phit_g2,Phit_v0,Phit_v2");
  for(int b=0;b<NU;b++)fprintf(fo,",Pb%d",b); for(int w=0;w<NW;w++)fprintf(fo,",cw%d",w); for(int w=0;w<NW;w++)fprintf(fo,",pw%d",w);
  fprintf(fo,"\n");
  double gemax[NPL]={0,0},gemin[NPL]={9,9};
  int NS=3;
  for(long s=1;s<=nsteps&&nact>0;s++){
    // Kick dt/2 (erste/letzte Haelfte nicht verschmolzen: einfach)
    for(int half=0;half<1;half++){}
    // --- Kick(dt/2)
    double hdt=0.5*dt;
    // Planeten
    { double a[NPL][3]={{0}};
      double d[3]; double r2,ir3;
      for(int c=0;c<3;c++)d[c]=q[1][c]-q[0][c]; r2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+SOFT2; ir3=1/(r2*sqrt(r2));
      for(int c=0;c<3;c++){a[0][c]=mu[1]*d[c]*ir3; a[1][c]=-mu[0]*d[c]*ir3;}
      for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)v[k][c]+=hdt*a[k][c];
    }
    for(int i=0;i<nact;i++){
      double ax=0,ay=0,az=0;
      for(int k=0;k<NPL;k++){
        double dx=q[k][0]-tq[i][0],dy=q[k][1]-tq[i][1],dz=q[k][2]-tq[i][2];
        double r2=dx*dx+dy*dy+dz*dz+SOFT2; double f=mu[k]/(r2*sqrt(r2));
        ax+=f*dx;ay+=f*dy;az+=f*dz;}
      tv[i][0]+=hdt*ax;tv[i][1]+=hdt*ay;tv[i][2]+=hdt*az;
    }
    // --- Sonnen-Drift (dt/2)
    double P[3]={0,0,0}; for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)P[c]+=mu[k]*v[k][c];
    for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)q[k][c]+=hdt*P[c]/M0;
    for(int i=0;i<nact;i++)for(int c=0;c<3;c++)tq[i][c]+=hdt*P[c]/M0;
    // --- Kepler (dt)
    for(int k=0;k<NPL;k++)kepler(M0,q[k],v[k],dt);
    for(int i=0;i<nact;i++)kepler(M0,tq[i],tv[i],dt);
    // --- Sonnen-Drift (dt/2)
    for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)P[c]=(k==0?0:P[c]); 
    P[0]=P[1]=P[2]=0; for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)P[c]+=mu[k]*v[k][c];
    for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)q[k][c]+=hdt*P[c]/M0;
    for(int i=0;i<nact;i++)for(int c=0;c<3;c++)tq[i][c]+=hdt*P[c]/M0;
    // --- Kick(dt/2)
    { double a[NPL][3]={{0}}; double d[3]; double r2,ir3;
      for(int c=0;c<3;c++)d[c]=q[1][c]-q[0][c]; r2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+SOFT2; ir3=1/(r2*sqrt(r2));
      for(int c=0;c<3;c++){a[0][c]=mu[1]*d[c]*ir3; a[1][c]=-mu[0]*d[c]*ir3;}
      for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)v[k][c]+=hdt*a[k][c];}
    for(int i=0;i<nact;i++){
      double ax=0,ay=0,az=0;
      for(int k=0;k<NPL;k++){
        double dx=q[k][0]-tq[i][0],dy=q[k][1]-tq[i][1],dz=q[k][2]-tq[i][2];
        double r2=dx*dx+dy*dy+dz*dz+SOFT2; double f=mu[k]/(r2*sqrt(r2));
        ax+=f*dx;ay+=f*dy;az+=f*dz;}
      tv[i][0]+=hdt*ax;tv[i][1]+=hdt*ay;tv[i][2]+=hdt*az;
    }
    if(s%NS) continue;
    double tnow=s*dt; double tyr=tnow*TU_YR;
    // Planeten-Elemente (e) alle 1000 Samples
    P[0]=P[1]=P[2]=0; for(int k=0;k<NPL;k++)for(int c=0;c<3;c++)P[c]+=mu[k]*v[k][c];
    if((s/NS)%1000==0){
      for(int k=0;k<NPL;k++){double vh[3];for(int c=0;c<3;c++)vh[c]=v[k][c]+P[c]/M0;
        double r=sqrt(q[k][0]*q[k][0]+q[k][1]*q[k][1]+q[k][2]*q[k][2]); double v2=vh[0]*vh[0]+vh[1]*vh[1]+vh[2]*vh[2];
        double h[3]={q[k][1]*vh[2]-q[k][2]*vh[1],q[k][2]*vh[0]-q[k][0]*vh[2],q[k][0]*vh[1]-q[k][1]*vh[0]};
        double h2=h[0]*h[0]+h[1]*h[1]+h[2]*h[2]; double al=2/r-v2; double e=sqrt(fmax(0,1-h2*al));
        if(e>gemax[k])gemax[k]=e; if(e<gemin[k])gemin[k]=e;}
    }
    double dts=dt*NS;
    int w=0; while(w<NW-1&&tyr>=wedges_yr[w])w++;
    for(int i=0;i<nact;){
      double *x=tq[i],*vv=tv[i]; double vh[3]; for(int c=0;c<3;c++)vh[c]=vv[c]+P[c]/M0;
      double r=sqrt(x[0]*x[0]+x[1]*x[1]+x[2]*x[2]); double v2=vh[0]*vh[0]+vh[1]*vh[1]+vh[2]*vh[2];
      double h[3]={x[1]*vh[2]-x[2]*vh[1],x[2]*vh[0]-x[0]*vh[2],x[0]*vh[1]-x[1]*vh[0]};
      double h2=h[0]*h[0]+h[1]*h[1]+h[2]*h[2]; double al=2/r-v2; double e2=1-h2*al; double e=sqrt(fmax(0,e2));
      double rv=x[0]*vh[0]+x[1]*vh[1]+x[2]*vh[2];
      // exakter e: e^2 = (1-r al)^2 + rv^2 al  (mit mu=1)
      e=sqrt((1-r*al)*(1-r*al)+rv*rv*al); 
      double qq; // perizentrum
      if(fabs(al)>1e-12) qq=(1-e)/al; else qq=h2/2; if(al<0) qq=(1-e)/al; 
      int fate=0;
      if(al<0&&r>30) fate=1; else if(r>3000) fate=1;
      else if(r<RSTAR||(qq<RSTAR&&qq>0)) fate=2;
      TP*t=&tp[i];
      if(qq<t->qmin)t->qmin=qq;
      double a_abs=(al>1e-9)?1/al:1e9;
      if(!fate&&al>0){
        double inc=acos(h[2]/sqrt(h2));
        double U; double rate=opik_rate(a_abs,1.0,e,inc,VESC_P,RP,&U,0.5,0.01);
        double U_; double rate0=opik_rate(a_abs,1.0,e,inc,VESC_P,RP,&U_,0.0,0.01); double rate2=opik_rate(a_abs,1.0,e,inc,VESC_P,RP,&U_,0.5,0.05);
        t->ph0+=rate0*dts; t->ph2+=rate2*dts;
        int cr=(a_abs*(1-e)<1&&a_abs*(1+e)>1);
        if(cr){ t->ct+=dts; t->cw[w]+=dts; if(!t->incr){t->incr=1;t->nce++; if(t->tfirst<0)t->tfirst=tyr;} }
        else t->incr=0;
        if(rate>0){ double dp=rate*dts; t->ph+=dp; t->pw[w]+=dp; int b=(int)(U/0.1); if(b>=NU)b=NU-1; t->phbin[b]+=dp; }
        for(int k=0;k<NPL;k++){
          double ag=sqrt(q[k][0]*q[k][0]+q[k][1]*q[k][1]+q[k][2]*q[k][2]);
          double vg=sqrt(1/ag); double vesc_u=sqrt(2*mu[k]/RGR)/vg; double rgu=RGR/ag;
          double U2; double rg=opik_rate(a_abs,ag,e,inc,vesc_u,rgu,&U2,0.5,0.01);
          if(rg>0){t->pg[k]+=rg*dts; t->pgw[w][k]+=rg*dts;}
        }
      }
      if(fate||s==nsteps){
        int ff=fate; 
        fprintf(fo,"%d,%.4f,%.4f,%.3f,%d,%.1f,%.1f,%d,%.1f,%.4f,%.4e,%.4e,%.4e,%.4e,%.4e",t->id,t->a0,t->e0,t->i0,ff,tyr,t->ct*TU_YR,t->nce,t->tfirst,t->qmin,t->ph,t->pg[0],t->pg[1],t->ph0,t->ph2);
        for(int b=0;b<NU;b++)fprintf(fo,",%.3e",t->phbin[b]); for(int ww=0;ww<NW;ww++)fprintf(fo,",%.1f",t->cw[ww]*TU_YR); for(int ww=0;ww<NW;ww++)fprintf(fo,",%.4e",t->pw[ww]);
        fprintf(fo,"\n");
        // entferne i: swap mit letztem
        nact--; if(i!=nact){ memcpy(&tp[i],&tp[nact],sizeof(TP)); memcpy(tq[i],tq[nact],sizeof(tq[0])); memcpy(tv[i],tv[nact],sizeof(tv[0])); }
        continue;
      }
      i++;
    }
  }
  // Rest: ueberlebende ausgeben
  double tyr=nsteps*dt*TU_YR;
  for(int i=0;i<nact;i++){TP*t=&tp[i];
    fprintf(fo,"%d,%.4f,%.4f,%.3f,%d,%.1f,%.1f,%d,%.1f,%.4f,%.4e,%.4e,%.4e,%.4e,%.4e",t->id,t->a0,t->e0,t->i0,0,tyr,t->ct*TU_YR,t->nce,t->tfirst,t->qmin,t->ph,t->pg[0],t->pg[1],t->ph0,t->ph2);
    for(int b=0;b<NU;b++)fprintf(fo,",%.3e",t->phbin[b]); for(int ww=0;ww<NW;ww++)fprintf(fo,",%.1f",t->cw[ww]*TU_YR); for(int ww=0;ww<NW;ww++)fprintf(fo,",%.4e",t->pw[ww]);
    fprintf(fo,"\n");}
  fprintf(fo,"# giants e range: g1 %.4f-%.4f g2 %.4f-%.4f\n",gemin[0],gemax[0],gemin[1],gemax[1]);
  fclose(fo); return 0;
}
