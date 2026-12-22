"use strict";
/* ============ PREGUNTAS NUEVAS CON IA ============
   Para que el programa no se repita: con la clave de Gemini (o Groq) cada tema recibe preguntas nuevas, según lo que se falla
   y lo que le gusta al estudiante. Sin clave o sin internet todo sigue con el banco y los generadores.
   · Cuentas (matemáticas, física…): la app calcula la pregunta, las opciones y la respuesta; la IA SOLO cambia la situación.
   · Conceptos: la IA escribe la pregunta. En los dos casos una segunda consulta la resuelve a ciegas y se bota lo que no coincida.
   · Misión del día: la IA escribe una aventura corta alrededor de preguntas ya revisadas.
   Guarda en localStorage "af-ia" (por dispositivo, fuera de la nube): {d,n (consultas de hoy),t:{tema:[preguntas]},m:{perfil:misión}}.
   A la IA solo van grado, tema, gustos y preguntas falladas. Nunca nombre, edad ni cuenta. Prefijo mia. */
const MIA_MAX=30,MIA_HARD=60,MIA_BUSY={};let MIA_C=null,MIA_OFF=0;
function miaDB(){if(!MIA_C){try{MIA_C=JSON.parse(localStorage.getItem("af-ia")||"null");}catch(e){}if(!MIA_C||!MIA_C.t)MIA_C={t:{},m:{}};if(!MIA_C.m)MIA_C.m={};}if(MIA_C.d!==todayStr()){MIA_C.d=todayStr();MIA_C.n=0;MIA_C.m={};}return MIA_C;}
function miaSave(){try{localStorage.setItem("af-ia",JSON.stringify(MIA_C));}catch(e){}}
function miaOn(hard){return !!(typeof aiOn==="function"&&aiOn()&&navigator.onLine!==false&&Date.now()>MIA_OFF&&(miaDB().n||0)<(hard?MIA_HARD:MIA_MAX));}
function miaPool(id){const T=miaDB().t;return T[id]||(T[id]=[]);}
function miaAsk(prompt,ms){const D=miaDB();D.n=(D.n||0)+1;miaSave();return Promise.race([geminiJSON(prompt),new Promise(function(_,no){setTimeout(function(){no(new Error("tiempo"));},ms||40000);})]);}
function miaGrade(){const g=mgPG();return g===10?"10.º de bachillerato (15 años)":g+".º de primaria ("+(g===2?"7":"8")+" años)";}
function miaTaste(){const I=esSt().int||[],k=I.length?pick(I):"",x=ES_INT.find(function(z){return z[0]===k;});return x?x[2].toLowerCase():pick(["vida diaria","deporte","música","animales","viajes","cocina","videojuegos"]);}
function miaStr(s,n){return String(s==null?"":s).replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim().slice(0,n);}
const miaNorm=function(s){return miaStr(s,400).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();};
function miaNums(s){return (String(s).replace(/(\d)[\s.](?=\d{3}(\D|$))/g,"$1").match(/\d+(?:[.,]\d+)?/g)||[]).map(function(x){return x.replace(",",".");}).sort();}

