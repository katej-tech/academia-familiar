"use strict";
/* ============ MÁS MATEMÁTICAS DE 2.º ============ tablas, repartir, conjuntos, fracciones, plano cartesiano, datos, medidas y figuras.
   Mismo formato de plan23.js. Las figuras (plano, conjuntos, fracción, reloj, grupos, forma) sirven en preguntas (EQ_FIG) y en clases (SH_D). */
/* clase de proceso de cada tema: el plan de los niños no pone dos seguidos de la misma */
const MG_STR={a1:"n",a2:"s",a3:"s",a4:"m",a13:"m",a14:"r",a15:"c",a16:"f",a17:"p",a18:"d",a5:"d",a19:"h",a20:"g",c1:"m",c2:"r",c3:"f",c4:"g",c5:"d"};
const MG_THG=[["🐶","el perro"],["🐱","el gato"],["🌳","el árbol"],["🏠","la casa"],["⚽","el balón"],["🚗","el carro"],["🌸","la flor"],["⭐","la estrella"]];
const mgPt=function(x,y){return "("+x+", "+y+")";};

mgT("a13",2,"MA",2,"🖐️","Tablas del 2, del 5 y del 10",`
arr:4,2,👟 >> Los zapatos vienen de a 2. En 4 pares hay 4 veces 2: son 8. ¡Es la tabla del 2!
li:2 · 4 · 6 · 8 · 10¦12 · 14 · 16 · 18 · 20 >> La tabla del 2 es contar de 2 en 2. También es el doble de cada número.
arr:3,5,🖐️ >> Cada mano tiene 5 dedos. 3 manos son 15 dedos. La tabla del 5 termina siempre en 0 o en 5.
f:7 × 10 = 70 >> La del 10 es la más fácil: escribe el número y ponle un cero.
f:3 × 5 = 5 × 3 >> Si te sabes una, ya te sabes la otra: 3 por 5 da lo mismo que 5 por 3.`,"6 × 5: cuento de 5 en 5, seis veces. 5, 10, 15, 20, 25, 30. Da 30.");
MG_G.a13=[function(){const b=pick([2,5,10]),a=mgR(2,10);return mgN("Tablas","¿Cuánto es "+a+" × "+b+"?",a*b,[[a+b,"Sumas los dos números en vez de multiplicar"],[a*b-b,"Cuentas un grupo de menos"],a*b+b],"Cuenta de "+b+" en "+b+", "+a+" veces: "+a*b+".");},
 function(){const x=pick([[2,"bicicletas","ruedas","bicicleta"],[5,"manos","dedos","mano"],[10,"cajas","crayones","caja"],[2,"niños","zapatos","niño"]]),a=mgR(2,9);return mgN("Problema","Hay "+a+" "+x[1]+". Cada "+x[3]+" tiene "+x[0]+" "+x[2]+". ¿Cuántos "+x[2]+" hay?".replace("Cuántos ruedas","Cuántas ruedas"),a*x[0],[[a+x[0],"Sumas los dos números en vez de multiplicar"],a*x[0]+x[0],a*x[0]-1],a+" × "+x[0]+" = "+a*x[0]+".");},
 function(){const b=pick([2,5,10]),a=mgR(2,9);return mgN("El número que falta",b+" × ? = "+a*b+". ¿Qué número falta?",a,[[a*b-b,"Restas en vez de buscar en la tabla"],a+1,a-1],b+" × "+a+" = "+a*b+".");},
 function(){const b=pick([2,5,10]),s=mgR(1,5);return mgN("Contar saltando","¿Qué número sigue? "+[s,s+1,s+2].map(function(n){return n*b;}).join(", ")+"…",(s+3)*b,[(s+2)*b+1,(s+4)*b,(s+3)*b+1],"Va de "+b+" en "+b+": "+(s+2)*b+" + "+b+" = "+(s+3)*b+".");}];

