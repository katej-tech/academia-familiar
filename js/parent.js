/* ============ PANEL DE PADRES ============ */
function screenParentLogin(){setTheme("parent");
 render('<div style="margin-top:9vh"><div class="card"><h2>👨‍👩‍👧 Panel de padres</h2>'
 +'<p class="mut" style="margin:8px 0 14px">Ingresa tu PIN (inicial: 1234)</p>'
 +'<input type="password" id="pin" inputmode="numeric" placeholder="PIN">'
 +'<button class="pbtn" onclick="checkPin()">Entrar</button>'
 +'<button class="pbtn ghost" onclick="screenStart()">Volver</button><p id="fb"></p></div></div>');}
function checkPin(){
 if(document.getElementById("pin").value===S.pin){if(typeof preLeave==="function")preLeave();current.profile=null;PAR.tab="res";PAR.sel="";screenParentDash();}
 else document.getElementById("fb").innerHTML='<b style="color:#DC2626">PIN incorrecto</b>';}
function last7(){const ds=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
 ds.push(d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"));}return ds;}
function signalsBlock(p){
 const s=p.signals;if(!s)return'';
 const items=[];
 const pct=(o)=>o.n>=6?Math.round(o.err/o.n*100):null;
 const checkArea=(o,label,hint)=>{
  if(!o||o.n<6){items.push('<li><span class="tag" style="background:rgba(100,116,139,.12);color:#64748B">Sin datos aún</span> '+label+' <span class="mut">(necesita más práctica para evaluar)</span></li>');return;}
  const e=Math.round(o.err/o.n*100);
  const slow=o.slow?Math.round(o.slow/o.n*100):0;
  let color,word;
  if(e>=45){color="#DC2626";word="Atención";}else if(e>=25){color="#D97706";word="En proceso";}else{color="#16A34A";word="Bien";}
  items.push('<li><span class="tag" style="background:'+color+'22;color:'+color+'">'+word+'</span> <b>'+label+'</b>: '+e+'% de errores'+(slow>30?', y lee/responde despacio ('+slow+'% lento)':'')+'. <span class="mut">'+hint+'</span></li>');};
 checkArea(s.read,"Lectura y letras","Si hay muchos errores o lentitud constante, vale la pena que un profesional evalúe la lectura.");
 checkArea(s.math,"Matemáticas","Refuerza contando objetos reales antes de los números abstractos.");
 checkArea(s.en,"Inglés","Repetir el audio en voz alta cada día acelera mucho el progreso.");
 checkArea(s.seq,"Lógica y patrones","Los patrones desarrollan el razonamiento; juéguenlos juntos.");
 checkArea(s.nat,"Ciencias y cuerpo","Relacionen lo aprendido con el cuerpo real: señala dónde queda cada parte.");
 checkArea(s.soc,"Sociales y cultura general","Conversen sobre el barrio, las profesiones y el país; las trivias refuerzan la cultura general.");
 return '<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:800;color:var(--par-acc)">🔎 Señales de apoyo (orientativas)</summary>'
 +'<div style="background:#FEF9F3;border:1px solid #F0E0CC;border-radius:12px;padding:14px;margin-top:10px">'
 +'<p class="mut" style="margin-bottom:10px;font-size:.85rem"><b>Importante:</b> esto NO es un diagnóstico. Es solo un resumen de cómo le va por área para que tú decidas dónde reforzar o si consultar a un docente o especialista. Las dificultades de aprendizaje solo las diagnostica un profesional.</p>'
 +'<ul style="margin-left:18px;line-height:1.7;font-size:.92rem">'+items.join("")+'</ul></div></details>';}
function saveChild(id){const p=S.profiles[id];if(!p)return;
 p.name=document.getElementById("edName").value.trim()||p.name;
 p.alias=document.getElementById("edAlias").value.trim();
 const a=parseInt(document.getElementById("edAge").value,10);if(a)p.age=a;
 const gr=document.getElementById("edGrade");if(gr){const g=parseInt(gr.value,10);if(!g){p.grado=0;p.grAp=0;}else if(g!==p.grado){esApplyGrade(p,g,true);if(p.est)p.est.plan=null;}}
 const ai=document.getElementById("edAgAI");if(ai)p.agAI=ai.checked;
 save();screenParentDash();}
/* permiso de IA del hijo con cuenta propia */
function setMemberAI(uid,on){
 if(typeof afSetMemberAI!=="function")return;
 afSetMemberAI(uid,on,function(ok){toast(ok?(on?"✓ Activada: la verá al volver a entrar":"✓ Desactivada"):"No se pudo cambiar (revisa la conexión)",ok,2600);});}
/* hijo con cuenta propia: el grado define contenidos y menú. Se aplica la próxima vez que entre. */
function setMemberGrade(uid,g){
 if(typeof afSetMemberGrade!=="function")return;
 afSetMemberGrade(uid,parseInt(g,10)||0,function(ok){toast(ok?(g?"✓ Guardado: verá "+g+".º al volver a entrar":"✓ Ahora lo escoge el estudiante"):"No se pudo cambiar (revisa la conexión)",ok,2600);loadMembersInto();});}
function askDeleteChild(id){const p=S.profiles[id];if(!p)return;
 if(confirm('¿Eliminar a "'+p.name+'" y todo su progreso? No se puede deshacer.')){deleteProfile(id);PAR.tab="hijos";PAR.sel="";screenParentDash();}}
function inviteChild(){
 const name=document.getElementById("icName").value,age=document.getElementById("icAge").value,mail=document.getElementById("icMail").value,pass=document.getElementById("icPass").value;
 const fb=document.getElementById("icfb");
 if(typeof afInviteChild!=="function"||!afUser()){fb.innerHTML='Inicia sesión con tu cuenta primero';return;}
 fb.innerHTML='⏳ Creando la cuenta del hijo…';
 afInviteChild(mail,name,age,pass,function(err,uid,finalPass){
  if(err){
   if((err.code||"").indexOf("email-already-in-use")>=0){
    fb.innerHTML='<div style="background:#FFF6E5;border:2px solid #D97706;border-radius:12px;padding:12px;margin-top:6px"><b style="color:#B45309">Ese correo ya tiene una cuenta</b>'
     +'<p class="mut" style="font-size:.85rem;margin-top:6px;line-height:1.5">Es de un intento anterior. Para volver a crearla con una contraseña que tú definas: ve a la <b>consola de Firebase → Authentication → Users</b>, busca ese correo, bórralo (🗑️) y vuelve a crear el hijo aquí.<br>O si tu hijo ya sabe su contraseña, entra directo con ella.</p></div>';
    return;}
   fb.innerHTML='<b style="color:#DC2626">'+esc(typeof afErr==="function"?afErr(err):(err.message||"Error"))+'</b>';return;}
  const correo=(mail||"").trim().toLowerCase();
  fb.innerHTML='<div style="background:#E9F8F1;border:2px solid var(--par-acc);border-radius:12px;padding:12px;margin-top:6px">'
   +'<b style="color:var(--par-acc)">✓ ¡Cuenta de '+esc((name||"").trim())+' creada!</b>'
   +'<p style="margin:8px 0 4px">Dale estos datos para que entre con su propia cuenta:</p>'
   +'<p style="font-family:monospace;font-size:1rem">📧 Correo: <b>'+esc(correo)+'</b><br>🔑 Contraseña: <b>'+esc(finalPass)+'</b></p>'
   +'<p class="mut" style="font-size:.82rem;margin-top:6px">Anótala o cópiala ahora. Tu hijo puede cambiarla después con "¿Olvidaste tu contraseña?".</p></div>';
  document.getElementById("icName").value="";document.getElementById("icMail").value="";document.getElementById("icAge").value="";document.getElementById("icPass").value="";
  loadMembersInto();},parseInt(document.getElementById("icGrade").value,10)||0);}
function removeMember(uid,name){
 if(!confirm('¿Eliminar a "'+name+'" por completo? Se borra su progreso y su cuenta de acceso. No se puede deshacer.'))return;
 if(typeof afRemoveMember!=="function")return;
 const box=document.getElementById("membersBox");if(box)box.innerHTML='<p class="mut">⏳ Eliminando…</p>';
 afRemoveMember(uid,function(res){
  if(res&&res.authDeleted)toast&&toast("✓ "+esc(name)+" eliminado por completo. Ese correo queda libre.",true,2200);
  else toast&&toast("Datos de "+esc(name)+" borrados. (Si cambió su contraseña, su cuenta de acceso queda; bórrala en la consola para reusar el correo.)",false,3500);
  if(typeof loadMembersInto==="function")loadMembersInto();});}
function toggleKeyVisible(){const i=document.getElementById("gkey");i.type=i.type==="password"?"text":"password";}
async function testGeminiKey(){
 const k=document.getElementById("gkey").value.trim();
 const fb=document.getElementById("keyfb");
 if(!k){fb.innerHTML='<b style="color:#DC2626">Escribe la clave primero</b>';return;}
 if(/\s/.test(k)||k.length<20){
  fb.innerHTML='<b style="color:#D97706">⚠ Esa clave parece incompleta</b>'
  +'<p class="mut" style="font-size:.85rem;margin-top:4px">La clave no lleva espacios ni saltos de línea y es larga (20 caracteres o más). Cópiala con el botón 📋 desde <b>aistudio.google.com/apikey</b> (no la escribas a mano).</p>';return;}
 fb.innerHTML='⏳ Probando con Google…';
 const models=["gemini-3.5-flash-lite","gemini-flash-latest","gemini-2.5-flash"];
 let res=null,m="",status=0;
 try{
  for(const mod of models){
   res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+mod+":generateContent?key="+encodeURIComponent(k),
    {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"Responde solo: OK"}]}]})});
   status=res.status;
   if(res.ok)break;
   try{const j=await res.json();m=(j.error&&j.error.message)||"";}catch(e){}
   if(status!==404)break; // 404 = ese modelo no existe, probar el siguiente; otro error = parar
  }
  if(res&&res.ok){S.geminiKey=k;save();parKeyShare();
   fb.innerHTML='<b style="color:#16A34A">✓ ¡Funciona! Clave guardada.</b> <span class="mut">'+parKeyWho()+'</span>';return;}
  // diagnóstico en español según el motivo real
  const low=(m||"").toLowerCase();
  let hint;
  if(/referer|referrer|blocked/.test(low))
   hint='Tu clave tiene <b>restricción de sitios web</b> y bloquea esta app. Solución: en Google Cloud → Credenciales → tu clave → <b>Restricciones de aplicación</b>, elige <b>"Ninguna"</b>, o agrega <code>katej-tech.github.io/*</code> y <code>localhost/*</code> a los sitios permitidos.';
  else if(/api[\s_]*key[\s_]*not[\s_]*valid|invalid.*key|api_key_invalid/.test(low))
   hint='La clave está <b>mal copiada o es de otro tipo</b>. Bórrala y pega de nuevo la de <b>aistudio.google.com/apikey</b> con el botón 📋 (no a mano).';
  else if(/permission|disabled|service|not been used|enable/.test(low))
   hint='Falta <b>habilitar la API</b>. Entra a <b>aistudio.google.com/apikey</b> y crea la clave ahí (eso activa la API solo). Si la creaste en Google Cloud, habilita <b>"Generative Language API"</b>.';
  else if(/quota|exceeded|resource_exhausted/.test(low))
   hint='Llegaste al <b>límite gratuito de hoy</b>. Espera unas horas o crea otra clave.';
  else hint='Copia la clave de nuevo desde <b>aistudio.google.com/apikey</b>. Si persiste, crea una clave nueva ahí.';
  fb.innerHTML='<b style="color:#DC2626">✗ No funcionó (error '+status+')</b>'
   +(m?'<br><span class="mut" style="font-size:.8rem">'+esc(m.slice(0,150))+'</span>':'')
   +'<p style="font-size:.88rem;margin-top:6px;line-height:1.5">'+hint+'</p>';
 }catch(e){fb.innerHTML='<b style="color:#DC2626">Sin conexión a internet — intenta de nuevo</b>';}}
