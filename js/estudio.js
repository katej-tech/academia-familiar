"use strict";
/* ============ MI ESTUDIO: la app se adapta al grado, los intereses y lo que falta reforzar ============
   · esG(): grado real (1.º a 11.º). Manda el que ponen los padres (p.grado); si no, el que eligió el
     estudiante (p.est.g); si no, el que corresponde a la edad.
   · esBand(): 1 = 1.º–2.º · 2 = 3.º–5.º · 3 = 6.º–8.º · 4 = 9.º–11.º
   · esQuiz(): motor de preguntas (el personaje pregunta en canvas, siempre explica, guarda los errores).
   · Plan de hoy, prueba de ubicación, cuaderno de errores y técnicas de estudio.
   No usa ninguna IA externa. En los bancos, la PRIMERA opción siempre es la correcta (se barajan al mostrar). */

const ES_INT=[["animales","🐾","Animales"],["espacio","🪐","Espacio"],["deporte","⚽","Deporte"],["musica","🎵","Música"],["tecnologia","🤖","Tecnología"],["misterio","🕵️","Misterio"],["naturaleza","🌿","Naturaleza"],["ciencia","🔬","Ciencia"],["historia","🏺","Historia"],["sociedad","🗣️","Sociedad"]];
const ES_META=[["notas","📈","Subir mis notas"],["saber","🎯","Prepararme para las pruebas Saber"],["ingles","🇬🇧","Hablar inglés"],["leer","📚","Leer y entender mejor"]];
const ES_AREA={LE:{nm:"Lenguaje",ic:"📖",ch:"nimbo",sub:"Comprensión"},LC:{nm:"Lectura crítica",ic:"🔎",ch:"nimbo",sub:"Lectura crítica"},MA:{nm:"Matemáticas",ic:"🧮",ch:"magma",sub:"Matemáticas"},SC:{nm:"Sociales y ciudadanas",ic:"🏛️",ch:"zuri",sub:"Sociales"},CN:{nm:"Ciencias naturales",ic:"🔬",ch:"magma",sub:"Ciencias"},EN:{nm:"Inglés",ic:"🇬🇧",ch:"globo",sub:"Inglés"},GR:{nm:"Gramática",ic:"🔤",ch:"nimbo",sub:"Gramática"}};

function esClamp(n,a,b){return Math.max(a,Math.min(b,n));}
function esSt(){const p=prof();if(!p.est)p.est={};const e=p.est;if(!e.int)e.int=[];if(!e.seen)e.seen={};if(!e.lib)e.lib={};if(!e.err)e.err=[];if(!e.tec)e.tec={};if(!e.ar)e.ar={};if(!e.sim)e.sim=[];return e;}
function esGradeByAge(age,type){age=parseInt(age,10)||0;if(!age)return type==="teen"?10:type==="adulto"?11:2;return esClamp(age-5,1,11);}
function esGradeOf(p){if(!p)return 2;const e=p.est||{};let g=p.grado||e.g;
 if(p.type==="kid"||!p.type){const k=(p.g2&&p.g2.grade)||0;if(!g)g=p.age>=8&&k!==3?esClamp(p.age-5,1,5):(k||2);if(g===2||g===3)g=k||g;return esClamp(g,1,5);}
 if(p.type==="adulto")return esClamp(g||11,6,11);
 if(!g)g=p.age>=17?11:p.age>=14||!p.age?10:esClamp(p.age-5,6,9);return esClamp(g,6,11);}
function esG(){return esGradeOf(prof());}
function esBandOf(g){return g<=2?1:g<=5?2:g<=8?3:4;}
function esBand(){return esBandOf(esG());}
/* cambia el grado y deja coherentes la ruta de primaria (2.º/3.º) y el menú (niño/adolescente) */
function esApplyGrade(p,g,byParent){g=esClamp(parseInt(g,10)||2,1,11);if(byParent){p.grado=g;p.grAp=g;}else{if(!p.est)p.est={};p.est.g=g;}
 if(p.type!=="adulto")p.type=g>=6?"teen":"kid";
 if(g<=5){if(!p.g2)p.g2={per:0,per3:0};p.g2.grade=g>=3?3:2;p.g2.view=p.g2.grade;if(p.g2.per3==null)p.g2.per3=0;}
 else{if(!p.mt)p.mt={grade:9,t:{}};p.mt.grade=g>=10?10:9;}
 if(typeof normalizeProfiles==="function")normalizeProfiles();}
function esGradeOptions(sel,auto){return (auto?'<option value="">Según la edad (recomendado)</option>':'')+[1,2,3,4,5,6,7,8,9,10,11].map(function(g){return '<option value="'+g+'"'+(sel===g?" selected":"")+'>'+g+'.º de '+(g<=5?"primaria":"bachillerato")+'</option>';}).join("");}

/* ---------- perfil de aprendizaje: grado, intereses y meta ---------- */
let ESP=null;
function esFirst(){const e=esSt();if(e.ok||e.asked)return false;e.asked=1;save();screenEsPerfil();return true;}
function screenEsPerfil(){agTheme();const e=esSt();ESP={g:esG(),int:e.int.slice(),meta:e.meta||""};
 render(topbar(agHome())+'<div id="agBox"></div><div id="esP"></div>');
 agOpen("agBox",{ch:agSt().ch,scene:"✨",title:"Tu perfil de aprendizaje"});agText(profType()==="adulto"?"Armo tu plan. ¿Qué nivel quieres repasar y qué temas te gustan?":"Cuéntame de ti y armo tu plan. ¿En qué grado estás y qué te gusta?","es");esPDraw();}