mgT("a14",2,"MA",3,"🍪","Repartir en partes iguales",`
e:👧 🍪 👦 >> Hay 6 galletas para 2 niños. Reparto una para ti, una para mí, hasta que se acaben.
arr:2,3,🍪 >> A cada uno le tocan 3. Eso es repartir en partes iguales. También se llama dividir.
f:6 ÷ 2 = 3 >> Se escribe así: 6 dividido entre 2 es igual a 3.
f:2 × 3 = 6 >> Repartir es lo contrario de multiplicar. Si 2 por 3 es 6, entonces 6 entre 2 es 3.
f:La mitad de 10 = 5 >> Repartir entre 2 es sacar la mitad.`,"12 dulces entre 3 amigos: 3 × 4 = 12. A cada uno le tocan 4.");
MG_G.a14=[function(){const k=mgR(2,5),e=mgR(2,6),t=pick([["galletas","🍪"],["fresas","🍓"],["canicas","🔵"]]),n=pick(MG_NK);return mgN("Repartir",n+" reparte "+k*e+" "+t[0]+" entre "+k+" amigos, por partes iguales. ¿Cuántas le tocan a cada uno?",e,[[k*e-k,"Restas en vez de repartir"],e+1,[k*e,"Das el total y no lo de cada uno"]],k+" × "+e+" = "+k*e+". A cada uno le tocan "+e+".");},
 function(){const k=mgR(2,5),b=mgR(2,5);return mgN("Hacer grupos","Tienes "+k*b+" huevos y los guardas de a "+b+" en cada caja. ¿Cuántas cajas llenas?",k,[[k*b-b,"Restas en vez de hacer grupos"],k+1,k+2],b+" × "+k+" = "+k*b+": son "+k+" cajas.");},
 function(){const m=mgR(2,10);return mgN("La mitad","¿Cuál es la mitad de "+2*m+"?",m,[[4*m,"Sacas el doble en vez de la mitad"],m+1,m-1],m+" + "+m+" = "+2*m+".");},
 function(){const a=mgR(2,5),b=mgR(2,6);return mgS("Lo contrario de multiplicar","Si "+a+" × "+b+" = "+a*b+", ¿cuánto es "+a*b+" ÷ "+a+"?",""+b,[""+(a*b-a),""+(a===b?b+2:a),""+(b+1),""+(a+b),""+(b+3)],"Al dividir vuelves: "+a*b+" ÷ "+a+" = "+b+".");}];

const MG_SETS=[["las frutas",["🍎 manzana","🍌 banano","🍇 uvas","🍐 pera"]],["los animales",["🐶 perro","🐱 gato","🐸 rana","🐟 pez"]],["los medios de transporte",["🚗 carro","🚲 bicicleta","✈️ avión","🚌 bus"]],["la ropa",["👕 camiseta","🧦 medias","👖 pantalón","🧥 chaqueta"]]];
function mgVenn(){const N=shuffled(MG_NK),i=mgR(1,2),a=mgR(1,2),b=mgR(2,3),L=pick([["Fútbol","Natación"],["Pizza","Helado"],["Perros","Gatos"],["Pintar","Bailar"]]);return{t:"conj",na:L[0],nb:L[1],A:N.slice(0,a),AB:N.slice(a,a+i),B:N.slice(a+i,a+i+b),nm:"Dos conjuntos"};}
const mgVq={"Fútbol":"juega fútbol","Natación":"hace natación","Pizza":"le gusta la pizza","Helado":"le gusta el helado","Perros":"tiene perro","Gatos":"tiene gato","Pintar":"le gusta pintar","Bailar":"le gusta bailar"};
mgT("a15",2,"MA",1,"⭕","Conjuntos",`
conj:Frutas||🍎,🍌,🍇|| >> Un conjunto es un grupo de cosas que se parecen en algo. Este es el conjunto de las frutas.
f:🍎 pertenece¦🚗 no pertenece >> Cada cosa del grupo se llama elemento. La manzana pertenece al conjunto. El carro no.
conj:Fútbol|Natación|Sara|Luna|Tomás,Emi >> A veces dos conjuntos se cruzan. Sara juega fútbol. Tomás y Emi hacen natación.
conj:Fútbol|Natación|Sara|Luna|Tomás,Emi >> ¿Y Luna? Está en la mitad porque hace las dos cosas. Eso se llama intersección.
f:1 + 1 + 2 = 4 niños >> La unión son todos juntos. Ojo: Luna se cuenta una sola vez.`,"Conjunto A: 2, 4, 6. Conjunto B: 6, 8. El 6 está en los dos. En la unión hay 4 números: 2, 4, 6 y 8.");
MG_G.a15=[function(){const S=shuffled(MG_SETS),ok=pick(S[0][1]);return mgS("Pertenece","¿Cuál pertenece al conjunto de "+S[0][0]+"?",ok,S.slice(1).map(function(s){return pick(s[1]);}),"Es del grupo de "+S[0][0]+".");},
 function(){const S=shuffled(MG_SETS),bad=pick(S[1][1]);return mgS("No pertenece","¿Cuál NO pertenece al conjunto de "+S[0][0]+"?",bad,shuffled(S[0][1]).slice(0,3),"Los demás sí son del grupo de "+S[0][0]+".");},
 function(){const f=mgVenn(),ok=pick(f.AB),o=[pick(f.A),f.B[0],f.B[1]];return mgS("En los dos","Mira los conjuntos. "+(mgVq[f.na].indexOf("le ")===0?"¿A quién ":"¿Quién ")+mgVq[f.na]+" y también "+mgVq[f.nb]+"?",ok,o.map(function(x){return[x,"Escoges a alguien que está en un solo conjunto"];}).concat([f.AB[1]&&f.AB[1]!==ok?null:"Nadie"]).filter(function(x){return x;}),ok+" está en la mitad, donde se cruzan los dos.",{fig:f});},
 function(){const f=mgVenn(),n=f.A.length+f.AB.length+f.B.length;return Object.assign(mgN("Contar todos","Mira los conjuntos. ¿Cuántos niños hay en total?",n,[[n+f.AB.length,"Cuentas dos veces a los de la mitad"],[f.A.length+f.B.length,"No cuentas a los de la mitad"],n+2],"Cada niño se cuenta una sola vez: "+n+"."),{fig:f});},
 function(){const f=mgVenn(),n=f.A.length+f.AB.length;return Object.assign(mgN("Contar un conjunto","¿Cuántos niños hay en el conjunto «"+f.na+"»?",n,[[f.A.length,"Olvidas a los de la mitad: también están en el conjunto"],n+f.B.length,n+1],"Los de la mitad también cuentan: "+f.A.length+" + "+f.AB.length+" = "+n+"."),{fig:f});}];

