"use strict";
/* ============ GRADO 10.º (perfil adolescente) ============
   Pedido (28-nov-2026): «de María la adolescente, para grado décimo (15 años en adelante)».
   El perfil adolescente queda solo con 10.º: matemáticas de 10.º (trigonometría, geometría analítica,
   desigualdades, función cuadrática + ángulos y radianes, ley de senos, ley de cosenos, circunferencia,
   probabilidad y conteo), y bancos de 10.º para Química, Física, Filosofía, Lenguaje (literatura y
   argumentación) y Ciencias políticas y económicas. Contenido original; la IA explica cuando se equivoca. */

/* ---------- matemáticas 10.º: temas nuevos ---------- */
(function addMath10(){
 if(typeof MT_TOPICS==="undefined"||typeof MT_GEN==="undefined")return;
 const fac=MT_TOPICS.find(function(t){return t.id==="fac";});if(fac){fac.g=10;fac.nm="Factorización (base para 10.º)";}
 [{id:"ang",g:10,ic:"🧭",nm:"Ángulos: grados y radianes"},{id:"lsen",g:10,ic:"🔺",nm:"Ley de senos"},{id:"lcos",g:10,ic:"📐",nm:"Ley de cosenos"},
  {id:"circ",g:10,ic:"⭕",nm:"La circunferencia"},{id:"prob",g:10,ic:"🎲",nm:"Probabilidad"},{id:"cont",g:10,ic:"🔢",nm:"Técnicas de conteo"}].forEach(function(t){if(!MT_TOPICS.some(function(x){return x.id===t.id;}))MT_TOPICS.push(t);});
 if(fac){MT_TOPICS.splice(MT_TOPICS.indexOf(fac),1);MT_TOPICS.push(fac);} /* la base va al final de la lista */
 const R=function(a,b){return facRnd(a,b);};
 MT_GEN.ang=function(l){
  const T=[[30,"π/6"],[45,"π/4"],[60,"π/3"],[90,"π/2"],[120,"2π/3"],[135,"3π/4"],[150,"5π/6"],[180,"π"],[210,"7π/6"],[270,"3π/2"],[300,"5π/3"],[360,"2π"]];
  const x=pick(l===1?T.slice(0,5):T),wr=T.filter(function(y){return y!==x;});
  if(Math.random()<.5)return mtQ("¿Cuántos <b>radianes</b> son <b>"+x[0]+"°</b>?",mtOpts(x[1],wr.map(function(y){return y[1];})),
   ["180° = π radianes","Multiplica por π/180: "+x[0]+" · π/180","<b>"+x[1]+"</b>"]);
  if(l<3||Math.random()<.5)return mtQ("¿Cuántos <b>grados</b> son <b>"+x[1]+"</b> radianes?",mtNum(x[0],wr.map(function(y){return y[0];})),
   ["π radianes = 180°","Cambia π por 180°: "+x[1].replace("π","180°"),"<b>"+x[0]+"°</b>"]);
  const a=pick([30,45,60,120,150,210,240,300,330]),q=a<90?"I":a<180?"II":a<270?"III":"IV",ops=shuffled(["I","II","III","IV"]);
  return{q:"¿En qué <b>cuadrante</b> queda el lado final de un ángulo de <b>"+a+"°</b>?",ops:ops,a:ops.indexOf(q),steps:["I: 0°–90° · II: 90°–180° · III: 180°–270° · IV: 270°–360°",a+"° está entre esos límites","<b>Cuadrante "+q+"</b>"]};};
 MT_GEN.lsen=function(l){
  /* triángulos con ángulos notables para que dé exacto */
  const k=R(2,9);
  if(l===1){return mtQ("En un triángulo, A = 30°, B = 90° y el lado a (opuesto a A) mide <b>"+k+"</b>. Con la ley de senos, ¿cuánto mide b (opuesto a B)?",mtNum(2*k,[k,3*k,k+2,k*k]),
   ["Ley de senos: a / sen A = b / sen B","b = a · sen B / sen A = "+k+" · 1 / (1/2)","<b>b = "+2*k+"</b>"]);}
  if(l===2){return mtQ("En un triángulo, A = 60°, B = 90° y a = <b>"+k+"√3</b>. ¿Cuánto mide b? (sen 60° = √3/2)",mtNum(2*k,[k,3*k,k+2,4*k]),
   ["a / sen A = b / sen B","b = "+k+"√3 · 1 / (√3/2) = "+k+"√3 · 2/√3","<b>b = "+2*k+"</b>"]);}
  return mtQ("En un triángulo, A = 45°, B = 30° y b = <b>"+k+"</b>. ¿Cuánto mide a? (sen 45° = √2/2, sen 30° = 1/2)",mtOpts(k+"√2",[String(2*k),k+"√3",k+"/2",(k+1)+"√2"]),
   ["a / sen A = b / sen B","a = b · sen 45° / sen 30° = "+k+" · (√2/2) / (1/2)","<b>a = "+k+"√2</b>"]);};
 MT_GEN.lcos=function(l){
  const b=R(2,8),c=R(2,8);
  if(l===1){const a2=b*b+c*c;return mtQ("Lados b = "+b+", c = "+c+" y el ángulo entre ellos A = <b>90°</b>. Con la ley de cosenos, a² = ?",mtNum(a2,[b+c,a2-2*b*c,(b+c)*(b+c),a2+2*b*c]),
   ["a² = b² + c² − 2bc · cos A","cos 90° = 0 → a² = "+b*b+" + "+c*c,"<b>a² = "+a2+"</b> (es Pitágoras)"]);}
  const a2=b*b+c*c-b*c;return mtQ("Lados b = "+b+", c = "+c+" y el ángulo entre ellos A = <b>60°</b> (cos 60° = 1/2). ¿Cuánto vale a²?",mtNum(a2,[b*b+c*c,b*b+c*c+b*c,b*b+c*c-2*b*c,a2+1]),
   ["a² = b² + c² − 2bc · cos A","= "+b*b+" + "+c*c+" − 2·"+b+"·"+c+"·(1/2) = "+(b*b+c*c)+" − "+b*c,"<b>a² = "+a2+"</b>"]);};
 MT_GEN.circ=function(l){
  const h=R(-6,6),k=R(-6,6),r=R(1,9);
  const eq="(x "+(h<0?"+ ":"− ")+Math.abs(h)+")<sup>2</sup> + (y "+(k<0?"+ ":"− ")+Math.abs(k)+")<sup>2</sup> = "+r*r;
  if(l===1||Math.random()<.5)return mtQ("¿Cuál es el <b>centro</b> de la circunferencia <b>"+eq+"</b>?",mtOpts(mtPt(h,k),[mtPt(-h,-k),mtPt(k,h),mtPt(-h,k),mtPt(h,-k),mtPt(h,r)]),
   ["Forma: (x − h)² + (y − k)² = r²","Ojo con los signos: x "+(h<0?"+ ":"− ")+Math.abs(h)+" → h = "+mtN(h)+" · y "+(k<0?"+ ":"− ")+Math.abs(k)+" → k = "+mtN(k),"<b>Centro "+mtPt(h,k)+"</b>"]);
  return mtQ("¿Cuál es el <b>radio</b> de la circunferencia <b>"+eq+"</b>?",mtNum(r,[r*r,2*r,r+1,Math.abs(h)+Math.abs(k)]),
   ["El número de la derecha es r² = "+r*r,"r = √"+r*r,"<b>r = "+r+"</b>"]);};
 MT_GEN.prob=function(l){
  const T=l===1?R(0,1):R(0,3);
  if(T===0){const n=R(1,6),ops=shuffled(["1/6","1/2","1/3","5/6"]);return{q:"Al lanzar un dado, ¿cuál es la probabilidad de sacar un <b>"+n+"</b>?",ops:ops,a:ops.indexOf("1/6"),steps:["P = casos favorables / casos posibles","Favorables: 1 · posibles: 6","<b>1/6</b>"]};}
  if(T===1){const r=R(2,7),a=R(2,7),t=r+a,ans=mtFrac(r,t);return mtQ("Una bolsa tiene <b>"+r+" bolas rojas</b> y <b>"+a+" azules</b>. Sacas una al azar. ¿Probabilidad de que sea roja?",mtOpts(ans,[mtFrac(a,t),mtFrac(r,a),mtFrac(1,t),mtFrac(r,t+1)]),
   ["P(roja) = rojas / total","= "+r+" / "+t,"<b>"+ans+"</b>"]);}
  if(T===2){const ops=shuffled(["1/4","1/2","3/4","1/3"]);return{q:"Lanzas <b>dos monedas</b>. ¿Probabilidad de que salgan <b>dos caras</b>?",ops:ops,a:ops.indexOf("1/4"),steps:["Resultados posibles: CC, CS, SC, SS (4)","Favorable: solo CC (1)","<b>1/4</b> (= 1/2 · 1/2, sucesos independientes)"]};}
  const p=R(1,9),ans=mtFrac(10-p,10);return mtQ("La probabilidad de que llueva mañana es <b>"+mtFrac(p,10)+"</b>. ¿Probabilidad de que NO llueva?",mtOpts(ans,[mtFrac(p,10),"1","0",mtFrac(10-p,p)]),
   ["Suceso contrario: P(no A) = 1 − P(A)","= 1 − "+mtFrac(p,10),"<b>"+ans+"</b>"]);};
 MT_GEN.cont=function(l){
  const fact=function(n){let f=1;for(let i=2;i<=n;i++)f*=i;return f;};
  const T=l===1?0:R(0,2);
  if(T===0){const a=R(2,5),b=R(2,5),c=R(2,4);return mtQ("Tienes <b>"+a+" camisas</b>, <b>"+b+" pantalones</b> y <b>"+c+" pares de tenis</b>. ¿Cuántos atuendos distintos puedes armar?",mtNum(a*b*c,[a+b+c,a*b+c,a*b,(a+b)*c]),
   ["Principio multiplicativo: se multiplican las opciones","= "+a+" · "+b+" · "+c,"<b>"+a*b*c+"</b>"]);}
  if(T===1){const n=R(3,6);return mtQ("¿De cuántas formas se pueden ordenar <b>"+n+" libros</b> distintos en una repisa?",mtNum(fact(n),[n*n,n*(n-1),2*n,fact(n-1)]),
   ["Es una permutación: n! = n · (n−1) · … · 1",n+"! = "+Array.from({length:n},function(_,i){return n-i;}).join(" · "),"<b>"+fact(n)+"</b>"]);}
  const n=R(4,7),r=2,comb=n*(n-1)/2;return mtQ("En un grupo de <b>"+n+"</b> amigas se eligen <b>2</b> para representar al curso (no importa el orden). ¿Cuántas parejas posibles hay?",mtNum(comb,[n*(n-1),2*n,n+2,comb+n]),
   ["Combinación: C(n,2) = n(n−1)/2","= "+n+"·"+(n-1)+"/2","<b>"+comb+"</b>"]);};
})();
/* el perfil adolescente estudia 10.º */
if(typeof mtSt==="function"){const _mtSt=mtSt;mtSt=function(){const s=_mtSt();s.grade=typeof esG==="function"&&esG()<10?9:10;return s;};}

