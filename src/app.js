// ===== CONFIGURACIÓN =====
const WEB='https://lanzarote27.github.io/chess73/'; // <- enlace de BY LANZAROTE: cámbialo por tu web si tienes otra
// app nativa (Android o Mac): añade el botón Salir y usa el Stockfish incluido, sin internet
const NAT=window.C73App||(window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.c73&&{exit(){webkit.messageHandlers.c73.postMessage('exit')}});
const SF=[...(NAT?[new URL('stockfish.js',location.href).href]:[]),'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js','https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.asm.js'];

// ===== IDIOMAS: [es, en, zh, ru, ca] =====
const LG=['es','en','zh','ru','ca'],LN=['Español','English','中文','Русский','Català'];
const TX={
cont:['Continuar partida','Continue game','继续对局','Продолжить партию','Continua la partida'],
play:['Jugar','Play','下棋','Играть','Juga'],lib:['Librería','Library','棋谱库','Библиотека','Llibreria'],
rank:['Ranking','Ranking','排行榜','Рейтинг','Rànquing'],mem:['Mi memoria','My memory','我的记录','Моя память','La meva memòria'],
col:['Luz y colores','Light and colours','光线与配色','Свет и цвета','Llum i colors'],back:['Volver','Back','返回','Назад','Torna'],
hi0:['Tu primera partida medirá tu nivel.','Your first game will measure your level.','第一局将测定你的水平。','Первая партия определит ваш уровень.','La teva primera partida mesurarà el teu nivell.'],
hi:['{n}, tu nivel es {e}.','{n}, your level is {e}.','{n}，你的等级分是 {e}。','{n}, ваш уровень — {e}.','{n}, el teu nivell és {e}.'],
opp:['Contrincante','Opponent','对手','Соперник','Contrincant'],
cal:['Primera partida','First game','首局测试','Первая партия','Primera partida'],cal2:['Un robot que se adapta a ti y mide tu nivel','A robot that adapts to you and measures your level','会适应你并测定水平的机器人','Робот подстраивается и определяет ваш уровень','Un robot que s\'adapta a tu i mesura el teu nivell'],
bot:['Robot','Robot','机器人','Робот','Robot'],bot2:['37 rivales, de 100 a 3700','37 rivals, 100 to 3700','37 个对手，100 至 3700','37 соперников, от 100 до 3700','37 rivals, de 100 a 3700'],
two:['Dos jugadores','Two players','双人对战','Два игрока','Dos jugadors'],two2:['En esta misma pantalla','On this same screen','同一屏幕','На одном экране','En aquesta mateixa pantalla'],
mode:['Modo','Mode','模式','Режим','Mode'],free:['Sin ayuda','No help','无帮助','Без помощи','Sense ajuda'],
free2:['Guarda todo y te lo muestra al terminar. Cuenta para tu nivel','Saves everything and shows it at the end. Counts for your level','保存全部信息，赛后显示。计入等级分','Всё сохраняет и показывает в конце. Влияет на уровень','Ho desa tot i t\'ho mostra al final. Compta per al teu nivell'],
help:['Con ayuda','With help','有帮助','С помощью','Amb ajuda'],
help2:['Un «?» si no fue preciso y bombilla con la mejor jugada. No cuenta para tu nivel','A “?” when imprecise, and a bulb with the best move. Does not count for your level','不准确时显示“?”，灯泡给出最佳着法。不计等级分','«?» при неточности и лампочка с лучшим ходом. Не влияет на уровень','Un «?» si no ha estat precís i bombeta amb la millor jugada. No compta per al nivell'],
colr:['Tus piezas','Your pieces','你的棋子','Ваши фигуры','Les teves peces'],first:['Claras (empiezan)','Light (move first)','浅色（先行）','Светлые (ходят первыми)','Clares (comencen)'],second:['Oscuras','Dark','深色','Тёмные','Fosques'],rnd:['Al azar','Random','随机','Случайно','A l\'atzar'],
start:['Empezar','Start','开始','Начать','Comença'],name:['Tu nombre','Your name','你的名字','Ваше имя','El teu nom'],pdef:['Jugador','Player','棋手','Игрок','Jugador'],p2:['Jugador 2','Player 2','棋手 2','Игрок 2','Jugador 2'],
sfok:['Motor Stockfish listo','Stockfish engine ready','Stockfish 引擎已就绪','Движок Stockfish готов','Motor Stockfish a punt'],sfno:['Sin Stockfish (hace falta internet). Juega el motor propio, bastante más débil que este nivel.','Stockfish unavailable (needs internet). The built-in engine plays instead, well below this level.','Stockfish 不可用（需要联网）。改用内置引擎，实力明显低于此等级。','Stockfish недоступен (нужен интернет). Играет встроенный движок, он заметно слабее этого уровня.','Sense Stockfish (cal internet). Juga el motor propi, força més feble que aquest nivell.'],sfw:['Cargando Stockfish…','Loading Stockfish…','正在加载 Stockfish…','Загрузка Stockfish…','Carregant Stockfish…'],
your:['Tu turno','Your move','轮到你','Ваш ход','El teu torn'],thk:['{n} está pensando…','{n} is thinking…','{n} 正在思考…','{n} думает…','{n} està pensant…'],turn:['Juega: {n}','To move: {n}','轮到：{n}','Ход: {n}','Juga: {n}'],chk:['¡Jaque!','Check!','将军！','Шах!','Escac!'],
bulb:['Mejor jugada','Best move','最佳着法','Лучший ход','Millor jugada'],und:['Deshacer','Undo','悔棋','Отменить','Desfés'],flip:['Girar','Flip','翻转','Повернуть','Gira'],res:['Rendirse','Resign','认输','Сдаться','Rendeix-te'],resq:['¿Quieres rendirte?','Do you want to resign?','确定认输吗？','Сдаться?','Vols rendir-te?'],
yes:['Sí','Yes','是','Да','Sí'],no:['No','No','否','Нет','No'],ok:['Aceptar','OK','确定','ОК','D\'acord'],
newq:['Hay una partida a medias. ¿Empezar otra y borrarla?','There is an unfinished game. Start another and delete it?','有未完成的对局。删除并重新开始吗？','Есть незаконченная партия. Удалить её и начать новую?','Hi ha una partida a mitges. Vols començar-ne una altra i esborrar-la?'],
win:['Has ganado','You won','你赢了','Вы победили','Has guanyat'],los:['Has perdido','You lost','你输了','Вы проиграли','Has perdut'],drw:['Tablas','Draw','和棋','Ничья','Taules'],wwin:['Ganan las claras','Light wins','浅色方胜','Победа светлых','Guanyen les clares'],bwin:['Ganan las oscuras','Dark wins','深色方胜','Победа тёмных','Guanyen les fosques'],
mate:['jaque mate','checkmate','将杀','мат','escac i mat'],stale:['rey ahogado','stalemate','逼和','пат','rei ofegat'],rep:['triple repetición','threefold repetition','三次重复','троекратное повторение','triple repetició'],fifty:['regla de 50 jugadas','50-move rule','五十回合规则','правило 50 ходов','regla de les 50 jugades'],mat:['material insuficiente','insufficient material','子力不足','недостаточно материала','material insuficient'],resign:['rendición','resignation','认输','сдача','rendició'],
rev:['Ver el análisis','See the analysis','查看分析','Смотреть анализ','Mostra l\'anàlisi'],prom:['Elige pieza','Choose a piece','选择棋子','Выберите фигуру','Tria la peça'],
lvl:['Tu nivel: {e}','Your level: {e}','你的等级分：{e}','Ваш уровень: {e}','El teu nivell: {e}'],short:['Partida muy corta: aún no puedo medir tu nivel.','Too short to measure your level yet.','对局太短，还无法测定水平。','Партия слишком короткая, уровень пока не определён.','Partida massa curta: encara no puc mesurar el teu nivell.'],norate:['Esta partida no cambia tu nivel.','This game does not change your level.','本局不影响等级分。','Партия не меняет ваш уровень.','Aquesta partida no canvia el teu nivell.'],
acc:['precisión','accuracy','准确率','точность','precisió'],bst:['mejores','best','最佳','лучшие','millors'],ina:['imprecisas','inaccurate','不准确','неточности','imprecises'],mis:['errores','mistakes','失误','ошибки','errors'],blu:['graves','blunders','大错','зевки','greus'],
ana:['Analizando… {p} %','Analysing… {p}%','分析中… {p}%','Анализ… {p} %','Analitzant… {p} %'],best:['Mejor: {m}','Best: {m}','最佳：{m}','Лучше: {m}','Millor: {m}'],pwn:['Ventaja','Advantage','优势','Перевес','Avantatge'],
auto:['Reproducir','Autoplay','自动播放','Автопросмотр','Reprodueix'],stop:['Parar','Stop','停止','Стоп','Atura'],
ladd:['Añadir una partida','Add a game','添加棋谱','Добавить партию','Afegeix una partida'],lpgn:['Pega una partida en PGN (notación inglesa)','Paste a game in PGN (English notation)','粘贴 PGN 棋谱（英文记谱）','Вставьте партию в PGN (английская нотация)','Enganxa una partida en PGN (notació anglesa)'],lbad:['No entiendo esta jugada: {m}','I can\'t read this move: {m}','无法识别这步棋：{m}','Не удалось прочитать ход: {m}','No entenc aquesta jugada: {m}'],add:['Añadir','Add','添加','Добавить','Afegeix'],find:['Buscar jugador, lugar o año','Search player, place or year','搜索棋手、地点或年份','Поиск: игрок, место, год','Cerca jugador, lloc o any'],del:['Borrar','Delete','删除','Удалить','Esborra'],mine:['Añadida por ti','Added by you','由你添加','Добавлено вами','Afegida per tu'],
rk2:['Toca un rival para retarlo. Los niveles son una escala propia de Chess 73, orientativa.','Tap a rival to challenge it. Levels are Chess 73\'s own approximate scale.','点击对手发起挑战。等级为 Chess 73 自有的近似标准。','Нажмите на соперника, чтобы вызвать его. Уровни — собственная приблизительная шкала Chess 73.','Toca un rival per reptar-lo. Els nivells són una escala pròpia de Chess 73, orientativa.'],
gms:['partidas','games','对局','партии','partides'],wns:['ganadas','won','胜','победы','guanyades'],drs:['tablas','drawn','和','ничьи','taules'],lss:['perdidas','lost','负','поражения','perdudes'],lev:['nivel','level','等级分','уровень','nivell'],
evo:['Tu evolución','Your progress','你的进步','Ваш прогресс','La teva evolució'],pha:['Precisión por fase','Accuracy by phase','各阶段准确率','Точность по стадиям','Precisió per fase'],op:['Apertura','Opening','开局','Дебют','Obertura'],mi:['Medio juego','Middlegame','中局','Миттельшпиль','Mig joc'],en:['Final','Endgame','残局','Эндшпиль','Final'],tip:['Te conviene entrenar: {p}.','Worth training: {p}.','建议训练：{p}。','Стоит тренировать: {p}.','Et convé entrenar: {p}.'],
his:['Historial','History','历史','История','Historial'],none:['Aquí aparecerán tus partidas terminadas.','Your finished games will appear here.','完成的对局会显示在这里。','Здесь появятся завершённые партии.','Aquí apareixeran les teves partides acabades.'],
code:['Código de progreso','Progress code','进度代码','Код прогресса','Codi de progrés'],code2:['Copia este código para guardar tu memoria o pasarla a otro teléfono. Incluye tus últimas 30 partidas.','Copy this code to back up your memory or move it to another phone. It holds your last 30 games.','复制此代码以备份或转移到其他手机，包含最近 30 局。','Скопируйте код, чтобы сохранить память или перенести её на другой телефон. В нём последние 30 партий.','Copia aquest codi per desar la memòria o passar-la a un altre telèfon. Inclou les teves últimes 30 partides.'],copy:['Copiar','Copy','复制','Копировать','Copia'],copd:['Copiado','Copied','已复制','Скопировано','Copiat'],cops:['Selecciona el texto y cópialo','Select the text and copy it','请选中文字并复制','Выделите текст и скопируйте','Selecciona el text i copia\'l'],load:['Recuperar','Restore','恢复','Восстановить','Recupera'],paste:['Pega aquí tu código','Paste your code here','在此粘贴代码','Вставьте код сюда','Enganxa aquí el teu codi'],cbad:['El código no es válido','The code is not valid','代码无效','Неверный код','El codi no és vàlid'],cok:['Memoria recuperada','Memory restored','已恢复记录','Память восстановлена','Memòria recuperada'],
wipe:['Borrar mi memoria','Erase my memory','清除我的记录','Стереть память','Esborra la meva memòria'],wipq:['Se borrarán tu nivel y todas tus partidas. No se puede deshacer.','Your level and all games will be erased. This cannot be undone.','将清除等级分和所有对局，无法恢复。','Уровень и все партии будут удалены безвозвратно.','S\'esborraran el teu nivell i totes les partides. No es pot desfer.'],
nost:['Este visor no guarda datos. Copia tu código de progreso antes de cerrar.','This viewer does not save data. Copy your progress code before closing.','此浏览器不保存数据，关闭前请复制进度代码。','Данные здесь не сохраняются. Скопируйте код прогресса перед закрытием.','Aquest visor no desa dades. Copia el codi de progrés abans de tancar.'],
lig:['Luz','Light','光线','Свет','Llum'],black:['Negro','Black','黑色','Чёрный','Negre'],dim:['Penumbra','Dim','昏暗','Полумрак','Penombra'],day:['Día','Day','白天','День','Dia'],pcs:['Piezas y tablero','Pieces and board','棋子与棋盘','Фигуры и доска','Peces i tauler'],
kaki:['Kaki y azul marino','Khaki and navy','卡其与藏青','Хаки и тёмно-синий','Caqui i blau marí'],marfil:['Marfil y ébano','Ivory and ebony','象牙与乌木','Слоновая кость и чёрное дерево','Ivori i banús'],lava:['Arena y lava','Sand and lava','沙与熔岩','Песок и лава','Sorra i lava'],mar:['Espuma y mar','Foam and sea','浪花与海','Пена и море','Escuma i mar'],palma:['Sol y palmera','Sun and palm','阳光与棕榈','Солнце и пальма','Sol i palmera'],contraste:['Alto contraste','High contrast','高对比度','Высокий контраст','Alt contrast'],
snd:['Sonido','Sound','声音','Звук','So'],lang:['Idioma','Language','语言','Язык','Idioma'],
pc:['peón,caballo,alfil,torre,dama,rey','pawn,knight,bishop,rook,queen,king','兵,马,象,车,后,王','пешка,конь,слон,ладья,ферзь,король','peó,cavall,alfil,torre,dama,rei'],
c_moved:['No puedes enrocar: el rey o esa torre ya se han movido.','You can\'t castle: the king or that rook has already moved.','不能易位：王或该车已经移动过。','Рокировка невозможна: король или эта ладья уже ходили.','No pots enrocar: el rei o aquella torre ja s\'han mogut.'],c_block:['No puedes enrocar: hay piezas entre el rey y la torre.','You can\'t castle: there are pieces between king and rook.','不能易位：王与车之间有棋子。','Рокировка невозможна: между королём и ладьёй есть фигуры.','No pots enrocar: hi ha peces entre el rei i la torre.'],c_check:['No puedes enrocar: el rey está en jaque.','You can\'t castle: the king is in check.','不能易位：王正被将军。','Рокировка невозможна: король под шахом.','No pots enrocar: el rei està en escac.'],c_pass:['No puedes enrocar: el rey pasaría por una casilla atacada.','You can\'t castle: the king would cross or land on an attacked square.','不能易位：王会经过或到达被攻击的格子。','Рокировка невозможна: король пройдёт через поле под боем.','No pots enrocar: el rei passaria per una casella atacada.'],
fs:['Pantalla completa','Full screen','全屏','Полный экран','Pantalla completa'],fx:['Salir de pantalla completa','Exit full screen','退出全屏','Выйти из полного экрана','Surt de pantalla completa'],exit:['Salir','Exit','退出','Выйти','Surt'],svd:['Partida guardada','Game saved','对局已保存','Партия сохранена','Partida desada'],
start0:['Posición inicial','Starting position','初始局面','Начальная позиция','Posició inicial'],mt:['mate','mate','将杀','мат','mat'],cred:['Los rivales desde 2000 usan Stockfish 10 (software libre, GPL) cuando hay internet.','Rivals from 2000 up use Stockfish 10 (free software, GPL) when online.','2000 分以上的对手在联网时使用 Stockfish 10（GPL 自由软件）。','Соперники от 2000 используют Stockfish 10 (свободное ПО, GPL) при наличии интернета.','Els rivals des de 2000 fan servir Stockfish 10 (programari lliure, GPL) quan hi ha internet.']
};
// 37 rivales: pueblos y rincones de Lanzarote, de 100 a 3700
const RV='Mala,Ye,Soo,Uga,Tao,Güime,Mozaga,Tiagua,Tahíche,Guatiza,Arrieta,Máguez,Mácher,Conil,La Asomada,Playa Honda,Masdache,Tinajo,La Santa,Órzola,Nazaret,Tabayesco,Femés,Haría,Tías,Yaiza,Teguise,El Golfo,Papagayo,Arrecife,La Geria,Janubio,Famara,Los Hervideros,La Corona,Los Jameos,Timanfaya'.split(',');
const rv=r=>RV[Math.round(r/100)-1];