function esPDraw(){const el=document.getElementById("esP");if(!el)return;const p=prof(),kid=p.type==="kid",ad=p.type==="adulto",G=kid?[1,2,3,4,5]:[6,7,8,9,10,11];
 el.innerHTML=(p.grado?'<p class="agnote">Grado: <b>'+esG()+'.º</b> (lo pusieron tus papás)</p>':'<h3 class="esh">'+(ad?"¿Qué nivel quieres repasar?":"¿En qué grado estás?")+'</h3><div class="eschips">'+G.map(function(g){return '<button class="'+(ESP.g===g?"on":"")+'" aria-pressed="'+(ESP.g===g)+'" onclick="ESP.g='+g+';esPDraw()">'+g+'.º</button>';}).join("")+'</div>')
 +'<h3 class="esh">Escoge lo que más te gusta</h3><div class="eschips">'+ES_INT.map(function(x){const on=ESP.int.indexOf(x[0])>=0;return '<button class="'+(on?"on":"")+'" aria-pressed="'+on+'" onclick="esPInt(\''+x[0]+'\')">'+x[1]+' '+x[2]+'</button>';}).join("")+'</div>'
 +(kid?'':'<h3 class="esh">¿Cuál es tu meta?</h3><div class="eschips">'+ES_META.map(function(x){return '<button class="'+(ESP.meta===x[0]?"on":"")+'" aria-pressed="'+(ESP.meta===x[0])+'" onclick="ESP.meta=\''+x[0]+'\';esPDraw()">'+x[1]+' '+x[2]+'</button>';}).join("")+'</div>')
 +'<button class="'+agBtn("green","acc")+'" style="text-align:center;margin-top:16px" onclick="esPSave()">Armar mi plan</button><button class="'+agBtn("white")+'" style="text-align:center" onclick="'+agHome()+'">Ahora no</button>';}
function esPInt(k){const i=ESP.int.indexOf(k);if(i>=0)ESP.int.splice(i,1);else ESP.int.push(k);esPDraw();}
function esPSave(){const p=prof(),e=esSt();if(!p.grado&&ESP.g!==esG())esApplyGrade(p,ESP.g,false);else if(!p.grado)e.g=ESP.g;e.int=ESP.int;e.meta=ESP.meta;e.ok=1;if(e.plan)e.plan.g=0;save();sOK();if(p.type==="kid"&&typeof examLocked==="function"&&examLocked())return screenKidMap();screenEstudio();}

/* ---------- resultados por área ---------- */
function esMark(area,ok){const e=esSt(),r=e.ar[area]||(e.ar[area]={n:0,ok:0,r:[]});r.n++;if(ok)r.ok++;r.r.push(ok?1:0);if(r.r.length>20)r.r.shift();}
function esIdx(area){const r=esSt().ar[area];if(!r||r.r.length<5)return null;return Math.round(r.r.reduce(function(a,b){return a+b;},0)/r.r.length*100);}
function esWeak(list){let w=null,m=101;list.forEach(function(a){const v=esIdx(a);if(v!=null&&v<m){m=v;w=a;}});return w;}
/* toma n preguntas dando prioridad a las que menos ha visto */
function esTake(pool,n){const s=esSt().seen;return shuffled(pool).map(function(q){return[q,q.id?s[q.id]||0:0];}).sort(function(a,b){return a[1]-b[1];}).slice(0,n).map(function(x){return x[0];});}

/* ================= MOTOR DE PREGUNTAS =================
   o = {t:título, ic, qs, back:"fn()", sim:segundos|0, onEnd:function(EQ)} · o gen(i,EQ)+n si cada pregunta depende de la anterior
   q = {a:área, q, ops:[correcta,…], e:explicación, ctx, fig, k:habilidad, tip, id, en:1 si la pregunta va en inglés} */
let EQ=null;
function esClean(){if(EQ&&EQ.tk)clearInterval(EQ.tk);EQ=null;if(ESF&&ESF.tk)clearInterval(ESF.tk);ESF=null;}
function esQuiz(o){agTheme();if(o.gen)o.qs=[o.gen(0,null)];if(!o.qs||!o.qs.length){toast("Todavía no hay preguntas aquí",false,1400);return;}
 render(topbar(o.back)+'<div id="agBox"></div><div id="eqX"></div><div id="agCtl"></div><div id="agFb"></div>');
 const A=ES_AREA[o.qs[0].a]||ES_AREA.LE;agOpen("agBox",{ch:o.ch||(o.qs[0].a==="EN"?agSt().ch:A.ch),scene:o.ic||A.ic,title:o.t});
 const E=EQ={o:o,i:0,ok:0,A:[],miss:0,t0:Date.now()};
 if(o.sim){E.end=Date.now()+o.sim*1000;E.tk=setInterval(function(){if(EQ!==E)return clearInterval(E.tk);const l=Math.max(0,Math.round((E.end-Date.now())/1000)),x=document.getElementById("eqClock");if(x)x.textContent="⏱️ "+Math.floor(l/60)+":"+String(l%60).padStart(2,"0");if(l<=0){clearInterval(E.tk);toast("⏱️ Se acabó el tiempo",false,1600);while(E.i<E.o.qs.length){E.A.push({q:E.o.qs[E.i],ok:false,blank:1});eqNote(E.o.qs[E.i],false);E.i++;}eqEnd();}},500);}
 eqShow();}
