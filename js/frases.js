"use strict";
/* ============ FRASES QUE SUENAN (v13.20) — inglés y alemán para niños ============
   Pedido de Katerine (29-dic): frases en inglés y en alemán con su pronunciación, y practicar la pronunciación.
   Cada frase: en el idioma, «así se dice» escrito como lo lee quien habla español, el significado y un truco de sonido.
   Practicar: 🔊 oír, 🐢 oír despacio, ⏺️ grabarse y comparar (la grabación se queda en la tablet y se borra al salir),
   🎤 «¿Lo dije bien?» con el micrófono del navegador. Después, una escena corta y un reto para ganar estrellas.
   Lista, textos y diseño propios. Datos: prof().frases={en:{id:estrellas},de:{...},miss:{"en:id:n":veces}}. */
const FZ_LANG={en:{nm:"Inglés",flag:"🇺🇸",bcp:"en-US",hola:"Hello!"},de:{nm:"Alemán",flag:"🇩🇪",bcp:"de-DE",hola:"Hallo!"}};
/* truco de sonido por clave */
const FZ_TIP={
 th:"TH: pon la puntica de la lengua entre los dientes y sopla suave.",
 h:"La H sí suena: es una J muy suavecita, como cuando empañas un vidrio.",
 w:"La W inglesa empieza con boca de U: «u-éit».",
 r:"La R inglesa no vibra: la lengua se queda quietica atrás.",
 ich:"La CH de ICH es suave: sonríe y sopla, como un gato que bufa bajito.",
 ach:"La CH de NACHT o MACHT sale de la garganta, como una J fuerte.",
 sp:"SP y ST al empezar la palabra suenan SHP y SHT, con boca de silencio: «shh».",
 dw:"La W alemana suena como V, mordiendo un poquito el labio de abajo.",
 u:"Ü: di una I con los labios redondos, como si fueras a decir U.",
 er:"La -ER del final casi no se dice: suena como una A suavecita.",
 ei:"EI se dice «ái» y IE se dice «i».",
 z:"La S alemana antes de vocal zumba como una abeja: «zzz»."};
