"use strict";
/* ============ CLASES GUIADAS ============
   Antes de preguntar, se enseña. Cada clase avanza a su ritmo: explicación con dibujo y voz, preguntas de «¿vamos bien?» que no ponen nota
   y ejemplos resueltos que se destapan paso a paso. Al terminar, el tema queda «visto» (r.cl) y entra a la práctica y a los quices.
   MG_L[id], una línea por paso:
     visual >> Título >> explicación
     ? pregunta|correcta|x|x|pista si falla
     = Título del ejemplo|paso|paso|…
   Los temas sin MG_L usan sus escenas, su ejemplo y sus preguntas (clAuto). Prefijo cl. */
const MG_L={};
MG_L.m1=`
ang:60,abertura >> ¿Qué es un ángulo? >> Imagina una puerta. Cerrada, no hay ángulo. Mientras más la abres, mayor es el ángulo. Un ángulo mide cuánto giraste, no qué tan largas son las líneas.
li:Un cuarto de vuelta: 90°¦Media vuelta: 180°¦Vuelta completa: 360° >> Los grados >> Los antiguos partieron la vuelta completa en 360 partes iguales. Cada partecita es un grado. Por eso media vuelta son 180 grados.
? ¿Cuántos grados hay en un cuarto de vuelta?|90°|45°|180°|La vuelta completa es 360°. Pártela en 4 partes iguales.
rad:1 >> Otra forma de medir: el radián >> Toma el radio de un círculo, como si fuera una cuerda, y acuéstalo sobre el borde. El ángulo que se forma se llama un radián. Es un poco más de 57 grados.
rad:3.1416 >> ¿Cuántos radios caben en media vuelta? >> Caben tres y un poquito más: 3,14 veces. Ese número ya lo conoces: es pi. Por eso media vuelta es pi radianes.
f:180° = π radianes >> La única frase que debes recordar >> Media vuelta son 180 grados y también son pi radianes. Es la misma abertura con dos nombres, como decir un metro o cien centímetros.
? Si 180° es π, ¿cuánto es 90°?|π/2|2π|π/90|90° es la mitad de 180°. Entonces es la mitad de π.
= Pasar 60° a radianes|Pregunta: ¿qué parte de 180° es 60°?|Escríbelo como fracción: 60/180|Simplifica dividiendo los dos entre 60: queda 1/3|60° es un tercio de media vuelta: π/3
? ¿Y 45°? Piensa qué parte de 180° es.|π/4|π/45|4π|180 ÷ 45 = 4. Es la cuarta parte de π.
= De radianes a grados: π/6|Donde veas π, escribe 180°|Queda 180° ÷ 6|180 ÷ 6 = 30. Entonces π/6 = 30°
circ:405 >> Cuando das más de una vuelta >> Si giras 405 grados, das una vuelta completa de 360 y sobran 45. Terminas mirando al mismo lado que con 45 grados. A esos ángulos se les llama coterminales.
? ¿En qué ángulo terminas si giras 370°?|10°|37°|70°|Quita una vuelta completa: 370 − 360.`;
MG_L.m2=`
e:🌳 📏 🤔 >> ¿Para qué sirve esto? >> Quieres saber cuánto mide un árbol y no puedes subirte. Con la distancia al árbol y un ángulo lo puedes calcular. Eso es la trigonometría: medir triángulos.
tri:cateto,cateto,hipotenusa,- >> El triángulo rectángulo >> Solo trabajamos con triángulos que tienen una esquina de 90 grados. El lado más largo, frente a esa esquina, es la hipotenusa. Los otros dos son los catetos.
tri:opuesto,adyacente,hipotenusa,θ >> Párate en un ángulo >> Escoge uno de los ángulos agudos y párate allí. Le decimos theta, que es solo un nombre. El cateto que tienes al frente es el opuesto. El que toca tus pies es el adyacente.
? Estás parada en el ángulo θ. ¿Cómo se llama el cateto que queda al frente?|Opuesto|Adyacente|Hipotenusa|Opuesto quiere decir que está al otro lado, al frente.
tri:3,4,5,θ >> El gran descubrimiento >> Mira este triángulo: opuesto 3, hipotenusa 5. Si lo agrandas al doble, quedan 6 y 10. Pero 3 dividido entre 5 y 6 dividido entre 10 dan lo mismo: 0,6. Mientras el ángulo no cambie, esa división no cambia.
f:seno = opuesto ÷ hipotenusa >> A esa división le pusieron nombre >> Se llama seno. El seno de un ángulo dice qué tan largo es el opuesto comparado con la hipotenusa. No es nada misterioso: es una división.
f:coseno = adyacente ÷ hipotenusa¦tangente = opuesto ÷ adyacente >> Sus dos hermanos >> El coseno compara el adyacente con la hipotenusa. La tangente compara los dos catetos entre sí.
li:SOH: Seno = Opuesto / Hipotenusa¦CAH: Coseno = Adyacente / Hipotenusa¦TOA: Tangente = Opuesto / Adyacente >> Un truco para no olvidarlo >> Repite: SOH, CAH, TOA. Cada palabra guarda las iniciales de una división.
? Opuesto 3, adyacente 4, hipotenusa 5. ¿Cuánto vale el seno?|3/5|4/5|3/4|Seno es SOH: opuesto sobre hipotenusa.
? ¿Y el coseno del mismo triángulo?|4/5|3/5|5/4|Coseno es CAH: adyacente sobre hipotenusa.
= Medir el árbol: estás a 20 m y ves la copa con un ángulo de 37°|Dibuja: el árbol queda al frente (opuesto) y los 20 m están a tus pies (adyacente)|Tienes el adyacente y buscas el opuesto. ¿Qué razón usa esos dos? La tangente|La calculadora dice que tan 37° ≈ 0,75|0,75 = altura ÷ 20. Para dejar sola la altura, multiplica: 20 × 0,75|El árbol mide 15 m
? Conoces la hipotenusa y buscas el opuesto. ¿Cuál razón usas?|Seno|Coseno|Tangente|Busca la que tiene opuesto e hipotenusa: SOH.`;
MG_L.m3=`
tri:opuesto,adyacente,1,θ >> Un triángulo con hipotenusa 1 >> Ya sabes que seno es opuesto sobre hipotenusa. Si la hipotenusa mide 1, dividir entre 1 no cambia nada. Entonces el seno es el opuesto y el coseno es el adyacente.
circ:40 >> Mételo en un círculo >> Dibuja un círculo de radio 1 y pon el triángulo adentro. La altura del punto es el seno. Lo que avanza hacia un lado es el coseno.
? En el círculo de radio 1, ¿qué es la altura del punto?|El seno|El coseno|El radio|El opuesto es el lado vertical: la altura.
circ:90 >> Los casos fáciles >> En 90 grados el punto está arriba del todo. Su altura es 1 y no avanzó hacia ningún lado. Por eso seno de 90 es 1 y coseno de 90 es 0.
? ¿Cuánto vale el coseno de 0°? Imagina el punto a la derecha del todo.|1|0|−1|El coseno es lo que avanza hacia el lado. A la derecha del todo avanza 1.
li:sen 30° = 1/2¦sen 45° = √2/2¦sen 60° = √3/2 >> Los tres famosos >> Hay tres ángulos que salen en todos los exámenes: 30, 45 y 60. Mira el patrón de arriba: raíz de 1, raíz de 2, raíz de 3, todo sobre 2.
li:cos 30° = √3/2¦cos 45° = √2/2¦cos 60° = 1/2 >> El coseno va al revés >> Es la misma lista, leída de abajo hacia arriba. Tiene sentido: cuando el punto sube, avanza menos hacia el lado.
? Si sen 30° = 1/2, ¿cuál coseno también vale 1/2?|cos 60°|cos 30°|cos 90°|La lista del coseno es la del seno al revés.
circ:150 >> ¿Y si paso de 90 grados? >> En 150 grados el punto quedó a la izquierda. La altura sigue siendo positiva, pero hacia el lado es negativo. Así aparecen los signos menos.
= Hallar cos 150°|¿Dónde cae? Entre 90° y 180°: segundo cuadrante, a la izquierda|¿Qué tan lejos está del eje horizontal? 180 − 150 = 30°. Ese es el ángulo de referencia|cos 30° = √3/2|A la izquierda el coseno es negativo: cos 150° = −√3/2
? ¿Qué signo tiene el seno de 150°?|Positivo|Negativo|No tiene|El punto está arriba del eje: su altura es positiva.`;
MG_L.m4=`
e:🔺 🤷 >> Cuando no hay ángulo recto >> SOH-CAH-TOA solo sirve si hay una esquina de 90 grados. Para los demás triángulos hay dos herramientas nuevas: la ley de senos y la ley de cosenos.
li:Lado a: frente al ángulo A¦Lado b: frente al ángulo B¦Lado c: frente al ángulo C >> Primero, ponle nombres >> Los ángulos llevan mayúscula y los lados minúscula. Cada lado lleva la letra del ángulo que tiene al frente. Ese es el secreto para no enredarse.
? ¿Qué lado está frente al ángulo B?|b|a|c|Misma letra, en minúscula.
f:a / sen A = b / sen B >> Ley de senos >> Si divides cada lado entre el seno de su ángulo de enfrente, siempre da el mismo número. Es una proporción, como las que ya conoces.
li:Tienes una pareja completa¦(un lado y su ángulo de enfrente)¦→ usa ley de senos >> ¿Cuándo la uso? >> Cuando conoces un lado y el ángulo que tiene al frente. Esa pareja completa te abre la puerta.
= Ley de senos: a = 10, A = 30°, B = 90°. ¿Cuánto mide b?|Pareja completa: a = 10 con A = 30°|10 / sen 30° = b / sen 90°|sen 30° = 0,5 y sen 90° = 1|10 ÷ 0,5 = 20. Entonces b = 20
f:c² = a² + b² − 2ab·cos C >> Ley de cosenos >> Es Pitágoras con una corrección al final. Si el ángulo fuera de 90 grados, su coseno sería cero, la corrección desaparece y queda Pitágoras puro.
? ¿Qué pasa con la ley de cosenos si C = 90°?|Queda Pitágoras|Da cero|No se puede usar|cos 90° = 0, así que la última parte desaparece.
li:Dos lados y el ángulo entre ellos → cosenos¦Los tres lados → cosenos¦Un lado con su ángulo de enfrente → senos >> ¿Cuál escojo? >> Busca una pareja completa. Si la hay, senos. Si no la hay, cosenos.
? Conoces los tres lados y ningún ángulo. ¿Cuál usas?|Ley de cosenos|Ley de senos|SOH-CAH-TOA|No tienes ningún ángulo, así que no hay pareja completa.`;
MG_L.m5=`
circ:60 >> Del círculo a la onda >> Imagina el punto dando vueltas en el círculo. Su altura sube, baja, se vuelve negativa y regresa. Si dibujas esa altura mientras gira, aparece una onda.
sen:1,1 >> La onda del seno >> Empieza en 0, sube hasta 1, vuelve a 0, baja hasta menos 1 y regresa a 0. Eso es una vuelta completa: 360 grados, o 2 pi.
? ¿Cuál es el punto más alto al que llega y = sen x?|1|0|360|Es la altura en un círculo de radio 1.
sen:2,1 >> La amplitud: qué tan alta >> Si escribes 2 por seno de x, cada altura se duplica. Ahora la onda llega a 2 y baja a menos 2. Ese número de adelante se llama amplitud.
? ¿Cuál es la amplitud de y = 5 sen x?|5|1|10|Es el número que multiplica al seno.
sen:1,2 >> El periodo: qué tan apretada >> Si el número va adentro, seno de 2x, la onda va el doble de rápido. Completa su vuelta en la mitad del espacio: 180 grados.
f:periodo = 360° ÷ B >> Una sola cuenta >> El periodo es cuánto se demora en repetirse. Divide 360 entre el número que acompaña a la x.
= Leer y = 3 sen 4x|El 3 está adelante: amplitud 3. Va de −3 a 3|El 4 acompaña a la x: periodo = 360° ÷ 4|La onda se repite cada 90°
? ¿Cuál es el periodo de y = sen 3x?|120°|360°|3°|360 ÷ 3.
e:🎵 🌊 💓 >> ¿Dónde se ven? >> El sonido, las mareas y los latidos son ondas. Más amplitud es más volumen. Menos periodo es un sonido más agudo.`;
MG_L.m6=`
f:2(x + 3) = 2x + 6 >> ¿Qué es una identidad? >> Es una igualdad que siempre se cumple, sin importar qué número pongas. Son dos maneras de escribir lo mismo. Con seno y coseno también hay.
tri:seno,coseno,1,θ >> La más importante sale de Pitágoras >> En el círculo de radio 1, el opuesto es el seno, el adyacente es el coseno y la hipotenusa es 1. Aplica Pitágoras.
f:sen²θ + cos²θ = 1 >> La identidad fundamental >> Seno al cuadrado más coseno al cuadrado siempre da 1. El cuadrado se escribe pegado al nombre, pero significa: saca el seno y luego eleva.
? ¿Cuánto da sen² 20° + cos² 20°?|1|20|40|Siempre da lo mismo, para cualquier ángulo.
f:cos²θ = 1 − sen²θ¦sen²θ = 1 − cos²θ >> La misma, despejada >> Si restas un término en los dos lados, obtienes estas dos. No son nuevas: es la misma identidad acomodada.
f:tan θ = sen θ / cos θ >> La tangente es una división >> Opuesto sobre hipotenusa, dividido entre adyacente sobre hipotenusa. La hipotenusa se cancela y queda opuesto sobre adyacente: la tangente.
? ¿A qué es igual 1 − sen²θ?|cos²θ|sen θ|tan²θ|Mira la identidad fundamental y despeja el coseno.
= Simplificar tan θ · cos θ|Cambia la tangente por seno sobre coseno: (sen θ / cos θ) · cos θ|El coseno está arriba y abajo: se cancela|Queda sen θ
li:1. Pasa todo a senos y cosenos¦2. Busca sen² + cos²¦3. Cancela lo repetido >> La receta >> Cuando no sepas por dónde empezar, cambia todo a senos y cosenos. Casi siempre se ve el camino.
= Si sen θ = 3/5, ¿cuánto vale cos θ? (primer cuadrante)|cos² θ = 1 − (3/5)² = 1 − 9/25|1 es 25/25: 25/25 − 9/25 = 16/25|Saca la raíz: cos θ = 4/5
? Si cos θ = 0, ¿cuánto vale sen²θ?|1|0|2|0 + sen²θ = 1.`;
MG_L.m7=`
f:x + 5 = 12 >> Ya sabes resolver ecuaciones >> En una ecuación normal buscas un número. En una trigonométrica buscas un ángulo. Lo demás es igual: dejar sola la incógnita.
f:sen x = 1/2 >> La pregunta detrás >> Léela así: ¿qué ángulo tiene seno un medio? Ya lo conoces de los ángulos famosos: 30 grados.
? ¿Qué ángulo cumple cos x = 1/2?|60°|30°|90°|Recuerda la lista: cos 60° = 1/2.
circ:150 >> ¡Pero hay otro! >> El seno es la altura. Hay dos puntos del círculo a la misma altura: uno a la derecha y otro a la izquierda. El de la izquierda es 180 menos 30: 150 grados.
f:seno: x y 180° − x¦coseno: x y 360° − x >> Cómo hallar la segunda solución >> Para el seno, los dos puntos tienen la misma altura. Para el coseno, están uno arriba y otro abajo.
? Si sen x = √3/2 y una solución es 60°, ¿cuál es la otra?|120°|300°|30°|Para el seno: 180 − 60.
= Resolver 2 sen x − 1 = 0|Suma 1 en los dos lados: 2 sen x = 1|Divide entre 2: sen x = 1/2|¿Qué ángulo tiene seno 1/2? 30°|La otra: 180° − 30° = 150°|Solución: x = 30° y x = 150°
? En 2 cos x = 1, ¿qué haces primero?|Dividir entre 2|Restar 2|Buscar el ángulo|Deja solo el coseno, igual que harías con una x.
li:sen x solo va de −1 a 1¦sen x = 2 → no tiene solución >> Una trampa >> El seno y el coseno son alturas en un círculo de radio 1. Nunca pasan de 1. Si te queda un número mayor, no hay solución.`;
MG_L.m8=`
plano:1,1,4,5 >> Geometría con números >> En el plano, cada punto tiene una dirección: cuánto a los lados y cuánto hacia arriba. Con eso podemos medir y dibujar sin regla.
f:pendiente = subida ÷ avance >> La pendiente >> Piensa en una loma. Si avanzas 3 pasos y subes 6, por cada paso subes 2. Esa es la pendiente: 2.
? Avanzas 4 y subes 12. ¿Cuál es la pendiente?|3|48|1/3|Divide la subida entre el avance.
= Pendiente entre (1, 2) y (3, 8)|Subida: resta las y. 8 − 2 = 6|Avance: resta las x en el mismo orden. 3 − 1 = 2|Pendiente: 6 ÷ 2 = 3
rec:-1,2 >> ¿Y si baja? >> Si la recta baja cuando avanzas, la pendiente es negativa. Si es plana, la pendiente es cero.
f:y = mx + b >> La ecuación de la recta >> La m es la pendiente: cuánto sube por paso. La b es donde empieza, cuando x vale cero: el corte con el eje vertical.
? En y = 2x + 5, ¿dónde corta la recta al eje y?|En 5|En 2|En 7|Pon x = 0 y mira qué queda.
f:d = √(avance² + subida²) >> Distancia: Pitágoras disfrazado >> Lo que avanzas y lo que subes son los catetos. La distancia en línea recta es la hipotenusa.
= Distancia entre (1, 1) y (4, 5)|Avance: 4 − 1 = 3|Subida: 5 − 1 = 4|3² + 4² = 25|Raíz de 25: la distancia es 5
f:punto medio = promedio >> El punto de la mitad >> Promedia las x y promedia las y. Entre 2 y 8, la mitad es 5.
vs:PARALELAS: misma pendiente¦PERPENDICULARES: voltea y cambia el signo >> Dos rectas >> Las paralelas suben igual y nunca se tocan. Las perpendiculares forman 90 grados: si una tiene pendiente 2, la otra tiene menos un medio.
? Una recta tiene pendiente 3. ¿Cuál es paralela a ella?|Pendiente 3|Pendiente −3|Pendiente 1/3|Paralelas: suben exactamente igual.`;
MG_L.m9=`
e:🍦 🔦 ✂️ >> Cortar un cono >> Toma un cono de helado y córtalo. Si el corte es derecho, sale un círculo. Si lo inclinas, una elipse. Si lo inclinas más, una parábola. Por eso se llaman cónicas.
f:x² + y² = r² >> La circunferencia >> Son todos los puntos que están a la misma distancia del centro. Y ya sabes medir distancias con Pitágoras: de ahí sale la ecuación.
? En x² + y² = 25, ¿cuánto mide el radio?|5|25|12,5|25 es el radio al cuadrado. Saca la raíz.
f:(x − h)² + (y − k)² = r² >> Si el centro se mueve >> El centro es el punto h, k. Fíjate: adentro aparecen con el signo contrario.
= Leer (x − 3)² + (y + 2)² = 16|Con la x hay −3: el centro está en x = 3|Con la y hay +2: el centro está en y = −2|16 es el radio al cuadrado: el radio es 4
? ¿Cuál es el centro de (x − 1)² + (y − 4)² = 9?|(1, 4)|(−1, −4)|(9, 3)|Toma los números con el signo contrario al que ves.
par:1,1,-2 >> La parábola >> Es la curva de una pelota en el aire. Su punto más alto o más bajo es el vértice. Si solo una letra está al cuadrado, es una parábola.
f:x²/a² + y²/b² = 1 >> La elipse >> Es un círculo estirado, como la órbita de un planeta. La a dice cuánto se estira a los lados y la b hacia arriba.
li:Coeficientes iguales: circunferencia¦Un solo cuadrado: parábola¦Suma con distintos: elipse¦Resta: hipérbola >> Reconocerlas de un vistazo >> Mira solo los términos al cuadrado: cuántos hay, si se suman o se restan, y si tienen el mismo número.
? ¿Qué es y = x² + 3?|Una parábola|Una circunferencia|Una elipse|Solo la x está al cuadrado.`;
MG_L.m10=`
e:🥕 ⚙️ 🥤 >> Una función es una máquina >> Entra una zanahoria y sale jugo. En matemáticas entra un número, la máquina le hace algo y sale otro. A cada entrada le toca una sola salida.
f:f(x) = 2x + 3 >> Cómo se lee >> Efe de equis. La f es el nombre de la máquina y la x es lo que entra. No es una multiplicación. Esta máquina duplica y suma 3.
= Calcular f(4) si f(x) = 2x + 3|Donde veas x, pon 4: 2 × 4 + 3|Primero multiplica: 8 + 3|f(4) = 11
? Si f(x) = 3x − 1, ¿cuánto es f(2)?|5|4|7|3 × 2 − 1.
li:Dominio: lo que puede entrar¦Rango: lo que puede salir >> Dominio y rango >> A algunas máquinas no les cabe cualquier cosa. El dominio son las entradas permitidas.
li:No se divide entre 0¦No hay raíz real de un negativo >> Las dos prohibiciones >> Para hallar el dominio, pregúntate: ¿algún número hace que divida entre cero o que quede una raíz de un negativo? Esos se sacan.
? ¿Qué número NO puede entrar en f(x) = 1/(x − 2)?|2|0|1|¿Cuándo queda cero abajo?
f:f(g(x)) >> Una máquina después de otra >> Primero trabaja la de adentro. Lo que sale entra en la de afuera. Eso es una función compuesta.
= f(g(3)) con g(x) = x + 1 y f(x) = 2x|Primero la de adentro: g(3) = 3 + 1 = 4|Ese 4 entra en f: 2 × 4|Resultado: 8
? Con las mismas máquinas, ¿cuánto es f(g(0))?|2|0|1|g(0) = 1, y luego f(1).
f:x → +3 → −3 → x >> La inversa >> Es la máquina al revés: si una suma 3, la inversa resta 3. Si multiplica por 2, la inversa divide entre 2.`;