/* ---------- bancos de 10.º (3 opciones, la primera es la correcta; la app las baraja) ---------- */
const B_QUIMICA10=[
 {q:"Un mol de cualquier sustancia contiene…",ops:["6,02 × 10²³ partículas","100 partículas","6,02 × 10¹⁰ partículas"],a:0},
 {q:"La masa molar del agua (H = 1, O = 16) es…",ops:["18 g/mol","17 g/mol","34 g/mol"],a:0},
 {q:"¿Cuántos moles hay en 36 g de agua?",ops:["2 moles","1 mol","18 moles"],a:0},
 {q:"La configuración electrónica del sodio (Z = 11) termina en…",ops:["3s¹","2p⁶","3p¹"],a:0},
 {q:"En la tabla periódica, la electronegatividad aumenta hacia…",ops:["Arriba y a la derecha","Abajo y a la izquierda","El centro"],a:0},
 {q:"NaCl se forma por enlace…",ops:["Iónico","Covalente apolar","Metálico"],a:0},
 {q:"Un óxido básico se forma al combinar…",ops:["Un metal con oxígeno","Un no metal con oxígeno","Hidrógeno con un no metal"],a:0},
 {q:"Óxido básico + agua produce…",ops:["Un hidróxido","Un ácido oxácido","Una sal"],a:0},
 {q:"Ácido + hidróxido produce…",ops:["Sal + agua","Óxido + hidrógeno","Solo agua"],a:0},
 {q:"El nombre de Fe₂O₃ (nomenclatura de Stock) es…",ops:["Óxido de hierro (III)","Óxido de hierro (II)","Trióxido de hierro"],a:0},
 {q:"H₂SO₄ es…",ops:["Ácido sulfúrico","Ácido sulfhídrico","Sulfato de hidrógeno (II)"],a:0},
 {q:"En la reacción 2H₂ + O₂ → 2H₂O, con 4 moles de H₂ se forman…",ops:["4 moles de agua","2 moles de agua","8 moles de agua"],a:0},
 {q:"El número de oxidación del oxígeno en casi todos los compuestos es…",ops:["−2","+2","−1"],a:0},
 {q:"Reacción en la que un compuesto se separa en sustancias más simples:",ops:["Descomposición","Síntesis","Neutralización"],a:0},
 {q:"Los isótopos de un elemento tienen distinto número de…",ops:["Neutrones","Protones","Electrones de valencia siempre"],a:0},
 {q:"Los elementos del grupo 1 (alcalinos) tienen…",ops:["1 electrón de valencia","2 electrones de valencia","8 electrones de valencia"],a:0},
 {q:"Un enlace covalente polar se da entre átomos con…",ops:["Diferente electronegatividad","Igual electronegatividad","Cargas opuestas completas"],a:0},
 {q:"El reactivo límite es el que…",ops:["Se acaba primero","Sobra al final","No participa"],a:0}];
