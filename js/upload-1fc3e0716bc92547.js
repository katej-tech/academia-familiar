"use strict";
/* ============ PLAN DIARIO KAIZEN + RECREO QUE SE GANA (primaria) ============
   Pedido: «limitar el ocio con respecto a los planetas del niño, que se gane el espacio de acuerdo a lo que va avanzando
   diariamente; un plan de estudio tipo kaizen; es un niño, hay que ponerle orden».
   · Orden: alistar el lugar → pasos cortos en secuencia → cerrar el día escogiendo UNA mejora pequeña para mañana.
   · Poquito cada día: arranca con 3 pasos; con 5 días completos sube uno (máximo 5); con 3 días seguidos a medias baja uno. Faltar no castiga.
   · Cada paso regala minutos de recreo (planetas, juegos, mascota, carreras…). El reloj solo corre dentro del recreo. No se guardan para otro día.
   · Aprender, leer, dibujar y Calma nunca se bloquean.
   · 28-dic-2026 (Katerine): menos recreo y menos tiempo libre de planetas. De fábrica ahora: 4 min por paso, +3 al
     completar el plan, máximo 20 min al día, y de eso máximo 8 min en las apps de planetas (z.up cuenta esos segundos).
     Los planetas también se pueden atrapar estudiando, en la Expedición (js/expedicion.js), que no gasta recreo.
   Datos: p.days[hoy].kz = {L:"quiz|tema:a4|leer", h:{hechos}, n, t, us:segundos usados, o0:aciertos al terminar, ls, mj:mejora, r}. Ajustes del padre: p.kzc. */
const KZ={zone:0,tk:0,last:0,nuevo:0,rap:0,ck:{},fn:""};
const KZ_K={quiz:["⚡","Repaso","Calienta motores","#F59E0B"],tema:["📘","Tema de hoy","Clase corta o práctica","#8B5CF6"],tabla:["✖️","Tablas","Rescata un planeta","#0EA5E9"],leer:["📖","Leer","Una lectura y sus preguntas","#22C55E"],en:["💬","Inglés","Oye, habla y juega con un sonido","#EF4444"],arte:["🎨","Dibujar","Un dibujo o una letra bonita","#EC4899"]};
const KZ_MJ={leo:["📖","Leer la pregunta dos veces antes de contestar"],calma:["🐢","Contestar sin afán"],ayuda:["🙋","Pedir ayuda cuando no entienda"],mesa:["🧹","Recoger mi mesa al terminar"],otra:["💪","Volver a intentar cuando me equivoque"],voz:["🗣️","Leer un pedacito en voz alta"],pizarra:["✏️","Usar la pizarra para pensar"],hora:["⏰","Empezar mi plan a la misma hora"]};
const KZ_LS=[["🧹","Mi mesa está ordenada"],["✏️","Tengo lápiz y cuaderno"],["💧","Ya tomé agua y fui al baño"]];

/* ---------- datos ---------- */
function kzOnOf(p){return !!p&&(p.type==="kid"||!p.type)&&!!mgPGof(p)&&(p.kzc||{}).on!==0;}
function kzOn(){return !!current.profile&&kzOnOf(prof());}
/* una sola vez (28-dic-2026): si en el panel había más recreo que lo nuevo, se baja a 4 min por paso y 20 al día */
function kzMig(p){const c=p&&p.kzc;if(!c||c.r28)return;if(c.m>4)c.m=4;if(c.cap>20)c.cap=20;c.r28=1;}
function kzC(p){kzMig(p);const c=p.kzc||{};return{m:c.m||4,cap:c.cap||20,n:c.n||0,end:c.end===0?0:1,b:c.b!=null?c.b:3,pl:c.pl!=null?c.pl:8};} /* de fábrica: el recreo se abre solo con el plan completo (lo pidió Katerine) */
function kzFaltan(z){const n=Math.max(0,z.t-(z.n||0));return n===1?"falta 1 paso":"faltan "+n+" pasos";}
/* tamaño del plan: sale de los días anteriores, así da lo mismo en cualquier aparato */
function kzN(p){const c=kzC(p),t=todayStr();if(c.n)return c.n;let n=3,si=0,no=0;Object.keys(p.days||{}).filter(function(d){return d<t&&p.days[d].kz&&p.days[d].kz.t;}).sort().forEach(function(d){const z=p.days[d].kz;if((z.n||0)>=z.t){no=0;if(++si>=5&&n<5){n++;si=0;}}else if(++no>=3){no=0;si=0;if(n>3)n--;}});return n;}
function kzFalta(p){let si=0;const n=kzN(p),t=todayStr();Object.keys(p.days||{}).filter(function(d){return d<=t&&p.days[d].kz&&p.days[d].kz.t===n;}).sort().forEach(function(d){const z=p.days[d].kz;if((z.n||0)>=z.t)si++;});return Math.max(1,5-si%5);}
function kzPlan(){const p=prof(),d=touchDay();if(!d.kz)d.kz={};const z=d.kz;if(!z.h)z.h={};if(z.L)return z;
 const n=kzN(p),w=new Date().getDay(),nx=mgNext(),L=[mgPvNeed(p)||mgDailyIds(1).length?"quiz":"tabla"].concat(nx?["tema:"+nx.t.id]:[],n===3?[["leer","en","tabla","en","leer","en","arte"][w]]:n===4?["leer",["tabla","en","tabla","en","tabla","arte","en"][w]]:["tabla","leer",w%2?"en":"arte"],["leer","tabla","en","arte"]),o=[];
 L.forEach(function(x){if(o.length<n&&!o.some(function(y){return y.split(":")[0]===x.split(":")[0];}))o.push(x);});
 z.L=o.join("|");z.t=o.length;z.n=0;save();return z;}
