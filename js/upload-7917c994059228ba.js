"use strict";
/* ============ EXPEDICIÓN: ATRAPA Y APRENDE (primaria) ============
   Pedido (28-dic-2026): «un juego que vaya resolviendo ejercicios temáticos y que pueda capturar animales o planetas,
   estrellas, galaxias… resolviendo temática de aprendizaje». Juego y personajes ORIGINALES: animales, planetas y
   estrellas reales, dibujados con emoji y SVG propios.
   · 4 zonas, cada una con una materia del cole: Selva = Naturales, Mar = Lenguaje, Sistema Solar = Matemáticas,
     Estrellas y galaxias = Sociales. Las preguntas salen de los temas del examen del cole (EXAM_BANK, exam.js/exam2.js),
     al nivel que lleva el niño en cada tema (exLevel) y dando más turnos a los temas que más le cuestan.
   · Las cuentas del cole (sumas llevando, restas prestando, problemas, números de 4 cifras) se contestan escribiendo
     el número con un teclado, como en el Examen; lo demás es de escoger.
   · Para atrapar hay que acertar: común 2, raro 3, épico 4, legendario 5. Con 3 errores se escapa (y se puede reintentar).
     Cada error muestra la respuesta correcta. Cada acierto cuenta en los aciertos del día (recordAnswer).
   · Es APRENDIZAJE: no gasta minutos de recreo. Cada captura trae un dato real que se lee en voz alta.
   Datos: p.expd = {c:{id:veces}, n:capturas, ok:aciertos, f:fallos}. No toca ningún dato anterior. */
const EXP={z:null,it:null,need:0,ok:0,bad:0,q:null,lock:false,tok:0,t0:0};
const EXP_RAR={c:["Común","#64748B",2,5],r:["Raro","#2563EB",3,10],e:["Épico","#9333EA",4,20],l:["Legendario","#D97706",5,40]};
/* zonas: [id, icono, nombre, materia del examen, fondo, frase] */
const EXP_Z=[
 {id:"selva",ic:"🌳",nm:"Selva y montaña",sub:"nat",bg:"linear-gradient(160deg,#4ADE80,#15803D)",dk:"#14532D",t:"animales"},
 {id:"mar",ic:"🌊",nm:"Mar profundo",sub:"leng",bg:"linear-gradient(160deg,#38BDF8,#1E3A8A)",dk:"#172554",t:"animales del mar"},
 {id:"solar",ic:"🪐",nm:"Sistema Solar",sub:"mate",bg:"linear-gradient(160deg,#818CF8,#312E81)",dk:"#1E1B4B",t:"planetas"},
 {id:"cielo",ic:"✨",nm:"Estrellas y galaxias",sub:"soc",bg:"linear-gradient(160deg,#C084FC,#0F172A)",dk:"#0F172A",t:"estrellas y galaxias"}];
