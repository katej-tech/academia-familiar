"use strict";
/* ============ BASES (lo que se necesita saber antes de 10.º) ============
   Temas z1–z10 con g:9: no cuentan en el programa del grado; son la previa de conocimientos y los requisitos de otros temas (MG_PRE).
   En los generadores, una opción errada puede ser [valor, "qué proceso falló"]: así la app sabe QUÉ hizo mal y no solo que falló.
   Prefijos: mg (contenido), z (ids). */
const MG_PARTS=[["N","🔢","Números",["z1","z2","z3","z4"]],["A","✖️","Álgebra",["z5","z6","z10"]],["G","📐","Geometría y plano",["z7","z8","z9"]]];
const MG_PRE={m1:["z2","z4","z8"],m2:["z9","z4","m1"],m3:["m2","z3"],m4:["m2","z6"],m5:["m3","z7"],m6:["m3","z2","z5"],m7:["m3","z6"],m8:["z7","z1"],m9:["m8","z10"],m10:["z5","z7"],
 e1:["z2"],e2:["e1"],e3:["z2","z4"],e4:["z1"],f1:["z4","m2"],f2:["z6"],f3:["f2","z3"],f4:["z6"],f5:["f4"],q2:["q1"],q3:["z4"],q4:["q3"],
 z3:["z1"],z4:["z2"],z5:["z1"],z6:["z5"],z7:["z1"],z9:["z3","z8"],z10:["z5"],a2:["a1"],a3:["a2"],a13:["a4"],a14:["a4"],c1:["a4","a13"],c2:["c1","a14"],c3:["a16"],c4:["a20"],c5:["a5","a18"]};
const mgX=function(c,k){return (c===1?"":c===-1?"−":mgM(c))+(k||"x");};

mgT("z1",9,"MA",0,"➕","Enteros y orden de las operaciones",`
num:-3,5 >> En la recta, sumar es ir a la derecha y restar es ir a la izquierda.
f:−7 + 4 = −3 >> Si los signos son distintos, resta los números y deja el signo del más grande.
f:5 − (−3) = 5 + 3 >> Quitar una deuda es ganar: menos con menos se vuelve más.
li:− × − = +¦− × + = −¦+ × + = + >> Al multiplicar, signos iguales dan más y signos distintos dan menos.
f:2 + 3 × 4 = 14 >> Primero se multiplica y se divide. Al final se suma y se resta.`,"−2 + 3 × (4 − 6): primero el paréntesis, −2. Luego 3 × (−2) = −6. Al final, −2 − 6 = −8.");
MG_G.z1=[function(){const a=mgR(5,15),b=mgR(2,a-1),r=-a+b;return mgS("Sumar con signos","¿Cuánto es −"+a+" + "+b+"?",mgM(r),[[mgM(-a-b),"Sumas los números aunque los signos son distintos"],[mgM(-r),"Restas bien, pero dejas el signo equivocado"],mgM(a+b),mgM(r-1)],"Signos distintos: "+a+" − "+b+" = "+(a-b)+", con el signo del más grande.");},
 function(){const a=mgR(2,9),b=mgR(2,9);return mgS("Restar un negativo","¿Cuánto es "+a+" − (−"+b+")?",mgM(a+b),[[mgM(a-b),"No cambias el signo al quitar el paréntesis"],[mgM(-a-b),"Cambias el signo de todo, no solo del segundo número"],mgM(b-a),mgM(a+b+1)],"Menos con menos se vuelve más: "+a+" + "+b+" = "+(a+b)+".");},
 function(){const a=mgR(2,9),b=mgR(2,9),n=Math.random()<.6;return mgS("Multiplicar con signos","¿Cuánto es (−"+a+") × ("+(n?"−":"")+b+")?",mgM(n?a*b:-a*b),[[mgM(n?-a*b:a*b),"Confundes la regla de los signos al multiplicar"],[mgM(n?-a-b:b-a),"Sumas en vez de multiplicar"],mgM(a*b+a),mgM(-(a*b+b))],n?"Signos iguales dan positivo.":"Signos distintos dan negativo.");},
 function(){const a=mgR(2,9),b=mgR(2,6),c=mgR(2,6);return mgS("Orden de las operaciones","¿Cuánto es "+a+" + "+b+" × "+c+"?",mgM(a+b*c),[[mgM((a+b)*c),"Operas de izquierda a derecha, sin hacer primero la multiplicación"],[mgM(a+b+c),"Sumas todo en vez de multiplicar"],mgM(a*b+c),mgM(a+b*c+b),mgM(a+b*c+1),mgM(a+b*c-2)],"Primero "+b+" × "+c+" = "+b*c+", y luego + "+a+" = "+(a+b*c)+".");}];

