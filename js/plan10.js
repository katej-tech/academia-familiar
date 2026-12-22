"use strict";
/* ============ PROGRAMA DE 10.º (contenido) ============
   mgT(id, grado, área, periodo, icono, nombre, escenas, ejemplo, banco)
   · escenas: una por línea → «visual >> narración». Con ellas se arma el video corto y también los apuntes.
   · banco: una por línea → pregunta|correcta|x|x|x|explicación. Los temas de cálculo usan además MG_G[id] = generadores.
   Visuales (shorts.js): e: emojis · t: título · f: fórmula · tri: triángulo · circ: círculo unitario · sen: onda · par: parábola ·
   rec: recta · bar: barras · li: lista · vs: comparación · p: personaje · li2: línea de tiempo · proy, atomo, vec, plano */
const MG_T=[],MG_G={};
const MG_AR={MA:{nm:"Matemáticas",ic:"🧮",c:["#6D28D9","#DB2777"],m:"MA"},ES:{nm:"Estadística",ic:"📊",c:["#0369A1","#4F46E5"],m:"MA"},FI:{nm:"Física",ic:"🚀",c:["#1D4ED8","#0E7490"],m:"CN"},QU:{nm:"Química",ic:"⚗️",c:["#047857","#0E7490"],m:"CN"},BI:{nm:"Biología",ic:"🧬",c:["#15803D","#4D7C0F"],m:"CN"},FL:{nm:"Filosofía",ic:"🏛️",c:["#7C2D12","#A21CAF"],m:"SC"},SO:{nm:"Sociales y política",ic:"⚖️",c:["#9A3412","#BE123C"],m:"SC"},LE:{nm:"Lenguaje",ic:"📖",c:["#9D174D","#6D28D9"],m:"LC"},CN:{nm:"Naturales",ic:"🌱",c:["#15803D","#0E7490"],m:"CN"},SC:{nm:"Sociales",ic:"🌎",c:["#C2410C","#BE123C"],m:"SC"}};
function mgT(id,g,a,per,ic,nm,sc,ex,bk){MG_T.push({id:id,g:g,a:a,per:per,ic:ic,nm:nm,ex:ex||"",
 sc:sc.trim().split("\n").map(function(l){const i=l.indexOf(">>");return[l.slice(0,i).trim(),l.slice(i+2).trim()];}),
 bk:bk?bk.trim().split("\n").map(function(l){const p=l.split("|");return{q:p[0],ops:p.slice(1,5),e:p[5]};}):[]});}
/* pregunta de texto con opciones ya listas */
/* una errada puede ser [valor, "proceso que falló"] */
function mgS(k,q,r,W,e,x){const O=[r],er={};let h=0;W.forEach(function(w){let m="";if(Array.isArray(w)){m=w[1];w=w[0];}if(O.indexOf(w)<0&&O.length<4){O.push(w);if(m){er[w]=m;h=1;}}});return Object.assign({k:k,q:q,ops:O,e:e},h?{er:er}:{},x||{});}
/* pregunta con respuesta numérica (u = unidad) */
function mgN(k,q,r,W,e,u){const f=function(n){return String(Math.round(n*100)/100).replace(".",",").replace("-","−")+(u?(u==="°"?"":" ")+u:"");},O=[f(r)],er={};let h=0;W.concat([r+1,r-1,r+2,r*2,r+10,r+3]).forEach(function(w){let m="";if(Array.isArray(w)){m=w[1];w=w[0];}if(!isFinite(w)||(r>=0&&w<0))return;const s=f(w);if(O.length<4&&O.indexOf(s)<0){O.push(s);if(m){er[s]=m;h=1;}}});return Object.assign({k:k,q:q,ops:O,e:e},h?{er:er}:{});}
const mgR=function(a,b){return a+Math.floor(Math.random()*(b-a+1));},mgZ=function(a,b){let v;do{v=mgR(a,b);}while(!v);return v;},mgM=function(n){return n<0?"−"+(-n):""+n;},mgP=function(n){return n<0?"− "+(-n):"+ "+n;};
function mgFr(n,d){if(d<0){n=-n;d=-d;}let a=Math.abs(n),b=d;while(b){const t=a%b;a=b;b=t;}a=a||1;n/=a;d/=a;return d===1?mgM(n):mgM(n)+"/"+d;}

/* ================= MATEMÁTICAS 10.º ================= */
mgT("m1",10,"MA",1,"📐","Ángulos: grados y radianes",`
circ:60 >> Un ángulo mide cuánto giras. Una vuelta completa son 360 grados.
f:180° = π rad >> Hay otra medida: el radián. Media vuelta son 180 grados, que es lo mismo que pi radianes.
f:60° × π/180° = π/3 >> Para pasar de grados a radianes, multiplica por pi y divide entre 180.
f:π/4 × 180°/π = 45° >> Para volver a grados, haz lo contrario: cambia pi por 180 y divide.
circ:405 >> Si das más de una vuelta, resta 360. Por eso 405 grados termina en el mismo lugar que 45. Se llaman coterminales.`,
"Pasa 150° a radianes: 150/180 se simplifica entre 30 y queda 5/6. Entonces 150° = 5π/6.");
const MG_RAD={30:"π/6",45:"π/4",60:"π/3",90:"π/2",120:"2π/3",135:"3π/4",150:"5π/6",180:"π",210:"7π/6",225:"5π/4",240:"4π/3",270:"3π/2",300:"5π/3",315:"7π/4",330:"11π/6"};
MG_G.m1=[function(){const K=Object.keys(MG_RAD),d=pick(K);return mgS("Grados a radianes","¿Cuánto son "+d+"° en radianes?",MG_RAD[d],shuffled(K.filter(function(x){return x!==d;})).map(function(x){return MG_RAD[x];}),d+"/180 se simplifica y se multiplica por π: "+MG_RAD[d]+".");},
 function(){const K=Object.keys(MG_RAD),d=pick(K);return mgS("Radianes a grados","¿Cuántos grados son "+MG_RAD[d]+" radianes?",d+"°",shuffled(K.filter(function(x){return x!==d;})).map(function(x){return x+"°";}),"Cambia π por 180° y opera: "+MG_RAD[d].replace("π","·180°").replace(/^·/,"")+" = "+d+"°.");},
 function(){const a=mgR(2,34)*10,n=mgR(1,2);return mgN("Coterminales","¿Qué ángulo entre 0° y 360° termina en el mismo lugar que "+(a+360*n)+"°?",a,[360-a,a+90,Math.abs(a-180)],"Resta vueltas completas: "+(a+360*n)+" − "+360*n+" = "+a+"°.","°");},
 function(){const q=mgR(0,3),a=q*90+mgR(10,80);return mgS("Cuadrantes","¿En qué cuadrante termina un ángulo de "+a+"°?",["Primero","Segundo","Tercero","Cuarto"][q],["Primero","Segundo","Tercero","Cuarto"],"De 0° a 90° es el primero, hasta 180° el segundo, hasta 270° el tercero y hasta 360° el cuarto.");}];

mgT("m2",10,"MA",1,"📏","Razones trigonométricas",`
tri:3,4,5,θ >> En un triángulo rectángulo, el lado más largo es la hipotenusa. Los otros dos son catetos.
li:Opuesto: frente al ángulo¦Adyacente: pegado al ángulo¦Hipotenusa: frente a los 90° >> Todo depende del ángulo que mires. El opuesto está al frente y el adyacente está pegado.
f:sen θ = opuesto / hipotenusa >> El seno compara el cateto opuesto con la hipotenusa.
f:cos θ = adyacente / hipotenusa¦tan θ = opuesto / adyacente >> El coseno usa el adyacente. Y la tangente compara los dos catetos.
e:🌳 📐 👀 >> Con esto puedes medir un árbol sin subirte: solo necesitas la distancia y el ángulo.`,
"A 20 m de un edificio ves la punta con un ángulo de 37° (tan 37° ≈ 0,75). Altura = 20 × 0,75 = 15 m.");
const MG_TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]];
MG_G.m2=[function(){const T=pick(MG_TR),s=Math.random()<.5,o=s?T[0]:T[1],a=s?T[1]:T[0],h=T[2],w=mgR(0,2),V=[[o,h],[a,h],[o,a]],N=["sen θ","cos θ","tan θ"];return mgS("Razones","En un triángulo rectángulo, el cateto opuesto a θ mide "+o+", el adyacente "+a+" y la hipotenusa "+h+". ¿Cuánto vale "+N[w]+"?",mgFr(V[w][0],V[w][1]),[mgFr(o,h),mgFr(a,h),mgFr(o,a),mgFr(a,o),mgFr(h,o)],["Seno es opuesto sobre hipotenusa: ","Coseno es adyacente sobre hipotenusa: ","Tangente es opuesto sobre adyacente: "][w]+V[w][0]+"/"+V[w][1]+".");},
 function(){const d=mgR(2,12)*4;return mgN("Alturas","A "+d+" m de un árbol, la copa se ve con un ángulo de 37° (tan 37° ≈ 0,75). ¿Cuánto mide el árbol?",d*.75,[[d/.75,"Divides cuando debes multiplicar para despejar la altura"],d*.25,[d+.75,"Sumas la tangente en vez de multiplicar"]],"tan 37° = altura / "+d+". Altura = "+d+" × 0,75 = "+String(d*.75).replace(".",",")+" m.","m");},
 function(){const h=mgR(3,15)*2;return mgN("Hallar un lado","Una rampa de "+h+" m forma 30° con el piso (sen 30° = 0,5). ¿Qué altura alcanza?",h/2,[h,[h*2,"Divides entre el seno en vez de multiplicar"],h/4],"sen 30° = altura / "+h+". Altura = "+h+" × 0,5 = "+h/2+" m.","m");},
 function(){const T=pick(MG_TR);return mgN("Pitágoras","Los catetos miden "+T[0]+" y "+T[1]+". ¿Cuánto mide la hipotenusa?",T[2],[[T[0]+T[1],"Sumas sin elevar al cuadrado (Pitágoras)"],T[2]+2,T[1]-T[0]],T[0]+"² + "+T[1]+"² = "+(T[0]*T[0]+T[1]*T[1])+", y su raíz es "+T[2]+".");},
 function(){const x=pick([["el cateto opuesto y la hipotenusa","Seno"],["el cateto adyacente y la hipotenusa","Coseno"],["los dos catetos","Tangente"]]);return mgS("Escoger la razón","Conoces "+x[0]+". ¿Qué razón te conviene usar?",x[1],["Seno","Coseno","Tangente","Ninguna: solo sirve Pitágoras"],"SOH-CAH-TOA: seno usa opuesto e hipotenusa, coseno adyacente e hipotenusa, tangente los dos catetos.");}];

mgT("m3",10,"MA",1,"⭕","Ángulos notables y círculo unitario",`
circ:30 >> El círculo unitario tiene radio 1. En él, el coseno es la x del punto y el seno es la y.
li:sen 30° = 1/2¦sen 45° = √2/2¦sen 60° = √3/2 >> Hay tres ángulos famosos. Su seno sube: un medio, raíz de dos sobre dos, raíz de tres sobre dos.
li:cos 30° = √3/2¦cos 45° = √2/2¦cos 60° = 1/2 >> El coseno es la misma lista, pero al revés.
circ:150 >> En 150 grados el punto está a la izquierda: el seno sigue positivo, pero el coseno es negativo.
li:I: todas +¦II: seno +¦III: tangente +¦IV: coseno + >> Para recordar los signos: en el primero todas, en el segundo seno, en el tercero tangente y en el cuarto coseno.`,
"cos 120°: está en el segundo cuadrante, a 60° del eje. cos 60° = 1/2 y allí el coseno es negativo: cos 120° = −1/2.");
const MG_NV={sen:{30:"1/2",45:"√2/2",60:"√3/2"},cos:{30:"√3/2",45:"√2/2",60:"1/2"},tan:{30:"√3/3",45:"1",60:"√3"}};
MG_G.m3=[function(){const f=pick(["sen","cos","tan"]),a=pick([30,45,60]);return mgS("Valores notables","¿Cuánto vale "+f+" "+a+"°?",MG_NV[f][a],["1/2","√2/2","√3/2","√3/3","√3","1"].sort(function(){return Math.random()-.5;}),"Es uno de los valores notables: "+f+" "+a+"° = "+MG_NV[f][a]+".");},
 function(){const q=mgR(1,3),r=pick([30,45,60]),a=[0,180-r,180+r,360-r][q],f=pick(["sen","cos"]),neg=f==="sen"?q>=2:q===1||q===2,v=MG_NV[f][r],R=(neg?"−":"")+v;return mgS("Ángulo de referencia","¿Cuánto vale "+f+" "+a+"°?",R,[(neg?"":"−")+v].concat(shuffled(["1/2","−1/2","√3/2","−√3/2","√2/2","−√2/2"])),"Su ángulo de referencia es "+r+"° y en ese cuadrante el "+(f==="sen"?"seno":"coseno")+" es "+(neg?"negativo":"positivo")+": "+R+".");},
 function(){const q=mgR(0,3),D=[["positivo","positivo"],["positivo","negativo"],["negativo","negativo"],["negativo","positivo"]][q];return mgS("Signos","Si un ángulo termina en el cuadrante "+["I","II","III","IV"][q]+", ¿qué signos tienen el seno y el coseno?","Seno "+D[0]+" y coseno "+D[1],["Seno positivo y coseno positivo","Seno positivo y coseno negativo","Seno negativo y coseno negativo","Seno negativo y coseno positivo"],"El seno es la altura (y) y el coseno es la posición horizontal (x) del punto.");},
 function(){const x=pick([["sen 90°","1"],["cos 90°","0"],["sen 0°","0"],["cos 0°","1"],["sen 270°","−1"],["cos 180°","−1"]]);return mgS("Ejes","¿Cuánto vale "+x[0]+"?",x[1],["0","1","−1","1/2"],"Mira el punto en el círculo de radio 1: el coseno es la x y el seno es la y.");}];

