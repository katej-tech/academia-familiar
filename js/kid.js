/* ============ PANTALLA INICIAL ============ */
/* recordatorio: si jugó ayer y hoy no, avisa que la racha está en riesgo */
function streakReminderHTML(){
 const y=new Date();y.setDate(y.getDate()-1);
 const ys=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
 const msgs=[];
 Object.keys(S.profiles).forEach(k=>{const p=S.profiles[k];
  if(p.streak>0&&p.lastDay===ys)msgs.push("🔥 <b>"+esc(p.name)+"</b>: ¡juega hoy para no perder tu racha de "+p.streak+(p.streak===1?" día":" días")+"!");});
 if(!msgs.length)return "";
 return '<div class="card" style="border:3px solid #F59E0B;background:#FFF7E0;font-size:1rem;line-height:1.6">'+msgs.join("<br>")+'</div>';}
function screenStart(){setTheme("parent");if(typeof preLeave==="function"&&!(typeof afMember!=="undefined"&&afMember))preLeave();current.profile=null;if(typeof afFresh==="function")afFresh(); /* trae lo que se hizo en otro aparato antes de escoger perfil */
 if(typeof stopGames==="function")stopGames();
 if(typeof startUsageTracking==="function")startUsageTracking();
 if(typeof recStart==="function")recStart();
 // SOLO un hijo invitado de verdad (cuenta propia amarrada a una familia) entra directo a su perfil.
 // El padre/dueño SIEMPRE ve la selección y el panel de padres.
 if(typeof afMember!=="undefined"&&afMember&&afMember.familyId){
  const pid=(S.childProfile&&S.profiles[S.childProfile])?S.childProfile:Object.keys(S.profiles)[0];
  if(pid){current.profile=pid;touchDay();save();return enterHome();}
 }
 if(S.wiz&&typeof screenFamilia==="function")return screenFamilia();
 // padre/dueño: limpiar marca de "estudiante" si quedó de una versión anterior
 if(S.role==="child"){S.role="parent";S.childProfile=null;save();}
 const cards=childProfiles().filter(p=>p.type!=="adulto").map(p=>{
  const sub=typeof esGradeOf==="function"?esGradeOf(p)+".º de "+(p.type==="teen"?"bachillerato":"primaria"):"";
  const agetxt=p.age?(" · "+p.age+" años"):"";
  return '<div class="card profilecard" onclick="enterProfile(\''+p.id+'\')"><span class="av">'+(p.emoji||"🙂")+'</span><b style="font-size:1.35rem">'+esc(p.name)+'</b><br><span class="mut">'+sub+agetxt+'</span></div>';
 }).join("");
 const adultP=childProfiles().find(p=>p.type==="adulto");
 const adultCard='<div class="card profilecard" onclick="enterAdultProfile()"><span class="av">'+(adultP?(adultP.emoji||"🧑"):"🧑")+'</span><b style="font-size:1.35rem">Mi perfil</b><br><span class="mut">Idiomas · Python · Saber 11</span></div>';
 render('<div style="margin-top:6vh">'
 +'<div class="center"><img class="applogo sm" src="icons/icon.svg" alt=""></div><h1 class="title center" style="font-size:2rem">Academia Familiar</h1>'
 +'<p class="center mut" style="margin-bottom:22px;font-size:1.05rem">¿Quién va a aprender hoy?</p>'
 +streakReminderHTML()
 +cards
 +adultCard
 +'<p class="center" style="margin-top:20px"><button class="pbtn ghost" onclick="screenParentLogin()">👨‍👩‍👧 Panel de padres</button></p>'
 +'<p class="center" style="margin-top:6px"><button class="pbtn ghost" style="font-size:.92rem" onclick="doLogout()">🚪 Cerrar sesión / cambiar de cuenta</button></p></div>');}
function enterProfile(id){if(!S.profiles[id])return;current.profile=id;touchDay();save();enterHome();}
/* la primera vez pregunta grado y gustos; después entra directo a su inicio */
function enterHome(){if(typeof startUsageTracking==="function")startUsageTracking(); /* los hijos con cuenta propia no pasan por screenStart: sin esto no se contaban sus minutos ni su conexión */
 if(profType()==="adulto")return screenAdultHome();if(typeof esFirst==="function"&&esFirst())return;if(profType()==="teen")screenTeenHome();else screenKidMap();}
function enterAdultProfile(){enterProfile(getOrCreateAdultProfile());}
function enterKid(){enterProfile("nino");}
function enterTeen(){enterProfile("nina");}

/* ============ MAPA DE AVENTURA (NIÑO) ============ */
/* MUNDOS temáticos: cada uno agrupa temas y se juega con el motor infinito */
const KID_WORLDS=[
 {id:"mate",ic:"🔢",nm:"Matemáticas",color:"green",cat:"cole",topics:["sumas2","restas2","restapres","sumas3","multi","mayorMenor","decenas","numpalabra","palabra_num","problemas2","poligonos","diagramas"],topics3:["num5","sumas4","tablas","multi1","divi","fracc","perim","medidas3","prob3","diagramas"],desc:"Sumas, restas, problemas, polígonos y diagramas de barras",desc3:"Números grandes, tablas, dividir, fracciones, perímetro"},
 {id:"lenguaje",ic:"📚",nm:"Lenguaje",color:"red",cat:"cole",topics:["sustantivos","silabas","ortografia","narracion"],topics3:["sust3","adj3","verbos3","acentos","puntu","sinant","textos","ortografia"],desc:"Sustantivos, sílabas, ortografía y cuentos",desc3:"Sustantivos, adjetivos, verbos, tildes, puntuación y textos"},
 {id:"ciencias",ic:"🌎",nm:"Ciencias",color:"green",cat:"cole",topics:["ciclo_agua","cuerpo_es","cuerpo_partes","sistemas","natura","alimentos","tierra"],topics3:["anim3","plantas3","materia3","ecosis","solar3","sistemas"],desc:"El cuerpo, los alimentos, la Tierra y el espacio",desc3:"Animales, plantas, materia, ecosistemas y sistema solar"},
 {id:"cuerpo",ic:"🫀",nm:"El cuerpo humano",color:"red",cat:"cole",special:"body",topics:["cuerpo_partes","sistemas","cuerpo_es"],desc:"Señala las partes y aprende los sistemas"},
 {id:"planetario",ic:"🪐",nm:"Centro espacial",color:"blue",cat:"cole",special:"planetario",topics:["tierra"],desc:"Explora los planetas, misiones y dibuja el tuyo"},
 {id:"sociales",ic:"🌎",nm:"Sociales y trivias",color:"blue",cat:"cole",special:"social",topics:["geografia","sociales","cultura","informatica"],topics3:["colombia3","orient","municipio","simbolos","geografia"],desc:"Banderas, geografía, sociales y cultura"},
 {id:"calendario",ic:"📅",nm:"Tiempo",color:"blue",cat:"cole",topics:["tiempo","diasES","mesesES","ordinales"],desc:"Días, meses y orden"},
 {id:"reloj",ic:"🕐",nm:"Aprende la hora",color:"yellow",cat:"cole",special:"clock",desc:"Lee el reloj: en punto y y media"},
 {id:"ingles",ic:"🔤",nm:"Inglés con voz",color:"red",cat:"en",topics:["en_animals","en_colors","en_body","en_house","en_numbers","en_days","en_phrases"],topics3:["en_family","en_school","en_food","en_actions","en_weather","en_clothes","en_days","en_phrases"],desc:"Escucha y aprende inglés",en:true},
 {id:"audiolibrosen",ic:"🎧",nm:"Audiobooks (3 levels)",color:"blue",cat:"en",special:"audiobooks",desc:"Stories read aloud with a 3D book: levels 1, 2 and 3"},
 {id:"engplay",ic:"🎒",nm:"English Playground",color:"purple",cat:"en",special:"engplay",desc:"Libros de solapas 3D, sustantivos, plurales, a/an, rimas…"},
 {id:"cuentosen",ic:"🇬🇧",nm:"Cuentos en inglés",color:"blue",cat:"en",special:"storiesEN",desc:"Lee y toca para traducir"},
 {id:"lectura",ic:"📖",nm:"Cuentos",color:"yellow",cat:"leer",special:"stories",desc:"Cuentos ilustrados y comprensión"},
 {id:"letras",pre:true,ic:"🔤",nm:"Letras y palabras",color:"red",cat:"leer",special:"letters",desc:"Letras 3D, sonidos, sílabas, palabras y fichas de caligrafía"},
 {id:"gramatica",ic:"🏷️",nm:"Sustantivo, adjetivo y verbo",color:"blue",cat:"leer",special:"grammar",desc:"Aprende y practica los tipos de palabras con juegos"},
 {id:"genero",ic:"👫",nm:"Género y número",color:"purple",cat:"leer",special:"gender",desc:"Masculino y femenino, singular y plural, y que todo concuerde"},
 {id:"palabras2",ic:"🔤",nm:"Palabras avanzadas",color:"yellow",cat:"leer",special:"words2",desc:"Sílaba tónica, sinónimos, antónimos, mp/mb y r/rr"},
 {id:"audiolibros",ic:"🎧",nm:"Audiolibros por nivel",color:"purple",cat:"leer",special:"audiobooks",desc:"Un libro 3D que se lee solo: 3 niveles en español e inglés"},
 {id:"escritura",ic:"✍️",nm:"Escribir bien",color:"white",cat:"leer",special:"writing",desc:"Ordena frases y letras"},
 {id:"logicavisual",ic:"🔷",nm:"Lógica visual 3D",color:"purple",cat:"pensar",special:"logiclab",desc:"Patrones, matrices, torres de cubos y balanzas"},
 {id:"comprension",ic:"🔎",nm:"Comprensión lectora",color:"yellow",cat:"leer",special:"readcomp",desc:"Lee, responde y encuentra las pistas"},
 {id:"logica",ic:"🧩",nm:"Lógica y genio",color:"purple",cat:"pensar",topics:["logica","secuencias","ordinales","acertijos"],desc:"Acertijos, adivinanzas y patrones"},
 {id:"ubicacion",pre:true,ic:"🧭",nm:"¿Dónde está?",color:"yellow",cat:"pensar",topics:["izqder"],desc:"Izquierda, derecha, sobre y debajo"},
 {id:"cerebro",ic:"🧠",nm:"Cerebro en forma",color:"purple",cat:"pensar",special:"brain",desc:"Memoria y concentración: secuencias, números e intrusos"},
 {id:"ajedrez",ic:"♟️",nm:"Ajedrez",color:"red",cat:"pensar",special:"chess",desc:"Cómo se mueve cada pieza, su valor y trucos para empezar bien"},
 {id:"trucosmate",ic:"🧮",nm:"Trucos de matemáticas",color:"green",cat:"cole",special:"mathtricks",desc:"Hacer diez, dobles, conteo salteado, resta hacia adelante, estimar"},
 {id:"juegos",ic:"🎮",nm:"Todos los juegos",color:"blue",cat:"jugar",special:"games",desc:"Trivias, arcade, letras y más"}];
/* lo de cada mundo según el grado del niño (2.º por defecto; 3.º cuando pasa la prueba) */
/* la ruta del año existe para 2.º y 3.º; en otros grados sirve de preparación o repaso */
function kidRuta(){const g=typeof esG==="function"?esG():kidG();return g<2?"Camino a 2.º":g>3?"Repaso de 3.º":"Mi "+kidG()+".º grado";}
function kidG(){return typeof kidGrade==="function"?kidGrade():2;}
function wTopics(w){return (kidG()>=3&&w.topics3)?w.topics3:(w.topics||[]);}
function wOK(w){return !w.pre;} /* sin actividades de preescolar: solo lo del grado */
const KID_CATS=[["cole","📚 Aprende para el cole"],["en","🇬🇧 Inglés"],["leer","📖 Leer y escribir"],["pensar","🧩 Pensar"],["jugar","🎮 Jugar"]];
let curNode=null;
function worldBtn(w,p){
 const done=(p.worldWins&&p.worldWins[w.id])||0;
 return '<button class="kbtn '+w.color+'" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="openWorld(\''+w.id+'\')">'
  +'<span style="font-size:clamp(2.2rem,10vw,2.8rem)">'+w.ic+'</span>'
  +'<span style="flex:1"><span style="font-size:clamp(1.1rem,5vw,1.35rem)">'+w.nm+'</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">'+((kidG()>=3&&w.desc3)||w.desc)+(done?' · ✅ '+done:'')+'</span></span></button>';}
/* tile grande de menú (lleva a un submenú) */
function hubTile(onclick,ic,title,sub,color){
 return '<button class="kbtn '+color+'" style="text-align:left;display:flex;align-items:center;gap:14px;margin:0" onclick="'+onclick+'">'
  +'<span style="font-size:clamp(2.4rem,12vw,3rem)">'+ic+'</span>'
  +'<span style="flex:1"><span style="font-size:clamp(1.15rem,5.2vw,1.4rem)">'+title+'</span><br><span style="font-size:.76rem;opacity:.85;font-weight:500">'+sub+'</span></span>'
  +'<span style="font-size:1.4rem;opacity:.6">›</span></button>';}
/* ===== HUB principal: pocas opciones, sin scroll largo ===== */
function screenKidMap(){setTheme("kid");if(typeof stopGames==="function")stopGames();
 const p=prof();const pet=(typeof legendaryPet==="function"&&legendaryPet())||petStage(p.xp);
 render(topbar("screenStart()")
 +(typeof kidHeroHTML==="function"?kidHeroHTML():'<div class="card"><h1 class="title">¡Hola, '+esc(p.name)+'!</h1></div>')
 +(typeof examHubCardHTML==="function"?examHubCardHTML():"")
 +(typeof expHomeHTML==="function"&&!(typeof examLocked==="function"&&examLocked())?expHomeHTML():"")
 +(typeof examLocked==="function"&&examLocked()?"":typeof kzOn==="function"&&kzOn()?kzHomeHTML()+mgHomeHTML():(typeof mgHomeHTML==="function"?mgHomeHTML():"")+(typeof kidNextStepHTML==="function"?kidNextStepHTML():"")+(typeof esHomeHTML==="function"?esHomeHTML():"")+(typeof screenGrado2==="function"?'<button class="nextstep" style="background:linear-gradient(135deg,#10B981,#3B82F6);box-shadow:0 12px 26px rgba(59,130,246,.32)" onclick="screenGrado2()"><span class="ns-ic">🎓</span><span><b>'+kidRuta()+'</b><span class="s">La ruta del año, periodo por periodo</span></span><span class="go">▶</span></button>':"")+(typeof dailyPathCardHTML==="function"?dailyPathCardHTML():"")+missionsHTML())
 +(typeof screenAgentTalk==="function"&&!(typeof examLocked==="function"&&examLocked())?'<div class="agduo"><button onclick="screenAgentTalk()">'+agPic(agSt().ch,86,.9)+'<b>Habla con '+AG_CHARS[agSt().ch].nm+'</b><small>en inglés</small></button><button onclick="screenAgentMath()">'+agPic("magma",86,.9)+'<b>Profe Magma</b><small>matemáticas</small></button></div>':"")
 +hubApps());
 if(typeof stageMascot==="function")stageMascot("heroM","kid");if(typeof agPortraits==="function")agPortraits();if(typeof kzPaint==="function"&&document.getElementById("kzMap"))kzPaint();}
/* ===== apps por iconos, como la pantalla de un celular ===== */
function appIcon(onclick,ic,label,bg,opts){
 opts=opts||{};
 if(typeof examLocked==="function"&&examLocked()&&!examExempt(onclick)){onclick="screenExamLock()";opts=Object.assign({},opts,{locked:true,badge:"🔒"});}
 const badge=opts.badge?'<span class="badge">'+opts.badge+'</span>':'';
 return '<button class="app'+(opts.locked?" locked":"")+'" onclick="'+onclick+'">'
  +'<span class="ic" style="background:'+bg+'">'+ic+badge+'</span>'
  +'<span class="lb">'+label+'</span></button>';}
