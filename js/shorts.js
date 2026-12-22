"use strict";
/* ============ VIDEOS CORTOS ANIMADOS ============
   Todo se dibuja en canvas en el momento (no hay archivos de video ni servicios externos): escenas verticales con
   narración, subtítulos que siguen la voz y dibujos en movimiento. Funcionan sin internet.
   Hay uno por cada tema del programa (MG_T) y la serie de mitología griega (SH_MY). Prefijo sh. */
const SH_CH={zeus:{sk:"#F2C9A1",ha:"#E5E7EB",be:"#E5E7EB",ro:"#4F46E5",cr:"laurel",pr:"⚡"},hera:{sk:"#F7D3B0",ha:"#7C2D12",lo:1,ro:"#0E7490",cr:"corona",pr:"🦚"},poseidon:{sk:"#EBC19A",ha:"#0E7490",be:"#0E7490",ro:"#0369A1",cr:"corona",pr:"🔱"},hades:{sk:"#D6C6D9",ha:"#1F2937",be:"#1F2937",ro:"#3B0764",cr:"corona",pr:"🔥"},persefone:{sk:"#F7D3B0",ha:"#92400E",lo:1,ro:"#16A34A",cr:"flores",pr:"🌸"},atenea:{sk:"#F2C9A1",ha:"#78350F",lo:1,ro:"#B45309",cr:"casco",pr:"🦉"},apolo:{sk:"#F2C9A1",ha:"#F59E0B",ro:"#DC2626",cr:"laurel",pr:"☀️"},artemisa:{sk:"#E8B88A",ha:"#451A03",lo:1,ro:"#15803D",cr:"laurel",pr:"🏹"},afrodita:{sk:"#F9D5BB",ha:"#D97706",lo:1,ro:"#DB2777",cr:"flores",pr:"🌹"},hermes:{sk:"#EBC19A",ha:"#92400E",ro:"#0891B2",cr:"alado",pr:"📜"},hefesto:{sk:"#D9A77C",ha:"#451A03",be:"#451A03",ro:"#78350F",pr:"🔨"},ares:{sk:"#E3AE83",ha:"#1F2937",ro:"#991B1B",cr:"casco",pr:"🗡️"},dioniso:{sk:"#F2C9A1",ha:"#581C87",ro:"#7E22CE",cr:"flores",pr:"🍇"},cronos:{sk:"#CFA98A",ha:"#6B7280",be:"#6B7280",ro:"#1E293B",pr:"⏳"},prometeo:{sk:"#D9A77C",ha:"#7C2D12",be:"#7C2D12",ro:"#EA580C",pr:"🔥"},pandora:{sk:"#F7D3B0",ha:"#1F2937",lo:1,ro:"#C026D3",cr:"flores",pr:"🏺"},medusa:{sk:"#A7D7A0",ha:"#166534",ro:"#065F46",cr:"serp",pr:"🪨"},perseo:{sk:"#EBC19A",ha:"#78350F",ro:"#2563EB",cr:"casco",pr:"🛡️"},heracles:{sk:"#D9A77C",ha:"#451A03",be:"#451A03",ro:"#B45309",pr:"🦁"},icaro:{sk:"#F2C9A1",ha:"#92400E",ro:"#0284C7",al:1,pr:"☀️"},teseo:{sk:"#EBC19A",ha:"#451A03",ro:"#0F766E",cr:"laurel",pr:"🧶"},ariadna:{sk:"#F7D3B0",ha:"#1F2937",lo:1,ro:"#9333EA",cr:"corona",pr:"🧶"},ulises:{sk:"#E3AE83",ha:"#78350F",be:"#78350F",ro:"#1D4ED8",pr:"⛵"},narciso:{sk:"#F9D5BB",ha:"#F59E0B",ro:"#0D9488",cr:"flores",pr:"🪞"},eco:{sk:"#E8D5F2",ha:"#7C3AED",lo:1,ro:"#A78BFA",pr:"🗣️"},midas:{sk:"#EBC19A",ha:"#B45309",be:"#B45309",ro:"#CA8A04",cr:"corona",pr:"🪙"},socrates:{sk:"#E3AE83",ha:"#9CA3AF",be:"#9CA3AF",ro:"#F1F5F9",pr:"❓"},descartes:{sk:"#F2C9A1",ha:"#1F2937",lo:1,ro:"#111827",pr:"💭"},quijote:{sk:"#E3BC98",ha:"#9CA3AF",be:"#9CA3AF",ro:"#64748B",cr:"casco",pr:"📚"}};
const SH_MY=[];
function shM(id,ic,nm,c,sc,bk){SH_MY.push({id:"y"+id,ic:ic,nm:nm,c:c,my:1,sc:sc.trim().split("\n").map(function(l){const i=l.indexOf(">>");return[l.slice(0,i).trim(),l.slice(i+2).trim()];}),bk:bk.trim().split("\n").map(function(l){const p=l.split("|");return{q:p[0],ops:p.slice(1,5),e:p[5]};})});}
shM(1,"🌌","El origen: titanes contra dioses",["#1E1B4B","#7C3AED"],`
e:🌌 🌍 💫 >> Los griegos contaban que al principio solo había Caos, un vacío enorme. De él nació Gea, la Tierra.
p:cronos >> Gea y Urano, el cielo, tuvieron a los titanes. El más astuto era Cronos.
e:👶 🪨 😮 >> A Cronos le dijeron que un hijo suyo le quitaría el trono. Entonces se los tragaba al nacer.
p:zeus >> Pero Rea escondió al último, Zeus, y le dio a Cronos una piedra envuelta en pañales.
e:⚡ ⚔️ 🏔️ >> Zeus creció, liberó a sus hermanos y juntos vencieron a los titanes. Así comenzó el reino del Olimpo.`,`
¿Quién era Gea?|La Tierra|La Luna|El mar|El rayo|Nació del Caos y fue la madre de los titanes.
¿Qué le dio Rea a Cronos en vez de Zeus?|Una piedra envuelta en pañales|Un cordero envuelto en lana|Una manzana de oro brillante|Una copa llena de vino|Así salvó a su hijo.
¿Contra quién pelearon los dioses del Olimpo?|Contra los titanes|Contra los romanos|Contra los centauros|Contra los humanos|Se llama Titanomaquia.`);
shM(2,"⚡","Zeus, el rey del Olimpo",["#312E81","#0284C7"],`
p:zeus >> Zeus es el rey de los dioses. Vive en el monte Olimpo y lanza rayos cuando se enoja.
e:🎲 ☁️ 🌊 💀 >> Al vencer a los titanes, los tres hermanos sortearon el mundo.
li:Zeus: el cielo¦Poseidón: el mar¦Hades: el mundo de los muertos >> A Zeus le tocó el cielo, a Poseidón el mar y a Hades el mundo subterráneo.
p:hera >> Hera, su esposa, es la diosa del matrimonio. Su animal es el pavo real.
e:🏟️ 🥇 >> En su honor, los griegos hacían cada cuatro años los Juegos Olímpicos.`,`
¿Qué arma usa Zeus?|El rayo|El tridente|El arco|El martillo|Se lo hicieron los cíclopes.
¿Qué le tocó a Hades?|El mundo de los muertos|El cielo y las tormentas|El mar y los terremotos|Los campos y las cosechas|Por eso casi nunca subía al Olimpo.
¿Qué evento se hacía en honor a Zeus?|Los Juegos Olímpicos|Las fiestas del vino|El carnaval de máscaras|El año nuevo griego|En la ciudad de Olimpia, cada cuatro años.`);
shM(3,"🔱","Poseidón y Atenea: el concurso",["#0C4A6E","#0D9488"],`
p:poseidon >> Poseidón reina en el mar. Si golpea con su tridente, hay olas gigantes y terremotos.
e:🏛️ ❓ >> Una ciudad nueva buscaba protector. Dos dioses la querían: Poseidón y Atenea.
e:🔱 💧 🧂 >> Poseidón golpeó la roca y salió agua. ¡Pero era salada!
e:🫒 🌳 >> Atenea sembró un olivo: daba aceite, comida y madera.
p:atenea >> Ganó Atenea, y la ciudad se llamó Atenas. Es la diosa de la sabiduría y su animal es la lechuza.`,`
¿Qué le regaló Atenea a la ciudad?|Un olivo|Un caballo|Un barco|Un tesoro|Daba aceite, alimento y madera.
¿Por qué no sirvió el regalo de Poseidón?|El agua era salada|Era muy pequeño|Se congeló|Se lo robaron|No se podía beber.
¿De qué es diosa Atenea?|De la sabiduría|De la belleza|De las cosechas|De la familia|También de la estrategia en la guerra.`);
shM(4,"🌸","Hades, Perséfone y las estaciones",["#3B0764","#BE185D"],`
p:hades >> Hades vivía solo en el mundo subterráneo. Un día vio a Perséfone y se la llevó.
e:🌾 😢 ❄️ >> Su mamá, Deméter, diosa de las cosechas, se puso tan triste que nada volvió a crecer.
e:🍷 🔴 6️⃣ >> Zeus ordenó devolverla. Pero ella había comido semillas de granada, y eso la ataba a ese mundo.
p:persefone >> Entonces hicieron un trato: parte del año con su mamá y parte con Hades.
vs:CON SU MAMÁ: primavera y verano¦CON HADES: otoño e invierno >> Cuando vuelve, florece la primavera. Cuando se va, llega el frío. Así explicaban las estaciones.`,`
¿Qué explica este mito?|Las estaciones del año|Los terremotos del mar|Los colores del arcoíris|Las olas de la playa|Era la forma griega de entender por qué cambia el clima.
¿Quién es Deméter?|La diosa de las cosechas|La diosa del amor|La reina del mar|Una titánide malvada|Es la mamá de Perséfone.
¿Qué comió Perséfone?|Semillas de granada|Una manzana dorada|Pan con aceitunas|Uvas de Dioniso|Por eso tenía que volver cada año.`);
shM(5,"🔥","Prometeo roba el fuego",["#7C2D12","#EA580C"],`
p:prometeo >> Prometeo era un titán amigo de los humanos. Los veía pasar frío y comer crudo.
e:🔥 🏔️ 🤫 >> Un día subió al Olimpo y se robó el fuego para dárselo a la gente.
e:🍲 🏺 ⚒️ >> Con el fuego, los humanos aprendieron a cocinar, a hacer vasijas y a trabajar el metal.
e:⛓️ 🦅 😣 >> Zeus se enfureció. Lo encadenó a una montaña, y un águila lo molestaba todos los días.
p:heracles >> Muchos años después, Heracles rompió sus cadenas. El fuego de Prometeo es símbolo del conocimiento.`,`
¿Qué les dio Prometeo a los humanos?|El fuego|El oro|El vino|Las alas|Con él pudieron cocinar y crear herramientas.
¿Quién lo castigó?|Zeus|Poseidón|Atenea|Hermes|Porque desobedeció a los dioses.
¿Qué simboliza el fuego en este mito?|El conocimiento|El miedo|La riqueza|El sueño|Es lo que nos permite crear y avanzar.`);
shM(6,"🏺","La caja de Pandora",["#581C87","#DB2777"],`
p:pandora >> Los dioses crearon a Pandora y le dieron un regalo: una vasija cerrada. «Nunca la abras», le dijeron.
e:🏺 👀 🤔 >> Pero la curiosidad pudo más. Un día levantó la tapa, solo un poquito.
e:🌪️ 😡 🤒 😢 >> Salieron todos los males: la envidia, la enfermedad, la tristeza.
e:🏺 ✋ >> Asustada, la cerró de golpe. Adentro solo quedó una cosa.
e:✨ 💚 ✨ >> La esperanza. Por eso, aunque haya problemas, nunca la perdemos.`,`
¿Qué quedó en el fondo de la vasija?|La esperanza|El oro|El fuego|Un ratón|Es el mensaje del mito.
¿Por qué abrió Pandora la vasija?|Por curiosidad|Por hambre|Por orden de Zeus|Por accidente|Le habían dicho que no la abriera.
Hoy, «abrir la caja de Pandora» significa…|causar muchos problemas con una acción|encontrar un tesoro donde nadie buscaba|guardar un secreto durante muchos años|recibir un regalo de alguien famoso|Es una expresión que todavía usamos.`);
shM(7,"☀️","Apolo y Artemisa, los gemelos",["#B45309","#4338CA"],`
p:apolo >> Apolo es el dios de la luz, la música y la medicina. Toca la lira mejor que nadie.
p:artemisa >> Su gemela Artemisa es la diosa de la caza y de la Luna. Protege a los animales del bosque.
vs:APOLO: día, música, orden¦ARTEMISA: noche, bosque, libertad >> Uno es el día y la otra la noche: se completan.
e:🏛️ 🔮 >> En Delfos, una sacerdotisa de Apolo decía el futuro. Venían de toda Grecia a preguntarle.
t:Conócete a ti mismo >> En la entrada del templo había una frase famosa: conócete a ti mismo.`,`
¿De qué es diosa Artemisa?|De la caza y la Luna|Del mar y las tormentas|Del vino y el teatro|Del hogar y el fuego|Y es la gemela de Apolo.
¿Qué instrumento toca Apolo?|La lira|El tambor|La trompeta|El piano|Se la regaló Hermes.
¿Qué decía la entrada del templo de Delfos?|Conócete a ti mismo|Prohibido entrar|Viva Zeus|Aquí no hay eco|Sócrates tomó esa idea como lema.`);
shM(8,"📜","Hermes, Afrodita, Hefesto y Ares",["#155E75","#9D174D"],`
p:hermes >> Hermes es el mensajero. Con sus sandalias aladas llega a todas partes en un segundo.
p:afrodita >> Afrodita, diosa del amor, nació de la espuma del mar.
p:hefesto >> Hefesto es el herrero. Cojeaba, pero nadie hacía mejores armas y joyas.
p:ares >> Ares es el dios de la guerra: valiente, ruidoso y peleador.
p:dioniso >> Y Dioniso es el dios del vino, la fiesta y el teatro. ¡Las obras de teatro nacieron en sus celebraciones!`,`
¿Quién es el mensajero de los dioses?|Hermes|Ares|Hefesto|Hades|Usa sandalias con alas.
¿De dónde nació Afrodita?|De la espuma del mar|De la cabeza de Zeus|De una flor del bosque|Del fuego de un volcán|Es la diosa del amor y la belleza.
¿Qué arte nació en las fiestas de Dioniso?|El teatro|La pintura|La cocina|La escultura|La tragedia y la comedia griegas.`);
shM(9,"🐍","Perseo y Medusa",["#064E3B","#1D4ED8"],`
p:medusa >> Medusa tenía serpientes en vez de cabello. Quien la miraba a los ojos se volvía de piedra.
p:perseo >> A Perseo le pidieron vencerla. Parecía imposible, pero los dioses lo ayudaron.
e:🛡️ 👟 🗡️ >> Atenea le dio un escudo brillante como un espejo, y Hermes unas sandalias voladoras.
e:🛡️ 👀 💡 >> Su truco: nunca la miró de frente. La buscó en el reflejo del escudo.
e:🐎 ☁️ >> Así la venció, y de ella nació Pegaso, el caballo con alas. A veces, pensar vale más que la fuerza.`,`
¿Qué pasaba al mirar a Medusa?|Te volvías de piedra|Te quedabas dormido|Te salían alas|Olvidabas tu nombre|Por eso Perseo no la miró de frente.
¿Cómo la venció Perseo?|Mirándola en el reflejo del escudo|Durmiéndola con la música de la lira|Persiguiéndola hasta que se cansó|Convirtiéndola en estatua de sal|Usó la inteligencia.
¿Quién nació de Medusa?|Pegaso|El Minotauro|Cerbero|Un dragón|El caballo con alas.`);
shM(10,"🦁","Heracles y sus doce trabajos",["#78350F","#B91C1C"],`
p:heracles >> Heracles, a quien los romanos llamaron Hércules, era hijo de Zeus y el más fuerte de todos.
t:12 trabajos >> Para reparar un gran error, tuvo que cumplir doce trabajos imposibles.
e:🦁 🐉 🦌 🐗 >> Venció a un león de piel durísima y a la Hidra, que por cada cabeza cortada sacaba dos.
e:🐴 💩 🌊 >> También limpió en un día unos establos sucios de años. ¿Cómo? ¡Desvió dos ríos!
e:🐕🐕🐕 >> El último fue traer a Cerbero, el perro de tres cabezas. Lo logró y ganó la inmortalidad.`,`
¿Cuántos trabajos cumplió Heracles?|Doce|Tres|Veinte|Siete|Se los puso el rey Euristeo.
¿Cómo limpió los establos?|Desvió ríos|Con una escoba|Pidió ayuda a Zeus|Los quemó|Usó el ingenio, no solo la fuerza.
¿Qué era Cerbero?|Un perro de tres cabezas|Un león|Un barco|Una serpiente marina|Cuidaba la entrada del mundo de los muertos.`);
shM(11,"🧶","Teseo y el Minotauro",["#134E4A","#7C2D12"],`
e:🐂 🧍 🏰 >> En la isla de Creta había un laberinto. Adentro vivía el Minotauro: cuerpo de hombre y cabeza de toro.
p:teseo >> Cada cierto tiempo, Atenas debía enviar jóvenes al laberinto. El príncipe Teseo se ofreció a ir.
p:ariadna >> Ariadna, la hija del rey, le dio un ovillo de hilo y un consejo: amárralo a la puerta.
e:🧶 ➡️ 🐂 ➡️ 🚪 >> Teseo venció al monstruo y siguió el hilo para encontrar la salida.
t:El hilo de Ariadna >> Todavía decimos «hilo conductor» para hablar de lo que nos guía en un problema enredado.`,`
¿Qué era el Minotauro?|Mitad hombre, mitad toro|Un caballo con alas|Un gigante de un ojo|Un perro de tres cabezas|Vivía en el laberinto de Creta.
¿Qué le dio Ariadna a Teseo?|Un ovillo de hilo|Un mapa de Creta|Una lámpara mágica|Un escudo brillante|Para no perderse al volver.
¿Dónde estaba el laberinto?|En Creta|En Roma|En Egipto|En el Olimpo|Lo construyó Dédalo.`);
shM(12,"🪽","Ícaro, el que voló muy alto",["#075985","#F59E0B"],`
e:👨‍🔧 🏰 🔒 >> Dédalo, el inventor del laberinto, quedó encerrado en Creta con su hijo Ícaro.
e:🪶 🕯️ 💡 >> Como no podían salir por tierra ni por mar, hizo alas con plumas y cera.
p:icaro >> «No vueles muy bajo, porque el mar te moja. Ni muy alto, porque el sol derrite la cera», le advirtió.
e:☀️ 🕯️ 💧 🌊 >> Pero Ícaro se emocionó y subió y subió. La cera se derritió, y cayó al mar.
t:Ni muy alto ni muy bajo >> El mito nos habla de la imprudencia y de escuchar a quien sabe.`,`
¿Con qué hizo Dédalo las alas?|Con plumas y cera|Con hierro y cuero|Con tela y madera|Con hojas y barro|La cera pegaba las plumas.
¿Por qué cayó Ícaro?|El sol derritió la cera|El viento rompió las alas|Se quedó dormido volando|Chocó contra una montaña|Voló demasiado alto.
¿Qué enseña el mito?|A ser prudentes|A volar de noche|A no inventar nada|A desobedecer|Escuchar los consejos y medir los riesgos.`);
shM(13,"🐴","El caballo de Troya",["#713F12","#1E3A8A"],`
e:🍎 👸 ⚔️ >> Los griegos llevaban diez años tratando de entrar a la ciudad de Troya. Sus murallas eran invencibles.
p:ulises >> Entonces Ulises tuvo una idea: construir un caballo gigante de madera.
e:🐴 🤫 🪖 >> Adentro se escondieron soldados. Los demás fingieron irse en sus barcos.
e:🎉 🚪 🌙 >> Los troyanos creyeron que era un regalo y lo entraron. Esa noche, los griegos salieron y abrieron las puertas.
e:💻 🐴 🦠 >> Por eso hoy se llama «troyano» al programa que parece útil y trae un virus escondido.`,`
¿De quién fue la idea del caballo?|De Ulises|De Aquiles|De Zeus|De Paris|Era famoso por su astucia. En griego se llama Odiseo.
¿Qué había dentro del caballo?|Soldados griegos|Joyas y monedas|Comida y vino|Estatuas de dioses|Salieron de noche para abrir las puertas.
En computación, un troyano es…|un programa que engaña y trae algo dañino|un programa que limpia los virus del equipo|una clave que protege tus archivos|una copia de seguridad en internet|Parece un regalo, pero esconde un peligro.`);
shM(14,"👁️","Ulises y el cíclope",["#1E3A8A","#166534"],`
p:ulises >> Terminada la guerra, Ulises solo quería volver a casa. ¡Se demoró diez años!
e:🏝️ 🕳️ 👁️ >> En una isla lo atrapó Polifemo, un cíclope: un gigante con un solo ojo.
e:❓ 🙋 >> «¿Cómo te llamas?», preguntó el gigante. Y Ulises contestó: «Me llamo Nadie».
e:👁️ 💥 📢 >> Cuando Ulises lo dejó sin ver, el cíclope gritó: «¡Nadie me ataca!». Y ninguno vino a ayudarlo.
e:🐑 🧍 ⛵ >> Los marineros escaparon agarrados debajo de las ovejas. Lo cuenta Homero en la Odisea.`,`
¿Qué nombre dijo Ulises?|Nadie|Zeus|Homero|Polifemo|Por eso los otros cíclopes no lo ayudaron.
¿Cómo escaparon de la cueva?|Debajo de las ovejas|Volando con alas de cera|Por un túnel secreto|Vestidos de cíclopes|El cíclope tocaba el lomo de las ovejas y no los notó.
¿Quién cuenta esta historia?|Homero, en la Odisea|Platón, en La república|Cervantes, en el Quijote|Homero, en la Ilíada|La Ilíada cuenta la guerra; la Odisea, el regreso.`);
shM(15,"🪞","Narciso y Eco",["#0F766E","#7C3AED"],`
p:eco >> Eco era una ninfa muy conversadora. Hera la castigó: solo podría repetir lo último que oyera.
p:narciso >> Un día se enamoró de Narciso, un joven tan bello como orgulloso. Él la rechazó.
e:💔 🏔️ 🗣️ >> Triste, Eco se fue a las montañas. De ella solo quedó la voz: ¡el eco!
e:🧍 💧 😍 >> Narciso se vio en el agua y se enamoró de su propio reflejo. No quiso irse nunca de allí.
e:🌼 >> En ese lugar nació una flor: el narciso. Y hoy llamamos narcisista a quien solo se admira a sí mismo.`,`
¿Qué fenómeno explica la historia de Eco?|Que los sonidos se repitan en las montañas|Que la lluvia caiga más en las montañas|Que la Luna se refleje en el agua|Que las flores se cierren de noche|Es el sonido que rebota.
¿De quién se enamoró Narciso?|De su reflejo|De Eco|De Hera|De una sirena|Se vio en el agua.
¿Qué es una persona narcisista?|Quien solo se admira a sí misma|Quien repite lo que otros dicen|Quien cuida mucho las flores|Quien prefiere estar en silencio|La palabra viene de este mito.`);
shM(16,"🪙","El rey Midas",["#854D0E","#CA8A04"],`
p:midas >> El rey Midas ayudó a un amigo de Dioniso. El dios le concedió un deseo.
e:✋ ➡️ 🪙 >> «Que todo lo que toque se vuelva oro», pidió. ¡Y se cumplió!
e:🍞 🪙 🍎 🪙 >> Al principio fue feliz. Pero cuando quiso comer, el pan se volvió oro.
e:👧 ➡️ 🗿 😭 >> Se cuenta que hasta abrazó a su hija, y se convirtió en estatua.
e:🌊 🙏 >> Arrepentido, se lavó en un río y perdió el don. Entendió que el oro no lo es todo.`,`
¿Qué deseo pidió Midas?|Que todo lo que tocara fuera oro|Que su reino fuera el más grande|Que nunca se volviera viejo|Que pudiera volar como Hermes|Lo pidió por codicia.
¿Por qué fue un problema?|No podía comer ni abrazar|No podía dormir de noche|Le robaban todo el oro|El oro pesaba demasiado|Todo se convertía en metal.
¿Qué enseña el mito?|Que la codicia puede salir cara|Que el oro es malo para la salud|Que hay que nadar|Que los reyes mandan|Hay cosas más valiosas que el dinero.`);