function kzList(z){return (z&&z.L?z.L.split("|"):[]).map(function(x,i){const a=x.split(":"),K=KZ_K[a[0]]||KZ_K.quiz,t=a[1]&&mgById(a[1]);return{i:i,k:a[0],id:a[1],ic:t?t.ic:K[0],nm:t?t.nm:K[1],s:K[2],c:K[3],ok:!!(z.h||{})[a[0]]};});}
function kzCur(z){return kzList(z).find(function(s){return !s.ok;})||null;}
function kzFull(p){const z=((p.days||{})[todayStr()]||{}).kz;return !!(z&&z.t&&(z.n||0)>=z.t);}
/* minutos ganados hoy y segundos que quedan */
function kzMin(p){const d=(p.days||{})[todayStr()]||{},z=d.kz,c=kzC(p),bo=(p.kzc||{}).bo;let m=0;
 if(z&&z.t){const f=(z.n||0)>=z.t;if(f||!c.end)m=(z.n||0)*c.m;if(f)m+=c.b+2*Math.floor(Math.max(0,(d.ok||0)-(z.o0||0))/10);m=Math.min(m,c.cap);}
 return m+(bo&&bo.d===todayStr()?bo.n||0:0);}
function kzLeft(p){p=p||prof();const z=((p.days||{})[todayStr()]||{}).kz;return Math.max(0,kzMin(p)*60-((z&&z.us)||0));}
function kzT(s){s=Math.ceil(s);return s>=60?Math.ceil(s/60)+" min":s+" s";}
/* planetas: parte del recreo con tope propio (pl minutos; 0 = sin tope aparte) */
const KZ_PL=["screenPlanetLab","screenPlanetDrawPick","screenEco"];
function kzPlLeft(p){p=p||prof();const c=kzC(p),l=kzLeft(p);if(!c.pl)return l;const z=((p.days||{})[todayStr()]||{}).kz;return Math.max(0,Math.min(l,c.pl*60-((z&&z.up)||0)));}
/* la mejora que escogió al cerrar el último día */
function kzMjDe(p){const t=todayStr(),D=Object.keys(p.days||{}).filter(function(d){return d<t&&p.days[d].kz&&p.days[d].kz.mj;}).sort();const x=D.length&&p.days[D[D.length-1]].kz.mj;return KZ_MJ[x]?x:"";}

/* ---------- un paso terminado ----------
   Cuenta el esfuerzo, no la nota: si acertó poco pero trabajó con calma, vale. Tocar respuestas al azar y a la carrera, no. */
function kzHit(k,ok,n,ms,ns){try{if(!kzOn())return;const p=prof(),d=touchDay(),z=kzPlan();KZ.nuevo=0;KZ.rap=0;if(z.h[k])return;const st=kzList(z).some(function(s){return s.k===k;});
 if(n&&ok/n<.4&&ms<n*9000&&!ns){if(st)KZ.rap=1;return;}
 const antes=kzMin(p);z.h[k]=1;z.n=kzList(z).filter(function(s){return s.ok;}).length;if(!st){save();return;}
 KZ.nuevo=1;if(z.n>=z.t){z.o0=d.ok||0;p.coins+=15;}save();const g=kzMin(p)-antes;
 setTimeout(function(){toast((z.n>=z.t?"🏁 ¡Plan completo!":"✅ Paso "+z.n+" de "+z.t)+(g>0?" · +"+g+" min de recreo":""),true,2600);},500);}catch(e){}}
/* va en las pantallas de resultado */
function kzEndHTML(){if(!kzOn())return"";const r=KZ.rap,nw=KZ.nuevo;KZ.rap=KZ.nuevo=0;
 if(r)return '<div class="agfix"><b>🐢 Fue muy rápido</b><span>Este paso cuenta cuando lo haces con calma. Inténtalo otra vez.</span></div>';
 if(!nw)return"";const z=kzPlan(),s=kzCur(z);return '<button class="kbtn green kzseg" onclick="'+(s?"kzGo()":"screenKzCierre()")+'">'+(s?"🚀 Seguir mi plan: "+esc(s.nm):"🏁 Cerrar mi día")+'</button>';}

/* ---------- empezar el paso que toca ---------- */
function kzGo(){const z=kzPlan(),s=kzCur(z);if(!z.ls&&!z.n)return screenKzListo();if(!s)return screenKz();
 if(s.k==="quiz"){const pv=mgPvNeed();return pv?mgPv(pv[0]):mgDaily();}
 if(s.k==="tema"){const r=mgSt().t[s.id];return mgSeen(r)?mgPractice(s.id):clStart(s.id);}
 if(s.k==="tabla")return screenGalaxia();
 if(s.k==="leer"){const x=liNext();return x?liOpen(x.id):screenLeer();}
 if(s.k==="en")return snClase(snToca().id,1);
 return screenArt();}
function kzFin(ic,h,t){setTheme("kid");sWIN();render(topbar("screenKidMap()")+'<div class="card endcard"><div class="big">'+ic+'</div><h2>'+h+'</h2><p style="margin-bottom:12px">'+t+'</p>'+kzEndHTML()+'<button class="kbtn white" onclick="screenKidMap()">Volver al inicio</button></div>');}

