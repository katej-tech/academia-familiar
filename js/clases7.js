"use strict";
/* ============ CLASES COMPLETAS DE MATEMÁTICAS DE 2.º Y 3.º ============ a1–a4, a13–a17, a19, a20 y c1–c4. Mismo formato de clases.js.
   Pregunta con dibujo: ? pregunta|correcta|x|x|pista|@plano:4,2,🐶 · @hora:8,0 · @frac:3,4 · @forma:6 · @conj:A|B|a|ab|b
   Dibujos: dmt:3,4,5 (centenas, decenas y unidades) · vsum:27,15 · vres:42,17 (en columnas) · salt:3,4 (4 saltos de 3) · rep:17,5,🍬 (repartir) ·
   rect:5,3|p (borde) o |a (cuadritos) · regla:7 · cuer:cubo,esfera */
MG_L.a1=`
e:🍬 🍬 🍬 🤔 >> ¿Cómo cuento muchos? >> Tienes un montón de dulces. Si los cuentas de uno en uno, te demoras y te puedes perder. Es mejor hacer grupos de 10.
dmt:0,1,3 >> Unidades y decenas >> Un cubito solo es una unidad. Diez cubitos pegados forman una barra: una decena. Aquí hay 1 decena y 3 unidades. Es el 13.
? ¿Cuántas unidades hay en 4 decenas?|40|4|14|Cuenta de 10 en 10, cuatro veces.
dmt:1,0,0 >> La centena >> Si juntas 10 barras, formas una placa. Tiene 100 cubitos. Eso es una centena.
dmt:3,4,5 >> Un número de tres cifras >> Hay 3 placas, 4 barras y 5 cubitos. Son 3 centenas, 4 decenas y 5 unidades. Es el 345.
? En el número 628, ¿en qué puesto está el 2?|En las decenas|En las unidades|En las centenas|Empieza por la derecha: unidades, decenas, centenas.
f:345 = 300 + 40 + 5 >> Separar el número >> 3 placas son 300. 4 barras son 40. Y 5 cubitos son 5. Todo junto es 345.
? 572 = 500 + ? + 2. ¿Qué número falta?|70|7|700|El 7 está en las decenas: son 7 barras de 10.
dmt:2,0,6 >> El cero cuida el puesto >> Aquí no hay barras. Escribimos un 0 en las decenas: 206. Si lo quitas, queda 26, que es otro número.
? ¿Qué número tiene 4 centenas, 0 decenas y 9 unidades?|409|49|490|El cero va en el puesto de las decenas.
= ¿Cuál es mayor, 382 o 328?|Miro las centenas: los dos tienen 3|Miro las decenas: 8 y 2|8 decenas son más. El mayor es 382
= ¿Qué número sigue después de 249?|Agrego 1 a las 9 unidades: son 10|Con 10 unidades formo otra decena: ahora hay 5|El que sigue es 250
? ¿Qué número sigue después de 379?|380|378|389|Con una unidad más completas otra decena.
`.trim();
MG_L.a2=`
e:👧 🖼️ 🎁 >> Un regalo de láminas >> Luna tiene 27 láminas y le regalan 15 más. Ahora tiene más que antes. Cuando juntamos, sumamos: 27 + 15.
dmt:0,3,12 >> Juntamos todo >> 27 son 2 barras y 7 cubitos. 15 son 1 barra y 5 cubitos. Juntos son 3 barras y 12 cubitos.
dmt:0,4,2 >> Cambiamos 10 por 1 >> Con 10 cubitos armamos una barra nueva. Quedan 4 barras y 2 cubitos: 42. Eso es llevar.
vsum:27,15 >> Ahora con números >> Empieza por las unidades: 7 más 5 son 12. Escribes el 2 y llevas 1 decena. Después sumas las decenas: 1 más 2 más 1 son 4.
? En 38 + 26, las unidades suman 14. ¿Qué escribes debajo de las unidades?|El 4|El 14|El 1|14 es 1 decena y 4 unidades. Las unidades se quedan.
? ¿Y qué pasa con la decena de ese 14?|La llevo a las decenas|La borro|La escribo al final|Es una barra nueva. ¿Dónde van las barras?
= Sumar 38 + 26|Unidades: 8 + 6 = 14. Escribo 4 y llevo 1|Decenas: 1 + 3 + 2 = 6|El resultado es 64
? ¿Cuánto es 45 + 17?|62|52|512|5 + 7 = 12. No olvides sumar la que llevas.
f:38 + 26 es casi 40 + 30 = 70 >> ¿Tiene sentido? >> Antes de terminar, piensa en números fáciles. 64 está cerca de 70. ¡Va bien! Si te diera 514, sabrías que algo pasó.
li:Le regalan¦Compra más¦Juntan todo¦Llegan otros >> Pistas para sumar >> En los problemas, imagina la historia. Si al final hay más, casi siempre se suma.
? Tomás tiene 36 canicas y gana 28. ¿Cuántas tiene ahora?|64|54|8|Ganó, entonces tiene más. 6 + 8 = 14.
`.trim();
MG_L.a3=`
e:👦 🔵 😟 >> Se perdieron canicas >> Mateo tenía 42 canicas y perdió 17. Ahora tiene menos. Cuando quitamos, restamos: 42 − 17.
dmt:0,4,2 >> Un problema con las unidades >> Hay 4 barras y 2 cubitos. Tengo que quitar 7 cubitos, ¡y solo hay 2 sueltos!
dmt:0,3,12 >> Abro una barra >> Una barra tiene 10 cubitos. La abro y ahora tengo 3 barras y 12 cubitos. ¡Sigue siendo 42! Eso es pedir prestado.
vres:42,17 >> Ahora con números >> El 4 presta 1 y queda en 3. El 2 se vuelve 12. Unidades: 12 menos 7 son 5. Decenas: 3 menos 1 son 2. Quedan 25.
? En 53 − 28, ¿a 3 le puedes quitar 8?|No, pido prestado|Sí, y da 5|Sí, y da 11|Tienes solo 3 cubitos sueltos.
? El 5 de las decenas prestó 1. ¿En cuánto queda?|4|6|5|Dio una barra, entonces tiene una menos.
= Restar 53 − 28|El 5 presta: queda en 4. El 3 se vuelve 13|Unidades: 13 − 8 = 5|Decenas: 4 − 2 = 2|El resultado es 25
? ¿Cuánto es 61 − 35?|26|36|34|11 − 5 = 6. Y el 6 quedó en 5.
f:25 + 17 = 42 >> Un truco para revisar >> Suma lo que te quedó con lo que quitaste. Si vuelves al número del comienzo, ¡está bien!
= Si arriba hay un cero: 50 − 23|A 0 no le puedo quitar 3. Pido prestado|El 5 queda en 4 y el 0 se vuelve 10|10 − 3 = 7 y 4 − 2 = 2|El resultado es 27
? ¿Cuánto es 80 − 24?|56|66|64|El 8 presta: queda en 7. Y 10 − 4 = 6.
? Sara tenía 45 mil pesos y gastó 18 mil. ¿Cuánto le queda?|27 mil|37 mil|63 mil|Gastó, entonces tiene menos.
`.trim();
MG_L.a4=`
arr:2,3,🍪 >> Grupos iguales >> Hay 2 platos y cada plato tiene 3 galletas. Los dos tienen lo mismo: son grupos iguales. En total hay 6.
f:3 + 3 = 6¦2 × 3 = 6 >> Una forma más corta >> Puedes sumar 3 más 3. O decir: 2 veces 3 es 6. Eso es multiplicar, y se escribe con este signo: ×.
? ¿Cuál es lo mismo que 4 + 4 + 4?|3 × 4|4 + 3|4 × 4|¿Cuántas veces aparece el 4?
arr:4,5,🍬 >> Muchos grupos >> 4 bolsas con 5 dulces cada una. Cuenta de 5 en 5: 5, 10, 15, 20. Entonces 4 × 5 = 20.
? Hay 3 floreros con 2 flores cada uno. ¿Cuántas flores hay?|6|5|8|Suma 2 + 2 + 2.
arr:2,4,⭐ >> Mira estas estrellas >> Hay 2 filas de 4 estrellas. 2 × 4 son 8.
arr:4,2,⭐ >> ¿Y si las giramos? >> Ahora hay 4 filas de 2. ¡Siguen siendo 8! Puedes cambiar el orden y da lo mismo.
? Ya sabes que 6 × 3 = 18. ¿Cuánto es 3 × 6?|18|9|36|Solo cambió el orden.
salt:3,4 >> Multiplicar es saltar >> La rana da 4 saltos de 3. Cae en 3, 6, 9 y 12. Entonces 4 × 3 = 12.
li:× 0: siempre da 0¦× 1: queda igual¦× 2: es el doble¦× 10: ponle un cero >> Cuatro trucos >> 5 × 0 es tener 5 platos vacíos: no hay nada. 5 × 1 es tener 5 platos con una galleta: 5.
? ¿Cuánto es 8 × 1?|8|9|1|8 platos con una sola galleta cada uno.
? ¿Cuál problema se resuelve multiplicando?|5 mesas con 4 sillas cada una|5 sillas rojas y 4 sillas azules|Tenía 5 sillas y quité 4|Busca el que tiene grupos iguales.
`.trim();
MG_L.a13=`
salt:2,6 >> La tabla del 2 >> Saltamos de 2 en 2: 2, 4, 6, 8, 10, 12. Con 6 saltos llegamos a 12. Entonces 6 × 2 = 12.
arr:2,7,🧦 >> El doble >> Multiplicar por 2 es tener dos veces lo mismo. 2 × 7 es 7 más 7: 14.
? ¿Cuánto es 2 × 8?|16|10|18|Es el doble: 8 + 8.
arr:3,5,⭐ >> La tabla del 5 >> 3 filas de 5 estrellas. Cuenta de 5 en 5: 5, 10, 15. Entonces 3 × 5 = 15.
li:5 · 10 · 15 · 20 · 25¦30 · 35 · 40 · 45 · 50 >> El secreto del 5 >> Mira el último número de cada uno. Siempre es 5 o es 0. ¡Así sabes si vas bien!
? ¿Cuál de estos números sale en la tabla del 5?|35|32|53|Mira en qué termina.
? ¿Cuánto es 6 × 5?|30|11|25|Cuenta de 5 en 5, seis veces.
dmt:0,7,0 >> La tabla del 10 >> 7 barras de 10 son 70. Escribes el 7 y le pones un cero al lado. ¡Es la más fácil!
? ¿Cuánto es 4 × 10?|40|14|400|Son 4 barras de 10.
= El número escondido: 5 × ? = 20|Pregunto: ¿5 por cuánto da 20?|Cuento de 5 en 5: 5, 10, 15, 20|Conté 4 veces. El número escondido es 4
? 2 × ? = 14. ¿Qué número falta?|7|12|16|¿Cuántas veces cuentas de 2 en 2 para llegar a 14?
? ¿Qué número sigue? 15, 20, 25…|30|26|35|Mira de cuánto en cuánto va.
? Hay 4 niños. Cada niño tiene 2 zapatos puestos. ¿Cuántos zapatos hay?|8|6|4|Son 4 veces 2.
`.trim();
MG_L.a14=`
rep:6,2,🍪 >> Una para ti, una para mí >> Hay 6 galletas para 2 niños. Vamos dando de una en una, hasta que se acaben. A cada uno le tocan 3.
f:6 ÷ 2 = 3 >> Repartir es dividir >> Se lee: 6 dividido entre 2 es 3. El 6 es lo que hay. El 2 es para cuántos. El 3 es lo que le toca a cada uno.
? Repartes 8 fresas entre 2 niños, por igual. ¿Cuántas le tocan a cada uno?|4|6|10|Una para ti, una para mí… hasta acabar las 8.
? Había 6 galletas. A Sara le dieron 4 y a Nico 2. ¿Se repartió en partes iguales?|No, a Sara le dieron más|Sí, porque no sobró nada|Sí, porque eran 6|Partes iguales quiere decir que a todos les toca lo mismo.
rep:12,3,🍬 >> Entre tres amigos >> 12 dulces para 3 amigos. Cada uno recibe 4. Nadie tiene más que otro.
arr:3,4,🥚 >> También sirve para hacer grupos >> Tienes 12 huevos y los guardas de a 4 en cada caja. ¿Cuántas cajas llenas? Llenas 3. Eso también es dividir: 12 ÷ 4 = 3.
? Tienes 15 lápices y haces grupos de 5. ¿Cuántos grupos salen?|3|10|20|Cuenta de 5 en 5 hasta llegar a 15.
f:3 × 4 = 12¦12 ÷ 3 = 4 >> Ida y vuelta >> Multiplicar junta los grupos. Dividir los vuelve a separar. Si te sabes una tabla, ¡ya sabes dividir!
? Si 5 × 6 = 30, ¿cuánto es 30 ÷ 5?|6|25|35|Mira la multiplicación y devuélvete.
= Resolver 20 ÷ 4 con las tablas|Pregunto: ¿4 por cuánto da 20?|4 × 3 = 12, todavía no. 4 × 4 = 16, casi|4 × 5 = 20. ¡Llegué!|Entonces 20 ÷ 4 = 5
f:La mitad de 10 es 5 >> Sacar la mitad >> Repartir entre 2 tiene un nombre: sacar la mitad. 5 y 5 son 10, así que la mitad de 10 es 5.
? ¿Cuál es la mitad de 14?|7|28|12|¿Qué número sumado con él mismo da 14?
`.trim();
MG_L.a15=`
conj:Frutas||🍎,🍌,🍇|| >> ¿Qué es un conjunto? >> Es un grupo de cosas que se parecen en algo. Las encerramos en un círculo. Este es el conjunto de las frutas.
f:🍎 pertenece¦🚗 no pertenece >> Adentro o afuera >> Cada cosa del conjunto se llama elemento. La manzana es una fruta: pertenece. El carro no es una fruta: no pertenece.
? ¿Cuál pertenece al conjunto de los animales?|La rana|La mesa|El zapato|¿Cuál está vivo y se mueve solo?
? ¿Cuál NO pertenece al conjunto de la ropa?|El avión|Las medias|La camiseta|Busca el que no te puedes poner.
conj:Fútbol|Natación|Sara|Luna|Tomás,Emi >> Dos conjuntos que se cruzan >> En un círculo están los que juegan fútbol. En el otro, los que nadan. Sara solo juega fútbol. Tomás y Emi solo nadan.
conj:Fútbol|Natación|Sara|Luna|Tomás,Emi >> ¿Y Luna? >> Luna está donde se cruzan los círculos, porque hace las dos cosas. Esa parte de la mitad se llama intersección.
? ¿A quién le gustan la pizza y también el helado?|A Juan|A Ana|A Nico|Busca en la parte donde se cruzan los círculos.|@conj:Pizza|Helado|Ana|Juan|Nico
= ¿Cuántos niños juegan fútbol?|Miro todo el círculo de fútbol|Está Sara, y también Luna, que está en la mitad|Son 2 niños. ¡Los de la mitad también cuentan!
= ¿Cuántos niños hay en total?|Cuento a Sara: 1|Cuento a Luna una sola vez: 2|Cuento a Tomás y a Emi: 4|Son 4. Juntar los dos conjuntos se llama unión
? ¿Cuántos niños hay en total?|3|4|2|Cuenta a cada niño una sola vez.|@conj:Pizza|Helado|Ana|Juan|Nico
conj:De 2 en 2|Mayores que 5|2,4|6,8|7,9 >> También con números >> El 6 y el 8 salen contando de 2 en 2, y además son mayores que 5. Por eso van en la mitad.
? ¿Dónde pondrías el 10?|En la mitad|Solo a la izquierda|Solo a la derecha|¿Sale contando de 2 en 2? ¿Es mayor que 5?|@conj:De 2 en 2|Mayores que 5|2,4|6,8|7,9
`.trim();
MG_L.a16=`
fpie:1,2 >> La mitad >> Parte una pizza en 2 pedazos iguales. Cada pedazo es un medio. También se le dice la mitad.
? Partes un pan en un pedazo grande y uno pequeño. ¿Cada uno es la mitad?|No, deben ser iguales|Sí, porque son dos|Sí, porque es el mismo pan|¿A los dos les tocaría lo mismo?
frac:1,3 >> Un tercio >> Ahora parte un chocolate en 3 pedazos iguales. Cada uno es un tercio.
fpie:1,4 >> Un cuarto >> Si partes en 4 pedazos iguales, cada uno es un cuarto. Es la mitad de la mitad.
? Una torta se parte en 4 pedazos iguales. ¿Cómo se llama cada pedazo?|Un cuarto|Un medio|Un tercio|Cuarto se parece a cuatro.
fpie:3,4 >> Leer una fracción >> El número de abajo dice en cuántas partes iguales se partió: 4. El de arriba dice cuántas están pintadas: 3. Se lee tres cuartos.
? ¿Qué fracción está pintada?|2/3|3/2|1/3|Abajo van todas las partes. Arriba, las pintadas.|@frac:2,3
? En la fracción 2/3, ¿qué dice el 3?|En cuántas partes se partió|Cuántas partes pinté|Cuántas partes sobraron|Es el número de abajo.
frac:1,2|1,4 >> ¿Cuál es más grande? >> Un medio es más grande que un cuarto. Si repartes entre más personas, a cada una le toca un pedazo más pequeño.
? De la misma pizza, ¿qué pedazo es más grande?|1/2|1/3|Son iguales|¿Prefieres repartir entre 2 o entre 3?
arr:2,4,🍓 >> La mitad de un grupo >> También puedes partir un grupo de cosas. Con 8 fresas haces 2 grupos iguales de 4. Un medio de 8 es 4.
? ¿Cuánto es un medio de 10 dulces?|5|8|20|Repártelos en 2 grupos iguales.
= Una torta tiene 4 partes iguales y te comes 1|Te comiste una de cuatro: 1/4|Quedan 3 partes|Las partes siguen siendo cuartos: queda 3/4
? Un chocolate tiene 3 partes iguales y te comes 1. ¿Qué fracción queda?|2/3|1/3|3/2|¿Cuántas partes quedan, de las 3?
`.trim();
MG_L.a17=`
e:🗺️ 📍 💎 >> Buscar un tesoro >> Alguien escondió un tesoro. ¿Cómo te dice dónde está sin señalarlo? Con dos números. Eso es el plano cartesiano: un mapa con cuadrícula.
plan:|3,0,3,2 >> Las dos líneas >> La línea de abajo sirve para caminar a la derecha. La línea del lado sirve para subir. Se juntan en la esquina: el cero.
plan:3,2,🐶|0,0,3,0 >> Primero camino >> Para llegar al perro empiezo en la esquina. Camino 3 pasos a la derecha.
plan:3,2,🐶|0,0,3,0,3,2 >> Después subo >> Ahora subo 2 pasos. ¡Llegué al perro!
f:🐶 → (3, 2) >> Así se escribe >> Entre paréntesis y con una coma. Primero lo que caminé y después lo que subí.
? ¿En qué punto está el gato?|(4, 1)|(1, 4)|(4, 2)|Primero mira cuánto caminas y después cuánto subes.|@plano:4,1,🐱;2,3,🌳
plan:3,2,🐶;2,3,🐱| >> ¡El orden importa! >> El perro está en 3 coma 2. El gato está en 2 coma 3. Son los mismos números, pero otro lugar.
? ¿Qué hay en el punto (2, 4)?|🌳 El árbol|🏠 La casa|⚽ El balón|Camina 2 y sube 4.|@plano:2,4,🌳;4,2,🏠;5,4,⚽
plan:4,0,🌸;0,3,⭐| >> Cuando hay un cero >> La flor está en 4 coma 0: camino 4 y no subo. La estrella está en 0 coma 3: no camino y subo 3.
? Para llegar a (0, 5), ¿cuántos pasos caminas a la derecha?|Ninguno|5|1|Mira el primer número.
plan:4,3,🚗|1,1,4,1,4,3 >> Moverse por el plano >> El carro salió de 1 coma 1. Avanzó 3 a la derecha y subió 2. Llegó a 4 coma 3.
? El carro avanza 3 pasos a la derecha. ¿A qué punto llega?|(5, 1)|(2, 4)|(3, 1)|Ya está en el 2. Suma 3 pasos. No sube.|@plano:2,1,🚗
`.trim();
MG_L.a19=`
regla:7 >> Medir con la regla >> Pon el cero de la regla justo donde empieza el lápiz. Mira en qué número termina. Este lápiz mide 7 centímetros.
? Un crayón empieza en el 0 de la regla y termina en el 6. ¿Cuánto mide?|6 centímetros|7 centímetros|5 centímetros|Mira el número donde termina.
li:Centímetro: lápiz, dedo, borrador¦Metro: salón, cancha, edificio >> Pequeño o grande >> Un centímetro es más o menos el ancho de tu dedo. Un metro es más o menos un paso muy grande de un adulto.
? ¿En qué conviene medir una cancha de fútbol?|En metros|En centímetros|En litros|Es muy larga. ¿Cuál medida es grande?
dmt:1,0,0 >> Un metro tiene 100 centímetros >> Imagina que cada cubito mide un centímetro. Si pones 100 en fila, tienes un metro.
? ¿Cuántos centímetros hay en 3 metros?|300|30|103|Cada metro tiene 100. Cuenta tres veces.
hora:3,0 >> El reloj: la hora en punto >> La aguja corta dice la hora. La larga dice los minutos. Si la larga está en el 12, es en punto. Son las 3.
? ¿Qué hora es?|8:00|12:40|9:00|La corta dice la hora y la larga está en el 12.|@hora:8,0
hora:3,30 >> Y media >> Si la larga está en el 6, pasó media hora: 30 minutos. Son las 3 y 30. La corta va a mitad de camino entre el 3 y el 4.
? ¿Qué hora es?|10:30|6:50|11:30|La corta ya pasó del 10 y todavía no llega al 11.|@hora:10,30
hora:3,15 >> Contar los minutos >> Para la aguja larga, cada número vale 5 minutos. En el 1 van 5, en el 2 van 10 y en el 3 van 15. Son las 3 y 15.
? La aguja larga está en el 4. ¿Cuántos minutos van?|20|4|40|Cuenta de 5 en 5, cuatro veces.
= Una película empieza a las 2:00 y dura 2 horas|Pasa una hora: son las 3:00|Pasa otra hora: son las 4:00|Termina a las 4:00
? Un partido empieza a las 4:00 y dura 1 hora. ¿A qué hora termina?|5:00|3:00|4:10|Avanza una hora en el reloj.
`.trim();
MG_L.a20=`
forma:3 >> El triángulo >> Las figuras planas se pueden dibujar en una hoja. El triángulo tiene 3 lados y 3 esquinas. Las esquinas también se llaman vértices.
forma:4 >> El cuadrado >> Tiene 4 lados y los 4 miden lo mismo.
rect:5,3| >> El rectángulo >> También tiene 4 lados, pero 2 son largos y 2 son cortos. Una puerta y un cuaderno tienen esta forma.
? ¿Qué tienen igual el cuadrado y el rectángulo?|Los dos tienen 4 lados|Los dos son redondos|Los dos tienen 3 esquinas|Cuenta los lados de cada uno.
forma:5 >> El pentágono >> Tiene 5 lados y 5 esquinas. Dibujado así parece una casita.
forma:6 >> El hexágono >> Tiene 6 lados. Las abejas hacen sus panales con esta forma.
? ¿Cómo se llama esta figura?|Pentágono|Hexágono|Triángulo|Cuenta los puntos de las esquinas.|@forma:5
e:⭕ 🍪 🪙 >> El círculo >> Es redondo por todas partes. No tiene lados rectos ni esquinas.
? Dibujas 2 triángulos separados. ¿Cuántos lados dibujaste?|6|5|3|Cada uno tiene 3. Son 2 veces 3.
vs:FIGURA PLANA: la dibujas en el papel¦CUERPO: ocupa espacio, lo puedes agarrar >> No es lo mismo >> Un cuadrado se dibuja. Un dado se agarra con la mano. Por eso el dado es un cuerpo.
cuer:cubo,esfera >> El cubo y la esfera >> El cubo tiene 6 caras y todas son cuadrados, como un dado. La esfera es redonda por todos lados, como un balón.
cuer:cilindro,cono >> El cilindro y el cono >> El cilindro es como una lata: tiene un círculo arriba y otro abajo. El cono es como un barquillo: termina en punta.
? ¿A qué cuerpo se parece una lata de atún?|Al cilindro|A la esfera|Al cubo|Tiene un círculo arriba y otro abajo.
? ¿Cuántas caras tiene un cubo?|6|4|8|Arriba, abajo y 4 alrededor.
? ¿Cuál puede rodar hacia cualquier lado?|La esfera|El cubo|El cono|Busca el que es redondo por todas partes.
`.trim();
/* ---------- 3.º ---------- */
MG_L.c1=`
salt:4,6 >> Lo que ya sabes >> Multiplicar es dar saltos iguales. 6 saltos de 4 llegan a 24. Entonces 6 × 4 = 24. Ahora vamos por las tablas difíciles.
f:7 × 4 = 28¦7 × 8 = 28 + 28 = 56 >> El truco del doble >> El 8 es el doble de 4. Si sabes 7 × 4, súmalo dos veces y ya tienes 7 × 8.
? Ya sabes que 6 × 4 = 24. ¿Cuánto es 6 × 8?|48|32|28|Es el doble de 24.
f:9 × 6 = 60 − 6 = 54 >> El truco del 9 >> Multiplica por 10, que es fácil: 60. Después quita un grupo de 6. Quedan 54.
? ¿Cuánto es 9 × 7?|63|70|72|Haz 10 × 7 y quita un 7.
f:6 × 7 = 6 × 5 + 6 × 2¦30 + 12 = 42 >> Partir en dos pedazos >> El 7 es 5 más 2. Haces 6 × 5 y 6 × 2, que son fáciles, y los sumas.
? ¿Cuánto es 8 × 7? Pártelo: 8 × 5 y 8 × 2.|56|40|15|40 + 16.
f:4 × 3 = 12¦40 × 3 = 120 >> Multiplicar decenas >> 40 son 4 decenas. 4 decenas por 3 son 12 decenas: 120. Multiplicas el 4 y le pones el cero.
area:4|20,3 >> Números de dos cifras >> Para hacer 23 × 4, parte el 23 en 20 y 3. Multiplicas cada pedazo por 4: 80 y 12. Juntos son 92.
= Resolver 36 × 3|Parto el 36: 30 y 6|30 × 3 = 90|6 × 3 = 18|90 + 18 = 108
? ¿Cuánto es 24 × 3?|72|62|612|20 × 3 = 60 y 4 × 3 = 12. Ahora súmalos.
= En columna: 47 × 2|Unidades: 7 × 2 = 14. Escribo 4 y llevo 1|Decenas: 4 × 2 = 8, más la que llevo: 9|El resultado es 94
? ¿Cuánto es 38 × 2?|76|66|616|8 × 2 = 16: escribe 6 y lleva 1.
? Un salón tiene 5 filas de 12 sillas. ¿Cuántas sillas hay?|60|17|50|5 × 10 y 5 × 2.
`.trim();
MG_L.c2=`
rep:12,4,🍫 >> Repartir por igual >> Hay 12 chocolates para 4 niños. Vamos dando de uno en uno. A cada uno le tocan 3.
f:12 ÷ 4 = 3 >> Cómo se escribe >> 12 dividido entre 4 es 3. El 12 se llama dividendo, el 4 es el divisor y el 3 es el cociente.
f:¿24 ÷ 6?¦6 × 4 = 24 >> El truco: busca en las tablas >> No tienes que repartir uno por uno. Pregunta: ¿6 por cuánto da 24? Por 4. Entonces 24 ÷ 6 = 4.
? ¿Cuánto es 35 ÷ 5?|7|30|6|¿5 por cuánto da 35?
? Repartes 27 dulces entre 3 amigos. ¿Cuántos le tocan a cada uno?|9|24|8|Busca en la tabla del 3.
rep:17,5,🍬 >> A veces sobra >> 17 dulces entre 5 niños. A cada uno le tocan 3 y sobran 2. No alcanza para dar otro a todos. Lo que sobra se llama residuo.
f:3 × 5 = 15¦15 + 2 = 17 >> Cómo revisar >> Multiplica lo que recibió cada uno por los niños, y suma lo que sobró. Si llegas a 17, está bien.
? Repartes 14 fichas en 4 bolsas iguales. ¿Cuántas sobran?|2|3|4|4 × 3 = 12. ¿Cuánto falta para 14?
f:El residuo siempre es menor >> ¿Cuánto puede sobrar? >> Si repartes entre 5 y te sobran 5 o más, todavía puedes dar otro a cada uno. Sigue repartiendo.
? Repartes unas canicas entre 4 niños. ¿Cuántas NO pueden sobrar?|5|1|3|Si sobran 4 o más, se puede dar otra a cada uno.
= Resolver 29 ÷ 4|4 × 6 = 24 y 4 × 7 = 28. El 8 ya se pasa|Escojo 7|29 − 28 = 1|Da 7 y sobra 1
= Un número más grande: 48 ÷ 4|Parto el 48: 40 y 8|40 ÷ 4 = 10|8 ÷ 4 = 2|10 + 2 = 12
? ¿Cuánto es 36 ÷ 3?|12|33|9|30 ÷ 3 y 6 ÷ 3.
? Van 13 niños a un paseo y en cada carro caben 4. ¿Cuántos carros se necesitan para que vayan todos?|4|3|13|Con 3 carros van 12. ¿Dejas a un niño?
`.trim();
MG_L.c3=`
fpie:3,4 >> Leer una fracción >> La pizza se partió en 4 pedazos iguales. Hay 3 pintados. Son tres cuartos. Abajo va en cuántos se partió y arriba cuántos tomas.
? Una pizza se parte en 8 pedazos iguales y te comes 3. ¿Qué fracción comiste?|3/8|8/3|5/8|Abajo va el total de pedazos.
fpie:4,4 >> El entero >> Si tomas los 4 pedazos de 4, tienes la pizza completa. Cuatro cuartos es lo mismo que 1.
frac:1,2|1,4|1,8 >> ¿Cuál es mayor? >> Mira las barras. Un medio es más grande que un cuarto, y un cuarto es más grande que un octavo. Mientras en más partes cortas, más pequeña es cada una.
? De la misma torta, ¿qué pedazo es más grande?|1/3|1/6|1/8|¿En cuál se cortó en menos partes?
frac:3,8|5,8 >> Si abajo son iguales >> Las partes tienen el mismo tamaño. Solo mira cuántas hay: 5 octavos es más que 3 octavos.
? ¿Cuál es mayor?|4/5|2/5|3/5|Todos son quintos. ¿Dónde hay más?
frac:1,2|2,4 >> Fracciones iguales >> Un medio y dos cuartos pintan lo mismo. Se llaman equivalentes. Tienen otro nombre, pero es la misma cantidad.
? ¿Cuál es igual a 1/2?|3/6|2/6|1/6|Busca la que pinta la mitad de las partes.
arr:3,4,🍓 >> Fracción de una cantidad >> ¿Cuánto es un tercio de 12 fresas? Haz 3 grupos iguales. En cada grupo hay 4. Un tercio de 12 es 4.
? ¿Cuánto es 1/4 de 20?|5|16|4|Reparte 20 en 4 grupos iguales.
frac:1,4|2,4|3,4 >> Sumar partes iguales >> Un cuarto más dos cuartos son tres cuartos. Sumas los de arriba. El de abajo no cambia, porque los pedazos siguen siendo cuartos.
? ¿Cuánto es 2/5 + 1/5?|3/5|3/10|2/5|Dos quintos y un quinto más.
= Un chocolate tiene 8 cuadritos y te comes 2|Comiste 2 de 8: 2/8|Haz grupos de 2: salen 4 grupos|Comiste 1 de esos 4 grupos. 2/8 es lo mismo que 1/4
`.trim();
MG_L.c4=`
rect:5,3|p >> Caminar por el borde >> Una hormiga camina por todo el borde de este rectángulo. Lo que recorre se llama perímetro. Suma los 4 lados: 5 + 3 + 5 + 3 = 16.
? Un rectángulo mide 4 metros de largo y 2 de ancho. ¿Cuál es su perímetro?|12 metros|6 metros|8 metros|Son 4 lados: 4 + 2 + 4 + 2.
= El perímetro de un cuadrado de 6 metros de lado|Los 4 lados miden lo mismo|6 + 6 + 6 + 6 = 24|También puedes hacer 4 × 6 = 24 metros
? Un cuadrado mide 5 metros de lado. ¿Cuál es su perímetro?|20 metros|10 metros|25 metros|Tiene 4 lados iguales.
rect:5,3|a >> Cubrir lo de adentro >> Ahora ponemos cuadritos adentro, sin dejar huecos. La cantidad de cuadritos se llama área. Aquí caben 15.
f:3 filas de 5 = 3 × 5 = 15 >> No los cuentes uno por uno >> Hay 3 filas y cada fila tiene 5. Por eso el área de un rectángulo es largo por ancho.
? Un piso mide 6 metros de largo y 3 de ancho. ¿Cuántas baldosas de 1 metro lo cubren?|18|9|12|Son 3 filas de 6.
f:Perímetro: 16 metros¦Área: 15 metros cuadrados >> Se miden distinto >> El borde es una línea: se mide en metros. Lo de adentro se mide con cuadrados: metros cuadrados.
vs:PERÍMETRO: una cerca¦ÁREA: un tapete >> Para no confundirte >> La cerca va por el borde. El tapete cubre lo de adentro. Antes de calcular, pregúntate cuál necesitas.
? Quieres poner una cinta en el borde de un cuadro. ¿Qué calculas?|El perímetro|El área|El peso|¿Es una cerca o es un tapete?
? Quieres pintar toda una pared. ¿Qué calculas?|El área|El perímetro|El peso|¿Pintas solo el borde?
= Un cuarto mide 4 metros de largo y 3 de ancho|Perímetro: 4 + 3 + 4 + 3 = 14 metros|Área: 4 × 3 = 12 metros cuadrados|Con 14 metros de cinta rodeas el cuarto. Con 12 baldosas cubres el piso
? ¿Cuál es el área de un rectángulo de 7 metros por 2 metros?|14 metros cuadrados|18 metros cuadrados|9 metros cuadrados|Son 2 filas de 7.
`.trim();

