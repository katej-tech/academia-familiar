/* ============ HOME TEEN ============ */
function screenTeenHome(){setTheme("teen");
 const p=prof();const best=p.best||{};const G=typeof esG==="function"?esG():10;
 const rec=s=>best[s]?("récord "+best[s]+" pts"):"reto cronometrado";
 const tile=(onclick,ic,tt,ts,cls)=>'<button class="ttile'+(cls?" "+cls:"")+'" onclick="'+onclick+'"><span class="ti">'+ic+'</span><span class="tt">'+tt+'</span>'+(ts?'<span class="ts">'+ts+'</span>':'')+'</button>';
 const sec=t=>'<p class="tsection">'+t+'</p>';
 const ai=aiOn()?'<button class="tbtn acc" style="margin-bottom:8px" onclick="screenAIGen()">✨ Generar reto nuevo con IA</button>':'';
 render(topbar("screenStart()")
 +'<div class="thero"><div class="thero-row">'
  +'<div class="tav" onclick="openProfileMenu()">'+(typeof avatarHTML==="function"?avatarHTML(56):"🧑")+'<span class="tgear">⚙️</span></div>'
  +'<div style="flex:1"><h1 class="title" style="margin:0;font-size:1.5rem">Hey, '+esc(p.name)+' '+p.emoji+'</h1>'
  +'<p class="mut" style="margin:3px 0 0;font-size:.88rem">⭐ Nivel '+level(p.xp)+' &nbsp;·&nbsp; 🪙 '+p.coins+' &nbsp;·&nbsp; 🔥 '+p.streak+'</p></div>'
  +'<canvas id="heroT" aria-hidden="true" style="width:76px;height:76px;flex:0 0 auto"></canvas></div></div>'
 +(typeof sxHomeHTML==="function"?sxHomeHTML():"")+(typeof mgHomeHTML==="function"?mgHomeHTML():"")+(typeof esHomeHTML==="function"?esHomeHTML():"")+(typeof teenNextStepHTML==="function"&&!mgPG()?teenNextStepHTML():"")
 +missionsHTML()+ai
 +sec("🎭 Tus profes con carácter")
 +(typeof screenAgentTalk==="function"?'<div class="agduo"><button onclick="screenAgentTalk()">'+agPic(agSt().ch,86,.9)+'<b>Habla con '+AG_CHARS[agSt().ch].nm+'</b><small>inglés · conversación diaria</small></button><button onclick="screenAgentMath()">'+agPic("magma",86,.9)+'<b>Profe Magma</b><small>matemáticas paso a paso</small></button></div>':"")
 +sec("🇬🇧 Inglés")
 +'<div class="tgrid">'
  +(typeof screenEnglishApp==="function"?tile("screenEnglishApp()","🇬🇧","English App","libros · palabras · juegos · cursos","acc wide"):"")
  +tile("screenAcademyTeen()","🎓","English Academy","unidades · 👑")
  +tile("screenSx('en')","🏅","Mi nivel",sxLvl("en")==null?"por confirmar":"confirmado: "+sxN(sxLvl("en")))
  +tile("startFlash()","🎴","Flashcards","vocabulario")
  +tile("startQuiz('Grammar',B_GRAMMAR)","✍️","Grammar",rec("Grammar"))
 +'</div>'
 +sec("🧮 Matemáticas")
 +'<div class="tgrid">'
  +(G>8?tile("screenMathTeen()","📐","Matemáticas "+(G>9?"10.º":"9.º"),G>9?"trigonometría · geometría analítica · probabilidad · IA":"factorización · funciones · sistemas · IA","acc wide"):"")
  +tile("screenAgentMath()","🌋","Clases con Magma",G>8?"fracciones, física y más, paso a paso":"fracciones · enteros · porcentajes · física",G>8?"wide":"acc wide")
 +'</div>'
 +(G<9?"":sec("📚 Materias de "+(G>9?"10.º":"9.º"))
 +'<div class="tgrid">'
  +tile("startQuiz('Química "+(G>9?"10.º',B_QUIMICA10)":"9.º',B_QUIMICA)"),"⚗️","Química",rec(G>9?"Química 10.º":"Química 9.º"))
  +tile("startQuiz('Física "+(G>9?"10.º',B_FISICA10)":"9.º',B_FISICA)"),"🚀","Física",rec(G>9?"Física 10.º":"Física 9.º"))
  +(G>9?tile("startQuiz('Lenguaje 10.º',B_LENG10)","📖","Lenguaje",rec("Lenguaje 10.º")):"")
  +(G>9?tile("startQuiz('Filosofía 10.º',B_FILO10)","🏛️","Filosofía",rec("Filosofía 10.º")):"")
  +(G>9?tile("startQuiz('Ciencias políticas y económicas',B_SOC10)","⚖️","Política y economía",rec("Ciencias políticas y económicas"),"wide"):"")
 +'</div>')
 +(typeof screenSalas==="function"?sec("🌐 En línea")+'<div class="tgrid">'+tile("screenSalas()","🌐","Salas en línea","reta a tu familia","wide")+'</div>':"")
 +sec("✨ Extras")
 +'<div class="tgrid">'
  +tile("startQuiz('Lógica',B_LOGICA)","💻","Lógica & código",rec("Lógica"))
  +tile("startQuiz('Música',B_MUSICA)","🎼","Teoría musical",rec("Música"))
 +'</div>'
 +((typeof courses==="function"&&courses().length)?sec("🎓 Cursos")+'<div class="tgrid">'+tile("screenCourses()","🎓","Mis cursos","asignados por tu familia","wide")+'</div>':''));
 if(typeof stageMascot==="function")stageMascot("heroT","teen");if(typeof agPortraits==="function")agPortraits();}