mgT("m4",10,"MA",2,"🔺","Ley de senos y ley de cosenos",`
e:🔺 🤔 >> Seno, coseno y tangente sirven en triángulos rectángulos. ¿Y si no hay ángulo recto?
f:a/sen A = b/sen B = c/sen C >> Ley de senos: cada lado dividido entre el seno de su ángulo del frente da siempre lo mismo.
f:c² = a² + b² − 2ab·cos C >> Ley de cosenos: parece Pitágoras con un arreglo para el ángulo.
vs:SENOS: tienes un lado y su ángulo del frente¦COSENOS: tienes dos lados y el ángulo entre ellos, o los tres lados >> ¿Cuál uso? Si tienes una pareja completa, senos. Si no, cosenos.
f:C = 90° → cos C = 0¦c² = a² + b² >> Y si el ángulo es de 90 grados, la ley de cosenos se convierte en Pitágoras.`,
"Dos lados de 5 y 8 con 60° entre ellos: c² = 25 + 64 − 2·5·8·0,5 = 49. Entonces c = 7.");
MG_G.m4=[function(){const T=pick([[3,8,7],[5,8,7],[7,15,13],[8,15,13],[5,21,19]]);return mgN("Ley de cosenos","Dos lados miden "+T[0]+" y "+T[1]+", y el ángulo entre ellos es 60° (cos 60° = 0,5). ¿Cuánto mide el tercer lado?",T[2],[[T[0]+T[1],"Sumas sin elevar al cuadrado (Pitágoras)"],T[2]+2,T[1]-T[0]],"c² = "+T[0]*T[0]+" + "+T[1]*T[1]+" − 2·"+T[0]+"·"+T[1]+"·0,5 = "+T[2]*T[2]+". La raíz es "+T[2]+".");},
 function(){const T=pick([[3,5,7],[7,8,13],[5,16,19]]);return mgN("Ley de cosenos","Dos lados miden "+T[0]+" y "+T[1]+", y el ángulo entre ellos es 120° (cos 120° = −0,5). ¿Cuánto mide el tercer lado?",T[2],[T[2]-2,T[0]+T[1],T[1]],"Menos por menos da más: c² = "+T[0]*T[0]+" + "+T[1]*T[1]+" + "+T[0]*T[1]+" = "+T[2]*T[2]+". La raíz es "+T[2]+".");},
 function(){const a=mgR(3,15);return mgN("Ley de senos","El lado a = "+a+" está frente a 30° (sen 30° = 0,5). ¿Cuánto mide el lado b, frente a 90° (sen 90° = 1)?",a*2,[a/2,a,a+30],a+"/0,5 = b/1. Entonces b = "+a*2+".");},
 function(){const x=pick([["dos lados y el ángulo entre ellos","Ley de cosenos"],["los tres lados y quieres un ángulo","Ley de cosenos"],["dos ángulos y un lado","Ley de senos"],["un lado, su ángulo del frente y otro ángulo","Ley de senos"]]);return mgS("Escoger la ley","Conoces "+x[0]+" de un triángulo sin ángulo recto. ¿Qué usas primero?",x[1],["Ley de senos","Ley de cosenos","Teorema de Pitágoras","Tangente = opuesto / adyacente"],"Pareja lado-ángulo del frente: senos. Dos lados con su ángulo, o tres lados: cosenos.");}];

mgT("m5",10,"MA",2,"🌊","Gráficas del seno y el coseno",`
sen:1,1 >> Si giras y anotas la altura en cada momento, aparece una ola. Esa es la función seno.
sen:2,1 >> El número que multiplica por fuera es la amplitud: cuánto sube y baja desde el centro.
sen:1,2 >> El número junto a la x aprieta la ola. Con 2, caben dos olas donde antes cabía una.
f:Periodo = 360° / B >> El periodo es lo que tarda en repetirse: 360 grados dividido entre ese número.
e:🎵 🌊 💓 >> Con olas así se describen el sonido, las mareas y hasta los latidos del corazón.`,
"y = 3·sen(2x) + 1: amplitud 3, periodo 360°/2 = 180°, máximo 1 + 3 = 4 y mínimo 1 − 3 = −2.");
MG_G.m5=[function(){const A=mgR(2,7),B=pick([2,3,4,5,6]);return mgN("Amplitud","¿Cuál es la amplitud de y = "+A+"·sen("+B+"x)?",A,[B,A*B,360/B,2*A],"La amplitud es el número que multiplica por fuera: "+A+".");},
 function(){const A=mgR(2,7),B=pick([2,3,4,5,6]);return mgN("Periodo","¿Cuál es el periodo de y = "+A+"·cos("+B+"x)?",360/B,[360*B,180/B,360/A],"Periodo = 360° ÷ "+B+" = "+360/B+"°.","°");},
 function(){const A=mgR(2,6),D=mgR(1,5),mx=Math.random()<.5;return mgS("Máximo y mínimo","¿Cuál es el valor "+(mx?"máximo":"mínimo")+" de y = "+A+"·sen(x) + "+D+"?",mgM(mx?D+A:D-A),[mgM(mx?D-A:D+A),mgM(A),mgM(D),mgM(A*D),mgM(A+D+1)],"El seno va de −1 a 1. "+(mx?A+"·1 + "+D+" = "+(D+A):A+"·(−1) + "+D+" = "+mgM(D-A))+".");},
 function(){const x=pick([["y = sen(x) + 3","Sube 3 unidades"],["y = 3·sen(x)","Se estira: llega más arriba y más abajo"],["y = sen(3x)","Se aprieta: se repite más rápido"],["y = −sen(x)","Se voltea de arriba abajo"]]);return mgS("Transformaciones","Frente a y = sen(x), ¿qué le pasa a la gráfica de "+x[0]+"?",x[1],["Sube 3 unidades","Se estira: llega más arriba y más abajo","Se aprieta: se repite más rápido","Se voltea de arriba abajo"],"Sumar por fuera sube, multiplicar por fuera estira, multiplicar la x aprieta y el signo menos voltea.");}];

mgT("m6",10,"MA",2,"🪄","Identidades trigonométricas",`
tri:sen θ,cos θ,1,θ >> En el círculo de radio 1, los catetos son el seno y el coseno. ¡Y Pitágoras sigue mandando!
f:sen²θ + cos²θ = 1 >> Esa es la identidad más importante. Se cumple con cualquier ángulo.
f:tan θ = sen θ / cos θ >> La tangente es el seno dividido entre el coseno.
f:csc = 1/sen¦sec = 1/cos¦cot = 1/tan >> Y hay tres razones que son los inversos: cosecante, secante y cotangente.
li:1. Pasa todo a senos y cosenos¦2. Haz las fracciones¦3. Busca sen² + cos² >> Para demostrar una identidad: pasa todo a seno y coseno, opera y busca el uno escondido.`,
"Simplifica tan θ · cos θ: (sen θ / cos θ) · cos θ = sen θ.",`
¿A qué es igual 1 − sen²θ?|cos²θ|tan²θ|−cos²θ|sen θ·cos θ|De sen² + cos² = 1 se despeja: 1 − sen² = cos².
¿A qué es igual tan θ · cos θ?|sen θ|1|cos²θ|cot θ|tan = sen/cos. Al multiplicar por cos, el coseno se cancela.
¿A qué es igual sen θ · csc θ?|1|sen²θ|0|cot θ|csc es el inverso del seno: un número por su inverso da 1.
¿A qué es igual cos θ / sen θ?|cot θ|tan θ|sec θ|csc θ|Es la tangente al revés: la cotangente.
¿A qué es igual 1 + tan²θ?|sec²θ|csc²θ|1|cos²θ|Divide sen² + cos² = 1 entre cos² y sale tan² + 1 = sec².
¿A qué es igual sen²θ + cos²θ + tan²θ?|sec²θ|1|2 + tan²θ|csc²θ|Los dos primeros suman 1, y 1 + tan² = sec².
¿A qué es igual (1 − cos²θ) / sen θ?|sen θ|cos θ|1|tan θ|1 − cos² = sen². Y sen² entre sen da sen.
¿A qué es igual sec θ · cos θ?|1|tan θ|cos²θ|0|La secante es el inverso del coseno.`);
MG_G.m6=[function(){const T=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),s=Math.random()<.5,a=s?T[0]:T[1],b=s?T[1]:T[0],h=T[2];return mgS("Hallar el otro","θ es agudo y sen θ = "+a+"/"+h+". ¿Cuánto vale cos θ?",b+"/"+h,[a+"/"+b,(h-a)+"/"+h,h+"/"+b],"cos²θ = 1 − "+a*a+"/"+h*h+" = "+b*b+"/"+h*h+". La raíz es "+b+"/"+h+".");}];

mgT("m7",10,"MA",3,"🎯","Ecuaciones trigonométricas",`
f:2·sen x = 1 >> En estas ecuaciones la incógnita es un ángulo.
f:sen x = 1/2 >> Primer paso: despeja la razón, como en cualquier ecuación.
circ:30 >> Segundo: ¿qué ángulo conocido tiene ese valor? El seno de 30 es un medio.
circ:150 >> Tercero: busca la otra solución. El seno también es positivo en el segundo cuadrante: 180 menos 30 da 150.
f:x = 30° y x = 150° >> En una vuelta casi siempre hay dos respuestas. ¡No te quedes con una sola!`,
"2cos x + 1 = 0 → cos x = −1/2. El de referencia es 60°, y el coseno es negativo en II y III: x = 120° y x = 240°.");
MG_G.m7=[function(){const L=[["sen x = 1/2","30° y 150°","El seno es positivo en I y II: 30° y 180° − 30°."],["sen x = −1/2","210° y 330°","El seno es negativo en III y IV: 180° + 30° y 360° − 30°."],["cos x = 1/2","60° y 300°","El coseno es positivo en I y IV: 60° y 360° − 60°."],["cos x = −1/2","120° y 240°","El coseno es negativo en II y III: 180° − 60° y 180° + 60°."],["tan x = 1","45° y 225°","La tangente es positiva en I y III: 45° y 180° + 45°."],["tan x = −1","135° y 315°","La tangente es negativa en II y IV: 180° − 45° y 360° − 45°."],["sen x = √3/2","60° y 120°","El seno es positivo en I y II: 60° y 180° − 60°."],["cos x = √3/2","30° y 330°","El coseno es positivo en I y IV: 30° y 360° − 30°."]],x=pick(L);return mgS("Soluciones en una vuelta","Resuelve entre 0° y 360°: "+x[0],x[1],shuffled(L.filter(function(y){return y!==x;})).map(function(y){return y[1];}),x[2]);},
 function(){const x=pick([["2·sen x − 1 = 0","sen x = 1/2"],["2·cos x + 1 = 0","cos x = −1/2"],["2·sen x + 1 = 0","sen x = −1/2"],["2·cos x − 1 = 0","cos x = 1/2"]]);return mgS("Despejar","¿Cuál es el primer paso para resolver "+x[0]+"?","Llegar a "+x[1],["Llegar a sen x = 1/2","Llegar a cos x = −1/2","Llegar a sen x = −1/2","Llegar a cos x = 1/2","Dividir todo entre x"],"Pasa el número al otro lado con el signo contrario y divide entre 2.");},
 function(){const x=pick([["sen x = 1","90°"],["cos x = −1","180°"],["sen x = −1","270°"]]);return mgS("Casos de los ejes","¿Qué ángulo entre 0° y 360° cumple "+x[0]+"?",x[1],["45°","90°","180°","270°"],"En el círculo unitario, el coseno es la x y el seno es la y del punto.");}];

mgT("m8",10,"MA",3,"🗺️","Geometría analítica: la recta",`
plano:1,1,4,5 >> Dos puntos en el plano ya definen una recta. Con sus coordenadas podemos calcularlo todo.
f:m = (y₂ − y₁) / (x₂ − x₁) >> La pendiente dice cuánto sube la recta por cada paso a la derecha.
rec:2,1 >> En y igual a mx más b, la m es la pendiente y la b es donde corta al eje vertical.
f:d = √((x₂−x₁)² + (y₂−y₁)²) >> La distancia entre dos puntos es Pitágoras disfrazado.
vs:PARALELAS: misma pendiente¦PERPENDICULARES: m₁ · m₂ = −1 >> Paralelas tienen la misma pendiente. Perpendiculares: voltea la fracción y cambia el signo.`,
"Por (1, 2) y (3, 8): m = (8 − 2)/(3 − 1) = 3. Con el punto (1, 2): 2 = 3·1 + b, b = −1. La recta es y = 3x − 1.");
MG_G.m8=[function(){const x=mgR(-5,5),y=mgR(-5,5),dx=mgR(1,4),m=mgZ(-4,4);return mgS("Pendiente","¿Cuál es la pendiente de la recta que pasa por ("+mgM(x)+", "+mgM(y)+") y ("+mgM(x+dx)+", "+mgM(y+m*dx)+")?",mgM(m),[[mgM(-m),"Restas las coordenadas en distinto orden y cambia el signo"],[mgFr(1,m),"Inviertes la pendiente: va subida sobre avance"],mgM(m*dx),mgM(dx),mgM(m+1),mgM(m-1)],"Sube "+mgM(m*dx)+" y avanza "+dx+": "+mgM(m*dx)+" ÷ "+dx+" = "+mgM(m)+".");},
 function(){const T=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]),x=mgR(-5,5),y=mgR(-5,5);return mgN("Distancia","¿Cuál es la distancia entre ("+mgM(x)+", "+mgM(y)+") y ("+mgM(x+T[0])+", "+mgM(y+T[1])+")?",T[2],[[T[0]+T[1],"Sumas sin elevar al cuadrado (Pitágoras)"],T[1]-T[0],T[2]+1],"√("+T[0]+"² + "+T[1]+"²) = √"+T[2]*T[2]+" = "+T[2]+".");},
 function(){const a=mgR(-6,6),b=mgR(-6,6),p=mgR(1,5),q=mgR(1,5),f=function(x,y){return "("+mgM(x)+", "+mgM(y)+")";};return mgS("Punto medio","¿Cuál es el punto medio entre "+f(a-p,b-q)+" y "+f(a+p,b+q)+"?",f(a,b),[f(2*a+1,2*b),f(p,q),f(b,a+1),f(a+1,b),f(a-1,b+1),f(a,b-1)],"Promedia las x y promedia las y: "+f(a,b)+".");},
 function(){const p=pick([2,3,4,5]),s=pick([1,-1]),per=Math.random()<.6,m=s*p;return mgS("Paralelas y perpendiculares","Una recta tiene pendiente "+mgM(m)+". ¿Qué pendiente tiene una recta "+(per?"perpendicular":"paralela")+" a ella?",per?mgFr(-s,p):mgM(m),[mgM(m),mgM(-m),mgFr(s,p),mgFr(-s,p)],per?"Se voltea la fracción y se cambia el signo: "+mgFr(-s,p)+".":"Las paralelas tienen la misma pendiente.");},
 function(){const m=mgZ(-4,4),b=mgZ(-6,6),e=function(m,b){return "y = "+(m===1?"":m===-1?"−":mgM(m))+"x "+mgP(b);};return mgS("Ecuación","¿Cuál recta tiene pendiente "+mgM(m)+" y corta al eje y en "+mgM(b)+"?",e(m,b),[e(b,m),e(-m,b),e(m,-b),e(m+(m===-1?2:1),b),e(-m,-b),e(m,b+1),e(m+3,b)],"En y = mx + b, m es la pendiente y b el corte con el eje y.");}];

