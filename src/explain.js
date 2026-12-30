// ===== COMENTARISTA: clasifica cada jugada y explica por qué =====
if(typeof require!=="undefined"&&typeof Core==="undefined")globalThis.Core=require("./core.js");
// Idiomas: [es, en, zh, ru, ca, sv]. {n} = la pieza (sujeto), {a} y {b} = piezas (objeto), {s} = casilla, {m} = jugada, {x} {y} = ventaja
const CLS={ // clave: [símbolo, color, nombres]
brilliant:['!!','#19c3c0',['Brillante','Brilliant','妙手','Блестяще','Brillant','Briljant']],
great:['!','#5c9dff',['Genial','Great','好棋','Отлично','Genial','Mycket starkt']],
best:['★','#86c25a',['Mejor jugada','Best move','最佳','Лучший ход','Millor jugada','Bästa draget']],
excellent:['✓','#86c25a',['Excelente','Excellent','优秀','Очень хорошо','Excel·lent','Utmärkt']],
good:['✓','#9fb58a',['Buena','Good','不错','Хорошо','Bona','Bra']],
book:['≡','#c6a274',['De libro','Book move','定式','Теория','De llibre','Teoridrag']],
only:['□','#a9adb5',['Única legal','Only legal move','唯一着法','Единственный ход','Única legal','Enda tillåtna draget']],
inacc:['?!','#f2c14b',['Imprecisa','Inaccuracy','不精确','Неточность','Imprecisa','Oprecist']],
mistake:['?','#f28b3c',['Error','Mistake','失误','Ошибка','Error','Misstag']],
blunder:['??','#e5483b',['Error grave','Blunder','大错','Зевок','Error greu','Grov blunder']]};
const PNO=[['el peón','el caballo','el alfil','la torre','la dama','el rey'],['the pawn','the knight','the bishop','the rook','the queen','the king'],['兵','马','象','车','后','王'],['пешка','конь','слон','ладья','ферзь','король'],['el peó','el cavall','l\'alfil','la torre','la dama','el rei'],['bonden','springaren','löparen','tornet','damen','kungen']];
const PAC=[0,0,0,['пешку','коня','слона','ладью','ферзя','короля']];
const XT={
mate:['Jaque mate: el rey no tiene salida.','Checkmate: the king has no way out.','将杀：王已无路可逃。','Мат: королю некуда идти.','Escac i mat: el rei no té sortida.','Schackmatt: kungen har ingen utväg.'],
castle:['Enroca: guarda el rey y activa la torre.','Castles: the king is safe and the rook joins in.','易位：王得到保护，车投入战斗。','Рокировка: король в безопасности, ладья в игре.','Enroca: guarda el rei i activa la torre.','Rockerar: kungen blir trygg och tornet kommer i spel.'],
sac:['Entrega {a} en {s}: si lo aceptan, el ataque vale más que el material.','Offers {a} on {s}: the attack is worth more than the material.','在 {s} 弃{a}：攻势的价值超过子力。','Жертвует {a} на {s}: атака дороже материала.','Lliura {a} a {s}: si l\'accepten, l\'atac val més que el material.','Offrar {a} på {s}: anfallet är värt mer än materialet.'],
sacmate:['Entrega {a} en {s} porque el mate ya no se puede parar.','Gives up {a} on {s} because mate can no longer be stopped.','在 {s} 弃{a}，因为将杀已无法阻止。','Отдаёт {a} на {s}: мат уже не остановить.','Lliura {a} a {s} perquè el mat ja no es pot aturar.','Offrar {a} på {s} eftersom matten inte går att stoppa.'],
win:['Captura {a} en {s} y gana material.','Takes {a} on {s} and wins material.','在 {s} 吃{a}，得子。','Берёт {a} на {s} и выигрывает материал.','Captura {a} a {s} i guanya material.','Slår {a} på {s} och vinner material.'],
recap:['Recupera la pieza en {s}.','Recaptures on {s}.','在 {s} 吃回。','Отыгрывает фигуру на {s}.','Recupera la peça a {s}.','Slår tillbaka på {s}.'],
trade:['Cambia piezas en {s}.','Trades pieces on {s}.','在 {s} 兑子。','Размен на {s}.','Canvia peces a {s}.','Byter pjäser på {s}.'],
dcheck:['Jaque doble: el rey está obligado a moverse.','Double check: the king is forced to move.','双将：王必须移动。','Двойной шах: король обязан уйти.','Doble escac: el rei està obligat a moure\'s.','Dubbelschack: kungen måste flytta.'],
disc:['Jaque a la descubierta: al apartarse, otra pieza ataca al rey.','Discovered check: moving away unleashes another piece.','闪将：移开后，另一子攻王。','Вскрытый шах: ход открывает атаку другой фигуры.','Escac a la descoberta: en apartar-se, una altra peça ataca el rei.','Avdragsschack: en annan pjäs släpps fram mot kungen.'],
check:['Da jaque y obliga a responder.','Gives check and forces a reply.','将军，迫使对方应对。','Шах, требующий ответа.','Fa escac i obliga a respondre.','Schackar och tvingar fram ett svar.'],
fork:['Ataque doble: {n} ataca a la vez {a} y {b}.','Fork: {n} attacks {a} and {b} at once.','捉双：{n}同时攻击{a}和{b}。','Вилка: {n} нападает сразу на {a} и {b}.','Atac doble: {n} ataca alhora {a} i {b}.','Gaffel: {n} angriper både {a} och {b}.'],
pin:['Clava {a}: detrás está {b}.','Pins {a} against {b}.','牵制{a}，其后是{b}。','Связка: {a} нельзя убрать, за ней стоит {bn}.','Clava {a}: al darrere hi ha {b}.','Binder {a}: bakom står {b}.'],
threat:['Amenaza dar mate en la próxima jugada.','Threatens mate next move.','威胁下一步将杀。','Грозит мат следующим ходом.','Amenaça fer mat a la jugada següent.','Hotar med matt i nästa drag.'],
attack:['Ataca {a} de {s}.','Attacks {a} on {s}.','攻击 {s} 的{a}。','Нападает на {a} на {s}.','Ataca {a} de {s}.','Angriper {a} på {s}.'],
defend:['Defiende {a} de {s}.','Defends {a} on {s}.','保护 {s} 的{a}。','Защищает {a} на {s}.','Defensa {a} de {s}.','Försvarar {a} på {s}.'],
escape:['Pone a salvo {a}, que estaba bajo ataque.','Moves {a} out of danger.','把受攻的{a}转移到安全处。','Уводит {a} из-под удара.','Posa fora de perill {a}, que era sota atac.','Flyttar {a} ur fara.'],
block:['Tapa el jaque.','Blocks the check.','垫将。','Закрывается от шаха.','Tapa l\'escac.','Blockerar schacken.'],
capchk:['Captura la pieza que daba jaque.','Captures the checking piece.','吃掉将军的棋子。','Берёт шахующую фигуру.','Captura la peça que feia escac.','Slår pjäsen som schackade.'],
run:['Aparta el rey del jaque.','Steps out of check.','王避开将军。','Уводит короля от шаха.','Aparta el rei de l\'escac.','Flyttar kungen ur schack.'],
promo:['El peón llega al final y se convierte en {a}.','The pawn promotes to {a}.','兵升变为{a}。','Пешка превращается в {a}.','El peó arriba al final i es converteix en {a}.','Bonden förvandlas till {a}.'],
passed:['Avanza un peón pasado: ningún peón rival puede frenarlo.','Advances a passed pawn that no enemy pawn can stop.','推进通路兵，对方无兵可挡。','Продвигает проходную: пешки соперника её не остановят.','Avança un peó passat: cap peó rival no el pot frenar.','Flyttar fram en fribonde som ingen fiendebonde kan stoppa.'],
open:['Lleva la torre a una columna abierta.','Puts the rook on an open file.','车占领开放线。','Ладья занимает открытую линию.','Porta la torre a una columna oberta.','Ställer tornet på en öppen linje.'],
seventh:['La torre entra en la penúltima fila, donde molesta a peones y rey.','The rook reaches the seventh rank and harasses pawns and king.','车侵入次底线，威胁兵与王。','Ладья врывается на предпоследнюю горизонталь.','La torre entra a la penúltima fila, on molesta peons i rei.','Tornet når näst sista raden och stör bönder och kung.'],
dev:['Desarrolla {a} y prepara el juego.','Develops {a}.','出动{a}。','Развивает {a}.','Desenvolupa {a} i prepara el joc.','Utvecklar {a}.'],
center:['Lucha por el centro.','Fights for the centre.','争夺中心。','Борется за центр.','Lluita pel centre.','Kämpar om centrum.'],
outpost:['El caballo se instala donde ningún peón lo puede echar.','The knight settles where no pawn can chase it away.','马占据据点，兵无法驱赶。','Конь на форпосте: пешки его не прогонят.','El cavall s\'instal·la on cap peó no el pot fer fora.','Springaren får en stödjepunkt där ingen bonde kan jaga bort den.'],
near:['Acerca {a} al rey rival.','Brings {a} closer to the enemy king.','{a}逼近对方的王。','Приближает {a} к королю соперника.','Acosta {a} al rei rival.','För {a} närmare den fientliga kungen.'],
kact:['Activa el rey, que en el final es una pieza fuerte.','Activates the king, a strong piece in the endgame.','出动王，残局中王很有力。','Активирует короля: в эндшпиле он силён.','Activa el rei, que al final és una peça forta.','Aktiverar kungen, som är stark i slutspelet.'],
space:['Gana espacio con el peón.','Gains space with the pawn.','兵推进，扩大空间。','Захватывает пространство пешкой.','Guanya espai amb el peó.','Vinner utrymme med bonden.'],
improve:['Mejora la posición de {a}.','Improves {a}.','改善{a}的位置。','Улучшает положение: {n}.','Millora la posició de {a}.','Förbättrar ställningen för {a}.'],
onlygood:['Las demás jugadas eran claramente peores.','Every other move was clearly worse.','其他着法明显更差。','Остальные ходы заметно хуже.','Les altres jugades eren clarament pitjors.','Alla andra drag var klart sämre.'],
wins:['Y todavía conserva la ventaja: {x}.','And the advantage holds: {x}.','优势依然保持：{x}。','Перевес сохраняется: {x}.','I encara conserva l\'avantatge: {x}.','Och fördelen består: {x}.'],
even:['Y la posición sigue equilibrada.','And the position stays balanced.','局面依然均势。','Позиция остаётся равной.','I la posició continua equilibrada.','Och ställningen är fortfarande jämn.'],
drop:['La valoración pasa de {x} a {y}.','The evaluation goes from {x} to {y}.','评估从 {x} 变为 {y}。','Оценка меняется с {x} на {y}.','La valoració passa de {x} a {y}.','Värderingen går från {x} till {y}.'],
better:['Era mejor {m}.','{m} was better.','更好的是 {m}。','Лучше было {m}.','Era millor {m}.','{m} var bättre.'],
allowmate:['Permite {m}, y el mate ya no se puede evitar.','Allows {m}, with unstoppable mate.','给了对方 {m}，将杀不可避免。','Позволяет {m} с неизбежным матом.','Permet {m}, i el mat ja no es pot evitar.','Tillåter {m} med ostoppbar matt.'],
allowwin:['Permite {m}, que gana {a}.','Allows {m}, winning {a}.','给了对方 {m}，丢{a}。','Позволяет {m} с выигрышем: {n}.','Permet {m}, que guanya {a}.','Tillåter {m} som vinner {a}.'],
allow:['La mejor respuesta es {m}.','The best reply is {m}.','对方最佳应着是 {m}。','Лучший ответ — {m}.','La millor resposta és {m}.','Bästa svaret är {m}.'],
missmate:['Había mate forzado empezando por {m}.','There was a forced mate starting with {m}.','{m} 可开始强制将杀。','Был форсированный мат, начиная с {m}.','Hi havia mat forçat començant per {m}.','Det fanns en forcerad matt som börjar med {m}.'],
theory:['Es una jugada de apertura conocida.','A known opening move.','已知的开局着法。','Известный дебютный ход.','És una jugada d\'obertura coneguda.','Ett känt öppningsdrag.'],
lost:['La posición ya estaba decidida.','The position was already decided.','局面早已定局。','Позиция уже была решена.','La posició ja estava decidida.','Ställningen var redan avgjord.']
};
const VAL=[0,1,3,3,5,9,100],WPC=c=>100/(1+Math.exp(-.00368208*Math.max(-1000,Math.min(1000,c))));
const NDX=[-33,-31,-18,-14,14,18,31,33],ALX=[-17,-15,15,17,-16,-1,1,16],OFF=s=>s&0x88;
// piezas del bando by (0 u 8) que atacan s en el tablero b
function atkers(b,s,by){const o=[];for(const d of by?[-15,-17]:[15,17])if(!OFF(s+d)&&b[s+d]===1+by)o.push(s+d);for(const d of NDX)if(!OFF(s+d)&&b[s+d]===2+by)o.push(s+d);
  ALX.forEach((d,i)=>{let t=s+d,n=1;while(!OFF(t)){const p=b[t];if(p){const k=p&7;if((p&8)===by&&(k===5||k===(i<4?3:4)||k===6&&n===1))o.push(t);break}t+=d;n++}});return o}
