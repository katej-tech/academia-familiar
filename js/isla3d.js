/* ============ ISLA BRILLANTE EN 3D: personajes y compañeros (Three.js / WebGL) ============
   Pedido (28-dic-2026, Katerine): «se ven básicos, el Pokémon que lo acompaña tampoco. Usa WebGL para
   gráficos 3D». Eligió el estilo «caricatura 3D» (colores vivos con contorno).
   Aquí se arman en 3D las personas de la isla (cara con ojos grandes, pelo esculpido, ropa con detalles)
   y los compañeros (guacamaya, tortuga marina, perezoso) y el Búho Guardián.
   El mapa sigue siendo 2D: cada personaje se renderiza en 3D una vez por dirección y paso, y se pinta
   como imagen (I.sprite). Los combates y las caritas de los diálogos usan el modelo animado (I.live,
   I.portrait). Un solo contexto WebGL para todo. Si el aparato no tiene WebGL, la isla usa los dibujos
   de antes (window.ISLA3D queda sin ready).
   v13.18: también los animales salvajes de la selva y del mar (mariposa, hormiga, rana dorada, mono aullador,
   oso de anteojos, jaguar, cóndor, pez payaso, cangrejo, pez globo, langosta, pulpo, delfín, tiburón ballena y
   ballena jorobada), para los combates y para cuando acompañan al héroe.
   v13.19: el héroe se viste con lo que compra en la tienda de estilo (look.top, pants, shoes, hs, glasses, cap).
   Todo es ORIGINAL y hecho con código: no hay modelos ni dibujos de otros. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js";

const I={ready:false};
window.ISLA3D=I;
const SZ=256;
let R=null;
try{R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(SZ,SZ,false);
 R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.setClearColor(0x000000,0);}catch(e){R=null;}

const SC=new THREE.Scene();
SC.add(new THREE.HemisphereLight("#F4F9FF","#8C7A68",1.35));
const KEY=new THREE.DirectionalLight("#FFF3E0",2.4);KEY.position.set(2.5,4,4);SC.add(KEY);
const RIM=new THREE.DirectionalLight("#CFE3FF",1.6);RIM.position.set(-3,2.5,-3.5);SC.add(RIM);
const FILL=new THREE.DirectionalLight("#FFE6F0",.5);FILL.position.set(-3,1,3);SC.add(FILL);

/* ---------- materiales caricatura: 4 tonos + contorno ---------- */
const GRAD=(function(){const d=new Uint8Array([64,128,200,255]);const t=new THREE.DataTexture(d,4,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;})();
const MC={},BC={},OC={};
function toon(c){return MC[c]||(MC[c]=new THREE.MeshToonMaterial({color:new THREE.Color(c),gradientMap:GRAD}));}
function basic(c,op){const k=c+"|"+(op||1);return BC[k]||(BC[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(c),transparent:!!op,opacity:op||1,side:THREE.DoubleSide}));}
function outl(t){const k=t.toFixed(4);return OC[k]||(OC[k]=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color("#22183A")},t:{value:t}},
 vertexShader:"uniform float t;void main(){vec3 p=position+normal*t;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",
 fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,1.0);}",side:THREE.BackSide}));}
/* m(geometría,color,{ol:grosor del contorno, flat:sin luz, op:opacidad, s:escala media para corregir el contorno}) */
function m(g,c,o){o=o||{};const mesh=new THREE.Mesh(g,o.flat?basic(c,o.op):toon(c));
 const ol=o.ol===undefined?.016:o.ol;if(ol&&!o.flat){const w=new THREE.Mesh(g,outl(ol/(o.s||1)));mesh.add(w);}return mesh;}

/* ---------- formas ---------- */
const GC={};
function sph(r,a,b){const k="s"+r+"_"+(a||28);return GC[k]||(GC[k]=new THREE.SphereGeometry(r,a||28,b||20));}
function cap(r,l){const k="c"+r+"_"+l;return GC[k]||(GC[k]=new THREE.CapsuleGeometry(r,l,6,16));}
function cyl(a,b,h,n){const k="y"+a+"_"+b+"_"+h;return GC[k]||(GC[k]=new THREE.CylinderGeometry(a,b,h,n||24));}
function tor(r,t,arc,n){const k="t"+r+"_"+t+"_"+(arc||7);return GC[k]||(GC[k]=new THREE.TorusGeometry(r,t,8,n||24,arc||Math.PI*2));}
function lathe(pts,n){return new THREE.LatheGeometry(pts.map(function(p){return new THREE.Vector2(p[0],p[1]);}),n||28);}
/* mechón de pelo: gota que cuelga desde la raíz (y=0) hasta la punta (y=-len) */
function lockG(len,r){const k="l"+len+"_"+r;if(GC[k])return GC[k];const P=[];for(let i=0;i<=10;i++){const t=i/10;P.push([Math.max(.001,r*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.15)),.7)*(1-t*.75)),-t*len]);}
 P[0][0]=.001;P[10][0]=.001;return GC[k]=lathe(P.reverse(),14);}
function put(o,x,y,z,sx,sy,sz){o.position.set(x,y,z);if(sx!==undefined)o.scale.set(sx,sy===undefined?sx:sy,sz===undefined?sx:sz);return o;}
function grp(p,x,y,z){const g=new THREE.Group();g.position.set(x||0,y||0,z||0);if(p)p.add(g);return g;}
const DOWN=new THREE.Vector3(0,-1,0);
/* pone un mechón en la cabeza (radio Rh) en el ángulo th (0 = frente, π/2 = derecha) y alt (0 = arriba, π/2 = ecuador) */
function lock(head,Rh,th,alt,len,r,col,out,fwd){const n=new THREE.Vector3(Math.sin(alt)*Math.sin(th),Math.cos(alt),Math.sin(alt)*Math.cos(th));
 const L=m(lockG(len,r),col,{ol:.012});L.position.copy(n).multiplyScalar(Rh*.96);
 const dir=new THREE.Vector3(n.x*(out||.5),-1,n.z*(out||.5)+(fwd||0)).normalize();L.quaternion.setFromUnitVectors(DOWN,dir);head.add(L);return L;}

/* ---------- ojos, boca y cara ---------- */
function eyeTex(iris){const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");
 const g=x.createRadialGradient(32,26,2,32,32,32);g.addColorStop(0,"#ffffff");g.addColorStop(.18,iris);g.addColorStop(.75,new THREE.Color(iris).multiplyScalar(.55).getStyle());g.addColorStop(1,"#1a1030");
 x.fillStyle=g;x.beginPath();x.arc(32,32,32,0,Math.PI*2);x.fill();x.fillStyle="#0d0820";x.beginPath();x.arc(32,33,12,0,Math.PI*2);x.fill();
 x.fillStyle="#fff";x.beginPath();x.arc(42,20,7,0,Math.PI*2);x.fill();x.beginPath();x.arc(22,44,3.5,0,Math.PI*2);x.fill();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const ETX={};
function eye(p,x,y,z,r,iris,o){o=o||{};const e=grp(p,x,y,z);e.rotation.y=o.ry||0;
 e.add(put(new THREE.Mesh(sph(r,24,18),basic("#FFFFFF")),0,0,0,1,1.22,.5));
 const ring=new THREE.Mesh(sph(r*1.08,24,18),basic("#22183A"));put(ring,0,0,-r*.08,1,1.22,.46);e.add(ring);
 const tx=ETX[iris]||(ETX[iris]=eyeTex(iris));
 const ir=new THREE.Mesh(new THREE.CircleGeometry(r*.72,28),new THREE.MeshBasicMaterial({map:tx,transparent:true}));put(ir,0,-r*.1,r*.52,1,1.12,1);e.add(ir);
 /* párpado de arriba: línea gruesa que da expresión */
 const lid=new THREE.Mesh(tor(r*1.02,r*.17,Math.PI*.86,20),basic("#22183A"));lid.rotation.z=Math.PI*.07;put(lid,0,r*.1,r*.18,1,1.22,1);e.add(lid);
 if(o.lash){for(let i=0;i<3;i++){const l=new THREE.Mesh(cap(r*.07,r*.32),basic("#22183A"));l.position.set((o.side||1)*(r*.82+i*r*.08),r*.86-i*r*.24,r*.1);l.rotation.z=-(o.side||1)*(1.0+i*.32);e.add(l);}}
 return e;}
function mouth(p,y,z,w,o){o=o||{};const s=new THREE.Shape();s.moveTo(-w,0);s.quadraticCurveTo(0,o.flat?-w*.3:-w*1.25,w,0);s.quadraticCurveTo(0,-w*.18,-w,0);
 const g=new THREE.ShapeGeometry(s,12);const mm=new THREE.Mesh(g,basic(o.c||"#7A2433"));put(mm,0,y,z);p.add(mm);
 if(!o.flat){const t=new THREE.Mesh(new THREE.CircleGeometry(w*.42,16),basic("#F07A8C"));put(t,0,y-w*.62,z+.002,1,.55,1);p.add(t);
  const th=new THREE.Mesh(new THREE.PlaneGeometry(w*1.1,w*.2),basic("#FFFFFF"));put(th,0,y-w*.14,z+.003);p.add(th);}
 return mm;}
function blush(p,x,y,z,r){for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.CircleGeometry(r,18),basic("#FF8FA6",.6));put(b,sx*x,y,z,1,.6,1);b.rotation.y=sx*.5;p.add(b);}}
function brow(p,x,y,z,w,col,ang){const b=new THREE.Mesh(tor(w,w*.16,Math.PI*.7,12),basic(col));b.rotation.z=Math.PI*.15+ang;put(b,x,y,z);p.add(b);return b;}