/* temas: cada frase [es, ic, [en, así se dice, truco], [de, así se dice, truco], respuesta (índice) ] */
const FZ_T=[
 {id:"hola",nm:"Saludar",ic:"👋",col:"#F59E0B",f:[
  ["¡Hola!","👋",["Hello!","jelóu","h"],["Hallo!","jaló","h"]],
  ["Buenos días","🌅",["Good morning","gud mórning",""],["Guten Morgen","gúten mórguen",""]],
  ["¿Cómo estás?","🙂",["How are you?","jáu ar iú","h"],["Wie geht's?","vi guéits","dw"],3],
  ["Estoy bien, gracias","😊",["I'm fine, thank you","áim fáin, zénk iú","th"],["Mir geht's gut, danke","mia guéits gut, dánke","er"]],
  ["Me llamo {N}","📛",["My name is {N}","mái néim is {N}",""],["Ich heiße {N}","ij jáise {N}","ich"]],
  ["Tengo siete años","7️⃣",["I am seven years old","ái am séven iírs óuld",""],["Ich bin sieben Jahre alt","ij bin síben iáre alt","ei"]],
  ["¡Chao! Hasta pronto","🙋",["Bye! See you soon!","bái, sí iú sun",""],["Tschüss! Bis bald!","chüs, bis balt","u"]]]},
 {id:"amigos",nm:"Con mis amigos",ic:"🤝",col:"#10B981",f:[
  ["¿Quieres jugar?","⚽",["Do you want to play?","du iú uánt tu pléi","w"],["Willst du spielen?","vilst du shpílen","sp"],1],
  ["¡Sí, suena bien!","👍",["Yes, sounds good!","iés, sáunds gud",""],["Ja, klingt gut!","ia, klingt gut",""]],
  ["¡Espérame!","🏃",["Wait for me!","uéit for mi","w"],["Warte auf mich!","várte auf mij","dw"]],
  ["¡Es mi turno!","🎲",["It's my turn!","its mái tern","r"],["Ich bin dran!","ij bin dran","ich"]],
  ["¡Bien hecho!","🌟",["Good job!","gud yob",""],["Gut gemacht!","gut guemájt","ach"]],
  ["No hay problema","😌",["No problem","nóu próblem",""],["Kein Problem","káin problém","ei"]],
  ["¡Ten cuidado!","⚠️",["Be careful!","bi kérful","r"],["Sei vorsichtig!","zái fórzijtij","z"]]]},
 {id:"clase",nm:"En clase",ic:"🏫",col:"#6366F1",f:[
  ["No entiendo","🤔",["I don't understand","ái dóunt anderstánd",""],["Ich verstehe das nicht","ij ferstée das nijt","ich"],1],
  ["¿Puedes repetir, por favor?","🔁",["Can you repeat, please?","can iú ripít, plis",""],["Kannst du das wiederholen, bitte?","kanst du das viderjólen, bíte","dw"]],
  ["Déjame pensar","💭",["Let me think","let mi zink","th"],["Lass mich nachdenken","las mij nájdenken","ach"]],
  ["Todavía no","⏳",["Not yet","not iét",""],["Noch nicht","noj nijt","ach"]],
  ["¡Ya terminé!","✅",["I'm done!","áim dan",""],["Ich bin fertig!","ij bin fértij","ich"]],
  ["¿Puedo ir al baño?","🚻",["Can I go to the bathroom?","can ái góu tu de bázrum","th"],["Darf ich auf die Toilette?","darf ij auf di toaléte","ich"]]]},
 {id:"casa",nm:"En casa",ic:"🏠",col:"#EC4899",f:[
  ["Tengo hambre","🍽️",["I'm hungry","áim jángri","h"],["Ich habe Hunger","ij jábe júnga","er"]],
  ["Tengo sed","🥤",["I'm thirsty","áim zérsti","th"],["Ich habe Durst","ij jábe durst","h"]],
  ["¿Me ayudas?","🙏",["Can you help me?","can iú jelp mi","h"],["Kannst du mir helfen?","kanst du mia jélfen","h"],3],
  ["¡Claro que sí!","🤗",["Of course!","of kors",""],["Na klar!","na klar",""]],
  ["Gracias, mamá","💐",["Thank you, Mom","zénk iú, mom","th"],["Danke, Mama","dánke, máma",""]],
  ["Te quiero mucho","❤️",["I love you so much","ái lav iú sóu mach",""],["Ich hab dich lieb","ij jab dij lip","ich"]],
  ["Buenas noches","🌙",["Good night","gud náit",""],["Gute Nacht","gúte najt","ach"]]]},
 {id:"planetas",nm:"Planetas y estrellas",ic:"🪐",col:"#8B5CF6",f:[
  ["La Tierra es nuestro planeta","🌍",["The Earth is our planet","de erz is áuer plánet","th"],["Die Erde ist unser Planet","di érde ist únza planét","er"]],
  ["El Sol es una estrella","☀️",["The Sun is a star","de san is a star","th"],["Die Sonne ist ein Stern","di zóne ist áin shtern","sp"]],
  ["Marte es rojo","🔴",["Mars is red","mars is red","r"],["Der Mars ist rot","dea mars ist rot","er"]],
  ["Júpiter es muy grande","🟠",["Jupiter is very big","iúpiter is véri big",""],["Jupiter ist sehr groß","iúpita ist zea gros","er"]],
  ["Me gustan los planetas","🪐",["I like planets","ái láik plánets",""],["Ich mag Planeten","ij mak planéten","ich"]],
  ["¡Mira las estrellas!","✨",["Look at the stars!","luk at de stars","th"],["Schau mal, die Sterne!","shau mal, di shtérne","sp"]]]},
 {id:"sentir",nm:"Cómo me siento",ic:"😃",col:"#0EA5E9",f:[
  ["Estoy feliz","😄",["I'm happy","áim jápi","h"],["Ich bin glücklich","ij bin glüklij","u"]],
  ["Estoy cansado","😴",["I'm tired","áim táierd","r"],["Ich bin müde","ij bin müde","u"]],
  ["¡Qué divertido!","🎉",["This is fun!","dis is fan","th"],["Das macht Spaß!","das majt shpas","sp"]],
  ["Tengo un poquito de miedo","😟",["I'm a little scared","áim a lítel skerd",""],["Ich habe ein bisschen Angst","ij jábe áin bísjen angst","ich"]],
  ["Me siento genial","🤩",["I feel great","ái fil gréit","r"],["Mir geht's super","mia guéits zúpa","z"]]]}];
