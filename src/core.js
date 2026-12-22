// ===== Reglas de ajedrez + motor propio (se usa en la página y dentro de un Worker) =====
function Core(){
const NM=[-33,-31,-18,-14,14,18,31,33],DI=[-17,-15,15,17],OR=[-16,-1,1,16],AL=[-17,-15,15,17,-16,-1,1,16];
const B=new Int8Array(128),K=[116,4];
let side=0,cas=0,ep=-1,half=0,full=1,H1=0,H2=0,st=[];
let seed=73737;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const Z1=new Int32Array(2048),Z2=new Int32Array(2048);for(let i=0;i<2048;i++){Z1[i]=rnd();Z2[i]=rnd()}
const ZS=[rnd(),rnd()],ZC=Array.from({length:16},()=>[rnd(),rnd()]),ZE=Array.from({length:128},()=>[rnd(),rnd()]);
const CM=new Int8Array(128).fill(15);CM[116]=12;CM[4]=3;CM[119]=14;CM[112]=13;CM[7]=11;CM[0]=7;
const L='.PNBRQK..pnbrqk';
const sq=s=>(8-+s[1])*16+s.charCodeAt(0)-97,nm=s=>String.fromCharCode(97+(s&7))+(8-(s>>4));
function tog(p,s){const i=p*128+s;H1^=Z1[i];H2^=Z2[i]}
function load(fen){
  B.fill(0);st=[];H1=H2=0;const f=fen.split(' ');let s=0;
  for(const c of f[0]){if(c==='/')s=(s&0x70)+16;else if(c>='1'&&c<='8')s+=+c;else{const p=L.indexOf(c);B[s]=p;tog(p,s);if(p===6)K[0]=s;if(p===14)K[1]=s;s++}}
  side=f[1]==='b'?8:0;cas=0;for(const c of f[2]||'-')cas|={K:1,Q:2,k:4,q:8}[c]||0;
  ep=f[3]&&f[3]!=='-'?sq(f[3]):-1;half=+f[4]||0;full=+f[5]||1;
  if(side){H1^=ZS[0];H2^=ZS[1]}H1^=ZC[cas][0];H2^=ZC[cas][1];if(ep>=0){H1^=ZE[ep][0];H2^=ZE[ep][1]}
}
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
function att(s,by){
  const a=by?-15:15,b=by?-17:17,P=1+by;let t=s+a;if(!(t&0x88)&&B[t]===P)return true;t=s+b;if(!(t&0x88)&&B[t]===P)return true;
  for(let i=0;i<8;i++){t=s+NM[i];if(!(t&0x88)&&B[t]===2+by)return true}
  for(let i=0;i<8;i++){const d=AL[i],sl=i<4?3:4;t=s+d;if(t&0x88)continue;if(B[t]===6+by)return true;
    while(!(t&0x88)){const p=B[t];if(p){if(p===sl+by||p===5+by)return true;break}t+=d}}
  return false}
const chk=()=>att(K[side>>3],side^8);
// jugada: from | to<<7 | promo<<14 | flag<<17 (1 al paso, 2 enroque, 4 doble)
function gen(cap){
  const o=[],opp=side^8;
  for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=B[s];if(!p||(p&8)!==side)continue;const k=p&7;
    if(k===1){const d=side?16:-16,r=s>>4,last=side?6:1;let t=s+d;
      if(!B[t]){if(r===last){o.push(s|t<<7|5<<14);if(!cap)o.push(s|t<<7|2<<14,s|t<<7|4<<14,s|t<<7|3<<14)}
        else if(!cap){o.push(s|t<<7);if(r===(side?1:6)&&!B[t+d])o.push(s|(t+d)<<7|4<<17)}}
      for(let e=-1;e<2;e+=2){t=s+d+e;if(t&0x88)continue;const c=B[t];
        if(c&&(c&8)===opp){if(r===last)o.push(s|t<<7|5<<14,s|t<<7|2<<14,s|t<<7|4<<14,s|t<<7|3<<14);else o.push(s|t<<7)}
        else if(t===ep)o.push(s|t<<7|1<<17)}
    }else if(k===2||k===6){const D=k===2?NM:AL;for(let i=0;i<8;i++){const t=s+D[i];if(t&0x88)continue;const c=B[t];if(c?(c&8)===opp:!cap)o.push(s|t<<7)}
      if(k===6&&!cap){const q=side?cas>>2:cas;if(q&3&&!att(s,opp)){
        if(q&1&&!B[s+1]&&!B[s+2]&&!att(s+1,opp))o.push(s|(s+2)<<7|2<<17);
        if(q&2&&!B[s-1]&&!B[s-2]&&!B[s-3]&&!att(s-1,opp))o.push(s|(s-2)<<7|2<<17)}}
    }else{const D=k===3?DI:k===4?OR:AL;for(let i=0;i<D.length;i++){let t=s+D[i];while(!(t&0x88)){const c=B[t];if(c){if((c&8)===opp)o.push(s|t<<7);break}if(!cap)o.push(s|t<<7);t+=D[i]}}}
  }return o}
