"use strict";
/* ============ RESCATE GALÁCTICO (multiplicación para 2.º de primaria) — todo en CANVAS ============
   Pedido: «un juego de rescatar planetas, estrellas y armar galaxias aprendiendo multiplicación, para un niño que va
   para 2.º grado; moderno e interactivo, con personajes que se puedan armar como marcianitos; canvas y no HTML».
   · 🧑‍🚀 Taller de marcianitos: cuerpo, color, ojos, antenas, boca y extras (algunos se ganan con estrellas).
   · 🗺️ Mapa: cada planeta apagado es una TABLA (orden de 2.º: 2, 10, 5, 3, 4; desafío: 6, 7, 8, 9).
   · 🚀 Misión de 10 retos que van de lo CONCRETO a lo abstracto: grupos de estrellas → filas de cristales →
     saltos en la recta → datos (k × n) → número que falta. Cada acierto llena la energía del planeta.
     Al fallar, el juego DIBUJA la explicación (los grupos y el conteo de a n).
   · Adaptativo: recuerda cada dato (3×4, 7×2…) y repite más los que fallan; los dominados pasan a lo abstracto.
   · 🌌 Mi galaxia: con las estrellas ganadas se arman galaxias (espiral, anillo, corazón…) tocando el cielo.
   Estado: prof().gx. Prefijo gx / GX. Pruebas: GX.step(ms), gxTap(x,y), gxAnswer(i), gxState(). */

const GX_TABLES=[2,10,5,3,4,6,7,8,9];
const GX_CORE=5;
const GX_PAL=["#4ADE80","#60A5FA","#F472B6","#FACC15","#A78BFA","#FB923C","#2DD4BF","#F87171"];
const GX_PCOL={2:["#F472B6","#BE185D"],10:["#60A5FA","#1D4ED8"],5:["#FACC15","#CA8A04"],3:["#4ADE80","#15803D"],4:["#FB923C","#C2410C"],6:["#A78BFA","#6D28D9"],7:["#2DD4BF","#0F766E"],8:["#F87171","#B91C1C"],9:["#38BDF8","#0369A1"]};
const GX_EXTRAS=[{id:"none",nm:"Nada",cost:0},{id:"casco",nm:"Casco",cost:0},{id:"gafas",nm:"Gafas",cost:10},{id:"capa",nm:"Capa",cost:25},{id:"corona",nm:"Corona",cost:50},{id:"jetpack",nm:"Jetpack",cost:80}];
const GX_TABS=[["body","Cuerpo",4],["color","Color",8],["eyes","Ojos",4],["ant","Antenas",4],["mouth","Boca",4],["extra","Extras",6]];
const GX_SHAPES=[{nm:"Espiral"},{nm:"Anillo"},{nm:"Corazón"},{nm:"Doble espiral"},{nm:"Elíptica"}];
const GX_FONT='"Fredoka","Nunito","Segoe UI",system-ui,sans-serif';
const GX_EMO='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
let GX=null;

/* ---------- estado guardado ---------- */
function gxSt(){const p=prof();
 if(!p.gx)p.gx={alien:{body:0,color:0,eyes:0,ant:1,mouth:0,extra:1,name:"Zib"},facts:{},planets:{},bank:0,total:0,galaxies:[{shape:0,stars:[]}],g:0};
 const s=p.gx;if(!s.facts)s.facts={};if(!s.planets)s.planets={};if(!s.galaxies||!s.galaxies.length)s.galaxies=[{shape:0,stars:[]}];if(s.g==null)s.g=0;return s;}
function gxUnlocked(i){if(i===0)return true;const s=gxSt();return !!(s.planets[GX_TABLES[i-1]]&&s.planets[GX_TABLES[i-1]].rescued);}
function gxFact(k,t){const s=gxSt(),key=k+"x"+t;if(!s.facts[key])s.facts[key]={n:0,ok:0,st:0};return s.facts[key];}

/* ---------- utilidades de dibujo ---------- */
function gxRR(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function gxTxt(c,s,x,y,size,col,align,weight){c.font=(weight||700)+" "+size+"px "+GX_FONT;c.fillStyle=col||"#fff";c.textAlign=align||"center";c.textBaseline="middle";c.fillText(s,x,y);}
function gxEmo(c,e,x,y,size){c.font=size+"px "+GX_EMO;c.textAlign="center";c.textBaseline="middle";c.fillStyle="#000";c.fillText(e,x,y);}
function gxStar(c,x,y,r,col,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;c.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);}c.closePath();c.fill();c.restore();}
function gxWrap(c,text,maxW,size){c.font="700 "+size+"px "+GX_FONT;const out=[];let line="";String(text).split(" ").forEach(function(w){const t=line?line+" "+w:w;if(c.measureText(t).width>maxW&&line){out.push(line);line=w;}else line=t;});out.push(line);return out;}
/* botón dibujado en el lienzo (se registra para el toque) */
function gxBtn(c,x,y,w,h,label,fill,fn,opt){
 opt=opt||{};const g=GX,pressed=g.press&&g.press.x===x&&g.press.y===y;
 c.save();if(pressed){c.translate(x+w/2,y+h/2);c.scale(.95,.95);c.translate(-(x+w/2),-(y+h/2));}
 c.shadowColor="rgba(0,0,0,.35)";c.shadowBlur=12;c.shadowOffsetY=5;
 const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,opt.light||fill);gr.addColorStop(1,fill);c.fillStyle=gr;gxRR(c,x,y,w,h,opt.r!=null?opt.r:h/2);c.fill();
 c.shadowBlur=0;c.shadowOffsetY=0;if(opt.stroke){c.strokeStyle=opt.stroke;c.lineWidth=3;gxRR(c,x,y,w,h,opt.r!=null?opt.r:h/2);c.stroke();}
 if(label)gxTxt(c,label,x+w/2,y+h/2+1,opt.size||Math.min(20,h*.42),opt.col||"#fff","center",800);
 c.restore();g.btns.push({x:x,y:y,w:w,h:h,fn:fn});}