mgT("z2",9,"MA",0,"🍕","Fracciones",`
frac:3,4 >> El número de abajo dice en cuántas partes iguales se partió. El de arriba, cuántas se toman.
frac:2,4|1,2 >> Dos cuartos y un medio son la misma cantidad. Se llaman equivalentes.
f:1/2 + 1/3 = 3/6 + 2/6 = 5/6 >> Para sumar, las partes deben ser del mismo tamaño: busca un denominador común.
f:2/3 × 4/5 = 8/15 >> Para multiplicar, va derecho: arriba con arriba y abajo con abajo.
f:2/3 ÷ 4/5 = 2/3 × 5/4 >> Para dividir, voltea la segunda fracción y multiplica.`,"150/180: los dos se dividen entre 30. 150 ÷ 30 = 5 y 180 ÷ 30 = 6. Queda 5/6.");
MG_G.z2=[function(){const P=pick([[1,2,1,3],[1,2,1,5],[2,3,1,4],[3,4,1,3],[2,5,1,2],[1,3,2,5],[3,5,1,4],[1,4,2,3]]),a=P[0],b=P[1],c=P[2],d=P[3];return mgS("Sumar fracciones","¿Cuánto es "+a+"/"+b+" + "+c+"/"+d+"?",mgFr(a*d+c*b,b*d),[[mgFr(a+c,b+d),"Sumas arriba con arriba y abajo con abajo"],[mgFr(a+c,b*d),"Cambias el denominador, pero no conviertes los numeradores"],mgFr(a*c,b*d),mgFr(a*d+c*b+1,b*d)],"Con denominador "+b*d+": "+a*d+"/"+b*d+" + "+c*b+"/"+b*d+" = "+(a*d+c*b)+"/"+b*d+".");},
 function(){const P=pick([[2,3,4,5],[3,4,1,5],[2,5,3,7],[1,2,3,5],[3,7,2,5],[5,6,1,4]]),a=P[0],b=P[1],c=P[2],d=P[3];return mgS("Multiplicar fracciones","¿Cuánto es "+a+"/"+b+" × "+c+"/"+d+"?",mgFr(a*c,b*d),[[mgFr(a*d,b*c),"Multiplicas en cruz: eso es dividir"],[mgFr(a+c,b+d),"Sumas en vez de multiplicar"],mgFr(a*c,b+d),mgFr(a*c+1,b*d)],"Arriba con arriba y abajo con abajo: "+a*c+"/"+b*d+".");},
 function(){const P=pick([[2,3,4,5],[3,4,2,5],[1,2,3,7],[5,6,2,7],[3,5,4,7]]),a=P[0],b=P[1],c=P[2],d=P[3];return mgS("Dividir fracciones","¿Cuánto es "+a+"/"+b+" ÷ "+c+"/"+d+"?",mgFr(a*d,b*c),[[mgFr(a*c,b*d),"Multiplicas directo: falta voltear la segunda fracción"],[mgFr(b*c,a*d),"Volteas la primera fracción en vez de la segunda"],mgFr(a+d,b+c),mgFr(a*d+1,b*c)],"Voltea la segunda: "+a+"/"+b+" × "+d+"/"+c+" = "+a*d+"/"+b*c+".");},
 function(){const f=pick([[5,6],[2,3],[3,4],[1,3],[4,5],[7,12]]),k=pick([4,6,10,15]),a=f[0],b=f[1];return mgS("Simplificar","Simplifica "+a*k+"/"+b*k+" al máximo.",a+"/"+b,[[a+"/"+b*k,"Divides solo el número de arriba"],[a*k+"/"+b,"Divides solo el número de abajo"],[a*2+"/"+b*2,"Simplificas, pero no hasta el final"],b+"/"+a],"Los dos se dividen entre "+k+": queda "+a+"/"+b+".");}];

