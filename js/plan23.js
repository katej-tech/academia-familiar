"use strict";
/* ============ PROGRAMA DE 2.º Y 3.º (contenido) ============ mismo formato que plan10.js; frases cortas y voz para todo. */
const MG_NK=["Sara","Tomás","Luna","Mateo","Emi","Juan","Valentina","Nico"];
/* ---- 2.º ---- */
mgT("a1",2,"MA",1,"🔢","Unidades, decenas y centenas",`
e:🍬 >> Un dulce es una unidad. Es lo más pequeño para contar.
e:🍬🍬 📦 🔟 >> Si juntas 10 dulces en una bolsa, tienes una decena.
f:10 decenas = 1 centena >> Y si juntas 10 bolsas, tienes 100 dulces: una centena.
f:345 = 300 + 40 + 5 >> En 345 hay 3 centenas, 4 decenas y 5 unidades.
t:El lugar importa >> El 3 está en el puesto de las centenas: son 3 grupos de cien, o sea 300. ¡El puesto lo cambia todo!`,"527 = 500 + 20 + 7. El 2 está en las decenas: son 2 decenas, o sea 20.");
MG_G.a1=[function(){const a=mgR(2,9),b=mgR(2,9),c=mgR(2,9),n=a*100+b*10+c;return mgN("Descomponer","¿Qué número es "+a+" centenas, "+b+" decenas y "+c+" unidades?",n,[a*100+c*10+b,b*100+a*10+c,a+b+c],a*100+" + "+b*10+" + "+c+" = "+n+".");},
 function(){const D=shuffled([2,3,4,5,6,7,8,9]).slice(0,3),i=mgR(0,2),n=D[0]*100+D[1]*10+D[2],P=["centenas","decenas","unidades"];return mgS("El puesto de cada cifra","En el número "+n+", ¿en qué puesto está el "+D[i]+"?","En las "+P[i],[0,1,2].filter(function(k){return k!==i;}).map(function(k){return["En las "+P[k],"Confundes los puestos: de derecha a izquierda van unidades, decenas y centenas"];}),n+" tiene "+D[0]+" centenas, "+D[1]+" decenas y "+D[2]+" unidades.");},
 function(){const D=shuffled([2,3,4,5,6,7,8,9]).slice(0,3),i=mgR(0,1),L=[D[0]*100,D[1]*10,D[2]],n=L[0]+L[1]+L[2],v=L[i],T=L.map(function(x,k){return k===i?"?":x;}).join(" + ");return mgN("Separar el número",n+" = "+T+". ¿Qué número falta?",v,[[D[i],"Das la cifra sola y falta mirar si son decenas o centenas"],[i?D[i]*100:D[i]*10,"Confundes las decenas con las centenas"],v+(i?10:100)],n+" = "+L.join(" + ")+".");},
 function(){const d=mgR(2,9);return mgN("Decenas y unidades","Tienes "+d+" bolsas con 10 canicas cada una. ¿Cuántas canicas tienes?",d*10,[[d+10,"Sumas en vez de contar de 10 en 10"],[d,"Cuentas las bolsas y no las canicas"],d*10+10],d+" decenas son "+d*10+" unidades.");},
 function(){const n=mgR(11,98)*10+9;return mgN("El que sigue","¿Qué número sigue después de "+n+"?",n+1,[n-1,n+10,n+2],"Se completa otra decena: "+n+" + 1 = "+(n+1)+".");}];
mgT("a2",2,"MA",1,"➕","Sumar llevando",`
f:27 + 15 >> Vamos a sumar 27 más 15. Empieza siempre por las unidades.
f:7 + 5 = 12 >> 7 más 5 da 12. Pero en las unidades solo cabe un número.
li:Escribe el 2¦Lleva 1 a las decenas >> Dejas el 2 y llevas una decena al otro lado.
f:1 + 2 + 1 = 4 >> Ahora las decenas: 2 más 1, más la que llevabas: 4.
f:27 + 15 = 42 >> ¡Listo! 42. No olvides sumar la que llevas.`,"38 + 26: 8 + 6 = 14, dejo 4 y llevo 1. 3 + 2 + 1 = 6. Resultado: 64.");
MG_G.a2=[function(){const u=mgR(4,9),v=mgR(11-u,9),a=mgR(1,4)*10+u,b=mgR(1,4)*10+v;return mgN("Sumar llevando","¿Cuánto es "+a+" + "+b+"?",a+b,[[a+b-10,"Olvidas sumar la decena que llevas"],a+b+1,[a+b+10,"Llevas una decena de más"]],u+" + "+v+" = "+(u+v)+": dejas "+(u+v-10)+" y llevas 1. Total "+(a+b)+".");},
 function(){const u=mgR(4,9),v=mgR(11-u,9),a=mgR(1,4)*10+u,b=mgR(1,4)*10+v,n=pick(MG_NK);return mgN("Problema",n+" tiene "+a+" láminas y le regalan "+b+" más. ¿Cuántas láminas tiene ahora?",a+b,[[Math.abs(a-b),"Restas cuando el problema pide sumar"],[a+b-10,"Olvidas sumar la decena que llevas"],a+b+1],"Le regalan, entonces tiene más: se suma. "+a+" + "+b+" = "+(a+b)+".");}];
mgT("a3",2,"MA",2,"➖","Restar prestando",`
f:42 − 17 >> Vamos a restar 42 menos 17. Empieza por las unidades.
e:2️⃣ 🤔 7️⃣ >> A 2 no le puedo quitar 7. ¿Qué hago? ¡Pido prestado!
li:El 4 presta 1 y queda en 3¦El 2 se vuelve 12 >> La decena de al lado me presta 10. El 4 queda en 3 y el 2 se vuelve 12.
f:12 − 7 = 5¦3 − 1 = 2 >> Ahora sí: 12 menos 7 da 5. Y 3 menos 1 da 2.
f:42 − 17 = 25 >> Quedan 25. Para revisar, suma 25 más 17 y te debe dar 42.`,"53 − 28: 13 − 8 = 5 y 4 − 2 = 2. Resultado: 25.");
MG_G.a3=[function(){const u=mgR(0,6),v=mgR(u+1,9),A=mgR(4,9),B=mgR(1,A-2),a=A*10+u,b=B*10+v;return mgN("Restar prestando","¿Cuánto es "+a+" − "+b+"?",a-b,[[a-b+10,"Olvidas quitar la decena que prestas"],[(A-B)*10+(v-u),"Restas el dígito menor del mayor en vez de pedir prestado"],a-b+1],"A "+u+" no le puedo quitar "+v+": pido prestado. "+(u+10)+" − "+v+" = "+(u+10-v)+". Total "+(a-b)+".");},
 function(){const u=mgR(0,6),v=mgR(u+1,9),A=mgR(4,9),a=A*10+u,b=mgR(1,A-2)*10+v,n=pick(MG_NK);return mgN("Problema",n+" tenía "+a+" canicas y perdió "+b+". ¿Cuántas le quedan?",a-b,[[a+b,"Sumas cuando el problema pide restar"],[a-b+10,"Olvidas quitar la decena que prestas"],a-b-1],"Perdió, entonces tiene menos: se resta. "+a+" − "+b+" = "+(a-b)+".");}];
