"use strict";
/* ============ CONTENIDO ENFOCADO EN LOS EXÁMENES DE 1° (refuerzo) ============ */

/* ---- SUSTANTIVOS (¿cuál es un nombre?) ---- */
const SUSTANTIVOS=["perro","casa","mesa","niño","sol","flor","gato","libro","árbol","silla","pelota","mamá","escuela","carro","manzana","río","luna","pájaro"];
const NO_SUSTANTIVOS=["correr","bonito","saltar","rojo","feliz","comer","grande","jugar","rápido","dormir","azul","cantar","alto","reír","verde","bailar"];
function genSustantivo(){
 const noun=pick(SUSTANTIVOS);
 const others=shuffled(NO_SUSTANTIVOS).slice(0,2);
 const ops=shuffled([noun,...others]);
 return{q:"¿Cuál de estas palabras es un sustantivo (el nombre de algo)?",ops,a:ops.indexOf(noun)};
}

/* ---- SÍLABAS TRABADAS (fr, br, cr, tr, pl, bl, cl, gl, gr, pr, fl, dr) ---- */
const SILABAS_TRABADAS={
 FR:[["fresa","🍓"],["fruta","🍇"],["frío","🥶"]],
 BR:[["brazo","💪"],["libro","📖"],["cabra","🐐"]],
 CR:[["cruz","✝️"],["cremallera","🤐"],["cráter","🌋"]],
 TR:[["tren","🚂"],["tres","3️⃣"],["trompo","🎯"]],
 PL:[["plato","🍽️"],["playa","🏖️"],["pluma","🪶"]],
 BL:[["blanco","⚪"],["bloque","🧱"],["blusa","👚"]],
 CL:[["clavo","🔩"],["clase","🏫"],["clima","🌤️"]],
 GL:[["globo","🎈"],["iglesia","⛪"],["regla","📏"]],
 GR:[["grande","🐘"],["tigre","🐯"],["grillo","🦗"]],
 PR:[["primo","👦"],["premio","🏆"],["princesa","👸"]],
 FL:[["flor","🌸"],["flecha","🏹"],["flauta","🎶"]],
 DR:[["dragón","🐲"],["piedra","🪨"],["cuadro","🖼️"]]};
function genSilaba(){
 const keys=Object.keys(SILABAS_TRABADAS);
 const k=pick(keys);
 const w=pick(SILABAS_TRABADAS[k]);
 const others=shuffled(keys.filter(x=>x!==k)).slice(0,2);
 const ops=shuffled([k,...others]);
 return{q:'¿Qué dos letras suenan juntas en la palabra "'+w[0]+'"?',pic:w[1],ops,a:ops.indexOf(k)};
}

/* ---- ORTOGRAFÍA (¿cómo se escribe?) ---- */
const ORTOGRAFIA=[
 ["lápiz","lapis","✏️"],["ventana","bentana","🪟"],["gato","jato","🐱"],["queso","keso","🧀"],
 ["cepillo","sepillo","🪥"],["zapato","sapato","👟"],["árbol","arbol","🌳"],["jirafa","girafa","🦒"],
 ["ballena","vallena","🐳"],["huevo","uevo","🥚"],["llave","yave","🔑"],["cebra","sebra","🦓"],
 ["bicicleta","vicicleta","🚲"],["abeja","aveja","🐝"],["guitarra","gitarra","🎸"],["nariz","naris","👃"]];
function genOrtografia(){
 const w=pick(ORTOGRAFIA);
 const ops=shuffled([w[0],w[1]]);
 return{q:"¿Cómo se escribe bien?",pic:w[2],ops,a:ops.indexOf(w[0])};
}

/* ---- LA NARRACIÓN y sus elementos ---- */
const NARRACION_QS=qB(`
¿Cómo se llama quien cuenta lo que pasa en un cuento?|🗣️|El narrador|El lector|El dibujante|El título
¿Cómo se llaman las personas o los animales que viven la historia?|🧑|Los personajes|Los autores|Los títulos|Los lectores
En un cuento, un perrito se pierde y al final vuelve a casa. ¿Cuál es el problema?|🐶|El perrito se perdió|El perrito es café|El perrito volvió a casa|El cuento es corto
¿En qué orden van las partes de un cuento?|📖|Inicio, problema y final|Final, inicio y problema|Problema, final e inicio|Final, problema e inicio
«Había una vez una niña que vivía en un bosque». ¿Qué parte del cuento es?|🌲|El inicio|El problema|El final|El título
«Y desde ese día, los dos fueron amigos». ¿Qué parte del cuento parece?|🤝|El final|El inicio|El título|El problema
¿Dónde ocurre la historia de un pulpo que busca una perla?|🐙|En el mar|En la selva|En un salón de clase|En la Luna
Para presentar una historia en un teatro, ¿qué hacen los actores?|🎭|Representan a los personajes|Leen en silencio|Dibujan la portada|Escriben una noticia
Un texto con versos y rimas que habla de lo que se siente es…|🎵|un poema|una noticia|una receta|un cuento
¿Para qué sirve el título de un cuento?|🏷️|Para dar una idea de qué trata|Para contar el final|Para decir cuántas hojas tiene|Para nombrar al lector`);
function genNarracion(){const x=pick(NARRACION_QS);return{q:x.q,ops:x.ops.slice(),a:x.a};}

