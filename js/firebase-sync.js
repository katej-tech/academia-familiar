"use strict";
/* ============ CUENTAS Y SINCRONIZACIÓN EN LA NUBE (Firebase) ============ */
/* La config de Firebase es pública por diseño; la seguridad va por las reglas
   de Firestore (cada familia solo lee/escribe su propio documento). */
var AF_CFG={
 apiKey:"AIzaSyCgQUEORx8MwtQvUsOcz6G46MvHvrx3MfI",
 authDomain:"academia-familiar-f7409.firebaseapp.com",
 projectId:"academia-familiar-f7409",
 storageBucket:"academia-familiar-f7409.firebasestorage.app",
 messagingSenderId:"732165157620",
 appId:"1:732165157620:web:f84a3719443804b50e64a1"
};
var afReady=false,afAuth=null,afDB=null,afPushT=null;
(function(){
 try{
  if(typeof firebase==="undefined"||!firebase.initializeApp)return;
  firebase.initializeApp(AF_CFG);
  afAuth=firebase.auth();afDB=firebase.firestore();afReady=true;
  afAuth.onAuthStateChanged(function(u){
   if(!u){if(typeof afRoute==="function")afRoute(null);return;} // sin sesión → portón
   if(document.getElementById("acctbox")){afPull(function(){screenParentDash();});return;} // en el panel: refresca
   if(typeof afRoute==="function")afRoute(u); // arranque/login → entra a la app
  });
 }catch(e){afReady=false;}
})();
function afCloudAvailable(){return afReady;}
function afUser(){return afReady&&afAuth.currentUser?afAuth.currentUser:null;}
/* guardado en la nube con rebote (lo llama save() vía window.afOnSave) */
function afOnSave(){if(!afUser())return;clearTimeout(afPushT);afPushT=setTimeout(afPush,1500);}
window.afOnSave=afOnSave;
/* la clave de Gemini se guarda en el espacio PRIVADO de la familia (solo el dueño lo lee, por las reglas) */
function afPush(){var u=afUser();if(!u)return;
 try{
  if(afMember){ // hijo invitado: guarda SOLO su propio perfil
   var pid=S.childProfile||u.uid;var prof=S.profiles&&S.profiles[pid];
   if(prof){prof.updatedAt=Date.now();var pd=JSON.parse(JSON.stringify(prof));
    // lo que decide el padre (tipo, grado, permiso de IA, claves, cursos, videos) no se sube desde el hijo: con su app abierta pisaba el cambio recién hecho
    var mf=Object.keys(pd).filter(function(k){return k&&["type","grado","agAI","geminiKey","groqKey","courses","videos"].indexOf(k)<0;}).map(function(k){return new firebase.firestore.FieldPath(k);});
    afDB.collection("families").doc(afMember.familyId).collection("profiles").doc(u.uid).set(pd,{mergeFields:mf}).catch(function(){});}
   return;}
  afPushFamily(u);
 }catch(e){}}
/* comparte datos del padre (clave de Gemini, cursos…) con TODOS los hijos invitados */
function afSharePayloadWithChildren(payload){
 var u=afUser();if(!u||!afReady||afMember)return; // solo el dueño de la familia
 afDB.collection("families").doc(u.uid).collection("profiles").get().then(function(qs){
  qs.forEach(function(d){afDB.collection("families").doc(u.uid).collection("profiles").doc(d.id).set(payload,{merge:true}).catch(function(){});});
 }).catch(function(){});}