mgT("a4",2,"MA",1,"✖️","Multiplicar es sumar repetido",`
arr:2,3,🍪 >> Hay 2 platos con 3 galletas cada uno. ¿Cuántas hay?
f:3 + 3 = 6 >> Puedes sumar: 3 más 3 son 6.
f:2 × 3 = 6 >> O decirlo más corto: 2 veces 3 es 6. ¡Eso es multiplicar!
f:3 × 2 = 2 × 3 >> Si cambias el orden, da lo mismo. Así te aprendes la mitad.
li:× 1: queda igual¦× 2: el doble¦× 10: agrega un cero >> Y hay trucos: por 1 queda igual, por 2 es el doble y por 10 se agrega un cero.`,"4 bolsas con 5 dulces: 5 + 5 + 5 + 5 = 20. Es lo mismo que 4 × 5 = 20.");
MG_G.a4=[function(){const a=mgR(2,5),b=pick([2,3,4,5,10]);return mgN("Grupos iguales","Hay "+a+" cajas y cada caja tiene "+b+" crayones. ¿Cuántos crayones hay en total?",a*b,[[a+b,"Sumas los dos números en vez de multiplicar"],a*b+b,a*b-1],a+" veces "+b+" es "+a*b+".");},
 function(){const a=mgR(2,9),b=pick([2,5,10,3]);return mgN("Tablas","¿Cuánto es "+a+" × "+b+"?",a*b,[a+b,a*b+a,a*b-b],"Suma "+a+" veces el "+b+": "+a*b+".");},
 function(){const a=mgR(3,5),b=mgR(2,6);return mgS("Suma repetida","¿Cuál es lo mismo que "+Array(a).fill(b).join(" + ")+"?",a+" × "+b,[a+" + "+b,(a+1)+" × "+b,b+" × "+b,a+" × "+(b+2)],"El "+b+" está repetido "+a+" veces.");}];
mgT("a5",2,"MA",4,"📊","Leer gráficas",`
bar:4,7,2|🍎,🍌,🍇 >> Esta gráfica muestra cuántos niños prefieren cada fruta.
bar:4,7,2|🍎,🍌,🍇 >> La barra más alta es la del banano: es la favorita.
f:7 − 4 = 3 >> ¿Cuántos niños más escogieron banano que manzana? Restamos: 3.
f:4 + 7 + 2 = 13 >> ¿Cuántos niños respondieron? Sumamos todas las barras: 13.
li:1. Lee el título¦2. Mira los nombres¦3. Compara las barras >> Siempre lee primero el título y los nombres.`,"Si hay 6 perros y 4 gatos, hay 6 − 4 = 2 perros más y 10 mascotas en total.");
MG_G.a5=[function(){const L=[["Perro","Gato","Pez","Ave"],["Rojo","Azul","Verde","Rosado"],["Fútbol","Baile","Natación","Ciclismo"]],l=pick(L),V=shuffled([2,3,5,6,8,9]).slice(0,4),t=mgR(0,3),f={t:"barras",nm:"Votos del salón",l:l,v:V},mx=V.indexOf(Math.max.apply(null,V)),mn=V.indexOf(Math.min.apply(null,V)),x={fig:f};
 if(t===0)return mgS("El más votado","¿Cuál tiene más votos?",l[mx],l,"Es la barra más alta: "+V[mx]+" votos.",x);if(t===1)return mgS("El menos votado","¿Cuál tiene menos votos?",l[mn],l,"Es la barra más baja: "+V[mn]+" votos.",x);
 const q=t===2?mgN("Comparar","¿Cuántos votos más tiene "+l[mx]+" que "+l[mn]+"?",V[mx]-V[mn],[V[mx]+V[mn],V[mx],V[mx]-V[mn]+1],V[mx]+" − "+V[mn]+" = "+(V[mx]-V[mn])+"."):mgN("Total","¿Cuántos votos hay en total?",V.reduce(function(a,b){return a+b;}),[Math.max.apply(null,V),V[0]+V[1],V.reduce(function(a,b){return a+b;})+2],"Se suman todas las barras: "+V.join(" + ")+".");q.fig=f;return q;}];
