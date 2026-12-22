"use strict";
/* ============ CONTENIDO NUEVO v5: ubicación, comparación, adivinanzas, ciencias y memoria ============ */

/* ---- UBICACIÓN ESPACIAL (izquierda/derecha, arriba/abajo, sobre/debajo) ---- */
const SPATIAL_EMOJIS=["🐶","🐱","🦊","🐸","🐦","🐢","🦋","🍎","⚽","🚗","🌻","⭐","🎈","🧸","🍌"];
function genSpatial(){
 const kind=rnd(5);
 const e=shuffled(SPATIAL_EMOJIS).slice(0,3);
 if(kind===0){ // ¿qué está a la izquierda/derecha de X?
  const left=Math.random()<.5;
  const q=(left?"¿Qué está a la IZQUIERDA del ":"¿Qué está a la DERECHA del ")+e[1]+"?";
  return{q,pic:e[0]+" "+e[1]+" "+e[2],ops:[left?e[0]:e[2],left?e[2]:e[0],e[1]],a:0};
 }
 if(kind===1){ // ¿cuál está en el medio?
  return{q:"¿Cuál está en el MEDIO?",pic:e[0]+" "+e[1]+" "+e[2],ops:[e[1],e[0],e[2]],a:0};
 }
 if(kind===2){ // sobre / debajo de la mesa
  const over=Math.random()<.5;
  const q="¿El "+e[0]+" está SOBRE o DEBAJO de la mesa?";
  return{q,pic:over?(e[0]+"<br>🟫🟫🟫"):("🟫🟫🟫<br>"+e[0]),ops:over?["Sobre (encima)","Debajo"]:["Debajo","Sobre (encima)"],a:0};
 }
 if(kind===3){ // arriba / abajo en una torre
  const top=Math.random()<.5;
  const q=top?"¿Qué está ARRIBA?":"¿Qué está ABAJO?";
  return{q,pic:e[0]+"<br>"+e[1],ops:[top?e[0]:e[1],top?e[1]:e[0],e[2]],a:0};
 }
 // ¿hacia dónde apunta la flecha?
 const dirs=[["⬆️","Arriba"],["⬇️","Abajo"],["⬅️","Izquierda"],["➡️","Derecha"]];
 const d=pick(dirs);
 const wrong=shuffled(dirs.filter(x=>x[1]!==d[1])).slice(0,2).map(x=>x[1]);
 return{q:"¿Hacia dónde apunta la flecha?",pic:d[0],ops:[d[1],...wrong],a:0};
}

/* ---- MAYOR QUE / MENOR QUE / IGUAL ---- */
function genCompare(){
 const kind=rnd(4);
 if(kind===0){ // el signo correcto
  const a=1+rnd(99);let b=1+rnd(99);
  if(Math.random()<.15)b=a;
  const sym=a>b?">":a<b?"<":"=";
  const ops=shuffled([">","<","="]);
  return{q:"¿Qué signo va entre "+a+" y "+b+"? El cocodrilo 🐊 abre la boca hacia el mayor.",ops,a:ops.indexOf(sym)};
 }
 if(kind===1){ // cuál es mayor
  const set=new Set();while(set.size<4)set.add(1+rnd(99));
  const nums=[...set];const max=Math.max(...nums);
  const ops=shuffled(nums.map(String));
  return{q:"¿Cuál de estos números es el mayor?",ops,a:ops.indexOf(String(max))};
 }
 if(kind===2){ // cuál es menor
  const set=new Set();while(set.size<4)set.add(1+rnd(99));
  const nums=[...set];const min=Math.min(...nums);
  const ops=shuffled(nums.map(String));
  return{q:"¿Cuál de estos números es el menor?",ops,a:ops.indexOf(String(min))};
 }
 // grupos de emojis: ¿dónde hay más? (dos cajas bien separadas y con color)
 const em=pick(["🍎","⭐","🎈","🐟","🍪"]);
 let a=1+rnd(6),b=1+rnd(6);if(a===b)b=(a%6)+1;
 const ops=a>b?["El grupo 1️⃣","El grupo 2️⃣","Son iguales"]:["El grupo 2️⃣","El grupo 1️⃣","Son iguales"];
 const caja=(label,em,n,bg)=>'<div style="border:3px solid #1E2A4A;border-radius:14px;padding:8px 10px;margin:6px auto;max-width:280px;background:'+bg+'"><b style="font-family:Fredoka">'+label+'</b><div style="font-size:1.6rem;line-height:1.3">'+em.repeat(n)+'</div></div>';
 const pic=caja("Grupo 1️⃣",em,a,"#FFF3C4")+caja("Grupo 2️⃣",em,b,"#D6ECFF");
 return{q:"¿Qué grupo tiene MÁS "+em+"?",pic,ops,a:0};
}

