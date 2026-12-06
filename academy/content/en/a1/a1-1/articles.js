// unidad original de dreex.
(() => {
  const { introductory, expand, choice, addAssessmentContext } = pedagogyAuthoring;
  const unit = introductory({
      slug:'classroom-objects', target:'articles', title:'Objetos del aula',
      objective:'Pide tres objetos singulares con a o an y distingue un objeto ya identificado.',
      theory:'A y an presentan un objeto contable singular. Elige por el primer sonido de la palabra siguiente, también si hay adjetivo. Usa an antes de sonido vocálico y a antes de sonido consonántico. Si ambas personas ya saben cuál es el objeto, puede corresponder the.',
      structure:'a pencil / an eraser / an old ruler / the ruler on your desk',
      examples:['Can I have an eraser, please?', 'Here’s a blue pen.', 'The pen in this box is mine.'],
      error:'En a university card y an hour manda el sonido: university empieza con /j/ y la h de hour es muda.',
      vocabulary:'eraser (goma), ruler (regla), marker (marcador), folder (carpeta), pencil case (estuche)',
      pronunciation:'Escucha el enlace en an eraser. La n pertenece al artículo aunque suene unida a la palabra que sigue.',
      reading:'Supply desk: You can borrow a ruler and an eraser. Return the ruler before lunch. Keep the eraser until Friday.',
      listening:'I need a marker for the board and an empty folder for these papers. The marker must be black.',
      readingCheck:['¿Qué debes devolver antes del almuerzo?',['The eraser','The ruler','The folder'],1,'Return the ruler indica que debes devolver la regla.'],
      listeningCheck:['¿De qué color debe ser el marcador?',['Black','Blue','Red'],0,'La última instrucción dice black.'],
      speaking:['Pide una goma, un marcador y un objeto adicional del aula con cortesía.',['Pide tres objetos identificables.','Usa a y an cuando corresponde.','Incluye una fórmula cortés.']],
      writing:['Escribe una nota solicitando dos objetos que todavía no tienes y menciona una regla ya identificada.',['Incluye los dos objetos solicitados.','Distingue a o an de the según el contexto.','La regla identificada tiene una referencia clara.']],
      forms:`
diagnostic|Completa ___ pencil.~a~Pencil empieza con consonante.|Completa ___ orange notebook.~an~Orange comienza con vocal.
practice|Pide ___ marker para escribir.~a~Marker inicia con /m/.|Necesitas ___ extra sheet.~an~Extra empieza con vocal.|Pide ___ useful guide.~a~Useful arranca con /j/.|Complete: Please return ___ pen I lent you.~the~La persona sabe cuál es el bolígrafo.
assessment|Un objeto nuevo: ___ empty pencil case.~an~Empty empieza con vocal.|Para identificar la mesa ya acordada: Put it on ___ agreed table.~the~La mesa se identifica por el acuerdo.|Necesitas por primera vez ___ wooden ruler.~a~Wooden comienza con /w/.
assessmentAlternate|Presenta un nuevo objeto: ___ English dictionary.~an~English empieza con vocal.|Pide prestado ___ calculator disponible cualquiera.~a~Calculator empieza con consonante.
transfer|En el mostrador pide ___ umbrella para salir.~an~Umbrella comienza con vocal.|Habla del estuche que ya señalaste: Where is ___ pencil case?~the~El estuche está identificado.
transferAlternate|Necesitas ___ blue folder para las reglas.~a~Blue empieza con consonante.|Pide ___ open box para esos papeles.~an~Open empieza con vocal.
review|Pide ___ notebook cualquiera.~a~Notebook empieza con consonante.|Completa: We have ___ hour before class.~an~La h de hour es muda.
reviewAlternate|Presenta ___ old poster que acabas de encontrar.~an~Old inicia con vocal.|Recoge el libro que nombraron: Get ___ book we discussed.~the~El libro ya está identificado.
repair|Presenta ___ eraser sin señalar ninguna en particular.~an~Eraser empieza con sonido vocálico.
retryAssessment|Pide ___ yellow highlighter.~a~Yellow inicia con /j/.|Menciona ___ item de la lista cualquiera.~an~Item empieza con vocal.
retryTransfer|Consigue ___ additional chair para el grupo.~an~Additional comienza con vocal.|Usa ___ black pen nuevo para el cartel.~a~Black comienza con consonante.
sufficiency|Una compañera pide ___ ink cartridge cualquiera.~an~Ink comienza con vocal.|Avisas que trajiste ___ small backpack.~a~Small empieza con consonante.`
  });
  expand(unit, { title: 'La primera mención y las referencias compartidas',
      explanation: 'Haz una primera mención con a/an si cualquiera que cumpla la descripción sirve. Cuando especificas cuál, usa the si el lector puede identificarlo. A y an requieren un contable singular. No los añadas a un plural ni a un nombre de masa como paper cuando significa material; para una unidad, di a sheet of paper.',
      examples: [
        'We need a ruler.', 'I found an orange pen.', 'Can I borrow a black marker?', 'Please bring an extra chair.',
        'I need a USB cable.', 'Wait an hour before opening the box.', 'I have a notebook. The notebook is green.',
        'Close the door next to the desk.', 'Take the only umbrella.', 'There are pencils by the window.',
        'We need paper for the printer.', 'Can I have a sheet of paper?'
      ],
      practice: `
Completa ___ USB cable. USB se pronuncia letra por letra.~a~La primera letra se pronuncia con /j/.
Completa ___ ID card. ID se lee letra por letra.~an~I comienza con un sonido vocálico.
Pide ___ large envelope cualquiera.~a~El sonido de large determina el artículo.
Completa ___ unmarked envelope, si cualquiera sirve.~an~Unmarked empieza con vocal.
Elige el artículo de “___ university notebook” para una primera mención.~a~University empieza con el sonido /j/.
Corrige “an heavy box” y escribe solo el artículo correcto.~a~Heavy comienza con h pronunciada.
Pide que devuelvan el diccionario concreto que está sobre tu mesa: Return ___ dictionary on my desk.~the~El lugar especifica el diccionario.
Completa “We need ___ sheet of paper” con a o an.~a~Sheet es la unidad contable y comienza con consonante.
Elimina el artículo indebido y escribe “a pencils” correctamente en plural indefinido.~pencils~A no acompaña un plural.
Se anuncia el único reloj de la sala: Check ___ only clock.~the~Only hace identificable el referente.
En “Please close ___ door behind you” se identifica la puerta. Completa.~the~Behind you especifica cuál.
Una compañera pide un cable cualquiera. Completa “Do you have ___ spare cable?”~a~Spare empieza con consonante.
Completa “We need ___ orange label” para pedir una etiqueta nueva.~an~Orange aporta el primer sonido.
Escribe solo la palabra de medida que falta: a ___ of paper.~sheet~Sheet convierte el material en una unidad contable.`,
      assessment: `
Dos personas buscan el cartel que colocaron ayer: Have you seen ___ poster we put up yesterday?~the~La relativa identifica el cartel compartido.
En una compra de material, elige a o an en “___ A4 folder”.~an~La letra A se pronuncia con sonido vocálico inicial.
Reescribe “I need an scissors” con “pair” para pedir unas tijeras.~I need a pair of scissors~A se aplica a pair, que es contable, singular y comienza con consonante.`
  }, ['multiple', 'Selecciona las dos peticiones que usan an porque el sonido siguiente es vocálico.',
      ['an orange pen', 'an useful ruler', 'an empty bag', 'an USB cable'], ['0', '2'],
      'Orange y empty empiezan con una vocal. Useful y USB empiezan con /j/.'], [
      'Lee un inventario: “I found a key. ___ key opens the cupboard.”~The~La segunda mención señala la llave encontrada.',
      'Pide “___ unopened packet” cuando sirve cualquiera.~an~Unopened empieza por un sonido vocálico.',
      'Corrige solo el artículo de “an yellow folder”.~a~Yellow arranca con el sonido consonántico /j/.',
      'Si se menciona “the only marker”, ¿ya está identificado? Responde sí o no.~sí/si~Only permite identificar cuál es el marcador.'
  ]);
  addAssessmentContext(unit,
    "Print room: Take an A4 envelope and a green label. The envelope goes to the main office. Keep the label for your next visit.",
    "Pick up an extra ruler and a dry cloth. Please leave the cloth on the top shelf after class.",
    [choice("reading", "¿Qué objeto se guarda para la próxima visita a la sala de impresión?", ["El sobre", "La etiqueta", "La carpeta"], 1, "Keep the label for your next visit pide guardar la etiqueta."),
      choice("listening", "¿Dónde se deja el paño después de clase?", ["En el estante superior", "En la oficina principal", "En una caja"], 0, "The cloth retoma el paño mencionado y on the top shelf indica dónde dejarlo.")]);
  unit.lexicon = [
    { id: 'classroom-eraser', kind: 'word', expression: 'eraser', meaning: 'goma para borrar el lápiz',
      category: 'countable noun', ipa: '/ɪˈreɪsər/', example: 'There is an eraser next to the pencil.',
      pronunciation: 'Modelo estadounidense. La segunda sílaba lleva el acento.',
      level: 'A1.1', regional: ['rubber (inglés británico)'], family: ['erase'],
      combinations: ['an eraser', 'a pencil eraser'], register: 'neutral', references: ['oxfordEraser'],
      units: [unit.id] },
    { id: 'classroom-ruler', kind: 'word', expression: 'ruler', meaning: 'regla para medir o trazar líneas',
      category: 'countable noun', ipa: '/ˈruːlər/', example: 'Use a ruler to draw a straight line.',
      pronunciation: 'Modelo estadounidense. Mantén la vocal larga en la primera sílaba.',
      level: 'A2.1', regional: [], family: [], combinations: ['a wooden ruler', 'use a ruler'],
      register: 'neutral', references: ['oxfordRuler'], units: [unit.id] }
  ];
  unit.banks.diagnostic.push({
    ...choice('choice', 'Antes de dibujar, ¿qué objeto sirve para medir diez centímetros?',
      ['A ruler', 'An eraser', 'A folder'], 0, 'A ruler tiene una escala que sirve para medir.'),
    id: 'classroom-ruler-recognition', dimension: 'Vocabulary'
  });
  unit.banks.review.push({ id: 'classroom-eraser-recall', type: 'translation', dimension: 'Vocabulary',
    prompt: 'Recupera el nombre en inglés de la goma para borrar lápiz. Escribe el sustantivo sin artículo.',
    variants: ['eraser', 'rubber', 'pencil eraser'],
    feedback: { correct: 'Eraser y rubber pueden designar la goma de borrar.',
      incorrect: 'Para la goma que borra lápiz usa eraser, o rubber en inglés británico.' } });
  unit.banks.reviewAlternate.push({ id: 'classroom-ruler-recall', type: 'translation', dimension: 'Vocabulary',
    prompt: 'Recupera el nombre del instrumento escolar recto que mide longitudes. Escribe el sustantivo inglés sin artículo.',
    variants: ['ruler'],
    feedback: { correct: 'Ruler es la regla de medir.',
      incorrect: 'El instrumento con marcas de longitud se llama ruler. Rule suele significar regla o norma.' } });
  alphaContent.push(unit);
})();
