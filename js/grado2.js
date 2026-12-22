"use strict";
/* ============ MI 2.º GRADO (ruta del año, por periodos) ============
   Pedido: «preparar la academia para grado segundo». Ruta basada en lo que se ve en 2.º de primaria en Colombia
   (Derechos Básicos de Aprendizaje): números hasta 999, sumas y restas con y sin llevar, multiplicación como sumas
   repetidas y tablas, repartir, medición, dinero, figuras y sólidos, datos; lenguaje (lectura, oración, sustantivo,
   adjetivo, verbo, mayúsculas y puntuación, sinónimos…); ciencias, sociales e inglés.
   Cada tema abre la actividad que ya existe en la app (o una nueva) y muestra el avance real; arriba aparece
   «Lo que te toca» (el tema más flojo del periodo). Temas nuevos aquí: números de 3 cifras, par/impar, medidas,
   dinero, repartir y sólidos. Prefijo g2 / G2. */

/* ---------- temas nuevos (se agregan al banco general KID_TOPICS) ---------- */
(function addTopics(){
 if(typeof KID_TOPICS==="undefined")return;
 const R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
 const opts=function(ans,wr){const o=[ans];shuffled(wr).forEach(function(w){if(o.length<4&&o.indexOf(w)<0&&w!=null&&w!==""&&(typeof w!=="number"||w>=0))o.push(w);});let g=1;while(o.length<4&&typeof ans==="number"){if(o.indexOf(ans+g)<0)o.push(ans+g);g++;}const s=shuffled(o.map(String));return{ops:s,a:s.indexOf(String(ans))};};
 KID_TOPICS.num3={name:"Números hasta 999",emoji:"💯",noAI:true,fallback:function(){
  let n=R(100,999);if(n%100===0)n+=R(11,99);const c=Math.floor(n/100),d=Math.floor(n/10)%10,u=n%10,T=R(0,3);
  if(T===0){const o=opts(n,[c*100+u*10+d,d*100+c*10+u,n+10,n-10,n+100]);return{q:"¿Qué número tiene "+c+(c===1?" centena, ":" centenas, ")+d+(d===1?" decena y ":" decenas y ")+u+(u===1?" unidad":" unidades")+"?",ops:o.ops,a:o.a,pic:"🧮"};}
  if(T===1){const D=shuffled([1,2,3,4,5,6,7,8,9]).slice(0,3),m=D[0]*100+D[1]*10+D[2],k=R(0,2),P=["centenas","decenas","unidades"];if(Math.random()<.5){const s=shuffled(P);return{q:"En el número "+m+", ¿en qué puesto está el "+D[k]+"?",ops:s,a:s.indexOf(P[k]),pic:"🔢"};}
   const h=R(0,1),L=[D[0]*100,D[1]*10,D[2]],o=opts(L[h],[D[h],h?D[h]*100:D[h]*10,L[h]+(h?10:100)]);return{q:m+" = "+L.map(function(x,z){return z===h?"?":x;}).join(" + ")+". ¿Qué número falta?",ops:o.ops,a:o.a,pic:"🔢"};}
  if(T===2){const o=opts(n+1,[n-1,n+10,n+100,n]);return{q:"¿Qué número sigue justo después de "+n+"?",ops:o.ops,a:o.a,pic:"➡️"};}
  const parts=[c*100,d*10,u].filter(function(x){return x>0;});const o=opts(n,[n+1,n-1,c*100+u,n+10]);return{q:parts.join(" + ")+" = ?",ops:o.ops,a:o.a,pic:"🧱"};}};
 KID_TOPICS.parimpar={name:"Pares e impares",emoji:"⚖️",noAI:true,fallback:function(){
  const T=R(0,2);
  if(T===0){const n=R(2,99),par=n%2===0,o=par?["Par","Impar"]:["Impar","Par"];const s=shuffled(o);return{q:"¿El número "+n+" es par o impar?",ops:s,a:s.indexOf(par?"Par":"Impar"),pic:"🔢"};}
  if(T===1){let ps=[];while(ps.length<3){const x=R(1,49)*2+1;if(ps.indexOf(x)<0)ps.push(x);}const ok=R(1,49)*2,s=shuffled([ok].concat(ps).map(String));return{q:"¿Cuál de estos números es PAR?",ops:s,a:s.indexOf(String(ok)),pic:"👟"};}
  const n=R(2,12),o=opts(n%2===0?"Sí, todos tienen pareja":"No, sobra uno",[]);const s=shuffled(["Sí, todos tienen pareja","No, sobra uno"]);return{q:"Hay "+n+" niños y forman parejas de 2. ¿Todos quedan con pareja?",ops:s,a:s.indexOf(n%2===0?"Sí, todos tienen pareja":"No, sobra uno"),pic:"👫"};}};
 KID_TOPICS.medidas={name:"Medidas",emoji:"📏",noAI:true,fallback:function(){
  return pick([
   {q:"¿Con qué medimos el largo de un lápiz?",ops:["Con una regla","Con un reloj","Con una balanza","Con un termómetro"],a:0,pic:"✏️"},
   {q:"¿Qué mide más?",ops:["1 metro","90 centímetros","50 centímetros","10 centímetros"],a:0,pic:"📏"},
   {q:"Un metro tiene…",ops:["100 centímetros","10 centímetros","1000 centímetros","50 centímetros"],a:0,pic:"📐"},
   {q:"¿Con qué medimos cuánto pesa algo?",ops:["Con una balanza","Con una regla","Con un reloj","Con un vaso"],a:0,pic:"⚖️"},
   {q:"¿Qué pesa cerca de 1 kilo?",ops:["Una bolsa de arroz","Una hoja de papel","Un carro","Un lápiz"],a:0,pic:"⚖️"},
   {q:"¿En qué conviene medir lo que pesa un perro?",ops:["En kilos","En litros","En metros","En minutos"],a:0,pic:"🐶"},
   {q:"Un lápiz mide más o menos…",ops:["15 centímetros","15 metros","1 metro","1 centímetro"],a:0,pic:"✏️"},
   {q:"Una puerta mide más o menos…",ops:["2 metros","2 centímetros","20 metros","20 centímetros"],a:0,pic:"🚪"},
   {q:"¿En qué medimos lo que dura una clase?",ops:["En minutos","En metros","En kilos","En litros"],a:0,pic:"⏰"},
   {q:"¿Cuántos días hay en 3 semanas?",ops:["21","10","14","30"],a:0,pic:"📅"},
   {q:"¿En qué medimos la leche de una botella?",ops:["En litros","En metros","En horas","En centímetros"],a:0,pic:"🥛"},
   {q:"Un lazo mide 1 metro y otro mide 60 centímetros. ¿Cuántos centímetros más mide el largo?",ops:["40","60","59","160"],a:0,pic:"📏"},
   {q:"Una hora tiene…",ops:["60 minutos","100 minutos","30 minutos","10 minutos"],a:0,pic:"🕐"}]);}};
 KID_TOPICS.dinero={name:"El dinero",emoji:"💰",noAI:true,fallback:function(){
  const coins=[50,100,200,500,1000],T=R(0,2);
  if(T===0){const a=pick(coins),b=pick(coins),o=opts(a+b,[a+b+100,a+b-50,a*2,b*2]);return{q:"Tengo una moneda de $"+a+" y otra de $"+b+". ¿Cuánto tengo en total?",ops:o.ops.map(function(x){return"$"+x;}),a:o.a,pic:"🪙"};}
  if(T===1){const price=pick([200,300,500,700,800]),pay=1000,o=opts(pay-price,[price,pay,pay-price+100,pay-price-100]);return{q:"Un dulce cuesta $"+price+". Pago con $1000. ¿Cuánto me devuelven?",ops:o.ops.map(function(x){return"$"+x;}),a:o.a,pic:"🍬"};}
  const n=R(2,5),c=pick([100,200,500]),o=opts(n*c,[n*c+c,n*c-c,n+c]);return{q:"Tengo "+n+" monedas de $"+c+". ¿Cuánto dinero tengo?",ops:o.ops.map(function(x){return"$"+x;}),a:o.a,pic:"🐷"};}};
 KID_TOPICS.repartir={name:"Repartir (división)",emoji:"🍪",noAI:true,fallback:function(){
  const k=R(2,5),e=R(2,6),tot=k*e,th=pick([["galletas","🍪"],["dulces","🍬"],["lápices","✏️"],["manzanas","🍎"],["canicas","🔵"]]),o=opts(e,[e+1,e-1,tot,k]);
  return{q:"Reparto "+tot+" "+th[0]+" entre "+k+" niños, por partes iguales. ¿"+(th[0]==="dulces"||th[0]==="lápices"?"Cuántos ":"Cuántas ")+th[0]+" le tocan a cada niño?",ops:o.ops,a:o.a,pic:th[1]};}};
 KID_TOPICS.solidos={name:"Figuras y sólidos",emoji:"🧊",noAI:true,fallback:function(){
  return pick([
   {q:"Un dado tiene forma de…",ops:["Cubo","Esfera","Cono","Cilindro"],a:0,pic:"🎲"},
   {q:"Una pelota tiene forma de…",ops:["Esfera","Cubo","Pirámide","Cono"],a:0,pic:"⚽"},
   {q:"Un cono de helado tiene forma de…",ops:["Cono","Cubo","Esfera","Prisma"],a:0,pic:"🍦"},
   {q:"Una lata tiene forma de…",ops:["Cilindro","Cubo","Cono","Esfera"],a:0,pic:"🥫"},
   {q:"¿Cuántos lados tiene un triángulo?",ops:["3","4","5","6"],a:0,pic:"🔺"},
   {q:"¿Cuántos lados tiene un cuadrado?",ops:["4","3","5","6"],a:0,pic:"🟥"},
   {q:"¿Qué figura NO tiene esquinas?",ops:["El círculo","El cuadrado","El triángulo","El rectángulo"],a:0,pic:"⚪"},
   {q:"¿Cuántas caras tiene un cubo?",ops:["6","4","8","3"],a:0,pic:"🧊"},
   {q:"Las pirámides de Egipto tienen forma de…",ops:["Pirámide","Esfera","Cilindro","Cubo"],a:0,pic:"🔺"},
   {q:"Una caja de zapatos tiene forma de…",ops:["Prisma (caja)","Esfera","Cono","Cilindro"],a:0,pic:"📦"}]);}};
})();