// ===== MEMORIA =====
const KEY='chess73.v1';let canSave=true;
const def=()=>({v:1,name:'',elo:null,hist:[],lang:null,light:'black',set:'kaki',snd:true,mode:'free',lv:800,games:[],mine:[],cur:null});
let S=def();try{localStorage.setItem(KEY+'t','1');localStorage.removeItem(KEY+'t');const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.v===1)S={...def(),...o}}catch(e){canSave=false}
if(!LG.includes(S.lang)){const n=(navigator.language||'es').slice(0,2);S.lang=LG.includes(n)?n:'es'}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(S.games.length>20){S.games=S.games.slice(0,20);try{localStorage.setItem(KEY,JSON.stringify(S));return}catch(_){}}canSave=false}}
const t=(k,o)=>{let s=TX[k][LG.indexOf(S.lang)];if(o)for(const q in o)s=s.replace('{'+q+'}',o[q]);return s};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pname=()=>S.name||t('pdef');
let toT;function toast(s){const e=$('toast');e.textContent=s;e.hidden=false;clearTimeout(toT);toT=setTimeout(()=>e.hidden=true,2600)}
function ask(txt,btns,html){return new Promise(r=>{const d=$('dlg');d.innerHTML=`<h3>${esc(txt)}</h3>${html||''}<div class="row">${btns.map((b,i)=>`<button class="b ${i?'':'p'}" data-i="${i}">${esc(b)}</button>`).join('')}</div>`;let v=-1;
  d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){v=+b.dataset.i;d.close()}};d.onclose=()=>r(v);d.showModal()})}