/* ============ QUIZ TEEN: cronómetro + combos ============ */
let QZ={};
function startQuiz(subject,bank){setTheme("teen");
 const rng=dailyRng(subject);
 QZ={subject,bank,qs:shuffled(bank,rng).slice(0,8),i:0,ok:0,combo:0,maxCombo:0,score:0,t0:Date.now()};
 renderQ();}
function renderQ(){
 clearInterval(QZ.tick);
 const q=QZ.qs[QZ.i];
 if(!q)return quizEnd();
 QZ.order=shuffled(q.ops.map((o,i)=>({o,i})));
 QZ.timeLeft=100;
 const qtext=q.code?'<pre style="white-space:pre-wrap;background:#141127;border:1px solid #322B52;padding:14px;border-radius:14px;font-size:1rem;line-height:1.5">'+esc(q.q)+'</pre>':'<div class="bigq">'+esc(stripHTML(q.q))+'</div>';
 const textBlock=q.t?'<div class="card" style="line-height:1.7;font-size:1.05rem">'+esc(stripHTML(q.t))+'</div>':'';
 /* escenario en canvas si la pregunta es solo texto */
 QZ.stage=!q.code&&!q.t&&typeof Stage!=="undefined"&&Stage.ok(stripHTML(q.q),null,QZ.order.map(it=>it.o));
 if(QZ.stage){
  render(topbar("screenTeenHome()")+'<div id="stageBox"></div>');
  Stage.open("stageBox",{theme:"teen"});
  Stage.ask({title:QZ.subject,i:QZ.i,n:QZ.qs.length,right:QZ.score+" pts",q:stripHTML(q.q),ops:QZ.order.map(it=>String(it.o)),onPick:ansQ,timer:{ms:20000}});}
 else render(topbar("screenTeenHome()")
 +'<div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(QZ.subject)+' · '+(QZ.i+1)+'/'+QZ.qs.length+'</b><b style="color:var(--teen-cyan)">'+QZ.score+' pts</b></div>'
 +'<div class="timerbar"><div id="tb" style="width:100%"></div></div>'
 +textBlock+qtext
 +QZ.order.map((it,k)=>'<button class="tbtn opt" id="op'+k+'" onclick="ansQ('+k+')">'+esc(it.o)+'</button>').join(""));
 if(typeof nsQz==="function")nsQz();
 QZ.tick=setInterval(()=>{QZ.timeLeft-=1.25;
  const el=document.getElementById("tb");if(el)el.style.width=Math.max(0,QZ.timeLeft)+"%";
  if(QZ.timeLeft<=0){clearInterval(QZ.tick);timeUp();}},250);}