/* ---------- la ruta ---------- */
const G2_PERIODS=[
 {nm:"Periodo 1",sub:"Números y lectura",items:[
  {a:"🔢",t:"Números hasta 999",tk:["num3"]},{a:"🔢",t:"Leer y escribir números",tk:["numpalabra","palabra_num"]},{a:"🔢",t:"Mayor, menor e igual",tk:["mayorMenor"]},
  {a:"🔢",t:"Sumas y restas sin llevar",tk:["sumas2","restas2"]},{a:"🔢",t:"Pares e impares",tk:["parimpar"]},
  {a:"📚",t:"Sílabas y palabras",tk:["silabas"]},{a:"📚",t:"Comprensión lectora",go:"screenReadComp()"},{a:"📚",t:"El sustantivo",tk:["sustantivos"]},
  {a:"🌎",t:"Seres vivos y no vivos",tk:["natura"]},{a:"🇬🇧",t:"Colors and numbers",tk:["en_colors","en_numbers"]}]},
 {nm:"Periodo 2",sub:"Sumas llevando y oraciones",items:[
  {a:"🔢",t:"Sumas llevando",ex:"sumallev"},{a:"🔢",t:"Restas prestando",ex:"restapres"},{a:"🔢",t:"Problemas de sumas y restas",ex:"problemas"},
  {a:"🔢",t:"Medidas: largo, peso y tiempo",tk:["medidas"]},{a:"🕐",t:"La hora",go:"openWorld('reloj')"},
  {a:"📚",t:"La oración",ex:"oracion"},{a:"📚",t:"Sujeto y predicado",ex:"sujeto"},{a:"📚",t:"Sustantivo, adjetivo y verbo",go:"screenGrammar()"},
  {a:"🌎",t:"El cuerpo humano",tk:["cuerpo_partes","cuerpo_es"]},{a:"🇬🇧",t:"My body and my house",tk:["en_body","en_house"]}]},
 {nm:"Periodo 3",sub:"¡Multiplicación!",items:[
  {a:"🪐",t:"Rescate galáctico: tablas del 2, 10 y 5",gx:[2,10,5]},{a:"🪐",t:"Rescate galáctico: tablas del 3 y 4",gx:[3,4]},
  {a:"🔢",t:"Multiplicación como suma repetida",tk:["multi"]},{a:"🔢",t:"Repartir (división)",tk:["repartir"]},{a:"🔢",t:"Problemas para pensar",tk:["problemas2"]},
  {a:"📚",t:"Mayúscula y punto",go:"screenPunct()"},{a:"📚",t:"Género y número",go:"screenGender()"},{a:"📚",t:"Tiempos verbales",ex:"tverbales"},
  {a:"🏛️",t:"Mi comunidad y Colombia",tk:["sociales","geografia"]},{a:"🇬🇧",t:"Animals and days",tk:["en_animals","en_days"]}]},
 {nm:"Periodo 4",sub:"Repaso y retos",items:[
  {a:"🔢",t:"Números de 4 cifras",ex:"num4escr"},{a:"🔢",t:"El dinero",tk:["dinero"]},{a:"🔢",t:"Figuras y sólidos",tk:["solidos","poligonos"]},
  {a:"🔢",t:"Tablas y gráficas",tk:["diagramas"]},{a:"🪐",t:"Desafío: tablas del 6 al 9",gx:[6,7,8,9]},
  {a:"📚",t:"Sinónimos, antónimos y más",go:"screenWords2()"},{a:"📚",t:"Narrar cuentos",tk:["narracion"]},{a:"📚",t:"Ortografía",tk:["ortografia"]},
  {a:"🌎",t:"El agua y la Tierra",tk:["ciclo_agua","tierra"]},{a:"🇬🇧",t:"Phrases",tk:["en_phrases"]}]}];