mgT("m9",10,"MA",3,"🥚","Cónicas: circunferencia, parábola y elipse",`
e:🔦 🍦 ✂️ >> Si cortas un cono con distintas inclinaciones salen cuatro curvas famosas: las cónicas.
f:(x − h)² + (y − k)² = r² >> La circunferencia: todos los puntos a la misma distancia del centro h, k.
par:1,2,1 >> La parábola: el agua de una fuente y las antenas tienen esta forma. Su punto especial es el vértice.
f:x²/a² + y²/b² = 1 >> La elipse es una circunferencia estirada. Así son las órbitas de los planetas.
li:Mismos coeficientes: circunferencia¦Un solo cuadrado: parábola¦Suma con distintos: elipse¦Resta: hipérbola >> Para reconocerlas, mira los cuadrados: iguales, uno solo, distintos sumando o restando.`,
"(x − 3)² + (y + 2)² = 25: el centro es (3, −2), con los signos cambiados, y el radio es √25 = 5.");
MG_G.m9=[function(){const h=mgZ(-6,6),k=mgZ(-6,6),r=mgR(2,9),f=function(x,y,z){return "Centro ("+mgM(x)+", "+mgM(y)+") y radio "+z;};return mgS("Circunferencia","¿Cuál es el centro y el radio de (x "+mgP(-h)+")² + (y "+mgP(-k)+")² = "+r*r+"?",f(h,k,r),[f(-h,-k,r),f(h,k,r*r),f(-h,-k,r*r),f(k,h,r+1)],"El centro lleva los signos contrarios y el radio es la raíz de "+r*r+".");},
 function(){const a=mgZ(-3,3),h=mgZ(-5,5),k=mgZ(-6,6),f=function(x,y){return "("+mgM(x)+", "+mgM(y)+")";};return mgS("Vértice","¿Cuál es el vértice de y = "+(a===1?"":a===-1?"−":mgM(a))+"(x "+mgP(-h)+")² "+mgP(k)+"?",f(h,k),[f(-h,k),f(h,-k),f(-h,-k),f(k,h+1)],"En y = a(x − h)² + k el vértice es (h, k): "+f(h,k)+".");},
 function(){const a=mgR(2,9),b=mgR(1,8)+(0);const A=Math.max(a,b)+(a===b?1:0),B=Math.min(a,b);return mgN("Elipse","En x²/"+A*A+" + y²/"+B*B+" = 1, ¿cuánto mide el semieje mayor?",A,[A*A,B,2*A,B*B],"Es la raíz del denominador más grande: √"+A*A+" = "+A+".");},
 function(){const x=pick([["x² + y² = 49","Circunferencia","Los dos cuadrados suman y tienen el mismo coeficiente."],["y = 2x² − 3","Parábola","Solo una variable está al cuadrado."],["x²/9 + y²/4 = 1","Elipse","Suman, pero con denominadores distintos."],["x²/9 − y²/4 = 1","Hipérbola","Los cuadrados se restan."],["x = y² + 1","Parábola","Solo una variable está al cuadrado (abre hacia un lado)."]]);return mgS("Reconocer","¿Qué curva representa "+x[0]+"?",x[1],["Circunferencia","Parábola","Elipse","Hipérbola"],x[2]);}];

mgT("m10",10,"MA",1,"⚙️","Funciones",`
e:🥕 ⚙️ 🥤 >> Una función es una máquina: entra un número, sale otro. Y a cada entrada le toca una sola salida.
f:f(x) = 2x + 3¦f(4) = 2·4 + 3 = 11 >> Para evaluar, cambia la x por el número que te dan.
li:No se divide entre 0¦No hay raíz real de un negativo >> El dominio son las entradas permitidas. Dos cosas están prohibidas: dividir entre cero y sacar raíz de un negativo.
f:(f ∘ g)(x) = f(g(x)) >> Componer es conectar dos máquinas: lo que sale de g entra en f.
par:1,0,-2 >> La función cuadrática dibuja una parábola. La lineal dibuja una recta.`,
"Dominio de f(x) = 1/(x − 5): el denominador no puede ser 0, así que x no puede ser 5. Dominio: todos los reales menos 5.");
MG_G.m10=[function(){const a=mgZ(-3,3),b=mgZ(-5,5),c=mgR(-6,6),x=mgZ(-4,4),v=a*x*x+b*x+c;return mgS("Evaluar","Si f(x) = "+mtSum([[a,"x²"],[b,"x"],[c,""]])+", ¿cuánto vale f("+mgM(x)+")?",mgM(v),[mgM(a*x*x-b*x+c),mgM(-a*x*x+b*x+c),mgM(v+2),mgM(2*a*x+b*x+c),mgM(v-3)],"Reemplaza: "+mgM(a)+"·"+x*x+" + ("+mgM(b)+")·("+mgM(x)+") + ("+mgM(c)+") = "+mgM(v)+".");},
 function(){const a=mgZ(-8,8);return mgS("Dominio","¿Cuál es el dominio de f(x) = 1/(x "+mgP(-a)+")?","Todos los reales menos "+mgM(a),["Todos los reales","Todos los reales menos "+mgM(-a),"Solo los positivos","Todos los reales menos 0"],"El denominador se hace 0 cuando x = "+mgM(a)+", y no se puede dividir entre 0.");},
 function(){const a=mgR(1,9);return mgS("Dominio","¿Cuál es el dominio de f(x) = √(x − "+a+")?","x ≥ "+a,["x ≤ "+a,"Todos los reales","x > 0","x ≥ −"+a],"Lo de adentro de la raíz no puede ser negativo: x − "+a+" ≥ 0.");},
 function(){const a=mgR(2,4),b=mgZ(-4,4),c=mgZ(-4,4),x=mgR(1,4),g=x+c,v=a*g+b;return mgS("Composición","f(x) = "+a+"x "+mgP(b)+" y g(x) = x "+mgP(c)+". ¿Cuánto vale f(g("+x+"))?",mgM(v),[mgM(a*x+b+c),mgM((a*x+b)*g),mgM(a*x+b),mgM(v+a),mgM(v-1)],"Primero g("+x+") = "+mgM(g)+". Después f("+mgM(g)+") = "+a+"·("+mgM(g)+") "+mgP(b)+" = "+mgM(v)+".");},
 function(){const a=mgR(2,6),b=mgR(1,9);return mgS("Inversa","¿Cuál es la inversa de f(x) = "+a+"x + "+b+"?","(x − "+b+") / "+a,["(x + "+b+") / "+a,"x/"+a+" − "+b,"1/("+a+"x + "+b+")",a+"x − "+b],"Deshaz en orden contrario: resta "+b+" y luego divide todo entre "+a+".");}];

/* ================= ESTADÍSTICA ================= */
mgT("e1",10,"ES",1,"📊","Media, mediana, moda y rango",`
bar:3,5,5,8,4|L,M,X,J,V >> Tienes muchos datos. ¿Cómo los resumes en un solo número?
f:Media = suma / cantidad >> La media reparte por igual: suma todo y divide entre cuántos son.
li:3  4  5  5  8¦       ↑ mediana = 5 >> La mediana es el dato del centro, pero solo después de ordenarlos.
e:🏆 5️⃣ 5️⃣ >> La moda es el que más se repite. Y el rango es el mayor menos el menor.
e:💰 😮 >> Ojo: un solo dato gigante arrastra la media, pero casi no mueve la mediana.`,
"Datos 2, 4, 4, 6, 14: media = 30/5 = 6, mediana = 4, moda = 4 y rango = 14 − 2 = 12.");
MG_G.e1=[function(){const m=mgR(6,20),d=[mgR(1,4),mgR(1,4)],D=shuffled([m-d[0],m+d[0],m-d[1],m+d[1],m]);return mgN("Media","¿Cuál es la media de "+D.join(", ")+"?",m,[m*5,m+1,m-1],"Suman "+m*5+". Entre 5 datos: "+m+".");},
 function(){const a=mgR(2,9),D=[a,a+mgR(1,3)];for(let i=2;i<5;i++)D.push(D[i-1]+mgR(1,4));const S=shuffled(D);return mgN("Mediana","¿Cuál es la mediana de "+S.join(", ")+"?",D[2],[S[2]===D[2]?D[3]:S[2],D[1],Math.round(D.reduce(function(x,y){return x+y;})/5)],"Ordenados: "+D.join(", ")+". El del centro es "+D[2]+".");},
 function(){const a=mgR(3,12),D=shuffled([a,a,a+2,a+3,a+mgR(5,9),a-1]),mx=Math.max.apply(null,D);return Math.random()<.5?mgN("Moda","¿Cuál es la moda de "+D.join(", ")+"?",a,[mx,6,a+2],"El "+a+" es el único que se repite."):mgN("Rango","¿Cuál es el rango de "+D.join(", ")+"?",mx-a+1,[mx,a,6],"El mayor menos el menor: "+mx+" − "+(a-1)+" = "+(mx-a+1)+".");},
 function(){return mgS("Interpretar","En una empresa, nueve personas ganan 2 millones y el dueño gana 50. ¿Qué medida describe mejor lo que gana alguien típico?","La mediana",["La media","El rango","El valor máximo"],"El sueldo del dueño dispara la media a 6,8 millones. La mediana sigue en 2.");}];

mgT("e2",10,"ES",2,"📉","Dispersión: varianza, desviación y cuartiles",`
vs:Curso A: 7, 7, 7, 7¦Curso B: 4, 10, 4, 10 >> Dos cursos tienen la misma media: 7. Pero no son iguales. ¿Qué cambia?
t:La dispersión >> Cambia qué tan regados están los datos. Eso mide la desviación estándar.
li:1. Resta la media a cada dato¦2. Eleva al cuadrado¦3. Promedia: varianza¦4. Saca raíz: desviación >> Son cuatro pasos: restar la media, elevar al cuadrado, promediar y sacar raíz.
f:Desviación pequeña = datos parecidos >> Si la desviación es pequeña, los datos están juntos. Si es grande, están regados.
li:Q1: 25 %¦Q2: 50 % (mediana)¦Q3: 75 % >> Los cuartiles parten los datos ordenados en cuatro grupos iguales.`,
"Datos 2, 4, 6: media 4. Diferencias −2, 0, 2; cuadrados 4, 0, 4. Varianza = 8/3 ≈ 2,67 y desviación ≈ 1,63.");
MG_G.e2=[function(){const m=mgR(6,15),d=mgR(1,4);return mgN("Desviación estándar","Los datos son "+[m-d,m+d,m-d,m+d].join(", ")+". ¿Cuál es su desviación estándar (poblacional)?",d,[d*d,2*d,m],"La media es "+m+" y todos están a "+d+" de ella. Varianza "+d*d+", desviación "+d+".");},
 function(){const m=mgR(6,15),d=mgR(2,5);return mgN("Varianza","Los datos son "+[m-d,m+d,m-d,m+d].join(", ")+". ¿Cuál es su varianza (poblacional)?",d*d,[d,2*d,4*d*d],"Cada dato está a "+d+" de la media. Al cuadrado da "+d*d+", y el promedio de esos cuadrados es "+d*d+".");},
 function(){const m=mgR(20,60);return mgS("Comparar","Dos equipos promedian "+m+" puntos. El A tiene desviación 2 y el B tiene desviación 11. ¿Cuál es más constante?","El A, porque sus resultados varían menos",["El B, porque su desviación es mayor","Son igual de constantes","No se sabe sin el rango"],"Menor desviación significa resultados más parecidos entre sí.");},
 function(){const a=mgR(3,9),D=[a,a+1,a+3,a+4,a+6,a+8,a+9];return mgN("Cuartiles","Datos ordenados: "+D.join(", ")+". ¿Cuál es el tercer cuartil (Q3)?",a+8,[a+4,a+1,a+9],"La mediana es "+(a+4)+". Q3 es la mediana de los tres de arriba: "+(a+8)+".");},
 function(){return mgS("Idea","Si a todos los datos les sumas 5, ¿qué pasa?","Sube la media, pero la desviación sigue igual",["Suben la media y la desviación","Todo sigue igual","Sube la desviación, pero la media no"],"Todos se corren juntos: cambia el centro, no la separación entre ellos.");}];

mgT("e3",10,"ES",3,"🎲","Probabilidad",`
e:🎲 🪙 🃏 >> La probabilidad mide qué tan posible es algo. Va de 0, imposible, a 1, seguro.
f:P = favorables / posibles >> Cuenta los casos que te sirven y divide entre todos los posibles.
f:P(no A) = 1 − P(A) >> A veces es más fácil calcular lo contrario y restarlo de 1.
f:P(A y B) = P(A) · P(B) >> Si dos cosas son independientes, para que pasen las dos se multiplica.
f:P(A o B) = P(A) + P(B) >> Si no pueden pasar a la vez, para que pase una u otra se suma.`,
"Dos dados: la probabilidad de sacar dos seises es 1/6 · 1/6 = 1/36.");
MG_G.e3=[function(){const a=mgR(2,6),b=mgR(2,6),c=mgR(1,5),t=a+b+c;return mgS("Simple","Una bolsa tiene "+a+" bolas rojas, "+b+" azules y "+c+" verdes. ¿Cuál es la probabilidad de sacar una roja?",mgFr(a,t),[mgFr(a,b+c),mgFr(t-a,t),mgFr(1,3),mgFr(1,a),mgFr(b,t),"1/"+t],a+" favorables de "+t+" posibles.");},
 function(){const p=mgR(2,9)*10-5;return mgN("Complemento","La probabilidad de que llueva es "+p+" %. ¿Cuál es la probabilidad de que NO llueva?",100-p,[p,p/2,100],"Entre las dos suman 100 %: 100 − "+p+" = "+(100-p)+" %.","%");},
 function(){const n=pick([2,3,4]);return mgS("Independientes","Lanzas una moneda "+n+" veces. ¿Cuál es la probabilidad de que todas salgan sello?","1/"+Math.pow(2,n),["1/2","1/"+(2*n+1),n+"/"+Math.pow(2,n),"1/"+(Math.pow(2,n)+2)],"Se multiplica 1/2 por sí mismo "+n+" veces.");},
 function(){const a=mgR(3,6),b=mgR(2,5),t=a+b;return mgS("Sin reemplazo","Hay "+a+" bolas negras y "+b+" blancas. Sacas dos sin devolver la primera. ¿Cuál es la probabilidad de que las dos sean negras?",mgFr(a*(a-1),t*(t-1)),[mgFr(a*a,t*t),mgFr(a,t),mgFr(2*a,2*t-1),mgFr(a-1,t-1)],a+"/"+t+" · "+(a-1)+"/"+(t-1)+" = "+mgFr(a*(a-1),t*(t-1))+". La segunda vez hay una menos.");},
 function(){const x=pick([["un número par",3,"2, 4 y 6"],["un número mayor que 4",2,"5 y 6"],["un múltiplo de 3",2,"3 y 6"],["un número primo",3,"2, 3 y 5"]]);return mgS("Dado","Lanzas un dado. ¿Cuál es la probabilidad de sacar "+x[0]+"?",mgFr(x[1],6),["1/6","2/3","1/2","1/3","5/6"],"Sirven "+x[2]+": "+x[1]+" de 6.");}];