/* ---------- el marcianito ---------- */
function gxAlien(c,x,y,s,A,t,mood){
 A=A||{};const col=GX_PAL[(A.color||0)%GX_PAL.length],body=A.body||0,ex=GX_EXTRAS[A.extra||0]?GX_EXTRAS[A.extra||0].id:"none";
 const bob=Math.sin(t*2.4)*s*.05,jump=mood==="happy"?-Math.abs(Math.sin(t*9))*s*.3:0;
 c.save();c.translate(x,y+bob+jump);
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(0,s*1.12-jump-bob,s*.75,s*.13,0,0,7);c.fill();
 /* capa */
 if(ex==="capa"){c.fillStyle="#DC2626";c.beginPath();c.moveTo(-s*.55,-s*.1);c.quadraticCurveTo(-s*.95,s*.9+Math.sin(t*3)*s*.05,-s*.2,s*1.05);c.lineTo(s*.2,s*1.05);c.quadraticCurveTo(s*.95,s*.9+Math.cos(t*3)*s*.05,s*.55,-s*.1);c.closePath();c.fill();}
 if(ex==="jetpack"){c.fillStyle="#94A3B8";gxRR(c,-s*.62,-s*.05,s*.3,s*.7,s*.1);c.fill();gxRR(c,s*.32,-s*.05,s*.3,s*.7,s*.1);c.fill();
  c.fillStyle="rgba(251,146,60,.9)";[-1,1].forEach(function(sg){c.beginPath();c.moveTo(sg*s*.47-s*.1,s*.66);c.lineTo(sg*s*.47,s*(.95+Math.random()*.2));c.lineTo(sg*s*.47+s*.1,s*.66);c.fill();});}
 /* patas y brazos */
 const dark=gxShade(col,-.25);
 c.fillStyle=dark;[-1,1].forEach(function(sg){c.beginPath();c.ellipse(sg*s*.3,s*.98,s*.2,s*.12,0,0,7);c.fill();});
 const up=mood==="happy"?-2+Math.sin(t*14)*.3:mood==="sad"?.4:.2+Math.sin(t*2.4)*.1;
 [-1,1].forEach(function(sg){c.save();c.translate(sg*s*.68,s*.25);c.rotate(sg*up);c.fillStyle=col;c.beginPath();c.ellipse(sg*s*.1,s*.15,s*.13,s*.26,0,0,7);c.fill();c.fillStyle=dark;c.beginPath();c.arc(sg*s*.12,s*.38,s*.1,0,7);c.fill();c.restore();});
 /* cuerpo */
 const gr=c.createRadialGradient(-s*.3,-s*.45,s*.1,0,0,s*1.2);gr.addColorStop(0,gxShade(col,.35));gr.addColorStop(1,col);c.fillStyle=gr;c.beginPath();
 if(body===0)c.ellipse(0,s*.1,s*.78,s*.85,0,0,7);
 else if(body===1)gxRR(c,-s*.6,-s*.75,s*1.2,s*1.7,s*.55);
 else if(body===2){c.moveTo(0,-s*.95);c.bezierCurveTo(s*.55,-s*.5,s*.9,s*.2,s*.75,s*.6);c.quadraticCurveTo(s*.6,s*.95,0,s*.95);c.quadraticCurveTo(-s*.6,s*.95,-s*.75,s*.6);c.bezierCurveTo(-s*.9,s*.2,-s*.55,-s*.5,0,-s*.95);}
 else gxRR(c,-s*.75,-s*.6,s*1.5,s*1.5,s*.3);
 c.fill();
 c.fillStyle="rgba(255,255,255,.28)";c.beginPath();c.ellipse(0,s*.48,s*.38,s*.3,0,0,7);c.fill();
 /* antenas */
 const top=body===2?-s*.95:body===1?-s*.75:body===3?-s*.6:-s*.72,ant=A.ant||0;
 c.strokeStyle=dark;c.lineWidth=s*.07;c.lineCap="round";
 const antTip=function(x0,ang,len){const tx=x0+Math.sin(ang)*len,ty=top-Math.cos(ang)*len;c.beginPath();c.moveTo(x0,top+s*.05);c.quadraticCurveTo(x0+Math.sin(ang)*len*.3,top-len*.6,tx,ty);c.stroke();c.fillStyle="#FDE047";c.beginPath();c.arc(tx,ty,s*.11+Math.sin(t*5)*s*.015,0,7);c.fill();};
 if(ant===1)antTip(0,Math.sin(t*2)*.15,s*.5);
 else if(ant===2){antTip(-s*.25,-.35+Math.sin(t*2)*.1,s*.45);antTip(s*.25,.35-Math.sin(t*2)*.1,s*.45);}
 else if(ant===3){c.beginPath();for(let i=0;i<=24;i++){const k=i/24;c.lineTo(Math.sin(k*Math.PI*6)*s*.09,top-k*s*.55-Math.sin(t*4)*s*.04*k);}c.stroke();c.fillStyle="#F472B6";c.beginPath();c.arc(0,top-s*.6-Math.sin(t*4)*s*.04,s*.13,0,7);c.fill();}
 /* ojos */
 const eyes=A.eyes||0,blink=(t%3.6)>3.45,ey=body===3?-s*.15:-s*.12;
 const eye=function(x,yy,r){c.fillStyle="#fff";c.beginPath();c.ellipse(x,yy,r,blink?r*.12:r*1.1,0,0,7);c.fill();
  if(!blink){c.fillStyle="#0F172A";c.beginPath();c.arc(x+r*.18,yy+(mood==="sad"?r*.3:r*.1),r*.52,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(x+r*.38,yy-r*.15,r*.18,0,7);c.fill();}};
 if(mood==="happy"&&!blink){c.strokeStyle="#0F172A";c.lineWidth=s*.07;const xs=eyes===1?[0]:eyes===2?[-s*.32,0,s*.32]:[-s*.27,s*.27];xs.forEach(function(xx){c.beginPath();c.arc(xx,ey+s*.05,s*.13,Math.PI*1.1,Math.PI*1.9);c.stroke();});}
 else if(eyes===0){eye(-s*.27,ey,s*.17);eye(s*.27,ey,s*.17);}
 else if(eyes===1)eye(0,ey,s*.28);
 else if(eyes===2){eye(-s*.34,ey+s*.04,s*.13);eye(0,ey-s*.06,s*.15);eye(s*.34,ey+s*.04,s*.13);}
 else{eye(-s*.3,ey,s*.24);eye(s*.3,ey,s*.24);}
 /* boca */
 const my=s*.28,mo=A.mouth||0;c.strokeStyle="#7F1D1D";c.fillStyle="#7F1D1D";c.lineWidth=s*.06;c.lineCap="round";c.beginPath();
 if(mood==="sad"){c.arc(0,my+s*.14,s*.14,Math.PI*1.15,Math.PI*1.85);c.stroke();}
 else if(mo===0||mood==="happy"){c.arc(0,my-s*.05,s*.2,Math.PI*.12,Math.PI*.88);mood==="happy"?(c.closePath(),c.fill()):c.stroke();}
 else if(mo===1){c.arc(0,my-s*.06,s*.2,0,Math.PI);c.closePath();c.fill();c.fillStyle="#fff";c.fillRect(-s*.1,my-s*.06,s*.08,s*.08);c.fillRect(s*.03,my-s*.06,s*.08,s*.08);}
 else if(mo===2){c.ellipse(0,my,s*.09,s*.11,0,0,7);c.fill();}
 else{c.arc(0,my-s*.05,s*.18,Math.PI*.1,Math.PI*.9);c.stroke();c.fillStyle="#FB7185";c.beginPath();c.ellipse(s*.02,my+s*.12,s*.08,s*.1,0,0,7);c.fill();}
 /* extras */
 if(ex==="gafas"){c.fillStyle="rgba(15,23,42,.88)";gxRR(c,-s*.5,ey-s*.13,s*.42,s*.26,s*.1);c.fill();gxRR(c,s*.08,ey-s*.13,s*.42,s*.26,s*.1);c.fill();c.fillRect(-s*.1,ey-s*.04,s*.2,s*.05);}
 if(ex==="corona"){c.fillStyle="#FACC15";c.beginPath();c.moveTo(-s*.35,top+s*.05);c.lineTo(-s*.35,top-s*.25);c.lineTo(-s*.17,top-s*.08);c.lineTo(0,top-s*.32);c.lineTo(s*.17,top-s*.08);c.lineTo(s*.35,top-s*.25);c.lineTo(s*.35,top+s*.05);c.closePath();c.fill();}
 if(ex==="casco"){c.strokeStyle="rgba(186,230,253,.9)";c.lineWidth=s*.05;c.fillStyle="rgba(186,230,253,.18)";c.beginPath();c.arc(0,s*.02,s*1.12,0,7);c.fill();c.stroke();c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.ellipse(-s*.5,-s*.55,s*.16,s*.08,-.7,0,7);c.fill();}
 c.restore();}
function gxShade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const T=f<0?0:255,p=Math.abs(f);r=Math.round((T-r)*p+r);g=Math.round((T-g)*p+g);b=Math.round((T-b)*p+b);return"rgb("+r+","+g+","+b+")";}

/* ---------- planetas ---------- */
function gxPlanet(c,x,y,r,t,state,tm,energy){
 const pc=GX_PCOL[t]||["#94A3B8","#475569"];c.save();c.translate(x,y);
 if(state==="rescued"||energy!=null){
  const e=energy==null?1:energy;
  c.fillStyle="rgba("+(e>.5?"255,255,255":"148,163,184")+","+(.12+.1*e)+")";c.beginPath();c.arc(0,0,r*1.45+Math.sin(tm*2)*r*.04,0,7);c.fill();
  const g=c.createRadialGradient(-r*.4,-r*.4,r*.1,0,0,r);g.addColorStop(0,e>0?gxShade(pc[0],.35*e):"#64748B");g.addColorStop(1,e>0?pc[1]:"#1E293B");
  c.globalAlpha=1;c.fillStyle="#1E293B";c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.globalAlpha=Math.max(.15,e);c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle="rgba(255,255,255,"+(.18*e)+")";[[-.3,.2,.22],[.35,-.25,.14],[.1,.45,.1]].forEach(function(p){c.beginPath();c.arc(p[0]*r,p[1]*r,p[2]*r,0,7);c.fill();});
  if(e>=1){c.strokeStyle=gxShade(pc[0],.5);c.lineWidth=r*.09;c.beginPath();c.ellipse(0,0,r*1.55,r*.42,-.35,Math.PI*1.05,Math.PI*1.95);c.stroke();}
 }else{
  const g=c.createRadialGradient(-r*.4,-r*.4,r*.1,0,0,r);g.addColorStop(0,state==="locked"?"#334155":"#64748B");g.addColorStop(1,state==="locked"?"#0F172A":"#1E293B");c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.strokeStyle="rgba(148,163,184,.35)";c.lineWidth=2;c.beginPath();c.moveTo(-r*.5,-r*.1);c.lineTo(-r*.1,r*.15);c.lineTo(r*.2,-r*.05);c.lineTo(r*.55,r*.3);c.stroke();
  if(state==="sos"){c.strokeStyle="rgba(248,113,113,"+(.4+.4*Math.abs(Math.sin(tm*3)))+")";c.lineWidth=3;c.beginPath();c.arc(0,0,r*1.18+Math.sin(tm*3)*r*.08,0,7);c.stroke();}}
 c.restore();}

