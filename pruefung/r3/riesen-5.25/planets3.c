// planets.c: Stabilitaet des Planetensystems (DH-Integrator, alle Planeten massiv, keine Testkoerper)
// Koerper: Glutstein 0.4 (m=gm_s), heisse Schwester 0.7, Gruenhafen 1.0, kalte Schwester 1.9, Riese1, Riese2. (Monde nicht aufgeloest.)
// (Kopie von planets.c des blinden Pruefers 5.24, geaendert fuer 5.25: Riesen-e als Argument, Stoerung fuer Chaostest, mehr Ausgabe)
// 5.27 (Test der kalten Schwester): ohne Glutstein (Masse 3 %, setzt nur den Schritt), Riesen mit eigenen Massen, Perihele gegenueber, Neigungen 0,3 und 0,9 Grad.
// Aufruf: planets3 tmax_Myr mu1 mu2 a1 a2 seed dtfac mu_small outfile e_giant
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define PI 3.14159265358979323846
#define NP 5
static const double TU_YR=0.0109083;
static double rnd(){return drand48();}
static void stumpff(double z,double*C,double*S){
  if(fabs(z)<1e-6){*C=0.5-z/24+z*z/720;*S=1./6-z/120+z*z/5040;return;}
  if(z>0){double s=sqrt(z);*C=(1-cos(s))/z;*S=(s-sin(s))/(s*z);}else{double s=sqrt(-z);*C=(cosh(s)-1)/(-z);*S=(sinh(s)-s)/(s*(-z));}}
static void kepler(double mu,double*x,double*v,double dt){
  double r0=sqrt(x[0]*x[0]+x[1]*x[1]+x[2]*x[2]),v2=v[0]*v[0]+v[1]*v[1]+v[2]*v[2];
  double al=2/r0-v2/mu,eta=x[0]*v[0]+x[1]*v[1]+x[2]*v[2],sm=sqrt(mu);
  if(al>1e-12){double P=2*PI/(sm*al*sqrt(al));if(dt>P)dt=fmod(dt,P);}
  double chi=sm*dt*al,lo=0,hi=-1,C,S,z,t,rr; if(al<=1e-12)chi=sm*dt/r0;
  for(int it=0;it<100;it++){z=al*chi*chi;stumpff(z,&C,&S);
    t=(eta/sm*chi*chi*C+(1-al*r0)*chi*chi*chi*S+r0*chi)/sm; rr=chi*chi*C+eta/sm*chi*(1-z*S)+r0*(1-z*C);
    double f=t-dt; if(fabs(f)<1e-14*(fabs(dt)+1e-300)+1e-300)break; if(f<0)lo=chi;else hi=chi;
    double chn=chi-f*sm/rr; if(hi<0){if(!(chn>chi))chn=chi*2+1e-3;} else if(chn<=lo||chn>=hi||chn!=chn)chn=0.5*(lo+hi);
    if(fabs(chn-chi)<1e-16*fabs(chi)){chi=chn;break;} chi=chn;}
  z=al*chi*chi;stumpff(z,&C,&S); rr=chi*chi*C+eta/sm*chi*(1-z*S)+r0*(1-z*C);
  double f=1-chi*chi*C/r0,g=dt-chi*chi*chi*S/sm,fd=sm/(rr*r0)*chi*(z*S-1),gd=1-chi*chi*C/rr; double nx[3],nv[3];
  for(int k=0;k<3;k++){nx[k]=f*x[k]+g*v[k];nv[k]=fd*x[k]+gd*v[k];} for(int k=0;k<3;k++){x[k]=nx[k];v[k]=nv[k];}}
static void el2cart(double mu,double a,double e,double inc,double om,double Om,double M,double*x,double*v){
  double E=M;for(int k=0;k<60;k++)E=E-(E-e*sin(E)-M)/(1-e*cos(E));
  double xp=a*(cos(E)-e),yp=a*sqrt(1-e*e)*sin(E),n=sqrt(mu/(a*a*a));
  double vxp=-a*n*sin(E)/(1-e*cos(E)),vyp=a*n*sqrt(1-e*e)*cos(E)/(1-e*cos(E));
  double co=cos(om),so=sin(om),cO=cos(Om),sO=sin(Om),ci=cos(inc),si=sin(inc);
  double P[3]={co*cO-so*sO*ci,co*sO+so*cO*ci,so*si},Q[3]={-so*cO-co*sO*ci,-so*sO+co*cO*ci,co*si};
  for(int k=0;k<3;k++){x[k]=xp*P[k]+yp*Q[k];v[k]=vxp*P[k]+vyp*Q[k];}}
static double m[NP]; static double q[NP][3],v[NP][3];
static void kick(double h){ double a[NP][3]; memset(a,0,sizeof a);
  for(int i=0;i<NP;i++)for(int j=i+1;j<NP;j++){double d[3],r2=1e-12;for(int c=0;c<3;c++){d[c]=q[j][c]-q[i][c];r2+=d[c]*d[c];}
    double ir3=1/(r2*sqrt(r2));for(int c=0;c<3;c++){a[i][c]+=m[j]*d[c]*ir3;a[j][c]-=m[i]*d[c]*ir3;}}
  for(int i=0;i<NP;i++)for(int c=0;c<3;c++)v[i][c]+=h*a[i][c];}