mgT("e4",10,"ES",3,"🔐","Conteo: permutaciones y combinaciones",`
e:👕 👖 👟 >> Tres camisas, dos pantalones y dos pares de zapatos. ¿Cuántas pintas puedes armar?
f:3 × 2 × 2 = 12 >> Se multiplican las opciones de cada paso. Es el principio multiplicativo.
f:5! = 5 · 4 · 3 · 2 · 1 = 120 >> El factorial cuenta de cuántas formas puedes ordenar varias cosas.
vs:IMPORTA EL ORDEN: podio, clave → permutación¦NO IMPORTA: grupo, equipo → combinación >> La pregunta clave es: ¿importa el orden? En un podio sí. En un equipo no.
f:nCr = n! / (r!(n − r)!) >> Si no importa el orden, divides para no contar dos veces el mismo grupo.`,
"Escoger 2 delegados iguales entre 5 personas: 5·4 = 20 parejas ordenadas, entre 2 porque Ana-Luis es igual a Luis-Ana: 10.");
MG_G.e4=[function(){const a=mgR(2,5),b=mgR(2,5),c=mgR(2,4);return mgN("Principio multiplicativo","Un almuerzo lleva una sopa ("+a+" opciones), un plato fuerte ("+b+") y un jugo ("+c+"). ¿Cuántos almuerzos distintos hay?",a*b*c,[a+b+c,a*b+c,a*b],a+" × "+b+" × "+c+" = "+a*b*c+".");},
 function(){const n=mgR(3,6),F=[1,1,2,6,24,120,720];return mgN("Factorial","¿De cuántas formas se pueden sentar "+n+" personas en "+n+" sillas en fila?",F[n],[n*n,n*2,F[n-1]],"Es "+n+"! = "+F[n]+".");},
 function(){const n=mgR(5,9);return mgN("Permutación","En una carrera de "+n+" personas, ¿de cuántas formas pueden quedar el primer y el segundo puesto?",n*(n-1),[n*(n-1)/2,n*n,2*n],"El orden importa: "+n+" para el primero y "+(n-1)+" para el segundo.");},
 function(){const n=mgR(5,9);return mgN("Combinación","De "+n+" estudiantes se escogen 2 para una misma tarea. ¿Cuántas parejas hay?",n*(n-1)/2,[n*(n-1),2*n,n],"El orden no importa: "+n+"·"+(n-1)+" ÷ 2 = "+n*(n-1)/2+".");},
 function(){const x=pick([["la clave de un candado",1],["un comité de tres personas",0],["el podio de una carrera",1],["los ingredientes de una ensalada",0]]);return mgS("¿Importa el orden?","Para contar "+x[0]+", ¿importa el orden?",x[1]?"Sí: es una permutación":"No: es una combinación",["Sí: es una permutación","No: es una combinación","Sí: es una combinación","Da lo mismo"],x[1]?"Cambiar el orden da un resultado distinto.":"El mismo grupo en otro orden sigue siendo el mismo.");}];

/* ================= FÍSICA ================= */
mgT("f1",10,"FI",1,"➡️","Magnitudes, unidades y vectores",`
vs:ESCALAR: 5 kg, 20 °C¦VECTOR: 5 m/s hacia el norte >> Unas magnitudes son solo un número. Otras necesitan también una dirección: son vectores.
vec:4,3 >> Un vector es una flecha. Su largo es el tamaño y su punta dice hacia dónde.
f:R = √(4² + 3²) = 5 >> Si dos vectores forman ángulo recto, el resultado sale con Pitágoras.
f:Vx = V·cos θ¦Vy = V·sen θ >> Y al revés: un vector inclinado se parte en dos, uno horizontal y uno vertical.
f:km/h ÷ 3,6 = m/s >> Antes de calcular, revisa las unidades. Para pasar a metros por segundo, divide entre 3,6.`,
"Caminas 6 m al este y 8 m al norte: recorriste 14 m, pero tu desplazamiento es √(36 + 64) = 10 m.");
MG_G.f1=[function(){const T=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return mgN("Suma de vectores","Una fuerza de "+T[0]+" N apunta al este y otra de "+T[1]+" N al norte. ¿Cuánto vale la resultante?",T[2],[T[0]+T[1],T[1]-T[0],T[0]*T[1]],"Forman ángulo recto: √("+T[0]+"² + "+T[1]+"²) = "+T[2]+" N.","N");},
 function(){const a=mgR(8,20),b=mgR(2,7),op=Math.random()<.5;return mgN("Misma línea","Dos personas halan una caja con "+a+" N y "+b+" N "+(op?"en sentidos contrarios":"en el mismo sentido")+". ¿Cuánto vale la fuerza neta?",op?a-b:a+b,[op?a+b:a-b,a*b,a],op?"Sentidos contrarios: se restan.":"Mismo sentido: se suman.","N");},
 function(){const v=pick([18,36,54,72,90,108]);return mgN("Conversión","¿Cuántos m/s son "+v+" km/h?",v/3.6,[v*3.6,v/60,v/3],v+" ÷ 3,6 = "+v/3.6+" m/s.","m/s");},
 function(){const V=mgR(2,15)*2,x=Math.random()<.5;return mgN("Componentes","Un vector de "+V+" N forma "+(x?60:30)+"° con la horizontal. ¿Cuánto vale su componente "+(x?"horizontal (cos 60° = 0,5)":"vertical (sen 30° = 0,5)")+"?",V/2,[V,V*2,V/4],V+" × 0,5 = "+V/2+" N.","N");},
 function(){const x=pick([["la masa",0],["la velocidad",1],["la temperatura",0],["la fuerza",1],["el tiempo",0],["la aceleración",1]]);return mgS("Escalar o vector","¿Qué tipo de magnitud es "+x[0]+"?",x[1]?"Vectorial: tiene dirección":"Escalar: basta un número",["Vectorial: tiene dirección","Escalar: basta un número","Ninguna de las dos","Depende del día"],x[1]?"Necesita tamaño, dirección y sentido.":"No apunta hacia ningún lado.");}];

mgT("f2",10,"FI",1,"🚗","Movimiento rectilíneo: MRU y MRUA",`
e:🚗 💨 ➡️ >> En el movimiento uniforme, la velocidad no cambia: recorres lo mismo cada segundo.
f:d = v · t >> Distancia es velocidad por tiempo. Así de simple.
bar:2,4,6,8,10|1s,2s,3s,4s,5s >> En el movimiento acelerado, la velocidad cambia igual cada segundo. Aquí sube 2 por segundo.
f:v = v₀ + a·t >> La velocidad final es la inicial más lo que ganaste acelerando.
f:d = v₀·t + a·t²/2 >> Y la distancia tiene dos partes: la que harías sin acelerar, más la que ganas por acelerar.`,
"Una moto parte del reposo y acelera a 4 m/s² durante 5 s: v = 4·5 = 20 m/s y d = 4·25/2 = 50 m.");
MG_G.f2=[function(){const v=mgR(3,25),t=mgR(3,12);return mgN("MRU","Un ciclista va a "+v+" m/s constantes. ¿Cuánto recorre en "+t+" s?",v*t,[v+t,v*t/2,v*(t+1)],"d = v·t = "+v+" · "+t+" = "+v*t+" m.","m");},
 function(){const a=mgR(2,6),t=mgR(2,8),v=mgR(0,10);return mgN("Velocidad final","Un carro va a "+v+" m/s y acelera a "+a+" m/s² durante "+t+" s. ¿Qué velocidad alcanza?",v+a*t,[a*t,v+a+t,v*t+a],"v = "+v+" + "+a+"·"+t+" = "+(v+a*t)+" m/s.","m/s");},
 function(){const a=mgR(1,5)*2,t=mgR(2,6);return mgN("Distancia con aceleración","Un bus parte del reposo con aceleración de "+a+" m/s². ¿Cuánto recorre en "+t+" s?",a*t*t/2,[a*t,a*t*t,a*t/2],"d = a·t²/2 = "+a+"·"+t*t+"/2 = "+a*t*t/2+" m.","m");},
 function(){const a=mgR(2,6),t=mgR(2,7);return mgN("Aceleración","Un carro pasa de 0 a "+a*t+" m/s en "+t+" s. ¿Cuál es su aceleración?",a,[a*t*t,a*t,a+t],"a = cambio de velocidad ÷ tiempo = "+a*t+" ÷ "+t+" = "+a+" m/s².","m/s²");},
 function(){const a=mgR(2,5),t=mgR(3,7);return mgN("Frenado","Un carro va a "+a*t+" m/s y frena a "+a+" m/s². ¿Cuánto tarda en detenerse?",t,[a*t,t+2,a],"Pierde "+a+" m/s cada segundo: "+a*t+" ÷ "+a+" = "+t+" s.","s");}];

mgT("f3",10,"FI",2,"🏀","Caída libre y tiro parabólico",`
e:🪶 🔨 🌕 >> Sin aire, una pluma y un martillo caen al mismo tiempo. ¡Se comprobó en la Luna!
f:v = g·t¦h = g·t²/2 >> Todo lo que cae gana unos 10 metros por segundo cada segundo. Esa es la gravedad.
proy:45 >> En un tiro parabólico pasan dos cosas a la vez: avanza parejo hacia el frente y cae hacia abajo.
vs:HORIZONTAL: velocidad constante¦VERTICAL: caída libre >> El truco es separarlos: el horizontal es uniforme y el vertical es caída libre.
proy:45 >> En el punto más alto la velocidad vertical es cero, pero la horizontal sigue. Y con 45 grados llegas más lejos.`,
"Una pelota rueda a 6 m/s y cae de una mesa. Si tarda 0,5 s en caer, llega a 6 · 0,5 = 3 m de la mesa.");
MG_G.f3=[function(){const t=mgR(1,7);return mgN("Velocidad al caer","Una piedra se suelta desde un puente. ¿Qué velocidad lleva a los "+t+" s? (g = 10 m/s²)",10*t,[5*t*t,t,10+t],"v = g·t = 10 · "+t+" = "+10*t+" m/s.","m/s");},
 function(){const t=mgR(1,6);return mgN("Altura","Una pelota se deja caer y tarda "+t+" s en llegar al piso. ¿Desde qué altura cayó? (g = 10 m/s²)",5*t*t,[10*t,10*t*t,5*t],"h = 10·"+t*t+"/2 = "+5*t*t+" m.","m");},
 function(){const t=mgR(1,4),v=mgR(3,15);return mgN("Lanzamiento horizontal","Desde una terraza de "+5*t*t+" m lanzan una pelota horizontalmente a "+v+" m/s. ¿A qué distancia cae? (g = 10 m/s²)",v*t,[v*5*t*t,v+t,10*t],"Tarda √(2·"+5*t*t+"/10) = "+t+" s en caer. En ese tiempo avanza "+v+"·"+t+" = "+v*t+" m.","m");},
 function(){const t=mgR(2,6);return mgN("Hacia arriba","Lanzas una pelota hacia arriba a "+10*t+" m/s. ¿Cuánto tarda en llegar al punto más alto? (g = 10 m/s²)",t,[2*t,10*t,t+3],"Pierde 10 m/s cada segundo: "+10*t+" ÷ 10 = "+t+" s.","s");},
 function(){const x=pick([["¿Cuánto vale la velocidad vertical en el punto más alto de un tiro parabólico?","Cero",["La máxima","10 m/s","Igual a la inicial"],"Allí deja de subir y empieza a bajar."],["Sin aire, ¿qué llega primero al piso si se sueltan juntas: una bola de 1 kg o una de 5 kg?","Llegan al mismo tiempo",["La de 5 kg","La de 1 kg","Depende del color"],"La gravedad acelera igual a todos los cuerpos."],["Sin aire, ¿con qué ángulo se llega más lejos en terreno plano?","45°",["30°","60°","90°"],"45° reparte por igual entre subir y avanzar."]]);return mgS("Ideas",x[0],x[1],x[2],x[3]);}];

mgT("f4",10,"FI",2,"📦","Leyes de Newton",`
e:🚌 🧍 💥 >> Primera ley: todo sigue como iba, quieto o moviéndose, hasta que una fuerza lo cambie.
f:F = m · a >> Segunda ley: más fuerza, más aceleración. Más masa, más difícil de acelerar.
e:🚀 🔥 >> Tercera ley: si empujas algo, ese algo te empuja igual. Así despega un cohete.
vs:MASA: cuánta materia (kg)¦PESO: fuerza de gravedad (N) >> Masa y peso no son lo mismo. En la Luna pesas menos, pero tienes la misma masa.
f:F neta = empuje − fricción >> Antes de usar la segunda ley, suma todas las fuerzas. La fricción siempre va en contra.`,
"Empujas una caja de 10 kg con 50 N y la fricción es de 20 N: la neta es 30 N y a = 30/10 = 3 m/s².");
MG_G.f4=[function(){const m=mgR(2,15),a=mgR(2,8);return mgN("Segunda ley","¿Qué fuerza neta acelera a "+a+" m/s² una caja de "+m+" kg?",m*a,[m+a,m/a,m*10],"F = m·a = "+m+" · "+a+" = "+m*a+" N.","N");},
 function(){const m=mgR(2,10),a=mgR(1,6),f=mgR(3,20);return mgN("Con fricción","Empujas una caja de "+m+" kg con "+(m*a+f)+" N y la fricción es de "+f+" N. ¿Cuál es la aceleración?",a,[(m*a+f)/m,a+2,(m*a+2*f)/m],"Fuerza neta: "+(m*a+f)+" − "+f+" = "+m*a+" N. Entre "+m+" kg da "+a+" m/s².","m/s²");},
 function(){const m=mgR(3,80);return mgN("Peso","¿Cuánto pesa en la Tierra un objeto de "+m+" kg? (g = 10 m/s²)",m*10,[m,m/10,m*100],"Peso = m·g = "+m+" · 10 = "+m*10+" N.","N");},
 function(){const x=pick([["El bus frena y tu cuerpo sigue hacia adelante. ¿Qué ley lo explica?","Primera: inercia"],["Un nadador empuja la pared hacia atrás y sale hacia adelante. ¿Qué ley lo explica?","Tercera: acción y reacción"],["Con la misma fuerza, un carrito vacío acelera más que uno lleno. ¿Qué ley lo explica?","Segunda: F = m·a"]]);return mgS("Reconocer la ley",x[0],x[1],["Primera: inercia","Segunda: F = m·a","Tercera: acción y reacción","Ley de la gravitación universal"],"Inercia: seguir como iba. F = m·a: fuerza, masa y aceleración. Acción y reacción: fuerzas en pareja.");}];