function eqShow(){const E=EQ;if(!E||!AGS)return;if(E.o.gen&&!E.o.qs[E.i]&&E.i<E.o.n)E.o.qs[E.i]=E.o.gen(E.i,E);const q=E.o.qs[E.i],N=E.o.n||E.o.qs.length,x=document.getElementById("eqX");if(!q)return eqEnd();
 E.lock=false;E.ts=Date.now();E.ord=shuffled(q.ops.map(function(_,i){return i;}));AGS.prog=E.i/N;const A=ES_AREA[q.a]||ES_AREA.LE;
 if(!E.o.ch&&E.o.mix)AGS.ch=q.a==="EN"?agSt().ch:A.ch;
 agMood("calm",0);agtFb("");const long=q.q.length>130;agText(long?pick(["Esta es para leer con calma.","Lee todo antes de escoger.","Subraya mentalmente lo que te piden."]):q.q,q.en&&!long?"en":"es");
 const same=q.ctx&&(E.ctx===q.ctx||E.o.read);E.ctx=q.ctx;
 x.innerHTML='<div class="eqtop"><span>'+(E.i+1)+' de '+N+(q.k?' · '+esc(q.k):'')+'</span>'+(E.o.sim?'<b id="eqClock">⏱️</b>':'')+'</div>'
  +(q.ctx?(same?'<details class="agread"><summary>Volver a ver el texto</summary>':'<div class="agread">')+eqCtx(q.ctx)+(same?'</details>':'</div>'):'')+(q.fig?eqFigHTML(q.fig):'')+(long||q.ctx&&!same&&!q.beat?'<div class="agread eqq"'+(q.en?' lang="en"':'')+'>'+esc(q.q)+'</div>':'');
 if(q.fig)eqFigDraw(q.fig);
 document.getElementById("agCtl").innerHTML=E.ord.map(function(o,k){return '<button class="agchoice eqo" id="eqo'+k+'"'+(q.en||q.enO?' lang="en"':'')+' onclick="eqA('+k+')"><b class="eql">'+"ABCD"[k]+'</b><span>'+esc(q.ops[o])+'</span></button>';}).join("")+(E.o.nv?'<button class="agchoice eqnv" onclick="eqNV()">🤷 No me lo han enseñado</button>':typeof nsBtn==="function"?nsBtn("eqNS()",E.o.sim?"No sé: explícame al final":""):'')
  +'<div class="agtools"><button onclick="eqSay()">🔊 Escuchar</button>'+((q.a==="MA"||/^[fq]\d/.test(q.tp||""))&&typeof openBoard==="function"?'<button onclick="openBoard({q:EQ.o.qs[EQ.i].q})">✏️ Pizarra</button>':'')+(E.o.sim?'<button onclick="eqSkip()">Dejar para el final</button>':(q.tip?'<button onclick="eqTip()">💡 Pista</button>':''))+'</div>';
 if(!agTeen())eqSay();else agHush();}
function eqCtx(t){return String(t).split("\n").map(function(p){return '<p style="margin:0 0 9px">'+esc(p)+'</p>';}).join("");}
function eqSay(){const E=EQ;if(!E)return;const q=E.o.qs[E.i];if(!q)return;const L=(q.beat?[["es",q.ctx]]:[]).concat([[q.en?"en":"es",q.q]]);if(!agTeen())E.ord.forEach(function(o){L.push([q.en||q.enO?"en":"es",q.ops[o]]);});agSay(L);}
/* previa: no lo ha visto. No es error; se saltan las demás preguntas de ese tema */
function eqNV(){const E=EQ;if(!E||E.lock||!E.o.nv)return;const q=E.o.qs[E.i];E.A.push({q:q,ok:false,nv:1});E.o.qs=E.o.qs.filter(function(x,j){return j<=E.i||x.tp!==q.tp;});toast("Anotado: ese tema te lo enseño yo",true,1500);E.i++;eqShow();window.scrollTo(0,0);}
function eqTip(){const q=EQ&&EQ.o.qs[EQ.i];if(!q||EQ.lock)return;agtFb('<div class="agfix"><span>💡 '+esc(q.tip)+'</span></div>');agSay([["es",q.tip]]);}
function eqSkip(){const E=EQ;if(!E||E.lock)return;const q=E.o.qs[E.i];if(E.i>=E.o.qs.length-1||q._sk){toast("Es la última: escoge la que veas más probable",false,1800);return;}q._sk=1;E.o.qs.splice(E.i,1);E.o.qs.push(q);eqShow();}
function eqA(k){const E=EQ;if(!E||E.lock||!AGS)return;E.lock=true;const q=E.o.qs[E.i],ok=E.ord[k]===0,e=esSt(),A=ES_AREA[q.a]||ES_AREA.LE,secs=Math.min(120,Math.round((Date.now()-E.ts)/1000));
 recordAnswer(q.a==="MA"&&!agTeen()?"Problemas":A.sub,ok,q.ctx?Math.min(20,secs):secs);esMark(q.a,ok);if(q.id)e.seen[q.id]=(e.seen[q.id]||0)+1;if(ok)E.ok++;
 E.A.push({q:q,ok:ok,ch:q.ops[E.ord[k]],s:secs});eqNote(q,ok);save();
 if(E.o.sim){if(E.o.onAns)E.o.onAns(E,q,ok);save();beep([520],.05);E.i++;return eqShow();}
 const nv=document.querySelector(".eqnv");if(nv)nv.style.display="none";document.querySelectorAll(".eqo").forEach(function(b,i){b.disabled=true;if(E.ord[i]===0)b.classList.add("ok");else if(i===k)b.classList.add("no");});
 const h=AGS.ch;let l;if(ok){sOK();E.miss=0;l=h==="magma"||h==="zuri"||h==="globo"||h==="nimbo"?agLine(h,"ok"):"¡Eso es!";agMood("happy",0);}
 else{sNO();E.miss=Math.min(3,E.miss+1);l=agLine(h,"m",Math.min(2,E.miss-1));agMood("calm",E.miss);}
 const xh=E.o.onAns?E.o.onAns(E,q,ok)||"":"";save();agText(l,"es");const last=E.i>=(E.o.n||E.o.qs.length)-1;
 agtFb('<div class="agfix">'+(ok?'':(q.q?'<small class="agqq">'+esc(q.q)+'</small>':'')+'<b>'+esc(q.ops[0])+'</b>')+'<span>'+esc(q.e)+'</span></div>'+xh+(!ok&&q.tp&&typeof miaWhyBtn==="function"?miaWhyBtn():'')+'<button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="eqNext()">'+(last?"Ver resultado":"Siguiente")+' →</button>');
 const f=document.getElementById("agFb");if(f&&f.scrollIntoView)f.scrollIntoView({behavior:"smooth",block:"nearest"});
 agSay([["es",l],["es",(ok?"":"La correcta es: "+(q.en||q.enO?"":q.ops[0])+". ")+q.e]].slice(0,agTeen()?1:2));}
