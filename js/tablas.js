"use strict";
/* ============ CENTRO DE LAS TABLAS (aprender a multiplicar, una tabla a la vez) ============
   Pedido (28-dic-2026, Katerine): «El niño todavía no se sabe completa la tabla de multiplicar.
   Vamos por el 4, entonces toca ir también a un centro de aprendizaje». Aquí se ENSEÑA cada tabla
   desde el 4: se ve con grupos de puntos, se cuenta de n en n, se aprende un truco, se practica con
   pizarra y se gana la medalla de esa tabla (9 de 10 bien). Al ganarla se abre la siguiente.
   La Isla Brillante (Búho, Astrónoma Nova y retos de la tienda) solo pregunta las tablas ganadas y
   la que está aprendiendo (tbAllowed).
   Datos: p.tbl = {ok:[tablas ganadas], cur:tabla que aprende, st:{n:{ver,prac,best}}}.
   Se empieza con el 2 y el 3 ganados y el 4 como tabla actual. */
const TB_FIRST=4,TB_MAX=10;
const TB_COL={2:"#F472B6",3:"#FB923C",4:"#22C55E",5:"#3B82F6",6:"#A855F7",7:"#EF4444",8:"#14B8A6",9:"#EAB308",10:"#6366F1"};
const TB_TRICK={
 2:"La tabla del 2 es el doble: 7 × 2 es 7 + 7.",
 3:"La tabla del 3 es el doble y uno más: 3 × 6 es 6 + 6 + 6.",
 4:"La tabla del 4 es el doble del doble. Para 4 × 6: el doble de 6 es 12, y el doble de 12 es 24.",
 5:"En la tabla del 5 los resultados terminan en 0 o en 5, como los minutos del reloj: 5, 10, 15, 20…",
 6:"La tabla del 6 es la del 5 y un grupo más. Para 6 × 7: 5 × 7 = 35, y 35 + 7 = 42.",
 7:"La tabla del 7 es la del 5 más la del 2. Para 7 × 4: 5 × 4 = 20 y 2 × 4 = 8, y 20 + 8 = 28.",
 8:"La tabla del 8 es el doble de la del 4. Para 8 × 3: 4 × 3 = 12, y el doble de 12 es 24.",
 9:"En la tabla del 9, las dos cifras del resultado suman 9: 9 × 3 = 27, y 2 + 7 = 9. Y la primera cifra es una menos: 9 × 3 empieza por 2.",
 10:"En la tabla del 10 pones un cero al final: 10 × 6 = 60."};
let TB={};
function tbSt(){const p=prof();if(!p.tbl||typeof p.tbl!=="object")p.tbl={ok:[2,3],cur:TB_FIRST,st:{}};const t=p.tbl;
 if(!Array.isArray(t.ok))t.ok=[2,3];if(!t.st)t.st={};
 if(!t.cur||t.ok.indexOf(t.cur)>=0)t.cur=tbNextCur(t);return t;}
function tbNextCur(t){for(let n=TB_FIRST;n<=TB_MAX;n++)if(t.ok.indexOf(n)<0)return n;for(let n=2;n<TB_FIRST;n++)if(t.ok.indexOf(n)<0)return n;return 0;}
/* tablas que ya se pueden preguntar fuera del centro: las ganadas y la que está aprendiendo */
function tbAllowed(){const t=tbSt(),A=t.ok.slice();if(t.cur&&A.indexOf(t.cur)<0)A.push(t.cur);return A.sort(function(a,b){return a-b;});}
/* una tabla para preguntar: la mitad de las veces, la que está aprendiendo */
function tbPickTable(){const t=tbSt(),A=tbAllowed();if(t.cur&&Math.random()<.5)return t.cur;return pick(A);}
/* ¿esta pregunta usa solo tablas permitidas? (busca «a × b» en el texto) */
function tbTextOK(txt){const A=tbAllowed(),re=/(\d+)\s*[×xX✕*]\s*(\d+)/g;let m;txt=String(txt||"");
 while((m=re.exec(txt))){const a=+m[1],b=+m[2];if(a<=1||b<=1)continue;if(A.indexOf(a)<0&&A.indexOf(b)<0)return false;}return true;}
