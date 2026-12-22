"use strict";
/* ============ CLASES COMPLETAS DE BASES DE MATEMÁTICAS ============ z1–z10: lo que sostiene a 10.º. Mismo formato de clases.js.
   Dibujos: bal:izq|der|acción;… (balanza por etapas) · area:3|x,4 (área = producto) · mfr:2,3,4,5 (fracción de fracción) · cien:20 (porcentaje) ·
   tab:0,1,2|1,3,5|x,y · maq:2,1|3 (y = 2x + 1, entra 3) · cdr:1 (cuadrantes) · dosa:90,35 (dos ángulos que completan) · cruz:70 ·
   sumt:50,60 (los tres ángulos hacen media vuelta) · pit:3,4,5 (cuadrados sobre los lados) · sem:3,4,5|2 (semejantes) · dcu:5 (x² − 25) */
MG_L.z1=`
e:🌡️ 💸 🛗 >> Números bajo cero >> Tres grados bajo cero, una deuda de 5 mil, el sótano 2. Cuando algo está por debajo de cero, se escribe con un menos adelante: −3, −5, −2.
f:−8 < −3 < 0 < 5 >> ¿Cuál es mayor? >> En la recta, el que está más a la derecha es el mayor. Por eso −3 es mayor que −8. Piénsalo así: es mejor deber 3 que deber 8.
? ¿Cuál es el mayor?|−2|−9|−5|¿Con cuál de las tres deudas estarías mejor?
num:-3,5 >> Sumar es ir a la derecha >> Debes 3 y recibes 5. Pagas la deuda y te quedan 2. En la recta, empiezas en −3 y das 5 pasos a la derecha.
num:2,-6 >> Restar es ir a la izquierda >> Tienes 2 y gastas 6. Quedas debiendo 4. Empiezas en 2 y das 6 pasos a la izquierda.
? Empiezas en −6 y sumas 4. ¿A dónde llegas?|−2|−10|2|Pagas 4 de una deuda de 6.
li:Signos iguales: suma, deja el signo¦Signos distintos: resta, signo del mayor >> Un atajo sin dibujar >> Deber 3 y deber 4 más es deber 7: −3 − 4 = −7. Pero deber 7 y recibir 4 es deber 3: −7 + 4 = −3.
? ¿Cuánto es −5 − 3?|−8|−2|8|Debías 5 y te endeudas en 3 más.
f:5 − (−3) = 5 + 3 = 8 >> Quitar una deuda >> Si te perdonan una deuda de 3, quedas con 3 más. Por eso restar un negativo es sumar.
? ¿Cuánto es 4 − (−6)?|10|−2|−10|Menos y menos, juntos, se vuelven más.
= ¿Por qué menos por menos da más?|(−2) × 3 = −6: deber 2, tres veces|(−2) × 2 = −4, (−2) × 1 = −2 y (−2) × 0 = 0|Mira el patrón: cada vez sube 2|El siguiente es (−2) × (−1) = 2. ¡Positivo!
li:+ × + = +¦− × − = +¦+ × − = −¦− × + = − >> Multiplicar y dividir con signos >> Signos iguales dan más. Signos distintos dan menos. Para dividir es la misma regla.
? ¿Cuánto es (−4) × (−5)?|20|−20|−9|Los dos signos son iguales.
vs:SUMAR: −4 − 5 = −9¦MULTIPLICAR: (−4) × (−5) = 20 >> No mezcles las reglas >> «Menos por menos da más» solo sirve al multiplicar o dividir. Al sumar dos deudas, la deuda crece.
li:1. Paréntesis¦2. Potencias y raíces¦3. Multiplicar y dividir¦4. Sumar y restar >> ¿Qué va primero? >> Todo el mundo sigue este orden para que a todos les dé lo mismo. Si hay empate, vas de izquierda a derecha.
? ¿Cuánto es 2 + 3 × 4?|14|20|9|Primero la multiplicación.
= Resolver −2 + 3 × (4 − 6)|Primero el paréntesis: 4 − 6 = −2|Luego la multiplicación: 3 × (−2) = −6|Al final la suma: −2 − 6 = −8
? ¿Cuánto es 10 − 2 × (1 + 3)?|2|32|11|Paréntesis: 4. Después 2 × 4. Al final resta.
`.trim();
MG_L.z2=`
e:🍫 ✂️ 😋 >> Partir en partes iguales >> Partes una chocolatina en 4 pedazos iguales y te comes 3. Te comiste tres cuartos. Una fracción es una parte de algo que se partió en partes iguales.
frac:3,4 >> Los dos números >> El de abajo, el denominador, dice en cuántas partes iguales se partió. El de arriba, el numerador, dice cuántas tomaste.
? Una pizza se partió en 8 porciones iguales y quedan 3. ¿Qué fracción queda?|3/8|8/3|3/5|Abajo va el total de porciones.
frac:2,4|1,2 >> Distinto nombre, misma cantidad >> Dos cuartos y un medio ocupan lo mismo. Se llaman equivalentes. Si multiplicas o divides arriba y abajo por el mismo número, la cantidad no cambia.
= Simplificar 18/24|Los dos son pares. Entre 2: 9/12|Los dos se dividen entre 3: 3/4|Ya no hay otro número que divida a los dos. Queda 3/4
? Simplifica 20/30 al máximo.|2/3|10/15|20/3|Divide los dos entre 10.
frac:1,2|1,3 >> Una suma tramposa >> ¿Un medio más un tercio? Si sumas arriba y abajo te da 2/5, que es menos que la mitad que ya tenías. No puede ser. El problema: los pedazos son de distinto tamaño.
frac:3,6|2,6 >> La solución: mismo tamaño >> Corta todo en sextos. Un medio son 3 sextos y un tercio son 2 sextos. Ahora sí se suman: 5 sextos.
= Sumar 2/3 + 1/4|Busca un denominador que sirva para los dos: 3 × 4 = 12|2/3 = 8/12, porque multiplicaste por 4 arriba y abajo|1/4 = 3/12, porque multiplicaste por 3|8/12 + 3/12 = 11/12
? ¿Cuánto es 1/2 + 1/5?|7/10|2/7|2/10|En décimos: 5/10 y 2/10.
? ¿Cuánto es 3/4 − 1/2?|1/4|2/2|2/4|Un medio son dos cuartos.
mfr:2,3,4,5 >> Multiplicar es tomar parte de una parte >> Dos tercios de cuatro quintos: donde se cruzan los colores hay 8 cuadros de 15. Por eso se multiplica arriba con arriba y abajo con abajo.
? ¿Cuánto es 3/4 × 1/5?|3/20|15/4|4/9|Arriba con arriba, abajo con abajo.
f:3 ÷ 1/2 = 6 >> Dividir es preguntar cuántas veces cabe >> ¿Cuántas medias pizzas hay en 3 pizzas? Seis. Da lo mismo que 3 por 2. Por eso, para dividir, volteas la segunda y multiplicas.
= Dividir 2/3 ÷ 4/5|Deja la primera igual: 2/3|Voltea la segunda: 5/4|Multiplica: 2/3 × 5/4 = 10/12|Simplifica entre 2: 5/6
? ¿Cuánto es 1/2 ÷ 3/7?|7/6|3/14|6/7|Voltea solo la segunda: 1/2 × 7/3.
f:7/6 = 1 + 1/6 >> ¿Puede ser mayor que 1? >> Sí. Siete sextos es un entero completo y sobra un sexto. Cuando el número de arriba es mayor que el de abajo, la fracción pasa de 1.
li:Sumar y restar: mismo denominador¦Multiplicar: derecho¦Dividir: voltea la segunda¦Al final: simplifica >> Todo en una hoja >> Solo para sumar y restar necesitas el mismo denominador. Es el error más común de todos.
`.trim();
MG_L.z3=`
e:📱 📨 📨 >> Un mensaje que se duplica >> Le escribes a 2 personas. Cada una le escribe a otras 2, y así sigue: 2, 4, 8, 16, 32. En pocos pasos crece muchísimo. Para escribirlo corto se usan las potencias.
f:2⁵ = 2 · 2 · 2 · 2 · 2 = 32 >> Base y exponente >> El número grande es la base: el que se multiplica. El pequeño es el exponente: cuántas veces aparece. No es 2 por 5.
? ¿Cuánto es 3⁴?|81|12|27|3 × 3 × 3 × 3. Ve de a dos: 9 × 9.
cuad:4 >> ¿Por qué se dice «al cuadrado»? >> Porque es el área de un cuadrado. Lado 4, área 16. Y al cubo es el volumen de un cubo: 4 por 4 por 4 es 64.
f:(−3)² = (−3) · (−3) = 9¦−3² = −(3 · 3) = −9 >> El paréntesis importa >> Con paréntesis, el signo también se multiplica y queda positivo. Sin paréntesis, solo el 3 se eleva.
? ¿Cuánto es (−5)²?|25|−25|−10|Menos por menos da más.
f:x³ · x² = (x·x·x)·(x·x) = x⁵ >> Multiplicar con la misma base >> Cuenta las x: tres y luego dos más, cinco. Por eso los exponentes se suman. La base se queda igual.
? ¿Cuánto es x⁴ · x³?|x⁷|x¹²|2x⁷|Cuenta cuántas x hay en total.
f:x⁵ ÷ x² = x³ >> Dividir con la misma base >> Dos de las x de arriba se cancelan con las de abajo. Quedan 3. Al dividir, los exponentes se restan.
f:x³ ÷ x³ = x⁰ = 1 >> El exponente cero >> Algo dividido entre sí mismo es 1. Y si restas los exponentes, queda cero. Por eso cualquier número, menos el cero, elevado a la cero es 1.
? ¿Cuánto es 7⁰?|1|0|7|Recuerda: un número dividido entre sí mismo.
= Escribir 4.500.000 más corto|Mueve la coma hasta dejar una sola cifra adelante: 4,5|¿Cuántos lugares se movió? 6|Queda 4,5 × 10⁶. Se llama notación científica y se usa mucho en física
cuad:6 >> La raíz: el camino de regreso >> Te dan el área, 36, y preguntan por el lado. Es 6, porque 6 por 6 es 36. Eso es la raíz cuadrada.
? ¿Cuánto es √81?|9|40,5|18|¿Qué número multiplicado por sí mismo da 81?
f:1 · 4 · 9 · 16 · 25 · 36¦49 · 64 · 81 · 100 · 121 · 144 >> Los cuadrados que más vas a ver >> Son los cuadrados del 1 al 12. Si los reconoces de vista, las raíces salen solas.
f:√(9 + 16) = √25 = 5¦√9 + √16 = 3 + 4 = 7 >> No es lo mismo >> La raíz funciona como un paréntesis. Primero haz lo que está adentro y después saca la raíz.
? ¿Cuánto es √(36 + 64)?|10|14|100|Suma primero: 100. Ahora la raíz.
f:√10 ≈ 3,16 >> Raíces que no son exactas >> El 10 no es un cuadrado de la lista. Está entre 9 y 16, así que su raíz está entre 3 y 4. Con eso puedes revisar tu calculadora.
`.trim();
MG_L.z4=`
tab:1,2,3,4|2,4,6,8|jugos,miles >> Dos cosas que crecen juntas >> Un jugo cuesta 2 mil. Dos cuestan 4 mil, cuatro cuestan 8 mil. Si uno se duplica, el otro también. Eso es una proporción directa.
= 3 cuadernos cuestan 12 mil. ¿Cuánto cuestan 5?|Averigua cuánto vale uno: 12 ÷ 3 = 4 mil|Ahora multiplica por los que quieres: 5 × 4 = 20 mil
? Cuatro entradas cuestan 20 mil. ¿Cuánto cuestan 7?|35 mil|23 mil|28 mil|Primero halla lo que vale una: 5 mil.
bar:12,6,4,3|1,2,3,4 >> Cuando una sube y la otra baja >> Una persona pinta una casa en 12 días. Dos personas, en 6. Cuatro, en 3. Más personas, menos días. Eso es una proporción inversa.
= 4 obreros hacen un muro en 6 horas. ¿Cuánto tardan 3?|El trabajo completo son 4 × 6 = 24 horas de obrero|Repártelo entre 3: 24 ÷ 3 = 8 horas|¿Tiene sentido? Sí: con menos gente se demora más
? Dos llaves iguales llenan un tanque en 6 horas. ¿Cuánto tardan 3 llaves?|4 horas|9 horas|7 horas|El trabajo total es 2 × 6 = 12.
vs:DIRECTA: más de una, más de la otra¦INVERSA: más de una, menos de la otra >> Decide antes de calcular >> Hazte la pregunta con palabras sencillas. Este paso evita la mayoría de los errores.
? ¿Cuál es una proporción inversa?|La velocidad y el tiempo de un viaje|Los kilos de papa y su precio|Las horas trabajadas y el pago|En una de ellas, si subes la primera, la segunda baja.
cien:20 >> Por ciento: de cada cien >> 20 % quiere decir 20 de cada 100. También se escribe 20/100 o 0,2. Son tres formas de decir lo mismo.
? En un grupo de 50 personas, 10 usan gafas. ¿Qué porcentaje es?|20 %|10 %|50 %|Si fueran 100 personas, ¿cuántas usarían gafas?
li:50 %: la mitad¦25 %: la cuarta parte¦10 %: divide entre 10¦1 %: divide entre 100 >> Atajos mentales >> Con el 10 % puedes armar casi todos. El 30 % es tres veces el 10 %. El 5 % es la mitad del 10 %.
= 20 % de 50, por dos caminos|Atajo: el 10 % es 5, y el doble es 10|Con decimales: 0,2 × 50 = 10|Los dos dan lo mismo. Usa el que te quede más fácil
? ¿Cuánto es el 30 % de 80?|24|50|56|El 10 % es 8. Tres veces eso.
= Unos audífonos de 80 mil tienen 25 % de descuento|El 25 % es la cuarta parte: 80 ÷ 4 = 20 mil|Ese es el descuento, no el precio|Pagas 80 − 20 = 60 mil
? Unos zapatos de 120 mil tienen 10 % de descuento. ¿Cuánto pagas?|108 mil|12 mil|110 mil|El descuento es 12 mil. Réstalo.
li2:Precio: 100¦Sube 20 %: 120¦Baja 20 %: 96 >> Una trampa de almacén >> Suben el precio 20 % y luego dan 20 % de descuento. No queda igual, porque el segundo 20 % se calcula sobre 120. Pregúntate siempre: ¿porcentaje de qué?
? Un almacén sube el precio de 100 a 200 y luego anuncia 50 % de descuento. ¿Cuánto pagas?|100|150|50|La mitad de 200. ¿Fue de verdad una rebaja?
`.trim();
MG_L.z5=`
e:📦 📦 📦 🍎 >> Una letra es una caja >> Hay 3 cajas con la misma cantidad de manzanas y 1 manzana suelta. No sabemos cuántas trae cada caja, así que le ponemos x. Todo junto es 3x + 1.
li2:El doble: 2x¦Más cinco: x + 5¦La mitad: x/2¦Tres menos: x − 3 >> Traducir del español >> Llama x al número que no conoces y escribe lo que le pasa. El álgebra es solo una forma corta de decirlo.
? ¿Cómo se escribe «el triple de un número, y al resultado le quito 4»?|3x − 4|3(x − 4)|4 − 3x|Primero triplicas. Después quitas 4.
f:3x + 2x = 5x >> Juntar lo que es igual >> Tres cajas y dos cajas son cinco cajas. Se suman los números de adelante y la letra queda igual.
? Simplifica: 4x + 3 + 2x|6x + 3|9x|6x² + 3|Junta las cajas con las cajas. El 3 va aparte.
vs:SE JUNTAN: 5x + 2x = 7x¦NO SE JUNTAN: 5x + 2x² >> Términos semejantes >> Deben tener la misma letra con el mismo exponente. x es un largo y x al cuadrado es un área: no se pueden sumar, igual que metros con metros cuadrados.
area:3|x,4 >> Multiplicar un paréntesis >> El rectángulo mide 3 de alto y x + 4 de ancho. Su área son dos pedazos: 3x y 12. Por eso el 3 multiplica a los dos.
? ¿A qué es igual 5(x + 2)?|5x + 10|5x + 2|7x|El 5 multiplica a la x y también al 2.
area:x|x,3 >> También con letras afuera >> x por x es x al cuadrado, y x por 3 es 3x. Entonces x(x + 3) = x² + 3x.
? ¿A qué es igual x(x + 5)?|x² + 5x|x² + 5|2x + 5|La x de afuera multiplica a los dos.
f:8 − (x − 3) = 8 − x + 3 = 11 − x >> Un menos antes del paréntesis >> Estás quitando todo lo de adentro, así que cambian todos los signos. Es como multiplicar por −1.
? Simplifica: 6 − (x + 2)|4 − x|8 − x|4 + x|Quitas la x y también quitas el 2.
= Simplificar 2(x + 3) + 4x|Reparte el 2: 2x + 6|Queda 2x + 6 + 4x|Junta las x: 6x + 6
f:x = 4 → 3x + 1 = 3 · 4 + 1 = 13 >> Abrir la caja >> Si te dicen cuánto vale x, pon ese número en su lugar. Ojo: 3x es 3 por x. Con x igual a 4 es 12, no 34.
f:x = −3¦2x² = 2 · (−3)² = 18 >> Si el número es negativo >> Ponlo entre paréntesis. Primero eleva al cuadrado y después multiplica.
? Si x = −2, ¿cuánto vale 3x²?|12|−12|36|(−2)² = 4. Ahora multiplica por 3.
= Un truco para saber si te quedó bien|Dudas si 3(x + 4) es 3x + 12 o 3x + 4|Prueba con x = 1. El original da 3 · 5 = 15|3x + 12 da 15 y 3x + 4 da 7|Gana 3x + 12
`.trim();
MG_L.z6=`
bal:x + 5|12| >> Una ecuación es una balanza >> En un plato hay una caja y 5 bolitas. En el otro, 12 bolitas. Está en equilibrio. Resolver es descubrir cuántas bolitas trae la caja.
bal:x + 5|12|;x|7|quito 5 de cada lado >> La única regla >> Lo que hagas en un plato, hazlo también en el otro. Así la balanza no se cae. Quitas 5 de cada lado y la caja queda sola: x es 7.
? Resuelve: x + 8 = 15|x = 7|x = 23|x = 8|Quita 8 de cada lado.
li2:Suma: se quita restando¦Resta: se quita sumando¦Multiplica: se quita dividiendo¦Divide: se quita multiplicando >> Deshacer con lo contrario >> Para dejar sola la x, haz lo contrario de lo que le están haciendo.
bal:3x|21|;x|7|divido entre 3 >> Si algo multiplica >> Tres cajas iguales pesan 21. Entonces una pesa la tercera parte: 7.
? Resuelve: 5x = 30|x = 6|x = 25|x = 150|El 5 multiplica. Haz lo contrario.
f:x/4 = 3¦x = 3 × 4 = 12 >> Si algo divide >> Repartiste algo entre 4 y a cada uno le tocó 3. Había 12. Dividir se deshace multiplicando.
? Resuelve: x/3 = 9|x = 27|x = 3|x = 6|Había algo, se repartió entre 3 y a cada uno le tocaron 9.
bal:2x + 3|11|;2x|8|quito 3;x|4|divido entre 2 >> Dos pasos >> Es como descalzarte: primero sale el zapato y después la media. Quita primero lo que suma y luego lo que multiplica.
= Resolver 5x − 4 = 21|Suma 4 en los dos lados: 5x = 25|Divide entre 5: x = 5|Comprueba: 5 · 5 − 4 = 21. ¡Correcto!
? Resuelve: 4x + 6 = 26|x = 5|x = 8|x = 20|Resta 6 y te queda 4x = 20.
f:x + 5 = 12 → x = 12 − 5 >> ¿«Pasa al otro lado»? >> Mucha gente dice que el 5 pasa a restar. En realidad restaste 5 en los dos lados. Si recuerdas eso, nunca te equivocas de signo.
bal:5x + 2|3x + 10|;2x + 2|10|quito 3x;2x|8|quito 2;x|4|divido entre 2 >> Cajas en los dos platos >> Quita la misma cantidad de cajas de cada lado hasta que solo queden en uno. Después sigues como siempre.
? Resuelve: 6x + 1 = 4x + 9|x = 4|x = 1|x = 5|Quita 4x de cada lado: 2x + 1 = 9.
= Con paréntesis: 3(x − 2) = 12|Reparte el 3: 3x − 6 = 12|Suma 6: 3x = 18|Divide entre 3: x = 6
= Un problema real: 2 entradas y unas crispetas de 12 mil cuestan 42 mil|Llama x al precio de una entrada: 2x + 12 = 42|Resta 12: 2x = 30|Divide entre 2: cada entrada cuesta 15 mil
? Pienso un número, lo duplico y le sumo 7. Me da 19. ¿Cuál es?|6|13|12|2x + 7 = 19.
f:v = d/t → d = v · t >> Con las fórmulas es igual >> En física vas a despejar letras. No importa que no haya números: haz lo contrario en los dos lados hasta dejar sola la que buscas.
= Despejar t de v = d/t|La t está dividiendo: multiplica los dos lados por t. Queda v · t = d|Ahora la v multiplica: divide entre v|t = d/v
? De F = m · a, despeja la m.|m = F/a|m = F · a|m = a/F|La a multiplica a la m. Divide entre a.
`.trim();
MG_L.z7=`
e:🏙️ 📍 🧭 >> Una dirección con dos números >> Para encontrar una casa necesitas la calle y la carrera. En el plano es igual: cada punto tiene dos números que dicen dónde está.
plano:0,0,3,2 >> Primero a los lados, después arriba >> El punto (3, 2) se busca así: desde el centro caminas 3 a la derecha y luego subes 2. El primer número es la x y el segundo la y.
plano:-4,2,3,-3 >> ¿Y si son negativos? >> x negativa es hacia la izquierda. y negativa es hacia abajo.
? Desde el centro caminas 2 a la izquierda y subes 5. ¿Dónde quedas?|(−2, 5)|(5, −2)|(2, 5)|Primero los lados. A la izquierda es negativo.
cdr:1 >> Los cuatro cuadrantes >> Los ejes parten el plano en cuatro. Se cuentan empezando arriba a la derecha y girando al contrario de las manecillas del reloj.
? ¿En qué cuadrante está el punto (−3, −4)?|Tercero|Segundo|Cuarto|Es a la izquierda y hacia abajo.
maq:2,1|3 >> Una función es una máquina >> Entra un número y sale otro, siempre con la misma regla. En y = 2x + 1, entra 3, se multiplica por 2, se le suma 1 y sale 7.
? Si y = 3x + 2, ¿cuánto vale y cuando x = 4?|14|9|18|Primero 3 × 4. Después suma 2.
tab:0,1,2,3|1,3,5,7|x,y >> Hacer una tabla >> Mete varios números en la máquina y anota lo que sale. Mira la fila de abajo: cada vez sube 2. Siempre lo mismo.
rec:2,1 >> De la tabla al dibujo >> Cada pareja de la tabla es un punto. Si los ubicas todos y los unes, sale una recta. Por eso se llama función lineal.
? Para x = 1, 2 y 3, la y vale 5, 8 y 11. ¿Cuánto sube la y en cada paso?|3|5|6|Resta dos valores seguidos: 8 − 5.
f:y = mx + b >> Leer la fórmula de un vistazo >> La m es la pendiente: cuánto sube la y en cada paso. La b es la altura donde la recta corta el eje y, cuando x vale cero.
? ¿A qué altura corta el eje y la recta y = 4x + 3?|En 3|En 4|En 7|Pon x = 0 y mira qué queda.
plano:-2,4,4,-2 >> Rectas que bajan >> Aquí, por cada paso a la derecha, la y baja 1. La pendiente es negativa: −1. Si m es positiva la recta sube, y si es negativa baja.
? ¿Cuál de estas rectas baja?|y = −2x + 5|y = 2x − 5|y = x + 2|Mira solo el número que acompaña a la x.
= Una carrera cuesta 5 mil para empezar y 2 mil por kilómetro|La regla es y = 2x + 5|La b es 5: lo que pagas aunque no avances|La m es 2: lo que sube por cada kilómetro|Con 6 kilómetros: 2 · 6 + 5 = 17 mil
= ¿El punto (2, 5) está en la recta y = 2x + 1?|Pon x = 2 en la regla: 2 · 2 + 1 = 5|La y del punto también es 5|Sí está. Si no coincidiera, el punto quedaría por fuera
`.trim();
MG_L.z8=`
ang:60,vértice >> ¿Qué mide un ángulo? >> Mide cuánto se abren dos líneas que salen del mismo punto. Ese punto se llama vértice. No importa si las líneas son largas o cortas.
ang:90,recto >> El ángulo recto >> Es la esquina de una hoja o de una puerta: 90 grados. Se marca con un cuadradito. Úsalo para comparar los demás.
li:Agudo: menos de 90°¦Recto: 90°¦Obtuso: entre 90° y 180°¦Llano: 180° >> Cuatro nombres >> El llano es una línea derecha: media vuelta. Para clasificar cualquier ángulo, compáralo con la esquina de una hoja.
? ¿Qué tipo de ángulo mide 120°?|Obtuso|Agudo|Recto|¿Se abre más o menos que la esquina de una hoja?
circ:270 >> Pensar en giros >> La vuelta completa son 360 grados. Aquí ves tres cuartos de vuelta: 360 entre 4 es 90, y tres veces 90 es 270.
? ¿Cuántos grados son un tercio de vuelta?|120°|90°|30°|Parte 360 en 3 partes iguales.
dosa:90,35 >> Complementarios: juntos hacen 90° >> Dos ángulos que completan una esquina. Si uno mide 35, al otro le faltan 55 para llegar a 90.
dosa:180,110 >> Suplementarios: juntos hacen 180° >> Dos ángulos que completan una línea derecha. Si uno mide 110, el otro mide 70.
? Dos ángulos forman una línea derecha. Uno mide 130°. ¿Cuánto mide el otro?|50°|150°|230°|Entre los dos suman 180°.
? Dos ángulos forman una esquina recta. Uno mide 25°. ¿Cuánto mide el otro?|65°|155°|75°|Entre los dos suman 90°.
cruz:70 >> Dos líneas que se cruzan >> Los ángulos que quedan frente a frente son iguales. Los que quedan al lado suman 180. Con uno solo puedes saber los cuatro.
? Dos líneas se cruzan y un ángulo mide 40°. ¿Cuánto mide el que está al frente?|40°|140°|50°|Mira el dibujo anterior: los de color igual.
sumt:50,60 >> El secreto de los triángulos >> Recorta las tres esquinas de cualquier triángulo y ponlas juntas. Siempre forman una línea derecha. Por eso los tres ángulos suman 180 grados.
= Un triángulo tiene ángulos de 50° y 60°|Suma los que conoces: 50 + 60 = 110|Mira cuánto falta para 180: 180 − 110 = 70|El tercer ángulo mide 70°
? Un triángulo tiene un ángulo recto y otro de 35°. ¿Cuánto mide el tercero?|55°|145°|125°|El recto mide 90. Suma y mira cuánto falta para 180.
li:Equilátero: tres lados iguales¦Isósceles: dos lados iguales¦Escaleno: ningún lado igual >> Según sus lados >> Si dos lados son iguales, los ángulos que tienen al frente también lo son. Eso te regala información en muchos problemas.
? ¿Cuánto mide cada ángulo de un triángulo equilátero?|60°|90°|45°|Los tres son iguales y suman 180°.
forma:4 >> ¿Y las figuras de 4 lados? >> Traza una diagonal y tienes dos triángulos. Cada uno suma 180, así que los cuatro ángulos suman 360.
`.trim();
MG_L.z9=`
tri:cateto,cateto,hipotenusa,- >> El triángulo rectángulo >> Tiene un ángulo de 90 grados, marcado con un cuadradito. Los lados que forman esa esquina son los catetos. El que está al frente es la hipotenusa, y siempre es el más largo.
? ¿Cómo encuentras la hipotenusa en cualquier dibujo?|Miro el lado frente al ángulo recto|Miro el lado que está acostado|Miro el lado más corto|El dibujo puede estar girado. ¿Qué no cambia nunca?
pit:3,4,5 >> Lo que descubrió Pitágoras >> Dibuja un cuadrado sobre cada lado. Los dos pequeños tienen 9 y 16 cuadritos. Juntos son 25: justo los que caben en el grande.
f:c² = a² + b² >> La fórmula >> La c es la hipotenusa, y a y b son los catetos. Solo funciona si el triángulo tiene un ángulo recto.
= Los catetos miden 6 y 8. ¿Cuánto mide la hipotenusa?|Eleva cada uno al cuadrado: 36 y 64|Súmalos: 100|Falta un paso: la raíz de 100 es 10
? Los catetos miden 5 y 12. ¿Cuánto mide la hipotenusa?|13|17|169|25 + 144 = 169. ¿Y ahora qué falta?
f:a² = c² − b² >> Si falta un cateto >> Ya tienes el cuadrado grande y uno de los pequeños. Para hallar el otro, resta.
= Una escalera de 5 m se apoya a 3 m de la pared. ¿A qué altura llega?|La escalera es el lado inclinado: es la hipotenusa|Falta un cateto, así que se resta: 25 − 9 = 16|La raíz de 16 es 4. Llega a 4 m
? La hipotenusa mide 10 y un cateto 6. ¿Cuánto mide el otro cateto?|8|4|√136|100 − 36 = 64.
vs:FALTA LA HIPOTENUSA: sumo¦FALTA UN CATETO: resto >> Antes de calcular >> Primero busca el ángulo recto y decide qué lado te falta. Y revisa al final: la hipotenusa tiene que ser la más larga.
f:√(2² + 3²) = √13 ≈ 3,6 >> No siempre da exacto >> Con catetos 2 y 3 queda raíz de 13. Está bien dejarla así, o escribir el decimal aproximado.
sem:3,4,5|2 >> Triángulos semejantes >> Son como una foto y su ampliación. La forma y los ángulos son iguales. Lo que cambia es el tamaño, y todos los lados crecen por el mismo número.
? ¿Qué tienen igual dos triángulos semejantes?|Los ángulos|Los lados|Las áreas|Piensa en una foto ampliada.
f:escala = grande ÷ pequeño >> Encontrar la escala >> Busca una pareja de lados que se correspondan y divide. Con esa escala multiplicas los demás.
= Medir un árbol con su sombra|Un palo de 2 m da una sombra de 3 m. A la misma hora, la del árbol mide 12 m|Los dos triángulos son semejantes, porque el sol llega con el mismo ángulo|Escala: 12 ÷ 3 = 4|El árbol mide 2 × 4 = 8 m
? Los lados de 3 y 5 de un triángulo corresponden a 12 y x en uno semejante. ¿Cuánto vale x?|20|14|15|La escala es 12 ÷ 3 = 4.
`.trim();
MG_L.z10=`
e:🧩 🔁 📦 >> Armar y desarmar >> 3 por 4 es 12. Si te dan el 12, puedes volver a 3 por 4. Factorizar es eso mismo con letras: volver una suma en una multiplicación.
area:3|2x,3 >> Factor común: el alto del rectángulo >> Tienes 6x + 9. ¿Qué número cabe en los dos? El 3. Ese es el alto. El ancho es lo que queda: 2x + 3. Entonces 6x + 9 = 3(2x + 3).
? Factoriza: 10x + 15|5(2x + 3)|5(2x + 15)|10(x + 5)|Divide los dos términos entre 5.
= Factorizar 8x² + 12x|¿Qué número cabe en 8 y en 12? El 4|¿Qué letra tienen los dos? La x|Saca 4x y divide: 8x² ÷ 4x = 2x, y 12x ÷ 4x = 3|Queda 4x(2x + 3)
area:x,3|x,3 >> El cuadrado de una suma >> Un cuadrado de lado x + 3 tiene cuatro pedazos: x², 3x, otra vez 3x, y 9. Mucha gente olvida los dos del medio.
f:(x + 3)² = x² + 6x + 9 >> En una línea >> El cuadrado del primero, el doble del primero por el segundo, y el cuadrado del segundo.
? ¿A qué es igual (x + 5)²?|x² + 10x + 25|x² + 25|x² + 5x + 25|En el medio va el doble: 2 · x · 5.
= ¿Seguro que (x + 3)² no es x² + 9?|Prueba con x = 1: (1 + 3)² = 16|x² + 9 da 1 + 9 = 10. No coincide|x² + 6x + 9 da 1 + 6 + 9 = 16. ¡Ese es!
f:(x − 4)² = x² − 8x + 16 >> El cuadrado de una resta >> Es igual, pero el del medio queda negativo. El último siempre es positivo, porque es un cuadrado.
? ¿A qué es igual (x − 2)²?|x² − 4x + 4|x² − 4|x² + 4x + 4|El del medio es 2 · x · 2, con menos.
dcu:5 >> Diferencia de cuadrados >> A un cuadrado de lado x le quitas una esquina de 5 por 5. Corta lo que quedó, gira un pedazo y sale un rectángulo de x + 5 por x − 5.
? Factoriza: x² − 49|(x − 7)(x + 7)|(x − 7)²|(x − 49)(x + 1)|La raíz de 49 es 7. Uno con menos y otro con más.
f:102 × 98 = 100² − 2² = 9.996 >> Un truco para sorprender >> 102 es 100 + 2, y 98 es 100 − 2. Es una diferencia de cuadrados: 10.000 menos 4. Sin calculadora.
area:x,2|x,3 >> El trinomio: tres términos >> Este rectángulo mide x + 2 por x + 3. Sus pedazos suman x² + 5x + 6. El 5 es 2 más 3, y el 6 es 2 por 3.
= Factorizar x² + 7x + 12|Busca dos números que multiplicados den 12: 1 y 12, 2 y 6, 3 y 4|¿Cuáles suman 7? 3 y 4|Queda (x + 3)(x + 4)
? Factoriza: x² + 6x + 8|(x + 2)(x + 4)|(x + 1)(x + 8)|(x + 6)(x + 8)|Dos números que multiplicados den 8 y sumados den 6.
= Con signos: x² − x − 6|Multiplicados deben dar −6 y sumados −1|Uno es negativo: −3 y 2|Queda (x − 3)(x + 2)
f:(x + 2)(x + 3) = 0¦x = −2 o x = −3 >> ¿Para qué sirve? >> Si una multiplicación da cero, alguno de los dos es cero. Así se resuelven ecuaciones con x al cuadrado, que verás en décimo.
li:Algo común: sácalo¦Dos cuadrados que se restan: (−)(+)¦Tres términos: dos números >> ¿Por dónde empiezo? >> Pregunta en este orden. Primero mira siempre si hay factor común, porque deja todo más pequeño.
`.trim();