function eqNext(){const E=EQ;if(!E||!E.lock)return;E.i++;eqShow();window.scrollTo(0,0);}
/* cuaderno de errores: entra lo que falla; sale cuando lo acierta dos veces en días o rondas distintas */
function eqNote(q,ok){const e=esSt(),key=q.id||q.q,i=e.err.findIndex(function(x){return (x.id||x.q)===key;});
 if(ok){if(i>=0){e.err[i].b=(e.err[i].b||0)+1;if(e.err[i].b>=2){e.err.splice(i,1);if(typeof nsDone==="function")nsDone(key);}}return;}
 if(i>=0){e.err[i].b=0;e.err[i].n=(e.err[i].n||1)+1;return;}
 const c={a:q.a,q:q.q,ops:q.ops,e:q.e,b:0,n:1,d:todayStr()};["ctx","fig","k","tip","id","en","enO","tp"].forEach(function(f){if(q[f]&&!(f==="ctx"&&q.beat))c[f]=q[f];});e.err.unshift(c);if(e.err.length>40)e.err.pop();}
function eqEnd(){const E=EQ;if(!E)return;if(E.tk)clearInterval(E.tk);const n=E.o.qs.length,pct=Math.round(E.ok/n*100),p=prof(),co=Math.round(pct/10)+(E.o.sim?10:3),ch=AGS?AGS.ch:agSt().ch;p.coins+=co;p.xp+=15;save();
 if(pct>=70){sWIN();confetti(24);}const o=E.o;let extra="";if(o.onEnd)extra=o.onEnd(E,pct)||"";
 const kz=typeof kzEndHTML==="function"?kzEndHTML():"";/* con plan diario, un solo botón principal: seguir el plan */const bad=E.A.filter(function(x){return !x.ok&&!x.nv;});agCleanup();EQ=null;agTheme();
 render(topbar(o.back)+'<div class="card endcard">'+agPic(ch,112,pct>=60?0:.4)+'<h2>'+(o.hd?esc(o.hd):E.ok+' de '+n)+'</h2><p style="margin-bottom:12px">'+(E.msg?esc(E.msg):pct>=85?"Excelente. Este tema ya es tuyo.":pct>=60?"Vas bien. Repasa lo que falló y subes otro escalón.":"Hoy encontraste qué reforzar: eso vale mucho.")+' · +'+co+' 🪙</p>'+kz+(kz?extra.replace(/kbtn green/g,"kbtn white"):extra)
 +(bad.length&&o.sim?'<details style="text-align:left;margin:12px 0"><summary style="cursor:pointer;font-weight:700">Revisar lo que no salió ('+bad.length+')</summary>'+bad.map(function(x){return '<div class="eqrev"><b>'+esc(x.q.q)+'</b>'+(x.blank?'<br>Sin responder':x.ns?'<br>Dijiste: no sé':'<br>Marcaste: '+esc(x.ch))+'<br><span class="okk">Correcta: '+esc(x.q.ops[0])+'</span><br>'+esc(x.q.e)+'</div>';}).join("")+'</details>':'')
 +(typeof nsEndHTML==="function"?nsEndHTML(E,extra):'')
 +(bad.some(function(x){return !x.ns;})?'<p class="agnote">'+(bad.filter(function(x){return !x.ns;}).length===1?"El error quedó":"Los errores quedaron")+' en tu cuaderno para repasar.</p>':'')
 +(o.again?'<button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="'+o.again+'">Otra ronda</button>':'')+'<button class="'+agBtn("white")+'" style="text-align:center" onclick="'+o.back+'">Volver</button></div>');agPortraits();}