/* ---------- pantallas ---------- */
function kzTop(ic,h,s){return '<div class="mghero kzhero"><span class="pvic" aria-hidden="true">'+ic+'</span><div><h1>'+h+'</h1><p>'+s+'</p></div></div>';}
function screenKzListo(){setTheme("kid");if(typeof stopGames==="function")stopGames();const mj=kzMjDe(prof());
 render(topbar("screenKidMap()")+kzTop("🧹","Primero, el orden","Toca cada cosa cuando esté lista")
 +'<div class="card">'+KZ_LS.map(function(x,i){return '<button class="esrow kzck'+(KZ.ck[i]?" on":"")+'" aria-pressed="'+!!KZ.ck[i]+'" onclick="kzCk('+i+')"><span class="i">'+(KZ.ck[i]?"✅":x[0])+'</span><span><b>'+x[1]+'</b></span></button>';}).join("")+'</div>'
 +(mj?'<div class="agfix"><b>🌱 Tu mejora de hoy</b><span>'+KZ_MJ[mj][0]+' '+KZ_MJ[mj][1]+'</span></div>':'')
 +'<button class="kbtn green" id="kzEmp"'+(KZ_LS.every(function(_,i){return KZ.ck[i];})?"":" disabled")+' onclick="kzListo()">🚀 ¡Empezar!</button>');
 if(!KZ.dijo){KZ.dijo=1;speakES("Primero, el orden. "+KZ_LS.map(function(x){return x[1];}).join(". ")+". Toca cada cosa cuando esté lista."+(mj?" Tu mejora de hoy: "+KZ_MJ[mj][1]+".":""));}}
function kzCk(i){KZ.ck[i]=!KZ.ck[i];if(KZ.ck[i])sOK();screenKzListo();}
function kzListo(){kzPlan().ls=1;KZ.ck={};KZ.dijo=0;save();kzGo();}

/* tarjeta del inicio: el camino de hoy en canvas */
function kzHomeHTML(){const p=prof(),z=kzPlan(),L=kzList(z),s=kzCur(z),mj=kzMjDe(p),c=kzC(p),l=kzLeft(p),f=!s;
 return '<section class="kzcard" aria-label="Mi plan de hoy"><header><b>🚀 Mi plan de hoy</b><button onclick="screenKz()">'+z.n+' de '+z.t+' ›</button></header><canvas id="kzMap" role="img" aria-label="'+esc(L.map(function(x,i){return (i+1)+". "+x.nm+(x.ok?", listo":"");}).join("; "))+'"></canvas>'
 +(mj&&!f?'<p class="kzmj">🌱 Mi mejora: <b>'+KZ_MJ[mj][1]+'</b></p>':'')
 +(s?'<button class="kbtn yellow" onclick="kzGo()">▶ Paso '+(s.i+1)+': '+esc(s.nm)+(c.end?(z.t-z.n===1?'<small>¡El último! Después, recreo</small>':''):'<small>+'+c.m+' min de recreo</small>')+'</button>':z.mj?'<p class="kzmj">🏁 ¡Plan completo! Mañana seguimos.</p>':'<button class="kbtn yellow" onclick="screenKzCierre()">🏁 Cerrar mi día</button>')
 +'<button class="kzfuel'+(l>0?" on":"")+'" onclick="screenKzPlay()"><span>🪐 Recreo</span><b>'+(l>0?"quedan "+kzT(l):f?"Terminó por hoy":c.end?"🔒 "+kzFaltan(z).replace("f","F"):"🔒 Gana minutos con tu plan")+'</b></button></section>';}

function screenKz(){setTheme("kid");if(typeof stopGames==="function")stopGames();const p=prof(),z=kzPlan(),L=kzList(z),s=kzCur(z),mj=kzMjDe(p),c=kzC(p),l=kzLeft(p),q=kzFalta(p);
 render(topbar("screenKidMap()")+kzTop("🚀","Mi plan de hoy",s?z.n+" de "+z.t+" pasos":"¡Completo!")
 +'<div class="card">'+L.map(function(x,i){const cur=!!s&&i===s.i;return '<button class="esrow'+(x.ok?" done":cur?" cur":" wait")+'" onclick="kzTocar('+i+')"><span class="i">'+(x.ok?"✅":x.ic)+'</span><span><b>'+(i+1)+'. '+esc(x.nm)+'</b><small>'+(x.ok?"Listo":cur?x.s:"Después del paso "+i)+'</small></span><span class="g">'+(x.ok?"":cur?"▶":"🔒")+'</span></button>';}).join("")+'</div>'
 +(s?'<button class="kbtn green" onclick="kzGo()">▶ '+(z.n?"Seguir":"Empezar")+'</button>':z.mj?'':'<button class="kbtn green" onclick="screenKzCierre()">🏁 Cerrar mi día</button>')
 +(mj?'<div class="agfix"><b>🌱 Mi mejora de hoy</b><span>'+KZ_MJ[mj][0]+' '+KZ_MJ[mj][1]+'</span></div>':'')
 +'<div class="card"><b>Mi semana</b><canvas id="kzWk" role="img" aria-label="Días con el plan completo"></canvas><p style="margin:0">'+(c.n?'Cada día completo enciende un planeta.':L.length>=5?'¡Tienes el plan más grande! Mantenlo así.':'Con '+(q===1?"1 día completo":q+" días completos")+' más, tu plan sube a '+(kzN(p)+1)+' pasos.')+'</p></div>'
 +'<button class="kbtn white" onclick="screenKzPlay()">🪐 Recreo: '+(l>0?"quedan "+kzT(l):"sin minutos")+'</button>');kzPaint();}