const MG_FN={2:["un medio","medios"],3:["un tercio","tercios"],4:["un cuarto","cuartos"]};
mgT("a16",2,"MA",3,"🍕","Fracciones: medios, tercios y cuartos",`
fpie:1,2 >> Parte una pizza en 2 pedazos iguales. Cada pedazo es un medio: la mitad.
fpie:1,4 >> Si la partes en 4 pedazos iguales, cada uno es un cuarto.
frac:1,3 >> En 3 partes iguales, cada parte es un tercio.
fpie:3,4 >> El número de abajo dice en cuántas partes se partió. El de arriba, cuántas están pintadas. Aquí, tres cuartos.
frac:1,2|1,4 >> ¿Qué es más grande, un medio o un cuarto? Un medio. Si partes en más pedazos, cada uno es más pequeño.`,"Una torta en 4 partes iguales. Te comes 1: comiste 1/4 y quedan 3/4.");
MG_G.a16=[function(){const d=pick([2,3,4]),n=mgR(1,d-1);return mgS("Leer la fracción","¿Qué fracción está pintada?",n+"/"+d,[[(d-n)+"/"+d===n+"/"+d?"2/3":(d-n)+"/"+d,"Cuentas las partes que no están pintadas"],[d+"/"+n,"Pones al revés el número de arriba y el de abajo"],n+"/"+(d+1),n+"/"+(d+2),"4/5"],"Hay "+d+" partes iguales y "+n+(n===1?" pintada":" pintadas")+": "+n+"/"+d+".",{fig:{t:"frac",n:n,d:d,nm:"Pizza partida en "+d+" partes iguales, "+n+" pintadas"}});},
 function(){const d=pick([2,3,4]);return mgS("Nombrar","Parto un chocolate en "+d+" partes iguales. ¿Cómo se llama cada parte?",MG_FN[d][0][0].toUpperCase()+MG_FN[d][0].slice(1),["Un medio","Un tercio","Un cuarto","Un entero"],"En "+d+" partes iguales, cada una es "+MG_FN[d][0]+".");},
 function(){const m=mgR(2,8);return mgN("Mitad de un grupo","¿Cuánto es un medio de "+2*m+" dulces?",m,[[2*m-2,"Restas 2 en vez de sacar la mitad"],m+1,m+2],"Un medio es la mitad: "+m+" + "+m+" = "+2*m+".");},
 function(){const p=pick([[2,3],[2,4],[3,4]]);return mgS("Comparar","De la misma pizza, ¿qué pedazo es más grande?","1/"+p[0],[["1/"+p[1],"Crees que un número mayor abajo es un pedazo más grande"],"Son iguales","No se puede saber"],"Entre menos partes, más grande cada pedazo.");},
 function(){const d=pick([3,4]);return mgS("Lo que queda","Una torta tiene "+d+" partes iguales. Te comes 1. ¿Qué fracción queda?",(d-1)+"/"+d,[["1/"+d,"Das lo que se comió y no lo que queda"],d+"/"+(d-1),"1/"+(d+1)],"Quedan "+(d-1)+" de "+d+" partes.");}];

