// Motor de Chess 73. El mismo archivo sirve para WebAssembly (navegador) y para nativo (pruebas y análisis).
typedef unsigned long long u64; typedef unsigned int u32; typedef signed char i8; typedef short i16; typedef unsigned char u8;
#ifdef __wasm__
#define API(n) __attribute__((export_name(#n)))
__attribute__((import_module("e"),import_name("now"))) double now(void);
void *memset(void *d,int c,unsigned long n){u8*p=d;while(n--)*p++=c;return d;}
void *memcpy(void *d,const void *s,unsigned long n){u8*p=d;const u8*q=s;while(n--)*p++=*q++;return d;}
#else
#define API(n)
#include <string.h>
#include <time.h>
static double now(void){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec*1e3+t.tv_nsec/1e6;}
#endif
#define MATE 30000
#define MAXP 1024
enum{P=1,N,B,R,Q,K};
static const int NM[8]={-33,-31,-18,-14,14,18,31,33},AL[8]={-17,-15,15,17,-16,-1,1,16};
static u8 bd[128];static int ks[2],side,cas,ep,half_,ply0;static u64 key;
typedef struct{int m;u8 cap;u8 cas;short ep;short half;u64 key;int mg,eg;}Un;static Un st[MAXP+128];static int sp;
static int mg_,eg_,ph_;static u64 Z[16][128],ZS,ZC[16],ZE[128];static u8 CM[128];
static u64 rs=88172645463325252ULL;static u64 rnd(void){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return rs;}
static double rf(void){return (rnd()>>11)/9007199254740992.0;}
// tablas de casillas (a8 primero), medio juego y final
static const i16 VM[7]={0,82,337,365,477,1025,0},VE[7]={0,94,281,297,512,936,0};
static const i16 TM[7][64]={{0},
{0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0},
{-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23},
{-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21},
{32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26},
{-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50},
{-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14}};
static const i16 TE[7][64]={{0},
{0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0},
{-58,-38,-13,-28,-31,-27,-63,-99,-25,-8,-25,-2,-9,-25,-24,-52,-24,-20,10,9,-1,-9,-19,-41,-17,3,22,22,22,11,8,-18,-18,-6,16,25,16,17,4,-18,-23,-3,-1,15,10,-3,-20,-22,-42,-20,-10,-5,-2,-20,-23,-44,-29,-51,-23,-15,-22,-18,-50,-64},
{-14,-21,-11,-8,-7,-9,-17,-24,-8,-4,7,-12,-3,-13,-4,-14,2,-8,0,-1,-2,6,0,4,-3,9,12,9,14,10,3,2,-6,3,13,19,7,10,-3,-9,-12,-3,8,10,13,3,-7,-15,-14,-18,-7,-1,4,-9,-15,-27,-23,-9,-23,-5,-9,-16,-5,-17},
{13,10,18,15,12,12,8,5,11,13,13,11,-3,3,8,3,7,7,7,5,4,-3,-5,-3,4,3,13,1,2,1,-1,2,3,5,8,4,-5,-6,-8,-11,-4,0,-5,-1,-7,-12,-8,-16,-6,-6,0,2,-9,-9,-11,-3,-9,2,3,-1,-5,-13,4,-20},
{-9,22,22,27,27,19,10,20,-17,20,32,41,58,25,30,0,-20,6,9,49,47,35,19,9,3,22,24,45,57,40,57,36,-18,28,19,47,31,34,39,23,-16,-27,15,6,9,17,10,5,-22,-23,-30,-16,-16,-23,-36,-32,-33,-28,-22,-43,-5,-32,-20,-41},
{-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43}};
static i16 MG[16][128],EG[16][128];static const int PH[7]={0,0,1,1,2,4,0},SV[7]={0,100,320,330,500,950,20000};
#define OFF(s) ((s)&0x88)
static void put(int p,int s){bd[s]=p;key^=Z[p][s];int g=p<8?1:-1;mg_+=g*MG[p][s];eg_+=g*EG[p][s];ph_+=PH[p&7];}
static void rem(int s){int p=bd[s];key^=Z[p][s];int g=p<8?1:-1;mg_-=g*MG[p][s];eg_-=g*EG[p][s];ph_-=PH[p&7];bd[s]=0;}
static int inited;static int lmr[64][64];
static void init(void){if(inited)return;inited=1;for(int i=0;i<16;i++){for(int j=0;j<128;j++)Z[i][j]=rnd();ZC[i]=rnd();}for(int j=0;j<128;j++)ZE[j]=rnd();ZS=rnd();
  memset(CM,15,128);CM[116]=12;CM[4]=3;CM[119]=14;CM[112]=13;CM[7]=11;CM[0]=7;
  for(int k=1;k<7;k++)for(int s=0;s<120;s++){if(OFF(s)){s+=7;continue;}int i=(s>>4)*8+(s&7),j=(7-(s>>4))*8+(s&7);MG[k][s]=VM[k]+TM[k][i];MG[k+8][s]=VM[k]+TM[k][j];EG[k][s]=VE[k]+TE[k][i];EG[k+8][s]=VE[k]+TE[k][j];}
  for(int d=1;d<64;d++)for(int n=1;n<64;n++){int l=0,x=d*n;while(x>1){x=x*10/22;l++;}lmr[d][n]=d>2&&n>2?(l+1)/3+(n>12):0;}}
