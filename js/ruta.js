"use strict";
/* ============ PREVIA DE CONOCIMIENTOS Y PLAN DE ENTRENAMIENTO ============
   1) Previa: dos preguntas por cada base, en partes cortas. «No me lo han enseñado» no cuenta como error: ese tema se enseña.
   2) Procesos que fallan: cada opción errada dice qué se hizo mal (q.er); se suman en m.er y bajan cuando el proceso sale bien.
   3) Plan: semanas de 3 temas (4 en primaria: tres de matemáticas de procesos distintos y uno de otra materia); primero las bases flojas y nunca un tema antes de lo que necesita (MG_PRE).
   4) No se pregunta lo que no se ha enseñado: quiz, misiones y exámenes usan solo temas vistos (mgSeen).
   En p.mg: pv:{parte:día}, er:{mensaje:{n,t}}, wk:{d:lunes,ids}, mig. En cada tema: cl:día de la clase, nv:1 no visto, dm:día en que lo dominó.
   Las funciones …Of(p) reciben cualquier perfil: también las usa el panel de padres. Prefijo mg. */
const MG_PK=[["B","➕","Números, sumas y restas",["a1","a2","a3"]],["M","✖️","Multiplicar, repartir y fracciones",["a4","a13","a14","a16"]],["P","📍","Plano, conjuntos y datos",["a17","a15","a18","a5"]],["F","🕐","Medidas y figuras",["a19","a20"]]];
function mgPvParts(g){return g===10?MG_PARTS:g?MG_PK:[];}
function mgBases(g){return g===10||g===3?[].concat.apply([],mgPvParts(g).map(function(x){return x[3];})):[];}
/* temas por semana y versión del reparto: al cambiarla se arma de nuevo la semana guardada */
const MG_WKV=2;function mgWkN(p){return mgPGof(p)<=3?4:3;}
function mgSeen(r){return !!(r&&(r.cl||r.st>0));}
/* temas del grado + las bases de las que ya sabemos algo */
function mgScope(p){const g=mgPGof(p),m=mgStOf(p).t;return mgBases(g).filter(function(id){const r=m[id];return r&&(r.st||r.nv||r.cl);}).map(mgById).concat(mgTopics(g||-1));}
function mgPvNeed(p){p=p||prof();const v=(p.mg||{}).pv||{};return mgPvParts(mgPGof(p)).find(function(x){return !v[x[0]];})||null;}
function mgPvAny(p){const v=(p.mg||{}).pv||{};return Object.keys(v).some(function(k){return v[k];});}

/* ---------- procesos que fallan ---------- */
function mgErAdd(q,ok,ch){if(!q.er)return;const m=mgSt(),E=m.er||(m.er={});if(ok)Object.keys(q.er).forEach(function(k){const x=E[q.er[k]];if(x&&x.n>0)x.n--;});else if(q.er[ch]){const k=q.er[ch],x=E[k]||(E[k]={n:0,t:q.tp});x.n=Math.min(9,x.n+1);x.t=q.tp;}}
function mgErHTML(q,ch){return q.er&&q.er[ch]?'<div class="agfix mger"><b>Qué pasó</b><span>'+esc(q.er[ch])+'.</span></div>':'';}
function mgErOf(p,n){const E=(p.mg||{}).er||{};return Object.keys(E).filter(function(k){return E[k]&&E[k].n>0&&mgById(E[k].t);}).map(function(k){return{m:k,n:E[k].n,t:mgById(E[k].t)};}).sort(function(a,b){return b.n-a.n;}).slice(0,n||6);}
/* los mensajes le hablan al estudiante; para los padres pasan a tercera persona */
function mgEr3(s){return s.replace(/\b(sumas|restas|multiplicas|divides|cambias|confundes|operas|haces|repites|sacas|olvidas|das|tratas|juntas|pones|pasas|inviertes|tomas|mides|pegas|usas|copias|volteas|dejas|reconoces|relacionas|llevas|aplicas|conviertes|simplificas|completas|prestas|debes|cuentas|escoges|crees)(?=[\s,.:;]|$)/gi,function(w){return w.slice(0,-1);}).replace(/\bte (?=pid|qued)/g,"le ");}

