"use strict";
/* ============ MI GRADO: programa por temas con dominio ============
   Contenido: plan10.js (10.º) y plan23.js (2.º y 3.º). Cada tema tiene video, apuntes, práctica y quiz.
   Estado por perfil: p.mg = {t:{id:{n,ok,r:[últimas 12],st,best,lv,due,d,sk}}, ex:[exámenes], sh:{videos vistos}, dq:día del quiz, dg:diagnóstico} + previa y plan (ruta.js)
   st: 0 sin empezar · 1 en práctica · 2 por reforzar · 3 dominado (se vuelve a preguntar a los 3, 7, 21 y 45 días;
   si falla, vuelve a «por reforzar»). Funciona sin IA ni internet; con clave, plania.js agrega preguntas nuevas. Prefijo mg. */
const MG_REP=[3,7,21,45],MG_ST=[["Por aprender","#64748B"],["En práctica","#B45309"],["Por reforzar","#B91C1C"],["Dominado","#15803D"]];
/* peso de cada área en lo que se recomienda: en 10.º el énfasis es matemáticas */
const MG_W={MA:4,ES:2,FI:2,QU:1,BI:1,FL:1,SO:1,LE:1,CN:2,SC:2};
function mgPGof(p){if(!p)return 0;if(p.type==="adulto")return 10;const g=esGradeOf(p);return g<=2?2:g<=5?3:g>=9?10:0;}
function mgPG(){return mgPGof(prof());}
function mgStOf(p){const m=p.mg||{};return{t:m.t||{},ex:m.ex||[],sh:m.sh||{},dg:m.dg,dq:m.dq};}
function mgSt(){const p=prof();if(!p.mg)p.mg={};const m=p.mg;if(!m.t)m.t={};if(!m.ex)m.ex=[];if(!m.sh)m.sh={};if(!m.mig)mgMigrate(p);return m;}
function mgTopics(g){g=g||mgPG();return MG_T.filter(function(t){return t.g===g;});}
function mgById(id){return MG_T.find(function(t){return t.id===id;});}
function mgR0(id){const m=mgSt();return m.t[id]||(m.t[id]={n:0,ok:0,r:[],st:0,best:0,lv:0,due:"",d:""});}
function mgDay(n){const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function mgState(r){return r?r.st||0:0;}
function mgDue(r){return !!(r&&r.st===3&&r.due&&r.due<=todayStr());}
function mgName(t){return t.ic+" "+t.nm;}

/* ---------- preguntas ---------- */
let MGB=null;
function mgBag(){MGB={};}
function mgWrap(t,q,i){return Object.assign({},q,{a:MG_AR[t.a].m,tp:t.id,k:q.k||t.nm,id:i!=null?t.id+"_"+i:undefined});}
/* siguiente pregunta de un tema; sk = habilidad que se quiere repetir. No repite dentro de la misma ronda. */
function mgQ(id,sk){const t=mgById(id),G=MG_G[id]||[],B=t.bk;if(!MGB)mgBag();const b=MGB[id]||(MGB[id]={g:[],b:[],u:{},s:0});let q=null,tries=0;
 /* con IA: una de cada dos es nueva (nunca vuelve a salir); si falló, busca una nueva de esa misma habilidad */
 if(typeof miaTake==="function"&&(b.a=(b.a||0)+1)%2===0){const n=miaTake(id,sk&&sk.g!=null?sk.g:null);if(n){q=mgWrap(t,n);q.ia=1;b.u[q.q+q.ops[0]]=1;return q;}}
 do{const useG=G.length&&(!B.length||b.s%(B.length>4?2:3)!==1);b.s++;
  if(useG){if(!b.g.length)b.g=shuffled(G.map(function(_,i){return i;}));let i;if(sk&&sk.g!=null&&tries<4)i=sk.g;else i=b.g.pop();q=mgWrap(t,G[i]());q._g=i;}
  else{if(!b.b.length)b.b=esTake(B.map(function(x,i){return Object.assign({id:id+"_"+i,i:i},x);}),B.length);const x=b.b.shift();q=mgWrap(t,{q:x.q,ops:x.ops,e:x.e},x.i);}
  tries++;}while(b.u[q.q+q.ops[0]]&&tries<14);
 b.u[q.q+q.ops[0]]=1;return q;}
/* mezcla: reparte n preguntas entre los temas dados, sin poner dos iguales seguidas */
function mgMix(ids,n){const L=[];for(let i=0;i<n;i++)L.push(ids[i%ids.length]);let last="";const out=[],P=shuffled(L);while(P.length){let i=P.findIndex(function(x){return x!==last;});if(i<0)i=0;last=P.splice(i,1)[0];out.push(mgQ(last));}return out;}

/* ---------- registro y dominio ---------- */
function mgRec(E,q,ok){if(!q.tp)return;const r=mgR0(q.tp);r.n++;if(ok)r.ok++;r.r.push(ok?1:0);if(r.r.length>12)r.r.shift();r.d=todayStr();r.u=Date.now();if(!r.sk)r.sk={};const k=q.k||"Tema";if(!ok)r.sk[k]=(r.sk[k]||0)+1;else if(r.sk[k]){r.sk[k]--;if(!r.sk[k])r.sk[k]=0;}const x=E.A[E.A.length-1];mgErAdd(q,ok,x&&x.ch);}
function mgMaster(id){const r=mgR0(id),nw=r.st!==3;if(!nw&&!mgDue(r)){return false;}r.lv=nw?Math.min(r.lv||0,1):Math.min(3,(r.lv||0)+1);r.st=3;r.due=mgDay(MG_REP[r.lv]);if(nw){r.dm=todayStr();const p=prof();p.coins+=15;p.xp+=20;}return nw;}
/* después de una ronda del mismo tema */
function mgAfter(id,pct){const r=mgR0(id);r.best=Math.max(r.best||0,pct);let nw=false;if(pct>=80)nw=mgMaster(id);else if(pct<60||r.st===3){r.st=2;r.lv=0;}else if(r.st!==2)r.st=1;const t=mgById(id);if(MG_AR[t.a].m==="MA")esDone("mate");save();return nw;}
/* después de un examen o quiz mezclado: cada tema se mira por separado */
function mgAfterMix(E){const G={};E.A.forEach(function(x){if(!x.q.tp)return;const g=G[x.q.tp]||(G[x.q.tp]={n:0,ok:0});g.n++;if(x.ok)g.ok++;if(x.blank)g.bl=1;});const bad=[];
 Object.keys(G).forEach(function(id){const r=mgR0(id),g=G[id];if(g.ok<g.n){if(!g.bl){const v=r.r.length?r.r.reduce(function(x,y){return x+y;},0)/r.r.length:0;if(r.st===3&&g.n-g.ok===1&&v>=.8)r.due=todayStr();/* un solo tropiezo: se confirma hoy */else{r.st=2;r.lv=0;}}bad.push(id);}else if(r.st===3){if(mgDue(r))mgMaster(id);}else if(r.st===0)r.st=1;});save();return bad;}
function mgCount(p,a){const g=mgPGof(p),m=mgStOf(p),L=mgTopics(g||-1).filter(function(t){return !a||t.a===a;});return{t:L.length,ok:L.filter(function(t){return mgState(m.t[t.id])===3;}).length,re:L.filter(function(t){return mgState(m.t[t.id])===2;}).length,pr:L.filter(function(t){return mgState(m.t[t.id])===1;}).length,L:L};}
function mgAreas(g){const o=[];mgTopics(g).forEach(function(t){if(o.indexOf(t.a)<0)o.push(t.a);});return o.sort(function(x,y){return MG_W[y]-MG_W[x];});}

/* qué sigue: 1) reforzar 2) repasos que ya tocan 3) lo que está a medias 4) tema nuevo del plan. Si le falta una base, va primero la base */
function mgNext(area){const p=prof(),m=mgSt(),L=mgScope(p).filter(function(t){return !area||t.a===area;}),w=function(t){return MG_W[t.a];},by=function(f){return L.filter(f).sort(function(x,y){return w(y)-w(x)||((m.t[x.id]||{}).d||"").localeCompare((m.t[y.id]||{}).d||"");})[0];};
 /* primaria: los temas de la semana van por turnos; el que se practicó hace más tiempo va primero */
 if(mgPG()<=3){const S={},K=L.filter(function(t){return mgDue(m.t[t.id]);}).concat(mgWeek().map(mgById).filter(function(t){return mgState(m.t[t.id])!==3;}).map(function(t){return mgById(mgFirst(t.id));})).filter(function(t){if(S[t.id]||area&&t.a!==area)return false;S[t.id]=1;return true;}).sort(function(x,y){return ((m.t[x.id]||{}).u||0)-((m.t[y.id]||{}).u||0);});
  if(K.length){const r=m.t[K[0].id],s=mgState(r);return{t:K[0],k:"tu",why:mgDue(r)?"Ya toca repasarlo":s===2?"Para reforzar hasta dominarlo":s===1?"Sigue practicando":"Tema nuevo: empieza por la clase"};}}
 let t=by(function(t){return mgState(m.t[t.id])===2;});if(t){const f=mgById(mgFirst(t.id));return{t:f,why:f===t?"Para reforzar hasta dominarlo":"Lo necesitas para «"+t.nm+"»",k:"re"};}
 t=by(function(t){return mgDue(m.t[t.id]);});if(t)return{t:t,why:"Ya toca repasarlo",k:"due"};
 t=by(function(t){return mgState(m.t[t.id])===1;});if(t)return{t:t,why:"Lo dejaste a medias",k:"pr"};
 const N=mgWeek().map(mgById).concat(mgOrder(p)).filter(function(t){return (!area||t.a===area)&&!mgState(m.t[t.id]);});if(!N.length)return null;
 t=mgById(mgFirst(N[0].id));return{t:t,why:t.g===mgPG()?"Tema nuevo: empieza por la clase":"Una base que te falta",k:"new"};}
/* temas para el quiz del día: solo lo que ya vio; pesan más lo flojo y lo que toca repasar */
function mgDailyIds(n){const m=mgSt(),L=mgScope(prof()),S0=L.filter(function(t){return mgSeen(m.t[t.id]);}).map(function(t){const r=m.t[t.id],s=mgState(r);return[t.id,(s===2?100:mgDue(r)?80:s===1?55:s===3?20:0)+MG_W[t.a]*5+Math.random()*12,s];}).sort(function(a,b){return b[1]-a[1];});if(mgPG()<=3){const u={},A=[],B=[];S0.forEach(function(x){const k=MG_STR[x[0]]||x[0];if(u[k])B.push(x);else{u[k]=1;A.push(x);}});return A.concat(B).slice(0,n).map(function(x){return x[0];});}return S0.slice(0,n).map(function(x){return x[0];});}

/* ---------- rondas ---------- */
const mgKid=function(){return !agTeen();};
function mgBtn(f,t,main){return '<button class="'+agBtn(main?"green":"white",main?"acc":"")+'" style="text-align:center" onclick="'+f+'">'+t+'</button>';}
function mgOpts(o){return Object.assign({mix:1,onAns:function(E,q,ok){mgRec(E,q,ok);return ok?"":mgErHTML(q,E.A[E.A.length-1].ch);}},o);}
/* práctica con refuerzo: termina al encadenar aciertos; si falla, repite esa habilidad y muestra un ejemplo */
function mgPractice(id){const t=mgById(id);if(!t)return;mgBag();if(typeof miaFill==="function")miaFill(id);const goal=mgKid()?3:4,max=mgKid()?10:16;let streak=0,miss=0,sk=null;const min=goal+1;
 esQuiz(mgOpts({t:t.nm,ic:t.ic,n:max,back:"mgTopic('"+id+"')",gen:function(){return mgQ(id,sk);},goal:goal,
  onAns:function(E,q,ok){mgRec(E,q,ok);if(ok){streak++;miss=0;if(sk&&streak>=2)sk=null;}else{streak=0;miss++;sk=q._g!=null?{g:q._g}:null;}E.st=streak;
   if(streak>=goal&&E.i+1>=min)E.o.n=E.i+1;return ok?'<p class="agnote" style="text-align:center">'+(streak>=goal?"🏆 ¡Tema dominado!":"Racha: "+"●".repeat(streak)+"○".repeat(goal-streak)+" · faltan "+(goal-streak))+'</p>':mgErHTML(q,E.A[E.A.length-1].ch)+(miss>=2&&t.ex?'<div class="agfix mgex"><b>Mira este ejemplo</b><span>'+esc(t.ex)+'</span></div>':'');},
  onEnd:function(E,pct){const won=E.st>=goal;const r=mgR0(id);let nw=false;if(won){r.best=Math.max(r.best||0,pct);nw=mgMaster(id);if(MG_AR[t.a].m==="MA")esDone("mate");save();}else mgAfter(id,Math.min(pct,79));if(typeof kzHit==="function")kzHit("tema",E.ok,E.A.length,Date.now()-E.t0,E.A.some(function(x){return x.ns;}));E.msg=won?(nw?"¡Dominaste este tema! Te lo vuelvo a preguntar en unos días para que no se olvide.":"Sigue firme: este tema ya es tuyo."):"Todavía no encadenas "+goal+" aciertos. Repasa la clase y vuelve: cada intento cuenta.";
   return (won?mgBtn(mgNextFn(id),"Seguir con otro tema →",1):mgBtn("clStart('"+id+"')","👩‍🏫 Repasar la clase",1)+mgBtn("mgPractice('"+id+"')","✏️ Intentar de nuevo"));}}));}
function mgNextFn(id){const n=mgNext();return n&&n.t.id!==id?"mgTopic('"+n.t.id+"')":"screenGrado()";}
function mgQuiz(id){const t=mgById(id);mgBag();const n=mgKid()?5:8,Q=[];for(let i=0;i<n;i++)Q.push(mgQ(id));
 esQuiz(mgOpts({t:"Quiz: "+t.nm,ic:t.ic,qs:Q,back:"mgTopic('"+id+"')",onEnd:function(E,pct){const ns=E.A.some(function(x){return x.ns;});if(ns)pct=Math.min(pct,79);/* si pidió explicación, todavía no se da por dominado */const nw=mgAfter(id,pct);if(typeof kzHit==="function")kzHit("tema",E.ok,E.A.length,Date.now()-E.t0,ns);E.msg=ns?"Hoy aprendiste algo nuevo. Practica un poco más y este tema queda dominado.":pct>=80?(nw?"¡Tema dominado! Te lo vuelvo a preguntar en unos días.":"Este tema sigue firme."):pct>=60?"Casi. Con 80 % queda dominado.":"Este tema queda para reforzar. Vamos paso a paso.";return pct>=80?mgBtn(mgNextFn(id),"Seguir con otro tema →",1):mgBtn("mgPractice('"+id+"')","✏️ Reforzar hasta dominarlo",1);}}));}
function mgDaily(){mgBag();const n=mgKid()?4:6,ids=mgDailyIds(n);if(!ids.length)return mgNoSeen();esQuiz(mgOpts({t:"Quiz de hoy",ic:"⚡",qs:mgMix(ids,n),back:"screenGrado()",onEnd:function(E){const bad=mgAfterMix(E);mgSt().dq=todayStr();save();esDone("quiz");if(typeof kzHit==="function")kzHit("quiz",E.ok,E.A.length,Date.now()-E.t0,E.A.some(function(x){return x.ns;}));E.msg=bad.length?"El quiz encontró qué reforzar. Para eso sirve.":"Todo en orden. Mañana hay otro.";return mgBadHTML(bad);}}));}
function mgBadHTML(bad){if(!bad.length)return"";return '<div style="text-align:left;margin:6px 0 12px"><b>Para reforzar</b>'+bad.slice(0,6).map(function(id){const t=mgById(id);return '<button class="esrow" style="margin-top:8px" onclick="mgTopic(\''+id+'\')"><span class="i">'+t.ic+'</span><span><b>'+esc(t.nm)+'</b><small>Clase, ejemplo y práctica</small></span><span class="g">›</span></button>';}).join("")+'</div>';}
/* examen con tiempo: de un área, de un periodo o general. Solo entra lo ya visto; si falta algo, primero avisa (go=1: ya decidió) */
function mgExam(a,per,go){const T0=mgTopics().filter(function(t){return (!a||t.a===a)&&(!per||t.per===per);}),mt=mgSt().t,all=T0.filter(function(t){return mgSeen(mt[t.id]);});if(!T0.length)return;if(!all.length||!go&&all.length<T0.length)return mgExamGate(a,per,all,T0.filter(function(t){return all.indexOf(t)<0;}));mgBag();const kid=mgKid(),n=a?(kid?8:12):(kid?10:20);
 /* en el general, la mitad son de matemáticas y estadística */
 let ids;if(a)ids=shuffled(all.map(function(t){return t.id;}));else{const M=shuffled(all.filter(function(t){return MG_AR[t.a].m==="MA";}).map(function(t){return t.id;})),R=shuffled(all.filter(function(t){return MG_AR[t.a].m!=="MA";}).map(function(t){return t.id;}));ids=[];for(let i=0;i<n;i++){const P=i%2===0&&M.length||!R.length?M:R;ids.push(P[Math.floor(i/2)%P.length]);}}
 const nm=a?"Examen de "+MG_AR[a].nm:per?"Examen del periodo "+per:"Examen general",secs=n*(kid?75:90),t0=Date.now(),back=a?"mgArea('"+a+"')":"screenGrado()",arg=(a?"'"+a+"'":"''")+","+(per||0)+",1";
 esQuiz(mgOpts({t:nm,ic:"📝",qs:mgMix(ids,n),sim:secs,back:back,onEnd:function(E,pct){const bad=mgAfterMix(E),m=mgSt();m.ex.push({d:todayStr(),nm:nm,a:a||"",ok:E.ok,n:n,pct:pct,s:Math.round((Date.now()-t0)/1000),bad:bad.slice(0,8)});if(m.ex.length>30)m.ex.shift();save();
  const A={};E.A.forEach(function(x){const t=mgById(x.q.tp);if(!t)return;const q=A[t.a]||(A[t.a]={n:0,ok:0});q.n++;if(x.ok)q.ok++;});E.msg="Nota: "+String((1+4*pct/100).toFixed(1)).replace(".",",")+" de 5. "+(pct>=80?"Vas muy bien para este examen.":pct>=60?"Aprobado. Con lo de abajo subes más.":"Ya sabemos qué estudiar.");
  return (Object.keys(A).length>1?'<div style="margin:0 0 10px">'+Object.keys(A).map(function(k){const v=Math.round(A[k].ok/A[k].n*100);return '<div class="agbar"><span>'+MG_AR[k].ic+' '+MG_AR[k].nm+'</span><i><u style="width:'+v+'%;background:'+mgCol(v)+'"></u></i><b>'+A[k].ok+'/'+A[k].n+'</b></div>';}).join("")+'</div>':'')+mgBadHTML(bad)+mgBtn("mgExam("+arg+")","Otro examen con preguntas distintas");}}));}
function mgCol(v){return v>=80?"#22C55E":v>=60?"#F59E0B":"#EF4444";}
/* ================= PANTALLAS ================= */
function mgRow(f,ic,nm,s,cls,extra){return '<button class="agrow'+(cls?" "+cls:"")+'" onclick="'+f+'"><span class="i">'+ic+'</span><span><b>'+nm+'</b><small>'+s+'</small></span>'+(extra||'<span class="g">›</span>')+'</button>';}
function mgChip(r){const s=mgDue(r)?["Repasar","#1D4ED8"]:r&&r.nv&&!r.st?["No visto","#475569"]:MG_ST[mgState(r)];return '<span class="mgchip" style="background:'+s[1]+'">'+s[0]+'</span>';}
function mgTitle(){const g=mgPG();return prof().type==="adulto"?"Repaso de bachillerato":"Mi grado · "+(g===10?esG():g)+".º";}
function screenGrado(){if(!mgPG())return screenEstudio();agTheme();if(typeof stopGames==="function")stopGames();const p=prof(),m=mgSt(),C=mgCount(p),nx=mgNext(),wk=mgWeek(),kid=mgKid(),pv=mgPvNeed(p),pers=[];mgTopics().forEach(function(t){if(pers.indexOf(t.per)<0)pers.push(t.per);});pers.sort();
 render(topbar(agHome())+'<div class="mghero"><canvas id="mgRing" aria-hidden="true"></canvas><div><h1>'+mgTitle()+'</h1><p>'+(C.ok?C.ok+(C.ok===1?" tema dominado":" temas dominados")+' de '+C.t:C.t+' temas con clase, práctica y quiz')+(C.re?' · '+C.re+' por reforzar':'')+'</p></div></div>'
 +(pv?mgRow("screenPrevia()","🧭",mgPvAny(p)?"Sigue la previa: "+pv[2]:"Empieza por la previa",mgPvAny(p)?pv[3].length*2+" preguntas":"Unas preguntas para saber qué enseñarte primero","main"):"")
 +(nx?mgRow("mgTopic('"+nx.t.id+"')",nx.t.ic,esc(nx.t.nm),esc(nx.why)+" · "+MG_AR[nx.t.a].nm,pv?"":"main"):'<div class="agfix"><b>🏆 ¡Dominaste todo el programa!</b><span>Haz un examen general cada semana para mantenerlo.</span></div>')
 +mgRow("screenPlan()","📅","Mi plan de entrenamiento",wk.filter(function(id){return mgState(m.t[id])===3;}).length+" de "+wk.length+" temas de esta semana")
 +mgRow("mgDaily()","⚡","Quiz de hoy",m.dq===todayStr()?"✓ Hecho. Puedes repetirlo con otras preguntas":!mgDailyIds(1).length?"Se abre con tu primera clase":(kid?"4":"6")+" preguntas de lo que más necesitas")
 +(typeof miaMissionRow==="function"?miaMissionRow():"")+mgRow("screenShorts()","🎬","Videos cortos","Un minuto por tema y mitología griega")
 +'<h3 class="esh">Mis materias</h3><div class="aggrid">'+mgAreas().map(function(a){const c=mgCount(p,a),v=Math.round(c.ok/c.t*100);return '<button class="mgarea" style="background:linear-gradient(145deg,'+MG_AR[a].c[0]+','+MG_AR[a].c[1]+')" onclick="mgArea(\''+a+'\')"><span class="i">'+MG_AR[a].ic+'</span><b>'+MG_AR[a].nm+'</b><small>'+c.ok+' de '+c.t+(c.re?' · '+c.re+' por reforzar':'')+'</small><i><u style="width:'+v+'%"></u></i></button>';}).join("")+'</div>'
 +'<h3 class="esh">Exámenes</h3><div class="eschips">'+pers.map(function(x){return '<button onclick="mgExam(\'\','+x+')">Periodo '+x+'</button>';}).join("")+'<button onclick="mgExam(\'\',0)">📝 General</button>'+'<button onclick="screenPrevia()">🧭 Previa</button>'+'</div>'+mgExHTML(m.ex.slice(-3).reverse())
 +mgRow("screenRecordar()","🔔","Mi recordatorio diario",recText(p)));mgRing("mgRing",C);if(typeof miaWarm==="function")setTimeout(miaWarm,1200);}
function mgExHTML(L){return L.length?'<div class="card">'+L.map(function(x){return '<div class="mgex2"><b>'+esc(x.nm)+'</b><span>'+mgFecha(x.d)+'</span><em style="background:'+(x.pct>=80?"#15803D":x.pct>=60?"#B45309":"#B91C1C")+'">'+x.ok+'/'+x.n+'</em></div>';}).join("")+'</div>':'';}
function mgFecha(d){if(!d)return"";const t=todayStr();if(d===t)return"hoy";if(d===mgDay(-1))return"ayer";const x=d.split("-");return parseInt(x[2],10)+" "+["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][parseInt(x[1],10)-1];}
function mgRing(id,C){const cv=document.getElementById(id);if(!cv)return;const d=2,W=92;cv.width=cv.height=W*d;const c=cv.getContext("2d");c.scale(d,d);let k=0;const f=function(){if(!document.body.contains(cv))return;k=Math.min(1,k+.045);const e=1-Math.pow(1-k,3);c.clearRect(0,0,W,W);c.lineWidth=11;c.lineCap="round";c.strokeStyle="rgba(255,255,255,.25)";c.beginPath();c.arc(46,46,37,0,7);c.stroke();const v=C.t?C.ok/C.t:0;if(v){c.strokeStyle="#FDE047";c.beginPath();c.arc(46,46,37,-Math.PI/2,-Math.PI/2+Math.PI*2*v*e);c.stroke();}c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";c.font="700 22px "+AG_FONT;c.fillText(Math.round(v*100*e)+"%",46,47);if(k<1)requestAnimationFrame(f);};f();}
function mgArea(a){agTheme();if(typeof stopGames==="function")stopGames();const m=mgSt(),L=mgTopics().filter(function(t){return t.a===a;}),A=MG_AR[a],C=mgCount(prof(),a);let per=0;
 render(topbar("screenGrado()")+'<div class="mghero" style="background:linear-gradient(135deg,'+A.c[0]+','+A.c[1]+')"><canvas id="mgRing" aria-hidden="true"></canvas><div><h1>'+A.ic+' '+A.nm+'</h1><p>'+C.ok+' de '+C.t+' temas dominados</p></div></div>'
 +(a==="MA"&&mgBases(mgPG()).length?'<details class="card pvb"'+(mgPvAny(prof())?"":" open")+'><summary>🧱 Bases: lo que necesitas antes</summary>'+mgBases(mgPG()).map(function(id){const t=mgById(id);return '<button class="pvrow" onclick="mgTopic(\''+id+'\')"><span>'+t.ic+' '+esc(t.nm)+'</span>'+mgChip(m.t[id])+'</button>';}).join("")+'</details>':'')
 +L.slice().sort(function(x,y){return x.per-y.per;}).map(function(t){const h=t.per!==per?'<h3 class="esh">Periodo '+(per=t.per)+'</h3>':'',r=m.t[t.id];return h+mgRow("mgTopic('"+t.id+"')",t.ic,esc(t.nm),r&&r.n?r.ok+" aciertos en "+r.n+" preguntas":"Clase, video y práctica","",mgChip(r));}).join("")
 +mgBtn("mgExam('"+a+"',0)","📝 Examen de "+A.nm,1)+mgExHTML(m.ex.filter(function(x){return x.a===a;}).slice(-3).reverse()));mgRing("mgRing",C);}
function mgTopic(id){const t=mgById(id);if(!t)return screenGrado();agTheme();if(typeof stopGames==="function")stopGames();const r=mgSt().t[id],s=mgState(r),A=MG_AR[t.a],due=mgDue(r),last=r&&r.r.length?Math.round(r.r.reduce(function(a,b){return a+b;},0)/r.r.length*100):null,hard=r&&r.sk?Object.keys(r.sk).filter(function(k){return r.sk[k]>0&&k!==t.nm;}).sort(function(x,y){return r.sk[y]-r.sk[x];}).slice(0,2):[];
 render(topbar("mgArea('"+t.a+"')")+'<button class="mgvid" onclick="shPlay(\''+id+'\',\'mgTopic(\\\''+id+'\\\')\')" aria-label="Ver el video de '+esc(t.nm)+'"><canvas data-sh="'+id+'" aria-hidden="true"></canvas><span><small>'+A.ic+' '+A.nm+' · '+(t.g===mgPG()?'periodo '+t.per:'base')+'</small><b>'+esc(t.nm)+'</b><em>▶ '+(shSeen(id)?"Ver otra vez":"Ver el video")+'</em></span></button>'
 +'<div class="mgstate">'+mgChip(r)+'<span>'+(due?"Lo dominaste. Confirma que sigue fresco.":s===3?"Te lo pregunto de nuevo "+mgWhen(r.due)+".":s===2?"Practica hasta encadenar "+(mgKid()?3:4)+" aciertos.":s===1?"Vas por buen camino.":"Tema nuevo: te lo explico desde cero.")+'</span></div><p class="agnote miab" id="miaB" data-id="'+id+'" role="status"></p>'
 +mgPreHTML(id)+(s===2&&!r.cl?mgRow("clStart('"+id+"')","👩‍🏫","Empezar por la clase","Te lo explico paso a paso y luego practicas","main"):"")
 +(mgSeen(r)?mgRow("mgPractice('"+id+"')","✏️",s===2?"Reforzar hasta dominarlo":"Practicar","Si fallas, te explico y vuelvo a preguntar",s===2&&!r.cl?"":"main")
 +mgRow("mgQuiz('"+id+"')","✅","Quiz del tema",(mgKid()?"5":"8")+" preguntas · con 80 % queda dominado"+(r&&r.best?" · mejor: "+r.best+" %":""))
 +(s===2&&!r.cl?"":mgRow("clStart('"+id+"')","👩‍🏫",r.cl?"Repasar la clase":"Ver la clase","Explicación paso a paso"))
 :mgRow("clStart('"+id+"')","👩‍🏫","Empezar la clase","Explicación paso a paso, sin nota","main")+mgRow("mgSeenIt(['"+id+"'],'"+id+"')","🙋","Ya lo vi en el colegio","Pasar directo a la práctica"))
 +mgRow("mgNotes('"+id+"')","📝","Apuntes","Teoría corta y un ejemplo resuelto")
 +(r&&r.n?'<div class="card"><b>Cómo voy</b><div class="agbar"><span>Últimas '+r.r.length+'</span><i><u style="width:'+last+'%;background:'+mgCol(last)+'"></u></i><b>'+last+'%</b></div>'+(hard.length?'<p class="agnote" style="margin:8px 0 0">Lo que más cuesta: <b>'+hard.map(esc).join("</b> y <b>")+'</b>.</p>':'')+'</div>':''));shThumbs();if(typeof miaFill==="function"){miaFill(id);miaBadge(id);}}
/* lo que conviene tener firme antes de este tema */
function mgPreHTML(id){const m=mgSt().t,L=(MG_PRE[id]||[]).map(mgById).filter(function(t){return t&&mgState(m[t.id])!==3;});return L.length?'<div class="card pvpre"><b>Antes necesitas</b>'+L.map(function(t){return '<button class="pvrow" onclick="mgTopic(\''+t.id+'\')"><span>'+t.ic+' '+esc(t.nm)+'</span>'+mgChip(m[t.id])+'</button>';}).join("")+'</div>':'';}
function mgWhen(d){if(!d)return"pronto";const n=Math.round((new Date(d+"T12:00:00")-new Date(todayStr()+"T12:00:00"))/864e5);return n<=0?"hoy":n===1?"mañana":"en "+n+" días";}
function mgNotes(id){const t=mgById(id);if(!t)return;agTheme();if(typeof stopGames==="function")stopGames();
 render(topbar("mgTopic('"+id+"')")+'<h2 style="margin-bottom:10px">'+t.ic+' '+esc(t.nm)+'</h2>'+t.sc.map(function(s,i){return '<div class="mgnote"><canvas data-nt="'+i+'" aria-hidden="true"></canvas><p>'+esc(s[1])+'</p></div>';}).join("")
 +(t.ex?'<div class="agfix"><b>Ejemplo resuelto</b><span>'+esc(t.ex)+'</span></div>':'')+'<div class="agtools"><button onclick="mgRead(\''+id+'\')">🔊 Escuchar los apuntes</button>'+(MG_AR[t.a].m==="MA"||t.a==="FI"?'<button onclick="openBoard({q:'+agQ(t.ex||t.nm)+'})">✏️ Pizarra</button>':'')+'</div>'+(mgSeen(mgSt().t[id])?mgBtn("mgPractice('"+id+"')","✏️ Practicar",1):mgBtn("clStart('"+id+"')","👩‍🏫 Empezar la clase",1)));
 const v=shGet(id);document.querySelectorAll("canvas[data-nt]").forEach(function(cv){const W=520,H=340;cv.width=W;cv.height=H;shPaint(cv.getContext("2d"),W,H,v,+cv.dataset.nt,6,{cap:false});});}
function mgRead(id){const t=mgById(id);agSay(t.sc.map(function(s){return["es",s[1]];}).concat(t.ex?[["es","Ejemplo. "+t.ex]]:[]));}
/* primaria: puede escoger cualquier tema de matemáticas desde el inicio */
function mgPickHTML(){const g=mgPG();if(g!==2&&g!==3)return"";return '<div class="card mgpick"><b>🧮 Matemáticas: escoge un tema</b><div class="eschips">'+(g===2?[["a4","✖️ Multiplicar"],["a13","🖐️ Tablas"],["a17","📍 Plano"],["a16","🍕 Fracciones"],["a15","⭕ Conjuntos"],["a18","🗳️ Datos"],["a14","🍪 Repartir"],["a20","🔷 Figuras"],["a19","🕐 La hora"],["a3","➖ Restar"],["a2","➕ Sumar"]]:[["c1","✖️ Multiplicar"],["c2","➗ Dividir"],["c3","🍕 Fracciones"],["a17","📍 Plano"],["a15","⭕ Conjuntos"],["c4","📐 Perímetro y área"],["c5","🎲 Datos y azar"]]).map(function(x){return '<button onclick="mgTopic(\''+x[0]+'\')">'+x[1]+'</button>';}).join("")+'</div></div>';}
/* tarjeta para los inicios */
function mgHomeHTML(){if(!mgPG())return"";const C=mgCount(prof()),n=mgNext(),m=mgSt();return '<button class="nextstep mghome" onclick="screenGrado()"><span class="ns-ic">🎓</span><span><b>'+mgTitle()+'</b><span class="s">'+(mgPvNeed()?"Haz la previa y arma tu plan":n?esc(n.why)+": "+esc(n.t.nm):"Todo dominado")+' · '+C.ok+'/'+C.t+'</span></span><span class="go">▶</span></button><div class="mgquick"><button onclick="mgDaily()">⚡ Quiz de hoy'+(m.dq===todayStr()?' ✓':'')+'</button><button onclick="screenShorts()">🎬 Videos cortos</button></div>'+mgPickHTML();}
/* lo que ven los padres: recibe cualquier perfil (local o de la nube) */
function mgWeakOf(p,n){const m=mgStOf(p);return mgScope(p).filter(function(t){return mgState(m.t[t.id])===2;}).map(function(t){const r=m.t[t.id],v=r.r&&r.r.length?Math.round(r.r.reduce(function(a,b){return a+b;},0)/r.r.length*100):0,k=r.sk?Object.keys(r.sk).filter(function(x){return r.sk[x]>0&&x!==t.nm;}).sort(function(a,b){return r.sk[b]-r.sk[a];})[0]:"";return{t:t,v:v,k:k};}).sort(function(a,b){return a.v-b.v;}).slice(0,n||9);}