static int att(int s,int by){int a=by?-15:15,b=by?-17:17,t=s+a;if(!OFF(t)&&bd[t]==P+by)return 1;t=s+b;if(!OFF(t)&&bd[t]==P+by)return 1;
  for(int i=0;i<8;i++){t=s+NM[i];if(!OFF(t)&&bd[t]==N+by)return 1;}
  for(int i=0;i<8;i++){int d=AL[i],sl=(i<4?B:R)+by;t=s+d;if(OFF(t))continue;if(bd[t]==K+by)return 1;while(!OFF(t)){int p=bd[t];if(p){if(p==sl||p==Q+by)return 1;break;}t+=d;}}return 0;}
static int chk(void){return att(ks[side>>3],side^8);}
API(newgame) void newgame(void){init();memset(bd,0,128);key=0;mg_=eg_=ph_=0;static const u8 bk[8]={R,N,B,Q,K,B,N,R};for(int i=0;i<8;i++){put(bk[i]+8,i);put(P+8,16+i);put(P,96+i);put(bk[i],112+i);}ks[0]=116;ks[1]=4;side=0;cas=15;ep=-1;half_=0;sp=0;key^=ZC[15];}
// jugada: de | a<<7 | corona<<14 | tipo<<17 (1 al paso, 2 enroque, 4 doble)
static int gen(int*o,int cap){int n=0,op=side^8;for(int s=0;s<120;s++){if(OFF(s)){s+=7;continue;}int p=bd[s];if(!p||(p&8)!=side)continue;int k=p&7;
  if(k==P){int d=side?16:-16,r=s>>4,last=side?6:1,t=s+d;if(!bd[t]){if(r==last){o[n++]=s|t<<7|Q<<14;if(!cap){o[n++]=s|t<<7|N<<14;o[n++]=s|t<<7|R<<14;o[n++]=s|t<<7|B<<14;}}else if(!cap){o[n++]=s|t<<7;if(r==(side?1:6)&&!bd[t+d])o[n++]=s|(t+d)<<7|4<<17;}}
    for(int e=-1;e<2;e+=2){t=s+d+e;if(OFF(t))continue;int c=bd[t];if(c&&(c&8)==op){if(r==last){o[n++]=s|t<<7|Q<<14;o[n++]=s|t<<7|N<<14;if(!cap){o[n++]=s|t<<7|R<<14;o[n++]=s|t<<7|B<<14;}}else o[n++]=s|t<<7;}else if(t==ep)o[n++]=s|t<<7|1<<17;}}
  else if(k==N||k==K){const int*D=k==N?NM:AL;for(int i=0;i<8;i++){int t=s+D[i];if(OFF(t))continue;int c=bd[t];if(c?(c&8)==op:!cap)o[n++]=s|t<<7;}
    if(k==K&&!cap){int q=side?cas>>2:cas;if((q&3)&&!att(s,op)){if((q&1)&&!bd[s+1]&&!bd[s+2]&&!att(s+1,op))o[n++]=s|(s+2)<<7|2<<17;if((q&2)&&!bd[s-1]&&!bd[s-2]&&!bd[s-3]&&!att(s-1,op))o[n++]=s|(s-2)<<7|2<<17;}}}
  else{int a=k==R?4:0,b=k==B?4:8;for(int i=a;i<b;i++){int t=s+AL[i];while(!OFF(t)){int c=bd[t];if(c){if((c&8)==op)o[n++]=s|t<<7;break;}if(!cap)o[n++]=s|t<<7;t+=AL[i];}}}}return n;}