/* ---------- revisión sin IA: forma, números y repetidas ---------- */
/* el enunciado nuevo debe traer exactamente los mismos números y no regalar la respuesta */
function miaStoryOk(o,s){const kid=mgKid();if(s.length<20||s.length>(kid?190:300)||!/\?/.test(s))return false;if(JSON.stringify(miaNums(o.q))!==JSON.stringify(miaNums(s)))return false;const u=(o.q.match(/°|m\/s²|m\/s|km\/h|[πθ√²³]|sen |cos |tan /g)||[]);return u.every(function(x){return s.indexOf(x.trim())>=0;});}
function miaConOk(x,kid){if(!x||!Array.isArray(x.o)||x.o.length!==4)return null;const q=miaStr(x.q,300),o=x.o.map(function(s){return miaStr(s,120);}),e=miaStr(x.e,220),k=miaStr(x.k,30);if(q.length<12||q.length>(kid?170:260)||!e||!k||o.some(function(s){return !s||/^(todas|ninguna)\b/i.test(s);})||new Set(o.map(miaNorm)).size!==4)return null;const m=Math.max(o[1].length,o[2].length,o[3].length);if(o[0].length>m*1.6&&o[0].length>m+14)return null;return{q:q,ops:o,e:e,k:k};}
/* resuelve a ciegas: recibe las opciones revueltas y solo pasa lo que coincide con la respuesta */
async function miaCheck(L){const O=L.map(function(q){return shuffled([0,1,2,3].slice(0,q.ops.length));});
 const r=await miaAsk("Resuelve con cuidado, paso a paso para ti, estas preguntas de opción única para estudiantes de "+miaGrade()+" en Colombia. Si una tiene datos incompletos, ninguna correcta, más de una correcta o contenido inapropiado para menores, pon -1.\n"+JSON.stringify(L.map(function(q,i){return{i:i,pregunta:q.q,opciones:O[i].map(function(k){return q.ops[k];})};}))+'\nResponde SOLO JSON: {"r":[{"i":0,"c":índice de la opción correcta empezando en 0}]}');
 const ok={};(r&&r.r||[]).forEach(function(x){const i=+x.i,c=+x.c;if(O[i]&&O[i][c]===0)ok[i]=1;});return L.filter(function(_,i){return ok[i];});}

/* ---------- llenar el tema ---------- */
async function miaFill(id){const t=mgById(id);if(!t||MIA_BUSY[id]||!miaOn()||miaPool(id).length>=5)return;MIA_BUSY[id]=1;const pid=current.profile;
 try{const G=MG_G[id]||[],L=G.length>=(t.bk.length?4:1)?await miaStories(t,G):await miaConcepts(t);if(!L.length)return;const good=await miaCheck(L);
  if(good.length){const P=miaPool(id),had={};P.forEach(function(q){had[miaNorm(q.q)]=1;});good.forEach(function(q){if(!had[miaNorm(q.q)])P.push(q);});if(P.length>16)P.length=16;miaTrim();miaSave();aiRemember("mg_"+id,good.map(function(q){return q.q.slice(0,110);}));}
  if(current.profile===pid)miaBadge(id);}
 catch(e){MIA_OFF=Date.now()+8*60000;/* sin cuota o sin red: descansa y sigue con lo local */}
 finally{delete MIA_BUSY[id];}}
function miaTrim(){const T=MIA_C.t,K=Object.keys(T);let n=0;K.forEach(function(k){n+=T[k].length;});while(n>260&&K.length){const k=K.shift();n-=T[k].length;delete T[k];}}
async function miaStories(t,G){const B=[],u={};for(let i=0;i<40&&B.length<8;i++){const g=B.length%G.length,q=G[i<24?g:mgR(0,G.length-1)]();if(q.fig||q.ctx||u[q.q])continue;u[q.q]=1;q._g=g;B.push(q);}if(!B.length)return[];
 const r=await miaAsk("Eres autor de problemas para estudiantes de "+miaGrade()+" en Colombia. Tema: "+t.nm+". Convierte cada ejercicio en una situación corta y distinta de las demás (temas: "+miaTaste()+", el barrio, el colegio, un viaje, un invento). Reglas: usa EXACTAMENTE los mismos números, escritos con cifras, y ninguno más; conserva símbolos y unidades; pregunta exactamente lo mismo; no des pistas ni la respuesta; termina en pregunta; máximo "+(mgKid()?"2 frases muy sencillas (25 palabras)":"3 frases (45 palabras)")+"; físicamente posible; sin marcas ni personas reales. Si un ejercicio no se presta, pon s vacío.\n"+JSON.stringify(B.map(function(q,i){return{i:i,ejercicio:q.q,respuesta:q.ops[0]};}))+'\nResponde SOLO JSON: {"r":[{"i":0,"s":"situación con la pregunta"}]}');
 const out=[];(r&&r.r||[]).forEach(function(x){const b=B[+x.i],s=miaStr(x.s,400);if(b&&!b._z&&miaStoryOk(b,s)){b._z=1;const q={q:s,ops:b.ops,e:b.e,k:b.k,_g:b._g};if(b.er)q.er=b.er;out.push(q);}});return out;}