/* ---------- grados: 2.º y 3.º (pedido 28-nov-2026: solo lo del grado, y que pueda avanzar a 3.º) ---------- */
const G_PERIODS={2:G2_PERIODS};
function g2St(){const p=prof();if(!p.g2)p.g2={per:0};const s=p.g2;if(!s.grade)s.grade=2;if(s.per3==null)s.per3=0;if(!s.view)s.view=s.grade;if(!G_PERIODS[s.view])s.view=2;return s;}
function kidGrade(){try{return g2St().grade||2;}catch(e){return 2;}}
function g2View(){return g2St().view||2;}
function g2PerIdx(g){const s=g2St();return g===3?s.per3:s.per;}
function g2Periods(g){return G_PERIODS[g||g2View()]||G2_PERIODS;}
/* avance real de cada tema (0..1) o null si esa actividad no lleva registro */
function g2Prog(it){
 try{
  if(it.tk){const m=topicMastery();let s=0;it.tk.forEach(function(k){const x=m[k];s+=x?Math.min(1,x.ok/8):0;});return s/it.tk.length;}
  if(it.ex&&typeof exUnitScore==="function"){const u=exUnitScore(it.ex);const lv=typeof exLevel==="function"?exLevel(it.ex):1;return Math.min(1,Math.max(u.best/100,(lv-1)*.33));}
  if(it.gx&&typeof gxSt==="function"){const s=gxSt();let n=0;it.gx.forEach(function(t){const pl=s.planets[t];if(pl&&pl.rescued)n+=pl.stars/3;});return n/it.gx.length;}
 }catch(e){}return null;}
