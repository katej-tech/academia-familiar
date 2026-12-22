"use strict";
/* ============ MI 3.er GRADO (se abre cuando Lyan pasa la prueba de 2.º) ============
   Pedido (28-nov-2026): «dejar solamente grado segundo para Lyan y para que avance a tercero también».
   Ruta basada en lo que se ve en 3.º de primaria en Colombia (Derechos Básicos de Aprendizaje):
   números hasta 99 999 y valor posicional, sumas y restas de 4 cifras, tablas completas, multiplicar por
   una cifra, división exacta, fracciones sencillas, perímetro y área, medidas y tiempo; lenguaje (sustantivos
   comunes y propios, adjetivos, verbos y tiempos, agudas/graves/esdrújulas, puntuación, sinónimos y
   antónimos, tipos de texto); ciencias (vertebrados e invertebrados, plantas, estados de la materia,
   ecosistemas, sistema solar); sociales (regiones de Colombia, puntos cardinales, municipio y gobierno
   escolar, símbolos patrios y derechos) e inglés (familia, colegio, comida, acciones, clima, ropa).
   Cada tema trae ejercicios propios (sin clave también funciona) y, si hay clave de IA, la IA crea más
   del nivel de 3.º. Prefijo g3 / G3. Todo el contenido es original. */