function hubApps(){
 const d=touchDay();
 const kz=typeof kzOn==="function"&&kzOn();
 const faltaEst=kz?0:Math.max(0,DAILY_GOAL-(d.ok||0));
 const faltaArt=kz?0:Math.max(0,ART_GOAL-(d.art||0));
 const abierto=dailyGoalDone();
 const sec=t=>'<p class="appsec">'+t+'</p>';
 const blq=softLocked();
 let html=kz||(typeof examLocked==="function"&&examLocked())?"":balanceCardHTML();
 html+=sec("📌 Lo del cole");
 html+='<div class="appgrid">'
  +(typeof screenExam==="function"?appIcon("screenExam()","📝","Examen","linear-gradient(160deg,#C084FC,#7C3AED)",{badge:(typeof examProgress==="function"&&examProgress().m<examProgress().t)?(examProgress().t-examProgress().m):0}):"")
  +(typeof screenGrado2==="function"?appIcon("screenGrado2()","🎓",kidRuta(),"linear-gradient(160deg,#34D399,#2563EB)"):"")
  +(typeof screenExpedicion==="function"?appIcon("screenExpedicion()","🏝️","Isla Brillante","linear-gradient(160deg,#F472B6,#4338CA)"):"")
  +(typeof screenTablas==="function"?appIcon("screenTablas('screenKidMap()')","✖️","Centro de tablas","linear-gradient(160deg,#4ADE80,#0F766E)"):"")
  +(typeof screenGalaxia==="function"?appIcon("screenGalaxia()","🪐","Rescate galáctico","linear-gradient(160deg,#A78BFA,#1E1B4B)"):"")
  +(typeof screenKidMath==="function"?appIcon("screenKidMath()","🔢","Mate del cole","linear-gradient(160deg,#FDE047,#F59E0B)"):"")
  +'</div>';
 html+=sec("📚 Aprender");
 html+='<div class="appgrid">'
  +appIcon("screenCole()","📚","Aprender","linear-gradient(160deg,#4ADE80,#16A34A)",{badge:faltaEst?faltaEst:0})
  +(kz?appIcon("screenEstudio()","🧭","Mi estudio","linear-gradient(160deg,#5EEAD4,#4F46E5)")+appIcon("screenSpace()","🔭","Espacio","linear-gradient(160deg,#93C5FD,#1E3A8A)"):"")
  +appIcon("screenEnglishHub()","🇬🇧","Inglés","linear-gradient(160deg,#FCA5A5,#EF4444)")
  +(typeof screenCapsules==="function"?appIcon("screenCapsules()","🎞️","Cápsulas","linear-gradient(160deg,#67E8F9,#0891B2)"):"")
  +(typeof screenReadComp==="function"?appIcon("screenReadComp()","🔎","Comprensión","linear-gradient(160deg,#FDE68A,#D97706)"):"")
  +(typeof screenGrammar==="function"?appIcon("screenGrammar()","🏷️","Gramática","linear-gradient(160deg,#93C5FD,#2563EB)"):"")
  +(typeof screenGender==="function"?appIcon("screenGender()","👫","Género y número","linear-gradient(160deg,#F9A8D4,#9333EA)"):"")
  +(typeof screenAudiobooks==="function"?appIcon("screenAudiobooks()","🎧","Audiolibros","linear-gradient(160deg,#C4B5FD,#6D28D9)"):"")
  +appIcon("screenLeer()","📖","Cuentos","linear-gradient(160deg,#FDE047,#F59E0B)")
  +(typeof screenShorts==="function"?appIcon("screenShorts()","🍿","Videos cortos","linear-gradient(160deg,#F0ABFC,#A21CAF)"):"")
  +appIcon("screenVideosKid()","🎬","Videos","linear-gradient(160deg,#93C5FD,#3B82F6)")
  +'</div>';
 html+=sec("🧠 Pensar y crear aprendiendo");
 html+='<div class="appgrid">'
  +(!kz&&typeof screenWorlds==="function"?appIcon("screenWorlds()","🏁","Mundos y carreras","linear-gradient(160deg,#FDE047,#F97316)"):"")
  +(typeof screenLogicLab==="function"?appIcon("screenLogicLab()","🔷","Lógica 3D","linear-gradient(160deg,#C4B5FD,#6D28D9)"):"")
  +(typeof screenBrain==="function"?appIcon("screenBrain()","🧠","Cerebro","linear-gradient(160deg,#C4B5FD,#7C3AED)"):"")
  +(typeof screenChess==="function"?appIcon("screenChess()","♟️","Ajedrez","linear-gradient(160deg,#94A3B8,#334155)"):"")
  +(!kz&&typeof screenPlanetLab==="function"?appIcon("screenPlanetLab()","🪐","Planetas","linear-gradient(160deg,#818CF8,#4338CA)"):"")
  +'</div>';
 html+=sec("🎨 Arte y manos");
 html+='<div class="appgrid">'
  +appIcon("screenArt()","🎨","Arte","linear-gradient(160deg,#D8B4FE,#A855F7)",{badge:faltaArt?faltaArt:0})
  +appIcon("gameColoring()","🖍️","Colorear","linear-gradient(160deg,#F9A8D4,#EC4899)")
  +(typeof screenColor3D==="function"?appIcon("screenColor3D()","🖍️✨","Colorear 3D","linear-gradient(160deg,#93C5FD,#2563EB)"):"")
  +appIcon("gameCursive()","✍️","Cursiva","linear-gradient(160deg,#FDBA74,#EA580C)")
  +(!kz&&typeof screenBricks==="function"?appIcon("screenBricks()","🧱","Bloques","linear-gradient(160deg,#FCA5A5,#DC2626)"):"")
  +(!kz&&typeof gamePaperPlane==="function"?appIcon("gamePaperPlane()","✈️","Avión","linear-gradient(160deg,#93C5FD,#2563EB)"):"")
  +'</div>';
 html+=sec("💙 Bienestar");
 html+='<div class="appgrid">'
  +(typeof screenRoutine==="function"?appIcon("screenRoutine()","📅","Mi día","linear-gradient(160deg,#FDE68A,#F59E0B)"):"")
  +(typeof screenCalm==="function"?appIcon("screenCalm()","💙","Calma","linear-gradient(160deg,#93C5FD,#6366F1)"):"")
  +'</div>';
 if(kz)html+=sec("🪐 Recreo · "+(abierto?"quedan "+kzT(kzLeft()):"🔒 primero, tu plan"))+kzApps()+'<div class="appgrid">'+appIcon("screenMyStuff()","🛍️","Mi mundo","linear-gradient(160deg,#C4B5FD,#8B5CF6)")+'</div>';
 else html+=sec("🎮 Recreo "+(abierto?"· ¡abierto! 🔓":"· 🔒 después de aprender"))+'<div class="appgrid">'
  +appIcon("screenGamesPick()","🎮","Juegos","linear-gradient(160deg,#A5B4FC,#6366F1)",{locked:!abierto})
  +appIcon("playSoft('screenTama')","🐾","Mascota","linear-gradient(160deg,#FCD34D,#F59E0B)",{locked:blq})
  +(typeof screenWorkshop==="function"?appIcon("playSoft('screenWorkshop')","🧩","Taller","linear-gradient(160deg,#86EFAC,#16A34A)",{locked:blq}):"")
  +(typeof screenEco==="function"?appIcon("playSoft('screenEco')","🌍","Mi planeta","linear-gradient(160deg,#86EFAC,#0EA5E9)",{locked:blq}):"")
  +(typeof screenSalas==="function"?appIcon("screenSalas()","🌐","Salas en línea","linear-gradient(160deg,#67E8F9,#2563EB)"):"")
  +appIcon("screenMyStuff()","🛍️","Mi mundo","linear-gradient(160deg,#C4B5FD,#8B5CF6)")
  +'</div>';
 if(courses().length&&prof()&&(prof().age||0)>=10){
  html+=sec("🎓 Cursos");
  html+='<div class="appgrid">'+appIcon("screenCourses()","🎓","Cursos","linear-gradient(160deg,#5EEAD4,#0D9488)")+'</div>';}
 return html;}
/* ===== Menú de perfil estilo Facebook: clic en el avatar → opciones de cuenta ===== */
function openProfileMenu(){const p=prof();if(!p)return;closeProfileMenu();
 const teen=(typeof profType==="function"&&profType()==="teen");
 const ov=document.createElement("div");ov.id="pmOverlay";
 ov.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(10,12,24,.45);backdrop-filter:blur(3px)";
 ov.onclick=function(e){if(e.target===ov)closeProfileMenu();};
 const cardStyle=teen
  ?"position:absolute;top:60px;left:14px;right:14px;max-width:360px;margin:0 auto;background:var(--teen-card);border:1px solid #3A3360;border-radius:22px;box-shadow:0 18px 50px -10px #000;padding:16px;color:var(--teen-ink)"
  :"position:absolute;top:60px;left:14px;right:14px;max-width:360px;margin:0 auto;background:#fff;border:4px solid var(--kid-ink);border-radius:22px;box-shadow:0 12px 0 rgba(30,42,74,.25);padding:16px";
 const kidBtns='<button class="kbtn white" style="margin:5px 0" onclick="closeProfileMenu();screenAvatar()">😎 Mi personaje</button>'
  +'<button class="kbtn white" style="margin:5px 0" onclick="closeProfileMenu();screenMyStuff()">🛍️ Mi mundo</button>'
  +'<button class="kbtn yellow" style="margin:5px 0" onclick="closeProfileMenu();screenStart()">🔄 Cambiar de cuenta</button>'
  +'<button class="kbtn red" style="margin:5px 0" onclick="closeProfileMenu();doLogout()">🚪 Cerrar sesión</button>'
  +'<button class="pbtn ghost" style="margin-top:2px" onclick="closeProfileMenu()">Cerrar</button>';
 const teenBtns='<button class="tbtn" style="margin:6px 0" onclick="closeProfileMenu();screenStart()">🔄 &nbsp;Cambiar de cuenta</button>'
  +'<button class="tbtn" style="margin:6px 0;border-color:#7F1D1D;color:#F87171" onclick="closeProfileMenu();doLogout()">🚪 &nbsp;Cerrar sesión</button>'
  +'<button class="tbtn" style="margin:6px 0;text-align:center;font-size:.95rem;min-height:48px" onclick="closeProfileMenu()">Cerrar</button>';
 ov.innerHTML='<div style="'+cardStyle+'">'
  +'<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">'+(typeof avatarHTML==="function"?avatarHTML(54):"🙂")+'<div style="flex:1"><b style="font-size:1.2rem">'+esc(p.name)+'</b><br><span class="mut" style="font-size:.85rem">⭐ Nivel '+level(p.xp)+' · 🪙 '+p.coins+'</span></div></div>'
  +(teen?teenBtns:kidBtns)
  +'</div>';
 document.getElementById("app").appendChild(ov);}
function closeProfileMenu(){const e=document.getElementById("pmOverlay");if(e)e.remove();}
function subHeader(title){return '<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin:2px 0 12px">'+title+'</h2>';}
function screenCole(){setTheme("kid");const p=prof();
 const ws=KID_WORLDS.filter(w=>(w.cat==="cole"||w.cat==="pensar")&&wOK(w));
 render(topbar("screenKidMap()")+subHeader("📚 Aprender")
  +ws.map(w=>worldBtn(w,p)).join(""));}
function screenEnglishHub(){setTheme("kid");const p=prof();
 const ws=KID_WORLDS.filter(w=>w.cat==="en"&&wOK(w));
 render(topbar("screenKidMap()")+subHeader("🇬🇧 Inglés")+(snAnotaVoz(),snAviso())
  +(typeof screenAgentTalk==="function"?'<button class="kbtn yellow" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenAgentTalk()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">'+AG_CHARS[agSt().ch].ic+'</span><span style="flex:1"><span>Habla con '+AG_CHARS[agSt().ch].nm+'</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Conversación, sonidos, historias y examen</span></span></button>':"")
  +(typeof screenCapsules==="function"?'<button class="kbtn purple" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenCapsules()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🎞️</span><span style="flex:1"><span>Cápsulas</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Mini-lecciones con dibujos, voz y guía 3D</span></span></button>':"")
  +(typeof screenEnglishScenes==="function"?'<button class="kbtn blue" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenEnglishScenes()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🎭</span><span style="flex:1"><span>Inglés en acción</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Restaurante, aeropuerto, taxi… con personajes 3D 🌟</span></span></button>':"")
  +(typeof screenFrases==="function"?'<button class="kbtn purple" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenFrases(\'screenEnglishHub()\')"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🗣️</span><span style="flex:1"><span>Frases que suenan</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Inglés y alemán: oye, repite y grábate</span></span></button>':'')
  +'<button class="kbtn green" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenSonidos()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">👂</span><span style="flex:1"><span>Así suena</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Aprende a decir bien cada palabra</span></span></button>'
  +'<button class="kbtn purple" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenSx(&quot;en&quot;)"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🏅</span><span style="flex:1"><span>Mi nivel de inglés</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">'+(sxLvl("en")==null?"Examen de escuchar y leer":sxLvl("en")==="0"?"Voy empezando":"Confirmado: "+sxN(sxLvl("en")))+'</span></span></button>'
  +'<button class="kbtn red" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenAcademyKid()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🎓</span><span style="flex:1"><span>Academia de Inglés</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Unidades y coronas 👑</span></span></button>'
  +'<button class="kbtn green" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenLevelsEN()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">📈</span><span style="flex:1"><span>Práctica por niveles</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Gramática y vocabulario</span></span></button>'
  +'<button class="kbtn yellow" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="screenTutorEN()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🎧</span><span style="flex:1"><span>Tutor de inglés (habla)</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">El profe dice y tú repites 🎤</span></span></button>'
  +(typeof gameEnNumDictation==="function"?'<button class="kbtn blue" style="display:flex;align-items:center;gap:14px;text-align:left" onclick="gameEnNumDictation()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🔢</span><span style="flex:1"><span>Dictado de números</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Escucha el número en inglés y escríbelo 🎧</span></span></button>':"")
  +ws.map(w=>worldBtn(w,p)).join(""));}
function screenLeer(){setTheme("kid");const p=prof();
 const ws=KID_WORLDS.filter(w=>w.cat==="leer"&&wOK(w));
 render(topbar("screenKidMap()")+subHeader("📖 Cuentos y escribir")
  +ws.map(w=>worldBtn(w,p)).join("")
  +'<button class="kbtn red" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="gameReadAloud()"><span style="font-size:clamp(2.2rem,10vw,2.8rem)">🎤</span><span style="flex:1"><span style="font-size:clamp(1.1rem,5vw,1.35rem)">Leer en voz alta</span><br><span style="font-size:.78rem;opacity:.85;font-weight:500">Lee y te corrijo la pronunciación</span></span></button>');}
function screenMyStuff(){setTheme("kid");
 render(topbar("screenKidMap()")+subHeader("🛍️ Mi mundo")
  +'<div class="card center" style="padding:14px">'+(typeof avatarScene==="function"?avatarScene(120):avatarHTML(110))+'</div>'
  +'<button class="kbtn red" onclick="screenTama()">🐾 Mi mascota (cuídala)</button>'
  +'<button class="kbtn purple" onclick="screenArt()">🎨 Arte y dibujo</button>'
  +'<button class="kbtn yellow" onclick="screenShop()">🛍️ La tienda</button>'
  +'<button class="kbtn white" onclick="screenAvatar()">😎 Mi personaje</button>'
  +'<button class="kbtn green" onclick="screenCritters()">🎒 Mi colección</button>'
  +'<button class="kbtn blue" onclick="screenVideosKid()">🎬 Videos</button>'
  +(typeof afSetKeyWithParent==="function"?'<button class="kbtn white" style="font-size:.95rem;margin-top:6px" onclick="screenChildAiKey()">🔑 '+(S.geminiKey?"Clave de IA (cambiar o arreglar)":"Activar IA (para papá o mamá)")+'</button>':'')
  +'<p class="center mut" style="margin-top:14px;font-size:.85rem">Para cerrar sesión o cambiar de cuenta, toca tu ⚙️ avatar arriba 👆</p>');}
function screenChildAiKey(){setTheme("kid");
 render(topbar("screenMyStuff()")+subHeader("🔑 Activar IA")
  +'<div class="card"><p style="line-height:1.55">👨‍👩‍👧 <b>Para papá o mamá:</b> pon la clave de Gemini para activar en esta tablet los <b>dibujos, cuentos y voz con IA</b>. Para hacerlo necesitas tu <b>correo y contraseña de padre</b> (por seguridad).</p>'
  +'<input type="email" id="ckMail" placeholder="Correo del padre/madre" autocomplete="username">'
  +'<input type="password" id="ckPass" placeholder="Contraseña del padre/madre" autocomplete="current-password">'
  +'<input type="text" id="ckKey" placeholder="Clave de Gemini">'
  +'<button class="kbtn green" style="margin-top:6px" onclick="ckSaveKey()">✅ Activar IA</button>'
  +(typeof afRefreshFamilyKey==="function"?'<button class="kbtn blue" style="margin-top:8px" onclick="aiKeyRefresh()">🔄 Usar la clave de la familia (sin escribir nada)</button>':'')
  +'<button class="kbtn white" style="margin-top:8px" onclick="ckTestKey()">🧪 Probar la IA</button>'
  +'<p id="ckfb" style="margin-top:8px"></p>'
  +'<p class="tip">💡 La clave se consigue gratis en <b>aistudio.google.com/apikey</b>. Se guarda solo en esta tablet y ya no se pierde.</p></div>');
}
async function ckTestKey(){
 const fb=document.getElementById("ckfb");
 const typed=document.getElementById("ckKey")?(document.getElementById("ckKey").value||"").trim():"";
 const k=typed||S.geminiKey;
 if(!k){if(fb)fb.innerHTML='<b style="color:#D97706">Primero escribe la clave arriba</b>';return;}
 if(fb)fb.innerHTML='⏳ Probando la IA con Google…';
 const prev=S.geminiKey;S.geminiKey=k;
 try{await geminiJSON('Responde SOLO este JSON: {"ok":true}');S.geminiKey=prev;
  if(fb)fb.innerHTML='<b style="color:#16A34A">✓ ¡La clave funciona! Ya puedes tocar "Activar IA".</b>';
 }catch(e){S.geminiKey=prev;renderAiError(e,"screenChildAiKey()");}
}
function ckSaveKey(){
 const e=(document.getElementById("ckMail").value||"").trim();
 const p=document.getElementById("ckPass").value;
 const k=(document.getElementById("ckKey").value||"").trim();
 const fb=document.getElementById("ckfb");
 if(!e||!p||!k){fb.innerHTML='<b style="color:#D97706">Completa los tres campos</b>';return;}
 fb.innerHTML='⏳ Verificando la cuenta de los padres…';
 afSetKeyWithParent(e,p,k,function(err){
  if(err){fb.innerHTML='<b style="color:#DC2626">'+esc(err)+'</b>';return;}
  fb.innerHTML='<b style="color:#16A34A">✓ ¡IA activada! Ya funciona en esta tablet y no se pierde.</b>';
  sWIN();confetti(18);
 });
}
function lockedMsg(){}
/* ===== CURSOS EXTERNOS (links que asigna el adulto; se abren en Udemy u otro) ===== */
const DEFAULT_COURSES=[
 {t:"Inglés desde cero (A1)",u:"https://www.udemy.com/course/curso-de-ingles-para-principiantes-aprende-desde-cero-a1/",area:"🇬🇧 Inglés"},
 {t:"Nuevas palabras en inglés",u:"https://www.udemy.com/course/aprende-nuevas-palabras-en-ingles/",area:"🇬🇧 Inglés"},
 {t:"Matemáticas: fracciones y racionales",u:"https://www.udemy.com/course/3-matematicas-desde-cero-numeros-racionales-fracciones/",area:"🔢 Matemáticas"},
 {t:"Matemáticas: de principiante a avanzado",u:"https://www.udemy.com/course/aprende-matematicas-de-principiante-a-avanzado/",area:"🔢 Matemáticas"},
 {t:"Matemáticas súper fácil",u:"https://www.udemy.com/course/master-en-matematicas-super-facil-para-brillar-en-la-u/",area:"🔢 Matemáticas"},
 {t:"Matemáticas exprés",u:"https://www.udemy.com/course/matematicas-expres/",area:"🔢 Matemáticas"},
 {t:"Excel de principiante a avanzado",u:"https://www.udemy.com/course/megacurso-completo-de-excel-de-principiante-a-avanzado/",area:"💻 Herramientas"},
 {t:"CapCut (editar video)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=4479466",area:"💻 Herramientas"},
 {t:"Canva (diseño)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=4685584",area:"💻 Herramientas"},
 /* cursos de alemán de Katerine — el nombre es genérico porque el course_id no revela el
    título real; ella puede quitarlos y volver a agregarlos con el nombre real si quiere. */
 {t:"Curso de Alemán (Udemy #6972133)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=6972133",area:"🇩🇪 Alemán"},
 {t:"Curso de Alemán (Udemy #3884068)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=3884068",area:"🇩🇪 Alemán"},
 {t:"Curso de Alemán (Udemy #3000180)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=3000180",area:"🇩🇪 Alemán"},
 {t:"Curso de Alemán (Udemy #7110631)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=7110631",area:"🇩🇪 Alemán"},
 {t:"Curso de Alemán (Udemy #3532904)",u:"https://www.udemy.com/course-dashboard-redirect/?course_id=3532904",area:"🇩🇪 Alemán"}];
/* siembra los cursos por defecto la primera vez, y además fusiona cualquier default NUEVO
   (como los de alemán) hacia perfiles que ya tenían S.courses de antes, sin duplicar. */
function courses(){
 if(!S.courses){S.courses=JSON.parse(JSON.stringify(DEFAULT_COURSES));return S.courses;}
 const urls=S.courses.map(function(c){return c.u;});
 DEFAULT_COURSES.forEach(function(dc){if(urls.indexOf(dc.u)<0)S.courses.push(JSON.parse(JSON.stringify(dc)));});
 return S.courses;}