/* ---------- de texto a pasos ---------- */
function clSteps(id){const t=mgById(id),o=[];if(MG_L[id]){MG_L[id].trim().split("\n").forEach(function(l){if(l[0]==="?"){const p=l.slice(2).split("|");const q={q:p[0],ops:p.slice(1,4),e:p[4]};if(p[5])q.fig=clFig(p.slice(5).join("|").replace(/^@/,""));o.push({q:q});}else if(l[0]==="="){const p=l.slice(2).split("|");o.push({x:p[0],s:p.slice(1)});}else{const p=l.split(">>");o.push({v:p[0].trim(),h:p[1].trim(),p:p[2].trim()});}});return o;}
 return clAuto(t);}
/* clase armada con lo que ya tiene el tema: idea → idea → ¿vamos bien? */
function clAuto(t){const o=[],G=MG_G[t.id]||[],Q=[];if(t.bk.length)shuffled(t.bk).slice(0,3).forEach(function(q){Q.push({q:q.q,ops:q.ops.slice(0,mgKid()?3:4),e:q.e});});else shuffled(G.map(function(_,i){return i;})).slice(0,3).forEach(function(i){Q.push(G[i]());});
 t.sc.forEach(function(s,i){o.push({v:s[0],h:"Idea "+(i+1)+" de "+t.sc.length,p:s[1]});});if(t.ex)o.push({x:"Un ejemplo resuelto",s:clCut(t.ex)});Q.forEach(function(q){o.push({q:q});});return o;}