function make(m){
  const f=m&127,t=m>>7&127,pr=m>>14&7,fl=m>>17,p=B[f];let c=B[t];
  st.push([m,c,cas,ep,half,H1,H2]);
  if(c)tog(c,t);tog(p,f);B[f]=0;const q=pr?pr|side:p;B[t]=q;tog(q,t);
  if(fl===1){const x=t+(side?-16:16);tog(B[x],x);B[x]=0;c=1}
  if(fl===2){const a=t>f?t+1:t-2,b=t>f?t-1:t+1,r=B[a];tog(r,a);tog(r,b);B[b]=r;B[a]=0}
  if((p&7)===6)K[side>>3]=t;
  if(ep>=0){H1^=ZE[ep][0];H2^=ZE[ep][1]}ep=-1;
  if(fl===4){const o=side?1:9,e=(f+t)>>1;if(!(t-1&0x88)&&B[t-1]===o||!(t+1&0x88)&&B[t+1]===o){ep=e;H1^=ZE[e][0];H2^=ZE[e][1]}}
  H1^=ZC[cas][0];H2^=ZC[cas][1];cas&=CM[f]&CM[t];H1^=ZC[cas][0];H2^=ZC[cas][1];
  half=c||(p&7)===1?0:half+1;if(side)full++;side^=8;H1^=ZS[0];H2^=ZS[1];
  if(att(K[side?0:1],side)){undo();return false}return true}
function undo(){
  const u=st.pop(),m=u[0],f=m&127,t=m>>7&127,fl=m>>17;side^=8;if(side)full--;
  let p=B[t];if(m>>14&7)p=1|side;B[f]=p;B[t]=u[1];if((p&7)===6)K[side>>3]=f;
  if(fl===1)B[t+(side?-16:16)]=side?1:9;
  if(fl===2){const a=t>f?t+1:t-2,b=t>f?t-1:t+1;B[a]=B[b];B[b]=0}
  cas=u[2];ep=u[3];half=u[4];H1=u[5];H2=u[6]}
function nul(){st.push([0,0,cas,ep,half,H1,H2]);if(ep>=0){H1^=ZE[ep][0];H2^=ZE[ep][1]}ep=-1;side^=8;H1^=ZS[0];H2^=ZS[1]}
function unnul(){const u=st.pop();side^=8;ep=u[3];half=u[4];H1=u[5];H2=u[6]}
function legal(){return gen().filter(m=>make(m)&&(undo(),true))}
const uci=m=>nm(m&127)+nm(m>>7&127)+(m>>14&7?' pnbrq'[m>>14&7]:'');
const find=u=>legal().find(m=>uci(m)===u);
function san(m){
  const f=m&127,t=m>>7&127,k=B[f]&7,x=B[t]||m>>17===1;let s;
  if(m>>17===2)s=t>f?'O-O':'O-O-O';
  else{s=k===1?(x?nm(f)[0]:''):L[k];
    if(k>1&&k<6){const o=legal().filter(q=>q!==m&&(q>>7&127)===t&&B[q&127]===B[f]);
      if(o.length){if(o.every(q=>(q&7)!==(f&7)))s+=nm(f)[0];else if(o.every(q=>(q>>4&7)!==(f>>4)))s+=nm(f)[1];else s+=nm(f)}}
    s+=(x?'x':'')+nm(t);if(m>>14&7)s+='='+L[m>>14&7]}
  make(m);if(chk())s+=legal().length?'+':'#';undo();return s}