const FZ={lang:"en",t:null,i:0,rec:null,mine:null,stage:"learn",quiz:null};
function fzSt(){const p=prof();if(!p.frases)p.frases={en:{},de:{},miss:{}};if(!p.frases.miss)p.frases.miss={};return p.frases;}
function fzName(){const p=prof();return (p&&p.name)||"Lyan";}
function fzN(s){return String(s).replace(/\{N\}/g,fzName());}
function fzPh(t,i,lg){const r=t.f[i],x=r[lg==="de"?3:2];return{es:fzN(r[0]),ic:r[1],tx:fzN(x[0]),say:fzN(x[1]),tip:FZ_TIP[x[2]]||"",rep:r[4]};}
/* ---------- voz ---------- */
function fzVoice(bcp){try{const V=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.replace("_","-").toLowerCase().indexOf(bcp.slice(0,2).toLowerCase())===0;});
 return V.find(function(v){return /natural|google|neural|premium|enhanced/i.test(v.name)&&v.lang.replace("_","-")===bcp;})||V.find(function(v){return v.lang.replace("_","-")===bcp;})||V[0]||null;}catch(e){return null;}}
function fzSay(txt,slow,cb){if(typeof muted==="function"&&muted()){if(cb)cb();return;}
 if(!("speechSynthesis" in window)){toast("🔇 Esta tablet no tiene voz en el navegador. Prueba en Chrome.",false,2200);if(cb)cb();return;}
 const L=FZ_LANG[FZ.lang];try{speechSynthesis.cancel();}catch(e){}const u=new SpeechSynthesisUtterance(txt),v=fzVoice(L.bcp);if(v)u.voice=v;u.lang=v?v.lang:L.bcp;u.rate=slow?.55:.88;u.pitch=1.05;
 if(cb)u.onend=cb;speechSynthesis.speak(u);}
