// cada guía reúne una explicación, un ejemplo y actividades con respuestas para revisar.
const studyLessons = {
  A1: {
    title: 'Describe tu rutina y lo que haces ahora',
    theory: 'Usa el presente simple para hábitos y hechos. Con he, she o it, añade -s al verbo en afirmativo y usa does + verbo base en preguntas y negaciones. Para acciones en curso, usa am, is o are + verbo en -ing. Con el verbo be, invierte el orden para preguntar.',
    example: 'Maya works from home on Mondays. Today she is working at the office. Is she busy?',
    tasks: [
      ['Completa: Leo usually ___ (walk) to class, but today he ___ (take) the bus. Pasa la primera idea a pregunta.', 'Leo usually walks to class, but today he is taking the bus. Does Leo usually walk to class?'],
      ['Escribe dos cosas que haces cada semana y una que haces ahora. Convierte una frase en negativa.', 'I study English on Mondays. I cook on Saturdays. I am reading now. Negativa posible: I do not cook on Saturdays.']
    ]
  },
  A2: {
    title: 'Cuenta experiencias y sitúalas en el tiempo',
    theory: 'Usa el pasado simple para acciones situadas en un periodo terminado. El pasado continuo describe una acción que estaba en curso en un momento pasado. El presente perfecto (have o has + participio) conecta una experiencia o un resultado con el presente sin indicar cuándo ocurrió en un periodo terminado.',
    example: 'I have visited Toronto twice. I went there last spring. While I was waiting for the train, I met an old friend.',
    tasks: [
      ['Elige la forma: I ___ (lose) my keys yesterday. I ___ (not find) them yet. I ___ (look) for them when my sister called.', 'I lost my keys yesterday. I haven’t found them yet. I was looking for them when my sister called.'],
      ['Escribe una pregunta con Have you ever…? y una respuesta que indique cuándo ocurrió.', 'Have you ever tried surfing? Yes, I tried it last summer. Usa el pasado simple al precisar el momento.']
    ]
  },
  B1: {
    title: 'Explica hechos, alternativas y lo que alguien dijo',
    theory: 'En la pasiva, el foco está en lo que recibe la acción: usa be en el tiempo que corresponda + participio. En preguntas indirectas, conserva el orden de una afirmación. Para situaciones hipotéticas en el presente o futuro, puedes usar if + pasado simple y would + verbo base.',
    example: 'The laptops were delivered this morning. Could you tell me where they are? If I had a spare one, I would lend it to you.',
    tasks: [
      ['Reescribe The team fixed the issue yesterday en pasiva. Luego convierte Where are the new instructions? en una pregunta que comience con Could you tell me…?', 'The issue was fixed yesterday. Could you tell me where the new instructions are?'],
      ['Imagina que tuvieras un día más para preparar una presentación. Explica qué harías y por qué.', 'If I had an extra day, I would rehearse twice because I still need to work on the timing.']
    ]
  },
  B2: {
    title: 'Expresa matices e hipótesis complejas',
    theory: 'Un condicional mixto puede conectar una condición pasada con un resultado presente: if + had + participio, seguido de would + verbo base. En deducciones sobre el pasado, usa might have para posibilidad y must have para una conclusión fuerte, ambas seguidas del participio. Para conceder un punto, usa although + oración o despite + sustantivo o gerundio.',
    example: 'If we had tested the update earlier, we would know more now. The error might have started after the update. Despite the delay, we met the deadline.',
    tasks: [
      ['Une las ideas con un condicional mixto: We didn’t save the file. We can’t edit it now. Luego expresa una causa posible de la pérdida con might have.', 'If we had saved the file, we could edit it now. Someone might have deleted the draft.'],
      ['Reescribe Although the instructions were clear, several users got stuck usando despite. Después añade una deducción fuerte sobre lo que pasó.', 'Despite the clear instructions, several users got stuck. The interface must have confused them. La deducción debe apoyarse en una evidencia.']
    ]
  },
  vocab: {
    title: 'Aprende palabras en contexto',
    theory: 'Organiza el vocabulario por situaciones. De cada palabra registra una combinación habitual y una situación en la que la usarías. Recupera la expresión sin mirar y vuelve a usarla al día siguiente.',
    example: 'Travel: book a flight, check in online, miss a connection. My first flight was delayed, so I missed my connection.',
    tasks: [
      ['Completa con book, catch y miss: ___ a flight, ___ the last train, ___ a connection because of a delay.', 'Book a flight, catch the last train, miss a connection because of a delay.'],
      ['Elige un campo del temario. Escribe un diálogo de cuatro turnos con tres expresiones del campo.', 'Ejemplo de salud: “I’d like to make an appointment.” “What seems to be the problem?” “I’ve had a sore throat for two days.” “Can you come in tomorrow?”']
    ]
  },
  wordform: {
    title: 'Forma palabras de la misma familia',
    theory: 'Un prefijo suele cambiar el significado y un sufijo puede cambiar la categoría. Mira qué pide la frase: un adjetivo puede ir antes de un sustantivo, y un adverbio puede describir cómo se realiza una acción. Comprueba la ortografía, porque la raíz a veces cambia.',
    example: 'Care → careful → carefully. She gave a careful answer. She answered carefully.',
    tasks: [
      ['Completa con formas de employ: The company ___ 80 people. It offers flexible hours to its ___.', 'The company employs 80 people. It offers flexible hours to its employees.'],
      ['Transforma “She made a quick decision” para usar el verbo decide y un adverbio.', 'She decided quickly. El adjetivo quick se convierte en el adverbio quickly.']
    ]
  },
  phrasal: {
    title: 'Combina verbos y partículas',
    theory: 'Aprende cada combinación con su significado y su patrón. Con verbos separables como turn off, un pronombre va entre el verbo y la partícula. En combinaciones inseparables como look after, el objeto va después.',
    example: 'Turn the light off → Turn it off. Look after the dog → Look after it.',
    tasks: [
      ['Sustituye el objeto por it o them: Put off the meeting. Look after the children. Pick up the keys.', 'Put it off. Look after them. Pick them up.'],
      ['Cuenta un imprevisto en tres frases con find out, put off y work out.', 'We found out that the venue was closed. We put off the meeting. Luckily, everything worked out in the end.']
    ]
  },
  collocations: {
    title: 'Usa combinaciones que suenan naturales',
    theory: 'Una colocación es una combinación habitual, como make a decision. Aprende la expresión completa y fíjate en qué verbos y adjetivos acompañan al sustantivo. Al revisar tu texto, comprueba si traduciste palabra por palabra.',
    example: 'The team raised concerns, reached an agreement and met the deadline.',
    tasks: [
      ['Elige make o do: ___ a decision, ___ some research, ___ progress. Luego elige meet o reach: ___ a deadline, ___ an agreement.', 'Make a decision, do some research, make progress, meet a deadline, reach an agreement.'],
      ['Escribe una actualización de trabajo con raise concerns, meet a deadline y make a decision.', 'We raised concerns about the scope. To meet the deadline, we decided to release the basic version first. We’ll make a decision about the remaining features on Friday.']
    ]
  },
  idioms: {
    title: 'Interpreta modismos según el contexto',
    theory: 'El sentido de un modismo puede diferir del significado literal de sus palabras. Aprende en qué situaciones se usa y qué tan informal es. En comunicación formal, una paráfrasis directa puede ser más clara.',
    example: 'We’re on the same page about the budget. Significa que compartimos la misma interpretación o estamos de acuerdo.',
    tasks: [
      ['Parafrasea en inglés: The first question helped break the ice. We’re still on the fence about the venue.', 'The first question helped people relax and start talking. We haven’t decided on the venue yet.'],
      ['Describe una reunión con un modismo y reescribe la frase en un estilo apropiado para un informe.', 'Informal: Let’s get the ball rolling. En un informe: We recommend starting the project this week.']
    ]
  },
  functions: {
    title: 'Elige expresiones que cumplan un propósito',
    theory: 'Una función comunicativa es lo que intentas lograr: pedir aclaración, discrepar o negociar. Para una discrepancia cortés, reconoce la idea anterior y luego explica tu reserva o haz una propuesta.',
    example: 'I see your point, but I’m concerned about the cost. Could we try a smaller pilot first?',
    tasks: [
      ['Reescribe “You’re wrong. Explain that again” como una petición de aclaración respetuosa.', 'I may have misunderstood. Could you explain how you arrived at that figure?'],
      ['Tu equipo prefiere entregar el viernes y tú necesitas más tiempo. Propón un acuerdo en dos turnos.', '“I understand why Friday matters. Could we send the draft then and share the final version on Monday?” “That works if the draft contains all the figures.”']
    ]
  },
  pronunciation: {
    title: 'Practica sonidos y acento de frase',
    theory: 'Un par mínimo cambia solo un sonido y puede cambiar el significado. En ship /ʃɪp/ y sheep /ʃiːp/ cambia la calidad de la vocal y suele variar su duración. En una frase, resalta la palabra que quieres corregir o contrastar.',
    example: 'I said SHEEP, not SHIP. Puedes resaltar también THREE en “I ordered THREE tickets, not two”.',
    tasks: [
      ['Graba ship–sheep, live–leave y full–fool. Repite cada par dentro de una frase corta.', 'Compara /ɪ/–/iː/ en los dos primeros pares y /ʊ/–/uː/ en el tercero. Comprueba si otra persona identifica cuál palabra dijiste.'],
      ['Di “We need the report today” primero para corregir el objeto y después para corregir el día.', 'Resalta REPORT para corregir el objeto y TODAY para corregir el día. Mantén un ritmo natural en las otras palabras.']
    ]
  },
  listening: {
    title: 'Escucha primero la idea general y después los detalles',
    theory: 'En la primera escucha identifica quién habla, el propósito y la idea central. En la segunda anota fechas, lugares y cambios. Palabras como originally, but e instead suelen indicar que un detalle corregido importa más que el inicial.',
    example: 'We originally planned to meet on Tuesday, but we’ll meet on Thursday instead. Anota Thursday como la fecha vigente.',
    transcript: 'Hi everyone. A quick update about Saturday’s workshop. We originally planned to start at ten, but the library won’t open until eleven, so the workshop now begins at eleven thirty. Please use the side entrance on Park Street. You don’t need to bring a laptop, but bring headphones if you have them. If you can’t attend, email Nina by Friday and she’ll send you the materials.',
    tasks: [
      ['Escucha una vez sin abrir la transcripción. ¿Qué pretende comunicar la persona?', 'Quiere informar de un cambio de horario y dar instrucciones para asistir al taller del sábado.'],
      ['Escucha de nuevo. Anota hora, entrada, objeto recomendado y qué hacer si faltas.', '11:30, entrada lateral en Park Street, llevar audífonos si tienes y escribir a Nina antes o a más tardar el viernes para recibir los materiales.']
    ]
  },
  speaking: {
    title: 'Da una postura y responde a una objeción',
    theory: 'Organiza tu respuesta en postura, razón y ejemplo. Para mantener el diálogo, responde a la objeción antes de volver a tu argumento. Si te falta una palabra, explica su función con una paráfrasis.',
    example: 'I’d choose the train because it’s more reliable at peak times. I see your point about the price, but we could share a group ticket.',
    tasks: [
      ['Graba 60–90 segundos: ¿debería tu ciudad tener más calles peatonales? Incluye una razón, un ejemplo y una desventaja.', 'Una respuesta posible propone más calles peatonales cerca de escuelas, explica cómo reducirían el tráfico y reconoce que algunas entregas necesitan acceso.'],
      ['Responde a esta objeción sin leer el guion: “But what about people who rely on their cars?”', 'That’s a fair concern. I’d keep vehicle access for residents with mobility needs and offer public transport nearby. Comprueba que respondes directamente a la objeción.']
    ]
  },
  reading: {
    title: 'Distingue la idea principal, los datos y las inferencias',
    theory: 'Lee rápido para captar el propósito general (skimming) y busca luego datos concretos (scanning). Para inferir, identifica una pista textual y explica cómo apoya tu conclusión. Distingue un plan o una intención de un resultado confirmado.',
    example: '“Although the trial attracted many visitors, the council will wait for the survey results.” La asistencia fue alta, pero la decisión sigue pendiente.',
    passage: 'Last spring, Brookfield Library turned its unused meeting room into a quiet study space. Within a month, most seats were taken by five in the afternoon. The library plans to open the room on Sundays, but it has not yet found enough volunteers. In the meantime, visitors can reserve a desk online for weekdays.',
    tasks: [
      ['Resume el propósito del texto en una oración. ¿Qué puedes reservar y para qué días?', 'El texto informa del nuevo espacio de estudio y de su disponibilidad. Se puede reservar un escritorio para los días entre semana.'],
      ['Según el texto, ¿por qué todavía no abre los domingos? Cita una pista y explica qué parte es una inferencia.', 'La pista es “it has not yet found enough volunteers”. Se infiere que faltan voluntarios para poder abrir los domingos.']
    ]
  },
  writing: {
    title: 'Organiza el texto según su objetivo y lector',
    theory: 'Antes de escribir, identifica a quién va dirigido el texto y qué debe conseguir. En un ensayo, presenta el tema, desarrolla un punto por párrafo y cierra con tu postura. En un correo formal, pide la acción con claridad y da solo el contexto necesario.',
    example: 'I’m writing to ask whether the deadline could be extended to Friday. The revised schedule would allow us to review the figures.',
    tasks: [
      ['Escribe un correo formal de 70–90 palabras para pedir un cambio de horario. Indica el motivo y propón dos alternativas.', 'El texto debe aclarar qué reunión quieres cambiar, por qué y qué dos horarios puedes ofrecer. Revisa el saludo, la petición y la despedida.'],
      ['Redacta un ensayo de 140–190 palabras: Should schools give students more time for independent projects? Desarrolla un beneficio, un riesgo y tu postura.', 'Un esquema posible: autonomía como beneficio, acceso desigual a recursos como riesgo y proyectos con tiempo de clase y tutoría como postura final.']
    ]
  },
  connectors: {
    title: 'Conecta ideas según la relación lógica',
    theory: 'Elige conectores por su función. However introduce contraste; therefore, consecuencia; y for example, un caso concreto. Although introduce una cláusula con sujeto y verbo. Despite admite un sustantivo o una forma en -ing.',
    example: 'The deadline was tight. However, we delivered on time. Despite the tight deadline, we delivered on time.',
    tasks: [
      ['Elige however o therefore: The main server failed. ___, the team switched to a backup. The backup was slower. ___, the service stayed online.', 'Therefore expresa la consecuencia en la primera. However expresa el contraste en la segunda.'],
      ['Reescribe “Although it was expensive, we bought it” usando despite. Luego añade una frase con for example que ilustre una ventaja.', 'Despite the high price, we bought it. It offered several benefits. For example, the battery lasted twice as long.']
    ]
  }
};