mgT("a17",2,"MA",2,"📍","El plano cartesiano",`
plan:|3,0,3,2 >> El plano es como un mapa con cuadrícula. Abajo hay números para caminar hacia la derecha. Al lado, para subir.
plan:3,2,🐶|0,0,3,0 >> Para encontrar al perro, empieza en la esquina, en el cero. Primero camina: 3 pasos a la derecha.
plan:3,2,🐶|0,0,3,0,3,2 >> Después sube: 2 pasos hacia arriba. ¡Llegaste!
f:🐶 → (3, 2) >> Se escribe 3 coma 2, entre paréntesis. Primero lo que caminas y después lo que subes.
plan:3,2,🐶;2,3,🐱| >> Ojo: 3 coma 2 y 2 coma 3 son lugares distintos. ¡El orden importa!`,"La casa está en (4, 1): camino 4 a la derecha y subo 1.");
function mgGrid(n){const T=shuffled(MG_THG).slice(0,n),P=[],u={};while(P.length<n){const x=mgR(1,5),y=mgR(1,4);if(u[x+","+y]||x===y&&P.length===0)continue;u[x+","+y]=1;P.push([x,y,T[P.length][0],T[P.length][1]]);}return P;}
MG_G.a17=[function(){const P=mgGrid(4),q=P[0];return mgS("Escribir el punto","¿En qué punto está "+q[3]+"? "+q[2],mgPt(q[0],q[1]),[[mgPt(q[1],q[0]),"Inviertes el orden: primero caminas y después subes"],mgPt(q[0]+1,q[1]),mgPt(q[0],q[1]+1)],"Caminas "+q[0]+" y subes "+q[1]+": "+mgPt(q[0],q[1])+".",{fig:{t:"plano",P:P,nm:"Plano con dibujos"}});},
 function(){const P=mgGrid(4),q=P[0],tw=P.find(function(z){return z[0]===q[1]&&z[1]===q[0];});return mgS("Encontrar","¿Qué hay en el punto "+mgPt(q[0],q[1])+"?",q[2]+" "+q[3],P.slice(1).map(function(z){return z===tw?[z[2]+" "+z[3],"Inviertes el orden: primero caminas y después subes"]:z[2]+" "+z[3];}),"Camina "+q[0]+" a la derecha y sube "+q[1]+".",{fig:{t:"plano",P:P,nm:"Plano con dibujos"}});},
 function(){const x=mgR(1,3),y=mgR(1,2),a=mgR(1,2),b=mgR(1,2);return mgS("Moverse","El carro está en "+mgPt(x,y)+". Avanza "+a+" a la derecha y sube "+b+". ¿A qué punto llega?",mgPt(x+a,y+b),[[mgPt(x+b,y+a),"Cambias lo que camina con lo que sube"],[mgPt(a,b),"Olvidas desde dónde salió"],mgPt(x+a,y),mgPt(x+a+1,y+b)],x+" + "+a+" = "+(x+a)+" y "+y+" + "+b+" = "+(y+b)+".",{fig:{t:"plano",P:[[x,y,"🚗","el carro"]],nm:"Plano con el carro"}});}];