/* ---------- motor ---------- */
function gxCleanup(){if(!GX)return;try{cancelAnimationFrame(GX.raf);if(GX.ro)GX.ro.disconnect();document.removeEventListener("keydown",GX.key);}catch(e){}GX=null;}
function screenGalaxia(){setTheme("teen");
 if(typeof stopGames==="function")stopGames();
 render(topbar(profType()==="kid"?"screenKidMap()":"screenTeenHome()")+'<div id="gxBox" style="margin:0 -6px"></div>');
 document.body.classList.add("teen");
 const el=document.getElementById("gxBox");if(!el)return;
 const cv=document.createElement("canvas");cv.style.cssText="width:100%;display:block;border-radius:24px;touch-action:none;box-shadow:0 16px 40px rgba(0,0,0,.45)";el.appendChild(cv);
 GX={el:el,cv:cv,c:cv.getContext("2d"),t:0,W:360,H:600,btns:[],scr:"home",parts:[],stars:[],press:null,tab:0,M:null};
 for(let i=0;i<140;i++)GX.stars.push({x:Math.random(),y:Math.random(),z:.2+Math.random()*.8,p:Math.random()*6});
 const size=function(){if(!GX)return;const W=Math.max(300,el.clientWidth||360),top=el.getBoundingClientRect().top+(window.scrollY||0),H=Math.round(Math.max(540,Math.min(860,(window.innerHeight||720)-Math.min(top,200)-14)));const d=Math.min(2,window.devicePixelRatio||1);GX.W=W;GX.H=H;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv.style.height=H+"px";GX.c.setTransform(d,0,0,d,0,0);};
 size();if(window.ResizeObserver){GX.ro=new ResizeObserver(size);GX.ro.observe(el);}
 const pos=function(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*GX.W/r.width,y:(e.clientY-r.top)*GX.H/r.height};};
 cv.addEventListener("pointerdown",function(e){if(!GX)return;const p=pos(e),b=gxHitBtn(p.x,p.y);GX.press=b?{x:b.x,y:b.y}:null;GX.down=p;GX.drawing=false;
  if(!b&&gxBoardDown(p.x,p.y)){GX.drawing=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}}});
 cv.addEventListener("pointermove",function(e){if(GX&&GX.drawing){const p=pos(e);gxBoardMove(p.x,p.y);}});
 cv.addEventListener("pointerup",function(e){if(!GX)return;const p=pos(e);GX.press=null;if(GX.drawing){GX.drawing=false;gxBoardUp();return;}gxTap(p.x,p.y);});
 cv.addEventListener("pointercancel",function(){if(GX){GX.press=null;GX.drawing=false;gxBoardUp();}});
 cv.addEventListener("pointerleave",function(){if(GX)GX.press=null;});
 GX.key=function(e){if(!GX||!GX.M||GX.scr!=="mission")return;const k="1234".indexOf(e.key);if(k>=0){e.preventDefault();gxAnswer(k);}else if((e.key==="Enter"||e.key===" ")&&GX.M.phase==="wrong"){e.preventDefault();gxNextQ();}};
 document.addEventListener("keydown",GX.key);
 let last=performance.now();
 (function loop(){if(!GX||!document.body.contains(cv)){gxCleanup();return;}GX.raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;gxFrame(dt);})();}
function gxHitBtn(x,y){if(!GX)return null;for(let i=GX.btns.length-1;i>=0;i--){const b=GX.btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return b;}return null;}
function gxTap(x,y){if(!GX)return;const b=gxHitBtn(x,y);if(b){try{beep([660],.04);}catch(e){}b.fn();return;}if(GX.scr==="galaxy")gxPlaceStar(x,y);}
function gxGo(scr){if(!GX||typeof kzGalaxia==="function"&&!kzGalaxia(scr))return;GX.scr=scr;GX.t0=GX.t;GX.parts=[];if(scr!=="mission")GX.M=null;}
function gxFrame(dt){
 const g=GX,c=g.c,W=g.W,H=g.H;g.t+=dt;g.btns=[];
 /* fondo: espacio con nebulosas y estrellas en paralaje */
 const bg=c.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#0B1026");bg.addColorStop(.5,"#140B2E");bg.addColorStop(1,"#06131F");c.fillStyle=bg;c.fillRect(0,0,W,H);
 [[.2,.25,"rgba(139,92,246,.22)"],[.85,.6,"rgba(236,72,153,.16)"],[.4,.9,"rgba(34,211,238,.14)"]].forEach(function(n,i){const x=W*n[0]+Math.sin(g.t*.2+i)*14,y=H*n[1],r=W*.6,gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,n[2]);gr.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=gr;c.fillRect(0,0,W,H);});
 g.stars.forEach(function(s){const y=((s.y*H+g.t*12*s.z)%H);c.fillStyle="rgba(255,255,255,"+(.3+.6*s.z*Math.abs(Math.sin(g.t*1.5+s.p)))+")";c.fillRect(s.x*W,y,s.z*2.2,s.z*2.2);});
 if(g.scr==="home")gxHome(c,W,H,dt);else if(g.scr==="build")gxBuild(c,W,H);else if(g.scr==="mission")gxMission(c,W,H,dt);else if(g.scr==="rescue")gxRescue(c,W,H);else if(g.scr==="galaxy")gxGalaxy(c,W,H);
 /* partículas */
 for(let i=g.parts.length-1;i>=0;i--){const p=g.parts[i];p.t+=dt;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.max(0,1-p.t/(p.life||1));if(a<=0){g.parts.splice(i,1);continue;}c.globalAlpha=a;gxStar(c,p.x,p.y,p.s,p.c,p.t*4);}
 c.globalAlpha=1;}
function gxBurst(x,y,n,cols,opt){opt=opt||{};cols=cols||["#FDE047","#F472B6","#60A5FA","#4ADE80","#fff"];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(opt.v||220)*(.4+Math.random());GX.parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(opt.up||80),g:opt.g==null?300:opt.g,t:0,life:opt.life||1.1,s:3+Math.random()*5,c:cols[i%cols.length]});}}

/* ---------- MAPA ---------- */
function gxPlanetPos(i,W,H){const cols=3,row=Math.floor(i/cols),col=row%2?cols-1-(i%cols):i%cols,top=122,bot=H-206,rows=Math.ceil(GX_TABLES.length/cols);
 return{x:W*(.2+.3*col)+Math.sin(i*1.7)*W*.03,y:top+row*(bot-top)/Math.max(1,rows-1)};}
function gxHome(c,W,H){
 const g=GX,s=gxSt(),A=s.alien,R=Math.max(22,Math.min(W*.11,46,(H-328)/7.2));
 gxTxt(c,"Rescate Galáctico",W/2,34,Math.min(28,W*.075),"#fff","center",800);
 gxTxt(c,"Aprende a multiplicar rescatando planetas",W/2,62,Math.min(14,W*.038),"rgba(226,232,240,.85)","center",600);
 /* marcianito (abre el taller) */
 c.save();c.fillStyle="rgba(255,255,255,.08)";c.beginPath();c.arc(40,40,30,0,7);c.fill();c.restore();
 gxAlien(c,40,40,16,A,g.t,null);g.btns.push({x:10,y:10,w:60,h:60,fn:function(){gxGo("build");}});
 c.fillStyle="rgba(250,204,21,.18)";gxRR(c,W-92,22,78,34,17);c.fill();gxStar(c,W-74,39,10,"#FACC15",g.t);gxTxt(c,String(s.bank),W-40,40,17,"#FDE68A","center",800);
 /* camino entre planetas */
 c.setLineDash([4,8]);c.strokeStyle="rgba(148,163,184,.4)";c.lineWidth=3;c.beginPath();
 GX_TABLES.forEach(function(t,i){const p=gxPlanetPos(i,W,H);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);});c.stroke();c.setLineDash([]);
 let sosIdx=-1;
 GX_TABLES.forEach(function(t,i){
  const p=gxPlanetPos(i,W,H),pl=s.planets[t]||{},un=gxUnlocked(i),st=pl.rescued?"rescued":un?"sos":"locked";if(st==="sos"&&sosIdx<0)sosIdx=i;
  gxPlanet(c,p.x,p.y,R,t,st,g.t);
  gxTxt(c,"×"+t,p.x,p.y+1,R*.62,st==="locked"?"rgba(148,163,184,.55)":"#fff","center",800);
  if(st==="rescued")for(let k=0;k<3;k++)gxStar(c,p.x-R*.5+k*R*.5,p.y+R+12,7,k<(pl.stars||0)?"#FACC15":"rgba(148,163,184,.4)");
  else if(st==="sos")gxTxt(c,"¡SOS!",p.x,p.y+R+12,13,"#FCA5A5","center",800);
  else gxEmo(c,"🔒",p.x,p.y+R+12,13);
  if(i>=GX_CORE&&st!=="locked")gxTxt(c,"desafío",p.x,p.y-R-10,11,"#C4B5FD","center",700);
  if(un)g.btns.push({x:p.x-R,y:p.y-R,w:R*2,h:R*2,fn:(function(tt){return function(){gxStartMission([tt]);};})(t)});});
 /* nave apuntando al planeta con SOS */
 if(sosIdx>=0){const p=gxPlanetPos(sosIdx,W,H),ang=g.t*1.2;const sx=p.x+Math.cos(ang)*R*1.7,sy=p.y+Math.sin(ang)*R*1.1;gxEmo(c,"🛸",sx,sy,22);}
 /* botones de abajo */
 const by=H-138,bw=(W-48)/2,rescued=GX_TABLES.filter(function(t){return s.planets[t]&&s.planets[t].rescued;});
 gxBtn(c,16,by,bw,52,"🌌 Mi galaxia","#7C3AED",function(){gxGo("galaxy");},{light:"#A78BFA"});
 gxBtn(c,32+bw,by,bw,52,"🧑‍🚀 Mi marciano","#0891B2",function(){gxGo("build");},{light:"#22D3EE"});
 if(rescued.length>=2)gxBtn(c,16,by+62,W-32,52,"☄️ Cometa de repaso (tablas mezcladas)","#DB2777",function(){gxStartMission(rescued);},{light:"#F472B6"});
 else gxTxt(c,sosIdx>=0?"👆 Toca el planeta con SOS para empezar":"¡Rescataste todos los planetas! 🎉",W/2,by+86,15,"#E2E8F0","center",700);}