static void undo(void);
static int make(int m){int f=m&127,t=m>>7&127,pr=m>>14&7,fl=m>>17,p=bd[f],c=bd[t];Un*u=&st[sp++];u->m=m;u->cap=c;u->cas=cas;u->ep=ep;u->half=half_;u->key=key;u->mg=mg_;u->eg=eg_;
  if(c)rem(t);rem(f);put(pr?pr|side:p,t);if(fl==1){rem(t+(side?-16:16));c=1;}if(fl==2){int a=t>f?t+1:t-2,b=t>f?t-1:t+1,r=bd[a];rem(a);put(r,b);}
  if((p&7)==K)ks[side>>3]=t;if(ep>=0)key^=ZE[ep];ep=-1;if(fl==4){int o=(side^8)+P,e=(f+t)>>1;if((!OFF(t-1)&&bd[t-1]==o)||(!OFF(t+1)&&bd[t+1]==o)){ep=e;key^=ZE[e];}}
  key^=ZC[cas];cas&=CM[f]&CM[t];key^=ZC[cas];half_=c||(p&7)==P?0:half_+1;side^=8;key^=ZS;if(att(ks[side?0:1],side)){undo();return 0;}return 1;}
static void undo(void){Un*u=&st[--sp];int m=u->m,f=m&127,t=m>>7&127,fl=m>>17;side^=8;int q=bd[t],p=q;if(m>>14&7)p=P|side;ph_-=PH[q&7];ph_+=PH[p&7];bd[f]=p;bd[t]=u->cap;ph_+=PH[u->cap&7];if((p&7)==K)ks[side>>3]=f;
  if(fl==1)bd[t+(side?-16:16)]=(side^8)|P;if(fl==2){int a=t>f?t+1:t-2,b=t>f?t-1:t+1;bd[a]=bd[b];bd[b]=0;}cas=u->cas;ep=u->ep;half_=u->half;key=u->key;mg_=u->mg;eg_=u->eg;}
static void nul(void){Un*u=&st[sp++];u->m=0;u->cap=0;u->cas=cas;u->ep=ep;u->half=half_;u->key=key;u->mg=mg_;u->eg=eg_;if(ep>=0)key^=ZE[ep];ep=-1;half_=0;side^=8;key^=ZS;}
static void unnul(void){Un*u=&st[--sp];side^=8;ep=u->ep;half_=u->half;key=u->key;}
static int reps(void){int n=1;for(int i=sp-2;i>=0&&i>=sp-half_;i-=2)if(st[i].key==key)n++;return n;}
static int legal(int*o){int l[256],n=gen(l,0),c=0;for(int i=0;i<n;i++)if(make(l[i])){undo();o[c++]=l[i];}return c;}
// ---- evaluación
static int kz(int k,int s){int a=(k>>4)-(s>>4),b=(k&7)-(s&7);if(a<0)a=-a;if(b<0)b=-b;return a>b?a:b;}
static int insuf(void){int n=0;for(int s=0;s<120;s++){if(OFF(s)){s+=7;continue;}int k=bd[s]&7;if(!k||k==K)continue;if(k==P||k>B)return 0;n++;}return n<2;}
static const int PSM[8]={0,90,60,35,18,8,4,0},PSE[8]={0,150,105,65,38,20,10,0},ATW[7]={0,0,22,20,36,70,0};
static int eval(void){int m=mg_,e=eg_;i8 wf[10]={0},bf[10]={0},wm[10],bm[10];for(int i=0;i<10;i++){wm[i]=0;bm[i]=7;}int wb=0,bb=0,atk[2]={0,0},atn[2]={0,0};
  for(int s=16;s<112;s++){if(OFF(s)){s+=7;continue;}int p=bd[s],f=(s&7)+1,r=s>>4;if(p==P){wf[f]++;if(r>wm[f])wm[f]=r;}else if(p==P+8){bf[f]++;if(r<bm[f])bm[f]=r;}}
  for(int s=0;s<120;s++){if(OFF(s)){s+=7;continue;}int p=bd[s];if(!p)continue;int k=p&7,w=p<8,g=w?1:-1,f=(s&7)+1,r=s>>4,x=0,y=0,ek=ks[w],op=w?8:0;
    if(k==P){i8*o=w?wf:bf;if(o[f]>1){x-=6;y-=16;}int iso=!o[f-1]&&!o[f+1];if(iso){x-=12;y-=12;}
      int d=w?16:-16,sup=(!OFF(s+d-1)&&bd[s+d-1]==p)||(!OFF(s+d+1)&&bd[s+d+1]==p),pha=(!OFF(s-1)&&bd[s-1]==p)||(!OFF(s+1)&&bd[s+1]==p);if(sup){x+=10;y+=8;}else if(pha){x+=5;y+=4;}
      int ps=w?(!bf[f]||bm[f]>r)&&(!bf[f-1]||bm[f-1]>=r)&&(!bf[f+1]||bm[f+1]>=r):(!wf[f]||wm[f]<r)&&(!wf[f-1]||wm[f-1]<=r)&&(!wf[f+1]||wm[f+1]<=r);
      if(ps){int a=w?r:7-r;x+=PSM[a]/2;y+=PSE[a];if(a<5){int q=s-d;y+=(kz(ek,q)-kz(ks[!w],q))*(6-a)*3;if(bd[q])y-=PSE[a]/4;if(sup)y+=PSE[a]/5;}}
    }else if(k==N){int c=0;for(int i=0;i<8;i++){int t=s+NM[i];if(OFF(t))continue;if(!(bd[t]&&(bd[t]&8)==(p&8)))c++;if(kz(ek,t)<2){atk[w]+=ATW[N];}}x+=(c-4)*5;y+=(c-4)*5;if(kz(ek,s)<4)atn[w]++;
      int d=w?16:-16;if((w?r<5&&r>1:r>2&&r<6)&&((!OFF(s+d-1)&&bd[s+d-1]==(p&8)+P)||(!OFF(s+d+1)&&bd[s+d+1]==(p&8)+P))&&!(w?bf:wf)[f-1]&&!(w?bf:wf)[f+1]){x+=18;y+=10;}
    }else if(k==B||k==R||k==Q){int c=0,hit=0,a=k==R?4:0,b=k==B?4:8;for(int i=a;i<b;i++){int t=s+AL[i];while(!OFF(t)){c++;if(kz(ek,t)<2)hit++;int z=bd[t];if(z){if((z&7)==Q&&k==R&&(z&8)==(p&8)){t+=AL[i];continue;}break;}t+=AL[i];}}
      if(hit){atk[w]+=ATW[k]*(hit>3?3:hit)/2;atn[w]++;}
      if(k==B){x+=(c-6)*5;y+=(c-6)*5;if(w)wb++;else bb++;}else if(k==R){x+=(c-7)*2;y+=(c-7)*5;if(!(w?wf:bf)[f]){x+=(w?bf:wf)[f]?14:30;y+=8;}if(r==(w?1:6)&&(ek>>4)==(w?0:7)){x+=12;y+=24;}}else{x+=(c-13);y+=(c-13)*3;}
    }else if(k==K){i8*o=w?wf:bf;int d=w?-16:16,sh=0;for(int q=-1;q<2;q++){int a=f+q;if(a<1||a>8)continue;int t=s+d+q;if(!OFF(t)&&bd[t]==(p&8)+P)sh+=14;else if(!OFF(t+d)&&bd[t+d]==(p&8)+P)sh+=7;if(!o[a])sh-=16;}x+=sh;}
    m+=g*x;e+=g*y;(void)op;}
  if(wb>1){m+=28;e+=50;}if(bb>1){m-=28;e-=50;}
  // atk[1]: ataques de las blancas contra el rey negro
  for(int i=0;i<2;i++){int a=atk[i];if(atn[i]<2)a/=4;a=a*a/220;if(a>420)a=420;if(i)m+=a;else m-=a;}
  int ph=ph_>24?24:ph_,v=(m*ph+e*(24-ph))/24;if(half_>40)v=v*(140-half_)/100;
  return (side?-v:v)+12;}