const cl=s=>s.replace(/[+#!?=]/g,'').replace(/0/g,'O');
function parse(s){const l=legal();const c=cl(s);for(const m of l)if(cl(san(m))===c)return m;
  const r=/^([NBRQK]?)([a-h]?)([1-8]?)x?([a-h][1-8])([NBRQ]?)$/.exec(c);if(!r)return;
  const o=l.filter(m=>{const n=nm(m&127);return L[B[m&127]&7]===(r[1]||'P')&&nm(m>>7&127)===r[4]&&(!r[2]||n[0]===r[2])&&(!r[3]||n[1]===r[3])&&(' PNBRQ'[(m>>14&7)]||' ').trim()===r[5]});return o.length===1?o[0]:undefined}
function reps(){let n=1;for(let i=st.length-2;i>=0&&i>=st.length-half;i-=2)if(st[i][5]===H1&&st[i][6]===H2)n++;return n}
function insuf(){let n=0,b=[];for(let s=0;s<120;s++){if(s&0x88)continue;const k=B[s]&7;if(!k||k===6)continue;if(k===1||k>3)return false;n++;b.push([k,(s>>4)+(s&7)&1])}return n<2||b.every(x=>x[0]===3&&x[1]===b[0][1])}
// null | mate | stale | rep | fifty | mat
function over(){if(!legal().length)return chk()?'mate':'stale';if(insuf())return'mat';if(reps()>2)return'rep';if(half>99)return'fifty';return null}
function fen(){let o='';for(let r=0;r<8;r++){let e=0;for(let f=0;f<8;f++){const p=B[r*16+f];if(p){if(e)o+=e;e=0;o+=L[p]}else e++}if(e)o+=e;if(r<7)o+='/'}
  return o+(side?' b ':' w ')+((cas&1?'K':'')+(cas&2?'Q':'')+(cas&4?'k':'')+(cas&8?'q':'')||'-')+' '+(ep>=0?nm(ep):'-')+' '+half+' '+full}
function setup(ms){load(START);for(const u of ms){const m=find(u);if(!m)return false;make(m)}return true}

// ---------- evaluación ----------
const T=[0,
'0 0 0 0 0 0 0 0 50 50 50 50 50 50 50 50 10 10 20 30 30 20 10 10 5 5 10 25 25 10 5 5 0 0 0 20 20 0 0 0 5 -5 -10 0 0 -10 -5 5 5 10 10 -20 -20 10 10 5 0 0 0 0 0 0 0 0',
'-50 -40 -30 -30 -30 -30 -40 -50 -40 -20 0 0 0 0 -20 -40 -30 0 10 15 15 10 0 -30 -30 5 15 20 20 15 5 -30 -30 0 15 20 20 15 0 -30 -30 5 10 15 15 10 5 -30 -40 -20 0 5 5 0 -20 -40 -50 -40 -30 -30 -30 -30 -40 -50',
'-20 -10 -10 -10 -10 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 10 10 5 0 -10 -10 5 5 10 10 5 5 -10 -10 0 10 10 10 10 0 -10 -10 10 10 10 10 10 10 -10 -10 5 0 0 0 0 5 -10 -20 -10 -10 -10 -10 -10 -10 -20',
'0 0 0 0 0 0 0 0 5 10 10 10 10 10 10 5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 0 0 0 5 5 0 0 0',
'-20 -10 -10 -5 -5 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 5 5 5 0 -10 -5 0 5 5 5 5 0 -5 0 0 5 5 5 5 0 -5 -10 5 5 5 5 5 0 -10 -10 0 5 0 0 0 0 -10 -20 -10 -10 -5 -5 -10 -10 -20',
'-30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -20 -30 -30 -40 -40 -30 -30 -20 -10 -20 -20 -20 -20 -20 -20 -10 20 20 0 0 0 0 20 20 20 30 10 0 0 10 30 20',
'-50 -40 -30 -20 -20 -30 -40 -50 -30 -20 -10 0 0 -10 -20 -30 -30 -10 20 30 30 20 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 20 30 30 20 -10 -30 -30 -30 0 0 0 0 -30 -30 -50 -30 -30 -30 -30 -30 -30 -50'
].map(x=>x?x.split(' ').map(Number):0);
const V=[0,100,320,330,500,950,0],MG=new Int16Array(2048),EG=new Int16Array(2048),PH=[0,0,1,1,2,4,0],PASS=[0,120,75,45,25,12,8,0];
for(let k=1;k<7;k++)for(let s=0;s<120;s++){if(s&0x88)continue;const i=(s>>4)*8+(s&7),j=(7-(s>>4))*8+(s&7);
  MG[k*128+s]=V[k]+T[k][i];MG[(k+8)*128+s]=V[k]+T[k][j];const e=k===6?T[7]:T[k],b=k===1?15:0;
  EG[k*128+s]=V[k]+b+(k===1?(6-(s>>4))*7:e[i]);EG[(k+8)*128+s]=V[k]+b+(k===1?((s>>4)-1)*7:e[j])}
const wf=new Int8Array(10),bf=new Int8Array(10),wm=new Int8Array(10),bm=new Int8Array(10);
function evalu(){
  let m=0,e=0,ph=0,wb=0,bb=0;wf.fill(0);bf.fill(0);wm.fill(0);bm.fill(7);
  for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=B[s];if(p===1){const f=(s&7)+1;wf[f]++;if((s>>4)>wm[f])wm[f]=s>>4}else if(p===9){const f=(s&7)+1;bf[f]++;if((s>>4)<bm[f])bm[f]=s>>4}}
  for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=B[s];if(!p)continue;const k=p&7,w=p<8,g=w?1:-1,i=p*128+s,f=(s&7)+1,r=s>>4;let x=MG[i],y=EG[i];ph+=PH[k];
    if(k===1){const o=w?wf:bf;if(o[f]>1){x-=8;y-=14}if(!o[f-1]&&!o[f+1]){x-=12;y-=12}
      const ps=w?(!bf[f]||bm[f]>r)&&(!bf[f-1]||bm[f-1]>=r)&&(!bf[f+1]||bm[f+1]>=r):(!wf[f]||wm[f]<r)&&(!wf[f-1]||wm[f-1]<=r)&&(!wf[f+1]||wm[f+1]<=r);
      if(ps){const a=PASS[w?r:7-r];x+=a>>1;y+=a}
    }else if(k===3||k===4){let c=0;const D=k===3?DI:OR;for(let j=0;j<4;j++){let t=s+D[j];while(!(t&0x88)){c++;if(B[t])break;t+=D[j]}}
      x+=(c-5)*(k===3?4:2);y+=(c-5)*4;if(k===3){if(w)wb++;else bb++}else if(!(w?wf:bf)[f])x+=(w?bf:wf)[f]?10:22
    }else if(k===2){let c=0;for(let j=0;j<8;j++){const t=s+NM[j];if(!(t&0x88)&&!(B[t]&&(B[t]&8)===(p&8)))c++}x+=(c-4)*4;y+=(c-4)*4
    }else if(k===6){const o=w?wf:bf,d=w?-16:16;let sh=0;for(let q=-1;q<2;q++){const t=s+d+q;if(!(t&0x88)&&B[t]===(w?1:9))sh+=12;const a=f+q;if(a>0&&a<9&&!o[a])sh-=14}x+=sh}
    m+=g*x;e+=g*y}
  if(wb>1){m+=30;e+=45}if(bb>1){m-=30;e-=45}
  if(ph>24)ph=24;const v=(m*ph+e*(24-ph))/24|0;return(side?-v:v)+10}