function timeUp(){
 const q=QZ.qs[QZ.i];QZ.combo=0;sNO();
 recordAnswer(QZ.subject,false,20);
 toast("⏱️ ¡Tiempo!",false,1200);
 quizExplain(q,null);}
/* si se equivoca: se detiene, muestra la correcta + explicación (la del banco o, con clave, la de la IA) y sigue al tocar */
function quizExplain(q,chosen,ns){
 clearInterval(QZ.tick);QZ.chosen=chosen;if(typeof nsOff==="function")nsOff();
 if(QZ.stage&&typeof Stage!=="undefined"&&Stage.active()){
  const cvi=QZ.order.findIndex(function(o){return o.i===q.a;}),vi=QZ.order.findIndex(function(o){return o.o===chosen;}),canAI=aiOn()&&typeof aiWhyText==="function";
  Stage.result({ok:false,correct:cvi,chosen:vi,msg:(ns?"Te lo explico. ":"")+"La correcta es: "+q.ops[q.a]+(ns?" (te la vuelvo a poner al final)":"")+(q.exp?String.fromCharCode(10)+"💡 "+q.exp:""),autoMs:0,onDone:function(){QZ.i++;renderQ();},
   why:canAI?function(){aiWhyText(QZ.subject,q.q,q.ops[q.a],chosen,false).then(function(x){Stage.say("💡 "+x);}).catch(function(){Stage.say("No pude explicarlo ahora. La correcta es: "+q.ops[q.a]);});}:null});
  return;}
 const btns=document.querySelectorAll(".opt");
 btns.forEach(function(b,i){b.disabled=true;if(QZ.order[i]&&QZ.order[i].i===q.a){b.style.borderColor="#16A34A";b.style.color="#86EFAC";}});
 const host=btns.length?btns[0].parentNode:null;if(!host){QZ.i++;return renderQ();}
 const d=document.createElement("div");d.id="qzExp";
 d.innerHTML='<div class="card" style="border-color:'+(ns?"var(--teen-cyan)":"#DC2626")+';line-height:1.6"><b>'+(ns?"Te lo explico. La correcta es:":"❌ La correcta es:")+'</b> '+esc(q.ops[q.a])+(q.exp?'<div style="margin-top:6px">💡 '+esc(q.exp)+'</div>':'')+'</div><div id="qzAI"></div>'
  +(aiOn()&&typeof aiExplain==="function"?'<button class="tbtn" style="text-align:center" onclick="quizAskAI()">🤖 Explícame por qué</button>':'')
  +'<button class="tbtn acc" style="text-align:center" onclick="QZ.i++;renderQ()">Continuar →</button>';
 host.appendChild(d);d.scrollIntoView({behavior:"smooth",block:"nearest"});}
function quizAskAI(){const q=QZ.qs[QZ.i];if(!q)return;aiExplain("qzAI",QZ.subject,(q.t?q.t+" — ":"")+q.q,q.ops[q.a],QZ.chosen);}
function ansQ(k){
 clearInterval(QZ.tick);if(typeof nsOff==="function")nsOff();
 const q=QZ.qs[QZ.i],ok=QZ.order[k].i===q.a;
 const secs=Math.round((100-QZ.timeLeft)/5);
 recordAnswer(QZ.subject,ok,secs);
 document.querySelectorAll(".opt").forEach(b=>b.disabled=true);
 if(ok){QZ.ok++;QZ.combo++;QZ.maxCombo=Math.max(QZ.maxCombo,QZ.combo);
  const mult=Math.min(QZ.combo,4);
  const pts=10*mult+Math.round(QZ.timeLeft/10);
  QZ.score+=pts;prof().coins+=mult-1;
  if(QZ.combo>=3)touchDay().combo3=true;
  save();sOK();
  if(QZ.combo>=2){const c=document.createElement("div");c.className="combo";c.textContent="⚡ COMBO x"+QZ.combo;document.body.appendChild(c);setTimeout(()=>c.remove(),900);}
  if(QZ.stage&&typeof Stage!=="undefined"&&Stage.active())Stage.result({ok:true,correct:k,chosen:k,msg:"✓ +"+pts+" pts"+(QZ.combo>=2?" · combo x"+QZ.combo:"")});
  else toast("✓ +"+pts+" pts"+(QZ.combo>=2?" · combo x"+QZ.combo:""),true,900);}
 else{QZ.combo=0;sNO();const b=document.getElementById("op"+k);if(b){b.style.borderColor="#DC2626";b.style.color="#FCA5A5";}quizExplain(q,QZ.order[k].o);return;}
 QZ.i++;setTimeout(renderQ,950);}
