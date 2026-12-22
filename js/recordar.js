"use strict";
/* ============ RECORDATORIO DIARIO ============
   La app vive en GitHub Pages (sin servidor), así que nadie puede «empujar» un aviso con la app cerrada con certeza.
   Se combinan tres cosas: 1) alarma en el calendario del teléfono (la que siempre suena); 2) aviso del navegador mientras la app
   está abierta o en segundo plano; 3) en Android con la app instalada, el teléfono despierta al service worker de vez en cuando.
   p.rem={on,h:"16:00",sent:día}. No se envían nombres ni datos a ningún servicio. Prefijo rec. */
const REC_MSG=["Tu quiz de hoy te espera: son 5 minutos.","Un ratico hoy vale más que mucho el domingo.","¿Seguimos la racha? Entra y haz tu reto.","Hoy toca repasar lo que aprendiste."];
function recSt(p){return p.rem||{on:0,h:"16:00"};}
function recHora(h){const x=String(h||"16:00").split(":"),H=+x[0];return (H%12||12)+":"+x[1]+(H<12?" a. m.":" p. m.");}
function recText(p){const r=recSt(p);return r.on?"Todos los días a las "+recHora(r.h):"Escoge la hora y te aviso";}
function recNow(){const d=new Date();return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");}
function recDone(p){const d=p.days&&p.days[todayStr()];return !!(d&&d.ex>0);}
function recCan(){return "Notification"in window&&"serviceWorker"in navigator;}
/* deja una copia mínima para el service worker (él no puede leer localStorage) */
function recSync(){try{if(!("caches"in window))return;const L=childProfiles().filter(function(p){return p.rem&&p.rem.on;}).map(function(p){return{h:p.rem.h,last:recDone(p)?todayStr():"",sent:p.rem.sent||""};});caches.open("af-datos").then(function(c){return c.put("af-rem.json",new Response(JSON.stringify(L)));}).catch(function(){});
  const pend=L.some(function(x){return x.last!==todayStr()&&recNow()>=x.h;});if(navigator.setAppBadge){if(pend)navigator.setAppBadge(1).catch(function(){});else navigator.clearAppBadge().catch(function(){});}}catch(e){}}
function recShow(){try{navigator.serviceWorker.getRegistration().then(function(r){if(r)r.showNotification("🎓 Hora de tu reto",{body:pick(REC_MSG),icon:"icons/icon-192.png",badge:"icons/icon-192.png",tag:"af-rem"});}).catch(function(){});}catch(e){}}
let REC_T=null;
function recStart(){if(REC_T)return;REC_T=setInterval(recTick,60000);document.addEventListener("visibilitychange",recSync);setTimeout(recSync,1500);}
function recTick(){try{let due=false;childProfiles().forEach(function(q){const p=S.profiles[q.id],r=p.rem;if(!r||!r.on||r.sent===todayStr()||recDone(p)||recNow()<r.h)return;r.sent=todayStr();due=true;if(current.profile===q.id&&!document.hidden)toast("🔔 Es hora de tu reto de hoy",true,3500);});
  if(due){save();if(document.hidden&&recCan()&&Notification.permission==="granted")recShow();recSync();}}catch(e){}}
function recPerm(cb){if(!recCan())return cb("no");const go=function(x){if(x==="granted")navigator.serviceWorker.ready.then(function(r){if(r.periodicSync)r.periodicSync.register("af-recordar",{minInterval:6*36e5}).catch(function(){});}).catch(function(){});cb(x);};if(Notification.permission!=="default")return go(Notification.permission);try{Notification.requestPermission().then(go);}catch(e){cb("no");}}
/* ---------- alarma en el calendario ---------- */
function recStamp(h,plus){const d=new Date(),x=h.split(":");d.setHours(+x[0],+x[1]+(plus||0),0,0);if(!plus&&d<new Date())d.setDate(d.getDate()+1);else if(plus){const a=new Date();a.setHours(+x[0],+x[1],0,0);if(a<new Date())d.setDate(d.getDate()+1);}const z=function(n){return String(n).padStart(2,"0");};return d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+"T"+z(d.getHours())+z(d.getMinutes())+"00";}
function recLink(){return location.origin+location.pathname;}
function recGoogle(h){return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("🎓 Estudiar en la Academia")+"&dates="+recStamp(h)+"/"+recStamp(h,20)+"&recur="+encodeURIComponent("RRULE:FREQ=DAILY")+"&details="+encodeURIComponent("Quiz de hoy y un tema: "+recLink());}
function recICS(h){const t="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Academia//ES\r\nBEGIN:VEVENT\r\nUID:af-rem-"+Date.now()+"\r\nDTSTAMP:"+new Date().toISOString().replace(/[-:]|\.\d+/g,"")+"\r\nDTSTART:"+recStamp(h)+"\r\nDTEND:"+recStamp(h,20)+"\r\nRRULE:FREQ=DAILY\r\nSUMMARY:Estudiar en la Academia\r\nDESCRIPTION:"+recLink()+"\r\nBEGIN:VALARM\r\nTRIGGER:PT0M\r\nACTION:DISPLAY\r\nDESCRIPTION:Estudiar en la Academia\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n",a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/calendar"}));a.download="recordatorio-academia.ics";a.click();}
function recCalHTML(idH,b){return '<div class="recal"><button type="button" class="'+b+'" onclick="window.open(recGoogle(document.getElementById(\''+idH+'\').value),\'_blank\',\'noopener\')">📅 Google Calendar</button><button type="button" class="'+b+'" onclick="recICS(document.getElementById(\''+idH+'\').value)">⏰ iPhone u otro calendario</button></div>';}
/* pantalla del estudiante */
function screenRecordar(){agTheme();if(typeof stopGames==="function")stopGames();const p=prof(),r=recSt(p),B=agBtn("white");
 render(topbar(mgPG()?"screenGrado()":agHome())+'<h2 style="margin-bottom:10px">🔔 Mi recordatorio diario</h2><div class="card"><label for="recH"><b>¿A qué hora estudias?</b></label><input type="time" id="recH" class="rectime" value="'+esc(r.h||"16:00")+'"><button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="recSave(1)">'+(r.on?"Guardar la hora":"Activar recordatorio")+'</button>'+(r.on?'<button class="'+B+'" style="text-align:center" onclick="recSave(0)">Desactivar</button>':'')+'<p id="recFb" class="agnote" role="status"></p></div>'
 +'<div class="card"><b>Para que suene siempre</b><p class="agnote" style="margin:6px 0 10px">Ponlo también en el calendario del celular: suena aunque la Academia esté cerrada.</p>'+recCalHTML("recH",B)+'</div>');}
function recSave(on){const p=prof(),h=document.getElementById("recH").value||"16:00",fb=document.getElementById("recFb");p.rem={on:on?1:0,h:h,sent:recNow()>=h?todayStr():""};save();recSync();if(!on){toast("Recordatorio desactivado",true,1500);return screenRecordar();}
 recPerm(function(x){const m=x==="granted"?"✓ Listo. Te aviso a las "+recHora(h)+" si todavía no has practicado.":x==="denied"?"Guardé la hora, pero las notificaciones están bloqueadas en este dispositivo. Actívalas en los permisos del sitio o usa el calendario.":"Guardé la hora. Este navegador no muestra avisos: usa el calendario de abajo.";if(fb&&document.body.contains(fb))fb.textContent=m;else toast(m,true,2500);});}