static void elem(int k,double*P,double*a,double*e,double*inc){
  double vh[3];for(int c=0;c<3;c++)vh[c]=v[k][c]+P[c];
  double r=sqrt(q[k][0]*q[k][0]+q[k][1]*q[k][1]+q[k][2]*q[k][2]),v2=vh[0]*vh[0]+vh[1]*vh[1]+vh[2]*vh[2];
  double h[3]={q[k][1]*vh[2]-q[k][2]*vh[1],q[k][2]*vh[0]-q[k][0]*vh[2],q[k][0]*vh[1]-q[k][1]*vh[0]};
  double h2=h[0]*h[0]+h[1]*h[1]+h[2]*h[2],al=2/r-v2; *a=1/al; *e=sqrt(fmax(0,1-h2*al)); *inc=acos(h[2]/sqrt(h2))*180/PI;}
int main(int argc,char**argv){
  double tmax=atof(argv[1])*1e6/TU_YR,mu1=atof(argv[2]),mu2=atof(argv[3]),a1=atof(argv[4]),a2=atof(argv[5]);long seed=atol(argv[6]);
  double dt=atof(argv[7])*2*PI,msm=atof(argv[8]);FILE*fo=fopen(argv[9],"w"); double egiant=atof(argv[10]), mug=mu1;
  srand48(seed); double A[NP]={0.7,1.0,1.9,a1,a2}; double mm[NP]={msm,msm,msm,mu1,mu2};
  const char*nm[NP]={"heisse Schw.","Gruenhafen","kalte Schw.","Riese1","Riese2"};
  double Mt=1,Vc[3]={0,0,0};
  double varpi1=2*PI*rnd();
  for(int k=0;k<NP;k++){m[k]=mm[k];double e=(k>=3)?egiant:0.005*rnd(),inc=(k==3?0.3:k==4?0.9:0.1+0.3*rnd())*PI/180;
    double Om=2*PI*rnd(),om=2*PI*rnd(); if(k==3)om=varpi1-Om; if(k==4)om=varpi1+PI-Om;
    el2cart(1+m[k],A[k],e,inc,om,Om,2*PI*rnd(),q[k],v[k]);Mt+=m[k];for(int c=0;c<3;c++)Vc[c]+=m[k]*v[k][c];}
  for(int c=0;c<3;c++)Vc[c]/=Mt;for(int k=0;k<NP;k++)for(int c=0;c<3;c++)v[k][c]-=Vc[c];
  long ns=(long)(tmax/dt); double emax[NP],emin[NP],amin[NP],amax[NP],imax[NP]; for(int k=0;k<NP;k++){emax[k]=0;emin[k]=9;amin[k]=1e9;amax[k]=0;imax[k]=0;}
  long every=(long)(ns/2000); if(every<1)every=1;
  fprintf(fo,"# t(Myr) dann je Koerper a e i (heisse Schw., Gruenhafen, kalte Schw., Riese1, Riese2), dann x y z von Gruenhafen\n# planets tmax=%g Myr mug=%g a=%g,%g dtfac=%g m_small=%g\n",atof(argv[1]),mug,a1,a2,atof(argv[7]),msm);
  for(long s=1;s<=ns;s++){
    kick(0.5*dt); double P[3]={0,0,0}; for(int k=0;k<NP;k++)for(int c=0;c<3;c++)P[c]+=m[k]*v[k][c];
    for(int k=0;k<NP;k++)for(int c=0;c<3;c++)q[k][c]+=0.5*dt*P[c];
    for(int k=0;k<NP;k++)kepler(1.0,q[k],v[k],dt);
    P[0]=P[1]=P[2]=0;for(int k=0;k<NP;k++)for(int c=0;c<3;c++)P[c]+=m[k]*v[k][c];
    for(int k=0;k<NP;k++)for(int c=0;c<3;c++)q[k][c]+=0.5*dt*P[c];
    kick(0.5*dt);
    if(s%every==0||s==ns){ for(int k=0;k<NP;k++){double a,e,i;elem(k,P,&a,&e,&i);
        if(e>emax[k])emax[k]=e;if(e<emin[k])emin[k]=e;if(a<amin[k])amin[k]=a;if(a>amax[k])amax[k]=a;if(i>imax[k])imax[k]=i;}
      if(s%(every*5)==0||s==ns){fprintf(fo,"%.5f",s*dt*TU_YR/1e6);for(int k=0;k<NP;k++){double a,e,i;elem(k,P,&a,&e,&i);fprintf(fo," %.5f %.5f %.3f",a,e,i);}fprintf(fo," %.9f %.9f %.9f\n",q[1][0],q[1][1],q[1][2]);fflush(fo);} }
  }
  fprintf(fo,"# ZUSAMMENFASSUNG (Min/Max ueber Lauf, 200 Stichproben)\n");
  for(int k=0;k<NP;k++)fprintf(fo,"# %s: a %.4f-%.4f  e %.4f-%.4f  imax %.2f deg\n",nm[k],amin[k],amax[k],emin[k],emax[k],imax[k]);
  fclose(fo);return 0;}
