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
 ["Argentina","Suramérica",'<rect width="30" height="20" fill="#74ACDF"/><rect y="6.6" width="30" height="6.8" fill="#fff"/><circle cx="15" cy="10" r="2.2" fill="#F6B40E"/>'],
 ["Brasil","Suramérica",'<rect width="30" height="20" fill="#009C3B"/><path d="M15 2 L28 10 L15 18 L2 10Z" fill="#FFDF00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/>'],
 ["México","Norteamérica",'<rect width="10" height="20" fill="#006847"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE1126"/><circle cx="15" cy="10" r="2.4" fill="#8C6239"/>'],
 ["España","Europa",'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>'],
 ["Chile","Suramérica",'<rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#D52B1E"/><rect width="10" height="10" fill="#0039A6"/><circle cx="5" cy="5" r="2" fill="#fff"/>'],
 ["Estados Unidos","Norteamérica",'<rect width="30" height="20" fill="#B22234"/><g fill="#fff"><rect y="1.5" width="30" height="1.5"/><rect y="4.6" width="30" height="1.5"/><rect y="7.7" width="30" height="1.5"/><rect y="10.8" width="30" height="1.5"/><rect y="13.9" width="30" height="1.5"/><rect y="17" width="30" height="1.5"/></g><rect width="13" height="10.8" fill="#3C3B6E"/>'],
 ["Venezuela","Suramérica",'<rect width="30" height="7" fill="#FFCC00"/><rect y="6.6" width="30" height="7" fill="#00247D"/><rect y="13.3" width="30" height="6.7" fill="#CF142B"/><g fill="#fff"><circle cx="10" cy="11" r=".7"/><circle cx="12.5" cy="9.3" r=".7"/><circle cx="15" cy="8.8" r=".7"/><circle cx="17.5" cy="9.3" r=".7"/><circle cx="20" cy="11" r=".7"/></g>'],
 ["Ecuador","Suramérica",'<rect width="30" height="10" fill="#FFDD00"/><rect y="10" width="30" height="5" fill="#034EA2"/><rect y="15" width="30" height="5" fill="#ED1C24"/><circle cx="15" cy="10" r="2.6" fill="#7B5B2E"/>']];
function expFlagSVG(f,w){return '<svg class="xflag" viewBox="0 0 30 20" width="'+(w||150)+'" height="'+Math.round((w||150)*2/3)+'" aria-hidden="true">'+f[2]+'<rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".5"/></svg>';}
function expBandera(){const f=pick(EXP_FLAGS),otros=shuffled(EXP_FLAGS.filter(function(x){return x!==f;}));
 if(Math.random()<.78)return expMC("¿De qué país es esta bandera?",f[0],otros.slice(0,3).map(function(x){return x[0];}),"bandera","Banderas del mundo",{pic:expFlagSVG(f)});
 return expMC(f[0]+" queda en…",f[1],["Suramérica","Europa","Asia","Norteamérica","África"].filter(function(c){return c!==f[1];}).slice(0,3),"bandera","Países y continentes",{pic:expFlagSVG(f,110)});}
/* problemas de la vida diaria (tienda, repartir, grupos), a nivel de 2.º */
function expProb(){const t=expR(0,5),N=pick(["Lyan","Sofía","Mateo","Ana","Simón"]);
 if(t===0){const a=expR(12,48),b=expR(11,40);return expMC(N+" tiene "+a+" monedas y la abuela le regala "+b+" más. ¿Cuántas tiene ahora?",String(a+b),[a+b+10,a+b-1,Math.abs(a-b)],"prob","Problemas de sumar");}
 if(t===1){const a=expR(35,90),b=expR(12,a-10);return expMC("En la tienda había "+a+" bananos y se vendieron "+b+". ¿Cuántos quedan?",String(a-b),[a+b,a-b+10,a-b-1],"prob","Problemas de restar");}
 if(t===2){const p=pick([2,3,4,5,10]),n=expR(2,6),o=pick([["cápsulas","cápsula"],["jugos","jugo"],["lápices","lápiz"],["paletas","paleta"]]);return expMC("Cada "+o[1]+" cuesta "+p+" monedas. ¿Cuánto pagas por "+n+" "+o[0]+"?",String(p*n),[p+n,p*n+p,p*n-1],"prob","La tienda: multiplicar");}
 if(t===3){const c=expR(3,9),b=pick([10,20]);return expMC("Compras algo de "+c+" monedas y pagas con un billete de "+b+". ¿Cuánto te devuelven?",String(b-c),[b+c,b-c+1,c],"prob","La tienda: el vuelto");}
 if(t===4){const k=pick([2,3,4,5]),e=expR(2,5);return expMC("Hay "+k*e+" galletas para "+k+" amigos, por partes iguales. ¿Cuántas le tocan a cada uno?",String(e),[k*e-k,e+1,k],"prob","Repartir");}
 const g=expR(2,6),c=pick([2,3,5]);return expMC("Hay "+g+" nidos y en cada nido "+c+" huevitos. ¿Cuántos huevitos hay?",String(g*c),[g+c,g*c+1,g*c-c],"prob","Grupos iguales");}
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
 for(let t=0;t<14;t++){let q=expGen(cat);if(!q&&t>3)q=expGen(pick(["prob","gram","ingles","bandera"]));if(!q)continue;q.k=expKeyQ(q);q.cat=q.cat||cat;if(!first)first=q;if(seen.indexOf(q.k)<0){first=q;break;}}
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
const MW_PIECES=[{id:"p1",m:"pueblo",x:17,y:2},{id:"p2",m:"sendero",x:17,y:9},{id:"p3",m:"sendero",x:2,y:20},{id:"p4",m:"villa",x:17,y:13}];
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
function mwGrass(g,s,v,night,inside){if(inside){g.fillStyle="#E8C795";g.fillRect(0,0,s,s);g.fillStyle="rgba(140,90,40,.18)";g.fillRect(0,s*.48,s,s*.04);g.fillRect(v%2?s*.3:s*.7,0,s*.03,s*.48);g.fillRect(v%2?s*.75:s*.2,s*.52,s*.03,s*.48);return;}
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
 if(ch==="X"||ch==="C"||ch==="Z"){g.fillStyle="rgba(0,0,0,.12)";g.fillRect(s*.04,s*.2,s*.96,s*.75);g.fillStyle=ch==="C"?"#B45309":"#C08552";mwRR(g,0,s*.12,s,s*.7,s*.08);g.fill();g.fillStyle=ch==="C"?"#D97706":"#DDA56B";g.fillRect(0,s*.12,s,s*.2);
  if(ch==="Z"){mwCirc(g,s*.5,s*.4,s*.16,"#FFFFFF");g.fillStyle="#6366F1";g.beginPath();g.arc(s*.5,s*.4,s*.16,Math.PI,0);g.fill();mwCirc(g,s*.5,s*.4,s*.05,"#FDE68A");}return;}
 if(ch==="b"){g.fillStyle="#8B5A2B";g.fillRect(s*.08,0,s*.84,s);g.fillStyle="#FFFFFF";mwRR(g,s*.14,s*.06,s*.72,s*.3,s*.08);g.fill();g.fillStyle="#3B82F6";mwRR(g,s*.12,s*.4,s*.76,s*.6,s*.08);g.fill();return;}
 if(ch==="P"){g.fillStyle="#C08552";g.fillRect(s*.05,s*.55,s*.9,s*.4);g.fillStyle="#1E293B";mwRR(g,s*.18,s*.12,s*.64,s*.46,s*.06);g.fill();const gr=g.createLinearGradient(0,s*.16,0,s*.52);gr.addColorStop(0,"#38BDF8");gr.addColorStop(1,"#6366F1");g.fillStyle=gr;g.fillRect(s*.23,s*.17,s*.54,s*.36);return;}
 if(ch==="h"){g.fillStyle="#B45309";mwRR(g,s*.3,s*.56,s*.4,s*.34,s*.08);g.fill();mwCirc(g,s*.5,s*.4,s*.22,"#22C55E");mwCirc(g,s*.38,s*.32,s*.13,"#4ADE80");return;}
 if(ch==="m"){g.fillStyle="#B91C1C";mwRR(g,s*.06,s*.18,s*.88,s*.64,s*.1);g.fill();g.fillStyle="#FCA5A5";g.fillRect(s*.16,s*.46,s*.68,s*.06);return;}}