window.afSharePayloadWithChildren=afSharePayloadWithChildren;
function afShareKeyWithChildren(key){afSharePayloadWithChildren({geminiKey:key||""});}
window.afShareKeyWithChildren=afShareKeyWithChildren;
/* trae la clave de Gemini guardada por la familia en la nube y REEMPLAZA la local (arregla claves viejas mal copiadas) */
function afRefreshFamilyKey(cb){
 var u=afUser();
 if(!u||!afReady){if(cb)cb(false,"Necesitas internet y sesión iniciada");return;}
 var done=function(k){if(k){S.geminiKey=k;save();if(cb)cb(true,"");}else if(cb)cb(false,"La familia aún no tiene una clave guardada en la nube. Papá/mamá: pon la clave en el panel de padres (Diagnóstico de la IA).");};
 if(afMember&&afMember.familyId){
  afDB.collection("families").doc(afMember.familyId).collection("profiles").doc(u.uid).get()
   .then(function(d){var k=(d.exists&&d.data().geminiKey)||"";
    if(k)return done(k);
    // si el perfil no la tiene, intenta el doc de la familia
    afDB.collection("families").doc(afMember.familyId).get()
     .then(function(f){done((f.exists&&f.data().geminiKey)||"");})
     .catch(function(){done("");});})
   .catch(function(e){if(cb)cb(false,e&&e.message||"error");});
 }else{
  afDB.collection("families").doc(u.uid).get()
   .then(function(d){done((d.exists&&d.data().geminiKey)||"");})
   .catch(function(e){if(cb)cb(false,e&&e.message||"error");});
 }}
window.afRefreshFamilyKey=afRefreshFamilyKey;
/* ---------- cuenta de la familia: bajar y unir ANTES de subir (js/fusion.js) ----------
   Antes cada aparato subía todo, incluida su copia vieja de los otros perfiles, y borraba avance. */
var AFS={uid:"",ok:false,base:null,pat:{},gen:0,busy:false,cbs:[],next:0,err:""};
function afBaseLoad(uid){try{var o=JSON.parse(localStorage.getItem("af-sync")||"null");return o&&o.u===uid?o.b:null;}catch(e){return null;}}
/* si no cabe, se sigue sin ella: la unión funciona igual, solo que con menos detalle. Nunca debe quitarle espacio al avance */
function afBaseSave(){try{var t=JSON.stringify({u:AFS.uid,b:AFS.base});if(t.length>1500000)throw 0;localStorage.setItem("af-sync",t);}catch(e){try{localStorage.removeItem("af-sync");}catch(_){}}}
function afCopy(x){return JSON.parse(JSON.stringify(x));}
/* pone el resultado en S sin cambiar los objetos que otra pantalla esté usando */
function afApply(M){Object.keys(M).forEach(function(k){if(k!=="profiles"&&!fuSame(S[k],M[k]))S[k]=M[k];});
 Object.keys(M.profiles).forEach(function(id){var p=S.profiles[id],q=M.profiles[id];if(!p){S.profiles[id]=q;return;}Object.keys(q).forEach(function(k){if(!fuSame(p[k],q[k]))p[k]=q[k];});});
 Object.keys(S.profiles).forEach(function(id){if(!M.profiles[id]&&id!==current.profile)delete S.profiles[id];});}
/* une lo que hay en la nube con lo de este aparato */
function afTake(cloud,u){var base=afCopy(cloud),b=AFS.uid===u.uid&&AFS.base||afBaseLoad(u.uid),M=fuFamily(b,afCopy(S),cloud,u.uid,afCopy(DEFAULT_STATE));
 if(!Object.keys(M.profiles).length)M.profiles=afCopy(DEFAULT_STATE.profiles||{});
 afApply(M);AFS.uid=u.uid;AFS.base=base;AFS.gen++;AFS.ok=true;AFS.err="";AFS.pat={};var t=Date.now();Object.keys(S.profiles).concat(Object.keys(base.profiles||{})).forEach(function(id){AFS.pat[id]=t;});
 if(typeof normalizeProfiles==="function")normalizeProfiles();
 try{localStorage.setItem("academiaFam2",JSON.stringify(S));}catch(e){}afBaseSave();}
