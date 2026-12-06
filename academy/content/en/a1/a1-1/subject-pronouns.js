// unidad original de dreex.
(() => {
  const { introductory, expand, choice, addAssessmentContext } = pedagogyAuthoring;
  const unit = introductory({
      slug: 'welcome-group', target: 'subject-pronouns', title: 'Bienvenida al grupo',
      objective: 'Presenta a dos compañeros y retoma sus nombres con pronombres adecuados.',
      theory: 'En una afirmación inglesa normalmente se expresa el sujeto. I identifica a quien habla, you a quien escucha, we incluye a quien habla y they puede retomar a varias personas. He y she retoman a una persona cuando conoces el pronombre que usa. Usa el nombre si no sabes qué pronombre prefiere.',
      structure: 'Nombre + información. Pronombre sujeto + verbo + información nueva.',
      examples: ['I am Sol. This is Ada. She is in my group.', 'Omar and I are new. We are in room five.', 'Jin and Tom are here. They are at the door.'],
      error: 'En español puedes decir «Somos nuevos». En inglés expresa también el sujeto: We are new. Escribe I siempre con mayúscula.',
      vocabulary: 'group (grupo), new (nuevo), partner (compañero), door (puerta), room (sala)',
      pronunciation: 'En we y she mantén brevemente /iː/. Pronuncia el inicio de they con la lengua entre los dientes y la voz activa.',
      reading: 'Welcome board: Hi, I am Ada. I am in Group Red. Leo and May are new. They are in Group Blue. Ada and Inez meet in Room 4.',
      listening: 'Hello, my name is Rosa. I am in Group Green. Dan and I are partners. We meet at the door.',
      readingCheck: ['¿En qué grupo están Leo y May?', ['Red','Blue','Green'], 1, 'They retoma a Leo y May; el aviso los sitúa en Blue.'],
      listeningCheck: ['¿Dónde se reúnen Rosa y Dan?', ['At the door','In Room 4','At home'], 0, 'We incluye a Rosa y Dan. La grabación dice at the door.'],
      speaking: ['Graba una bienvenida al grupo. Presenta a dos personas ficticias e indica un dato del grupo que compartes con una de ellas.',
        ['Identifica a las dos personas.', 'Retoma al menos un nombre con un pronombre comprensible.', 'Usa we para incluirte en el dato compartido.']],
      writing: ['Redacta una nota de tres frases para un compañero nuevo. Nombra a dos integrantes y retómalos en plural para decir dónde están.',
        ['Menciona a dos integrantes.', 'Indica un lugar concreto.', 'They retoma a las dos personas.']],
      forms: `
diagnostic|___ am Elena. Habla Elena.~I~I identifica a quien habla.|Rita and I are partners. ___ are in Group Two.~We~We incluye a quien habla.
practice|You y Pat esperan fuera. Háblales directamente: ___ are next.~You~You puede referirse a dos interlocutores.|Inés usa she. Inés is my partner. ___ is ready.~She~She retoma a Inés.|Una caja está junto a la puerta. Retoma la caja con ___ is heavy.~It~It retoma una cosa singular.|Corrige solo el sujeto de “Me am ready”.~I~I es sujeto; me no ocupa esa posición.
assessment|Usa un pronombre para retomar a los dos guías: ___ are at the desk.~They~They retoma a ambos guías.|Hablas de ti y Noor: ___ are in Room 9.~We~We incluye al hablante.|Kai usa he. ___ is the group leader.~He~He retoma a Kai.
assessmentAlternate|Le dices a Sam dónde debe esperar: ___ are in line two.~You~You se dirige a Sam.|Retoma the badge: ___ is yellow.~It~It retoma un objeto singular.
transfer|Dices tu nombre sin repetirlo en el sujeto: ___ am Lucía from Group Oak.~I~I presenta a quien habla.|Al enviar el aviso sobre tus dos invitados, completa: ___ are at the gate.~They~Los invitados son las personas de quienes se habla.
transferAlternate|Hablas directamente a todo el grupo: ___ are in the right room.~You~You incluye a todo el grupo al que te diriges.|Anuncias una actividad en la que participas: ___ are on the same team.~We~We incluye a quien habla.
review|Escribe el pronombre sujeto que siempre lleva mayúscula en inglés.~I~I se escribe con mayúscula en cualquier posición.|Al retomar the keys, completa ___ are on the desk.~They~They retoma objetos plurales.
reviewAlternate|Completa: My pass is new. ___ is green.~It~El segundo sujeto retoma un pase.|Jo y tú están en un equipo. Habla en primera persona plural: ___ are a team.~We~We incluye al hablante.
repair|Completa el sujeto que falta: ___ am from Lima. Hablas de ti.~I~Am requiere I en esta afirmación.
retryAssessment|Sobre Rosa y Leo, completa ___ are in Class B.~They~Son dos personas de quienes se habla.|Sobre Sol y tú, completa ___ are at table six.~We~We incluye al hablante y a Sol.
retryTransfer|Confirmas a tu interlocutor que su asiento es correcto: ___ are in seat eight.~You~Te diriges a esa persona.|Completa un aviso sobre the printer: ___ is near Room C.~It~It retoma una impresora singular.
sufficiency|Completa la presentación propia: ___ am new here.~I~I indica primera persona singular.|Un hablante comparte turno con Nita: ___ are both on duty.~We~Both abarca al hablante y a Nita.`
  });
  expand(unit, { title: 'Quién habla y a quién se refiere',
      explanation: 'Al cambiar de interlocutor, I y you intercambian sus papeles. En un diálogo, repite el nombre cuando dos personas podrían ser el referente de she o he. Para objetos y mascotas cuyo nombre no importa puedes empezar con it; para varios, usa they. En preguntas con be el sujeto sigue apareciendo, aunque cambia de posición.',
      examples: [
        'I am Lina. Are you my partner?', 'You are in Room C, Luis.', 'You are both on the list.',
        'Ana is the guide. She has the map.', 'Hugo is at the desk. He has the tickets.',
        'The hall is open. It is behind the café.', 'My parents are here. They are outside.',
        'The lifts are busy. They are on your left.', 'Luz and I are classmates. We study together.',
        'We are on duty, but you are free.', 'Is she on the list?', 'Are they at the gate?'
      ],
      practice: `
Cambia “Omar and I” por un pronombre en “Omar and I are early”.~We are early~We incluye al hablante.
Hablas a Carla y Luz. ¿You indica una o dos personas aquí? Responde una o dos.~dos~El interlocutor es el grupo de dos.
Completa el correo: The files are ready. ___ are in the shared folder.~They~They retoma varios archivos.
Escribe la forma correcta de “i” para iniciar “i am Alex”.~I~La primera persona siempre lleva mayúscula.
Ana utiliza she. Corrige el sujeto en “Her is our guide”.~She~Her no funciona como sujeto de is aquí.
Leo usa he. Completa el parte: ___ is at the back door.~He~Leo es la persona retomada.
Completa la respuesta: Are you new here? Yes, ___ am.~I~El hablante habla de sí al responder.
Completa la pregunta sobre un portátil: Is ___ on the shelf?~it~It retoma un solo objeto.
Un compañero te pregunta por ustedes dos: Are ___ both ready?~you~You puede dirigirse a ambos.
Retoma “the keys and the pass” en “___ are in the drawer”.~They~El referente incluye varios objetos.
Di en español quién incluye we en “Eva and I are here. We are early”. Escribe “Eva y yo”.~Eva y yo~We incluye a Eva y al hablante.
Completa la identificación: My seat is by the window. ___ is seat eleven.~It~It retoma my seat.
Corrige solo el sujeto “Us” en “Us are partners”.~We~We es el pronombre de sujeto.
Completa para una persona llamada Nuri sin sustituir el nombre por un pronombre: ___ is in Group B.~Nuri~El nombre es una opción clara cuando no sabes qué pronombre usa.`,
      assessment: `
En un aviso del museo, retoma “the main doors”: ___ are locked at nine.~They~El referente tiene número plural.
El encargado dice a Jo: “___ are on this list”. Habla directamente a Jo.~You~Jo es quien recibe el mensaje.
Sustituye el sujeto de “My sister and I share a room” por un pronombre. Escribe la oración.~We share a room~El sujeto incluye al hablante.`
  }, ['order', 'Ordena la presentación de la persona que habla.', ['new', 'I', 'here', 'am'], ['1', '3', '0', '2'],
      'I identifica al hablante y precede al verbo am.'], [
      'En una llamada, Kim dice “Sam and I are inside”. Completa su siguiente frase “___ can wait here”.~We~El hablante Kim se incluye junto con Sam.',
      'En un mensaje, “The passes are orange”. Retoma el referente: “___ are easy to see”.~They~The passes es un grupo de objetos.',
      'Completa la corrección de un aviso: “___ am your new tutor”. La frase la dice el tutor.~I~Am concuerda con el hablante en primera persona.',
      'Hablas directamente a Sara y Leo. Completa “___ can sign here”.~You~You se dirige a ambos.'
  ]);
  addAssessmentContext(unit,
    "At the volunteer desk: I am Mai. This is Nico. He opens the main door. Lia and Jo bring the maps. They are at the side gate.",
    "Hi, I’m Celia. Ben and I are in Team Pine. We wait by the lifts. Ana is in Team Oak.",
    [choice("reading", "¿Quién abre la puerta principal del recinto?", ["Mai", "Nico", "Lia"], 1, "He retoma a Nico, que abre la puerta principal."),
      choice("listening", "En el mensaje de Celia, ¿dónde espera el equipo Pine?", ["Junto a los ascensores", "En la puerta secundaria", "En la entrada principal"], 0, "We incluye a Celia y Ben. El mensaje dice by the lifts.")]);
  alphaContent.push(unit);
})();