function fzSayWord(k){const ph=fzPh(FZ.t,FZ.i,FZ.lang),w=ph.tx.split(/\s+/)[k];if(w)fzSay(w.replace(/[!?,.¡¿]/g,""),true);}
/* ---------- comparar lo que dijo ---------- */
function fzNorm(s){return String(s).toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();}
function fzLev(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
function fzSame(a,b){if(a===b)return true;const L=Math.max(a.length,b.length);return L>=4&&fzLev(a,b)<=(L>=8?2:1);}
function fzCheck(target,alts){const sk=fzNorm(fzName()),W=fzNorm(target).split(" ").filter(Boolean);let best=null;
 (alts||[]).forEach(function(a){const H=fzNorm(a).split(" ").filter(Boolean);let i=0;const ok=W.map(function(w){if(w===sk)return true;for(let j=i;j<H.length;j++)if(fzSame(w,H[j])){i=j+1;return true;}return false;}),n=ok.filter(Boolean).length;if(!best||n>best.n)best={n:n,ok:ok,said:a};});
 if(!best)return{ok:false,marks:W.map(function(){return false;}),said:"",pct:0};const pct=W.length?best.n/W.length:0;
 return{ok:W.length<4?best.n===W.length:pct>=.75,marks:best.ok,said:best.said,pct:Math.round(pct*100)};}
/* ---------- estilos ---------- */
function fzCss(){if(document.getElementById("fzcss"))return;const s=document.createElement("style");s.id="fzcss";s.textContent=
 ".fz{max-width:760px;margin:0 auto;padding:4px 4px 24px}.fz h2{font-family:Fredoka,Nunito,sans-serif;text-align:center;margin:6px 0 2px;font-size:clamp(1.4rem,6vw,1.9rem);color:#5B21B6;text-shadow:0 2px 0 #EDE9FE}"
 +".fz .fzsub{text-align:center;color:#475569;font-weight:700;margin:0 0 12px}"
 +".fz .fzlangs{display:flex;gap:10px;justify-content:center;margin-bottom:14px}.fz .fzlangs button{border:0;border-radius:999px;padding:10px 18px;font:inherit;font-weight:900;font-size:1.05rem;background:#fff;color:#334155;box-shadow:0 3px 0 #E2E8F0,0 6px 16px rgba(15,23,42,.08)}"
 +".fz .fzlangs button.on{background:linear-gradient(135deg,#6366F1,#A855F7);color:#fff;box-shadow:0 6px 18px rgba(99,102,241,.45)}"
 +".fz .fzgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}"
 +".fz .fztema{border:0;border-radius:24px;padding:16px 10px 12px;font:inherit;color:#fff;text-align:center;position:relative;overflow:hidden;box-shadow:0 8px 20px rgba(15,23,42,.15);transition:transform .12s}"
 +".fz .fztema:active{transform:scale(.97)}.fz .fztema:before{content:'';position:absolute;inset:-40% -40% auto auto;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.18)}"
 +".fz .fztema .i{font-size:2.6rem;display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.2))}.fz .fztema b{display:block;font-size:1.05rem;margin-top:4px}.fz .fztema small{display:block;opacity:.92;font-weight:700;margin-top:2px}"
 +".fz .fzcard{background:linear-gradient(160deg,#FFFFFF,#F5F3FF);border-radius:28px;padding:18px 16px 16px;box-shadow:0 10px 30px rgba(79,70,229,.15);text-align:center;position:relative;overflow:hidden}"
 +".fz .fzcard .big{font-size:4rem;line-height:1;margin:4px 0 6px;animation:fzpop .5s ease}@keyframes fzpop{0%{transform:scale(.4) rotate(-12deg);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1)}}"
 +".fz .fzwords{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:6px 0}.fz .fzwords button{border:0;border-radius:14px;padding:6px 10px;font:inherit;font-size:clamp(1.3rem,5.6vw,1.75rem);font-weight:900;color:#1E1B4B;background:#EEF2FF;box-shadow:0 3px 0 #C7D2FE}"
 +".fz .fzwords button.ok{background:#DCFCE7;box-shadow:0 3px 0 #86EFAC;color:#14532D}.fz .fzwords button.no{background:#FFEDD5;box-shadow:0 3px 0 #FDBA74;color:#7C2D12}"
 +".fz .fzsay{display:inline-block;margin:6px 0 4px;padding:6px 14px;border-radius:999px;background:#FEF3C7;color:#92400E;font-weight:900;font-size:1.1rem}.fz .fzes{color:#475569;font-weight:800;font-size:1.05rem;margin:4px 0}"
 +".fz .fztip{margin:10px auto 0;max-width:520px;background:#ECFEFF;border-radius:16px;padding:8px 12px;color:#155E75;font-weight:700;font-size:.95rem}"
 +".fz .fzbtns{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:14px}.fz .fzbtns .kbtn{margin:0}"
 +".fz .fzmic{position:relative}.fz .fzmic.live:after{content:'';position:absolute;inset:-6px;border-radius:inherit;border:3px solid #F43F5E;animation:fzring 1s infinite}@keyframes fzring{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}"
 +".fz .fzfb{min-height:1.5em;margin:10px 4px 0;font-weight:800;color:#334155}.fz .fzfb.good{color:#15803D}.fz .fzfb.bad{color:#C2410C}"
 +".fz .fzdots{display:flex;gap:6px;justify-content:center;margin:0 0 10px}.fz .fzdots i{width:10px;height:10px;border-radius:50%;background:#E2E8F0}.fz .fzdots i.on{background:#8B5CF6}.fz .fzdots i.done{background:#A7F3D0}"
 +".fz .fzopts{display:grid;gap:10px;margin-top:12px}.fz .fzopts button{border:0;border-radius:18px;padding:12px;font:inherit;font-weight:800;font-size:1.05rem;background:#fff;color:#1E293B;box-shadow:0 3px 0 #E2E8F0,0 4px 12px rgba(15,23,42,.06);text-align:left}"
 +".fz .fzopts button.good{background:#DCFCE7}.fz .fzopts button.bad{background:#FEE2E2}"
 +".fz .fzbub{display:flex;gap:10px;align-items:flex-end;text-align:left;margin:6px 0}.fz .fzbub .av{font-size:2.4rem}.fz .fzbub .tx{background:#fff;border-radius:18px 18px 18px 4px;padding:10px 14px;box-shadow:0 3px 10px rgba(15,23,42,.08);font-weight:800}"
 +".fz .fznote{font-size:.85rem;color:#64748B;text-align:center;margin-top:12px}";
 document.head.appendChild(s);}
/* ---------- pantallas ---------- */
let FZ_BACK="screenKidMap()";
function screenFrases(back){if(back)FZ_BACK=back;fzCss();fzStopRec();try{speechSynthesis.cancel();}catch(e){}setTheme("kid");const st=fzSt(),L=FZ_LANG[FZ.lang];
 render(topbar(FZ_BACK)+'<div class="fz"><h2>🗣️ Frases que suenan</h2><p class="fzsub">Escucha, repite y graba tu voz</p>'
  +'<div class="fzlangs">'+Object.keys(FZ_LANG).map(function(k){return '<button class="'+(k===FZ.lang?"on":"")+'" onclick="FZ.lang=\''+k+'\';screenFrases()">'+FZ_LANG[k].flag+' '+FZ_LANG[k].nm+'</button>';}).join("")+'</div>'
  +'<div class="fzgrid">'+FZ_T.map(function(t){const s=st[FZ.lang][t.id]||0;return '<button class="fztema" style="background:linear-gradient(150deg,'+t.col+','+t.col+'CC)" onclick="fzOpen(\''+t.id+'\')"><span class="i">'+t.ic+'</span><b>'+esc(t.nm)+'</b><small>'+t.f.length+' frases · '+(s?"⭐".repeat(s):"☆☆☆")+'</small></button>';}).join("")+'</div>'
  +'<p class="fznote">Toca cualquier palabra para oírla sola. La grabación de tu voz se queda en esta tablet y se borra al salir.</p></div>');
 setTimeout(function(){fzSay(L.hola);},300);}
function fzOpen(id){FZ.t=FZ_T.find(function(t){return t.id===id;});FZ.i=0;FZ.stage="learn";FZ.mine=null;fzLearn();}
function fzDots(n,i){let h='<div class="fzdots">';for(let k=0;k<n;k++)h+='<i class="'+(k===i?"on":k<i?"done":"")+'"></i>';return h+'</div>';}
function fzLearn(fb){fzStopRec();const t=FZ.t,ph=fzPh(t,FZ.i,FZ.lang),L=FZ_LANG[FZ.lang],SR=window.SpeechRecognition||window.webkitSpeechRecognition,mr=!!(navigator.mediaDevices&&window.MediaRecorder);
 const words=ph.tx.split(/\s+/).map(function(w,k){const m=fb&&fb.marks?(fb.marks[k]?" ok":" no"):"";return '<button class="'+m+'" onclick="fzSayWord('+k+')">'+esc(w)+'</button>';}).join("");
 render(topbar("screenFrases()")+'<div class="fz"><h2>'+t.ic+' '+esc(t.nm)+' · '+L.flag+'</h2>'+fzDots(t.f.length,FZ.i)
  +'<div class="fzcard"><div class="big">'+ph.ic+'</div><div class="fzwords">'+words+'</div>'
  +'<div class="fzsay">🔤 Se dice: «'+esc(ph.say)+'»</div><div class="fzes">🇪🇸 '+esc(ph.es)+'</div>'+(ph.tip?'<div class="fztip">💡 '+esc(ph.tip)+'</div>':'')
  +'<div class="fzbtns"><button class="kbtn blue" onclick="fzSay(fzPh(FZ.t,FZ.i,FZ.lang).tx)">🔊 Escuchar</button><button class="kbtn white" onclick="fzSay(fzPh(FZ.t,FZ.i,FZ.lang).tx,1)">🐢 Despacio</button>'
  +(mr?'<button class="kbtn purple fzmic" id="fzrecb" onclick="fzRec()">⏺️ Grábate</button>':'')
  +(FZ.mine?'<button class="kbtn white" onclick="fzCompare()">👂 Mi voz y la del profe</button>':'')
  +(SR?'<button class="kbtn red fzmic" id="fzmicb" onclick="fzListen()">🎤 ¿Lo dije bien?</button>':'')
  +'<button class="kbtn green" onclick="fzNext()">'+(FZ.i<t.f.length-1?"Siguiente ▶":"¡A practicar! ▶")+'</button></div>'
  +'<div class="fzfb'+(fb?(fb.ok?" good":" bad"):"")+'" id="fzfb">'+(fb?esc(fb.msg):"")+'</div></div></div>');
 if(!fb)setTimeout(function(){fzSay(ph.tx);},350);}
function fzNext(){FZ.mine=null;if(FZ.i<FZ.t.f.length-1){FZ.i++;fzLearn();}else fzScene(0);}
/* grabarse y comparar: todo en la tablet */
function fzStopRec(){try{if(FZ.rec&&FZ.rec.state==="recording")FZ.rec.stop();}catch(e){}if(FZ.stream){try{FZ.stream.getTracks().forEach(function(x){x.stop();});}catch(e){}FZ.stream=null;}FZ.rec=null;}
function fzRec(){const b=document.getElementById("fzrecb");if(FZ.rec)return;
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){FZ.stream=s;const ch=[],r=new MediaRecorder(s);FZ.rec=r;
  r.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
  r.onstop=function(){if(FZ.stream){FZ.stream.getTracks().forEach(function(x){x.stop();});FZ.stream=null;}FZ.rec=null;if(FZ.mine)try{URL.revokeObjectURL(FZ.mine);}catch(e){}
   FZ.mine=ch.length?URL.createObjectURL(new Blob(ch,{type:r.mimeType||"audio/webm"})):null;fzLearn({ok:true,msg:"¡Listo! Ahora oye tu voz y la del profe, una tras otra."});setTimeout(fzCompare,500);};
  r.start();if(b){b.classList.add("live");b.textContent="⏺️ Grabando… di la frase";}const fb=document.getElementById("fzfb");if(fb)fb.textContent="Habla ahora. Paro solo en 4 segundos.";
  setTimeout(function(){if(FZ.rec===r&&r.state==="recording")r.stop();},4000);})
 .catch(function(){const fb=document.getElementById("fzfb");if(fb){fb.className="fzfb bad";fb.textContent="Para grabarte hay que permitir el micrófono en el navegador.";}});}