// ---- cambio de piezas (SEE)
static int lva(int s,int by,int*from){int a=by?-15:15,b=by?-17:17,t=s+a;if(!OFF(t)&&bd[t]==P+by){*from=t;return P;}t=s+b;if(!OFF(t)&&bd[t]==P+by){*from=t;return P;}
  for(int i=0;i<8;i++){t=s+NM[i];if(!OFF(t)&&bd[t]==N+by){*from=t;return N;}}int best=9;
  for(int i=0;i<8;i++){t=s+AL[i];int st1=1;while(!OFF(t)){int p=bd[t];if(p){if((p&8)==by){int k=p&7;if((k==(i<4?B:R)||k==Q||(k==K&&st1))&&k<best){best=k;*from=t;}}break;}st1=0;t+=AL[i];}}return best<9?best:0;}
static int see(int m){int f=m&127,t=m>>7&127,g[34],n=0,sd=side,cap[34],fr[34],k=bd[f]&7,own=bd[f];if((m>>17)==2)return 0;g[0]=SV[bd[t]&7]+((m>>17)==1?100:0);if(m>>14&7){g[0]+=SV[m>>14&7]-100;k=m>>14&7;}int ot=bd[t];bd[f]=0;bd[t]=own;sd^=8;fr[0]=f;cap[0]=own;
  while(n<31){int q,z=lva(t,sd,&q);if(!z)break;n++;g[n]=SV[k]-g[n-1];fr[n]=q;cap[n]=bd[q];if(z==K){int u,o=bd[q];bd[q]=0;int h=lva(t,sd^8,&u);bd[q]=o;if(h){n--;break;}}k=z;bd[q]=0;sd^=8;}
  for(int i=1;i<=n;i++)bd[fr[i]]=cap[i];bd[f]=own;bd[t]=ot;while(n>0){int x=-g[n];if(x<g[n-1])g[n-1]=x;n--;}return g[0];}