/* done(true) si bajó y unió; done(false) si no se pudo (sin internet): entonces tampoco se sube nada */
function afPull(done){var u=afUser();if(!u||afMember){if(done)done(false);return;}
 if(done)AFS.cbs.push(done);if(AFS.busy)return;AFS.busy=true;
 var end=function(ok){AFS.busy=false;var L=AFS.cbs;AFS.cbs=[];L.forEach(function(f){try{f(ok);}catch(e){}});};
 afDB.collection("families").doc(u.uid).get().then(function(snap){
  var v=afUser();if(!v||v.uid!==u.uid||afMember)return end(false);
  if(!snap.exists&&S.childProfile===u.uid)return end(false); /* es un hijo con cuenta propia y no se pudo leer su familia: aquí no hay nada que hacer */
  var go=function(){afTake(snap.exists?snap.data():{},u);afPushFamily(u);end(true);};if(snap.exists)return go();
  /* sin datos: cuenta nueva, o un hijo con cuenta propia que apenas está entrando (a ese lo carga afLoadChild) */
  afCheckMember(u,function(m){var w=afUser();if(m||!w||w.uid!==u.uid||afMember)end(false);else go();});
 }).catch(function(){AFS.err="red";AFS.next=Date.now()+15000;end(false);});}
/* sube solo lo que cambió aquí. Si hace más de un minuto que no se sincroniza ese perfil, primero baja */
function afPushFamily(u){
 if(!AFS.ok||AFS.uid!==u.uid){if(!AFS.busy&&Date.now()>=AFS.next)afPull();return;}
 var now=afCopy(S),d=fuUpload(AFS.base,fuClean(now),firebase.firestore.FieldValue.delete());if(!d)return;
 var ids=Object.keys(d.profiles||{}),t=Date.now();
 if(ids.some(function(id){return AFS.base.profiles&&AFS.base.profiles[id]&&t-(AFS.pat[id]||0)>60000;})){if(!AFS.busy&&t>=AFS.next)afPull();return;}
 var dev=fuDev();ids.forEach(function(id){var p=S.profiles[id];if(!p||!now.profiles[id])return;if(!p.sy)p.sy={};p.sy[dev]=(p.sy[dev]||0)+1;now.profiles[id].sy=afCopy(p.sy);d.profiles[id].sy={};d.profiles[id].sy[dev]=p.sy[dev];});
 d.updatedAt=t;var gen=AFS.gen;
 afDB.collection("families").doc(u.uid).set(d,{merge:true}).then(function(){if(AFS.uid!==u.uid||!AFS.ok||AFS.gen!==gen)return; /* mientras subía llegó otra copia de la nube: esa ya es la base */
  var B=AFS.base;Object.keys(now).forEach(function(k){if(!FU_SKIP[k])B[k]=now[k];});
  B.profiles=B.profiles||{};ids.forEach(function(id){if(now.profiles[id]){B.profiles[id]=now.profiles[id];AFS.pat[id]=Date.now();}else{delete B.profiles[id];delete AFS.pat[id];}});if(now.gone)B.gone=now.gone;AFS.err="";afBaseSave();
 }).catch(function(){AFS.err="red";});}
/* al escoger perfil o volver a la app: si hace rato no se consulta, trae lo nuevo */
function afFresh(){if(!afUser()||afMember||AFS.busy||Date.now()<AFS.next)return;var o=Date.now();Object.keys(AFS.pat).forEach(function(id){o=Math.min(o,AFS.pat[id]);});if(!AFS.ok||Date.now()-o>60000)afPull();}
window.addEventListener("online",function(){AFS.next=0;afFresh();});
document.addEventListener("visibilitychange",function(){if(!document.hidden)afFresh();});
function afSignup(email,pass,cb){afAuth.createUserWithEmailAndPassword(email,pass)
 .then(function(){afPush();cb(null);}).catch(cb);}
function afLogin(email,pass,cb){afAuth.signInWithEmailAndPassword(email,pass)
 .then(function(){cb(null);}).catch(cb);}
function afLogout(){if(afReady)afAuth.signOut();}
function afReset(email,cb){if(!afReady){cb({message:"Sin conexión a internet"});return;}
 afAuth.sendPasswordResetEmail(email).then(function(){cb(null);}).catch(cb);}