/* ---------- PERSONAS ---------- */
/* estilo por personaje (los colores salen de su «look» en la isla) */
const STY={
 heroe:{hair:"spiky",iris:"#7A4A22",top:"#2563EB",top2:"#FACC15",bottom:"#1E3A5F",shoes:"#EF4444",sole:"#F8FAFC",capC:"#EF4444",kid:1,star:1},
 mama:{hair:"long",iris:"#6B3E1F",bottom:"#334155",shoes:"#9D174D",lash:1,dress:1,earring:"#FACC15"},
 guia:{hair:"bun",iris:"#4B5563",bottom:"#6B7280",shoes:"#78350F",lash:1,dress:1,shawl:"#A16207",glasses:"#7C2D12",old:1},
 sami:{hair:"curly",iris:"#3B2414",bottom:"#1D4ED8",shoes:"#F97316",sole:"#fff",kid:1},
 luna:{hair:"bun",iris:"#2D5A8C",bottom:"#3A3366",shoes:"#3A3366",lash:1,coat:"#5B4BC4",glasses:"#2B2550",moon:1},
 sol:{hair:"pony",iris:"#5B3A1E",bottom:"#F9A8D4",shoes:"#FFFFFF",lash:1,dress:1,nurse:1},
 marta:{hair:"bun",iris:"#4B5563",bottom:"#14532D",shoes:"#78350F",lash:1,dress:1,apron:"#FEF3C7",old:1,glasses:"#78350F"},
 beto:{hair:"short",iris:"#3B2414",bottom:"#1E3A8A",shoes:"#3F2A1A",beard:1,vest:"#F59E0B"},
 tomas:{hair:"short",iris:"#1E3A8A",bottom:"#F8FAFC",shoes:"#111827",sailor:1,stripes:1},
 coral:{hair:"long",iris:"#0F766E",bottom:"#1F2937",shoes:"#111827",lash:1,captain:1,coatShort:"#F43F5E"},
 nova:{hair:"long",iris:"#4338CA",bottom:"#1E1B4B",shoes:"#1E1B4B",lash:1,coat:"#312E81",starPin:1}};

function buildPerson(key,look){const S=Object.assign({},STY[key]||{},{});look=look||{};
 /* v13.19: lo que el héroe compra en la tienda de estilo */
 if(look.top)S.top=look.top;if(look.pants)S.bottom=look.pants;if(look.shoes)S.shoes=look.shoes;if(look.hs)S.hair=look.hs;if(look.glasses)S.glasses=look.glasses;
 const skin=look.skin||"#E0A877",hairC=look.hair||"#3B2414",top=S.top||look.shirt||"#60A5FA",bottom=S.bottom||"#334155";
 const K=S.kid?.92:1;
 const root=new THREE.Group();const body=grp(root);body.scale.setScalar(K);
 const hips=grp(body,0,.56,0);
 /* piernas */
 const legs=[];
 for(const sx of[-1,1]){const L=grp(hips,sx*.1,0,0);
  L.add(put(m(cap(.082,.3),S.dress&&!S.kid?skin:bottom),0,-.22,0));
  if(S.dress)L.add(put(m(cap(.086,.08),bottom,{ol:.01}),0,-.07,0));
  const sh=grp(L,0,-.5,.03);sh.add(put(m(sph(.1,20,14),S.shoes||"#374151",{s:1.2}),0,0,.02,1,.62,1.45));
  sh.add(put(m(cyl(.095,.1,.04,20),S.sole||"#1F2937",{ol:.008}),0,-.05,.03,1,1,1.45));legs.push(L);}
 /* cadera y torso */
 if(!S.dress&&!S.coat)hips.add(put(m(sph(.2,24,16),bottom,{s:.8}),0,.02,0,1,.6,.8));
 const torso=grp(hips,0,.04,0);
 const tp=[[.001,0],[.19,0],[.2,.06],[.18,.16],[.175,.24],[.2,.33],[.215,.38],[.19,.43],[.12,.46],[.001,.47]];
 torso.add(put(m(lathe(tp),top,{s:.85}),0,0,0,1,1,.78));
 if(S.stripes)for(const y of[.1,.2,.3])torso.add(put(m(cyl(.2,.2,.03,28),"#1E3A8A",{ol:0}),0,y,0,1,1,.8));
 if(S.star){const st=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?.034:.075;st[i?"lineTo":"moveTo"](Math.cos(a)*r,-Math.sin(a)*r);}
  const sm=m(new THREE.ExtrudeGeometry(st,{depth:.02,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),S.top2||"#FACC15",{ol:0});put(sm,0,.25,.15);torso.add(sm);}
 if(S.vest){for(const sx of[-1,1]){const v=put(m(sph(.13,18,14),S.vest,{ol:.01}),sx*.11,.24,.06,1,1.5,.55);torso.add(v);}}
 /* cuello de la camisa */
 torso.add(put(m(tor(.11,.035,Math.PI*2,20),S.sailor?"#1E3A8A":"#FFFFFF",{ol:.008}),0,.45,0).rotateX(Math.PI/2));
 if(S.sailor)torso.add(put(m(new THREE.BoxGeometry(.3,.02,.16),"#1E3A8A",{ol:.006}),0,.43,-.12).rotateX(.35));
 /* vestido, delantal, abrigo, chal */
 if(S.dress){const dp=[];for(let i=12;i>=0;i--){const t=i/12;dp.push([.19+.13*Math.pow(t,1.3),.2-t*.46]);}hips.add(m(lathe(dp,32),top,{ol:.012}));}
 if(S.apron){hips.add(put(m(sph(.2,20,14),S.apron,{ol:.01}),0,-.02,.13,.9,1.2,.18));torso.add(put(m(sph(.12,16,12),S.apron,{ol:.008}),0,.27,.13,.9,1,.18));}
 if(S.coat||S.coatShort){const cc=S.coat||S.coatShort,len=S.coat?.5:.22,cp=[];for(let i=14;i>=0;i--){const t=i/14;cp.push([.215+.1*Math.pow(t,1.5),.42-t*(.42+len)]);}
  torso.add(m(lathe(cp,32),cc,{ol:.012}));
  torso.add(put(m(new THREE.BoxGeometry(.07,.42+len*.6,.02),top,{ol:0}),0,.2-len*.3,.215));
  for(const sx of[-1,1]){const lp=put(m(new THREE.BoxGeometry(.06,.2,.02),cc,{ol:.006}),sx*.065,.34,.2);lp.rotation.z=-sx*.35;torso.add(lp);}
  for(const y of[.05,.15,.25])torso.add(put(m(sph(.017,10,8),"#FDE68A",{ol:0}),.06,y,.22));}
 if(S.shawl){const sw=put(m(tor(.2,.06,Math.PI*2,24),S.shawl,{ol:.01}),0,.38,0,1,1,.8);sw.rotation.x=Math.PI/2+.25;torso.add(sw);}
 if(S.moon){const mn=m(tor(.04,.016,Math.PI*1.3,16),"#FACC15",{ol:0});mn.rotation.z=.9;put(mn,-.09,.3,.22);torso.add(mn);}
 if(S.starPin){torso.add(put(m(sph(.03,10,8),"#FDE047",{ol:0}),-.09,.3,.23));}
 if(S.nurse){torso.add(put(m(new THREE.BoxGeometry(.07,.02,.01),"#EF4444",{ol:0}),-.08,.33,.17));torso.add(put(m(new THREE.BoxGeometry(.02,.07,.01),"#EF4444",{ol:0}),-.08,.33,.17));}
 /* brazos */
 const arms=[];const sleeve=S.coat||S.coatShort||top;
 for(const sx of[-1,1]){const A=grp(torso,sx*.235,.39,0);
  A.add(put(m(cap(.068,.12),sleeve),0,-.08,0));
  const f=grp(A,0,-.19,0);f.add(put(m(cap(.056,.1),S.coat?sleeve:skin),0,-.06,0));
  const hd=grp(f,0,-.17,0);hd.add(put(m(sph(.07,18,14),skin,{s:.9}),0,0,0,.9,1,.8));hd.add(put(m(cap(.024,.04),skin,{ol:.008}),sx*-.045,.02,.04).rotateZ(sx*.6));
  A.rotation.z=sx*.14;arms.push({A:A,f:f});}
 if(look.pack||S.pack){const pk=look.pack||S.pack;const b=grp(torso,0,.24,-.19);b.add(put(m(sph(.17,20,14),pk,{s:.8}),0,0,0,1,1.15,.6));b.add(put(m(sph(.1,16,12),new THREE.Color(pk).multiplyScalar(.85).getStyle(),{ol:.01}),0,-.05,-.08,1,.8,.5));
  for(const sx of[-1,1]){const sp=put(m(cap(.02,.28),"#7A4A1E",{ol:0}),sx*.12,.02,.16);sp.rotation.x=.2;b.add(sp);}}
 /* cabeza */
 const neck=grp(torso,0,.46,0);neck.add(put(m(cap(.055,.04),skin,{ol:.008}),0,.01,0));
 const head=grp(neck,0,.33,0);const Rh=.35;
 head.add(put(m(sph(Rh,36,28),skin,{s:.95}),0,0,0,1,.96,.95));
 for(const sx of[-1,1])head.add(put(m(sph(Rh*.2,14,12),skin,{ol:.01}),sx*Rh*.97,-Rh*.06,-.01,.55,1,.9));
 if(S.earring)for(const sx of[-1,1])head.add(put(m(sph(.022,10,8),S.earring,{ol:0}),sx*Rh*.98,-Rh*.28,0));
 head.add(put(m(sph(Rh*.085,12,10),new THREE.Color(skin).multiplyScalar(.92).getStyle(),{ol:.006}),0,-Rh*.1,Rh*.93));
 const eyes=grp(head,0,0,0);
 for(const sx of[-1,1])eye(eyes,sx*Rh*.37,Rh*.02,Rh*.83,Rh*.2,S.iris||"#5B3A1E",{lash:S.lash,side:sx,ry:sx*.18});
 const bc=S.old?"#D1D5DB":hairC;
 for(const sx of[-1,1])brow(head,sx*Rh*.38,Rh*.33,Rh*.9,Rh*.13,bc,sx*.0);
 mouth(head,-Rh*.34,Rh*.915,Rh*.15,{});
 blush(head,Rh*.6,-Rh*.2,Rh*.8,Rh*.11);
 if(S.glasses){for(const sx of[-1,1])head.add(put(m(tor(Rh*.24,Rh*.03,Math.PI*2,24),S.glasses,{ol:0}),sx*Rh*.37,Rh*.02,Rh*.99));head.add(put(m(cap(Rh*.02,Rh*.12),S.glasses,{ol:0}),0,Rh*.07,Rh*1.0).rotateZ(Math.PI/2));}
 if(S.beard){head.add(put(m(sph(Rh*.75,24,18),hairC,{s:.8}),0,-Rh*.42,Rh*.22,1,.75,.85));mouth(head,-Rh*.36,Rh*.99,Rh*.12,{flat:1,c:"#5A1A26"});
  head.add(put(m(cap(Rh*.07,Rh*.34),hairC,{ol:.008}),0,-Rh*.24,Rh*.95).rotateZ(Math.PI/2));}
 buildHair(head,Rh,S.hair||"short",S.old?"#E5E7EB":hairC,S);
 /* gorras y sombreros */
 const capC=look.cap==="none"?null:(look.cap||S.capC);
 if(S.captain){const h=grp(head,0,Rh*.72,-.02);h.rotation.x=-.12;h.add(put(m(cyl(Rh*.82,Rh*.9,Rh*.34,28),"#F8FAFC",{ol:.012}),0,0,0));h.add(put(m(cyl(Rh*.93,Rh*.93,Rh*.07,28),"#1F2937",{ol:.01}),0,-Rh*.16,0));
  h.add(put(m(cyl(Rh*.6,Rh*.6,Rh*.04,24),"#111827",{ol:.008}),0,-Rh*.2,Rh*.55,1,1,.6));h.add(put(m(sph(Rh*.1,12,10),"#FACC15",{ol:0}),0,0,Rh*.86,1,1,.4));}
 else if(S.sailor){const h=grp(head,0,Rh*.78,0);h.add(put(m(cyl(Rh*.6,Rh*.85,Rh*.28,28),"#FFFFFF",{ol:.012}),0,0,0));h.add(put(m(cyl(Rh*.9,Rh*.9,Rh*.08,28),"#FFFFFF",{ol:.01}),0,-Rh*.14,0));h.add(put(m(cyl(Rh*.86,Rh*.86,Rh*.06,28),"#1E3A8A",{ol:0}),0,-Rh*.06,0));}
 else if(S.nurse){const h=grp(head,0,Rh*.86,.04);h.add(put(m(new THREE.BoxGeometry(Rh*.9,Rh*.3,Rh*.5),"#FFFFFF",{ol:.01}),0,0,0));h.add(put(m(new THREE.BoxGeometry(Rh*.2,Rh*.06,.01),"#EF4444",{ol:0}),0,0,Rh*.26));h.add(put(m(new THREE.BoxGeometry(Rh*.06,Rh*.2,.01),"#EF4444",{ol:0}),0,0,Rh*.26));}
 else if(capC){const c=grp(head,0,Rh*.42,0);c.rotation.x=-.16;
  c.add(put(m(new THREE.SphereGeometry(Rh*1.04,36,18,0,Math.PI*2,0,Math.PI/2),capC,{s:.9}),0,0,0,1,.74,1));
  c.add(put(m(cyl(Rh*.66,Rh*.66,Rh*.06,28),capC,{ol:.012}),0,0,Rh*.62,1,1,.72));
  c.add(put(m(sph(Rh*.08,10,8),"#FFFFFF",{ol:.006}),0,Rh*.76,0));
  c.add(put(m(sph(Rh*.16,14,10),"#FFFFFF",{ol:0}),0,Rh*.36,Rh*.92,1,1,.3));}
 return {g:root,body:body,hips:hips,torso:torso,head:head,eyes:eyes,arms:arms,legs:legs,kind:"p"};}

