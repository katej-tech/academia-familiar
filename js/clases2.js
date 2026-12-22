"use strict";
/* ============ CLASES DE FÍSICA Y QUÍMICA DE 10.º ============
   Mismo formato de clases.js (MG_L). Visuales propios al final: mov, fz, en, cap, enl, rx, tp. */
MG_L.f1=`
e:📏 ⏱️ ⚖️ >> ¿Qué es medir? >> La física describe el mundo con números. Pero un número solo no dice nada: 5 ¿qué? Siempre va con su unidad: 5 metros, 5 segundos, 5 kilos.
li:Longitud: metro (m)¦Masa: kilogramo (kg)¦Tiempo: segundo (s) >> Las tres unidades básicas >> En física casi todo se calcula en metros, kilogramos y segundos. Si el problema trae otra unidad, primero se convierte.
= Pasar 72 km/h a m/s|72 km son 72.000 metros|1 hora son 3.600 segundos|72.000 ÷ 3.600 = 20|Entonces 72 km/h = 20 m/s
f:km/h ÷ 3,6 = m/s >> Un atajo >> Siempre sale lo mismo: dividir entre 3,6. Y para volver de metros por segundo a kilómetros por hora, multiplicas por 3,6.
? ¿Cuántos m/s son 36 km/h?|10 m/s|36 m/s|129,6 m/s|Divide 36 entre 3,6.
vs:ESCALAR: 20 °C, 5 kg, 3 s¦VECTOR: 5 m/s hacia el norte >> Dos clases de magnitudes >> Para la temperatura basta un número. Para la velocidad no: también importa hacia dónde vas. Las que necesitan dirección se llaman vectores.
? ¿Cuál de estas necesita dirección?|La fuerza|La masa|El tiempo|Piensa: ¿importa hacia dónde? Empujar a la izquierda no es igual que a la derecha.
fz:8 N,5 N,3 N >> Sumar en la misma línea >> Dos personas halan una caja. Si halan hacia lados contrarios, sus fuerzas se restan y gana la mayor. Si halan hacia el mismo lado, se suman.
? Halan una caja con 12 N a la derecha y 4 N a la izquierda. ¿Cuánto queda?|8 N a la derecha|16 N a la derecha|8 N a la izquierda|Van en sentidos contrarios: se restan y gana la mayor.
vec:4,3 >> Sumar en ángulo recto >> Si caminas 4 al este y 3 al norte, el resultado es la flecha directa del inicio al final. Es la hipotenusa de un triángulo, y ya sabes hallarla: Pitágoras.
= Fuerzas de 6 N al este y 8 N al norte|Forman ángulo recto: se usa Pitágoras|6² + 8² = 36 + 64 = 100|Raíz de 100: la resultante es 10 N
tri:vertical,horizontal,vector,θ >> Partir un vector >> También se puede al revés. Una flecha inclinada hace dos trabajos: un poco hacia el lado y un poco hacia arriba. Esas partes se llaman componentes.
f:horizontal = V · cos θ¦vertical = V · sen θ >> Cómo hallar las partes >> El coseno da la parte que está pegada al ángulo: la horizontal. El seno da la que está al frente: la vertical.
? Una fuerza de 10 N forma 30° con el piso. sen 30° = 0,5. ¿Cuánto vale su parte vertical?|5 N|20 N|10,5 N|Vertical = 10 × 0,5.`;
MG_L.f2=`
e:🚗 📍 🏁 >> ¿Qué es la velocidad? >> La velocidad dice cuánto avanzas en cada segundo. Si vas a 5 metros por segundo, en un segundo avanzas 5 metros, en dos segundos 10, en tres 15.
mov:0 >> Movimiento uniforme >> Cuando la velocidad no cambia, los espacios entre segundo y segundo son iguales. Eso es el movimiento rectilíneo uniforme: MRU.
f:d = v · t >> La fórmula sale sola >> Si cada segundo avanzas lo mismo, basta multiplicar: distancia igual a velocidad por tiempo.
? Vas a 6 m/s durante 4 s. ¿Cuánto avanzas?|24 m|10 m|1,5 m|6 metros, repetidos 4 veces.
= ¿Cuánto tarda en recorrer 100 m a 5 m/s?|La fórmula: d = v · t|Buscas el tiempo. La v multiplica, así que pasa dividiendo: t = d ÷ v|100 ÷ 5 = 20 s
mov:1 >> Movimiento acelerado >> Ahora el carro va cada vez más rápido. Mira: los espacios crecen en cada segundo. Es el movimiento uniformemente acelerado: MRUA.
bar:3,6,9,12|1 s,2 s,3 s,4 s >> ¿Qué es la aceleración? >> Es cuánta velocidad ganas en cada segundo. Una aceleración de 3 significa que cada segundo vas 3 metros por segundo más rápido. Por eso la unidad es metros por segundo al cuadrado.
? Partes del reposo y aceleras a 2 m/s². ¿Qué velocidad llevas a los 5 s?|10 m/s|7 m/s|2,5 m/s|Ganas 2 en cada segundo, durante 5 segundos.
f:v = v₀ + a·t >> Velocidad final >> La que tenías al inicio, que se escribe v cero, más la que ganaste. Si partes del reposo, v cero vale cero.
= Vas a 4 m/s y aceleras a 3 m/s² durante 5 s|Lo que tenías: 4|Lo que ganas: 3 × 5 = 15|Velocidad final: 4 + 15 = 19 m/s
f:d = v₀·t + a·t²/2 >> Distancia cuando aceleras >> Son dos partes que se suman: lo que habrías avanzado sin acelerar, más lo que avanzas de más por acelerar. Ojo: solo el tiempo va al cuadrado.
= Una moto parte del reposo con 2 m/s² durante 6 s. ¿Cuánto recorre?|Parte del reposo: la primera parte vale 0|Primero el cuadrado: 6² = 36|2 × 36 = 72|72 ÷ 2 = 36 m
bar:20,15,10,5,0|0 s,1 s,2 s,3 s,4 s >> Frenar también es acelerar >> Solo que la aceleración va en contra y le quita velocidad. Aquí el carro pierde 5 metros por segundo en cada segundo, hasta parar.
? Vas a 20 m/s y frenas a 4 m/s². ¿Cuánto tardas en parar?|5 s|80 s|16 s|Pierdes 4 en cada segundo. ¿Cuántas veces cabe 4 en 20?
li:¿Velocidad constante? d = v·t¦¿Acelera y piden velocidad? v = v₀ + a·t¦¿Acelera y piden distancia? d = v₀·t + a·t²/2 >> ¿Cuál fórmula uso? >> Antes de escribir, hazte dos preguntas: ¿la velocidad cambia? ¿Y qué me están pidiendo?`;
MG_L.f3=`
e:🪶 🔨 🌕 >> ¿Qué cae primero? >> En la Luna un astronauta soltó una pluma y un martillo. Llegaron juntos. En la Tierra la pluma tarda más solo porque el aire la frena. Sin aire, todo cae igual.
? Sin aire, sueltas a la vez una bola de 1 kg y otra de 5 kg. ¿Cuál llega primero?|Llegan juntas|La de 5 kg|La de 1 kg|La masa no cambia la caída. El aire era el que confundía.
bar:10,20,30,40|1 s,2 s,3 s,4 s >> La gravedad acelera >> Al caer, la velocidad aumenta unos 10 metros por segundo en cada segundo. A ese 10 lo llamamos g. El valor más exacto es 9,8, pero con 10 es más fácil.
f:v = g · t >> Velocidad al caer >> Es la fórmula del movimiento acelerado que ya conoces, con g en lugar de a. Como se suelta, la velocidad inicial es cero.
? ¿Qué velocidad lleva una piedra a los 3 s de soltarla?|30 m/s|13 m/s|45 m/s|Gana 10 en cada segundo, durante 3 segundos.
f:h = g · t² / 2 >> Altura de la caída >> También es la fórmula de antes. Con g igual a 10, puedes usar un atajo: 5 por el tiempo al cuadrado.
= Una piedra tarda 4 s en caer. ¿Desde qué altura cayó?|Primero el cuadrado: 4² = 16|10 × 16 = 160|160 ÷ 2 = 80 m
e:⬆️ 🏀 ⬇️ >> Lanzar hacia arriba >> Al subir, la gravedad le quita 10 metros por segundo en cada segundo. Arriba del todo la velocidad llega a cero, y después cae.
? Lanzas una pelota hacia arriba a 20 m/s. ¿Cuánto tarda en llegar al punto más alto?|2 s|20 s|4 s|Pierde 10 en cada segundo. ¿Cuándo llega a cero?
proy:45 >> Tiro parabólico >> Al patear un balón pasan dos cosas a la vez: avanza hacia el frente y, al mismo tiempo, sube y baja. Al juntarlas sale una curva: la parábola.
vs:HORIZONTAL: velocidad constante, d = v·t¦VERTICAL: caída libre, h = g·t²/2 >> El truco: separar >> No resuelvas la curva. Haz dos problemas fáciles: hacia el frente nada lo frena, y hacia abajo cae como cualquier piedra. Lo que los une es el tiempo.
= Lanzan una pelota de frente a 8 m/s desde 20 m de altura. ¿A qué distancia cae?|Primero lo vertical, para hallar el tiempo: 20 = 10 · t² ÷ 2|20 = 5 · t², entonces t² = 4|t = 2 s|Ahora lo horizontal: 8 × 2 = 16 m
? ¿Por qué se halla primero el tiempo de caída?|Porque la pelota avanza mientras está en el aire|Porque el tiempo siempre vale 2|Porque la velocidad horizontal aumenta|Cuando toca el piso, deja de avanzar. El tiempo es el mismo para los dos.
proy:45 >> En lo más alto >> Mira la flecha vertical: arriba desaparece. La horizontal nunca cambia. En terreno plano y sin aire, el mayor alcance se logra con 45 grados.`;
MG_L.f4=`
e:👉 📦 >> ¿Qué es una fuerza? >> Una fuerza es un empujón o un jalón. Puede hacer que algo arranque, frene, cambie de rumbo o se deforme. Se mide en newtons.
e:🚌 🧍 💥 >> Primera ley: la inercia >> Las cosas siguen como van. Si estás quieto, sigues quieto. Si te mueves, sigues igual hasta que una fuerza te cambie. Por eso, cuando el bus frena, tu cuerpo sigue hacia adelante.
? Una nave viaja por el espacio, sin fricción, y apaga los motores. ¿Qué pasa?|Sigue igual, a la misma velocidad|Se detiene poco a poco|Se detiene de una vez|Nada la frena. Sin fuerza, sigue como iba.
fz:30 N,10 N,20 N >> La fuerza neta >> Casi siempre actúan varias fuerzas a la vez. La fuerza neta es lo que queda al sumarlas todas. La fricción siempre va en contra del movimiento.
? Empujas con 50 N y la fricción es de 15 N. ¿Cuál es la fuerza neta?|35 N|65 N|50 N|La fricción va en contra: se resta.
f:F = m · a >> Segunda ley >> La fuerza neta es igual a la masa por la aceleración. Con más fuerza, aceleras más. Con más masa, aceleras menos: compara un carrito de mercado vacío con uno lleno.
= ¿Qué fuerza neta acelera a 3 m/s² una caja de 4 kg?|F = m · a|4 × 3 = 12|Se necesitan 12 N
= Empujas 5 kg con 40 N y la fricción es de 10 N. ¿Cuál es la aceleración?|Primero la fuerza neta: 40 − 10 = 30 N|F = m · a. Despeja: a = F ÷ m|30 ÷ 5 = 6 m/s²
? Una fuerza neta de 20 N actúa sobre 4 kg. ¿Cuál es la aceleración?|5 m/s²|80 m/s²|16 m/s²|a = F ÷ m.
vs:MASA: cuánta materia tienes, en kg¦PESO: con qué fuerza te atrae el planeta, en N >> Masa y peso no son lo mismo >> En la Luna tu masa es la misma, pero pesas unas seis veces menos porque allí la gravedad es más débil.
f:Peso = m · g >> Calcular el peso >> El peso es una fuerza: es la segunda ley, con la gravedad como aceleración. En la Tierra se multiplica la masa por 10, aproximadamente.
? ¿Cuánto pesa en la Tierra una mochila de 6 kg?|60 N|6 N|0,6 N|Masa por gravedad: 6 × 10.
e:🚀 🔥 >> Tercera ley: acción y reacción >> Si empujas una pared, la pared te empuja igual. El cohete lanza gases hacia abajo y los gases lo empujan hacia arriba. Las fuerzas siempre vienen en pareja.
? Si las dos fuerzas de la pareja son iguales, ¿por qué no se anulan?|Porque actúan sobre cuerpos distintos|Porque una es más fuerte|Porque una llega después|Una actúa sobre la pared y la otra sobre ti.`;
MG_L.f5=`
e:🧍 📦 ➡️ >> Trabajo no es cansarse >> En física hay trabajo cuando una fuerza mueve algo. Si empujas una pared una hora y no se mueve, te cansas, pero tu trabajo sobre ella es cero.
f:W = F · d >> Calcular el trabajo >> Fuerza por distancia, cuando empujas en la misma dirección en que se mueve. Se mide en julios: un newton que mueve algo un metro.
? Empujas una caja con 20 N y la mueves 3 m. ¿Cuánto trabajo haces?|60 J|23 J|0 J|Fuerza por distancia.
e:🔋 ⚡ 🏃 >> ¿Qué es la energía? >> Es la capacidad de hacer trabajo. No se crea ni se destruye: cambia de forma. La comida se vuelve movimiento, y el movimiento, calor.
f:Ec = m · v² / 2 >> Energía cinética: la del movimiento >> Todo lo que se mueve la tiene. Fíjate en que solo la velocidad va al cuadrado. Por eso, a doble velocidad, la energía es cuatro veces mayor.
= Energía cinética de 4 kg a 5 m/s|Primero el cuadrado: 5² = 25|4 × 25 = 100|100 ÷ 2 = 50 J
? Un carro duplica su velocidad. ¿Qué pasa con su energía cinética?|Se multiplica por 4|Se multiplica por 2|Queda igual|La velocidad va al cuadrado: 2 × 2.
f:Ep = m · g · h >> Energía potencial: la de la altura >> Al subir algo, guardas energía en él. Mientras más masa y más altura, más energía guardada.
? ¿Cuánta energía potencial tienen 3 kg a 2 m de altura? (g = 10 m/s²)|60 J|6 J|30 J|Multiplica los tres: 3 × 10 × 2.
en:1 >> Una se convierte en la otra >> Mira el carrito. Arriba tiene energía potencial. Al bajar, pierde altura y gana velocidad. Sin fricción, la suma de las dos siempre es la misma.
= Un carrito baja sin fricción desde 20 m. ¿Con qué velocidad llega?|Toda la potencial se vuelve cinética: m · g · h = m · v² ÷ 2|La masa está en los dos lados: se cancela|10 × 20 = v² ÷ 2, entonces 200 = v² ÷ 2|v² = 400|Raíz de 400: llega a 20 m/s
? Si el carrito pesa el doble y no hay fricción, ¿cómo llega abajo?|A la misma velocidad|Al doble de velocidad|A la mitad de velocidad|La masa se cancela, igual que en la caída libre.
f:P = W ÷ t >> Potencia: qué tan rápido >> Dos personas suben la misma caja. Hacen el mismo trabajo, pero la que tarda menos tiene más potencia. Se mide en vatios, como los bombillos.
? Un motor hace 600 J de trabajo en 3 s. ¿Cuál es su potencia?|200 W|1.800 W|603 W|Trabajo dividido entre tiempo.`;
MG_L.q1=`
e:🔬 🧱 >> ¿De qué está hecho todo? >> Si partes una moneda de oro una y otra vez, llegas a un pedacito que todavía es oro. Ese pedacito es un átomo. Es tan pequeño que en el grosor de un cabello caben cientos de miles.
atomo:6 >> ¿Qué hay adentro? >> En el centro está el núcleo, con dos partículas: protones y neutrones. Alrededor se mueven los electrones, que son muchísimo más livianos.
li:Protón: carga positiva (+)¦Neutrón: sin carga¦Electrón: carga negativa (−) >> Las cargas >> Las cargas contrarias se atraen, y por eso los electrones no se escapan. En un átomo neutro hay tantos electrones como protones.
? Un átomo neutro tiene 8 protones. ¿Cuántos electrones tiene?|8|16|0|Neutro: las cargas positivas y las negativas se compensan.
f:Z = protones >> El número atómico >> Es la cédula del elemento. Todo átomo con 6 protones es carbono; con 8, oxígeno. Si cambia el número de protones, cambia el elemento.
f:A = protones + neutrones >> El número de masa >> Cuenta lo que hay en el núcleo, que es donde está casi toda la masa.
= El sodio tiene Z = 11 y A = 23. ¿Cuántos neutrones tiene?|Z = 11: tiene 11 protones|A = 23: protones y neutrones suman 23|Neutrones: 23 − 11 = 12
? El aluminio tiene Z = 13 y A = 27. ¿Cuántos neutrones tiene?|14|40|13|Resta: A menos Z.
vs:ISÓTOPOS: cambian los neutrones¦IONES: cambian los electrones >> Dos variaciones >> Hay carbonos con 6 neutrones y otros con 8: son isótopos. Y si un átomo pierde o gana electrones, queda con carga: es un ion.
? Un átomo pierde un electrón. ¿Cómo queda?|Positivo|Negativo|Neutro|Perdió una carga negativa: ahora sobran las positivas.
cap:2,8,1|Na >> Los electrones van por pisos >> En el primer nivel caben 2 y en el segundo, 8. El sodio tiene 11 electrones: 2, 8 y 1. Los del último nivel se llaman electrones de valencia y son los que se unen con otros átomos.
? El oxígeno tiene 8 electrones: 2 y 6. ¿Cuántos son de valencia?|6|2|8|Solo cuentan los del último nivel.
tp:1 >> La tabla periódica es un mapa >> Los elementos van en orden de número atómico. Las filas se llaman periodos y las columnas, grupos. Los de una misma columna de los grupos principales tienen la misma cantidad de electrones de valencia: por eso se parecen.
vs:METALES: a la izquierda y al centro, pierden electrones¦NO METALES: arriba a la derecha, los ganan >> Metales y no metales >> Los metales tienen pocos electrones de valencia y los sueltan fácil. A los no metales les faltan pocos para llenar el nivel, así que los atraen. Esa atracción se llama electronegatividad.
e:🎈 💡 😌 >> Los gases nobles >> La última columna ya tiene su nivel lleno. No necesitan a nadie y casi no reaccionan. Ahí están el helio de los globos y el neón de los avisos.
? ¿Por qué el neón casi no reacciona?|Porque su último nivel está lleno|Porque no tiene electrones|Porque es muy pesado|No necesita ganar ni perder electrones.`;
MG_L.q2=`
cap:2,8|Ne >> ¿Por qué se unen los átomos? >> Los gases nobles están tranquilos: tienen su último nivel lleno, casi siempre con 8 electrones. Los demás átomos se unen para lograr eso. Se llama la regla del octeto.
? ¿Qué buscan los átomos al unirse?|Completar su último nivel|Perder el núcleo|Tener más protones|Quieren quedar como un gas noble.
enl:i >> Enlace iónico: uno da y otro recibe >> Al sodio le sobra un electrón y al cloro le falta uno. El sodio se lo da. Quedan con cargas contrarias y se atraen. Así se forma la sal de cocina.
enl:c >> Enlace covalente: compartir >> Dos hidrógenos tienen un electrón cada uno, y cada uno necesita dos. Ninguno lo regala, así que los comparten. Pasa entre no metales, como en el agua.
enl:m >> Enlace metálico: electrones libres >> En un metal, los electrones se mueven entre todos los átomos, como un mar. Por eso los metales conducen la electricidad.
li:Metal + no metal: iónico¦No metal + no metal: covalente¦Metal + metal: metálico >> ¿Cómo sé cuál es? >> Busca los elementos en la tabla periódica y mira si son metales. Con eso ya puedes reconocer el tipo de enlace.
? El oxígeno y el hidrógeno son no metales. ¿Qué enlace hay en el agua?|Covalente|Iónico|Metálico|Dos no metales: ninguno regala, comparten.
li:Sodio y potasio: 1+¦Calcio y magnesio: 2+¦Aluminio: 3+¦Cloro: 1−¦Oxígeno: 2− >> Las cargas más usadas >> Un metal que pierde un electrón queda con carga 1 más. Un no metal que gana dos queda con 2 menos. Estas aparecen en casi todos los ejercicios.
= Escribir la fórmula de calcio y cloro|Calcio: 2+. Cloro: 1−|La suma debe dar cero: un cloro no alcanza|Hacen falta dos cloros: 2 − 1 − 1 = 0|Fórmula: CaCl₂. El 2 pequeño dice cuántos cloros hay
= Aluminio y oxígeno|Aluminio: 3+. Oxígeno: 2−|Cruza los números: el 2 va con el aluminio y el 3 con el oxígeno|Al₂O₃. Comprueba: 2 × 3 = 6 positivas y 3 × 2 = 6 negativas
? Magnesio (2+) y cloro (1−). ¿Cuál es la fórmula?|MgCl₂|Mg₂Cl|MgCl|Necesitas dos cloros para compensar el 2+.
li:Óxido: un elemento con oxígeno, CaO¦Hidróxido: metal con OH, NaOH¦Ácido: empieza por H, HCl¦Sal: metal con no metal, NaCl >> Los apellidos: cuatro familias >> Para nombrar un compuesto, primero reconoce su familia. Mira cómo empieza y cómo termina la fórmula.
li:CaO: óxido de calcio¦NaOH: hidróxido de sodio¦HCl en agua: ácido clorhídrico¦NaCl: cloruro de sodio¦CO₂: dióxido de carbono >> Cómo se nombran >> Primero la familia y después el elemento. En las sales, el no metal termina en uro: cloruro. Con dos oxígenos se dice dióxido.
? ¿A qué familia pertenece el KOH?|Hidróxidos|Sales|Ácidos|Fíjate en el grupo OH.`;
MG_L.q3=`
e:🧊 💧 🪵 🔥 >> ¿Cambio físico o químico? >> Si el hielo se derrite, sigue siendo agua: es un cambio físico. Si la madera se quema, aparecen cenizas y gases que no estaban: es un cambio químico, una reacción.
? ¿Cuál es un cambio químico?|Un clavo que se oxida|Un vaso que se rompe|Agua que hierve|¿En cuál aparece una sustancia nueva?
f:Reactivos → Productos >> Cómo se escribe >> A la izquierda va lo que tienes y a la derecha lo que se forma. La flecha se lee: produce.
rx:H2,O2|H2O >> Los átomos no desaparecen >> Una reacción es como desarmar figuras de bloques y armar otras con las mismas piezas. Mira la cuenta: a la izquierda hay 2 oxígenos y a la derecha solo 1. Algo falta.
rx:H2,H2,O2|H2O,H2O >> Ahora sí >> Con dos moléculas de hidrógeno y dos de agua, las piezas coinciden: 4 hidrógenos y 2 oxígenos en cada lado. La ecuación está balanceada.
f:2 H₂O¦grande: cuántas moléculas¦pequeño: cuántos átomos en cada una >> El número grande y el pequeño >> El grande, adelante, multiplica toda la molécula. El pequeño es parte de la sustancia. En 2 H₂O hay 4 hidrógenos y 2 oxígenos.
? ¿Cuántos hidrógenos hay en 3 H₂O?|6|3|5|3 moléculas, con 2 hidrógenos cada una.
vs:SÍ: poner números adelante¦NO: cambiar los pequeños >> La regla de oro >> Si cambias un número pequeño, cambias la sustancia. H₂O es agua. H₂O₂ es agua oxigenada. Solo puedes poner números adelante.
= Balancear N₂ + H₂ → NH₃|Nitrógeno: 2 a la izquierda y 1 a la derecha. Pon un 2: N₂ + H₂ → 2 NH₃|Hidrógeno: a la derecha hay 2 × 3 = 6|A la izquierda vienen de a 2: necesitas 3 H₂|N₂ + 3 H₂ → 2 NH₃. Comprueba: 2 N y 6 H en cada lado
? 2 Mg + ? O₂ → 2 MgO. ¿Qué número falta?|1|2|4|A la derecha hay 2 oxígenos, y un O₂ ya trae 2.
= Balancear CH₄ + O₂ → CO₂ + H₂O|Carbono: 1 y 1. Está bien|Hidrógeno: 4 a la izquierda. Pon 2 H₂O|Oxígeno, al final: a la derecha hay 2 + 2 = 4|Pon 2 O₂. Queda CH₄ + 2 O₂ → CO₂ + 2 H₂O
rx:CH4,O2,O2|CO2,H2O,H2O >> Compruébalo con las piezas >> Un carbono, 4 hidrógenos y 4 oxígenos en cada lado. Un consejo: deja para el final el elemento que está solo, como el oxígeno.
li:Síntesis: se unen, A + B → AB¦Descomposición: se separa, AB → A + B¦Combustión: arde con oxígeno¦Neutralización: ácido + base → sal + agua >> Cuatro tipos de reacción >> Mira qué entra y qué sale. Si dos se vuelven una, es síntesis. Si una se parte, es descomposición. Al quemar por completo un combustible como el gas, salen CO₂ y agua.
? 2 H₂O → 2 H₂ + O₂. ¿Qué tipo de reacción es?|Descomposición|Síntesis|Combustión|Una sustancia se separa en dos.`;
MG_L.q4=`
e:🥚 📦 👟 >> Contar por paquetes >> No compras huevos de a uno, sino por docenas. Los átomos son tan pequeños que los químicos también usan un paquete, pero gigante. Se llama mol.
f:1 docena = 12¦1 mol = 6,02 × 10²³ >> El número de Avogadro >> Un mol tiene 602 mil trillones de partículas. No tienes que imaginarlo: es una cantidad, igual que docena.
? ¿Dónde hay más partículas: en 1 mol de agua o en 1 mol de hierro?|Hay las mismas|En el agua|En el hierro|Una docena de huevos y una de sandías tienen 12 cada una.
e:🥚 🍉 ⚖️ >> Igual cantidad, distinto peso >> Una docena de huevos y una de sandías tienen 12, pero no pesan lo mismo. Con los moles pasa igual. Lo que pesa un mol de una sustancia se llama masa molar.
li:Hidrógeno (H): 1¦Carbono (C): 12¦Nitrógeno (N): 14¦Oxígeno (O): 16 >> De dónde sale la masa molar >> De la tabla periódica. Cada elemento trae su masa. Aquí están las más usadas, en gramos por cada mol.
= Masa molar del agua, H₂O|Hay 2 hidrógenos: 2 × 1 = 2|Hay 1 oxígeno: 16|Suma: 2 + 16 = 18 gramos por mol
? ¿Cuál es la masa molar del CO₂? (C = 12, O = 16)|44 g/mol|28 g/mol|32 g/mol|Un carbono y dos oxígenos: 12 + 16 + 16.
f:moles = gramos ÷ masa molar >> De gramos a moles >> Si una bolsa trae 18 gramos y tienes 54, ¿cuántas bolsas hay? Divides. Con los moles es igual.
f:gramos = moles × masa molar >> De moles a gramos >> Es el camino contrario: si tienes 3 bolsas de 18 gramos, multiplicas.
? ¿Cuántos moles hay en 36 g de agua? (18 g/mol)|2 mol|648 mol|18 mol|36 dividido entre 18.
e:🍞 🍞 🧀 🥪 >> La ecuación es una receta >> Dos panes y un queso hacen un sándwich. Para 5 sándwiches necesitas 10 panes. Los números grandes de la ecuación son esa receta, pero en moles.
rx:N2,H2,H2,H2|NH3,NH3 >> Leer la receta >> Un mol de nitrógeno más 3 de hidrógeno dan 2 moles de amoniaco. Si duplicas uno, duplicas todos.
? En N₂ + 3 H₂ → 2 NH₃, ¿cuántos moles de NH₃ salen de 5 mol de N₂?|10 mol|5 mol|15 mol|Por cada N₂ salen 2 NH₃.
= ¿Cuántos gramos de agua salen de 4 g de H₂? 2 H₂ + O₂ → 2 H₂O|Pasa a moles: el H₂ pesa 2 g/mol, entonces 4 ÷ 2 = 2 mol|Usa la receta: 2 mol de H₂ dan 2 mol de H₂O|Vuelve a gramos: 2 × 18 = 36 g
li:1. Gramos a moles: divide¦2. Usa la receta¦3. Moles a gramos: multiplica >> Siempre los mismos tres pasos >> La receta funciona con moles, no con gramos. Por eso primero conviertes, luego usas la ecuación y al final vuelves.
e:🍞 🍞 🍞 🍞 🧀 🧀 🧀 >> El que se acaba primero >> Tienes 4 panes y 3 quesos. Solo salen 2 sándwiches, porque se acaba el pan. En química, lo que se acaba primero es el reactivo límite: él decide cuánto se produce.
? Con 6 panes y 5 quesos, a 2 panes y 1 queso por sándwich, ¿qué limita?|El pan|El queso|Ninguno|6 panes alcanzan para 3 sándwiches y el queso, para 5.`;