/* ---------- figuras de las preguntas: barras, línea y tabla ---------- */
function eqFigHTML(f){if(f.t==="tabla")return '<div class="agread" style="overflow-x:auto"><table class="eqtab"><tr>'+f.h.map(function(x){return '<th>'+esc(x)+'</th>';}).join("")+'</tr>'+f.r.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>';}).join("")+'</tr>';}).join("")+'</table></div>';
 const D=typeof MG_DR==="object"&&MG_DR[f.t];return '<div class="agread" style="padding:10px"><canvas id="eqFig" style="display:block;width:100%;height:'+(D?230:190)+'px" role="img" aria-label="'+esc(D?f.nm||"Dibujo":(f.nm||"Gráfica")+": "+f.l.map(function(l,i){return l+" "+f.v[i];}).join(", "))+'"></canvas></div>';}
function eqFigDraw(f){if(f.t==="tabla")return;const cv=document.getElementById("eqFig");if(!cv)return;const d=Math.min(2,window.devicePixelRatio||1),D=typeof MG_DR==="object"&&MG_DR[f.t],W=cv.clientWidth||320,H=D?230:190;cv.width=W*d;cv.height=H*d;const c=cv.getContext("2d");c.scale(d,d);if(D){c.fillStyle="#F8FAFC";agRR(c,0,0,W,H,14);c.fill();return D(c,8,8,W-16,H-16,f,null);}
 const mx=Math.max.apply(null,f.v)*1.15||1,x0=44,y0=H-30,w=W-x0-8,h=y0-30,n=f.v.length,Y=function(v){return y0-v/mx*h;};c.font="600 12px "+AG_FONT;c.fillStyle="#475569";c.textAlign="left";c.textBaseline="alphabetic";c.fillText((f.nm||"")+(f.u?" ("+f.u+")":""),6,15);
 let st=Math.pow(10,Math.floor(Math.log10(mx/3)));while(mx/st>5)st*=mx/st>10?5:2;c.textAlign="right";c.strokeStyle="#E2E8F0";for(let v=0;v<=mx;v+=st){c.beginPath();c.moveTo(x0,Y(v));c.lineTo(W-6,Y(v));c.stroke();c.fillText(String(Math.round(v*10)/10),x0-6,Y(v)+4);}
 c.textAlign="center";const X=function(i){return x0+(i+.5)*w/n;};
 if(f.t==="linea"){c.strokeStyle="#4F46E5";c.lineWidth=3;c.beginPath();f.v.forEach(function(v,i){c.lineTo(X(i),Y(v));});c.stroke();f.v.forEach(function(v,i){c.fillStyle="#4F46E5";c.beginPath();c.arc(X(i),Y(v),5,0,7);c.fill();});}
 else f.v.forEach(function(v,i){c.fillStyle=["#4F46E5","#0EA5E9","#22C55E","#F59E0B","#EC4899","#8B5CF6"][i%6];agRR(c,X(i)-w/n*.32,Y(v),w/n*.64,y0-Y(v),6);c.fill();/* en primaria el valor va escrito: nadie debe adivinar entre dos líneas */if(typeof mgKid==="function"&&mgKid()){c.save();c.fillStyle="#1E1B4B";c.font="800 15px "+AG_FONT;c.fillText(String(v),X(i),Y(v)-5);c.restore();}});
 c.fillStyle="#334155";f.l.forEach(function(l,i){c.fillText(l,X(i),H-11);});}

/* ================= PLAN DE HOY ================= */
/* la prueba de ubicación encontró bases por reforzar (vale mientras siga en ese grado) */
function esLow(){const e=esSt();return !!(e.diag&&e.diag.g===esG()&&e.diag.m<e.diag.g);}
function esPlan(){const e=esSt(),t=todayStr();if(e.plan&&e.plan.d===t&&e.plan.g===esG())return e.plan;
 const g=esG(),b=esBand(),L=[];
 /* 1. matemáticas o ciencias: la clase con menos avance */
 const K=esLow()?Object.keys(AGL).filter(function(k){const x=AGL[k].gr;return e.diag.m>=x[0]&&e.diag.m<=x[1];}):agmList(),am=agSt().m,sc=function(k){const r=am[k];return r?r.best-(r.miss||0)*3:50+(seedFromStr(k+t)%20);},mk=K.slice().sort(function(x,y){return sc(x)-sc(y);})[0];
 const mx=typeof mgNext==="function"&&mgPG()?mgNext("MA"):null;
 const pv=mx&&mgPvNeed();if(pv)L.push({k:"mate",ic:"🧭",nm:"Previa: "+pv[2],s:"Para saber qué enseñarte primero",f:"screenPrevia()"});else if(mx)L.push({k:"mate",ic:mx.t.ic,nm:mx.t.nm,s:mx.why+" · matemáticas",f:"mgTopic('"+mx.t.id+"')"});else L.push({k:"mate",ic:AGL[mk].ic,nm:AGL[mk].nm,s:"Clase con el Profe Magma",f:"agmStart('"+mk+"')"});
 if(typeof mgPG==="function"&&mgPG()&&mgDailyIds(1).length)L.push({k:"quiz",ic:"⚡",nm:"Quiz de hoy",s:"Lo que más necesitas repasar",f:"mgDaily()"});
 /* 2. lectura según intereses */
 const bk=liNext();if(bk)L.push({k:"leer",ic:bk.ic,nm:bk.nm,s:"Lectura de "+liThemeName(bk.th),f:"liOpen('"+bk.id+"')"});
 /* 3. lo que más falta */
 const day=seedFromStr(t)%3;
 if(e.err.length>=5)L.push({k:"extra",ic:"📓",nm:"Repasa tus errores",s:e.err.length+" en tu cuaderno",f:"esErrores()"});
 else if(b===4&&(e.meta==="saber"||g===11||day===0)){const w=esWeak(["LC","MA","SC","CN","EN"])||pick(["LC","MA","SC","CN","EN"]);L.push({k:"extra",ic:"🎯",nm:"Saber 11: "+ES_AREA[w].nm,s:"8 preguntas tipo examen",f:"sbArea('"+w+"')"});}
 else if(e.meta==="ingles"||day===1)L.push({k:"extra",ic:"💬",nm:"Conversa en inglés",s:"Con "+AG_CHARS[agSt().ch].nm,f:"screenAgentTalk()"});
 else L.push({k:"extra",ic:"🔤",nm:"Detective de palabras",s:"Verbos, adjetivos y más",f:"deStart()"});
 e.plan={d:t,g:g,L:L,done:(e.plan&&e.plan.d===t&&e.plan.done)||{}};save();return e.plan;}