const B_FISICA10=[
 {q:"Un carro va a 20 m/s constantes durante 5 s. ¿Qué distancia recorre?",ops:["100 m","25 m","4 m"],a:0},
 {q:"En el MRUA, la aceleración es…",ops:["Constante","Cero","Siempre negativa"],a:0},
 {q:"Parte del reposo con a = 2 m/s². ¿Su velocidad a los 5 s?",ops:["10 m/s","7 m/s","2,5 m/s"],a:0},
 {q:"Fórmula de la posición en MRUA (desde el reposo y el origen):",ops:["x = ½·a·t²","x = a·t","x = v/t"],a:0},
 {q:"En caída libre (sin aire), todos los cuerpos caen con la misma…",ops:["Aceleración","Masa","Energía"],a:0},
 {q:"Un objeto cae libremente 2 s (g ≈ 10 m/s²). ¿Su velocidad?",ops:["20 m/s","5 m/s","10 m/s"],a:0},
 {q:"En la altura máxima de un lanzamiento vertical, la velocidad es…",ops:["Cero","Máxima","Igual a g"],a:0},
 {q:"Un vector tiene…",ops:["Magnitud, dirección y sentido","Solo magnitud","Solo dirección"],a:0},
 {q:"Dos fuerzas de 3 N y 4 N perpendiculares dan una resultante de…",ops:["5 N","7 N","1 N"],a:0},
 {q:"Fuerza neta de 20 N sobre una masa de 4 kg. Aceleración:",ops:["5 m/s²","80 m/s²","24 m/s²"],a:0},
 {q:"El peso de una persona de 50 kg (g ≈ 10 m/s²) es…",ops:["500 N","50 N","5 N"],a:0},
 {q:"La fuerza que se opone al deslizamiento es la…",ops:["Fricción","Normal","Tensión"],a:0},
 {q:"Trabajo = …",ops:["Fuerza × distancia (en la dirección de la fuerza)","Masa × velocidad","Potencia × masa"],a:0},
 {q:"Energía cinética de 2 kg a 3 m/s:",ops:["9 J","6 J","18 J"],a:0},
 {q:"En un movimiento parabólico, la componente horizontal de la velocidad…",ops:["Se mantiene constante","Aumenta","Se vuelve cero arriba"],a:0},
 {q:"La pendiente de una gráfica posición-tiempo representa…",ops:["La velocidad","La aceleración","La masa"],a:0},
 {q:"El área bajo una gráfica velocidad-tiempo representa…",ops:["El desplazamiento","La fuerza","La aceleración"],a:0},
 {q:"Potencia = …",ops:["Trabajo / tiempo","Fuerza × tiempo","Energía × tiempo"],a:0}];
