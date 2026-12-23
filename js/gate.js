"use strict";
/* ============ PORTÓN DE ACCESO (login/registro obligatorio) ============ */
let _gateRouted=false;
/* ---- SIN anuncios dentro del aplicativo ----
   AdSense prohíbe mostrar anuncios en pantallas "sin contenido del editor"
   (login, navegación, herramientas). Por eso NO ponemos anuncios en la app.
   Los anuncios van SOLO en la página principal (katej-tech.github.io), que sí tiene contenido. */
const AD_SLOT=""; // vacío a propósito: nada de anuncios en la app
function adBanner(){return "";}
function adInit(){}
function gateRender(html){render(html);}
function renderSplash(){setTheme("parent");
 render('<div style="margin-top:22vh;text-align:center"><img class="applogo" src="icons/icon.svg" alt="">'
 +'<h1 class="title" style="font-size:1.8rem;margin-top:8px">Academia Familiar</h1>'
 +'<p class="mut" style="margin-top:10px"><span class="spin" style="display:inline-block">⏳</span> Cargando…</p></div>');}
/* decide a dónde entrar según haya o no sesión */
function boot(){
 if(typeof afCloudAvailable==="function"&&afCloudAvailable()){
  renderSplash();
  setTimeout(function(){if(!_gateRouted){if(typeof afUser==="function"&&afUser())screenStart();else screenGate();}},2600);
 }else{
  // sin nube (offline o Firebase no cargó): si ya tuvo cuenta, deja entrar; si no, gate con aviso
  if(S.hasAccount){if(typeof afRecall==="function")afRecall();screenStart();}else screenGate();
 }}
/* lo llama firebase-sync en cada cambio de sesión */
function afRoute(u){
 _gateRouted=true;
 if(!u){if(typeof afMember!=="undefined")afMember=null;screenGate();return;}
 // ¿es un hijo invitado (tiene su propia cuenta amarrada a una familia)?
 if(typeof afCheckMember==="function"){
  afCheckMember(u,function(member){
   if(member&&member.familyId){afMember={familyId:member.familyId};afLoadChild(u.uid,member.familyId);return;}
   afMember=null;S.hasAccount=true;save();
   if(typeof afPull==="function")afPull(function(){if(current.profile===null&&!document.getElementById("acctbox"))screenStart();});
   else if(current.profile===null)screenStart();
  });return;}
 S.hasAccount=true;save();
 if(typeof afPull==="function")afPull(function(){if(current.profile===null&&!document.getElementById("acctbox"))screenStart();});
 else if(current.profile===null)screenStart();}
