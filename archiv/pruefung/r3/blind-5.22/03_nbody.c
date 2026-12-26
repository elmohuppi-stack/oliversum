// restricted N-body probe: star + 5 massive planets (Gruenhafen, hot sister, cold sister, 2 giants) full mutual, test particles feel all.
// Yoshida-4 symplectic (barycentric), dt in days. usage: nbody mode seed Npart Tyr dt_days
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define NP 6
static const double G=6.674e-9, a0=2.41e9, yr=3.15576e7;
double m[NP]={1.77e25,5.93e18,5.93e18,5.93e18,1.77e22,1.77e22};
double aa[NP]={0,1.0,0.7,1.9,4.25,7.5}, ee[NP]={0,0,0,0,0.03,0.03};
double x[NP][3],v[NP][3];
double rnd(){return rand()/(RAND_MAX+1.0);}
double gauss(){double u=rnd()+1e-12,w=rnd();return sqrt(-2*log(u))*cos(2*M_PI*w);}
void accel_pl(double acc[NP][3]){
 for(int i=0;i<NP;i++)for(int k=0;k<3;k++)acc[i][k]=0;
 for(int i=0;i<NP;i++)for(int j=i+1;j<NP;j++){double d[3],r2=0;for(int k=0;k<3;k++){d[k]=x[j][k]-x[i][k];r2+=d[k]*d[k];}
  double r=sqrt(r2),f=G/(r2*r);for(int k=0;k<3;k++){acc[i][k]+=f*m[j]*d[k];acc[j][k]-=f*m[i]*d[k];}}
}
static inline void acc_tp(const double*p,double*a){a[0]=a[1]=a[2]=0;
 for(int j=0;j<NP;j++){double d0=x[j][0]-p[0],d1=x[j][1]-p[1],d2=x[j][2]-p[2];double r2=d0*d0+d1*d1+d2*d2;double f=G*m[j]/(r2*sqrt(r2));a[0]+=f*d0;a[1]+=f*d1;a[2]+=f*d2;}}
