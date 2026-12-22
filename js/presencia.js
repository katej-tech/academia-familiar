"use strict";
/* ============ ¿ESTÁN EN LÍNEA? ============ Katerine lo ve en «Mi perfil» y en el Panel de padres.
   Quien estudia deja una señal: seenAt cada 10 s con la app a la vista (touchDay) y awayAt al salir, cambiar de perfil o apagar la pantalla.
   Quien mira: escucha en vivo los perfiles con cuenta propia; los perfiles de la cuenta de la familia se consultan cada 30 s (ese documento pesa más).
   Cuenta como «en línea» si la señal AVANZA mientras se mira: así no importa que el reloj de la tablet esté mal puesto. Usa las reglas de Firestore que ya existen. */
const PRE={o:{},mem:null,un:null,uid:"",tk:null,at:0,err:""};
function preLeave(){try{const p=current.profile&&S.profiles[current.profile];if(!p||!p.seenAt)return;p.awayAt=Math.max(Date.now(),p.seenAt+1);save();if(typeof afUser==="function"&&afUser()){clearTimeout(afPushT);afPush();}}catch(e){}}
function preBack(){try{if(!current.profile||!prof())return;touchDay();const p=prof();if(p.awayAt>=p.seenAt)p.seenAt=p.awayAt+1;save();}catch(e){}}
document.addEventListener("visibilitychange",function(){if(document.hidden){preLeave();preStop();}else{preBack();if(preSeen())preWatch();}});
window.addEventListener("pagehide",preLeave);

/* ---------- quien mira ---------- */
function preIn(ref,p){const s=p.seenAt||0,w=p.awayAt||0,n=Date.now();let o=PRE.o[ref];if(!o){PRE.o[ref]={max:s,away:w,heard:s&&Math.abs(n-s)<45000?n-Math.max(0,n-s):0};return;}if(s>o.max){o.max=s;o.heard=n;}if(w>o.away)o.away=w;}
function preOn(ref){const o=PRE.o[ref];return !!(o&&o.heard&&o.max>o.away&&Date.now()-o.heard<(ref[0]==="c"?45000:75000));}
function preAgo(ref,p){const o=PRE.o[ref];if(preOn(ref))return{tx:"En línea ahora",c:"#15803D",d:0,on:1};return parAgo(o&&o.max>(p.seenAt||0)?Object.assign({},p,{seenAt:o.max,awayAt:o.away}):p,!!o);}
function preCloud(){return typeof afUser==="function"&&!!afUser()&&!(typeof afMember!=="undefined"&&afMember);}
function preSeen(){return !!document.querySelector("#preBox,[data-pre]");}
function preStop(){if(PRE.un){try{PRE.un();}catch(e){}PRE.un=null;}clearInterval(PRE.tk);PRE.tk=null;PRE.at=0;}
function preWatch(){if(preCloud()){const u=afUser().uid;if(PRE.uid!==u){preStop();PRE.o={};PRE.mem=null;PRE.uid=u;}
  if(!PRE.un){PRE.try=Date.now();PRE.un=afDB.collection("families").doc(u).collection("profiles").onSnapshot(function(qs){const L=[];qs.forEach(function(d){const p=Object.assign({uid:d.id},d.data());L.push(p);preIn("c:"+d.id,p);});PRE.mem=L;PRE.err="";prePaint();},function(){PRE.un=null;PRE.err="No se pudo consultar. Revisa tu conexión.";if(!PRE.mem)PRE.mem=[];prePaint();});}}
 else if(PRE.un){preStop();PRE.mem=null;}
 if(!PRE.tk)PRE.tk=setInterval(preTick,5000);preTick();}
function preTick(){if(!preSeen())return preStop();
 if(preCloud()&&!PRE.un&&Date.now()-(PRE.try||0)>20000)return preWatch(); /* la sesión llegó después, o falló la consulta */
 if(preCloud()&&Date.now()-PRE.at>30000&&childProfiles().some(function(p){return p.type!=="adulto"&&parActive(p);})){PRE.at=Date.now();const u=afUser().uid;afDB.collection("families").doc(u).get().then(function(d){if(!d.exists||PRE.uid!==u)return;if(typeof afTake==="function"&&AFS.ok&&AFS.uid===u&&afUser()&&afUser().uid===u)afTake(d.data(),afUser()); /* de paso, el panel muestra el avance de hoy */const P=d.data().profiles||{};Object.keys(P).forEach(function(k){if(P[k]&&P[k].type!=="adulto")preIn("l:"+k,P[k]);});prePaint();}).catch(function(){});}
 prePaint();}
/* un hijo puede tener perfil en la cuenta de la familia y también cuenta propia: se muestra una sola vez, con la señal más reciente */
function preKids(){const L=childProfiles().filter(function(p){return p.type!=="adulto"&&parActive(p);}).map(function(p){return{ref:"l:"+p.id,p:p};}).concat((PRE.mem||PAR.mem||[]).filter(function(m){return m.type!=="adulto";}).map(function(m){return{ref:"c:"+m.uid,p:m};})),M={};
 L.forEach(function(x){const k=String(x.p.name||"").trim().toLowerCase(),o=PRE.o[x.ref];x.on=preOn(x.ref);x.t=Math.max(o?o.max:0,x.p.seenAt||0);const y=M[k];if(!y||x.on&&!y.on||x.on===y.on&&x.t>y.t)M[k]=x;});
 return Object.keys(M).sort().map(function(k){return M[k];});}
function preSeenHTML(a){return '<i style="background:'+a.c+'"'+(a.on?' class="on"':'')+'></i><span>'+(a.on?'<b style="color:'+a.c+'">En línea ahora</b>':'Última conexión: <b style="color:'+a.c+'">'+a.tx+'</b>')+'</span>';}
function preBoxHTML(){const K=preKids(),n=K.filter(function(x){return x.on;}).length,cl=preCloud(),off=navigator.onLine===false;
 if(!K.length)return cl&&!PRE.mem?'<h3>👧 Mis hijos</h3><p class="mut" style="margin-top:6px">Buscando…</p>':"";
 return '<header><h3>👧 Mis hijos</h3><b role="status" class="'+(n&&!off?"on":"")+'">'+(off?"Sin internet":!cl?"":n?n+" en línea":"Nadie en línea")+'</b></header>'
 +K.map(function(x){const a=preAgo(x.ref,x.p),on=x.on&&!off;return '<div class="prerow"><span class="em">'+(x.p.emoji||"🙂")+'<i class="'+(on?"on":"")+'"></i></span><span><b>'+esc(x.p.name)+'</b><small>'+(on?'<b>En línea ahora</b>':a.d===99?a.tx:'Última conexión: '+(a.on?"hace un momento":a.tx.charAt(0).toLowerCase()+a.tx.slice(1)))+'</small></span></div>';}).join("")
 +(off?'<p class="mut">Sin internet no puedo saber quién está conectado.</p>':PRE.err?'<p class="mut">'+PRE.err+'</p>':!cl&&typeof afCloudAvailable==="function"&&afCloudAvailable()?'<p class="mut">Para ver quién está en línea, entra con la cuenta de la familia en el Panel de padres.</p>':"");}
function prePaint(){const b=document.getElementById("preBox");if(b){const h=preBoxHTML();if(b._h!==h){b._h=h;b.innerHTML=h;b.hidden=!h;}}
 document.querySelectorAll("[data-pre]").forEach(function(e){const x=parGet(e.dataset.pre);if(!x)return;const h=preSeenHTML(preAgo(x.ref,x.p));if(e._h!==h){e._h=h;e.innerHTML=h;}});}
