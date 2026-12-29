"use strict";
/* ============ ISLA BRILLANTE: AVENTURA PARA APRENDER (2.º de primaria) ============
   Pedido (28-dic-2026, Katerine): no le gustó la Expedición de zonas y preguntas. Quiere «un mundo así» para caminar,
   como los juegos de aventura de vista desde arriba: pueblo, rutas, casas con puertas, encuentros en la hierba, capturar.
   Y además: «retos matemáticos (multiplicar), personajes para que busque piezas, arme rompecabezas, compre cosas y sepa
   usar una tienda, identificar sustantivos y verbos, problemas matemáticos, tener mochila, retos de banderas y países,
   inglés: días de la semana, colores… algo adecuado para segundo. La vista que sea moderna».
   Todo es ORIGINAL: mapa, personajes, nombres, diálogos y dibujos hechos aquí con canvas y SVG; los animales, planetas
   y estrellas son los reales (mismos 38 de antes, y lo ya atrapado se conserva).
   · Caminar: cruz en pantalla (tablet) o flechas/WASD; botón ✋ para hablar, leer letreros y recoger cosas.
   · Encuentros en hierba alta (selva), agua baja (playa) y hierba de cristal/estrellas (mirador). Cada zona tiene
     sus retos. Para atrapar hay que bajarle la energía con retos acertados y luego lanzar una cápsula (también con reto).
   · Retos: tablas y multiplicar, sumas y restas llevando, repartir, problemas de la tienda, sustantivo/verbo/adjetivo,
     propios y comunes, B/V, S/C/Z…, inglés (días, colores, números), banderas y países, naturales y sociales.
     Salen de los temas de 2.º que ya tiene la Academia (mgQ, que con clave de IA trae retos nuevos sin repetir)
     y del temario del Examen (EXAM_BANK); cada reto que sale queda anotado y no vuelve a salir hasta que pasen muchos.
   · Misiones: Profesora Luna (compañero y mochila), Búho guardián (tablas para pasar), Doña Marta (tienda: pagar y
     dar vueltas), Pescador Beto (buscar 4 piezas del mapa y armar el rompecabezas), Capitana Coral (Torre de retos,
     Insignia Ola) y Astrónoma Nova (Insignia Estrella).
   · v13.15 (28-dic): vista moderna en canvas (luz, agua viva, viento, partículas, transiciones, escenarios de combate)
     y arreglo: tocar «Nada, gracias» ya no vuelve a abrir el mensaje (el toque llegaba también al cuadro de diálogo).
   · v13.16 (28-dic): pizarra en todos los retos de matemáticas y problemas; las tablas solo salen si ya las
     ganó en el Centro de las tablas (js/tablas.js), más la que está aprendiendo.
   · v13.17 (28-dic): personas, compañeros y Búho en 3D con WebGL (js/isla3d.js), estilo caricatura con
     contorno; banderas completas (estrellas de Estados Unidos, Chile, Brasil, Venezuela…).
   · Es APRENDIZAJE: no gasta minutos de recreo. Datos: p.expd = {c:{id:veces}, n, ok, f, sq:[retos vistos],
     w:{mundo: posición, compañero, corazones, mochila, misiones}}. Lo de antes (c, n, ok, f) no se toca. */
const EXP={tok:0,dijo:0};
const EXP_RAR={c:["Común","#64748B",2,5],r:["Raro","#2563EB",3,10],e:["Épico","#9333EA",4,20],l:["Legendario","#D97706",5,40]};
/* zonas del mapa: qué se encuentra ahí y qué retos trae */
const EXP_Z=[
 {id:"selva",ic:"🌳",nm:"Sendero Selva",cats:["nat","gram","mate"],bg:"linear-gradient(160deg,#4ADE80,#15803D)",dk:"#14532D"},
 {id:"mar",ic:"🌊",nm:"Playa Marea",cats:["leng","ingles","prob"],bg:"linear-gradient(160deg,#38BDF8,#1E3A8A)",dk:"#172554"},
 {id:"solar",ic:"🪐",nm:"Mirador: cristales",cats:["mate","prob","mate"],bg:"linear-gradient(160deg,#818CF8,#312E81)",dk:"#1E1B4B"},
 {id:"cielo",ic:"✨",nm:"Mirador: estrellas",cats:["bandera","soc","ingles"],bg:"linear-gradient(160deg,#C084FC,#0F172A)",dk:"#0F172A"}];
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
function expSt(){const p=prof();if(!p.expd)p.expd={c:{},n:0,ok:0,f:0};const s=p.expd;if(!s.c)s.c={};if(!s.sq)s.sq=[];
 if(!s.w)s.w={m:"casa",x:4,y:5,d:2,ret:{m:"pueblo",x:5,y:6},rs:{m:"pueblo",x:5,y:13},comp:"",lv:1,xp:0,hp:3,bag:{cap:0,jugo:0},pz:{},ms:{},ins:{}};
 const w=s.w;["bag","pz","ms","ins"].forEach(function(k){if(!w[k])w[k]={};});return s;}
function expHas(id){return (expSt().c[id]||0)>0;}
function expZ(id){return EXP_Z.find(function(z){return z.id===id;});}
function expItZ(z){return EXP_IT.filter(function(i){return i.z===z;});}
function expIt(id){return EXP_IT.find(function(i){return i.id===id;});}
function expCount(z){const L=z?expItZ(z):EXP_IT;return{n:L.filter(function(i){return expHas(i.id);}).length,t:L.length};}
function expSub(id){return typeof EXAM_SUBJECTS!=="undefined"?EXAM_SUBJECTS.find(function(s){return s.id===id;}):null;}
function expUnits(sub){const s=expSub(sub);if(!s||typeof EXAM_BANK==="undefined")return[];return s.units.filter(function(u){return typeof EXAM_BANK[u.id]==="function";});}
function expBest(uid){try{return (examState().units[uid]||{}).best||0;}catch(e){return 0;}}
function expPlain(h){return String(h).replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();}
function expR(a,b){return a+Math.floor(Math.random()*(b-a+1));}

/* ---------- retos ----------
   Todos devuelven {q, ops, a, okTxt, k(clave para no repetir), cat, nm(nombre del tema), sub(materia para el registro)}
   o, si se contestan escribiendo un número, {typed:1, ans, q, okTxt…}. */
const EXP_CAT={mate:["🔢","Matemáticas","Matemática"],prob:["🛒","Problemas","Matemática"],gram:["🧩","Palabras","Lenguaje"],leng:["✏️","Lenguaje","Lenguaje"],
 ingles:["💬","Inglés","Inglés"],bandera:["🏳️","Banderas","Sociales"],nat:["🌱","Naturales","Naturales"],soc:["🌎","Sociales","Sociales"]};
function expMC(q,ok,wrong,cat,nm,x){const O=[ok];wrong.forEach(function(w){w=String(w);if(O.length<4&&O.indexOf(w)<0&&w!==String(ok))O.push(w);});const ord=shuffled(O.map(function(_,i){return i;}));
 return Object.assign({q:q,ops:ord.map(function(i){return String(O[i]);}),a:ord.indexOf(0),okTxt:String(ok),cat:cat,nm:nm},x||{});}
/* del temario del Examen (cuentas que se escriben, ortografía, naturales, sociales) */
function expPickUnit(sub){const U=expUnits(sub);if(!U.length)return null;const w=U.map(function(u){return 1+(100-expBest(u.id))/25+(u.req?1:0);}),tot=w.reduce(function(a,b){return a+b;},0);let r=Math.random()*tot;for(let i=0;i<U.length;i++){r-=w[i];if(r<=0)return U[i];}return U[U.length-1];}
function expExam(sub,cat){const u=expPickUnit(sub);if(!u)return null;try{const lv=typeof exLevel==="function"?exLevel(u.id):1,it=EXAM_BANK[u.id](lv);
  if(it&&it.typed==="num"&&it.answer!=null)return{typed:1,ans:String(it.answer).replace(/\D/g,""),q:String(it.q||""),op:it.op||null,pic:it.pic||"",say:it.say||"",okTxt:String(it.answer),cat:cat,nm:u.nm};
  if(!it||it.typed||!it.ops||it.ops.length<2||it.a==null||it.a<0||it.a>=it.ops.length)return null;
  const ord=shuffled(it.ops.map(function(_,i){return i;}));
  return{q:String(it.q||""),op:it.op||null,pic:it.pic||"",ops:ord.map(function(i){return String(it.ops[i]);}),a:ord.indexOf(it.a),say:it.say||"",okTxt:String(it.ops[it.a]),cat:cat,nm:u.nm};}catch(e){return null;}}
/* de los temas de 2.º (plan de estudio): con clave de IA, mgQ alterna retos nuevos que no se repiten */
function expMg(ids,cat){if(typeof mgQ!=="function"||typeof mgById!=="function")return null;const L=ids.filter(function(id){return !!mgById(id);});if(!L.length)return null;
 try{const id=pick(L),t=mgById(id),q=mgQ(id);if(!q||!q.ops||q.ops.length<2)return null;if(q.fig&&typeof eqFigHTML!=="function")return null;
  const ord=shuffled(q.ops.map(function(_,i){return i;}));
  return{q:String(q.q),ops:ord.map(function(i){return String(q.ops[i]);}),a:ord.indexOf(0),okTxt:String(q.ops[0]),e:q.e||"",fig:q.fig||null,ctx:q.ctx||null,cat:cat,nm:t.nm,mg:id};}catch(e){return null;}}
/* sustantivo, adjetivo, verbo (mismos colores y palabras de la lección de gramática) */
function expGram(){const N=typeof GRAM_N!=="undefined"?GRAM_N:["perro","casa","flor","mesa","niña","libro"],A=typeof GRAM_A!=="undefined"?GRAM_A:["grande","rojo","feliz","alto"],V=typeof GRAM_V!=="undefined"?GRAM_V:["correr","saltar","comer","leer"];
 const t=expR(0,4),nm="Sustantivo, adjetivo y verbo";
 if(t===0){const v=pick(V);return expMC("¿Cuál de estas palabras es un VERBO (algo que se hace)?",v,shuffled(N).slice(0,2).concat([pick(A)]),"gram",nm);}
 if(t===1){const n=pick(N);return expMC("¿Cuál de estas palabras es un SUSTANTIVO (nombra una persona, animal, cosa o lugar)?",n,shuffled(V).slice(0,2).concat([pick(A)]),"gram",nm);}
 if(t===2){const a=pick(A);return expMC("¿Cuál palabra es un ADJETIVO (dice cómo es algo)?",a,[pick(N),pick(V),pick(N)],"gram",nm);}
 if(t===3){const S=[["El perro","corre","en el parque"],["Mi abuela","cocina","arepas"],["Los niños","saltan","la cuerda"],["La rana","nada","en el río"],["Sofía","dibuja","un sol"],["El pájaro","vuela","alto"],["Yo","leo","un cuento"],["Papá","canta","una canción"]],s=pick(S);
  return expMC("En la oración «"+s.join(" ")+"», ¿cuál es el VERBO?",s[1],[s[0].split(" ").pop(),s[2].split(" ").pop(),s[0].split(" ")[0]],"gram",nm);}
 const P=[["Colombia","país"],["Ana","niña"],["Bogotá","ciudad"],["Magdalena","río"],["Toby","perro"],["Cartagena","ciudad"],["Mateo","niño"]],p=pick(P);
 return expMC("¿Cuál es un sustantivo PROPIO (nombre especial, con mayúscula)?",p[0],[p[1],pick(["mesa","gato","escuela","montaña"]),pick(["libro","playa","árbol"])],"gram","Propios y comunes");}
/* inglés de 2.º: días de la semana, colores y números */
const EXP_DIAS=[["Monday","lunes"],["Tuesday","martes"],["Wednesday","miércoles"],["Thursday","jueves"],["Friday","viernes"],["Saturday","sábado"],["Sunday","domingo"]];
const EXP_COL=[["red","rojo","#EF4444"],["blue","azul","#3B82F6"],["green","verde","#22C55E"],["yellow","amarillo","#FACC15"],["pink","rosado","#F472B6"],["black","negro","#111827"],["white","blanco","#FFFFFF"],["orange","naranja","#F97316"],["purple","morado","#A855F7"],["brown","café","#92400E"]];
const EXP_NUM=[["one",1],["two",2],["three",3],["four",4],["five",5],["six",6],["seven",7],["eight",8],["nine",9],["ten",10],["eleven",11],["twelve",12]];
function expIngles(){const t=expR(0,5);
 if(t===0){const d=pick(EXP_DIAS);return expMC("¿Cómo se dice «"+d[1]+"» en inglés?",d[0],shuffled(EXP_DIAS.filter(function(x){return x!==d;})).slice(0,3).map(function(x){return x[0];}),"ingles","Days of the week",{say:d[0]});}
 if(t===1){const i=expR(0,5),d=EXP_DIAS[i],n=EXP_DIAS[i+1];return expMC("What day comes after "+d[0]+"? (¿Qué día sigue después de "+d[1]+"?)",n[0],shuffled(EXP_DIAS.filter(function(x){return x!==n;})).slice(0,3).map(function(x){return x[0];}),"ingles","Days of the week");}
 if(t===2){const d=pick(EXP_DIAS);return expMC("¿Qué significa «"+d[0]+"»?",d[1],shuffled(EXP_DIAS.filter(function(x){return x!==d;})).slice(0,3).map(function(x){return x[1];}),"ingles","Days of the week");}
 if(t===3){const c=pick(EXP_COL);return expMC("What color is this? (¿Qué color es?)",c[0],shuffled(EXP_COL.filter(function(x){return x!==c;})).slice(0,3).map(function(x){return x[0];}),"ingles","Colors",{pic:'<span class="xswatch" style="background:'+c[2]+'"></span>'});}
 if(t===4){const c=pick(EXP_COL);return expMC("¿Cómo se dice «"+c[1]+"» en inglés?",c[0],shuffled(EXP_COL.filter(function(x){return x!==c;})).slice(0,3).map(function(x){return x[0];}),"ingles","Colors");}
 const n=pick(EXP_NUM);return expMC("¿Qué número es «"+n[0]+"»?",String(n[1]),shuffled(EXP_NUM.filter(function(x){return x!==n;})).slice(0,3).map(function(x){return String(x[1]);}),"ingles","Numbers");}
/* banderas y países (dibujadas aquí en SVG para que se vean igual en cualquier aparato) */
const EXP_FLAGS=[
 ["Colombia","Suramérica",'<rect width="30" height="10" fill="#FCD116"/><rect y="10" width="30" height="5" fill="#003893"/><rect y="15" width="30" height="5" fill="#CE1126"/>'],
 ["Perú","Suramérica",'<rect width="10" height="20" fill="#D91023"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#D91023"/>'],
 ["Francia","Europa",'<rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#EF4135"/>'],
 ["Italia","Europa",'<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/>'],
 ["Alemania","Europa",'<rect width="30" height="7" fill="#000"/><rect y="6.6" width="30" height="7" fill="#DD0000"/><rect y="13.3" width="30" height="6.7" fill="#FFCE00"/>'],
 ["Japón","Asia",'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>'],
 ["Argentina","Suramérica",'<rect width="30" height="20" fill="#74ACDF"/><rect y="6.67" width="30" height="6.66" fill="#fff"/><path d="M16.60 10.00 L17.90 10.00" stroke="#F6B40E" stroke-width=".8"/><path d="M16.48 10.61 L17.68 11.11" stroke="#F6B40E" stroke-width=".5"/><path d="M16.13 11.13 L17.05 12.05" stroke="#F6B40E" stroke-width=".8"/><path d="M15.61 11.48 L16.11 12.68" stroke="#F6B40E" stroke-width=".5"/><path d="M15.00 11.60 L15.00 12.90" stroke="#F6B40E" stroke-width=".8"/><path d="M14.39 11.48 L13.89 12.68" stroke="#F6B40E" stroke-width=".5"/><path d="M13.87 11.13 L12.95 12.05" stroke="#F6B40E" stroke-width=".8"/><path d="M13.52 10.61 L12.32 11.11" stroke="#F6B40E" stroke-width=".5"/><path d="M13.40 10.00 L12.10 10.00" stroke="#F6B40E" stroke-width=".8"/><path d="M13.52 9.39 L12.32 8.89" stroke="#F6B40E" stroke-width=".5"/><path d="M13.87 8.87 L12.95 7.95" stroke="#F6B40E" stroke-width=".8"/><path d="M14.39 8.52 L13.89 7.32" stroke="#F6B40E" stroke-width=".5"/><path d="M15.00 8.40 L15.00 7.10" stroke="#F6B40E" stroke-width=".8"/><path d="M15.61 8.52 L16.11 7.32" stroke="#F6B40E" stroke-width=".5"/><path d="M16.13 8.87 L17.05 7.95" stroke="#F6B40E" stroke-width=".8"/><path d="M16.48 9.39 L17.68 8.89" stroke="#F6B40E" stroke-width=".5"/><circle cx="15" cy="10" r="1.6" fill="#F6B40E" stroke="#85340A" stroke-width=".2"/>'],
 ["Brasil","Suramérica",'<rect width="30" height="20" fill="#009C3B"/><path d="M15 2.2 L27.6 10 L15 17.8 L2.4 10Z" fill="#FFDF00"/><circle cx="15" cy="10" r="4.7" fill="#002776"/><path d="M10.5 9.2 Q15 7.6 19.6 10.6" stroke="#fff" stroke-width=".9" fill="none"/><path d="M13.00 11.22 L13.09 11.48 L13.36 11.48 L13.14 11.64 L13.22 11.91 L13.00 11.75 L12.78 11.91 L12.86 11.64 L12.64 11.48 L12.91 11.48Z" fill="#fff"/><path d="M15.50 12.02 L15.59 12.28 L15.86 12.28 L15.64 12.44 L15.72 12.71 L15.50 12.55 L15.28 12.71 L15.36 12.44 L15.14 12.28 L15.41 12.28Z" fill="#fff"/><path d="M17.60 11.42 L17.69 11.68 L17.96 11.68 L17.74 11.84 L17.82 12.11 L17.60 11.95 L17.38 12.11 L17.46 11.84 L17.24 11.68 L17.51 11.68Z" fill="#fff"/><path d="M14.20 13.22 L14.29 13.48 L14.56 13.48 L14.34 13.64 L14.42 13.91 L14.20 13.75 L13.98 13.91 L14.06 13.64 L13.84 13.48 L14.11 13.48Z" fill="#fff"/><path d="M16.40 13.42 L16.49 13.68 L16.76 13.68 L16.54 13.84 L16.62 14.11 L16.40 13.95 L16.18 14.11 L16.26 13.84 L16.04 13.68 L16.31 13.68Z" fill="#fff"/><path d="M12.40 10.22 L12.49 10.48 L12.76 10.48 L12.54 10.64 L12.62 10.91 L12.40 10.75 L12.18 10.91 L12.26 10.64 L12.04 10.48 L12.31 10.48Z" fill="#fff"/><path d="M18.40 12.62 L18.49 12.88 L18.76 12.88 L18.54 13.04 L18.62 13.31 L18.40 13.15 L18.18 13.31 L18.26 13.04 L18.04 12.88 L18.31 12.88Z" fill="#fff"/>'],
 ["México","Norteamérica",'<rect width="10" height="20" fill="#006847"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE1126"/><path d="M12.6 12.2 Q15 15.4 17.4 12.2" stroke="#2E7D32" stroke-width=".7" fill="none"/><path d="M14.3 12.4 L15.7 12.4 L15.4 10.9 L14.6 10.9Z" fill="#4E8A3A"/><path d="M13 9.6 Q14 7 15.4 7.6 Q16.8 7.2 17.2 8.6 Q16.4 8.4 16 9.2 L16.6 10.6 L14.2 10.8 Q13.4 10.4 13 9.6Z" fill="#7A4A1E"/><circle cx="15.9" cy="7.9" r=".35" fill="#7A4A1E"/><path d="M14.6 10.6 Q15.6 11.4 16.4 10.4" stroke="#2E7D32" stroke-width=".35" fill="none"/>'],
 ["España","Europa",'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/><rect x="7.2" y="7.6" width="3.6" height="4.4" rx=".6" fill="#AA151B" stroke="#7A5A00" stroke-width=".3"/><rect x="7.2" y="7.6" width="1.8" height="2.2" fill="#C8B100"/><rect x="9" y="9.8" width="1.8" height="2.2" fill="#C8B100"/><rect x="7.4" y="6.6" width="3.2" height="1" rx=".3" fill="#C8B100"/><rect x="5.9" y="7.8" width=".6" height="4.2" fill="#ccc"/><rect x="11.5" y="7.8" width=".6" height="4.2" fill="#ccc"/>'],
 ["Chile","Suramérica",'<rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#D52B1E"/><rect width="10" height="10" fill="#0039A6"/><path d="M5.00 2.40 L5.58 4.20 L7.47 4.20 L5.94 5.31 L6.53 7.10 L5.00 5.99 L3.47 7.10 L4.06 5.31 L2.53 4.20 L4.42 4.20Z" fill="#fff"/>'],
 ["Estados Unidos","Norteamérica",'<rect width="30" height="20" fill="#B22234"/><rect y="1.538" width="30" height="1.538" fill="#fff"/><rect y="4.615" width="30" height="1.538" fill="#fff"/><rect y="7.692" width="30" height="1.538" fill="#fff"/><rect y="10.769" width="30" height="1.538" fill="#fff"/><rect y="13.846" width="30" height="1.538" fill="#fff"/><rect y="16.923" width="30" height="1.538" fill="#fff"/><rect width="12.00" height="10.769" fill="#3C3B6E"/><path d="M1.00 0.66 L1.09 0.95 L1.40 0.95 L1.15 1.13 L1.25 1.42 L1.00 1.24 L0.75 1.42 L0.85 1.13 L0.60 0.95 L0.91 0.95Z" fill="#fff"/><path d="M3.00 0.66 L3.09 0.95 L3.40 0.95 L3.15 1.13 L3.25 1.42 L3.00 1.24 L2.75 1.42 L2.85 1.13 L2.60 0.95 L2.91 0.95Z" fill="#fff"/><path d="M5.00 0.66 L5.09 0.95 L5.40 0.95 L5.15 1.13 L5.25 1.42 L5.00 1.24 L4.75 1.42 L4.85 1.13 L4.60 0.95 L4.91 0.95Z" fill="#fff"/><path d="M7.00 0.66 L7.09 0.95 L7.40 0.95 L7.15 1.13 L7.25 1.42 L7.00 1.24 L6.75 1.42 L6.85 1.13 L6.60 0.95 L6.91 0.95Z" fill="#fff"/><path d="M9.00 0.66 L9.09 0.95 L9.40 0.95 L9.15 1.13 L9.25 1.42 L9.00 1.24 L8.75 1.42 L8.85 1.13 L8.60 0.95 L8.91 0.95Z" fill="#fff"/><path d="M11.00 0.66 L11.09 0.95 L11.40 0.95 L11.15 1.13 L11.25 1.42 L11.00 1.24 L10.75 1.42 L10.85 1.13 L10.60 0.95 L10.91 0.95Z" fill="#fff"/><path d="M2.00 1.73 L2.09 2.02 L2.40 2.02 L2.15 2.20 L2.25 2.49 L2.00 2.31 L1.75 2.49 L1.85 2.20 L1.60 2.02 L1.91 2.02Z" fill="#fff"/><path d="M4.00 1.73 L4.09 2.02 L4.40 2.02 L4.15 2.20 L4.25 2.49 L4.00 2.31 L3.75 2.49 L3.85 2.20 L3.60 2.02 L3.91 2.02Z" fill="#fff"/><path d="M6.00 1.73 L6.09 2.02 L6.40 2.02 L6.15 2.20 L6.25 2.49 L6.00 2.31 L5.75 2.49 L5.85 2.20 L5.60 2.02 L5.91 2.02Z" fill="#fff"/><path d="M8.00 1.73 L8.09 2.02 L8.40 2.02 L8.15 2.20 L8.25 2.49 L8.00 2.31 L7.75 2.49 L7.85 2.20 L7.60 2.02 L7.91 2.02Z" fill="#fff"/><path d="M10.00 1.73 L10.09 2.02 L10.40 2.02 L10.15 2.20 L10.25 2.49 L10.00 2.31 L9.75 2.49 L9.85 2.20 L9.60 2.02 L9.91 2.02Z" fill="#fff"/><path d="M1.00 2.81 L1.09 3.10 L1.40 3.10 L1.15 3.28 L1.25 3.57 L1.00 3.39 L0.75 3.57 L0.85 3.28 L0.60 3.10 L0.91 3.10Z" fill="#fff"/><path d="M3.00 2.81 L3.09 3.10 L3.40 3.10 L3.15 3.28 L3.25 3.57 L3.00 3.39 L2.75 3.57 L2.85 3.28 L2.60 3.10 L2.91 3.10Z" fill="#fff"/><path d="M5.00 2.81 L5.09 3.10 L5.40 3.10 L5.15 3.28 L5.25 3.57 L5.00 3.39 L4.75 3.57 L4.85 3.28 L4.60 3.10 L4.91 3.10Z" fill="#fff"/><path d="M7.00 2.81 L7.09 3.10 L7.40 3.10 L7.15 3.28 L7.25 3.57 L7.00 3.39 L6.75 3.57 L6.85 3.28 L6.60 3.10 L6.91 3.10Z" fill="#fff"/><path d="M9.00 2.81 L9.09 3.10 L9.40 3.10 L9.15 3.28 L9.25 3.57 L9.00 3.39 L8.75 3.57 L8.85 3.28 L8.60 3.10 L8.91 3.10Z" fill="#fff"/><path d="M11.00 2.81 L11.09 3.10 L11.40 3.10 L11.15 3.28 L11.25 3.57 L11.00 3.39 L10.75 3.57 L10.85 3.28 L10.60 3.10 L10.91 3.10Z" fill="#fff"/><path d="M2.00 3.89 L2.09 4.18 L2.40 4.18 L2.15 4.36 L2.25 4.65 L2.00 4.47 L1.75 4.65 L1.85 4.36 L1.60 4.18 L1.91 4.18Z" fill="#fff"/><path d="M4.00 3.89 L4.09 4.18 L4.40 4.18 L4.15 4.36 L4.25 4.65 L4.00 4.47 L3.75 4.65 L3.85 4.36 L3.60 4.18 L3.91 4.18Z" fill="#fff"/><path d="M6.00 3.89 L6.09 4.18 L6.40 4.18 L6.15 4.36 L6.25 4.65 L6.00 4.47 L5.75 4.65 L5.85 4.36 L5.60 4.18 L5.91 4.18Z" fill="#fff"/><path d="M8.00 3.89 L8.09 4.18 L8.40 4.18 L8.15 4.36 L8.25 4.65 L8.00 4.47 L7.75 4.65 L7.85 4.36 L7.60 4.18 L7.91 4.18Z" fill="#fff"/><path d="M10.00 3.89 L10.09 4.18 L10.40 4.18 L10.15 4.36 L10.25 4.65 L10.00 4.47 L9.75 4.65 L9.85 4.36 L9.60 4.18 L9.91 4.18Z" fill="#fff"/><path d="M1.00 4.96 L1.09 5.25 L1.40 5.25 L1.15 5.43 L1.25 5.72 L1.00 5.55 L0.75 5.72 L0.85 5.43 L0.60 5.25 L0.91 5.25Z" fill="#fff"/><path d="M3.00 4.96 L3.09 5.25 L3.40 5.25 L3.15 5.43 L3.25 5.72 L3.00 5.55 L2.75 5.72 L2.85 5.43 L2.60 5.25 L2.91 5.25Z" fill="#fff"/><path d="M5.00 4.96 L5.09 5.25 L5.40 5.25 L5.15 5.43 L5.25 5.72 L5.00 5.55 L4.75 5.72 L4.85 5.43 L4.60 5.25 L4.91 5.25Z" fill="#fff"/><path d="M7.00 4.96 L7.09 5.25 L7.40 5.25 L7.15 5.43 L7.25 5.72 L7.00 5.55 L6.75 5.72 L6.85 5.43 L6.60 5.25 L6.91 5.25Z" fill="#fff"/><path d="M9.00 4.96 L9.09 5.25 L9.40 5.25 L9.15 5.43 L9.25 5.72 L9.00 5.55 L8.75 5.72 L8.85 5.43 L8.60 5.25 L8.91 5.25Z" fill="#fff"/><path d="M11.00 4.96 L11.09 5.25 L11.40 5.25 L11.15 5.43 L11.25 5.72 L11.00 5.55 L10.75 5.72 L10.85 5.43 L10.60 5.25 L10.91 5.25Z" fill="#fff"/><path d="M2.00 6.04 L2.09 6.33 L2.40 6.33 L2.15 6.51 L2.25 6.80 L2.00 6.62 L1.75 6.80 L1.85 6.51 L1.60 6.33 L1.91 6.33Z" fill="#fff"/><path d="M4.00 6.04 L4.09 6.33 L4.40 6.33 L4.15 6.51 L4.25 6.80 L4.00 6.62 L3.75 6.80 L3.85 6.51 L3.60 6.33 L3.91 6.33Z" fill="#fff"/><path d="M6.00 6.04 L6.09 6.33 L6.40 6.33 L6.15 6.51 L6.25 6.80 L6.00 6.62 L5.75 6.80 L5.85 6.51 L5.60 6.33 L5.91 6.33Z" fill="#fff"/><path d="M8.00 6.04 L8.09 6.33 L8.40 6.33 L8.15 6.51 L8.25 6.80 L8.00 6.62 L7.75 6.80 L7.85 6.51 L7.60 6.33 L7.91 6.33Z" fill="#fff"/><path d="M10.00 6.04 L10.09 6.33 L10.40 6.33 L10.15 6.51 L10.25 6.80 L10.00 6.62 L9.75 6.80 L9.85 6.51 L9.60 6.33 L9.91 6.33Z" fill="#fff"/><path d="M1.00 7.12 L1.09 7.41 L1.40 7.41 L1.15 7.59 L1.25 7.88 L1.00 7.70 L0.75 7.88 L0.85 7.59 L0.60 7.41 L0.91 7.41Z" fill="#fff"/><path d="M3.00 7.12 L3.09 7.41 L3.40 7.41 L3.15 7.59 L3.25 7.88 L3.00 7.70 L2.75 7.88 L2.85 7.59 L2.60 7.41 L2.91 7.41Z" fill="#fff"/><path d="M5.00 7.12 L5.09 7.41 L5.40 7.41 L5.15 7.59 L5.25 7.88 L5.00 7.70 L4.75 7.88 L4.85 7.59 L4.60 7.41 L4.91 7.41Z" fill="#fff"/><path d="M7.00 7.12 L7.09 7.41 L7.40 7.41 L7.15 7.59 L7.25 7.88 L7.00 7.70 L6.75 7.88 L6.85 7.59 L6.60 7.41 L6.91 7.41Z" fill="#fff"/><path d="M9.00 7.12 L9.09 7.41 L9.40 7.41 L9.15 7.59 L9.25 7.88 L9.00 7.70 L8.75 7.88 L8.85 7.59 L8.60 7.41 L8.91 7.41Z" fill="#fff"/><path d="M11.00 7.12 L11.09 7.41 L11.40 7.41 L11.15 7.59 L11.25 7.88 L11.00 7.70 L10.75 7.88 L10.85 7.59 L10.60 7.41 L10.91 7.41Z" fill="#fff"/><path d="M2.00 8.20 L2.09 8.49 L2.40 8.49 L2.15 8.66 L2.25 8.96 L2.00 8.78 L1.75 8.96 L1.85 8.66 L1.60 8.49 L1.91 8.49Z" fill="#fff"/><path d="M4.00 8.20 L4.09 8.49 L4.40 8.49 L4.15 8.66 L4.25 8.96 L4.00 8.78 L3.75 8.96 L3.85 8.66 L3.60 8.49 L3.91 8.49Z" fill="#fff"/><path d="M6.00 8.20 L6.09 8.49 L6.40 8.49 L6.15 8.66 L6.25 8.96 L6.00 8.78 L5.75 8.96 L5.85 8.66 L5.60 8.49 L5.91 8.49Z" fill="#fff"/><path d="M8.00 8.20 L8.09 8.49 L8.40 8.49 L8.15 8.66 L8.25 8.96 L8.00 8.78 L7.75 8.96 L7.85 8.66 L7.60 8.49 L7.91 8.49Z" fill="#fff"/><path d="M10.00 8.20 L10.09 8.49 L10.40 8.49 L10.15 8.66 L10.25 8.96 L10.00 8.78 L9.75 8.96 L9.85 8.66 L9.60 8.49 L9.91 8.49Z" fill="#fff"/><path d="M1.00 9.27 L1.09 9.56 L1.40 9.56 L1.15 9.74 L1.25 10.03 L1.00 9.85 L0.75 10.03 L0.85 9.74 L0.60 9.56 L0.91 9.56Z" fill="#fff"/><path d="M3.00 9.27 L3.09 9.56 L3.40 9.56 L3.15 9.74 L3.25 10.03 L3.00 9.85 L2.75 10.03 L2.85 9.74 L2.60 9.56 L2.91 9.56Z" fill="#fff"/><path d="M5.00 9.27 L5.09 9.56 L5.40 9.56 L5.15 9.74 L5.25 10.03 L5.00 9.85 L4.75 10.03 L4.85 9.74 L4.60 9.56 L4.91 9.56Z" fill="#fff"/><path d="M7.00 9.27 L7.09 9.56 L7.40 9.56 L7.15 9.74 L7.25 10.03 L7.00 9.85 L6.75 10.03 L6.85 9.74 L6.60 9.56 L6.91 9.56Z" fill="#fff"/><path d="M9.00 9.27 L9.09 9.56 L9.40 9.56 L9.15 9.74 L9.25 10.03 L9.00 9.85 L8.75 10.03 L8.85 9.74 L8.60 9.56 L8.91 9.56Z" fill="#fff"/><path d="M11.00 9.27 L11.09 9.56 L11.40 9.56 L11.15 9.74 L11.25 10.03 L11.00 9.85 L10.75 10.03 L10.85 9.74 L10.60 9.56 L10.91 9.56Z" fill="#fff"/>'],
 ["Venezuela","Suramérica",'<rect width="30" height="6.67" fill="#FFCC00"/><rect y="6.67" width="30" height="6.66" fill="#00247D"/><rect y="13.33" width="30" height="6.67" fill="#CF142B"/><path d="M10.11 10.17 L10.26 10.62 L10.73 10.62 L10.35 10.90 L10.50 11.35 L10.11 11.07 L9.73 11.35 L9.88 10.90 L9.50 10.62 L9.97 10.62Z" fill="#fff"/><path d="M11.02 8.61 L11.16 9.06 L11.63 9.06 L11.25 9.33 L11.40 9.78 L11.02 9.51 L10.63 9.78 L10.78 9.33 L10.40 9.06 L10.87 9.06Z" fill="#fff"/><path d="M12.40 7.45 L12.55 7.90 L13.02 7.90 L12.64 8.17 L12.78 8.62 L12.40 8.34 L12.02 8.62 L12.16 8.17 L11.78 7.90 L12.25 7.90Z" fill="#fff"/><path d="M14.10 6.83 L14.24 7.28 L14.72 7.28 L14.33 7.56 L14.48 8.00 L14.10 7.73 L13.71 8.00 L13.86 7.56 L13.48 7.28 L13.95 7.28Z" fill="#fff"/><path d="M15.90 6.83 L16.05 7.28 L16.52 7.28 L16.14 7.56 L16.29 8.00 L15.90 7.73 L15.52 8.00 L15.67 7.56 L15.28 7.28 L15.76 7.28Z" fill="#fff"/><path d="M17.60 7.45 L17.75 7.90 L18.22 7.90 L17.84 8.17 L17.98 8.62 L17.60 8.34 L17.22 8.62 L17.36 8.17 L16.98 7.90 L17.45 7.90Z" fill="#fff"/><path d="M18.98 8.61 L19.13 9.06 L19.60 9.06 L19.22 9.33 L19.37 9.78 L18.98 9.51 L18.60 9.78 L18.75 9.33 L18.37 9.06 L18.84 9.06Z" fill="#fff"/><path d="M19.89 10.17 L20.03 10.62 L20.50 10.62 L20.12 10.90 L20.27 11.35 L19.89 11.07 L19.50 11.35 L19.65 10.90 L19.27 10.62 L19.74 10.62Z" fill="#fff"/>'],
 ["Ecuador","Suramérica",'<rect width="30" height="10" fill="#FFDD00"/><rect y="10" width="30" height="5" fill="#034EA2"/><rect y="15" width="30" height="5" fill="#ED1C24"/><ellipse cx="15" cy="10.6" rx="2" ry="2.5" fill="#7EC8E3" stroke="#B8860B" stroke-width=".4"/><path d="M13.3 11.8 L15 9.8 L16.7 11.8Z" fill="#4E8A3A"/><path d="M11.8 7.4 Q13.6 6.4 15 7.6 Q16.4 6.4 18.2 7.4 Q16.4 7.6 15 8.6 Q13.6 7.6 11.8 7.4Z" fill="#5B3A1A"/>']];