/* cerrar sesión / cambiar de cuenta */
function doLogout(){
 if(!confirm("¿Cerrar sesión? Tendrás que volver a entrar con tu correo y contraseña."))return;
 if(typeof preLeave==="function")preLeave();
 try{if(typeof afLogout==="function")afLogout();}catch(e){}
 current.profile=null;
 if(typeof afMember!=="undefined")afMember=null;
 const cloud=(typeof afCloudAvailable==="function"&&afCloudAvailable());
 // con nube, el cambio de sesión de Firebase ya lleva al portón; igual forzamos por si acaso
 S.hasAccount=false;save();
 setTimeout(function(){screenGate();},cloud?200:0);
}
function gateInitialMode(){try{var g=new URLSearchParams(location.search).get("go");if(g==="login"||g==="signup")return g;}catch(e){}return undefined;}
function screenGate(mode){setTheme("parent");current.profile=null;
 if(mode===undefined)mode=gateInitialMode();
 const offline=!(typeof afCloudAvailable==="function"&&afCloudAvailable());
 const hero='<div style="text-align:center;margin-top:4vh"><img class="applogo" src="icons/icon.svg" alt="">'
  +'<h1 class="title" style="font-size:1.9rem;margin-top:4px">Academia Familiar</h1>'
  +'<p class="mut" style="font-size:1.05rem;margin-top:6px">Contenido a la medida de cada edad y cada grado</p></div>',
  cast='<div class="gcast">'+(typeof agPic==="function"?agPic("nimbo",78,0)+agPic("zuri",96,.1)+agPic("magma",78,0)+agPic("globo",70,0):"")+'</div>',
  eye=function(id){return '<button type="button" class="geye" aria-label="Mostrar u ocultar la contraseña" onclick="gateEye(\''+id+'\',this)">👁️</button>';};
 if(offline){
  return render(hero+'<div class="card" style="margin-top:24px"><h3>Necesitas internet la primera vez</h3>'
   +'<p class="mut" style="margin-top:8px;line-height:1.6">Para crear tu cuenta o iniciar sesión por primera vez necesitas conexión. Después podrás usar la app sin internet.</p>'
   +'<button class="pbtn" onclick="boot()">Reintentar</button></div>');}
 if(mode==="signup"){
  return gateRender(hero+'<form class="card" style="margin-top:18px" onsubmit="event.preventDefault();gateSignup()"><h3>Cuenta de mamá, papá o acudiente</h3>'
   +'<p class="mut" style="margin:8px 0 10px;line-height:1.5">Con una sola cuenta estudian todos. En el siguiente paso agregas a cada estudiante con su grado.</p>'
   +'<input type="text" id="gName" placeholder="Tu nombre" autocomplete="given-name">'
   +'<input type="email" id="gMail" placeholder="Tu correo" autocomplete="username">'
   +'<div class="gpass"><input type="password" id="gPass" placeholder="Contraseña (mínimo 6)" autocomplete="new-password">'+eye("gPass")+'</div>'
   +'<button class="pbtn" style="display:block;width:100%;margin:12px 0 0">Crear cuenta y seguir</button>'
   +'<button type="button" class="pbtn ghost" style="display:block;width:100%;margin:10px 0 0" onclick="screenGate(\'login\')">Ya tengo cuenta</button>'
   +'<p id="gfb" role="status" style="margin-top:6px"></p></form>'+adBanner());}
 if(mode==="login"){const st=_gateRole==="child";
  return gateRender(hero+'<form class="card" style="margin-top:18px" onsubmit="event.preventDefault();gateLogin()">'
   +'<div class="agseg" role="group" aria-label="¿Quién entra?"><button type="button" class="'+(st?"":"on")+'" onclick="gateRole(\'parent\')">👩‍👧 Familia</button><button type="button" class="'+(st?"on":"")+'" onclick="gateRole(\'child\')">🎒 Estudiante</button></div>'
   +(st?'<p class="mut" style="margin:0 0 8px;line-height:1.5">Entra con el correo y la contraseña que te dieron en casa. Si aún no tienes, pide que te creen una desde el panel de padres.</p>':'')
   +'<input type="email" id="gMail" placeholder="Correo" autocomplete="username">'
   +'<div class="gpass"><input type="password" id="gPass" placeholder="Contraseña" autocomplete="current-password">'+eye("gPass")+'</div>'
   +'<button class="pbtn" style="display:block;width:100%;margin:12px 0 0">Entrar</button>'
   +(st?'':'<button type="button" class="pbtn ghost" style="display:block;width:100%;margin:10px 0 0" onclick="screenGate(\'signup\')">Crear cuenta nueva</button>')
   +'<p style="text-align:center;margin-top:12px"><a href="#" onclick="gateReset();return false" style="color:var(--par-acc);font-weight:700;text-decoration:none">¿Olvidaste tu contraseña?</a></p>'
   +'<p id="gfb" role="status" style="margin-top:6px"></p></form>'+adBanner());}
 // bienvenida
 gateRender(hero+cast
  +'<div class="glist"><div><b>🎒 Primaria</b><span>Juegos, lectura, matemáticas y primeros pasos en inglés</span></div>'
  +'<div><b>🚀 Bachillerato</b><span>Fracciones, álgebra, física, lectura crítica e inglés hablado</span></div>'
  +'<div><b>🎯 Saber 11</b><span>Las 5 áreas, simulacros con reloj y técnicas de razonamiento</span></div>'
  +'<div><b>👨‍👩‍👧 Familia</b><span>Mira qué va bien y qué conviene reforzar</span></div></div>'
  +'<button class="pbtn" style="display:block;width:100%;margin:12px 0 0" onclick="screenGate(\'signup\')">Crear cuenta gratis</button>'
  +'<button class="pbtn ghost" style="display:block;width:100%;margin:10px 0 0" onclick="gateRole(\'parent\')">Ya tengo cuenta</button>'
  +'<button class="pbtn ghost" style="display:block;width:100%;margin:10px 0 0" onclick="gateRole(\'child\')">🎒 Soy estudiante</button>'
  +'<p class="center" style="margin-top:14px;font-size:.82rem"><a href="https://katej-tech.github.io/privacy.html" target="_blank" rel="noopener" style="color:var(--par-mut);text-decoration:underline">Política de privacidad</a></p>'
  +adBanner());if(typeof agPortraits==="function")agPortraits();}