/* ---- ADIVINANZAS (acertijos clásicos) ---- */
const ADIVINANZAS=[
 {q:"Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera.",ans:"La pera 🍐",ops:["La pera 🍐","La sandía 🍉","El limón 🍋"]},
 {q:"Oro parece, plata no es. El que no lo adivine, bien tonto es.",ans:"El plátano 🍌",ops:["El plátano 🍌","El anillo 💍","El queso 🧀"]},
 {q:"Vuela sin alas, silba sin boca, y no se ve ni se toca.",ans:"El viento 🌬️",ops:["El viento 🌬️","El pájaro 🐦","El avión ✈️"]},
 {q:"Tengo agujas y no sé coser, tengo números y no sé leer.",ans:"El reloj ⏰",ops:["El reloj ⏰","El doctor 🩺","El libro 📖"]},
 {q:"Salta y salta y la colita le falta.",ans:"La rana 🐸",ops:["La rana 🐸","El gato 🐱","El canguro 🦘"]},
 {q:"Es redonda como un queso y nadie puede comérsela.",ans:"La luna 🌕",ops:["La luna 🌕","La pizza 🍕","La pelota ⚽"]},
 {q:"Cuanto más lava, más sucia se pone.",ans:"El agua 💧",ops:["El agua 💧","La ropa 👕","La esponja 🧽"]},
 {q:"Tiene dientes y no come, tiene cabeza y no es hombre.",ans:"El ajo 🧄",ops:["El ajo 🧄","El peine 💈","El león 🦁"]},
 {q:"De día duermen tranquilas, de noche brillan arriba.",ans:"Las estrellas ⭐",ops:["Las estrellas ⭐","Las flores 🌸","Las lámparas 💡"]},
 {q:"Tengo ojos y no veo, vivo bajo la tierra.",ans:"La papa 🥔",ops:["La papa 🥔","El topo 🦦","La zanahoria 🥕"]},
 {q:"Soy alta cuando joven y bajita cuando vieja, y alumbro sin ser sol.",ans:"La vela 🕯️",ops:["La vela 🕯️","El árbol 🌳","La abuela 👵"]},
 {q:"Todos me pisan a mí, pero yo no piso a nadie.",ans:"El suelo 🟫",ops:["El suelo 🟫","El zapato 👟","La hormiga 🐜"]},
 {q:"Llevo mi casa al hombro y voy marcando mi huella con un hilito de plata.",ans:"El caracol 🐌",ops:["El caracol 🐌","La tortuga 🐢","El cartero 📬"]},
 {q:"Bonita planta con una flor que gira y gira buscando el sol.",ans:"El girasol 🌻",ops:["El girasol 🌻","La rosa 🌹","El cactus 🌵"]}];
function genRiddle(){
 const r=pick(ADIVINANZAS);
 const ops=shuffled(r.ops.slice());
 return{q:"🕵️ Adivina adivinador… "+r.q,ops,a:ops.indexOf(r.ans)};
}