/* ---------- visuales de física y química ---------- */
const SH_AT={H:["#F1F5F9","#1E293B",.62],O:["#DC2626","#fff",.9],C:["#334155","#fff",.92],N:["#2563EB","#fff",.9]};
/* moléculas: lista de [elemento, dx, dy] en radios */
const SH_MO={H2:[["H",-.5,0],["H",.5,0]],O2:[["O",-.72,0],["O",.72,0]],N2:[["N",-.72,0],["N",.72,0]],H2O:[["H",-.95,.62],["H",.95,.62],["O",0,0]],CO2:[["O",-1.35,0],["O",1.35,0],["C",0,0]],CH4:[["H",-.9,-.9],["H",.9,-.9],["H",-.9,.9],["H",.9,.9],["C",0,0]],NH3:[["H",-1,.6],["H",1,.6],["H",0,-1.1],["N",0,0]]};
function shBall(c,x,y,r,col,ink,tx){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle="rgba(15,23,42,.35)";c.lineWidth=1.5;c.stroke();if(tx){c.fillStyle=ink;c.font="700 "+Math.max(11,r*1.05)+"px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText(tx,x,y+1);}}
Object.assign(SH_D,{
 /* posición en cada segundo: mov:0 uniforme · mov:1 acelerado */
 mov:function(c,B,a,t){const ac=a==="1",h=Math.min(B.h,210),y0=B.y+(B.h-h)/2,x0=B.x+34,w=B.w-76,g=y0+h*.62,n=5,f=function(s){return ac?s*s/(n*n):s/n;},s=Math.min(n,t*1.1),C=["#4F46E5","#DB2777"];shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");c.fillStyle="#475569";c.fillRect(B.x+14,g,B.w-28,5);
  for(let i=0;i<=n&&i<=s+.001;i++){const x=x0+f(i)*w;c.fillStyle="#1E1B4B";c.fillRect(x-1.5,g-8,3,18);if(!ac||i!==1){c.font="700 15px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText(i+" s",x,g+26);}if(i){const p=x0+f(i-1)*w;c.strokeStyle=C[i%2];c.lineWidth=5;c.beginPath();c.moveTo(p+3,g+46);c.lineTo(x-3,g+46);c.stroke();}}
  const X=x0+f(s)*w;c.save();c.translate(X,g-20);c.scale(-1,1);c.font="38px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText("🚗",0,0);c.restore();c.fillStyle="#1E1B4B";c.font="700 17px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText(ac?"Cada segundo avanza más":"Cada segundo avanza lo mismo",B.x+B.w/2,y0+26);},
 /* fuerzas sobre una caja: fz:derecha,izquierda,neta */
 fz:function(c,B,a,t){const p=a.split(",").map(function(s){return s.trim();}),v=p.map(parseFloat),h=Math.min(B.h,220),y0=B.y+(B.h-h)/2,cx=B.x+B.w/2,cy=y0+h*.36,b=54,mx=B.w/2-b/2-24,u=mx/Math.max(v[0],v[1]),k=shIn(t,.2),k2=shIn(t,1),k3=shIn(t,1.9);shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  c.fillStyle="#B45309";agRR(c,cx-b/2,cy-b/2,b,b,8);c.fill();c.strokeStyle="#78350F";c.lineWidth=3;c.stroke();c.textAlign="center";c.textBaseline="middle";c.font="700 18px "+SH_F;
  if(k>.1){shArrow(c,cx+b/2,cy,cx+b/2+v[0]*u*k,cy,"#4F46E5",7);c.fillStyle="#4338CA";c.fillText(p[0],cx+b/2+v[0]*u*.5,cy-24);}if(k2>.1){shArrow(c,cx-b/2,cy,cx-b/2-v[1]*u*k2,cy,"#DB2777",7);c.fillStyle="#BE185D";c.fillText(p[1],cx-b/2-Math.max(26,v[1]*u*.5),cy-24);}
  if(k3>.1){c.globalAlpha=k3;const y=y0+h*.72;shArrow(c,cx-v[2]*u/2,y,cx+v[2]*u/2,y,"#15803D",9);c.fillStyle="#166534";c.fillText("Queda: "+p[2]+" a la derecha",cx,y+26);c.globalAlpha=1;}},
 /* energía en una bajada: potencial ↔ cinética */
 en:function(c,B,a,t){const h=Math.min(B.h,240),y0=B.y+(B.h-h)/2,w=B.w*.66,x0=B.x+16,top=y0+44,bot=y0+h-34,Y=function(u){return top+(bot-top)*(.5-.5*Math.cos(Math.PI*u));};shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");c.beginPath();c.moveTo(x0,bot+14);for(let i=0;i<=40;i++)c.lineTo(x0+w*i/40,Y(i/40)+14);c.lineTo(x0+w,bot+14);c.closePath();c.fillStyle="#C7D2FE";c.fill();
  const q=(t*.42)%1.35,u=Math.min(1,Math.pow(Math.min(1,q),1.5)),ep=(bot-Y(u))/(bot-top),x=x0+14+(w-28)*u;c.font="32px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.save();c.translate(x,Y(u)-6);c.fillText("🛒",0,0);c.restore();
  [["Altura",ep,"#4F46E5"],["Velocidad",1-ep,"#DB2777"]].forEach(function(z,i){const X=x0+w+18+i*((B.w-w-40)/2),bw=(B.w-w-40)/2-10,H=bot-top;c.fillStyle="#E2E8F0";agRR(c,X,top,bw,H,7);c.fill();if(z[1]>.02){c.fillStyle=z[2];agRR(c,X,bot-H*z[1],bw,H*z[1],7);c.fill();}shFit(c,z[0],X+bw/2,bot+16,bw+8,14,"#1E293B",600);shFit(c,i?"Ec":"Ep",X+bw/2,top-16,bw,17,z[2]);});},
 /* electrones por niveles: cap:2,8,1|Na */
 cap:function(c,B,a,t){const p=a.split("|"),L=p[0].split(",").map(Number),s=Math.min(B.w,B.h),x=B.x+B.w/2,y=B.y+B.h/2,R=s*.46,r0=s*.12;shCard(c,x-s/2,y-s/2,s,s,20,"#F8FAFC");shBall(c,x,y,r0,"#DB2777","#fff",p[1]);L.forEach(function(n,i){const r=r0+(R-r0)*(i+1)/L.length*.94,k=shIn(t,.3+i*.6),last=i===L.length-1;c.globalAlpha=k;c.strokeStyle=last?"#F59E0B":"#A5B4FC";c.lineWidth=last?3.5:2.5;c.beginPath();c.arc(x,y,r,0,7);c.stroke();for(let j=0;j<n;j++){const q=j/n*Math.PI*2-Math.PI/2+t*.25*(i%2?-1:1);c.fillStyle=last?"#D97706":"#4F46E5";c.beginPath();c.arc(x+Math.cos(q)*r,y+Math.sin(q)*r,7,0,7);c.fill();}c.globalAlpha=1;});
  c.font="700 16px "+SH_F;c.textAlign="center";c.textBaseline="middle";if(B.w-s>190){c.fillStyle="#fff";c.fillText("Último nivel:",x-s/2-(B.w-s)/4,y-12);c.fillText(L[L.length-1]+(L[L.length-1]===1?" electrón":" electrones"),x-s/2-(B.w-s)/4,y+12);}},
 /* enlaces: enl:i iónico · c covalente · m metálico */
 enl:function(c,B,a,t){const h=Math.min(B.h,220),y0=B.y+(B.h-h)/2,x=B.x+B.w/2,y=y0+h*.5,r=Math.min(56,h*.27),T=function(s,X,Y,col){c.font="700 17px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillStyle=col||"#1E1B4B";c.fillText(s,X,Y);},el=function(X,Y){c.fillStyle="#F59E0B";c.beginPath();c.arc(X,Y,8,0,7);c.fill();c.fillStyle="#1E1B4B";c.font="700 13px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText("−",X,Y);};shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  if(a==="i"){const k=Math.min(1,Math.max(0,(t-.8)/1.6)),e=k*k*(3-2*k),d=r*(1.75-.62*(t>2.6?Math.min(1,(t-2.6)*1.5):0)),L=x-d,D=x+d;shBall(c,L,y,r*.86,"#4F46E5","#fff","Na");shBall(c,D,y,r,"#15803D","#fff","Cl");if(k<1)el(L+r*.86+(D-r-L-r*.86)*e,y-Math.sin(Math.PI*e)*r*1.05);else el(D-r*.98,y-r*.2);if(k>=1){T("+",L-r*.5,y-r*1.1,"#4338CA");T("−",D+r*.5,y-r*1.12,"#166534");}T(k<1?"El sodio le da un electrón al cloro":"Cargas contrarias: se atraen",x,y0+h-20);return;}
  if(a==="c"){const d=r*(1.5-.72*shIn(t/1.6,.2));[-1,1].forEach(function(k){c.globalAlpha=.8;shBall(c,x+k*d,y,r,k<0?"#93C5FD":"#A5B4FC","#1E1B4B","");c.globalAlpha=1;T("H",x+k*(d+r*.35),y);});const z=t>1.4?0:1;[-1,1].forEach(function(k){el(x+k*(z?d-r*.5:0),y+k*(z?0:13+Math.sin(t*3)*3));});T(z?"Cada uno tiene un electrón":"Los dos usan la pareja",x,y0+h-20);return;}
  const n=5,m=3,w=(B.w-50)/n,q=(h-60)/m;for(let i=0;i<n*m;i++)shBall(c,B.x+25+w*(i%n+.5),y0+14+q*(Math.floor(i/n)+.5),Math.min(w,q)*.32,"#94A3B8","#0F172A","+");for(let i=0;i<11;i++){const X=B.x+22+((i*83+t*(34+i%3*12))%(B.w-44)),Y=y0+16+((i*47)%(h-66))+Math.sin(t*2+i)*7;el(X,Y);}T("Los electrones se mueven por todo el metal",x,y0+h-20);},
 /* reacción con moléculas y cuenta de átomos: rx:H2,H2,O2|H2O,H2O */
 rx:function(c,B,a,t){const S=a.split("|").map(function(s){return s.split(",");}),N=S.map(function(L){const o={};L.forEach(function(m){SH_MO[m].forEach(function(x){o[x[0]]=(o[x[0]]||0)+1;});});return o;}),h=Math.min(B.h,250),y0=B.y+(B.h-h)/2,gp=40,w=(B.w-gp)/2,mh=h-48;
  S.forEach(function(L,j){const X=B.x+j*(w+gp),n=L.length,cols=n>1?2:1,rows=Math.ceil(n/cols),cw=w/cols,ch=mh/rows,r=Math.min(cw/5.2,ch/4.3,24);shCard(c,X,y0,w,h,18,"#F8FAFC");L.forEach(function(m,i){const k=shIn(t,.15+(j*n+i)*.3),row=Math.floor(i/cols),alone=n%cols&&i===n-1,x=X+(alone?w/2:cw*(i%cols+.5)),y=y0+8+ch*(row+.5);c.globalAlpha=k;SH_MO[m].forEach(function(q){const A=SH_AT[q[0]];shBall(c,x+q[1]*r*1.02,y+q[2]*r*1.02+Math.sin(t*2+i+j)*1.5,r*A[2],A[0],A[1],q[0]);});c.globalAlpha=1;});
   const E=Object.keys(N[0]),cw2=w/E.length;c.fillStyle="#E2E8F0";c.fillRect(X+10,y0+mh+4,w-20,2);E.forEach(function(e,i){const ok=N[0][e]===N[1][e];shFit(c,e+": "+(N[j][e]||0)+(j?ok?" ✓":" ✗":""),X+cw2*(i+.5),y0+mh+26,cw2-6,19,ok?"#166534":"#B91C1C");});});
  shArrow(c,B.x+w+5,y0+mh/2,B.x+w+gp-5,y0+mh/2,"#FDE047",6);},
 /* mapa de la tabla periódica */
 tp:function(c,B,a,t){const h=Math.min(B.h,B.w*.56),y0=B.y+(B.h-h)/2,u=Math.min((B.w-20)/18,(h-46)/7),x0=B.x+(B.w-u*18)/2,nm={"1,1":1,"2,14":1,"2,15":1,"2,16":1,"2,17":1,"3,15":1,"3,16":1,"3,17":1,"4,16":1,"4,17":1,"5,17":1},ml={"2,13":1,"3,14":1,"4,14":1,"4,15":1,"5,15":1,"5,16":1,"6,17":1},K=[["Metales","#4F46E5"],["Metaloides","#D97706"],["No metales","#DB2777"],["Gases nobles","#15803D"]];shCard(c,B.x,y0,B.w,h,18,"#F8FAFC");
  for(let r=1;r<=7;r++)for(let g=1;g<=18;g++){if(r===1&&g>1&&g<18||(r===2||r===3)&&g>2&&g<13)continue;const k=shIn(t,(g+r)*.05),z=r+","+g,i=g===18?3:nm[z]?2:ml[z]?1:0;c.globalAlpha=k;c.fillStyle=K[i][1];agRR(c,x0+(g-1)*u+1,y0+10+(r-1)*u+1,u-2,u-2,3);c.fill();}c.globalAlpha=1;
  c.font="700 14px "+SH_F;c.textBaseline="middle";c.textAlign="left";const W=K.map(function(k){return c.measureText(k[0]).width+28;});let x=B.x+(B.w-W.reduce(function(p,q){return p+q;},0))/2;const y=y0+h-17;K.forEach(function(k,i){c.fillStyle=k[1];agRR(c,x,y-6,12,12,3);c.fill();c.fillStyle="#1E293B";c.fillText(k[0],x+16,y+1);x+=W[i];});}
});