function tbStN(n){const t=tbSt();return t.st[n]||(t.st[n]={ver:0,prac:0,best:0});}

/* ---------- dibujo: k grupos de n puntos ---------- */
function tbArray(n,k,opt){opt=opt||{};const col=TB_COL[n]||"#22C55E",per=k<=5?k:Math.ceil(k/2),rows=Math.ceil(k/per),cols=Math.min(n,5),drow=Math.ceil(n/cols);
 const gw=cols*14+12,gh=drow*14+12,W=per*(gw+8),H=rows*(gh+8);let s='<svg class="tbarr" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+k+' grupos de '+n+'">';
 for(let g=0;g<k;g++){const gx=(g%per)*(gw+8)+4,gy=Math.floor(g/per)*(gh+8)+4,on=opt.upto==null||g<opt.upto;
  s+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="10" fill="'+(on?col+"22":"#F1F5F9")+'" stroke="'+(on?col:"#CBD5E1")+'" stroke-width="2"/>';
  for(let d=0;d<n;d++){const cx=gx+12+(d%cols)*14,cy=gy+12+Math.floor(d/cols)*14;s+='<circle class="tbdot" style="animation-delay:'+(opt.anim?(g*.12+d*.02).toFixed(2):0)+'s" cx="'+cx+'" cy="'+cy+'" r="5.2" fill="'+(on?col:"#CBD5E1")+'"/>';}
  if(opt.sum&&on)s+='<text x="'+(gx+gw/2)+'" y="'+(gy+gh+1)+'" font-size="9" text-anchor="middle" fill="#1E2A4A" font-weight="700" dy="-2"></text>';}
 return s+'</svg>';}
function tbSkip(n,k){let s='<div class="tbskip">';for(let i=1;i<=k;i++)s+='<span style="animation-delay:'+(i*.12).toFixed(2)+'s">'+n*i+'</span>';return s+'</div>';}
function tbSay(t){try{speakES(t);}catch(e){}}

/* ---------- pantalla principal ---------- */
function screenTablas(back){setTheme("kid");if(typeof stopGames==="function")stopGames();if(back)TB.back=back;const t=tbSt(),bk=TB.back||"screenKidMap()";
 let g='<div class="tbgrid">';
 for(let n=2;n<=TB_MAX;n++){const ok=t.ok.indexOf(n)>=0,cur=n===t.cur,st=tbStN(n);
  g+='<button class="tbchip'+(ok?" ok":cur?" cur":" lock")+'" style="--c:'+TB_COL[n]+'" '+(ok||cur?'onclick="tbTable('+n+')"':'onclick="tbLocked('+n+')"')+'><b>'+n+'</b><small>'+(ok?"🏅 Ganada":cur?"⭐ Aprendiendo":"🔒")+'</small>'+(cur&&st.prac?'<i style="width:'+Math.min(100,st.prac*20)+'%"></i>':'')+'</button>';}
 g+='</div>';
 render(topbar(bk)+subHeader("✖️ Centro de las tablas")
  +'<div class="card tbhero"><div class="tbhl"><b>Ahora aprendes la tabla del '+t.cur+'</b><span>Mírala con grupos, practica con la pizarra y gana la medalla. Así se abre la siguiente.</span></div>'+(t.cur?tbArray(t.cur,3,{anim:1}):"")+'</div>'
  +(t.cur?'<button class="kbtn green" onclick="tbTable('+t.cur+')">⭐ Seguir con la tabla del '+t.cur+'</button>':'<div class="card center"><b>¡Ganaste todas las tablas! 🏆</b></div>')
  +g
  +(t.ok.length>1?'<button class="kbtn white" onclick="tbMix()">🔁 Repasar las tablas ganadas</button>':''));}
