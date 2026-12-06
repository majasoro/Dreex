// unidad original de dreex.
(() => {
  const { introductory, expand, choice, addAssessmentContext } = pedagogyAuthoring;
  const unit = introductory({
      slug:'pointing-to-objects', target:'demonstratives', title:'Esta carpeta, esos libros',
      objective:'Identifica objetos cercanos y lejanos y selecciona demostrativos según su número.',
      theory:'This y these señalan lo que presentas como cercano. That y those señalan algo más alejado. This y that acompañan al singular; these y those al plural. También funcionan solos cuando señalas algo que ambos pueden identificar.',
      structure:'this folder / these folders; that book / those books',
      examples:['This folder is mine.', 'Those books are for Ali.', 'Are these yours?'],
      error:'Evita “this books”. Con books cerca de ti usa these. Si están lejos, usa those.',
      vocabulary:'folder (carpeta), shelf (estante), near (cerca), across the room (al otro lado), labels (etiquetas)',
      pronunciation:'Distingue this /ðɪs/ de these /ðiːz/. These tiene una vocal más larga y una consonante final sonora.',
      reading:'Desk labels: This folder beside the sign is for the tutor. Those books on the far shelf are for visitors. These pens here are for everyone.',
      listening:'Please take this blue folder from my hand. Leave those red folders on the shelf across the room.',
      readingCheck:['¿Para quién son los libros del estante lejano?',['The tutor','Visitors','Everyone'],1,'Those books are for visitors.'],
      listeningCheck:['¿Qué debes tomar?',['A blue folder','Red folders','A red pen'],0,'La instrucción pide this blue folder.'],
      speaking:['Señala un objeto junto a ti y dos objetos lejos en una foto. Nómbralos con frases cortas.',['Usa this con un singular cercano.','Usa those con un plural lejano.','Cada frase identifica el objeto de la foto.']],
      writing:['Dibuja una mesa y un estante al fondo. Escribe tres etiquetas con demostrativos para dirigir a un visitante.',['Distingue las dos zonas.','Usa demostrativos con singular y plural.','Las palabras elegidas señalan los objetos dibujados.']],
      forms:`
diagnostic|La pluma está en tu mano: ___ pen is mine.~This~Cerca y singular pide this.|Los papeles están al otro lado: ___ papers are ready.~Those~Lejos y plural pide those.
practice|Tienes junto a ti dos lápices: ___ pencils are new.~These~Cerca y plural exige these.|Ves un reloj en la pared opuesta: ___ clock is fast.~That~Lejos y singular exige that.|Señala la silla a tu lado: Is ___ chair free?~this~La silla es una y está cerca.|Señala unos mapas al fondo: Are ___ maps for us?~those~Los mapas están lejos y son varios.
assessment|Estás sosteniendo una llave: ___ key opens the door.~This~Se trata de una llave cercana.|Señala dos ventanas al fondo: ___ windows are closed.~Those~Las ventanas son plurales y lejanas.|Señala las fotografías en tu mano: ___ photos are new.~These~Estas fotos están próximas.
assessmentAlternate|Habla del autobús señalado lejos: ___ bus is ours.~That~Un referente lejano singular usa that.|Estás junto a varias cajas. Completa: Are ___ boxes empty?~these~Son varias cajas cercanas.
transfer|En mesa de objetos perdidos tienes dos mochilas delante: Are ___ your bags?~these~El plural cercano permite usar these solo o con el sustantivo.|Desde la puerta, muestra una única oficina al fondo: ___ office is open.~That~La oficina está lejos.
transferAlternate|Entrega un cuaderno que sostienes: ___ notebook is for you.~This~El cuaderno está a tu alcance.|Envía a otra persona por varios folletos al fondo: Bring me ___ leaflets, please.~those~Los folletos son lejanos y plurales.
review|Completa para dos vasos ante ti: ___ glasses are clean.~These~Plural cercano toma these.|Completa para una mesa al fondo: ___ table is free.~That~Singular lejano toma that.
reviewAlternate|Señala varias sillas lejos: ___ chairs are broken.~Those~Those combina distancia y plural.|Muestra un pase que llevas en mano: ___ pass is valid.~This~This combina cercanía y singular.
repair|Corrige solo “this” en “this keys” si las llaves están en tu mano.~these~These concuerda con keys y mantiene cercanía.
retryAssessment|Señala un abrigo lejos: Is ___ coat hers?~that~That indica un abrigo distante.|Señala monedas frente a ti: ___ coins are not mine.~These~Monedas plurales y cercanas piden these.
retryTransfer|Indica un armario al otro extremo de la sala: Put the papers in ___ cupboard.~that~El armario es un referente singular distante.|Presenta tres etiquetas nuevas que sostienes: Use ___ labels.~these~Las etiquetas son varias y están contigo.
sufficiency|Señalas un borrador junto a tu mano: Take ___ eraser.~this~Se trata de un objeto singular junto al hablante.|Señalas mapas al fondo: Don’t move ___ maps.~those~Los mapas están lejos y en plural.`
  });
  expand(unit, { title: 'Señalar desde el punto de vista del hablante',
      explanation: 'La distancia depende de quien habla. Si sostienes una carpeta, di this folder. Si tu compañero la tiene y tú la ves desde lejos, puedes decir that folder. El demostrativo puede aparecer sin sustantivo si el objeto es claro. En inglés no se combina con a ni con the delante del mismo sustantivo.',
      examples: [
        'This label is for my bag.', 'That shelf is for visitors.', 'These forms are blank.', 'Those folders belong to the office.',
        'Is this your receipt?', 'Are those your boots?', 'I don’t need that card.', 'I can’t read these labels.',
        'This is the new form.', 'That is your chair by the window.', 'These are my notes.', 'Those are the spare chairs.'
      ],
      practice: `
Tienes un vaso delante. Completa “___ is my glass” sin repetir glass.~This~El demostrativo funciona como pronombre singular cercano.
Ves varios coches a distancia. Completa “___ are taxis”.~Those~Plural y distancia requieren those.
Tu compañero sostiene una foto lejos de ti: “Is ___ your photo?”~that~La distancia se interpreta desde quien habla.
Quita el artículo sobrante de “the this chair”. Escribe la expresión correcta.~this chair~No se antepone the al demostrativo.
Un libro está en tu mano. Corrige solo “those” en “those book”.~this~El libro es singular y cercano.
Hay varias llaves bajo tu mano. Corrige solo “that” en “that keys”.~these~Las llaves están cerca y son plurales.
Señala la única puerta del fondo: Go through ___ door.~that~Puerta singular distante.
Pides que te dejen unas etiquetas al lado de tu mano: Leave ___ labels here.~these~El referente es un grupo cercano.
Comprueba el número con el verbo. Completa “These papers ___ mine” con be.~are~These y papers son plurales.
Señala un edificio lejano y completa “___ is the library”.~That~That funciona solo si puedes indicar el edificio.
Corrige solo el verbo en “Those boxes is heavy”.~are~Boxes es plural y concuerda con are.
Señala dos lápices en tu mano: “___ are yours”.~These~Se pueden señalar sin repetir el sustantivo.
Escribe this o these para una única entrada que tienes en la mano: “Is ___ valid?”~this~Una entrada cercana usa this.
Desde la calle ves un escaparate al fondo: “I like ___ window display”.~that~El escaparate es singular y está lejos.`,
      assessment: `
En recepción, señala varios pases sobre el mostrador donde estás: “___ passes are for the tour”.~These~Los pases son varios y se encuentran cerca de quien habla.
A lo lejos solo hay una taquilla. Pregunta si está abierta usando that, “ticket booth” y open.~Is that ticket booth open~That concuerda con el singular distante; is abre la pregunta.
Corrige “Those signs over there is in English”. Escribe la frase completa.~Those signs over there are in English~El demostrativo y el sustantivo plurales requieren are.`
  }, ['match', 'Relaciona cada etiqueta con lo que puedes señalar desde tu mesa.',
      ['this notebook', 'those notebooks', 'these notebooks'], ['0', '1', '2'],
      'This señala uno cerca, those señala varios lejos y these señala varios cerca.',
      ['Un cuaderno en tu mano', 'Varios cuadernos en el estante del fondo', 'Varios cuadernos sobre tu mesa']], [
      'Una persona sostiene una radio junto a ti. Pregunta si es nueva usando this, radio y new.~Is this radio new~Un objeto singular cercano toma this; is inicia la pregunta.',
      'Desde la entrada indicas los interruptores lejanos. Completa “Turn off ___ switches”.~those~Those señala varios referentes distantes.',
      'En “this red folders”, corrige el demostrativo para carpetas que están en tu mano.~these~These concuerda con folders y mantiene cercanía.',
      'Señala tres sillas junto a ti sin repetir chairs: “___ are free”.~These~These puede funcionar solo y marca plural cercano.'
  ]);
  addAssessmentContext(unit,
    "At the help desk: These keys in my hand are for Room A. That key by the window is for Room B. Those passes on the far wall are for visitors.",
    "Use this chair beside me. Leave those chairs near the far door for the evening group.",
    [choice("reading", "Según el aviso de recepción, ¿qué abre la sala B?", ["La llave junto a la ventana", "Las llaves en la mano", "Los pases de la pared"], 0, "That key by the window is for Room B identifica la llave correcta."),
      choice("listening", "¿Para quién se reservan las sillas de la puerta lejana?", ["Para el grupo de la tarde", "Para la persona junto al hablante", "Para el personal de recepción"], 0, "Those chairs señala las sillas lejanas, que son para el grupo de la tarde.")]);
  alphaContent.push(unit);
})();
