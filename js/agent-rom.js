"use strict";
/* ============ PORTUGUÉS E ITALIANO: piezas comunes ============
   agrTx(): arma las historias en otro idioma con la misma trama y traducción de AGDT (solo se escriben las frases nuevas).
   agrDr(): arma los 9 entrenadores a partir de las listas de cada idioma. Prefijo agr. */
function agrSub(s,map){Object.keys(map).forEach(function(k){s=s.split(k).join(map[k]);});return s;}
/* L = {id:{nm, es?, n:{nodo:[frases…, [opciones]]}, q:[[pregunta,[3 opciones]]…]}} */
function agrTx(pre,L,map){return AGDT.filter(function(s){return L[s.id];}).map(function(s){const x=L[s.id],n={};
 Object.keys(s.n).forEach(function(k){const a=s.n[k],b=x.n[k],m={p:a.p.map(function(p,i){return[b[i],agrSub(p[1],map)];})};if(a.c)m.c=a.c.map(function(c,i){return[b[a.p.length][i],agrSub(c[1],map),c[2]];});if(a.end)m.end=agrSub(a.end,map);n[k]=m;});
 return{id:pre+s.id,lvl:s.lvl,ic:s.ic,nm:x.nm,es:agrSub(s.es,map),n:n,q:x.q};});}
function agrBank(B){const o={};Object.keys(B).forEach(function(k){o[k]=B[k].map(function(x){return{q:x[0],ops:[x[1],x[2],x[3]],a:0,why:x[4]};});});return o;}
/* c = {nouns, artOps, rule, prp, fal, ord, vb, pr, past, num, tips} */
function agrDr(c){
 const N=c.nouns.split("\n").map(function(l){const p=l.split("|"),m=/^(l')(.+)$|^(\S+) (.+)$/.exec(p[0]);return{a:m[1]||m[3],w:m[2]||m[4],es:p[1],ic:p[2],why:p[4]||"",full:p[0]};});
 const V=c.vb.split("\n").map(function(l){const p=l.split("|");return{i:p[0],es:p[1],f:p[2].split(" "),p:p[3]?p[3].split(" "):null,x:p[4]};});
 const O=function(l){return c.ord.filter(function(x){return x[3]===l;});};
 return{
 art:{ic:"🎨",nm:c.artNm,s:"El género no siempre es el del español",tip:c.tips.art,gen:function(){const n=pick(N);return{id:n.w,k:"op",q:n.ic+"  ___ "+n.w,lg:"en",tr:n.es,ops:c.artOps(n),col:1,r:n.a,why:n.why||c.rule(n),full:n.full,es:n.es};}},
 prp:{ic:"🧲",nm:c.prpNm,s:"Preposición y artículo pegados",tip:c.tips.prp,gen:function(){const x=pick(c.prp);return{id:x[0],k:"op",q:x[0],lg:"en",tr:x[4],ops:agdOps(x[1],x[2]),r:x[1],why:x[3],full:x[0].replace("___",x[1]).replace(/' /,"'").replace(/\s*\(.*\)$/,""),es:x[4]};}},
 fal:{ic:"🪤",nm:"Falsos amigos",s:"Se parecen al español, pero engañan",tip:c.tips.fal,gen:function(){const x=pick(c.fal);return{id:x[0],k:"op",q:x[3],lg:"en",say:x[3],tr:"¿Qué quiere decir «"+x[0]+"»?",ops:agdOps(x[1],[x[2]].concat(x[5]),3),r:x[1],why:"«"+x[0]+"» es "+x[1]+", no «"+x[2]+"». "+x[4],full:x[3],es:""};}},
 ord:{ic:"🧩",nm:"Ordena la frase",s:"Arma frases naturales",tip:c.tips.ord,gen:function(l){const o=pick(O(l));return{id:o[0],k:"ord",q:o[1],lg:"es",r:o[0],alt:o[4],why:o[2],full:o[0],es:o[1]};}},
 vrb:{ic:"⚙️",nm:"Verbos en presente",s:"Con los irregulares que más se usan",tip:c.tips.vrb,gen:function(){const v=pick(V),k=rnd(c.pr.length),r=v.f[k];return{id:v.i+k,k:"op",q:c.pr[k]+" ___  ("+v.i+")",lg:"en",tr:v.es,ops:agdOps(r,v.f.concat(c.fake(v,k))),r:r,why:c.vwhy(v,k),full:c.pr[k].split("/")[0]+" "+r,es:""};}},
 pas:{ic:"⏪",nm:c.pasNm,s:c.pasS,tip:c.tips.pas,gen:function(){return c.pas(pick(V.filter(function(v){return v.p;})));}},
 num:{ic:"🔢",nm:"Números de oído",s:"Oye y escoge",tip:c.tips.num,gen:function(l){const n=l===0?11+rnd(89):l===1?21+rnd(379):100+rnd(900);return{id:"n"+n,k:"op",q:"¿Qué número oíste?",lg:"es",say:c.num(n),ops:agdOps(n,[n+10,n>22?n-10:n+20,n+1,n+2,n>899?n-100:n>100?n+100:n+30]),r:n,why:n+" se dice «"+c.num(n)+"».",full:c.num(n),es:""};}},
 dic:{ic:"✍️",nm:"Dictado",s:"Oyes y escribes",tip:c.tips.dic,gen:function(l){const o=pick(O(l));return{id:o[0],k:"wr",q:"Escucha y escribe",lg:"es",say:o[0],r:o[0],why:o[1],full:o[0],es:o[1]};}},
 pal:{ic:"🗃️",nm:"Mis palabras guardadas",s:"Repasa lo que marcaste",tip:"Estas son las palabras que tú guardaste al leer y conversar.",
  gen:function(){const L=agdMine(),v=pick(L),inv=Math.random()<.5;if(inv)return{id:"i"+v.word,k:"op",q:v.es,lg:"es",ops:agdOps(v.word,L.map(function(x){return x.word;}).concat(N.map(function(n){return n.full;}))),r:v.word,why:v.word+" = "+v.es+".",full:v.word,es:v.es};
   return{id:"d"+v.word,k:"op",q:v.word,lg:"en",say:v.word,ops:agdOps(v.es,L.map(function(x){return x.es;}).concat(N.map(function(n){return n.es;}))),r:v.es,why:v.word+" = "+v.es+".",full:v.word,es:v.es};}}};}
function agrNouns(s){return s.split("\n").map(function(l){const p=l.split("|");return[p[0],p[1],p[3]?p[3].split(" "):[]];});}