function expFlagSVG(f,w){return '<svg class="xflag" viewBox="0 0 30 20" width="'+(w||150)+'" height="'+Math.round((w||150)*2/3)+'" aria-hidden="true">'+f[2]+'<rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".5"/></svg>';}
function expBandera(){const f=pick(EXP_FLAGS),otros=shuffled(EXP_FLAGS.filter(function(x){return x!==f;}));
 if(Math.random()<.78)return expMC("¿De qué país es esta bandera?",f[0],otros.slice(0,3).map(function(x){return x[0];}),"bandera","Banderas del mundo",{pic:expFlagSVG(f)});
 return expMC(f[0]+" queda en…",f[1],["Suramérica","Europa","Asia","Norteamérica","África"].filter(function(c){return c!==f[1];}).slice(0,3),"bandera","Países y continentes",{pic:expFlagSVG(f,110)});}
/* problemas de la vida diaria (tienda, repartir, grupos), a nivel de 2.º */
function expProb(){const t=expR(0,5),N=pick(["Lyan","Sofía","Mateo","Ana","Simón"]);
 if(t===0){const a=expR(12,48),b=expR(11,40);return expMC(N+" tiene "+a+" monedas y la abuela le regala "+b+" más. ¿Cuántas tiene ahora?",String(a+b),[a+b+10,a+b-1,Math.abs(a-b)],"prob","Problemas de sumar");}
 if(t===1){const a=expR(35,90),b=expR(12,a-10);return expMC("En la tienda había "+a+" bananos y se vendieron "+b+". ¿Cuántos quedan?",String(a-b),[a+b,a-b+10,a-b-1],"prob","Problemas de restar");}
 if(t===2){const p=typeof tbPickTable==="function"?tbPickTable():pick([2,3]),n=expR(2,6),o=pick([["cápsulas","cápsula"],["jugos","jugo"],["lápices","lápiz"],["paletas","paleta"]]);return expMC("Cada "+o[1]+" cuesta "+p+" monedas. ¿Cuánto pagas por "+n+" "+o[0]+"?",String(p*n),[p+n,p*n+p,p*n-1],"prob","La tienda: multiplicar");}
 if(t===3){const c=expR(3,9),b=pick([10,20]);return expMC("Compras algo de "+c+" monedas y pagas con un billete de "+b+". ¿Cuánto te devuelven?",String(b-c),[b+c,b-c+1,c],"prob","La tienda: el vuelto");}
 if(t===4){const k=pick(expTbSmall()),e=expR(2,5);return expMC("Hay "+k*e+" galletas para "+k+" amigos, por partes iguales. ¿Cuántas le tocan a cada uno?",String(e),[k*e-k,e+1,k],"prob","Repartir");}
 const g=expR(2,6),c=pick(expTbSmall());return expMC("Hay "+g+" nidos y en cada nido "+c+" huevitos. ¿Cuántos huevitos hay?",String(g*c),[g+c,g*c+1,g*c-c],"prob","Grupos iguales");}
/* tablas permitidas que no pasan de 5 (para repartir y grupos) */
function expTbSmall(){const A=typeof tbAllowed==="function"?tbAllowed().filter(function(n){return n<=5;}):[2,3];return A.length?A:[2,3];}
/* reto de una categoría, sin repetir los que ya salieron */
function expGen(cat){
 if(cat==="mate")return Math.random()<.65?expMg(["a4","a13","a13","a2","a3","a14","a16","a19","a1"],cat):expExam("mate",cat);
 if(cat==="prob")return Math.random()<.7?expProb():expMg(["a14","a13","a2","a3"],cat);
 if(cat==="gram")return expGram();
 if(cat==="leng")return Math.random()<.75?expExam("leng",cat):expGram();
 if(cat==="ingles")return expIngles();
 if(cat==="bandera")return expBandera();
 if(cat==="nat")return Math.random()<.5?expMg(["a6","a7","a8","a9"],cat):expExam("nat",cat);
 if(cat==="soc")return Math.random()<.5?expMg(["a10","a11","a12"],cat):expExam("soc",cat);
 return expProb();}
function expKeyQ(q){return (expPlain(q.q).toLowerCase().slice(0,140)+"|"+(q.ops?q.ops.slice().sort().join("/"):q.ans||"")).slice(0,200);}
function expQ(cat){const st=expSt(),seen=st.sq;let first=null;
 for(let t=0;t<14;t++){let q=expGen(cat);if(!q&&t>3)q=expGen(pick(["prob","gram","ingles","bandera"]));if(!q)continue;
  if(t<12&&typeof tbTextOK==="function"&&!tbTextOK(expPlain(q.q)+" "+(q.ops||[]).join(" ")))continue;/* v13.16: nada de tablas que todavía no ha aprendido */q.k=expKeyQ(q);q.cat=q.cat||cat;if(!first)first=q;if(seen.indexOf(q.k)<0){first=q;break;}}
 if(!first)return null;seen.push(first.k);while(seen.length>160)seen.shift();
 const c=EXP_CAT[first.cat]||EXP_CAT.prob;first.ic=c[0];first.sub=c[2];return first;}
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


/* ============ EL MUNDO ============
   Letras del mapa: . pasto  , hierba alta (selva)  w agua baja (playa)  p cristales  * estrellas (mirador)
   = camino  ~ agua honda  T árbol  F cerca  f flores  R roca  S letrero  Y telescopio  # edificio  D puerta
   Por dentro: W pared  K estante  X mesa  b cama  P computador  h matera  m tapete de salida  C mostrador  Z mesa con cápsulas  r alfombra */
const MW_SOLID="T~FRSY#WKXbPhCZ";
const MW_ENC={",":"selva",w:"mar",p:"solar","*":"cielo"};
const MW_MAPS={
 pueblo:{nm:"Pueblo Brisa",rows:[
  "TTTTTTTTTT=TTTTTTTTT",
  "T.........=........T",
  "T.f.......=.....f..T",
  "T..####...=..#####.T",
  "T..####...=..#####.T",
  "T..##D#...=..##D##.T",
  "T....===========...T",
  "T.........=........T",
  "T.ff.~~...=........T",
  "T...~~~~..=..S.....T",
  "T....~~...=........T",
  "T.........=..####..T",
  "T..####...=..####..T",
  "T..####...=..##D#..T",
  "T..##D#...=....=...T",
  "T....===========...T",
  "TTTTTTTTTTTTTTTTTTTT"],
  bld:[{x:3,y:3,w:4,h:3,k:"casa"},{x:13,y:3,w:5,h:3,k:"obs"},{x:3,y:12,w:4,h:3,k:"centro"},{x:13,y:11,w:4,h:3,k:"tienda"}],
  doors:{"5,5":["casa",4,6,0],"15,5":["obs",5,7,0],"5,14":["centro",4,6,0],"15,13":["tienda",4,6,0]},
  edge:{"10,0":["sendero",10,22,0]},
  signs:{"13,9":["Pueblo Brisa. Al norte: Sendero Selva.","Arriba a la derecha está el Observatorio de la Profesora Luna. Abajo, el Centro de descanso y la tienda La Canasta."]}},
 sendero:{nm:"Sendero Selva",rows:[
  "TTTTTTTTTT=TTTTTTTTT",
  "T,,,,,....=....,,,,T",
  "T,,,,,....=....,,,,T",
  "T,,TT,....=....,TT,T",
  "T,,,,,....=....,,,,T",
  "T.........=......S.T",
  "T..TT.....=...TT...T",
  "T.........=........T",
  "T,,,,,,,,.=.,,,,,,,T",
  "T,,,,,,,,.=.,,,,,,,T",
  "T,,,,,,,,.=.,,,,R,,T",
  "TTTTTTTTTT=TTTTTTTTT",
  "T.........=........T",
  "T.~~~.....=...,,,,.T",
  "T.~~~~....=...,,,,.T",
  "T..~~.....=...,,,,.T",
  "T..f......=...,,,,.T",
  "T.........=........T",
  "T,,,,.....=....TT..T",
  "T,,,,.....=....TT..T",
  "T,,,,.....=.....f..T",
  "T.......S.=........T",
  "T.........=........T",
  "TTTTTTTTTT=TTTTTTTTT"],
  edge:{"10,23":["pueblo",10,1,2],"10,0":["villa",10,16,0]},
  signs:{"17,5":["En la hierba alta viven animales de la selva. ¡Ten cápsulas listas!"],"8,21":["Sendero Selva. Al norte: Villa Marea, junto al mar."]}},
 villa:{nm:"Villa Marea",rows:[
  "~~~~~~~~~~~~~~~~~~~~",
  "~~~~~~~~~~~~~~~~~~~~",
  "~~~~wwwwww~~~~wwww~~",
  "TwwwwwwwwwwwwwwwwwwT",
  "TwwwwwwwwwwwwwwwwwwT",
  "T==================T",
  "T....f.......f.....T",
  "T..####....#####...T",
  "T..####....#####....",
  "T..##D#....##D##...T",
  "T....=========.....T",
  "T.........=........T",
  "T..S......=....R...T",
  "T.........=........T",
  "T.f.......=.....f..T",
  "T.........=........T",
  "T.........=........T",
  "TTTTTTTTTT=TTTTTTTTT"],
  bld:[{x:3,y:7,w:4,h:3,k:"centro"},{x:11,y:7,w:5,h:3,k:"torre"}],
  doors:{"5,9":["centro",4,6,0],"13,9":["torre",4,8,0]},
  edge:{"10,17":["sendero",10,1,2],"19,8":["mirador",1,8,1]},
  signs:{"3,12":["Villa Marea. En el agua baja viven animales del mar.","La Torre de retos es la de la estrella. Al este está el Mirador del Cielo."]}},
 mirador:{nm:"Mirador del Cielo",night:1,rows:[
  "TTTTTTTTTTTTTTTTTTTT",
  "T****.......pppppp.T",
  "T*****......pppppp.T",
  "T****...Y...pp..pp.T",
  "T.......=..........T",
  "T..TT...=....TT....T",
  "T.......=..........T",
  "T.......=....****..T",
  "=========....*****.T",
  "T.......=....****..T",
  "Tppppp..=..........T",
  "Tpppppp.=....S..**.T",
  "Tppppp..=......****T",
  "T..f....=.......**.T",
  "T.......=..........T",
  "TTTTTTTTTTTTTTTTTTTT"],
  edge:{"0,8":["villa",18,8,3]},
  signs:{"13,11":["Mirador del Cielo. En los cristales morados aparecen planetas; en la hierba con estrellas, estrellas y galaxias."]}},
 casa:{nm:"Tu casa",inside:1,rows:[
  "WWWWWWWWWW",
  "WKK....hbW",
  "W.......bW",
  "W..XX....W",
  "W..XX....W",
  "W........W",
  "Wh.......W",
  "WWWWmmWWWW"]},
 obs:{nm:"Observatorio",inside:1,rows:[
  "WWWWWWWWWWWW",
  "WKKKWYYWKKKW",
  "W..........W",
  "W...ZZZ....W",
  "W..........W",
  "WP.........W",
  "W..........W",
  "Wh........hW",
  "WWWWWmmWWWWW"]},
 centro:{nm:"Centro de descanso",inside:1,rows:[
  "WWWWWWWWWW",
  "WhK....KhW",
  "W........W",
  "W..CCCC..W",
  "W........W",
  "WP.......W",
  "W........W",
  "WWWWmmWWWW"]},
 tienda:{nm:"Tienda La Canasta",inside:1,rows:[
  "WWWWWWWWWW",
  "WKKKKKKKKW",
  "W........W",
  "W..CCCC..W",
  "W........W",
  "Wh......hW",
  "W........W",
  "WWWWmmWWWW"]},
 torre:{nm:"Torre de retos",inside:1,rows:[
  "WWWWWWWWWW",
  "W~~....~~W",
  "W~~....~~W",
  "W........W",
  "W...rr...W",
  "W~..rr..~W",
  "W~..rr..~W",
  "W...rr...W",
  "Wh..rr..hW",
  "WWWWmmWWWW"]}};
/* piezas del mapa del tesoro de Beto: aparecen cuando él pide ayuda */
const MW_PIECES=[{id:"p1",m:"pueblo",x:18,y:2},{id:"p2",m:"sendero",x:17,y:9},{id:"p3",m:"sendero",x:2,y:20},{id:"p4",m:"villa",x:17,y:13}];
/* personajes: dónde están, cómo se ven y qué hacen al hablarles (las funciones van más abajo) */
const MW_NPC=[
 {id:"mama",m:"casa",x:6,y:3,d:2,nm:"Mamá",look:{shirt:"#F472B6",hair:"#3B2414",skin:"#E0A877",dress:1}},
 {id:"guia",m:"pueblo",x:10,y:1,d:2,nm:"Vecina Rosa",look:{shirt:"#F59E0B",hair:"#9CA3AF",skin:"#E8B88A",dress:1},show:function(w){return !w.comp;}},
 {id:"sami",m:"pueblo",x:8,y:9,d:1,nm:"Sami",look:{shirt:"#22C55E",hair:"#111827",skin:"#C68A5A"}},
 {id:"luna",m:"obs",x:5,y:2,d:2,nm:"Profesora Luna",look:{shirt:"#FFFFFF",hair:"#6D28D9",skin:"#F1C27D",coat:1,dress:1}},
 {id:"sol",m:"centro",x:4,y:2,d:2,nm:"Enfermera Sol",look:{shirt:"#FBCFE8",hair:"#B45309",skin:"#E8B88A",dress:1}},
 {id:"marta",m:"tienda",x:4,y:2,d:2,nm:"Doña Marta",look:{shirt:"#16A34A",hair:"#E5E7EB",skin:"#D9A066",dress:1,apron:1}},
 {id:"buho",m:"sendero",x:10,y:11,d:2,nm:"Búho Guardián",owl:1,show:function(w){return !w.ms.buho;}},
 {id:"beto",m:"villa",x:7,y:5,d:2,nm:"Pescador Beto",look:{shirt:"#0EA5E9",hair:"#78350F",skin:"#B87A4B",cap:"#FDE047"}},
 {id:"tomas",m:"villa",x:18,y:8,d:3,nm:"Marinero Tomás",look:{shirt:"#1E3A8A",hair:"#111827",skin:"#E0A877",cap:"#FFFFFF"},show:function(w){return !w.ins.ola;}},
 {id:"coral",m:"torre",x:5,y:2,d:2,nm:"Capitana Coral",look:{shirt:"#F43F5E",hair:"#0F766E",skin:"#C68A5A",dress:1}},
 {id:"nova",m:"mirador",x:9,y:3,d:3,nm:"Astrónoma Nova",look:{shirt:"#312E81",hair:"#FDE68A",skin:"#F1C27D",coat:1,dress:1}}];