mgT("f5",10,"FI",3,"🎢","Trabajo, potencia y energía",`
f:W = F · d >> En física, trabajo es aplicar una fuerza y mover algo. Si no se mueve, no hay trabajo.
f:Ec = m·v²/2 >> La energía cinética es la del movimiento. Si duplicas la velocidad, se multiplica por cuatro.
f:Ep = m·g·h >> La energía potencial es la que guardas por estar en alto.
e:🎢 ⬇️ 💨 >> En una montaña rusa, la altura se convierte en velocidad. Sin fricción, la suma no cambia.
f:P = W / t >> La potencia dice qué tan rápido haces el trabajo. Se mide en vatios.`,
"Un carrito baja sin fricción desde 5 m: m·10·5 = m·v²/2, la masa se cancela, v² = 100 y v = 10 m/s.");
MG_G.f5=[function(){const F=mgR(2,20)*5,d=mgR(2,12);return mgN("Trabajo","Empujas con "+F+" N una caja y la mueves "+d+" m. ¿Cuánto trabajo haces?",F*d,[F+d,F/d,F*d*2],"W = F·d = "+F+" · "+d+" = "+F*d+" J.","J");},
 function(){const m=mgR(1,6)*2,v=mgR(2,10);return mgN("Energía cinética","¿Cuál es la energía cinética de un cuerpo de "+m+" kg a "+v+" m/s?",m*v*v/2,[m*v,m*v*v,m*v/2],"Ec = "+m+"·"+v*v+"/2 = "+m*v*v/2+" J.","J");},
 function(){const m=mgR(2,15),h=mgR(2,12);return mgN("Energía potencial","¿Cuánta energía potencial tiene un cuerpo de "+m+" kg a "+h+" m de altura? (g = 10 m/s²)",m*h*10,[m*h,m*10,m*h*5],"Ep = "+m+"·10·"+h+" = "+m*h*10+" J.","J");},
 function(){const x=pick([[5,10],[20,20],[45,30],[80,40]]);return mgN("Conservación","Un carrito parte del reposo a "+x[0]+" m de altura y baja sin fricción. ¿Con qué velocidad llega abajo? (g = 10 m/s²)",x[1],[x[0]*10,x[1]/2,x[0]*2+1],"v² = 2·10·"+x[0]+" = "+x[1]*x[1]+". La raíz es "+x[1]+" m/s.","m/s");},
 function(){const P=mgR(2,12)*10,t=mgR(3,12);return mgN("Potencia","Una bomba hace "+P*t+" J de trabajo en "+t+" s. ¿Cuál es su potencia?",P,[P*t,P*t*t,P+t],"P = W/t = "+P*t+" ÷ "+t+" = "+P+" W.","W");}];

/* ================= QUÍMICA ================= */
mgT("q1",10,"QU",1,"⚛️","Átomo y tabla periódica",`
atomo:6 >> Todo está hecho de átomos. En el centro, protones y neutrones. Alrededor, electrones.
f:Z = protones¦A = protones + neutrones >> El número atómico cuenta protones y define el elemento. El número de masa suma protones y neutrones.
li:Filas: periodos¦Columnas: grupos >> En la tabla periódica, los elementos de una misma columna se comportan parecido.
e:🧂 💡 🎈 >> Tienen los mismos electrones en el último nivel. Esos electrones de valencia deciden con quién se unen.
vs:IZQUIERDA: metales, pierden electrones¦DERECHA: no metales, ganan >> Los metales tienden a perder electrones. Los no metales, a ganarlos.`,
"El sodio tiene Z = 11 y A = 23: 11 protones, 11 electrones si es neutro y 23 − 11 = 12 neutrones.",`
¿Qué partícula define de qué elemento es un átomo?|El protón|El neutrón|El electrón|El fotón|El número de protones es el número atómico. Si cambia, cambia el elemento.
Los isótopos de un elemento se diferencian en…|sus neutrones|sus protones|su símbolo|su grupo|Mismo número de protones, distinto de neutrones. Ejemplo: carbono 12 y carbono 14.
Los elementos de un mismo grupo tienen iguales…|electrones de valencia|neutrones|masas|protones|Por eso reaccionan de forma parecida.
¿Qué le pasa a un átomo que pierde un electrón?|Queda con carga positiva|Queda con carga negativa|Cambia de elemento|Pierde su núcleo|Le quedan más protones que electrones: es un catión.
¿Cuál es un gas noble?|Neón|Oxígeno|Cloro|Sodio|Los gases nobles tienen su último nivel completo y casi no reaccionan.
En un periodo, de izquierda a derecha la electronegatividad…|aumenta|disminuye|no cambia|se vuelve cero|Los no metales atraen con más fuerza los electrones. El flúor es el más electronegativo.`);
MG_G.q1=[function(){const E=pick([["sodio",11,23],["oxígeno",8,16],["aluminio",13,27],["cloro",17,35],["calcio",20,40],["hierro",26,56],["flúor",9,19]]);return Math.random()<.6?mgN("Neutrones","El "+E[0]+" tiene Z = "+E[1]+" y A = "+E[2]+". ¿Cuántos neutrones tiene?",E[2]-E[1],[E[1],E[2],E[1]+E[2]],"A − Z = "+E[2]+" − "+E[1]+" = "+(E[2]-E[1])+"."):mgN("Electrones","Un átomo neutro de "+E[0]+" (Z = "+E[1]+", A = "+E[2]+"), ¿cuántos electrones tiene?",E[1],[E[2],E[2]-E[1]===E[1]?E[1]+2:E[2]-E[1],E[1]+1],"Si es neutro, tiene tantos electrones como protones: "+E[1]+".");}];

mgT("q2",10,"QU",2,"🔗","Enlaces y nomenclatura",`
e:🧂 ⚡ >> Los átomos se unen para completar su último nivel. Hay tres formas principales.
vs:IÓNICO: uno da electrones y otro recibe¦COVALENTE: los comparten >> En el iónico, un metal regala electrones a un no metal. En el covalente, dos no metales los comparten.
e:🥄 🔌 >> En el metálico, los electrones se mueven libres. Por eso los metales conducen la electricidad.
li:Óxido: metal + oxígeno¦Ácido: empieza por H¦Hidróxido: tiene OH¦Sal: metal + no metal >> Para nombrar, reconoce la familia: óxidos, ácidos, hidróxidos y sales.
f:Al³⁺ y O²⁻ → Al₂O₃ >> Para escribir la fórmula, cruza las cargas: así todo queda neutro.`,
"Calcio (2+) y cloro (1−): hacen falta dos cloros por cada calcio. Fórmula: CaCl₂, cloruro de calcio.",`
¿Qué enlace hay en la sal de cocina, NaCl?|Iónico|Covalente|Metálico|De hidrógeno|El sodio (metal) le da un electrón al cloro (no metal).
¿Qué enlace hay entre los átomos del agua, H₂O?|Covalente|Iónico|Metálico|Nuclear|Hidrógeno y oxígeno son no metales: comparten electrones.
¿Cuál es un hidróxido?|NaOH|HCl|CO₂|NaCl|Los hidróxidos llevan el grupo OH.
¿Cómo se llama el HCl disuelto en agua?|Ácido clorhídrico|Cloruro de sodio|Hidróxido de cloro|Óxido de cloro|Hidrógeno con un no metal, disuelto en agua: ácido … hídrico.
¿Cuál es la fórmula del óxido de calcio?|CaO|Ca₂O|CaO₂|Ca(OH)₂|Calcio 2+ y oxígeno 2−: basta uno de cada uno.
¿Por qué los metales conducen la electricidad?|Tienen electrones que se mueven libres|Sus protones pasan de un átomo a otro|Sus átomos comparten electrones fijos|Tienen el último nivel completo|En el enlace metálico los electrones no pertenecen a un solo átomo.
Aluminio (3+) y cloro (1−) forman…|AlCl₃|Al₃Cl|AlCl|Al₂Cl₃|Hacen falta tres cloros para compensar la carga 3+.
¿Qué nombre tiene el CO₂?|Dióxido de carbono|Oxígeno molecular|Vapor de helio|Nitrógeno líquido|«Di» indica dos oxígenos.`);

mgT("q3",10,"QU",2,"⚖️","Reacciones y balanceo",`
e:🪵 🔥 💨 >> En una reacción, unas sustancias se convierten en otras. Los átomos no desaparecen: se reorganizan.
f:Reactivos → Productos >> A la izquierda, lo que tienes. A la derecha, lo que se forma.
f:2H₂ + O₂ → 2H₂O >> Debe haber los mismos átomos en los dos lados. Eso es balancear.
li:1. Cuenta cada átomo¦2. Pon números adelante¦3. Nunca cambies los pequeños >> Solo puedes poner números adelante. Si cambias los pequeños, cambias la sustancia.
li:Síntesis: A + B → AB¦Descomposición: AB → A + B¦Combustión: con O₂¦Ácido + base → sal + agua >> Hay varios tipos: unir, separar, quemar o neutralizar.`,
"CH₄ + O₂ → CO₂ + H₂O. El carbono está bien. Hay 4 hidrógenos: 2 H₂O. Ahora hay 4 oxígenos a la derecha: 2 O₂. Queda CH₄ + 2O₂ → CO₂ + 2H₂O.",`
¿Qué ley obliga a balancear las ecuaciones?|La conservación de la masa|La conservación del volumen|La ley de acción y reacción|La ley de la gravedad|Lavoisier: la materia no se crea ni se destruye, se transforma.
¿Qué número va delante del O₂? 2H₂ + ? O₂ → 2H₂O|1|2|3|4|A la derecha hay 2 oxígenos, y un O₂ ya trae dos.
¿Qué número va delante del H₂? N₂ + ? H₂ → 2NH₃|3|2|6|1|2 NH₃ tienen 6 hidrógenos, y son 3 parejas H₂.
¿Qué tipo de reacción es CaCO₃ → CaO + CO₂?|Descomposición|Síntesis|Combustión|Neutralización|De una sustancia salen dos.
¿Qué tipo de reacción es HCl + NaOH → NaCl + H₂O?|Neutralización|Combustión|Síntesis|Descomposición|Un ácido y una base forman sal y agua.
Al quemar un hidrocarburo por completo se forman…|CO₂ y agua|oxígeno y carbono|solo humo|hidrógeno y sal|La combustión completa da dióxido de carbono y agua.
¿Qué NO se puede hacer al balancear?|Cambiar los subíndices|Poner coeficientes|Contar átomos|Empezar por los metales|H₂O y H₂O₂ son sustancias distintas: agua y agua oxigenada.
¿Cuál está balanceada?|2Na + Cl₂ → 2NaCl|Na + Cl₂ → NaCl|Na + Cl₂ → 2NaCl|2Na + Cl₂ → NaCl|Dos sodios y dos cloros en cada lado.
¿Cuál es señal de que hubo cambio químico?|Se forma un gas y cambia el color|El hielo pasa a agua líquida|El papel se corta en tiras|El azúcar se muele en polvo|Derretir, cortar y moler son cambios físicos: sigue siendo la misma sustancia.`);

mgT("q4",10,"QU",3,"🧪","Mol y estequiometría",`
e:🥚 🥚 📦 >> Una docena son 12. Los químicos usan otra «docena» gigante: el mol.
f:1 mol = 6,02 × 10²³ partículas >> Un mol son 602 mil trillones de partículas. Es el número de Avogadro.
f:H₂O: 1 + 1 + 16 = 18 g/mol >> La masa molar se calcula sumando las masas de la tabla periódica.
f:moles = gramos / masa molar >> Para pasar de gramos a moles, divide entre la masa molar.
e:🍞 🧀 🥪 >> La ecuación balanceada es una receta: dice cuántos moles de cada cosa necesitas.`,
"¿Cuánta agua sale de 4 mol de H₂ en 2H₂ + O₂ → 2H₂O? La receta dice 2 a 2, entonces salen 4 mol: 4 · 18 = 72 g.",`
¿Qué es un mol?|Una cantidad fija de partículas|Un gramo de cualquier cosa|Una molécula grande|Un tipo de átomo|Son 6,02 × 10²³ partículas, sin importar la sustancia.
El reactivo límite es el que…|se acaba primero|sobra|pesa más|reacciona más lento|Cuando se termina, la reacción para. Como el pan en los sándwiches.
Si necesitas 2 panes por sándwich y tienes 10 panes y 8 quesos, ¿qué limita?|El pan|El queso|Los dos|Ninguno|10 panes alcanzan para 5 sándwiches; hay queso para 8.`);
const MG_MM=[["agua (H₂O)",18],["dióxido de carbono (CO₂)",44],["amoniaco (NH₃)",17],["sal (NaCl)",58.5],["metano (CH₄)",16],["oxígeno (O₂)",32]];
MG_G.q4=[function(){const s=pick(MG_MM),n=mgR(2,6);return mgN("Gramos a moles","¿Cuántos moles hay en "+String(s[1]*n).replace(".",",")+" g de "+s[0]+"? (masa molar "+String(s[1]).replace(".",",")+" g/mol)",n,[s[1]*n*s[1],n+1,s[1]],"Se divide entre la masa molar: da "+n+" mol.","mol");},
 function(){const s=pick(MG_MM),n=mgR(2,6);return mgN("Moles a gramos","¿Cuánto pesan "+n+" mol de "+s[0]+"? (masa molar "+String(s[1]).replace(".",",")+" g/mol)",s[1]*n,[s[1]/n,s[1]+n,s[1]],"Se multiplica: "+n+" × "+String(s[1]).replace(".",",")+".","g");},
 function(){const n=mgR(2,9);return mgN("Proporciones","En N₂ + 3H₂ → 2NH₃, ¿cuántos moles de NH₃ se forman con "+n+" mol de N₂ y suficiente H₂?",2*n,[n,3*n,2*n+3],"Por cada N₂ salen 2 NH₃: "+n+" × 2 = "+2*n+".","mol");},
 function(){const n=mgR(2,8);return mgN("Proporciones","En CH₄ + 2O₂ → CO₂ + 2H₂O, ¿cuántos moles de O₂ se necesitan para quemar "+n+" mol de CH₄?",2*n,[n,n/2,4*n],"Por cada CH₄ hacen falta 2 O₂: "+2*n+" mol.","mol");}];