/* ---------- orden del plan ---------- */
function mgOrder(p){const m=mgStOf(p).t,S=mgScope(p),In={},E={},g=mgPGof(p);S.forEach(function(t){In[t.id]=1;});const st=function(id){return mgState(m[id]);},rk=function(t){const s=st(t.id);return(s===2?0:s===1?100:200)+(t.g!==g?0:t.per*10)-MG_W[t.a];};
 const L=S.filter(function(t){return st(t.id)!==3;}).map(function(t,i){return[t,rk(t),i];}).sort(function(a,b){return a[1]-b[1]||a[2]-b[2];}).map(function(x){return x[0];}),mt=function(t){return MG_AR[t.a].m==="MA";},kid=g<=3,seq=[],Q=[L.filter(mt),L.filter(function(t){return !mt(t);})],out=[];
 const ready=function(t){return(MG_PRE[t.id]||[]).every(function(q){return E[q]||!In[q]||st(q)===3;});};
 /* primaria: de lo que ya puede ver, el proceso que hace más tiempo no sale (así no es pura suma) */
 const at=function(k){if(!kid||k)return Q[k].findIndex(ready);let b=-1,bv=1e9;Q[0].forEach(function(t,i){if(!ready(t))return;const v=seq.lastIndexOf(MG_STR[t.id]);if(v<bv){bv=v;b=i;}});return b;};
 while(Q[0].length+Q[1].length){const f=(kid?out.length%4===3:out.length%3===2)?1:0;let done=false;[f,1-f].forEach(function(k){if(done)return;const i=at(k);if(i>=0){const t=Q[k].splice(i,1)[0];if(!k)seq.push(MG_STR[t.id]);E[t.id]=1;out.push(t);done=true;}});if(!done){const t=(Q[0].length?Q[0]:Q[1]).shift();E[t.id]=1;out.push(t);}}
 return out;}
/* lo primero que hace falta para poder con este tema */
function mgFirst(id,p){const m=mgStOf(p||prof()).t,S={};mgScope(p||prof()).forEach(function(t){S[t.id]=1;});for(let i=0;i<9;i++){const q=(MG_PRE[id]||[]).find(function(x){return S[x]&&mgState(m[x])!==3;});if(!q)break;id=q;}return id;}
function mgMonday(){const d=(new Date().getDay()+6)%7;return mgDay(-d);}
function mgWeekOf(p){const w=(p.mg||{}).wk;return w&&w.d===mgMonday()&&w.v===MG_WKV&&w.ids&&w.ids.length?w.ids.filter(mgById):mgOrder(p).slice(0,mgWkN(p)).map(function(t){return t.id;});}
function mgWeek(){const p=prof(),m=mgSt(),d=mgMonday();if(!m.wk||m.wk.d!==d||m.wk.v!==MG_WKV||!m.wk.ids||!m.wk.ids.length){m.wk={d:d,v:MG_WKV,x:"",ids:mgWeekOf(p)};save();}
 /* semana completa: se suman los tres que siguen */
 if(m.wk.ids.length&&m.wk.ids.every(function(id){return mgState(m.t[id])===3;})){const N=mgOrder(p).slice(0,mgWkN(p)).map(function(t){return t.id;});if(N.length){m.wk.ids=m.wk.ids.concat(N);m.wk.x=d;save();}}return mgWeekOf(p);}
function mgPlanOf(p){const wk=mgWeekOf(p),R=mgOrder(p).filter(function(t){return wk.indexOf(t.id)<0;}),nx=[],k=mgWkN(p);for(let i=0;i<R.length;i+=k)nx.push(R.slice(i,i+k));const m=mgStOf(p).t,mo=mgMonday();return{wk:wk.map(mgById),nx:nx,won:MG_T.filter(function(t){const r=m[t.id];return r&&r.st===3&&r.dm&&r.dm>=mo&&wk.indexOf(t.id)<0;})};}
function mgReplan(){const e=prof().est,m=mgSt();m.wk={d:"",ids:[]};if(e&&e.plan)e.plan.g=0;}