mgT("a6",2,"CN",1,"🌱","Seres vivos",`
e:🌳 🐶 🍄 🧒 >> Un árbol, un perro, un hongo y tú tienen algo en común: ¡están vivos!
li:Nacen¦Crecen¦Se reproducen¦Mueren >> Los seres vivos nacen, crecen, pueden tener hijos y mueren.
e:🪨 🚗 ☁️ >> Una piedra, un carro y una nube no están vivos. El carro se mueve, pero no crece ni come.
e:💧 ☀️ 🌬️ 🍎 >> Para vivir se necesita agua, aire, alimento y luz.
e:🌿 ☀️ 🍽️ >> Las plantas son especiales: fabrican su propio alimento con la luz del sol.`,"Una semilla seca parece una piedra, pero si le das agua, crece. ¡Está viva!",`
¿Cuál es un ser vivo?|El cactus|La piedra|El carro|La nube|El cactus nace, crece y se reproduce.
¿Por qué un carro no es un ser vivo?|No crece ni se alimenta|No tiene color ni forma|Se mueve muy rápido|Hace ruido y echa humo|Moverse no basta para estar vivo.
¿Qué usan las plantas para fabricar su alimento?|La luz del sol|El agua del mar|La luz de la Luna|El calor del fuego|Con luz, agua y aire hacen su comida.
¿Qué hacen todos los seres vivos?|Nacen y crecen|Vuelan o nadan|Hablan y cantan|Tienen patas|No todos vuelan ni hablan, pero todos nacen y crecen.
Tu planta está amarilla y la tierra está seca. ¿Qué necesita?|Agua|Una cobija|Música|Un juguete|El agua es una necesidad de los seres vivos.
¿Cuál NO está vivo?|El río|El pez|El hongo|La flor|En el río viven animales, pero el río no nace ni crece como ellos.
¿Qué le pasa a un gatito con el tiempo?|Crece y se vuelve gato|Se vuelve otra especie|Se queda igual siempre|Se vuelve una planta|Todos los seres vivos crecen y cambian.
Un robot baila y habla. ¿Está vivo?|No, porque no nace ni crece|Sí, porque se mueve|Sí, porque habla|Sí, porque tiene ojos|Moverse y hablar no basta para estar vivo.
¿De dónde nace una planta de fríjol?|De una semilla|De una piedra|De un árbol|De un huevo|La semilla guarda una planta pequeñita.
¿Cuál grupo tiene solo seres vivos?|Hormiga, pino y ballena|Pino, roca y ballena|Hormiga, mesa y río|Avión, perro y rosa|La roca, la mesa, el río y el avión no viven.`);
mgT("a7",2,"CN",2,"🐸","Los animales y su hogar",`
e:🐠 🌊 >> Cada animal vive donde encuentra comida y refugio. Ese lugar se llama hábitat.
vs:ACUÁTICOS: pez, pulpo¦TERRESTRES: perro, león >> Hay animales de agua y animales de tierra.
e:🐸 💧 🌿 >> La rana puede vivir en los dos. Cuando es bebé nada, y cuando crece salta en la tierra.
li:Herbívoro: come plantas¦Carnívoro: come animales¦Omnívoro: come de todo >> También se diferencian por lo que comen.
e:🐻‍❄️ ❄️ >> El oso polar tiene mucho pelo y grasa para el frío. ¡Su cuerpo está hecho para su casa!`,"El pato tiene membranas en las patas para nadar. La jirafa tiene cuello largo para alcanzar las hojas altas.",`
¿Qué es un hábitat?|El lugar donde vive un animal|La comida que come un animal|El sonido que hace un animal|El grupo de amigos de un animal|Allí encuentra alimento y refugio.
¿Qué come un animal herbívoro?|Plantas|Carne|Piedras|Arena|Como la vaca y el conejo.
¿Cuál es carnívoro?|El tigre|La vaca|El conejo|La oveja|El tigre come otros animales.
¿Por qué el oso polar aguanta el frío?|Tiene mucho pelo y grasa|Come hielo todos los días|Duerme cerca del fuego|Corre sin parar nunca|Su cuerpo está adaptado a su hábitat.
¿Dónde vive una rana adulta?|En la tierra y cerca del agua|En la arena seca del desierto|En el fondo del mar salado|En la nieve de la montaña|Es un anfibio.
El oso de anteojos come frutas, plantas y a veces carne. ¿Qué es?|Omnívoro|Herbívoro|Carnívoro|Una planta|Omnívoro es el que come de todo.
¿Para qué le sirven las patas de pato, como aletas?|Para nadar|Para trepar árboles|Para cavar túneles|Para agarrar ramas|Sus dedos unidos empujan el agua.
El insecto palo parece una ramita. ¿Para qué le ayuda?|Para esconderse|Para volar|Para respirar|Para dormir más|Así es más difícil que lo vean y se lo coman.
Talaron el bosque donde vivía el mono. ¿Qué perdió?|Su hogar y su comida|Sus patas y su cola|Su color y su voz|Su nombre y su edad|Sin hábitat, el animal no encuentra comida ni refugio.
¿Qué come un animal omnívoro?|Plantas y animales|Solo plantas|Solo animales|Solo agua|El oso y las personas somos omnívoros.`);
mgT("a8",2,"CN",2,"🫀","Mi cuerpo por dentro",`
e:🫀 >> El corazón es una bomba. Late todo el día y manda sangre a todo el cuerpo.
e:🫁 🌬️ >> Los pulmones se llenan de aire. De ahí sacas el oxígeno.
e:🧠 ⚡ >> El cerebro es el jefe: piensa, recuerda y le da órdenes a tu cuerpo.
e:🍎 ➡️ 💪 >> El estómago deshace la comida para darte energía.
e:🦴 💪 >> Los huesos te sostienen y los músculos te mueven. ¡Trabajan en equipo!`,"Cuando corres, tu corazón late más rápido porque tus músculos piden más oxígeno.",`
¿Qué hace el corazón?|Bombea la sangre|Piensa|Deshace la comida|Respira|Late sin parar para mover la sangre.
¿Con qué órgano respiramos?|Los pulmones|El estómago|El corazón|Los huesos|Se llenan de aire cuando inhalas.
¿Qué órgano da las órdenes?|El cerebro|El estómago|El pulmón|La piel|Controla lo que haces, sientes y recuerdas.
¿Para qué sirven los huesos?|Para sostener el cuerpo|Para digerir la comida|Para respirar el aire|Para mover la sangre|Sin huesos no podrías estar de pie.
¿Por qué late más rápido el corazón cuando corres?|El cuerpo necesita más oxígeno|El cuerpo necesita dormir|El corazón se asusta al correr|El estómago pide más comida|La sangre lleva el oxígeno a los músculos.
¿Qué ayuda a cuidar tus huesos?|Tomar leche y hacer ejercicio|Dormir muy poco|Comer solo dulces|Ver televisión todo el día|El calcio y el movimiento los hacen fuertes.
¿Con qué órgano recuerdas lo que estudiaste?|El cerebro|Los pulmones|El estómago|Los músculos|En el cerebro se guardan los recuerdos.
¿Qué hacen los pulmones?|Toman el aire|Muelen la comida|Mueven los huesos|Limpian los dientes|De ahí el oxígeno pasa a la sangre.
Doblas el brazo. ¿Quién hace la fuerza?|Los músculos|Las uñas|El pelo|Los pulmones|Los músculos jalan los huesos.
¿Dónde empieza el viaje de la comida?|En la boca|En el estómago|En el corazón|En el intestino|Los dientes y la saliva empiezan el trabajo.`);
mgT("a9",2,"CN",3,"💧","El agua cambia",`
e:🧊 💧 ♨️ >> El agua puede ser hielo, agua líquida o vapor. ¡Es la misma agua!
f:Frío → sólido (hielo) >> Si la enfrías mucho, se congela y se vuelve sólida.
f:Calor → gas (vapor) >> Si la calientas mucho, se evapora y se va al aire.
e:☀️ 🌊 ☁️ 🌧️ >> El sol calienta el mar, el agua sube, forma nubes y cae como lluvia. Es el ciclo del agua.
e:🚿 ⏱️ >> El agua limpia es poca. Cierra la llave mientras te cepillas.`,"Una paleta al sol se derrite: pasa de sólido a líquido.",`
¿Qué es el hielo?|Agua en estado sólido|Un tipo de piedra|Agua en gas|Sal|Es agua muy fría.
¿Qué pasa cuando el agua hierve?|Se convierte en vapor|Se convierte en hielo|Se convierte en sal|Se queda igual siempre|Con calor pasa de líquido a gas.
¿Qué hace que el agua del mar suba al cielo?|El calor del sol|El viento frío|Los peces|La Luna|La evapora.
¿De qué están hechas las nubes?|De gotitas de agua|De humo de fábricas|De algodón muy suave|De polvo de estrellas|El vapor se enfría y forma gotitas.
Dejas una paleta al sol. ¿Qué cambio ocurre?|De sólido a líquido|De líquido a sólido|De gas a sólido|Ninguno|El calor la derrite.
¿Cómo se ahorra agua?|Cerrando la llave al cepillarse|Dejando la llave abierta|Lavando el carro todos los días|Regando cuando llueve|Cada minuto con la llave abierta se van varios litros.
Te bañas con agua caliente y el espejo se llena de gotitas. ¿De dónde salieron?|Del vapor que se enfrió|De adentro del espejo|De la lluvia de afuera|Del jabón derretido|El vapor toca el espejo frío y se vuelve agua.
¿Qué pasa si metes agua al congelador?|Se vuelve hielo|Se vuelve vapor|Desaparece|Se vuelve sal|El frío vuelve sólida el agua.
La ropa mojada se seca al sol. ¿A dónde fue el agua?|Al aire, como vapor|Al centro de la ropa|Al suelo, como hielo|Al Sol, volando|El calor evapora el agua.
Llovió y corre agua por la montaña. ¿A dónde llega al final?|Al río y al mar|A la Luna|Al volcán|A las nubes de una vez|Luego se evapora y todo vuelve a empezar.`);
mgT("a10",2,"SC",1,"🏘️","Mi comunidad y las normas",`
e:👨‍👩‍👧 🏫 🏘️ >> Vives en varios grupos: tu familia, tu colegio y tu barrio. Eso es una comunidad.
e:🚦 🤝 >> Para vivir bien juntos hay normas: esperar el turno, respetar y no hacer daño.
vs:DERECHO: algo que mereces¦DEBER: algo que te toca hacer >> Tienes derecho a estudiar. Y tienes el deber de hacer tus tareas.
e:👩‍🚒 👮 👩‍⚕️ 🧑‍🌾 >> Cada persona ayuda con su trabajo: bomberos, médicos, campesinos y muchos más.
e:💬 😌 >> Si hay un problema, lo mejor es hablar, escuchar y buscar un acuerdo.`,"Dos niños quieren el mismo balón. Acuerdan jugar por turnos: resolvieron el conflicto hablando.",`
¿Para qué sirven las normas?|Para convivir mejor|Para jugar más rápido|Para ganar siempre|Para castigar|Ayudan a que todos estemos bien.
¿Cuál es un derecho de los niños?|Estudiar|Conducir un carro|Trabajar|Faltar a clase|Todos los niños tienen derecho a la educación.
¿Cuál es un deber en el salón?|Escuchar cuando otro habla|Gritar|Correr entre las sillas|Usar las cosas de otros sin permiso|Es respeto por los demás.
¿Quién apaga los incendios?|Los bomberos|Los panaderos|Los músicos|Los pintores|También hacen rescates.
Un compañero empuja a otro en la fila. ¿Qué es mejor hacer?|Hablar y buscar a un adulto|Empujarlo más fuerte que él|Reírse del que se cayó|Irse sin decirle a nadie|Se resuelve con palabras y con ayuda.
¿Quién siembra la comida que llega a la mesa?|El campesino|El bombero|El piloto|El cantante|Gracias al campo comemos.
En la biblioteca, ¿qué norma ayuda a todos?|Hablar en voz baja|Correr entre las mesas|Rayar los libros|Comer sobre los cuentos|Así los demás pueden leer.
Se dañó un tubo y sale agua en la calle. ¿Quién ayuda?|El plomero|El panadero|El cartero|El dentista|Cada oficio ayuda a la comunidad.
Rompiste sin querer el vaso de un amigo. ¿Qué haces?|Digo la verdad y ayudo|Lo escondo rápido|Culpo a otro niño|Me voy sin hablar|Decir la verdad y reparar arregla las cosas.
El semáforo está en rojo para los carros. ¿Qué hacen?|Se detienen|Van más rápido|Pitan y pasan|Dan la vuelta|El rojo protege a quienes cruzan.`);
mgT("a11",2,"SC",2,"🌾","El campo y la ciudad",`
e:🌾 🐄 🏡 >> En el campo hay cultivos, animales y mucho espacio.
e:🏙️ 🚌 🏪 >> En la ciudad hay edificios, buses y muchos almacenes.
e:🥔 🚚 🛒 >> El campo le manda comida a la ciudad.
e:👕 🔧 🚚 >> Y la ciudad le manda ropa, herramientas y máquinas al campo. ¡Se necesitan!
vs:RURAL: el campo¦URBANO: la ciudad >> Al campo se le dice zona rural. A la ciudad, zona urbana.`,"El huevo de tu desayuno salió de una finca, viajó en camión y llegó a la tienda.",`
¿Cómo se llama la zona del campo?|Rural|Urbana|Marina|Industrial|Urbana es la ciudad.
¿Qué se ve más en la ciudad que en el campo?|Edificios y buses|Cultivos y vacas|Bosques y ríos|Gallinas y huertas|Viven muchas personas juntas.
¿De dónde viene la papa?|De un cultivo en el campo|De una fábrica de carros|Del mar|De un árbol|La siembran los campesinos.
¿Por qué se necesitan el campo y la ciudad?|Intercambian productos|Son lugares iguales|Compiten por ganar|No tienen caminos|Uno manda alimentos y la otra, máquinas y servicios.
¿Qué trabajo es del campo?|Ordeñar vacas|Manejar el metro|Vender en un centro comercial|Pilotar un avión|Es una labor de la finca.
¿Qué es producir?|Hacer o cultivar algo|Comprar algo en la tienda|Guardar algo en un cajón|Botar algo a la basura|El campesino produce alimentos.
¿Quién siembra la papa que comes?|El campesino|El piloto|El dentista|El bombero|Los campesinos producen los alimentos.
¿De dónde sale la leche?|De la vaca|De la nevera|De la tienda|De la caja|La tienda la vende, pero la vaca la produce.
¿Cuál es el orden correcto?|Sembrar, cosechar y vender|Vender, sembrar y cosechar|Cosechar, vender y sembrar|Vender, cosechar y sembrar|Primero se siembra y al final se vende.
¿Cuál transporte ves más en una ciudad grande?|El bus|El tractor|La canoa|El caballo|En la ciudad mucha gente se mueve en bus.`);
mgT("a12",2,"SC",3,"🇨🇴","Colombia: símbolos y pueblos",`
e:🇨🇴 >> Nuestra bandera tiene amarillo, azul y rojo. El amarillo ocupa la mitad.
e:🦅 🌺 🌴 >> El cóndor es el ave nacional, la orquídea es la flor y la palma de cera es el árbol.
e:🎶 📜 >> El himno se canta de pie y con respeto.
e:🏹 🪘 👒 >> Aquí vivimos indígenas, afrocolombianos, raizales, gitanos y mestizos. Todos somos Colombia.
e:🗣️ 💛 >> Además del español, en Colombia se hablan decenas de lenguas indígenas.`,"El sombrero vueltiao nació con el pueblo zenú, un pueblo indígena de la región Caribe.",`
¿Qué color ocupa la mitad de la bandera de Colombia?|El amarillo|El azul|El rojo|El verde|Arriba y más ancho que los otros.
¿Cuál es el ave nacional?|El cóndor|El loro|El pato|La gallina|Vive en lo alto de los Andes.
¿Cuál es el árbol nacional?|La palma de cera|El pino verde|El árbol de mango|El cactus gigante|Es la palma más alta del mundo.
¿Cuál es la flor nacional?|La orquídea|La rosa|El girasol|La margarita|Su nombre científico es Cattleya trianae.
¿Quiénes vivían aquí antes de los españoles?|Los pueblos indígenas|Los piratas del mar|Los reyes de España|Los romanos antiguos|Como los muiscas, los taironas y los zenúes.
¿Qué debemos hacer con las costumbres de otros pueblos?|Conocerlas y respetarlas|Burlarnos un poquito|Prohibirlas en la escuela|Cambiarlas por las nuestras|La diversidad es una riqueza.
¿Cuál es la flor nacional de Colombia?|La orquídea|El girasol|La rosa roja|La margarita|Colombia tiene miles de especies de orquídeas.
¿Qué color ocupa más espacio en la bandera?|El amarillo|El azul|El rojo|El verde|El amarillo ocupa la mitad de arriba.
¿Cuál es la capital de Colombia?|Bogotá|Medellín|Cali|Cartagena|En Bogotá está el Gobierno nacional.
¿Qué ave está en el escudo de Colombia?|El cóndor|El loro|La gallina|El colibrí|El cóndor vuela sobre los Andes.`);
/* ---- 3.º ---- */
mgT("c1",3,"MA",1,"✖️","Tablas y multiplicación",`
f:7 × 8 = ? >> Las tablas son un superpoder: te ahorran sumas larguísimas.
f:7 × 8 = 7 × 4 × 2 = 56 >> Si olvidas una, pártela: 7 por 4 es 28, y el doble es 56.
f:9 × 6 = 60 − 6 = 54 >> Truco del 9: multiplica por 10 y quita una vez el número.
f:23 × 4 = 80 + 12 >> Con números grandes, parte en decenas y unidades: 20 por 4 y 3 por 4.
f:23 × 4 = 92 >> Suma las dos partes y listo: 92.`,"36 × 3 = 30 × 3 + 6 × 3 = 90 + 18 = 108.");
MG_G.c1=[function(){const a=mgR(3,9),b=mgR(3,9);return mgN("Tablas","¿Cuánto es "+a+" × "+b+"?",a*b,[a*b+a,a*b-b,a+b],a+" × "+b+" = "+a*b+".");},
 function(){const a=mgR(12,49),b=mgR(2,6),d=Math.floor(a/10)*10,u=a%10;return mgN("Por una cifra","¿Cuánto es "+a+" × "+b+"?",a*b,[a*b+10,[d*b+u,"Multiplicas las decenas, pero olvidas multiplicar las unidades"],a*b-b],d+" × "+b+" = "+d*b+" y "+u+" × "+b+" = "+u*b+". Suman "+a*b+".");},
 function(){const a=mgR(3,9),b=mgR(4,9),n=pick(MG_NK);return mgN("Problema",n+" lee "+a+" páginas cada día. ¿Cuántas lee en "+b+" días?",a*b,[[a+b,"Sumas en vez de multiplicar"],a*b+a,a*b-1],"Es "+a+" repetido "+b+" veces: "+a*b+".");}];