mgT("a18",2,"MA",4,"🗳️","Estadística: contar y organizar datos",`
e:🗳️ 🐶 🐱 🐟 >> ¿Cuál es la mascota favorita del salón? Para saberlo preguntamos a todos. Eso es una encuesta.
li:Perro: 6 votos¦Gato: 3 votos¦Pez: 2 votos >> Las respuestas se organizan en una tabla. Así se entienden de un vistazo.
bar:6,3,2|🐶,🐱,🐟 >> Y con la tabla hacemos una gráfica. Cada barra sube hasta su número.
f:El que más se repite: 🐶 >> El dato que más se repite se llama moda. Aquí la moda es el perro.
li:Seguro: siempre pasa¦Posible: puede pasar¦Imposible: nunca pasa >> También podemos pensar qué puede pasar. Que mañana llueva es posible. Que un perro vuele es imposible.`,"Votos: rojo 4, azul 7, verde 2. La moda es azul y votaron 4 + 7 + 2 = 13 niños.");
function mgTab(){const l=pick([["Perro","Gato","Pez"],["Mango","Fresa","Uva"],["Fútbol","Baile","Patines"]]),V=shuffled([2,3,4,5,6,7,8,9]).slice(0,3);return{l:l,V:V,f:{t:"tabla",h:["Favorito","Votos"],r:l.map(function(x,i){return[x,V[i]];})},mx:V.indexOf(Math.max.apply(null,V))};}
MG_G.a18=[function(){const T=mgTab();return mgS("La moda","¿Cuál es la moda, la que más se repite?",T.l[T.mx],T.l.concat(["Todas igual"]),"Tiene más votos: "+T.V[T.mx]+".",{fig:T.f});},
 function(){const T=mgTab(),s=T.V[0]+T.V[1]+T.V[2];return Object.assign(mgN("Total de la tabla","¿Cuántos niños votaron?",s,[[T.V[T.mx],"Das solo el dato mayor y no el total"],[T.V[0]+T.V[1],"Olvidas sumar la última fila"],s+1],T.V.join(" + ")+" = "+s+"."),{fig:T.f});},
 function(){const n=mgR(2,6),k=pick([2,5,10]);return mgN("Pictograma","En la gráfica, cada manzana significa "+k+" votos. ¿Cuántos votos hay aquí? "+"🍎".repeat(n),n*k,[[n,"Cuentas los dibujos sin mirar cuánto vale cada uno"],[n+k,"Sumas en vez de multiplicar"],n*k+k],n+" × "+k+" = "+n*k+".");},
 function(){const x=pick([["Sacas una bola roja de una bolsa que solo tiene bolas rojas","Seguro"],["Sacas una bola azul de una bolsa que solo tiene bolas rojas","Imposible"],["Lanzas un dado y sale 3","Posible"],["Lanzas un solo dado y sale 9","Imposible"],["Después del martes sigue el miércoles","Seguro"],["Mañana hace sol","Posible"]]);return mgS("Seguro, posible o imposible","«"+x[0]+"». ¿Eso es seguro, posible o imposible?",x[1],["Seguro","Posible","Imposible"],"Seguro siempre pasa, posible puede pasar e imposible nunca pasa.");}];

mgT("a19",2,"MA",2,"🕐","Medir: el largo y la hora",`
li:Centímetro: cosas pequeñas¦Metro: cosas grandes >> Un lápiz se mide en centímetros. Un salón se mide en metros.
f:1 metro = 100 centímetros >> En un metro caben 100 centímetros.
hora:3,0 >> En el reloj, la aguja corta dice la hora. Si la larga está en el 12, es en punto. Aquí son las 3.
hora:3,30 >> Si la larga está en el 6, pasó media hora. Son las 3 y 30. La corta va a mitad de camino.
hora:3,15 >> Cada número del reloj son 5 minutos. En el 3 van 15: las 3 y 15.`,"El recreo empieza a las 9:00 y dura 30 minutos: termina a las 9:30.");
const mgHr=function(h,m){return h+":"+String(m).padStart(2,"0");};
MG_G.a19=[function(){const h=mgR(1,11),m=pick([0,0,30,30,15]),s=m/5||12;return mgS("Leer el reloj","¿Qué hora es?",mgHr(h,m),[s===h?mgHr(h+1,m):[mgHr(s,h===12?0:h*5),"Confundes la aguja corta con la larga"],mgHr(h+1,m),mgHr(h,m===30?0:30),mgHr(h===1?12:h-1,m)],m?"La corta pasó del "+h+" y la larga está en el "+s+": "+m+" minutos.":"La corta está en el "+h+" y la larga en el 12: en punto.",{fig:{t:"hora",h:h,m:m,nm:"Reloj de agujas"}});},
 function(){const x=pick([["un borrador","cm"],["la cancha del colegio","m"],["tu dedo","cm"],["un edificio","m"],["un crayón","cm"],["una calle","m"]]),c=x[1]==="cm";return mgS("Escoger la medida","¿En qué conviene medir "+x[0]+"?",c?"En centímetros":"En metros",["En centímetros","En metros","En litros","En kilos"],c?"Es pequeño: centímetros.":"Es grande: metros.");},
 function(){const h=mgR(1,8),d=mgR(1,3);return mgS("Cuánto dura","La película empieza a las "+h+":00 y dura "+d+(d===1?" hora":" horas")+". ¿A qué hora termina?",(h+d)+":00",[(h+d+1)+":00",h+":"+d+"0",(h===d?h+d+2:Math.abs(h-d))+":00"],h+" + "+d+" = "+(h+d)+".");},
 function(){const m=mgR(2,6);return mgN("Metros y centímetros","¿Cuántos centímetros hay en "+m+" metros?",m*100,[[m*10,"Multiplicas por 10 y son 100"],[m+100,"Sumas 100 en vez de multiplicar"],m],"Cada metro tiene 100: "+m*100+" centímetros.","cm");}];