function openCourse(i){const c=courses()[i];if(!c)return;try{window.open(c.u,"_blank","noopener");}catch(e){location.href=c.u;}}
function screenCourses(){
 const teen=(typeof profType==="function"&&profType()==="teen");
 const adult=(typeof profType==="function"&&profType()==="adulto");
 setTheme(adult?"adulto":teen?"teen":"kid");
 const btn=adult?"abtn":teen?"tbtn":"kbtn white";
 const back=adult?"screenAdultHome()":teen?"screenTeenHome()":"screenKidMap()";
 const cs=courses();const areas={};
 cs.forEach((c,i)=>{(areas[c.area||"📚 Otros"]=areas[c.area||"📚 Otros"]||[]).push({_i:i,t:c.t});});
 let body="";
 if(!cs.length)body='<div class="card center"><p style="line-height:1.5">Aún no hay cursos.<br>Papá o mamá puede agregarlos en el <b>panel de padres</b>.</p></div>';
 else Object.keys(areas).forEach(a=>{
  body+='<p style="font-size:1rem;margin:16px 2px 8px;font-weight:700'+(adult?';color:var(--adult-mut);text-transform:uppercase;letter-spacing:.05em;font-size:.82rem':teen?';color:var(--teen-mut);text-transform:uppercase;letter-spacing:.05em;font-size:.82rem':";font-family:Fredoka")+'">'+a+'</p>';
  body+=areas[a].map(c=>'<button class="'+btn+'" style="text-align:left;display:flex;align-items:center;gap:10px" onclick="openCourse('+c._i+')"><span style="font-size:1.4rem">🎓</span><span style="flex:1">'+esc(c.t)+'</span><span style="opacity:.5;font-size:1.2rem">↗</span></button>').join("");
 });
 render(topbar(back)+((teen||adult)?'<h2 style="font-size:1.5rem;margin:2px 0 8px">🎓 Mis cursos</h2>':subHeader("🎓 Cursos"))
  +'<p class="'+((teen||adult)?"mut":"center")+'" style="margin-bottom:12px;font-size:.9rem'+((teen||adult)?"":";text-align:center")+'">Cursos en video para aprender más. Se abren en <b>Udemy</b> (necesitas tu cuenta).</p>'
  +body);
}
function openWorld(id){
 const w=KID_WORLDS.find(x=>x.id===id);curNode=id;
 if(w.special==="stories")return screenStoryPick();
 if(w.special==="storiesEN")return screenStoryEN();
 if(w.special==="writing")return screenWritingPick();
 if(w.special==="games")return screenGamesPick();
 if(w.special==="clock")return gameClock();
 if(w.special==="body")return gameBody();
 if(w.special==="planetario")return screenSpace();
 if(w.special==="brain")return screenBrain();
 if(w.special==="chess")return screenChess();
 if(w.special==="mathtricks")return screenMathTricks();
 if(w.special==="logiclab")return screenLogicLab();
 if(w.special==="letters")return screenLetters();
 if(w.special==="grammar")return screenGrammar();
 if(w.special==="gender")return screenGender();
 if(w.special==="words2")return screenWords2();
 if(w.special==="audiobooks")return screenAudiobooks();
 if(w.special==="engplay")return screenEnglishPlay();
 if(w.special==="readcomp")return screenReadComp();
 if(w.special==="social")return screenSocial();
 // mundo de retos infinitos adaptativos
 playTopics(w.nm,wTopics(w),{perTopic:4,topicsPerSession:2,total:8});}
function bumpWorld(id){const p=prof();if(!p.worldWins)p.worldWins={};p.worldWins[id]=(p.worldWins[id]||0)+1;save();}

/* sub-menús de mundos especiales */
function screenStoryPick(){setTheme("kid");
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">📖 Cuentos</h2>'
 +'<p class="center" style="margin-bottom:14px">Lee, escucha y responde</p>'
 +CUENTOS.map((c,i)=>'<button class="kbtn yellow" onclick="gameStory('+i+')"><span style="font-size:1.6rem">'+c.pages[0].scene.split(/(?=)/)[0]+'</span> '+esc(c.title)+'</button>').join("")
 +'<button class="kbtn blue" onclick="screenStoryEN()">🇬🇧 Cuentos en inglés (toca y traduce)</button>'
 +(aiOn()?
    '<button class="kbtn green" onclick="aiStoryKid()">✨ Cuento nuevo con IA</button>'
   +'<button class="kbtn purple" onclick="aiStoryKid(\'misterio\')">🕵️ Cuento de misterio (IA)</button>'
   +'<button class="kbtn blue" onclick="aiStoryKid(\'aventura\')">🗺️ Aventura nueva (IA)</button>'
  :'<p class="audiotip">💡 Activa la clave de Gemini en el panel de padres para cuentos nuevos infinitos e ilustrados (aventura y misterio).</p>'));}
function screenWritingPick(){setTheme("kid");
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">✍️ Escribir bien</h2>'
 +'<p class="center" style="margin-bottom:14px">Frases, letras y palabras</p>'
 +'<button class="kbtn purple" onclick="gameCursive()">✍️ Letra cursiva (repasar)</button>'
 +'<button class="kbtn yellow" onclick="gameOrder()">🧩 Ordena la frase</button>'
 +'<button class="kbtn green" onclick="gameDictation()">✍️ Dictado de frases</button>'
 +'<button class="kbtn blue" onclick="gameLetters()">🔡 Sonido de las letras (C, S, Q…)</button>'
 +'<button class="kbtn white" onclick="gameSpell()">⌨️ Escribe la palabra en inglés</button>');}
/* ===== equilibrio: la app es una GUÍA DE APRENDIZAJE; el juego libre es el recreo ===== */
function softGoal(){const g=(typeof S!=="undefined"&&S.softGoal!=null)?S.softGoal:5;return Math.max(0,g|0);}
function softLocked(){if(typeof kzOn==="function"&&kzOn())return kzLeft()<=0;return touchDay().ok<softGoal();}
function playSoft(fn){
 if(typeof examLocked==="function"&&examLocked()){screenExamLock();return;}
 if(!softLocked()||typeof kzOn==="function"&&kzOn()){if(typeof window[fn]==="function")window[fn]();return;} /* con plan diario, la puerta la pone kaizen.js */
 setTheme("kid");if(typeof stopGames==="function")stopGames();
 const d=touchDay(),g=softGoal(),have=Math.min(d.ok,g),pct=Math.round(have/g*100);
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">🌱 Primero, a aprender</h2>'
 +'<div class="card center" style="padding:18px 16px"><div style="font-size:3rem;margin-bottom:4px">🐾</div>'
 +'<p style="font-size:1.05rem;line-height:1.5">Esto es el <b>recreo</b>. Se abre con <b>'+g+' aciertos</b> de hoy.</p>'
 +'<div style="height:16px;border-radius:12px;background:#E6ECF5;border:3px solid var(--kid-ink);overflow:hidden;margin:12px 0 4px"><div style="height:100%;width:'+pct+'%;background:var(--kid-green);transition:width .4s"></div></div>'
 +'<p style="font-size:.92rem">'+have+' / '+g+' aciertos</p></div>'
 +'<p class="center" style="margin:10px 0 6px">¡Hay formas de aprender que se sienten como jugar!</p>'
 +'<button class="kbtn green" onclick="screenCole()">📚 Ir a aprender</button>'
 +(typeof screenWorlds==="function"?'<button class="kbtn blue" onclick="screenWorlds()">🌍 Mi mundo de retos</button>':''));}
function balanceCardHTML(){
 const d=touchDay(),ok=d.ok||0,art=d.art||0;
 const L=Math.min(ok,DAILY_GOAL),A=Math.min(art,ART_GOAL);
 const pct=Math.round((L/DAILY_GOAL*70)+(A/ART_GOAL*30));
 const msg=dailyGoalDone()?"🎉 ¡Meta del día cumplida! El recreo está abierto."
  :softLocked()?"🌱 Empieza por aprender: con "+softGoal()+" aciertos se abre el recreo."
  :"👏 ¡Vas muy bien! Con "+DAILY_GOAL+" aciertos y "+ART_GOAL+" dibujos se abren todos los juegos.";
 return '<div class="card" style="padding:12px 14px;margin-top:10px">'
  +'<div style="display:flex;justify-content:space-between;font-family:Fredoka;font-weight:700"><span>⚖️ Mi equilibrio de hoy</span><span>'+pct+'%</span></div>'
  +'<div style="height:14px;border-radius:12px;background:#E6ECF5;border:3px solid var(--kid-ink);overflow:hidden;margin:8px 0 6px"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,var(--kid-green),#A855F7);transition:width .4s"></div></div>'
  +'<p style="font-size:.88rem;line-height:1.4">📚 '+L+'/'+DAILY_GOAL+' aciertos &nbsp; 🎨 '+A+'/'+ART_GOAL+' dibujos</p>'
  +'<p style="font-size:.9rem;margin-top:4px">'+msg+'</p></div>';}
const DAILY_GOAL=10; /* aciertos del día para desbloquear los juegos */
const ART_GOAL=2; // actividades de arte/dibujo necesarias para abrir los juegos
function artCount(){return touchDay().art||0;}
function artPlus(n){const d=touchDay();d.art=(d.art||0)+(n||1);save();if(typeof kzOn==="function"&&kzOn())return kzHit("arte");
 if(d.art===ART_GOAL&&d.ok>=DAILY_GOAL&&typeof toast==="function")toast("🎉 ¡Desbloqueaste los juegos de hoy!",true,2600);}
function dailyGoalDone(){if(typeof kzOn==="function"&&kzOn())return kzLeft()>0;const d=touchDay();return d.ok>=DAILY_GOAL&&(d.art||0)>=ART_GOAL;}
function screenGamesLocked(){setTheme("kid");
 const d=touchDay();const have=Math.min(d.ok,DAILY_GOAL);const pctv=Math.round(have/DAILY_GOAL*100);
 const arte=Math.min(artCount(),ART_GOAL);const pctA=Math.round(arte/ART_GOAL*100);
 const okEst=have>=DAILY_GOAL, okArt=arte>=ART_GOAL;
 const barra=(pct,color)=>'<div style="height:16px;border-radius:12px;background:#E6ECF5;border:3px solid var(--kid-ink);overflow:hidden;margin:8px 0 4px"><div style="height:100%;width:'+pct+'%;background:'+color+';transition:width .4s"></div></div>';
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:2px">🎮🔒 Juegos bloqueados</h2>'
 +'<div class="card" style="padding:18px 16px">'
 +'<div class="center" style="font-size:3.2rem;margin-bottom:4px">🔒</div>'
 +'<p class="center" style="font-size:1.05rem;line-height:1.5;margin-bottom:12px">Para jugar necesitas <b>2 llaves</b> 🔑🔑</p>'
 +'<p style="font-family:Fredoka;font-weight:700">'+(okEst?"✅":"1️⃣")+' Estudiar</p>'+barra(pctv,"var(--kid-green)")
 +'<p style="font-size:.92rem">'+have+' / '+DAILY_GOAL+' aciertos</p>'
 +'<p style="font-family:Fredoka;font-weight:700;margin-top:12px">'+(okArt?"✅":"2️⃣")+' Crear arte 🎨</p>'+barra(pctA,"#A855F7")
 +'<p style="font-size:.92rem">'+arte+' / '+ART_GOAL+' dibujos (colorear, unir puntos, cursiva, dibujar…)</p>'
 +'</div>'
 +(okEst?'':'<button class="kbtn green" onclick="screenCole()">📚 Ir a aprender</button>')
 +(okArt?'':'<button class="kbtn purple" onclick="screenArt()">🎨 Ir a dibujar</button>')
 +(okEst?'<button class="kbtn blue" onclick="screenEnglishHub()">🇬🇧 Practicar inglés</button>':''));}
function screenGamesPick(){setTheme("kid");if(typeof stopGames==="function")stopGames();
 if(typeof examLocked==="function"&&examLocked())return screenExamLock();
 if(!dailyGoalDone())return screenGamesLocked();
 const sub=t=>'<p style="font-size:1rem;margin:14px 2px 8px;font-family:Fredoka;font-weight:700">'+t+'</p>';
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:2px">🎮 Juegos</h2>'
 +'<div class="card center" style="padding:8px;margin-bottom:6px;background:linear-gradient(180deg,#E8FBF0,#D6F5E3)">✅ ¡Desbloqueaste los juegos de hoy! 🎉</div>'
 +sub("⚔️ Reto del día")
 +'<button class="kbtn red" style="text-align:left;display:flex;align-items:center;gap:12px;background:linear-gradient(180deg,#FF8FB0,#FF6B9D)" onclick="gameDuel()"><span style="font-size:1.8rem">🤖</span> <span style="flex:1">Duelo contra la IA <span style="opacity:.85;font-size:.85rem">· por niveles</span></span></button>'
 +sub("🧠 Saber y trivias")
 +'<button class="kbtn purple" onclick="gameKidTrivia()">🧠 Trivia Divertida <span style="opacity:.8;font-size:.82rem">· dinos, animales, espacio…</span></button>'
 +'<button class="kbtn blue" onclick="gameFlags()">🏴 Adivina la bandera</button>'
 +sub("🧠 Letras y palabras")
 +'<button class="kbtn white" onclick="gameHangman(\'es\')">⛄ Salva al muñeco (palabras)</button>'
 +'<button class="kbtn yellow" onclick="gameWordSearch()">🔍 Sopa de letras</button>'
 +'<button class="kbtn purple" onclick="gameCrossword()">📝 Crucigrama</button>'
 +'<button class="kbtn green" onclick="gameDictation()">✍️ Dictado de frases</button>'
 +sub("🔢 Números y lógica")
 +'<button class="kbtn white" onclick="gameWordProblems()">🧩 Problemas matemáticos</button>'
 +'<button class="kbtn green" onclick="gameColumnAdd()">➕ Sumas en columna</button>'
 +(typeof screenMoneyDiff==="function"?'<button class="kbtn yellow" onclick="screenMoneyDiff()">🪙 Contar monedas <span style="opacity:.8;font-size:.82rem">· arrastra al mostrador</span></button>':'')
 +'<button class="kbtn green" onclick="gameSymbols()">🐊 Coloca el signo (&gt; &lt; =)</button>'
 +'<button class="kbtn blue" onclick="gameGateRun()">🔢 Carrera de números (hazte más grande)</button>'
 +'<button class="kbtn yellow" onclick="gameMathCross()">🔢 Crucigrama matemático</button>'
 +'<button class="kbtn red" onclick="gameSlide()">🧩 Rompecabezas deslizante</button>'
 +sub("🇬🇧 Inglés")
 +'<button class="kbtn blue" onclick="gameHangman(\'en\')">⛄ Salva al muñeco (inglés)</button>'
 +'<button class="kbtn green" onclick="gameSay()">🎤 Di la palabra (micrófono)</button>'
 +sub("🕹️ Arcade (pura diversión)")
 +'<button class="kbtn green" onclick="gamePenalty()">⚽ Penales matemáticos</button>'
 +'<button class="kbtn yellow" onclick="gameMaze()">🟡 Laberinto glotón <span style="opacity:.8;font-size:.82rem">· come los puntos</span></button>'
 +'<button class="kbtn red" onclick="gameBalloons(\'mix1\')">🎈 Revienta globos</button>'
 +'<button class="kbtn blue" onclick="gameRace()">🏎️ Carrera izquierda y derecha</button>');}