// ---------- búsqueda ----------
const TS=1<<19;let TK,TV,TM,TD,kill,hist,nodes,stop,tl,rootBest;
function init(){if(TK)return;TK=new Int32Array(TS);TV=new Int16Array(TS);TM=new Int32Array(TS);TD=new Int8Array(TS*2);kill=new Int32Array(256);hist=new Int32Array(16*128)}
function ord(l,tm,ply){const s=l.map(m=>{if(m===tm)return 1e9;const c=B[m>>7&127]||(m>>17===1?1:0);if(c)return 1e8+(c&7)*100-(B[m&127]&7);if(m>>14&7)return 9e7;if(m===kill[ply*2])return 8e7;if(m===kill[ply*2+1])return 7e7;return hist[B[m&127]*128+(m>>7&127)]});return s}
function pick(l,s,i){let b=i;for(let j=i+1;j<l.length;j++)if(s[j]>s[b])b=j;if(b!==i){const a=l[i];l[i]=l[b];l[b]=a;const c=s[i];s[i]=s[b];s[b]=c}return l[i]}
function qs(a,b,ply){
  if(!(++nodes&1023)&&Date.now()>tl)throw 0;
  const c=ply<20&&chk();let best=-30000+ply;
  if(!c){best=evalu();if(best>=b)return best;if(best>a)a=best}
  const l=gen(!c),s=ord(l,0,0);
  for(let i=0;i<l.length;i++){const m=pick(l,s,i);if(!c&&!(m>>14&7)&&best+V[B[m>>7&127]&7]+200<a)continue;
    if(!make(m))continue;const v=-qs(-b,-a,ply+1);undo();if(v>best){best=v;if(v>a){a=v;if(v>=b)break}}}
  return best}