mgT("c2",3,"MA",2,"➗","Dividir es repartir",`
arr:2,3,🍫 >> Dividir es repartir en partes iguales. 6 chocolates entre 2 niños: 3 para cada uno.
f:6 ÷ 2 = 3 >> Se escribe así: 6 dividido entre 2 es 3.
f:¿24 ÷ 6? → 6 × 4 = 24 >> El truco: busca en las tablas. ¿6 por cuánto da 24? Por 4.
f:17 ÷ 5 = 3 y sobran 2 >> A veces sobra algo. Eso se llama residuo.
f:3 × 5 + 2 = 17 >> Para revisar, multiplica y suma lo que sobró.`,"29 ÷ 4: 4 × 7 = 28. Da 7 y sobra 1.");
MG_G.c2=[function(){const b=mgR(2,9),q=mgR(2,9);return mgN("División exacta","¿Cuánto es "+b*q+" ÷ "+b+"?",q,[q+1,b,q-1],b+" × "+q+" = "+b*q+".");},
 function(){const b=mgR(2,6),q=mgR(3,9),n=pick(MG_NK);return mgN("Repartir",n+" reparte "+b*q+" dulces entre "+b+" amigos por igual. ¿Cuántos recibe cada uno?",q,[b*q-b,q+2,b],b*q+" ÷ "+b+" = "+q+".");},
 function(){const b=mgR(3,7),q=mgR(2,8),r=mgR(1,b-1);return mgN("Residuo","Repartes "+(b*q+r)+" fichas en "+b+" bolsas iguales. ¿Cuántas sobran?",r,[q,0,b],b+" × "+q+" = "+b*q+". Sobran "+r+".");}];