function screenMemoryPick(){setTheme("kid");
 render(topbar("screenGamesPick()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">🃏 Memoria</h2>'
 +'<p class="center" style="margin-bottom:14px">Encuentra las parejas que se relacionan</p>'
 +Object.keys(MEMORY_SETS).map((k,i)=>{const s=MEMORY_SETS[k];
   const colors=["yellow","blue","green","red","purple","white","yellow"];
   return '<button class="kbtn '+colors[i%colors.length]+'" style="text-align:left;display:flex;align-items:center;gap:12px" onclick="'+(s.hasDifficulty?"screenMemoryDiff('"+k+"')":"gameMemory('"+k+"')")+'">'
    +'<span style="font-size:2rem">'+s.ic+'</span><span style="flex:1"><span>'+s.nm+'</span><br><span style="font-size:.78rem;opacity:.8;font-weight:500">'+s.desc+'</span></span></button>';
  }).join(""));}
/* selector fácil/medio/difícil para sets que lo piden (ej. operaciones matemáticas) —
   los demás sets no lo necesitan y entran directo a gameMemory() como siempre. */
function screenMemoryDiff(kind){setTheme("kid");
 const s=MEMORY_SETS[kind];
 render(topbar("screenMemoryPick()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">'+s.ic+' '+s.nm+'</h2>'
 +'<p class="center" style="margin-bottom:14px">Elige la dificultad</p>'
 +'<button class="kbtn green" onclick="gameMemory(\''+kind+'\',\'facil\')">🟢 Fácil</button>'
 +'<button class="kbtn yellow" onclick="gameMemory(\''+kind+'\',\'medio\')">🟡 Medio</button>'
 +'<button class="kbtn red" onclick="gameMemory(\''+kind+'\',\'dificil\')">🔴 Difícil</button>');}
function tapNode(id){if(typeof id==="string")openWorld(id);}
async function aiStoryKid(genero){
 setTheme("kid");
 const titulo=genero==="misterio"?"un misterio nuevo…":genero==="aventura"?"una aventura nueva…":"un cuento nuevo…";
 render(topbar("screenStoryPick()")+'<div class="card center" style="padding:40px"><div class="spin" style="font-size:3rem">'+(genero==="misterio"?"🕵️":genero==="aventura"?"🗺️":"⏳")+'</div><h2 style="margin-top:10px">Creando '+titulo+'</h2></div>');
 try{
  const generales=["la amistad","el valor de la honestidad","cuidar la naturaleza","el trabajo en equipo","superar el miedo","la importancia de compartir","la perseverancia","ser amable con los demás","la curiosidad por aprender","cuidar a los animales"];
  const misterios=["un misterio con pistas que el protagonista resuelve como detective","un objeto que desaparece y hay que encontrar siguiendo pistas","un enigma en la casa o la escuela que se descubre paso a paso","huellas y señales misteriosas que llevan a una sorpresa","un caso curioso que se resuelve usando la lógica"];
  const aventuras=["una gran aventura de exploración a un lugar sorprendente","un viaje para encontrar un tesoro escondido","una expedición valiente superando retos","el descubrimiento de un lugar mágico y secreto","una búsqueda emocionante llena de sorpresas"];
  const temas=genero==="misterio"?misterios:genero==="aventura"?aventuras:generales;
  const tema=temas[Math.floor(Math.random()*temas.length)];
  if(!S.aiStoriesSeen)S.aiStoriesSeen=[];
  const evitar=S.aiStoriesSeen.slice(-12);
  const noRep=evitar.length?(' NO repitas estos cuentos ya creados (cambia personajes, lugar y trama): '+evitar.map(t=>'"'+t+'"').join("; ")+'.'):'';
  const animales=["un zorro","una ardilla","un conejo","una tortuga","un búho","un gatito","un dragón pequeño","una abeja","un pingüino","un elefantito"][Math.floor(Math.random()*10)];
  const obj=await geminiJSON('Crea un cuento infantil ORIGINAL y ÚNICO en español para un niño de 7 años, sobre el tema: '+tema+'. Que el protagonista sea '+animales+' (con nombre propio).'+noRep+' Con valores positivos, un problema que se resuelve y una enseñanza clara. Debe ser LARGO y entretenido: 7 escenas, cada escena con 4 o 5 frases sencillas y descriptivas. Responde SOLO JSON: {"title":"título lindo","pages":[{"scene":"2-3 emojis que ilustren la escena","text":"4-5 frases, marca 2-3 palabras clave con <b>palabra</b>"}],"qs":[{"q":"pregunta de comprensión (por qué / causa-efecto / qué sintió / qué aprende)","ops":["correcta","mala","mala"],"a":0}]} con 7 pages y 4 qs.');
  // sanitizar lo que devuelve la IA (solo se permite <b> en el texto)
  obj.title=stripHTML(obj.title||"Cuento");
  obj.pages=(obj.pages||[]).map(p=>({scene:stripHTML(p.scene||"✨"),text:keepBold(p.text||"")}));
  obj.qs=(obj.qs||[]).map(q=>({q:stripHTML(q.q),ops:(q.ops||[]).map(o=>stripHTML(o)),a:q.a||0}));
  S.aiStoriesSeen.push(obj.title);while(S.aiStoriesSeen.length>20)S.aiStoriesSeen.shift();save();
  CUENTOS.push(obj);gameStory(CUENTOS.length-1);
 }catch(e){renderAiError(e,"screenStoryPick()");}}
/* pantalla de error de IA con el motivo real y cómo arreglarlo */
function renderAiError(e,backFn){
 setTheme("kid");
 const msg=(e&&e.message)?String(e.message):"";
 render(topbar(backFn||"screenKidMap()")
  +'<div class="card"><div class="center" style="font-size:3rem">😕</div>'
  +'<h2 style="text-align:center;margin:6px 0">La IA no pudo crear el contenido</h2>'
  +(msg?'<p style="font-size:.82rem;background:rgba(220,38,38,.08);color:#B91C1C;padding:8px 10px;border-radius:10px;line-height:1.4;font-family:Nunito;font-weight:600">'+esc(msg)+'</p>':'')
  +'<p style="margin-top:12px;font-family:Fredoka;font-weight:700">Cómo arreglarlo (para papá/mamá):</p>'
  +'<ul style="margin:6px 0 0 18px;line-height:1.7;font-size:.95rem">'
   +'<li>La clave suele tener <b>restricción de sitios web</b> que bloquea esta app. Solución: en <b>Google Cloud → Credenciales → tu clave → Restricciones de aplicación</b>, elige <b>"Ninguna"</b>, o agrega <code>katej-tech.github.io/*</code> a los sitios permitidos.</li>'
   +'<li>Usa la clave de <b>aistudio.google.com/apikey</b> (esa viene sin restricciones y activa la API sola).</li>'
   +'<li>Si dice "quota" o "límite", es el <b>tope gratis del día</b>: espera unas horas.</li>'
  +'</ul>'
  +(typeof afRefreshFamilyKey==="function"?'<button class="kbtn blue" style="margin-top:14px" onclick="aiKeyRefresh()">🔄 Usar la clave de la familia (si papá/mamá ya la arregló)</button>':'')
  +'<button class="kbtn green" style="margin-top:8px" onclick="'+(backFn||"screenKidMap()")+'">Volver</button></div>');
}
/* trae la clave buena guardada por el padre en la nube y reemplaza la de esta tablet */
function aiKeyRefresh(){
 toast("Buscando la clave de la familia… ☁️",true,1400);
 afRefreshFamilyKey(function(ok,msg){
  if(ok)toast("✓ ¡Clave actualizada! Prueba de nuevo la IA 🎉",true,2500);
  else toast("No se pudo: "+msg,false,3200);
 });}
function nodeWin(stars,subject,opts){
 opts=opts||{};
 const p=prof();
 if(typeof curNode==="string"&&!opts.noWorld)bumpWorld(curNode);
 p.coins+=stars*5;p.xp+=stars*10;touchDay().games++;save();
 sWIN();confetti(34);
 const got=opts.forceCritter?maybeCritter(true):(stars>=2?maybeCritter():null);
 const unlocked=maybeWorkshopUnlock();
 const gotMsg=got?(got.isNew?(opts.rescue?"¡Rescataste a "+got.name+"! 🗺️":"¡Capturaste a "+got.name+"!"):got.evolved?"¡"+got.name+" EVOLUCIONÓ! 🌟":"¡"+got.name+" subió a nivel "+got.count+"! ❤️"):"";
 const gotSub=got?(got.isNew?"Una nueva criatura para tu colección 🎒":got.evolved?"Mira su nueva forma en tu colección 🎒":"Recaptúrala para que evolucione"):"";
 const critterHTML=got?'<div class="card" style="background:linear-gradient(180deg,#FFF3C4,#FFE08A);margin-top:14px;text-align:center;cursor:pointer" onclick="screenCritters()"><div style="font-size:clamp(3.5rem,18vw,5rem)">'+got.e+'</div><b style="font-size:1.2rem">'+gotMsg+'</b><p>'+gotSub+'</p><p style="margin-top:8px;font-family:Fredoka;font-weight:700;color:var(--kid-blue)">👉 Toca para ver tu colección 🎒</p></div>':'';
 const workshopHTML=unlocked?'<div class="card" style="background:linear-gradient(180deg,#DCFCE7,#BBF7D0);margin-top:14px;text-align:center;cursor:pointer" onclick="screenWorkshop()"><div style="font-size:clamp(3rem,15vw,4rem)">'+unlocked.piece+'</div><b style="font-size:1.1rem">¡Nueva pieza para tu taller! 🛠️</b><p style="margin-top:8px;font-family:Fredoka;font-weight:700;color:var(--kid-green)">👉 Toca para ir al taller</p></div>':'';
 if(got)setTimeout(()=>confetti(30),400);
 render(topbar("screenKidMap()")
 +'<div class="card endcard"><div class="big">'+(stars===3?"🏆":stars===2?"🌟":"⭐")+'</div>'
 +'<h2>¡Muy bien!</h2>'
 +'<div style="font-size:2.4rem;margin:6px 0">'+"⭐".repeat(stars)+"☆".repeat(3-stars)+'</div>'
 +'<p style="font-size:1.15rem;margin-bottom:16px">Ganaste <b>+'+(stars*5)+' 🪙</b></p>'
 +'<button class="kbtn green" onclick="'+(opts.replay||'replayWorld()')+'">'+(opts.replayLabel||'Seguir jugando 🔁')+'</button>'
 +'<button class="kbtn white" onclick="'+(opts.backFn||'screenKidMap()')+'">'+(opts.backLabel||'Ir a los mundos 🌍')+'</button></div>'
 +critterHTML+workshopHTML);}
function replayWorld(){
 if(typeof curNode==="string"){const w=KID_WORLDS.find(x=>x.id===curNode);
  if(w&&!w.special)return playTopics(w.nm,wTopics(w),{perTopic:4,topicsPerSession:2,total:8});
  return openWorld(curNode);}
 screenKidMap();}
function afterWin(){screenKidMap();}
function starsFor(ok,total){const p=ok/total;return p>=0.9?3:p>=0.6?2:1;}

/* ============ MISIONES ============ */
const MISSIONS={
 kid:[{id:"m1",label:"Explora 2 mundos hoy",emoji:"🌍",check:d=>d.games>=2,reward:10},
       {id:"m2",label:"Practica inglés con voz",emoji:"🔊",check:d=>d.enDone,reward:15},
       {id:"m3",label:"Logra 10 aciertos hoy",emoji:"✅",check:d=>d.ok>=10,reward:15}],
 teen:[{id:"m1",label:"Completa 10 ejercicios",emoji:"🎯",check:d=>d.ex>=10,reward:10},
       {id:"m2",label:"Termina una lectura en inglés",emoji:"📖",check:d=>d.readDone,reward:15},
       {id:"m3",label:"Consigue un combo x3",emoji:"⚡",check:d=>d.combo3,reward:15}]};
function missionsHTML(){
 const d=touchDay();const list=MISSIONS[profType()]||MISSIONS.kid;
 let h='<div class="card"><b style="font-size:1.1rem">📅 Misiones de hoy</b>';
 list.forEach(mi=>{
  if(mi.check(d)&&!d.missions.includes(mi.id)){d.missions.push(mi.id);prof().coins+=mi.reward;prof().xp+=mi.reward*2;save();}
  const done=d.missions.includes(mi.id);
  h+='<div class="misionrow'+(done?" done":"")+'"><span class="chk">'+(done?"✓":"")+'</span><span>'+mi.emoji+' '+mi.label+' <b>+'+mi.reward+'🪙</b></span></div>';});
 return h+'</div>';}

/* ============ JUEGO: GLOBOS ============ */
let BL={};
function balloonQuestion(mode){
 if(mode==="ingles"){const w=pick(EN_KID);return{q:'¿Qué significa "'+w[0].toUpperCase()+'"?',ans:w[1],pool:EN_KID.map(x=>x[1])};}
 const r=Math.random();
 if(r<0.34){const a=1+rnd(9),b=1+rnd(9);return{q:a+" + "+b+" = ?",ans:String(a+b),pool:null,num:a+b};}
 if(r<0.6){const a=3+rnd(14),b=1+rnd(a-1);return{q:a+" − "+b+" = ?",ans:String(a-b),pool:null,num:a-b};}
 const v=pick(VOCAL_WORDS);return{q:"¿Con qué vocal empieza "+v[1]+"?",ans:v[0],pool:["A","E","I","O","U"]};}
function gameBalloons(mode){setTheme("kid");
 BL={mode,round:0,ok:0,total:6};nextBalloonRound();}
function nextBalloonRound(){
 if(BL.round>=BL.total)return nodeWin(starsFor(BL.ok,BL.total),"Globos");
 const Q=balloonQuestion(BL.mode);BL.cur=Q;
 let answers;
 if(Q.pool){answers=shuffled(Q.pool.filter(x=>x!==Q.ans)).slice(0,3);answers.push(Q.ans);}
 else{const set=new Set([Q.num]);while(set.size<4){const d=Q.num+1+rnd(4)*(Math.random()<.5?-1:1);if(d>=0)set.add(d);}answers=[...set].map(String);}
 answers=shuffled(answers);
 const colors=["#FF6B6B","#3B82F6","#3EC97C","#A78BFA","#F59E0B"];
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+Array.from({length:BL.total},(x,i)=>'<i class="'+(i<BL.round?"on":"")+'"></i>').join("")+'</div>'
 +'<div class="bigq center">'+esc(Q.q)+'</div>'
 +'<div id="sky"></div>'
 +'<p class="center" style="margin-top:12px;font-size:1.05rem">💥 ¡Revienta el globo correcto!</p>');
 const sky=document.getElementById("sky");
 answers.forEach((a,i)=>{
  const b=document.createElement("div");b.className="balloon";b.textContent=a;
  b.style.background=colors[i%colors.length];
  b.style.left=(4+i*24)+"%";
  b.style.top=(8+rnd(48))+"%"; // aparecen YA, flotando y meciéndose
  b.style.animationDuration=(2+Math.random()*1.5)+"s";
  b.style.animationDelay=(Math.random()*0.8)+"s";
  b.onclick=()=>popBalloon(b,a===BL.cur.ans);
  sky.appendChild(b);});
 BL.timer=setTimeout(()=>{if(document.getElementById("sky")){toast("¡Se escaparon! 🎈 La respuesta era "+BL.cur.ans,false,1800);sNO();recordAnswer(BL.mode==="ingles"?"Inglés":"Números",false,12);BL.round++;setTimeout(nextBalloonRound,1700);}},12500);}
function popBalloon(el,ok){
 if(BL.done)return;
 if(ok){BL.done=true;clearTimeout(BL.timer);el.classList.add("pop");sOK();confetti(10);
  recordAnswer(BL.mode==="ingles"?"Inglés":"Números",true,8);BL.ok++;BL.round++;
  toast("¡Correcto! +2 🪙",true,1000);
  setTimeout(()=>{BL.done=false;nextBalloonRound();},1000);}
 else{el.style.animationPlayState="paused";el.style.opacity=".4";sNO();
  recordAnswer(BL.mode==="ingles"?"Inglés":"Números",false,8);}}

/* ============ JUEGO: MEMORIA ============ */
let MM={};
function gameMemory(kind,diff){setTheme("kid");
 const set=MEMORY_SETS[kind]||MEMORY_SETS.meses;
 const pares=set.pairs(diff);
 const cards=shuffled(pares.flatMap((p,i)=>[{id:i,txt:p[0]},{id:i,txt:p[1]}]));
 if(MM.timer)clearInterval(MM.timer);
 const recKey=set.hasDifficulty?"kidmem_"+kind+"_"+(diff||"facil"):null;
 MM={cards,first:null,lock:false,found:0,tries:0,kind,set,total:pares.length,seconds:0,recKey,timer:null};
 if(recKey)MM.timer=setInterval(function(){MM.seconds++;updateMMTimer();},1000);
 const p=prof();const best=recKey?(p.memoryBest||{})[recKey]:null;
 render(topbar("screenMemoryPick()")
 +'<h2 style="font-size:1.4rem;margin-bottom:4px">'+set.ic+' ¡Encuentra las parejas!</h2>'
 +'<p style="margin-bottom:6px;font-size:1.05rem">'+set.desc+'</p>'
 +(recKey?'<p class="center" id="mmtimer" style="margin-bottom:10px;font-weight:700">⏱️ 0s'+(best?' · Tu récord: '+best+'s':'')+'</p>':'<div style="height:14px"></div>')
 +'<div class="memgrid">'+cards.map((c,k)=>'<div class="mem" id="mm'+k+'" onclick="flipMem('+k+')"><div class="in"><div class="f">❓</div><div class="b">'+esc(c.txt)+'</div></div></div>').join("")+'</div>');}
function updateMMTimer(){const el=document.getElementById("mmtimer");if(!el)return;
 const p=prof();const best=MM.recKey?(p.memoryBest||{})[MM.recKey]:null;
 el.textContent="⏱️ "+MM.seconds+"s"+(best?" · Tu récord: "+best+"s":"");}
function flipMem(k){
 if(MM.lock)return;const el=document.getElementById("mm"+k);
 if(el.classList.contains("flip"))return;
 el.classList.add("flip");beep([440],.08);
 // si la carta es palabra en inglés, pronúnciala
 if(MM.set.subj==="Inglés"&&/^[a-z]+$/i.test(MM.cards[k].txt))speakEN(MM.cards[k].txt);
 if(MM.first===null){MM.first=k;return;}
 const a=MM.cards[MM.first],b=MM.cards[k],elA=document.getElementById("mm"+MM.first);
 MM.tries++;MM.lock=true;
 if(a.id===b.id){MM.found++;sOK();el.classList.add("ok");elA.classList.add("ok");
  recordAnswer(MM.set.subj,true,6);
  MM.first=null;MM.lock=false;
  if(MM.found===MM.total){
   if(MM.timer)clearInterval(MM.timer);
   const st=MM.tries<=MM.total+2?3:MM.tries<=MM.total+5?2:1;
   if(MM.recKey){const p=prof();if(!p.memoryBest)p.memoryBest={};
    const prevBest=p.memoryBest[MM.recKey];
    if(!prevBest||MM.seconds<prevBest){p.memoryBest[MM.recKey]=MM.seconds;save();
     toast("🏆 ¡Nuevo récord! "+MM.seconds+"s",true,1800);}
    else toast("⏱️ "+MM.seconds+"s (tu récord: "+prevBest+"s)",true,1800);}
   setTimeout(()=>nodeWin(st,"Memoria"),700);}}
 else{sNO();recordAnswer(MM.set.subj,false,6);
  setTimeout(()=>{el.classList.remove("flip");elA.classList.remove("flip");MM.first=null;MM.lock=false;},900);}}

/* ============ MATE VISUAL ============ */
let MV={};
function gameMathVisual(){setTheme("kid");MV={round:0,ok:0,total:6};nextMV();}
function nextMV(){
 if(MV.round>=MV.total)return nodeWin(starsFor(MV.ok,MV.total),"Mate");
 const Q=genSumImg();MV.cur=Q;
 const set=new Set([Q.ans]);while(set.size<4){const d=Q.ans+1+rnd(3)*(Math.random()<.5?-1:1);if(d>=0)set.add(d);}
 const ops=shuffled([...set]);
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(MV.total,MV.round)+'</div>'
 +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:10px">🧮 Cuenta y suma</h2>'
 +'<div class="card"><div class="dots">'+'<span class="dot"></span>'.repeat(Q.a)+'</div>'
 +'<div style="text-align:center;font-size:clamp(2rem,9vw,2.8rem);font-family:Fredoka;font-weight:700">➕</div>'
 +'<div class="dots">'+'<span class="dot" style="background:var(--kid-blue)"></span>'.repeat(Q.b)+'</div></div>'
 +'<div class="bigq center">'+Q.q+'</div>'
 +'<div class="choices2">'+ops.map(o=>'<button class="kbtn" onclick="ansMV('+o+')">'+o+'</button>').join("")+'</div>'
 +(typeof boardBtn==="function"?boardBtn(Q.q):""));}
function ansMV(v){const ok=v===MV.cur.ans;recordAnswer("Mate",ok,12);
 if(ok){sOK();confetti(8);toast("¡Correcto! 🎉",true,900);MV.ok++;}
 else{sNO();toast("Cuenta de nuevo: eran "+MV.cur.ans,false,1500);}
 MV.round++;setTimeout(nextMV,ok?900:1500);}
function dots(total,cur){return Array.from({length:total},(x,i)=>'<i class="'+(i<cur?"on":"")+'"></i>').join("");}

/* ============ DICTADO DE NÚMEROS EN INGLÉS (escribe el dígito, no elijas entre opciones) ============
   Pedido explícito: "el dictado debería ser capaz de escribir el número" — el modo de números en
   inglés (arriba, en_numbers) solo era opción múltiple. Este modo nuevo se ESCUCHA y se ESCRIBE el
   dígito (como examDictNums() en modo Examen, pero en inglés) — reusa el mismo nivel/racha de
   enNumLevel()/enNumBump() para que ambos modos avancen juntos, nunca desincronizados. */
let ENN={};
function enNumRandomValue(lvl){
 if(lvl===1)return 1+rnd(10);
 if(lvl===2)return 11+rnd(10);
 if(lvl===3)return (2+rnd(8))*10;
 let n;do{n=21+rnd(79);}while(n%10===0);return n;}
function gameEnNumDictation(){setTheme("kid");ENN={r:0,ok:0,total:6};enNumNext();}
function enNumNext(){
 if(ENN.r>=ENN.total)return nodeWin(starsFor(ENN.ok,ENN.total),"Dictado de números (inglés) 🔢🎧");
 ENN.n=enNumRandomValue(typeof enNumLevel==="function"?enNumLevel():1);ENN.typed="";enNumRenderDN();}
function enNumRenderDN(){
 render(topbar("screenEnglishHub()")
 +'<div class="progressdots">'+dots(ENN.total,ENN.r)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.45rem);text-align:center;margin-bottom:4px">🔢🎧 Dictado de números (inglés)</h2>'
 +'<p class="center" style="margin-bottom:10px">Escucha el número en inglés y escríbelo con números</p>'
 +'<button class="speaker" onclick="speakEN('+jsStr(enNumWord(ENN.n))+')"><span class="ic">🔊</span> Escuchar otra vez</button>'
 +'<div class="numdisp">'+(ENN.typed||"&nbsp;")+'</div>'
 +'<div class="numpad">'+[1,2,3,4,5,6,7,8,9].map(d=>'<button class="key" onclick="enNumTapDN(\''+d+'\')">'+d+'</button>').join("")
 +'<button class="key" onclick="ENN.typed=ENN.typed.slice(0,-1);enNumRenderDN()">⌫</button>'
 +'<button class="key" onclick="enNumTapDN(\'0\')">0</button>'
 +'<button class="key okk" onclick="enNumCheckDN()">✓</button></div>');
 setTimeout(function(){speakEN(enNumWord(ENN.n));},450);}
function enNumTapDN(d){if(ENN.typed.length<3){ENN.typed+=d;beep([560],.05);enNumRenderDN();}}
function enNumCheckDN(){
 if(!ENN.typed)return;
 const ok=parseInt(ENN.typed,10)===ENN.n;
 recordAnswer("Inglés: dictado de números",ok,20);
 if(typeof enNumBump==="function")enNumBump(ok);
 if(ok){sOK();confetti(12);toast("¡"+ENN.n+"! Correcto 🎉",true,1400);ENN.ok++;}
 else{sNO();toast("Era el "+ENN.n+" ("+enNumWord(ENN.n)+")",false,2200);}
 ENN.r++;setTimeout(enNumNext,ok?1500:2300);}