const B_FILO10=[
 {q:"Los primeros filósofos griegos buscaban el arjé, que es…",ops:["El principio de todas las cosas","Un dios del Olimpo","Una ley de la ciudad"],a:0},
 {q:"Tales de Mileto pensaba que el arjé era…",ops:["El agua","El fuego","El número"],a:0},
 {q:"«Todo fluye, nadie se baña dos veces en el mismo río» se atribuye a…",ops:["Heráclito","Parménides","Pitágoras"],a:0},
 {q:"Para Pitágoras y sus seguidores, la realidad se explica con…",ops:["Los números","El aire","Los mitos"],a:0},
 {q:"El paso del mito al logos significa explicar el mundo con…",ops:["La razón","Las leyendas","La magia"],a:0},
 {q:"«Solo sé que nada sé» es una idea asociada a…",ops:["Sócrates","Aristóteles","Tales"],a:0},
 {q:"El método de Sócrates basado en preguntas se llama…",ops:["Mayéutica","Silogismo","Empirismo"],a:0},
 {q:"Platón distinguía entre el mundo sensible y el mundo de…",ops:["Las Ideas","Los átomos","Los dioses"],a:0},
 {q:"La alegoría de la caverna es de…",ops:["Platón","Sócrates","Demócrito"],a:0},
 {q:"Aristóteles fue alumno de…",ops:["Platón","Heráclito","Tales de Mileto"],a:0},
 {q:"«Todos los humanos son mortales; Sócrates es humano; luego Sócrates es mortal» es un…",ops:["Silogismo","Mito","Diálogo"],a:0},
 {q:"Para Aristóteles, el fin último de la vida humana es la…",ops:["Felicidad (eudaimonía)","Riqueza","Fama"],a:0},
 {q:"Demócrito decía que todo está formado por…",ops:["Átomos","Agua","Ideas"],a:0},
 {q:"La rama de la filosofía que estudia el bien y el mal en las acciones es la…",ops:["Ética","Lógica","Estética"],a:0},
 {q:"La rama que estudia cómo conocemos es la…",ops:["Epistemología","Ética","Política"],a:0},
 {q:"Los sofistas eran conocidos por enseñar…",ops:["Retórica (el arte de convencer)","Medicina","Astronomía"],a:0}];
