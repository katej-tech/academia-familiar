"use strict";
/* ============ PIZARRA (cuaderno digital para resolver a mano) ============
   Un botón flotante ✏️ abre una pizarra a pantalla completa donde el niño
   escribe/dibuja con el dedo para resolver los ejercicios. Puede borrar,
   cambiar de color, limpiar y cerrar. El dibujo se conserva al cerrar y
   volver a abrir (para que no pierda su cuenta). */
let WB={},WB_SAVE=null;
const WB_BG="#FCFBF6";
/* la pizarra ya NO flota siempre: se abre desde los ejercicios de mate (botón) y desde la zona de Arte */
function boardFabHide(){var f=document.getElementById("wbfab");if(f)f.remove();}
/* ===== ZONA DE ARTE Y DIBUJO (todo el dibujo en un solo lugar) ===== */
function screenArt(){setTheme("kid");
 var sub=(typeof subHeader==="function")?subHeader("🎨 Arte y dibujo"):'<h2 style="text-align:center;margin:2px 0 12px">🎨 Arte y dibujo</h2>';
 render(topbar("screenMyStuff()")+sub
  +'<p class="center" style="margin-bottom:14px">Elige una actividad de dibujo</p>'
  +(typeof screenDrawMethod==="function"?'<button class="kbtn red" onclick="screenDrawMethod()">✏️ Aprende a dibujar de verdad</button>':'')
  +'<button class="kbtn yellow" onclick="gameAiDraw()">✨ Dibuja con IA</button>'
  +'<button class="kbtn purple" onclick="gameColoring()">🖍️ Colorear</button>'
  +(typeof screenColor3D==="function"?'<button class="kbtn blue" onclick="screenColor3D()">🖍️✨ Colorear en 3D</button>':'')
  +'<button class="kbtn green" onclick="gameDrawLesson()">🎨 Cómo dibujar (paso a paso)</button>'
  +(typeof gamePaperPlane==="function"?'<button class="kbtn blue" onclick="gamePaperPlane()">✈️ Avión de papel (dóblalo y lánzalo)</button>':'')
  +'<button class="kbtn red" onclick="gameCursive()">✍️ Letra cursiva</button>'
  +'<button class="kbtn white" onclick="openBoard({free:true})">✏️ Pizarra (dibujo libre)</button>');
}
const WB_COLORS=["#1E2A4A","#EF4444","#F97316","#FACC15","#22C55E","#14B8A6","#3B82F6","#6366F1","#A855F7","#EC4899","#8B5A2B","#9CA3AF","#FFFFFF"];
const WB_MCOLORS=["#1E2A4A","#EF4444","#3B82F6","#22C55E","#A855F7","#F97316"];
const WB_BRUSHES={lapiz:{ic:"✏️",nm:"Lápiz",width:3,alpha:1},marcador:{ic:"🖊️",nm:"Marcador",width:8,alpha:1},grueso:{ic:"🖌️",nm:"Grueso",width:17,alpha:1},crayon:{ic:"🖍️",nm:"Crayón",width:11,alpha:.85},resaltador:{ic:"🟡",nm:"Resaltador",width:26,alpha:.35,hl:true}};
/* temas de mate del niño (para saber dónde poner la pizarra) */
const WB_MATH_TOPICS=["sumas2","restas2","restapres","sumas3","multi","mayorMenor","decenas","numpalabra","palabra_num","problemas2","poligonos","diagramas","num3","parimpar","medidas","dinero","repartir","solidos","secuencias","ordinales","acertijos"];
function isMathTopic(k){return WB_MATH_TOPICS.indexOf(k)>=0;}
/* botón compacto para meter dentro de cualquier ejercicio de mate; q = texto de la pregunta (opcional) */
function boardBtn(q){return '<button class="kbtn white" style="margin-top:6px;min-height:52px;font-size:1rem" data-q="'+esc(q||"")+'" onclick="openBoard({q:this.dataset.q})">✏️ Pizarra: dibuja para resolver</button>';}
function boardBtnSmall(q){return '<button type="button" class="speaker small" style="margin-left:6px" data-q="'+esc(q||"")+'" onclick="openBoard({q:this.dataset.q})">✏️ Pizarra</button>';}
/* texto de la pregunta que está en pantalla (escenario canvas o HTML) */
function boardQText(){
 try{if(typeof Stage!=="undefined"&&Stage.state){const s=Stage.state();if(s&&s.q)return String(s.q).replace(/\s+/g," ").trim();}}catch(e){}
 const root=document.getElementById("app")||document.body;
 const sels=[".bigq",".storytext",".seqrow",".card b",".card p"];
 for(let i=0;i<sels.length;i++){const el=root.querySelector(sels[i]);if(el){const t=(el.innerText||"").replace(/\s+/g," ").trim();if(t&&t.length<=180)return t;}}
 return "";}
/* qué conjuntos conviene dibujar según la pregunta */
function boardGuess(q){q=String(q||"").replace(/\./g,"");let m;
 if(/compar|mayor|menor/i.test(q))return{kind:"cmp",k:2};
 if((m=q.match(/(\d+)\s*[×xX✕*]\s*(\d+)/)))return{kind:"mul",k:+m[1],t:+m[2]};
 if((m=q.match(/(\d+)\s+(?:grupos|bolsas|cajas|filas|platos|paquetes|canastas)\s+(?:de|con)\s+(\d+)/i)))return{kind:"mul",k:+m[1],t:+m[2]};
 if((m=q.match(/(\d+)\s*(?:÷|entre)\s*(\d+)/)))return{kind:"div",k:+m[2],total:+m[1]};
 if((m=q.match(/(\d+)\s*\+\s*(\d+)/)))return{kind:"add",k:2,a:+m[1],b:+m[2]};
 if((m=q.match(/(\d+)\s*[−–-]\s*(\d+)/)))return{kind:"sub",k:1,a:+m[1],b:+m[2]};
 /* problemas con palabras: se adivina la operación por las pistas del texto */
 const ns=(q.match(/\d+/g)||[]).map(Number);
 if(ns.length>=3&&/\d\s*,\s*\d/.test(q))return{kind:"seq",k:1,step:ns[1]-ns[0]};
 if(ns.length>=2){const a=ns[0],b=ns[1];
  if(/repart|entre|divid/i.test(q))return{kind:"div",k:b,total:a};
  if(/cada\s|grupos|veces|bolsas|cajas|filas|paquetes/i.test(q)&&a*b<=100)return{kind:"mul",k:a,t:b};
  if(/m[aá]s|lleg|compr|le regal|te regal|me regal|le dan|te dan|me dan|recib|encuentr|junt|en total/i.test(q))return{kind:"add",k:2,a:a,b:b};
  if(/qued|com[eií]|regal|pierd|perd|gast|se van|se fue|romp|vend|prest|falt|menos|sac|apag|escap|vuel|quit|baj|sal[eiv]|explot|derrit|caen|cay/i.test(q))return{kind:"sub",k:1,a:Math.max(a,b),b:Math.min(a,b)};
  return{kind:"add",k:2,a:a,b:b};}
 return{kind:"free",k:3};}