/* ============ COLOREAR EN 3D (pinta por partes un modelo que gira, no un dibujo plano) ============
   Pedido explícito, repetido: "colorear debería ser en 3D también, como lo de los aviones".
   No reemplaza gameColoring() (13 dibujos SVG, ya funciona bien) — es una segunda opción.
   Las plantillas/render viven en js/color3d.js (módulo ES); acá solo la navegación y la paleta. */
let C3D={};
function screenColor3D(){setTheme("kid");
 const tpls=window.COLOR3D_TEMPLATES||[];
 const grid=tpls.map(function(t){const parts=t.name.split(" "),ic=parts.shift(),nm=parts.join(" ");
  return '<button onclick="gameColor3D(\''+t.id+'\')" style="border:3px solid var(--kid-ink);border-radius:16px;background:#fff;padding:14px 6px;box-shadow:0 5px 0 rgba(30,42,74,.5);text-align:center"><div style="font-size:2.4rem">'+ic+'</div><div style="font-family:Fredoka;font-weight:700;font-size:.9rem;margin-top:4px">'+nm+'</div></button>';}).join("");
 render(topbar("screenArt()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">🖍️✨ Colorear en 3D</h2>'
 +'<p class="center" style="margin-bottom:10px">Elige un modelo, tócalo para elegir una pieza y píntala 🎨</p>'
 +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+grid+'</div>'
 +'<button class="kbtn white" style="margin-top:14px" onclick="screenArt()">← Volver</button>');}
function gameColor3D(id){setTheme("kid");
 C3D={id:id,sel:null,painted:0};
 const tpl=(window.COLOR3D_TEMPLATES||[]).find(function(t){return t.id===id;});
 const pal=COLOR_PALETTE.map(function(c){return '<button type="button" onclick="pickColor3D(\''+c+'\')" style="width:38px;height:38px;border-radius:50%;border:3px solid #fff;background:'+c+';box-shadow:0 3px 8px rgba(30,42,74,.2);cursor:pointer"></button>';}).join("");
 render(topbar("screenColor3D()")
 +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:4px">'+(tpl?tpl.name:"")+'</h2>'
 +'<p class="center" id="c3dSelInfo" style="margin-bottom:8px;font-family:Fredoka;font-weight:700;color:var(--kid-blue)">👉 Toca una pieza · arrastra para girar</p>'
 +'<div class="card center"><div id="color3dCanvas" style="width:100%;height:240px;border-radius:16px;overflow:hidden"></div></div>'
 +'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0">'+pal+'</div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:360px;margin:0 auto">'
  +'<button class="kbtn yellow" onclick="color3DResetBtn()" style="min-height:52px">🧽 Reiniciar</button>'
  +'<button class="kbtn purple" onclick="screenColor3D()" style="min-height:52px">🔁 Otro modelo</button>'
 +'</div>'
 +'<button class="kbtn green" style="max-width:360px;margin:10px auto 0" onclick="color3DFinish()">✅ ¡Terminé de pintarlo! 🎉</button>');
 if(typeof render3DColorTemplate==="function")render3DColorTemplate("color3dCanvas",id,onColor3DPartSelected);}
function onColor3DPartSelected(partId,label){C3D.sel=partId;
 const info=document.getElementById("c3dSelInfo");
 if(info)info.textContent=partId?"🎯 Pintas: "+(label||partId)+" — elige un color":"👉 Toca una pieza · arrastra para girar";}
function pickColor3D(c){
 if(!C3D.sel){toast("Primero toca una pieza del modelo 👆",false,1500);return;}
 if(typeof color3DSetColor==="function")color3DSetColor(c);
 beep([620],.04);C3D.painted=(C3D.painted||0)+1;}
function color3DResetBtn(){if(typeof color3DReset==="function")color3DReset();C3D.painted=0;}
function color3DFinish(){
 if((C3D.painted||0)<2){toast("¡Pinta un poco más! 🖍️",false,1800);return;}
 sWIN();confetti(18);
 const p=prof();p.coins+=3;p.xp+=6;
 if(typeof artPlus==="function")artPlus();
 save();
 toast("🎨 ¡Obra en 3D terminada! +3 🪙",true,2200);
 setTimeout(screenArt,1200);}

/* ============ PROBLEMAS HABLADOS ============ */
let PR={};
function gameProblems(){setTheme("kid");PR={qs:shuffled(PROBLEMS_KID).slice(0,5),i:0,ok:0};nextPR();}
function nextPR(){
 if(PR.i>=PR.qs.length)return nodeWin(starsFor(PR.ok,PR.qs.length),"Problemas");
 const q=PR.qs[PR.i];const order=shuffled(q.ops.map((o,i)=>({o,i})));PR.order=order;
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(PR.qs.length,PR.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:10px">🔢 Resuelve el problema</h2>'
 +'<div class="card storytext" style="text-align:center">'+esc(q.q)+'</div>'
 +'<button class="speaker small" onclick="speakES(\''+esc(q.q).replace(/'/g,"\\'")+'\')">🔊 Leer en voz alta</button>'
 +'<div class="choices2">'+order.map((it,k)=>'<button class="kbtn white" onclick="ansPR('+k+')">'+esc(it.o)+'</button>').join("")+'</div>'
 +(typeof boardBtn==="function"?boardBtn(q.q):""));}
function ansPR(k){const q=PR.qs[PR.i],ok=PR.order[k].i===q.a;recordAnswer("Problemas",ok,20);
 if(ok){sOK();confetti(8);toast("¡Genio! 🧠✨",true,900);PR.ok++;}else{sNO();toast("Era "+q.ops[q.a],false,1500);}
 PR.i++;setTimeout(nextPR,ok?900:1500);}

/* ============ LÓGICA ============ */
let LG={};
function gameLogic(){setTheme("kid");LG={qs:shuffled(LOGIC_KID).slice(0,5),i:0,ok:0};nextLG();}
function nextLG(){
 if(LG.i>=LG.qs.length)return nodeWin(starsFor(LG.ok,LG.qs.length),"Lógica");
 const q=LG.qs[LG.i];const order=shuffled(q.ops.map((o,i)=>({o,i})));LG.order=order;
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(LG.qs.length,LG.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:8px">🧩 Piensa bien</h2>'
 +'<div class="bigpic">'+q.scene+'</div>'
 +'<div class="bigq center">'+esc(q.q)+'</div>'
 +'<button class="speaker small" onclick="speakES(\''+esc(q.q+(q.say?". "+q.say:"")).replace(/'/g,"\\'")+'\')">🔊 Leer</button>'
 +'<div class="choices2">'+order.map((it,k)=>'<button class="kbtn yellow" onclick="ansLG('+k+')">'+esc(it.o)+'</button>').join("")+'</div>');}
function ansLG(k){const q=LG.qs[LG.i],ok=LG.order[k].i===q.a;recordAnswer("Lógica",ok,15);
 if(ok){sOK();confetti(8);toast("¡Exacto! 🎯",true,900);LG.ok++;}else{sNO();toast("Era "+q.ops[q.a],false,1500);}
 LG.i++;setTimeout(nextLG,ok?900:1500);}

/* ============ SECUENCIAS ============ */
let SQ={};
function gameSeq(){setTheme("kid");SQ={qs:shuffled(SEQUENCES).slice(0,5),i:0,ok:0};nextSQ();}
function nextSQ(){
 if(SQ.i>=SQ.qs.length)return nodeWin(starsFor(SQ.ok,SQ.qs.length),"Secuencias");
 const q=SQ.qs[SQ.i];const order=shuffled(q.ops.map((o,i)=>({o,i})));SQ.order=order;
 const row=q.show.map(x=>x==="❓"?'<span class="seqq">❓</span>':'<span>'+x+'</span>').join("");
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(SQ.qs.length,SQ.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:6px">➡️ ¿Qué sigue?</h2>'
 +'<div class="card"><div class="seqrow">'+row+'</div></div>'
 +'<div class="choices2">'+order.map((it,k)=>'<button class="kbtn blue" style="font-size:clamp(1.6rem,8vw,2.2rem)" onclick="ansSQ('+k+')">'+it.o+'</button>').join("")+'</div>'
 +(typeof boardBtn==="function"&&q.show.some(x=>/\d/.test(x))?boardBtn(q.show.join(", ")):""));}
function ansSQ(k){const q=SQ.qs[SQ.i],ok=SQ.order[k].i===q.a;recordAnswer("Secuencias",ok,15);
 if(ok){sOK();confetti(8);toast("¡Buen patrón! 🔥",true,900);SQ.ok++;}else{sNO();toast("Era "+q.ops[q.a],false,1500);}
 SQ.i++;setTimeout(nextSQ,ok?900:1500);}

/* ============ INGLÉS: ESCUCHA Y TOCA ============ */
let LS={};
function gameListen(){setTheme("kid");
 if(!hasVoice())return noVoiceScreen("screenKidMap()");
 const pool=Object.values(EN_VOCAB).flat();
 LS={pool,round:0,ok:0,total:6};nextLS();}
function nextLS(){
 if(LS.round>=LS.total)return nodeWin(starsFor(LS.ok,LS.total),"Inglés");
 const correct=pick(LS.pool);LS.cur=correct;
 const wrong=shuffled(LS.pool.filter(w=>w[0]!==correct[0])).slice(0,3);
 LS.opts=shuffled([correct,...wrong]);
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(LS.total,LS.round)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.45rem);text-align:center;margin-bottom:4px">🔊 Escucha y toca</h2>'
 +'<p class="center" style="margin-bottom:12px;font-size:1.05rem">Oye la palabra en inglés y toca el dibujo correcto</p>'
 +'<button class="speaker" onclick="speakEN(\''+correct[0]+'\')"><span class="ic">🔊</span> Escuchar otra vez</button>'
 +'<div class="choices2">'+LS.opts.map((o,k)=>'<button class="kbtn white" style="font-size:clamp(3rem,14vw,4rem);min-height:clamp(96px,26vw,130px)" onclick="ansLS('+k+')">'+o[2]+'</button>').join("")+'</div>');
 setTimeout(()=>speakEN(correct[0]),350);}
function ansLS(k){const ok=LS.opts[k][0]===LS.cur[0];recordAnswer("Inglés",ok,12);
 if(ok){sOK();confetti(10);speakEN(LS.cur[0]);toast("✓ "+LS.cur[0]+" = "+LS.cur[1],true,1400);LS.ok++;}
 else{sNO();toast("Era "+LS.cur[2]+" = "+LS.cur[0],false,1700);}
 LS.round++;setTimeout(nextLS,ok?1400:1700);}

/* ============ INGLÉS: APRENDER (tarjetas con audio) ============ */
let EL={};
function gameEnLearn(){setTheme("kid");
 if(!hasVoice())return noVoiceScreen("screenKidMap()");
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:6px">🎴 ¿Qué quieres aprender?</h2>'
 +'<p class="center" style="margin-bottom:14px">Toca un tema, escucha cada palabra y repítela</p>'
 +'<div class="choices2">'+EN_CATS.map(c=>'<button class="kbtn yellow" onclick="learnCat(\''+c[0]+'\')"><div style="font-size:2.4rem">'+c[2]+'</div>'+c[1]+'</button>').join("")+'</div>');}
function learnCat(cat){
 EL={cat,list:EN_VOCAB[cat],i:0};showCard();}
function showCard(){
 const w=EL.list[EL.i];const last=EL.i===EL.list.length-1;
 render(topbar("gameEnLearn()")
 +'<div class="progressdots">'+dots(EL.list.length,EL.i)+'</div>'
 +'<div class="card encard"><div class="pic">'+w[2]+'</div><div class="en">'+w[0]+'</div><div class="es">'+w[1]+'</div></div>'
 +'<button class="speaker" onclick="speakEN(\''+w[0]+'\')"><span class="ic">🔊</span> Escuchar</button>'
 +(last?'<button class="kbtn green" onclick="learnQuiz()">¡A practicar! 🎯</button>'
       :'<button class="kbtn blue" onclick="EL.i++;showCard()">Siguiente →</button>')
 +(EL.i>0?'<button class="kbtn white" onclick="EL.i--;showCard()">← Anterior</button>':''));
 setTimeout(()=>speakEN(w[0]),300);}
function learnQuiz(){EL.q={list:shuffled(EL.list),i:0,ok:0};nextLearnQ();}
function nextLearnQ(){
 const Q=EL.q;
 if(Q.i>=Q.list.length)return nodeWin(starsFor(Q.ok,Q.list.length),"Inglés");
 const correct=Q.list[Q.i];
 const wrong=shuffled(EL.list.filter(w=>w[0]!==correct[0])).slice(0,2);
 const opts=shuffled([correct,...wrong]);EL.q.opts=opts;EL.q.cur=correct;
 render(topbar("gameEnLearn()")
 +'<div class="progressdots">'+dots(Q.list.length,Q.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:10px">¿Cuál es <span style="color:var(--kid-blue)">'+correct[0]+'</span>?</h2>'
 +'<button class="speaker small" onclick="speakEN(\''+correct[0]+'\')">🔊 Oír</button>'
 +'<div class="choices2">'+opts.map((o,k)=>'<button class="kbtn white" style="font-size:clamp(3rem,14vw,4rem);min-height:clamp(96px,26vw,130px)" onclick="ansLearnQ('+k+')">'+o[2]+'</button>').join("")+'</div>');
 setTimeout(()=>speakEN(correct[0]),300);}
function ansLearnQ(k){const ok=EL.q.opts[k][0]===EL.q.cur[0];recordAnswer("Inglés",ok,12);
 if(ok){sOK();confetti(8);speakEN(EL.q.cur[0]);toast("✓ "+EL.q.cur[0],true,1200);EL.q.ok++;}
 else{sNO();toast("Era "+EL.q.cur[2],false,1500);}
 EL.q.i++;setTimeout(nextLearnQ,ok?1200:1500);}

/* ============ INGLÉS: ESCRIBIR (deletreo) ============ */
let SP={};
function gameSpell(){setTheme("kid");
 if(!hasVoice())return noVoiceScreen("screenKidMap()");
 const pool=[...EN_VOCAB.animals,...EN_VOCAB.colors,...EN_VOCAB.food,...EN_VOCAB.numbers].filter(w=>w[0].length<=5);
 SP={pool,round:0,ok:0,total:5};nextSP();}
function nextSP(){
 if(SP.round>=SP.total)return nodeWin(starsFor(SP.ok,SP.total),"Inglés");
 const w=pick(SP.pool);SP.cur=w;SP.typed=[];
 const letters=shuffled(w[0].toUpperCase().split(""));
 // añadir 2 letras señuelo
 const extra="ABCDEFGHIJKLMNOPRSTUW".split("").filter(c=>!w[0].toUpperCase().includes(c));
 const keys=shuffled([...letters,...shuffled(extra).slice(0,2)]);SP.keys=keys;
 renderSP();}
function renderSP(){
 const w=SP.cur;
 const slots=w[0].split("").map((_,i)=>'<div class="slot'+(SP.typed[i]?' filled':'')+'">'+(SP.typed[i]||"")+'</div>').join("");
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(SP.total,SP.round)+'</div>'
 +'<h2 style="font-size:clamp(1.1rem,5vw,1.4rem);text-align:center;margin-bottom:4px">✍️ Escribe la palabra</h2>'
 +'<div class="bigpic">'+w[2]+'</div>'
 +'<button class="speaker small" onclick="speakEN(\''+w[0]+'\')">🔊 '+w[0]+' ('+w[1]+')</button>'
 +'<div class="letterslots">'+slots+'</div>'
 +'<div class="keys">'+SP.keys.map((c,k)=>'<button class="key'+(SP.usedKeys&&SP.usedKeys.includes(k)?' used':'')+'" onclick="tapKey('+k+',\''+c+'\')">'+c+'</button>').join("")+'</div>'
 +'<div style="height:10px"></div>'
 +'<button class="kbtn white" onclick="SP.typed=[];SP.usedKeys=[];renderSP()">🧽 Borrar</button>');
 setTimeout(()=>speakEN(w[0]),300);}
function tapKey(k,c){
 if(!SP.usedKeys)SP.usedKeys=[];
 if(SP.usedKeys.includes(k))return;
 if(SP.typed.length>=SP.cur[0].length)return;
 SP.typed.push(c);SP.usedKeys.push(k);beep([500+SP.typed.length*50],.07);
 renderSP();
 if(SP.typed.length===SP.cur[0].length)setTimeout(checkSP,300);}
function checkSP(){
 const guess=SP.typed.join("").toLowerCase(),ok=guess===SP.cur[0].toLowerCase();
 recordAnswer("Inglés",ok,25);
 if(ok){sOK();confetti(12);speakEN(SP.cur[0]);toast("✓ ¡"+SP.cur[0]+"! 🎉",true,1400);SP.ok++;SP.round++;setTimeout(nextSP,1500);}
 else{sNO();toast("Casi… se escribe "+SP.cur[0].toUpperCase(),false,1800);SP.typed=[];SP.usedKeys=[];setTimeout(renderSP,1000);}}

/* ============ INGLÉS: FRASES ============ */
let PH={};
function gamePhrases(){setTheme("kid");
 if(!hasVoice())return noVoiceScreen("screenKidMap()");
 PH={qs:shuffled(EN_PHRASES).slice(0,6),i:0,ok:0};nextPH();}