/* ---------- TALLER DE MARCIANITOS ---------- */
function gxBuild(c,W,H){
 const g=GX,s=gxSt(),A=s.alien,tab=GX_TABS[g.tab];
 gxTxt(c,"Taller de marcianitos",W/2,30,22,"#fff","center",800);
 const pr=Math.max(26,Math.min(Math.min(W,H)*.15,(H-390)/2.85));gxAlien(c,W/2,58+pr*1.45,pr,A,g.t,g.bounce&&g.t-g.bounce<1?"happy":null);
 gxTxt(c,A.name||"Zib",W/2,58+pr*2.85,22,"#FDE68A","center",800);
 g.btns.push({x:W/2-80,y:58+pr*2.65,w:160,h:40,fn:function(){const n=window.prompt("¿Cómo se llama tu marcianito?",A.name||"");if(n&&n.trim()){A.name=n.trim().slice(0,12);save();}}});
 gxTxt(c,"✏️ toca el nombre para cambiarlo",W/2,58+pr*2.85+20,11,"rgba(226,232,240,.7)","center",600);
 /* pestañas */
 const ty=58+pr*2.85+34,tw=(W-24)/3;
 GX_TABS.forEach(function(tb,i){const x=12+(i%3)*tw,y=ty+Math.floor(i/3)*44,on=i===g.tab;gxBtn(c,x+3,y,tw-6,38,tb[1],on?"#7C3AED":"rgba(51,65,85,.9)",function(){g.tab=i;},{size:15,light:on?"#A78BFA":"rgba(71,85,105,.95)"});});
 /* opciones */
 const oy=ty+96,cols=tab[0]==="color"?4:3,n=tab[2],cw=(W-24)/cols,ch=Math.max(58,Math.min(92,(H-oy-74)/Math.ceil(n/cols)));
 for(let i=0;i<n;i++){const x=12+(i%cols)*cw,y=oy+Math.floor(i/cols)*ch,on=(A[tab[0]]||0)===i;
  const ex=tab[0]==="extra"?GX_EXTRAS[i]:null,locked=ex&&ex.cost>s.total;
  c.fillStyle=on?"rgba(167,139,250,.35)":"rgba(30,41,59,.75)";gxRR(c,x+4,y+4,cw-8,ch-8,16);c.fill();if(on){c.strokeStyle="#C4B5FD";c.lineWidth=3;gxRR(c,x+4,y+4,cw-8,ch-8,16);c.stroke();}
  if(tab[0]==="color"){c.fillStyle=GX_PAL[i];c.beginPath();c.arc(x+cw/2,y+ch/2,Math.min(cw,ch)*.28,0,7);c.fill();}
  else{const B=Object.assign({},A);B[tab[0]]=i;if(tab[0]!=="extra"&&GX_EXTRAS[B.extra||0]&&GX_EXTRAS[B.extra||0].id==="casco")B.extra=0;c.save();if(locked)c.globalAlpha=.35;gxAlien(c,x+cw/2,y+ch*(ex?.42:.52),Math.min(cw,ch)*(ex?.24:.3),B,g.t+i,null);c.restore();
   if(ex)gxTxt(c,locked?"🔒 "+ex.cost+"⭐":ex.nm,x+cw/2,y+ch-14,11,locked?"#FDE68A":"#E2E8F0","center",700);}
  g.btns.push({x:x+4,y:y+4,w:cw-8,h:ch-8,fn:(function(k,lk,cost){return function(){if(lk){if(typeof toast==="function")toast("Necesitas "+cost+" ⭐ en total (tienes "+s.total+"). ¡Rescata planetas!",false,2200);return;}A[tab[0]]=k;save();g.bounce=g.t;gxBurst(W/2,58+pr*1.45,10);};})(i,locked,ex?ex.cost:0)});}
 const by=H-62;
 gxBtn(c,16,by,(W-44)/2,48,"🎲 Sorpresa","#DB2777",function(){GX_TABS.forEach(function(tb){let v=Math.floor(Math.random()*tb[2]);if(tb[0]==="extra"){const ok=GX_EXTRAS.map(function(e,i){return e.cost<=s.total?i:-1;}).filter(function(i){return i>=0;});v=ok[Math.floor(Math.random()*ok.length)];}A[tb[0]]=v;});save();g.bounce=g.t;gxBurst(W/2,58+pr*1.45,18);},{light:"#F472B6"});
 gxBtn(c,28+(W-44)/2,by,(W-44)/2,48,"✓ ¡Listo!","#16A34A",function(){gxGo("home");},{light:"#4ADE80"});}

/* ---------- MISIÓN ---------- */
function gxPickK(t,M){
 const ks=[];for(let k=1;k<=10;k++){const f=gxFact(k,t),acc=f.n?f.ok/f.n:.5;let w=1+(f.n<2?2:0)+(1-acc)*3+(f.st>=3?-0.6:0);if(M.lastK===k+"x"+t)w=0;ks.push([k,Math.max(.05,w)]);}
 let sum=ks.reduce(function(a,b){return a+b[1];},0),r=Math.random()*sum;for(let i=0;i<ks.length;i++){r-=ks[i][1];if(r<=0)return ks[i][0];}return ks[ks.length-1][0];}
function gxStartMission(tables){
 if(!GX)return;gxGo("mission");gxBd().on=false;
 GX.M={tables:tables,i:0,n:10,ok:0,energy:0,phase:"ask",q:null,lastK:null,mix:tables.length>1};gxNewQ();}
function gxNewQ(){
 const M=GX.M,t=M.tables[Math.floor(Math.random()*M.tables.length)],k=gxPickK(t,M),f=gxFact(k,t),p=k*t;M.lastK=k+"x"+t;
 let type;
 const concrete=[];if(p<=40)concrete.push("groups");if(p<=50&&k<=6)concrete.push("array");if(k<=8&&p<=60)concrete.push("jump");
 const rr=Math.random();
 if(M.i<3&&concrete.length&&!M.mix)type=concrete[M.i%concrete.length];        /* empieza siempre con algo que se ve */
 else if(f.ok>=2&&f.st>=1)type=rr<.55?"facts":"missing";                       /* dato dominado: abstracto */
 else if(f.ok>=1)type=rr<.5?"facts":(rr<.7?"missing":(concrete.length?concrete[Math.floor(Math.random()*concrete.length)]:"facts"));
 else if(M.i>=7)type="facts";                                                   /* al final de la misión, el dato solo */
 else type=concrete.length?concrete[Math.floor(Math.random()*concrete.length)]:"facts";
 const ans=type==="missing"?t:p;
 const cand=type==="missing"?[t+1,t-1,t+2,k,p-t>0?Math.round(p/(k+1)):t+3]:[p+t,p-t,(k+1)*(t+1),k+t,p+1,p-1,p+2];
 const ops=[ans];cand.forEach(function(v){if(ops.length<4&&v>0&&ops.indexOf(v)<0)ops.push(v);});let gg=1;while(ops.length<4){if(ops.indexOf(ans+gg)<0)ops.push(ans+gg);gg++;}
 const sh=shuffled(ops);
 M.q={t:t,k:k,p:p,type:type,ops:sh,a:sh.indexOf(ans),t0:GX.t,start:Date.now(),wrong:0};M.phase="ask";
 const bd=gxBd();bd.on=false;bd.items=[];bd.cur=null;bd.done=false;bd.tool="tiza";GX.drawing=false;
 M.ast=sh.map(function(v,i){return{x:0,y:0,ph:Math.random()*6,v:v};});
 const say={groups:"Hay "+k+" grupos de "+t+" estrellas. ¿Cuántas estrellas hay en total?",array:"Hay "+k+" filas de "+t+" cristales. ¿Cuántos cristales hay?",jump:"El marcianito salta de "+t+" en "+t+". ¿A qué número llega en el salto "+k+"?",facts:"¿Cuánto es "+k+" por "+t+"?",missing:k+" por cuánto da "+p+"?"}[type];
 M.q.say=say;setTimeout(function(){if(GX&&GX.M&&GX.M.q&&GX.M.q.say===say&&typeof speakFast==="function")speakFast(say);},250);}