function boardHint(G){
 if(G.kind==="mul")return "Haz "+G.k+" grupos y pon "+G.t+" ⭐ en cada uno";
 if(G.kind==="div")return "Reparte "+G.total+" ⭐ en "+G.k+" grupos iguales";
 if(G.kind==="add")return (G.a+G.b<=30?"Pon "+G.a+" ⭐ en un grupo y "+G.b+" en el otro; cuenta todas":"Escribe la suma en columnas: unidades debajo de unidades");
 if(G.kind==="sub")return (G.a<=30?"Pon "+G.a+" ⭐ y tacha "+G.b+"; cuenta las que quedan":"Escribe la resta en columnas y presta si hace falta");
 if(G.kind==="cmp")return "Resuelve cada lado por separado y luego compara cuál es mayor";
 if(G.kind==="seq")return "Mira cuánto cambia de un número al siguiente y dibuja los saltos";
 return "Dibuja, haz grupos con ⭕ y cuenta con ⭐";}
function wbSay(t){try{if(typeof speakFast==="function")speakFast(t);else if(typeof speakES==="function")speakES(t);}catch(e){}}
let WB_LAST={q:null,items:[]};
function openBoard(opts){
 if(typeof opts==="string")opts={q:opts};opts=opts||{};
 if(document.getElementById("wbov"))return;
 const free=!!opts.free,q=free?"":(opts.q||boardQText());
 const B=WB={free:free,q:q,G:boardGuess(q),items:(!free&&q&&WB_LAST.q===q)?WB_LAST.items:[],tool:"marcador",col:"#1E2A4A",cur:null,big:free,done:false,n:0};
 B.n=Math.max(1,Math.min(12,B.G.k||3));
 const sb=(id,ic,title,extra)=>'<button type="button" id="wb_'+id+'" onclick="boardTool(\''+id+'\')" title="'+title+'" style="border:2px solid transparent;background:#F3F4F6;border-radius:12px;padding:5px 8px;font-size:1.1rem;cursor:pointer;line-height:1;flex:0 0 auto;'+(extra||"")+'">'+ic+'</button>';
 const act=(ic,fn,title,extra)=>'<button type="button" onclick="'+fn+'" title="'+title+'" style="border:none;background:#fff;border-radius:12px;padding:6px 10px;font-family:Fredoka;font-weight:700;font-size:1rem;box-shadow:0 2px 7px rgba(30,42,74,.16);cursor:pointer;flex:0 0 auto;'+(extra||"")+'">'+ic+'</button>';
 const sw=(c)=>'<button type="button" onclick="boardColor(\''+c+'\')" title="color" data-c="'+c+'" style="width:28px;height:28px;border-radius:50%;border:3px solid '+(c==="#FFFFFF"?"#D1D5DB":"#fff")+';background:'+c+';box-shadow:0 2px 5px rgba(30,42,74,.25);cursor:pointer;flex:0 0 auto"></button>';
 const ov=document.createElement("div");ov.id="wbov";
 ov.innerHTML='<div style="padding:8px 10px 6px;background:#fff;box-shadow:0 2px 12px rgba(30,42,74,.12);border-radius:inherit">'
  +(free?'':'<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><div id="wbq" style="flex:1;min-width:0;font-family:Fredoka;font-weight:700;font-size:1.02rem;line-height:1.25;color:#1E2A4A;max-height:2.6em;overflow:hidden"></div>'
    +act("⤢","boardSize()","Agrandar o achicar")+act("✖","closeBoard()","Cerrar","background:#1E2A4A;color:#fff")+'</div>'
    +'<div id="wbhint" style="font-size:.82rem;font-weight:700;color:#7C3AED;margin:-2px 0 6px"></div>')
  +'<div style="display:flex;gap:5px;align-items:center;overflow-x:auto;padding-bottom:4px;margin-bottom:4px">'
   +(free?Object.keys(WB_BRUSHES).map(k=>sb(k,WB_BRUSHES[k].ic,WB_BRUSHES[k].nm)).join(""):sb("lapiz","✏️","Lápiz")+sb("marcador","🖊️","Marcador")+sb("sello","⭐","Poner estrellas"))
   +sb("borra","🧽","Borrador")
   +act("↩️","boardUndo()","Deshacer","padding:5px 8px")+act("🗑️","boardClear()","Limpiar","padding:5px 8px")
   +(free?'<span style="flex:1"></span>'+act("✖","closeBoard()","Cerrar","background:#1E2A4A;color:#fff"):'')
  +'</div>'
  +'<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">'+(free?WB_COLORS:WB_MCOLORS).map(sw).join("")
   +(free?'':'<span style="flex:1"></span><span style="flex:0 0 auto;display:flex;align-items:center;gap:3px;background:#EDE9FE;border-radius:14px;padding:3px 5px">'
     +act("−","boardN(-1)","Menos grupos","padding:3px 9px")+'<span id="wbn" style="font-family:Fredoka;font-weight:800;min-width:20px;text-align:center"></span>'+act("+","boardN(1)","Más grupos","padding:3px 9px")
     +act("⭕ Grupos","boardGroups()","Hacer los grupos","padding:5px 9px;background:#7C3AED;color:#fff")+'</span>')
  +'</div>'
  +'</div>'
  +'<canvas id="wbcanvas" style="flex:1;width:100%;display:block;touch-action:none;background:'+WB_BG+'"></canvas>';
 document.body.appendChild(ov);
 const cv=document.getElementById("wbcanvas");B.cv=cv;B.ctx=cv.getContext("2d");
 boardQUI();boardLayout();
 if(window.ResizeObserver){B.ro=new ResizeObserver(()=>{const r=cv.getBoundingClientRect();if(Math.abs(r.height-B.H)>2||Math.abs(r.width-B.W)>2)boardLayout();});B.ro.observe(cv);}
 if(!free)setTimeout(boardReveal,60);
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
 cv.addEventListener("pointerdown",e=>{const p=pos(e);boardDown(p.x,p.y);try{cv.setPointerCapture(e.pointerId);}catch(_){}});
 cv.addEventListener("pointermove",e=>{if(B.cur){const p=pos(e);boardMove(p.x,p.y);}});
 const stop=()=>{if(B.cur){B.cur=null;boardSave();}};
 cv.addEventListener("pointerup",stop);cv.addEventListener("pointercancel",stop);
 B.onResize=()=>{if(document.getElementById("wbov"))boardLayout();};window.addEventListener("resize",B.onResize);
 boardToolUI();boardColorUI(B.col);
 /* si cambia la pregunta en pantalla (respondió con la pizarra abierta), la pizarra se limpia sola */
 if(!free)B.poll=setInterval(()=>{if(!document.getElementById("wbov")){clearInterval(B.poll);return;}
  const nq=boardQText();if(nq&&nq!==B.q){B.q=nq;B.G=boardGuess(nq);B.n=Math.max(1,Math.min(12,B.G.k||3));B.items=[];B.done=false;boardQUI();boardDraw();}},700);
 if(!free&&!B.items.length&&B.G.kind!=="free")wbSay(boardHint(B.G).replace(/⭐/g,"estrellas"));}
function boardQUI(){const B=WB,q=document.getElementById("wbq"),h=document.getElementById("wbhint"),n=document.getElementById("wbn");
 if(q)q.textContent=B.q?("📝 "+B.q):"📝 Resuelve aquí";if(h)h.textContent="💡 "+boardHint(B.G);if(n)n.textContent=B.n;}
function boardLayout(){const B=WB,ov=document.getElementById("wbov"),cv=B.cv;if(!ov||!cv)return;
 const half=!B.free&&!B.big;
 ov.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:300;background:"+WB_BG+";display:flex;flex-direction:column;"
  +(half?"height:58vh;border-radius:22px 22px 0 0;box-shadow:0 -12px 34px rgba(30,42,74,.32);border-top:3px solid #7C3AED":"top:0");
 document.body.style.paddingBottom=half?"60vh":"";
 const r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
 cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);B.ctx.setTransform(dpr,0,0,dpr,0,0);B.W=r.width;B.H=r.height;
 boardDraw();}