/* desde la cuenta del HIJO: poner la clave de Gemini validando el correo y contraseña del PADRE.
   Verifica con una app secundaria (sin cerrar la sesión del hijo) y guarda la clave en el dispositivo. */
function afSetKeyWithParent(email,pass,key,cb){
 if(!afReady){cb("Sin conexión a internet");return;}
 key=(key||"").trim();
 if(/\s/.test(key)||key.length<20){cb("Esa clave parece incompleta (sin espacios, 20 caracteres o más)");return;} /* ya no se exige el prefijo AIza: Google cambió el formato de las claves */
 var sAuth=afSecondaryApp().auth();
 sAuth.signInWithEmailAndPassword((email||"").trim(),pass).then(function(cred){
  var puid=cred.user.uid;
  var pertenece=(typeof afMember==="undefined"||!afMember)||(afMember.familyId===puid); // el hijo debe ser de ESA familia
  sAuth.signOut().catch(function(){});
  if(!pertenece){cb("Esa no es la cuenta de la familia de este niño");return;}
  S.geminiKey=key;if(typeof save==="function")save();
  try{if(typeof afMember!=="undefined"&&afMember&&afUser())afDB.collection("families").doc(afMember.familyId).collection("profiles").doc(afUser().uid).set({geminiKey:key},{merge:true});}catch(e){}
  cb(null);
 }).catch(function(e){try{sAuth.signOut();}catch(_){}var c=(e&&e.code)||"";cb(/user-not-found|wrong-password|invalid|credential/.test(c)?"Correo o contraseña de los padres incorrectos":"No se pudo verificar, revisa la conexión");});}

/* ============ HIJOS CON SU PROPIA CUENTA (miembros de la familia) ============ */
var afMember=null; // {familyId} si esta sesión es de un hijo invitado
function afValidEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e||"");}
function afSecondaryApp(){try{return firebase.app("secondary");}catch(e){return firebase.initializeApp(AF_CFG,"secondary");}}
function afNewMemberProfile(name,age,type){
 var a=parseInt(age,10)||0;
 if(type==="teen")return {name:name,alias:"",age:a||13,type:"teen",emoji:"🎧",coins:0,xp:0,streak:0,lastDay:"",days:{},stats:{},best:{},updatedAt:Date.now()};
 return {name:name,alias:"",age:a||7,type:"kid",emoji:"🦖",coins:0,xp:0,streak:0,lastDay:"",days:{},stats:{},map:{unlocked:1,stars:{}},worldWins:{},critters:[],mastery:{},signals:{read:{n:0,slow:0,err:0},math:{n:0,err:0},en:{n:0,err:0},seq:{n:0,err:0}},updatedAt:Date.now()};}
/* el padre invita a un hijo: crea su cuenta (sin cerrar su propia sesión), lo amarra a la familia
   y le envía un correo para que cree su contraseña */