mgT("c3",3,"MA",3,"🍕","Fracciones",`
e:🍕 ✂️ >> Una pizza partida en 4 pedazos iguales. Cada pedazo es un cuarto.
f:3/4 >> Si comes 3 de los 4 pedazos, comiste tres cuartos.
li:Arriba: los que tomas¦Abajo: en cuántos partiste >> El número de abajo dice en cuántas partes. El de arriba, cuántas tomas.
f:1/2 > 1/4 >> Sorpresa: un medio es más que un cuarto. Si partes en más, cada pedazo es más pequeño.
f:1/2 = 2/4 >> Y dos cuartos es lo mismo que un medio.`,"Un chocolate de 8 cuadritos: si comes 2, comiste 2/8, que es lo mismo que 1/4.");
MG_G.c3=[function(){const d=pick([3,4,5,6,8]),n=mgR(1,d-1);return mgS("Leer","Una pizza se parte en "+d+" pedazos iguales y te comes "+n+". ¿Qué fracción comiste?",n+"/"+d,[d+"/"+n,(d-n)+"/"+d,n+"/"+(d+1),"1/"+(d+2),(n+1)+"/"+d].filter(function(x){return x!==n+"/"+d;}),"Tomaste "+n+" de "+d+" partes.");},
 function(){const a=pick([2,3,4]),b=a+mgR(1,4);return mgS("Comparar","¿Cuál pedazo de la misma torta es más grande?","1/"+a,["1/"+b,"1/"+(b+1),"1/"+(b+3)],"Entre menos partes, más grande cada pedazo.");},
 function(){const d=pick([2,3,4,5]),u=mgR(2,6);return mgN("Fracción de una cantidad","¿Cuánto es 1/"+d+" de "+d*u+"?",u,[d*u-d,d,u+1],"Reparte "+d*u+" en "+d+" partes iguales: "+u+".");}];
mgT("c4",3,"MA",4,"📐","Perímetro y área",`
e:🏃 ⬛ >> Si caminas por todo el borde de una cancha, recorres su perímetro.
f:5 + 3 + 5 + 3 = 16 >> El perímetro se suma: todos los lados.
e:🟦🟦🟦 >> El área es lo que cabe adentro: cuántos cuadritos la cubren.
f:5 × 3 = 15 cuadritos >> En un rectángulo multiplicas largo por ancho.
vs:PERÍMETRO: una cerca¦ÁREA: un tapete >> Piensa así: la cerca va por el borde, el tapete cubre adentro.`,"Un cuarto de 4 m por 3 m: perímetro 14 m, área 12 metros cuadrados.");
MG_G.c4=[function(){const a=mgR(4,12),b=mgR(2,a-1);return mgN("Perímetro","Un rectángulo mide "+a+" m de largo y "+b+" m de ancho. ¿Cuál es su perímetro?",2*(a+b),[a+b,a*b,2*a+b],a+" + "+b+" + "+a+" + "+b+" = "+2*(a+b)+" m.","m");},
 function(){const a=mgR(3,10),b=mgR(2,8);return mgN("Área","Un piso mide "+a+" metros de largo y "+b+" metros de ancho. ¿Cuántas baldosas cuadradas de 1 metro de lado lo cubren?",a*b,[2*(a+b),a+b,a*b+a],a+" × "+b+" = "+a*b+".");},
 function(){const x=pick([["poner una cerca alrededor de la finca",1],["cubrir el piso con un tapete",0],["pegar una cinta en el borde de un cuadro",1],["pintar toda una pared",0]]);return mgS("¿Cuál uso?","Quieres "+x[0]+". ¿Qué debes calcular?",x[1]?"El perímetro":"El área",["El perímetro","El área","El peso","La altura"],x[1]?"Va por el borde.":"Cubre todo lo de adentro.");}];
