"use strict";
/* ============ ALEMÁN: diccionario tocable + entrenadores ============
   agdLook(palabra) → {base, es, art, note} · agdCard(palabra) tarjeta con el color del artículo
   Entrenadores AGD_DR (der/die/das, casos, orden, verbos, Perfekt, números, dictado, mis palabras): 10 preguntas,
   explicación en cada error y las falladas vuelven al final. Estado: prof().agDe.dr[k] = mejor %. Prefijo agd. */

/* sustantivos: artículo palabra|español con artículo|emoji|plural y otras formas */
const AGD_NS=`der Tisch|la mesa|🪑|tische tischen
der Stuhl|la silla|🪑|stühle
der Hund|el perro|🐕|hunde hunden
der Apfel|la manzana|🍎|äpfel äpfeln
der Kaffee|el café|☕|
der Tee|el té|🍵|
der Zug|el tren|🚆|züge
der Bus|el bus|🚌|busse
der Schlüssel|la llave|🔑|schlüsseln
der Bruder|el hermano|👦|brüder brüdern
der Vater|el papá|👨|väter vaters
der Sohn|el hijo|👦|söhne sohnes
der Mann|el hombre / el esposo|👨|männer
der Koffer|la maleta|🧳|
der Garten|el jardín|🌳|gärten
der Park|el parque|🌳|parks
der Brief|la carta|✉️|briefe
der Löffel|la cuchara|🥄|
der Teller|el plato|🍽️|
der Käse|el queso|🧀|
der Kuchen|la torta|🍰|
der Salat|la ensalada|🥗|
der Saft|el jugo|🧃|säfte
der Regen|la lluvia|🌧️|
der Schirm|el paraguas|☂️|schirme
der Bahnhof|la estación de tren|🚉|bahnhöfe
der Vogel|el pájaro|🐦|vögel
der Freund|el amigo|🧑‍🤝‍🧑|freunde freunden
der Kühlschrank|la nevera|🧊|
der Computer|el computador|💻|
der Tag|el día|📅|tage tagen
der Abend|la noche (hasta las 10)|🌆|abende
der Morgen|la mañana (temprano)|🌅|
die Lampe|la lámpara|💡|lampen
die Tasche|el bolso|👜|taschen
die Tür|la puerta|🚪|türen
die Katze|la gata|🐈|katzen
die Mutter|la mamá|👩|mütter
die Schwester|la hermana|👧|schwestern
die Tochter|la hija|👧|töchter
die Frau|la mujer / la señora|👩|frauen
die Milch|la leche|🥛|
die Suppe|la sopa|🍲|suppen
die Uhr|el reloj / la hora|⌚|uhren
die Blume|la flor|🌷|blumen
die Stadt|la ciudad|🏙️|städte
die Straße|la calle|🛣️|straßen
die Wohnung|el apartamento|🏢|wohnungen
die Zeitung|el periódico|📰|zeitungen
die Rechnung|la cuenta|🧾|rechnungen
die Jacke|la chaqueta|🧥|jacken
die Schule|la escuela|🏫|schulen
die Küche|la cocina|🍳|küchen
die Sonne|el sol|☀️|
die Arbeit|el trabajo|💼|arbeiten
die Karte|la tarjeta / el mapa|💳|karten
die Freundin|la amiga|👩|freundinnen
die Lehrerin|la profesora|👩‍🏫|lehrerinnen
die Fahrkarte|el tiquete|🎫|fahrkarten
die Freiheit|la libertad|🕊️|
die Möglichkeit|la posibilidad|✨|möglichkeiten
die Nachricht|el mensaje|✉️|nachrichten
das Haus|la casa|🏠|häuser hause
das Buch|el libro|📖|bücher büchern
das Auto|el carro|🚗|autos
das Kind|el niño / la niña|🧒|kinder kindern
das Fahrrad|la bicicleta|🚲|fahrräder
das Brot|el pan|🍞|brote
das Ei|el huevo|🥚|eier
das Wasser|el agua|💧|
das Bett|la cama|🛏️|betten
das Fenster|la ventana|🪟|
das Zimmer|la habitación|🛏️|zimmern
das Handy|el celular|📱|handys
das Sofa|el sofá|🛋️|sofas
das Bild|la imagen / el cuadro|🖼️|bilder
das Messer|el cuchillo|🔪|
das Glas|el vaso / el vidrio|🥛|gläser
das Mädchen|la niña|👧|
das Brötchen|el panecillo|🥖|
das Meer|el mar|🌊|
das Kino|el cine|🎬|
das Geld|la plata / el dinero|💶|
das Foto|la foto|📷|fotos
das Geschenk|el regalo|🎁|geschenke
das Wetter|el clima|🌤️|
das Hemd|la camisa|👔|hemden
das Museum|el museo|🏛️|museen`;
/* otros sustantivos solo para el diccionario */
const AGD_N2=`die Angst|el miedo|ängste
die Antwort|la respuesta|antworten
die Anzeige|el anuncio|
das Badezimmer|el baño|
die Bank|la banca / el banco|
der Bahnhof|la estación|
der Boden|el piso / el suelo|
das Büro|la oficina|büros
das Café|la cafetería|
die Dame|la señora / la dama|
die Daten|los datos|
der Dank|las gracias|
das Deutsch|el idioma alemán|
der Deutschkurs|el curso de alemán|
die Erfahrung|la experiencia|erfahrungen
der Euro|el euro|
der Fahrer|el conductor|
die Fahrt|el viaje / el trayecto|
die Familie|la familia|familien
der Fehler|el error|fehlern
das Fieber|la fiebre|
die Firma|la empresa|firmen
die Frage|la pregunta (ich frage = yo pregunto)|fragen
das Frühstück|el desayuno|
der Geburtstag|el cumpleaños|
das Gehirn|el cerebro|
das Gemüse|la verdura|
das Geräusch|el ruido|
die Geschichte|la historia|geschichten
die Geschwister|los hermanos y hermanas|
das Gespräch|la conversación|gespräche
das Gleis|la vía / el andén|
der Griff|la manija|
der Großvater|el abuelo|
der Hals|la garganta / el cuello|
das Haustier|la mascota|haustiere
die Heizung|la calefacción|
die Hilfe|la ayuda|
der Hunger|el hambre|
die Idee|la idea|ideen
das Jahr|el año|jahre jahren
der Keller|el sótano|
das Kilo|el kilo|
die Klasse|la clase|
der Kollege|el colega|kollegen
die Kopfschmerzen|el dolor de cabeza|
die Kultur|la cultura|
das Land|el campo / el país|länder
das Leben|la vida|
das Licht|la luz|
die Liste|la lista|
das Medikament|el medicamento|medikamente
die Meinung|la opinión|
der Mensch|la persona / el ser humano|menschen
die Miete|el arriendo|mieten
die Minute|el minuto|minuten
die Mitte|la mitad / el centro|
der Mittwoch|el miércoles|
der Montag|el lunes|
der Freitag|el viernes|
der Samstag|el sábado|
der Sonntag|el domingo|
die Musik|la música|
der Nachbar|el vecino|nachbarn
die Nachbarin|la vecina|
die Nacht|la noche (tarde)|
der Name|el nombre|
die Nummer|el número|nummern
die Ordnung|el orden (in Ordnung = está bien)|
die Pause|el descanso|pausen
die Person|la persona|personen
die Pizza|la pizza|pizzen
der Platz|el puesto / la plaza|
der Polizist|el policía|
das Problem|el problema|probleme
das Prozent|el por ciento|
der Rabatt|el descuento|
die Reise|el viaje (ich reise = yo viajo)|
die Rezeption|la recepción|
der Schaffner|el revisor del tren|
der Schmerz|el dolor|schmerzen
das Schloss|la cerradura / el castillo (schloss, verbo = cerró)|
die Schrift|la letra / la escritura|
der Sitz|el asiento|
der Sommer|el verano|
der Spaß|la diversión|
der Spaziergang|la caminata|
das Spanisch|el idioma español|
die Sprache|el idioma|sprachen
der Stadtrand|las afueras de la ciudad|
die Stärke|la fortaleza|stärken
der Strand|la playa|
der Stress|el estrés|
das Stück|el pedazo|
die Stunde|la hora (60 minutos)|stunden
die Tablette|la pastilla|
das Taxi|el taxi|
das Team|el equipo|
der Techniker|el técnico|
das Ticket|el tiquete|
das Tuch|el trapo / el pañuelo|
die Tüte|la bolsa (de compras)|
die Uhrzeit|la hora del reloj|
die Überraschung|la sorpresa|
der Vormittag|la mañana (9 a 12)|
der Nachmittag|la tarde|
der Wein|el vino|
die Welt|el mundo|
die Wirklichkeit|la realidad|
die Woche|la semana|wochen
das Wochenende|el fin de semana|
das Wohnzimmer|la sala|
das Wort|la palabra|wörter
die Zeile|la línea / el renglón|zeilen
die Zeit|el tiempo|
der Zettel|la nota / el papelito|
der Zucker|el azúcar|
die Kirche|la iglesia|
die Kirsche|la cereza|
der Chef|el jefe|
der Termin|la cita|
das Restaurant|el restaurante|
das Internet|el internet|
der Film|la película|filme
das Fußball|el fútbol|
die Gitarre|la guitarra|
der Gruß|el saludo|grüße
der Arzt|el médico|
der Kurs|el curso|`;
/* el resto: base|español|formas */
const AGD_W=`sein|ser / estar|bin bist ist sind seid war warst waren wäre gewesen
haben|tener / haber|habe hast hat habt hatte hatten hätte hättest gehabt
werden|volverse / (futuro y pasiva)|wird wirst werde wurde geworden
würden|(condicional) -ría|würde würdest
können|poder / saber hacer|kann kannst könnte könnten konnte
müssen|tener que|muss musst musste
möchten|querer (cortés): quisiera|möchte möchtest
wollen|querer|will willst wollte
sollen|deber (consejo o encargo)|soll sollst sollte solltest
lassen|dejar / mandar a hacer|lässt lasse
heißen|llamarse|heiße heißt
kommen|venir|komm komme kommst kommt kam gekommen
wohnen|vivir (en un lugar)|wohne wohnst wohnt
sprechen|hablar|spreche sprichst spricht gesprochen
lernen|aprender / estudiar|lerne lernst lernt gelernt
trinken|tomar / beber|trinke trinkt getrunken
essen|comer|esse isst gegessen
schmecken|saber (sabor)|schmeckt schmecke
machen|hacer|mache machst macht gemacht
zahlen|pagar|zahle zahlt
suchen|buscar|suche sucht gesucht
finden|encontrar / parecerle a uno|finde findet gefunden
brauchen|necesitar|brauche braucht
helfen|ayudar (+ dativo)|hilft helfe geholfen
gehen|ir (a pie)|gehe gehst geht ging gegangen
fahren|ir en vehículo / viajar|fahre fährst fährt fuhr gefahren
kochen|cocinar|koche kocht gekocht
klingen|sonar|klingt
aufstehen|levantarse (se separa: ich stehe auf)|aufgestanden
stehen|estar de pie / estar escrito|stehe stehst steht stand
arbeiten|trabajar|arbeite arbeitet gearbeitet
fehlen|hacer falta / faltar|fehlt fehlte
tun|hacer|tut
nehmen|tomar / coger|nehme nimmt genommen
bleiben|quedarse|bleibe bleibt geblieben
dauern|durar|dauert
umsteigen|hacer transbordo|
interessieren|interesar|interessiere
lesen|leer|lese liest gelesen
geben|dar (es gibt = hay)|gibt gab gebe gegeben
sehen|ver|sehe sieht gesehen
passen|quedar bien / servir|passt
besuchen|visitar|besucht
schlafen|dormir|schlafe schläft geschlafen
erzählen|contar|erzähle erzählte
weiterentwickeln|seguir desarrollándose|
gefallen|gustar|gefällt
planen|planear|plane
anfangen|empezar|fängt
funktionieren|funcionar|funktioniert
ankommen|llegar|ankam angekommen ankommt
schicken|enviar|schickt
warten|esperar|warte wartet
meinen|opinar|meinst
wissen|saber (información)|weiß wusste
kennen|conocer|kennt kannte
kaufen|comprar|kaufe kauft gekauft
reisen|viajar|reise gereist
treffen|encontrarse con|treffe trifft getroffen
freuen|alegrar (freut mich = mucho gusto)|freut freue
lachen|reírse|lacht gelacht
rufen|llamar en voz alta / gritar|ruft rief
einladen|invitar (se separa: lädt … ein)|lädt
steigen|subir (aussteigen = bajarse)|stieg
regnen|llover|regnet geregnet
sitzen|estar sentado|sitzt saß
verstehen|entender|versteht verstehe
sagen|decir|sagt sagte gesagt
öffnen|abrir|öffnet
bekommen|recibir|bekam
legen|poner acostado|gelegt lege
schreiben|escribir|schreibt schrieb geschrieben
glauben|creer|glaube
anrufen|llamar por teléfono|angerufen
klingeln|timbrar|geklingelt
fragen|preguntar|fragte gefragt
ansehen|mirar con atención|angesehen
lächeln|sonreír|lächelte
sammeln|coleccionar|sammle
erklären|explicar|erklärte
erfinden|inventar|erfand
schließen|cerrar|schloss geschlossen
fühlen|sentir|fühlte
wegwerfen|botar a la basura|weggeworfen
zurückschauen|mirar atrás|zurückzuschauen
schauen|mirar|schaut
liegen|estar acostado / estar puesto|liegt lag
schwimmen|nadar|schwimme
putzen|limpiar|putze
vergessen|olvidar|vergesse
zeigen|mostrar|zeigt gezeigt
schaffen|lograr / alcanzar a hacer|
weiterarbeiten|seguir trabajando|weiterarbeitet weitergearbeitet
lieben|amar|liebe
hören|oír / escuchar|höre hört
spielen|jugar / tocar (instrumento)|spiele spielt gespielt
frühstücken|desayunar|frühstücke
tanzen|bailar|tanzt
wünschen|desear|
bezahlen|pagar|bezahlt
stimmen|ser cierto (das stimmt = es cierto)|stimmt
ich|yo|
du|tú|
er|él|
sie|ella / ellos; con mayúscula: usted|
es|eso / ello (sujeto obligatorio)|
wir|nosotros|
ihr|ustedes (informal) / su (de ella)|ihre ihrem ihren ihrer
mein|mi|meine meinem meinen meiner
dein|tu|deine deinem deinen
sein (posesivo)|su (de él)|seine seinen seinem
mich|me / a mí (acusativo)|
mir|me / a mí (dativo)|
dich|te / a ti (acusativo)|
dir|te / a ti (dativo)|
ihn|lo / a él (acusativo)|
ihm|le / a él (dativo)|
ihnen|les / a ellos; con mayúscula: a usted|
uns|nos / a nosotros|
sich|se|
der|el; en dativo femenino: a la|
die|la / los, las|
das|el, la (neutro) / eso|
dem|el, al (dativo)|
den|el, al (acusativo masculino)|
ein|un|eine einen einem einer eines
kein|ningún / no (con sustantivos)|keine keinen
dieser|este|diese dieses diesen
jeder|cada|jedem jeden jede
man|uno / se (impersonal)|
wer|quién|wem wen
was|qué|
wie|cómo / como|
wo|dónde|
woher|de dónde|
wohin|a dónde|
wann|cuándo|
warum|por qué|
welcher|cuál|welche welches
und|y|
oder|o|
aber|pero|
weil|porque (verbo al final)|
dass|que (verbo al final)|
ob|si (duda; verbo al final)|
wenn|si / cuando (verbo al final)|
als|cuando (en el pasado) / que (comparando)|
obwohl|aunque (verbo al final)|
trotzdem|aun así|
solange|mientras que|
seitdem|desde que|
dann|entonces / luego|
in|en|im ins
an|en / junto a (am = an dem)|am ans
auf|sobre / encima; hacia|aufs
aus|de (origen) / hecho de|
von|de|vom
nach|hacia (ciudades, países) / después de|
zu|a / para; también «demasiado»|zum zur
mit|con (+ dativo)|
ohne|sin (+ acusativo)|
für|para (+ acusativo)|
bei|donde / cerca de (+ dativo)|beim
um|a las (hora) / alrededor de; um … zu = para|
bis|hasta|
seit|desde hace (+ dativo)|
unter|debajo de|
über|sobre / acerca de|
vor|antes de / delante de / hace (tiempo)|
hinter|detrás de|
dahinter|detrás de eso|
damit|con eso / para que|
ab|desde; abfahren = salir (se separa)|
ja|sí|
nein|no|
doch|sí (contradiciendo un no)|
nicht|no (con verbos y adjetivos)|
nichts|nada|
nie|nunca|
noch|todavía / aún|
schon|ya|
nur|solo|
auch|también|
sehr|muy|
so|así / tan|
zuerst|primero|
wieder|otra vez|
immer|siempre|
vielleicht|quizás|
leider|lamentablemente|
wirklich|de verdad|
genau|exacto / exactamente|
ungefähr|aproximadamente|
ziemlich|bastante|
kaum|apenas|
plötzlich|de repente|
sofort|de inmediato|
endlich|por fin|
gern|con gusto (ich koche gern = me gusta cocinar)|gerne
lieber|preferiblemente (ich hätte lieber = preferiría)|
bitte|por favor / de nada|
danke|gracias|
hallo|hola|
hey|oye / hola|
oh|oh|
na|pues / bueno|
tschüss|chao|
gleichfalls|igualmente|
wiedersehen|volver a ver (auf Wiedersehen = hasta luego)|
hier|aquí|
da|ahí / en eso|
dort|allá|
links|a la izquierda|
rechts|a la derecha|
hin|hacia allá (hin und zurück = ida y vuelta)|
zurück|de vuelta|
weg|ido / lejos|
rückwärts|hacia atrás|
unterwegs|en camino / por ahí|
zusammen|juntos|
allein|solo / sola|
heute|hoy|
morgen|mañana|
gestern|ayer|
jetzt|ahora|
früh|temprano|
spät|tarde|später
lange|mucho tiempo|lang
mal|vez (einmal = una vez)|einmal
etwas|algo|
alles|todo|alle
beide|ambos|
viel|mucho|viele vielen
mehr|más|
bisschen|poquito (ein bisschen = un poco)|
gut|bueno / bien|gute guten
besser|mejor|besseren besten beste
groß|grande|große großen großer
klein|pequeño|kleine kleiner kleines kleinen
alt|viejo / de edad|alte alten
neu|nuevo|neue neuen
schön|bonito|schönen schöne
lustig|divertido|
nett|amable|
billig|barato|billiger
teuer|caro|teurer
frei|libre|
bar|en efectivo|
einfach|sencillo / solo ida|
direkt|directo|direkten
fleißig|aplicado / trabajador|
zuverlässig|confiable|
schnell|rápido|
ruhig|tranquilo|
stressig|estresante|
laut|ruidoso / en voz alta|
kalt|frío|
warm|tibio / caliente|warmes
heiß|muy caliente|
hell|claro / luminoso|
dunkel|oscuro|
leer|vacío|
still|silencioso|
schwer|pesado / difícil|
leicht|liviano / fácil|leichter
müde|cansado|
nervös|nervioso|
wichtig|importante|
richtig|correcto|
möglich|posible|
fertig|listo / terminado|
offen|abierto|
schlecht|mal / malo|
falsch|equivocado|falsche
kurz|corto|kurzer
ganz|entero / todo|ganzen
recht|razón (recht haben = tener razón)|
ander-|otro|anderer anderes anderen
nächst-|próximo|nächsten nächstes nächste
letzt-|último / pasado|letzte letzten
erst|apenas / solo hasta|
erst-|primero|erste ersten
rot|rojo|rote rotes
grün|verde|grünes grüne
gelb|amarillo|gelber
fair|justo|
cool|genial|
einverstanden|de acuerdo|
interessant|interesante|
weh|(weh tun = doler)|
klopf|toc (klopfen = golpear la puerta)|
eins|uno|
zwei|dos|
drei|tres|
vier|cuatro|
fünf|cinco|
sechs|seis|
sieben|siete|
acht|ocho|
neun|nueve|
zehn|diez|
elf|once|
zwölf|doce|
zwanzig|veinte|
dreißig|treinta|
vierzig|cuarenta|
hundert|cien|
achthundert|ochocientos|
bald|pronto|
darauf|sobre eso / en eso|
krank|enfermo|
leid|(tut mir leid = lo siento)|
nachdem|después de que (verbo al final)|
spazieren|caminar por gusto (spazieren gehen)|
versuchen|intentar|versucht
zumachen|cerrar (se separa: ich mache zu)|
bauen|construir|gebaut baut
schenken|regalar|geschenkt
kolumbien|Colombia|
berlin|Berlín|
hamburg|Hamburgo|
hannover|Hannover|
köln|Colonia|
leipzig|Leipzig|
zürich|Zúrich|`;
const AGD_NAMES={jonas:1,lena:1,laura:1,mia:1,nora:1,paul:1,pauls:1,tim:1};
const AGD_NOUN=AGD_NS.split("\n").map(function(l){const p=l.split("|"),w=p[0].split(" ");return{a:w[0],w:w[1],es:p[1],ic:p[2],f:p[3]?p[3].split(" "):[]};});
/* arma el diccionario de un idioma: nombres [artículo palabra, español, formas], otras palabras «base|español|formas» y nombres propios */
function agdDic(NN,WW,names){const dic={},put=function(k,v){k=k.toLowerCase();if(!dic[k])dic[k]=v;const j=k.replace(/-/g,"");if(!dic[j])dic[j]=v;};
 /* verbos y palabras pequeñas primero: «arbeiten», «essen», «morgen» son más útiles así */
 const W=WW.split("\n").map(function(l){return l.split("|");});
 W.forEach(function(p){put(p[0].replace(/ \(.*|-$/g,""),{base:p[0],es:p[1]});});
 const N=NN;
 N.forEach(function(n){const w=/^(l')(.+)$/.exec(n[0])||[0].concat(n[0].split(" "));put(w[2],{base:n[0],es:n[1],art:w[1]});});
 N.forEach(function(n){const a=n[0].split(" ")[0];n[2].forEach(function(f){put(f,{base:n[0],es:n[1],art:a,note:"viene de "+n[0]});});});
 W.forEach(function(p){(p[2]||"").split(" ").forEach(function(f){if(f)put(f,{base:p[0],es:p[1],note:"forma de «"+p[0].replace(/-$/,"…")+"»"});});});
 Object.keys(names).forEach(function(k){put(k,{base:k,es:"nombre de una persona",name:1});});
 return dic;}
function agdN2(s){return s.split("\n").map(function(l){const p=l.split("|");return[p[0],p[1],p[2]?p[2].split(" "):[]];});}
const AGD_DIC=agdDic(AGD_NOUN.map(function(n){return[n.a+" "+n.w,n.es,n.f];}).concat(agdN2(AGD_N2)),AGD_W,AGD_NAMES);
/* busca la palabra; si trae apóstrofo (l'amico, dell'acqua, c'è) prueba también lo que sigue */
function agdLook(w){const D=agDe()?agP().dic:AGD_DIC;w=String(w).toLowerCase().replace(/’/g,"'");return D[w]||D[w.replace(/'$/,"")]||(w.indexOf("'")>0?D[w.slice(w.indexOf("'")+1)]:null)||null;}
const AGD_COL={der:"#2563EB",die:"#DC2626",das:"#15803D",o:"#2563EB",a:"#DC2626",il:"#2563EB",lo:"#7C3AED",la:"#DC2626","l'":"#15803D",i:"#2563EB",gli:"#7C3AED",le:"#DC2626",os:"#2563EB",as:"#DC2626"};
function agdArt(b){const m=/^(der|die|das|os?|as?|il|lo|la|gli|i|le) (.+)$|^(l')(.+)$/.exec(b);if(m&&m[3]){m[1]=m[3];m[2]=m[4];}return m?'<i style="font-style:normal;background:'+AGD_COL[m[1]]+';color:#fff;border-radius:8px;padding:1px 8px;margin-right:6px">'+m[1]+'</i>'+esc(m[2]):esc(b);}
function agdCard(w){const r=agdLook(w);if(!r)return '<div class="agword"><b>'+esc(w)+'</b><span>No la tengo en el diccionario. Toca «Traducir» para ver la frase.</span></div>';
 const has=isInVault(AG_LG,r.base);return '<div class="agword"><b>'+agdArt(r.base)+'</b><span>'+esc(r.es)+(r.note?'<small>'+esc(w)+": "+esc(r.note)+'</small>':'')+'</span>'+(r.name?'':'<button '+(has?"disabled":"")+' onclick="toggleWordVault(AG_LG,'+agQ(r.base)+','+agQ(r.es)+');this.disabled=true;this.textContent=\'Guardada\'">'+(has?"Guardada":"+ Guardar")+'</button>')+'</div>';}
/* al escribir: sustantivos que quedaron en minúscula */
function agdCaps(t){return String(t).split(/\s+/).map(function(w){return w.replace(/[^A-Za-zÄÖÜäöüßé]/g,"");}).filter(function(w){const r=agdLook(w);return w&&r&&r.art&&!/^(reise|frage|schloss|leben)$/i.test(w)&&w.charAt(0)===w.charAt(0).toLowerCase();}).map(agdCap);}

/* ================= ENTRENADORES ================= */
/* regla que explica el artículo (o la consigna para memorizar) */
function agdRule(n){const w=n.w.toLowerCase();
 if(/(ung|heit|keit|schaft|ion)$/.test(w))return "Las que terminan en -"+w.match(/(ung|heit|keit|schaft|ion)$/)[1]+" son siempre DIE.";
 if(/chen$/.test(w)&&w!=="kuchen")return "Los diminutivos en -chen son siempre DAS, aunque hablen de una niña.";
 if(/in$/.test(w)&&n.a==="die")return "Las mujeres con final -in son DIE.";
 if(/um$/.test(w)&&n.a==="das")return "Las que terminan en -um son DAS.";
 if(/^(Tag|Abend|Morgen|Regen)$/.test(n.w))return "Los días, las partes del día y el clima son casi siempre DER.";
 if(/^(Mann|Vater|Bruder|Sohn|Freund)$/.test(n.w))return "Los hombres son DER.";
 if(/^(Frau|Mutter|Schwester|Tochter)$/.test(n.w))return "Las mujeres son DIE.";
 if(/e$/.test(w)&&n.a==="die")return "Casi todas las que terminan en -e son DIE.";
 if(w==="käse")return "Ojo: termina en -e, pero es una excepción: DER Käse.";
 if(n.a==="der"&&/^(kaffee|tee|saft)$/.test(w))return "Las bebidas suelen ser DER (excepto das Wasser, das Bier y die Milch).";
 return "No hay regla: apréndela pegada a su artículo, "+n.a+" "+n.w+". Imagínala pintada de "+{der:"azul",die:"rojo",das:"verde"}[n.a]+".";}
function agdNoun(f){return pick(f?AGD_NOUN.filter(f):AGD_NOUN);}
const AGD_DEF={nom:{der:"der",die:"die",das:"das"},akk:{der:"den",die:"die",das:"das"},dat:{der:"dem",die:"der",das:"dem"}},
 AGD_IND={nom:{der:"ein",die:"eine",das:"ein"},akk:{der:"einen",die:"eine",das:"ein"},dat:{der:"einem",die:"einer",das:"einem"}};
const AGD_PE=/^(Hund|Bruder|Vater|Sohn|Mann|Freund|Katze|Mutter|Schwester|Tochter|Frau|Freundin|Lehrerin|Kind|Mädchen)$/,AGD_TH=/^(Tisch|Stuhl|Apfel|Koffer|Löffel|Teller|Schirm|Computer|Schlüssel|Lampe|Tasche|Uhr|Blume|Jacke|Zeitung|Buch|Fahrrad|Brot|Ei|Bett|Handy|Sofa|Bild|Messer|Glas|Hemd)$/,AGD_VE=/^(Zug|Bus|Auto|Fahrrad)$/,AGD_PL=/^(Park|Garten|Schule|Küche|Stadt|Wohnung|Haus|Kino|Museum)$/,AGD_SU=/^(Tisch|Stuhl|Koffer|Bett|Sofa|Buch|Tasche|Zeitung|Jacke)$/;
/* [antes, después, caso, filtro, español ({X} = el/la…, {A} = al/a la, {D} = del/de la), por qué, solo definido] */
const AGD_CA=[
 ["Ich sehe","","akk",AGD_PE,"Veo {A}.","«Sehen» tiene a quién ves: acusativo. Solo cambia el masculino: der → den, ein → einen."],
 ["Ich kaufe","","akk",AGD_TH,"Compro {X}.","Lo que compras es el objeto directo: acusativo. Solo cambia el masculino: der → den, ein → einen."],
 ["Ich brauche","","akk",AGD_TH,"Necesito {X}.","Lo que necesitas va en acusativo. Solo cambia el masculino: der → den, ein → einen."],
 ["Das Geschenk ist für","","akk",AGD_PE,"El regalo es para {X}.","«Für» siempre pide acusativo."],
 ["Ich helfe","","dat",AGD_PE,"Ayudo {A}.","«Helfen» pide dativo: der y das → dem, die → der."],
 ["Ich fahre mit","","dat",AGD_VE,"Voy en {X}.","«Mit» siempre pide dativo: der y das → dem, die → der."],
 ["Ich spreche mit","","dat",AGD_PE,"Hablo con {X}.","«Mit» siempre pide dativo: der y das → dem, die → der."],
 ["Das Handy gehört","","dat",AGD_PE,"El celular le pertenece {A}.","«Gehören» (pertenecer) pide dativo: der y das → dem, die → der."],
 ["Ich gehe in","","akk",AGD_PL,"Voy {A} (hacia allá).","Te mueves HACIA el lugar: «in» con acusativo. (in das se junta: ins)",1],
 ["Ich bin in","","dat",AGD_PL,"Estoy en {X}.","ESTÁS en el lugar, sin moverte hacia él: «in» con dativo. (in dem se junta: im)",1],
 ["Ich lege das Heft auf","","akk",AGD_SU,"Pongo el cuaderno sobre {X}.","Poner es mover algo hacia un sitio: «auf» con acusativo.",1],
 ["Das Heft liegt auf","","dat",AGD_SU,"El cuaderno está sobre {X}.","Ya está quieto ahí: «auf» con dativo.",1],
 ["Das ist","","nom",AGD_TH,"Es {X}.","Con «sein» no hay objeto: se queda en nominativo, sin cambios."],
 ["Wo ist","?","nom",AGD_TH,"¿Dónde está {X}?","Es el sujeto de la pregunta: nominativo, sin cambios.",1]];
function agdEs(n){return n.es.split(" / ")[0].replace(/ \(.*/,"");}
function agdEsT(t,n,ind){let e=agdEs(n);if(ind)e=e.replace(/^el /,"un ").replace(/^la /,"una ");return t.replace("{X}",e).replace("{A}",("a "+e).replace(/^a el /,"al ")).replace("{D}",("de "+e).replace(/^de el /,"del "));}
/* verbos: infinitivo|español|ich du er wir ihr sie|participio|auxiliar */
const AGD_VB=`sein|ser / estar|bin bist ist sind seid sind|gewesen|bin
haben|tener|habe hast hat haben habt haben|gehabt|habe
gehen|ir|gehe gehst geht gehen geht gehen|gegangen|bin
fahren|viajar en vehículo|fahre fährst fährt fahren fahrt fahren|gefahren|bin
kommen|venir|komme kommst kommt kommen kommt kommen|gekommen|bin
essen|comer|esse isst isst essen esst essen|gegessen|habe
trinken|beber|trinke trinkst trinkt trinken trinkt trinken|getrunken|habe
sprechen|hablar|spreche sprichst spricht sprechen sprecht sprechen|gesprochen|habe
lesen|leer|lese liest liest lesen lest lesen|gelesen|habe
sehen|ver|sehe siehst sieht sehen seht sehen|gesehen|habe
schlafen|dormir|schlafe schläfst schläft schlafen schlaft schlafen|geschlafen|habe
nehmen|tomar|nehme nimmst nimmt nehmen nehmt nehmen|genommen|habe
geben|dar|gebe gibst gibt geben gebt geben|gegeben|habe
helfen|ayudar|helfe hilfst hilft helfen helft helfen|geholfen|habe
arbeiten|trabajar|arbeite arbeitest arbeitet arbeiten arbeitet arbeiten|gearbeitet|habe
machen|hacer|mache machst macht machen macht machen|gemacht|habe
wohnen|vivir|wohne wohnst wohnt wohnen wohnt wohnen|gewohnt|habe
lernen|aprender|lerne lernst lernt lernen lernt lernen|gelernt|habe
spielen|jugar|spiele spielst spielt spielen spielt spielen|gespielt|habe
kaufen|comprar|kaufe kaufst kauft kaufen kauft kaufen|gekauft|habe
kochen|cocinar|koche kochst kocht kochen kocht kochen|gekocht|habe
schreiben|escribir|schreibe schreibst schreibt schreiben schreibt schreiben|geschrieben|habe
finden|encontrar|finde findest findet finden findet finden|gefunden|habe
bleiben|quedarse|bleibe bleibst bleibt bleiben bleibt bleiben|geblieben|bin
fliegen|volar|fliege fliegst fliegt fliegen fliegt fliegen|geflogen|bin
reisen|viajar|reise reist reist reisen reist reisen|gereist|bin
wissen|saber|weiß weißt weiß wissen wisst wissen|gewusst|habe
können|poder|kann kannst kann können könnt können||
müssen|tener que|muss musst muss müssen müsst müssen||
wollen|querer|will willst will wollen wollt wollen||`.split("\n").map(function(l){const p=l.split("|");return{i:p[0],es:p[1],f:p[2].split(" "),p:p[3],x:p[4]};});
const AGD_PR=["ich","du","er","wir","ihr","sie (ellos)"];
function agdVWhy(v,k){const st=v.i.replace(/e?n$/,"");
 if(/sein|haben|können|müssen|wollen|wissen/.test(v.i))return "Es irregular. Completo: "+v.f.map(function(f,i){return AGD_PR[i].split(" ")[0]+" "+f;}).join(", ")+".";
 if((k===1||k===2)&&v.f[k].indexOf(st)!==0)return "Este verbo cambia la vocal en du y er: "+v.i+" → du "+v.f[1]+", er "+v.f[2]+".";
 return "Raíz «"+st+"» + la terminación de "+AGD_PR[k]+": "+v.f[k]+".";}
/* [frase, español, por qué, nivel] — para ordenar y para el dictado */
const AGD_ORD=[
 ["Ich komme aus Kolumbien.","Soy de Colombia.","Sujeto primero, verbo segundo.",0],
 ["Heute lerne ich Deutsch.","Hoy estudio alemán.","«Heute» va primero, así que el verbo sigue y el sujeto pasa después.",0],
 ["Am Montag habe ich keine Zeit.","El lunes no tengo tiempo.","«Am Montag» cuenta como un solo bloque; el verbo va segundo.",0],
 ["Ich stehe um sechs Uhr auf.","Me levanto a las seis.","Aufstehen se separa: «auf» cierra la frase.",0],
 ["Ich möchte einen Kaffee trinken.","Quisiera tomar un café.","Con möchte el otro verbo va al final.",0],
 ["Meine Schwester wohnt in Berlin.","Mi hermana vive en Berlín.","«Meine Schwester» es el bloque uno; el verbo, el dos.",0],
 ["Wo ist der Bahnhof?","¿Dónde está la estación?","Pregunta con palabra W: W + verbo + sujeto.",0],
 ["Hast du morgen Zeit?","¿Tienes tiempo mañana?","Pregunta de sí o no: el verbo va de primero.",0],
 ["Ich kaufe ein Brot und sechs Eier.","Compro un pan y seis huevos.","Sujeto, verbo y luego lo que compras.",0,["Ich kaufe sechs Eier und ein Brot"]],
 ["Wir gehen in den Park.","Vamos al parque.","Movimiento hacia un lugar: in den (acusativo).",0],
 ["Kannst du mir bitte helfen?","¿Me puedes ayudar, por favor?","El modal abre la pregunta y «helfen» la cierra.",0,["Kannst du bitte mir helfen"]],
 ["Der Zug fährt um acht Uhr ab.","El tren sale a las ocho.","Abfahren se separa: «ab» va al final.",0],
 ["Gestern habe ich lange gearbeitet.","Ayer trabajé mucho rato.","Habe va segundo y el participio cierra la frase.",1],
 ["Ich bin mit dem Bus gefahren.","Fui en bus.","Fahren usa «sein»; el participio va al final.",1],
 ["Ich bleibe zu Hause, weil ich krank bin.","Me quedo en casa porque estoy enferma.","Con weil el verbo conjugado va al final.",1],
 ["Wir haben am Samstag Pizza gegessen.","El sábado comimos pizza.","Primero el cuándo, luego el qué, y al final el participio.",1,["Wir haben Pizza am Samstag gegessen"]],
 ["Ich muss heute Abend noch kochen.","Todavía tengo que cocinar esta noche.","Con muss el otro verbo va al final.",1,["Ich muss noch heute Abend kochen"]],
 ["Morgen fahre ich mit dem Zug nach Köln.","Mañana voy en tren a Colonia.","Orden de los datos: cuándo, cómo, dónde.",1,["Morgen fahre ich nach Köln mit dem Zug"]],
 ["Er hat mir ein Buch geschenkt.","Me regaló un libro.","Primero a quién (dativo), luego qué (acusativo).",1],
 ["Ich glaube, dass er heute kommt.","Creo que él viene hoy.","Con dass el verbo va al final.",1],
 ["Kannst du bitte das Fenster zumachen?","¿Puedes cerrar la ventana, por favor?","Con el modal, el separable va completo al final.",1,["Kannst du das Fenster bitte zumachen"]],
 ["Meine Tochter ist um sieben aufgestanden.","Mi hija se levantó a las siete.","En el participio el «ge» queda en el medio: aufgestanden.",1],
 ["Das Wetter ist heute besser als gestern.","El clima está mejor hoy que ayer.","Comparativo + als.",1],
 ["Ich habe keine Zeit, aber ich komme morgen.","No tengo tiempo, pero voy mañana.","«Aber» no ocupa puesto: después va normal, sujeto y verbo.",1,["Ich habe keine Zeit aber morgen komme ich"]],
 ["Wenn ich Zeit habe, lese ich ein Buch.","Cuando tengo tiempo, leo un libro.","La parte con wenn ocupa el puesto uno; por eso después viene el verbo.",2],
 ["Obwohl es regnet, gehen wir spazieren.","Aunque llueve, salimos a caminar.","Obwohl + verbo al final; luego el otro verbo de primero.",2],
 ["Ich lerne Deutsch, um in Berlin zu arbeiten.","Estudio alemán para trabajar en Berlín.","um … zu + infinitivo al final.",2],
 ["Das ist der Film, den ich gestern gesehen habe.","Esa es la película que vi ayer.","Relativo en acusativo (den) y verbo al final.",2],
 ["Ich weiß nicht, wo der Schlüssel ist.","No sé dónde está la llave.","En la pregunta indirecta el verbo va al final.",2],
 ["Wenn ich mehr Geld hätte, würde ich reisen.","Si tuviera más plata, viajaría.","Irreal: hätte al final y würde … infinitivo.",2],
 ["Das Haus wurde vor hundert Jahren gebaut.","La casa fue construida hace cien años.","Pasiva: wurde segundo y participio al final.",2],
 ["Nachdem wir gegessen hatten, sind wir ins Kino gegangen.","Después de haber comido, fuimos a cine.","Nachdem + hatten al final; luego verbo y sujeto.",2],
 ["Trotzdem möchte ich es noch einmal versuchen.","Aun así quiero intentarlo otra vez.","«Trotzdem» ocupa el puesto uno; el verbo va segundo.",2],
 ["Ich freue mich darauf, dich bald zu sehen.","Me alegra pensar que te veré pronto.","sich freuen darauf … zu + infinitivo.",2]];
/* números en alemán: 24 = vierundzwanzig (primero las unidades) */
function agdNum(n){const U=["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"],D=["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
 if(n<20)return U[n];if(n<100){const u=n%10;return(u?(u===1?"ein":U[u])+"und":"")+D[Math.floor(n/10)];}
 const c=Math.floor(n/100),r=n%100;return(c===1?"ein":U[c])+"hundert"+(r?agdNum(r):"");}
function agdOps(r,list,n){const L=[r];shuffled(list).forEach(function(x){if(L.length<(n||4)&&x&&L.indexOf(x)<0)L.push(x);});return shuffled(L);}
/* generadores: devuelven {id,q,lg,say,ops,r,why,full,es,k} · k: op | ord | wr */
const AGD_DR={
 art:{ic:"🎨",nm:"der, die o das",s:"Los artículos, con regla o truco",tip:"En alemán hay tres géneros. Píntalos en tu cabeza: der azul, die rojo, das verde.",
  gen:function(){const n=agdNoun();return{id:n.w,k:"op",q:n.ic+"  ___ "+n.w,lg:"en",tr:agdEs(n),ops:["der","die","das"],col:1,r:n.a,why:agdRule(n),full:n.a+" "+n.w,es:agdEs(n)};}},
 cas:{ic:"🧲",nm:"Los casos: den, dem…",s:"Acusativo y dativo dentro de frases",tip:"Mira qué hace la palabra. Si recibe la acción es acusativo y solo cambia der, que pasa a den. Si es «a quién» o va con mit, es dativo: dem, der, dem.",
  gen:function(l){const c=pick(AGD_CA.filter(function(x){return l>0||x[2]!=="dat"||/mit$|helfe/.test(x[0]);})),n=agdNoun(function(x){return c[3].test(x.w);}),ind=!c[6]&&Math.random()<.45,T=ind?AGD_IND:AGD_DEF,r=T[c[2]][n.a],e=c[1]||".";
   const es=agdEsT(c[4],n,ind);return{id:c[0]+n.w+ind,k:"op",q:c[0]+" ___ "+n.w+e+"  ("+n.a+" "+n.w+")",lg:"en",tr:es,ops:agdOps(r,ind?["ein","eine","einen","einem","einer"]:["der","die","das","den","dem"]),r:r,why:c[5]+" Aquí: "+n.a+" "+n.w+" → "+r+" "+n.w+".",full:c[0]+" "+r+" "+n.w+e,es:""};}},
 ord:{ic:"🧩",nm:"Ordena la frase",s:"El verbo en su sitio",tip:"El verbo conjugado va en segundo lugar. Con weil, dass, wenn y obwohl se va para el final.",
  gen:function(l){const o=pick(AGD_ORD.filter(function(x){return x[3]===l;}));return{id:o[0],k:"ord",q:o[1],lg:"es",r:o[0],alt:o[4],why:o[2],full:o[0],es:o[1]};}},
 vrb:{ic:"⚙️",nm:"Verbos en presente",s:"ich, du, er… sin adivinar",tip:"Quita el -en y pon la terminación: ich -e, du -st, er -t, wir -en, ihr -t, sie -en. Ojo con los que cambian de vocal.",
  gen:function(){const v=pick(AGD_VB),k=rnd(6),r=v.f[k],st=v.i.replace(/e?n$/,"");return{id:v.i+k,k:"op",q:AGD_PR[k]+" ___  ("+v.i+")",lg:"en",tr:v.es,ops:agdOps(r,v.f.concat(v.f.filter(function(x,i,A){return A.indexOf(x)===i;}).length<4?[st+"st",st+"e",st+"t"]:[])),r:r,why:agdVWhy(v,k),full:AGD_PR[k].split(" ")[0]+" "+r,es:""};}},
 prf:{ic:"⏪",nm:"Pasado: haben o sein",s:"Perfekt y participios",tip:"Para contar lo que pasó: habe o bin, y el participio al final. Bin es para moverse de un sitio a otro, y también para bleiben y sein.",
  gen:function(){const v=pick(AGD_VB.filter(function(x){return x.p;})),st=v.i.replace(/e?n$/,"");
   if(Math.random()<.5)return{id:"a"+v.i,k:"op",q:"Ich ___ "+v.p+".  ("+v.i+")",lg:"en",tr:v.es,ops:["habe","bin"],r:v.x,why:v.x==="bin"?(/bleiben|sein/.test(v.i)?"«"+v.i+"» es una excepción: aunque no hay movimiento, va con sein.":"«"+v.i+"» es ir de un lugar a otro: va con sein."):"«"+v.i+"» no te lleva de un lugar a otro: va con haben.",full:"Ich "+v.x+" "+v.p+".",es:""};
   return{id:"p"+v.i,k:"op",q:"Ich "+v.x+" ___.  ("+v.i+")",lg:"en",tr:v.es,ops:agdOps(v.p,["ge"+st+"t","ge"+st+"en",v.i,st+"te"],3),r:v.p,why:/t$/.test(v.p)&&v.p==="ge"+st+(/t$/.test(st)?"et":"t")?"Es regular: ge + "+st+" + t.":"Es irregular: "+v.i+" → "+v.p+". Apréndelo con su auxiliar: "+(v.x==="bin"?"ist ":"hat ")+v.p+".",full:"Ich "+v.x+" "+v.p+".",es:""};}},
 num:{ic:"🔢",nm:"Números de oído",s:"24 no es 42: escúchalo bien",tip:"Los números se dicen al revés: veinticuatro es vierundzwanzig, cuatro y veinte. Oye y escoge.",
  gen:function(l){const n=l===0?13+rnd(87):l===1?21+rnd(379):100+rnd(900),t=n%100,rv=n-t+(t%10)*10+Math.floor(t/10);return{id:"n"+n,k:"op",q:"¿Qué número oíste?",lg:"es",say:agdNum(n),ops:agdOps(n,[rv>9?rv:n+30,n+10,n>22?n-10:n+20,n+1,n+2]),r:n,why:n+" se dice «"+agdNum(n)+"»"+(t>20&&t%10?": primero el "+(t%10)+", después el "+(t-t%10)+".":"."),full:agdNum(n),es:""};}},
 dic:{ic:"✍️",nm:"Dictado",s:"Oyes y escribes, con ü, ß y mayúsculas",tip:"Escribe lo que oigas. Los sustantivos van con mayúscula. Puedes oír las veces que quieras.",
  gen:function(l){const o=pick(AGD_ORD.filter(function(x){return x[3]===l;}));return{id:o[0],k:"wr",q:"Escucha y escribe",lg:"es",say:o[0],r:o[0],why:o[1],full:o[0],es:o[1]};}},
 pal:{ic:"🗃️",nm:"Mis palabras guardadas",s:"Repasa lo que marcaste",tip:"Estas son las palabras que tú guardaste al leer y conversar.",
  gen:function(){const L=agdMine(),v=pick(L),inv=Math.random()<.5;if(inv)return{id:"i"+v.word,k:"op",q:v.es,lg:"es",ops:agdOps(v.word,L.map(function(x){return x.word;}).concat(AGD_NOUN.map(function(n){return n.a+" "+n.w;})).filter(function(w){return w!==v.word;})),r:v.word,why:v.word+" = "+v.es+".",full:v.word,es:v.es};
   return{id:"d"+v.word,k:"op",q:v.word,lg:"en",say:v.word,ops:agdOps(v.es,L.map(function(x){return x.es;}).concat(AGD_NOUN.map(agdEs)).filter(function(w){return w!==v.es;})),r:v.es,why:v.word+" = "+v.es+".",full:v.word,es:v.es};}}};
function agdMine(){return wordVaultList().filter(function(v){return v.lang===AG_LG&&v.es;});}
let AGDs=null;
function agdStart(k){agTheme();const D=agP().dr[k];if(!D)return;if(k==="pal"&&!agdMine().length)return toast("Guarda palabras tocándolas en las historias 🗃️",false,1800);
 agtFrame("screenAgentTalk()");agOpen("agBox",{ch:agSt().ch,scene:D.ic,title:D.nm});
 AGDs={k:k,D:D,l:agdLv(),n:0,N:k==="pal"?Math.min(10,agdMine().length*2):k==="dic"?6:10,ok:0,re:[],seen:{},rep:false};
 agText(D.tip,"es");document.getElementById("agCtl").innerHTML='<button class="tbtn acc" style="text-align:center" onclick="agdNext()">Empezar →</button>';agSay([["es",D.tip]]);}
function agdLv(){return Math.max(0,["A1","A2","B1"].indexOf(agSt().lv||"A1"));}
function agdNext(){const T=AGDs;if(!T||!AGS)return;let q;
 if(T.n<T.N){for(let i=0;i<30;i++){q=T.D.gen(T.l);if(!T.seen[q.id])break;}T.seen[q.id]=1;T.n++;T.rep=false;}
 else if(T.re.length){q=T.re.shift();T.rep=true;if(q.ops&&!q.col)q.ops=shuffled(q.ops);}
 else return agdEnd();
 T.q=q;T.lock=false;T.t0=Date.now();AGS.prog=(T.n-1)/T.N;AGS.onWord=null;agMood("calm",0);agText(q.q,q.lg,q.tr);agtW("");agtFb(T.rep?'<p class="agnote">🔁 Esta la habías fallado. Va otra vez.</p>':'');
 if(q.k==="ord"){T.pool=shuffled(agdBare(q.r).split(" "));if(T.pool.join(" ")===agdBare(q.r))T.pool.reverse();T.sel=[];agdOrd();agHush();}
 else if(q.k==="wr"){document.getElementById("agCtl").innerHTML='<form class="agtype" onsubmit="event.preventDefault();agdWr()"><input id="agIn" lang="'+AG_LG+'" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Escribe en '+agLN()+'" aria-label="Escribe lo que oíste"><button aria-label="Enviar">➤</button></form><div class="agmarks">'+agP().keys.split("").map(function(c){return '<button onclick="agdKey(\''+c+'\')">'+c+'</button>';}).join("")+'</div><div class="agtools"><button onclick="agSay([[\'en\',AGDs.q.say]],null,{model:1})">🔊 Oír</button><button onclick="agSay([[\'en\',AGDs.q.say,.55]],null,{model:1})">🐢 Lento</button></div>';agSay([["en",q.say,.8]],null,{model:1});}
 else{document.getElementById("agCtl").innerHTML=(q.say?'<div class="agtools"><button onclick="agSay([[\'en\',AGDs.q.say]],null,{model:1})">🔊 Oír otra vez</button><button onclick="agSay([[\'en\',AGDs.q.say,.6]],null,{model:1})">🐢 Lento</button></div>':'')
   +(q.col?'<div class="agpair" style="grid-template-columns:repeat('+Math.min(4,q.ops.length)+',1fr)">'+q.ops.map(function(o,i){return '<button id="agdo'+i+'" style="background:'+AGD_COL[o]+';color:#fff;border-color:transparent" onclick="agdA('+i+')"><b>'+o+'</b></button>';}).join("")+'</div>':q.ops.map(function(o,i){return '<button class="agchoice" id="agdo'+i+'" onclick="agdA('+i+')"><b>'+esc(String(o))+'</b></button>';}).join(""));
  if(q.say)agSay([["en",q.say,.85]],null,{model:1});else agHush();}}
function agdBare(s){return s.replace(/[.,!?]/g,"");}
function agdKey(c){const e=document.getElementById("agIn");if(!e)return;const p=e.selectionStart==null?e.value.length:e.selectionStart;e.value=e.value.slice(0,p)+c+e.value.slice(e.selectionEnd==null?p:e.selectionEnd);e.focus();try{e.setSelectionRange(p+1,p+1);}catch(x){}}
function agdOrd(){const T=AGDs,e=document.getElementById("agCtl");e.innerHTML='<div class="agread" lang="'+AG_LG+'" style="min-height:58px">'+(T.sel.map(function(k){return esc(T.pool[k]);}).join(" ")||"…")+'</div><div class="agmarks">'+T.pool.map(function(w,i){return '<button '+(T.sel.indexOf(i)>=0?"disabled":"")+' onclick="AGDs.sel.push('+i+');agdOrd()">'+esc(w)+'</button>';}).join("")+'</div><div class="agtools"><button onclick="AGDs.sel.pop();agdOrd()">⌫ Quitar</button></div>'+(T.sel.length===T.pool.length?'<button class="tbtn acc" style="text-align:center" onclick="agdDone(AGDs.sel.map(function(k){return AGDs.pool[k];}).join(\' \')===agdBare(AGDs.q.r)||(AGDs.q.alt||[]).indexOf(AGDs.sel.map(function(k){return AGDs.pool[k];}).join(\' \'))>=0)">Listo →</button>':'');}
function agdA(i){const T=AGDs;if(!T||T.lock)return;const q=T.q,ok=q.ops[i]===q.r,g=document.getElementById("agdo"+q.ops.indexOf(q.r)),b=document.getElementById("agdo"+i);if(q.col)q.ops.forEach(function(o,k){const e=document.getElementById("agdo"+k);if(e&&o!==q.r)e.style.opacity=.3;});else{if(g)g.classList.add("ok");if(!ok&&b)b.classList.add("no");}agdDone(ok);}
/* dictado: igual salvo puntuación; si solo falla la mayúscula o la diéresis, cuenta y se avisa */
function agdWr(){const T=AGDs,e=document.getElementById("agIn");if(!T||T.lock||!e||!e.value.trim())return;const a=agdBare(e.value.trim()).replace(/\s+/g," "),b=agdBare(T.q.r),f=function(s){return s.toLowerCase().replace(/ä|ae/g,"a").replace(/ö|oe/g,"o").replace(/ü|ue/g,"u").replace(/ß/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"");};
 const A=a.split(" "),B=b.split(" ");T.diff='<div class="agmarks">'+B.map(function(w,i){return '<button class="'+(A[i]===w?"ok":"no")+'" onclick="agSay([[\'en\','+agQ(w)+',.6]],null,{model:1})">'+esc(w)+'</button>';}).join("")+'</div>'+(a!==b?'<p class="agnote">Escribiste: «'+esc(e.value.trim())+'»</p>':'');
 T.near=a!==b&&f(a)===f(b);agdDone(a===b||T.near);}
function agdDone(ok){const T=AGDs;if(!T||T.lock||!AGS)return;T.lock=true;const q=T.q,ch=AGS.ch;recordAnswer(agSubj(),ok,Math.min(60,Math.round((Date.now()-T.t0)/1000)));
 if(ok){if(!T.rep)T.ok++;T.bad=0;sOK();}else{T.bad=(T.bad||0)+1;if(!T.rep)T.re.push(q);sNO();}
 const l=ok?agLine(ch,"ok"):agLine(ch,"m",Math.min(2,T.bad-1));agMood(ok?"happy":"calm",ok?0:T.bad);agText(l,"es");
 const wr=q.k==="wr";agtFb((wr?T.diff:'')+'<div class="'+(ok?"agsay ok":"agfix")+'"><b>'+esc(q.full)+'</b>'+(ok?(q.es?'<small>'+esc(q.es)+'</small>':''):'<span>'+[q.es,wr?"":q.why].filter(Boolean).map(esc).join('<br>')+'</span>')+'</div>'+(ok&&!wr&&(T.k==="art"||T.k==="ord")?'<p class="agnote">'+esc(q.why)+'</p>':'')+(wr&&T.near?'<p class="agnote">¡Bien oído! Revisa la mayúscula, la tilde o los signos de la vocal en lo que está en rojo.</p>':''));
 document.getElementById("agCtl").insertAdjacentHTML("beforeend",'<button class="tbtn acc" id="agdGo" style="text-align:center" onclick="agdNext()">Seguir →</button>');
 const go=document.getElementById("agdGo");if(go&&go.scrollIntoView)go.scrollIntoView({behavior:"smooth",block:"nearest"});
 agSay([["es",l],["en",q.full,.85]].concat(ok||wr?[]:[["es",q.why]]),null,{model:1});}
function agdEnd(){const T=AGDs,a=agSt(),p=prof(),pct=Math.round(T.ok/T.N*100);if(!a.dr)a.dr={};a.dr[T.k]=Math.max(a.dr[T.k]||0,pct);agStreak();const co=T.ok+2;p.coins+=co;p.xp+=20;save();if(pct>=70){sWIN();confetti(22);}agCleanup();const k=T.k;AGDs=null;agTheme();
 render(topbar("screenAgentTalk()")+'<div class="card endcard">'+agPic(a.ch,120,pct>=60?0:.6)+'<h2>'+pct+'%</h2><p style="margin-bottom:12px">'+T.ok+' de '+T.N+' a la primera · +'+co+' 🪙<br>'+(pct>=90?agP().bravo+" Ya puedes subir de nivel.":pct>=60?"Vas bien. Otra ronda y queda.":"Es de lo más difícil del "+agLN()+" para nosotros. Otra vez, sin afán.")+'</p><button class="tbtn acc" style="text-align:center" onclick="agdStart(\''+k+'\')">Otra ronda</button><button class="tbtn" style="text-align:center" onclick="screenAgentTalk()">Volver a mi '+agLN()+'</button></div>');agPortraits();}

/* ---------- entrada y nivel ---------- */
function screenIdioma(l){agSetLang(l);screenAgentTalk();}
function screenDeutsch(){screenIdioma("de");}
AG_PK.de={nm:"alemán",Nm:"Alemán",bcp:"de-DE",eng:"German",hint:"standard German, use du",sc:AGD_SCENES,fix:AGD_FIX,es:AGD_ES,pron:AGDP,pairs:AGDP_PAIRS,tx:AGDT,ex:AGDX,bank:AGD_BANK,top:AGD_TOPICS,dr:AGD_DR,dic:AGD_DIC,gk:"cas",keys:"äöüß",bravo:"Sehr gut!",
 dig:{"2":"zwei","3":"drei","4":"vier","5":"fünf","6":"sechs","7":"sieben","8":"acht","9":"neun","10":"zehn","11":"elf","12":"zwölf","20":"zwanzig","30":"dreissig","40":"vierzig"}};
function agdSetLv(l){agSt().lv=l;save();screenAgentTalk();}