function ab(d,a,b,ply,nn){
  if(ply&&(half>99||reps()>1))return 0;
  const c=chk();if(c)d++;if(d<=0||ply>60)return qs(a,b,ply);
  if(!(++nodes&1023)&&Date.now()>tl)throw 0;
  const i0=(H1&TS-1)>>>0,pv=b-a>1;let tm=0;
  if(TK[i0]===H2){tm=TM[i0];if(ply&&!pv&&TD[i0*2]>=d){const v=TV[i0],f=TD[i0*2+1];if(Math.abs(v)<29000&&(f===0||f===1&&v>=b||f===2&&v<=a))return v}}
  if(!pv&&!c&&ply){const e=evalu();if(d<4&&e-90*d>=b&&e<9000)return e;
    if(nn&&d>2&&e>=b){let z=0;for(let s=0;s<120&&!z;s++)if(!(s&0x88)&&B[s]&&(B[s]&8)===side&&(B[s]&7)>1&&(B[s]&7)<6)z=1;
      if(z){nul();let v;try{v=-ab(d-3-(d>6),-b,-b+1,ply+1,false)}finally{unnul()}if(v>=b)return v>29000?b:v}}}
  const l=gen(),s=ord(l,tm,ply);let best=-30000+ply,bm_=0,n=0,a0=a;
  for(let i=0;i<l.length;i++){const m=pick(l,s,i),q=!B[m>>7&127]&&!(m>>14&7)&&m>>17!==1;
    if(q&&!pv&&!c&&d<4&&n>4+d*d*2)continue;
    if(!make(m))continue;n++;let v;
    try{if(n===1)v=-ab(d-1,-b,-a,ply+1,true);else{
      let r=0;if(q&&d>2&&n>3&&!c){r=1+(n>8)+(d>6&&n>14);if(pv)r--;}
      v=-ab(d-1-r,-a-1,-a,ply+1,true);if(v>a&&(r||pv))v=-ab(d-1,-b,-a,ply+1,true)}}finally{undo()}
    if(v>best){best=v;bm_=m;if(!ply)rootBest=m;if(v>a){a=v;if(v>=b){if(q){if(kill[ply*2]!==m){kill[ply*2+1]=kill[ply*2];kill[ply*2]=m}const h=B[m&127]*128+(m>>7&127);hist[h]+=d*d;if(hist[h]>6e7)for(let j=0;j<2048;j++)hist[j]>>=2}break}}}}
  if(!n)return c?-30000+ply:0;
  TK[i0]=H2;TV[i0]=best;TM[i0]=bm_;TD[i0*2]=Math.min(d,100);TD[i0*2+1]=best>=b?1:best<=a0?2:0;return best}
