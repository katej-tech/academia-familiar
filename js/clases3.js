"use strict";
/* ============ CLASES COMPLETAS DE BIOLOGÍA ============ b1 célula, b2 genética y evolución, b3 ecosistemas. Mismo formato de clases.js.
   Dibujos: cel:a|v · div:mit|mei · adn:1 · pun:Aa,Aa · sel:v|b · pir:a,b,c · cic:a,b,c,d · gei:1 · mem:1 */
MG_L.b1=`
e:🧱 🏠 🔬 >> La pieza de los seres vivos >> Una casa está hecha de ladrillos. Un ser vivo está hecho de células. Una bacteria es una sola célula. Tú tienes unos 30 billones, y casi todas son tan pequeñas que solo se ven con microscopio.
vs:PROCARIOTA: ADN suelto, sin núcleo¦EUCARIOTA: ADN guardado en el núcleo >> Dos clases de células >> Las bacterias son procariotas: sencillas y sin núcleo. Los animales, las plantas y los hongos tienen células eucariotas, más grandes y con compartimentos.
? ¿Qué célula NO tiene núcleo?|Una bacteria|Una célula de hoja|Una neurona|Procariota: su ADN está suelto.
cel:a >> Por dentro, una pequeña ciudad >> El núcleo es la alcaldía: guarda las instrucciones, el ADN. La mitocondria es la planta de energía. Los ribosomas son las fábricas de proteínas. La membrana es la portería: decide qué entra y qué sale.
? ¿Quién fabrica las proteínas?|Los ribosomas|El núcleo|La membrana|El núcleo tiene la receta, pero otro la prepara.
cel:v >> La célula vegetal tiene tres cosas más >> Una pared que le da firmeza, cloroplastos para hacer su alimento con la luz y una vacuola grande llena de agua. Cuando la vacuola se vacía, la planta se ve marchita.
? ¿Qué hace que un tronco sea duro y tu piel no?|La pared celular|La mitocondria|El núcleo|Es algo que tienen las plantas y los animales no.
mem:1 >> Cómo pasan las cosas >> Las sustancias pasan solas de donde hay mucho a donde hay poco, como un perfume que se riega por el cuarto. Eso es difusión y no gasta energía. Cuando lo que pasa es agua, se llama ósmosis.
? ¿Hacia dónde pasa el oxígeno por difusión?|Hacia donde hay menos|Hacia donde hay más|Siempre hacia afuera|Piensa en el perfume: se riega hacia donde no hay.
vs:FOTOSÍNTESIS: CO₂ + agua + luz → glucosa + O₂¦RESPIRACIÓN: glucosa + O₂ → CO₂ + agua + energía >> Una guarda energía y la otra la usa >> El cloroplasto guarda la energía de la luz en la glucosa. La mitocondria la saca para que la célula trabaje. Mira bien: lo que una produce, la otra lo necesita.
? ¿Las plantas también respiran?|Sí, de día y de noche|No, solo hacen fotosíntesis|Solo cuando hay sol|También tienen mitocondrias y siempre necesitan energía.
adn:1 >> El ADN se empaca en cromosomas >> El ADN es un hilo larguísimo. Antes de dividirse, la célula lo enrolla en paquetes llamados cromosomas. Tus células tienen 46: recibiste 23 de tu mamá y 23 de tu papá.
div:mit >> Mitosis: hacer una copia >> La célula primero copia su ADN y después se parte en dos. Salen 2 células iguales a la original, cada una con sus 46 cromosomas. Así creces, y así se cierra una herida.
? Una célula con 46 cromosomas hace mitosis. ¿Cuántos tiene cada célula nueva?|46|23|92|La mitosis hace copias iguales.
div:mei >> Meiosis: quedarse con la mitad >> Copia el ADN una vez, pero se divide dos veces. Salen 4 células distintas con 23 cromosomas cada una. Solo sirve para hacer óvulos y espermatozoides.
f:23 + 23 = 46 >> ¿Por qué la mitad? >> El óvulo trae 23 y el espermatozoide otros 23. Al unirse, vuelven a ser 46. Si cada uno trajera 46, el bebé tendría 92, y sus hijos el doble.
= Un perro tiene 78 cromosomas en cada célula. ¿Cuántos tiene su espermatozoide?|El espermatozoide se hace por meiosis|La meiosis deja la mitad|78 ÷ 2 = 39 cromosomas
? Se quemó la piel y salieron células nuevas. ¿Qué ocurrió?|Mitosis|Meiosis|Fecundación|Se necesitan células iguales a las que se perdieron.
`.trim();
MG_L.b2=`
adn:1 >> El manual de instrucciones >> El ADN es una escalera torcida. Cada escalón une dos letras: la A siempre va con la T y la C siempre va con la G. El orden de las letras es el mensaje.
? En un lado del ADN dice A C G. ¿Qué dice el otro lado?|T G C|A C G|G T A|A va con T, y C va con G.
li2:ADN: la receta guardada¦ARN: una copia de la receta¦Proteína: el plato listo >> Del gen al rasgo >> Un gen es un pedazo de ADN con la receta de una proteína. La célula saca una copia, llamada ARN mensajero, y el ribosoma la lee para armar la proteína. Las proteínas ayudan a formar tus rasgos.
? ¿Qué es un gen?|Un pedazo de ADN|Una célula muy pequeña|Una clase de proteína|Es parte del manual de instrucciones.
e:👩 🧬 👨 >> Tienes dos copias de casi todo >> De casi todos los genes recibes dos versiones: una de tu mamá y otra de tu papá. Pueden ser iguales o distintas. A cada versión se le dice alelo.
vs:DOMINANTE: A, basta una copia¦RECESIVO: a, necesita dos >> ¿Cuál se nota? >> El alelo dominante se nota aunque haya uno solo. El recesivo solo se nota si los dos son recesivos. Dominante no quiere decir mejor ni más común.
vs:GENOTIPO: las letras, como Aa¦FENOTIPO: lo que se ve >> Lo que llevas y lo que se ve >> Las letras son el genotipo. El rasgo que aparece es el fenotipo. Dos personas pueden verse iguales y llevar letras distintas.
? ¿Cuál muestra el rasgo recesivo?|aa|Aa|AA|El recesivo necesita dos copias.
pun:Aa,Aa >> El cuadro de Punnett >> Las letras de un padre van arriba y las del otro al lado. En cada casilla juntas una de cada uno. Los dos padres llevan el recesivo escondido, y 1 de cada 4 combinaciones lo muestra.
= Padre Aa y madre aa: ¿qué parte puede mostrar el rasgo recesivo?|El padre puede dar A o a. La madre siempre da a|Combinaciones: Aa, Aa, aa, aa|Dos de cuatro son aa: 50 %
? Si los padres son AA y aa, ¿cuántos hijos muestran el rasgo dominante?|Todos|La mitad|Ninguno|Todos reciben una A.
f:25 % en cada hijo >> Cuidado con el porcentaje >> Es la probabilidad de cada hijo, no una cuota. Es como lanzar una moneda: que ya haya salido uno no cambia lo que pasa con el siguiente.
pun:AO,BO >> Los grupos sanguíneos >> Aquí hay tres versiones: A, B y O. La A y la B se notan las dos, y la O es recesiva. Por eso una persona A y otra B pueden tener un hijo de sangre O.
? ¿Qué genotipo tiene alguien de sangre O?|OO|AO|AB|La O es recesiva: necesita dos copias.
e:🧬 ✏️ 🎲 >> Mutación: una letra cambia >> A veces, al copiar el ADN, cambia una letra. Muchas veces no pasa nada. Otras hace daño, y unas pocas ayudan. Ocurre por azar, no porque alguien lo necesite.
sel:v >> Selección natural >> Hay escarabajos verdes y cafés sobre un tronco café. Los pájaros ven mejor a los verdes y se los comen. Los cafés dejan más hijos, y con el tiempo casi todos son cafés.
? ¿Un escarabajo verde se volvió café para salvarse?|No, los cafés tuvieron más hijos|Sí, cambió porque lo necesitaba|Sí, aprendió a esconderse|Cambia la población con el tiempo, no cada individuo.
sel:b >> Está pasando hoy >> En una infección puede haber unas pocas bacterias resistentes. El antibiótico mata a las demás, y esas quedan solas para multiplicarse. Por eso solo se toma cuando el médico lo manda y como lo manda.
li:Fósiles: seres que ya no existen¦ADN: letras muy parecidas¦Huesos: el mismo plan en brazo y ala >> ¿Cómo lo sabemos? >> Las pruebas coinciden: vienen de los fósiles, del ADN y de la forma del cuerpo. No venimos de los chimpancés de hoy: ellos y nosotros tuvimos un antepasado común.
? ¿Qué muestra que dos especies son parientes?|Su ADN es muy parecido|Viven en el mismo lugar|Comen lo mismo|Mientras más se parece el manual, más cercanas son.
`.trim();
MG_L.b3=`
li2:Individuo: una rana¦Población: las ranas de la laguna¦Comunidad: todas las especies¦Ecosistema: vida + ambiente >> De uno a todos >> Una rana es un individuo. Todas las de su especie en la laguna son una población. Si sumas las demás especies es una comunidad. Y con el agua, el suelo y el clima, un ecosistema.
vs:BIÓTICO: lo que tiene o tuvo vida¦ABIÓTICO: agua, luz, suelo, temperatura >> Las dos partes >> Todo ecosistema tiene seres vivos y cosas sin vida. Las dos partes dependen una de la otra: sin luz no hay plantas, y sin plantas el suelo se lava con la lluvia.
? ¿Cuál es un factor abiótico?|La temperatura|Un hongo|Una bacteria|Abiótico quiere decir sin vida.
li:Productores: hacen su alimento¦Consumidores: comen a otros¦Descomponedores: reciclan los restos >> Quién hace qué >> Las plantas y las algas producen. Los animales consumen. Los hongos y las bacterias deshacen lo muerto y devuelven los nutrientes al suelo.
? ¿Qué papel cumple un hongo en un tronco caído?|Descomponedor|Productor|Consumidor primario|No hace fotosíntesis: deshace los restos.
f:🌿 → 🦗 → 🐸 → 🐍 >> La cadena alimentaria >> La flecha señala hacia dónde va la energía: del que es comido al que come. En la vida real muchas cadenas se cruzan y forman una red.
? En la cadena hierba → grillo → rana, ¿qué come la rana?|Grillos|Hierba|Las dos cosas|La flecha va del que es comido al que come.
pir:🌿 1000,🦗 100,🐸 10,🐍 1 >> Solo pasa la décima parte >> La hierba guarda mil unidades de energía. Al grillo le llegan cerca de cien. El resto se gasta en vivir y se va como calor. Por eso siempre hay menos cazadores que presas.
= Las plantas tienen 5000 unidades. ¿Cuánto llega a quien come herbívoros?|A los herbívoros llega el 10 %: 5000 ÷ 10 = 500|Al que se come al herbívoro, otra décima parte|500 ÷ 10 = 50 unidades
? Un pasto tiene 2000 unidades. ¿Cuántas llegan a la vaca?|200|2000|20|Divide entre 10 una sola vez.
cic:☁️ Aire,🌿 Plantas,🐄 Animales,🍄 Restos >> La materia da vueltas >> La energía se pierde como calor, pero el carbono se recicla. Las plantas lo toman del aire, los animales se las comen, y al respirar y descomponerse vuelve al aire.
? ¿Cómo sale el carbono del aire hacia los seres vivos?|Por la fotosíntesis|Por la respiración|Por la lluvia|¿Quién toma CO₂ para hacer su alimento?
li:Mutualismo: ganan los dos (+ +)¦Comensalismo: gana uno, al otro le da igual (+ 0)¦Parasitismo: uno gana y el otro pierde (+ −)¦Competencia: los dos salen perjudicados (− −) >> Cómo se relacionan >> La abeja y la flor ganan las dos. El ave que anida en un árbol gana sin afectarlo. La garrapata le hace daño al perro. Y dos plantas juntas pelean por la luz.
? Un piojo en tu cabeza es un ejemplo de…|parasitismo|comensalismo|mutualismo|El piojo gana y tú sales perjudicado.
e:🐸 ❌ 🦟 📈 >> Si quitas una pieza, se mueve todo >> Sin ranas hay más mosquitos y menos comida para las culebras. Una especie invasora hace algo parecido: como aquí nadie se la come, crece sin control. Así llegó el pez león al Caribe.
gei:1 >> El efecto invernadero >> La luz del sol calienta la Tierra, y parte de ese calor queda atrapado por gases como el CO₂. Es natural y nos permite vivir. El problema es que al quemar petróleo, carbón y bosques le ponemos una cobija más gruesa.
? ¿Qué pasaría sin nada de efecto invernadero?|La Tierra sería muy fría|La Tierra sería más caliente|Todo seguiría igual|Los gases son la cobija.
e:🌫️ 🏔️ 💧 >> Lo que tenemos en casa >> Colombia tiene cerca de la mitad de los páramos del mundo. Sus frailejones atrapan el agua de la niebla y la sueltan poco a poco. Mucha del agua que toman las ciudades nace allí.
? Queman un páramo para sembrar. ¿Qué se afecta primero?|El agua de los ríos|La cantidad de sol|El tamaño de la montaña|¿Qué guarda el páramo como una esponja?
`.trim();