/* lo que se puede atrapar: [id, zona, rareza, nombre, artículo, arte, dato] — arte: emoji o {k:tipo,…} para SVG */
const EXP_IT=[
 ["mariposa","selva","c","Mariposa","la","🦋","Antes de ser mariposa fue una oruga que se encerró en un capullo."],
 ["hormiga","selva","c","Hormiga","la","🐜","Las hormigas pueden cargar cosas más pesadas que su propio cuerpo."],
 ["guacamaya","selva","c","Guacamaya","la","🦜","Las guacamayas comen frutas y semillas, y pueden vivir muchos años."],
 ["rana","selva","c","Rana dorada","la","🐸","La rana dorada vive en las selvas del Pacífico colombiano. Es pequeñita, pero su piel es venenosa."],
 ["mono","selva","r","Mono aullador","el","🐒","El grito del mono aullador se oye a kilómetros de distancia en la selva."],
 ["perezoso","selva","r","Perezoso","el","🦥","El perezoso se mueve tan despacio que en su pelo crecen algas verdes."],
 ["oso","selva","e","Oso de anteojos","el","🐻","Es el único oso de Suramérica. Vive en las montañas de los Andes."],
 ["jaguar","selva","e","Jaguar","el","🐆","Es el felino más grande de América, y nada muy bien."],
 ["condor","selva","l","Cóndor de los Andes","el","🦅","Es el ave nacional de Colombia y una de las aves voladoras más grandes del mundo."],
 ["payaso","mar","c","Pez payaso","el","🐠","Vive entre los tentáculos de la anémona, que lo protege."],
 ["cangrejo","mar","c","Cangrejo","el","🦀","Camina de lado y tiene el esqueleto por fuera, como una armadura."],
 ["globo","mar","c","Pez globo","el","🐡","Se infla como una pelota cuando siente peligro."],
 ["langosta","mar","c","Langosta","la","🦞","Cambia de caparazón a medida que va creciendo."],
 ["pulpo","mar","r","Pulpo","el","🐙","Tiene ocho brazos y tres corazones."],
 ["tortuga","mar","r","Tortuga marina","la","🐢","Vuelve a la misma playa donde nació para poner sus huevos."],
 ["delfin","mar","e","Delfín","el","🐬","Los delfines respiran aire, como nosotros, y se llaman entre ellos con silbidos."],
 ["tiburon","mar","e","Tiburón ballena","el","🦈","Es el pez más grande del mundo, y come animalitos diminutos llamados plancton."],
 ["ballena","mar","l","Ballena jorobada","la","🐋","Cada año viaja al Pacífico colombiano para tener sus crías, y canta bajo el agua."],
 ["mercurio","solar","c","Mercurio","",{k:"p",a:"#D6D3D1",b:"#78716C"},"Es el planeta más cercano al Sol y el más pequeño."],
 ["venus","solar","c","Venus","",{k:"p",a:"#FDE68A",b:"#D97706"},"Es el planeta más caliente, porque sus nubes espesas atrapan el calor."],
 ["marte","solar","c","Marte","",{k:"p",a:"#FB923C",b:"#9A3412"},"Lo llaman el planeta rojo por el óxido que cubre su suelo."],
 ["luna","solar","c","La Luna","",{k:"m",a:"#F1F5F9",b:"#64748B"},"Es el satélite natural de la Tierra. La vemos cambiar de forma cada noche."],
 ["tierra","solar","r","La Tierra","",{k:"t"},"Es nuestro planeta: el único que conocemos con vida y agua líquida."],
 ["urano","solar","r","Urano","",{k:"p",a:"#A5F3FC",b:"#0E7490",r:1,ry:1},"Urano gira acostado, como una pelota que rueda."],
 ["neptuno","solar","r","Neptuno","",{k:"p",a:"#93C5FD",b:"#1E3A8A"},"Es el planeta más lejano del Sol, y allá soplan vientos muy fuertes."],
 ["jupiter","solar","e","Júpiter","",{k:"j"},"Es el planeta más grande. Tiene una tormenta gigante llamada la Gran Mancha Roja."],
 ["saturno","solar","e","Saturno","",{k:"p",a:"#FDE68A",b:"#B45309",r:1},"Sus anillos están hechos de pedazos de hielo y roca."],
 ["sol","solar","l","El Sol","",{k:"s",a:"#FEF08A",b:"#F97316",big:1},"El Sol es una estrella. Nos da luz y calor, y todos los planetas giran a su alrededor."],
 ["polar","cielo","c","Estrella Polar","la",{k:"s",a:"#FFFFFF",b:"#FDE68A"},"Casi no se mueve en el cielo del norte, por eso los viajeros la usaban para orientarse."],
 ["sirio","cielo","c","Sirio","",{k:"s",a:"#FFFFFF",b:"#93C5FD"},"Es la estrella más brillante del cielo de noche."],
 ["osa","cielo","c","Osa Mayor","la",{k:"c"},"Es un grupo de estrellas que forma un dibujo en el cielo: una constelación."],
 ["betelgeuse","cielo","r","Betelgeuse","",{k:"s",a:"#FECACA",b:"#DC2626",big:1},"Es una estrella roja gigantesca de la constelación de Orión."],
 ["rigel","cielo","r","Rigel","",{k:"s",a:"#E0F2FE",b:"#2563EB"},"Es una estrella azul muy caliente, también de Orión."],
 ["halley","cielo","r","Cometa Halley","el",{k:"k"},"Pasa cerca de la Tierra más o menos cada 76 años, con su cola brillante."],
 ["nebulosa","cielo","e","Nebulosa de Orión","la",{k:"n"},"Es una nube enorme de gas y polvo donde están naciendo estrellas nuevas."],
 ["lactea","cielo","e","Vía Láctea","la",{k:"g",a:"#FDE68A",b:"#A78BFA"},"Es nuestra galaxia. El Sol es una de sus miles de millones de estrellas."],
 ["andromeda","cielo","l","Andrómeda","",{k:"g",a:"#FBCFE8",b:"#60A5FA"},"Es la galaxia grande más cercana a la nuestra."],
 ["agujero","cielo","l","Agujero negro","el",{k:"h"},"Su fuerza de gravedad es tan grande que ni la luz puede escapar."]
].map(function(x){return{id:x[0],z:x[1],r:x[2],nm:x[3],ar:x[4],art:x[5],dt:x[6]};});