/* ================= BIOLOGÍA ================= */
mgT("b1",10,"BI",1,"🧫","Célula y división celular",`
e:🧫 🔬 >> Tu cuerpo tiene billones de células. Cada una es una pequeña fábrica.
li:Núcleo: guarda el ADN¦Mitocondria: da energía¦Ribosoma: hace proteínas¦Membrana: controla el paso >> En esa fábrica, el núcleo dirige, la mitocondria da energía y el ribosoma fabrica proteínas.
vs:ANIMAL: sin pared¦VEGETAL: pared, cloroplastos y gran vacuola >> Las plantas tienen además pared celular y cloroplastos para hacer su alimento.
vs:MITOSIS: 2 células iguales¦MEIOSIS: 4 células con la mitad >> Hay dos formas de dividirse. La mitosis copia. La meiosis hace óvulos y espermatozoides con la mitad de los cromosomas.
f:23 + 23 = 46 >> Así, al unirse dos células de 23 cromosomas, el bebé vuelve a tener 46.`,
"Te raspas la rodilla: la piel se repara con mitosis, porque necesitas células iguales a las que perdiste.",`
¿Qué parte de la célula produce la mayor parte de la energía?|La mitocondria|El núcleo|El ribosoma|La vacuola|Usa oxígeno y glucosa para producir ATP.
¿Qué tiene una célula vegetal y no una animal?|Cloroplastos y pared celular|Núcleo y membrana celular|Mitocondrias y ribosomas|Citoplasma y ADN en el núcleo|Con los cloroplastos hace fotosíntesis; la pared le da forma.
¿Para qué sirve la mitosis?|Crecer y reparar tejidos|Formar óvulos y espermatozoides|Producir energía en forma de ATP|Reducir los cromosomas a la mitad|Produce células iguales a la original.
Una célula humana de 46 cromosomas hace meiosis. ¿Cuántos tiene cada célula final?|23|46|92|12|La meiosis reduce a la mitad.
¿Dónde se fabrican las proteínas?|En los ribosomas|En la vacuola|En la membrana|En la pared|Los ribosomas leen el ARN mensajero y unen aminoácidos.
¿Cuál es procariota?|Una bacteria|Un hongo|Una neurona|Una hoja|Las bacterias no tienen un núcleo rodeado de membrana.
¿Qué controla lo que entra y sale de la célula?|La membrana|El ADN|El citoplasma|El cloroplasto|Es una barrera que escoge qué deja pasar.
¿Qué pasa en la fotosíntesis?|Con luz, CO₂ y agua se forma glucosa y oxígeno|Con glucosa y oxígeno se forma CO₂ y agua|Con luz y oxígeno se forman CO₂ y proteínas|Con nitrógeno y agua se forma glucosa y ADN|La respiración hace lo contrario: usa glucosa y oxígeno.`);
mgT("b2",10,"BI",2,"🧬","Genética y evolución",`
e:🧬 👨‍👩‍👧 >> El ADN es un manual de instrucciones. Cada instrucción es un gen, y recibes una copia de cada padre.
vs:DOMINANTE: A, se nota con una copia¦RECESIVO: a, necesita dos >> Un gen dominante se nota aunque haya una sola copia. El recesivo necesita dos.
li:Aa × Aa¦AA  Aa  Aa  aa¦75 % dominante, 25 % recesivo >> El cuadro de Punnett muestra las combinaciones posibles de los hijos.
e:🐦 🏝️ ⏳ >> En una población siempre hay diferencias. Los que mejor se adaptan dejan más hijos. Eso es selección natural.
e:🦠 💊 >> Lo vemos hoy: si usas mal un antibiótico, sobreviven las bacterias resistentes.`,
"Padre Aa y madre aa: salen Aa, Aa, aa, aa. La mitad muestra el rasgo dominante y la mitad el recesivo.",`
En Aa × Aa, ¿qué parte de los hijos muestra el rasgo recesivo?|25 %|50 %|75 %|0 %|Solo aa: uno de cuatro.
En AA × aa, ¿qué parte de los hijos muestra el rasgo dominante?|100 %|50 %|75 %|25 %|Todos son Aa.
¿Qué es el genotipo?|Los genes que tiene un individuo|Lo que se ve por fuera|El número de células|El tipo de sangre solamente|Lo que se ve es el fenotipo.
¿Qué idea explica la selección natural?|Los mejor adaptados dejan más descendencia|Los individuos cambian porque lo desean|Todos los hijos son iguales|Gana siempre el más grande|La población cambia porque unos se reproducen más que otros.
¿Por qué aparecen bacterias resistentes?|El antibiótico mata a las demás y ellas se multiplican|El antibiótico les enseña a defenderse poco a poco|El cuerpo se acostumbra y deja de atacarlas|El antibiótico se convierte en alimento para ellas|Las resistentes ya existían por mutación; el antibiótico las selecciona.
Dos padres de ojos cafés tienen un hijo de ojos claros. ¿Qué lo explica mejor?|Los dos tienen un gen recesivo oculto|Los dos tienen dos genes dominantes|El gen dominante se gastó en el padre|El ambiente cambió los genes del hijo|Ambos son Aa. (Simplificado: en la realidad intervienen varios genes.)
¿Qué es una mutación?|Un cambio en el ADN|Una enfermedad siempre grave|Un tipo de célula|Un órgano nuevo|Puede ser dañina, neutra o útil.
¿Qué evidencia apoya la evolución?|Fósiles y semejanzas en el ADN|Los horóscopos|El tamaño de las ciudades|La forma de las nubes|También los órganos parecidos entre especies.`);
mgT("b3",10,"BI",3,"🌿","Ecosistemas y ambiente",`
e:☀️ 🌿 🐛 🐦 >> La energía entra por el sol. Las plantas la atrapan y de ahí pasa a los demás.
bar:100,10,1|Plantas,Herbív.,Carnív. >> En cada paso se pierde cerca del 90 por ciento. Por eso hay pocos depredadores.
li:Mutualismo: ganan los dos¦Parasitismo: uno gana y otro pierde¦Comensalismo: uno gana y al otro no le importa¦Competencia: los dos pierden >> Los seres vivos se relacionan de varias formas: se ayudan, se aprovechan o compiten.
e:🏭 🚗 🌡️ >> Al quemar combustibles soltamos CO2, que retiene calor. Es el efecto invernadero reforzado.
e:🇨🇴 🌺 🐸 >> Colombia es uno de los países con más especies del mundo. Cuidar los páramos es cuidar el agua.`,
"Si desaparecen las ranas de un humedal, aumentan los mosquitos que ellas comían y disminuyen las garzas que comían ranas.",`
¿Quiénes son los productores?|Las plantas y las algas|Los hongos y las bacterias|Los animales herbívoros|Los animales carnívoros|Fabrican su alimento con la luz del sol.
Una abeja toma néctar y poliniza la flor. ¿Qué relación es?|Mutualismo|Parasitismo|Competencia|Depredación|Las dos ganan.
¿Por qué hay menos águilas que ratones?|Se pierde energía en cada nivel|Las águilas son más grandes que el cielo|Los ratones son más listos|Las águilas no se reproducen|Solo cerca del 10 % de la energía pasa al siguiente nivel.
¿Qué hacen los descomponedores?|Devuelven nutrientes al suelo|Producen oxígeno con la luz|Cazan a los herbívoros|Transforman la luz en azúcar|Hongos y bacterias reciclan la materia.
¿Por qué son importantes los páramos en Colombia?|Regulan y guardan el agua|Tienen playas|Son zonas industriales|No tienen vida|De ellos nace gran parte del agua que toman las ciudades.
¿Qué gas aumenta al quemar combustibles fósiles?|Dióxido de carbono|Oxígeno molecular|Vapor de helio|Nitrógeno líquido|Retiene calor y refuerza el efecto invernadero.
Una garrapata en un perro es un ejemplo de…|parasitismo|mutualismo|comensalismo|cooperación|La garrapata gana y el perro se perjudica.
Llega una especie invasora sin depredadores. ¿Qué es lo más probable?|Crece mucho y desplaza a las nativas|Convive sin cambiar nada del ecosistema|Desaparece por no conocer el lugar|Aumenta la cantidad de especies nativas|Como el pez león en el Caribe.`);