function buildHair(h,Rh,style,c,S){
 const dark=new THREE.Color(c).multiplyScalar(.82).getStyle();
 /* casco base (tapa la coronilla y la nuca) */
 if(style!=="curly"){const cp=grp(h,0,Rh*.02,-Rh*.03);cp.rotation.x=-.58;cp.add(put(m(new THREE.SphereGeometry(Rh*1.06,36,24,0,Math.PI*2,0,Math.PI*.52),c,{s:1}),0,0,0,1,1,1.02));}
 if(style==="spiky"){for(let i=0;i<9;i++){const th=-Math.PI*.55+i*Math.PI*1.1/8;lock(h,Rh,th,.5+Math.abs(Math.sin(th))*.45,Rh*.4,Rh*.2,i%2?c:dark,.9,.6);}
  for(let i=0;i<7;i++){const th=Math.PI*.6+i*(Math.PI*.8/6);lock(h,Rh,th,.75,Rh*.6,Rh*.22,i%2?c:dark,1.1);}
  for(let i=0;i<5;i++){const th=i*Math.PI*2/5;const L=lock(h,Rh,th,.12,Rh*.5,Rh*.18,c,2.5);}}
 else if(style==="short"){for(let i=0;i<8;i++){const th=-Math.PI*.5+i*Math.PI/7;lock(h,Rh,th,.48+Math.abs(Math.sin(th))*.45,Rh*.34,Rh*.2,i%2?c:dark,.8,.55);}
  for(let i=0;i<6;i++)lock(h,Rh,Math.PI*.6+i*Math.PI*.16,.85,Rh*.45,Rh*.22,c,.8);}
 else if(style==="curly"){for(let i=0;i<34;i++){const a=i/34*Math.PI*2,alt=.25+(i%3)*.32;const n=new THREE.Vector3(Math.sin(alt)*Math.sin(a*1.7),Math.cos(alt),Math.sin(alt)*Math.cos(a*1.7));
   if(n.z>.35&&n.y<.62)continue;h.add(put(m(sph(Rh*.24,14,10),i%2?c:dark,{ol:.01}),n.x*Rh*1.0,n.y*Rh*1.0+Rh*.05,n.z*Rh*.98-Rh*.04));}}
 else{/* long, bun, pony: flequillo + lados */
  for(let i=0;i<7;i++){const th=-Math.PI*.45+i*Math.PI*.9/6;lock(h,Rh,th,.5+Math.abs(Math.sin(th))*.45,Rh*.36,Rh*.2,i%2?c:dark,.8,.55);}
  if(style==="long"){for(let i=0;i<9;i++){const th=Math.PI*.35+i*(Math.PI*1.3/8);lock(h,Rh,th,1.0,Rh*1.35,Rh*.28,i%2?c:dark,.35);}}
  else{for(let i=0;i<7;i++)lock(h,Rh,Math.PI*.45+i*Math.PI*.18,.95,Rh*.5,Rh*.24,c,.6);}
  if(style==="bun"){h.add(put(m(sph(Rh*.38,22,16),c),0,Rh*.95,-Rh*.35));h.add(put(m(tor(Rh*.3,Rh*.06,Math.PI*2,20),dark,{ol:0}),0,Rh*.78,-Rh*.3).rotateX(1.2));}
  if(style==="pony"){h.add(put(m(sph(Rh*.12,12,10),"#F472B6",{ol:.008}),0,Rh*.45,-Rh*.95));const p=grp(h,0,Rh*.45,-Rh*1.0);const L=m(lockG(Rh*1.1,Rh*.3),c,{ol:.012});L.rotation.x=.5;p.add(L);}}}

/* ---------- COMPAÑEROS Y BÚHO ---------- */
function creatureEyes(p,x,y,z,r,iris,ry){const e=grp(p,0,0,0);for(const sx of[-1,1])eye(e,sx*x,y,z,r,iris,{ry:sx*(ry||.25)});return e;}
function buildMacaw(){const g=new THREE.Group(),b=grp(g,0,.55,0);
 b.add(put(m(sph(.34,32,24),"#E8262B",{s:.9}),0,0,0,1,1.1,.95));
 b.add(put(m(sph(.26,24,18),"#F04A3A",{ol:0}),0,-.12,.16,1,1,.6));
 const hd=grp(b,0,.38,.06);hd.add(put(m(sph(.27,32,24),"#E8262B"),0,0,0));
 for(const sx of[-1,1])hd.add(put(m(sph(.1,18,14),"#FFF7F0",{ol:0}),sx*.13,.0,.17,1,1.1,.55));
 const eyes=creatureEyes(hd,.12,.05,.22,.062,"#2B2B2B",.45);
 const bk=grp(hd,0,-.02,.24);const up=m(lathe([[.001,.0],[.08,.0],[.075,.05],[.05,.1],[.001,.14]],20),"#F5F0E6",{ol:.01});up.rotation.x=Math.PI*.62;bk.add(up);
 bk.add(put(m(sph(.06,16,12),"#2B2B2B",{ol:.008}),0,-.06,-.01,1,.7,1));
 const wings=[];for(const sx of[-1,1]){const W=grp(b,sx*.3,.08,-.02);
  const cols=["#FACC15","#22C55E","#2563EB","#1D4ED8"];for(let i=0;i<4;i++){const f=put(m(sph(.15,18,12),cols[i],{ol:.01}),sx*.02,-.1-i*.08,-.02*i,.38,1.1-i*.05,.7);W.add(f);}
  W.rotation.z=sx*.2;wings.push(W);}
 const tail=grp(b,0,-.25,-.25);for(let i=0;i<3;i++){const t=m(lockG(.55,.07),i===1?"#2563EB":"#E8262B",{ol:.01});t.rotation.x=-.5;t.rotation.z=(i-1)*.25;tail.add(t);}
 for(const sx of[-1,1]){const f=grp(b,sx*.12,-.38,.06);f.add(put(m(cap(.03,.08),"#6B7280",{ol:.008}),0,-.04,0));for(let k=-1;k<=1;k++)f.add(put(m(cap(.018,.06),"#6B7280",{ol:0}),k*.03,-.1,.04).rotateX(1.2));}
 const anim=function(t,act){b.position.y=.55+Math.sin(t*2.4)*.02;wings.forEach(function(W,i){W.rotation.z=(i?1:-1)*(.2+Math.max(0,Math.sin(t*(act?14:2.4)))*(act?.9:.08));});hd.rotation.z=Math.sin(t*1.3)*.08;hd.rotation.y=Math.sin(t*.7)*.15;tail.rotation.x=Math.sin(t*2)*.05;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.1};}