function tbLocked(n){const t=tbSt();toast("Primero gana la medalla de la tabla del "+t.cur+" 🏅",false,1800);}

function tbTable(n){const t=tbSt(),st=tbStN(n),ok=t.ok.indexOf(n)>=0;TB.n=n;
 render(topbar("screenTablas()")+subHeader("Tabla del "+n)
  +'<div class="card tbcard" style="--c:'+TB_COL[n]+'">'+tbArray(n,4,{anim:1})+'<p class="center" style="margin:8px 0 0"><b>'+n+' × 4</b> es <b>4 grupos de '+n+'</b>: '+[1,2,3,4].map(function(i){return n*i;}).join(", ")+'.</p></div>'
  +'<button class="kbtn blue" onclick="tbLearn('+n+',1)">👀 1. Aprende la tabla'+(st.ver?" ✔":"")+'</button>'
  +'<button class="kbtn yellow" onclick="tbPractice('+n+')">✏️ 2. Practica con pizarra'+(st.prac?" ("+st.prac+")":"")+'</button>'
  +'<button class="kbtn '+(ok?"white":"red")+'" onclick="tbTest('+n+')">🏅 3. '+(ok?"Medalla ganada: repetir la prueba":"Prueba de la medalla (9 de 10)")+(st.best?" · mejor: "+st.best+"/10":"")+'</button>'
  +'<div class="card tbtrick"><b>💡 El truco</b><span>'+esc(TB_TRICK[n]||"")+'</span><button class="speaker small" onclick="tbSay(TB_TRICK['+n+'])">🔊</button></div>');}

/* ---------- 1. aprender: de 1 en 1 hasta 10 grupos ---------- */
function tbLearn(n,k){TB.n=n;TB.k=k;const r=n*k;
 render(topbar("tbTable("+n+")")+subHeader("Tabla del "+n+" · "+k+" de 10")
  +'<div class="card tbcard" style="--c:'+TB_COL[n]+'"><div class="tbeq">'+n+' × '+k+' = <span id="tbres" class="tbq">?</span></div>'
  +'<p class="center tbsub">'+k+(k===1?" grupo":" grupos")+' de '+n+'</p>'+tbArray(n,k,{anim:1})
  +'<div id="tbcount"></div></div>'
  +'<div class="tbrow"><button class="kbtn yellow" onclick="tbCount()">🔢 Contar de '+n+' en '+n+'</button><button class="kbtn white" onclick="openBoard({q:\''+k+(k===1?' grupo':' grupos')+' de '+n+'\'})">✏️ Pizarra</button></div>'
  +'<div class="tbrow">'+(k>1?'<button class="kbtn white" onclick="tbLearn('+n+','+(k-1)+')">← Atrás</button>':'')+(k<10?'<button class="kbtn blue" onclick="tbLearn('+n+','+(k+1)+')">Siguiente →</button>':'<button class="kbtn green" onclick="tbLearnEnd('+n+')">¡Terminé! ✔</button>')+'</div>'
  +tbListHTML(n,k));
 tbSay(n+" por "+k+". "+(k===1?"Un grupo":k+" grupos")+" de "+n+". Toca contar.");}
function tbCount(){const n=TB.n,k=TB.k,e=document.getElementById("tbcount"),r=document.getElementById("tbres");if(!e)return;e.innerHTML=tbSkip(n,k);if(r){r.textContent=n*k;r.className="tbq on";}
 const L=[];for(let i=1;i<=k;i++)L.push(n*i);tbSay(L.join(", ")+". "+n+" por "+k+" es "+n*k+".");}