mgT("z3",9,"MA",0,"⚡","Potencias y raíces",`
f:2⁵ = 2·2·2·2·2 = 32 >> El exponente dice cuántas veces se repite la multiplicación.
f:x³ · x² = x⁵ >> Con la misma base, al multiplicar se suman los exponentes.
cuad:4 >> Cuatro al cuadrado es el área de un cuadrado de lado cuatro: dieciséis.
f:√16 = 4 >> La raíz hace lo contrario: te dan el área y buscas el lado.
f:√(9 + 16) = √25 = 5 >> Con una suma adentro, primero se suma. No se saca la raíz de cada parte.`,"√(6² + 8²): 36 + 64 = 100. La raíz de 100 es 10. No es 6 + 8 = 14.");
const MG_UP=function(n){return String(n).split("").map(function(d){return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d];}).join("");};
MG_G.z3=[function(){const b=mgR(2,5),n=b===2?mgR(3,5):b===5?3:mgR(3,4),r=Math.pow(b,n);return mgS("Calcular potencias","¿Cuánto es "+b+MG_UP(n)+"?",""+r,[[""+b*n,"Multiplicas la base por el exponente"],[""+Math.pow(b,n-1),"Repites la multiplicación una vez menos"],""+(r+b),""+Math.pow(n,b),""+(r-b)],b+" multiplicado por sí mismo, "+n+" veces: "+r+".");},
 function(){const a=mgR(2,6),b=mgR(3,7);return mgS("Multiplicar potencias","¿Cuánto es x"+MG_UP(a)+" · x"+MG_UP(b)+"?","x"+MG_UP(a+b),[["x"+MG_UP(a*b),"Multiplicas los exponentes en vez de sumarlos"],["2x"+MG_UP(a+b),"Sumas las x: la base no cambia"],"x"+MG_UP(Math.abs(a-b)||a+b+1),"x"+MG_UP(a+b+2)],"Misma base: se suman los exponentes, "+a+" + "+b+" = "+(a+b)+".");},
 function(){const n=mgR(5,13),q=n*n;return mgS("Raíz cuadrada","¿Cuánto es √"+q+"?",""+n,[[mgFr(q,2).indexOf("/")<0?mgFr(q,2):String(q/2).replace(".",","),"Divides entre 2 en vez de buscar la raíz"],""+(n+1),""+(n-1),""+n*2],n+" × "+n+" = "+q+".");},
 function(){const T=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);return mgS("Raíz de una suma","¿Cuánto es √("+T[0]*T[0]+" + "+T[1]*T[1]+")?",""+T[2],[[""+(T[0]+T[1]),"Sacas la raíz de cada parte y luego sumas"],[""+T[2]*T[2],"Sumas, pero olvidas sacar la raíz"],""+(T[2]+1),""+(T[1]-T[0])],"Primero suma: "+T[2]*T[2]+". Su raíz es "+T[2]+".");}];

mgT("z4",9,"MA",0,"⚖️","Proporciones y porcentajes",`
e:🥤 🥤 🥤 >> Si 1 jugo cuesta 2 mil, 3 jugos cuestan 6 mil. Todo se multiplica por el mismo número: es proporcional.
f:3 → 12¦5 → 20 >> Truco: averigua primero cuánto vale uno. Aquí uno vale cuatro.
f:20 % = 20/100 = 0,2 >> Por ciento significa de cada cien.
f:20 % de 50 = 0,2 × 50 = 10 >> Para sacar un porcentaje, conviértelo en decimal y multiplica.
e:👷 👷 👷 👷 🏠 ⏱️ >> Ojo: con más obreros se tarda menos. Esa proporción es inversa.`,"180° son media vuelta. ¿Y 45°? 45 ÷ 180 = 1/4: es la cuarta parte de media vuelta.");
MG_G.z4=[function(){const u=mgR(3,9),a=mgR(2,5),b=a+mgR(2,5);return mgS("Regla de tres directa",a+" cuadernos cuestan "+a*u+" mil pesos. ¿Cuánto cuestan "+b+"?",b*u+" mil",[[a*u+(b-a)+" mil","Sumas la diferencia en vez de multiplicar"],[a*u*b+" mil","Multiplicas todo sin averiguar cuánto vale uno"],(b*u-u)+" mil",(b*u+u)+" mil"],"Uno vale "+a*u+" ÷ "+a+" = "+u+". Entonces "+b+" × "+u+" = "+b*u+".");},
 function(){const p=pick([10,20,25,30,40,75]),n=mgR(2,9)*20,r=n*p/100;return mgS("Porcentaje de una cantidad","¿Cuánto es el "+p+" % de "+n+"?",mgM(r),[[mgM(Math.abs(n-p)),"Restas el porcentaje como si fuera un número cualquiera"],[mgM(n-r===r?r+7:n-r),"Das lo que queda, no el porcentaje que te piden"],mgM(r*2),mgM(r+5)],p+" % = "+String(p/100).replace(".",",")+". Y "+String(p/100).replace(".",",")+" × "+n+" = "+r+".");},
 function(){const p=pick([10,20,30,40]),n=mgR(4,12)*10,d=n*p/100;return mgS("Descuentos","Unos audífonos de "+n+" mil tienen "+p+" % de descuento. ¿Cuánto pagas?",(n-d)+" mil",[[d+" mil","Das el descuento y no el precio final"],[(n+d)+" mil","Sumas el descuento en vez de restarlo"],[(n-p)+" mil","Restas el porcentaje como si fueran pesos"],(n-d-5)+" mil",(n-d+3)+" mil"],"El descuento es "+d+" mil. "+n+" − "+d+" = "+(n-d)+" mil.");},
 function(){const P=pick([[4,6,3],[6,4,8],[3,8,6],[2,12,4],[5,12,6],[10,3,5]]),r=P[0]*P[1]/P[2],w=P[1]*P[2]/P[0];return mgS("Proporción inversa",P[0]+" obreros terminan un muro en "+P[1]+" horas. ¿Cuánto tardan "+P[2]+" al mismo ritmo?",r+" horas",[[String(w).replace(".",",")+" horas","Tratas como directa una proporción inversa"],[P[1]+Math.abs(P[2]-P[0])+" horas","Sumas la diferencia de obreros a las horas"],(r+2)+" horas",(r+5)+" horas"],"El trabajo total es "+P[0]+" × "+P[1]+" = "+P[0]*P[1]+" horas de obrero. Entre "+P[2]+": "+r+" horas.");}];