function nextPH(){
 if(PH.i>=PH.qs.length)return nodeWin(starsFor(PH.ok,PH.qs.length),"Inglés");
 const p=PH.qs[PH.i];PH.cur=p;
 const wrong=shuffled(EN_PHRASES.filter(x=>x[0]!==p[0])).slice(0,2);
 const opts=shuffled([p,...wrong]);PH.opts=opts;
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(PH.qs.length,PH.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:6px">💬 ¿Qué significa?</h2>'
 +'<div class="card encard"><div style="font-size:clamp(1.6rem,7vw,2.2rem);font-weight:700;color:var(--kid-blue);font-family:Fredoka">"'+esc(p[0])+'"</div></div>'
 +'<button class="speaker" onclick="speakEN(\''+esc(p[0]).replace(/'/g,"")+'\')"><span class="ic">🔊</span> Escuchar la frase</button>'
 +opts.map((o,k)=>'<button class="kbtn white" onclick="ansPH('+k+')">'+esc(o[1])+'</button>').join(""));
 setTimeout(()=>speakEN(p[0].replace(/'/g,"")),350);}
function ansPH(k){const ok=PH.opts[k][0]===PH.cur[0];recordAnswer("Inglés",ok,15);
 if(ok){sOK();confetti(8);toast("✓ "+PH.cur[1],true,1300);PH.ok++;}else{sNO();toast("Era: "+PH.cur[1],false,1700);}
 PH.i++;setTimeout(nextPH,ok?1300:1700);}

/* ============ SONIDOS DE LETRAS (C, S, Q...) ============ */
let LT={};
function gameLetters(){setTheme("kid");
 LT={set:shuffled(LETTER_SOUNDS).slice(0,3),i:0,phase:"learn",ci:0,ok:0,total:0};
 LT.set.forEach(s=>LT.total+=Math.min(2,s.cases.length));renderLetters();}
function renderLetters(){
 const grp=LT.set[LT.i];
 if(!grp)return nodeWin(starsFor(LT.ok,Math.max(1,LT.qpool?LT.qpool.length:LT.ok)),"Letras");
 if(LT.phase==="learn"){
  const c=grp.cases[LT.ci];const last=LT.ci===grp.cases.length-1;
  render(topbar("screenKidMap()")
  +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:4px">🔡 El sonido de la <span style="color:var(--kid-blue);font-size:1.4em">'+grp.letter+'</span></h2>'
  +'<div class="card encard"><div class="pic">'+c[1]+'</div><div class="en" style="color:var(--kid-ink)">'+c[0]+'</div><div class="es">'+c[2]+'</div></div>'
  +'<button class="speaker" onclick="speakES(\''+c[0]+'\')"><span class="ic">🔊</span> Escuchar "'+c[0]+'"</button>'
  +(last?'<button class="kbtn green" onclick="lettersToQuiz()">¡A practicar! 🎯</button>'
        :'<button class="kbtn blue" onclick="LT.ci++;renderLetters()">Siguiente →</button>'));
  return;}
 // quiz: ¿con qué letra empieza?
 const q=LT.qpool[LT.qi];
 if(!q)return nodeWin(starsFor(LT.ok,LT.qpool.length),"Letras");
 const order=shuffled(q.ops);LT.order=order;
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(LT.qpool.length,LT.qi)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:6px">¿Con qué letra empieza?</h2>'
 +'<div class="bigpic">'+q.pic+'</div>'
 +'<button class="speaker small" onclick="speakES(\''+q.word+'\')">🔊 '+q.word+'</button>'
 +'<div class="choices2">'+order.map(o=>'<button class="kbtn yellow" style="font-size:clamp(2rem,9vw,2.6rem)" onclick="ansLetters(\''+o+'\')">'+o+'</button>').join("")+'</div>');}
function lettersToQuiz(){
 // construir preguntas de los grupos vistos
 LT.qpool=[];const letters=LETTER_SOUNDS.map(s=>s.letter);
 LT.set.forEach(g=>{g.cases.slice(0,2).forEach(c=>{
  const correct=c[0][0].toUpperCase();
  const others=shuffled(letters.filter(l=>l!==correct)).slice(0,2);
  LT.qpool.push({word:c[0],pic:c[1],correct,ops:shuffled([correct,...others])});});});
 LT.qpool=shuffled(LT.qpool);LT.qi=0;LT.phase="quiz";LT.ok=0;renderLetters();}
function ansLetters(o){const q=LT.qpool[LT.qi],ok=o===q.correct;recordAnswer("Letras",ok,15);
 if(ok){sOK();confetti(8);speakES(q.word);toast("✓ "+q.word+" empieza con "+q.correct,true,1400);LT.ok++;}
 else{sNO();toast(q.word+" empieza con "+q.correct,false,1700);}
 LT.qi++;setTimeout(renderLetters,ok?1400:1700);}

/* ============ pantalla sin voz ============ */
function noVoiceScreen(back){
 render(topbar(back)
 +'<div class="card" style="text-align:center"><div style="font-size:3rem">🔇</div>'
 +'<h2 style="margin:8px 0">Este juego necesita voz</h2>'
 +'<p style="font-size:1.05rem;line-height:1.5">Tu navegador no tiene síntesis de voz. Ábrela en <b>Google Chrome</b> (Android) o <b>Safari</b> (iPad) para escuchar el inglés.</p>'
 +'<button class="kbtn green" style="margin-top:14px" onclick="screenKidMap()">Volver al mapa</button></div>');}

/* ============ CRIATURAS COLECCIONABLES + MASCOTA ============ */
/* Cada criatura tiene 3 formas: se captura (nivel 1), sube de nivel al recapturarla,
   evoluciona en el nivel 3 y alcanza su forma final en el nivel 5. Sin tope: siempre hay algo que coleccionar o evolucionar. */
const CRITTERS=[
 {id:"flamy",name:"Flamy",forms:["🔥","🐉","🌋"]},{id:"aqua",name:"Aqua",forms:["💧","🐟","🐬"]},
 {id:"leafy",name:"Leafy",forms:["🍃","🌿","🌳"]},{id:"sparky",name:"Sparky",forms:["⚡","🌩️","🌟"]},
 {id:"rocky",name:"Rocky",forms:["🪨","⛰️","🗻"]},{id:"star",name:"Estela",forms:["⭐","🌟","💫"]},
 {id:"drako",name:"Drako",forms:["🦎","🐲","🐉"]},{id:"foxy",name:"Foxy",forms:["🦊","🐺","🦁"]},
 {id:"buho",name:"Búho",forms:["🐣","🦉","🦅"]},{id:"crab",name:"Pinza",forms:["🦐","🦀","🦞"]},
 {id:"uni",name:"Uny",forms:["🐴","🦓","🦄"]},{id:"robi",name:"Robi",forms:["⚙️","🤖","🛸"]},
 {id:"dino",name:"Dino",forms:["🥚","🦕","🦖"]},{id:"cat",name:"Michi",forms:["🐱","🐈","🐯"]},
 {id:"frog",name:"Brinco",forms:["🐸","🦎","🐊"]},{id:"bee",name:"Zumby",forms:["🐛","🐝","🦋"]},
 {id:"pingu",name:"Pingu",forms:["🐧","🦭","🐋"]},{id:"ghost",name:"Boo",forms:["👻","🎃","🧙"]},
 {id:"pup",name:"Rocco",forms:["🐶","🐕","🦮"]},{id:"pip",name:"Pip",forms:["🐭","🐿️","🦔"]},
 {id:"shelly",name:"Caracola",forms:["🐚","🐌","🐢"]},{id:"bambu",name:"Bambú",forms:["🐼","🐨","🦥"]},
 {id:"cometa",name:"Cometa",forms:["🌙","🪐","☄️"]},{id:"melody",name:"Melodía",forms:["🎵","🎶","🎸"]},
 // ----- nuevas (con rareza: r0 común, r1 rara, r2 legendaria) -----
 {id:"chispa",name:"Chispa",forms:["🐹","🐰","🦘"],r:0},{id:"nube",name:"Nubecita",forms:["☁️","🌧️","🌈"],r:0},
 {id:"sol",name:"Solín",forms:["🌱","🌻","🌞"],r:0},{id:"mar",name:"Marino",forms:["🐚","🐠","🐙"],r:0},
 {id:"hielo",name:"Hielo",forms:["❄️","⛄","🧊"],r:1},{id:"trueno",name:"Trueno",forms:["🐴","🦓","🦄"],r:1},
 {id:"selva",name:"Selva",forms:["🐍","🐊","🐉"],r:1},{id:"abeja2",name:"Polen",forms:["🌼","🐝","🍯"],r:0},
 {id:"luz",name:"Lumen",forms:["🕯️","💡","🌟"],r:1},{id:"ola",name:"Ola",forms:["💧","🌊","🐳"],r:1},
 {id:"fenixb",name:"Fénix",forms:["🥚","🐤","🔥🦅"],r:2},{id:"krak",name:"Kraken",forms:["🦑","🐙","🌊🐙"],r:2},
 {id:"galax",name:"Galaxo",forms:["⭐","🌌","🌠"],r:2},{id:"titan",name:"Titán",forms:["🦴","🦣","🦏"],r:2},
 {id:"hada",name:"Hada",forms:["🧚","✨","🦋✨"],r:2},{id:"golem",name:"Golem",forms:["🧱","🗿","🏔️"],r:1},
 {id:"draco2",name:"Dracón",forms:["🥚","🐲","🐉🔥"],r:2},{id:"lobo2",name:"Lunar",forms:["🐺","🌕🐺","🌑🐺"],r:1},
 // ----- tanda 3 (más para coleccionar) -----
 {id:"selene",name:"Selene",forms:["🌑","🌓","🌕"],r:0},{id:"trebol",name:"Trébol",forms:["🌱","🍀","🌳"],r:0},
 {id:"chili",name:"Chili",forms:["🌶️","🔥","🌋"],r:1},{id:"perla",name:"Perla",forms:["🦪","🐚","💎"],r:1},
 {id:"voltio",name:"Voltio",forms:["🔋","⚡","🌩️"],r:1},{id:"coral",name:"Coral",forms:["🪸","🐠","🐡"],r:0},
 {id:"tuki",name:"Tuki",forms:["🥚","🐤","🦜"],r:0},{id:"maple",name:"Maple",forms:["🍁","🦝","🌰"],r:0},
 {id:"yeti",name:"Yeti",forms:["❄️","⛄","🏔️"],r:2},{id:"aura",name:"Aura",forms:["🌊","🪼","✨🪼"],r:1},
 {id:"escar",name:"Escar",forms:["🐛","🪲","🌟🪲"],r:0},{id:"vulcan",name:"Vulcán",forms:["🪨","🌋","🔥🌋"],r:2},
 {id:"nimbo",name:"Nimbo",forms:["☁️","⛈️","🌪️"],r:1},{id:"marina",name:"Marina",forms:["🐚","🧜","🧜‍♀️"],r:2},
 {id:"zumzum",name:"Zumzum",forms:["🌸","🐦","🦚"],r:1},{id:"pincho",name:"Pincho",forms:["🌵","🏜️","🌸🌵"],r:0},
 {id:"espectro",name:"Espectro",forms:["👻","🕯️","🔮"],r:1},{id:"grifo2",name:"Grifo",forms:["🥚","🦅","🦁🦅"],r:2},
 // ----- tanda 4 (hasta 100) -----
 {id:"delfin",name:"Splash",forms:["🐟","🐬","🌊🐬"],r:0},{id:"loro2",name:"Kiko",forms:["🥚","🐤","🦜"],r:0},
 {id:"mariposa",name:"Aleta",forms:["🐛","🐝","🦋"],r:0},{id:"camaleon",name:"Cromo",forms:["🥚","🦎","🌈🦎"],r:1},
 {id:"ardilla2",name:"Nuez",forms:["🌰","🐿️","🌳🐿️"],r:0},{id:"erizo",name:"Pinchitos",forms:["🌰","🦔","🌟🦔"],r:0},
 {id:"morsa",name:"Bigotes",forms:["🐟","🦭","🐋"],r:1},{id:"caballito",name:"Marito",forms:["🌊","🐠","🐡"],r:0},
 {id:"lince",name:"Sombra",forms:["🐱","🐈","🐆"],r:1},{id:"alce",name:"Ramón",forms:["🦌","🌲🦌","❄️🦌"],r:1},
 {id:"tucan2",name:"Pico",forms:["🥚","🐦","🦤"],r:0},{id:"murcielago",name:"Nocturno",forms:["🐭","🦇","🌙🦇"],r:1},
 {id:"pulpo2",name:"Tinta",forms:["🐚","🐙","🌊🐙"],r:1},{id:"foca",name:"Copo",forms:["🐟","🦭","❄️🦭"],r:0},
 {id:"jirafa",name:"Altura",forms:["🌿","🦒","🌳🦒"],r:0},{id:"rino",name:"Tanque",forms:["🦏","⛰️🦏","🌋🦏"],r:1},
 {id:"cocodrilo",name:"Mandíbula",forms:["🥚","🐊","🐉🐊"],r:1},{id:"flamenco",name:"Rosa",forms:["🥚","🦩","🌅🦩"],r:0},
 {id:"mapache2",name:"Bandido",forms:["🌙","🦝","🌟🦝"],r:0},{id:"koala2",name:"Eucalipto",forms:["🌿","🐨","🌳🐨"],r:0},
 {id:"orca",name:"Capitán",forms:["🐟","🐋","🌊🐋"],r:2},{id:"aguila2",name:"Cielo",forms:["🥚","🦅","⚡🦅"],r:1},
 {id:"toro",name:"Embiste",forms:["🐄","🐂","🔥🐂"],r:1},{id:"oveja",name:"Nubosa",forms:["☁️","🐑","🌈🐑"],r:0},
 {id:"caballo2",name:"Galope",forms:["🐴","🏇","🦄"],r:1},{id:"gallo",name:"Alba",forms:["🥚","🐔","🌅🐓"],r:0},
 {id:"pato",name:"Chapoteo",forms:["🥚","🐤","🦆"],r:0},{id:"cangrejo2",name:"Tenaza",forms:["🦐","🦀","🌊🦀"],r:0},
 {id:"escorpion",name:"Aguijón",forms:["🦂","🌵🦂","🔥🦂"],r:1},{id:"libelula",name:"Brisa",forms:["🐛","🦗","🌈🦗"],r:0},
 {id:"panda2",name:"Bambino",forms:["🎋","🐼","🌸🐼"],r:1},{id:"zorro2",name:"Llama",forms:["🦊","🔥🦊","🌟🦊"],r:1},
 {id:"lobo3",name:"Aullido",forms:["🐺","🌕🐺","⚡🐺"],r:1},{id:"tigre2",name:"Rayo",forms:["🐱","🐯","🔥🐯"],r:2},
 {id:"leon2",name:"Melena",forms:["🐱","🦁","👑🦁"],r:2},{id:"dragon3",name:"Inferno",forms:["🥚","🐲","🌋🐉"],r:2},
 {id:"unicornio2",name:"Brillo",forms:["🐴","🦄","🌈🦄"],r:2},{id:"fenix2",name:"Renacer",forms:["🔥","🐤","🔥🦅"],r:2},
 {id:"pegaso",name:"Viento",forms:["🐴","🕊️🐴","☁️🐴"],r:2},{id:"hidra",name:"Hidra",forms:["🐍","🐲","🌊🐉"],r:2}];
window.CRITTERS=CRITTERS; // el módulo js/creature3d.js (Three.js) necesita leerlo — const no se comparte con módulos ES, hay que colgarlo en window a propósito
function critters(){const p=prof();if(!p.critters)p.critters=[];return p.critters;}
function critterCount(id){return critters().filter(x=>x===id).length;}
function uniqueCritters(){return new Set(critters()).size;}
function critterForm(c,count){return c.forms[count>=5?2:count>=3?1:0];}
function maybeCritter(force){
 // aparece seguido pero no siempre (~1 de cada 3), y NUNCA más de 4 victorias sin premio.
 // force=true (ej. al completar un día del camino/mapa) se salta ese sorteo — el "rescate"
 // de cada nivel debe ser garantizado, no otra tirada de suerte más.
 const p=prof();
 p.sinceCritter=(p.sinceCritter||0)+1;
 if(!force&&Math.random()>=0.35&&p.sinceCritter<4){save();return null;}
 p.sinceCritter=0;
 const owned=critters();
 const news=CRITTERS.filter(c=>!owned.includes(c.id));
 let c;
 if(news.length&&(Math.random()<0.6||!owned.length)){
  // selección ponderada por rareza: comunes salen más, legendarias muy poco
  const weighted=[];news.forEach(x=>{const w=(x.r===2?1:x.r===1?3:7);for(let i=0;i<w;i++)weighted.push(x);});
  c=pick(weighted);
 }else{
  const upgradable=CRITTERS.filter(x=>{const n=critterCount(x.id);return n>=1&&n<5;});
  if(upgradable.length)c=pick(upgradable);
  else if(news.length)c=pick(news);
  else return null; // colección completa al máximo
 }
 owned.push(c.id);save();
 const n=critterCount(c.id);
 return{id:c.id,name:c.name,count:n,isNew:n===1,evolved:n===3||n===5,e:critterForm(c,n)};}
/* mascota que evoluciona según XP total */
function petStage(xp){const lv=level(xp);
 return lv>=16?{e:"✨🐉✨",n:"Dragón Legendario"}:lv>=12?{e:"🐉",n:"Dragón"}:lv>=8?{e:"🦅",n:"Águila"}:lv>=5?{e:"🐯",n:"Tigre"}:lv>=3?{e:"🐺",n:"Lobo"}:{e:"🥚",n:"Huevo"};}
function screenCritters(){setTheme("kid");
 const grid=CRITTERS.map(c=>{
  const n=critterCount(c.id);
  const has=n>0;
  const lvl=Math.min(n,5);
  const dots=has?"❤️".repeat(lvl)+"🤍".repeat(5-lvl):"";
  return '<div style="text-align:center;padding:10px;border-radius:18px;border:4px solid var(--kid-ink);background:'+(has?(n>=5?"linear-gradient(180deg,#FFF3C4,#FFE08A)":"#FFF"):"#D7DCE6")+';box-shadow:0 5px 0 rgba(30,42,74,.7)'+(has?';cursor:pointer':'')+'"'+(has?' onclick="screenCritterDetail(\''+c.id+'\')"':'')+'>'
   +'<div style="font-size:clamp(2.2rem,10vw,3rem);filter:'+(has?"none":"grayscale(1) opacity(.4)")+'">'+(has?critterForm(c,n):"❓")+'</div>'
   +'<div style="font-family:Fredoka;font-weight:700;font-size:.8rem">'+(has?c.name:"???")+'</div>'
   +(has?'<div style="font-size:.55rem;letter-spacing:-1px">'+dots+'</div>':'')
   +'</div>';}).join("");
 const pet=petStage(prof().xp);
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">🎒 Mi colección</h2>'
 +'<div class="card center"><div style="font-size:clamp(3.5rem,18vw,5rem)">'+pet.e+'</div><b style="font-size:1.2rem">Tu mascota: '+pet.n+'</b><p style="margin-top:4px">Sigue aprendiendo para que evolucione 🌟</p></div>'
 +'<div class="card"><b style="font-size:1.1rem">Criaturas: '+uniqueCritters()+'/'+CRITTERS.length+'</b>'
 +'<p style="font-size:.85rem;margin:4px 0 0">Si capturas una repetida, sube de nivel ❤️ — en el nivel 3 <b>evoluciona</b> y en el 5 llega a su forma final ✨</p>'
 +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px">'+grid+'</div></div>'
 +'<button class="kbtn purple" onclick="screenWorkshop()">🛠️ Taller: arma tu propia criatura</button>'
 +'<button class="kbtn green" onclick="screenKidMap()">← Volver al mapa</button>');}

/* vista de detalle en 3D de una criatura ya capturada — se abre al tocarla en la
   cuadrícula; un solo canvas WebGL a la vez (por eso la cuadrícula sigue en emoji). */
function screenCritterDetail(id){setTheme("kid");
 const c=CRITTERS.find(function(x){return x.id===id;});if(!c)return screenCritters();
 const n=critterCount(id);
 const lvl=Math.min(n,5);
 const dots="❤️".repeat(lvl)+"🤍".repeat(5-lvl);
 const estado=n>=5?"✨ Forma final":n>=3?"🌟 Evolucionó":"Recién capturada";
 render(topbar("screenCritters()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">'+c.name+'</h2>'
 +'<div class="card center"><div id="critDetail3d" style="width:100%;height:240px;border-radius:16px;overflow:hidden"></div>'
 +'<b style="font-size:1.1rem;margin-top:8px;display:block">'+c.name+'</b>'
 +'<p style="font-size:.85rem">'+estado+'</p>'
 +'<div style="font-size:1rem;letter-spacing:-1px;margin-top:4px">'+dots+'</div>'
 +'<p class="mut" style="font-size:.8rem;margin-top:4px">Capturada '+n+' '+(n===1?"vez":"veces")+'</p></div>'
 +'<button class="kbtn white" style="margin-top:14px" onclick="screenCritters()">← Volver a mi colección</button>');
 if(typeof render3DCritter==="function")render3DCritter("critDetail3d",id,n);}

/* ============ TALLER DE CRIATURAS (arma tu propia mezcla, piezas que se desbloquean jugando) ============
   A diferencia de maybeCritter() (al azar, ~35% por victoria), acá el desbloqueo es GARANTIZADO
   cada 3 victorias — para que siempre haya algo nuevo por conseguir aunque la suerte de las
   criaturas no acompañe, y para que la colección nunca se sienta "terminada del todo". */
const WORKSHOP_PARTS={
 cabeza:["🤖","🐲","🦁","👽","🐱","🦊","🎃","👾","🐸","🦉"],
 cuerpo:["🧱","⚙️","🛡️","🚀","🎸","🏰","🧊","🔩","🌟","🍄"],
 extra:["🎩","👓","🦺","🧣","⚡","❤️","🎀","🔥","🌈","👑"]};
window.WORKSHOP_PARTS=WORKSHOP_PARTS; // mismo motivo: js/creature3d.js (módulo) lo necesita en window
const WORKSHOP_CATS=["cabeza","cuerpo","extra"];
function workshopUnlocked(cat){const p=prof();if(!p.workshopUnlocked)p.workshopUnlocked={};return p.workshopUnlocked[cat]||2;}
function maybeWorkshopUnlock(){
 const p=prof();
 p.workshopWins=(p.workshopWins||0)+1;
 if(p.workshopWins%3!==0){save();return null;}
 if(!p.workshopUnlocked)p.workshopUnlocked={};
 const turn=Math.floor(p.workshopWins/3-1)%WORKSHOP_CATS.length;
 const cat=WORKSHOP_CATS[turn];
 const cur=p.workshopUnlocked[cat]||2;
 if(cur>=WORKSHOP_PARTS[cat].length){save();return null;} // esa categoría ya está completa
 p.workshopUnlocked[cat]=cur+1;save();
 return{cat:cat,piece:WORKSHOP_PARTS[cat][cur]};}
function workshopSel(){const p=prof();
 if(!p.workshopSel)p.workshopSel={cabeza:WORKSHOP_PARTS.cabeza[0],cuerpo:WORKSHOP_PARTS.cuerpo[0],extra:WORKSHOP_PARTS.extra[0],color:null};
 return p.workshopSel;}
function screenWorkshop(){setTheme("kid");
 const sel=workshopSel();
 const catBlock=function(cat,label){
  const n=workshopUnlocked(cat);
  const opts=WORKSHOP_PARTS[cat].map(function(e,i){
   const locked=i>=n;
   return '<button class="wkpiece'+(sel[cat]===e?" sel":"")+'" '+(locked?'disabled style="opacity:.35"':'onclick="wkPick(\''+cat+'\','+jsStr(e)+')"')+'>'+(locked?"🔒":e)+'</button>';
  }).join("");
  return '<p style="font-family:Fredoka;font-weight:700;margin:12px 2px 6px">'+label+' <span class="mut" style="font-size:.78rem;font-weight:500">('+n+'/'+WORKSHOP_PARTS[cat].length+' desbloqueadas)</span></p><div class="wkgrid">'+opts+'</div>';};
 const colorOpts='<button class="wkcolor'+(!sel.color?" sel":"")+'" style="background:#fff;font-size:1rem" onclick="wkPickColor(\'\')">🚫</button>'+COLOR_PALETTE.map(function(c){return '<button class="wkcolor'+(sel.color===c?" sel":"")+'" style="background:'+c+'" onclick="wkPickColor(\''+c+'\')"></button>';}).join("");
 const creations=prof().workshopCreations||[];
 /* miniaturas viejas (v1, formas sueltas) se regeneran una sola vez con el diseño nuevo */
 if(typeof snapshot3DCreature==="function"){let ch=false;creations.forEach(function(cr){if(cr.v!==2){try{cr.img=snapshot3DCreature(cr);cr.v=2;ch=true;}catch(e){}}});if(ch)save();}
 const gallery=creations.map(function(cr,i){
  const body=cr.img?'<img src="'+cr.img+'" style="width:100%;height:100%;object-fit:contain">':'<div style="font-size:2.2rem">'+cr.cabeza+'</div><div style="font-size:1.6rem">'+cr.cuerpo+' '+cr.extra+'</div>';
  return '<div class="wkcard" style="background:'+(cr.color||'#EAF6FF')+'"><button class="spk" style="position:absolute;top:4px;right:4px;transform:scale(.7)" onclick="wkDelete('+i+')">🗑️</button>'+body+'</div>';
 }).join("");
 render(topbar("screenCritters()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">🛠️ Taller de criaturas</h2>'
 +'<p class="center" style="margin-bottom:10px">Combina piezas y arma tu propia criatura — no tienen que combinar, ¡mientras más loca, más divertida! 😄</p>'
 +'<div class="card center"><div id="wkPreview3d" style="width:100%;height:220px;border-radius:16px;overflow:hidden"></div></div>'
 +catBlock("cabeza","🗣️ Cabeza")
 +catBlock("cuerpo","🧱 Cuerpo")
 +catBlock("extra","✨ Extra")
 +'<p style="font-family:Fredoka;font-weight:700;margin:12px 2px 6px">🎨 Tinte <span class="mut" style="font-size:.78rem;font-weight:500">(le da un toque de color a tu criatura)</span></p><div class="wkgrid">'+colorOpts+'</div>'
 +'<button class="kbtn green" style="margin-top:14px" onclick="wkSave()">💾 Guardar mi criatura</button>'
 +(gallery?'<p style="font-family:Fredoka;font-weight:700;margin:18px 2px 8px">🎒 Mis creaciones</p><div class="wkgallery">'+gallery+'</div>':'')
 +'<button class="kbtn white" style="margin-top:14px" onclick="screenCritters()">← Volver a mi colección</button>');
 if(typeof render3DCreaturePreview==="function")render3DCreaturePreview("wkPreview3d",sel);}
function wkPick(cat,val){workshopSel()[cat]=val;save();screenWorkshop();}
function wkPickColor(c){workshopSel().color=c||null;save();screenWorkshop();}
function wkSave(){const p=prof();if(!p.workshopCreations)p.workshopCreations=[];
 const creation=Object.assign({},workshopSel());
 try{if(typeof snapshot3DCreature==="function"){creation.img=snapshot3DCreature(creation);creation.v=2;}}catch(e){}
 p.workshopCreations.push(creation);save();
 sOK();confetti(12);toast("¡Guardada en tu galería! 🎉",true,1500);screenWorkshop();}
function wkDelete(i){const p=prof();p.workshopCreations.splice(i,1);save();screenWorkshop();}

/* ============ CAMINO DIARIO (mapa tipo Mario, mezcla materias, rescata criaturas) ============
   Pedido explícito: hoy el niño entra a cualquier mundo sin estructura por tema ni por día.
   Este es el camino PRINCIPAL desde la portada (dailyPathCardHTML() en screenKidMap), pero NO
   reemplaza el acceso libre a los mundos — sigue existiendo tal cual como práctica secundaria.
   El avance de "día" no está amarrado al calendario real (si el niño quiere hacer varios días
   seguidos porque está motivado, puede) — la racha diaria que ya existe sigue siendo la señal
   de "vino hoy". Reusa roadmapHTML() (js/languages.js) para el mapa visual y el MISMO motor de
   preguntas (CH/renderCH/ansCH/finishCH) que ya usa playTopics() — solo cambia quién arma la
   lista de temas antes de entrar (varios mundos a la vez, no uno solo). */
function dailyPathState(){const p=prof();if(!p.dailyPath)p.dailyPath={day:1};return p.dailyPath;}
function dailyPathCardHTML(){
 const st=dailyPathState();
 return '<div class="card" style="background:linear-gradient(160deg,#93C5FD,#3B82F6);color:#fff;cursor:pointer;margin-top:10px;padding:14px" onclick="screenDailyPath()">'
  +'<div style="display:flex;align-items:center;gap:12px">'
  +'<span style="font-size:2.4rem">🗺️</span>'
  +'<span style="flex:1"><b style="font-size:1.15rem">Tu camino — Día '+st.day+'</b><br><span style="font-size:.85rem;opacity:.9">Mezcla materias y rescata criaturas</span></span>'
  +'<span style="font-size:1.4rem;opacity:.85">›</span></div></div>';}
async function buildDailyQueue(){
 const pool=[];
 KID_WORLDS.forEach(function(w){if(!w.special&&wOK(w)&&wTopics(w).length)pool.push.apply(pool,wTopics(w));});
 const chosen=weakestTopics(pool,5);
 let items=[];
 for(const tk of chosen){
  const part=await buildChallenges(tk,2);
  part.forEach(function(it){it._topic=tk;});
  items=items.concat(part);
 }
 return shuffled(items).slice(0,10);}
function screenDailyPath(){setTheme("kid");
 const st=dailyPathState();
 const SHOWN=Math.max(10,st.day+2);
 const nodes=[];
 for(let d=1;d<=SHOWN;d++){
  const done=d<st.day,current=d===st.day,locked=d>st.day;
  let onclick;
  if(locked)onclick="toast('Completa el día anterior primero 🔒',false,1600)";
  else if(done)onclick="toast('✓ Ya completaste este día',true,1200)";
  else onclick=(typeof screenDailyGuide==="function"?"screenDailyGuide()":"startDailyPath()");
  nodes.push({ic:done?"✅":"🗺️",nm:"Día "+d,state:done?"done":locked?"locked":"open",current:current,onclick:onclick});
 }
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:4px">🗺️ Tu camino</h2>'
 +'<p class="center" style="margin-bottom:10px">Cada día mezcla varias materias — completa un día y rescata una criatura</p>'
 +roadmapHTML(nodes));}
/* ============ PERSONAJE GUÍA + ACERTIJO (antes de empezar el día) ============
   Pedido explícito: "personajes caricatura en 3D" + "tipo Pokémon, hablar con personajes,
   resolver acertijos". Un personaje 3D distinto (según el día, para que se sienta variado)
   saluda y plantea un acertijo corto — responder bien o mal SIEMPRE deja continuar, es solo
   sabor de aventura, no una traba. Render 3D vive en js/guide3d.js (módulo ES). */
const DAILY_RIDDLES=[
 {q:"Blanca por dentro, verde por fuera. Si quieres saber qué soy, espera.",ops:["La pera","La manzana","La banana"],a:0},
 {q:"Oro parece, plata no es. El que no lo adivine, bien tonto es.",ops:["El plátano","El sol","Una moneda"],a:0},
 {q:"Blanco por fuera, amarillo por dentro. Primero muy suave, después muy duro.",ops:["El huevo","La nube","El algodón"],a:0},
 {q:"Vuelo sin alas, silbo sin boca, y no me ves ni me tocas.",ops:["El viento","Un pájaro","Un fantasma"],a:0},
 {q:"Tengo hojas y no soy árbol, tengo lomo y no soy animal, te cuento historias sin hablar.",ops:["El libro","El periódico","La computadora"],a:0},
 {q:"Blanca soy, en la oscuridad doy luz sin ser el sol, y poco a poco me voy.",ops:["La vela","La linterna","El foco"],a:0},
 {q:"Tengo manos y no saludo, tengo números y no cuento cuentos, y me miras para saber la hora.",ops:["El reloj","El calendario","El celular"],a:0},
 {q:"Voy contigo a todas partes, de noche desaparezco, de día te acompaño sin decir ni una palabra.",ops:["La sombra","El perro","El reflejo"],a:0},
 {q:"Tengo siete colores y aparezco después de la lluvia, sin ser pintura ni bandera.",ops:["El arcoíris","Un pincel","Una bandera"],a:0},
 {q:"De noche brillo sin ser el sol, cambio de forma cada mes, y en el cielo tengo mi lugar.",ops:["La luna","Una estrella","Un cometa"],a:0},
 {q:"Vuelo de flor en flor, hago miel dulce y dorada, y si me molestas, pico con mi aguijón.",ops:["La abeja","La mariposa","La hormiga"],a:0},
 {q:"Cuando llueve me abro, cuando sale el sol me cierro, y te protejo del agua.",ops:["El paraguas","El impermeable","La sombrilla de playa"],a:0}
];
const GUIDE_NAMES=["Robo","Búho Sabio","Mago Lumo","Astro"];
let DG={};
function screenDailyGuide(){setTheme("kid");
 const st=dailyPathState();
 const gi=(st.day-1)%GUIDE_NAMES.length;
 const rd=pick(DAILY_RIDDLES);
 const ops=shuffled(rd.ops.map(function(o,i){return{t:o,ok:i===rd.a};}));
 DG={answered:false};
 render(topbar("screenDailyPath()")
  +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:4px">👋 '+GUIDE_NAMES[gi]+'</h2>'
  +'<div class="card center"><div id="guide3dCanvas" style="width:100%;height:200px;border-radius:16px;overflow:hidden"></div></div>'
  +'<div class="card"><p style="font-family:Fredoka;font-weight:700;text-align:center;margin-bottom:8px">🧩 Antes de empezar, resuelve mi acertijo:</p>'
  +'<p class="center" style="line-height:1.5;margin-bottom:12px">'+rd.q+'</p>'
  +ops.map(function(o,i){return '<button class="kbtn white" style="margin-bottom:8px" onclick="dgAnswer('+i+')">'+o.t+'</button>';}).join("")
  +'</div>'
  +'<p class="center" id="dgFeedback" style="min-height:1.4em;font-family:Fredoka;font-weight:700"></p>'
  +'<button class="kbtn green" id="dgGo" style="display:none" onclick="startDailyPath()">▶️ ¡Vamos a explorar!</button>');
 DG.ops=ops;
 if(typeof render3DGuide==="function")render3DGuide("guide3dCanvas",gi);
 setTimeout(function(){speakES(rd.q);},400);}
function dgAnswer(i){
 if(DG.answered)return;DG.answered=true;
 const ok=DG.ops[i].ok;
 if(ok){sOK();confetti(10);}else sNO();
 const fb=document.getElementById("dgFeedback");
 if(fb)fb.textContent=ok?"¡Correcto! 🎉":"Buen intento — ¡la próxima lo lograrás! 💪";
 const go=document.getElementById("dgGo");if(go)go.style.display="block";
}
async function startDailyPath(){setTheme("kid");
 render(topbar("screenDailyPath()")+'<div class="card center" style="padding:40px"><div style="font-size:3rem" class="spin">⏳</div><h2 style="margin-top:10px">Preparando tu día…</h2></div>');
 const items=await buildDailyQueue();
 if(!items.length){toast("No se pudo cargar. Intenta de nuevo.",false,2000);return screenDailyPath();}
 CH={label:"🗺️ Tu camino",items,i:0,ok:0,wrongTopics:{},fromDailyPath:true};
 renderCH();}

/* ============ MOTOR DE RETO ADAPTATIVO UNIVERSAL ============ */
/* Toma uno o varios temas, pide retos (IA o fallback) y los juega con audio si es inglés. */
let CH={};
async function playTopics(label,topicKeys,opts){
 opts=opts||{};
 setTheme("kid");
 render(topbar("screenKidMap()")
  +'<div class="card center" style="padding:40px"><div style="font-size:3rem" class="spin">⏳</div>'
  +'<h2 style="margin-top:10px">Preparando tus retos…</h2>'
  +'<p class="mut">'+(aiOn()?"Creando preguntas nuevas con IA ✨":"Cargando retos")+'</p></div>');
 // elige los temas más débiles si son varios
 const chosen = topicKeys.length>1 ? weakestTopics(topicKeys, Math.min(opts.topicsPerSession||2,topicKeys.length)) : topicKeys;
 let items=[];
 for(const tk of chosen){
  const part=await buildChallenges(tk, opts.perTopic||4);
  part.forEach(it=>it._topic=tk);
  items=items.concat(part);
 }
 items=shuffled(items).slice(0,opts.total||8);
 if(!items.length){toast("No se pudo cargar. Intenta de nuevo.",false,2000);return screenKidMap();}
 CH={label,items,i:0,ok:0,wrongTopics:{},onFinish:opts.onFinish||null};
 renderCH();}
function renderCH(){
 const it=CH.items[CH.i];
 if(!it)return finishCH();
 const order=it.ops.map((o,k)=>({o,k}));
 const shown=shuffled(order);CH.order=shown;CH.correctK=it.a;
 const isEN=it.word||KID_TOPICS[it._topic]&&KID_TOPICS[it._topic].en;
 const topic=KID_TOPICS[it._topic];
 const head=topic?topic.emoji+" "+topic.name:CH.label;
 const isMath=(typeof isMathTopic==="function"&&isMathTopic(it._topic))||["sumas2","restas2","restapres","sumas3","multi","mayorMenor","decenas","numpalabra","palabra_num","problemas2","poligonos","diagramas"].indexOf(it._topic)>=0;
 /* la pregunta se dibuja en el ESCENARIO (canvas) si no trae HTML (diagramas, banderas…) */
 CH.stage=typeof Stage!=="undefined"&&Stage.ok(it.q,it.pic,shown.map(s=>s.o));
 if(CH.stage){
  render(topbar("screenKidMap()")+'<div id="stageBox"></div>'
   +'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'
   +(isEN&&it.word?'<button class="kbtn white" style="flex:1;margin:0;min-height:50px;font-size:1rem" onclick="snPreg(CH.items[CH.i])">🔊 Escuchar</button>':'<button class="kbtn white" style="flex:1;margin:0;min-height:50px;font-size:1rem" onclick="speakFast(CH.items[CH.i].q)">🔊 Leer</button>')
   +(isMath&&typeof openBoard==="function"?'<button class="kbtn white" style="flex:1;margin:0;min-height:50px;font-size:1rem" onclick="openBoard()">✏️ Pizarra</button>':'')
   +(function(){const vi=(S.videos||[]).findIndex(v=>v.topic===it._topic);return vi>=0?'<button class="kbtn white" style="flex:1;margin:0;min-height:50px;font-size:1rem" onclick="watchVideo('+vi+')">📺 Clase</button>':'';})()
   +'</div>');
  Stage.open("stageBox",{theme:"kid"});
  Stage.ask({title:head,i:CH.i,n:CH.items.length,q:String(it.q),pic:it.pic||null,ops:shown.map(s=>String(s.o)),onPick:ansCH});
  const cur=it;setTimeout(()=>{if(CH.items[CH.i]!==cur)return;if(isEN)snPreg(it);else speakFast(it.q);},380);
  return;}
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(CH.items.length,CH.i)+'</div>'
 +'<p class="center" style="font-family:Fredoka;font-weight:600;margin-bottom:8px">'+head+' · '+(CH.i+1)+'/'+CH.items.length+'</p>'
 +(it.pic?'<div class="bigpic">'+it.pic+'</div>':'')
 +'<div class="bigq center">'+esc(it.q)+'</div>'
 +(isEN&&it.word?'<button class="speaker" onclick="snPreg(CH.items[CH.i])"><span class="ic">🔊</span> Escuchar</button>'
   :'<button class="speaker small" onclick="speakES(\''+esc(it.q).replace(/'/g,"\\'")+'\')">🔊 Leer pregunta</button>')
 +'<div class="choices2">'+shown.map((s,vi)=>'<button class="kbtn white" style="font-size:clamp(1.15rem,5vw,1.45rem)" onclick="ansCH('+vi+')">'+esc(s.o)+'</button>').join("")+'</div>'
 +(isMath&&typeof boardBtn==="function"?boardBtn():'')
 +(function(){const vi=(S.videos||[]).findIndex(v=>v.topic===it._topic);return vi>=0?'<button class="kbtn white" style="margin-top:6px;min-height:52px;font-size:1rem" onclick="watchVideo('+vi+')">📺 Ver la clase de este tema</button>':'';})());
 if(isEN)setTimeout(()=>{if(CH.items[CH.i]===it)snPreg(it);},350);}
function ansCH(vi){
 const it=CH.items[CH.i];
 const ok=CH.order[vi].k===CH.correctK;
 const enW=it.word||((KID_TOPICS[it._topic]||{}).en&&snSe(it.ops[it.a])?it.ops[it.a]:""),suena=enW&&snSe(enW)?"\n"+enW+" se oye «"+snSe(enW)+"»":"";
 const subj=(KID_TOPICS[it._topic]&&KID_TOPICS[it._topic].en)?"Inglés":(KID_TOPICS[it._topic]?KID_TOPICS[it._topic].name:CH.label);
 recordAnswer(subj,ok,it.word?12:15);
 if(it._topic)recordTopic(it._topic,ok);
 if(it._topic==="en_numbers"&&typeof enNumBump==="function"){
  const leveled=enNumBump(ok);
  if(leveled)setTimeout(function(){toast("🎉 ¡Subiste de nivel en números en inglés! 🔢",true,2400);},1300);
 }
 if(CH.stage&&typeof Stage!=="undefined"&&Stage.active()){
  const cvi=CH.order.findIndex(o=>o.k===CH.correctK),next=function(){CH.i++;renderCH();};
  if(ok){sOK();if(enW)speakEN(enW);CH.ok++;
   Stage.result({ok:true,correct:vi,chosen:vi,msg:pick(["¡Correcto! 🎉","¡Muy bien! ⭐","¡Eso es! 💪","¡Genial! 🌟"])+suena,autoMs:suena?2300:1150,onDone:next});}
  else{sNO();if(enW)speakEN(enW);CH.wrongTopics[it._topic]=(CH.wrongTopics[it._topic]||0)+1;
   const canAI=typeof aiOn==="function"&&aiOn()&&typeof aiWhyText==="function";
   Stage.result({ok:false,correct:cvi,chosen:vi,msg:"Era: "+it.ops[it.a]+suena+(it.tip?"\n💡 "+it.tip:""),autoMs:canAI?5200:3000,onDone:next,
    why:canAI?function(){aiWhyText(subj,it.q,it.ops[it.a],CH.order[vi].o,true).then(function(t){Stage.say("💡 "+t);speakFast(t);}).catch(function(){Stage.say("Ahora no pude explicarlo 😅 La correcta es: "+it.ops[it.a]);});}:null});}
  return;}
 if(ok){sOK();confetti(8);if(enW)speakEN(enW);toast("¡Correcto! 🎉"+suena,true,suena?1700:1000);CH.ok++;}
 else{sNO();CH.wrongTopics[it._topic]=(CH.wrongTopics[it._topic]||0)+1;
  toast("Era: "+it.ops[it.a]+(it.tip?"  💡 "+it.tip:""),false,it.tip?3000:1800);}
 CH.i++;setTimeout(renderCH,ok?1000:1800);}
async function finishCH(){
 if(CH.onFinish){const f=CH.onFinish;CH.onFinish=null;return f(CH.ok,CH.items.length);}
 // refuerzo adaptativo: si falló mucho un tema, añade 2 retos extra de ese tema al final
 const worst=Object.entries(CH.wrongTopics).sort((a,b)=>b[1]-a[1])[0];
 if(worst&&worst[1]>=2&&!CH.reinforced){
  CH.reinforced=true;
  toast("💪 ¡Vamos a practicar "+(KID_TOPICS[worst[0]]?KID_TOPICS[worst[0]].name:"esto")+" un poco más!",false,2200);
  const extra=await buildChallenges(worst[0],2);extra.forEach(it=>it._topic=worst[0]);
  CH.items=CH.items.concat(extra);
  return setTimeout(renderCH,2200);
 }
 if(CH.fromDailyPath){
  const st=dailyPathState();st.day=(st.day||1)+1;save();
  return nodeWin(starsFor(CH.ok,CH.items.length),CH.label,{forceCritter:true,rescue:true});
 }
 nodeWin(starsFor(CH.ok,CH.items.length),CH.label);}

/* ============ ORDENA LA FRASE ============ */
const SENTENCES_ES=[["El","gato","duerme","en","la","cama"],["Yo","tomo","leche","caliente"],["La","niña","juega","con","la","pelota"],["Mi","perro","corre","muy","rápido"],["El","sol","brilla","en","el","cielo"],["Ana","come","una","manzana","roja"]];
let OS={};
function gameOrder(){setTheme("kid");OS={qs:shuffled(SENTENCES_ES).slice(0,4),i:0,ok:0};nextOS();}
function nextOS(){
 if(OS.i>=OS.qs.length)return nodeWin(starsFor(OS.ok,OS.qs.length),"Ordenar");
 const correct=OS.qs[OS.i];OS.correct=correct;OS.built=[];OS.used=[]; // reinicia las palabras usadas (bug: la 2ª frase quedaba desactivada)
 OS.pool=shuffled(correct.map((w,idx)=>({w,idx})));
 renderOS();}
function renderOS(){
 const sentence=OS.built.map(b=>b.w).join(" ");
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(OS.qs.length,OS.i)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:6px">🧩 Ordena la frase</h2>'
 +'<button class="speaker small" onclick="speakES(\''+OS.correct.join(" ")+'\')">🔊 Escuchar cómo suena</button>'
 +'<div class="card" style="min-height:70px;font-size:clamp(1.3rem,6vw,1.7rem);font-family:Fredoka;font-weight:600;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px">'+(sentence||'<span class="mut">Toca las palabras en orden…</span>')+'</div>'
 +'<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px">'
 + OS.pool.map((p,k)=>'<button class="kbtn yellow" style="display:inline-block;width:auto;margin:0;padding:12px 18px;font-size:clamp(1.1rem,5vw,1.4rem)'+(OS.used&&OS.used.includes(k)?';opacity:.3;pointer-events:none':'')+'" onclick="tapWord('+k+')">'+esc(p.w)+'</button>').join("")
 +'</div><div style="height:14px"></div>'
 +(OS.built.length?'<button class="kbtn white" onclick="OS.built=[];OS.used=[];renderOS()">🧽 Borrar</button>':''));}
function tapWord(k){
 if(!OS.used)OS.used=[];if(OS.used.includes(k))return;
 OS.used.push(k);OS.built.push(OS.pool[k]);beep([480+OS.built.length*40],.07);
 if(OS.built.length===OS.correct.length){
  const ok=OS.built.every((b,idx)=>b.w===OS.correct[idx]);
  recordAnswer("Ordenar",ok,25);
  if(ok){sOK();confetti(12);speakES(OS.correct.join(" "));toast("¡Frase perfecta! 🌟",true,1500);OS.ok++;OS.i++;setTimeout(nextOS,1600);}
  else{sNO();toast("Casi… escucha cómo va y prueba de nuevo",false,2000);OS.built=[];OS.used=[];setTimeout(renderOS,1200);}
 }else renderOS();}

/* ============ TRANSCRIPCIÓN POR VOZ (di la palabra) ============ */
let VR={};
/* el reconocimiento a veces devuelve "2" en vez de "two": normalizamos */
const NUM_WORDS={"1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten"};
function normSpeech(s){return String(s).toLowerCase().trim().replace(/[^a-z0-9 ]/g,"").split(/\s+/).map(w=>NUM_WORDS[w]||w).join(" ");}
function lev(a,b){
 if(a===b)return 0;
 const m=a.length,n=b.length;if(!m)return n;if(!n)return m;
 let prev=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const cur=[i];
  for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
  prev=cur;}
 return prev[n];}
/* homófonos: el reconocedor a veces escribe la otra palabra que suena igual */
const HOMOPHONES={blue:["blew"],red:["read"],one:["won"],two:["to","too"],four:["for","fore"],eight:["ate"],bear:["bare"],horse:["hoarse"],sun:["son"],eye:["i"],hair:["hare"],sea:["see"],flower:["flour"]};
/* antes regalaba 1 o 2 letras y «nami» contaba como «name»: la comparación estricta vive en sonido.js */
function speechMatches(target,alts){return snOk(target,alts,prof()&&prof().name).ok;}
function gameSay(){setTheme("kid");
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){return render(topbar("screenKidMap()")
  +'<div class="card center"><div style="font-size:3rem">🎤</div><h2 style="margin:8px 0">Este juego usa el micrófono</h2>'
  +'<p style="font-size:1.05rem;line-height:1.5">Funciona en <b>Google Chrome (Android)</b>. Abre la app ahí y permite el micrófono.</p>'
  +'<button class="kbtn green" style="margin-top:14px" onclick="screenKidMap()">Volver</button></div>');}
 const pool=[...EN_VOCAB.animals,...EN_VOCAB.colors,...EN_VOCAB.numbers];
 VR={pool,round:0,ok:0,total:5,listening:false};nextVR();}
function nextVR(){
 VR.listening=false;
 if(VR.round>=VR.total)return nodeWin(starsFor(VR.ok,VR.total),"Pronunciación");
 const w=pick(VR.pool);VR.cur=w;VR.tries=0;
 render(topbar("screenKidMap()")
 +'<div class="progressdots">'+dots(VR.total,VR.round)+'</div>'
 +'<h2 style="font-size:clamp(1.15rem,5vw,1.4rem);text-align:center;margin-bottom:6px">🎤 Di la palabra en inglés</h2>'
 +'<div class="card encard"><div class="pic">'+w[2]+'</div><div class="en">'+w[0]+'</div><div class="es">'+w[1]+'</div></div>'
 +'<button class="speaker" onclick="speakEN(\''+w[0]+'\')"><span class="ic">🔊</span> Escuchar primero</button>'
 +'<button class="kbtn green" id="micbtn" onclick="startListen()">🎤 ¡Tocar y hablar!</button>'
 +'<div id="vrfb"></div>'
 +'<button class="kbtn white" onclick="VR.round++;nextVR()" style="margin-top:6px">Saltar esta palabra →</button>');}
function vrFeedback(ok,heard){
 const box=document.getElementById("vrfb");if(!box)return;
 box.innerHTML=ok
  ?'<div style="background:var(--kid-green);color:#fff;border:4px solid var(--kid-ink);border-radius:16px;padding:14px;text-align:center;font-family:Fredoka;margin-top:12px">¡Muy bien dicho! 🎉</div>'
  :'<div style="background:var(--kid-red);color:#fff;border:4px solid var(--kid-ink);border-radius:16px;padding:14px;text-align:center;font-family:Fredoka;margin-top:12px">Escuché "'+esc(heard||"…")+'". '+esc(snTruco(VR.cur[0])||"Oye la palabra 🔊 e intenta otra vez")+'</div>';}
function startListen(){
 if(VR.listening)return; // evita dobles arranques que rompían el juego
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const rec=new SR();rec.lang="en-US";rec.maxAlternatives=5;rec.interimResults=false;rec.continuous=false;
 VR.listening=true;
 window.speechSynthesis&&window.speechSynthesis.cancel(); // que la voz no se oiga a sí misma
 const btn=document.getElementById("micbtn");
 if(btn)btn.textContent="🔴 Escuchando… ¡habla!";
 const fb=document.getElementById("vrfb");if(fb)fb.innerHTML="";
 let gotResult=false;
 rec.onresult=(e)=>{
  gotResult=true;VR.listening=false;
  const alts=[];for(let i=0;i<e.results[0].length;i++)alts.push(e.results[0][i].transcript);
  const ok=speechMatches(VR.cur[0],alts);
  recordAnswer("Pronunciación",ok,20);
  if(ok){sOK();confetti(12);VR.ok++;vrFeedback(true);VR.round++;setTimeout(nextVR,1800);}
  else{sNO();VR.tries++;vrFeedback(false,alts[0]);
   speakEN(VR.cur[0]);
   if(VR.tries>=3){toast("Vamos con otra palabra 💪",false,1500);VR.round++;setTimeout(nextVR,1600);}}};
 rec.onerror=(e)=>{
  VR.listening=false;
  const b=document.getElementById("micbtn");if(b)b.textContent="🎤 ¡Tocar y hablar!";
  const msg=e.error==="not-allowed"?"Permite el micrófono en el navegador 🙏":e.error==="no-speech"?"No te oí — acércate y habla fuerte 🎤":"No escuché bien, intenta de nuevo";
  toast(msg,false,1800);};
 rec.onend=()=>{
  VR.listening=false;
  const b=document.getElementById("micbtn");if(b)b.textContent="🎤 ¡Tocar y hablar!";
  if(!gotResult){const box=document.getElementById("vrfb");
   if(box&&!box.innerHTML)box.innerHTML='<p class="center" style="margin-top:10px">No te escuché 😅 — toca el botón y habla cerquita</p>';}};
 try{rec.start();}catch(e){VR.listening=false;}}

/* ============ JUEGO: ROBOT ============ */
let RB={};
function gameRobot(startLvl){setTheme("kid");RB={lvl:startLvl,cmds:[],wins:0};renderRobot();}
function renderRobot(){
 const L=ROBOT_LEVELS[RB.lvl%ROBOT_LEVELS.length];
 let cells="";
 for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){
  let c="";
  if(x===L.start[0]&&y===L.start[1])c="🤖";
  else if(x===L.goal[0]&&y===L.goal[1])c="⭐";
  else if(L.walls.some(w=>w[0]===x&&w[1]===y))c="🪨";
  cells+='<div class="cell" id="c'+x+'_'+y+'">'+c+'</div>';}
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:1.4rem">🤖 Programa al robot</h2>'
 +'<p style="margin:4px 0 8px;font-size:1.05rem">Llévalo a la ⭐ — Pista: '+L.hint+'</p>'
 +'<div class="robotgrid" style="grid-template-columns:repeat('+L.w+',1fr)">'+cells+'</div>'
 +'<div class="cmdrow" id="cmdrow"></div>'
 +'<div class="cmdbtns"><button onclick="addCmd(0)">⬆️</button><button onclick="addCmd(1)">⬇️</button><button onclick="addCmd(2)">⬅️</button><button onclick="addCmd(3)">➡️</button></div>'
 +'<button class="kbtn green" onclick="runRobot()">▶️ ¡EJECUTAR!</button>'
 +'<button class="kbtn white" onclick="RB.cmds=[];drawCmds()">🧽 Borrar programa</button>');
 drawCmds();}