// ===== PIEZAS =====
const BASE='<path d="M10 40h25v-3.4c0-2-1.600-3.600-3.600-3.600H13.600c-2 0-3.600 1.600-3.600 3.600z"/>';
const PC=[0,'<circle cx="22.5" cy="14.500" r="5.700"/><path d="M16.500 20.500h12l-2.300 3.200c.2 4 2 6.800 4.800 9.300H14c2.800-2.500 4.600-5.300 4.800-9.300z"/>'+BASE,
'<path d="M13.500 33c0-7.500 7.300-9 8-14.500-2 2-4.800 3.500-7.200 5-1.700 1-3.700.4-4.400-1.200-.6-1.500 0-3.200 1-4.700l4.600-7L15.700 5l4.700 3.200C29 8.500 34.500 15 34.500 24c0 3.300-.5 6.300-1.600 9z"/><path d="M24.500 12c4 2.200 6.300 6.500 6.300 12" fill="none"/><circle cx="18" cy="14.300" r="1.300" class="e"/>'+BASE,
'<circle cx="22.5" cy="7.300" r="2.700"/><path d="M22.5 10c5 3.800 8.200 8.300 8.200 12.800 0 2.900-1.600 4.900-3.900 6l1.700 4.200h-12l1.700-4.200c-2.300-1.100-3.900-3.100-3.900-6 0-4.500 3.200-9 8.200-12.800z"/><path d="M22.5 16v8.500M18.500 20h8" fill="none"/>'+BASE,
'<path d="M11.500 8.500h5v3.700h3.700V8.500h4.600v3.700h3.700V8.500h5V17l-3.700 3.200v9l2 3.800H13.200l2-3.800v-9L11.500 17z"/><path d="M15.200 20.200h14.600" fill="none"/>'+BASE,
'<path d="M8.500 14.500l5.300 6 2.700-10.500 4 9.300 2-11.300 2 11.300 4-9.300 2.700 10.500 5.300-6L32 33H13z"/><path d="M13.500 28.500h18" fill="none"/><g><circle cx="8.300" cy="13" r="2"/><circle cx="16.300" cy="8.600" r="2"/><circle cx="22.500" cy="6.600" r="2"/><circle cx="28.700" cy="8.600" r="2"/><circle cx="36.700" cy="13" r="2"/></g>'+BASE,
'<path d="M20.900 3.500h3.200v2.700h2.700v3h-2.700V14h-3.200V9.200h-2.700v-3h2.700z"/><path d="M22.500 15.500c2.700-3.500 12.300-3.800 12.300 3.200 0 5.500-4.800 8.300-5.600 14.300H15.800c-.8-6-5.600-8.800-5.600-14.300 0-7 9.600-6.700 12.300-3.200z"/><path d="M22.500 15.500v13M15 28.500h15" fill="none"/>'+BASE];
const pin=(k,w)=>`<g fill="var(--p${w?'w':'b'})" stroke="var(--p${w?'w':'b'}l)" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">${PC[k].replace('class="e"',`fill="var(--p${w?'w':'b'}l)" stroke="none"`)}</g>`;
const psv=p=>`<svg class="pc" viewBox="0 0 45 45" aria-hidden="true">${pin(p&7,p<8)}</svg>`;
const fig=s=>s.replace(/[KQRBN]/g,c=>'♔♕♖♗♘'['KQRBN'.indexOf(c)]+'\uFE0E');
const IC={fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',fx:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',und:'<path d="M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10H9"/>',flip:'<path d="M7 4v15M4 7l3-3 3 3M17 20V5M14 17l3 3 3-3"/>',res:'<path d="M6 21V4h12l-3 4 3 4H6"/>',a:'<path d="M18 6l-7 6 7 6zM7 6v12"/>',b:'<path d="M15 5l-7 7 7 7"/>',c:'<path d="M9 5l7 7-7 7"/>',d:'<path d="M6 6l7 6-7 6zM17 6v12"/>',auto:'<path d="M8 5l11 7-11 7z"/>',stop:'<path d="M7 7h10v10H7z"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IC[k]}</svg>`;

// ===== MOTORES =====
const own=(()=>{let w=null,q=[],busy=null,local=null;
  try{w=new Worker(URL.createObjectURL(new Blob([`const C=(${Core.toString()})();onmessage=e=>{const j=e.data;C.setup(j.mv);postMessage(j.r?C.human(j.r,j.soft):C.think(j.ms))}`],{type:'text/javascript'})));
    w.onmessage=e=>{const b=busy;busy=null;b.ok(e.data);next()};w.onerror=()=>{w=null;if(busy){q.unshift(busy);busy=null}next()}}catch(e){w=null}
  function next(){if(busy||!q.length)return;busy=q.shift();if(busy.dead&&busy.dead()){const b=busy;busy=null;b.ok(null);return next()}
    if(w)w.postMessage(busy.j);else setTimeout(()=>{local=local||Core();const b=busy;if(!b)return;local.setup(b.j.mv);const r=b.j.r?local.human(b.j.r,b.j.soft):local.think(Math.min(b.j.ms,250));busy=null;b.ok(r);next()},30)}
  return(j,dead)=>new Promise(ok=>{q.push({j,ok,dead});next()})})();
const sf={st:'wait',w:null,q:[],busy:null,
  boot(i=0){if(i>=SF.length||typeof Worker==='undefined'){sf.st='no';sfUI();return}let w,done=false;const fail=()=>{if(done)return;done=true;clearTimeout(tm);try{w&&w.terminate()}catch(e){}sf.boot(i+1)};const tm=setTimeout(fail,20000);
    try{w=new Worker(URL.createObjectURL(new Blob([`importScripts(${JSON.stringify(SF[i])})`],{type:'text/javascript'})))}catch(e){return fail()}
    w.onerror=e=>{if(!done)fail();else sf.dead()};w.onmessage=e=>{const s=typeof e.data==='string'?e.data:'';if(!done){if(s.includes('uciok')){done=true;clearTimeout(tm);sf.w=w;sf.st='ok';w.postMessage('setoption name Hash value 32');sfUI();sf.next()}return}sf.msg(s)};
    w.postMessage('uci')},
  dead(){sf.st='no';sf.w=null;const l=[sf.busy,...sf.q].filter(Boolean);sf.busy=null;sf.q=[];clearTimeout(sf.tm);l.forEach(b=>b.ok(null));sfUI()},
  msg(s){const b=sf.busy;if(!b)return;const m=/score (cp|mate) (-?\d+)/.exec(s);if(m&&!/bound/.test(s))b.cp=m[1]==='mate'?(+m[2]>0?10000:-10000):+m[2];
    if(s.startsWith('bestmove')){clearTimeout(sf.tm);sf.busy=null;b.ok({cp:b.cp||0,best:s.split(' ')[1]});sf.next()}},
  next(){if(sf.busy||!sf.q.length||!sf.w)return;const b=sf.busy=sf.q.shift();if(b.dead&&b.dead()){sf.busy=null;b.ok(null);return sf.next()}const w=sf.w;
    w.postMessage('setoption name Skill Level value '+b.j.sk);w.postMessage('position startpos'+(b.j.mv.length?' moves '+b.j.mv.join(' '):''));w.postMessage('go movetime '+b.j.ms);sf.tm=setTimeout(()=>{try{w.terminate()}catch(e){}sf.dead()},b.j.ms+15000)},
  go(j,dead){return new Promise(ok=>{sf.q.push({j,ok,dead});sf.next()})}};
const R=Core();R.load(R.START); // tablero auxiliar
// evaluación [centipeones para las claras, mejor jugada]
async function analyse(mv,dead){R.setup(mv);const o=R.over();if(o)return[o==='mate'?(R.side?10000:-10000):0,''];const s=R.side?-1:1;let r=null;
  if(sf.st==='ok')r=await sf.go({mv,ms:280,sk:20},dead);if(!r&&!(dead&&dead()))r=await own({mv,ms:420},dead);return r&&[s*r.cp,r.best]}
let book;function bookMove(san){if(!book){book=LIB.map(g=>g.m.split(' ').slice(0,10))}const o=book.filter(b=>b.length>san.length&&san.every((s,i)=>b[i]===s));return o.length?o[Math.random()*o.length|0][san.length]:null}
async function botMove(G,dead){const r=G.opp.r||G.est||800,mv=G.mv;
  if(r>=900&&mv.length<10&&Math.random()<.85){const b=bookMove(G.san);if(b){R.setup(mv);const m=R.parse(b);if(m)return R.uci(m)}}
  if(r<2000||G.opp.t==='cal')return(await own({mv,r,soft:G.opp.t==='cal'},dead)||{}).best;
  if(sf.st==='ok'){const k=(r-2000)/1700,x=await sf.go({mv,sk:Math.min(20,Math.round(5+k*17)),ms:Math.round(150+k*k*3850)},dead);if(x)return x.best}
  return(await own({mv,ms:Math.min(3000,300+(r-2000)*1.6)},dead)||{}).best}

// ===== CÁLCULOS =====
const wp=c=>100/(1+Math.exp(-.00368208*clamp(c,-1000,1000)));
const loss=(G,i)=>{const a=G.ev[i],b=G.ev[i+1];if(!a||!b)return null;if(a[1]===G.mv[i])return 0;const s=i%2?-1:1;return Math.max(0,wp(s*a[0])-wp(s*b[0]))};
const accu=l=>clamp(103.1668*Math.exp(-.04354*l)-3.1669,0,100);
const cls=l=>l==null?'':l>=20?'??':l>=10?'?':l>=5?'?!':'';
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const mySide=(G,i)=>G.opp.t==='two'||(i%2===0)===(G.me==='w');
function stats(G,side){const o={n:0,b:0,i:0,m:0,g:0},A=[];for(let i=0;i<G.mv.length;i++){if(i%2!==side)continue;const l=loss(G,i);if(l==null)continue;A.push(accu(l));if(G.ev[i][1]===G.mv[i])o.b++;const c=cls(l);if(c==='?!')o.i++;if(c==='?')o.m++;if(c==='??')o.g++}o.acc=mean(A);return o}
function levelFrom(G,prior){const L=[];for(let i=0;i<G.mv.length;i++)if(mySide(G,i)){const a=G.ev[i],b=G.ev[i+1];if(a&&b){const s=i%2?-1:1;L.push(a[1]===G.mv[i]?0:clamp(s*(clamp(a[0],-1000,1000)-clamp(b[0],-1000,1000)),0,500))}}
  return Math.round((800*prior+(L.length?3000*Math.exp(-.012*mean(L)):0)*L.length)/(prior+L.length))}
const evs=c=>Math.abs(c)>=9999?(c>0?'+':'−')+'M':(c>=0?'+':'−')+(Math.abs(c)/100).toFixed(1);

// ===== TABLERO =====
function mkBoard(el){el.innerHTML='';const c=[];for(let i=0;i<64;i++){const b=document.createElement('button');b.type='button';if((i>>3)+i&1)b.className='d';el.append(b);c.push(b)}el._c=c}
function draw(el,C,o){const fl=o.flip,nmz=t('pc').split(',');el._f=fl;for(let i=0;i<64;i++){const j=fl?63-i:i,s=(j>>3)*16+(j&7),b=el._c[i],p=C.at(s),n=C.nm(s);
  let k=(i>>3)+i&1?'d':'';if(o.last&&(o.last.slice(0,2)===n||o.last.slice(2,4)===n))k+=' l';if(o.sel===s)k+=' s';if(o.hint&&(o.hint.slice(0,2)===n||o.hint.slice(2,4)===n))k+=' h';if(o.tg&&o.tg.includes(s))k+=p?' t c':' t';if(p&&(p&7)===6&&(p&8)===C.side&&C.chk())k+=' k';b.className=k.trim();
  const h=(p?psv(p):'')+(i>55?`<span class="co f">${n[0]}</span>`:'')+(i%8?'':`<span class="co r">${n[1]}</span>`)+(o.q===n?'<span class="q">?</span>':'');if(b._h!==h){b.innerHTML=h;b._h=h}
  b._s=s;b.setAttribute('aria-label',n+(p?' '+nmz[(p&7)-1]+' '+t(p<8?'first':'second').split(/[（(]/)[0].trim():''));b.tabIndex=o.play?0:-1}
  if(o.anim){const a=cell(el,C.sq(o.anim.slice(0,2))),b=cell(el,C.sq(o.anim.slice(2,4))),g=b.querySelector('.pc');if(g&&g.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();b.style.zIndex=4;g.animate([{transform:`translate(${x.left-y.left}px,${x.top-y.top}px)`},{transform:'none'}],{duration:170,easing:'ease-out'}).onfinish=()=>b.style.zIndex=''}}}
const cell=(el,s)=>el._c[el._f?63-((s>>4)*8+(s&7)):(s>>4)*8+(s&7)];
function caps(C,white){const n=[0,1,2,2,2,1],V=[0,1,3,3,5,9],a=[0,0,0,0,0,0],b=[0,0,0,0,0,0];let d=0;for(let s=0;s<120;s++){if(s&0x88)continue;const p=C.at(s),k=p&7;if(!p||k===6)continue;(p<8?a:b)[k]++;d+=(p<8?1:-1)*V[k]}n[1]=8;const o=white?b:a;let h='';for(let k=1;k<6;k++)for(let i=o[k];i<n[k];i++)h+=psv(white?k+8:k);if(!white)d=-d;return h+(d>0?`<span style="margin-inline-start:5px">+${d}</span>`:'')}
let ac;function tick(x){if(!S.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(x?210:320,n);o.frequency.exponentialRampToValueAtTime(x?90:150,n+.07);g.gain.setValueAtTime(.22,n);g.gain.exponentialRampToValueAtTime(.001,n+.1);o.connect(g).connect(ac.destination);o.start();o.stop(n+.11)}catch(e){}}

// ===== PANTALLAS =====
const SC=['menu','setup','game','view','lib','rank','mem','col'];let scr='menu';
function go(s){scr=s;stopAuto();for(const x of SC)$(x).hidden=x!==s;render();scrollTo(0,0)}
// pantalla completa: la del navegador si existe; si no (iPhone), tablero ampliado dentro de la página
const root=document.documentElement,fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;let fsOn=false;
const fsb=x=>`<button class="b fsb" data-fs aria-label="${t(fsOn?'fx':'fs')}" title="${t(fsOn?'fx':'fs')}">${ic(fsOn?'fx':'fs')}${x?`<span>${t(fsOn?'fx':'fs')}</span>`:''}</button>`;
function fsUI(){root.classList.toggle('fs',fsOn);document.querySelectorAll('[data-fs]').forEach(b=>{b.outerHTML=fsb(b.querySelector('span'))})}
async function fsToggle(){const on=!fsOn;fsOn=on;fsUI();try{if(on){const f=root.requestFullscreen||root.webkitRequestFullscreen;if(f)await f.call(root)}else if(fsEl())await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{fsOn=!!fsEl();fsUI()});
document.addEventListener('click',e=>{if(e.target.closest('[data-fs]'))fsToggle()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&fsOn&&!fsEl()&&!$('dlg').open)fsToggle()});
const topb=(k)=>`<div class="top"><button class="b" data-go="menu">${t('back')}</button><h2>${t(k)}</h2>${fsb()}</div>`;
function render(){document.documentElement.lang=S.lang==='zh'?'zh-Hans':S.lang;document.documentElement.dataset.light=S.light;document.documentElement.dataset.set=S.set;document.querySelector('[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();({menu,setup,game:gdraw,view:vdraw,lib,rank,mem,col})[scr]()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){if(b.id==='gback'&&S.cur&&S.cur.mv.length&&canSave)toast(t('svd'));go(b.dataset.go)}});
function menu(){
  $('hero').innerHTML=`<path d="M0 218L62 150l26 10 22-26 34 30 40-54 30 6 34 48 26-22 40 36 30-18 56 58v30H0z" fill="var(--bg3)"/><path d="M184 110l30 6 34 48-26-10-14 20-20-14-20 12z" fill="var(--ln)"/>${[...Array(8)].map((_,i)=>`<path d="M${i*50} 248h50v26h-50z" fill="var(--s${i%2?'d':'l'})"/><path d="M${i*50} 274h50v26h-50z" fill="var(--s${i%2?'l':'d'})"/>`).join('')}<g transform="translate(218 20) scale(-5.700 5.700) translate(-0 0)">${pin(2,true)}</g><g transform="translate(182 20) scale(5.700)">${pin(2,false)}</g>`;
  $('hello').textContent=(S.elo?t('hi',{n:pname(),e:S.elo}):t('hi0'))+(canSave?'':' '+t('nost'));
  $('mfs').innerHTML=fsb(true)+(NAT?`<button class="b" id="xx">${t('exit')}</button>`:'');if(NAT)$('xx').onclick=()=>{save();NAT.exit()};$('mbtn').innerHTML=(S.cur?`<button class="b p w" data-go="game">${t('cont')}</button>`:'')+`<button class="b ${S.cur?'':'p'} w" data-go="setup">${t('play')}</button>`+['lib','rank','mem','col'].map(k=>`<button class="b" data-go="${k}">${t(k)}</button>`).join('');
  $('langs').innerHTML=LN.map((n,i)=>`<button class="b" lang="${LG[i]}" data-lang="${LG[i]}" aria-pressed="${LG[i]===S.lang}">${n}</button>`).join('');
  $('by').innerHTML=WEB?`<a href="${esc(WEB)}" target="_blank" rel="noopener">BY LANZAROTE</a>`:'BY LANZAROTE';$('by').innerHTML+='<div class="mut" style="font-size:14px;font-weight:550">Upload from Lanzarote</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){S.lang=b.dataset.lang;save();render()}});

let F={o:null,c:'r'};
function setup(){if(!F.o||(F.o==='cal'&&S.elo))F.o=S.elo?'bot':'cal';const cal=F.o==='cal',B=(g,v,k,d)=>`<button class="b" data-f="${g}" data-v="${v}" aria-pressed="${(g==='m'?S.mode:F[g])===v}">${t(k)}${d?`<small>${t(d)}</small>`:''}</button>`;
  $('setup').innerHTML=topb('play')+`<div class="nar">
  <div class="sec"><label for="pn"><h3>${t('name')}</h3></label><input id="pn" maxlength="24" autocomplete="nickname" value="${esc(S.name)}" placeholder="${t('pdef')}"></div>
  <div class="sec"><h3>${t('opp')}</h3><div class="op">${S.elo?'':B('o','cal','cal','cal2')}${B('o','bot','bot','bot2')}${B('o','two','two','two2')}</div>
  ${F.o==='bot'?`<div class="lv"><span id="ln" style="font-size:20px;font-weight:700"></span><b id="le"></b></div><input type="range" id="lr" min="100" max="3700" step="100" value="${S.lv}" aria-label="${t('lev')}"><p class="mut" id="lsf"></p>`:''}</div>
  ${cal?'':`<div class="sec"><h3>${t('mode')}</h3><div class="op">${B('m','free','free','free2')}${B('m','help','help','help2')}</div></div>`}
  ${F.o==='two'?'':`<div class="sec"><h3>${t('colr')}</h3><div class="op">${B('c','w','first')}${B('c','b','second')}${B('c','r','rnd')}</div></div>`}
  <button class="b p" id="gost" style="width:100%;min-height:58px;font-size:18px">${t('start')}</button></div>`;
  $('pn').oninput=e=>{S.name=e.target.value.trim();save()};if(F.o==='bot'){$('lr').oninput=e=>{S.lv=+e.target.value;save();sfUI()};sfUI()}$('gost').onclick=startGame}
function sfUI(){if(scr!=='setup'||!$('lr'))return;$('ln').textContent=rv(S.lv)+' · '+rkn(S.lv);$('le').textContent=S.lv;$('lsf').textContent=S.lv<2000?'':t(sf.st==='ok'?'sfok':sf.st==='no'?'sfno':'sfw')}
const rkn=r=>{const s=t('pc').split(',')[r<700?0:r<1300?1:r<1900?2:r<2500?3:r<3100?4:5];return s[0].toUpperCase()+s.slice(1)};
$('setup').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const v=b.dataset.v;if(b.dataset.f==='m')S.mode=v;else F[b.dataset.f]=v;save();setup()});
async function startGame(){if(S.cur&&S.cur.mv.length&&await ask(t('newq'),[t('yes'),t('no')]))return;
  S.cur={id:Date.now(),mv:[],san:[],ev:[],opp:F.o==='bot'?{t:'bot',r:S.lv}:{t:F.o},me:F.o==='two'?'w':F.c==='r'?(Math.random()<.5?'w':'b'):F.c,mode:F.o==='cal'?'free':S.mode,date:Date.now(),bulb:0,est:800};save();loadGame();go('game')}

// ----- partida -----
const P=Core();P.load(P.START);let sel=-1,hint='',flip=false,thinking=false,gen=0;mkBoard($('gb'));mkBoard($('vb'));
const onm=G=>G.opp.t==='two'?t('p2'):G.opp.t==='cal'?'Chess 73':rv(G.opp.r);
function loadGame(){const G=S.cur;gen++;sel=-1;hint='';thinking=false;if(!G)return;P.setup(G.mv);flip=G.me==='b';pump();nextTurn()}
const myTurn=()=>{const G=S.cur;return G&&!thinking&&(G.opp.t==='two'||(P.side===0)===(G.me==='w'))};
function dead(id,n){const g=gen;return()=>g!==gen||!S.cur||S.cur.id!==id||S.cur.mv.length<n}
let pend=new Set();
function pump(){const G=S.cur;if(!G)return;for(let i=0;i<=G.mv.length;i++){const k=gen+':'+i;if(G.ev[i]||pend.has(k))continue;pend.add(k);const d=dead(G.id,i);analyse(G.mv.slice(0,i),d).then(r=>{pend.delete(k);if(!r)return;if(d()){if(G.res&&!G.ev[i])G.ev[i]=r;return}G.ev[i]=r;if(G.opp.t==='cal')G.est=clamp(levelFrom(G,5),100,2400);save();if(scr==='game'&&G.mode==='help')gdraw()})}}
async function nextTurn(){const G=S.cur;if(!G)return;const o=P.over();if(o)return finish(o==='mate'?(P.side?'1-0':'0-1'):'1/2-1/2',o);
  if(G.opp.t==='two'||(P.side===0)===(G.me==='w'))return;
  thinking=true;gdraw();const g=gen,t0=Date.now(),u=await botMove(G,()=>g!==gen);if(g!==gen)return;const w=(G.opp.r>=2000?300:500+Math.random()*900)-(Date.now()-t0);if(w>0)await new Promise(r=>setTimeout(r,w));if(g!==gen)return;thinking=false;const m=(u&&P.find(u))||P.legal()[0];play(m,true)}
function play(m,an){const G=S.cur,u=P.uci(m),x=P.at(m>>7&127);G.san.push(P.san(m));P.make(m);G.mv.push(u);sel=-1;hint='';save();tick(x);pump();gdraw(an?u:null);nextTurn()}
function lastMine(G){for(let i=G.mv.length-1;i>=0;i--)if(mySide(G,i))return i;return-1}
function gdraw(an){const G=S.cur;if(!G)return go('menu');const last=G.mv[G.mv.length-1],H=G.mode==='help';let q='';if(H){const i=lastMine(G);if(i>=0&&i>=G.mv.length-2){const l=loss(G,i);if(l>=5&&(i===G.mv.length-1||G.mv[i+1].slice(2,4)!==G.mv[i].slice(2,4)))q=G.mv[i].slice(2,4)}}
  const tg=sel>=0?P.legal().filter(m=>(m&127)===sel).flatMap(m=>{const x=m>>7&127;return m>>17===2?[x,x>sel?sel+3:sel-4]:[x]}):[];
  draw($('gb'),P,{flip,last,sel,hint,tg,q,play:true,anim:typeof an==='string'?an:null});
  const bar=(id,w)=>{const me=(G.me==='w')===w,e=$(id);e.className='pl'+((P.side===0)===w?' on':'');e.innerHTML=`<span class="dot" style="background:var(--p${w?'w':'b'});border-color:var(--p${w?'w':'b'}l)"></span><b>${esc(me?pname():onm(G))}</b><span class="mut">${me?(G.opp.t==='two'?'':S.elo||''):G.opp.r||''}</span><span class="cap">${caps(P,w)}</span>`};
  bar('p1',flip);bar('p2',!flip);$('gback').textContent=t('exit');$('gfs').innerHTML=fsb();$('gt').textContent=t(H?'help':'free');
  $('gs').textContent=(P.chk()?t('chk')+' ':'')+(thinking?t('thk',{n:onm(G)}):G.opp.t==='two'?t('turn',{n:(P.side===0)===(G.me==='w')?pname():t('p2')}):t('your'));
  const B=(k,dis)=>`<button class="b" data-g="${k}" ${dis?'disabled':''}>${ic(k)}${t(k)}</button>`;
  $('gbar').innerHTML=(H?B('bulb',!myTurn())+B('und',G.mv.length<1||thinking):'')+B('flip')+B('res',!G.mv.length);
  $('gm').innerHTML=mlist(G.san,-1,i=>H&&mySide(G,i)&&loss(G,i)>=5?'?':'',false);$('gm').scrollLeft=1e6;$('gm').scrollTop=1e6}
function mlist(san,on,mark,btn){let h='';san.forEach((s,i)=>{if(i%2===0)h+=`<i>${i/2+1}.</i>`;const x=fig(esc(s))+(mark?mark(i):'');h+=btn?`<button data-p="${i+1}" class="${i+1===on?'on':''}">${x}</button>`:`<span class="${i===san.length-1?'on':''}">${x}</span>`});return h||`<i>${t('start0')}</i>`}
$('gbar').addEventListener('click',async e=>{const b=e.target.closest('[data-g]');if(!b)return;const G=S.cur,k=b.dataset.g;
  if(k==='flip'){flip=!flip;gdraw()}
  if(k==='bulb'){const n=G.mv.length,g=gen;let v=G.ev[n];if(!v){b.disabled=true;v=await analyse(G.mv.slice());if(g!==gen||!S.cur||S.cur.mv.length!==n)return;if(v)G.ev[n]=v}if(v){hint=v[1];G.bulb++;save();gdraw()}}
  if(k==='und'){gen++;let n=1;if(G.opp.t!=='two'&&(P.side===0)===(G.me==='w'))n=2;n=Math.min(n,G.mv.length);if(G.opp.t!=='two'&&G.me==='b'&&G.mv.length<2)return;G.mv.length-=n;G.san.length-=n;G.ev.length=Math.min(G.ev.length,G.mv.length+1);P.setup(G.mv);sel=-1;hint='';save();pump();gdraw();nextTurn()}
  if(k==='res'){if(await ask(t('resq'),[t('yes'),t('no')])||!S.cur)return;finish(G.opp.t==='two'?(P.side?'1-0':'0-1'):G.me==='w'?'0-1':'1-0','resign')}});
// enroque: vale el rey dos casillas o el rey sobre su torre. Devuelve la casilla final del rey
function castleTo(s,to){const h=P.side?4:116;if(s!==h||P.at(s)!==P.side+6)return to;const rk=P.at(to)===P.side+4;let sh;if(rk&&to===h+3||to===h+2&&!P.at(to))sh=true;else if(rk&&to===h-4||to===h-2&&!P.at(to))sh=false;else return to;const w=P.castleWhy(sh);if(w){toast(t('c_'+w));return to}return sh?h+2:h-2}
async function tryMove(s,to,an){to=castleTo(s,to);const ms=P.legal().filter(m=>(m&127)===s&&(m>>7&127)===to);if(!ms.length)return false;let m=ms[0];
  if(ms.length>1){const g=gen,w=P.side===0,O=[5,4,3,2];const d=$('dlg');const k=await new Promise(r=>{let v=0;d.innerHTML=`<h3>${t('prom')}</h3><div class="pr" style="margin-top:12px">${O.map(k=>`<button class="b" data-k="${k}" aria-label="${t('pc').split(',')[k-1]}" style="background:var(--sl)">${psv(w?k:k+8)}</button>`).join('')}</div>`;d.onclick=e=>{const b=e.target.closest('[data-k]');if(b){v=+b.dataset.k;d.close()}};d.onclose=()=>r(v);d.showModal()});if(!k||g!==gen){sel=-1;gdraw();return true}m=ms.find(x=>(x>>14&7)===k)}
  play(m,an);return true}
{const el=$('gb');let dr=null;const own1=s=>P.at(s)&&(P.at(s)&8)===P.side;
 el.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||!myTurn()||e.button)return;const s=b._s;e.preventDefault();
   if(own1(s)&&sel>=0&&castleTo(sel,s)!==s){tryMove(sel,s,true);return}if(own1(s)){const was=sel===s;sel=s;gdraw();dr={s,b,was,x:e.clientX,y:e.clientY,g:null,id:e.pointerId}}else if(sel>=0){const f=sel;tryMove(f,s,true).then(k=>{if(!k){sel=-1;gdraw()}})}});
 addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;if(!dr.g){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<6)return;const w=dr.b.getBoundingClientRect().width*(e.pointerType==='touch'?1.5:1.1);dr.g=document.createElement('div');dr.g.className='ghost';dr.g.style.width=dr.g.style.height=w+'px';dr.g.innerHTML=psv(P.at(dr.s));document.body.append(dr.g);const p=dr.b.querySelector('.pc');if(p)p.style.opacity=.25}dr.g.style.left=e.clientX+'px';dr.g.style.top=e.clientY+'px'});
 const up=e=>{if(!dr||e.pointerId!==dr.id)return;const d=dr;dr=null;const p=d.b.querySelector('.pc');if(p)p.style.opacity='';if(!d.g){if(d.was){sel=-1;gdraw()}return}d.g.remove();if(e.type==='pointercancel')return;const c=document.elementFromPoint(e.clientX,e.clientY),b=c&&c.closest('#gb button');if(b&&b._s!==d.s)tryMove(d.s,b._s,false)};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 el.addEventListener('click',e=>{if(e.detail)return;const b=e.target.closest('button');if(!b||!myTurn())return;const s=b._s;if(own1(s)&&!(sel>=0&&castleTo(sel,s)!==s)){sel=sel===s?-1:s;gdraw()}else if(sel>=0)tryMove(sel,s,true)})}