function coursesCard(){
 var cs=(typeof courses==="function")?courses():(S.courses||[]);
 var list=cs.length?cs.map(function(c,i){return '<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--par-line)"><span style="flex:1;font-size:.9rem"><b>'+esc(c.t)+'</b><br><span class="mut" style="font-size:.75rem">'+esc(c.area||"")+'</span></span><button class="pbtn danger" style="padding:6px 12px;margin:0" onclick="removeCourse('+i+')">✕</button></div>';}).join(""):'<p class="mut" style="margin:8px 0">No hay cursos aún.</p>';
 return '<div class="card"><h3>🎓 Cursos externos (Udemy u otros)</h3>'
  +'<p class="mut" style="margin:8px 0;line-height:1.5">Asigna links de cursos. A tus hijos les aparecen en <b>🎓 Cursos</b> y se abren en el navegador (tu hijo entra con su propia cuenta de Udemy). Recomendado: cursos <b>en español</b> y aptos para su edad.</p>'
  +list
  +'<p class="mut" style="margin:12px 0 4px">Agregar curso nuevo:</p>'
  +'<input type="text" id="cvT" placeholder="Nombre del curso (ej: Inglés A1)">'
  +'<input type="text" id="cvA" placeholder="Área (ej: Matemáticas, Inglés, Excel)">'
  +'<input type="text" id="cvU" placeholder="Link del curso (https://www.udemy.com/...)">'
  +'<button class="pbtn" onclick="addCourse()">➕ Agregar curso</button><span id="cvfb"></span></div>';
}
function addCourse(){
 var t=(document.getElementById("cvT").value||"").trim();
 var a=(document.getElementById("cvA").value||"").trim();
 var u=(document.getElementById("cvU").value||"").trim();
 var fb=document.getElementById("cvfb");
 if(!t||!u){if(fb)fb.innerHTML=' <b style="color:#D97706">Pon el nombre y el link</b>';return;}
 if(!/^https?:\/\//i.test(u)){if(fb)fb.innerHTML=' <b style="color:#D97706">El link debe empezar por https://</b>';return;}
 (typeof courses==="function"?courses():(S.courses=S.courses||[])).push({t:t,u:u,area:a||"📚 Otros"});
 save();if(typeof afSharePayloadWithChildren==="function")afSharePayloadWithChildren({courses:S.courses});
 screenParentDash();
}
function removeCourse(i){var cs=(typeof courses==="function")?courses():(S.courses||[]);cs.splice(i,1);save();if(typeof afSharePayloadWithChildren==="function")afSharePayloadWithChildren({courses:S.courses});screenParentDash();}
function exportData(){
 const blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="academia-respaldo-"+todayStr()+".json";a.click();}
function importData(ev){
 const f=ev.target.files[0];if(!f)return;
 const r=new FileReader();
 r.onload=()=>{try{const base=JSON.parse(JSON.stringify(DEFAULT_STATE));deepMerge(base,JSON.parse(r.result));S=base;if(typeof normalizeProfiles==="function")normalizeProfiles();save();screenParentDash();}catch(e){alert("Archivo no válido");}};
 r.readAsText(f);}

/* ============ DIAGNOSTICO COMPLETO DE LA IA (paso a paso, con informe copiable) ============ */
let AID={log:[]};
function screenAiDiag(){setTheme("parent");
 render('<div class="topbar"><button class="back" onclick="screenParentDash()">←</button><b style="font-size:1.1rem">Diagnóstico de la IA</b></div>'
 +'<h2 style="margin-bottom:4px">🩺 Diagnóstico de la IA</h2>'
 +'<p class="mut" style="margin-bottom:12px">Prueba la clave de Gemini paso a paso y muestra el error EXACTO de Google (si lo hay).</p>'
 +'<div class="card">'
 +'<p class="mut" style="margin-bottom:4px">Clave a probar (se usa la guardada; puedes pegar otra):</p>'
 +'<input type="password" id="aidKey" placeholder="Pega aquí la clave" value="'+esc(S.geminiKey||"")+'">'
 +'<button class="pbtn" onclick="aiDiagRun()">▶️ Ejecutar diagnóstico</button>'
 +'<button class="pbtn ghost" onclick="aiDiagImg()">🖼️ Probar también generación de imágenes</button>'
 +'</div>'
 +'<div id="aidout"></div>'
 +'<div id="aidcopy"></div>');}
function aidRow(icon,title,detail){
 return '<div style="display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--par-line)">'
 +'<span style="font-size:1.2rem;flex:none">'+icon+'</span>'
 +'<div style="flex:1"><b style="font-size:.95rem">'+title+'</b>'
 +(detail?'<p class="mut" style="font-size:.82rem;margin-top:3px;line-height:1.5;word-break:break-word">'+detail+'</p>':'')+'</div></div>';}
function aidPaint(){
 const out=document.getElementById("aidout");
 if(out)out.innerHTML='<div class="card">'+AID.rows.join("")+(AID.verdict?'<div style="margin-top:10px;padding:12px;border-radius:12px;background:'+(AID.okAll?'#DCFCE7':'#FEF2F2')+';border:2px solid '+(AID.okAll?'#16A34A':'#DC2626')+'"><b>'+AID.verdict+'</b><p style="font-size:.88rem;margin-top:6px;line-height:1.55">'+(AID.fix||"")+'</p></div>':'')+'</div>';
 const cp=document.getElementById("aidcopy");
 if(cp&&AID.done)cp.innerHTML='<button class="pbtn ghost" onclick="aiDiagCopy()">📋 Copiar informe (para pedir ayuda)</button><span id="aidcopyfb"></span>';}
async function aiDiagRun(){
 const k=(document.getElementById("aidKey").value||"").trim();
 AID={rows:[],log:[],done:false,okAll:false,verdict:"",fix:""};
 const push=(icon,title,detail)=>{AID.rows.push(aidRow(icon,title,detail));AID.log.push(title+(detail?" | "+detail:""));aidPaint();};
 // PASO 1: formato
 if(!k)return push("❌","Paso 1: No hay clave","Pega la clave en el campo de arriba.");
 if(/\s/.test(k)||k.length<20){AID.done=true;AID.verdict="✗ La clave parece incompleta";AID.fix="No debe tener espacios ni saltos de línea y debe ser larga (20 caracteres o más). Cópiala con el botón de copiar de <b>aistudio.google.com/apikey</b> (no a mano). Largo actual: "+k.length+" caracteres.";
  push("❌","Paso 1: Formato de la clave","Empieza con: "+esc(k.slice(0,6))+"… · largo: "+k.length);aidPaint();return;}
 push("✅","Paso 1: Formato correcto","…"+esc(k.slice(-4))+" · "+k.length+" caracteres");
 // PASO 2: listar modelos (verifica clave + restricciones + API habilitada)
 let st=0,msg="",reason="";
 try{
  const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?key="+encodeURIComponent(k));
  st=r.status;
  if(r.ok){const j=await r.json();push("✅","Paso 2: Conexión con Google OK","La clave es válida y este sitio NO está bloqueado ("+((j.models||[]).length)+" modelos disponibles)");}
  else{try{const j=await r.json();msg=(j.error&&j.error.message)||"";reason=(j.error&&j.error.status)||"";}catch(e){}
   push("❌","Paso 2: Google respondió error "+st,esc(msg.slice(0,220)));}
 }catch(e){st=-1;push("❌","Paso 2: Sin conexión con Google",esc(String(e&&e.message||e).slice(0,150))+" — ¿hay internet? ¿un bloqueador/firewall?");}
 if(st!==200){
  AID.done=true;AID.okAll=false;
  const low=(msg||"").toLowerCase();
  if(st===-1){AID.verdict="✗ No hay conexión con los servidores de Google";AID.fix="Revisa el internet del dispositivo. Si usas un bloqueador de anuncios o control parental de red, permite <b>generativelanguage.googleapis.com</b>.";}
  else if(/referer|referrer|blocked|http referrer/i.test(low)){AID.verdict="✗ CONFIRMADO: la clave tiene restricción de sitios web y bloquea esta app";AID.fix="En <b>console.cloud.google.com</b> → APIs y servicios → Credenciales → tu clave → <b>Restricciones de aplicación</b> → elige <b>Ninguna</b> (o agrega <code>katej-tech.github.io/*</code>). Guarda y espera 5 minutos. O MÁS FÁCIL: crea una clave nueva en <b>aistudio.google.com/apikey</b> y usa esa.";}
  else if(/api key not valid|api_key_invalid|invalid api key/i.test(low)){AID.verdict="✗ CONFIRMADO: la clave no es válida";AID.fix="La clave está mal copiada, fue borrada, o es de otro servicio de Google (Maps, Firebase…). Entra a <b>aistudio.google.com/apikey</b>, crea/copia la clave de <b>Gemini</b> con el botón 📋 y pégala aquí.";}
  else if(/not been used|disabled|enable|service_disabled/i.test(low)){AID.verdict="✗ CONFIRMADO: falta habilitar la API Generative Language en tu proyecto";AID.fix="La clave existe pero su proyecto no tiene la API activa. Solución fácil: crea la clave en <b>aistudio.google.com/apikey</b> (la activa sola). O en Google Cloud busca <b>Generative Language API</b> y dale Habilitar.";}
  else if(st===429||/quota|exhausted/i.test(low)){AID.verdict="✗ Límite gratuito agotado por hoy";AID.fix="La clave funciona pero se acabó la cuota gratis del día. Espera unas horas (se reinicia a medianoche, hora del Pacífico) o crea otra clave en otro proyecto.";}
  else{AID.verdict="✗ Error "+st+(reason?" ("+reason+")":"");AID.fix="Mensaje de Google: "+esc(msg.slice(0,220))+". Copia el informe y pégalo en el chat para ayudarte.";}
  aidPaint();return;}
 // PASO 3: generar texto de verdad
 try{
  const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key="+encodeURIComponent(k),
   {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"Responde SOLO la palabra: hola"}]}]})});
  if(r.ok){const j=await r.json();const t=(j.candidates&&j.candidates[0].content.parts.map(p=>p.text||"").join(""))||"";
   push("✅","Paso 3: Generación de texto OK","Gemini respondió: “"+esc(t.slice(0,40))+"”");
   AID.done=true;AID.okAll=true;AID.verdict="✓ ¡TODO FUNCIONA! La IA está lista en este dispositivo";
   AID.fix="Guardando esta clave… Los cuentos, trivias y dibujos con IA ya deben funcionar aquí. Si en la tablet del niño no funciona, abre este mismo diagnóstico allá (la clave vive en cada dispositivo) o usa 🔑 Activar IA en la cuenta del niño.";
   S.geminiKey=k;save();if(typeof afShareKeyWithChildren==="function")afShareKeyWithChildren(k);if(typeof afPush==="function")afPush();
  }else{let m="";try{const j=await r.json();m=(j.error&&j.error.message)||"";}catch(e){}
   push("❌","Paso 3: Error al generar texto ("+r.status+")",esc(m.slice(0,220)));
   AID.done=true;
   AID.verdict=(r.status===429||/quota/i.test(m))?"✗ La clave es válida pero se agotó la cuota gratis de hoy":"✗ La conexión sirve pero la generación falla ("+r.status+")";
   AID.fix=(r.status===429||/quota/i.test(m))?"Espera unas horas o crea una clave en otro proyecto de <b>aistudio.google.com/apikey</b>.":"Copia el informe y pégalo en el chat para revisarlo.";}
 }catch(e){AID.done=true;push("❌","Paso 3: Falló la generación",esc(String(e&&e.message||e).slice(0,150)));AID.verdict="✗ Error inesperado generando texto";AID.fix="Copia el informe y pégalo en el chat.";}
 aidPaint();}