function esDone(k){const e=esSt();if(!e.plan||e.plan.d!==todayStr()||e.plan.done[k])return;if(!e.plan.L.some(function(x){return x.k===k;}))return;e.plan.done[k]=1;
 if(e.plan.L.every(function(x){return e.plan.done[x.k];})){e.days=(e.days||0)+1;prof().coins+=20;setTimeout(function(){toast("🏁 ¡Plan de hoy completo! +20 🪙",true,2400);},700);}save();}
function esPlanHTML(){const P=esPlan(),n=P.L.filter(function(x){return P.done[x.k];}).length;
 return '<div class="card esplan"><div class="esph"><b>Mi plan de hoy</b><span>'+n+' de '+P.L.length+'</span></div>'+P.L.map(function(x){const d=P.done[x.k];return '<button class="esrow'+(d?" done":"")+'" onclick="'+x.f+'"><span class="i">'+(d?"✅":x.ic)+'</span><span><b>'+esc(x.nm)+'</b><small>'+esc(x.s)+'</small></span><span class="g">›</span></button>';}).join("")+'</div>';}
/* tarjeta para los inicios de niño y adolescente */
function esHomeHTML(){if(typeof liNext!=="function")return"";return (agTeen()?esPlanHTML():"")+'<button class="nextstep" style="background:linear-gradient(135deg,#0D9488,#4F46E5);box-shadow:0 12px 26px rgba(13,148,136,.3)" onclick="screenEstudio()"><span class="ns-ic">🧭</span><span><b>Mi estudio · '+esG()+'.º</b><span class="s">'+(esBand()===4?"Biblioteca, Saber 11 y técnicas de examen":"Biblioteca, retos y trucos para aprender")+'</span></span><span class="go">▶</span></button>';}

/* ================= CENTRO DE ESTUDIO ================= */
function screenEstudio(){if(esFirst())return;agTheme();if(typeof stopGames==="function")stopGames();const e=esSt(),g=esG(),b=esBand(),teen=agTeen();
 const row=function(f,ic,nm,s,m){return '<button class="agrow'+(m?" main":"")+'" onclick="'+f+'"><span class="i">'+ic+'</span><span><b>'+nm+'</b><small>'+s+'</small></span><span class="g">›</span></button>';};
 const ar=(b===4?["LC","MA","SC","CN","EN"]:["LE","MA","CN","SC","GR"]).map(function(k){return[k,esIdx(k)];}).filter(function(x){return x[1]!=null;});
 const nl=liList().filter(function(x){return e.lib[x.id];}).length;
 render(topbar(agHome())+'<div class="aghero">'+agPic(agSt().ch,96,.1)+'<div><h1>Mi estudio</h1><p>Contenido de '+g+'.º'+(e.int.length?" con tus temas favoritos":"")+'.</p><button class="agchip" onclick="screenEsPerfil()">⚙️ Grado y gustos</button></div></div>'
 +esPlanHTML()
 +row("screenBiblioteca()","📚","Biblioteca lectora",nl+" de "+liList().length+" lecturas de tu nivel · "+(b<=2?"colorea verbos y adjetivos":"encuentra conectores e idea principal"))
 +(b===4?row("screenSaber()","🎯","Prepárate para Saber 11","Las 5 áreas, simulacros con tiempo y tu avance",1):b>=2?row("sbReto()","🎯","Reto Saber","Preguntas de razonar, como en las pruebas de "+(g<=3?"3.º":g<=5?"5.º":g<=7?"7.º":"9.º"),1):row("sbReto()","🧩","Reto de pensar","Problemas y lecturas cortas",1))
 +(b>=3?row("tecMenu()","🧠","Técnicas de examen","Descartar, estimar, probar opciones, analizar argumentos"):"")
 +row("deStart()","🔤","Detective de palabras",b===1?"Encuentra verbos, nombres y adjetivos":b===2?"Verbos, adjetivos, adverbios y pronombres":"Verbos, conectores y más, en frases de tu nivel")
 +row("esErrores()","📓","Cuaderno de errores",e.err.length?e.err.length+" por repasar. Salen al acertarlos dos veces.":"Está vacío. Aquí caen las que falles.")
 +row("esTips()","🌱","Aprender a estudiar","Trucos que funcionan y reloj de concentración")
 +row("esDiag()","📍",e.diag?"Repetir mi prueba de ubicación":"Descubre tu punto de partida",e.diag?"Última: matemáticas de "+e.diag.m+".º":"10 preguntas que suben o bajan según respondas")
 +(ar.length?'<div class="card" style="margin-top:6px"><b>Cómo voy</b>'+ar.map(function(x){return '<div class="agbar"><span>'+ES_AREA[x[0]].ic+' '+ES_AREA[x[0]].nm+'</span><i><u style="width:'+x[1]+'%;background:'+(x[1]>=80?"#22C55E":x[1]>=50?"#F59E0B":"#EF4444")+'"></u></i><b>'+x[1]+'%</b></div>';}).join("")+'<p class="agnote" style="margin:8px 0 0">Aciertos en tus últimas 20 preguntas.</p></div>':''));agPortraits();}