function quizEnd(){
 const pct=Math.round(QZ.ok/QZ.qs.length*100);
 const best=prof().best[QZ.subject]||0;
 const isRecord=QZ.score>best;
 if(isRecord){prof().best[QZ.subject]=QZ.score;save();}
 if(pct>=70){sWIN();confetti(26);}
 render(topbar("screenTeenHome()")
 +'<div class="card endcard"><div class="big">'+(pct>=80?"🏆":pct>=50?"🌟":"💪")+'</div>'
 +'<h2>'+QZ.score+' puntos'+(isRecord?" · ¡NUEVO RÉCORD! 🎉":"")+'</h2>'
 +'<p class="mut" style="margin-bottom:6px">'+QZ.ok+'/'+QZ.qs.length+' correctas ('+pct+'%) · mejor combo x'+QZ.maxCombo+'</p>'
 +(best&&!isRecord?'<p class="mut" style="margin-bottom:14px">Tu récord en '+esc(QZ.subject)+': '+best+' pts</p>':'<div style="height:10px"></div>')
 +(QZ.bank?'<button class="tbtn acc" onclick="startQuiz(QZ.subject,QZ.bank)">🔁 Superar mi puntaje</button>':'')
 +'<button class="tbtn" style="text-align:center" onclick="screenTeenHome()">Volver al menú</button></div>');}

/* ============ FLASHCARDS ============ */
let FC={};
function startFlash(){setTheme("teen");
 FC={deck:shuffled(FLASHCARDS).slice(0,10),i:0,known:0};renderFlash();}
function renderFlash(){
 if(FC.i>=FC.deck.length){
  sWIN();if(FC.known>=7)confetti(20);
  return render(topbar("screenTeenHome()")
  +'<div class="card endcard"><div class="big">🎴</div><h2>'+FC.known+' de '+FC.deck.length+' palabras dominadas</h2>'
  +'<p class="mut" style="margin-bottom:16px">Las que marcaste como difíciles volverán a salir otro día</p>'
  +'<button class="tbtn acc" onclick="startFlash()">Otra ronda 🔁</button>'
  +'<button class="tbtn" style="text-align:center" onclick="screenTeenHome()">Volver</button></div>');}
 const c=FC.deck[FC.i];
 render(topbar("screenTeenHome()")
 +'<p class="mut center" style="margin-bottom:10px">Carta '+(FC.i+1)+' de '+FC.deck.length+' · toca para voltear</p>'
 +'<div class="flash" id="fc" onclick="document.getElementById(\'fc\').classList.toggle(\'flip\')"><div class="in">'
 +'<div class="f">'+esc(c[0])+'<span class="hint">🇬🇧 inglés — toca para ver el significado</span></div>'
 +'<div class="b">'+esc(c[1])+'<span class="hint">🇪🇸 español</span></div></div></div>'
 +'<div style="display:flex;gap:12px">'
 +'<button class="tbtn" style="flex:1;text-align:center;border-color:#DC2626;color:#FCA5A5" onclick="flashAns(false)">😅 No la sabía</button>'
 +'<button class="tbtn" style="flex:1;text-align:center;border-color:#16A34A;color:#86EFAC" onclick="flashAns(true)">😎 ¡La sabía!</button></div>');}
function flashAns(knew){
 recordAnswer("Vocabulario",knew,8);
 if(knew){FC.known++;sOK();}else sNO();
 FC.i++;renderFlash();}

