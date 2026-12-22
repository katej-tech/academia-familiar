"use strict";
/* ============ UNIR EL AVANCE DE VARIOS APARATOS ============
   Cada aparato recuerda la última copia que vio en la nube («base»). Con ella se sabe quién cambió qué:
   si solo cambió uno, vale ese; si cambiaron los dos, se combinan sin perder avance. A la nube sube solo lo que cambió aquí. */
function fuObj(x){return !!x&&typeof x==="object"&&!Array.isArray(x);}
/* texto con las claves en orden: Firestore las devuelve en otro orden */
function fuKey(x){return JSON.stringify(x,function(_,v){if(!fuObj(v))return v;const o={};Object.keys(v).sort().forEach(function(k){o[k]=v[k];});return o;});}
function fuSame(a,b){if(a===b)return true;if(!a||!b||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a)){if(a.length!==b.length)return false;for(let i=0;i<a.length;i++)if(!fuSame(a[i],b[i]))return false;return true;}
 let n=0;for(const k in a){if(a[k]===undefined)continue;n++;if(!fuSame(a[k],b[k]))return false;}for(const k in b)if(b[k]!==undefined)n--;return n===0;}
/* números que no son avance: vale el del aparato usado más recientemente. En los demás gana el mayor */
const FU_LAST={streak:1,autoLevel:1,age:1,grado:1,grAp:1,grade:1,g:1,view:1,off:1,wz:1,wiz:1};
/* puntos y conteos: si los dos aparatos sumaron, se suma lo de los dos. Solo cuando es seguro que la base está al día (fuSure); si no, el mayor */
const FU_SUM={xp:1,coins:1,ex:1,ok:1,sec:1,active:1,games:1,attempts:1,correct:1};let FU_ADD=false;
/* esto nunca baja ni se quita: aunque otro aparato lo haya pisado con una copia vieja, se recupera */
const FU_UP={xp:1,ex:1,ok:1,sec:1,active:1,games:1,attempts:1,correct:1,best:1},FU_GROW={critters:1,missions:1,ex:1,sim:1,owned:1,legendaries:1};
/* cada envío lleva p.sy[aparato]=número de envío. Si la nube tiene uno más nuevo que la base, ese envío llegó pero aquí no se alcanzó a anotar */
function fuDev(){let d="";try{d=localStorage.getItem("afDev")||"";if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem("afDev",d);}}catch(e){}return d||"x";}
function fuSure(b,c){const d=fuDev();return !!b&&!!c&&((b.sy||{})[d]||0)===((c.sy||{})[d]||0);}
/* b = base, l = este aparato, c = nube, w = "l" o "c": el más reciente */
function fuMerge(b,l,c,w,k){
 if(l===undefined)return c;if(c===undefined)return l;if(fuSame(l,c))return l;
 if(Array.isArray(l)&&Array.isArray(c)&&FU_GROW[k])return fuList(null,l,c,w==="l"?l:c,w==="l"?c:l);
 if(b!==undefined&&!(fuObj(l)&&fuObj(c))){if(typeof l==="number"&&typeof c==="number"&&FU_UP[k]&&c<=b)return Math.max(l,c);if(fuSame(l,b))return c;if(fuSame(c,b))return l;}
 const y=w==="l"?l:c,z=w==="l"?c:l;
 if(typeof l==="number"&&typeof c==="number")return FU_LAST[k]?y:FU_ADD&&FU_SUM[k]&&(b===undefined||typeof b==="number")?Math.max(0,l+c-(b||0)):Math.max(l,c);
 if(Array.isArray(l)&&Array.isArray(c))return fuList(Array.isArray(b)?b:null,l,c,y,z);
 if(!fuObj(l)||!fuObj(c))return y;
 /* un tema del programa (con hora de su última práctica) no se mezcla por pedazos: vale el más reciente, con los mejores conteos */
 if(typeof l.u==="number"&&typeof c.u==="number"){if(b!==undefined&&fuSame(l,b))return c;if(b!==undefined&&fuSame(c,b))return l;const t=l.u===c.u?y:l.u>c.u?l:c,s=t===l?c:l,r=Object.assign({},s,t);["n","ok","best"].forEach(function(q){if(typeof l[q]==="number"&&typeof c[q]==="number")r[q]=Math.max(l[q],c[q]);});return r;}
 const o={},B=fuObj(b)?b:{};Object.keys(c).concat(Object.keys(l)).forEach(function(q){if(!(q in o))o[q]=fuMerge(B[q],l[q],c[q],w,q);});return o;}