function fzCompare(){if(!FZ.mine)return;const a=new Audio(FZ.mine);a.onended=function(){setTimeout(function(){fzSay(fzPh(FZ.t,FZ.i,FZ.lang).tx);},350);};a.play().catch(function(){fzSay(fzPh(FZ.t,FZ.i,FZ.lang).tx);});}
/* micrófono del navegador: ¿lo dijo bien? */
function fzListen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;const ph=fzPh(FZ.t,FZ.i,FZ.lang),b=document.getElementById("fzmicb");
 try{speechSynthesis.cancel();}catch(e){}const r=new SR();r.lang=FZ_LANG[FZ.lang].bcp;r.interimResults=false;r.maxAlternatives=4;let got=false;
 if(b){b.classList.add("live");b.textContent="🎤 Te escucho…";}
 r.onresult=function(e){got=true;const A=[];for(let i=0;i<e.results[0].length;i++)A.push(e.results[0][i].transcript);const c=fzCheck(ph.tx,A),k=FZ.lang+":"+FZ.t.id+":"+FZ.i,st=fzSt();
  try{recordAnswer(FZ.lang==="de"?"Alemán":"Inglés",c.ok,0);}catch(err){}
  if(c.ok){try{sOK();}catch(err){}fzLearn({ok:true,marks:c.marks,msg:pick(["¡Se entendió clarito! 🌟","¡Muy bien dicho! 🎯","¡Eso sonó genial! 💪"])+" Oí: «"+c.said+"»."});}
  else{st.miss[k]=(st.miss[k]||0)+1;save();try{sNO();}catch(err){}const bad=fzPh(FZ.t,FZ.i,FZ.lang).tx.split(/\s+/).filter(function(w,j){return !c.marks[j];}).join(" ");
   fzLearn({ok:false,marks:c.marks,msg:"Oí: «"+(c.said||"…")+"». Practica las palabras naranjas"+(bad?" ("+bad+")":"")+": tócalas para oírlas despacio y vuelve a intentar."});}};
 r.onerror=function(e){got=true;fzLearn({ok:false,msg:e.error==="not-allowed"?"Hay que permitir el micrófono en el navegador.":"No te oí bien. Acércate a la tablet y vuelve a intentar."});};
 r.onend=function(){if(!got)fzLearn({ok:false,msg:"No te oí. Toca 🎤 y habla fuerte y clarito."});};
 try{r.start();}catch(e){fzLearn({ok:false,msg:"El micrófono no arrancó. Vuelve a intentar."});}}