const MIA_KIND=["un caso de la vida real donde hay que reconocer el concepto","¿qué pasaría si…?","alguien dice algo con un error: ¿cuál es el error?","comparar dos ideas","causa y consecuencia","un ejemplo nuevo que no esté en la teoría","aplicarlo a una decisión","interpretar una frase o una situación corta"];
async function miaConcepts(t){const kid=mgKid(),fl=(esSt().err||[]).filter(function(x){return x.tp===t.id;}).slice(-4).map(function(x){return miaStr(x.q,120);}),av=t.bk.map(function(q){return q.q;}).concat(aiSeenList("mg_"+t.id).slice(-20)),K=shuffled(MIA_KIND);
 const r=await miaAsk("Eres docente en Colombia y escribes preguntas para "+miaGrade()+". Tema: "+t.nm+" ("+MG_AR[t.a].nm+"). Lo que el estudiante ya vio: "+t.sc.map(function(s){return s[1];}).join(" ")+(t.ex?" Ejemplo: "+t.ex:"")+"\nEscribe 8 preguntas NUEVAS de opción única sobre ese tema, cada una de un tipo distinto: "+K.join("; ")+". Ambienta algunas en: "+miaTaste()+"."+(fl.length?" Está fallando en esto; al menos 4 deben reforzar esas ideas de otra manera: "+JSON.stringify(fl)+".":"")+" No repitas ni parafrasees: "+JSON.stringify(av)+".\nReglas: 4 opciones; la PRIMERA es la correcta y las otras son errores comunes creíbles, claramente falsos y de largo parecido; nada de «todas» o «ninguna de las anteriores»; datos verificables; en política, religión y conflicto, tono neutral; apto para menores; sin marcas ni personas particulares; "+(kid?"frases muy cortas y palabras de un niño de "+(mgPG()===2?"7":"8")+" años (pregunta de máximo 22 palabras, opciones de máximo 7)":"pregunta de máximo 45 palabras, opciones de máximo 14")+'. e = por qué es correcta (1 o 2 frases). k = la idea que evalúa, en 1 a 4 palabras.\nResponde SOLO JSON: {"r":[{"q":"","o":["correcta","","",""],"e":"","k":""}]}');
 const seen={};av.forEach(function(q){seen[miaNorm(q)]=1;});return (r&&r.r||[]).map(function(x){return miaConOk(x,kid);}).filter(function(q){if(!q||seen[miaNorm(q.q)])return false;seen[miaNorm(q.q)]=1;return true;}).slice(0,8);}

/* ---------- uso ---------- */
/* saca una pregunta nueva (no vuelve a salir). g = habilidad que se quiere repetir */
function miaTake(id,g){if(!aiOn())return null;const P=miaPool(id);if(!P.length)return null;let i=0;if(g!=null){i=P.findIndex(function(q){return q._g===g;});if(i<0)return null;}const q=P.splice(i,1)[0];miaSave();if(P.length<3)setTimeout(function(){miaFill(id);},300);return q;}
/* prepara el tema que sigue sin que el estudiante espere */
function miaWarm(){if(!miaOn()||!mgPG())return;const n=mgNext();if(n)miaFill(n.t.id);}
function miaBadge(id){const e=document.getElementById("miaB");if(!e||e.dataset.id!==id)return;const n=miaPool(id).length;e.textContent=n?"✨ "+n+(n===1?" pregunta nueva lista":" preguntas nuevas listas"):MIA_BUSY[id]?"✨ Preparando preguntas nuevas…":"";}
/* explicación con otro ejemplo, cuando se equivoca */
function miaWhyBtn(){return miaOn(1)?'<button class="'+agBtn("white")+'" id="miaW" style="text-align:center" onclick="miaWhy()">✨ Explícamelo de otra forma</button>':'';}
async function miaWhy(){const E=EQ,b=document.getElementById("miaW");if(!E||!b||b.disabled)return;const i=E.i,q=E.o.qs[i],x=E.A[E.A.length-1],kid=mgKid();b.disabled=true;b.textContent="Pensando otro ejemplo…";
 try{const r=await miaAsk("Eres docente en Colombia de "+miaGrade()+". Pregunta: "+q.q+" Correcta: "+q.ops[0]+". "+(x&&x.ns?"Dijo que no sabe: explícale desde cero":"Marcó: "+(x&&x.ch||""))+". Ya leyó: "+q.e+" Explícalo de OTRA forma, con una comparación o un ejemplo de "+miaTaste()+". "+(x&&x.ns?"":"Di con amabilidad qué pudo confundirlo. ")+(kid?"Máximo 2 frases muy sencillas.":"Máximo 3 frases cortas.")+' Texto simple, sin LaTeX ni markdown. Responde SOLO JSON: {"exp":""}',25000),t=miaStr(r&&r.exp,kid?260:420);if(!t)throw 0;
  const w=document.getElementById("miaW");if(EQ!==E||E.i!==i||!w)return;const d=document.createElement("div");d.className="agfix mgex";d.innerHTML="<b>De otra forma</b><span>"+esc(t)+"</span>";w.replaceWith(d);agSay([["es",t]]);}
 catch(e){const w=document.getElementById("miaW");if(w)w.textContent="Ahora no pude. Sigue con la próxima.";}}

