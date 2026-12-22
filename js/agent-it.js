"use strict";
/* ============ ITALIANO: paquete completo para el motor de idiomas (AG_PK.it) ============ */
const AGI_SC=[
 {id:"i1",lvl:"A1",ic:"👋",nm:"Nueva en el curso",turns:[
  {s:"Ciao! Sono nuovo qui. Come ti chiami?",t:"¡Hola! Soy nuevo aquí. ¿Cómo te llamas?",a:[["Mi chiamo {N}.","Me llamo {N}."],["Io sono {N}.","Yo soy {N}."]],x:["Me chiamo {N}.","«Me» se dice MI: mi chiamo.","Mi chiamo {N}."],k:/mi chiamo|sono|nome/},
  {s:"Piacere! Di dove sei?",t:"¡Mucho gusto! ¿De dónde eres?",a:[["Sono colombiana.","Soy colombiana."],["Vengo dalla Colombia. E tu?","Vengo de Colombia. ¿Y tú?"]],x:["Vengo de la Colombia.","Venir de = venire DA, y da + la se pega: dalla.","Vengo dalla Colombia."],k:/sono|vengo/},
  {s:"E dove abiti?",t:"¿Y dónde vives?",a:[["Abito in Colombia.","Vivo en Colombia."],["Abito in una grande città.","Vivo en una ciudad grande."]],x:["Abito en Colombia.","«En» se dice IN.","Abito in Colombia."],k:/abito|vivo|\bin \w+|\ba \w+/},
  {s:"Quanti anni hai?",t:"¿Cuántos años tienes?",a:[["Ho trent'anni.","Tengo treinta años."],["Ho quarant'anni.","Tengo cuarenta años."]],x:["Tengo trent'anni.","Tengo se dice «ho», del verbo avere. La H no suena.","Ho trent'anni."],k:/\bho\b|anni/},
  {s:"Quali lingue parli?",t:"¿Qué idiomas hablas?",a:[["Parlo spagnolo e un po' di italiano.","Hablo español y un poco de italiano."],["Spagnolo, e sto imparando l'italiano.","Español, y estoy aprendiendo italiano."]],x:["Hablo spagnolo e un po' di italiano.","Hablar es «parlare»: io PARLO.","Parlo spagnolo e un po' di italiano."],k:/parlo|spagnolo|italiano|inglese|imparando/}]},
 {id:"i2",lvl:"A1",ic:"☕",nm:"En la cafetería",turns:[
  {s:"Buongiorno! Che cosa prende?",t:"¡Buenos días! ¿Qué va a tomar?",a:[["Vorrei un caffè, per favore.","Quisiera un café, por favor."],["Un succo d'arancia, per favore.","Un jugo de naranja, por favor."]],x:["Vorrei un caffè, por favore.","Por favor es PER favore.","Vorrei un caffè, per favore."],k:/caffè|succo|acqua|tè|latte|cappuccino/},
  {s:"Con latte e zucchero?",t:"¿Con leche y azúcar?",a:[["Solo con latte, per favore.","Solo con leche, por favor."],["Senza zucchero, per favore.","Sin azúcar, por favor."]],x:["Sin zucchero, per favore.","«Sin» se dice SENZA.","Senza zucchero, per favore."],k:/latte|zucchero|senza|sì|no/},
  {s:"Vuole anche qualcosa da mangiare?",t:"¿Quiere también algo de comer?",a:[["Sì, un cornetto, per favore.","Sí, un croissant, por favor."],["No, grazie. Non ho fame.","No, gracias. No tengo hambre."]],x:["No, grazie. No ho fame.","NO es para responder. Para negar un verbo se usa NON: non ho fame.","No, grazie. Non ho fame."],k:/sì|no|cornetto|panino|torta|grazie|fame/},
  {s:"Ecco a Lei! È buono?",t:"¡Aquí tiene! ¿Está rico?",a:[["Sì, è buonissimo!","¡Sí, está riquísimo!"],["È molto buono.","Está muy rico."]],x:["Sta molto buono.","Para decir cómo está algo se usa essere: È buono.","È molto buono."],k:/sì|buon|ottimo|delizioso/},
  {s:"Sono sei euro. Paga in contanti o con la carta?",t:"Son seis euros. ¿Paga en efectivo o con tarjeta?",a:[["Con la carta, per favore.","Con tarjeta, por favor."],["Pago in contanti.","Pago en efectivo."]],x:["Pago in effettivo.","En efectivo se dice «in contanti».","Pago in contanti."],k:/carta|contanti/}]},
 {id:"i3",lvl:"A1",ic:"🛒",nm:"En el mercado",turns:[
  {s:"Buongiorno! Posso aiutarla?",t:"¡Buenos días! ¿Puedo ayudarle?",a:[["Sì, cerco il pane.","Sí, busco el pan."],["Sì, dov'è il latte?","Sí, ¿dónde está la leche?"]],x:["Sì, dov'è la latte?","Leche es masculino en italiano: IL latte.","Sì, dov'è il latte?"],k:/cerco|dov|vorrei|sì|no/},
  {s:"È lì, a sinistra. Altro?",t:"Está allí, a la izquierda. ¿Algo más?",a:[["Sì, vorrei sei uova.","Sí, quisiera seis huevos."],["No, grazie, è tutto.","No, gracias, es todo."]],x:["Sì, vorrei sei uovos.","El plural italiano no lleva S. Un uovo, due UOVA.","Sì, vorrei sei uova."],k:/sì|no|vorrei|tutto|grazie/},
  {s:"Le mele oggi costano poco. Quante ne vuole?",t:"Las manzanas hoy cuestan poco. ¿Cuántas quiere?",a:[["Un chilo di mele, per favore.","Un kilo de manzanas, por favor."],["Quattro mele, per favore.","Cuatro manzanas, por favor."]],x:["Quattro melas, per favore.","Sin S: una mela, quattro MELE.","Quattro mele, per favore."],k:/chilo|mele|due|tre|quattro|cinque|sei/},
  {s:"Vuole un sacchetto?",t:"¿Quiere una bolsa?",a:[["No, ho una borsa.","No, tengo un bolso."],["Sì, per favore.","Sí, por favor."]],x:["No, tengo una borsa.","Tengo es HO.","No, ho una borsa."],k:/sì|no|borsa|grazie/},
  {s:"Grazie! Buona giornata!",t:"¡Gracias! ¡Que tenga buen día!",a:[["Grazie, altrettanto!","¡Gracias, igualmente!"],["Arrivederci, a presto!","¡Hasta luego, hasta pronto!"]],x:["Arrivederci, hasta presto!","Hasta pronto es A PRESTO.","Arrivederci, a presto!"],k:/grazie|altrettanto|arrivederci|presto|ciao/}]},
 {id:"i4",lvl:"A1",ic:"👨‍👩‍👧",nm:"Fotos de la familia",turns:[
  {s:"Che bella foto! Chi è?",t:"¡Qué linda foto! ¿Quién es?",a:[["È mia madre.","Es mi mamá."],["È mio figlio.","Es mi hijo."]],x:["È la mia madre.","Con un familiar en singular no va artículo: mia madre.","È mia madre."],k:/mia|mio|miei/},
  {s:"Hai fratelli o sorelle?",t:"¿Tienes hermanos o hermanas?",a:[["Sì, ho un fratello.","Sí, tengo un hermano."],["No, sono figlia unica.","No, soy hija única."]],x:["Sì, ho un hermano.","Hermano es «fratello»; hermana, «sorella».","Sì, ho un fratello."],k:/sì|no|fratell|sorell|unic/},
  {s:"E hai figli?",t:"¿Y tienes hijos?",a:[["Sì, ho due figli.","Sí, tengo dos hijos."],["No, non ho figli.","No, no tengo hijos."]],x:["Sì, ho dos figli.","Dos es DUE.","Sì, ho due figli."],k:/sì|no|figli/},
  {s:"Che cosa fate nel fine settimana?",t:"¿Qué hacen ustedes el fin de semana?",a:[["Andiamo al parco.","Vamos al parque."],["Cuciniamo insieme.","Cocinamos juntos."]],x:["Vamos al parco.","Vamos es ANDIAMO, del verbo andare.","Andiamo al parco."],k:/\w+iamo/},
  {s:"Che bello! Com'è la tua famiglia?",t:"¡Qué bueno! ¿Cómo es tu familia?",a:[["La mia famiglia è grande e allegra.","Mi familia es grande y alegre."],["È piccola, ma molto unita.","Es pequeña, pero muy unida."]],x:["È piccola, pero molto unita.","«Pero» se dice MA (o «però», con acento al final).","È piccola, ma molto unita."],k:/grande|piccola|allegra|unita|bella/}]},
 {id:"i5",lvl:"A1",ic:"⏰",nm:"Mi día",turns:[
  {s:"Buongiorno! A che ora ti svegli?",t:"¡Buenos días! ¿A qué hora te despiertas?",a:[["Mi sveglio alle sei.","Me despierto a las seis."],["Alle sette.","A las siete."]],x:["Mi sveglio a le sei.","A + le se pega: ALLE sei.","Mi sveglio alle sei."],k:/alle|sveglio|presto|tardi/},
  {s:"Che cosa mangi a colazione?",t:"¿Qué comes al desayuno?",a:[["Mangio pane e formaggio.","Como pan y queso."],["Mangio un uovo e bevo un caffè.","Como un huevo y tomo un café."]],x:["Come pane e formaggio.","«Come» significa CÓMO. Yo como es «io MANGIO».","Mangio pane e formaggio."],k:/mangio|bevo|pane|caffè|uovo|frutta|niente/},
  {s:"E il pomeriggio che cosa fai?",t:"¿Y en la tarde qué haces?",a:[["Il pomeriggio lavoro in ufficio.","En la tarde trabajo en la oficina."],["Lavoro a casa.","Trabajo en la casa."]],x:["Il pomeriggio lavoro in officina.","«Officina» es un TALLER. La oficina es «l'ufficio».","Il pomeriggio lavoro in ufficio."],k:/lavoro|studio|cucino|vado/},
  {s:"Quando studi l'italiano?",t:"¿Cuándo estudias italiano?",a:[["Studio la sera.","Estudio en la noche."],["Dopo il lavoro, la sera.","Después del trabajo, en la noche."]],x:["Studio in la sera.","Con las partes del día basta el artículo: studio LA SERA.","Studio la sera."],k:/sera|mattina|pomeriggio|notte|dopo|giorno/},
  {s:"Bravissima! E a che ora vai a dormire?",t:"¡Muy bien! ¿Y a qué hora te vas a dormir?",a:[["Vado a dormire alle undici.","Me voy a dormir a las once."],["Molto tardi, a mezzanotte.","Muy tarde, a la medianoche."]],x:["Voy a dormire alle undici.","Voy es VADO.","Vado a dormire alle undici."],k:/vado|alle|tardi|presto|mezzanotte/}]},
 {id:"i6",lvl:"A2",ic:"🩺",nm:"Donde el médico",turns:[
  {s:"Buonasera. Che cosa si sente?",t:"Buenas tardes. ¿Qué siente?",a:[["Ho mal di testa.","Tengo dolor de cabeza."],["Ho mal di gola.","Tengo dolor de garganta."]],x:["Ho dolore de cabeza.","Lo natural es «avere mal di»: ho MAL DI TESTA.","Ho mal di testa."],k:/mal|male|febbre|tosse|malat|influenza/},
  {s:"Da quando ha questo dolore?",t:"¿Desde cuándo tiene ese dolor?",a:[["Da ieri sera.","Desde anoche."],["Da due giorni.","Desde hace dos días."]],x:["Desde ieri sera.","«Desde» y «hace» son una sola palabra: DA.","Da ieri sera."],k:/\bda\b|ieri|settimana/},
  {s:"Ha anche la febbre?",t:"¿Tiene también fiebre?",a:[["Sì, un po' di febbre.","Sí, un poco de fiebre."],["No, non ho la febbre.","No, no tengo fiebre."]],x:["No, no ho la febbre.","El segundo «no» acompaña al verbo: NON ho.","No, non ho la febbre."],k:/sì|no|febbre/},
  {s:"Prende qualche medicina?",t:"¿Toma algún medicamento?",a:[["No, non prendo niente.","No, no tomo nada."],["Sì, prendo una pastiglia al giorno.","Sí, tomo una pastilla al día."]],x:["Sì, tomo una pastiglia al giorno.","Tomar (medicinas, café, el bus) es PRENDERE: prendo.","Sì, prendo una pastiglia al giorno."],k:/sì|no|prendo|medicina|pastiglia/},
  {s:"Deve riposare e bere molta acqua.",t:"Tiene que descansar y tomar mucha agua.",a:[["Va bene, resto a casa.","Está bien, me quedo en casa."],["Posso lavorare domani?","¿Puedo trabajar mañana?"]],x:["Va bene, quedo a casa.","Quedarse es RESTARE: resto a casa.","Va bene, resto a casa."],k:/resto|casa|posso|grazie|bene/}]},
 {id:"i7",lvl:"A2",ic:"🚆",nm:"En la estación",turns:[
  {s:"Buongiorno! Dove vuole andare?",t:"¡Buenos días! ¿A dónde quiere ir?",a:[["Vorrei andare a Roma.","Quisiera ir a Roma."],["A Firenze, per favore.","A Florencia, por favor."]],x:["Vorrei andare in Roma.","Con ciudades se usa A: a Roma. Con países, IN: in Italia.","Vorrei andare a Roma."],k:/\ba \w+|vorrei/},
  {s:"Solo andata o andata e ritorno?",t:"¿Solo ida o ida y vuelta?",a:[["Andata e ritorno, per favore.","Ida y vuelta, por favor."],["Solo andata, per favore.","Solo ida, por favor."]],x:["Andata e vuelta, per favore.","Vuelta (regreso) es RITORNO.","Andata e ritorno, per favore."],k:/andata|ritorno/},
  {s:"Per quale giorno?",t:"¿Para qué día?",a:[["Per venerdì, per favore.","Para el viernes, por favor."],["Per domani mattina.","Para mañana en la mañana."]],x:["Para venerdì, per favore.","Para y por suelen ser la misma palabra: PER.","Per venerdì, per favore."],k:/dì\b|sabato|domenica|domani|oggi/},
  {s:"Il treno parte alle otto. Va bene?",t:"El tren sale a las ocho. ¿Está bien?",a:[["Va bene, nessun problema.","Está bien, ningún problema."],["C'è un treno più tardi?","¿Hay un tren más tarde?"]],x:["È un treno più tardi?","«Hay» se dice C'È (uno) o CI SONO (varios).","C'è un treno più tardi?"],k:/bene|problema|c'è|treno|perfetto/},
  {s:"Il binario è il numero sette.",t:"El andén es el número siete.",a:[["Grazie mille per l'aiuto!","¡Mil gracias por la ayuda!"],["Quanto dura il viaggio?","¿Cuánto dura el viaje?"]],x:["Muchas grazie per l'aiuto!","Muchas gracias es «grazie mille» o «molte grazie».","Grazie mille per l'aiuto!"],k:/grazie|quanto|dove|aiuto/}]},
 {id:"i8",lvl:"A2",ic:"🏠",nm:"Buscar apartamento",turns:[
  {s:"Salve! Le interessa l'appartamento?",t:"¡Hola! ¿Le interesa el apartamento?",a:[["Sì, è ancora libero?","Sí, ¿todavía está libre?"],["Sì, ho visto l'annuncio su internet.","Sí, vi el anuncio en internet."]],x:["Sì, ho veduto l'annuncio en internet.","«En internet» es SU internet, y «visto» es la forma normal.","Sì, ho visto l'annuncio su internet."],k:/sì|ancora|libero|annuncio|visto/},
  {s:"Sì! Ha tre camere. Quante persone siete?",t:"¡Sí! Tiene tres habitaciones. ¿Cuántas personas son?",a:[["Siamo in tre.","Somos tres."],["Abito da sola.","Vivo sola."]],x:["Siamo tre personas.","Sin S en el plural: tre PERSONE. O más natural: siamo in tre.","Siamo in tre."],k:/siamo|sola|solo|person/},
  {s:"Avete animali?",t:"¿Tienen animales?",a:[["No, non abbiamo animali.","No, no tenemos animales."],["Sì, abbiamo un cane piccolo.","Sí, tenemos un perro pequeño."]],x:["Sì, tenemos un cane piccolo.","Tenemos es ABBIAMO, del verbo avere.","Sì, abbiamo un cane piccolo."],k:/sì|no|gatt|can[ei]|animali/},
  {s:"L'affitto è di ottocento euro. Ha qualche domanda?",t:"El arriendo es de ochocientos euros. ¿Tiene alguna pregunta?",a:[["Quando posso vedere l'appartamento?","¿Cuándo puedo ver el apartamento?"],["Le spese sono incluse?","¿Los gastos están incluidos?"]],x:["Quando posso guardare l'appartamento?","Guardare es quedarse MIRANDO. Ver es VEDERE.","Quando posso vedere l'appartamento?"],k:/quando|posso|spese|no|dove/},
  {s:"Va bene sabato?",t:"¿Está bien el sábado?",a:[["Sì, sabato va benissimo.","Sí, el sábado está perfecto."],["Sabato non posso, purtroppo.","El sábado no puedo, lamentablemente."]],x:["Sì, il sabato va benissimo.","«Il sabato» es TODOS los sábados. Este sábado es solo SABATO.","Sì, sabato va benissimo."],k:/sì|no|sabato|domenica|bene/}]},
 {id:"i9",lvl:"A2",ic:"🎬",nm:"¿Qué hiciste el fin de semana?",turns:[
  {s:"Ciao! Che cosa hai fatto nel fine settimana?",t:"¡Hola! ¿Qué hiciste el fin de semana?",a:[["Sono andata al cinema.","Fui a cine."],["Ho visitato la mia famiglia.","Visité a mi familia."]],x:["Ho andato al cinema.","Los verbos de movimiento usan ESSERE: SONO andata.","Sono andata al cinema."],k:/sono|\bho\b|niente/},
  {s:"Bello! Con chi sei andata?",t:"¡Qué bien! ¿Con quién fuiste?",a:[["Con mio fratello.","Con mi hermano."],["Con un'amica.","Con una amiga."]],x:["Con il mio fratello.","Familiar en singular, sin artículo: con MIO fratello.","Con mio fratello."],k:/con \w+|sola|solo/},
  {s:"E che cosa avete mangiato?",t:"¿Y qué comieron?",a:[["Abbiamo mangiato la pizza.","Comimos pizza."],["Abbiamo cucinato a casa.","Cocinamos en la casa."]],x:["Siamo mangiato la pizza.","Mangiare usa AVERE: ABBIAMO mangiato.","Abbiamo mangiato la pizza."],k:/mangiato|cucinato|pizza|niente/},
  {s:"Domenica ti sei svegliata presto?",t:"¿El domingo te despertaste temprano?",a:[["No, ho dormito fino a tardi.","No, dormí hasta tarde."],["Sì, mi sono svegliata alle sette.","Sí, me desperté a las siete."]],x:["Sì, mi ho svegliata alle sette.","Los verbos con «mi, ti, si» usan ESSERE: mi SONO svegliata.","Sì, mi sono svegliata alle sette."],k:/sì|no|dormito|svegliat/},
  {s:"E il prossimo fine settimana?",t:"¿Y el próximo fin de semana?",a:[["Resto a casa.","Me quedo en casa."],["Vado al mare.","Voy al mar."]],x:["Vado a la mare.","Mar es masculino: IL mare. A + il = AL.","Vado al mare."],k:/resto|vado|vogli|vorrei|niente/}]},
 {id:"i10",lvl:"B1",ic:"💼",nm:"Entrevista de trabajo",turns:[
  {s:"Grazie di essere venuta. Mi parli un po' di Lei.",t:"Gracias por venir. Hábleme un poco de usted.",a:[["Lavoro in un ufficio da cinque anni.","Trabajo en una oficina hace cinco años."],["Ho molta esperienza con i dati.","Tengo mucha experiencia con los datos."]],x:["Ho lavorato in un ufficio per cinque anni e ancora lavoro lì.","Si aún sigues, va en presente con DA: LAVORO DA cinque anni.","Lavoro in un ufficio da cinque anni."],k:/lavoro|esperienza|studiato|sono/},
  {s:"Perché vuole lavorare da noi?",t:"¿Por qué quiere trabajar con nosotros?",a:[["Perché voglio crescere professionalmente.","Porque quiero crecer profesionalmente."],["Perché l'azienda mi piace molto.","Porque la empresa me gusta mucho."]],x:["Perché mi piacciono molto l'azienda.","Una sola cosa: mi PIACE. Varias: mi PIACCIONO.","Perché l'azienda mi piace molto."],k:/perché/},
  {s:"Quali sono i Suoi punti di forza?",t:"¿Cuáles son sus fortalezas?",a:[["Sono affidabile e imparo in fretta.","Soy confiable y aprendo rápido."],["Lavoro bene in gruppo.","Trabajo bien en grupo."]],x:["Lavoro buono in gruppo.","Con un verbo va BENE. «Buono» acompaña a un nombre.","Lavoro bene in gruppo."],k:/sono|gruppo|fretta|organizzat|puntuale/},
  {s:"E come gestisce lo stress?",t:"¿Y cómo maneja el estrés?",a:[["Organizzo il mio tempo e resto calma.","Organizo mi tiempo y mantengo la calma."],["Faccio una lista delle priorità.","Hago una lista de las prioridades."]],x:["Faccio una lista delle prioritàs.","Las palabras con tilde al final no cambian: la priorità, le PRIORITÀ.","Faccio una lista delle priorità."],k:/calm|organizz|lista|respiro|pausa/},
  {s:"Ha qualche domanda per noi?",t:"¿Tiene alguna pregunta para nosotros?",a:[["Sì, quando potrei cominciare?","Sí, ¿cuándo podría empezar?"],["Quante persone ci sono nel gruppo?","¿Cuántas personas hay en el grupo?"]],x:["Sì, quando potrei empezare?","Empezar es «cominciare» o «iniziare».","Sì, quando potrei cominciare?"],k:/quando|come|quant|qual|no/}]},
 {id:"i11",lvl:"B1",ic:"🏨",nm:"Reclamo en el hotel",turns:[
  {s:"Reception, buonasera. Come posso aiutarla?",t:"Recepción, buenas noches. ¿Cómo puedo ayudarle?",a:[["La doccia della mia camera non funziona.","La ducha de mi habitación no funciona."],["C'è molto rumore nella mia camera.","Hay mucho ruido en mi habitación."]],x:["C'è molto rumore in la mia camera.","In + la se pega: NELLA mia camera.","C'è molto rumore nella mia camera."],k:/funziona|rumore|rott|sporc|fredd|problema/},
  {s:"Mi dispiace molto. Da quando?",t:"Lo siento mucho. ¿Desde cuándo?",a:[["Da quando sono arrivata.","Desde que llegué."],["Da stamattina.","Desde esta mañana."]],x:["Da quando ho arrivata.","Arrivare usa ESSERE: SONO arrivata.","Da quando sono arrivata."],k:/\bda\b|ieri|oggi/},
  {s:"Posso mandare un tecnico. Le va bene?",t:"Puedo mandar un técnico. ¿Le parece bien?",a:[["Sì, sarebbe perfetto.","Sí, sería perfecto."],["Preferirei cambiare camera.","Preferiría cambiar de habitación."]],x:["Preferirei cambiare di la camera.","Se dice directo: CAMBIARE CAMERA.","Preferirei cambiare camera."],k:/sarebbe|prefer|sì|no|vorrei/},
  {s:"Purtroppo un'altra camera è libera solo domani.",t:"Lamentablemente otra habitación queda libre solo mañana.",a:[["Allora aspetto fino a domani.","Entonces espero hasta mañana."],["Allora vorrei uno sconto.","Entonces quisiera un descuento."]],x:["Allora vorrei un sconto.","Antes de S + consonante va UNO: uno sconto.","Allora vorrei uno sconto."],k:/allora|sconto|aspetto|peccato/},
  {s:"Possiamo farle uno sconto del venti per cento. D'accordo?",t:"Podemos hacerle un descuento del veinte por ciento. ¿De acuerdo?",a:[["D'accordo, molte grazie.","De acuerdo, muchas gracias."],["Sì, accetto volentieri.","Sí, acepto con gusto."]],x:["Sono de accordo, molte grazie.","Se escribe con apóstrofo: D'ACCORDO.","D'accordo, molte grazie."],k:/accordo|accetto|sì|no|grazie/}]},
 {id:"i12",lvl:"B1",ic:"🌆",nm:"¿Ciudad o campo?",turns:[
  {s:"Secondo me la vita in campagna è migliore. Che cosa ne pensi?",t:"Para mí la vida en el campo es mejor. ¿Qué piensas?",a:[["Non sono d'accordo.","No estoy de acuerdo."],["Hai ragione.","Tienes razón."]],x:["Sei ragione.","Tener razón es AVERE ragione: HAI ragione.","Hai ragione."],k:/accordo|ragione|penso|vero|dipende/},
  {s:"Perché? In città c'è troppo rumore!",t:"¿Por qué? ¡En la ciudad hay demasiado ruido!",a:[["È vero, ma c'è più lavoro.","Es cierto, pero hay más trabajo."],["Sì, ma in città c'è più cultura.","Sí, pero en la ciudad hay más cultura."]],x:["Sì, ma in città c'è mas cultura.","Más es PIÙ.","Sì, ma in città c'è più cultura."],k:/\bma\b|però|vero|perché/},
  {s:"E gli affitti? Sono carissimi!",t:"¿Y los arriendos? ¡Son carísimos!",a:[["Preferisco comunque vivere in città.","De todas formas prefiero vivir en la ciudad."],["Sì, in campagna costa meno.","Sí, en el campo cuesta menos."]],x:["Sì, in campagna costa menos.","Menos es MENO, sin S.","Sì, in campagna costa meno."],k:/comunque|meno|caro|vero|ma/},
  {s:"Che cosa faresti se avessi molti soldi?",t:"¿Qué harías si tuvieras mucha plata?",a:[["Comprerei una casa al mare.","Compraría una casa en el mar."],["Viaggerei per tutto il mondo.","Viajaría por todo el mundo."]],x:["Compraria una casa al mare.","El condicional italiano termina en -REI: comprerei.","Comprerei una casa al mare."],k:/\w+rei\b/},
  {s:"Va bene. E se vivessimo vicino alla città?",t:"Está bien. ¿Y si viviéramos cerca de la ciudad?",a:[["Buona idea, mi sembra giusto.","Buena idea, me parece justo."],["Forse sì, l'idea mi piace.","Tal vez sí, la idea me gusta."]],x:["Tal vez sì, l'idea mi piace.","Tal vez es FORSE.","Forse sì, l'idea mi piace."],k:/idea|sì|forse|giusto|no/}]}];
const AGI_FIX=[
 [/\bho (andat|venut|arrivat|partit|uscit|tornat|stat|entrat|nat)([oaie])\b/i,function(m){return "sono "+m[1].toLowerCase()+m[2];},"Los verbos de movimiento y de estado usan ESSERE en el pasado."],
 [/\b(mi|ti|si) (ho|hai|ha) (\S+at[oa])\b/i,function(m){return m[1]+" "+{ho:"sono",hai:"sei",ha:"è"}[m[2].toLowerCase()]+" "+m[3];},"Con mi, ti, si el pasado va con ESSERE."],
 [/\b(?:il|la) (mi[oa]|tu[oa]|su[oa]) (madre|padre|fratello|sorella|figlio|figlia|marito|moglie|zio|zia|nonno|nonna)\b/i,function(m){return m[1]+" "+m[2];},"Con un familiar en singular no va artículo."],
 [/\bun (st\w+|sc\w+|sp\w+|z\w+|psicolog\w+)/i,function(m){return "uno "+m[1];},"Antes de S + consonante o de Z va UNO."],
 [/\bil (st\w+|sp\w+|z\w+|psicolog\w+)/i,function(m){return "lo "+m[1];},"Antes de S + consonante o de Z va LO."],
 [/\bin (il|la|le|i|gli) (\S+)/i,function(m){return {il:"nel",la:"nella",le:"nelle",i:"nei",gli:"negli"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"In se pega con el artículo: nel, nella…"],
 [/\bdi (il|la|le|i|gli) (\S+)/i,function(m){return {il:"del",la:"della",le:"delle",i:"dei",gli:"degli"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"Di se pega con el artículo: del, della…"],
 [/\ba (il|la|le|gli) (\S+)/i,function(m){return {il:"al",la:"alla",le:"alle",gli:"agli"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"A se pega con el artículo: al, alla, alle…"],
 [/\bno (ho|hai|ha|è|sono|posso|voglio|so|mi|parlo|capisco|c'è|abbiamo)\b/i,function(m){return "non "+m[1];},"NO es la respuesta; para negar el verbo se usa NON."],
 [/\bin (Roma|Milano|Firenze|Napoli|Venezia|Torino|Bologna|Bogotá)\b/i,function(m){return "a "+m[1];},"Con ciudades se usa A; con países, IN."],
 [/\bmi piace (i|gli|le) (\S+)/i,function(m){return "mi piacciono "+m[1]+" "+m[2].replace(/[.,!?]/g,"");},"Si te gustan varias cosas: mi piacciono."],
 [/\bpiù buon[oa]\b/i,function(){return "migliore (o più buono, solo de sabor)";},"Mejor = migliore."],
 [/\bsono (fame|sete|sonno|paura|caldo|freddo|\d+ anni)\b/i,function(m){return "ho "+m[1];},"Hambre, sed, frío y años se TIENEN: ho."],
 [/\b(yo|muy|hasta|ayer|donde|hago|tengo|quiero|hablo|puedo|también|hoy|ahora|gracias|mañana|voy|vamos|dos|más|menos|sin|estoy|pero)\b/i,function(m){return {yo:"io",muy:"molto",hasta:"fino a",ayer:"ieri",donde:"dove",hago:"faccio",tengo:"ho",quiero:"voglio",hablo:"parlo",puedo:"posso","también":"anche",hoy:"oggi",ahora:"adesso",gracias:"grazie","mañana":"domani",voy:"vado",vamos:"andiamo",dos:"due","más":"più",menos:"meno",sin:"senza",estoy:"sto / sono",pero:"ma"}[m[1].toLowerCase()];},"Se te coló una palabra en español."]];
const AGI_ES=/(^|\s)(hola|yo|quiero|gracias|me llamo|tengo|estoy|soy|bien|gusta|pero|para|el|los|las|muy|buenos|buenas|adiós|cómo|años|necesito|puedo|usted|no sé|se dice|en|por|una vez)(?=\s|[.,!?]|$)/gi;
const AGI_PR=[
 {id:"idb",ic:"🥁",nm:"Consonantes dobles",tip:"La doble se sostiene: haz una pausita antes de soltarla. Nonno (abuelo) no es nono (noveno).",re:/([bcdfglmnprstvz])\1/,teen:[["Mio nonno è simpatico","mi abuelo es simpático"],["Una bella ragazza","una muchacha linda"],["Il gatto è sul tetto","el gato está en el techo"],["Sette mamme allegre","siete mamás alegres"],["Un piatto di fettuccine","un plato de fettuccine"],["Mezzanotte e mezza","las doce y media de la noche"]]},
 {id:"igl",ic:"👨‍👩‍👧",nm:"GLI",tip:"Pega la lengua al paladar y di «li» muy suave: famiglia, figlio. La G no suena.",re:/gli/,teen:[["La mia famiglia","mi familia"],["Voglio l'aglio","quiero el ajo"],["Mio figlio è a Cagliari","mi hijo está en Cagliari"],["Gli amici di luglio","los amigos de julio"],["Una bottiglia verde","una botella verde"],["Meglio il foglio bianco","mejor la hoja blanca"]]},
 {id:"ign",ic:"🍝",nm:"GN = Ñ",tip:"GN suena igual que nuestra Ñ: gnocchi es «ñoqui», signora es «siñora».",re:/gn/,teen:[["Gli gnocchi della signora","los ñoquis de la señora"],["Ogni mattina","cada mañana"],["Un bagno in montagna","un baño en la montaña"],["Il mio compagno spagnolo","mi compañero español"],["Lavagna e disegno","tablero y dibujo"],["Sogno la Spagna","sueño con España"]]},
 {id:"ich",ic:"🔑",nm:"CHE, CHI, GHE",tip:"Al revés que en español: CHE y CHI suenan «ke» y «ki». GHE y GHI suenan «gue» y «gui».",re:/ch|gh/,teen:[["Chi ha le chiavi?","¿quién tiene las llaves?"],["Che bella chiesa","qué iglesia tan linda"],["Gli spaghetti di Michele","los espaguetis de Michele"],["Due chili di zucchero","dos kilos de azúcar"],["Perché chiudi gli occhi?","¿por qué cierras los ojos?"],["Il ghiaccio è freddo","el hielo está frío"]]},
 {id:"ici",ic:"🍦",nm:"CE, CI, GE, GI",tip:"CE y CI suenan como nuestra CH: ciao, cena. GE y GI suenan como la «y» fuerte: gelato, giorno.",re:/c[ei]|g[ei]/,teen:[["Buongiorno, amici","buenos días, amigos"],["Ci vediamo a cena","nos vemos en la cena"],["Un gelato al cioccolato","un helado de chocolate"],["Oggi mangio cinque ciliegie","hoy como cinco cerezas"],["La luce gialla","la luz amarilla"],["Giulia cerca il giornale","Giulia busca el periódico"]]},
 {id:"isc",ic:"🐟",nm:"SCE y SCI",tip:"SCE y SCI suenan «she» y «shi», como pidiendo silencio. Pero SCHE y SCHI son «ske» y «ski».",re:/sc[ei]|sch/,teen:[["Il pesce è fresco","el pescado está fresco"],["Esco con una sciarpa","salgo con una bufanda"],["Lascia la maschera","deja la máscara"],["L'ascensore scende","el ascensor baja"],["Conosci la scienza?","¿conoces la ciencia?"],["Uno schermo e uno scivolo","una pantalla y un rodadero"]]},
 {id:"iz",ic:"⚡",nm:"Z y S",tip:"La Z suena «ts» o «ds», nunca como S: grazie es «gratsie», zero es «dsero». Entre vocales la S suele vibrar: casa.",re:/z|[aeiou]s[aeiou]/,teen:[["Grazie, zio","gracias, tío"],["La pizza è pronta","la pizza está lista"],["Una piazza rosa","una plaza rosada"],["Lo zaino è a casa","el morral está en la casa"],["Mezzo chilo di zucchine","medio kilo de calabacines"],["La stazione è vicina","la estación está cerca"]]}];
const AGI_PAIRS=[["nono","nonno","noveno","abuelo"],["pala","palla","pala","balón"],["casa","cassa","casa","caja"],["sete","sette","sed","siete"],["capello","cappello","un pelo","sombrero"],["note","notte","notas","noche"],["papa","pappa","el papa","papilla"],["caro","carro","caro, querido","carreta"],["pena","penna","pena","esfero"],["copia","coppia","copia","pareja"],["pesce","pesche","pescado","duraznos"],["chi","ci","quién","nos, allí"],["polo","pollo","polo","pollo"],["fato","fatto","destino","hecho"],["camino","cammino","chimenea","camino"],["dita","ditta","dedos","empresa"],["vale","valle","vale","valle"],["tuta","tutta","sudadera","toda"]];
const AGI_TX=agrTx("i",{
 g1:{nm:"La gatta sul treno",n:{a:["Lena è sul treno per Bologna.","Sotto il sedile vede una piccola gatta.","La gatta ha una borsa rossa.",["Aprire la borsa","Cercare il controllore"]],
  b:["Nella borsa c'è una lettera.","Nella lettera c'è scritto: Mi chiamo Mia e viaggio da sola.","Lena ride.",["Andare con Mia a Bologna","Scendere alla prossima stazione"]],
  c:["Il controllore arriva e vede la gatta.","Dice: La gatta ha un biglietto!","Lena non capisce niente.",["Leggere il biglietto","Ringraziare il controllore"]],
  b1:["A Bologna aspetta una signora.","Grida: Mia, finalmente!","La signora invita Lena a prendere un caffè."],b2:["Lena e Mia scendono.","Piove, e non hanno un ombrello.","Poi arriva un taxi, e anche l'autista è un gatto."],
  c1:["Sul biglietto c'è scritto: prima classe.","Mia ha un posto migliore di Lena!","Adesso sono sedute insieme in prima classe."],c2:["Il controllore dice: Nessun problema, Mia viaggia ogni giorno.","Lavora a Bologna.","Lena ha molte domande, ma Mia dorme già."]},
  q:[["Dove va il treno?",["A Bologna","A Roma","A casa"]],["Che cosa ha la gatta?",["Una borsa rossa","Un cappello blu","Un piccolo cane"]]]},
 g2:{nm:"Il frigorifero vuoto",n:{a:["È domenica, e Paul ha una gran fame.","Apre il frigorifero: è vuoto!","C'è solo un uovo e un foglietto.",["Leggere il foglietto","Cucinare l'uovo"]],
  r:["Sul foglietto c'è scritto: Vieni in giardino.","Paul non conosce la scrittura.","Prende la giacca.",["Andare in giardino","Chiedere al vicino"]],e:["L'acqua è calda.","Allora l'uovo fa un rumore: Toc, toc!","Paul ha un po' di paura.",["Aprire l'uovo","Mettere l'uovo in un panno caldo"]],
  r1:["In giardino c'è una grande tavola.","Ci sono tutti gli amici e gridano: Sorpresa!","Oggi è il compleanno di Paul."],r2:["Il vicino ride e dice: Il foglietto è per me!","Dà a Paul un piatto di minestra.","Mangiano insieme e parlano a lungo."],
  e1:["Nell'uovo c'è un piccolo uccello.","Dice: Buongiorno, anch'io ho fame.","Domani Paul compra il pane per due."],e2:["Paul aspetta tutta la notte.","La mattina c'è un uccello giallo sul tavolo.","Paul non è più solo."]},
  q:[["Che cosa c'è nel frigorifero?",["Un uovo e un foglietto","Pane e formaggio","Solo latte"]],["Che giorno è oggi?",["Domenica","Lunedì","Venerdì"]]]},
 g3:{nm:"Il messaggio sbagliato",n:{a:["Ieri sera Nora ha ricevuto un messaggio.","Diceva: Ho messo la chiave sotto il fiore.","Nora non conosceva il numero.",["Rispondere","Andare al fiore davanti alla casa"]],
  w:["Ha scritto: Credo che non fosse per me.","Un minuto dopo è arrivata una risposta.","Invece sì, Nora, il messaggio è per te.",["Chiedere: chi sei?","Spegnere il telefono"]],f:["Davanti alla casa era buio e silenzioso.","Sotto il fiore ha trovato davvero una chiave.","Era vecchia e molto pesante.",["Provare la chiave in cantina","Portare la chiave alla polizia"]],
  w1:["Sono tuo nonno, ha scritto.","Aveva un telefono per la prima volta.","Nora ha riso e lo ha chiamato subito."],w2:["Nora ha dormito male.","La mattina la vicina ha suonato e ha chiesto della chiave.","Anche sua sorella si chiama Nora."],
  f1:["In cantina c'era una piccola porta.","Dietro, Nora ha trovato cento vecchi libri.","In ogni libro c'era il suo nome."],f2:["Il poliziotto ha guardato la chiave a lungo.","Ha detto: La cerchiamo da vent'anni.","Il giorno dopo Nora era sul giornale."]},
  q:[["Dov'era la chiave?",["Sotto il fiore","In macchina","In cucina"]],["Quando ha ricevuto il messaggio?",["Ieri sera","Stamattina","Un anno fa"]],["¿Qué quiere decir «pesante»?",["que pesa mucho","que molesta mucho","que está sucia"]]]},
 g4:{nm:"L'ultimo treno",n:{a:["Quando Jonas è arrivato alla stazione, l'ultimo treno era già partito.","Sulla panchina era seduta una donna che aveva una valigia senza maniglia.","Gli ha chiesto se potesse aiutarla.",["Portare la valigia","Rifiutare con gentilezza"]],
  h:["La valigia era così leggera che sembrava vuota.","Raccolgo storie, ha spiegato la donna, e oggi me ne manca ancora una.","Jonas non sapeva che cosa dire.",["Raccontarle una storia vera","Inventare una storia"]],n:["La donna ha sorriso, anche se lui aveva detto di no.","Poi gli ha dato un biglietto su cui c'era solo un orario.","Era esattamente l'ora in cui era partito il suo treno.",["Guardare l'orologio","Buttare via il biglietto"]],
  h1:["Ha raccontato del giorno in cui aveva visto suo fratello per l'ultima volta.","Quando ha finito, si è sentito più leggero.","La mattina dopo ha chiamato suo fratello."],h2:["Ha inventato un viaggio che non aveva mai fatto.","La donna ha scritto tutto e ha chiuso la valigia.","Una settimana dopo lui ha ricevuto un biglietto proprio per quel viaggio."],
  n1:["All'improvviso l'orologio andava indietro.","Il treno era di nuovo lì, e le porte erano aperte.","Jonas è salito senza voltarsi."],n2:["Appena ha buttato via il biglietto, la luce si è spenta.","Quando è tornata, la panchina era vuota.","Per terra c'era solo una maniglia."]},
  q:[["Perché Jonas ha dovuto aspettare?",["L'ultimo treno era già partito","Non aveva più soldi","La stazione era chiusa"]],["Che cosa mancava alla valigia?",["La maniglia","Il colore","I vestiti"]],["¿Qué quiere decir «anche se»?",["aunque","también","desde que"]]]},
 l1:{nm:"L'appartamento di Laura",n:{a:["Laura abita a Napoli.","Il suo appartamento è piccolo, ma luminoso.","In salotto ci sono un divano verde e molti libri.","La cucina è nuova, e a Laura piace cucinare.","Solo il bagno è troppo freddo."]},q:[["Com'è l'appartamento?",["Piccolo e luminoso","Grande e buio","Vecchio e rumoroso"]],["Che cosa c'è in salotto?",["Un divano verde","Un letto grande","Una bicicletta rossa"]],["Quale stanza è fredda?",["Il bagno","La cucina","Il salotto"]]]},
 l2:{nm:"La mia settimana",n:{a:["Lunedì ho il corso di italiano.","Mercoledì vado a nuotare.","Venerdì incontro i miei amici al bar.","Sabato faccio la spesa e pulisco l'appartamento.","Domenica dormo fino a tardi e non faccio niente."]},q:[["Quando c'è il corso?",["Lunedì","Mercoledì","Venerdì"]],["Dove incontra gli amici?",["Al bar","Al parco","A casa"]],["Che cosa fa domenica?",["Niente","Pulisce la casa","Va a nuotare"]]]},
 l3:{nm:"Un giorno senza telefono",n:{a:["Sabato scorso Tim ha dimenticato il telefono a casa.","All'inizio era nervoso, perché non poteva leggere i messaggi.","Poi, sull'autobus, ha parlato con una signora.","Lei gli ha mostrato un piccolo bar che lui non conosceva.","La sera aveva dodici messaggi, ma nessuno era importante.","Adesso lascia il telefono a casa ogni sabato."]},q:[["Perché Tim era nervoso?",["Non poteva leggere i messaggi","Aveva perso l'autobus","Aveva perso i soldi"]],["Che cosa gli ha mostrato la signora?",["Un piccolo bar","Una vecchia foto","La sua casa"]],["Che cosa fa Tim adesso ogni sabato?",["Lascia il telefono a casa","Compra un telefono nuovo","Prende il taxi"]]]},
 l4:{nm:"Perché abbiamo bisogno di pause",n:{a:["Molte persone credono di rendere di più senza pause.","In realtà il cervello si stanca dopo circa un'ora.","Chi continua a lavorare lo stesso fa più errori.","Aiuta di più una breve passeggiata in cui non si guarda il telefono.","Anche una chiacchierata con i colleghi può essere utile, purché non si parli di lavoro."]},q:[["Che cosa credono molte persone?",["Di rendere di più senza pause","Che le pause siano importanti","Che il lavoro non stanchi"]],["Che cosa succede se si lavora stanchi?",["Si fanno più errori","Si finisce prima","Si impara molto di più"]],["Quale pausa aiuta di più?",["Una passeggiata senza telefono","Un film sul telefono","Una chiacchierata sul lavoro"]]]}
 },{"Colonia":"Bolonia","Leipzig":"Nápoles","curso de alemán":"curso de italiano"});
const AGI_EX={
 A1:{r:["Anna abita con il marito e la figlia in una piccola casa a Verona. La mattina va al lavoro in bicicletta. Lavora in una panetteria e comincia alle sei. Il pomeriggio gioca con la figlia in giardino. La sera cucina il marito, perché gli piace molto cucinare.",[["Dove abita Anna?",["In una piccola casa","In una panetteria","In un grande albergo"]],["Come va al lavoro?",["In bicicletta","In autobus","In macchina"]],["A che ora comincia?",["Alle sei","Alle otto","Il pomeriggio"]],["Chi cucina la sera?",["Il marito","Anna","La figlia"]]]],
  l:[["Ho due fratelli e una sorella.","Quanti fratelli maschi ha?",["Due","Uno","Tre"]],["Il libro è sotto la sedia.","Dov'è il libro?",["Sotto la sedia","Sulla sedia","Nella borsa"]],["Oggi fa freddo. Prendi la giacca.","Che tempo fa?",["Freddo","Caldo","Piove"]],["Sono le sette e mezza.","Che ore sono?",["7:30","6:30","7:15"]]],s:["Mi chiamo Anna.","Vorrei un caffè.","Il cane è in giardino."]},
 A2:{r:["Lo scorso fine settimana Tommaso è andato in treno a Venezia. Sabato ha piovuto tutto il giorno, perciò ha visitato un museo. Domenica c'era il sole, e al parco ha incontrato un amico spagnolo. Hanno pranzato insieme e hanno riso molto. Purtroppo Tommaso ha dimenticato la giacca al ristorante. Il suo amico gliela manda la settimana prossima.",[["Perché è andato al museo?",["Perché pioveva","Perché costava poco","Perché era stanco"]],["Chi ha incontrato al parco?",["Un amico","Suo fratello","Una collega"]],["Che cosa ha dimenticato?",["La giacca","Il telefono","La chiave"]],["Chi manda la giacca?",["Il suo amico","Il ristorante","Il museo"]]]],
  l:[["Il treno parte alle otto e un quarto, non alle otto.","A che ora parte il treno?",["8:15","8:00","7:45"]],["Volevo il pesce, ma c'era solo il pollo.","Che cosa c'era?",["Il pollo","Il pesce","Niente"]],["Alla banca giri a sinistra. Il museo è accanto al parco.","Dov'è il museo?",["Accanto al parco","Accanto alla banca","Dietro la scuola"]],["Prima suonavo il pianoforte, adesso suono la chitarra.","Che cosa suona adesso?",["La chitarra","Il pianoforte","Il flauto"]]],s:["Ieri sono andata al parco.","Lei è più alta di suo fratello.","Domani devo svegliarmi presto."]},
 B1:{r:["Tre anni fa alcuni vicini hanno aperto un laboratorio di riparazioni. Lì chiunque può portare apparecchi rotti e ripararli con l'aiuto di volontari. All'inizio veniva poca gente, perché quasi nessuno conosceva il progetto. Dopo che un giornale ne ha parlato, il laboratorio è diventato così popolare che ora bisogna prenotare. I fondatori non vogliono solo evitare i rifiuti, ma anche avvicinare le persone.",[["Che cosa si fa lì?",["Si riparano apparecchi rotti","Si comprano apparecchi nuovi","Si impara a cucinare"]],["Perché all'inizio veniva poca gente?",["Quasi nessuno lo conosceva","Costava troppo","Era troppo lontano"]],["Che cosa è cambiato dopo l'articolo?",["Bisogna prenotare","Il laboratorio ha chiuso","I prezzi sono aumentati"]],["Che cos'altro vogliono i fondatori?",["Avvicinare le persone","Guadagnare molti soldi","Scrivere un giornale"]]]],
  l:[["Se l'avessi saputo, sarei arrivata prima.","È arrivata presto?",["No","Sì","Non si sa"]],["Aspetto da quaranta minuti e nessuno risponde al telefono.","Come si sente probabilmente?",["Arrabbiata","Orgogliosa","Felice"]],["Anche se l'albergo costava poco, era molto comodo.","Com'era l'albergo?",["Economico e comodo","Economico ma rumoroso","Caro e comodo"]],["La riunione non è martedì, ma solo venerdì.","Quando è la riunione?",["Venerdì","Martedì","È annullata"]]],s:["Anche se ero stanca, ho finito il lavoro.","Se piove, restiamo a casa.","Se avessi tempo, viaggerei di più."]}};
const AGI_BANK=agrBank({
 A1:[["Io ___ colombiana.","sono","sei","è","Con io: sono."],["Lei ___ a Roma.","abita","abito","abitano","Con lei: abita."],["Noi ___ italiano.","parliamo","parlano","parlate","Con noi termina en -iamo."],["___ latte è freddo.","Il","La","Lo","Latte es masculino."],["___ zaino è nuovo.","Lo","Il","La","Antes de Z va LO."],["Ho due ___.","fratelli","fratellos","fratello","El plural de -o es -i, sin S."],["Due ___, per favore.","pizze","pizzas","pizza","El plural de -a es -e."],["Non ___ fame.","ho","sono","è","El hambre se tiene: ho fame."],["Mi ___ Anna.","chiamo","chiama","chiami","Con io: mi chiamo."],["Mi sveglio ___ sette.","alle","a le","le","a + le = alle."],["Questa è ___ madre.","mia","la mia","mio","Familiar en singular, sin artículo."],["Mi ___ il gelato.","piace","piacciono","piaccio","Una sola cosa: mi piace."],["Abito ___ Italia.","in","a","en","Con países: in."],["Oggi è ___.","lunedì","lunes","il lunedì","Lunes = lunedì."]],
 A2:[["Ieri ___ andata al cinema.","sono","ho","sto","Andare usa essere."],["Abbiamo ___ la pizza.","mangiato","mangiare","mangiata noi","Participio de mangiare: mangiato."],["Mi ___ svegliata tardi.","sono","ho","è","Con mi, ti, si se usa essere."],["Vado ___ Firenze.","a","in","da","Con ciudades: a."],["Vado ___ dottore.","dal","al","nel","Donde una persona: da + il = dal."],["Mi ___ i libri.","piacciono","piace","piacere","Varias cosas: mi piacciono."],["Anna è più alta ___ me.","di","che","da","Más… que alguien: più… di."],["___ molta gente in piazza.","C'è","È","Ha","Hay = c'è."],["Quando ero piccola, ___ al parco.","giocavo","ho giocato una volta","gioco","Costumbre en el pasado: -avo."],["Non conosco ___.","nessuno","qualcuno non","niuno","Nadie = nessuno."],["Il libro è ___ tavolo.","sul","su il","nel la","su + il = sul."],["___ prendo un caffè, grazie.","Sì,","Si,","Sé,","Sí lleva tilde: sì."],["Vuoi il pane? Sì, ___ voglio.","lo","la","gli","Lo reemplaza a il pane."],["Sto ___ un libro.","leggendo","leggere","letto","Stare + -endo."]],
 B1:[["Se ___ tempo, viaggerei di più.","avessi","ho","avrei","Condición irreal: avessi … viaggerei."],["Penso che lui ___ ragione.","abbia","ha avere","avere","Penso che + congiuntivo."],["Benché ___ tardi, esco.","sia","essere","fosse che","Benché + congiuntivo."],["Lavoro qui ___ tre anni.","da","per","fa","Algo que sigue: presente + da."],["La casa ___ costruita nel 1950.","è stata","ha stata","è stato","Pasiva en pasado: è stata costruita."],["È il libro ___ ti ho parlato.","di cui","che","cui di","Parlare di → di cui."],["Vorrei che tu ___ con me.","venissi","vieni","verrai","Vorrei che + imperfecto de congiuntivo."],["Quando arriverò, ti ___.","chiamerò","chiamavo","ho chiamato","Futuro en las dos partes."],["Me ___ hai già detto.","l'","lo ci","gli","Me lo hai → me l'hai."],["Ci ___ due ore per arrivare.","vogliono","vuole","prende","Varias horas: ci vogliono."],["Non ___ faccio più!","ce la","lo ne","ci lo","No doy más: non ce la faccio più."],["Parla come se ___ tutto.","sapesse","sa","sappia","Come se + imperfecto de congiuntivo."],["___ mangiato, esco.","Dopo aver","Dopo","Dopo che","Después de comer = dopo aver + participio."],["Più studio, ___ capisco.","più","tanto","di più che","Più… più."]]});
const AGI_NS=`il latte|la leche|🥛||Al revés que en español: IL latte.
il sale|la sal|🧂||Al revés que en español: IL sale.
il miele|la miel|🍯||Al revés que en español: IL miele.
il naso|la nariz|👃||Al revés que en español: IL naso.
il sangue|la sangre|🩸||Al revés que en español: IL sangue.
l'uovo|el huevo|🥚|uova|Empieza por vocal: L'uovo. Y el plural es femenino: le uova.
lo zaino|el morral|🎒||Antes de Z va LO.
lo zucchero|el azúcar|🍬||Antes de Z va LO.
lo studente|el estudiante|🧑‍🎓||Antes de S + consonante va LO.
lo sconto|el descuento|🏷️||Antes de S + consonante va LO.
lo specchio|el espejo|🪞||Antes de S + consonante va LO.
lo zio|el tío|👨||Antes de Z va LO.
l'amico|el amigo|🧑|amici|Antes de vocal, LO y LA pierden la vocal: L'.
l'amica|la amiga|👩||Antes de vocal, LO y LA pierden la vocal: L'.
l'acqua|el agua|💧||Antes de vocal: L'.
l'orologio|el reloj|⌚||Antes de vocal: L'.
l'albero|el árbol|🌳||Antes de vocal: L'.
l'arancia|la naranja|🍊|arance|Antes de vocal: L'.
il ponte|el puente|🌉|
il pane|el pan|🍞|
il formaggio|el queso|🧀|
il treno|el tren|🚆|
il cane|el perro|🐕|cani
il gatto|el gato|🐈|gatti
il fiore|la flor|🌷|fiori|Al revés que en español: IL fiore.
il conto|la cuenta|🧾||Al revés que en español: IL conto.
il letto|la cama|🛏️||Al revés que en español: IL letto.
il tavolo|la mesa|🪑|tavola|El mueble es IL tavolo. La mesa servida, la tavola.
il libro|el libro|📖|libri
la mela|la manzana|🍎|mele
la chiave|la llave|🔑|chiavi
la sedia|la silla|🪑|
la porta|la puerta|🚪|porte
la finestra|la ventana|🪟|
la macchina|el carro|🚗||Al revés que en español: LA macchina.
la valigia|la maleta|🧳|
la borsa|el bolso|👜||Al revés que en español: LA borsa.
la giacca|la chaqueta|🧥|
la gatta|la gata|🐈|
la pizza|la pizza|🍕|`;
const AGI_N2=`il chilo|el kilo|chili
il caffè|el café|
il succo|el jugo|
il cornetto|el croissant|
l'euro|el euro|
la carta|la tarjeta / el papel|
i contanti|el efectivo|
il sacchetto|la bolsa (de compras)|
la giornata|el día|
la madre|la mamá|
la foto|la foto|
il figlio|el hijo|figli figlia
il fratello|el hermano|fratelli
la sorella|la hermana|sorelle
la settimana|la semana|
la fine|el fin / el final|
il parco|el parque|
la famiglia|la familia|
l'ora|la hora|
la colazione|el desayuno|
il pomeriggio|la tarde|
l'ufficio|la oficina|
il lavoro|el trabajo / yo trabajo|
la casa|la casa|
la sera|la noche (temprano)|
la notte|la noche (tarde)|
la mattina|la mañana|
la mezzanotte|la medianoche|
la città|la ciudad|
la lingua|el idioma / la lengua|lingue
l'anno|el año|anni
il piacere|el gusto / el placer|
la testa|la cabeza|
la gola|la garganta|
il dolore|el dolor|
il giorno|el día|giorni
la febbre|la fiebre|
la medicina|el medicamento|
la pastiglia|la pastilla|
la fame|el hambre|
l'andata|la ida|
il ritorno|el regreso|
il problema|el problema|
il binario|el andén|
il numero|el número|
l'aiuto|la ayuda|
il viaggio|el viaje|
l'appartamento|el apartamento|
l'annuncio|el anuncio|
l'internet|el internet|
la camera|la habitación|camere
la persona|la persona|persone
l'animale|el animal|animali
l'affitto|el arriendo|affitti
la domanda|la pregunta|domande
la spesa|la compra / el gasto|spese
il cinema|el cine|
il mare|el mar|
l'esperienza|la experiencia|
il dato|el dato|dati
l'azienda|la empresa|
il punto|el punto|punti
la forza|la fuerza|
la fretta|la prisa (in fretta = rápido)|
il gruppo|el grupo|
il tempo|el tiempo / el clima|
la lista|la lista|
la priorità|la prioridad|
lo stress|el estrés|
la reception|la recepción|
la doccia|la ducha|
il rumore|el ruido|
la stamattina|esta mañana|
il tecnico|el técnico|
l'accordo|el acuerdo (d'accordo = de acuerdo)|
la vita|la vida|
la campagna|el campo|
la ragione|la razón|
la cultura|la cultura|
i soldi|la plata / el dinero|
il mondo|el mundo|
l'idea|la idea|
il sedile|el asiento|
il controllore|el que revisa los tiquetes|
la lettera|la carta|
la stazione|la estación|
il biglietto|el tiquete / la tarjeta|
la signora|la señora|
l'ombrello|el paraguas|
il taxi|el taxi|
l'autista|el conductor|
la classe|la clase|
il posto|el puesto / el lugar|
il frigorifero|la nevera|
il foglietto|el papelito|
il giardino|el jardín|
la scrittura|la letra / la escritura|
il vicino|el vecino; cerca|vicini vicina
la paura|el miedo|
il panno|el trapo|
la sorpresa|la sorpresa|
il compleanno|el cumpleaños|
il piatto|el plato|
la minestra|la sopa|
l'uccello|el pájaro|
il messaggio|el mensaje|messaggi
il minuto|el minuto|minuti
la risposta|la respuesta|
il telefono|el teléfono|
la cantina|el sótano|
la polizia|la policía|
il poliziotto|el policía|
il nonno|el abuelo|
la volta|la vez|
il nome|el nombre|
il giornale|el periódico|
la donna|la mujer|
la panchina|la banca|
la maniglia|la manija|
la gentilezza|la amabilidad|
la storia|la historia|storie
l'orario|el horario / la hora|
la luce|la luz|
la terra|la tierra (per terra = en el piso)|
il salotto|la sala|
il divano|el sofá|
la cucina|la cocina / él cocina|
il bagno|el baño|
il corso|el curso|
il bar|la cafetería|
l'autobus|el bus|
la sedia|la silla|
la pausa|el descanso|pause
la realtà|la realidad|
il cervello|el cerebro|
l'errore|el error|errori
la passeggiata|la caminata|
la chiacchierata|la charla|
il collega|el compañero|colleghi`;
const AGI_W=`essere|ser / estar|sono sei è siamo siete era erano fosse sarebbe stato stata sia
avere|tener / haber|ho hai ha abbiamo avete hanno aveva avessi abbia
stare|estar|sto sta stai
andare|ir|vado vai va andiamo andata andato andava
venire|venir|vengo vieni viene venuta
chiamare|llamar (chiamarsi = llamarse)|chiamo chiami chiama chiamato
abitare|vivir (en un lugar)|abito abiti abita
parlare|hablar|parlo parli parla parlano parlato
imparare|aprender|imparo impara imparando
prendere|tomar / coger|prendo prende prendi
volere|querer|voglio vuole vorrei vuoi voglia
mangiare|comer|mangio mangi mangiano mangiato
bere|beber|bevo beve
pagare|pagar|pago paga
potere|poder|posso può possiamo potrei potesse poteva
aiutare|ayudar|aiutarla aiuta
cercare|buscar|cerco cerca cerchiamo
costare|costar|costano costa
fare|hacer|faccio fai fa fate fatto faresti farle fanno
cucinare|cocinar|cuciniamo cucinato cucino
svegliarsi|despertarse|svegli sveglio svegliata
studiare|estudiar|studio studi
dormire|dormir|dormo dorme dormito
sentire|sentir / oír|sente sentito
dovere|deber / tener que|devo deve dovuto
riposare|descansar|
restare|quedarse|resto
lavorare|trabajar|lavora
partire|salir / irse|parte partito
durare|durar|dura
interessare|interesar|interessa
vedere|ver|vede visto
visitare|visitar|visitato
crescere|crecer|
piacere|gustar (mi piace = me gusta)|piace piacciono
dispiacere|lamentar (mi dispiace = lo siento)|dispiace
gestire|manejar|gestisce
organizzare|organizar|organizzo
cominciare|empezar|comincia
funzionare|funcionar|funziona
arrivare|llegar|arriva arrivata arrivato
mandare|mandar / enviar|
preferire|preferir|preferisco preferirei
cambiare|cambiar|
aspettare|esperar|aspetto aspetta
accettare|aceptar|accetto
pensare|pensar|pensi penso
comprare|comprar|compra comprerei
viaggiare|viajar|viaggia viaggerei
vivere|vivir|vivessimo
sembrare|parecer|sembra sembrava
aprire|abrir|apre aperte aperto
ridere|reírse|ride riso
scendere|bajar|scendono
dire|decir|dice detto diceva
capire|entender|capisce
leggere|leer|
ringraziare|agradecer|
gridare|gritar|grida gridano
invitare|invitar|invita
piovere|llover|piove
sedere|sentar|seduta sedute
conoscere|conocer|conosce conosceva
chiedere|preguntar / pedir|chiesto
dare|dar|dà dato
mettere|poner|messo
rispondere|responder|
ricevere|recibir|ricevuto
scrivere|escribir|scritto
credere|creer|credo credono
spegnere|apagar|spenta
trovare|encontrar|trovato
provare|probar / intentar|
portare|llevar / traer|
suonare|timbrar / tocar (un instrumento)|suonato
guardare|mirar|guardato guarda
rifiutare|rechazar|
raccogliere|recoger / coleccionar|raccolgo
spiegare|explicar|spiegato
mancare|faltar|manca
sapere|saber|sapeva
raccontare|contar (una historia)|raccontarle raccontato
inventare|inventar|inventato
sorridere|sonreír|sorriso
buttare|botar|buttato
finire|terminar|finito
chiudere|cerrar|chiuso
salire|subir|salito
voltarsi|voltearse|
tornare|volver|tornata
nuotare|nadar|
incontrare|encontrarse con|incontro
pulire|limpiar|pulisco
dimenticare|olvidar|dimenticato
mostrare|mostrar|mostrato
lasciare|dejar|lascia
rendere|rendir|
stancarsi|cansarse|stanca
continuare|seguir / continuar|continua
io|yo|
tu|tú|
lui|él|
lei|ella; Lei = usted|
noi|nosotros|
mi|me / a mí|
ti|te|
si|se|
ci|nos / allí (ci sono = hay)|
c'è|hay (uno)|
c'era|había|
c'erano|había (varios)|
me|mí / me|
te|ti|
gli|los (masculino plural); a él|
ne|de eso, de ello|
il|el|i
lo|el (antes de z o s + consonante); lo|l
la|la|le
un|un|uno una
nel|en el (in + il)|nella nell
del|del (di + il)|dello della delle dei degli
al|al (a + il)|alla alle all
dal|del, donde (da + il)|dalla
sul|sobre el (su + il)|sulla sull
mio|mi (masculino)|miei
mia|mi (femenino)|
tuo|tu (masculino)|
tua|tu (femenino)|
suo|su (masculino)|suoi
sua|su (femenino)|
questo|este|questa
quel|ese / aquel|
altro|otro; algo más|altra
ogni|cada|
qualche|algún|
qualcosa|algo|
niente|nada|
nessuno|nadie / ninguno|nessun
cui|el que / la que|
sinistra|izquierda|
tutto|todo|tutta tutti
molto|muy / mucho|molta molti molte
poco|poco|po
troppo|demasiado|
chi|quién|
che|que / qué|
cosa|qué (che cosa) / cosa|
quale|cuál|quali
quanto|cuánto|quanti quante
quando|cuándo / cuando|
dove|dónde|dov
come|cómo / como|com
perché|por qué / porque|
di|de|d
a|a / en (ciudades)|
da|desde / de / donde (una persona)|
in|en|
con|con|
su|sobre / en|
per|por / para|
senza|sin|
sotto|debajo de|
davanti|delante|
dietro|detrás|
fino|hasta (fino a)|
secondo|según|
e|y|
o|o|
ma|pero|
anche|también (anche se = aunque)|anch
se|si (condición)|
però|pero|
purché|con tal de que|
comunque|de todas formas|
invece|en cambio (invece sì = claro que sí)|
non|no (antes del verbo)|
no|no (respuesta)|
sì|sí|
più|más|
meno|menos|
così|así / tan|
già|ya|
ancora|todavía / otra vez|
solo|solo / solamente|sola
bene|bien|
benissimo|perfecto / muy bien|
male|mal; avere mal di = tener dolor de|mal
migliore|mejor|
oggi|hoy|
ieri|ayer|
domani|mañana (el día siguiente)|
adesso|ahora|
allora|entonces|
poi|después / luego|
dopo|después|
prima|antes; primera|
presto|temprano / pronto|
tardi|tarde|
subito|enseguida|
mai|nunca|
finalmente|por fin|
davvero|de verdad|
esattamente|exactamente|
proprio|justamente|
insieme|juntos|
indietro|hacia atrás|
improvviso|de repente (all'improvviso)|
appena|apenas|
nuovo|nuevo (di nuovo = otra vez)|nuova
via|fuera (buttare via = botar)|
lungo|largo (a lungo = por mucho rato)|
purtroppo|lamentablemente|
forse|tal vez|
volentieri|con gusto|
circa|más o menos|
inizio|comienzo|
stesso|mismo (lo stesso = de todas formas)|
qui|aquí|
lì|allí|
ecco|aquí está|
ciao|hola / chao|
salve|hola (formal)|
buongiorno|buenos días|
buonasera|buenas tardes / noches|
arrivederci|hasta luego|
grazie|gracias|
favore|favor|
altrettanto|igualmente|
bravissima|¡muy bien!|
buono|bueno / rico|buona
buonissimo|riquísimo|
bello|lindo|bella
grande|grande|gran
piccolo|pequeño|piccola
allegro|alegre|allegra
unito|unido|unita
unico|único|unica
libero|libre|libera
incluso|incluido|incluse
prossimo|próximo|
affidabile|confiable|
calmo|calmado|calma
perfetto|perfecto|
caro|caro|carissimi
giusto|justo / correcto|
rosso|rojo|rossa
giallo|amarillo|
verde|verde|
vuoto|vacío|vuota
caldo|caliente|calda
freddo|frío|
sbagliato|equivocado|
buio|oscuro|
silenzioso|silencioso|
vecchio|viejo|vecchia vecchi
pesante|pesado|
leggero|liviano|leggera
ultimo|último|ultima
vero|verdadero / cierto|vera
luminoso|con mucha luz|
scorso|pasado|
nervoso|nervioso|
importante|importante|
breve|corto|
utile|útil|
professionalmente|profesionalmente|
due|dos|
tre|tres|
quattro|cuatro|
cinque|cinco|
sei|seis; tú eres|
sette|siete|
otto|ocho|
undici|once|
dodici|doce|
venti|veinte|vent
trenta|treinta|trent
quaranta|cuarenta|quarant
cento|cien|
ottocento|ochocientos|
mille|mil|
lunedì|lunes|
mercoledì|miércoles|
venerdì|viernes|
sabato|sábado|
domenica|domingo|
italiano|italiano|
spagnolo|español|
colombiana|colombiana|
toc|toc (golpe en la puerta)|
bologna|Bolonia|
colombia|Colombia|
napoli|Nápoles|
roma|Roma|
firenze|Florencia|`;
const AGI_PRP=[["Il libro è ___ tavolo.","sul",["su il","nel","del"],"su + il = sul.","El libro está sobre la mesa."],["Vado ___ mercato.","al",["a il","alla","nel"],"a + il = al.","Voy al mercado."],["Mi sveglio ___ sette.","alle",["a le","alla","dalle le"],"a + le = alle.","Me despierto a las siete."],["Le chiavi sono ___ borsa.","nella",["in la","nel","della"],"in + la = nella.","Las llaves están en el bolso."],["La porta ___ macchina è aperta.","della",["di la","del","dalla"],"di + la = della.","La puerta del carro está abierta."],["Vado ___ dottore.","dal",["al","del","nel"],"Donde una persona se dice con DA: da + il = dal.","Voy donde el médico."],["Vivo ___ Italia.","in",["a","nella","di"],"Con países: in, casi siempre sin artículo.","Vivo en Italia."],["Vivo ___ Roma.","a",["in","al","di"],"Con ciudades: a.","Vivo en Roma."],["Il latte è ___ frigorifero.","nel",["in il","nella","sul la"],"in + il = nel.","La leche está en la nevera."],["Il nome ___ studente.","dello",["del","di lo","dallo"],"Studente lleva LO: di + lo = dello.","El nombre del estudiante."],["Vengo ___ Colombia.","dalla",["della","di la","in"],"Venire da: da + la = dalla.","Vengo de Colombia."],["Lavoro ___ otto alle cinque.","dalle",["delle","da le","alle"],"Desde las = da + le = dalle.","Trabajo de ocho a cinco."],["Il gatto è ___ sedia.","sulla",["su la","sul","della"],"su + la = sulla.","El gato está sobre la silla."],["Parlo ___ amici italiani. (a + gli)","agli",["ai","a gli","negli"],"Amici empieza por vocal: gli. a + gli = agli.","Les hablo a los amigos italianos."],["Studio italiano ___ due anni.","da",["per","di","fa"],"Algo que empezó y sigue: presente + da.","Estudio italiano hace dos años."],["Un bicchiere ___ acqua.","d'",["della","da","del"],"di + vocal suele acortarse: d'acqua.","Un vaso de agua."]];
const AGI_FAL=[["burro","mantequilla","burro","Pane, burro e marmellata.","El burro es «l'asino».",["queso"]],["salire","subir","salir","Devo salire al terzo piano.","Salir es «uscire».",["correr"]],["gamba","pierna","gamba (camarón)","Mi fa male la gamba.","La gamba de mar es «gamberetto».",["espalda"]],["caldo","caliente","caldo (sopa)","Il caffè è troppo caldo.","El caldo es «brodo».",["amargo"]],["guardare","mirar","guardar","Mi piace guardare il mare.","Guardar es «conservare» o «mettere via».",["pintar"]],["officina","taller mecánico","oficina","La macchina è in officina.","Oficina es «ufficio».",["garaje"]],["largo","ancho","largo","Il fiume è molto largo.","Largo es «lungo».",["profundo"]],["camera","habitación","cámara","La mia camera è piccola.","La cámara de fotos es «macchina fotografica».",["cocina"]],["topo","ratón","topo","C'è un topo in cucina!","El topo es «talpa».",["gato"]],["cantina","sótano","cantina","Il vino è in cantina.","La cantina se parece a «osteria».",["nevera"]],["nudo","desnudo","nudo","Il re è nudo!","El nudo es «nodo».",["cansado"]],["primo","primero","primo (familiar)","È il primo giorno.","El primo es «cugino».",["último"]],["aceto","vinagre","aceite","Olio e aceto, per favore.","Aceite es «olio».",["sal"]],["gonna","falda","goma","Una gonna rossa.","Goma es «gomma».",["bufanda"]],["negozio","tienda","negocio","Il negozio chiude alle otto.","Los negocios son «affari».",["banco"]],["imbarazzata","apenada","embarazada","Sono un po' imbarazzata.","Embarazada es «incinta».",["enojada"]],["tasca","bolsillo","tasca (bar)","Ho le chiavi in tasca.","El bolso es «la borsa».",["cajón"]],["autista","conductor","persona autista","L'autista del bus è gentile.","Persona autista es «autistico» o «autistica».",["pasajero"]],["pronta","lista","rápida","La cena è pronta.","Rápida es «veloce»; pronto es «presto».",["fría"]]];
const AGI_ORD=[["Mi chiamo Anna.","Me llamo Ana.","El «mi» va antes del verbo.",0],["Vorrei un caffè, per favore.","Quisiera un café, por favor.","Vorrei es más amable que voglio.",0],["Dov'è la stazione?","¿Dónde está la estación?","Dove + è = dov'è.",0],["Mi piace il gelato.","Me gusta el helado.","Igual que en español: me gusta.",0],["Non parlo bene italiano.","No hablo bien italiano.","NON va antes del verbo.",0],["Mia sorella abita a Roma.","Mi hermana vive en Roma.","Familiar sin artículo; ciudad con A.",0],["Ho due figli.","Tengo dos hijos.","Ho = tengo.",0],["C'è un gatto in giardino.","Hay un gato en el jardín.","Hay = c'è.",0,["In giardino c'è un gatto"]],["Lavoro in un ufficio.","Trabajo en una oficina.","Ufficio es oficina; officina es taller.",0],["Che ore sono?","¿Qué horas son?","Así se pregunta la hora.",0],["Il treno parte alle otto.","El tren sale a las ocho.","a + le = alle.",0,["Alle otto parte il treno"]],
 ["Ieri sono andata al cinema.","Ayer fui a cine.","Andare con essere.",1,["Sono andata al cinema ieri"]],["Abbiamo mangiato una pizza buonissima.","Comimos una pizza riquísima.","Mangiare con avere.",1],["Mi sono svegliata tardi.","Me desperté tarde.","Con mi, ti, si: essere.",1],["Mio fratello è più alto di me.","Mi hermano es más alto que yo.","più … di.",1],["Puoi aiutarmi, per favore?","¿Puedes ayudarme, por favor?","El «mi» se pega al infinitivo.",1],["Vado dal medico questo pomeriggio.","Voy donde el médico esta tarde.","Donde una persona: da + il.",1,["Questo pomeriggio vado dal medico"]],["Devo comprare un biglietto del treno.","Tengo que comprar un tiquete de tren.","Tener que = dovere.",1],["Sto leggendo un libro interessante.","Estoy leyendo un libro interesante.","Stare + -endo.",1],["Mi piacciono le canzoni italiane.","Me gustan las canciones italianas.","Varias cosas: piacciono.",1],
 ["Se avessi soldi, comprerei una casa.","Si tuviera plata, compraría una casa.","avessi … comprerei.",2,["Comprerei una casa se avessi soldi"]],["Studio italiano da due anni.","Estudio italiano hace dos años.","Presente + da.",2,["Da due anni studio italiano"]],["Penso che tu abbia ragione.","Pienso que tienes razón.","Penso che + congiuntivo.",2],["Anche se sono stanca, continuo a studiare.","Aunque estoy cansada, sigo estudiando.","Anche se + indicativo; continuare a.",2],["Il libro di cui parlo è nuovo.","El libro del que hablo es nuevo.","Parlare di → di cui.",2],["Quando arriverò a casa, ti chiamerò.","Cuando llegue a la casa, te llamaré.","Futuro en las dos partes.",2],["Questa casa è stata costruita cento anni fa.","Esta casa fue construida hace cien años.","Pasiva: è stata; hace = fa, al final.",2,["Cento anni fa è stata costruita questa casa"]],["Spero che domani ci sia il sole.","Espero que mañana haga sol.","Spero che + congiuntivo.",2,["Spero che ci sia il sole domani"]]];
/* io · tu · lui/lei · noi · loro | auxiliar participio(masc.) */
const AGI_VB=`essere|ser / estar|sono sei è siamo sono|essere stato
avere|tener|ho hai ha abbiamo hanno|avere avuto
andare|ir|vado vai va andiamo vanno|essere andato
venire|venir|vengo vieni viene veniamo vengono|essere venuto
fare|hacer|faccio fai fa facciamo fanno|avere fatto
volere|querer|voglio vuoi vuole vogliamo vogliono|avere voluto
potere|poder|posso puoi può possiamo possono|avere potuto
dovere|deber / tener que|devo devi deve dobbiamo devono|avere dovuto
sapere|saber|so sai sa sappiamo sanno|avere saputo
dire|decir|dico dici dice diciamo dicono|avere detto
bere|beber|bevo bevi beve beviamo bevono|avere bevuto
uscire|salir|esco esci esce usciamo escono|essere uscito
capire|entender|capisco capisci capisce capiamo capiscono|avere capito
parlare|hablar|parlo parli parla parliamo parlano|avere parlato
mangiare|comer|mangio mangi mangia mangiamo mangiano|avere mangiato
abitare|vivir (en un lugar)|abito abiti abita abitiamo abitano
arrivare|llegar|arrivo arrivi arriva arriviamo arrivano|essere arrivato
partire|irse / salir de viaje|parto parti parte partiamo partono|essere partito
prendere|tomar|prendo prendi prende prendiamo prendono|avere preso
vedere|ver|vedo vedi vede vediamo vedono|avere visto
leggere|leer|leggo leggi legge leggiamo leggono|avere letto
scrivere|escribir|scrivo scrivi scrive scriviamo scrivono|avere scritto
restare|quedarse|resto resti resta restiamo restano|essere restato`;
function agiNum(n){const U=["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],D=["","","venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"];
 if(n<20)return U[n];if(n<100){const u=n%10,d=D[Math.floor(n/10)];return u?(u===1||u===8?d.slice(0,-1):d)+(u===3?"tré":U[u]):d;}
 const c=Math.floor(n/100);return(c>1?U[c]:"")+"cento"+(n%100?(n%100===3?"tré":agiNum(n%100)):"");}
const AGI_P=["io","tu","lui","noi","loro"],AGI_EA={essere:["sono","sei","è","siamo","sono"],avere:["ho","hai","ha","abbiamo","hanno"]};
AG_PK.it={nm:"italiano",Nm:"Italiano",ch:"globo",bcp:"it-IT",eng:"Italian",hint:"standard Italian, use tu",sc:AGI_SC,fix:AGI_FIX,es:AGI_ES,pron:AGI_PR,pairs:AGI_PAIRS,tx:AGI_TX,ex:AGI_EX,bank:AGI_BANK,top:AGD_TOPICS.map(function(t){return[t[0],t[1],t[2].replace("a German city","Italy")];}),gk:"prp",keys:"àèéìòù'",bravo:"Bravissima!",
 dig:{"2":"due","3":"tre","4":"quattro","5":"cinque","6":"sei","7":"sette","8":"otto","9":"nove","10":"dieci","11":"undici","12":"dodici","20":"venti","30":"trenta","40":"quaranta"},
 dic:agdDic(agrNouns(AGI_NS).concat(agdN2(AGI_N2)),AGI_W,{anna:1,lena:1,laura:1,mia:0,nora:1,paul:1,tim:1,jonas:1}),
 dr:agrDr({nouns:AGI_NS,artNm:"il, lo, la o l'",artOps:function(){return["il","lo","la","l'"];},rule:function(n){return n.a==="il"?"Masculino con consonante normal: IL.":"Femenino con consonante: LA.";},prpNm:"nel, alla, dal, sul…",prp:AGI_PRP,fal:AGI_FAL,ord:AGI_ORD,vb:AGI_VB,pr:["io","tu","lui/lei","noi","loro"],num:agiNum,
  fake:function(v,k){const st=v.i.slice(0,-3);return[st+"o",st+"a",st+"e",st+"iamo"];},
  vwhy:function(v){return v.i+": "+v.f.map(function(f,i){return AGI_P[i]+" "+f;}).join(", ")+".";},
  pasNm:"Pasado: ho o sono",pasS:"Escoge el auxiliar y el participio",pas:function(v){const e=v.p[0]==="essere",k=rnd(5),pl=k>2,pt=e&&pl?v.p[1].slice(0,-1)+"i":v.p[1],r=AGI_EA[v.p[0]][k]+" "+pt,o=AGI_EA[e?"avere":"essere"][k]+" "+v.p[1],k2=(k+1+rnd(2))%5;
   return{id:"p"+v.i+k,k:"op",q:"Ieri "+AGI_P[k]+" ___.  ("+v.i+")",lg:"en",tr:v.es,ops:agdOps(r,[o,AGI_EA[v.p[0]][k2]+" "+pt,AGI_EA[e?"avere":"essere"][k2]+" "+v.p[1]].filter(function(x){return x!==r;})),r:r,why:e?"«"+v.i+"» usa ESSERE y el participio concuerda: lui è "+v.p[1]+", lei è "+v.p[1].slice(0,-1)+"a, loro sono "+v.p[1].slice(0,-1)+"i.":"«"+v.i+"» usa AVERE y el participio no cambia: "+v.p[1]+".",full:"Ieri "+AGI_P[k]+" "+r+".",es:""};},
  tips:{art:"Masculino: IL. Antes de Z o S + consonante: LO. Femenino: LA. Antes de vocal: L'.",prp:"Casi siempre se pegan: a + il = al, in + la = nella, di + lo = dello, da + le = dalle, su + il = sul.",fal:"Se parecen a una palabra española, pero dicen otra cosa. Lee la frase completa antes de escoger.",ord:"El orden es casi el del español. Fíjate en NON, en C'È y en los apóstrofos.",vrb:"Muchas veces no hace falta decir io o tu: la terminación ya lo dice.",pas:"Movimiento y estado (andare, venire, arrivare, restare) van con ESSERE. Casi todo lo demás, con AVERE.",num:"Se escribe todo pegado. Con uno y otto se cae una vocal: ventuno, ventotto.",dic:"Escribe lo que oigas. Cuidado con las dobles: nonno, sette, bello."}})};