/* ---------- visuales ---------- */
/* «2x»·«3» → «6x», «x»·«x» → «x²» */
function z6Mul(a,b){const P=function(s){const m=/^(\d*)(x?)$/.exec(s);return[m[1]===""?1:+m[1],m[2]?1:0];},p=P(a),q=P(b),n=p[0]*q[0],d=p[1]+q[1];return(d&&n===1?"":n)+(d?"x":"")+(d===2?"²":"");}
Object.assign(SH_D,{
 bal:function(c,B,a,t){const S=a.split(";").map(function(s){return s.split("|");}),n=S.length,i=Math.max(0,Math.min(n-1,Math.floor(t/1.7))),s=S[i],u=t-i*1.7,h=B.h,cx=B.x+B.w/2,py=B.y+h*.36,L=B.w*.29,w=i&&u<1?Math.sin(u*9)*.05*(1-u):0;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle="#475569";c.beginPath();c.moveTo(cx-5,py);c.lineTo(cx+5,py);c.lineTo(cx+9,B.y+h-20);c.lineTo(cx-9,B.y+h-20);c.fill();agRR(c,cx-38,B.y+h-22,76,9,4);c.fill();c.strokeStyle="#1E293B";c.lineWidth=6;c.lineCap="round";c.beginPath();c.moveTo(cx-L*Math.cos(w),py-L*Math.sin(w));c.lineTo(cx+L*Math.cos(w),py+L*Math.sin(w));c.stroke();c.fillStyle="#F59E0B";c.beginPath();c.arc(cx,py,8,0,7);c.fill();
  [-1,1].forEach(function(d,j){const x=cx+d*L,y=py+d*L*Math.sin(w),P=y+h*.37,q=L*.86;c.strokeStyle="#94A3B8";c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x-q*.8,P);c.moveTo(x,y);c.lineTo(x+q*.8,P);c.stroke();c.fillStyle="#64748B";c.beginPath();c.ellipse(x,P+3,q*.88,8,0,0,7);c.fill();const bx=/x/.test(s[j]),k=i?shIn(u,.05):shIn(t,.2+j*.3);c.globalAlpha=k;c.fillStyle=bx?"#7C3AED":"#0EA5E9";agRR(c,x-q*.68,P-34,q*1.36,32,8);c.fill();c.textAlign="center";c.textBaseline="middle";shFit(c,s[j],x,P-17,q*1.26,20,"#fff",800);c.globalAlpha=1;});
  c.textAlign="center";c.textBaseline="middle";if(s[2]){c.globalAlpha=shIn(u,.05);shFit(c,"✂️ "+s[2],cx,B.y+h*.14,B.w-30,18,"#B91C1C",800);c.globalAlpha=1;}else shTx(c,s[0]+" = "+s[1],cx,B.y+h*.14,19,"#1E1B4B");},
 area:function(c,B,a,t){const p=a.split("|"),R=p[0].split(","),K=p[1].split(","),sr=R.map(function(r){return/x/.test(r)?1:R.length>1?.5:.8;}),sk=K.map(function(k){return/x/.test(k)||+k>9?1:.55;}),Sr=sr.reduce(function(x,y){return x+y;}),Sk=sk.reduce(function(x,y){return x+y;}),h=B.h,H=h-74,W=Math.min(B.w-70,R.length>1?H*1.15*Sk/Sr:B.w-70),x0=B.x+(B.w-W)/2+12,y0=B.y+34,C=[["#7C3AED","#DB2777"],["#DB2777","#D97706"]];shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");let y=y0;R.forEach(function(r,i){const hh=H*sr[i]/Sr;let x=x0;shTx(c,r,x0-15,y+hh/2,18,"#1E1B4B");K.forEach(function(k,j){const ww=W*sk[j]/Sk;if(!i)shTx(c,k,x+ww/2,y0-13,18,"#1E1B4B");c.globalAlpha=shIn(t,.3+(i*K.length+j)*.6);c.fillStyle=C[i][j];agRR(c,x+1.5,y+1.5,ww-3,hh-3,6);c.fill();shTx(c,z6Mul(r,k),x+ww/2,y+hh/2,Math.min(24,hh*.55),"#fff");c.globalAlpha=1;x+=ww;});y+=hh;});
  const T=[];R.forEach(function(r){K.forEach(function(k){T.push(z6Mul(r,k));});});c.globalAlpha=shIn(t,.6+T.length*.6);c.textAlign="center";c.textBaseline="middle";shFit(c,T.join(" + "),B.x+B.w/2,B.y+h-19,B.w-30,19,"#B91C1C",800);c.globalAlpha=1;},
 mfr:function(c,B,a,t){const p=a.split(",").map(Number),r=p[1],k=p[3],h=B.h,W=Math.min(B.w*.56,(h-30)*1.25),H=h-30,x0=B.x+16,y0=B.y+15,u=W/k,v=H/r;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");for(let i=0;i<r;i++)for(let j=0;j<k;j++){const q=j<p[2]&&t>.5+j*.2,z=i<p[0]&&t>2+i*.4;c.fillStyle=q&&z?"#7C3AED":q?"#BFDBFE":z?"#FBCFE8":"#fff";c.strokeStyle="#475569";c.lineWidth=1.6;c.fillRect(x0+j*u,y0+i*v,u,v);c.strokeRect(x0+j*u,y0+i*v,u,v);}const x=(x0+W+B.x+B.w)/2;shTx(c,p[2]+"/"+p[3],x,B.y+h*.2,20,"#1D4ED8");c.globalAlpha=shIn(t,2);shTx(c,"× "+p[0]+"/"+p[1],x,B.y+h*.4,20,"#BE185D");c.globalAlpha=shIn(t,3.2);shTx(c,"= "+p[0]*p[2]+"/"+p[1]*p[3],x,B.y+h*.65,24,"#6D28D9");c.globalAlpha=1;},
 cien:function(c,B,a,t){const n=+a,h=B.h,s=(h-22)/10,x0=B.x+14,y0=B.y+11;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");for(let i=0;i<100;i++){const on=i<n&&t>.3+i*.05;c.fillStyle=on?"#EA580C":"#E2E8F0";c.fillRect(x0+(i%10)*s+1,y0+Math.floor(i/10)*s+1,s-2,s-2);}const x=(x0+s*10+B.x+B.w)/2;shTx(c,n+" %",x,B.y+h*.24,28,"#C2410C");shTx(c,n+"/100",x,B.y+h*.52,20,"#1E1B4B");shTx(c,String(n/100).replace(".",","),x,B.y+h*.76,20,"#1E1B4B");},
 tab:function(c,B,a,t){const p=a.split("|"),X=p[0].split(","),Y=p[1].split(","),N=p[2].split(","),n=X.length,h=B.h,x0=B.x+72,u=(B.w-86)/n,H=Math.min(46,h*.24),y0=B.y+h*.2;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");[X,Y].forEach(function(L,r){const y=y0+r*(H+5);c.fillStyle=r?"#BE185D":"#0369A1";agRR(c,B.x+12,y,56,H,7);c.fill();c.textAlign="center";c.textBaseline="middle";shFit(c,N[r],B.x+40,y+H/2+1,50,18,"#fff",800);L.forEach(function(v,i){c.globalAlpha=shIn(t,.2+i*.5+r*.25);c.fillStyle=r?"#FCE7F3":"#E0F2FE";agRR(c,x0+u*i+2,y,u-4,H,7);c.fill();shTx(c,v,x0+u*(i+.5),y+H/2+1,20,"#1E1B4B");c.globalAlpha=1;});});
  for(let i=0;i<n-1;i++){const y=y0+H*2+12,xa=x0+u*(i+.5),xb=x0+u*(i+1.5),d=+Y[i+1]-+Y[i];c.globalAlpha=shIn(t,2.4+i*.4);c.strokeStyle="#16A34A";c.lineWidth=2.5;c.beginPath();c.moveTo(xa+4,y);c.quadraticCurveTo((xa+xb)/2,y+22,xb-4,y);c.stroke();shTx(c,"+"+d,(xa+xb)/2,y+25,15,"#15803D");c.globalAlpha=1;}},
 maq:function(c,B,a,t){const p=a.split("|"),m=+p[0].split(",")[0],b=+p[0].split(",")[1],x=+p[1],h=B.h,cy=B.y+h*.52,q=Math.min(1,t/4.2),P=[B.x+24,B.x+B.w*.34,B.x+B.w*.64,B.x+B.w-30],V=[x,m*x,m*x+b];shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle="#CBD5E1";c.fillRect(B.x+14,cy+26,B.w-28,8);[["× "+m,P[1],"#7C3AED"],["+ "+b,P[2],"#DB2777"]].forEach(function(z){c.fillStyle=z[2];agRR(c,z[1]-34,cy-34,68,60,12);c.fill();shTx(c,z[0],z[1],cy-3,25,"#fff");});const X=P[0]+(P[3]-P[0])*q,v=X<P[1]?V[0]:X<P[2]?V[1]:V[2];if(Math.abs(X-P[1])>30&&Math.abs(X-P[2])>30){c.fillStyle="#F59E0B";c.beginPath();c.arc(X,cy+5,20,0,7);c.fill();shTx(c,String(v),X,cy+6,19,"#1E1B4B");}shTx(c,"y = "+m+"x + "+b,B.x+B.w/2,B.y+h*.14,20,"#1E1B4B");shTx(c,"entra x = "+x,B.x+14,B.y+h-14,14,"#475569","left");c.globalAlpha=shIn(t,4.1);shTx(c,"sale y = "+V[2],B.x+B.w-14,B.y+h-14,14,"#B91C1C","right");c.globalAlpha=1;},
 cdr:function(c,B,a,t){const h=B.h,W=Math.min(B.w-24,h*1.6),x0=B.x+(B.w-W)/2,y0=B.y+10,H=h-20,cx=x0+W/2,cy=y0+H/2;shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");[[1,0,"Primero","(+, +)","#DCFCE7","#15803D"],[0,0,"Segundo","(−, +)","#DBEAFE","#1D4ED8"],[0,1,"Tercero","(−, −)","#FCE7F3","#BE185D"],[1,1,"Cuarto","(+, −)","#FEF3C7","#B45309"]].forEach(function(q,i){c.globalAlpha=shIn(t,.3+i*.8);c.fillStyle=q[4];c.fillRect(x0+q[0]*W/2,y0+q[1]*H/2,W/2,H/2);const X=x0+(q[0]+.5)*W/2,Y=y0+(q[1]+.5)*H/2;shTx(c,q[2],X,Y-11,17,q[5]);shTx(c,q[3],X,Y+13,18,"#1E1B4B");c.globalAlpha=1;});shArrow(c,x0,cy,x0+W,cy,"#334155",3);shArrow(c,cx,y0+H,cx,y0,"#334155",3);shTx(c,"x",x0+W-8,cy+13,15,"#334155");shTx(c,"y",cx+12,y0+8,15,"#334155");},
 /* dos ángulos seguidos que completan 90° o 180° */
 dosa:function(c,B,a,t){const p=a.split(",").map(Number),T=p[0],g=p[1],h=B.h,R=T===90?h*.62:Math.min(B.w*.36,h*.62),x=T===90?B.x+B.w*.34:B.x+B.w/2,y=B.y+h-28,k=shIn(t/1.4,.1),k2=shIn(t/1.4,.9),r=function(d){return-d*Math.PI/180;},W=function(d0,d1,col,tx,k){const m=r((d0+d1)/2);c.globalAlpha=k;c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.arc(x,y,R*.72,r(d0),r(d0+(d1-d0)*k),true);c.closePath();c.fill();shTx(c,tx,x+Math.cos(m)*R*.48,y+Math.sin(m)*R*.48,18,"#fff");c.globalAlpha=1;};shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");W(0,g,"#7C3AED",g+"°",k);W(g,T,"#DB2777",(t>2.4?T-g+"°":"?"),k2);c.strokeStyle="#1E293B";c.lineWidth=4;c.lineCap="round";[0,g,T].forEach(function(d){c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(r(d))*R,y+Math.sin(r(d))*R);c.stroke();});if(T===90)shTx(c,g+" + "+(T-g)+" = 90",B.x+B.w*.74,B.y+h*.17,18,"#1E1B4B");else shTx(c,g+" + "+(T-g)+" = 180",x,B.y+15,18,"#1E1B4B");},
 cruz:function(c,B,a,t){const g=+a,h=B.h,x=B.x+B.w/2,y=B.y+h/2,L=Math.min(B.w*.42,h*.8),q=g*Math.PI/180,r=Math.min(h*.3,L*.5);shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.save();agRR(c,B.x,B.y,B.w,h,20);c.clip();[[0,-q,"#7C3AED",g],[Math.PI,Math.PI-q,"#7C3AED",g],[-q,-Math.PI,"#D97706",180-g],[Math.PI-q,0,"#D97706",180-g]].forEach(function(z,i){c.globalAlpha=shIn(t,.3+i*.6);c.fillStyle=z[2];c.beginPath();c.moveTo(x,y);c.arc(x,y,r,z[0],z[1],true);c.closePath();c.fill();c.globalAlpha=1;});c.strokeStyle="#1E293B";c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x-L,y);c.lineTo(x+L,y);c.moveTo(x-Math.cos(q)*L,y+Math.sin(q)*L);c.lineTo(x+Math.cos(q)*L,y-Math.sin(q)*L);c.stroke();c.restore();[[-q/2,g],[Math.PI-q/2,g],[-q-(Math.PI-q)/2,180-g],[Math.PI-q-(Math.PI-q)/2,180-g]].forEach(function(z,i){c.globalAlpha=shIn(t,.6+i*.6);shTx(c,z[1]+"°",x+Math.cos(z[0])*r*.64,y+Math.sin(z[0])*r*.64,15,"#fff");c.globalAlpha=1;});},
 /* las tres esquinas del triángulo, puestas juntas, hacen media vuelta */
 sumt:function(c,B,a,t){const p=a.split(",").map(Number),A=p[0]*Math.PI/180,D=p[1]*Math.PI/180,C=Math.PI-A-D,h=B.h,w=B.w*.46,x0=B.x+14,yb=B.y+h*.8,ap=Math.tan(D)/(Math.tan(A)+Math.tan(D)),P=[x0+w*ap,yb-w*ap*Math.tan(A)],r=w*.2,V=[[x0,yb,-A,0,"#7C3AED",p[0]],[x0+w,yb,-Math.PI,-Math.PI+D,"#DB2777",p[1]],[P[0],P[1],Math.PI-D,A,"#D97706",180-p[0]-p[1]]];shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");
  V.forEach(function(v){c.fillStyle=v[4];c.beginPath();c.moveTo(v[0],v[1]);c.arc(v[0],v[1],r,Math.min(v[2],v[3]),Math.max(v[2],v[3]));c.closePath();c.fill();});c.strokeStyle="#1E293B";c.lineWidth=4;c.lineJoin="round";c.beginPath();c.moveTo(x0,yb);c.lineTo(x0+w,yb);c.lineTo(P[0],P[1]);c.closePath();c.stroke();
  const X=B.x+B.w*.78,Y=yb,R=B.w*.17;let s=0;[0,2,1].forEach(function(i,o){const g=[A,D,C][i],k=shIn(t/1.5,.7+o*.7);c.globalAlpha=k;const dx=(V[i][0]-X)*(1-k),dy=(V[i][1]-Y)*(1-k);c.fillStyle=V[i][4];c.beginPath();c.moveTo(X+dx,Y+dy);c.arc(X+dx,Y+dy,R,-s-g,-s);c.closePath();c.fill();const m=-s-g/2;if(k>.9)shTx(c,V[i][5]+"°",X+Math.cos(m)*R*.64,Y+Math.sin(m)*R*.64,14,"#fff");s+=g;c.globalAlpha=1;});c.strokeStyle="#1E293B";c.lineWidth=3;c.beginPath();c.moveTo(X-R-6,Y+1);c.lineTo(X+R+6,Y+1);c.stroke();c.globalAlpha=shIn(t,4);shTx(c,"180°",X,Y-R-17,20,"#B91C1C");c.globalAlpha=1;},
 pit:function(c,B,a,t){const p=a.split(",").map(Number),A=p[0],D=p[1],h=B.h,u=(h-14)/(A+D+D),ox=B.x+B.w*.36,oy=B.y+7+(A+D)*u,G=function(n,f,col,tx,k){if(k<=0)return;c.globalAlpha=k;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const Q=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)];c.beginPath();Q.forEach(function(q,z){c[z?"lineTo":"moveTo"](ox+q[0]*u,oy-q[1]*u);});c.closePath();c.fillStyle=col;c.fill();c.strokeStyle="#fff";c.lineWidth=1;c.stroke();}const m=f(n/2,n/2),X=ox+m[0]*u,Y=oy-m[1]*u;c.fillStyle="#fff";c.beginPath();c.arc(X,Y,15,0,7);c.fill();shTx(c,tx,X,Y+1,17,col);c.globalAlpha=1;};shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");
  G(A,function(i,j){return[-i,j];},"#0369A1",String(A*A),shIn(t,.3));G(D,function(i,j){return[i,-j];},"#BE185D",String(D*D),shIn(t,1));G(p[2],function(i,j){const q=p[2];return[(i*D+j*A)/q,A+(-i*A+j*D)/q];},"#6D28D9",String(p[2]*p[2]),shIn(t,1.9));c.fillStyle="#FDE68A";c.strokeStyle="#1E293B";c.lineWidth=3;c.lineJoin="round";c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+D*u,oy);c.lineTo(ox,oy-A*u);c.closePath();c.fill();c.stroke();c.globalAlpha=shIn(t,2.8);shTx(c,A*A+" + "+D*D,B.x+B.w-50,B.y+h*.74,18,"#1E1B4B");shTx(c,"= "+p[2]*p[2],B.x+B.w-50,B.y+h*.88,20,"#6D28D9");c.globalAlpha=1;},
 sem:function(c,B,a,t){const p=a.split("|"),L=p[0].split(",").map(Number),k=+p[1],h=B.h,U=Math.min((h-58)/(L[0]*k),(B.w-104)/(L[1]*(k+1))),yb=B.y+h-28,T=function(x,s,col,q,al){c.globalAlpha=al;const w=L[1]*s*U,H=L[0]*s*U;c.fillStyle=col;c.strokeStyle="#1E293B";c.lineWidth=3;c.lineJoin="round";c.beginPath();c.moveTo(x,yb);c.lineTo(x+w,yb);c.lineTo(x,yb-H);c.closePath();c.fill();c.stroke();c.strokeRect(x,yb-8,8,8);shTx(c,String(L[1]*q),x+w/2,yb+14,17,"#1E1B4B");shTx(c,String(L[0]*q),x-13,yb-H/2,17,"#1E1B4B");shTx(c,String(L[2]*q),x+w/2+13,yb-H/2-11,17,"#1E1B4B");c.globalAlpha=1;};shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");const x1=B.x+32,x2=x1+L[1]*U+48,g=shIn(t/1.6,.6);T(x1,1,"#A5B4FC",1,1);T(x2,1+(k-1)*g,"#F9A8D4",k,Math.max(.01,shIn(t,.6)));c.globalAlpha=shIn(t,2.2);shTx(c,"todo × "+k,x1+L[1]*U/2+4,B.y+20,18,"#B91C1C");c.globalAlpha=1;},
 /* x² − n²: se corta la L y se arma un rectángulo */
 dcu:function(c,B,a,t){const n=+a,h=B.h,X=Math.min(h-62,B.w*.42),s=X*.34,b=X-s,x0=B.x+34,y0=B.y+34,q=Math.max(0,Math.min(1,(t-2.4)/1.8)),e=q*q*(3-2*q);shCard(c,B.x,B.y,B.w,h,20,"#F8FAFC");c.fillStyle="#7C3AED";c.fillRect(x0,y0,X,b);
  /* pedazo de abajo: gira un cuarto de vuelta y se pega a la derecha */
  const cx=x0+b/2+(x0+X+s/2-x0-b/2)*e,cy=y0+b+s/2+(y0+b/2-y0-b-s/2)*e-Math.sin(e*Math.PI)*8;c.save();c.translate(cx,cy);c.rotate(-Math.PI/2*e);c.fillStyle="#DB2777";c.fillRect(-b/2,-s/2,b,s);c.restore();
  if(e<.02){c.fillStyle="#fff";c.strokeStyle="#DC2626";c.lineWidth=2.5;c.setLineDash([5,4]);c.fillRect(x0+b,y0+b,s,s);c.strokeRect(x0+b+1.5,y0+b+1.5,s-3,s-3);c.setLineDash([]);shTx(c,String(n*n),x0+b+s/2,y0+b+s/2+1,16,"#B91C1C");shTx(c,"x",x0+X/2,y0-13,19,"#1E1B4B");shTx(c,"x",x0-14,y0+X/2,19,"#1E1B4B");}
  if(e>.98){shTx(c,"x + "+n,x0+(X+s)/2,y0-13,19,"#1E1B4B");c.save();c.translate(x0-15,y0+b/2);c.rotate(-Math.PI/2);shTx(c,"x − "+n,0,0,19,"#1E1B4B");c.restore();shTx(c,"(x − "+n+")(x + "+n+")",B.x+B.w/2,B.y+h-24,20,"#B91C1C");}else shTx(c,"x² − "+n*n,B.x+B.w*.77,B.y+h*.5,22,"#B91C1C");}
});
["bal","area","mfr","cien","tab","maq","cdr","dosa","cruz","sumt","pit","sem","dcu"].forEach(function(z){const g=SH_D[z];SH_D[z]=function(c,B,a,t,k){const f=Math.max(1,B.w/300);c.save();c.scale(f,f);g(c,{x:B.x/f,y:B.y/f,w:B.w/f,h:B.h/f},a,t,k);c.restore();};});