/* escena corta: alguien te habla y tú contestas */
function fzScene(n){const t=FZ.t,pairs=[];t.f.forEach(function(r,i){if(r[4]!=null)pairs.push([i,r[4]]);});if(n>=pairs.length)return fzQuizStart();
 const q=fzPh(t,pairs[n][0],FZ.lang),a=pairs[n][1],O=shuffled([a].concat(shuffled(t.f.map(function(_,i){return i;}).filter(function(i){return i!==a&&i!==pairs[n][0];})).slice(0,2)));
 FZ.scene={n:n,a:a};const who=pick(["🦉","🐼","🦊","🐯"]);
 render(topbar("screenFrases()")+'<div class="fz"><h2>🎭 Escena: '+esc(t.nm)+'</h2><div class="fzcard">'
  +'<div class="fzbub"><span class="av">'+who+'</span><span class="tx">'+esc(q.tx)+'<br><small style="color:#64748B">('+esc(q.es)+')</small></span></div>'
  +'<p class="fzes">¿Qué le contestas?</p><div class="fzopts">'+O.map(function(i){const p=fzPh(t,i,FZ.lang);return '<button id="fzs'+i+'" onclick="fzSceneAns('+i+')">'+p.ic+' '+esc(p.tx)+'</button>';}).join("")+'</div><div class="fzfb" id="fzfb"></div></div></div>');
 setTimeout(function(){fzSay(q.tx);},350);}