/* ---------- dibujo para una pregunta de la clase: «hora:8,0» → {t:"hora",h:8,m:0} ---------- */
function clFig(s){const j=s.indexOf(":"),k=s.slice(0,j),a=s.slice(j+1),N=function(){return a.split(",").map(Number);},L=function(x){return x?x.split(","):[];};
 if(k==="hora")return{t:"hora",h:N()[0],m:N()[1],nm:"Reloj de agujas"};
 if(k==="frac")return{t:"frac",n:N()[0],d:N()[1],nm:"Figura en "+N()[1]+" partes iguales, "+N()[0]+" pintadas"};
 if(k==="forma")return{t:"forma",n:+a,nm:"Figura de "+a+" lados"};
 if(k==="plano")return{t:"plano",P:a.split(";").map(function(p){const q=p.split(",");return[+q[0],+q[1],q[2]];}),nm:"Plano con dibujos"};
 if(k==="conj"){const p=a.split("|");return{t:"conj",na:p[0],nb:p[1],A:L(p[2]),AB:L(p[3]),B:L(p[4]),nm:"Dos conjuntos"};}
 const f=s.split(";");return{t:"barras",nm:f[2],l:f[1].split(","),v:f[0].split(",").map(Number)};}

/* ---------- visuales ---------- */
/* cuenta en columnas, una cifra a la vez */
function z7Col(c,B,t,a,b,op){const h=B.h,X=[B.x+B.w*.4,B.x+B.w*.58],y=[B.y+h*.36,B.y+h*.56,B.y+h*.84],D=function(n){return[Math.floor(n/10),n%10];},A=D(a),E=D(b),su=op==="+",ll=su?A[1]+E[1]>9:A[1]<E[1],R=D(su?a+b:a-b),s=Math.min(44,h*.2),k1=shIn(t,1.2),k2=shIn(t,2.6),k3=shIn(t,4);shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle="rgba(14,165,233,.13)";c.globalAlpha=t<3.4?1:.25;agRR(c,X[1]-25,B.y+h*.22,50,h*.74,10);c.fill();c.globalAlpha=t<3.4?.25:1;agRR(c,X[0]-25,B.y+h*.22,50,h*.74,10);c.fill();c.globalAlpha=1;
 [0,1].forEach(function(i){shTx(c,i?"Unidades":"Decenas",X[i]+(i?16:-16),B.y+h*.07,12,"#0369A1");shTx(c,String(A[i]),X[i],y[0],s,"#1E1B4B");shTx(c,String(E[i]),X[i],y[1],s,"#1E1B4B");});shTx(c,op,B.x+B.w*.2,y[1],s,"#1E1B4B");c.strokeStyle="#1E1B4B";c.lineWidth=3.5;c.beginPath();c.moveTo(B.x+B.w*.16,B.y+h*.69);c.lineTo(B.x+B.w*.7,B.y+h*.69);c.stroke();
 if(ll){c.globalAlpha=su?k2:k1;if(su){c.fillStyle="#DC2626";c.beginPath();c.arc(X[0]-26,y[0]-14,12,0,7);c.fill();shTx(c,"1",X[0]-26,y[0]-13,16,"#fff");}else{c.strokeStyle="#DC2626";c.lineWidth=4;[0,1].forEach(function(i){c.beginPath();c.moveTo(X[i]-14,y[0]+14);c.lineTo(X[i]+14,y[0]-14);c.stroke();});shTx(c,String(A[0]-1),X[0]-25,y[0]-13,21,"#DC2626");shTx(c,String(A[1]+10),X[1]+30,y[0]-13,21,"#DC2626");}c.globalAlpha=1;}
 c.globalAlpha=k2;shTx(c,String(R[1]),X[1],y[2],s,"#15803D");c.globalAlpha=k3;shTx(c,String(R[0]),X[0],y[2],s,"#15803D");c.globalAlpha=1;
 const u=su?A[1]+" + "+E[1]+" = "+(A[1]+E[1]):(A[1]+(ll?10:0))+" − "+E[1]+" = "+R[1],d=su?(ll?"1 + ":"")+A[0]+" + "+E[0]+" = "+R[0]:(A[0]-(ll?1:0))+" − "+E[0]+" = "+R[0],x=B.x+B.w*.855;c.globalAlpha=su?k1:k2;c.textAlign="center";c.textBaseline="middle";shFit(c,u,x,B.y+h*.45,B.w*.25,16,"#0369A1",800);c.globalAlpha=k3;shFit(c,d,x,B.y+h*.62,B.w*.25,16,"#0369A1",800);c.globalAlpha=1;}