function gxAnswer(i){
 const M=GX&&GX.M;if(!M||M.phase!=="ask"||!M.q)return;
 const q=M.q,ok=i===q.a,f=gxFact(q.k,q.t),secs=Math.round((Date.now()-q.start)/1000);
 f.n++;if(ok&&!q.wrong){f.ok++;f.st++;}else f.st=0;
 try{recordAnswer("Multiplicación",ok,secs);if(typeof recordTopic==="function")recordTopic("multi",ok);}catch(e){}
 const W=GX.W,H=GX.H,ap=gxAnsPos(i,W,H);
 if(ok){
  if(!q.wrong)M.ok++;M.energy=Math.min(M.n,M.energy+1);M.phase="right";M.tRight=GX.t;M.shot={x0:70,y0:90,x1:ap.x,y1:ap.y,t:GX.t};
  try{sOK();}catch(e){}gxBurst(ap.x,ap.y,22);
  setTimeout(function(){if(GX&&GX.M===M){M.i++;if(M.i>=M.n)gxEndMission();else gxNewQ();}},1100);}
 else{q.wrong++;M.phase="wrong";M.tWrong=GX.t;M.chosen=i;try{sNO();}catch(e){}
  const exp=q.type==="missing"?q.k+" × "+q.t+" = "+q.p+". Cuenta de "+q.t+" en "+q.t+" "+q.k+" veces.":q.k+" grupos de "+q.t+" son "+q.p+".";
  if(typeof speakFast==="function")speakFast(exp);}
 save();}
function gxNextQ(){const M=GX&&GX.M;if(!M)return;M.i++;if(M.i>=M.n)gxEndMission();else gxNewQ();}
function gxAnsPos(i,W,H){const n=4,r=Math.min(W*.1,40),gap=(W-n*r*2)/(n+1);return{x:gap+r+i*(r*2+gap),y:H-70,r:r};}
function gxMission(c,W,H,dt){
 const g=GX,M=g.M,s=gxSt();if(!M||!M.q)return;const q=M.q;
 /* cabecera: nave + energía + planeta */
 gxAlien(c,56,74,16,s.alien,g.t,M.phase==="right"?"happy":M.phase==="wrong"?"sad":null);
 c.fillStyle="rgba(148,163,184,.25)";c.beginPath();c.ellipse(56,98,30,8,0,0,7);c.fill();
 const ex=W-56,ey=64,pr=36;gxPlanet(c,ex,ey,pr,M.mix?3:M.tables[0],"sos",g.t,M.energy/M.n);
 gxTxt(c,M.mix?"☄️ Repaso":"×"+M.tables[0],ex,ey+1,18,"#fff","center",800);
 const bx=96,bw=W-bx-108;c.fillStyle="rgba(255,255,255,.12)";gxRR(c,bx,58,bw,14,7);c.fill();
 for(let i=0;i<M.n;i++){if(i<M.energy){c.fillStyle=i<M.energy-1||M.phase!=="right"?"#22D3EE":"rgba(34,211,238,"+(.4+.6*Math.abs(Math.sin(g.t*10)))+")";gxRR(c,bx+2+i*(bw-4)/M.n,60,(bw-4)/M.n-2,10,5);c.fill();}}
 gxTxt(c,"Energía · "+(M.i+1)+" / "+M.n,bx+bw/2,46,12,"rgba(226,232,240,.85)","center",700);
 const bd=gxBd(),bdShow=bd.on&&M.phase!=="wrong";
 if(M.phase!=="wrong"){const bfw=Math.min(bw,136),big=q.p>=20&&gxFact(q.k,q.t).ok<1&&!bd.on&&M.phase==="ask";
  gxBtn(c,bx+bw/2-bfw/2,79,bfw,28,bd.on?"✖ Cerrar pizarra":"✏️ Pizarra",bd.on?"#334155":(big?"#CA8A04":"#0F766E"),gxBoardToggle,{size:13,light:bd.on?"#475569":(big?"#FDE047":"#2DD4BF"),stroke:big?"rgba(254,240,138,"+(.4+.6*Math.abs(Math.sin(g.t*3)))+")":null});}
 gxBtn(c,8,8,30,30,"✕","rgba(71,85,105,.9)",function(){gxGo("home");},{size:15});
 /* zona de la pregunta */
 const top=112,bottom=H-130,midY=(top+bottom)/2;
 c.fillStyle="rgba(15,23,42,.55)";gxRR(c,12,top,W-24,bottom-top,24);c.fill();c.strokeStyle="rgba(139,92,246,.4)";c.lineWidth=2;gxRR(c,12,top,W-24,bottom-top,24);c.stroke();
 const k=q.k,t=q.t,showAns=M.phase!=="ask";
 if(bdShow)gxBoardDraw(c,W,H);
 else if(q.type==="groups"||(M.phase==="wrong"&&q.type!=="array"&&q.type!=="jump")){
  gxTxt(c,M.phase==="wrong"?"Mira: "+k+" grupos de "+t:k+" grupos de "+t+" estrellas",W/2,top+24,17,"#E9D5FF","center",800);
  const cols=k<=3?k:k<=6?3:k<=8?4:5,rows=Math.ceil(k/cols),cw=(W-40)/cols,chh=(bottom-top-(M.phase==="wrong"?150:92))/rows,rr=Math.min(cw,chh)*.42;
  for(let gi=0;gi<k;gi++){const cx=20+cw*(gi%cols)+cw/2,cy=top+56+chh*Math.floor(gi/cols)+chh/2,app=Math.min(1,Math.max(0,(g.t-q.t0)*3-gi*.25));
   c.fillStyle="rgba(139,92,246,"+(.2*app)+")";c.beginPath();c.arc(cx,cy,rr*app,0,7);c.fill();c.strokeStyle="rgba(196,181,253,"+(.6*app)+")";c.lineWidth=2;c.beginPath();c.arc(cx,cy,rr*app,0,7);c.stroke();
   for(let si=0;si<t;si++){const a=si/t*6.28-1.57,d=t===1?0:rr*.58,sx=cx+Math.cos(a)*d,sy=cy+Math.sin(a)*d;gxStar(c,sx,sy,Math.min(9,rr*.24)*app,"#FDE047",g.t*.5+si);}
   if(M.phase==="wrong")gxTxt(c,String(t*(gi+1)),cx,cy+rr+12,14,"#FDE68A","center",800);}
  if(M.phase==="wrong")gxTxt(c,Array.from({length:k},function(_,i){return t*(i+1);}).join(", ")+"  →  "+k+" × "+t+" = "+q.p,W/2,bottom-76,Math.min(18,W*.045),"#86EFAC","center",800);}
 else if(q.type==="array"){
  gxTxt(c,M.phase==="wrong"?"Mira: "+k+" filas de "+t+" = "+q.p:k+" filas de "+t+" cristales",W/2,top+24,17,"#E9D5FF","center",800);
  const avH=bottom-top-(M.phase==="wrong"?140:90),cell=Math.min((W-60)/t,avH/k,36),gx0=W/2-cell*t/2,gy0=top+50+(avH-cell*k)/2;
  for(let r=0;r<k;r++)for(let cc=0;cc<t;cc++){const app=Math.min(1,Math.max(0,(g.t-q.t0)*4-(r*t+cc)*.03)),x=gx0+cc*cell+cell/2,y=gy0+r*cell+cell/2,rr=cell*.36*app;
   c.fillStyle=["#22D3EE","#A78BFA","#F472B6","#4ADE80"][r%4];c.beginPath();c.moveTo(x,y-rr);c.lineTo(x+rr*.8,y);c.lineTo(x,y+rr);c.lineTo(x-rr*.8,y);c.closePath();c.fill();}
  if(M.phase==="wrong")for(let r=0;r<k;r++)gxTxt(c,String(t*(r+1)),gx0+cell*t+16,gy0+r*cell+cell/2,13,"#FDE68A","left",800);}
 else if(q.type==="jump"){
  gxTxt(c,"Salta de "+t+" en "+t+": ¿a qué número llega en el salto "+k+"?",W/2,top+24,Math.min(17,W*.042),"#E9D5FF","center",800);
  const x0=30,x1=W-30,ly=midY+30,max=t*k,sc=(x1-x0)/max;
  c.strokeStyle="#94A3B8";c.lineWidth=3;c.beginPath();c.moveTo(x0,ly);c.lineTo(x1,ly);c.stroke();
  for(let j=0;j<=k;j++){const x=x0+j*t*sc;c.beginPath();c.moveTo(x,ly-8);c.lineTo(x,ly+8);c.stroke();gxTxt(c,(j<k||showAns)?String(j*t):"?",x,ly+22,13,j===k?"#FDE047":"#E2E8F0","center",800);}
  const hops=showAns?k:k-1,ht=Math.min(hops,(g.t-q.t0)*1.6);
  for(let j=0;j<Math.floor(ht);j++){c.strokeStyle="rgba(244,114,182,.8)";c.lineWidth=2;c.beginPath();c.moveTo(x0+j*t*sc,ly-4);c.quadraticCurveTo(x0+(j+.5)*t*sc,ly-44,x0+(j+1)*t*sc,ly-4);c.stroke();}
  const fr=ht-Math.floor(ht),cur=Math.floor(ht),ax=x0+(cur+(cur<hops?fr:0))*t*sc,ay=ly-14-(cur<hops?Math.sin(fr*Math.PI)*40:0);
  gxAlien(c,ax,ay-12,12,s.alien,g.t,null);}
 else{ /* datos y número que falta */
  const txt=q.type==="missing"?k+" × ? = "+q.p:k+" × "+t+" = "+(showAns&&M.phase==="right"?q.p:"?");
  gxTxt(c,txt,W/2,midY-10,Math.min(56,W*.14),"#fff","center",800);
  gxTxt(c,q.type==="missing"?"¿Qué número falta?":"¡Dispara al asteroide correcto!",W/2,midY+40,16,"#C4B5FD","center",700);
  if(M.phase==="wrong")gxTxt(c,k+" × "+t+" = "+q.p+"  ("+Array.from({length:Math.min(k,10)},function(_,i){return t*(i+1);}).join(", ")+")",W/2,bottom-76,Math.min(15,W*.038),"#86EFAC","center",800);}
 /* respuestas: asteroides / orbes */
 q.ops.forEach(function(v,i){const p=gxAnsPos(i,W,H),fl=Math.sin(g.t*2+i)*4,isA=i===q.a,isC=i===M.chosen;
  let fill="#475569",ring="#94A3B8";
  if(M.phase==="right"&&isA){fill="#16A34A";ring="#86EFAC";}else if(M.phase==="wrong"){if(isA){fill="#16A34A";ring="#86EFAC";}else if(isC){fill="#B91C1C";ring="#FCA5A5";}}
  const gr=c.createRadialGradient(p.x-p.r*.3,p.y-p.r*.3+fl,p.r*.1,p.x,p.y+fl,p.r);gr.addColorStop(0,gxShade(fill==="#475569"?"#64748B":fill,.25));gr.addColorStop(1,fill);
  c.fillStyle=gr;c.beginPath();for(let a=0;a<12;a++){const ang=a/12*6.28,rad=p.r*(q.type==="facts"||q.type==="missing"?(.86+((a*7+i*3)%5)*.04):1);c.lineTo(p.x+Math.cos(ang)*rad,p.y+fl+Math.sin(ang)*rad);}c.closePath();c.fill();
  c.strokeStyle=ring;c.lineWidth=3;c.stroke();
  gxTxt(c,String(v),p.x,p.y+fl+1,Math.min(28,p.r*.8),"#fff","center",800);
  if(M.phase==="ask")g.btns.push({x:p.x-p.r,y:p.y-p.r+fl,w:p.r*2,h:p.r*2,fn:(function(ii){return function(){gxAnswer(ii);};})(i)});});
 /* rayo al acertar */
 if(M.shot&&g.t-M.shot.t<.35){const k2=(g.t-M.shot.t)/.35;c.strokeStyle="rgba(34,211,238,"+(1-k2)+")";c.lineWidth=6;c.beginPath();c.moveTo(M.shot.x0,M.shot.y0);c.lineTo(M.shot.x0+(M.shot.x1-M.shot.x0)*Math.min(1,k2*2),M.shot.y0+(M.shot.y1-M.shot.y0)*Math.min(1,k2*2));c.stroke();}
 if(M.phase==="right")gxTxt(c,["¡Correcto!","¡Muy bien!","¡Energía!","¡Genial!"][M.i%4],W/2,H-128,20,"#86EFAC","center",800);
 if(M.phase==="wrong")gxBtn(c,W/2-90,bottom-52,180,40,"Entendido ▶","#7C3AED",gxNextQ,{light:"#A78BFA",size:17});}