/* temas que respondió sin que nadie se los enseñara (antes de esta versión): vuelven a «por aprender» una sola vez */
function mgMigrate(p){const m=p.mg;m.mig=1;const un={};Object.keys(m.t).forEach(function(id){const r=m.t[id];if((r.st===1||r.st===2)&&!r.best&&!r.cl&&!mgSeenShort(r)){r.st=0;r.lv=0;r.r=[];un[id]=1;Object.keys(r.sk||{}).forEach(function(k){r.sk[k]=0;});}});if(p.est&&p.est.err)p.est.err=p.est.err.filter(function(x){return !(x.tp&&un[x.tp]);});if(p.est&&p.est.plan)p.est.plan.g=0;}
/* con bastantes aciertos ya no es casualidad: se respeta */
function mgSeenShort(r){return r.n>=6&&r.ok/r.n>=.6;}

/* ================= PREVIA ================= */
function screenPrevia(){agTheme();if(typeof stopGames==="function")stopGames();const p=prof(),g=mgPG(),v=mgSt().pv||{},P=mgPvParts(g),any=mgPvAny(p);
 render(topbar("screenGrado()")+'<div class="mghero"><span class="pvic" aria-hidden="true">🧭</span><div><h1>Previa de conocimientos</h1><p>No es un examen y no pone nota. Sirve para saber qué enseñarte primero.</p></div></div>'
 +P.map(function(x){return mgRow("mgPv('"+x[0]+"')",x[1],x[2],v[x[0]]?"✓ Hecha "+mgFecha(v[x[0]])+". Puedes repetirla":x[3].length*2+" preguntas","" +(!v[x[0]]&&mgPvNeed(p)===x?"main":""));}).join("")
 +(any?mgMapHTML(p)+mgErCard(p)+mgBtn("screenPlan()","📅 Ver mi plan de entrenamiento",!mgPvNeed(p)):'<p class="agnote">Si algo no te lo han enseñado, tócalo así: «No me lo han enseñado». No cuenta como error.</p>'));}
function mgPv(k){const x=mgPvParts(mgPG()).find(function(z){return z[0]===k;});if(!x)return;mgBag();const Q=[];x[3].forEach(function(id){const t=mgById(id),G=MG_G[id],I=shuffled(G.map(function(_,i){return i;}));for(let j=0;j<2;j++){const i=I[j%I.length];let q,n=0;do{q=mgWrap(t,G[i]());n++;}while(n<9&&Q.some(function(z){return z.q===q.q;}));q._g=i;Q.push(q);}});
 esQuiz(mgOpts({t:x[2],ic:x[1],qs:Q,nv:1,back:"screenPrevia()",hd:"¡Listo! Ya sé por dónde empezar",onEnd:function(E){const bad=mgPvEnd(E,k),nx=mgPvNeed();E.msg=bad.length?"Esto es lo que vamos a entrenar.":"Estas bases están firmes.";
  return mgBadHTML(bad)+(nx?mgBtn("mgPv('"+nx[0]+"')","Seguir con: "+nx[2]+" →",1)+mgBtn("screenPlan()","📅 Ver mi plan"):mgBtn("screenPlan()","📅 Ver mi plan de entrenamiento",1));}}));}
function mgPvEnd(E,k){const G={},bad=[],m=mgSt();E.A.forEach(function(x){const g=G[x.q.tp]||(G[x.q.tp]={n:0,ok:0,nv:0});g.n++;if(x.ok)g.ok++;if(x.nv)g.nv=1;});
 Object.keys(G).forEach(function(id){const g=G[id],r=mgR0(id);if(g.ok===g.n){r.nv=0;if(r.st!==3||mgDue(r))mgMaster(id);}else{bad.push(id);r.lv=0;if(g.nv&&!g.ok){r.nv=1;r.st=0;}else{r.nv=0;r.st=2;}}});
 if(!m.pv)m.pv={};m.pv[k]=todayStr();mgReplan();save();if(typeof kzHit==="function")kzHit("quiz");return bad;}