/* ---- CIENCIAS NATURALES (ciclo del agua, cuerpo, naturaleza) ---- */
const CICLO_AGUA_QS=qB(`
El sol calienta el agua de un charco. ¿Qué pasa con el agua?|☀️|Sube al aire como vapor|Se vuelve hielo|Se vuelve arena|Se queda igual para siempre
El vapor sube, se enfría y se junta en gotitas. ¿Qué forma?|☁️|Las nubes|Las estrellas|Los volcanes|El humo
¿Qué pasa cuando las gotas de una nube pesan mucho?|🌧️|Caen como lluvia|Suben más|Se vuelven viento|Se vuelven sal
¿A dónde llega al final el agua de los ríos?|🏞️|Al mar|Al Sol|A la Luna|Al desierto
¿Cuál es el orden correcto?|🔄|El agua sube, forma nubes y llueve|Llueve, sube la nube y se seca el mar|Las nubes bajan, suben al río y se secan|El río sube, llueve sal y nace el mar
¿Qué quiere decir que el agua se evapora?|♨️|Que se vuelve vapor|Que cae como lluvia|Que se ensucia|Que se congela
Hace muchísimo frío en una montaña alta. En vez de lluvia puede caer…|❄️|nieve|arena|vapor|hojas
El baño queda lleno de vapor y el espejo se moja. ¿Por qué?|🪞|El vapor se enfrió y se volvió agua|El espejo tenía agua adentro|Llovió dentro del baño|El vidrio se derritió`);
const CUERPO_QS=qB(`
¿Con qué sentido sabes que un limón es ácido?|🍋|El gusto|El oído|La vista|El tacto
¿Con qué sentido sabes que algo está frío?|🧊|El tacto|El olfato|El gusto|El oído
¿Con qué sentido sabes que se quema el pan, aunque no lo veas?|🍞|El olfato|El gusto|El tacto|La vista
¿Con qué sentido sabes de qué color es una flor?|🌸|La vista|El olfato|El oído|El tacto
¿Con qué sentido sabes que alguien te llama desde otro cuarto?|👂|El oído|La vista|El gusto|El tacto
¿Cuántos sentidos tenemos?|✋|5|2|10|3
¿Qué órgano late todo el tiempo?|🫀|El corazón|El cerebro|El estómago|El pulmón
¿Qué órganos se llenan de aire?|🫁|Los pulmones|Los huesos|Los músculos|Los dientes
¿Qué cubre y protege todo tu cuerpo por fuera?|🧍|La piel|El corazón|El estómago|Los huesos
¿Por qué te lavas las manos antes de comer?|🧼|Para quitar los microbios|Para que huelan a comida|Para tener más hambre|Para enfriar la comida
¿Qué te ayuda a crecer sano?|😴|Dormir bien y comer variado|Dormir muy poco|Comer solo dulces|No hacer ejercicio`);
const NATURA_QS=qB(`
¿Qué necesita una planta para crecer?|🌱|Agua, luz y aire|Solo agua|Solo oscuridad|Azúcar y sal
¿Qué parte de la planta toma el agua del suelo?|🌿|La raíz|La flor|El fruto|La hoja
¿Cuál de estos animales nace de un huevo?|🥚|La tortuga|El perro|El caballo|El gato
¿Cuál de estos animales nace de la barriga de su mamá?|🐾|El conejo|La gallina|La serpiente|El sapo
¿En qué se convierte una oruga?|🐛|En mariposa|En hormiga|En lombriz|En abeja
¿En qué se convierte un renacuajo?|🐸|En rana|En pez|En serpiente|En tortuga
¿Con qué respiran los peces?|🐟|Con branquias|Con pulmones|Con las aletas|Con la cola
¿Qué animal tiene plumas?|🪶|El pato|El murciélago|La mariposa|El conejo
¿Cuál es un mamífero que vuela?|🦇|El murciélago|El colibrí|La abeja|El loro
¿Qué come una vaca?|🐄|Pasto|Carne|Peces|Insectos
¿Para qué van las abejas a las flores?|🐝|Para buscar néctar y polen|Para dormir|Para beber leche|Para hacer su nido
¿En qué caneca va una botella de plástico limpia?|♻️|En la de reciclar|En la de restos de comida|En ninguna: va al río|En la matera
¿Qué ayuda más a cuidar el agua?|🚰|Cerrar la llave al cepillarme|Dejar la llave abierta|Botar aceite al río|Lavar el carro con manguera`);