function mwTileImg(ch,v){const night=!!(MW.M&&MW.M.night),inside=!!(MW.M&&MW.M.inside),k=ch+"|"+(v%4)+"|"+(night?1:0)+(inside?1:0)+"|"+MW.ts;let c=MW.cache[k];if(c)return c;
 c=document.createElement("canvas");c.width=c.height=MW.ts;const g=c.getContext("2d");if(ch==="#"||ch==="D")mwGrass(g,MW.ts,v,night,inside);else mwDrawTile(g,ch,MW.ts,v%4,night,inside);MW.cache[k]=c;return c;}

/* --- edificios --- */
function mwBld(g,b,s){const x=b.x*s,y=b.y*s,w=b.w*s,h=b.h*s,K={casa:["#F8EBD4","#E25B45","#B83D2C"],obs:["#EEF2FF","#4F46E5","#3730A3"],centro:["#FFF1F5","#EC4899","#BE185D"],tienda:["#FEFCE8","#16A34A","#15803D"],torre:["#E0F2FE","#0EA5E9","#0369A1"]}[b.k];
 g.fillStyle="rgba(0,0,0,.16)";mwRR(g,x+s*.1,y+h-s*.2,w,s*.35,s*.15);g.fill();
 g.fillStyle=K[0];mwRR(g,x+s*.08,y+s*.9,w-s*.16,h-s*.95,s*.12);g.fill();
 if(b.k==="obs"){g.fillStyle=K[1];g.beginPath();g.ellipse(x+w/2,y+s*1.05,w*.5,s*1.0,0,Math.PI,0);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(x+w*.38,y+s*.62,w*.12,s*.3,-.4,0,Math.PI*2);g.fill();g.fillStyle="#1E1B4B";g.fillRect(x+w*.55,y+s*.1,s*.3,s*.6);}
 else if(b.k==="torre"){g.fillStyle=K[1];g.beginPath();g.moveTo(x-s*.05,y+s*1.05);g.lineTo(x+w/2,y-s*.55);g.lineTo(x+w+s*.05,y+s*1.05);g.closePath();g.fill();g.fillStyle="#FDE047";const cx=x+w/2,cy=y-s*.35,r=s*.32;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fill();}
 else{g.fillStyle=K[1];mwRR(g,x-s*.08,y+s*.05,w+s*.16,s*1.05,s*.22);g.fill();g.fillStyle=K[2];g.fillRect(x-s*.08,y+s*.95,w+s*.16,s*.12);
  if(b.k==="tienda"){for(let i=0;i<b.w*2;i++){g.fillStyle=i%2?"#FFFFFF":K[1];g.beginPath();g.moveTo(x+i*s/2,y+s*1.05);g.lineTo(x+(i+1)*s/2,y+s*1.05);g.lineTo(x+(i+1)*s/2,y+s*1.28);g.quadraticCurveTo(x+(i+.5)*s/2,y+s*1.42,x+i*s/2,y+s*1.28);g.closePath();g.fill();}}
  if(b.k==="centro"){g.fillStyle="#FFFFFF";const cx=x+w/2,cy=y+s*.52;g.beginPath();g.moveTo(cx,cy+s*.22);g.bezierCurveTo(cx-s*.42,cy-s*.08,cx-s*.16,cy-s*.36,cx,cy-s*.12);g.bezierCurveTo(cx+s*.16,cy-s*.36,cx+s*.42,cy-s*.08,cx,cy+s*.22);g.fill();}}
 const dx=Object.keys(MW.M.doors||{}).map(function(k){return k.split(",").map(Number);}).find(function(p){return p[0]>=b.x&&p[0]<b.x+b.w&&p[1]>=b.y&&p[1]<b.y+b.h;});
 for(let i=0;i<b.w;i++){const wx=x+i*s;if(dx&&b.x+i===dx[0])continue;if(i===0&&b.w>4)continue;g.fillStyle="#7DD3FC";mwRR(g,wx+s*.25,y+h-s*1.05,s*.5,s*.42,s*.08);g.fill();g.fillStyle="rgba(255,255,255,.6)";g.fillRect(wx+s*.3,y+h-s*1.0,s*.12,s*.3);}
 if(dx){const ddx=dx[0]*s,ddy=dx[1]*s;g.fillStyle="#7C4A22";mwRR(g,ddx+s*.2,ddy+s*.28,s*.6,s*.72,s*.22);g.fill();mwCirc(g,ddx+s*.66,ddy+s*.66,s*.04,"#FDE68A");}}