// ---- búsqueda
#ifdef __wasm__
#define TB 19
#else
#define TB 20
#endif
typedef struct{u32 k;int m;i16 v,e;u8 d,f;i16 pad;}TT;static TT tt[1<<TB];static int kil[128][2],his[16][128],cm_[16][128],evs[128];static u64 nodes,maxn;static double tl;static int stop,rootm,rootx,excl;
API(clear) void clear(void){memset(tt,0,sizeof tt);memset(his,0,sizeof his);memset(kil,0,sizeof kil);memset(cm_,0,sizeof cm_);}
static int qs(int a,int b,int p){if(!(++nodes&2047)&&(now()>tl))stop=1;if(nodes>maxn)stop=1;if(stop)return 0;int c=p<100&&chk(),best=-MATE+p,ev=0;if(p>110)return eval();if(!c){ev=best=eval();if(best>=b)return best;if(best>a)a=best;}
  int l[256],s[256],n=gen(l,!c),ln=0;for(int i=0;i<n;i++){int cp=bd[l[i]>>7&127]&7;s[i]=cp?cp*1000-(bd[l[i]&127]&7):(l[i]>>14&7)?5000:his[bd[l[i]&127]][l[i]>>7&127]/64-9000;}
  for(int i=0;i<n;i++){int b2=i;for(int j=i+1;j<n;j++)if(s[j]>s[b2])b2=j;int m=l[b2];l[b2]=l[i];s[b2]=s[i];
    if(!c){if(!(m>>14&7)&&ev+SV[bd[m>>7&127]&7]+180<=a&&(m>>17)!=1)continue;if(see(m)<0)continue;}
    if(!make(m))continue;ln++;int v=-qs(-b,-a,p+1);undo();if(stop)return 0;if(v>best){best=v;if(v>a){a=v;if(v>=b)break;}}}
  return best;}