/* ---------- visuales de biología ---------- */
function shTx(c,s,x,y,px,col,al,w){c.font=(w||700)+" "+px+"px "+SH_F;c.fillStyle=col||"#1E1B4B";c.textAlign=al||"center";c.textBaseline="middle";c.fillText(s,x,y);}
function shRod(c,x,y,l,col,dup,g){c.strokeStyle=col;c.lineCap="round";c.lineWidth=Math.min(5,g*.34);if(dup){[-1,1].forEach(function(q){c.beginPath();c.moveTo(x-q*g*.27,y-l/2);c.lineTo(x+q*g*.27,y+l/2);c.stroke();});}else{c.beginPath();c.moveTo(x,y-l/2);c.lineTo(x,y+l/2);c.stroke();}}
/* célula con cromosomas: P = lista de [largo, 0 azul | 1 rosado] */
function shCell(c,x,y,r,P,dup){c.fillStyle="#FEF3C7";c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle="#D97706";c.lineWidth=2.5;c.stroke();const g=Math.min(dup?15:12,r*1.6/P.length);P.forEach(function(p,i){shRod(c,x+(i-(P.length-1)/2)*g,y,r*(p[0]?.95:.5),p[1]?"#DB2777":"#4F46E5",dup,g);});}
Object.assign(SH_D,{
 /* célula animal (a) o vegetal (v) con sus partes */
 cel:function(c,B,a,t){const v=a==="v",h=Math.min(B.h,B.w*.72),y0=B.y+(B.h-h)/2,lw=Math.min(150,B.w*.45),w=B.w-lw-22,x=B.x+12+w/2,y=y0+h/2,rx=w/2-4,ry=Math.min(h/2-14,rx*.95);shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  const E=function(px,py,ax,ay,f,s,rot,lw2){c.beginPath();c.ellipse(x+px*rx,y+py*ry,ax*rx,ay*ry,rot||0,0,7);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=lw2||2.5;c.stroke();}};
  if(v){c.fillStyle="#DCFCE7";agRR(c,x-rx,y-ry,rx*2,ry*2,14);c.fill();c.strokeStyle="#15803D";c.lineWidth=8;c.stroke();agRR(c,x-rx+7,y-ry+7,rx*2-14,ry*2-14,9);c.strokeStyle="#F59E0B";c.lineWidth=2.5;c.stroke();E(.12,.05,.44,.52,"#BAE6FD","#0284C7");}else E(0,0,1,1,"#FFF7ED","#F59E0B",0,5);
  const nx=v?-.62:-.1,ny=v?-.45:-.05,nr=v?.22:.33;E(nx,ny,nr,nr*rx/ry,"#C4B5FD","#6D28D9");E(nx+.04,ny,nr*.36,nr*.36*rx/ry,"#6D28D9");
  (v?[[-.6,.55,.5],[.72,-.66,-.4]]:[[.55,.42,.6],[-.5,.6,-.4],[.52,-.55,-.5]]).forEach(function(m){E(m[0],m[1],.19,.11*rx/ry,"#FCA5A5","#B91C1C",m[2],2);c.save();c.translate(x+m[0]*rx,y+m[1]*ry);c.rotate(m[2]);c.beginPath();for(let i=-4;i<=4;i++)c.lineTo(i*.035*rx,(i%2?.05:-.05)*rx);c.strokeStyle="#B91C1C";c.lineWidth=1.5;c.stroke();c.restore();});
  if(v)[[-.1,-.76,.1],[.76,.12,1.5],[.2,.78,0]].forEach(function(m){E(m[0],m[1],.16,.1*rx/ry,"#4ADE80","#166534",m[2],2);});
  (v?[[-.72,.1],[-.5,.15],[-.66,.24],[.45,-.72],[-.15,.7],[.66,.72]]:[[.1,-.72],[-.4,-.62],[.3,.1],[-.7,.1],[.05,.65],[.75,0],[-.62,-.3],[.35,.72]]).forEach(function(m){c.fillStyle="#0F766E";c.beginPath();c.arc(x+m[0]*rx,y+m[1]*ry,3.2,0,7);c.fill();});
  const L=v?[["#15803D","Pared"],["#F59E0B","Membrana"],["#38BDF8","Vacuola"],["#4ADE80","Cloroplasto"],["#8B5CF6","Núcleo"],["#F87171","Mitocondria"],["#0F766E","Ribosomas"]]:[["#8B5CF6","Núcleo"],["#F87171","Mitocondria"],["#0F766E","Ribosomas"],["#F59E0B","Membrana"]],st=Math.min(34,(h-20)/L.length);
  L.forEach(function(l,i){const k=shIn(t,.3+i*.45),Y=y+(i-(L.length-1)/2)*st,X=B.x+B.w-lw;c.globalAlpha=k;c.fillStyle=l[0];c.beginPath();c.arc(X+4,Y,6.5,0,7);c.fill();shTx(c,l[1],X+17,Y+1,Math.min(17,st*.62),"#1E1B4B","left");c.globalAlpha=1;});},
 /* mitosis y meiosis con 4 cromosomas de ejemplo y las cuentas reales */
 div:function(c,B,a,t){const me=a==="mei",h=Math.min(B.h,B.w*.85),y0=B.y+(B.h-h)/2,n=me?3:2,r=Math.min(me?h*.115:h*.17,B.w*.1),X=function(u){return B.x+B.w*.16+B.w*.82*u;},Y=function(i){return y0+h*(me?[.17,.5,.82][i]:[.27,.74][i]);},M=[[1,0],[1,1],[0,0],[0,1]],P=[[1,0],[0,1]],Q=[[1,1],[0,0]];shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  const R=me?[[[.5,M,1]],[[.25,P,1],[.75,Q,1]],[[.11,P],[.37,P],[.63,Q],[.89,Q]]]:[[[.5,M,1]],[[.25,M],[.75,M]]];
  R.forEach(function(row,i){const k=shIn(t,.2+i*1.3);if(k<=0)return;c.globalAlpha=k;shTx(c,i&&me?"23":"46",B.x+B.w*.08,Y(i)-1,19,i&&me?"#BE185D":"#4338CA");row.forEach(function(z,j){if(i){const pr=R[i-1][Math.floor(j/2)];shArrow(c,X(pr[0])+(j%2?1:-1)*r*.9,Y(i-1)+r+4,X(z[0]),Y(i)-r-5,"#94A3B8",2.5);}shCell(c,X(z[0]),Y(i),r*(i?1:me?1.3:1.1),z[1],z[2]);});c.globalAlpha=1;});},
 /* doble hélice que gira; pares A-T y C-G */
 adn:function(c,B,a,t){const h=Math.min(B.h,210),y0=B.y+(B.h-h)/2,y=y0+h*.45,A=h*.27,x0=B.x+20,w=B.w-40,n=13,S="ACGTTAGCATCGA",K={A:["#DC2626","T"],T:["#2563EB","A"],C:["#CA8A04","G"],G:["#15803D","C"]},F=function(u){return u*7.2+t*.7;};shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  for(let i=0;i<n;i++){const u=(i+.5)/n,s=Math.sin(F(u)),x=x0+u*w,l=S[i],m=K[l][1],y1=y-A*s,y2=y+A*s;c.lineWidth=5;c.strokeStyle=K[l][0];c.beginPath();c.moveTo(x,y1);c.lineTo(x,y);c.stroke();c.strokeStyle=K[m][0];c.beginPath();c.moveTo(x,y);c.lineTo(x,y2);c.stroke();}
  [1,-1].forEach(function(q){c.strokeStyle=q>0?"#6D28D9":"#DB2777";c.lineWidth=6;c.lineCap="round";c.beginPath();for(let i=0;i<=70;i++)c.lineTo(x0+w*i/70,y-q*A*Math.sin(F(i/70)));c.stroke();});
  [["A","T"],["C","G"]].forEach(function(p,i){const x=B.x+B.w*(i?.7:.3),Y=y0+h-22;c.fillStyle=K[p[0]][0];agRR(c,x-34,Y-13,34,26,7);c.fill();c.fillStyle=K[p[1]][0];agRR(c,x,Y-13,34,26,7);c.fill();shTx(c,p[0],x-17,Y+1,17,"#fff");shTx(c,p[1],x+17,Y+1,17,"#fff");});},
 /* cuadro de Punnett: pun:Aa,Aa · sangre: pun:AO,BO */
 pun:function(c,B,a,t){const p=a.split(","),bl=/[BO]/.test(a),s=Math.min(B.w,B.h),h=s,y0=B.y+(B.h-h)/2,u=(s-46)/3,x0=B.x+(B.w-u*3)/2,yy=y0+8,ph=function(g){return bl?g==="OO"?"O":g.replace("O",""):/[A-Z]/.test(g)?"D":"r";},col={D:["#DDD6FE","#4C1D95"],r:["#FEF08A","#713F12"],A:["#FECACA","#7F1D1D"],B:["#BFDBFE","#1E3A8A"],AB:["#E9D5FF","#581C87"],O:["#E2E8F0","#1E293B"]};shCard(c,Math.min(x0-14,B.x+(B.w-s)/2),y0,Math.max(u*3+28,s),h,20,"#F8FAFC");
  [0,1].forEach(function(i){shTx(c,p[0][i],x0+u*(i+1.5),yy+u/2,u*.5,"#4338CA");shTx(c,p[1][i],x0+u/2,yy+u*(i+1.5),u*.5,"#BE185D");});let cnt={};
  for(let i=0;i<4;i++){const m=i%2,f=i>>1,g=[p[0][m],p[1][f]].sort().join(""),q=ph(g),k=shIn(t,.8+i*.6);cnt[q]=(cnt[q]||0)+1;if(k<=0)continue;c.globalAlpha=k;c.fillStyle=col[q][0];agRR(c,x0+u*(m+1)+3,yy+u*(f+1)+3,u-6,u-6,10);c.fill();shTx(c,g,x0+u*(m+1.5),yy+u*(f+1.5),u*.4,col[q][1]);c.globalAlpha=1;}
  const k=shIn(t,3.4);c.globalAlpha=k;shTx(c,bl?"Sangre: "+Object.keys(cnt).sort().join(", "):(cnt.D||0)+" dominante · "+(cnt.r||0)+" recesivo",x0+u*1.5,yy+u*3+18,14,"#1E1B4B");c.globalAlpha=1;},
 /* selección natural en tres momentos: escarabajos (v) o bacterias (b) */
 sel:function(c,B,a,t){const b=a==="b",h=Math.min(B.h,B.w*.75),y0=B.y+(B.h-h)/2,R=b?[["Al inicio","ssssrsss"],["Antibiótico","xxxxrxxx"],["Después","rrrrrrrr"]]:[["Al inicio","ssrsssrs"],["Después","srrsrrsr"],["Más tarde","rrrrsrrr"]],lw=Math.min(98,B.w*.29),n=8,u=(B.w-lw-22)/n,rh=h/3;shCard(c,B.x,y0,B.w,h,20,b?"#F8FAFC":"#EAD7C0");
  R.forEach(function(r,i){const k=shIn(t,.2+i*1.4),y=y0+rh*(i+.5);if(k<=0)return;c.globalAlpha=k;shTx(c,r[0],B.x+12,y+1,14,"#1E1B4B","left");r[1].split("").forEach(function(z,j){const x=B.x+lw+12+u*(j+.5),s=Math.min(u*.42,rh*.3);c.globalAlpha=k*(z==="x"?.35:1);const res=z==="r";
    if(b){c.fillStyle=res?"#DC2626":"#0EA5E9";agRR(c,x-s*.62,y-s,s*1.24,s*2,s*.62);c.fill();c.strokeStyle="#1E293B";c.lineWidth=1.5;c.stroke();}else{c.fillStyle=res?"#78350F":"#22C55E";c.beginPath();c.ellipse(x,y,s*.72,s,0,0,7);c.fill();c.strokeStyle="#1C1917";c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(x,y-s*.45);c.lineTo(x,y+s);c.stroke();c.fillStyle="#1C1917";c.beginPath();c.arc(x,y-s*.86,s*.36,0,7);c.fill();}
    if(z==="x"){c.globalAlpha=k;c.strokeStyle="#334155";c.lineWidth=2.5;c.beginPath();c.moveTo(x-s*.7,y-s*.7);c.lineTo(x+s*.7,y+s*.7);c.moveTo(x+s*.7,y-s*.7);c.lineTo(x-s*.7,y+s*.7);c.stroke();}});c.globalAlpha=1;});},
 /* pirámide de energía, de abajo hacia arriba */
 pir:function(c,B,a,t){const L=a.split(","),n=L.length,h=Math.min(B.h,B.w*.8),y0=B.y+(B.h-h)/2,rh=(h-24)/n,C=["#16A34A","#CA8A04","#EA580C","#DC2626"];shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");const W=B.w*.66,x=B.x+14+W/2;L.forEach(function(l,i){const k=shIn(t,.2+i*.8);if(k<=0)return;const w=W*(1-i*.19),y=y0+h-12-rh*(i+1);c.globalAlpha=k;c.fillStyle=C[i%4];agRR(c,x-w/2,y+2,w,rh-4,8);c.fill();shTx(c,l,x,y+rh/2+1,Math.min(22,rh*.55),"#fff");if(i)shTx(c,"🔥 −90 %",B.x+B.w-12,y+rh,Math.min(14,B.w*.043),"#9A3412","right");c.globalAlpha=1;});},
 /* ciclo de 3 a 5 pasos: cic:☁️ Aire,🌿 Plantas,… */
 cic:function(c,B,a,t){const L=a.split(","),n=L.length,h=Math.min(B.h,B.w*.85),y0=B.y+(B.h-h)/2,cx=B.x+B.w/2,cy=y0+h/2,rx=B.w*.33,ry=h*.33,P=L.map(function(_,i){const g=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(g)*rx,cy+Math.sin(g)*ry];});shCard(c,B.x,y0,B.w,h,20,"#F8FAFC");
  P.forEach(function(p,i){const q=P[(i+1)%n],k=shIn(t,.6+i*.7);if(k>.05){const dx=q[0]-p[0],dy=q[1]-p[1],s=.33;c.globalAlpha=k;shArrow(c,p[0]+dx*s,p[1]+dy*s,p[0]+dx*(s+(1-2*s)*k),p[1]+dy*(s+(1-2*s)*k),"#0D9488",5);c.globalAlpha=1;}});
  P.forEach(function(p,i){const j=L[i].indexOf(" ");c.globalAlpha=shIn(t,.2+i*.7);shTx(c,L[i].slice(0,j),p[0],p[1]-9,30,"#1E1B4B");shTx(c,L[i].slice(j+1),p[0],p[1]+18,14,"#1E1B4B");c.globalAlpha=1;});},
 /* efecto invernadero */
 gei:function(c,B,a,t){const h=Math.min(B.h,B.w*.75),y0=B.y+(B.h-h)/2,g=y0+h-34,ly=y0+h*.36,X=function(u){return B.x+B.w*u;};shCard(c,B.x,y0,B.w,h,20,"#E0F2FE");c.save();agRR(c,B.x,y0,B.w,h,20);c.clip();c.fillStyle="rgba(148,163,184,.45)";c.fillRect(B.x,ly-15,B.w,30);c.fillStyle="#65A30D";c.fillRect(B.x,g,B.w,40);c.restore();shTx(c,"Gases: CO₂…",X(.97),ly+1,14,"#1E293B","right");shTx(c,"☀️",B.x+30,y0+27,36);
  const k1=shIn(t/1.2,.2),k2=shIn(t/1.2,1.3),k3=shIn(t/1.2,2.3),A=function(x1,y1,x2,y2,k,col){if(k>.05)shArrow(c,x1,y1,x1+(x2-x1)*k,y1+(y2-y1)*k,col,6);};A(X(.17),y0+44,X(.33),g-3,k1,"#EAB308");A(X(.45),g-4,X(.5),y0+14,k2,"#DC2626");A(X(.62),g-4,X(.68),ly+19,k2,"#DC2626");A(X(.75),ly+19,X(.81),g-4,k3,"#DC2626");
  c.globalAlpha=k1;shTx(c,"Entra luz",X(.3),g+18,14,"#fff");c.globalAlpha=k3;shTx(c,"El calor se devuelve",X(.72),g+18,14,"#fff");c.globalAlpha=1;},
 /* difusión: de donde hay mucho a donde hay poco */
 mem:function(c,B,a,t){const h=Math.min(B.h,200),y0=B.y+(B.h-h)/2,cx=B.x+B.w/2,q=t%9;shCard(c,B.x,y0,B.w,h,20,"#F0F9FF");shTx(c,"Mucho",B.x+B.w*.24,y0+20,16,"#0369A1");shTx(c,"Poco",B.x+B.w*.76,y0+20,16,"#0369A1");for(let i=0;i<8;i++){const y=y0+38+(h-50)*(i+.5)/8;c.strokeStyle="#F59E0B";c.lineWidth=3;[-1,1].forEach(function(s){c.fillStyle="#FBBF24";c.beginPath();c.arc(cx+s*9,y,5,0,7);c.fill();c.beginPath();c.moveTo(cx+s*5,y);c.lineTo(cx+s,y);c.stroke();});}
  for(let i=0;i<18;i++){const u=(i*37%18+.5)/18,row=(i%6+.5)/6,x1=B.x+14+u*(B.w/2-46),pass=i%2===0&&i<17,k=pass?Math.max(0,Math.min(1,(q-1-i*.22)/1.8)):0,x2=cx+28+u*(B.w/2-46);c.fillStyle="#2563EB";c.beginPath();c.arc(x1+(x2-x1)*k+Math.sin(t*1.7+i*2)*3,y0+42+(h-58)*row+Math.cos(t*1.4+i)*3,6,0,7);c.fill();}}
});
/* en un celular el lienzo (520 px) se encoge: estos dibujos se componen en una caja más angosta y se amplían, para que las letras se lean */
[["cel",290],["div",290],["adn",290],["pun",270],["sel",290],["pir",290],["cic",290],["gei",290],["mem",290],["mov",300],["fz",300],["enl",370],["vs",350],["li",350],["li2",340],["f",350]].forEach(function(z){const g=SH_D[z[0]];SH_D[z[0]]=function(c,B,a,t,k){const f=Math.max(1,B.w/z[1]);c.save();c.scale(f,f);g(c,{x:B.x/f,y:B.y/f,w:B.w/f,h:B.h/f},a,t,k);c.restore();};});