async function finish(res,why){const G=S.cur;gen++;G.res=res;G.why=why;G.end=Date.now();thinking=false;S.cur=null;S.games.unshift(G);if(S.games.length>200)S.games.length=200;save();P.setup(G.mv);
  const last=G.mv[G.mv.length-1];draw($('gb'),P,{flip,last});
  const my=res==='1/2-1/2'?.5:(res==='1-0')===(G.me==='w')?1:0,two=G.opp.t==='two';let lvl=t('norate');
  await fill(G,p=>{$('gs').textContent=t('ana',{p})},G.opp.t==='cal'?0:-1);
  const mine=G.mv.filter((_,i)=>mySide(G,i)).length;
  if(G.opp.t==='cal'){if(mine<8)lvl=t('short');else{S.elo=clamp(Math.round(levelFrom(G,2)+(my-.5)*200),100,3700);G.elo=S.elo;S.hist.push([G.end,S.elo]);lvl=t('lvl',{e:S.elo})}}
  else if(G.opp.t==='bot'&&G.mode==='free'&&S.elo&&mine>0){const ex=1/(1+10**((G.opp.r-S.elo)/400)),d=Math.round((S.hist.length<10?40:24)*(my-ex));S.elo=clamp(S.elo+d,100,3700);G.elo=S.elo;G.d=d;S.hist.push([G.end,S.elo]);lvl=t('lvl',{e:S.elo})+` (${d>=0?'+':''}${d})`}
  save();const ti=two?(my===.5?t('drw'):t(res==='1-0'?'wwin':'bwin')):t(my===1?'win':my?'drw':'los');
  if(scr!=='game')return;const a=await ask(ti,[t('rev'),t('back')],`<p class="mut">${t(why)}</p>${two?'':`<p style="margin-top:12px;font-size:20px;font-weight:750">${lvl}</p>`}`);if(S.cur)return;if(a===0)openView(G,'mem');else go('menu')}
