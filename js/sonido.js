"use strict";
/* ============ CÓMO SUENA EL INGLÉS (sn / SN) ============
   1) Voz: lo inglés lo dice una voz inglesa aunque la pregunta esté en español (snMix). Antes la voz en español leía «name» como «na-me».
   2) Oído de la app: snOk compara sin regalar letras. Antes «nami» contaba como «name».
   3) «Así suena»: clases cortas de un sonido para primaria. Regla → ¿quién la dijo bien? → dila tú → oye y toca. */

/* ---------- se oye parecido a… (ayuda para un niño que lee en español) ---------- */
const SN_RE={};
("name:néim cake:kéik game:guéim face:féis plane:pléin plate:pléit lake:léik snake:snéik grape:gréip table:téibol baby:béibi day:déi eight:éit train:tréin rain:réin rainy:réini grey:gréi gray:gréi "
+"five:fáiv nine:náin bike:báik kite:káit rice:ráis time:táim smile:smáil smiled:smáild ice:áis like:láik white:uáit write:ráit night:náit eye:ái i:ái my:mái lion:láion sky:skái hi:jái bye:bái fine:fáin tie:tái high:jái light:láit slide:sláid "
+"nose:nóus home:jóum bone:bóun phone:fóun rose:róus stone:stóun rope:róup snow:snóu snowy:snóui cold:kóuld yellow:iélou window:uíndou know:nóu no:nóu hello:jelóu old:óuld boat:bóut coat:kóut go:góu clothes:klóuds notebook:nóutbuk open:óupen "
+"three:zrii green:griin sheep:shiip tree:trii eat:iit tea:tii read:riid sleep:sliip teacher:tíicher cheese:chiis knee:nii seat:siit see:sii he:jii she:shii we:uii me:mii please:pliis meet:miit teeth:tiiz bee:bii feet:fiit sea:sii beach:biich ice-cream:áis-kriim "
+"moon:muun school:skuul food:fuud zoo:suu spoon:spuun boots:buuts blue:bluu shoe:shuu shoes:shuus two:tuu juice:yuus soup:suup you:iú ruler:rúuler music:miúsik do:duu "
+"hat:jat house:jáus hand:jand horse:jors happy:jápi hot:jot hair:jer help:jelp helped:jelpt hungry:jóngri head:jed have:jav his:jis her:jer has:jas "
+"ship:ship fish:fish shirt:shert brush:brosh shell:shel shop:shop "
+"think:zink bath:baz mouth:máuz thumb:zom thank:zank the:de this:dis that:dat they:déi mother:máder father:fáder brother:bráder grandmother:grán-mader grandfather:grán-fader birthday:bérzdei bathroom:bázrum "
+"star:star stop:stop swim:suím spider:spáider story:stóri street:striit "
+"bird:berd girl:guerl skirt:skert first:ferst nurse:ners purple:pérpol thirteen:zértiin "
+"dog:dog cat:kat cow:káu duck:dok bear:ber frog:frog red:red pink:pink black:blak orange:óranch brown:bráun "
+"apple:ápol banana:banána milk:milk bread:bred egg:eg water:uáter chicken:chíken mom:mam mum:mam dad:dad sister:síster grandma:gránma grandpa:gránpa uncle:ónkol aunt:ant cousin:kásin family:fámili friend:frend "
+"foot:fut ear:íer one:uán four:for six:siks seven:séven ten:ten eleven:iléven twelve:tuélv twenty:tuénti good:gud morning:mórning how:jáu are:ar am:am is:is what:uát where:uér who:juu your:ior later:léiter it:it yes:iés sorry:sóri nice:náis to:tu "
+"a:a an:an and:and kid:kid boy:bói play:pléi played:pléid years:íers year:íer big:big ball:bol sun:son sunny:sóni grass:gras love:lov in:in on:on under:ánder at:at of:ov door:dor bed:bed chair:cher kitchen:kíchen "
+"pencil:pénsil eraser:iréiser backpack:bákpak scissors:sísers board:bord glue:gluu run:ran jump:yomp jumped:yompt sing:sing dance:dans cloudy:kláudi windy:uíndi pants:pants dress:dres socks:soks jacket:yáket "
+"can:kan sit:sit down:dáun very:véri van:van favorite:féivorit wanted:uántid walked:uókt walk:uók listen:lísen book:buk car:kar park:park monday:mándei tuesday:tiúsdei wednesday:uénsdei thursday:zérsdei friday:fráidei saturday:sáterdei sunday:sándei"
).split(" ").forEach(function(x){const i=x.indexOf(":");SN_RE[x.slice(0,i)]=x.slice(i+1);});
function snW(s){return String(s||"").toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z' -]/g," ").split(/\s+/).filter(Boolean);}
/* «se oye» de una palabra o frase; vacío si falta alguna palabra (mejor nada que algo inventado). skip = el nombre del niño */
function snSe(t,skip){const w=snW(t);if(!w.length||w.length>8)return"";const o=[];for(let i=0;i<w.length;i++){if(skip&&w[i]===String(skip).toLowerCase()){o.push(skip);continue;}const r=SN_RE[w[i]];if(!r)return"";o.push(r);}return o.join(" ");}
function snSeHTML(t){const s=snSe(t,typeof prof==="function"&&prof()?prof().name:"");return s?'<p class="snse">Se oye: <b>'+esc(s)+'</b></p>':"";}

/* ---------- la voz ---------- */
/* palabras que existen también en español: solas no prueban que algo esté en inglés */
const SN_AMB=/^(a|an|animal|as|bar|base|banana|bus|can|chocolate|color|come|cruel|dance|date|director|doctor|don|van|van|email|en|era|error|es|final|fin|formal|general|grave|he|hotel|idea|imposible|in|internet|km|local|mal|me|metal|musical|more|natural|no|normal|once|on|or|pan|papa|parque|personal|piano|plan|plural|plan|principal|probable|radio|real|red|robot|se|sale|series|sin|sing|social|sol|solo|son|taxi|tan|ten|total|tu|usual|video|web|yo|do|son|so|pie|dime|mayor|once|cable|gas|kilo|case|tropical|central|horrible|terrible|hospital|sofa|tomate|global|mental|vital|ideal|digital|visual|final|virus|cereal|motor|sector|factor|tractor|actor|reactor|vector|tenor|honor|humor|rumor|terror|horror|interior|exterior|inferior|superior|anterior|posterior|menor|pasta|pizza|jazz|rock|pop|fan|club|bingo|cafe|menu|kiwi|panda|gorilla|zebra|koala|puma|camera|opera|drama|agenda|villa|formula|extra|ultra|area|data|media|panorama|propaganda|sonar|dental|legal|moral|oral|rural|mineral|festival|carnival|capital|criminal|cultural|editorial|industrial|material|memorial|national|oriental|postal|regional|tribunal|universal)$/;
function snEsIngles(s){const w=snW(s);if(!w.length||w.length>14)return false;let claro=0;for(let i=0;i<w.length;i++){const k=w[i].replace(/'(s|m|re|ll|ve|d|t)$/,""),en=SN_RE[w[i]]||SN_RE[k]||typeof ENH_DICT!=="undefined"&&Object.prototype.hasOwnProperty.call(ENH_DICT,k)||typeof enhLookup==="function"&&enhLookup(k);if(!en)return false;if(!SN_AMB.test(k))claro++;}return claro>0;}
/* parte un texto en trozos [idioma, texto]. topic = la pregunta es de un tema de inglés: lo que va entre comillas es inglés, salvo en «¿Cómo se dice…?» */
const SN_Q=/["“«‘]([^"”»’]{1,90})["”»’]/g;
function snPartes(t,topic){t=String(t==null?"":t);const o=[],dice=/c[oó]mo se (dice|escribe|llama)[^?]*$/i;let i=0,m;SN_Q.lastIndex=0;
 while((m=SN_Q.exec(t))){const antes=t.slice(0,m.index),en=/[áéíóúñ¿¡]/i.test(m[1])?false:topic?!(dice.test(antes)&&/ingl[eé]s/i.test(t.slice(m.index))&&!snEsIngles(m[1])):snEsIngles(m[1]);if(!en)continue;const a=t.slice(i,m.index).trim();if(/[\wáéíóúñ]/i.test(a))o.push(["es",a]);o.push(["en",m[1]]);i=m.index+m[0].length;}
 const z=t.slice(i).trim();if(/[\wáéíóúñ]/i.test(z))o.push(["es",z]);
 return [].concat.apply([],o.map(function(x){if(x[0]==="en")return[x];if(!/[¿¡áéíóúñ]/i.test(x[1])&&snW(x[1]).length>1&&snEsIngles(x[1]))return[["en",x[1]]];return topic?snSueltas(x[1]):[x];}));}
/* en temas de inglés, palabras inglesas sueltas sin comillas: «¿Qué color es blue?» */
function snSueltas(t){const o=[];String(t).split(/(\s+)/).forEach(function(p){const w=p.toLowerCase().replace(/[^a-záéíóúñ'-]/g,""),en=!!SN_RE[w]&&!SN_AMB.test(w),u=o[o.length-1];if(!w&&u){u[1]+=p;return;}if(u&&u[0]===(en?"en":"es"))u[1]+=p;else o.push([en?"en":"es",p]);});return o.map(function(x){return[x[0],x[1].trim()];}).filter(function(x){return /[a-záéíóúñ0-9]/i.test(x[1]);});}
function snTieneEn(t){return snPartes(t).some(function(x){return x[0]==="en";});}
function snMix(t,topic,cb){if(typeof muted==="function"&&muted()){if(cb)cb();return;}SPEAK_SEQ++;agSay(snPartes(t,topic).map(function(x){return x[0]==="en"?["en",x[1],.72]:x;}),cb||null,{model:1,pitch:1.02});}
/* la pregunta de un reto de inglés: nunca dice la respuesta */
function snPreg(it){snMix(it.q,true);}
function snRespEn(it){return !!(it&&it.word&&it.ops&&String(it.ops[it.a]).toLowerCase()===String(it.word).toLowerCase());}

/* ¿este aparato sabe hablar inglés? Se anota en el perfil para que el panel de padres lo muestre */
function snHayVoz(){return !!pickEnVoice();}
function snAnotaVoz(){if(typeof prof!=="function"||!prof())return;const p=prof();const go=function(){if(prof()!==p)return;const v=snHayVoz()?"si":"no",s=snSt();if(s.vz!==v){s.vz=v;save();}};if(VOICES.length)go();else{loadVoices();setTimeout(function(){loadVoices();go();},1800);}}
function snAviso(){return VOICES.length&&!snHayVoz()?'<div class="agfix"><b>🔇 Este aparato no tiene voz en inglés</b><span>'+(S.geminiKey?'Uso la voz de Gemini, que puede tardar o agotarse. ':'Por ahora imito el sonido con la voz en español, y no es igual. ')+'Pídele a un adulto que la instale: Ajustes → Texto a voz → Inglés (Estados Unidos).</span></div>':"";}

/* ---------- el oído ---------- */
const SN_HOM={name:["names"],nose:["knows"],write:["right","rite"],right:["write"],know:["no"],no:["know"],knee:["nee"],see:["sea","c"],sea:["see","c"],tea:["tee","t"],you:["u"],are:["r"],hi:["high"],bee:["be","b"],be:["bee","b"],i:["eye","aye"],eye:["i","aye"],son:["sun"],meet:["meat"],mom:["mum"],mum:["mom"],grey:["gray"],gray:["grey"],plane:["plain"],one:["won"],two:["to","too"],to:["two","too"],four:["for","fore"],eight:["ate"],their:["there"],there:["their"],here:["hear"],hear:["here"],rain:["reign"],bread:["bred"],blue:["blew"],red:["read"],read:["red","reed"],aunt:["ant"],ant:["aunt"],cheese:["cheeses"],rose:["rows"],road:["rode"],week:["weak"],bear:["bare"],hair:["hare"],flower:["flour"],shoe:["shoo"],shoes:["shoo"],phone:["fone"],ball:["bawl"]};
function snNorm(s){return normSpeech(String(s).replace(/[’`]/g,"'").replace(/\bi'm\b/gi,"i am").replace(/\bit's\b/gi,"it is").replace(/\bwhat's\b/gi,"what is").replace(/\b(\w+)'s\b/g,"$1 is").replace(/'/g,""));}
function snIgual(w,h){return h===w||(SN_HOM[w]||[]).indexOf(h)>=0||typeof HOMOPHONES!=="undefined"&&(HOMOPHONES[w]||[]).indexOf(h)>=0||w.length>=7&&lev(h,w)<=1;}
/* solo las 3 primeras ideas del micrófono: en las últimas ya está adivinando. skip = nombre propio, que el micrófono casi nunca escribe igual */
function snOk(target,alts,skip){const sk=skip?snNorm(skip):"",W=snNorm(target).split(" ").filter(function(w){return w&&w!==sk;});let best=null;
 (alts||[]).slice(0,3).forEach(function(a){const H=snNorm(a).split(" ").filter(Boolean);let i=0;const ok=W.map(function(w){for(let j=i;j<H.length;j++)if(snIgual(w,H[j])){i=j+1;return true;}return false;}),n=ok.filter(Boolean).length;
  if(!best||n>best.n)best={n:n,ok:ok,said:a,words:W};});
 if(!best)return{ok:false,said:"",pct:0,words:W,marks:[]};const pct=W.length?best.n/W.length:0;return{ok:W.length<4?best.n===W.length:pct>=.8,said:best.said,pct:Math.round(pct*100),words:W,marks:best.ok};}

/* por qué suena así: el truco de la palabra */
function snTruco(w){w=snW(w)[0]||"";const s=SN_RE[w]?" Se oye «"+SN_RE[w]+"».":"";
 if(/^kn/.test(w))return "La K de "+w.toUpperCase()+" no se dice."+s;
 if(/^wr/.test(w))return "La W de "+w.toUpperCase()+" no se dice."+s;
 if(/^[a-z]*igh/.test(w)&&w!=="eight")return "La GH no se dice y la I dice «ái»."+s;
 if(/th/.test(w))return "En la TH, saca la puntica de la lengua entre los dientes y sopla."+s;
 if(/^[^aeiou]*a[^aeiouy]e$/.test(w))return "La E del final no se dice: le avisa a la A que diga «éi»."+s;
 if(/^[^aeiou]*i[^aeiouy]e$/.test(w))return "La E del final no se dice: le avisa a la I que diga «ái»."+s;
 if(/^[^aeiou]*o[^aeiouy]e$/.test(w))return "La E del final no se dice: le avisa a la O que diga «óu»."+s;
 if(/ee|ea/.test(w)&&/ii/.test(SN_RE[w]||""))return "EE y EA suenan como una I larga, con sonrisa."+s;
 if(/oo/.test(w)&&/uu/.test(SN_RE[w]||""))return "OO suena como una U larga."+s;
 if(/^h/.test(w)&&/^j/.test(SN_RE[w]||""))return "La H sí suena: es una J muy suavecita."+s;
 if(/^s[ptckmnlw]/.test(w))return "Empieza derecho con la S, como una serpiente. No digas «es…»."+s;
 return s.trim();}

/* ---------- los sonidos ---------- */
/* w: [palabra, significado, dibujo, cómo la lee quien la lee en español]; la 1.ª y la 2.ª son los ejemplos de la regla. hi = letras que mandan, mu = letras mudas */
const SN_U=[
 {id:"ae",ic:"🪄",nm:"La E mágica con A",r:"La E del final no se dice. Es mágica: le avisa a la A que diga su nombre en inglés, «éi».",hi:/a/,mu:/e$/,w:[["name","nombre","📛","na me"],["cake","torta","🎂","ca que"],["game","juego","🎮","ga me"],["face","cara","😀","fa ce"],["snake","serpiente","🐍","esna que"],["plane","avión","✈️","pla ne"],["plate","plato","🍽️","pla te"],["grape","uva","🍇","gra pe"]]},
 {id:"yo",ic:"🙋",nm:"Me presento",fr:1,r:"Ahora úsala en frases. «My name is» se dice de corrido, sin leer la E.",w:[["My name is {N}","Me llamo {N}","📛","mi na me is {N}"],["I am happy","Estoy feliz","😀","i am api"],["I like cake","Me gusta la torta","🎂","i li que ca que"],["Nice to meet you","Mucho gusto","🤝","ni ce to met you"],["What is your name","Cómo te llamas","❓","guat is your na me"],["I am fine","Estoy bien","👍","i am fi ne"]]},
 {id:"ie",ic:"🪁",nm:"La E mágica con I",r:"Otra vez la E del final se queda callada. Ahora la I dice «ái».",hi:/i/,mu:/e$/,w:[["five","cinco","5️⃣","fi ve"],["bike","bicicleta","🚲","bi que"],["nine","nueve","9️⃣","ni ne"],["kite","cometa","🪁","qui te"],["rice","arroz","🍚","ri ce"],["smile","sonrisa","😁","esmi le"],["ice","hielo","🧊","i ce"]]},
 {id:"oe",ic:"👃",nm:"La E mágica con O",r:"Con la E callada al final, la O dice «óu», como si se cerrara la boca de a poquitos.",hi:/o/,mu:/e$/,w:[["nose","nariz","👃","no se"],["home","casa, hogar","🏠","o me"],["bone","hueso","🦴","bo ne"],["phone","teléfono","📱","po ne"],["rose","rosa","🌹","ro se"],["stone","piedra","🪨","esto ne"],["rope","cuerda","🪢","ro pe"]]},
 {id:"ee",ic:"😁",nm:"EE y EA: la I larga",r:"Cuando veas EE o EA, sonríe y di una I larga: «iii».",hi:/ee|ea/,w:[["green","verde","🟢","gre en"],["tree","árbol","🌳","tre e"],["sheep","oveja","🐑","che ep"],["sleep","dormir","😴","esle ep"],["tea","té","🍵","te a"],["cheese","queso","🧀","che ese"],["feet","pies","🦶","fe et"],["teacher","profe","🧑‍🏫","te a cher"]]},
 {id:"h",ic:"💨",nm:"La H que sí suena",r:"En español la H es muda. En inglés suena como una J muy suavecita, como cuando empañas un vidrio.",hi:/^h/,w:[["hat","sombrero","🎩","at"],["house","casa","🏠","o use"],["hand","mano","✋","and"],["horse","caballo","🐴","orse"],["happy","feliz","😀","api"],["hot","caliente","🥵","ot"],["hair","cabello","💇","a ir"]]},
 {id:"oo",ic:"🌙",nm:"OO: la U larga",r:"Dos O juntas suenan como una U larga: «uuu», como un búho.",hi:/oo/,w:[["moon","luna","🌙","mo on"],["zoo","zoológico","🦁","so o"],["school","colegio","🏫","esco ol"],["food","comida","🍲","fo od"],["spoon","cuchara","🥄","espo on"],["boots","botas","🥾","bo ots"]]},
 {id:"s",ic:"🐍",nm:"La S sin «e»",r:"No digas «estar». Empieza derecho con la serpiente: «sss-tar».",hi:/^s[a-z]/,w:[["star","estrella","⭐","estar"],["stop","para, alto","🛑","estop"],["swim","nadar","🏊","esuim"],["school","colegio","🏫","escul"],["snow","nieve","❄️","esnou"],["spider","araña","🕷️","espaider"]]},
 {id:"th",ic:"👅",nm:"La TH",r:"Pon la puntica de la lengua entre los dientes y sopla. No es una T ni una S.",hi:/th/,w:[["three","tres","3️⃣","tri"],["bath","baño","🛁","bat"],["mouth","boca","👄","maut"],["teeth","dientes","🦷","tit"],["thumb","pulgar","👍","tomb"],["birthday","cumpleaños","🥳","birtdai"]]},
 {id:"sh",ic:"🤫",nm:"SH: pide silencio",r:"SH suena como cuando pides silencio: «shhh». No es CH de chocolate.",hi:/sh/,w:[["ship","barco","🚢","chip"],["fish","pez","🐟","fich"],["shoe","zapato","👟","cho e"],["shirt","camisa","👕","chirt"],["sheep","oveja","🐑","chip"],["brush","cepillo","🪥","bruch"]]}
];
function snSt(){const p=prof();if(!p.sn)p.sn={};if(!p.sn.w)p.sn.w={};if(!p.sn.q)p.sn.q={};return p.sn;}
function snNm(t){return String(t).replace(/\{N\}/g,(prof()&&prof().name)||"Alex");}
/* palabras que todavía dice mal: falló la última vez que habló (w: "mal" / "bien") */
function snDebe(p){const w=((p||prof()).sn||{}).w||{};return Object.keys(w).filter(function(k){return w[k].e==="mal";}).sort(function(a,b){return w[a].d<w[b].d?1:-1;});}
function snToca(){const q=snSt().q;return SN_U.find(function(x){return !q[x.id]||(q[x.id].best||0)<75;})||SN_U.slice().sort(function(a,b){return String(q[a.id].d).localeCompare(String(q[b.id].d));})[0];}
let SNX=null;
function screenSonidos(){setTheme("kid");snAnotaVoz();if(typeof stopGames==="function")stopGames();const q=snSt().q,t=snToca(),D=snDebe();
 render(topbar("screenEnglishHub()")+'<div class="kzhd"><span>👂</span><div><b>Así suena</b><small>Primero oye, después habla</small></div></div>'+snAviso()
 +'<button class="kbtn green" onclick="snClase(\''+t.id+'\')">▶ '+t.ic+' '+t.nm+'</button>'
 +(D.length?'<div class="card"><b>Para volver a decir</b><div class="agmarks" style="margin:10px 0 0">'+D.slice(0,8).map(function(w){return '<button onclick="snDi('+agQ(w)+')">'+esc(w)+'</button>';}).join("")+'</div></div>':'')
 +'<div class="aggrid" style="margin-top:12px">'+SN_U.map(function(x){const r=q[x.id];return '<button class="agcard" onclick="snClase(\''+x.id+'\')"><span style="font-size:2rem">'+x.ic+'</span><b>'+x.nm+'</b><span>'+(r?(r.best>=75?"✅ ":"")+r.best+' %':"Nuevo")+'</span></button>';}).join("")+'</div>');}
function snDi(w,r){agSay([["en",w,r||.7]],null,{model:1});}
/* la palabra dibujada: colorea la letra que manda y apaga la muda */
function snPinta(){const cv=document.getElementById("snCv");if(!cv||!SNX)return;const W=cv.clientWidth||320,H=cv.clientHeight||120,k=Math.min(2,window.devicePixelRatio||1),w=cv.dataset.w,se=cv.dataset.s,U=SNX.U;cv.width=W*k;cv.height=H*k;const c=cv.getContext("2d");c.scale(k,k);
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#312E81");g.addColorStop(1,"#7C3AED");c.fillStyle=g;c.fillRect(0,0,W,H);c.textBaseline="middle";c.textAlign="center";
 const fr=/\s/.test(w);let f=fr?30:58;c.font='700 '+f+'px Fredoka,Nunito,sans-serif';while(c.measureText(w).width>W-36&&f>15){f-=2;c.font='700 '+f+'px Fredoka,Nunito,sans-serif';}
 const y=se?H*.4:H/2,mu=!fr&&U.mu&&w.match(U.mu),hi=!fr&&U.hi&&w.match(U.hi);let x=W/2-c.measureText(w).width/2;c.textAlign="left";
 for(let i=0;i<w.length;i++){const m=mu&&i>=mu.index&&i<mu.index+mu[0].length,h=hi&&i>=hi.index&&i<hi.index+hi[0].length,a=c.measureText(w[i]).width;c.fillStyle=m?"rgba(255,255,255,.3)":h?"#FDE047":"#fff";c.fillText(w[i],x,y);if(m){c.font='20px sans-serif';c.fillText("🤫",x+a/2-11,y-f*.62);c.font='700 '+f+'px Fredoka,Nunito,sans-serif';}x+=a;}
 if(se){c.textAlign="center";c.fillStyle="#C4B5FD";let z=22;c.font='600 '+z+'px Fredoka,Nunito,sans-serif';while(c.measureText("se oye: "+se).width>W-30&&z>12){z--;c.font='600 '+z+'px Fredoka,Nunito,sans-serif';}c.fillText("se oye: "+se,W/2,H*.8);}}
function snCv(w,se){return '<canvas id="snCv" class="sncv" role="img" aria-label="'+esc(w+(se?". Se oye: "+se:""))+'" data-w="'+esc(w)+'" data-s="'+esc(se||"")+'"></canvas>';}
function snVer(h,paso){render(topbar("snSalir()")+'<div class="progressdots">'+dots(SNX.P.length+1,paso)+'</div>'+h);requestAnimationFrame(snPinta);}
function snSalir(){const k=SNX&&SNX.kz;agMicStop();agHush();SNX=null;if(k)screenKidMap();else screenSonidos();}
/* una sesión: regla, 3 de «¿quién la dijo bien?», 4 de hablar y 3 de «oye y toca» */
function snClase(id,kz){const U=SN_U.find(function(x){return x.id===id;})||snToca();if(typeof stopGames==="function")stopGames();setTheme("kid");snAnotaVoz();
 const L=U.w.map(function(x){return{w:snNm(x[0]),es:snNm(x[1]),ic:x[2],mal:snNm(x[3])};}),s=shuffled(L),debe=snDebe().filter(function(w){return !L.some(function(x){return x.w===w;});}).slice(0,1).map(function(w){let r=null;SN_U.forEach(function(q){q.w.forEach(function(x){if(snNm(x[0])===w)r={w:w,es:snNm(x[1]),ic:x[2],mal:snNm(x[3]),rep:1};});});return r;}).filter(Boolean),P=[];
 s.slice(0,3).forEach(function(x){P.push({k:"oido",x:x});});[L[0]].concat(shuffled(L.slice(1)).slice(0,3-debe.length),debe).forEach(function(x){P.push({k:"boca",x:x});});if(!U.fr)shuffled(L).slice(0,3).forEach(function(x){P.push({k:"toca",x:x});});
 SNX={U:U,L:L,P:P,i:0,ok:0,n:0,hb:0,hn:0,t0:Date.now(),kz:!!kz};
 const a=L[0],b=L[1];snVer('<div class="card" style="text-align:center"><h2 style="margin-bottom:8px">'+U.ic+' '+U.nm+'</h2>'+snCv(a.w,snSe(a.w,prof().name))+'<p style="font-size:1.08rem;line-height:1.5;margin:12px 0">'+esc(U.r)+'</p><div class="agtools"><button onclick="snRegla()">🔊 Oír otra vez</button><button onclick="snDi(SNX.L[0].w,.5)">🐢 Lento</button></div></div>'+snAviso()+'<button class="kbtn green" onclick="snPaso()">Ya entendí, ¡a jugar!</button>',0);
 SNX.reg=[["es",U.r],["en",a.w,.65],["en",b.w,.65]];snRegla();}
function snRegla(){agSay(SNX.reg,null,{model:1,pitch:1.02});}
function snPaso(){const X=SNX,q=X.P[X.i];agMicStop();agHush();if(!q)return snFin();q.tr=0;q.done=false;X.lock=false;const x=q.x,se=snSe(x.w,prof().name);
 if(q.k==="oido"){q.bien=rnd(2);q.oy={};snVer('<h2 class="center" style="margin-bottom:8px">¿Quién la dijo bien?</h2>'+snCv(x.w,"")+'<p class="center" style="margin:10px 0">'+x.ic+' '+esc(x.es)+'. Oye a los dos.</p><div class="agpair">'+[0,1].map(function(k){return '<button id="snr'+k+'" onclick="snOye('+k+')"><b style="font-size:2.4rem">'+["🤖","👽"][k]+'</b><small>🔊 Oír</small></button>';}).join("")+'</div><div class="agpair" style="margin-top:8px">'+[0,1].map(function(k){return '<button id="sne'+k+'" disabled onclick="snElige('+k+')"><b>Este</b></button>';}).join("")+'</div><div id="snFb"></div>',X.i+1);}
 else if(q.k==="boca"){snVer('<h2 class="center" style="margin-bottom:8px">'+(x.rep?"Esta quedó pendiente":"Ahora tú")+'</h2>'+snCv(x.w,se)+'<p class="center" style="margin:10px 0">'+x.ic+' '+esc(x.es)+'</p><div class="agtools"><button onclick="snDi(SNX.P[SNX.i].x.w,.75)">🔊 Oír</button><button onclick="snDi(SNX.P[SNX.i].x.w,.45)">🐢 Lento</button></div><div id="snFb"></div><div id="snCtl"></div>',X.i+1);snCtl();setTimeout(function(){if(SNX===X&&X.P[X.i]===q)snDi(x.w,.7);},350);}
 else{const o=shuffled([x].concat(shuffled(X.L.filter(function(y){return y.w!==x.w&&y.ic!==x.ic;})).slice(0,2)));q.o=o;snVer('<h2 class="center" style="margin-bottom:10px">Oye y toca el dibujo</h2><button class="speaker" onclick="snDi(SNX.P[SNX.i].x.w,.7)"><span class="ic">🔊</span> Oír otra vez</button><div class="snops">'+o.map(function(y,k){return '<button id="snt'+k+'" aria-label="'+esc(y.es)+'" onclick="snToque('+k+')">'+y.ic+'</button>';}).join("")+'</div><div id="snFb"></div>',X.i+1);setTimeout(function(){if(SNX===X&&X.P[X.i]===q)snDi(x.w,.7);},350);}}
function snOye(k){const q=SNX.P[SNX.i];if(q.k!=="oido")return;const b=document.getElementById("snr"+k);if(b)b.classList.add("on");const fin=function(){if(!SNX||SNX.P[SNX.i]!==q)return;if(b)b.classList.remove("on");q.oy[k]=1;if(q.oy[0]&&q.oy[1]&&!SNX.lock)[0,1].forEach(function(j){const e=document.getElementById("sne"+j);if(e)e.disabled=false;});};
 /* el que la dice mal usa la voz en español y lee letra por letra */
 agSay([k===q.bien?["en",q.x.w,.7]:["es",q.x.mal]],fin,{model:1,pitch:k?1.35:.9});}
function snElige(k){const X=SNX,q=X.P[X.i];if(X.lock)return;X.lock=true;const ok=k===q.bien;X.n++;if(ok){X.ok++;sOK();}else sNO();recordAnswer("Pronunciación",ok,10);[0,1].forEach(function(j){const e=document.getElementById("sne"+j);if(e){e.disabled=true;if(j===q.bien)e.classList.add("ok");else if(j===k)e.classList.add("no");}});
 snSigue((ok?"✅ ¡Buen oído! ":"👂 Era el otro. ")+(snTruco(q.x.w)||"Se oye «"+snSe(q.x.w,prof().name)+"»."),[["en",q.x.w,.6]]);}
function snToque(k){const X=SNX,q=X.P[X.i];if(X.lock)return;X.lock=true;const ok=q.o[k]===q.x;X.n++;if(ok){X.ok++;sOK();}else sNO();recordAnswer("Inglés",ok,8);const g=document.getElementById("snt"+q.o.indexOf(q.x)),b=document.getElementById("snt"+k);if(g)g.classList.add("ok");if(!ok&&b)b.classList.add("no");
 snSigue((ok?"✅ ":"Era ")+q.x.ic+" "+q.x.w+": "+q.x.es+".",ok?[]:[["en",q.x.w,.6]]);}
function snSigue(t,say){const X=SNX,e=document.getElementById("snFb");if(e){e.innerHTML='<div class="agsay ok" style="margin-top:12px">'+esc(t)+'</div><button class="kbtn green" onclick="snMas()">Seguir →</button>';e.scrollIntoView({block:"nearest",behavior:"smooth"});}if(say.length)agSay(say,null,{model:1});}
function snMas(){if(!SNX)return;SNX.i++;snPaso();}
function snCtl(){const e=document.getElementById("snCtl"),q=SNX&&SNX.P[SNX.i];if(!e||!q)return;
 e.innerHTML=q.done?'<button class="kbtn green" onclick="snMas()">Seguir →</button>':micAvailable()?'<button class="agmic" id="agMic" onclick="snMic()"><span>🎤</span> '+(q.tr?"Otra vez":"¡Mi turno!")+'</button><div class="agtools"><button onclick="snSinMic()">No puedo hablar ahora</button></div>':'<p class="agnote">Este navegador no me deja oírte. Oye la palabra y repítela tres veces en voz alta.</p><button class="kbtn green" onclick="snSinMic()">Ya la dije tres veces</button>';}
function snSinMic(){const q=SNX.P[SNX.i];if(!q||q.done)return;q.done=true;snMas();}
function snMic(){const q=SNX.P[SNX.i];if(!q||q.done)return;agListen("en-US",function(a){if(SNX&&SNX.P[SNX.i]===q)snOyo(a);},function(w){if(!SNX||SNX.P[SNX.i]!==q)return;snCtl();const e=document.getElementById("snFb");if(w!=="stop"&&e)e.innerHTML='<p class="agnote">'+agMicMsg(w)+'</p>';});const b=document.getElementById("agMic");if(b&&AGM.on){b.classList.add("on");b.innerHTML="<span>🔴</span> Te escucho…";}}
function snOyo(alts){const X=SNX,q=X.P[X.i],x=q.x,r=snOk(x.w,alts,prof().name),e=document.getElementById("snFb");q.tr++;
 const cierra=function(ok){q.done=true;X.n++;X.hn++;if(ok){X.ok++;X.hb++;}recordAnswer("Pronunciación",ok,15);const w=snSt().w,o=w[x.w]||{n:0};w[x.w]={n:(o.n||0)+1,e:ok?"bien":"mal",d:todayStr()};save();snCtl();};
 if(r.ok){sOK();confetti(8);if(e)e.innerHTML='<div class="agsay ok">✅ ¡Así se dice! '+esc(x.w)+'</div>';return cierra(true);}
 sNO();const mal=r.words.filter(function(w,i){return !r.marks[i];}),t=snTruco(mal[0]||x.w)||"Oye otra vez y copia el sonido.";
 if(e)e.innerHTML='<div class="agfix"><b>Entendí: «'+esc(r.said||"…")+'»</b><span>'+esc(t)+'</span></div>';
 if(q.tr>=3){cierra(false);if(e)e.innerHTML+='<p class="agnote">Esta es difícil. La guardo para practicarla otro día.</p>';agSay([["en",x.w,.5]],null,{model:1});}
 else{snCtl();agSay([["es",t],["en",x.w,.5]],null,{model:1,pitch:1.02});}}
function snFin(){const X=SNX,p=prof(),pct=X.n?Math.round(X.ok/X.n*100):100,q=snSt().q,r=q[X.U.id]||{n:0,best:0};
 /* sin haber hablado no se da por aprendido */
 const v=X.hn||!micAvailable()?pct:Math.min(pct,70);q[X.U.id]={n:(r.n||0)+1,best:Math.max(r.best||0,v),d:todayStr()};p.coins+=6+X.ok;p.xp+=15;save();if(typeof kzHit==="function")kzHit("en",X.ok,X.n,Date.now()-X.t0);
 const D=X.P.filter(function(z){return z.k==="boca"&&(snSt().w[z.x.w]||{}).e==="mal";}).map(function(z){return z.x.w;}),U=X.U;SNX=null;agHush();if(pct>=70){sWIN();confetti(20);}
 render(topbar("screenSonidos()")+'<div class="card endcard"><div class="big">'+U.ic+'</div><h2>'+pct+' %</h2><p style="margin-bottom:12px">'+(D.length?"Para seguir practicando: <b>"+D.map(esc).join(", ")+"</b>.":X.hn?"¡Se te entendió todo!":"Muy bien. Otro día la dices en voz alta con el micrófono.")+'</p>'+(typeof kzEndHTML==="function"?kzEndHTML():"")+'<button class="kbtn white" onclick="snClase(\''+U.id+'\')">Otra vez</button><button class="kbtn white" onclick="screenSonidos()">Otros sonidos</button></div>');}