function kzTocar(i){const z=kzPlan(),L=kzList(z),x=L[i],s=kzCur(z);if(!x)return;if(s&&i===s.i)return kzGo();toast(x.ok?"✅ Ese paso ya está listo":"Primero el paso "+(L.findIndex(function(y){return !y.ok;})+1),!!x.ok,1500);}

/* cierre del día: cómo salió la mejora y cuál sigue */
function screenKzCierre(){const p=prof(),z=kzPlan();if(!kzFull(p))return screenKz();setTheme("kid");if(typeof stopGames==="function")stopGames();const mj=kzMjDe(p),ask=mj&&!z.r,ids=Object.keys(KZ_MJ).filter(function(k){return k!==mj;}),i0=seedFromStr(todayStr())%ids.length,op=[0,1,2,3].map(function(i){return ids[(i0+i*2+(i>1&&ids.length%2===0?1:0))%ids.length];}).filter(function(x,i,a){return a.indexOf(x)===i;}),e=mgErOf(p,1)[0];
 render(topbar("screenKidMap()")+kzTop("🏁","Cierro mi día",ask?"¿Cómo te fue con tu mejora?":"Mañana, un poquito mejor")
 +(ask?'<div class="card"><p style="font-size:1.1rem;margin:0 0 10px">'+KZ_MJ[mj][0]+' <b>'+KZ_MJ[mj][1]+'</b></p>'+[[3,"😀","Lo logré"],[2,"🙂","A veces"],[1,"😕","Todavía no"]].map(function(x){return '<button class="esrow" onclick="kzR('+x[0]+')"><span class="i">'+x[1]+'</span><span><b>'+x[2]+'</b></span></button>';}).join("")+'</div>'
 :'<div class="card"><b>Escoge una sola cosa para mejorar mañana</b><div style="margin-top:10px">'+op.map(function(k){return '<button class="esrow" onclick="kzMj(\''+k+'\')"><span class="i">'+KZ_MJ[k][0]+'</span><span><b>'+KZ_MJ[k][1]+'</b></span></button>';}).join("")+'</div></div>'+(e?'<p class="agnote">Lo que más costó: <b>'+esc(e.t.nm)+'</b>. Mañana lo repasamos.</p>':'')));
 speakES(ask?"¿Cómo te fue con tu mejora? "+KZ_MJ[mj][1]:"Escoge una sola cosa para mejorar mañana.");}
function kzR(n){const z=kzPlan();z.r=n;save();if(n>1)sOK();toast(n===3?"¡Eso es mejorar!":n===2?"Vas en camino":"Mañana hay otra oportunidad",true,1600);screenKzCierre();}
function kzMj(k){const p=prof(),z=kzPlan();z.mj=k;save();sWIN();confetti(24);const l=kzLeft(p);setTheme("kid");
 render(topbar("screenKidMap()")+'<div class="card endcard"><div class="big">🌱</div><h2>¡Buen trabajo, '+esc(p.name)+'!</h2><p style="margin-bottom:12px">Mañana tu mejora es: <b>'+KZ_MJ[k][1]+'</b>. Guarda tu cuaderno y tu lápiz.</p>'+(l>0?'<button class="kbtn yellow" onclick="screenKzPlay()">🪐 Ir al recreo: '+kzT(l)+'</button>':'')+'<button class="kbtn white" onclick="screenKidMap()">Volver al inicio</button></div>');
 speakES("¡Buen trabajo! Mañana tu mejora es: "+KZ_MJ[k][1]+".");}

/* ---------- recreo ---------- */
function kzApps(){const L=[["screenPlanetLab","🪐","Planetas","linear-gradient(160deg,#818CF8,#4338CA)"],["screenEco","🌍","Mi planeta","linear-gradient(160deg,#86EFAC,#0EA5E9)"],["screenPlanetDrawPick","🖌️","Pintar un planeta","linear-gradient(160deg,#F0ABFC,#7C3AED)"],["screenTama","🐾","Mascota","linear-gradient(160deg,#FCD34D,#F59E0B)"],["screenWorlds","🏁","Mundos y carreras","linear-gradient(160deg,#FDE047,#F97316)"],["screenGamesPick","🎮","Juegos","linear-gradient(160deg,#A5B4FC,#6366F1)"],["screenWorkshop","🧩","Taller","linear-gradient(160deg,#86EFAC,#16A34A)"],["screenBricks","🧱","Bloques","linear-gradient(160deg,#FCA5A5,#DC2626)"],["gamePaperPlane","✈️","Avión","linear-gradient(160deg,#93C5FD,#2563EB)"],["screenSalas","🌐","Salas en línea","linear-gradient(160deg,#67E8F9,#2563EB)"]],no=kzLeft()<=0;
 const nop=kzPlLeft()<=0;
 return '<div class="appgrid">'+L.filter(function(x){return typeof window[x[0]]==="function";}).map(function(x){const pl=KZ_PL.indexOf(x[0])>=0;return appIcon(x[0]+"()",x[1],x[2],x[3],{locked:no||pl&&nop,badge:pl&&!no&&!nop&&kzC(prof()).pl?"⏳":0});}).join("")+'</div>'
 +(kzC(prof()).pl?'<p class="kzpln">🪐 Planetas: '+(nop?"se acabó su tiempo de hoy. En la 🌠 Expedición los atrapas estudiando.":"máximo "+kzT(kzPlLeft())+" hoy")+'</p>':'');}