function shellTex(){const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d");x.fillStyle="#2F9E6E";x.fillRect(0,0,256,128);
 const hex=function(cx,cy,r){x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));}x.closePath();};
 for(let row=0;row<4;row++)for(let col=0;col<9;col++){const cx=col*30+(row%2?15:0),cy=row*30+8;hex(cx,cy,14);x.fillStyle=(row+col)%2?"#3FB57F":"#4CC48C";x.fill();x.lineWidth=3;x.strokeStyle="#1E6B4A";x.stroke();}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;return t;}
let SHT=null;
function buildTurtle(){const g=new THREE.Group(),b=grp(g,0,.34,0);
 SHT=SHT||shellTex();const sh=new THREE.Mesh(new THREE.SphereGeometry(.42,40,24,0,Math.PI*2,0,Math.PI/2),new THREE.MeshToonMaterial({map:SHT,gradientMap:GRAD}));sh.scale.set(1,.72,1.12);sh.add(new THREE.Mesh(sh.geometry,outl(.016)));b.add(sh);
 b.add(put(m(cyl(.43,.4,.07,40),"#F2D27A",{ol:.01}),0,-.02,0,1,1,1.12));
 const hd=grp(b,0,.06,.5);hd.add(put(m(sph(.21,28,22),"#7DD3A8",{s:.9}),0,.06,0,1,.92,1.05));
 for(let i=0;i<4;i++)hd.add(put(m(sph(.03,10,8),"#5FB98C",{ol:0}),-.08+i*.06,.2,-.02+i%2*.04,1,.5,1));
 const eyes=creatureEyes(hd,.09,.1,.15,.075,"#1F2937",.35);
 mouth(hd,-.03,.205,.07,{});blush(hd,.15,.0,.15,.035);
 const fl=[];for(const [x,z,s,ry] of[[.38,.25,1,.6],[-.38,.25,1,-.6],[.3,-.32,.7,2.4],[-.3,-.32,.7,-2.4]]){const f=grp(b,x,-.04,z);f.rotation.y=ry;f.add(put(m(sph(.16,20,14),"#7DD3A8",{s:.6}),0,0,.12*s,.5*s,.22,1.25*s));fl.push(f);}
 const tl=put(m(cap(.04,.08),"#7DD3A8",{ol:.008}),0,-.02,-.5);tl.rotation.x=1.4;b.add(tl);
 const anim=function(t,act){b.position.y=.34+Math.sin(t*2)*.012;hd.position.z=.5+Math.sin(t*1.5)*.02;hd.rotation.y=Math.sin(t*.8)*.2;fl.forEach(function(f,i){f.rotation.z=Math.sin(t*(act?10:2)+i)*(act?.5:.12);});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.95};}
function buildSloth(){const g=new THREE.Group(),b=grp(g,0,.5,0);const fur="#A98563",fur2="#8C6B4C";
 b.add(put(m(sph(.33,30,22),fur,{s:.9}),0,0,0,1,1.12,.9));
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;if(Math.sin(a)>.2)continue;b.add(put(m(sph(.08,12,10),i%2?fur:fur2,{ol:.008}),Math.cos(a)*.31,.1+Math.sin(i*1.7)*.15,Math.sin(a)*.26));}
 b.add(put(m(sph(.22,20,16),"#D9C2A0",{ol:0}),0,-.08,.17,1,1.1,.55));
 const hd=grp(b,0,.38,.03);hd.add(put(m(sph(.26,30,22),fur),0,0,0,1.05,.95,.95));
 for(let i=0;i<9;i++){const a=-Math.PI*.8+i*Math.PI*1.6/8;hd.add(put(m(sph(.07,10,8),fur2,{ol:.008}),Math.sin(a)*.25,.18+Math.cos(a)*.06,-.06-Math.abs(Math.cos(a))*.04));}
 hd.add(put(m(sph(.21,24,18),"#F1E2C6",{ol:.008}),0,-.02,.1,1.1,.85,.75));
 for(const sx of[-1,1]){const mk=put(m(sph(.075,16,12),"#5A3E2B",{ol:0}),sx*.1,.01,.24,1.35,.75,.4);mk.rotation.z=sx*.4;hd.add(mk);}
 const eyes=creatureEyes(hd,.1,.01,.26,.055,"#2B1D14",.3);
 hd.add(put(m(sph(.045,12,10),"#3B2A1E",{ol:.006}),0,-.06,.3,1.3,.8,.8));mouth(hd,-.12,.27,.07,{flat:1,c:"#5A2A1E"});
 const arms=[];for(const sx of[-1,1]){const A=grp(b,sx*.28,.12,.06);A.add(put(m(cap(.075,.28),fur,{ol:.012}),0,-.18,0));for(let k=-1;k<=1;k++)A.add(put(m(cap(.014,.08),"#F1E2C6",{ol:0}),k*.03,-.4,.03).rotateX(.6));A.rotation.z=sx*.5;arms.push(A);}
 for(const sx of[-1,1])b.add(put(m(cap(.075,.12),fur,{ol:.01}),sx*.15,-.36,.05));
 const anim=function(t,act){b.rotation.z=Math.sin(t*1.2)*.05;hd.rotation.z=Math.sin(t*.9)*.12;arms.forEach(function(A,i){A.rotation.z=(i?1:-1)*(.5+(act?Math.max(0,Math.sin(t*6))*1.6:Math.sin(t*1.2)*.08));});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.05};}
function buildOwl(){const g=new THREE.Group(),b=grp(g,0,.5,0);const fe="#8B5E3C",fe2="#6E472C";
 b.add(put(m(sph(.4,32,24),fe,{s:.9}),0,0,0,1,1.05,.9));
 b.add(put(m(sph(.3,24,18),"#E9D3A9",{ol:0}),0,-.08,.18,1,1.1,.55));
 for(let i=0;i<10;i++){const r=Math.floor(i/4),c=i%4;b.add(put(m(new THREE.TorusGeometry(.035,.009,6,12,Math.PI),"#B88B5A",{ol:0}),-.1+c*.07+(r%2)*.035,-.0-r*.09,.33-r*.01).rotateZ(Math.PI));}
 const disc=grp(b,0,.2,.2);for(const sx of[-1,1])disc.add(put(m(sph(.17,24,18),"#F3E3C3",{ol:.01}),sx*.13,0,0,1,1,.45));
 const eyes=creatureEyes(b,.13,.2,.31,.11,"#F59E0B",.3);
 b.add(put(m(lathe([[.001,0],[.05,0],[.035,-.06],[.001,-.1]],16),"#F59E0B",{ol:.008}),0,.12,.36).rotateX(.3));
 for(const sx of[-1,1]){const t=m(lockG(.2,.07),fe2,{ol:.01});t.position.set(sx*.22,.48,0);t.rotation.z=sx*2.6;b.add(t);}
 const brows=[];for(const sx of[-1,1]){const br=put(m(cap(.022,.14),fe2,{ol:0}),sx*.13,.36,.3);br.rotation.z=Math.PI/2+sx*-.3;b.add(br);brows.push(br);}
 const wings=[];for(const sx of[-1,1]){const W=grp(b,sx*.36,.05,0);W.add(put(m(sph(.2,20,14),fe2,{ol:.012}),0,-.08,-.02,.35,1.05,.8));W.rotation.z=sx*.12;wings.push(W);}
 for(const sx of[-1,1])for(let k=-1;k<=1;k++)b.add(put(m(cap(.018,.05),"#F59E0B",{ol:0}),sx*.13+k*.035,-.42,.15).rotateX(1.3));
 const anim=function(t,act){b.rotation.z=Math.sin(t*1.6)*.04;b.rotation.y=Math.sin(t*.5)*.25;wings.forEach(function(W,i){W.rotation.z=(i?1:-1)*(.12+(act?Math.max(0,Math.sin(t*12))*.8:0));});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.05};}