function esErrores(){const e=esSt();if(!e.err.length){toast("Tu cuaderno está vacío. ¡Bien!",true,1600);return;}
 esQuiz({t:"Cuaderno de errores",ic:"📓",mix:1,back:"screenEstudio()",again:e.err.length>8?"esErrores()":"",qs:e.err.slice().sort(function(a,b){return (a.b||0)-(b.b||0)||(b.n||1)-(a.n||1);}).slice(0,8),onEnd:function(){esDone("extra");const n=esSt().err.length;return '<p style="margin-bottom:10px">'+(n?"Quedan "+n+" en el cuaderno.":"¡Cuaderno en cero! 🎉")+'</p>';}});}

/* ================= PRUEBA DE UBICACIÓN (adaptativa) ================= */
let ESD=null;
function esDiag(){const g=esG();ESD={m:g,l:esBand(),g:g,b:esBand(),used:[]};
 esQuiz({t:"Tu punto de partida",ic:"📍",mix:1,back:"screenEstudio()",n:10,gen:esDiagQ,onEnd:function(E){
  const e=esSt(),m=[],L=[];E.A.forEach(function(x){if(x.q.a==="MA")m.push([x.q._g,x.ok]);else L.push([x.q._b,x.ok]);});
  const best=function(H,base){let v=0;H.forEach(function(x){if(x[1])v=Math.max(v,x[0]);});const okN=H.filter(function(x){return x[1];}).length;return okN===0?Math.max(1,base-1):v;};
  const mg=best(m,g),lb=best(L,esBand());e.diag={d:todayStr(),m:mg,l:lb,g:g};if(e.plan)e.plan.g=0;save();const up=mg>=g;
  return '<div style="text-align:left;line-height:1.6;margin-bottom:12px"><p>🧮 <b>Matemáticas:</b> '+(up?"resolviste ejercicios de "+mg+".º. Estás al nivel de tu grado"+(mg>g?" o más arriba":"")+".":"te conviene repasar bases de "+mg+".º. Tu plan ya las incluye.")+'</p><p>📖 <b>Lectura:</b> '+(lb>=esBand()?"entiendes textos de tu nivel.":"empieza por textos cortos y sube de a poco.")+'</p><p class="agnote" style="margin-top:8px">Es una guía para practicar, no una nota.</p></div>';}});}
/* cada acierto sube un grado (o nivel de lectura) y cada error lo baja; alterna matemáticas y lectura */
function esDiagQ(i,E){const D=ESD,last=E&&E.A[i-2];if(last){if(last.q.a==="MA")D.m=esClamp(D.m+(last.ok?1:-1),1,Math.min(11,D.g+2));else D.l=esClamp(D.l+(last.ok?1:-1),1,Math.min(4,D.b+1));}return i%2===0?esDiagM():esDiagL();}
function esDiagM(){const q=sbMath(ESD.m);q._g=ESD.m;return q;}
function esDiagL(){const P=liQuestions(ESD.l).filter(function(q){return ESD.used.indexOf(q.id)<0;}),q=Object.assign({},pick(P));ESD.used.push(q.id);q._b=ESD.l;return q;}

