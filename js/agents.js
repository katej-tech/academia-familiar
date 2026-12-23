"use strict";
/* ============ AGENTES: personajes con carácter (inglés y matemáticas) ============
   Pedido: «un agente de conversaciones diarias… a la gente le parece divertido un agente que se moleste o se frustre
   cuando pronuncian mal o hacen el ejercicio mal».
   · 4 personajes originales dibujados en CANVAS. Su enojo se VE: Globo se infla, Nimbo se pone gris y truena,
     Zuri pierde las gafas y se eriza, el Profe Magma echa humo y hace erupción. Al acertar vuelven a la calma.
   · Regla de crianza: el drama es contra «sus orejas», «la tiza» o «el universo», NUNCA contra el niño; y después del
     berrinche el personaje respira, pide perdón y ayuda más despacio. El niño elige el carácter (Paciente, Dramático o,
     solo en el perfil adolescente, Gruñón).
   · Voz del dispositivo (instantánea); no usa Gemini: sus condiciones no permiten apps para menores de 18.
   Estado: prof().ag. Escenario: AGS (un solo lienzo). Prefijo ag / AG. */

const AG_CHARS={
 globo:{nm:"Globo",kind:"pez globo",ic:"🐡",bio:"Se infla cuando algo suena raro",pitch:1.35,rate:1,col:"#2DD4BF"},
 nimbo:{nm:"Nimbo",kind:"nube",ic:"☁️",bio:"Truena si se frustra, sale el sol si aciertas",pitch:1.15,rate:.98,col:"#93C5FD"},
 zuri:{nm:"Zuri",kind:"gata con estilo",ic:"😼",bio:"Exigente, elegante y con cero paciencia",pitch:1.05,rate:1.03,col:"#A78BFA"},
 magma:{nm:"Profe Magma",kind:"volcán",ic:"🌋",bio:"Ama los números. Hace erupción con facilidad",pitch:.8,rate:.98,col:"#FB923C"}};
const AG_TEMPER=[["😇","Paciente","nunca se enoja"],["🎭","Dramático","hace un show y se le pasa"],["😤","Gruñón","sarcástico, sin filtro"]];

/* ok = acierto · m[0..2] = 1.er, 2.º y 3.er error · back = se le pasa el berrinche · sp = le hablaron en español */
const AG_LINES={
 soft:{ok:["¡Muy bien!","¡Eso es!","¡Qué bien te salió!","¡Perfecto, sigue así!"],
  m:[["Casi. Vamos otra vez, sin afán.","Por ahí va. Intenta de nuevo."],["No pasa nada, este es difícil. Mira la pista.","Tranquilo, lo hacemos por partes."],["Respiremos juntos. Te muestro cómo es."]],
  back:["Aquí estoy para ayudarte."],sp:["Te entendí. Ahora dilo en inglés."]},
 globo:{ok:["¡Fiuuu! Me desinflé de la alegría.","¡Glub, glub, perfecto!","¡Aletas arriba, qué bien!","Eso sonó a mar tranquilo."],
  m:[["¿Glub? Creo que me entró agua en la oreja.","Uy… se me infló un cachete."],["¡Me estoy inflando! ¡Me estoy inflando!","¡Ay, mis púas! ¡Otra así y floto!"],["¡Exploto! ¡Que alguien me pinche! ¡Aaaah!","¡Soy una pelota! ¡Una pelota con ojos!"]],
  g:[["Glub. Eso no lo entiende ni un pulpo.","¿Eso era inglés o burbujas?"],["Llevo dos púas afuera. Dos.","Ya parezco balón de playa, gracias."],["¡Perfecto! Me inflé. Ahora no quepo en la pecera.","¡Se acabó! Me voy a vivir con las medusas."]],
  back:["Fiuuuu… ya me desinflé. Perdón por el show. Vamos despacito, juntos.","Ya respiré por las branquias. Ahora sí, te ayudo."],sp:["¡Glub! Eso fue español. ¡Yo solo nado en inglés!"]},
 nimbo:{ok:["¡Salió el sol!","¡Mira, un arcoíris!","¡Cielo despejado!","Estoy flotando de felicidad."],
  m:[["Mmm… se está nublando.","Sentí una gotita."],["¡Pronóstico: tormenta en mi corazón!","¡Se me escapó un trueno, perdón!"],["¡Bua! ¡Estoy lloviendo! ¡Traigan paraguas!","¡Rayos y centellas! ¡Literalmente!"]],
  g:[["Se nubló. Y no fue por mí.","Con eso me quitaste medio sol."],["Trueno número dos. Yo que tú buscaba paraguas.","Hoy no iba a llover. Hoy NO iba a llover."],["¡Diluvio! ¡Suban los animales al barco!","Listo, granizo. ¿Contentos?"]],
  back:["Ya escampó. Perdón por mojarte. Te lo explico suave.","Uf, qué aguacero. Ven, lo hacemos por partes."],sp:["¡Esa nube habla español! La mía solo entiende inglés."]},
 zuri:{ok:["Divino. Lo sabía.","Miau. Nivel alfombra roja.","Aprobado por mí, que no es poca cosa.","Eso tuvo estilo."],
  m:[["Mis bigotes acaban de temblar.","Eh… ¿lo repetimos con más glamur?"],["¡Se me cayeron las gafas del susto!","¡Mi pelo! ¡Se me erizó todo el pelo!"],["¡Me desmayo! ¡Una silla! ¡Un atún!","¡Esto es un drama digno de novela!"]],
  g:[["Mis orejas tienen demanda lista.","Voy a fingir que eso no pasó."],["Tenía nueve vidas. Me quedan siete.","Respiro. Cuento ratones. Uno, dos…"],["Se acabó. Llamen a mi representante.","Me retiro del espectáculo. Diez segundos, pero me retiro."]],
  back:["Listo, ya me peiné. Fue mucho drama, lo admito. Mira, así es más fácil.","Ya volví, soy profesional. Lo hacemos lento y con estilo."],sp:["Cariño, en español no. Estamos en una entrevista internacional."]},
 magma:{ok:["¡Eso! ¡Qué belleza de cuenta!","¡Lava de la alegría!","¡Correcto! Esto va al tablero de honor.","¡Las matemáticas y yo te aplaudimos!"],
  m:[["Mmm… sentí un temblorcito.","Me está saliendo un humito…"],["¡Está subiendo la lava! ¡Está subiendo!","¡La tiza! ¡Se me partió la tiza!"],["¡ERUPCIÓN! ¡Todos al suelo!","¡Buuum! ¡Se me voló la tapa!"]],
  g:[["Un temblor. Leve. Por ahora.","Pitágoras acaba de voltear la cara."],["Humo. Mucho humo. Esto no es neblina.","Tengo cuatro mil años y esto me saca canas."],["¡BUUUM! Ahí quedó el techo.","Erupción número mil. Esa va dedicada."]],
  back:["Ya, ya… me enfrié. Perdón por el humo. Volvamos a este paso, sin afán.","Uf, qué calor. Los errores enseñan: mira qué pasó aquí."],sp:["Aquí hablamos en números."]}};