// material que gana by capturando en s (cambio completo)
function gain(b,s,by){const a=atkers(b,s,by);if(!a.length||!b[s])return 0;a.sort((x,y)=>VAL[b[x]&7]-VAL[b[y]&7]);const f=a[0],v=VAL[b[s]&7],c=b.slice();if((b[f]&7)===6&&atkers(Object.assign(b.slice(),{[s]:b[f],[f]:0}),s,by^8).length)return 0;c[s]=c[f];c[f]=0;return Math.max(0,v-gain(c,s,by^8))}
const grid=C=>{const b=new Array(128).fill(0);for(let s=0;s<120;s++)if(!OFF(s))b[s]=C.at(s);return b};
const mat=(b,by)=>b.reduce((a,p)=>a+(p&&(p&8)===by&&(p&7)<6?VAL[p&7]:0),0);
/* C: reglas con la posición ANTES de jugar u. prev: jugada anterior. e0/e1: valoración antes y después [cp blancas, mejor, cp de la segunda].
   Devuelve {k: clase, tx: [[plantilla, datos]…]} */
function comment(C,u,prev,e0,e1,book,ply){
  const m=C.find(u),sd=C.side,op=sd^8,s=sd?-1:1,f=m&127,t=m>>7&127,fl=m>>17,b0=grid(C),pc=b0[f]&7,cap=b0[t]&7||(fl===1?1:0),inchk=C.chk(),nl=C.legal().length,wasRec=prev&&C.sq(prev.slice(2,4))===t&&cap;
  const sanBest=e0&&e0[1]?C.san(C.find(e0[1])||m):'';C.make(m);const b1=grid(C),chk=C.chk(),over=C.over(),ek=C.king();let thr=false,reply='',rm=0;if(e1&&e1[1]){rm=C.find(e1[1]);if(rm)reply=C.san(rm)}C.undo();
  const a0=e0?s*e0[0]:0,a1=e1?s*e1[0]:a0,w0=WPC(a0),w1=WPC(a1),best=e0&&e0[1]===u,loss=!e0||!e1||best||over==='mate'?0:Math.max(0,w0-w1),sec=e0&&e0[2]!=null?WPC(s*e0[2]):null,mv=m>>14&7||pc;
  // sacrificio: lo que el rival puede ganar por la fuerza tras la jugada, descontando lo capturado
  // solo cuentan capturas legales y piezas que quedan en el aire por esta jugada
  let off=0,osq=t;const lc={};C.make(m);for(const x of C.legal()){const q=x>>7&127;if(b1[q]||x>>17===1)(lc[q]=lc[q]||[]).push(x&127)}C.undo();
  const pt=prev?C.sq(prev.slice(2,4)):-1;for(const q0 in lc){const q=+q0;if(!b1[q]||(b1[q]&8)!==sd||(b1[q]&7)===6)continue;const f1=lc[q].sort((x,y)=>VAL[b1[x]&7]-VAL[b1[y]&7])[0],c2=b1.slice();c2[q]=c2[f1];c2[f1]=0;const g=VAL[b1[q]&7]-gain(c2,q,sd),was=q===t?0:gain(b0,q,op);if(g>off&&(q===t||g>was||g>=4&&atkers(b0,q,op).includes(pt)&&cap!==5)){off=g;osq=q}}
  const net=off-(cap?VAL[cap]:0)-(m>>14&7?VAL[mv]-1:0),sac=over!=='mate'&&net>=2&&(b1[osq]&7)>1;
  let k;if(nl===1)k='only';else if(over==='mate')k=sac?'brilliant':'best';else if(book&&loss<6)k='book';else if(!e0||!e1)k='good';
  else if(sac&&loss<2.5&&w1>=48&&(a0<700||a1>=9999)&&!(sec>97)&&(ply>13||a1>120))k='brilliant';
  else if(loss<1.5&&sec!=null&&w0-sec>=13&&!wasRec&&!inchk&&w1>25&&!(cap&&gain(b0,t,sd)>=3&&!sac))k='great';
  else if(best||loss<.4)k='best';else if(loss<2)k='excellent';else if(loss<5)k='good';else if(loss<10)k='inacc';else if(loss<20)k='mistake';else k='blunder';
  if(['inacc','mistake','blunder'].includes(k)&&nl>1&&w0<4)k='good';
  const T=[],P=(id,o={})=>T.push([id,o]),n=mv-1,bad=['inacc','mistake','blunder'].includes(k);
  if(over==='mate')P('mate');
  if(fl===2)P('castle');
  if(sac&&!bad&&over!=='mate')P(a1>=9999?'sacmate':'sac',{a:(b1[osq]&7)-1,s:osq});
  else if(m>>14&7)P('promo',{a:n});
  else if(cap&&over!=='mate'){if(wasRec)P('recap',{s:t});else if(gain(b0,t,sd)>=1&&off<VAL[cap])P(off===0||VAL[cap]-off>=1?'win':'trade',{a:cap-1,s:t});else if(!sac)P('trade',{s:t})}
  if(inchk&&!cap&&over!=='mate'){P(pc===6?'run':'block')}else if(inchk&&cap&&T.length<2&&atkers(b0,C.king(),op).includes(t)){T.length=0;P('capchk')}
  if(chk&&over!=='mate'){const at=atkers(b1,ek,sd);P(at.length>1?'dcheck':at[0]!==t&&fl!==2?'disc':'check')}
  // a qué ataca la pieza movida
  if(over!=='mate'&&!bad){const tg=[];for(let q=0;q<120;q++){if(OFF(q)||!b1[q]||(b1[q]&8)!==op||!atkers(b1,q,sd).includes(t))continue;const kk=b1[q]&7,un=gain(b1,q,sd)>0;if(kk===6||un)tg.push([kk===6?50:VAL[kk],kk-1,q])}tg.sort((x,y)=>y[0]-x[0]);const val=tg.filter(x=>x[0]>=3);
    if(val.length>1&&(off===0||sac))P('fork',{n,a:val[0][1],b:val[1][1]});
    else{let pin=null;if(mv>=3&&mv<=5)ALX.forEach((d,i)=>{if(mv===3&&i>3||mv===4&&i<4)return;let q=t+d,h=null;while(!OFF(q)){const p=b1[q];if(p){if((p&8)!==op)break;if(!h){h=q}else{if(VAL[p&7]>VAL[b1[h]&7]&&VAL[p&7]>VAL[mv]&&(b1[h]&7)>1)pin={a:(b1[h]&7)-1,b:(p&7)-1};break}}q+=d}});if(pin&&!chk)P('pin',pin);else if(tg.length&&tg[0][1]<5&&tg[0][0]>1&&!chk&&!sac)P('attack',{a:tg[0][1],s:tg[0][2]})}}
  if(over!=='mate'&&!bad&&!chk&&T.length<3){ // amenaza de mate si el rival no hace nada
    const parts=(()=>{C.make(m);const x=C.fen().split(' ');C.undo();return x})();parts[1]=sd?'b':'w';parts[3]='-';TH.load(parts.join(' '));if(!TH.attOther()){for(const q of TH.legal()){TH.make(q);const o=TH.over();TH.undo();if(o==='mate'){thr=true;break}}if(thr)P('threat')}}
  if(T.length<2&&!bad&&over!=='mate'){const pas=mv===1&&!m>>14&&(()=>{for(let r=t+(sd?16:-16);!OFF(r);r+=sd?16:-16)for(const d of[-1,0,1])if(!OFF(r+d)&&b1[r+d]===1+op)return false;return true})();const hv=mat(b1,0)+mat(b1,8),r=sd?7-(t>>4):t>>4;
    if(pc>1&&pc<6&&gain(b0,f,op)>0&&gain(b1,t,op)===0&&!cap)P('escape',{a:n});
    if(T.length<2&&!cap){const de=[];for(let q=0;q<120;q++)if(!OFF(q)&&q!==t&&b1[q]&&(b1[q]&8)===sd&&(b1[q]&7)<6&&gain(b0,q,op)>0&&gain(b1,q,op)===0)de.push(q);if(de.length)P('defend',{a:(b1[de[0]]&7)-1,s:de[0]})}
    if(T.length<2){if(pas&&r<5)P('passed');else if(pc===4&&r===1)P('seventh');else if(pc===4&&![...Array(8).keys()].some(i=>(b1[i*16+(t&7)]&7)===1)&&(f&7)!==(t&7))P('open');
      else if((pc===2||pc===3)&&(f>>4)===(sd?0:7)&&ply<30&&!cap)P('dev',{a:n});else if(pc===1&&ply<24&&[51,52,67,68].includes(t))P('center');
      else if(pc===2&&r<=4&&r>=2&&(sd?[-15,-17]:[15,17]).some(d=>!OFF(t+d)&&b1[t+d]===1+sd)&&![-1,1].some(d=>{for(let q=t+d+(sd?16:-16);!OFF(q);q+=sd?16:-16)if(b1[q]===1+op)return true;return false}))P('outpost');
      else if(pc===6&&hv<30&&fl!==2&&!inchk)P('kact');else if(pc>1&&pc<6&&!cap&&dist(t,ek)<dist(f,ek)&&dist(t,ek)<5&&ply>14)P('near',{a:n});else if(pc===1&&!T.length)P('space');else if(!T.length)P('improve',{a:n,n})}}
  if(k==='book'&&T.length<2)P('theory');if(k==='great')P('onlygood');if(k==='brilliant'&&a1<9999&&T.length<4)P(a1>=60?'wins':'even',{x:e1[0]});
  if(bad){if(a0>=9999&&a1<9999)P('missmate',{m:sanBest});if(a1<=-9999)P('allowmate',{m:reply});else if(rm){const rt=rm>>7&127,rc=b1[rt]&7;if(rc&&gain(b1,rt,op)>=1&&rc>1)P('allowwin',{m:reply,a:rc-1,n:rc-1});else P('allow',{m:reply})}if(a0<9999&&sanBest)P('better',{m:sanBest});P('drop',{x:e0[0],y:e1[0]})}
  return{k,tx:T.slice(0,bad?5:4),loss}}