(function addTopics3(){
 if(typeof KID_TOPICS==="undefined")return;
 const R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
 const fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");};
 const opts=function(ans,wr,f){f=f||String;const o=[ans];shuffled(wr).forEach(function(w){if(o.length<4&&o.indexOf(w)<0&&w!=null&&(typeof w!=="number"||w>=0))o.push(w);});let g=1;while(o.length<4&&typeof ans==="number"){if(o.indexOf(ans+g)<0)o.push(ans+g);g++;}const s=shuffled(o).map(f);return{ops:s,a:s.indexOf(f(ans))};};
 const Q=function(q,o,pic){return{q:q,ops:o.ops,a:o.a,pic:pic};};
 const P=function(list){const it=pick(list);return{q:it[0],ops:it[1].slice(),a:0,pic:it[2]};};
 const G3=" para un niño de 3.º de primaria en Colombia (8 años)";
 /* ---------- matemáticas ---------- */
 KID_TOPICS.num5={name:"Números hasta 99.999",emoji:"🔢",prompt:"valor posicional, leer, escribir, comparar y ordenar números de 4 y 5 cifras"+G3,fallback:function(){
  let n=R(1000,99999);if(n%1000===0)n+=R(11,999);const T=R(0,4),ds=String(n).split("").map(Number),L=ds.length;
  if(T===0){const D=shuffled([1,2,3,4,5,6,7,8,9]).slice(0,5),m=+D.join(""),i=R(0,3),V=D.map(function(d,k){return d*Math.pow(10,4-k);}),v=V[i];
   if(Math.random()<.5){const N=["Decenas de mil","Unidades de mil","Centenas","Decenas","Unidades"],s=shuffled([N[i]].concat(shuffled(N.filter(function(x){return x!==N[i];})).slice(0,3)));return{q:"En el número "+fmt(m)+", ¿en qué puesto está el "+D[i]+"?",ops:s,a:s.indexOf(N[i]),pic:"🧮"};}
   return Q(fmt(m)+" = "+V.map(function(x,k){return k===i?"?":fmt(x);}).join(" + ")+". ¿Qué número falta?",opts(v,[v/10,v*10,D[i]],fmt),"🧮");}
  if(T===1){const o=opts(n+1000,[n+100,n+10,n-1000,n+1],fmt);return Q("¿Qué número es 1.000 más que "+fmt(n)+"?",o,"➕");}
  if(T===2){const m=n+pick([-1,1])*pick([1,10,100,1000]);const big=Math.max(n,m);const s=shuffled([fmt(n),fmt(m)]);return{q:"¿Cuál número es MAYOR?",ops:s,a:s.indexOf(fmt(big)),pic:"⚖️"};}
  if(T===3){const parts=ds.map(function(d,i){return d*Math.pow(10,L-1-i);}).filter(function(x){return x>0;});const o=opts(n,[n+10,n-1,n+1000,n+100],fmt);return Q(parts.map(fmt).join(" + ")+" = ?",o,"🧱");}
  const dm=Math.floor(n/1000),rest=n%1000;const o=opts(n,[dm*100+rest,dm*1000+Math.floor(rest/10),n+1000],fmt);return Q(dm+" mil "+(rest?numToWordsShort(rest):"")+" se escribe…",o,"✍️");}};
 function numToWordsShort(n){try{if(typeof numToEs==="function")return numToEs(n);}catch(e){}return String(n);}
 KID_TOPICS.sumas4={name:"Sumas y restas de 4 cifras",emoji:"🧮",prompt:"sumas llevando y restas prestando con números de 3 y 4 cifras, y problemas cortos"+G3,fallback:function(){
  if(Math.random()<.5){const a=R(1200,6999),b=R(300,2999),s=a+b;return Q(fmt(a)+" + "+fmt(b)+" = ?",opts(s,[s-100,s+10,s-1000,s+100,s-10],fmt),"➕");}
  const a=R(2000,9999),b=R(300,a-500),d=a-b;return Q(fmt(a)+" − "+fmt(b)+" = ?",opts(d,[d+100,d-10,d+1000,d+10,d-100],fmt),"➖");}};
 KID_TOPICS.tablas={name:"Tablas de multiplicar",emoji:"✖️",prompt:"tablas de multiplicar del 2 al 10, a veces con el factor que falta"+G3,fallback:function(){
  const a=R(2,10),b=R(2,10),p=a*b;
  if(Math.random()<.3)return Q(a+" × ? = "+p,opts(b,[b+1,b-1,a,b+2]),"❓");
  return Q(a+" × "+b+" = ?",opts(p,[p+a,p-a,p+b,(a+1)*(b+1),a+b]),"✖️");}};
 KID_TOPICS.multi1={name:"Multiplicar por una cifra",emoji:"🔁",prompt:"multiplicaciones de un número de 2 o 3 cifras por un número de 1 cifra, con y sin llevar"+G3,fallback:function(){
  const a=R(12,299),b=R(2,9),p=a*b;return Q(a+" × "+b+" = ?",opts(p,[p+b,p-10,p+10,a*(b+1),p-b]),"🔁");}};
 KID_TOPICS.divi={name:"División exacta",emoji:"➗",prompt:"divisiones exactas entre un número de 1 cifra y problemas de repartir en partes iguales"+G3,fallback:function(){
  const b=R(2,9),q=R(2,12),a=b*q;
  if(Math.random()<.5)return Q(a+" ÷ "+b+" = ?",opts(q,[q+1,q-1,b,a-b]),"➗");
  const th=pick([["cuadernos","📓"],["galletas","🍪"],["láminas","🖼️"],["canicas","🔵"],["flores","🌼"]]);
  return Q("Hay "+a+" "+th[0]+". Haces "+b+" grupos iguales. ¿"+(/as$|flores/.test(th[0])?"Cuántas ":"Cuántos ")+th[0]+" quedan en cada grupo?",opts(q,[q+1,q-1,b,a-b]),th[1]);}};
 KID_TOPICS.fracc={name:"Fracciones",emoji:"🍕",prompt:"fracciones sencillas (mitad, tercio, cuarto, partes de un entero, fracción de una cantidad pequeña)"+G3,fallback:function(){
  const T=R(0,2);
  if(T===0){const d=pick([2,3,4,5,6,8]),n=R(1,d-1);const nm={2:"medios",3:"tercios",4:"cuartos",5:"quintos",6:"sextos",8:"octavos"}[d];
   const s=shuffled([n+"/"+d,d+"/"+n,(d-n)+"/"+d,n+"/"+(d+1)].filter(function(v,i,a){return a.indexOf(v)===i;}));
   return{q:"Una pizza se partió en "+d+" partes iguales y te comiste "+n+". ¿Qué fracción te comiste?",ops:s,a:s.indexOf(n+"/"+d),pic:"🍕"};}
  if(T===1){const d=pick([2,3,4]),k=R(2,6),tot=d*k,nm={2:"la mitad",3:"la tercera parte",4:"la cuarta parte"}[d];return Q("¿Cuánto es "+nm+" de "+tot+"?",opts(k,[k+1,k-1,tot-k,d]),"🍬");}
  return P([["¿Qué fracción es MAYOR?",["1/2","1/4","1/8"],"🍰"],["Si parto una torta en 4 partes iguales, cada parte es…",["1/4","1/2","4/1"],"🎂"],["2/2 de una naranja es…",["La naranja entera","Media naranja","Nada"],"🍊"],["En 3/5, el número de abajo (5) dice…",["En cuántas partes se partió","Cuántas partes tomé","Que hay 3 enteros"],"📐"],["¿Cuál fracción es igual a la mitad?",["2/4","1/3","3/5"],"⚖️"]]);}};
 KID_TOPICS.perim={name:"Perímetro y área",emoji:"📐",prompt:"perímetro (sumar los lados) y área contando cuadritos de rectángulos y cuadrados"+G3,fallback:function(){
  const T=R(0,2),a=R(2,12),b=R(2,12);
  if(T===0)return Q("Un rectángulo mide "+a+" cm de largo y "+b+" cm de ancho. ¿Cuál es su perímetro?",opts(2*(a+b),[a+b,a*b,2*a+b,2*(a+b)+2]),"▭");
  if(T===1){const l=R(2,15);return Q("Un cuadrado tiene lados de "+l+" cm. ¿Cuál es su perímetro?",opts(4*l,[2*l,l*l,4*l+4,3*l]),"⬜");}
  return Q("Un rectángulo tiene "+a+" filas de "+b+" cuadritos. ¿Cuántos cuadritos tiene (su área)?",opts(a*b,[a+b,2*(a+b),a*b+a]),"🟩");}};
 KID_TOPICS.medidas3={name:"Medidas y tiempo",emoji:"⏱️",prompt:"conversiones sencillas de metros y centímetros, kilos y gramos, litros, horas y minutos, días, semanas y meses"+G3,fallback:function(){
  const T=R(0,3);
  if(T===0){const m=R(2,9);return Q("¿Cuántos centímetros hay en "+m+" metros?",opts(m*100,[m*10,m*1000,m+100]),"📏");}
  if(T===1){const h=R(2,5);return Q("¿Cuántos minutos hay en "+h+" horas?",opts(h*60,[h*100,h*30,h*60+30]),"⏰");}
  if(T===2){const k=R(2,9);return Q("¿Cuántos gramos hay en "+k+" kilos?",opts(k*1000,[k*100,k*10,k*500]),"⚖️");}
  return P([["Medio kilo son…",["500 gramos","50 gramos","5 gramos"],"🧈"],["Medio litro de jugo es…",["La mitad de 1 litro","2 litros","10 litros"],"🧃"],["Un año tiene…",["12 meses","10 meses","52 meses"],"📅"],["2 semanas son…",["14 días","10 días","7 días"],"🗓️"],["Media hora son…",["30 minutos","50 minutos","15 minutos"],"🕧"],["Un cuarto de hora son…",["15 minutos","25 minutos","4 minutos"],"🕒"]]);}};
 KID_TOPICS.prob3={name:"Problemas de multiplicar y dividir",emoji:"🧠",prompt:"problemas de la vida diaria que se resuelven con una multiplicación o una división, o con dos pasos (sumar y multiplicar)"+G3,fallback:function(){
  const T=R(0,2),a=R(3,9),b=R(3,9);
  if(T===0){const th=pick([["cajas","lápices","📦"],["bolsas","naranjas","🍊"],["filas","sillas","🪑"],["paquetes","galletas","🍪"]]);return Q("Hay "+a+" "+th[0]+" y en cada "+{cajas:"caja",bolsas:"bolsa",filas:"fila",paquetes:"paquete"}[th[0]]+" hay "+b+" "+th[1]+". ¿"+(th[1]==="lápices"?"Cuántos ":"Cuántas ")+th[1]+" hay en total?",opts(a*b,[a+b,a*b+a,a*b-b]),th[2]);}
  if(T===1){const tot=a*b;return Q("En cada fila del teatro caben "+b+" niños. Llegan "+tot+" niños. ¿Cuántas filas se llenan?",opts(a,[a+1,b,tot-b]),"🚌");}
  const price=R(2,9)*100,n=R(2,5);return Q("Un cuaderno cuesta $"+fmt(price)+". ¿Cuánto cuestan "+n+" cuadernos?",opts(price*n,[price+n,price*(n+1),price*n-100],function(x){return "$"+fmt(x);}),"📓");}};
 /* ---------- lenguaje ---------- */
 KID_TOPICS.sust3={name:"Sustantivos comunes y propios",emoji:"🏷️",prompt:"sustantivos comunes y propios, uso de la mayúscula en nombres propios"+G3,fallback:function(){return P([
  ["¿Cuál es un sustantivo PROPIO?",["Bogotá","ciudad","río"],"🏙️"],["¿Cuál es un sustantivo COMÚN?",["perro","Lucas","Magdalena"],"🐕"],["¿Cuál está bien escrito?",["Mi prima Sofía vive en Cali.","Mi prima sofía vive en cali.","mi Prima sofía Vive en Cali."],"✍️"],
  ["«Río Cauca»: ¿qué tipo de sustantivo es «Cauca»?",["Propio","Común","Adjetivo"],"🌊"],["Los nombres de personas, países y ciudades se escriben con…",["Mayúscula inicial","Solo minúsculas","Números"],"🔠"],["¿Cuál es un sustantivo COLECTIVO (nombra un grupo)?",["rebaño","oveja","pasto"],"🐑"],["En «El gato de Ana duerme», ¿cuál es el sustantivo propio?",["Ana","gato","duerme"],"🐱"]]);}};
 KID_TOPICS.adj3={name:"Adjetivos",emoji:"🎨",prompt:"adjetivos calificativos: reconocerlos en una oración y que concuerden en género y número"+G3,fallback:function(){return P([
  ["En «La casa grande es azul», ¿cuáles son los adjetivos?",["grande y azul","casa y es","La y casa"],"🏠"],["¿Qué palabra dice CÓMO es algo?",["alegre","correr","mesa"],"😊"],["Completa: Las flores son ___",["bonitas","bonito","bonita"],"🌸"],
  ["¿Cuál es un adjetivo?",["suave","pelota","saltar"],"🧸"],["El contrario de «pesado» es…",["liviano","grande","rápido"],"🪶"],["En «El perro pequeño ladra fuerte», el adjetivo que describe al perro es…",["pequeño","ladra","perro"],"🐶"],["Completa: Los niños están ___",["contentos","contenta","contento"],"👦"]]);}};
 KID_TOPICS.verbos3={name:"Verbos y tiempos",emoji:"🏃",prompt:"verbos (acciones) y sus tiempos pasado, presente y futuro en oraciones sencillas"+G3,fallback:function(){return P([
  ["«Mañana jugaré fútbol». ¿En qué tiempo está el verbo?",["Futuro","Pasado","Presente"],"⚽"],["«Ayer comí arroz». ¿En qué tiempo está el verbo?",["Pasado","Futuro","Presente"],"🍚"],["«Ahora leo un cuento». ¿En qué tiempo está?",["Presente","Pasado","Futuro"],"📖"],
  ["¿Cuál palabra es un verbo?",["nadar","azul","silla"],"🏊"],["El verbo de «Los pájaros cantan en el árbol» es…",["cantan","pájaros","árbol"],"🐦"],["Pasado de «yo escribo»:",["yo escribí","yo escribiré","yo escribo"],"✍️"],["Futuro de «nosotros vamos»:",["nosotros iremos","nosotros fuimos","nosotros vamos"],"🚶"]]);}};
 KID_TOPICS.acentos={name:"Agudas, graves y esdrújulas",emoji:"🗣️",prompt:"sílaba tónica y clasificación de palabras en agudas, graves y esdrújulas (sin reglas complicadas)"+G3,fallback:function(){return P([
  ["«ca-MIÓN» tiene la fuerza en la última sílaba. Es una palabra…",["Aguda","Grave","Esdrújula"],"🚚"],["«ÁR-bol» tiene la fuerza en la penúltima sílaba. Es…",["Grave","Aguda","Esdrújula"],"🌳"],["«MÚ-si-ca» tiene la fuerza en la antepenúltima. Es…",["Esdrújula","Aguda","Grave"],"🎵"],
  ["¿Cuál es la sílaba tónica de «ventana»?",["ta","ven","na"],"🪟"],["Las palabras esdrújulas siempre llevan…",["Tilde","Mayúscula","Punto"],"✏️"],["¿Cuál palabra es esdrújula?",["pájaro","reloj","mesa"],"🐦"],["¿Cuál palabra es aguda?",["sofá","lápiz","casa"],"🛋️"]]);}};
 KID_TOPICS.puntu={name:"Signos de puntuación",emoji:"❗",prompt:"uso del punto, la coma en enumeraciones, signos de pregunta ¿? y de admiración ¡!"+G3,fallback:function(){return P([
  ["¿Cuál está bien escrita?",["¿Cómo te llamas?","Cómo te llamas?","¿Cómo te llamas"],"❓"],["Para separar cosas de una lista usamos…",["La coma","El punto final","Los signos de pregunta"],"📝"],["¿Cuál está bien escrita?",["¡Qué alegría!","Qué alegría!","¡Qué alegría"],"🎉"],
  ["Al terminar una oración escribimos…",["Punto","Coma","Nada"],"⏺️"],["«Compré pan ___ leche ___ huevos y queso». ¿Qué va en los espacios?",["Comas","Puntos","Signos de pregunta"],"🛒"],["Después de un punto, la palabra empieza con…",["Mayúscula","Minúscula","Número"],"🔠"]]);}};
 KID_TOPICS.sinant={name:"Sinónimos y antónimos",emoji:"🔄",prompt:"sinónimos (significan parecido) y antónimos (significan lo contrario) con palabras conocidas"+G3,fallback:function(){
  const pairs=[["feliz","contento","triste"],["rápido","veloz","lento"],["grande","enorme","pequeño"],["bonito","lindo","feo"],["empezar","comenzar","terminar"],["hablar","conversar","callar"],["alto","elevado","bajo"],["caliente","ardiente","frío"],["difícil","complicado","fácil"],["lleno","repleto","vacío"]];
  const p=pick(pairs),syn=Math.random()<.5,others=shuffled(pairs.filter(function(x){return x!==p;})).slice(0,2).map(function(x){return x[0];});
  const ans=syn?p[1]:p[2],s=shuffled([ans,syn?p[2]:p[1]].concat(others.slice(0,1)));
  return{q:(syn?"Un SINÓNIMO de «":"Un ANTÓNIMO (lo contrario) de «")+p[0]+"» es…",ops:s,a:s.indexOf(ans),pic:syn?"🤝":"↔️"};}};
 KID_TOPICS.textos={name:"Tipos de texto",emoji:"📄",prompt:"tipos de texto (cuento, noticia, receta, poema, carta, texto informativo) y partes del cuento (inicio, nudo, desenlace)"+G3,fallback:function(){return P([
  ["Un texto que dice los pasos para hacer una torta es…",["Una receta (instructivo)","Un poema","Una noticia"],"🎂"],["«Había una vez…» suele ser el comienzo de…",["Un cuento","Una receta","Un mapa"],"📚"],["Las partes de un cuento son…",["Inicio, nudo y desenlace","Título, precio y fecha","Rima y verso"],"🧩"],
  ["Un texto con versos y rimas es…",["Un poema","Una noticia","Una receta"],"🎶"],["El problema del cuento aparece en el…",["Nudo","Inicio","Título"],"⚡"],["Un texto que cuenta algo que pasó de verdad hoy en tu ciudad es…",["Una noticia","Un cuento de hadas","Una adivinanza"],"📰"],["Una carta empieza con…",["El saludo","La despedida","La firma"],"✉️"]]);}};
 /* ---------- ciencias ---------- */
 KID_TOPICS.anim3={name:"Vertebrados e invertebrados",emoji:"🦴",prompt:"animales vertebrados (mamíferos, aves, peces, reptiles, anfibios) e invertebrados (insectos, arañas, gusanos, moluscos)"+G3,fallback:function(){return P([
  ["¿Cuál animal es INVERTEBRADO (sin huesos)?",["La mariposa","El perro","La gallina"],"🦋"],["¿Cuál animal es VERTEBRADO?",["El caballo","El caracol","La lombriz"],"🐴"],["Los animales que tienen plumas son…",["Aves","Peces","Reptiles"],"🦜"],
  ["La rana, que vive en agua y tierra, es un…",["Anfibio","Mamífero","Insecto"],"🐸"],["Los mamíferos alimentan a sus crías con…",["Leche","Hojas","Insectos"],"🍼"],["¿Cuántas patas tiene un insecto?",["6","8","4"],"🐜"],["La serpiente es un…",["Reptil","Ave","Pez"],"🐍"],["Los peces respiran con…",["Branquias","Pulmones","La piel solamente"],"🐟"]]);}};
 KID_TOPICS.plantas3={name:"Las plantas",emoji:"🌱",prompt:"partes de la planta y sus funciones, qué necesitan para vivir y la fotosíntesis explicada muy fácil"+G3,fallback:function(){return P([
  ["¿Qué parte de la planta toma el agua del suelo?",["La raíz","La flor","El fruto"],"🌱"],["¿Qué parte sostiene a la planta y lleva el agua hacia arriba?",["El tallo","La semilla","La hoja"],"🌿"],["Las hojas fabrican el alimento de la planta usando…",["La luz del sol","La luz de la Luna","La tierra seca"],"☀️"],
  ["De la semilla nace…",["Una nueva planta","Un fruto ya maduro","Una abeja"],"🌰"],["Las plantas necesitan para vivir…",["Agua, luz y aire","Solo agua","Solo sombra"],"💧"],["¿Dónde están las semillas del mango?",["En el fruto","En la raíz","En el tallo"],"🥭"],["Las plantas le dan a los animales…",["Oxígeno y alimento","Solo sombra","Carne y leche"],"🌳"]]);}};
 KID_TOPICS.materia3={name:"Estados de la materia",emoji:"🧊",prompt:"estados de la materia (sólido, líquido, gaseoso) y cambios con el calor (derretir, evaporar, congelar)"+G3,fallback:function(){return P([
  ["El hielo es agua en estado…",["Sólido","Líquido","Gaseoso"],"🧊"],["El vapor de la olla es agua en estado…",["Gaseoso","Sólido","Líquido"],"♨️"],["El jugo es un…",["Líquido","Sólido","Gas"],"🧃"],
  ["Si calentamos hielo, el hielo…",["se derrite","se congela","se endurece más"],"🔥"],["Si metemos agua al congelador, el agua…",["se congela","se evapora","se derrite"],"❄️"],["¿Cuál tiene forma propia?",["Una piedra","El jugo","El aire"],"🪨"],["Pasas agua de un vaso a un plato. ¿Qué forma toma?",["La del plato","Sigue con la del vaso","La de una bola"],"🥛"]]);}};
 KID_TOPICS.ecosis={name:"Ecosistemas y cadenas alimentarias",emoji:"🦁",prompt:"ecosistemas (selva, desierto, mar, páramo), cadenas alimentarias, herbívoros, carnívoros y omnívoros"+G3,fallback:function(){return P([
  ["Un animal que solo come plantas es…",["Herbívoro","Carnívoro","Omnívoro"],"🐄"],["El león come otros animales: es…",["Carnívoro","Herbívoro","Omnívoro"],"🦁"],["En una cadena alimentaria, ¿quién va primero?",["La planta","El águila","El zorro"],"🌾"],
  ["El páramo colombiano es importante porque…",["Guarda agua para los ríos","Es un desierto de arena","No tiene plantas"],"⛰️"],["El oso que come frutas y peces es…",["Omnívoro","Herbívoro","Carnívoro"],"🐻"],["¿Qué animal vive en el ecosistema marino?",["El delfín","El camello","La vaca"],"🐬"],["¿Cómo es la selva?",["Con muchos árboles y lluvia","Con nieve todo el año","Seca y con pocas plantas"],"🌴"]]);}};
 KID_TOPICS.solar3={name:"El sistema solar",emoji:"☀️",prompt:"el sistema solar: el Sol, los 8 planetas, la Luna, día y noche (rotación) y el año (traslación)"+G3,fallback:function(){return P([
  ["¿Cuál es la estrella de nuestro sistema solar?",["El Sol","La Luna","Marte"],"☀️"],["¿Cuántos planetas tiene el sistema solar?",["8","5","12"],"🪐"],["El día y la noche pasan porque la Tierra…",["Gira sobre sí misma (rotación)","Da la vuelta al Sol (traslación)","Se acerca a la Luna"],"🌗"],
  ["La Tierra le da la vuelta al Sol en…",["Un año","Un día","Una semana"],"🌍"],["El planeta más grande es…",["Júpiter","Mercurio","La Tierra"],"🟠"],["La Luna es…",["El satélite de la Tierra","Un planeta","Una estrella"],"🌙"],["El planeta rojo es…",["Marte","Venus","Saturno"],"🔴"]]);}};
 /* ---------- sociales ---------- */
 KID_TOPICS.colombia3={name:"Regiones de Colombia",emoji:"🇨🇴",prompt:"las regiones naturales de Colombia (Andina, Caribe, Pacífica, Orinoquía, Amazonía, Insular), sus paisajes, ríos y costumbres"+G3,fallback:function(){return P([
  ["¿Cuántas regiones naturales tiene Colombia?",["6","3","10"],"🗺️"],["La región con montañas y donde está Bogotá es la…",["Andina","Amazonía","Insular"],"⛰️"],["San Andrés y Providencia forman la región…",["Insular","Andina","Orinoquía"],"🏝️"],
  ["La región de los llanos, con el joropo, es la…",["Orinoquía","Pacífica","Caribe"],"🐎"],["La región de la gran selva es la…",["Amazonía","Caribe","Andina"],"🌳"],["¿Qué río cruza a Colombia de sur a norte y llega al mar Caribe?",["Magdalena","Amazonas","Orinoco"],"🌊"],["Cartagena y Santa Marta están en la región…",["Caribe","Amazonía","Orinoquía"],"🏖️"]]);}};
 KID_TOPICS.orient={name:"Puntos cardinales y mapas",emoji:"🧭",prompt:"puntos cardinales, el sol para orientarse, la brújula, planos y mapas sencillos"+G3,fallback:function(){return P([
  ["Los cuatro puntos cardinales son…",["Norte, Sur, Oriente y Occidente","Arriba, abajo, izquierda y derecha","Día, noche, sol y luna"],"🧭"],["El sol sale por el…",["Oriente (Este)","Occidente (Oeste)","Norte"],"🌅"],["El sol se oculta por el…",["Occidente (Oeste)","Oriente (Este)","Sur"],"🌇"],
  ["¿Qué instrumento señala siempre el norte?",["La brújula","El termómetro","El reloj"],"🧭"],["Un dibujo de tu salón visto desde arriba es un…",["Plano","Retrato","Paisaje"],"🏫"],["En un mapa, los ríos se pintan de color…",["Azul","Rojo","Negro"],"🗺️"]]);}};
 KID_TOPICS.municipio={name:"Municipio y gobierno escolar",emoji:"🏛️",prompt:"el municipio, el departamento, el alcalde y el gobernador, y el gobierno escolar (personero, representante) de forma sencilla"+G3,fallback:function(){return P([
  ["¿Quién gobierna un municipio?",["El alcalde","El gobernador","El presidente"],"🏛️"],["¿Quién gobierna un departamento?",["El gobernador","El alcalde","El rector"],"🗺️"],["¿Quién gobierna todo el país?",["El presidente","El alcalde","El personero"],"🇨🇴"],
  ["En el colegio, el estudiante que defiende los derechos de los estudiantes es el…",["Personero","Rector","Coordinador"],"🗳️"],["¿Cómo se llaman las 32 partes en que se divide Colombia?",["Departamentos","Países","Barrios"],"📍"],["¿Cómo se elige al personero del colegio?",["Los estudiantes votan","Lo escoge el alcalde","Gana el más alto"],"✅"]]);}};
 KID_TOPICS.simbolos={name:"Símbolos patrios y derechos",emoji:"🎌",prompt:"símbolos patrios de Colombia (bandera, escudo, himno) y derechos y deberes de los niños"+G3,fallback:function(){return P([
  ["Los colores de la bandera de Colombia son…",["Amarillo, azul y rojo","Verde, blanco y rojo","Azul y blanco"],"🇨🇴"],["Los símbolos patrios son…",["La bandera, el escudo y el himno","El mapa, los ríos y las montañas","La cumbia, el café y la ruana"],"🎌"],["El ave que aparece en el escudo de Colombia es…",["El cóndor","El loro","La paloma"],"🦅"],
  ["¿Cuál es un derecho de los niños?",["Estudiar y jugar","Trabajar en una fábrica","Faltar a clase cuando quieran"],"🧒"],["¿Cuál es un deber de los niños?",["Respetar a los demás","Tener muchos juguetes","Ganar todos los juegos"],"🤝"],["¿Qué hacemos cuando suena el himno nacional?",["Nos ponemos de pie con respeto","Seguimos conversando","Nos sentamos a comer"],"🎶"]]);}};
 /* ---------- inglés ---------- */
 const EN3={family:[["mother","mamá","👩"],["father","papá","👨"],["sister","hermana","👧"],["brother","hermano","👦"],["grandmother","abuela","👵"],["grandfather","abuelo","👴"],["uncle","tío","🧔"],["aunt","tía","👩‍🦱"],["cousin","primo o prima","🧒"]],
  school:[["pencil","lápiz","✏️"],["eraser","borrador","🧽"],["notebook","cuaderno","📓"],["ruler","regla","📏"],["backpack","maleta","🎒"],["scissors","tijeras","✂️"],["teacher","profesor","🧑‍🏫"],["board","tablero","🟩"],["glue","pegante","🧴"]],
  food:[["apple","manzana","🍎"],["bread","pan","🍞"],["cheese","queso","🧀"],["chicken","pollo","🍗"],["juice","jugo","🧃"],["rice","arroz","🍚"],["soup","sopa","🍲"],["egg","huevo","🥚"],["orange","naranja","🍊"]],
  actions:[["run","correr","🏃"],["jump","saltar","🦘"],["swim","nadar","🏊"],["read","leer","📖"],["write","escribir","✍️"],["sing","cantar","🎤"],["dance","bailar","💃"],["eat","comer","🍽️"],["sleep","dormir","😴"]],
  weather:[["sunny","soleado","☀️"],["rainy","lluvioso","🌧️"],["cloudy","nublado","☁️"],["windy","con viento","🌬️"],["hot","caliente","🥵"],["cold","frío","🥶"],["snowy","con nieve","❄️"]],
  clothes:[["shirt","camisa","👕"],["pants","pantalón","👖"],["shoes","zapatos","👟"],["dress","vestido","👗"],["hat","sombrero","👒"],["socks","medias","🧦"],["jacket","chaqueta","🧥"],["skirt","falda","👗"]]};
 const enQ=function(pool){const w=pick(pool),others=shuffled(pool.filter(function(x){return x!==w;})).slice(0,2);
  if(Math.random()<.5){const s=shuffled([w[1]].concat(others.map(function(x){return x[1];})));return{q:'¿Qué significa "'+w[0]+'"?',ops:s,a:s.indexOf(w[1]),word:w[0],pic:w[2],en:true};}
  const s=shuffled([w[0]].concat(others.map(function(x){return x[0];})));return{q:'¿Cómo se dice "'+w[1]+'" en inglés?',ops:s,a:s.indexOf(w[0]),word:w[0],pic:w[2],en:true};};
 [["en_family","Family (EN)","👨‍👩‍👧","family","la familia"],["en_school","School (EN)","🎒","school","objetos del colegio"],["en_food","Food (EN)","🍎","food","comida"],["en_actions","Actions (EN)","🏃","actions","verbos de acción (run, jump, swim…) y frases cortas como I can swim"],["en_weather","Weather (EN)","🌦️","weather","el clima (sunny, rainy, cloudy…) y How is the weather?"],["en_clothes","Clothes (EN)","👕","clothes","la ropa"]].forEach(function(d){
  KID_TOPICS[d[0]]={name:d[1],emoji:d[2],en:true,prompt:"vocabulario en inglés de "+d[4]+", para un niño de 3.º de primaria en Colombia que ya sabe colores, números y animales",fallback:function(){return enQ(EN3[d[3]]);}};});
})();