// completa el análisis que falte
async function fill(G,cb,first){if(first===-1)return;for(let i=0;i<=G.mv.length;i++){if(!G.ev[i])G.ev[i]=await analyse(G.mv.slice(0,i));cb&&cb(Math.round(100*i/Math.max(1,G.mv.length)))}save()}

// ----- visor: librería y análisis -----
let V=null,at=0,au=null,vtok=0;const Q=Core();Q.load(Q.START);
function openView(G,from){V=G;V.from=from;at=0;if(G.lib){if(!G.mv){Q.load(Q.START);G.mv=[];G.san=G.m.split(' ');for(const s of G.san){const m=Q.parse(s);G.mv.push(Q.uci(m));Q.make(m)}}G.ev=G.ev||[]}else at=G.mv.length;go('view');const k=++vtok;
  if(!G.lib)(async()=>{for(let i=0;i<=G.mv.length;i++){if(k!==vtok)return;if(!G.ev[i]){const r=await analyse(G.mv.slice(0,i),()=>k!==vtok);if(!r)return;G.ev[i]=r;if(scr==='view'&&i%2===0)vdraw()}}save();if(scr==='view'&&k===vtok)vdraw()})()}
function stopAuto(){clearInterval(au);au=null}
function vgo(n,an){const o=at;at=clamp(n,0,V.mv.length);vdraw(an&&at===o+1?V.mv[at-1]:null);if(at!==o&&an)tick(V.san[at-1]&&V.san[at-1].includes('x'));if(V.lib&&!V.ev[at]){const n0=at,v=V;setTimeout(()=>{if(V===v&&at===n0&&scr==='view'&&!v.ev[n0])analyse(v.mv.slice(0,n0),()=>V!==v||at!==n0).then(r=>{if(r){v.ev[n0]=r;if(V===v&&at===n0&&scr==='view')vdraw()}})},150)}}
let vflip=false;
function vdraw(an){const G=V;if(!G)return go('menu');Q.setup(G.mv.slice(0,at));const e=G.ev[at],L=G.lib,prev=at?loss(G,at-1):null;
  draw($('vb'),Q,{flip:vflip!==(!L&&G.me==='b'),last:G.mv[at-1],anim:typeof an==='string'?an:null,hint:!L&&prev>=5&&G.ev[at-1]?null:null});
  const f=vflip!==(!L&&G.me==='b'),nm=w=>L?(w?G.w:G.b):(G.me==='w')===w?pname():onm(G),bar=(id,w)=>{$(id).className='pl'+(at<G.mv.length&&(Q.side===0)===w?' on':'');$(id).innerHTML=`<span class="dot" style="background:var(--p${w?'w':'b'});border-color:var(--p${w?'w':'b'}l)"></span><b>${esc(nm(w))}</b><span class="cap">${caps(Q,w)}</span>`};bar('v1',f);bar('v2',!f);
  $('vback').textContent=t('back');$('vfs').innerHTML=fsb();$('vt').textContent=L?`${G.e||''} ${G.y||''}`.trim()||t('lib'):t('rev');
  const B=(k,l,d)=>`<button class="b" data-n="${k}" aria-label="${l}" ${d?'disabled':''}>${ic(k)}</button>`;
  $('vbar').innerHTML=B('a','|<',!at)+B('b','<',!at)+B(au?'stop':'auto',t(au?'stop':'auto'),at>=G.mv.length&&!au)+B('c','>',at>=G.mv.length)+B('d','>|',at>=G.mv.length)+B('flip',t('flip'));
  $('vev').firstElementChild.style.width=(e?wp(e[0]):50)+'%';
  let s=e?`<b>${evs(e[0])}</b> `:'…';const bs=(i)=>{const v=G.ev[i];if(!v||!v[1])return'';R.setup(G.mv.slice(0,i));const m=R.find(v[1]);return m?fig(R.san(m)):''};
  if(!L&&at&&prev!=null&&G.ev[at-1][1]!==G.mv[at-1])s+=`<span class="mut">${(at+1>>1)+(at%2?'. ':'… ')}${fig(G.san[at-1])}${cls(prev)} · ${t('best',{m:bs(at-1)})}</span>`;else if(e&&e[1])s+=`<span class="mut">${t('best',{m:bs(at)})}</span>`;$('vi').innerHTML=s;
  if(L)$('vn').innerHTML=`<p class="note">${esc(G.n?G.n[LG.indexOf(S.lang)]:t('mine'))}</p><p class="mut">${esc(G.r)} · ${G.mv.length+1>>1}</p>`+(G.own?`<div><button class="b" data-n="del">${t('del')}</button></div>`:'');
  else{const two=G.opp.t==='two',X=side=>{const o=stats(G,side);return`<div class="st">${[[o.acc==null?'–':Math.round(o.acc)+'%','acc'],[o.b,'bst'],[o.i,'ina'],[o.m,'mis'],[o.g,'blu']].map(x=>`<div><b>${x[0]}</b>${t(x[1])}</div>`).join('')}</div>`},me=G.me==='w'?0:1,done=G.ev.filter(Boolean).length,tot=G.mv.length+1;
    let pts='';for(let i=0;i<tot;i++)if(G.ev[i])pts+=` ${(i/Math.max(1,tot-1)*300).toFixed(1)},${(100-wp(G.ev[i][0])).toFixed(1)}`;const fx=G.ev.findIndex(Boolean);
    $('vn').innerHTML=(done<tot?`<p class="mut">${t('ana',{p:Math.round(100*done/tot)})}</p>`:'')+(two?`<b>${esc(pname())}</b>${X(0)}<b>${t('p2')}</b>${X(1)}`:X(me))+`<svg class="gr" id="vg" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="${t('pwn')}"><path d="M0 50H300" stroke="var(--ln)" vector-effect="non-scaling-stroke"/><polyline points="${pts}" fill="none" stroke="var(--ac)" stroke-width="2.500" vector-effect="non-scaling-stroke"/><path d="M${at/Math.max(1,tot-1)*300} 0V100" stroke="var(--ink)" vector-effect="non-scaling-stroke"/></svg>`}
  $('vm').innerHTML=mlist(G.san,at,L?null:i=>cls(loss(G,i)),true);const on=$('vm').querySelector('.on');if(on){const m=$('vm');m.scrollLeft=on.offsetLeft-m.offsetLeft-m.clientWidth/2;m.scrollTop=on.offsetTop-m.offsetTop-m.clientHeight/2}}