async function aiDiagImg(){
 const k=(document.getElementById("aidKey").value||S.geminiKey||"").trim();
 if(!k)return;
 AID.rows=AID.rows||[];const push=(icon,title,detail)=>{AID.rows.push(aidRow(icon,title,detail));AID.log.push(title+(detail?" | "+detail:""));aidPaint();};
 push("⏳","Paso 4: Probando generación de imágenes…","(esto gasta un poquito de cuota)");
 try{
  const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key="+encodeURIComponent(k),
   {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"a single red circle, white background"}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}})});
  AID.rows.pop();AID.log.pop();
  if(r.ok){const j=await r.json();const parts=(j.candidates&&j.candidates[0].content&&j.candidates[0].content.parts)||[];
   const img=parts.find(p=>p.inlineData);
   push(img?"✅":"⚠️","Paso 4: Imágenes "+(img?"OK":"respondió sin imagen"),img?"El modelo de imágenes funciona — los dibujos IA y las ilustraciones de cuentos servirán":"Respondió pero sin imagen; puede ser temporal, prueba de nuevo");}
  else{let m="";try{const j=await r.json();m=(j.error&&j.error.message)||"";}catch(e){}
   push("❌","Paso 4: Imágenes fallan ("+r.status+")",esc(m.slice(0,200))+(r.status===429?" — cuota agotada; el texto puede seguir funcionando":""));}
 }catch(e){AID.rows.pop();AID.log.pop();push("❌","Paso 4: Imágenes fallan",esc(String(e&&e.message||e).slice(0,150)));}
 aidPaint();}