mgT("c5",3,"MA",4,"🎲","Datos y azar",`
bar:6,9,4|Lun,Mar,Mié >> Los datos se organizan en tablas y gráficas para entenderlos rápido.
f:6 + 9 + 4 = 19 >> Puedes sumar para saber el total, o restar para comparar.
li:Seguro: siempre pasa¦Posible: puede pasar¦Imposible: nunca pasa >> Y hay cosas seguras, posibles e imposibles.
e:🔴🔴🔴 🔵 >> En una bolsa con 3 rojas y 1 azul, es más probable sacar una roja.
e:🎲 >> En un dado, todos los números tienen la misma posibilidad.`,"Sacar un 7 con un dado normal es imposible: solo llega hasta 6.");
MG_G.c5=[MG_G.a5[0],function(){const a=mgR(4,8),b=mgR(1,3);return mgS("Más probable","En una bolsa hay "+a+" bolas rojas y "+b+" azules. Sin mirar, ¿qué es más probable?","Sacar una roja",["Sacar una azul","Es igual","Sacar una verde"],"Hay más rojas que azules.");},
 function(){const x=pick([["Lanzas un dado y sale 7","Imposible"],["Después del lunes sigue el martes","Seguro"],["Mañana llueve","Posible"],["Lanzas una moneda y cae sello","Posible"],["Sacas una bola verde de una bolsa que solo tiene bolas verdes","Seguro"],["Sacas una bola roja de una bolsa con bolas rojas y azules","Posible"],["Sacas una bola negra de una bolsa que solo tiene bolas blancas","Imposible"]]);return mgS("Seguro, posible o imposible","«"+x[0]+"». ¿Eso es seguro, posible o imposible?",x[1],["Seguro","Posible","Imposible"],"Seguro pasa siempre, posible puede pasar e imposible no pasa nunca.");}];