/* ---------- idioma que se practica ----------
   En todo el motor el código "en" significa «el idioma que se estudia». Con AG_LG="de" (solo perfil adulto) la voz, el
   micrófono, el diccionario y los bancos pasan a ese idioma y el progreso va aparte (prof().agDe, agPt, agIt).
   Cada idioma es un paquete AG_PK.xx (agent-de2.js, agent-pt.js, agent-it.js). agDe() = «no es inglés». */
let AG_LG="en";const AG_PK={};function agP(){return AG_PK[AG_LG];}
function agSetLang(l){AG_LG=AG_PK[l]?l:"en";}
function agDe(){return AG_LG!=="en"&&profType()==="adulto";}
function agLN(){return agDe()?agP().nm:"inglés";}
function agSubj(){return agDe()?agP().Nm:"Inglés";}
/* ---------- estado del perfil ---------- */
function agTeen(){return profType()!=="kid";}
function agSt(){const p=prof(),de=agDe();if(!p.ag)p.ag={};const kk=de?"ag"+AG_LG.charAt(0).toUpperCase()+AG_LG.slice(1):"ag";if(!p[kk])p[kk]={temper:1};const a=p[kk];
 if(!a.ch||!AG_CHARS[a.ch]||a.ch==="magma")a.ch=de&&agP().ch||(agTeen()?"zuri":"globo");
 if(a.temper==null)a.temper=agTeen()?2:1;if(!agTeen()&&a.temper>1)a.temper=1;
 if(!a.talk)a.talk={};if(!a.fix)a.fix=[];if(!a.pron)a.pron={};if(!a.m)a.m={};if(!a.st)a.st={};if(!a.phr)a.phr=[];return a;}
function agLine(ch,kind,n){const s=agLine0(ch,kind,n);return agDe()?s.replace(/inglés/g,agLN()):s;}
function agLine0(ch,kind,n){const L=AG_LINES[ch]||AG_LINES.soft,tp=agSt().temper;
 if(tp===0)return kind==="m"?pick(AG_LINES.soft.m[Math.min(2,n)]):pick(AG_LINES.soft[kind]);
 if(kind==="m")return pick((tp===2&&L.g?L.g:L.m)[Math.min(2,n)]);
 let s=pick(L[kind]);if(ch==="zuri"&&kind==="sp"&&!agTeen())s="Miau. En español no, ¡en inglés!";return s;}
function agStreak(){if(profType()==="adulto")touchDay().langDone=true;const a=agSt(),t=todayStr();if(a.day===t)return;
 const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
 a.streak=a.day===ys?(a.streak||0)+1:1;a.day=t;save();}