function tbListHTML(n,k){let s='<div class="card tblist"><b>La tabla del '+n+'</b><div>';for(let i=1;i<=10;i++)s+='<span class="'+(i<=k?"on":"")+(i===k?" now":"")+'">'+n+' × '+i+' = '+(i<=k?n*i:"…")+'</span>';return s+'</div></div>';}
function tbLearnEnd(n){const st=tbStN(n);st.ver=1;save();sWIN();
 render(topbar("tbTable("+n+")")+subHeader("¡Ya viste la tabla del "+n+"!")
  +tbListHTML(n,10)+'<div class="card tbtrick"><b>💡 El truco</b><span>'+esc(TB_TRICK[n]||"")+'</span></div>'
  +'<button class="kbtn yellow" onclick="tbPractice('+n+')">✏️ Ahora a practicar</button>');tbSay("¡Muy bien! "+(TB_TRICK[n]||""));}

/* ---------- 2. practicar (con ayudas) y 3. prueba de la medalla ---------- */
function tbOrder(n,mode){if(mode==="mix"){const A=tbSt().ok.slice(),Q=[];for(let i=0;i<10;i++)Q.push([pick(A),1+Math.floor(Math.random()*10)]);return Q;}
 const ks=[1,2,3,4,5,6,7,8,9,10];if(mode==="test")return shuffled(ks).map(function(k){return[n,k];});
 return ks.slice(0,4).concat(shuffled(ks.slice(4))).map(function(k){return[n,k];});}
function tbPractice(n){TB.run={mode:"prac",n:n,Q:tbOrder(n,"prac"),i:0,ok:0,t0:Date.now()};tbAsk();}
function tbTest(n){TB.run={mode:"test",n:n,Q:tbOrder(n,"test"),i:0,ok:0,t0:Date.now()};tbAsk();}
function tbMix(){TB.run={mode:"mix",n:0,Q:tbOrder(0,"mix"),i:0,ok:0,t0:Date.now()};tbAsk();}
function tbAsk(){const R=TB.run,q=R.Q[R.i],n=q[0],k=q[1];R.typed="";R.lock=false;R.help=false;R.qt=Date.now();
 const title=R.mode==="test"?"🏅 Prueba: tabla del "+n:R.mode==="mix"?"🔁 Repaso":"✏️ Practica: tabla del "+n;
 render(topbar(R.mode==="mix"?"screenTablas()":"tbTable("+n+")")+subHeader(title)
  +'<div class="tbprog"><i style="width:'+(R.i*10)+'%"></i></div><p class="center tbsub">Pregunta '+(R.i+1)+' de 10 · '+R.ok+' bien</p>'
  +'<div class="card tbcard" style="--c:'+TB_COL[n]+'"><div class="tbeq">'+n+' × '+k+' = <span class="tbq" id="tbin">?</span></div><div id="tbhelp"></div></div>'
  +'<div class="tbrow"><button class="kbtn white" onclick="openBoard({q:\''+k+(k===1?' grupo':' grupos')+' de '+n+'\'})">✏️ Pizarra</button>'+(R.mode!=="test"?'<button class="kbtn white" onclick="tbHelp()">💡 Ver los grupos</button>':'')+'<button class="kbtn white" onclick="tbSay(\''+n+' por '+k+'\')">🔊</button></div>'
  +'<div class="xpkeys">'+[1,2,3,4,5,6,7,8,9].map(function(d){return '<button onclick="tbKey('+d+')">'+d+'</button>';}).join("")+'<button onclick="tbKey(-1)" aria-label="Borrar">⌫</button><button onclick="tbKey(0)">0</button><button class="ok" onclick="tbOk()" aria-label="Listo">✔</button></div><div id="tbfb" role="status"></div>');
 tbSay(n+" por "+k);}