/* ================= APRENDER A ESTUDIAR ================= */
const ES_TIPS=[
 {ic:"🙈",nm:"Recuérdalo sin mirar",k:"Cierra el cuaderno y cuenta lo que recuerdas. Después revisa qué te faltó.",t:"Leer lo mismo tres veces se siente fácil, pero se olvida pronto. Cierra el libro y escribe todo lo que recuerdes; luego compara. Ese esfuerzo de recordar es lo que fija el tema.",h:"Al terminar una clase, escribe 3 ideas de memoria."},
 {ic:"📆",nm:"Un poquito cada día",k:"Es mejor estudiar 10 minutos hoy y 10 mañana que todo el mismo día.",t:"Repasar un tema hoy, en dos días y en una semana sirve más que la misma cantidad de tiempo en una sola noche. Tu cuaderno de errores ya trabaja así.",h:"Reparte 60 minutos en 3 días de 20."},
 {ic:"🔀",nm:"Mezcla los temas",k:"Haz una suma, luego una resta y luego un problema. Así tu cerebro aprende a escoger.",t:"Si haces veinte ejercicios iguales, ya sabes qué fórmula usar antes de leer. En un examen nadie te avisa. Mezcla tipos de ejercicio para practicar cómo reconocerlos.",h:"Alterna: uno de fracciones, uno de ecuaciones, uno de porcentajes."},
 {ic:"👩‍🏫",nm:"Explícaselo a alguien",k:"Enséñale a tu mamá o a tu peluche lo que aprendiste hoy.",t:"Explica el tema en voz alta con palabras sencillas, como si se lo contaras a alguien menor. Donde te trabes, ahí está lo que falta entender.",h:"Graba un audio de un minuto explicando el tema."},
 {ic:"✍️",nm:"Error con apellido",k:"Cuando falles, di por qué: ¿leí mal?, ¿conté mal?, ¿no sabía?",t:"No basta con corregir. Escribe la causa: leí mal, me equivoqué en una cuenta, no sabía el concepto o me faltó tiempo. Cada causa se arregla de una forma distinta.",h:"Al lado de cada error, una palabra: lectura, cuenta, concepto o tiempo."},
 {ic:"😴",nm:"Duerme antes del examen",k:"Mientras duermes, tu cerebro guarda lo que aprendiste.",t:"Al dormir se consolida lo aprendido. Trasnochar para estudiar quita justo eso, y además baja la atención al día siguiente.",h:"La noche antes: repaso corto, maleta lista y a la cama."},
 {ic:"📵",nm:"Un solo foco",k:"Guarda la tableta de los juegos en otro cuarto mientras haces la tarea.",t:"Cada interrupción obliga a volver a empezar mentalmente. Deja el celular en otro cuarto y usa el reloj de abajo: un rato de trabajo y una pausa corta.",h:"25 minutos de trabajo y 5 de pausa. Si es mucho, empieza con 10."}];
let ESF=null;
function esTips(){agTheme();if(typeof stopGames==="function")stopGames();const b=esBand();
 render(topbar("screenEstudio()")+'<h2 style="margin-bottom:4px">🌱 Aprender a estudiar</h2><p class="agnote">Estudiar mejor importa más que estudiar mucho.</p>'
 +'<div class="card"><b>⏳ Reloj de concentración</b><p class="agnote">Escoge un tiempo, guarda el celular y trabaja en una sola cosa.</p><div class="eschips">'+(b===1?[5,10]:b===2?[10,15]:[10,15,25]).map(function(m){return '<button onclick="esFocus('+m+')">'+m+' min</button>';}).join("")+'</div></div>'
 +ES_TIPS.map(function(x){return '<div class="card estip"><span class="i">'+x.ic+'</span><div><b>'+x.nm+'</b><p>'+(b<=2?x.k:x.t)+'</p>'+(b<=2?'':'<p class="h">Pruébalo hoy: '+x.h+'</p>')+'<button class="agspk" aria-label="Escuchar" onclick="agSay([[\'es\','+agQ(b<=2?x.k:x.t)+']])">🔊</button></div></div>';}).join("")
 +(b<=2&&typeof screenMathTricks==="function"?'<button class="agrow" onclick="screenMathTricks()"><span class="i">✨</span><span><b>Trucos de matemáticas</b><small>Para multiplicar y sumar más rápido</small></span><span class="g">›</span></button>':'')
 +(b>=3?'<button class="agrow main" onclick="tecMenu()"><span class="i">🧠</span><span><b>Técnicas de examen</b><small>Para razonar y ganar tiempo</small></span><span class="g">›</span></button>':''));}
function esFocus(m){agTheme();render(topbar("esTips()")+'<div id="agBox"></div><div class="esclock" id="esClk" role="timer"></div><button class="'+agBtn("white")+'" style="text-align:center" onclick="esTips()">Terminar antes</button>');
 agOpen("agBox",{ch:agSt().ch,scene:"⏳",title:"Concentración"});agText("Yo cuido el reloj. Tú, una sola cosa a la vez.","es");
 const F=ESF={end:Date.now()+m*60000,m:m};const f=function(){if(ESF!==F)return clearInterval(F.tk);const l=Math.max(0,Math.round((F.end-Date.now())/1000)),x=document.getElementById("esClk");if(!x)return clearInterval(F.tk);x.textContent=Math.floor(l/60)+":"+String(l%60).padStart(2,"0");if(AGS)AGS.prog=1-l/(m*60);
  if(l<=0){clearInterval(F.tk);sWIN();confetti(20);const p=prof();p.coins+=m>=25?10:5;p.xp+=10;save();agMood("happy",0);agText("¡Lo lograste! "+m+" minutos sin distraerte. Ahora párate, estira y toma agua.","es");agSay([["es","¡Lo lograste! Ahora descansa un momento."]]);ESF=null;}};
 F.tk=setInterval(f,500);f();}

/* resumen para el panel de padres */
function esParentLine(p){const e=p.est||{},g=esGradeOf(p);let w=null,m=60;Object.keys(e.ar||{}).forEach(function(k){const r=e.ar[k].r||[];if(r.length>=5&&ES_AREA[k]){const v=Math.round(r.reduce(function(a,b){return a+b;},0)/r.length*100);if(v<m){m=v;w=ES_AREA[k].nm+" ("+v+"%)";}}});return g+'.º grado'+(w?' · reforzar: '+w:'');}