/* ============ LECTURAS TAP-TRANSLATE ============ */
function allReadings(){return B_LECTURAS.concat(profAiBank().filter(x=>x.type==="reading"));}
function screenReadList(){setTheme("teen");
 render(topbar("screenTeenHome()")
 +'<h2 style="margin-bottom:4px">📖 Lecturas en inglés</h2>'
 +'<p class="mut" style="margin-bottom:14px">Toca cualquier palabra punteada para ver su traducción al instante</p>'
 +allReadings().map((r,i)=>'<button class="tbtn" onclick="openReading('+i+')">'+esc(r.title)+' <span class="mut">· nivel '+esc(r.level||"A2")+'</span></button>').join(""));}
function openReading(i){
 const r=allReadings()[i];
 const html=stripHTML(r.text).split(/(\s+)/).map(tok=>{
  const clean=tok.toLowerCase().replace(/[^a-z']/g,"");
  if(r.words&&r.words[clean])return '<span class="word" onclick="showWord(this,\''+clean+'\','+i+')">'+esc(tok)+'</span>';
  return esc(tok);}).join("");
 render(topbar("screenReadList()")
 +'<h2 style="margin-bottom:10px">'+esc(r.title)+'</h2>'
 +'<div class="card" style="line-height:2.1;font-size:1.12rem">'+html+'</div>'
 +'<div id="wordbox"></div>'
 +'<button class="tbtn acc" onclick="readingQuiz('+i+')">Responder las preguntas →</button>');}
function showWord(el,w,i){
 el.classList.add("tapped");beep([880],.07);
 const r=allReadings()[i];
 document.getElementById("wordbox").innerHTML='<div class="card" style="border-color:var(--teen-cyan)"><b style="color:var(--teen-cyan);font-size:1.2rem">'+esc(w)+'</b> &nbsp;=&nbsp; <span style="font-size:1.1rem">'+esc(r.words[w])+'</span></div>';}
function readingQuiz(i){
 const r=allReadings()[i];touchDay().readDone=true;save();
 QZ={subject:"Inglés-Lectura",qs:r.qs,i:0,ok:0,combo:0,maxCombo:0,score:0};renderQ();}
function startComprension(){setTheme("teen");
 const item=pick(B_COMPRENSION.concat(profAiBank().filter(x=>x.type==="comp")),dailyRng("comp"));
 QZ={subject:"Comprensión",qs:item.qs.map(q=>({t:item.t,q:q.q,ops:q.ops,a:q.a})),i:0,ok:0,combo:0,maxCombo:0,score:0};renderQ();}

/* ============ OÍDO MUSICAL ============ */
const NOTES={"Do":261.6,"Re":293.7,"Mi":329.6,"Fa":349.2,"Sol":392,"La":440,"Si":493.9};
let ER={};
function startEar(){setTheme("teen");ER={i:0,ok:0,total:6};nextEar();}
function nextEar(){
 if(ER.i>=ER.total){sWIN();if(ER.ok>=4)confetti(18);
  return render(topbar("screenTeenHome()")
  +'<div class="card endcard"><div class="big">🎧</div><h2>'+ER.ok+'/'+ER.total+' notas identificadas</h2>'
  +'<button class="tbtn acc" onclick="startEar()">Otra ronda 🔁</button>'
  +'<button class="tbtn" style="text-align:center" onclick="screenTeenHome()">Volver</button></div>');}
 const names=Object.keys(NOTES);ER.note=pick(names);
 ER.opts=shuffled([ER.note,...shuffled(names.filter(n=>n!==ER.note)).slice(0,2)]);
 render(topbar("screenTeenHome()")
 +'<h2 style="margin-bottom:4px">🎹 ¿Qué nota suena?</h2>'
 +'<p class="mut" style="margin-bottom:14px">Ronda '+(ER.i+1)+' de '+ER.total+' · compárala con el Do</p>'
 +'<div style="display:flex;gap:12px"><button class="tbtn cyan" style="flex:1;text-align:center" onclick="tone(NOTES.Do,.8)">🔉 Do de referencia</button>'
 +'<button class="tbtn acc" style="flex:1" onclick="tone(NOTES[ER.note],1)">🔊 Nota misteriosa</button></div>'
 +ER.opts.map((n,k)=>'<button class="tbtn opt" style="text-align:center;font-size:1.25rem" onclick="ansEar('+k+')">'+n+'</button>').join(""));}
function ansEar(k){
 const ok=ER.opts[k]===ER.note;recordAnswer("Oído",ok,10);
 if(ok){ER.ok++;sOK();toast("¡Exacto! Era "+ER.note,true,1100);}
 else{sNO();toast("Era "+ER.note+" — escúchala de nuevo 👂",false,1500);tone(NOTES[ER.note],1);}
 ER.i++;setTimeout(nextEar,1400);}

/* ============ IA GEMINI ============ */
/* ¿hay alguna IA disponible? (Gemini o Groq) */
function aiOn(){return !!(S.geminiKey||S.groqKey);}
/* Groq (API compatible con OpenAI): respaldo cuando Gemini no está o se quedó sin cuota gratuita */
async function groqJSON(promptText){
 const models=["openai/gpt-oss-120b","openai/gpt-oss-20b"]; /* los llama-3.x se retiraron el 16-ago-2026 */let last="";
 for(const m of models){
  let res;
  try{res=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+S.groqKey},
   body:JSON.stringify({model:m,temperature:0.8,reasoning_effort:"low",response_format:{type:"json_object"},messages:[{role:"system",content:"Responde ÚNICAMENTE con un objeto JSON válido, sin markdown ni texto adicional."},{role:"user",content:promptText}]})});}
  catch(e){last="sin internet o bloqueado";continue;}
  if(!res.ok){try{const j=await res.json();last=(j.error&&j.error.message)||("HTTP "+res.status);}catch(e){last="HTTP "+res.status;}continue;}
  const data=await res.json();
  let txt=(data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content)||"";
  txt=txt.replace(/```json|```/g,"").trim();const a=txt.indexOf("{"),b=txt.lastIndexOf("}");
  return JSON.parse(txt.slice(a,b+1));}
 throw new Error("Error de Groq: "+String(last).slice(0,130)+" — revisa la clave en el panel de padres.");}