function boardSize(){WB.big=!WB.big;boardLayout();if(!WB.big)setTimeout(boardReveal,60);}
/* con la hoja a media pantalla, sube la página para que las respuestas queden visibles encima de la pizarra */
function boardReveal(){const ov=document.getElementById("wbov");if(!ov||WB.big||WB.free)return;
 const root=document.getElementById("app")||document.body,cands=root.querySelectorAll("#stageBox canvas,.choices2,.numpad,.opts,.opt");
 let el=null;cands.forEach(e=>{const r=e.getBoundingClientRect();if(r.height>0&&(!el||r.bottom>el.getBoundingClientRect().bottom))el=e;});
 if(!el)return;const r=el.getBoundingClientRect(),limit=ov.getBoundingClientRect().top-8,d=r.bottom-limit;
 if(d>0)window.scrollBy({top:Math.min(d,Math.max(0,r.top-60)),behavior:"smooth"});}
function boardTool(t){const B=WB;if(!B.ctx)return;B.tool=t;boardToolUI();}
function boardToolUI(){const B=WB;document.querySelectorAll('#wbov [id^="wb_"]').forEach(b=>{const on=b.id==="wb_"+B.tool;b.style.borderColor=on?"#1E2A4A":"transparent";b.style.background=on?"#FEF3C7":"#F3F4F6";});}
function boardColor(c){const B=WB;if(!B.ctx)return;B.col=c;if(B.tool==="borra"||B.tool==="sello")B.tool="marcador";boardToolUI();boardColorUI(c);}
function boardColorUI(c){document.querySelectorAll('#wbov [data-c]').forEach(b=>{b.style.transform=(b.getAttribute("data-c")===c)?"scale(1.25)":"scale(1)";b.style.borderColor=(b.getAttribute("data-c")===c)?"#1E2A4A":(b.getAttribute("data-c")==="#FFFFFF"?"#D1D5DB":"#fff");});}
function boardN(d){const B=WB;B.n=Math.max(1,Math.min(12,B.n+d));const n=document.getElementById("wbn");if(n)n.textContent=B.n;}
function boardUndo(){const B=WB;if(B.items.length){B.items.pop();B.done=false;boardSave();boardDraw();}}
function boardClear(){const B=WB;if(!B.ctx)return;B.items=[];B.done=false;boardSave();boardDraw();}
function boardSave(){if(WB&&!WB.free)WB_LAST={q:WB.q,items:WB.items};}
function closeBoard(){const ov=document.getElementById("wbov");if(!ov)return;boardSave();if(WB.poll)clearInterval(WB.poll);if(WB.onResize)window.removeEventListener("resize",WB.onResize);if(WB.ro)try{WB.ro.disconnect();}catch(e){}document.body.style.paddingBottom="";ov.remove();}
/* ⭕ conjuntos: n círculos acomodados para que quepan grandes */
function boardGroups(){const B=WB;if(!B.ctx)return;const k=B.n,W=B.W,H=B.H,mx=12,top=10,bot=34,aw=W-mx*2,ah=H-top-bot;
 let best=null;for(let cols=1;cols<=k;cols++){const rows=Math.ceil(k/cols),r=Math.min(aw/cols,ah/rows-18)/2*.88;if(!best||r>best.r)best={cols:cols,rows:rows,r:r};}
 const cw=aw/best.cols,ch=ah/best.rows,cs=[];
 for(let i=0;i<k;i++){const row=Math.floor(i/best.cols),inRow=Math.min(best.cols,k-row*best.cols),off=(aw-inRow*cw)/2;cs.push({k:"c",x:mx+off+cw*(i%best.cols)+cw/2,y:top+ch*row+(ch-18)/2,r:Math.max(18,best.r)});}
 B.items=cs.concat(B.items.filter(it=>it.k!=="c"));B.tool="sello";B.done=false;boardToolUI();boardSave();boardDraw();
 const G=B.G;wbSay(G.kind==="mul"&&G.k===k?"Ahora pon "+G.t+" estrellas en cada círculo.":G.kind==="div"&&G.k===k?"Reparte: una estrella en cada círculo, y otra vuelta, hasta llegar a "+G.total+".":"Toca dentro de los círculos para poner estrellas.");}
function boardErase(x,y){const B=WB;let hit=false;
 B.items=B.items.filter(it=>{
  if(it.k==="st"){if(Math.hypot(it.x-x,it.y-y)<20){hit=true;return false;}return true;}
  if(it.k==="c"){if(Math.abs(Math.hypot(it.x-x,it.y-y)-it.r)<14){hit=true;return false;}return true;}
  if(it.c===WB_BG)return true;
  for(let i=0;i<it.pts.length;i+=2){if(Math.hypot(it.pts[i]-x,it.pts[i+1]-y)<16){hit=true;return false;}}return true;});
 if(hit){B.done=false;boardDraw();}}
function boardDown(x,y){const B=WB;if(B.items.length>900)B.items.splice(0,100);
 if(B.tool==="sello"){B.items.push({k:"st",x:x,y:y});try{beep([880],.03);}catch(e){}boardSave();boardDraw();return;}
 if(B.tool==="borra"){if(B.free){B.cur={k:"s",c:WB_BG,w:32,a:1,pts:[x,y]};B.items.push(B.cur);}else{B.cur={erase:true};boardErase(x,y);}boardDraw();return;}
 const br=WB_BRUSHES[B.tool]||WB_BRUSHES.marcador;B.cur={k:"s",c:B.col,w:br.width,a:br.alpha,hl:!!br.hl,pts:[x,y]};B.items.push(B.cur);boardDraw();}