/* ---------- misión del día: aventura corta con preguntas de lo que más necesita ---------- */
function miaMissionRow(){if(!mgDailyIds(1).length)return"";if(!miaOn(1)&&!miaDB().m[current.profile])return"";const m=miaDB().m[current.profile];return mgRow("miaMission()","🗺️",m?esc(m.t):"Misión de hoy",m&&m.ok?"✓ Superada. Hay otra lista si quieres":"Una aventura nueva con lo que más necesitas");}
async function miaMission(){const D=miaDB(),pid=current.profile;let m=D.m[pid];if(m&&!m.ok)return miaPlay(m);if(!mgDailyIds(1).length)return mgNoSeen();
 agTheme();if(typeof stopGames==="function")stopGames();render(topbar("screenGrado()")+'<div id="agBox"></div><div id="agCtl"></div>');agOpen("agBox",{ch:"magma",scene:"🗺️",title:"Misión de hoy"});agText("Estoy preparando una aventura nueva para ti…","es");document.getElementById("agCtl").innerHTML='<p class="agnote" role="status" style="text-align:center">Tarda unos segundos.</p>';
 mgBag();const n=mgKid()?4:5,Q=mgMix(mgDailyIds(n),n);try{
  const r=await miaAsk("Escribe una aventura corta y emocionante en español para "+miaGrade()+" en Colombia. Ambiente: "+miaTaste()+" con un giro de "+pick(["misterio","ciencia ficción","exploración","rescate","viaje en el tiempo","invento que falla","expedición a la selva","mensaje secreto"])+". El protagonista es el lector (háblale de tú). En cada parada aparece un reto que ya existe: NO lo cambies, no lo resuelvas ni des pistas; solo escribe qué pasa justo antes y por qué hay que resolverlo. Retos: "+JSON.stringify(Q.map(function(q,i){return{i:i,tema:mgById(q.tp).nm,reto:q.q};}))+" Cada parada continúa la anterior y tiene "+(mgKid()?"máximo 20 palabras muy sencillas":"máximo 35 palabras")+'. Sin violencia, sin marcas, sin personas reales. Título de máximo 5 palabras.\nResponde SOLO JSON: {"t":"título","p":["parada 1", … '+n+' en total],"f":"final de 1 frase"}');
  const P=(r&&r.p||[]).map(function(s){return miaStr(s,mgKid()?190:300);});if(P.length<n||P.some(function(s){return s.length<8;}))throw 0;m={t:miaStr(r.t,44)||"Misión de hoy",f:miaStr(r.f,200),q:Q.map(function(q,i){return Object.assign({},q,{ctx:P[i],beat:1});})};D.m[pid]=m;miaSave();
 }catch(e){if(current.profile===pid&&document.getElementById("agCtl")&&!EQ){toast("Hoy no pude armar la aventura. Vamos con el quiz",false,1800);mgDaily();}return;}
 if(current.profile===pid&&!EQ&&AGS&&AGS.ch==="magma"&&document.getElementById("agBox"))miaPlay(m);}
function miaPlay(m){mgBag();esQuiz(mgOpts({t:m.t,ic:"🗺️",qs:m.q.slice(),back:"screenGrado()",onEnd:function(E){const bad=mgAfterMix(E);m.ok=1;miaSave();const p=prof();p.coins+=5;save();E.msg=m.f||"¡Misión cumplida!";return mgBadHTML(bad);}}));}
