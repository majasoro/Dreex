// unidad original de dreex.
(() => {
  const { introductory, expand, choice, addAssessmentContext } = pedagogyAuthoring;
  const unit = introductory({
      slug: 'student-profile', target: 'verb-to-be', title: 'Mi ficha de estudiante',
      objective: 'Completa y lee una ficha con nombre y procedencia, y corrige un dato.',
      theory: 'Usa am con I, is con he, she o it y are con you, we o they. Añade not después del verbo para negar. Para verificar un dato coloca be antes del sujeto. En respuestas cortas afirmativas se mantiene la forma plena: Yes, I am.',
      structure: 'I am / she is / we are. Is she from Quito? She is not from Quito.',
      examples: ['I am Eva. I am from Quito.', 'Is Eva from Lima? No, she isn’t.', 'We are in Class C. We aren’t in Class B.'],
      error: 'Para decir la edad en inglés usa be: I am nineteen. Evita convertir «tengo» en have en esta expresión.',
      vocabulary: 'first name (nombre), surname (apellido), from (de), age (edad), class (clase)',
      pronunciation: 'En I’m, la /m/ final se une a I. En una respuesta breve plena como Yes, I am, deja am audible.',
      reading: 'New student card: First name: Mei. Surname: Tan. City: Ipoh. Class: A. Age: 18.',
      listening: 'Hi, I’m Sofía Pérez. I’m from Mérida. I’m eighteen. I’m in Class D.',
      readingCheck: ['¿Qué dato corresponde al apellido de Mei?', ['Ipoh','Tan','A'], 1, 'Tan aparece junto a Surname.'],
      listeningCheck: ['¿En qué clase está Sofía?', ['A','B','D'], 2, 'La última frase dice in Class D.'],
      speaking: ['Graba cuatro frases para presentarte con datos ficticios. Corrige una ciudad que te asignaron por error.',
        ['Indica nombre, ciudad y clase.', 'La corrección contiene una forma negativa de be.', 'Se entiende qué ciudad es la correcta.']],
      writing: ['Entrega una ficha de cuatro campos y dos frases que confirmen el nombre y la procedencia de una persona.',
        ['Los datos de las frases coinciden con la ficha.', 'Usa is con una persona identificada.', 'La ciudad aparece después de from.']],
      forms: `
diagnostic|Completa: My name ___ Ali.~is~Name es singular y lleva is.|Completa: I ___ from Rabat.~am~I concuerda con am.
practice|Completa: Ana and Luz ___ in Class B.~are~Dos personas llevan are.|Niega con una contracción: He ___ from Porto.~isn’t~He usa is; la contracción de is not es isn’t.|Completa: ___ you in Class J?~Are~You usa are y el verbo va al principio.|Completa con be: My friends ___ nineteen.~are~La edad se expresa con be.
assessment|Pregunta si Sam está en Class K. Usa las palabras Sam e in Class K.~Is Sam in Class K~Is va antes del sujeto singular.|El dato es incorrecto: I ___ from Venice. Completa con dos palabras negativas.~am not~I usa am, seguido de not.|Dos personas comparten apellido: Their surname ___ Soto.~is~El sujeto es surname en singular.
assessmentAlternate|Completa una respuesta positiva: Yes, she ___.~is~La respuesta positiva breve mantiene is.|Corrige solamente el verbo en “We is in Room H”.~are~We concuerda con are.
transfer|Escribe una pregunta a una persona para verificar si viene de Lima. Usa from Lima.~Are you from Lima~Are precede a you para verificar el dato.|Responde con dos palabras tras No: Are you sixteen? No, ___.~I’m not~La respuesta negativa retoma I y conserva not.
transferAlternate|En una nota de grupo, completa Maria and I ___ from León.~are~La coordinación de dos personas se trata como we.|Corrige solo el verbo: “The class are full”.~is~Class designa un grupo singular aquí.
review|Completa: My surname ___ Ruiz.~is~Surname lleva is en singular.|Pregunta si estás en la clase correcta. Usa in the right class.~Am I in the right class~Am se coloca antes de I.
reviewAlternate|Confirma una ficha plural: They ___ from Dakar.~are~They lleva are.|Corrige el dato: She ___ in Class E. Usa is y not sin contraer.~is not~Not va después de is.
repair|Completa “I ___ twenty”, sin contracción.~am~I usa am para la edad.
retryAssessment|Completa: The student ___ from Accra.~is~The student es singular.|Pregunta si Tina y Jo están en Class M. Usa ambos nombres.~Are Tina and Jo in Class M~Dos personas usan are antes del sujeto.
retryTransfer|La ficha errónea dice quince. Corrige con “I ___ fifteen” usando dos palabras.~am not~Niega con am not.|Una ficha indica Group Gold: Our group ___ Gold.~is~Group es singular.
sufficiency|Completa: Inez ___ eighteen.~is~El nombre singular lleva is.|Completa el verbo en “___ they from Rome?”~Are~They exige are en la pregunta.`
  });
  expand(unit, { title: 'Afirmar, negar y verificar en una ficha',
      explanation: 'Be une el sujeto con una identificación, edad, estado o lugar. En la negativa se puede contraer el sujeto con be, o is/are con not. En respuestas breves afirmativas no se deja la contracción al final. La pregunta invierte el orden de be, incluso si comienza con una palabra interrogativa.',
      examples: [
        'Marta is the receptionist.', 'I am from Toluca.', 'My cousins are eighteen.', 'The hall is cold.',
        'Those bags are in Room Two.', 'I’m not in the afternoon class.', 'We aren’t from Madrid.',
        'The printer isn’t on.', 'Is your surname Vega?', 'Are you on the list?', 'Where is Room C?',
        'Yes, he is. He’s at the desk.'
      ],
      practice: `
Elige la forma de be para la ficha “I ___ twenty-one”.~am~La edad se expresa con be y el sujeto es I.
Completa el turno de bienvenida: We ___ from Sonora.~are~We requiere are.
Una ficha dice “My address are wrong”. Corrige solo are.~is~Address es singular.
Escribe la contracción de “she is” para una presentación.~she’s~El apóstrofo marca la reducción de is.
Completa la negativa “They ___ ready” con are + not sin contraer.~are not~Not sigue al verbo are.
Escribe la negativa de “I am at Gate 4” usando I’m.~I’m not at Gate 4~La forma I’m admite not.
Pregunta si el carnet es nuevo. Usa “your card” y “new”.~Is your card new~Is precede al objeto singular your card.
Responde “No, ___” a “Is she in Class A?” con una contracción de is not.~she isn’t~El sujeto sigue siendo she y la respuesta niega con isn’t.
Ordena “from / where / you / are” como pregunta.~Where are you from~Where encabeza la pregunta y are va antes de you.
Completa “Yes, we ___” para responder “Are you classmates?”~are~La respuesta afirmativa breve conserva are completo.
Completa con el verbo en “The doors ___ open”.~are~Doors es plural.
Corrige solo el verbo “have” en “I have sixteen years old”.~am~Con years old se usa be.
Completa “Class A and Class B ___ full”.~are~Dos clases forman un sujeto plural.
Completa con la contracción de “is not”: The desk ___ open today.~isn’t~La contracción reúne is y not.`,
      assessment: `
Verifica con un visitante si sus bolsas están listas. Escribe una pregunta con “your bags” y “ready”.~Are your bags ready~Bags es plural y la pregunta empieza con are.
Completa el aviso “The only lift ___ broken” con la forma de be adecuada.~is~Lift es singular, aunque el aviso se dirija a muchas personas.
La nota te sitúa en el grupo incorrecto. Niega “I am in the evening group”.~I am not in the evening group/I’m not in the evening group~Not modifica am y corrige la identificación.`
  }, ['order', 'Ordena la pregunta que confirma una procedencia.', ['from', 'Are', 'Cusco?', 'you'], ['1', '3', '0', '2'],
      'En una pregunta de sí o no, are precede a you.'], [
      'Completa una pregunta de admisión: “___ the other students in Class F?”~Are~El sujeto students es plural y are inicia la pregunta.',
      'Corrige la tarjeta “Jon are nineteen”. Escribe la oración completa.~Jon is nineteen~Jon es un sujeto singular y be expresa edad.',
      'Negación sin contraer: “I ___ on the list” con dos palabras.~am not~Am va antes de not.',
      'Completa “No, he ___” con una contracción negativa para responder “Is he from Osaka?”~isn’t~He se retoma con is not contraído.'
  ]);
  addAssessmentContext(unit,
    "Summer class card: Tom Okafor, 19, from Lagos. Group: Morning B. Mina Park, 18, from Busan. Group: Morning A.",
    "Hello, I am Valeria Cruz. I am not from Lima. I am from Arequipa. My class is Afternoon C.",
    [choice("reading", "¿Quién está en el turno Morning A?", ["Tom Okafor", "Mina Park", "Valeria Cruz"], 1, "La ficha de Mina indica Morning A."),
      choice("listening", "¿Cuál es la ciudad de Valeria en su mensaje?", ["Lima", "Busan", "Arequipa"], 2, "Valeria descarta Lima y dice que es de Arequipa.")]);
  alphaContent.push(unit);
})();