function screenKzPlay(){if(kzLeft()<=0)return screenKzLock("screenKzPlay");setTheme("kid");if(typeof stopGames==="function")stopGames();KZ.pl=0;
 render(topbar("screenKidMap()")+kzTop("🪐","Recreo","Te quedan "+kzT(kzLeft())+". El reloj corre solo mientras juegas")+kzApps());}
/* fin = se acabó mientras jugaba */
function screenKzLock(fn,fin,x){KZ.fn=fn||KZ.fn;kzZona(0);setTheme("kid");if(typeof stopGames==="function")stopGames();const p=prof(),z=kzPlan(),s=kzCur(z),c=kzC(p),L=kzList(z),mas=!s&&kzMin(p)<c.cap;
 const h=fin?"Se acabó el recreo":s?"El recreo se gana":"El recreo terminó por hoy",t=(x?x+" ":"")+(s?(c.end?"Se abre al terminar tu plan: "+kzFaltan(z)+".":"Haz el paso "+(s.i+1)+" y ganas "+c.m+" minutos."):mas?"Con 10 aciertos más ganas 2 minutos.":"Mañana tu plan trae minutos nuevos.");
 render(topbar("screenKidMap()")+'<div class="kzcard"><canvas id="kzMap" aria-hidden="true"></canvas></div><div class="card center"><h2 style="margin-bottom:6px">'+h+'</h2><p style="font-size:1.1rem">'+t+'</p></div>'
 +(s?'<button class="kbtn green" onclick="kzGo()">▶ Paso '+(s.i+1)+': '+esc(s.nm)+'</button>':(mas?'<button class="kbtn green" onclick="screenGrado()">🎓 Practicar</button>':'')+'<button class="kbtn '+(mas?"white":"green")+'" onclick="screenLeer()">📖 Leer un cuento</button>')
 +'<button class="kbtn white" onclick="screenKidMap()">Volver al inicio</button><p class="center" style="margin-top:12px"><button class="kzask" onclick="screenKzAsk()">👨‍👩‍👦 Pedir más tiempo</button></p>');kzPaint();speakES(h+". "+t);}
/* se acabó el rato de planetas (el recreo puede seguir con otra cosa) */
function screenKzPlLock(fin,x){kzZona(0);setTheme("kid");if(typeof stopGames==="function")stopGames();const l=kzLeft();
 const h=fin?"Se acabó el tiempo de planetas":"Planetas: listo por hoy",t=(x?x+" ":"")+"Mañana hay más. Hoy puedes atrapar planetas y estrellas resolviendo retos en la Expedición.";
 render(topbar("screenKidMap()")+'<div class="card center"><div style="font-size:3rem">🪐</div><h2 style="margin-bottom:6px">'+h+'</h2><p style="font-size:1.1rem">'+t+'</p></div>'
 +(typeof screenExpedicion==="function"?'<button class="kbtn green" onclick="screenExpedicion()">🏝️ Ir a Isla Brillante</button>':'')
 +(l>0?'<button class="kbtn white" onclick="screenKzPlay()">🎮 Otro juego del recreo: '+kzT(l)+'</button>':'')
 +'<button class="kbtn white" onclick="screenKidMap()">Volver al inicio</button>');speakES(h+". "+t);}
/* permiso de un adulto: con PIN en este aparato, o desde su panel */
function screenKzAsk(){setTheme("kid");const mem=typeof afMember!=="undefined"&&afMember,z=kzPlan(),pin=!mem&&(z.pf||0)<5;
 render(topbar("screenKidMap()")+kzTop("👨‍👩‍👦","Pedir más tiempo","Esto lo decide un adulto")
 +(pin?'<div class="card center"><label class="parlb" for="kzPin">PIN de papá o mamá</label><input type="password" id="kzPin" inputmode="numeric" autocomplete="off" style="width:160px;font-size:1.5rem;text-align:center;padding:10px;border-radius:14px;border:2px solid #CBD5E1;margin:8px 0 12px"><button class="kbtn green" onclick="kzPin()">Dar 10 minutos</button></div>':'')
 +(typeof afUser==="function"&&afUser()?'<div class="card center"><p style="margin-bottom:10px">También lo pueden dar desde su Panel de padres.</p><button class="kbtn white" id="kzRef" onclick="kzRef()">🔄 Ya me lo dieron</button></div>':pin?'':'<div class="card center"><p>Hoy ya no se puede desde aquí.</p></div>'));}
function kzMas(p,n){if(!p.kzc)p.kzc={};const b=p.kzc.bo,t=todayStr();p.kzc.bo={d:t,n:(b&&b.d===t?b.n||0:0)+n};}
function kzPin(){const v=(document.getElementById("kzPin")||{}).value||"",z=kzPlan();if(v===S.pin){z.pf=0;kzMas(prof(),10);save();sOK();toast("+10 minutos de recreo",true,1600);return kzVolver();}z.pf=(z.pf||0)+1;save();sNO();toast("Ese no es el PIN",false,1500);screenKzAsk();}
function kzVolver(){const f=KZ.fn;KZ.fn="";return typeof window[f]==="function"&&f!=="screenKzPlay"?window[f]():screenKzPlay();}
function kzRef(){const b=document.getElementById("kzRef");if(b){b.disabled=true;b.textContent="Buscando…";}const id=current.profile;afSyncNow(function(ok){if(current.profile!==id||!document.getElementById("kzRef"))return;if(kzLeft()>0){sOK();return kzVolver();}toast(ok?"Todavía no hay minutos nuevos":"No hay internet ahora",false,1800);screenKzAsk();});}