/* listas de nombres o de fichas: se suman las de los dos; lo que un aparato quitó, queda quitado. Otras (rachas de 1 y 0): la más reciente */
function fuList(b,l,c,y,z){const all=y.concat(z);if(!all.length||all.some(function(x){return !(typeof x==="string"||fuObj(x));}))return y;
 /* nombres sueltos: pueden venir repetidos (dos ranas son dos ranas); de cada uno queda la cantidad mayor */
 if(all.every(function(x){return typeof x==="string";})){const n=function(L,s){return L.filter(function(x){return x===s;}).length;},out=y.slice();z.forEach(function(s,i){if(z.indexOf(s)!==i)return;if(b&&n(b,s)&&!(n(l,s)&&n(c,s)))return;for(let k=n(y,s);k<n(z,s);k++)out.push(s);});return b?out.filter(function(s){return !n(b,s)||n(l,s)&&n(c,s);}):out;}
 const id=function(x){return typeof x==="string"?x:x.id!=null?"i"+x.id:x.k!=null?"k"+x.k:x.q!=null?"q"+x.q:fuKey(x);},set=function(L){const o={};L.forEach(function(x){o[id(x)]=1;});return o;},hl=set(l),hc=set(c),hb=set(b||[]),out=[],ya={};
 all.forEach(function(x){const i=id(x);if(ya[i]||hb[i]&&!(hl[i]&&hc[i]))return;ya[i]=1;out.push(x);});
 if(out.length>1&&out.every(function(x){return fuObj(x)&&typeof x.d==="string";})){const up=y.length<2||y[0].d<=y[y.length-1].d;out.sort(function(p,q){return p.d===q.d?0:(p.d<q.d)===up?-1:1;});}
 return out;}
/* solo lo que cambió respecto a la base. Lo borrado por dentro no se borra en la nube (así era antes); null = no hay cambios */
function fuDiff(b,l){if(l===undefined||b===l)return undefined;if(!fuObj(l)||!fuObj(b))return fuSame(b,l)?undefined: fuNest(l)?undefined:l;
 const o={};let n=0;Object.keys(l).forEach(function(k){if(!k||/^__.*__$/.test(k))return;const d=fuDiff(b[k],l[k]);if(d!==undefined){o[k]=d;n++;}});return n?o:undefined;}
/* Firestore rechaza TODO el envío si trae una lista dentro de otra: ese dato se deja solo en el aparato */
function fuNest(x,inA){if(Array.isArray(x))return !!inA||x.some(function(v){return fuNest(v,true);});return fuObj(x)&&Object.keys(x).some(function(k){return fuNest(x[k],false);});}
function fuClean(x){if(!fuObj(x))return x;const o={};Object.keys(x).forEach(function(k){if(!k||/^__.*__$/.test(k))return;const v=x[k];if(Array.isArray(v)?fuNest(v):false)return;o[k]=fuClean(v);});return o;}

/* ---------- la cuenta de la familia ---------- */
/* cosas propias de cada aparato o que solo maneja la nube */
const FU_SKIP={profiles:1,updatedAt:1,owner:1,hasAccount:1,memberIndex:1,memberAuth:1,role:1,childProfile:1,gone:1};
/* L = este aparato, C = nube, B = base (null la primera vez: entonces lo que está como vino de fábrica cuenta como «sin cambios» y manda la nube). Devuelve el estado unido */
function fuFamily(B,L,C,uid,D){const first=!B;B=B||D||{};const out={},ajeno=L.owner?L.owner!==uid:L.role==="child"||!!L.childProfile;
 if(ajeno)L={hasAccount:L.hasAccount}; /* lo que hay aquí es de otra cuenta: no se mezcla */
 Object.keys(C).concat(Object.keys(L)).forEach(function(k){if(!FU_SKIP[k]&&!(k in out))out[k]=fuMerge(B[k],L[k],C[k],first&&k!=="geminiKey"?"c":"l",k);});
 const P={},bp=B.profiles||{},lp=L.profiles||{},cp=C.profiles||{},mi=C.memberIndex||{},gone=Object.assign({},C.gone,L.gone);
 Object.keys(cp).concat(Object.keys(lp)).forEach(function(id){if(id in P||gone[id]||mi[id]&&!cp[id])return;const l=lp[id],c=cp[id];FU_ADD=!first&&fuSure(bp[id],c);P[id]=fuMerge(bp[id],l,c,l&&c&&(l.seenAt||0)>=(c.seenAt||0)?"l":"c",id);});FU_ADD=false;
 out.profiles=P;if(Object.keys(gone).length)out.gone=gone;["memberIndex","memberAuth"].forEach(function(k){if(C[k])out[k]=C[k];});
 out.role=ajeno?"parent":L.role;out.childProfile=null;out.hasAccount=true;out.owner=uid;return out;}
/* lo que hay que subir: null si no hay nada. del = marca de borrado de Firestore */
function fuUpload(B,L,del){const d={};let n=0;Object.keys(L).forEach(function(k){if(FU_SKIP[k])return;const x=fuDiff(B[k],L[k]);if(x!==undefined){d[k]=x;n++;}});
 const P={},bp=B.profiles||{},gb=B.gone||{},gl=L.gone||{};Object.keys(L.profiles||{}).forEach(function(id){if(gl[id])return;const x=fuDiff(bp[id],L.profiles[id]);if(x!==undefined)P[id]=x;});
 Object.keys(gl).forEach(function(id){if(!gb[id]){(d.gone=d.gone||{})[id]=gl[id];n++;if(bp[id])P[id]=del;}});
 if(Object.keys(P).length){d.profiles=P;n++;}return n?d:null;}