/* ---------- PIZARRA dentro de la misión: dibujar conjuntos para entender la multiplicación ----------
   Herramientas: ✏️ tiza, ⭐ sello (tocar pone una estrella), ⭕ "hazme los grupos" (k círculos),
   🧽 borrador (borra lo que toca), ↩️ deshacer, 🗑️ limpiar. Cuenta las estrellas de cada grupo y,
   cuando todos los grupos tienen las mismas, muestra el conteo salteado (4, 8, 12…). */
const GX_CHALK=["#F8FAFC","#FDE047","#F9A8D4","#67E8F9"];
function gxBd(){if(!GX.bd)GX.bd={on:false,tool:"tiza",col:GX_CHALK[0],items:[],cur:null,done:false};return GX.bd;}
function gxBoardArea(W,H){const top=112,bottom=H-130;return{x:22,y:top+96,w:W-44,h:Math.max(80,bottom-34-(top+96))};}
function gxBoardToggle(){const b=gxBd(),M=GX.M;b.on=!b.on;b.cur=null;
 if(b.on&&M&&M.q){const q=M.q,hasC=b.items.some(function(it){return it.k==="c";});
  const msg=q.type==="missing"?"Reparte "+q.p+" estrellas en "+q.k+" grupos. Toca el círculo y yo te hago los grupos.":"Haz "+q.k+" grupos y pon "+q.t+" estrellas en cada uno. Toca el círculo y yo te hago los grupos.";
  if(!hasC&&typeof speakFast==="function")speakFast(msg);}}
function gxBoardGroups(){const b=gxBd(),M=GX.M;if(!M||!M.q)return;const k=M.q.k,A=gxBoardArea(GX.W,GX.H);
 const rest=b.items.filter(function(it){return it.k!=="c";}),cs=[];
 let best=null;for(let cols=1;cols<=k;cols++){const rows=Math.ceil(k/cols),r=Math.min(A.w/cols,(A.h)/rows-16)/2*.86;if(!best||r>best.r)best={cols:cols,rows:rows,r:r};}
 const cw=A.w/best.cols,ch=A.h/best.rows,mn=Math.min(A.w,A.h);
 for(let i=0;i<k;i++){const row=Math.floor(i/best.cols),inRow=Math.min(best.cols,k-row*best.cols),off=(A.w-inRow*cw)/2,col=i%best.cols;
  cs.push({k:"c",x:(off+cw*col+cw/2)/A.w,y:(ch*row+(ch-16)/2)/A.h,r:best.r/mn});}
 b.items=cs.concat(rest);b.tool="sello";b.done=false;
 if(typeof speakFast==="function")speakFast(M.q.type==="missing"?"Ahora reparte las estrellas: una en cada círculo, y otra vuelta, hasta llegar a "+M.q.p+".":"Ahora pon "+M.q.t+" estrellas en cada círculo.");}
function gxBoardPx(it,A){const mn=Math.min(A.w,A.h);return{x:A.x+it.x*A.w,y:A.y+it.y*A.h,r:(it.r||0)*mn};}
function gxBoardIn(x,y){if(!GX||GX.scr!=="mission"||!GX.M||GX.M.phase==="wrong")return false;const b=gxBd();if(!b.on)return false;const A=gxBoardArea(GX.W,GX.H);return x>=A.x-6&&x<=A.x+A.w+6&&y>=A.y-6&&y<=A.y+A.h+6;}
function gxBoardErase(x,y){const b=gxBd(),A=gxBoardArea(GX.W,GX.H);let hit=false;
 b.items=b.items.filter(function(it){const p=gxBoardPx(it,A);
  if(it.k==="st"){if(Math.hypot(p.x-x,p.y-y)<20){hit=true;return false;}return true;}
  if(it.k==="c"){if(Math.abs(Math.hypot(p.x-x,p.y-y)-p.r)<14){hit=true;return false;}return true;}
  for(let i=0;i<it.pts.length;i+=2){if(Math.hypot(A.x+it.pts[i]*A.w-x,A.y+it.pts[i+1]*A.h-y)<16){hit=true;return false;}}return true;});
 if(hit)b.done=false;}