const ARROWS=["⬆️","⬇️","⬅️","➡️"];
function addCmd(i){if(RB.cmds.length<12){RB.cmds.push(i);beep([500+i*60],.08);drawCmds();}}
function drawCmds(){document.getElementById("cmdrow").innerHTML=RB.cmds.map(c=>'<span class="cmd">'+ARROWS[c]+'</span>').join("")||'<span style="opacity:.5;font-size:1rem;padding:8px">Toca las flechas para armar tu programa…</span>';}
function runRobot(){
 const L=ROBOT_LEVELS[RB.lvl%ROBOT_LEVELS.length];
 let[x,y]=L.start.slice();let i=0;
 const step=()=>{
  if(i>=RB.cmds.length)return finish();
  const c=RB.cmds[i++];
  const nx=x+(c===3?1:c===2?-1:0),ny=y+(c===1?1:c===0?-1:0);
  if(nx<0||ny<0||nx>=L.w||ny>=L.h||L.walls.some(w=>w[0]===nx&&w[1]===ny)){
   sNO();toast("💥 ¡Chocó! Revisa los pasos",false,1500);recordAnswer("Robot",false,25);
   setTimeout(renderRobot,1400);return;}
  document.getElementById("c"+x+"_"+y).textContent=(x===L.goal[0]&&y===L.goal[1])?"⭐":"";
  x=nx;y=ny;document.getElementById("c"+x+"_"+y).textContent="🤖";beep([400],.06);
  setTimeout(step,360);};
 const finish=()=>{
  const win=(x===L.goal[0]&&y===L.goal[1]);recordAnswer("Robot",win,25);
  if(win){RB.wins++;sWIN();confetti(16);
   if(RB.wins>=2)return nodeWin(3,"Robot");
   toast("¡Llegó! 🎉 Uno más…",true,1300);
   setTimeout(()=>{RB.lvl++;RB.cmds=[];renderRobot();},1400);}
  else{sNO();toast("No llegó a la ⭐ — ¡ajusta el programa!",false,1500);}};
 step();}