const MG_POL=[["triángulo",3],["cuadrado",4],["pentágono",5],["hexágono",6]];
mgT("a20",2,"MA",4,"🔷","Figuras y cuerpos",`
forma:3 >> Una figura plana tiene lados y esquinas. El triángulo tiene 3 lados y 3 esquinas.
forma:4 >> El cuadrado tiene 4 lados iguales. El rectángulo también tiene 4, pero 2 son largos y 2 son cortos.
forma:5 >> Con 5 lados es un pentágono y con 6, un hexágono, como las celdas de un panal.
e:🎲 ⚽ 🥫 🍦 >> Los cuerpos ocupan espacio. El dado es un cubo, el balón es una esfera, la lata es un cilindro y el barquillo es un cono.
li:Cubo: 6 caras¦Cada cara es un cuadrado¦Esfera: rueda y no tiene esquinas >> El cubo tiene 6 caras cuadradas. La esfera es toda redonda.`,"Una señal de PARE tiene 8 lados: es un octágono.");
MG_G.a20=[function(){const x=pick(MG_POL);return mgS("Nombrar la figura","¿Cómo se llama esta figura?","El "+x[0],MG_POL.filter(function(z){return z!==x;}).map(function(z){return "El "+z[0];}),"Tiene "+x[1]+" lados: es un "+x[0]+".",{fig:{t:"forma",n:x[1],nm:"Figura de "+x[1]+" lados"}});},
 function(){const x=pick([["un dado 🎲","Cubo"],["un balón ⚽","Esfera"],["una lata 🥫","Cilindro"],["un barquillo 🍦","Cono"],["una canica","Esfera"],["un tubo","Cilindro"]]);return mgS("Cuerpos","¿A qué cuerpo se parece "+x[0]+"?",x[1],["Cubo","Esfera","Cilindro","Cono"],"Tiene forma de "+x[1].toLowerCase()+".");},
 function(){const x=pick(MG_POL),k=mgR(2,3);return mgN("Contar lados","Dibujas "+k+" "+x[0]+"s separados. ¿Cuántos lados dibujaste en total?",x[1]*k,[[x[1]+k,"Sumas en vez de multiplicar"],[x[1],"Cuentas una sola figura"],x[1]*k+1],k+" × "+x[1]+" = "+x[1]*k+".");},
 function(){const x=pick([["¿Cuántas caras tiene un cubo?","6",["4","8","3"],"Arriba, abajo y 4 alrededor: 6 caras."],["¿Cuál puede rodar hacia cualquier lado?","La esfera",["El cubo","El cono","La pirámide"],"La esfera no tiene caras planas ni puntas, por eso rueda hacia todos lados."],["¿Qué figura no tiene lados rectos?","El círculo",["El triángulo","El cuadrado","El rectángulo"],"El círculo es todo curvo; los otros tienen lados rectos."],["¿Qué forma tienen las caras de un cubo?","Cuadrados",["Círculos","Triángulos","Óvalos"],"Mira un dado: cada cara es un cuadrado."]]);return mgS("Ideas",x[0],x[1],x[2],x[3]);}];

