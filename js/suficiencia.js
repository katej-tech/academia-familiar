"use strict";
/* ============ EXAMEN DE SUFICIENCIA Y SEGUIMIENTO (sx / SX) ============
   Lo ÚNICO que confirma un nivel de idioma. Escucha + lectura + uso del idioma por nivel; habla al final, solo como orientación
   (el micrófono se equivoca y no sería justo que decidiera). Sube de nivel en nivel y para donde ya no se aprueba.
   Un nivel se aprueba con 70 % en total y mínimo 60 % en escucha y 60 % en lectura.
   Datos: p.sx[idioma] = {h:{t…:examen}, k:{t…:control semanal}} (cada ficha tiene su clave: dos aparatos nunca se pisan).
   p.sxc[idioma] = permiso del padre para repetir antes (solo lo escribe el panel). El examen a medias vive en este aparato (af-sx). */
const SX_DIAS=14,SX_SEM=7,SX_NM={P:"Pre-A1","0":"Antes de A1"},SX_SK={l:["👂","Escucha"],r:["📖","Lectura"],g:["✍️","Uso del idioma"],s:["🎤","Habla"]};
const SX_LG={en:["inglés","🇬🇧"],de:["alemán","🇩🇪"],pt:["portugués","🇧🇷"],it:["italiano","🇮🇹"]};
const SX_SON={en:["seven","green","water"],de:["sieben","grün","Wasser"],pt:["sete","verde","água"],it:["sette","verde","acqua"]};
function sxNino(p){return ((p||prof()).type||"kid")==="kid";}
function sxIds(lg,p){return sxNino(p)?["P","A1"]:Object.keys(SX_B[lg]);}
function sxSt(lg,p){p=p||prof();if(!p.sx)p.sx={};const s=p.sx[lg]=p.sx[lg]||{};if(!s.h)s.h={};if(!s.k)s.k={};return s;}
function sxVer(lg,p,k){const o=(((p||prof()).sx||{})[lg]||{})[k]||{};return Object.keys(o).map(function(i){return o[i];}).filter(function(x){return x&&x.t;}).sort(function(a,b){return a.t-b.t;});}
function sxEx(lg,p){return sxVer(lg,p,"h");}
/* nivel confirmado: posición en sxIds, -1 si presentó y no alcanzó el primero, null si no ha presentado. No baja */
function sxIdx(lg,p){const H=sxEx(lg,p),I=sxIds(lg,p);if(!H.length)return null;return Math.max.apply(null,H.map(function(x){return x.lv==="P"&&I[0]!=="P"?-1:I.indexOf(x.lv);}));}
function sxLvl(lg,p){const i=sxIdx(lg,p);return i==null?null:i<0?"0":sxIds(lg,p)[i];}
function sxN(id){return SX_NM[id]||id;}
/* el nivel que está estudiando: el que sigue del confirmado */
function sxMeta(lg,p){const I=sxIds(lg,p),i=sxIdx(lg,p);return I[Math.min(I.length-1,(i==null?-1:i)+1)];}
function sxFecha(t){const d=new Date(t);return d.getDate()+" de "+["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][d.getMonth()];}
/* cuándo puede repetir: 0 = ya */
function sxEspera(lg,p){p=p||prof();const H=sxEx(lg,p),u=H[H.length-1];if(!u||((p.sxc||{})[lg]||0)>u.t)return 0;const t=u.t+SX_DIAS*864e5;return t>Date.now()?t:0;}
function sxTope(lg,p){const i=sxIdx(lg,p);return i!=null&&i>=sxIds(lg,p).length-1;}
/* listo para el siguiente: tres controles seguidos del nivel con 80 % o más */
function sxListo(lg,p){const m=sxMeta(lg,p),K=sxVer(lg,p,"k").filter(function(x){return x.lv===m;}).slice(-3);return K.length===3&&K.every(function(x){return (x.l+x.r)/2>=80;});}
function sxTocaSem(lg,p){if(sxNino(p)||sxIdx(lg,p)==null)return false;const K=sxVer(lg,p,"k"),E=sxEx(lg,p),u=Math.max(K.length?K[K.length-1].t:0,E.length?E[E.length-1].t:0);return Date.now()-u>=(SX_SEM*864e5-36e5*6);}

/* ---------- voces: un hombre y una mujer si el aparato las tiene; si no, cambia el tono ---------- */
function sxVoz(m){const pre=agDe()?AG_LG:"en",L=VOICES.filter(function(v){return new RegExp("^"+pre,"i").test(v.lang);}),H=/\b(male|david|mark|guy|daniel|alex|james|ryan|brian|eric|stefan|conrad|killian|antonio|daniel|diego|giuseppe|luca|fred|george)\b/i,b=agDe()?pickVoiceFor(AG_LG):pickEnVoice();
 if(m){const h=L.find(function(v){return H.test(v.name)&&!/female/i.test(v.name);});return h?{v:h,p:1}:{v:b,p:.72};}
 const f=b&&H.test(b.name)&&!/female/i.test(b.name)?L.find(function(v){return !H.test(v.name)||/female/i.test(v.name);}):b;return{v:f||b,p:f||!b?1.05:1.35};}
function sxTurnos(au,r){return String(au).split("|").map(function(t){const m=t.match(/^\s*([MW]):\s*/);return["en",m?t.slice(m[0].length):t,r,{m:!!m&&m[1]==="M"}];});}
function sxGuion(au){return String(au).split("|").map(function(t){return esc(t.replace(/^\s*M:\s*/,"👨 ").replace(/^\s*W:\s*/,"👩 "));}).join("<br>");}
function sxHayVoz(){return !!(agDe()?pickVoiceFor(AG_LG):pickEnVoice())||!!S.geminiKey;}
function sxRate(lv){return sxNino()?.7:{A1:.8,A2:.88,B1:.95,B2:1}[lv]||.85;}

/* ---------- armar las páginas de un nivel ---------- */
function sxQ(q){return{q:q[0],o:shuffled(q[1]),c:q[1][0]};}
function sxPag(k,cab,Q,lv){return{k:k,cab:cab||"",Q:Q.map(sxQ),lv:lv,pl:0};}
function sxFormas(lg,lv){const F=SX_B[lg][lv].slice(),K=typeof AG_PK!=="undefined"&&AG_PK[lg];if(K&&K.ex&&K.ex[lv]){const e=K.ex[lv];F.push({l:e.l.map(function(x){return[x[0],[x[1],x[2]]];}),r:[[e.r[0]].concat(e.r[1])],u:(K.bank[lv]||[]).slice(0,5).map(function(b){return[b.q,[b.ops[b.a]].concat(b.ops.filter(function(_,i){return i!==b.a;}))];}),s:e.s});}return F;}
function sxNivel(lg,lv,vez){if(sxNino()){const B=SX_KID[lv],n=function(L,c){const s=(vez*c)%L.length;return shuffled(L.slice(s).concat(L.slice(0,s)).slice(0,c));},un=function(k,x){return sxPag(k,x[0],[["",x[x.length-1]]],lv);};
  if(lv==="P")return n(B.l,6).map(function(x){return un("l",x);}).concat(n(B.r,5).map(function(x){return un("r",x);}));
  return n(B.l,4).map(function(x){return sxPag("l",x[0],[[x[1],x[2]]],lv);}).concat(n(B.r,2).map(function(x){return sxPag("r",x[0],x.slice(1),lv);}));}
 const F=sxFormas(lg,lv),f=F[vez%F.length];return f.l.map(function(x){return sxPag("l",x[0],x.slice(1),lv);}).concat(f.r.map(function(x){return sxPag("r",x[0],x.slice(1),lv);}),[sxPag("g","",f.u,lv)]);}
function sxFrases(lg,lv,vez){if(sxNino())return SX_KID.s.slice();const F=sxFormas(lg,lv);return F[vez%F.length].s.slice();}

/* ---------- centro: mi nivel ---------- */
let SXX=null;
function sxAtras(){return sxNino()?"screenEnglishHub()":profType()==="adulto"?"screenAgentTalk()":"screenEnglishApp()";}
function sxGuarda(){try{localStorage.setItem("af-sx",JSON.stringify(SXX));}catch(e){}}
function sxBorra(){try{localStorage.removeItem("af-sx");}catch(e){}}
function sxMedias(lg){try{const x=JSON.parse(localStorage.getItem("af-sx")||"null");return x&&x.pid===current.profile&&x.lg===lg&&Date.now()-x.t0<864e5?x:null;}catch(e){return null;}}
function screenSx(lg){lg=SX_B[lg]?lg:"en";if(lg!=="en"&&profType()!=="adulto")lg="en";if(profType()==="adulto")agSetLang(lg);agTheme();if(typeof stopGames==="function")stopGames();agMicStop();agHush();SXX=null;
 const kid=sxNino(),teen=!kid,H=sxEx(lg),u=H[H.length-1],w=sxEspera(lg),md=sxMedias(lg),K=sxVer(lg,null,"k").slice(-6).reverse(),nm=SX_LG[lg][0],lis=!sxTope(lg);
 const row=function(on,ic,t,s,m){return '<button class="agrow'+(m?" main":"")+'" onclick="'+on+'"><span class="i">'+ic+'</span><span><b>'+t+'</b><small>'+s+'</small></span><span class="g">›</span></button>';};
 let h=topbar(sxAtras())+'<h2 style="margin-bottom:10px">'+SX_LG[lg][1]+' Mi nivel de '+nm+'</h2><canvas id="sxCv" class="sxcv" role="img"></canvas>';
 if(md)h+=row("sxSigue('"+lg+"')","⏯️","Seguir el examen","Quedó a medias. Tienes hasta mañana a esta hora.",1);
 else if(!u)h+=row("sxIntro('"+lg+"')","🏅","Presentar el examen",kid?"Oír, leer y tocar. Unos 8 minutos":"Escucha, lectura y uso del idioma. Unos 10 minutos por nivel",1);
 else if(lis&&!w)h+=row("sxIntro('"+lg+"')","🏅","Presentar "+sxN(sxMeta(lg)),sxListo(lg)?"Tus controles dicen que ya puedes":"Ya puedes repetir el examen",sxListo(lg)||kid);
 if(u&&w&&lis)h+='<p class="agnote">Puedes volver a presentar el examen desde el '+sxFecha(w)+'. Mientras tanto, practica: así el resultado muestra lo que aprendiste.</p>';
 if(u&&teen){const t=sxTocaSem(lg);h+=row("sxSem('"+lg+"')","📆",t?"Control de esta semana":"Control semanal","Dos audios y una lectura de "+sxMeta(lg)+", con explicación",t&&!md);}
 if(u){const D=["l","r","g","s"].filter(function(k){return u[k]>=0;}).sort(function(a,b){return u[a]-u[b];})[0];if(D&&u[D]<90)h+=row(sxPract(D,lg),SX_SK[D][0],"Reforzar "+SX_SK[D][1].toLowerCase(),"Fue lo más bajo de tu examen: "+u[D]+" %");}
 if(K.length)h+='<div class="card"><b>Mis controles</b>'+K.map(function(x){return '<div class="agbar"><span>'+sxFecha(x.t)+' · '+x.lv+'</span><i><u style="width:'+Math.round((x.l+x.r)/2)+'%;background:'+sxCol((x.l+x.r)/2)+'"></u></i><b>'+Math.round((x.l+x.r)/2)+'%</b></div>';}).join("")+'<p class="agnote" style="margin-top:8px">Con tres seguidos de 80 % o más estás para presentar '+sxMeta(lg)+'.</p></div>';
 render(h+(kid?'':'<p class="'+(teen?"mut":"")+'" style="font-size:.86rem;line-height:1.5;margin-top:12px">Es una prueba de la academia. Sirve para saber cómo vas; no es un certificado oficial.</p>'));sxPinta(lg);}
function sxCol(v){return v>=80?"#22C55E":v>=60?"#F59E0B":"#EF4444";}
function sxPract(k,lg){const kid=sxNino(),t=profType()==="teen";return kid?"screenSonidos()":k==="l"?"agpEar()":k==="r"?(t?"screenEnglishApp('books')":"agsMenu()"):k==="g"?(lg==="en"?"enhGrammar()":"agdStart('"+AG_PK[lg].gk+"')"):"agpMenu()";}
function sxPinta(lg){const cv=document.getElementById("sxCv");if(!cv)return;const u=sxEx(lg).slice(-1)[0],W=cv.clientWidth||340,K=u?["l","r","g","s"].filter(function(k){return u[k]>=0;}):[],H=u?Math.max(150,46+K.length*30):128,k=Math.min(2,window.devicePixelRatio||1);cv.style.height=H+"px";cv.width=W*k;cv.height=H*k;const c=cv.getContext("2d");c.scale(k,k);
 const lv=sxLvl(lg),g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#1E1B4B");g.addColorStop(1,u?"#0F766E":"#6D28D9");c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle="rgba(255,255,255,.06)";for(let i=0;i<9;i++){c.beginPath();c.arc((i*97)%W,(i*61)%H,14+i*5,0,7);c.fill();}
 const F=function(z,p){return p+" "+z+"px Fredoka,Nunito,sans-serif";};c.textBaseline="middle";c.textAlign="center";const cx=u?78:62,cy=H/2;c.beginPath();c.arc(cx,cy,48,0,7);c.fillStyle="rgba(255,255,255,.12)";c.fill();c.lineWidth=5;c.strokeStyle=u?"#FDE047":"rgba(255,255,255,.45)";c.stroke();
 c.fillStyle="#fff";const t=u?(lv==="0"?"🌱":sxN(lv)):"?";c.font=F(t.length>3?21:38,"700");c.fillText(t,cx,cy-(u?7:0));if(u){c.font=F(12,"600");c.fillStyle="#D1FAE5";c.fillText(lv==="0"?"empezando":"confirmado",cx,cy+22);}
 c.textAlign="left";if(!u){c.fillStyle="#fff";c.font=F(20,"700");c.fillText("Nivel por confirmar",128,cy-14);c.font=F(14,"500");c.fillStyle="#DDD6FE";c.fillText("Lo dice el examen, no un quiz.",128,cy+13);}
 else{const x=146,an=W-x-58;c.fillStyle="#A7F3D0";c.font=F(13,"600");c.fillText("En la parte "+sxN(u.en||u.lv)+" · "+sxFecha(u.t),x,22);K.forEach(function(q,i){const y=50+i*30;c.font=F(13,"600");c.fillStyle="#fff";c.fillText(SX_SK[q][1],x,y-5);c.fillStyle="rgba(255,255,255,.2)";c.fillRect(x,y+5,an,7);c.fillStyle=sxCol(u[q]);c.fillRect(x,y+5,an*u[q]/100,7);c.fillStyle="#fff";c.textAlign="right";c.fillText(u[q]+"%",W-14,y+3);c.textAlign="left";});}
 cv.setAttribute("aria-label",u?"Nivel confirmado: "+sxN(lv)+". "+K.map(function(q){return SX_SK[q][1]+" "+u[q]+" %";}).join(", "):"Nivel por confirmar");}

/* ---------- antes de empezar: reglas y prueba de sonido ---------- */
function sxIntro(lg){agTheme();const kid=sxNino(),i=sxIdx(lg),I=sxIds(lg),a=I[Math.min(I.length-1,(i==null?-1:i)+1)];
 if(!sxHayVoz())return render(topbar("screenSx('"+lg+"')")+'<div class="card" style="line-height:1.6"><h2>🔇 Falta la voz en '+SX_LG[lg][0]+'</h2><p style="margin-top:8px">El examen tiene escucha y este aparato no sabe hablar '+SX_LG[lg][0]+'. En Android: Ajustes → Texto a voz → instalar '+SX_LG[lg][0]+'. En el computador, abre la app con Chrome.</p></div>');
 const B=kid?["Oyes en inglés y tocas el dibujo.","Lees palabras y frases cortas.","Al final dices cuatro palabras.","Hazlo tú, sin ayuda. Si no sabes, sigue."]:["Cada nivel tiene tres audios, dos lecturas y cinco frases. Son unos 10 minutos.","Empieza en "+sxN(a)+" y sube mientras apruebes.","Cada audio se oye máximo dos veces.","Sin traductor ni diccionario: si sales de la app durante el examen, queda anotado.","Si no sabes, déjala en blanco. Adivinar te pondría en un nivel que no es el tuyo."];
 render(topbar("screenSx('"+lg+"')")+'<div class="card" style="line-height:1.55"><h2 style="margin-bottom:8px">🏅 Examen de '+SX_LG[lg][0]+'</h2><ul style="padding-left:20px;margin:0">'+B.map(function(x){return '<li style="margin-bottom:6px">'+x+'</li>';}).join("")+'</ul></div><div class="card"><b>Primero, el sonido</b><p class="agnote" style="margin:6px 0 10px">Oye la palabra y toca la que oíste.</p><button class="'+agBtn("yellow","")+'" style="text-align:center" onclick="sxSon()">🔊 Oír</button><div class="agpair sxson" id="sxSo" hidden></div><div id="agFb"></div></div>');
 SXX={son:rnd(3),lg:lg,mal:0};}
function sxSon(){agSay([["en",SX_SON[SXX.lg][SXX.son],.8]],null,{model:1,force:1});const e=document.getElementById("sxSo");if(e&&e.hidden){e.hidden=false;e.innerHTML=SX_SON[SXX.lg].map(function(w,i){return '<button onclick="sxSonR('+i+')"><b>'+w+'</b></button>';}).join("");}}
function sxSonR(i){const lg=SXX.lg;if(i===SXX.son)return sxEmpieza(lg);SXX.mal++;SXX.son=rnd(3);agtFb('<p class="agnote">'+(SXX.mal>1?"No parece que se oiga bien. Sube el volumen, revisa los audífonos y prueba otra vez.":"No era esa. Toca Oír y prueba de nuevo.")+'</p>');}
function sxEmpieza(lg){const I=sxIds(lg),i=sxIdx(lg),a=Math.min(I.length-1,(i==null?-1:i)+1),v=sxEx(lg).length;SXX={pid:current.profile,lg:lg,i:a,i0:a,vez:v,n:0,P:sxNivel(lg,I[a],v),R:{},W:[],t0:Date.now(),out:0,sp:null};sxGuarda();sxPagina();}
function sxSigue(lg){const x=sxMedias(lg);if(!x)return screenSx(lg);if(profType()==="adulto")agSetLang(lg);SXX=x;x.out++;if(x.sp)sxHabla();else if(x.n>=x.P.length)sxFinNivel();else sxPagina();}
function sxSale(){const lg=SXX&&SXX.lg||"en",s=SXX&&SXX.sem;agCleanup();agMicStop();SXX=null;screenSx(lg);if(!s)toast("Guardado. Puedes seguirlo hasta mañana.",true,2200);}
document.addEventListener("visibilitychange",function(){if(document.hidden&&SXX&&SXX.P&&!SXX.sem){SXX.out++;sxGuarda();}});

/* ---------- una página: un audio o un texto con sus preguntas ---------- */
function sxPagina(){const X=SXX,q=X.P[X.n];if(!q)return X.sem?sxSemFin():sxFinNivel();agTheme();const kid=sxNino(),dib=kid&&q.Q.every(function(z){return !z.q;});
 agtFrame("sxSale()");agOpen("agBox",{ch:agSt().ch,scene:SX_SK[q.k][0],title:(X.sem?"Control ":"Examen ")+sxN(q.lv)+" · "+SX_SK[q.k][1]});AGS.prog=X.n/X.P.length;agMood("calm",0);X.t=Date.now();X.r=q.Q.map(function(z){return z.a==null?-1:z.a;});X.av=0;
 agText(q.k==="l"?(kid?"Oye y toca la respuesta.":"Lee las preguntas. Después oye el audio."):q.k==="r"?(kid?"Lee y toca la respuesta.":"Lee el texto y responde."):"Escoge la palabra que completa cada frase.","es");
 document.getElementById("agCtl").innerHTML=(q.k==="l"?'<button class="agmic" id="sxPl" onclick="sxOir()">'+sxPlTx(q)+'</button>':q.cab?'<div class="agread'+(dib?" sxgr":"")+'" lang="'+X.lg+'">'+esc(q.cab)+'</div>':'')
 +q.Q.map(function(z,j){return '<div class="sxq" id="sxq'+j+'">'+(z.q?'<p class="eqq">'+(q.Q.length>1?(j+1)+". ":"")+esc(z.q).replace(/___/g,'<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')+'</p>':'')+'<div class="'+(z.o.every(sxDib)?"snops":"sxop")+'">'+z.o.map(function(o,i){return '<button id="sxo'+j+'_'+i+'" aria-pressed="false" onclick="sxMarca('+j+','+i+')">'+esc(o)+'</button>';}).join("")+'</div></div>';}).join("")
 +'<div id="sxNo"></div><button class="'+agBtn("green","acc")+'" id="sxOk" style="text-align:center" onclick="sxSeguir()">Siguiente →</button>';
 agHush();if(kid&&q.k==="l")setTimeout(function(){if(SXX===X&&X.P[X.n]===q&&!q.pl)sxOir();},500);}
function sxDib(o){return !/[a-záéíóúñ]{2}/i.test(o);}
function sxPlTx(q){const r=2-q.pl;return '<span>🔊</span> '+(!q.pl?"Oír el audio":r>0?"Oír otra vez (queda 1)":"Ya lo oíste dos veces");}
function sxOir(){const X=SXX,q=X&&X.P[X.n],b=document.getElementById("sxPl");if(!q||q.pl>=2||X.son)return;q.pl++;X.son=1;if(!X.sem)sxGuarda();if(b){b.classList.add("on");b.disabled=true;b.innerHTML="<span>🔊</span> Escucha…";}
 agSay(sxTurnos(q.cab,sxRate(q.lv)),function(){if(SXX!==X)return;X.son=0;if(AGV.sv){q.pl--;if(!X.sem)sxGuarda();toast("La voz no respondió y este intento no cuenta. Prueba otra vez, o sal y sigue más tarde.",false,3200);}const e=document.getElementById("sxPl");if(X.P[X.n]===q&&e){e.classList.remove("on");e.innerHTML=sxPlTx(q);e.disabled=q.pl>=2;}},{model:1,force:1});}
function sxMarca(j,i){const X=SXX;if(!X||X.ver)return;X.r[j]=X.r[j]===i?-1:i;X.P[X.n].Q[j].o.forEach(function(_,k){const b=document.getElementById("sxo"+j+"_"+k);if(b){b.classList.toggle("on",X.r[j]===k);b.setAttribute("aria-pressed",X.r[j]===k?"true":"false");}});X.av=0;const e=document.getElementById("sxNo");if(e)e.innerHTML="";beep([520],.04);}
function sxSeguir(){const X=SXX,q=X&&X.P[X.n];if(!q)return;const e=document.getElementById("sxNo");
 if(X.ver){X.ver=0;X.n++;return sxPagina();}
 if(q.k==="l"&&!q.pl){if(e)e.innerHTML='<p class="agnote">Primero oye el audio.</p>';return;}
 const f=X.r.filter(function(a){return a<0;}).length;if(f&&!X.av){X.av=1;if(e)e.innerHTML='<p class="agnote">Te '+(f===1?"falta 1 respuesta":"faltan "+f+" respuestas")+'. Si no la sabes, toca Siguiente otra vez.</p>';return;}
 agHush();X.son=0;const R=X.R[q.lv]=X.R[q.lv]||{},T=R[q.k]=R[q.k]||{ok:0,n:0},sec=Math.min(60,Math.round((Date.now()-X.t)/1000/q.Q.length));
 q.Q.forEach(function(z,j){const ok=X.r[j]>=0&&z.o[X.r[j]]===z.c;T.n++;if(ok)T.ok++;else X.W.push({k:q.k,lv:q.lv,cab:q.k==="g"?"":q.cab,q:z.q,c:z.c,a:X.r[j]<0?"":z.o[X.r[j]]});recordAnswer(agSubj(),ok,sec);});
 if(X.sem)return sxCorrige(q);X.n++;sxGuarda();sxPagina();}
function sxPct(T){return T&&T.n?Math.round(T.ok/T.n*100):-1;}
function sxAprueba(R){const S=["l","r","g"].map(function(k){return R[k];}).filter(Boolean),o=S.reduce(function(a,x){return a+x.ok;},0),n=S.reduce(function(a,x){return a+x.n;},0);return !!n&&!!R.l&&!!R.r&&o/n>=.7&&R.l.ok/R.l.n>=.6&&R.r.ok/R.r.n>=.6;}
function sxFinNivel(){const X=SXX,I=sxIds(X.lg),lv=I[X.i];if(sxAprueba(X.R[lv]||{})&&X.i+1<I.length){X.i++;X.n=0;X.P=sxNivel(X.lg,I[X.i],X.vez);sxGuarda();agCleanup();agTheme();sWIN();
  return render(topbar("sxSale()")+'<div class="card endcard">'+agPic(agSt().ch,120,0)+'<h2>Vas muy bien</h2><p style="margin-bottom:12px">Pasaste la parte '+sxN(lv)+'. Sigue la de <b>'+sxN(I[X.i])+'</b>, que es un poco más difícil.</p><button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="sxPagina()">Seguir →</button><button class="'+agBtn("white")+'" style="text-align:center" onclick="sxSale()">Descansar y seguir más tarde</button></div>');}
 X.sp={L:sxFrases(X.lg,I[Math.max(0,sxAprueba(X.R[lv]||{})?X.i:X.i-1)],X.vez),i:0,s:0,n:0,tr:0,b:0};if(!micAvailable()){return sxFin();}sxGuarda();sxHabla();}

/* ---------- habla: orientativa ---------- */
function sxHabla(){const X=SXX,s=X.sp,t=s.L[s.i];if(!t)return sxFin();agTheme();agtFrame("sxSale()");agOpen("agBox",{ch:agSt().ch,scene:"🎤",title:"Habla · "+(s.i+1)+" de "+s.L.length});AGS.prog=s.i/s.L.length;agText(t,"en");agHush();
 document.getElementById("agCtl").innerHTML='<p class="agnote">'+(sxNino()?"Di esta palabra en inglés.":"Lee la frase en voz alta. Esta parte no cambia tu nivel.")+' Tienes dos intentos.</p><button class="agmic" id="agMic" onclick="sxMic()"><span>🎤</span> Hablar</button><div class="agtools"><button onclick="sxHablo(null)">'+(s.i?"Saltar esta":"No puedo hablar ahora")+'</button></div>';}
function sxMic(){const X=SXX,s=X.sp;agListen("en-US",function(a){if(SXX!==X)return;const t=s.L[s.i],r=X.lg==="en"&&typeof snOk==="function"?snOk(t,a):agpScore(t,a);s.b=Math.max(s.b,r.pct);s.tr++;if(r.pct>=(sxNino()?100:85)||s.tr>=2)return sxHablo(s.b);agtFb('<p class="agnote">Entendí: «'+esc(r.said)+'». Te queda un intento.</p>');const b=document.getElementById("agMic");if(b){b.classList.remove("on");b.innerHTML="<span>🎤</span> Otra vez";}},function(w){const b=document.getElementById("agMic");if(b){b.classList.remove("on");b.innerHTML="<span>🎤</span> Hablar";}if(w!=="stop")agtFb('<p class="agnote">'+agMicMsg(w)+'</p>');});const b=document.getElementById("agMic");if(b&&AGM.on){b.classList.add("on");b.innerHTML="<span>🔴</span> Te escucho…";}}
function sxHablo(p){const s=SXX.sp;agMicStop();if(p==null&&!s.i)return sxFin();if(p!=null){s.s+=p;s.n++;}s.i++;s.tr=0;s.b=0;sxGuarda();sxHabla();}

/* ---------- resultado ---------- */
function sxFin(){const X=SXX,lg=X.lg,I=sxIds(lg),an=sxIdx(lg),N={};let T={},ul="",al=an==null?-1:an;
 I.forEach(function(lv,i){const R=X.R[lv];if(!R)return;T=R;ul=lv;/* las barras son de la última parte presentada: es la que dice qué falta */let o=0,n=0;["l","r","g"].forEach(function(k){if(R[k]){o+=R[k].ok;n+=R[k].n;}});N[lv]=Math.round(o/n*100);if(sxAprueba(R))al=Math.max(al,i);});
 const lv=al<0?"0":I[al],sube=an==null?al>=0:al>an,s=X.sp,rec={t:Date.now(),d:todayStr(),lv:lv,en:ul,l:sxPct(T.l),r:sxPct(T.r),g:sxPct(T.g),s:s&&s.n?Math.round(s.s/s.n):-1,N:N,m:Math.max(1,Math.round((Date.now()-X.t0)/6e4)),out:X.out,f:X.vez},p=prof();
 sxSt(lg).h["t"+rec.t]=rec;if(lg!=="en"&&AG_PK[lg]){agSt().lv=sxMeta(lg);}p.coins+=sube?50:20;p.xp+=sube?80:30;agStreak();save();sxBorra();const W=X.W;agCleanup();agMicStop();SXX=null;agTheme();if(sube){sWIN();confetti(36);}
 const K=["l","r","g","s"].filter(function(k){return rec[k]>=0;}),D=K.filter(function(k){return k!=="s";}).sort(function(a,b){return rec[a]-rec[b];})[0],kid=sxNino(),I2=Object.keys(N);
 render(topbar("screenSx('"+lg+"')")+'<div class="card endcard">'+agPic(agSt().ch,110,0)+'<h2>'+(lv==="0"?(kid?"¡Ya empezaste!":"Vas camino a A1"):"Tu nivel es "+sxN(lv))+'</h2><p style="margin-bottom:12px">'+(sxTope(lg)?"Es el nivel más alto de este examen.":"Lo que sigue es estudiar "+sxN(sxMeta(lg))+".")+'</p>'
 +'<p class="agnote">Cómo te fue en la parte '+sxN(ul)+':</p>'+K.map(function(k){return '<div class="agbar"><span>'+SX_SK[k][0]+' '+SX_SK[k][1]+'</span><i><u style="width:'+rec[k]+'%;background:'+sxCol(rec[k])+'"></u></i><b>'+rec[k]+'%</b></div>';}).join("")
 +'<p class="agnote" style="margin-top:10px">Por nivel: '+I2.map(function(q){return sxN(q)+' <b>'+N[q]+' %</b>'+(sxAprueba(X.R[q])?" ✓":"");}).join(" · ")+'</p>'
 +(W.length?'<details style="text-align:left;margin:12px 0"><summary style="cursor:pointer;font-weight:700">Ver qué fallé ('+W.length+')</summary>'+W.map(sxError).join("")+'</details>':'')
 +(D&&rec[D]<90?'<button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="'+sxPract(D,lg)+'">Reforzar '+SX_SK[D][1].toLowerCase()+'</button>':'')+'<button class="'+agBtn("white")+'" style="text-align:center" onclick="screenSx(\''+lg+'\')">Ver mi nivel</button></div>');agPortraits();}
function sxError(w){return '<div class="sxer">'+(w.cab?'<p>'+(w.k==="l"?'🔊 '+sxGuion(w.cab):'📖 '+esc(w.cab))+'</p>':'')+(w.q?'<b>'+esc(w.q.replace(/___/g,"____"))+'</b><br>':'')+(w.a?'Marcaste: '+esc(w.a)+'<br>':'')+'✅ '+esc(w.c)+(w.e?'<br><small>'+esc(w.e)+'</small>':'')+'</div>';}

/* ---------- control de la semana: nuevo cada vez con IA; sin IA, del banco de ensayos ---------- */
function sxTxt(x,a,b){return typeof x==="string"&&x.trim().length>=a&&x.length<=b;}
function sxPregOk(z){return !!z&&sxTxt(z.q,4,160)&&Array.isArray(z.ops)&&z.ops.length===3&&z.ops.every(function(o){return sxTxt(o,1,90);})&&new Set(z.ops.map(function(o){return o.trim().toLowerCase();})).size===3;}
function sxDeIA(o,lv){if(!o||!Array.isArray(o.audios)||o.audios.length<2||!o.lectura||!sxTxt(o.lectura.texto,150,1200))return null;const A=o.audios.slice(0,2);if(!A.every(function(a){return sxTxt(a.guion,40,900)&&Array.isArray(a.preguntas)&&a.preguntas.length>=2&&a.preguntas.slice(0,2).every(sxPregOk);})||!Array.isArray(o.lectura.preguntas)||o.lectura.preguntas.length<3||!o.lectura.preguntas.slice(0,3).every(sxPregOk))return null;
 const lim=function(s){return stripHTML(String(s)).trim();},pg=function(k,cab,L){const P=sxPag(k,cab,L.map(function(z){return[lim(z.q),z.ops.map(lim)];}),lv);L.forEach(function(z,i){if(sxTxt(z.porque,3,300))P.Q[i].e=lim(z.porque);});return P;};
 return A.map(function(a){return pg("l",lim(a.guion).replace(/\s*\n+\s*/g,"|"),a.preguntas.slice(0,2));}).concat([pg("r",lim(o.lectura.texto),o.lectura.preguntas.slice(0,3))]);}
function sxBanco(lg,lv){const e=(lg==="en"?AGX:AG_PK[lg].ex)[lv],n=sxVer(lg,null,"k").length%2*2;return[0,1].map(function(i){const x=e.l[(n+i)%e.l.length];return sxPag("l",x[0],[[x[1],x[2]]],lv);}).concat([sxPag("r",e.r[0],shuffled(e.r[1]).slice(0,3),lv)]);}
async function sxSem(lg){if(profType()==="adulto")agSetLang(lg);agTheme();const lv=sxMeta(lg),yo=current.profile;let P=null;render(topbar("screenSx('"+lg+"')")+'<div class="card center" style="padding:40px"><div class="spin" style="font-size:3rem">⏳</div><h2 style="margin-top:10px">Preparando tu control…</h2></div>');const marca=SXX={esp:1};
 if(aiOn()){const L={en:"inglés",de:"alemán",pt:"portugués de Brasil",it:"italiano"}[lg],te=pick(["un viaje corto","una tienda","el clima y un plan que cambia","una receta","un mensaje de voz","una mascota","un deporte","un trabajo","una mudanza","un anuncio en una estación","un cumpleaños","un museo","un curso nuevo","un objeto perdido"]),td=pick(["una carta","un aviso","una historia corta","una noticia curiosa","la descripción de un lugar","un correo"]);
  try{P=sxDeIA(await Promise.race([geminiJSON('Eres examinador de '+L+'. Crea un control de nivel '+lv+' (MCER) para '+(profType()==="teen"?"una estudiante de 15 años":"una persona adulta")+'. Todo en '+L+' de nivel '+lv+', menos "porque", que va en español sencillo. 1) Dos audios sobre '+te+': cada guion de 35 a 70 palabras; si es diálogo, cada turno en su línea empezando por "M: " (hombre) o "W: " (mujer). Dos preguntas por audio. 2) Una lectura de 80 a 130 palabras: '+td+'. Tres preguntas. Reglas: 3 opciones por pregunta y la PRIMERA es la correcta; las malas se mencionan o son creíbles en el texto, pero no se pueden defender; no se responde sin oír o leer; sin marcas ni personas reales; apto para menores. Responde SOLO JSON: {"audios":[{"guion":"…","preguntas":[{"q":"…","ops":["correcta","mala","mala"],"porque":"…"}]}],"lectura":{"texto":"…","preguntas":[{"q":"…","ops":["correcta","mala","mala"],"porque":"…"}]}}'),new Promise(function(_,n){setTimeout(n,25000);})]),lv);}catch(e){}}
 if(SXX!==marca||current.profile!==yo)return;SXX={pid:yo,lg:lg,sem:1,n:0,P:P||sxBanco(lg,lv),R:{},W:[],t0:Date.now(),out:0,lv:lv};sxPagina();}
/* en el control sí se corrige en el momento, con la explicación */
function sxCorrige(q){const X=SXX;X.ver=1;q.Q.forEach(function(z,j){z.o.forEach(function(o,i){const b=document.getElementById("sxo"+j+"_"+i);if(!b)return;b.disabled=true;b.classList.remove("on");if(o===z.c)b.classList.add("ok");else if(i===X.r[j])b.classList.add("no");});if(z.e){const d=document.getElementById("sxq"+j);if(d)d.insertAdjacentHTML("beforeend",'<p class="agnote">💡 '+esc(z.e)+'</p>');}});
 const bien=q.Q.every(function(z,j){return z.o[X.r[j]]===z.c;});agMood(bien?"happy":"calm",0);agText(bien?"¡Todo bien!":"Mira las respuestas marcadas en verde.","es");if(bien)sOK();const e=document.getElementById("sxNo"),b=document.getElementById("sxOk"),pl=document.getElementById("sxPl");
 if(q.k==="l"){if(e)e.innerHTML='<div class="agread"><b>Lo que decía el audio</b><p>'+sxGuion(q.cab)+'</p></div>';if(pl){pl.disabled=false;pl.innerHTML="<span>🔊</span> Oír siguiendo el texto";pl.onclick=function(){agSay(sxTurnos(q.cab,sxRate(q.lv)),null,{model:1,force:1});};}}if(b)b.textContent=X.n+1<X.P.length?"Siguiente →":"Ver mi resultado →";}
function sxSemFin(){const X=SXX,R=X.R[X.lv]||{},lg=X.lg,r={t:Date.now(),d:todayStr(),lv:X.lv,l:Math.max(0,sxPct(R.l)),r:Math.max(0,sxPct(R.r))},m=Math.round((r.l+r.r)/2),p=prof();sxSt(lg).k["t"+r.t]=r;p.coins+=12;p.xp+=25;agStreak();save();agCleanup();SXX=null;agTheme();if(m>=80){sWIN();confetti(20);}
 render(topbar("screenSx('"+lg+"')")+'<div class="card endcard">'+agPic(agSt().ch,110,0)+'<h2>'+m+' %</h2><p style="margin-bottom:12px">'+(sxListo(lg)?"Tres controles seguidos arriba de 80 %. Estás para presentar el examen de "+X.lv+".":m>=80?"Así se ve alguien de "+X.lv+". Repítelo la otra semana.":m>=60?"Vas avanzando en "+X.lv+".":"Todavía cuesta. Refuerza esta semana y lo miramos en la próxima.")+'</p>'+["l","r"].map(function(k){return '<div class="agbar"><span>'+SX_SK[k][0]+' '+SX_SK[k][1]+'</span><i><u style="width:'+r[k]+'%;background:'+sxCol(r[k])+'"></u></i><b>'+r[k]+'%</b></div>';}).join("")+(m<80?'<button class="'+agBtn("green","acc")+'" style="text-align:center;margin-top:12px" onclick="'+sxPract(r.l<=r.r?"l":"r",lg)+'">Reforzar '+SX_SK[r.l<=r.r?"l":"r"][1].toLowerCase()+'</button>':'')+'<button class="'+agBtn("white")+'" style="text-align:center" onclick="screenSx(\''+lg+'\')">Ver mi nivel</button></div>');agPortraits();}

/* ---------- aviso en el inicio de la adolescente ---------- */
function sxHomeHTML(){if(profType()!=="teen")return"";const md=sxMedias("en"),u=sxIdx("en"),b=function(on,ic,t,s){return '<button class="nextstep" style="background:linear-gradient(135deg,#6D28D9,#DB2777)" onclick="'+on+'"><span class="ns-ic">'+ic+'</span><span><b>'+t+'</b><span class="s">'+s+'</span></span><span class="go">▶</span></button>';};
 if(md)return b("screenSx('en')","⏯️","Sigue tu examen de inglés","Quedó a medias");if(u==null)return b("screenSx('en')","🏅","Tu nivel de inglés está por confirmar","Examen con escucha y lectura");
 if(sxListo("en")&&!sxTope("en")&&!sxEspera("en"))return b("screenSx('en')","🏅","Estás para presentar "+sxMeta("en"),"Tus tres últimos controles pasaron de 80 %");if(sxTocaSem("en"))return b("screenSx('en')","📆","Control de inglés de la semana","Dos audios y una lectura · 5 minutos");return"";}

/* ---------- panel de padres ---------- */
function sxPar(x){const p=x.p;if(p.type==="adulto")return"";const kid=sxNino(p),H=sxEx("en",p),u=H[H.length-1],K=sxVer("en",p,"k").slice(-4).reverse(),w=sxEspera("en",p),lv=sxLvl("en",p),sn=p.sn||{},V=p.cefr?(p.cefr.lvl0!=null?p.cefr.lvl0:p.cefr.lvl)||0:0;
 const bar=function(t,v){return '<div class="parbar"><span>'+t+'</span><i><u style="width:'+Math.max(3,v)+'%;background:'+sxCol(v)+'"></u></i><b>'+v+' %</b></div>';};
 let h='<div class="card"><h3>🏅 Nivel de inglés</h3>';
 if(!u)h+='<p style="margin:8px 0"><b>Por confirmar.</b> Todavía no presenta el examen de suficiencia.'+(V>0?' Antes aparecía en '+CEFR[Math.min(3,V)].id+' por un quiz corto, sin escucha ni lectura. Ese quiz ya no sube de nivel.':'')+'</p><p class="mut">Está en '+(kid?'Inglés → Mi nivel de inglés.':'su pantalla de inicio.')+' Pídele que lo haga sin ayuda y con buen volumen.</p>';
 else{h+='<p style="margin:8px 0">'+(lv==="0"?'<b>Todavía no llega a '+(kid?"Pre-A1":"A1")+'.</b>':'<b>'+sxN(lv)+'</b>, confirmado con examen.')+(sxTope("en",p)?'':' Está estudiando '+sxN(sxMeta("en",p))+'.')+'</p><p class="mut" style="margin:4px 0">Cómo le fue en la parte '+sxN(u.en||u.lv)+':</p>'+["l","r","g","s"].filter(function(k){return u[k]>=0;}).map(function(k){return bar(SX_SK[k][0]+" "+SX_SK[k][1]+(k==="s"?"<small>Orientativa</small>":""),u[k]);}).join("")
  +'<p class="mut" style="margin-top:8px">Último examen: '+sxFecha(u.t)+', '+u.m+' min'+(u.out?', salió de la app '+(u.out===1?"1 vez":u.out+" veces"):'')+'.'+(H.length>1?' Ha presentado '+H.length+'.':'')+(sxTope("en",p)?'':w?' Puede repetirlo desde el '+sxFecha(w)+'.':' Ya puede repetirlo.')+'</p>'
  +(w&&!sxTope("en",p)?parBtn("sxParYa('"+x.ref+"')","🔓 Dejar que lo repita ya","ghost"):'');
  if(!kid)h+='<p style="margin:12px 0 4px"><b>Controles semanales</b></p>'+(K.length?K.map(function(c){return bar(sxFecha(c.t)+'<small>'+c.lv+' · escucha '+c.l+' %, lectura '+c.r+' %</small>',Math.round((c.l+c.r)/2));}).join(""):'<p class="mut">Aún no hace el primero. Le aparece en su inicio una semana después del examen.</p>')+(sxListo("en",p)?'<p><b>Ya está para presentar '+sxMeta("en",p)+'.</b></p>':'');}
 if(kid){const q=sn.q||{},n=SN_U.filter(function(z){return q[z.id]&&q[z.id].best>=75;}).length,D=snDebe(p);h+='<p style="margin:12px 0 4px"><b>Pronunciación</b></p><p class="mut">'+(Object.keys(q).length?'Domina '+n+' de '+SN_U.length+' sonidos.'+(D.length?' Le cuesta decir: <b>'+D.slice(0,6).map(esc).join(", ")+'</b>.':''):'Aún no empieza las clases de «Así suena».')+'</p>';}
 if(sn.vz==="no")h+='<div class="agfix"><b>🔇 Su aparato no tiene voz en inglés</b><span>Puede leer las palabras como en español. Instálala en Ajustes → Texto a voz → Inglés (Estados Unidos).</span></div>';
 return h+'</div>';}
function sxParYa(ref){const x=parGet(ref);if(!x)return;if(!x.p.sxc)x.p.sxc={};x.p.sxc.en=Date.now();save();const fin=function(ok){toast(ok?"✓ Ya puede repetir el examen":"No se pudo guardar. Revisa la conexión",ok,2400);screenParentDash();};if(x.uid)afSetMemberCampo(x.uid,"sxc",x.p.sxc,fin);else fin(true);}