mgT("z5",9,"MA",0,"🔤","Expresiones algebraicas",`
e:📦 📦 📦 🍎 🍎 >> Una letra es una caja con un número escondido. Tres cajas y dos manzanas se escribe 3x más 2.
f:3x + 2x = 5x >> Solo se juntan los que son iguales: cajas con cajas.
f:3x + 5 → no se junta >> Cajas con manzanas no se pueden sumar. Se quedan así.
f:3(x + 4) = 3x + 12 >> El número de afuera multiplica a todos los de adentro.
f:x = −3 → x² = (−3)² = 9 >> Al reemplazar la letra, usa paréntesis para no perder el signo.`,"2(x + 3) + 4x: reparte, 2x + 6 + 4x. Junta las x: 6x + 6.");
MG_G.z5=[function(){const a=mgR(2,7),b=mgR(2,9),c=mgR(2,6);return mgS("Términos semejantes","Simplifica: "+a+"x + "+b+" + "+c+"x",(a+c)+"x + "+b,[[(a+b+c)+"x","Juntas términos que no son semejantes"],[(a+c)+"x² + "+b,"Cambias el exponente al sumar"],a*c+"x + "+b,(a+c)+" + "+b+"x"],"Solo se juntan las x: "+a+"x + "+c+"x = "+(a+c)+"x. El "+b+" queda aparte.");},
 function(){const a=mgR(2,7),b=mgR(2,8);return mgS("Propiedad distributiva","¿A qué es igual "+a+"(x + "+b+")?",a+"x + "+a*b,[[a+"x + "+b,"Multiplicas solo el primer término del paréntesis"],[(a+b)+"x","Juntas términos que no son semejantes"],"x + "+a*b,a+"x + "+(a+b)],"El "+a+" multiplica a los dos: "+a+"·x y "+a+"·"+b+".");},
 function(){const a=mgR(2,4),x=mgR(2,5);return mgS("Reemplazar valores","Si x = −"+x+", ¿cuánto vale "+a+"x²?",mgM(a*x*x),[[mgM(-a*x*x),"El cuadrado de un negativo te queda negativo"],[mgM(a*a*x*x),"Multiplicas antes de elevar al cuadrado"],[mgM(-2*a*x),"Multiplicas por 2 en vez de elevar al cuadrado"],mgM(a*x)],"Primero (−"+x+")² = "+x*x+". Luego "+a+" × "+x*x+" = "+a*x*x+".");},
 function(){const a=mgR(5,12),b=mgR(1,4);return mgS("Quitar paréntesis","Simplifica: "+a+" − (x − "+b+")",(a+b)+" − x",[[(a-b)+" − x","Cambias solo el primer signo al quitar el paréntesis"],[(a-b)+" + x","No aplicas el menos a lo que está adentro"],(a+b)+" + x",(a*b)+" − x"],"El menos cambia todos los signos: "+a+" − x + "+b+" = "+(a+b)+" − x.");}];