/* ---- LEER NÚMEROS (número ↔ palabra) ---- */
function numEs(n){
 const u=["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
 const d10=["diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve"];
 const d20=["veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"];
 const dec=["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"];
 if(n<10)return u[n];
 if(n<20)return d10[n-10];
 if(n<30)return d20[n-20];
 const d=Math.floor(n/10),r=n%10;
 return dec[d]+(r?" y "+u[r]:"");
}
function genNumPalabra(){
 const n=10+rnd(80);
 const correct=numEs(n);
 const set=new Set([correct]);
 while(set.size<4){let m=Math.max(10,n+(1+rnd(8))*(Math.random()<.5?-1:1));if(m>99)m=99;set.add(numEs(m));}
 const ops=shuffled([...set]);
 return{q:'¿Cómo se lee el número '+n+'?',ops,a:ops.indexOf(correct)};
}

/* ---- DECENAS EXACTAS (20 + 30) ---- */
function genDecenas(){
 const a=(1+rnd(7))*10;const b=(1+rnd(Math.min(8,(90-a)/10|0)||1))*10;
 const s=a+b,o=numOps(s,shuffled([s+10,s-10,Math.abs(a-b)||s+20,s+20]));return{q:a+" + "+b+" = ?",ops:o.ops,a:o.a,hint:null};
}

/* ---- EL TIEMPO (reloj, horas, días, pasado/presente/futuro) ---- */
const TIEMPO_QS=qB(`
¿Cuántas horas tiene un día completo?|🌞|24|12|10|60
¿Cuántos minutos tiene una hora?|⏰|60|100|30|24
¿Cuántos minutos son media hora?|⏰|30|15|50|60
¿Cuántos meses tiene un año?|🗓️|12|10|7|30
¿Cuántos días tienen dos semanas?|📅|14|7|10|12
¿Qué dura más?|⏳|Un mes|Una semana|Un día|Una hora
¿Qué dura menos?|⏱️|Un minuto|Una hora|Un día|Un recreo
«Ayer jugué en el parque». ¿Cuándo pasó?|⏪|En el pasado|En el presente|En el futuro
«Mañana iré al zoológico». ¿Cuándo pasa?|⏩|En el futuro|En el pasado|En el presente
«Ahora estoy leyendo». ¿Cuándo pasa?|⏺️|En el presente|En el pasado|En el futuro
Entras a clase a las 7 y sales a las 12. ¿Cuántas horas estuviste?|🏫|5|7|12|19
Hoy es martes. ¿Qué día fue ayer?|📆|Lunes|Miércoles|Domingo|Jueves
Hoy es viernes. ¿Qué día será pasado mañana?|📆|Domingo|Sábado|Lunes|Miércoles
¿Qué comida haces por la mañana?|🌅|El desayuno|El almuerzo|La cena|Las onces`);
function genTiempo(){const x=pick(TIEMPO_QS);return{q:x.q,pic:x.pic,ops:x.ops.slice(),a:x.a};}

/* ---- SECUENCIAS NUMÉRICAS (patrones +2, +4, +5, +10, -2…) como en el examen ---- */
function genSecuenciaNum(){
 const steps=[2,3,4,5,10,-2,-5];
 const step=pick(steps);
 let start;
 if(step>0)start=1+rnd(15);
 else start=40+rnd(20); // descendentes empiezan alto
 const seq=[start,start+step,start+2*step,start+3*step];
 const ans=start+4*step;
 const set=new Set([ans]);
 while(set.size<4){const d=ans+(1+rnd(4))*(Math.random()<.5?-1:1);if(d>=0&&d!==ans)set.add(d);}
 const ops=shuffled([...set]).map(String);
 return{q:"¿Qué número sigue?  "+seq.join(", ")+", ___",ops,a:ops.indexOf(String(ans))};
}

/* ============ SEGUNDO GRADO: CUERPO HUMANO ============ */
const CUERPO_PARTES=qB(`
¿Qué parte une el brazo con el tronco?|💪|El hombro|La rodilla|El tobillo|El cuello
¿Qué parte se dobla en la mitad del brazo?|💪|El codo|La rodilla|El hombro|La muñeca
¿Qué parte se dobla en la mitad de la pierna?|🦵|La rodilla|El codo|El tobillo|La cadera
¿Qué parte une la pierna con el pie?|🦶|El tobillo|La muñeca|La rodilla|El talón
¿Qué parte une la mano con el brazo?|✋|La muñeca|El tobillo|El codo|El hombro
¿Qué parte queda detrás del pecho?|🧍|La espalda|El ombligo|La frente|La rodilla
¿Qué parte une la cabeza con el tronco?|🧍|El cuello|La cintura|El hombro|El codo
¿Dónde queda la frente?|🙂|Encima de los ojos|Debajo de la boca|Detrás de la cabeza|Al lado de la oreja
¿Dónde queda el talón?|🦶|En la parte de atrás del pie|En la punta de los dedos|En la mitad de la pierna|En la mano
¿Cuáles son las tres partes grandes del cuerpo?|🧍|Cabeza, tronco y extremidades|Ojos, nariz y boca|Manos, pies y dedos|Pelo, piel y uñas
Los brazos y las piernas se llaman…|🏃|extremidades|articulaciones|órganos|sentidos
El codo y la rodilla permiten doblar el cuerpo. Se llaman…|🤸|articulaciones|músculos|órganos|sentidos`);
function genCuerpoParte(){const x=pick(CUERPO_PARTES);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
const SISTEMAS_QS=qB(`
¿Qué hacen los pulmones con el aire?|🫁|Toman el oxígeno|Lo convierten en comida|Lo guardan para siempre|Lo mandan a los huesos
¿Por dónde pasa el aire antes de llegar a los pulmones?|🌬️|Por la tráquea|Por el estómago|Por las venas|Por el intestino
¿Cuál es el camino de la comida?|🍎|Boca, estómago e intestino|Estómago, boca y pulmones|Boca, corazón y huesos|Nariz, pulmones e intestino
¿Qué hace el estómago?|🍽️|Deshace la comida|Bombea la sangre|Toma el aire|Mueve los brazos
¿Qué órgano empuja la sangre por todo el cuerpo?|🫀|El corazón|El estómago|El cerebro|El pulmón
¿Por dónde viaja la sangre?|🩸|Por las venas y las arterias|Por los huesos y los dientes|Por la tráquea|Por el intestino
¿Cómo se llama el conjunto de todos los huesos?|🦴|Esqueleto|Músculo|Cerebro|Tronco
¿Qué huesos protegen el corazón y los pulmones?|🦴|Las costillas|Los del pie|Los de la mano|Los de la rodilla
¿Qué hueso protege el cerebro?|🧠|El cráneo|La costilla|La rodilla|El codo
¿Qué hace el cerebro?|🧠|Da las órdenes al cuerpo|Deshace la comida|Limpia el aire|Lleva la sangre
Tocas algo muy caliente y quitas la mano rápido. ¿Quién dio la orden?|🔥|El sistema nervioso|El sistema digestivo|El sistema respiratorio|El esqueleto
¿Qué jala los huesos para que te muevas?|💪|Los músculos|Los pulmones|Las venas|Los dientes
Corres y tu corazón late más rápido. ¿Por qué?|🏃|Los músculos necesitan más oxígeno|El corazón se cansó de latir|Los huesos crecen al correr|El estómago tiene hambre`);
function genSistema(){const x=pick(SISTEMAS_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}

/* letras → cifras (al revés de leer números) */
function genPalabraNum(){
 const n=10+rnd(80);const correct=String(n);
 const set=new Set([n]);
 while(set.size<4){let m=Math.max(10,n+(1+rnd(8))*(Math.random()<.5?-1:1));if(m>99)m=99;set.add(m);}
 const ops=shuffled([...set]).map(String);
 return{q:'¿Qué número es "'+numEs(n)+'"?',ops,a:ops.indexOf(correct)};}

/* problemas matemáticos con contexto (segundo grado) — con técnica/pista */
function opsFor(ans){return numOps(ans);}
const PROB_NAMES=["Ana","Pedro","Lucía","Mateo","Sara","Tomás","Valentina","Samuel","Isabela","Nico"];
function pn(no){let x;do{x=pick(PROB_NAMES);}while(x===no);return x;}
function genProblema2(){
 const tipo=rnd(10),A=pn(),B=pn(A);
 if(tipo===0){const a=10+rnd(40),b=5+rnd(30);const o=opsFor(a+b);return{q:A+" tiene "+a+" calcomanías y le regalan "+b+" más. ¿Cuántas calcomanías tiene ahora?",ops:o.ops,a:o.a,pic:"⭐",tip:"Le DAN más → se SUMA: "+a+" + "+b};}
 if(tipo===1){const a=20+rnd(50),b=5+rnd(15);const o=opsFor(a-b);return{q:"Hay "+a+" galletas en la caja y se comen "+b+". ¿Cuántas galletas quedan?",ops:o.ops,a:o.a,pic:"🍪",tip:"Se QUITAN → se RESTA: "+a+" − "+b};}
 if(tipo===2){const g=2+rnd(4),c=2+rnd(5);const o=opsFor(g*c);return{q:"Hay "+g+" cajas con "+c+" pelotas cada una. ¿Cuántas pelotas en total?",ops:o.ops,a:o.a,pic:"⚽",tip:"Grupos iguales → se MULTIPLICA: "+g+" × "+c};}
 if(tipo===3){const total=20+rnd(30),parte=5+rnd(10);const o=opsFor(total-parte);return{q:A+" tenía "+total+" dulces y les dio "+parte+" a sus amigos. ¿Cuántos dulces le quedan?",ops:o.ops,a:o.a,pic:"🍬",tip:"Repartió (se van) → se RESTA: "+total+" − "+parte};}
 if(tipo===4){const a=8+rnd(20),b=3+rnd(a-2);const o=opsFor(a-b);return{q:A+" tiene "+a+" carritos y "+B+" tiene "+b+". ¿Cuántos carritos más que "+B+" tiene "+A+"?",ops:o.ops,a:o.a,pic:"🚗",tip:"¿Cuántos MÁS? → se RESTA: "+a+" − "+b};}
 if(tipo===5){const a=5+rnd(20);const o=opsFor(a*2);return{q:A+" tiene "+a+" láminas y "+B+" tiene el doble. ¿Cuántas láminas tiene "+B+"?",ops:o.ops,a:o.a,pic:"🎴",tip:"El DOBLE → se multiplica por 2: "+a+" × 2"};}
 if(tipo===6){const gr=2+rnd(4),cu=(2+rnd(4));const total=gr*cu;const o=opsFor(cu);return{q:"Guardas "+total+" manzanas en "+gr+" canastas, la misma cantidad en cada una. ¿Cuántas manzanas van en cada canasta?",ops:o.ops,a:o.a,pic:"🍎",tip:"Repartir en partes iguales → se DIVIDE: "+total+" ÷ "+gr};}
 if(tipo===7){const a=5+rnd(15),b=5+rnd(15),c=3+rnd(10);const o=opsFor(a+b+c);return{q:A+" leyó "+a+" páginas el lunes, "+b+" el martes y "+c+" el miércoles. ¿Cuántas leyó en total?",ops:o.ops,a:o.a,pic:"📖",tip:"En total (todo junto) → se SUMA: "+a+" + "+b+" + "+c};}
 if(tipo===8){const precio=3+rnd(8),cant=2+rnd(4);const o=opsFor(precio*cant);return{q:"Un helado cuesta "+precio+" monedas. ¿Cuánto cuestan "+cant+" helados?",ops:o.ops,a:o.a,pic:"🍦",tip:cant+" veces el precio → se MULTIPLICA: "+precio+" × "+cant};}
 const tenia=15+rnd(30),gasto=5+rnd(10);const o=opsFor(tenia-gasto);return{q:A+" tenía "+tenia+" monedas y gastó "+gasto+" en un juguete. ¿Cuántas le quedan?",ops:o.ops,a:o.a,pic:"🪙",tip:"Gastó (se van) → se RESTA: "+tenia+" − "+gasto};}

/* ============ SEGUNDO GRADO: SOCIALES, GEOGRAFÍA Y CULTURA GENERAL (trivias) ============ */
const GEO_QS=qB(`
¿Cuál es la capital de Colombia?|🏛️|Bogotá|Medellín|Cali|Cartagena
¿En qué continente está Colombia?|🌎|En América|En África|En Europa|En Asia
¿Cuál de estos países es vecino de Colombia?|🗺️|Ecuador|México|España|Japón
¿Qué dos mares u océanos tiene Colombia?|🌊|El mar Caribe y el océano Pacífico|El océano Índico y el Ártico|Solo el mar Caribe|Ninguno
En un mapa hay una mancha azul muy grande. ¿Qué representa casi siempre?|🗺️|Un mar o un océano|Un bosque|Un desierto|Una ciudad
En un mapa, una línea azul delgada que cruza la tierra es…|🏞️|un río|una carretera|una montaña|un puente
¿Qué es una isla?|🏝️|Tierra rodeada de agua|Agua rodeada de tierra|Una montaña con nieve|Un terreno plano y seco
¿Qué es un lago?|🏞️|Agua rodeada de tierra|Tierra rodeada de agua|Un río que cae|Un mar muy frío
¿Cómo se llama una montaña que puede echar lava?|🌋|Volcán|Valle|Llanura|Playa
¿Dónde llueve muy poco y casi no hay plantas?|🏜️|En el desierto|En la selva|En la playa|En el páramo
¿Dónde hay muchos árboles, llueve mucho y viven muchos animales?|🌴|En la selva|En el desierto|En la ciudad|En el polo
¿Cuál de estas ciudades de Colombia tiene playa?|🏖️|Cartagena|Bogotá|Medellín|Tunja
¿Qué es más grande?|🌍|Un continente|Un país|Una ciudad|Un barrio
Ordena del más pequeño al más grande.|🏘️|Barrio, ciudad, país|País, ciudad, barrio|Ciudad, barrio, país|País, barrio, ciudad`);
function genGeo(){const x=pick(GEO_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
const SOC_QS=qB(`
El semáforo de los peatones está en rojo y no vienen carros. ¿Qué haces?|🚦|Espero a que cambie|Cruzo corriendo|Cruzo despacio|Cierro los ojos y paso
Tu amigo opina distinto a ti. ¿Qué es mejor?|🤝|Escucharlo y dar mi opinión|Gritar más fuerte|No volver a hablarle|Obligarlo a pensar igual
¿Cuál es un derecho de todos los niños?|📚|Ir a la escuela|Manejar un carro|Trabajar en una fábrica|Votar por el presidente
¿Cuál es un deber en tu casa?|🏠|Ayudar a ordenar mis cosas|Tener un televisor propio|Acostarme muy tarde|Dejar los platos en el piso
¿Quién dirige un colegio?|🏫|El rector o la rectora|El alcalde|El policía|El médico
Alguien está muy enfermo y necesita ir al hospital. ¿A quién se llama?|🚑|A la ambulancia|Al cartero|Al panadero|Al carpintero
¿Quién construye muebles de madera?|🪑|El carpintero|El plomero|El panadero|El conductor
¿Para qué sirve un hospital?|🏥|Para atender a los enfermos|Para enseñar a leer|Para vender ropa|Para guardar carros
¿Qué lugar es de todos y debemos cuidar entre todos?|🌳|El parque|La casa del vecino|El cuarto de mi hermano|La tienda de don Luis
Hay una sola pelota y tres niños quieren jugar. ¿Qué es más justo?|⚽|Turnarse|Que juegue el más grande|Que juegue el más rápido|Esconder la pelota
Encuentras una maleta que no es tuya en el salón. ¿Qué haces?|🎒|La entrego a la profesora|Me la llevo a casa|Miro qué tiene y la dejo|La escondo
¿Cómo se llaman los papás de tus papás?|👵|Abuelos|Primos|Tíos|Sobrinos
El hijo de tu tía es tu…|👦|primo|hermano|sobrino|abuelo
¿Quién gobierna una ciudad o un pueblo?|🏛️|El alcalde o la alcaldesa|El rector|El bombero|El gerente del banco`);
function genSociales(){const x=pick(SOC_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
const CULT_QS=qB(`
¿Cuántas patas tiene una araña?|🕷️|8|6|4|10
¿Cuántas patas tiene una hormiga?|🐜|6|8|4|10
¿Cuál es el animal más grande del mundo?|🐋|La ballena azul|El elefante|La jirafa|El tiburón blanco
¿Cuál es el animal más alto?|🦒|La jirafa|El elefante|El caballo|El avestruz
¿Qué ave no vuela, pero nada muy bien?|🐧|El pingüino|El águila|El loro|El colibrí
¿Cuánto es una docena?|🥚|12|10|6|20
¿Cuántos colores se nombran en el arcoíris?|🌈|7|3|10|5
Mezclas pintura azul y amarilla. ¿Qué color sale?|🎨|Verde|Morado|Naranja|Café
Mezclas pintura roja y amarilla. ¿Qué color sale?|🎨|Naranja|Verde|Morado|Gris
¿Con qué instrumento soplas para que suene?|🎶|La flauta|El tambor|La guitarra|El piano
¿Qué instrumento tiene cuerdas?|🎸|La guitarra|El tambor|La flauta|Las maracas
¿De qué se hace el chocolate?|🍫|Del cacao|Del café|Del maíz|Del trigo
¿De qué se hace la arepa?|🌽|Del maíz|De la papa|Del cacao|Del arroz
¿De dónde sale la lana de un saco?|🐑|De la oveja|De la vaca|Del algodón|Del árbol
¿Cuántos jugadores de un equipo empiezan un partido de fútbol en la cancha?|⚽|11|5|9|15
¿Cuántos años son un siglo?|⏳|100|10|50|1.000`);
function genCultura(){const x=pick(CULT_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}

/* ============ SEGUNDO GRADO: INFORMÁTICA BÁSICA ============ */
const INFO_QS=qB(`
¿Para qué sirve el mouse?|🖱️|Para mover la flecha y hacer clic|Para escribir letras|Para oír música|Para imprimir hojas
¿Con qué parte del computador escribes letras?|⌨️|Con el teclado|Con la pantalla|Con el parlante|Con la cámara
¿Qué parte muestra las imágenes?|🖥️|La pantalla|El teclado|El mouse|El cable
Escribiste un cuento en el computador y no quieres perderlo. ¿Qué haces?|💾|Lo guardo|Apago la pantalla|Cierro sin guardar|Desconecto el teclado
¿Qué tecla deja un espacio entre dos palabras?|⌨️|La barra espaciadora|La tecla Enter|La letra E|La tecla de borrar
¿Para qué sirve una carpeta del computador?|📁|Para organizar archivos|Para subir el volumen|Para cambiar de color|Para cargar la batería
¿Qué aparato pasa un dibujo de la pantalla al papel?|🖨️|La impresora|El parlante|El mouse|El micrófono
Alguien que no conoces te pide tu dirección por internet. ¿Qué haces?|🛡️|No la doy y le aviso a un adulto|Se la doy si es amable|Le pido la suya|Le mando una foto
¿Qué es una buena contraseña?|🔒|Una que solo sepan tú y tus papás|Una que sabe todo el salón|Tu nombre|1234
Un juego te pide comprar algo. ¿Qué haces?|📱|Les pregunto a mis papás|Lo compro rápido|Escribo cualquier número|Le pido plata a un desconocido
Llevas mucho rato frente a la pantalla. ¿Qué te conviene?|👀|Descansar y moverme|Acercarme más|Apagar la luz y seguir|Subir el brillo`);
function genInfo(){const x=pick(INFO_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}

/* ============ SOCIALES: BANDERAS Y CAPITALES ============ */
/* Banderas como IMAGEN (en Windows los emoji de bandera salen como letras "CA").
   Usa flagcdn.com (gratis). Necesita internet para mostrar la imagen. */
const BANDERAS=[
 ["co","Colombia"],["mx","México"],["ar","Argentina"],["br","Brasil"],["us","Estados Unidos"],
 ["es","España"],["pe","Perú"],["cl","Chile"],["ve","Venezuela"],["ec","Ecuador"],
 ["fr","Francia"],["it","Italia"],["jp","Japón"],["ca","Canadá"],["uy","Uruguay"]];
function flagImg(code,px){return '<img src="https://flagcdn.com/'+code+'.svg" alt="bandera" loading="lazy" style="width:'+(px||150)+'px;max-width:78%;height:auto;border-radius:10px;border:2px solid rgba(30,42,74,.15);box-shadow:0 5px 14px rgba(30,42,74,.22)">';}
function genBandera(){
 const it=pick(BANDERAS);
 const others=shuffled(BANDERAS.filter(b=>b[1]!==it[1])).slice(0,2);
 const ops=shuffled([it[1],others[0][1],others[1][1]]);
 return{q:"¿De qué país es esta bandera?",pic:flagImg(it[0],170),ops,a:ops.indexOf(it[1])};
}
const CAPITALES=[
 ["Colombia","Bogotá"],["México","Ciudad de México"],["Argentina","Buenos Aires"],["Perú","Lima"],
 ["Chile","Santiago"],["España","Madrid"],["Brasil","Brasilia"],["Ecuador","Quito"],
 ["Venezuela","Caracas"],["Uruguay","Montevideo"]];
function genCapital(){
 const it=pick(CAPITALES);
 const others=shuffled(CAPITALES.filter(c=>c[1]!==it[1])).slice(0,2);
 const ops=shuffled([it[1],others[0][1],others[1][1]]);
 return{q:"¿Cuál es la capital de "+it[0]+"?",pic:"🏛️",ops,a:ops.indexOf(it[1])};
}

/* ===== TEMAS DEL TABLERO DEL COLE (v9.52): poligonos, diagramas de barras, alimentos, la Tierra y el espacio ===== */
const POLI_QS=[
 {q:"¿Cuántos lados tiene un triángulo?",ops:["3","4","5"],a:0,pic:"🔺"},
 {q:"¿Cómo se llama el polígono de 4 lados iguales?",ops:["Cuadrado","Triángulo","Pentágono"],a:0,pic:"🟥"},
 {q:"¿Cuántos lados tiene un pentágono?",ops:["5","4","8"],a:0,pic:"⬠"},
 {q:"¿Cuántos lados tiene un hexágono?",ops:["6","5","3"],a:0,pic:"⬡"},
 {q:"¿Cuál de estas figuras NO es un polígono?",ops:["El círculo","El cuadrado","El triángulo"],a:0,pic:"⭕"},
 {q:"Un rectángulo tiene 4 lados. ¿Cómo son sus lados?",ops:["2 largos y 2 cortos","Todos iguales","Todos curvos"],a:0,pic:"▭"},
 {q:"¿Cómo se llaman las esquinas de un polígono?",ops:["Vértices","Lados","Caras"],a:0,pic:"📐"},
 {q:"¿Qué polígono tiene 8 lados, como la señal de PARE?",ops:["Octágono","Hexágono","Cuadrado"],a:0,pic:"🛑"},
 {q:"¿Qué es un polígono?",ops:["Una figura cerrada con lados rectos","Una figura con lados curvos","Una línea que no se cierra"],a:0,pic:"🔷"},
 {q:"¿Cuántos vértices tiene un rectángulo?",ops:["4","3","6"],a:0,pic:"▭"},
 {q:"¿Cuántos lados más tiene un hexágono que un triángulo?",ops:["3","2","6"],a:0,pic:"⬡"},
 {q:"Unes dos cuadrados iguales, uno al lado del otro. ¿Qué figura se forma?",ops:["Un rectángulo","Un triángulo","Un hexágono"],a:0,pic:"🟥🟥"}];
function genPoligono(){const x=pick(POLI_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
/* diagramas de barras: genera un mini diagrama con emojis y pregunta leerlo */
/* dibuja un diagrama de barras SVG de verdad (como en los libros): eje, cuadrícula, barras de colores con su valor */
function barChartSVG(names,vals,emoji){
 const W=300,H=195,pad=34,baseY=H-34,maxV=8;
 const cols=["#3EC97C","#3B82F6","#FF6B6B"];
 const bw=52,gap=(W-pad-16-names.length*bw)/(names.length+1);
 let grid="";
 for(let v=2;v<=maxV;v+=2){const y=baseY-(v/maxV)*(baseY-30);
  grid+='<line x1="'+pad+'" y1="'+y+'" x2="'+(W-12)+'" y2="'+y+'" stroke="rgba(30,42,74,.12)" stroke-width="1"/>'
   +'<text x="'+(pad-6)+'" y="'+(y+4)+'" text-anchor="end" font-family="Fredoka,sans-serif" font-size="11" fill="rgba(30,42,74,.55)">'+v+'</text>';}
 let bars="";
 names.forEach((n,i)=>{
  const h=(vals[i]/maxV)*(baseY-30);
  const x=pad+gap+i*(bw+gap),y=baseY-h;
  bars+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+h+'" rx="6" fill="'+cols[i%3]+'" stroke="#1E2A4A" stroke-width="2.5"/>'
   +'<text x="'+(x+bw/2)+'" y="'+(y-6)+'" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#1E2A4A">'+vals[i]+'</text>'
   +'<text x="'+(x+bw/2)+'" y="'+(baseY+17)+'" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13.5" fill="#1E2A4A">'+n+'</text>';
 });
 return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:330px;background:#fff;border:3px solid #1E2A4A;border-radius:14px" xmlns="http://www.w3.org/2000/svg">'
  +'<text x="'+(W/2)+'" y="19" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="#1E2A4A">'+emoji+' que tiene cada niño</text>'
  +grid
  +'<line x1="'+pad+'" y1="'+baseY+'" x2="'+(W-12)+'" y2="'+baseY+'" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<line x1="'+pad+'" y1="26" x2="'+pad+'" y2="'+baseY+'" stroke="#1E2A4A" stroke-width="2.5"/>'
  +bars+'</svg>';}
function genBarrasQ(){
 const temas=[["🍎","manzanas"],["🚗","carritos"],["⚽","balones"],["🐟","peces"],["🌸","flores"],["📚","libros"]];
 const t=pick(temas);
 const names=shuffled(["Ana","Leo","Mía","Juan","Sofi"]).slice(0,3);
 const vals=shuffled([2,3,4,5,6,7,8]).slice(0,3);
 const pic=barChartSVG(names,vals,t[0]);
 const tipo=rnd(3);
 let q,ansTxt,opsArr;
 if(tipo===0){q="Mira las barras: ¿quién tiene más "+t[1]+"?";ansTxt=names[vals.indexOf(Math.max.apply(null,vals))];opsArr=names.slice();}
 else if(tipo===1){q="Mira las barras: ¿quién tiene menos "+t[1]+"?";ansTxt=names[vals.indexOf(Math.min.apply(null,vals))];opsArr=names.slice();}
 else{const who=rnd(3);q="Según el diagrama, ¿"+(/as$|flores/.test(t[1])?"cuántas ":"cuántos ")+t[1]+" tiene "+names[who]+"?";ansTxt=String(vals[who]);
  const set=new Set([ansTxt]);while(set.size<4){const d=vals[who]+(1+rnd(3))*(Math.random()<.5?-1:1);if(d>0)set.add(String(d));}opsArr=[...set];}
 const ops=shuffled(opsArr);
 return{q,ops,a:ops.indexOf(ansTxt),pic};}
const ALIM_QS=qB(`
¿Cuáles debemos comer todos los días?|🥗|Frutas y verduras|Dulces y gaseosas|Papas de paquete|Helados y tortas
¿Cuál conviene comer solo de vez en cuando?|🍬|Los dulces|Las frutas|Las verduras|El agua
¿Cuál da mucha energía para correr y jugar?|🍚|El arroz|La lechuga|El pepino|El agua
¿Cuál ayuda a formar los músculos?|🥚|El huevo|El dulce|La gaseosa|La mantequilla
¿Cuál tiene calcio para los huesos y los dientes?|🥛|El queso|La gaseosa|El dulce|El aceite
¿Cuál tiene mucha grasa?|🧈|La mantequilla|La manzana|La zanahoria|El arroz blanco
¿En qué grupo están el mango, la guayaba y el banano?|🥭|Frutas|Lácteos|Carnes|Granos
¿En qué grupo están la leche, el queso y el yogur?|🧀|Lácteos|Frutas|Verduras|Granos
¿En qué grupo están el fríjol, la lenteja y el garbanzo?|🫘|Granos|Frutas|Lácteos|Dulces
¿Qué lonchera es más saludable?|🍱|Fruta, sándwich y agua|Gaseosa y papas de paquete|Dulces y chicle|Torta y gaseosa
¿Qué bebida quita mejor la sed?|💧|El agua|La gaseosa|El café|La malteada
¿Qué debes hacer con una fruta antes de comértela?|🍎|Lavarla|Congelarla|Guardarla un mes|Echarle azúcar
¿Por qué se guarda la carne en la nevera?|🧊|Para que no se dañe|Para que pese más|Para que cambie de color|Para que tenga sal`);
function genAlimentos(){const x=pick(ALIM_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
const TIERRA_QS=qB(`
¿Por qué hay día y noche?|🌗|Porque la Tierra gira|Porque el Sol se apaga|Porque la Luna tapa al Sol|Porque llegan las nubes
¿Cuánto tarda la Tierra en dar una vuelta sobre sí misma?|🔄|Un día|Un año|Una hora|Un mes
¿Cuánto tarda la Tierra en darle la vuelta al Sol?|📅|Un año|Un día|Una semana|Un mes
¿Qué es el Sol?|☀️|Una estrella|Un planeta|Una luna|Una nube de fuego
¿Qué es la Luna?|🌙|El satélite de la Tierra|Una estrella pequeña|Un planeta con mar|Un pedazo del Sol
¿Qué forma tiene la Tierra?|🌍|Casi como una pelota|Como un plato|Como un cubo|Como un cono
¿Qué planeta está más cerca del Sol?|🔥|Mercurio|La Tierra|Júpiter|Neptuno
¿Cuál es el planeta más grande del sistema solar?|🪐|Júpiter|Marte|La Tierra|Mercurio
¿Qué planeta se conoce como el planeta rojo?|🔴|Marte|Saturno|Neptuno|Venus
¿Qué planeta es famoso por sus anillos?|🪐|Saturno|Marte|La Tierra|Mercurio
¿Qué cubre la mayor parte de la Tierra?|🌊|El agua|Los bosques|La arena|Las ciudades
¿Por qué no vemos las estrellas de día?|⭐|La luz del Sol no deja verlas|Se van a otro lugar|Se apagan en la mañana|Las tapa la Luna
En Colombia es de día. ¿Qué pasa al otro lado de la Tierra?|🌏|Es de noche|También es de día|Siempre llueve|No hay Sol nunca`);
function genTierra(){const x=pick(TIERRA_QS);return{q:x.q,ops:x.ops.slice(),a:x.a,pic:x.pic};}