/* ---------- motor: estado, dibujo y movimiento ---------- */
const MW={on:0,m:null,M:null,x:0,y:0,d:2,mv:null,fl:null,hold:-1,raf:0,cv:null,g:null,ts:64,dpr:1,cache:{},steps:0,lastB:0,dlg:null,busy:0,t:0,cam:null,fade:0};
const MW_DX=[0,1,0,-1],MW_DY=[-1,0,1,0];
function mwW(){return expSt().w;}
function mwAt(M,x,y){if(!M||y<0||x<0||y>=M.rows.length||x>=M.rows[0].length)return "";return M.rows[y][x];}
function mwNpcs(){const w=mwW();return MW_NPC.filter(function(n){return n.m===MW.m&&(!n.show||n.show(w));});}
function mwNpcAt(x,y){return mwNpcs().find(function(n){return n.x===x&&n.y===y;})||null;}
function mwPieceAt(m,x,y){const w=mwW();if(!w.ms.beto||w.ms.beto>=3)return null;return MW_PIECES.find(function(p){return p.m===m&&p.x===x&&p.y===y&&!w.pz[p.id];})||null;}
function mwSolid(x,y){const c=mwAt(MW.M,x,y);if(!c||MW_SOLID.indexOf(c)>=0)return true;if(mwNpcAt(x,y))return true;return false;}
function mwHash(x,y){let h=(x*374761393+y*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return h;}

/* --- dibujos de las casillas (estilo plano y redondeado; cada tipo se dibuja una vez y se reutiliza) --- */
function mwRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function mwCirc(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
function mwGrass(g,s,v,night,inside){if(inside){const P=["#E7BE86","#DDB078","#EBC890","#E2B77F"];for(let i=0;i<3;i++){const gr=g.createLinearGradient(0,i*s/3,0,(i+1)*s/3);gr.addColorStop(0,P[(v+i)%4]);gr.addColorStop(1,mwShade(P[(v+i)%4],-.06));g.fillStyle=gr;g.fillRect(0,i*s/3,s,s/3);}
 g.fillStyle="rgba(120,70,30,.28)";for(let i=1;i<3;i++)g.fillRect(0,i*s/3-s*.012,s,s*.024);g.fillRect(((v*37)%70+10)/100*s,0,s*.02,s/3);g.fillRect(((v*53+30)%70+10)/100*s,s/3,s*.02,s/3);g.fillRect(((v*29+60)%70+10)/100*s,s*2/3,s*.02,s/3);
 g.fillStyle="rgba(255,255,255,.12)";g.fillRect(0,s*.02,s,s*.04);return;}
 g.fillStyle=night?"#2C4D5C":"#89D36E";g.fillRect(0,0,s,s);
 g.fillStyle=night?"rgba(255,255,255,.05)":"rgba(255,255,255,.18)";for(let i=0;i<3;i++){const a=(mwHash(v,i)%100)/100,b=(mwHash(i,v)%100)/100;g.beginPath();g.ellipse(s*(.15+a*.7),s*(.15+b*.7),s*.07,s*.035,0,0,Math.PI*2);g.fill();}}
function mwBlades(g,s,c1,c2,front){const P=front?[[.2,.78],[.5,.84],[.8,.78]]:[[.22,.42],[.62,.32],[.4,.7],[.82,.66]];
 P.forEach(function(p,i){const x=s*p[0],y=s*p[1];g.fillStyle=i%2?c2:c1;g.beginPath();g.moveTo(x-s*.13,y+s*.14);g.quadraticCurveTo(x-s*.1,y-s*.08,x-s*.02,y-s*.2);g.quadraticCurveTo(x,y-s*.02,x+s*.02,y-s*.22);g.quadraticCurveTo(x+s*.06,y-s*.04,x+s*.13,y-s*.14);g.quadraticCurveTo(x+s*.1,y+s*.06,x+s*.13,y+s*.14);g.closePath();g.fill();});}
function mwDrawTile(g,ch,s,v,night,inside){
 if(ch==="~"){const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,night?"#1E3A6E":"#4FB0EE");gr.addColorStop(1,night?"#1A3060":"#3B9BE0");g.fillStyle=gr;g.fillRect(0,0,s,s);
  g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=s*.035;g.lineCap="round";g.beginPath();const o=(v%3)*.18;g.moveTo(s*(.12+o),s*.38);g.quadraticCurveTo(s*(.22+o),s*.3,s*(.32+o),s*.38);g.moveTo(s*(.5-o/2),s*.72);g.quadraticCurveTo(s*(.6-o/2),s*.64,s*(.7-o/2),s*.72);g.stroke();return;}
 if(ch==="w"){g.fillStyle="#93DBF7";g.fillRect(0,0,s,s);g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=s*.03;g.beginPath();g.ellipse(s*(.3+(v%3)*.15),s*(.35+(v%2)*.3),s*.14,s*.05,0,0,Math.PI*2);g.stroke();return;}
 if(ch==="r"){mwGrass(g,s,v,0,1);g.fillStyle="#DC2626";g.fillRect(0,0,s,s);g.fillStyle="#FBBF24";g.fillRect(s*.06,0,s*.05,s);g.fillRect(s*.89,0,s*.05,s);return;}
 if(ch==="W"){g.fillStyle="#F3E9DA";g.fillRect(0,0,s,s);g.fillStyle="#E3D3BC";g.fillRect(0,s*.78,s,s*.22);g.fillStyle="#CDB79A";g.fillRect(0,s*.76,s,s*.04);return;}
 if(ch==="="&&!inside){g.fillStyle=night?"#5B6478":"#F1DCA2";g.fillRect(0,0,s,s);g.fillStyle=night?"rgba(255,255,255,.08)":"rgba(180,140,70,.22)";for(let i=0;i<3;i++){mwCirc(g,s*(.2+((mwHash(v,i+7)%60)/100)),s*(.2+((mwHash(i+3,v)%60)/100)),s*.03,g.fillStyle);}return;}
 mwGrass(g,s,v,night,inside);
 if(ch===","){mwBlades(g,s,"#3E9B3C","#55B547");return;}
 if(ch==="p"){[[.28,.5,.2],[.66,.42,.24],[.5,.8,.16]].forEach(function(c){const x=s*c[0],y=s*c[1],h=s*c[2];const gr=g.createLinearGradient(x-h*.4,y-h,x+h*.4,y);gr.addColorStop(0,"#E9D5FF");gr.addColorStop(1,"#7C3AED");g.fillStyle=gr;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h*.38,y-h*.35);g.lineTo(x,y+h*.15);g.lineTo(x-h*.38,y-h*.35);g.closePath();g.fill();});return;}
 if(ch==="*"){mwBlades(g,s,"#1E3A8A","#2B4C9B");[[.3,.3],[.7,.55],[.45,.78]].forEach(function(p,i){const x=s*p[0],y=s*p[1],r=s*(i?.05:.07);g.fillStyle="#FDE68A";g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?r*.4:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();});return;}
 if(ch==="f"){[[.25,.3,"#F472B6"],[.68,.42,"#FDE047"],[.4,.72,"#FFFFFF"],[.78,.8,"#F87171"]].forEach(function(f){for(let k=0;k<5;k++){const a=k*Math.PI*2/5;mwCirc(g,s*f[0]+Math.cos(a)*s*.045,s*f[1]+Math.sin(a)*s*.045,s*.04,f[2]);}mwCirc(g,s*f[0],s*f[1],s*.03,"#F59E0B");});return;}
 if(ch==="T"){g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(s*.5,s*.86,s*.34,s*.1,0,0,Math.PI*2);g.fill();g.fillStyle="#8B5A2B";mwRR(g,s*.43,s*.58,s*.14,s*.3,s*.05);g.fill();
  const c=night?["#1F5B4A","#2D7A5F","#3E9473"]:["#2F8F3A","#43A847","#6CC75A"];mwCirc(g,s*.5,s*.42,s*.36,c[0]);mwCirc(g,s*.38,s*.38,s*.24,c[1]);mwCirc(g,s*.6,s*.32,s*.22,c[1]);mwCirc(g,s*.42,s*.27,s*.12,c[2]);return;}
 if(ch==="F"){g.fillStyle="#C58B4E";g.fillRect(0,s*.4,s,s*.1);g.fillRect(0,s*.62,s,s*.1);g.fillStyle="#E0A96A";mwRR(g,s*.12,s*.25,s*.14,s*.6,s*.04);g.fill();mwRR(g,s*.74,s*.25,s*.14,s*.6,s*.04);g.fill();return;}
 if(ch==="R"){g.fillStyle="rgba(0,0,0,.15)";g.beginPath();g.ellipse(s*.5,s*.8,s*.36,s*.1,0,0,Math.PI*2);g.fill();g.fillStyle="#94A3B8";mwRR(g,s*.16,s*.3,s*.68,s*.52,s*.22);g.fill();g.fillStyle="#CBD5E1";mwRR(g,s*.26,s*.36,s*.3,s*.16,s*.08);g.fill();return;}
 if(ch==="S"){g.fillStyle="#8B5A2B";g.fillRect(s*.45,s*.5,s*.1,s*.4);g.fillStyle="#D9A066";mwRR(g,s*.14,s*.18,s*.72,s*.38,s*.07);g.fill();g.fillStyle="#8B5A2B";g.fillRect(s*.25,s*.3,s*.5,s*.04);g.fillRect(s*.25,s*.4,s*.38,s*.04);return;}
 if(ch==="Y"){g.strokeStyle="#334155";g.lineWidth=s*.05;g.beginPath();g.moveTo(s*.5,s*.5);g.lineTo(s*.28,s*.9);g.moveTo(s*.5,s*.5);g.lineTo(s*.72,s*.9);g.moveTo(s*.5,s*.5);g.lineTo(s*.5,s*.9);g.stroke();g.save();g.translate(s*.5,s*.42);g.rotate(-.6);g.fillStyle="#E2E8F0";mwRR(g,-s*.32,-s*.09,s*.64,s*.18,s*.08);g.fill();g.fillStyle="#6366F1";g.fillRect(s*.2,-s*.1,s*.1,s*.2);g.restore();return;}
 if(ch==="K"){g.fillStyle="#F3E9DA";g.fillRect(0,0,s,s);g.fillStyle="#9A6B3D";g.fillRect(s*.06,s*.06,s*.88,s*.88);const C=["#EF4444","#3B82F6","#22C55E","#F59E0B","#A855F7"];for(let r=0;r<3;r++)for(let i=0;i<5;i++){g.fillStyle=C[(i+r+v)%5];g.fillRect(s*(.12+i*.155),s*(.12+r*.28),s*.11,s*.22);}return;}
 if(ch==="X"||ch==="C"||ch==="Z"){g.fillStyle="rgba(60,30,10,.25)";g.fillRect(s*.04,s*.26,s*.96,s*.72);g.fillStyle=ch==="C"?"#92400E":"#9A6438";g.fillRect(0,s*.62,s,s*.22);const tg=g.createLinearGradient(0,s*.1,0,s*.64);tg.addColorStop(0,ch==="C"?"#F59E0B":"#E9B47C");tg.addColorStop(1,ch==="C"?"#C2680A":"#C68A52");g.fillStyle=tg;g.fillRect(0,s*.1,s,s*.54);g.fillStyle="rgba(255,255,255,.3)";g.fillRect(0,s*.1,s,s*.05);
  if(ch==="Z"){mwCirc(g,s*.5,s*.4,s*.16,"#FFFFFF");g.fillStyle="#6366F1";g.beginPath();g.arc(s*.5,s*.4,s*.16,Math.PI,0);g.fill();mwCirc(g,s*.5,s*.4,s*.05,"#FDE68A");}return;}
 if(ch==="b"){g.fillStyle="rgba(60,30,10,.25)";g.fillRect(s*.12,s*.04,s*.86,s);g.fillStyle="#7A4A24";g.fillRect(s*.08,0,s*.84,s);const pg=g.createLinearGradient(0,s*.06,0,s*.36);pg.addColorStop(0,"#FFFFFF");pg.addColorStop(1,"#E2E8F0");g.fillStyle=pg;mwRR(g,s*.14,s*.06,s*.72,s*.3,s*.1);g.fill();const bg=g.createLinearGradient(0,s*.4,0,s);bg.addColorStop(0,"#60A5FA");bg.addColorStop(1,"#2563EB");g.fillStyle=bg;mwRR(g,s*.12,s*.4,s*.76,s*.6,s*.08);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.fillRect(s*.12,s*.46,s*.76,s*.05);g.fillStyle="#FDE68A";[[.3,.65],[.55,.8],[.72,.6]].forEach(function(p){mwCirc(g,s*p[0],s*p[1],s*.03,"#FDE68A");});return;}
 if(ch==="P"){g.fillStyle="#C08552";g.fillRect(s*.05,s*.55,s*.9,s*.4);g.fillStyle="#1E293B";mwRR(g,s*.18,s*.12,s*.64,s*.46,s*.06);g.fill();const gr=g.createLinearGradient(0,s*.16,0,s*.52);gr.addColorStop(0,"#38BDF8");gr.addColorStop(1,"#6366F1");g.fillStyle=gr;g.fillRect(s*.23,s*.17,s*.54,s*.36);return;}
 if(ch==="h"){g.fillStyle="#B45309";mwRR(g,s*.3,s*.56,s*.4,s*.34,s*.08);g.fill();mwCirc(g,s*.5,s*.4,s*.22,"#22C55E");mwCirc(g,s*.38,s*.32,s*.13,"#4ADE80");return;}
 if(ch==="m"){g.fillStyle="#B91C1C";mwRR(g,s*.06,s*.18,s*.88,s*.64,s*.1);g.fill();g.fillStyle="#FCA5A5";g.fillRect(s*.16,s*.46,s*.68,s*.06);return;}}

/* --- el explorador --- */

function mwEmo(it){if(typeof it.art==="string")return it.art;return {p:"🪐",m:"🌕",t:"🌍",j:"🪐",s:"⭐",c:"✨",k:"☄️",n:"🌌",g:"🌌",h:"🕳️"}[it.art.k]||"⭐";}

/* ============ v13.15: VISTA MODERNA ============
   Pedido (28-dic-2026, Katerine): «esperaba un canva moderno… una vista moderna con efectos chéveres».
   Todo se dibuja en el canvas: luz y sombras suaves, agua que se mueve con espuma en la orilla, hierba y árboles
   que se mecen con el viento, nubes que pasan, noche con luz alrededor del explorador, partículas (polvo al caminar,
   hojas, pétalos, luciérnagas, chispas), transiciones al entrar a una casa y al aparecer una criatura, y el nombre
   del lugar que aparece arriba. Los combates tienen su propio escenario animado. */
const MWX={parts:[],cam:null,iris:0,enc:null,banner:null,lastT:0,amb:0,light:null,flies:null};
function mwEase(k){k=Math.max(0,Math.min(1,k));return 1-Math.pow(1-k,3);}
function mwRR4(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r[0],y);g.lineTo(x+w-r[1],y);if(r[1])g.arcTo(x+w,y,x+w,y+r[1],r[1]);g.lineTo(x+w,y+h-r[2]);if(r[2])g.arcTo(x+w,y+h,x+w-r[2],y+h,r[2]);g.lineTo(x+r[3],y+h);if(r[3])g.arcTo(x,y+h,x,y+h-r[3],r[3]);g.lineTo(x,y+r[0]);if(r[0])g.arcTo(x,y,x+r[0],y,r[0]);g.closePath();}
function mwShade(hex,k){/* aclara (k>0) u oscurece (k<0) un color #RRGGBB */const n=parseInt(hex.slice(1),16);let r=n>>16,gg=(n>>8)&255,b=n&255;const f=function(c){return Math.round(k>0?c+(255-c)*k:c*(1+k));};return "rgb("+f(r)+","+f(gg)+","+f(b)+")";}
function mwGlow(rgb){const k="glow|"+rgb;let c=MW.cache[k]||MWX["_"+k];if(c)return c;c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d"),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba("+rgb+",1)");gr.addColorStop(.35,"rgba("+rgb+",.45)");gr.addColorStop(1,"rgba("+rgb+",0)");g.fillStyle=gr;g.fillRect(0,0,64,64);MWX["_"+k]=c;return c;}
function mwRand(i){return (mwHash(i,i*7+3)%1000)/1000;}

/* --- qué hay alrededor de una casilla (para que caminos y orillas queden redondeados) --- */
function mwN(M,x,y){const c=mwAt(M,x,y);return c===""?null:c;}
function mwMask(M,x,y,test){let m=0;[[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d,i){const c=mwN(M,x+d[0],y+d[1]);if(c===null||test(c))m|=1<<i;});return m;}
function mwEdges(g,x,y,s,mask,e,rad){/* traza solo los bordes que dan a tierra, con esquinas redondas */const L=!(mask&8),R=!(mask&2),T=!(mask&1),B=!(mask&4),r=Math.max(0,rad-e);g.beginPath();
 if(T){g.moveTo(x+(L?e+r:0),y+e);g.lineTo(x+s-(R?e+r:0),y+e);}if(R){g.moveTo(x+s-e,y+(T?e+r:0));g.lineTo(x+s-e,y+s-(B?e+r:0));}if(B){g.moveTo(x+(L?e+r:0),y+s-e);g.lineTo(x+s-(R?e+r:0),y+s-e);}if(L){g.moveTo(x+e,y+(T?e+r:0));g.lineTo(x+e,y+s-(B?e+r:0));}
 if(T&&L){g.moveTo(x+e,y+e+r);g.arc(x+e+r,y+e+r,r,Math.PI,Math.PI*1.5);}if(T&&R){g.moveTo(x+s-e-r,y+e);g.arc(x+s-e-r,y+e+r,r,Math.PI*1.5,Math.PI*2);}if(B&&R){g.moveTo(x+s-e,y+s-e-r);g.arc(x+s-e-r,y+s-e-r,r,0,Math.PI*.5);}if(B&&L){g.moveTo(x+e+r,y+s-e);g.arc(x+e+r,y+s-e-r,r,Math.PI*.5,Math.PI);}g.stroke();}
const MW_ISPATH=function(c){return c==="="||c==="D";},MW_ISWATER=function(c){return c==="~"||c==="w";},MW_ISSEA=function(c){return c==="~";};

/* --- suelo (se dibuja una vez por tipo y se reutiliza) --- */
function mwSoil(g,s,v,night,col){g.fillStyle=col||(night?"#24495C":"#86D46E");g.fillRect(0,0,s,s);
 for(let i=0;i<6;i++){const h=mwHash(v*13+i,i*31+v),x=s*(.1+(h%80)/100),y=s*(.1+((h>>7)%80)/100),r=s*(.05+((h>>14)%6)/100);g.fillStyle=i%2?(night?"rgba(255,255,255,.035)":"rgba(255,255,230,.13)"):(night?"rgba(0,0,0,.08)":"rgba(40,110,40,.08)");g.beginPath();g.ellipse(x,y,r*1.6,r,0,0,Math.PI*2);g.fill();}
 g.strokeStyle=night?"rgba(120,200,190,.14)":"rgba(52,140,52,.2)";g.lineWidth=s*.022;g.lineCap="round";for(let i=0;i<3;i++){const h=mwHash(i+5,v*3+1),x=s*(.15+(h%70)/100),y=s*(.25+((h>>8)%60)/100);g.beginPath();g.moveTo(x-s*.04,y);g.lineTo(x-s*.015,y-s*.07);g.moveTo(x,y);g.lineTo(x+s*.005,y-s*.09);g.moveTo(x+s*.04,y);g.lineTo(x+s*.02,y-s*.065);g.stroke();}}
function mwGroundImg(M,ch,x,y){const night=!!M.night,inside=!!M.inside,v=mwHash(x,y)%4,s=MW.ts;let kind=ch,mask=0;
 if(inside){kind="in"+ch;mask=ch==="W"?mwMask(M,x,y,function(q){return q==="W";}):mwMask(M,x,y,function(q){return q!=="W";});}
 else if(ch==="="){mask=mwMask(M,x,y,MW_ISPATH);}
 else if(ch==="D"){kind="."}
 else if(ch==="~"){mask=mwMask(M,x,y,MW_ISWATER);}
 else if(ch==="w"){mask=mwMask(M,x,y,MW_ISWATER)|(mwMask(M,x,y,MW_ISSEA)<<4);}
 else if("TRSFY#".indexOf(ch)>=0)kind=".";
 const k="g|"+kind+"|"+v+"|"+mask+"|"+(night?1:0)+"|"+s;let c=MW.cache[k];if(c)return c;
 c=document.createElement("canvas");c.width=c.height=s;const g=c.getContext("2d");
 if(inside){if(ch==="W"){if(!(mask&4)){const wg=g.createLinearGradient(0,0,0,s);wg.addColorStop(0,"#FBF3E6");wg.addColorStop(1,"#EADBC3");g.fillStyle=wg;g.fillRect(0,0,s,s);g.fillStyle="rgba(214,170,120,.18)";for(let i=0;i<4;i++)g.fillRect(s*(.1+i*.25),s*.22,s*.06,s*.6);
    g.fillStyle="#8B5E3C";g.fillRect(0,s*.8,s,s*.2);g.fillStyle="#A87550";g.fillRect(0,s*.8,s,s*.05);g.fillStyle="#7A5236";g.fillRect(0,0,s,s*.2);g.fillStyle="rgba(255,255,255,.18)";g.fillRect(0,s*.02,s,s*.04);g.fillStyle="rgba(0,0,0,.18)";g.fillRect(0,s*.2,s,s*.05);}
   else{g.fillStyle="#6E4A30";g.fillRect(0,0,s,s);g.fillStyle="#8A6146";g.fillRect(s*.06,s*.06,s*.88,s*.88);g.fillStyle="rgba(255,255,255,.1)";g.fillRect(s*.06,s*.06,s*.88,s*.06);}}
  else{if(ch==="#"||ch==="D")mwGrass(g,s,v,0,1);else mwDrawTile(g,ch,s,v,0,1);
   const ao=function(x0,y0,x1,y1){const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,"rgba(60,30,10,.32)");gr.addColorStop(1,"rgba(60,30,10,0)");g.fillStyle=gr;g.fillRect(0,0,s,s);};
   if(ch!=="K"&&ch!=="m"){if(!(mask&1))ao(0,0,0,s*.35);if(!(mask&8))ao(0,0,s*.25,0);if(!(mask&2))ao(s,0,s*.75,0);}}}
 else if(kind==="="){mwSoil(g,s,v,night);const L=!(mask&8),R=!(mask&2),T=!(mask&1),B=!(mask&4),e=s*.1,rad=s*.38;
  const shape=function(e2){mwRR4(g,L?e2:0,T?e2:0,s-(L?e2:0)-(R?e2:0),s-(T?e2:0)-(B?e2:0),[(T&&L)?rad:0,(T&&R)?rad:0,(B&&R)?rad:0,(B&&L)?rad:0]);};
  g.fillStyle=night?"#4A5568":"#D9BB79";shape(e);g.fill();g.fillStyle=night?"#5B6478":"#F0DA9E";shape(e+s*.045);g.fill();
  for(let i=0;i<4;i++){const h=mwHash(v*5+i,i+9),px=s*(.2+(h%60)/100),py=s*(.2+((h>>6)%60)/100);g.fillStyle=night?"rgba(255,255,255,.07)":(i%2?"rgba(160,120,60,.28)":"rgba(255,255,255,.45)");g.beginPath();g.ellipse(px,py,s*.035,s*.022,0,0,Math.PI*2);g.fill();}}
 else if(kind==="~"){mwSoil(g,s,v,night);const L=!(mask&8),Rr=!(mask&2),T=!(mask&1),B=!(mask&4),rad=s*.42;
  const shape=function(e2){mwRR4(g,L?e2:0,T?e2:0,s-(L?e2:0)-(Rr?e2:0),s-(T?e2:0)-(B?e2:0),[(T&&L)?rad:0,(T&&Rr)?rad:0,(B&&Rr)?rad:0,(B&&L)?rad:0]);};
  g.fillStyle=night?"#5B6478":"#E9CF8E";shape(s*.04);g.fill();g.fillStyle=night?"#6B7280":"#F5E2AE";shape(s*.08);g.fill();
  g.fillStyle=night?"#1D4A7A":"#5CC4EE";shape(s*.15);g.fill();g.fillStyle=night?"#163A6B":"#2F9BE3";shape(s*.22);g.fill();
  const gr=g.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.75);gr.addColorStop(0,night?"rgba(60,110,200,.22)":"rgba(140,220,255,.25)");gr.addColorStop(1,"rgba(0,40,90,0)");g.fillStyle=gr;shape(s*.22);g.fill();}
 else if(kind==="w"){const land=(~mask)&15;g.fillStyle=night?"#2A5F86":"#6CCFF2";g.fillRect(0,0,s,s);
  for(let i=0;i<3;i++){const h=mwHash(v+i,i*5);g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.ellipse(s*(.2+(h%60)/100),s*(.2+((h>>8)%60)/100),s*.14,s*.06,0,0,Math.PI*2);g.fill();}
  const sea=mask>>4,dc=night?"22,58,107":"47,155,227";[[1,0,0,0,s*.6],[4,0,s,0,s*.4],[2,s,0,s*.4,0],[8,0,0,s*.6,0]].forEach(function(b){if(!(sea&b[0]))return;const gr=g.createLinearGradient(b[1],b[2],b[3],b[4]);gr.addColorStop(0,"rgba("+dc+",.85)");gr.addColorStop(1,"rgba("+dc+",0)");g.fillStyle=gr;g.fillRect(0,0,s,s);});
  [[1,0,0,s,s*.32,0,0,0,s*.32],[4,0,s*.68,s,s*.32,0,s,0,s*.68],[2,s*.68,0,s*.32,s,s,0,s*.68,0],[8,0,0,s*.32,s,0,0,s*.32,0]].forEach(function(b){if(!(land&b[0]))return;const gr=g.createLinearGradient(b[5],b[6],b[7],b[8]);gr.addColorStop(0,night?"#6B7280":"#F2DCA0");gr.addColorStop(1,night?"rgba(107,114,128,0)":"rgba(242,220,160,0)");g.fillStyle=gr;g.fillRect(b[1],b[2],b[3],b[4]);});}
 else if(kind===","){mwSoil(g,s,v,night);const gr=g.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.5);gr.addColorStop(0,night?"rgba(0,40,30,.25)":"rgba(40,120,40,.22)");gr.addColorStop(1,"rgba(40,120,40,0)");g.fillStyle=gr;g.fillRect(0,0,s,s);}
 else if(kind==="p"){mwSoil(g,s,v,1);const gr=g.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.62);gr.addColorStop(0,"rgba(167,139,250,.32)");gr.addColorStop(1,"rgba(167,139,250,0)");g.fillStyle=gr;g.fillRect(0,0,s,s);}
 else if(kind==="*"){mwSoil(g,s,v,1);const gr=g.createRadialGradient(s*.5,s*.5,0,s*.5,s*.5,s*.62);gr.addColorStop(0,"rgba(30,40,110,.6)");gr.addColorStop(1,"rgba(30,40,110,0)");g.fillStyle=gr;g.fillRect(0,0,s,s);}
 else{mwSoil(g,s,v,night);
  if(ch==="f"){[[.25,.3,"#F472B6"],[.68,.42,"#FDE047"],[.4,.72,"#FFFFFF"],[.78,.8,"#FB7185"]].forEach(function(f,i){const fx=s*f[0],fy=s*f[1];g.strokeStyle="#3F9D3A";g.lineWidth=s*.02;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx,fy+s*.08);g.stroke();for(let q=0;q<5;q++){const a=q*Math.PI*2/5+i;const pg=g.createRadialGradient(fx+Math.cos(a)*s*.045,fy+Math.sin(a)*s*.045,0,fx+Math.cos(a)*s*.045,fy+Math.sin(a)*s*.045,s*.045);pg.addColorStop(0,"#fff");pg.addColorStop(1,f[2]);g.fillStyle=pg;g.beginPath();g.arc(fx+Math.cos(a)*s*.045,fy+Math.sin(a)*s*.045,s*.042,0,Math.PI*2);g.fill();}mwCirc(g,fx,fy,s*.028,"#F59E0B");});}}
 MW.cache[k]=c;return c;}