/* ================= DIBUJO ================= */
const SH_F='"Fredoka","Nunito","Segoe UI",system-ui,sans-serif';
function shWrap(c,t,w){const out=[];let l="";String(t).split(" ").forEach(function(x){const y=l?l+" "+x:x;if(c.measureText(y).width>w&&l){out.push(l);l=x;}else l=y;});if(l)out.push(l);return out;}
function shIn(t,d){return 1-Math.pow(1-Math.max(0,Math.min(1,(t-d)/.45)),3);}
/* texto centrado que se ajusta al ancho */
function shFit(c,t,x,y,w,px,col,wt){let s=px;do{c.font=(wt||700)+" "+s+"px "+SH_F;s-=1;}while(c.measureText(t).width>w&&s>9);c.fillStyle=col;c.fillText(t,x,y);return s+1;}
function shCard(c,x,y,w,h,r,col){c.save();c.shadowColor="rgba(0,0,0,.28)";c.shadowBlur=18;c.shadowOffsetY=6;c.fillStyle=col||"#FFFFFF";agRR(c,x,y,w,h,r);c.fill();c.restore();}
function shGod(c,x,y,s,o,t,talk){ /* x,y = centro del pecho; s = tamaño */
 const b=Math.sin(t*2)*s*.02,bl=(t%3.4)<.12,m=talk?Math.abs(Math.sin(t*11))*.09+.02:.02;y+=b;c.save();c.lineJoin="round";c.lineCap="round";
 if(o.al){c.fillStyle="#F8FAFC";[-1,1].forEach(function(k){c.save();c.translate(x+k*s*.3,y+s*.05);c.rotate(k*(.25+Math.sin(t*5)*.18));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(k*s*.7,-s*.7,k*s*.95,-s*.12);c.quadraticCurveTo(k*s*.6,s*.1,k*s*.62,s*.3);c.quadraticCurveTo(k*s*.3,s*.2,0,s*.3);c.fill();c.restore();});}
 const hy=y-s*.42,r=s*.27;
 if(o.lo){c.fillStyle=o.ha;c.beginPath();c.moveTo(x-r*1.12,hy-r*.2);c.quadraticCurveTo(x-r*1.6,y+s*.2,x-r*.7,y+s*.28);c.lineTo(x+r*.7,y+s*.28);c.quadraticCurveTo(x+r*1.6,y+s*.2,x+r*1.12,hy-r*.2);c.closePath();c.fill();}
 /* túnica */
 const g=c.createLinearGradient(x,y-s*.2,x,y+s*.85);g.addColorStop(0,o.ro);g.addColorStop(1,agMix(o.ro.length===7?o.ro:"#334155","#000000",.32));c.fillStyle=g;c.beginPath();c.moveTo(x-s*.2,y-s*.16);c.quadraticCurveTo(x-s*.42,y-s*.12,x-s*.36,y+s*.2);c.quadraticCurveTo(x-s*.5,y+s*.6,x-s*.52,y+s*.85);c.quadraticCurveTo(x,y+s*.95,x+s*.52,y+s*.85);c.quadraticCurveTo(x+s*.5,y+s*.6,x+s*.36,y+s*.2);c.quadraticCurveTo(x+s*.42,y-s*.12,x+s*.2,y-s*.16);c.closePath();c.fill();
 c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=s*.05;c.beginPath();c.moveTo(x-s*.27,y-s*.14);c.quadraticCurveTo(x+s*.1,y+s*.1,x+s*.33,y+s*.3);c.stroke();c.strokeStyle="#FBBF24";c.lineWidth=s*.035;c.beginPath();c.moveTo(x-s*.38,y+s*.32);c.quadraticCurveTo(x,y+s*.42,x+s*.38,y+s*.32);c.stroke();
 /* brazos */
 const wa=Math.sin(t*2.2)*.12;c.strokeStyle=o.sk;c.lineWidth=s*.12;c.beginPath();c.moveTo(x-s*.33,y);c.quadraticCurveTo(x-s*.55,y+s*.2,x-s*.42,y+s*.36);c.stroke();const hx=x+s*(.62+wa*.3),hh=y-s*(.12+wa);c.beginPath();c.moveTo(x+s*.33,y);c.quadraticCurveTo(x+s*.6,y+s*.12,hx,hh);c.stroke();
 if(o.pr){c.font=s*.46+"px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText(o.pr,hx+s*.06,hh-s*.24+Math.sin(t*3)*s*.03);}
 /* cabeza */
 c.fillStyle=o.sk;c.fillRect(x-s*.07,y-s*.26,s*.14,s*.14);c.beginPath();c.arc(x,hy,r,0,7);c.fill();[-1,1].forEach(function(k){c.beginPath();c.arc(x+k*r*.98,hy+r*.08,r*.17,0,7);c.fill();});
 if(o.be){c.fillStyle=o.be;c.beginPath();c.moveTo(x-r*.98,hy+r*.05);c.quadraticCurveTo(x-r*.95,hy+r*1.35,x,hy+r*1.75);c.quadraticCurveTo(x+r*.95,hy+r*1.35,x+r*.98,hy+r*.05);c.quadraticCurveTo(x+r*.55,hy+r*.5,x,hy+r*.36);c.quadraticCurveTo(x-r*.55,hy+r*.5,x-r*.98,hy+r*.05);c.fill();}
 if(o.cr==="serp"){for(let i=0;i<8;i++){const a=Math.PI*(1.02+i*.137),w=Math.sin(t*4+i)*r*.2;c.strokeStyle=i%2?"#16A34A":"#4ADE80";c.lineWidth=r*.2;c.beginPath();c.moveTo(x+Math.cos(a)*r*.8,hy+Math.sin(a)*r*.8);c.quadraticCurveTo(x+Math.cos(a)*r*1.4+w,hy+Math.sin(a)*r*1.4,x+Math.cos(a)*r*1.75-w,hy+Math.sin(a)*r*1.75);c.stroke();c.fillStyle="#DC2626";c.beginPath();c.arc(x+Math.cos(a)*r*1.78-w,hy+Math.sin(a)*r*1.78,r*.07,0,7);c.fill();}}
 else{c.fillStyle=o.ha;c.beginPath();c.arc(x,hy-r*.08,r*1.07,Math.PI*1.04,Math.PI*1.96);c.quadraticCurveTo(x+r*.35,hy-r*.75,x,hy-r*.52);c.quadraticCurveTo(x-r*.5,hy-r*.75,x-r*1.04,hy-r*.2);c.fill();}
 c.fillStyle="#1F2937";[-1,1].forEach(function(k){if(bl){c.fillRect(x+k*r*.38-r*.12,hy+r*.02,r*.24,r*.05);}else{c.fillStyle="#fff";c.beginPath();c.ellipse(x+k*r*.38,hy,r*.17,r*.2,0,0,7);c.fill();c.fillStyle="#1F2937";c.beginPath();c.arc(x+k*r*.38+Math.sin(t*.8)*r*.05,hy+r*.02,r*.1,0,7);c.fill();}c.fillStyle=o.be||(o.ha==="#E5E7EB"?"#9CA3AF":o.ha);c.fillRect(x+k*r*.38-r*.18,hy-r*.34,r*.36,r*.07);c.fillStyle="#1F2937";});
 c.fillStyle="rgba(220,80,60,.25)";[-1,1].forEach(function(k){c.beginPath();c.arc(x+k*r*.62,hy+r*.32,r*.15,0,7);c.fill();});
 c.fillStyle="#7F1D1D";c.beginPath();c.ellipse(x,hy+r*(o.be?.6:.5),r*.24,r*(.05+m*2.4),0,0,7);c.fill();
 if(o.cr==="corona"){c.fillStyle="#FBBF24";c.beginPath();c.moveTo(x-r*.8,hy-r*.62);c.lineTo(x-r*.88,hy-r*1.45);c.lineTo(x-r*.4,hy-r*1.02);c.lineTo(x,hy-r*1.6);c.lineTo(x+r*.4,hy-r*1.02);c.lineTo(x+r*.88,hy-r*1.45);c.lineTo(x+r*.8,hy-r*.62);c.closePath();c.fill();c.fillStyle="#DC2626";c.beginPath();c.arc(x,hy-r*.95,r*.11,0,7);c.fill();}
 if(o.cr==="laurel"||o.cr==="flores")for(let i=0;i<9;i++){const a=Math.PI*(1.06+i*.11),X=x+Math.cos(a)*r*1.03,Y=hy+Math.sin(a)*r*.98-r*.02;c.save();c.translate(X,Y);c.rotate(a+1.2);c.fillStyle=o.cr==="laurel"?(i%2?"#FACC15":"#EAB308"):["#FB7185","#FDE047","#F0ABFC"][i%3];c.beginPath();if(o.cr==="laurel")c.ellipse(0,0,r*.24,r*.1,0,0,7);else c.arc(0,0,r*.14,0,7);c.fill();c.restore();}
 if(o.cr==="casco"||o.cr==="alado"){c.fillStyle=o.cr==="casco"?"#D97706":"#E2E8F0";c.beginPath();c.arc(x,hy-r*.12,r*1.14,Math.PI*1.02,Math.PI*1.98);c.closePath();c.fill();if(o.cr==="casco"){c.fillStyle="#DC2626";c.beginPath();c.moveTo(x-r*.9,hy-r*1);c.quadraticCurveTo(x,hy-r*2.3,x+r*1,hy-r*.9);c.quadraticCurveTo(x,hy-r*1.6,x-r*.9,hy-r*1);c.fill();}else{c.fillStyle="#fff";[-1,1].forEach(function(k){c.beginPath();c.moveTo(x+k*r*1,hy-r*.5);c.quadraticCurveTo(x+k*r*1.9,hy-r*(1.5+Math.sin(t*8)*.15),x+k*r*1.7,hy-r*.45);c.closePath();c.fill();});}}
 c.restore();}
/* ejes y cuadrícula: devuelve conversores */
function shAxes(c,B,n){const s=Math.min(B.w,B.h),x0=B.x+(B.w-s)/2,y0=B.y+(B.h-s)/2,u=s/(2*n),X=function(v){return x0+s/2+v*u;},Y=function(v){return y0+s/2-v*u;};shCard(c,x0,y0,s,s,18,"#F8FAFC");c.strokeStyle="#DBE3EE";c.lineWidth=1;for(let i=-n+1;i<n;i++){c.beginPath();c.moveTo(X(i),y0+6);c.lineTo(X(i),y0+s-6);c.moveTo(x0+6,Y(i));c.lineTo(x0+s-6,Y(i));c.stroke();}c.strokeStyle="#64748B";c.lineWidth=2;c.beginPath();c.moveTo(X(0),y0+6);c.lineTo(X(0),y0+s-6);c.moveTo(x0+6,Y(0));c.lineTo(x0+s-6,Y(0));c.stroke();return{X:X,Y:Y,u:u,x0:x0,y0:y0,s:s};}
function shPlot(c,A,n,f,k){c.save();agRR(c,A.x0,A.y0,A.s,A.s,18);c.clip();c.strokeStyle="#DB2777";c.lineWidth=4;c.lineCap="round";c.beginPath();let st=0;for(let i=0;i<=120*k;i++){const x=-n+i*2*n/120,y=f(x);if(Math.abs(y)>n*2){st=0;continue;}if(st)c.lineTo(A.X(x),A.Y(y));else c.moveTo(A.X(x),A.Y(y));st=1;}c.stroke();c.restore();}
function shArrow(c,x1,y1,x2,y2,col,w){const a=Math.atan2(y2-y1,x2-x1),h=w*3.4;c.strokeStyle=c.fillStyle=col;c.lineWidth=w;c.lineCap="round";c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7);c.stroke();c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h);c.lineTo(x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h);c.fill();}
const SH_D={
 /* ángulo entre dos rayos: ang:60,etiqueta */
 ang:function(c,B,a,t){const p=a.split(","),g=+p[0],s=Math.min(B.w*.9,B.h*1.25),h=Math.min(B.h,s*.8),y0=B.y+(B.h-h)/2;shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");const x=B.x+B.w/2-(g<100?s*.3:0),y=y0+h*.78,R=Math.min(s*.56,h*.66),k=shIn(t/1.6,.1),an=g*k*Math.PI/180;c.fillStyle="rgba(245,158,11,.2)";c.beginPath();c.moveTo(x,y);c.arc(x,y,R*.42,0,-an,true);c.fill();c.strokeStyle="#F59E0B";c.lineWidth=4;c.beginPath();c.arc(x,y,R*.42,0,-an,true);c.stroke();shArrow(c,x,y,x+R,y,"#4F46E5",5);shArrow(c,x,y,x+Math.cos(an)*R,y-Math.sin(an)*R,"#DB2777",5);c.fillStyle="#1E1B4B";c.beginPath();c.arc(x,y,7,0,7);c.fill();if(g===90&&k>.95){c.strokeStyle="#1E1B4B";c.lineWidth=3;c.strokeRect(x,y-22,22,22);}c.font="700 22px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#B45309";c.fillText(Math.round(g*k)+"°",x+Math.cos(an/2)*R*.62,y-Math.sin(an/2)*R*.62);if(p[1]){c.font="600 16px "+SH_F;c.fillStyle="#475569";c.fillText(p[1],B.x+B.w/2,y0+h-14);}},
 /* fracciones en barras: frac:3,4|1,2 */
 frac:function(c,B,a,t){const L=a.split("|"),h=Math.min(70,B.h/L.length-26);L.forEach(function(l,i){const p=l.split(",").map(Number),y=B.y+B.h/2+(i-(L.length-1)/2)*(h+30)-h/2,w=B.w-84;shCard(c,B.x,y-8,B.w,h+16,16);for(let j=0;j<p[1];j++){const k=shIn(t,.2+j*.18+i*.5);c.fillStyle=j<p[0]?["#7C3AED","#DB2777"][i%2]:"#E2E8F0";c.globalAlpha=j<p[0]?.15+.85*k:1;c.fillRect(B.x+10+w/p[1]*j+1.5,y,w/p[1]-3,h);c.globalAlpha=1;}c.fillStyle="#1E1B4B";c.font="700 26px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillText(p[0]+"/"+p[1],B.x+B.w-38,y+h/2);});},
 /* salto en la recta numérica: num:-3,5 */
 num:function(c,B,a,t){const p=a.split(",").map(Number),e=p[0]+p[1],lo=Math.min(p[0],e,0)-1,hi=Math.max(p[0],e,0)+1,h=Math.min(B.h,190),y0=B.y+(B.h-h)/2,y=y0+h*.66,w=B.w-44,X=function(v){return B.x+22+(v-lo)/(hi-lo)*w;};shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");c.strokeStyle="#334155";c.lineWidth=3;c.beginPath();c.moveTo(B.x+12,y);c.lineTo(B.x+B.w-12,y);c.stroke();c.textAlign="center";c.textBaseline="middle";c.font="700 16px "+SH_F;for(let v=lo;v<=hi;v++){c.beginPath();c.moveTo(X(v),y-7);c.lineTo(X(v),y+7);c.stroke();c.fillStyle=v===p[0]||v===e?"#DB2777":"#475569";c.fillText(mgM(v),X(v),y+24);}const d=Math.sign(p[1]),k=Math.min(Math.abs(p[1]),t*1.8);c.strokeStyle="#7C3AED";c.lineWidth=4;for(let i=0;i<k;i++){const q=Math.min(1,k-i),x1=X(p[0]+d*i),x2=X(p[0]+d*(i+1)),r=Math.abs(x2-x1)/2;c.beginPath();if(d>0)c.arc((x1+x2)/2,y-8,r,Math.PI,Math.PI*(1+q));else c.arc((x1+x2)/2,y-8,r,0,-Math.PI*q,true);c.stroke();}c.fillStyle="#1E1B4B";c.font="700 20px "+SH_F;c.fillText(mgM(p[0])+" "+mgP(p[1])+" = "+mgM(e),B.x+B.w/2,y0+24);},
 /* radios acostados sobre el borde: rad:3.1416 */
 rad:function(c,B,a,t){const g=+a,s=Math.min(B.w,B.h),x=B.x+B.w/2,y=B.y+B.h/2,r=s*.35,k=shIn(t/2.4,.15)*g,C=["#DB2777","#F59E0B","#0EA5E9","#16A34A"];shCard(c,x-s/2,y-s/2,s,s,20,"#F8FAFC");c.strokeStyle="#CBD5E1";c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.lineCap="butt";for(let i=0;i<k;i++){c.strokeStyle=C[i%4];c.lineWidth=9;c.beginPath();c.arc(x,y,r,-i,-Math.min(k,i+1),true);c.stroke();}c.strokeStyle="#4F46E5";c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x+r,y);c.lineTo(x,y);c.lineTo(x+Math.cos(k)*r,y-Math.sin(k)*r);c.stroke();c.textAlign="center";c.textBaseline="middle";c.font="700 17px "+SH_F;c.fillStyle="#4F46E5";c.fillText("radio",x+r*.5,y+15);c.fillStyle="#B45309";c.font="700 20px "+SH_F;c.fillText(g>3?"π radianes":"1 radián",x,y+r*.55);},
 /* cuad:4 = cuadrícula de 4×4 · cuad:x,3 = área de (x+3)² en cuatro pedazos */
 cuad:function(c,B,a,t){const s=Math.min(B.w,B.h)*.92,x=B.x+(B.w-s)/2,y=B.y+(B.h-s)/2;shCard(c,x-8,y-8,s+16,s+16,18,"#F8FAFC");c.textAlign="center";c.textBaseline="middle";if(a.indexOf(",")<0){const n=+a,u=s*.84/n,x0=x+s*.12,y0=y+s*.04;for(let i=0;i<n*n;i++){const k=shIn(t,.1+i*.09);c.globalAlpha=k;c.fillStyle=(i%n+Math.floor(i/n))%2?"#A78BFA":"#7C3AED";c.fillRect(x0+(i%n)*u+1,y0+Math.floor(i/n)*u+1,u-2,u-2);}c.globalAlpha=1;c.fillStyle="#1E1B4B";c.font="700 20px "+SH_F;c.fillText(""+n,x+s*.06,y0+n*u/2);c.fillText(n+" × "+n+" = "+n*n,x+s/2,y+s*.945);return;}
  const p=a.split(","),b=p[1],m=s*.12,A=s*.54,D=s*.3,P=[[0,0,A,A,"#7C3AED",p[0]+"²"],[A,0,D,A,"#DB2777",b+p[0]],[0,A,A,D,"#DB2777",b+p[0]],[A,A,D,D,"#F59E0B",""+b*b]];P.forEach(function(q,i){const k=shIn(t,.2+i*.6);c.globalAlpha=k;c.fillStyle=q[4];c.fillRect(x+m+q[0]+1.5,y+m+q[1]+1.5,q[2]-3,q[3]-3);c.fillStyle="#fff";c.font="700 "+(i?20:28)+"px "+SH_F;c.fillText(q[5],x+m+q[0]+q[2]/2,y+m+q[1]+q[3]/2);});c.globalAlpha=1;c.fillStyle="#1E1B4B";c.font="700 20px "+SH_F;c.fillText(p[0],x+m+A/2,y+m/2);c.fillText(b,x+m+A+D/2,y+m/2);c.fillText(p[0],x+m/2,y+m+A/2);c.fillText(b,x+m/2,y+m+A+D/2);},
 e:function(c,B,a,t){const L=a.split(" ").filter(Boolean),n=L.length,cols=n<=3?n:Math.ceil(n/2),rows=Math.ceil(n/cols),mx=Math.max.apply(null,L.map(function(x){return Math.max(1,Math.round(Array.from(x.replace(/[\uFE0F\u200D]/g,"")).length/(/[\u200D]/.test(x)?3:1)));})),s=Math.min(B.w/cols/(mx>1?mx*.62+.5:1.15),B.h/rows/1.35,B.w*.5);
  L.forEach(function(x,i){const r=Math.floor(i/cols),m=r===rows-1?n-cols*(rows-1):cols,k=shIn(t,.12+i*.22),px=B.x+B.w/2+(i%cols-(m-1)/2)*B.w/cols,py=B.y+B.h/2+(r-(rows-1)/2)*s*1.3+Math.sin(t*2.2+i)*s*.05;if(k<=0)return;c.save();c.translate(px,py);c.scale(.4+.6*k,.4+.6*k);c.globalAlpha=k;c.rotate(Math.sin(t*1.6+i*2)*.05);c.font=(x==="➡️"?s*.55:s*.86)+"px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText(x,0,0);c.restore();});},
 t:function(c,B,a,t){const k=shIn(t,.1);c.save();c.globalAlpha=k;c.translate(B.x+B.w/2,B.y+B.h/2);c.scale(.8+.2*k,.8+.2*k);c.textAlign="center";c.textBaseline="middle";const px=Math.min(B.w*.115,46);c.font="700 "+px+"px "+SH_F;const L=shWrap(c,a,B.w*.92);c.fillStyle="#fff";L.forEach(function(l,i){c.fillText(l,0,(i-(L.length-1)/2)*px*1.25);});c.fillStyle="#FDE047";const w=B.w*.34*k;agRR(c,-w/2,L.length*px*.68+6,w,6,3);c.fill();c.restore();},
 f:function(c,B,a,t){const L=a.split("¦"),h=Math.min(B.h*.36,L.length>2?62:84),g=16,H=L.length*h+(L.length-1)*g;c.textAlign="center";c.textBaseline="middle";L.forEach(function(l,i){const k=shIn(t,.15+i*.7);if(k<=0)return;const y=B.y+(B.h-H)/2+i*(h+g);c.save();c.globalAlpha=k;c.translate(B.x+B.w/2,y+h/2);c.scale(.85+.15*k,.85+.15*k);shCard(c,-B.w/2,-h/2,B.w,h,20);shFit(c,l,0,2,B.w-32,Math.min(34,h*.46),"#1E1B4B");c.restore();});},
 li:function(c,B,a,t){const L=a.split("¦"),n=L.length,h=Math.min(58,(B.h-(n-1)*9)/n),H=n*h+(n-1)*9;c.textBaseline="middle";L.forEach(function(l,i){const k=shIn(t,.2+i*.55);if(k<=0)return;const y=B.y+(B.h-H)/2+i*(h+9),x=B.x+(1-k)*-40,xx=x;c.save();c.globalAlpha=k;shCard(c,x,y,B.w,h,16);c.fillStyle=["#6D28D9","#DB2777","#0369A1","#15803D","#C2410C","#7C2D12"][i%6];agRR(c,x,y,9,h,4);c.fill();c.textAlign="left";const j=l.indexOf(": ");let s=Math.min(20,h*.4);const tw=function(){c.font="700 "+s+"px "+SH_F;const u=c.measureText(j>0?l.slice(0,j+1)+" ":l).width;c.font="500 "+s+"px "+SH_F;return u+(j>0?c.measureText(l.slice(j+2)).width:0);};while(tw()>B.w-34&&s>10)s-=.5;c.fillStyle="#1E1B4B";
   if(s<16&&h>38){s=Math.min(17,h*.31);const q=j>0?[l.slice(0,j),l.slice(j+2)]:(function(){c.font="700 "+s+"px "+SH_F;const w=shWrap(c,l,B.w-34);return w.length>2?[w[0],w.slice(1).join(" ")]:w;})();q.forEach(function(x,z){let f=s;do{c.font=(z&&j>0?500:700)+" "+f+"px "+SH_F;f-=.5;}while(c.measureText(x).width>B.w-34&&f>9);c.fillText(x,xx+22,y+h/2+1+(z-(q.length-1)/2)*s*1.22);});c.restore();return;}
   c.font="700 "+s+"px "+SH_F;if(j>0){const p=l.slice(0,j+1)+" ",w=c.measureText(p).width;c.fillText(p,x+22,y+h/2+1);c.font="500 "+s+"px "+SH_F;c.fillText(l.slice(j+2),x+22+w,y+h/2+1);}else c.fillText(l,x+22,y+h/2+1);c.restore();});},
 vs:function(c,B,a,t){const L=a.split("¦"),h=(B.h-22)/2,hh=Math.min(h,150);c.textAlign="center";c.textBaseline="middle";L.forEach(function(l,i){const k=shIn(t,.15+i*.8);if(k<=0)return;const y=B.y+B.h/2+(i?11:-11-hh),j=l.indexOf(": "),x=B.x+(i?1:-1)*(1-k)*60;c.save();c.globalAlpha=k;shCard(c,x,y,B.w,hh,20);c.fillStyle=i?"#DB2777":"#4F46E5";c.save();agRR(c,x,y,B.w,hh,20);c.clip();c.fillRect(x,y,B.w,hh*.36);c.restore();shFit(c,j>0?l.slice(0,j):l,x+B.w/2,y+hh*.18+1,B.w-28,Math.min(20,hh*.2),"#fff");if(j>0){let s=19;let W;do{c.font="600 "+s+"px "+SH_F;W=shWrap(c,l.slice(j+2),B.w-30);s--;}while(W.length*(s+1)*1.2>hh*.6&&s>10);c.fillStyle="#1E1B4B";W.forEach(function(w,q){c.fillText(w,x+B.w/2,y+hh*.68+(q-(W.length-1)/2)*(s+1)*1.2);});}c.restore();});},
 li2:function(c,B,a,t){const L=a.split("¦"),n=L.length,h=Math.min(54,B.h/n),y0=B.y+(B.h-n*h)/2,x=B.x+74;c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=4;c.beginPath();c.moveTo(x,y0+h/2);c.lineTo(x,y0+h/2+(n-1)*h*shIn(t/3,.05));c.stroke();c.textBaseline="middle";L.forEach(function(l,i){const k=shIn(t,.2+i*.6);if(k<=0)return;const y=y0+h*(i+.5),s=l.indexOf(" ");c.save();c.globalAlpha=k;c.fillStyle="#FDE047";c.beginPath();c.arc(x,y,9*k,0,7);c.fill();c.textAlign="right";c.font="700 19px "+SH_F;c.fillText(l.slice(0,s),x-17,y+1);c.textAlign="left";shFit(c,l.slice(s+1),x+20,y+1,B.w-96,18,"#fff",600);c.restore();});},
 bar:function(c,B,a,t){const p=a.split("|"),V=p[0].split(",").map(Number),N=(p[1]||"").split(","),mx=Math.max.apply(null,V),n=V.length,H=Math.min(B.h,B.w*.85),y0=B.y+(B.h-H)/2;shCard(c,B.x,y0,B.w,H,20,"#F8FAFC");const b=y0+H-40,h=H-84,w=(B.w-36)/n;c.textAlign="center";c.textBaseline="middle";V.forEach(function(v,i){const k=shIn(t,.2+i*.28),bh=Math.max(3,v/mx*h*k),x=B.x+18+w*(i+.5);c.fillStyle=["#4F46E5","#0EA5E9","#16A34A","#F59E0B","#EC4899"][i%5];agRR(c,x-w*.33,b-bh,w*.66,bh,7);c.fill();c.fillStyle="#1E293B";c.font="700 18px "+SH_F;c.globalAlpha=k;c.fillText(String(v),x,b-bh-14);c.globalAlpha=1;shFit(c,N[i]||"",x,b+20,w-3,17,"#334155",600);});},
 tri:function(c,B,a,t){const p=a.split(","),s=Math.min(B.w*.78,B.h*.92),w=s,h=s*.72,x=B.x+(B.w-w)/2,y=B.y+(B.h+h)/2-12,k=shIn(t/2,.05);shCard(c,B.x,B.y+(B.h-h)/2-34,B.w,h+70,20,"#F8FAFC");c.lineWidth=5;c.lineCap="round";c.lineJoin="round";const S=function(x1,y1,x2,y2,col){c.strokeStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+(x2-x1)*k,y1+(y2-y1)*k);c.stroke();};c.fillStyle="rgba(79,70,229,.1)";c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y-h);c.closePath();c.fill();S(x,y,x+w,y,"#0369A1");S(x+w,y,x+w,y-h,"#DB2777");S(x,y,x+w,y-h,"#6D28D9");c.strokeStyle="#64748B";c.lineWidth=2.5;c.strokeRect(x+w-20,y-20,18,18);c.strokeStyle="#F59E0B";c.lineWidth=4;c.beginPath();c.arc(x,y,s*.19,-Math.atan2(h,w),0);c.stroke();c.textAlign="center";c.textBaseline="middle";c.font="700 20px "+SH_F;c.globalAlpha=shIn(t,.9);c.fillStyle="#B45309";if(p[3]!=="-")c.fillText(p[3]||"θ",x+s*.27,y-s*.085);c.fillStyle="#0369A1";c.fillText(p[1],x+w/2,y+18);c.save();c.fillStyle="#DB2777";c.translate(x+w+17,y-h/2);if(p[0].length>2)c.rotate(-Math.PI/2);c.fillText(p[0],0,0);c.restore();c.fillStyle="#6D28D9";c.fillText(p[2],x+w/2-20,y-h/2-20);c.globalAlpha=1;},
 circ:function(c,B,a,t){const g=+a,s=Math.min(B.w,B.h),x=B.x+B.w/2,y=B.y+B.h/2,r=s*.36,k=shIn(t/(g>360?2.6:1.7),.05),an=g*k*Math.PI/180;shCard(c,x-s/2,y-s/2,s,s,20,"#F8FAFC");c.strokeStyle="#CBD5E1";c.lineWidth=2;c.beginPath();c.moveTo(x-r*1.25,y);c.lineTo(x+r*1.25,y);c.moveTo(x,y-r*1.25);c.lineTo(x,y+r*1.25);c.stroke();c.strokeStyle="#4F46E5";c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,7);c.stroke();const X=x+Math.cos(an)*r,Y=y-Math.sin(an)*r;c.lineWidth=5;c.strokeStyle="#0369A1";c.beginPath();c.moveTo(x,y);c.lineTo(X,y);c.stroke();c.strokeStyle="#DB2777";c.beginPath();c.moveTo(X,y);c.lineTo(X,Y);c.stroke();c.strokeStyle="#1E1B4B";c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.strokeStyle="#F59E0B";c.lineWidth=5;c.beginPath();for(let i=0;i<=90;i++){const q=an*i/90,R=r*(.2+.04*q);c[i?"lineTo":"moveTo"](x+Math.cos(q)*R,y-Math.sin(q)*R);}c.stroke();c.fillStyle="#DC2626";c.beginPath();c.arc(X,Y,8,0,7);c.fill();c.textAlign="center";c.textBaseline="middle";c.font="700 20px "+SH_F;c.fillStyle="#B45309";c.fillText(Math.round(g*k)+"°",x-s*.36,y-s*.42);c.font="700 14px "+SH_F;c.fillStyle="#0369A1";c.fillText("cos",(x+X)/2,y+(Math.sin(an)>=0?14:-14));c.fillStyle="#DB2777";c.fillText("sen",X+(Math.cos(an)>=0?18:-18),(y+Y)/2);},
 sen:function(c,B,a,t){const p=a.split(",").map(Number),h=Math.min(B.h,B.w*.8),y0=B.y+(B.h-h)/2;shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");const y=y0+h/2,x0=B.x+18,w=B.w-36,A=h*.17,k=Math.min(1,t/2.4);c.strokeStyle="#94A3B8";c.lineWidth=2;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);c.stroke();const W=function(am,b,col,lw,kk,dash){c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash||[]);c.beginPath();for(let i=0;i<=140*kk;i++){const q=i/140;c[i?"lineTo":"moveTo"](x0+q*w,y-Math.sin(q*Math.PI*2*b)*A*am);}c.stroke();c.setLineDash([]);};if(p[0]!==1||p[1]!==1)W(1,1,"#94A3B8",3,1,[7,7]);W(p[0],p[1],"#DB2777",5,k);const q=(t*.25)%1;c.fillStyle="#4F46E5";if(k>=1){c.beginPath();c.arc(x0+q*w,y-Math.sin(q*Math.PI*2*p[1])*A*p[0],9,0,7);c.fill();}c.textAlign="center";c.textBaseline="middle";shFit(c,"y = "+(p[0]===1?"":p[0]+"·")+"sen("+(p[1]===1?"":p[1])+"x)",B.x+B.w/2,y0+h-20,w,20,"#1E1B4B");},
 par:function(c,B,a,t){const p=a.split(",").map(Number),A=shAxes(c,B,5);shPlot(c,A,5,function(x){return p[0]*(x-p[1])*(x-p[1])+p[2];},Math.min(1,t/1.8));if(t>1.7){c.fillStyle="#4F46E5";c.beginPath();c.arc(A.X(p[1]),A.Y(p[2]),8+Math.sin(t*4)*2,0,7);c.fill();c.font="700 15px "+SH_F;c.textAlign="left";c.textBaseline="middle";c.fillText("vértice",A.X(p[1])+14,A.Y(p[2])+14);}},
 rec:function(c,B,a,t){const p=a.split(",").map(Number),A=shAxes(c,B,5);shPlot(c,A,5,function(x){return p[0]*x+p[1];},Math.min(1,t/1.6));if(t>1.6){c.setLineDash([6,5]);c.strokeStyle="#4F46E5";c.lineWidth=3;c.beginPath();c.moveTo(A.X(0),A.Y(p[1]));c.lineTo(A.X(1),A.Y(p[1]));c.lineTo(A.X(1),A.Y(p[1]+p[0]));c.stroke();c.setLineDash([]);c.fillStyle="#4F46E5";c.beginPath();c.arc(A.X(0),A.Y(p[1]),7,0,7);c.fill();c.font="700 16px "+SH_F;c.textAlign="left";c.textBaseline="middle";c.fillText("sube "+p[0],A.X(1)+8,A.Y(p[1]+p[0]/2));c.textAlign="right";c.fillText("b = "+p[1],A.X(0)-10,A.Y(p[1])-12);}},
 plano:function(c,B,a,t){const p=a.split(",").map(Number),A=shAxes(c,B,6),k=shIn(t/1.6,.4);c.strokeStyle="#DB2777";c.lineWidth=4;c.beginPath();c.moveTo(A.X(p[0]),A.Y(p[1]));c.lineTo(A.X(p[0]+(p[2]-p[0])*k),A.Y(p[1]+(p[3]-p[1])*k));c.stroke();[[p[0],p[1]],[p[2],p[3]]].forEach(function(q,i){const z=shIn(t,.1+i*.5);c.fillStyle="#4F46E5";c.beginPath();c.arc(A.X(q[0]),A.Y(q[1]),9*z,0,7);c.fill();if(z>.5){c.font="700 16px "+SH_F;const lf=A.X(q[0])-A.x0<78;c.textAlign=lf?"left":"right";c.textBaseline="middle";c.fillText("("+mgM(q[0])+", "+mgM(q[1])+")",A.X(q[0])+(lf?-14:-12),A.Y(q[1])-18);}});},
 vec:function(c,B,a,t){const p=a.split(",").map(Number),A=shAxes(c,B,5),k=shIn(t/1.2,.1),k2=shIn(t/1.2,.8),k3=shIn(t/1.2,1.6),o=[A.X(-1.5),A.Y(-1.5)];const P=function(x,y){return[A.X(-1.5+x),A.Y(-1.5+y)];};if(k>.1){const q=P(p[0]*k,0);shArrow(c,o[0],o[1],q[0],q[1],"#0369A1",5);}if(k2>.1){const m=P(p[0],0),q=P(p[0],p[1]*k2);shArrow(c,m[0],m[1],q[0],q[1],"#DB2777",5);}if(k3>.1){const q=P(p[0]*k3,p[1]*k3);shArrow(c,o[0],o[1],q[0],q[1],"#6D28D9",6);}c.font="700 17px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#0369A1";const m1=P(p[0]/2,-.5);c.fillText(p[0],m1[0],m1[1]);c.fillStyle="#DB2777";const m2=P(p[0]+.45,p[1]/2);c.fillText(p[1],m2[0],m2[1]);if(k3>.8){c.fillStyle="#6D28D9";const m3=P(p[0]/2-.6,p[1]/2+.4);c.fillText("R",m3[0],m3[1]);}},
 proy:function(c,B,a,t){const h=Math.min(B.h,B.w*.85),y0=B.y+(B.h-h)/2;shCard(c,B.x,y0,B.w,h,20,"#E0F2FE");const g=y0+h-34;c.fillStyle="#65A30D";c.save();agRR(c,B.x,y0,B.w,h,20);c.clip();c.fillRect(B.x,g,B.w,40);c.restore();const w=B.w-64,x0=B.x+32,H=h*.6,q=(t/2.6)%1.25,k=Math.min(1,q),X=function(v){return x0+v*w;},Y=function(v){return g-8-4*v*(1-v)*H;};c.fillStyle="#6366F1";for(let i=0;i<=14;i++){const v=i/14;if(v<=k){c.globalAlpha=.45;c.beginPath();c.arc(X(v),Y(v),4,0,7);c.fill();}}c.globalAlpha=1;shArrow(c,X(k),Y(k),X(k)+44,Y(k),"#0369A1",4);const vy=(1-2*k)*46;if(Math.abs(vy)>7)shArrow(c,X(k),Y(k),X(k),Y(k)-vy,"#DB2777",4);c.fillStyle="#EA580C";c.beginPath();c.arc(X(k),Y(k),12,0,7);c.fill();c.font="700 14px "+SH_F;c.textAlign="left";c.textBaseline="middle";c.fillStyle="#0369A1";c.fillText("horizontal: igual",B.x+16,y0+20);c.fillStyle="#BE185D";c.fillText("vertical: cambia",B.x+16,y0+40);},
 atomo:function(c,B,a,t){const s=Math.min(B.w,B.h)*.5,x=B.x+B.w/2,y=B.y+B.h/2;for(let j=0;j<3;j++){c.save();c.translate(x,y);c.rotate(j*Math.PI/3);c.strokeStyle="rgba(255,255,255,.65)";c.lineWidth=3;c.beginPath();c.ellipse(0,0,s*.92,s*.34,0,0,7);c.stroke();[0,Math.PI].forEach(function(o){const q=t*2.4+j*1.3+o;c.fillStyle="#67E8F9";c.beginPath();c.arc(Math.cos(q)*s*.92,Math.sin(q)*s*.34,9,0,7);c.fill();});c.restore();}for(let i=0;i<12;i++){const q=i*2.4,r=s*.045*Math.sqrt(i)*1.25;c.fillStyle=i%2?"#FB7185":"#E2E8F0";c.beginPath();c.arc(x+Math.cos(q)*r+Math.sin(t*6+i)*.8,y+Math.sin(q)*r,s*.075,0,7);c.fill();}c.font="700 15px "+SH_F;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText("electrones",x,B.y+12);c.fillText("protones y neutrones",x,B.y+B.h-10);},
 p:function(c,B,a,t,talk){const o=SH_CH[a]||SH_CH.zeus,s=Math.min(B.w*.62,B.h*.54),k=shIn(t,.02);c.save();c.globalAlpha=k;const g=c.createRadialGradient(B.x+B.w/2,B.y+B.h*.45,10,B.x+B.w/2,B.y+B.h*.45,s*1.15);g.addColorStop(0,"rgba(255,255,255,.4)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(B.x-20,B.y-20,B.w+40,B.h+40);c.fillStyle="rgba(241,245,249,.32)";[.02,.86].forEach(function(q){const X=B.x+B.w*q,w=B.w*.12;c.fillRect(X,B.y+B.h*.12,w,B.h*.86);c.fillRect(X-6,B.y+B.h*.08,w+12,B.h*.05);c.fillRect(X-6,B.y+B.h*.95,w+12,B.h*.05);});shGod(c,B.x+B.w/2,B.y+B.h*.5+(1-k)*40,s,o,t,talk);c.restore();c.textAlign="center";c.textBaseline="middle";}};
function shBack(c,W,H,col,t,seed){const g=c.createLinearGradient(0,0,W*.6,H);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<9;i++){const a=(i*97+seed*31)%100/100,b=(i*53+seed*17)%100/100,y=((b+t*(.012+a*.014))%1.2-.1)*H;c.fillStyle="rgba(255,255,255,"+(.05+a*.06)+")";c.beginPath();c.arc(a*W+Math.sin(t*.4+i)*14,H-y,8+b*34,0,7);c.fill();}}
function shPaint(c,W,H,v,i,t,o){ /* dibuja la escena i del video v en el segundo t */
 shBack(c,W,H,v.c,t,i+v.id.length*7);const sc=v.sc[i],j=sc[0].indexOf(":"),k=sc[0].slice(0,j),a=sc[0].slice(j+1),cap=o&&o.cap!==false,top=o&&o.top||0,ch=cap?Math.max(112,H*.25):0,B={x:W*.07,y:top+H*.03,w:W*.86,h:H-top-ch-H*.07};
 c.save();(SH_D[k]||SH_D.t)(c,B,a,t,o&&o.talk);c.restore();
 if(!cap)return;const T=sc[1],pad=16,y=H-ch-8;c.save();c.fillStyle="rgba(15,10,40,.72)";agRR(c,10,y,W-20,ch,20);c.fill();let s=Math.min(21,W*.056),L;do{c.font="600 "+s+"px "+SH_F;L=shWrap(c,T,W-20-pad*2);s-=.5;}while(L.length*(s+.5)*1.32>ch-18&&s>11);s+=.5;c.textAlign="left";c.textBaseline="middle";const n=T.length,at=(o.pr||0)*n;let q=0;L.forEach(function(l,r){let x=10+pad;const yy=y+ch/2+(r-(L.length-1)/2)*s*1.32;l.split(" ").forEach(function(w){const on=q<=at,now=on&&at<q+w.length+1;c.fillStyle=now?"#FDE047":on?"#FFFFFF":"rgba(255,255,255,.55)";c.fillText(w,x,yy);x+=c.measureText(w+" ").width;q+=w.length+1;});});c.restore();}

/* ================= REPRODUCTOR ================= */
let SHP=null;
function shAll(){return MG_T.map(function(t){return{id:t.id,ic:t.ic,nm:t.nm,c:MG_AR[t.a].c,sc:t.sc,bk:t.bk,tp:t.id,g:t.g,a:t.a};}).concat(SH_MY);}
function shGet(id){return shAll().find(function(x){return x.id===id;});}
function shList(){const g=mgPG();return shAll().filter(function(v){return v.my||v.g===g||g===10&&v.g===9;});}
function shSeen(id){return !!mgSt().sh[id];}
function shClose(){if(!SHP)return;cancelAnimationFrame(SHP.raf);window.removeEventListener("resize",SHP.onR);document.removeEventListener("visibilitychange",SHP.onV);SHP=null;agHush();}
function shPlay(id,back){const v=shGet(id);if(!v)return;agTheme();if(back)SH_BACK=back;
 render(topbar(SH_BACK)+'<div class="shbox"><canvas id="shCv" role="img" aria-label="'+esc("Video: "+v.nm)+'"></canvas></div><div class="shctl"><button onclick="shGo(-1)" aria-label="Escena anterior">⏮</button><button id="shPl" onclick="shToggle()" aria-label="Pausar o seguir">⏸</button><button onclick="shGo(1)" aria-label="Escena siguiente">⏭</button><button onclick="shNextV()">Otro video ⬆️</button></div><div id="shEnd"></div>');
 const cv=document.getElementById("shCv"),P=SHP={v:v,i:0,t:0,pr:0,cv:cv,c:cv.getContext("2d"),last:performance.now(),play:true,done:false};
 P.onR=function(){const W=Math.min(430,cv.parentNode.clientWidth||340),H=Math.round(Math.max(400,Math.min(W*1.62,window.innerHeight-196))),d=Math.min(2,window.devicePixelRatio||1);P.W=W;P.H=H;cv.style.width=W+"px";cv.style.height=H+"px";cv.width=W*d;cv.height=H*d;P.c.setTransform(d,0,0,d,0,0);};
 P.onV=function(){if(document.hidden&&P.play&&!P.done)shToggle();};window.addEventListener("resize",P.onR);document.addEventListener("visibilitychange",P.onV);P.onR();
 let ty=null;cv.addEventListener("pointerdown",function(e){ty=[e.clientX,e.clientY];});cv.addEventListener("pointerup",function(e){if(!ty||SHP!==P)return;const dy=e.clientY-ty[1],dx=e.clientX-ty[0];ty=null;if(dy<-60&&Math.abs(dy)>Math.abs(dx))return shNextV();if(Math.abs(dy)>24)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(P.done){shRestart();return;}if(x<.28)shGo(-1);else if(x>.72)shGo(1);else shToggle();});
 const f=function(n){if(SHP!==P)return;if(!document.body.contains(cv))return shClose();const dt=Math.min(.05,(n-P.last)/1000);P.last=n;if(P.play||P.done)P.t+=dt;if(P.play&&!P.done&&!P.bnd)P.pr=Math.min(1,P.pr+dt*(muted()?18:13.5)/Math.max(30,P.v.sc[P.i][1].length));shFrame(P);P.raf=requestAnimationFrame(f);};P.raf=requestAnimationFrame(f);shScene();}
let SH_BACK="screenShorts()";
function shFrame(P){const c=P.c,W=P.W,H=P.H,n=P.v.sc.length;c.clearRect(0,0,W,H);if(P.done){shBack(c,W,H,P.v.c,P.t,3);c.textAlign="center";c.textBaseline="middle";const k=shIn(P.t,.05);c.save();c.translate(W/2,H*.36);c.scale(k,k);c.font=W*.28+"px "+SH_F;c.fillText(P.v.ic,0,Math.sin(P.t*2)*6);c.restore();shFit(c,P.v.nm,W/2,H*.58,W*.86,26,"#fff");shFit(c,"¿Lo contarías con tus palabras?",W/2,H*.67,W*.84,18,"#FDE047",600);shFit(c,"Toca para verlo otra vez 🔁",W/2,H*.88,W*.8,16,"rgba(255,255,255,.85)",500);return;}
 const cut=Math.min(1,P.t/.28);c.save();if(P.t<.28){c.globalAlpha=.25+.75*cut;c.translate((1-cut)*24*(P.dir||1),0);}shPaint(c,W,H,P.v,P.i,P.t,{top:46,talk:P.play&&P.pr<.98,pr:P.pr});c.restore();
 for(let i=0;i<n;i++){const w=(W-24-(n-1)*5)/n;c.fillStyle="rgba(255,255,255,.35)";agRR(c,12+i*(w+5),10,w,5,2.5);c.fill();const k=i<P.i?1:i===P.i?P.pr:0;if(k>.02){c.fillStyle="#fff";agRR(c,12+i*(w+5),10,w*k,5,2.5);c.fill();}}
 c.textAlign="left";c.textBaseline="middle";shFit(c,P.v.ic+"  "+P.v.nm,14,32,W-28,15,"rgba(255,255,255,.95)",600);if(!P.play){c.fillStyle="rgba(15,10,40,.45)";c.beginPath();c.arc(W/2,H*.42,38,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.moveTo(W/2-11,H*.42-18);c.lineTo(W/2+20,H*.42);c.lineTo(W/2-11,H*.42+18);c.fill();}}
function shScene(){const P=SHP;if(!P)return;P.t=0;P.pr=0;P.bnd=false;P.play=true;shBtn();const T=P.v.sc[P.i][1],i=P.i;
 agSay([["es",T]],function(){if(SHP!==P||P.i!==i||!P.play)return;P.pr=1;P.tm=setTimeout(function(){if(SHP===P&&P.i===i&&P.play)shGo(1);},P.t<2.6?2600-P.t*1000:450);},{pitch:1.04,rate:profType()==="kid"?.94:1.02,read:58,onword:function(k){if(SHP===P&&P.i===i){P.bnd=true;P.pr=Math.max(P.pr,k);}}});}
function shBtn(){const b=document.getElementById("shPl");if(b&&SHP)b.textContent=SHP.play&&!SHP.done?"⏸":"▶️";}
function shGo(d){const P=SHP;if(!P)return;clearTimeout(P.tm);if(P.done){if(d<0)shRestart(P.v.sc.length-1);return;}const j=P.i+d;P.dir=d;if(j<0)return shScene();if(j>=P.v.sc.length)return shDone();P.i=j;shScene();}
function shToggle(){const P=SHP;if(!P)return;if(P.done)return shRestart();if(P.play){P.play=false;clearTimeout(P.tm);agHush();shBtn();}else shScene();}
function shRestart(i){const P=SHP;if(!P)return;P.done=false;P.i=i||0;document.getElementById("shEnd").innerHTML="";shScene();}
function shDone(){const P=SHP,v=P.v,m=mgSt();P.done=true;P.t=0;agHush();shBtn();if(!m.sh[v.id]){const p=prof();p.coins+=3;p.xp+=5;m.shn=(m.shn||0)+1;}m.sh[v.id]=1;touchDay().sh=(touchDay().sh||0)+1;save();sOK();
 const B=function(f,t,main){return '<button class="'+agBtn(main?"green":"white",main?"acc":"")+'" style="text-align:center" onclick="'+f+'">'+t+'</button>';};
 document.getElementById("shEnd").innerHTML=(v.my?B("shQuiz('"+v.id+"')","✏️ Tres preguntas sobre esta historia",1):(mgSeen(m.t[v.id])?B("mgPractice('"+v.id+"')","✏️ Practicar este tema",1):B("clStart('"+v.id+"')","👩‍🏫 Aprenderlo paso a paso",1))+B("mgNotes('"+v.id+"')","📝 Leer los apuntes"))+B("shNextV()","⬆️ Siguiente video");}
function shNextV(){const v=SHP?SHP.v:null,L=shList().filter(function(x){return v?!!x.my===!!v.my&&(v.my||x.a===v.a):1;});if(!v||!L.length)return screenShorts();const i=L.findIndex(function(x){return x.id===v.id;}),R=L.slice(i+1).concat(L.slice(0,i)),n=R.find(function(x){return !shSeen(x.id);})||R[0];if(!n)return screenShorts();shPlay(n.id);}
function shQuiz(id){const v=shGet(id);esQuiz({t:v.nm,ic:v.ic,back:"screenShorts()",qs:v.bk.map(function(q,i){return{a:"LE",q:q.q,ops:q.ops,e:q.e,id:v.id+"_"+i,k:"Mitología"};}),onEnd:function(E,pct){const m=mgSt();if(pct>=66)m.sh[v.id]=2;save();return "";}});}
/* ---------- galería: miniaturas dibujadas con la primera escena ---------- */
let SH_CAT="my";
function screenShorts(cat){agTheme();if(typeof stopGames==="function")stopGames();shClose();if(cat)SH_CAT=cat;SH_BACK="screenShorts()";
 const L=shList(),C=[["my","🏛️ Mitología"]].concat(Object.keys(MG_AR).filter(function(a){return L.some(function(v){return v.a===a;});}).map(function(a){return[a,MG_AR[a].ic+" "+MG_AR[a].nm];}));if(!C.some(function(x){return x[0]===SH_CAT;}))SH_CAT="my";
 const V=L.filter(function(v){return SH_CAT==="my"?v.my:v.a===SH_CAT;}),n=L.filter(function(v){return shSeen(v.id);}).length;
 render(topbar(agHome())+'<div class="aghero" style="background:linear-gradient(135deg,#7C3AED,#DB2777)"><span style="font-size:2.6rem">🎬</span><div><h1>Videos cortos</h1><p>Un minuto por tema. Has visto '+n+' de '+L.length+'.</p></div></div><div class="shcat">'+C.map(function(x){return '<button class="'+(x[0]===SH_CAT?"on":"")+'" aria-pressed="'+(x[0]===SH_CAT)+'" onclick="screenShorts(\''+x[0]+'\')">'+x[1]+'</button>';}).join("")+'</div><div class="shgrid">'+V.map(function(v){return '<button onclick="shPlay(\''+v.id+'\',\'screenShorts()\')"><canvas data-sh="'+v.id+'" aria-hidden="true"></canvas><b>'+esc(v.nm)+'</b>'+(shSeen(v.id)?'<i>✓ visto</i>':'')+'</button>';}).join("")+'</div>');shThumbs();}
function shThumbs(){document.querySelectorAll("canvas[data-sh]").forEach(function(cv){const v=shGet(cv.dataset.sh);if(!v)return;const W=300,H=400;cv.width=W;cv.height=H;const c=cv.getContext("2d"),i=v.my?Math.max(0,v.sc.findIndex(function(s){return s[0].indexOf("p:")===0;})):0;shPaint(c,W,H,v,i,6,{cap:false});c.fillStyle="rgba(255,255,255,.92)";c.beginPath();c.arc(W-40,H-40,24,0,7);c.fill();c.fillStyle="#6D28D9";c.beginPath();c.moveTo(W-47,H-52);c.lineTo(W-28,H-40);c.lineTo(W-47,H-28);c.fill();});}