function tbHelp(){const R=TB.run,q=R.Q[R.i],e=document.getElementById("tbhelp");if(!e)return;R.help=true;e.innerHTML='<p class="center tbsub">'+q[1]+(q[1]===1?" grupo":" grupos")+' de '+q[0]+'</p>'+tbArray(q[0],q[1],{anim:1});}
function tbKey(d){const R=TB.run;if(!R||R.lock)return;if(d<0)R.typed=R.typed.slice(0,-1);else if(R.typed.length<3)R.typed+=String(d);const e=document.getElementById("tbin");if(e)e.textContent=R.typed||"?";}
function tbOk(){const R=TB.run;if(!R||R.lock)return;if(!R.typed){toast("Escribe tu respuesta con los números",false,1300);return;}R.lock=true;
 const q=R.Q[R.i],n=q[0],k=q[1],ok=+R.typed===n*k,fb=document.getElementById("tbfb"),e=document.getElementById("tbin");
 try{recordAnswer("Matemática",ok,Math.round((Date.now()-R.qt)/1000));}catch(x){}
 if(e)e.className="tbq on "+(ok?"good":"bad");
 if(ok){R.ok++;sOK();if(fb)fb.innerHTML='<div class="xpfb good">'+pick(["¡Correcto! ⭐","¡Muy bien! 🎯","¡Eso es! 💪","¡Genial! ✨"])+'</div>';setTimeout(tbNext,900);}
 else{sNO();if(fb)fb.innerHTML='<div class="xpfb bad">'+n+' × '+k+' = <b>'+n*k+'</b><br><small>'+k+' grupos de '+n+': '+(function(){const L=[];for(let i=1;i<=k;i++)L.push(n*i);return L.join(", ");})()+'</small></div>'+tbArray(n,k)+'<button class="kbtn white" onclick="tbNext()">Entendido ▶</button>';
  tbSay(n+" por "+k+" es "+n*k);}}
function tbNext(){const R=TB.run;if(!R)return;R.i++;if(R.i<R.Q.length)return tbAsk();tbEnd();}
function tbEnd(){const R=TB.run,t=tbSt(),n=R.n,p=prof();let msg="",win=false;
 if(R.mode==="prac"){const st=tbStN(n);st.prac=(st.prac||0)+1;p.coins+=2;msg=R.ok>=9?"¡Ya estás listo para la prueba de la medalla!":"Practica otra vez o mira los grupos para aprenderla mejor.";}
 else if(R.mode==="test"){const st=tbStN(n);st.best=Math.max(st.best||0,R.ok);
  if(R.ok>=9&&t.ok.indexOf(n)<0){t.ok.push(n);t.ok.sort(function(a,b){return a-b;});t.cur=tbNextCur(t);p.coins+=10;win=true;msg="¡Ganaste la medalla de la tabla del "+n+"! "+(t.cur?"Ahora se abre la tabla del "+t.cur+".":"¡Ya tienes todas!");}
  else if(R.ok>=9)msg="¡Otra vez 9 o más! Esta tabla ya es tuya.";
  else msg="Necesitas 9 de 10 para la medalla. Practica un poco más y vuelve a intentarlo.";}
 else{p.coins+=2;msg="¡Buen repaso!";}
 save();if(win||R.ok>=9){sWIN();confetti(win?40:20);}
 render(topbar(R.mode==="mix"?"screenTablas()":"tbTable("+(n||t.cur)+")")+subHeader(win?"🏅 ¡Medalla!":"Resultado")
  +'<div class="card center tbcard"><div class="tbeq">'+R.ok+' de 10</div><p>'+esc(msg)+'</p><p class="tbsub">+'+(win?10:2)+' 🪙</p></div>'
  +(R.mode==="test"&&!win&&R.ok<9?'<button class="kbtn yellow" onclick="tbPractice('+n+')">✏️ Practicar</button>':'')
  +(win&&t.cur?'<button class="kbtn green" onclick="tbTable('+t.cur+')">⭐ Ir a la tabla del '+t.cur+'</button>':'')
  +'<button class="kbtn white" onclick="screenTablas()">Volver al centro</button>');tbSay(msg);TB.run=null;}