let _gateRole="parent";
function gateRole(r){const m=document.getElementById("gMail"),v=m?m.value:"";_gateRole=r;screenGate("login");if(v)document.getElementById("gMail").value=v;}
function gateEye(id,b){const e=document.getElementById(id),s=e.type==="password";e.type=s?"text":"password";b.textContent=s?"🙈":"👁️";}
/* ---- después de crear la cuenta: agregar estudiantes con su grado ---- */
function esNewChild(name,age,g){g=parseInt(g,10)||0;age=parseInt(age,10)||0;const gg=g||esGradeByAge(age,"kid"),id=newProfile(name,age||gg+5,gg>=6?"teen":"kid"),p=S.profiles[id];esApplyGrade(p,gg,!!g);save();return id;}
function screenFamilia(){if(document.getElementById("wfName"))return;setTheme("parent");const L=childProfiles().filter(function(p){return p.wz;});
 render('<div style="margin-top:4vh"><h1 class="title center">¿Quiénes van a estudiar?</h1><p class="center mut" style="margin:6px 0 16px">El grado decide las lecturas, los ejercicios y los exámenes que verá cada uno.</p>'
 +L.map(function(p){return '<div class="card" style="display:flex;align-items:center;gap:12px;padding:12px 16px"><span style="font-size:1.8rem">'+(p.emoji||"🙂")+'</span><span style="flex:1"><b>'+esc(p.name)+'</b><br><span class="mut">'+esGradeOf(p)+'.º grado</span></span>✅</div>';}).join("")
 +'<form class="card" onsubmit="event.preventDefault();familiaAdd()"><label for="wfName">Nombre o apodo</label><input type="text" id="wfName" autocomplete="off" maxlength="30"><label for="wfAge">Edad</label><input type="number" id="wfAge" inputmode="numeric" min="4" max="19"><label for="wfG">Grado</label><select id="wfG">'+esGradeOptions(0,true)+'</select><button class="pbtn'+(L.length?" ghost":"")+'" style="display:block;width:100%;margin-top:12px">➕ Agregar'+(L.length?" otro":"")+'</button><p id="wfb" role="status" style="margin-top:6px"></p></form>'
 +'<button class="pbtn'+(L.length?"":" ghost")+'" style="display:block;width:100%" onclick="familiaEnd()">'+(L.length?"Entrar a la academia →":"Lo hago después")+'</button></div>');}
function familiaAdd(){const n=document.getElementById("wfName").value.trim(),a=document.getElementById("wfAge").value,g=document.getElementById("wfG").value,fb=document.getElementById("wfb");
 if(!n){fb.textContent="Escribe un nombre o apodo.";return;}if(!a&&!g){fb.textContent="Escribe la edad o escoge el grado.";return;}
 const id=esNewChild(n,a,g);S.profiles[id].wz=1;save();app.innerHTML="";screenFamilia();}