/* ================= FILOSOFÍA ================= */
mgT("p1",10,"FL",1,"🌅","Del mito al logos: los presocráticos",`
e:⚡ 🌊 🏛️ >> Los griegos explicaban el rayo con Zeus y el mar con Poseidón. Eso es el mito.
t:¿Y si hay otra explicación? >> Hace unos 2600 años, algunos empezaron a buscar razones en la naturaleza. Nació el logos.
li:Tales: el agua¦Anaxímenes: el aire¦Heráclito: el fuego y el cambio¦Pitágoras: los números >> Se preguntaron por el arjé: ¿de qué está hecho todo? Cada uno dio su respuesta.
vs:HERÁCLITO: todo cambia¦PARMÉNIDES: el ser no cambia >> Heráclito decía que nadie se baña dos veces en el mismo río. Parménides, que el cambio es apariencia.
e:⚛️ 💡 >> Y Demócrito imaginó átomos, 2000 años antes de los laboratorios.`,
"Mito: llueve porque un dios está triste. Logos: llueve porque el agua se evapora, se enfría y cae. La diferencia es que el logos se puede discutir y revisar.",`
¿Qué cambia en el paso del mito al logos?|Se buscan razones que se puedan discutir|Se dejan de hacer preguntas sobre el origen|Se reemplazan unos dioses por otros nuevos|Se acepta lo que dicen los poetas antiguos|El logos explica con argumentos, no solo con relatos.
¿Qué es el arjé?|El principio de todas las cosas|El consejo que gobernaba Atenas|La virtud de los ciudadanos|El templo del dios Apolo|Los presocráticos buscaban de qué está hecho todo.
Para Tales de Mileto, el arjé era…|el agua|el fuego|el número|el átomo|Vio que el agua está en todo lo vivo.
«Nadie se baña dos veces en el mismo río» expresa que…|todo está cambiando|el agua es sucia|los ríos son peligrosos|nada cambia|Es la idea central de Heráclito.
¿Quién propuso que todo está hecho de átomos?|Demócrito|Parménides|Sócrates|Homero|Átomo significa «que no se puede dividir».
Para los pitagóricos, la clave del universo eran…|los números|los dioses|las palabras|los sueños|Encontraron proporciones hasta en la música.
¿Cuál es una explicación mítica?|Truena porque Zeus está furioso|Truena porque el rayo calienta el aire|Truena por una descarga eléctrica|Truena por el choque de nubes cargadas|Acude a la voluntad de un dios.
¿Quién sostuvo que el cambio es solo apariencia?|Parménides|Heráclito|Tales|Demócrito|Para él, el ser es único e inmóvil, y los sentidos engañan.`);
mgT("p2",10,"FL",1,"🦉","Sócrates, Platón y Aristóteles",`
p:socrates >> Sócrates no escribió nada. Caminaba por Atenas haciendo preguntas. «Solo sé que nada sé».
e:❓ 💬 💡 >> Su método, la mayéutica, ayuda a que tú mismo descubras la respuesta, pregunta tras pregunta.
e:🕳️ 🔥 👥 >> Platón, su alumno, contó la caverna: vemos sombras y creemos que son la realidad.
vs:PLATÓN: la verdad está en las Ideas¦ARISTÓTELES: la verdad está en las cosas >> Para Platón, lo verdadero está en el mundo de las Ideas. Aristóteles prefirió observar este mundo.
f:Virtud = punto medio >> Aristóteles decía que la virtud está en el medio: ni cobarde ni temerario, valiente.`,
"Entre ser tacaño y botar la plata, la virtud para Aristóteles es la generosidad: el justo medio.",`
¿En qué consiste la mayéutica?|Preguntar para que el otro descubra la respuesta|Dar discursos largos hasta convencer al otro|Memorizar los textos de los sabios antiguos|Observar la naturaleza y anotar los cambios|Sócrates la comparaba con el oficio de partera: ayudar a dar a luz ideas.
¿Qué representan las sombras en la caverna de Platón?|Las apariencias que confundimos con la realidad|Las Ideas perfectas que conoce el filósofo|Los recuerdos de una vida anterior|Los miedos que nos impiden ser felices|Quien sale de la caverna conoce la verdad.
¿Dónde está la verdadera realidad según Platón?|En el mundo de las Ideas|En lo que perciben los sentidos|En las leyes de la ciudad|En la opinión de la mayoría|Lo que vemos son copias imperfectas de las Ideas.
¿Qué es la virtud para Aristóteles?|El justo medio entre dos extremos|La obediencia total a las leyes|La ausencia de todo placer|El conocimiento de las Ideas|La valentía está entre la cobardía y la temeridad.
«Solo sé que nada sé» significa…|reconocer lo que ignoras para aprender|que Sócrates no era inteligente|que no vale la pena estudiar|que nadie dice la verdad|Reconocer la ignorancia es el comienzo de la sabiduría.
¿Qué fundó Platón?|La Academia|El Liceo|El Partenón|El Coliseo|El Liceo lo fundó Aristóteles.
¿Por qué condenaron a Sócrates?|Lo acusaron de corromper a los jóvenes y de impiedad|Lo acusaron de robar el tesoro de la ciudad de Atenas|Perdió una batalla decisiva contra Esparta|Intentó tomar el poder con ayuda de sus alumnos|Aceptó la condena y bebió la cicuta.
¿En qué se aparta Aristóteles de Platón?|Parte de observar el mundo sensible|Niega que sea posible conocer algo|Pone la verdad en un mundo aparte|Rechaza el estudio de la ética|Para él, la forma está en las cosas mismas.`);
mgT("p3",10,"FL",2,"⚖️","Ética: ¿qué está bien?",`
e:🚋 🤔 >> Un tranvía va hacia cinco personas. Puedes desviarlo, pero hay una en la otra vía. ¿Qué haces?
vs:UTILITARISMO: lo que da más bienestar¦KANT: lo que es un deber >> Hay dos grandes respuestas: mirar las consecuencias o mirar el deber.
f:¿Y si todos lo hicieran? >> Kant propone una prueba: haz solo lo que quisieras que hiciera todo el mundo.
t:Nunca uses a alguien solo como un medio >> También dice que las personas valen por sí mismas. No son herramientas.
vs:MORAL: las normas que seguimos¦ÉTICA: pensar si son correctas >> La moral son las costumbres. La ética es preguntarse si están bien.`,
"Mentir en un examen: el utilitarista pregunta a quién daña o beneficia; Kant pregunta qué pasaría si todos mintieran: nadie creería en los exámenes.",`
¿Qué mira el utilitarismo para decir si algo es bueno?|Sus consecuencias para el bienestar de todos|La intención, sin importar el resultado|Lo que dice la ley|La opinión del más fuerte|Bentham y Mill: el mayor bien para el mayor número.
¿Qué pide el imperativo categórico de Kant?|Actuar como quisieras que todos actuaran|Actuar según lo que dé más placer|Actuar como lo hace la mayoría|Actuar según las consecuencias|La acción debe poder convertirse en ley para todos.
¿Cuál es la diferencia entre ética y moral?|La ética reflexiona sobre las normas morales|La moral reflexiona sobre las normas éticas|La ética es privada y la moral es de los jueces|No hay diferencia: significan exactamente lo mismo|La moral son las normas; la ética las examina.
«No importa el daño a uno si ganan miles.» ¿Qué postura es?|Utilitarista|Kantiana|Aristotélica|Escéptica|Solo cuenta la suma de bienestar. Kant se opondría.
Prometer algo sabiendo que no lo vas a cumplir está mal para Kant porque…|si todos lo hicieran, prometer no tendría sentido|la otra persona podría enterarse y enojarse|las consecuencias serían peores que el beneficio|las leyes castigan a quien no cumple su palabra|La mentira no se puede convertir en ley universal.
Para Epicuro, la felicidad está en…|los placeres sencillos y la calma|los lujos y la fama en la ciudad|el poder sobre los demás|el cumplimiento estricto del deber|Vivir sin dolor ni miedo, con amigos.
¿Qué es un dilema moral?|Un conflicto entre valores donde toda opción tiene un costo|Una situación en la que la ley dice exactamente qué hacer|Una discusión entre dos personas que no se entienden|Una decisión fácil que la mayoría toma mal|Como el del tranvía: no hay salida perfecta.
¿Quién dijo que la virtud se logra con el hábito?|Aristóteles|Kant|Epicuro|Marx|Nos hacemos justos practicando actos justos.`);
mgT("p4",10,"FL",3,"🧠","¿Cómo conocemos?",`
e:👀 🥢 💧 >> Un palito en el agua se ve doblado. ¿Puedes confiar en tus sentidos?
p:descartes >> Descartes dudó de todo. Solo encontró algo seguro: si dudo, pienso. Pienso, luego existo.
vs:RACIONALISMO: la razón manda¦EMPIRISMO: la experiencia manda >> Los racionalistas confían en la razón. Los empiristas dicen que todo viene de la experiencia.
f:Mente = hoja en blanco (Locke) >> Para Locke nacemos con la mente en blanco, y la vida escribe en ella.
f:Kant: experiencia + razón >> Kant unió las dos: los sentidos traen el material y la mente lo organiza.`,
"«Todos los cuervos son negros» lo sabes por experiencia. «Un triángulo tiene tres lados» lo sabes con solo pensarlo.",`
¿Qué afirma el empirismo?|El conocimiento viene de la experiencia|El conocimiento nace con nosotros|El conocimiento verdadero no existe|El conocimiento sale solo de la razón|Locke y Hume son sus representantes.
¿Qué afirma el racionalismo?|La razón es la fuente principal del conocimiento|Los sentidos son la única fuente del conocimiento|Todo conocimiento es una opinión personal|El conocimiento depende de la costumbre|Descartes, Spinoza y Leibniz.
¿Para qué usó Descartes la duda?|Para encontrar algo seguro|Para burlarse de la ciencia|Para negar que existía|Para aprender idiomas|Su duda es un método, no un fin.
«Pienso, luego existo» quiere decir que…|si dudo, es seguro que existo|solo existen los inteligentes|pensar crea objetos|el cuerpo es lo principal|Para dudar hay que pensar, y para pensar hay que existir.
¿Qué quiso decir Locke con «hoja en blanco»?|Nacemos sin ideas y las adquirimos|Nacemos con ideas y las recordamos|Olvidamos lo que no escribimos|Pensamos mejor cuando escribimos|No hay ideas innatas.
¿Cómo une Kant las dos posturas?|La experiencia da el material y la mente lo ordena|La razón crea el mundo sin ayuda de los sentidos|Los sentidos bastan y la mente solo guarda datos|Demuestra que las dos posturas están equivocadas|«Pensamientos sin contenido son vacíos; intuiciones sin conceptos son ciegas» es su idea.
Un escéptico es quien…|duda de que se pueda conocer con certeza|cree que los sentidos nunca se equivocan|piensa que la ciencia lo explica todo|acepta lo que dice la tradición|La duda total es su punto de partida.
¿Cuál conocimiento NO depende de la experiencia?|Un triángulo tiene tres lados|El café recién hecho está caliente|En abril llueve mucho en Bogotá|Todos los cuervos que vi son negros|Es verdadero por definición: se conoce con la razón.`);
mgT("p5",10,"FL",3,"🕵️","Lógica y falacias",`
f:Premisa + Premisa → Conclusión >> Un argumento tiene premisas, que son las razones, y una conclusión.
li:Todos los humanos mueren¦Sócrates es humano¦Entonces Sócrates muere >> Si las premisas son verdaderas y la forma es correcta, la conclusión tiene que ser verdadera.
t:Falacia: parece bueno, pero engaña >> Una falacia es un argumento que convence, pero está mal construido.
li:Atacar a la persona¦Falso dilema¦Generalizar¦Todos lo hacen >> Las más comunes: atacar a la persona, dar solo dos opciones, generalizar o decir que todos lo hacen.
e:📱 🔍 >> Están en la publicidad, la política y las redes. Reconocerlas te hace más libre.`,
"«No le creas lo del clima, ni siquiera se peina»: ataca a la persona, no a su argumento. Es una falacia ad hominem.",`
«Si no estás conmigo, estás contra mí.» ¿Qué falacia es?|Falso dilema|Ataque a la persona|Generalización|Apelar a la mayoría|Presenta solo dos opciones cuando hay más.
«Mi vecino fumó toda la vida y está sano; fumar no hace daño.» ¿Qué falacia es?|Generalización apresurada|Falso dilema|Ataque a la persona|Apelar a la mayoría|Un solo caso no prueba una regla.
«Todo el mundo compra esta marca, así que es la mejor.» ¿Qué falacia es?|Apelar a la mayoría|Falso dilema|Ataque a la persona|Generalización|Que muchos lo hagan no lo hace mejor.
«¿Qué va a saber de economía, si perdió matemáticas?» ¿Qué falacia es?|Ataque a la persona|Falso dilema|Apelar a la mayoría|Causa falsa|No responde al argumento, sino a quien lo dice.
«Todos los peces nadan. El delfín nada. Entonces el delfín es un pez.» ¿Qué pasa?|La conclusión no se sigue de las premisas|Es un argumento válido y verdadero|La primera premisa es falsa|Presenta solo dos opciones posibles|Nadar no es exclusivo de los peces.
Si es verdad que «si llueve, el piso se moja» y llueve, entonces…|el piso se moja|no se sabe|el piso está seco|dejará de llover|Es una deducción válida (modus ponens).
Si «si llueve, el piso se moja» y el piso está mojado, entonces…|no se puede asegurar que llovió|llovió con toda seguridad|es seguro que no llovió|la primera frase es falsa|Alguien pudo regarlo. Afirmar el consecuente es un error.
«Desde que uso estas medias, ganamos. Las medias dan suerte.» ¿Qué falacia es?|Causa falsa|Falso dilema|Ataque a la persona|Apelar a la mayoría|Que algo pase después no significa que pase por eso.`);