static int ab(int d,int a,int b,int p,int nn){if(p){if(half_>99||reps()>1)return 0;if(half_&&ph_<3&&insuf())return 0;int x=-MATE+p,y=MATE-p-1;if(a<x)a=x;if(b>y)b=y;if(a>=b)return a;}
  int c=chk();if(c&&p<90)d++;if(d<=0||p>100)return qs(a,b,p);if(!(++nodes&2047)&&now()>tl)stop=1;if(nodes>maxn)stop=1;if(stop)return 0;
  int pv=b-a>1,tm=0;TT*h=&tt[key&((1<<TB)-1)];u32 hk=key>>32;int hit=h->k==hk&&h->d;
  if(hit){tm=h->m;if(p&&!pv&&h->d>=d){int v=h->v;if(v>29000)v-=p;else if(v<-29000)v+=p;if(h->f==0||(h->f==1&&v>=b)||(h->f==2&&v<=a))return v;}}
  int ev=c?-MATE:hit?h->e:eval();evs[p]=ev;int imp=!c&&p>1&&ev>evs[p-2];
  if(!pv&&!c&&p&&!excl){if(d<7&&ev-(80*d-(imp?60:0))>=b&&ev<9000)return ev;if(d<4&&ev+220*d<a){int v=qs(a,b,p);if(v<a)return v;}
    if(nn&&d>2&&ev>=b&&ph_-0){int z=0;for(int s=0;s<120&&!z;s++){if(OFF(s)){s+=7;continue;}int q=bd[s];if(q&&(q&8)==side&&(q&7)>P&&(q&7)<K)z=1;}if(z){int r=3+d/4+((ev-b)>200);nul();int v=-ab(d-1-r,-b,-b+1,p+1,0);unnul();if(stop)return 0;if(v>=b)return v>29000?b:v;}}}
  if(!tm&&d>5)d--;
  int l[256],s[256],n=gen(l,0),pm=sp?st[sp-1].m:0,cmv=pm?cm_[bd[pm>>7&127]][pm>>7&127]:0;
  for(int i=0;i<n;i++){int m=l[i],cp=bd[m>>7&127]&7;if((m>>17)==1)cp=P;if(m==tm)s[i]=1<<30;else if(cp||(m>>14&7)==Q)s[i]=(see(m)>=0?1<<28:-(1<<28))+cp*1000-(bd[m&127]&7)+((m>>14&7)?4000:0);else if(m==kil[p][0])s[i]=(1<<27)+2;else if(m==kil[p][1])s[i]=(1<<27)+1;else if(m==cmv)s[i]=1<<27;else s[i]=his[bd[m&127]][m>>7&127];}
  int best=-MATE*2,bm=0,ln=0,a0=a,tq[64],nq=0;
  for(int i=0;i<n;i++){int k=i;for(int j=i+1;j<n;j++)if(s[j]>s[k])k=j;int m=l[k],sc=s[k];l[k]=l[i];s[k]=s[i];if(!p&&m==excl)continue;int q=!(bd[m>>7&127])&&!(m>>14&7)&&(m>>17)!=1;
    if(p&&best>-29000&&!c){if(q&&d<6&&ln>3+d*d+(imp?d*d:0)&&!pv)continue;if(q&&d<7&&ev+90+90*d<=a&&!pv&&ln>0)continue;if(d<6&&sc<0&&!q&&see(m)<-90*d)continue;}
    if(!make(m))continue;ln++;int gc=chk(),v,r=0;if(q&&!c&&d>2&&ln>2){r=lmr[d>63?63:d][ln>63?63:ln];if(gc)r--;if(pv)r--;if(!imp)r++;if(sc>=1<<27)r--;r-=his[bd[m>>7&127]][m>>7&127]/9000;if(r<0)r=0;if(r>d-2)r=d-2;}
    if(ln==1)v=-ab(d-1,-b,-a,p+1,1);else{v=-ab(d-1-r,-a-1,-a,p+1,1);if(v>a&&r)v=-ab(d-1,-a-1,-a,p+1,1);if(v>a&&v<b)v=-ab(d-1,-b,-a,p+1,1);}undo();if(stop)return 0;
    if(v>best){best=v;bm=m;if(!p)rootm=m;if(v>a){a=v;if(v>=b){if(q){if(kil[p][0]!=m){kil[p][1]=kil[p][0];kil[p][0]=m;}if(pm)cm_[bd[pm>>7&127]][pm>>7&127]=m;int bo=d*d*8;if(bo>1600)bo=1600;int*z=&his[bd[m&127]][m>>7&127];*z+=bo-*z*bo/16384;for(int j=0;j<nq;j++){z=&his[bd[tq[j]&127]][tq[j]>>7&127];*z-=bo+*z*bo/16384;}}break;}}}
    if(q&&nq<64)tq[nq++]=m;}
  if(!ln)return c?-MATE+p:excl&&!p?-MATE:0;
  if(!(excl&&!p)){int v=best;if(v>29000)v+=p;else if(v<-29000)v-=p;h->k=hk;h->m=bm?bm:tm;h->v=v;h->e=c?0:ev;h->d=d>250?250:d;h->f=best>=b?1:best<=a0?2:0;if(c)h->e=eval();}return best;}
static int out[16];// jugada, valor, profundidad, segunda jugada, valor de la segunda
API(outp) int*outp(void){return out;}
static void iter(double ms,u64 mn,int md){double t0=now();tl=t0+ms;maxn=mn;nodes=0;stop=0;memset(kil,0,sizeof kil);int l[256],n=legal(l),best=0,val=0,dd=0;for(int i=0;i<n;i++)if(l[i]!=excl){best=l[i];break;}if(!best){out[0]=0;out[1]=-MATE;out[2]=0;return;}
  for(int i=0;i<2048;i++)((int*)his)[i]/=2;
  for(int d=1;d<=md;d++){int a=-MATE,b=MATE,w=25;if(d>5){a=val-w;b=val+w;}int v;for(;;){rootm=0;v=ab(d,a,b,0,0);if(stop)break;if(v<=a&&a>-MATE){a=v-w*4>-MATE?v-w*4:-MATE;w*=4;}else if(v>=b&&b<MATE){b=v+w*4<MATE?v+w*4:MATE;w*=4;}else break;}
    if(stop){if(rootm&&d>1){best=rootm;}break;}if(rootm)best=rootm;val=v;dd=d;if((val>29000||val<-29000)&&d>8)break;if(now()-t0>ms*.55)break;if(n==1&&d>7)break;}
  out[0]=best;out[1]=val;out[2]=dd;}