/* ============ JUEGO: CUENTO LARGO ILUSTRADO ============ */
let ST={};
function gameStory(idx){setTheme("kid");
 const c=CUENTOS[idx%CUENTOS.length];
 ST={c,page:0,phase:"read",qi:0,ok:0};renderStory();}
function renderStory(){
 const c=ST.c;
 if(ST.phase==="read"){
  const p=c.pages[ST.page];
  const last=ST.page===c.pages.length-1;
  render(topbar("screenKidMap()")
  +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);margin-bottom:8px">📖 '+esc(c.title)+'</h2>'
  +'<div class="progressdots">'+c.pages.map((x,i)=>'<i class="'+(i<=ST.page?"on":"")+'"></i>').join("")+'</div>'
  +(p.img?'<img src="'+p.img+'" alt="Ilustración" style="display:block;width:100%;border-radius:18px;border:4px solid var(--kid-ink);box-shadow:0 6px 0 rgba(30,42,74,.8);margin-bottom:12px">'
    :'<div class="scene">'+p.scene+(S.geminiKey&&!p.imgFail?'<div style="font-size:.8rem;font-family:Nunito;font-weight:700;opacity:.65">🎨 pintando la escena con IA…</div>':'')+'</div>')
  +'<div class="card storytext">'+boldHTML(p.text)+'</div>'
  +'<button class="speaker" onclick="speakES(\''+esc(stripTags(p.text)).replace(/'/g,"\\'")+'\')"><span class="ic">🔊</span> Escuchar esta parte</button>'
  +(last?'<button class="kbtn green" onclick="ST.phase=\'quiz\';renderStory()">Responder preguntas →</button>'
        :'<button class="kbtn blue" onclick="ST.page++;renderStory()">Siguiente página →</button>')
  +(ST.page>0?'<button class="kbtn white" onclick="ST.page--;renderStory()">← Volver atrás</button>':''));
  // ilustración automática con IA (si hay clave): no hay que tocar nada
  if(S.geminiKey&&!p.img&&!p.imgFail)illustratePage();
  return;}
 // fase quiz
 const q=c.qs[ST.qi];
 if(!q)return nodeWin(starsFor(ST.ok,c.qs.length),"Comprensión");
 const order=shuffled(q.ops.map((o,i)=>({o,i})));ST.order=order;
 render(topbar("screenKidMap()")
 +'<h2 style="font-size:clamp(1.1rem,5vw,1.4rem);margin-bottom:8px">🧠 '+esc(c.title)+' — pregunta '+(ST.qi+1)+'/'+c.qs.length+'</h2>'
 +'<div class="scene" style="font-size:clamp(2.4rem,11vw,3.6rem);min-height:80px">'+c.pages.map(p=>p.scene).join("")+'</div>'
 +'<div class="bigq">'+esc(q.q)+'</div>'
 +'<button class="speaker small" onclick="speakES(\''+esc(q.q).replace(/'/g,"\\'")+'\')">🔊 Leer pregunta</button>'
 +order.map((it,k)=>'<button class="kbtn white" onclick="ansStory('+k+')" style="font-size:clamp(1.1rem,5vw,1.4rem)">'+esc(it.o)+'</button>').join(""));}
function stripTags(s){return s.replace(/<\/?b>/g,"");}
function ansStory(k){
 const c=ST.c,q=c.qs[ST.qi],ok=ST.order[k].i===q.a;
 recordAnswer("Comprensión",ok,30);
 if(ok){sOK();confetti(10);toast("¡Muy bien pensado! 🌟",true,1200);ST.ok++;}
 else{sNO();toast("La respuesta era: "+q.ops[q.a],false,2200);}
 ST.qi++;setTimeout(renderStory,ok?1300:2300);}