function afGenPass(name){var base=(name||"").replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ]/g,"");base=base?base.charAt(0).toUpperCase()+base.slice(1,7).toLowerCase():"Clave";while(base.length<4)base+="x";return base+Math.floor(100+Math.random()*900);}
function afInviteChild(email,name,age,password,cb,grado){
 if(!afReady){cb({message:"Sin conexión"});return;}
 var parent=afUser();if(!parent){cb({message:"Inicia sesión primero"});return;}
 email=(email||"").trim().toLowerCase();name=(name||"").trim();
 if(!name){cb({message:"Escribe el nombre del hijo"});return;}
 if(!afValidEmail(email)){cb({code:"auth/invalid-email"});return;}
 password=(""+(password||"")).trim(); /* el teclado del celular suele dejar un espacio al final */
 var pass=password.length>=6?password:afGenPass(name);
 var sAuth=afSecondaryApp().auth();
 sAuth.createUserWithEmailAndPassword(email,pass).then(function(cred){
  var cuid=cred.user.uid;
  var g=grado||(typeof esGradeByAge==="function"?esGradeByAge(age,"kid"):2),type=g>=6?"teen":"kid";
  var prof=afNewMemberProfile(name,age,type);if(grado)prof.grado=grado;else prof.est={g:g};
  if(typeof esApplyGrade==="function")esApplyGrade(prof,g,!!grado); // deja lista la ruta del grado
  prof.geminiKey=S.geminiKey||""; if(S.groqKey)prof.groqKey=S.groqKey; // el hijo nuevo hereda las claves de IA del padre
  var fid=parent.uid;
  var meta={};meta[cuid]={name:name,email:email,age:(parseInt(age,10)||null),type:type,since:Date.now()};
  var authMap={};authMap[cuid]={email:email,pass:pass}; // privado del padre: permite borrar la cuenta luego
  return Promise.all([
   afDB.collection("families").doc(fid).collection("profiles").doc(cuid).set(prof),
   afDB.collection("families").doc(fid).set({memberIndex:meta,memberAuth:authMap},{merge:true}),
   afDB.collection("memberships").doc(cuid).set({familyId:fid,name:name,email:email})
  ]).then(function(){
   sAuth.signOut().catch(function(){});
   cb(null,cuid,pass);
  });
 }).catch(function(e){try{sAuth.signOut();}catch(_){}cb(e);});}
/* lee los perfiles de los hijos invitados (para que el padre vea sus estadísticas) */
/* datos de acceso de un hijo, para el dueño de la familia: los que se definieron al crear la cuenta */
function afMemberAccess(uid,cb){var u=afUser();if(!u||!afReady||afMember){cb(null);return;}
 afDB.collection("families").doc(u.uid).get().then(function(d){var a=(d.exists&&d.data().memberAuth)||{};cb(a[uid]||null);}).catch(function(){cb(null);});}
function afLoadMembers(cb){
 var u=afUser();if(!u||!afReady){cb([]);return;}
 afDB.collection("families").doc(u.uid).collection("profiles").get().then(function(qs){
  var arr=[];qs.forEach(function(d){arr.push(Object.assign({uid:d.id},d.data()));});cb(arr);
 }).catch(function(){cb([]);});}
/* reenviar el correo para crear contraseña */
function afResendChild(email,cb){afReset(email,cb);}
/* el padre quita a un hijo: borra sus datos de la familia (la cuenta de acceso se borra aparte en la consola) */
/* borra la cuenta de acceso del hijo entrando como él (con la contraseña guardada del padre) */
function afDeleteChildAuth(email,pass,cb){
 if(!email||!pass){cb(false);return;}
 var sAuth=afSecondaryApp().auth();
 sAuth.signInWithEmailAndPassword(email,pass).then(function(cred){
  return cred.user.delete().then(function(){cb(true);});
 }).catch(function(){try{sAuth.signOut();}catch(_){}cb(false);});}
function afRemoveMember(childUid,cb){
 var u=afUser();if(!u||!afReady){if(cb)cb({removed:false});return;}
 var fid=u.uid;
 afDB.collection("families").doc(fid).get().then(function(snap){
  var creds=(snap.exists&&snap.data().memberAuth&&snap.data().memberAuth[childUid])||null;
  function cleanup(authDeleted){
   var del=firebase.firestore.FieldValue.delete();var mi={},ma={};mi[childUid]=del;ma[childUid]=del;
   Promise.all([
    afDB.collection("families").doc(fid).collection("profiles").doc(childUid).delete().catch(function(){}),
    afDB.collection("memberships").doc(childUid).delete().catch(function(){}),
    afDB.collection("families").doc(fid).set({memberIndex:mi,memberAuth:ma},{merge:true}).catch(function(){})
   ]).then(function(){if(cb)cb({removed:true,authDeleted:authDeleted});});}
  if(creds&&creds.email&&creds.pass)afDeleteChildAuth(creds.email,creds.pass,function(ok){cleanup(ok);});
  else cleanup(false);
 }).catch(function(){if(cb)cb({removed:false});});}