const Z7B={cubo:function(c,x,y,s){const d=s*.34,a=s*.62;x-=d/2;y+=d/2;[[[-a,-a],[a,-a],[a,a],[-a,a],"#60A5FA"],[[-a,-a],[-a+d,-a-d],[a+d,-a-d],[a,-a],"#BFDBFE"],[[a,-a],[a+d,-a-d],[a+d,a-d],[a,a],"#2563EB"]].forEach(function(F){c.beginPath();F.slice(0,4).forEach(function(p,i){c[i?"lineTo":"moveTo"](x+p[0],y+p[1]);});c.closePath();c.fillStyle=F[4];c.fill();c.strokeStyle="#1E3A8A";c.lineWidth=2.5;c.lineJoin="round";c.stroke();});},
 esfera:function(c,x,y,s){const g=c.createRadialGradient(x-s*.3,y-s*.35,s*.08,x,y,s*.85);g.addColorStop(0,"#FFEDD5");g.addColorStop(.5,"#FB923C");g.addColorStop(1,"#C2410C");c.fillStyle=g;c.beginPath();c.arc(x,y,s*.82,0,7);c.fill();c.strokeStyle="#9A3412";c.lineWidth=2.5;c.stroke();c.setLineDash([5,5]);c.beginPath();c.ellipse(x,y,s*.82,s*.24,0,0,7);c.stroke();c.setLineDash([]);},
 cilindro:function(c,x,y,s){const w=s*.6,h=s*.66,e=s*.2;c.fillStyle="#34D399";c.strokeStyle="#065F46";c.lineWidth=2.5;c.beginPath();c.moveTo(x-w,y-h);c.lineTo(x-w,y+h);c.ellipse(x,y+h,w,e,0,Math.PI,0,true);c.lineTo(x+w,y-h);c.closePath();c.fill();c.stroke();c.fillStyle="#A7F3D0";c.beginPath();c.ellipse(x,y-h,w,e,0,0,7);c.fill();c.stroke();},
 cono:function(c,x,y,s){const w=s*.62,h=s*.8,e=s*.2;c.fillStyle="#F472B6";c.strokeStyle="#9D174D";c.lineWidth=2.5;c.lineJoin="round";c.beginPath();c.moveTo(x,y-h);c.lineTo(x-w,y+h*.75);c.ellipse(x,y+h*.75,w,e,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();c.setLineDash([4,4]);c.beginPath();c.ellipse(x,y+h*.75,w,e,0,Math.PI,0);c.stroke();c.setLineDash([]);}};
Object.assign(SH_D,{
 /* cubito, barra y placa a la misma escala: 10 cubitos miden justo una barra */
 dmt:function(c,B,a,t){const p=a.split(",").map(Number),h=B.h,H=h-72,n=p.filter(Boolean).length,gp=16,two=p[0]>2,U=[p[0]?(two?2:p[0])*11-1:0,p[1]?p[1]*1.5-.5:0,p[2]?Math.ceil(p[2]/5)*1.35-.35:0],mn=56,N=[["centena","centenas"],["decena","decenas"],["unidad","unidades"]],C=["#7C3AED","#0EA5E9","#F59E0B"];let u=H/(two?21:10);const col=function(){return U.map(function(x){return x?Math.max(mn,x*u):0;});},tot=function(){return col().reduce(function(x,y){return x+y;})+gp*(n-1);};while(tot()>B.w-24&&u>3)u-=.2;const W=col(),yb=B.y+16+(H+u*(two?21:10))/2;let x=B.x+(B.w-tot())/2,q=0;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");
  const cel=function(X,Y,g){c.fillStyle=C[g];c.fillRect(X,Y,u,u);c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=1;c.strokeRect(X,Y,u,u);};
  [0,1,2].forEach(function(g){if(!p[g])return;const x0=x+(W[g]-U[g]*u)/2;for(let i=0;i<p[g];i++,q++){const k=shIn(t,.15+q*.17),dy=(1-k)*-16;c.globalAlpha=k;if(g===0)for(let r=0;r<100;r++)cel(x0+(two?i%2:i)*u*11+(r%10)*u,yb-u*(two&&i<2?21:10)+Math.floor(r/10)*u+dy,0);else if(g===1)for(let r=0;r<10;r++)cel(x0+i*u*1.5,yb-u*(r+1)+dy,1);else cel(x0+Math.floor(i/5)*u*1.35,yb-u-(i%5)*u*1.25+dy,2);c.globalAlpha=1;}const m=x+W[g]/2;c.globalAlpha=shIn(t,.4+q*.17);shTx(c,String(p[g]),m,B.y+h-37,21,C[g]);shTx(c,N[g][p[g]===1?0:1],m,B.y+h-17,13,"#1E1B4B");c.globalAlpha=1;x+=W[g]+gp;});},
 vsum:function(c,B,a,t){const p=a.split(",");z7Col(c,B,t,+p[0],+p[1],"+");},
 vres:function(c,B,a,t){const p=a.split(",");z7Col(c,B,t,+p[0],+p[1],"−");},
 salt:function(c,B,a,t){const p=a.split(",").map(Number),k=p[0],n=p[1],T=k*n,h=B.h,y=B.y+h*.66,x0=B.x+20,w=B.w-44,X=function(v){return x0+v/T*w;},q=Math.max(0,Math.min(n,(t-.4)*1.1)),r=w/n/2,H=Math.min(h*.36,r*1.5);shCard(c,B.x,B.y,B.w,h,20,"#ECFDF5");c.strokeStyle="#334155";c.lineWidth=3;c.beginPath();c.moveTo(x0-6,y);c.lineTo(x0+w+8,y);c.stroke();for(let v=0;v<=T;v++){c.lineWidth=v%k?1.2:3;c.beginPath();c.moveTo(X(v),y-(v%k?4:7));c.lineTo(X(v),y+(v%k?4:7));c.stroke();if(v%k===0)shTx(c,String(v),X(v),y+23,17,v&&v/k<=q?"#15803D":"#64748B");}c.lineWidth=3.5;c.strokeStyle="#16A34A";const P=function(j,u){return[X(j*k)+u*2*r,y-9-Math.sin(u*Math.PI)*H];};for(let j=0;j<Math.ceil(q);j++){const m=Math.min(1,q-j);c.beginPath();for(let i=0;i<=16;i++){const z=P(j,m*i/16);c[i?"lineTo":"moveTo"](z[0],z[1]);}c.stroke();if(m>=1)shTx(c,"+"+k,X(j*k)+r,y-H-22,15,"#15803D");}const j=Math.min(n-1,Math.floor(q)),z=P(j,q-j);shTx(c,"🐸",z[0],z[1]-9,24,"#000");c.globalAlpha=shIn(t,.6+n/1.1);shTx(c,n+" × "+k+" = "+T,B.x+B.w/2,B.y+h*.9,19,"#1E1B4B");c.globalAlpha=1;},
 rep:function(c,B,a,t){const p=a.split(","),T=+p[0],n=+p[1],e=p[2],q=Math.floor(T/n),r=T-q*n,h=B.h,w=(B.w-20)/n,R=Math.min(w*.46,h*.21),s=Math.min(23,R*.72),py=B.y+h*.63,y0=B.y+24,go=Math.max(.16,4.6/(T-r||1));shCard(c,B.x,B.y,B.w,h,20,"#FFFBEB");for(let i=0;i<n;i++){const x=B.x+10+w*(i+.5);c.fillStyle="#fff";c.strokeStyle="#94A3B8";c.lineWidth=3;c.beginPath();c.ellipse(x,py,R,R*.92,0,0,7);c.fill();c.stroke();c.globalAlpha=shIn(t,5.6);shTx(c,String(q),x,B.y+h-19,21,"#15803D");c.globalAlpha=1;}
  const cw=Math.min(24,(B.w-30)/Math.min(T,9)),L=Math.ceil(T/9);for(let i=0;i<T;i++){const fr=Math.floor(i/9),en=Math.min(9,T-fr*9),sx=B.x+B.w/2+(i%9-(en-1)/2)*cw,sy=y0+fr*21-(L-1)*3,k=i<q*n?Math.max(0,Math.min(1,(t-.7-i*go)/.38)):0,g=i%n,m=Math.floor(i/n),cl=q>4?3:2,rw=Math.floor(m/cl),rn=Math.min(cl,q-rw*cl),tx=B.x+10+w*(g+.5)+(m%cl-(rn-1)/2)*s*.98,ty=py+(rw-(Math.ceil(q/cl)-1)/2)*s*1.02,u=k*k*(3-2*k);shTx(c,e,sx+(tx-sx)*u,sy+(ty-sy)*u-Math.sin(u*Math.PI)*8,k>0?s*.9:19,"#000");}
  if(r){c.globalAlpha=shIn(t,5.6);shTx(c,r===1?"Sobra 1":"Sobran "+r,B.x+58,y0+4,17,"#B91C1C");c.globalAlpha=1;}},
 rect:function(c,B,a,t){const p=a.split("|"),n=p[0].split(",").map(Number),md=p[1],h=B.h,u=Math.min((B.w-90)/n[0],(h-66)/n[1]),w=u*n[0],H=u*n[1],x=B.x+(B.w-w)/2,y=B.y+(h-H)/2-6;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle=md==="a"?"#fff":"#DBEAFE";c.fillRect(x,y,w,H);
  if(md==="a")for(let i=0;i<n[0]*n[1];i++){c.globalAlpha=shIn(t,.4+i*.2);c.fillStyle=Math.floor(i/n[0])%2?"#38BDF8":"#0EA5E9";c.fillRect(x+(i%n[0])*u+1.5,y+Math.floor(i/n[0])*u+1.5,u-3,u-3);shTx(c,String(i+1),x+(i%n[0]+.5)*u,y+(Math.floor(i/n[0])+.5)*u+1,Math.min(17,u*.5),"#fff");c.globalAlpha=1;}
  c.strokeStyle="#1E3A8A";c.lineWidth=3.5;c.strokeRect(x,y,w,H);shTx(c,String(n[0]),x+w/2,y-14,19,"#1E1B4B");shTx(c,String(n[1]),x-17,y+H/2,19,"#1E1B4B");
  if(md==="p"){const P=2*(n[0]+n[1]),d=Math.max(0,Math.min(P,(t-.5)*3.6)),K=[[0,0],[n[0],0],[n[0],n[1]],[0,n[1]],[0,0]];let r=d,X=x,Y=y;c.strokeStyle="#DC2626";c.lineWidth=6;c.lineCap="round";c.lineJoin="round";c.beginPath();c.moveTo(x,y);for(let i=0;i<4&&r>0;i++){const l=Math.abs(K[i+1][0]-K[i][0])+Math.abs(K[i+1][1]-K[i][1]),m=Math.min(1,r/l);X=x+(K[i][0]+(K[i+1][0]-K[i][0])*m)*u;Y=y+(K[i][1]+(K[i+1][1]-K[i][1])*m)*u;c.lineTo(X,Y);r-=l;}c.stroke();shTx(c,"🐜",X,Y,26,"#000");shTx(c,"Recorrido: "+Math.floor(d+.001),B.x+B.w/2,B.y+h-17,18,"#B91C1C");}
  if(md==="a"){c.globalAlpha=shIn(t,.6+n[0]*n[1]*.2);shTx(c,"Área: "+n[0]*n[1]+" cuadritos",B.x+B.w/2,B.y+h-17,18,"#0369A1");c.globalAlpha=1;}},
 regla:function(c,B,a,t){const n=+a,h=B.h,N=10,x0=B.x+22,w=B.w-44,u=w/N,y=B.y+h*.52,k=shIn(t/1.6,.2),L=n*u*k,py=B.y+h*.32;shCard(c,B.x,B.y,B.w,h,20,"#F0F9FF");c.fillStyle="#FDE047";c.strokeStyle="#A16207";c.lineWidth=2;agRR(c,B.x+10,y,B.w-20,h*.3,6);c.fill();c.stroke();c.strokeStyle="#713F12";for(let i=0;i<=N*2;i++){c.lineWidth=i%2?1.3:2.4;c.beginPath();c.moveTo(x0+i*u/2,y);c.lineTo(x0+i*u/2,y+(i%2?8:15));c.stroke();if(i%2===0)shTx(c,String(i/2),x0+i*u/2,y+27,16,i/2===n&&k>.95?"#DC2626":"#713F12");}
  if(L>30){c.fillStyle="#F472B6";c.fillRect(x0,py-11,9,22);c.fillStyle="#16A34A";c.fillRect(x0+9,py-11,L-31,22);c.fillStyle="#FDE68A";c.beginPath();c.moveTo(x0+L-22,py-11);c.lineTo(x0+L,py);c.lineTo(x0+L-22,py+11);c.fill();c.fillStyle="#1E293B";c.beginPath();c.moveTo(x0+L-7,py-3.5);c.lineTo(x0+L,py);c.lineTo(x0+L-7,py+3.5);c.fill();}c.setLineDash([4,4]);c.strokeStyle="#DC2626";c.lineWidth=2;[x0,x0+L].forEach(function(X){c.beginPath();c.moveTo(X,py-18);c.lineTo(X,y);c.stroke();});c.setLineDash([]);c.globalAlpha=shIn(t,1.8);shTx(c,n+" centímetros",B.x+B.w/2,B.y+h*.11,19,"#B91C1C");c.globalAlpha=1;},
 cuer:function(c,B,a,t){const L=a.split(","),h=B.h,N={cubo:"Cubo",esfera:"Esfera",cilindro:"Cilindro",cono:"Cono"},w=B.w/L.length;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");L.forEach(function(l,i){const k=shIn(t,.2+i*.8),x=B.x+w*(i+.5);c.globalAlpha=k;Z7B[l](c,x,B.y+h*.44+Math.sin(t*2+i)*3,Math.min(w*.4,h*.32)*(.7+.3*k));shTx(c,N[l],x,B.y+h*.88,18,"#1E1B4B");c.globalAlpha=1;});}
});
["dmt","vsum","vres","salt","rep","rect","regla","cuer"].forEach(function(z){const g=SH_D[z];SH_D[z]=function(c,B,a,t,k){const f=Math.max(1,B.w/300);c.save();c.scale(f,f);g(c,{x:B.x/f,y:B.y/f,w:B.w/f,h:B.h/f},a,Math.max(0,t),k);c.restore();};});