API(think) int think(double ms,int second){excl=0;iter(ms,1ULL<<60,60);if(second){int m=out[0],v=out[1],d=out[2];int l[256];if(legal(l)<2){out[3]=0;out[4]=-32000;return m;}excl=m;iter(ms*.5,1ULL<<60,d>2?d-1:2);excl=0;out[3]=out[0];out[4]=out[1];out[0]=m;out[1]=v;out[2]=d;}return out[0];}
API(thinkn) int thinkn(double n,int second){excl=0;iter(4000,(u64)n,60);if(second){int m=out[0],v=out[1],d=out[2];int l[256];if(legal(l)<2){out[3]=0;out[4]=-32000;return m;}excl=m;iter(4000,(u64)(n*.5),d>2?d-1:2);excl=0;out[3]=out[0];out[4]=out[1];out[0]=m;out[1]=v;out[2]=d;}return out[0];}
API(count) double count(void){return (double)nodes;}
API(seed) void seed(double x){rs^=(u64)(x*1e6)*0x9E3779B97F4A7C15ULL;if(!rs)rs=1;rnd();rnd();}
API(push) int push(int f,int t,int pr){int l[256],n=gen(l,0);for(int i=0;i<n;i++)if((l[i]&127)==f&&(l[i]>>7&127)==t&&(l[i]>>14&7)==pr)return make(l[i])&&sp<MAXP;return 0;}
// ---- jugar como una persona: N nodos por jugada candidata, ruido y despistes. cap: tope de ventaja (robot adaptativo)
static double gs(void){return (rf()+rf()+rf()+rf()-2)*1.7;}
API(human) int human(double nn,double sig,double miss,int cap){excl=0;int l[256],n=legal(l);if(n<1)return 0;if(n==1)return out[0]=l[0];double ms=3000;u64 N0=(u64)nn;
  int sc[256],last=sp?st[sp-1].m:0,lc=sp?st[sp-1].cap:0;double t0=now();static TT*dummy;(void)dummy;
  // valor aproximado de todas y luego búsqueda completa de las prometedoras
  for(int i=0;i<n;i++){make(l[i]);tl=t0+ms;maxn=1<<14;nodes=0;stop=0;sc[i]=-qs(-MATE,MATE,1);undo();}
  for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(sc[j]>sc[i]){int x=sc[i];sc[i]=sc[j];sc[j]=x;x=l[i];l[i]=l[j];l[j]=x;}
  int mar=(int)(sig*2.6)+70,top=-MATE;double best=-1e18;int bm=l[0];int c0=chk();
  int D=1;u64 used=0;if(N0>200){// reparte los nodos por profundidad
    int v[256];for(int i=0;i<n;i++)v[i]=sc[i];for(int d=2;d<40;d++){int t=-MATE,ok=1;int w[256];for(int i=0;i<n;i++){w[i]=v[i];if(v[i]<(i?t:MATE)-mar-300&&d>2){w[i]=v[i];continue;}make(l[i]);tl=t0+ms;maxn=N0>used?N0-used:1;nodes=0;stop=0;int lo=t-mar;if(lo<-MATE)lo=-MATE;int x=-ab(d-1,-MATE,-lo,1,1);used+=nodes;undo();if(stop){ok=0;break;}w[i]=x;if(x>t)t=x;}
      if(!ok)break;for(int i=0;i<n;i++)v[i]=w[i];for(int i=1;i<n;i++){int x=v[i],m=l[i],j=i-1;while(j>=0&&v[j]<x){v[j+1]=v[j];l[j+1]=l[j];j--;}v[j+1]=x;l[j+1]=m;}D=d;if(used>=N0||now()-t0>ms||v[0]>29000)break;}
    for(int i=0;i<n;i++)sc[i]=v[i];}
  for(int i=0;i<n;i++)if(sc[i]>top)top=sc[i];
  for(int i=0;i<n;i++){int m=l[i],rec=lc&&(last>>7&127)==(m>>7&127),cp=bd[m>>7&127];if(!rec&&!c0&&rf()<(cp?miss*.5:miss))continue;double v=sc[i];if(cap&&v>cap&&sp<90)v=cap+(v-cap)*.04;if(v>2500)v=2500+(v-2500)*.2;v+=gs()*sig;if(rec)v+=sig*.15;if(v>best){best=v;bm=m;}}
  out[0]=bm;out[1]=top;out[2]=D;return bm;}
