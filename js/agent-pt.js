"use strict";
/* ============ PORTUGUÉS (Brasil): paquete completo para el motor de idiomas (AG_PK.pt) ============ */
const AGQ_SC=[
 {id:"p1",lvl:"A1",ic:"👋",nm:"Nueva en el curso",turns:[
  {s:"Oi! Eu sou novo aqui. Como você se chama?",t:"¡Hola! Soy nuevo aquí. ¿Cómo te llamas?",a:[["Eu me chamo {N}.","Me llamo {N}."],["Meu nome é {N}.","Mi nombre es {N}."]],x:["Eu chamo {N}.","Sin el «me», dices que llamas a otra persona: eu ME chamo.","Eu me chamo {N}."],k:/me chamo|nome|eu sou/},
  {s:"Prazer! De onde você é?",t:"¡Mucho gusto! ¿De dónde eres?",a:[["Eu sou da Colômbia.","Soy de Colombia."],["Da Colômbia. E você?","De Colombia. ¿Y tú?"]],x:["Eu sou de a Colômbia.","«De» y «a» se pegan: da.","Eu sou da Colômbia."],k:/\b(da|do|de) \w+/},
  {s:"E onde você mora?",t:"¿Y dónde vives?",a:[["Eu moro na Colômbia.","Vivo en Colombia."],["Moro em uma cidade grande.","Vivo en una ciudad grande."]],x:["Eu moro em a Colômbia.","«Em» y «a» se pegan: na.","Eu moro na Colômbia."],k:/\b(na|no|em) \w+/},
  {s:"Quantos anos você tem?",t:"¿Cuántos años tienes?",a:[["Eu tenho trinta anos.","Tengo treinta años."],["Tenho quarenta.","Tengo cuarenta."]],x:["Eu tengo trinta anos.","Tengo se dice «tenho»; la NH suena como nuestra Ñ.","Eu tenho trinta anos."],k:/tenho|anos/},
  {s:"Quais línguas você fala?",t:"¿Qué idiomas hablas?",a:[["Eu falo espanhol e um pouco de português.","Hablo español y un poco de portugués."],["Espanhol, e estou aprendendo português.","Español, y estoy aprendiendo portugués."]],x:["Eu hablo espanhol e um pouco de português.","Hablar es «falar»: eu FALO.","Eu falo espanhol e um pouco de português."],k:/falo|espanhol|português|inglês|aprendendo/}]},
 {id:"p2",lvl:"A1",ic:"☕",nm:"En la cafetería",turns:[
  {s:"Bom dia! O que você vai querer?",t:"¡Buenos días! ¿Qué vas a querer?",a:[["Eu quero um café, por favor.","Quiero un café, por favor."],["Um suco de laranja, por favor.","Un jugo de naranja, por favor."]],x:["Um jugo de laranja, por favor.","Jugo se dice «suco».","Um suco de laranja, por favor."],k:/café|suco|água|chá|leite|refrigerante/},
  {s:"Com leite e açúcar?",t:"¿Con leche y azúcar?",a:[["Só com leite, por favor.","Solo con leche, por favor."],["Sem açúcar, por favor.","Sin azúcar, por favor."]],x:["Sin açúcar, por favor.","«Sin» se escribe y se dice «sem».","Sem açúcar, por favor."],k:/leite|açúcar|sem|puro|sim|não/},
  {s:"Quer comer alguma coisa?",t:"¿Quieres comer algo?",a:[["Sim, um pão de queijo, por favor.","Sí, un pan de queso, por favor."],["Não, obrigada. Não estou com fome.","No, gracias. No tengo hambre."]],x:["Não, obrigada. Não tenho hambre.","Hambre es «fome», y lo natural es «estar com fome».","Não, obrigada. Não estou com fome."],k:/sim|não|pão|bolo|obrigad|fome/},
  {s:"Aqui está! Está gostoso?",t:"¡Aquí tienes! ¿Está rico?",a:[["Sim, está uma delícia!","¡Sí, está delicioso!"],["Está muito gostoso.","Está muy rico."]],x:["Está muito esquisito.","¡Cuidado! «Esquisito» quiere decir RARO. Rico es «gostoso».","Está muito gostoso."],k:/sim|gostos|delícia|ótimo|bom/},
  {s:"São doze reais. Vai pagar em dinheiro ou no cartão?",t:"Son doce reales. ¿Vas a pagar en efectivo o con tarjeta?",a:[["No cartão, por favor.","Con tarjeta, por favor."],["Vou pagar em dinheiro.","Voy a pagar en efectivo."]],x:["Em o cartão, por favor.","«Em» y «o» se pegan: no.","No cartão, por favor."],k:/cartão|dinheiro|pix/}]},
 {id:"p3",lvl:"A1",ic:"🛒",nm:"En el mercado",turns:[
  {s:"Bom dia! Posso ajudar?",t:"¡Buenos días! ¿Puedo ayudar?",a:[["Sim, estou procurando o pão.","Sí, estoy buscando el pan."],["Sim, onde fica o leite?","Sí, ¿dónde está la leche?"]],x:["Sim, onde fica a leite?","Leche es masculino en portugués: O leite.","Sim, onde fica o leite?"],k:/procurando|onde|quero|preciso|sim|não/},
  {s:"Fica ali, à esquerda. Mais alguma coisa?",t:"Queda allí, a la izquierda. ¿Algo más?",a:[["Sim, quero seis ovos.","Sí, quiero seis huevos."],["Não, é só isso.","No, es solo eso."]],x:["Sim, quero seis huevos.","Huevos es «ovos». El portugués no parte la O en UE.","Sim, quero seis ovos."],k:/sim|não|quero|só isso|obrigad/},
  {s:"As maçãs estão baratas hoje. Quantas você quer?",t:"Las manzanas están baratas hoy. ¿Cuántas quieres?",a:[["Um quilo de maçãs, por favor.","Un kilo de manzanas, por favor."],["Quatro maçãs, por favor.","Cuatro manzanas, por favor."]],x:["Quatro manzanas, por favor.","Manzana es «maçã». La ~ hace salir el sonido por la nariz.","Quatro maçãs, por favor."],k:/quilo|maçã|duas|três|quatro|cinco|seis/},
  {s:"Quer uma sacola?",t:"¿Quieres una bolsa?",a:[["Não, eu tenho uma bolsa.","No, tengo un bolso."],["Sim, por favor.","Sí, por favor."]],x:["Não, yo tenho uma bolsa.","«Yo» es «eu».","Não, eu tenho uma bolsa."],k:/sim|não|bolsa|obrigad/},
  {s:"Obrigada! Tenha um bom dia!",t:"¡Gracias! ¡Que tengas buen día!",a:[["Obrigada, igualmente!","¡Gracias, igualmente!"],["Tchau, até logo!","¡Chao, hasta luego!"]],x:["Tchau, hasta logo!","«Hasta» se dice «até».","Tchau, até logo!"],k:/obrigad|igualmente|tchau|até|também/}]},
 {id:"p4",lvl:"A1",ic:"👨‍👩‍👧",nm:"Fotos de la familia",turns:[
  {s:"Que foto linda! Quem é?",t:"¡Qué foto tan linda! ¿Quién es?",a:[["É a minha mãe.","Es mi mamá."],["É o meu filho.","Es mi hijo."]],x:["É a minha madre.","Madre se dice «mãe».","É a minha mãe."],k:/minha|meu|meus/},
  {s:"Você tem irmãos?",t:"¿Tienes hermanos?",a:[["Sim, tenho um irmão.","Sí, tengo un hermano."],["Não, não tenho irmãos.","No, no tengo hermanos."]],x:["Sim, tenho um hermano.","Hermano es «irmão»; hermana, «irmã».","Sim, tenho um irmão."],k:/sim|não|irmã/},
  {s:"E você tem filhos?",t:"¿Y tienes hijos?",a:[["Sim, tenho dois filhos.","Sí, tengo dos hijos."],["Não, não tenho filhos.","No, no tengo hijos."]],x:["Sim, tenho dos filhos.","«Dos» en portugués es «de los». El número es «dois» (o «duas» en femenino).","Sim, tenho dois filhos."],k:/sim|não|filh/},
  {s:"O que vocês fazem no fim de semana?",t:"¿Qué hacen ustedes el fin de semana?",a:[["A gente vai ao parque.","Vamos al parque."],["Nós cozinhamos juntos.","Cocinamos juntos."]],x:["A gente vamos ao parque.","«A gente» significa nosotros, pero el verbo va en singular: a gente VAI.","A gente vai ao parque."],k:/a gente|nós/},
  {s:"Que legal! Como é a sua família?",t:"¡Qué chévere! ¿Cómo es tu familia?",a:[["Minha família é grande e divertida.","Mi familia es grande y divertida."],["É pequena, mas muito unida.","Es pequeña, pero muy unida."]],x:["É pequena, pero muito unida.","«Pero» se dice «mas».","É pequena, mas muito unida."],k:/grande|pequena|divertida|unida|legal/}]},
 {id:"p5",lvl:"A1",ic:"⏰",nm:"Mi día",turns:[
  {s:"Bom dia! A que horas você acorda?",t:"¡Buenos días! ¿A qué hora te despiertas?",a:[["Eu acordo às seis horas.","Me despierto a las seis."],["Às sete.","A las siete."]],x:["Eu acordo a las seis horas.","«A las» se dice «às».","Eu acordo às seis horas."],k:/\b(as|às) |cedo|tarde|horas/},
  {s:"O que você come no café da manhã?",t:"¿Qué comes en el desayuno?",a:[["Eu como pão com queijo.","Como pan con queso."],["Como um ovo e tomo café.","Como un huevo y tomo café."]],x:["Eu como pan com queso.","Pan es «pão» y queso es «queijo».","Eu como pão com queijo."],k:/como|tomo|pão|ovo|café|fruta|nada/},
  {s:"E à tarde, o que você faz?",t:"¿Y en la tarde qué haces?",a:[["À tarde eu trabalho no escritório.","En la tarde trabajo en la oficina."],["Eu trabalho em casa.","Trabajo en la casa."]],x:["À tarde eu trabalho na oficina.","«Oficina» es un TALLER. La oficina es «o escritório».","À tarde eu trabalho no escritório."],k:/trabalho|estudo|cozinho|limpo|vou/},
  {s:"Quando você estuda português?",t:"¿Cuándo estudias portugués?",a:[["Eu estudo à noite.","Estudio en la noche."],["De noite, depois do trabalho.","De noche, después del trabajo."]],x:["Eu estudo na noite.","En la noche se dice «à noite».","Eu estudo à noite."],k:/noite|manhã|tarde|dia|depois/},
  {s:"Muito bem! E a que horas você vai dormir?",t:"¡Muy bien! ¿Y a qué hora te vas a dormir?",a:[["Eu vou dormir às onze.","Me voy a dormir a las once."],["Bem tarde, à meia-noite.","Bien tarde, a la medianoche."]],x:["Eu vou a dormir às onze.","Entre «ir» y otro verbo no va «a»: vou dormir.","Eu vou dormir às onze."],k:/vou dormir|às|tarde|cedo|meia/}]},
 {id:"p6",lvl:"A2",ic:"🩺",nm:"Donde el médico",turns:[
  {s:"Boa tarde. O que você está sentindo?",t:"Buenas tardes. ¿Qué estás sintiendo?",a:[["Estou com dor de cabeça.","Tengo dolor de cabeza."],["Estou com dor de garganta.","Tengo dolor de garganta."]],x:["Estou com dolor de cabeça.","Dolor es «dor», y es femenino: a dor.","Estou com dor de cabeça."],k:/dor|febre|tosse|doente|gripe/},
  {s:"Desde quando você está com essa dor?",t:"¿Desde cuándo tienes ese dolor?",a:[["Desde ontem à noite.","Desde anoche."],["Há dois dias.","Hace dos días."]],x:["Desde ayer à noite.","Ayer es «ontem».","Desde ontem à noite."],k:/desde|há |faz |ontem|semana/},
  {s:"Você está com febre?",t:"¿Tienes fiebre?",a:[["Sim, um pouco de febre.","Sí, un poco de fiebre."],["Não, não estou com febre.","No, no tengo fiebre."]],x:["Sim, um pouco de fiebre.","Fiebre es «febre»: donde el español parte en IE, el portugués suele dejar E.","Sim, um pouco de febre."],k:/sim|não|febre/},
  {s:"Você toma algum remédio?",t:"¿Tomas algún medicamento?",a:[["Não, não tomo nenhum remédio.","No, no tomo ningún medicamento."],["Sim, tomo um comprimido por dia.","Sí, tomo una pastilla al día."]],x:["Sim, tomo uma pastilha por dia.","«Pastilha» es un caramelo para la garganta. La pastilla es «comprimido».","Sim, tomo um comprimido por dia."],k:/sim|não|tomo|remédio|comprimido/},
  {s:"Você precisa descansar e beber muita água.",t:"Tienes que descansar y tomar mucha agua.",a:[["Está bem, vou ficar em casa.","Está bien, me quedo en casa."],["Posso trabalhar amanhã?","¿Puedo trabajar mañana?"]],x:["Está bem, vou quedar em casa.","Quedarse es «ficar».","Está bem, vou ficar em casa."],k:/ficar|casa|posso|obrigad|bem/}]},
 {id:"p7",lvl:"A2",ic:"🚌",nm:"En la terminal de buses",turns:[
  {s:"Bom dia! Para onde você quer viajar?",t:"¡Buenos días! ¿A dónde quieres viajar?",a:[["Quero ir para São Paulo.","Quiero ir a São Paulo."],["Para o Rio de Janeiro, por favor.","A Río de Janeiro, por favor."]],x:["Quero a ir para São Paulo.","Entre «querer» y otro verbo no va nada: quero ir.","Quero ir para São Paulo."],k:/para |quero/},
  {s:"Só ida ou ida e volta?",t:"¿Solo ida o ida y vuelta?",a:[["Ida e volta, por favor.","Ida y vuelta, por favor."],["Só ida, por favor.","Solo ida, por favor."]],x:["Ida e vuelta, por favor.","Vuelta es «volta»: sin UE.","Ida e volta, por favor."],k:/ida|volta/},
  {s:"Para que dia?",t:"¿Para qué día?",a:[["Para sexta-feira, por favor.","Para el viernes, por favor."],["Para amanhã de manhã.","Para mañana en la mañana."]],x:["Para viernes, por favor.","Los días se cuentan: segunda, terça, quarta, quinta, SEXTA-feira.","Para sexta-feira, por favor."],k:/feira|sábado|domingo|amanhã|hoje|dia/},
  {s:"O ônibus sai às oito. Tudo bem?",t:"El bus sale a las ocho. ¿Está bien?",a:[["Tudo bem, sem problema.","Está bien, sin problema."],["Tem um ônibus mais tarde?","¿Hay un bus más tarde?"]],x:["Tem um autobús mais tarde?","Bus es «ônibus» en Brasil.","Tem um ônibus mais tarde?"],k:/tudo|bem|sem|tem|ônibus|ótimo/},
  {s:"A plataforma é a número sete.",t:"La plataforma es la número siete.",a:[["Muito obrigada pela ajuda!","¡Muchas gracias por la ayuda!"],["Quanto tempo dura a viagem?","¿Cuánto dura el viaje?"]],x:["Quanto tempo dura o viagem?","Las que terminan en -agem son femeninas: A viagem.","Quanto tempo dura a viagem?"],k:/obrigad|quanto|onde|ajuda/}]},
 {id:"p8",lvl:"A2",ic:"🏠",nm:"Buscar apartamento",turns:[
  {s:"Olá! Você tem interesse no apartamento?",t:"¡Hola! ¿Te interesa el apartamento?",a:[["Sim, ele ainda está disponível?","Sí, ¿todavía está disponible?"],["Sim, eu vi o anúncio na internet.","Sí, vi el anuncio en internet."]],x:["Sim, ele todavía está disponível?","Todavía se dice «ainda».","Sim, ele ainda está disponível?"],k:/sim|ainda|anúncio|vi /},
  {s:"Sim! Ele tem três quartos. Quantas pessoas são?",t:"¡Sí! Tiene tres habitaciones. ¿Cuántas personas son?",a:[["Somos três pessoas.","Somos tres personas."],["Eu moro sozinha.","Vivo sola."]],x:["Eu moro sola.","Sola es «sozinha». «Sola» es la suela del zapato.","Eu moro sozinha."],k:/somos|sozinh|pessoa/},
  {s:"Vocês têm animais de estimação?",t:"¿Tienen mascotas?",a:[["Não, não temos animais.","No, no tenemos animales."],["Sim, temos um cachorro pequeno.","Sí, tenemos un perro pequeño."]],x:["Sim, temos um perro pequeno.","Perro es «cachorro», aunque ya sea viejito. El cachorrito es «filhote».","Sim, temos um cachorro pequeno."],k:/sim|não|gat|cachorr|animal|animais/},
  {s:"O aluguel é mil e oitocentos reais. Você tem alguma dúvida?",t:"El arriendo es mil ochocientos reales. ¿Tienes alguna duda?",a:[["Quando posso ver o apartamento?","¿Cuándo puedo ver el apartamento?"],["As contas estão incluídas?","¿Las cuentas están incluidas?"]],x:["Cuando puedo ver o apartamento?","Con Q: «quando»; y puedo es «posso».","Quando posso ver o apartamento?"],k:/quando|posso|tem|contas|não|onde/},
  {s:"Pode ser no sábado?",t:"¿Puede ser el sábado?",a:[["Sim, no sábado está ótimo.","Sí, el sábado está perfecto."],["No sábado eu não posso, infelizmente.","El sábado no puedo, lamentablemente."]],x:["Sim, el sábado está ótimo.","«El sábado» como fecha es NO sábado (em + o).","Sim, no sábado está ótimo."],k:/sim|não|sábado|domingo|ótimo/}]},
 {id:"p9",lvl:"A2",ic:"🎬",nm:"¿Qué hiciste el fin de semana?",turns:[
  {s:"E aí! O que você fez no fim de semana?",t:"¡Qué hubo! ¿Qué hiciste el fin de semana?",a:[["Eu fui ao cinema.","Fui a cine."],["Eu visitei a minha família.","Visité a mi familia."]],x:["Eu foi ao cinema.","«Foi» es para él o ella. Con eu: FUI.","Eu fui ao cinema."],k:/fui|visitei|fiquei|fiz|dormi|nada/},
  {s:"Legal! Com quem você foi?",t:"¡Chévere! ¿Con quién fuiste?",a:[["Fui com o meu irmão.","Fui con mi hermano."],["Fui com uma amiga.","Fui con una amiga."]],x:["Fui com mi irmão.","«Mi» es «meu» o «minha»: com o MEU irmão.","Fui com o meu irmão."],k:/com \w+|sozinh/},
  {s:"E o que vocês comeram?",t:"¿Y qué comieron?",a:[["Nós comemos pizza.","Comimos pizza."],["A gente cozinhou em casa.","Cocinamos en la casa."]],x:["A gente cozinhamos em casa.","Con «a gente» el verbo va en singular: a gente COZINHOU.","A gente cozinhou em casa."],k:/comemos|comeu|cozinh|pizza|nada/},
  {s:"Você acordou cedo no domingo?",t:"¿Te despertaste temprano el domingo?",a:[["Não, eu dormi até tarde.","No, dormí hasta tarde."],["Sim, acordei às sete.","Sí, me desperté a las siete."]],x:["Não, eu dormi hasta tarde.","«Hasta» es «até».","Não, eu dormi até tarde."],k:/sim|não|dormi|acordei/},
  {s:"E no próximo fim de semana?",t:"¿Y el próximo fin de semana?",a:[["Vou ficar em casa.","Me voy a quedar en casa."],["Vou viajar para a praia.","Voy a viajar a la playa."]],x:["Vou a viajar para a praia.","«Vou» + verbo, sin «a»: vou viajar.","Vou viajar para a praia."],k:/vou|quero|nada/}]},
 {id:"p10",lvl:"B1",ic:"💼",nm:"Entrevista de trabajo",turns:[
  {s:"Que bom que você veio. Fale um pouco sobre você.",t:"Qué bueno que viniste. Habla un poco de ti.",a:[["Trabalho há cinco anos em um escritório.","Trabajo hace cinco años en una oficina."],["Tenho muita experiência com dados.","Tengo mucha experiencia con datos."]],x:["Tenho muita experiência com datos.","Datos es «dados» (igual que los dados de jugar).","Tenho muita experiência com dados."],k:/trabalho|experiência|estudei|sou/},
  {s:"Por que você quer trabalhar conosco?",t:"¿Por qué quieres trabajar con nosotros?",a:[["Porque quero crescer profissionalmente.","Porque quiero crecer profesionalmente."],["Porque gosto muito da empresa.","Porque me gusta mucho la empresa."]],x:["Porque gosto muito a empresa.","Gostar siempre lleva DE: gosto DA empresa.","Porque gosto muito da empresa."],k:/porque/},
  {s:"Quais são os seus pontos fortes?",t:"¿Cuáles son tus fortalezas?",a:[["Sou responsável e aprendo rápido.","Soy responsable y aprendo rápido."],["Eu trabalho bem em equipe.","Trabajo bien en equipo."]],x:["Eu trabalho bem em equipo.","Equipo de personas es «equipe», femenino: a equipe.","Eu trabalho bem em equipe."],k:/sou|equipe|rápido|organizad|pontual/},
  {s:"E como você lida com a pressão?",t:"¿Y cómo manejas la presión?",a:[["Eu organizo o meu tempo e fico calma.","Organizo mi tiempo y mantengo la calma."],["Faço uma lista de prioridades.","Hago una lista de prioridades."]],x:["Hago uma lista de prioridades.","Hago es «faço» (del verbo fazer).","Faço uma lista de prioridades."],k:/calm|organiz|lista|respiro|pausa/},
  {s:"Você tem alguma pergunta para nós?",t:"¿Tienes alguna pregunta para nosotros?",a:[["Sim, quando eu poderia começar?","Sí, ¿cuándo podría empezar?"],["Quantas pessoas tem a equipe?","¿Cuántas personas tiene el equipo?"]],x:["Sim, quando eu poderia empezar?","Empezar es «começar».","Sim, quando eu poderia começar?"],k:/quando|como|quant|qual|não/}]},
 {id:"p11",lvl:"B1",ic:"🏨",nm:"Reclamo en el hotel",turns:[
  {s:"Recepção, boa noite. Em que posso ajudar?",t:"Recepción, buenas noches. ¿En qué puedo ayudar?",a:[["O chuveiro do meu quarto não funciona.","La ducha de mi habitación no funciona."],["Há muito barulho no meu quarto.","Hay mucho ruido en mi habitación."]],x:["O chuveiro da minha habitação não funciona.","«Habitação» es vivienda. La habitación del hotel es «o quarto».","O chuveiro do meu quarto não funciona."],k:/funciona|barulho|quebrad|sujo|frio|problema/},
  {s:"Sinto muito. Desde quando está assim?",t:"Lo siento. ¿Desde cuándo está así?",a:[["Desde que eu cheguei.","Desde que llegué."],["Desde hoje de manhã.","Desde esta mañana."]],x:["Desde que eu llegué.","Llegar es «chegar»: la LL del español suele ser CH.","Desde que eu cheguei."],k:/desde|ontem|hoje|há /},
  {s:"Posso mandar um técnico. Está bem para você?",t:"Puedo mandar un técnico. ¿Te parece bien?",a:[["Sim, seria ótimo.","Sí, sería excelente."],["Eu preferiria trocar de quarto.","Preferiría cambiar de habitación."]],x:["Eu preferiria cambiar de quarto.","Cambiar una cosa por otra es «trocar». «Câmbio» es para monedas.","Eu preferiria trocar de quarto."],k:/seria|prefer|sim|não|gostaria/},
  {s:"Só teremos outro quarto amanhã.",t:"Solo tendremos otra habitación mañana.",a:[["Então eu espero até amanhã.","Entonces espero hasta mañana."],["Então eu gostaria de um desconto.","Entonces quisiera un descuento."]],x:["Então eu gostaria um desconto.","Gostar y gostaria llevan DE: gostaria DE um desconto.","Então eu gostaria de um desconto."],k:/então|desconto|espero|pena/},
  {s:"Podemos dar vinte por cento de desconto. Combinado?",t:"Podemos dar veinte por ciento de descuento. ¿Trato hecho?",a:[["Combinado, muito obrigada.","Trato hecho, muchas gracias."],["Sim, eu concordo.","Sí, estoy de acuerdo."]],x:["Sim, eu acordo.","«Acordo» es «me despierto». Estar de acuerdo es «concordar».","Sim, eu concordo."],k:/combinado|concordo|sim|não|obrigad|acordo/}]},
 {id:"p12",lvl:"B1",ic:"🌆",nm:"¿Ciudad o campo?",turns:[
  {s:"Eu acho que a vida no campo é melhor. O que você acha?",t:"Yo creo que la vida en el campo es mejor. ¿Qué piensas?",a:[["Eu não concordo.","No estoy de acuerdo."],["Você tem razão.","Tienes razón."]],x:["Você tem raça.","«Raça» es raza. Razón es «razão».","Você tem razão."],k:/concordo|razão|acho|verdade|depende/},
  {s:"Por quê? Na cidade tudo é tão barulhento!",t:"¿Por qué? ¡En la ciudad todo es tan ruidoso!",a:[["É verdade, mas tem mais trabalho.","Es cierto, pero hay más trabajo."],["Sim, mas na cidade há mais cultura.","Sí, pero en la ciudad hay más cultura."]],x:["Sim, mais na cidade há mais cultura.","Ojo: MAS es «pero» y MAIS es «más».","Sim, mas na cidade há mais cultura."],k:/mas|verdade|porque/},
  {s:"E os aluguéis? São caríssimos!",t:"¿Y los arriendos? ¡Son carísimos!",a:[["Mesmo assim, prefiro morar na cidade.","Aun así, prefiero vivir en la ciudad."],["É, no campo é mais barato.","Sí, en el campo es más barato."]],x:["Aún assim, prefiro morar na cidade.","«Aun así» se dice «mesmo assim» o «ainda assim».","Mesmo assim, prefiro morar na cidade."],k:/assim|barato|caro|verdade|mas/},
  {s:"O que você faria se tivesse muito dinheiro?",t:"¿Qué harías si tuvieras mucha plata?",a:[["Eu compraria uma casa na praia.","Compraría una casa en la playa."],["Eu viajaria pelo mundo.","Viajaría por el mundo."]],x:["Eu viajaria por o mundo.","«Por» y «o» se pegan: pelo.","Eu viajaria pelo mundo."],k:/\w+ria\b/},
  {s:"Está bem. E se a gente morar perto da cidade?",t:"Está bien. ¿Y si vivimos cerca de la ciudad?",a:[["Boa ideia, parece justo.","Buena idea, suena justo."],["Pode ser, eu gosto da ideia.","Puede ser, me gusta la idea."]],x:["Pode ser, me gusta a ideia.","No es «me gusta»: quien siente es el sujeto. Eu GOSTO DA ideia.","Pode ser, eu gosto da ideia."],k:/ideia|sim|pode|justo|não/}]}];