$('vback').onclick=()=>go(V.from);
$('view').addEventListener('click',async e=>{const p=e.target.closest('[data-p]'),n=e.target.closest('[data-n]');if(p){stopAuto();return vgo(+p.dataset.p)}
  const g=e.target.closest('#vg');if(g){const r=g.getBoundingClientRect();return vgo(Math.round((e.clientX-r.left)/r.width*V.mv.length))}if(!n)return;const k=n.dataset.n;if(k==='auto'){au=setInterval(()=>{if(at>=V.mv.length){stopAuto();vdraw()}else vgo(at+1,true)},1300);return vgo(at+1,true)}const was=au;stopAuto();if(k==='stop')return vdraw();if(k==='a')vgo(0);if(k==='b')vgo(at-1);if(k==='c')vgo(at+1,true);if(k==='d')vgo(1e4);if(k==='flip'){vflip=!vflip;vdraw()}
  if(k==='del'){if(await ask(t('del')+'?',[t('yes'),t('no')]))return;S.mine=S.mine.filter(x=>x.id!==V.id);save();go('lib')}});
addEventListener('keydown',e=>{if(scr!=='view'||/INPUT|TEXTAREA/.test(e.target.tagName)||$('dlg').open)return;if(e.key==='ArrowLeft'){stopAuto();vgo(at-1)}if(e.key==='ArrowRight'){stopAuto();vgo(at+1,true)}});