mgT("z6",9,"MA",0,"🟰","Ecuaciones y despejes",`
e:⚖️ 📦 🍎 >> Una ecuación es una balanza en equilibrio. Lo que hagas de un lado, hazlo del otro.
f:x + 5 = 12¦x = 12 − 5 = 7 >> Si algo suma, réstalo en los dos lados.
f:3x = 21¦x = 21 ÷ 3 = 7 >> Si algo multiplica, divide los dos lados.
f:2x + 3 = 11¦2x = 8¦x = 4 >> Con dos operaciones: quita primero lo que suma y luego lo que multiplica.
f:v = d/t → d = v·t >> Con las fórmulas es igual: deja sola la letra que buscas.`,"5x − 4 = 21: suma 4 en los dos lados, 5x = 25. Divide entre 5: x = 5. Comprueba: 5·5 − 4 = 21.");
MG_G.z6=[function(){const a=mgR(2,6),x=mgR(2,9),b=mgR(2,9),c=a*x+b;return mgS("Ecuación de dos pasos","Resuelve: "+a+"x + "+b+" = "+c,"x = "+x,[["x = "+mgFr(c+b,a),"Pasas el término al otro lado sin cambiar la operación"],["x = "+mgM(c-b-a),"Restas el coeficiente en vez de dividir"],["x = "+(c-b),"Olvidas dividir al final"],"x = "+(x+1),"x = "+(x+2),"x = "+(x+3)],"Resta "+b+": "+a+"x = "+(c-b)+". Divide entre "+a+": x = "+x+".");},
 function(){const a=mgR(2,6),b=mgR(2,9)*a;return mgS("Cuando la x está dividida","Resuelve: x/"+a+" = "+b,"x = "+a*b,[["x = "+b/a,"Divides cuando debes hacer lo contrario: multiplicar"],["x = "+(b-a),"Restas en vez de multiplicar"],"x = "+(a+b),"x = "+(a*b+a)],"Lo contrario de dividir es multiplicar: "+b+" × "+a+" = "+a*b+".");},
 function(){const a=mgR(4,8),c=mgR(2,a-1),x=mgR(2,7),b=mgR(1,8),d=(a-c)*x+b;return mgS("x en los dos lados","Resuelve: "+a+"x + "+b+" = "+c+"x + "+d,"x = "+x,[["x = "+mgFr(d-b,a+c),"Sumas las x de los dos lados en vez de restarlas"],["x = "+mgFr(d+b,a-c),"Pasas el número al otro lado sin cambiar la operación"],"x = "+(x+2),"x = "+(x+1)],"Resta "+c+"x: "+(a-c===1?"":a-c)+"x + "+b+" = "+d+". Resta "+b+(a-c===1?"":" y divide entre "+(a-c))+": x = "+x+".");},
 function(){const F=pick([["v = d/t","t","t = d/v",["t = v/d","Inviertes la división al despejar"],["t = d·v","Multiplicas cuando debes dividir"],"t = d − v"],["F = m·a","a","a = F/m",["a = m/F","Inviertes la división al despejar"],["a = F·m","Multiplicas cuando debes dividir"],["a = F − m","Restas en vez de dividir"]],["y = x + b","x","x = y − b",["x = y + b","Pasas el término sin cambiar la operación"],["x = b − y","Inviertes el orden de la resta"],"x = y/b"],["A = b·h","h","h = A/b",["h = b/A","Inviertes la división al despejar"],["h = A·b","Multiplicas cuando debes dividir"],["h = A − b","Restas en vez de dividir"]]]);return mgS("Despejar fórmulas","De la fórmula "+F[0]+", despeja "+F[1]+".",F[2],F.slice(3),"Haz la operación contraria en los dos lados hasta dejar sola la "+F[1]+": "+F[2]+".");}];