/* --- personajes (cabezones, redondos) --- */
function mwPerson(g,x,y,s,d,step,L){const f=step?1:0;g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.ellipse(x+s*.5,y+s*.9,s*.24,s*.07,0,0,Math.PI*2);g.fill();
 if(L.owl){g.fillStyle="#92400E";g.beginPath();g.ellipse(x+s*.5,y+s*.58,s*.28,s*.32,0,0,Math.PI*2);g.fill();g.fillStyle="#FDE68A";g.beginPath();g.ellipse(x+s*.5,y+s*.66,s*.16,s*.2,0,0,Math.PI*2);g.fill();mwCirc(g,x+s*.39,y+s*.44,s*.1,"#FFF");mwCirc(g,x+s*.61,y+s*.44,s*.1,"#FFF");mwCirc(g,x+s*.4,y+s*.45,s*.05,"#111827");mwCirc(g,x+s*.6,y+s*.45,s*.05,"#111827");g.fillStyle="#F59E0B";g.beginPath();g.moveTo(x+s*.46,y+s*.52);g.lineTo(x+s*.54,y+s*.52);g.lineTo(x+s*.5,y+s*.6);g.fill();g.fillStyle="#7C2D12";g.beginPath();g.moveTo(x+s*.26,y+s*.32);g.lineTo(x+s*.34,y+s*.2);g.lineTo(x+s*.4,y+s*.32);g.moveTo(x+s*.6,y+s*.32);g.lineTo(x+s*.66,y+s*.2);g.lineTo(x+s*.74,y+s*.32);g.fill();return;}
 const leg=s*.035*(f?1:-1);g.fillStyle="#1E293B";mwRR(g,x+s*.38,y+s*.7+(d%2?leg:0),s*.1,s*.18,s*.04);g.fill();mwRR(g,x+s*.52,y+s*.7-(d%2?leg:0)+(d%2?0:Math.abs(leg)),s*.1,s*.18,s*.04);g.fill();
 if(L.pack&&d!==2){g.fillStyle=L.pack;mwRR(g,x+(d===1?s*.24:d===3?s*.6:s*.33),y+s*.5,d===0?s*.34:s*.16,s*.24,s*.06);g.fill();}
 g.fillStyle=L.shirt;if(L.dress){g.beginPath();g.moveTo(x+s*.36,y+s*.5);g.lineTo(x+s*.64,y+s*.5);g.lineTo(x+s*.72,y+s*.76);g.lineTo(x+s*.28,y+s*.76);g.closePath();g.fill();}else{mwRR(g,x+s*.33,y+s*.5,s*.34,s*.26,s*.1);g.fill();}
 if(L.coat){g.fillStyle="#FFFFFF";g.fillRect(x+s*.33,y+s*.5,s*.07,s*.26);g.fillRect(x+s*.6,y+s*.5,s*.07,s*.26);}
 if(L.apron){g.fillStyle="#FDE68A";mwRR(g,x+s*.41,y+s*.56,s*.18,s*.2,s*.04);g.fill();}
 const hx=x+s*.5,hy=y+s*.36,hr=s*.2;mwCirc(g,hx,hy,hr,L.skin);
 g.fillStyle=L.hair;g.beginPath();if(d===0)g.arc(hx,hy,hr*1.02,0,Math.PI*2);else g.arc(hx,hy-hr*.12,hr*1.02,Math.PI*1.02,Math.PI*1.98);g.fill();
 if(L.cap){g.fillStyle=L.cap;g.beginPath();g.arc(hx,hy-hr*.18,hr*1.05,Math.PI,0);g.fill();g.fillRect(d===3?hx-hr*1.5:d===1?hx:hx-hr*.9,hy-hr*.28,d%2?hr*1.5:hr*1.8,hr*.25);}
 if(d!==0){const ex=d===1?[.1,.55]:d===3?[-.55,-.1]:[-.45,.45];ex.forEach(function(e){mwCirc(g,hx+e*hr,hy+hr*.12,hr*.12,"#1F2937");});if(d===2){g.fillStyle="rgba(244,114,182,.45)";mwCirc(g,hx-hr*.62,hy+hr*.42,hr*.14,g.fillStyle);mwCirc(g,hx+hr*.62,hy+hr*.42,hr*.14,g.fillStyle);}}}
function mwHeroLook(){const w=mwW();return{shirt:"#2563EB",hair:"#3B2414",skin:"#D9A066",cap:w.bag.gorra||"#EF4444",pack:w.bag.mochila?"#F59E0B":null};}

/* --- un cuadro de la pantalla --- */
function mwSize(){const cv=MW.cv;if(!cv)return;const box=cv.parentNode,cw=box.clientWidth,ch=box.clientHeight;MW.dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cw*MW.dpr);cv.height=Math.round(ch*MW.dpr);cv.style.width=cw+"px";cv.style.height=ch+"px";
 const ts=Math.round(Math.max(40,Math.min(96,Math.min(cw,ch)/8.5))*MW.dpr);if(ts!==MW.ts){MW.ts=ts;MW.cache={};}}