/* avance de todo un grado (promedio de lo que lleva registro) */
function g2GradeProg(g){let s=0,n=0;g2Periods(g).forEach(function(P){P.items.forEach(function(it){const v=g2Prog(it);if(v!=null){s+=v;n++;}});});return n?s/n:0;}
function g2Go(pi,ii){
 const it=g2Periods()[pi].items[ii];
 if(it.tk)return playTopics(it.t,it.tk,{total:8,perTopic:Math.ceil(8/it.tk.length)});
 if(it.ex)return startExamUnit(it.ex);
 if(it.gx)return screenGalaxia();
 if(it.go){try{(new Function(it.go))();}catch(e){toast("Esta actividad no está disponible",false,1600);}}}
function screenGrado2(g){setTheme("kid");if(typeof stopGames==="function")stopGames();
 const st=g2St();if(g&&G_PERIODS[g]&&g<=st.grade)st.view=g;
 const view=st.view,PS=g2Periods(view),pi=g2PerIdx(view),P=PS[pi],progs=P.items.map(g2Prog);
 const tracked=progs.filter(function(x){return x!=null;}),avg=tracked.length?tracked.reduce(function(a,b){return a+b;},0)/tracked.length:0;
 let next=-1,low=2;progs.forEach(function(v,i){if(v!=null&&v<low&&v<.9){low=v;next=i;}});
 const bar=function(v,col){return '<div style="height:8px;border-radius:6px;background:rgba(30,42,74,.12);overflow:hidden;margin-top:6px"><div style="height:100%;width:'+Math.round((v||0)*100)+'%;background:'+(col||"linear-gradient(90deg,#34D399,#3B82F6)")+'"></div></div>';};
 const has3=!!G_PERIODS[3],gp2=g2GradeProg(2);
 /* pestañas de grado: 2.º siempre; 3.º con candado hasta pasar la prueba */
 const gtabs=has3?'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">'+[2,3].map(function(n){const on=view===n,lock=n>st.grade;
   return '<button onclick="'+(lock?"g2LockInfo()":"screenGrado2("+n+")")+'" style="padding:10px 4px;border-radius:18px;border:3px solid '+(on?"#7C3AED":"rgba(30,42,74,.1)")+';background:'+(on?"#EDE9FE":"rgba(255,255,255,.9)")+';font-family:Fredoka;font-weight:800;font-size:1rem;color:#1E2A4A;cursor:pointer">'+(lock?"🔒 ":"")+n+'.º grado'+(n===st.grade?' <span style="font-size:.7rem;background:#7C3AED;color:#fff;border-radius:8px;padding:1px 6px">el mío</span>':'')+'</button>';}).join("")+'</div>':'';
 render(topbar("screenKidMap()")
  +'<div class="hero2" style="background:linear-gradient(135deg,#10B981,#3B82F6 55%,#8B5CF6)"><div class="h2t"><h1>🎓 Mi '+view+'.º grado</h1><div class="chips"><span>'+P.nm+'</span><span>'+Math.round(avg*100)+'% del periodo</span></div></div><span style="font-size:2.6rem;position:relative;z-index:1">'+(view===3?"🚀":"🏫")+'</span></div>'
  +gtabs
  +'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px">'+PS.map(function(p,i){const on=i===pi;return '<button onclick="g2Per('+i+')" style="padding:8px 2px;border-radius:16px;border:3px solid '+(on?"#3B82F6":"rgba(30,42,74,.1)")+';background:'+(on?"#DBEAFE":"rgba(255,255,255,.9)")+';font-family:Fredoka;font-weight:700;font-size:.85rem;color:#1E2A4A;cursor:pointer">'+p.nm.replace("Periodo ","P")+'<br><span style="font-size:.68rem;font-weight:600;opacity:.75">'+p.sub+'</span></button>';}).join("")+'</div>'
  +(next>=0?'<button class="nextstep" onclick="g2Go('+pi+','+next+')"><span class="ns-ic">'+P.items[next].a+'</span><span><b>Lo que te toca: '+esc(P.items[next].t)+'</b><span class="s">Es lo que menos has practicado de este periodo</span></span><span class="go">▶</span></button>':'')
  +P.items.map(function(it,i){const v=progs[i];return '<button class="kbtn white" style="display:flex;align-items:center;gap:12px;text-align:left;margin-bottom:10px;min-height:60px" onclick="g2Go('+pi+','+i+')"><span style="font-size:1.8rem">'+it.a+'</span><span style="flex:1"><span style="font-size:1.05rem">'+esc(it.t)+'</span>'+(v!=null?bar(v):'<span style="display:block;font-size:.75rem;opacity:.6;font-weight:600">actividad libre</span>')+'</span><span style="font-size:1rem">'+(v!=null&&v>=.9?"🌟":"›")+'</span></button>';}).join("")
  +'<button class="kbtn green" onclick="g2Mix()">🎯 Repaso mezclado del '+P.nm.toLowerCase()+'</button>'
  +(has3&&view===2&&st.grade<3?'<div class="card" style="margin-top:12px;border-color:#7C3AED"><b>🚀 Pasar a 3.º grado</b><p style="margin:6px 0;line-height:1.5;font-size:.95rem">Llevas el <b>'+Math.round(gp2*100)+'%</b> de 2.º. Cuando te sientas listo, haz la prueba: 12 preguntas de todo el año. Si aciertas 9 o más, ¡se abre 3.º!</p>'+bar(gp2,"linear-gradient(90deg,#A78BFA,#7C3AED)")+'<button class="kbtn purple" style="margin-top:10px" onclick="g2Promo()">🚀 Hacer la prueba para pasar a 3.º</button></div>':''));}