function mgMapHTML(p,par){const m=mgStOf(p).t,v=(p.mg||{}).pv||{},ids=[];mgPvParts(mgPGof(p)).forEach(function(x){if(v[x[0]])ids.push.apply(ids,x[3]);});if(!ids.length)return"";
 return '<h3 class="esh">'+(par?"Bases":"Mi mapa de bases")+'</h3><div class="card">'+ids.map(function(id){const t=mgById(id),r=m[id],l='<span>'+t.ic+' '+esc(t.nm)+'</span>'+mgChip(r);return par?'<div class="partop2">'+l+'</div>':'<button class="pvrow" onclick="mgTopic(\''+id+'\')">'+l+'</button>';}).join("")+'</div>';}
function mgErCard(p,par){const L=mgErOf(p,par?8:5);if(!L.length)return"";return '<div class="card pver"><h3>'+(par?"🔍 Procesos que fallan":"🔍 Lo que vamos a corregir")+'</h3>'+L.map(function(x){return '<div class="pvx"><b>'+esc(par?mgEr3(x.m):x.m)+'</b><small>'+esc(x.t.nm)+(x.n>1?" · "+x.n+" veces":"")+'</small></div>';}).join("")+'</div>';}

/* ================= PLAN DE ENTRENAMIENTO ================= */
function screenPlan(){agTheme();if(typeof stopGames==="function")stopGames();const p=prof(),need=mgPvNeed(p);mgWeek();const P=mgPlanOf(p),w=mgSt().wk,more=w.x===w.d&&w.ids.length>mgWkN(p),m=mgSt().t,ok=P.wk.filter(function(t){return mgState(m[t.id])===3;}).length,left=P.nx.reduce(function(a,w){return a+w.length;},0);
 const row=function(t){const r=m[t.id],s=mgState(r);return mgRow("mgTopic('"+t.id+"')",s===3?"✅":t.ic,esc(t.nm),s===3?"Dominado":r&&r.cl?"Practica hasta dominarlo":s?"Repasa la clase y practica":"Empieza por la clase","",mgChip(r));};
 render(topbar("screenGrado()")+'<div class="mghero"><canvas id="mgRing" aria-hidden="true"></canvas><div><h1>Mi plan de entrenamiento</h1><p>'+(P.wk.length?ok+' de '+P.wk.length+' temas de esta semana':'Todo dominado')+'</p></div></div>'
 +(need?mgRow("screenPrevia()","🧭",mgPvAny(p)?"Termina la previa":"Primero, la previa","Así el plan arranca donde lo necesitas","main"):"")
 +(P.wk.length?'<h3 class="esh">Esta semana</h3>'+P.wk.map(row).join("")+(more||ok===P.wk.length?'<div class="agfix"><b>🏆 ¡Cumpliste la semana!</b><span>'+(more?'Agregué temas por si quieres adelantar.':'Ya no queda nada pendiente.')+'</span></div>':''):'')
 +(P.won.length?'<p class="agnote">También dominaste esta semana: <b>'+P.won.map(function(t){return esc(t.nm);}).join("</b>, <b>")+'</b>.</p>':'')
 +mgErCard(p)
 +P.nx.slice(0,3).map(function(w,i){return '<h3 class="esh">'+(i?"En "+(i+1)+" semanas":"La próxima semana")+'</h3><div class="card">'+w.map(function(t){return '<button class="pvrow" onclick="mgTopic(\''+t.id+'\')"><span>'+t.ic+' '+esc(t.nm)+'</span>'+mgChip(m[t.id])+'</button>';}).join("")+'</div>';}).join("")
 +(left>3*mgWkN(p)?'<p class="agnote">Y después, '+(left-3*mgWkN(p))+' temas más. El plan cambia solo según lo que vayas dominando.</p>':'')+mgBtn("screenPrevia()","🧭 Ver mi previa"));mgRing("mgRing",{ok:ok,t:P.wk.length||1});}