function aiDiagCopy(){
 const txt="DIAGNOSTICO IA Academia Familiar "+(new Date().toISOString())+"\n"+AID.log.join("\n")+"\nVeredicto: "+AID.verdict.replace(/<[^>]+>/g,"");
 const fb=document.getElementById("aidcopyfb");
 try{navigator.clipboard.writeText(txt).then(()=>{if(fb)fb.innerHTML=' <b style="color:#16A34A">✓ Copiado</b>';});}
 catch(e){if(fb)fb.innerHTML=' <b style="color:#DC2626">No se pudo copiar</b>';}}

/* regla «primero el examen del cole»: por hijo (Panel de padres) */
function examRuleRowHTML(p,key){
 const r=examRuleOf(p),st=examReqOf(p),done=st.filter(function(x){return x.ok;}).length,cur=!r.on?"off":String(r.thr);
 return '<div style="background:#FEF9C3;border-radius:14px;padding:10px 12px;margin:10px 0"><b>📝 Modo examen (bloquear lo demás hasta superar el examen)</b> <span class="mut">('+done+'/'+st.length+' temas superados)</span>'
  +'<div class="mut" style="font-size:.82rem;margin:4px 0 6px">Está <b>apagada</b> (todo abierto). Si la activas, mientras no supere los temas del examen (sumas llevando, restas prestando, problemas, números de 4 cifras, oración, sujeto, predicado, verbo, mayúscula y tiempos verbales) el resto de la app queda bloqueado; Calma, Mi día y Examen siempre siguen abiertos.</div>'
  +'<select onchange="setExamRule(\''+key+'\',this.value)" style="margin:0"><option value="80"'+(cur==="80"?" selected":"")+'>Activada · superar con 80 %</option><option value="70"'+(cur==="70"?" selected":"")+'>Activada · superar con 70 % (recomendado)</option><option value="60"'+(cur==="60"?" selected":"")+'>Activada · superar con 60 %</option><option value="100"'+(cur==="100"?" selected":"")+'>Activada · 100 %</option><option value="off"'+(cur==="off"?" selected":"")+'>Apagado (todo abierto)</option></select></div>';}

/* prueba rápida de la clave de Groq (respaldo de IA) */
async function testGroqKey(){
 const el=document.getElementById("gqkey"),fb=document.getElementById("gqfb");if(!el||!fb)return;
 const k=el.value.trim();if(!k){fb.innerHTML='<b style="color:#DC2626">Pega la clave primero</b>';return;}
 fb.innerHTML='⏳ Probando con Groq…';const prev=S.groqKey;S.groqKey=k;
 try{await groqJSON('Responde SOLO este JSON: {"ok":true}');save();fb.innerHTML='<b style="color:var(--par-acc)">✓ La clave de Groq funciona. Queda guardada como respaldo.</b>';if(typeof afSharePayloadWithChildren==="function")afSharePayloadWithChildren({groqKey:k});}
 catch(e){S.groqKey=prev;fb.innerHTML='<b style="color:#DC2626">✗ '+esc(e.message||"No funcionó")+'</b>';}}