function gxBoardDown(x,y){if(!gxBoardIn(x,y))return false;const b=gxBd(),A=gxBoardArea(GX.W,GX.H),nx=(x-A.x)/A.w,ny=(y-A.y)/A.h;
 if(b.items.length>500)b.items.splice(0,50);
 if(b.tool==="sello"){b.items.push({k:"st",x:nx,y:ny,c:b.col==="#F8FAFC"?"#FDE047":b.col});try{beep([880],.03);}catch(e){}b.cur=null;return true;}
 if(b.tool==="borra"){gxBoardErase(x,y);b.cur={erase:true};return true;}
 b.cur={k:"s",c:b.col,pts:[nx,ny]};b.items.push(b.cur);return true;}
function gxBoardMove(x,y){const b=GX&&GX.bd;if(!b||!b.cur)return;const A=gxBoardArea(GX.W,GX.H);
 if(b.cur.erase){gxBoardErase(x,y);return;}
 x=Math.max(A.x,Math.min(A.x+A.w,x));y=Math.max(A.y,Math.min(A.y+A.h,y));
 if(b.cur.pts.length<1200)b.cur.pts.push((x-A.x)/A.w,(y-A.y)/A.h);}
function gxBoardUp(){const b=GX&&GX.bd;if(b)b.cur=null;}
function gxBoardDraw(c,W,H){
 const g=GX,M=g.M,q=M.q,b=gxBd(),top=112,bottom=H-130,A=gxBoardArea(W,H);
 /* superficie de pizarra (verde tiza) con marco */
 const gr=c.createLinearGradient(0,top,0,bottom);gr.addColorStop(0,"#17483A");gr.addColorStop(1,"#0F3329");c.fillStyle=gr;gxRR(c,12,top,W-24,bottom-top,24);c.fill();
 c.strokeStyle="#A16207";c.lineWidth=5;gxRR(c,12,top,W-24,bottom-top,24);c.stroke();
 const qtxt=q.type==="missing"?q.k+" × ? = "+q.p:q.k+" × "+q.t+" = ?";
 gxTxt(c,qtxt,28,top+28,Math.min(26,W*.068),"#fff","left",800);
 const hint=q.type==="missing"?"Reparte "+q.p+" en "+q.k+" grupos":q.k+" grupos de "+q.t;
 gxTxt(c,hint,W-28,top+28,Math.min(14,W*.036),"#BBF7D0","right",700);
 /* herramientas */
 const tools=[["tiza","✏️"],["sello","⭐"],["grupos","⭕"],["borra","🧽"],["undo","↩️"],["clear","🗑️"]];
 const tw=Math.min(46,(W-48)/tools.length-6),gap=((W-48)-tools.length*tw)/(tools.length-1);
 tools.forEach(function(tl,i){const x=24+i*(tw+gap),y=top+50,sel=b.tool===tl[0];
  const fn={tiza:function(){b.tool="tiza";},sello:function(){b.tool="sello";},grupos:gxBoardGroups,borra:function(){b.tool="borra";},undo:function(){b.items.pop();b.done=false;},clear:function(){b.items=[];b.done=false;}}[tl[0]];
  gxBtn(c,x,y,tw,36,"",sel?"#15803D":"rgba(255,255,255,.14)",fn,{r:12,stroke:sel?"#86EFAC":(tl[0]==="grupos"&&!b.items.some(function(it){return it.k==="c";})?"rgba(253,224,71,"+(.5+.5*Math.abs(Math.sin(g.t*3)))+")":null)});
  gxEmo(c,tl[1],x+tw/2,y+19,20);});
 /* contenido */
 c.save();gxRR(c,A.x-6,A.y-6,A.w+12,A.h+12,12);c.clip();
 const circles=[],stamps=[],c0=b.items.find(function(it){return it.k==="c";}),sz=c0?Math.max(6,Math.min(10,gxBoardPx(c0,A).r*.2)):10;
 b.items.forEach(function(it){
  if(it.k==="c"){const p=gxBoardPx(it,A);circles.push(p);c.strokeStyle="rgba(248,250,252,.85)";c.lineWidth=3;c.setLineDash([7,5]);c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.stroke();c.setLineDash([]);}
  else if(it.k==="st"){const p=gxBoardPx(it,A);stamps.push(p);gxStar(c,p.x,p.y,sz,it.c||"#FDE047",0);}
  else{c.strokeStyle=it.c;c.lineWidth=5;c.lineCap="round";c.lineJoin="round";c.globalAlpha=.92;c.beginPath();for(let i=0;i<it.pts.length;i+=2){const x=A.x+it.pts[i]*A.w,y=A.y+it.pts[i+1]*A.h;if(i)c.lineTo(x,y);else c.moveTo(x,y);}if(it.pts.length===2)c.lineTo(A.x+it.pts[0]*A.w+.1,A.y+it.pts[1]*A.h);c.stroke();c.globalAlpha=1;}});
 c.restore();
 /* conteo por grupo y conteo salteado cuando todos los grupos están parejos */
 const per=circles.map(function(cp){return stamps.filter(function(s){return Math.hypot(s.x-cp.x,s.y-cp.y)<=cp.r+4;}).length;});
 const want=q.type==="missing"?null:q.t,even=circles.length===q.k&&per.length&&per.every(function(v){return v>0&&v===per[0];})&&(want==null?per[0]*q.k===q.p:per[0]===want);
 circles.forEach(function(cp,i){const lbl=even?String(per[0]*(i+1)):String(per[i]);gxTxt(c,lbl,cp.x,cp.y+cp.r+10,even?15:13,even?"#FDE047":(want!=null&&per[i]===want?"#86EFAC":"#E2E8F0"),"center",800);});
 if(even&&!b.done){b.done=true;gxBurst(W/2,A.y+A.h/2,14);
  if(typeof speakFast==="function")speakFast(q.type==="missing"?"¡Eso es! Cada grupo tiene "+per[0]+".":"¡Muy bien! Ahora cuenta de "+q.t+" en "+q.t+".");}
 /* abajo: colores de tiza y total */
 GX_CHALK.forEach(function(col,i){const x=34+i*30,y=bottom-18,sel=b.col===col&&b.tool!=="borra";
  c.fillStyle=col;c.beginPath();c.arc(x,y,sel?11:9,0,7);c.fill();if(sel){c.strokeStyle="#fff";c.lineWidth=2;c.stroke();}
  g.btns.push({x:x-14,y:y-14,w:28,h:28,fn:function(){b.col=col;if(b.tool==="borra")b.tool="tiza";}});});
 gxTxt(c,"⭐ "+stamps.length,W-30,bottom-18,16,"#FDE047","right",800);
 if(!b.items.length)gxTxt(c,"Dibuja aquí con el dedo",W/2,A.y+A.h/2,15,"rgba(255,255,255,.35)","center",700);}
function gxEndMission(){
 const M=GX.M,s=gxSt(),pct=M.ok/M.n,stars=pct>=.9?3:pct>=.7?2:1;
 s.bank+=M.ok;s.total+=M.ok;
 if(!M.mix){const t=M.tables[0],pl=s.planets[t]||{};pl.rescued=true;pl.stars=Math.max(pl.stars||0,stars);s.planets[t]=pl;}
 const p=prof();p.coins+=M.ok;p.xp+=M.ok*4;save();if(typeof kzHit==="function")kzHit("tabla");
 GX.R={stars:stars,ok:M.ok,mix:M.mix,t:M.tables[0],t0:GX.t};try{sWIN();}catch(e){}
 gxGo("rescue");gxBurst(GX.W/2,GX.H*.36,60,null,{v:320,up:120,life:1.6});}
function gxRescue(c,W,H){
 const g=GX,R=g.R,k=Math.min(1,(g.t-R.t0)/2);
 gxPlanet(c,W/2,H*.34,Math.min(W*.22,96),R.mix?3:R.t,"sos",g.t,k);
 if(k>=1)gxTxt(c,R.mix?"☄️":"×"+R.t,W/2,H*.34+2,Math.min(W*.13,52),"#fff","center",800);
 gxTxt(c,R.mix?"¡Repaso completado!":"¡Planeta rescatado!",W/2,H*.56,Math.min(30,W*.08),"#fff","center",800);
 for(let i=0;i<3;i++)gxStar(c,W/2-50+i*50,H*.64,18*Math.min(1,Math.max(0,(g.t-R.t0)*2-i*.4)),i<R.stars?"#FACC15":"rgba(148,163,184,.4)",0);
 gxTxt(c,R.ok+" de 10 a la primera · +"+R.ok+" ⭐ para tu galaxia",W/2,H*.72,16,"#E2E8F0","center",700);
 if(typeof KZ!=="undefined"&&KZ.nuevo)gxBtn(c,20,H-140,W-40,52,"🚀 Seguir mi plan","#16A34A",function(){KZ.nuevo=0;if(kzCur(kzPlan()))kzGo();else screenKzCierre();},{light:"#4ADE80"});
 else gxBtn(c,20,H-140,W-40,52,"🌌 Poner mis estrellas en la galaxia","#7C3AED",function(){gxGo("galaxy");},{light:"#A78BFA"});
 gxBtn(c,20,H-78,W-40,52,"🗺️ Volver al mapa","#0891B2",function(){gxGo("home");},{light:"#22D3EE"});}