/* ---------- el reloj ---------- */
function kzZona(on){if(on){const l=kzLeft();KZ.last=Date.now();if(!KZ.zone){KZ.zone=1;KZ.a2=l<=125;KZ.a1=l<=65;KZ.tk=setInterval(kzTick,1000);}kzChip(l);}
 else if(KZ.zone){KZ.zone=0;KZ.pl=0;clearInterval(KZ.tk);const e=document.getElementById("kzChip");if(e)e.remove();if(current.profile&&prof())save();}}
function kzChip(l){if(KZ.pl)l=Math.min(l,kzPlLeft());let e=document.getElementById("kzChip");if(!e){e=document.createElement("div");e.id="kzChip";e.setAttribute("role","timer");document.body.appendChild(e);}const s=Math.ceil(l);e.textContent="⏳ "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");e.className=l<=60?"fin":"";}
function kzTick(){if(!KZ.zone)return;if(!kzOn())return kzZona(0);const n=Date.now(),dt=Math.max(0,Math.min(3,(n-KZ.last)/1000));KZ.last=n;
 if(document.hidden||document.getElementById("calmOv"))return; /* pantalla apagada o respirando: no gasta */
 const z=kzPlan();z.us=Math.round(((z.us||0)+dt)*10)/10;if(KZ.pl)z.up=Math.round(((z.up||0)+dt)*10)/10;const l=kzLeft();kzChip(l);
 if(l<=0)return kzFinRecreo();
 if(KZ.pl&&kzPlLeft()<=0)return kzFinPlanetas();
 if(l<=60&&!KZ.a1){KZ.a1=KZ.a2=1;beep([660,520],.12);toast("⏳ Queda 1 minuto. Guarda lo que estás haciendo",true,3500);}
 else if(l<=120&&!KZ.a2){KZ.a2=1;beep([520],.1);toast("⏳ Quedan 2 minutos de recreo",true,2600);}}
/* un planeta a medio armar no se pierde */
function kzGuarda(){try{const i=document.getElementById("plbName"),P=plbPlanets();if(!i||!PLB.cfg||P.length>=12)return"";const nm=(i.value||"").trim()||"Planeta "+(P.length+1),cfg=Object.assign({},PLB.cfg,{nm:nm});P.push({id:"p"+Date.now(),nm:nm,cfg:cfg,img:typeof snapshotPlanet==="function"?snapshotPlanet(cfg):"",t:Date.now()});return "Guardé tu planeta "+nm+".";}catch(e){return"";}}
function kzFinPlanetas(){const x=kzGuarda();KZ.pl=0;kzZona(0);screenKzPlLock(1,x);}
function kzFinRecreo(){const x=kzGuarda();try{if(typeof salaLeave==="function")salaLeave(true);}catch(e){}kzZona(0);screenKzLock("",1,x);}
/* dentro del rescate galáctico: las misiones enseñan; el marciano y la galaxia son recreo */
function kzGalaxia(scr){if(!kzOn())return true;if(scr!=="build"&&scr!=="galaxy"){kzZona(0);return true;}if(kzLeft()>0){if(kzPlLeft()<=0){toast("El tiempo de planetas de hoy ya se usó 🪐",false,2200);return false;}KZ.pl=1;kzZona(1);return true;}toast("Eso es del recreo. Primero tu plan 🚀",false,2200);return false;}

/* ---------- puertas: entrar al recreo pide minutos; salir detiene el reloj ---------- */
const KZ_IN=["screenPlanetLab","screenPlanetDrawPick","screenEco","screenTama","screenWorkshop","screenGamesPick","screenWorlds","screenLudo","screenSalas","screenBricks","gamePaperPlane"],
 KZ_OUT=["screenKidMap","screenSpace","screenCole","screenLeer","screenMyStuff","screenArt","screenAvatar","screenShop","screenCritters","screenStart","screenGate","screenGrado","screenPlan","screenEstudio","screenCalm","screenExamLock","screenKz","screenKzPlay","screenGalaxia","esQuiz","clStart","playTopics","screenExpedicion","expZona","expAlbum","screenTeenHome","screenAdultHome","screenParentLogin"];
function kzPuertas(){KZ_IN.forEach(function(k){const f=window[k];if(typeof f!=="function"||f._kz)return;const g=function(){if(!kzOn())return f.apply(this,arguments);if(typeof examLocked==="function"&&examLocked())return screenExamLock();if(kzLeft()<=0)return screenKzLock(k);const pl=KZ_PL.indexOf(k)>=0;if(pl&&kzPlLeft()<=0)return screenKzPlLock();KZ.pl=pl?1:0;kzZona(1);return f.apply(this,arguments);};g._kz=1;window[k]=g;});
 KZ_OUT.forEach(function(k){const f=window[k];if(typeof f!=="function"||f._kz)return;const g=function(){kzZona(0);return f.apply(this,arguments);};g._kz=1;window[k]=g;});}
kzPuertas();document.addEventListener("DOMContentLoaded",kzPuertas);window.addEventListener("load",kzPuertas); /* ludo y el avión son módulos: llegan después */

/* ---------- dibujo ---------- */
function kzPaint(){kzMapa();kzSemana();}
function kzLienzo(id,H){const cv=document.getElementById(id);if(!cv||!cv.getContext)return null;const d=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth||320;cv.style.height=H+"px";cv.width=W*d;cv.height=H*d;const c=cv.getContext("2d");c.scale(d,d);return{cv:cv,c:c,W:W,H:H};}
function kzBola(c,x,y,r,col,on){const g=c.createRadialGradient(x-r*.4,y-r*.4,r*.15,x,y,r);g.addColorStop(0,on?"#fff":"#94A3B8");g.addColorStop(.35,on?col:"#64748B");g.addColorStop(1,on?col:"#334155");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function kzMapa(){const o=kzLienzo("kzMap",196);if(!o)return;const c=o.c,W=o.W,H=o.H,z=kzPlan(),L=kzList(z),n=L.length+1,cur=L.findIndex(function(x){return !x.ok;}),pos=cur<0?n-1:cur,r=Math.min(25,W/n*.34),P=[];
 for(let i=0;i<n;i++)P.push({x:W*(i+.5)/n,y:i%2?66:112});
 const st=[];for(let i=0;i<46;i++)st.push([dailyRng("kz"+i)()*W,dailyRng("ky"+i)()*H,.5+(i%3)*.5,i]);
 const F="Fredoka, Nunito, sans-serif",wrap=function(t,mw){c.font="700 12px "+F;const o=[];let l="";String(t).split(" ").forEach(function(w){const q=l?l+" "+w:w;if(c.measureText(q).width>mw&&l){o.push(l);l=w;}else l=q;});o.push(l);if(o.length>2){o.length=2;o[1]=o[1].replace(/ (de|y|a|la|el|los|las|en|con)$/,"")+"…";}return o;};
 const lab=P.map(function(_,i){return wrap(i<n-1?L[i].nm:"Recreo",W/n+(n<5?-4:2));}),abre=kzLeft()>0;
 const calmo=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,t0=performance.now();let ant=0;
 const f=function(now){if(!document.body.contains(o.cv))return;if(!calmo)requestAnimationFrame(f);if(now-ant<40&&ant)return;ant=now;const t=(now-t0)/1000;
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#1E1B4B");g.addColorStop(1,"#4C1D95");c.fillStyle=g;c.fillRect(0,0,W,H);
  st.forEach(function(s){c.globalAlpha=.35+.45*Math.abs(Math.sin(t*.9+s[3]));c.fillStyle="#fff";c.beginPath();c.arc(s[0],s[1],s[2],0,7);c.fill();});c.globalAlpha=1;
  c.lineWidth=4;c.lineCap="round";for(let i=0;i<n-1;i++){const a=P[i],b=P[i+1];c.strokeStyle=i<pos?"#FDE047":"rgba(255,255,255,.3)";c.setLineDash(i<pos?[]:[2,9]);c.beginPath();c.moveTo(a.x,a.y);c.bezierCurveTo((a.x+b.x)/2,a.y,(a.x+b.x)/2,b.y,b.x,b.y);c.stroke();}c.setLineDash([]);
  P.forEach(function(p,i){const fin=i===n-1,x=L[i],on=fin?abre:x.ok||i===pos;
   if(i===pos){c.strokeStyle="rgba(253,224,71,"+(.5+.4*Math.sin(t*3))+")";c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,r+7+Math.sin(t*3)*1.5,0,7);c.stroke();}
   if(fin){c.save();c.translate(p.x,p.y);c.rotate(-.35);c.strokeStyle=on?"#FDE68A":"#64748B";c.lineWidth=5;c.beginPath();c.ellipse(0,0,r*1.5,r*.45,0,0,7);c.stroke();c.restore();}
   kzBola(c,p.x,p.y,r,fin?"#F472B6":x.c,on);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.font=Math.round(r*.95)+"px sans-serif";c.fillText(fin?(on?"🎮":"🔒"):x.ok?"✓":x.ic,p.x,p.y+1);
   c.font="700 12px "+F;c.fillStyle=on?"#fff":"#CBD5E1";c.textBaseline="alphabetic";lab[i].forEach(function(l,k){c.fillText(l,p.x,p.y+r+18+k*14);});});
  const q=P[pos];c.save();c.translate(q.x,q.y-r-17+Math.sin(t*2.2)*3);c.rotate(-.78);c.font="24px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("🚀",0,0);c.restore();};
 f(t0);o.cv.onclick=function(e){const b=o.cv.getBoundingClientRect(),x=e.clientX-b.left,i=Math.min(n-1,Math.max(0,Math.floor(x/(b.width/n))));if(i===n-1)return screenKzPlay();kzTocar(i);};}
/* la semana, de lunes a domingo: cada día completo enciende un planeta */
function kzSemana(){const o=kzLienzo("kzWk",84);if(!o)return;const c=o.c,p=prof(),t=todayStr(),h=(new Date().getDay()+6)%7,col=["#F59E0B","#8B5CF6","#0EA5E9","#22C55E","#EF4444","#EC4899","#14B8A6"];
 for(let i=0;i<7;i++){const d=mgDay(i-h),z=((p.days||{})[d]||{}).kz,v=z&&z.t?Math.min(1,(z.n||0)/z.t):0,x=o.W*(i+.5)/7,r=Math.min(17,o.W/18);
  if(v>=1)kzBola(c,x,30,r,col[i],1);else{c.fillStyle="#E2E8F0";c.beginPath();c.arc(x,30,r,0,7);c.fill();if(v){c.strokeStyle=col[i];c.lineWidth=5;c.beginPath();c.arc(x,30,r-2.5,-Math.PI/2,-Math.PI/2+Math.PI*2*v);c.stroke();}}
  if(d===t){c.strokeStyle="#1E1B4B";c.lineWidth=2.5;c.beginPath();c.arc(x,30,r+5,0,7);c.stroke();}
  c.fillStyle="#334155";c.font=(d===t?"800":"600")+" 14px Fredoka, sans-serif";c.textAlign="center";c.fillText("LMMJVSD".charAt(i),x,72);}}

/* ---------- panel de padres ---------- */
function kzPar(x){const p=x.p;if(!(p.type==="kid"||!p.type)||!mgPGof(p))return"";const on=kzOnOf(p),c=kzC(p),z=((p.days||{})[todayStr()]||{}).kz,L=kzList(z),D=[0,1,2,3,4,5,6].map(function(i){return ((p.days||{})[mgDay(-i)]||{}).kz;}).filter(function(q){return q&&q.t;}),ok=D.filter(function(q){return (q.n||0)>=q.t;}).length,mj=z&&z.mj||kzMjDe(p),g=kzMin(p),us=Math.min(g,Math.round(((z&&z.us)||0)/60));
 const sel=function(k,nm,O,v){return '<label class="parlb" for="kz_'+k+'">'+nm+'</label><select id="kz_'+k+'" onchange="kzParSet(\''+x.ref+'\',\''+k+'\',this.value)">'+O.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===v?" selected":"")+'>'+o[1]+'</option>';}).join("")+'</select>';};
 return '<div class="card"><h3>🚀 Plan diario y recreo</h3>'+(on?'<p style="margin:8px 0">'+(L.length?'Hoy: <b>'+(z.n||0)+' de '+z.t+' pasos</b>. Recreo: ganó <b>'+g+' min</b> y usó <b>'+us+' min</b>'+(c.pl?' (planetas: <b>'+Math.min(c.pl,Math.round(((z&&z.up)||0)/60))+' de '+c.pl+' min</b>)':'')+'.'+(c.end&&(z.n||0)<z.t?' Se abre cuando termine el plan.':''):'Hoy todavía no empieza su plan.'+(g?' Tiene '+g+' min de recreo.':''))+'</p>'
  +L.map(function(s){return '<div class="partop2"><span>'+s.ic+' '+esc(s.nm)+'</span><span>'+(s.ok?"✅ Listo":"Pendiente")+'</span></div>';}).join("")
  +(D.length?'<p class="mut" style="margin-top:8px">Últimos 7 días: completó el plan <b>'+ok+' de '+D.length+(D.length===1?" día":" días")+'</b> que entró.'+(mj?' Mejora que escogió: '+KZ_MJ[mj][1].toLowerCase()+'.':'')+'</p>':'')
  +'<button type="button" class="pbtn ghost" onclick="kzParMas(\''+x.ref+'\')">🎁 Darle 10 min de recreo hoy</button>':'<p class="mut" style="margin:8px 0">El plan está apagado: el recreo se abre con aciertos, sin límite de tiempo.</p>')
 +'<details class="parsec" style="margin-top:10px"'+(KZ.par?" open":"")+' ontoggle="KZ.par=this.open"><summary>⚙️ Reglas del recreo</summary><div>'
 +sel("on","Recreo",[["1","Se gana con el plan diario"],["0","Sin plan ni límite de tiempo"]],on?"1":"0")
 +(on?sel("end","¿Cuándo se abre?",[["1","Solo al terminar todo el plan"],["0","Con cada paso que termina"]],String(c.end))+sel("m","Minutos por cada paso",[["2","2 min"],["3","3 min"],["4","4 min"],["5","5 min"],["8","8 min"],["10","10 min"]],String(c.m))+sel("b","Premio al terminar el plan",[["0","Sin premio"],["2","2 min"],["3","3 min"],["5","5 min"]],String(c.b))+sel("cap","Máximo de recreo al día",[["10","10 min"],["15","15 min"],["20","20 min"],["30","30 min"],["45","45 min"],["60","1 hora"]],String(c.cap))
  +sel("pl","De ese recreo, máximo en planetas",[["5","5 min"],["8","8 min"],["10","10 min"],["15","15 min"],["0","Sin tope aparte"]],String(c.pl))
  +sel("n","Tamaño del plan",[["0","Crece solo (de 3 a 5 pasos)"],["3","3 pasos"],["4","4 pasos"],["5","5 pasos"]],String(c.n))+'<p class="mut" style="margin-top:10px">El tamaño nuevo se aplica desde el plan de mañana. Al completar el plan recibe el premio, y 2 min más por cada 10 aciertos extra, sin pasar del máximo. La Expedición (atrapar animales y planetas con retos del cole) es estudio y no gasta recreo. Aprender, leer, dibujar y Calma siempre están abiertos.</p>':'')+'</div></details></div>';}
function kzParGuarda(x,msg){save();const fin=function(ok){toast(ok?msg:"No se pudo guardar. Revisa la conexión",ok,2400);screenParentDash();};if(x.uid)afSetMemberKz(x.uid,x.p.kzc,fin);else fin(true);}
function kzParSet(ref,k,v){const x=parGet(ref);if(!x)return;if(!x.p.kzc)x.p.kzc={};x.p.kzc[k]=parseInt(v,10)||0;kzParGuarda(x,"✓ Guardado");}
function kzParMas(ref){const x=parGet(ref);if(!x)return;kzMas(x.p,10);kzParGuarda(x,"✓ 10 minutos más. En su aparato: Pedir más tiempo → Ya me lo dieron");}