const AGQ_FIX=[
 [/\b(gosto|gosta|gostamos|gostaria) (?:muito )?(o|a|os|as|um|uma) (\S+)/i,function(m){const D={o:"do",a:"da",os:"dos",as:"das",um:"de um",uma:"de uma"};return m[1]+" "+D[m[2].toLowerCase()]+" "+m[3].replace(/[.,!?]/g,"");},"«Gostar» siempre lleva DE."],
 [/\bme gustan?\b/i,function(){return "eu gosto de…";},"En portugués quien siente es el sujeto: eu gosto DE."],
 [/\b(vou|vai|vamos|vão) a (\S+r)\b/i,function(m){return m[1]+" "+m[2];},"Entre «ir» y otro verbo no va «a»."],
 [/\ba gente (vamos|somos|temos|estamos|queremos|comemos|fazemos|\S+amos)\b/i,function(){return "a gente + verbo en singular";},"«A gente» es «nosotros», pero el verbo va como con «ele»: a gente vai, a gente tem."],
 [/\bem (o|a|os|as) (\S+)/i,function(m){return {o:"no",a:"na",os:"nos",as:"nas"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"«Em» se pega con el artículo: no, na, nos, nas."],
 [/\bde (o|a|os|as) (\S+)/i,function(m){return {o:"do",a:"da",os:"dos",as:"das"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"«De» se pega con el artículo: do, da, dos, das."],
 [/\bpor (o|a|os|as) (\S+)/i,function(m){return {o:"pelo",a:"pela",os:"pelos",as:"pelas"}[m[1].toLowerCase()]+" "+m[2].replace(/[.,!?]/g,"");},"«Por» se pega con el artículo: pelo, pela."],
 [/\b(yo|pero|muy|hasta|ayer|donde|hago|tengo|quiero|hablo|puedo|también|hoy|ahora|bueno|gracias|vuelta|llegué|empezar|jugo|huevos?|sin)\b/i,function(m){return {yo:"eu",pero:"mas",muy:"muito",hasta:"até",ayer:"ontem",donde:"onde",hago:"faço",tengo:"tenho",quiero:"quero",hablo:"falo",puedo:"posso","también":"também",hoy:"hoje",ahora:"agora",bueno:"bom",gracias:"obrigada",vuelta:"volta","llegué":"cheguei",empezar:"começar",jugo:"suco",huevo:"ovo",huevos:"ovos",sin:"sem"}[m[1].toLowerCase()];},"Se te coló una palabra en español."],
 [/\b(o) (viagem|dor|cor|equipe|ponte|árvore)\b/i,function(m){return "a "+m[2];},"En portugués es femenino, al revés que en español."],
 [/\b(a|uma) (leite|sal|mel|nariz|sangue|computador)\b/i,function(m){return (m[1].toLowerCase()==="a"?"o ":"um ")+m[2];},"En portugués es masculino."],
 [/\bmais (bom|boa)\b/i,function(){return "melhor";},"Más bueno = melhor."],
 [/\bmais (grande)\b/i,function(){return "maior";},"Más grande = maior."],
 [/\btenho (fome|sede|frio|calor|sono|medo|febre)\b/i,function(m){return "estou com "+m[1];},"En Brasil lo natural es «estar com»: estou com fome."]];
const AGQ_ES=/(^|\s)(hola|yo|quiero|gracias|me llamo|tengo|estoy|soy|bien|gusta|pero|para el|con|el|los|las|muy|buenos|buenas|adiós|cómo|años|necesito|sí|puedo|usted|no sé|se dice|una)(?=\s|[.,!?]|$)/gi;
const AGQ_PR=[
 {id:"qao",ic:"👃",nm:"El sonido ÃO",tip:"Di «au» dejando salir el aire por la nariz, como si tuvieras gripa: pão, não, irmão.",re:/ão|ões|ãe/,teen:[["Pão e limão","pan y limón"],["Não, meu irmão","no, hermano mío"],["O avião é grande","el avión es grande"],["Meu coração","mi corazón"],["Minha mãe fez feijão","mi mamá hizo fríjoles"],["Duas lições de alemão","dos lecciones de alemán"]]},
 {id:"qlh",ic:"🦋",nm:"LH y NH",tip:"NH es nuestra Ñ: amanhã. LH es como «li» muy pegada: filho suena «filio» en un solo golpe.",re:/lh|nh/,teen:[["Minha filha","mi hija"],["Amanhã de manhã","mañana en la mañana"],["O trabalho da mulher","el trabajo de la mujer"],["Uma galinha velha","una gallina vieja"],["Olha o milho","mira el maíz"],["Meu filho tem um sonho","mi hijo tiene un sueño"]]},
 {id:"qdt",ic:"🎵",nm:"DI y TI de Brasil",tip:"En gran parte de Brasil DI suena «yi» y TI suena «chi»: dia es «yía», tia es «chía». También cuando la E final suena I: noite, «noichi».",re:/di|ti|te$|de$/,teen:[["Bom dia, tia","buenos días, tía"],["Boa noite","buenas noches"],["Que cidade linda","qué ciudad tan linda"],["Antigamente era diferente","antes era diferente"],["O leite está quente","la leche está caliente"],["Gente de verdade","gente de verdad"]]},
 {id:"qv",ic:"🐝",nm:"V no es B",tip:"La V vibra con los dientes sobre el labio: vinho. La B cierra los labios: bom.",re:/v/,teen:[["Vou viajar","voy a viajar"],["O vinho é bom","el vino es bueno"],["Você vai à praia","tú vas a la playa"],["Uma vaca branca","una vaca blanca"],["Vinte e nove ovos","veintinueve huevos"],["A vida é uma viagem","la vida es un viaje"]]},
 {id:"qz",ic:"⚡",nm:"S y Z que vibran",tip:"Entre vocales, la S vibra como una abeja: casa es «caza» con zumbido. La Ç y la SS no vibran.",re:/[aeiouãéê]s[aeiou]|z/,teen:[["Minha casa azul","mi casa azul"],["Três coisas gostosas","tres cosas ricas"],["Quinze camisas","quince camisas"],["A mesa da cozinha","la mesa de la cocina"],["Fazer uma surpresa","hacer una sorpresa"],["Doze rosas","doce rosas"]]},
 {id:"qj",ic:"🪶",nm:"J, G y CH",tip:"La J y la G de «gente» son una «sh» que vibra. La CH y la X son «sh» sin vibrar: chuva, peixe.",re:/j|ge|gi|ch|x/,teen:[["Hoje eu viajo","hoy viajo"],["A gente chegou","nosotros llegamos"],["Queijo e peixe","queso y pescado"],["Chove em junho","llueve en junio"],["O jogo de xadrez","el juego de ajedrez"],["Já fechei a janela","ya cerré la ventana"]]},
 {id:"qr",ic:"💨",nm:"La R fuerte",tip:"Al empezar palabra y en RR, la R suena como nuestra J suave: rio es «jío», carro es «cajo».",re:/^r|rr/,teen:[["O rio é grande","el río es grande"],["Um carro rápido","un carro rápido"],["Rosa corre na rua","Rosa corre en la calle"],["O cachorro do Rafael","el perro de Rafael"],["Terra vermelha","tierra roja"],["Roupa de inverno","ropa de invierno"]]}];
const AGQ_PAIRS=[["avô","avó","abuelo","abuela"],["pão","pau","pan","palo"],["mão","mau","mano","malo"],["casa","caça","casa","cacería"],["mas","mais","pero","más"],["pais","país","papás","país"],["vaca","faca","vaca","cuchillo"],["filho","fio","hijo","hilo"],["sonho","sono","sueño (al dormir)","sueño (ganas de dormir)"],["caro","carro","caro","carro"],["lã","lá","lana","allá"],["seis","três","seis","tres"],["dente","tente","diente","intente"],["bola","bolo","balón","torta"],["chá","já","té","ya"]];
const AGQ_TX=agrTx("p",{
 g1:{nm:"A gata no trem",n:{a:["Lena está no trem para Curitiba.","Embaixo do banco ela vê uma gata pequena.","A gata tem uma bolsa vermelha.",["Abrir a bolsa","Procurar o cobrador"]],
  b:["Na bolsa há uma carta.","Na carta está escrito: Eu me chamo Mia e viajo sozinha.","Lena ri.",["Viajar com Mia para Curitiba","Descer na próxima estação"]],
  c:["O cobrador vem e vê a gata.","Ele diz: A gata tem passagem!","Lena não entende nada.",["Ler a passagem","Agradecer ao cobrador"]],
  b1:["Em Curitiba, uma senhora está esperando.","Ela grita: Mia, até que enfim!","A senhora convida Lena para um café."],b2:["Lena e Mia descem.","Chove, e elas não têm guarda-chuva.","Então chega um táxi, e o motorista também é um gato."],
  c1:["Na passagem está escrito: primeira classe.","Mia tem um lugar melhor que o de Lena!","Agora as duas estão sentadas na primeira classe."],c2:["O cobrador diz: Sem problema, Mia viaja todos os dias.","Ela trabalha em Curitiba.","Lena tem muitas perguntas, mas Mia já está dormindo."]},
  q:[["Para onde vai o trem?",["Para Curitiba","Para o Rio","Para casa"]],["O que a gata tem?",["Uma bolsa vermelha","Um chapéu azul","Um cachorro pequeno"]]]},
 g2:{nm:"A geladeira vazia",n:{a:["É domingo, e Paul está com muita fome.","Ele abre a geladeira: está vazia!","Só há um ovo e um bilhete.",["Ler o bilhete","Cozinhar o ovo"]],
  r:["No bilhete está escrito: Venha ao jardim.","Paul não conhece a letra.","Ele pega o casaco.",["Ir ao jardim","Perguntar ao vizinho"]],e:["A água está quente.","Então o ovo faz um barulho: Toc, toc!","Paul fica com um pouco de medo.",["Abrir o ovo","Colocar o ovo em um pano morno"]],
  r1:["No jardim há uma mesa grande.","Todos os amigos estão lá e gritam: Surpresa!","Hoje é o aniversário de Paul."],r2:["O vizinho ri e diz: O bilhete é para mim!","Ele dá a Paul um prato de sopa.","Eles comem juntos e conversam bastante."],
  e1:["No ovo há um passarinho.","Ele diz: Bom dia, eu também estou com fome.","Amanhã Paul vai comprar pão para dois."],e2:["Paul espera a noite toda.","De manhã, há um pássaro amarelo em cima da mesa.","Paul não está mais sozinho."]},
  q:[["O que há na geladeira?",["Um ovo e um bilhete","Pão e queijo","Só leite"]],["Que dia é hoje?",["Domingo","Segunda-feira","Sexta-feira"]]]},
 g3:{nm:"A mensagem errada",n:{a:["Ontem à noite Nora recebeu uma mensagem.","Dizia: Coloquei a chave embaixo da flor.","Nora não conhecia o número.",["Responder","Ir até a flor na frente da casa"]],
  w:["Ela escreveu: Acho que isso não era para mim.","Um minuto depois chegou uma resposta.","Era sim, Nora, a mensagem é para você.",["Perguntar: quem é você?","Desligar o celular"]],f:["Na frente da casa estava escuro e silencioso.","Embaixo da flor ela encontrou mesmo uma chave.","Era velha e muito pesada.",["Testar a chave no porão","Levar a chave para a polícia"]],
  w1:["Sou o seu avô, ele escreveu.","Ele tinha celular pela primeira vez.","Nora riu e ligou para ele na hora."],w2:["Nora dormiu mal.","De manhã a vizinha tocou a campainha e perguntou pela chave.","A irmã dela também se chama Nora."],
  f1:["No porão havia uma porta pequena.","Atrás dela, Nora encontrou cem livros antigos.","Em cada livro estava o nome dela."],f2:["O policial olhou para a chave por muito tempo.","Ele disse: Nós a procuramos há vinte anos.","No dia seguinte Nora apareceu no jornal."]},
  q:[["Onde estava a chave?",["Embaixo da flor","No carro","Na cozinha"]],["Quando Nora recebeu a mensagem?",["Ontem à noite","Hoje de manhã","Há um ano"]],["O que quer dizer «pesada»?",["que pesa mucho","que es larga","que está sucia"]]]},
 g4:{nm:"O último trem",n:{a:["Quando Jonas chegou à estação, o último trem já tinha partido.","No banco estava sentada uma mulher que tinha uma mala sem alça.","Ela perguntou se ele poderia ajudá-la.",["Carregar a mala","Recusar com educação"]],
  h:["A mala era tão leve que parecia vazia.","Eu coleciono histórias, explicou a mulher, e hoje ainda me falta uma.","Jonas não sabia o que dizer.",["Contar a ela uma história verdadeira","Inventar uma história"]],n:["A mulher sorriu, embora ele tivesse dito que não.","Depois lhe deu um cartão em que só havia um horário.","Era exatamente a hora em que o trem dele tinha saído.",["Olhar para o relógio","Jogar fora o cartão"]],
  h1:["Ele falou do dia em que tinha visto o irmão pela última vez.","Quando terminou, sentiu-se mais leve.","Na manhã seguinte ligou para o irmão."],h2:["Inventou uma viagem que nunca tinha feito.","A mulher anotou tudo e fechou a mala.","Uma semana depois ele recebeu uma passagem para essa mesma viagem."],
  n1:["De repente o relógio andava para trás.","O trem estava lá de novo, e as portas estavam abertas.","Jonas entrou sem olhar para trás."],n2:["Assim que ele jogou fora o cartão, a luz apagou.","Quando a luz voltou, o banco estava vazio.","No chão só havia uma alça."]},
  q:[["Por que Jonas teve que esperar?",["O último trem já tinha partido","Ele não tinha mais dinheiro","A estação estava fechada"]],["O que faltava na mala?",["A alça","A cor","A roupa"]],["O que quer dizer «embora»?",["aunque","porque","cuando"]]]},
 l1:{nm:"O apartamento de Laura",n:{a:["Laura mora em Salvador.","O apartamento dela é pequeno, mas claro.","Na sala há um sofá verde e muitos livros.","A cozinha é nova, e Laura gosta de cozinhar.","Só o banheiro é frio demais."]},q:[["Como é o apartamento?",["Pequeno e claro","Grande e escuro","Velho e barulhento"]],["O que há na sala?",["Um sofá verde","Uma cama grande","Uma bicicleta vermelha"]],["Que lugar é frio?",["O banheiro","A cozinha","A sala"]]]},
 l2:{nm:"Minha semana",n:{a:["Na segunda-feira tenho curso de português.","Na quarta-feira vou nadar.","Na sexta-feira encontro os meus amigos no café.","No sábado faço compras e limpo o apartamento.","No domingo durmo até tarde e não faço nada."]},q:[["Quando é o curso?",["Na segunda-feira","Na quarta-feira","Na sexta-feira"]],["Onde a pessoa encontra os amigos?",["No café","No parque","Em casa"]],["O que a pessoa faz no domingo?",["Nada","Limpa a casa","Vai nadar"]]]},
 l3:{nm:"Um dia sem celular",n:{a:["No sábado passado Tim esqueceu o celular em casa.","Primeiro ficou nervoso, porque não podia ler as mensagens.","Depois, no ônibus, conversou com uma senhora.","Ela lhe mostrou um café pequeno que ele não conhecia.","À noite ele tinha doze mensagens, mas nenhuma era importante.","Agora ele deixa o celular em casa todos os sábados."]},q:[["Por que Tim ficou nervoso?",["Não podia ler as mensagens","Tinha perdido o ônibus","Tinha perdido o dinheiro"]],["O que a senhora mostrou a ele?",["Um café pequeno","Uma foto antiga","A casa dela"]],["O que Tim faz agora aos sábados?",["Deixa o celular em casa","Compra um celular novo","Anda de táxi"]]]},
 l4:{nm:"Por que precisamos de pausas",n:{a:["Muita gente acredita que rende mais sem descansar.","Na verdade, o cérebro se cansa depois de mais ou menos uma hora.","Quem continua trabalhando mesmo assim comete mais erros.","O que mais ajuda é uma caminhada curta em que a gente não olhe para o celular.","Uma conversa com colegas também pode ajudar, desde que não seja sobre o trabalho."]},q:[["No que muita gente acredita?",["Que rende mais sem descansar","Que as pausas são importantes","Que o trabalho não cansa"]],["O que acontece quando se trabalha com cansaço?",["Cometem-se mais erros","Termina-se mais rápido","Aprende-se muito mais"]],["Qual pausa ajuda mais?",["Uma caminhada sem celular","Um filme no celular","Uma conversa sobre o trabalho"]]]}
 },{"Colonia":"Curitiba","Leipzig":"Salvador","curso de alemán":"curso de portugués"});
const AGQ_EX={
 A1:{r:["Ana mora com o marido e a filha em uma casa pequena em Recife. De manhã ela vai de bicicleta para o trabalho. Ela trabalha em uma padaria e começa às seis horas. À tarde brinca com a filha no jardim. À noite o marido cozinha, porque ele gosta muito de cozinhar.",[["Onde Ana mora?",["Em uma casa pequena","Em uma padaria","Em um hotel grande"]],["Como ela vai para o trabalho?",["De bicicleta","De ônibus","De carro"]],["A que horas ela começa?",["Às seis","Às oito","À tarde"]],["Quem cozinha à noite?",["O marido","Ana","A filha"]]]],
  l:[["Eu tenho dois irmãos e uma irmã.","Quantos irmãos homens a pessoa tem?",["Dois","Um","Três"]],["O livro está embaixo da cadeira.","Onde está o livro?",["Embaixo da cadeira","Em cima da cadeira","Dentro da bolsa"]],["Hoje está frio. Leve o casaco.","Como está o tempo?",["Frio","Quente","Chuvoso"]],["São sete e meia.","Que horas são?",["7:30","6:30","7:15"]]],s:["Eu me chamo Ana.","Eu quero um café.","O cachorro está no jardim."]},
 A2:{r:["No fim de semana passado, Tomás viajou de ônibus para Belo Horizonte. No sábado choveu o dia inteiro, por isso ele foi ao museu. No domingo fez sol, e ele encontrou no parque um amigo da Espanha. Eles almoçaram juntos e riram muito. Infelizmente, Tomás esqueceu o casaco no restaurante. O amigo vai mandar o casaco na próxima semana.",[["Por que ele foi ao museu?",["Porque choveu","Porque era barato","Porque estava cansado"]],["Quem ele encontrou no parque?",["Um amigo","O irmão","Uma colega"]],["O que ele esqueceu?",["O casaco","O celular","A chave"]],["Quem vai mandar o casaco?",["O amigo","O restaurante","O museu"]]]],
  l:[["O ônibus sai às oito e quinze, não às oito.","A que horas sai o ônibus?",["8:15","8:00","7:45"]],["Eu queria peixe, mas só tinha frango.","O que tinha?",["Frango","Peixe","Nada"]],["Vire à esquerda no banco. O museu fica ao lado do parque.","Onde fica o museu?",["Ao lado do parque","Ao lado do banco","Atrás da escola"]],["Antes eu tocava piano, agora toco violão.","O que a pessoa toca agora?",["Violão","Piano","Flauta"]]],s:["Ontem eu fui ao parque.","Ela é mais alta que o irmão.","Amanhã eu preciso acordar cedo."]},
 B1:{r:["Há três anos, alguns vizinhos criaram uma oficina de consertos. Lá, qualquer pessoa pode levar aparelhos quebrados e consertá-los com a ajuda de voluntários. No começo vinha pouca gente, porque quase ninguém conhecia o projeto. Depois que um jornal publicou uma reportagem, a oficina ficou tão popular que agora é preciso marcar horário. Os criadores não querem apenas evitar o lixo, mas também aproximar as pessoas.",[["O que se faz lá?",["Consertar aparelhos quebrados","Comprar aparelhos novos","Aprender a cozinhar"]],["Por que vinha pouca gente no começo?",["Quase ninguém conhecia","Era muito caro","Ficava muito longe"]],["O que mudou depois da reportagem?",["É preciso marcar horário","A oficina fechou","Os preços subiram"]],["O que mais os criadores querem?",["Aproximar as pessoas","Ganhar muito dinheiro","Fazer um jornal"]]]],
  l:[["Se eu soubesse, teria chegado mais cedo.","A pessoa chegou cedo?",["Não","Sim","Não se sabe"]],["Estou esperando há quarenta minutos e ninguém atende o telefone.","Como a pessoa deve estar?",["Irritada","Orgulhosa","Feliz"]],["Embora o hotel fosse barato, era muito confortável.","Como era o hotel?",["Barato e confortável","Barato, mas barulhento","Caro e confortável"]],["A reunião não vai ser na terça, só na sexta.","Quando é a reunião?",["Na sexta","Na terça","Foi cancelada"]]],s:["Embora estivesse cansada, terminei o trabalho.","Se chover, vamos ficar em casa.","Quando eu tiver tempo, vou viajar mais."]}};
const AGQ_BANK=agrBank({
 A1:[["Eu ___ da Colômbia.","sou","é","são","Con eu: sou."],["Ela ___ em Recife.","mora","moro","moram","Con ela: mora."],["Nós ___ português.","falamos","fala","falam","Con nós termina en -mos."],["A gente ___ ao parque.","vai","vamos","vou","A gente lleva el verbo en singular."],["___ leite está frio.","O","A","As","Leite es masculino."],["___ viagem é longa.","A","O","Os","Lo que termina en -agem es femenino."],["Moro ___ Colômbia.","na","em a","no","em + a = na."],["Eu gosto ___ café.","de","a","o","Gostar siempre lleva de."],["Eu ___ com fome.","estou","tenho","sou","En Brasil: estar com fome."],["Tenho ___ irmãs.","duas","dos","dois","Femenino: duas."],["Trabalho das oito ___ cinco.","às","a las","as horas","A las = às."],["Eu ___ trinta anos.","tenho","tem","sou","La edad se tiene: tenho."],["Não ___ nada.","quero","quer","querem","Con eu: quero."],["Hoje é ___-feira.","segunda","segundo","lunes","Lunes es segunda-feira."]],
 A2:[["Ontem eu ___ ao cinema.","fui","foi","vou","Pasado de ir con eu: fui."],["Ele ___ uma pizza.","comeu","comi","comeram","Pasado con ele: -eu."],["Eu vou ___ amanhã.","viajar","a viajar","viajo","Ir + verbo, sin a."],["Obrigada ___ ajuda.","pela","por a","para","por + a = pela."],["São Paulo é ___ que Curitiba.","maior","mais grande","melhor grande","Más grande = maior."],["Este é o livro ___ eu falei.","de que","que de","do","Falar DE algo: de que eu falei."],["Quando criança, eu ___ na praia.","brincava","brinquei hoje","brinco","Costumbre en el pasado: -ava."],["Não conheço ___.","ninguém","alguém não","nenhum","Nadie = ninguém."],["Vou ficar ___ casa.","em","na a","a","En casa = em casa, sin artículo."],["Ela está ___ um livro.","lendo","lida","ler","Estar + -ndo."],["Você já ___ no Brasil?","esteve","está","estava ontem","Experiencia: já esteve."],["Eu ___ café todos os dias.","tomo","tomava ontem","toma","Con eu: tomo."],["___ é o seu nome?","Qual","Quem","Que é","Cuál es = qual é."],["Eles ___ tarde ontem.","chegaram","chegarão","chegam","Pasado con eles: -aram."]],
 B1:[["Se eu ___ tempo, viajaria mais.","tivesse","tenho","teria","Condición irreal: tivesse … viajaria."],["Quando eu ___ dinheiro, vou comprar um carro.","tiver","tenho","tenha","Futuro de subjuntivo: quando eu tiver."],["Espero que você ___ bem.","esteja","está","estar","Espero que + subjuntivo."],["Embora ___ frio, saímos.","estivesse","estava","está","Embora + subjuntivo."],["A casa ___ construída em 1950.","foi","era de","tem","Pasiva: foi construída."],["Se ___, ficamos em casa.","chover","chove hoje","choverá","Se + futuro de subjuntivo: chover."],["É importante ___ cedo.","chegarmos","chegamos ontem","cheguemos a","Infinitivo personal: para nós, chegarmos."],["O homem ___ carro quebrou é meu vizinho.","cujo","que o","de quem o","Cuyo = cujo, sin artículo."],["Estou acostumada ___ acordar cedo.","a","em","por","Acostumada a."],["Ele falou como se ___ tudo.","soubesse","sabe","saiba","Como se + imperfecto de subjuntivo."],["Eu o conheço ___ dez anos.","há","faz que","desde","Hace diez años = há dez anos."],["Ela pediu que eu ___.","esperasse","espero","esperar","Pidió que + imperfecto de subjuntivo."],["Quanto mais eu leio, ___ aprendo.","mais","tanto","muito","Quanto mais… mais."],["Não saia ___ me avisar.","sem","sin","nem","Sin = sem + infinitivo."]]});
const AGQ_NS=`a viagem|el viaje|✈️|viagens|Todas las que terminan en -agem son femeninas.
o leite|la leche|🥛||Al revés que en español: O leite.
a dor|el dolor|🤕|dores|Al revés que en español: A dor.
a cor|el color|🎨|cores|Al revés que en español: A cor.
o sal|la sal|🧂||Al revés que en español: O sal.
o mel|la miel|🍯||Al revés que en español: O mel.
o nariz|la nariz|👃||Al revés que en español: O nariz.
o sangue|la sangre|🩸||Al revés que en español: O sangue.
a ponte|el puente|🌉|pontes|Al revés que en español: A ponte.
a árvore|el árbol|🌳|árvores|Al revés que en español: A árvore.
a equipe|el equipo|👥|equipes|El grupo de personas es femenino: A equipe.
o legume|la verdura|🥕|legumes|Al revés que en español: O legume.
a mensagem|el mensaje|✉️|mensagens|Todas las que terminan en -agem son femeninas.
a passagem|el tiquete|🎫|passagens|Todas las que terminan en -agem son femeninas.
a garagem|el garaje|🚗||Todas las que terminan en -agem son femeninas.
o costume|la costumbre|🔁|costumes|Al revés que en español: O costume.
o computador|el computador|💻|computadores
o pão|el pan|🍞|pães
o café|el café|☕|cafés
o queijo|el queso|🧀|queijos
o ovo|el huevo|🥚|ovos
a maçã|la manzana|🍎|maçãs
a chave|la llave|🔑|chaves
a cadeira|la silla|🪑|
a mesa|la mesa|🪑|mesas
a janela|la ventana|🪟|
a porta|la puerta|🚪|portas
o cachorro|el perro|🐕|
a gata|la gata|🐈|gato
o ônibus|el bus|🚌|
o trem|el tren|🚆|
o relógio|el reloj|⌚|
a bolsa|el bolso|👜||Al revés que en español: A bolsa.
o quarto|la habitación|🛏️|quartos|La habitación es O quarto.
a rua|la calle|🛣️|
o guarda-chuva|el paraguas|☂️|
a mala|la maleta|🧳|
o sofá|el sofá|🛋️|
a flor|la flor|🌷|
o jardim|el jardín|🌳|`;
const AGQ_N2=`o aniversário|el cumpleaños|
o aluguel|el arriendo|aluguéis
a ajuda|la ayuda|
a água|el agua|
o açúcar|el azúcar|
a alça|la manija|
o amigo|el amigo|amigos amiga
o ano|el año|anos
o anúncio|el anuncio|
o animal|el animal|animais
o apartamento|el apartamento|
o avião|el avión|
o avô|el abuelo|
o banco|la banca / el banco|
o banheiro|el baño|
o barulho|el ruido|
o bilhete|la nota / el papelito|
o cobrador|el que cobra los tiquetes|
a cabeça|la cabeza|
a caminhada|la caminata|
a campainha|el timbre|
a carta|la carta|
o cartão|la tarjeta|
o casaco|la chaqueta / el abrigo|
a casa|la casa|
o celular|el celular|
o cérebro|el cerebro|
o chão|el piso|
o chuveiro|la ducha|
a cidade|la ciudad|
o cinema|el cine|
a classe|la clase|
a coisa|la cosa|coisas
o colega|el compañero|colegas
as compras|las compras|
o comprimido|la pastilla|
a conta|la cuenta|contas
a conversa|la conversación|
o coração|el corazón|
a cozinha|la cocina|
a cultura|la cultura|
o curso|el curso|
o dado|el dato|dados
o desconto|el descuento|
a delícia|la delicia|
o dia|el día|dias
o dinheiro|el dinero / la plata|
o domingo|el domingo|
a dúvida|la duda|
a empresa|la empresa|
o erro|el error|erros
o escritório|la oficina|
o espanhol|el español|
a esquerda|la izquierda|
a estação|la estación|
a estimação|el cariño (animal de estimação = mascota)|
a experiência|la experiencia|
a família|la familia|
a febre|la fiebre|
o feijão|el fríjol|
o filho|el hijo|filhos filha
o fim|el fin|
a fome|el hambre|
a foto|la foto|
a frente|el frente|
a galinha|la gallina|
a garganta|la garganta|
a geladeira|la nevera|
a gente|nosotros (con verbo en singular) / la gente|
a história|la historia|histórias
a hora|la hora|horas
o horário|el horario / la hora|
a ida|la ida|
a ideia|la idea|
o interesse|el interés|
a internet|el internet|
o inverno|el invierno|
o irmão|el hermano|irmãos
a irmã|la hermana|irmãs
o jogo|el juego|
o jornal|el periódico|
o junho|junio|
a laranja|la naranja|
a letra|la letra|
a lição|la lección|lições
o limão|el limón|
a língua|el idioma / la lengua|línguas
a lista|la lista|
o livro|el libro|livros
o lugar|el lugar / el puesto|
a luz|la luz|
a mãe|la mamá|
a manhã|la mañana (parte del día)|
o medo|el miedo|
a meia-noite|la medianoche|
o milho|el maíz|
o minuto|el minuto|
o motorista|el conductor|
a mulher|la mujer|
o mundo|el mundo|
a noite|la noche|
o nome|el nombre|
o número|el número|
o pano|el trapo|
o parque|el parque|
o passarinho|el pajarito|
o pássaro|el pájaro|
a pausa|el descanso|pausas
o peixe|el pescado / el pez|
a pergunta|la pregunta|perguntas
a pessoa|la persona|pessoas
a pizza|la pizza|
a plataforma|la plataforma|
a polícia|la policía|
o policial|el policía|
o ponto|el punto|pontos
o porão|el sótano|
o português|el portugués|
a praia|la playa|
o prato|el plato|
o prazer|el gusto / el placer|
a pressão|la presión|
a prioridade|la prioridad|prioridades
o problema|el problema|
o quilo|el kilo|
a razão|la razón|
o real|el real (moneda de Brasil)|reais
a recepção|la recepción|
o remédio|el medicamento|
a resposta|la respuesta|
o rio|el río|
a rosa|la rosa|rosas
a roupa|la ropa|
o sábado|el sábado|sábados
a sacola|la bolsa (de compras)|
a sala|la sala|
a semana|la semana|
a senhora|la señora|
o sonho|el sueño|
a sopa|la sopa|
o suco|el jugo|
a surpresa|la sorpresa|
a tarde|la tarde (à tarde = en la tarde); tarde|
o táxi|el taxi|
o técnico|el técnico|
o tempo|el tiempo / el clima|
a terra|la tierra|
a tia|la tía|
o trabalho|el trabajo / yo trabajo|
a vaca|la vaca|
a verdade|la verdad|
a vez|la vez|
a vida|la vida|
o vinho|el vino|
o vizinho|el vecino|vizinha
a volta|la vuelta|
o xadrez|el ajedrez|
a camisa|la camisa|camisas
o carro|el carro|
o campo|el campo|`;
const AGQ_W=`ser|ser|sou é são somos era foi sejam seria seja
estar|estar|estou está estão estava estavam esteja
ter|tener / haber|tenho tem têm temos tinha tiver tivesse teremos tenha teve
ir|ir|vou vai vamos vão fui
haver|haber (há = hay / hace)|há havia
chamar|llamar (chamar-se = llamarse)|chamo chama
morar|vivir (en un lugar)|moro mora
falar|hablar|falo fala fale falou
aprender|aprender|aprendo aprendendo
querer|querer|quero quer
poder|poder|posso pode podemos poderia podia
ajudar|ayudar|ajudála ajudá-la ajuda
procurar|buscar|procurando procuramos
ficar|quedarse / quedar / ponerse|fica ficou fico
comer|comer|como come comeram comemos comem
tomar|tomar|tomo toma
fazer|hacer|faria faço faz fez fazem feito
cozinhar|cocinar|cozinhamos cozinhou
acordar|despertarse|acordo acorda acordou acordei
estudar|estudiar|estudo estuda
dormir|dormir|durmo dormi dormiu dormindo
pagar|pagar|
sentir|sentir|sentiuse sentindo sinto sentiu-se
precisar|necesitar (precisar de)|precisa precisamos
descansar|descansar|
beber|beber|
trabalhar|trabajar|trabalha trabalhando
viajar|viajar|viajo viaja viajaria
sair|salir|sai saído
durar|durar|dura
ver|ver|vi vê visto
visitar|visitar|visitei
crescer|crecer|
gostar|gustar (gostar de)|gosto gosta gostaria
organizar|organizar|organizo
lidar|manejar (lidar com)|lida
começar|empezar|
funcionar|funcionar|funciona
chegar|llegar|cheguei chegou chega
mandar|mandar / enviar|
preferir|preferir|prefiro preferiria
trocar|cambiar|
esperar|esperar|espero espera esperando
dar|dar|dá deu
combinar|acordar algo (combinado = trato hecho)|combinado
concordar|estar de acuerdo|concordo
achar|creer / pensar|acho acha
comprar|comprar|compraria
parecer|parecer|parece parecia
vir|venir|veio vem venha
escrever|escribir|escreveu escrito
rir|reírse|ri riu
descer|bajar / bajarse|descem
dizer|decir|diz disse dizia dito
entender|entender|entende
gritar|gritar|grita gritam
convidar|invitar|convida
chover|llover|chove
sentar|sentar|sentada sentadas
abrir|abrir|abre
conhecer|conocer|conhece conhecia
pegar|coger / tomar|pega
conversar|conversar|conversam conversou
receber|recibir|recebeu
colocar|poner|coloquei
encontrar|encontrar / encontrarse con|encontro encontrou
ligar|llamar por teléfono / encender|ligou
tocar|tocar / timbrar|tocou
perguntar|preguntar|perguntou
olhar|mirar|olhou olha olhe
aparecer|aparecer|apareceu
partir|partir / irse|partido
colecionar|coleccionar|coleciono
explicar|explicar|explicou
faltar|faltar|falta
saber|saber|sabia
sorrir|sonreír|sorriu
terminar|terminar|terminou
inventar|inventar|inventou
anotar|anotar|anotou
fechar|cerrar|fechou fechei
andar|andar|andava
entrar|entrar|entrou
jogar|jugar / botar (jogar fora)|jogou
apagar|apagar|apagou
voltar|volver|voltou
nadar|nadar|
limpar|limpiar|limpo
esquecer|olvidar|esqueceu
ler|leer|
mostrar|mostrar|mostrou
deixar|dejar|deixa
acreditar|creer|acredita
render|rendir|rende
cansar|cansar|cansa
continuar|seguir / continuar|continua
cometer|cometer|comete
correr|correr|corre
eu|yo|
você|tú / usted|vocês
ele|él|eles
ela|ella|elas
nós|nosotros|
me|me|
mim|mí|
se|se / si (condición)|
lhe|le (a él, a ella)|
conosco|con nosotros|
o|el; antes de verbo: lo|os
a|la; a|as
um|un / uno|uma
no|en el (em + o)|na nos nas
do|del (de + o)|da dos das
ao|al (a + o)|
à|a la (a + a) / en la (à noite)|às
pelo|por el (por + o)|pela
dela|de ella|
dele|de él|
meu|mi (masculino)|meus
minha|mi (femenino)|
seu|tu / su|sua seus
esse|ese|essa
isso|eso|
este|este|
outro|otro|
algum|algún|alguma
nenhum|ninguno|nenhuma
nada|nada|
cada|cada|
todo|todo|todos toda tudo
quem|quién|
que|que / qué|quê
qual|cuál|quais
quanto|cuánto|quantos quantas
quando|cuándo / cuando|
onde|dónde|
como|cómo / como|
por|por|
porque|porque|
para|para / a|
de|de|
em|en|
com|con|
sem|sin|
desde|desde|
até|hasta|
sobre|sobre|
entre|entre|
perto|cerca|
atrás|detrás|trás
embaixo|debajo|
cima|encima (em cima = encima)|
fora|afuera|
depois|después|
e|y|
ou|o|
mas|pero|
mais|más|
menos|menos|
embora|aunque|
então|entonces|
assim|así|
mesmo|mismo; de verdad (mesmo assim = aun así)|mesma
ainda|todavía|
já|ya|
só|solo / solamente|
também|también|
não|no|
sim|sí|
muito|muy / mucho|muita muitos muitas
pouco|poco|
bastante|bastante / un buen rato|
demais|demasiado|
tão|tan|
bem|bien / bien (muy)|
mal|mal|
hoje|hoy|
ontem|ayer|
amanhã|mañana (el día siguiente)|
agora|ahora|
sempre|siempre|
nunca|nunca|
cedo|temprano|
de repente|de repente|repente
novo|nuevo / joven|nova
aqui|aquí|
ali|allí|
lá|allá|
oi|hola|
olá|hola|
tchau|chao|
logo|luego / pronto|
obrigada|gracias (dicho por una mujer)|obrigado
favor|favor|
igualmente|igualmente|
bom|bueno|boa
ótimo|excelente|
legal|chévere|
melhor|mejor|
grande|grande|
pequeno|pequeño|pequena
lindo|lindo|linda
gostoso|rico (sabor)|gostosas
barato|barato|baratas
caríssimo|carísimo|caríssimos
divertido|divertido|divertida
unido|unido|unida
sozinho|solo|sozinha
juntos|juntos|
disponível|disponible|
incluído|incluido|incluídas
próximo|próximo|próxima
responsável|responsable|
rápido|rápido|
calmo|calmado|calma
forte|fuerte|fortes
barulhento|ruidoso|
justo|justo|
vermelho|rojo|vermelha
azul|azul|
verde|verde|
amarelo|amarillo|
branco|blanco|branca
vazio|vacío|vazia
quente|caliente|
frio|frío|
morno|tibio|
escuro|oscuro|
claro|claro / luminoso|
silencioso|silencioso|
velho|viejo|velha
antigo|antiguo|antigos
pesado|pesado|pesada
leve|liviano|
último|último|última
verdadeiro|verdadero|
aberto|abierto|abertas
seguinte|siguiente|
curto|corto|curta
passado|pasado|
primeiro|primero|primeira
nervoso|nervioso|
importante|importante|
diferente|diferente|
infelizmente|lamentablemente|
profissionalmente|profesionalmente|
exatamente|exactamente|
antigamente|antes, en otra época|
enfim|por fin|
dois|dos|duas
três|tres|
quatro|cuatro|
cinco|cinco|
seis|seis|
sete|siete|
oito|ocho|
nove|nueve|
onze|once|
doze|doce|
quinze|quince|
vinte|veinte|
trinta|treinta|
quarenta|cuarenta|
cento|ciento|
cem|cien|
mil|mil|
oitocentos|ochocientos|
segunda-feira|lunes|
quarta-feira|miércoles|
sexta-feira|viernes|
alemão|alemán|
toc|toc (golpe en la puerta)|
aí|ahí (e aí? = ¿qué hubo?)|
curitiba|Curitiba|
colômbia|Colombia|
salvador|Salvador (ciudad de Bahía)|
são paulo|São Paulo|paulo
janeiro|enero (Rio de Janeiro)|`;
const AGQ_PRP=[["Moro ___ Brasil.","no",["na","em o","do"],"em + o = no.","Vivo en Brasil."],["Trabalho ___ cidade.","na",["no","em a","da"],"em + a = na.","Trabajo en la ciudad."],["A porta ___ carro está aberta.","do",["da","de o","no"],"de + o = do.","La puerta del carro está abierta."],["Gosto ___ praia.","da",["a","na","de a"],"Gostar de + a = da.","Me gusta la playa."],["Obrigada ___ convite.","pelo",["por o","pela","para o"],"por + o = pelo.","Gracias por la invitación."],["Passamos ___ rua Augusta.","pela",["por a","pelo","na a"],"por + a = pela.","Pasamos por la calle Augusta."],["Vou ___ mercado.","ao",["à","a o","no a"],"a + o = ao.","Voy al mercado."],["Vou ___ padaria.","à",["ao","á","a a"],"a + a = à, con la tilde al revés.","Voy a la panadería."],["O filme começa ___ oito.","às",["as","nas","aos"],"Las horas van con às.","La película empieza a las ocho."],["Estudo ___ noite.","à",["na","a la","no"],"En la noche = à noite.","Estudio en la noche."],["Os livros ___ alunos.","dos",["das","de os","nos"],"de + os = dos.","Los libros de los alumnos."],["Ela pensa ___ férias.","nas",["em as","das","nos"],"Pensar em + as = nas.","Ella piensa en las vacaciones."],["Gosto ___ livro. (de + este)","deste",["de este","neste","desse"],"de + este = deste.","Me gusta este libro."],["Moro ___ casa. (em + esta)","nesta",["em esta","desta","nessa"],"em + esta = nesta.","Vivo en esta casa."],["A mãe ___ (de + ele)","dele",["de ele","dela","seu"],"de + ele = dele: la mamá de él.","La mamá de él."],["No fim ___ semana.","de",["da a","do","na"],"Fim de semana va sin artículo.","El fin de semana."]];
const AGQ_FAL=[["esquisito","raro","exquisito","Que filme esquisito!","Exquisito es «delicioso».",["aburrido"]],["oficina","taller","oficina","O carro está na oficina.","Oficina es «escritório».",["garaje"]],["apelido","apodo","apellido","Meu apelido é Bia.","Apellido es «sobrenome».",["segundo nombre"]],["polvo","pulpo","polvo","O polvo tem oito braços.","Polvo es «pó».",["pollo"]],["borracha","borrador o caucho","borracha","Preciso de uma borracha.","Borracha es «bêbada».",["bota"]],["largo","ancho","largo","O rio é muito largo.","Largo es «comprido».",["profundo"]],["salada","ensalada","salada (con sal)","Eu quero uma salada.","Salada (con sal) es «salgada».",["sopa"]],["cena","escena","cena","Que cena engraçada!","Cena es «jantar».",["fiesta"]],["escova","cepillo","escoba","Comprei uma escova de dentes.","Escoba es «vassoura».",["crema"]],["ligar","llamar por teléfono","coquetear","Vou ligar para você.","También es «encender»: ligar a luz.",["visitar"]],["sobrenome","apellido","apodo","Qual é o seu sobrenome?","Apodo es «apelido».",["dirección"]],["embaraçada","enredada o apenada","embarazada","Fiquei embaraçada com a pergunta.","Embarazada es «grávida».",["enojada"]],["taça","copa","taza","Uma taça de vinho.","Taza es «xícara».",["botella"]],["acordar","despertarse","acordar","Preciso acordar cedo.","Acordar es «combinar»; recordar es «lembrar».",["acostarse"]],["brincar","jugar (los niños)","brincar","As crianças querem brincar.","Brincar es «pular».",["cantar"]],["copo","vaso","copo","Um copo de água, por favor.","El copo de nieve es «floco».",["plato"]],["graça","gracia","grasa","Ele tem muita graça.","Grasa es «gordura».",["prisa"]],["rato","ratón","rato","Tem um rato na cozinha!","Un rato es «um tempinho».",["gato"]],["todavia","sin embargo","todavía","É caro; todavia, é bom.","Todavía es «ainda».",["también"]],["vaso","matera o jarrón","vaso","O vaso de flores caiu.","Vaso es «copo».",["mesa"]],["pasta","carpeta o maletín","pasta","Os papéis estão na pasta.","La pasta de comer es «massa» o «macarrão».",["billetera"]],["presunto","jamón","presunto","Um sanduíche de presunto.","Presunto es «suposto».",["queso"]]];
const AGQ_ORD=[["Eu sou da Colômbia.","Soy de Colombia.","de + a = da.",0],["Eu me chamo Ana.","Me llamo Ana.","El «me» va antes del verbo en Brasil.",0],["Eu gosto de café com leite.","Me gusta el café con leche.","Gostar de.",0],["Onde fica a estação?","¿Dónde queda la estación?","Los lugares «ficam».",0],["Você tem tempo amanhã?","¿Tienes tiempo mañana?","La pregunta es igual a la afirmación; solo cambia la voz.",0],["A gente vai ao parque.","Vamos al parque.","A gente + verbo en singular.",0],["Quero um suco de laranja.","Quiero un jugo de naranja.","Jugo = suco.",0],["Minha irmã mora em Recife.","Mi hermana vive en Recife.","Vivir en un lugar = morar.",0],["Eu trabalho no escritório.","Trabajo en la oficina.","em + o = no.",0],["O ônibus sai às oito.","El bus sale a las ocho.","A las = às.",0],["Não estou com fome.","No tengo hambre.","Estar com fome.",0],
 ["Ontem eu fui ao cinema.","Ayer fui a cine.","Pasado de ir: eu fui.",1],["Vou ficar em casa hoje.","Hoy me voy a quedar en casa.","Vou + verbo, sin «a».",1,["Hoje vou ficar em casa"]],["Ela está lendo um livro.","Ella está leyendo un libro.","Estar + -ndo.",1],["Nós comemos pizza no sábado.","Comimos pizza el sábado.","El sábado (fecha) = no sábado.",1],["Você pode me ajudar, por favor?","¿Me puedes ayudar, por favor?","El «me» va pegado al verbo que lo necesita.",1],["Fui à praia com a minha amiga.","Fui a la playa con mi amiga.","a + a = à.",1],["O meu irmão é mais alto que eu.","Mi hermano es más alto que yo.","Mais … que.",1],["Preciso comprar uma passagem de ônibus.","Necesito comprar un tiquete de bus.","El tiquete de viaje = passagem.",1],["Ele chegou tarde porque choveu muito.","Llegó tarde porque llovió mucho.","Pasado con ele: chegou.",1],
 ["Quando eu tiver tempo, vou viajar.","Cuando tenga tiempo, voy a viajar.","Futuro de subjuntivo: quando eu tiver.",2],["Se eu tivesse dinheiro, compraria uma casa.","Si tuviera plata, compraría una casa.","tivesse … compraria.",2],["Embora esteja cansada, vou estudar.","Aunque estoy cansada, voy a estudiar.","Embora + subjuntivo.",2],["Este é o livro de que eu falei.","Este es el libro del que hablé.","Falar de → de que.",2],["Se chover amanhã, ficamos em casa.","Si llueve mañana, nos quedamos en casa.","Se + futuro de subjuntivo.",2],["Espero que você goste do presente.","Espero que te guste el regalo.","Espero que + subjuntivo; gostar DE.",2],["A casa foi construída há cem anos.","La casa fue construida hace cien años.","Pasiva con foi; hace = há.",2],["Quanto mais eu falo, mais eu aprendo.","Mientras más hablo, más aprendo.","Quanto mais … mais.",2]];
/* eu · você/ele · nós · eles  |  pasado eu · ele · nós · eles */
const AGQ_VB=`ser|ser|sou é somos são|fui foi fomos foram
estar|estar|estou está estamos estão|estive esteve estivemos estiveram
ter|tener|tenho tem temos têm|tive teve tivemos tiveram
ir|ir|vou vai vamos vão|fui foi fomos foram
fazer|hacer|faço faz fazemos fazem|fiz fez fizemos fizeram
poder|poder|posso pode podemos podem|pude pôde pudemos puderam
querer|querer|quero quer queremos querem|quis quis quisemos quiseram
dizer|decir|digo diz dizemos dizem|disse disse dissemos disseram
ver|ver|vejo vê vemos veem|vi viu vimos viram
vir|venir|venho vem vimos vêm|vim veio viemos vieram
saber|saber|sei sabe sabemos sabem|soube soube soubemos souberam
falar|hablar|falo fala falamos falam|falei falou falamos falaram
morar|vivir (en un lugar)|moro mora moramos moram|morei morou moramos moraram
trabalhar|trabajar|trabalho trabalha trabalhamos trabalham|trabalhei trabalhou trabalhamos trabalharam
gostar|gustar|gosto gosta gostamos gostam|gostei gostou gostamos gostaram
comer|comer|como come comemos comem|comi comeu comemos comeram
beber|beber|bebo bebe bebemos bebem|bebi bebeu bebemos beberam
abrir|abrir|abro abre abrimos abrem|abri abriu abrimos abriram
dormir|dormir|durmo dorme dormimos dormem|dormi dormiu dormimos dormiram
chegar|llegar|chego chega chegamos chegam|cheguei chegou chegamos chegaram
comprar|comprar|compro compra compramos compram|comprei comprou compramos compraram
ler|leer|leio lê lemos leem|li leu lemos leram`;
function agqNum(n){const U=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","quatorze","quinze","dezesseis","dezessete","dezoito","dezenove"],D=["","","vinte","trinta","quarenta","cinquenta","sessenta","setenta","oitenta","noventa"],C=["","cento","duzentos","trezentos","quatrocentos","quinhentos","seiscentos","setecentos","oitocentos","novecentos"];
 if(n<20)return U[n];if(n<100)return D[Math.floor(n/10)]+(n%10?" e "+U[n%10]:"");if(n===100)return "cem";return C[Math.floor(n/100)]+(n%100?" e "+agqNum(n%100):"");}
const AGQ_P=["eu","você","nós","eles"];
AG_PK.pt={nm:"portugués",Nm:"Portugués",ch:"nimbo",bcp:"pt-BR",eng:"Brazilian Portuguese",hint:"Brazilian Portuguese, use você",sc:AGQ_SC,fix:AGQ_FIX,es:AGQ_ES,pron:AGQ_PR,pairs:AGQ_PAIRS,tx:AGQ_TX,ex:AGQ_EX,bank:AGQ_BANK,top:AGD_TOPICS.map(function(t){return[t[0],t[1],t[2].replace("a German city","Brazil")];}),gk:"prp",keys:"ãõçáéêô",bravo:"Muito bem!",
 dig:{"2":"dois","3":"três","4":"quatro","5":"cinco","6":"seis","7":"sete","8":"oito","9":"nove","10":"dez","11":"onze","12":"doze","20":"vinte","30":"trinta","40":"quarenta"},
 dic:agdDic(agrNouns(AGQ_NS).concat(agdN2(AGQ_N2)),AGQ_W,{ana:1,lena:1,laura:1,mia:1,nora:1,paul:1,tim:1,jonas:1,rafael:1}),
 dr:agrDr({nouns:AGQ_NS,artNm:"O o A",artOps:function(){return["o","a"];},rule:function(n){return "Aquí coincide con el español en casi todas: "+n.full+".";},prpNm:"no, na, do, pelo…",prp:AGQ_PRP,fal:AGQ_FAL,ord:AGQ_ORD,vb:AGQ_VB,pr:AGQ_P,num:agqNum,
  fake:function(v,k){const st=v.i.slice(0,-2);return[st+"o",st+"am",st+"emos"];},
  vwhy:function(v,k){return v.i+": "+v.f.map(function(f,i){return AGQ_P[i]+" "+f;}).join(", ")+"."+(/^(falar|morar|trabalhar|gostar|comer|beber|abrir|chegar|comprar)$/.test(v.i)?" Es regular: "+(/ar$/.test(v.i)?"-o, -a, -amos, -am.":/er$/.test(v.i)?"-o, -e, -emos, -em.":"-o, -e, -imos, -em."):" Es irregular: conviene memorizarlo.");},
  pasNm:"Pasado: fui, fez, comeu",pasS:"Lo que ya pasó y terminó",pas:function(v){const k=rnd(4),r=v.p[k];return{id:"p"+v.i+k,k:"op",q:"Ontem "+AGQ_P[k]+" ___.  ("+v.i+")",lg:"en",tr:v.es,ops:agdOps(r,v.p.concat(v.f)),r:r,why:"Pasado de "+v.i+": "+v.p.map(function(f,i){return AGQ_P[i]+" "+f;}).join(", ")+".",full:"Ontem "+AGQ_P[k]+" "+r+".",es:""};},
  tips:{art:"Casi todo coincide con el español, pero hay rebeldes: o leite, a viagem, a cor. Esas son las que importan.",prp:"En portugués la preposición y el artículo se pegan: em más o es no, de más a es da, por más o es pelo.",fal:"Se parecen a una palabra española, pero dicen otra cosa. Lee la frase completa antes de escoger.",ord:"El orden es casi el del español. Fíjate en «gostar de», en «a gente» con verbo en singular y en «vou» más verbo sin «a».",vrb:"Con você, ele, ela y a gente el verbo es el mismo. Por eso solo necesitas cuatro formas.",pas:"Es como nuestro pasado simple. En los regulares: eu falei, ele falou, nós falamos, eles falaram.",num:"Une con «e»: vinte e quatro. Ojo con seis y três, y con sessenta y setenta, que suenan parecido.",dic:"Escribe lo que oigas, con tildes, ç y ~. Puedes oír las veces que quieras."}})};