function fzSceneAns(i){const S=FZ.scene,b=document.getElementById("fzs"+i),g=document.getElementById("fzs"+S.a),fb=document.getElementById("fzfb");if(S.done)return;S.done=1;
 if(g)g.classList.add("good");const p=fzPh(FZ.t,S.a,FZ.lang);
 if(i===S.a){try{sOK();}catch(e){}if(fb){fb.className="fzfb good";fb.innerHTML="¡Perfecto! Ahora dilo en voz alta: «"+esc(p.tx)+"» (se dice «"+esc(p.say)+"»)";}}
 else{if(b)b.classList.add("bad");try{sNO();}catch(e){}if(fb){fb.className="fzfb bad";fb.innerHTML="La que encaja es «"+esc(p.tx)+"»: "+esc(p.es)+".";}}
 fzSay(p.tx);setTimeout(function(){const f=document.getElementById("fzfb");if(f)f.insertAdjacentHTML("afterend",'<button class="kbtn green" style="margin-top:10px" onclick="fzScene('+(S.n+1)+')">Seguir ▶</button>');},500);}
/* reto: oír y escoger */
function fzQuizStart(){const t=FZ.t,idx=shuffled(t.f.map(function(_,i){return i;})).slice(0,Math.min(5,t.f.length));FZ.quiz={L:idx,k:0,ok:0};fzQuiz();}
function fzQuiz(){const Q=FZ.quiz,t=FZ.t;if(Q.k>=Q.L.length)return fzEnd();const i=Q.L[Q.k],ph=fzPh(t,i,FZ.lang),mode=Q.k%2;
 const O=shuffled([i].concat(shuffled(t.f.map(function(_,j){return j;}).filter(function(j){return j!==i;})).slice(0,2)));Q.cur=i;Q.lock=0;
 render(topbar("screenFrases()")+'<div class="fz"><h2>🏆 Reto: '+esc(t.nm)+'</h2>'+fzDots(Q.L.length,Q.k)+'<div class="fzcard">'
  +(mode?'<div class="big">'+ph.ic+'</div><p class="fzes">¿Cómo se dice «'+esc(ph.es)+'»?</p>':'<div class="big">🎧</div><p class="fzes">Escucha. ¿Qué quiere decir?</p><button class="kbtn blue" onclick="fzSay(fzPh(FZ.t,FZ.quiz.cur,FZ.lang).tx)">🔊 Otra vez</button>')
  +'<div class="fzopts">'+O.map(function(j){const p=fzPh(t,j,FZ.lang);return '<button id="fzq'+j+'" onclick="fzQAns('+j+')">'+(mode?esc(p.tx):p.ic+' '+esc(p.es))+'</button>';}).join("")+'</div><div class="fzfb" id="fzfb"></div></div></div>');
 if(!mode)setTimeout(function(){fzSay(ph.tx);},350);}