function g2Per(i){const s=g2St();if(s.view===3)s.per3=i;else s.per=i;save();screenGrado2();}
function g2Mix(){const P=g2Periods()[g2PerIdx(g2View())],keys=[];P.items.forEach(function(it){(it.tk||[]).forEach(function(k){if(KID_TOPICS[k]&&keys.indexOf(k)<0)keys.push(k);});});
 playTopics("Repaso del "+P.nm.toLowerCase(),keys,{total:10,topicsPerSession:4,perTopic:3});}
function g2LockInfo(){toast("🔒 3.º se abre cuando pases la prueba de 2.º (abajo en Mi 2.º grado) 🚀",false,2600);}
/* prueba para pasar de grado: 12 preguntas de los temas de todo 2.º (prioriza los más flojos) */
function g2Promo(){const keys=[];G2_PERIODS.forEach(function(P){P.items.forEach(function(it){(it.tk||[]).forEach(function(k){if(KID_TOPICS[k]&&!KID_TOPICS[k].en&&keys.indexOf(k)<0)keys.push(k);});});});
 playTopics("Prueba para pasar a 3.º",keys,{total:12,topicsPerSession:6,perTopic:2,onFinish:g2PromoEnd});}
function g2PromoEnd(ok,n){const st=g2St(),need=Math.ceil(n*.75),pass=ok>=need;
 if(pass){st.grade=3;st.view=3;st.per3=0;st.promoted=Date.now();const p=prof();p.coins+=50;p.xp+=100;save();
  try{sWIN();confetti(60);}catch(e){}
  if(typeof speakFast==="function")speakFast("¡Felicitaciones! Pasaste a tercer grado.");
  render(topbar("screenKidMap()")+'<div class="card endcard"><div class="big">🚀🎓</div><h2>¡Pasaste a 3.º grado!</h2><p class="mut" style="margin-bottom:10px">Acertaste '+ok+' de '+n+'. Ganaste 🪙 50.</p><p style="line-height:1.5;margin-bottom:12px">Ahora tu ruta es la de <b>3.º</b>: números hasta 99.999, multiplicar y dividir, fracciones y mucho más. 2.º sigue ahí para repasar.</p><button class="kbtn purple" onclick="screenGrado2(3)">🚀 Ver mi 3.º grado</button></div>');}
 else{save();
  render(topbar("screenKidMap()")+'<div class="card endcard"><div class="big">💪</div><h2>¡Casi!</h2><p class="mut" style="margin-bottom:10px">Acertaste '+ok+' de '+n+'. Necesitas '+need+'.</p><p style="line-height:1.5;margin-bottom:12px">Sigue practicando «Lo que te toca» en Mi 2.º grado y vuelve a intentarlo cuando quieras. ¡Tú puedes!</p><button class="kbtn green" onclick="screenGrado2(2)">🎓 Volver a Mi 2.º grado</button><button class="kbtn purple" onclick="g2Promo()">🔁 Intentar otra vez</button></div>');}}