/* ================= SOCIALES, POLÍTICA Y ECONOMÍA ================= */
mgT("s1",10,"SO",1,"🏛️","Estado y Constitución de 1991",`
e:🇨🇴 📜 >> Desde 1991 Colombia es un Estado social de derecho. Eso significa que hasta el gobierno obedece la ley.
li:Ejecutiva: gobierna (Presidencia)¦Legislativa: hace leyes (Congreso)¦Judicial: hace justicia (Cortes) >> El poder se divide en tres ramas para que nadie mande solo.
e:⚖️ 👀 >> Además hay órganos de control. La Procuraduría vigila a los funcionarios y la Contraloría, la plata pública.
f:Tutela: respuesta en 10 días >> La tutela protege tus derechos fundamentales. Un juez debe responder en máximo diez días hábiles.
e:🗳️ 🤝 >> Y la Constitución de 1991 reconoce que somos un país diverso, con muchas culturas y creencias.`,
"Un colegio no deja entrar a una estudiante por su peinado. Puede poner una tutela: están en juego la educación y el libre desarrollo de la personalidad.",`
¿Qué rama hace las leyes en Colombia?|La legislativa|La ejecutiva|La judicial|La Contraloría|El Congreso: Senado y Cámara de Representantes.
¿Quién revisa que las leyes respeten la Constitución?|La Corte Constitucional|El Consejo Nacional Electoral|La Presidencia de la República|La Contraloría General|Es la guardiana de la Constitución.
¿Para qué sirve la tutela?|Proteger derechos fundamentales|Cobrar deudas entre vecinos|Proponer una ley al Congreso|Sancionar a un funcionario|Es rápida: el juez tiene diez días hábiles.
¿Qué significa Estado de derecho?|Que todos, también el gobierno, obedecen la ley|Que el gobierno puede cambiar la ley cuando quiera|Que el Estado es dueño de todas las empresas|Que solo los jueces deben cumplir las leyes|Nadie está por encima de la ley.
¿Quién vigila cómo se gasta la plata pública?|La Contraloría|La Procuraduría|El Banco de la República|El Senado|La Procuraduría vigila la conducta de los funcionarios.
¿Por qué se separan los poderes?|Para que se controlen entre sí|Para que gobierne el más votado|Para que haya más empleos públicos|Para que las leyes salgan rápido|Montesquieu: el poder debe frenar al poder.
¿Qué cambió con la Constitución de 1991?|Reconoció la diversidad y creó la tutela|Volvió oficial la religión católica|Eliminó el Congreso y los partidos|Unió las tres ramas en una sola|La anterior, de 1886, era centralista y confesional.
¿Cada cuánto se elige presidente en Colombia?|Cada 4 años|Cada 2 años|Cada 6 años|Cada 8 años|Y desde 2015 no hay reelección.`);
mgT("s2",10,"SO",2,"🗳️","Participación y derechos humanos",`
e:🌍 🕊️ 1948 >> Después de la Segunda Guerra Mundial, los países firmaron la Declaración Universal de los Derechos Humanos.
li:Primera: vida, libertad, voto¦Segunda: salud, educación, trabajo¦Tercera: paz, ambiente sano >> Se habla de tres generaciones: los civiles y políticos, los sociales y económicos, y los colectivos.
li:Voto¦Referendo¦Plebiscito¦Consulta popular¦Cabildo abierto¦Revocatoria >> Votar no es la única forma de participar. La Constitución da varias más.
vs:TUTELA: derechos fundamentales¦DERECHO DE PETICIÓN: pedir información o respuesta >> Si necesitas que una entidad te responda, usa el derecho de petición.
e:📣 🧑‍🎓 >> En tu colegio también hay democracia: personero, consejo estudiantil y gobierno escolar.`,
"Los vecinos quieren discutir en público el arreglo de un parque con el concejo: sirve un cabildo abierto.",`
¿Qué mecanismo sirve para sacar a un alcalde que no cumple su programa?|La revocatoria del mandato|El plebiscito nacional|La acción de tutela|El cabildo abierto|Aplica a alcaldes y gobernadores.
¿Qué documento pide que una entidad te dé información?|El derecho de petición|La acción de tutela|El referendo derogatorio|La consulta popular|Las entidades deben responder en un plazo legal.
¿A qué generación pertenece el derecho a un ambiente sano?|Tercera|Primera|Segunda|Ninguna|Es colectivo: le pertenece a toda la comunidad.
¿Cuándo se proclamó la Declaración Universal de los Derechos Humanos?|1948|1991|1810|1918|La aprobó la ONU después de la Segunda Guerra Mundial.
¿Qué se vota en un referendo?|Aprobar o derogar una norma|Elegir alcalde|Un puesto en el Congreso|El presupuesto del colegio|El pueblo decide directamente sobre una norma.
¿Desde qué edad se vota en Colombia?|18 años|16 años|21 años|15 años|En elecciones ordinarias se vota con cédula de ciudadanía.
Que los derechos humanos sean universales significa que…|son de todas las personas|cambian según el país|se compran|son solo para ciudadanos|Se tienen por ser persona, sin distinción.
¿Quién representa a los estudiantes en la defensa de sus derechos en el colegio?|El personero estudiantil|El rector del colegio|El consejo de padres|El coordinador académico|Lo eligen los estudiantes cada año.`);
mgT("s3",10,"SO",2,"💸","Economía para la vida",`
e:🍅 📈 📉 >> Si hay poco tomate y mucha gente lo quiere, el precio sube. Es la oferta y la demanda.
f:Inflación = los precios suben >> Inflación es cuando casi todo sube de precio. Con la misma plata compras menos.
e:🏦 🪙 >> En Colombia, el Banco de la República controla la cantidad de dinero y las tasas de interés.
li:PIB: lo que produce el país¦Desempleo: quien busca y no encuentra¦Impuestos: plata de todos >> Tres palabras de las noticias: PIB, desempleo e impuestos.
f:Ingresos − gastos = ahorro >> Y en tu bolsillo es igual: si gastas más de lo que entra, te endeudas.`,
"Tu sueldo sube 5 % y la inflación es 9 %. Aunque ganas más pesos, puedes comprar menos: perdiste poder de compra.",`
Hay una helada y se daña la papa. ¿Qué pasa con su precio?|Sube, porque hay menos oferta|Baja, porque hay menos demanda|Baja, porque hay más oferta|Sigue igual, porque es la misma papa|Misma demanda y menos producto: precio más alto.
¿Qué es la inflación?|El aumento general de los precios|La subida del precio del dólar|El aumento de los impuestos|La falta de empleo en el país|Reduce lo que puedes comprar con la misma plata.
Los precios suben 10 % y tu sueldo sube 4 %. ¿Qué pasó?|Puedes comprar menos que antes|Puedes comprar más que antes|Puedes comprar lo mismo que antes|Ahorras el 6 % de tu sueldo|Tu sueldo no alcanzó a los precios.
¿Qué mide el PIB?|El valor de lo que produce un país|El dinero que ahorran las familias|La cantidad de personas con trabajo|Los impuestos que recoge el Estado|Producto interno bruto: bienes y servicios de un periodo.
¿Quién controla la inflación en Colombia?|El Banco de la República|El Ministerio de Trabajo|La Corte Constitucional|La Contraloría General|Usa sobre todo la tasa de interés.
¿Quién cuenta como desempleado?|Quien busca trabajo y no lo encuentra|Un bebé|Un pensionado|Quien estudia y no busca trabajo|Los que no buscan trabajo no hacen parte de esa cuenta.
Pagas solo el mínimo de una tarjeta de crédito. ¿Qué pasa?|La deuda crece por los intereses|La deuda se borra después de un año|La deuda queda igual hasta pagarla|El banco paga la otra parte|Los intereses se cobran sobre lo que falta.
¿Qué es exportar?|Vender productos a otro país|Comprar productos de otro país|Guardar dinero|Subir impuestos|Colombia exporta petróleo, carbón, café y flores.`);
mgT("s4",10,"SO",3,"🕊️","Colombia en el siglo XX y el conflicto",`
li2:1899 Guerra de los Mil Días¦1903 Panamá se separa¦1948 Bogotazo¦1958 Frente Nacional¦1991 Constitución¦2016 Acuerdo de paz >> El siglo veinte colombiano en seis fechas.
e:🕯️ 1948 >> El 9 de abril de 1948 asesinaron a Jorge Eliécer Gaitán. Estalló el Bogotazo y creció la Violencia entre liberales y conservadores.
f:Frente Nacional: 1958 – 1974 >> Los dos partidos se turnaron el poder. Bajó esa violencia, pero otros quedaron por fuera.
li:Tierra mal repartida¦Exclusión política¦Narcotráfico¦Abandono del Estado >> En los sesenta nacieron guerrillas. El conflicto tuvo muchas causas a la vez.
e:🕊️ 🤝 📜 >> En 2016 se firmó un acuerdo de paz con las FARC. Recordar a las víctimas ayuda a no repetir.`,
"Para entender un hecho, separa causas y detonante. Causas de la Violencia: rivalidad entre partidos y desigualdad. Detonante: el asesinato de Gaitán.",`
¿Qué hecho provocó el Bogotazo?|El asesinato de Jorge Eliécer Gaitán|La separación de Panamá de Colombia|La firma de la Constitución de 1991|El comienzo del Frente Nacional|Fue el 9 de abril de 1948.
¿Qué fue el Frente Nacional?|Un pacto entre liberales y conservadores para turnarse el poder|Una alianza de guerrillas que buscaba tomarse el poder|Un acuerdo con Estados Unidos para recuperar Panamá|Una ley que repartió la tierra entre los campesinos|Duró de 1958 a 1974.
¿Qué crítica se le hace al Frente Nacional?|Dejó por fuera a otras fuerzas políticas|Aumentó la guerra entre los dos partidos|Entregó Panamá a los Estados Unidos|Eliminó las elecciones para siempre|Quien no era liberal ni conservador casi no tenía espacio.
¿En qué año se separó Panamá?|1903|1948|1819|1991|Poco después de la Guerra de los Mil Días y con apoyo de Estados Unidos.
¿Con qué grupo se firmó el acuerdo de paz de 2016?|Las FARC|El ELN|El M-19|Los partidos tradicionales|El M-19 había dejado las armas en 1990.
¿Cuál es una causa de fondo del conflicto armado?|La desigualdad en la tierra|La independencia de España|La construcción del canal|La llegada del ferrocarril|Junto con la exclusión política y la ausencia del Estado.
¿Para qué sirve la memoria histórica?|Reconocer a las víctimas y evitar que se repita|Buscar venganza contra los responsables|Olvidar pronto para poder avanzar|Contar solo la versión de los vencedores|Conocer la verdad es una forma de reparar.
¿Qué diferencia hay entre causa y detonante?|La causa viene de antes; el detonante prende el hecho|El detonante viene de antes; la causa prende el hecho|La causa es una persona y el detonante es un lugar|Son dos palabras que significan lo mismo|Gaitán fue el detonante; la rivalidad ya existía.`);
mgT("s5",10,"SO",3,"🌐","Guerra Fría y globalización",`
vs:ESTADOS UNIDOS: capitalismo¦UNIÓN SOVIÉTICA: comunismo >> Después de 1945, dos potencias se disputaron el mundo sin pelear directamente. Eso fue la Guerra Fría.
e:☢️ 🚀 🌕 >> Compitieron con armas nucleares, espías y hasta con la carrera a la Luna.
li2:1949 OTAN¦1961 Muro de Berlín¦1962 Crisis de los misiles¦1969 Llegada a la Luna¦1989 Cae el Muro¦1991 Fin de la URSS >> Estas son sus fechas claves.
e:📱 🚢 🌍 >> Al terminar, el mundo se conectó más. Un celular se diseña en un país, se arma en otro y se vende en todos: globalización.
vs:VENTAJAS: comercio, información, cultura¦RIESGOS: desigualdad, dependencia, contaminación >> La globalización acerca, pero no reparte igual.`,
"En Vietnam o Corea pelearon países pequeños apoyados por las potencias: así se enfrentaban sin una guerra directa.",`
¿Por qué se llamó Guerra Fría?|Las potencias no se enfrentaron directamente|Los combates ocurrieron en países muy fríos|Los dos bloques firmaron la paz enseguida|No se usó propaganda ni espionaje|Usaron propaganda, espionaje y guerras en otros países.
¿Qué sistema económico defendía la Unión Soviética?|El comunismo|El capitalismo|El feudalismo|El mercantilismo|Propiedad estatal y economía planificada.
¿Qué simbolizó la caída del Muro de Berlín en 1989?|El fin de la división entre los dos bloques|El comienzo de la Segunda Guerra Mundial|El triunfo de la Unión Soviética en Europa|La creación de las Naciones Unidas|Dos años después se disolvió la URSS.
¿Qué ocurrió en 1962 en Cuba?|La crisis de los misiles|La independencia|La llegada a la Luna|La caída del Muro|El mundo estuvo muy cerca de una guerra nuclear.
¿Qué es la globalización?|La conexión creciente entre países|La unión de todos los países en uno|El aislamiento de las economías|El uso de una moneda única|Economía, información y cultura cruzan fronteras.
¿Cuál es un riesgo de la globalización?|Que la industria local no pueda competir|Que lleguen noticias de otros países|Que se conozcan otras culturas|Que haya más productos para escoger|Por eso se debate cómo proteger lo local.
¿Qué era la OTAN?|Una alianza militar de Occidente|Una alianza militar soviética|Una organización de comercio|Un tratado contra las armas|La respuesta soviética fue el Pacto de Varsovia.
Una marca fabrica en un país donde los sueldos son muy bajos. ¿Qué debate abre?|Empleo frente a condiciones laborales justas|Idioma local frente a idiomas extranjeros|Precio del petróleo frente al del carbón|Tamaño del país frente a su población|Genera trabajo, pero puede aprovecharse de la necesidad.`);

/* ================= LENGUAJE ================= */
mgT("l1",10,"LE",1,"🏰","Literatura española: del Cid al Quijote",`
e:🏰 ⚔️ 📜 >> En la Edad Media, los juglares contaban hazañas de memoria. Así llegó el Cantar de mio Cid.
li2:1200 Mio Cid¦1335 El conde Lucanor¦1499 La Celestina¦1554 El Lazarillo¦1605 El Quijote >> Cinco obras para seguir el camino.
e:👦 🍞 🤥 >> El Lazarillo creó la picaresca: un niño pobre cuenta, en primera persona, cómo sobrevive con astucia.
p:quijote >> En 1605, Cervantes publicó el Quijote: un hombre leyó tantas novelas que quiso ser caballero.
vs:GÓNGORA: belleza y palabras raras¦QUEVEDO: ideas agudas y burla >> En el Barroco, dos poetas se detestaban: Góngora y Quevedo. Dos estilos, un mismo Siglo de Oro.`,
"Don Quijote ve gigantes donde Sancho ve molinos. La novela enfrenta el idealismo de uno con el realismo del otro.",`
¿Qué narra el Cantar de mio Cid?|Las hazañas de un caballero desterrado|La vida de un niño pobre y astuto|Un amor secreto con final trágico|El viaje de un hombre que se cree caballero|Rodrigo Díaz de Vivar recupera su honor.
¿Qué caracteriza la novela picaresca?|Un protagonista pobre que cuenta su vida|Un caballero que rescata a su dama|Un narrador que lo sabe todo de todos|Un pastor que canta sus amores|El Lazarillo de Tormes, de autor anónimo, la inauguró.
¿Qué quería burlar Cervantes con el Quijote?|Las novelas de caballerías|Los cantares de gesta franceses|Los libros de la picaresca|Las comedias del teatro griego|Terminó creando la primera novela moderna.
¿Qué representan don Quijote y Sancho?|El idealismo y el realismo|La riqueza y la pobreza|El bien y el mal|La juventud y la vejez|Y durante la novela cada uno se contagia del otro.
¿Quién escribió «La vida es sueño»?|Calderón de la Barca|Quevedo|Cervantes|Fernando de Rojas|Segismundo se pregunta qué es real y qué es sueño.
¿A qué estilo pertenece Quevedo?|Conceptismo|Culteranismo|Romanticismo|Realismo|Juega con las ideas y los dobles sentidos.
¿Qué personaje ayuda a unir a Calisto y Melibea?|La Celestina|Dulcinea|Sancho|Doña Jimena|Es una vieja astuta que hace de intermediaria.
¿Cómo se transmitían los cantares de gesta?|De forma oral, por los juglares|En libros impresos y baratos|En obras de teatro de la corte|En cartas entre caballeros|La imprenta llegó a España hacia 1472.`);
mgT("l2",10,"LE",2,"🗣️","El texto argumentativo",`
t:Tesis: la idea que defiendes >> Argumentar es defender una idea con razones. Esa idea se llama tesis.
li:Datos¦Ejemplos¦Autoridad¦Causa y consecuencia¦Analogía >> Las razones pueden ser datos, ejemplos, expertos, causas o comparaciones.
f:Tesis → Argumentos → Conclusión >> La estructura es simple: presentas la tesis, la sostienes y cierras.
e:🙋 🛡️ >> Un buen texto también responde a quien piensa distinto. Eso se llama contraargumento.
li:Además: suma¦Sin embargo: opone¦Por lo tanto: concluye¦Porque: explica >> Los conectores guían al lector. Cada uno cumple una función.`,
"Tesis: el colegio debería empezar más tarde. Argumento con datos: los adolescentes necesitan entre 8 y 10 horas de sueño. Contraargumento: «se pierde tiempo», pero se rinde más despierto.",`
¿Qué es la tesis de un texto?|La idea que el autor defiende|El resumen de cada párrafo|El ejemplo más importante|La pregunta que cierra el texto|Todo lo demás existe para apoyarla.
«Según la OMS, dormir poco afecta la memoria.» ¿Qué tipo de argumento es?|De autoridad|Por analogía|Por ejemplo personal|Una falacia|Se apoya en una fuente experta.
«Una ciudad sin parques es como una casa sin ventanas.» ¿Qué tipo de argumento es?|Por analogía|De datos|De autoridad|De causa|Compara dos cosas para explicar una.
¿Qué conector indica oposición?|Sin embargo|Además|Por lo tanto|Porque|Presenta una idea que contrasta con la anterior.
¿Qué conector introduce una conclusión?|Por lo tanto|Aunque|También|Por ejemplo|Anuncia lo que se deduce de lo dicho.
¿Para qué sirve un contraargumento?|Responder a una objeción|Repetir la tesis otra vez|Presentar otro tema distinto|Citar a un experto conocido|Muestra que consideraste otra postura.
¿Cuál es una tesis y no un dato?|El uso del celular en clase debería regularse|El 80 % de los estudiantes tiene celular|El celular se inventó en 1973|Mi celular es negro|Es una opinión que se puede discutir y defender.
¿Cuál es el propósito del texto argumentativo?|Convencer|Entretener con una historia|Dar instrucciones|Describir un paisaje|Busca que el lector acepte la tesis.`);
mgT("l3",10,"LE",3,"🎭","Figuras literarias",`
e:🌙 🪞 💎 >> Las figuras literarias hacen que las palabras digan más de lo que dicen.
vs:SÍMIL: tus ojos son COMO luceros¦METÁFORA: tus ojos son luceros >> El símil compara con «como». La metáfora dice directamente que una cosa es la otra.
li:Hipérbole: exagera¦Personificación: da vida a las cosas¦Antítesis: opone >> Con la hipérbole exageras, con la personificación el viento habla y con la antítesis chocan dos ideas.
li:Anáfora: repite al comienzo¦Ironía: dice lo contrario¦Onomatopeya: imita un sonido >> También puedes repetir, decir lo contrario o imitar un sonido.
t:Pregunta clave: ¿para qué la usa? >> En los exámenes no basta con nombrarla. Pregúntate qué efecto produce.`,
"«Te lo he dicho un millón de veces»: hipérbole. Exagera para mostrar cansancio.",`
«El viento susurraba mi nombre.» ¿Qué figura es?|Personificación|Onomatopeya|Hipérbole|Símil|El viento hace algo propio de una persona.
«Es tan fuerte como un roble.» ¿Qué figura es?|Símil|Metáfora|Ironía|Antítesis|Compara usando «como».
«Tus manos son mi abrigo.» ¿Qué figura es?|Metáfora|Símil|Onomatopeya|Hipérbole|Identifica dos cosas sin usar «como».
«Lloré ríos enteros.» ¿Qué figura es?|Hipérbole|Símil|Ironía|Anáfora|Es una exageración.
«Fue breve la fiesta y eterna la despedida.» ¿Qué figura es?|Antítesis|Onomatopeya|Símil|Personificación|Breve y eterna, fiesta y despedida: ideas contrarias.
Alguien rompe un jarrón y le dicen: «¡Qué cuidadoso eres!». ¿Qué figura es?|Ironía|Metáfora|Anáfora|Símil|Dice lo contrario de lo que piensa.
«Quiero luz, quiero mar, quiero volver.» ¿Qué figura es?|Anáfora|Antítesis|Hipérbole|Ironía|Repite la misma palabra al comienzo.
«El tictac del reloj no lo dejaba dormir.» ¿Qué figura es?|Onomatopeya|Metáfora|Ironía|Antítesis|«Tictac» imita el sonido.`);