const B_LENG10=[
 {q:"El Cantar de mio Cid pertenece a la literatura…",ops:["Medieval","Del Siglo de Oro","Romántica"],a:0},
 {q:"Don Quijote de la Mancha fue escrito por…",ops:["Miguel de Cervantes","Lope de Vega","Garcilaso de la Vega"],a:0},
 {q:"El Siglo de Oro español corresponde a los siglos…",ops:["XVI y XVII","XII y XIII","XIX y XX"],a:0},
 {q:"La Celestina se considera una obra de transición entre…",ops:["Edad Media y Renacimiento","Barroco y Romanticismo","Realismo y Modernismo"],a:0},
 {q:"El Lazarillo de Tormes es la primera novela…",ops:["Picaresca","De caballería","Romántica"],a:0},
 {q:"Un texto argumentativo busca…",ops:["Convencer con razones","Contar un cuento","Describir un paisaje solamente"],a:0},
 {q:"La idea principal que se defiende en un ensayo es la…",ops:["Tesis","Bibliografía","Conclusión de otro autor"],a:0},
 {q:"«Todo el mundo lo hace, así que está bien» es una falacia de…",ops:["Apelación a la mayoría","Autoridad","Causa falsa"],a:0},
 {q:"Atacar a la persona en vez de a su argumento es la falacia…",ops:["Ad hominem","Ad populum","Ad verecundiam"],a:0},
 {q:"«Sus dientes eran perlas» es una…",ops:["Metáfora","Comparación con 'como'","Hipérbole"],a:0},
 {q:"«Te lo he dicho un millón de veces» es una…",ops:["Hipérbole","Personificación","Aliteración"],a:0},
 {q:"Los conectores «sin embargo», «no obstante» indican…",ops:["Oposición","Causa","Orden"],a:0},
 {q:"Un soneto tiene…",ops:["14 versos","10 versos","8 versos"],a:0},
 {q:"En «Lope de Vega escribió muchas comedias», «muchas comedias» es…",ops:["Complemento directo","Sujeto","Complemento circunstancial"],a:0},
 {q:"La estructura básica de un texto argumentativo es…",ops:["Introducción, desarrollo y conclusión","Inicio, nudo y desenlace","Estrofa y verso"],a:0},
 {q:"Citar a un experto para apoyar una idea es un argumento de…",ops:["Autoridad","Analogía","Ejemplo personal"],a:0}];