const CB={guacamaya:buildMacaw,tortuga:buildTurtle,perezoso:buildSloth,__buho:buildOwl};
/* ---------- v13.18: ANIMALES SALVAJES EN 3D (mismo estilo caricatura) ---------- */
function spotTex(base,spot,kind){const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d");x.fillStyle=base;x.fillRect(0,0,256,128);
 let sd=7;const rnd=function(){sd=(sd*9301+49297)%233280;return sd/233280;};
 for(let i=0;i<(kind==="ros"?46:70);i++){const cx=rnd()*256,cy=10+rnd()*108,r=kind==="ros"?5+rnd()*5:2+rnd()*3.2;
  if(kind==="ros"){x.strokeStyle=spot;x.lineWidth=3;x.beginPath();for(let k=0;k<4;k++){const a=k*1.6+rnd();x.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);x.arc(cx,cy,r,a,a+1);}x.stroke();x.fillStyle="rgba(150,90,20,.35)";x.beginPath();x.arc(cx,cy,r*.5,0,Math.PI*2);x.fill();}
  else{x.fillStyle=spot;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;return t;}
const TXC={};
function texM(g,key,base,spot,kind,o){o=o||{};const tx=TXC[key]||(TXC[key]=spotTex(base,spot,kind));const mesh=new THREE.Mesh(g,new THREE.MeshToonMaterial({map:tx,gradientMap:GRAD}));mesh.add(new THREE.Mesh(g,outl((o.ol||.016)/(o.s||1))));return mesh;}
function legs4(b,col,y,xs,zs,len,r){const L=[];for(const [sx,sz] of[[1,1],[-1,1],[1,-1],[-1,-1]]){const l=grp(b,sx*xs,y,sz*zs);l.add(put(m(cap(r,len),col,{ol:.01}),0,-len*.6,0));L.push(l);}return L;}
function antenna(p,x,y,z,len,col,tip){for(const sx of[-1,1]){const a=grp(p,sx*x,y,z);a.rotation.z=-sx*.35;a.rotation.x=-.35;a.add(put(m(cap(.012,len),col,{ol:0}),0,len*.55,0));a.add(put(m(sph(.035,12,10),tip||col,{ol:.006}),0,len*1.1,0));}}
function wrapYaw(fn){return function(){const r=fn();if(r.yaw){const inner=r.g;const o=new THREE.Group();o.add(inner);inner.rotation.y=r.yaw;r.g=o;}return r;};}

function buildButterfly(){const g=new THREE.Group(),b=grp(g,0,.55,0);
 b.add(put(m(cap(.06,.32),"#3B2A4F",{ol:.01}),0,0,0));
 const hd=grp(b,0,.26,.04);hd.add(put(m(sph(.12,24,18),"#4C3A63"),0,0,0));const eyes=creatureEyes(hd,.055,.02,.09,.045,"#1F2937",.4);mouth(hd,-.05,.11,.03,{flat:1,c:"#22183A"});
 antenna(hd,.04,.08,0,.2,"#3B2A4F","#F97316");
 const wings=[];for(const sx of[-1,1]){const W=grp(b,sx*.04,.04,-.02);
  const up=put(m(sph(.3,24,16),"#F97316",{ol:.012,s:.4}),sx*.28,.14,0,1,1,.12);up.rotation.z=sx*-.35;W.add(up);
  W.add(put(m(sph(.12,16,12),"#FDE047",{ol:0}),sx*.34,.2,.04,1,1,.1));W.add(put(m(sph(.06,12,10),"#1E3A8A",{ol:0}),sx*.44,.32,.045,1,1,.1));
  const lo=put(m(sph(.2,20,14),"#FB923C",{ol:.012,s:.4}),sx*.2,-.16,-.01,1,1.15,.12);lo.rotation.z=sx*.4;W.add(lo);
  W.add(put(m(sph(.06,12,10),"#FFFFFF",{ol:0}),sx*.22,-.2,.03,1,1,.15));wings.push(W);}
 const anim=function(t,act){b.position.y=.55+Math.sin(t*2.2)*.04;wings.forEach(function(W,i){W.rotation.y=(i?-1:1)*(.25+Math.abs(Math.sin(t*(act?14:3)))*(act?1.1:.55));});hd.rotation.z=Math.sin(t*1.2)*.08;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1,f:1.1};}
function buildAnt(){const g=new THREE.Group(),b=grp(g,0,.32,0);const c="#B4381F",c2="#8E2A16";
 b.add(put(m(sph(.2,24,18),c2,{s:.9}),0,.02,-.3,1,.9,1.2));b.add(put(m(sph(.1,16,12),c),0,.04,-.02,1,.9,1.2));
 const hd=grp(b,0,.2,.2);hd.add(put(m(sph(.19,26,20),c),0,0,0,1,.95,1));const eyes=creatureEyes(hd,.08,.04,.15,.06,"#111827",.35);mouth(hd,-.07,.17,.05,{});blush(hd,.13,-.03,.13,.03);
 antenna(hd,.07,.14,.02,.26,c2,"#F59E0B");
 for(const sx of[-1,1])hd.add(put(m(cap(.02,.06),c2,{ol:.006}),sx*.05,-.14,.14).rotateZ(sx*.6));
 const L=[];for(let i=0;i<3;i++)for(const sx of[-1,1]){const l=grp(b,sx*.06,0,.06-i*.13);l.rotation.z=sx*1.0;l.rotation.y=(i-1)*.5*sx;l.add(put(m(cap(.022,.24),c2,{ol:.008}),0,-.15,0));L.push(l);}
 const anim=function(t,act){b.position.y=.32+Math.abs(Math.sin(t*(act?12:3)))*.02;L.forEach(function(l,i){l.rotation.x=Math.sin(t*(act?14:3)+i)*.25;});hd.rotation.y=Math.sin(t*.9)*.25;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.85,f:1.2};}
function buildFrog(){const g=new THREE.Group(),b=grp(g,0,.3,0);const c="#F5B819",c2="#E39A0B";
 b.add(put(m(sph(.34,30,22),c,{s:.8}),0,0,0,1.1,.75,1));b.add(put(m(sph(.26,22,16),"#FDE68A",{ol:0}),0,-.06,.14,1,.7,.7));
 const eyes=grp(b,0,0,0);for(const sx of[-1,1]){const k=put(m(sph(.12,20,16),c),sx*.16,.22,.12);b.add(k);eye(eyes,sx*.16,.25,.2,.085,"#111827",{ry:sx*.3});}
 mouth(b,.04,.33,.14,{flat:1,c:"#7A2433"});blush(b,.24,.06,.24,.04);
 for(let i=0;i<5;i++)b.add(put(m(sph(.035,10,8),"#111827",{ol:0}),-.2+i*.1,.2+((i%2)*.05),-.15-(i%3)*.06,1,.5,1));
 const legs=[];for(const sx of[-1,1]){const f=grp(b,sx*.3,-.14,.16);f.add(put(m(sph(.1,16,12),c2,{ol:.01}),0,0,.04,1.2,.5,1.4));legs.push(f);const h=grp(b,sx*.32,-.1,-.18);h.add(put(m(sph(.16,18,14),c2,{ol:.01}),0,0,0,.9,.6,1.3));legs.push(h);}
 const anim=function(t,act){const j=act?Math.max(0,Math.sin(t*10))*.25:Math.max(0,Math.sin(t*1.6))*.015;b.position.y=.3+j;b.scale.y=1+Math.sin(t*3)*.03;eyes.rotation.z=Math.sin(t*.8)*.05;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.85};}
function buildMonkey(){const g=new THREE.Group(),b=grp(g,0,.52,0);const fur="#A5421A",fur2="#7C2D12",face="#7A5440";
 b.add(put(m(sph(.3,28,22),fur,{s:.9}),0,0,0,1,1.15,.9));
 const hd=grp(b,0,.42,.04);hd.add(put(m(sph(.26,28,22),fur),0,0,0));
 for(let i=0;i<7;i++){const a=-1.2+i*.4;hd.add(put(m(sph(.07,10,8),fur2,{ol:.008}),Math.sin(a)*.22,.2+Math.cos(a)*.04,-.04));}
 hd.add(put(m(sph(.2,24,18),face,{ol:.008}),0,-.04,.12,1,.95,.7));hd.add(put(m(sph(.12,18,14),"#9C735C",{ol:.008}),0,-.12,.22,1.2,.8,.8));
 for(const sx of[-1,1])hd.add(put(m(sph(.08,14,10),fur2,{ol:.01}),sx*.27,.02,0,.6,1,.8));
 const eyes=creatureEyes(hd,.08,.03,.22,.055,"#3F2A1D",.3);hd.add(put(m(sph(.025,10,8),"#1A0F0A",{ol:0}),0,-.08,.31));mouth(hd,-.18,.27,.07,{});
 const arms=[];for(const sx of[-1,1]){const A=grp(b,sx*.26,.16,.04);A.add(put(m(cap(.06,.32),fur,{ol:.01}),0,-.2,0));A.add(put(m(sph(.06,12,10),face,{ol:.008}),0,-.4,0));A.rotation.z=sx*.45;arms.push(A);}
 for(const sx of[-1,1])b.add(put(m(cap(.07,.14),fur,{ol:.01}),sx*.14,-.38,.04));
 const tail=grp(b,0,-.2,-.24);for(let i=0;i<7;i++){const a=i*.45;tail.add(put(m(sph(.045,12,10),fur,{ol:.008}),0,Math.sin(a)*.18-i*.01,-Math.cos(a)*.18-i*.03));}
 const anim=function(t,act){b.position.y=.52+Math.abs(Math.sin(t*(act?9:2)))*(act?.08:.015);arms.forEach(function(A,i){A.rotation.z=(i?1:-1)*(.45+(act?Math.max(0,Math.sin(t*9+i*3))*2.2:Math.sin(t*1.5+i)*.1));});hd.rotation.z=Math.sin(t*1.1)*.1;tail.rotation.x=Math.sin(t*1.4)*.2;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.1};}
function buildBear(){const g=new THREE.Group(),b=grp(g,0,.5,0);const fur="#1F1A17",c="#E8D8B0";
 b.add(put(m(sph(.36,30,22),fur,{s:.9}),0,0,0,1,1.05,.92));b.add(put(m(sph(.22,20,16),"#3A302A",{ol:0}),0,-.08,.22,1,1.1,.5));
 b.add(put(m(sph(.13,18,14),c,{ol:0}),0,.22,.27,1.4,.6,.5));
 const hd=grp(b,0,.44,.06);hd.add(put(m(sph(.27,30,22),fur),0,0,0,1.05,.95,.95));
 for(const sx of[-1,1]){hd.add(put(m(sph(.08,14,12),fur,{ol:.01}),sx*.2,.2,-.02));hd.add(put(m(sph(.045,12,10),"#4A3F37",{ol:0}),sx*.2,.2,.03,1,1,.5));}
 for(const sx of[-1,1]){const r=put(m(tor(.075,.022,Math.PI*2,20),c,{ol:0}),sx*.1,.04,.23);r.rotation.y=sx*.3;hd.add(r);}
 hd.add(put(m(sph(.12,18,14),c,{ol:.008}),0,-.08,.2,1.2,.85,.9));hd.add(put(m(sph(.04,12,10),"#111",{ol:0}),0,-.04,.31,1.4,1,1));
 const eyes=creatureEyes(hd,.1,.04,.24,.05,"#3F2A1D",.3);mouth(hd,-.15,.27,.06,{});
 const arms=[];for(const sx of[-1,1]){const A=grp(b,sx*.3,.1,.06);A.add(put(m(cap(.09,.22),fur,{ol:.012}),0,-.15,0));A.rotation.z=sx*.35;arms.push(A);}
 for(const sx of[-1,1])b.add(put(m(cap(.1,.1),fur,{ol:.012}),sx*.17,-.36,.06));
 const anim=function(t,act){b.rotation.z=Math.sin(t*1.3)*.04;hd.rotation.y=Math.sin(t*.7)*.18;arms.forEach(function(A,i){A.rotation.z=(i?1:-1)*(.35+(act?Math.max(0,Math.sin(t*8))*1.3:0));A.rotation.x=act?-Math.max(0,Math.sin(t*8))*.8:0;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.1};}
function buildJaguar(){const g=new THREE.Group(),b=grp(g,0,.42,0);const c="#E9A93A";
 const tor_=texM(new THREE.SphereGeometry(.3,32,22),"jag",c,"#2A1A0E","ros",{s:.9});put(tor_,0,0,-.05,.95,.78,1.45);b.add(tor_);
 b.add(put(m(sph(.2,20,16),"#FBEBC8",{ol:0}),0,-.1,.12,1,.6,1.1));
 const hd=grp(b,0,.18,.36);const hs=texM(new THREE.SphereGeometry(.24,30,22),"jag",c,"#2A1A0E","ros");put(hs,0,0,0,1.05,.95,.95);hd.add(hs);
 hd.add(put(m(sph(.13,18,14),"#FBEBC8",{ol:.008}),0,-.08,.15,1.2,.8,.8));hd.add(put(m(sph(.04,12,10),"#7A3B2E",{ol:0}),0,-.02,.27,1.4,1,1));
 for(const sx of[-1,1]){const e=grp(hd,sx*.16,.18,-.02);e.add(put(m(sph(.075,14,10),c,{ol:.01}),0,0,0,1,1,.6));e.add(put(m(sph(.045,12,10),"#2A1A0E",{ol:0}),0,0,.02,1,1,.5));}
 const eyes=creatureEyes(hd,.09,.06,.19,.055,"#65A30D",.35);mouth(hd,-.14,.24,.05,{});
 for(const sx of[-1,1])for(let k=0;k<2;k++)hd.add(put(m(cap(.004,.12),"#FFFFFF",{ol:0,flat:1}),sx*.17,-.08-k*.03,.2).rotateZ(Math.PI/2+sx*(k?.15:-.1)));
 const L=legs4(b,c,-.08,.17,.24,.24,.065);
 const tail=grp(b,0,.06,-.48);for(let i=0;i<8;i++)tail.add(put(m(sph(.045,12,10),i%2?c:"#2A1A0E",{ol:.006}),0,i*.035,-i*.06));
 const anim=function(t,act){b.position.y=.42+Math.sin(t*2)*.01;hd.rotation.y=Math.sin(t*.8)*.2;tail.rotation.x=.3+Math.sin(t*2.2)*.25;tail.rotation.y=Math.sin(t*1.5)*.3;L.forEach(function(l,i){l.rotation.x=act?Math.sin(t*14+i*2)*.5:0;});if(act)b.rotation.x=-.15;else b.rotation.x=0;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.95,yaw:.55,f:1.35};}
function buildCondor(){const g=new THREE.Group(),b=grp(g,0,.55,0);const k="#1C1C22";
 b.add(put(m(sph(.34,30,22),k,{s:.9}),0,0,0,1,1.15,.9));
 const ruff=grp(b,0,.33,.02);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ruff.add(put(m(sph(.07,12,10),"#F8FAFC",{ol:.006}),Math.cos(a)*.17,0,Math.sin(a)*.15));}
 const hd=grp(b,0,.5,.06);hd.add(put(m(sph(.17,24,18),"#B9857A"),0,0,0,1,1,1.05));hd.add(put(m(sph(.07,14,10),"#8E5A50",{ol:.008}),0,.17,0,1.6,.5,1.6));
 const eyes=creatureEyes(hd,.07,.04,.13,.045,"#7F1D1D",.4);
 const bk=put(m(lathe([[.001,0],[.06,0],[.05,.07],[.025,.12],[.001,.15]],18),"#E5E7EB",{ol:.008}),0,-.02,.15);bk.rotation.x=1.8;hd.add(bk);
 const wings=[];for(const sx of[-1,1]){const W=grp(b,sx*.32,.12,-.02);W.add(put(m(sph(.22,22,14),k,{ol:.012,s:.4}),sx*.12,-.12,0,.9,.55,.6));W.add(put(m(sph(.12,16,12),"#F1F5F9",{ol:0}),sx*.13,-.08,.09,1.2,.4,.4));
  for(let i=0;i<4;i++)W.add(put(m(cap(.03,.12),k,{ol:.008}),sx*(.28+i*.03),-.2-i*.05,-.04+i*.02).rotateZ(sx*(.9-i*.15)));W.rotation.z=sx*.25;wings.push(W);}
 for(const sx of[-1,1])for(let q=-1;q<=1;q++)b.add(put(m(cap(.02,.06),"#9CA3AF",{ol:0}),sx*.12+q*.035,-.42,.12).rotateX(1.3));
 const anim=function(t,act){b.position.y=.55+Math.sin(t*1.8)*.02;wings.forEach(function(W,i){W.rotation.z=(i?1:-1)*(.25+(act?Math.max(0,Math.sin(t*10))*1.1:Math.sin(t*1.8)*.08));});hd.rotation.y=Math.sin(t*.6)*.3;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1.15,f:1.3};}
/* peces y animales del mar: cuerpo a lo largo de z, con giro propio para verse de lado en los combates */
function buildClown(){const g=new THREE.Group(),b=grp(g,0,.45,0);const o="#F97316";
 b.add(put(m(sph(.3,30,22),o,{s:.8}),0,0,0,.72,.85,1.15));
 for(const z of[.17,-.07,-.27]){const f=Math.sqrt(Math.max(.05,1-Math.pow(z/.345,2)));const band=m(cyl(.2,.2,.06,32),"#FFFFFF",{ol:.012});band.rotation.x=Math.PI/2;band.position.set(0,0,z);band.scale.set(.216*f*1.07/.2,1,.255*f*1.07/.2);b.add(band);}
 const eyes=creatureEyes(b,.12,.06,.27,.06,"#111827",.6);mouth(b,-.07,.34,.05,{});
 const tail=grp(b,0,0,-.36);tail.add(put(m(sph(.14,18,12),o,{ol:.01,s:.4}),0,0,-.08,.15,1,.8));
 const fins=[];for(const sx of[-1,1]){const f=grp(b,sx*.2,-.05,.08);f.add(put(m(sph(.08,14,10),o,{ol:.008}),sx*.05,0,0,1,.6,.25));fins.push(f);}
 b.add(put(m(sph(.12,16,12),o,{ol:.01,s:.4}),0,.24,-.04,.12,.7,1.4));
 const anim=function(t,act){b.position.y=.45+Math.sin(t*2)*.04;tail.rotation.y=Math.sin(t*(act?16:5))*.4;fins.forEach(function(f,i){f.rotation.y=(i?1:-1)*Math.sin(t*6)*.5;});b.rotation.z=Math.sin(t*1.5)*.05;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.9,yaw:.9,f:1.0};}
function buildCrab(){const g=new THREE.Group(),b=grp(g,0,.3,0);const r="#E2412E",r2="#B42A1C";
 b.add(put(m(sph(.3,30,22),r,{s:.8}),0,0,0,1.25,.6,.9));b.add(put(m(sph(.2,18,12),"#F7A08F",{ol:0}),0,-.06,.08,1.2,.4,.7));
 const eyes=grp(b,0,0,0);for(const sx of[-1,1]){b.add(put(m(cap(.02,.14),r2,{ol:.006}),sx*.1,.2,.14));eye(eyes,sx*.1,.33,.16,.06,"#111827",{ry:sx*.2});}
 mouth(b,.0,.27,.06,{});
 const claws=[];for(const sx of[-1,1]){const C=grp(b,sx*.34,.02,.16);C.add(put(m(cap(.04,.12),r,{ol:.008}),0,0,0).rotateZ(sx*1.1));const P=grp(C,sx*.12,.08,.04);P.add(put(m(sph(.1,18,14),r),0,0,0,1,1.2,.8));const J=put(m(sph(.05,12,10),r2,{ol:.008}),sx*.03,.11,0,1,1.4,.8);P.add(J);claws.push(P);}
 const L=[];for(let i=0;i<3;i++)for(const sx of[-1,1]){const l=grp(b,sx*.3,-.05,.02-i*.12);l.rotation.z=sx*1.25;l.add(put(m(cap(.022,.2),r2,{ol:.006}),0,-.14,0));L.push(l);}
 const anim=function(t,act){b.position.x=act?Math.sin(t*14)*.06:Math.sin(t*1.2)*.02;claws.forEach(function(P,i){P.rotation.z=(i?1:-1)*(act?Math.abs(Math.sin(t*12))*.6:Math.sin(t*2+i)*.15);});L.forEach(function(l,i){l.rotation.x=Math.sin(t*(act?16:3)+i)*.2;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.8,f:1.2};}
function buildPuffer(){const g=new THREE.Group(),b=grp(g,0,.48,0);const y="#F7D354";
 const ball=grp(b,0,0,0);ball.add(put(m(sph(.33,32,24),y,{s:.9}),0,0,0));ball.add(put(m(sph(.25,22,16),"#FFF7D6",{ol:0}),0,-.13,.08,1,.6,1));
 const sg=new THREE.ConeGeometry(.035,.1,8);for(let i=0;i<26;i++){const phi=Math.acos(1-2*(i+.5)/26),th=i*2.4;const n=new THREE.Vector3(Math.sin(phi)*Math.cos(th),Math.cos(phi),Math.sin(phi)*Math.sin(th));if(n.z>.55&&Math.abs(n.y)<.5)continue;const sp=m(sg,"#E8B730",{ol:.006});sp.position.copy(n).multiplyScalar(.33);sp.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),n);ball.add(sp);}
 for(let i=0;i<6;i++)ball.add(put(m(sph(.035,10,8),"#9A6B12",{ol:0}),Math.sin(i*1.3)*.25,.15+Math.cos(i*2)*.08,-.1-Math.cos(i)*.15,1,1,.4));
 const eyes=creatureEyes(b,.13,.08,.27,.075,"#111827",.45);b.add(put(m(sph(.05,14,10),"#F59E0B",{ol:.006}),0,-.06,.33,1,.8,.8));
 const tail=grp(b,0,0,-.33);tail.add(put(m(sph(.1,14,10),y,{ol:.01,s:.4}),0,0,-.06,.15,1,.8));
 const fins=[];for(const sx of[-1,1]){const f=grp(b,sx*.31,0,.05);f.add(put(m(sph(.07,12,10),y,{ol:.008}),sx*.04,0,0,1,.7,.25));fins.push(f);}
 const anim=function(t,act){const s=act?1.18:1+Math.sin(t*1.4)*.03;ball.scale.set(s,s,s);b.position.y=.48+Math.sin(t*1.8)*.04;tail.rotation.y=Math.sin(t*5)*.4;fins.forEach(function(f,i){f.rotation.y=(i?1:-1)*Math.sin(t*7)*.6;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.95,yaw:.5,f:1.0};}
function buildLobster(){const g=new THREE.Group(),b=grp(g,0,.32,0);const r="#D9362A",r2="#A3241A";
 b.add(put(m(sph(.2,26,20),r,{s:.8}),0,.02,.12,1,.85,1.3));
 const tail=grp(b,0,0,-.12);for(let i=0;i<4;i++)tail.add(put(m(sph(.15-i*.022,20,14),i%2?r:r2,{s:.8}),0,-.01*i,-i*.12,1.05,.75,.75));
 const fan=grp(tail,0,-.03,-.5);for(let k=-2;k<=2;k++)fan.add(put(m(sph(.06,12,10),r,{ol:.006}),k*.06,0,-Math.abs(k)*.01,.7,.25,1.4).rotateY(k*.3));
 const hd=grp(b,0,.08,.36);hd.add(put(m(sph(.15,22,16),r),0,0,0,1,.9,1.1));const eyes=creatureEyes(hd,.07,.08,.11,.05,"#111827",.35);mouth(hd,-.05,.14,.04,{});
 for(const sx of[-1,1]){const a=grp(hd,sx*.05,.05,.12);a.rotation.x=-1.1;a.rotation.z=-sx*.4;a.add(put(m(cap(.008,.4),r2,{ol:0}),0,.22,0));}
 const claws=[];for(const sx of[-1,1]){const C=grp(b,sx*.18,.02,.3);C.rotation.y=sx*.5;C.add(put(m(cap(.035,.16),r,{ol:.008}),0,0,.1).rotateX(Math.PI/2));const P=grp(C,0,0,.3);P.add(put(m(sph(.1,18,14),r),0,0,0,.8,.7,1.3));P.add(put(m(sph(.05,12,10),r2,{ol:.006}),sx*.04,.03,.12,.6,.5,1.3));claws.push(P);}
 const L=[];for(let i=0;i<4;i++)for(const sx of[-1,1]){const l=grp(b,sx*.15,-.05,.2-i*.08);l.rotation.z=sx*1.2;l.add(put(m(cap(.014,.16),r2,{ol:0}),0,-.1,0));L.push(l);}
 const anim=function(t,act){claws.forEach(function(P,i){P.rotation.y=(i?-1:1)*(act?Math.abs(Math.sin(t*12))*.5:Math.sin(t*2+i)*.1);});tail.rotation.x=act?Math.sin(t*14)*.3:Math.sin(t*1.6)*.06;L.forEach(function(l,i){l.rotation.x=Math.sin(t*4+i)*.15;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.85,yaw:.6,f:1.35};}
function buildOctopus(){const g=new THREE.Group(),b=grp(g,0,.42,0);const c="#A855F7",c2="#7E22CE";
 const hd=grp(b,0,.2,0);hd.add(put(m(sph(.33,32,24),c,{s:.9}),0,.06,-.02,1,1.15,1));
 for(let i=0;i<7;i++)hd.add(put(m(sph(.035,10,8),"#D8B4FE",{ol:0}),Math.sin(i*2.2)*.24,.24+Math.cos(i*1.3)*.12,.12+Math.cos(i*2.2)*.08,1,1,.4));
 const eyes=creatureEyes(hd,.12,-.02,.28,.08,"#1F2937",.35);mouth(hd,-.15,.3,.06,{});blush(hd,.2,-.1,.24,.04);
 const arms=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;const A=grp(b,Math.sin(a)*.2,-.02,Math.cos(a)*.2);A.rotation.y=a;const segs=[];
  let p=A;for(let k=0;k<4;k++){const s=grp(p,0,k?-.09:0,k?.015:0);s.add(put(m(sph(.075-k*.012,14,10),k%2?c:c2,{ol:.006}),0,-.045,0,1,1.3,1));segs.push(s);p=s;}arms.push(segs);}
 const anim=function(t,act){b.position.y=.42+Math.sin(t*1.6)*.05;arms.forEach(function(sg,i){sg.forEach(function(s,k){s.rotation.x=.35+Math.sin(t*(act?10:2.2)+i*.8+k*.6)*(act?.5:.22);});});hd.scale.y=1+Math.sin(t*1.6)*.03;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1};}
function buildDolphin(){const g=new THREE.Group(),b=grp(g,0,.48,0);const c="#5B8DB8",belly="#E7F0F8";
 const bd=put(m(lathe([[.001,-.55],[.08,-.45],[.17,-.25],[.24,0],[.23,.18],[.18,.32],[.12,.4],[.001,.44]],30),c,{s:.9}),0,0,0);bd.rotation.x=Math.PI/2;b.add(bd);
 b.add(put(m(sph(.2,20,16),belly,{ol:0}),0,-.08,.06,.9,.6,1.6));
 const sn=put(m(cap(.06,.12),"#6E9CC4",{ol:.01}),0,-.06,.5);sn.rotation.x=Math.PI/2;b.add(sn);
 const eyes=creatureEyes(b,.17,.08,.26,.055,"#111827",.9);mouth(b,-.08,.46,.06,{flat:1,c:"#22183A"});
 b.add(put(m(new THREE.ConeGeometry(.09,.22,16),c,{ol:.01}),0,.26,-.05).rotateX(-.5));
 const fl=[];for(const sx of[-1,1]){const f=grp(b,sx*.2,-.1,.12);f.add(put(m(sph(.1,14,10),c,{ol:.008}),sx*.06,0,-.04,1,.25,.55));f.rotation.z=sx*-.4;fl.push(f);}
 const tail=grp(b,0,0,-.55);for(const sx of[-1,1])tail.add(put(m(sph(.11,14,10),c,{ol:.008}),sx*.1,0,-.05,1,.22,.55).rotateY(sx*.5));
 const anim=function(t,act){b.rotation.x=Math.sin(t*(act?8:1.8))*(act?.3:.08);b.position.y=.48+Math.sin(t*1.8)*.05;tail.rotation.x=Math.sin(t*(act?10:3))*.4;fl.forEach(function(f,i){f.rotation.x=Math.sin(t*3+i)*.3;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.95,yaw:.95,f:1.3};}
function buildWhaleShark(){const g=new THREE.Group(),b=grp(g,0,.45,0);
 const geo=lathe([[.001,-.6],[.06,-.5],[.16,-.3],[.26,-.05],[.3,.15],[.28,.32],[.2,.44],[.001,.48]],32);const bd=texM(geo,"wsh","#3E5F86","#E6EEF8","dots",{s:.9});bd.rotation.x=Math.PI/2;bd.scale.set(1.15,1,.85);b.add(bd);
 b.add(put(m(sph(.22,20,16),"#E6EEF8",{ol:0}),0,-.13,.1,1.1,.45,1.6));
 const eyes=creatureEyes(b,.28,.05,.36,.055,"#111827",1.0);mouth(b,-.08,.47,.13,{flat:1,c:"#22183A"});
 b.add(put(m(new THREE.ConeGeometry(.1,.26,16),"#3E5F86",{ol:.01}),0,.32,-.08).rotateX(-.55));
 const fl=[];for(const sx of[-1,1]){const f=grp(b,sx*.3,-.1,.12);f.add(put(m(sph(.14,14,10),"#3E5F86",{ol:.008}),sx*.08,0,-.04,1,.22,.5));f.rotation.z=sx*-.35;fl.push(f);}
 const tail=grp(b,0,0,-.6);tail.add(put(m(sph(.12,14,10),"#3E5F86",{ol:.008}),0,.12,-.04,.2,1,.5).rotateX(-.4));tail.add(put(m(sph(.08,14,10),"#3E5F86",{ol:.008}),0,-.08,-.02,.2,1,.5).rotateX(.4));
 const anim=function(t,act){tail.rotation.y=Math.sin(t*(act?9:2.2))*.45;b.rotation.y=Math.sin(t*1.1)*.06;b.position.y=.45+Math.sin(t*1.4)*.04;fl.forEach(function(f,i){f.rotation.x=Math.sin(t*2+i)*.2;});};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:.95,yaw:1.0,f:1.35};}
function buildHumpback(){const g=new THREE.Group(),b=grp(g,0,.46,0);const c="#2C3E66",belly="#DCE6F2";
 const bd=put(m(lathe([[.001,-.6],[.07,-.5],[.18,-.3],[.29,-.02],[.32,.18],[.26,.38],[.001,.46]],32),c,{s:.9}),0,0,0);bd.rotation.x=Math.PI/2;bd.scale.set(1,1.05,1);b.add(bd);
 const grooves=grp(b,0,-.18,.12);for(let i=-3;i<=3;i++)grooves.add(put(m(cap(.02,.42),belly,{ol:0}),i*.05,-.04+Math.abs(i)*.012,0).rotateX(Math.PI/2));
 for(let i=0;i<5;i++)b.add(put(m(sph(.03,10,8),"#4B5F8A",{ol:0}),Math.sin(i*1.7)*.12,.27,.2+i*.04,1,.6,1));
 const eyes=creatureEyes(b,.15,.1,.4,.055,"#111827",.6);mouth(b,-.06,.45,.12,{flat:1,c:"#22183A"});
 const fl=[];for(const sx of[-1,1]){const f=grp(b,sx*.27,-.12,.14);f.add(put(m(sph(.17,18,12),belly,{ol:.01,s:.4}),sx*.13,0,-.04,1,.18,.32));f.rotation.z=sx*-.5;f.rotation.y=sx*.4;fl.push(f);}
 const tail=grp(b,0,0,-.6);for(const sx of[-1,1])tail.add(put(m(sph(.16,16,10),c,{ol:.008}),sx*.14,0,-.06,1,.18,.5).rotateY(sx*.45));
 const anim=function(t,act){b.rotation.x=Math.sin(t*(act?6:1.2))*(act?.25:.06);tail.rotation.x=Math.sin(t*(act?8:2))*.4;fl.forEach(function(f,i){f.rotation.x=Math.sin(t*1.6+i)*.25;});b.position.y=.46+Math.sin(t*1.2)*.04;};
 return {g:g,body:b,eyes:eyes,anim:anim,kind:"c",h:1,yaw:.85,f:1.4};}
const CB2={mariposa:buildButterfly,hormiga:buildAnt,rana:buildFrog,mono:buildMonkey,oso:buildBear,jaguar:buildJaguar,condor:buildCondor,
 payaso:buildClown,cangrejo:buildCrab,globo:buildPuffer,langosta:buildLobster,pulpo:buildOctopus,delfin:buildDolphin,tiburon:buildWhaleShark,ballena:buildHumpback};
for(const k in CB2)CB[k]=wrapYaw(CB2[k]);
I.hasCreature=function(id){return !!CB[id];};

/* ---------- poses ---------- */
function pose(mod,dir,frame,t){
 mod.g.rotation.y=dir===0?Math.PI:dir===1?Math.PI/2:dir===3?-Math.PI/2:0;
 if(mod.kind==="p"){const sw=frame===1?1:frame===2?-1:0;
  mod.legs[0].rotation.x=sw*.55;mod.legs[1].rotation.x=-sw*.55;
  mod.arms[0].A.rotation.x=-sw*.5;mod.arms[1].A.rotation.x=sw*.5;mod.arms[0].f.rotation.x=-.15-Math.abs(sw)*.2;mod.arms[1].f.rotation.x=-.15-Math.abs(sw)*.2;
  mod.body.position.y=frame?.03:0;mod.head.rotation.z=frame?sw*.04:0;}
 else if(mod.anim)mod.anim(t||0,false);}

/* ---------- cámaras ---------- */
const camMap=new THREE.OrthographicCamera(-1,1,1,-1,.1,30);
function aimMap(h){const fh=h*1.02,el=.52;camMap.left=-fh/2;camMap.right=fh/2;camMap.top=fh/2;camMap.bottom=-fh/2;camMap.updateProjectionMatrix();
 const cy=h*.5;camMap.position.set(0,cy+Math.sin(el)*8,Math.cos(el)*8);camMap.lookAt(0,cy,0);}
const camP=new THREE.PerspectiveCamera(26,1,.1,30);

function snap(mod,cam){SC.add(mod.g);R.render(SC,cam);SC.remove(mod.g);const c=document.createElement("canvas");c.width=c.height=SZ;c.getContext("2d").drawImage(R.domElement,0,0);return c;}

/* ---------- API para la isla ---------- */
const MODS={},SPR={},POR={};
function model(key,look){const k=key+"|"+JSON.stringify(look||{});if(MODS[k])return MODS[k];
 const mk=CB[key]?CB[key]():buildPerson(key,look);return MODS[k]=mk;}
/* imagen de un personaje mirando a dir (0 arriba,1 derecha,2 abajo,3 izquierda) en el paso frame (0 quieto, 1 y 2 caminando) */
I.sprite=function(key,look,dir,frame){if(!R)return null;const k=key+"|"+JSON.stringify(look||{})+"|"+dir+"|"+(frame||0);if(SPR[k])return SPR[k];
 const mod=model(key,look);pose(mod,dir,frame||0,frame?frame*.5:0);aimMap(mod.kind==="p"?1.8:(mod.f||mod.h||1));return SPR[k]=snap(mod,camMap);};
I.cached=function(key,look,dir,frame){return !!SPR[key+"|"+JSON.stringify(look||{})+"|"+dir+"|"+(frame||0)];};
/* carita para los diálogos */
I.portrait=function(key,look){if(!R)return null;const k=key+"|"+JSON.stringify(look||{});if(POR[k])return POR[k];
 const mod=model(key,look);pose(mod,2,0,0);mod.g.rotation.y=-.28;
 if(mod.kind==="p"){const hy=(mod.head.getWorldPosition(new THREE.Vector3())).y;camP.position.set(0,hy+.05,2.6);camP.lookAt(0,hy-.06,0);}
 else{camP.position.set(0,.75,3.2);camP.lookAt(0,.55,0);}
 camP.aspect=1;camP.updateProjectionMatrix();return POR[k]=snap(mod,camP);};
/* modelo animado dentro de un canvas (combates). Se detiene solo cuando el canvas sale de la página. */
const LIVE=[];let looping=false;
I.live=function(cv,key,look,opt){if(!R||!cv)return false;opt=opt||{};LIVE.push({cv:cv,mod:model(key,look),opt:opt,t0:performance.now()});if(!looping){looping=true;requestAnimationFrame(tick);}return true;};
I.act=function(cv){const L=LIVE.find(function(x){return x.cv===cv;});if(L)L.actT=performance.now();};
function tick(now){for(let i=LIVE.length-1;i>=0;i--){const L=LIVE[i];if(!L.cv.isConnected){LIVE.splice(i,1);continue;}
  const t=(now-L.t0)/1000,act=L.actT&&now-L.actT<900;const mod=L.mod;
  if(mod.kind==="p")pose(mod,2,0,0);else mod.anim(t,act);
  mod.g.rotation.y=(L.opt.ry||0)+(L.opt.spin?Math.sin(t*.8)*.8:0);if(act)mod.g.position.y=Math.abs(Math.sin((now-L.actT)/900*Math.PI))*.25;else mod.g.position.y=0;
  /* parpadeo */
  const bl=(t%3.6)>3.48;mod.eyes.scale.y=bl?.1:1;
  const h=mod.h||1.8,F=Math.max(h,(mod.f||0)*.8);camP.position.set(0,h*.62,F*3.1);camP.lookAt(0,h*.48,0);camP.aspect=1;camP.updateProjectionMatrix();
  SC.add(mod.g);R.render(SC,camP);SC.remove(mod.g);
  const g=L.cv.getContext("2d");g.clearRect(0,0,L.cv.width,L.cv.height);g.drawImage(R.domElement,0,0,L.cv.width,L.cv.height);}
 if(LIVE.length)requestAnimationFrame(tick);else looping=false;}
I.ready=!!R;
try{window.dispatchEvent(new Event("isla3d-ready"));}catch(e){}
