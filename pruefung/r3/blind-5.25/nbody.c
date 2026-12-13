// Wisdom-Holman, democratic heliocentric (Duncan, Levison & Lee 1998), 2nd order, SI units.
// usage: nbody input.txt outprefix
// input: G m0 dt tend outint nmass ntest snapint(0=none) rhill_removal_factor
//  nmass lines: m a e i Om om M  (rad; mu=G(m0+m) for conversion)
//  ntest lines: a e i Om om M
// outputs: prefix.out  (t, per body: a e_max h k p q [interval means], then raw Q xyz & U xyz of massive)
//          prefix.part (snapshots of test particles: t id a e i alive)   prefix.final (id alive tdead a e i maxe)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define MAXB 16
#define MAXT 4000
static double G,m0,dt,tend,outint,snapint,rhf;
static int nm,nt;
static double m[MAXB],Q[MAXB][3],U[MAXB][3];
static double tq[MAXT][3],tu[MAXT][3]; static int alive[MAXT]; static double tdead[MAXT],tmaxe[MAXT];
static double rhill[MAXB];

static void kepler(double mu,double*q,double*u,double h){
  double r0=sqrt(q[0]*q[0]+q[1]*q[1]+q[2]*q[2]);
  double v2=u[0]*u[0]+u[1]*u[1]+u[2]*u[2];
  double rv=q[0]*u[0]+q[1]*u[1]+q[2]*u[2];
  double al=2./r0-v2/mu;
  if(al<1e-6/r0){ for(int k=0;k<3;k++) q[k]+=u[k]*h; return; }
  double a=1./al, n=sqrt(mu/(a*a*a));
  double ec=1.-r0/a, es=rv/(n*a*a);
  double nd=n*h, x=nd;
  for(int it=0;it<30;it++){
    double s=sin(x),c=cos(x);
    double F=x-ec*s+es*(1.-c)-nd;
    double F1=1.-ec*c+es*s;
    double F2=ec*s+es*c;
    double dx=-F/F1;
    dx=-F/(F1+0.5*dx*F2);
    x+=dx;
    if(fabs(dx)<1e-15*(1+fabs(x))) break;
  }
  double s=sin(x),c=cos(x);
  double r=a+(r0-a)*c+es*a*s;
  double f=1.+a*(c-1.)/r0, g=h+(s-x)/n;
  double fd=-a*a*n*s/(r*r0), gd=1.+a*(c-1.)/r;
  double q0[3]={q[0],q[1],q[2]},u0[3]={u[0],u[1],u[2]};
  for(int k=0;k<3;k++){ q[k]=f*q0[k]+g*u0[k]; u[k]=fd*q0[k]+gd*u0[k]; }
}
static void kick(double h){
  double a[MAXB][3];
  for(int i=0;i<nm;i++){a[i][0]=a[i][1]=a[i][2]=0;}
  for(int i=0;i<nm;i++) for(int j=i+1;j<nm;j++){
    double d[3]={Q[j][0]-Q[i][0],Q[j][1]-Q[i][1],Q[j][2]-Q[i][2]};
    double r2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2], ir3=1./(r2*sqrt(r2));
    for(int k=0;k<3;k++){ a[i][k]+=G*m[j]*d[k]*ir3; a[j][k]-=G*m[i]*d[k]*ir3; }
  }
  for(int i=0;i<nm;i++) for(int k=0;k<3;k++) U[i][k]+=a[i][k]*h;
  for(int p=0;p<nt;p++) if(alive[p]==1){
    double ax=0,ay=0,az=0;
    for(int j=0;j<nm;j++){
      double d0=Q[j][0]-tq[p][0],d1=Q[j][1]-tq[p][1],d2=Q[j][2]-tq[p][2];
      double r2=d0*d0+d1*d1+d2*d2, ir3=G*m[j]/(r2*sqrt(r2));
      ax+=d0*ir3;ay+=d1*ir3;az+=d2*ir3;
      if(rhf>0 && j>=0 && rhill[j]>0 && r2<rhf*rhf*rhill[j]*rhill[j]){alive[p]=2;}
    }
    tu[p][0]+=ax*h;tu[p][1]+=ay*h;tu[p][2]+=az*h;
  }
}
static void drift(double h){
  double P[3]={0,0,0};
  for(int i=0;i<nm;i++) for(int k=0;k<3;k++) P[k]+=m[i]*U[i][k];
  for(int k=0;k<3;k++) P[k]*=h/m0;
  for(int i=0;i<nm;i++) for(int k=0;k<3;k++) Q[i][k]+=P[k];
  for(int p=0;p<nt;p++) if(alive[p]==1) for(int k=0;k<3;k++) tq[p][k]+=P[k];
}
static void kepall(double h){
  double mu=G*m0;
  for(int i=0;i<nm;i++) kepler(mu,Q[i],U[i],h);
  for(int p=0;p<nt;p++) if(alive[p]==1) kepler(mu,tq[p],tu[p],h);
}
static void elements(double*q,double*u,double mu,double*el){ // a e i Om varpi
  double r=sqrt(q[0]*q[0]+q[1]*q[1]+q[2]*q[2]), v2=u[0]*u[0]+u[1]*u[1]+u[2]*u[2];
  double hx=q[1]*u[2]-q[2]*u[1],hy=q[2]*u[0]-q[0]*u[2],hz=q[0]*u[1]-q[1]*u[0];
  double hh=sqrt(hx*hx+hy*hy+hz*hz);
  double rv=q[0]*u[0]+q[1]*u[1]+q[2]*u[2];
  double ex=(v2*q[0]-rv*u[0])/mu-q[0]/r, ey=(v2*q[1]-rv*u[1])/mu-q[1]/r, ez=(v2*q[2]-rv*u[2])/mu-q[2]/r;
  el[0]=1./(2./r-v2/mu); el[1]=sqrt(ex*ex+ey*ey+ez*ez);
  el[2]=acos(hz/hh); el[3]=atan2(hx,-hy);
  // varpi = Om + omega; use e-vector direction in orbit plane
  double nx=-hy,ny=hx; double nn=sqrt(nx*nx+ny*ny);
  double w;
  if(nn>1e-30&&el[1]>1e-12){ nx/=nn;ny/=nn; double ce=(ex*nx+ey*ny)/el[1];
    double sx=(hy*0-0); // n x e . h
    double cx=(ny*ez-0*ey), cy=(0*ex-nx*ez), cz=(nx*ey-ny*ex); // n x e
    double se=(cx*hx+cy*hy+cz*hz)/(hh*el[1]);
    w=atan2(se,ce);} else w=0;
  el[4]=el[3]+w;
}
static double energy(double*L){
  double E=0,P[3]={0,0,0}; L[0]=L[1]=L[2]=0;
  for(int i=0;i<nm;i++){
    double r=sqrt(Q[i][0]*Q[i][0]+Q[i][1]*Q[i][1]+Q[i][2]*Q[i][2]);
    E+=0.5*m[i]*(U[i][0]*U[i][0]+U[i][1]*U[i][1]+U[i][2]*U[i][2])-G*m0*m[i]/r;
    for(int k=0;k<3;k++)P[k]+=m[i]*U[i][k];
    L[0]+=m[i]*(Q[i][1]*U[i][2]-Q[i][2]*U[i][1]);
    L[1]+=m[i]*(Q[i][2]*U[i][0]-Q[i][0]*U[i][2]);
    L[2]+=m[i]*(Q[i][0]*U[i][1]-Q[i][1]*U[i][0]);
    for(int j=i+1;j<nm;j++){double d0=Q[i][0]-Q[j][0],d1=Q[i][1]-Q[j][1],d2=Q[i][2]-Q[j][2];E-=G*m[i]*m[j]/sqrt(d0*d0+d1*d1+d2*d2);}
  }
  E+=0.5*(P[0]*P[0]+P[1]*P[1]+P[2]*P[2])/m0;
  return E;
}
static void el2xv(double mu,double a,double e,double inc,double Om,double om,double M,double*q,double*v){
  double E=M; for(int k=0;k<50;k++){double d=(E-e*sin(E)-M)/(1-e*cos(E));E-=d;if(fabs(d)<1e-15)break;}
  double xo=a*(cos(E)-e), yo=a*sqrt(1-e*e)*sin(E);
  double r=a*(1-e*cos(E)), nn=sqrt(mu/(a*a*a));
  double vx=-a*a*nn*sin(E)/r, vy=a*a*nn*sqrt(1-e*e)*cos(E)/r;
  double cO=cos(Om),sO=sin(Om),ci=cos(inc),si=sin(inc),cw=cos(om),sw=sin(om);
  double R[3][2]={{cO*cw-sO*sw*ci,-cO*sw-sO*cw*ci},{sO*cw+cO*sw*ci,-sO*sw+cO*cw*ci},{sw*si,cw*si}};
  for(int k=0;k<3;k++){q[k]=R[k][0]*xo+R[k][1]*yo; v[k]=R[k][0]*vx+R[k][1]*vy;}
}
int main(int argc,char**argv){
  FILE*f=fopen(argv[1],"r"); char pre[256]; strcpy(pre,argv[2]);
  double snap0=0;
  fscanf(f,"%lf %lf %lf %lf %lf %d %d %lf %lf",&G,&m0,&dt,&tend,&outint,&nm,&nt,&snapint,&rhf);
  double V[MAXB][3];
  for(int i=0;i<nm;i++){double a,e,in,Om,om,M; fscanf(f,"%lf %lf %lf %lf %lf %lf %lf",&m[i],&a,&e,&in,&Om,&om,&M);
    el2xv(G*(m0+m[i]),a,e,in,Om,om,M,Q[i],V[i]);}
  double tV[MAXT][3];
  for(int p=0;p<nt;p++){double a,e,in,Om,om,M; fscanf(f,"%lf %lf %lf %lf %lf %lf",&a,&e,&in,&Om,&om,&M);
    el2xv(G*m0,a,e,in,Om,om,M,tq[p],tV[p]); alive[p]=1;tdead[p]=-1;tmaxe[p]=0;}
  fclose(f);
  // heliocentric velocities -> DH u
  double P[3]={0,0,0},Mt=m0; for(int i=0;i<nm;i++){Mt+=m[i]; for(int k=0;k<3;k++)P[k]+=m[i]*V[i][k];}
  for(int k=0;k<3;k++)P[k]*=m0/Mt;  // = total p
  for(int i=0;i<nm;i++)for(int k=0;k<3;k++)U[i][k]=V[i][k]-P[k]/m0;
  for(int p=0;p<nt;p++)for(int k=0;k<3;k++)tu[p][k]=tV[p][k]-P[k]/m0;
  // rotate so that z = invariant plane normal
  double L[3]; double E0=energy(L); double Ln=sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2]);
  double zx=L[0]/Ln,zy=L[1]/Ln,zz=L[2]/Ln;
  double xa[3]; if(fabs(zz)<0.9){xa[0]=0;xa[1]=0;xa[2]=1;} else {xa[0]=1;xa[1]=0;xa[2]=0;}
  double ax_=xa[1]*zz-xa[2]*zy, ay_=xa[2]*zx-xa[0]*zz, az_=xa[0]*zy-xa[1]*zx; double an=sqrt(ax_*ax_+ay_*ay_+az_*az_);
  double ex_[3]={ax_/an,ay_/an,az_/an}, ez_[3]={zx,zy,zz};
  double ey_[3]={ez_[1]*ex_[2]-ez_[2]*ex_[1],ez_[2]*ex_[0]-ez_[0]*ex_[2],ez_[0]*ex_[1]-ez_[1]*ex_[0]};
