// material original de dreex. las referencias sirven para calibrar objetivos y registro.
const pedagogyLibrary = (() => {
  const sources = {
    cefr: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
    avi: 'https://avi.cuaed.unam.mx/practica-ingles.html',
    cambridge: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/',
    egp: 'https://englishprofile.org/',
    evp: 'https://englishprofile.org/?menu=evp-online',
    oxford: 'https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000',
    british: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2',
    oxfordEraser: 'https://www.oxfordlearnersdictionaries.com/us/definition/american_english/eraser',
    oxfordRuler: 'https://www.oxfordlearnersdictionaries.com/us/definition/english/ruler'
  };
  const options = values => values.map((label, index) => ({ id: String(index), label }));
  const feedback = (correct, incorrect) => ({ correct, incorrect });
  const choice = (id, prompt, values, key, good, correction, type = 'choice') =>
    ({ id, type, prompt, options: options(values), key: String(key), feedback: feedback(good, correction) });
  const gap = (id, prompt, variants, good, correction, type = 'gap') =>
    ({ id, type, prompt, variants, feedback: feedback(good, correction) });
  const production = (id, type, prompt, rubric) => ({ id, type, prompt, rubric });
  const minutes = { diagnostic: 3, intro: 5, practice: 7, assessment: 5, assessmentAlternate: 5, transfer: 4, transferAlternate: 4, review: 3, reviewAlternate: 3 };
  const metadata = { revision: 1, editorial: 'Review', license: 'Unlicense', minutes };
  const units = [
    {
      ...metadata, id: 'en-a11-town-services', knowledgeId: 'en.existence.present', level: 'A1.1', difficulty: 1,
      title: 'Encuentra servicios cerca de ti',
      objective: 'Describe qué servicios hay cerca e indica su ubicación con frases sencillas.',
      theory: 'There is introduce un elemento singular o una cantidad no contable. There are introduce elementos plurales. En preguntas, be precede a there. Para ubicar un servicio usa next to, opposite o near; aquí there introduce existencia y no indica por sí solo un lugar. Usa There isn’t a lift para negar un singular y There aren’t any lockers para negar el plural. En una pregunta, Is there a lift? pide confirmar un servicio, mientras que Where is the lift? pregunta por el lugar de un servicio que ya supones que existe. Responde Yes, there is o No, there isn’t sin repetir el sustantivo.',
      structure: 'There is + singular. There are + plural. Is there…? / Are there…?',
      example: 'There is a bus stop outside the library, and there are two bike racks near the door.',
      commonError: '“There have two shops.” En esta construcción de existencia usa are con two shops.',
      vocabulary: 'pharmacy, bus stop, opposite, bike rack', pronunciation: 'En there /ðeə/ (inglés británico), empieza con una fricción sonora suave; contrasta there con dare.',
      reading: 'Town hall notice: There is a pharmacy opposite the market. There are two cash machines next to the post office.',
      listening: 'Hello. There is a free water fountain near the playground. There are two toilets behind the café.',
      references: ['cefr', 'avi', 'egp', 'oxford'],
      banks: {
        diagnostic: [choice('present-count', 'Completa: ___ two banks in this street.', ['There is', 'There are', 'It is'], 1, 'Two banks es plural.', 'Usa there are con two banks.')],
        practice: [{ ...gap('present-location', 'Completa con dos palabras: ___ a pharmacy opposite the market.', ['There is'], 'A pharmacy pide singular.', 'Hay un solo establecimiento; usa there is.'), hint: 'Hay una sola farmacia.' },
          { ...choice('present-map', 'Según el aviso, ¿dónde están los cajeros?', ['Detrás del mercado', 'Junto a correos', 'En la farmacia'], 1, 'Next to the post office significa junto a correos.', 'Busca la ubicación justo después de two cash machines.', 'reading'), hint: 'Cash machines son cajeros.' }],
        assessment: [gap('present-question', 'Pregunta en inglés si hay una estación cerca. Incluye a station y nearby.', ['Is there a station nearby'], 'Is inicia la pregunta con sustantivo singular.', 'La pregunta comienza con Is there y mantiene a station.'),
          gap('present-two', 'Completa con dos palabras: ___ three lifts in the building.', ['There are'], 'Three lifts exige plural.', 'Usa there are para tres ascensores.')],
        transfer: [choice('present-message', 'Un visitante pregunta por agua. ¿Qué mensaje coincide con el anuncio audible y su transcripción?', ['There is a fountain near the playground.', 'There are two fountains in the café.', 'There is a toilet in the playground.'], 0, 'El aviso sitúa una fuente junto al área de juegos.', 'Busca water fountain y near the playground.', 'listening')],
        review: [gap('present-review-singular', 'Completa con dos palabras: ___ a bakery on King Street.', ['There is'], 'A bakery es singular.', 'Usa there is con un solo comercio.')],
        reviewAlternate: [choice('present-review-plural', 'Pregunta si hay bancos para sentarse.', ['Is there any benches?', 'Are there any benches?', 'There are any benches?'], 1, 'Are there corresponde a benches.', 'Invierte are y there en la pregunta plural.')],
        production: [production('present-guide', 'communicative', 'Redacta un mensaje para un visitante con dos servicios de tu barrio, uno singular y otro plural, y sus ubicaciones.', ['Menciona dos servicios concretos.', 'Distingue there is de there are.', 'Indica dónde encontrar cada uno.'])]
      }
    },
    {
      ...metadata, id: 'en-a12-market-report', knowledgeId: 'en.existence.past', level: 'A1.2', difficulty: 2,
      title: 'Cuenta qué había en un mercado',
      objective: 'Describe servicios y objetos que había antes y pregunta por ellos.',
      theory: 'Para describir lo que había en un momento pasado, usa there was con singular y there were con plural. Para preguntar invierte el verbo y there. En una respuesta negativa puedes usar wasn’t y weren’t.',
      structure: 'There was + singular. There were + plural. Was there…? / Were there…?',
      example: 'There was a flower stall by the entrance, but there weren’t any food trucks.',
      commonError: '“There was two stalls.” Two stalls exige were.',
      vocabulary: 'stall, entrance, queue, food truck', pronunciation: 'En una afirmación sin énfasis, was suele sonar /wəz/. En una respuesta breve como Yes, there was, suele recibir más énfasis.',
      reading: 'Saturday market report: There were six produce stalls in the square, but there wasn’t a food truck. There was a long queue for bread.',
      listening: 'Last Friday there was a fruit stall outside the station. There were no stalls at the back of the building.',
      references: ['avi', 'egp', 'cefr'],
      banks: {
        diagnostic: [choice('past-count', 'Completa: Last year, ___ three cafés here.', ['there are', 'there was', 'there were'], 2, 'Three cafés en pasado pide were.', 'Last year indica pasado y three cafés es plural.')],
        practice: [{ ...choice('past-report', '¿Qué faltó en el mercado del sábado?', ['Un puesto de comida móvil', 'Pan', 'Puestos de verdura'], 0, 'There wasn’t a food truck indica ausencia.', 'Lee la oración después de but.', 'reading'), hint: 'Wasn’t indica que no había.' },
          gap('past-negative', 'Completa: There ___ any buses after midnight. Usa una forma negativa de be en pasado.', ['weren’t', 'were not'], 'Buses es plural: weren’t.', 'Usa were not o weren’t con buses.')],
        assessment: [gap('past-question', 'Pregunta si había un mercado ayer. Usa a market y yesterday.', ['Was there a market yesterday'], 'Was there inicia la pregunta singular en pasado.', 'Usa Was there + a market + yesterday.'),
          choice('past-tables', 'En un relato de ayer, completa: At noon there ___ five empty tables.', ['was', 'were', 'are'], 1, 'Five tables es plural y el informe está en pasado.', 'En este relato de lo que había al mediodía, five tables requiere were.')],
        transfer: [choice('past-guide', 'Corrige una nota que dice que hubo varios puestos detrás del edificio. ¿Qué detalle confirma el anuncio?', ['There were two stalls at the back.', 'There weren’t any stalls at the back.', 'There wasn’t a station.'], 1, 'No hubo puestos detrás del edificio.', 'No stalls at the back expresa que la cantidad allí era cero.', 'listening')],
        review: [gap('past-bridge', 'Completa con dos palabras: ___ an old bridge here in 1990.', ['There was'], 'An old bridge es singular; la fecha sitúa el hecho en el pasado.', 'Escribe there was para un puente en el pasado.')],
        reviewAlternate: [choice('past-fountain', 'Completa: ___ any fountains in the park in 1990?', ['Were there', 'Was there', 'Are there'], 0, 'Were there es la pregunta plural en pasado.', 'Usa were antes de there con fountains y una fecha pasada.')],
        production: [production('past-observer', 'writing', 'Escribe una nota breve sobre una feria que visitaste. Indica algo que había y algo que faltaba.', ['Sitúa la visita en el pasado.', 'Incluye una existencia y una ausencia.', 'Ajusta was o were al número.'])]
      }
    },
    {
      ...metadata, id: 'en-a21-travel-interruption', knowledgeId: 'en.narration.interruption', level: 'A2.1', difficulty: 2,
      title: 'Explica un contratiempo de viaje',
      objective: 'Distingue la situación en curso del evento que la interrumpió y resume la secuencia.',
      theory: 'El pasado continuo presenta una actividad en curso en el momento de referencia. El pasado simple presenta el evento como un hecho completo. When puede introducir el evento y while suele presentar la actividad de fondo; la relación depende del sentido, no de una regla que fije un tiempo a cada conector.',
      structure: 'was/were + -ing para el fondo; pasado simple para el evento completo.',
      example: 'We were boarding the coach when the driver noticed a missing suitcase.',
      commonError: '“We were wait.” Después de were usa waiting para expresar una acción en curso.',
      vocabulary: 'board, delay, platform, replacement bus', pronunciation: 'En stopped la terminación -ed suena /t/; en arrived suena /d/.',
      reading: 'I was waiting on platform four when the display went blank. A guard checked the platform and told us to use the front exit.',
      listening: 'We were walking to the airport shuttle when we heard a loud announcement. The driver waited while we looked for the right stop.',
      references: ['cefr', 'avi', 'egp', 'evp'],
      banks: {
        diagnostic: [choice('trip-background', 'Which action was already in progress? “I was checking my ticket when the train arrived.”', ['Checking the ticket', 'The train arriving', 'Neither'], 0, 'Was checking marca el fondo.', 'Busca was + verbo en -ing.')],
        practice: [{ ...gap('trip-repair', 'Corrige solo “were look”: The passengers were look for seats when the lights went out.', ['were looking'], 'Were looking forma el pasado continuo.', 'Mantén were y añade -ing a look.', 'correction'), hint: 'Conserva el auxiliar were.' },
          choice('trip-display', '¿Qué ocurrió durante la espera?', ['The display went blank.', 'The guard left.', 'The train was boarding.'], 0, 'El relato destaca que la pantalla se apagó.', 'Lee el evento después de when.', 'reading')],
        assessment: [gap('trip-interrupt', 'Completa con arrive: We were packing when the taxi ___.', ['arrived'], 'Arrived presenta el evento que interrumpe.', 'Usa el pasado simple arrived.'),
          choice('trip-two', 'Elige la frase que muestra que la espera ya había empezado cuando entró la llamada.', ['I waited after Jo called.', 'I was waiting when Jo called.', 'Jo was calling after I left.'], 1, 'Was waiting expresa la actividad en curso.', 'Busca una espera en progreso cuando Jo llamó.')],
        transfer: [choice('trip-update', 'Escribe un parte fiel al anuncio: ¿qué acción estaba en curso cuando oyeron el aviso?', ['They were waiting for the driver.', 'They were walking to the shuttle.', 'They were boarding the plane.'], 1, 'Walking to the shuttle era la situación de fondo.', 'El primer evento está en was/were + -ing.', 'listening')],
        review: [gap('trip-review-bell', 'Completa con ring en pasado simple: We were having breakfast when the phone ___.', ['rang'], 'Rang es el pasado irregular de ring.', 'Para el evento terminado usa rang.')],
        reviewAlternate: [gap('trip-review-wait', 'Completa con wait en pasado continuo: The children ___ outside when the doors opened.', ['were waiting'], 'Were waiting representa una acción plural en curso.', 'Usa were + waiting para the children.')],
        production: [production('trip-voice-brief', 'conversation', 'Simula una llamada con un familiar. Cuenta qué estaba pasando cuando cambió tu viaje y qué hiciste después. Escribe las intervenciones o un guion breve.', ['Da contexto y una interrupción identificable.', 'Mantén la secuencia de hechos.', 'Responde a una posible pregunta de tu interlocutor.'])]
      }
    },
    {
      ...metadata, id: 'en-b11-verify-a-booking', knowledgeId: 'en.interaction.indirect-questions', level: 'B1.1', difficulty: 3,
      title: 'Aclara los detalles de una reserva',
      objective: 'Formula solicitudes corteses de información para confirmar una reserva.',
      theory: 'Después de Could you tell me…, usa la palabra interrogativa seguida de sujeto y verbo en orden declarativo. Para preguntas de sí o no usa if o whether. La petición completa puede llevar signo de interrogación aunque la pregunta interna no invierta el orden.',
      structure: 'Could you tell me + wh-word + subject + verb? / Could you confirm + whether/if + subject + verb?',
      example: 'Could you tell me where the key is? Could you confirm whether parking is included?',
      commonError: '“Could you tell me where is the key?” Conserva the key antes de is en la parte interna.',
      vocabulary: 'deposit, late check-in, included, booking reference', pronunciation: 'Agrupa Could you tell me como un bloque y destaca el dato solicitado en la parte final.',
      reading: 'Your room is ready at three. The deposit is refundable. A parking permit can be collected from reception, but parking is not included in the rate.',
      listening: 'Your booking covers one night. Late check-in is available if you give us your booking reference before six.',
      references: ['cefr', 'egp', 'british', 'evp'],
      banks: {
        diagnostic: [choice('booking-order', 'Elige la pregunta indirecta correcta.', ['Could you tell me what time is check-in?', 'Could you tell me what time check-in is?', 'Could you tell me what check-in time does?'], 1, 'Check-in precede a is.', 'Usa el orden declarativo check-in is.')],
        practice: [{ ...gap('booking-transform', 'Transforma “Where is reception?” comenzando con “Could you tell me…?”', ['Could you tell me where reception is'], 'Reception va antes de is.', 'Conserva where y escribe reception is.', 'transformation'), hint: 'Primero va reception; después, is.' },
          choice('booking-permit', '¿Qué dato conviene confirmar si quieres conocer el costo del aparcamiento?', ['Could you tell me what parking costs?', 'Could you tell me when does reception open?', 'Is the deposit refundable?'], 0, 'What parking costs pregunta por el precio en orden declarativo.', 'El dato solicitado es el precio, y el sujeto va antes de costs.'),
          { id: 'booking-arrange', type: 'order', prompt: 'Ordena los bloques para preguntar dónde se recogen las llaves.',
            options: options(['the keys are', 'where', 'Could you tell me']), key: ['2', '1', '0'],
            feedback: feedback('La fórmula cortés va primero y the keys are conserva el orden declarativo.',
              'Empieza con Could you tell me, sigue con where y termina con the keys are.') }],
        assessment: [gap('booking-confirm', 'Transforma “Is breakfast included?” empezando con “Could you confirm…?”', ['Could you confirm whether breakfast is included', 'Could you confirm if breakfast is included'], 'Whether e if introducen la pregunta de sí o no.', 'Escribe if/whether + breakfast is included.'),
          choice('booking-opening', '¿Cómo preguntas a qué hora abre recepción?', ['Could you tell me when opens reception?', 'Could you tell me when does reception open?', 'Could you tell me when reception opens?'], 2, 'Reception opens mantiene sujeto y verbo.', 'No incluyas does en la pregunta interna afirmativa.')],
        transfer: [choice('booking-late', 'Llegarás tarde. Según el mensaje, ¿qué pregunta confirmaría por qué canal enviar la referencia?', ['Could you confirm whether my room is ready?', 'Could you tell me how I should send the booking reference?', 'Could you tell me how should I send the booking reference?'], 1, 'How I should send pregunta por el canal y usa el orden correcto.', 'El mensaje pide la referencia; busca how + I + should para preguntar el canal.', 'listening')],
        review: [gap('booking-review-key', 'Transforma “Where do I collect the key?” comenzando con “Could you tell me…?”', ['Could you tell me where I collect the key'], 'La pregunta interna omite do y usa I collect.', 'Escribe where I collect the key.')],
        reviewAlternate: [choice('booking-review-deposit', 'Pide confirmar si se devuelve el depósito.', ['Could you confirm if the deposit is refundable?', 'Could you confirm is the deposit refundable?', 'Could you confirm where is the deposit refundable?'], 0, 'If introduce una pregunta indirecta de sí o no.', 'Usa if y luego the deposit is refundable.')],
        production: [production('booking-email', 'writing', 'Redacta un correo al alojamiento. Pide dos datos sin repetir información ya confirmada y explica que llegarás después de las ocho.', ['Formula al menos dos solicitudes corteses.', 'Usa orden declarativo en las preguntas internas.', 'Da el motivo de la consulta y mantiene un registro apropiado.'])]
      }
    },
    {
      ...metadata, id: 'en-b22-community-proposal', knowledgeId: 'en.argumentation.concession', level: 'B2.2', difficulty: 4,
      title: 'Defiende una propuesta con matices',
      objective: 'Reconoce una objeción, distingue evidencia de inferencia y formula una recomendación matizada.',
      theory: 'Although introduce una oración con sujeto y verbo; despite introduce normalmente un grupo nominal o una forma en -ing. Una concesión reconoce una objeción sin abandonar la postura principal. Usa suggest, may o would cuando la evidencia apoye una posibilidad, y reserva afirmaciones concluyentes para evidencia suficiente.',
      structure: 'Although + clause; despite + noun/-ing; evidence + suggests + clause.',
      example: 'Although the survey was small, it suggests that a later opening time could help shift workers.',
      commonError: '“Despite the survey was small.” Usa although delante de la oración, o despite the small sample.',
      vocabulary: 'pilot scheme, turnout, small sample, shift worker', pronunciation: 'Haz una pausa entre la concesión inicial y la postura; da énfasis a la recomendación en la segunda parte.',
      reading: 'The library extended Friday hours during a four-week trial. Most evening visitors were shift workers. The trial did not record users who stayed less than ten minutes.',
      listening: 'Visitors told us that later opening helped them collect books after work. However, we asked only sixteen people, so we recommend collecting more feedback before extending hours across the city.',
      mediation: 'Resume para un vecino la recomendación y la limitación de la consulta en lenguaje cotidiano.',
      references: ['cefr', 'cambridge', 'egp', 'british', 'oxford'],
      banks: {
        diagnostic: [choice('proposal-link', 'Which option fits? “___ the high cost, the trial went ahead.”', ['Although', 'Despite', 'However'], 1, 'Despite admite el grupo nominal the high cost.', 'Although necesita una oración con verbo; usa despite con el sustantivo.')],
        practice: [{ ...gap('proposal-transform', 'Reformula “Although the sample was small, the results were useful.” Empieza con “Despite the small sample”.', ['Despite the small sample, the results were useful'], 'Despite enlaza el grupo nominal con la postura.', 'Usa despite + the small sample antes de the results were useful.', 'transformation'), hint: 'La objeción es un grupo nominal: the small sample.' },
          choice('proposal-limit', '¿Qué límite de los datos menciona el informe escrito?', ['No registró las visitas de menos de diez minutos.', 'No hubo trabajadores por turnos.', 'Abrió tarde solo el último viernes.'], 0, 'Ese grupo de visitantes no entró en el registro.', 'Busca qué usuarios no quedaron registrados.', 'reading'),
          { id: 'proposal-select-evidence', type: 'multiple', prompt: 'Selecciona las dos observaciones explícitas en el informe escrito.',
            options: options(['El ensayo duró cuatro semanas.', 'La ampliación eliminó todas las barreras.', 'La mayoría de los visitantes nocturnos trabajaba por turnos.', 'La ciudad amplió los horarios en todas las bibliotecas.']),
            key: ['0', '2'],
            feedback: feedback('El texto indica la duración y quiénes acudieron en su mayoría.',
              'Distingue lo que se observó en cuatro semanas de lo que habría que investigar o decidir.') }],
        assessment: [choice('proposal-caution', '¿Qué conclusión respeta los límites del informe escrito?', ['Later opening definitely benefits every resident.', 'Later opening may help shift workers, though short visits were not recorded.', 'Short visits never happen on Fridays.'], 1, 'La conclusión distingue una posibilidad y una limitación observada.', 'Usa may y conserva la limitación, sin generalizar a todos los residentes.'),
          gap('proposal-despite', 'Completa con una palabra: ___ having limited data, we can propose another trial.', ['Despite'], 'Despite admite having limited data.', 'Usa despite antes de having.')],
        transfer: [choice('proposal-council', '¿Qué mensaje de mediación transmitirías al consejo tras escuchar el anuncio?', ['The city must extend hours immediately.', 'Although the initial feedback is encouraging, the sample is too small for a city-wide decision.', 'The consultation proves evening hours have no benefits.'], 1, 'El mensaje resume el beneficio observado y el límite de la consulta.', 'Conserva ambos datos: señal favorable y solo dieciséis respuestas.', 'listening')],
        review: [gap('proposal-review-clause', 'Completa: ___ the venue was expensive, the organisers kept the event free.', ['Although', 'Even though', 'Though'], 'Estos conectores admiten la oración the venue was expensive.', 'La parte siguiente tiene sujeto y verbo; usa although, even though o though.')],
        reviewAlternate: [choice('proposal-review-report', 'Un piloto de un mes tuvo participación limitada. ¿Qué frase es proporcional?', ['The trial suggests possible benefits, but the evidence is limited.', 'The pilot proves universal demand.', 'Despite the turnout was low, demand is guaranteed.'], 0, 'Suggests y possible mantienen abierta la incertidumbre.', 'El dato limitado permite una sugerencia, no una certeza general.')],
        production: [production('proposal-memo', 'communicative', 'Escribe una recomendación de 100–140 palabras. Resume lo observado, concede una limitación y propone cómo comprobar la utilidad del horario ampliado.', ['Distingue lo observado, lo inferido y lo propuesto.', 'Usa una concesión bien formada.', 'Propón un método concreto para recoger nueva evidencia.'])]
      }
    }
  ];
  // cada reevaluación usa una consigna diferente de la evaluación inicial.
  const reassessments = [
    gap('present-new-shop', 'Completa con dos palabras: ___ two bakeries on this map.', ['There are'], 'Two bakeries pide are.', 'Usa there are con establecimientos en plural.'),
    choice('past-new-sign', 'Completa: In 2010, ___ a wooden sign in front of the shop.', ['there were', 'there was', 'there are'], 1, 'A wooden sign es singular en un momento pasado.', 'Usa there was para una señal que había en 2010.'),
    choice('trip-new-rain', '¿Qué oración presenta la caminata en curso cuando empezó la lluvia?', ['We walked after the rain stopped.', 'It was raining when we left.', 'We were walking home when it started to rain.'], 2, 'Were walking es la acción en progreso.', 'La caminata debe ir en pasado continuo y el inicio de la lluvia en simple.'),
    gap('booking-new-pass', 'Transforma “Where can I collect the pass?” empezando con “Could you tell me…?”', ['Could you tell me where I can collect the pass'], 'La parte interna mantiene I antes de can.', 'Escribe where I can collect the pass, con sujeto antes del modal.'),
    choice('proposal-new-limit', 'Completa: “___ only a few households responded, the trial offers a reason to gather more data.”', ['Despite', 'Although', 'In spite of'], 1, 'Although admite la oración households responded.', 'La concesión contiene un sujeto y un verbo conjugado; elige although.')
  ];
  units.forEach((unit, index) => { unit.banks.assessmentAlternate = [reassessments[index]]; });
  const newContexts = [
    choice('present-transfer-desk', 'El plano muestra una sala infantil y dos mostradores en la planta baja. Elige la indicación fiel para una visita.', ['There are two desks on the ground floor.', 'There is two desks upstairs.', 'There is only one desk.'], 0, 'Dos mostradores piden there are y ground floor identifica la planta baja.', 'Conserva la cantidad y el lugar antes de elegir there is o there are.'),
    choice('past-transfer-audit', 'El diario de la feria dice que ayer cerraron dos puestos y solo quedó uno abierto. ¿Qué frase describe la situación final?', ['There were two open stalls.', 'There was one open stall.', 'There is one open stall today.'], 1, 'Hubo un puesto abierto al final y la referencia es a ayer.', 'Distingue los puestos cerrados del único que quedó abierto.'),
    choice('trip-transfer-reroute', 'Un boletín dice que la tripulación revisaba los billetes cuando cerraron el andén. Envía la actualización más fiel.', ['The crew was checking tickets when the platform closed.', 'The crew checked tickets after the platform reopened.', 'The platform was closing while the crew left.'], 0, 'La revisión estaba en curso y el cierre es el evento completo.', 'La revisión ya estaba en curso cuando cerraron el andén; conserva esa relación.'),
    choice('booking-transfer-desk', 'Avisan que para entrar de noche hay que recoger un pase. Quieres saber dónde recogerlo, no si hace falta. ¿Qué preguntas?', ['Could you tell me whether I need a pass?', 'Could you tell me where can I get the pass?', 'Could you tell me where I can get the pass?'], 2, 'Where I can get the pass pide el lugar de forma cortés.', 'Busca where y conserva el orden I + can.'),
    choice('proposal-transfer-pool', 'Una piscina obtuvo 18 respuestas favorables de 22. Solo consultaron a quienes ya asistían. ¿Qué resumen enviarías al comité?', ['The survey proves demand across town.', 'Although current users were positive, the survey tells us little about non-users.', 'Despite most users were positive, nobody wants later hours.'], 1, 'Distingue la valoración de los usuarios actuales de lo que se ignora sobre los demás.', 'La muestra solo incluye usuarios actuales; no generalices al conjunto de la ciudad.')
  ];
  units.forEach((unit, index) => { unit.banks.transferAlternate = [newContexts[index]]; });
  // unidades de referencia nuevas. cada evidencia cambia de encargo o contexto.
  const references = [
    {
      id: 'cafe-orders', skill: 'en.requests.cafe', level: 'A1.1', difficulty: 1, title: 'Pide algo en una cafetería',
      objective: 'Pide una bebida o un alimento y confirma el tamaño o el precio.',
      theory: 'I’d like + sustantivo expresa una petición cortés. Para pedir una bebida contable, incluye a o an si no se indica otra cantidad. Can I have…? ofrece una alternativa. How much is…? pregunta por el precio de un producto. Para responder a una oferta usa Yes, please o No, thank you según lo que quieras.',
      structure: 'I’d like + sustantivo. Can I have + sustantivo? How much is + producto?',
      example: 'I’d like an orange juice, please. How much is the small one?',
      commonError: '“I like a tea” suele expresar gusto o resultar extraño en un pedido; usa I’d like a tea para el encargo.',
      vocabulary: 'still water, small, large, slice, receipt', pronunciation: 'Al pedir, destaca el producto y luego el tamaño: a TEA, a SMALL one.',
      reading: 'Counter menu: Small tea £2. Large tea £3. A slice of lemon cake £4.',
      listening: 'The small coffee is two pounds fifty. We have oat milk, but we are out of orange juice.',
      prompts: [
        ['Completa la petición: I’d ___ a cup of tea.', 'like'],
        ['Según el menú, ¿cuánto cuesta el té pequeño? Escribe “two pounds”.', 'two pounds'],
        ['Completa la pregunta de precio: How ___ is the soup?', 'much'],
        ['Completa: Can I ___ a small coffee, please?', 'have'],
        ['En otra cafetería quieres preguntar por el precio de un sándwich. Completa: How much ___ the sandwich?', 'is'],
        ['Queda un solo pedido para llevar. Completa: I’d like ___ orange juice, please.', 'an'],
        ['Reformula “I like a coffee” como petición. Escribe la frase completa.', "I’d like a coffee"],
        ['Completa una petición de dos galletas: I’d like ___ biscuits, please.', 'two'],
        ['Para rechazar una oferta con cortesía, completa: No, ___ you.', 'thank']
      ],
      task: 'Escribe un diálogo de cuatro turnos. Pide una bebida, pregunta el precio y confirma el tamaño.',
      criteria: ['El pedido distingue producto y tamaño.', 'La pregunta de precio es comprensible.', 'La petición y la despedida son corteses.']
    },
    {
      id: 'weekend-plans', skill: 'en.future.intention', level: 'A2.2', difficulty: 2, title: 'Negocia un plan para el fin de semana',
      objective: 'Distingue un plan ya previsto de una decisión tomada en el momento.',
      theory: 'Usa be going to con un plan o intención previa. Will puede anunciar una decisión espontánea, aunque también expresa predicción o compromiso. Un presente continuo con referencia temporal puede indicar un arreglo concreto. Al negociar, expresa primero la restricción y luego la alternativa.',
      structure: 'am/is/are going to + verbo base; will + verbo base.',
      example: 'We’re going to cycle on Sunday. Oh, you don’t have a helmet? I’ll bring an extra one.',
      commonError: '“I going to visit.” La estructura necesita am antes de going.',
      vocabulary: 'helmet, forecast, cancel, meet up, spare', pronunciation: 'En habla informal going to puede reducirse, pero mantén going to completo al escribir.',
      reading: 'Mina: We booked the bikes for ten. If the forecast gets worse, I can cancel before nine.',
      listening: 'I already bought the tickets. Do you need a lift? I’ll pick you up if you tell me where you live.',
      prompts: [
        ['Escribe el auxiliar: We ___ going to visit Maya tomorrow.', 'are'],
        ['Acaban de decirte que el ascensor está descompuesto. Ofrécete a ayudar: I ___ carry your bag.', 'will'],
        ['Completa la intención previa: She is ___ to call her cousin tonight.', 'going'],
        ['Corrige “He going to cook”. Escribe la frase completa.', 'He is going to cook', "He’s going to cook"],
        ['Decides en el instante elegir el tren. Completa: I ___ take the train, then.', 'will'],
        ['Pregunta por una intención: ___ they going to invite Pablo?', 'are'],
        ['Corrige “We will to book a table”.', 'We will book a table', "We’ll book a table"],
        ['Completa la negativa: They are ___ going to drive tonight.', 'not'],
        ['Ella ya tiene un plan. Completa con be en presente: I think she ___ going to rent a bike.', 'is']
      ],
      task: 'Escribe un intercambio para replanificar una salida por lluvia. Explica la intención previa, propone un cambio y ofrece ayuda.',
      criteria: ['Se distingue la intención previa de una decisión nueva.', 'Se propone una alternativa viable.', 'Se responde explícitamente a la restricción del interlocutor.']
    },
    {
      id: 'incident-update', skill: 'en.reports.passive', level: 'B1.2', difficulty: 3, title: 'Redacta una actualización de servicio',
      objective: 'Informa qué acciones se realizaron y centra el mensaje en el servicio afectado.',
      theory: 'La pasiva usa una forma de be y el participio. En un aviso, el servicio o elemento afectado ocupa el primer lugar. Indica el agente con by si es relevante para la responsabilidad. La pasiva no elimina la necesidad de decir cuándo ocurrió la acción ni de distinguir hechos confirmados de hipótesis.',
      structure: 'Servicio + was/were + participio. Servicio + has/have been + participio.',
      example: 'The lift was repaired at noon. Two warning signs have been removed from the lobby.',
      commonError: '“The lift was repair.” Después de was usa el participio repaired.',
      vocabulary: 'outage, lift, restore, disruption, warning', pronunciation: 'En un aviso, destaca la palabra que cambia la decisión del usuario: RESTORED o STILL CLOSED.',
      reading: 'The booking portal was restored at 14:10. Confirmation emails are still being processed.',
      listening: 'One entrance was reopened this morning. The other will stay closed while the floor is repaired.',
      prompts: [
        ['Completa el participio de repair: The door was ___ at noon.', 'repaired'],
        ['Completa el auxiliar: Two tickets ___ issued yesterday.', 'were'],
        ['Transforma “They cancelled the class”. Empieza con The class.', 'The class was cancelled', 'The class was canceled'],
        ['Completa con el participio de send: Three notices have been ___.', 'sent'],
        ['Transforma “A technician reset the router”. Empieza con The router e incluye el agente.', 'The router was reset by a technician'],
        ['Completa: The lost keys have ___ returned to reception.', 'been'],
        ['Corrige “The signs was removed”.', 'The signs were removed'],
        ['Completa con el participio de write: The notice was ___ by the coordinator.', 'written'],
        ['Transforma “They have locked the gates”. Empieza con The gates.', 'The gates have been locked']
      ],
      task: 'Redacta un aviso de 70–100 palabras sobre dos servicios recuperados y uno aún afectado. Indica cuándo se espera otra actualización.',
      criteria: ['El aviso distingue servicios recuperados y pendientes.', 'Emplea pasivas comprensibles con auxiliares correctos.', 'El lector sabe cuándo consultar el próximo aviso.']
    },
    {
      id: 'survey-evidence', skill: 'en.argumentation.hedging', level: 'B2.1', difficulty: 4, title: 'Interpreta un resultado sin exagerarlo',
      objective: 'Distingue lo que muestran los datos de una explicación que requiere más evidencia.',
      theory: 'May, might y could permiten indicar una explicación posible. Sugiere la hipótesis después de describir el dato e identifica cuál evidencia faltaría para confirmarla. Apparently puede señalar una impresión basada en indicios, pero no reemplaza atribuir la fuente cuando corresponde.',
      structure: 'The results suggest that… / A factor might be… / We cannot conclude that…',
      example: 'Attendance rose after the schedule change. The change may have helped, but school holidays could also explain the rise.',
      commonError: '“The survey proves maybe that…” Mezcla certeza con posibilidad. Usa suggests o specifies exactamente qué muestra el dato.',
      vocabulary: 'response rate, sample, assumption, plausible, follow-up', pronunciation: 'Enfatiza may o might cuando sea importante distinguir hipótesis de conclusión.',
      reading: 'The council received 52 responses through a voluntary form. Most respondents requested evening workshops. The form did not ask non-participants about their schedules.',
      listening: 'The online survey reached current members. We will interview former members before drawing broader conclusions.',
      prompts: [
        ['Completa: The data ___ that weekly attendance rose. Usa suggest en presente.', 'suggest'],
        ['Completa la hipótesis pasada: The change might ___ affected the figures.', 'have'],
        ['Corrige la forma verbal: The campaign may explains the rise.', 'The campaign may explain the rise'],
        ['Completa: This sample is too small to draw firm ___. Usa el plural de conclusion.', 'conclusions'],
        ['Completa con un modal de posibilidad: The lower response rate ___ reflect the timing of the survey.', 'may', 'might', 'could'],
        ['Completa con un solo auxiliar: The change could ___ reduced travel time last year.', 'have'],
        ['Corrige: These results suggests a possible link.', 'These results suggest a possible link'],
        ['Completa con una palabra: The authors could ___ verify whether the increase lasted.', 'not'],
        ['Reformula con may: It is possible that the turnout reflects a seasonal change.', 'The turnout may reflect a seasonal change']
      ],
      task: 'Resume el informe para una junta vecinal. Distingue el resultado de la hipótesis y propone una comprobación adicional.',
      criteria: ['Atribuye la evidencia a la muestra que se consultó.', 'Usa lenguaje proporcional a la fuerza del dato.', 'Propone una comprobación que respondería una duda identificada.']
    },
    {
      id: 'resolve-a-misunderstanding', skill: 'en.interaction.repair', level: 'B2.2', difficulty: 4, title: 'Resuelve un malentendido por escrito',
      objective: 'Identifica una interpretación conflictiva y propone un acuerdo verificable.',
      theory: 'Para resolver un malentendido, describe las interpretaciones con lenguaje neutral, confirma la intención y termina con un acuerdo verificable. I understood X to mean Y permite explicar tu interpretación. Did you mean…? o Just to check… ayudan a verificar. Resume quién hará qué y cuándo.',
      structure: 'I understood X to mean Y. Did you mean…? So we agreed that…',
      example: 'I understood “by Friday” to mean Friday morning. Did you mean by the end of the day? Let’s agree on 4 p.m.',
      commonError: '“Did you meant…?” Did lleva el verbo base mean.',
      vocabulary: 'deadline, clarify, draft, final copy, close of business', pronunciation: 'Puedes destacar Friday o final copy para señalar el punto concreto de la discrepancia.',
      reading: 'Message A: Please share the draft by Friday. Message B: I can send the final version on Friday evening.',
      listening: 'When I said Friday, I meant the draft by noon. We can publish the final copy on Monday.',
      prompts: [
        ['Completa la aclaración: Did you ___ Monday or Tuesday?', 'mean'],
        ['Completa: I understood “today” to ___ before noon.', 'mean'],
        ['Corrige la pregunta: Did they meant the final version?', 'Did they mean the final version'],
        ['Completa la verificación: Could you ___ who will send the draft?', 'confirm', 'clarify'],
        ['Completa el acuerdo con una preposición: We agreed ___ sending the draft only.', 'on'],
        ['Completa: ___ to check, are we still meeting at noon?', 'Just'],
        ['Corrige: Could you confirm when is the deadline?', 'Could you confirm when the deadline is'],
        ['Completa con mean en pasado: When you said a copy, I thought you ___ the printed one.', 'meant'],
        ['Completa con una preposición: Please send the file ___ Friday at noon at the latest.', 'by']
      ],
      task: 'Escribe un correo para resolver el malentendido del borrador. Resume ambas interpretaciones y confirma acciones y plazos.',
      criteria: ['Identifica las dos interpretaciones sin atribuir mala intención.', 'Confirma borrador y versión final con sus plazos.', 'Propone una acción clara y un tono apropiado.']
    }
  ];
  const referencePhases = ['diagnostic', 'practice', 'assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'review', 'reviewAlternate', 'sufficiency'];
  for (const source of references) {
    const { skill, prompts, task, criteria, ...unit } = source;
    const banks = Object.fromEntries(referencePhases.map((phase, index) => {
      const [prompt, ...variants] = prompts[index];
      return [phase, [gap(unit.id + '-' + phase.toLowerCase(), prompt, variants,
        'Tu respuesta encaja con la estructura y la situación.', 'Una respuesta válida es: ' + variants[0] + '.')]];
    }));
    banks.production = [unit.id === 'weekend-plans'
      ? production(unit.id + '-task', 'speaking',
        'Graba una intervención de 30–60 segundos: explica tu plan de salida, propón un cambio por lluvia y ofrece ayuda.',
        [...criteria, 'La pronunciación y el ritmo permiten seguir la propuesta.'])
      : production(unit.id + '-task', 'writing', task, criteria)];
    if (unit.id === 'weekend-plans') banks.production[0].dimension = 'Speaking';
    const mediation = source.id === 'survey-evidence' ? 'Explica a un vecino a quién se consultó y a quién falta consultar.' : undefined;
    units.push({ ...metadata, ...unit, knowledgeId: skill, id: 'en-' + unit.id, banks, mediation,
      references: ['cefr', 'avi', 'british'] });
  }

  const contextualReading = [
    ['en-cafe-orders', 'drink-menu-reading', 'Según el menú, ¿qué cuesta exactamente £3?', ['El té grande', 'El té pequeño', 'El pastel'], 0,
      'El té grande aparece con el precio £3.', 'Compara Small tea con Large tea y su precio.'],
    ['en-incident-update', 'notice-reading', '¿Qué trabajo sigue en curso según el aviso?', ['Reabrir el portal', 'Procesar correos de confirmación', 'Cambiar el horario de recepción'], 1,
      'Still being processed indica que los correos siguen en proceso.', 'El portal ya fue restablecido; observa el marcador still.'],
    ['en-survey-evidence', 'survey-reading', '¿Qué grupo puede haber quedado subrepresentado?', ['Personas que no participan en los talleres', 'Todas las personas que rellenaron el formulario', 'Quienes prefieren talleres nocturnos'], 0,
      'El formulario no preguntó por horarios a quienes no participaban.', 'Distingue las personas que respondieron de las que podrían tener otra disponibilidad.'],
    ['en-resolve-a-misunderstanding', 'draft-reading', '¿Qué discrepancia debe aclararse primero?', ['Qué versión se debe enviar', 'El tamaño del archivo', 'La dirección del correo'], 0,
      'Una persona pidió borrador y la otra propuso la versión final.', 'Compara draft del primer mensaje con final version del segundo.']
  ];
  for (const [id, ...item] of contextualReading) {
    units.find(unit => unit.id === id).banks.practice.push(choice(...item, 'reading'));
  }

  // variantes inéditas de recuperación, distintas de las que ya aparecen en el historial.
  const restorative = [
    [['Completa: ___ a ticket machine at the south entrance.', 'There is'], ['Completa: ___ two lockers next to the lift.', 'There are'], ['Pregunta si hay aseos libres. Usa any free toilets.', 'Are there any free toilets'], ['En un mapa con una sola oficina de correos describe su existencia con a post office.', 'There is a post office']],
    [['Completa: ___ a kiosk here before the renovation.', 'There was'], ['Completa: ___ four buses here an hour ago.', 'There were'], ['Pregunta si ayer hubo retrasos (any delays yesterday).', 'Were there any delays yesterday'], ['Completa un informe: ___ a power cut last night.', 'There was']],
    [['Completa con lose: We were boarding when Jo ___ her purse.', 'lost'], ['Completa con carry en pasado continuo: The driver ___ the bags when the radio rang.', 'was carrying'], ['Completa con run en pasado continuo: The children ___ for the bus when it pulled away.', 'were running'], ['Completa con see: I was driving to Bath when I ___ the sign.', 'saw']],
    [['Completa tras where: Could you tell me ___? Usa the station y is.', 'the station is'], ['Completa tras when: Could you tell me ___? Usa the museum y opens.', 'the museum opens'], ['Completa con el sujeto antes del modal: Could you tell me where ___ get a ticket? Usa I y can.', 'I can'], ['Completa tras if: Could you check if ___? Usa the café y is open.', 'the café is open']],
    [['Completa: ___ the buses ran late, everyone arrived before the meeting began.', 'Although', 'Though', 'Even though'], ['Completa: ___ the limited sample, researchers continued.', 'Despite', 'In spite of'], ['Completa: The turnout could ___ reflected a holiday schedule.', 'have'], ['Completa: ___ having only two weeks, the team gathered three recordings.', 'Despite', 'In spite of']],
    [['Completa: ___ I have the bill, please?', 'Can', 'Could', 'May'], ['Completa: I would ___ a sandwich, please.', 'like'], ['Completa: How much ___ a slice of cake?', 'is'], ['Completa: No sugar, ___ you.', 'thank']],
    [['Completa con be: My friends ___ going to hike on Sunday.', 'are'], ['Completa la decisión inmediata: The shop is shut? Okay, I ___ go tomorrow.', 'will'], ['Completa: ___ Anna going to join us later?', 'Is'], ['Completa: They ___ going to book the room. Usa be en presente.', 'are']],
    [['Completa: The parcel was ___ (deliver) at nine.', 'delivered'], ['Completa: Two windows ___ replaced yesterday.', 'were'], ['Completa: The key has been ___ (leave) at the desk.', 'left'], ['Completa: The last bus was ___ (cancel).', 'cancelled', 'canceled']],
    [['Completa con un modal de posibilidad: The delay ___ have affected the results.', 'may', 'might', 'could'], ['Completa con suggest en presente: The chart ___ a rise.', 'suggests'], ['Completa: A missing response could ___ changed the average.', 'have'], ['Completa: The report does ___ establish a causal link.', 'not']],
    [['Completa: Could you ___ what you meant by “final”?', 'clarify', 'confirm', 'explain'], ['Completa: We agreed ___ meeting again at two.', 'on'], ['Completa: I understood the date to ___ next Friday.', 'mean'], ['Completa: Did you ___ the digital draft or the print version?', 'mean']]
  ];
  for (const [index, unit] of units.entries()) {
    const restorativeItem = (phase, position, spec) => {
      const [prompt, ...variants] = spec;
      return gap(unit.id + '-' + phase + '-' + position, prompt, variants, 'La respuesta respeta la estructura en este contexto.',
        'Para este caso, compara tu respuesta con «' + variants[0] + '».');
    };
    const [repair, first, second, transfer] = restorative[index];
    unit.banks.repair = [{ ...restorativeItem('repair', 0, repair), hint: unit.structure }];
    unit.banks.retryAssessment = [restorativeItem('retry-assessment', 0, first), restorativeItem('retry-assessment', 1, second)];
    // el contexto de transferencia usa otra consigna; cuando se agota, se reabre tras el intervalo.
    unit.banks.retryTransfer = [restorativeItem('retry-transfer', 0, transfer)];
    if (!unit.banks.sufficiency) {
      unit.banks.sufficiency = [gap(unit.id + '-placement', index === 0
        ? 'En recepción, pregunta si hay impresoras disponibles. Usa any printers available.'
        : 'Completa la palabra que introduce una pregunta indirecta de sí o no: Could you tell me ___ the office is open?',
        index === 0 ? ['Are there any printers available'] : ['if', 'whether'], 'La estructura expresa una pregunta completa.',
        index === 0 ? 'Para preguntar por varias impresoras usa Are there.' : 'Usa if o whether para introducir la pregunta.')];
      if (index > 0) delete unit.banks.sufficiency;
    }
    if (index === 0) unit.banks.sufficiency.push(gap('present-placement-fountain',
      'Completa con dos palabras: ___ a water fountain near reception.', ['There is'],
      'A water fountain es singular.', 'Usa there is con un sustantivo singular.'));
    unit.minutes = { ...unit.minutes, production: 12, repair: 5, retryAssessment: 5, retryTransfer: 5, sufficiency: 4 };
  }
  const townServices = units[0];
  townServices.banks.productionWriting = [production('present-service-directory', 'writing',
    'Escribe una ficha para un visitante. Indica qué hay cerca de la entrada, qué falta y pregunta si hay otro servicio en la planta de arriba.',
    ['Menciona un servicio y ubícalo.', 'Describe una ausencia con la concordancia adecuada.', 'Formula una pregunta completa que el visitante pueda responder.'])];
  townServices.banks.productionSpeaking = [{
    ...production('present-service-voice', 'speaking',
      'Graba un aviso para una visitante que busca una farmacia y un baño. Informa qué hay, qué falta y dónde puede comprobar la información.',
      ['Distingue claramente los dos servicios.', 'Usa una afirmación y una negativa con there is o there are.', 'Pronuncia los lugares de forma comprensible.']),
    dimension: 'Speaking'
  }];
  townServices.minutes = { ...townServices.minutes, productionWriting: 10, productionSpeaking: 10 };

  const skills = ['linguistic', 'linguistic', 'reception', 'interaction', 'mediation', 'interaction', 'interaction', 'writing', 'mediation', 'interaction'];
  const graph = units.map((unit, index) => ({
    id: unit.knowledgeId, language: 'en', level: unit.level,
    competence: skills[index], descriptor: unit.objective, difficulty: unit.difficulty,
    prerequisites: index === 1 ? ['en.existence.present'] : [],
    misconceptions: [{ id: unit.knowledgeId + '.usage', description: unit.commonError }],
    mastery: { independent: 'assessment', applied: 'transfer', retained: ['review', 'reviewAlternate'] }
  }));
  if (typeof alphaContent !== 'undefined') {
    units.push(...alphaContent);
    const links = ['grammar.present-simple', 'grammar.present-perfect-vs-past-simple', 'mediation.qualified-argument'];
    alphaContent.forEach((unit, index) => {
      unit.curriculumId ??= links[index];
      graph.push({
        id: unit.knowledgeId, language: 'en', level: unit.level, competence: index === 2 ? 'mediation' : 'linguistic',
        descriptor: unit.objective, difficulty: unit.difficulty, prerequisites: [],
        misconceptions: [{ id: unit.knowledgeId + '.usage', description: unit.commonError }],
        mastery: { independent: 'assessment', applied: 'transfer', retained: ['review', 'reviewAlternate'] }
      });
    });
  }
  const legacyCurriculum = {
    'en-cafe-orders':'vocabulary.food-and-drinks',
    'en-a11-town-services':'grammar.there-is-there-are',
    'en-a12-market-report':'grammar.avi-739f0400c3f2',
    'en-a21-travel-interruption':'grammar.narrative-tenses',
    'en-b11-verify-a-booking':'grammar.indirect-questions',
    'en-b22-community-proposal':'grammar.concession-clauses',
    'en-incident-update':'grammar.passive-voice',
    'en-survey-evidence':'grammar.modal-verbs-of-possibility'
  };
  for (const unit of units) if (!unit.curriculumId && legacyCurriculum[unit.id]) unit.curriculumId = legacyCurriculum[unit.id];
  for (const unit of units) {
    for (const [bank, items] of Object.entries(unit.banks)) {
      for (const item of items) {
        if (!['production', 'productionWriting', 'productionSpeaking'].includes(bank)) item.error = unit.knowledgeId + '.usage';
        if (bank === 'production' && item.type === 'conversation') item.dimension = 'Interaction';
      }
    }
  }
  return { schemaVersion: 1, program: 'english-lab', language: 'en', units, graph, sources };
})();