/* ¿esta sesión es de un hijo invitado? devuelve su vínculo de familia o null */
function afCheckMember(u,cb){
 if(!afReady){cb(null);return;}
 afDB.collection("memberships").doc(u.uid).get().then(function(m){cb(m.exists?m.data():null);}).catch(function(){cb(null);});}
/* el hijo invitado inicia sesión: carga SOLO su perfil desde la familia */
function afLoadChild(uid,fid){
 afDB.collection("families").doc(fid).collection("profiles").doc(uid).get().then(function(snap){
  var prof=snap.exists?snap.data():afNewMemberProfile("Estudiante",7,"kid");
  var localKey=(S&&S.geminiKey)||""; // clave que ya estaba en ESTE dispositivo
  var base=JSON.parse(JSON.stringify(DEFAULT_STATE));
  base.profiles={};base.profiles[uid]=prof;base.role="child";base.childProfile=uid;base.hasAccount=true;base.owner=uid;base.updatedAt=Date.now();
  base.geminiKey=prof.geminiKey||localKey||"";
  base.groqKey=prof.groqKey||(S&&S.groqKey)||""; // respaldo de IA compartido por el padre // gana la clave que compartió el padre (la buena); si no hay, se queda la local. Así una clave vieja mal copiada en la tablet se corrige sola al entrar.
  if(prof.courses)base.courses=prof.courses; // hereda los cursos que asignó el padre
  if(prof.videos)base.videos=prof.videos; // hereda los videos (clases) que asignó el padre
  if(base.geminiKey&&!prof.geminiKey){try{afDB.collection("families").doc(fid).collection("profiles").doc(uid).set({geminiKey:base.geminiKey},{merge:true});}catch(e){}} // súbela a su perfil para que persista
  S=base;if(typeof normalizeProfiles==="function")normalizeProfiles();
  localStorage.setItem("academiaFam2",JSON.stringify(S));
  current.profile=uid;if(typeof touchDay==="function")touchDay();
  enterHome();
 }).catch(function(){if(typeof screenGate==="function")screenGate();});}
function afErr(e){var c=(e&&e.code)||"";
 if(/too-many-requests/.test(c)||/unusual activity|too many/i.test((e&&e.message)||""))return "Hubo muchos intentos seguidos y Google bloqueó la entrada por un rato en este dispositivo. La cuenta está bien. Espera sin intentar y vuelve más tarde.";
 if(/wrong-password|invalid-cred|invalid-login/.test(c))return "Correo o contraseña incorrectos";
 if(/user-not-found/.test(c))return "No existe esa cuenta — usa \"Crear cuenta\"";
 if(/email-already-in-use/.test(c))return "Ese correo ya tiene cuenta — usa \"Entrar\"";
 if(/weak-password/.test(c))return "La contraseña debe tener al menos 6 caracteres";
 if(/invalid-email/.test(c))return "Ese correo no es válido";
 if(/network/.test(c))return "Sin conexión — intenta de nuevo";
 return (e&&e.message)||"No se pudo, intenta de nuevo";}