#define ROT(v) {double a0=v[0],a1=v[1],a2=v[2]; v[0]=a0*ex_[0]+a1*ex_[1]+a2*ex_[2]; v[1]=a0*ey_[0]+a1*ey_[1]+a2*ey_[2]; v[2]=a0*ez_[0]+a1*ez_[1]+a2*ez_[2];}
  for(int i=0;i<nm;i++){ROT(Q[i]);ROT(U[i]);}
  for(int p=0;p<nt;p++){ROT(tq[p]);ROT(tu[p]);}
  E0=energy(L); double L0=sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2]);
  for(int i=0;i<nm;i++){ double el[5]; elements(Q[i],U[i],G*m0,el); rhill[i]=(rhf>0)?el[0]*cbrt(m[i]/(3*m0)):0; if(m[i]<1e-5*m0) rhill[i]=0; }
  char fn[300]; sprintf(fn,"%s.out",pre); FILE*fo=fopen(fn,"w");
  sprintf(fn,"%s.part",pre); FILE*fp=fopen(fn,"w");
  long nsteps=(long)(tend/dt+0.5); long nout=(long)(outint/dt+0.5); if(nout<1)nout=1;
  long nsamp=nout/24; if(nsamp<1)nsamp=1; if(nsamp%2==0 && nsamp>1) nsamp--; // odd
  long nsn=(snapint>0)?(long)(snapint/dt+0.5):0;
  double acc[MAXB][7]; int ns=0; for(int i=0;i<MAXB;i++)for(int k=0;k<7;k++)acc[i][k]=0;
  double emaxall[MAXB]={0};
  double mu=G*m0; double dEmax=0,dLmax=0;
  fprintf(fo,"# E0=%.17g L0=%.17g nm=%d\n",E0,L0,nm);
  for(long s=1;s<=nsteps;s++){
    kick(dt/2);drift(dt/2);kepall(dt);drift(dt/2);kick(dt/2);
    double t=s*dt;
    if(s%nsamp==0){
      for(int i=0;i<nm;i++){double el[5];elements(Q[i],U[i],mu,el);
        acc[i][0]+=el[0];acc[i][1]+=el[1]*sin(el[4]);acc[i][2]+=el[1]*cos(el[4]);
        double sh=sin(0.5*el[2]); acc[i][3]+=sh*sin(el[3]);acc[i][4]+=sh*cos(el[3]);
        if(el[1]>acc[i][5])acc[i][5]=el[1]; if(el[1]>emaxall[i])emaxall[i]=el[1]; }
      ns++;
      for(int p=0;p<nt;p++){
        if(alive[p]==1){double el[5];elements(tq[p],tu[p],mu,el); if(el[1]>tmaxe[p])tmaxe[p]=el[1];
          double r=sqrt(tq[p][0]*tq[p][0]+tq[p][1]*tq[p][1]+tq[p][2]*tq[p][2]);
          if(!(el[0]>0)||el[0]>400*2.41e9||el[0]*(1-el[1])<0.012*2.41e9|| el[1]>0.995) alive[p]=3;}
        if(alive[p]>1 && tdead[p]<0) tdead[p]=t;
        if(alive[p]>1) alive[p]=-alive[p]; // freeze marker: negative = dead
      }
    }
    if(s%nout==0){
      fprintf(fo,"%.8g",t/86400.0/365.25);
      for(int i=0;i<nm;i++){double inv=1./ns; fprintf(fo," %.10g %.6g %.8g %.8g %.8g %.8g",acc[i][0]*inv,acc[i][5],acc[i][1]*inv,acc[i][2]*inv,acc[i][3]*inv,acc[i][4]*inv);
        for(int k=0;k<7;k++)acc[i][k]=0;}
      ns=0;
      for(int i=0;i<nm;i++)fprintf(fo," %.12g %.12g %.12g %.12g %.12g %.12g",Q[i][0],Q[i][1],Q[i][2],U[i][0],U[i][1],U[i][2]);
      double LL[3];double E=energy(LL);double Ln2=sqrt(LL[0]*LL[0]+LL[1]*LL[1]+LL[2]*LL[2]);
      double dE=fabs((E-E0)/E0),dL=fabs((Ln2-L0)/L0); if(dE>dEmax)dEmax=dE;if(dL>dLmax)dLmax=dL;
      fprintf(fo," %.3g %.3g\n",dE,dL);
      fflush(fo);
    }
    if(nsn&&s%nsn==0){
      double t=s*dt/86400.0/365.25;
      for(int p=0;p<nt;p++){ if(alive[p]>0){double el[5];elements(tq[p],tu[p],mu,el);fprintf(fp,"%.6g %d %.6g %.5g %.5g 1\n",t,p,el[0]/2.41e9,el[1],el[2]);}}
      fflush(fp);
    }
  }
  sprintf(fn,"%s.final",pre); FILE*ff=fopen(fn,"w");
  fprintf(ff,"# id alive tdead_yr a(a0) e i maxe\n");
  for(int p=0;p<nt;p++){double el[5];elements(tq[p],tu[p],mu,el);
    fprintf(ff,"%d %d %.6g %.6g %.5g %.5g %.5g\n",p,alive[p]>0,tdead[p]<0?-1:tdead[p]/86400/365.25,el[0]/2.41e9,el[1],el[2],tmaxe[p]);}
  fclose(ff);
  fprintf(stderr,"done steps=%ld dEmax=%.3g dLmax=%.3g\n",nsteps,dEmax,dLmax);
  return 0;
}