mgT("c6",3,"CN",1,"🌻","Las plantas trabajan",`
li:Raíz: toma agua¦Tallo: la lleva¦Hoja: hace el alimento¦Flor: forma semillas >> Cada parte de la planta tiene un trabajo.
e:☀️ 💧 🌬️ ➡️ 🍬 >> En las hojas ocurre la fotosíntesis: con sol, agua y aire hacen azúcar.
e:🌿 ➡️ 💨 >> Y de paso sueltan oxígeno, el que respiramos.
e:🐝 🌸 >> Las abejas llevan polen de flor en flor. Así nacen los frutos.
e:🍎 🌱 >> Dentro del fruto hay semillas. Y cada semilla puede ser una planta nueva.`,"Si tapas una hoja con papel negro varios días, se pone amarilla: sin luz no hay fotosíntesis.",`
¿Qué parte toma el agua del suelo?|La raíz|La flor|La hoja|El fruto|También sostiene la planta.
¿Dónde se hace la fotosíntesis?|En las hojas|En la raíz|En la semilla|En la tierra|Allí llega la luz.
¿Qué gas sueltan las plantas en la fotosíntesis?|Oxígeno|Humo|Helio|Vapor de gasolina|Es el que respiramos.
¿Qué hace el tallo?|Lleva agua y sostiene la planta|Atrae abejas con su olor|Toma el agua de la tierra|Guarda las semillas nuevas|Es como una tubería.
¿Cómo ayudan las abejas a las flores?|Llevan el polen|Les dan agua|Las tapan del sol|Se las comen|Gracias a eso se forman frutos y semillas.
¿Qué le pasa a una planta sin luz por mucho tiempo?|No puede hacer su alimento|Crece más verde y fuerte|Da más flores que antes|Toma alimento de otras plantas|Necesita luz para la fotosíntesis.
¿Qué hace la raíz?|Toma agua del suelo|Atrae a las abejas|Guarda las semillas|Recibe la luz del sol|También sostiene la planta en la tierra.
¿Por qué los árboles ayudan al aire del barrio?|Sueltan oxígeno|Fabrican viento|Lo hacen más pesado|Lo pintan de verde|Sus hojas hacen fotosíntesis y sueltan oxígeno.
Desaparecen las abejas. ¿Qué pasa con muchas plantas?|Dan menos frutos|Crecen el doble|Dejan de necesitar agua|Cambian de lugar|Las abejas llevan el polen de flor en flor.
¿Dónde se forman las semillas de un mango?|Dentro del fruto|En la raíz|En la corteza|En las hojas|El fruto protege la semilla.`);
mgT("c7",3,"CN",2,"🐍","Cadenas alimentarias",`
e:🌿 ➡️ 🐛 ➡️ 🐸 ➡️ 🐍 >> La oruga come hoja, la rana come oruga y la serpiente come rana. Es una cadena.
li:Productor: la planta¦Consumidor: el que come¦Descomponedor: hongos y bacterias >> Todo empieza en la planta, que hace su alimento.
e:🍄 🍂 ➡️ 🌱 >> Los hongos deshacen lo que muere y alimentan la tierra.
e:🐸 ❌ 🦟🦟🦟 >> Si desaparecen las ranas, hay más mosquitos y las serpientes pasan hambre.
t:Todos importan >> Por eso cuidamos a todos, hasta a los que nos dan susto.`,"Pasto → conejo → zorro. Si no hay pasto, tampoco habrá conejos ni zorros.",`
¿Quién empieza casi todas las cadenas alimentarias?|Una planta|Un león|Un hongo|Una serpiente|Es la que fabrica alimento con el sol.
En «pasto → conejo → zorro», ¿quién come conejo?|El zorro|El pasto|El conejo|Nadie|La flecha va hacia el que come.
¿Qué hacen los hongos en la naturaleza?|Descomponen lo que muere|Fabrican alimento con luz|Cazan animales pequeños|Llevan el polen a las flores|Devuelven nutrientes al suelo.
Si desaparecen las ranas, ¿qué pasa con los mosquitos?|Aumentan|Desaparecen|Se vuelven ranas|No cambia nada|Nadie se los come.
¿Qué es un consumidor?|Un ser que come a otros seres|Un ser que hace su alimento|La luz que llega del sol|El agua que toma la planta|Puede ser herbívoro, carnívoro u omnívoro.
¿Cuál cadena está bien ordenada?|Hoja → oruga → pájaro|Pájaro → oruga → hoja|Oruga → hoja → pájaro|Hoja → pájaro → oruga|Primero la planta, luego quien la come.
Pasto → conejo → zorro. ¿Quién es el productor?|El pasto|El conejo|El zorro|Ninguno|El pasto fabrica su alimento con la luz.
Pasto → saltamontes → rana → serpiente. Si no hay ranas, ¿qué aumenta?|Los saltamontes|Las serpientes|El pasto|Nada cambia|Nadie se come los saltamontes, y a la serpiente le falta comida.
¿Qué animal es herbívoro?|La vaca|El león|El águila|El tiburón|Se alimenta solo de plantas.
¿De dónde sale la energía de casi todas las cadenas?|Del Sol|De la Luna|Del viento|De las rocas|Las plantas la atrapan y la pasan a los demás.`);
mgT("c8",3,"CN",3,"🧱","Materia y mezclas",`
e:🪨 💧 🎈 >> Todo lo que ocupa espacio es materia: sólidos, líquidos y gases.
li:Sólido: tiene forma propia¦Líquido: toma la del vaso¦Gas: ocupa todo el espacio >> Se diferencian por su forma.
e:🥗 🥣 >> Una mezcla une cosas distintas. En la ensalada las ves todas.
e:🧂 💧 >> En el agua con sal no la ves, pero está ahí: se disolvió.
li:Colar¦Usar un imán¦Evaporar >> Las mezclas se pueden separar: colando, con imán o evaporando el agua.`,"Arena con clavos: pasas un imán y salen los clavos.",`
¿Qué tiene forma propia?|Un sólido|Un líquido|Un gas|El aire|Como una piedra o un lápiz.
El jugo toma la forma del vaso porque es…|un líquido|un sólido|un gas|una planta|Los líquidos se adaptan al recipiente.
¿Cómo separas clavos de la arena?|Con un imán|Con azúcar|Soplando|Con una lupa|El hierro es atraído por el imán.
Echas sal al agua y no la ves. ¿Qué pasó?|Se disolvió|Desapareció|Se evaporó|Se congeló|Sigue ahí: el agua queda salada.
¿Cómo separas las pepas del jugo?|Colando|Con un imán|Congelando|Con un espejo|El colador deja pasar el líquido.
¿Cuál es una mezcla?|Una ensalada de frutas|Un lingote de oro|Un cubo de hielo puro|Una moneda de cobre|Une varias cosas que se pueden separar.
Juntas arroz, lentejas y maíz. ¿Qué hiciste?|Una mezcla|Un líquido|Un metal|Un gas|Cada material sigue siendo el mismo y se puede separar.
¿Cómo separas arena y agua?|Con un filtro|Con un imán|Con una lupa|Con una regla|El filtro deja pasar el agua y atrapa la arena.
Tienes agua con sal. ¿Cómo recuperas la sal?|Dejando evaporar el agua|Pasándola por un colador|Acercando un imán|Mirándola con una lupa|El agua se va al aire y la sal queda en el fondo.
Inflas un globo y el aire lo llena por todas partes. ¿Qué es el aire?|Un gas|Un sólido|Un líquido|Un metal|Los gases ocupan todo el espacio que tienen.`);
mgT("c9",3,"CN",4,"🪐","El sistema solar",`
e:☀️ 🪐 🌍 >> El Sol es una estrella. A su alrededor giran ocho planetas.
li:Mercurio, Venus¦Tierra, Marte¦Júpiter, Saturno¦Urano, Neptuno >> Los más cercanos son rocosos. Los más lejanos son gigantes.
e:🌍 🔄 🌞🌙 >> La Tierra gira sobre sí misma en 24 horas. Así hay día y noche.
e:🌍 ➡️ ☀️ 📅 >> Y tarda 365 días en darle la vuelta al Sol: un año.
e:🌕 🌍 >> La Luna gira alrededor de la Tierra y brilla porque refleja la luz del Sol.`,"Cuando en Colombia es de día, al otro lado del mundo es de noche.",`
¿Qué es el Sol?|Una estrella|Un planeta|Una luna|Un cometa|Tiene luz propia.
¿Por qué hay día y noche?|La Tierra gira sobre sí misma|El Sol se apaga por la noche|La Luna tapa al Sol cada día|Las nubes esconden al Sol|Una vuelta dura 24 horas.
¿Cuánto tarda la Tierra en dar la vuelta al Sol?|Un año|Un día|Un mes|Una hora|Son 365 días.
¿Cuál es el planeta más grande?|Júpiter|Marte|La Tierra|Mercurio|Es un gigante de gas.
¿Por qué brilla la Luna?|Refleja la luz del Sol|Tiene fuego por dentro|Es una estrella pequeña|Tiene luz propia y fría|No tiene luz propia.
¿Qué planeta está más cerca del Sol?|Mercurio|Neptuno|Saturno|Marte|Después sigue Venus.
Cumples años otra vez. ¿Qué hizo la Tierra en ese tiempo?|Dio una vuelta al Sol|Dio una vuelta a la Luna|Se acercó a Marte|Se quedó quieta|Una vuelta completa al Sol dura un año.
¿Qué planeta tiene los anillos más brillantes?|Saturno|Venus|Marte|Mercurio|Sus anillos son de hielo y roca.
¿Por qué en Neptuno hace tanto frío?|Está muy lejos del Sol|Es muy pequeño|No da vueltas|Está hecho de nieve|Le llega muy poca luz del Sol.
¿Qué gira alrededor de la Tierra?|La Luna|El Sol|Marte|Júpiter|La Luna es nuestro satélite natural.`);
mgT("c10",3,"SC",1,"🗺️","Las regiones de Colombia",`
li:Caribe¦Pacífica¦Andina¦Orinoquía¦Amazonía¦Insular >> Colombia tiene seis regiones naturales. ¡Vamos a viajar!
e:🏖️ 🎺 >> En el Caribe hay playas, calor y vallenato.
e:🌧️ 🐋 🌳 >> En el Pacífico llueve muchísimo y llegan las ballenas.
e:⛰️ 🌋 🏙️ >> En la Andina están las montañas y las ciudades más grandes.
e:🐎 🌾 🐆 🌳 >> En la Orinoquía hay llanos y caballos. En la Amazonía, la selva más grande del mundo.`,"Bogotá y Medellín están en la región Andina. San Andrés, en la Insular.",`
¿Cuántas regiones naturales tiene Colombia?|Seis|Dos|Diez|Una|Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular.
¿En qué región están las montañas más altas y Bogotá?|Andina|Insular|Orinoquía|Amazonía|La recorre la cordillera de los Andes.
¿Qué región es famosa por sus llanos?|La Orinoquía|La Pacífica|La Insular|La Andina|Allí se canta joropo.
¿Dónde está la isla de San Andrés?|En la región Insular|En la región Pacífica|En la región Andina|En la Amazonía|Insular quiere decir de islas.
¿Qué región tiene la selva más extensa?|La Amazonía|El Caribe|La Orinoquía|La Insular|Comparte la selva con Brasil, Perú y otros países.
¿A qué mar llegan las ballenas jorobadas cada año?|Al Pacífico|Al río Magdalena|A una laguna|Al llano|Vienen a tener sus crías.
¿En qué región está la selva más grande de Colombia?|Amazonía|Caribe|Insular|Andina|Allí está el río Amazonas.
Hay ganado, ríos y llanuras muy grandes. ¿Qué región es?|Orinoquía|Insular|Pacífica|Andina|También se conoce como los Llanos.
¿En qué región llueve muchísimo y hay ballenas?|Pacífica|Orinoquía|Andina|Amazonía|Las ballenas jorobadas llegan cada año a tener sus crías.
¿Qué región tiene las tres cordilleras?|Andina|Caribe|Amazonía|Insular|Allí están Bogotá y Medellín.`);
mgT("c11",3,"SC",2,"🧭","Mapas y relieve",`
e:🧭 >> La brújula apunta al norte. Con ella no te pierdes.
li:Norte: arriba¦Sur: abajo¦Oriente: derecha¦Occidente: izquierda >> En los mapas, el norte va arriba.
e:🌅 ➡️ 🌇 >> El Sol sale por el oriente y se oculta por el occidente.
e:⛰️ 🏞️ 🌋 >> El relieve son las formas del suelo: montañas, valles, llanuras y volcanes.
f:Convenciones = dibujos que explican >> Los dibujitos del mapa se llaman convenciones: te dicen qué es cada cosa.`,"Si el Sol sale frente a ti, estás mirando al oriente: el norte te queda a la izquierda.",`
¿Por dónde sale el Sol?|Por el oriente|Por el occidente|Por el norte|Por el sur|También se llama este.
En un mapa, ¿dónde suele estar el norte?|Arriba|Abajo|A la derecha|En el centro|El sur queda abajo.
¿Qué es una llanura?|Un terreno plano y extenso|Un terreno alto y con nieve|Un terreno rodeado de agua|Un terreno que echa lava|Como los Llanos Orientales.
¿Para qué sirven las convenciones de un mapa?|Para saber qué significa cada símbolo|Para saber qué hora es en cada país|Para que el mapa se vea más bonito|Para medir el peso de las montañas|Una línea azul, por ejemplo, es un río.
¿Qué instrumento señala el norte?|La brújula|El reloj|La regla|El termómetro|Su aguja es un imán.
¿Qué es un valle?|Un terreno bajo entre montañas|La punta de una montaña alta|Una montaña que echa lava|Un terreno rodeado de mar|Muchas ciudades se construyeron en valles.
El sol sale por el…|oriente|occidente|norte|sur|Y se oculta por el occidente.
Miras al norte. ¿Qué queda a tu espalda?|El sur|El oriente|El occidente|El norte|El sur es el punto opuesto al norte.
¿Qué dibuja un mapa?|Un lugar visto desde arriba|Un lugar visto de lado|El futuro de un lugar|Solo las casas de un lugar|Es como mirarlo desde un avión.
¿Qué es una isla?|Tierra rodeada de agua|Agua rodeada de tierra|Una montaña con nieve|Un campo plano y seco|El agua rodeada de tierra es un lago.`);
mgT("c12",3,"SC",3,"🏛️","¿Quién gobierna mi municipio?",`
e:🏘️ 🏛️ >> Un municipio tiene un alcalde o una alcaldesa. Lo eligen las personas votando.
li:Alcalde: municipio¦Gobernador: departamento¦Presidente: país >> Cada lugar tiene su autoridad.
f:32 departamentos + Bogotá >> Colombia tiene 32 departamentos y su capital es Bogotá.
e:💰 🏫 🛣️ 🏥 >> Con los impuestos que todos pagan se construyen colegios, vías y hospitales.
e:🗳️ 🧒 >> En tu colegio también votas: eliges personero y representante.`,"Se dañó el parque del barrio: los vecinos le escriben a la alcaldía.",`
¿Quién gobierna un municipio?|El alcalde o la alcaldesa|El presidente o la presidenta|El rector o la rectora|El gobernador o la gobernadora|Lo eligen los ciudadanos.
¿Quién gobierna un departamento?|El gobernador|El alcalde|El profesor|El juez|Cada departamento tiene uno.
¿Cuál es la capital de Colombia?|Bogotá|Medellín|Cali|Cartagena|Allí está la Casa de Nariño.
¿Cuántos departamentos tiene Colombia?|32|10|50|6|Seis son las regiones naturales.
¿Para qué se usan los impuestos?|Para colegios, vías y hospitales|Para comprar juguetes y dulces|Para la casa del alcalde|Para guardarlos en una caja|Son plata de todos para servicios de todos.
¿Cómo se elige al presidente?|Votando|Con una carrera|Por ser el mayor|Con un sorteo|Votan los mayores de 18 años.
¿Quién ayuda a hacer las normas del municipio?|El concejo municipal|El equipo de fútbol|La policía de tránsito|El rector del colegio|Los concejales discuten y votan los acuerdos.
¿Cómo se escoge al alcalde?|Con el voto de la gente|Con un sorteo|Lo escoge el alcalde anterior|Con un examen|Votan los ciudadanos mayores de 18 años.
Hay un hueco grande en tu calle. ¿A quién se le avisa?|A la alcaldía|Al hospital|A la biblioteca|Al museo|La alcaldía cuida las vías del municipio.
Muchos municipios juntos forman un…|departamento|barrio|continente|colegio|Colombia tiene 32 departamentos.`);
mgT("c13",3,"SC",4,"📜","Colombia se hace independiente",`
e:🏺 👑 🏹 >> Hace mucho, aquí vivían pueblos indígenas como los muiscas. Eran expertos en oro y cultivos.
e:⛵ 🇪🇸 >> En 1492 llegó Cristóbal Colón a América. Después, España gobernó estas tierras por unos 300 años.
e:🏺 💥 📅 >> El 20 de julio de 1810, una pelea por un florero encendió el grito de independencia.
e:⚔️ 🌉 >> El 7 de agosto de 1819, el ejército de Bolívar ganó la batalla de Boyacá.
e:👩 💪 >> También lucharon mujeres valientes, como Policarpa Salavarrieta.`,"Por eso el 20 de julio y el 7 de agosto son fiestas patrias.",`
¿Qué se celebra el 20 de julio?|El grito de independencia|La Navidad|La batalla de Boyacá|El Día del Idioma|Fue en 1810.
¿Quién dirigió el ejército en la batalla de Boyacá?|Simón Bolívar|Cristóbal Colón|El rey de España|Un muisca|Fue el 7 de agosto de 1819.
¿Quiénes vivían aquí antes de Colón?|Los pueblos indígenas|Los piratas del mar|Los reyes de España|Los romanos antiguos|Muiscas, taironas, zenúes y muchos más.
¿Qué objeto se recuerda en la pelea del 20 de julio?|Un florero|Una espada|Una corona|Un reloj|El florero de Llorente.
¿Quién fue Policarpa Salavarrieta?|Una mujer que ayudó a la independencia|Una reina que gobernó desde España|La primera presidenta de Colombia|Una pintora famosa de Boyacá|Llevaba mensajes secretos.
¿Qué quiere decir ser independientes?|Gobernarnos nosotros mismos|Vivir sin leyes ni normas|Obedecer al rey de España|No hablar con otros países|Ya no mandaba el rey de España.
¿Qué objeto se recuerda en la historia del 20 de julio de 1810?|Un florero|Una corona|Una espada|Una campana|El Florero de Llorente encendió la pelea en Bogotá.
¿Qué batalla se celebra el 7 de agosto?|La Batalla de Boyacá|La Batalla de Waterloo|La Batalla de Troya|La Batalla de Lepanto|Fue en 1819 y aseguró la independencia.
¿Quién dirigió el ejército libertador?|Simón Bolívar|Cristóbal Colón|El rey de España|Gonzalo Jiménez de Quesada|Lo llamaron el Libertador.
¿Qué pasó primero en la historia de Colombia?|Vivían aquí los pueblos indígenas|Llegó Cristóbal Colón|Fue el grito de independencia|Fue la Batalla de Boyacá|Vivían aquí miles de años antes.`);