int main(int argc,char**argv){
 int mode=atoi(argv[1]);srand(atoi(argv[2]));int N=atoi(argv[3]);double T=atof(argv[4])*yr,dt=atof(argv[5])*86400;
 double GM=G*m[0];
 // planets: circular/eccentric start in plane, random phase
 double mtot=0;
 for(int i=0;i<NP;i++){double a=aa[i]*a0,e=ee[i],ph=2*M_PI*rnd();
  if(i==0){for(int k=0;k<3;k++)x[i][k]=v[i][k]=0;continue;}
  double r=a*(1-e),vv=sqrt(GM*(1+e)/(a*(1-e)));x[i][0]=r*cos(ph);x[i][1]=r*sin(ph);x[i][2]=0;v[i][0]=-vv*sin(ph);v[i][1]=vv*cos(ph);v[i][2]=0;}
 // shift to barycentre
 double P[3]={0,0,0},X[3]={0,0,0};for(int i=0;i<NP;i++){mtot+=m[i];for(int k=0;k<3;k++){X[k]+=m[i]*x[i][k];P[k]+=m[i]*v[i][k];}}
 for(int i=0;i<NP;i++)for(int k=0;k<3;k++){x[i][k]-=X[k]/mtot;v[i][k]-=P[k]/mtot;}
 double (*px)[3]=malloc(N*sizeof(*px)),(*pv)[3]=malloc(N*sizeof(*pv));int*alive=malloc(N*sizeof(int)),*inenc=calloc(N,sizeof(int));
 double vesc=1116;
 for(int n=0;n<N;n++){alive[n]=1;double a,e,inc,Om=2*M_PI*rnd(),w=2*M_PI*rnd(),M0=2*M_PI*rnd();
  if(mode==0){a=(2.0+1.0*rnd())*a0;e=0.02+0.1*rnd();inc=0.1*rnd();}
  else if(mode==4){a=1.6*a0;e=0.5;inc=0.1;}
  else if(mode==3){a=(3+9*rnd())*a0;double q=(0.8+2.7*rnd())*a0;e=1-q/a;inc=0.15*sqrt(-2*log(rnd()+1e-12));}
  else if(mode==1||mode==2){ // ejecta from hot(2)/cold(3) sister
   int s=mode==1?2:3;double u=rnd()+1e-9,vl=vesc*fmin(pow(u,-1/1.5),4.0),vi=sqrt(fmax(vl*vl-vesc*vesc,0));
   double ct=2*rnd()-1,st=sqrt(1-ct*ct),ph=2*M_PI*rnd();double vx=v[s][0]+vi*st*cos(ph),vy=v[s][1]+vi*st*sin(ph),vz=vi*ct;
   px[n][0]=x[s][0];px[n][1]=x[s][1];px[n][2]=x[s][2];pv[n][0]=vx;pv[n][1]=vy;pv[n][2]=vz;continue;}
  // Kepler solve
  double E=M0;for(int it=0;it<50;it++)E=M0+e*sin(E);
  double xp=a*(cos(E)-e),yp=a*sqrt(1-e*e)*sin(E),n_=sqrt(GM/(a*a*a)),vxp=-a*n_*sin(E)/(1-e*cos(E)),vyp=a*n_*sqrt(1-e*e)*cos(E)/(1-e*cos(E));
  double cO=cos(Om),sO=sin(Om),cw=cos(w),sw=sin(w),ci=cos(inc),si=sin(inc);
  double R11=cO*cw-sO*sw*ci,R12=-cO*sw-sO*cw*ci,R21=sO*cw+cO*sw*ci,R22=-sO*sw+cO*cw*ci,R31=sw*si,R32=cw*si;
  px[n][0]=R11*xp+R12*yp;px[n][1]=R21*xp+R22*yp;px[n][2]=R31*xp+R32*yp;pv[n][0]=R11*vxp+R12*vyp;pv[n][1]=R21*vxp+R22*vyp;pv[n][2]=R31*vxp+R32*vyp;}
 const double w1=1/(2-cbrt(2.0)),w0=-cbrt(2.0)*w1;double c[4]={w1/2,(w0+w1)/2,(w0+w1)/2,w1/2},d[3]={w1,w0,w1};
 double RS=1.6e7,rmin_keep=0.3*a0;long steps=(long)(T/dt);long out=steps/200;
 long ncross_G=0;double acc[NP][3],a3[3];
 for(long s=0;s<steps;s++){
  for(int st=0;st<4;st++){
   // drift c
   for(int i=0;i<NP;i++)for(int k=0;k<3;k++)x[i][k]+=c[st]*dt*v[i][k];
   for(int n=0;n<N;n++)if(alive[n])for(int k=0;k<3;k++)px[n][k]+=c[st]*dt*pv[n][k];
   if(st<3){accel_pl(acc);for(int i=0;i<NP;i++)for(int k=0;k<3;k++)v[i][k]+=d[st]*dt*acc[i][k];
    for(int n=0;n<N;n++)if(alive[n]){acc_tp(px[n],a3);for(int k=0;k<3;k++)pv[n][k]+=d[st]*dt*a3[k];}}
  }
  double t=(s+1)*dt/yr;
  for(int n=0;n<N;n++)if(alive[n]){
   double r2=0;for(int k=0;k<3;k++){double dx=px[n][k]-x[0][k];r2+=dx*dx;}double r=sqrt(r2);
   if(r>150*a0){alive[n]=0;printf("X %d %.1f ej\n",n,t);continue;}
   if(r<rmin_keep){alive[n]=0;printf("X %d %.1f in\n",n,t);continue;}
   for(int pl=1;pl<4;pl++){double d2=0,vr2=0;for(int k=0;k<3;k++){double dx=px[n][k]-x[pl][k],dv=pv[n][k]-v[pl][k];d2+=dx*dx;vr2+=dv*dv;}
    double dd=sqrt(d2);int bit=1<<pl;
    if(dd<0.01*a0){ if(!(inenc[n]&bit)){inenc[n]|=bit;printf("E %d %.2f pl%d d=%.3e vrel=%.0f\n",n,t,pl,dd,sqrt(vr2));} }
    else if(dd>0.012*a0)inenc[n]&=~bit;}
  }
  if(out&&s%out==0){ } }
 // final elements
 for(int n=0;n<N;n++)if(alive[n]){double r2=0,v2=0,hx,hy,hz;double X0=px[n][0]-x[0][0],Y0=px[n][1]-x[0][1],Z0=px[n][2]-x[0][2],U0=pv[n][0]-v[0][0],V0=pv[n][1]-v[0][1],W0=pv[n][2]-v[0][2];
  r2=X0*X0+Y0*Y0+Z0*Z0;v2=U0*U0+V0*V0+W0*W0;hx=Y0*W0-Z0*V0;hy=Z0*U0-X0*W0;hz=X0*V0-Y0*U0;double h2=hx*hx+hy*hy+hz*hz;
  double a=1/(2/sqrt(r2)-v2/GM);double e=sqrt(fmax(1-h2/(GM*a),0));printf("F %d a=%.3f e=%.3f i=%.3f\n",n,a/a0,e,acos(hz/sqrt(h2)));}
 return 0;}