/* punto único de IA: primero Gemini; si falla (cuota, red, clave) o no hay, Groq */
async function geminiJSON(promptText){
 let err=null;
 if(S.geminiKey){try{return await geminiOnlyJSON(promptText);}catch(e){err=e;}}
 if(S.groqKey){try{return await groqJSON(promptText);}catch(e){if(!err)err=e;}}
 throw err||new Error("Falta la clave de IA (Panel de padres).");}
async function geminiOnlyJSON(promptText){
 const models=["gemini-3.5-flash-lite","gemini-flash-latest","gemini-2.5-flash"] /* 2.0 se apagó el 1-jun-2026; 2.5-flash se retiró el 1-dic-2026 y Google lo redirige a 3.5-flash-lite */;
 let res=null,lastDetail="",lastStatus=0;
 const call=async m=>fetch("https://generativelanguage.googleapis.com/v1beta/models/"+m+":generateContent?key="+encodeURIComponent(S.geminiKey),
   {method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({contents:[{parts:[{text:promptText}]}],generationConfig:{temperature:0.9}})});
 for(const m of models){
  try{res=await call(m);}catch(e){lastDetail="sin internet o bloqueado";continue;}
  if(res.ok)break;
  lastStatus=res.status;try{const j=await res.json();lastDetail=(j.error&&j.error.message)||lastDetail;}catch(e){}
  if(res.status===429||res.status===503){ // saturado: espera y reintenta el mismo modelo una vez
   await new Promise(r=>setTimeout(r,1600));
   try{res=await call(m);}catch(e){continue;}
   if(res.ok)break;
   lastStatus=res.status;try{const j=await res.json();lastDetail=(j.error&&j.error.message)||lastDetail;}catch(e){}
   continue; // prueba el siguiente modelo
  }
  if(res.status===404)continue; // modelo no existe: siguiente
  break; // 400/403: la clave está mal o restringida, no sirve reintentar
 }
 if(!res||!res.ok)
  throw new Error("Error de la API ("+(lastStatus||"red")+")"+(lastDetail?": "+String(lastDetail).slice(0,130):"")+" — prueba la clave en el panel de padres.");
 const data=await res.json();
 let txt=(data.candidates&&data.candidates[0].content.parts.map(p=>p.text||"").join(""))||"";
 txt=txt.replace(/```json|```/g,"").trim();
 const a=txt.indexOf("{"),b=txt.lastIndexOf("}");
 return JSON.parse(txt.slice(a,b+1));}