const B_SOC10=[
 {q:"La Constitución Política de Colombia vigente es de…",ops:["1991","1886","1810"],a:0},
 {q:"Las tres ramas del poder público en Colombia son…",ops:["Ejecutiva, legislativa y judicial","Militar, civil y religiosa","Nacional, regional y local"],a:0},
 {q:"El Congreso de la República está formado por…",ops:["El Senado y la Cámara de Representantes","El presidente y los ministros","Las cortes y los jueces"],a:0},
 {q:"La acción de tutela sirve para proteger…",ops:["Los derechos fundamentales","Los impuestos","Los contratos privados únicamente"],a:0},
 {q:"En economía, la ley de la oferta dice que si el precio sube…",ops:["Los productores ofrecen más","Se ofrece menos","Nada cambia"],a:0},
 {q:"Si la demanda de un producto sube y la oferta sigue igual, el precio tiende a…",ops:["Subir","Bajar","Quedar en cero"],a:0},
 {q:"La inflación es…",ops:["El aumento general y sostenido de los precios","La baja de los salarios","El aumento de la población"],a:0},
 {q:"El PIB mide…",ops:["El valor de lo que produce un país en un periodo","Cuántas personas trabajan","La deuda de las familias"],a:0},
 {q:"Los impuestos sirven principalmente para…",ops:["Financiar los gastos del Estado","Pagar a los bancos privados","Aumentar los precios"],a:0},
 {q:"La democracia participativa permite a los ciudadanos…",ops:["Votar y usar mecanismos como el referendo y la consulta popular","Solo pagar impuestos","Elegir al rey"],a:0},
 {q:"La globalización es…",ops:["La creciente conexión económica y cultural entre países","El aislamiento de los países","Un tipo de impuesto"],a:0},
 {q:"El Estado colombiano se define como un Estado social de…",ops:["Derecho","Mercado","Guerra"],a:0},
 {q:"La Registraduría Nacional organiza…",ops:["Las elecciones y la identificación de las personas","Los juicios penales","El recaudo de impuestos"],a:0},
 {q:"Un bien escaso es aquel que…",ops:["No alcanza para todos los que lo quieren","Es gratis e infinito","Nadie quiere"],a:0},
 {q:"El desarrollo sostenible busca…",ops:["Satisfacer las necesidades de hoy sin dañar las del futuro","Producir sin límites","Detener toda la industria"],a:0},
 {q:"Los derechos humanos son…",ops:["Universales, para todas las personas","Solo para los adultos","Solo para los ciudadanos que votan"],a:0}];
