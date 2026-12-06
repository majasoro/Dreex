// unidad original de dreex.
(() => {
  const { introductory, choice, addAssessmentContext, section, addRows, varied } = pedagogyAuthoring;
  const frequency = introductory({
    slug: 'habit-frequency', target: 'adverbs-of-frequency', title: '¿Con qué frecuencia?',
    objective: 'Compara dos hábitos y ubica los adverbios de frecuencia con verbos léxicos y con be.',
    theory: 'Always, usually, often, sometimes y never indican frecuencia sin fijar un porcentaje. Normalmente se sitúan antes del verbo léxico y después de be. Sometimes también puede iniciar la frase. Con never, el verbo puede aparecer en forma afirmativa porque never ya aporta el sentido negativo.',
    structure: 'I often walk. / I am often early. / How often do you walk?',
    examples: ['I usually walk to work.', 'Sal is never late.', 'Sometimes we meet after class.',
      'How often does Dara cook?', 'I don’t often drive.', 'They always bring water.'],
    error: 'Evita “I don’t never walk” para decir que nunca caminas en el inglés estándar de esta unidad. Usa I never walk.',
    vocabulary: 'usually (habitualmente), often (a menudo), sometimes (a veces), never (nunca), early (temprano)',
    pronunciation: 'En often son válidas las pronunciaciones con y sin /t/. Al comparar hábitos, da énfasis a la frecuencia que cambia.',
    reading: 'Club survey: Ada always walks to practice. Luz usually takes the bus, but she sometimes walks. Tim is never late.',
    listening: 'On Tuesdays I usually cycle to the hall. I sometimes take the bus when it rains. I am always early for class.',
    readingCheck: ['¿Quién nunca llega tarde?', ['Ada', 'Luz', 'Tim'], 2, 'El último dato indica Tim is never late.'],
    listeningCheck: ['¿Qué medio usa habitualmente la persona los martes?', ['Bus', 'Bicycle', 'Train'], 1, 'Usually cycle indica que normalmente va en bicicleta.'],
    speaking: ['Compara dos hábitos semanales tuyos con dos de otra persona. Incluye un enunciado con be.',
      ['Expresa dos diferencias comprensibles.', 'Ubica el adverbio correctamente con be.', 'Ubica el adverbio correctamente con otro verbo.']],
    writing: ['Redacta tres líneas para la encuesta del club. Explica un hábito frecuente, uno ocasional y uno que nunca realizas.',
      ['Los tres grados de frecuencia son distinguibles.', 'Usa un orden comprensible.', 'Never expresa la negación sin do not.']],
    forms: `
diagnostic|Ordena “is / usually / Ali / early”.~Ali is usually early~Usually suele ir después de be.|Completa “I ___ ride on Sundays” para decir que nunca vas en bici.~never~Never indica frecuencia cero.
practice|Coloca often en “We study together” antes del verbo.~We often study together~Often suele preceder a study.|Coloca sometimes al comienzo de “I cook after class”.~Sometimes I cook after class~Sometimes admite posición inicial.|Corrige “They don’t never walk to school”. Usa never.~They never walk to school~Never ya expresa la negación.
assessment|Coloca always en “She is on time”.~She is always on time~Con be, el adverbio suele ir después.|Coloca usually en “Ben has lunch at noon”.~Ben usually has lunch at noon~Usually precede al verbo léxico.|Pregunta con how often si alguien usa el metro. Usa “you” y “take the metro”.~How often do you take the metro~Do introduce la pregunta sobre un hábito.
assessmentAlternate|Coloca never en “I work on Fridays”.~I never work on Fridays~Never va antes de work.|Coloca often en “The buses are full”.~The buses are often full~Often sigue a are.
transfer|Redacta “a veces vamos al parque” usando “we go to the park” y sometimes.~We sometimes go to the park/Sometimes we go to the park/We go to the park sometimes~Sometimes admite las tres posiciones aquí.|Expresa que Kai siempre llega temprano usando “Kai arrives early” y always.~Kai always arrives early~Always suele preceder a arrives.
transferAlternate|Expresa que las tiendas normalmente están abiertas. Usa “the shops are open” y usually.~The shops are usually open~Usually va después de are.|Pregunta la frecuencia con la que Ana trabaja desde casa. Usa “how often” y “work from home”.~How often does Ana work from home~Does marca concordancia y work queda en la base.
review|Completa “I ___ forget my badge” para indicar que nunca lo olvidas.~never~Never indica que el hecho no ocurre.|Coloca always en “We are ready at six”.~We are always ready at six~Always va después de are.
reviewAlternate|Coloca often en “Raj reads on the train”.~Raj often reads on the train~Often precede al verbo léxico.|Expresa que solo a veces hay retraso con “sometimes” antes de la frase “the bus is late”.~Sometimes the bus is late~Sometimes admite posición inicial.
repair|Corrige el orden “I arrive always before noon”.~I always arrive before noon~Always va normalmente antes de arrive.
retryAssessment|Coloca usually en “She leaves at five”.~She usually leaves at five~Usually va antes de leaves.|Completa “The lights are ___ on at night” para indicar que nunca se encienden.~never~Never expresa frecuencia cero y sigue a are.
retryTransfer|Redacta que el tren normalmente está lleno. Usa usually y “the train is full”.~The train is usually full~Usually sigue a is.|Pregunta “¿Con qué frecuencia abre temprano el museo?” con “the museum” y “open early”.~How often does the museum open early~Hace falta does antes del sujeto singular.
sufficiency|Coloca often en “We clean the hall”.~We often clean the hall~Often precede al verbo léxico.|Coloca never en “The office is busy on Mondays”.~The office is never busy on Mondays~Never sigue a be.`
  });

  addAssessmentContext(frequency,
    "Workshop log: Mel always brings a notebook. Ava sometimes brings a camera. Our guide is usually early, but Bert is never early.",
    "At the library I often study with Rosa. We usually meet at five. I never go there on Wednesdays.",
    [choice("reading", "¿Quién lleva cámara en ocasiones?", ["Mel", "Ava", "Bert"], 1, "Sometimes brings a camera describe el hábito ocasional de Ava."),
      choice("listening", "¿Qué día evita siempre la persona que habla?", ["Los lunes", "Los martes", "Los miércoles"], 2, "I never go there on Wednesdays indica frecuencia cero ese día.")]);
  frequency.chapters.push({ title: 'Expresa y compara hábitos', sections: [
    section('Distingue frecuencia de horario', 'Every Friday especifica un periodo concreto y suele ir al final o al principio. Usually indica que algo ocurre habitualmente sin dar una fecha. When pregunta cuándo. How often pregunta con qué frecuencia. Si modificas un verbo con can, el adverbio suele ir después del modal.',
      ['We meet every Friday.', 'When does the club meet?', 'How often do they meet?', 'I can usually get there early.',
       'Our teacher is often at the library.', 'She never takes the bus.', 'I sometimes work on Sunday.', 'The office is always closed at noon.', 'Do you often work late?'],
      [['Contexto', 'Orden usual', 'Ejemplo'], ['Verbo léxico', 'sujeto + frecuencia + verbo', 'We often meet.'],
       ['Be', 'sujeto + be + frecuencia', 'We are often early.'], ['Modal', 'sujeto + modal + frecuencia + verbo', 'We can often help.']])
  ] });
  addRows(frequency, 'practice', `
Una tienda abre todos los días. Completa “The shop is ___ open at ten” con “siempre”.~always~Always señala una frecuencia sin excepciones en este contexto.
Un miembro dice que no trae nunca su bicicleta. Completa “I ___ bring my bike”.~never~Never evita usar una negación doble.
Coloca usually en “The library is quiet”.~The library is usually quiet~El adverbio sigue al verbo be.
Inserta often en “I take the early train”.~I often take the early train~Often se coloca antes de take.
Escribe la pregunta sobre frecuencia con “how often”, “you” y “read at night”.~How often do you read at night~Do introduce la pregunta de frecuencia con you.
Una actividad se realiza un lunes cualquiera de forma ocasional. Completa “We ___ meet on Mondays” con “a veces”.~sometimes~Sometimes expresa frecuencia ocasional.
Coloca sometimes al inicio de “He starts at seven”.~Sometimes he starts at seven~Sometimes puede ocupar la primera posición.
Reescribe “I am late” con never en su posición habitual.~I am never late~Después de be va el adverbio.
Completa “I can ___ help” con “normalmente”.~usually~El adverbio se sitúa después de can.
El instructor está siempre listo. Reescribe “The instructor is ready” con always.~The instructor is always ready~Always sigue a is.
Coloca never con el verbo léxico “We carry cash”.~We never carry cash~Never precede a carry.
Completa “I go there every ___” con Friday en singular.~Friday~Después de every se usa el nombre singular del día.
¿Qué pregunta busca frecuencia: “When do you play?” o “How often do you play?” Escribe la apropiada.~How often do you play~How often pregunta por la frecuencia de la actividad.
En el formulario, ordena “often / does / walk / Jo / How” como pregunta.~How often does Jo walk~How often va al inicio y el auxiliar precede al sujeto.`);
  varied(frequency, 'order', 'Ordena la respuesta de alguien que normalmente puede asistir.',
    ['attend', 'can', 'I', 'usually'], ['2','1','3','0'], 'Usually se sitúa entre can y el verbo attend.');
  addRows(frequency, 'assessmentAlternate', `
Redacta “Mi vecina nunca conduce a la oficina” con “my neighbour” y “drive to the office”.~My neighbour never drives to the office~Never precede a drives; el verbo mantiene su -s con neighbour.
Inserta often en “The practice rooms are cold”.~The practice rooms are often cold~Often va después del verbo be.
Expresa que una tienda abre los sábados. Usa “the shop”, “open” y “every Saturday”.~The shop opens every Saturday/Every Saturday the shop opens~Every Saturday da el periodo y opens concuerda con the shop.`);
  frequency.minutes.practice = 20;
  frequency.minutes.assessmentAlternate = 10;
  alphaContent.push(frequency);
})();