/* ---------- MI GALAXIA ---------- */
function gxShapePts(shape,cx,cy,R){
 const pts=[];
 if(shape===0||shape===3){const arms=shape===0?2:4,per=shape===0?14:8;for(let a=0;a<arms;a++)for(let i=1;i<=per;i++){const k=i/per,ang=a*6.28/arms+k*3.3,r=R*(.15+.85*k);pts.push([cx+Math.cos(ang)*r,cy+Math.sin(ang)*r*.72]);}}
 else if(shape===1){for(let i=0;i<24;i++){const a=i/24*6.28;pts.push([cx+Math.cos(a)*R*.85,cy+Math.sin(a)*R*.6]);}}
 else if(shape===2){for(let i=0;i<26;i++){const a=i/26*6.28,x=16*Math.pow(Math.sin(a),3),y=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));pts.push([cx+x*R/17,cy+y*R/17]);}}
 else{for(let ring=1;ring<=3;ring++){const n=ring*7;for(let i=0;i<n;i++){const a=i/n*6.28+ring;pts.push([cx+Math.cos(a)*R*ring/3.2,cy+Math.sin(a)*R*ring/4.6]);}}}
 return pts;}
function gxGalaxyGeo(W,H){return{cx:W/2,cy:H*.42,R:Math.min(W*.42,H*.3)};}
function gxPlaceStar(x,y){
 const s=gxSt(),G=s.galaxies[s.g],geo=gxGalaxyGeo(GX.W,GX.H);
 if(y<70||y>GX.H-150)return;
 if(s.bank<=0){if(typeof toast==="function")toast("No tienes estrellas: ¡rescata planetas para ganarlas! 🚀",false,2000);return;}
 const pts=gxShapePts(G.shape,geo.cx,geo.cy,geo.R),filled=G.stars.filter(function(st){return st[3]!=null;}).map(function(st){return st[3];});
 let best=-1,bd=26;pts.forEach(function(p,i){if(filled.indexOf(i)>=0)return;const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=i;}});
 const col=GX.starCol||"#FDE047",nx=(best>=0?pts[best][0]:x)-geo.cx,ny=(best>=0?pts[best][1]:y)-geo.cy;
 G.stars.push([nx/geo.R,ny/geo.R,col,best>=0?best:null]);s.bank--;save();
 gxBurst(geo.cx+nx,geo.cy+ny,10,[col,"#fff"],{v:120,up:0,g:0,life:.7});try{beep([880,1175],.06);}catch(e){}
 if(best>=0&&filled.length+1>=pts.length){G.done=true;save();try{sWIN();}catch(e){}gxBurst(geo.cx,geo.cy,80,null,{v:360,up:60,g:120,life:1.8});if(typeof toast==="function")toast("🌌 ¡Completaste la galaxia "+GX_SHAPES[G.shape].nm+"!",true,2600);}}
function gxGalaxy(c,W,H){
 const g=GX,s=gxSt(),G=s.galaxies[s.g],geo=gxGalaxyGeo(W,H),pts=gxShapePts(G.shape,geo.cx,geo.cy,geo.R);
 gxTxt(c,"🌌 Galaxia "+GX_SHAPES[G.shape].nm+" de "+(s.alien.name||"Zib"),W/2,28,Math.min(20,W*.05),"#fff","center",800);
 c.fillStyle="rgba(250,204,21,.16)";gxRR(c,W/2-70,46,140,28,14);c.fill();gxTxt(c,"⭐ "+s.bank+" para colocar",W/2,60,14,"#FDE68A","center",800);
 /* núcleo */
 const core=c.createRadialGradient(geo.cx,geo.cy,0,geo.cx,geo.cy,geo.R*.5);core.addColorStop(0,"rgba(255,247,214,.85)");core.addColorStop(.3,"rgba(251,191,36,.3)");core.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=core;c.beginPath();c.arc(geo.cx,geo.cy,geo.R*.5,0,7);c.fill();
 /* planetas rescatados en órbita */
 GX_TABLES.forEach(function(t,i){if(!(s.planets[t]&&s.planets[t].rescued))return;const a=g.t*(.15+i*.02)+i*.7,r=geo.R*(1.05+i*.03);gxPlanet(c,geo.cx+Math.cos(a)*r,geo.cy+Math.sin(a)*r*.45,8,t,"rescued",g.t);});
 /* guía */
 const filled=G.stars.filter(function(st){return st[3]!=null;}).map(function(st){return st[3];});
 c.strokeStyle="rgba(196,181,253,.5)";c.lineWidth=1.5;c.beginPath();let started=false;
 pts.forEach(function(p,i){if(filled.indexOf(i)>=0&&filled.indexOf(i-1)>=0&&!(G.shape===0&&i%14===0)&&!(G.shape===3&&i%8===0)){c.moveTo(pts[i-1][0],pts[i-1][1]);c.lineTo(p[0],p[1]);started=true;}});if(started)c.stroke();
 if(!G.done)pts.forEach(function(p,i){if(filled.indexOf(i)>=0)return;c.strokeStyle="rgba(196,181,253,"+(.25+.25*Math.abs(Math.sin(g.t*2+i)))+")";c.lineWidth=1.5;c.setLineDash([3,3]);c.beginPath();c.arc(p[0],p[1],7,0,7);c.stroke();c.setLineDash([]);});
 G.stars.forEach(function(st,i){const x=geo.cx+st[0]*geo.R,y=geo.cy+st[1]*geo.R,tw=.75+.25*Math.sin(g.t*3+i);
  const gl=c.createRadialGradient(x,y,0,x,y,16);gl.addColorStop(0,st[2]);gl.addColorStop(1,"rgba(0,0,0,0)");c.globalAlpha=.35*tw;c.fillStyle=gl;c.beginPath();c.arc(x,y,16,0,7);c.fill();c.globalAlpha=1;gxStar(c,x,y,7*tw,st[2],i);});
 gxTxt(c,G.done?"✨ ¡Galaxia completa! Empieza otra":filled.length+" / "+pts.length+" · toca los círculos para poner estrellas",W/2,H-164,14,"#E2E8F0","center",700);
 /* colores */
 const cols=["#FDE047","#93C5FD","#F9A8D4","#FFFFFF","#86EFAC"],cs=34,cx0=W/2-(cols.length*(cs+10)-10)/2;
 cols.forEach(function(col,i){const x=cx0+i*(cs+10),y=H-138,on=(g.starCol||"#FDE047")===col;c.fillStyle="rgba(15,23,42,.7)";gxRR(c,x,y,cs,cs,10);c.fill();if(on){c.strokeStyle="#fff";c.lineWidth=3;gxRR(c,x,y,cs,cs,10);c.stroke();}gxStar(c,x+cs/2,y+cs/2,11,col,0);g.btns.push({x:x,y:y,w:cs,h:cs,fn:function(){g.starCol=col;}});});
 if(G.done)gxBtn(c,16,H-92,W-32,40,"🌠 Nueva galaxia ("+GX_SHAPES[(G.shape+1)%GX_SHAPES.length].nm+")","#DB2777",function(){s.galaxies.push({shape:(G.shape+1)%GX_SHAPES.length,stars:[]});s.g=s.galaxies.length-1;save();},{light:"#F472B6",size:16});
 gxBtn(c,16,H-48,W-32,40,"🗺️ Volver al mapa","#0891B2",function(){gxGo("home");},{light:"#22D3EE",size:16});
 if(s.galaxies.length>1){const prev=s.g>0,next=s.g<s.galaxies.length-1;if(prev)gxBtn(c,8,geo.cy-18,34,36,"‹","rgba(71,85,105,.9)",function(){s.g--;save();},{size:22});if(next)gxBtn(c,W-42,geo.cy-18,34,36,"›","rgba(71,85,105,.9)",function(){s.g++;save();},{size:22});}}

/* ---------- pruebas ---------- */
function gxState(){if(!GX)return null;const M=GX.M;return{scr:GX.scr,btns:GX.btns.length,M:M?{i:M.i,ok:M.ok,energy:M.energy,phase:M.phase,q:M.q?{k:M.q.k,t:M.q.t,type:M.q.type,ops:M.q.ops,a:M.q.a}:null}:null};}
if(typeof window!=="undefined")window.GX_TEST={step:function(ms){if(!GX)return;for(let t=0;t<ms;t+=16)gxFrame(.016);}};
