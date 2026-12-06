// unidad original de dreex.
(() => {
  const { introductory } = pedagogyAuthoring;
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

  alphaContent.push(frequency);
})();