mgT("z7",9,"MA",0,"🗺️","Plano cartesiano y función lineal",`
plano:0,0,3,2 >> Un punto tiene dos números: primero cuánto caminas a los lados y luego cuánto subes.
plano:-4,2,3,-3 >> Izquierda y abajo son negativos. Derecha y arriba son positivos.
f:y = 2x + 1 >> Una función es una máquina: entra la x y sale la y.
rec:2,1 >> Si haces muchas parejas y las unes, sale una recta.
li:x = 0 → y = 1¦x = 1 → y = 3¦x = 2 → y = 5 >> Mira la tabla: por cada paso de x, la y sube 2. Esa es la pendiente.`,"y = 3x − 2 con x = 4: primero 3 × 4 = 12, luego 12 − 2 = 10. El punto es (4, 10).");
MG_G.z7=[function(){const x=mgR(2,6);let y=mgR(1,6);if(y===x)y=x-1;const L=Math.random()<.5,U=Math.random()<.5,X=L?-x:x,Y=U?y:-y,f=function(a,b){return "("+mgM(a)+", "+mgM(b)+")";};return mgS("Ubicar puntos","Desde el centro caminas "+x+" a la "+(L?"izquierda":"derecha")+" y "+y+" hacia "+(U?"arriba":"abajo")+". ¿En qué punto quedas?",f(X,Y),[[f(Y,X),"Inviertes el orden: primero va la x y luego la y"],[f(-X,Y),"Confundes el signo de izquierda y derecha"],[f(X,-Y),"Confundes el signo de arriba y abajo"]],"Primero los lados: "+mgM(X)+". Luego subir o bajar: "+mgM(Y)+".");},
 function(){const m=mgR(2,5),x=mgR(2,6),b=mgR(1,8);return mgS("Evaluar la función","Si y = "+m+"x + "+b+", ¿cuánto vale y cuando x = "+x+"?",""+(m*x+b),[[""+(m+x+b),"Sumas en vez de multiplicar por x"],[""+m*(x+b),"Sumas antes de multiplicar"],[""+(+(m+""+x)+b),"Pegas los números en vez de multiplicar"],""+(m*x)],m+" × "+x+" = "+m*x+", más "+b+" = "+(m*x+b)+".");},
 function(){const m=mgR(2,6),b=mgR(1,7);return mgS("Leer una tabla","En una tabla, para x = 1, 2, 3 la y vale "+(m+b)+", "+(2*m+b)+", "+(3*m+b)+". ¿Cuánto sube la y por cada paso de x?",""+m,[[""+(m+b),"Tomas el primer valor en vez de mirar el cambio"],[""+2*m,"Mides el cambio en dos pasos, no en uno"],""+(m+1),""+(m+3+b),""+(m+2),""+(m-1)],(2*m+b)+" − "+(m+b)+" = "+m+". Siempre sube lo mismo.");},
 function(){const x=mgZ(-6,6),y=mgZ(-6,6),C=["Primero","Segundo","Tercero","Cuarto"],i=x>0?(y>0?0:3):(y>0?1:2);return mgS("Cuadrantes","¿En qué cuadrante está el punto ("+mgM(x)+", "+mgM(y)+")?",C[i],C.filter(function(_,j){return j!==i;}).map(function(c){return[c,"Confundes el signo o el orden de los cuadrantes"];}),"Primero (+, +), segundo (−, +), tercero (−, −) y cuarto (+, −).");}];