function screenAIGen(){setTheme("teen");
 render(topbar("screenTeenHome()")
 +'<h2 style="margin-bottom:4px">✨ Reto generado por IA</h2><p class="mut" style="margin-bottom:14px">Gemini crea contenido nuevo solo para ti:</p>'
 +'<button class="tbtn" onclick="aiGen(\'reading\')">📖 Nueva lectura en inglés (música / series)</button>'
 +'<button class="tbtn" onclick="aiGen(\'comp\')">🧠 Nueva lectura de curiosidades científicas</button>'
 +'<button class="tbtn" onclick="aiGen(\'quiz_quimica\')">⚗️ Quiz nuevo de química</button>'
 +'<button class="tbtn" onclick="aiGen(\'quiz_fisica\')">🚀 Quiz nuevo de física</button>'
 +'<div id="fb"></div>');}
async function aiGen(kind){
 document.getElementById("fb").innerHTML='<div class="card center"><span class="spin">⏳</span> Generando con IA…</div>';
 const P={
  reading:'Crea una lectura corta en inglés nivel A2-B1 para una estudiante de 15 años de grado 10.º fan de la música. Responde SOLO JSON válido sin markdown: {"type":"reading","title":"Título","level":"A2","text":"70-100 palabras en inglés","words":{"palabra":"traducción español (mínimo 8 palabras que aparezcan en el texto, en minúscula)"},"qs":[{"q":"pregunta en inglés","ops":["correcta","mala","mala"],"a":0},{"q":"otra","ops":["correcta","mala","mala"],"a":0}]}',
  comp:'Crea un texto breve en español (80-110 palabras) sobre una curiosidad científica real, nivel 10° grado. SOLO JSON: {"type":"comp","t":"texto","qs":[{"q":"pregunta","ops":["correcta","mala","mala"],"a":0},{"q":"pregunta2","ops":["correcta","mala","mala"],"a":0}]}',
  quiz_quimica:'Crea 6 preguntas de química de 10° (mol y masa molar, configuración electrónica, enlaces, nomenclatura inorgánica, estequiometría). SOLO JSON: {"type":"quiz","subject":"Química IA","qs":[{"q":"...","ops":["correcta","mala","mala"],"a":0}]} con 6 en qs.',
  quiz_fisica:'Crea 6 preguntas de física de 10° (MRU, MRUA, caída libre, vectores, leyes de Newton, trabajo y energía). SOLO JSON: {"type":"quiz","subject":"Física IA","qs":[{"q":"...","ops":["correcta","mala","mala"],"a":0}]} con 6 en qs.'};
 try{
  const obj=await geminiJSON(P[kind]);
  // sanitizar: la IA a veces devuelve etiquetas HTML que salían como texto visible
  if(obj.title)obj.title=stripHTML(obj.title);
  if(obj.text)obj.text=stripHTML(obj.text);
  if(obj.t)obj.t=stripHTML(obj.t);
  if(obj.qs)obj.qs=obj.qs.map(q=>({q:stripHTML(q.q),ops:(q.ops||[]).map(o=>stripHTML(o)),a:q.a||0}));
  if(obj.words){const w={};Object.keys(obj.words).forEach(k=>{w[stripHTML(k).toLowerCase()]=stripHTML(obj.words[k]);});obj.words=w;}
  if(obj.type==="reading"||obj.type==="comp"){profAiBank().push(obj);save();
   toast("✨ ¡Nuevo contenido agregado!",true,1300);
   setTimeout(obj.type==="reading"?screenReadList:startComprension,1200);}
  else if(obj.type==="quiz"){QZ={subject:obj.subject,qs:obj.qs,i:0,ok:0,combo:0,maxCombo:0,score:0};renderQ();}
 }catch(e){document.getElementById("fb").innerHTML='<div class="card" style="border-color:#DC2626">'+esc(e.message||"No se pudo generar, intenta de nuevo.")+'</div>';}}