function clCut(s){const P=s.split(/(?<=[.?!:])\s+(?=[A-ZÁÉÍÓÚÑ¿¡0-9√(])/).filter(Boolean),o=[];P.forEach(function(x){if(o.length&&(x.length<9||/:$/.test(o[o.length-1])))o[o.length-1]+=" "+x;else o.push(x);});return o;}

/* ---------- reproductor ---------- */
let CLS=null;
function clStart(id){const t=mgById(id);if(!t)return;agTheme();if(typeof stopGames==="function")stopGames();CLS={id:id,t:t,L:clSteps(id),i:0,k:0,miss:0};clDraw();}
/* pizarra en las clases de matemáticas (pedido 28-dic-2026: «acá faltó la pizarra»), igual que en el quiz y el profe de mate */
function clMath(){const C=CLS;return !!(C&&C.t&&typeof openBoard==="function"&&typeof MG_AR!=="undefined"&&MG_AR[C.t.a]&&MG_AR[C.t.a].m==="MA");}
function clBoard(){const C=CLS;if(!C)return;const s=C.L[C.i]||{},t=s.q?s.q.q:s.x||s.h||"";openBoard({q:String(t).replace(/[^0-9+\-−×÷ ]/g,"").replace(/\s+/g," ").trim()});}
function clDraw(){const C=CLS;if(!C)return;const s=C.L[C.i],n=C.L.length,last=C.i===n-1,B=agBtn("white"),M=agBtn("green","acc"),st=' style="text-align:center"';agHush();
 let h='<div class="clbar"><i><u style="width:'+Math.round((C.i+1)/n*100)+'%"></u></i><span>'+(C.i+1)+' / '+n+'</span></div>';
 if(s.q){if(!s.o)s.o=shuffled(s.q.ops.map(function(_,i){return i;}));h+='<div class="mgnote clq"><p><small>¿Vamos bien? No pone nota</small><b>'+esc(s.q.q)+'</b></p></div>'+(s.q.fig?eqFigHTML(s.q.fig):'')+s.o.map(function(k,i){return '<button class="agchoice eqo" id="clo'+i+'" onclick="clAns('+i+')"><b class="eql">'+"ABCD"[i]+'</b><span>'+esc(s.q.ops[k])+'</span></button>';}).join("")+'<div id="clFb" role="status"></div>';}
 else if(s.x){h+='<div class="mgnote clx"><p><small>Lo hacemos juntos</small><b>'+esc(s.x)+'</b></p><ol>'+s.s.slice(0,C.k+1).map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol></div><div id="clFb" role="status"></div>'+(C.k<s.s.length-1?'<button class="'+M+'"'+st+' onclick="CLS.k++;clDraw()">Siguiente paso ↓</button>':clNextBtn(last));}
 else h+='<div class="mgnote"><canvas id="clCv" aria-hidden="true"></canvas><h3>'+esc(s.h)+'</h3><p>'+esc(s.p)+'</p></div><div id="clFb" role="status"></div>'+clNextBtn(last);
 h+='<div class="agtools">'+(C.i?'<button onclick="clGo(-1)">← Atrás</button>':'')+'<button onclick="clSay()">🔊 Repetir</button>'+(clMath()?'<button onclick="clBoard()">✏️ Mi pizarra</button>':'')+'<button id="clHb" onclick="clHelp()">🙋 No entendí</button></div>';
 render(topbar("mgTopic('"+C.id+"')")+'<h2 class="clh">'+C.t.ic+' '+esc(C.t.nm)+'</h2>'+h);if(s.q&&s.q.fig)eqFigDraw(s.q.fig);clCanvas(s);clSay();}
function clNextBtn(last){return '<button class="'+agBtn("green","acc")+'" style="text-align:center" onclick="clGo(1)">'+(last?"Terminar la clase →":"Entendí, sigamos →")+'</button>';}
function clCanvas(s){const cv=document.getElementById("clCv");if(!cv)return;const W=520,H=320,v={id:CLS.id,c:MG_AR[CLS.t.a].c,sc:[[s.v,s.p]]},c=cv.getContext("2d"),t0=performance.now();cv.width=W;cv.height=H;const f=function(n){if(!document.body.contains(cv))return;const t=Math.max(0,(n-t0)/1000);/* el primer cuadro puede venir de antes de t0 */c.clearRect(0,0,W,H);shPaint(c,W,H,v,0,t,{cap:false});if(t<7)requestAnimationFrame(f);};requestAnimationFrame(f);}
function clSay(){const s=CLS&&CLS.L[CLS.i];if(!s)return;agSay(s.q?[["es",s.q.q]]:s.x?[["es",(CLS.k?"":s.x+". ")+s.s[CLS.k]]]:[["es",s.p]]);}
function clGo(d){const C=CLS;if(!C)return;C.k=0;C.i+=d;if(C.i>=C.L.length)return clEnd();if(C.i<0)C.i=0;clDraw();window.scrollTo(0,0);}
/* pregunta de la clase: si falla, pista y otra oportunidad; no entra en las notas ni en el cuaderno */
function clAns(i){const C=CLS,s=C.L[C.i],k=s.o[i],b=document.getElementById("clo"+i),fb=document.getElementById("clFb");if(!b||b.disabled)return;b.disabled=true;
 if(k===0){b.classList.add("ok");sOK();document.querySelectorAll(".eqo").forEach(function(x){x.disabled=true;});fb.innerHTML='<div class="agfix"><b>¡Eso es!</b><span>'+esc(s.q.e)+'</span></div>'+clNextBtn(C.i===C.L.length-1);agSay([["es","¡Eso es!"]]);}
 else{b.classList.add("no");C.miss++;const er=s.q.er&&s.q.er[s.q.ops[k]];fb.innerHTML='<div class="agfix"><b>Casi. Piénsalo así:</b><span>'+(er?esc(er)+". ":"")+esc(s.q.e)+'</span></div>';agSay([["es",s.q.e]]);}
 fb.scrollIntoView&&fb.scrollIntoView({behavior:"smooth",block:"nearest"});}
/* «no entendí»: otra explicación con IA; sin IA, el ejemplo del tema y las bases que lo sostienen */
async function clHelp(){const C=CLS,s=C&&C.L[C.i],b=document.getElementById("clHb"),fb=document.getElementById("clFb");if(!s||!b||b.disabled)return;b.disabled=true;const i=C.i,txt=s.q?s.q.q+" "+s.q.e:s.x?s.x+": "+s.s.slice(0,C.k+1).join(". "):s.h+": "+s.p,show=function(h,say){if(CLS!==C||C.i!==i||!document.body.contains(fb))return;fb.innerHTML='<div class="agfix mgex"><b>De otra forma</b><span>'+h+'</span></div>';if(say)agSay([["es",say]]);fb.scrollIntoView({behavior:"smooth",block:"nearest"});};
 if(typeof miaOn==="function"&&miaOn(1)){b.textContent="Pensando…";try{const r=await miaAsk("Eres docente en Colombia y le enseñas a alguien de "+miaGrade()+" que NUNCA ha visto este tema: "+C.t.nm+". No entendió esta parte de la clase: «"+txt+"». Explícala desde cero, con una comparación de la vida diaria ("+miaTaste()+") y un ejemplo con números fáciles. "+(mgKid()?"Máximo 3 frases muy sencillas.":"Máximo 5 frases cortas.")+' No uses términos que no hayas explicado. Texto simple, sin LaTeX ni markdown. Responde SOLO JSON: {"exp":""}',25000),t=miaStr(r&&r.exp,mgKid()?360:650);if(!t)throw 0;show(esc(t),t);if(document.body.contains(b)){b.disabled=false;b.textContent="🙋 Otra forma más";}return;}catch(e){}}
 const P=(MG_PRE[C.id]||[]).map(mgById).filter(Boolean);if(document.body.contains(b))b.textContent="🙋 No entendí";show(esc(C.t.ex||C.t.sc[0][1])+(P.length?'<br><br>Esta parte se apoya en: '+P.map(function(t){return '<button class="cllink" onclick="mgTopic(\''+t.id+'\')">'+t.ic+' '+esc(t.nm)+'</button>';}).join(" "):""));}
function clEnd(){const C=CLS,r=mgR0(C.id),p=prof(),nw=!r.cl;r.cl=todayStr();r.u=Date.now();r.nv=0;if(!r.st)r.st=1;if(nw){p.coins+=8;p.xp+=15;}touchDay().cl=(touchDay().cl||0)+1;CLS=null;save();agHush();sWIN();if(typeof kzHit==="function")kzHit("tema");
 render(topbar("mgTopic('"+C.id+"')")+'<div class="card endcard">'+agPic("magma",112,0)+'<h2>¡Clase terminada!</h2><p style="margin-bottom:12px">'+(C.miss>2?"Hubo partes difíciles y es normal. Empieza la práctica con calma: te explico cada error.":"Ya tienes la idea. Ahora pruébala con ejercicios: te explico cada error.")+(nw?" · +8 🪙":"")+'</p>'+(typeof kzEndHTML==="function"?kzEndHTML():"")+mgBtn("mgPractice('"+C.id+"')","✏️ Practicar ahora",1)+mgBtn("clStart('"+C.id+"')","🔁 Repetir la clase")+mgBtn("mgTopic('"+C.id+"')","Seguir después")+'</div>');agPortraits();}