// ----- librería -----
LIB.forEach(g=>g.lib=true);
function lib(){$('lib').innerHTML=topb('lib')+`<div class="sec"><input id="lq" type="search" placeholder="${t('find')}" aria-label="${t('find')}"></div><div class="li" id="ll" style="margin-bottom:28px"></div><div class="sec nar"><label for="lp"><h3>${t('ladd')}</h3><span class="mut">${t('lpgn')}</span></label><textarea id="lp" spellcheck="false" placeholder='[White "…"] [Black "…"] 1. e4 e5 2. Nf3 …'></textarea><div><button class="b p" id="la">${t('add')}</button></div></div>`;
  const all=[...S.mine.map(g=>({...g,lib:true,own:true})),...LIB],li=LG.indexOf(S.lang),f=()=>{const q=$('lq').value.trim().toLowerCase();$('ll').innerHTML=all.map((g,i)=>[g,i]).filter(([g])=>!q||[g.w,g.b,g.e,g.y].join(' ').toLowerCase().includes(q)).map(([g,i])=>`<button data-l="${i}"><b>${esc(g.w)} – ${esc(g.b)}</b><em>${esc(g.r)}</em><small>${esc([g.e,g.y].filter(Boolean).join(', '))}. ${esc(g.n?g.n[li]:t('mine'))}</small></button>`).join('')};f();$('lq').oninput=f;
  $('ll').onclick=e=>{const b=e.target.closest('[data-l]');if(b)openView(all[+b.dataset.l],'lib')};
  $('la').onclick=()=>{const x=$('lp').value,h=k=>(new RegExp('\\['+k+'\\s+"([^"]*)"').exec(x)||[])[1];let b=x.replace(/\[[A-Za-z]+\s+"[^"]*"\]/g,' ').replace(/\{[^}]*\}/g,' ').replace(/;.*$/gm,' ');while(/\([^()]*\)/.test(b))b=b.replace(/\([^()]*\)/g,' ');
    const r=(/(1-0|0-1|1\/2-1\/2)\s*$/.exec(b.trim())||[])[1];const ts=b.replace(/\d+\.+/g,' ').replace(/\$\d+/g,' ').split(/\s+/).filter(s=>s&&!/^(1-0|0-1|1\/2-1\/2|\*|[!?]+)$/.test(s));if(!ts.length)return;R.load(R.START);const o=[];for(const s of ts){const m=R.parse(s);if(!m)return toast(t('lbad',{m:s.slice(0,12)}));o.push(R.san(m));R.make(m)}
    S.mine.unshift({id:Date.now(),w:h('White')||'?',b:h('Black')||'?',y:((h('Date')||'').match(/^\d{4}/)||[''])[0],e:(h('Event')||h('Site')||'').replace(/^\?$/,''),r:h('Result')||r||'*',m:o.join(' ')});save();lib()}}

// ----- ranking -----
function rec(r){let w=0,l=0,d=0;for(const g of S.games)if(g.opp.t==='bot'&&g.opp.r===r){if(g.res==='1/2-1/2')d++;else if((g.res==='1-0')===(g.me==='w'))w++;else l++}return w+l+d?`${w}–${l}${d?'–'+d:''}`:''}
function rank(){let h='',me=S.elo;const M=()=>{h+=`<button class="me" data-go="mem"><b>${me}</b><span><b>${esc(pname())}</b></span><em>${rkn(me)}</em></button>`;me=null};for(let r=3700;r>=100;r-=100){if(me&&me>=r)M();h+=`<button data-r="${r}"><b>${r}</b><span>${rv(r)}</span><em>${rec(r)||`<span class="mut" style="font-weight:450">${rkn(r)}</span>`}</em></button>`}if(me)M();
  $('rank').innerHTML=topb('rank')+`<div class="nar"><p class="mut" style="margin-bottom:14px">${t('rk2')} ${t('cred')}</p><div class="li rk">${h}</div></div>`;const m=$('rank').querySelector('.me');if(m)setTimeout(()=>scr==='rank'&&m.scrollIntoView({block:'center'}),30)}
$('rank').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){S.lv=+b.dataset.r;F.o='bot';save();go('setup')}});