const dist=(a,b)=>Math.max(Math.abs((a>>4)-(b>>4)),Math.abs((a&7)-(b&7)));
const TH=Core();TH.attOther=()=>{const g=grid(TH),o=TH.side^8;let k=0;for(let s=0;s<120;s++)if(!OFF(s)&&g[s]===6+o)k=s;return atkers(g,k,TH.side).length>0};
const evt=c=>Math.abs(c)>=9999?(c>0?'+':'−')+'M':(c>=0?'+':'−')+(Math.abs(c)/100).toFixed(1);
function say(r,L,fmt){const up=s=>s?s[0].toUpperCase()+s.slice(1):s,ac=i=>(PAC[L]||PNO[L])[i],nm=q=>String.fromCharCode(97+(q&7))+(8-(q>>4));
  return r.tx.map(([id,o])=>up(XT[id][L].replace(/\{(\w+)\}/g,(_,k)=>k==='n'?PNO[L][o.n??o.a]:k==='a'?ac(o.a):k==='b'?ac(o.b):k==='bn'?PNO[L][o.b]:k==='s'?nm(o.s):k==='m'?fmt(o.m):evt(o[k])))).join(L===2?'':' ')}
if(typeof module!=='undefined')module.exports={comment,say,CLS,XT,WPC};