/* ---------- dibujos compartidos por preguntas y clases ---------- */
const MG_DR={
 /* primer cuadrante con dibujos: P=[[x,y,emoji]] · R=[x0,y0,x1,y1,…] recorrido */
 plano:function(c,x,y,w,h,f,t){const n=6,m=5,u=Math.min((w-44)/n,(h-40)/m),X0=x+(w-u*n)/2+8,Y0=y+h-26-(h-40-u*m)/2,X=function(v){return X0+v*u;},Y=function(v){return Y0-v*u;};c.strokeStyle="#CBD5E1";c.lineWidth=1.2;for(let i=0;i<=n;i++){c.beginPath();c.moveTo(X(i),Y(0));c.lineTo(X(i),Y(m));c.stroke();}for(let i=0;i<=m;i++){c.beginPath();c.moveTo(X(0),Y(i));c.lineTo(X(n),Y(i));c.stroke();}
  shArrow(c,X(0),Y(0),X(n)+12,Y(0),"#0369A1",3.5);shArrow(c,X(0),Y(0),X(0),Y(m)-10,"#DB2777",3.5);c.font="700 "+Math.max(13,Math.min(17,u*.5))+"px "+SH_F;c.textAlign="center";c.textBaseline="middle";for(let i=0;i<=n-0;i++){c.fillStyle="#0369A1";c.fillText(i,X(i),Y(0)+15);}for(let i=1;i<=m;i++){c.fillStyle="#BE185D";c.fillText(i,X(0)-14,Y(i));}
  if(f.R&&f.R.length>3){let q=Math.max(0,(t-.4)*3);for(let i=0;i+3<f.R.length&&q>0;i+=2){const a=f.R[i],b=f.R[i+1],d=f.R[i+2],e=f.R[i+3],L=Math.abs(d-a)+Math.abs(e-b)||1,k=Math.min(1,q/L);if(k>.05)shArrow(c,X(a),Y(b),X(a+(d-a)*k),Y(b+(e-b)*k),b===e?"#0369A1":"#DB2777",6);q-=L;}}
  (f.P||[]).forEach(function(p){c.fillStyle="#1E1B4B";c.beginPath();c.arc(X(p[0]),Y(p[1]),4,0,7);c.fill();c.font=Math.min(30,u*.82)+"px "+SH_F;c.fillText(p[2],X(p[0]),Y(p[1])-1);});},
 conj:function(c,x,y,w,h,f){const two=!!f.nb,cy=y+h/2+10,ry=h/2-20,rx=two?w*.32:w*.34,L=x+(two?w*.35:w*.5),R=x+w*.65,E=function(X,col,ln){c.fillStyle=col;c.beginPath();c.ellipse(X,cy,rx,ry,0,0,7);c.fill();c.strokeStyle=ln;c.lineWidth=3.5;c.stroke();},T=function(l,X,W){const n=l.length;l.forEach(function(s,i){shFit(c,s,X,cy+(i-(n-1)/2)*Math.min(34,ry*.6),W,/[a-z]/i.test(s)?18:26,"#1E1B4B");});};c.textAlign="center";c.textBaseline="middle";E(L,"rgba(79,70,229,.16)","#4F46E5");if(two)E(R,"rgba(219,39,119,.16)","#DB2777");shFit(c,f.na,two?L-rx*.45:L,y+10,rx,17,"#4338CA");if(two)shFit(c,f.nb,R+rx*.45,y+10,rx,17,"#BE185D");T(f.A,two?L-rx*.42:L,rx*.9);if(two){T(f.AB,x+w/2,w*.2);T(f.B,R+rx*.42,rx*.9);}},
 frac:function(c,x,y,w,h,f,t){const r=Math.min(w,h)*.44,X=x+w/2,Y=y+h/2;for(let i=0;i<f.d;i++){const a=-Math.PI/2+i*2*Math.PI/f.d,b=a+2*Math.PI/f.d;c.beginPath();c.moveTo(X,Y);c.arc(X,Y,r,a,b);c.closePath();c.fillStyle=i<f.n&&(t==null||t>.4+i*.4)?"#F59E0B":"#F1F5F9";c.fill();c.strokeStyle="#78350F";c.lineWidth=4;c.lineJoin="round";c.stroke();}},
 hora:function(c,x,y,w,h,f){const r=Math.min(w,h)*.46,X=x+w/2,Y=y+h/2;c.fillStyle="#fff";c.beginPath();c.arc(X,Y,r,0,7);c.fill();c.strokeStyle="#4F46E5";c.lineWidth=6;c.stroke();c.textAlign="center";c.textBaseline="middle";c.fillStyle="#1E1B4B";c.font="700 "+r*.2+"px "+SH_F;for(let i=1;i<=12;i++){const a=i*Math.PI/6;c.fillText(i,X+Math.sin(a)*r*.8,Y-Math.cos(a)*r*.8+1);}const H=function(a,l,g,col){c.strokeStyle=col;c.lineWidth=g;c.lineCap="round";c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.sin(a)*l,Y-Math.cos(a)*l);c.stroke();};H((f.h%12+f.m/60)*Math.PI/6,r*.42,8,"#DB2777");H(f.m*Math.PI/30,r*.64,5,"#0369A1");c.fillStyle="#1E1B4B";c.beginPath();c.arc(X,Y,6,0,7);c.fill();},
 forma:function(c,x,y,w,h,f){const r=Math.min(w,h)*.44,X=x+w/2,Y=y+h/2+(f.n===3?r*.16:0),o=-Math.PI/2+(f.n%2?0:Math.PI/f.n);c.beginPath();for(let i=0;i<f.n;i++){const a=o+i*2*Math.PI/f.n;c.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);}c.closePath();c.fillStyle="#A5B4FC";c.fill();c.strokeStyle="#4338CA";c.lineWidth=5;c.lineJoin="round";c.stroke();for(let i=0;i<f.n;i++){const a=o+i*2*Math.PI/f.n;c.fillStyle="#DB2777";c.beginPath();c.arc(X+Math.cos(a)*r,Y+Math.sin(a)*r,7,0,7);c.fill();}},
 arr:function(c,x,y,w,h,f,t){const u=Math.min((w-60)/f.k,h/f.n);c.textAlign="center";c.textBaseline="middle";for(let i=0;i<f.n;i++){const Y=y+(h-u*f.n)/2+u*(i+.5),W=u*f.k,X=x+(w-W)/2-14,z=t==null?1:shIn(t,.2+i*.5);c.globalAlpha=z;c.fillStyle=i%2?"#FCE7F3":"#E0E7FF";agRR(c,X-6,Y-u*.44,W+12,u*.88,12);c.fill();c.font=u*.6+"px "+SH_F;for(let j=0;j<f.k;j++)c.fillText(f.e,X+u*(j+.5),Y+2);c.fillStyle="#1E1B4B";c.font="700 18px "+SH_F;c.fillText(f.k*(i+1),X+W+26,Y);c.globalAlpha=1;}}
};
function mgDrB(fn,ps){return function(c,B,a,t){const h=Math.min(B.h,B.w*.8),y=B.y+(B.h-h)/2;shCard(c,B.x,y,B.w,h,20,"#F8FAFC");MG_DR[fn](c,B.x+12,y+12,B.w-24,h-24,ps(a),t);};}
Object.assign(SH_D,{
 plan:mgDrB("plano",function(a){const p=a.split("|");return{P:p[0]?p[0].split(";").map(function(s){const q=s.split(",");return[+q[0],+q[1],q[2]];}):[],R:p[1]?p[1].split(",").map(Number):null};}),
 conj:mgDrB("conj",function(a){const p=a.split("|"),L=function(s){return s?s.split(","):[];};return{na:p[0],nb:p[1],A:L(p[2]),AB:L(p[3]),B:L(p[4])};}),
 fpie:mgDrB("frac",function(a){const p=a.split(",");return{n:+p[0],d:+p[1]};}),
 hora:mgDrB("hora",function(a){const p=a.split(",");return{h:+p[0],m:+p[1]};}),
 forma:mgDrB("forma",function(a){return{n:+a};}),
 arr:mgDrB("arr",function(a){const p=a.split(",");return{n:+p[0],k:+p[1],e:p[2]};})
});