/* ---------- lo no enseñado no se pregunta ---------- */
function mgSeenIt(L,back){L.forEach(function(id){const r=mgR0(id);r.cl=r.cl||todayStr();r.nv=0;if(!r.st)r.st=1;});save();if(back)mgTopic(back);}
function mgNoSeen(){agTheme();const n=mgNext(),pv=mgPvNeed();render(topbar("screenGrado()")+'<div class="card endcard">'+agPic("magma",112,0)+'<h2>Primero te lo enseño</h2><p style="margin-bottom:12px">El quiz solo pregunta temas que ya viste. Haz una clase y mañana tendrás tu quiz.</p>'+(pv?mgBtn("screenPrevia()","🧭 Hacer la previa",1):"")+(n?mgBtn("clStart('"+n.t.id+"')","👩‍🏫 Clase: "+esc(n.t.nm),!pv):"")+'</div>');agPortraits();}
let MGX=[];
function mgExamGate(a,per,V,N){agTheme();if(typeof stopGames==="function")stopGames();MGX=N.map(function(t){return t.id;});const arg="'"+(a||"")+"',"+(per||0)+",1",f=mgFirst(N[0].id);
 render(topbar(a?"mgArea('"+a+"')":"screenGrado()")+'<h2 style="margin-bottom:10px">📝 Antes del examen</h2><div class="card"><p>'+(V.length?'Ya viste <b>'+V.length+'</b> de estos temas. ':'')+(N.length===1?'Este no te lo he enseñado:':'Estos <b>'+N.length+'</b> no te los he enseñado:')+'</p>'+N.slice(0,8).map(function(t){return '<button class="pvrow" onclick="mgTopic(\''+t.id+'\')"><span>'+t.ic+' '+esc(t.nm)+'</span><span>›</span></button>';}).join("")+(N.length>8?'<p class="agnote" style="margin:8px 0 0">y '+(N.length-8)+' más</p>':'')+'</div>'
 +(V.length?mgBtn("mgExam("+arg+")","Hacer el examen solo con lo que ya vi",1):"")+mgBtn("clStart('"+f+"')","👩‍🏫 Aprender: "+esc(mgById(f).nm),!V.length)+mgBtn("mgSeenIt(MGX);mgExam("+arg+")","Ya los vi todos en el colegio: inclúyelos"));}

/* ---------- para el panel de padres ---------- */
function mgParPlan(p){if(!mgPGof(p))return"";const any=mgPvAny(p),nd=mgPvNeed(p),P=mgPlanOf(p),m=mgStOf(p).t;
 return '<div class="card"><h3>📅 Plan de entrenamiento</h3>'+(nd?'<p class="mut" style="margin:6px 0">'+(any?'Le falta una parte de la previa: <b>'+nd[2]+'</b>.':'Todavía no ha hecho la previa de conocimientos. Pídele que entre a <b>Mi grado → Previa</b>: son partes de menos de diez preguntas y muestran qué bases le faltan.')+'</p>':'')
 +'<p style="margin:10px 0 2px"><b>Esta semana</b></p>'+P.wk.map(function(t){return '<div class="partop2"><span>'+t.ic+' '+esc(t.nm)+'</span>'+mgChip(m[t.id])+'</div>';}).join("")
 +(P.won.length?'<p class="mut" style="margin-top:8px">También dominó: '+P.won.map(function(t){return esc(t.nm);}).join(", ")+'.</p>':'')
 +(P.nx.length?'<p class="mut" style="margin-top:10px">Después: '+P.nx[0].map(function(t){return esc(t.nm);}).join(", ")+'.</p>':'')+'</div>'
 +mgErCard(p,1)+(any?mgMapHTML(p,1).replace(/<h3 class="esh">Bases<\/h3><div class="card">/,'<div class="card"><h3>🧭 Resultado de la previa</h3>'):'');}
