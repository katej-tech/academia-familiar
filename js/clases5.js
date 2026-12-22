"use strict";
/* ============ CLASES COMPLETAS DE ESTADÍSTICA ============ e1–e4 (10.º), a5 y a18 (2.º), c5 (3.º). Mismo formato de clases.js.
   Pregunta con gráfica: ? pregunta|correcta|x|x|pista|valores;nombres;título
   Dibujos: niv:2,7,3,8 (repartir) · pto:datos|m,r,d (media, rango, distancias) · pt2:datos|datos|nombres · ord:7,3,9 (ordenar y buscar el centro) ·
   caja:mín,Q1,med,Q3,máx · esc:0 Imposible,.5 Moneda · bol:3r,5a,2v · dad:2,4,6 · arb:rama,rama|rama,rama[;otras]|camino · dd:7 · perm:A,B,C · pares:Ana,Luis… ·
   pal:7,4,2|🐶,🐱,🐟 (palitos) · pic:🍎|3,2,4|Lun,Mar,Mié|2 (pictograma) */
MG_L.e1=`
e:📱 ⏱️ 🤔 >> Muchos datos, una idea >> Anotas cuántas horas usas el celular cada día. Al mes tienes 30 números y nadie quiere leerlos todos. La estadística los resume en unos pocos que cuentan la historia.
niv:2,7,3,8 >> La media: repartir por igual >> Cuatro amigos tienen 2, 7, 3 y 8 dulces. Los juntan y los reparten parejo. A cada uno le tocan 5. Eso es la media, que también se llama promedio.
f:Media = suma ÷ cantidad >> La cuenta >> Suma todos los datos y divide entre cuántos son. Aquí: 20 entre 4 es 5. Fíjate: nadie tenía 5 dulces. La media no tiene que ser uno de los datos.
? ¿Cuál es la media de 4, 6 y 11?|7|21|6|Suma los tres y divide entre 3.
pto:2,4,4,6,14|m >> El punto de equilibrio >> Imagina una tabla con un peso en cada dato. La media, 6, es el lugar donde hay que apoyarla para que no se incline. El 14 está lejos, por eso jala tanto.
ord:7,3,9,4,6 >> La mediana: el del centro >> Primero ordena los datos de menor a mayor. Después busca el que queda en la mitad: es 6. Si no los ordenas dirías 9, y estaría mal.
? ¿Cuál es la mediana de 8, 5, 1, 2, 9?|5|1|8|Ordénalos primero: 1, 2, 5, 8, 9.
ord:9,3,12,5 >> ¿Y si la cantidad es par? >> Quedan dos en el centro: 5 y 9. La mediana es el punto medio entre los dos. Súmalos y divide entre 2: da 7.
? ¿Cuál es la mediana de 2, 4, 8 y 10?|6|4|8|En el centro quedan 4 y 8. Busca su punto medio.
bar:3,6,2,1|36,37,38,39 >> La moda: el que más se repite >> Una tienda anota las tallas de zapatos que vendió. No le sirve el promedio, porque nadie calza 37,08. Le sirve saber que la 37 se vende más. Puede haber dos modas, o ninguna.
? Cuatro personas dicen su color favorito: rojo, azul, rojo y verde. ¿Qué medida se puede usar?|La moda|La media|La mediana|Los colores no se pueden sumar ni ordenar de menor a mayor.
pto:2,4,4,6,14|r >> El rango: qué tan abiertos están >> Es el mayor menos el menor: 14 menos 2 es 12. Un rango grande avisa que hay datos muy separados.
= Una jugadora hizo 6, 1, 3, 9 y 1 puntos en cinco partidos|Ordena: 1, 1, 3, 6, 9|Media: suman 20, y 20 ÷ 5 = 4|Mediana: el del centro es 3|Moda: el 1 se repite|Rango: 9 − 1 = 8
pto:2,2,3,3,20|m >> Cuidado con los datos extraños >> Cinco personas ganan 2, 2, 3, 3 y 20 millones. La media es 6, pero nadie gana algo parecido a 6. La mediana es 3 y describe mucho mejor al grupo.
? En un edificio casi todos los arriendos son parecidos, pero hay uno carísimo. ¿Qué describe mejor un arriendo típico?|La mediana|La media|El rango|Una de esas medidas se deja jalar por el dato extraño.
= Llevas 3,0 y 3,6. ¿Cuánto necesitas en la tercera nota para promediar 3,5?|Tres notas con media 3,5 deben sumar 3,5 × 3 = 10,5|Ya tienes 3,0 + 3,6 = 6,6|Te falta 10,5 − 6,6 = 3,9
? El promedio de tres partidos es 10 puntos. En dos hiciste 8 y 9. ¿Cuánto hiciste en el otro?|13|10|12|Entre los tres deben sumar 30.
li2:Media: datos parejos¦Mediana: hay un dato extraño¦Moda: gustos, tallas¦Rango: qué tan abiertos >> ¿Cuál uso? >> Ninguna es la mejor siempre. Mira tus datos y pregúntate qué quieres contar.
`.trim();
MG_L.e2=`
pt2:7,7,7,7|4,10,4,10|Ana,Leo >> Mismo promedio, historias distintas >> Ana hace 7 puntos en cada partido. Leo hace 4, 10, 4 y 10. Los dos promedian 7. Si solo miras la media, parecen iguales, y no lo son.
? ¿De quién sabes mejor cuántos puntos hará mañana?|De Ana|De Leo|De los dos por igual|Mira quién cambia menos de un partido a otro.
pto:3,9,11,17|d >> Medir la dispersión >> La dispersión dice qué tan regados están los datos. Para medirla, mira a qué distancia queda cada uno de la media. Aquí la media es 10.
f:−7 − 1 + 1 + 7 = 0 >> Un problema >> Si sumas esas distancias con su signo, siempre da cero: los de abajo cancelan a los de arriba. La solución es elevarlas al cuadrado, porque así todas quedan positivas.
? ¿Para qué se elevan al cuadrado las distancias?|Para que no se cancelen|Para que suba la media|Para ordenar los datos|Piensa en qué pasa al sumar −7 y 7.
li:1. Halla la media¦2. Resta la media a cada dato¦3. Eleva al cuadrado¦4. Promedia: varianza¦5. Saca raíz: desviación >> La receta completa >> La varianza es el promedio de los cuadrados. La desviación estándar es la raíz de la varianza.
= Desviación de 3, 9, 11 y 17|Media: 40 ÷ 4 = 10|Restas: −7, −1, 1 y 7|Cuadrados: 49, 1, 1 y 49|Varianza: 100 ÷ 4 = 25|Desviación: la raíz de 25 es 5
vs:VARIANZA: 25 puntos al cuadrado¦DESVIACIÓN: 5 puntos >> ¿Por qué sacar la raíz? >> Porque al elevar al cuadrado también cambió la unidad, y nadie entiende qué es un punto al cuadrado. La raíz nos devuelve a los puntos normales.
? La varianza de unos datos es 36. ¿Cuál es la desviación estándar?|6|18|72|Busca el número que multiplicado por sí mismo da 36.
? Los datos son 5, 9, 5 y 9. ¿Cuál es la desviación estándar?|2|4|7|La media es 7. ¿A qué distancia está cada dato?
vs:TENGO TODOS LOS DATOS: ÷ n¦TENGO UNA MUESTRA: ÷ (n − 1) >> Un detalle de la calculadora >> Si tienes los datos de todos, divides entre cuántos son: es la poblacional, la que usamos aquí. Si solo tienes una muestra, se divide entre uno menos. Tu calculadora trae las dos.
pt2:29,30,30,31|18,24,36,42|Ruta A,Ruta B >> Leer la desviación >> Las dos rutas demoran 30 minutos en promedio. En la A los tiempos están juntos: desviación pequeña. En la B están regados: desviación grande.
? Tienes un examen a las 7. ¿Qué ruta escoges?|La A, que varía poco|La B, que a veces es rápida|Cualquiera, promedian igual|Un día la B se demoró 42 minutos.
pt2:2,4,6|7,9,11|Antes,Con 5 más >> Si a todos les suman lo mismo >> Todos los puntos se corren juntos. La media sube de 4 a 9, pero la separación entre ellos no cambia. La desviación queda igual.
? El profe le sube 1 punto a todo el curso. ¿Qué cambia?|Solo la media|Solo la desviación|Las dos medidas|¿Quedaron más separados entre ellos?
caja:2,3,7,10,12 >> Los cuartiles: cortar en cuatro >> Tres cortes parten los datos ordenados en cuatro grupos iguales. Debajo de Q1 queda el 25 %. Q2 es la mediana. Debajo de Q3 queda el 75 %.
= Cuartiles de 2, 3, 5, 7, 8, 10 y 12|Ya están ordenados. El del centro es 7: esa es Q2|A la izquierda quedan 2, 3 y 5. Su centro es 3: Q1|A la derecha quedan 8, 10 y 12. Su centro es 10: Q3
? Datos ordenados: 1, 4, 6, 9, 11, 15, 20. ¿Cuál es Q1?|4|6|9|La mediana es 9. Mira solo los tres de la izquierda.
caja:0,5,6,8,20 >> Leer un diagrama de caja >> Dentro de la caja está la mitad central de los datos. Los bigotes llegan hasta el menor y el mayor. Un bigote largo, como el de la derecha, avisa que ahí los datos están muy regados.
? En un examen quedaste justo en Q3. ¿Qué significa?|Superaste a cerca del 75 % del grupo|Respondiste bien el 75 % del examen|Quedaste en el tercer puesto|Los cuartiles comparan a unas personas con otras.
`.trim();
MG_L.e3=`
esc:0 Imposible,.5 Moneda,1 Seguro >> Un número para la suerte >> La probabilidad mide qué tan posible es algo. Va de 0, que es imposible, a 1, que es seguro. También se dice en porcentaje: 0,5 es 50 %.
? ¿Cuál de estos números NO puede ser una probabilidad?|1,3|0,02|1|Nada puede ser más que seguro.
bol:3r,5a,2v >> Favorables entre posibles >> Hay 10 bolas y 3 son rojas. La probabilidad de sacar una roja es 3 de 10. Esta cuenta sirve cuando todas las bolas tienen la misma oportunidad.
? En esa bolsa de 10 bolas hay 5 azules. ¿Cuál es la probabilidad de sacar una azul?|1/2|1/3|1/5|Son 5 de 10. Simplifica.
dad:2,4,6 >> Con un dado >> Hay 6 caras posibles. Los pares son 2, 4 y 6: sirven tres. La probabilidad es 3 de 6, o sea un medio.
= ¿Cuál es la probabilidad de sacar un número primo?|Un primo solo se divide entre 1 y él mismo. El 1 no cuenta como primo|En el dado son primos 2, 3 y 5|3 de 6 = 1/2
? Lanzas un dado. ¿Cuál es la probabilidad de sacar más de 4?|1/3|1/2|2/3|Solo sirven 5 y 6.
f:P(no A) = 1 − P(A) >> Calcular lo contrario >> O pasa, o no pasa: entre las dos suman 1. Si hay 30 % de probabilidad de lluvia, hay 70 % de que no llueva. A veces este camino es mucho más corto.
? La probabilidad de ganar una rifa es 0,15. ¿Cuál es la de no ganarla?|0,85|0,15|1,15|Entre las dos deben sumar 1.
arb:½ cara,½ sello|½ cara,½ sello|0 >> Dos cosas seguidas: multiplica >> Lanzas dos monedas. El árbol muestra cuatro caminos. Cara y cara es uno de los cuatro. Por eso se multiplica: un medio por un medio es un cuarto.
? Lanzas una moneda 3 veces. ¿Cuál es la probabilidad de que salgan tres caras?|1/8|1/6|1/2|Multiplica 1/2 por sí mismo tres veces.
e:🪙 🪙 🪙 🤨 >> La moneda no tiene memoria >> Salieron cinco caras seguidas. ¿Ahora le toca a sello? No. La moneda no recuerda nada y sigue siendo un medio. Mucha gente pierde plata en los juegos de azar por creer lo contrario.
? Van cuatro sellos seguidos. ¿Cuál es la probabilidad de que ahora salga cara?|1/2|4/5|1/5|Los lanzamientos anteriores no cambian la moneda.
bar:70,56,51|10,100,1000 >> Entonces, ¿qué significa un medio? >> La gráfica es un ejemplo del porcentaje de caras. En 10 lanzamientos puede salir algo raro, como 70 %. Mientras más lanzas, más se acerca a 50 %.
arb:5/8 negra,3/8 blanca|4/7 negra,3/7 blanca;5/7 negra,2/7 blanca|0 >> Sin devolver la bola >> Hay 5 negras y 3 blancas. Si sacas una negra y no la devuelves, quedan 7 bolas y solo 4 negras. La segunda probabilidad cambió.
= ¿Cuál es la probabilidad de que las dos sean negras?|La primera: 5 de 8|La segunda: 4 de 7|Se multiplica: 5/8 · 4/7 = 20/56|Se simplifica entre 4: 5/14
? Hay 4 rojas y 2 azules. Sacas una roja y no la devuelves. ¿Cuál es la probabilidad de que la siguiente sea roja?|3/5|4/6|3/6|Quedan 5 bolas. ¿Cuántas son rojas?
f:P(A o B) = P(A) + P(B) >> Una o la otra: suma >> Sacar 1 o sacar 6 en un dado: un sexto más un sexto, un tercio. Se suma así cuando no pueden pasar las dos a la vez.
conj:Par|Mayor que 3|2|4,6|5 >> ¿Y si pueden pasar las dos? >> Par o mayor que 3. Si sumas tres sextos y tres sextos da 1, y es falso: contaste dos veces el 4 y el 6. Réstalos una vez y quedan cuatro sextos.
dd:7 >> Dos dados >> Hay 6 por 6, 36 parejas posibles. Seis de ellas suman 7. La probabilidad es 6 de 36, o sea un sexto.
? ¿Por qué con dos dados sale más veces 7 que 2?|Hay más parejas que suman 7|El 7 es un número mayor|El 7 está en la mitad del dado|¿De cuántas formas puedes sumar 2? Solo con 1 y 1.
`.trim();
MG_L.e4=`
arb:👕,👔|👟,👞,🥾 >> Contar sin contar uno por uno >> Tienes 2 camisas y 3 pares de zapatos. Con cada camisa puedes usar cualquiera de los 3 pares. El árbol tiene 6 caminos: 6 pintas.
f:3 × 2 × 2 = 12 >> La regla: multiplica los pasos >> Si son 3 camisas, 2 pantalones y 2 pares de zapatos, multiplicas las opciones de cada paso. Se llama principio multiplicativo.
? Un almuerzo lleva una sopa entre 4 y un jugo entre 3. ¿Cuántos almuerzos distintos hay?|12|7|16|Con cada sopa puedes escoger cualquier jugo.
= ¿Cuántas claves de tres cifras hay?|Cada cifra tiene 10 opciones: del 0 al 9|Si se pueden repetir: 10 × 10 × 10 = 1.000|Si no se pueden repetir, cada vez queda una menos: 10 × 9 × 8 = 720
? Escribes un código con 2 letras, escogidas entre 5. Se pueden repetir. ¿Cuántos códigos hay?|25|20|10|En la segunda posición vuelves a tener las 5.
perm:Ana,Leo,Sol >> Ordenar a todos >> Tres personas hacen fila. Para el primer puesto hay 3 opciones, para el segundo quedan 2 y para el último 1. Son 3 por 2 por 1: 6 filas.
f:5! = 5 × 4 × 3 × 2 × 1 = 120 >> El factorial >> Multiplicar un número por todos los que le siguen hacia abajo hasta 1 se llama factorial. Se escribe con un signo de admiración. Dice de cuántas formas se ordenan todos.
? ¿De cuántas formas se pueden sentar 4 personas en 4 sillas?|24|16|10|Es 4 factorial: 4 × 3 × 2 × 1.
vs:IMPORTA EL ORDEN: podio, clave¦NO IMPORTA: equipo, comité >> La pregunta que lo decide todo >> Si cambio el orden, ¿obtengo algo distinto? En un podio, sí: ganar no es lo mismo que quedar de segundo. En un equipo, no: son las mismas personas.
? ¿En cuál de estos casos importa el orden?|La clave de un celular|Las frutas de un jugo|Las personas de un comité|Cámbiale el orden y mira si sigue funcionando igual.
f:Podio de 8: 8 × 7 × 6 = 336 >> Permutación: hay puestos >> Corren 8 personas y hay oro, plata y bronce. Empieza como un factorial, pero te detienes cuando se acaban los puestos.
? Corren 6 personas. ¿De cuántas formas pueden quedar el primero y el segundo?|30|15|36|6 opciones para el primero y 5 para el segundo.
pares:Ana,Leo,Sol,Iván,Eva >> Combinación: borrar los repetidos >> Escoges 2 entre 5 para la misma tarea. Con orden serían 5 por 4, 20. Pero Ana con Leo es lo mismo que Leo con Ana. Cada pareja sale dos veces: 20 entre 2 es 10.
? Seis amigos se dan un abrazo, todos con todos. ¿Cuántos abrazos hay?|15|30|12|Son 6 × 5, pero cada abrazo quedó contado dos veces.
= ¿Cuántos grupos de 3 se forman con 5 personas?|Con orden: 5 × 4 × 3 = 60|Cada grupo de 3 se puede ordenar de 3! = 6 formas|Así que cada grupo quedó contado 6 veces|60 ÷ 6 = 10 grupos
f:nCr = n! / (r!(n − r)!) >> La misma idea en fórmula >> La n es cuántos hay y la r cuántos escoges. La fórmula cuenta todos los órdenes y los divide para quitar los repetidos. No hay nada nuevo.
= Comprobarlo con 2 entre 5|n = 5 y r = 2|Arriba: 5! = 120|Abajo: 2! × 3! = 2 × 6 = 12|120 ÷ 12 = 10, igual que en la tabla
? ¿Cuántos comités de 3 personas salen de un grupo de 6?|20|120|18|6 × 5 × 4 = 120. Ahora divide entre las 6 formas de ordenar a 3.
f:5 números entre 43 = 962.598 >> ¿Y una lotería? >> Escoger 5 números entre 43 tiene casi un millón de combinaciones. Con un tiquete tienes una sola. Contar te ayuda a saber cuándo un juego está en tu contra.
li:Varios pasos: multiplica¦Ordenar a todos: factorial¦Hay puestos: permutación¦Solo un grupo: combinación >> Tu guía rápida >> Lee el problema y pregunta: ¿son pasos?, ¿se usan todos?, ¿importa el orden? Con eso ya sabes qué cuenta hacer.
`.trim();
/* ---------- LYAN ---------- */
MG_L.a5=`
e:🧒 🗣️ 📊 >> ¿Qué es una gráfica? >> En un salón preguntaron: ¿cuál es tu fruta favorita? Todos contestaron. Una gráfica es un dibujo que muestra las respuestas para entenderlas rápido.
bar:4,7,2|🍎,🍌,🍇 >> Cada barra cuenta algo >> Debajo está el nombre y arriba el número. La barra de la manzana llega a 4. Quiere decir que 4 niños escogieron manzana.
? ¿Cuántos votos tiene el gato?|3|5|8|Busca el nombre Gato y mira hasta dónde sube su barra.|5,3,8;Perro,Gato,Pez;Mascota favorita
bar:4,7,2|🍎,🍌,🍇 >> La más alta y la más baja >> La barra más alta es la del banano: es la fruta que más gusta. La más baja es la de la uva: es la que menos votos tiene.
? ¿Cuál deporte tiene menos votos?|Baile|Fútbol|Natación|Busca la barra más bajita.|9,2,6;Fútbol,Baile,Natación;Deporte favorito
f:7 − 4 = 3 >> ¿Cuántos más? >> El banano tiene 7 votos y la manzana tiene 4. Para saber cuántos más tiene el banano, restamos. Tiene 3 votos más.
? ¿Cuántos votos más tiene el azul que el verde?|4|10|7|El azul tiene 7 y el verde tiene 3. Resta.|5,7,3;Rojo,Azul,Verde;Color favorito
f:4 + 7 + 2 = 13 >> ¿Cuántos en total? >> Para saber cuántos niños contestaron, sumamos todas las barras. Contestaron 13 niños.
= En una granja hay 6 vacas, 3 caballos y 8 gallinas|¿De cuál hay más? La barra más alta sería la de las gallinas|¿Cuántas vacas más que caballos? 6 − 3 = 3|¿Cuántos animales hay? 6 + 3 + 8 = 17
? ¿Cuántos libros se leyeron en total?|11|5|9|Suma las tres barras.|4,2,5;Lunes,Martes,Miércoles;Libros leídos
li:1. Leo el título¦2. Leo los nombres¦3. Miro los números¦4. Comparo las barras >> Siempre en este orden >> Si no lees el título, no sabes de qué habla la gráfica. Por eso va primero.
`.trim();
MG_L.a18=`
e:🗳️ 🐶 🐱 🐟 >> Una encuesta >> ¿Cuál es la mascota favorita del salón? Para saberlo, le hacemos la misma pregunta a todos. Eso es una encuesta. Las respuestas se llaman datos.
? Quieres saber qué sabor de helado prefiere tu salón. ¿Qué haces?|Le pregunto a todo el salón|Le pregunto a mi mejor amigo|Escojo el que me gusta a mí|Necesitas la respuesta de todos.
pal:7,4,2|🐶,🐱,🐟 >> Contar con palitos >> Por cada voto hacemos un palito. El quinto palito va atravesado. Así cada paquete tiene 5 y contamos rápido: 5, 6, 7.
? Tienes 2 paquetes de cinco palitos y 3 palitos sueltos. ¿Cuántos votos son?|13|5|23|Cada paquete vale 5: cinco, diez… y los sueltos.
li:Perro: 7 votos¦Gato: 4 votos¦Pez: 2 votos >> La tabla >> Ahora cambiamos los palitos por números. En una tabla, cada fila tiene un nombre y una cantidad.
bar:7,4,2|🐶,🐱,🐟 >> De la tabla a la gráfica >> Cada fila se vuelve una barra. La barra del perro sube hasta 7. Son los mismos datos, pero en dibujo.
f:La moda es el perro 🐶 >> El que más se repite >> La respuesta que más se repite se llama moda. En este salón la moda es el perro, con 7 votos.
? ¿Cuál es la moda?|Fresa|Mango|Uva|Es la que tiene más votos.|4,8,6;Mango,Fresa,Uva;Fruta favorita
pic:🍎|3,1,4|Lun,Mar,Mié|2 >> Gráficas con dibujos >> Se llama pictograma. Mira la nota de abajo: aquí cada manzana vale 2. El lunes hay 3 manzanas dibujadas, así que se comieron 6.
? Cada estrella vale 5 puntos. Tienes 4 estrellas. ¿Cuántos puntos son?|20|4|9|Cuenta de 5 en 5, cuatro veces.
esc:0 Imposible,.5 Posible,1 Seguro| >> ¿Puede pasar? >> Que después del lunes siga el martes es seguro. Que mañana llueva es posible. Que un perro hable con palabras es imposible.
? En una bolsa solo hay bolas rojas. Sacas una bola azul. ¿Cómo es eso?|Imposible|Posible|Seguro|¿Hay alguna bola azul en la bolsa?
= Votos del salón: rojo 4, azul 7 y verde 2|¿Cuál es la moda? El azul, porque tiene más votos|¿Cuántos niños votaron? 4 + 7 + 2 = 13|¿Cuántos más votaron por azul que por rojo? 7 − 4 = 3
`.trim();
MG_L.c5=`
bar:6,9,4|Lun,Mar,Mié >> Los datos cuentan historias >> Una tienda anotó cuántos helados vendió cada día. El martes vendió 9. ¿Qué crees que pasó? Quizás hizo más calor. Los datos nos ayudan a hacernos preguntas.
? ¿Cuántos helados más se vendieron el sábado que el jueves?|7|17|12|El sábado se vendieron 12 y el jueves 5. Resta.|5,8,12;Jueves,Viernes,Sábado;Helados vendidos
pic:⚽|4,2,5|3A,3B,3C|3 >> Mira siempre cuánto vale cada dibujo >> En este pictograma cada balón vale 3 goles. El curso 3A tiene 4 balones dibujados: 4 por 3 son 12 goles.
? Cada libro dibujado vale 4 libros leídos. Hay 6 dibujos. ¿Cuántos libros se leyeron?|24|10|6|Multiplica los dibujos por lo que vale cada uno.
esc:0 Imposible,.5 Posible,1 Seguro| >> El azar >> Hay cosas que nadie puede saber antes de que pasen. Eso es el azar. Algo puede ser imposible, posible o seguro.
? Lanzas un dado normal y sale 7. ¿Cómo es eso?|Imposible|Posible|Seguro|¿Hasta qué número llega el dado?
bol:6r,2a >> Más probable y menos probable >> En la bolsa hay 6 bolas rojas y 2 azules. Sacas una sin mirar. Es más probable que sea roja, porque hay más. Pero también podría salir azul.
? En la bolsa hay 6 rojas y 2 azules. Sacas una y sale azul. ¿Qué pasó?|Algo posible, pero menos probable|Algo que era imposible|Algo que era seguro|¿Había bolas azules en la bolsa?
dad:1,2,3,4,5,6 >> Un dado justo >> El dado tiene 6 caras iguales. Ninguna sale más fácil que otra. Todas tienen la misma posibilidad.
? Lanzaste el dado y salió 6. Lo lanzas otra vez. ¿Qué puede salir?|Cualquier número del 1 al 6|Otra vez el 6, seguro|Todos menos el 6|El dado no recuerda lo que salió.
= ¿Qué es más fácil: sacar cara en una moneda o sacar 6 en un dado?|La moneda tiene 2 lados y uno es cara|El dado tiene 6 lados y uno solo es el 6|Es más fácil sacar cara: hay menos opciones para fallar
? Quieres sacar una bola verde. ¿Qué bolsa escoges?|La que tiene 5 verdes y 1 roja|La que tiene 5 verdes y 9 rojas|La que tiene 1 verde y 5 rojas|Busca la bolsa donde casi todas sean verdes.
`.trim();