/* estos temas también salen en el mundo Matemáticas y en «Tu camino» (solo las preguntas sin dibujo) */
(function(){if(typeof KID_TOPICS==="undefined"||typeof KID_WORLDS==="undefined")return;const W=KID_WORLDS.find(function(w){return w.id==="mate";}),N=[];
 [["a13","tablas2"],["a14","repartir2"],["a15","conjuntos"],["a16","fracc2"],["a18","datos2"],["a19","medir2"],["a20","figuras2"]].forEach(function(z){const t=mgById2(z[0]);KID_TOPICS[z[1]]={name:t.nm,emoji:t.ic,noAI:true,fallback:function(){let q,i=0;do{q=pick(MG_G[z[0]])();i++;}while(q.fig&&i<40);const s=shuffled(q.ops);return{q:q.q,ops:s,a:s.indexOf(q.ops[0]),pic:t.ic};}};N.push(z[1]);});
 if(W&&W.topics)["num3","parimpar","dinero"].concat(N).forEach(function(k){if(KID_TOPICS[k]&&W.topics.indexOf(k)<0)W.topics.push(k);});
 if(W)W.desc="Tablas, repartir, fracciones, conjuntos, figuras, datos, sumas y restas";})();
function mgById2(id){return MG_T.find(function(t){return t.id===id;});}