/* ---------- datos ---------- */
function expSt(){const p=prof();if(!p.expd)p.expd={c:{},n:0,ok:0,f:0};if(!p.expd.c)p.expd.c={};return p.expd;}
function expHas(id){return (expSt().c[id]||0)>0;}
function expZ(id){return EXP_Z.find(function(z){return z.id===id;});}
function expItZ(z){return EXP_IT.filter(function(i){return i.z===z;});}
function expCount(z){const L=z?expItZ(z):EXP_IT;return{n:L.filter(function(i){return expHas(i.id);}).length,t:L.length};}
function expSub(id){return typeof EXAM_SUBJECTS!=="undefined"?EXAM_SUBJECTS.find(function(s){return s.id===id;}):null;}
/* temas de la materia que tienen preguntas propias (dictados y comprensión van aparte, en el Examen) */
function expUnits(sub){const s=expSub(sub);if(!s||typeof EXAM_BANK==="undefined")return[];return s.units.filter(function(u){return typeof EXAM_BANK[u.id]==="function";});}
function expBest(uid){try{return (examState().units[uid]||{}).best||0;}catch(e){return 0;}}

/* ---------- preguntas: del temario del cole, más turnos a lo que más cuesta ---------- */
function expPickUnit(sub){const U=expUnits(sub);if(!U.length)return null;const w=U.map(function(u){return 1+(100-expBest(u.id))/25+(u.req?1:0);}),tot=w.reduce(function(a,b){return a+b;},0);let r=Math.random()*tot;for(let i=0;i<U.length;i++){r-=w[i];if(r<=0)return U[i];}return U[U.length-1];}
function expQ(sub){for(let t=0;t<8;t++){const u=expPickUnit(sub);if(!u)return null;try{const lv=typeof exLevel==="function"?exLevel(u.id):1,it=EXAM_BANK[u.id](lv);
  if(it&&it.typed==="num"&&it.answer!=null)return{typed:1,ans:String(it.answer).replace(/\D/g,""),q:String(it.q||""),op:it.op||null,pic:it.pic||"",say:it.say||"",u:u,okTxt:String(it.answer)};
  if(!it||it.typed||!it.ops||it.ops.length<2||it.a==null||it.a<0||it.a>=it.ops.length)continue;
  const ok=it.ops[it.a],ord=shuffled(it.ops.map(function(_,i){return i;}));
  return{q:String(it.q||""),op:it.op||null,pic:it.pic||"",ops:ord.map(function(i){return String(it.ops[i]);}),a:ord.indexOf(it.a),say:it.say||"",u:u,okTxt:String(ok)};}catch(e){}}
 return null;}
function expPlain(h){return String(h).replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();}