function agBtn(kidCls,teenCls){return agTeen()?"tbtn"+(teenCls?" "+teenCls:""):"kbtn"+(kidCls?" "+kidCls:"");}
function agTheme(){setTheme(agTeen()?"teen":"kid");}
function agHome(){return profType()==="adulto"?"screenAdultHome()":agTeen()?"screenTeenHome()":"screenKidMap()";}
function agQ(s){return jsStr(s).replace(/"/g,"&quot;");}

/* ---------- voz: cola de frases [idioma, texto] ---------- */
let AGV={run:0};
function agHush(){AGV.run++;if(AGV.gem){AGV.gem=false;SPEAK_SEQ++;}clearTimeout(AGV.tm);try{window.speechSynthesis.cancel();}catch(e){}if(typeof stopGemAudio==="function")stopGemAudio();if(AGS)AGS.talk=false;}
function agSay(list,done,opt){
 agHush();const run=AGV.run;opt=opt||{};AGV.sv=false;list=(list||[]).filter(function(x){return x&&x[1];});LAST_SPEAK_T=Date.now();
 const ch=AG_CHARS[(AGS&&AGS.ch)||"globo"]||AG_CHARS.globo;let i=0;
 const next=function(){if(run!==AGV.run)return;
  if(i>=list.length){if(AGS)AGS.talk=false;if(done)done();return;}
  const it=list[i++],txt=it[0]==="es"?speechText(agMathSpeech(it[1])):String(it[1]).replace(/[\u{1F000}-\u{1FFFF}☀-➿️‍]/gu," ").trim();
  if(!txt)return next();
  let ended=false;const fin=function(){if(ended||run!==AGV.run)return;ended=true;clearTimeout(AGV.tm);setTimeout(next,120);};
  if(AGS){AGS.talk=true;AGS.sayLang=it[0];}
  if(muted()&&!opt.force||!("speechSynthesis"in window)){AGV.tm=setTimeout(fin,opt.read?600+txt.length*opt.read:Math.min(1200,300+txt.length*12));return;}
  const u=new SpeechSynthesisUtterance(txt),de=it[0]==="en"&&agDe(),v=de?pickVoiceFor(AG_LG):it[0]==="en"?pickEnVoice():pickLatinVoice();
  u.lang=v?v.lang:(de?agP().bcp:it[0]==="en"?"en-US":"es-419");if(v)u.voice=v;
  const ang=AGS?AGS.angT:0;
  u.pitch=Math.max(.5,Math.min(1.9,it[0]==="en"&&opt.model?1:ch.pitch+(it[0]==="es"?ang*.35:0)));
  u.rate=(it[2]||(it[0]==="en"?(agTeen()?.9:.8):ch.rate+ang*.12));
  if(it[3]&&typeof sxVoz==="function"){const q=sxVoz(it[3].m);if(q.v){u.voice=q.v;u.lang=q.v.lang;}u.pitch=q.p;}
  if(opt.rate)u.rate=opt.rate;if(opt.pitch)u.pitch=opt.pitch;if(opt.onword)u.onboundary=function(e){if(run===AGV.run&&e&&e.charIndex!=null)opt.onword(e.charIndex/Math.max(1,txt.length));};
  u.onend=fin;u.onerror=fin;
  AGV.tm=setTimeout(fin,1800+txt.length*150/Math.min(1,u.rate)); /* algunos teléfonos no avisan el final */
  AGV.u=u;const dev=function(){
   if(it[0]==="en"&&!v&&VOICES.length){if(opt.force){AGV.sv=true;return fin();}/* examen: sin voz real no se lee con voz española */
    const lt=!de&&typeof snSe==="function"&&pickLatinVoice(),se=lt&&snSe(txt,prof()&&prof().name);if(se){u.text=se;u.voice=lt;u.lang=lt.lang;}}/* «name» → «néim» */
   try{window.speechSynthesis.speak(u);}catch(e){fin();}};
  /* idioma sin voz instalada: usa la voz de Gemini del curso de idiomas, si hay clave */
  if(it[0]==="en"&&!v&&S.geminiKey){AGV.gem=true;clearTimeout(AGV.tm);AGV.tm=setTimeout(fin,15000+txt.length*150);geminiTTS("Say in clear, natural "+(de?agP().eng:"American English")+", at a calm pace: "+txt,fin,++SPEAK_SEQ).then(function(ok){if(!ok&&run===AGV.run)dev();});}else dev();};
 setTimeout(next,40);}
/* fórmulas de física y química en palabras: unidades, exponentes, cargas, subíndices y flechas */
function agSciSpeech(s){const D=function(m){return m.split("").map(function(c){const i="⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c);return i>=0?i:"₀₁₂₃₄₅₆₇₈₉".indexOf(c);}).join("");};
 if(!/[+\d₀-₉]/.test(s))s=s.replace(/\s*→\s*/g,", ");/* cadenas de palabras: pausa; en química sigue siendo «da» */
 return s.replace(/([=+×÷−]\s*)\?/g,"$1cuánto ").replace(/\b1 mol\b/g,"un mol").replace(/(\d) ?%/g,"$1 por ciento").replace(/\bAa\b/g,"A grande, a pequeña").replace(/\bAA\b/g,"dos A grandes").replace(/\baa\b/g,"dos a pequeñas").replace(/\bm\/s²/g,"metros por segundo al cuadrado").replace(/\bkm\/h\b/g,"kilómetros por hora").replace(/\bm\/s\b/g,"metros por segundo").replace(/\bg\/mol\b/g,"gramos por mol")
 .replace(/(\d) ?(N|J|W|kg|km|cm|m|g|s)(?![\wáéíóúñ₀-₉⁰¹²³⁴-⁹])/g,function(_,n,u){return n+" "+{N:"newtons",J:"julios",W:"vatios",kg:"kilos",km:"kilómetros",cm:"centímetros",m:"metros",g:"gramos",s:"segundos"}[u];})
 .replace(/([⁰¹²³⁴-⁹]*)([⁺⁻])/g,function(_,n,q){return " "+(n?D(n)+" ":"")+(q==="⁺"?"más ":"menos ");}).replace(/[⁰¹²³⁴-⁹]+/g,function(m){return m==="²"?" al cuadrado ":m==="³"?" al cubo ":" a la "+D(m)+" ";}).replace(/[₀-₉]+/g,function(m){return " "+D(m)+" ";}).replace(/→/g," da ").replace(/\( ?(\d+), (\d+) ?\)/g,"$1 coma $2");}
/* «5!» es factorial, salvo que cierre una exclamación: «¡Llevas 5!» */
function agNumSpeech(s){s=s.replace(/(\d|(?:^|[^\wáéíóúñ])x|\))\((?=[^()]*[\dx])/g,"$1 por (");return s.replace(/(\d|\b[nr]|\))!/g,function(m,k,i){const b=s.slice(0,i);return b.lastIndexOf("¡")>b.lastIndexOf("!")?m:k+" factorial ";}).replace(/\bP\(([^()]+)\)/g,"probabilidad de $1").replace(/½/g," un medio ").replace(/−(?=\s*[a-zA-Z(√])/g," menos ").replace(/\b\d{1,3}(?:\.\d{3})+\b(?![.,]?\d)/g,function(m){return m.replace(/\./g,"");});}
function agMathSpeech(s){return agSciSpeech(agNumSpeech(String(s))).replace(/<\/?[a-z][^>]*>/gi," ").replace(/≤/g," menor o igual que ").replace(/≥/g," mayor o igual que ").replace(/</g," menor que ").replace(/>/g," mayor que ")
 .replace(/²/g," al cuadrado ").replace(/√/g," raíz de ").replace(/°/g," grados ").replace(/≈/g," es más o menos ").replace(/−/g,"-").replace(/(^|[\s(=])-\s?(?=\d)/g,"$1 menos ").replace(/(\d|x)\s*\/\s*(?=\d)/g,"$1 sobre ").replace(/(\d)\.(\d)/g,"$1 punto $2").replace(/·/g," por ");}

/* ---------- micrófono ---------- */
let AGM={rec:null,on:false};
function agMicStop(){if(AGM.rec){const r=AGM.rec;AGM.rec=null;try{r.onresult=r.onerror=r.onend=null;r.abort();}catch(e){}}AGM.on=false;if(AGS)AGS.listen=false;}
function agListen(lang,cb,fail){
 if(!micAvailable()){if(fail)fail("no");return;}
 if(AGM.on){agMicStop();if(fail)fail("stop");return;}
 agHush();const SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=new SR();
 rec.lang=lang==="en-US"&&agDe()?agP().bcp:lang;rec.maxAlternatives=5;rec.interimResults=false;rec.continuous=false;AGM.rec=rec;AGM.on=true;if(AGS)AGS.listen=true;
 let got=false;const end=function(why){if(AGM.rec!==rec)return;AGM.rec=null;AGM.on=false;if(AGS)AGS.listen=false;if(!got&&fail)fail(why||"empty");};
 rec.onresult=function(e){got=true;const a=[];for(let i=0;i<e.results[0].length;i++)a.push(e.results[0][i].transcript);end();cb(a);};
 rec.onerror=function(e){end(e&&/not-allowed|service/.test(e.error)?"denied":"empty");};rec.onend=function(){end("empty");};
 try{rec.start();}catch(e){end("empty");}}
function agMicMsg(why){return why==="denied"?"El micrófono está bloqueado. Dale permiso en el candado 🔒 del navegador, o responde escribiendo.":"No alcancé a oírte. Acércate y habla fuerte 🎤";}

/* ================= ESCENARIO EN CANVAS ================= */
let AGS=null;
const AG_FONT='"Fredoka","Nunito","Segoe UI",system-ui,sans-serif';
function agRR(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function agMix(a,b,k){const p=function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16);});},x=p(a),y=p(b);k=Math.max(0,Math.min(1,k));return "rgb("+x.map(function(v,i){return Math.round(v+(y[i]-v)*k);}).join(",")+")";}

function agOpen(elId,o){
 agClose();const el=document.getElementById(elId);if(!el)return null;
 const cv=document.createElement("canvas");cv.setAttribute("role","img");cv.style.cssText="display:block;width:100%;border-radius:26px;touch-action:manipulation;cursor:default";
 const live=document.createElement("div");live.setAttribute("aria-live","polite");live.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
 el.innerHTML="";el.appendChild(cv);el.appendChild(live);
 const s=AGS={el:el,cv:cv,live:live,c:cv.getContext("2d"),ch:o.ch,teen:agTeen(),t:0,ang:0,angT:0,mood:"calm",moodT:0,talk:false,listen:false,text:"",tr:"",lang:"es",tokens:[],words:[],fx:[],shake:0,board:o.board?{lines:[],vis:null}:null,scene:o.scene||"",title:o.title||"",prog:o.prog||0,onWord:null,H:300,W:340};
 for(let i=0;i<26;i++)s.fx.push({bg:1,x:Math.random(),y:Math.random(),v:.3+Math.random(),r:1+Math.random()*2.2});
 cv.addEventListener("click",function(e){const b=cv.getBoundingClientRect(),k=s.W/b.width;agTap((e.clientX-b.left)*k,(e.clientY-b.top)*k);});
 s.onR=function(){agSize();};window.addEventListener("resize",s.onR);agSize();
 let last=performance.now();const loop=function(n){if(AGS!==s)return;const dt=Math.min(.05,(n-last)/1000);last=n;agStep(dt);s.raf=requestAnimationFrame(loop);};s.raf=requestAnimationFrame(loop);
 return s;}
function agClose(){if(!AGS)return;cancelAnimationFrame(AGS.raf);window.removeEventListener("resize",AGS.onR);AGS=null;}
function agCleanup(){agMicStop();agHush();agClose();if(typeof AGK!=="undefined"&&AGK){document.removeEventListener("keydown",AGK);AGK=null;}}
/* mood: calm | happy | think · level 0..3 = cuánto se ha enojado */
function agMood(m,level){const s=AGS;if(!s)return;s.mood=m;s.moodT=0;if(level!=null)s.angT=[0,.32,.66,1][Math.max(0,Math.min(3,level))]*(agSt().temper===0?.12:1);
 if(m==="happy"){for(let i=0;i<22;i++)s.fx.push({x:s.mx,y:s.my-s.m*.4,vx:(Math.random()-.5)*330,vy:-120-Math.random()*240,l:1.1,c:pick(["#FDE047","#34D399","#60A5FA","#F472B6","#A78BFA"]),k:"p",r:3+Math.random()*4});}
 if(level>=3&&agSt().temper>0)s.shake=.7;else if(level===2)s.shake=Math.max(s.shake,.25);}
function agText(text,lang,tr){const s=AGS;if(!s)return;s.text=String(text||"");s.lang=lang||"es";s.tr=tr||"";s.sel=-1;s.hl=null;s.siMap=null;s.mk=null;s.tIn=0;s.live.textContent=s.text+(s.tr?" — "+s.tr:"");s.cv.setAttribute("aria-label",AG_CHARS[s.ch].nm+": "+s.text);agSize();}
function agTap(x,y){const s=AGS;if(!s)return;
 if(s.onWord)for(let i=0;i<s.words.length;i++){const w=s.words[i];if(x>=w.x-3&&x<=w.x+w.w+3&&y>=w.y-3&&y<=w.y+w.h+3){s.sel=i;s.onWord(w.t,w.si,i);return;}}
 if(Math.hypot(x-s.mx,y-s.my)<s.m*1.2){s.poke=.5;const n=Math.random();if(s.angT<.1&&n<.5)agFloat(pick(["💛","🎵","✨","👋"]));else agFloat(pick(["❗","💢","😮‍💨","👀"]));}}
function agFloat(e){if(AGS)AGS.fx.push({k:"e",e:e,x:AGS.mx+AGS.m*.5,y:AGS.my-AGS.m*.9,vx:14,vy:-46,l:1.5});}

function agLayout(s){
 const c=s.c,W=s.W,pad=14,m=s.m=Math.max(54,Math.min(82,W*.16));let y=s.title?40:14;
 if(s.board){const bw=W-pad*2,lh=30;const n=s.board.lines.length;let vh=s.board.vis?s.board.visH||120:0;const h=Math.max(120,26+vh+n*lh+(n?10:0)+10);s.bd={x:pad,y:y,w:bw,h:h,vh:vh,lh:lh};y+=h+20;}
 const bx=pad+m*2+14,bw=W-bx-pad,len=s.text.length,fs=len>150?16.5:len>80?18:len>36?20:23;s.fs=fs;
 c.font="600 "+fs+"px "+AG_FONT;const sp=c.measureText(" ").width,lh=fs*1.42;let x=0,ly=0,si=0;s.words=[];
 s.text.split(/\s+/).filter(Boolean).forEach(function(t){const w=c.measureText(t).width;if(x&&x+w>bw-30){x=0;ly+=lh;}s.words.push({t:t,x:bx+16+x,y:y+13+ly,w:w,h:lh*.92,si:si});x+=w+sp;if(/[.!?]["”»]?$/.test(t))si++;});if(s.siMap)s.words.forEach(function(w){const q=s.siMap[w.si];w.si=q==null?s.siMap[s.siMap.length-1]:q;});
 let bh=ly+lh+24;s.trL=[];
 if(s.tr){c.font="600 "+(fs*.74)+"px "+AG_FONT;let line="";s.tr.split(/\s+/).forEach(function(w){const q=line?line+" "+w:w;if(c.measureText(q).width>bw-30&&line){s.trL.push(line);line=w;}else line=q;});if(line)s.trL.push(line);bh+=s.trL.length*fs*1.02+10;}
 bh=Math.max(bh,66);s.bub={x:bx,y:y,w:bw,h:bh};
 const need=m*2.75;s.mx=pad+m*1.02;const blk=Math.max(bh,need);s.my=y+blk-m*1.12;s.H=y+blk+18;}
function agSize(){const s=AGS;if(!s)return;s.W=Math.max(280,s.el.clientWidth||340);agLayout(s);const d=Math.min(2,window.devicePixelRatio||1),w=Math.round(s.W*d),h=Math.round(s.H*d);
 if(s.cv.width!==w||s.cv.height!==h){s.cv.width=w;s.cv.height=h;s.cv.style.height=s.H+"px";}s.c.setTransform(d,0,0,d,0,0);agDraw(s,0);}
function agStep(dt){const s=AGS;if(!s)return;s.t+=dt;s.moodT+=dt;s.tIn=(s.tIn||0)+dt;s.ang+=(s.angT-s.ang)*Math.min(1,dt*(s.angT>s.ang?5:2.4));if(s.shake>0)s.shake=Math.max(0,s.shake-dt);if(s.poke>0)s.poke-=dt;
 if(s.mood==="happy"&&s.moodT>1.7)s.mood="calm";agDraw(s,dt);}

function agBg(s){const c=s.c,W=s.W,H=s.H,t=s.t;let g;
 if(s.teen){g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,agMix("#1B1433","#4C0519",s.ang*.8));g.addColorStop(1,agMix("#1E1145","#7F1D1D",s.ang*.7));}
 else{g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,agMix("#8BD0FF","#FDA4AF",s.ang*.8));g.addColorStop(1,agMix("#EFFBF5","#FFEDD5",s.ang));}
 c.fillStyle=g;c.fillRect(0,0,W,H);
 s.fx.forEach(function(p){if(!p.bg)return;c.fillStyle=s.teen?"rgba(255,255,255,"+(.2+.45*Math.abs(Math.sin(t*p.v+p.x*9)))+")":"rgba(255,255,255,.65)";c.beginPath();c.arc(((p.x+t*.006*p.v)%1)*W,p.y*H,s.teen?p.r*.7:p.r*2.2,0,7);c.fill();});
 if(s.scene){c.globalAlpha=s.teen?.16:.22;c.font=Math.round(s.H*.42)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.textAlign="right";c.textBaseline="bottom";c.fillStyle="#000";c.fillText(s.scene,W-8,H-2+Math.sin(t)*3);c.globalAlpha=1;}
 c.fillStyle=s.teen?"rgba(255,255,255,.06)":"rgba(74,222,128,.45)";c.beginPath();c.ellipse(s.mx,s.my+s.m*1.16,s.m*1.7,s.m*.3,0,0,7);c.fill();}

function agDraw(s,dt){
 const c=s.c,W=s.W,t=s.t;c.save();if(s.shake>0)c.translate(Math.sin(t*70)*7*s.shake,Math.cos(t*61)*5*s.shake);
 agBg(s);c.textBaseline="alphabetic";
 if(s.title){c.textAlign="left";c.font="700 14px "+AG_FONT;c.fillStyle=s.teen?"#E9E5FF":"#1E2A4A";c.fillText(s.title,16,21);
  c.fillStyle=s.teen?"rgba(255,255,255,.14)":"rgba(255,255,255,.75)";agRR(c,16,27,W-32,6,3);c.fill();s.pv=(s.pv||0)+((s.prog||0)-(s.pv||0))*Math.min(1,dt*5||0);if(s.pv>.01){c.fillStyle=s.teen?"#22D3EE":"#22C55E";agRR(c,16,27,(W-32)*s.pv,6,3);c.fill();}
  if(agSt().temper>0){const n=Math.round(s.ang*3);c.textAlign="right";c.font='13px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.fillStyle="#000";c.fillText(["😌","😬","😤","🤯"][n],W-16,21);}}
 if(s.board)agBoard(s);
 /* globo de diálogo */
 const b=s.bub,k=Math.min(1,.55+(s.tIn||0)*4);if(s.text){c.save();c.translate(b.x,b.y+b.h*.6);c.scale(k,k);c.translate(-b.x,-(b.y+b.h*.6));
  c.shadowColor="rgba(15,23,42,.28)";c.shadowBlur=16;c.shadowOffsetY=6;c.fillStyle=s.teen?"#2A2347":"#FFFFFF";agRR(c,b.x,b.y,b.w,b.h,20);c.fill();
  const ty=Math.max(b.y+22,Math.min(b.y+b.h-20,s.my-s.m*.25));c.beginPath();c.moveTo(b.x+3,ty-10);c.lineTo(b.x-13,ty+3);c.lineTo(b.x+3,ty+12);c.fill();c.shadowColor="transparent";
  c.strokeStyle=agMix(s.teen?"#7C6BC4":"#BFDBFE","#EF4444",s.ang);c.lineWidth=2;agRR(c,b.x,b.y,b.w,b.h,20);c.stroke();
  c.textAlign="left";c.textBaseline="middle";c.font="600 "+s.fs+"px "+AG_FONT;
  s.words.forEach(function(w,i){const on=i===s.sel||(s.hl!=null&&w.si===s.hl);if(on){c.fillStyle=s.teen?"rgba(34,211,238,.32)":"#FEF08A";agRR(c,w.x-3,w.y,w.w+6,w.h,6);c.fill();}
   const mk=s.mk&&s.mk[i];if(mk){c.fillStyle=mk;agRR(c,w.x-3,w.y+1,w.w+6,w.h-2,7);c.fill();}
   c.fillStyle=mk?"#0F172A":s.teen?"#F4F1FF":"#1E2A4A";c.fillText(w.t,w.x,w.y+w.h/2+1);
   if(s.onWord&&(s.lang==="en"||s.lnk)&&!mk){c.fillStyle=s.teen?"rgba(34,211,238,.55)":"rgba(59,130,246,.45)";for(let x=w.x;x<w.x+w.w-1;x+=5)c.fillRect(x,w.y+w.h-2,2.6,1.6);}});
  if(s.trL.length){c.font="600 "+(s.fs*.74)+"px "+AG_FONT;c.fillStyle=s.teen?"#B9AEE0":"#64748B";const y0=b.y+b.h-10-s.trL.length*s.fs*1.02;s.trL.forEach(function(l,i){c.fillText(l,b.x+16,y0+(i+.5)*s.fs*1.02);});}
  c.restore();}
 /* personaje */
 c.save();c.translate(s.mx,s.my);const hop=s.mood==="happy"?-Math.abs(Math.sin(s.moodT*8))*s.m*.22:0,pk=s.poke>0?Math.sin(s.poke*40)*.05:0;
 c.translate(s.ang>.8?Math.sin(t*48)*2.4:0,hop+Math.sin(t*2)*s.m*.03);c.rotate(pk);
 (AG_DRAW[s.ch]||AG_DRAW.globo)(c,s.m,t,s);c.restore();
 if(s.listen){c.strokeStyle="#EF4444";c.lineWidth=3;for(let i=0;i<3;i++){const q=(t*1.1+i/3)%1;c.globalAlpha=1-q;c.beginPath();c.arc(s.mx,s.my,s.m*(1+q*.45),0,7);c.stroke();}c.globalAlpha=1;}
 /* partículas */
 if(dt){if(s.ch==="magma"&&s.ang>.25&&Math.random()<s.ang*.8)s.fx.push({k:"s",x:s.mx+(Math.random()-.5)*s.m*.4,y:s.my-s.m*1.02,vx:(Math.random()-.5)*26,vy:-40-Math.random()*40,l:1.3,r:6+Math.random()*8});
  if(s.ch==="magma"&&s.ang>.8&&Math.random()<.7)s.fx.push({k:"p",x:s.mx,y:s.my-s.m,vx:(Math.random()-.5)*260,vy:-190-Math.random()*190,l:1,c:pick(["#FACC15","#FB923C","#EF4444"]),r:3+Math.random()*5});
  if(s.ch==="nimbo"&&s.ang>.45&&Math.random()<s.ang)s.fx.push({k:"r",x:s.mx+(Math.random()-.5)*s.m*1.5,y:s.my+s.m*.5,vx:0,vy:250,l:.45});}
 s.fx=s.fx.filter(function(p){if(p.bg)return true;p.l-=dt;if(p.l<=0)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==="p")p.vy+=520*dt;c.globalAlpha=Math.max(0,Math.min(1,p.l));
  if(p.k==="e"){c.font='26px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.textAlign="center";c.fillStyle="#000";c.fillText(p.e,p.x,p.y);}
  else if(p.k==="r"){c.strokeStyle="#60A5FA";c.lineWidth=2.4;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-2,p.y+10);c.stroke();}
  else{c.fillStyle=p.k==="s"?"rgba(120,113,108,.55)":p.c;c.beginPath();c.arc(p.x,p.y,p.k==="s"?p.r*(1.8-p.l*.6):p.r,0,7);c.fill();}c.globalAlpha=1;return true;});
 c.restore();}

/* tablero de tiza (lo usa el Profe Magma) */
function agBoard(s){const c=s.c,B=s.bd;c.fillStyle="#8B5E3C";agRR(c,B.x-5,B.y-5,B.w+10,B.h+10,14);c.fill();const g=c.createLinearGradient(0,B.y,0,B.y+B.h);g.addColorStop(0,"#1F5F4A");g.addColorStop(1,"#174637");c.fillStyle=g;agRR(c,B.x,B.y,B.w,B.h,10);c.fill();
 c.save();agRR(c,B.x,B.y,B.w,B.h,10);c.clip();c.strokeStyle="rgba(255,255,255,.035)";c.lineWidth=12;for(let i=0;i<5;i++){c.beginPath();c.moveTo(B.x+i*B.w/4-40,B.y+B.h);c.lineTo(B.x+i*B.w/4+60,B.y);c.stroke();}
 if(s.board.vis){try{c.save();s.board.vis(c,B.x+10,B.y+10,B.w-20,B.vh,s.t);c.restore();}catch(e){c.restore();}}
 c.textAlign="center";c.textBaseline="middle";s.board.lines.forEach(function(l,i){const y=B.y+16+B.vh+(i+.5)*B.lh,last=i===s.board.lines.length-1;let fs=21;c.font="600 "+fs+"px "+AG_FONT;const w=c.measureText(l).width;if(w>B.w-24){fs=Math.max(12,fs*(B.w-24)/w);c.font="600 "+fs+"px "+AG_FONT;}
  c.fillStyle=last?"#FDE68A":"rgba(255,255,255,.92)";c.fillText(l,B.x+B.w/2,y);});c.restore();
 c.fillStyle="#F8FAFC";agRR(c,B.x+B.w-64,B.y+B.h+1,24,5,2);c.fill();c.fillStyle="#FDE68A";agRR(c,B.x+B.w-34,B.y+B.h+1,18,5,2);c.fill();}

/* ---------- caras y cuerpos ---------- */
function agFace(c,r,t,s,o){
 const a=s.ang,hap=s.mood==="happy",ink=o.ink||"#1E293B",er=o.er*r,ex=o.ex*r,ey=o.ey*r,blink=(t%3.7)>3.55,thk=s.mood==="think";
 [-1,1].forEach(function(q){const x=q*ex;
  if(hap){c.strokeStyle=o.glow||ink;c.lineWidth=r*.075;c.lineCap="round";c.beginPath();c.arc(x,ey+er*.35,er*.8,Math.PI*1.1,Math.PI*1.9);c.stroke();}
  else{c.fillStyle=o.white||"#fff";c.beginPath();c.ellipse(x,ey,er,blink?er*.12:er*(1.12-(a>.4&&a<.85?.3:0)),0,0,7);c.fill();
   if(!blink){c.fillStyle=o.pupil||ink;const pr=er*(a>.8?.28:.52);c.beginPath();c.arc(x+(thk?er*.25:er*.22),ey+(thk?-er*.35:er*.05),pr,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(x+er*.36,ey-er*.15,er*.15,0,7);c.fill();}}
  if(!hap&&(a>.12||o.brow)){c.strokeStyle=o.brow||ink;c.lineWidth=r*.085;c.lineCap="round";c.beginPath();c.moveTo(x+q*er*1.05,ey-er*(1.5+a*.35));c.lineTo(x-q*er*.95,ey-er*(1.5-a*.75));c.stroke();}});
 /* boca */
 const my=o.my*r,mw=o.mw*r;c.fillStyle=o.mouth||"#7C2D12";c.strokeStyle=o.mouth||"#7C2D12";c.lineWidth=r*.07;c.lineCap="round";c.beginPath();
 if(s.talk){const op=Math.abs(Math.sin(t*13))*.7+.25;c.ellipse(0,my,mw*.72,mw*.62*op+a*mw*.3,0,0,7);c.fill();c.fillStyle="#FB7185";c.beginPath();c.ellipse(0,my+mw*.3*op,mw*.4,mw*.2*op,0,0,7);c.fill();}
 else if(hap){c.arc(0,my-mw*.25,mw,0,Math.PI);c.closePath();c.fill();}
 else if(a>.8){c.ellipse(0,my,mw*.8,mw*.7,0,0,7);c.fill();}
 else if(a>.25){c.moveTo(-mw*.8,my);for(let i=1;i<=6;i++)c.lineTo(-mw*.8+i*mw*.27,my+(i%2?-1:1)*mw*.16);c.stroke();}
 else{c.arc(0,my-mw*.5,mw*.8,Math.PI*.2,Math.PI*.8);c.stroke();}}
const AG_DRAW={
 globo:function(c,r,t,s){const a=s.ang,k=.74+a*.34,R=r*k,col=agMix("#2DD4BF","#FB5607",a),col2=agMix("#0D9488","#B91C1C",a);
  c.fillStyle=col2;c.save();c.translate(-R*.98,0);c.rotate(Math.sin(t*6)*.22);c.beginPath();c.moveTo(R*.12,0);c.quadraticCurveTo(-R*.5,-R*.5,-R*.42,0);c.quadraticCurveTo(-R*.5,R*.5,R*.12,0);c.fill();c.restore();
  const n=22;for(let i=0;i<n;i++){const q=i/n*Math.PI*2,l=R*(.1+a*.32+(s.mood==="happy"?.02:0));c.beginPath();c.moveTo(Math.cos(q-.09)*R*.97,Math.sin(q-.09)*R*.97);c.lineTo(Math.cos(q)*(R+l),Math.sin(q)*(R+l));c.lineTo(Math.cos(q+.09)*R*.97,Math.sin(q+.09)*R*.97);c.fill();}
  let g=c.createRadialGradient(-R*.3,-R*.4,R*.1,0,0,R*1.1);g.addColorStop(0,agMix("#99F6E4","#FDBA74",a));g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,7);c.fill();
  c.fillStyle="rgba(255,251,235,.85)";c.beginPath();c.ellipse(0,R*.48,R*.72,R*.44,0,0,7);c.fill();
  c.fillStyle="rgba(13,148,136,.35)";[[-.5,-.62,.1],[.1,-.78,.08],[.55,-.55,.11],[-.15,-.55,.06]].forEach(function(q){c.beginPath();c.arc(q[0]*R,q[1]*R,q[2]*R,0,7);c.fill();});
  [-1,1].forEach(function(q){c.save();c.translate(q*R*.92,R*.18);c.rotate(q*(.3+Math.sin(t*(8+a*14))*.35));c.fillStyle=col2;c.beginPath();c.ellipse(q*R*.16,0,R*.24,R*.14,0,0,7);c.fill();c.restore();});
  c.fillStyle="rgba(251,113,133,"+(.35+a*.5)+")";[-1,1].forEach(function(q){c.beginPath();c.ellipse(q*R*.66,R*.18,R*(.14+a*.08),R*(.1+a*.06),0,0,7);c.fill();});
  agFace(c,R,t,s,{ex:.36,ey:-.18,er:.24,my:.36,mw:.24});},
 nimbo:function(c,r,t,s){const a=s.ang,hap=s.mood==="happy";
  if(hap){["#EF4444","#F59E0B","#FDE047","#22C55E","#3B82F6","#8B5CF6"].forEach(function(q,i){c.strokeStyle=q;c.lineWidth=r*.07;c.beginPath();c.arc(0,r*.35,r*(1.28-i*.07),Math.PI,0);c.stroke();});}
  else if(a<.2){c.save();c.translate(r*.62,-r*.72);c.rotate(t*.4);c.fillStyle="#FDE047";for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(-r*.03,-r*.46,r*.06,r*.14);}c.beginPath();c.arc(0,0,r*.27,0,7);c.fill();c.restore();}
  if(a>.75&&Math.sin(t*9)>.2){c.fillStyle="#FDE047";[-.45,.4].forEach(function(q){c.beginPath();c.moveTo(q*r,r*.5);c.lineTo((q-.16)*r,r*.86);c.lineTo((q-.02)*r,r*.84);c.lineTo((q-.12)*r,r*1.2);c.lineTo((q+.18)*r,r*.74);c.lineTo((q+.04)*r,r*.76);c.lineTo((q+.14)*r,r*.5);c.fill();});}
  const w=agMix("#FFFFFF","#475569",a),d=agMix("#DBEAFE","#1E293B",a),P=[[-.62,.16,.4],[.62,.16,.4],[-.32,-.26,.46],[.3,-.32,.5],[0,.18,.56]];
  c.fillStyle=d;P.forEach(function(q){c.beginPath();c.arc(q[0]*r,(q[1]+.09)*r,q[2]*r,0,7);c.fill();});c.fillStyle=w;P.forEach(function(q){c.beginPath();c.arc(q[0]*r,q[1]*r+Math.sin(t*2+q[0]*5)*r*.015,q[2]*r*.98,0,7);c.fill();});
  c.fillStyle="rgba(251,113,133,.4)";[-1,1].forEach(function(q){c.beginPath();c.ellipse(q*r*.5,r*.2,r*.12,r*.08,0,0,7);c.fill();});
  agFace(c,r*.9,t,s,{ex:.3,ey:-.04,er:.2,my:.38,mw:.2,ink:a>.6?"#0F172A":"#1E293B",mouth:"#334155"});},
 zuri:function(c,r,t,s){const a=s.ang,hap=s.mood==="happy",fur=agMix("#4C3A8A","#7F1D4D",a),fur2=agMix("#6D57B8","#BE185D",a);
  c.strokeStyle=fur;c.lineWidth=r*(.17+a*.13);c.lineCap="round";c.beginPath();c.moveTo(r*.4,r*.85);c.bezierCurveTo(r*1.25,r*.9,r*.85,r*.1+Math.sin(t*(2+a*9))*r*.14,r*1.08,-r*.18);c.stroke();
  c.fillStyle=fur;c.beginPath();c.ellipse(0,r*.72,r*.52,r*.46,0,0,7);c.fill();c.fillStyle="#EDE9FE";c.beginPath();c.ellipse(0,r*.78,r*.26,r*.32,0,0,7);c.fill();
  c.fillStyle="#22D3EE";agRR(c,-r*.4,r*.34,r*.8,r*.12,r*.05);c.fill();c.fillStyle="#FDE047";c.beginPath();c.arc(0,r*.47,r*.09,0,7);c.fill();
  [-1,1].forEach(function(q){c.save();c.translate(q*r*.5,-r*.55);c.rotate(q*a*.75);c.fillStyle=fur;c.beginPath();c.moveTo(-r*.28,r*.2);c.lineTo(q*r*.12,-r*.52);c.lineTo(r*.28,r*.2);c.fill();c.fillStyle="#F9A8D4";c.beginPath();c.moveTo(-r*.13,r*.12);c.lineTo(q*r*.08,-r*.28);c.lineTo(r*.14,r*.12);c.fill();c.restore();});
  if(a>.45){c.fillStyle=fur;for(let i=0;i<16;i++){const q=i/16*Math.PI*2,l=r*(.76+a*.2);c.beginPath();c.moveTo(Math.cos(q-.12)*r*.7,-r*.14+Math.sin(q-.12)*r*.58);c.lineTo(Math.cos(q)*l,-r*.14+Math.sin(q)*l*.86);c.lineTo(Math.cos(q+.12)*r*.7,-r*.14+Math.sin(q+.12)*r*.58);c.fill();}}
  const g=c.createLinearGradient(0,-r*.8,0,r*.4);g.addColorStop(0,fur2);g.addColorStop(1,fur);c.fillStyle=g;c.beginPath();c.ellipse(0,-r*.14,r*.76,r*.62,0,0,7);c.fill();
  c.fillStyle="#EDE9FE";c.beginPath();c.ellipse(0,r*.14,r*.34,r*.23,0,0,7);c.fill();
  agFace(c,r,t,s,{ex:.32,ey:-.16,er:.185,my:.24,mw:.15,white:"#A7F3D0",pupil:"#0F172A",glow:"#A7F3D0",ink:"#1E1B4B"});
  c.fillStyle="#F472B6";c.beginPath();c.moveTo(-r*.07,r*.02);c.lineTo(r*.07,r*.02);c.lineTo(0,r*.1);c.fill();
  c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=r*.025;[-1,1].forEach(function(q){[-.06,.04,.14].forEach(function(y,i){c.beginPath();c.moveTo(q*r*.3,r*(.12+y*.5));c.lineTo(q*r*.86,r*(.08+y)+Math.sin(t*5+i)*r*(.01+a*.04));c.stroke();});});
  /* gafas de sol: en la frente; con el enojo se resbalan y se tuercen */
  c.save();c.translate(a>.5?r*.1:0,-r*(.52-a*.12));c.rotate(a>.4?a*.42:hap?-.06:0);c.fillStyle="#0F172A";agRR(c,-r*.44,-r*.1,r*.38,r*.21,r*.07);c.fill();agRR(c,r*.06,-r*.1,r*.38,r*.21,r*.07);c.fill();c.fillRect(-r*.1,-r*.07,r*.2,r*.05);c.fillStyle="rgba(244,114,182,.75)";agRR(c,-r*.4,-r*.07,r*.2,r*.06,r*.03);c.fill();agRR(c,r*.1,-r*.07,r*.2,r*.06,r*.03);c.fill();c.restore();},
 magma:function(c,r,t,s){const a=s.ang,hap=s.mood==="happy",lava=agMix("#FB923C","#EF4444",a);
  if(a>.8){const g=c.createRadialGradient(0,-r,4,0,-r,r*1.1);g.addColorStop(0,"rgba(250,204,21,.65)");g.addColorStop(1,"rgba(239,68,68,0)");c.fillStyle=g;c.beginPath();c.arc(0,-r,r*1.1,0,7);c.fill();}
  let g=c.createLinearGradient(0,-r,0,r*1.1);g.addColorStop(0,agMix("#92664A","#B91C1C",a*.8));g.addColorStop(1,agMix("#5B3A29","#7F1D1D",a*.55));c.fillStyle=g;
  c.beginPath();c.moveTo(-r*.42,-r*.82);c.quadraticCurveTo(-r*.6,r*.1,-r*1.0,r*1.08);c.quadraticCurveTo(0,r*1.26,r*1.0,r*1.08);c.quadraticCurveTo(r*.6,r*.1,r*.42,-r*.82);c.closePath();c.fill();
  c.fillStyle=lava;c.beginPath();c.ellipse(0,-r*.82,r*.42,r*.13+a*r*.06,0,0,7);c.fill();c.fillStyle="#FDE047";c.beginPath();c.ellipse(0,-r*.83,r*.25,r*.06,0,0,7);c.fill();
  c.fillStyle=lava;[[-.3,.25],[-.08,.42],[.16,.2],[.32,.5]].forEach(function(q,i){const L=r*(q[1]*.4+a*(.55+q[1]))+Math.sin(t*3+i)*r*.03;agRR(c,q[0]*r-r*.07,-r*.84,r*.14,L,r*.07);c.fill();});
  if(hap){c.fillStyle="#F472B6";for(let i=0;i<5;i++){const q=i/5*Math.PI*2+t*2;c.beginPath();c.arc(Math.cos(q)*r*.13,-r*1.08+Math.sin(q)*r*.13,r*.1,0,7);c.fill();}c.fillStyle="#FDE047";c.beginPath();c.arc(0,-r*1.08,r*.09,0,7);c.fill();}
  /* brazos con tiza */
  c.strokeStyle=agMix("#5B3A29","#7F1D1D",a);c.lineWidth=r*.15;c.lineCap="round";const up=hap||a>.8?-.75:.12+Math.sin(t*2)*.05;c.beginPath();c.moveTo(r*.66,r*.32);c.lineTo(r*1.02,r*(.32+up));c.moveTo(-r*.66,r*.32);c.lineTo(-r*.98,r*(.5+(hap||a>.8?-.9:0)));c.stroke();c.fillStyle="#fff";c.save();c.translate(r*1.05,r*(.27+up));c.rotate(-.5);agRR(c,-r*.03,-r*.16,r*.08,r*.22,2);c.fill();c.restore();
  agFace(c,r,t,s,{ex:.25,ey:-.12,er:.17,my:.34,mw:.2,brow:"#3B2314",mouth:"#3B0F0A"});
  c.strokeStyle="#111827";c.lineWidth=r*.05;[-1,1].forEach(function(q){c.beginPath();c.arc(q*r*.25,-r*.12+a*r*.03,r*.225,0,7);c.stroke();});c.beginPath();c.moveTo(-r*.04,-r*.13);c.lineTo(r*.04,-r*.13);c.stroke();
  c.fillStyle="#2563EB";c.beginPath();c.moveTo(-r*.07,r*.66);c.lineTo(r*.07,r*.66);c.lineTo(r*.13,r*1.02);c.lineTo(0,r*1.12);c.lineTo(-r*.13,r*1.02);c.fill();c.beginPath();c.moveTo(-r*.13,r*.58);c.lineTo(r*.13,r*.58);c.lineTo(0,r*.72);c.fill();}};

/* retratos sueltos (menús e inicio) */
function agPortraits(){document.querySelectorAll("canvas[data-ag]").forEach(function(cv){const d=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth||84,H=cv.clientHeight||84,ch=cv.getAttribute("data-ag"),mad=+cv.getAttribute("data-ang")||0;if(cv.dataset.on)return;cv.dataset.on=1;cv.width=W*d;cv.height=H*d;const c=cv.getContext("2d"),t0=Math.random()*3;
 const f=function(n){if(!document.body.contains(cv))return;const t=n/1000+t0;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);c.save();c.translate(W/2,H*.55);AG_DRAW[ch](c,Math.min(W,H)*.36,t,{ang:mad?Math.max(0,Math.sin(t*.8))*mad:0,mood:"calm",talk:false});c.restore();requestAnimationFrame(f);};requestAnimationFrame(f);});}
function agPic(ch,px,mad){return '<canvas data-ag="'+ch+'" data-ang="'+(mad||0)+'" aria-hidden="true" style="width:'+px+'px;height:'+px+'px;flex:0 0 auto"></canvas>';}

/* ---------- elegir personaje y carácter ---------- */
function screenAgents(back){agTheme();AG_BACK=back||AG_BACK||"screenAgentTalk()";const a=agSt();
 render(topbar(AG_BACK)+'<h2 style="text-align:center;margin-bottom:4px">Elige tu profe de '+agLN()+'</h2><p class="center '+(agTeen()?"mut":"")+'" style="margin-bottom:12px">Todos enseñan lo mismo. Cambia el drama.</p>'
 +'<div class="aggrid">'+["globo","nimbo","zuri"].map(function(k){const h=AG_CHARS[k];return '<button class="agcard'+(a.ch===k?" on":"")+'" onclick="agPickCh(\''+k+'\')">'+agPic(k,96,1)+'<b>'+h.nm+'</b><span>'+h.bio+'</span></button>';}).join("")+'</div>'
 +'<h3 style="margin:16px 0 8px">¿Qué carácter tiene hoy?</h3><div class="aggrid">'+AG_TEMPER.map(function(x,i){if(i===2&&!agTeen())return"";return '<button class="agcard'+(a.temper===i?" on":"")+'" onclick="agPickTemper('+i+')"><span style="font-size:2rem">'+x[0]+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span></button>';}).join("")+'</div>'
 +'<p class="'+(agTeen()?"mut":"")+'" style="margin:14px 2px;font-size:.85rem;line-height:1.5">'+(agDe()?"":"El carácter también vale para el Profe Magma. ")+'Es puro teatro: el drama nunca es contra ti, y siempre termina ayudándote.</p>'
 +'<button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="'+AG_BACK+'">Listo</button>');agPortraits();}
let AG_BACK=null;
function agPickCh(k){agSt().ch=k;save();sOK();screenAgents();agSay([["es",k==="zuri"?"Miau. Excelente elección.":k==="nimbo"?"¡Hola! Hoy amanecí despejado.":"¡Glub! ¡Vamos a hablar "+agLN()+"!"]]);}
function agPickTemper(i){agSt().temper=i;save();sOK();screenAgents();}