/* ---------- la ruta de 3.º ---------- */
const G3_PERIODS=[
 {nm:"Periodo 1",sub:"Números grandes",items:[
  {a:"🔢",t:"Números hasta 99.999",tk:["num5"]},{a:"🔢",t:"Sumas y restas de 4 cifras",tk:["sumas4"]},{a:"🔢",t:"Problemas de sumas y restas",ex:"problemas"},
  {a:"🪐",t:"Rescate galáctico: repaso de tablas",gx:[2,3,4,5,10]},{a:"📐",t:"Perímetro y área",tk:["perim"]},
  {a:"📚",t:"Sustantivos comunes y propios",tk:["sust3"]},{a:"📚",t:"Comprensión lectora",go:"screenReadComp()"},{a:"📚",t:"Tipos de texto",tk:["textos"]},
  {a:"🌎",t:"Vertebrados e invertebrados",tk:["anim3"]},{a:"🇬🇧",t:"Family and school",tk:["en_family","en_school"]}]},
 {nm:"Periodo 2",sub:"Multiplicar",items:[
  {a:"✖️",t:"Tablas de multiplicar",tk:["tablas"]},{a:"🪐",t:"Rescate galáctico: tablas del 6 al 9",gx:[6,7,8,9]},{a:"🔁",t:"Multiplicar por una cifra",tk:["multi1"]},
  {a:"⏱️",t:"Medidas y tiempo",tk:["medidas3"]},{a:"🕐",t:"La hora",go:"openWorld('reloj')"},
  {a:"📚",t:"Adjetivos",tk:["adj3"]},{a:"📚",t:"Verbos y tiempos",tk:["verbos3"]},{a:"📚",t:"Género y número",go:"screenGender()"},
  {a:"🌎",t:"Las plantas",tk:["plantas3"]},{a:"🇬🇧",t:"Food and actions",tk:["en_food","en_actions"]}]},
 {nm:"Periodo 3",sub:"Dividir y fracciones",items:[
  {a:"➗",t:"División exacta",tk:["divi"]},{a:"🍕",t:"Fracciones",tk:["fracc"]},{a:"🧠",t:"Problemas de multiplicar y dividir",tk:["prob3"]},
  {a:"📊",t:"Tablas y gráficas",tk:["diagramas"]},
  {a:"📚",t:"Agudas, graves y esdrújulas",tk:["acentos"]},{a:"📚",t:"Signos de puntuación",tk:["puntu"]},{a:"📚",t:"Sinónimos y antónimos",tk:["sinant"]},
  {a:"🌎",t:"Estados de la materia",tk:["materia3"]},{a:"🏛️",t:"Regiones de Colombia",tk:["colombia3"]},{a:"🇬🇧",t:"Weather and clothes",tk:["en_weather","en_clothes"]}]},
 {nm:"Periodo 4",sub:"Repaso y retos",items:[
  {a:"🔢",t:"Repaso: números y operaciones",tk:["num5","sumas4","tablas"]},{a:"🧠",t:"Retos de problemas",tk:["prob3","perim"]},{a:"💰",t:"El dinero",tk:["dinero"]},
  {a:"📚",t:"Narrar cuentos",tk:["narracion"]},{a:"📚",t:"Ortografía",tk:["ortografia"]},
  {a:"🌎",t:"Ecosistemas y cadenas alimentarias",tk:["ecosis"]},{a:"☀️",t:"El sistema solar",tk:["solar3"]},
  {a:"🧭",t:"Puntos cardinales y mapas",tk:["orient"]},{a:"🏛️",t:"Municipio, símbolos y derechos",tk:["municipio","simbolos"]},{a:"🇬🇧",t:"Phrases",tk:["en_phrases"]}]}];
if(typeof G_PERIODS!=="undefined")G_PERIODS[3]=G3_PERIODS;