/* se ponen en 0 (no se borran): la nube fusiona y un campo borrado volvería a aparecer */
/* los perfiles de muestra sin usar se ocultan cuando la familia ya tiene los suyos */
function familiaEnd(){let n=0;for(const k in S.profiles){if(S.profiles[k].wz){n++;S.profiles[k].wz=0;}}if(n)["nino","nina"].forEach(function(k){const p=S.profiles[k];if(p&&!p.xp)p.off=1;});S.wiz=0;save();app.innerHTML="";screenStart();}
function gateSignup(){
 const name=(document.getElementById("gName").value||"").trim();
 const email=(document.getElementById("gMail").value||"").trim();
 const pass=document.getElementById("gPass").value;
 const fb=document.getElementById("gfb");
 if(!name){fb.innerHTML='Escribe tu nombre';return;}
 if(!email||!pass){fb.innerHTML='Escribe tu correo y una contraseña (mínimo 6)';return;}
 fb.innerHTML='⏳ Creando tu cuenta…';
 afSignup(email,pass,function(err){
  if(err){
   if((err.code||"").indexOf("email-already-in-use")>=0){
    // la cuenta ya existe → llevar a iniciar sesión con el correo puesto
    screenGate("login");
    var mm=document.getElementById("gMail");if(mm)mm.value=email;
    var fb2=document.getElementById("gfb");if(fb2)fb2.innerHTML='<b style="color:#D97706">Ese correo ya tiene una cuenta. Escribe tu contraseña para entrar (o recupérala si la olvidaste).</b>';
    return;}
   fb.innerHTML='<b style="color:#DC2626">'+esc(afErr(err))+'</b>';return;}
  S.role="parent";S.ownerName=name;S.childProfile=null;S.hasAccount=true;S.wiz=1;
  save();_gateRouted=true;screenStart();});}
function gateReset(){
 var m=document.getElementById("gMail");var email=m?(m.value||"").trim():"";var fb=document.getElementById("gfb");
 if(!email){if(fb)fb.innerHTML='<b style="color:#D97706">Escribe tu correo arriba y vuelve a tocar "¿Olvidaste tu contraseña?"</b>';return;}
 if(typeof afReset!=="function"){if(fb)fb.innerHTML='No disponible sin conexión';return;}
 if(fb)fb.innerHTML='⏳ Enviando correo de recuperación…';
 afReset(email,function(err){
  if(err){if(fb)fb.innerHTML='<b style="color:#DC2626">'+esc(afErr(err))+'</b>';}
  else{if(fb)fb.innerHTML='<b style="color:var(--par-acc)">✓ Te enviamos un correo para recuperar tu contraseña. Revisa tu bandeja de entrada (y la carpeta de spam).</b>';}});}
let _gateBusy=false,_gateMiss=0;
function gateLogin(){
 if(_gateBusy)return; /* cada envío es un intento para Firebase: sin esto, tocar varias veces termina en bloqueo */
 const email=(document.getElementById("gMail").value||"").trim();
 const pass=document.getElementById("gPass").value;
 const fb=document.getElementById("gfb"),b=document.querySelector("form .pbtn:not([type=button])");
 if(!email||!pass){fb.innerHTML='Escribe tu correo y contraseña';return;}
 _gateBusy=true;if(b)b.disabled=true;const free=function(){_gateBusy=false;if(b)b.disabled=false;};
 fb.innerHTML='⏳ Entrando…';
 afLogin(email,pass,function(err){
  if(err){const c=err.code||"",many=/too-many/.test(c),st=_gateRole==="child";let h="";
   if(/password|cred|user-not-found|login/.test(c)){_gateMiss++;
    if(pass!==pass.trim())h="La contraseña tiene un espacio al principio o al final: bórralo.";
    else if(_gateMiss>=2)h=st?"Antes de seguir probando, pide en casa que miren tu contraseña: Panel de padres → Hijos → tu nombre → Datos de acceso.":"Si no la recuerdas, usa «¿Olvidaste tu contraseña?». Muchos intentos seguidos bloquean la entrada.";}
   else if(many&&st)h="Mientras tanto, pide en casa que revisen tu contraseña: Panel de padres → Hijos → tu nombre → Datos de acceso.";
   fb.innerHTML='<b style="color:#DC2626">'+esc(afErr(err))+'</b>'+(h?'<br><span class="mut">'+h+'</span>':'');
   setTimeout(free,many?60000:_gateMiss>=3?8000:600);return;}
  free();_gateMiss=0;S.hasAccount=true;_gateRouted=true;
  if(typeof afPull==="function")afPull(function(){screenStart();});else screenStart();});}