/* --- lo que se mueve en el suelo: olas, espuma, hierba con viento, cristales y estrellas --- */
function mwAnimTile(g,M,ch,x,y,px,py,s,t){
 if(ch==="~"){const mask=mwMask(M,x,y,MW_ISWATER);g.save();g.beginPath();g.rect(px,py,s,s);g.clip();
  g.strokeStyle="rgba(255,255,255,.38)";g.lineWidth=s*.028;g.lineCap="round";for(let i=0;i<2;i++){if(mask!==15&&i===0)continue;const ph=t*1.6+x*.9+y*1.7+i*2.1,ox=px+s*(.18+.45*i)+Math.sin(ph)*s*.08,oy=py+s*(.3+.4*i)+Math.cos(ph*.7)*s*.04;g.beginPath();g.moveTo(ox,oy);g.quadraticCurveTo(ox+s*.08,oy-s*.06,ox+s*.17,oy);g.stroke();}
  const sp=(Math.sin(t*3+x*2.3+y*1.1)+1)/2;if(sp>.92){g.fillStyle="rgba(255,255,255,"+((sp-.92)*10)+")";g.beginPath();g.arc(px+s*.62,py+s*.4,s*.035,0,Math.PI*2);g.fill();}
  const a=.45+.3*Math.sin(t*2.2+x*.7+y*.5);g.strokeStyle="rgba(255,255,255,"+a+")";g.lineWidth=s*.04;mwEdges(g,px,py,s,mask,s*.17+Math.sin(t*2+x+y)*s*.015,s*.42);g.restore();return;}
 if(ch==="w"){g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=s*.022;for(let i=0;i<2;i++){const ph=t*1.2+x*1.3+y*.7+i*3;g.beginPath();g.ellipse(px+s*(.3+.4*i)+Math.sin(ph)*s*.05,py+s*(.35+.3*i),s*(.12+Math.sin(ph*1.3)*.03),s*.04,0,0,Math.PI*2);g.stroke();}return;}
 if(ch===","){const night=!!M.night,w=Math.sin(t*1.8-x*.55-y*.3)*s*.07,c1=night?"#2F7A5C":"#3E9B3C",c2=night?"#3E8F6D":"#5DBE4C",c3=night?"#57A983":"#86D96A";
  [[.18,.5,c1],[.5,.38,c2],[.82,.52,c1],[.32,.85,c2],[.68,.8,c3],[.5,.98,c1]].forEach(function(b,i){const bx=px+s*b[0],by=py+s*b[1],h=s*(.3+((mwHash(x+i,y)%10)/60));g.fillStyle=b[2];g.beginPath();g.moveTo(bx-s*.1,by);g.quadraticCurveTo(bx-s*.06+w*.4,by-h*.6,bx+w,by-h);g.quadraticCurveTo(bx+s*.02+w*.5,by-h*.45,bx+s*.1,by);g.closePath();g.fill();});return;}
 if(ch==="*"){[[.3,.3,1],[.7,.55,.7],[.45,.78,.8]].forEach(function(p,i){const tw=.55+.45*Math.sin(t*3+x*1.7+y+i*2),sx=px+s*p[0],sy=py+s*p[1],r=s*.075*p[2]*(.8+tw*.3);g.globalAlpha=tw;g.fillStyle="#FDE68A";g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4+t*.4,rr=k%2?r*.38:r;g.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}g.closePath();g.fill();g.globalAlpha=1;});return;}}

/* --- cosas con volumen (árboles, rocas, letreros, cristales…): se ordenan con los personajes --- */
function mwTree(g,px,py,s,t,x,y,night,border){const sw=Math.sin(t*1.3+x*.8+y*.5)*s*.025,R=border?s*.62:s*.5,cx=px+s*.5,cy=py+s*(border?.36:.38);
 g.fillStyle="#7A4A24";mwRR(g,px+s*.42,py+s*.5,s*.16,s*.42,s*.06);g.fill();g.fillStyle="rgba(0,0,0,.18)";g.fillRect(px+s*.5,py+s*.5,s*.08,s*.42);
 const C=night?["#14403A","#1F5B4E","#2E7A63","#5BA68C"]:["#1F7A33","#2F9A41","#4DB653","#9BE07F"];
 const bump=function(dx,dy,r,c){mwCirc(g,cx+dx+sw,cy+dy,r,c);};
 bump(0,R*.12,R,C[0]);bump(-R*.38,-R*.02,R*.62,C[1]);bump(R*.36,-R*.12,R*.6,C[1]);bump(0,-R*.4,R*.6,C[1]);bump(-R*.28,-R*.34,R*.36,C[2]);bump(R*.2,-R*.48,R*.3,C[2]);
 g.fillStyle=C[3];g.globalAlpha=.55;g.beginPath();g.ellipse(cx-R*.32+sw,cy-R*.5,R*.16,R*.09,-.6,0,Math.PI*2);g.fill();g.globalAlpha=1;
 if(!night&&mwHash(x,y)%4===0){mwCirc(g,cx+R*.3+sw,cy+R*.05,s*.04,"#F87171");mwCirc(g,cx-R*.15+sw,cy+R*.28,s*.04,"#FB923C");}}
function mwShadow(g,cx,cy,rx,ry,a){g.fillStyle="rgba(10,30,20,"+(a||.22)+")";g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);g.fill();}
function mwProp(g,M,ch,x,y,px,py,s,t){const night=!!M.night;
 if(ch==="T"){const border=x===0||y===0||x===M.rows[0].length-1||y===M.rows.length-1||mwN(M,x-1,y)==="T"&&mwN(M,x+1,y)==="T";return mwTree(g,px,py,s,t,x,y,night,border);}
 if(ch==="R"){const gr=g.createLinearGradient(px,py+s*.3,px,py+s*.85);gr.addColorStop(0,"#CBD5E1");gr.addColorStop(1,"#64748B");g.fillStyle=gr;g.beginPath();g.moveTo(px+s*.14,py+s*.8);g.quadraticCurveTo(px+s*.1,py+s*.42,px+s*.4,py+s*.3);g.quadraticCurveTo(px+s*.72,py+s*.22,px+s*.86,py+s*.55);g.quadraticCurveTo(px+s*.92,py+s*.82,px+s*.7,py+s*.84);g.closePath();g.fill();g.fillStyle="rgba(255,255,255,.45)";g.beginPath();g.ellipse(px+s*.38,py+s*.42,s*.12,s*.05,-.4,0,Math.PI*2);g.fill();
  g.fillStyle="#4ADE80";g.beginPath();g.ellipse(px+s*.66,py+s*.36,s*.1,s*.04,.3,0,Math.PI*2);g.fill();return;}
 if(ch==="S"){g.fillStyle="#7A4A24";mwRR(g,px+s*.45,py+s*.48,s*.1,s*.42,s*.03);g.fill();const gr=g.createLinearGradient(px,py+s*.16,px,py+s*.56);gr.addColorStop(0,"#F3C27E");gr.addColorStop(1,"#C68642");g.fillStyle=gr;mwRR(g,px+s*.1,py+s*.16,s*.8,s*.4,s*.08);g.fill();g.strokeStyle="#8B5A2B";g.lineWidth=s*.03;g.stroke();
  g.fillStyle="#7C4A1E";g.fillRect(px+s*.24,py+s*.28,s*.52,s*.04);g.fillRect(px+s*.24,py+s*.38,s*.38,s*.04);g.fillRect(px+s*.24,py+s*.46,s*.44,s*.03);return;}
 if(ch==="F"){g.fillStyle="#B9824A";g.fillRect(px,py+s*.42,s,s*.09);g.fillRect(px,py+s*.64,s,s*.09);[.16,.76].forEach(function(f){const gr=g.createLinearGradient(px+s*f,0,px+s*(f+.12),0);gr.addColorStop(0,"#F0B878");gr.addColorStop(1,"#B97A40");g.fillStyle=gr;mwRR(g,px+s*f,py+s*.26,s*.12,s*.6,s*.04);g.fill();});return;}
 if(ch==="Y"){g.strokeStyle="#334155";g.lineWidth=s*.05;g.lineCap="round";g.beginPath();g.moveTo(px+s*.5,py+s*.5);g.lineTo(px+s*.28,py+s*.9);g.moveTo(px+s*.5,py+s*.5);g.lineTo(px+s*.72,py+s*.9);g.moveTo(px+s*.5,py+s*.5);g.lineTo(px+s*.5,py+s*.9);g.stroke();
  g.save();g.translate(px+s*.5,py+s*.42);g.rotate(-.6+Math.sin(t*.5)*.08);const gr=g.createLinearGradient(0,-s*.1,0,s*.1);gr.addColorStop(0,"#F8FAFC");gr.addColorStop(1,"#94A3B8");g.fillStyle=gr;mwRR(g,-s*.34,-s*.1,s*.68,s*.2,s*.09);g.fill();g.fillStyle="#6366F1";g.fillRect(s*.2,-s*.11,s*.1,s*.22);mwCirc(g,s*.33,0,s*.08,"#A5B4FC");g.restore();return;}
 if(ch==="p"){[[.28,.62,.24],[.68,.52,.3],[.5,.92,.2]].forEach(function(c,i){const cx=px+s*c[0],cy=py+s*c[1],h=s*c[2]*(1+Math.sin(t*2+x+y+i)*.04);const gr=g.createLinearGradient(cx-h*.4,cy-h,cx+h*.4,cy);gr.addColorStop(0,"#F5F3FF");gr.addColorStop(.45,"#C4B5FD");gr.addColorStop(1,"#6D28D9");g.fillStyle=gr;g.beginPath();g.moveTo(cx,cy-h);g.lineTo(cx+h*.36,cy-h*.38);g.lineTo(cx+h*.22,cy+h*.1);g.lineTo(cx-h*.22,cy+h*.1);g.lineTo(cx-h*.36,cy-h*.38);g.closePath();g.fill();g.fillStyle="rgba(255,255,255,.6)";g.beginPath();g.moveTo(cx,cy-h);g.lineTo(cx-h*.12,cy-h*.38);g.lineTo(cx,cy);g.closePath();g.fill();});return;}}
function mwHasShadow(ch){return "TRSYp".indexOf(ch)>=0;}

/* --- edificios con volumen, luz en las ventanas de noche y humo en la chimenea --- */
/* v13.18: los edificios se dibujan más altos (E) que su huella en el mapa, para que queden a escala de los personajes 3D.
   La huella (#, D) no cambia: caminos, choques y entradas siguen iguales. */
const MW_BLD_E=.95;
function mwBld2(g,b,s,t,night){const E=s*MW_BLD_E,x=b.x*s,y=b.y*s-E,w=b.w*s,h=b.h*s+E,K={casa:["#FFF4E0","#F06A4F","#B83D2C","#E8D3B0"],obs:["#EEF2FF","#5B5BF0","#3730A3","#D6DBF5"],centro:["#FFF1F5","#F0559A","#BE185D","#F3D3E0"],tienda:["#FFFBEA","#22B455","#15803D","#EFE3B5"],torre:["#E6F6FF","#18A4E8","#0369A1","#C9E6F5"]}[b.k];
 const top=y+s*.95,wallH=h-s*1.0;
 g.fillStyle="rgba(10,30,25,.22)";g.beginPath();g.moveTo(x+s*.15,y+h-s*.05);g.lineTo(x+w+s*.35,y+h-s*.05);g.lineTo(x+w+s*.55,y+h-s*.45);g.lineTo(x+w+s*.2,y+h-s*.45);g.closePath();g.fill();mwShadow(g,x+w/2,y+h-s*.02,w*.55,s*.16,.2);
 const wg=g.createLinearGradient(0,top,0,top+wallH);wg.addColorStop(0,K[0]);wg.addColorStop(1,K[3]);g.fillStyle=wg;mwRR(g,x+s*.08,top,w-s*.16,wallH,s*.1);g.fill();
 g.fillStyle="rgba(0,0,0,.08)";g.fillRect(x+s*.08,top+wallH-s*.18,w-s*.16,s*.18);g.fillStyle="rgba(0,0,0,.12)";g.fillRect(x+s*.08,top,w-s*.16,s*.14);
 if(b.k==="obs"){const dg=g.createLinearGradient(x,y,x+w,y+s);dg.addColorStop(0,"#A5B4FC");dg.addColorStop(.5,K[1]);dg.addColorStop(1,K[2]);g.fillStyle=dg;g.beginPath();g.ellipse(x+w/2,y+s*1.02,w*.52,s*1.05,0,Math.PI,0);g.fill();
  g.strokeStyle="rgba(255,255,255,.25)";g.lineWidth=s*.03;for(let i=1;i<4;i++){g.beginPath();g.ellipse(x+w/2,y+s*1.02,w*.52*i/4,s*1.05,0,Math.PI,0);g.stroke();}
  g.fillStyle="#1E1B4B";g.fillRect(x+w*.56,y+s*.05,s*.32,s*.7);g.fillStyle="rgba(255,255,255,.4)";g.beginPath();g.ellipse(x+w*.33,y+s*.55,w*.1,s*.28,-.5,0,Math.PI*2);g.fill();}
 else if(b.k==="torre"){const rg=g.createLinearGradient(x,y-s*.6,x+w,y+s);rg.addColorStop(0,"#7DD3FC");rg.addColorStop(1,K[2]);g.fillStyle=rg;g.beginPath();g.moveTo(x-s*.1,y+s*1.08);g.lineTo(x+w/2,y-s*.6);g.lineTo(x+w+s*.1,y+s*1.08);g.closePath();g.fill();g.fillStyle="rgba(255,255,255,.2)";g.beginPath();g.moveTo(x+w/2,y-s*.6);g.lineTo(x-s*.1,y+s*1.08);g.lineTo(x+w*.3,y+s*1.08);g.closePath();g.fill();
  const cx=x+w/2,cy=y-s*.42,r=s*.34*(1+Math.sin(t*3)*.06);g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(cx,cy,0,cx,cy,r*2.6);gl.addColorStop(0,"rgba(253,230,138,.7)");gl.addColorStop(1,"rgba(253,230,138,0)");g.fillStyle=gl;g.beginPath();g.arc(cx,cy,r*2.6,0,Math.PI*2);g.fill();g.restore();
  g.fillStyle="#FDE047";g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+t*.6,rr=i%2?r*.45:r;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fill();}
 else{const rg=g.createLinearGradient(0,y,0,y+s*1.1);rg.addColorStop(0,mwShade(K[1],.25));rg.addColorStop(1,K[2]);g.fillStyle=rg;mwRR(g,x-s*.12,y+s*.02,w+s*.24,s*1.06,s*.24);g.fill();
  g.strokeStyle="rgba(0,0,0,.12)";g.lineWidth=s*.025;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x-s*.05,y+s*.02+i*s*.26);g.lineTo(x+w+s*.05,y+s*.02+i*s*.26);g.stroke();}
  g.fillStyle="rgba(255,255,255,.28)";mwRR(g,x,y+s*.08,w,s*.12,s*.06);g.fill();g.fillStyle=K[2];g.fillRect(x-s*.12,y+s*.96,w+s*.24,s*.12);
  if(b.k==="casa"){g.fillStyle="#9A3412";g.fillRect(x+w*.72,y-s*.28,s*.3,s*.5);g.fillStyle="#7C2D12";g.fillRect(x+w*.7,y-s*.32,s*.34,s*.1);}
  if(b.k==="tienda"){for(let i=0;i<b.w*2;i++){g.fillStyle=i%2?"#FFFFFF":K[1];g.beginPath();g.moveTo(x+i*s/2,y+s*1.06);g.lineTo(x+(i+1)*s/2,y+s*1.06);g.lineTo(x+(i+1)*s/2,y+s*1.3);g.quadraticCurveTo(x+(i+.5)*s/2,y+s*1.45,x+i*s/2,y+s*1.3);g.closePath();g.fill();}
   g.fillStyle="#FFFBEA";mwRR(g,x+w*.18,y+s*.26,w*.64,s*.42,s*.12);g.fill();g.fillStyle="#15803D";g.font="800 "+Math.round(s*.24)+"px Fredoka,Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("La Canasta",x+w/2,y+s*.48);}
  if(b.k==="centro"){g.fillStyle="#FFFFFF";mwCirc(g,x+w/2,y+s*.5,s*.3,"#FFFFFF");g.fillStyle=K[1];const cx=x+w/2,cy=y+s*.52;g.beginPath();g.moveTo(cx,cy+s*.16);g.bezierCurveTo(cx-s*.3,cy-s*.06,cx-s*.12,cy-s*.26,cx,cy-s*.09);g.bezierCurveTo(cx+s*.12,cy-s*.26,cx+s*.3,cy-s*.06,cx,cy+s*.16);g.fill();}}
 const dx=Object.keys(MW.M.doors||{}).map(function(k){return k.split(",").map(Number);}).find(function(p){return p[0]>=b.x&&p[0]<b.x+b.w&&p[1]>=b.y&&p[1]<b.y+b.h;});
/* ventanas: dos pisos; abajo no hay ventana en la columna de la puerta */
 const win=function(wx,wy,ww,wh){g.fillStyle="#FFFFFF";mwRR(g,wx-s*.05,wy-s*.05,ww+s*.1,wh+s*.1,s*.1);g.fill();
  if(night){g.fillStyle="#FCD34D";mwRR(g,wx,wy,ww,wh,s*.08);g.fill();g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(wx+ww/2,wy+wh/2,0,wx+ww/2,wy+wh/2,s*.9);gl.addColorStop(0,"rgba(253,200,90,.45)");gl.addColorStop(1,"rgba(253,200,90,0)");g.fillStyle=gl;g.fillRect(wx-s*.6,wy-s*.6,ww+s*1.2,wh+s*1.2);g.restore();}
  else{const gg=g.createLinearGradient(wx,wy,wx+ww,wy+wh);gg.addColorStop(0,"#BAE6FD");gg.addColorStop(1,"#38BDF8");g.fillStyle=gg;mwRR(g,wx,wy,ww,wh,s*.08);g.fill();g.fillStyle="rgba(255,255,255,.7)";g.beginPath();g.moveTo(wx+ww*.1,wy+wh*.85);g.lineTo(wx+ww*.38,wy+wh*.08);g.lineTo(wx+ww*.54,wy+wh*.08);g.lineTo(wx+ww*.26,wy+wh*.85);g.closePath();g.fill();}
  g.fillStyle="rgba(255,255,255,.9)";g.fillRect(wx+ww/2-s*.02,wy,s*.04,wh);g.fillRect(wx,wy+wh*.45,ww,s*.04);
  g.fillStyle=K[2];mwRR(g,wx-s*.08,wy+wh+s*.02,ww+s*.16,s*.08,s*.03);g.fill();};
 const floors=b.k==="torre"||b.k==="obs"?1:2;
 for(let i=0;i<b.w;i++){const wx=x+i*s;if(i===0&&b.w>4)continue;
  if(!(dx&&b.x+i===dx[0]))win(wx+s*.24,y+h-s*1.52,s*.52,s*.58);
  if(floors===2&&(b.k!=="tienda"))win(wx+s*.26,y+h-s*2.42,s*.48,s*.5);}
 if(dx){const ddx=dx[0]*s,ddy=dx[1]*s;g.fillStyle="rgba(0,0,0,.18)";mwRR(g,ddx+s*.08,ddy-s*.46,s*.84,s*1.48,s*.38);g.fill();
  g.fillStyle=K[2];mwRR(g,ddx+s*.04,ddy-s*.56,s*.92,s*.16,s*.06);g.fill();g.fillStyle="rgba(255,255,255,.3)";g.fillRect(ddx+s*.08,ddy-s*.54,s*.84,s*.04);
  const dg=g.createLinearGradient(ddx,ddy,ddx+s,ddy);dg.addColorStop(0,"#9A5B2B");dg.addColorStop(1,"#6B3A17");g.fillStyle=dg;mwRR(g,ddx+s*.14,ddy-s*.38,s*.72,s*1.38,s*.34);g.fill();
  g.strokeStyle="rgba(0,0,0,.22)";g.lineWidth=s*.025;g.beginPath();g.moveTo(ddx+s*.5,ddy-s*.3);g.lineTo(ddx+s*.5,ddy+s*.98);g.stroke();
  g.strokeStyle="rgba(255,255,255,.14)";g.lineWidth=s*.02;mwRR(g,ddx+s*.21,ddy-s*.18,s*.22,s*.5,s*.06);g.stroke();mwRR(g,ddx+s*.57,ddy-s*.18,s*.22,s*.5,s*.06);g.stroke();
  mwCirc(g,ddx+s*.62,ddy+s*.42,s*.05,"#FDE68A");mwCirc(g,ddx+s*.38,ddy+s*.42,s*.05,"#FDE68A");
  g.fillStyle="rgba(120,80,40,.5)";mwRR(g,ddx+s*.16,ddy+s*.93,s*.68,s*.1,s*.04);g.fill();
  if(night){g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(ddx+s*.5,ddy-s*.2,0,ddx+s*.5,ddy-s*.2,s*.9);gl.addColorStop(0,"rgba(253,224,140,.55)");gl.addColorStop(1,"rgba(253,224,140,0)");g.fillStyle=gl;g.fillRect(ddx-s*.4,ddy-s*.6,s*1.8,s*1.6);g.restore();}}}

/* --- personajes: cabezones redondos con luz, contorno suave y animación al caminar y respirar --- */
/* v13.19: tienda de estilo en La Canasta (mwStyle): ropa, peinado, gafas y mochila del héroe, probados en 3D.
   v13.18: personajes un poco más pequeños (1,34 casillas) para que queden a escala con casas y puertas; los animales salvajes también son 3D.
   v13.17: personajes en 3D (js/isla3d.js). Si el aparato no tiene WebGL o todavía no carga, se dibujan como antes. */
function mw3(){return window.ISLA3D&&window.ISLA3D.ready?window.ISLA3D:null;}
function mwPerson3(g,x,y,s,d,step,key,L,t){const I3=mw3();
 if(I3){const fr=step||0;if(I3.cached(key,L,d,fr)||MWX.b3-->0){const c=I3.sprite(key,L,d,fr);if(c){t=t||0;const bob=step?-Math.abs(Math.sin(t*14))*s*.03:Math.sin(t*3.2+(x+y)*.01)*s*.012,cr=I3.hasCreature(key),H=s*(cr?1.05:1.34);
  mwShadow(g,x+s*.5,y+s*.9,s*(cr?.3:.25),s*.08,.26);g.drawImage(c,x+s*.5-H/2,y+s*.97-H*.98+bob,H,H);return;}}}
 mwPerson(g,x,y,s,d,step,L&&L.cap==="none"?Object.assign({},L,{cap:null}):L,t);}
function mw3Art(id,sz,fb,ry){const I3=mw3();if(I3&&I3.hasCreature(id))return '<canvas class="mw3d" width="'+sz*2+'" height="'+sz*2+'" style="width:'+sz+'px;height:'+sz+'px" data-k="'+esc(id)+'" data-ry="'+(ry||0)+'"></canvas>';return fb;}
function mw3Live(){const I3=mw3();if(!I3)return;document.querySelectorAll("canvas.mw3d:not([data-on])").forEach(function(c){c.setAttribute("data-on","1");I3.live(c,c.dataset.k,null,{ry:+c.dataset.ry||0});});}
function mwPerson(g,x,y,s,d,step,L,t){t=t||0;const bob=step?-Math.abs(Math.sin(t*14))*s*.03:Math.sin(t*3.2+(x+y)*.01)*s*.012,sw=step===1?1:step===2?-1:0;
 mwShadow(g,x+s*.5,y+s*.9,s*.24,s*.075,.24);y+=bob;
 if(L.owl){const og=g.createRadialGradient(x+s*.42,y+s*.45,0,x+s*.5,y+s*.58,s*.34);og.addColorStop(0,"#C2763A");og.addColorStop(1,"#7C3A10");g.fillStyle=og;g.beginPath();g.ellipse(x+s*.5,y+s*.58,s*.29,s*.33,0,0,Math.PI*2);g.fill();
  g.fillStyle="#FDE68A";g.beginPath();g.ellipse(x+s*.5,y+s*.68,s*.16,s*.19,0,0,Math.PI*2);g.fill();g.strokeStyle="rgba(146,64,14,.4)";g.lineWidth=s*.02;for(let i=0;i<3;i++){g.beginPath();g.arc(x+s*.5,y+s*(.6+i*.06),s*.08,.3,Math.PI-.3);g.stroke();}
  const blink=(t%4)>3.85;[[.39,1],[.61,1]].forEach(function(e){mwCirc(g,x+s*e[0],y+s*.44,s*.11,"#FFF");if(blink){g.fillStyle="#7C3A10";g.fillRect(x+s*e[0]-s*.1,y+s*.43,s*.2,s*.03);}else{mwCirc(g,x+s*e[0],y+s*.45,s*.055,"#111827");mwCirc(g,x+s*e[0]+s*.02,y+s*.43,s*.018,"#FFF");}});
  g.fillStyle="#F59E0B";g.beginPath();g.moveTo(x+s*.46,y+s*.52);g.lineTo(x+s*.54,y+s*.52);g.lineTo(x+s*.5,y+s*.61);g.fill();g.fillStyle="#5B260B";g.beginPath();g.moveTo(x+s*.25,y+s*.33);g.lineTo(x+s*.33,y+s*.18);g.lineTo(x+s*.41,y+s*.32);g.moveTo(x+s*.59,y+s*.32);g.lineTo(x+s*.67,y+s*.18);g.lineTo(x+s*.75,y+s*.33);g.fill();return;}
 const lg=s*.045*sw,ol="rgba(30,20,50,.35)";
 g.fillStyle="#1E293B";mwRR(g,x+s*.38,y+s*.7+lg,s*.1,s*.19-Math.max(0,lg),s*.045);g.fill();mwRR(g,x+s*.52,y+s*.7-lg,s*.1,s*.19-Math.max(0,-lg),s*.045);g.fill();
 if(L.pack&&d!==2){const pg=g.createLinearGradient(0,y+s*.5,0,y+s*.76);pg.addColorStop(0,"#FBBF24");pg.addColorStop(1,"#D97706");g.fillStyle=pg;mwRR(g,x+(d===1?s*.23:d===3?s*.61:s*.32),y+s*.49,d===0?s*.36:s*.16,s*.26,s*.07);g.fill();}
 const sg=g.createLinearGradient(0,y+s*.5,0,y+s*.78);sg.addColorStop(0,mwShade(L.shirt,.2));sg.addColorStop(1,mwShade(L.shirt,-.18));g.fillStyle=sg;g.strokeStyle=ol;g.lineWidth=s*.018;
 if(L.dress){g.beginPath();g.moveTo(x+s*.36,y+s*.5);g.lineTo(x+s*.64,y+s*.5);g.lineTo(x+s*.73,y+s*.77);g.quadraticCurveTo(x+s*.5,y+s*.82,x+s*.27,y+s*.77);g.closePath();g.fill();g.stroke();}else{mwRR(g,x+s*.33,y+s*.5,s*.34,s*.27,s*.11);g.fill();g.stroke();}
 const arm=d%2?0:s*.03*sw;g.fillStyle=mwShade(L.shirt,-.05);mwRR(g,x+s*.26,y+s*.53+arm,s*.09,s*.17,s*.045);g.fill();mwRR(g,x+s*.65,y+s*.53-arm,s*.09,s*.17,s*.045);g.fill();mwCirc(g,x+s*.305,y+s*.7+arm,s*.035,L.skin);mwCirc(g,x+s*.695,y+s*.7-arm,s*.035,L.skin);
 if(L.coat){g.fillStyle="#FFFFFF";g.fillRect(x+s*.34,y+s*.52,s*.06,s*.24);g.fillRect(x+s*.6,y+s*.52,s*.06,s*.24);}
 if(L.apron){g.fillStyle="#FDE68A";mwRR(g,x+s*.41,y+s*.56,s*.18,s*.2,s*.04);g.fill();}
 const hx=x+s*.5,hy=y+s*.35,hr=s*.21,hg=g.createRadialGradient(hx-hr*.35,hy-hr*.3,0,hx,hy,hr*1.1);hg.addColorStop(0,mwShade(L.skin,.25));hg.addColorStop(1,mwShade(L.skin,-.08));g.fillStyle=hg;g.beginPath();g.arc(hx,hy,hr,0,Math.PI*2);g.fill();g.strokeStyle=ol;g.stroke();
 const hgc=g.createLinearGradient(0,hy-hr,0,hy);hgc.addColorStop(0,mwShade(L.hair,.25));hgc.addColorStop(1,L.hair);g.fillStyle=hgc;g.beginPath();if(d===0)g.arc(hx,hy,hr*1.03,0,Math.PI*2);else{g.arc(hx,hy-hr*.1,hr*1.04,Math.PI*1.0,Math.PI*2.0);g.quadraticCurveTo(hx+hr*.6,hy-hr*.25,hx+hr*.1,hy-hr*.35);g.quadraticCurveTo(hx-hr*.5,hy-hr*.2,hx-hr*1.04,hy-hr*.1);}g.fill();
 if(L.cap){const cg=g.createLinearGradient(0,hy-hr*1.2,0,hy);cg.addColorStop(0,mwShade(L.cap,.3));cg.addColorStop(1,mwShade(L.cap,-.1));g.fillStyle=cg;g.beginPath();g.arc(hx,hy-hr*.16,hr*1.07,Math.PI,0);g.fill();g.fillStyle=mwShade(L.cap,-.2);mwRR(g,d===3?hx-hr*1.55:d===1?hx-hr*.05:hx-hr*.95,hy-hr*.3,d%2?hr*1.6:hr*1.9,hr*.27,hr*.12);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(hx-hr*.35,hy-hr*.75,hr*.28,hr*.12,-.4,0,Math.PI*2);g.fill();}
 else{g.fillStyle="rgba(255,255,255,.25)";g.beginPath();g.ellipse(hx-hr*.35,hy-hr*.7,hr*.3,hr*.12,-.4,0,Math.PI*2);g.fill();}
 if(d!==0){const blink=((t+x*.003)%3.5)>3.38,ex=d===1?[.12,.56]:d===3?[-.56,-.12]:[-.42,.42];ex.forEach(function(e){if(blink){g.fillStyle="#1F2937";g.fillRect(hx+e*hr-hr*.12,hy+hr*.12,hr*.24,hr*.05);}else{mwCirc(g,hx+e*hr,hy+hr*.14,hr*.13,"#1F2937");mwCirc(g,hx+e*hr+hr*.04,hy+hr*.08,hr*.045,"#FFFFFF");}});
  if(d===2){g.fillStyle="rgba(244,114,182,.5)";mwCirc(g,hx-hr*.62,hy+hr*.44,hr*.15,g.fillStyle);mwCirc(g,hx+hr*.62,hy+hr*.44,hr*.15,g.fillStyle);g.strokeStyle="#7C2D12";g.lineWidth=s*.014;g.beginPath();g.arc(hx,hy+hr*.38,hr*.18,.2,Math.PI-.2);g.stroke();}}}