/* ---- SETS DEL JUEGO DE MEMORIA (relacionar parejas con emojis) ---- */
const MEMORY_SETS={
 meses:{nm:"Meses ES ↔ EN",ic:"🗓️",desc:"Mes en español + en inglés",subj:"Meses",
  pairs:()=>shuffled(MESES).slice(0,6).map(p=>[p[0],p[1]])},
 numeros:{nm:"Números y puntos",ic:"🔵",desc:"Número + sus puntos",subj:"Números",
  pairs:()=>{const out=[];const used=new Set();while(out.length<6){const n=1+rnd(9);if(!used.has(n)){used.add(n);out.push([String(n),"🔵".repeat(n)]);}}return out;}},
 cuerpo:{nm:"El cuerpo en inglés",ic:"🧍",desc:"Palabra en inglés + su dibujo",subj:"Inglés",
  pairs:()=>shuffled(EN_VOCAB.body.concat([["leg","pierna","🦵"],["arm","brazo","💪"],["tooth","diente","🦷"]])).slice(0,6).map(w=>[w[0],w[2]])},
 animales:{nm:"Animales en inglés",ic:"🦁",desc:"Animal en inglés + su dibujo",subj:"Inglés",
  pairs:()=>shuffled(EN_VOCAB.animals).slice(0,6).map(w=>[w[0],w[2]])},
 agua:{nm:"Ciclo del agua",ic:"💧",desc:"Cada etapa con su dibujo",subj:"Ciclo del agua",
  pairs:()=>shuffled([["Sol calienta","☀️🌊"],["Evaporación","💨⬆️"],["Nubes","☁️"],["Lluvia","🌧️"],["Río","🏞️"],["Mar","🌊"],["Nieve","❄️"],["Vapor","♨️"]]).slice(0,6)},
 opuestos:{nm:"Opuestos",ic:"↔️",desc:"Cada cosa con su contrario",subj:"Lógica",
  pairs:()=>shuffled([["Arriba ⬆️","Abajo ⬇️"],["Grande 🐘","Pequeño 🐜"],["Día ☀️","Noche 🌙"],["Frío ❄️","Calor 🔥"],["Feliz 😀","Triste 😢"],["Rápido 🐆","Lento 🐢"],["Lleno 🥛","Vacío 🥃"],["Abierto 🔓","Cerrado 🔒"]]).slice(0,6)},
 emociones:{nm:"Emociones en inglés",ic:"😀",desc:"Emoción en inglés + su carita",subj:"Inglés",
  pairs:()=>shuffled([["happy","😀"],["sad","😢"],["angry","😡"],["scared","😱"],["tired","🥱"],["surprised","😮"]]).slice(0,6)},
 /* hasDifficulty:true -> screenMemoryPick() muestra selector fácil/medio/difícil antes de
    entrar (ver js/kid.js). Las respuestas nunca se repiten dentro de una partida: si dos
    operaciones distintas dieran el mismo resultado, se verían dos tarjetas iguales en pantalla
    aunque el juego las empareje por índice interno — confuso para el niño, se evita a propósito. */
 operaciones:{nm:"Operaciones matemáticas",ic:"🧮",desc:"Une la cuenta con su resultado",subj:"Mate",hasDifficulty:true,
  pairs:(diff)=>{
   const n=diff==="dificil"?8:diff==="medio"?6:4;
   const out=[],used=new Set();
   let tries=0;
   while(out.length<n&&tries<200){
    tries++;
    let a,b,sig,ans;
    if(diff==="dificil"){
     const kind=rnd(3);
     if(kind===0){a=5+rnd(46);b=5+rnd(46);sig="+";ans=a+b;}
     else if(kind===1){a=10+rnd(40);b=1+rnd(a-1);sig="−";ans=a-b;}
     else{a=2+rnd(9);b=2+rnd(6);sig="×";ans=a*b;}
    }else if(diff==="medio"){
     if(rnd(2)===0){a=2+rnd(18);b=2+rnd(18);sig="+";ans=a+b;}
     else{a=5+rnd(15);b=1+rnd(a-1);sig="−";ans=a-b;}
    }else{a=1+rnd(8);b=1+rnd(9-a);sig="+";ans=a+b;}
    if(used.has(String(ans)))continue;
    used.add(String(ans));
    out.push([a+" "+sig+" "+b,String(ans)]);
   }
   return out;}}};