mgT("z8",9,"MA",0,"📐","Ángulos y triángulos",`
ang:60,vértice >> Un ángulo es la abertura entre dos rayos que salen del mismo punto. Se mide en grados.
ang:90,recto >> La esquina de una hoja mide 90 grados: es un ángulo recto.
li:Agudo: menos de 90°¦Recto: 90°¦Obtuso: más de 90°¦Llano: 180° >> Según la abertura, el ángulo tiene un nombre.
tri:a,b,c,A >> Los tres ángulos de cualquier triángulo suman 180 grados.
li:Un cuarto de vuelta: 90°¦Media vuelta: 180°¦Vuelta completa: 360° >> También puedes pensar en giros.`,"Un triángulo tiene ángulos de 50° y 60°. Van 110°. Para llegar a 180° faltan 70°.");
MG_G.z8=[function(){const a=mgR(4,8)*10,b=mgR(3,7)*10,r=180-a-b;return mgS("Suma de ángulos","Dos ángulos de un triángulo miden "+a+"° y "+b+"°. ¿Cuánto mide el tercero?",r+"°",[[(180-a)+"°","Restas solo uno de los dos ángulos"],[(a+b)+"°","Sumas los ángulos, pero no completas 180°"],[(360-a-b)+"°","Usas 360° en vez de 180°"],(r+15)+"°"],a+" + "+b+" = "+(a+b)+". 180 − "+(a+b)+" = "+r+"°.");},
 function(){const i=mgR(0,2),v=[mgR(15,80),90,mgR(100,170)][i],N=["Agudo","Recto","Obtuso","Llano"];return mgS("Tipos de ángulo","¿Qué tipo de ángulo mide "+v+"°?",N[i],N.filter(function(_,j){return j!==i;}).map(function(n){return[n,"Confundes los nombres de los ángulos"];}),"Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.");},
 function(){const c=Math.random()<.5,a=mgR(2,8)*10+5,T=c?90:180,o=c?180:90;return mgS("Complemento y suplemento","Dos ángulos forman juntos un ángulo "+(c?"recto":"llano")+". Uno mide "+a+"°. ¿Cuánto mide el otro?",(T-a)+"°",[[mgM(o-a)+"°","Confundes el ángulo recto (90°) con el llano (180°)"],[(360-a)+"°","Usas la vuelta completa"],[(T+a)+"°","Sumas en vez de restar"],(T-a+10)+"°",(T-a-5)+"°"],"Juntos suman "+T+"°: "+T+" − "+a+" = "+(T-a)+"°.");},
 function(){const f=pick([["un cuarto de vuelta",90,"dividir entre 4"],["media vuelta",180,"dividir entre 2"],["un tercio de vuelta",120,"dividir entre 3"],["tres cuartos de vuelta",270,"dividir entre 4 y tomar 3"],["un sexto de vuelta",60,"dividir entre 6"]]);return mgS("Giros","¿Cuántos grados son "+f[0]+"?",f[1]+"°",[90,180,120,270,60,45].filter(function(x){return x!==f[1];}).sort(function(){return Math.random()-.5;}).slice(0,3).map(function(x){return[x+"°","No relacionas la fracción de vuelta con 360°"];}),"La vuelta completa es 360°. Hay que "+f[2]+": "+f[1]+"°.");}];

mgT("z9",9,"MA",0,"📏","Pitágoras y semejanza",`
tri:cateto,cateto,hipotenusa,- >> En un triángulo con ángulo recto, los lados que forman la esquina se llaman catetos. El más largo es la hipotenusa.
f:c² = a² + b² >> Pitágoras dice: el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.
tri:3,4,5,- >> Tres al cuadrado es 9 y cuatro al cuadrado es 16. Suman 25, y la raíz de 25 es 5.
f:a² = c² − b² >> Si lo que falta es un cateto, se resta en vez de sumar.
f:3/6 = 4/8 = 5/10 >> Dos triángulos son semejantes si tienen la misma forma. Sus lados crecen todos en la misma proporción.`,"Una escalera de 5 m se apoya a 3 m de la pared. Altura² = 25 − 9 = 16. Llega a 4 m.");
const MG_TRP=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15]];
MG_G.z9=[function(){const T=pick(MG_TRP);return mgS("Hallar la hipotenusa","Los catetos de un triángulo rectángulo miden "+T[0]+" y "+T[1]+". ¿Cuánto mide la hipotenusa?",""+T[2],[[""+(T[0]+T[1]),"Sumas los catetos sin elevarlos al cuadrado"],[""+T[2]*T[2],"Olvidas sacar la raíz al final"],""+(T[2]+2),""+(T[1]-T[0]===T[2]?T[2]-1:T[1]+T[0]+1)],T[0]*T[0]+" + "+T[1]*T[1]+" = "+T[2]*T[2]+". Su raíz es "+T[2]+".");},
 function(){const T=pick(MG_TRP),s=T[2]*T[2]+T[0]*T[0];return mgS("Hallar un cateto","La hipotenusa mide "+T[2]+" y un cateto "+T[0]+". ¿Cuánto mide el otro cateto?",""+T[1],[[""+(T[2]-T[0]),"Restas los lados sin elevarlos al cuadrado"],["√"+s,"Sumas los cuadrados: si falta un cateto, se restan"],""+(T[1]+1),""+(T[1]+T[0]+2)],T[2]*T[2]+" − "+T[0]*T[0]+" = "+T[1]*T[1]+". Su raíz es "+T[1]+".");},
 function(){return mgS("Reconocer los lados",pick(["En un triángulo rectángulo, ¿cuál lado es la hipotenusa?","¿Cómo reconoces la hipotenusa de un triángulo rectángulo?","Te muestran un triángulo rectángulo acostado. ¿Dónde está la hipotenusa?"]),"El que está frente al ángulo de 90°",[["El que está abajo","Reconoces la hipotenusa por la posición del dibujo, no por el ángulo recto"],["Cualquiera de los que forman la esquina","Confundes los catetos con la hipotenusa"],["El más corto","Confundes la hipotenusa con el lado menor"]],"Siempre está frente al ángulo recto y es el lado más largo.");},
 function(){const a=mgR(2,6),b=a+mgR(1,5),k=mgR(2,4);return mgS("Semejanza","Dos triángulos son semejantes. Los lados de "+a+" y "+b+" del pequeño corresponden a "+a*k+" y x en el grande. ¿Cuánto vale x?",""+b*k,[[""+(b+a*k-a),"Sumas la diferencia en vez de multiplicar por la escala"],[""+(b+k),"Sumas la escala en vez de multiplicar"],""+(b*k+k),""+(a*k+b+1),""+(b*k+1),""+(b*k-1)],"La escala es "+a*k+" ÷ "+a+" = "+k+". Entonces x = "+b+" × "+k+" = "+b*k+".");}];