function mwPos(){const s=MW.ts;if(MW.mv){const k=Math.min(1,(performance.now()-MW.mv.t0)/MW.mv.dur);return[(MW.mv.sx+(MW.x-MW.mv.sx)*k)*s,(MW.mv.sy+(MW.y-MW.mv.sy)*k)*s];}return[MW.x*s,MW.y*s];}
function mwFrame(){const cv=MW.cv,g=MW.g;if(!cv||!g)return;const s=MW.ts,M=MW.M,Wd=M.rows[0].length,Ht=M.rows.length,VW=cv.width,VH=cv.height,p=mwPos();
 let cx=p[0]+s/2-VW/2,cy=p[1]+s/2-VH/2;const mw=Wd*s,mh=Ht*s;cx=mw<=VW?(mw-VW)/2:Math.max(0,Math.min(mw-VW,cx));cy=mh<=VH?(mh-VH)/2:Math.max(0,Math.min(mh-VH,cy));cx=Math.round(cx);cy=Math.round(cy);
 g.fillStyle=M.inside?"#1E1B2E":M.night?"#0B1026":"#2F8F3A";g.fillRect(0,0,VW,VH);
 const c0=Math.max(0,Math.floor(cx/s)),c1=Math.min(Wd-1,Math.ceil((cx+VW)/s)),r0=Math.max(0,Math.floor(cy/s)),r1=Math.min(Ht-1,Math.ceil((cy+VH)/s));
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)g.drawImage(mwTileImg(M.rows[r][c],mwHash(c,r)),c*s-cx,r*s-cy);
 g.save();g.translate(-cx,-cy);(M.bld||[]).forEach(function(b){mwBld(g,b,s);});
 /* piezas que brillan */
 MW_PIECES.forEach(function(pc){if(pc.m!==MW.m||!mwPieceAt(MW.m,pc.x,pc.y))return;const t=performance.now()/300,px=pc.x*s+s/2,py=pc.y*s+s/2-s*.08*Math.abs(Math.sin(t));g.fillStyle="rgba(253,224,71,.35)";g.beginPath();g.arc(px,py,s*.3,0,Math.PI*2);g.fill();g.fillStyle="#FDE047";g.save();g.translate(px,py);g.rotate(t/3);mwRR(g,-s*.14,-s*.14,s*.28,s*.28,s*.05);g.fill();g.fillStyle="#B45309";g.fillRect(-s*.05,-s*.1,s*.1,s*.2);g.restore();});
 /* personajes ordenados por fila */
 const L=mwNpcs().map(function(n){return{y:n.y*s,f:function(){mwPerson(g,n.x*s,n.y*s,s,n.d,0,n.owl?{owl:1}:n.look);}};});
 const w=mwW(),ci=w.comp&&expIt(w.comp);if(ci&&MW.fl&&!M.inside){const fp=MW.fl;L.push({y:fp[1],f:function(){g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(fp[0]+s*.5,fp[1]+s*.86,s*.18,s*.05,0,0,Math.PI*2);g.fill();g.font=Math.round(s*.5)+"px system-ui,'Apple Color Emoji','Noto Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(mwEmo(ci),fp[0]+s*.5,fp[1]+s*.55+Math.sin(performance.now()/200)*s*.03);}});}
 const step=MW.mv?Math.floor((performance.now()-MW.mv.t0)/(MW.mv.dur/2))%2:0;L.push({y:p[1]+1,f:function(){mwPerson(g,p[0],p[1],s,MW.d,MW.steps%2?step:!step&&MW.mv?1:0,mwHeroLook());
  const tc=mwAt(M,MW.x,MW.y);if(!MW.mv&&MW_ENC[tc]&&tc!=="w"){const c=tc===","?["#3E9B3C","#55B547"]:tc==="*"?["#1E3A8A","#2B4C9B"]:["#7C3AED","#A78BFA"];g.save();g.translate(p[0],p[1]);mwBlades(g,s,c[0],c[1],1);g.restore();}
  if(!MW.mv&&tc==="w"){g.strokeStyle="rgba(255,255,255,.8)";g.lineWidth=s*.03;g.beginPath();g.ellipse(p[0]+s*.5,p[1]+s*.82,s*.26,s*.07,0,0,Math.PI*2);g.stroke();}}});
 L.sort(function(a,b){return a.y-b.y;}).forEach(function(o){o.f();});
 g.restore();
 if(M.night){g.fillStyle="rgba(255,255,255,.8)";for(let i=0;i<14;i++){const h=mwHash(i,99),x=(h%VW),y=((h>>8)%VH);if(Math.sin(performance.now()/500+i)>.6)g.fillRect(x,y,2*MW.dpr,2*MW.dpr);}}
 if(MW.fade>0){g.fillStyle="rgba(15,23,42,"+MW.fade+")";g.fillRect(0,0,VW,VH);MW.fade=Math.max(0,MW.fade-.06);}}
function mwEmo(it){if(typeof it.art==="string")return it.art;return {p:"🪐",m:"🌕",t:"🌍",j:"🪐",s:"⭐",c:"✨",k:"☄️",n:"🌌",g:"🌌",h:"🕳️"}[it.art.k]||"⭐";}
function mwLoop(){if(!MW.on)return;if(!MW.cv||!document.body.contains(MW.cv)){MW.on=0;return;}
 if(MW.mv&&performance.now()-MW.mv.t0>=MW.mv.dur){MW.mv=null;mwArrive();}
 if(!MW.mv&&MW.hold>=0&&!MW.dlg&&!MW.busy)mwTry(MW.hold);
 mwFlUpdate();mwFrame();MW.raf=requestAnimationFrame(mwLoop);}
function mwFlUpdate(){if(!MW.flT){MW.fl=null;return;}const s=MW.ts;if(MW.mv&&MW.flF){const k=Math.min(1,(performance.now()-MW.mv.t0)/MW.mv.dur);MW.fl=[(MW.flF[0]+(MW.flT[0]-MW.flF[0])*k)*s,(MW.flF[1]+(MW.flT[1]-MW.flF[1])*k)*s];}else MW.fl=[MW.flT[0]*s,MW.flT[1]*s];}

/* --- moverse --- */
function mwTry(d){if(MW.mv||MW.dlg||MW.busy)return;MW.d=d;const nx=MW.x+MW_DX[d],ny=MW.y+MW_DY[d];if(mwSolid(nx,ny))return;
 MW.flF=MW.flT?MW.flT.slice():[MW.x,MW.y];MW.flT=[MW.x,MW.y];MW.mv={sx:MW.x,sy:MW.y,t0:performance.now(),dur:200};MW.x=nx;MW.y=ny;}
function mwArrive(){const w=mwW(),c=mwAt(MW.M,MW.x,MW.y),k=MW.x+","+MW.y;MW.steps++;w.m=MW.m;w.x=MW.x;w.y=MW.y;w.d=MW.d;if(MW.steps%10===0)save();
 if(c==="D"&&MW.M.doors&&MW.M.doors[k]){const t=MW.M.doors[k];w.ret={m:MW.m,x:MW.x,y:MW.y+1};if(t[0]==="centro")w.rs={m:MW.m,x:MW.x,y:MW.y+1};return mwGo(t[0],t[1],t[2],t[3]);}
 if(c==="m"&&MW.M.inside){const r=w.ret||{m:"pueblo",x:5,y:6};return mwGo(r.m,r.x,r.y,2);}
 if(MW.M.edge&&MW.M.edge[k]){const t=MW.M.edge[k];return mwGo(t[0],t[1],t[2],t[3]);}
 const pc=mwPieceAt(MW.m,MW.x,MW.y);if(pc){MW.hold=-1;return mwPiece(pc);}
 const z=MW_ENC[c];if(z&&w.comp&&MW.steps-MW.lastB>=3&&Math.random()<.17){MW.hold=-1;MW.lastB=MW.steps;return mwWild(z);}}
function mwGo(m,x,y,d){const M=MW_MAPS[m];if(!M)return;MW.m=m;MW.M=M;MW.x=x;MW.y=y;MW.d=d==null?MW.d:d;MW.flT=null;MW.flF=null;MW.mv=null;MW.fade=.9;MW.cache={};
 const w=mwW();w.m=m;w.x=x;w.y=y;w.d=MW.d;save();mwHud();
 if(m==="centro")mwHeal(0);}
function mwHud(){const e=document.getElementById("mwplace");if(e)e.textContent=MW.M.nm;const c=document.getElementById("mwcoins");if(c)c.textContent=prof().coins;const h=document.getElementById("mwhp");if(h){const w=mwW();h.textContent="❤️".repeat(Math.max(0,w.hp))+"🤍".repeat(Math.max(0,mwMaxHp()-w.hp));}}
function mwMaxHp(){return 3+Math.floor((mwW().lv||1)/5);}
function mwHeal(say){const w=mwW();w.hp=mwMaxHp();save();mwHud();if(say)mwSay([say]);}

/* --- hablar, leer, recoger --- */
function mwA(){if(MW.dlg){return mwNext();}if(MW.mv||MW.busy)return;const fx=MW.x+MW_DX[MW.d],fy=MW.y+MW_DY[MW.d];let n=mwNpcAt(fx,fy),c=mwAt(MW.M,fx,fy);
 if(!n&&(c==="C"||c==="Z"))n=mwNpcAt(fx+MW_DX[MW.d],fy+MW_DY[MW.d]);
 if(n){n.d=(MW.d+2)%4;return mwTalk(n);}
 const sg=MW.M.signs&&MW.M.signs[fx+","+fy];if(sg)return mwSay(sg.slice());
 if(c==="P")return mwSay(["Es la computadora del álbum. Aquí ves todo lo que has atrapado."],function(){expAlbum();});
 if(c==="b")return mwSay(["Te recuestas un ratico…","¡Tu compañero recuperó todos sus corazones!"],function(){mwHeal(0);});
 if(c==="Y")return mwSay(["Miras por el telescopio: ¡se ven los anillos de Saturno!","Dato: la luz del Sol tarda unos 8 minutos en llegar a la Tierra."]);
 if(c==="K")return mwSay([pick(["Un libro: «Los planetas giran alrededor del Sol».","Un libro de inglés: Monday, Tuesday, Wednesday…","Un atlas con banderas de muchos países.","Un libro de cuentos con muchos sustantivos y verbos."])]);
 if(c==="X")return mwSay(["Una mesa ordenada. ¡Así da gusto estudiar!"]);}
function mwSay(lines,cb,who){MW.dlg={L:lines,i:0,cb:cb||null,who:who||""};MW.hold=-1;mwDlgShow();}
function mwDlgShow(){const D=MW.dlg,e=document.getElementById("mwdlg");if(!e)return;if(!D){e.className="mwdlg";e.innerHTML="";return;}const t=D.L[D.i];
 e.className="mwdlg on";e.innerHTML=(D.who?'<b class="mwwho">'+esc(D.who)+'</b>':'')+'<p>'+esc(t)+'</p><span class="mwmore">'+(D.i<D.L.length-1?"▼":"✔")+'</span>';
 try{speakES(t);}catch(x){}}
function mwNext(){const D=MW.dlg;if(!D)return;if(D.i<D.L.length-1){D.i++;return mwDlgShow();}MW.dlg=null;mwDlgShow();if(D.cb)D.cb();}
/* preguntar algo con botones dentro del cuadro de diálogo */
function mwAsk(txt,opts,who){MW.dlg=null;MW.busy=1;const e=document.getElementById("mwdlg");if(!e)return;MW._opts=opts;
 e.className="mwdlg on ask";e.innerHTML=(who?'<b class="mwwho">'+esc(who)+'</b>':'')+'<p>'+esc(txt)+'</p><div class="mwopts">'+opts.map(function(o,i){return '<button onclick="mwPick('+i+')">'+o.t+'</button>';}).join("")+'</div>';try{speakES(txt);}catch(x){}}
function mwPick(i){const o=MW._opts&&MW._opts[i];MW.busy=0;MW._opts=null;const e=document.getElementById("mwdlg");if(e){e.className="mwdlg";e.innerHTML="";}if(o&&o.f)o.f();}

/* ---------- personajes: qué dicen y qué piden ---------- */
const MW_STARTERS=["guacamaya","tortuga","perezoso"];
function mwTalk(n){const w=mwW(),st=expSt(),who=n.nm;
 if(n.id==="mama"){if(!w.comp)return mwSay(["¡Buenos días, explorador!","La Profesora Luna te espera en el Observatorio: la casa del techo azul con forma de cúpula.","Sal por el tapete rojo de la puerta."],null,who);
  return mwAsk(pick(["¡Qué bien vas! ¿Quieres descansar un ratico?","Recuerda: equivocarse también enseña. ¿Descansas?"]),[{t:"😴 Descansar",f:function(){mwHeal(0);mwSay(["Tu compañero recuperó sus corazones. ¡A seguir aprendiendo!"],null,who);}},{t:"Seguir",f:function(){}}],who);}
 if(n.id==="guia")return mwSay(["En la hierba alta hay animales salvajes. Sin un compañero no es seguro pasar.","Ve al Observatorio de la Profesora Luna, la casa del techo azul."],null,who);
 if(n.id==="sami")return mwSay([pick(["Si te quedas sin cápsulas, Doña Marta las vende en La Canasta. ¡Pero hay que saber pagar!","Cuando fallas un reto, te muestran la respuesta. Léela bien: así se aprende.","Dicen que en el Mirador del Cielo aparecen planetas y galaxias legendarias.","El Pescador Beto, en Villa Marea, perdió las piezas de su mapa. ¡Brillan en el suelo!","Monday, Tuesday, Wednesday… ¡en la Torre preguntan los días en inglés!"])],null,who);
 if(n.id==="luna"){if(!w.comp)return mwSay(["¡Hola! Soy la Profesora Luna. Estudio los animales, los planetas y las estrellas.","En esta isla viven criaturas que solo se dejan atrapar por quien sabe resolver retos.","Primero necesitas un compañero. Escoge uno de estos tres."],function(){mwAsk("¿Cuál quieres de compañero?",MW_STARTERS.map(function(id){const it=expIt(id);return{t:mwEmo(it)+" "+esc(it.nm),f:function(){mwStarter(id);}};}),who);},who);
  return mwSay([pick(["Para atrapar: primero ⚡ Reta, y con cada acierto la criatura se cansa. Cuando su energía esté baja, lanza una 🔮 cápsula.","Tu compañero sube de nivel con cada reto que aciertas.","En la computadora del rincón puedes ver tu álbum."]),"Llevas "+expCount().n+" de "+EXP_IT.length+" en tu álbum."+(expCount().n>=EXP_IT.length?" ¡Lo completaste! Ahora gana las insignias y ayuda a todos en la isla.":"")],null,who);}
 if(n.id==="sol")return mwSay(["¡Bienvenido al Centro de descanso!","Ya está: tu compañero recuperó todos sus corazones.","Si se cansa en un reto, lo traerán aquí."],function(){mwHeal(0);},who);
 if(n.id==="marta")return mwShop();
 if(n.id==="buho"){if(!w.comp)return mwSay(["¡Uuh! Vuelve cuando tengas un compañero."],null,who);
  return mwSay(["¡Uuh, uuh! Soy el Búho Guardián.","Solo dejo pasar a quien sabe las tablas de multiplicar.","Gáname 3 retos de multiplicar antes de equivocarte 3 veces."],function(){mwTrainer("buho");},who);}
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
function mwStarter(id){const w=mwW(),st=expSt(),it=expIt(id);w.comp=id;w.lv=1;w.xp=0;w.hp=3;w.bag.mochila=1;w.bag.cap=(w.bag.cap||0)+5;if(!st.c[id]){st.c[id]=1;st.n=(st.n||0)+1;}save();mwHud();sWIN();
 mwSay(["¡"+it.nm+" será tu compañero!","Te regalo esta mochila 🎒 con 5 cápsulas estelares 🔮.","Ahora ve al norte, al Sendero Selva. En la hierba alta encontrarás criaturas.","Y recuerda: con 🎒 ves tu mochila y tus misiones."],null,"Profesora Luna");}
function mwHint(){const w=mwW(),got=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;
 return[[!!w.comp,"Recibir un compañero de la Profesora Luna (Observatorio, techo azul)"],[!!w.ms.buho,"Ganarle al Búho Guardián en el Sendero Selva (tablas de multiplicar)"],[(w.ms.beto||0)>=3,"Ayudar al Pescador Beto: piezas encontradas "+got+" de 4 y armar su mapa"],[!!w.bag.compra,"Comprar algo en la tienda La Canasta de Doña Marta"],[!!w.ins.ola,"Ganar la Insignia Ola en la Torre de retos (Villa Marea)"],[!!w.ins.estrella,"Ganar la Insignia Estrella con la Astrónoma Nova (Mirador del Cielo)"]];}

/* ---------- reto suelto (piezas, tienda) y combates: todos usan el mismo panel ---------- */
function mwQHTML(q){const fig=q.fig&&typeof eqFigHTML==="function"?eqFigHTML(q.fig):"",ctx=q.ctx&&typeof eqCtx==="function"?'<div class="agread">'+eqCtx(q.ctx)+'</div>':"";
 return '<div class="mwq"><div class="mwqhead"><span class="xpunit">'+(q.ic||"⭐")+' '+esc(q.nm||"")+'</span><button class="speaker small" onclick="mwSayQ()">🔊</button>'+(q.op&&typeof openBoard==="function"?'<button class="speaker small" onclick="openBoard()">✏️</button>':'')+'</div>'+ctx+fig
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
const MW_SHOP=[{id:"cap",nm:"Cápsula estelar",ic:"🔮",p:4,many:1,plural:"cápsulas"},{id:"jugo",nm:"Jugo de mango",ic:"🧃",p:3,many:1,plural:"jugos",tip:"recupera 1 corazón"},{id:"gorra",nm:"Gorra azul",ic:"🧢",p:15,val:"#2563EB"},{id:"gorra",nm:"Gorra verde",ic:"🧢",p:15,val:"#16A34A"},{id:"gorra",nm:"Gorra morada",ic:"🧢",p:15,val:"#9333EA"}];
function mwShop(){const c=prof().coins;mwAsk("¡Bienvenido a La Canasta! Tienes "+c+" monedas. ¿Qué vas a llevar?",MW_SHOP.map(function(it){return{t:it.ic+" "+esc(it.nm)+" · "+it.p+" 🪙",f:function(){mwBuy(it);}};}).concat([{t:"Nada, gracias",f:function(){}}]),"Doña Marta");}
function mwBuy(it){if(it.many)return mwAsk("¿Cuántas "+it.plural+" quieres?",[1,2,3,4].map(function(n){return{t:String(n),f:function(){mwPay(it,n);}};}),"Doña Marta");mwPay(it,1);}
function mwPay(it,n){const tot=it.p*n,c=prof().coins;if(c<tot)return mwSay(["Eso cuesta "+tot+" monedas y tienes "+c+". Te faltan "+(tot-c)+".","Gana más monedas resolviendo retos y vuelve."],null,"Doña Marta");
 const bill=[5,10,20,50,100].find(function(b){return b>tot;})||100;
 const q2=expMC("Pagas con un billete de "+bill+". ¿Cuánto te devuelve Doña Marta? ("+bill+" − "+tot+")",String(bill-tot),[bill+tot,bill-tot+1,Math.abs(bill-tot-1),tot],"prob","La tienda: el vuelto",{ic:"🛒",sub:"Matemática",e:bill+" − "+tot+" = "+(bill-tot)+"."});
 const done=function(){prof().coins-=tot;const w=mwW();if(it.id==="gorra")w.bag.gorra=it.val;else w.bag[it.id]=(w.bag[it.id]||0)+n;w.bag.compra=1;save();mwHud();sWIN();mwSay(["¡Gracias! Aquí tienes: "+(n>1?n+" "+it.plural:it.nm)+" "+it.ic+".","Pagaste "+tot+" y te devolví "+(bill-tot)+". ¡Sabes usar la tienda!"],null,"Doña Marta");};
 const ask2=function(){mwQuiz("🛒 El vuelto",q2,function(ok){if(ok)done();else mwSay(["Casi. Cuenta otra vez desde "+tot+" hasta "+bill+" y vuelve a intentarlo."],null,"Doña Marta");});};
 if(n>1){const q1=expMC("Cada "+it.nm.toLowerCase()+" cuesta "+it.p+" monedas. Llevas "+n+". ¿Cuánto pagas en total? ("+n+" × "+it.p+")",String(tot),[it.p+n,tot+it.p,tot-1],"prob","La tienda: multiplicar",{ic:"🛒",sub:"Matemática",e:n+" × "+it.p+" = "+tot+"."});
  return mwQuiz("🛒 ¿Cuánto pagas?",q1,function(ok){if(ok)ask2();else mwSay(["Cuenta de "+it.p+" en "+it.p+", "+n+" veces, y vuelve a pedirlo."],null,"Doña Marta");});}
 ask2();}

/* ---------- combates ---------- */
const MW_TR={
 buho:{nm:"Búho Guardián",art:"🦉",team:[{id:"__buho",cat:"tablas",need:3}],win:function(w){w.ms.buho=1;},prize:10,end:["¡Uuh! Sí que sabes multiplicar. Puedes pasar.","El camino sigue al norte, hasta Villa Marea."]},
 coral:{nm:"Capitana Coral",team:[{id:"pulpo",cat:"leng",need:2},{id:"delfin",cat:"ingles",need:2},{id:"ballena",cat:"gram",need:3}],win:function(w){w.ins.ola=1;},prize:20,end:["¡Ganaste la Insignia Ola! 🌊","Ya puedes ir al Mirador del Cielo, al este de Villa Marea."]},
 nova:{nm:"Astrónoma Nova",team:[{id:"marte",cat:"mate",need:2},{id:"sirio",cat:"bandera",need:2},{id:"lactea",cat:"prob",need:3}],win:function(w){w.ins.estrella=1;},prize:25,end:["¡Ganaste la Insignia Estrella! ⭐","Ahora eres Explorador Estelar de Isla Brillante."]}};
function mwTablas(){const b=pick([2,3,4,5,10]),a=expR(2,10);return expMC("¿Cuánto es "+a+" × "+b+"?",String(a*b),[a*b+b,a+b,a*b-b,a*b+1],"mate","Tablas de multiplicar",{e:"Cuenta de "+b+" en "+b+", "+a+" veces: "+a*b+"."});}
function mwPickWild(z){const st=expSt(),L=expItZ(z),n=expCount(z).n,W={c:60,r:28,e:9,l:3},ok=function(i){return i.r==="c"||i.r==="r"||(i.r==="e"&&n>=3)||(i.r==="l"&&n>=6);},A=L.filter(ok);
 const w=A.map(function(i){return W[i.r]*(st.c[i.id]?1:1.6);}),t=w.reduce(function(a,b){return a+b;},0);let r=Math.random()*t;for(let i=0;i<A.length;i++){r-=w[i];if(r<=0)return A[i];}return A[0];}
function mwWild(z){const it=mwPickWild(z),R=EXP_RAR[it.r];MW.bt={kind:"wild",z:z,it:it,need:R[2],en:R[2],cats:expZ(z).cats,qi:expR(0,2)};sNO&&beep([330,440],.08);mwBtDraw();mwBtMenu("¡Apareció "+expNombre(it)+"!"+(expHas(it.id)?" (ya está en tu álbum: si lo atrapas otra vez, brillará más)":" ¡Es nuevo!"));}
function mwTrainer(id){const T=MW_TR[id];MW.bt={kind:"tr",tr:id,T:T,i:-1,cats:[]};mwTrNext(true);}
function mwTrNext(first){const B=MW.bt,T=B.T;B.i++;if(B.i>=T.team.length)return mwTrWin();const m=T.team[B.i];B.it=m.id==="__buho"?{id:"__buho",nm:"Búho Guardián",art:"🦉",r:"r"}:expIt(m.id);B.need=m.need;B.en=m.need;B.cats=[m.cat];B.qi=0;mwBtDraw();
 mwBtMenu(first?T.nm+" te reta. "+(T.team.length>1?"Tiene "+T.team.length+" criaturas. ":"")+"¡Acierta para ganar!":T.nm+" saca "+(B.it.ar?B.it.ar+" ":"")+B.it.nm+".");}
function mwTrWin(){const B=MW.bt,T=B.T,w=mwW();T.win(w);prof().coins+=T.prize;save();sWIN();confetti(26);mwLayerOff();mwSay(T.end.concat(["Premio: +"+T.prize+" 🪙"]),null,T.nm);}
function mwBtDraw(){const B=MW.bt,w=mwW(),ci=expIt(w.comp),z=B.kind==="wild"?expZ(B.z):null,R=EXP_RAR[B.it.r]||EXP_RAR.r;
 const bg=z?z.bg:B.tr==="coral"?"linear-gradient(160deg,#38BDF8,#0F766E)":B.tr==="nova"?"linear-gradient(160deg,#6366F1,#0F172A)":"linear-gradient(160deg,#86EFAC,#166534)";
 mwLayer("fight",'<div class="mwarena" style="background:'+bg+'"><div class="mwfoe"><div class="mwtag"><b>'+esc(B.it.nm)+'</b>'+(B.kind==="wild"?'<span class="xprar" style="background:'+R[1]+'">'+R[0]+'</span>':'<span class="xprar" style="background:#334155">'+esc(B.T.nm)+'</span>')+'<div class="mwen" id="mwen"></div></div><div class="mwfart" id="mwfart">'+(B.it.id==="__buho"?'<span class="xpemo" style="font-size:96px">🦉</span>':expArt(B.it,150))+'</div></div>'
 +'<div class="mwme"><div class="mwmart">'+(ci?expArt(ci,110):"")+'</div><div class="mwtag"><b>'+(ci?esc(ci.nm):"")+'</b> <small>Nv '+(w.lv||1)+'</small><div id="mwhearts"></div></div></div></div><div class="mwpanel" id="mwpanel"></div>');mwBtBars();}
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
 if(!ok){w.hp--;save();mwBtBars();const fa=document.querySelector(".mwmart");if(fa){fa.classList.remove("hit");void fa.offsetWidth;fa.classList.add("hit");}
  if(w.hp<=0){return setTimeout(function(){mwFaint();},300);}
  return mwBtMenu(act===1?"La cápsula falló. ¡Sigue intentando!":"Ese no era. Tu compañero perdió un corazón.");}
 prof().coins+=1;const up=mwXP();save();
 if(act===0){B.en=Math.max(0,B.en-1);mwBtBars();const fa=document.getElementById("mwfart");if(fa){fa.classList.remove("hit");void fa.offsetWidth;fa.classList.add("hit");}
  const lvl=up?" ¡"+(ci?ci.nm:"Tu compañero")+" subió al nivel "+w.lv+"!":"";
  if(B.kind==="tr"&&B.en<=0)return setTimeout(function(){mwBtMenu("¡"+B.it.nm+" se cansó!"+lvl);setTimeout(function(){if(MW.bt===B)mwTrNext(false);},1300);},200);
  return mwBtMenu(B.en<=0?"¡Está muy cansado! Es el momento de lanzar una cápsula 🔮."+lvl:"¡Acertaste! Le quedan "+B.en+" de energía."+lvl);}
 /* atrapar: con energía baja casi siempre funciona */
 const ch=B.en<=0?1:Math.max(.15,1-(B.en/B.need)*.85),win=Math.random()<ch;mwThrow(win);}
function mwThrow(win){const B=MW.bt,P=document.getElementById("mwpanel"),fa=document.getElementById("mwfart");if(P)P.innerHTML='<p class="mwbmsg">¡Lanzas la cápsula! 🔮</p>';
 if(fa)fa.innerHTML='<div class="mwball'+(win?" win":"")+'"></div>';
 setTimeout(function(){if(MW.bt!==B)return;if(win)return mwCaught();if(fa)fa.innerHTML=expArt(B.it,130);mwBtMenu("¡Se salió de la cápsula! Bájale más la energía con retos.");},1700);}
function mwCaught(){const B=MW.bt,it=B.it,st=expSt(),p=prof(),nuevo=!expHas(it.id),R=EXP_RAR[it.r],c=nuevo?R[3]:Math.ceil(R[3]/2);st.c[it.id]=(st.c[it.id]||0)+1;st.n=(st.n||0)+1;p.coins+=c;p.xp+=c;save();sWIN();confetti(nuevo?30:14);
 const P=document.getElementById("mwpanel"),fa=document.getElementById("mwfart");if(fa)fa.innerHTML='<div class="xpcap">'+expArt(it,130)+'</div>';
 if(P)P.innerHTML='<p class="mwbmsg"><b>'+(nuevo?"¡Atrapaste "+esc(expNombre(it))+"!":"¡"+esc(it.nm)+" brilla más! ✨ ×"+st.c[it.id])+'</b></p><p class="xpdato">'+esc(it.dt)+'</p><p class="mwsmall">+'+c+' 🪙</p><button class="kbtn green" onclick="mwLayerOff()">Seguir explorando ▶</button>';
 try{speakES((nuevo?"¡Lo atrapaste! ":"")+it.dt);}catch(e){}}
function mwFaint(){const w=mwW();mwLayerOff();const r=w.rs||{m:"pueblo",x:5,y:15};mwSay(["Tu compañero está muy cansado…","Lo llevamos al Centro de descanso para que recupere sus corazones."],function(){mwGo(r.m,r.x,r.y,2);mwHeal(0);});}

/* ---------- mochila y misiones ---------- */
function mwBag(){if(MW.busy||MW.dlg)return;const w=mwW(),ci=expIt(w.comp),C=expCount(),got=MW_PIECES.filter(function(p){return w.pz[p.id];}).length;
 mwLayer("quiz",'<div class="mwqbox mwpack"><h3>🎒 Mi mochila</h3>'
 +(ci?'<div class="mwcomp">'+expArt(ci,64)+'<div><b>'+esc(ci.nm)+'</b> · Nv '+(w.lv||1)+'<br>'+"❤️".repeat(Math.max(0,w.hp))+"🤍".repeat(Math.max(0,mwMaxHp()-w.hp))+'</div></div>':'<p>Todavía no tienes compañero.</p>')
 +'<div class="mwitems"><span>🔮 Cápsulas <b>'+(w.bag.cap||0)+'</b></span><span>🧃 Jugos <b>'+(w.bag.jugo||0)+'</b></span><span>🧩 Piezas <b>'+got+'/4</b></span><span>🪙 Monedas <b>'+prof().coins+'</b></span><span>🏅 Insignias <b>'+(w.ins.ola?"🌊":"")+(w.ins.estrella?"⭐":"")+(!w.ins.ola&&!w.ins.estrella?"—":"")+'</b></span><span>📖 Álbum <b>'+C.n+'/'+C.t+'</b></span></div>'
 +((w.bag.jugo||0)>0&&w.hp<mwMaxHp()?'<button class="kbtn yellow" onclick="mwBagJugo()">🧃 Tomar un jugo</button>':'')
 +'<h4>Misiones</h4><ul class="mwms">'+mwHint().map(function(m){return '<li class="'+(m[0]?"done":"")+'">'+(m[0]?"✅":"⬜")+' '+esc(m[1])+'</li>';}).join("")+'</ul>'
 +'<button class="kbtn green" onclick="mwLayerOff()">Seguir jugando ▶</button><button class="kbtn white" onclick="expAlbum()">📖 Mi álbum</button><button class="kbtn white" onclick="mwExit()">🏠 Salir al inicio</button></div>');}
function mwBagJugo(){const w=mwW();if(!(w.bag.jugo>0))return;w.bag.jugo--;w.hp=Math.min(mwMaxHp(),w.hp+1);save();mwBag();}
function mwExit(){save();MW.on=0;screenKidMap();}

/* ---------- pantalla ---------- */
function mwDpad(){return '<div class="mwpad" aria-label="Caminar">'+[["up",0,"▲"],["left",3,"◀"],["right",1,"▶"],["down",2,"▼"]].map(function(b){return '<button class="mwd '+b[0]+'" data-d="'+b[1]+'" aria-label="'+["Arriba","Derecha","Abajo","Izquierda"][b[1]]+'">'+b[2]+'</button>';}).join("")+'</div>';}
function screenExpedicion(){setTheme("kid");if(typeof stopGames==="function")stopGames();EXP.tok++;const st=expSt(),w=st.w;
 if(!MW_MAPS[w.m]){w.m="pueblo";w.x=5;w.y=6;}
 render(topbar("mwExit()")+'<div class="mwbox" id="mwbox"><div class="mwview"><canvas id="mwcv"></canvas><div class="mwhud"><span id="mwplace"></span><span>🪙 <b id="mwcoins"></b></span><span id="mwhp"></span></div>'
 +'<div id="mwdlg" class="mwdlg" onclick="mwA()"></div><div class="mwctl">'+mwDpad()+'<div class="mwbtns"><button class="mwbag" onclick="mwBag()" aria-label="Mochila">🎒</button><button class="mwa" onclick="mwA()" aria-label="Hablar o tomar">✋</button></div></div></div><div id="mwbt" class="mwbt"></div></div>');
 MW.cv=document.getElementById("mwcv");MW.g=MW.cv.getContext("2d");MW.m=w.m;MW.M=MW_MAPS[w.m];MW.x=w.x;MW.y=w.y;MW.d=w.d||2;MW.mv=null;MW.dlg=null;MW.busy=0;MW.bt=null;MW.hold=-1;MW.flT=null;MW.fl=null;MW.cache={};
 if(mwSolid(MW.x,MW.y)&&!mwNpcAt(MW.x,MW.y)){/* por si un cambio del mapa dejó al jugador en una casilla bloqueada */MW.m="pueblo";MW.M=MW_MAPS.pueblo;MW.x=5;MW.y=6;}
 mwSize();mwHud();mwPadInit();
 if(!MW.on){MW.on=1;MW.raf=requestAnimationFrame(mwLoop);}
 if(!w.comp&&!EXP.dijo){EXP.dijo=1;mwSay(["¡Bienvenido a Isla Brillante!","Camina con la cruz de abajo (o con las flechas). Con ✋ hablas con las personas, lees letreros y recoges cosas.","Aquí nadie gana sin aprender: cada reto que resuelves te ayuda a atrapar criaturas y a avanzar.","Habla con Mamá: está junto a la mesa."]);}
 else if(!EXP.dijo){EXP.dijo=1;mwSay(["¡De vuelta en Isla Brillante! Tu misión: "+(mwHint().find(function(m){return !m[0];})||[0,"completar tu álbum"])[1]+"."]);}}
function mwPadInit(){document.querySelectorAll(".mwd").forEach(function(b){const d=+b.dataset.d,on=function(e){e.preventDefault();MW.hold=d;if(MW.dlg)return;mwTry(d);},off=function(e){if(MW.hold===d)MW.hold=-1;};
 b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointerleave",off);b.addEventListener("pointercancel",off);b.addEventListener("contextmenu",function(e){e.preventDefault();});});
 if(!MW.keys){MW.keys=1;const K={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,w:0,d:1,s:2,a:3,W:0,D:1,S:2,A:3};
  window.addEventListener("keydown",function(e){if(!MW.on||!document.getElementById("mwcv"))return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(K[e.key]!=null&&!MW.busy){e.preventDefault();MW.hold=K[e.key];}else if((e.key==="Enter"||e.key===" ")&&!MW.busy){e.preventDefault();mwA();}});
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