function boardMove(x,y){const B=WB;if(!B.cur)return;if(B.cur.erase){boardErase(x,y);return;}if(B.cur.pts.length<3000){B.cur.pts.push(x,y);boardDraw();}}
function wbStar(c,x,y,r,col){c.save();c.translate(x,y);c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;c.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}c.closePath();c.fillStyle=col;c.fill();c.lineWidth=1.6;c.strokeStyle="#B45309";c.stroke();c.restore();}
function boardDraw(){const B=WB,c=B.ctx;if(!c)return;const W=B.W,H=B.H;
 c.globalAlpha=1;c.globalCompositeOperation="source-over";c.fillStyle=WB_BG;c.fillRect(0,0,W,H);
 /* cuadrícula de cuaderno: ayuda a escribir sumas y restas en columnas */
 c.strokeStyle="rgba(59,130,246,.11)";c.lineWidth=1;for(let y=30;y<H;y+=30){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
 if(!B.free)for(let x=30;x<W;x+=30){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
 const circles=[],stamps=[];
 B.items.forEach(it=>{
  if(it.k==="c"){circles.push(it);c.strokeStyle="#7C3AED";c.lineWidth=3;c.setLineDash([8,6]);c.beginPath();c.arc(it.x,it.y,it.r,0,7);c.stroke();c.setLineDash([]);c.fillStyle="rgba(124,58,237,.05)";c.fill();}
  else if(it.k==="st")stamps.push(it);
  else{c.globalCompositeOperation=it.hl?"multiply":"source-over";c.globalAlpha=it.a||1;c.strokeStyle=it.c;c.lineWidth=it.w||6;c.lineCap="round";c.lineJoin="round";c.beginPath();
   for(let i=0;i<it.pts.length;i+=2){if(i)c.lineTo(it.pts[i],it.pts[i+1]);else c.moveTo(it.pts[i],it.pts[i+1]);}if(it.pts.length===2)c.lineTo(it.pts[0]+.1,it.pts[1]);c.stroke();c.globalAlpha=1;c.globalCompositeOperation="source-over";}});
 const r0=circles.length?Math.max(7,Math.min(12,circles[0].r*.22)):11;
 stamps.forEach(s=>wbStar(c,s.x,s.y,r0,"#FACC15"));
 if(B.free)return;
 /* conteo: por grupo y total; si todos los grupos quedaron parejos, conteo salteado */
 const per=circles.map(cp=>stamps.filter(s=>Math.hypot(s.x-cp.x,s.y-cp.y)<=cp.r+4).length),G=B.G;
 const even=circles.length>1&&per.every(v=>v>0&&v===per[0])&&(G.kind==="mul"?per[0]===G.t&&circles.length===G.k:G.kind==="div"?per[0]*circles.length===G.total:true);
 c.textAlign="center";c.textBaseline="middle";
 circles.forEach((cp,i)=>{const lbl=even?String(per[0]*(i+1)):String(per[i]);c.font="800 "+(even?16:14)+"px Fredoka,Nunito,sans-serif";c.fillStyle=even?"#B45309":(G.kind==="mul"&&per[i]===G.t?"#15803D":"#475569");c.fillText(lbl,cp.x,cp.y+cp.r+11);});
 c.font="800 17px Fredoka,Nunito,sans-serif";c.textAlign="right";c.fillStyle="#B45309";if(stamps.length)c.fillText("⭐ "+stamps.length,W-12,H-16);
 if(!B.items.length){c.textAlign="center";c.font="700 15px Fredoka,Nunito,sans-serif";c.fillStyle="rgba(30,42,74,.35)";c.fillText("Dibuja aquí con el dedo ✍️",W/2,H/2);}
 if(even&&!B.done){B.done=true;try{beep([660,880],.06);}catch(e){}
  wbSay(G.kind==="mul"?"¡Muy bien! Ahora cuenta de "+per[0]+" en "+per[0]+".":G.kind==="div"?"¡Eso es! Cada grupo tiene "+per[0]+".":"Todos los grupos tienen "+per[0]+". Cuenta de "+per[0]+" en "+per[0]+".");}}

/* ============ LETRA CURSIVA (repasar letras guía con el dedo) ============ */
let CU={};
function gameCursive(){setTheme("kid");
 const p=(typeof prof==="function")?prof():null;
 const base=["a","e","i","o","u","m","p","s","l","t","d","n","r","c"];
 const words=["mamá","papá","casa","sol","luna","oso","amo"];
 const name=(p&&p.name)?String(p.name).toLowerCase().slice(0,10):null;
 CU={items:base.concat(words).concat(name?[name]:[]),i:0};
 renderCursive();
}
function renderCursive(){
 const it=CU.items[CU.i];
 render(topbar("screenWritingPick()")
  +'<div class="progressdots">'+dots(CU.items.length,CU.i)+'</div>'
  +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:2px">✍️ Letra cursiva</h2>'
  +'<p class="center" style="font-size:.9rem;margin-bottom:8px">Pasa el dedo por encima de la letra gris</p>'
  +'<div style="position:relative;width:100%;max-width:460px;margin:0 auto"><canvas id="cucanvas" style="width:100%;display:block;border:2px solid rgba(30,42,74,.1);border-radius:16px;box-shadow:0 8px 20px rgba(30,42,74,.1);touch-action:none;background:#FCFBF6"></canvas></div>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;max-width:460px;margin:12px auto 0">'
   +'<button class="kbtn white" onclick="speakES(\''+esc(it)+'\')" style="font-size:1rem;min-height:54px">🔊 Oír</button>'
   +'<button class="kbtn yellow" onclick="cuClear()" style="font-size:1rem;min-height:54px">🧽 Limpiar</button>'
   +'<button class="kbtn green" onclick="cuNext()" style="font-size:1rem;min-height:54px">Siguiente →</button>'
  +'</div>');
 const cv=document.getElementById("cucanvas");
 const cssW=cv.clientWidth||360,cssH=Math.round(cssW*0.64);
 const dpr=Math.min(2,window.devicePixelRatio||1);
 cv.style.height=cssH+"px";cv.width=Math.round(cssW*dpr);cv.height=Math.round(cssH*dpr);
 const ctx=cv.getContext("2d");ctx.scale(dpr,dpr);ctx.lineCap="round";ctx.lineJoin="round";
 CU.ctx=ctx;CU.cv=cv;CU.W=cssW;CU.H=cssH;CU.drawing=false;
 cuGuide(it);
 if(window.FontFace&&document.fonts&&document.fonts.load){document.fonts.load("700 40px 'Dancing Script'").then(()=>{if(CU.items[CU.i]===it)cuGuide(it);}).catch(()=>{});}
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
 cv.addEventListener("pointerdown",e=>{CU.drawing=true;const p=pos(e);ctx.strokeStyle="#3B82F6";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(p.x,p.y);try{cv.setPointerCapture(e.pointerId);}catch(_){}} );
 cv.addEventListener("pointermove",e=>{if(!CU.drawing)return;const p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.beginPath();ctx.moveTo(p.x,p.y);});
 const stop=()=>{CU.drawing=false;};
 cv.addEventListener("pointerup",stop);cv.addEventListener("pointercancel",stop);cv.addEventListener("pointerleave",stop);
 speakES(it);
}
function cuGuide(text){
 const c=CU.ctx,W=CU.W,H=CU.H;if(!c)return;
 c.fillStyle="#FCFBF6";c.fillRect(0,0,W,H);
 const top=H*0.30,mid=H*0.52,base=H*0.74;
 c.strokeStyle="rgba(59,130,246,.30)";c.lineWidth=1.5;
 [top,base].forEach(y=>{c.beginPath();c.moveTo(6,y);c.lineTo(W-6,y);c.stroke();});
 c.setLineDash([6,7]);c.strokeStyle="rgba(59,130,246,.20)";c.beginPath();c.moveTo(6,mid);c.lineTo(W-6,mid);c.stroke();c.setLineDash([]);
 c.fillStyle="rgba(30,42,74,.22)";c.textAlign="center";c.textBaseline="alphabetic";
 let size=H*0.70;c.font="700 "+size+"px 'Dancing Script', cursive";
 let w=c.measureText(text).width;
 while(w>W*0.92&&size>22){size-=3;c.font="700 "+size+"px 'Dancing Script', cursive";w=c.measureText(text).width;}
 c.fillText(text,W/2,base);
}
function cuClear(){if(CU.ctx)cuGuide(CU.items[CU.i]);}
function cuNext(){
 if(typeof recordAnswer==="function")recordAnswer("Letras",true,15);
 if(CU.i%3===2&&typeof artPlus==="function")artPlus(); // cada 3 letras cuenta como una actividad de arte
 sOK();CU.i++;
 if(CU.i>=CU.items.length){confetti(20);toast("¡Terminaste de repasar! ✍️🌟",true,2000);
  if(typeof nodeWin==="function")return setTimeout(()=>nodeWin(3,"Letras"),400);
  return setTimeout(screenWritingPick,600);}
 renderCursive();
}

/* ============ COLOREAR (pinta las zonas sin salirte) ============ */
let CO={color:"#FF6B6B",picIdx:0};
const COLOR_PALETTE=["#FF6B6B","#FF9F1C","#FFC93C","#3EC97C","#3B82F6","#A78BFA","#F472B6","#8B5E3C","#1E2A4A","#FFFFFF"];
function starPts(cx,cy,ro,ri,n){var s="";for(var i=0;i<n*2;i++){var a=Math.PI/n*i-Math.PI/2;var r=(i%2===0)?ro:ri;s+=(cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1)+" ";}return s.trim();}
const COLOR_PICS=[
 {name:"🍎 Manzana",inner:
  '<ellipse class="cr" cx="100" cy="118" rx="60" ry="62" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="95" y="46" width="10" height="28" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<ellipse class="cr" cx="126" cy="56" rx="20" ry="10" fill="#fff" stroke="#1E2A4A" stroke-width="3" transform="rotate(-20 126 56)"/>'},
 {name:"🍊 Naranja",inner:
  '<circle class="cr" cx="100" cy="110" r="64" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<ellipse class="cr" cx="120" cy="46" rx="18" ry="9" fill="#fff" stroke="#1E2A4A" stroke-width="3" transform="rotate(-20 120 46)"/>'},
 {name:"🌳 Árbol",inner:
  '<ellipse class="cr" cx="100" cy="185" rx="82" ry="12" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="88" y="115" width="24" height="66" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="100" cy="78" r="56" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'},
 {name:"🌸 Flor",inner:
  '<rect class="cr" x="95" y="108" width="10" height="76" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<ellipse class="cr" cx="72" cy="150" rx="22" ry="11" fill="#fff" stroke="#1E2A4A" stroke-width="3" transform="rotate(30 72 150)"/>'
  +[[140,90],[120,126],[80,126],[60,90],[80,54],[120,54]].map(function(p){return '<circle class="cr" cx="'+p[0]+'" cy="'+p[1]+'" r="24" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>';}).join("")
  +'<circle class="cr" cx="100" cy="90" r="24" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'},
 {name:"🐟 Pez",inner:
  '<polygon class="cr" points="150,100 190,64 190,136" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<ellipse class="cr" cx="92" cy="100" rx="64" ry="42" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="78,60 112,48 108,74" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<polygon class="cr" points="80,140 112,152 106,126" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<path d="M60,72 Q50,100 60,128" fill="none" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<circle cx="52" cy="90" r="6" fill="#1E2A4A"/>'
  +'<circle class="cr" cx="24" cy="58" r="7" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><circle class="cr" cx="13" cy="80" r="5" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'},
 {name:"⭐ Estrella",inner:
  '<polygon class="cr" points="'+starPts(100,102,72,30,5)+'" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'},
 {name:"🏠 Casa",inner:
  '<rect class="cr" x="42" y="94" width="116" height="90" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="128" y="48" width="18" height="42" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="30,94 100,36 170,94" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="86" y="132" width="30" height="52" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="109" cy="158" r="3.5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/>'
  +'<rect class="cr" x="54" y="108" width="30" height="30" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="116" y="108" width="30" height="30" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<line x1="69" y1="108" x2="69" y2="138" stroke="#1E2A4A" stroke-width="2"/><line x1="54" y1="123" x2="84" y2="123" stroke="#1E2A4A" stroke-width="2"/>'
  +'<line x1="131" y1="108" x2="131" y2="138" stroke="#1E2A4A" stroke-width="2"/><line x1="116" y1="123" x2="146" y2="123" stroke="#1E2A4A" stroke-width="2"/>'},
 {name:"🤖 Robot",inner:
  '<line x1="100" y1="42" x2="100" y2="22" stroke="#1E2A4A" stroke-width="3"/><circle class="cr" cx="100" cy="18" r="7" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="40" y="100" width="16" height="46" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="144" y="100" width="16" height="46" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="72" y="160" width="18" height="30" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="110" y="160" width="18" height="30" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="58" y="94" width="84" height="66" rx="12" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="66" y="42" width="68" height="52" rx="10" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="86" cy="66" r="9" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="114" cy="66" r="9" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="82" y="80" width="36" height="8" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<rect class="cr" x="76" y="112" width="48" height="30" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="88" cy="127" r="5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/><circle class="cr" cx="112" cy="127" r="5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/>'},
 {name:"🏎️ Carro",inner:
  '<circle class="cr" cx="60" cy="152" r="24" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="142" cy="152" r="24" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="20" y="108" width="162" height="48" rx="16" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="60,108 82,74 128,74 150,108" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="70,106 86,80 101,80 101,106" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<polygon class="cr" points="109,106 109,80 124,80 140,106" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="60" cy="152" r="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="142" cy="152" r="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="176" cy="120" r="6" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<circle class="cr" cx="26" cy="120" r="6" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'},
 {name:"🚂 Tren",inner:
  '<circle class="cr" cx="60" cy="158" r="18" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="110" cy="158" r="18" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="158" cy="158" r="14" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="30" y="96" width="150" height="52" rx="8" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="30" y="58" width="52" height="40" rx="4" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="42" y="68" width="28" height="20" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="140" y="66" width="18" height="32" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="149" cy="52" r="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="167" cy="40" r="8" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="176" cy="112" r="7" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<circle class="cr" cx="60" cy="158" r="7" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<circle class="cr" cx="110" cy="158" r="7" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<rect class="cr" x="96" y="106" width="24" height="24" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'},
 {name:"🦕 Dino",inner:
  '<polygon class="cr" points="52,120 10,92 46,150" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="68" y="140" width="16" height="36" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="112" y="140" width="16" height="36" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<ellipse class="cr" cx="100" cy="118" rx="58" ry="42" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<ellipse class="cr" cx="100" cy="134" rx="34" ry="20" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<circle class="cr" cx="152" cy="84" r="28" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="70,80 82,58 94,80" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><polygon class="cr" points="96,78 108,54 120,78" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>'
  +'<circle cx="160" cy="78" r="5" fill="#1E2A4A"/>'},
 {name:"✈️ Avión",inner:
  '<ellipse class="cr" cx="95" cy="100" rx="72" ry="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<ellipse class="cr" cx="88" cy="100" rx="17" ry="46" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<polygon class="cr" points="155,100 186,84 186,116" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<circle class="cr" cx="55" cy="97" r="8" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'},
 {name:"🏴 Bandera",inner:
  '<rect class="cr" x="38" y="28" width="7" height="152" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="45" y="34" width="112" height="26" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="45" y="60" width="112" height="26" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'
  +'<rect class="cr" x="45" y="86" width="112" height="26" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>'},
 {name:"🧩 Personaje de bloques",inner:
  '<rect class="cr" x="70" y="26" width="60" height="50" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="55" y="82" width="90" height="70" rx="8" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="28" y="88" width="22" height="56" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="150" y="88" width="22" height="56" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="65" y="156" width="30" height="36" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'
  +'<rect class="cr" x="105" y="156" width="30" height="36" rx="6" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'}
];
function gameColoring(){setTheme("kid");if(!CO)CO={color:"#FF6B6B",picIdx:0};CO.color="#FF6B6B";renderColoring();}
function renderColoring(){
 var pic=COLOR_PICS[CO.picIdx%COLOR_PICS.length];
 var pal=COLOR_PALETTE.map(function(c){return '<button type="button" onclick="colorSet(\''+c+'\')" aria-label="color" style="width:38px;height:38px;border-radius:50%;border:3px solid '+(CO.color===c?"#1E2A4A":"#fff")+';background:'+c+';box-shadow:0 3px 8px rgba(30,42,74,.2);cursor:pointer"></button>';}).join("");
 render(topbar("screenMyStuff()")
  +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:2px">🖍️ Colorear</h2>'
  +'<p class="center" style="font-size:.9rem;margin-bottom:8px">'+pic.name+' — toca un color y pinta cada zona</p>'
  +'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px">'+pal+'</div>'
  +'<div class="card" style="padding:12px"><svg viewBox="0 0 200 200" onclick="colorTap(event)" style="width:100%;max-width:340px;display:block;margin:0 auto;background:#fff;border-radius:12px">'+pic.inner+'</svg></div>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:360px;margin:0 auto">'
   +'<button class="kbtn yellow" onclick="colorClear()" style="min-height:52px">🧽 Limpiar</button>'
   +'<button class="kbtn green" onclick="colorNext()" style="min-height:52px">Otro dibujo →</button>'
  +'</div>'
  +'<button class="kbtn purple" style="max-width:360px;margin:10px auto 0" onclick="artFinish(\'screenArt()\')">✅ ¡Terminé mi dibujo! 🎨</button>');
}
/* cuenta el dibujo como actividad de arte (llave para desbloquear juegos) */
function artFinish(back){
 var pintado=document.querySelectorAll('svg .cr');var n=0;
 pintado.forEach(function(el){if((el.getAttribute("fill")||"#fff").toLowerCase()!=="#fff")n++;});
 if(pintado.length&&n<3){if(typeof toast==="function")toast("¡Píntalo un poquito más! 🖍️",false,1800);return;}
 if(typeof artPlus==="function")artPlus();
 if(typeof sWIN==="function")sWIN();if(typeof confetti==="function")confetti(18);
 var p=(typeof prof==="function")?prof():null;if(p){p.coins+=3;p.xp+=6;if(typeof save==="function")save();}
 if(typeof toast==="function")toast("🎨 ¡Obra terminada! +3 🪙 · llave de arte "+(typeof artCount==="function"?artCount():"")+"/"+(typeof ART_GOAL!=="undefined"?ART_GOAL:2),true,2600);
 setTimeout(function(){if(back)eval(back);},900);}
function colorSet(c){CO.color=c;var btns=document.querySelectorAll('[aria-label="color"]');btns.forEach(function(b,i){b.style.borderColor=(COLOR_PALETTE[i]===CO.color)?"#1E2A4A":"#fff";});}
function colorTap(e){var t=e.target;if(t&&t.classList&&t.classList.contains("cr")){t.setAttribute("fill",CO.color);if(typeof beep==="function")beep([620],.04);}}
function colorClear(){document.querySelectorAll("svg .cr").forEach(function(el){el.setAttribute("fill","#fff");});}
function colorNext(){CO.picIdx=(CO.picIdx+1)%COLOR_PICS.length;renderColoring();}

/* ============ CLASES DE DIBUJO PASO A PASO (copia la parte azul) ============ */
let DL={figIdx:0,step:0};
const DRAW_FIGS=[
 {name:"🚗 Carro",bg:"#EAF6FF",steps:[
   [{t:"rect",x:30,y:98,w:140,h:44,rx:16,c:"#EF4444",fill:1}],
   [{t:"poly",p:[[68,98],[88,70],[128,70],[148,98]],c:"#EF4444",fill:1}],
   [{t:"line",a:[108,70],b:[108,98],c:"#7DD3FC"}],
   [{t:"circle",x:62,y:144,r:18,c:"#1E293B",fill:1},{t:"circle",x:138,y:144,r:18,c:"#1E293B",fill:1}],
   [{t:"circle",x:40,y:112,r:5,c:"#FDE047",fill:1},{t:"line",a:[95,105],b:[95,135],c:"#7DD3FC"}]
 ]},
 {name:"🚂 Tren",bg:"#FFF7ED",steps:[
   [{t:"rect",x:34,y:96,w:150,h:48,rx:6,c:"#3B82F6",fill:1}],
   [{t:"rect",x:34,y:66,w:46,h:32,rx:4,c:"#3B82F6",fill:1}],
   [{t:"rect",x:150,y:70,w:16,h:26,rx:2,c:"#64748B",fill:1},{t:"circle",x:158,y:60,r:8,c:"#94A3B8",fill:1}],
   [{t:"circle",x:66,y:146,r:15,c:"#1E293B",fill:1},{t:"circle",x:150,y:146,r:15,c:"#1E293B",fill:1}],
   [{t:"rect",x:44,y:74,w:20,h:16,rx:2,c:"#BAE6FD",fill:1},{t:"rect",x:96,y:106,w:22,h:22,rx:2,c:"#FDE047",fill:1}]
 ]},
 {name:"🤖 Robot",bg:"#F3F4F6",steps:[
   [{t:"rect",x:66,y:44,w:68,h:52,rx:10,c:"#94A3B8",fill:1}],
   [{t:"rect",x:58,y:98,w:84,h:64,rx:12,c:"#64748B",fill:1}],
   [{t:"line",a:[100,44],b:[100,26],c:"#94A3B8"},{t:"circle",x:100,y:22,r:6,c:"#EF4444",fill:1},{t:"circle",x:86,y:68,r:8,c:"#22D3EE",fill:1},{t:"circle",x:114,y:68,r:8,c:"#22D3EE",fill:1}],
   [{t:"rect",x:40,y:104,w:16,h:44,rx:6,c:"#F97316",fill:1},{t:"rect",x:144,y:104,w:16,h:44,rx:6,c:"#F97316",fill:1}],
   [{t:"rect",x:72,y:162,w:18,h:30,rx:5,c:"#475569",fill:1},{t:"rect",x:110,y:162,w:18,h:30,rx:5,c:"#475569",fill:1}]
 ]},
 {name:"🐱 Gato",bg:"#FEF3C7",steps:[
   [{t:"circle",x:100,y:54,r:34,c:"#F97316",fill:1}],
   [{t:"tri",p:[[72,40],[80,12],[98,38]],c:"#F97316",fill:1},{t:"tri",p:[[128,40],[120,12],[102,38]],c:"#F97316",fill:1}],
   [{t:"poly",p:[[72,78],[66,158],[134,158],[128,78]],c:"#FB923C",fill:1},{t:"line",a:[132,150],b:[170,116],c:"#78350F"}],
   [{t:"circle",x:90,y:52,r:4,c:"#1E293B",fill:1},{t:"circle",x:110,y:52,r:4,c:"#1E293B",fill:1},{t:"tri",p:[[96,60],[104,60],[100,68]],c:"#F472B6",fill:1},{t:"arc",x:92,y:68,r:9,s:0,e:Math.PI,c:"#1E293B"},{t:"arc",x:108,y:68,r:9,s:0,e:Math.PI,c:"#1E293B"}],
   [{t:"line",a:[38,56],b:[80,60],c:"#1E293B"},{t:"line",a:[38,66],b:[80,65],c:"#1E293B"},{t:"line",a:[162,56],b:[120,60],c:"#1E293B"},{t:"line",a:[162,66],b:[120,65],c:"#1E293B"},{t:"circle",x:86,y:156,r:9,c:"#F472B6",fill:1},{t:"circle",x:114,y:156,r:9,c:"#F472B6",fill:1}]
 ]}
];
function dlShape(c,sh){
 c.beginPath();
 if(sh.t==="circle")c.arc(sh.x,sh.y,sh.r,0,Math.PI*2);
 else if(sh.t==="rect")rrect(c,sh.x,sh.y,sh.w,sh.h,sh.rx||0);
 else if(sh.t==="line"){c.moveTo(sh.a[0],sh.a[1]);c.lineTo(sh.b[0],sh.b[1]);}
 else if(sh.t==="poly"){c.moveTo(sh.p[0][0],sh.p[0][1]);for(var i=1;i<sh.p.length;i++)c.lineTo(sh.p[i][0],sh.p[i][1]);}
 else if(sh.t==="tri"){c.moveTo(sh.p[0][0],sh.p[0][1]);c.lineTo(sh.p[1][0],sh.p[1][1]);c.lineTo(sh.p[2][0],sh.p[2][1]);c.closePath();}
 else if(sh.t==="arc")c.arc(sh.x,sh.y,sh.r,sh.s,sh.e);
 if(sh.fill){c.fillStyle=sh.c||"#3B82F6";c.fill();}
 c.stroke();
}
/* mini vista previa: el dibujo COMPLETO a color, para saber hacia dónde va cada paso */
function dlPreview(fig,px){
 var cv=document.createElement("canvas");cv.width=cv.height=200;
 var c=cv.getContext("2d");c.fillStyle=fig.bg||"#fff";c.fillRect(0,0,200,200);
 c.lineWidth=3;c.lineCap="round";c.lineJoin="round";
 fig.steps.forEach(function(step){step.forEach(function(sh){c.strokeStyle="#1E2A4A";dlShape(c,sh);});});
 return '<img src="'+cv.toDataURL()+'" style="width:'+px+'px;height:'+px+'px;border-radius:12px;border:3px solid var(--kid-ink);box-shadow:0 4px 0 rgba(30,42,74,.4)">';}
function gameDrawLesson(){setTheme("kid");if(!DL)DL={};if(DL.figIdx==null)DL.figIdx=0;DL.step=0;startDrawLesson();}
function startDrawLesson(){
 var fig=DRAW_FIGS[DL.figIdx%DRAW_FIGS.length];
 render(topbar("screenMyStuff()")
  +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:2px">🎨 Cómo dibujar</h2>'
  +'<div class="center" style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:8px">'+dlPreview(fig,74)+'<div style="text-align:left"><p style="font-size:.9rem;margin:0"><b>'+fig.name+'</b><br>Paso <b><span id="dlstep">1</span> de '+fig.steps.length+'</b></p><p style="font-size:.82rem;margin:4px 0 0">👉 Copia la parte <span style="color:#3B82F6;font-weight:800">resaltada</span></p></div></div>'
  +'<div style="position:relative;width:100%;max-width:340px;margin:0 auto"><canvas id="dlguide" style="width:100%;display:block;border:2px solid rgba(30,42,74,.1);border-radius:14px;background:'+(fig.bg||"#FCFBF6")+'"></canvas><canvas id="dldraw" style="position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none"></canvas></div>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:340px;margin:12px auto 0">'
   +'<button class="kbtn white" onclick="dlPrev()" style="min-height:50px">◀ Atrás</button>'
   +'<button class="kbtn blue" onclick="dlNext()" style="min-height:50px">Siguiente ▶</button>'
   +'<button class="kbtn yellow" onclick="dlClear()" style="min-height:50px">🧽 Limpiar</button>'
   +'<button class="kbtn green" onclick="dlOther()" style="min-height:50px">Otro dibujo →</button>'
  +'</div>');
 var gc=document.getElementById("dlguide"),dc=document.getElementById("dldraw");
 var W=Math.min(340,gc.clientWidth||320),dpr=Math.min(2,window.devicePixelRatio||1);
 gc.style.height=W+"px";dc.style.height=W+"px";
 gc.width=Math.round(W*dpr);gc.height=Math.round(W*dpr);dc.width=Math.round(W*dpr);dc.height=Math.round(W*dpr);
 var gctx=gc.getContext("2d");gctx.scale(dpr*W/200,dpr*W/200);gctx.lineCap="round";gctx.lineJoin="round";
 var dctx=dc.getContext("2d");dctx.scale(dpr,dpr);dctx.lineCap="round";dctx.lineJoin="round";
 DL.gctx=gctx;DL.dctx=dctx;DL.dc=dc;DL.W=W;DL.fig=fig;DL.drawing=false;
 dlGuide();
 var pos=function(e){var r=dc.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
 dc.addEventListener("pointerdown",function(e){DL.drawing=true;var p=pos(e);dctx.strokeStyle="#1E2A4A";dctx.lineWidth=4;dctx.beginPath();dctx.moveTo(p.x,p.y);try{dc.setPointerCapture(e.pointerId);}catch(_){}} );
 dc.addEventListener("pointermove",function(e){if(!DL.drawing)return;var p=pos(e);dctx.lineTo(p.x,p.y);dctx.stroke();dctx.beginPath();dctx.moveTo(p.x,p.y);});
 var stop=function(){DL.drawing=false;};
 dc.addEventListener("pointerup",stop);dc.addEventListener("pointercancel",stop);dc.addEventListener("pointerleave",stop);
}
function dlGuide(){
 var c=DL.gctx,fig=DL.fig;if(!c)return;c.clearRect(0,0,200,200);c.fillStyle=fig.bg||"#FCFBF6";c.fillRect(0,0,200,200);
 for(var s=0;s<DL.step;s++){c.lineWidth=3;
  fig.steps[s].forEach(function(sh){c.strokeStyle=sh.fill?(sh.c||"#1E2A4A"):"#1E2A4A";dlShape(c,sh);});}
 fig.steps[DL.step].forEach(function(sh){
  var s2=Object.assign({},sh,{fill:0});c.strokeStyle="#3B82F6";c.lineWidth=6;dlShape(c,s2);});
 var el=document.getElementById("dlstep");if(el)el.textContent=DL.step+1;
}
function dlPrev(){if(DL.step>0){DL.step--;dlGuide();}}
function dlNext(){
 if(DL.step<DL.fig.steps.length-1){DL.step++;dlGuide();beep([560],.05);}
 else{
  sWIN();confetti(24);if(typeof recordAnswer==="function")recordAnswer("Dibujo",true,15);if(typeof artPlus==="function")artPlus();
  var p=(typeof prof==="function")?prof():null;if(p){p.coins+=3;if(typeof save==="function")save();}
  render(topbar("screenMyStuff()")
   +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:10px">🎉 ¡Terminaste tu '+DL.fig.name.replace(/^\S+\s*/,"")+'!</h2>'
   +'<div class="center">'+dlPreview(DL.fig,220)+'</div>'
   +'<p class="center" style="margin-top:10px">+3 🪙</p>'
   +'<button class="kbtn green" style="margin-top:10px" onclick="dlOther()">🔁 Dibujar otra cosa</button>'
   +'<button class="kbtn white" style="margin-top:8px" onclick="screenArt()">← Volver</button>');}
}
function dlClear(){if(DL.dctx&&DL.dc)DL.dctx.clearRect(0,0,DL.W+10,DL.W+10);}
function dlOther(){DL.figIdx=(DL.figIdx+1)%DRAW_FIGS.length;DL.step=0;startDrawLesson();}

/* ============ DIBUJA CON IA (escribe/di algo y Gemini crea el dibujo para colorear) ============ */
let AI={color:"#FF6B6B",erase:false};
function gameAiDraw(){setTheme("kid");
 if(!S.geminiKey){
  return render(topbar("screenMyStuff()")
   +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:6px">✨ Dibuja con IA</h2>'
   +'<div class="card center"><div style="font-size:3rem">🔒</div><p style="font-size:1.05rem;line-height:1.5;margin-top:8px">Este juego crea dibujos nuevos con Inteligencia Artificial.<br>Papá o mamá puede <b>activar la IA</b> aquí mismo (con su correo y contraseña).</p>'
   +(typeof afSetKeyWithParent==="function"?'<button class="kbtn green" style="margin-top:12px" onclick="screenChildAiKey()">🔑 Activar IA</button>':'')
   +'<button class="kbtn white" onclick="screenMyStuff()">Volver</button></div>');
 }
 const chips=["un dinosaurio","un carro de carreras","un gato astronauta","un robot","un tren","un dragón"];
 render(topbar("screenMyStuff()")
  +'<h2 style="font-size:clamp(1.3rem,6vw,1.6rem);text-align:center;margin-bottom:4px">✨ Dibuja con IA</h2>'
  +'<p class="center" style="margin-bottom:12px">Escribe qué quieres colorear y la IA lo dibuja</p>'
  +'<input id="aiprompt" type="text" placeholder="Un dinosaurio con sombrero..." style="width:100%;box-sizing:border-box;font-size:1.15rem;padding:14px;border:2px solid rgba(30,42,74,.15);border-radius:14px;font-family:Nunito;font-weight:700;margin-bottom:10px">'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">'+chips.map(function(c){return '<button class="kbtn white" style="width:auto;display:inline-block;margin:0;padding:8px 14px;font-size:.95rem;min-height:auto" onclick="document.getElementById(\'aiprompt\').value=\''+c+'\'">'+c+'</button>';}).join("")+'</div>'
  +'<div style="display:grid;grid-template-columns:'+(micAvailable?"2fr 1fr":"1fr")+';gap:10px">'
   +'<button class="kbtn green" onclick="aiCreate()">✨ Crear dibujo</button>'
   +(micAvailable()?'<button class="kbtn blue" onclick="aiMic()">🎤 Decirlo</button>':'')
  +'</div>');
}
function aiMic(){
 if(!micAvailable())return;
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;var rec=new SR();rec.lang="es-CO";rec.interimResults=false;rec.maxAlternatives=1;
 var inp=document.getElementById("aiprompt");if(inp)inp.value="🎤 Escuchando…";
 rec.onresult=function(e){var t=e.results[0][0].transcript;if(inp)inp.value=t;setTimeout(aiCreate,300);};
 rec.onerror=function(){if(inp)inp.value="";};
 try{rec.start();}catch(_){}
}
async function aiCreate(){
 var inp=document.getElementById("aiprompt");var what=inp?(inp.value||"").trim():"";
 if(!what||what.indexOf("🎤")>=0){toast("Escribe qué quieres dibujar 🙂",false,1800);return;}
 setTheme("kid");
 render(topbar("gameAiDraw()")+'<div class="card center" style="padding:44px"><div class="spin" style="font-size:3rem">✨</div><h2 style="margin-top:10px">Dibujando "'+esc(what)+'"…</h2><p class="mut">La IA está creando tu dibujo</p></div>');
 try{
  var url=await geminiImage("Professional children's coloring book page of: "+what+". Style: clean bold black vector outlines, smooth confident lines of even thickness, cute friendly kawaii cartoon, rounded shapes. Show the FULL BODY / complete figure centered with generous empty white spaces inside the shapes so a child can color easily. Pure white background. STRICTLY line art: absolutely NO fill color, NO gray, NO shading, NO crosshatching, NO texture, no text or letters. High quality, printable coloring page look.");
  aiShow(url,what);
 }catch(e){if(typeof renderAiError==="function")renderAiError(e,"gameAiDraw()");else{toast("No se pudo crear, intenta otra vez",false,2200);gameAiDraw();}}
}
function aiShow(url,what){
 setTheme("kid");AI={color:"#FF6B6B",erase:false};
 var pal=COLOR_PALETTE.map(function(c){return '<button type="button" onclick="aiSet(\''+c+'\')" aria-label="aicolor" style="width:34px;height:34px;border-radius:50%;border:3px solid '+(AI.color===c?"#1E2A4A":"#fff")+';background:'+c+';box-shadow:0 2px 6px rgba(30,42,74,.25);cursor:pointer"></button>';}).join("");
 render(topbar("gameAiDraw()")
  +'<h2 style="font-size:clamp(1.2rem,5.5vw,1.5rem);text-align:center;margin-bottom:2px">🖍️ Colorea: '+esc(what)+'</h2>'
  +'<p class="center" style="font-size:.85rem;margin-bottom:8px">Toca un color y pinta con el dedo</p>'
  +'<div style="display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin-bottom:8px">'+pal+'<button type="button" onclick="aiEraser()" id="aierase" style="border:none;background:#fff;border-radius:10px;padding:6px 10px;font-family:Fredoka;font-weight:700;box-shadow:0 2px 6px rgba(30,42,74,.2);cursor:pointer">🧽</button></div>'
  +'<div class="card" style="padding:8px"><div id="aistage" style="position:relative;max-width:340px;margin:0 auto"><img id="aiimg" src="'+url+'" alt="dibujo" style="width:100%;display:block;border-radius:10px"><canvas id="aidraw" style="position:absolute;left:0;top:0;width:100%;height:100%;mix-blend-mode:multiply;touch-action:none"></canvas></div></div>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:340px;margin:0 auto">'
   +'<button class="kbtn yellow" onclick="aiClearPaint()" style="min-height:50px">🧽 Limpiar</button>'
   +'<button class="kbtn green" onclick="gameAiDraw()" style="min-height:50px">✨ Otro dibujo</button>'
  +'</div>'
  +'<button class="kbtn purple" style="max-width:340px;margin:10px auto 0" onclick="artFinish(\'screenArt()\')">✅ ¡Terminé mi dibujo! 🎨</button>');
 var img=document.getElementById("aiimg");
 var setup=function(){var cv=document.getElementById("aidraw");if(!cv||!img)return;var w=img.clientWidth||300,h=img.clientHeight||300;var dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);var ctx=cv.getContext("2d");ctx.scale(dpr,dpr);ctx.lineCap="round";ctx.lineJoin="round";AI.ctx=ctx;AI.cv=cv;AI.w=w;AI.h=h;
  var pos=function(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*w,y:(e.clientY-r.top)/r.height*h};};
  cv.addEventListener("pointerdown",function(e){AI.drawing=true;var p=pos(e);ctx.globalCompositeOperation=AI.erase?"destination-out":"source-over";ctx.strokeStyle=AI.color;ctx.lineWidth=AI.erase?26:16;ctx.beginPath();ctx.moveTo(p.x,p.y);try{cv.setPointerCapture(e.pointerId);}catch(_){}} );
  cv.addEventListener("pointermove",function(e){if(!AI.drawing)return;var p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.beginPath();ctx.moveTo(p.x,p.y);});
  var stop=function(){AI.drawing=false;};cv.addEventListener("pointerup",stop);cv.addEventListener("pointercancel",stop);cv.addEventListener("pointerleave",stop);
 };
 if(img.complete&&img.clientWidth)setup();else img.onload=setup;
}
function aiSet(c){AI.color=c;AI.erase=false;var b=document.getElementById("aierase");if(b)b.style.outline="none";document.querySelectorAll('[aria-label="aicolor"]').forEach(function(el,i){el.style.borderColor=(COLOR_PALETTE[i]===c)?"#1E2A4A":"#fff";});}
function aiEraser(){AI.erase=true;var b=document.getElementById("aierase");if(b)b.style.outline="3px solid #3EC97C";}
function aiClearPaint(){if(AI.ctx&&AI.cv){AI.ctx.save();AI.ctx.globalCompositeOperation="destination-out";AI.ctx.fillRect(0,0,AI.w+20,AI.h+20);AI.ctx.restore();}}