mgT("z10",9,"MA",0,"🧩","Productos notables y factorización",`
f:6x + 9 = 3(2x + 3) >> Factorizar es deshacer una multiplicación. Busca qué número cabe en los dos.
cuad:x,3 >> El cuadrado de x más 3 es un cuadrado de lado x más 3. Adentro hay cuatro pedazos.
f:(x + 3)² = x² + 6x + 9 >> Por eso aparecen el cuadrado del primero, el doble de los dos y el cuadrado del segundo.
f:x² − 25 = (x − 5)(x + 5) >> Una resta de cuadrados se parte en dos: uno con menos y otro con más.
f:x² + 5x + 6 = (x + 2)(x + 3) >> Aquí busca dos números que multiplicados den 6 y sumados den 5.`,"x² + 7x + 12: ¿qué números multiplicados dan 12 y sumados dan 7? 3 y 4. Queda (x + 3)(x + 4).");
MG_G.z10=[function(){const P=pick([[2,3],[3,4],[2,5],[5,3],[4,3],[3,2],[5,4]]),k=mgR(2,6),a=P[0],b=P[1];return mgS("Factor común","Factoriza: "+a*k+"x + "+b*k,k+"("+a+"x + "+b+")",[[k+"("+a+"x + "+b*k+")","Sacas el factor de un solo término"],[k+"("+(a+b)+"x)","Juntas términos que no son semejantes"],k+"("+b+"x + "+a+")",(k+1)+"("+a+"x + "+b+")"],"El "+k+" cabe en los dos: "+a*k+" ÷ "+k+" = "+a+" y "+b*k+" ÷ "+k+" = "+b+".");},
 function(){const a=mgR(2,9);return mgS("Cuadrado de una suma","¿A qué es igual (x + "+a+")²?","x² + "+2*a+"x + "+a*a,[["x² + "+a*a,"Olvidas el doble producto del medio"],["x² + "+a+"x + "+a*a,"Pones el producto una sola vez, no el doble"],["x² + "+2*a+"x + "+2*a,"Multiplicas por 2 en vez de elevar al cuadrado"],"x² + "+(2*a+1)+"x + "+a*a],"Cuadrado del primero, doble producto (2·x·"+a+") y cuadrado del segundo ("+a*a+").");},
 function(){const a=mgR(2,11);return mgS("Diferencia de cuadrados","Factoriza: x² − "+a*a,"(x − "+a+")(x + "+a+")",[["(x − "+a+")²","Confundes la diferencia de cuadrados con el cuadrado de una resta"],["(x + "+a+")²","Pones los dos signos iguales"],["(x − "+a*a+")(x + 1)","No sacas la raíz del segundo término"]],"Raíz de x² es x y raíz de "+a*a+" es "+a+": uno con menos y otro con más.");},
 function(){const p=mgR(1,5),q=p+mgR(1,4),c=p*q,o=[];for(let i=1;i<=c;i++)if(c%i===0&&i<=c/i&&i!==p)o.push([i,c/i]);const w=o.length?pick(o):[p,q+1];return mgS("Trinomio","Factoriza: x² + "+(p+q)+"x + "+c,"(x + "+p+")(x + "+q+")",[["(x + "+w[0]+")(x + "+w[1]+")","Los números multiplican bien, pero no suman lo que debe ser"],["(x − "+p+")(x − "+q+")","Los números son correctos, pero los signos no"],["(x + "+(p+q)+")(x + "+c+")","Copias los números del trinomio en los paréntesis"]],p+" × "+q+" = "+c+" y "+p+" + "+q+" = "+(p+q)+".");}];
