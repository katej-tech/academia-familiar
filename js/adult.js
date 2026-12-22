"use strict";
/* ============ HUB DEL PERFIL ADULTO ============ */
/* recordatorio DENTRO de la app (no push real — eso necesitaría servidor con Firebase Cloud
   Functions programadas, que no existe hoy). Se apoya en touchDay(), igual que el resto de
   la app marca "ya practiqué hoy" por materia. */
function adultReminderHTML(){
 const d=touchDay();
 if(d.langDone||d.pyDone)return "";
 return '<div class="card" style="border:2px solid var(--adult-accent)"><b>📚 Aún no has hecho tu lección de hoy</b>'
  +'<p class="mut" style="margin-top:6px">Unos minutos al día hacen la diferencia — ¡sigue tu racha! 🔥</p>'
  +'<button class="abtn green" style="margin-top:8px" onclick="'+(prof().agDe&&prof().agDe.day?'screenDeutsch()':'screenLangHub()')+'">Continuar aprendiendo</button></div>';}
function screenAdultHome(){setTheme("adulto");if(typeof agSetLang==="function")agSetLang("en");
 const p=prof();
 render(topbar("screenStart()")
  +'<div class="card" style="text-align:center">'
  +'<div style="font-size:2.6rem">'+(p.emoji||"🧑")+'</div>'
  +'<h1 class="title" style="margin-top:4px">Hola, '+esc(p.name)+'</h1>'
  +'<p class="mut" style="margin-top:4px">⭐ Nivel '+level(p.xp)+' &nbsp;·&nbsp; 🪙 '+p.coins+' &nbsp;·&nbsp; 🔥 '+p.streak+'</p>'
  +'</div>'
  +(typeof afMember!=="undefined"&&afMember?'':'<div class="card" id="preBox" hidden></div>')
  +adultReminderHTML()
  +(typeof screenDeutsch==="function"?'<div class="agduo">'+[["de","🇩🇪","Mi alemán","agDe","zuri"],["en","🇬🇧","Mi inglés","ag","zuri"],["pt","🇧🇷","Mi portugués","agPt","nimbo"],["it","🇮🇹","Mi italiano","agIt","globo"]].map(function(x){return '<button onclick="screenIdioma(\''+x[0]+'\')">'+agPic((p[x[3]]&&p[x[3]].ch)||x[4],80,.9)+'<b>'+x[1]+' '+x[2]+'</b><small>conversar, oír, leer y hablar</small></button>';}).join("")+'</div>':'')
  +'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenEstudio()"><span style="font-size:2rem">🧭</span><span style="flex:1"><b>Mi estudio</b><br><span class="mut" style="font-size:.82rem">Lecturas, Saber 11, técnicas de razonamiento y matemáticas</span></span></button>'
  +(typeof screenGrado==="function"?'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenShorts()"><span style="font-size:2rem">🎬</span><span style="flex:1"><b>Videos cortos</b><br><span class="mut" style="font-size:.82rem">Mitología griega y temas de bachillerato, un minuto cada uno</span></span></button><button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenGrado()"><span style="font-size:2rem">🎓</span><span style="flex:1"><b>Repaso de bachillerato</b><br><span class="mut" style="font-size:.82rem">El programa de 10.º con quizzes y exámenes</span></span></button>':'')
  +'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenLangHub()"><span style="font-size:2rem">🌍</span><span style="flex:1"><b>Idiomas</b><br><span class="mut" style="font-size:.82rem">Inglés · Alemán · Portugués · Italiano — CEFR A1→C2</span></span></button>'
  +'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenPyHub()"><span style="font-size:2rem">🐍</span><span style="flex:1"><b>Python</b><br><span class="mut" style="font-size:.82rem">Programación paso a paso con ejercicios reales</span></span></button>'
  +'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenLangComicGallery()"><span style="font-size:2rem">🎨</span><span style="flex:1"><b>Mis historietas</b><br><span class="mut" style="font-size:.82rem">Ilustraciones generadas de tus lecciones</span></span></button>'
  +'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenWordVault()"><span style="font-size:2rem">🗃️</span><span style="flex:1"><b>Baúl de palabras</b><br><span class="mut" style="font-size:.82rem">Palabras que marcaste para repasar</span></span></button>'
  +((typeof courses==="function"&&courses().length)?'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenCourses()"><span style="font-size:2rem">🎓</span><span style="flex:1"><b>Mis cursos</b><br><span class="mut" style="font-size:.82rem">Enlaces asignados desde el panel de padres</span></span></button>':'')
  +(typeof screenSalas==="function"?'<button class="abtn" style="text-align:left;display:flex;align-items:center;gap:14px" onclick="screenSalas()"><span style="font-size:2rem">🌐</span><span style="flex:1"><b>Salas en línea</b><br><span class="mut" style="font-size:.82rem">Conquista del saber: juega con tu familia</span></span></button>':'')
  +'<button class="abtn ghost" onclick="screenParentLogin()">👨‍👩‍👧 Panel de padres</button>'
  +'<button class="abtn ghost" onclick="screenStart()">↩️ Cambiar de perfil</button>');if(typeof agPortraits==="function")agPortraits();if(typeof preWatch==="function"&&document.getElementById("preBox"))preWatch();}