// análisis: devuelve cp desde el bando que juega
function think(ms,maxd){init();kill.fill(0);hist.fill(0);nodes=0;const t0=Date.now();tl=t0+ms;const l=legal();if(!l.length)return{cp:chk()?-10000:0,best:'',d:0};
  let best=l[0],cp=0,dd=0;const n0=st.length;
  for(let d=1;d<=(maxd||40);d++){rootBest=0;try{const v=ab(d,-30001,30001,0,false);best=rootBest||best;cp=v;dd=d}catch(e){if(e!==0)throw e;while(st.length>n0)undo();if(rootBest&&d>1)best=rootBest;break}
    if(Math.abs(cp)>29000||Date.now()-t0>ms*.55||l.length===1&&d>5)break}
  if(Math.abs(cp)>29000)cp=Math.sign(cp)*10000;return{cp,best:uci(best),d:dd,nodes}}
// jugada "humana": ve menos y duda más cuanto menor es el nivel. soft = no abusar de la ventaja
function human(r,soft){init();kill.fill(0);hist.fill(0);nodes=0;const l=legal(),n0=st.length;if(l.length===1)return{best:uci(l[0])};
  const D=Math.max(1,Math.min(5,Math.floor(1+(r-100)/450+Math.random()))),sig=r<2000?Math.round(300*Math.exp(-r/800)-22):0, // profundidad y ruido crecen de forma continua
    
    miss=Math.max(0,.38*Math.exp(-r/600)-.01),mar=sig*3+60,last=st.length?st[st.length-1]:0;
  tl=Date.now()+4000;const R=[];let top=-30001;
  const pre=l.map(m=>{make(m);let v;try{v=-qs(-30001,30001,1)}catch(e){v=0;while(st.length>n0+1)undo()}undo();return[v,m]}).sort((a,b)=>b[0]-a[0]);
  for(const[pv,m]of pre){let v=pv;const cap=B[m>>7&127],rec=last&&last[1]&&(last[0]>>7&127)===(m>>7&127);
    if(!rec&&R.length&&Math.random()<miss)continue;
    if(D>1){make(m);const chkq=chk();try{const lo=Math.max(-30001,top-mar);v=-ab(D-1,-30001,-lo,1,true)}catch(e){if(e!==0)throw e;while(st.length>n0+1)undo()}undo();if(chkq)v+=0}
    if(v>top)top=v;R.push([v,m,rec?25:cap?8:0])}
  const g=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.6;let b=-1e9,bm2=R[0][1];
  for(const[v,m,x]of R){let w=v;if(soft&&w>130&&full<45)w=130+Math.min(40,(w-130)*.05);w+=x*(sig>30?1:0)+g()*sig;if(w>b){b=w;bm2=m}}
  return{best:uci(bm2)}}
function perft(d){if(!d)return 1;let n=0;for(const m of gen())if(make(m)){n+=perft(d-1);undo()}return n}
// por qué no se puede enrocar: null si se puede | moved | block | check | pass
function castleWhy(short){const k=side?4:116,b=(short?1:2)<<(side?2:0),o=side^8;if(!(cas&b))return'moved';for(const s of short?[k+1,k+2]:[k-1,k-2,k-3])if(B[s])return'block';if(att(k,o))return'check';for(const s of short?[k+1,k+2]:[k-1,k-2])if(att(s,o))return'pass';return null}
return{castleWhy,load,setup,make,undo,legal,uci,find,san,parse,over,chk,fen,think,human,perft,sq,nm,reps,evalu,START,at:s=>B[s],king:()=>K[side>>3],get side(){return side},get ply(){return st.length},get full(){return full}}
}
if(typeof module!=='undefined')module.exports=Core;