/* ---- Tarjeta de cuenta para el panel de padres ---- */
function afAccountCard(){
 if(!afCloudAvailable())
  return '<div class="card" id="acctbox"><h3>☁️ Cuenta en la nube</h3>'
   +'<p class="mut" style="margin-top:8px">No hay conexión con la nube en este momento. El progreso se guarda en este dispositivo; cuando vuelvas a tener internet podrás iniciar sesión y sincronizar.</p></div>';
 var u=afUser();
 if(u){
  return '<div class="card" id="acctbox"><h3>☁️ Cuenta de la familia</h3>'
   +'<p class="mut" style="margin:8px 0;line-height:1.6">Sesión iniciada como <b>'+esc(u.email)+'</b>.<br>El progreso de tus hijos se guarda en la nube y aparece en cualquier tablet o celular donde inicies sesión con este correo.</p>'
   +'<button class="pbtn" onclick="afManualSync()">🔄 Sincronizar ahora</button>'
   +'<button class="pbtn ghost" onclick="afLogout()">Cerrar sesión</button>'
   +'<p id="acctfb" style="margin-top:6px"></p></div>';
 }
 return '<div class="card" id="acctbox"><h3>☁️ Cuenta de la familia</h3>'
  +'<p class="mut" style="margin:8px 0;line-height:1.6">Crea tu cuenta (o entra) para que el progreso de tus hijos te siga en cualquier dispositivo y puedas verlo desde tu celular. Para pasar la app a otro equipo, inicia sesión con el mismo correo.</p>'
  +'<input type="email" id="acmail" placeholder="Tu correo" autocomplete="username">'
  +'<input type="password" id="acpass" placeholder="Contraseña (mínimo 6)" autocomplete="current-password">'
  +'<button class="pbtn" onclick="afDoLogin()">Entrar</button>'
  +'<button class="pbtn ghost" onclick="afDoSignup()">Crear cuenta nueva</button>'
  +'<p id="acctfb" style="margin-top:6px"></p></div>';}
function afManualSync(){var f=document.getElementById("acctfb");if(f)f.innerHTML='⏳ Sincronizando…';
 afPull(function(ok){if(f)f.innerHTML=ok?'<b style="color:var(--par-acc)">✓ Sincronizado</b>':'<b style="color:#B45309">No se pudo: revisa el internet. El avance sigue guardado en este aparato.</b>';if(ok&&document.getElementById("acctbox"))setTimeout(screenParentDash,800);});}
function afDoLogin(){var e=document.getElementById("acmail").value.trim(),p=document.getElementById("acpass").value,fb=document.getElementById("acctfb");
 if(!e||!p){fb.innerHTML='Escribe tu correo y contraseña';return;}
 fb.innerHTML='⏳ Entrando…';
 afLogin(e,p,function(err){if(err)fb.innerHTML='<b style="color:#DC2626">'+esc(afErr(err))+'</b>';else screenParentDash();});}
function afDoSignup(){var e=document.getElementById("acmail").value.trim(),p=document.getElementById("acpass").value,fb=document.getElementById("acctfb");
 if(!e||!p){fb.innerHTML='Escribe un correo y una contraseña (mínimo 6)';return;}
 fb.innerHTML='⏳ Creando tu cuenta…';
 afSignup(e,p,function(err){if(err)fb.innerHTML='<b style="color:#DC2626">'+esc(afErr(err))+'</b>';else{fb.innerHTML='<b style="color:var(--par-acc)">✓ ¡Cuenta creada!</b>';setTimeout(screenParentDash,900);}});}
/* permiso de los padres para la charla libre con IA (Groq) del hijo con cuenta propia */
function afSetMemberAI(childUid,on,cb){
 var u=afUser();if(!u||!afReady){if(cb)cb(false);return;}
 var mi={};mi[childUid]={agAI:!!on};
 Promise.all([
  afDB.collection("families").doc(u.uid).collection("profiles").doc(childUid).set({agAI:!!on,updatedAt:Date.now()},{merge:true}),
  afDB.collection("families").doc(u.uid).set({memberIndex:mi},{merge:true})
 ]).then(function(){if(cb)cb(true);}).catch(function(){if(cb)cb(false);});}
/* grado del hijo con cuenta propia: 0 = lo escoge el estudiante */
function afSetMemberGrade(childUid,g,cb){
 var u=afUser();if(!u||!afReady){if(cb)cb(false);return;}
 var d={grado:g||firebase.firestore.FieldValue.delete(),updatedAt:Date.now()},mi={};mi[childUid]={grado:g||null};
 if(g){d.type=g>=6?"teen":"kid";mi[childUid].type=d.type;}
 Promise.all([
  afDB.collection("families").doc(u.uid).collection("profiles").doc(childUid).set(d,{merge:true}),
  afDB.collection("families").doc(u.uid).set({memberIndex:mi},{merge:true})
 ]).then(function(){if(cb)cb(true);}).catch(function(){if(cb)cb(false);});}