function fzQAns(j){const Q=FZ.quiz;if(Q.lock)return;Q.lock=1;const ok=j===Q.cur,ph=fzPh(FZ.t,Q.cur,FZ.lang),st=fzSt();
 const g=document.getElementById("fzq"+Q.cur),b=document.getElementById("fzq"+j),fb=document.getElementById("fzfb");if(g)g.classList.add("good");
 try{recordAnswer(FZ.lang==="de"?"Alemán":"Inglés",ok,0);}catch(e){}
 if(ok){Q.ok++;try{sOK();}catch(e){}if(fb){fb.className="fzfb good";fb.textContent="¡Correcto! «"+ph.tx+"» se dice «"+ph.say+"».";}}
 else{const k=FZ.lang+":"+FZ.t.id+":"+Q.cur;st.miss[k]=(st.miss[k]||0)+1;save();if(b)b.classList.add("bad");try{sNO();}catch(e){}if(fb){fb.className="fzfb bad";fb.textContent="Era «"+ph.tx+"»: "+ph.es+". Se dice «"+ph.say+"».";}}
 fzSay(ph.tx);setTimeout(function(){Q.k++;fzQuiz();},ok?1700:3200);}
function fzEnd(){const Q=FZ.quiz,st=fzSt(),n=Q.L.length,stars=Q.ok===n?3:Q.ok>=n-1?2:Q.ok>=Math.ceil(n/2)?1:0,old=st[FZ.lang][FZ.t.id]||0,coins=stars>old?(stars-old)*2:0;
 if(stars>old)st[FZ.lang][FZ.t.id]=stars;if(coins)prof().coins=(prof().coins||0)+coins;save();if(stars>=2){try{sWIN();confetti();}catch(e){}}
 render(topbar("screenFrases()")+'<div class="fz"><h2>'+(stars?"¡Lo lograste!":"¡Casi!")+'</h2><div class="fzcard"><div class="big">'+(stars?"⭐".repeat(stars):"💪")+'</div>'
  +'<p class="fzes">Acertaste '+Q.ok+' de '+n+'.'+(coins?' Ganaste '+coins+' 🪙.':'')+'</p>'
  +'<div class="fzbtns"><button class="kbtn yellow" onclick="fzOpen(\''+FZ.t.id+'\')">🔁 Repasar frases</button><button class="kbtn green" onclick="screenFrases()">Otro tema ▶</button></div></div></div>');}