#ifndef __wasm__
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static u64 perft(int d){if(!d)return 1;int l[256],n=gen(l,0);u64 c=0;for(int i=0;i<n;i++)if(make(l[i])){c+=perft(d-1);undo();}return c;}
static char*uc(int m,char*o){if(!m){strcpy(o,"-");return o;}int f=m&127,t=m>>7&127;o[0]='a'+(f&7);o[1]='8'-(f>>4);o[2]='a'+(t&7);o[3]='8'-(t>>4);o[4]=" pnbrq"[m>>14&7];if(o[4]==' ')o[4]=0;o[5]=0;return o;}
static int pu(const char*u){int pr=0;if(u[4]>='a'){const char*z="  nbrq";pr=(int)(strchr(z,u[4])-z);}return push(('8'-u[1])*16+u[0]-'a',('8'-u[3])*16+u[2]-'a',pr);}
typedef struct{double n,s,m;}Lv;static int play(Lv*L){return L->n<0?think(-L->n,0):L->s<0?thinkn(L->n,0):human(L->n,L->s,L->m,0);}
int main(int c,char**v){init();char o[8];
  if(c>1&&!strcmp(v[1],"perft")){newgame();u64 x=perft(5);printf("%llu %s\n",x,x==4865609?"OK":"MAL");const char*k="e2e4 a7a6 e4e5 d7d5";(void)k;newgame();clear();think(1000,1);printf("inicio %s cp %d prof %d nps %.0f segunda %d\n",uc(out[0],o),out[1],out[2],nodes/0.5,out[4]);return 0;}
  if(c>1&&!strcmp(v[1],"an")){double ms=atof(v[2]);char line[8192];while(fgets(line,sizeof line,stdin)){newgame();clear();char*mv[1024];int n=0;for(char*q=strtok(line," \n");q;q=strtok(0," \n"))mv[n++]=q;for(int i=0;i<=n;i++){int l[256];if(!legal(l))printf("%d - -32000 %s",chk()?(side?10000:-10000):0,i<n?"?":"");else{think(ms,1);int g=side?-1:1,a=out[1],b=out[4];if(a>29000)a=10000;if(a<-29000)a=-10000;if(b>29000)b=10000;if(b<-29000&&b>-32000)b=-10000;printf("%d %s %d ",g*a,uc(out[0],o),b==-32000?b:g*b);}if(i<n){if(!pu(mv[i])){printf("ILEGAL %s",mv[i]);break;}printf("|");}}printf("\n");fflush(stdout);}return 0;}
  if(c>1&&!strcmp(v[1],"match")){// match n1 s1 m1 n2 s2 m2 partidas semilla
    Lv A={atof(v[2]),atof(v[3]),atof(v[4])},Bb={atof(v[5]),atof(v[6]),atof(v[7])};int G=atoi(v[8]);seed(atof(v[9]));int w=0,d=0,l=0;for(int g=0;g<G;g++){newgame();clear();int q[256];for(int k=0;k<4;k++){int z=legal(q);make(q[rnd()%z]);}int r=2;for(;;){int z=legal(q);if(!z){r=chk()?(side?1:-1):0;break;}if(half_>99||reps()>2||insuf()||sp>300){r=0;break;}int m=play((side==0)==(g%2==0)?&A:&Bb);make(m);}if(g%2)r=-r;if(r>0)w++;else if(r<0)l++;else d++;}printf("%.4f %d %d %d\n",(w+d*.5)/G,w,d,l);return 0;}
  if(c>1&&!strcmp(v[1],"qual")){// pérdida media por jugada (tope 500) de un nivel jugando contra sí mismo
    Lv A={atof(v[2]),atof(v[3]),atof(v[4])};int G=atoi(v[5]);seed(9);double sum=0;int cnt=0;for(int g=0;g<G;g++){newgame();clear();int q[256];for(;;){int z=legal(q);if(!z||half_>99||reps()>2||insuf()||sp>120)break;think(40,0);int bm=out[0],b0=out[1];if(b0>1000)b0=1000;if(b0<-1000)b0=-1000;int m=play(&A);double ls=0;make(m);if(m!=bm){if(legal(q)){think(40,0);int x=-out[1];if(x>1000)x=1000;if(x<-1000)x=-1000;ls=b0-x;if(ls<0)ls=0;if(ls>500)ls=500;}}sum+=ls;cnt++;}}printf("CALIDAD %s %s %s: %.1f en %d jugadas\n",v[2],v[3],v[4],sum/cnt,cnt);return 0;}
  if(c>1&&!strcmp(v[1],"uci")){char line[16384];Lv L={-200,0,0};setvbuf(stdout,0,_IONBF,0);while(fgets(line,sizeof line,stdin)){if(!strncmp(line,"uci\n",4))printf("uciok\n");else if(!strncmp(line,"isready",7))printf("readyok\n");else if(!strncmp(line,"ucinewgame",10))clear();else if(!strncmp(line,"level",5))sscanf(line+5,"%lf %lf %lf",&L.n,&L.s,&L.m);else if(!strncmp(line,"position startpos",17)){newgame();char*q=strstr(line,"moves ");if(q)for(q=strtok(q+6," \n");q;q=strtok(0," \n"))pu(q);}else if(!strncmp(line,"go",2)){int m=play(&L);printf("info score cp %d\nbestmove %s\n",out[1],uc(m,o));}else if(!strncmp(line,"quit",4))return 0;}return 0;}
  return 0;}
#endif