/* ---------- dibujos (SVG propios) ---------- */
function expArt(it,sz,dim){const a=it.art;sz=sz||96;
 if(typeof a==="string")return '<span class="xpemo" style="font-size:'+Math.round(sz*.7)+'px'+(dim?';filter:brightness(0) opacity(.35)':'')+'">'+a+'</span>';
 const u="x"+it.id+(dim?"d":""),f=dim?' style="filter:brightness(0) opacity(.35)"':'';let s='<svg viewBox="0 0 100 100" width="'+sz+'" height="'+sz+'" aria-hidden="true"'+f+'><defs>';
 const rad=function(id,c1,c2){return '<radialGradient id="'+id+'" cx="35%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></radialGradient>';};
 if(a.k==="p"||a.k==="m"){s+=rad(u,a.a,a.b)+'</defs>';const rot=a.ry?' transform="rotate(80 50 50)"':' transform="rotate(-18 50 50)"';
  if(a.r)s+='<g'+rot+'><path d="M8 50 A42 12 0 0 1 92 50" fill="none" stroke="'+a.a+'" stroke-width="5" opacity=".75"/></g>';
  s+='<circle cx="50" cy="50" r="30" fill="url(#'+u+')"/>';
  if(a.k==="m")s+='<circle cx="40" cy="44" r="5" fill="'+a.b+'" opacity=".35"/><circle cx="58" cy="60" r="7" fill="'+a.b+'" opacity=".3"/><circle cx="60" cy="38" r="3.5" fill="'+a.b+'" opacity=".35"/>';
  if(a.r)s+='<g'+rot+'><path d="M92 50 A42 12 0 0 1 8 50" fill="none" stroke="'+a.a+'" stroke-width="5" opacity=".9"/></g>';}
 else if(a.k==="t"){s+=rad(u,"#60A5FA","#1E3A8A")+'</defs><circle cx="50" cy="50" r="32" fill="url(#'+u+')"/><path d="M34 34c8-6 16 2 12 9s-12 4-14 12-8-2-6-9 4-9 8-12zM58 52c8-3 14 4 10 11s-12 8-16 3 0-11 6-14zM60 26c5 0 9 3 6 6s-9 1-6-6z" fill="#22C55E" opacity=".9"/><circle cx="50" cy="50" r="32" fill="none" stroke="#BAE6FD" stroke-width="2" opacity=".6"/>';}
 else if(a.k==="j"){s+=rad(u,"#FED7AA","#9A3412")+'<clipPath id="'+u+'c"><circle cx="50" cy="50" r="34"/></clipPath></defs><circle cx="50" cy="50" r="34" fill="url(#'+u+')"/><g clip-path="url(#'+u+'c)" opacity=".55"><rect x="10" y="30" width="80" height="6" fill="#FFF7ED"/><rect x="10" y="44" width="80" height="5" fill="#7C2D12"/><rect x="10" y="58" width="80" height="7" fill="#FFF7ED"/><rect x="10" y="70" width="80" height="4" fill="#7C2D12"/></g><ellipse cx="62" cy="60" rx="7" ry="4.5" fill="#B91C1C"/>';}
 else if(a.k==="s"){const R=a.big?30:22;s+='<radialGradient id="'+u+'" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="'+a.a+'"/><stop offset="1" stop-color="'+a.b+'" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#'+u+')"/><path d="M50 '+(50-R-12)+'L'+(50+5)+' '+(50-5)+'L'+(50+R+12)+' 50L'+(50+5)+' '+(50+5)+'L50 '+(50+R+12)+'L'+(50-5)+' '+(50+5)+'L'+(50-R-12)+' 50L'+(50-5)+' '+(50-5)+'Z" fill="'+a.a+'" opacity=".85"/><circle cx="50" cy="50" r="'+(R*.55)+'" fill="#fff"/>';}
 else if(a.k==="c"){s+='</defs>';const P=[[18,30],[30,26],[42,30],[52,38],[56,56],[76,54],[80,36]];s+='<polyline points="'+P.map(function(q){return q.join(",");}).join(" ")+' 56,38" fill="none" stroke="#C4B5FD" stroke-width="1.6" stroke-dasharray="3 3"/>'+P.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.6" fill="#FEF9C3"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="7" fill="#FEF9C3" opacity=".25"/>';}).join("");}
 else if(a.k==="k"){s+='<linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BAE6FD" stop-opacity="0"/><stop offset="1" stop-color="#E0F2FE"/></linearGradient></defs><path d="M8 14 L70 62 L62 72 Z" fill="url(#'+u+')"/><path d="M20 10 L74 60" stroke="#7DD3FC" stroke-width="2" opacity=".6"/><circle cx="70" cy="68" r="10" fill="#F0F9FF"/><circle cx="70" cy="68" r="17" fill="#BAE6FD" opacity=".3"/>';}
 else if(a.k==="n"){s+='<radialGradient id="'+u+'"><stop offset="0" stop-color="#F9A8D4"/><stop offset=".6" stop-color="#8B5CF6" stop-opacity=".6"/><stop offset="1" stop-color="#1E1B4B" stop-opacity="0"/></radialGradient></defs><ellipse cx="46" cy="52" rx="42" ry="32" fill="url(#'+u+')"/><ellipse cx="60" cy="42" rx="26" ry="20" fill="#67E8F9" opacity=".35"/><circle cx="40" cy="50" r="3" fill="#fff"/><circle cx="58" cy="58" r="2.4" fill="#fff"/><circle cx="52" cy="40" r="2" fill="#fff"/>';}
 else if(a.k==="g"){s+='<radialGradient id="'+u+'"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="'+a.a+'"/><stop offset="1" stop-color="'+a.b+'" stop-opacity="0"/></radialGradient></defs><g transform="rotate(-25 50 50)"><ellipse cx="50" cy="50" rx="44" ry="18" fill="url(#'+u+')"/>'
  +'<path d="M50 50 C 70 40, 86 52, 78 62 M50 50 C 30 60, 14 48, 22 38" fill="none" stroke="'+a.a+'" stroke-width="3" opacity=".7"/><circle cx="50" cy="50" r="7" fill="#fff"/></g>';}
 else if(a.k==="h"){s+='<radialGradient id="'+u+'"><stop offset=".35" stop-color="#000"/><stop offset=".5" stop-color="#F97316"/><stop offset=".7" stop-color="#FDE047" stop-opacity=".6"/><stop offset="1" stop-color="#7C3AED" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="50" rx="47" ry="20" fill="url(#'+u+')" transform="rotate(-15 50 50)"/><circle cx="50" cy="50" r="17" fill="#000"/><circle cx="50" cy="50" r="19" fill="none" stroke="#FDBA74" stroke-width="1.5"/>';}
 return s+'</svg>';}
/* «una guacamaya», «el Sol», «Saturno»: para decirlo en una frase */
function expNombre(it){if(it.z==="selva"||it.z==="mar")return (it.ar==="la"?"una ":"un ")+it.nm.charAt(0).toLowerCase()+it.nm.slice(1);
 return it.ar?it.ar+" "+it.nm:it.nm.replace(/^(La|El) /,function(m){return m.toLowerCase();});}

/* ---------- inicio de la expedición ---------- */
function screenExpedicion(){setTheme("kid");if(typeof stopGames==="function")stopGames();EXP.tok++;const C=expCount();
 render(topbar("screenKidMap()")
 +'<div class="xphero"><span class="xpic" aria-hidden="true">🌠</span><div><h1>Expedición</h1><p>Atrapa animales, planetas y estrellas resolviendo retos de tus temas del cole</p></div><b class="xptot">'+C.n+'/'+C.t+'</b></div>'
 +EXP_Z.map(function(z){const c=expCount(z.id),s=expSub(z.sub),U=expUnits(z.sub);
  return '<button class="xpzone" style="background:'+z.bg+'" onclick="expZona(\''+z.id+'\')"><span class="xpzi">'+z.ic+'</span><span class="xpzt"><b>'+z.nm+'</b><small>Retos de '+(s?s.ic+' '+s.nm:"")+'</small><small class="xpztem">'+U.slice(0,4).map(function(u){return esc(u.nm);}).join(" · ")+(U.length>4?" …":"")+'</small></span><span class="xpzc">'+c.n+'/'+c.t+'</span></button>';}).join("")
 +'<button class="kbtn yellow" onclick="expAlbum()">📖 Mi álbum</button>'
 +'<p class="xpnote">Aquí no se gasta recreo: cada reto es estudio.</p>');
 if(!EXP.dijo){EXP.dijo=1;speakES("Expedición. Escoge una zona. Para atrapar, resuelve retos de tus temas del cole.");}}

function expZona(zid){const z=expZ(zid);if(!z)return screenExpedicion();setTheme("kid");if(typeof stopGames==="function")stopGames();EXP.tok++;EXP.z=zid;const L=expItZ(zid),c=expCount(zid),s=expSub(z.sub);
 render(topbar("screenExpedicion()")
 +'<div class="xphero" style="background:'+z.bg+'"><span class="xpic" aria-hidden="true">'+z.ic+'</span><div><h1>'+z.nm+'</h1><p>Retos de '+(s?s.nm:"")+' · '+c.n+' de '+c.t+' atrapados</p></div></div>'
 +'<div class="xpgrid" style="background:'+z.dk+'">'+L.map(function(i){const h=expHas(i.id);return '<button class="xpcell" onclick="'+(h?"expFicha('"+i.id+"')":"toast('Todavía no lo atrapas. ¡Explora! 🔍',false,1400)")+'" aria-label="'+(h?esc(i.nm):"Sin descubrir")+'">'+expArt(i,54,!h)+'<small>'+(h?esc(i.nm):"?")+'</small><i style="background:'+EXP_RAR[i.r][1]+'"></i></button>';}).join("")+'</div>'
 +'<button class="kbtn green" onclick="expExplorar()">🔍 Explorar</button>'
 +'<div class="card xptemas"><b>Los retos de esta zona</b><p>'+expUnits(z.sub).map(function(u){const b=expBest(u.id);return '<span class="xpchip">'+u.ic+' '+esc(u.nm)+(b?' · '+b+'%':'')+'</span>';}).join("")+'</p></div>');}

/* ---------- encontrar algo ---------- */
function expElegir(zid){const L=expItZ(zid),n=expCount(zid).n,ok=function(i){return i.r==="c"||i.r==="r"||(i.r==="e"&&n>=3)||(i.r==="l"&&n>=6);},nuevos=L.filter(function(i){return ok(i)&&!expHas(i.id);}),viejos=L.filter(function(i){return expHas(i.id);});
 const P=(nuevos.length&&(Math.random()<.9||!viejos.length))?nuevos:viejos.length?viejos:L.filter(ok),W={c:50,r:30,e:15,l:8};
 const tot=P.reduce(function(a,i){return a+W[i.r];},0);let r=Math.random()*tot;for(let k=0;k<P.length;k++){r-=W[P[k].r];if(r<=0)return P[k];}return P[0];}
function expExplorar(){const z=expZ(EXP.z);if(!z)return screenExpedicion();if(!expUnits(z.sub).length){toast("Esta zona todavía no tiene retos",false,1600);return expZona(z.id);}
 const it=expElegir(z.id),R=EXP_RAR[it.r],rep=expHas(it.id);EXP.it=it;EXP.need=R[2];EXP.ok=0;EXP.bad=0;EXP.tok++;setTheme("kid");
 render(topbar("expZona('"+z.id+"')")
 +'<div class="xpstage" style="background:'+z.bg+'"><div class="xpapp">'+expArt(it,150)+'</div><span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span></div>'
 +'<div class="card center"><h2 style="margin:0 0 6px">¡Encontraste '+esc(expNombre(it))+'!</h2><p style="font-size:1.08rem;margin:0">'+(rep?"Ya lo tienes. Si lo atrapas otra vez, brilla más ✨. ":"")+'Para atraparlo, acierta <b>'+R[2]+' retos</b> de '+esc((expSub(z.sub)||{}).nm||"")+'.</p></div>'
 +'<button class="kbtn green" onclick="expPreg()">🎯 ¡A atraparlo!</button><button class="kbtn white" onclick="expZona(\''+z.id+'\')">Buscar después</button>');
 sOK();speakES("¡Encontraste "+expNombre(it)+"! Para atraparlo, acierta "+R[2]+" retos.");}

/* ---------- los retos ---------- */
function expMeter(){let h='<div class="xpmeter" aria-label="Aciertos '+EXP.ok+' de '+EXP.need+'">';for(let i=0;i<EXP.need;i++)h+='<span class="'+(i<EXP.ok?"on":"")+'">'+(i<EXP.ok?"⭐":"")+'</span>';
 return h+'</div><div class="xplives" aria-label="Intentos que quedan">'+[0,1,2].map(function(i){return i<3-EXP.bad?"💛":"🤍";}).join("")+'</div>';}
function expPreg(){const z=expZ(EXP.z),it=EXP.it;if(!z||!it)return screenExpedicion();const q=expQ(z.sub);if(!q){toast("No encontré retos ahora",false,1500);return expZona(z.id);}
 EXP.q=q;EXP.lock=false;EXP.typed="";EXP.t0=Date.now();setTheme("kid");
 render(topbar("expZona('"+z.id+"')")
 +'<div class="xpbar"><div class="xpmini" style="background:'+z.bg+'">'+expArt(it,64)+'</div><div style="flex:1">'+expMeter()+'</div></div>'
 +'<div class="card xpq"><span class="xpunit">'+q.u.ic+' '+esc(q.u.nm)+'</span>'+(q.pic?'<div class="xppic">'+q.pic+'</div>':'')+(q.op&&typeof exColumnHTML==="function"?exColumnHTML(q.op):'<div class="xpqt">'+q.q+'</div>')
 +'<div class="xptools"><button class="speaker small" onclick="expDecir()">🔊 Escuchar</button>'+(q.op&&typeof openBoard==="function"?'<button class="speaker small" onclick="openBoard()">✏️ Pizarra</button>':'')+'</div></div>'
 +(q.typed?'<div class="xptyped" id="xpin" aria-live="polite">?</div><div class="xpkeys">'+[1,2,3,4,5,6,7,8,9].map(function(d){return '<button onclick="expKey('+d+')">'+d+'</button>';}).join("")+'<button onclick="expKey(-1)" aria-label="Borrar">⌫</button><button onclick="expKey(0)">0</button><button class="ok" onclick="expAns(-2)" aria-label="Listo">✔</button></div>'
  :'<div class="xpops'+(q.ops.length<=2?" two":"")+'">'+q.ops.map(function(o,k){return '<button class="xpop" id="xpo'+k+'" onclick="expAns('+k+')">'+esc(o)+'</button>';}).join("")+'</div>')
 +'<div id="xpfb" role="status"></div>');
 expDecir();}
function expKey(d){if(EXP.lock||!EXP.q||!EXP.q.typed)return;if(d<0)EXP.typed=EXP.typed.slice(0,-1);else if(EXP.typed.length<5)EXP.typed+=String(d);const e=document.getElementById("xpin");if(e)e.textContent=EXP.typed||"?";if(typeof beep==="function")beep([560],.04);}
function expDecir(){const q=EXP.q;if(!q)return;speakES(expPlain(q.q)+(q.say?". "+q.say:""));}
function expAns(k){const q=EXP.q;if(!q||EXP.lock)return;if(q.typed&&!EXP.typed){toast("Escribe tu respuesta con los números",false,1300);return;}EXP.lock=true;const ok=q.typed?EXP.typed===q.ans:k===q.a,secs=Math.round((Date.now()-EXP.t0)/1000),tok=EXP.tok,st=expSt();
 try{recordAnswer((expSub(expZ(EXP.z).sub)||{nm:"Expedición"}).nm,ok,secs);}catch(e){}
 const b=document.getElementById("xpo"+k),g=document.getElementById("xpo"+q.a);if(g&&!q.typed)g.classList.add("good");if(!ok&&b)b.classList.add("bad");const tin=document.getElementById("xpin");if(tin)tin.className="xptyped "+(ok?"good":"bad");
 const fb=document.getElementById("xpfb");
 if(ok){EXP.ok++;st.ok=(st.ok||0)+1;sOK();if(fb)fb.innerHTML='<div class="xpfb good">'+pick(["¡Correcto! ⭐","¡Muy bien! 🎯","¡Eso es! 💪","¡Genial! ✨"])+'</div>';}
 else{EXP.bad++;st.f=(st.f||0)+1;sNO();if(fb)fb.innerHTML='<div class="xpfb bad">La respuesta era: <b>'+esc(q.okTxt)+'</b></div><button class="kbtn white" onclick="expSeguir()">Entendido ▶</button>';speakES("La respuesta era: "+expPlain(q.okTxt));}
 save();const m=document.querySelector(".xpbar>div:last-child");if(m)m.innerHTML=expMeter();
 if(ok)setTimeout(function(){if(tok===EXP.tok)expSeguir();},1100);}
function expSeguir(){if(!EXP.it)return screenExpedicion();EXP.tok++;if(EXP.ok>=EXP.need)return expAtrapado();if(EXP.bad>=3)return expEscapo();expPreg();}

/* ---------- final ---------- */
function expAtrapado(){const it=EXP.it,z=expZ(it.z),st=expSt(),p=prof(),nuevo=!expHas(it.id),R=EXP_RAR[it.r],c=nuevo?R[3]:Math.ceil(R[3]/2);
 st.c[it.id]=(st.c[it.id]||0)+1;st.n=(st.n||0)+1;p.coins+=c;p.xp+=c;save();setTheme("kid");sWIN();confetti(nuevo?30:14);
 render(topbar("expZona('"+z.id+"')")
 +'<div class="xpstage caught" style="background:'+z.bg+'"><div class="xpcap">'+expArt(it,150)+'</div><span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span></div>'
 +'<div class="card center"><h2 style="margin:0 0 6px">'+(nuevo?"¡Atrapaste "+esc(expNombre(it))+"!":"¡"+esc(it.z==="selva"||it.z==="mar"?"Tu "+it.nm.toLowerCase():it.nm)+" brilla más! ✨")+'</h2><p class="xpdato">'+esc(it.dt)+'</p><p style="margin:6px 0 0">+'+c+' 🪙 · '+(nuevo?"Nuevo en tu álbum":"Lo has atrapado "+st.c[it.id]+" veces")+'</p></div>'
 +'<button class="kbtn green" onclick="expExplorar()">🔍 Explorar otra vez</button><button class="kbtn yellow" onclick="expZona(\''+z.id+'\')">📖 Ver la zona</button><button class="kbtn white" onclick="screenExpedicion()">Cambiar de zona</button>');
 speakES((nuevo?"¡Lo atrapaste! ":"")+it.dt);EXP.it=null;}
function expEscapo(){const it=EXP.it,z=expZ(it.z);setTheme("kid");EXP.tok++;
 render(topbar("expZona('"+z.id+"')")
 +'<div class="xpstage" style="background:'+z.bg+'"><div class="xpgone">'+expArt(it,130)+'</div></div>'
 +'<div class="card center"><h2 style="margin:0 0 6px">¡Se escapó!</h2><p style="font-size:1.05rem;margin:0">Acertaste '+EXP.ok+' de '+EXP.need+'. Lee con calma y vuelve a intentarlo.</p></div>'
 +'<button class="kbtn green" onclick="expReintento()">🎯 Intentar otra vez</button><button class="kbtn white" onclick="expZona(\''+z.id+'\')">Volver a la zona</button>');
 speakES("Se escapó. Lee con calma y vuelve a intentarlo.");}
function expReintento(){if(!EXP.it)return expExplorar();EXP.ok=0;EXP.bad=0;EXP.tok++;expPreg();}

/* ---------- álbum ---------- */
function expAlbum(){setTheme("kid");if(typeof stopGames==="function")stopGames();EXP.tok++;const C=expCount();
 render(topbar("screenExpedicion()")
 +'<div class="xphero"><span class="xpic" aria-hidden="true">📖</span><div><h1>Mi álbum</h1><p>'+C.n+' de '+C.t+' descubiertos</p></div></div>'
 +EXP_Z.map(function(z){const L=expItZ(z.id),c=expCount(z.id);return '<p class="appsec">'+z.ic+' '+z.nm+' · '+c.n+'/'+c.t+'</p><div class="xpgrid" style="background:'+z.dk+'">'+L.map(function(i){const h=expHas(i.id);return '<button class="xpcell" onclick="'+(h?"expFicha('"+i.id+"',1)":"expZona('"+z.id+"')")+'" aria-label="'+(h?esc(i.nm):"Sin descubrir")+'">'+expArt(i,54,!h)+'<small>'+(h?esc(i.nm):"?")+'</small><i style="background:'+EXP_RAR[i.r][1]+'"></i></button>';}).join("")+'</div>';}).join(""));}
function expFicha(id,alb){const it=EXP_IT.find(function(i){return i.id===id;});if(!it||!expHas(id))return expAlbum();const z=expZ(it.z),R=EXP_RAR[it.r],n=expSt().c[id];setTheme("kid");
 render(topbar(alb?"expAlbum()":"expZona('"+z.id+"')")
 +'<div class="xpstage" style="background:'+z.bg+'"><div class="xpapp">'+expArt(it,150)+'</div><span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span></div>'
 +'<div class="card center"><h2 style="margin:0 0 6px">'+esc(it.nm)+(n>1?' <small>✨×'+n+'</small>':'')+'</h2><p class="xpdato">'+esc(it.dt)+'</p></div>'
 +'<button class="kbtn white" onclick="speakES('+jsStrX(it.dt)+')">🔊 Escuchar</button><button class="kbtn green" onclick="expZona(\''+z.id+'\');expExplorar()">🔍 Explorar '+esc(z.nm)+'</button>');
 speakES(it.nm+". "+it.dt);}
function jsStrX(s){return typeof jsStr==="function"?jsStr(s):"'"+String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/"/g,"&quot;")+"'";}

/* ---------- en el inicio: los temas del cole a la vista ---------- */
function expHomeHTML(){const p=prof();if(!p||(p.type&&p.type!=="kid")||typeof EXAM_SUBJECTS==="undefined")return"";const C=expCount();
 return '<section class="xphome" aria-label="Mis temas del cole"><header><b>📚 Mis temas del cole</b><button onclick="screenExam()">Ver todos ›</button></header><div class="xpsubs">'
 +EXAM_SUBJECTS.map(function(s){const U=s.units,m=U.filter(function(u){return expBest(u.id)>=80;}).length,nx=U.filter(function(u){return typeof EXAM_BANK[u.id]==="function";}).sort(function(a,b){return expBest(a.id)-expBest(b.id);})[0];
  return '<button class="xpsub" style="border-color:'+s.color+'" onclick="screenExam()"><span class="xpsi">'+s.ic+'</span><b>'+esc(s.nm)+'</b><small>'+(nx?"Practica: "+esc(nx.nm):"")+'</small><span class="xpsbar"><i style="width:'+Math.round(m/U.length*100)+'%;background:'+s.color+'"></i></span><small>'+m+' de '+U.length+' dominados</small></button>';}).join("")
 +'</div><button class="xpgo" onclick="screenExpedicion()"><span>🌠</span><span><b>Expedición: atrapa y aprende</b><small>Animales, planetas y estrellas con retos de estos temas · '+C.n+'/'+C.t+'</small></span><span>▶</span></button></section>';}