/* ---------- visuales ---------- */
const E5C=["#4F46E5","#0EA5E9","#16A34A","#F59E0B","#EC4899","#8B5CF6"];
function e5Med(L){const s=L.slice().sort(function(a,b){return a-b;}),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function e5Mean(L){return L.reduce(function(a,b){return a+b;},0)/L.length;}
function e5N(v){return String(Math.round(v*100)/100).replace(".",",");}
function e5Ax(c,x,y,w,lo,hi){const X=function(v){return x+(v-lo)/(hi-lo)*w;},sp=hi-lo,st=sp>24?10:sp>14?5:sp>7?2:1;c.strokeStyle="#475569";c.lineWidth=2.5;c.beginPath();c.moveTo(x-8,y);c.lineTo(x+w+8,y);c.stroke();for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st){c.beginPath();c.moveTo(X(v),y-4);c.lineTo(X(v),y+4);c.stroke();shTx(c,String(v),X(v),y+15,13,"#475569");}return X;}
/* puntos apilados sobre su valor */
function e5Dots(c,X,y,L,r,col,t){const n={};L.slice().sort(function(a,b){return a-b;}).forEach(function(v,i){n[v]=(n[v]||0)+1;const k=shIn(t,.15+i*.15);c.globalAlpha=k;c.fillStyle=col;c.beginPath();c.arc(X(v),y-r-2-(n[v]-1)*(r*2+2)-(1-k)*18,r,0,7);c.fill();c.globalAlpha=1;});}
Object.assign(SH_D,{
 niv:function(c,B,a,t){const L=a.split(",").map(Number),n=L.length,h=B.h,m=e5Mean(L),mx=Math.max.apply(null,L),k=Math.max(0,Math.min(1,(t-1.6)/1.6)),e=k*k*(3-2*k),b=B.y+h-14,H=h-56,w=(B.w-40)/n;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");L.forEach(function(v,i){const q=v+(m-v)*e,bh=q/mx*H,x=B.x+20+w*i+w*.14;c.fillStyle=E5C[i%6];agRR(c,x,b-bh,w*.72,bh,7);c.fill();shTx(c,k>=1?e5N(m):k>0?"":String(v),x+w*.36,b-bh-12,17,"#1E293B");});c.globalAlpha=Math.max(0,Math.min(1,(t-3)/.5));shTx(c,"Media = "+e5N(m),B.x+B.w/2,B.y+17,17,"#B91C1C");c.setLineDash([6,5]);c.strokeStyle="#DC2626";c.lineWidth=2.5;c.beginPath();c.moveTo(B.x+12,b-m/mx*H);c.lineTo(B.x+B.w-12,b-m/mx*H);c.stroke();c.setLineDash([]);c.globalAlpha=1;},
 pto:function(c,B,a,t){const p=a.split("|"),L=p[0].split(",").map(Number),md=p[1],h=B.h,m=e5Mean(L),lo=Math.min.apply(null,L)-1,hi=Math.max.apply(null,L)+1,y=B.y+h*(md==="d"?.76:.6),x=B.x+26,w=B.w-52;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");const X=e5Ax(c,x,y,w,lo,hi);
  if(md==="d"){const S=L.slice().sort(function(a,b){return a-b;});c.strokeStyle="#DC2626";c.lineWidth=2.5;c.setLineDash([5,4]);c.beginPath();c.moveTo(X(m),B.y+24);c.lineTo(X(m),y);c.stroke();c.setLineDash([]);shTx(c,"Media "+e5N(m),X(m),B.y+14,14,"#B91C1C");S.forEach(function(v,i){const k=shIn(t,.8+i*.6),yy=B.y+h*(.27+i*.4/S.length),d=v-m;if(k<=0)return;const up=d>0;c.globalAlpha=k;shArrow(c,X(m),yy,X(m)+(X(v)-X(m))*k,yy,up?"#16A34A":"#7C3AED",3);shTx(c,(up?"+":"−")+e5N(Math.abs(d)),X(m)+(up?-20:20),yy,15,up?"#15803D":"#6D28D9");c.globalAlpha=1;});e5Dots(c,X,y,L,7,"#4F46E5",9);return;}
  e5Dots(c,X,y,L,Math.min(9,w/(hi-lo)*.46),"#4F46E5",t);
  if(md==="m"){const k=shIn(t,1.2),q=Math.sin(t*2)*.8;c.globalAlpha=k;c.fillStyle="#DC2626";c.beginPath();c.moveTo(X(m),y+25+q);c.lineTo(X(m)-13,y+45);c.lineTo(X(m)+13,y+45);c.closePath();c.fill();shTx(c,"Media "+e5N(m),X(m),y+57,15,"#B91C1C");const M=e5Med(L);c.globalAlpha=shIn(t,2.2);shArrow(c,X(M),B.y+30,X(M),B.y+46,"#15803D",3);shTx(c,"Mediana "+e5N(M),X(M),B.y+18,15,"#15803D",0);c.globalAlpha=1;}
  if(md==="r"){const k=shIn(t,1.2),A=Math.min.apply(null,L),Z=Math.max.apply(null,L),yy=y+36;c.globalAlpha=k;const u=(X(A)+X(Z))/2;shArrow(c,u,yy,X(A)+(1-k)*30,yy,"#DB2777",3.5);shArrow(c,u,yy,X(Z)-(1-k)*30,yy,"#DB2777",3.5);shTx(c,"Rango: "+Z+" − "+A+" = "+(Z-A),u,yy+18,16,"#BE185D");c.globalAlpha=1;}},
 pt2:function(c,B,a,t){const p=a.split("|"),P=p[0].split(",").map(Number),Q=p[1].split(",").map(Number),N=p[2].split(","),T=P.concat(Q),h=B.h,lo=Math.min.apply(null,T)-1,hi=Math.max.apply(null,T)+1,w=B.w-52,x=B.x+26;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");[P,Q].forEach(function(L,i){const y=B.y+h*(i?.86:.4),m=e5Mean(L);const X=e5Ax(c,x,y,w,lo,hi);e5Dots(c,X,y,L,Math.min(7.5,h*.032,w/(hi-lo)*.46),i?"#DB2777":"#4F46E5",t-i*.7);shTx(c,N[i],B.x+14,B.y+h*(i?.57:.09),15,i?"#BE185D":"#4338CA","left");shTx(c,"media "+e5N(m),B.x+B.w-14,B.y+h*(i?.57:.09),14,"#B91C1C","right");c.strokeStyle="#DC2626";c.lineWidth=2;c.setLineDash([4,3]);c.beginPath();c.moveTo(X(m),y-h*.24);c.lineTo(X(m),y);c.stroke();c.setLineDash([]);});},
 ord:function(c,B,a,t){const L=a.split(",").map(Number),n=L.length,h=B.h,I=L.map(function(_,i){return i;}).sort(function(p,q){return L[p]-L[q];}),pos=[],u=Math.min(56,(B.w-24)/n),x0=B.x+(B.w-u*n)/2,y=B.y+h*.48,k=Math.max(0,Math.min(1,(t-1.4)/1.6)),e=k*k*(3-2*k),md=n%2?[(n-1)/2]:[n/2-1,n/2];I.forEach(function(j,i){pos[j]=i;});shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");shTx(c,k<=0?"Desordenados":k<1?"Ordenando…":"De menor a mayor",B.x+B.w/2,B.y+h*.14,16,"#475569");
  L.forEach(function(v,j){const x=x0+u*(j+(pos[j]-j)*e+.5),on=k>=1&&md.indexOf(pos[j])>=0,yy=y-Math.sin(e*Math.PI)*(pos[j]>j?18:-18);c.fillStyle=on?"#16A34A":"#E0E7FF";agRR(c,x-u*.42,yy-u*.42,u*.84,u*.84,9);c.fill();shTx(c,String(v),x,yy+1,22,on?"#fff":"#312E81");});
  if(k>=1){c.globalAlpha=shIn(t,3.1);const x=B.x+B.w/2;shArrow(c,x,y+u*.42+26,x,y+u*.42+7,"#15803D",3.5);shTx(c,"Mediana = "+e5N(e5Med(L)),x,y+u*.42+39,18,"#15803D");c.globalAlpha=1;}},
 caja:function(c,B,a,t){const L=a.split(",").map(Number),h=B.h,y=B.y+h*.45,x=B.x+26,w=B.w-52;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");const X=e5Ax(c,x,B.y+h*.84,w,Math.min(0,L[0]),L[4]+1),H=h*.2,k=shIn(t,.3);c.strokeStyle="#4338CA";c.lineWidth=3;c.beginPath();c.moveTo(X(L[0]),y);c.lineTo(X(L[1]),y);c.moveTo(X(L[3]),y);c.lineTo(X(L[4]),y);[0,4].forEach(function(i){c.moveTo(X(L[i]),y-H*.5);c.lineTo(X(L[i]),y+H*.5);});c.stroke();c.fillStyle="#C7D2FE";c.globalAlpha=k;c.fillRect(X(L[1]),y-H,X(L[3])-X(L[1]),H*2);c.strokeRect(X(L[1]),y-H,X(L[3])-X(L[1]),H*2);c.globalAlpha=1;c.strokeStyle="#DC2626";c.lineWidth=4;c.beginPath();c.moveTo(X(L[2]),y-H);c.lineTo(X(L[2]),y+H);c.stroke();
  /* si Q1, Q2 y Q3 quedan muy juntos, los nombres suben en escalera */
  const tight=X(L[2])-X(L[1])<30||X(L[3])-X(L[2])<30;[["Q1",1,"#4338CA"],["Q2",2,"#B91C1C"],["Q3",3,"#4338CA"]].forEach(function(z,i){c.globalAlpha=shIn(t,.8+i*.6);shTx(c,z[0],X(L[z[1]])+(tight?(i-1)*13:0),y-H-13,15,z[2]);c.globalAlpha=1;});c.globalAlpha=shIn(t,2.8);shTx(c,"La caja: el 50 % del centro",B.x+B.w/2,B.y+h*.72,13,"#475569");c.globalAlpha=1;},
 esc:function(c,B,a,t){const nn=a.slice(-1)==="|",L=a.replace("|","").split(",").map(function(s){const i=s.indexOf(" ");return[+s.slice(0,i),s.slice(i+1)];}),h=B.h,x=B.x+44,w=B.w-88,y=B.y+h*.52,g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,"#DC2626");g.addColorStop(.5,"#FACC15");g.addColorStop(1,"#16A34A");shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle=g;agRR(c,x-8,y-11,w+16,22,11);c.fill();L.forEach(function(l,i){const X=x+w*l[0],k=shIn(t,.3+i*.7);c.globalAlpha=k;c.fillStyle="#1E1B4B";c.beginPath();c.arc(X,y,8,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(X,y,3.5,0,7);c.fill();shTx(c,l[1],X,y-30,15,"#1E1B4B");if(!nn)shTx(c,l[0]===.5?"0,5":String(l[0]),X,y+29,18,"#1E1B4B");c.globalAlpha=1;});},
 bol:function(c,B,a,t){const C={r:["#DC2626","rojas"],a:["#2563EB","azules"],v:["#16A34A","verdes"]},G=a.split(",").map(function(s){return[parseInt(s,10),s.slice(-1)];}),n=G.reduce(function(s,g){return s+g[0];},0),h=B.h,cx=B.x+B.w*.33,cy=B.y+h*.56,R=Math.min(B.w*.27,h*.4);shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle="#FDE68A";c.strokeStyle="#92400E";c.lineWidth=3;c.beginPath();c.moveTo(cx-R*.5,cy-R*.95);c.quadraticCurveTo(cx-R*1.25,cy+R*.2,cx-R*.75,cy+R*.85);c.quadraticCurveTo(cx,cy+R*1.12,cx+R*.75,cy+R*.85);c.quadraticCurveTo(cx+R*1.25,cy+R*.2,cx+R*.5,cy-R*.95);c.closePath();c.fill();c.stroke();
  /* mezcla fija: los colores quedan intercalados, no por grupos */
  const S=[];G.forEach(function(g){for(let i=0;i<g[0];i++)S.push(g[1]);});const M=S.map(function(s,i){return[s,(i*7+3)%n+i/99];}).sort(function(p,q){return p[1]-q[1];}),W=[2,3,3,2,2],r=R*.21;let i=0;for(let f=0;f<4&&i<n;f++){const q=Math.min(n-i,n<=8?[2,3,3][f]||0:[2,3,3,2][f]);for(let j=0;j<q;j++,i++){const k=shIn(t,.2+i*.09);c.globalAlpha=k;c.fillStyle=C[M[i][0]][0];c.beginPath();c.arc(cx+(j-(q-1)/2)*r*2.35,cy+R*.72-f*r*2.2-(1-k)*30,r,0,7);c.fill();c.globalAlpha=1;}}
  G.forEach(function(g,i){const y=B.y+h*(.5+(i-(G.length-1)/2)*.22);c.globalAlpha=shIn(t,1+i*.4);c.fillStyle=C[g[1]][0];c.beginPath();c.arc(B.x+B.w*.68,y,8,0,7);c.fill();shTx(c,g[0]+" "+C[g[1]][1],B.x+B.w*.68+15,y+1,17,"#1E1B4B","left");c.globalAlpha=1;});},
 dad:function(c,B,a,t){const on=a.split(",").map(Number),h=B.h,u=Math.min((B.w-40)/3,(h-24)/2),x0=B.x+(B.w-u*3)/2,y0=B.y+(h-u*2)/2,P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");for(let n=1;n<=6;n++){const x=x0+u*((n-1)%3+.5),y=y0+u*(Math.floor((n-1)/3)+.5),s=u*.4,k=on.indexOf(n)>=0?shIn(t,.5+on.indexOf(n)*.45):0;c.globalAlpha=k||on.indexOf(n)>=0?1:.45;c.fillStyle=k>.05?"#DCFCE7":"#fff";c.strokeStyle=k>.05?"#16A34A":"#94A3B8";c.lineWidth=k>.05?4:2;agRR(c,x-s,y-s,s*2,s*2,10);c.fill();c.stroke();c.fillStyle="#1E293B";P[n].forEach(function(q){c.beginPath();c.arc(x+q[0]*s*.52,y+q[1]*s*.52,s*.16,0,7);c.fill();});c.globalAlpha=1;}},
 /* árbol de dos pasos; «0» resalta el primer camino */
 arb:function(c,B,a,t){const p=a.split("|"),A=p[0].split(","),S=p[1].split(";").map(function(s){return s.split(",");}),hi=p[2]==="0",h=B.h,n=A.length,m=S[0].length,N=n*m,x0=B.x+18,x1=B.x+B.w*.4,x2=B.x+B.w*.8,yL=function(i){return B.y+14+(h-28)*(i+.5)/N;},Y1=function(i){return(yL(i*m)+yL(i*m+m-1))/2;},yc=B.y+h/2;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");
  const emo=/[^\x00-\x7F½áéíóúñ]/.test(A[0]),T=function(s,x,y,col){const i=s.indexOf(" ");if(i<0)return shTx(c,s,x,y,emo?25:16,col);shTx(c,s.slice(0,i),x-3,y,17,col,"right");shTx(c,s.slice(i+1),x+3,y,14,"#1E1B4B","left");},Ln=function(x,y,X,Y,k,on){c.strokeStyle=on?"#16A34A":"#94A3B8";c.lineWidth=on?4:2.2;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(x+(X-x)*k,y+(Y-y)*k);c.stroke();},g=emo?18:36;
  for(let i=0;i<n;i++){const k=shIn(t,.2+i*.3);Ln(x0,yc,x1-g,Y1(i),k,hi&&!i);for(let j=0;j<m;j++)Ln(x1+(emo?18:44),Y1(i),x2-g,yL(i*m+j),shIn(t,1.1+(i*m+j)*.28),hi&&!i&&!j&&t>2.6);}
  c.fillStyle="#1E1B4B";c.beginPath();c.arc(x0,yc,5,0,7);c.fill();for(let i=0;i<n;i++){c.globalAlpha=shIn(t,.4+i*.3);T(A[i],x1,Y1(i),"#4338CA");for(let j=0;j<m;j++){c.globalAlpha=shIn(t,1.3+(i*m+j)*.28);T((S[i]||S[0])[j],x2,yL(i*m+j),hi&&!i&&!j?"#15803D":"#BE185D");if(emo)shTx(c,String(i*m+j+1),B.x+B.w-16,yL(i*m+j),14,"#64748B");}c.globalAlpha=1;}},
 dd:function(c,B,a,t){const g=+a,h=B.h,u=Math.min((h-20)/7,(B.w*.62)/7),x0=B.x+14,y0=B.y+(h-u*7)/2;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){if(!i&&!j)continue;const x=x0+u*j,y=y0+u*i,hd=!i||!j,s=i+j,on=!hd&&s===g&&t>.8+j*.25;c.fillStyle=hd?(i?"#DBEAFE":"#FCE7F3"):on?"#16A34A":"#F1F5F9";agRR(c,x+1,y+1,u-2,u-2,4);c.fill();shTx(c,String(hd?i||j:s),x+u/2,y+u/2+1,Math.min(15,u*.62),hd?(i?"#1D4ED8":"#BE185D"):on?"#fff":"#64748B");}const x=(x0+u*7+B.x+B.w)/2;shTx(c,"Suma "+g,x,B.y+h*.3,17,"#15803D");c.globalAlpha=shIn(t,2.5);shTx(c,"6 de 36",x,B.y+h*.5,17,"#1E1B4B");shTx(c,"= 1/6",x,B.y+h*.68,20,"#1E1B4B");c.globalAlpha=1;},
 perm:function(c,B,a,t){const N=a.split(","),h=B.h,O=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],w=(B.w-30)/2,rh=(h-20)/3;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");O.forEach(function(o,i){const x=B.x+12+(i%2)*(w+6),y=B.y+10+rh*Math.floor(i/2);c.globalAlpha=shIn(t,.2+i*.45);o.forEach(function(k,j){const u=w/3;c.fillStyle=E5C[k];agRR(c,x+u*j+1.5,y+rh*.2,u-3,rh*.6,7);c.fill();shTx(c,N[k],x+u*(j+.5),y+rh*.5+1,15,"#fff");});c.globalAlpha=1;});},
 /* tabla de parejas: la diagonal no existe y la mitad de abajo repite */
 pares:function(c,B,a,t){const N=a.split(","),n=N.length,h=B.h,ux=(B.w-20)/(n+1),uy=(h-16)/(n+1),x0=B.x+10,y0=B.y+8;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");for(let i=-1;i<n;i++)for(let j=-1;j<n;j++){if(i<0&&j<0)continue;const x=x0+ux*(j+1),y=y0+uy*(i+1),cx=x+ux/2,cy=y+uy/2;if(i<0||j<0){shTx(c,N[i<0?j:i],cx,cy+1,14,"#1E1B4B");continue;}const dg=i===j,rp=i>j;c.fillStyle=dg?"#E2E8F0":rp&&t>2?"#FECACA":"#BBF7D0";agRR(c,x+1.5,y+1.5,ux-3,uy-3,5);c.fill();if(!dg){c.globalAlpha=rp?1:shIn(t,.3+(i+j)*.12);shTx(c,rp&&t>2?"✗":"✓",cx,cy+1,15,rp&&t>2?"#B91C1C":"#15803D");c.globalAlpha=1;}}},
 pal:function(c,B,a,t){const p=a.split("|"),V=p[0].split(",").map(Number),N=p[1].split(","),h=B.h,rh=(h-12)/V.length;let q=0;shCard(c,B.x,B.y,B.w,h,20,"#FFFBEB");V.forEach(function(v,i){const y=B.y+6+rh*(i+.5),H=Math.min(17,rh*.34);shTx(c,N[i],B.x+30,y+1,27,"#000");c.strokeStyle="#92400E";c.lineWidth=4;c.lineCap="round";for(let j=0;j<v;j++,q++){const k=shIn(t,.2+q*.28);if(k<=0)continue;const g=Math.floor(j/5),s=j%5,x=B.x+64+g*74;c.globalAlpha=k;c.beginPath();if(s<4){c.moveTo(x+s*13,y-H);c.lineTo(x+s*13,y+H);}else{c.strokeStyle="#DC2626";c.moveTo(x-8,y+H*.75);c.lineTo(x+47,y-H*.75);}c.stroke();c.strokeStyle="#92400E";c.globalAlpha=1;}c.globalAlpha=shIn(t,.3+q*.28);shTx(c,String(v),B.x+B.w-24,y+1,22,"#1E1B4B");c.globalAlpha=1;});},
 pic:function(c,B,a,t){const p=a.split("|"),V=p[1].split(",").map(Number),N=p[2].split(","),h=B.h,rh=(h-44)/V.length;shCard(c,B.x,B.y,B.w,h,20,"#F0FDF4");V.forEach(function(v,i){const y=B.y+8+rh*(i+.5);shTx(c,N[i],B.x+14,y+1,17,"#1E1B4B","left");for(let j=0;j<v;j++){c.globalAlpha=shIn(t,.2+i*.5+j*.15);shTx(c,p[0],B.x+76+j*36,y+1,25,"#000");}c.globalAlpha=1;});c.fillStyle="#DCFCE7";agRR(c,B.x+12,B.y+h-34,B.w-24,26,9);c.fill();shTx(c,"Cada "+p[0]+" vale "+p[3],B.x+B.w/2,B.y+h-20,16,"#166534");}
});
["niv","pto","pt2","ord","caja","esc","bol","dad","arb","dd","perm","pares","pal","pic"].forEach(function(z){const g=SH_D[z];SH_D[z]=function(c,B,a,t,k){const f=Math.max(1,B.w/300);c.save();c.scale(f,f);g(c,{x:B.x/f,y:B.y/f,w:B.w/f,h:B.h/f},a,t,k);c.restore();};});