/* --- partículas --- */
function mwPart(o){if(MWX.parts.length>160)MWX.parts.shift();o.t=0;MWX.parts.push(o);}
function mwStepFx(x,y,c){const s=MW.ts,px=x*s+s/2,py=y*s+s*.86;
 if(c===","||c==="*"||c==="p"){for(let i=0;i<5;i++)mwPart({k:"bit",x:px,y:py-s*.2,vx:(Math.random()-.5)*s*2.2,vy:-s*(1.2+Math.random()*1.4),g:s*5,life:.6,r:s*.04,c:c===","?(i%2?"#4CAF50":"#86D96A"):c==="p"?"#C4B5FD":"#FDE68A"});}
 else if(c==="w"){mwPart({k:"ring",x:px,y:py,life:.8,r:s*.1,c:"255,255,255"});for(let i=0;i<4;i++)mwPart({k:"bit",x:px,y:py,vx:(Math.random()-.5)*s*1.6,vy:-s*(1+Math.random()),g:s*5,life:.5,r:s*.03,c:"#E0F7FF"});}
 else if(!MW.M.inside){for(let i=0;i<3;i++)mwPart({k:"dust",x:px+(Math.random()-.5)*s*.3,y:py,vx:(Math.random()-.5)*s*.6,vy:-s*.25,life:.55,r:s*.07,c:c==="="?"222,196,140":"255,255,255"});}}
function mwAmbient(dt,cx,cy,VW,VH){const M=MW.M,s=MW.ts,t=performance.now()/1000;MWX.amb+=dt;if(MWX.amb<.12)return;MWX.amb=0;const r=Math.random();
 if(M.inside){if(r<.35)mwPart({k:"mote",x:cx+Math.random()*VW,y:cy+Math.random()*VH,vx:s*.06,vy:-s*.04,life:4,r:s*.025});return;}
 if(M.night){if(r<.5)mwPart({k:"fly",x:cx+Math.random()*VW,y:cy+Math.random()*VH,vx:(Math.random()-.5)*s*.4,vy:(Math.random()-.5)*s*.4,life:4+Math.random()*3,r:s*.05,c:Math.random()<.5?"253,230,138":"165,243,252",ph:Math.random()*6});
  if(r>.985)mwPart({k:"shoot",x:cx+Math.random()*VW*.6,y:cy+Math.random()*VH*.3,vx:s*9,vy:s*4,life:.7});return;}
 if(MW.m==="pueblo"&&r<.4)mwPart({k:"petal",x:cx-s*.5,y:cy+Math.random()*VH*.8,vx:s*(.9+Math.random()*.6),vy:s*(.25+Math.random()*.3),life:9,r:s*.06,c:Math.random()<.5?"#F9A8D4":"#FFFFFF",ph:Math.random()*6});
 if(MW.m==="sendero"){if(r<.45)mwPart({k:"leaf",x:cx+Math.random()*VW,y:cy-s*.5,vx:s*(.3+Math.random()*.4),vy:s*(.6+Math.random()*.4),life:9,r:s*.08,c:Math.random()<.6?"#65A30D":"#FACC15",ph:Math.random()*6});if(r>.8)mwPart({k:"fly",x:cx+Math.random()*VW,y:cy+Math.random()*VH,vx:(Math.random()-.5)*s*.3,vy:(Math.random()-.5)*s*.3,life:3,r:s*.04,c:"253,250,180",ph:Math.random()*6});}
 if(MW.m==="villa"&&r<.5){const tx=Math.floor((cx+Math.random()*VW)/s),ty=Math.floor((cy+Math.random()*VH)/s);if(mwAt(M,tx,ty)==="~")mwPart({k:"spark",x:tx*s+Math.random()*s,y:ty*s+Math.random()*s,life:.7,r:s*.08});}
 if(r>.96&&!M.night)mwPart({k:"bfly",x:cx+Math.random()*VW,y:cy+Math.random()*VH,vx:s*(Math.random()<.5?-.6:.6),vy:-s*.1,life:8,r:s*.12,c:Math.random()<.5?"#F472B6":"#60A5FA",ph:Math.random()*6});
 if(MW.m==="pueblo"&&r<.25){const b=(M.bld||[]).find(function(q){return q.k==="casa";});if(b)mwPart({k:"smoke",x:(b.x+b.w*.72)*s+s*.15,y:(b.y-.3)*s,vx:s*.15,vy:-s*.45,life:2.6,r:s*.1});}}
function mwParts(g,dt){const L=MWX.parts,t=performance.now()/1000;for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;if(p.t>=p.life){L.splice(i,1);continue;}const k=p.t/p.life,a=k<.15?k/.15:1-(k-.15)/.85;
  if(p.g)p.vy+=p.g*dt;if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;}
  if(p.k==="dust"){g.fillStyle="rgba("+p.c+","+(.55*(1-k))+")";g.beginPath();g.arc(p.x,p.y,p.r*(1+k*1.6),0,Math.PI*2);g.fill();}
  else if(p.k==="bit"){g.fillStyle=p.c;g.globalAlpha=1-k;g.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2.4);g.globalAlpha=1;}
  else if(p.k==="ring"){g.strokeStyle="rgba("+p.c+","+(.8*(1-k))+")";g.lineWidth=p.r*.3;g.beginPath();g.ellipse(p.x,p.y,p.r*(1+k*3),p.r*(1+k*3)*.35,0,0,Math.PI*2);g.stroke();}
  else if(p.k==="petal"||p.k==="leaf"){const sw=Math.sin(t*2+p.ph);p.x+=sw*MW.ts*.3*dt;g.save();g.translate(p.x,p.y);g.rotate(t*1.5+p.ph);g.scale(1,Math.abs(Math.sin(t*2.4+p.ph))*.8+.2);g.fillStyle=p.c;g.globalAlpha=Math.min(1,a*1.5);g.beginPath();g.ellipse(0,0,p.r,p.r*.55,0,0,Math.PI*2);g.fill();g.restore();g.globalAlpha=1;}
  else if(p.k==="fly"||p.k==="spark"||p.k==="mote"){const tw=p.k==="fly"?(.5+.5*Math.sin(t*4+p.ph)):1;if(p.k==="fly"){p.vx+=Math.sin(t+p.ph)*MW.ts*.2*dt;p.vy+=Math.cos(t*1.3+p.ph)*MW.ts*.2*dt;}
   g.save();g.globalCompositeOperation="lighter";const R=p.k==="spark"?p.r*(1-Math.abs(k-.5)*2):p.r*3;g.globalAlpha=Math.max(0,Math.min(1,a*tw*(p.k==="mote"?.35:.9)));g.drawImage(mwGlow(p.c||"255,255,255"),p.x-R*1.2,p.y-R*1.2,R*2.4,R*2.4);g.globalAlpha=1;
   if(p.k==="spark"){g.strokeStyle="rgba(255,255,255,"+a+")";g.lineWidth=MW.ts*.015;g.beginPath();g.moveTo(p.x-R,p.y);g.lineTo(p.x+R,p.y);g.moveTo(p.x,p.y-R);g.lineTo(p.x,p.y+R);g.stroke();}g.restore();}
  else if(p.k==="shoot"){g.save();g.globalCompositeOperation="lighter";const gr=g.createLinearGradient(p.x,p.y,p.x-p.vx*.15,p.y-p.vy*.15);gr.addColorStop(0,"rgba(255,255,255,"+(1-k)+")");gr.addColorStop(1,"rgba(255,255,255,0)");g.strokeStyle=gr;g.lineWidth=MW.ts*.04;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.15,p.y-p.vy*.15);g.stroke();g.restore();}
  else if(p.k==="bfly"){p.vy=Math.sin(t*3+p.ph)*MW.ts*.5;const fl=Math.abs(Math.sin(t*14+p.ph));g.fillStyle=p.c;g.globalAlpha=Math.min(1,a*2);g.beginPath();g.ellipse(p.x-p.r*.4*fl,p.y,p.r*.5*fl+1,p.r*.4,0,0,Math.PI*2);g.ellipse(p.x+p.r*.4*fl,p.y,p.r*.5*fl+1,p.r*.4,0,0,Math.PI*2);g.fill();g.fillStyle="#1F2937";g.fillRect(p.x-1,p.y-p.r*.3,2,p.r*.6);g.globalAlpha=1;}
  else if(p.k==="smoke"){g.fillStyle="rgba(240,240,245,"+(.45*(1-k))+")";g.beginPath();g.arc(p.x,p.y,p.r*(1+k*2.5),0,Math.PI*2);g.fill();}}}

/* --- luz del ambiente: nubes que pasan, sol, viñeta y noche con luz alrededor --- */
function mwLights(g,VW,VH,cx,cy,t,p){const M=MW.M,s=MW.ts;
 if(M.inside){const v=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.3,VW/2,VH/2,Math.max(VW,VH)*.75);v.addColorStop(0,"rgba(255,200,120,0)");v.addColorStop(1,"rgba(60,30,10,.38)");g.fillStyle=v;g.fillRect(0,0,VW,VH);return;}
 if(M.night){const LW=Math.ceil(VW/4),LH=Math.ceil(VH/4);if(!MWX.light||MWX.light.width!==LW||MWX.light.height!==LH){MWX.light=document.createElement("canvas");MWX.light.width=LW;MWX.light.height=LH;}const lc=MWX.light,lg=lc.getContext("2d");lg.globalCompositeOperation="source-over";lg.clearRect(0,0,LW,LH);lg.fillStyle="rgba(6,10,38,.62)";lg.fillRect(0,0,LW,LH);lg.globalCompositeOperation="destination-out";
  const hole=function(x,y,r,a){lg.globalAlpha=a;lg.drawImage(mwGlow("0,0,0"),(x-r)/4,(y-r)/4,r/2,r/2);lg.globalAlpha=1;};
  hole(p[0]-cx+s/2,p[1]-cy+s*.5,s*3.4,.95);
  const c0=Math.max(0,Math.floor(cx/s)),c1=Math.min(M.rows[0].length-1,Math.ceil((cx+VW)/s)),r0=Math.max(0,Math.floor(cy/s)),r1=Math.min(M.rows.length-1,Math.ceil((cy+VH)/s));
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const ch=M.rows[r][c];if(ch==="p")hole(c*s+s/2-cx,r*s+s/2-cy,s*(1.3+Math.sin(t*2+c+r)*.12),.55);else if(ch==="*")hole(c*s+s/2-cx,r*s+s/2-cy,s*.9,.4);else if(ch==="Y")hole(c*s+s/2-cx,r*s+s/2-cy,s*1.6,.6);}
  mwNpcs().forEach(function(n){hole(n.x*s+s/2-cx,n.y*s+s/2-cy,s*1.8,.7);});
  g.imageSmoothingEnabled=true;g.drawImage(lc,0,0,VW,VH);
  g.save();g.globalCompositeOperation="lighter";const cg=mwGlow("167,139,250");for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){if(M.rows[r][c]!=="p")continue;const x=c*s+s/2-cx,y=r*s+s*.55-cy,R=s*.9;g.globalAlpha=.4+Math.sin(t*2+c)*.1;g.drawImage(cg,x-R,y-R,R*2,R*2);}g.globalAlpha=1;g.restore();
  g.fillStyle="#fff";for(let i=0;i<28;i++){const h=mwHash(i,99),x=(h%VW),y=((h>>9)%Math.max(1,VH)),tw=Math.sin(t*2+i*1.7);if(tw>.2){g.globalAlpha=tw;g.fillRect(x,y,1.6*MW.dpr,1.6*MW.dpr);}}g.globalAlpha=1;
  return;}
 /* día: nubes, luz del sol y viñeta */
 for(let i=0;i<4;i++){const R=s*(3.2+i*.8),x=((t*s*.35+i*s*7.3)%((M.rows[0].length+8)*s))-4*s-cx,y=(mwRand(i+2)*M.rows.length*s)-cy;const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,"rgba(20,50,90,.12)");gr.addColorStop(.6,"rgba(20,50,90,.06)");gr.addColorStop(1,"rgba(20,50,90,0)");g.fillStyle=gr;g.beginPath();g.ellipse(x,y,R*1.4,R*.8,0,0,Math.PI*2);g.fill();}
 const ok="day|"+VW+"|"+VH;if(!MWX.over||MWX.over.k!==ok){const o=document.createElement("canvas");o.width=Math.ceil(VW/2);o.height=Math.ceil(VH/2);const q=o.getContext("2d"),W2=o.width,H2=o.height;
  const sun=q.createRadialGradient(W2*.1,-H2*.05,0,W2*.1,-H2*.05,Math.max(W2,H2)*.9);sun.addColorStop(0,"rgba(255,240,190,.26)");sun.addColorStop(.5,"rgba(255,240,190,.06)");sun.addColorStop(1,"rgba(255,240,190,0)");q.fillStyle=sun;q.fillRect(0,0,W2,H2);
  const v=q.createRadialGradient(W2/2,H2*.48,Math.min(W2,H2)*.38,W2/2,H2*.48,Math.max(W2,H2)*.78);v.addColorStop(0,"rgba(10,30,60,0)");v.addColorStop(1,"rgba(10,30,60,.32)");q.fillStyle=v;q.fillRect(0,0,W2,H2);o.k=ok;MWX.over=o;}
 g.drawImage(MWX.over,0,0,VW,VH);}

/* --- a quién puedo hablarle: una burbujita encima --- */
function mwFacing(){if(MW.dlg||MW.busy||MW.mv||MWX.enc)return null;const fx=MW.x+MW_DX[MW.d],fy=MW.y+MW_DY[MW.d];let n=mwNpcAt(fx,fy),c=mwAt(MW.M,fx,fy);
 if(!n&&(c==="C"||c==="Z")){n=mwNpcAt(fx+MW_DX[MW.d],fy+MW_DY[MW.d]);if(n)return[n.x,n.y,"!"];}
 if(n)return[n.x,n.y,"!"];if(MW.M.signs&&MW.M.signs[fx+","+fy])return[fx,fy,"…"];if("PbYKX".indexOf(c)>=0&&c)return[fx,fy,"…"];return null;}
function mwBubble(g,x,y,s,t,txt){const by=y-s*.1+Math.sin(t*5)*s*.05,bx=x+s*.5;g.fillStyle="rgba(15,23,42,.18)";g.beginPath();g.ellipse(bx,by+s*.25,s*.16,s*.05,0,0,Math.PI*2);g.fill();
 const gr=g.createLinearGradient(0,by-s*.22,0,by+s*.18);gr.addColorStop(0,"#FFFFFF");gr.addColorStop(1,"#E0E7FF");g.fillStyle=gr;mwRR(g,bx-s*.2,by-s*.22,s*.4,s*.36,s*.16);g.fill();g.beginPath();g.moveTo(bx-s*.06,by+s*.13);g.lineTo(bx,by+s*.22);g.lineTo(bx+s*.06,by+s*.13);g.fill();
 g.strokeStyle="#818CF8";g.lineWidth=s*.025;mwRR(g,bx-s*.2,by-s*.22,s*.4,s*.36,s*.16);g.stroke();g.fillStyle="#4F46E5";g.font="900 "+Math.round(s*.26)+"px Fredoka,Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,bx,by-s*.03);}

/* --- tamaño, cámara y cuadro --- */
function mwSize(){const cv=MW.cv;if(!cv)return;const box=cv.parentNode,cw=box.clientWidth,ch=box.clientHeight;MW.dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cw*MW.dpr);cv.height=Math.round(ch*MW.dpr);cv.style.width=cw+"px";cv.style.height=ch+"px";
 let tc=Math.max(38,Math.min(84,Math.min(cw,ch)/10.5));if(MW.M&&MW.M.inside)tc=Math.max(tc,Math.min(110,cw/(MW.M.rows[0].length+.4),(ch-150)/(MW.M.rows.length+.6)));const ts=Math.round(tc*MW.dpr);if(ts!==MW.ts){MW.ts=ts;MW.cache={};MWX.parts=[];MWX.cam=null;}}