// ----- memoria -----
function mem(){let w=0,l=0,d=0;const A=[],ph=[[],[],[]];for(const g of S.games){if(g.opp.t==='two')continue;if(g.res==='1/2-1/2')d++;else if((g.res==='1-0')===(g.me==='w'))w++;else l++;for(let i=0;i<g.mv.length;i++)if(mySide(g,i)){const x=loss(g,i);if(x==null)continue;const a=accu(x);A.push(a);ph[i<20?0:i<60?1:2].push(a)}}
  const pm=ph.map(x=>x.length>=5?mean(x):null),lo=pm.reduce((b,x,i)=>x!=null&&(b<0||x<pm[b])?i:b,-1),H=S.hist.slice(-60).map(x=>x[1]);let gr='';if(H.length>1){const mn=Math.min(...H)-20,mx=Math.max(...H)+20;gr=`<div class="sec"><h3>${t('evo')}</h3><svg class="gr" style="cursor:default" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${H.map((v,i)=>`${i/(H.length-1)*300},${96-(v-mn)/(mx-mn)*92}`).join(' ')}" fill="none" stroke="var(--ac)" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg><div class="lv mut"><span>${H[0]}</span><span>${H[H.length-1]}</span></div></div>`}
  const lc=LG.indexOf(S.lang),dt=x=>new Date(x).toLocaleDateString(['es','en-GB','zh-CN','ru','ca'][lc],{day:'numeric',month:'short',year:'numeric'}),rs=g=>g.opp.t==='two'?g.res:g.res==='1/2-1/2'?t('drw'):t((g.res==='1-0')===(g.me==='w')?'win':'los');
  $('mem').innerHTML=topb('mem')+`<div class="nar">${canSave?'':`<p class="sec" style="color:var(--bad)">${t('nost')}</p>`}<div class="sec"><label for="mn"><h3>${t('name')}</h3></label><input id="mn" maxlength="24" value="${esc(S.name)}" placeholder="${t('pdef')}"></div>
  <div class="sec st">${[[S.elo||'–','lev'],[w+l+d,'gms'],[w,'wns'],[d,'drs'],[l,'lss'],[A.length?Math.round(mean(A))+'%':'–','acc']].map(x=>`<div><b>${x[0]}</b>${t(x[1])}</div>`).join('')}</div>${gr}
  ${lo>=0?`<div class="sec"><h3>${t('pha')}</h3><div class="bars">${['op','mi','en'].map((k,i)=>`<span>${t(k)}</span><div><i style="width:${pm[i]||0}%"></i></div><b>${pm[i]==null?'–':Math.round(pm[i])+'%'}</b>`).join('')}</div>${pm.filter(x=>x!=null).length>1?`<p>${t('tip',{p:t(['op','mi','en'][lo]).toLowerCase()})}</p>`:''}</div>`:''}
  <div class="sec"><h3>${t('his')}</h3>${S.games.length?`<div class="li" id="hl">${S.games.map((g,i)=>`<button data-h="${i}"><b>${esc(onm(g))}${g.opp.r?' · '+g.opp.r:''}</b><em>${rs(g)}${g.d!=null?` <span class="mut">${g.d>=0?'+':''}${g.d}</span>`:''}</em><small>${dt(g.end)} · ${t(g.mode)} · ${g.mv.length+1>>1}</small></button>`).join('')}</div>`:`<p class="mut">${t('none')}</p>`}</div>
  <div class="sec"><h3>${t('code')}</h3><p class="mut">${t('code2')}</p><textarea id="cx" readonly spellcheck="false" aria-label="${t('code')}"></textarea><div><button class="b p" id="cc">${t('copy')}</button></div><textarea id="ci" spellcheck="false" placeholder="${t('paste')}" aria-label="${t('paste')}"></textarea><div class="row"><button class="b" id="cl">${t('load')}</button><button class="b" id="cw" style="color:var(--bad)">${t('wipe')}</button></div></div></div>`;
  $('cx').value=enc();$('mn').oninput=e=>{S.name=e.target.value.trim();save();$('cx').value=enc()};if($('hl'))$('hl').onclick=e=>{const b=e.target.closest('[data-h]');if(b)openView(S.games[+b.dataset.h],'mem')};
  $('cc').onclick=async()=>{try{await navigator.clipboard.writeText($('cx').value);toast(t('copd'))}catch(e){$('cx').focus();$('cx').select();let k=false;try{k=document.execCommand('copy')}catch(_){}toast(t(k?'copd':'cops'))}};
  $('cl').onclick=()=>{if(!$('ci').value.trim())return;if(dec($('ci').value)){save();loadGame();render();toast(t('cok'))}else toast(t('cbad'))};
  $('cw').onclick=async()=>{if(await ask(t('wipq'),[t('del'),t('no')]))return;const k={lang:S.lang,light:S.light,set:S.set,snd:S.snd};S={...def(),...k};F.o=null;gen++;save();render()}}
const b64=s=>{let o='';for(const b of new TextEncoder().encode(s))o+=String.fromCharCode(b);return btoa(o)},ub64=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
const okG=g=>g&&typeof g==='object'&&Number.isFinite(g.id)&&Array.isArray(g.mv)&&g.mv.every(u=>/^[a-h][1-8][a-h][1-8][nbrq]?$/.test(u))&&g.opp&&['bot','two','cal'].includes(g.opp.t)&&(g.opp.t!=='bot'||RV[g.opp.r/100-1])&&/^[wb]$/.test(g.me)&&/^(free|help)$/.test(g.mode)&&(!g.res||/^(1-0|0-1|1\/2-1\/2)$/.test(g.res)&&TX[g.why]&&Number.isFinite(g.end));
function enc(){return'C73.'+b64(JSON.stringify({v:1,name:S.name,elo:S.elo,hist:S.hist.slice(-60),games:S.games.slice(0,30),mine:S.mine.slice(0,30),cur:S.cur}))}
function fixG(g){if(!okG(g)||!R.setup(g.mv))return null;R.load(R.START);const san=[];for(const u of g.mv){const m=R.find(u);san.push(R.san(m));R.make(m)}
  const n={id:g.id,mv:g.mv,san,ev:(Array.isArray(g.ev)?g.ev:[]).map(e=>Array.isArray(e)&&Number.isFinite(e[0])&&/^([a-h][1-8][a-h][1-8][nbrq]?)?$/.test(e[1])?[e[0],e[1]]:null),opp:g.opp.t==='bot'?{t:'bot',r:+g.opp.r}:{t:g.opp.t},me:g.me,mode:g.mode,date:+g.date||g.id,bulb:+g.bulb||0,est:clamp(+g.est||800,100,2400)};if(g.res)Object.assign(n,{res:g.res,why:g.why,end:g.end});if(Number.isFinite(g.d))n.d=g.d;return n}
function dec(x){try{const o=JSON.parse(ub64(x.trim().replace(/\s+/g,'').replace(/^C73\./,'')));if(o.v!==1||!Array.isArray(o.games))return false;const gs=o.games.map(fixG).filter(g=>g&&g.res),ids=new Set(gs.map(g=>g.id));S.name=String(o.name||'').slice(0,24);S.elo=Number.isFinite(o.elo)&&o.elo?clamp(Math.round(o.elo),100,3700):null;S.hist=(o.hist||[]).filter(h=>Array.isArray(h)&&Number.isFinite(h[0])&&Number.isFinite(h[1]));S.games=[...gs,...S.games.filter(g=>!ids.has(g.id))].sort((a,b)=>b.end-a.end).slice(0,200);
  const mi=(o.mine||[]).filter(m=>{if(!m||typeof m.m!=='string')return false;R.load(R.START);return m.m.split(' ').every(s=>{const q=R.parse(s);if(q)R.make(q);return!!q})}).map(m=>({id:+m.id||Date.now(),w:String(m.w),b:String(m.b),y:String(m.y||''),e:String(m.e||''),r:String(m.r),m:m.m})),mid=new Set(mi.map(m=>m.id));S.mine=[...mi,...S.mine.filter(m=>!mid.has(m.id))];
  const c=o.cur&&fixG(o.cur);S.cur=c&&!c.res?c:null;gen++;return true}catch(e){return false}}

// ----- luz y colores -----
function col(){const D={kaki:['#c9b67c','#2b2410','#1c2e68','#dbe3ff','#a3a7ae','#5e646e'],marfil:['#f7f0dc','#33291a','#2b2320','#eadfce','#d2ae7e','#94643f'],lava:['#f2dcc0','#42180c','#8c1f13','#ffd9c4','#b3aaa4','#5b524e'],mar:['#f4fbfb','#0d3b46','#0b4654','#c9f3f5','#9fd0d2','#4b8f98'],palma:['#eee6b4','#28311a','#1f4a2c','#d8f0cf','#c3cba4','#75895b'],contraste:['#fff','#000','#000','#fff','#c4c4c4','#7b7b7b']};
  $('col').innerHTML=topb('col')+`<div class="nar"><div class="sec"><h3>${t('lig')}</h3><div class="op">${['black','dim','day'].map(k=>`<button class="b" data-c="light" data-v="${k}" aria-pressed="${S.light===k}">${t(k)}</button>`).join('')}</div></div>
  <div class="sec"><h3>${t('pcs')}</h3><div class="op">${Object.entries(D).map(([k,c])=>`<button class="b" data-c="set" data-v="${k}" aria-pressed="${S.set===k}"><span class="sw" style="--pw:${c[0]};--pwl:${c[1]};--pb:${c[2]};--pbl:${c[3]}"><i style="background:${c[5]}">${psv(2)}</i><i style="background:${c[4]}">${psv(14)}</i></span>${t(k)}</button>`).join('')}</div></div>
  <div class="sec"><h3>${t('snd')}</h3><div class="row"><button class="b" data-c="snd" data-v="1" aria-pressed="${S.snd}">${t('yes')}</button><button class="b" data-c="snd" data-v="" aria-pressed="${!S.snd}">${t('no')}</button></div></div>
  <div class="sec"><h3>${t('lang')}</h3><div class="langs">${LN.map((n,i)=>`<button class="b" lang="${LG[i]}" data-lang="${LG[i]}" aria-pressed="${LG[i]===S.lang}">${n}</button>`).join('')}</div></div></div>`}
$('col').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;S[k]=k==='snd'?!!b.dataset.v:b.dataset.v;save();render()});

// para las apps: atrás de Android (true = ya atendido) y prueba automática
window.C73={back(){if($('dlg').open){$('dlg').close();return true}if(fsOn){fsToggle();return true}if(scr==='menu')return false;go(scr==='view'&&V?V.from:'menu');return true},state:()=>JSON.stringify({boots:S.boots,sf:sf.st,save:canSave,screen:scr,lib:LIB.length,sq:document.querySelectorAll('#gb button').length})};
S.boots=(S.boots||0)+1;save();sf.boot();loadGame();go('menu');