function mwPos(){const s=MW.ts;if(MW.mv){const k=Math.min(1,(performance.now()-MW.mv.t0)/MW.mv.dur);return[(MW.mv.sx+(MW.x-MW.mv.sx)*k)*s,(MW.mv.sy+(MW.y-MW.mv.sy)*k)*s];}return[MW.x*s,MW.y*s];}
function mwFrame(){const cv=MW.cv,g=MW.g;if(!cv||!g)return;MWX.b3=3;const now=performance.now(),t=now/1000,dt=Math.min(.05,MWX.lastT?(now-MWX.lastT)/1000:.016);MWX.lastT=now;
 const s=MW.ts,M=MW.M,Wd=M.rows[0].length,Ht=M.rows.length,VW=cv.width,VH=cv.height,p=mwPos(),night=!!M.night;
 let tx=p[0]+s/2-VW/2,ty=p[1]+s/2-VH/2;const mw=Wd*s,mh=Ht*s;tx=mw<=VW?(mw-VW)/2:Math.max(0,Math.min(mw-VW,tx));ty=mh<=VH?(mh-VH)/2:Math.max(0,Math.min(mh-VH,ty));
 if(!MWX.cam)MWX.cam=[tx,ty];else{const k=1-Math.pow(.0009,dt);MWX.cam[0]+=(tx-MWX.cam[0])*k;MWX.cam[1]+=(ty-MWX.cam[1])*k;}
 const cx=Math.round(MWX.cam[0]),cy=Math.round(MWX.cam[1]);
 if(M.inside){const bg=g.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,Math.max(VW,VH)*.7);bg.addColorStop(0,"#3B2A4F");bg.addColorStop(1,"#120C1C");g.fillStyle=bg;}else g.fillStyle=night?"#0B1026":"#1F6E35";g.fillRect(0,0,VW,VH);
 const c0=Math.max(0,Math.floor(cx/s)-1),c1=Math.min(Wd-1,Math.ceil((cx+VW)/s)+1),r0=Math.max(0,Math.floor(cy/s)-1),r1=Math.min(Ht-1,Math.ceil((cy+VH)/s)+1);
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)g.drawImage(mwGroundImg(M,M.rows[r][c],c,r),c*s-cx,r*s-cy);
 g.save();g.translate(-cx,-cy);
 if(!M.inside){for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const ch=M.rows[r][c];if(ch==="~"||ch==="w"||ch===","||ch==="*")mwAnimTile(g,M,ch,c,r,c*s,r*s,s,t);}
  /* sombras de árboles, rocas, letreros: hacia abajo a la derecha, como si el sol estuviera arriba a la izquierda */
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const ch=M.rows[r][c];if(!mwHasShadow(ch))continue;if(ch==="T")mwShadow(g,c*s+s*.62,r*s+s*.84,s*.5,s*.16,night?.28:.2);else mwShadow(g,c*s+s*.56,r*s+s*.84,s*.34,s*.1,.18);}}
 const L=[];
 if(!M.inside){for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const ch=M.rows[r][c];if("TRSFYp".indexOf(ch)>=0)L.push({y:r*s+(ch==="F"?0:s*.5),f:(function(ch,c,r){return function(){mwProp(g,M,ch,c,r,c*s,r*s,s,t);};})(ch,c,r)});}}
 /* si el héroe camina detrás de un edificio alto, el edificio se vuelve transparente para que se vea */
 (M.bld||[]).forEach(function(b){const bh=p[1]>(b.y-2.2)*s&&p[1]<b.y*s&&p[0]>(b.x-.8)*s&&p[0]<(b.x+b.w-.2)*s;L.push({y:(b.y+b.h-1)*s,f:function(){if(bh)g.globalAlpha=.45;mwBld2(g,b,s,t,night);g.globalAlpha=1;}});});
 MW_PIECES.forEach(function(pc){if(pc.m!==MW.m||!mwPieceAt(MW.m,pc.x,pc.y))return;L.push({y:pc.y*s,f:function(){const px=pc.x*s+s/2,py=pc.y*s+s/2-s*.12-s*.08*Math.abs(Math.sin(t*3));
  g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(px,py,0,px,py,s*.7);gl.addColorStop(0,"rgba(253,224,71,.75)");gl.addColorStop(1,"rgba(253,224,71,0)");g.fillStyle=gl;g.beginPath();g.arc(px,py,s*.7,0,Math.PI*2);g.fill();g.restore();
  mwShadow(g,pc.x*s+s/2,pc.y*s+s*.84,s*.18,s*.05,.2);g.save();g.translate(px,py);g.rotate(t*.8);g.fillStyle="#FDE047";mwRR(g,-s*.15,-s*.15,s*.3,s*.3,s*.06);g.fill();g.strokeStyle="#B45309";g.lineWidth=s*.03;g.stroke();g.fillStyle="#B45309";g.fillRect(-s*.05,-s*.1,s*.1,s*.2);g.restore();
  if(Math.random()<.08)mwPart({k:"spark",x:px+(Math.random()-.5)*s*.6,y:py+(Math.random()-.5)*s*.6,life:.6,r:s*.09});}});});
 mwNpcs().forEach(function(n){L.push({y:n.y*s,f:function(){mwPerson3(g,n.x*s,n.y*s,s,n.d,0,n.owl?"__buho":n.id,n.owl?{owl:1}:n.look,t);}});});
 const w=mwW(),ci=w.comp&&expIt(w.comp);if(ci&&MW.fl&&!M.inside){const fp=MW.fl;L.push({y:fp[1],f:function(){const hop=Math.abs(Math.sin(t*(MW.mv?9:3)))*s*(MW.mv?.08:.03);mwShadow(g,fp[0]+s*.5,fp[1]+s*.86,s*.18*(1-hop/s),s*.05,.22);
  const I3=mw3(),cs=I3&&I3.hasCreature(ci.id)&&(I3.cached(ci.id,null,MW.d,0)||MWX.b3-->0)?I3.sprite(ci.id,null,MW.d,0):null;
  if(cs){const H=s*1.0;g.drawImage(cs,fp[0]+s*.5-H/2,fp[1]+s*.95-H*.97-hop,H,H);}
  else{g.font=Math.round(s*.55)+"px system-ui,'Apple Color Emoji','Noto Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(mwEmo(ci),fp[0]+s*.5,fp[1]+s*.52-hop);}}});}
 const step=MW.mv?Math.floor((now-MW.mv.t0)/(MW.mv.dur/2))%2:0;L.push({y:p[1]+1,f:function(){mwPerson3(g,p[0],p[1],s,MW.d,MW.mv?((MW.steps+step)%2?1:2):0,"heroe",mwHeroLook(),t);
  const tc=mwAt(M,MW.x,MW.y);if(!MW.mv&&(tc===","||tc==="*")){const c=tc===","?["#3E9B3C","#5DBE4C"]:["#1E3A8A","#2B4C9B"];g.save();g.translate(p[0],p[1]);mwBlades(g,s,c[0],c[1],1);g.restore();}
  if(tc==="w"){g.strokeStyle="rgba(255,255,255,.75)";g.lineWidth=s*.03;g.beginPath();g.ellipse(p[0]+s*.5,p[1]+s*.84,s*.26+Math.sin(t*4)*s*.02,s*.07,0,0,Math.PI*2);g.stroke();}}});
 L.sort(function(a,b){return a.y-b.y;}).forEach(function(o){o.f();});
 mwParts(g,dt);
 const fc=mwFacing();if(fc)mwBubble(g,fc[0]*s,fc[1]*s-s*.45,s,t,fc[2]);
 g.restore();
 mwAmbient(dt,cx,cy,VW,VH);
 mwLights(g,VW,VH,cx,cy,t,p);
 /* nombre del lugar */
 const B=MWX.banner;if(B){const k=(now-B.t0)/2600;if(k>=1)MWX.banner=null;else{const a=k<.15?mwEase(k/.15):k>.8?1-mwEase((k-.8)/.2):1,fs=Math.round(Math.min(VW,VH)*.042);g.font="700 "+fs+"px Fredoka,Nunito,system-ui,sans-serif";const bw=Math.min(VW*.86,g.measureText(B.txt).width+fs*2.4),bx=VW/2-bw/2,by=VH*.13-(1-a)*fs*2;
  g.globalAlpha=a;g.fillStyle="rgba(15,23,42,.55)";mwRR(g,bx,by,bw,fs*2.1,fs*1.05);g.fill();g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=MW.dpr*1.5;g.stroke();g.fillStyle="#FFFFFF";g.font="700 "+fs+"px Fredoka,Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(B.txt,VW/2,by+fs*1.07);g.globalAlpha=1;}}
 /* entrar o salir de una casa: círculo que se abre */
 if(MWX.iris){const k=(now-MWX.iris)/520;if(k>=1)MWX.iris=0;else{const sx=p[0]-cx+s/2,sy=p[1]-cy+s/2,R=mwEase(k)*Math.hypot(VW,VH);g.fillStyle="#0F172A";g.beginPath();g.rect(0,0,VW,VH);g.arc(sx,sy,Math.max(1,R),0,Math.PI*2,true);g.fill("evenodd");}}
 /* aparece una criatura: destellos y espiral */
 const E=MWX.enc;if(E){const k=(now-E.t0)/900;if(k<.36){g.fillStyle="rgba(255,255,255,"+(.75*Math.abs(Math.sin(k/.36*Math.PI*3)))+")";g.fillRect(0,0,VW,VH);}
  else{const q=mwEase((k-.36)/.64),R=Math.hypot(VW,VH);g.fillStyle="#0F172A";for(let i=0;i<10;i++){const a0=i*Math.PI/5+k*4;g.beginPath();g.moveTo(VW/2,VH/2);g.arc(VW/2,VH/2,R,a0,a0+Math.PI/5*q);g.closePath();g.fill();}}
  if(k>=1){MWX.enc=null;MW.busy=0;mwWild(E.z);}}}
function mwLoop(){if(!MW.on)return;if(!MW.cv||!document.body.contains(MW.cv)){MW.on=0;return;}
 if(MW.mv&&performance.now()-MW.mv.t0>=MW.mv.dur){MW.mv=null;mwArrive();}
 if(!MW.mv&&MW.hold>=0&&!MW.dlg&&!MW.busy)mwTry(MW.hold);
 mwFlUpdate();mwTw();mwFrame();MW.raf=requestAnimationFrame(mwLoop);}
function mwFlUpdate(){if(!MW.flT){MW.fl=null;return;}const s=MW.ts;if(MW.mv&&MW.flF){const k=Math.min(1,(performance.now()-MW.mv.t0)/MW.mv.dur);MW.fl=[(MW.flF[0]+(MW.flT[0]-MW.flF[0])*k)*s,(MW.flF[1]+(MW.flT[1]-MW.flF[1])*k)*s];}else MW.fl=[MW.flT[0]*s,MW.flT[1]*s];}

/* --- texto del diálogo que se va escribiendo, con la carita de quien habla --- */
function mwTw(){const D=MW.dlg;if(!D||D.c>=D.full)return;D.c=Math.min(D.full,D.c+2);const e=document.getElementById("mwdlgt");if(e)e.textContent=D.L[D.i].slice(0,D.c);if(D.c>=D.full){const m=document.getElementById("mwmore");if(m)m.style.visibility="visible";}}
function mwFaceHTML(who){return who&&MW_NPC.some(function(n){return n.nm===who;})?'<canvas class="mwface" width="128" height="128" data-who="'+esc(who)+'"></canvas>':'';}
function mwFaceDraw(){document.querySelectorAll("canvas.mwface").forEach(function(c){const n=MW_NPC.find(function(q){return q.nm===c.dataset.who;});if(!n)return;const g=c.getContext("2d"),bg=g.createLinearGradient(0,0,0,128);bg.addColorStop(0,"#E0E7FF");bg.addColorStop(1,"#C7D2FE");g.fillStyle=bg;g.fillRect(0,0,128,128);const I3=mw3(),pc=I3?I3.portrait(n.owl?"__buho":n.id,n.owl?null:n.look):null;if(pc){g.drawImage(pc,0,0,128,128);return;}mwPerson(g,-34,10,196,2,0,n.owl?{owl:1}:n.look,1.2);});}

/* --- moverse --- */
function mwTry(d){if(MW.mv||MW.dlg||MW.busy)return;MW.d=d;const nx=MW.x+MW_DX[d],ny=MW.y+MW_DY[d];if(mwSolid(nx,ny))return;
 MW.flF=MW.flT?MW.flT.slice():[MW.x,MW.y];MW.flT=[MW.x,MW.y];MW.mv={sx:MW.x,sy:MW.y,t0:performance.now(),dur:200};MW.x=nx;MW.y=ny;}
function mwArrive(){const w=mwW(),c=mwAt(MW.M,MW.x,MW.y),k=MW.x+","+MW.y;MW.steps++;mwStepFx(MW.x,MW.y,c);w.m=MW.m;w.x=MW.x;w.y=MW.y;w.d=MW.d;if(MW.steps%10===0)save();
 if(c==="D"&&MW.M.doors&&MW.M.doors[k]){const t=MW.M.doors[k];w.ret={m:MW.m,x:MW.x,y:MW.y+1};if(t[0]==="centro")w.rs={m:MW.m,x:MW.x,y:MW.y+1};return mwGo(t[0],t[1],t[2],t[3]);}
 if(c==="m"&&MW.M.inside){const r=w.ret||{m:"pueblo",x:5,y:6};return mwGo(r.m,r.x,r.y,2);}
 if(MW.M.edge&&MW.M.edge[k]){const t=MW.M.edge[k];return mwGo(t[0],t[1],t[2],t[3]);}
 const pc=mwPieceAt(MW.m,MW.x,MW.y);if(pc){MW.hold=-1;return mwPiece(pc);}
 const z=MW_ENC[c];if(z&&w.comp&&MW.steps-MW.lastB>=3&&Math.random()<.17){MW.hold=-1;MW.lastB=MW.steps;MW.busy=1;MWX.enc={t0:performance.now(),z:z};try{beep([660,880,990],.06);}catch(e){}return;}}
function mwGo(m,x,y,d){const M=MW_MAPS[m];if(!M)return;MW.m=m;MW.M=M;MW.x=x;MW.y=y;MW.d=d==null?MW.d:d;MW.flT=null;MW.flF=null;MW.mv=null;MW.cache={};MWX.iris=performance.now();MWX.cam=null;MWX.parts=[];MWX.banner={t0:performance.now()+250,txt:M.nm};mwSize();
 const w=mwW();w.m=m;w.x=x;w.y=y;w.d=MW.d;save();mwHud();
 if(m==="centro")mwHeal(0);}
function mwHud(){const e=document.getElementById("mwplace");if(e)e.textContent=MW.M.nm;const c=document.getElementById("mwcoins");if(c)c.textContent=prof().coins;const h=document.getElementById("mwhp");if(h){const w=mwW();h.textContent="❤️".repeat(Math.max(0,w.hp))+"🤍".repeat(Math.max(0,mwMaxHp()-w.hp));}}
function mwMaxHp(){return 3+Math.floor((mwW().lv||1)/5);}
function mwHeal(say){const w=mwW();w.hp=mwMaxHp();save();mwHud();if(say)mwSay([say]);}

/* --- hablar, leer, recoger --- */
function mwA(){if(MWX.enc)return;if(performance.now()-(MW.pickT||0)<450)return;if(MW.dlg){return mwNext();}if(MW.mv||MW.busy)return;const fx=MW.x+MW_DX[MW.d],fy=MW.y+MW_DY[MW.d];let n=mwNpcAt(fx,fy),c=mwAt(MW.M,fx,fy);
 if(!n&&(c==="C"||c==="Z"))n=mwNpcAt(fx+MW_DX[MW.d],fy+MW_DY[MW.d]);
 if(n){n.d=(MW.d+2)%4;return mwTalk(n);}
 const sg=MW.M.signs&&MW.M.signs[fx+","+fy];if(sg)return mwSay(sg.slice());
 if(c==="P")return mwSay(["Es la computadora del álbum. Aquí ves todo lo que has atrapado."],function(){expAlbum();});
 if(c==="b")return mwSay(["Te recuestas un ratico…","¡Tu compañero recuperó todos sus corazones!"],function(){mwHeal(0);});
 if(c==="Y")return mwSay(["Miras por el telescopio: ¡se ven los anillos de Saturno!","Dato: la luz del Sol tarda unos 8 minutos en llegar a la Tierra."]);
 if(c==="K")return mwSay([pick(["Un libro: «Los planetas giran alrededor del Sol».","Un libro de inglés: Monday, Tuesday, Wednesday…","Un atlas con banderas de muchos países.","Un libro de cuentos con muchos sustantivos y verbos."])]);
 if(c==="X")return mwSay(["Una mesa ordenada. ¡Así da gusto estudiar!"]);}
function mwSay(lines,cb,who){MW.dlg={L:lines,i:0,cb:cb||null,who:who||""};MW.hold=-1;mwDlgShow();}
function mwDlgShow(){const D=MW.dlg,e=document.getElementById("mwdlg");if(!e)return;if(!D){e.className="mwdlg";e.innerHTML="";return;}const t=D.L[D.i],f=mwFaceHTML(D.who);D.c=0;D.full=t.length;
 e.className="mwdlg on"+(f?" hasface":"");e.innerHTML=f+'<div class="mwdtx">'+(D.who?'<b class="mwwho">'+esc(D.who)+'</b>':'')+'<p id="mwdlgt"></p></div><span class="mwmore" id="mwmore" style="visibility:hidden">'+(D.i<D.L.length-1?"▼":"✔")+'</span>';mwFaceDraw();
 try{speakES(t);}catch(x){}}
function mwNext(){const D=MW.dlg;if(!D)return;if(D.c<D.full){D.c=D.full-1;return mwTw();}if(D.i<D.L.length-1){D.i++;return mwDlgShow();}MW.dlg=null;mwDlgShow();if(D.cb)D.cb();}
/* preguntar algo con botones dentro del cuadro de diálogo */
function mwAsk(txt,opts,who){MW.dlg=null;MW.busy=1;const e=document.getElementById("mwdlg");if(!e)return;MW._opts=opts;
 const f=mwFaceHTML(who);e.className="mwdlg on ask"+(f?" hasface":"");e.innerHTML=f+'<div class="mwdtx">'+(who?'<b class="mwwho">'+esc(who)+'</b>':'')+'<p>'+esc(txt)+'</p></div><div class="mwopts">'+opts.map(function(o,i){return '<button onclick="event.stopPropagation();mwPick('+i+')">'+o.t+'</button>';}).join("")+'</div>';mwFaceDraw();try{speakES(txt);}catch(x){}}
function mwPick(i){MW.pickT=performance.now();const o=MW._opts&&MW._opts[i];MW.busy=0;MW._opts=null;const e=document.getElementById("mwdlg");if(e){e.className="mwdlg";e.innerHTML="";}if(o&&o.f)o.f();}

/* ---------- personajes: qué dicen y qué piden ---------- */
const MW_STARTERS=["guacamaya","tortuga","perezoso"];
function mwTalk(n){const w=mwW(),st=expSt(),who=n.nm;
 if(n.id==="mama"){if(!w.comp)return mwSay(["¡Buenos días, explorador!","La Profesora Luna te espera en el Observatorio: la casa del techo azul con forma de cúpula.","Sal por el tapete rojo de la puerta."],null,who);
  return mwAsk(pick(["¡Qué bien vas! ¿Quieres descansar un ratico?","Recuerda: equivocarse también enseña. ¿Descansas?"]),[{t:"😴 Descansar",f:function(){mwHeal(0);mwSay(["Tu compañero recuperó sus corazones. ¡A seguir aprendiendo!"],null,who);}},{t:"Seguir",f:function(){}}],who);}
 if(n.id==="guia")return mwSay(["En la hierba alta hay animales salvajes. Sin un compañero no es seguro pasar.","Ve al Observatorio de la Profesora Luna, la casa del techo azul."],null,who);
 if(n.id==="sami")return mwSay([pick(["Si te quedas sin cápsulas, Doña Marta las vende en La Canasta. ¡Pero hay que saber pagar!","Cuando fallas un reto, te muestran la respuesta. Léela bien: así se aprende.","Dicen que en el Mirador del Cielo aparecen planetas y galaxias legendarias.","El Pescador Beto, en Villa Marea, perdió las piezas de su mapa. ¡Brillan en el suelo!","Monday, Tuesday, Wednesday… ¡en la Torre preguntan los días en inglés!"])],null,who);
 if(n.id==="luna"){if(!w.comp)return mwSay(["¡Hola! Soy la Profesora Luna. Estudio los animales, los planetas y las estrellas.","En esta isla viven criaturas que solo se dejan atrapar por quien sabe resolver retos.","Primero necesitas un compañero. Escoge uno de estos tres."],function(){mwAsk("¿Cuál quieres de compañero?",MW_STARTERS.map(function(id){const it=expIt(id);return{t:mwEmo(it)+" "+esc(it.nm),f:function(){mwStarter(id);}};}),who);},who);
  if(typeof screenTablas==="function")return mwAsk("¿Qué quieres hacer? En mi Centro de las tablas aprendes a multiplicar, una tabla a la vez.",[{t:"✖️ Ir al Centro de las tablas",f:function(){mwW().m=MW.m;mwW().x=MW.x;mwW().y=MW.y;save();MW.on=0;screenTablas("screenExpedicion()");}},{t:"💬 Darme un consejo",f:function(){mwLunaTip(w,who);}}],who);
  return mwLunaTip(w,who);}
 if(n.id==="sol")return mwSay(["¡Bienvenido al Centro de descanso!","Ya está: tu compañero recuperó todos sus corazones.","Si se cansa en un reto, lo traerán aquí."],function(){mwHeal(0);},who);
 if(n.id==="marta")return mwShop();
 if(n.id==="buho"){if(!w.comp)return mwSay(["¡Uuh! Vuelve cuando tengas un compañero."],null,who);
  return mwSay(["¡Uuh, uuh! Soy el Búho Guardián.","Solo dejo pasar a quien sabe las tablas de multiplicar.","Te pregunto las tablas que ya aprendiste en el Centro de las tablas de la Profesora Luna.","Gáname 3 retos de multiplicar antes de equivocarte 3 veces."],function(){mwTrainer("buho");},who);}
 if(n.id==="beto"){const got=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;
  if(!w.ms.beto){w.ms.beto=1;save();return mwSay(["¡Ay, ay! El viento se llevó las 4 piezas de mi mapa del tesoro.","Brillan como estrellitas amarillas. Hay una en Pueblo Brisa, dos en el Sendero Selva y una aquí en Villa Marea.","¿Me ayudas a encontrarlas? Cada una está atascada: tendrás que resolver un reto para soltarla."],null,who);}
  if(w.ms.beto===1&&got<4)return mwSay(["Llevas "+got+" de 4 piezas. ¡Sigue buscando las que brillan!"],null,who);
  if(w.ms.beto<3)return mwSay(["¡Las encontraste todas! Ahora hay que armar el mapa.","Toca dos piezas para cambiarlas de lugar hasta que el mapa quede bien."],function(){mwPuzzle();},who);
  return mwSay(["¡Gracias, explorador! Con el mapa armado encontré mi tesoro. ¡Eres un gran amigo!"],null,who);}
 if(n.id==="tomas")return mwSay(["Ahoy. El camino al Mirador del Cielo es solo para quien tenga la Insignia Ola.","Gánala en la Torre de retos: la casa de la estrella."],null,who);
 if(n.id==="coral"){if(w.ins.ola)return mwSay(["¡Ganaste la Insignia Ola! Ya puedes ir al Mirador del Cielo, al este."],null,who);
  return mwAsk("Soy la Capitana Coral. Mis retos son de lenguaje e inglés. ¿Aceptas el reto de la Torre?",[{t:"⚔️ ¡Acepto!",f:function(){mwTrainer("coral");}},{t:"Todavía no",f:function(){}}],who);}
 if(n.id==="nova"){if(w.ins.estrella)return mwSay(["¡Eres Explorador Estelar! Mira por el telescopio cuando quieras."],null,who);
  return mwAsk("Soy la Astrónoma Nova. Mis retos son de multiplicar, problemas y banderas del mundo. ¿Me retas?",[{t:"⚔️ ¡Sí!",f:function(){mwTrainer("nova");}},{t:"Todavía no",f:function(){}}],who);}}
function mwLunaTip(w,who){return mwSay([pick(["Para atrapar: primero ⚡ Reta, y con cada acierto la criatura se cansa. Cuando su energía esté baja, lanza una 🔮 cápsula.","Tu compañero sube de nivel con cada reto que aciertas.","En la computadora del rincón puedes ver tu álbum.","Si no te sabes una tabla, ven a mi Centro de las tablas y apréndela con grupos."]),"Llevas "+expCount().n+" de "+EXP_IT.length+" en tu álbum."+(expCount().n>=EXP_IT.length?" ¡Lo completaste! Ahora gana las insignias y ayuda a todos en la isla.":"")],null,who);}
function mwStarter(id){const w=mwW(),st=expSt(),it=expIt(id);w.comp=id;w.lv=1;w.xp=0;w.hp=3;w.bag.mochila=1;w.bag.cap=(w.bag.cap||0)+5;if(!st.c[id]){st.c[id]=1;st.n=(st.n||0)+1;}save();mwHud();sWIN();
 mwSay(["¡"+it.nm+" será tu compañero!","Te regalo esta mochila 🎒 con 5 cápsulas estelares 🔮.","Ahora ve al norte, al Sendero Selva. En la hierba alta encontrarás criaturas.","Y recuerda: con 🎒 ves tu mochila y tus misiones."],null,"Profesora Luna");}
function mwHint(){const w=mwW(),got=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;
 return[[!!w.comp,"Recibir un compañero de la Profesora Luna (Observatorio, techo azul)"],[!!w.ms.buho,"Ganarle al Búho Guardián en el Sendero Selva (tablas de multiplicar)"],[(w.ms.beto||0)>=3,"Ayudar al Pescador Beto: piezas encontradas "+got+" de 4 y armar su mapa"],[!!w.bag.compra,"Comprar algo en la tienda La Canasta de Doña Marta"],[!!w.ins.ola,"Ganar la Insignia Ola en la Torre de retos (Villa Marea)"],[!!w.ins.estrella,"Ganar la Insignia Estrella con la Astrónoma Nova (Mirador del Cielo)"]];}

/* ---------- reto suelto (piezas, tienda) y combates: todos usan el mismo panel ---------- */
function mwQHTML(q){const fig=q.fig&&typeof eqFigHTML==="function"?eqFigHTML(q.fig):"",ctx=q.ctx&&typeof eqCtx==="function"?'<div class="agread">'+eqCtx(q.ctx)+'</div>':"";
 return '<div class="mwq"><div class="mwqhead"><span class="xpunit">'+(q.ic||"⭐")+' '+esc(q.nm||"")+'</span><button class="speaker small" onclick="mwSayQ()">🔊</button>'+(typeof openBoard==="function"&&(q.op||q.cat==="mate"||q.cat==="prob")?(q.op?'<button class="speaker small mwbrd" onclick="openBoard()">✏️ Pizarra</button>':'<button class="speaker small mwbrd" data-q="'+esc(expPlain(q.q))+'" onclick="openBoard({q:this.dataset.q})">✏️ Pizarra</button>'):'')+'</div>'+ctx+fig
 +(q.pic?'<div class="xppic">'+q.pic+'</div>':'')+(q.op&&typeof exColumnHTML==="function"?exColumnHTML(q.op):'<div class="mwqt">'+q.q+'</div>')
 +(q.typed?'<div class="xptyped" id="xpin" aria-live="polite">?</div><div class="xpkeys">'+[1,2,3,4,5,6,7,8,9].map(function(d){return '<button onclick="mwKey('+d+')">'+d+'</button>';}).join("")+'<button onclick="mwKey(-1)" aria-label="Borrar">⌫</button><button onclick="mwKey(0)">0</button><button class="ok" onclick="mwAns(-2)" aria-label="Listo">✔</button></div>'
  :'<div class="xpops'+(q.ops.length<=2?" two":"")+'">'+q.ops.map(function(o,k){return '<button class="xpop" id="xpo'+k+'" onclick="mwAns('+k+')">'+esc(o)+'</button>';}).join("")+'</div>')+'<div id="mwfb" role="status"></div></div>';}
function mwSayQ(){const q=MW.q;if(q)try{speakES(expPlain(q.q)+(q.say?". "+q.say:""));}catch(e){}}
function mwKey(d){if(MW.qlock||!MW.q||!MW.q.typed)return;if(d<0)MW.typed=MW.typed.slice(0,-1);else if(MW.typed.length<5)MW.typed+=String(d);const e=document.getElementById("xpin");if(e)e.textContent=MW.typed||"?";}
/* muestra un reto en el panel; cb(acierto) */
function mwAskQ(panel,q,cb){MW.q=q;MW.qcb=cb;MW.qlock=false;MW.typed="";MW.qt0=Date.now();const P=document.getElementById(panel);if(!P)return;P.innerHTML=mwQHTML(q);if(q.fig&&typeof eqFigDraw==="function")try{eqFigDraw(q.fig);}catch(e){}mwSayQ();}
function mwAns(k){const q=MW.q;if(!q||MW.qlock)return;if(q.typed&&!MW.typed){toast("Escribe tu respuesta con los números",false,1300);return;}MW.qlock=true;
 const ok=q.typed?MW.typed===q.ans:k===q.a,st=expSt();try{recordAnswer(q.sub||"Isla Brillante",ok,Math.round((Date.now()-MW.qt0)/1000));}catch(e){}
 const b=document.getElementById("xpo"+k),gd=document.getElementById("xpo"+q.a);if(gd&&!q.typed)gd.classList.add("good");if(!ok&&b)b.classList.add("bad");const tin=document.getElementById("xpin");if(tin)tin.className="xptyped "+(ok?"good":"bad");
 const fb=document.getElementById("mwfb"),cb=MW.qcb;
 if(ok){st.ok=(st.ok||0)+1;sOK();if(fb)fb.innerHTML='<div class="xpfb good">'+pick(["¡Correcto! ⭐","¡Muy bien! 🎯","¡Eso es! 💪","¡Genial! ✨"])+'</div>';save();setTimeout(function(){if(MW.q===q)cb(true);},950);}
 else{st.f=(st.f||0)+1;sNO();save();if(fb)fb.innerHTML='<div class="xpfb bad">La respuesta era: <b>'+esc(q.okTxt)+'</b>'+(q.e?'<br><small>'+esc(q.e)+'</small>':'')+'</div><button class="kbtn white" id="mwgot">Entendido ▶</button>';
  try{speakES("La respuesta era: "+expPlain(q.okTxt)+(q.e?". "+q.e:""));}catch(e){}const g=document.getElementById("mwgot");if(g)g.onclick=function(){if(MW.q===q)cb(false);};}}
/* capa encima del juego */
function mwLayer(cls,html){const L=document.getElementById("mwbt");if(!L)return;MW.busy=1;MW.hold=-1;L.className="mwbt on "+(cls||"");L.innerHTML=html;}
function mwLayerOff(){const L=document.getElementById("mwbt");if(L){L.className="mwbt";L.innerHTML="";}MW.busy=0;MW.bt=null;MW.q=null;mwHud();}
function mwQuiz(title,q,cb){mwLayer("quiz",'<div class="mwqbox"><h3>'+title+'</h3><div id="mwpanel"></div></div>');mwAskQ("mwpanel",q,function(ok){mwLayerOff();cb(ok);});}

/* --- piezas --- */
function mwPiece(pc){const w=mwW();mwSay(["¡Una pieza del mapa de Beto! Está atascada entre las piedras.","Resuelve este reto para soltarla."],function(){
 const q=expQ(pick(["prob","mate","ingles","bandera","gram"]));if(!q)return;mwQuiz("🧩 Soltar la pieza",q,function(ok){if(ok){w.pz[pc.id]=1;prof().coins+=3;save();sWIN();const n=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;mwSay(["¡La soltaste! Tienes "+n+" de 4 piezas. +3 🪙"+(n===4?" ¡Llévaselas al Pescador Beto!":"")]);}
  else mwSay(["La pieza sigue atascada. Sal y vuelve a pisarla para intentarlo otra vez."]);});});}

/* --- rompecabezas: el mapa del tesoro de Beto, 3×3; toca dos piezas para cambiarlas --- */
function mwMapSVG(){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#F5E1B5"/><rect x="6" y="6" width="288" height="288" fill="none" stroke="#B7853F" stroke-width="6" stroke-dasharray="14 6"/>'
 +'<path d="M40 210 C30 150 90 120 120 90 C150 60 230 50 255 100 C280 150 250 230 190 250 C140 268 60 262 40 210Z" fill="#86D06B" stroke="#4D7C2E" stroke-width="4"/><path d="M70 200 C90 170 110 180 130 160" fill="none" stroke="#3B82F6" stroke-width="7" stroke-linecap="round"/>'
 +'<circle cx="95" cy="120" r="10" fill="#2F8F3A"/><circle cx="210" cy="215" r="12" fill="#2F8F3A"/><path d="M150 95 l18 -30 l18 30z" fill="#94A3B8"/><path d="M175 105 l14 -22 l14 22z" fill="#CBD5E1"/>'
 +'<path d="M90 230 Q130 190 160 175 T230 150" fill="none" stroke="#B91C1C" stroke-width="4" stroke-dasharray="8 7"/><path d="M220 138 l20 20 M240 138 l-20 20" stroke="#B91C1C" stroke-width="7" stroke-linecap="round"/>'
 +'<g transform="translate(55 60)"><circle r="26" fill="#FFF7E6" stroke="#B7853F" stroke-width="3"/><path d="M0 -22 L6 0 L0 22 L-6 0Z" fill="#B91C1C"/><text y="-28" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#7C2D12">N</text></g>'
 +'<text x="150" y="285" font-size="20" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#7C2D12">Tesoro de Beto</text></svg>';}
function mwPuzzle(){const P=[0,1,2,3,4,5,6,7,8];do{P.sort(function(){return Math.random()-.5;});}while(P.every(function(v,i){return v===i;}));MW.pzl={o:P,sel:-1,moves:0};mwPuzzleDraw();}
function mwPuzzleDraw(){const Z=MW.pzl,img="url('data:image/svg+xml;utf8,"+encodeURIComponent(mwMapSVG()).replace(/'/g,"%27")+"')";
 mwLayer("quiz",'<div class="mwqbox"><h3>🗺️ Arma el mapa del tesoro</h3><p class="mwsmall">Toca una pieza y luego otra para cambiarlas de lugar. Movimientos: '+Z.moves+'</p><div class="mwpz">'+Z.o.map(function(v,i){return '<button class="mwpzp'+(Z.sel===i?" sel":"")+(v===i?" ok":"")+'" onclick="mwPzTap('+i+')" style="background-image:'+img+';background-size:300% 300%;background-position:'+(v%3)*50+'% '+Math.floor(v/3)*50+'%"></button>';}).join("")+'</div><button class="kbtn white" onclick="mwLayerOff()">Seguir después</button></div>');}
function mwPzTap(i){const Z=MW.pzl;if(!Z)return;if(Z.sel<0){Z.sel=i;return mwPuzzleDraw();}if(Z.sel!==i){const t=Z.o[i];Z.o[i]=Z.o[Z.sel];Z.o[Z.sel]=t;Z.moves++;}Z.sel=-1;
 if(Z.o.every(function(v,k){return v===k;})){const w=mwW();w.ms.beto=3;w.bag.cap=(w.bag.cap||0)+3;prof().coins+=30;save();sWIN();confetti(24);mwLayerOff();return mwSay(["¡Armaste el mapa en "+Z.moves+" movimientos!","La X marca el tesoro… ¡Beto te regala 30 🪙 y 3 cápsulas 🔮!"],null,"Pescador Beto");}
 mwPuzzleDraw();}

/* --- tienda La Canasta: comprar, sumar y dar el vuelto --- */
const MW_SHOP=[{id:"cap",nm:"Cápsula estelar",ic:"🔮",p:4,many:1,plural:"cápsulas"},{id:"jugo",nm:"Jugo de mango",ic:"🧃",p:3,many:1,plural:"jugos",tip:"recupera 1 corazón"}];
function mwShop(){const c=prof().coins;mwAsk("¡Bienvenido a La Canasta! Tienes "+c+" monedas. ¿Qué vas a llevar?",MW_SHOP.map(function(it){return{t:it.ic+" "+esc(it.nm)+" · "+it.p+" 🪙",f:function(){mwBuy(it);}};}).concat([{t:"👕 Ropa y estilo para tu héroe",f:function(){mwStyle(true);}},{t:"Nada, gracias",f:function(){}}]),"Doña Marta");}
function mwBuy(it){if(it.many)return mwAsk("¿Cuántas "+it.plural+" quieres?",[1,2,3,4].map(function(n){return{t:String(n),f:function(){mwPay(it,n);}};}),"Doña Marta");mwPay(it,1);}
function mwPay(it,n){const tot=it.p*n,c=prof().coins;if(c<tot)return mwSay(["Eso cuesta "+tot+" monedas y tienes "+c+". Te faltan "+(tot-c)+".","Gana más monedas resolviendo retos y vuelve."],null,"Doña Marta");
 const bill=[5,10,20,50,100].find(function(b){return b>tot;})||100;
 const q2=expMC("Pagas con un billete de "+bill+". ¿Cuánto te devuelve Doña Marta? ("+bill+" − "+tot+")",String(bill-tot),[bill+tot,bill-tot+1,Math.abs(bill-tot-1),tot],"prob","La tienda: el vuelto",{ic:"🛒",sub:"Matemática",e:bill+" − "+tot+" = "+(bill-tot)+"."});
 const done=function(){prof().coins-=tot;const w=mwW();if(it.id==="gorra")w.bag.gorra=it.val;else w.bag[it.id]=(w.bag[it.id]||0)+n;w.bag.compra=1;save();mwHud();sWIN();mwSay(["¡Gracias! Aquí tienes: "+(n>1?n+" "+it.plural:it.nm)+" "+it.ic+".","Pagaste "+tot+" y te devolví "+(bill-tot)+". ¡Sabes usar la tienda!"],null,"Doña Marta");};
 const ask2=function(){mwQuiz("🛒 El vuelto",q2,function(ok){if(ok)done();else mwSay(["Casi. Cuenta otra vez desde "+tot+" hasta "+bill+" y vuelve a intentarlo."],null,"Doña Marta");});};
 if(n>1){const q1=expMC("Cada "+it.nm.toLowerCase()+" cuesta "+it.p+" monedas. Llevas "+n+". ¿Cuánto pagas en total? ("+n+" × "+it.p+")",String(tot),[it.p+n,tot+it.p,tot-1],"prob","La tienda: multiplicar",{ic:"🛒",sub:"Matemática",e:n+" × "+it.p+" = "+tot+"."});
  return mwQuiz("🛒 ¿Cuánto pagas?",q1,function(ok){if(ok)ask2();else mwSay(["Cuenta de "+it.p+" en "+it.p+", "+n+" veces, y vuelve a pedirlo."],null,"Doña Marta");});}
 ask2();}

/* ---------- v13.19: TIENDA DE ESTILO — personalizar al héroe (3D) ----------
   En La Canasta, Doña Marta vende ropa y accesorios. Se prueban gratis en el modelo 3D que gira; para comprar hay que
   pagar y calcular el vuelto (aprender a usar la tienda). Lo comprado queda para siempre y se cambia desde la mochila.
   Datos nuevos (no tocan lo de antes): w.own = {"cat:valor":1}, w.look = {cat: valor}. La gorra comprada antes (w.bag.gorra) se respeta. */
const MW_STY=[
 {id:"gorra",nm:"Gorra",ic:"🧢",it:[["#EF4444","Roja",0],["#2563EB","Azul",12],["#16A34A","Verde",12],["#9333EA","Morada",12],["#F59E0B","Naranja",12],["none","Sin gorra",0]]},
 {id:"camiseta",nm:"Camiseta",ic:"👕",it:[["#2563EB","Azul",0],["#DC2626","Roja",10],["#16A34A","Verde",10],["#FACC15","Amarilla",10],["#7C3AED","Morada",10],["#EC4899","Rosada",10],["#1F2937","Negra",14]]},
 {id:"pantalon",nm:"Pantalón",ic:"👖",it:[["#1E3A5F","Azul oscuro",0],["#111827","Negro",8],["#78350F","Café",8],["#6B7280","Gris",8],["#3F6212","Verde",8]]},
 {id:"zapatos",nm:"Zapatos",ic:"👟",it:[["#EF4444","Rojos",0],["#F8FAFC","Blancos",10],["#111827","Negros",10],["#2563EB","Azules",10],["#F59E0B","Dorados",18]]},
 {id:"peinado",nm:"Peinado",ic:"💇",it:[["spiky","Puntas",0],["short","Corto",15],["curly","Crespo",15],["long","Largo",15]]},
 {id:"pelo",nm:"Color de pelo",ic:"🎨",it:[["#3B2414","Castaño",0],["#111827","Negro",10],["#EAB308","Rubio",12],["#B45309","Cobrizo",12],["#3B82F6","Azul",20]]},
 {id:"gafas",nm:"Gafas",ic:"🕶️",it:[["none","Sin gafas",0],["#DC2626","Rojas",15],["#111827","Negras",15],["#D97706","Doradas",20]]},
 {id:"mochila",nm:"Mochila",ic:"🎒",it:[["#F59E0B","Naranja",0],["#DC2626","Roja",10],["#16A34A","Verde",10],["#2563EB","Azul",10]]}];
function mwStyCat(id){return MW_STY.find(function(c){return c.id===id;});}
function mwStyW(){const w=mwW();if(!w.own)w.own={};if(!w.look)w.look={};if(w.bag.gorra&&!w.look.gorra){w.look.gorra=w.bag.gorra;w.own["gorra:"+w.bag.gorra]=1;}return w;}
function mwStyOwn(w,c,v){const it=c.it.find(function(x){return x[0]===v;});return !!(it&&it[2]===0)||!!w.own[c.id+":"+v];}
function mwStyGet(L,id){const c=mwStyCat(id);return L[id]||c.it[0][0];}
/* look para el modelo 3D a partir de lo que tiene puesto (L) */
function mwLookFrom(L,pack){const g=function(id){return mwStyGet(L,id);};const gf=g("gafas");
 return{top:g("camiseta"),shirt:g("camiseta"),pants:g("pantalon"),shoes:g("zapatos"),hs:g("peinado"),hair:g("pelo"),skin:"#D9A066",cap:g("gorra"),glasses:gf==="none"?null:gf,pack:pack?g("mochila"):null};}
function mwHeroLook(){const w=mwStyW();return mwLookFrom(w.look,!!w.bag.mochila);}
function mwStyCss(){if(document.getElementById("mwstycss"))return;const s=document.createElement("style");s.id="mwstycss";s.textContent=
 ".mwsty{max-width:720px}.mwsty .stywrap{display:flex;gap:14px;align-items:stretch;flex-wrap:wrap}"
 +".mwsty .styprev{flex:0 0 220px;margin:auto;border-radius:24px;background:radial-gradient(circle at 50% 35%,#FFFFFF,#DBEAFE 60%,#A5B4FC);box-shadow:inset 0 -10px 24px rgba(79,70,229,.18);position:relative;overflow:hidden}"
 +".mwsty .styprev canvas{display:block;width:220px;height:260px}.mwsty .stycoins{position:absolute;top:8px;left:10px;background:rgba(255,255,255,.85);border-radius:999px;padding:3px 10px;font-weight:800;color:#92400E}"
 +".mwsty .styside{flex:1 1 300px;min-width:0}.mwsty .stytabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}"
 +".mwsty .stytabs button{flex:0 0 auto;border:0;border-radius:999px;padding:8px 12px;font:inherit;font-weight:800;background:#EEF2FF;color:#4338CA;box-shadow:0 2px 0 #C7D2FE}"
 +".mwsty .stytabs button.on{background:linear-gradient(135deg,#6366F1,#A855F7);color:#fff;box-shadow:0 3px 10px rgba(99,102,241,.4)}"
 +".mwsty .stygrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin-top:8px}"
 +".mwsty .styit{border:0;border-radius:18px;padding:10px 6px;font:inherit;background:#fff;box-shadow:0 3px 0 #E0E7FF,0 4px 12px rgba(15,23,42,.08);display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;transition:transform .1s}"
 +".mwsty .styit.sel{outline:3px solid #8B5CF6;transform:translateY(-2px)}.mwsty .styit .sw{width:38px;height:38px;border-radius:50%;box-shadow:inset 0 -4px 0 rgba(0,0,0,.15),0 0 0 3px #fff,0 0 0 4px #E5E7EB;display:flex;align-items:center;justify-content:center;font-size:1.3rem}"
 +".mwsty .styit small{font-weight:800;color:#334155}.mwsty .styit .pr{font-size:.8rem;font-weight:900;color:#B45309}.mwsty .styit .pr.own{color:#15803D}.mwsty .styit .pr.on{color:#7C3AED}"
 +".mwsty .styact{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.mwsty .styact .kbtn{flex:1 1 140px}.mwsty .stymsg{min-height:1.4em;margin:8px 2px 0;font-weight:700;color:#475569}";
 document.head.appendChild(s);}
/* panel: atShop = está en La Canasta (puede comprar); si no, solo se cambia lo que ya tiene */
function mwStyle(atShop){if(MW.dlg)MW.dlg=null;const w=mwStyW();mwStyCss();
 const S=MWX.sty&&MWX.sty.shop===!!atShop?MWX.sty:(MWX.sty={shop:!!atShop,cat:"camiseta",try:Object.assign({},w.look),msg:""});
 const c=mwStyCat(S.cat),cur=mwStyGet(S.try,c.id),own=mwStyOwn(w,c,cur),it=c.it.find(function(x){return x[0]===cur;}),wear=mwStyGet(w.look,c.id)===cur;
 const sw=function(c,x){if(c.id==="peinado")return '<span class="sw" style="background:#F5E1C8">'+({spiky:"⚡",short:"✂️",curly:"🌀",long:"〰️"}[x[0]])+'</span>';
  if(x[0]==="none")return '<span class="sw" style="background:#F1F5F9">🚫</span>';return '<span class="sw" style="background:'+x[0]+'">'+(c.id==="gafas"?"🕶️":"")+'</span>';};
 const grid=c.it.map(function(x){const o=mwStyOwn(w,c,x[0]),on=mwStyGet(w.look,c.id)===x[0];
  return '<button class="styit'+(x[0]===cur?" sel":"")+'" onclick="mwStyTry(\''+c.id+'\',\''+x[0]+'\')">'+sw(c,x)+'<small>'+esc(x[1])+'</small><span class="pr'+(on?" on":o?" own":"")+'">'+(on?"Puesto":o?"Es tuyo":x[2]+" 🪙")+'</span></button>';}).join("");
 let act;
 if(wear)act='<button class="kbtn white" disabled>✅ Ya lo tienes puesto</button>';
 else if(own)act='<button class="kbtn green" onclick="mwStyWear()">👕 Ponérmelo</button>';
 else if(S.shop)act='<button class="kbtn yellow" onclick="mwStyBuy()">🛒 Comprar · '+it[2]+' 🪙</button>';
 else act='<button class="kbtn white" disabled>🔒 Se compra en La Canasta</button>';
 mwLayer("quiz",'<div class="mwqbox mwsty"><h3>'+(S.shop?"👕 Ropa y estilo · La Canasta":"👕 Mi ropa")+'</h3><div class="stywrap"><div class="styprev"><span class="stycoins">🪙 '+prof().coins+'</span><div id="stycv"></div></div>'
  +'<div class="styside"><div class="stytabs">'+MW_STY.map(function(k){return '<button class="'+(k.id===c.id?"on":"")+'" onclick="mwStyTab(\''+k.id+'\')">'+k.ic+' '+esc(k.nm)+'</button>';}).join("")+'</div>'
  +'<div class="stygrid">'+grid+'</div><p class="stymsg">'+esc(S.msg||(S.shop?"Toca algo para probártelo. Probar es gratis.":"Aquí cambias lo que ya compraste."))+'</p>'
  +'<div class="styact">'+act+'<button class="kbtn white" onclick="mwStyDone()">Listo ▶</button></div></div></div></div>');
 mwStyPreview();}
function mwStyPreview(){const box=document.getElementById("stycv");if(!box)return;const w=mwW(),I3=mw3(),L=mwLookFrom(MWX.sty.try,!!w.bag.mochila);
 if(I3){const cv=document.createElement("canvas");cv.width=440;cv.height=520;box.innerHTML="";box.appendChild(cv);I3.live(cv,"heroe",L,{ry:.35,spin:1});}
 else{const cv=document.createElement("canvas");cv.width=220;cv.height=260;box.innerHTML="";box.appendChild(cv);const g=cv.getContext("2d");mwPerson(g,40,30,140,2,0,L.cap==="none"?Object.assign({},L,{cap:null}):L,0);}}
function mwStyTab(id){MWX.sty.cat=id;MWX.sty.msg="";mwStyle(MWX.sty.shop);}
function mwStyTry(cat,v){MWX.sty.try[cat]=v;MWX.sty.cat=cat;MWX.sty.msg="";try{beep([660],.04);}catch(e){}mwStyle(MWX.sty.shop);}
function mwStyWear(){const w=mwStyW(),S=MWX.sty,c=mwStyCat(S.cat),v=mwStyGet(S.try,c.id);if(!mwStyOwn(w,c,v))return;w.look[c.id]=v;if(c.id==="gorra")w.bag.gorra=v==="none"?"":v;save();S.msg="¡Listo! Ya lo tienes puesto.";mwStyle(S.shop);}
function mwStyDone(){const w=mwStyW();MWX.sty=null;save();mwLayerOff();}
function mwStyBuy(){const w=mwStyW(),S=MWX.sty,c=mwStyCat(S.cat),v=mwStyGet(S.try,c.id),it=c.it.find(function(x){return x[0]===v;});if(!it||!S.shop)return;
 const tot=it[2],coins=prof().coins;if(coins<tot){S.msg="Cuesta "+tot+" monedas y tienes "+coins+". Te faltan "+(tot-coins)+". ¡Gana más resolviendo retos!";return mwStyle(true);}
 const bill=[5,10,20,50,100].find(function(b){return b>tot;})||100;
 const q=expMC("La "+c.nm.toLowerCase()+" "+it[1].toLowerCase()+" cuesta "+tot+" monedas. Pagas con un billete de "+bill+". ¿Cuánto te devuelve Doña Marta? ("+bill+" − "+tot+")",String(bill-tot),[bill+tot,bill-tot+1,Math.abs(bill-tot-1),tot],"prob","La tienda: el vuelto",{ic:"🛒",sub:"Matemática",e:"Cuenta desde "+tot+" hasta "+bill+": "+bill+" − "+tot+" = "+(bill-tot)+"."});
 mwQuiz("🛒 ¿Cuánto te devuelven?",q,function(ok){const S2=MWX.sty=S;if(ok){prof().coins-=tot;w.own[c.id+":"+v]=1;w.look[c.id]=v;if(c.id==="gorra")w.bag.gorra=v==="none"?"":v;w.bag.compra=1;save();try{sWIN();}catch(e){}
   S2.msg="¡Comprado! Pagaste "+tot+" y te devolvieron "+(bill-tot)+". Ya lo tienes puesto.";}
  else S2.msg="Casi. Cuenta desde "+tot+" hasta "+bill+" y vuelve a intentarlo.";mwStyle(true);});}

/* ---------- combates ---------- */
const MW_TR={
 buho:{nm:"Búho Guardián",art:"🦉",team:[{id:"__buho",cat:"tablas",need:3}],win:function(w){w.ms.buho=1;},prize:10,end:["¡Uuh! Sí que sabes multiplicar. Puedes pasar.","El camino sigue al norte, hasta Villa Marea."]},
 coral:{nm:"Capitana Coral",team:[{id:"pulpo",cat:"leng",need:2},{id:"delfin",cat:"ingles",need:2},{id:"ballena",cat:"gram",need:3}],win:function(w){w.ins.ola=1;},prize:20,end:["¡Ganaste la Insignia Ola! 🌊","Ya puedes ir al Mirador del Cielo, al este de Villa Marea."]},
 nova:{nm:"Astrónoma Nova",team:[{id:"marte",cat:"mate",need:2},{id:"sirio",cat:"bandera",need:2},{id:"lactea",cat:"prob",need:3}],win:function(w){w.ins.estrella=1;},prize:25,end:["¡Ganaste la Insignia Estrella! ⭐","Ahora eres Explorador Estelar de Isla Brillante."]}};
/* v13.16: solo las tablas que ya ganó en el Centro de las tablas y la que está aprendiendo */
function mwTablas(){const b=typeof tbPickTable==="function"?tbPickTable():pick([2,3]),a=expR(1,10);return expMC("¿Cuánto es "+b+" × "+a+"?",String(a*b),[a*b+b,a+b,Math.max(0,a*b-b),a*b+1],"mate","Tablas de multiplicar",{e:a+(a===1?" grupo":" grupos")+" de "+b+": cuenta de "+b+" en "+b+", "+a+(a===1?" vez":" veces")+", y llegas a "+a*b+"."});}
function mwPickWild(z){const st=expSt(),L=expItZ(z),n=expCount(z).n,W={c:60,r:28,e:9,l:3},ok=function(i){return i.r==="c"||i.r==="r"||(i.r==="e"&&n>=3)||(i.r==="l"&&n>=6);},A=L.filter(ok);
 const w=A.map(function(i){return W[i.r]*(st.c[i.id]?1:1.6);}),t=w.reduce(function(a,b){return a+b;},0);let r=Math.random()*t;for(let i=0;i<A.length;i++){r-=w[i];if(r<=0)return A[i];}return A[0];}
function mwWild(z){const it=mwPickWild(z),R=EXP_RAR[it.r];MW.bt={kind:"wild",z:z,it:it,need:R[2],en:R[2],cats:expZ(z).cats,qi:expR(0,2)};sNO&&beep([330,440],.08);mwBtDraw();mwBtMenu("¡Apareció "+expNombre(it)+"!"+(expHas(it.id)?" (ya está en tu álbum: si lo atrapas otra vez, brillará más)":" ¡Es nuevo!"));}
function mwTrainer(id){const T=MW_TR[id];MW.bt={kind:"tr",tr:id,T:T,i:-1,cats:[]};mwTrNext(true);}
function mwTrNext(first){const B=MW.bt,T=B.T;B.i++;if(B.i>=T.team.length)return mwTrWin();const m=T.team[B.i];B.it=m.id==="__buho"?{id:"__buho",nm:"Búho Guardián",art:"🦉",r:"r"}:expIt(m.id);B.need=m.need;B.en=m.need;B.cats=[m.cat];B.qi=0;mwBtDraw();
 mwBtMenu(first?T.nm+" te reta. "+(T.team.length>1?"Tiene "+T.team.length+" criaturas. ":"")+"¡Acierta para ganar!":T.nm+" saca "+(B.it.ar?B.it.ar+" ":"")+B.it.nm+".");}
function mwTrWin(){const B=MW.bt,T=B.T,w=mwW();T.win(w);prof().coins+=T.prize;save();sWIN();confetti(26);mwLayerOff();mwSay(T.end.concat(["Premio: +"+T.prize+" 🪙"]),null,T.nm);}
function mwBtDraw(){const B=MW.bt,w=mwW(),ci=expIt(w.comp),z=B.kind==="wild"?expZ(B.z):null,R=EXP_RAR[B.it.r]||EXP_RAR.r;
 const bg=z?z.bg:B.tr==="coral"?"linear-gradient(160deg,#38BDF8,#0F766E)":B.tr==="nova"?"linear-gradient(160deg,#6366F1,#0F172A)":"linear-gradient(160deg,#86EFAC,#166534)";
 mwLayer("fight",'<div class="mwarena" style="background:'+bg+'"><canvas class="mwbcv" id="mwbcv"></canvas><div class="mwfoe"><div class="mwtag"><b>'+esc(B.it.nm)+'</b>'+(B.kind==="wild"?'<span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span>':'<span class="xprar" style="background:#334155">'+esc(B.T.nm)+'</span>')+'<div class="mwen" id="mwen"></div></div><div class="mwfart" id="mwfart">'+(B.it.id==="__buho"?mw3Art("__buho",170,'<span class="xpemo" style="font-size:96px">🦉</span>',-.45):mw3Art(B.it.id,170,expArt(B.it,150),-.45))+'</div></div>'
 +'<div class="mwme"><div class="mwmart">'+(ci?mw3Art(ci.id,140,expArt(ci,110),.6):"")+'</div><div class="mwtag"><b>'+(ci?esc(ci.nm):"")+'</b> <small>Nv '+(w.lv||1)+'</small><div id="mwhearts"></div></div></div></div><div class="mwpanel" id="mwpanel"></div>');mwBtBars();mwBScene(B.kind==="wild"?B.z:B.tr==="buho"?"bosque":B.tr==="coral"?"mar":"solar");mw3Live();}
function mwBtBars(){const B=MW.bt,w=mwW(),e=document.getElementById("mwen"),h=document.getElementById("mwhearts");if(e){let s='<span>Energía</span>';for(let i=0;i<B.need;i++)s+='<i class="'+(i<B.en?"on":"")+'"></i>';e.innerHTML=s;}if(h)h.textContent="❤️".repeat(Math.max(0,w.hp))+"🤍".repeat(Math.max(0,mwMaxHp()-w.hp));}
function mwBtMenu(msg){const B=MW.bt,w=mwW(),P=document.getElementById("mwpanel");if(!P||!B)return;MW.q=null;const cap=w.bag.cap||0,ready=B.en<=0;
 P.innerHTML='<p class="mwbmsg">'+esc(msg)+'</p><div class="mwbmenu"><button class="mwb fight" onclick="mwBtGo(0)">⚡ Retar<small>acierta y se cansa</small></button>'
 +(B.kind==="wild"?'<button class="mwb catch'+(ready?" ready":"")+'" onclick="mwBtGo(1)">🔮 Atrapar<small>'+cap+' cápsula'+(cap===1?"":"s")+'</small></button>':'')
 +((w.bag.jugo||0)>0&&w.hp<mwMaxHp()?'<button class="mwb" onclick="mwJugo()">🧃 Jugo<small>+1 corazón · tienes '+w.bag.jugo+'</small></button>':'')
 +'<button class="mwb run" onclick="mwBtRun()">'+(B.kind==="wild"?"🏃 Huir":"🏳️ Salir del reto")+'</button></div>';try{speakES(msg);}catch(e){}}
function mwJugo(){const w=mwW();if(!(w.bag.jugo>0))return;w.bag.jugo--;w.hp=Math.min(mwMaxHp(),w.hp+1);save();mwBtBars();mwBtMenu("¡Ñam! Tu compañero recuperó un corazón.");}
function mwBtRun(){const B=MW.bt;mwLayerOff();if(B&&B.kind==="tr")mwSay(["Vuelve cuando quieras intentarlo otra vez."],null,B.T.nm);}
function mwBtGo(act){const B=MW.bt,w=mwW();if(!B)return;
 if(act===1&&!(w.bag.cap>0))return mwBtMenu("No tienes cápsulas. Cómpralas en la tienda La Canasta de Doña Marta, en Pueblo Brisa.");
 const cat=B.cats[(B.qi++)%B.cats.length],q=cat==="tablas"?mwTablas():expQ(cat);if(!q)return mwBtMenu("No encontré un reto ahora. Intenta otra vez.");if(!q.ic){const c=EXP_CAT[q.cat]||EXP_CAT.mate;q.ic=c[0];q.sub=c[2];}
 if(act===1){w.bag.cap--;save();}
 mwAskQ("mwpanel",q,function(ok){mwBtAfter(act,ok);});}
function mwXP(){const w=mwW();w.xp=(w.xp||0)+1;const lv=1+Math.floor(w.xp/8);if(lv>(w.lv||1)){w.lv=lv;return true;}return false;}
function mwBtAfter(act,ok){const B=MW.bt,w=mwW();if(!B)return;const ci=expIt(w.comp);
 if(!ok){w.hp--;save();mwBtBars();mwBfx("miss");const fa=document.querySelector(".mwmart");if(fa){fa.classList.remove("hit");void fa.offsetWidth;fa.classList.add("hit");}
  if(w.hp<=0){return setTimeout(function(){mwFaint();},300);}
  return mwBtMenu(act===1?"La cápsula falló. ¡Sigue intentando!":"Ese no era. Tu compañero perdió un corazón.");}
 prof().coins+=1;const up=mwXP();save();
 if(act===0){B.en=Math.max(0,B.en-1);mwBtBars();mwBfx("hit");const fa=document.getElementById("mwfart");if(fa){fa.classList.remove("hit");void fa.offsetWidth;fa.classList.add("hit");}
  const lvl=up?" ¡"+(ci?ci.nm:"Tu compañero")+" subió al nivel "+w.lv+"!":"";
  if(B.kind==="tr"&&B.en<=0)return setTimeout(function(){mwBtMenu("¡"+B.it.nm+" se cansó!"+lvl);setTimeout(function(){if(MW.bt===B)mwTrNext(false);},1300);},200);
  return mwBtMenu(B.en<=0?"¡Está muy cansado! Es el momento de lanzar una cápsula 🔮."+lvl:"¡Acertaste! Le quedan "+B.en+" de energía."+lvl);}
 /* atrapar: con energía baja casi siempre funciona */
 const ch=B.en<=0?1:Math.max(.15,1-(B.en/B.need)*.85),win=Math.random()<ch;mwThrow(win);}
function mwThrow(win){const B=MW.bt,P=document.getElementById("mwpanel"),fa=document.getElementById("mwfart");if(P)P.innerHTML='<p class="mwbmsg">¡Lanzas la cápsula! 🔮</p>';
 if(fa)fa.innerHTML='<div class="mwball'+(win?" win":"")+'"></div>';mwBfx("throw");
 setTimeout(function(){if(MW.bt!==B)return;if(win)return mwCaught();if(fa)fa.innerHTML=expArt(B.it,130);mwBtMenu("¡Se salió de la cápsula! Bájale más la energía con retos.");},1700);}
function mwCaught(){const B=MW.bt,it=B.it,st=expSt(),p=prof(),nuevo=!expHas(it.id),R=EXP_RAR[it.r],c=nuevo?R[3]:Math.ceil(R[3]/2);st.c[it.id]=(st.c[it.id]||0)+1;st.n=(st.n||0)+1;p.coins+=c;p.xp+=c;save();sWIN();confetti(nuevo?30:14);mwBfx("caught");
 const P=document.getElementById("mwpanel"),fa=document.getElementById("mwfart");if(fa)fa.innerHTML='<div class="xpcap">'+expArt(it,130)+'</div>';
 if(P)P.innerHTML='<p class="mwbmsg"><b>'+(nuevo?"¡Atrapaste "+esc(expNombre(it))+"!":"¡"+esc(it.nm)+" brilla más! ✨ ×"+st.c[it.id])+'</b></p><p class="xpdato">'+esc(it.dt)+'</p><p class="mwsmall">+'+c+' 🪙</p><button class="kbtn green" onclick="mwLayerOff()">Seguir explorando ▶</button>';
 try{speakES((nuevo?"¡Lo atrapaste! ":"")+it.dt);}catch(e){}}
function mwFaint(){const w=mwW();mwLayerOff();const r=w.rs||{m:"pueblo",x:5,y:15};mwSay(["Tu compañero está muy cansado…","Lo llevamos al Centro de descanso para que recupere sus corazones."],function(){mwGo(r.m,r.x,r.y,2);mwHeal(0);});}

/* --- escenario animado de los combates (cielo, olas, estrellas, plataformas) y efectos al acertar o fallar --- */
const MWB={cv:null,g:null,th:"selva",fx:[],flash:0,red:0,shake:0,stars:null,raf:0,lt:0};
function mwBScene(th){const cv=document.getElementById("mwbcv");if(!cv)return;MWB.cv=cv;MWB.g=cv.getContext("2d");MWB.th=th;MWB.fx=[];MWB.flash=0;MWB.red=0;MWB.shake=0;
 const box=cv.parentNode,dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(box.clientWidth*dpr);cv.height=Math.round(box.clientHeight*dpr);
 MWB.stars=[];for(let i=0;i<90;i++)MWB.stars.push([Math.random(),Math.random(),Math.random()*1.6+.4,Math.random()*6]);
 cancelAnimationFrame(MWB.raf);MWB.lt=0;MWB.raf=requestAnimationFrame(mwBLoop);}
function mwBfx(k){const cv=MWB.cv;if(!cv)return;const W=cv.width,H=cv.height,fx=W*.78,fy=H*.42,mx=W*.2,my=H*.78;
 if(k==="hit"){MWB.flash=.6;MWB.shake=.35;for(let i=0;i<26;i++){const a=Math.random()*Math.PI*2,v=(.25+Math.random()*.55)*H;MWB.fx.push({k:"star",x:fx,y:fy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:.8+Math.random()*.3,r:H*(.012+Math.random()*.018),c:["#FDE047","#FFFFFF","#A5F3FC","#F9A8D4"][i%4]});}MWB.fx.push({k:"ring",x:fx,y:fy,t:0,life:.5,r:H*.08});}
 if(k==="miss"){MWB.red=.55;MWB.shake=.45;for(let i=0;i<10;i++)MWB.fx.push({k:"puff",x:mx+(Math.random()-.5)*W*.1,y:my-H*.1,vx:(Math.random()-.5)*W*.2,vy:-H*.3*Math.random(),t:0,life:.7,r:H*.03});}
 if(k==="caught"){MWB.flash=.9;for(let i=0;i<40;i++){const a=i/40*Math.PI*2;MWB.fx.push({k:"star",x:fx,y:fy,vx:Math.cos(a)*H*.5,vy:Math.sin(a)*H*.5,t:0,life:1.2,r:H*.02,c:i%2?"#FDE047":"#FFFFFF"});}for(let i=0;i<3;i++)MWB.fx.push({k:"ring",x:fx,y:fy,t:-i*.18,life:.8,r:H*.1});}
 if(k==="throw"){for(let i=0;i<12;i++)MWB.fx.push({k:"star",x:fx,y:fy,vx:(Math.random()-.5)*H*.4,vy:(Math.random()-.5)*H*.4,t:0,life:1.4,r:H*.012,c:"#C4B5FD"});}}
function mwBLoop(now){const cv=MWB.cv,g=MWB.g;if(!cv||!document.body.contains(cv)){MWB.cv=null;return;}const t=now/1000,dt=Math.min(.05,MWB.lt?(now-MWB.lt)/1000:.016);MWB.lt=now;const W=cv.width,H=cv.height;
 g.save();if(MWB.shake>0){g.translate((Math.random()-.5)*W*.02*MWB.shake/.45,(Math.random()-.5)*H*.02*MWB.shake/.45);MWB.shake=Math.max(0,MWB.shake-dt);}
 mwBBack(g,W,H,t);
 const plat=function(x,y,rx,ry,c1,c2,glow){g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(x,y+ry*.45,rx*1.02,ry*1.05,0,0,Math.PI*2);g.fill();const gr=g.createRadialGradient(x-rx*.3,y-ry*.4,0,x,y,rx);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();
  g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=H*.006;g.beginPath();g.ellipse(x,y,rx*.92,ry*.8,0,Math.PI*1.1,Math.PI*1.9);g.stroke();
  if(glow){g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(x,y,0,x,y,rx*1.2);gl.addColorStop(0,glow);gl.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gl;g.beginPath();g.ellipse(x,y,rx*1.2,ry*1.6,0,0,Math.PI*2);g.fill();g.restore();}};
 const P={selva:["#B8F09C","#4E9F45"],bosque:["#A3D97F","#3F7F3A"],mar:["#FFF0C4","#E2B86A"],solar:["#DDD6FE","#6D28D9","rgba(167,139,250,.35)"],cielo:["#BFDBFE","#1E3A8A","rgba(147,197,253,.35)"]}[MWB.th]||["#B8F09C","#4E9F45"];
 plat(W*.78,H*.6,W*.2,H*.075,P[0],P[1],P[2]);plat(W*.2,H*.86,W*.22,H*.075,P[0],P[1],P[2]);
 for(let i=MWB.fx.length-1;i>=0;i--){const p=MWB.fx[i];p.t+=dt;if(p.t<0)continue;if(p.t>=p.life){MWB.fx.splice(i,1);continue;}const k=p.t/p.life;
  if(p.k==="star"){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy=p.vy*.96+H*.25*dt;g.save();g.globalCompositeOperation="lighter";g.globalAlpha=1-k;g.fillStyle=p.c;g.translate(p.x,p.y);g.rotate(t*4);g.beginPath();for(let q=0;q<10;q++){const a=q*Math.PI/5,rr=q%2?p.r*.42:p.r;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.closePath();g.fill();g.restore();}
  else if(p.k==="ring"){g.strokeStyle="rgba(255,255,255,"+(1-k)+")";g.lineWidth=H*.012*(1-k)+1;g.beginPath();g.arc(p.x,p.y,p.r*(1+k*3),0,Math.PI*2);g.stroke();}
  else if(p.k==="puff"){p.x+=p.vx*dt;p.y+=p.vy*dt;g.fillStyle="rgba(255,255,255,"+(.6*(1-k))+")";g.beginPath();g.arc(p.x,p.y,p.r*(1+k*2),0,Math.PI*2);g.fill();}}
 g.restore();
 if(MWB.flash>0){g.fillStyle="rgba(255,255,255,"+MWB.flash+")";g.fillRect(0,0,W,H);MWB.flash=Math.max(0,MWB.flash-dt*1.8);}
 if(MWB.red>0){const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);v.addColorStop(0,"rgba(239,68,68,0)");v.addColorStop(1,"rgba(239,68,68,"+MWB.red+")");g.fillStyle=v;g.fillRect(0,0,W,H);MWB.red=Math.max(0,MWB.red-dt*1.2);}
 MWB.raf=requestAnimationFrame(mwBLoop);}
function mwBBack(g,W,H,t){const th=MWB.th,S=MWB.stars;
 const sky=function(a,b,c){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(.6,b);gr.addColorStop(1,c||b);g.fillStyle=gr;g.fillRect(0,0,W,H);};
 const stars=function(n,a){g.fillStyle="#FFFFFF";for(let i=0;i<n&&i<S.length;i++){const s=S[i],tw=.5+.5*Math.sin(t*2+s[3]);g.globalAlpha=tw*a;g.beginPath();g.arc(s[0]*W,s[1]*H*.8,s[2]*H*.004,0,Math.PI*2);g.fill();}g.globalAlpha=1;};
 const hills=function(y,amp,col,sp,f){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=W/40){g.lineTo(x,y+Math.sin(x/W*Math.PI*f+t*sp)*amp+Math.sin(x/W*Math.PI*f*2.3)*amp*.4);}g.lineTo(W,H);g.closePath();g.fill();};
 const glow=function(x,y,r,c){g.save();g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(x,y,0,x,y,r);gl.addColorStop(0,c);gl.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gl;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.restore();};
 const rays=function(x,y,col){g.save();g.globalCompositeOperation="lighter";g.translate(x,y);g.rotate(t*.08);g.fillStyle=col;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(W*1.2,-W*.06);g.lineTo(W*1.2,W*.06);g.closePath();g.fill();}g.restore();};
 if(th==="selva"||th==="bosque"){if(th==="selva"){sky("#7DD3FC","#C8F2D9","#9BE28A");rays(W*.12,H*.05,"rgba(255,250,210,.05)");glow(W*.12,H*.05,H*.5,"rgba(255,244,190,.8)");}
  else{sky("#FDBA74","#F9A8D4","#7C3AED");glow(W*.5,H*.55,H*.6,"rgba(253,186,116,.6)");stars(30,.6);}
  hills(H*.42,H*.04,th==="selva"?"#9ED99A":"#6D4AA8",.05,2);hills(H*.5,H*.05,th==="selva"?"#6FC27A":"#4C2F86",.08,3);hills(H*.62,H*.035,th==="selva"?"#4FAF58":"#2E1B5E",.1,4);
  g.fillStyle=th==="selva"?"rgba(21,94,45,.9)":"rgba(20,10,50,.9)";[[0,0,1],[W,0,-1]].forEach(function(c){for(let i=0;i<4;i++){const sw=Math.sin(t*1.2+i)*.06;g.save();g.translate(c[0],c[1]+H*.05*i);g.rotate((c[2]>0?.6:Math.PI-.6)+i*.25*c[2]+sw);g.beginPath();g.ellipse(H*.22,0,H*.22,H*.06,0,0,Math.PI*2);g.fill();g.restore();}});
  for(let i=0;i<14;i++){const s=S[i],x=((s[0]*W+t*W*.03*(1+s[2]))%W),y=(s[1]*H+t*H*.05*s[2])%H;g.save();g.translate(x,y);g.rotate(t+s[3]);g.fillStyle=th==="selva"?(i%2?"rgba(250,204,21,.8)":"rgba(132,204,22,.8)"):"rgba(253,230,138,.9)";if(th==="bosque"){glow(0,0,H*.03,"rgba(253,230,138,"+(.5+.5*Math.sin(t*3+i))+")");}else{g.beginPath();g.ellipse(0,0,H*.018,H*.009,0,0,Math.PI*2);g.fill();}g.restore();}
  return;}
 if(th==="mar"){sky("#60C5F7","#D9F3FF","#D9F3FF");glow(W*.85,H*.12,H*.45,"rgba(255,248,210,.8)");
  g.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<3;i++){const x=((t*W*.015+i*W*.4)%(W*1.3))-W*.15,y=H*(.1+i*.08);g.beginPath();g.ellipse(x,y,W*.09,H*.035,0,0,Math.PI*2);g.ellipse(x+W*.05,y-H*.02,W*.06,H*.035,0,0,Math.PI*2);g.ellipse(x-W*.05,y+H*.005,W*.05,H*.025,0,0,Math.PI*2);g.fill();}
  const sea=g.createLinearGradient(0,H*.4,0,H);sea.addColorStop(0,"#38BDF8");sea.addColorStop(1,"#075985");g.fillStyle=sea;g.fillRect(0,H*.4,W,H*.6);
  for(let r=0;r<7;r++){const y=H*(.43+r*.08),a=.15+r*.06;g.strokeStyle="rgba(255,255,255,"+a+")";g.lineWidth=H*.006;g.beginPath();for(let x=0;x<=W;x+=W/50)g.lineTo(x,y+Math.sin(x/W*Math.PI*(6+r)+t*(1.2+r*.2))*H*.008*(1+r*.4));g.stroke();}
  for(let i=0;i<20;i++){const s=S[i],x=s[0]*W,y=H*(.42+s[1]*.25),tw=Math.sin(t*3+s[3]);if(tw>.75){g.fillStyle="rgba(255,255,255,"+(tw-.75)*4+")";g.fillRect(x,y,H*.012,H*.003);}}
  for(let i=20;i<32;i++){const s=S[i],y=H-((t*H*.12*s[2]+s[1]*H)%(H*.55));g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=H*.003;g.beginPath();g.arc(s[0]*W+Math.sin(t*2+i)*W*.01,y,H*.008*s[2],0,Math.PI*2);g.stroke();}
  return;}
 if(th==="solar"){const bg=g.createRadialGradient(W*.6,H*.4,0,W*.6,H*.4,Math.max(W,H));bg.addColorStop(0,"#3B2E91");bg.addColorStop(.6,"#141244");bg.addColorStop(1,"#070818");g.fillStyle=bg;g.fillRect(0,0,W,H);
  glow(W*.3,H*.3,H*.55,"rgba(236,72,153,.22)");glow(W*.75,H*.25,H*.5,"rgba(56,189,248,.18)");stars(90,1);
  const px=W*.12,py=H*.22,pr=H*.09;const pg=g.createRadialGradient(px-pr*.4,py-pr*.4,0,px,py,pr);pg.addColorStop(0,"#FDE68A");pg.addColorStop(1,"#B45309");g.fillStyle=pg;g.beginPath();g.arc(px,py,pr,0,Math.PI*2);g.fill();g.strokeStyle="rgba(253,230,138,.7)";g.lineWidth=H*.012;g.beginPath();g.ellipse(px,py,pr*1.9,pr*.45,-.35+Math.sin(t*.3)*.05,0,Math.PI*2);g.stroke();
  for(let i=0;i<5;i++){const a=t*.4+i*1.25,x=W*.78+Math.cos(a)*W*.17,y=H*.42+Math.sin(a)*H*.06;glow(x,y,H*.025,"rgba(196,181,253,.9)");}
  return;}
 if(th==="cielo"){sky("#020617","#1E1B4B","#312E81");stars(90,1);
  g.save();g.globalCompositeOperation="lighter";for(let b=0;b<3;b++){const gr=g.createLinearGradient(0,H*.1,0,H*.55);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(.5,b===1?"rgba(192,132,252,.22)":"rgba(74,222,128,.2)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.beginPath();g.moveTo(0,H*.55);for(let x=0;x<=W;x+=W/40)g.lineTo(x,H*(.18+b*.07)+Math.sin(x/W*Math.PI*2+t*.6+b)*H*.07);g.lineTo(W,H*.55);g.closePath();g.fill();}g.restore();
  const k=(t*.25)%1;if(k<.25){const q=k/.25,x=W*(.2+q*.6),y=H*(.08+q*.25);g.strokeStyle="rgba(255,255,255,"+(1-q)+")";g.lineWidth=H*.006;g.beginPath();g.moveTo(x,y);g.lineTo(x-W*.08,y-H*.04);g.stroke();}
  return;}}

/* ---------- mochila y misiones ---------- */
function mwBag(){if(MW.busy||MW.dlg)return;const w=mwW(),ci=expIt(w.comp),C=expCount(),got=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;
 mwLayer("quiz",'<div class="mwqbox mwpack"><h3>🎒 Mi mochila</h3>'
 +(ci?'<div class="mwcomp">'+expArt(ci,64)+'<div><b>'+esc(ci.nm)+'</b> · Nv '+(w.lv||1)+'<br>'+"❤️".repeat(Math.max(0,w.hp))+"🤍".repeat(Math.max(0,mwMaxHp()-w.hp))+'</div></div>':'<p>Todavía no tienes compañero.</p>')
 +'<div class="mwitems"><span>🔮 Cápsulas <b>'+(w.bag.cap||0)+'</b></span><span>🧃 Jugos <b>'+(w.bag.jugo||0)+'</b></span><span>🧩 Piezas <b>'+got+'/4</b></span><span>🪙 Monedas <b>'+prof().coins+'</b></span><span>🏅 Insignias <b>'+(w.ins.ola?"🌊":"")+(w.ins.estrella?"⭐":"")+(!w.ins.ola&&!w.ins.estrella?"—":"")+'</b></span><span>📖 Álbum <b>'+C.n+'/'+C.t+'</b></span></div>'
 +((w.bag.jugo||0)>0&&w.hp<mwMaxHp()?'<button class="kbtn yellow" onclick="mwBagJugo()">🧃 Tomar un jugo</button>':'')
 +'<h4>Misiones</h4><ul class="mwms">'+mwHint().map(function(m){return '<li class="'+(m[0]?"done":"")+'">'+(m[0]?"✅":"⬜")+' '+esc(m[1])+'</li>';}).join("")+'</ul>'
 +'<button class="kbtn green" onclick="mwLayerOff()">Seguir jugando ▶</button><button class="kbtn white" onclick="mwStyle(false)">👕 Mi ropa</button><button class="kbtn white" onclick="expAlbum()">📖 Mi álbum</button><button class="kbtn white" onclick="mwExit()">🏠 Salir al inicio</button></div>');}
function mwBagJugo(){const w=mwW();if(!(w.bag.jugo>0))return;w.bag.jugo--;w.hp=Math.min(mwMaxHp(),w.hp+1);save();mwBag();}
function mwExit(){save();MW.on=0;screenKidMap();}

/* ---------- pantalla ---------- */
function mwDpad(){return '<div class="mwpad" aria-label="Caminar">'+[["up",0,"▲"],["left",3,"◀"],["right",1,"▶"],["down",2,"▼"]].map(function(b){return '<button class="mwd '+b[0]+'" data-d="'+b[1]+'" aria-label="'+["Arriba","Derecha","Abajo","Izquierda"][b[1]]+'">'+b[2]+'</button>';}).join("")+'</div>';}
function screenExpedicion(){setTheme("kid");if(typeof stopGames==="function")stopGames();EXP.tok++;const st=expSt(),w=st.w;
 if(!MW_MAPS[w.m]){w.m="pueblo";w.x=5;w.y=6;}
 render(topbar("mwExit()")+'<div class="mwbox" id="mwbox"><div class="mwview"><canvas id="mwcv"></canvas><div class="mwhud"><span id="mwplace"></span><span>🪙 <b id="mwcoins"></b></span><span id="mwhp"></span></div>'
 +'<div id="mwdlg" class="mwdlg" onclick="mwA()"></div><div class="mwctl">'+mwDpad()+'<div class="mwbtns"><button class="mwbag" onclick="mwBag()" aria-label="Mochila">🎒</button><button class="mwa" onclick="mwA()" aria-label="Hablar o tomar">✋</button></div></div></div><div id="mwbt" class="mwbt"></div></div>');
 MW.cv=document.getElementById("mwcv");MW.g=MW.cv.getContext("2d");MW.m=w.m;MW.M=MW_MAPS[w.m];MW.x=w.x;MW.y=w.y;MW.d=w.d||2;MW.mv=null;MW.dlg=null;MW.busy=0;MW.bt=null;MW.hold=-1;MW.flT=null;MW.fl=null;MW.cache={};MWX.cam=null;MWX.parts=[];MWX.enc=null;MWX.iris=performance.now();MWX.banner={t0:performance.now()+300,txt:MW_MAPS[w.m].nm};
 if(mwSolid(MW.x,MW.y)&&!mwNpcAt(MW.x,MW.y)){/* por si un cambio del mapa dejó al jugador en una casilla bloqueada */MW.m="pueblo";MW.M=MW_MAPS.pueblo;MW.x=5;MW.y=6;}
 mwSize();mwHud();mwPadInit();
 if(!MW.on){MW.on=1;MW.raf=requestAnimationFrame(mwLoop);}
 if(!w.comp&&!EXP.dijo){EXP.dijo=1;mwSay(["¡Bienvenido a Isla Brillante!","Camina con la cruz de abajo (o con las flechas). Con ✋ hablas con las personas, lees letreros y recoges cosas.","Aquí nadie gana sin aprender: cada reto que resuelves te ayuda a atrapar criaturas y a avanzar.","Habla con Mamá: está junto a la mesa."]);}
 else if(!EXP.dijo){EXP.dijo=1;mwSay(["¡De vuelta en Isla Brillante! Tu misión: "+(mwHint().find(function(m){return !m[0];})||[0,"completar tu álbum"])[1]+"."]);}}
function mwPadInit(){document.querySelectorAll(".mwd").forEach(function(b){const d=+b.dataset.d,on=function(e){e.preventDefault();MW.hold=d;if(MW.dlg)return;mwTry(d);},off=function(e){if(MW.hold===d)MW.hold=-1;};
 b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointerleave",off);b.addEventListener("pointercancel",off);b.addEventListener("contextmenu",function(e){e.preventDefault();});});
 if(!MW.keys){MW.keys=1;const K={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,w:0,d:1,s:2,a:3,W:0,D:1,S:2,A:3};
  window.addEventListener("keydown",function(e){if(!MW.on||!document.getElementById("mwcv"))return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(K[e.key]!=null&&!MW.busy){e.preventDefault();MW.hold=K[e.key];if(!MW.dlg&&!e.repeat)mwTry(K[e.key]);}else if((e.key==="Enter"||e.key===" ")&&!MW.busy){e.preventDefault();mwA();}});
  window.addEventListener("keyup",function(e){if(K[e.key]!=null&&MW.hold===K[e.key])MW.hold=-1;});
  window.addEventListener("resize",function(){if(MW.on&&MW.cv)mwSize();});}}
function expZona(){return screenExpedicion();}

/* ---------- álbum ---------- */
function expAlbum(){setTheme("kid");if(typeof stopGames==="function")stopGames();MW.on=0;EXP.tok++;const C=expCount();
 render(topbar("screenExpedicion()")
 +'<div class="xphero"><span class="xpic" aria-hidden="true">📖</span><div><h1>Mi álbum</h1><p>'+C.n+' de '+C.t+' descubiertos</p></div></div>'
 +EXP_Z.map(function(z){const L=expItZ(z.id),c=expCount(z.id);return '<p class="appsec">'+z.ic+' '+z.nm+' · '+c.n+'/'+c.t+'</p><div class="xpgrid" style="background:'+z.dk+'">'+L.map(function(i){const h=expHas(i.id);return '<button class="xpcell" onclick="'+(h?"expFicha('"+i.id+"')":"screenExpedicion()")+'" aria-label="'+(h?esc(i.nm):"Sin descubrir")+'">'+expArt(i,54,!h)+'<small>'+(h?esc(i.nm):"?")+'</small><i style="background:'+EXP_RAR[i.r][1]+'"></i></button>';}).join("")+'</div>';}).join("")
 +'<button class="kbtn green" onclick="screenExpedicion()">🗺️ Volver a la isla</button>');}
function expFicha(id){const it=expIt(id);if(!it||!expHas(id))return expAlbum();const z=expZ(it.z),R=EXP_RAR[it.r],n=expSt().c[id];setTheme("kid");
 render(topbar("expAlbum()")
 +'<div class="xpstage" style="background:'+z.bg+'"><div class="xpapp">'+expArt(it,150)+'</div><span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span></div>'
 +'<div class="card center"><h2 style="margin:0 0 6px">'+esc(it.nm)+(n>1?' <small>✨×'+n+'</small>':'')+'</h2><p class="xpdato">'+esc(it.dt)+'</p></div>'
 +'<button class="kbtn white" onclick="speakES('+jsStrX(it.dt)+')">🔊 Escuchar</button><button class="kbtn green" onclick="screenExpedicion()">🗺️ Volver a la isla</button>');
 speakES(it.nm+". "+it.dt);}
function jsStrX(s){return typeof jsStr==="function"?jsStr(s):"'"+String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/"/g,"&quot;")+"'";}

/* ---------- en el inicio: los temas del cole a la vista ---------- */
function expHomeHTML(){const p=prof();if(!p||(p.type&&p.type!=="kid")||typeof EXAM_SUBJECTS==="undefined")return"";const C=expCount(),w=expSt().w,ins=(w.ins.ola?1:0)+(w.ins.estrella?1:0);
 return '<section class="xphome" aria-label="Mis temas del cole"><header><b>📚 Mis temas del cole</b><button onclick="screenExam()">Ver todos ›</button></header><div class="xpsubs">'
 +EXAM_SUBJECTS.map(function(s){const U=s.units,m=U.filter(function(u){return expBest(u.id)>=80;}).length,nx=U.filter(function(u){return typeof EXAM_BANK[u.id]==="function";}).sort(function(a,b){return expBest(a.id)-expBest(b.id);})[0];
  return '<button class="xpsub" style="border-color:'+s.color+'" onclick="screenExam()"><span class="xpsi">'+s.ic+'</span><b>'+esc(s.nm)+'</b><small>'+(nx?"Practica: "+esc(nx.nm):"")+'</small><span class="xpsbar"><i style="width:'+Math.round(m/U.length*100)+'%;background:'+s.color+'"></i></span><small>'+m+' de '+U.length+' dominados</small></button>';}).join("")
 +'</div><button class="xpgo" onclick="screenExpedicion()"><span>🏝️</span><span><b>Isla Brillante: aventura para aprender</b><small>Misiones, tienda, rompecabezas y criaturas con retos · '+C.n+'/'+C.t+' · insignias '+ins+'/2</small></span><span>▶</span></button></section>';}
